// 容器清單（2026-12-06 晚：拿掉淺盤、方形陶盆；加三款花束包裝）
// back：畫在花後面；front：畫在花前面（花瓶的前層已挖掉瓶口洞，花莖從洞裡長出來）
// r：圖寬÷圖高；h：插花畫面上的高度；hole：瓶口左右（圖寬比例）
// edge：瓶口前緣，從左到右 9 個點（圖高比例）；pad：莖的下端藏到前緣下面多深（圖高比例）
// spread：莖下端最多散到瓶口寬的幾成；maxAng：最斜幾度
const VASES = [
  { name: "圓肚瓶", back: "img/vases2/vase1.png", front: "img/vases2/vase1-front.png", r: 0.9024, h: 150,
    hole: [0.31, 0.6926], edge: [0.0464, 0.0622, 0.067, 0.0695, 0.0702, 0.0695, 0.067, 0.0622, 0.0464], pad: 0.016, spread: 0.75, maxAng: 72 },
  { name: "細口瓶", back: "img/vases2/vase2.png", front: "img/vases2/vase2-front.png", r: 0.4071, h: 175,
    hole: [0.2924, 0.7164], edge: [0.0312, 0.04, 0.0427, 0.0441, 0.0445, 0.0441, 0.0427, 0.04, 0.0312], pad: 0.014, spread: 0.7, maxAng: 72 },
  { name: "玻璃杯", back: "img/vases2/vase3.png", front: "img/vases2/vase3-front.png", r: 0.8333, h: 140,
    hole: [0.0429, 0.9571], edge: [0.0738, 0.1037, 0.113, 0.1176, 0.119, 0.1176, 0.113, 0.1037, 0.0738], pad: 0.016, spread: 0.7, maxAng: 72 },
  { name: "花籃", back: "img/vases2/vase4.png", front: "img/vases2/vase4-front.png", r: 0.8381, h: 160,
    hole: [0.125, 0.8551], edge: [0.5048, 0.5284, 0.5357, 0.5393, 0.5405, 0.5393, 0.5357, 0.5284, 0.5048], pad: 0.02, spread: 0.75, maxAng: 72 },
  { name: "牛皮紙花束", back: "img/card/wraps/wrap-kraft-back.png", front: "img/card/wraps/wrap-kraft-front.png", r: 0.6842, h: 245,
    hole: [0.1346, 0.8846], edge: [0.1118, 0.1316, 0.15, 0.1632, 0.1763, 0.1882, 0.1987, 0.2079, 0.2118], pad: 0.04, spread: 0.6, maxAng: 60 },
  { name: "奶白棉紙花束", back: "img/card/wraps/wrap-cream-back.png", front: "img/card/wraps/wrap-cream-front.png", r: 0.6842, h: 245,
    hole: [0.1346, 0.8846], edge: [0.1118, 0.1316, 0.15, 0.1632, 0.1763, 0.1882, 0.1987, 0.2079, 0.2118], pad: 0.04, spread: 0.6, maxAng: 60 },
  { name: "淡粉霧面紙花束", back: "img/card/wraps/wrap-blush-back.png", front: "img/card/wraps/wrap-blush-front.png", r: 0.6842, h: 245,
    hole: [0.1346, 0.8846], edge: [0.1118, 0.1316, 0.15, 0.1632, 0.1763, 0.1882, 0.1987, 0.2079, 0.2118], pad: 0.04, spread: 0.6, maxAng: 60 }
];
