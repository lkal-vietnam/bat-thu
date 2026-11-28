// =============================================================
// HỆ (THUỘC TÍNH) CỦA THÚ VÀ BẢNG KHẮC CHẾ
// Thêm hệ mới: khai báo trong G.TYPES rồi thêm khắc chế vào G.TYPE_CHART.
// =============================================================
window.G = window.G || {};

G.TYPES = {
  thuong: { name: 'Thường', color: '#9a948c' },
  lua:    { name: 'Lửa',    color: '#e8663d' },
  nuoc:   { name: 'Nước',   color: '#3b8fd9' },
  co:     { name: 'Cỏ',     color: '#4fa83d' },
  sang:   { name: 'Sáng',   color: '#d4a82a' },
  toi:    { name: 'Tối',    color: '#6b55a3' },
};

// G.TYPE_CHART[hệ của chiêu][hệ của thú bị đánh] = hệ số sát thương.
// Không ghi = 1 (bình thường). 2 = rất hiệu quả. 0.5 = kém hiệu quả.
G.TYPE_CHART = {
  thuong: {},
  lua:  { co: 2, nuoc: 0.5, lua: 0.5 },
  nuoc: { lua: 2, co: 0.5, nuoc: 0.5 },
  co:   { nuoc: 2, lua: 0.5, co: 0.5 },
  sang: { toi: 2, sang: 0.5 },
  toi:  { sang: 2, toi: 0.5 },
};

G.typeMultiplier = function (skillType, targetTypes) {
  const row = G.TYPE_CHART[skillType] || {};
  return targetTypes.reduce((m, t) => m * (row[t] ?? 1), 1);
};
