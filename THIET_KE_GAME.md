# Thiết kế game Rừng Thú (bản sửa 28/11)

Đây là bản thiết kế chính. Khi nhờ Claude hay Gemini, dán file này kèm `NHAT_KY.md`.
Phần nào ghi **(ẩn)** là người chơi không nhìn thấy trong game, chỉ tự khám phá.

---

## 1. Định hướng đã chốt

| Mục | Quyết định |
|---|---|
| Chơi ở đâu | Chơi trên máy, không cần mạng: máy tính mở file, điện thoại cài dạng app web |
| Chiến đấu | Theo lượt, thú tốc độ cao hơn ra đòn trước |
| Bộ thú | Giả tưởng chung, đủ ba chất: dễ thương, ngầu, tối. Thiết kế gốc, không dựa trên thú của game khác |
| Điểm khác biệt | 3 thú khởi đầu là phiên bản đặc biệt: tiến hóa theo 4 hướng (+1 hướng tối bí mật), quyết định bởi cách nuôi. Mọi tiến hóa đều ẩn, tự khám phá |
| Thú hoang | Tiến hóa theo một đường thẳng, giữ nguyên hệ |
| Bắt thú | Bằng bóng |
| Quy mô | Game nhỏ trọn vẹn trước, đồ họa 2D chỉn chu |

---

## 2. Phẩm bậc

| Phẩm bậc | Màu | Tổng chỉ số gốc | Tư chất khi gặp | Tư chất tối đa | Có trong game |
|---|---|---|---|---|---|
| Phàm | Xám | 180–215 | 5–45 | 60 | Thú mới nở, thú khởi đầu |
| Linh | Xanh lá | 225–255 | 15–55 | 70 | Thú hoang tiến hóa lần 1 |
| Huyền | Tím | 265–295 | 25–65 | 80 | Thú hoang tiến hóa lần 2, thú hiếm, thú khởi đầu tiến hóa lần 1 |
| Bán Thần | Cam | 305–335 | 45–75 | 90 | Dạng cuối của thú khởi đầu, 2 con canh giữ |
| Thần | Vàng | 345–380 | 65–90 | 100 | 1 con duy nhất, ẩn sau trùm |

Tổng chỉ số gốc = HP + Công + Thủ + Tốc.

---

## 3. Chỉ số: lên cấp, tư chất, rèn luyện

Chỉ số của thú đến từ **hai nguồn tách biệt**:

1. **Lên cấp (theo loài và tư chất).** Mỗi cấp, chỉ số tự tăng theo chỉ số gốc của loài. Thú chuyên thủ có Thủ gốc cao nên mỗi cấp tăng Thủ nhiều hơn, thú chuyên tốc tăng Tốc nhiều hơn… Khi lên cấp, game hiện rõ tăng bao nhiêu (ví dụ "Công +3 · Thủ +1 · Tốc +2 · HP +4"). Phần này **không tính** vào điểm rèn luyện.
2. **Rèn luyện (do người chơi).** Tổng tối đa **255 điểm**, chia cho 3 hướng Công, Thủ, Tốc tùy ý. Có thể dồn hết 255 vào một hướng.

### Công thức

- Hệ số tư chất = 0,90 + tư chất × 0,003 (từ 0,90 đến 1,20)
- HP = ⌊2 × HP gốc × hệ số tư chất × cấp ÷ 100⌋ + cấp + 10
- Công, Thủ, Tốc = ⌊(2 × chỉ số gốc × hệ số tư chất + điểm rèn luyện ÷ 4) × cấp ÷ 100⌋ + 5

### Tư chất

- Mỗi con có tư chất riêng 0–100. Người chơi chỉ thấy xếp loại:

  | Xếp loại | Tư chất |
  |---|---|
  | Kém | 0–19 |
  | Thường | 20–39 |
  | Khá | 40–59 |
  | Giỏi | 60–79 |
  | Xuất Sắc | 80–94 |
  | Tuyệt Thế | 95–100 |

- **Linh Quả** +3, **Đại Linh Quả** +8. Không vượt giới hạn phẩm bậc.

### Sở trường

Mỗi loài có sở trường, tính tự động từ chỉ số gốc:
- Một chỉ số trong Công, Thủ, Tốc cao hơn hẳn (từ 15% trở lên) so với chỉ số đứng thứ hai → sở trường là chỉ số đó.
- Không có chỉ số nào nổi trội → **Cân bằng** (cả 3 thú khởi đầu đều Cân bằng).

Sở trường hiện trong trang chi tiết thú.

### Ba cách rèn luyện

| Cách | Chi tiết |
|---|---|
| **A. Chiến đấu** | Sau mỗi trận thắng, thú đã ra sân nhận điểm **theo cách nó đánh**, mỗi hướng tối đa +3: mỗi đòn gây sát thương được +1 Công; mỗi lần trúng đòn mà còn đứng được +1 Thủ; mỗi lượt ra tay trước địch được +1 Tốc. **Hướng trùng sở trường được nhân đôi.** |
| **B. Võ Đường** (làm ở ngày 4) | 3 trò 15 giây: Đấm Bao Cát (+Công), Đỡ Đá Lăn (+Thủ), Đuổi Đom Đóm (+Tốc). Tốn 60 xu, được 5–12 điểm tùy thành tích |
| **C. Thức ăn** | Thịt Nướng (+Công), Vỏ Cứng (+Thủ), Lông Vũ (+Tốc): mỗi món +8, giá 150 xu, đôi khi rơi từ thú hoang |

Muốn thú khởi đầu theo hướng nào thì nuôi theo hướng đó: cho ăn đúng món, tập đúng trò ở Võ Đường.

---

## 4. Tiến hóa (ẩn)

### Thú khởi đầu: tiến hóa 2 lần

```
Dạng đầu ──(cấp 16)──┬─ hướng Công      ──(cấp 36 / 40)──> dạng cuối Công
                     ├─ hướng Thủ       ──(cấp 36 / 40)──> dạng cuối Thủ
                     ├─ hướng Tốc       ──(cấp 36 / 40)──> dạng cuối Tốc
                     ├─ hướng Ánh Sáng  ──(cấp 36 / 40)──> dạng cuối Ánh Sáng
                     └─ Hắc Hóa (bí mật)──(cấp 36 / 40)──> dạng cuối Hắc Hóa
```

**Lần 1 – cấp 16.** Chọn hướng theo thứ tự ưu tiên:
1. **Hắc Hóa:** Âm Khí từ 15 trở lên. Mỗi con thú hệ Tối bị hạ ở Rừng Sâu được +1 Âm Khí.
2. **Ánh Sáng:** Liên kết từ 150 trở lên.
3. **Công, Thủ hoặc Tốc:** hướng có điểm rèn luyện cao nhất.
4. Chưa rèn luyện gì: ra dạng Công.

**Lần 2 – mỗi dạng lên bậc cao hơn của chính nó.**
- Tư chất Giỏi trở lên (từ 60) → tiến hóa ở **cấp 36**.
- Tư chất thấp hơn → tiến hóa ở **cấp 40**.

**Phẩm bậc:** Phàm → Huyền → **Bán Thần**. Dạng cuối luyện tới cùng (tư chất 100, nhờ đặc quyền của thú khởi đầu) sẽ ngang hoặc nhỉnh hơn Bán Thần thường, nhưng vẫn kém Thần.

### Thú hoang: một đường thẳng, giữ nguyên hệ

- Phần lớn tiến hóa 2 lần.
- Vài con đặc biệt chỉ tiến hóa 1 lần.
- Vài con hiếm không tiến hóa.
- Không có Hắc Hóa: chỉ thú được chỉ định đặc biệt (hiện là 3 thú khởi đầu) mới có.
- Thú tiến hóa thành nhiều hệ khác nhau (kiểu "một gốc nhiều hệ", ví dụ Mèo Mây dùng đá hệ): **để dành cho vùng sau**.

### Bấm X để dừng

Bấm X trong lúc tiến hóa để dừng lại. Thú sẽ thử lại ở lần lên cấp sau, cho người chơi kịp đổi hướng nuôi.

### Những gì bị ẩn

- **Sổ tay:** chỉ hiện loài đã gặp, không có tổng số, đánh số theo thứ tự khám phá.
- **Trang chi tiết:** không ghi cấp hay điều kiện tiến hóa. Chỉ liệt kê dạng cùng dòng **đã gặp**.
- **Chỉ số ẩn hoàn toàn:** Liên kết, Âm Khí.
- **Thông báo:** gặp dạng mới thì hiện "Khám phá mới: …".
- **Lời đồn:** NPC chỉ gợi ý mơ hồ (Lữ Khách trong làng, Ông Võ Sư ở Võ Đường).

---

## 5. Thú khởi đầu: bạn đồng hành đặc biệt (ẩn)

- Bắt đầu: phẩm bậc Phàm, tư chất Thường (30–40). Bề ngoài không có gì đặc biệt.
- **Tư chất tối đa 100.** Thú khác bị giới hạn theo phẩm bậc.
- **Có Liên kết (0–255)** với người chơi.

**Liên kết tăng giảm:**

| Việc | Liên kết |
|---|---|
| Thắng trận khi đang ra sân | +2 |
| Đứng đầu đội, mỗi 100 bước | +1 |
| Được cho ăn đồ rèn luyện | +2 |
| Tập ở Võ Đường | +3 |
| Được Bà Lành chữa | +1 |
| Bị gục | −3 |

**Mốc Liên kết mở đặc quyền.** Không có thông báo, chỉ có câu thoại hoặc hiệu ứng nhỏ. Các đặc quyền làm ở ngày 3.

| Liên kết | Đặc quyền |
|---|---|
| 60 | **Gồng mình:** 25% trụ lại 1 máu khi trúng đòn hạ gục (1 lần mỗi trận) |
| 120 | +25% EXP; tư chất tự tăng 1 điểm mỗi 3 cấp |
| 150 | Mở hướng tiến hóa **Ánh Sáng** nếu đạt trước cấp 16 |
| 180 | Chí mạng gấp đôi; tỉnh ngủ ngay lượt sau |
| 220 | Tự học **Tuyệt Kỹ** riêng: uy lực 100, chính xác 95%, cùng hệ |

---

## 6. Biến dị (thú màu hiếm)

- Gặp 1/80 lần gặp thú hoang, có hiệu ứng lấp lánh khi xuất hiện.
- **Khác thú thường ở 5 điểm:**
  - Màu khác.
  - Thêm một hệ thứ hai.
  - Phẩm bậc +1.
  - Tư chất +20 (giới hạn tư chất +10).
  - Đặc tính ★ (bản mạnh hơn).
- Tiến hóa vẫn giữ biến dị.
- **Hình:** đổi màu bằng code trước, sau nhờ Gemini tô lại (Prompt 2b).
- Làm ở ngày 3.

| Dòng | Hệ thêm khi biến dị |
|---|---|
| Chuột Bông | Sáng |
| Đom Đóm | Lửa |
| Ếch Mưa | Tối |
| Nấm Lùn | Sáng |
| Ốc Than | Tối |
| Dơi Mực | Lửa |
| Cáo Bóng | Lửa |
| Hươu Nguyệt | Nước |
| Bướm Ma | Sáng |
| Nấm Độc Ma | Lửa |

---

## 7. Đặc tính (làm ở ngày 3)

| Dòng | Đặc tính | Tác dụng | Bản ★ |
|---|---|---|---|
| Hỏa Khuyển | Nhiệt Huyết | Mỗi lần trúng đòn, Công +10% (tối đa 3 lần mỗi trận) | — |
| Rái Sương | Lướt Sóng | 15% né đòn | — |
| Mầm Lá | Sinh Sôi | Hồi 1/16 máu mỗi lượt | — |
| Chuột Bông | Lông Xù | Giảm 15% sát thương từ chiêu Thường | Giảm 30% |
| Đom Đóm | Ánh Đêm | Chiêu ru ngủ chính xác hơn 20% | Hơn 35% |
| Ếch Mưa | Da Trơn | Không bị ngủ | Thêm hồi 1/16 máu khi bị đánh |
| Nấm Lùn | Bào Tử | Khi bị đánh, 20% làm kẻ tấn công ngủ | 35% |
| Ốc Than | Vỏ Nóng | Giảm 25% sát thương nhận vào, Tốc −10% | Giảm 35%, không mất Tốc |
| Dơi Mực | Hút Máu | Hồi 1/8 số sát thương gây ra | Hồi 1/4 |
| Cáo Bóng | Ẩn Bóng | 20% né đòn ở lượt đầu | 35% |
| Hươu Nguyệt | Nguyệt Quang | Hồi 1/10 máu mỗi lượt | Hồi 1/6 |
| Bướm Ma | Mê Hồn | Chiêu Tối có 15% làm đối thủ ngủ | 25% |
| Nấm Độc Ma | Độc Bào | Khi bị đánh, 20% làm kẻ tấn công ngủ | 35% |
| Bán Thần, Thần | Uy Áp | Khi ra sân, Công của địch −10% | — |

---

## 8. Danh sách thú

Mô tả tiếng Anh để vẽ và tiến độ từng hình: xem `HUONG_DAN_GEMINI.md` và `assets/TIEN_DO_HINH.md`.

### Dòng khởi đầu (33 hình: mỗi dòng 1 dạng đầu + 5 dạng cấp 16 + 5 dạng cuối)

| Dạng đầu (Phàm) | Hướng | Cấp 16 (Huyền) | Cấp 36/40 (Bán Thần) |
|---|---|---|---|
| **Hỏa Khuyển** (Lửa) | Công | Hỏa Lang | Viêm Lang Vương |
| | Thủ | Nham Khuyển | Nham Giáp Lang |
| | Tốc | Hỏa Phong | Lưu Tinh Lang |
| | Ánh Sáng | Kim Viêm Lang (Lửa/Sáng) | Thái Dương Lang (Lửa/Sáng) |
| | Hắc Hóa | Hắc Viêm Khuyển (Lửa/Tối) | Hắc Viêm Ma Lang (Lửa/Tối) |
| **Rái Sương** (Nước) | Công | Rái Triều | Rái Hải Tướng |
| | Thủ | Rái Đá Ngầm | Rái Rạn Vương |
| | Tốc | Rái Lướt | Rái Cuồng Lưu |
| | Ánh Sáng | Thương Hải Vương (Nước/Sáng) | Đại Dương Vương (Nước/Sáng) |
| | Hắc Hóa | Rái Hắc Thủy (Nước/Tối) | Vực Thẳm Vương (Nước/Tối) |
| **Mầm Lá** (Cỏ) | Công | Lá Kiếm | Kiếm Diệp Tướng |
| | Thủ | Cổ Mộc | Cổ Thụ Vương |
| | Tốc | Phong Diệp | Phong Diệp Tiên |
| | Ánh Sáng | Thanh Mộc Vương (Cỏ/Sáng) | Vạn Hoa Vương (Cỏ/Sáng) |
| | Hắc Hóa | Hắc Đằng (Cỏ/Tối) | Gai Đêm Vương (Cỏ/Tối) |

### Thú hoang vùng 1 (20 hình)

| Dòng | Đường tiến hóa (cấp) | Phẩm bậc | Nơi gặp |
|---|---|---|---|
| Chuột (Thường) | Chuột Bông → (12) Chuột Gió → (28) Chuột Chiến | Phàm → Linh → Huyền | Đồng Cỏ, Rừng Sâu |
| Ếch (Nước) | Ếch Mưa → (15) Ếch Bão → (30) Cóc Đá | Phàm → Linh → Huyền | Đồng Cỏ, Rừng Sâu |
| Đom đóm (Sáng) | Đom Đóm → (14) Bướm Đèn → (30) Bướm Nguyệt Quang | Phàm → Linh → Huyền | Đồng Cỏ, Rừng Sâu |
| Nấm (Cỏ) | Nấm Lùn → (15) Nấm Cổ Thụ → (32) Nấm Thần Mộc | Phàm → Linh → Huyền | Đồng Cỏ, Rừng Sâu |
| Ốc (Lửa) | Ốc Than → (20) Ốc Hỏa Sơn | Phàm → Huyền | Đồng Cỏ, Rừng Sâu |
| Dơi (Tối) | Dơi Mực → (18) Dơi Huyết Nguyệt | Phàm → Huyền | Rừng Sâu |
| Không tiến hóa (Tối) | Bướm Ma, Nấm Độc Ma | Linh | Rừng Sâu, ít gặp |
| Không tiến hóa (hiếm) | Cáo Bóng (Tối), Hươu Nguyệt (Sáng) | Huyền | Rừng Sâu, rất hiếm |

### Bán Thần và Thần (3 hình)

| Tên | Phẩm bậc / hệ | Ở đâu |
|---|---|---|
| Thạch Sư – sư tử đá canh cổng | Bán Thần / Thường | Canh giữ Phế Tích Đá, cấp 25, bắt được 1 lần |
| Bạch Hổ Phong – hổ trắng vằn gió | Bán Thần / Sáng | Hiếm khi xuất hiện ở Đồng Cỏ sau khi hạ trùm |
| Cổ Long – rồng rừng cổ | Thần / Cỏ+Sáng | Đền Rừng Thiêng, mở sau khi hạ trùm, cấp 45 |

---

## 9. Trùm Hắc Phong và cấp độ

- **Hắc Phong là người, không phải thần thú.** Ông ta là trùm của vùng đầu tiên, giống "ải đầu" trong game.
- **Lần đầu:** đội Dơi Huyết Nguyệt (16), Nấm Độc Ma (16), Cáo Bóng (18), toàn bậc Huyền. Cấp 16–18 hợp với vùng 1: người chơi vừa tiến hóa thú khởi đầu lần 1 là đủ sức.
- **Tái đấu:** sau khi thắng và có thú từ cấp 30 trở lên, Hắc Phong mời đấu lại với đội cấp 36–40.
  - Thắng lần đầu được 1 Đại Linh Quả.
  - Mỗi lần thắng được 3000 xu.
  - Đây là mục tiêu để luyện thú khởi đầu tới dạng cuối.
- **Thần thú Cổ Long cấp 45** là thử thách lớn nhất của vùng 1.
- **Lên cấp 36–40** là nội dung sau khi hạ trùm. Ngày 5–6 sẽ thêm vùng cấp cao (Phế Tích Đá, Đền Rừng Thiêng) và chỉnh EXP để lên được trong khoảng 1–2 giờ chơi.

## 10. Bản đồ

| Vùng | Cấp thú | Ghi chú |
|---|---|---|
| Làng Khởi Đầu | — | Bà Lành, tiệm Chú Tư, Lữ Khách; thêm **Võ Đường** và Ông Võ Sư (ngày 4) |
| Đồng Cỏ Gió | 2–8 | |
| Rừng Sâu | 10–16 | Cần thú cấp 8 để vào; Âm Khí; trùm Hắc Phong |
| Phế Tích Đá (mới) | 18–28 | Thạch Sư canh giữ |
| Đền Rừng Thiêng (ẩn) | 32–42 | Mở sau khi hạ trùm; Cổ Long |

---

## 11. Phạm vi tuần này

**Làm:** mọi thứ ở mục 2–10, đồ họa 2D nâng cấp, nhạc, chơi không cần mạng trên máy tính và điện thoại.

**Để sau:** thú một gốc nhiều hệ (Mèo Mây), tính cách thú, ngày và đêm, bóng theo hệ, thêm hệ mới, đánh với người khác, lai tạo.

**Khi trễ, cắt theo thứ tự:**
1. Thần thú ẩn
2. Võ Đường còn 1 trò
3. Vùng Phế Tích Đá
4. Bớt dạng cuối của thú hoang

**Không cắt:** tiến hóa theo cách nuôi, đặc quyền thú khởi đầu, ngày chơi thử.
