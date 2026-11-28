// =============================================================
// DANH SÁCH LOÀI THÚ (khớp THIET_KE_GAME.md mục 9)
// tier: pham | linh | huyen | ban_than | than (xem tiers.js)
// base: chỉ số gốc (hp, atk = Công, def = Thủ, spd = Tốc)
// catchRate: tỉ lệ bắt gốc 0–1 | baseExp: EXP gốc khi hạ con này
// learnset: [cấp, mã chiêu]
// evolve (ẩn với người chơi):
//   level   – cấp bắt đầu tiến hóa
//   default – dạng tiến hóa khi chưa rèn luyện hoặc hướng luyện không có nhánh riêng
//   atk / def / spd – dạng tiến hóa khi hướng rèn luyện đó cao nhất
//   dark    – nhánh Hắc Hóa, ưu tiên khi Âm Khí đủ
//   awaken  – Thức Tỉnh của thú khởi đầu (điều kiện Liên kết, làm ở ngày 3)
// look: hình vẽ tạm khi chưa có ảnh assets/monsters/<mã>.png
// =============================================================
window.G = window.G || {};

(function () {
  const STARTER_EXP = 64, EVOLVED_EXP = 150, AWAKEN_EXP = 210;

  G.MONSTERS = {
    // ================= DÒNG KHỞI ĐẦU: HỎA KHUYỂN =================
    hoa_khuyen: {
      name: 'Hỏa Khuyển', types: ['lua'], tier: 'pham',
      base: { hp: 45, atk: 60, def: 42, spd: 63 },
      catchRate: 0.45, baseExp: STARTER_EXP,
      learnset: [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua']],
      evolve: { level: 16, default: 'hoa_lang', atk: 'hoa_lang', def: 'nham_khuyen', spd: 'hoa_phong' },
      look: { body: '#e8663d', belly: '#ffd8a8', shape: 'tron', ears: 'nhon', crest: 'lua', tail: 'lua' },
      desc: 'Chú chó nhỏ có ngọn lửa trên đầu. Lửa cháy to khi nó vui.',
    },
    hoa_lang: {
      name: 'Hỏa Lang', types: ['lua'], tier: 'huyen',
      base: { hp: 68, atk: 92, def: 58, spd: 62 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua'], [24, 'dam_sam']],
      evolve: { awaken: 'kim_viem_lang' },
      look: { body: '#c9452a', belly: '#ffcf8a', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.2 },
      desc: 'Sói lửa dữ dội. Bờm lửa bùng lên mỗi khi lao vào trận.',
    },
    nham_khuyen: {
      name: 'Nham Khuyển', types: ['lua'], tier: 'huyen',
      base: { hp: 78, atk: 70, def: 92, spd: 40 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua'], [24, 'dam_sam']],
      evolve: { awaken: 'kim_viem_lang' },
      look: { body: '#6b4a3a', belly: '#ffb36b', shape: 'tron', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.2 },
      desc: 'Lớp lông hóa đá nham thạch, khe nứt vẫn rực lửa bên trong.',
    },
    hoa_phong: {
      name: 'Hỏa Phong', types: ['lua'], tier: 'huyen',
      base: { hp: 62, atk: 78, def: 50, spd: 90 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua'], [24, 'dam_sam']],
      evolve: { awaken: 'kim_viem_lang' },
      look: { body: '#e5683a', belly: '#ffd8a8', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.15 },
      desc: 'Chạy nhanh tới mức chỉ còn thấy vệt lửa như sao chổi.',
    },
    kim_viem_lang: {
      name: 'Kim Viêm Lang', types: ['lua', 'sang'], tier: 'ban_than',
      base: { hp: 78, atk: 98, def: 70, spd: 74 },
      catchRate: 0.05, baseExp: AWAKEN_EXP,
      learnset: [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua'], [24, 'dam_sam'], [30, 'tia_sang']],
      evolve: null,
      look: { body: '#f2d27a', belly: '#fff4d6', shape: 'cao', ears: 'nhon', crest: 'sao', tail: 'lua', scale: 1.3 },
      desc: 'Ngọn lửa vàng của lời thề gắn bó. Hiếm ai từng thấy tận mắt.',
    },

    // ================= DÒNG KHỞI ĐẦU: RÁI SƯƠNG =================
    rai_suong: {
      name: 'Rái Sương', types: ['nuoc'], tier: 'pham',
      base: { hp: 50, atk: 52, def: 58, spd: 50 },
      catchRate: 0.45, baseExp: STARTER_EXP,
      learnset: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu']],
      evolve: { level: 16, default: 'rai_trieu', atk: 'rai_trieu', def: 'rai_da_ngam', spd: 'rai_luot' },
      look: { body: '#4a9fd8', belly: '#dff1ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca' },
      desc: 'Rái cá tinh nghịch, thích trượt trên sương sớm.',
    },
    rai_trieu: {
      name: 'Rái Triều', types: ['nuoc'], tier: 'huyen',
      base: { hp: 72, atk: 88, def: 62, spd: 58 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu'], [24, 'dam_sam']],
      evolve: { awaken: 'thuong_hai_vuong' },
      look: { body: '#2f74b5', belly: '#cfe8ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca', scale: 1.25 },
      desc: 'Chiến binh rái cá, vây tay sắc như lưỡi đao nước.',
    },
    rai_da_ngam: {
      name: 'Rái Đá Ngầm', types: ['nuoc'], tier: 'huyen',
      base: { hp: 82, atk: 62, def: 94, spd: 42 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu'], [24, 'dam_sam']],
      evolve: { awaken: 'thuong_hai_vuong' },
      look: { body: '#3f78b0', belly: '#d6e9ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca', scale: 1.25 },
      desc: 'San hô và đá ngầm mọc kín lưng, sóng lớn cũng không lay nổi.',
    },
    rai_luot: {
      name: 'Rái Lướt', types: ['nuoc'], tier: 'huyen',
      base: { hp: 66, atk: 72, def: 54, spd: 88 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu'], [24, 'dam_sam']],
      evolve: { awaken: 'thuong_hai_vuong' },
      look: { body: '#5aa8e0', belly: '#e6f4ff', shape: 'dep', ears: 'tron', crest: 'none', tail: 'ca', scale: 1.15 },
      desc: 'Lướt trên mặt nước bằng chiếc đuôi dẹt như tấm ván.',
    },
    thuong_hai_vuong: {
      name: 'Thương Hải Vương', types: ['nuoc', 'sang'], tier: 'ban_than',
      base: { hp: 86, atk: 84, def: 80, spd: 70 },
      catchRate: 0.05, baseExp: AWAKEN_EXP,
      learnset: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu'], [24, 'dam_sam'], [30, 'tia_sang']],
      evolve: null,
      look: { body: '#8fc7f0', belly: '#ffffff', shape: 'cao', ears: 'tron', crest: 'sao', tail: 'ca', scale: 1.3 },
      desc: 'Vua của biển cả, viên ngọc trên trán sáng như trăng rằm.',
    },

    // ================= DÒNG KHỞI ĐẦU: MẦM LÁ =================
    mam_la: {
      name: 'Mầm Lá', types: ['co'], tier: 'pham',
      base: { hp: 55, atk: 50, def: 55, spd: 48 },
      catchRate: 0.45, baseExp: STARTER_EXP,
      learnset: [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la']],
      evolve: { level: 16, default: 'la_kiem', atk: 'la_kiem', def: 'co_moc', spd: 'phong_diep' },
      look: { body: '#6cc04a', belly: '#e4f7c8', shape: 'tron', ears: 'none', crest: 'la', tail: 'la' },
      desc: 'Mầm cây biết đi. Thích đứng phơi nắng cả ngày.',
    },
    la_kiem: {
      name: 'Lá Kiếm', types: ['co'], tier: 'huyen',
      base: { hp: 66, atk: 90, def: 60, spd: 64 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la'], [24, 'dam_sam']],
      evolve: { awaken: 'thanh_moc_vuong' },
      look: { body: '#5bb04a', belly: '#dff3c8', shape: 'cao', ears: 'nhon', crest: 'la', tail: 'la', scale: 1.15 },
      desc: 'Hai tay là hai lưỡi lá sắc, chém đứt cả cành cây.',
    },
    co_moc: {
      name: 'Cổ Mộc', types: ['co'], tier: 'huyen',
      base: { hp: 86, atk: 64, def: 92, spd: 38 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la'], [24, 'dam_sam']],
      evolve: { awaken: 'thanh_moc_vuong' },
      look: { body: '#7a5a3a', belly: '#b8e08a', shape: 'tron', ears: 'none', crest: 'la', tail: 'none', scale: 1.25 },
      desc: 'Da dày như vỏ cây cổ thụ, rễ bám chặt xuống đất.',
    },
    phong_diep: {
      name: 'Phong Diệp', types: ['co'], tier: 'huyen',
      base: { hp: 64, atk: 74, def: 52, spd: 90 },
      catchRate: 0.2, baseExp: EVOLVED_EXP,
      learnset: [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la'], [24, 'dam_sam']],
      evolve: { awaken: 'thanh_moc_vuong' },
      look: { body: '#a6d98a', belly: '#effae6', shape: 'cao', ears: 'none', crest: 'la', tail: 'la', wings: 'canh', scale: 1.15 },
      desc: 'Nhẹ như chiếc lá, gió thổi qua là bay vút lên.',
    },
    thanh_moc_vuong: {
      name: 'Thanh Mộc Vương', types: ['co', 'sang'], tier: 'ban_than',
      base: { hp: 90, atk: 80, def: 84, spd: 66 },
      catchRate: 0.05, baseExp: AWAKEN_EXP,
      learnset: [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la'], [24, 'dam_sam'], [30, 'tia_sang']],
      evolve: null,
      look: { body: '#4f9a3f', belly: '#e8f6d8', shape: 'cao', ears: 'nhon', crest: 'sao', tail: 'la', scale: 1.3 },
      desc: 'Vương miện hoa phát sáng. Nơi nó đi qua, cây cỏ đâm chồi.',
    },

    // ================= THÚ HOANG =================
    chuot_bong: {
      name: 'Chuột Bông', types: ['thuong'], tier: 'pham',
      base: { hp: 40, atk: 45, def: 35, spd: 60 },
      catchRate: 0.6, baseExp: 45,
      learnset: [[1, 'can'], [5, 'huc'], [14, 'dam_sam']],
      evolve: { level: 12, default: 'chuot_chien', atk: 'chuot_chien', spd: 'chuot_gio' },
      look: { body: '#c8b8a6', belly: '#f5ece2', shape: 'tron', ears: 'tron', crest: 'none', tail: 'bong' },
      desc: 'Lông xù như bông gòn. Rất hay gặp ở Đồng Cỏ Gió.',
    },
    chuot_chien: {
      name: 'Chuột Chiến', types: ['thuong'], tier: 'linh',
      base: { hp: 60, atk: 80, def: 45, spd: 55 },
      catchRate: 0.3, baseExp: 120,
      learnset: [[1, 'can'], [5, 'huc'], [14, 'dam_sam']],
      evolve: null,
      look: { body: '#b7a48f', belly: '#efe3d3', shape: 'cao', ears: 'tron', crest: 'none', tail: 'dai', scale: 1.1 },
      desc: 'Chú chuột chiến binh với chiếc khăn đỏ và vết sẹo trên mắt.',
    },
    chuot_gio: {
      name: 'Chuột Gió', types: ['thuong'], tier: 'linh',
      base: { hp: 50, atk: 62, def: 40, spd: 88 },
      catchRate: 0.3, baseExp: 120,
      learnset: [[1, 'can'], [5, 'huc'], [14, 'dam_sam']],
      evolve: null,
      look: { body: '#d7cbbb', belly: '#fbf6ef', shape: 'cao', ears: 'dai', crest: 'none', tail: 'bong', scale: 1.1 },
      desc: 'Chạy nhanh tới mức lông và tai luôn bị gió thổi bạt ra sau.',
    },
    dom_dom: {
      name: 'Đom Đóm', types: ['sang'], tier: 'pham',
      base: { hp: 38, atk: 40, def: 38, spd: 70 },
      catchRate: 0.5, baseExp: 50,
      learnset: [[1, 'loe_sang'], [4, 'hat_ru'], [10, 'tia_sang']],
      evolve: { level: 14, default: 'buom_den', dark: 'buom_ma' },
      look: { body: '#f2d14b', belly: '#fff6c9', shape: 'tron', ears: 'rau', crest: 'none', tail: 'sao', wings: 'canh' },
      desc: 'Chiếc đuôi phát sáng giúp lữ khách tìm đường ban đêm.',
    },
    buom_den: {
      name: 'Bướm Đèn', types: ['sang'], tier: 'linh',
      base: { hp: 55, atk: 58, def: 52, spd: 80 },
      catchRate: 0.3, baseExp: 125,
      learnset: [[1, 'loe_sang'], [4, 'hat_ru'], [10, 'tia_sang']],
      evolve: null,
      look: { body: '#f5d76e', belly: '#fff3c4', shape: 'cao', ears: 'rau', crest: 'none', tail: 'sao', wings: 'canh', scale: 1.1 },
      desc: 'Đôi cánh như đèn lồng giấy, tỏa ánh sáng ấm áp.',
    },
    buom_ma: {
      name: 'Bướm Ma', types: ['toi'], tier: 'linh',
      base: { hp: 56, atk: 72, def: 50, spd: 72 },
      catchRate: 0.3, baseExp: 130,
      learnset: [[1, 'bong_can'], [4, 'hat_ru'], [14, 'vuot_dem']],
      evolve: null,
      look: { body: '#4b3a6b', belly: '#9d8cc4', shape: 'cao', ears: 'rau', crest: 'none', tail: 'none', wings: 'canh', eye: '#c7f08a', scale: 1.1 },
      desc: 'Có người bảo nó từng là một con đom đóm lạc giữa Rừng Sâu.',
    },
    ech_mua: {
      name: 'Ếch Mưa', types: ['nuoc'], tier: 'pham',
      base: { hp: 55, atk: 45, def: 50, spd: 45 },
      catchRate: 0.5, baseExp: 52,
      learnset: [[1, 'ban_nuoc'], [5, 'huc'], [10, 'song_vo']],
      evolve: { level: 15, default: 'coc_da', def: 'coc_da', atk: 'ech_bao' },
      look: { body: '#59b7a6', belly: '#e3fff7', shape: 'dep', ears: 'none', crest: 'none', tail: 'none', bigEyes: true },
      desc: 'Kêu to báo hiệu trời sắp mưa.',
    },
    coc_da: {
      name: 'Cóc Đá', types: ['nuoc'], tier: 'linh',
      base: { hp: 78, atk: 55, def: 82, spd: 30 },
      catchRate: 0.3, baseExp: 125,
      learnset: [[1, 'ban_nuoc'], [5, 'huc'], [10, 'song_vo'], [20, 'thuy_trieu']],
      evolve: null,
      look: { body: '#6f8f7a', belly: '#d9e8dc', shape: 'dep', ears: 'none', crest: 'none', tail: 'none', bigEyes: true, scale: 1.15 },
      desc: 'Da phủ rêu đá, trên đầu lúc nào cũng có một đám mây mưa nhỏ.',
    },
    ech_bao: {
      name: 'Ếch Bão', types: ['nuoc'], tier: 'linh',
      base: { hp: 62, atk: 80, def: 50, spd: 53 },
      catchRate: 0.3, baseExp: 125,
      learnset: [[1, 'ban_nuoc'], [5, 'huc'], [10, 'song_vo'], [20, 'thuy_trieu']],
      evolve: null,
      look: { body: '#2f6fb5', belly: '#cfe3ff', shape: 'dep', ears: 'none', crest: 'giot', tail: 'none', bigEyes: true, scale: 1.15 },
      desc: 'Vòng xoáy trên lưng cuộn lên mỗi khi nó nổi giận.',
    },
    nam_lun: {
      name: 'Nấm Lùn', types: ['co'], tier: 'pham',
      base: { hp: 60, atk: 42, def: 60, spd: 30 },
      catchRate: 0.5, baseExp: 52,
      learnset: [[1, 'la_bay'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo']],
      evolve: { level: 15, default: 'nam_co_thu', dark: 'nam_doc_ma' },
      look: { body: '#f1e3c8', belly: '#fff8ea', shape: 'cao', ears: 'none', crest: 'nam', tail: 'none' },
      desc: 'Rắc phấn ngủ lên kẻ nào dám dẫm vào nó.',
    },
    nam_co_thu: {
      name: 'Nấm Cổ Thụ', types: ['co'], tier: 'linh',
      base: { hp: 80, atk: 55, def: 75, spd: 35 },
      catchRate: 0.3, baseExp: 125,
      learnset: [[1, 'la_bay'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo'], [20, 'bao_la']],
      evolve: null,
      look: { body: '#e8d9b8', belly: '#fff8ea', shape: 'cao', ears: 'none', crest: 'nam', cap: '#a8743a', tail: 'none', scale: 1.2 },
      desc: 'Đã sống hàng trăm năm, rêu và nấm nhỏ mọc kín chiếc mũ.',
    },
    nam_doc_ma: {
      name: 'Nấm Độc Ma', types: ['co', 'toi'], tier: 'linh',
      base: { hp: 70, atk: 70, def: 60, spd: 50 },
      catchRate: 0.3, baseExp: 130,
      learnset: [[1, 'bong_can'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo'], [18, 'vuot_dem']],
      evolve: null,
      look: { body: '#cfc0e0', belly: '#efe6f7', shape: 'cao', ears: 'none', crest: 'nam', cap: '#5b3a8a', tail: 'none', eye: '#7cff7a', scale: 1.15 },
      desc: 'Đốm xanh trên mũ phát sáng trong đêm. Đừng hít phải bào tử của nó.',
    },
    oc_than: {
      name: 'Ốc Than', types: ['lua'], tier: 'pham',
      base: { hp: 50, atk: 48, def: 62, spd: 30 },
      catchRate: 0.5, baseExp: 54,
      learnset: [[1, 'tan_lua'], [5, 'huc'], [12, 'phun_lua']],
      evolve: { level: 16, default: 'oc_hoa_son' },
      look: { body: '#8a7b6b', belly: '#e9d8c4', shape: 'dep', ears: 'rau', crest: 'none', tail: 'lua' },
      desc: 'Chiếc vỏ là một cục than hồng. Chậm chạp và rất hay buồn ngủ.',
    },
    oc_hoa_son: {
      name: 'Ốc Hỏa Sơn', types: ['lua'], tier: 'linh',
      base: { hp: 70, atk: 72, def: 80, spd: 28 },
      catchRate: 0.3, baseExp: 125,
      learnset: [[1, 'tan_lua'], [5, 'huc'], [12, 'phun_lua'], [20, 'lao_lua']],
      evolve: null,
      look: { body: '#7b5a48', belly: '#f0c9a0', shape: 'dep', ears: 'rau', crest: 'lua', tail: 'lua', scale: 1.2 },
      desc: 'Cõng cả một ngọn núi lửa nhỏ, thỉnh thoảng lại phun khói.',
    },
    doi_muc: {
      name: 'Dơi Mực', types: ['toi'], tier: 'pham',
      base: { hp: 45, atk: 52, def: 40, spd: 72 },
      catchRate: 0.45, baseExp: 55,
      learnset: [[1, 'bong_can'], [6, 'can'], [12, 'vuot_dem']],
      evolve: { level: 18, default: 'doi_huyet_nguyet' },
      look: { body: '#5b4b8a', belly: '#b7a9de', shape: 'tron', ears: 'nhon', crest: 'none', tail: 'none', wings: 'doi', eye: '#c0392b' },
      desc: 'Ngủ ngày, săn đêm. Đôi cánh đen như mực.',
    },
    doi_huyet_nguyet: {
      name: 'Dơi Huyết Nguyệt', types: ['toi'], tier: 'huyen',
      base: { hp: 70, atk: 80, def: 55, spd: 80 },
      catchRate: 0.15, baseExp: 150,
      learnset: [[1, 'bong_can'], [6, 'can'], [12, 'vuot_dem'], [22, 'dam_sam']],
      evolve: null,
      look: { body: '#5a1f2e', belly: '#c97b8a', shape: 'tron', ears: 'nhon', crest: 'none', tail: 'none', wings: 'doi', eye: '#ffd54a', scale: 1.25 },
      desc: 'Vết trăng lưỡi liềm trên ngực đỏ lên mỗi đêm trăng máu.',
    },
    cao_bong: {
      name: 'Cáo Bóng', types: ['toi'], tier: 'huyen',
      base: { hp: 60, atk: 75, def: 55, spd: 80 },
      catchRate: 0.12, baseExp: 145,
      learnset: [[1, 'bong_can'], [1, 'huc'], [10, 'vuot_dem'], [16, 'dam_sam']],
      evolve: null,
      look: { body: '#3c3554', belly: '#8f86b5', shape: 'cao', ears: 'nhon', crest: 'none', tail: 'bong', eye: '#e6a817', scale: 1.15 },
      desc: 'Hiếm gặp. Tan vào bóng cây chỉ trong một cái chớp mắt.',
    },
    huou_nguyet: {
      name: 'Hươu Nguyệt', types: ['sang'], tier: 'huyen',
      base: { hp: 70, atk: 65, def: 65, spd: 70 },
      catchRate: 0.1, baseExp: 150,
      learnset: [[1, 'loe_sang'], [1, 'huc'], [10, 'tia_sang'], [14, 'hat_ru']],
      evolve: null,
      look: { body: '#e9e2c4', belly: '#fffdf1', shape: 'cao', ears: 'sung', crest: 'sao', tail: 'bong', scale: 1.2 },
      desc: 'Rất hiếm. Chỉ xuất hiện dưới ánh trăng ở Rừng Sâu.',
    },
  };

  // Ba thú cho người chơi chọn lúc bắt đầu
  G.STARTERS = ['hoa_khuyen', 'rai_suong', 'mam_la'];

  // Mã cũ của bản thử v0.1 → mã mới (để file lưu cũ vẫn chơi tiếp được)
  G.SPECIES_ALIAS = { la_vuong: 'la_kiem', than_lua: 'oc_than' };
})();
