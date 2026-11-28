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

// Rèn luyện: tổng tối đa 255 điểm, dồn hết vào một hướng cũng được.
// Chỉ số tăng khi lên cấp là phần riêng, không tính vào 255 điểm này.
G.TRAIN_MAX = 255;
G.TRAIN_TOTAL_MAX = 255;
G.TRAIN_NAMES = { atk: 'Công', def: 'Thủ', spd: 'Tốc' };

// Sở trường: chỉ số cao hơn chỉ số đứng thứ hai từ 15% trở lên
G.ROLE_MARGIN = 1.15;
G.ROLE_NAMES = { atk: 'Chuyên Công', def: 'Chuyên Thủ', spd: 'Chuyên Tốc', balanced: 'Cân bằng' };

// Các ngưỡng ẩn
G.AM_KHI_NEEDED = 15;    // Âm Khí để mở Hắc Hóa (mỗi thú hệ Tối bị hạ ở Rừng Sâu +1)
G.BOND_LIGHT = 150;      // Liên kết để mở hướng Ánh Sáng của thú khởi đầu
G.BOND_MAX = 255;
G.APT_FAST_EVO = 60;     // tư chất từ mức này trở lên thì tiến hóa lần 2 sớm hơn
