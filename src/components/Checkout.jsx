import { Component } from 'react';
import { SITE } from '../config.js';
import { canSell, hasEndpoint, newId, send } from '../lib/send.js';

const money = (n) => Math.round(n).toLocaleString('vi-VN') + 'đ';
export default class Checkout extends Component {
  constructor(props) {
    super(props);
    this.state = { step: 1, busy: false, orderId: '', receipt: null, name: '', email: '', phone: '', note: '', code: '', codeOff: 0, codeNote: '', tried: false, file: '', preview: '', fileErr: '', c0: false, c1: false, c2: false, payErr: '', copied: '' };
    this.box = null; this.closeRef = (el) => { this.box = el; };
  }
  componentDidUpdate(prev, old) {
    if (this.box && (old.step !== this.state.step || old.sent !== this.state.sent)) this.box.closest('section').parentElement.scrollTop = 0;
   
    if (this.props.open !== prev.open) document.body.style.overflow = this.props.open ? 'hidden' : '';
    if (this.props.open && !prev.open) {
      if (this.state.step !== 1) this.setState({ step: 1, c0: false, c1: false, payErr: '', file: '', preview: '', receipt: null, busy: false });
      if (this.box) this.box.focus({ preventScroll: true });
    }
  }
  renderVals() {
    const s = this.state, items = this.props.items || [];
    const sub = items.reduce((a, i) => a + i.price, 0), auto = this.props.off || 0, byCode = sub * s.codeOff / 100, off = Math.max(auto, byCode), total = sub - off, free = total === 0;
    const okMail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email.trim());
    const errs = { name: s.name.trim() ? '' : 'My cần tên để ghi lên đơn.', email: okMail ? '' : s.email.trim() ? 'Email chưa đúng, bạn kiểm tra lại nha.' : 'Nhập email để nhận file.' };
    const field = (k, label, type, ph, auto2) => { const e = s.tried ? errs[k] || '' : ''; return { label, type, ph, auto: auto2, value: s[k], set: (ev) => this.setState({ [k]: ev.target.value }), err: e, bad: !!e, line: e ? '#b3122c' : '#77748f' }; };
    const copy = (k, v) => () => { try { navigator.clipboard.writeText(v).catch(() => {}); } catch (e) {} this.setState({ copied: k }); };
    const line = (k, v, c, hot) => ({ k, v, copy: c === undefined ? null : copy(k, c), aria: 'Sao chép ' + k.toLowerCase(), done: s.copied === k ? 'Đã chép' : 'Chép', bg: hot ? '#d4ff32' : 'transparent' });
    const close = () => this.props.onClose();
    const demo = !canSell(), order = () => ({ orderId: s.orderId, name: s.name.trim(), email: s.email.trim(), phone: s.phone.trim(), note: s.note.trim(), items: items.map((i) => i.name + ' (' + money(i.price) + ')').join('; '), total: money(total), newsletter: s.c2 ? 'có' : 'không' });
    const submit = async (fields) => {
      if (s.busy) return;
      if (free ? !hasEndpoint() : demo) return this.setState({ step: 3, ...fields });
      this.setState({ busy: true, payErr: '' });
      try { await send(free ? 'free-file' : 'order', { ...order(), ...fields }, s.receipt); this.setState({ step: 3, busy: false, ...fields }); } catch { this.setState({ busy: false, payErr: 'Chưa gửi được. Bạn kiểm tra mạng rồi bấm lại giúp My nha.' }); }
    };
    const quiet = free ? !hasEndpoint() : demo;
    const titles = { 1: ['Thanh toán đơn hàng', 'Còn hai bước nữa là có file: điền email, rồi quét mã.'], 2: ['Quét mã để thanh toán', 'Chuyển xong nhớ bấm xác nhận ở cuối để My nhận được đơn.'], 3: quiet ? ['Bạn vừa đi hết quy trình thử', 'Khi web mở bán, màn hình này sẽ báo My đã nhận đơn.'] : ['My đã nhận được thông tin rồi!', 'Cảm ơn bạn đã chọn My Marketing Lab.'] };
    return {
      open: !!this.props.open,
      closeRef: this.closeRef, close, onKey: (e) => { if (e.key === 'Escape') close(); },
      title: titles[s.step][0], lead: titles[s.step][1], paying: s.step < 3, isInfo: s.step === 1, isPay: s.step === 2, done: s.step === 3,
      rows: items.map((i) => ({ name: i.name, price: i.price ? money(i.price) : 'Miễn phí' })), sub: money(sub), offLabel: byCode > auto ? 'Mã giảm giá ' + s.codeOff + '%' : auto ? 'Ưu đãi combo' : 'Giảm giá', offText: off ? '-' + money(off) : '0đ', total: money(total),
      code: s.code, setCode: (e) => this.setState({ code: e.target.value, codeNote: '' }), codeNote: s.codeNote,
      applyCode: () => { const c = s.code.trim().toUpperCase(), ok = !!SITE.discountCodes[c]; this.setState({ codeOff: ok ? SITE.discountCodes[c] : 0, codeNote: ok ? 'Đã áp dụng. Mã không cộng dồn với ưu đãi combo.' : c ? 'Mã này không đúng hoặc đã hết hạn.' : 'Bạn chưa nhập mã.' }); },
      fields: [field('name', 'Họ và tên', 'text', 'Nguyễn Ngọc Anh', 'name'), field('email', 'Email nhận file', 'email', 'ban@congty.vn', 'email'), field('phone', 'Số điện thoại hoặc Zalo (không bắt buộc)', 'tel', '', 'tel'), field('note', 'Ghi chú (không bắt buộc)', 'text', '', 'off')],
      nextLabel: free ? 'Nhận file miễn phí' : 'Tạo mã thanh toán', toPay: () => { if (errs.name || errs.email) this.setState({ tried: true }); else { const orderId = s.orderId || newId('MML'); if (free) submit({ orderId }); else this.setState({ step: 2, orderId }); } },
      mail: s.email.trim() || '', back: () => this.setState({ step: 1 }),
      bank: [line('Ngân hàng', SITE.bank.name || 'Đang cập nhật'), line('Chủ tài khoản', SITE.bank.owner || 'Đang cập nhật'), line('Số tài khoản', SITE.bank.number || 'Đang cập nhật', SITE.bank.number || undefined), line('Số tiền', money(total), String(Math.round(total)), true), line('Nội dung', s.orderId, s.orderId, true)],
      fileLabel: s.file || 'Chọn ảnh hoặc PDF', preview: s.preview, fileErr: s.fileErr,
      setFile: (e) => { const f = e.target.files && e.target.files[0]; if (!f) { this.setState({ file: '', preview: '', receipt: null }); return; } const ok = /\.(jpe?g|png|pdf)$/i.test(f.name), small = f.size <= 5 * 1024 * 1024; this.setState(ok && small ? { file: f.name, receipt: f, fileErr: '', preview: /pdf$/i.test(f.name) ? '' : URL.createObjectURL(f) } : { file: '', preview: '', receipt: null, fileErr: ok ? 'File lớn hơn 5MB, bạn chọn file nhẹ hơn nha.' : 'Chỉ nhận JPG, PNG hoặc PDF.' }); },
      checks: ['Tôi đã kiểm tra đúng email nhận file.', 'Tôi đồng ý với điều khoản mua hàng và sử dụng file.', 'Gửi tôi template miễn phí và tin Marketing từ My (không bắt buộc).'].map((label, i) => ({ label, on: s['c' + i], flip: () => this.setState({ ['c' + i]: !s['c' + i], payErr: '' }) })),
      payErr: s.payErr, confirm: () => { if (s.c0 && s.c1) submit({}); else this.setState({ payErr: 'Bạn tích hai ô đầu tiên giúp My nha.' }); },
      demo: quiet, busy: s.busy, payLabel: s.busy ? 'Đang gửi...' : 'Tôi đã thanh toán', orderId: s.orderId, qr: SITE.bank.qr, noQr: !SITE.bank.qr, help: SITE.contactLink, infoNote: s.payErr || 'Không cần tạo tài khoản.',
      doneText: quiet ? 'Đây là bản chạy thử nên đơn chưa được gửi đi và chưa có file nào được gửi về email.' : free ? 'My sẽ gửi file miễn phí về ' + (s.email.trim() || 'email của bạn') + '.' : 'My sẽ đối chiếu giao dịch rồi gửi file về ' + s.email.trim() + '.',
      track: [['Đặt hàng', 2], [free ? 'Xác nhận email' : 'Gửi thông tin thanh toán', 2], [free ? 'Gửi file' : 'My đối chiếu giao dịch', 1], ...(free ? [] : [['Xác nhận thanh toán', 0], ['Gửi file', 0]])].map(([name, k]) => ({ name, state: ['Chờ', 'Đang xử lý', 'Xong'][k], line: k ? '#3535ff' : '#aaa8bd', bg: k === 2 ? '#3535ff' : '#ffffff' }))
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div style={{ fontFamily: "Inter, sans-serif", color: "#101010", fontSize: "16px", lineHeight: "1.5" }}>
      {v.open ? (
        <div style={{ position: "fixed", inset: "0", zIndex: "60", overflowY: "auto", background: "rgba(16,16,30,0.6)", padding: "clamp(0px, 4vw - 16px, 40px)", boxSizing: "border-box" }}>
          <section role="dialog" aria-modal="true" aria-label="Thanh toán đơn hàng" onKeyDown={v.onKey} style={{ width: "100%", maxWidth: "940px", margin: "0 auto", background: "#ffffff", borderRadius: "clamp(0px, 100vw - 640px, 24px)", overflow: "hidden" }}>
            <div style={{ background: "#ddd8ff", padding: "22px clamp(18px, 3vw, 32px)", display: "flex", alignItems: "flex-start", gap: "16px" }}>
              <div style={{ flex: "1" }}>
                <h2 style={{ margin: "0", fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "800", fontSize: "28px", lineHeight: "1.2", letterSpacing: "-0.04em" }}>{v.title}</h2>
                <p style={{ margin: "4px 0 0" }}>{v.lead}</p>
              </div>
              <button type="button" ref={v.closeRef} onClick={v.close} aria-label="Đóng" style={{ fontFamily: "inherit", width: "44px", height: "44px", flex: "none", border: "0", borderRadius: "22px", background: "#ffffff", color: "#101010", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                  <path d="M3 3l12 12M15 3 3 15" />
                </svg>
              </button>
            </div>
            {v.demo ? (
              <p role="status" style={{ margin: "0", background: "#d4ff32", padding: "10px clamp(18px, 3vw, 32px)", fontWeight: "600", fontSize: "15px" }}>Bản chạy thử: web chưa nhận tiền và chưa gửi đơn. Bạn đừng chuyển khoản nha.</p>
            ) : null}
            
            {v.paying ? (
              <div style={{ display: "flex", flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 300px", minWidth: "0", boxSizing: "border-box", background: "#f5f6fa", padding: "26px clamp(18px, 3vw, 32px)" }}>
                  <h3 style={{ margin: "0 0 8px", fontSize: "17px" }}>Đơn hàng của bạn</h3>
                  {v.rows.map((r, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "11px 0", borderBottom: "1px solid #dcdae8" }}><span>{r.name}</span><strong style={{ whiteSpace: "nowrap" }}>{r.price}</strong>
                    </div>
                  ))}
                  
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 4px" }}><span>Tạm tính</span><span>{v.sub}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}><span>{v.offLabel}</span><span>{v.offText}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", padding: "12px 0 0", marginTop: "8px", borderTop: "2px solid #101010" }}><strong>Tổng thanh toán</strong><strong style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "900", fontSize: "30px", letterSpacing: "-0.04em", color: "#3535ff" }}>{v.total}</strong>
                  </div>
                  {v.isInfo ? (
                    <div style={{ marginTop: "18px" }}>
                      <label style={{ fontWeight: "600" }}>Mã giảm giá<span style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
                          <input type="text" value={v.code} onChange={v.setCode} placeholder="Nhập mã nếu có" style={{ fontFamily: "inherit", flex: "1", minWidth: "0", height: "48px", boxSizing: "border-box", padding: "0 14px", border: "1.5px solid #77748f", borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} />
                          <button type="button" onClick={v.applyCode} style={{ fontFamily: "inherit", height: "48px", padding: "0 18px", border: "2px solid #101010", borderRadius: "24px", background: "#ffffff", color: "#101010", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>Áp dụng</button></span>
                      </label>
                      <div aria-live="polite" style={{ marginTop: "6px", fontSize: "15px" }}>{v.codeNote}</div>
                    </div>
                  ) : null}
                  
                  {v.isPay ? (
                    <div style={{ marginTop: "20px", background: "#ffffff", borderRadius: "16px", padding: "14px 16px" }}>
                      <div style={{ color: "#55546a" }}>File sẽ gửi về</div><strong style={{ overflowWrap: "anywhere" }}>{v.mail}</strong>
                      <br />
                      <button type="button" onClick={v.back} style={{ fontFamily: "inherit", minHeight: "44px", padding: "0", border: "0", background: "transparent", color: "#3535ff", fontSize: "16px", fontWeight: "600", textDecoration: "underline", cursor: "pointer" }}>Sửa thông tin</button>
                    </div>
                  ) : null}
                  
                </div>
                <div style={{ flex: "1.35 1 380px", minWidth: "0", boxSizing: "border-box", padding: "26px clamp(18px, 3vw, 32px) 30px" }}>
                  {v.isInfo ? (
                    <div>
                      <h3 style={{ margin: "0 0 14px", fontSize: "17px" }}>Gửi file cho ai?</h3>
                      {v.fields.map((f, i) => (
                        <label key={i} style={{ display: "block", marginBottom: "16px", fontWeight: "600" }}>{f.label}
                          <input type={f.type} value={f.value} onChange={f.set} placeholder={f.ph} autoComplete={f.auto} aria-invalid={f.bad} style={{ fontFamily: "inherit", display: "block", width: "100%", height: "50px", marginTop: "6px", boxSizing: "border-box", padding: "0 16px", border: `1.5px solid ${f.line}`, borderRadius: "12px", background: "#ffffff", fontSize: "16px" }} /><span style={{ display: "block", fontWeight: "500", fontSize: "14px", color: "#b3122c" }}>{f.err}</span>
                        </label>
                      ))}
                      
                      <button type="button" onClick={v.toPay} style={{ width: "100%", minHeight: "56px", border: "0", borderRadius: "28px", background: "#3535ff", color: "#ffffff", fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "800", fontSize: "18px", cursor: "pointer" }} disabled={v.busy}>{v.nextLabel}</button>
                      <p aria-live="polite" style={{ margin: "10px 0 0", fontSize: "15px", color: "#55546a", textAlign: "center" }}>{v.infoNote}</p>
                    </div>
                  ) : null}
                  
                  {v.isPay ? (
                    <div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                        {v.qr ? (
                          <img src={v.qr} alt="Mã QR chuyển khoản" width="190" height="190" style={{ borderRadius: "18px", objectFit: "contain" }} />
                        ) : null}
                        
                        {v.noQr ? (
                          <div style={{ flex: "0 0 190px", height: "190px", boxSizing: "border-box", border: "2px dashed #3535ff", borderRadius: "18px", background: "#f0efff", display: "grid", placeItems: "center", textAlign: "center", fontWeight: "600", padding: "16px" }}>Mã QR sẽ hiện ở đây</div>
                        ) : null}
                        
                        <ol style={{ flex: "1 1 200px", margin: "0", paddingLeft: "20px", fontSize: "15px", display: "flex", flexDirection: "column", gap: "6px" }}>
                          <li>Mở app ngân hàng, quét mã.</li>
                          <li>Kiểm tra tên người nhận và số tiền.</li>
                          <li>Ghi đúng nội dung chuyển khoản.</li>
                          <li>Chuyển xong thì quay lại đây xác nhận.</li>
                        </ol>
                      </div>
                      <div style={{ marginTop: "18px" }}>
                        {v.bank.map((b, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "48px", padding: "0 12px", borderRadius: "10px", background: b.bg, borderBottom: "1px solid #ebeaf3" }}><span style={{ flex: "0 0 104px", fontSize: "15px" }}>{b.k}</span><strong style={{ flex: "1", minWidth: "0", overflowWrap: "anywhere" }}>{b.v}</strong>
                            {b.copy ? (
                              <button type="button" onClick={b.copy} aria-label={b.aria} style={{ fontFamily: "inherit", minHeight: "44px", padding: "0 4px", border: "0", background: "transparent", color: "#3535ff", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}>{b.done}</button>
                            ) : null}
                            
                          </div>
                        ))}
                        
                      </div>
                      <div style={{ marginTop: "20px" }}><strong>Biên lai chuyển khoản</strong>{' '}<span style={{ color: "#55546a" }}>(không bắt buộc)</span>
                        <label style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 14px", marginTop: "8px", border: "1.5px dashed #77748f", borderRadius: "14px", padding: "14px 16px", cursor: "pointer" }}><span style={{ fontWeight: "700", color: "#3535ff" }}>{v.fileLabel}</span><span style={{ fontSize: "14px", color: "#55546a" }}>JPG, PNG hoặc PDF, tối đa 5MB. Bạn có thể che thông tin riêng.</span>
                          <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={v.setFile} style={{ fontFamily: "inherit", width: "100%", fontSize: "15px" }} />
                        </label>
                        {v.preview ? (
                          <img src={v.preview} alt="Biên lai bạn vừa chọn" style={{ display: "block", maxHeight: "160px", maxWidth: "100%", marginTop: "10px", borderRadius: "10px" }} />
                        ) : null}
                        
                        <div aria-live="polite" style={{ fontSize: "14px", color: "#b3122c" }}>{v.fileErr}</div>
                      </div>
                      <div style={{ marginTop: "14px" }}>
                        {v.checks.map((c, i) => (
                          <label key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "8px 0", cursor: "pointer" }}>
                            <input type="checkbox" checked={c.on} onChange={c.flip} style={{ width: "22px", height: "22px", margin: "1px 0 0", flex: "none", accentColor: "#3535ff" }} /><span>{c.label}</span>
                          </label>
                        ))}
                        
                      </div>
                      <div aria-live="polite" style={{ minHeight: "22px", fontSize: "15px", color: "#b3122c" }}>{v.payErr}</div>
                      <button type="button" onClick={v.confirm} style={{ width: "100%", minHeight: "56px", border: "0", borderRadius: "28px", background: "#3535ff", color: "#ffffff", fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "800", fontSize: "18px", cursor: "pointer" }} disabled={v.busy}>{v.payLabel}</button>
                      {v.help ? (
                        <p style={{ margin: "12px 0 0", textAlign: "center" }}>{"Gặp trục trặc? "}<a href={v.help} style={{ color: "#3535ff", fontWeight: "600" }}>Nhắn My</a>.
                        </p>
                      ) : null}
                      
                    </div>
                  ) : null}
                  
                </div>
              </div>
            ) : null}
            
            {v.done ? (
              <div style={{ padding: "30px clamp(18px, 3vw, 32px) 34px", display: "flex", flexWrap: "wrap", gap: "28px 48px" }}>
                <div style={{ flex: "1.2 1 340px", minWidth: "0" }}>
                  <p style={{ margin: "0 0 14px", fontSize: "18px" }}>{v.doneText}</p>
                  <p style={{ margin: "0 0 14px" }}>Nhớ xem cả mục Spam và Quảng cáo trong hộp thư nha.</p>
                  <div style={{ background: "#d4ff32", borderRadius: "16px", padding: "14px 18px" }}>
                    <div>Mã đơn hàng</div><strong style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "900", fontSize: "28px", letterSpacing: "-0.03em" }}>{v.orderId}</strong>
                  </div>
                  <button type="button" onClick={v.close} style={{ marginTop: "20px", minHeight: "52px", padding: "0 28px", border: "0", borderRadius: "26px", background: "#3535ff", color: "#ffffff", fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "800", fontSize: "17px", cursor: "pointer" }}>Tiếp tục xem web</button>
                </div>
                <ol style={{ flex: "1 1 260px", margin: "0", padding: "0", listStyle: "none" }}>
                  {v.track.map((t, i) => (
                    <li key={i} style={{ display: "flex", gap: "14px", alignItems: "center", padding: "9px 0" }}>
                      <span aria-hidden="true" style={{ width: "18px", height: "18px", boxSizing: "border-box", borderRadius: "9px", flex: "none", border: `3px solid ${t.line}`, background: t.bg }} /><span style={{ flex: "1", fontWeight: "600" }}>{t.name}</span><span style={{ fontSize: "15px", color: "#55546a" }}>{t.state}</span>
                    </li>
                  ))}
                  
                </ol>
              </div>
            ) : null}
            
          </section>
        </div>
      ) : null}
      
    </div>
    );
  }
}
