// =============================================================
// BẢN ĐỒ
// Mỗi ký tự là một ô 32x32:
//   T = cây (không đi qua)     ~ = nước (không đi qua)    R = đá (không đi qua)
//   . = đất cỏ                 = = đường đi               F = hoa
//   , = cỏ cao Đồng Cỏ Gió (gặp thú)    ; = cỏ cao Rừng Sâu (gặp thú)
// Mỗi dòng phải dài đúng bằng "width".
// =============================================================
window.G = window.G || {};

G.MAP = {
  width: 40,
  height: 24,
  start: { x: 6, y: 7 },        // chỗ đứng khi bắt đầu game mới
  respawn: { x: 4, y: 6 },      // chỗ quay về khi thua (trước nhà Bà Lành)
  encounterRate: 0.1,           // 10% gặp thú mỗi bước trên cỏ cao

  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T.F........F.TTT..,,,,..TTTT;;;;;TTT;;TT',
    'T............TT..,,,,,,..TTT;;;;;;T;;;TT',
    'T............T..,,,,,,,...T;;;;;;;..;;TT',
    'T............T..,,,,,,,..TT;;;;;TT..;;TT',
    'T.....=..........,,,,,....TTT;;;T....TTT',
    'T.....=..F....T..........TTT.........TTT',
    'T.F...=......TTT..TT...TTTTTT..TTT....TT',
    'T.....=......TT...........TT.....;;;..TT',
    'T.....=....F.T....TT......T..;;;;;;;...T',
    'T.....=...................T.;;;;;;;;...T',
    'T.....================================.T',
    'T.........................T.;;;;;;;;...T',
    'T.F..........T..TT........T..;;;;;;;...T',
    'T............T.,,,,,..,,,.TT..........TT',
    'T.~~~~.......T.,,,,,.,,,,.TTT;;;;;TT..TT',
    'T.~~~~~...F..T.,,,,,.,,,,TTT;;;;;;;;..TT',
    'T.~~~~.......T..,,,..,,,,TTT;;;;;;;;;.TT',
    'T............TT.......,,.TTTT;;;;;;;;TTT',
    'T..F.....F...TTT........TTTT..;;;;;...TT',
    'T............TTTT.......TTTTT.......TTTT',
    'TT..........TTTTTT....TTTTTTTTT...TTTTTT',
    'TTT........TTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],

  // Vùng đất theo cột (x). bg = tên ảnh nền trận đấu trong assets/backgrounds/
  zones: [
    { id: 'lang',     name: 'Làng Khởi Đầu', fromX: 0,  toX: 13, forest: false },
    { id: 'dong_co',  name: 'Đồng Cỏ Gió',   fromX: 14, toX: 26, forest: false },
    { id: 'rung_sau', name: 'Rừng Sâu',      fromX: 27, toX: 39, forest: true },
  ],

  // Nhà cửa (chặn đường đi)
  buildings: [
    { id: 'nha_ba_lanh', kind: 'heal', x: 2, y: 2, w: 4, h: 3, roof: '#d9534f' },
    { id: 'tiem',        kind: 'shop', x: 8, y: 2, w: 4, h: 3, roof: '#3f7fd9' },
  ],

  // Bảng gặp thú: weight = trọng số xuất hiện, min/max = khoảng cấp
  encounters: {
    ',': {
      zone: 'dong_co',
      list: [
        { id: 'chuot_bong', weight: 30, min: 2, max: 6 },
        { id: 'ech_mua',    weight: 20, min: 3, max: 6 },
        { id: 'nam_lun',    weight: 18, min: 3, max: 7 },
        { id: 'dom_dom',    weight: 17, min: 3, max: 6 },
        { id: 'oc_than',    weight: 15, min: 4, max: 8 },
      ],
    },
    ';': {
      zone: 'rung_sau',
      list: [
        { id: 'doi_muc',     weight: 24, min: 10, max: 14 },
        { id: 'nam_lun',     weight: 14, min: 10, max: 13 },
        { id: 'dom_dom',     weight: 12, min: 10, max: 13 },
        { id: 'ech_mua',     weight: 11, min: 11, max: 14 },
        { id: 'oc_than',     weight: 11, min: 11, max: 14 },
        { id: 'chuot_bong',  weight: 10, min: 10, max: 13 },
        { id: 'nam_doc_ma',  weight: 7,  min: 12, max: 15 },
        { id: 'buom_ma',     weight: 5,  min: 12, max: 15 },
        { id: 'cao_bong',    weight: 4,  min: 13, max: 16 },
        { id: 'huou_nguyet', weight: 2,  min: 13, max: 16 },
      ],
    },
  },
};
