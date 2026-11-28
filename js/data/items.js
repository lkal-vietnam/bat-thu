// =============================================================
// VẬT PHẨM
// kind: 'ball' = bóng bắt thú (bonus = hệ số nhân tỉ lệ bắt)
//       'heal' = thuốc hồi máu (amount = số máu hồi)
// =============================================================
window.G = window.G || {};

G.ITEMS = {
  bong_thuong: { name: 'Bóng Thường', kind: 'ball', bonus: 1.0, price: 100, color: '#e04b3c', desc: 'Bóng bắt thú cơ bản.' },
  bong_tot:    { name: 'Bóng Tốt',    kind: 'ball', bonus: 1.6, price: 300, color: '#3b7fe0', desc: 'Tỉ lệ bắt cao hơn bóng thường.' },
  thuoc_hoi:   { name: 'Thuốc Hồi',   kind: 'heal', amount: 25, price: 120, desc: 'Hồi 25 máu cho một con thú.' },
  thuoc_lon:   { name: 'Thuốc Lớn',   kind: 'heal', amount: 70, price: 350, desc: 'Hồi 70 máu cho một con thú.' },
};

// Hàng bán ở tiệm trong làng
G.SHOP_ITEMS = ['bong_thuong', 'bong_tot', 'thuoc_hoi', 'thuoc_lon'];

// Đồ có sẵn khi bắt đầu game
G.START_BAG = { bong_thuong: 5, thuoc_hoi: 3 };
G.START_MONEY = 500;
