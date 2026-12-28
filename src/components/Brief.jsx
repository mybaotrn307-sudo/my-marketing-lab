import { Component } from 'react';
import { hasEndpoint, newId, send } from '../lib/send.js';

const SERVICES = ['Marketing Strategy', 'IMC Planning', 'Market Research', 'Competitor Analysis', 'Content Planning', 'Marketing Audit', 'Excel và Dashboard', 'Product Launch', 'Event Management', 'Tư vấn 1:1', 'Hợp tác dài hạn', 'Nhu cầu khác'];
const MORE = { 'Excel và Dashboard': ['Nguồn dữ liệu đang có', 'KPI cần theo dõi', 'Số sheet dự kiến'], 'Content Planning': ['Số kênh', 'Số bài mỗi tháng', 'Định dạng nội dung'], 'Market Research': ['Khu vực nghiên cứu', 'Đối thủ cần xem'], 'IMC Planning': ['Ngân sách chiến dịch', 'Thời gian chiến dịch'], 'Event Management': ['Số khách', 'Địa điểm', 'Ngày tổ chức'], 'Tư vấn 1:1': ['Chủ đề tư vấn', 'Thời lượng', 'Lịch mong muốn'] };
const BUDGETS = ['Dưới 1 triệu', '1 đến 3 triệu', '3 đến 5 triệu', '5 đến 10 triệu', '10 đến 20 triệu', '20 đến 50 triệu', 'Trên 50 triệu', 'Chưa rõ, cần tư vấn'];
const INDUSTRY = ['FMCG', 'Fashion', 'E-commerce', 'Beauty', 'F&B', 'Education', 'Pet Care', 'Healthcare', 'Agriculture', 'Retail', 'Technology', 'B2B', 'Real Estate', 'Hospitality', 'Finance', 'Ngành khác'];
const STEP = ['Doanh nghiệp', 'Nhu cầu', 'Ngân sách và thời gian', 'Tài liệu', 'Kiểm tra lại'];
const HEAD = [['Kể My nghe về doanh nghiệp', 'Chỉ 4 ô bắt buộc, phần còn lại điền sau cũng được.'], ['Bạn đang cần gì?', 'Câu hỏi sẽ đổi theo dịch vụ bạn chọn.'], ['Ngân sách và thời gian', 'Con số ước lượng là đủ để My đề xuất phạm vi hợp lý.'], ['Có tài liệu nào gửi kèm không?', 'Bước này bỏ qua được.'], ['Xem lại trước khi gửi', 'Sai chỗ nào bấm Sửa chỗ đó.']];
const F = (k, label, o) => ({ k, label, ...(o || {}) });
const FORM = [
  [{ name: '', list: [F('name', 'Họ và tên người liên hệ', { req: 1 }), F('brand', 'Tên doanh nghiệp hoặc thương hiệu', { req: 1 }), F('email', 'Email', { req: 1, type: 'email', ph: 'ban@congty.vn' }), F('industry', 'Ngành hàng', { req: 1, pick: INDUSTRY })] }, { name: 'Thêm nếu tiện (không bắt buộc)', soft: 1, list: [F('phone', 'Số điện thoại hoặc Zalo', { type: 'tel' }), F('role', 'Chức vụ'), F('web', 'Website, Facebook hoặc TikTok'), F('size', 'Quy mô doanh nghiệp', { pick: ['1 đến 10 người', '11 đến 50 người', '51 đến 200 người', 'Trên 200 người'] })] }],
  [{ name: '', list: [F('desc', 'Mô tả ngắn về dự án', { req: 1, area: 1, ph: 'Ví dụ: ra mắt một dòng sản phẩm mới ở TP.HCM vào tháng 3' }), F('pain', 'Vấn đề đang gặp', { area: 1 }), F('goal', 'Kết quả bạn mong muốn, kèm KPI nếu có', { area: 1 })] }],
  [{ name: '', list: [F('from', 'Ngày muốn bắt đầu', { type: 'date' }), F('due', 'Deadline', { type: 'date' }), F('mode', 'Hình thức làm việc', { pick: ['Online', 'Offline', 'Kết hợp'] }), F('via', 'Muốn My liên hệ qua', { pick: ['Email', 'Zalo', 'Gọi điện'] }), F('hours', 'Khung giờ dễ liên hệ', { ph: 'Ví dụ: sau 19h các ngày trong tuần' })] }],
  [{ name: '', list: [F('link', 'Link Google Drive hoặc tài liệu tham khảo', { type: 'url', ph: 'https://', wide: 1 })] }],
  []
];
export default class Brief extends Component {
  constructor(props) {
    super(props);
    this.state = { step: 0, busy: false, sendErr: '', briefId: '', docs: [], v: {}, svc: [], budget: '', nda: false, files: [], tried: false, sent: false };
    this.box = null; this.closeRef = (el) => { this.box = el; };
  }
  componentDidUpdate(prev, old) {
    if (this.box && (old.step !== this.state.step || old.sent !== this.state.sent)) this.box.closest('section').parentElement.scrollTop = 0;
    if (this.props.open !== prev.open) document.body.style.overflow = this.props.open ? 'hidden' : '';
    if (this.props.open && !prev.open) { if (this.state.sent) this.setState({ step: 0, v: {}, svc: [], budget: '', nda: false, files: [], docs: [], briefId: '', sendErr: '', tried: false, sent: false }); if (this.box) this.box.focus({ preventScroll: true }); } }
  renderVals() {
    const s = this.state, val = (k) => (s.v[k] || '').trim();
    const bad = (f) => f.req && !val(f.k) ? (f.pick ? 'Bạn chọn một mục nha.' : 'Ô này cần điền.') : f.k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')) ? 'Email chưa đúng, bạn kiểm tra lại nha.' : f.k === 'due' && val('due') && val('from') && val('due') < val('from') ? 'Deadline đang trước ngày bắt đầu.' : '';
    const extra = s.svc.filter((x) => MORE[x]).map((x) => ({ name: 'Thêm về ' + x, soft: 1, list: MORE[x].map((q) => F(x + '|' + q, q)) }));
    const groupsOf = (i) => i === 1 ? [...FORM[1], ...extra] : FORM[i];
    const view = (f) => { const err = s.tried ? bad(f) : ''; return { label: f.label, type: f.type || 'text', ph: f.ph || '', value: s.v[f.k] || '', set: (e) => { const x = e.target.value; this.setState((o) => ({ v: { ...o.v, [f.k]: x } })); }, err, bad: !!err, line: err ? '#b3122c' : '#77748f', isInput: !f.area && !f.pick, isArea: !!f.area, isPick: !!f.pick, options: f.pick ? [{ v: '', t: 'Chọn' }, ...f.pick.map((x) => ({ v: x, t: x }))] : [], span: f.area || f.wide ? '1 / -1' : 'auto' }; };
    const valid = groupsOf(s.step).every((g) => g.list.every((f) => !bad(f))) && (s.step !== 1 || s.svc.length) && (s.step !== 2 || s.budget);
    const chip = (label, on, flip) => ({ label, on, flip, bg: on ? '#3535ff' : '#ffffff', fg: on ? '#ffffff' : '#101010' });
    const close = () => this.props.onClose();
    const day = (x) => /^\d{4}-\d\d-\d\d$/.test(x) ? x.split('-').reverse().join('/') : x;
    const rowsOf = (i) => [...(i === 1 && s.svc.length ? [{ k: 'Dịch vụ', v: s.svc.join(', ') }] : []), ...(i === 2 && s.budget ? [{ k: 'Ngân sách', v: s.budget }] : []), ...groupsOf(i).flatMap((g) => g.list).filter((f) => val(f.k)).map((f) => ({ k: f.label, v: day(val(f.k)) })), ...(i === 3 ? [{ k: 'File đính kèm', v: s.files.length ? s.files.join(', ') : 'Chưa có' }, { k: 'Ký NDA trước', v: s.nda ? 'Có' : 'Không' }] : [])];
    return {
      open: !!this.props.open, closeRef: this.closeRef, close, onKey: (e) => { if (e.key === 'Escape') close(); },
      title: s.sent ? hasEndpoint() ? 'Brief của bạn đã đến tay My rồi!' : 'Bạn vừa đi hết quy trình thử' : HEAD[s.step][0], lead: s.sent ? 'Cảm ơn bạn đã quan tâm đến việc hợp tác.' : HEAD[s.step][1], filling: !s.sent, sent: s.sent, stepNo: s.step + 1, stepName: STEP[s.step], bars: STEP.map((x, i) => ({ bg: i <= s.step ? '#3535ff' : '#ffffff' })),
      isNeed: s.step === 1, isBudget: s.step === 2, isDocs: s.step === 3, isReview: s.step === 4,
      services: SERVICES.map((x) => chip(x, s.svc.includes(x), () => this.setState((o) => ({ svc: o.svc.includes(x) ? o.svc.filter((y) => y !== x) : [...o.svc, x] })))), svcErr: s.tried && s.step === 1 && !s.svc.length ? 'Bạn chọn ít nhất một dịch vụ nha.' : '',
      budgets: BUDGETS.map((x) => chip(x, s.budget === x, () => this.setState({ budget: x }))), budErr: s.tried && s.step === 2 && !s.budget ? 'Bạn chọn một mức, chưa rõ cũng được.' : '',
      groups: groupsOf(s.step).map((g) => ({ name: g.name, bg: g.soft ? '#f5f6fa' : 'transparent', pad: g.soft ? '18px' : '0 0 12px', gap: g.name ? '12px' : '0', fields: g.list.map(view) })),
      fileLabel: s.files.length ? s.files.length + ' file đã chọn' : 'Đính kèm file', setFiles: (e) => { const docs = Array.from(e.target.files || []); this.setState({ docs, files: docs.map((f) => f.name) }); }, nda: s.nda, flipNda: () => this.setState({ nda: !s.nda }),
      review: [0, 1, 2, 3].map((i) => ({ name: STEP[i], aria: 'Sửa phần ' + STEP[i], rows: rowsOf(i), edit: () => this.setState({ step: i, tried: false }) })),
      prev: () => this.setState({ step: s.step - 1, tried: false }), backVis: s.step ? 'visible' : 'hidden', nextLabel: s.busy ? 'Đang gửi...' : s.step === 4 ? 'Gửi brief cho My' : 'Tiếp tục', ctaBg: s.step === 4 ? '#d4ff32' : '#3535ff', ctaFg: s.step === 4 ? '#101010' : '#ffffff',
      demo: !hasEndpoint(), sendErr: s.sendErr, briefId: s.briefId, doneText: hasEndpoint() ? 'My sẽ xem nhu cầu, phạm vi và thời gian, rồi phản hồi qua ' + val('email') + ' trong 1 đến 2 ngày làm việc.' : 'Đây là bản chạy thử nên brief chưa được gửi đi. Khi web mở, My sẽ phản hồi qua email trong 1 đến 2 ngày làm việc.',
      next: async () => { if (s.step === 4) {
        if (s.busy) return;
        const briefId = s.briefId || newId('MML-FL');
        if (hasEndpoint()) {
          this.setState({ busy: true, sendErr: '', briefId });
          try { await send('brief', { briefId, email: val('email'), ...Object.fromEntries([0, 1, 2, 3].flatMap(rowsOf).map((r) => [r.k, r.v])) }, ...s.docs); } catch { return this.setState({ busy: false, sendErr: 'Chưa gửi được. Bạn kiểm tra mạng rồi bấm lại giúp My nha.' }); }
        }
        this.setState({ sent: true, busy: false, briefId });
      } else if (valid) this.setState({ step: s.step + 1, tried: false }); else this.setState({ tried: true }); },
      again: () => this.setState({ sent: false, step: 4 })
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div style={{ fontFamily: "Inter, sans-serif", color: "#101010", fontSize: "16px", lineHeight: "1.5" }}>
      {v.open ? (
        <div style={{ position: "fixed", inset: "0", zIndex: "60", overflowY: "auto", background: "rgba(16,16,30,0.6)", padding: "clamp(0px, 4vw - 16px, 40px)", boxSizing: "border-box" }}>
          <section role="dialog" aria-modal="true" aria-label="Gửi brief cho My" onKeyDown={v.onKey} style={{ width: "100%", maxWidth: "860px", margin: "0 auto", background: "#ffffff", borderRadius: "clamp(0px, 100vw - 640px, 24px)", overflow: "hidden" }}>
            <div style={{ background: "#ddd8ff", padding: "22px clamp(18px, 3vw, 36px) 20px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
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
              {v.filling ? (
                <div style={{ marginTop: "16px" }}>
                  <div aria-hidden="true" style={{ display: "flex", gap: "6px" }}>
                    {v.bars.map((b, i) => (
                      <span key={i} style={{ flex: "1", height: "8px", borderRadius: "4px", background: b.bg }} />
                    ))}
                    
                  </div>
                  <div aria-live="polite" style={{ marginTop: "8px", fontWeight: "600", fontSize: "15px" }}>{"Bước "}{v.stepNo}{" trên 5: "}{v.stepName}</div>
                </div>
              ) : null}
              
            </div>
            {v.demo ? (
              <p role="status" style={{ margin: "0", background: "#d4ff32", padding: "10px clamp(18px, 3vw, 32px)", fontWeight: "600", fontSize: "15px" }}>Bản chạy thử: brief chưa được gửi tới My.</p>
            ) : null}
            
            {v.filling ? (
              <div style={{ padding: "26px clamp(18px, 3vw, 36px) 30px" }}>
                {v.isNeed ? (
                  <div style={{ marginBottom: "20px" }}><strong>Bạn cần My hỗ trợ gì? Chọn được nhiều mục.</strong>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                      {v.services.map((v, i) => (
                        <button key={i} type="button" onClick={v.flip} aria-pressed={v.on} style={{ fontFamily: "inherit", minHeight: "44px", padding: "0 18px", border: "2px solid #101010", borderRadius: "22px", fontSize: "16px", fontWeight: "600", cursor: "pointer", background: v.bg, color: v.fg }}>{v.label}</button>
                      ))}
                      
                    </div>
                    <div style={{ fontSize: "14px", color: "#b3122c" }}>{v.svcErr}</div>
                  </div>
                ) : null}
                
                {v.isBudget ? (
                  <div style={{ marginBottom: "20px" }}><strong>Ngân sách dự kiến cho dịch vụ</strong>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                      {v.budgets.map((v, i) => (
                        <button key={i} type="button" onClick={v.flip} aria-pressed={v.on} style={{ fontFamily: "inherit", minHeight: "44px", padding: "0 18px", border: "2px solid #101010", borderRadius: "22px", fontSize: "16px", fontWeight: "600", cursor: "pointer", background: v.bg, color: v.fg }}>{v.label}</button>
                      ))}
                      
                    </div>
                    <div style={{ fontSize: "14px", color: "#b3122c" }}>{v.budErr}</div>
                  </div>
                ) : null}
                
                {v.groups.map((g, i) => (
                  <div key={i} style={{ background: g.bg, borderRadius: "18px", padding: g.pad, marginBottom: "8px" }}><strong style={{ display: "block", marginBottom: g.gap }}>{g.name}</strong>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px 20px" }}>
                      {g.fields.map((f, i) => (
                        <label key={i} style={{ display: "block", fontWeight: "600", gridColumn: f.span }}>{f.label}{" "}
                          {f.isInput ? (
                            <input type={f.type} value={f.value} onChange={f.set} placeholder={f.ph} aria-invalid={f.bad} style={{ display: "block", width: "100%", height: "50px", marginTop: "6px", boxSizing: "border-box", padding: "0 16px", border: `1.5px solid ${f.line}`, borderRadius: "12px", background: "#ffffff", color: "#101010", fontSize: "16px", fontFamily: "inherit" }} />
                          ) : null}
                          
                          {f.isArea ? (
                            <textarea rows="3" value={f.value} onChange={f.set} placeholder={f.ph} aria-invalid={f.bad} style={{ display: "block", width: "100%", marginTop: "6px", boxSizing: "border-box", padding: "12px 16px", border: `1.5px solid ${f.line}`, borderRadius: "12px", background: "#ffffff", color: "#101010", fontSize: "16px", fontFamily: "inherit", lineHeight: "1.5", resize: "vertical" }} />
                          ) : null}
                          
                          {f.isPick ? (
                            <select value={f.value} onChange={f.set} aria-invalid={f.bad} style={{ display: "block", width: "100%", height: "50px", marginTop: "6px", boxSizing: "border-box", padding: "0 12px", border: `1.5px solid ${f.line}`, borderRadius: "12px", background: "#ffffff", color: "#101010", fontSize: "16px", fontFamily: "inherit" }}>
                              {f.options.map((o, i) => (
                                <option key={i} value={o.v}>{o.t}</option>
                              ))}
                              
                            </select>
                          ) : null}
                          <span style={{ display: "block", fontWeight: "500", fontSize: "14px", color: "#b3122c" }}>{f.err}</span>
                        </label>
                      ))}
                      
                    </div>
                  </div>
                ))}
                
                {v.isDocs ? (
                  <div style={{ marginTop: "12px" }}>
                    <label style={{ display: "block", border: "1.5px dashed #77748f", borderRadius: "14px", padding: "16px 18px", cursor: "pointer" }}><strong style={{ color: "#3535ff" }}>{v.fileLabel}</strong><span style={{ display: "block", fontSize: "15px", color: "#55546a", marginBottom: "8px" }}>Brief, brand guideline, ảnh sản phẩm hoặc proposal. Chọn được nhiều file.</span>
                      <input type="file" multiple={true} onChange={v.setFiles} style={{ fontFamily: "inherit", width: "100%", fontSize: "15px" }} />
                    </label>
                    <p style={{ margin: "14px 0 4px" }}>Chưa có brief cũng không sao, My sẽ hỏi thêm khi trao đổi.</p>
                    <label style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "8px 0", cursor: "pointer" }}>
                      <input type="checkbox" checked={v.nda} onChange={v.flipNda} style={{ width: "22px", height: "22px", margin: "1px 0 0", flex: "none", accentColor: "#3535ff" }} /><span>Tôi muốn ký NDA trước khi gửi tài liệu mật.</span>
                    </label>
                  </div>
                ) : null}
                
                {v.isReview ? (
                  <div>
                    {v.review.map((r, i) => (
                      <div key={i} style={{ padding: "14px 0", borderBottom: "1px solid #dcdae8" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><strong style={{ fontSize: "17px" }}>{r.name}</strong>
                          <button type="button" onClick={r.edit} aria-label={r.aria} style={{ fontFamily: "inherit", minHeight: "44px", padding: "0", border: "0", background: "transparent", color: "#3535ff", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>Sửa</button>
                        </div>
                        {r.rows.map((x, i) => (
                          <div key={i} style={{ display: "flex", flexWrap: "wrap", gap: "2px 16px", padding: "3px 0" }}><span style={{ flex: "0 0 200px", color: "#55546a" }}>{x.k}</span><span style={{ flex: "1 1 260px", overflowWrap: "anywhere" }}>{x.v}</span>
                          </div>
                        ))}
                        
                      </div>
                    ))}
                    
                    <p style={{ margin: "16px 0 0", background: "#f5f6fa", borderRadius: "14px", padding: "14px 18px" }}>Gửi brief chưa phải là đặt cọc hay ký hợp đồng. My chỉ dùng thông tin này để phản hồi dự án của bạn.</p>
                  </div>
                ) : null}
                
                <div aria-live="polite" style={{ marginTop: "12px", fontSize: "15px", color: "#b3122c" }}>{v.sendErr}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginTop: "12px" }}>
                  <button type="button" onClick={v.prev} style={{ fontFamily: "inherit", visibility: v.backVis, minHeight: "52px", padding: "0 24px", border: "2px solid #101010", borderRadius: "26px", background: "#ffffff", color: "#101010", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>Quay lại</button>
                  <button type="button" onClick={v.next} style={{ minHeight: "54px", padding: "0 32px", border: "0", borderRadius: "27px", background: v.ctaBg, color: v.ctaFg, fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "800", fontSize: "18px", cursor: "pointer" }}>{v.nextLabel}</button>
                </div>
              </div>
            ) : null}
            
            {v.sent ? (
              <div style={{ padding: "30px clamp(18px, 3vw, 36px) 36px" }}>
                <p style={{ margin: "0 0 16px", fontSize: "18px", maxWidth: "38em" }}>{v.doneText}</p>
                <div style={{ display: "inline-block", background: "#d4ff32", borderRadius: "16px", padding: "14px 22px" }}>
                  <div>Mã yêu cầu</div><strong style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "900", fontSize: "28px", letterSpacing: "-0.03em" }}>{v.briefId}</strong>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "24px" }}>
                  <button type="button" onClick={v.close} style={{ minHeight: "52px", padding: "0 28px", border: "0", borderRadius: "26px", background: "#3535ff", color: "#ffffff", fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "800", fontSize: "17px", cursor: "pointer" }}>Xong</button>
                  <button type="button" onClick={v.again} style={{ fontFamily: "inherit", minHeight: "52px", padding: "0 24px", border: "2px solid #101010", borderRadius: "26px", background: "#ffffff", color: "#101010", fontWeight: "700", fontSize: "16px", cursor: "pointer" }}>Xem lại yêu cầu</button>
                </div>
              </div>
            ) : null}
            
          </section>
        </div>
      ) : null}
      
    </div>
    );
  }
}
