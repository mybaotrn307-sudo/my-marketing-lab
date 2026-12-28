import { Component } from 'react';
import { SITE } from '../config.js';
import { vnd, B, PRODUCTS, IND, VAL, STEPS, QS, TASK, CALC, LAWS, HERO, DAY, FOOTER, L, P, G } from '../data/content.js';
import { lunar, eventsOf, FIXED, LUNAR } from '../lib/calendar.js';
import { load, save } from '../lib/storage.js';
import { hasEndpoint, send } from '../lib/send.js';
import { toast } from '../lib/toast.js';
import Checkout from '../components/Checkout.jsx';
import Brief from '../components/Brief.jsx';

export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = { slide: 0, tab: 0, chip: 'Tất cả', shelf: 'Nổi bật', more: false, cart: load('cart'), likes: load('likes'), open: false, searching: false, query: '', buyIds: [], buying: false, briefing: false, step: 0, ans: [], y: 2027, m: 2, sel: [14, 2, 2027], calc: 0, va: CALC[0].va, vb: CALC[0].vb };
  }
  componentDidUpdate(_, prev) {
    if (prev.cart !== this.state.cart) save('cart', this.state.cart);
    if (prev.likes !== this.state.likes) save('likes', this.state.likes);
  }
  componentDidMount() {
    if (window.location.hash === '#gio-hang') this.setState({ open: true });
  }
  renderVals() {
    const s = this.state, set = (o) => () => this.setState(o);
    const flip = (k, id) => () => this.setState((o) => ({ [k]: o[k].includes(id) ? o[k].filter((x) => x !== id) : [...o[k], id] }));
    
    const buyNow = (ids) => (e) => this.setState({ buyIds: ids, buying: true, open: false });
    const deck = (p) => { const on = s.cart.includes(p.id), lk = s.likes.includes(p.id), free = !p.price; return { ...p, priceText: vnd(p.price), href: p.id === 'planner' ? 'planner.html' : '#soon', toggle: flip('cart', p.id), inCart: on, buy: buyNow([p.id]), buyAria: (free ? 'Nhận file: ' : 'Mua ngay: ') + p.name, btn: free ? 'Nhận file' : 'Mua ngay', aria: (on ? 'Bỏ khỏi giỏ: ' : 'Thêm vào giỏ: ') + p.name, btnBg: on ? B : '#ffffff', btnFg: on ? '#ffffff' : B, like: flip('likes', p.id), liked: lk, likeLabel: (lk ? 'Bỏ yêu thích: ' : 'Yêu thích: ') + p.name, heart: lk ? B : 'none' }; };
    const COMBO = { id: 'combo', name: 'Combo Marketer', price: 249000 };
    const bought = [COMBO, ...PRODUCTS].filter((p) => s.buyIds.includes(p.id)), solo = bought.filter((p) => p.id !== 'combo' && p.price), rate = solo.length >= 10 ? 25 : solo.length >= 5 ? 15 : solo.length >= 3 ? 10 : solo.length === 2 ? 5 : 0;
    const cart = [COMBO, ...PRODUCTS].filter((p) => s.cart.includes(p.id)).map((p) => ({ name: p.name, price: p.price, id: p.id, priceText: vnd(p.price), toggle: flip('cart', p.id), rm: 'Bỏ ' + p.name }));
    const paid = cart.filter((c) => c.id !== 'combo' && c.price), n = paid.length, off = n >= 10 ? 25 : n >= 5 ? 15 : n >= 3 ? 10 : n === 2 ? 5 : 0;
    const sum = paid.reduce((a, c) => a + c.price, 0) * (1 - off / 100) + (s.cart.includes('combo') ? 249000 : 0);
    const all = s.chip === 'Tất cả', fits = (p) => (p.fit || []).includes(s.chip);
    let list = PRODUCTS.filter((p) => s.shelf === 'Nổi bật' ? (all ? (s.more || p.top) : (fits(p) || !p.fit || s.more)) : s.shelf === 'Mới nhất' ? p.fresh : s.shelf === 'Miễn phí' ? !p.price : s.shelf === 'Đã lưu' ? s.likes.includes(p.id) : false);
    if (!all) list = [...list].sort((a, b) => fits(b) - fits(a));
    const hero = HERO[s.slide], cur = hero.data[s.tab];
    const plan = [60, 70, 80, 100, 90, 100, 110, 110, 110, 120, 110, 140], real = [64, 72, 86, 104, 92, 108, 114, 116];
    const now = new Date(); const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const utc = ([d, m, y]) => Date.UTC(y, m - 1, d), short = (t) => { const x = new Date(t); return String(x.getUTCDate()).padStart(2, '0') + '/' + String(x.getUTCMonth() + 1).padStart(2, '0'); };
    const lead = (new Date(s.y, s.m - 1, 1).getDay() + 6) % 7, len = new Date(s.y, s.m, 0).getDate();
    const days = [];
    for (let i = 0; i < Math.ceil((lead + len) / 7) * 7; i++) {
      const d = i - lead + 1; if (d < 1 || d > len) { days.push({ vis: 'hidden', line: 'transparent', bg: 'transparent', fg: '#101010', n: '', lunar: '', ev: '', on: false, aria: '', pick: () => {} }); continue; }
      const ev = eventsOf(d, s.m, s.y), [ld, lm] = lunar(d, s.m, s.y), on = s.sel.join() === [d, s.m, s.y].join(), isNow = utc([d, s.m, s.y]) === today;
      days.push({ vis: 'visible', n: d, lunar: ld === 1 || d === 1 ? ld + '/' + lm : String(ld), ev: ev.map((e) => e[0]).join(', '), on, aria: d + '/' + s.m + ', âm lịch ' + ld + '/' + lm + (ev.length ? ', ' + ev.map((e) => e[0]).join(', ') : ''), line: on ? '#101010' : isNow ? B : 'transparent', fg: isNow ? B : '#101010', bg: ev.length ? { off: '#ff9fcf', day: '#ffd6ea', sale: '#ffe45c', ind: '#a8efcd' }[ev[0][1]] : '#f5f6fa', pick: set({ sel: [d, s.m, s.y] }) });
    }
    const [sd, sm, sy] = s.sel, sev = eventsOf(sd, sm, sy), [sld, slm] = lunar(sd, sm, sy), t0 = utc(s.sel), left = Math.round((t0 - today) / DAY);
    const val = sd === 14 && sm === 2;
    const go = (k) => () => { const t = new Date(s.y, s.m - 1 + k, 1); this.setState({ y: t.getFullYear(), m: t.getMonth() + 1 }); };
    const taskIx = QS[2][1].indexOf(s.ans[2]);
    let picks = [];
    if (s.step >= 5) {
      const cap = [99999, 200000, 1e9][QS[4][1].indexOf(s.ans[4])];
      const ids = [...TASK[taskIx]]; if (s.ans[0] === 'FMCG' && taskIx === 4) ids.splice(1, 0, 'trade'); if (s.ans[0] === 'E-commerce' && taskIx === 1) ids.unshift('ecom'); if (s.ans[1] === 'Sinh viên, Intern') ids.splice(2, 0, 'job');
      const pool = ids.map((id) => PRODUCTS.find((p) => p.id === id)); picks = [...pool.filter((p) => p.price <= cap), ...pool.filter((p) => p.price > cap)].slice(0, 3).map(deck);
    }
    const kit = ['Brand Executive Toolkit, 499.000đ', 'Digital Marketing Kit, 249.000đ', 'Content Creator Kit, 199.000đ', 'Combo Marketer, 249.000đ', 'Event Management Kit, 299.000đ'][taskIx];
    const q = s.query.trim().toLowerCase();
    const index = [...PRODUCTS.map((p) => ({ name: p.name, type: 'Template', key: (p.fit || []).join(' ') + p.desc, href: p.id === 'planner' ? 'planner.html' : '#kho' })), ...CALC.map((c) => ({ name: c.name, type: 'Công cụ', key: c.full, href: '#cong-cu' })), ...[...Object.values(FIXED), ...Object.values(LUNAR)].map((e) => ({ name: e[0], type: 'Ngày lễ', key: '', href: '#lich' })), ...LAWS.map((l) => ({ name: l, type: 'Pháp lý', key: '', href: '#phap-ly' }))];
    const found = q ? index.filter((i) => (i.name + ' ' + i.key).toLowerCase().includes(q)) : [];
    const c = CALC[s.calc], read = (k) => (e) => this.setState({ [k]: Number(e.target.value.replace(/\D/g, '').slice(0, 13)) });
    const tone = (on) => ({ on, bg: on ? '#101010' : '#ffffff', fg: on ? '#ffffff' : '#101010' });
    return {
      buying: s.buying, buyItems: bought.map((p) => ({ name: p.name, price: p.price })), buyOff: solo.reduce((a, p) => a + p.price, 0) * rate / 100, closeBuy: set({ buying: false }), briefing: s.briefing, openBrief: (e) => this.setState({ briefing: true }), closeBrief: set({ briefing: false }),
      jobs: ['Marketing Strategy', 'IMC Planning', 'Market Research', 'Content Planning', 'Marketing Audit', 'Excel và Dashboard', 'Product Launch', 'Event Management', 'Tư vấn 1:1'],
      searching: s.searching, toggleSearch: set({ searching: !s.searching, open: false }), query: s.query, setQuery: (e) => this.setState({ query: e.target.value }), hits: found.slice(0, 10), hitNote: q ? found.length + ' kết quả' : '',
      open: s.open, toggleCart: set({ open: !s.open, searching: false }), wishCount: s.likes.length || '', wishLabel: 'Yêu thích, ' + s.likes.length + ' file',
      cart, cartLabel: cart.length ? 'Giỏ hàng (' + cart.length + ')' : 'Giỏ hàng', cartTitle: cart.length ? cart.length + ' sản phẩm trong giỏ' : 'Giỏ đang trống', payCart: (e) => { if (s.cart.length) buyNow(s.cart)(e); }, comboNote: off ? 'Đã giảm ' + off + '% cho ' + n + ' file tự chọn.' : n === 1 ? 'Thêm 1 file nữa để được giảm 5%.' : cart.length ? 'File sẽ gửi về email sau khi thanh toán.' : 'Bấm hình túi ở file bạn thích để thêm vào đây.', total: sum ? vnd(sum) : '0đ',
      hero: { ...hero, price: vnd(hero.price), buy: buyNow([hero.id]), btn: 'Mua ngay' },
      slides: HERO.map((h, i) => ({ on: i === s.slide, label: 'Banner ' + (i + 1) + ': ' + h.file, bg: i === s.slide ? B : '#a9a1e6', pick: set({ slide: i, tab: 0 }) })),
      tabs: hero.tabs.map((label, i) => ({ label, on: i === s.tab, bg: i === s.tab ? B : '#eeecff', fg: i === s.tab ? '#ffffff' : '#101010', pick: set({ tab: i }) })),
      overview: !cur, detail: !!cur, head: cur ? cur[0] : [], rows: cur ? cur.slice(1).map(([a, b, x, d]) => ({ a, b, c: x, d })) : [],
      months: plan.map((v, i) => ({ x: 4 + i * 25, tx: 11.5 + i * 25, y: 90 - v * 0.58, h: v * 0.58, label: 'T' + (i + 1) })), line: real.map((v, i) => (11.5 + i * 25) + ',' + (90 - v * 0.58)).join(' '),
      mix: [['Digital', '42%', B], ['Branding', '25%', G], ['Offline', '18%', L], ['Research', '10%', '#101010'], ['Khác', '5%', P]].map(([name, pct, color]) => ({ name, pct, color })),
      chips: IND.map(([name, icon]) => ({ label: icon + ' ' + name, ...tone(s.chip === name), pick: set({ chip: name, more: false }) })), industryName: all ? 'mọi ngành' : s.chip,
      listTitle: all ? 'Template nổi bật' : 'Template cho ' + s.chip,
      showLikes: () => { this.setState({ shelf: 'Đã lưu' }); document.getElementById('kho').scrollIntoView(); },
      owner: SITE.businessInfo || 'Bản chạy thử', reviewer: SITE.legalReviewer || 'Đang cập nhật',
      subscribe: async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (!hasEndpoint()) return toast('Bản chạy thử: email chưa được lưu lại.');
        try { await send('newsletter', { email: form.email.value }); form.reset(); toast('Đăng ký xong. Hẹn gặp bạn trong hộp thư!'); } catch { toast('Chưa gửi được, bạn thử lại giúp My nha.'); }
      },
      shelf: ['Nổi bật', 'Bán chạy', 'Mới nhất', 'Đang ưu đãi', 'Miễn phí', 'Đã lưu'].map((label) => ({ label, on: s.shelf === label, line: s.shelf === label ? B : 'transparent', fg: s.shelf === label ? B : '#101010', pick: set({ shelf: label }) })),
      products: list.map(deck), emptyShelf: !list.length, emptyText: s.shelf === 'Đã lưu' ? 'Bạn chưa lưu file nào. Bấm hình trái tim ở file bạn thích.' : s.shelf === 'Bán chạy' ? 'Mục này sẽ tự xếp hạng khi có đơn hàng thật.' : 'Hiện chưa có ưu đãi riêng cho từng file. Mua combo để được giá tốt hơn.',
      canExpand: s.shelf === 'Nổi bật', expand: set({ more: !s.more }), expandLabel: s.more ? 'Thu gọn' : 'Xem đủ 15 file',
      buyCombo: buyNow(['combo']), comboBtn: 'Lấy combo này',
      kits: [['Marketing Intern Starter Kit', 149], ['Content Creator Kit', 199], ['Digital Marketing Kit', 249], ['Event Management Kit', 299], ['Marketing Executive Toolkit', 399], ['Brand Executive Toolkit', 499], ['Trade Marketing Toolkit', 499], ['All-in-one Marketing Bundle', 999]].map(([name, p]) => ({ name, price: p + '.000đ' })),
      asking: s.step < 5, answered: s.step >= 5, stepNo: s.step + 1, question: (QS[s.step] || [''])[0], options: ((QS[s.step] || [0, []])[1]).map((label) => ({ label, pick: () => this.setState({ step: s.step + 1, ans: [...s.ans, label] }) })), picks, restart: set({ step: 0, ans: [] }),
      finderNote: 'Combo gần nhất: ' + kit + '.' + (s.ans[3] && s.ans[3] !== 'Excel' ? ' Nhớ xem mục tương thích Google Sheets trước khi mua.' : ''),
      news: [['Platform Updates', 'Quảng cáo bị từ chối: 6 chỗ cần soát trước khi kháng nghị', 'Góc nhìn của My'], ['Campaign Watch', 'Đọc một chiến dịch Tết: insight nằm ở đâu, bán hàng nằm ở đâu?', 'Góc nhìn của My'], ['AI Marketing', 'Dùng AI viết content mà không bị giống nhau', 'AI hỗ trợ tổng hợp, My duyệt'], ['E-commerce', 'Sale 2.2 sát Tết: nên đẩy hàng hay giữ biên lợi nhuận?', 'Góc nhìn của My']].map(([cat, title, by]) => ({ cat, title, by })),
      monthName: 'Tháng ' + s.m + '/' + s.y, prevMonth: go(-1), nextMonth: go(1), weekdays: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], days,
      sel: { date: 'Dương lịch ' + sd + '/' + sm + '/' + sy + ', âm lịch ' + sld + '/' + slm, title: sev.length ? sev.map((e) => e[0]).join(' và ') : 'Ngày thường', count: left > 0 ? 'Còn ' + left + ' ngày' : left === 0 ? 'Là hôm nay' : 'Đã qua ' + -left + ' ngày', ideaHead: val ? 'Ý tưởng cho ' + (VAL[s.chip] ? s.chip : 'F&B') : 'Cần nhớ', idea: val ? (VAL[s.chip] || VAL['F&B']) : !sev.length ? 'Chưa có sự kiện. Bạn vẫn có thể lấy ngày này làm ngày launch.' : { off: 'Ngày nghỉ lễ: chốt nội dung và đơn vị vận chuyển trước kỳ nghỉ.', day: 'Ngày kỷ niệm: nói đúng câu chuyện của dịp này trước khi nói khuyến mãi.', sale: 'Ngày sale: kiểm tra tồn kho, biên lợi nhuận và thể lệ khuyến mại.', ind: 'Sự kiện ngành: hợp để làm nội dung chuyên môn hoặc cộng đồng.' }[sev[0][1]] },
      plan: STEPS.map(([k, job]) => ({ d: k ? 'D-' + k : 'D-Day', job, date: short(t0 - k * DAY), c: t0 - k * DAY < today ? '#c4122f' : '#101010' })),
      reports: [['Vietnam FMCG Market Watch', 'Theo dõi ngành tiêu dùng nhanh mỗi tháng.', B, '#ffffff', G, 'M6 78 46 50 84 62 128 24 194 10'], ['Monthly Social Trends', 'Chủ đề được bàn tán và cách thương hiệu tham gia.', '#ffd6ea', '#101010', B, 'M10 80V52M46 80V30M82 80V44M118 80V14M154 80V36M190 80V8'], ['Consumer Insights Notes', 'Ghi chú ngắn về hành vi người mua.', G, '#101010', '#101010', 'M20 45a25 25 0 1 0 50 0a25 25 0 1 0-50 0M100 24h90M100 46h70M100 68h84'], ['Vietnam Marketing Outlook', 'Dự báo cho kế hoạch năm sau.', '#101010', '#ffffff', L, 'M6 80C60 78 70 20 110 40S160 20 194 8']].map(([name, desc, bg, fg, ink, path]) => ({ name, desc, bg, fg, ink, path })),
      laws: LAWS, calcs: CALC.map((x, i) => ({ name: x.name, ...tone(i === s.calc), pick: set({ calc: i, va: x.va, vb: x.vb }) })), calc: { full: c.full, a: c.a, b: c.b, f: c.f, note: c.note }, va: s.va.toLocaleString('vi-VN'), vb: s.vb.toLocaleString('vi-VN'), setA: read('va'), setB: read('vb'), result: s.vb && s.va ? c.r(s.va, s.vb) : '–',
      journal: [['Chuyện nghề Marketing', B, ['Làm Marketing trong một team hai người', 'Marketing Generalist hay Specialist?', 'Hành trình chuyển từ Digital sang Brand Marketing']], ['Behind the Campaign', P, ['Hành trình xây dựng kênh TikTok từ con số 0', 'Bài học từ một sự kiện có 20 đối tác', 'Khi CPL giảm nhưng tỷ lệ chuyển đổi vẫn thấp']], ['From Theory to Practice', G, ['Ứng dụng G-STIC vào công việc', 'Học Thạc sĩ Marketing có giúp ích cho công việc?', 'Vai trò của Consumer Insight trong Marketing']]].map(([name, x, posts]) => ({ name, c: x, posts })),
      getFree: buyNow(['job']), freeBtn: 'Nhận file miễn phí',
      foot: FOOTER
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div style={{ position: "relative", fontFamily: "Inter, sans-serif", color: "#101010", background: "#ffffff", fontSize: "16px", lineHeight: "1.55" }}>
      <div style={{ background: "#d4ff32", minHeight: "36px", padding: "7px 16px", boxSizing: "border-box", textAlign: "center", fontWeight: "600", fontSize: "14px" }}>{"Khám phá Marketing Planner 2027: lên kế hoạch cho một năm làm việc hiệu quả hơn. "}<a href="planner.html" style={{ color: "#101010" }}>Xem file</a>
      </div>
      <header style={{ position: "sticky", top: "0", zIndex: "20", background: "#ffffff", borderBottom: "1px solid #ebeaf3" }}>
        <div className="w hd" style={{ paddingTop: "12px", paddingBottom: "10px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 24px" }}><a href="index.html" className="d logo" style={{ display: "flex", alignItems: "center", gap: "9px", color: "#101010", textDecoration: "none", fontWeight: "900", fontSize: "26px", whiteSpace: "nowrap", marginRight: "auto" }}>
            <svg aria-hidden="true" width="30" height="30" viewBox="0 0 34 34" stroke="#3535ff" strokeWidth="5.5" strokeLinecap="round">
              <path d="M17 3v28M3 17h28M7 7l20 20M27 7 7 27" />
            </svg><span>My Marketing Lab<span style={{ color: "#3535ff" }}>.</span></span></a>
          <nav className="menu" aria-label="Menu chính" style={{ display: "flex", flexWrap: "wrap", gap: "0 18px", fontWeight: "600", fontSize: "15px", whiteSpace: "nowrap" }}><a className="lk" href="#kho" style={{ padding: "11px 0" }}>Kho Template</a><a className="lk" href="#nganh" style={{ padding: "11px 0" }}>Theo ngành</a><a className="lk" href="#xu-huong" style={{ padding: "11px 0" }}>Xu hướng</a><a className="lk" href="#bao-cao" style={{ padding: "11px 0" }}>Báo cáo</a><a className="lk" href="#lich" style={{ padding: "11px 0" }}>Lịch Marketing</a><a className="lk" href="#phap-ly" style={{ padding: "11px 0" }}>Pháp lý</a><a className="lk" href="#cong-cu" style={{ padding: "11px 0" }}>Khám phá</a>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
            <button type="button" onClick={v.toggleSearch} aria-label="Tìm kiếm" aria-expanded={v.searching} style={{ width: "44px", height: "44px", border: "0", background: "transparent", color: "#101010", display: "grid", placeItems: "center", cursor: "pointer" }}>
              <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <circle cx="10.5" cy="10.5" r="7" />
                <path d="m16 16 5 5" />
              </svg>
            </button>
            <button className="wish" type="button" onClick={v.showLikes} aria-label={v.wishLabel} style={{ minWidth: "44px", height: "44px", border: "0", background: "transparent", color: "#101010", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}>
              <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
                <path d="M12 20S3.500 14.500 3.500 8.700A4.700 4.700 0 0 1 12 6a4.700 4.700 0 0 1 8.500 2.700C20.500 14.500 12 20 12 20z" />
              </svg><span>{v.wishCount}</span>
            </button>
            <button className="wish d" type="button" onClick={v.openBrief} style={{ minHeight: "44px", marginLeft: "4px", padding: "0 18px", border: "0", borderRadius: "22px", background: "#d4ff32", color: "#101010", fontWeight: "800", fontSize: "15px", whiteSpace: "nowrap", cursor: "pointer" }}>Work with My</button>
            <button className="cartb" type="button" onClick={v.toggleCart} aria-expanded={v.open} style={{ minHeight: "44px", marginLeft: "6px", padding: "0 18px", border: "0", borderRadius: "22px", background: "#3535ff", color: "#ffffff", fontWeight: "700", fontSize: "15px", whiteSpace: "nowrap", cursor: "pointer" }}>{v.cartLabel}</button>
          </div>
        </div>
        {v.searching ? (
          <div className="w" style={{ paddingTop: "8px", paddingBottom: "20px" }}>
            <label style={{ display: "block", fontWeight: "600" }}>Tìm template, công cụ, ngày lễ, chủ đề pháp lý
              <input type="text" value={v.query} onChange={v.setQuery} placeholder="Thử: KOC, Tết, ROAS, bao bì" style={{ display: "block", marginTop: "6px", width: "100%", height: "52px", boxSizing: "border-box", padding: "0 20px", border: "2px solid #3535ff", borderRadius: "26px", fontSize: "16px" }} />
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
              {v.hits.map((h, i) => (
                <a key={i} className="lk" href={h.href} style={{ background: "#f5f6fa", borderRadius: "16px", padding: "10px 16px" }}><strong>{h.name}</strong>{' '}<span style={{ color: "#55546a" }}>{h.type}</span></a>
              ))}
              
            </div>
            <div aria-live="polite" style={{ marginTop: "8px", color: "#55546a" }}>{v.hitNote}</div>
          </div>
        ) : null}
        
        {v.open ? (
          <div className="w" style={{ paddingTop: "12px", paddingBottom: "24px", display: "flex", flexWrap: "wrap", gap: "20px 56px", alignItems: "flex-end" }}>
            <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: "2px" }}><strong className="d" style={{ fontSize: "22px" }}>{v.cartTitle}</strong>
              {v.cart.map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px" }}><span style={{ flex: "1" }}>{c.name}</span><strong>{c.priceText}</strong>
                  <button type="button" onClick={c.toggle} aria-label={c.rm} style={{ minHeight: "44px", border: "0", background: "transparent", color: "#3535ff", fontSize: "16px", textDecoration: "underline", cursor: "pointer" }}>Bỏ ra</button>
                </div>
              ))}
              <span style={{ color: "#55546a" }}>{v.comboNote}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
              <div>
                <div style={{ color: "#55546a" }}>Tổng thanh toán</div><strong className="d" style={{ fontSize: "32px", fontWeight: "900" }}>{v.total}</strong>
              </div>
              <button type="button" className="pill" onClick={v.payCart} style={{ minHeight: "54px", background: "#d4ff32", color: "#101010" }}>Tiến hành thanh toán</button>
            </div>
          </div>
        ) : null}
        
      </header>
      <section aria-label="Banner sản phẩm" className="w" style={{ paddingTop: "20px" }}>
        <div className="hero" style={{ position: "relative", overflow: "hidden", background: "#ddd8ff", borderRadius: "36px", padding: "32px 28px 44px 48px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "36px 24px" }}>
          <svg className="sq" aria-hidden="true" width="430" height="470" viewBox="0 0 430 470" fill="none" stroke="#d4ff32" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: "-40px", top: "0" }}>
            <path d="M20 130 190 30 90 190 330 90 250 270 420 170 330 370 450 300" />
          </svg>
          <div className="htext" style={{ position: "relative", flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px" }}><span className="d" style={{ background: "#d4ff32", borderRadius: "24px", padding: "6px 20px", fontWeight: "900", fontSize: "19px", transform: "rotate(-3deg)" }}>{v.hero.tag}</span>
            <h1 className="d" style={{ margin: "0", fontWeight: "900", fontSize: "clamp(44px, 4.9vw, 70px)", lineHeight: "1.05", letterSpacing: "-0.055em" }}>{v.hero.l1}
              <br />{v.hero.l2}{" "}<span style={{ color: "#3535ff" }}>{v.hero.l3}</span>
            </h1>
            <p style={{ margin: "0", fontSize: "18px", maxWidth: "24em" }}>{v.hero.desc}</p>
            <div className="d" style={{ fontWeight: "900", fontSize: "48px", lineHeight: "1.1" }}>{v.hero.price}</div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 24px" }}>
              <button type="button" className="d" onClick={v.hero.buy} style={{ minHeight: "58px", padding: "0 34px", border: "0", borderRadius: "29px", background: "#3535ff", color: "#ffffff", fontWeight: "800", fontSize: "20px", cursor: "pointer" }}>{v.hero.btn}</button><a className="d" href={v.hero.href} style={{ padding: "10px 0 6px", color: "#101010", fontWeight: "800", fontSize: "18px", textDecoration: "none", borderBottom: "3px solid #101010" }}>Xem thử</a>
            </div>
            <div role="group" aria-label="Chọn banner" style={{ display: "flex", gap: "4px" }}>
              {v.slides.map((sl, i) => (
                <button key={i} type="button" onClick={sl.pick} aria-label={sl.label} aria-pressed={sl.on} style={{ width: "48px", height: "32px", border: "0", background: "transparent", padding: "0 4px", cursor: "pointer" }}>
                  <span style={{ display: "block", height: "7px", borderRadius: "4px", background: sl.bg }} />
                </button>
              ))}
              
            </div>
          </div>
          <div className="demo" style={{ position: "relative", flex: "1.7 1 min(780px, 100%)", minWidth: "0" }}>
            <div style={{ position: "relative", zIndex: "2", flex: "1 1 0", minWidth: "0" }}>
              <div style={{ margin: "0 4.5%", background: "#101010", borderRadius: "18px 18px 0 0", padding: "12px 11px 10px" }}>
                <div style={{ background: "#ffffff", borderRadius: "6px", padding: "12px", height: "306px", boxSizing: "border-box", overflow: "auto", fontSize: "11.5px", lineHeight: "1.35" }}>
                  <div className="scr" style={{ minWidth: "440px", display: "flex", flexDirection: "column", gap: "9px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ background: "#13804a", color: "#ffffff", borderRadius: "4px", padding: "3px 6px", fontWeight: "700", fontSize: "11px" }}>XLSX</span><strong className="d" style={{ fontSize: "16px" }}>{v.hero.file}</strong>
                    </div>
                    <div style={{ display: "flex", gap: "4px" }}>
                      {v.tabs.map((tab, i) => (
                        <button key={i} type="button" onClick={tab.pick} aria-pressed={tab.on} style={{ flex: "1 1 auto", minHeight: "28px", padding: "0 6px", border: "0", borderRadius: "14px", fontSize: "11.5px", fontWeight: "600", whiteSpace: "nowrap", cursor: "pointer", background: tab.bg, color: tab.fg }}>{tab.label}</button>
                      ))}
                      
                    </div>
                    {v.overview ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.1fr 0.9fr", gap: "6px" }}>
                          <div style={{ background: "#eeecff", borderRadius: "8px", padding: "7px 10px" }}>Tổng ngân sách
                            <br /><strong style={{ fontSize: "14px" }}>1.200.000.000đ</strong>
                          </div>
                          <div style={{ background: "#eeecff", borderRadius: "8px", padding: "7px 10px" }}>Đã sử dụng
                            <br /><strong style={{ fontSize: "14px" }}>756.000.000đ</strong>
                          </div>
                          <div style={{ background: "#d4ff32", borderRadius: "8px", padding: "7px 10px" }}>Tỷ lệ sử dụng
                            <br /><strong style={{ fontSize: "14px" }}>63%</strong>
                          </div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 132px", gap: "8px" }}>
                          <div style={{ border: "1px solid #e6e4f5", borderRadius: "8px", padding: "8px" }}><strong>Chi tiêu theo tháng</strong>
                            <svg role="img" aria-label="Kế hoạch chi 12 tháng và số đã chi đến tháng 8" viewBox="0 0 300 106" style={{ display: "block", width: "100%", height: "auto" }}>
                              {v.months.map((m, i) => (
                                <g key={i}>
                                  <rect x={m.x} y={m.y} width="15" height={m.h} rx="2" fill="#bdb6fb" />
                                  <text x={m.tx} y="103" fontSize="10" textAnchor="middle" fill="#101010">{m.label}</text>
                                </g>
                              ))}
                              
                              <polyline points={v.line} fill="none" stroke="#3535ff" strokeWidth="2.5" strokeLinejoin="round" />
                            </svg>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
                            <svg role="img" aria-label="Cơ cấu ngân sách theo kênh" width="66" height="66" viewBox="0 0 42 42" fill="none" strokeWidth="8">
                              <circle cx="21" cy="21" r="15.915" stroke="#3535ff" strokeDasharray="42 58" strokeDashoffset="25" />
                              <circle cx="21" cy="21" r="15.915" stroke="#d4ff32" strokeDasharray="25 75" strokeDashoffset="83" />
                              <circle cx="21" cy="21" r="15.915" stroke="#a79ef8" strokeDasharray="18 82" strokeDashoffset="58" />
                              <circle cx="21" cy="21" r="15.915" stroke="#101010" strokeDasharray="10 90" strokeDashoffset="40" />
                              <circle cx="21" cy="21" r="15.915" stroke="#ff9fcf" strokeDasharray="5 95" strokeDashoffset="30" />
                            </svg>
                            <div style={{ width: "100%", fontSize: "11px", lineHeight: "1.32" }}>
                              {v.mix.map((k, i) => (
                                <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                  <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: k.color }} /><span style={{ flex: "1" }}>{k.name}</span><strong>{k.pct}</strong>
                                </div>
                              ))}
                              
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}
                    
                    {v.detail ? (
                      <table className="t" style={{ width: "100%", fontVariantNumeric: "tabular-nums", fontSize: "12.5px" }}>
                        <thead>
                          <tr>
                            {v.head.map((h, i) => (
                              <th key={i} scope="col" style={{ background: "#d4ff32", textAlign: "left" }}>{h}</th>
                            ))}
                            
                          </tr>
                        </thead>
                        <tbody>
                          {v.rows.map((r, i) => (
                            <tr key={i}>
                              <th scope="row" style={{ textAlign: "left", fontWeight: "600" }}>{r.a}</th>
                              <td>{r.b}</td>
                              <td>{r.c}</td>
                              <td style={{ fontWeight: "700" }}>{r.d}</td>
                            </tr>
                          ))}
                          
                        </tbody>
                      </table>
                    ) : null}
                    
                  </div>
                </div>
              </div>
              <div style={{ height: "22px", background: "#c9cad3", borderTop: "2px solid #f4f4f8", boxSizing: "border-box", borderRadius: "3px 3px 16px 16px" }} />
            </div>
            <div className="face" style={{ position: "relative", zIndex: "1" }}>
              <img src="./banner-my.webp" alt="Cô gái tóc dài mặc blazer kem đang chống cằm mỉm cười, kèm chữ ký Bảo My" style={{ display: "block", width: "340px", height: "419px" }} />
            </div>
          </div>
        </div>
      </section>
      <section id="nganh" aria-label="Chọn ngành" className="w" style={{ paddingTop: "24px" }}>
        <div className="scroll" style={{ display: "flex", flexWrap: "wrap", gap: "10px", padding: "3px" }}>
          {v.chips.map((chip, i) => (
            <button key={i} type="button" className="pill" onClick={chip.pick} aria-pressed={chip.on} style={{ padding: "0 18px", background: chip.bg, color: chip.fg }}>{chip.label}</button>
          ))}
          
        </div>
      </section>
      <section id="kho" className="w" style={{ paddingTop: "48px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "14px 32px", marginBottom: "24px" }}>
          <h2 className="h2">{v.listTitle}</h2>
          <div className="scroll" role="group" aria-label="Lọc template" style={{ display: "flex", flexWrap: "wrap", gap: "4px 20px", maxWidth: "100%" }}>
            {v.shelf.map((f, i) => (
              <button key={i} type="button" onClick={f.pick} aria-pressed={f.on} style={{ minHeight: "44px", padding: "0", border: "0", borderBottom: `3px solid ${f.line}`, background: "transparent", color: f.fg, fontSize: "16px", fontWeight: "600", whiteSpace: "nowrap", cursor: "pointer" }}>{f.label}</button>
            ))}
            
          </div>
        </div>
        <div className="grid">
          {v.products.map((p, i) => (
            <article key={i} style={{ border: "1px solid #e2e0ee", borderRadius: "22px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div className="pt" style={{ position: "relative", background: p.bg, padding: "26px 20px 12px" }}>
                <div style={{ margin: "0 5%", background: "#101010", borderRadius: "10px 10px 0 0", padding: "6px 6px 5px" }}>
                  <div style={{ background: "#ffffff", height: "158px", borderRadius: "4px", overflow: "hidden", fontSize: "11.5px", lineHeight: "1.35" }}>
                    <div style={{ background: "#3535ff", color: "#ffffff", padding: "5px 10px", fontWeight: "700", whiteSpace: "nowrap" }}>{p.name}</div>
                    <div style={{ padding: "9px 10px" }}>
                      {p.bars ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                          {p.bars.map((b, i) => (
                            <div key={i}>
                              <div style={{ display: "flex", justifyContent: "space-between", gap: "6px" }}><span>{b.l}</span><strong>{b.v}</strong>
                              </div>
                              <div style={{ height: "8px", background: "#eeecff" }}>
                                <div style={{ height: "8px", width: b.w, background: b.c }} />
                              </div>
                            </div>
                          ))}
                          
                        </div>
                      ) : null}
                      
                      {p.cols ? (
                        <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", height: "112px" }}>
                          {p.cols.map((c, i) => (
                            <div key={i} style={{ flex: "1", height: c.h, background: c.c, borderRadius: "3px 3px 0 0" }} />
                          ))}
                          
                        </div>
                      ) : null}
                      
                      {p.table ? (
                        <div style={{ display: "flex", flexDirection: "column" }}>
                          {p.table.map((r, i) => (
                            <div key={i} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 0.8fr", gap: "6px", padding: "5px 6px", background: r.bg, fontWeight: r.wt }}><span>{r.a}</span><span>{r.b}</span><span>{r.c}</span>
                            </div>
                          ))}
                          
                        </div>
                      ) : null}
                      
                      {p.gantt ? (
                        <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                          {p.gantt.map((g, i) => (
                            <div key={i} style={{ display: "grid", gridTemplateColumns: "72px 1fr", alignItems: "center", gap: "6px" }}><span>{g.l}</span>
                              <div style={{ height: "17px", marginLeft: g.x, width: g.w, borderRadius: "9px", background: g.c }} />
                            </div>
                          ))}
                          
                        </div>
                      ) : null}
                      
                      {p.cal ? (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "3px" }}>
                          {p.cal.map((q, i) => (
                            <div key={i} style={{ height: "25px", background: q.c }} />
                          ))}
                          
                        </div>
                      ) : null}
                      
                    </div>
                  </div>
                </div>
                <div style={{ height: "9px", background: "#c9cad3", borderRadius: "2px 2px 8px 8px" }} />
                <button type="button" onClick={p.like} aria-label={p.likeLabel} aria-pressed={p.liked} style={{ position: "absolute", right: "8px", top: "8px", width: "44px", height: "44px", border: "0", borderRadius: "22px", background: "#ffffff", color: "#3535ff", display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill={p.heart} stroke="currentColor" strokeWidth="2.3">
                    <path d="M12 20S3.500 14.500 3.500 8.700A4.700 4.700 0 0 1 12 6a4.700 4.700 0 0 1 8.500 2.700C20.500 14.500 12 20 12 20z" />
                  </svg>
                </button>
              </div>
              <div className="pc" style={{ padding: "16px 18px 18px", display: "flex", flexDirection: "column", gap: "4px", flex: "1" }}>
                <h3 style={{ margin: "0", fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: "700", fontSize: "19px", lineHeight: "1.3", letterSpacing: "-0.03em" }}><a className="lk" href={p.href}>{p.name}</a>
                </h3>
                <p style={{ margin: "0 0 10px", fontSize: "15px", color: "#45445a", flex: "1" }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px" }}><span className="d" style={{ color: "#3535ff", fontWeight: "900", fontSize: "23px" }}>{p.priceText}</span><span className="buys" style={{ display: "flex", gap: "6px" }}>
                    <button type="button" onClick={p.toggle} aria-label={p.aria} aria-pressed={p.inCart} style={{ width: "44px", height: "44px", flex: "none", border: "2px solid #3535ff", borderRadius: "22px", background: p.btnBg, color: p.btnFg, display: "grid", placeItems: "center", cursor: "pointer" }}>
                      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 8h16v13H4zM8 11V7a4 4 0 0 1 8 0v4" />
                      </svg>
                    </button>
                    <button type="button" className="pill buy" onClick={p.buy} aria-label={p.buyAria} style={{ minHeight: "44px", padding: "0 16px", borderColor: "#3535ff", fontSize: "15px", background: "#3535ff", color: "#ffffff" }}>{p.btn}</button></span>
                </div>
              </div>
            </article>
          ))}
          
        </div>
        {v.emptyShelf ? (
          <p style={{ margin: "0", background: "#f5f6fa", borderRadius: "20px", padding: "32px" }}>{v.emptyText}</p>
        ) : null}
        
        {v.canExpand ? (
          <div style={{ textAlign: "center", paddingTop: "28px" }}>
            <button type="button" className="pill" onClick={v.expand} style={{ background: "#ffffff", color: "#101010" }}>{v.expandLabel}</button>
          </div>
        ) : null}
        
      </section>
      <section id="lich" style={{ marginTop: "64px", background: "#f5f6fa" }}>
        <div className="w" style={{ paddingTop: "52px", paddingBottom: "52px" }}>
          <h2 className="h2" style={{ marginBottom: "8px" }}>Calendar For Marketing</h2>
          <p style={{ margin: "0 0 28px", fontSize: "17px" }}>Chọn một ngày để xem còn bao lâu và nên bắt đầu chuẩn bị từ khi nào.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
            <div style={{ flex: "1.85 1 560px", minWidth: "0", background: "#ffffff", borderRadius: "24px", padding: "clamp(12px, 2vw, 24px)", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}><strong className="d" style={{ fontSize: "26px", fontWeight: "800", flex: "1" }}>{v.monthName}</strong>
                <button type="button" onClick={v.prevMonth} aria-label="Tháng trước" className="pill" style={{ minWidth: "46px", padding: "0", background: "#ffffff", color: "#101010" }}>{"<"}</button>
                <button type="button" onClick={v.nextMonth} aria-label="Tháng sau" className="pill" style={{ minWidth: "46px", padding: "0", background: "#ffffff", color: "#101010" }}>{">"}</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "4px" }}>
                {v.weekdays.map((w, i) => (
                  <div key={i} style={{ textAlign: "center", fontWeight: "600", fontSize: "15px", padding: "6px 0" }}>{w}</div>
                ))}
                
                {v.days.map((d, i) => (
                  <button key={i} className="day" type="button" onClick={d.pick} aria-label={d.aria} aria-pressed={d.on} style={{ visibility: d.vis, minHeight: "96px", padding: "7px 8px", border: `2px solid ${d.line}`, borderRadius: "12px", background: d.bg, color: "#101010", textAlign: "left", display: "flex", flexDirection: "column", cursor: "pointer", overflow: "hidden" }}><span style={{ display: "flex", justifyContent: "space-between", width: "100%" }}><strong className="dn" style={{ fontSize: "17px", color: d.fg }}>{d.n}</strong><span className="lun" style={{ fontSize: "13px", color: "#5b3fc4" }}>{d.lunar}</span></span><span className="ev" style={{ fontSize: "12px", lineHeight: "1.25", fontWeight: "600", marginTop: "auto" }}>{d.ev}</span>
                  </button>
                ))}
                
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px", marginTop: "16px", fontSize: "14px" }}><span>
                  <span style={{ display: "inline-block", width: "12px", height: "12px", borderRadius: "3px", background: "#ff9fcf" }} />{" Nghỉ lễ chính thức"}</span><span>
                  <span style={{ display: "inline-block", width: "12px", height: "12px", borderRadius: "3px", background: "#ffd6ea" }} />{" Ngày kỷ niệm"}</span><span>
                  <span style={{ display: "inline-block", width: "12px", height: "12px", borderRadius: "3px", background: "#ffe45c" }} />{" Mega Sale"}</span><span>
                  <span style={{ display: "inline-block", width: "12px", height: "12px", borderRadius: "3px", background: "#a8efcd" }} />{" Sự kiện ngành"}</span><span style={{ color: "#5b3fc4" }}>Số tím: ngày âm</span>
              </div>
            </div>
            <div aria-live="polite" style={{ flex: "1 1 340px", minWidth: "0", boxSizing: "border-box", background: "#ddd8ff", borderRadius: "24px", padding: "28px" }}>
              <div style={{ fontWeight: "600" }}>{v.sel.date}</div>
              <h3 className="d" style={{ margin: "4px 0 6px", fontWeight: "900", fontSize: "32px", lineHeight: "1.15" }}>{v.sel.title}</h3>
              <div style={{ fontSize: "17px" }}>{v.sel.count}</div>
              <div style={{ margin: "18px 0", background: "#d4ff32", borderRadius: "16px", padding: "14px 18px" }}><strong>{v.sel.ideaHead}</strong>
                <br />{v.sel.idea}
              </div><strong>Lịch chuẩn bị ngược</strong>
              {v.plan.map((q, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "56px 1fr auto", gap: "10px", padding: "8px 0", borderBottom: "1px solid #b3abee", fontSize: "15px" }}><strong>{q.d}</strong><span>{q.job}</span><span style={{ fontWeight: "600", color: q.c }}>{q.date}</span>
                </div>
              ))}
              
              <p style={{ margin: "10px 0 0", fontSize: "14px" }}>Mốc màu đỏ đã qua, cần làm gộp ngay.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="combo" aria-label="Combo" style={{ marginTop: "0", background: "#3535ff", color: "#ffffff" }}>
        <div className="w" style={{ paddingTop: "48px", paddingBottom: "48px", display: "flex", flexWrap: "wrap", gap: "40px 72px", alignItems: "center" }}>
          <div style={{ flex: "1 1 440px", minWidth: "0" }}>
            <h2 className="d" style={{ margin: "0", fontWeight: "900", fontSize: "clamp(42px, 5vw, 68px)", lineHeight: "1.04" }}>Work smarter
              <br />with My.
            </h2>
            <p style={{ fontSize: "18px", margin: "18px 0 8px", maxWidth: "30em" }}>Combo Marketer gồm Digital Ads Dashboard, Content Calendar và KOC/KOL Tracker.</p>
            <div className="d" style={{ fontWeight: "900", fontSize: "44px", color: "#d4ff32" }}>{"249.000đ "}<s style={{ fontSize: "20px", fontWeight: "700", color: "#ffffff" }}>307.000đ</s>
            </div>
            <button type="button" className="d" onClick={v.buyCombo} style={{ marginTop: "16px", minHeight: "58px", padding: "0 32px", border: "0", borderRadius: "29px", background: "#d4ff32", color: "#101010", fontWeight: "800", fontSize: "19px", cursor: "pointer" }}>{v.comboBtn}</button>
          </div>
          <div style={{ flex: "1 1 460px", minWidth: "0" }}>
            {v.kits.map((k, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "10px 0", borderBottom: "1px solid #8a8aff", fontSize: "17px" }}><span>{k.name}</span><strong style={{ whiteSpace: "nowrap" }}>{k.price}</strong>
              </div>
            ))}
            
            <p style={{ margin: "18px 0 0" }}>Hoặc tự chọn file: mua 2 giảm 5%, mua 3 giảm 10%, mua 5 giảm 15%.</p>
          </div>
        </div>
      </section>
      <section id="tu-van" className="w sec" style={{ paddingTop: "64px" }}>
        <div style={{ background: "#ffd6ea", borderRadius: "32px", padding: "clamp(24px, 4vw, 52px)", display: "flex", flexWrap: "wrap", gap: "32px 64px" }}>
          <div style={{ flex: "1 1 320px", minWidth: "0" }}>
            <h2 className="h2">Bạn đang cần giải quyết vấn đề gì?</h2>
            <p style={{ fontSize: "17px" }}>Trả lời 5 câu, My gợi ý file hợp với công việc và ngân sách của bạn.</p>
          </div>
          <div aria-live="polite" style={{ flex: "1.6 1 520px", minWidth: "0", minHeight: "170px" }}>
            {v.asking ? (
              <div>
                <div style={{ fontWeight: "600" }}>{"Câu "}{v.stepNo}{" trên 5"}</div>
                <h3 className="d" style={{ margin: "6px 0 20px", fontWeight: "800", fontSize: "26px", lineHeight: "1.25" }}>{v.question}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {v.options.map((o, i) => (
                    <button key={i} type="button" className="pill" onClick={o.pick} style={{ background: "#ffffff", color: "#101010", whiteSpace: "normal", textAlign: "left" }}>{o.label}</button>
                  ))}
                  
                </div>
              </div>
            ) : null}
            
            {v.answered ? (
              <div>
                <h3 className="d" style={{ margin: "0 0 12px", fontWeight: "800", fontSize: "26px" }}>My gợi ý cho bạn</h3>
                {v.picks.map((k, i) => (
                  <div key={i} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "6px 16px", padding: "10px 0", borderBottom: "1.5px solid #101010" }}><span style={{ flex: "1 1 240px" }}><strong>{k.name}</strong>
                      <br />{k.desc}</span><strong>{k.priceText}</strong>
                    <button type="button" className="pill" onClick={k.buy} aria-label={k.buyAria} style={{ minHeight: "44px", padding: "0 18px", background: "#3535ff", color: "#ffffff", borderColor: "#3535ff" }}>{k.btn}</button>
                  </div>
                ))}
                
                <p>{v.finderNote}</p>
                <button type="button" onClick={v.restart} style={{ minHeight: "44px", padding: "0", border: "0", background: "transparent", color: "#101010", fontWeight: "700", fontSize: "16px", textDecoration: "underline", cursor: "pointer" }}>Làm lại</button>
              </div>
            ) : null}
            
          </div>
        </div>
      </section>
      <section id="hop-tac" className="w sec" style={{ paddingTop: "64px" }}>
        <div style={{ background: "#101010", color: "#ffffff", borderRadius: "32px", padding: "clamp(24px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "36px 64px" }}>
          <div style={{ flex: "1.2 1 460px", minWidth: "0" }}>
            <div style={{ fontWeight: "600", color: "#d4ff32" }}>Đang nhận một số dự án phù hợp</div>
            <h2 className="d" style={{ margin: "10px 0 14px", fontWeight: "900", fontSize: "clamp(38px, 4.4vw, 62px)", lineHeight: "1.05" }}>Let's make your next campaign happen.</h2>
            <p style={{ margin: "0 0 24px", fontSize: "18px", maxWidth: "34em" }}>My đồng hành cùng doanh nghiệp từ nghiên cứu thị trường, lập kế hoạch đến triển khai và đo lường.</p>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 26px" }}>
              <button type="button" className="d" onClick={v.openBrief} style={{ minHeight: "58px", padding: "0 32px", border: "0", borderRadius: "29px", background: "#d4ff32", color: "#101010", fontWeight: "800", fontSize: "19px", cursor: "pointer" }}>Gửi brief cho My</button><a href="https://mybaotrn307-sudo.github.io/BaoMy-CV/#home" style={{ color: "#ffffff", fontWeight: "700", padding: "10px 0" }}>Xem portfolio</a>
            </div>
          </div>
          <div style={{ flex: "1 1 340px", minWidth: "0" }}><strong style={{ display: "block", marginBottom: "14px" }}>My có thể giúp bạn</strong>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {v.jobs.map((j, i) => (
                <span key={i} style={{ border: "1.5px solid #8d8da0", borderRadius: "20px", padding: "7px 16px", fontWeight: "500" }}>{j}</span>
              ))}
              
            </div>
          </div>
        </div>
      </section>
      <section id="xu-huong" className="w sec" style={{ paddingTop: "64px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "12px 32px", marginBottom: "24px" }}>
          <h2 className="h2">Hôm nay Marketing có gì mới?</h2><a href="#soon" style={{ fontWeight: "700", padding: "10px 0" }}>Xem tất cả bài viết</a>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 48px" }}><a className="lk" href="#soon" style={{ flex: "1.2 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <div aria-hidden="true" style={{ height: "220px", borderRadius: "24px", background: "#c8ebff", overflow: "hidden", display: "grid", placeItems: "center" }}>
              <svg width="100%" height="220" viewBox="0 0 600 270" preserveAspectRatio="xMidYMid slice">
                <rect x="70" y="60" width="210" height="150" rx="22" fill="#ffffff" />
                <path d="M110 210v36l40-36z" fill="#ffffff" />
                <path d="M105 100h140M105 134h110M105 168h70" stroke="#3535ff" strokeWidth="13" strokeLinecap="round" />
                <rect x="320" y="36" width="210" height="130" rx="22" fill="#3535ff" />
                <path d="M490 166v36l-40-36z" fill="#3535ff" />
                <path d="m358 126 42-36 34 22 58-46" stroke="#d4ff32" strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div style={{ fontWeight: "600", color: "#3535ff" }}>{"Consumer Trends, "}{v.industryName}</div>
            <div className="d" style={{ fontWeight: "800", fontSize: "30px", lineHeight: "1.2" }}>Tết và Valentine 2027 chỉ cách nhau 8 ngày: gộp hay tách chiến dịch?</div>
            <div style={{ fontSize: "17px", color: "#45445a" }}>Mùng 1 Tết rơi vào 6/2, Valentine vào 14/2. Ngân sách, kho hàng và lịch KOC của hai dịp sẽ chồng lên nhau.</div></a>
          <div style={{ flex: "1 1 400px", minWidth: "0" }}>
            {v.news.map((n, i) => (
              <a key={i} className="lk" href="#soon" style={{ display: "block", padding: "16px 0", borderBottom: "1px solid #dcdae8" }}><span style={{ fontSize: "15px", fontWeight: "600", color: "#3535ff" }}>{n.cat}</span><span className="d" style={{ display: "block", fontWeight: "700", fontSize: "20px", lineHeight: "1.32", margin: "3px 0 5px", letterSpacing: "-0.03em" }}>{n.title}</span><span style={{ fontSize: "15px", color: "#45445a" }}>{n.by}</span></a>
            ))}
            
          </div>
        </div>
      </section>
      <section id="bao-cao" className="w sec" style={{ paddingTop: "64px" }}>
        <h2 className="h2" style={{ marginBottom: "28px" }}>Đọc thị trường cùng My</h2>
        <div className="hs" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: "28px 24px" }}>
          {v.reports.map((r, i) => (
            <a key={i} className="lk" href="#soon" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ aspectRatio: "1", background: r.bg, color: r.fg, borderRadius: "6px 20px 20px 6px", padding: "24px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><span className="d" style={{ fontWeight: "900", fontSize: "clamp(23px, 2.2vw, 31px)", lineHeight: "1.08" }}>{r.name}</span>
                <svg aria-hidden="true" viewBox="0 0 200 90" fill="none" stroke={r.ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
                  <path d={r.path} />
                </svg>
              </div><span style={{ color: "#45445a" }}>{r.desc}</span></a>
          ))}
          
        </div>
      </section>
      <section id="phap-ly" className="w sec" style={{ paddingTop: "64px" }}>
        <div style={{ background: "#fff4b8", borderRadius: "32px", padding: "clamp(24px, 4vw, 52px)", display: "flex", flexWrap: "wrap", gap: "36px 64px" }}>
          <div style={{ flex: "1 1 380px", minWidth: "0" }}>
            <h2 className="h2">Kiểm tra luật trước khi chạy</h2>
            <p style={{ fontSize: "17px" }}>Chọn chủ đề để xem văn bản, giải thích dễ hiểu và checklist.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {v.laws.map((l, i) => (
                <a key={i} className="lk" href="#soon" style={{ background: "#ffffff", borderRadius: "22px", padding: "10px 18px", fontWeight: "600" }}>{l}</a>
              ))}
              
            </div>
          </div>
          <article style={{ flex: "1 1 440px", minWidth: "0", boxSizing: "border-box", background: "#ffffff", borderRadius: "22px", padding: "28px" }}>
            <h3 className="d" style={{ margin: "0 0 14px", fontWeight: "800", fontSize: "25px", lineHeight: "1.25" }}>Luật Thương mại điện tử 2025</h3>
            <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 20px" }}>
              <dt style={{ color: "#55546a" }}>Số hiệu</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>122/2025/QH15</dd>
              <dt style={{ color: "#55546a" }}>Ban hành</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>10/12/2025</dd>
              <dt style={{ color: "#55546a" }}>Hiệu lực</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>Từ 01/07/2026</dd>
              <dt style={{ color: "#55546a" }}>Sửa đổi</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>Luật 43/2026/QH16, ngày 20/11/2026</dd>
              <dt style={{ color: "#55546a" }}>Liên quan</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>E-commerce, Retail, livestream bán hàng</dd>
              <dt style={{ color: "#55546a" }}>Kiểm duyệt</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>{v.reviewer}</dd>
            </dl>
          </article>
        </div>
      </section>
      <section id="cong-cu" className="w sec" style={{ paddingTop: "64px" }}>
        <h2 className="h2" style={{ marginBottom: "24px" }}>Tính nhanh, khỏi mở Excel</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 56px" }}>
          <div style={{ flex: "1.3 1 480px", minWidth: "0" }}>
            <div role="group" aria-label="Chọn công cụ" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
              {v.calcs.map((c, i) => (
                <button key={i} type="button" className="pill" onClick={c.pick} aria-pressed={c.on} style={{ background: c.bg, color: c.fg }}>{c.name}</button>
              ))}
              
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <label style={{ flex: "1 1 210px", fontWeight: "600" }}>{v.calc.a}
                <input type="text" inputMode="numeric" value={v.va} onChange={v.setA} style={{ display: "block", marginTop: "6px", width: "100%", height: "54px", boxSizing: "border-box", padding: "0 18px", border: "2px solid #101010", borderRadius: "16px", fontSize: "18px" }} />
              </label>
              <label style={{ flex: "1 1 210px", fontWeight: "600" }}>{v.calc.b}
                <input type="text" inputMode="numeric" value={v.vb} onChange={v.setB} style={{ display: "block", marginTop: "6px", width: "100%", height: "54px", boxSizing: "border-box", padding: "0 18px", border: "2px solid #101010", borderRadius: "16px", fontSize: "18px" }} />
              </label>
            </div>
          </div>
          <div aria-live="polite" style={{ flex: "1 1 340px", minWidth: "0", boxSizing: "border-box", background: "#c8f8e3", borderRadius: "24px", padding: "28px" }}>
            <div style={{ fontWeight: "600" }}>{v.calc.full}</div>
            <div className="d" style={{ fontWeight: "900", fontSize: "60px", lineHeight: "1.15" }}>{v.result}</div>
            <p style={{ margin: "6px 0" }}>{v.calc.note}</p>
            <div style={{ fontWeight: "600" }}>{v.calc.f}</div>
          </div>
        </div>
      </section>
      <section aria-label="Thư viện chiến dịch" className="w sec" style={{ paddingTop: "64px" }}>
        <h2 className="h2" style={{ marginBottom: "24px" }}>Bí idea thì mở thư viện chiến dịch</h2>
        <div className="hs" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "14px" }}><a className="lk d tile" href="#soon" style={{ background: "#ff5a4f", borderRadius: "24px", minHeight: "150px", padding: "22px", boxSizing: "border-box", fontWeight: "900", fontSize: "34px", lineHeight: "1.05", color: "#101010" }}>Tết</a><a className="lk d tile" href="#soon" style={{ background: "#ffd6ea", borderRadius: "24px", minHeight: "150px", padding: "22px", boxSizing: "border-box", fontWeight: "900", fontSize: "34px", lineHeight: "1.05" }}>Valentine và 8/3</a><a className="lk d tile" href="#soon" style={{ background: "#d4ff32", borderRadius: "24px", minHeight: "150px", padding: "22px", boxSizing: "border-box", fontWeight: "900", fontSize: "34px", lineHeight: "1.05" }}>Product Launch</a><a className="lk d tile" href="#soon" style={{ background: "#c8ebff", borderRadius: "24px", minHeight: "150px", padding: "22px", boxSizing: "border-box", fontWeight: "900", fontSize: "34px", lineHeight: "1.05" }}>Rebranding</a><a className="lk d tile" href="#soon" style={{ background: "#101010", borderRadius: "24px", minHeight: "150px", padding: "22px", boxSizing: "border-box", fontWeight: "900", fontSize: "34px", lineHeight: "1.05", color: "#ffffff" }}>Mega Sale</a>
        </div>
      </section>
      <section aria-label="Chuyện nghề" className="w sec" style={{ paddingTop: "64px" }}>
        <h2 className="h2" style={{ marginBottom: "20px" }}>Chuyện nghề của My</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "32px 40px" }}>
          {v.journal.map((j, i) => (
            <div key={i}>
              <div style={{ height: "10px", borderRadius: "5px", background: j.c, marginBottom: "14px" }} /><strong style={{ fontSize: "17px" }}>{j.name}</strong>
              {j.posts.map((t, i) => (
                <a key={i} className="lk d" href="#soon" style={{ display: "block", padding: "14px 0", borderBottom: "1px solid #dcdae8", fontWeight: "700", fontSize: "19px", lineHeight: "1.35", letterSpacing: "-0.03em" }}>{t}</a>
              ))}
              
            </div>
          ))}
          
        </div>
      </section>
      <section id="ve-my" className="w sec" style={{ paddingTop: "64px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 44px" }}>
          <img src="./my-portrait.jpg" alt="Bảo My mặc áo trắng, đứng dưới hàng cây trong công viên" style={{ flex: "0 1 300px", width: "300px", height: "380px", objectFit: "cover", borderRadius: "32px" }} />
          <div style={{ flex: "1.1 1 400px", minWidth: "0" }}>
            <h2 className="d" style={{ margin: "0 0 12px", fontWeight: "900", fontSize: "clamp(44px, 4.8vw, 68px)", lineHeight: "1.04" }}>Hi, I'm My.</h2>
            <p style={{ margin: "0 0 20px", fontSize: "18px", maxWidth: "32em" }}>Mình là Trần Gia Bảo My, Marketing Executive tại TP. Hồ Chí Minh. Mình thích biến ý tưởng thành chiến dịch, biến dữ liệu thành quyết định và biến những kết nối thành cơ hội phát triển.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "14px 24px", maxWidth: "420px" }}>
              <div><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "32px", lineHeight: "1.1" }}>3+ năm</strong><span style={{ fontSize: "14px", color: "#45445a" }}>làm Marketing</span>
              </div>
              <div><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "32px", lineHeight: "1.1" }}>3,9/4,0</strong><span style={{ fontSize: "14px", color: "#45445a" }}>GPA Thạc sĩ Marketing, UEH</span>
              </div>
              <div><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "32px", lineHeight: "1.1" }}>10</strong><span style={{ fontSize: "14px", color: "#45445a" }}>case study</span>
              </div>
              <div><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "32px", lineHeight: "1.1" }}>4</strong><span style={{ fontSize: "14px", color: "#45445a" }}>thương hiệu</span>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 24px", marginTop: "14px", fontWeight: "700" }}><a href="https://mybaotrn307-sudo.github.io/BaoMy-CV/" style={{ padding: "10px 0" }}>Xem portfolio</a><a href="https://mybaotrn307-sudo.github.io/BaoMy-CV/assets/CV_Bao_My.pdf" style={{ padding: "10px 0" }}>Tải CV</a><a href="https://www.linkedin.com/in/b%E1%BA%A3o-my-tr%E1%BA%A7n-gia-6182443b3/" style={{ padding: "10px 0" }}>LinkedIn</a>
            </div>
          </div>
          <div style={{ flex: "1 1 380px", minWidth: "0" }}>
            <h3 className="d" style={{ margin: "0 0 4px", fontWeight: "800", fontSize: "22px" }}>Hành trình của My</h3>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #dcdae8" }}>
              <div style={{ flex: "1", minWidth: "0" }}><strong style={{ fontSize: "17px" }}>The Lovely Cup O’ Coffee</strong>
                <div style={{ fontSize: "15px", color: "#45445a" }}>01/2026 – nay. IMC, sự kiện, đối tác</div>
              </div>
              <div style={{ flex: "0 0 116px", textAlign: "right" }}><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "24px", lineHeight: "1.15", color: "#3535ff" }}>1.130</strong><span style={{ fontSize: "14px", color: "#45445a" }}>lượt nhắn tin</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #dcdae8" }}>
              <div style={{ flex: "1", minWidth: "0" }}><strong style={{ fontSize: "17px" }}>Ren Bridal</strong>
                <div style={{ fontSize: "15px", color: "#45445a" }}>01/2025 – 04/2026. Freelance social, KOC, video</div>
              </div>
              <div style={{ flex: "0 0 116px", textAlign: "right" }}><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "24px", lineHeight: "1.15", color: "#3535ff" }}>1.300+</strong><span style={{ fontSize: "14px", color: "#45445a" }}>lead đạt chuẩn</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #dcdae8" }}>
              <div style={{ flex: "1", minWidth: "0" }}><strong style={{ fontSize: "17px" }}>GOBRANDING</strong>
                <div style={{ fontSize: "15px", color: "#45445a" }}>07/2024 – 06/2025. TikTok, SEO, quảng cáo</div>
              </div>
              <div style={{ flex: "0 0 116px", textAlign: "right" }}><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "24px", lineHeight: "1.15", color: "#3535ff" }}>1 triệu</strong><span style={{ fontSize: "14px", color: "#45445a" }}>lượt xem TikTok</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #dcdae8" }}>
              <div style={{ flex: "1", minWidth: "0" }}><strong style={{ fontSize: "17px" }}>Huỳnh Gia Agri</strong>
                <div style={{ fontSize: "15px", color: "#45445a" }}>02/2023 – 07/2024. SEO, quảng cáo, nội dung</div>
              </div>
              <div style={{ flex: "0 0 116px", textAlign: "right" }}><strong className="d" style={{ display: "block", fontWeight: "900", fontSize: "24px", lineHeight: "1.15", color: "#3535ff" }}>+130%</strong><span style={{ fontSize: "14px", color: "#45445a" }}>doanh thu online</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="mien-phi" aria-label="Tài nguyên miễn phí" className="w sec" style={{ paddingTop: "64px", paddingBottom: "64px" }}>
        <div style={{ background: "#d4ff32", borderRadius: "32px", padding: "clamp(24px, 4vw, 48px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px 48px" }}>
          <div style={{ flex: "1 1 460px", minWidth: "0" }}>
            <h2 className="h2">Đang tìm việc Marketing? Lấy file này trước.</h2>
            <p style={{ margin: "10px 0 0", fontSize: "17px" }}>Marketing Job Tracker giúp bạn theo dõi nơi đã nộp, vòng phỏng vấn và ngày cần hỏi lại. Miễn phí.</p>
          </div>
          <button type="button" className="d" onClick={v.getFree} style={{ minHeight: "58px", padding: "0 32px", border: "0", borderRadius: "29px", background: "#101010", color: "#ffffff", fontWeight: "800", fontSize: "18px", cursor: "pointer" }}>{v.freeBtn}</button>
        </div>
      </section>
      <footer style={{ background: "#3535ff", color: "#ffffff" }}>
        <div className="w foot" style={{ paddingTop: "44px", paddingBottom: "20px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "28px 72px", paddingBottom: "30px" }}>
            <div style={{ flex: "1 1 480px", minWidth: "0" }}>
              <h2 className="d" style={{ margin: "0 0 12px", fontWeight: "900", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.08" }}>A little marketing in your inbox.</h2>
              <p style={{ margin: "0", fontSize: "17px", maxWidth: "34em" }}>Mỗi tuần, My gửi bạn xu hướng đáng chú ý, báo cáo thị trường, chuyện nghề và tài nguyên hữu ích.</p>
            </div>
            <form onSubmit={v.subscribe} style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "12px" }}>
              <label style={{ flex: "1 1 220px", fontWeight: "600" }}>Email của bạn
                <input type="email" name="email" required={true} autoComplete="email" placeholder="ban@congty.vn" style={{ display: "block", marginTop: "6px", height: "56px", width: "100%", boxSizing: "border-box", padding: "0 22px", border: "0", borderRadius: "28px", background: "#ffffff", color: "#101010", fontSize: "16px" }} />
              </label>
              <button type="submit" className="d" style={{ height: "56px", padding: "0 28px", border: "0", borderRadius: "28px", background: "#d4ff32", color: "#101010", fontWeight: "800", fontSize: "17px", cursor: "pointer" }}>Đăng ký ngay</button>
            </form>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "28px", borderTop: "1px solid #8a8aff", paddingTop: "36px" }}>
            {v.foot.map((f, i) => (
              <div key={i}><strong style={{ color: "#d4ff32" }}>{f.name}</strong>
                {f.links.map((l, i) => (
                  <a key={i} href={l.href} style={{ display: "block", padding: "5px 0", color: "#ffffff", textDecoration: "none" }}>{l.name}</a>
                ))}
                
              </div>
            ))}
            
          </div>
          <div style={{ borderTop: "1px solid #8a8aff", marginTop: "32px", paddingTop: "20px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 32px" }}><strong className="d">My Marketing Lab.</strong><em>Where data meets creativity, opportunities unfold.</em><span>{v.owner}</span>
          </div>
        </div>
      </footer>
      <Checkout open={v.buying} items={v.buyItems} off={v.buyOff} onClose={v.closeBuy} />
      <Brief open={v.briefing} onClose={v.closeBrief} />
      <nav className="tab" aria-label="Thanh điều hướng điện thoại" style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "29", gridTemplateColumns: "repeat(5, 1fr)", background: "#ffffff", borderTop: "1px solid #dcdae8", textAlign: "center", fontSize: "12px", fontWeight: "600" }}><a className="lk" href="#nganh" style={{ padding: "9px 0 12px" }}><span aria-hidden="true" style={{ display: "block", fontSize: "21px" }}>🏠</span>Trang chủ</a><a className="lk" href="#kho" style={{ padding: "9px 0 12px" }}><span aria-hidden="true" style={{ display: "block", fontSize: "21px" }}>🛍️</span>Cửa hàng</a><a className="lk" href="#lich" style={{ padding: "9px 0 12px" }}><span aria-hidden="true" style={{ display: "block", fontSize: "21px" }}>📅</span>Lịch</a><a className="lk" href="#xu-huong" style={{ padding: "9px 0 12px" }}><span aria-hidden="true" style={{ display: "block", fontSize: "21px" }}>🔥</span>Xu hướng</a><a className="lk" href="#ve-my" style={{ padding: "9px 0 12px" }}><span aria-hidden="true" style={{ display: "block", fontSize: "21px" }}>👤</span>Tài khoản</a>
      </nav>
    </div>
    );
  }
}
