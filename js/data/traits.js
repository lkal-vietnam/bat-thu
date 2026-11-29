// =============================================================
// ĐẶC TÍNH VÀ BIẾN DỊ (THIET_KE_GAME.md mục 6–7)
// Mỗi dòng thú có một đặc tính bị động, dùng chung cho mọi dạng tiến hóa.
// Thú biến dị dùng bản ★ (star) mạnh hơn.
// =============================================================
window.G = window.G || {};

G.TRAITS = {
  nhiet_huyet:  { name: 'Nhiệt Huyết',  desc: 'Mỗi lần trúng đòn, Công +10% (tối đa 3 lần mỗi trận).' },
  luot_song:    { name: 'Lướt Sóng',    desc: '15% né đòn.' },
  sinh_soi:     { name: 'Sinh Sôi',     desc: 'Hồi 1/16 máu mỗi lượt.' },
  long_xu:      { name: 'Lông Xù',      desc: 'Giảm 15% sát thương từ chiêu hệ Thường.', star: 'Giảm 30% sát thương từ chiêu hệ Thường.' },
  anh_dem:      { name: 'Ánh Đêm',      desc: 'Chiêu ru ngủ chính xác hơn 20%.', star: 'Chiêu ru ngủ chính xác hơn 35%.' },
  da_tron:      { name: 'Da Trơn',      desc: 'Không bị ngủ.', star: 'Không bị ngủ, hồi 1/16 máu mỗi khi bị đánh.' },
  bao_tu:       { name: 'Bào Tử',       desc: 'Khi bị đánh, 20% làm kẻ tấn công ngủ.', star: 'Khi bị đánh, 35% làm kẻ tấn công ngủ.' },
  vo_nong:      { name: 'Vỏ Nóng',      desc: 'Giảm 25% sát thương nhận vào, nhưng Tốc −10%.', star: 'Giảm 35% sát thương nhận vào, không mất Tốc.' },
  hut_mau:      { name: 'Hút Máu',      desc: 'Hồi 1/8 số sát thương gây ra.', star: 'Hồi 1/4 số sát thương gây ra.' },
  an_bong:      { name: 'Ẩn Bóng',      desc: '20% né đòn ở lượt đầu khi ra sân.', star: '35% né đòn ở lượt đầu khi ra sân.' },
  nguyet_quang: { name: 'Nguyệt Quang', desc: 'Hồi 1/10 máu mỗi lượt.', star: 'Hồi 1/6 máu mỗi lượt.' },
  me_hon:       { name: 'Mê Hồn',       desc: 'Chiêu hệ Tối có 15% làm đối thủ ngủ.', star: 'Chiêu hệ Tối có 25% làm đối thủ ngủ.' },
  doc_bao:      { name: 'Độc Bào',      desc: 'Khi bị đánh, 20% làm kẻ tấn công ngủ.', star: 'Khi bị đánh, 35% làm kẻ tấn công ngủ.' },
};

// Đặc tính theo dòng: mã dạng đầu tiên của dòng → mã đặc tính
G.LINE_TRAITS = {
  hoa_khuyen: 'nhiet_huyet',
  rai_suong: 'luot_song',
  mam_la: 'sinh_soi',
  chuot_bong: 'long_xu',
  dom_dom: 'anh_dem',
  ech_mua: 'da_tron',
  nam_lun: 'bao_tu',
  oc_than: 'vo_nong',
  doi_muc: 'hut_mau',
  cao_bong: 'an_bong',
  huou_nguyet: 'nguyet_quang',
  buom_ma: 'me_hon',
  nam_doc_ma: 'doc_bao',
};

// Biến dị theo dòng: hệ được thêm, và độ xoay màu (0–360) khi chưa có ảnh <mã>_bien_di.png
G.VARIANTS = {
  chuot_bong:  { type: 'sang', hue: 200 },
  dom_dom:     { type: 'lua',  hue: 300 },
  ech_mua:     { type: 'toi',  hue: 250 },
  nam_lun:     { type: 'sang', hue: 60 },
  oc_than:     { type: 'toi',  hue: 220 },
  doi_muc:     { type: 'lua',  hue: 120 },
  cao_bong:    { type: 'lua',  hue: 160 },
  huou_nguyet: { type: 'nuoc', hue: 180 },
  buom_ma:     { type: 'sang', hue: 150 },
  nam_doc_ma:  { type: 'lua',  hue: 90 },
};
G.VARIANT_RATE = 1 / 80;

// Tuyệt Kỹ của thú khởi đầu (mở khi Liên kết đạt mốc, ẩn) – theo hệ chính
G.SIGNATURE_SKILLS = { lua: 'lien_tam_hoa', nuoc: 'lien_tam_thuy', co: 'lien_tam_moc' };

// Mốc Liên kết (ẩn) và câu gợi ý khi vừa đạt mốc
G.BOND_PERKS = {
  guts: 60,       // Gồng mình: 25% trụ lại 1 máu (1 lần mỗi trận)
  exp: 120,       // +25% EXP, tư chất +1 mỗi khi lên cấp chia hết cho 3
  crit: 180,      // chí mạng gấp đôi, bị ru ngủ chỉ ngủ 1 lượt
  signature: 220, // Tuyệt Kỹ
};
G.BOND_HINTS = [
  { at: 60,  text: (n) => `${n} cọ đầu vào tay bạn, trông vui lắm.` },
  { at: 120, text: (n) => `${n} có vẻ hăng hái hẳn lên khi đi cùng bạn.` },
  { at: 180, text: (n) => `Mắt ${n} sáng lên mỗi khi bạn gọi tên nó.` },
];
