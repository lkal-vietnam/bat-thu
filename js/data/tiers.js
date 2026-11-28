// =============================================================
// PHẨM BẬC VÀ TƯ CHẤT (xem THIET_KE_GAME.md mục 2–3)
// aptRange: tư chất ngẫu nhiên khi gặp | aptCap: tư chất tối đa khi luyện
// =============================================================
window.G = window.G || {};

G.TIERS = {
  pham:     { name: 'Phàm',     color: '#8a8a8a', aptRange: [5, 45],  aptCap: 60 },
  linh:     { name: 'Linh',     color: '#3f9f4f', aptRange: [15, 55], aptCap: 70 },
  huyen:    { name: 'Huyền',    color: '#7b5cc4', aptRange: [25, 65], aptCap: 80 },
  ban_than: { name: 'Bán Thần', color: '#e07b22', aptRange: [45, 75], aptCap: 90 },
  than:     { name: 'Thần',     color: '#d4a017', aptRange: [65, 90], aptCap: 100 },
};

// Người chơi chỉ thấy chữ xếp loại, không thấy con số tư chất
G.APT_RANKS = [
  { min: 95, name: 'Tuyệt Thế' },
  { min: 80, name: 'Xuất Sắc' },
  { min: 60, name: 'Giỏi' },
  { min: 40, name: 'Khá' },
  { min: 20, name: 'Thường' },
  { min: 0,  name: 'Kém' },
];

G.aptRank = function (apt) {
  return G.APT_RANKS.find((r) => apt >= r.min).name;
};

// Rèn luyện: mỗi hướng tối đa 100, tổng tối đa 200
G.TRAIN_MAX = 100;
G.TRAIN_TOTAL_MAX = 200;
G.TRAIN_NAMES = { atk: 'Công', def: 'Thủ', spd: 'Tốc' };

// Âm Khí cần để mở nhánh Hắc Hóa (ẩn)
G.AM_KHI_NEEDED = 30;
