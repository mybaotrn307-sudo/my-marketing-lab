let box;
let timer;

export function toast(text) {
  if (!box) {
    box = document.createElement('div');
    box.className = 'toast';
    box.setAttribute('role', 'status');
    document.body.appendChild(box);
  }
  box.textContent = text;
  box.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => box.classList.remove('show'), 3200);
}

// Link "#soon" là những trang chưa làm.
export function watchSoonLinks() {
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('a[href="#soon"]')) {
      e.preventDefault();
      toast('Phần này đang được My chuẩn bị.');
    }
  });
}
