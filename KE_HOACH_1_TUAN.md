# Kế hoạch 7 ngày hoàn thiện Rừng Thú (bản sửa 26/11)

Mục tiêu cuối tuần: game 2D nhỏ mà trọn vẹn, theo đúng `THIET_KE_GAME.md`. Chơi 45–60 phút tới trùm, có nội dung sau trùm (Thức Tỉnh, Thần thú), đồ họa chỉn chu. Chơi không cần mạng trên cả máy tính và điện thoại.

Giả định mỗi ngày bạn dành khoảng 3–4 giờ. Ký hiệu người làm:
- **[Claude]** code và tích hợp.
- **[Gemini]** vẽ hình, làm nhạc, viết lời thoại, xem video chơi thử.
- **[Bạn]** duyệt, chơi thử, tách nền ảnh, đặt file vào đúng chỗ.

Quy tắc vàng: **cuối mỗi ngày luôn còn một bản chơi được.**

Tổng số hình cần vẽ: **36 con thú** + 4 ảnh nền trận + 1 ảnh bìa.

---

## Ngày 1 – Thứ Năm 26/11: Chốt hướng ✅

- [x] **[Claude]** Bản chơi thử v0.1.
- [x] **[Claude]** Tài liệu thiết kế `THIET_KE_GAME.md`.
- [x] **[Bạn]** Duyệt `THIET_KE_GAME.md`.
- [x] **[Gemini]** Chọn phong cách hình: **chibi**.

## Ngày 2 – Thứ Sáu 27/11 (làm xong 28/11): Hệ thống tu luyện và tiến hóa ✅

- [x] **[Claude]** Code các hệ thống: phẩm bậc, tư chất, rèn luyện (qua chiến đấu, thức ăn, Linh Quả), Âm Khí, tiến hóa rẽ nhánh và ẩn, sổ tay khám phá, đổi sang bộ thú mới.
- [x] **[Gemini]** Vẽ 15 hình dòng khởi đầu (*Prompt 2*, nhóm 1).
- [ ] **[Bạn]** Chơi thử thú khởi đầu tới cấp 16, thử luyện theo một hướng xem ra dạng nào.

**Xong khi:** luyện hướng khác nhau thì ra dạng tiến hóa khác nhau; sổ tay chỉ hiện những gì đã gặp.

## Ngày 3 – Thứ Bảy 28/11: Cấu trúc tiến hóa mới, đặc quyền, đặc tính, biến dị

- [x] **[Claude]** Đổi cấu trúc tiến hóa: thú khởi đầu 4 hướng + Hắc Hóa, tiến hóa lần 2 ở cấp 36/40; thú hoang đường thẳng; rèn luyện theo sở trường (tổng 255); Liên kết; tái đấu trùm.
- [x] **[Claude]** Đặc quyền theo mốc Liên kết, Tuyệt Kỹ, đặc tính từng dòng, thú biến dị (đổi màu bằng code). *(v0.4, 29/11)*
- [ ] **[Gemini]** Vẽ 18 hình thú hoang (*Prompt 2*, nhóm 2) và 20 hình mới (*nhóm 3*).
- [ ] **[Bạn]** Gửi zip ảnh cho Claude tách nền và đẩy lên.

**Xong khi:** gặp được thú biến dị; thú khởi đầu trụ lại 1 máu khi đủ Liên kết.

## Ngày 4 – Chủ Nhật 29/11: Đồ họa 2D và Võ Đường

- [ ] **[Claude]** Đồ họa: vẽ lại bản đồ chi tiết, nhân vật đi 4 hướng, giao diện mới. Thêm Võ Đường với 3 trò rèn luyện.
- [ ] **[Gemini]** Vẽ 4 ảnh nền trận (*Prompt 4*): Đồng Cỏ, Rừng Sâu, Phế Tích Đá, Đền Rừng Thiêng. Vẽ 3 hình Bán Thần và Thần (*Prompt 2*, nhóm 3).
- [ ] **[Bạn]** Chơi thử Võ Đường trên cả máy tính và điện thoại.

**Xong khi:** game nhìn như một sản phẩm hoàn chỉnh, không còn hình vẽ tạm.

## Ngày 5 – Thứ Hai 30/11: Vùng mới, nội dung sau trùm, âm thanh

- [ ] **[Claude]** Làm các vùng mới: Phế Tích Đá với Thạch Sư; Đền Rừng Thiêng với Cổ Long; Bạch Hổ Phong. Thêm lời đồn gợi ý và hiệu ứng chiêu theo hệ.
- [ ] **[Gemini]** Làm 4 bài nhạc (*Prompt 6*). Viết lời thoại và lời đồn bí ẩn (*Prompt 5*).
- [ ] **[Bạn]** Đặt nhạc vào `assets/music/`, đọc duyệt lời thoại.

**Xong khi:** chơi trọn từ làng tới trùm, có việc để làm sau trùm.

## Ngày 6 – Thứ Ba 1/12: Chơi thử và cân bằng

- [ ] **[Bạn]** Nhờ 2–3 người chơi lần đầu, quay màn hình lượt chơi.
- [ ] **[Gemini]** Xem video, chỉ ra chỗ người chơi lúng túng (*Prompt 7*).
- [ ] **[Claude]** Cân bằng tốc độ lên cấp, tư chất, tỉ lệ biến dị, độ khó trùm; sửa lỗi.

**Xong khi:** người chơi mới tự chơi tới trùm và tò mò muốn khám phá tiếp.

## Ngày 7 – Thứ Tư 2/12: Chơi không cần mạng và phát hành v1.0

- [ ] **[Claude]** Làm cho game cài được lên điện thoại và chơi không cần mạng. Kiểm tra lưu game, sửa lỗi cuối.
- [ ] **[Bạn]** Tạo tài khoản GitHub, đưa game lên GitHub Pages theo hướng dẫn của Claude. Mở trên điện thoại, chọn *Thêm vào màn hình chính*.
- [ ] **[Gemini]** Ảnh bìa và mô tả game (*Prompt 8*).

**Xong khi:** game có biểu tượng trên điện thoại, tắt mạng vẫn chơi được.

---

## Khi bị trễ, cắt theo thứ tự

1. Thần thú ẩn
2. Võ Đường còn 1 trò
3. Vùng Phế Tích Đá
4. Bớt dòng thú hoang (giữ tối thiểu 5)

**Không cắt:** tiến hóa theo rèn luyện, đặc quyền thú khởi đầu, ngày chơi thử.
