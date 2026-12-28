// Mọi thông tin My cần điền trước khi mở bán nằm ở file này.
// Repo và website đều công khai: KHÔNG ghi mật khẩu, OTP, khóa bí mật hay link tải file trả phí vào đây.
export const SITE = {
  // Địa chỉ nhận form (ví dụ một form trên Formspree). Để trống = bản chạy thử, form không gửi đi đâu.
  formEndpoint: '',

  // Thông tin nhận tiền. Ảnh QR đặt trong thư mục public rồi ghi './qr.png'.
  bank: { name: '', owner: '', number: '', qr: '' },

  // Mã giảm giá: tên mã viết hoa, giá trị là phần trăm giảm. Ai xem mã nguồn cũng thấy các mã này.
  discountCodes: {},

  // Link Zalo hoặc Instagram để khách nhắn khi gặp trục trặc.
  contactLink: '',

  portfolio: 'https://mybaotrn307-sudo.github.io/BaoMy-CV/',
  linkedin: 'https://www.linkedin.com/in/b%E1%BA%A3o-my-tr%E1%BA%A7n-gia-6182443b3/',

  // Nội dung hiện trên web. Để trống thì web ghi "Đang cập nhật".
  businessInfo: '',
  legalReviewer: '',
  excelVersions: '',
  licensePolicy: '',
  refundPolicy: ''
};
