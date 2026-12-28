// Sản phẩm, giá, câu hỏi gợi ý, công cụ tính: sửa nội dung ở đây.
import { SITE } from '../config.js';

export const vnd = (n) => n ? Math.round(n).toLocaleString('vi-VN') + 'đ' : 'Miễn phí';
export const B = '#3535ff', L = '#a79ef8', P = '#ff9fcf', G = '#d4ff32', S = '#8fd3ff';
export const bars = (...r) => r.map(([l, v, w, c]) => ({ l, v, w: w + '%', c: c || B }));
export const table = (...r) => r.map(([a, b, c], i) => ({ a, b, c, bg: i ? '#ffffff' : G, wt: i ? 500 : 700 }));
export const gantt = (...r) => r.map(([l, x, w, c]) => ({ l, x: x + '%', w: w + '%', c }));
export const cols = (...h) => h.map((v, i) => ({ h: v + '%', c: i % 3 === 2 ? G : i % 2 ? L : B }));
export const CAL = '.b..g..p..s.b..g..p..s.b..g.'.split('').map((c) => ({ c: { b: B, g: G, p: P, s: S, '.': '#f0eff8' }[c] }));
export const PRODUCTS = [
  { id: 'planner', name: 'Marketing Planner 2027', price: 199000, desc: 'Kế hoạch, ngân sách và KPI trong một file.', bg: '#ddd8ff', cols: cols(43, 50, 57, 71, 64, 71, 79, 79, 86, 100), top: 1, fresh: 1 },
  { id: 'ads', name: 'Digital Ads Dashboard', price: 149000, desc: 'Gom số Meta, Google, TikTok về một chỗ.', bg: '#c8ebff', bars: bars(['Meta', '56,2tr', 100], ['Google', '42,6tr', 76, L], ['TikTok', '28tr', 50, P], ['YouTube', '12,2tr', 22, S]), top: 1, fit: ['E-commerce', 'Technology', 'Education'] },
  { id: 'cal', name: 'Content Calendar', price: 59000, desc: 'Lịch đăng theo kênh và trạng thái.', bg: '#c8f8e3', cal: CAL, top: 1, fit: ['F&B', 'Hospitality'] },
  { id: 'koc', name: 'KOC/KOL Tracker', price: 99000, desc: 'Theo dõi booking, chi phí và ROAS từng KOC.', bg: '#ffd6ea', table: table(['KOC', 'Doanh thu', 'ROAS'], ['KOC 01', '156tr', '6,2x'], ['KOC 02', '120tr', '5,1x'], ['KOC 03', '98tr', '4,5x']), top: 1, fit: ['Beauty', 'Fashion'] },
  { id: 'budget', name: 'Marketing Budget Planner', price: 89000, desc: 'Chia ngân sách và cảnh báo vượt chi.', bg: '#c8f8e3', bars: bars(['Digital', '80%', 80], ['Event', '107%', 100, P], ['Branding', '63%', 63, L]), fit: ['Finance'] },
  { id: 'event', name: 'Event Management Kit', price: 149000, desc: 'Timeline, nhân sự, đối tác và checklist.', bg: '#fff4b8', gantt: gantt(['Địa điểm', 0, 40, B], ['Đối tác', 15, 50, L], ['Vật phẩm', 45, 35, P], ['Tổng duyệt', 80, 20, G]), fit: ['Education', 'B2B', 'Hospitality'] },
  { id: 'comp', name: 'Competitor Analysis', price: 79000, desc: 'So định vị, giá và kênh của đối thủ.', bg: '#ddd8ff', table: table(['Tiêu chí', 'Hãng A', 'Hãng B'], ['Giá', 'Cao', 'Vừa'], ['Kênh', 'MT', 'Online'], ['USP', 'Chuyên gia', 'Tiện lợi']), fit: ['Pet Care', 'Healthcare'] },
  { id: 'social', name: 'Social Media Report', price: 99000, desc: 'Báo cáo tháng gửi sếp trong vài phút.', bg: '#c8ebff', cols: cols(38, 52, 47, 66, 74, 70, 88, 96) },
  { id: 'camp', name: 'Campaign Management', price: 129000, desc: 'Theo dõi việc, người và hạn của chiến dịch.', bg: '#ffd6ea', gantt: gantt(['Brief', 0, 25, B], ['Sản xuất', 20, 40, L], ['Teasing', 58, 18, P], ['Launch', 76, 24, G]) },
  { id: 'lead', name: 'Lead & Conversion Tracker', price: 99000, desc: 'Biết lead rơi ở bước nào.', top: 1, bg: '#c8f8e3', bars: bars(['Lead', '1.000', 100], ['Đã gọi', '640', 64, L], ['Hẹn gặp', '210', 21, P], ['Thành đơn', '90', 9, '#101010']), fit: ['Real Estate', 'Education', 'B2B', 'Finance', 'Technology'] },
  { id: 'brand', name: 'Brand Marketing Planner', price: 169000, desc: 'Từ định vị đến kế hoạch thương hiệu năm.', bg: '#ddd8ff', table: table(['Trụ cột', 'Quý', 'Tiến độ'], ['Awareness', 'Q1', '100%'], ['Trial', 'Q2', '70%'], ['Loyalty', 'Q3', '20%']), fit: ['FMCG', 'Beauty', 'Pet Care'] },
  { id: 'launch', name: 'Product Launch Planner', price: 149000, desc: 'Timeline ra mắt từ D-90 đến D+30.', bg: '#fff4b8', gantt: gantt(['Research', 0, 30, B], ['Chiến lược', 25, 30, L], ['Sản xuất', 50, 30, P], ['Mở bán', 80, 20, G]), fit: ['FMCG', 'Fashion', 'F&B', 'Healthcare'], fresh: 1 },
  { id: 'trade', name: 'Trade Marketing Tracker', price: 149000, desc: 'Trade spend, POSM và sampling theo kênh.', bg: '#c8ebff', bars: bars(['Trưng bày MT', '80%', 80], ['Khuyến mãi GT', '107%', 100, P], ['Sampling', '63%', 63, L]), top: 1, fit: ['FMCG', 'Retail', 'Agriculture', 'Pet Care', 'F&B'], fresh: 1 },
  { id: 'ecom', name: 'E-commerce Dashboard', price: 169000, desc: 'Doanh thu, phí sàn và lãi theo SKU.', bg: '#ffd6ea', cols: cols(40, 58, 49, 72, 60, 85, 78, 100), top: 1, fit: ['E-commerce', 'Fashion', 'Beauty', 'Retail'], fresh: 1 },
  { id: 'job', name: 'Marketing Job Tracker', price: 0, desc: 'Theo dõi nơi đã nộp và lịch phỏng vấn.', bg: '#d4ff32', table: table(['Công ty', 'Vòng', 'Hỏi lại'], ['Công ty A', 'CV', '05/01'], ['Công ty B', 'PV 1', '08/01'], ['Công ty C', 'Case', '11/01']), top: 1 }
];
export const IND = [['Tất cả', '✳️'], ['FMCG', '🛒'], ['Fashion', '👗'], ['E-commerce', '📦'], ['Beauty', '💄'], ['F&B', '☕'], ['Education', '🎓'], ['Pet Care', '🐶'], ['Healthcare', '💊'], ['Agriculture', '🌱'], ['Retail', '🏪'], ['Technology', '💻'], ['B2B', '🏭'], ['Real Estate', '🏠'], ['Hospitality', '🏨'], ['Finance', '🏦']];
export const VAL = { FMCG: 'Bao bì phiên bản giới hạn', Fashion: 'Couple Outfit Collection', 'F&B': 'Valentine Combo cho hai người', Beauty: 'Self-love Campaign', 'Pet Care': 'Valentine cùng thú cưng', Education: 'Workshop dành cho cặp đôi', 'E-commerce': 'Mua đôi nhận ưu đãi' };
export const STEPS = [[60, 'Nghiên cứu thị trường'], [45, 'Xây dựng chiến lược'], [30, 'Kế hoạch, ngân sách, chốt KOC'], [21, 'Sản xuất nội dung'], [7, 'Teasing'], [3, 'Kiểm tra triển khai'], [0, 'Launch']];
export const QS = [
  ['Bạn đang làm trong ngành nào?', ['FMCG', 'Fashion', 'E-commerce', 'Beauty', 'F&B', 'Education', 'Ngành khác']],
  ['Bạn đang đảm nhận vị trí gì?', ['Sinh viên, Intern', 'Executive', 'Manager', 'Freelancer', 'Chủ doanh nghiệp']],
  ['Công việc nào khiến bạn mất nhiều thời gian nhất?', ['Lập kế hoạch và ngân sách', 'Báo cáo quảng cáo', 'Lên content mỗi ngày', 'Quản lý KOC/KOL', 'Tung sản phẩm, làm sự kiện']],
  ['Bạn sử dụng Excel hay Google Sheets?', ['Excel', 'Google Sheets', 'Cả hai']],
  ['Ngân sách của bạn là bao nhiêu?', ['Dưới 100.000đ', '100.000 đến 200.000đ', 'Trên 200.000đ']]
];
export const TASK = [['planner', 'budget', 'brand', 'comp'], ['ads', 'social', 'lead', 'budget'], ['cal', 'social', 'koc', 'camp'], ['koc', 'camp', 'budget', 'social'], ['launch', 'event', 'camp', 'budget']];
export const num = (n, d) => n.toLocaleString('vi-VN', { maximumFractionDigits: d });
export const CALC = [
  { name: 'ROAS', full: 'Return on Ad Spend', a: 'Doanh thu từ quảng cáo (đ)', b: 'Chi phí quảng cáo (đ)', va: 54000000, vb: 30000000, r: (a, b) => num(a / b, 2) + 'x', f: 'Doanh thu ÷ chi phí quảng cáo', note: 'Mỗi đồng quảng cáo mang về bấy nhiêu đồng doanh thu, chưa trừ giá vốn.' },
  { name: 'ROI', full: 'Return on Investment', a: 'Lợi nhuận ròng (đ)', b: 'Tổng chi phí đầu tư (đ)', va: 12000000, vb: 40000000, r: (a, b) => num(a / b * 100, 1) + '%', f: 'Lợi nhuận ròng ÷ chi phí × 100', note: 'Khác ROAS ở chỗ đã trừ hết chi phí.' },
  { name: 'CPL', full: 'Cost per Lead', a: 'Chi phí quảng cáo (đ)', b: 'Số lead', va: 30000000, vb: 300, r: (a, b) => vnd(a / b), f: 'Chi phí ÷ số lead', note: 'Cao hay thấp còn tùy bao nhiêu lead thành đơn.' },
  { name: 'CPA', full: 'Cost per Acquisition', a: 'Chi phí quảng cáo (đ)', b: 'Số chuyển đổi', va: 30000000, vb: 45, r: (a, b) => vnd(a / b), f: 'Chi phí ÷ số chuyển đổi', note: 'So với lãi gộp mỗi đơn để biết còn lời không.' },
  { name: 'CPM', full: 'Cost per Mille', a: 'Chi phí quảng cáo (đ)', b: 'Lượt hiển thị', va: 30000000, vb: 750000, r: (a, b) => vnd(a / b * 1000), f: 'Chi phí ÷ hiển thị × 1.000', note: 'Chi phí để quảng cáo hiện 1.000 lần.' },
  { name: 'CTR', full: 'Click-through Rate', a: 'Lượt nhấp', b: 'Lượt hiển thị', va: 78400, vb: 4520000, r: (a, b) => num(a / b * 100, 2) + '%', f: 'Lượt nhấp ÷ hiển thị × 100', note: 'Thấp thường do hình, thông điệp hoặc tệp chưa khớp.' },
  { name: 'AOV', full: 'Average Order Value', a: 'Doanh thu (đ)', b: 'Số đơn hàng', va: 54000000, vb: 45, r: (a, b) => vnd(a / b), f: 'Doanh thu ÷ số đơn', note: 'Combo và mua kèm là hai cách nhanh nhất để tăng.' },
  { name: 'ROAS hòa vốn', full: 'Break-even ROAS', a: 'Giá bán một đơn (đ)', b: 'Lãi gộp một đơn (đ)', va: 300000, vb: 120000, r: (a, b) => num(a / b, 2) + 'x', f: 'Giá bán ÷ lãi gộp', note: 'ROAS thấp hơn mức này là quảng cáo đang lỗ.' }
];
export const LAWS = ['Quảng cáo', 'Khuyến mại', 'KOL/KOC', 'Bản quyền', 'Dữ liệu cá nhân', 'Thương mại điện tử', 'Bao bì, nhãn hàng hóa', 'Tuyên bố công dụng', 'Nội dung AI', 'Email, SMS, cuộc gọi'];
export const HERO = [
  { tag: 'EXCEL TEMPLATE', l1: 'Marketing', l2: 'Planner', l3: '2027', desc: 'Lên kế hoạch, quản lý ngân sách và theo dõi KPI trong cùng một file Excel.', id: 'planner', price: 199000, file: 'Marketing Planner 2027', href: 'planner.html',
    tabs: ['Tổng quan', 'Ngân sách', 'Chiến dịch', 'KPI', 'Kênh', 'Báo cáo'], data: [null,
      [['Hạng mục', 'Ngân sách', 'Đã dùng', 'Còn lại'], ['Digital', '504tr', '318tr', '186tr'], ['Branding', '300tr', '190tr', '110tr'], ['Offline', '216tr', '136tr', '80tr'], ['Research', '120tr', '76tr', '44tr'], ['Khác', '60tr', '36tr', '24tr']],
      [['Chiến dịch', 'Bắt đầu', 'Kết thúc', 'Trạng thái'], ['Tết 2027', '04/01', '05/02', 'Đã xong'], ['Quốc tế Phụ nữ', '22/02', '08/03', 'Đã xong'], ['Hè 2027', '01/05', '30/06', 'Đã xong'], ['Tựu trường', '01/08', '10/09', 'Đang chạy']],
      [['KPI', 'Mục tiêu', 'Thực đạt', 'Đạt'], ['Lead', '6.000', '4.200', '70%'], ['Đơn hàng', '900', '612', '68%'], ['ROAS', '4,0', '3,6', '90%']],
      [['Kênh', 'Chi tiêu', 'Lead', 'CPL'], ['Meta', '150tr', '2.000', '75.000đ'], ['Google', '96tr', '1.200', '80.000đ'], ['TikTok', '72tr', '1.000', '72.000đ']],
      [['Báo cáo', 'Kỳ', 'Định dạng', 'Hạn gửi'], ['Hiệu quả tháng', 'Tháng 8', 'PDF', '05/09'], ['Ngân sách quý', 'Quý 3', 'Excel', '05/10']]] },
  { tag: 'DÂN ADS CẦN', l1: 'Digital Ads', l2: '', l3: 'Dashboard', desc: 'Gom số Meta, Google, TikTok và YouTube về một bảng, khỏi mở bốn tab.', id: 'ads', price: 149000, file: 'Digital Ads Dashboard', href: '#kho', tabs: ['Theo kênh', 'Theo tuần'], data: [
      [['Kênh', 'Chi tiêu', 'Lead', 'CPL'], ['Meta', '56,2tr', '740', '75.946đ'], ['Google', '42,6tr', '520', '81.923đ'], ['TikTok', '28tr', '400', '70.000đ'], ['YouTube', '12,2tr', '100', '122.000đ']],
      [['Tuần', 'Chi tiêu', 'Lead', 'CPL'], ['Tuần 1', '32tr', '400', '80.000đ'], ['Tuần 2', '35tr', '440', '79.545đ'], ['Tuần 3', '36tr', '460', '78.261đ'], ['Tuần 4', '36tr', '460', '78.261đ']]] },
  { tag: 'MUA GỘP LỜI HƠN', l1: 'Combo', l2: '', l3: 'Marketer', desc: 'Ba file hay dùng nhất khi chạy quảng cáo, làm content và booking KOC.', id: 'combo', price: 249000, file: 'Combo Marketer', href: '#kho', tabs: ['Trong combo'], data: [
      [['File', 'Dùng để', 'Giá lẻ', 'Định dạng'], ['Digital Ads Dashboard', 'Báo cáo ads', '149.000đ', 'Excel'], ['Content Calendar', 'Lên lịch đăng', '59.000đ', 'Excel'], ['KOC/KOL Tracker', 'Theo dõi booking', '99.000đ', 'Excel']]] }
];
export const DAY = 86400000;

export const FOOTER = [
  { name: 'My Marketing Lab', links: [{ name: 'About My', href: '#ve-my' }, { name: 'Portfolio', href: SITE.portfolio }, { name: 'Chuyện nghề', href: '#soon' }, { name: 'Hợp tác', href: '#hop-tac' }, { name: 'LinkedIn', href: SITE.linkedin }] },
  { name: 'Cửa hàng', links: [{ name: 'Excel Templates', href: '#kho' }, { name: 'Google Sheets', href: '#soon' }, { name: 'Canva Templates', href: '#soon' }, { name: 'Combo', href: '#combo' }, { name: 'Free Resources', href: '#mien-phi' }] },
  { name: 'Khám phá', links: [{ name: 'Marketing Trends', href: '#xu-huong' }, { name: 'Market Reports', href: '#bao-cao' }, { name: 'Legal Hub', href: '#phap-ly' }, { name: 'Marketing Tools', href: '#cong-cu' }, { name: 'Lịch Marketing', href: '#lich' }] },
  { name: 'Hỗ trợ', links: ['Hướng dẫn thanh toán', 'Tra cứu đơn hàng', 'Chính sách hoàn tiền', 'Chính sách bảo mật', 'Điều khoản sử dụng'].map((name) => ({ name, href: '#soon' })) }
];
