# My Marketing Lab

Website bán template Marketing và nhận brief freelance của Bảo My. Viết bằng React và Vite.

## Chạy trên máy

```bash
npm install
npm run dev
```

## Sửa nội dung

| Muốn sửa | Mở file |
|---|---|
| Ngân hàng, QR, nơi nhận form, mã giảm giá, chính sách | `src/config.js` |
| Sản phẩm, giá, câu hỏi gợi ý, công cụ tính, chân trang | `src/data/content.js` |
| Ngày lễ và sự kiện trong lịch | `src/lib/calendar.js` |
| Bố cục trang chủ | `src/pages/Home.jsx` |
| Trang Marketing Planner 2027 | `src/pages/Planner.jsx` |
| Popup thanh toán và popup brief | `src/components/` |

## Trước khi mở bán

Web đang ở chế độ chạy thử: popup báo rõ là chưa nhận tiền và chưa gửi đơn.

1. Tạo một địa chỉ nhận form, dán vào `formEndpoint`. Web gửi đơn, brief và email đăng ký tới đó dưới dạng form. Kiểm tra dịch vụ bạn chọn có nhận file đính kèm không.
2. Điền `bank` và đặt ảnh QR vào thư mục `public`.
3. Điền chính sách hoàn tiền, giấy phép sử dụng và thông tin chủ thể kinh doanh.
4. Đặt thử một đơn và gửi thử một brief.
5. Xóa dòng `noindex` trong `index.html` và `planner.html`.

Khách bấm "Tôi đã thanh toán" không có nghĩa là tiền đã về. Luôn đối chiếu số tiền thực nhận trong ngân hàng với đơn hàng rồi mới gửi file.

## Không đưa lên repo

File template trả phí, mật khẩu, OTP và khóa bí mật.

## Đưa web lên mạng

Repo công khai: vào Settings, Pages, chọn Source là GitHub Actions. Mỗi lần đẩy code lên nhánh `main`, web tự cập nhật.
