# Làm game cùng Claude và Gemini

## Chia việc theo thế mạnh

| Ai | Làm gì |
|---|---|
| **Claude** | Viết và sửa code, thiết kế hệ thống (chiến đấu, bắt thú, lưu game…), công thức và cân bằng, tìm lỗi, ghép những gì Gemini tạo ra vào game. |
| **Gemini** | Vẽ hình thú, ảnh nền, ảnh bìa (tạo ảnh "Nano Banana"); tạo nhạc nền (tạo nhạc Lyria trong ứng dụng Gemini); nghĩ ý tưởng thú, tên, lời thoại, cốt truyện; xem video chơi thử và nhận xét. |
| **Bạn** | Quyết định cuối cùng, chơi thử, xóa nền ảnh bằng công cụ, đặt file vào đúng thư mục, ghi nhật ký. |

Gemini cũng viết code được. Nhưng để tránh hai AI sửa chồng lên nhau, **mỗi file chỉ một AI phụ trách**: code trong `js/core`, `js/scenes`, `js/main.js` giao Claude; nội dung trong `js/data` thì Gemini soạn được, miễn đúng định dạng.

## 5 quy tắc phối hợp

1. **Thư mục `rung-thu` là bản chính duy nhất.** Mọi thứ AI làm ra đều phải chép vào đây mới tính.
2. **Mỗi lần nhờ AI, dán kèm `NHAT_KY.md`** và file liên quan, để AI biết dự án đang tới đâu.
3. **Yêu cầu trả về nguyên file** khi sửa code, đừng nhận "đoạn sửa" rồi tự ghép.
4. **Gemini viết code mà chạy lỗi** → đưa file đó và thông báo lỗi (F12 → Console) cho Claude xem.
5. **Cuối ngày nén thư mục** thành `rung-thu-ngay-X.zip` để có bản dự phòng.

---

## Prompt mẫu cho Gemini

Prompt vẽ và tạo nhạc viết bằng tiếng Anh vì thường cho kết quả ổn định hơn. Phần trong `[ngoặc vuông]` là chỗ bạn thay.

### Prompt 1 – Chọn phong cách hình (ngày 1)

```
Create a game creature sprite: a small round fire puppy, orange-red body, cream belly,
pointy ears, a little flame on its head, flame-shaped tail.
Show 3 versions side by side in different art styles:
(A) clean pixel art with thick dark outline,
(B) cute chibi vector style with smooth lines and flat colors,
(C) soft hand-painted storybook style.
Full body, 3/4 view facing LEFT, plain solid #00FF00 background, no shadow, no text.
Original design, not resembling any existing game franchise.
```

### Prompt 2 – Vẽ từng con thú

Làm trong **cùng một cuộc trò chuyện** đã chốt phong cách chibi, mỗi lần một con:

```
Using exactly the same chibi art style as before, draw: [mô tả tiếng Anh ở bảng dưới].
Requirements: one creature only, full body, centered, 3/4 view facing LEFT, square image,
plain flat solid [#00FF00] background with no gradient, no ground, no shadow, no text.
Original design, not resembling any existing game franchise.
```

- **Dạng tiến hóa:** thêm câu *"This is the evolved form of [tên dạng trước] you drew earlier; keep a clear family resemblance."*
- **Dạng cuối (tiến hóa lần 2):** thêm câu *"This is the FINAL evolved form of [tên dạng trước]: bigger, more mature and more powerful. Keep the same color palette and signature features so it clearly belongs to the same family, but make the silhouette noticeably different."*
- **Mẹo:** tải luôn ảnh dạng trước lên cùng tin nhắn. Gemini nhìn ảnh sẽ vẽ giống "họ hàng" hơn.
- **Màu nền:** thú màu xanh lá (hệ Cỏ) đổi nền thành **#FF00FF**. Thú tím, đen, tối thì giữ nền **#00FF00**.

Tổng cộng **56 hình**, chia 4 nhóm. Danh sách khớp với `THIET_KE_GAME.md`. Tiến độ từng hình xem ở `assets/TIEN_DO_HINH.md`.

**Nhóm 1 – Dòng khởi đầu, dạng đầu và tiến hóa lần 1 (15 hình) – ĐÃ XONG ✅**

| Mã file | Tên | Mô tả để dán vào prompt | Nền |
|---|---|---|---|
| `hoa_khuyen` | Hỏa Khuyển | small round fire puppy, orange-red body, cream belly, pointy ears, little flame on head, flame tail | #00FF00 |
| `hoa_lang` | Hỏa Lang | fierce fire wolf, deep red fur, blazing flame mane, sharp claws, large flame tail | #00FF00 |
| `nham_khuyen` | Nham Khuyển | sturdy fire dog covered in cracked dark volcanic rock armor with glowing orange seams | #00FF00 |
| `hoa_phong` | Hỏa Phong | slim swift fire hound, long legs, streamlined body, comet-like trailing flame tail | #00FF00 |
| `kim_viem_lang` | Kim Viêm Lang | majestic golden-white flame wolf, radiant halo of fire behind its back, regal and glowing | #00FF00 |
| `rai_suong` | Rái Sương | chubby blue otter, pale belly, round ears, water droplet on head, fish-fin tail | #00FF00 |
| `rai_trieu` | Rái Triều | muscular blue otter warrior, wave patterns on fur, blade-like water fins on its forearms | #00FF00 |
| `rai_da_ngam` | Rái Đá Ngầm | bulky otter whose back is covered in coral and reef stones, calm sturdy stance | #00FF00 |
| `rai_luot` | Rái Lướt | sleek streamlined otter, long flat tail like a surfboard, sea foam trailing behind | #00FF00 |
| `thuong_hai_vuong` | Thương Hải Vương | regal sea-king otter, flowing water mane, glowing pearl on its forehead, ocean blue and white | #00FF00 |
| `mam_la` | Mầm Lá | round green sprout creature, light green belly, two leaves on its head, leaf tail | #FF00FF |
| `la_kiem` | Lá Kiếm | agile plant fighter, arms ending in sharp leaf blades, pointed leaf crest | #FF00FF |
| `co_moc` | Cổ Mộc | sturdy creature with thick bark skin, roots as feet, a small tree growing on its back | #FF00FF |
| `phong_diep` | Phong Diệp | light airy plant creature, leaves swirling around it like wings, slightly floating | #FF00FF |
| `thanh_moc_vuong` | Thanh Mộc Vương | regal forest king creature, crown of glowing flowers, vines and leaves flowing like a cape | #FF00FF |

**Nhóm 2 – Thú hoang (18 hình, đang vẽ).** Vẫn dùng hết, chỉ đổi thứ tự tiến hóa: Chuột Bông → Chuột Gió → Chuột Chiến, và Ếch Mưa → Ếch Bão → Cóc Đá.

| Mã file | Tên | Mô tả để dán vào prompt | Nền |
|---|---|---|---|
| `chuot_bong` | Chuột Bông | fluffy beige mouse shaped like a cotton ball, big round ears, puffy tail | #00FF00 |
| `chuot_gio` | Chuột Gió | sleek mouse with wind-swept fur, long ears streaming back, swirl marks on its body | #00FF00 |
| `chuot_chien` | Chuột Chiến | bold mouse warrior, red scarf, scar over one eye, tough scruffy fur | #00FF00 |
| `dom_dom` | Đom Đóm | round yellow firefly creature, antennae with glowing tips, clear wings, glowing tail orb | #00FF00 |
| `buom_den` | Bướm Đèn | elegant moth creature whose wings look like glowing paper lanterns, warm yellow light | #00FF00 |
| `buom_ma` | Bướm Ma | ghostly dark moth, tattered purple-black wings with pale glowing eye-spots, eerie | #00FF00 |
| `ech_mua` | Ếch Mưa | wide teal rain frog, big round eyes, pale belly, raindrop spots | #00FF00 |
| `ech_bao` | Ếch Bão | bold storm frog, deep blue skin, swirling water spiral pattern on its back | #00FF00 |
| `coc_da` | Cóc Đá | heavy toad with mossy stone skin, a tiny rain cloud floating above its head | #FF00FF |
| `nam_lun` | Nấm Lùn | short mushroom creature, cream stem body with tiny feet, red cap with white spots | #00FF00 |
| `nam_co_thu` | Nấm Cổ Thụ | tall ancient mushroom creature, wide cap covered in moss and tiny mushrooms | #FF00FF |
| `nam_doc_ma` | Nấm Độc Ma | sinister purple mushroom creature, glowing toxic green spots, drifting spores | #FF00FF |
| `oc_than` | Ốc Than | small sleepy snail with a glowing ember-coal shell, cute face | #00FF00 |
| `oc_hoa_son` | Ốc Hỏa Sơn | big snail carrying a miniature volcano as its shell, lava drips and steam vents | #00FF00 |
| `doi_muc` | Dơi Mực | round purple ink bat, pointy ears, large dark wings, red eyes | #00FF00 |
| `doi_huyet_nguyet` | Dơi Huyết Nguyệt | large elegant night bat, crimson and black wings, crescent-moon mark on its chest | #00FF00 |
| `cao_bong` | Cáo Bóng | sleek dark shadow fox, navy-purple fur, glowing amber eyes, fluffy dark tail | #00FF00 |
| `huou_nguyet` | Hươu Nguyệt | graceful pale moon deer, cream-white fur, golden antlers, star mark on forehead | #00FF00 |

**Nhóm 3 – MỚI: dạng cuối và Hắc Hóa (20 hình).** Vẽ theo thứ tự trong bảng: Hắc Hóa cấp 16 trước, rồi tới các dạng cuối.

*Hắc Hóa cấp 16 (3 hình):* thêm câu *"This is a dark, corrupted alternate evolution of [dạng đầu] you drew earlier: same family features, but a dark palette and a menacing yet still cute look."*

| Mã file | Tên | Tiến hóa từ | Mô tả để dán vào prompt | Nền |
|---|---|---|---|---|
| `hac_viem_khuyen` | Hắc Viêm Khuyển | Hỏa Khuyển | dark fire hound, charcoal-black fur, violet-black flames on its head and tail, glowing red eyes | #00FF00 |
| `rai_hac_thuy` | Rái Hắc Thủy | Rái Sương | dark otter, deep navy-black fur, inky black droplet crest, glowing purple markings and eyes | #00FF00 |
| `hac_dang` | Hắc Đằng | Mầm Lá | dark plant creature, black-purple thorny vines instead of leaves, glowing purple eyes, shadowy aura | #00FF00 |

*Dạng cuối của thú khởi đầu (15 hình):* dùng câu "FINAL evolved form" ở trên.

| Mã file | Tên | Tiến hóa từ | Mô tả để dán vào prompt | Nền |
|---|---|---|---|---|
| `viem_lang_vuong` | Viêm Lang Vương | Hỏa Lang | towering fire wolf king, crimson fur, huge roaring flame mane like a crown, flame-wrapped paws, battle-ready pose | #00FF00 |
| `nham_giap_lang` | Nham Giáp Lang | Nham Khuyển | massive wolf fully armored in thick volcanic rock plates, glowing lava lines between plates, shield-like shoulders | #00FF00 |
| `luu_tinh_lang` | Lưu Tinh Lang | Hỏa Phong | sleek meteor fire wolf, streamlined body, long trailing comet flames, streaks of fire showing speed | #00FF00 |
| `thai_duong_lang` | Thái Dương Lang | Kim Viêm Lang | radiant sun wolf, golden-white fur, blazing sun-disc halo behind it, majestic and divine | #00FF00 |
| `hac_viem_ma_lang` | Hắc Viêm Ma Lang | Hắc Viêm Khuyển | ominous shadow-flame wolf, black fur, violet and black flames, glowing red eyes, spiky dark aura | #00FF00 |
| `rai_hai_tuong` | Rái Hải Tướng | Rái Triều | commanding otter general standing proudly, cape made of a cresting wave, crown of sea foam, spear of swirling water | #00FF00 |
| `rai_ran_vuong` | Rái Rạn Vương | Rái Đá Ngầm | huge calm otter carrying a whole coral reef on its back with tiny fish around it, heavy and sturdy | #00FF00 |
| `rai_cuong_luu` | Rái Cuồng Lưu | Rái Lướt | streamlined torrent otter riding its own rushing wave, water jets from its tail, dynamic speed pose | #00FF00 |
| `dai_duong_vuong` | Đại Dương Vương | Thương Hải Vương | majestic ocean king otter, long flowing mane of sea water, glowing pearl crown, soft aurora light | #00FF00 |
| `vuc_tham_vuong` | Vực Thẳm Vương | Rái Hắc Thủy | abyssal dark otter king, navy-black body with glowing purple deep-sea patterns, inky flowing mane, eerie | #00FF00 |
| `kiem_diep_tuong` | Kiếm Diệp Tướng | Lá Kiếm | plant general with large leaf-blade arms, armor of hardened bark, cape of leaves, fierce eyes | #FF00FF |
| `co_thu_vuong` | Cổ Thụ Vương | Cổ Mộc | giant ancient tree guardian, thick bark body, huge leafy canopy on its back, roots spreading from its feet | #FF00FF |
| `phong_diep_tien` | Phong Diệp Tiên | Phong Diệp | graceful wind-leaf spirit, many translucent leaf wings, floating inside a swirl of leaves, elegant | #FF00FF |
| `van_hoa_vuong` | Vạn Hoa Vương | Thanh Mộc Vương | king of ten thousand flowers, radiant crown of white and golden blossoms (no pink), cape of vines and glowing petals | #FF00FF |
| `gai_dem_vuong` | Gai Đêm Vương | Hắc Đằng | dark thorn king, body wrapped in black-purple thorny vines, crown of thorns, glowing purple eyes, shadowy | #00FF00 |

*Dạng cuối của thú hoang (2 hình):*

| Mã file | Tên | Tiến hóa từ | Mô tả để dán vào prompt | Nền |
|---|---|---|---|---|
| `buom_nguyet_quang` | Bướm Nguyệt Quang | Bướm Đèn | majestic moonlight moth, large silver-white wings with glowing crescent-moon patterns, soft pale yellow light | #00FF00 |
| `nam_than_moc` | Nấm Thần Mộc | Nấm Cổ Thụ | enormous ancient mushroom spirit, stem like a tree trunk, wide cap with a tiny forest growing on top, wise old eyes | #FF00FF |

**Nhóm 4 – Bán Thần và Thần (3 hình).** Thêm câu *"This is a legendary-class creature: make it look powerful, larger and more detailed than the others."*

| Mã file | Tên | Mô tả để dán vào prompt | Nền |
|---|---|---|---|
| `thach_su` | Thạch Sư | ancient stone lion guardian, carved stone body with moss and softly glowing runes | #00FF00 |
| `bach_ho_phong` | Bạch Hổ Phong | white tiger with wind-swirl stripes, mane of flowing clouds | #00FF00 |
| `co_long` | Cổ Long | ancient forest dragon, long serpentine body of wood and leaves, glowing jade eyes, flowers along its spine | #FF00FF |

**Sau khi có ảnh:** đặt tên đúng mã file, nén thành zip và gửi cho Claude. Claude sẽ tách nền, đẩy lên GitHub và cập nhật tiến độ. Bạn cũng có thể tự tách nền bằng `tools/tach-nen.html`.

### Prompt 2b – Bản biến dị (đổi màu, làm sau)

Tải ảnh gốc của con thú lên Gemini rồi gửi:

```
Recolor this creature into a rare variant: keep the exact same pose, shape and art style,
change its colors to [silver and pale gold / crimson and black / icy blue and white],
add a subtle sparkling shimmer. Plain solid [#00FF00] background, no text.
```

Lưu tên `<mã thú>_bien_di.png`, ví dụ `chuot_bong_bien_di.png`. Chưa có ảnh này thì game tự đổi màu bằng code.

### Prompt 3 – Nghĩ thêm thú mới (ngày 3)

Dán kèm nội dung `js/data/monsters.js` và `js/data/skills.js`:

```
Bạn là nhà thiết kế game cho "Rừng Thú" – game bắt thú, đánh theo lượt, 2D, mọi lứa tuổi.
Các hệ: thuong, lua, nuoc, co, sang, toi. Dưới đây là file monsters.js và skills.js hiện tại.

Hãy đề xuất 6 loài thú mới cho vùng [Hang Đá]:
- Trả về đúng định dạng JavaScript như mẫu, mỗi loài một khối.
- Theo đúng bảng phẩm bậc trong THIET_KE_GAME.md: tổng chỉ số gốc (hp + atk + def + spd)
  Phàm 180–215, Linh 225–255, Huyền 265–295. Không đề xuất Bán Thần hay Thần.
- Thú hoang tiến hóa theo MỘT đường thẳng, giữ nguyên hệ: phần lớn tiến hóa 2 lần
  (Phàm → Linh → Huyền), vài con chỉ 1 lần. Không có rẽ nhánh, không có Hắc Hóa.
  Đề xuất 1 đặc tính cho mỗi dòng và bản ★ của nó.
- Có đủ ba chất: dễ thương, ngầu, tối.
- catchRate: thú thường 0.4–0.6, thú hiếm 0.08–0.15.
- learnset chỉ dùng mã chiêu có trong skills.js. Nếu cần chiêu mới, đề xuất trong một khối G.SKILLS riêng.
- Tên tiếng Việt ngắn, dễ nhớ, không giống tên thú của game nào khác.
- Thêm 1 dòng mô tả ngoại hình bằng tiếng Anh để mình dùng vẽ hình.
```

### Prompt 4 – Ảnh nền trận đấu (ngày 4)

```
Wide 16:9 background for a 2D creature battle scene in [a sunny grassy meadow / a deep misty forest /
ancient stone ruins overgrown with moss / a sacred forest shrine with glowing lanterns].
Same art style as the creatures above. Flat open ground in the lower half where two creatures can stand,
soft colors, no characters, no creatures, no text, no UI.
```

Dùng `tools/tach-nen.html` chế độ *Ảnh nền trận đấu*, lưu đúng tên vào `assets/backgrounds/`: `dong_co.png`, `rung_sau.png`, `phe_tich.png`, `den_rung.png`.

### Prompt 5 – Lời thoại NPC (ngày 3)

Dán kèm `js/data/npcs.js`:

```
Viết lại lời thoại cho các nhân vật trong file npcs.js này. Giữ nguyên toàn bộ code,
chỉ thay chữ bên trong say('...'). Giọng văn thân thiện, hài hước nhẹ, hợp mọi lứa tuổi.
Mỗi câu dưới 90 ký tự để vừa khung thoại. Giữ tên nhân vật ở đầu câu (ví dụ "Bà Lành: ...").
Trả về nguyên file.

Sau đó viết thêm 12 "lời đồn" để NPC kể, gợi ý về các bí mật trong THIET_KE_GAME.md
(nhánh tiến hóa theo rèn luyện, Hắc Hóa, liên kết với thú khởi đầu, thú biến dị, Thần thú).
Yêu cầu: chỉ gợi ý mơ hồ như truyện dân gian, KHÔNG nói thẳng điều kiện hay con số.
```

### Prompt 6 – Nhạc nền (ngày 5)

Trong ứng dụng Gemini, chọn công cụ tạo nhạc, mỗi lần một bản:

| Tên file | Prompt |
|---|---|
| `title` | Cheerful adventurous chiptune theme for a cozy monster-catching game title screen, bright melody, 110 bpm, instrumental, seamless loop |
| `world` | Relaxing pastoral chiptune for exploring a sunny village and grassy fields, light percussion, 100 bpm, instrumental, loopable |
| `battle` | Energetic fast chiptune battle music for a turn-based creature fight, driving bass line, 150 bpm, instrumental, loopable |
| `boss` | Intense dramatic chiptune boss battle in a dark forest, minor key, heavy drums, 160 bpm, instrumental, loopable |

Tải về, đổi tên đúng cột đầu (giữ nguyên đuôi file), chép vào `assets/music/`. Game nhận `.mp3`, `.m4a`, `.ogg` hoặc `.mp4`.

### Prompt 7 – Nhận xét video chơi thử (ngày 6)

Tải video quay màn hình lên Gemini:

```
Đây là video một người chơi lần đầu chơi game của mình. Hãy liệt kê kèm mốc thời gian:
1. Những lúc người chơi lúng túng, dừng lâu hoặc bấm sai.
2. Chỗ chữ khó đọc hoặc khó hiểu.
3. Đoạn quá khó hoặc quá dễ.
Cuối cùng đưa 5 đề xuất sửa, xếp theo mức quan trọng.
```

Dán kết quả cho Claude để sửa.

### Prompt 8 – Trang giới thiệu và ảnh bìa (ngày 7)

```
Viết mô tả cho trang giới thiệu game "Rừng Thú" trên itch.io, bản tiếng Việt và tiếng Anh, mỗi bản dưới 120 từ.
Nội dung: bắt thú, luyện thú, đánh theo lượt, hạ trùm Hắc Phong, chơi ngay trên trình duyệt.
Sau đó vẽ ảnh bìa 630 × 500 cùng phong cách hình thú, có Hỏa Khuyển, Rái Sương, Mầm Lá và chữ "RỪNG THÚ".
```

---

## Mẫu nhờ Claude

```
Đây là NHAT_KY.md và file [js/scenes/battle.js].
Mình muốn [thêm trạng thái Độc: mất 1/8 máu mỗi lượt, chiêu "Nọc Độc" hệ Tối gây độc 30%].
Trả về nguyên các file cần sửa và cập nhật NHAT_KY.md.
```
