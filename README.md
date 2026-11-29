# Rừng Thú – game bắt thú và luyện thú 2D

Game chạy ngay trên trình duyệt, viết bằng HTML + JavaScript thuần. Không cần cài đặt gì.

## Chạy game

1. Giải nén thư mục `rung-thu`.
2. Bấm đúp vào `index.html` (mở bằng Chrome hoặc Edge).
3. Chọn **Chơi mới**.

Nếu muốn mở bằng "máy chủ" cho chắc ăn (khuyên dùng khi đã có nhiều ảnh, nhạc): cài VS Code, cài tiện ích **Live Server**, chuột phải `index.html` → *Open with Live Server*.

## Điều khiển

| Phím | Tác dụng |
|---|---|
| Mũi tên / WASD | Di chuyển, chọn trong menu |
| Z, Space, Enter | Chọn, nói chuyện, qua thoại |
| X, Esc | Mở menu, quay lại |
| M | Bật/tắt âm thanh |

Trên điện thoại có nút bấm ảo bên dưới màn hình.

## Đã có trong bản này (v0.4)

- Bản đồ 3 vùng: Làng Khởi Đầu, Đồng Cỏ Gió, Rừng Sâu
- 53 loài thú (15 có ảnh thật), 6 hệ, 22 chiêu thức (có 3 Tuyệt Kỹ), bảng khắc chế hệ
- 5 phẩm bậc (Phàm, Linh, Huyền, Bán Thần, Thần), tư chất riêng từng con, sở trường từng loài
- Rèn luyện Công / Thủ / Tốc (tổng 255) theo cách đánh và thức ăn; Linh Quả tăng tư chất; hiện chỉ số tăng khi lên cấp
- Thú khởi đầu: cấp 16 ra 1 trong 4 hướng hoặc Hắc Hóa bí mật, tiến hóa lần 2 ở cấp 36/40 theo tư chất
- Thú hoang tiến hóa đường thẳng; bấm X để dừng tiến hóa
- Đặc quyền ẩn theo mốc Liên kết của thú khởi đầu: gồng mình trụ 1 máu, thêm EXP và tư chất, chí mạng x2, Tuyệt Kỹ
- 13 đặc tính theo dòng thú (Nhiệt Huyết, Lông Xù, Vỏ Nóng, Bào Tử, Hút Máu, Ẩn Bóng…), xem trong màn chi tiết
- Thú biến dị (1/80): đổi màu, thêm hệ, phẩm bậc +1, tư chất +20, đặc tính ★, hạ được thì rơi Linh Quả
- Sổ tay khám phá: chỉ hiện loài đã gặp; tái đấu trùm khi có thú cấp 30
- Màn chi tiết thú 3 trang (Thông tin / Chỉ số / Chiêu thức), vuốt ngang để đổi trang trên điện thoại
- Chọn thú khởi đầu, gặp thú ngẫu nhiên trong cỏ cao
- Chiến đấu theo lượt: chiêu, túi đồ, đổi thú, chạy; chí mạng; trạng thái Ngủ
- Bắt thú (bóng rung 3 lần), đội hình 6 con + kho
- EXP, lên cấp, học chiêu mới (chọn quên chiêu cũ), tiến hóa có hoạt ảnh
- Cửa hàng, bà chữa thú, NPC tặng quà, ông gác rừng chặn đường tới cấp 8
- Trùm Hắc Phong với 3 con thú, màn kết thúc bản demo
- Sổ tay thú, lưu / chơi tiếp, âm thanh hiệu ứng, chơi được trên điện thoại

## Cấu trúc thư mục

```
rung-thu/
├─ index.html              Trang game
├─ css/style.css           Giao diện
├─ js/data/                DỮ LIỆU – sửa nội dung game ở đây
│  ├─ monsters.js          Loài thú
│  ├─ traits.js            Đặc tính, biến dị, mốc Liên kết
│  ├─ skills.js            Chiêu thức
│  ├─ types.js             Hệ và khắc chế
│  ├─ items.js             Vật phẩm, giá, đồ ban đầu
│  ├─ maps.js              Bản đồ, vùng, bảng gặp thú
│  └─ npcs.js              Nhân vật và lời thoại
├─ js/core/                Lõi: hình vẽ, âm thanh, điều khiển, lưu game…
├─ js/scenes/              Màn thế giới, chiến đấu, menu
├─ js/main.js              Khởi động, màn hình tiêu đề
├─ assets/                 Ảnh thú, ảnh nền, nhạc (thêm dần)
├─ tools/tach-nen.html     Công cụ xóa nền ảnh Gemini vẽ
├─ THIET_KE_GAME.md        Bản thiết kế chính (đã chốt 26/11)
├─ KE_HOACH_1_TUAN.md      Kế hoạch 7 ngày
├─ HUONG_DAN_GEMINI.md     Chia việc Claude – Gemini, prompt mẫu
└─ NHAT_KY.md              Nhật ký thay đổi (dán cho AI mỗi lần nhờ)
```

## Thêm một loài thú mới (3 bước)

1. Mở `js/data/monsters.js`, chép một khối thú có sẵn, đổi mã (ví dụ `rua_da`), tên, hệ, chỉ số, chiêu.
2. Thêm thú vào bảng gặp thú trong `js/data/maps.js` (phần `encounters`).
3. (Tùy chọn) Đặt ảnh `assets/monsters/rua_da.png`. Chưa có ảnh thì game tự vẽ hình tạm theo phần `look`.

## Thêm ảnh và nhạc

- Ảnh thú: `assets/monsters/<mã thú>.png` – nền trong suốt, thú quay mặt sang **trái**.
- Ảnh nền trận đấu: `assets/backgrounds/dong_co.png`, `assets/backgrounds/rung_sau.png`.
- Nhạc: `assets/music/title`, `world`, `battle`, `boss` (đuôi `.mp3`, `.m4a`, `.ogg` hoặc `.mp4`).

Ảnh do Gemini vẽ thường có nền màu → dùng `tools/tach-nen.html` để xóa nền và thu nhỏ.

## Lệnh thử nghiệm (bấm F12 → Console)

```js
G.debug.money(1000)          // thêm xu
G.debug.give('bong_tot', 10) // thêm đồ
G.debug.addMon('cao_bong', 10)
G.debug.level(12)            // đưa cả đội lên cấp 12
G.debug.wild('huou_nguyet', 10)
G.debug.tp(36, 11)           // dịch chuyển tới gần trùm
G.debug.train('def', 40)     // luyện Thủ +40 cho con đầu đội
G.debug.apt(10)              // tăng tư chất con đầu đội
G.debug.amKhi(15)            // đặt Âm Khí (thử nhánh Hắc Hóa)
G.debug.bond(150)            // đặt Liên kết (thử hướng Ánh Sáng)
G.debug.secret()             // xem thông tin ẩn: tư chất, rèn luyện, sẽ tiến hóa thành gì
G.debug.variant('chuot_bong', 5) // đánh thử với thú biến dị
G.debug.variantRate(1)       // đi cỏ luôn gặp biến dị; variantRate(null) để trả lại
```

Ghi chú: trong Console có thể thấy dòng `Failed to load resource`. Đó là game đang dò tìm ảnh, nhạc chưa có, không phải lỗi.

## Công thức chính

- Chỉ số = ⌊(2 × gốc + gen) × cấp / 100⌋ + 5; HP = ⌊(2 × HPgốc + gen) × cấp / 100⌋ + cấp + 10
- Sát thương = ((2 × cấp / 5 + 2) × uy lực × Công / Thủ / 50 + 2) × khắc chế × 1.5 nếu cùng hệ × chí mạng × ngẫu nhiên 0.85–1
- Tỉ lệ bắt = tỉ lệ gốc × (1 − 2/3 × máu còn / máu tối đa) × hệ số bóng × 1.5 nếu đang ngủ
- EXP để đạt cấp L = L³; EXP nhận = EXP gốc × cấp địch / 5
