// 花盤裡的全部花材。2026-12-12 定案 18 種：主花、配花、葉材各 6 種。
// cat 只能是：主花、配花、葉材。size：花的大小倍數
// stem：圖裡莖的最底端 [x（圖寬比例）, y（圖高比例）, 粗細（圖高比例）, 往下走時往右偏多少, 顏色]
//       加長的莖會從這一點接下去。這個檔由 tools/放18種花_1212.py 產生。
const FLOWERS = [
  // 主花
  { name: "玫瑰", img: "img/f18/rose.webp", cat: "主花", size: 0.937, stem: [0.4883, 0.9936, 0.0309, -0.12, "#a3a255"] },
  { name: "向日葵", img: "img/f18/sunflower.webp", cat: "主花", size: 0.947, stem: [0.4183, 0.9942, 0.0298, -0.03, "#a6a65a"] },
  { name: "洋桔梗", img: "img/f18/lisianthus.webp", cat: "主花", size: 0.906, stem: [0.5141, 0.9938, 0.0290, 0.06, "#9ea15c"] },
  { name: "康乃馨", img: "img/f18/carnation.webp", cat: "主花", size: 1.066, stem: [0.4863, 0.9949, 0.0264, 0.00, "#7e863d"] },
  { name: "非洲菊", img: "img/f18/gerbera.webp", cat: "主花", size: 0.557, stem: [0.4807, 0.9909, 0.0639, -0.19, "#8b904d"] },
  { name: "百合", img: "img/f18/lily.webp", cat: "主花", size: 1.209, stem: [0.4222, 0.9949, 0.0213, -0.04, "#83884c"] },
  // 配花
  { name: "洋甘菊", img: "img/chamomile.png", cat: "配花", size: 0.95, stem: [0.5179, 0.9452, 0.019, 0.17, "#689130"] },
  { name: "薰衣草", img: "img/f18/lavender.webp", cat: "配花", size: 1.058, stem: [0.5275, 0.9943, 0.0208, 0.00, "#a9ad66"] },
  { name: "黃鶯草", img: "img/f18/goldenrod.webp", cat: "配花", size: 0.934, stem: [0.5042, 0.9942, 0.0175, 0.01, "#adb059"] },
  { name: "小菊", img: "img/f18/mum.webp", cat: "配花", size: 0.827, stem: [0.5270, 0.9938, 0.0359, 0.00, "#8e9b5c"] },
  { name: "藍星花", img: "img/f18/bluestar.webp", cat: "配花", size: 1.069, stem: [0.5245, 0.9949, 0.0238, 0.01, "#919d58"] },
  { name: "文心蘭", img: "img/f18/oncidium.webp", cat: "配花", size: 1.14, stem: [0.4315, 0.9951, 0.0157, 0.12, "#9e9f5b"] },
  // 葉材
  { name: "尤加利", img: "img/eucalyptus.png", cat: "葉材", size: 1.1, stem: [0.4982, 0.9429, 0.0105, -0.16, "#a1781c"] },
  { name: "蘆筍草", img: "img/f18/asparagus.webp", cat: "葉材", size: 1.028, stem: [0.4665, 0.9945, 0.0137, -0.04, "#a8a85d"] },
  { name: "卡斯比亞", img: "img/f18/caspia.webp", cat: "葉材", size: 1.021, stem: [0.5063, 0.9950, 0.0183, 0.04, "#9b9f5a"] },
  { name: "滿天星", img: "img/f18/gypsophila.webp", cat: "葉材", size: 0.839, stem: [0.5003, 0.9937, 0.0283, -0.03, "#899056"] },
  { name: "狼尾", img: "img/f18/foxtail.webp", cat: "葉材", size: 0.925, stem: [0.4789, 0.9941, 0.0147, -0.04, "#909451"] },
  { name: "魯斯葉", img: "img/f18/ruscus.webp", cat: "葉材", size: 1.24, stem: [0.5107, 0.9953, 0.0156, 0.10, "#959a5d"] }
];
