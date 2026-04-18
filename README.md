# Bad Apple!! on YouTube Homepage (Console Script)

Một đoạn script JavaScript vui vẻ (Just for fun) để biến giao diện trang chủ YouTube thành màn hình hiển thị video Bad Apple!!.

Sử dụng kỹ thuật **Canvas Slicing** để cắt và render video thời gian thực lên các thumbnail của YouTube mà không cần Backend server.

## 🚀 Cách sử dụng

### Bước 1: Chuẩn bị
1. Tải file video `bad_apple.mp4` về máy tính của bạn.
2. Mở file `script.js` trong repo này và Copy toàn bộ nội dung.

### Bước 2: Chạy Script
1. Mở trình duyệt (Chrome/Edge/Firefox) trên PC.
2. Truy cập [YouTube](https://www.youtube.com).
3. Nhấn **F12** (hoặc click phải -> Inspect) để mở Developer Tools.
4. Chuyển sang tab **Console**.
5. Paste đoạn code vừa copy vào và nhấn **Enter**.

### Bước 3: Thưởng thức
1. Một nút màu đỏ **"📁 CHẠY BAD APPLE!!"** sẽ hiện ra ở góc trái màn hình.
2. Click vào nút đó và chọn file `bad_apple.mp4` bạn đã tải.
3. Tận hưởng thành quả!

## 🛠️ Cơ chế hoạt động
Script hoạt động hoàn toàn ở Client-side:
- **Input:** Nhận file video từ người dùng qua `input[type=file]` -> chuyển thành Blob URL.
- **Processing:** Tạo một thẻ `<video>` ẩn để decode file mp4.
- **Rendering:** Tạo lưới các thẻ `<canvas>` đè lên các thumbnail `ytd-rich-grid-media` của YouTube. Sử dụng `requestAnimationFrame` để đồng bộ và cắt từng phần của video gốc vẽ lên các canvas tương ứng.

## ⚠️ Lưu ý
- Script chỉ chạy tốt trên giao diện Desktop (Grid view).
- Refresh trang sẽ làm mất hiệu ứng (cần paste lại code).
- Project này chỉ mang tính chất học tập và giải trí (Educational Purpose).

---
*Code by Vu Tri Dung*