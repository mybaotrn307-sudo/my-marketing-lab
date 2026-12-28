// Lịch âm Việt Nam (múi giờ UTC+7) và các ngày cần nhớ của dân Marketing.
export const INT = Math.floor;
export const jdn = (d, m, y) => { const a = INT((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3; return d + INT((153 * mm + 2) / 5) + 365 * yy + INT(yy / 4) - INT(yy / 100) + INT(yy / 400) - 32045; };
export const newMoon = (k) => {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = Math.PI / 180;
  let j = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = (359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3) * dr, P = (306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3) * dr, F = (21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3) * dr;
  j += (0.1734 - 0.000393 * T) * Math.sin(M) + 0.0021 * Math.sin(2 * M) - 0.4068 * Math.sin(P) + 0.0161 * Math.sin(2 * P) - 0.0004 * Math.sin(3 * P) + 0.0104 * Math.sin(2 * F) - 0.0051 * Math.sin(M + P) - 0.0074 * Math.sin(M - P) + 0.0004 * Math.sin(2 * F + M) - 0.0004 * Math.sin(2 * F - M) - 0.0006 * Math.sin(2 * F + P) + 0.001 * Math.sin(2 * F - P) + 0.0005 * Math.sin(2 * P + M);
  return INT(j - (-0.000278 + 0.000265 * T + 0.000262 * T2) + 0.5 + 7 / 24);
};
export const sunSector = (n) => {
  const T = (n - 0.5 - 7 / 24 - 2451545) / 36525, dr = Math.PI / 180, M = 357.5291 + 35999.0503 * T - 0.0001559 * T * T;
  let L = 280.46645 + 36000.76983 * T + 0.0003032 * T * T + (1.9146 - 0.004817 * T) * Math.sin(dr * M) + 0.019993 * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  L = L * dr; L -= Math.PI * 2 * INT(L / (Math.PI * 2));
  return INT(L / Math.PI * 6);
};
export const month11 = (y) => { const k = INT((jdn(31, 12, y) - 2415021) / 29.530588853); const n = newMoon(k); return sunSector(n) >= 9 ? newMoon(k - 1) : n; };
export const lunar = (d, m, y) => {
  const day = jdn(d, m, y), k = INT((day - 2415021.076998695) / 29.530588853);
  let start = newMoon(k + 1); if (start > day) start = newMoon(k);
  let a = month11(y), b = a; if (a >= start) a = month11(y - 1); else b = month11(y + 1);
  const diff = INT((start - a) / 29); let mo = diff + 11;
  if (b - a > 365) {
    const kk = INT(0.5 + (a - 2415021.076998695) / 29.530588853);
    let i = 1, last, arc = sunSector(newMoon(kk + 1));
    do { last = arc; i++; arc = sunSector(newMoon(kk + i)); } while (arc !== last && i < 14);
    if (diff >= i - 1) mo = diff + 10;
  }
  if (mo > 12) mo -= 12;
  return [day - start + 1, mo];
};
export const FIXED = { '1-1': ['Tết Dương lịch', 'off'], '2-14': ['Valentine', 'day'], '2-27': ['Thầy thuốc Việt Nam', 'day'], '3-8': ['Quốc tế Phụ nữ', 'day'], '3-14': ['White Valentine', 'day'], '4-7': ['World Health Day', 'ind'], '4-22': ['Earth Day', 'day'], '4-30': ['Giải phóng miền Nam', 'off'], '5-1': ['Quốc tế Lao động', 'off'], '6-1': ['Quốc tế Thiếu nhi', 'day'], '7-7': ['World Chocolate Day', 'ind'], '8-8': ['International Cat Day', 'ind'], '8-26': ['International Dog Day', 'ind'], '9-2': ['Quốc khánh', 'off'], '9-27': ['World Tourism Day', 'ind'], '10-1': ['International Coffee Day', 'ind'], '10-16': ['World Food Day', 'ind'], '10-20': ['Phụ nữ Việt Nam', 'day'], '10-31': ['Halloween', 'day'], '11-20': ['Nhà giáo Việt Nam', 'day'], '12-25': ['Christmas', 'day'], '12-31': ["New Year's Eve", 'day'] };
export const LUNAR = { '1-1': ['Tết Nguyên đán', 'off'], '2-1': ['Mùng 2 Tết', 'off'], '3-1': ['Mùng 3 Tết', 'off'], '15-1': ['Rằm tháng Giêng', 'day'], '10-1': ['Vía Thần Tài', 'day'], '10-3': ['Giỗ Tổ Hùng Vương', 'off'], '15-8': ['Tết Trung thu', 'day'] };
export const eventsOf = (d, m, y) => {
  const out = [], [ld, lm] = lunar(d, m, y), wd = new Date(y, m - 1, d).getDay();
  if (LUNAR[ld + '-' + lm]) out.push(LUNAR[ld + '-' + lm]);
  if (FIXED[m + '-' + d]) out.push(FIXED[m + '-' + d]);
  if (m === 5 && wd === 0 && d > 7 && d < 15) out.push(["Mother's Day", 'day']);
  if (m === 6 && wd === 0 && d > 14 && d < 22) out.push(["Father's Day", 'day']);
  if (m === 11 && wd === 5 && d > 22 && d < 30) out.push(['Black Friday', 'sale']);
  if ((m === 11 && wd === 1 && d > 25) || (m === 12 && wd === 1 && d < 3)) out.push(['Cyber Monday', 'sale']);
  if (d === m) out.push(['Sale ' + d + '.' + m, 'sale']);
  return out;
};
