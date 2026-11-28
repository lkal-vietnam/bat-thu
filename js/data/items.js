// =============================================================
// VẬT PHẨM
// kind: 'ball'  = bóng bắt thú (bonus = hệ số nhân tỉ lệ bắt)
//       'heal'  = thuốc hồi máu (amount = số máu hồi)
//       'train' = thức ăn rèn luyện (stat = atk/def/spd, amount = điểm rèn luyện)
//       'apt'   = tăng tư chất (amount = điểm tư chất)
// =============================================================
window.G = window.G || {};

G.ITEMS = {
  bong_thuong: { name: 'Bóng Thường', kind: 'ball', bonus: 1.0, price: 100, color: '#e04b3c', desc: 'Bóng bắt thú cơ bản.' },
  bong_tot:    { name: 'Bóng Tốt',    kind: 'ball', bonus: 1.6, price: 300, color: '#3b7fe0', desc: 'Tỉ lệ bắt cao hơn bóng thường.' },
  thuoc_hoi:   { name: 'Thuốc Hồi',   kind: 'heal', amount: 25, price: 120, desc: 'Hồi 25 máu cho một con thú.' },
  thuoc_lon:   { name: 'Thuốc Lớn',   kind: 'heal', amount: 70, price: 350, desc: 'Hồi 70 máu cho một con thú.' },
  thit_nuong:  { name: 'Thịt Nướng',  kind: 'train', stat: 'atk', amount: 8, price: 150, desc: 'Món khoái khẩu của thú ham đánh. Rèn luyện Công.' },
  vo_cung:     { name: 'Vỏ Cứng',     kind: 'train', stat: 'def', amount: 8, price: 150, desc: 'Gặm cho cứng cáp. Rèn luyện Thủ.' },
  long_vu:     { name: 'Lông Vũ',     kind: 'train', stat: 'spd', amount: 8, price: 150, desc: 'Nhẹ tênh, ăn vào thấy muốn chạy. Rèn luyện Tốc.' },
  linh_qua:    { name: 'Linh Quả',    kind: 'apt', amount: 3, price: 0, desc: 'Quả quý hiếm, nâng tư chất của thú.' },
  dai_linh_qua:{ name: 'Đại Linh Quả', kind: 'apt', amount: 8, price: 0, desc: 'Cực hiếm. Nâng tư chất rất nhiều.' },
};

// Hàng bán ở tiệm trong làng
G.SHOP_ITEMS = ['bong_thuong', 'bong_tot', 'thuoc_hoi', 'thuoc_lon', 'thit_nuong', 'vo_cung', 'long_vu'];

// Đồ rơi sau khi thắng thú hoang: chance = tỉ lệ rơi
G.WILD_DROPS = [
  { id: 'linh_qua', chance: 0.015 },
  { id: 'thit_nuong', chance: 0.035 },
  { id: 'vo_cung', chance: 0.035 },
  { id: 'long_vu', chance: 0.035 },
];

// Đồ có sẵn khi bắt đầu game
G.START_BAG = { bong_thuong: 5, thuoc_hoi: 3 };
G.START_MONEY = 500;
