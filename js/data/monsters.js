// =============================================================
// DANH SÁCH LOÀI THÚ
// base: chỉ số gốc (hp, atk = tấn công, def = phòng thủ, spd = tốc độ)
// catchRate: tỉ lệ bắt gốc 0–1 (càng cao càng dễ bắt)
// baseExp: EXP gốc nhận được khi hạ con này
// learnset: [cấp, mã chiêu] — học chiêu khi đạt cấp đó
// evolve: tiến hóa thành loài nào ở cấp bao nhiêu (null = không tiến hóa)
// look: hình vẽ tạm khi chưa có ảnh PNG trong assets/monsters/<mã>.png
//   shape: tron | cao | dep     ears: nhon | tron | dai | rau | sung | none
//   crest: lua | la | giot | sao | sung_nho | nam | none
//   tail:  lua | ca | la | bong | sao | dai | none     wings: doi | canh
// =============================================================
window.G = window.G || {};

G.MONSTERS = {
  // ---------- Bộ khởi đầu ----------
  hoa_khuyen: {
    name: 'Hỏa Khuyển', types: ['lua'],
    base: { hp: 45, atk: 60, def: 42, spd: 63 },
    catchRate: 0.45, baseExp: 62,
    learnset: [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua']],
    evolve: { to: 'hoa_lang', level: 14 },
    look: { body: '#e8663d', belly: '#ffd8a8', shape: 'tron', ears: 'nhon', crest: 'lua', tail: 'lua' },
    desc: 'Chú chó nhỏ có ngọn lửa trên đầu. Lửa cháy to khi nó vui.',
  },
  hoa_lang: {
    name: 'Hỏa Lang', types: ['lua'],
    base: { hp: 65, atk: 85, def: 60, spd: 85 },
    catchRate: 0.2, baseExp: 142,
    learnset: [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua'], [24, 'dam_sam']],
    evolve: null,
    look: { body: '#c9452a', belly: '#ffcf8a', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.2 },
    desc: 'Sói lửa kiêu hãnh. Bước chân để lại vệt than hồng.',
  },
  rai_suong: {
    name: 'Rái Sương', types: ['nuoc'],
    base: { hp: 50, atk: 52, def: 58, spd: 50 },
    catchRate: 0.45, baseExp: 62,
    learnset: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu']],
    evolve: { to: 'rai_trieu', level: 14 },
    look: { body: '#4a9fd8', belly: '#dff1ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca' },
    desc: 'Rái cá tinh nghịch, thích trượt trên sương sớm.',
  },
  rai_trieu: {
    name: 'Rái Triều', types: ['nuoc'],
    base: { hp: 75, atk: 75, def: 80, spd: 65 },
    catchRate: 0.2, baseExp: 142,
    learnset: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu'], [24, 'dam_sam']],
    evolve: null,
    look: { body: '#2f74b5', belly: '#cfe8ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca', scale: 1.25 },
    desc: 'Vẫy đuôi một cái là cả con sóng nổi lên.',
  },
  mam_la: {
    name: 'Mầm Lá', types: ['co'],
    base: { hp: 55, atk: 50, def: 55, spd: 48 },
    catchRate: 0.45, baseExp: 62,
    learnset: [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la']],
    evolve: { to: 'la_vuong', level: 14 },
    look: { body: '#6cc04a', belly: '#e4f7c8', shape: 'tron', ears: 'none', crest: 'la', tail: 'la' },
    desc: 'Mầm cây biết đi. Thích đứng phơi nắng cả ngày.',
  },
  la_vuong: {
    name: 'Lá Vương', types: ['co'],
    base: { hp: 80, atk: 72, def: 78, spd: 60 },
    catchRate: 0.2, baseExp: 142,
    learnset: [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la'], [24, 'dam_sam']],
    evolve: null,
    look: { body: '#3f9a3a', belly: '#d6f0b4', shape: 'cao', ears: 'nhon', crest: 'la', tail: 'la', scale: 1.2 },
    desc: 'Vua của những tán lá. Cây cỏ nghiêng mình khi nó đi qua.',
  },

  // ---------- Thú hoang ----------
  chuot_bong: {
    name: 'Chuột Bông', types: ['thuong'],
    base: { hp: 40, atk: 45, def: 35, spd: 60 },
    catchRate: 0.6, baseExp: 45,
    learnset: [[1, 'can'], [5, 'huc'], [12, 'dam_sam']],
    evolve: null,
    look: { body: '#c8b8a6', belly: '#f5ece2', shape: 'tron', ears: 'tron', crest: 'none', tail: 'bong' },
    desc: 'Lông xù như bông gòn. Rất hay gặp ở Đồng Cỏ Gió.',
  },
  dom_dom: {
    name: 'Đom Đóm', types: ['sang'],
    base: { hp: 38, atk: 40, def: 38, spd: 70 },
    catchRate: 0.5, baseExp: 50,
    learnset: [[1, 'loe_sang'], [4, 'hat_ru'], [10, 'tia_sang']],
    evolve: null,
    look: { body: '#f2d14b', belly: '#fff6c9', shape: 'tron', ears: 'rau', crest: 'none', tail: 'sao', wings: 'canh' },
    desc: 'Chiếc đuôi phát sáng giúp lữ khách tìm đường ban đêm.',
  },
  doi_muc: {
    name: 'Dơi Mực', types: ['toi'],
    base: { hp: 45, atk: 52, def: 40, spd: 72 },
    catchRate: 0.45, baseExp: 55,
    learnset: [[1, 'bong_can'], [6, 'can'], [12, 'vuot_dem']],
    evolve: null,
    look: { body: '#5b4b8a', belly: '#b7a9de', shape: 'tron', ears: 'nhon', crest: 'none', tail: 'none', wings: 'doi', eye: '#c0392b' },
    desc: 'Ngủ ngày, săn đêm. Đôi cánh đen như mực.',
  },
  ech_mua: {
    name: 'Ếch Mưa', types: ['nuoc'],
    base: { hp: 55, atk: 45, def: 50, spd: 45 },
    catchRate: 0.5, baseExp: 52,
    learnset: [[1, 'ban_nuoc'], [5, 'huc'], [10, 'song_vo']],
    evolve: null,
    look: { body: '#59b7a6', belly: '#e3fff7', shape: 'dep', ears: 'none', crest: 'none', tail: 'none', bigEyes: true },
    desc: 'Kêu to báo hiệu trời sắp mưa.',
  },
  nam_lun: {
    name: 'Nấm Lùn', types: ['co'],
    base: { hp: 60, atk: 42, def: 60, spd: 30 },
    catchRate: 0.5, baseExp: 52,
    learnset: [[1, 'la_bay'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo']],
    evolve: null,
    look: { body: '#f1e3c8', belly: '#fff8ea', shape: 'cao', ears: 'none', crest: 'nam', tail: 'none' },
    desc: 'Rắc phấn ngủ lên kẻ nào dám dẫm vào nó.',
  },
  than_lua: {
    name: 'Thằn Lửa', types: ['lua'],
    base: { hp: 48, atk: 58, def: 45, spd: 55 },
    catchRate: 0.45, baseExp: 56,
    learnset: [[1, 'tan_lua'], [6, 'can'], [12, 'phun_lua']],
    evolve: null,
    look: { body: '#d9772b', belly: '#f9d39a', shape: 'dep', ears: 'none', crest: 'sung_nho', tail: 'lua' },
    desc: 'Thằn lằn ưa nắng, thích nằm trên đá nóng.',
  },
  cao_bong: {
    name: 'Cáo Bóng', types: ['toi'],
    base: { hp: 60, atk: 75, def: 55, spd: 80 },
    catchRate: 0.12, baseExp: 120,
    learnset: [[1, 'bong_can'], [1, 'huc'], [10, 'vuot_dem'], [16, 'dam_sam']],
    evolve: null,
    look: { body: '#3c3554', belly: '#8f86b5', shape: 'cao', ears: 'nhon', crest: 'none', tail: 'bong', eye: '#e6a817', scale: 1.15 },
    desc: 'Hiếm gặp. Tan vào bóng cây chỉ trong một cái chớp mắt.',
  },
  huou_nguyet: {
    name: 'Hươu Nguyệt', types: ['sang'],
    base: { hp: 70, atk: 65, def: 65, spd: 70 },
    catchRate: 0.1, baseExp: 125,
    learnset: [[1, 'loe_sang'], [1, 'huc'], [10, 'tia_sang'], [14, 'hat_ru']],
    evolve: null,
    look: { body: '#e9e2c4', belly: '#fffdf1', shape: 'cao', ears: 'sung', crest: 'sao', tail: 'bong', scale: 1.2 },
    desc: 'Rất hiếm. Chỉ xuất hiện dưới ánh trăng ở Rừng Sâu.',
  },
};

// Ba thú cho người chơi chọn lúc bắt đầu
G.STARTERS = ['hoa_khuyen', 'rai_suong', 'mam_la'];
