# Nhật ký dự án Rừng Thú

Mỗi lần xong một việc, thêm một dòng ở trên cùng: ngày – ai làm – làm gì – file nào thay đổi.
Khi nhờ Claude hoặc Gemini, dán file này kèm theo để AI biết dự án đang tới đâu.

## Trạng thái hiện tại

- Phiên bản: v0.4 (đặc quyền Liên kết, đặc tính từng dòng, thú biến dị)
- Chơi online: https://lkal-vietnam.github.io/bat-thu/ – repo `lkal-vietnam/bat-thu`
- Công nghệ: HTML + JavaScript thuần, không thư viện ngoài, mở `index.html` là chạy
- Màn hình logic 640 × 384, ô bản đồ 32 × 32
- Dữ liệu nằm trong `js/data/`, code lõi trong `js/core/` và `js/scenes/`
- Lưu game bằng localStorage, khóa `rung_thu_save_v1`

## Định hướng đã chốt (26/11)

Chi tiết đầy đủ trong `THIET_KE_GAME.md`. Tóm tắt:

- **Cách chơi:** chơi không cần mạng trên máy tính và điện thoại; đánh theo lượt, thú nhanh hơn ra đòn trước.
- **Bộ thú:** giả tưởng chung, dễ thương / ngầu / tối, thiết kế gốc. Có 5 phẩm bậc: Phàm, Linh, Huyền, Bán Thần, Thần. Mỗi con có tư chất riêng.
- **Rèn luyện:** kết hợp 3 cách (chiến đấu, Võ Đường, thức ăn). Hướng rèn luyện quyết định nhánh tiến hóa.
- **Khám phá:** mọi tiến hóa và nhánh đặc biệt đều ẩn, sổ tay chỉ hiện những gì đã gặp.
- **Thú khởi đầu:** có đặc quyền ẩn — tư chất tối đa 100, Liên kết, Tuyệt Kỹ, Thức Tỉnh thành Bán Thần.
- **Biến dị:** gặp 1/80, đổi màu, thêm hệ, phẩm bậc +1, tư chất +20, đặc tính ★.

## Nhật ký

- 29/11 – Bạn + Claude – **Màn chi tiết thú chia 3 trang:** Thông tin / Chỉ số / Chiêu thức. Đổi trang bằng ◀ ▶, vuốt ngang trên điện thoại hoặc bấm tên trang; có nút ✕ để đóng; mở lại thì vào đúng trang lần trước. Chữ to hơn, mỗi chiêu hiện uy lực, độ chính xác và mô tả. File: `core/ui.js` (thêm `G.ui.tabs`), `scenes/menus.js`, `css/style.css`.
- 29/11 – Claude – **Đặc quyền, đặc tính, biến dị (v0.4):**
  - Liên kết của thú khởi đầu (ẩn): 60 gồng mình trụ 1 máu (25%, 1 lần/trận); 120 thêm 25% EXP và +1 tư chất mỗi 3 cấp; 180 chí mạng x2, bị ru ngủ chỉ 1 lượt; 220 học Tuyệt Kỹ Liên Tâm theo hệ. Có câu gợi ý sau trận khi qua mốc.
  - 13 đặc tính theo dòng thú, có hiệu lực trong trận; hiện trong màn chi tiết và sổ tay (khi đã bắt).
  - Thú biến dị 1/80 ở 10 dòng thú hoang: đổi màu bằng code (hoặc dùng ảnh `<mã>_bien_di.png` nếu có), lấp lánh trong trận, thêm hệ, phẩm bậc +1, tư chất +20, đặc tính ★, rơi chắc 1 Linh Quả. Sổ tay đánh dấu ✦.
  - Màn chi tiết: đặc tính nằm cột phải; phím lên/xuống để cuộn.
  - File: `js/data/traits.js` (mới), `skills.js`, `core/monster.js`, `core/sprites.js`, `core/ui.js`, `scenes/battle.js`, `scenes/world.js`, `scenes/menus.js`, `main.js`, `css/style.css`.
- 28/11 – Bạn + Claude – **Đổi cấu trúc tiến hóa (v0.3):**
  - Thú khởi đầu: cấp 16 ra 1 trong 4 hướng (Công / Thủ / Tốc theo rèn luyện, Ánh Sáng theo Liên kết ≥ 150) hoặc Hắc Hóa bí mật (Âm Khí ≥ 15). Mỗi dạng tiến hóa thêm 1 lần ở cấp 36 (tư chất ≥ 60) hoặc 40.
  - Thú hoang: tiến hóa đường thẳng, giữ nguyên hệ, không Hắc Hóa. Bướm Ma và Nấm Độc Ma thành loài riêng ở Rừng Sâu.
  - Rèn luyện: tổng tối đa 255. Điểm từ trận đấu theo cách đánh, hướng trùng sở trường nhân đôi. Chỉ số khi lên cấp là phần riêng và được hiện ra khi lên cấp. Âm Khí chỉ tăng khi hạ thú hệ Tối ở Rừng Sâu.
  - Liên kết ẩn cho thú khởi đầu (thắng trận, cho ăn, đi bộ, chữa ở Bà Lành, bị gục thì giảm).
  - Tái đấu Hắc Phong (cấp 36–40) khi có thú cấp 30.
  - Có 53 loài; thêm 20 hình mới cần vẽ (Nhóm 3 trong `HUONG_DAN_GEMINI.md`).
  - Thú một gốc nhiều hệ (Mèo Mây) để vùng sau.
- 28/11 – Claude – **Xong phần code ngày 2 (v0.2):** phẩm bậc (`js/data/tiers.js`), tư chất, rèn luyện qua chiến đấu, thức ăn (Thịt Nướng / Vỏ Cứng / Lông Vũ), Linh Quả, Âm Khí ở Rừng Sâu, tiến hóa rẽ nhánh và ẩn (dừng được bằng X), nhánh Hắc Hóa, sổ tay khám phá (không lộ tổng số), thông báo "Khám phá mới". Đổi sang bộ 33 thú theo thiết kế (15 khởi đầu có ảnh thật, 18 thú hoang dùng hình tạm), Ốc Than thay Thằn Lửa, trùm dùng đội mới, thêm Lữ Khách kể lời đồn. File lưu v0.1 tự chuyển đổi. Thức Tỉnh và Liên kết làm ở ngày 3.
- 28/11 – Bạn + Gemini – Chốt phong cách **chibi** (B). Gemini vẽ xong 15 hình dòng khởi đầu, bạn đẩy lên `assets/monsters/`.
- 28/11 – Claude – Làm sạch lại 15 hình từ ảnh gốc: bỏ viền ám xanh/hồng, bỏ dấu ngôi sao ở góc ảnh Gemini, căn chân sát đáy. Nâng cấp `tools/tach-nen.html` cùng cách xử lý; thêm `tools/tach_nen.py` (Claude dùng) và `assets/TIEN_DO_HINH.md` theo dõi tiến độ hình (15/36).
- 28/11 – Claude – Đưa dự án lên GitHub: repo `lkal-vietnam/bat-thu`, chơi online tại https://lkal-vietnam.github.io/bat-thu/ (GitHub Pages, nhánh `main`).
- 26/11 – Claude – Viết `THIET_KE_GAME.md` theo định hướng đã chốt; sắp lại `KE_HOACH_1_TUAN.md`; thay danh sách vẽ thú (36 hình) trong `HUONG_DAN_GEMINI.md`. Code chưa đổi, ngày 2 sẽ làm theo thiết kế mới.
- 26/11 – Claude – Tạo khung game v0.1: 3 vùng (Làng Khởi Đầu, Đồng Cỏ Gió, Rừng Sâu), 14 loài, 6 hệ, 19 chiêu, chiến đấu theo lượt, bắt thú, EXP, học chiêu, tiến hóa, cửa hàng, chữa thú, ông gác rừng (mở đường khi có thú cấp 8), trùm Hắc Phong, sổ tay thú, lưu/chơi tiếp, điều khiển cảm ứng, công cụ tách nền `tools/tach-nen.html`.

## Góp ý sau khi chơi thử (bạn điền)

Điều thích:
1.
2.
3.
4.
5.

Điều muốn sửa:
1.
2.
3.
4.
5.
