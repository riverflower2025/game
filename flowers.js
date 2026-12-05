// 花盤裡的全部花材（2026-11-29：不分題目，24 種一起放）
// 官網 16 種花圖（assets/quiz-plants，同一批圖）＋ 2026-11-29 新畫的 8 種配葉（img/leaves）
// cat 只能是：主花、配花、葉材。花名先暫定，等 Amber 確認；換圖只改這個檔。
const FLOWERS = [
  // 主花
  { name: "玫瑰", img: "img/rose.png", cat: "主花" },
  { name: "天竺葵", img: "img/geranium.png", cat: "主花" },
  { name: "岩玫瑰", img: "img/rockrose.png", cat: "主花" },
  { name: "甜橙", img: "img/sweetorange.png", cat: "主花" },
  { name: "檸檬", img: "img/lemon.png", cat: "主花" },
  // 配花
  { name: "洋甘菊", img: "img/chamomile.png", cat: "配花" },
  { name: "茉莉", img: "img/jasmine.png", cat: "配花" },
  { name: "薰衣草", img: "img/lavender.png", cat: "配花" },
  { name: "永久花", img: "img/immortelle.png", cat: "配花" },
  { name: "乳香", img: "img/frankincense.png", cat: "配花" },
  { name: "肉桂", img: "img/cinnamon.png", cat: "配花" },
  // 葉材：官網的
  { name: "尤加利", img: "img/eucalyptus.png", cat: "葉材" },
  { name: "雪松", img: "img/cedar.png", cat: "葉材" },
  { name: "迷迭香", img: "img/rosemary.png", cat: "葉材" },
  { name: "橄欖枝", img: "img/olive.png", cat: "葉材" },
  { name: "薄荷", img: "img/mint.png", cat: "葉材" },
  // 葉材：新畫的 8 種配葉
  { name: "長枝尤加利", img: "img/leaves/eucalyptus.png", cat: "葉材" },
  { name: "雪柳", img: "img/leaves/snow-willow.png", cat: "葉材" },
  { name: "八角金盤", img: "img/leaves/fatsia.png", cat: "葉材" },
  { name: "鋼草", img: "img/leaves/steel-grass.png", cat: "葉材" },
  { name: "春蘭葉", img: "img/leaves/orchid-leaf.png", cat: "葉材" },
  { name: "綠鈴草", img: "img/leaves/green-bell.png", cat: "葉材" },
  { name: "黃鶯草", img: "img/leaves/yellow-wattle.png", cat: "葉材" },
  { name: "蘆筍草", img: "img/leaves/asparagus-fern.png", cat: "葉材" }
];
