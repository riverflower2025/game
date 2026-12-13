(() => {
  const stage = document.getElementById("stage");
  const card = document.getElementById("cardVeil");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const imageDir = new URL("img/", document.currentScript.src);
  // 座標以底圖為準。直版窗景貼齊左上角，桌面高度用圖高比例。
  const scenes = {
    portrait: {
      file: "bg_phone.webp", full: "bg_phone_full.webp", w: 1024, h: 1536, table: 1180 / 1536,
      patch: { file: "curtain/phone-window.webp", x: 0, y: 0, width: 368, height: 592 },
      fabric: { file: "curtain/phone-sheers.webp", x: 128, y: 0, width: 336, height: 516 },
      tile: { x: 64, y: 0, width: 464, height: 544 },
      // 手機版不放窗光（12/13 決定：太干擾）。
      rays: []
    },
    landscape: {
      file: "bg_room.jpg", w: 1536, h: 1024, table: .875,
      patch: { file: "curtain/room-patch.webp", x: 32, y: 0, width: 816, height: 752 },
      fabric: { file: "curtain/sheers.webp", x: 32, y: 0, width: 416, height: 752 },
      tile: { x: 0, y: 0, width: 480, height: 768 },
      // run、rise 是從窗邊到光尾的水平、垂直距離。
      rays: [
        { file: "curtain/sun-1.webp", x: 240, y: 70, width: 600, height: 480, run: 510, rise: 330 },
        { file: "curtain/sun-2.webp", x: 240, y: 240, width: 600, height: 480, run: 485, rise: 335 }
      ]
    }
  };
  function chooseRoom() {
    const w = stage.clientWidth;
    return w <= 600 && w < 1.15 * stage.clientHeight ? scenes.portrait : scenes.landscape;
  }
  let current = chooseRoom();
  window.roomScene = () => current;
  const interval = 1000 / 30;
  const wave = (t, period, phase = 0) => Math.sin(t * 2 * Math.PI / period + phase);
  const smooth = n => {
    const t = Math.max(0, Math.min(1, n));
    return t * t * (3 - 2 * t);
  };

  async function loadImage(dim) {
    const img = new Image();
    img.alt = "";
    img.src = new URL(dim.file, imageDir);
    await img.decode();
    if (img.naturalWidth !== (dim.width ?? dim.w) || img.naturalHeight !== (dim.height ?? dim.h)) {
      throw new Error("場景圖片尺寸不符");
    }
    return img;
  }

  function motionBounds(img, crop) {
    const sample = document.createElement("canvas");
    sample.width = crop.width;
    sample.height = crop.height;
    const ctx = sample.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const { data } = ctx.getImageData(0, 0, sample.width, sample.height);
    let left = crop.width, right = 0, top = crop.height, bottom = 0;
    for (let y = 0; y < crop.height; y++) {
      for (let x = 0; x < crop.width; x++) {
        if (data[(y * crop.width + x) * 4 + 3] < 3) continue;
        left = Math.min(left, x);
        right = Math.max(right, x + 1);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y + 1);
      }
    }
    return { left: crop.x + left - 48, right: crop.x + right + 48,
      top: crop.y + top - 22, bottom: crop.y + bottom + 22, anchor: crop.anchor };
  }

  function meshRenderer(canvas, fabric, { fabric: crop, tile }) {
    const gl = canvas.getContext("webgl", {
      alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: true
    });
    if (!gl) throw new Error("無法繪製窗簾網格");

    function shader(type, source) {
      const part = gl.createShader(type);
      gl.shaderSource(part, source);
      gl.compileShader(part);
      if (!gl.getShaderParameter(part, gl.COMPILE_STATUS)) throw new Error("窗簾繪圖編譯失敗");
      return part;
    }

    const precision = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision ?
      "highp" : "mediump";
    const vertex = shader(gl.VERTEX_SHADER, `
      attribute vec2 point;
      attribute vec2 uv;
      varying ${precision} vec2 texCoord;
      void main() {
        texCoord = uv;
        gl_Position = vec4(point.x * (2.0 / ${tile.width}.0) - 1.0,
                           1.0 - point.y * (2.0 / ${tile.height}.0), 0.0, 1.0);
      }
    `);
    const fragment = shader(gl.FRAGMENT_SHADER, `
      precision mediump float;
      varying ${precision} vec2 texCoord;
      uniform sampler2D fabric;
      void main() {
        gl_FragColor = texture2D(fabric, texCoord);
      }
    `);
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("窗簾繪圖連結失敗");
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.useProgram(program);

    // 共用每個頂點，皺褶之間沒有切片縫。
    const columns = 12, rows = 36, stride = columns + 1;
    const vertices = new Float32Array(stride * (rows + 1) * 4);
    const indices = new Uint16Array(columns * rows * 6);
    let i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const p = row * stride + col;
        indices.set([p, p + stride, p + 1, p + 1, p + stride, p + stride + 1], i);
        i += 6;
      }
    }
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
    ["point", "uv"].forEach((name, index) => {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 16, index * 8);
    });
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fabric);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.viewport(0, 0, tile.width, tile.height);

    function paint(time, gust) {
      const strength = smooth(time / .9) * (1 + gust);
      let next = 0;
      for (let row = 0; row <= rows; row++) {
        const v = row / rows;
        // 上緣固定。越接近下擺，風越明顯。
        const weight = smooth((v - .025) / .975) * v * strength;
        for (let col = 0; col <= columns; col++) {
          const u = col / columns;
          const t = time - .52 * v - .35 * u;
          const x = 21 * wave(t, 4.2) + 5 * wave(t + 1.5, 6.9) + 2.5 * wave(t - 2.1, 11.3);
          const y = 6 * wave(t + .54, 4.2) + 2.4 * wave(t - .5, 8.7);
          vertices[next++] = crop.x - tile.x + u * crop.width + weight * x;
          vertices[next++] = crop.y - tile.y + v * crop.height + weight * y;
          vertices[next++] = u;
          vertices[next++] = v;
        }
      }
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    }

    paint(0, 0);
    if (gl.getError() !== gl.NO_ERROR) throw new Error("窗簾首張繪製失敗");
    return paint;
  }

  function sunlight(img, { run, rise }, index) {
    const length = Math.hypot(run, rise);
    const dx = run / length, dy = rise / length;
    const phase = index ? -1.0381 : 3.14277;
    img.id = "sun-" + (index + 1);
    img.draggable = false;
    return (time, gust) => {
      // 兩道光從原亮度交錯起伏。三波的最大斜率合計每秒不到 0.143。
      const t = time - 7;
      const light = .825 + .257 * wave(t, 17.9, phase) +
        .089 * wave(t, 15.7, phase) + .029 * wave(t, 11.6, phase);
      img.style.opacity = light / 1.2;

      // 以靠窗的整條邊為軸，光尾沿斜線與垂直方向漂移。
      const drift = time - index * 1.8;
      const along = 10 * wave(drift, 13.1) + 2 * wave(drift, 18.9);
      const across = 11 * wave(drift, 16.3) + 2 * wave(drift - .5, 4.2) + 6 * gust;
      const fade = smooth(time / 2) / run;
      const a = 1 + fade * (along * dx - across * dy);
      const b = fade * (along * dy + across * dx);
      img.style.transform = `matrix(${a},${b},0,1,0,0)`;
    };
  }

  function mount(room, patch, fabric, rays) {
    const { tile } = room;
    const layer = document.createElement("div");
    layer.id = "curtain";
    layer.setAttribute("aria-hidden", "true");
    layer.style.cssText = "position:absolute;inset:0;z-index:0;pointer-events:none";
    patch.id = "curtain-patch";
    patch.draggable = false;
    const canvas = document.createElement("canvas");
    canvas.id = "curtain-motion";
    canvas.width = tile.width;
    canvas.height = tile.height;
    const cloth = meshRenderer(canvas, fabric, room);
    const lights = rays.map((img, i) => sunlight(img, room.rays[i], i));
    function paint(time, wind) {
      lights.forEach(draw => draw(time, wind));
      cloth(time, wind);
    }
    const bounds = [motionBounds(fabric, room.fabric), ...rays.map((img, i) => motionBounds(img, room.rays[i]))];
    let frame = null, lastPaint = null, elapsed = 0, puff = null;
    let intersects = false, inStage = false, active = true;

    function gust() {
      if (!puff) return 0;
      const age = elapsed - puff.start;
      if (age < .6) return puff.from + (.6 - puff.from) * smooth(age / .6);
      if (age < 3.1) return .6 * (1 - smooth((age - .6) / 2.5));
      puff = null;
      return 0;
    }

    function canMove() {
      return active && intersects && inStage && !document.hidden &&
        !card.classList.contains("open") && !reduced.matches;
    }

    function tick(now) {
      frame = null;
      if (!canMove()) {
        schedule();
        return;
      }
      const delay = lastPaint === null ? 0 : now - lastPaint;
      if (lastPaint === null || delay >= interval - .5) {
        elapsed += Math.min(delay / 1000, .08);
        lastPaint = now;
        paint(elapsed, gust());
      }
      schedule();
    }

    function schedule() {
      if (canMove()) {
        if (frame === null) frame = requestAnimationFrame(tick);
      } else {
        if (frame !== null) cancelAnimationFrame(frame);
        frame = lastPaint = null;
      }
    }

    function size() {
      // 沿用瓶子下方對齊桌面的背景座標。
      const width = stage.clientWidth, height = stage.clientHeight;
      const backgroundWidth = parseFloat(stage.style.backgroundSize);
      const position = stage.style.backgroundPosition.split(" ").map(parseFloat);
      const inline = backgroundWidth > 0 && position.length === 2 && position.every(Number.isFinite);
      const s = inline ? backgroundWidth / room.w : Math.max(width / room.w, height / room.h);
      const bx = inline ? position[0] : (width - room.w * s) / 2;
      const by = inline ? position[1] : height - room.h * s;
      const x = room.full ? 0 : bx;
      const y = room.full ? 0 : by;
      // 落在桌上的光跟著桌面（背景）對齊，不跟著貼左上角的窗。
      const origin = dim => dim.anchor === "table" ? [bx, by] : [x, y];
      function place(element, dim) {
        const [ox, oy] = origin(dim);
        Object.assign(element.style, {
          position: "absolute", display: "block", pointerEvents: "none",
          left: ox + dim.x * s + "px", top: oy + dim.y * s + "px",
          width: dim.width * s + "px", height: dim.height * s + "px"
        });
      }
      place(patch, room.patch);
      place(canvas, tile);
      rays.forEach((img, i) => place(img, room.rays[i]));
      inStage = bounds.some(box => {
        const [ox, oy] = origin(box);
        return ox + box.right * s > 0 && ox + box.left * s < width &&
          oy + box.bottom * s > 0 && oy + box.top * s < height;
      });
      schedule();
    }

    function onGust() {
      if (canMove()) puff = { start: elapsed, from: gust() };
    }

    function onReduced() {
      layer.hidden = !room.full && reduced.matches;
      schedule();
    }

    const resize = new ResizeObserver(size);
    const changes = new MutationObserver(records => {
      if (records.some(record => record.target === stage)) size();
      else schedule();
    });
    const visible = new IntersectionObserver(([entry]) => {
      intersects = entry.intersectionRect.width > 0 && entry.intersectionRect.height > 0;
      schedule();
    }, { threshold: [0, .000001] });

    rays.forEach((img, i) => {
      img.style.transformOrigin = room.rays[i].run > 0 ? "left center" : "right center";
      img.style.willChange = "transform, opacity";
      lights[i](0, 0);
    });
    layer.append(patch, ...rays, canvas);
    onReduced();
    size();
    stage.prepend(layer);
    visible.observe(patch);
    resize.observe(stage);
    changes.observe(stage, { attributes: true, attributeFilter: ["style"] });
    changes.observe(card, { attributes: true, attributeFilter: ["class"] });
    stage.addEventListener("curtain-gust", onGust);
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", onReduced);

    function unmount() {
      active = false;
      schedule();
      visible.disconnect();
      resize.disconnect();
      changes.disconnect();
      stage.removeEventListener("curtain-gust", onGust);
      document.removeEventListener("visibilitychange", schedule);
      reduced.removeEventListener("change", onReduced);
      layer.remove();
    }
    canvas.addEventListener("webglcontextlost", () => {
      if (!active) return;
      unmount();
      if (room.full) showStill(room);
    }, { once: true });
    return unmount;
  }

  let unmount, target;
  function display(room, src) {
    unmount?.();
    unmount = null;
    current = room;
    stage.style.backgroundImage = `url("${src}")`;
    stage.dispatchEvent(new Event("room-change"));
  }

  // 備用圖上半部保留整扇窗，下半部仍依瓶底定位。
  function showStill(room) {
    const url = new URL(room.full || room.file, imageDir);
    display(room, url);
    if (!room.full) return;
    const still = document.createElement("div");
    still.style.cssText = `position:absolute;inset:0;pointer-events:none;background:url("${url}") left top/cover no-repeat;mask-image:linear-gradient(black 60%,transparent 80%)`;
    stage.prepend(still);
    unmount = () => still.remove();
  }

  async function changeRoom() {
    const room = chooseRoom();
    if (target?.room === room) return;
    const token = target = { room };
    // 換方向時，舊景留到新景可顯示為止。
    let ready = false;
    if (!stage.style.backgroundImage) showStill(room);
    const still = loadImage({ ...room, file: room.full || room.file });
    still.then(() => {
      if (target === token && !ready && current !== room) showStill(room);
    }).catch(() => {});
    try {
      const [background, patch, fabric, ...rays] = await Promise.all([
        room.full ? loadImage(room) : still,
        ...[room.patch, room.fabric, ...room.rays].map(loadImage)
      ]);
      if (target !== token) return;
      display(room, background.src);
      unmount = mount(room, patch, fabric, rays);
      ready = true;
    } catch {
      if (target !== token) return;
      try {
        await still;
        if (target === token) showStill(room);
      } catch {
        if (target === token && room.full && current === room) showStill(scenes.landscape);
      }
    }
  }
  new ResizeObserver(changeRoom).observe(stage);
  changeRoom();
})();
