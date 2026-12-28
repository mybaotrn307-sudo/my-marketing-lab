// Giỏ hàng và file yêu thích được nhớ trên trình duyệt của khách.
export function load(key) {
  try {
    const v = JSON.parse(localStorage.getItem('mml-' + key));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function save(key, value) {
  try {
    localStorage.setItem('mml-' + key, JSON.stringify(value));
  } catch {
    // Trình duyệt chặn lưu trữ thì bỏ qua, web vẫn chạy bình thường.
  }
}
