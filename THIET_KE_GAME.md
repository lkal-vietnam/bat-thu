# Thiết kế game Rừng Thú (bản chốt 26/11)

Đây là bản thiết kế chính. Khi nhờ Claude hay Gemini, dán file này kèm `NHAT_KY.md`.
Phần nào ghi **(ẩn)** là người chơi không nhìn thấy trong game, chỉ tự khám phá.

---

## 1. Định hướng đã chốt

| Mục | Quyết định |
|---|---|
| Chơi ở đâu | Chơi trên máy, không cần mạng: máy tính mở file, điện thoại cài dạng app web |
| Chiến đấu | Theo lượt, thú tốc độ cao hơn ra đòn trước |
| Bộ thú | Giả tưởng chung, đủ ba chất: dễ thương, ngầu, tối. Thiết kế gốc, không dựa trên thú của game khác |
| Điểm khác biệt | Cách huấn luyện quyết định tiến hóa; mọi tiến hóa đều ẩn, tự khám phá; thú khởi đầu là bạn đồng hành có đặc quyền ẩn |
| Bắt thú | Vẫn bắt bằng bóng |
| Quy mô | Game nhỏ trọn vẹn trước, đồ họa 2D chỉn chu |

---

## 2. Phẩm bậc

Mỗi loài có một phẩm bậc. Phẩm bậc quyết định tổng chỉ số gốc và giới hạn tư chất.

| Phẩm bậc | Màu khung | Tổng chỉ số gốc | Tư chất khi gặp | Tư chất tối đa | Có trong game |
|---|---|---|---|---|---|
| Phàm | Xám | 180–215 | 5–45 | 60 | Thú hoang thường, thú khởi đầu |
| Linh | Xanh lá | 225–255 | 15–55 | 70 | Thú hoang đã tiến hóa |
| Huyền | Tím | 265–295 | 25–65 | 80 | Thú hiếm, thú khởi đầu đã tiến hóa |
| Bán Thần | Cam | 305–330 | 45–75 | 90 | 2 con canh giữ vùng đất |
| Thần | Vàng | 345–380 | 65–90 | 100 | 1 con duy nhất, ẩn sau trùm cuối |

Tổng chỉ số gốc = HP + Công + Thủ + Tốc.

---

## 3. Tư chất

- Mỗi con thú có tư chất riêng từ 0 đến 100. Hai con cùng loài có thể chênh nhau rất nhiều.
- Người chơi chỉ thấy **xếp loại**, không thấy con số:
  - Kém: 0–19
  - Thường: 20–39
  - Khá: 40–59
  - Giỏi: 60–79
  - Xuất Sắc: 80–94
  - Tuyệt Thế: 95–100
- Tăng tư chất bằng tài nguyên rèn luyện. Không vượt quá giới hạn của phẩm bậc.
  - **Linh Quả**: +3 tư chất. Rơi từ trùm, rương ẩn, thú biến dị.
  - **Đại Linh Quả**: +8 tư chất. Rất hiếm.

### Công thức

- Hệ số tư chất = 0,90 + tư chất × 0,003 (từ 0,90 đến 1,20)
- HP = ⌊2 × HP gốc × hệ số tư chất × cấp ÷ 100⌋ + cấp + 10
- Công, Thủ, Tốc = ⌊(2 × chỉ số gốc × hệ số tư chất + điểm rèn luyện ÷ 4) × cấp ÷ 100⌋ + 5

### So sánh sức mạnh khi đã luyện tối đa

Sức mạnh ước tính = tổng chỉ số gốc × hệ số tư chất.

| Loại | Tổng gốc | Tư chất | Sức mạnh |
|---|---|---|---|
| Thần thú | 360 | 80 | ~410 |
| Thú khởi đầu đã Thức Tỉnh, tư chất tối đa | 320 | 100 | ~384 |
| Bán Thần đã luyện tối đa | 318 | 90 | ~372 |
| Bán Thần bình thường | 318 | 60 | ~343 |

Thú khởi đầu luyện tới cùng sẽ ngang hoặc nhỉnh hơn Bán Thần, nhưng vẫn kém Thần. Đúng như mục tiêu.

---

## 4. Rèn luyện (kết hợp 3 cách)

Mỗi con có điểm rèn luyện cho 3 hướng **Công, Thủ, Tốc**. Mỗi hướng tối đa 100 điểm, tổng tối đa 200, nên không thể giỏi đều cả ba. Người chơi thấy thanh rèn luyện, nhưng **không được báo** điểm này ảnh hưởng tới tiến hóa ra sao.

| Cách | Chi tiết |
|---|---|
| **A. Chiến đấu** | Sau mỗi trận thắng, thú đã ra sân nhận: gây sát thương được +2 Công; trúng đòn mà còn đứng được +2 Thủ; ra đòn trước địch ít nhất 1 lần được +2 Tốc |
| **B. Võ Đường** (nhà mới trong làng) | 3 trò rèn luyện khoảng 15 giây. Tốn 60 xu mỗi lượt, được 3–10 điểm tùy thành tích. Có 3 điểm thể lực, hồi khi thắng trận hoặc nghỉ ở nhà Bà Lành |
| **C. Thức ăn** | Mua ở tiệm (150 xu) hoặc rơi từ thú hoang (10%). Mỗi món +6 điểm |

Ba trò ở Võ Đường:
- **Đấm Bao Cát** (+Công): bấm đúng lúc thanh lực vào vùng xanh.
- **Đỡ Đá Lăn** (+Thủ): giữ khiên đúng hướng đá lăn tới.
- **Đuổi Đom Đóm** (+Tốc): chạm nhanh vào đom đóm vừa hiện ra.

Ba món ăn: **Thịt Nướng** (+Công), **Vỏ Cứng** (+Thủ), **Lông Vũ** (+Tốc).

**Âm Khí (ẩn):** mỗi trận thắng ở Rừng Sâu, thú ra sân được +1 Âm Khí. Đủ 30 thì mở được nhánh Hắc Hóa (xem mục 5).

---

## 5. Tiến hóa và khám phá

### Quy tắc tiến hóa (ẩn)

1. Tới cấp tiến hóa, sau trận đấu thú sẽ tiến hóa.
2. Dạng tiến hóa do **hướng rèn luyện cao nhất** quyết định: Công, Thủ hoặc Tốc. Nếu chưa rèn luyện gì thì ra dạng mặc định.
3. **Nhánh đặc biệt** được ưu tiên hơn nhánh rèn luyện:
   - **Hắc Hóa:** Âm Khí từ 30 trở lên ra dạng hệ Tối. Chỉ một số dòng có nhánh này.
   - **Thức Tỉnh:** chỉ thú khởi đầu có (xem mục 6).
4. Bấm X khi đang tiến hóa để dừng lại. Thú sẽ thử tiến hóa lại ở lần lên cấp sau, giúp người chơi kịp luyện theo hướng khác.

### Những gì bị ẩn

- **Sổ tay thú:** chỉ hiện những con đã gặp. Không có tổng số, không có ô "???", số thứ tự đánh theo thứ tự bạn khám phá ra.
- **Trang chi tiết:** không ghi cấp tiến hóa, không ghi điều kiện. Chỉ liệt kê những dạng liên quan **đã khám phá**.
- **Các chỉ số ẩn hoàn toàn:** Liên kết, Âm Khí, đặc quyền thú khởi đầu.
- **Lần đầu gặp hoặc tiến hóa ra một dạng mới:** hiện thông báo "Khám phá mới: …".
- **Lời đồn:** NPC chỉ gợi ý mơ hồ, không nói thẳng. Ví dụ:
  - Ông Võ Sư: "Ta từng thấy một con chó lửa luyện thủ suốt mùa đông, lớp lông nó hóa thành đá."
  - Lữ khách: "Thú nào ở lâu trong Rừng Sâu… sẽ nhuốm màu bóng tối."
  - Bà Lành (nói về độ thân của thú khởi đầu): "Hai đứa ngày càng hiểu nhau rồi đấy."

---

## 6. Thú khởi đầu: bạn đồng hành đặc biệt (ẩn)

Bắt đầu với phẩm bậc Phàm, tư chất Thường (30–40). Không có gì đặc biệt khi nhìn bề ngoài. Toàn bộ đặc quyền dưới đây đều ẩn.

**Đặc quyền cố định:**
- Tư chất tối đa là **100** (thú khác bị giới hạn theo phẩm bậc).
- Có thêm chỉ số **Liên kết** (0–255) với người chơi.

**Liên kết tăng giảm thế nào:**
- Thắng trận khi đang ra sân: +2
- Đứng đầu đội, cứ mỗi 100 bước đi: +1
- Được cho ăn đồ rèn luyện: +2
- Tập ở Võ Đường: +3
- Được Bà Lành chữa: +1
- Bị gục: −3

**Mốc Liên kết mở đặc quyền.** Không có thông báo, chỉ có một câu thoại hoặc hiệu ứng nhỏ:

| Liên kết | Đặc quyền |
|---|---|
| 60 | **Gồng mình:** khi trúng đòn hạ gục, 25% trụ lại với 1 máu (1 lần mỗi trận). Hiện câu "… gồng mình vì bạn!" |
| 120 | +25% EXP; tư chất tự tăng 1 điểm mỗi 3 cấp |
| 180 | Tỉ lệ chí mạng gấp đôi; tỉnh ngủ ngay lượt sau |
| 220 | Tự học **Tuyệt Kỹ** riêng: uy lực 100, chính xác 95%, cùng hệ với thú |
| 255 | Đủ điều kiện **Thức Tỉnh** khi đạt cấp 30 và tư chất từ 80 trở lên |

Thức Tỉnh biến thú thành dạng Bán Thần, từ bất kỳ nhánh nào. Đây là mục tiêu sau khi hạ trùm cuối.

---

## 7. Biến dị (thú màu hiếm)

- **Tỉ lệ gặp:** 1/80 mỗi lần gặp thú hoang. Khi xuất hiện có hiệu ứng lấp lánh.
- **Khác thú thường ở 5 điểm:**
  - Màu khác.
  - Thêm một hệ thứ hai.
  - Phẩm bậc +1.
  - Tư chất +20 (giới hạn tư chất +10).
  - Đặc tính ★ (mạnh hơn bản thường).
- Tiến hóa xong vẫn giữ biến dị.
- **Hình:** tuần này đổi màu bằng code để có ngay; sau đó nhờ Gemini tô lại màu từ ảnh gốc (Prompt 2b).

| Dòng thú | Hệ thêm khi biến dị |
|---|---|
| Chuột Bông | Sáng |
| Đom Đóm | Lửa |
| Ếch Mưa | Tối |
| Nấm Lùn | Sáng |
| Ốc Than | Tối |
| Dơi Mực | Lửa |
| Cáo Bóng | Lửa |
| Hươu Nguyệt | Nước |

---

## 8. Đặc tính

Mỗi dòng thú có một đặc tính bị động, dùng chung cho mọi dạng tiến hóa. Thú biến dị có bản ★ mạnh hơn.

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
| Bán Thần, Thần | Uy Áp | Khi ra sân, Công của địch −10% | — |

---

## 9. Danh sách thú (đề xuất, bạn chỉnh thoải mái)

Tổng cộng **36 hình** cần vẽ. Mô tả tiếng Anh để vẽ nằm trong `HUONG_DAN_GEMINI.md`.

### Dòng khởi đầu (15 hình)

| Dạng đầu (Phàm) | Nhánh Công (Huyền) | Nhánh Thủ (Huyền) | Nhánh Tốc (Huyền) | Thức Tỉnh (Bán Thần) |
|---|---|---|---|---|
| Hỏa Khuyển (Lửa) | Hỏa Lang | Nham Khuyển | Hỏa Phong | Kim Viêm Lang (Lửa/Sáng) |
| Rái Sương (Nước) | Rái Triều | Rái Đá Ngầm | Rái Lướt | Thương Hải Vương (Nước/Sáng) |
| Mầm Lá (Cỏ) | Lá Kiếm | Cổ Mộc | Phong Diệp | Thanh Mộc Vương (Cỏ/Sáng) |

Tiến hóa ở **cấp 16**. Thức Tỉnh theo điều kiện ở mục 6.

### Thú hoang (18 hình)

| Dạng đầu | Phẩm bậc / hệ | Chất | Tiến hóa (cấp) → dạng sau | Nơi gặp |
|---|---|---|---|---|
| Chuột Bông | Phàm / Thường | Dễ thương | (12) Công → Chuột Chiến · Tốc → Chuột Gió | Đồng Cỏ |
| Đom Đóm | Phàm / Sáng | Dễ thương | (14) → Bướm Đèn · **Hắc Hóa** → Bướm Ma (Tối) | Đồng Cỏ, Rừng Sâu |
| Ếch Mưa | Phàm / Nước | Dễ thương | (15) Thủ → Cóc Đá · Công → Ếch Bão | Đồng Cỏ |
| Nấm Lùn | Phàm / Cỏ | Dễ thương | (15) → Nấm Cổ Thụ · **Hắc Hóa** → Nấm Độc Ma (Cỏ/Tối) | Đồng Cỏ, Rừng Sâu |
| Ốc Than | Phàm / Lửa | Dễ thương → ngầu | (16) → Ốc Hỏa Sơn | Đồng Cỏ |
| Dơi Mực | Phàm / Tối | Tối | (18) → Dơi Huyết Nguyệt (Huyền) | Rừng Sâu |
| Cáo Bóng | Huyền / Tối | Tối, hiếm | — | Rừng Sâu (5%) |
| Hươu Nguyệt | Huyền / Sáng | Ngầu, hiếm | — | Rừng Sâu (3%) |

Ốc Than thay cho Thằn Lửa của bản thử, để tránh giống một con thú quen thuộc của game khác.

### Bán Thần và Thần (3 hình)

| Tên | Phẩm bậc / hệ | Ở đâu |
|---|---|---|
| Thạch Sư – sư tử đá canh cổng | Bán Thần / Thường | Canh giữ Phế Tích Đá (vùng mới), cấp 25, bắt được 1 lần |
| Bạch Hổ Phong – hổ trắng vằn gió | Bán Thần / Sáng | Hiếm khi xuất hiện ở Đồng Cỏ sau khi hạ trùm |
| Cổ Long – rồng rừng cổ | Thần / Cỏ+Sáng | Đền Rừng Thiêng, chỉ mở sau khi hạ trùm, cấp 35 |

### Trùm Hắc Phong

Dùng Dơi Huyết Nguyệt (cấp 16), Nấm Độc Ma (cấp 16), Cáo Bóng (cấp 18). Gặp trùm là lần đầu người chơi thấy dạng Hắc Hóa, gợi tò mò để đi khám phá.

---

## 10. Bản đồ

| Vùng | Cấp thú | Ghi chú |
|---|---|---|
| Làng Khởi Đầu | — | Thêm **Võ Đường** và Ông Võ Sư |
| Đồng Cỏ Gió | 2–8 | |
| Rừng Sâu | 10–16 | Cần thú cấp 8 để vào; có Âm Khí; trùm Hắc Phong |
| Phế Tích Đá (mới) | 16–22 | Thạch Sư canh giữ |
| Đền Rừng Thiêng (ẩn) | 30+ | Mở sau khi hạ trùm; Cổ Long |

Độ dài dự kiến: 45–60 phút tới trùm cuối. Thêm nội dung sau trùm cho người muốn Thức Tỉnh và tìm Thần thú.

---

## 11. Phạm vi tuần này

**Làm:** mọi thứ ở mục 2–10, đồ họa 2D nâng cấp (bản đồ chi tiết, nhân vật đi 4 hướng, ảnh nền trận, hiệu ứng chiêu theo hệ, giao diện mới), nhạc, chơi không cần mạng trên máy tính và điện thoại.

**Để sau:** tính cách thú, ngày và đêm, bóng theo hệ, thêm hệ mới (Đá, Điện…), đánh với người khác, lai tạo.

**Khi trễ thì cắt theo thứ tự:**
1. Thần thú ẩn
2. Bớt còn 1 trò ở Võ Đường
3. Vùng Phế Tích Đá
4. Bớt dòng thú hoang (giữ tối thiểu 5)

Không cắt: tiến hóa theo rèn luyện, đặc quyền thú khởi đầu, ngày chơi thử.
