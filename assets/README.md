# Thư mục tài nguyên

Game tự tìm file theo tên. Chưa có file nào thì game dùng hình vẽ tạm và chạy không nhạc.

```
assets/
├─ monsters/      <mã thú>.png      ví dụ hoa_khuyen.png, chuot_bong.png
├─ backgrounds/   <mã vùng>.png     dong_co.png, rung_sau.png
└─ music/         title, world, battle, boss   (.mp3 / .m4a / .ogg / .mp4)
```

Quy cách ảnh thú:
- Nền trong suốt (dùng `tools/tach-nen.html` để xóa nền)
- Thú quay mặt sang **trái**, đứng giữa, chân sát đáy ảnh
- Ảnh vuông, khuyên dùng 256 × 256

Mã thú xem trong `js/data/monsters.js` (chữ đứng trước dấu hai chấm, ví dụ `hoa_khuyen`).
