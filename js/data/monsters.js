// =============================================================
// DANH SÁCH LOÀI THÚ (khớp THIET_KE_GAME.md mục 8)
// tier: pham | linh | huyen | ban_than | than (xem tiers.js)
// base: chỉ số gốc (hp, atk = Công, def = Thủ, spd = Tốc)
// catchRate: tỉ lệ bắt gốc 0–1 | baseExp: EXP gốc khi hạ con này
// learnset: [cấp, mã chiêu]
// evolve (ẩn với người chơi):
//   level        – cấp tiến hóa
//   levelLowApt  – cấp tiến hóa nếu tư chất dưới 60 (chỉ dùng cho dạng cuối thú khởi đầu)
//   default      – dạng tiến hóa mặc định
//   atk/def/spd  – dạng tiến hóa khi hướng rèn luyện đó cao nhất (chỉ thú khởi đầu)
//   bond         – hướng Ánh Sáng khi Liên kết đủ cao (chỉ thú khởi đầu)
//   dark         – Hắc Hóa khi Âm Khí đủ (chỉ thú được chỉ định: 3 thú khởi đầu)
// look: hình vẽ tạm khi chưa có ảnh assets/monsters/<mã>.png
// =============================================================
window.G = window.G || {};

(function () {
  const S1_EXP = 64, S2_EXP = 150, S3_EXP = 220;

  // Bộ chiêu theo hệ cho dòng khởi đầu
  const LS = {
    lua:  [[1, 'can'], [1, 'tan_lua'], [7, 'huc'], [11, 'phun_lua'], [18, 'lao_lua'], [24, 'dam_sam']],
    nuoc: [[1, 'can'], [1, 'ban_nuoc'], [7, 'huc'], [11, 'song_vo'], [18, 'thuy_trieu'], [24, 'dam_sam']],
    co:   [[1, 'can'], [1, 'la_bay'], [6, 'quang_hop'], [11, 'roi_leo'], [18, 'bao_la'], [24, 'dam_sam']],
  };
  const LIGHT = [[16, 'loe_sang'], [28, 'tia_sang']];
  const DARK = [[16, 'bong_can'], [26, 'vuot_dem']];
  const FINAL_EVO = (to) => ({ level: 36, levelLowApt: 40, default: to });

  G.MONSTERS = {
    // ================= DÒNG KHỞI ĐẦU: HỎA KHUYỂN =================
    hoa_khuyen: {
      name: 'Hỏa Khuyển', types: ['lua'], tier: 'pham', base: { hp: 45, atk: 60, def: 42, spd: 63 },
      catchRate: 0.45, baseExp: S1_EXP, learnset: LS.lua.slice(0, 5),
      evolve: { level: 16, default: 'hoa_lang', atk: 'hoa_lang', def: 'nham_khuyen', spd: 'hoa_phong', bond: 'kim_viem_lang', dark: 'hac_viem_khuyen' },
      look: { body: '#e8663d', belly: '#ffd8a8', shape: 'tron', ears: 'nhon', crest: 'lua', tail: 'lua' },
      desc: 'Chú chó nhỏ có ngọn lửa trên đầu. Lửa cháy to khi nó vui.',
    },
    hoa_lang: {
      name: 'Hỏa Lang', types: ['lua'], tier: 'huyen', base: { hp: 68, atk: 92, def: 58, spd: 62 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.lua, evolve: FINAL_EVO('viem_lang_vuong'),
      look: { body: '#c9452a', belly: '#ffcf8a', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.2 },
      desc: 'Sói lửa dữ dội. Bờm lửa bùng lên mỗi khi lao vào trận.',
    },
    nham_khuyen: {
      name: 'Nham Khuyển', types: ['lua'], tier: 'huyen', base: { hp: 78, atk: 70, def: 92, spd: 40 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.lua, evolve: FINAL_EVO('nham_giap_lang'),
      look: { body: '#6b4a3a', belly: '#ffb36b', shape: 'tron', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.2 },
      desc: 'Lớp lông hóa đá nham thạch, khe nứt vẫn rực lửa bên trong.',
    },
    hoa_phong: {
      name: 'Hỏa Phong', types: ['lua'], tier: 'huyen', base: { hp: 62, atk: 78, def: 50, spd: 90 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.lua, evolve: FINAL_EVO('luu_tinh_lang'),
      look: { body: '#e5683a', belly: '#ffd8a8', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.15 },
      desc: 'Chạy nhanh tới mức chỉ còn thấy vệt lửa như sao chổi.',
    },
    kim_viem_lang: {
      name: 'Kim Viêm Lang', types: ['lua', 'sang'], tier: 'huyen', base: { hp: 72, atk: 80, def: 66, spd: 72 },
      catchRate: 0.15, baseExp: S2_EXP, learnset: LS.lua.concat(LIGHT), evolve: FINAL_EVO('thai_duong_lang'),
      look: { body: '#f2d27a', belly: '#fff4d6', shape: 'cao', ears: 'nhon', crest: 'sao', tail: 'lua', scale: 1.2 },
      desc: 'Ngọn lửa vàng của sự gắn bó. Hiếm ai từng thấy tận mắt.',
    },
    hac_viem_khuyen: {
      name: 'Hắc Viêm Khuyển', types: ['lua', 'toi'], tier: 'huyen', base: { hp: 64, atk: 92, def: 52, spd: 82 },
      catchRate: 0.15, baseExp: S2_EXP, learnset: LS.lua.concat(DARK), evolve: FINAL_EVO('hac_viem_ma_lang'),
      look: { body: '#3a2a3a', belly: '#8a6a9a', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', eye: '#e2463b', scale: 1.2 },
      desc: 'Ngọn lửa đã nhuốm màu đêm. Đôi mắt đỏ rực trong bóng tối.',
    },
    viem_lang_vuong: {
      name: 'Viêm Lang Vương', types: ['lua'], tier: 'ban_than', base: { hp: 76, atk: 108, def: 66, spd: 70 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.lua.concat([[36, 'lao_lua']]), evolve: null,
      look: { body: '#b8331f', belly: '#ffc27a', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.35 },
      desc: 'Vua sói lửa. Bờm lửa như vương miện, tiếng hú làm rừng rung chuyển.',
    },
    nham_giap_lang: {
      name: 'Nham Giáp Lang', types: ['lua'], tier: 'ban_than', base: { hp: 90, atk: 78, def: 112, spd: 40 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.lua, evolve: null,
      look: { body: '#4a3a32', belly: '#ff9a4a', shape: 'tron', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.35 },
      desc: 'Giáp đá nham thạch dày tới mức không đòn nào xuyên qua nổi.',
    },
    luu_tinh_lang: {
      name: 'Lưu Tinh Lang', types: ['lua'], tier: 'ban_than', base: { hp: 70, atk: 88, def: 56, spd: 106 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.lua, evolve: null,
      look: { body: '#ff7a3a', belly: '#ffe0b0', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', scale: 1.3 },
      desc: 'Lao đi như sao băng, để lại vệt lửa dài trên trời đêm.',
    },
    thai_duong_lang: {
      name: 'Thái Dương Lang', types: ['lua', 'sang'], tier: 'ban_than', base: { hp: 84, atk: 90, def: 76, spd: 80 },
      catchRate: 0.03, baseExp: S3_EXP, learnset: LS.lua.concat(LIGHT), evolve: null,
      look: { body: '#ffe08a', belly: '#fffaf0', shape: 'cao', ears: 'nhon', crest: 'sao', tail: 'lua', scale: 1.4 },
      desc: 'Rực sáng như mặt trời. Chỉ xuất hiện bên người nó tin tưởng nhất.',
    },
    hac_viem_ma_lang: {
      name: 'Hắc Viêm Ma Lang', types: ['lua', 'toi'], tier: 'ban_than', base: { hp: 72, atk: 104, def: 60, spd: 94 },
      catchRate: 0.03, baseExp: S3_EXP, learnset: LS.lua.concat(DARK), evolve: null,
      look: { body: '#24182a', belly: '#6a4a8a', shape: 'cao', ears: 'nhon', crest: 'lua', tail: 'lua', eye: '#ff3b3b', scale: 1.4 },
      desc: 'Lửa tím đen bao quanh thân. Người ta bảo nó sinh ra từ bóng tối của Rừng Sâu.',
    },

    // ================= DÒNG KHỞI ĐẦU: RÁI SƯƠNG =================
    rai_suong: {
      name: 'Rái Sương', types: ['nuoc'], tier: 'pham', base: { hp: 50, atk: 52, def: 58, spd: 50 },
      catchRate: 0.45, baseExp: S1_EXP, learnset: LS.nuoc.slice(0, 5),
      evolve: { level: 16, default: 'rai_trieu', atk: 'rai_trieu', def: 'rai_da_ngam', spd: 'rai_luot', bond: 'thuong_hai_vuong', dark: 'rai_hac_thuy' },
      look: { body: '#4a9fd8', belly: '#dff1ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca' },
      desc: 'Rái cá tinh nghịch, thích trượt trên sương sớm.',
    },
    rai_trieu: {
      name: 'Rái Triều', types: ['nuoc'], tier: 'huyen', base: { hp: 72, atk: 88, def: 62, spd: 58 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.nuoc, evolve: FINAL_EVO('rai_hai_tuong'),
      look: { body: '#2f74b5', belly: '#cfe8ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca', scale: 1.25 },
      desc: 'Chiến binh rái cá, vây tay sắc như lưỡi đao nước.',
    },
    rai_da_ngam: {
      name: 'Rái Đá Ngầm', types: ['nuoc'], tier: 'huyen', base: { hp: 82, atk: 62, def: 94, spd: 42 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.nuoc, evolve: FINAL_EVO('rai_ran_vuong'),
      look: { body: '#3f78b0', belly: '#d6e9ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca', scale: 1.25 },
      desc: 'San hô và đá ngầm mọc kín lưng, sóng lớn cũng không lay nổi.',
    },
    rai_luot: {
      name: 'Rái Lướt', types: ['nuoc'], tier: 'huyen', base: { hp: 66, atk: 72, def: 54, spd: 88 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.nuoc, evolve: FINAL_EVO('rai_cuong_luu'),
      look: { body: '#5aa8e0', belly: '#e6f4ff', shape: 'dep', ears: 'tron', crest: 'none', tail: 'ca', scale: 1.15 },
      desc: 'Lướt trên mặt nước bằng chiếc đuôi dẹt như tấm ván.',
    },
    thuong_hai_vuong: {
      name: 'Thương Hải Vương', types: ['nuoc', 'sang'], tier: 'huyen', base: { hp: 80, atk: 72, def: 72, spd: 66 },
      catchRate: 0.15, baseExp: S2_EXP, learnset: LS.nuoc.concat(LIGHT), evolve: FINAL_EVO('dai_duong_vuong'),
      look: { body: '#8fc7f0', belly: '#ffffff', shape: 'cao', ears: 'tron', crest: 'sao', tail: 'ca', scale: 1.2 },
      desc: 'Viên ngọc trên trán sáng lên khi nó ở cạnh người thân thiết.',
    },
    rai_hac_thuy: {
      name: 'Rái Hắc Thủy', types: ['nuoc', 'toi'], tier: 'huyen', base: { hp: 72, atk: 86, def: 58, spd: 74 },
      catchRate: 0.15, baseExp: S2_EXP, learnset: LS.nuoc.concat(DARK), evolve: FINAL_EVO('vuc_tham_vuong'),
      look: { body: '#1f2a4a', belly: '#6a7ab0', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca', eye: '#b06aff', scale: 1.2 },
      desc: 'Nước quanh nó đen như mực. Ánh tím lập lòe trong mắt.',
    },
    rai_hai_tuong: {
      name: 'Rái Hải Tướng', types: ['nuoc'], tier: 'ban_than', base: { hp: 82, atk: 104, def: 72, spd: 62 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.nuoc.concat([[36, 'thuy_trieu']]), evolve: null,
      look: { body: '#245f9a', belly: '#cfe8ff', shape: 'cao', ears: 'tron', crest: 'giot', tail: 'ca', scale: 1.35 },
      desc: 'Vị tướng của biển cả, khoác áo choàng là một con sóng bạc đầu.',
    },
    rai_ran_vuong: {
      name: 'Rái Rạn Vương', types: ['nuoc'], tier: 'ban_than', base: { hp: 94, atk: 70, def: 114, spd: 42 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.nuoc, evolve: null,
      look: { body: '#356aa0', belly: '#d6e9ff', shape: 'dep', ears: 'tron', crest: 'giot', tail: 'ca', scale: 1.4 },
      desc: 'Cõng cả một rạn san hô trên lưng, cá nhỏ bơi quanh như nhà.',
    },
    rai_cuong_luu: {
      name: 'Rái Cuồng Lưu', types: ['nuoc'], tier: 'ban_than', base: { hp: 74, atk: 84, def: 60, spd: 102 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.nuoc, evolve: null,
      look: { body: '#4aa0e8', belly: '#e6f4ff', shape: 'dep', ears: 'tron', crest: 'none', tail: 'ca', scale: 1.3 },
      desc: 'Cưỡi trên dòng nước xiết của chính mình, nhanh như thác đổ.',
    },
    dai_duong_vuong: {
      name: 'Đại Dương Vương', types: ['nuoc', 'sang'], tier: 'ban_than', base: { hp: 92, atk: 82, def: 82, spd: 74 },
      catchRate: 0.03, baseExp: S3_EXP, learnset: LS.nuoc.concat(LIGHT), evolve: null,
      look: { body: '#a8d8f8', belly: '#ffffff', shape: 'cao', ears: 'tron', crest: 'sao', tail: 'ca', scale: 1.4 },
      desc: 'Vua của đại dương. Bờm nước lấp lánh như cực quang.',
    },
    vuc_tham_vuong: {
      name: 'Vực Thẳm Vương', types: ['nuoc', 'toi'], tier: 'ban_than', base: { hp: 82, atk: 100, def: 66, spd: 82 },
      catchRate: 0.03, baseExp: S3_EXP, learnset: LS.nuoc.concat(DARK), evolve: null,
      look: { body: '#141c36', belly: '#4a5a90', shape: 'cao', ears: 'tron', crest: 'giot', tail: 'ca', eye: '#c08aff', scale: 1.4 },
      desc: 'Đến từ vực sâu không ánh sáng. Hoa văn tím phát sáng dọc thân.',
    },

    // ================= DÒNG KHỞI ĐẦU: MẦM LÁ =================
    mam_la: {
      name: 'Mầm Lá', types: ['co'], tier: 'pham', base: { hp: 55, atk: 50, def: 55, spd: 48 },
      catchRate: 0.45, baseExp: S1_EXP, learnset: LS.co.slice(0, 5),
      evolve: { level: 16, default: 'la_kiem', atk: 'la_kiem', def: 'co_moc', spd: 'phong_diep', bond: 'thanh_moc_vuong', dark: 'hac_dang' },
      look: { body: '#6cc04a', belly: '#e4f7c8', shape: 'tron', ears: 'none', crest: 'la', tail: 'la' },
      desc: 'Mầm cây biết đi. Thích đứng phơi nắng cả ngày.',
    },
    la_kiem: {
      name: 'Lá Kiếm', types: ['co'], tier: 'huyen', base: { hp: 66, atk: 90, def: 60, spd: 64 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.co, evolve: FINAL_EVO('kiem_diep_tuong'),
      look: { body: '#5bb04a', belly: '#dff3c8', shape: 'cao', ears: 'nhon', crest: 'la', tail: 'la', scale: 1.15 },
      desc: 'Hai tay là hai lưỡi lá sắc, chém đứt cả cành cây.',
    },
    co_moc: {
      name: 'Cổ Mộc', types: ['co'], tier: 'huyen', base: { hp: 86, atk: 64, def: 92, spd: 38 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.co, evolve: FINAL_EVO('co_thu_vuong'),
      look: { body: '#7a5a3a', belly: '#b8e08a', shape: 'tron', ears: 'none', crest: 'la', tail: 'none', scale: 1.25 },
      desc: 'Da dày như vỏ cây cổ thụ, rễ bám chặt xuống đất.',
    },
    phong_diep: {
      name: 'Phong Diệp', types: ['co'], tier: 'huyen', base: { hp: 64, atk: 74, def: 52, spd: 90 },
      catchRate: 0.2, baseExp: S2_EXP, learnset: LS.co, evolve: FINAL_EVO('phong_diep_tien'),
      look: { body: '#a6d98a', belly: '#effae6', shape: 'cao', ears: 'none', crest: 'la', tail: 'la', wings: 'canh', scale: 1.15 },
      desc: 'Nhẹ như chiếc lá, gió thổi qua là bay vút lên.',
    },
    thanh_moc_vuong: {
      name: 'Thanh Mộc Vương', types: ['co', 'sang'], tier: 'huyen', base: { hp: 82, atk: 70, def: 76, spd: 62 },
      catchRate: 0.15, baseExp: S2_EXP, learnset: LS.co.concat(LIGHT), evolve: FINAL_EVO('van_hoa_vuong'),
      look: { body: '#4f9a3f', belly: '#e8f6d8', shape: 'cao', ears: 'nhon', crest: 'sao', tail: 'la', scale: 1.2 },
      desc: 'Vương miện hoa phát sáng. Nơi nó đi qua, cây cỏ đâm chồi.',
    },
    hac_dang: {
      name: 'Hắc Đằng', types: ['co', 'toi'], tier: 'huyen', base: { hp: 72, atk: 88, def: 62, spd: 68 },
      catchRate: 0.15, baseExp: S2_EXP, learnset: LS.co.concat(DARK), evolve: FINAL_EVO('gai_dem_vuong'),
      look: { body: '#3a2a4a', belly: '#7a5a9a', shape: 'cao', ears: 'none', crest: 'la', tail: 'la', eye: '#c08aff', scale: 1.2 },
      desc: 'Dây leo đen đầy gai mọc ra thay cho những chiếc lá non.',
    },
    kiem_diep_tuong: {
      name: 'Kiếm Diệp Tướng', types: ['co'], tier: 'ban_than', base: { hp: 74, atk: 108, def: 68, spd: 70 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.co.concat([[36, 'bao_la']]), evolve: null,
      look: { body: '#3f9a3a', belly: '#d6f0b4', shape: 'cao', ears: 'nhon', crest: 'la', tail: 'la', scale: 1.35 },
      desc: 'Vị tướng của rừng xanh, áo giáp vỏ cây và đôi kiếm lá.',
    },
    co_thu_vuong: {
      name: 'Cổ Thụ Vương', types: ['co'], tier: 'ban_than', base: { hp: 100, atk: 72, def: 110, spd: 38 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.co, evolve: null,
      look: { body: '#6a4a2a', belly: '#a8d878', shape: 'tron', ears: 'none', crest: 'la', tail: 'none', scale: 1.45 },
      desc: 'Một cây cổ thụ biết đi. Tán lá trên lưng che mát cả một khoảng rừng.',
    },
    phong_diep_tien: {
      name: 'Phong Diệp Tiên', types: ['co'], tier: 'ban_than', base: { hp: 72, atk: 84, def: 58, spd: 106 },
      catchRate: 0.05, baseExp: S3_EXP, learnset: LS.co, evolve: null,
      look: { body: '#c0e8a0', belly: '#f5fff0', shape: 'cao', ears: 'none', crest: 'la', tail: 'la', wings: 'canh', scale: 1.3 },
      desc: 'Bay lượn giữa cơn lốc lá, nhẹ nhàng như một nàng tiên gió.',
    },
    van_hoa_vuong: {
      name: 'Vạn Hoa Vương', types: ['co', 'sang'], tier: 'ban_than', base: { hp: 94, atk: 80, def: 86, spd: 70 },
      catchRate: 0.03, baseExp: S3_EXP, learnset: LS.co.concat(LIGHT), evolve: null,
      look: { body: '#5aa84a', belly: '#f5fff0', shape: 'cao', ears: 'nhon', crest: 'sao', tail: 'la', scale: 1.4 },
      desc: 'Vua của muôn hoa. Mỗi bước chân nở ra một đóa hoa sáng.',
    },
    gai_dem_vuong: {
      name: 'Gai Đêm Vương', types: ['co', 'toi'], tier: 'ban_than', base: { hp: 80, atk: 102, def: 70, spd: 78 },
      catchRate: 0.03, baseExp: S3_EXP, learnset: LS.co.concat(DARK), evolve: null,
      look: { body: '#2a1a3a', belly: '#6a4a8a', shape: 'cao', ears: 'nhon', crest: 'la', tail: 'la', eye: '#d08aff', scale: 1.4 },
      desc: 'Vương miện gai đen. Dây leo của nó trói chặt mọi thứ trong bóng tối.',
    },

    // ================= THÚ HOANG VÙNG 1 =================
    chuot_bong: {
      name: 'Chuột Bông', types: ['thuong'], tier: 'pham', base: { hp: 40, atk: 45, def: 35, spd: 60 },
      catchRate: 0.6, baseExp: 45, learnset: [[1, 'can'], [5, 'huc'], [14, 'dam_sam']],
      evolve: { level: 12, default: 'chuot_gio' },
      look: { body: '#c8b8a6', belly: '#f5ece2', shape: 'tron', ears: 'tron', crest: 'none', tail: 'bong' },
      desc: 'Lông xù như bông gòn. Rất hay gặp ở Đồng Cỏ Gió.',
    },
    chuot_gio: {
      name: 'Chuột Gió', types: ['thuong'], tier: 'linh', base: { hp: 50, atk: 62, def: 40, spd: 88 },
      catchRate: 0.3, baseExp: 120, learnset: [[1, 'can'], [5, 'huc'], [14, 'dam_sam']],
      evolve: { level: 28, default: 'chuot_chien' },
      look: { body: '#d7cbbb', belly: '#fbf6ef', shape: 'cao', ears: 'dai', crest: 'none', tail: 'bong', scale: 1.1 },
      desc: 'Chạy nhanh tới mức lông và tai luôn bị gió thổi bạt ra sau.',
    },
    chuot_chien: {
      name: 'Chuột Chiến', types: ['thuong'], tier: 'huyen', base: { hp: 75, atk: 95, def: 55, spd: 60 },
      catchRate: 0.15, baseExp: 160, learnset: [[1, 'can'], [5, 'huc'], [14, 'dam_sam']],
      evolve: null,
      look: { body: '#b7a48f', belly: '#efe3d3', shape: 'cao', ears: 'tron', crest: 'none', tail: 'dai', scale: 1.2 },
      desc: 'Chú chuột chiến binh với chiếc khăn đỏ và vết sẹo trên mắt.',
    },
    dom_dom: {
      name: 'Đom Đóm', types: ['sang'], tier: 'pham', base: { hp: 38, atk: 40, def: 38, spd: 70 },
      catchRate: 0.5, baseExp: 50, learnset: [[1, 'loe_sang'], [4, 'hat_ru'], [10, 'tia_sang']],
      evolve: { level: 14, default: 'buom_den' },
      look: { body: '#f2d14b', belly: '#fff6c9', shape: 'tron', ears: 'rau', crest: 'none', tail: 'sao', wings: 'canh' },
      desc: 'Chiếc đuôi phát sáng giúp lữ khách tìm đường ban đêm.',
    },
    buom_den: {
      name: 'Bướm Đèn', types: ['sang'], tier: 'linh', base: { hp: 55, atk: 58, def: 52, spd: 80 },
      catchRate: 0.3, baseExp: 125, learnset: [[1, 'loe_sang'], [4, 'hat_ru'], [10, 'tia_sang']],
      evolve: { level: 30, default: 'buom_nguyet_quang' },
      look: { body: '#f5d76e', belly: '#fff3c4', shape: 'cao', ears: 'rau', crest: 'none', tail: 'sao', wings: 'canh', scale: 1.1 },
      desc: 'Đôi cánh như đèn lồng giấy, tỏa ánh sáng ấm áp.',
    },
    buom_nguyet_quang: {
      name: 'Bướm Nguyệt Quang', types: ['sang'], tier: 'huyen', base: { hp: 70, atk: 72, def: 63, spd: 80 },
      catchRate: 0.15, baseExp: 160, learnset: [[1, 'loe_sang'], [4, 'hat_ru'], [10, 'tia_sang'], [30, 'dam_sam']],
      evolve: null,
      look: { body: '#f0f0ff', belly: '#ffffff', shape: 'cao', ears: 'rau', crest: 'sao', tail: 'sao', wings: 'canh', scale: 1.25 },
      desc: 'Đôi cánh bạc in hình trăng khuyết, sáng dịu như ánh trăng.',
    },
    ech_mua: {
      name: 'Ếch Mưa', types: ['nuoc'], tier: 'pham', base: { hp: 55, atk: 45, def: 50, spd: 45 },
      catchRate: 0.5, baseExp: 52, learnset: [[1, 'ban_nuoc'], [5, 'huc'], [10, 'song_vo']],
      evolve: { level: 15, default: 'ech_bao' },
      look: { body: '#59b7a6', belly: '#e3fff7', shape: 'dep', ears: 'none', crest: 'none', tail: 'none', bigEyes: true },
      desc: 'Kêu to báo hiệu trời sắp mưa.',
    },
    ech_bao: {
      name: 'Ếch Bão', types: ['nuoc'], tier: 'linh', base: { hp: 62, atk: 80, def: 50, spd: 53 },
      catchRate: 0.3, baseExp: 125, learnset: [[1, 'ban_nuoc'], [5, 'huc'], [10, 'song_vo'], [20, 'thuy_trieu']],
      evolve: { level: 30, default: 'coc_da' },
      look: { body: '#2f6fb5', belly: '#cfe3ff', shape: 'dep', ears: 'none', crest: 'giot', tail: 'none', bigEyes: true, scale: 1.15 },
      desc: 'Vòng xoáy trên lưng cuộn lên mỗi khi nó nổi giận.',
    },
    coc_da: {
      name: 'Cóc Đá', types: ['nuoc'], tier: 'huyen', base: { hp: 95, atk: 70, def: 95, spd: 30 },
      catchRate: 0.15, baseExp: 160, learnset: [[1, 'ban_nuoc'], [5, 'huc'], [10, 'song_vo'], [20, 'thuy_trieu'], [32, 'dam_sam']],
      evolve: null,
      look: { body: '#6f8f7a', belly: '#d9e8dc', shape: 'dep', ears: 'none', crest: 'none', tail: 'none', bigEyes: true, scale: 1.3 },
      desc: 'Da phủ rêu đá, trên đầu lúc nào cũng có một đám mây mưa nhỏ.',
    },
    nam_lun: {
      name: 'Nấm Lùn', types: ['co'], tier: 'pham', base: { hp: 60, atk: 42, def: 60, spd: 30 },
      catchRate: 0.5, baseExp: 52, learnset: [[1, 'la_bay'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo']],
      evolve: { level: 15, default: 'nam_co_thu' },
      look: { body: '#f1e3c8', belly: '#fff8ea', shape: 'cao', ears: 'none', crest: 'nam', tail: 'none' },
      desc: 'Rắc phấn ngủ lên kẻ nào dám dẫm vào nó.',
    },
    nam_co_thu: {
      name: 'Nấm Cổ Thụ', types: ['co'], tier: 'linh', base: { hp: 80, atk: 55, def: 75, spd: 35 },
      catchRate: 0.3, baseExp: 125, learnset: [[1, 'la_bay'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo'], [20, 'bao_la']],
      evolve: { level: 32, default: 'nam_than_moc' },
      look: { body: '#e8d9b8', belly: '#fff8ea', shape: 'cao', ears: 'none', crest: 'nam', cap: '#a8743a', tail: 'none', scale: 1.2 },
      desc: 'Đã sống hàng trăm năm, rêu và nấm nhỏ mọc kín chiếc mũ.',
    },
    nam_than_moc: {
      name: 'Nấm Thần Mộc', types: ['co'], tier: 'huyen', base: { hp: 100, atk: 62, def: 98, spd: 30 },
      catchRate: 0.15, baseExp: 160, learnset: [[1, 'la_bay'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo'], [20, 'bao_la']],
      evolve: null,
      look: { body: '#d8c8a0', belly: '#fff8ea', shape: 'cao', ears: 'none', crest: 'nam', cap: '#7a5a30', tail: 'none', scale: 1.4 },
      desc: 'Linh hồn của một cây nấm cổ. Trên mũ nó mọc cả một khu rừng nhỏ.',
    },
    oc_than: {
      name: 'Ốc Than', types: ['lua'], tier: 'pham', base: { hp: 50, atk: 48, def: 62, spd: 30 },
      catchRate: 0.5, baseExp: 54, learnset: [[1, 'tan_lua'], [5, 'huc'], [12, 'phun_lua']],
      evolve: { level: 20, default: 'oc_hoa_son' },
      look: { body: '#8a7b6b', belly: '#e9d8c4', shape: 'dep', ears: 'rau', crest: 'none', tail: 'lua' },
      desc: 'Chiếc vỏ là một cục than hồng. Chậm chạp và rất hay buồn ngủ.',
    },
    oc_hoa_son: {
      name: 'Ốc Hỏa Sơn', types: ['lua'], tier: 'huyen', base: { hp: 85, atk: 80, def: 95, spd: 25 },
      catchRate: 0.15, baseExp: 155, learnset: [[1, 'tan_lua'], [5, 'huc'], [12, 'phun_lua'], [22, 'lao_lua']],
      evolve: null,
      look: { body: '#7b5a48', belly: '#f0c9a0', shape: 'dep', ears: 'rau', crest: 'lua', tail: 'lua', scale: 1.25 },
      desc: 'Cõng cả một ngọn núi lửa nhỏ, thỉnh thoảng lại phun khói.',
    },
    doi_muc: {
      name: 'Dơi Mực', types: ['toi'], tier: 'pham', base: { hp: 45, atk: 52, def: 40, spd: 72 },
      catchRate: 0.45, baseExp: 55, learnset: [[1, 'bong_can'], [6, 'can'], [12, 'vuot_dem']],
      evolve: { level: 18, default: 'doi_huyet_nguyet' },
      look: { body: '#5b4b8a', belly: '#b7a9de', shape: 'tron', ears: 'nhon', crest: 'none', tail: 'none', wings: 'doi', eye: '#c0392b' },
      desc: 'Ngủ ngày, săn đêm. Đôi cánh đen như mực.',
    },
    doi_huyet_nguyet: {
      name: 'Dơi Huyết Nguyệt', types: ['toi'], tier: 'huyen', base: { hp: 70, atk: 80, def: 55, spd: 80 },
      catchRate: 0.15, baseExp: 150, learnset: [[1, 'bong_can'], [6, 'can'], [12, 'vuot_dem'], [22, 'dam_sam']],
      evolve: null,
      look: { body: '#5a1f2e', belly: '#c97b8a', shape: 'tron', ears: 'nhon', crest: 'none', tail: 'none', wings: 'doi', eye: '#ffd54a', scale: 1.25 },
      desc: 'Vết trăng lưỡi liềm trên ngực đỏ lên mỗi đêm trăng máu.',
    },
    buom_ma: {
      name: 'Bướm Ma', types: ['toi'], tier: 'linh', base: { hp: 60, atk: 78, def: 52, spd: 65 },
      catchRate: 0.25, baseExp: 130, learnset: [[1, 'bong_can'], [4, 'hat_ru'], [14, 'vuot_dem']],
      evolve: null,
      look: { body: '#4b3a6b', belly: '#9d8cc4', shape: 'cao', ears: 'rau', crest: 'none', tail: 'none', wings: 'canh', eye: '#c7f08a', scale: 1.1 },
      desc: 'Chỉ bay ra khi Rừng Sâu chìm trong sương. Ít ai thấy nó hai lần.',
    },
    nam_doc_ma: {
      name: 'Nấm Độc Ma', types: ['co', 'toi'], tier: 'linh', base: { hp: 70, atk: 70, def: 60, spd: 50 },
      catchRate: 0.25, baseExp: 130, learnset: [[1, 'bong_can'], [5, 'phan_ngu'], [9, 'quang_hop'], [13, 'roi_leo'], [18, 'vuot_dem']],
      evolve: null,
      look: { body: '#cfc0e0', belly: '#efe6f7', shape: 'cao', ears: 'none', crest: 'nam', cap: '#5b3a8a', tail: 'none', eye: '#7cff7a', scale: 1.15 },
      desc: 'Đốm xanh trên mũ phát sáng trong đêm. Đừng hít phải bào tử của nó.',
    },
    cao_bong: {
      name: 'Cáo Bóng', types: ['toi'], tier: 'huyen', base: { hp: 60, atk: 75, def: 55, spd: 80 },
      catchRate: 0.12, baseExp: 145, learnset: [[1, 'bong_can'], [1, 'huc'], [10, 'vuot_dem'], [16, 'dam_sam']],
      evolve: null,
      look: { body: '#3c3554', belly: '#8f86b5', shape: 'cao', ears: 'nhon', crest: 'none', tail: 'bong', eye: '#e6a817', scale: 1.15 },
      desc: 'Hiếm gặp. Tan vào bóng cây chỉ trong một cái chớp mắt.',
    },
    huou_nguyet: {
      name: 'Hươu Nguyệt', types: ['sang'], tier: 'huyen', base: { hp: 70, atk: 65, def: 65, spd: 70 },
      catchRate: 0.1, baseExp: 150, learnset: [[1, 'loe_sang'], [1, 'huc'], [10, 'tia_sang'], [14, 'hat_ru']],
      evolve: null,
      look: { body: '#e9e2c4', belly: '#fffdf1', shape: 'cao', ears: 'sung', crest: 'sao', tail: 'bong', scale: 1.2 },
      desc: 'Rất hiếm. Chỉ xuất hiện dưới ánh trăng ở Rừng Sâu.',
    },
  };

  // Ba thú cho người chơi chọn lúc bắt đầu
  G.STARTERS = ['hoa_khuyen', 'rai_suong', 'mam_la'];

  // Mã cũ → mã mới (để file lưu cũ vẫn chơi tiếp được)
  G.SPECIES_ALIAS = { la_vuong: 'la_kiem', than_lua: 'oc_than' };
})();
