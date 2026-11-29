// =============================================================
// CHIÊU THỨC
// kind: 'damage' = gây sát thương | 'sleep' = ru ngủ đối thủ | 'heal' = tự hồi 50% máu
// power: uy lực (chỉ dùng cho 'damage') | accuracy: độ chính xác 0–1
// =============================================================
window.G = window.G || {};

G.SKILLS = {
  // Hệ Thường
  can:        { name: 'Cắn',         type: 'thuong', kind: 'damage', power: 40, accuracy: 1.0,  desc: 'Cắn đối thủ.' },
  huc:        { name: 'Húc',         type: 'thuong', kind: 'damage', power: 55, accuracy: 0.95, desc: 'Lao đầu húc mạnh.' },
  dam_sam:    { name: 'Đâm Sầm',     type: 'thuong', kind: 'damage', power: 80, accuracy: 0.85, desc: 'Dồn toàn lực lao vào đối thủ.' },

  // Hệ Lửa
  tan_lua:    { name: 'Tàn Lửa',     type: 'lua', kind: 'damage', power: 40, accuracy: 1.0,  desc: 'Phả ra những đốm lửa nhỏ.' },
  phun_lua:   { name: 'Phun Lửa',    type: 'lua', kind: 'damage', power: 65, accuracy: 0.95, desc: 'Phun một luồng lửa nóng rực.' },
  lao_lua:    { name: 'Lao Lửa',     type: 'lua', kind: 'damage', power: 90, accuracy: 0.85, desc: 'Bọc mình trong lửa rồi lao tới.' },

  // Hệ Nước
  ban_nuoc:   { name: 'Bắn Nước',    type: 'nuoc', kind: 'damage', power: 40, accuracy: 1.0,  desc: 'Bắn một tia nước.' },
  song_vo:    { name: 'Sóng Vỗ',     type: 'nuoc', kind: 'damage', power: 65, accuracy: 0.95, desc: 'Tạo con sóng đập vào đối thủ.' },
  thuy_trieu: { name: 'Thủy Triều',  type: 'nuoc', kind: 'damage', power: 90, accuracy: 0.85, desc: 'Gọi cả một đợt triều dâng.' },

  // Hệ Cỏ
  la_bay:     { name: 'Lá Bay',      type: 'co', kind: 'damage', power: 40, accuracy: 1.0,  desc: 'Phóng những chiếc lá sắc.' },
  roi_leo:    { name: 'Roi Dây Leo', type: 'co', kind: 'damage', power: 65, accuracy: 0.95, desc: 'Quất dây leo vào đối thủ.' },
  bao_la:     { name: 'Bão Lá',      type: 'co', kind: 'damage', power: 90, accuracy: 0.85, desc: 'Cơn lốc lá cuốn lấy đối thủ.' },
  phan_ngu:   { name: 'Phấn Ngủ',    type: 'co', kind: 'sleep', power: 0, accuracy: 0.65, desc: 'Rắc phấn làm đối thủ ngủ.' },
  quang_hop:  { name: 'Quang Hợp',   type: 'co', kind: 'heal',  power: 0, accuracy: 1.0,  desc: 'Hấp thụ ánh sáng, hồi một nửa máu.' },

  // Hệ Sáng
  loe_sang:   { name: 'Lóe Sáng',    type: 'sang', kind: 'damage', power: 40, accuracy: 1.0,  desc: 'Một tia sáng chói mắt.' },
  tia_sang:   { name: 'Tia Sáng',    type: 'sang', kind: 'damage', power: 70, accuracy: 0.95, desc: 'Bắn tia sáng tập trung.' },
  hat_ru:     { name: 'Hát Ru',      type: 'sang', kind: 'sleep',  power: 0,  accuracy: 0.6,  desc: 'Hát một khúc ru êm dịu.' },

  // Hệ Tối
  bong_can:   { name: 'Bóng Cắn',    type: 'toi', kind: 'damage', power: 45, accuracy: 1.0,  desc: 'Cắn từ trong bóng tối.' },
  vuot_dem:   { name: 'Vuốt Đêm',    type: 'toi', kind: 'damage', power: 70, accuracy: 0.95, desc: 'Cú vuốt nhanh như màn đêm.' },

  // Tuyệt Kỹ của thú khởi đầu (chỉ học được qua Liên kết)
  lien_tam_hoa:  { name: 'Liên Tâm Hỏa',  type: 'lua',  kind: 'damage', power: 100, accuracy: 0.95, desc: 'Ngọn lửa sinh ra từ sự gắn bó với chủ.' },
  lien_tam_thuy: { name: 'Liên Tâm Thủy', type: 'nuoc', kind: 'damage', power: 100, accuracy: 0.95, desc: 'Con sóng sinh ra từ sự gắn bó với chủ.' },
  lien_tam_moc:  { name: 'Liên Tâm Mộc',  type: 'co',   kind: 'damage', power: 100, accuracy: 0.95, desc: 'Sức sống sinh ra từ sự gắn bó với chủ.' },
};
