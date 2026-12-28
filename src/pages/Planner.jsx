import { Component } from 'react';
import { SITE } from '../config.js';
import { load } from '../lib/storage.js';
import { toast } from '../lib/toast.js';
import Checkout from '../components/Checkout.jsx';

export default class Planner extends Component {
  constructor(props) {
    super(props);
    this.state = { tab: 0, cart: load('cart').length, buying: false, data: [['Digital', 504, 318], ['Branding', 300, 190], ['Offline', 216, 136], ['Research', 120, 76], ['Khác', 60, 36]] };
  }
  renderVals() {
    const s = this.state, f = (n) => n.toLocaleString('vi-VN');
    const edit = (i, k) => (e) => { const v = Number(e.target.value.replace(/\D/g, '').slice(0, 6)); this.setState((o) => ({ data: o.data.map((r, j) => j === i ? r.map((x, c) => c === k ? v : x) : r) })); };
    const pct = (u, b) => b ? Math.round(u / b * 100) : 0;
    const B = s.data.reduce((a, r) => a + r[1], 0), U = s.data.reduce((a, r) => a + r[2], 0);
    return {
      cartLabel: s.cart ? 'Giỏ hàng (' + s.cart + ')' : 'Giỏ hàng', trial: () => toast('Bản dùng thử đang được chuẩn bị.'),
      excel: SITE.excelVersions || 'Đang cập nhật', license: SITE.licensePolicy || 'My đang hoàn thiện phần này trước ngày mở bán.', refund: SITE.refundPolicy || 'My đang hoàn thiện phần này trước ngày mở bán.', buy: () => this.setState({ buying: true }), buyLabel: 'Mua ngay', buying: s.buying, item: [{ name: 'Marketing Planner 2027', price: 199000 }], closeBuy: () => this.setState({ buying: false }),
      isBudget: s.tab === 0, isChart: s.tab === 1, isKpi: s.tab === 2,
      tabs: ['Ngân sách', 'Biểu đồ', 'KPI'].map((label, i) => ({ label, on: i === s.tab, bg: i === s.tab ? '#ffffff' : 'transparent', fg: i === s.tab ? '#3535ff' : '#101010', pick: () => this.setState({ tab: i }) })),
      lines: s.data.map(([name, b, u], i) => { const p = pct(u, b), over = u > b; return { name, b: f(b), u: f(u), left: f(b - u), pct: p + '%' + (over ? ', vượt' : ''), w: Math.min(p, 100) + '%', c: over ? '#ff7ab8' : '#3535ff', bg: over ? '#ffd6ea' : 'transparent', la: 'Ngân sách ' + name, lb: 'Đã dùng ' + name, setB: edit(i, 1), setU: edit(i, 2) }; }),
      sumB: f(B), sumU: f(U), sumL: f(B - U), sumP: pct(U, B) + '%',
      sheets: [['Tổng quan', 'Nhìn cả năm trong một màn hình.'], ['Ngân sách', 'Chia theo hạng mục, tự báo khoản vượt chi.'], ['Chiến dịch', 'Thời gian, người phụ trách và trạng thái.'], ['KPI', 'Mục tiêu so với thực đạt theo tháng.'], ['Kênh', 'Chi tiêu, lead và CPL từng kênh.'], ['Báo cáo', 'Bản tóm tắt để in hoặc gửi PDF.']].map(([name, use]) => ({ name, use }))
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div style={{ fontFamily: "Inter, sans-serif", color: "#101010", background: "#ffffff", fontSize: "16px", lineHeight: "1.55" }}>
      <header style={{ borderBottom: "1px solid #ebeaf3" }}>
        <div style={{ maxWidth: "1376px", margin: "0 auto", padding: "12px 20px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 28px" }}><a href="index.html" className="d" style={{ display: "flex", alignItems: "center", gap: "9px", color: "#101010", textDecoration: "none", fontWeight: "900", fontSize: "26px", whiteSpace: "nowrap", marginRight: "auto" }}>
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 34 34" stroke="#3535ff" strokeWidth="5.5" strokeLinecap="round">
              <path d="M17 3v28M3 17h28M7 7l20 20M27 7 7 27" />
            </svg><span>My Marketing Lab<span style={{ color: "#3535ff" }}>.</span></span></a><a className="lk" href="index.html" style={{ padding: "11px 0", fontWeight: "600" }}>Về kho template</a><a href="index.html#gio-hang" style={{ background: "#3535ff", color: "#ffffff", borderRadius: "22px", padding: "10px 18px", fontWeight: "700", textDecoration: "none" }}>{v.cartLabel}</a>
        </div>
      </header>
      <main className="end" style={{ maxWidth: "1376px", margin: "0 auto", padding: "28px 20px 88px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "36px 52px", alignItems: "flex-start" }}>
          <section aria-label="Dùng thử file" style={{ flex: "999 1 640px", minWidth: "0" }}>
            <div style={{ background: "#ddd8ff", borderRadius: "32px", padding: "clamp(14px, 3vw, 36px)" }}>
              <div style={{ background: "#ffffff", borderRadius: "16px", overflow: "hidden" }}>
                <div style={{ background: "#3535ff", color: "#ffffff", padding: "12px 18px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 16px" }}><strong>Marketing Planner 2027.xlsx</strong><span>Bản dùng thử, số liệu minh họa</span>
                </div>
                <div style={{ minHeight: "398px", padding: "18px", boxSizing: "border-box" }}>
                  {v.isBudget ? (
                    <div>
                      <p style={{ margin: "0 0 14px", fontWeight: "600" }}>Sửa số ở cột Ngân sách hoặc Đã dùng, bảng sẽ tự tính lại.</p>
                      <div style={{ overflowX: "auto" }}>
                        <table className="t" style={{ width: "100%", minWidth: "560px", fontVariantNumeric: "tabular-nums" }}>
                          <thead>
                            <tr>
                              <th scope="col" style={{ width: "22%", textAlign: "left", background: "#d4ff32" }}>Hạng mục</th>
                              <th scope="col" style={{ width: "22%", textAlign: "right", background: "#d4ff32" }}>Ngân sách (tr)</th>
                              <th scope="col" style={{ width: "22%", textAlign: "right", background: "#d4ff32" }}>Đã dùng (tr)</th>
                              <th scope="col" style={{ width: "16%", textAlign: "right", background: "#d4ff32" }}>Còn lại</th>
                              <th scope="col" style={{ width: "18%", textAlign: "right", background: "#d4ff32" }}>Tỷ lệ</th>
                            </tr>
                          </thead>
                          <tbody>
                            {v.lines.map((r, i) => (
                              <tr key={i}>
                                <th scope="row" style={{ textAlign: "left", fontWeight: "600" }}>{r.name}</th>
                                <td style={{ textAlign: "right" }}>
                                  <input type="text" inputMode="numeric" aria-label={r.la} value={r.b} onChange={r.setB} style={{ width: "92px", height: "44px", boxSizing: "border-box", textAlign: "right", padding: "0 10px", border: "1.5px solid #8a86a8", borderRadius: "8px", fontSize: "16px" }} />
                                </td>
                                <td style={{ textAlign: "right" }}>
                                  <input type="text" inputMode="numeric" aria-label={r.lb} value={r.u} onChange={r.setU} style={{ width: "92px", height: "44px", boxSizing: "border-box", textAlign: "right", padding: "0 10px", border: "1.5px solid #8a86a8", borderRadius: "8px", fontSize: "16px" }} />
                                </td>
                                <td style={{ textAlign: "right", fontWeight: "600" }}>{r.left}</td>
                                <td style={{ textAlign: "right", fontWeight: "700", background: r.bg }}>{r.pct}</td>
                              </tr>
                            ))}
                            
                          </tbody>
                          <tfoot>
                            <tr>
                              <th scope="row" style={{ textAlign: "left" }}>Tổng</th>
                              <td style={{ textAlign: "right", fontWeight: "700" }}>{v.sumB}</td>
                              <td style={{ textAlign: "right", fontWeight: "700" }}>{v.sumU}</td>
                              <td style={{ textAlign: "right", fontWeight: "700" }}>{v.sumL}</td>
                              <td style={{ textAlign: "right", fontWeight: "700" }}>{v.sumP}</td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    </div>
                  ) : null}
                  
                  {v.isChart ? (
                    <div>
                      <p style={{ margin: "0 0 18px", fontWeight: "600" }}>Biểu đồ lấy số từ sheet Ngân sách. Thử sửa bên đó rồi quay lại đây.</p>
                      {v.lines.map((r, i) => (
                        <div key={i} style={{ marginBottom: "14px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between" }}><span>{r.name}</span><strong>{r.pct}</strong>
                          </div>
                          <div style={{ height: "24px", background: "#eeecff", borderRadius: "6px", overflow: "hidden" }}>
                            <div style={{ height: "24px", width: r.w, background: r.c }} />
                          </div>
                        </div>
                      ))}
                      
                    </div>
                  ) : null}
                  
                  {v.isKpi ? (
                    <div style={{ overflowX: "auto" }}>
                      <table className="t" style={{ width: "100%", minWidth: "480px", fontVariantNumeric: "tabular-nums" }}>
                        <thead>
                          <tr>
                            <th scope="col" style={{ width: "34%", textAlign: "left", background: "#d4ff32" }}>KPI</th>
                            <th scope="col" style={{ width: "22%", textAlign: "right", background: "#d4ff32" }}>Mục tiêu</th>
                            <th scope="col" style={{ width: "22%", textAlign: "right", background: "#d4ff32" }}>Thực đạt</th>
                            <th scope="col" style={{ width: "22%", textAlign: "right", background: "#d4ff32" }}>Tiến độ</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <th scope="row" style={{ textAlign: "left", fontWeight: "600" }}>Lead</th>
                            <td style={{ textAlign: "right" }}>6.000</td>
                            <td style={{ textAlign: "right" }}>4.200</td>
                            <td style={{ textAlign: "right", fontWeight: "700" }}>70%</td>
                          </tr>
                          <tr>
                            <th scope="row" style={{ textAlign: "left", fontWeight: "600" }}>Đơn hàng</th>
                            <td style={{ textAlign: "right" }}>900</td>
                            <td style={{ textAlign: "right" }}>612</td>
                            <td style={{ textAlign: "right", fontWeight: "700" }}>68%</td>
                          </tr>
                          <tr>
                            <th scope="row" style={{ textAlign: "left", fontWeight: "600" }}>ROAS</th>
                            <td style={{ textAlign: "right" }}>4,0</td>
                            <td style={{ textAlign: "right" }}>3,6</td>
                            <td style={{ textAlign: "right", fontWeight: "700" }}>90%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                  
                </div>
                <div role="group" aria-label="Chọn sheet" style={{ display: "flex", flexWrap: "wrap", background: "#f5f6fa", borderTop: "1px solid #dcdae8" }}>
                  {v.tabs.map((t, i) => (
                    <button key={i} type="button" onClick={t.pick} aria-pressed={t.on} style={{ minHeight: "48px", padding: "0 22px", border: "0", borderRight: "1px solid #dcdae8", fontSize: "16px", fontWeight: "600", color: t.fg, background: t.bg, cursor: "pointer" }}>{t.label}</button>
                  ))}
                  
                </div>
              </div>
            </div>
          </section>
          <aside aria-label="Mua file" style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <h1 className="d" style={{ margin: "0", fontWeight: "900", fontSize: "clamp(42px, 4vw, 54px)", lineHeight: "1.05" }}>{"Marketing Planner "}<span style={{ color: "#3535ff" }}>2027</span>
            </h1>
            <p style={{ margin: "0", fontSize: "18px" }}>Lên kế hoạch, quản lý ngân sách và theo dõi KPI trong cùng một file Excel.</p>
            <div className="d" style={{ fontWeight: "900", fontSize: "50px", lineHeight: "1.1" }}>199.000đ</div>
            <button type="button" className="d" onClick={v.buy} style={{ minHeight: "60px", border: "0", borderRadius: "30px", background: "#3535ff", color: "#ffffff", fontWeight: "800", fontSize: "20px", cursor: "pointer" }}>{v.buyLabel}</button>
            <button type="button" onClick={v.trial} className="d" style={{ minHeight: "54px", border: "2px solid #101010", borderRadius: "27px", background: "#ffffff", color: "#101010", fontWeight: "700", fontSize: "17px", cursor: "pointer" }}>Tải bản giới hạn miễn phí</button>
            <dl style={{ margin: "8px 0 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 20px" }}>
              <dt style={{ color: "#55546a" }}>Định dạng</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>Excel (.xlsx)</dd>
              <dt style={{ color: "#55546a" }}>Chạy trên</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>{v.excel}</dd>
              <dt style={{ color: "#55546a" }}>Phiên bản</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>1.0, cập nhật miễn phí</dd>
              <dt style={{ color: "#55546a" }}>Nhận file</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>Qua email, ngay khi xác nhận thanh toán</dd>
              <dt style={{ color: "#55546a" }}>Đánh giá</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>Chưa có, bạn có thể là người đầu tiên</dd>
            </dl>
          </aside>
        </div>
        <section style={{ marginTop: "80px", display: "flex", flexWrap: "wrap", gap: "36px 72px" }}>
          <h2 className="d" style={{ flex: "1 1 380px", margin: "0", fontWeight: "900", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.08" }}>Vì sao mình làm file này?</h2>
          <div style={{ flex: "1.3 1 480px", minWidth: "0", fontSize: "19px" }}>
            <p style={{ marginTop: "0" }}>Trong quá trình làm Marketing, mình từng phải quản lý ngân sách, kế hoạch nội dung, KPI và tiến độ chiến dịch trên nhiều file khác nhau.</p>
            <p style={{ marginBottom: "0" }}>Mình bắt đầu xây dựng Marketing Planner để gom những thông tin quan trọng vào cùng một nơi, giúp việc theo dõi và ra quyết định thuận tiện hơn.</p>
            <p className="d" style={{ fontWeight: "800", marginBottom: "0" }}>Bảo My</p>
          </div>
        </section>
        <section style={{ marginTop: "80px" }}>
          <h2 className="d" style={{ margin: "0 0 24px", fontWeight: "800", fontSize: "38px", lineHeight: "1.16" }}>Trong file có gì</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "0 48px" }}>
            {v.sheets.map((x, i) => (
              <div key={i} style={{ padding: "18px 0", borderBottom: "1px solid #dcdae8", display: "grid", gridTemplateColumns: "130px 1fr", gap: "16px" }}><strong className="d" style={{ fontSize: "20px" }}>{x.name}</strong><span>{x.use}</span>
              </div>
            ))}
            
          </div>
        </section>
        <section style={{ marginTop: "80px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "20px" }}>
          <div style={{ background: "#c8f8e3", borderRadius: "28px", padding: "32px" }}>
            <h2 className="d" style={{ margin: "0 0 10px", fontWeight: "800", fontSize: "28px" }}>Hợp nếu bạn</h2>
            <p style={{ margin: "0 0 8px" }}>Tự lập kế hoạch Marketing năm hoặc quý.</p>
            <p style={{ margin: "0 0 8px" }}>Phải báo cáo ngân sách cho sếp hoặc khách hàng.</p>
            <p style={{ margin: "0" }}>Đang giữ số liệu rải rác ở nhiều file.</p>
          </div>
          <div style={{ background: "#f5f6fa", borderRadius: "28px", padding: "32px" }}>
            <h2 className="d" style={{ margin: "0 0 10px", fontWeight: "800", fontSize: "28px" }}>Chưa hợp nếu bạn</h2>
            <p style={{ margin: "0 0 8px" }}>Cần số tự chảy về từ Meta hay Google.</p>
            <p style={{ margin: "0 0 8px" }}>Có nhiều người cùng sửa một lúc.</p>
            <p style={{ margin: "0" }}>Chỉ cần lịch đăng bài. Content Calendar 59.000đ là đủ.</p>
          </div>
        </section>
        <section style={{ marginTop: "80px", display: "flex", flexWrap: "wrap", gap: "28px 72px" }}>
          <h2 className="d" style={{ flex: "1 1 300px", margin: "0", fontWeight: "800", fontSize: "38px", lineHeight: "1.16" }}>Hỏi trước khi mua</h2>
          <div style={{ flex: "2 1 560px", minWidth: "0" }}>
            <details open style={{ borderBottom: "1px solid #dcdae8", padding: "16px 0" }}>
              <summary style={{ fontWeight: "700", fontSize: "18px", cursor: "pointer", minHeight: "32px" }}>Mua xong bao lâu có file?</summary>
              <p style={{ margin: "8px 0 0" }}>Link tải gửi về email ngay khi hệ thống xác nhận thanh toán. Bạn cũng tải lại được trong tài khoản.</p>
            </details>
            <details style={{ borderBottom: "1px solid #dcdae8", padding: "16px 0" }}>
              <summary style={{ fontWeight: "700", fontSize: "18px", cursor: "pointer", minHeight: "32px" }}>Mình có được chia sẻ cho cả team không?</summary>
              <p style={{ margin: "8px 0 0" }}>{v.license}</p>
            </details>
            <details style={{ borderBottom: "1px solid #dcdae8", padding: "16px 0" }}>
              <summary style={{ fontWeight: "700", fontSize: "18px", cursor: "pointer", minHeight: "32px" }}>File lỗi thì sao?</summary>
              <p style={{ margin: "8px 0 0" }}>{v.refund}</p>
            </details>
          </div>
        </section>
      </main>
      <Checkout open={v.buying} items={v.item} onClose={v.closeBuy} />
      <div className="bar" style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "10", background: "#ffffff", borderTop: "1px solid #dcdae8", padding: "12px 16px", alignItems: "center", justifyContent: "space-between", gap: "16px" }}><strong className="d" style={{ fontSize: "24px", fontWeight: "900" }}>199.000đ</strong>
        <button type="button" className="d" onClick={v.buy} style={{ minHeight: "50px", padding: "0 28px", border: "0", borderRadius: "25px", background: "#3535ff", color: "#ffffff", fontWeight: "800", fontSize: "17px", cursor: "pointer" }}>{v.buyLabel}</button>
      </div>
    </div>
    );
  }
}
