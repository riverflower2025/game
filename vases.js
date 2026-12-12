// 容器清單（2026-12-12 定案：花瓶只有這三個，花束只有這兩個）
// back：畫在花後面；front：畫在花前面（瓶口／紙的開口已挖掉，花莖從洞裡長出來）
// kind：花瓶 或 花束；r：圖寬÷圖高；h：插花畫面上的高度；hole：開口左右（圖寬比例）
// edge：開口前緣，從左到右平均 13 個點（圖高比例）；pad：莖的下端藏到前緣下面多深（圖高比例）
// spread：莖下端最多散到開口寬的幾成；maxAng：最斜幾度
const VASES = [
  { name: "粉色直筒瓶", kind: "花瓶", back: "img/vases3/vase-pink-back.png", front: "img/vases3/vase-pink-front.png", r: 0.4123, h: 168,
    hole: [0.0242, 0.9758], edge: [0.0599, 0.0769, 0.0886, 0.0974, 0.1027, 0.1043, 0.1023, 0.0991, 0.0968, 0.0927, 0.0843, 0.0693, 0.0582], pad: 0.016, spread: 0.8, maxAng: 72 },
  { name: "綠色瓶", kind: "花瓶", back: "img/vases3/vase-green-back.png", front: "img/vases3/vase-green-front.png", r: 0.514, h: 158,
    hole: [0.2671, 0.7602], edge: [0.0521, 0.0598, 0.0654, 0.0681, 0.0677, 0.0673, 0.0652, 0.0623, 0.0587, 0.0534, 0.047, 0.0385, 0.016], pad: 0.014, spread: 0.75, maxAng: 72 },
  { name: "藍色瓶", kind: "花瓶", back: "img/vases3/vase-blue-back.png", front: "img/vases3/vase-blue-front.png", r: 0.4107, h: 168,
    hole: [0.0904, 0.9173], edge: [0.0482, 0.0569, 0.0633, 0.0675, 0.0698, 0.069, 0.0671, 0.0648, 0.0609, 0.056, 0.0497, 0.0407, 0.0269], pad: 0.016, spread: 0.8, maxAng: 72 },
  { name: "奶油米紙花束", kind: "花束", back: "img/vases3/wrap-cream-back.png", front: "img/vases3/wrap-cream-front.png", r: 0.6494, h: 238,
    hole: [0.0049, 0.9976], edge: [0.2591, 0.3055, 0.3264, 0.3442, 0.3626, 0.3634, 0.3389, 0.3029, 0.2684, 0.2378, 0.2163, 0.192, 0.1638], pad: 0.2, spread: 0.16, maxAng: 44 },
  { name: "淡粉紙花束", kind: "花束", back: "img/vases3/wrap-pink-back.png", front: "img/vases3/wrap-pink-front.png", r: 0.5802, h: 238,
    hole: [0.0044, 0.9942], edge: [0.1323, 0.1745, 0.2046, 0.2239, 0.2397, 0.2467, 0.2521, 0.2528, 0.2297, 0.2064, 0.1745, 0.1448, 0.1264], pad: 0.2, spread: 0.16, maxAng: 44 }
];
