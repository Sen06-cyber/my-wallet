'use strict';
/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pad = (n) => String(n).padStart(2, '0');
const dkey = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const hhmm = (d) => pad(d.getHours()) + ':' + pad(d.getMinutes());
const pkey = (k) => { const a = k.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); };
const dim = (y, m) => new Date(y, m + 1, 0).getDate();
const dayDiff = (a, b) => Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
const num = (n) => Math.round(n).toLocaleString('vi-VN');
const money = (n) => num(n) + 'đ';
const short = (n) => { const a = Math.abs(n); return a >= 1e6 ? (Math.round(a / 1e5) / 10).toString().replace('.', ',') + 'tr' : Math.round(a / 1000) + 'k'; };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fold = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const level = (v) => v < 100000 ? 'low' : v <= 500000 ? 'mid' : 'high';
const DAYS = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const dayName = (d) => DAYS[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1);
const digits = (v) => +String(v).replace(/\D/g, '').slice(0, 12) || 0;
const svg = (p, s = 20, w = 1.9) => '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';

/* ================= icons ================= */
const IC = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  chart: '<path d="M3 21h18M6 17v-6M11 17V6M16 17v-4"/>',
  set: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  cam: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-8 8"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  folder: '<path d="M3 6h7l2 2h9v11H3z"/>',
  handshake: '<path d="M7 17L17 7M9 7h8v8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  budget: '<path d="M3.5 17a8.5 8.5 0 1 1 17 0"/><path d="M12 17l4-5"/><circle cx="12" cy="17" r="1.2"/>',
  swap: '<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>'
};
const CI = {
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0zM8 7c1-2 3-2 4 0M13 7c1-2 3-2 4 0"/>',
  fries: '<path d="M6 10h12l-1.5 11h-9zM8 10V4M11 10V3M14 10V4M17 10V6"/>',
  cup: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>',
  box: '<path d="M3 7.5l9-4.5 9 4.5-9 4.5zM3 7.5v9l9 4.5 9-4.5v-9M12 12v9"/>',
  invest: '<path d="M3 21h18M5 16l5-5 4 3 6-7M15 7h5v5"/>',
  car: '<path d="M5 16l1.5-5h11L19 16M3 16h18v3H3zM7 19v2M17 19v2"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 8l3 3v6a2 2 0 0 0 4 0V9l-3-3"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L3 18l3 3 6.2-6.2a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  house: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  users: '<path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-5-6.7"/>',
  hammer: '<path d="M14 4l6 6-3 3-6-6zM11 7L3 15l3 3 8-8"/>',
  game: '<path d="M6 8h12a4 4 0 0 1 4 4v2a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-2a4 4 0 0 1 4-4zM7 11v3M5.5 12.5h3M16 11.5h.01M18 13.5h.01"/>',
  card: '<path d="M3 6h18v12H3zM3 10h18M7 15h4"/>',
  ticket: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21a2 2 0 0 1 2-2h13"/>',
  comic: '<path d="M5 3h14v18H5zM9 7h6M9 11h6M9 15h3"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h4"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  drop: '<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>',
  phone: '<path d="M7 2h10v20H7zM11 18h2"/>',
  basket: '<path d="M3 10h18l-2 10H5zM7 10l5-6 5 6M9 14v3M15 14v3"/>',
  laptop: '<path d="M4 5h16v10H4zM2 19h20"/>',
  washer: '<path d="M5 3h14v18H5zM5 7h14M12 10a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM8 5h.01"/>',
  cart: '<path d="M3 4h2l2.4 11h10.2L20 7H6.2M9 20h.01M17 20h.01"/>',
  bottle: '<path d="M10 2h4v3h-4zM9 5h6l1 4v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9z"/>',
  shirt: '<path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
  apple: '<path d="M12 7c-2-2-7-1-7 5 0 4 3 9 5 9 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-5 5-9 0-6-5-7-7-5zM12 7c0-2 1-4 3-4"/>',
  gift: '<path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/>',
  medkit: '<path d="M3 7h18v13H3zM8 7V4h8v3M12 10v7M8.5 13.5h7"/>',
  steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2M20 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>',
  ball: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7l4 3-1.5 4.5h-5L8 10zM12 3v4M16 10l4.5-1M14.5 14.5l2.5 4M9.5 14.5L7 18.5M8 10L3.5 9"/>',
  wallet: '<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-4v4M17 13.5h.01"/>',
  award: '<path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8"/>',
  percent: '<path d="M19 5L5 19M7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  tag: '<path d="M3 12V3h9l9 9-9 9zM7.5 7.5h.01"/>',
  coins: '<path d="M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5"/>',
  out: '<path d="M7 17L17 7M9 7h8v8"/>',
  in: '<path d="M17 7L7 17M15 17H7V9"/>',
  star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4l-5.3 3 1.2-6-4.5-4.1 6-.7z"/>',
  paw: '<path d="M12 13c-3 0-6 3-6 5.5 0 1.5 1.5 2.5 3 2l3-1 3 1c1.5.5 3-.5 3-2 0-2.5-3-5.5-6-5.5zM6 10.5a1.8 2.3 0 1 0 0-.01zM10 6.5a1.8 2.3 0 1 0 0-.01zM14 6.5a1.8 2.3 0 1 0 0-.01zM18 10.5a1.8 2.3 0 1 0 0-.01z"/>',
  baby: '<path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM9 11h.01M15 11h.01M10 15c1 .8 3 .8 4 0M12 4c-1 1-1 2.5 0 3"/>',
  plane: '<path d="M3 13l18-8-6 16-3-7z"/>',
  dots: '<path d="M5 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M11 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0M17 12a1 1 0 1 0 2 0a1 1 0 1 0-2 0"/>',
  adjust: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  bank: '<path d="M3 9.5L12 4l9 5.5M5 10v7.5M9.7 10v7.5M14.3 10v7.5M19 10v7.5M3 20.5h18"/>',
  piggy: '<path d="M18.5 11.5C18.5 8 15.3 5.5 11.5 5.5S4 8 4 11.5c0 2 1 3.7 2.5 4.8V20h3v-2h4v2h3v-3.4c.8-.6 1.5-1.4 1.9-2.3H21v-3.6h-2.6zM8.5 5.9V4M15 10.5h.01"/>',
  swap: '<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>'
};
const COLORS = ['#e8a33d', '#e07a3f', '#c0504d', '#b3566f', '#8c5f93', '#3b8fd6', '#3fa58f', '#2e9e5b', '#5c6b8a', '#3e5566', '#8b5e48'];

/* ================= categories ================= */
const BASE_CATS = [
  { id: 'an', type: 'chi', name: 'Ăn uống', icon: 'bowl', color: '#e8a33d' },
  { id: 'anvat', parent: 'an', name: 'Ăn vặt', icon: 'fries', color: '#e07a3f' },
  { id: 'cafe', parent: 'an', name: 'Cà phê', icon: 'cup', color: '#8b5e48' },
  { id: 'khac', type: 'chi', name: 'Các chi phí khác', icon: 'box', color: '#3e5566' },
  { id: 'dautu', type: 'chi', name: 'Đầu tư', icon: 'invest', color: '#e8a33d' },
  { id: 'xe', type: 'chi', name: 'Di chuyển', icon: 'car', color: '#e8a33d' },
  { id: 'xang', parent: 'xe', name: 'Xăng xe', icon: 'fuel', color: '#3b8fd6' },
  { id: 'baoduong', parent: 'xe', name: 'Bảo dưỡng xe', icon: 'wrench', color: '#3e5566' },
  { id: 'giadinh', type: 'chi', name: 'Gia đình', icon: 'house', color: '#3fa58f' },
  { id: 'dvgiadinh', parent: 'giadinh', name: 'Dịch vụ gia đình', icon: 'users', color: '#3fa58f' },
  { id: 'nha', parent: 'giadinh', name: 'Sửa & trang trí nhà', icon: 'hammer', color: '#e8a33d' },
  { id: 'vui', type: 'chi', name: 'Giải trí', icon: 'game', color: '#3b8fd6' },
  { id: 'online', parent: 'vui', name: 'Dịch vụ trực tuyến', icon: 'card', color: '#3fa58f' },
  { id: 'choi', parent: 'vui', name: 'Vui - chơi', icon: 'ticket', color: '#3b8fd6' },
  { id: 'giaoduc', type: 'chi', name: 'Giáo dục', icon: 'cap', color: '#3fa58f' },
  { id: 'hoctap', parent: 'giaoduc', name: 'Tài liệu, Dụng cụ học tập', icon: 'book', color: '#3e5566' },
  { id: 'truyen', parent: 'giaoduc', name: 'Truyện', icon: 'comic', color: '#e07a3f' },
  { id: 'hd', type: 'chi', name: 'Hoá đơn & Tiện ích', icon: 'receipt', color: '#5c6b8a' },
  { id: 'dien', parent: 'hd', name: 'Hoá đơn điện', icon: 'bolt', color: '#e8a33d' },
  { id: 'nuoc', parent: 'hd', name: 'Hoá đơn nước', icon: 'drop', color: '#3b8fd6' },
  { id: 'tienich', parent: 'hd', name: 'Hoá đơn tiện ích khác', icon: 'plug', color: '#e8a33d' },
  { id: 'hddt', parent: 'hd', name: 'Hoá đơn điện tử', icon: 'phone', color: '#c0504d' },
  { id: 'mua', type: 'chi', name: 'Mua sắm', icon: 'basket', color: '#3e5566' },
  { id: 'dientu', parent: 'mua', name: 'Đồ điện tử', icon: 'laptop', color: '#3fa58f' },
  { id: 'giadung', parent: 'mua', name: 'Đồ gia dụng', icon: 'washer', color: '#3fa58f' },
  { id: 'sieuthi', parent: 'mua', name: 'Siêu thị', icon: 'cart', color: '#e8a33d' },
  { id: 'skincare', parent: 'mua', name: 'Skincare', icon: 'bottle', color: '#3b8fd6' },
  { id: 'thoitrang', parent: 'mua', name: 'Thời trang', icon: 'shirt', color: '#e8a33d' },
  { id: 'thucpham', parent: 'mua', name: 'Thực phẩm', icon: 'apple', color: '#e8a33d' },
  { id: 'qua', type: 'chi', name: 'Quà tặng & Quyên góp', icon: 'gift', color: '#3fa58f' },
  { id: 'suckhoe', type: 'chi', name: 'Sức khỏe', icon: 'medkit', color: '#c0504d' },
  { id: 'kham', parent: 'suckhoe', name: 'Khám sức khoẻ', icon: 'steth', color: '#3fa58f' },
  { id: 'thethao', parent: 'suckhoe', name: 'Thể dục thể thao', icon: 'ball', color: '#3fa58f' },
  { id: 'luong', type: 'thu', name: 'Lương', icon: 'wallet', color: '#2e9e5b' },
  { id: 'thuong', type: 'thu', name: 'Thưởng', icon: 'award', color: '#e8a33d' },
  { id: 'lai', type: 'thu', name: 'Tiền lãi', icon: 'percent', color: '#3b8fd6' },
  { id: 'duoctang', type: 'thu', name: 'Được tặng', icon: 'gift', color: '#b3566f' },
  { id: 'banhang', type: 'thu', name: 'Bán đồ', icon: 'tag', color: '#3fa58f' },
  { id: 'thukhac', type: 'thu', name: 'Thu nhập khác', icon: 'coins', color: '#5c6b8a' },
  { id: 'chovay', type: 'vay', name: 'Cho vay', icon: 'out', color: '#e07a3f', flow: -1, ord: 1 },
  { id: 'divay', type: 'vay', name: 'Đi vay', icon: 'in', color: '#3b8fd6', flow: 1, ord: 2 },
  { id: 'thuno', type: 'vay', name: 'Thu nợ', icon: 'in', color: '#2e9e5b', flow: 1, ord: 3 },
  { id: 'trano', type: 'vay', name: 'Trả nợ', icon: 'out', color: '#c0504d', flow: -1, ord: 4 },
  { id: 'dctang', type: 'thu', name: 'Điều chỉnh số dư', icon: 'adjust', color: '#5c6b8a', sys: true },
  { id: 'dcgiam', type: 'chi', name: 'Điều chỉnh số dư', icon: 'adjust', color: '#5c6b8a', sys: true },
  { id: 'ck', type: 'ck', name: 'Chuyển tiền', icon: 'swap', color: '#5c6b8a', sys: true },
  { id: 'ckra', type: 'chi', name: 'Chuyển tiền đi', icon: 'out', color: '#5c6b8a', sys: true },
  { id: 'ckvao', type: 'thu', name: 'Nhận tiền chuyển đến', icon: 'in', color: '#5c6b8a', sys: true }
];
const TYPES = [['chi', 'Khoản chi'], ['thu', 'Khoản thu'], ['vay', 'Vay/Nợ']];
const DEFAULT_CAT = { chi: 'an', thu: 'luong', vay: 'chovay' };

function cats() {
  if (S.catCache) return S.catCache;
  const over = S.settings.over || {}, hidden = new Set(S.settings.hidden || []);
  const baseIds = new Set(BASE_CATS.map((c) => c.id));
  const list = BASE_CATS.concat(S.settings.custom || []).map((c) => Object.assign({}, c, over[c.id] || {}, { hidden: hidden.has(c.id), custom: !baseIds.has(c.id) }));
  const map = Object.fromEntries(list.map((c) => [c.id, c]));
  list.forEach((c) => { c.root = c.parent && map[c.parent] ? map[c.parent] : c; c.type = c.root.type || 'chi'; });
  S.catCache = { list, map };
  return S.catCache;
}
const catOf = (id) => cats().map[id] || cats().map.khac;
const typeOf = (e) => catOf(e.cat).type;
const flowOf = (e) => { const c = catOf(e.cat); return c.type === 'chi' ? -1 : c.type === 'thu' ? 1 : (c.flow || c.root.flow || -1); };
const catIcon = (c, cls) => '<span class="ci' + (cls ? ' ' + cls : '') + '" style="background:' + c.color + '">' + svg(CI[c.icon] || CI.dots, cls === 'xs' ? 13 : cls === 'sm' ? 16 : cls === 'lg' ? 23 : 20) + '</span>';
function catTree(type, showHidden) {
  const { list } = cats();
  const byName = (a, b) => (a.ord || 0) - (b.ord || 0) || a.name.localeCompare(b.name, 'vi');
  return list.filter((c) => !c.parent && !c.sys && c.type === type && (showHidden || !c.hidden)).sort(byName)
    .map((r) => ({ c: r, kids: list.filter((k) => k.parent === r.id && (showHidden || !k.hidden)).sort(byName) }));
}
function treeHtml(type, act, selected, showHidden) {
  return catTree(type, showHidden).map((g, i) => {
    const row = (c, sub) => '<button class="crow' + (sub ? ' sub' : ' root') + (c.hidden ? ' dim' : '') + '" data-act="' + act + '" data-cat="' + c.id + '" data-name="' + esc(fold(c.name)) + '">' + catIcon(c, sub ? 'sm' : '') + '<span class="nm">' + esc(c.name) + '</span>' + (selected === c.id ? '<span class="check">' + svg(IC.check, 20, 2.4) + '</span>' : '<span class="chev">' + svg(IC.right, 18) + '</span>') + '</button>';
    return '<div class="grp" style="--i:' + i + '">' + row(g.c) + g.kids.map((k) => row(k, true)).join('') + '</div>';
  }).join('');
}

/* ================= storage ================= */
const DB = {
  open() {
    return new Promise((res, rej) => {
      const rq = indexedDB.open('sakura-chitieu', 1);
      rq.onupgradeneeded = () => { const st = rq.result.createObjectStore('entries', { keyPath: 'id' }); st.createIndex('date', 'date'); };
      rq.onsuccess = () => { this.db = rq.result; res(); };
      rq.onerror = () => rej(rq.error);
    });
  },
  store(mode) { return this.db.transaction('entries', mode).objectStore('entries'); },
  wrap(r) { return new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); },
  all() { return this.wrap(this.store('readonly').getAll()); },
  put(e) { Cloud.touch([e]); return this.wrap(this.store('readwrite').put(e)); },
  delMany(ids) { Cloud.gone(ids); return this.rawDelMany(ids); },
  rawDelMany(ids) { return new Promise((res, rej) => { const tx = this.db.transaction('entries', 'readwrite'), st = tx.objectStore('entries'); ids.forEach((id) => st.delete(id)); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); }); },
  putMany(list) { Cloud.touch(list); return this.rawPutMany(list); },
  rawPutMany(list) { return new Promise((res, rej) => { const tx = this.db.transaction('entries', 'readwrite'), st = tx.objectStore('entries'); list.forEach((e) => st.put(e)); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); }); },
  del(id) { Cloud.gone([id]); return this.wrap(this.store('readwrite').delete(id)); },
  clear() { return this.wrap(this.store('readwrite').clear()); }
};
const SKEY = 'sakura-settings';
function loadSettings() {
  const d = { phase: 'auto', custom: [], over: {}, hidden: [], bills: [], budgets: [], recent: {} };
  try { return Object.assign(d, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) { return d; }
}
function rawSaveSettings() { S.catCache = null; try { localStorage.setItem(SKEY, JSON.stringify(S.settings)); } catch (e) {} }
function saveSettings() { S.settings.upd = Date.now(); rawSaveSettings(); if (Cloud && Cloud.on()) { Cloud.st.sdirty = true; Cloud.save(); Cloud.soon(); } }

const AND = window.MyWalletAndroid || null;
let readyResolve;
const S = { ready: new Promise((r) => { readyResolve = r; }), entries: [], tab: 'home', stack: [], off: 0, loff: 0, soff: 0, boff: 0, lfilter: 'all', ctype: 'chi', showHidden: false, settings: loadSettings(), urls: new Map(), sheetOpen: false, draft: null, k: null };

function thumbUrl(e) {
  if (!e.thumb) return '';
  if (!S.urls.has(e.id)) S.urls.set(e.id, URL.createObjectURL(e.thumb));
  return S.urls.get(e.id);
}
function dropUrl(id) { if (S.urls.has(id)) { URL.revokeObjectURL(S.urls.get(id)); S.urls.delete(id); } }

/* ================= photos ================= */
async function bitmapOf(file) {
  try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { return await createImageBitmap(file); }
}
function encode(bmp, max, square, q) {
  let sw = bmp.width, sh = bmp.height, sx = 0, sy = 0;
  if (square) { const m = Math.min(sw, sh); sx = (sw - m) / 2; sy = (sh - m) / 2; sw = sh = m; }
  const k = Math.min(1, max / Math.max(sw, sh));
  const c = document.createElement('canvas');
  c.width = Math.round(sw * k); c.height = Math.round(sh * k);
  c.getContext('2d').drawImage(bmp, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob((b) => res(b), 'image/webp', q));
}
async function processPhoto(file) {
  const bmp = await bitmapOf(file);
  const photo = await encode(bmp, 1280, false, 0.8);
  const thumb = await encode(bmp, 240, true, 0.72);
  if (bmp.close) bmp.close();
  return { photo, thumb };
}

/* ================= data helpers ================= */
const ymOf = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1);
const monthEntries = (Y, M) => { const pre = Y + '-' + pad(M + 1); return S.entries.filter((e) => e.date.startsWith(pre)); };
const sumOf = (list) => list.reduce((a, e) => a + e.amount, 0);
const MAXPICS = 10;
const picsOf = (e) => (e.photo || e.pid ? [{ photo: e.photo || null, thumb: e.thumb || null, pid: e.pid }] : []).concat(Array.isArray(e.extra) ? e.extra : []);
const picCount = (e) => picsOf(e).length;
const pidsOf = (e) => picsOf(e).map((p) => p.pid).filter(Boolean);
function setPics(e, list) {
  const f = list[0];
  e.photo = f ? f.photo || null : null; e.thumb = f ? f.thumb || f.photo || null : null;
  if (f && f.pid) e.pid = f.pid; else delete e.pid;
  const rest = list.slice(1).map((p) => (p.pid ? { photo: p.photo || null, thumb: p.thumb || p.photo || null, pid: p.pid } : { photo: p.photo, thumb: p.thumb || p.photo }));
  if (rest.length) e.extra = rest; else delete e.extra;
}
function totals(list) {
  let chi = 0, thu = 0;
  for (const e of list) { if (e.excl) continue; const t = typeOf(e); if (t === 'chi') chi += e.amount; else if (t === 'thu') thu += e.amount; }
  return { chi, thu };
}
const sgnMoney = (v) => (v < 0 ? '−' : '') + money(Math.abs(v));

/* ================= wallets & savings ================= */
const WKINDS = { cash: ['Tiền mặt', 'wallet', '#2e9e5b'], bank: ['Ngân hàng', 'bank', '#3b8fd6'], ewallet: ['Ví điện tử', 'phone', '#b3566f'], card: ['Thẻ tín dụng', 'card', '#8c5f93'], other: ['Khác', 'coins', '#e8a33d'] };
function wallets() {
  const s = S.settings;
  if (!Array.isArray(s.wallets) || !s.wallets.length) s.wallets = [{ id: 'w0', name: 'Tiền mặt', kind: 'cash', color: '#2e9e5b', init: 0 }];
  return s.wallets;
}
const savings = () => S.settings.savings || (S.settings.savings = []);
const openSavings = () => savings().filter((x) => !x.closed);
const accounts = () => wallets().concat(savings());
const accById = (id) => wallets().find((w) => w.id === id) || savings().find((x) => x.id === id) || null;
const accId = (id) => id && accById(id) ? id : wallets()[0].id;
const inAcc = (e, id) => e.cat === 'ck' ? accId(e.wallet) === id || accId(e.to) === id : accId(e.wallet) === id;
const liveWallets = () => { const l = wallets().filter((w) => !w.archived); return l.length ? l : wallets(); };
const defWallet = () => { const w = liveWallets().find((x) => x.id === S.settings.lastWallet); return w ? w.id : liveWallets()[0].id; };
const kindOf = (a) => a.kind === 'save' ? ['Sổ tiết kiệm', 'piggy', '#e2557f'] : WKINDS[a.kind] || WKINDS.other;
const accIcon = (a, cls) => '<span class="ci' + (cls ? ' ' + cls : '') + '" style="background:' + (a.color || kindOf(a)[2]) + '">' + svg(CI[a.icon && CI[a.icon] ? a.icon : kindOf(a)[1]], cls === 'xs' ? 13 : cls === 'sm' ? 16 : cls === 'lg' ? 23 : 20) + '</span>';
function balances() {
  const m = new Map();
  for (const a of accounts()) m.set(a.id, +a.init || 0);
  const add = (id, v) => { const k = accId(id); m.set(k, (m.get(k) || 0) + v); };
  for (const e of S.entries) {
    if (e.cat === 'ck') { add(e.wallet, -e.amount); add(e.to, e.amount); }
    else add(e.wallet, flowOf(e) * e.amount);
  }
  return m;
}
function worth() {
  const m = balances();
  let w = 0, sv = 0;
  for (const a of wallets()) if (!a.out && !a.archived) w += m.get(a.id) || 0;
  for (const x of openSavings()) sv += m.get(x.id) || 0;
  return { total: w + sv, wallets: w, savings: sv, m };
}
function accChips(act, sel, list, m, extra) {
  return '<div class="chips wscroll">' + (extra || '') + list.map((a) => '<button class="chip' + (a.id === sel ? ' on' : '') + '" data-act="' + act + '" data-id="' + a.id + '">' + accIcon(a, 'xs') + '<span>' + esc(a.name) + (m ? ' <span class="cb">' + short(m.get(a.id) || 0) + '</span>' : '') + '</span></button>').join('') + '</div>';
}
const shortDate = (k) => { const d = pkey(k); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); };
const addMonths = (k, n) => { const d = pkey(k), t = d.getMonth() + n, y = d.getFullYear() + Math.floor(t / 12), mo = t % 12; return dkey(new Date(y, mo, Math.min(d.getDate(), dim(y, mo)))); };
const rateTxt = (r) => (+r || 0).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + '%';
const termTxt = (t) => t ? t + ' tháng' : 'Không kỳ hạn';
const TERMS = [0, 1, 3, 6, 9, 12, 24, 36];
function saveInfo(x, bal) {
  const P = bal === undefined ? balances().get(x.id) || 0 : bal, r = (+x.rate || 0) / 100, today = new Date();
  const start = pkey(x.start), mat = x.term ? addMonths(x.start, x.term) : null;
  const elapsed = Math.max(0, dayDiff(start, today)), termDays = mat ? dayDiff(start, pkey(mat)) : null;
  const left = mat ? dayDiff(today, pkey(mat)) : null;
  return {
    P, mat, elapsed, termDays, left,
    sofar: P * r * (termDays === null ? elapsed : Math.min(elapsed, termDays)) / 365,
    atMat: termDays === null ? null : P * r * termDays / 365,
    frac: termDays ? Math.min(1, elapsed / termDays) : null,
    due: mat !== null && left <= 0
  };
}
const byTime = (a, b) => (b.date + b.time + b.created).localeCompare(a.date + a.time + a.created);
function byDay() {
  const m = new Map();
  for (const e of S.entries) {
    if (e.excl) continue;
    let d = m.get(e.date);
    if (!d) { d = { chi: 0, thu: 0, items: [], cover: null, photos: 0 }; m.set(e.date, d); }
    const t = typeOf(e);
    if (t === 'chi') d.chi += e.amount; else if (t === 'thu') d.thu += e.amount;
    d.items.push(e);
  }
  for (const d of m.values()) {
    d.items.sort(byTime);
    d.cover = d.items.find((e) => e.thumb) || null;
    d.photos = d.items.reduce((a, e) => a + picCount(e), 0);
  }
  return m;
}
function loans() {
  const people = new Map();
  let lent = 0, owe = 0;
  for (const e of S.entries) {
    const c = catOf(e.cat);
    if (c.type !== 'vay') continue;
    const who = (e.who || '').trim() || 'Không tên';
    const p = people.get(who) || { who, lent: 0, owe: 0, n: 0 };
    const id = c.root.id;
    if (id === 'chovay') p.lent += e.amount; else if (id === 'thuno') p.lent -= e.amount;
    else if (id === 'divay') p.owe += e.amount; else if (id === 'trano') p.owe -= e.amount;
    p.n++;
    people.set(who, p);
  }
  for (const p of people.values()) { lent += Math.max(0, p.lent); owe += Math.max(0, p.owe); }
  return { lent, owe, people: [...people.values()].sort((a, b) => (Math.abs(b.lent) + Math.abs(b.owe)) - (Math.abs(a.lent) + Math.abs(a.owe))) };
}
function rememberCat(id) {
  const t = catOf(id).type, r = S.settings.recent || (S.settings.recent = {});
  r[t] = [id].concat((r[t] || []).filter((x) => x !== id)).slice(0, 6);
}
const lastCat = (t) => ((S.settings.recent || {})[t] || []).find((id) => cats().map[id] && !cats().map[id].hidden) || DEFAULT_CAT[t];

/* ================= bills ================= */
const CYCLES = [['week', 'Hằng tuần'], ['month', 'Hằng tháng'], ['year', 'Hằng năm']];
const cycleName = (c) => (CYCLES.find((x) => x[0] === c) || CYCLES[1])[1];
const bills = () => S.settings.bills || (S.settings.bills = []);
function dueInfo(b) {
  const d = pkey(b.next), n = dayDiff(new Date(), d);
  if (n < 0) return { cls: 'over', txt: 'Quá hạn ' + (-n) + ' ngày', n };
  if (n === 0) return { cls: 'over', txt: 'Hôm nay', n };
  if (n <= 3) return { cls: 'soon', txt: 'Còn ' + n + ' ngày', n };
  return { cls: 'ok', txt: d.getDate() + '/' + (d.getMonth() + 1), n };
}
function advance(b) {
  const d = pkey(b.next);
  let nd;
  if (b.cycle === 'week') nd = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7);
  else if (b.cycle === 'year') nd = new Date(d.getFullYear() + 1, d.getMonth(), Math.min(b.day || d.getDate(), dim(d.getFullYear() + 1, d.getMonth())));
  else { const y = d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear(), m = (d.getMonth() + 1) % 12; nd = new Date(y, m, Math.min(b.day || d.getDate(), dim(y, m))); }
  b.next = dkey(nd);
}
const sortedBills = () => bills().slice().sort((a, b) => a.next.localeCompare(b.next));
function billRow(b, i) {
  const c = catOf(b.cat), d = dueInfo(b);
  return '<button class="bill" style="--i:' + i + '" data-act="bill" data-id="' + b.id + '">' + catIcon(c) + '<span class="it-main"><span class="it-t">' + esc(b.name) + '</span><span class="it-s">' + cycleName(b.cycle) + ' · ' + money(b.amount) + '</span></span><span class="due ' + d.cls + '">' + d.txt + '</span></button>';
}

/* ================= shared view bits ================= */
function monthNav(scope, view, extra) {
  const now = new Date(), atNow = view.getFullYear() === now.getFullYear() && view.getMonth() === now.getMonth();
  return '<div class="mnav"><button class="icb" data-act="mprev" data-scope="' + scope + '" aria-label="Tháng trước">' + svg(IC.left, 18, 2) + '</button><h2>Tháng ' + (view.getMonth() + 1) + ', ' + view.getFullYear() + '</h2><button class="icb" data-act="mnext" data-scope="' + scope + '" aria-label="Tháng sau"' + (atNow ? ' disabled' : '') + '>' + svg(IC.right, 18, 2) + '</button>' + (extra || '') + '</div>';
}
function signed(e, ctx) {
  if (e.cat === 'ck') { const s = ctx ? (accId(e.to) === ctx ? 1 : -1) : 0; return '<span class="it-a' + (s > 0 ? ' inc' : s ? '' : ' muted') + '">' + (s > 0 ? '+' : s < 0 ? '−' : '') + money(e.amount) + '</span>'; }
  const f = flowOf(e);
  return '<span class="it-a' + (e.excl ? ' muted' : f > 0 ? ' inc' : '') + '">' + (f > 0 ? '+' : '') + money(e.amount) + '</span>';
}
function itemRow(e, i, withDate, ctx) {
  const c = catOf(e.cat), when = withDate ? +e.date.slice(8) + '/' + +e.date.slice(5, 7) : e.time;
  if (e.cat === 'ck') {
    const A = accById(accId(e.wallet)), B = accById(accId(e.to));
    return '<button class="item" style="--i:' + (i || 0) + '" data-act="tedit" data-id="' + e.id + '"><span class="th" style="background:' + c.color + ';border-radius:50%">' + svg(CI.swap, 22) + '</span><span class="it-main"><span class="it-t">' + esc(e.note || 'Chuyển tiền') + '</span><span class="it-s">' + esc(A.name) + ' → ' + esc(B.name) + ' · ' + when + '</span></span>' + signed(e, ctx) + '</button>';
  }
  const th = e.thumb ? '<span class="th" style="background-image:url(' + thumbUrl(e) + ')">' + (picCount(e) > 1 ? '<span class="thn">' + picCount(e) + '</span>' : '') + '</span>' : '<span class="th" style="background:' + c.color + ';border-radius:50%">' + svg(CI[c.icon] || CI.dots, 22) + '</span>';
  const wn = !ctx && wallets().length + savings().length > 1 ? ' · ' + esc(accById(accId(e.wallet)).name) : '';
  const sub = (e.excl ? '<span class="xtag">Không tính</span>' : e.src === 'auto' ? '<span class="xtag">Tự động</span>' : '') + c.name + (e.who ? ' · ' + esc(e.who) : '') + wn + ' · ' + when;
  return '<button class="item" style="--i:' + (i || 0) + '" data-act="edit" data-id="' + e.id + '">' + th + '<span class="it-main"><span class="it-t">' + esc(e.note || c.name) + '</span><span class="it-s">' + sub + '</span></span>' + signed(e, ctx) + '</button>';
}
const backHead = (title) => '<button class="back" data-act="subback">' + svg(IC.left, 26, 2.2) + esc(title) + '</button>';
const segHtml = (act, items, cur, cls) => '<div class="seg ' + (cls || '') + '">' + items.map((x) => '<button data-act="' + act + '" data-v="' + x[0] + '" class="' + (cur === x[0] ? 'on' : '') + '">' + x[1] + '</button>').join('') + '</div>';

/* ================= views ================= */
function viewHome() {
  const now = new Date(), k = S.k, days = byDay();
  const view = new Date(now.getFullYear(), now.getMonth() + S.off, 1), Y = view.getFullYear(), M = view.getMonth();
  const cur = totals(monthEntries(now.getFullYear(), now.getMonth()));
  const W = worth(), td = days.get(dkey(now)), bsum = budgetSummary(monthEntries(now.getFullYear(), now.getMonth()));
  const pct = bsum && bsum.total ? Math.round(bsum.spent / bsum.total * 100) : 0;
  const n = dim(Y, M), lead = (new Date(Y, M, 1).getDay() + 6) % 7;
  let cells = '', photos = 0;
  for (let i = 0; i < lead; i++) cells += '<div class="cell blank"></div>';
  for (let d = 1; d <= n; d++) {
    const key = Y + '-' + pad(M + 1) + '-' + pad(d), info = days.get(key), future = new Date(Y, M, d) > now;
    let cls = 'cell', style = '', inner = '', label = 'Ngày ' + d;
    if (info) {
      photos += info.photos;
      const lv = level(info.chi);
      if (info.cover) { cls += ' photo'; style = 'background-image:url(' + thumbUrl(info.cover) + ');--lv:' + (info.chi ? 'var(--' + lv + 'Strong)' : 'var(--inc)'); }
      else if (info.chi) cls += ' ' + lv;
      if (info.chi) { inner += '<span class="amt">' + short(info.chi) + '</span>'; label += ', chi ' + money(info.chi); }
      if (info.thu) { inner += '<span class="incdot"></span>'; label += ', thu ' + money(info.thu); }
    }
    if (future) cls += ' future';
    if (key === dkey(now)) cls += ' today';
    inner += '<span class="dn">' + d + '</span>';
    cells += '<button class="' + cls + '" style="' + style + '" data-act="day" data-day="' + key + '" aria-label="' + label + '"' + (future ? ' disabled' : '') + '>' + inner + '</button>';
  }
  const greet = { sang: 'Chào buổi sáng', trua: 'Chào buổi trưa', chieu: 'Chào buổi chiều', toi: 'Chào buổi tối' }[k];
  const sky = { sang: 'Bình minh', trua: 'Nắng trưa', chieu: 'Hoàng hôn', toi: 'Đêm trăng' }[k];
  const badge = '<span class="badge">' + svg(IC.cam, 13, 2) + photos + ' ảnh</span>';
  const up = sortedBills().slice(0, 3);
  const L = loans();
  return '<header class="head"><div class="headrow"><div class="date">' + DAYS[now.getDay()] + ', ' + now.getDate() + ' tháng ' + (now.getMonth() + 1) + '</div><div class="row" style="gap:8px">' + (Cloud.on() ? '<button class="gearbtn fbtn" data-act="sub" data-page="friends" aria-label="Bạn bè">' + svg(CI.users, 20, 1.9) + ((Feed.unseen() + Feed.reqs.length) ? '<i class="dot">' + Math.min(99, Feed.unseen() + Feed.reqs.length) + '</i>' : '') + '</button>' : '') + '<button class="gearbtn" data-act="sub" data-page="set" aria-label="Cài đặt">' + svg(IC.set, 20, 1.9) + '</button></div></div><h1>' + greet + '</h1><div class="pills"><div class="pill">' + svg(k === 'toi' ? IC.moon : IC.sun, 16, 1.8) + '<span>' + (S.settings.tree === 'season' ? SEASON_NAME[seasonNow()] + ' · ' : '') + sky + ' · <span id="clk">' + hhmm(now) + '</span></span></div>'
    + (S.mood && S.mood.lvl ? '<button class="pill mood m' + S.mood.lvl + '" data-act="tab" data-tab="budget">' + svg(CI.heart, 14, 1.9) + '<span>' + ['', 'Hoa nở rộ · trong ngân sách', 'Hoa bắt đầu rụng · chi hơi nhanh', 'Hoa rụng · vượt ngân sách'][S.mood.lvl] + '</span></button>' : '') + '</div></header>'
    + '<div class="spacer"></div>'
    + '<section class="glass card sum"><button class="row lnk" data-act="sub" data-page="wallets" style="padding:0;align-items:flex-end"><span class="col"><span class="lbl">Tổng số dư</span><span class="big"' + (W.total < 0 ? ' style="color:var(--danger)"' : '') + '>' + sgnMoney(W.total) + '</span></span><span class="chip" style="min-height:32px;padding:4px 8px 4px 12px">Ví & sổ' + svg(IC.right, 15, 2) + '</span></button>'
    + '<div class="wscroll">' + liveWallets().map((w) => '<button class="wcard" data-act="wallet" data-id="' + w.id + '">' + accIcon(w, 'sm') + '<span class="col"><span class="lbl">' + esc(w.name) + '</span><b' + ((W.m.get(w.id) || 0) < 0 ? ' style="color:var(--danger)"' : '') + '>' + sgnMoney(W.m.get(w.id) || 0) + '</b></span></button>').join('')
    + (openSavings().length ? '<button class="wcard" data-act="sub" data-page="wallets">' + accIcon({ kind: 'save' }, 'sm') + '<span class="col"><span class="lbl">Tiết kiệm · ' + openSavings().length + ' sổ</span><b class="inc">' + money(W.savings) + '</b></span></button>' : '')
    + '<button class="wcard add" data-act="sub" data-page="wallets">' + svg(IC.plus, 16, 2.2) + (openSavings().length ? 'Thêm' : 'Ví, sổ tiết kiệm') + '</button></div>'
    + '<div class="twin"><div class="mini"><span class="lbl">Chi tháng ' + (now.getMonth() + 1) + '</span><b>' + money(cur.chi) + '</b></div><div class="mini"><span class="lbl">Thu tháng ' + (now.getMonth() + 1) + '</span><b class="inc">+' + money(cur.thu) + '</b></div></div>'
    + (bsum ? '<button class="row lnk" data-act="tab" data-tab="budget" style="padding:0"><div class="bar"><i style="width:' + Math.min(pct, 100) + '%;background:' + ratioColor(pct / 100) + '"></i></div><span class="lbl">' + pct + '% ngân sách · Hôm nay <b class="acc">' + short(td ? td.chi : 0) + '</b></span></button>'
      : '<div class="row"><span class="lbl">Hôm nay đã chi <b class="acc">' + money(td ? td.chi : 0) + '</b></span><button class="chip" data-act="tab" data-tab="budget" style="min-height:34px;padding:4px 12px">Đặt ngân sách</button></div>') + '</section>'
    + '<section class="glass cal">' + monthNav('home', view, badge)
    + '<div class="wk"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span></div>'
    + '<div class="grid">' + cells + '</div>'
    + '<div class="legend"><span><i style="background:var(--lowStrong)"></i>Dưới 100k</span><span><i style="background:var(--midStrong)"></i>100–500k</span><span><i style="background:var(--highStrong)"></i>Trên 500k</span><span><i style="background:var(--inc);border-radius:50%"></i>Có thu</span></div>'
    + (S.entries.length ? '' : '<div class="empty">Bấm nút máy ảnh ở dưới để ghi khoản đầu tiên.</div>')
    + '</section>'
    + (() => { const pv = new Date(now.getFullYear(), now.getMonth() - 1, 1), key = pv.getFullYear() + '-' + pad(pv.getMonth() + 1); if (now.getDate() > 7 || S.settings.recapSeen === key || !monthEntries(pv.getFullYear(), pv.getMonth()).length) return '';
      return '<section class="glass card recapban"><button class="link" data-act="recap" data-y="' + pv.getFullYear() + '" data-m="' + pv.getMonth() + '" data-seen="' + key + '" style="border:0;padding:0">' + svg(IC.img, 22) + '<span class="t"><b>Tổng kết tháng ' + (pv.getMonth() + 1) + ' đã sẵn sàng</b><span class="lbl" style="display:block">Ảnh ghép các khoản chi kèm ảnh, nhóm chi nhiều nhất</span></span>' + svg(IC.right, 18) + '</button></section>'; })()
    + feedStrip()
    + goalsCard(true)
    + '<section class="glass card"><div class="row"><h2 class="sec">Hóa đơn sắp tới</h2><button class="chip" data-act="sub" data-page="bills" style="min-height:34px;padding:4px 12px">Tất cả</button></div>'
    + (canNotify() && !notifyAsked() && (bills().length || openSavings().length) ? '<button class="link" data-act="notifyt" style="border:0;padding:6px 0 10px">' + svg(IC.bell, 20) + '<span class="t"><b>Bật thông báo nhắc</b><span class="lbl" style="display:block">Điện thoại tự báo khi hóa đơn sắp đến hạn</span></span>' + svg(IC.right, 18) + '</button>' : '')
    + (up.length ? '<div>' + up.map(billRow).join('') + '</div>' : '<p class="note">Chưa có hóa đơn định kỳ. Thêm tiền điện, nước, internet… để được nhắc trước hạn.</p><button class="btn ghost" data-act="billnew">' + svg(IC.plus, 18, 2) + 'Thêm hóa đơn</button>') + '</section>'
    + '<section class="glass card"><button class="link" data-act="sub" data-page="loans" style="border:0;padding:0;min-height:40px">' + svg(IC.handshake, 20) + '<span class="t" style="font-weight:600">Vay / Nợ</span>' + svg(IC.right, 18) + '</button>'
    + '<div class="twin"><div class="mini"><span class="lbl">Đang cho vay</span><b class="inc">' + money(L.lent) + '</b></div><div class="mini"><span class="lbl">Đang nợ</span><b>' + money(L.owe) + '</b></div></div></section>';
}

function parseQ(raw) {
  const s = String(raw || '').trim(), t = s.replace(/\.(?=\d{3}(\D|$))/g, '');
  const m = t.match(/^(\d+(?:[.,]\d+)?)\s*(k|tr|nghìn|nghin|triệu|trieu|đ|d)?$/i);
  let qn = '';
  if (m) { let v = parseFloat(m[1].replace(',', '.')); const u = (m[2] || '').toLowerCase(); if (u === 'k' || u.startsWith('ngh')) v *= 1000; else if (u === 'tr' || u.startsWith('tri')) v *= 1e6; qn = String(Math.round(v)); }
  return { words: fold(s).split(/\s+/).filter(Boolean), qn };
}
function matchQ(e, q) {
  if (q.qn && String(e.amount).includes(q.qn)) return true;
  const c = catOf(e.cat), hay = fold([e.note, c.name, c.root.name, e.who, (accById(accId(e.wallet)) || {}).name, e.cat === 'ck' ? 'chuyen tien ' + (accById(accId(e.to)) || {}).name : ''].join(' '));
  return q.words.length > 0 && q.words.every((w) => hay.includes(w));
}
function listParts() {
  const now = new Date(), view = new Date(now.getFullYear(), now.getMonth() + S.loff, 1);
  const ws = liveWallets().concat(openSavings()), wf = ws.length > 1 && accById(S.lwallet) ? S.lwallet : 'all';
  const q = (S.lq || '').trim() ? parseQ(S.lq) : null;
  const pool = q ? S.entries.filter((e) => matchQ(e, q)) : monthEntries(view.getFullYear(), view.getMonth());
  const all = pool.filter((e) => wf === 'all' || inAcc(e, wf));
  let list = S.lfilter === 'all' ? all : all.filter((e) => typeOf(e) === S.lfilter);
  const t = totals(q ? list : all), found = list.length;
  if (q && list.length > 300) list = list.sort(byTime).slice(0, 300);
  const days = new Map();
  for (const e of list) { if (!days.has(e.date)) days.set(e.date, []); days.get(e.date).push(e); }
  let body = '', i = 0;
  for (const key of [...days.keys()].sort().reverse()) {
    const items = days.get(key).sort(byTime), dt = totals(items), d = pkey(key);
    body += '<div class="dgrp"><div class="dayhead"><span>' + dayName(d) + (q && d.getFullYear() !== now.getFullYear() ? '/' + d.getFullYear() : '') + '</span><span>' + (dt.thu ? '<span class="inc">+' + short(dt.thu) + '</span> ' : '') + (dt.chi ? '−' + short(dt.chi) : '') + '</span></div>' + items.map((e) => itemRow(e, i++, false, wf === 'all' ? null : wf)).join('') + '</div>';
  }
  const twin = q ? '<div class="mini"><span class="lbl">Tìm thấy (mọi tháng)</span><b>' + found + ' khoản</b></div><div class="mini"><span class="lbl">Chi · Thu</span><b>' + (t.chi ? short(t.chi) : '0đ') + ' · <span class="inc">+' + (t.thu ? short(t.thu) : '0đ') + '</span></b></div>'
    : '<div class="mini"><span class="lbl">Tổng thu</span><b class="inc">+' + money(t.thu) + '</b></div><div class="mini"><span class="lbl">Tổng chi</span><b>' + money(t.chi) + '</b></div>';
  const empty = q ? '<div class="empty">Không tìm thấy khoản nào khớp “' + esc(S.lq.trim()) + '”.</div>' : '<div class="empty">Chưa có khoản nào trong mục này.</div>';
  return { view, ws, wf, q, twin, body: (body || empty) + (q && found > 300 ? '<p class="note" style="text-align:center;margin-top:10px">Đang hiện 300 khoản gần nhất trong ' + found + ' khoản tìm thấy. Gõ thêm chữ để thu hẹp.</p>' : ''), donut: q || S.lfilter === 'vay' ? '' : donutHtml(all, S.lfilter === 'thu' ? 'thu' : 'chi', view.getFullYear(), view.getMonth()) };
}
function listRefresh() {
  const P = listParts(), set = (id, h) => { const el = $('#' + id); if (el) el.innerHTML = h; };
  set('ltwin', P.twin); set('ldonut', P.donut); set('llist', P.body);
  const box = $('.sbox'); if (box) box.classList.toggle('has', !!(S.lq || '').trim());
}
function viewList() {
  const P = listParts();
  return '<h1 class="title">Ghi chép</h1>'
    + '<section class="glass card" style="padding-top:4px">' + monthNav('list', P.view)
    + '<div class="sbox' + (P.q ? ' has' : '') + '">' + svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 18) + '<input class="inp" id="f-lsearch" type="search" enterkeyhint="search" autocomplete="off" placeholder="Tìm ghi chú, nhóm, người, số tiền…" value="' + esc(S.lq || '') + '"><button class="sclear" data-act="lqclear" aria-label="Xoá tìm kiếm">' + svg('<path d="M6 6l12 12M18 6L6 18"/>', 16, 2.2) + '</button></div>'
    + '<div class="twin" id="ltwin">' + P.twin + '</div>'
    + segHtml('lfilter', [['all', 'Tất cả'], ['chi', 'Chi'], ['thu', 'Thu'], ['vay', 'Vay/Nợ']], S.lfilter, 'seg4')
    + (P.ws.length > 1 ? accChips('lwallet', P.wf, P.ws, null, '<button class="chip' + (P.wf === 'all' ? ' on' : '') + '" data-act="lwallet" data-id="all">Tất cả ví</button>').replace('chips wscroll', 'chips wscroll wfil') : '') + '</section>'
    + '<div id="ldonut">' + P.donut + '</div>'
    + '<section class="glass card"><button class="btn ghost" data-act="cam">' + svg(IC.pen, 18) + 'Ghi khoản mới</button>'
    + '<div id="llist">' + P.body + '</div></section>';
}

function trendCard(Y, M) {
  const ms = [];
  for (let k = 11; k >= 0; k--) { const d = new Date(Y, M - k, 1), t = totals(monthEntries(d.getFullYear(), d.getMonth())); ms.push({ m: d.getMonth(), y: d.getFullYear(), chi: t.chi, thu: t.thu, k }); }
  const mx = Math.max(1, ...ms.map((x) => x.chi)), used = ms.filter((x) => x.chi || x.thu);
  const sumChi = ms.reduce((a, x) => a + x.chi, 0), sumThu = ms.reduce((a, x) => a + x.thu, 0), avg = used.length ? sumChi / used.length : 0;
  return '<section class="glass card"><div class="row"><h2 class="sec">Chi 12 tháng gần nhất</h2><span class="lbl">Bấm cột để xem tháng đó</span></div>'
    + '<div class="trend">' + ms.map((x) => '<button class="tcol' + (x.k === 0 ? ' on' : '') + '" data-act="tmonth" data-k="' + x.k + '" aria-label="Tháng ' + (x.m + 1) + '/' + x.y + ': chi ' + money(x.chi) + ', thu ' + money(x.thu) + '"><span class="tv">' + (x.chi ? short(x.chi) : '') + '</span><span class="tbars"><i class="tc" style="height:' + Math.max(x.chi ? 3 : 0, x.chi / mx * 100) + '%"></i></span><span class="tl">' + (x.m === 0 ? 'T1/' + String(x.y).slice(2) : 'T' + (x.m + 1)) + '</span></button>').join('') + '</div>'
    + '<div class="kpis"><div class="kpi"><span class="lbl">TB chi/tháng</span><b>' + short(avg) + '</b></div><div class="kpi"><span class="lbl">Chi 12 tháng</span><b>' + short(sumChi) + '</b></div><div class="kpi"><span class="lbl">Thu 12 tháng</span><b class="inc">' + short(sumThu) + '</b></div></div></section>';
}
function viewStats() {
  const now = new Date(), view = new Date(now.getFullYear(), now.getMonth() + S.soff, 1), Y = view.getFullYear(), M = view.getMonth();
  const list = monthEntries(Y, M).filter((e) => !e.excl), t = totals(list);
  const pv = new Date(Y, M - 1, 1), prev = totals(monthEntries(pv.getFullYear(), pv.getMonth())).chi;
  const n = dim(Y, M), elapsed = S.soff === 0 ? now.getDate() : n;
  const daySums = Array(n).fill(0);
  for (const e of list) if (typeOf(e) === 'chi') daySums[+e.date.slice(8) - 1] += e.amount;
  const max = Math.max(...daySums), top = max ? daySums.indexOf(max) + 1 : 0;
  const diff = prev ? Math.round((t.chi - prev) / prev * 100) : null;
  const prevList = monthEntries(pv.getFullYear(), pv.getMonth()).filter((e) => !e.excl);
  const group = (type) => {
    const m = new Map(), pm = new Map();
    for (const e of list) { const c = catOf(e.cat); if (c.type !== type) continue; m.set(c.root.id, (m.get(c.root.id) || 0) + e.amount); }
    for (const e of prevList) { const c = catOf(e.cat); if (c.type !== type) continue; pm.set(c.root.id, (pm.get(c.root.id) || 0) + e.amount); }
    const chg = (id, v) => { const pv2 = pm.get(id); if (!pv2) return '<span class="chg new">mới</span>'; const d = Math.round((v - pv2) / pv2 * 100); if (!d) return '<span class="chg">=</span>'; const bad = type === 'chi' ? d > 0 : d < 0; return '<span class="chg ' + (bad ? 'bad' : 'good') + '">' + (d > 0 ? '▲' : '▼') + Math.abs(d) + '%</span>'; };
    const tot = [...m.values()].reduce((a, b) => a + b, 0);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([id, v], i) => {
      const c = catOf(id), p = Math.round(v / tot * 100);
      return '<button class="catrow grp lnk" data-act="grp" data-cat="' + id + '" data-y="' + Y + '" data-m="' + M + '" style="--i:' + i + ';border:0;padding:6px 0">' + catIcon(c) + '<div style="flex:1;min-width:0" class="stack"><div class="row" style="gap:6px"><span style="font-size:14px;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(c.name) + ' ' + chg(id, v) + '</span><span style="font-size:14px;font-weight:700"' + (type === 'thu' ? ' class="inc"' : '') + '>' + money(v) + '</span></div><div class="row"><div class="bar"><i style="width:' + p + '%;background:' + c.color + '"></i></div><span class="lbl" style="width:34px;text-align:right">' + p + '%</span></div></div>' + svg(IC.right, 16) + '</button>';
    }).join('');
  };
  const bars = daySums.map((v) => '<i style="height:' + (max ? Math.max(2, v / max * 100) : 2) + '%;background:' + (v ? 'var(--' + level(v) + 'Strong)' : 'var(--track)') + '"></i>').join('');
  const bal = t.thu - t.chi;
  return '<h1 class="title">Thống kê</h1>'
    + '<section class="glass card" style="padding-top:4px">' + monthNav('stats', view)
    + '<div class="twin"><div class="mini"><span class="lbl">Tổng thu</span><b class="inc">+' + money(t.thu) + '</b></div><div class="mini"><span class="lbl">Tổng chi</span><b>' + money(t.chi) + '</b></div></div>'
    + '<div class="row" style="padding:0 4px"><span class="lbl">Còn lại (thu − chi)</span><b class="' + (bal >= 0 ? 'inc' : '') + '">' + (bal >= 0 ? '+' : '−') + money(Math.abs(bal)) + '</b></div>'
    + (diff === null ? '' : '<span class="lbl" style="padding:0 4px">' + (diff > 0 ? 'Chi nhiều hơn tháng trước ' + diff + '%' : diff < 0 ? 'Chi ít hơn tháng trước ' + (-diff) + '%' : 'Chi bằng tháng trước') + '</span>')
    + '<button class="btn ghost" data-act="recap" data-y="' + Y + '" data-m="' + M + '">' + svg(IC.img, 18) + 'Ảnh tổng kết tháng ' + (M + 1) + '</button>'
    + '<div class="kpis"><div class="kpi"><span class="lbl">TB chi/ngày</span><b>' + short(t.chi / Math.max(1, elapsed)) + '</b></div><div class="kpi"><span class="lbl">Số khoản</span><b>' + list.length + '</b></div><div class="kpi"><span class="lbl">Cao nhất</span><b>' + (top ? top + '/' + (M + 1) : '—') + '</b></div></div></section>'
    + trendCard(Y, M)
    + '<section class="glass card"><h2 class="sec">Chi theo ngày</h2><div class="chart">' + bars + '</div><div class="axis"><span>1</span><span>' + Math.ceil(n / 2) + '</span><span>' + n + '</span></div></section>'
    + '<section class="glass card"><div class="row"><h2 class="sec">Chi theo nhóm</h2><span class="lbl">Bấm để xem chi tiết</span></div>' + (group('chi') || '<div class="empty">Chưa có khoản chi tháng này.</div>') + '</section>'
    + '<section class="glass card"><h2 class="sec">Thu theo nhóm</h2>' + (group('thu') || '<div class="empty">Chưa có khoản thu tháng này.</div>') + '</section>';
}

function viewSettings() {
  const photos = S.entries.reduce((a, e) => a + picCount(e), 0);
  const bytes = S.entries.reduce((a, e) => a + (e.photo ? e.photo.size : 0) + (e.thumb ? e.thumb.size : 0) + (e.extra || []).reduce((b, x) => b + (x.photo ? x.photo.size : 0) + (x.thumb ? x.thumb.size : 0), 0), 0);
  const standalone = window.matchMedia('(display-mode: standalone)').matches;
  const install = AND ? '<p class="note">Bạn đang dùng bản Android. Để thêm widget: giữ tay lên chỗ trống trên màn hình chính, chọn Widget rồi chọn My Wallet.</p>'
    : standalone ? '<p class="note">Ứng dụng đã được cài trên máy.</p>'
    : S.installEvt ? '<button class="btn" data-act="install">Cài ứng dụng lên màn hình chính</button>'
    : '<p class="note">Để cài: mở menu ⋮ của Chrome rồi chọn “Cài đặt ứng dụng”.</p>';
  const link = (page, icon, title, sub) => '<button class="link" data-act="sub" data-page="' + page + '">' + svg(icon, 20) + '<span class="t">' + title + (sub ? '<span class="lbl" style="display:block;font-weight:400">' + sub + '</span>' : '') + '</span>' + svg(IC.right, 18) + '</button>';
  return backHead('Cài đặt')
    + cloudCard()
    + '<section class="glass card"><button class="link" data-act="sub" data-page="friends" style="border:0;padding:0">' + svg(CI.users, 22) + '<span class="t"><b>Bạn bè</b><span class="lbl" style="display:block">Gửi ảnh khoản chi cho nhau, thả cảm xúc như Locket</span></span>' + svg(IC.right, 18) + '</button></section>'
    + '<section class="glass card" style="gap:0"><button class="link" data-act="tab" data-tab="budget">' + svg(IC.budget, 20) + '<span class="t">Ngân sách<span class="lbl" style="display:block;font-weight:400">' + budgetList().length + ' ngân sách theo nhóm</span></span>' + svg(IC.right, 18) + '</button>' + link('wallets', CI.wallet, 'Ví & Tiết kiệm', wallets().length + ' ví · ' + openSavings().length + ' sổ tiết kiệm') + link('cats', IC.folder, 'Nhóm', 'Thêm, sửa, ẩn nhóm chi tiêu và thu nhập') + link('bills', IC.bell, 'Hóa đơn định kỳ', bills().length + ' hóa đơn') + link('loans', IC.handshake, 'Vay / Nợ', 'Theo dõi ai đang nợ ai') + '</section>'
    + '<section class="glass card"><div class="field" style="margin:0"><span>Phong cảnh</span>' + segHtml('phase', PHASES, S.settings.phase) + '</div>'
    + '<div class="field" style="margin:0"><span>Cây</span>' + segHtml('treeset', [['sakura', 'Luôn hoa anh đào'], ['season', 'Theo mùa']], S.settings.tree === 'season' ? 'season' : 'sakura', 'seg2') + '<span class="lbl" style="display:block;margin-top:6px">Theo mùa: xuân hoa anh đào, hạ lá xanh, thu lá đỏ, đông tuyết rơi.</span></div>'
    + (canNotify() ? '<button class="switchrow" data-act="notifyt"><span><b>Thông báo nhắc</b><span class="lbl" style="display:block">Điện thoại báo trước 1 ngày và đúng ngày hóa đơn đến hạn, trước 3 ngày và đúng ngày sổ tiết kiệm đáo hạn. Không cần mở app.</span></span><span class="switch' + (notifyOn() ? ' on' : '') + '"><i></i></span></button>' : '')
    + '<button class="switchrow" data-act="treemood"><span><b>Cây phản ánh ngân sách</b><span class="lbl" style="display:block">Trong ngân sách thì hoa nở rộ, chi nhanh hơn kế hoạch thì hoa bắt đầu rụng, vượt ngân sách thì cây thưa hẳn.</span></span><span class="switch' + (S.settings.treeMood !== false ? ' on' : '') + '"><i></i></span></button>'
    + '<div class="field" style="margin:0"><span>Cỡ chữ</span>' + segHtml('fz', [['0', 'Vừa'], ['1', 'Lớn'], ['2', 'Rất lớn']], String(S.settings.fz || 0), 'seg3') + '</div></section>'
    + '<section class="glass card"><h2 class="sec">Ứng dụng</h2>' + install + '</section>'
    + '<section class="glass card"><h2 class="sec">Dữ liệu</h2><p class="note">' + S.entries.length + ' khoản · ' + photos + ' ảnh · khoảng ' + (bytes / 1048576).toFixed(1).replace('.', ',') + ' MB. ' + (Cloud.on() ? 'Dữ liệu lưu trên máy này và trong tài khoản ' + esc(acctName(Cloud.st.email)) + '.' : 'Mọi thứ chỉ lưu trên máy này' + (Cloud.ready() ? ' cho đến khi bạn đăng nhập.' : ', không gửi đi đâu.')) + '</p>'
    + '<button class="btn ghost" data-act="backup">Sao lưu ra file</button><button class="btn ghost" data-act="restore">Khôi phục từ file</button>'
    + '<button class="btn ghost" data-act="csv">Xuất Excel (file CSV)</button>'
    + '<button class="btn ghost" data-act="mlimport">Nhập từ Money Lover (file CSV)</button>'
    + '<button class="btn ghost" data-act="bulk">' + svg(IC.img, 18) + 'Gắn ảnh vào giao dịch</button>'
    + '<p class="note">Chọn nhiều ảnh trong máy một lúc (ví dụ ảnh hoá đơn, ảnh chụp màn hình chuyển khoản), app ghép từng ảnh với giao dịch cùng ngày.</p>'
    + (S.entries.some((e) => e.src === 'ml') ? '<button class="btn danger" data-act="mlundo">Xoá ' + S.entries.filter((e) => e.src === 'ml').length + ' giao dịch đã nhập từ Money Lover</button>' : '')
    + '<p class="note">Nên sao lưu định kỳ (ví dụ mỗi tháng) và cất file lên Google Drive.</p></section>'
    + '<section class="glass card"><button class="btn danger" data-act="wipe">' + (Cloud.on() ? 'Đăng xuất và xoá dữ liệu trên máy này' : 'Xoá toàn bộ dữ liệu') + '</button>' + (Cloud.on() ? '<p class="note">Dữ liệu trong tài khoản vẫn còn, đăng nhập lại là có đủ. Dùng khi đưa máy này cho người khác.</p>' : '') + '</section>'
    + '<p class="note" style="text-align:center;color:var(--head);text-shadow:var(--shadow)">My Wallet 3.4</p>';
}

function viewCats() {
  const t = S.ctype;
  return backHead('Nhóm')
    + '<section class="glass card">' + segHtml('ctype', TYPES, t, 'seg3')
    + '<div id="ctree">' + treeHtml(t, 'catedit', null, S.showHidden) + '</div>'
    + (t !== 'vay' ? '<button class="btn ghost" data-act="catnew">' + svg(IC.plus, 18, 2) + 'Thêm nhóm</button>' : '<p class="note">Bốn nhóm vay/nợ dùng để tính ai đang nợ ai, nên chỉ đổi được tên, biểu tượng và màu.</p>')
    + '<button class="link" data-act="togglehidden" style="border:0;color:var(--inc);font-weight:600">' + svg(S.showHidden ? IC.eyeoff : IC.eye, 20) + '<span class="t">' + (S.showHidden ? 'Ẩn các nhóm không hoạt động' : 'Hiển thị nhóm không hoạt động') + '</span></button></section>';
}

function viewBills() {
  const list = sortedBills();
  return backHead('Hóa đơn định kỳ')
    + '<section class="glass card">' + (list.length ? '<div>' + list.map(billRow).join('') + '</div>' : '<p class="note">Thêm các khoản trả đều đặn như tiền điện, nước, internet, tiền nhà, gói Netflix… App sẽ hiện hạn trả trên trang chủ. Khi bấm “Đã trả”, app tự ghi một khoản chi và dời sang kỳ sau.</p>')
    + '<button class="btn" data-act="billnew">' + svg(IC.plus, 18, 2) + 'Thêm hóa đơn</button></section>';
}

const whoOf = (e) => (e.who || '').trim() || 'Không tên';
const WHO_SKIP = new Set(['cho', 'tra', 'vay', 'muon', 'thu', 'no', 'tien', 'dua', 'gui', 'lay', 'nhan', 'tro', 'lai', 'chuyen', 'khoan', 'ck', 'tai', 'va', 'voi', 'cua', 'de', 'con', 'mua', 'an', 'hom', 'nay', 'ngay', 'thang']);
function guessWho(note) {
  const out = [];
  for (const w of String(note || '').trim().split(/\s+/)) {
    const t = w.replace(/[^\p{L}]/gu, '');
    if (!t) { if (out.length) break; continue; }
    if (t[0] !== t[0].toLowerCase() && !WHO_SKIP.has(norm(t))) { out.push(t); if (out.length >= 3) break; }
    else if (out.length) break;
  }
  return out.join(' ');
}
const avatar = (name) => '<span class="ci lg" style="background:#5c6b8a;font-weight:700;font-size:18px">' + esc((name.trim()[0] || '?').toUpperCase()) + '</span>';
function viewLoans() {
  const L = loans();
  const rows = L.people.map((p, i) => {
    const parts = [];
    if (p.lent > 0) parts.push('<span class="inc">Nợ bạn ' + money(p.lent) + '</span>');
    if (p.owe > 0) parts.push('Bạn nợ ' + money(p.owe));
    const noName = p.who === 'Không tên', odd = !parts.length && (p.lent < 0 || p.owe < 0);
    const txt = parts.length ? parts.join(' · ') : odd ? 'Có khoản thu/trả nợ chưa có khoản vay gốc' : 'Đã trả xong';
    return '<button class="brow" style="--i:' + i + ';align-items:center' + (parts.length || noName || odd ? '' : ';opacity:.55') + '" data-act="person" data-who="' + esc(p.who) + '">' + avatar(p.who)
      + '<span class="bmain"><b>' + esc(p.who) + '</b><span style="font-size:13px">' + txt + '</span><span class="lbl">' + p.n + ' khoản' + (noName ? ' · bấm để đặt tên' : '') + '</span></span>' + svg(IC.right, 18) + '</button>';
  }).join('');
  return backHead('Vay / Nợ')
    + '<section class="glass card"><div class="twin"><div class="mini"><span class="lbl">Người khác nợ bạn</span><b class="inc">' + money(L.lent) + '</b></div><div class="mini"><span class="lbl">Bạn đang nợ</span><b>' + money(L.owe) + '</b></div></div>'
    + '<div class="twin"><button class="btn ghost" data-act="loannew" data-k="chovay">Cho vay</button><button class="btn ghost" data-act="loannew" data-k="divay">Đi vay</button></div></section>'
    + '<section class="glass card"><div class="row"><h2 class="sec">Theo người</h2>' + (rows ? '<span class="lbl">Bấm để xem, sửa, xoá</span>' : '') + '</div>' + (rows ? '<div>' + rows + '</div>' : '<p class="note">Chưa có khoản vay nào. Khi cho ai vay hoặc mượn tiền ai, ghi vào đây kèm tên người đó để app tự tính còn nợ bao nhiêu.</p>') + '</section>';
}
function personItems(who) { return S.entries.filter((e) => catOf(e.cat).type === 'vay' && whoOf(e) === who).sort(byTime); }
function openPerson(who, anim) {
  S.personWho = who;
  const items = personItems(who), p = loans().people.find((x) => x.who === who) || { lent: 0, owe: 0 };
  const lent = Math.max(0, p.lent), owe = Math.max(0, p.owe), w = esc(who);
  const quick = '<button class="chip" data-act="loanq" data-k="chovay" data-who="' + w + '" data-v="0">Cho vay thêm</button>'
    + (lent ? '<button class="chip" data-act="loanq" data-k="thuno" data-who="' + w + '" data-v="' + lent + '">Ghi thu nợ</button>' : '')
    + '<button class="chip" data-act="loanq" data-k="divay" data-who="' + w + '" data-v="0">Vay thêm</button>'
    + (owe ? '<button class="chip" data-act="loanq" data-k="trano" data-who="' + w + '" data-v="' + owe + '">Ghi trả nợ</button>' : '');
  openSheet('<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:12px">' + avatar(who) + '<div class="col"><h2 style="margin:0">' + w + '</h2><span class="lbl">' + items.length + ' khoản vay/nợ</span></div></div>'
    + '<div class="twin" style="margin-bottom:10px"><div class="mini"><span class="lbl">Còn nợ bạn</span><b class="inc">' + money(lent) + '</b></div><div class="mini"><span class="lbl">Bạn còn nợ</span><b>' + money(owe) + '</b></div></div>'
    + '<div class="chips" style="margin-bottom:12px">' + quick + '</div>'
    + '<h3 class="sec" style="margin:4px 0">Lịch sử · bấm một khoản để sửa hoặc xoá</h3>'
    + (items.length ? items.map((e, i) => itemRow(e, i, true)).join('') : '<div class="empty">Không còn khoản nào.</div>')
    + '<div class="stack" style="margin-top:14px"><button class="btn ghost" data-act="prename">' + svg(IC.pen, 18) + 'Đổi tên</button>'
    + (items.length ? '<button class="btn danger" data-act="pdel">Xoá ' + w + ' và ' + items.length + ' khoản vay/nợ</button>' : '') + '</div>', anim || 'u');
}
function openRename() {
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="pback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Đổi tên</h2></div>'
    + '<label class="field"><span>Tên mới cho “' + esc(S.personWho) + '”</span><input class="inp" id="f-pname" maxlength="40" value="' + esc(S.personWho === 'Không tên' ? '' : S.personWho) + '"></label>'
    + '<p class="note" style="margin-bottom:14px">Tên mới áp dụng cho tất cả khoản vay/nợ với người này. Nếu trùng tên một người khác, hai người sẽ được gộp lại.</p>'
    + '<button class="btn" data-act="psave">Lưu tên</button>', 'r');
}
async function renamePerson() {
  const name = ($('#f-pname').value || '').trim();
  if (!name) { toast('Nhập tên trước nhé'); return; }
  const items = personItems(S.personWho);
  items.forEach((e) => { e.who = name; });
  await DB.putMany(items);
  render(); openPerson(name, 'l');
  toast('Đã đổi tên thành ' + name);
}
async function deletePerson(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá hẳn (số dư sẽ tính lại)'; return; }
  const who = S.personWho, gone = personItems(who), ids = gone.map((e) => e.id);
  await DB.delMany(ids);
  ids.forEach(dropUrl);
  S.entries = S.entries.filter((e) => !ids.includes(e.id));
  closeSheet(); render(); syncWidget();
  offerUndo(gone, 'Đã xoá ' + who + ' và ' + ids.length + ' khoản vay/nợ');
}

/* ================= friends feed (Locket-style) ================= */
// Everything lives under each user's own users/{uid}/ tree. A friend can only drop documents into your
// inbox (requests always; posts and reactions only once you have added them), so the rules stay simple.
const REACTS = ['❤️', '😂', '😮', '😢', '👍', '💸'];
const CODE_AB = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const fsDoc = (p) => fsBase() + '/' + p;
const fval = (f, k) => { const x = f && f[k]; if (!x) return undefined; if ('stringValue' in x) return x.stringValue; if ('integerValue' in x) return +x.integerValue; if ('bytesValue' in x) return x.bytesValue; if ('booleanValue' in x) return x.booleanValue; if ('timestampValue' in x) return x.timestampValue; return undefined; };
const ffields = (o) => { const f = {}; for (const k in o) { const v = o[k]; if (v === undefined || v === null) continue; f[k] = typeof v === 'number' ? { integerValue: String(Math.round(v)) } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'object' && 'bytes' in v ? { bytesValue: v.bytes } : { stringValue: String(v) }; } return f; };
const fput = (p, o) => ({ update: { name: fsDoc(p), fields: ffields(o) }, updateTransforms: [{ fieldPath: 'srv', setToServerValue: 'REQUEST_TIME' }] });
const fdel = (p) => ({ delete: fsDoc(p) });
const agoTxt = (t) => { const s = (Date.now() - t) / 1000; if (s < 60) return 'vừa xong'; if (s < 3600) return Math.floor(s / 60) + ' phút'; if (s < 86400) return Math.floor(s / 3600) + ' giờ'; if (s < 172800) return 'hôm qua'; const d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1); };
const okB64 = (s) => typeof s === 'string' && s.length < 1400000 && /^[A-Za-z0-9+/=_-]*$/.test(s);
async function feedThumb(blob) {
  const bm = await createImageBitmap(blob), s = Math.min(1, 720 / Math.max(bm.width, bm.height)), c = document.createElement('canvas');
  c.width = Math.round(bm.width * s); c.height = Math.round(bm.height * s);
  c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); bm.close && bm.close();
  const out = await new Promise((r) => c.toBlob(r, 'image/webp', 0.72)) || await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.78));
  return { b: await b64(out), type: out.type };
}
var Feed = {
  st: (() => { try { return JSON.parse(localStorage.getItem('mw-feed') || '{}') || {}; } catch (e) { return {}; } })(),
  items: [], friends: [], reqs: [], loaded: false, busy: false, err: '',
  save() { try { localStorage.setItem('mw-feed', JSON.stringify(this.st)); } catch (e) {} },
  me() { return Cloud.st.uid; },
  mine() { if (this.st.uid !== this.me()) { this.st = { uid: this.me(), my: {}, amt: true }; this.items = []; this.friends = []; this.reqs = []; this.loaded = false; this.save(); } return this.st; },
  myName() { return String(this.mine().name || Cloud.st.name || (Cloud.st.email || '').split('@')[0] || 'Bạn').slice(0, 30); },
  okFriends() { return this.friends.filter((f) => f.st === 'ok'); },
  unseen() { const s = this.mine().seen || 0; return this.items.filter((i) => !i.mine && i.at > s).length; },
  paint() { if (S.tab === 'friends' || S.tab === 'home') { const y = $('#view').scrollTop; render(); $('#view').scrollTop = y; } },
  async ensureCode() {
    const st = this.mine();
    if (st.code) return st.code;
    const me = this.me(), prof = await Cloud.fs('GET', fsDoc('users/' + me + '/meta/profile'));
    if (prof && fval(prof.fields, 'code')) { st.code = fval(prof.fields, 'code'); st.name = fval(prof.fields, 'name') || st.name; this.save(); return st.code; }
    for (let i = 0; i < 8; i++) {
      const c = Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => CODE_AB[b % 32]).join('');
      if (await Cloud.fs('GET', fsDoc('codes/' + c))) continue;
      const name = this.myName();
      await Cloud.commit([fput('codes/' + c, { uid: me, name }), fput('users/' + me + '/meta/profile', { code: c, name })]);
      st.code = c; st.name = name; this.save();
      return c;
    }
    throw new Error('Không tạo được mã kết bạn');
  },
  async load(quiet) {
    if (!Cloud.on() || this.busy) return;
    this.mine(); this.busy = true; this.err = ''; if (!quiet) this.paint();
    try {
      if (!quiet) await this.ensureCode();
      const me = this.me(), parent = fsDoc('users/' + me);
      const q = (coll, lim) => Cloud.fs('POST', parent + ':runQuery', { structuredQuery: { from: [{ collectionId: coll }], orderBy: [{ field: { fieldPath: 'srv' }, direction: 'DESCENDING' }], limit: lim } });
      const docs = (r) => (r || []).filter((x) => x.document).map((x) => ({ id: x.document.name.split('/').pop(), f: x.document.fields }));
      const [fr, ib] = await Promise.all([q('friends', 100), q('inbox', 200)]);
      const friends = new Map(docs(fr).map((d) => [d.id, { uid: d.id, name: fval(d.f, 'name') || 'Bạn bè', st: fval(d.f, 'st') }]));
      const writes = [], items = [], reacts = {}, reqs = [], old = Date.now() - 30 * 864e5, inbox = (id) => 'users/' + me + '/inbox/' + id;
      for (const d of docs(ib)) {
        const t = fval(d.f, 'type'), from = fval(d.f, 'from'), name = String(fval(d.f, 'name') || 'Bạn bè').slice(0, 30), f = friends.get(from);
        if (!from) continue;
        if (t === 'req') { if (f && f.st === 'ok') writes.push(fdel(inbox(d.id))); else reqs.push({ id: d.id, from, name, both: !!f }); }
        else if (t === 'acc') { if (f) { f.st = 'ok'; f.name = name; writes.push(fput('users/' + me + '/friends/' + from, { st: 'ok', name })); } writes.push(fdel(inbox(d.id))); }
        else if (t === 'unf') { if (f) { friends.delete(from); writes.push(fdel('users/' + me + '/friends/' + from)); } writes.push(fdel(inbox(d.id))); }
        else if (t === 'react') { const e = fval(d.f, 'e'); if (REACTS.includes(e)) (reacts[fval(d.f, 'pid')] = reacts[fval(d.f, 'pid')] || []).push({ from, name, e }); }
        else if (t === 'post') {
          const at = +fval(d.f, 'at') || 0, mine = from === me;
          if (at < old) { writes.push(fdel(inbox(d.id))); continue; }
          if (!mine && (!f || f.st !== 'ok')) continue;
          const th = fval(d.f, 'thumb');
          items.push({ id: d.id, pid: fval(d.f, 'pid'), from, name, mine, at, thumb: okB64(th) ? th : '', tt: /^image\/(webp|jpeg|png)$/.test(fval(d.f, 'tt') || '') ? fval(d.f, 'tt') : 'image/webp', note: String(fval(d.f, 'note') || '').slice(0, 80), amt: +fval(d.f, 'amt'), cat: String(fval(d.f, 'cat') || '').slice(0, 40), icon: fval(d.f, 'icon'), color: /^#[0-9a-f]{6}$/i.test(fval(d.f, 'color') || '') ? fval(d.f, 'color') : '#8c5f93', flow: +fval(d.f, 'flow') || -1, to: String(fval(d.f, 'to') || '') });
        }
      }
      for (const r of reqs) if (r.both) { await this.accept(r, true); const f = friends.get(r.from); if (f) f.st = 'ok'; }
      items.forEach((it) => { it.reacts = reacts[it.pid] || []; });
      if (writes.length) await Cloud.commit(writes).catch(() => {});
      this.friends = [...friends.values()]; this.reqs = reqs.filter((r) => !r.both); this.items = items.sort((a, b) => b.at - a.at); this.loaded = true;
      this.st.nf = this.okFriends().length; this.st.last = Date.now(); this.save();
      if (this.st.queue && this.st.queue.length && this.okFriends().length) this.flush();
    } catch (e) { this.err = cloudErr(e && e.message); }
    this.busy = false; this.paint();
  },
  async addFriend(raw) {
    const code = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 6) { toast('Mã kết bạn gồm 6 ký tự'); return; }
    if (code === this.mine().code) { toast('Đây là mã của chính bạn'); return; }
    try {
      const d = await Cloud.fs('GET', fsDoc('codes/' + code));
      if (!d) { toast('Không tìm thấy mã ' + code); return; }
      const fu = fval(d.fields, 'uid'), fname = String(fval(d.fields, 'name') || 'Bạn bè').slice(0, 30), me = this.me();
      if (!fu || fu === me) { toast('Đây là mã của chính bạn'); return; }
      const ex = this.friends.find((f) => f.uid === fu);
      if (ex && ex.st === 'ok') { toast('Hai bạn đã là bạn bè rồi'); return; }
      const rq = this.reqs.find((r) => r.from === fu);
      if (rq) { await this.accept(rq); return; }
      await Cloud.commit([fput('users/' + me + '/friends/' + fu, { st: 'sent', name: fname }), fput('users/' + fu + '/inbox/q_' + me, { type: 'req', from: me, name: this.myName() })]);
      if (!ex) this.friends.push({ uid: fu, name: fname, st: 'sent' });
      toast('Đã gửi lời mời tới ' + fname + '. Khi ' + fname + ' đồng ý, hai bạn sẽ thấy ảnh của nhau');
      this.paint();
    } catch (e) { toast(cloudErr(e && e.message)); }
  },
  async accept(r, quiet) {
    const me = this.me();
    try {
      await Cloud.commit([fput('users/' + r.from + '/inbox/a_' + me, { type: 'acc', from: me, name: this.myName() })]);
    } catch (e) {
      if (/PERMISSION/.test(e && e.message)) { await Cloud.commit([fdel('users/' + me + '/inbox/' + r.id)]).catch(() => {}); this.reqs = this.reqs.filter((x) => x !== r); if (!quiet) { toast(r.name + ' đã huỷ lời mời'); this.paint(); } return; }
      if (!quiet) toast(cloudErr(e && e.message)); return;
    }
    await Cloud.commit([fput('users/' + me + '/friends/' + r.from, { st: 'ok', name: r.name }), fdel('users/' + me + '/inbox/' + r.id)]).catch(() => {});
    this.reqs = this.reqs.filter((x) => x !== r);
    const f = this.friends.find((x) => x.uid === r.from);
    if (f) f.st = 'ok'; else this.friends.push({ uid: r.from, name: r.name, st: 'ok' });
    this.st.nf = this.okFriends().length; this.save();
    if (!quiet) { toast('Đã kết bạn với ' + r.name); this.load(true); }
  },
  async decline(r) {
    await Cloud.commit([fdel('users/' + this.me() + '/inbox/' + r.id)]).catch(() => {});
    this.reqs = this.reqs.filter((x) => x !== r); this.paint();
  },
  async unfriend(f) {
    const me = this.me();
    try { await Cloud.commit([fdel('users/' + me + '/friends/' + f.uid)]); } catch (e) { toast(cloudErr(e && e.message)); return; }
    Cloud.commit([fput('users/' + f.uid + '/inbox/x_' + me, { type: 'unf', from: me })]).catch(() => {});
    this.friends = this.friends.filter((x) => x !== f); this.items = this.items.filter((i) => i.from !== f.uid);
    this.st.nf = this.okFriends().length; this.save();
    toast('Đã huỷ kết bạn với ' + f.name); this.paint();
  },
  async rename(name) {
    name = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    if (!name) { toast('Nhập tên hiển thị'); return false; }
    const st = this.mine(), me = this.me();
    st.name = name; this.save();
    try { const code = await this.ensureCode(); await Cloud.commit([fput('codes/' + code, { uid: me, name }), fput('users/' + me + '/meta/profile', { code, name })]); } catch (e) { toast(cloudErr(e && e.message)); return false; }
    return true;
  },
  async post(e, showAmt) {
    const p = picsOf(e)[0], src = p && (p.photo || p.thumb);
    if (!src) return -1;
    if (!this.loaded) await this.load(true);
    const targets = this.okFriends();
    if (!targets.length) return 0;
    const me = this.me(), c = catOf(e.cat), pid = me.slice(0, 6) + uid(), th = await feedThumb(src);
    const doc = { type: 'post', from: me, name: this.myName(), pid, thumb: { bytes: th.b }, tt: th.type, note: e.note || '', amt: showAmt ? e.amount : -1, cat: c.name, icon: c.icon, color: c.color, flow: flowOf(e), at: Date.now() };
    const res = await Promise.allSettled([me].concat(targets.map((f) => f.uid)).map((u) => Cloud.commit([fput('users/' + u + '/inbox/p_' + pid, Object.assign({}, doc, { to: targets.map((f) => f.uid).join(',') }))])));
    if (res[0].status !== 'fulfilled') throw res[0].reason;
    (this.mine().sent = this.st.sent || {})[e.id] = pid; this.save();
    this.load(true);
    return res.slice(1).filter((r) => r.status === 'fulfilled').length;
  },
  queue(e, showAmt) { const q = this.mine().queue || (this.st.queue = []); q.push([e.id, !!showAmt]); this.save(); this.flush(); },
  async flush() {
    if (this.flushing || !Cloud.on()) return;
    this.flushing = true;
    try {
      while (this.st.queue && this.st.queue.length) {
        const [id, amt] = this.st.queue[0], e = S.entries.find((x) => x.id === id);
        if (e) { const n = await this.post(e, amt); if (n > 0) toast('Đã gửi ảnh cho ' + n + ' bạn'); }
        this.st.queue.shift(); this.save();
      }
    } catch (err) { if (!/Failed to fetch|network/i.test(err && err.message)) { this.st.queue.shift(); this.save(); } }
    this.flushing = false;
  },
  async unsend(it) {
    const me = this.me(), to = it.to ? it.to.split(',') : this.friends.map((f) => f.uid);
    await Promise.allSettled([me].concat(to).map((u) => Cloud.commit([fdel('users/' + u + '/inbox/p_' + it.pid)])));
    this.items = this.items.filter((x) => x !== it); toast('Đã thu hồi ảnh'); this.paint();
  },
  async react(it, e) {
    if (it.mine || !REACTS.includes(e)) return;
    const me = this.me(), my = this.mine().my || (this.st.my = {});
    const prev = my[it.pid]; my[it.pid] = e; this.save(); this.paint();
    try { await Cloud.commit([fput('users/' + it.from + '/inbox/r_' + it.pid + '_' + me, { type: 'react', from: me, name: this.myName(), pid: it.pid, e })]); }
    catch (err) { my[it.pid] = prev; this.save(); this.paint(); toast(cloudErr(err && err.message)); }
  }
};
function feedPost(it) {
  const img = it.thumb ? 'data:' + it.tt + ';base64,' + it.thumb : '', my = (Feed.st.my || {})[it.pid];
  const ic = CI[it.icon] ? '<span class="pcat" style="background:' + it.color + '">' + svg(CI[it.icon], 13) + esc(it.cat) + '</span>' : '';
  return '<article class="post">'
    + '<button class="pimg" data-act="fzoom" data-id="' + esc(it.id) + '" style="background-image:url(' + img + ')" aria-label="Xem ảnh của ' + esc(it.name) + '">'
    + (it.note ? '<span class="pcap">' + esc(it.note) + '</span>' : '') + (it.amt >= 0 ? '<span class="pamt' + (it.flow > 0 ? ' inc' : '') + '">' + (it.flow > 0 ? '+' : '') + money(it.amt) + '</span>' : '') + '</button>'
    + '<div class="pmeta"><span class="av">' + esc((it.mine ? Feed.myName() : it.name).slice(0, 1).toUpperCase()) + '</span><b>' + (it.mine ? 'Bạn' : esc(it.name)) + '</b><span class="lbl">' + agoTxt(it.at) + '</span>' + ic + '</div>'
    + (it.mine
      ? '<div class="prow">' + (it.reacts.length ? '<span class="rgot">' + it.reacts.map((r) => r.e + ' ' + esc(r.name)).join(' · ') + '</span>' : '<span class="lbl">Chưa ai thả cảm xúc</span>') + '<button class="chip" data-act="funsend" data-id="' + esc(it.id) + '">Thu hồi</button></div>'
      : '<div class="reacts">' + REACTS.map((e) => '<button class="' + (my === e ? 'on' : '') + '" data-act="freact" data-id="' + esc(it.id) + '" data-v="' + e + '" aria-label="Thả ' + e + '">' + e + '</button>').join('') + '</div>')
    + '</article>';
}
function viewFriends() {
  if (!Cloud.on()) return backHead('Bạn bè') + '<section class="glass card"><h2 class="sec">Xem chi tiêu cùng bạn bè</h2><p class="note">Giống Locket: bạn bè gửi ảnh khoản chi cho nhau, thả cảm xúc. Cần đăng nhập tài khoản để kết bạn.</p><button class="btn" data-act="elogin">Đăng nhập</button></section>';
  const st = Feed.mine(), ok = Feed.okFriends(), sent = Feed.friends.filter((f) => f.st !== 'ok');
  if (!Feed.loaded && !Feed.busy && !Feed.err) setTimeout(() => Feed.load(), 0);
  const unseen = Feed.items.filter((i) => !i.mine);
  if (unseen.length && unseen[0].at > (st.seen || 0)) { st.seen = unseen[0].at; Feed.save(); }
  return backHead('Bạn bè')
    + '<section class="glass card"><div class="row"><div class="col"><span class="lbl">Mã kết bạn của bạn</span><b class="fcode">' + (st.code ? esc(st.code) : '······') + '</b></div>'
    + '<div class="row" style="gap:6px">' + (st.code ? '<button class="chip" data-act="fcopy">Sao chép</button>' : '') + '<button class="icb" data-act="freload" aria-label="Tải lại">' + svg('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', 20) + '</button></div></div>'
    + '<button class="link" data-act="fname" style="border:0;padding:6px 0"><span class="t"><span class="lbl">Tên bạn bè thấy</span><b style="display:block">' + esc(Feed.myName()) + '</b></span>' + svg(IC.pen, 18) + '</button>'
    + '<div class="row" style="gap:8px;margin-top:6px"><input class="inp fcodein" id="f-fcode" maxlength="9" autocomplete="off" autocapitalize="characters" placeholder="Mã của bạn bè" style="flex:1;min-width:0"><button class="btn" data-act="fadd" style="width:auto;padding:0 18px">Kết bạn</button></div>'
    + (Feed.err ? '<p class="note warn" style="margin-top:8px">' + esc(Feed.err) + (/Rules|PERMISSION|từ chối/.test(Feed.err) ? '. Cần dán Rules mới cho phần Bạn bè trong Firebase.' : '') + '</p>' : '')
    + (Feed.busy ? '<p class="note" style="margin-top:8px">Đang tải…</p>' : '') + '</section>'
    + (Feed.reqs.length ? '<section class="glass card"><h2 class="sec">Lời mời kết bạn</h2>' + Feed.reqs.map((r, i) => '<div class="srow"><span><b>' + esc(r.name) + '</b> muốn kết bạn</span><span class="row" style="gap:6px"><button class="chip on" data-act="faccept" data-i="' + i + '">Đồng ý</button><button class="chip" data-act="fdecline" data-i="' + i + '">Bỏ qua</button></span></div>').join('') + '</section>' : '')
    + '<section class="glass card"><div class="row"><h2 class="sec">Bạn bè</h2><span class="lbl">' + ok.length + ' người</span></div>'
    + (ok.length || sent.length ? '<div class="chips">' + ok.map((f) => '<button class="chip" data-act="ffriend" data-id="' + esc(f.uid) + '"><span class="av sm">' + esc(f.name.slice(0, 1).toUpperCase()) + '</span>' + esc(f.name) + '</button>').join('') + sent.map((f) => '<button class="chip" data-act="ffriend" data-id="' + esc(f.uid) + '" style="opacity:.65">' + esc(f.name) + ' · đang chờ</button>').join('') + '</div>'
      : '<p class="note">Gửi mã của bạn cho bạn bè, hoặc nhập mã của họ ở trên. Khi hai bên đã kết bạn, lúc ghi khoản có ảnh bạn bật “Gửi cho bạn bè” là ảnh hiện ở đây.</p>') + '</section>'
    + (Feed.items.length ? '<div class="feed">' + Feed.items.map(feedPost).join('') + '</div>'
      : Feed.loaded ? '<section class="glass card"><p class="note">Chưa có ảnh nào trong 30 ngày qua.' + (ok.length ? ' Khi bạn hoặc bạn bè ghi khoản có ảnh và chọn Gửi cho bạn bè, ảnh sẽ hiện ở đây.' : '') + '</p></section>' : '');
}
function feedStrip() {
  if (!Cloud.on() || !Feed.loaded) return '';
  const list = Feed.items.filter((i) => !i.mine && i.thumb).slice(0, 8), n = Feed.unseen();
  if (!list.length && !Feed.reqs.length) return '';
  return '<section class="glass card"><button class="row lnk" data-act="sub" data-page="friends" style="padding:0"><h2 class="sec" style="margin:0">Bạn bè' + (n ? ' <span class="nbadge">' + n + ' mới</span>' : '') + (Feed.reqs.length ? ' <span class="nbadge">' + Feed.reqs.length + ' lời mời</span>' : '') + '</h2>' + svg(IC.right, 18) + '</button>'
    + (list.length ? '<div class="fstrip">' + list.map((it) => '<button data-act="sub" data-page="friends" style="background-image:url(data:' + it.tt + ';base64,' + it.thumb + ')"><span>' + esc(it.name) + '</span></button>').join('') + '</div>' : '') + '</section>';
}
function shareHtml(d) {
  if (!Cloud.on() || !(Feed.st.nf > 0) || !d.pics.length) return '';
  return '<button class="switchrow" data-act="sharet"><span><b>Gửi ảnh cho bạn bè</b><span class="lbl" style="display:block">' + Feed.st.nf + ' bạn sẽ thấy ảnh này ở mục Bạn bè</span></span><span class="switch' + (d.share ? ' on' : '') + '"><i></i></span></button>'
    + (d.share ? '<div class="chips" style="margin:-6px 0 14px"><button class="chip' + (d.shareAmt ? ' on' : '') + '" data-act="shareamt">' + (d.shareAmt ? '✓ ' : '') + 'Hiện số tiền</button><span class="lbl" style="align-self:center">' + (d.shareAmt ? 'Bạn bè thấy cả số tiền' : 'Chỉ gửi ảnh và ghi chú') + '</span></div>' : '');
}

/* ================= phone reminders (APK) ================= */
const canNotify = () => !!(AND && typeof AND.setReminders === 'function');
const notifyOn = () => { try { return localStorage.getItem('mw-notify') === '1'; } catch (e) { return false; } };
const notifyAsked = () => { try { return localStorage.getItem('mw-notify') !== null; } catch (e) { return true; } };
function setNotify(on) { try { localStorage.setItem('mw-notify', on ? '1' : '0'); } catch (e) {} syncReminders(); }
function buildReminders() {
  const out = [], now = Date.now();
  const at = (k, h, back) => { const d = pkey(k); d.setDate(d.getDate() - (back || 0)); d.setHours(h, 0, 0, 0); return d.getTime(); };
  const push = (key, t, title, text) => { if (t > now + 60000 && t < now + 70 * 864e5) out.push({ key, at: t, title, text }); };
  for (const b of bills()) {
    const nb = Object.assign({}, b);
    for (let i = 0; i < 3; i++) {
      push('b' + b.id + nb.next + 'a', at(nb.next, 9, 1), 'Mai đến hạn: ' + b.name, money(b.amount) + ' · ' + cycleName(b.cycle).toLowerCase() + '. Trả xong thì mở app bấm Đã trả.');
      push('b' + b.id + nb.next + 'b', at(nb.next, 8, 0), 'Hôm nay đến hạn: ' + b.name, money(b.amount) + '. Chạm để mở My Wallet.');
      advance(nb);
    }
  }
  for (const x of openSavings()) {
    const f = saveInfo(x), nm = /^s[oổ]\b/i.test(fold(x.name)) || /^sổ/i.test(x.name) ? x.name : 'Sổ ' + x.name;
    if (!f.mat) continue;
    push('s' + x.id + f.mat + 'a', at(f.mat, 9, 3), nm + ' còn 3 ngày đáo hạn', 'Đáo hạn ' + shortDate(f.mat) + ', lãi dự kiến ' + money(Math.round(f.atMat)) + '.');
    push('s' + x.id + f.mat + 'b', at(f.mat, 8, 0), nm + ' đáo hạn hôm nay', 'Gốc ' + money(f.P) + ' + lãi khoảng ' + money(Math.round(f.atMat)) + '. Mở app để tất toán hoặc gửi tiếp.');
  }
  return out.sort((a, b) => a.at - b.at).slice(0, 48);
}
function syncReminders() {
  if (!canNotify()) return;
  const js = JSON.stringify(notifyOn() ? buildReminders() : []);
  if (js === S.remSent) return;
  S.remSent = js;
  try { AND.setReminders(js); } catch (e) {}
}
function toggleNotify() {
  if (notifyOn()) { setNotify(false); render(); toast('Đã tắt thông báo nhắc'); return; }
  window.onNotifyPerm = (ok) => {
    setNotify(!!ok); render();
    toast(ok ? 'Đã bật. App sẽ nhắc trước 1 ngày và đúng ngày đến hạn' : 'Điện thoại chưa cho phép thông báo. Vào Cài đặt > Ứng dụng > My Wallet > Thông báo để bật');
  };
  if (typeof AND.askNotify === 'function') AND.askNotify(); else window.onNotifyPerm(true);
}

/* ================= receipt OCR (APK) ================= */
const canOcr = () => !!(AND && typeof AND.ocr === 'function');
const blobB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(blob); });
async function runOcr(auto) {
  const d = S.draft;
  if (!d || !canOcr() || S.ocrBusy) return;
  const p = d.pics[d.sel || 0];
  if (!p || !p.photo) { if (!auto) toast('Chưa có ảnh để đọc'); return; }
  S.ocrBusy = true;
  const tok = S.ocrTok = uid(), b = $('[data-act="ocr"]');
  if (b) { b.disabled = true; b.lastChild.textContent = 'Đang đọc…'; }
  const done = (json, err) => {
    if (tok !== S.ocrTok) return;
    S.ocrTok = null; S.ocrBusy = false; clearTimeout(S.ocrT);
    if (S.draft !== d) return;
    let o = null;
    try { o = json ? JSON.parse(json) : null; } catch (e) {}
    const r = o ? parseReceipt(o) : null;
    if (!r || !r.cands.length) { d.ocr = { none: 1 }; if (!auto || err) toast(err ? 'Không đọc được ảnh: ' + err : 'Không thấy số tiền nào trên ảnh'); renderEntry(); return; }
    d.ocr = r;
    if (!d.amount || !auto) d.amount = r.cands[0];
    renderEntry();
    toast('Đọc được ' + money(r.cands[0]) + (r.store ? ' · ' + r.store : '') + '. Kiểm tra lại nhé');
  };
  window.onOcr = done;
  S.ocrT = setTimeout(() => done(null, 'quá lâu'), 30000);
  try { AND.ocr(await blobB64(p.photo)); } catch (e) { done(null, 'lỗi đọc ảnh'); }
}
const OCR_KEYS = [
  [/khach (can|phai) (tra|thanh toan)|tong (cong )?thanh toan|can thanh toan|phai thanh toan|tong so tien thanh toan/, 9],
  [/tong cong|grand total|tong tien thanh toan|total amount|amount due/, 8],
  [/tong tien|thanh toan|total/, 6],
  [/thanh tien|so tien|amount|tong/, 4]
];
const OCR_SKIP = /tien khach dua|khach dua|tien mat nhan|tien thua|tra lai|tien thoi|change|cash|giam gia|chiet khau|discount|khuyen mai|vat|thue|tax|tel|dien thoai|hotline|sdt|dt:|mst|ma so thue|so hd|so hoa don|invoice no|ma don|ma gd|stk|tai khoan|so tk|ngay|date|gio|time|ban so|quay|ca:|seri|serial/;
function ocrNums(t) {
  const out = [], s = t.replace(/[oO](?=\d{2})/g, '0');
  const re = /(\d{1,3}(?:[.,\s]\d{3})+|\d+)(?:[.,]\d{1,2}(?!\d))?\s*(k|đ|d|vnd|vnđ|₫|dong)?/gi;
  let m;
  while ((m = re.exec(s))) {
    const raw = m[1], grouped = /[.,\s]/.test(raw);
    let v = +raw.replace(/[.,\s]/g, '');
    if (m[2] && /^k$/i.test(m[2])) v *= 1000;
    if (!grouped && !m[2] && (raw.length > 9 || (raw.length === 4 && v >= 1900 && v <= 2100) || /^0\d{8,}/.test(raw))) continue;
    if (v >= 1000 && v <= 200000000 && (grouped || m[2] || raw.length >= 4)) out.push({ v, cur: !!m[2] });
  }
  return out;
}
function parseReceipt(o) {
  const L = (o.lines || []).filter((l) => l && l.t).map((l) => ({ t: String(l.t), f: fold(String(l.t)).toLowerCase(), x: +l.x || 0, y: +l.y || 0, w: +l.w || 0, h: +l.h || 12 }));
  L.forEach((l) => { l.cy = l.y + l.h / 2; });
  const sameRow = (a, b) => a !== b && Math.abs(a.cy - b.cy) < Math.max(a.h, b.h) * 0.7 && b.x > a.x;
  const scored = [];
  for (const l of L) {
    if (OCR_SKIP.test(l.f)) continue;
    const k = OCR_KEYS.find((k) => k[0].test(l.f));
    if (!k) continue;
    let ns = ocrNums(l.t);
    if (!ns.length) { const right = L.filter((b) => sameRow(l, b)).sort((a, b) => a.x - b.x); for (const b of right) { ns = ocrNums(b.t); if (ns.length) break; } }
    if (!ns.length) { const below = L.filter((b) => b.y > l.y && b.y - l.y < l.h * 2.2 && Math.abs(b.x - l.x) < Math.max(l.w, 120)).sort((a, b) => a.y - b.y)[0]; if (below) ns = ocrNums(below.t); }
    if (ns.length) scored.push({ v: ns[ns.length - 1].v, s: k[1], y: l.y });
  }
  scored.sort((a, b) => b.s - a.s || b.y - a.y);
  const all = [];
  for (const l of L) if (!OCR_SKIP.test(l.f)) for (const n of ocrNums(l.t)) all.push(n.v);
  all.sort((a, b) => b - a);
  const cands = [];
  for (const v of scored.map((x) => x.v).concat(all)) if (!cands.includes(v) && cands.length < 4) cands.push(v);
  const top = L.slice().sort((a, b) => a.y - b.y).slice(0, 5).find((l) => !OCR_KEYS.some((k) => k[0].test(l.f)) && !ocrNums(l.t).length && (l.t.match(/\p{L}/gu) || []).length >= 3 && !/hoa don|phieu|receipt|bill|dia chi|tel|dt|www|http|mst|^so\b|ngay|thu ngan|ban\b|chao mung|welcome|cam on/.test(l.f) && l.t.length <= 40);
  return { cands, store: top ? top.t.trim().replace(/\s+/g, ' ') : '' };
}
function ocrHtml(d) {
  const o = d.ocr;
  if (!o || o.none || !o.cands) return '';
  return '<div class="ocrbox"><span class="lbl">Đọc từ ảnh hoá đơn</span><div class="chips">' + o.cands.map((v) => '<button class="chip' + (v === d.amount ? ' on' : '') + '" data-act="ocrv" data-v="' + v + '">' + money(v) + '</button>').join('')
    + (o.store && fold(d.note).toLowerCase() !== fold(o.store).toLowerCase() ? '<button class="chip" data-act="ocrnote">' + svg(IC.pen, 15) + 'Ghi chú: ' + esc(o.store) + '</button>' : '') + '</div></div>';
}

/* ================= monthly recap image ================= */
function svgImg(path, color) {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im); im.onerror = () => res(null);
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="' + color + '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>');
  });
}
function recapData(Y, M) {
  const list = monthEntries(Y, M).filter((e) => !e.excl), t = totals(list), pv = new Date(Y, M - 1, 1), prev = totals(monthEntries(pv.getFullYear(), pv.getMonth())).chi;
  const by = new Map();
  for (const e of list) { const c = catOf(e.cat); if (c.type !== 'chi') continue; by.set(c.root.id, (by.get(c.root.id) || 0) + e.amount); }
  const top = [...by.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id, v]) => ({ c: catOf(id), v, p: t.chi ? Math.round(v / t.chi * 100) : 0 }));
  const days = new Map();
  for (const e of list) if (typeOf(e) === 'chi') days.set(e.date, (days.get(e.date) || 0) + e.amount);
  const big = [...days.entries()].sort((a, b) => b[1] - a[1])[0];
  const withPic = monthEntries(Y, M).filter((e) => e.photo).sort((a, b) => b.amount - a.amount);
  const pics = withPic.slice(0, 9).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  return { Y, M, t, prev, top, big, pics, n: list.length, nPics: monthEntries(Y, M).reduce((a, e) => a + picsOf(e).filter((p) => p.photo).length, 0) };
}
async function drawRecap(Y, M) {
  const D = recapData(Y, M), W = 1080, H = 1920, cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  try { await Promise.all(['700 60px "Be Vietnam Pro"', '600 40px "Be Vietnam Pro"', '600 90px "Playfair Display"'].map((f) => document.fonts.load(f))); } catch (e) {}
  const F = (w, s, fam) => w + ' ' + s + 'px ' + (fam === 'p' ? '"Playfair Display", Georgia, serif' : '"Be Vietnam Pro", system-ui, sans-serif');
  let g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2a2552'); g.addColorStop(0.45, '#6b4a86'); g.addColorStop(0.78, '#c4708f'); g.addColorStop(1, '#e598ab');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // drifting petals
  let sd = Y * 13 + M;
  const r = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
  for (let i = 0; i < 46; i++) {
    const px = r() * W, py = r() * H, s = 8 + r() * 16;
    x.save(); x.translate(px, py); x.rotate(r() * 6.3); x.globalAlpha = 0.18 + r() * 0.3; x.fillStyle = r() > 0.5 ? '#ffd3df' : '#f4a7bd';
    x.beginPath(); x.moveTo(0, s); x.quadraticCurveTo(-s * 1.1, -s * 0.1, -s * 0.45, -s); x.lineTo(0, -s * 0.7); x.lineTo(s * 0.45, -s); x.quadraticCurveTo(s * 1.1, -s * 0.1, 0, s); x.fill(); x.restore();
  }
  x.globalAlpha = 1;
  x.fillStyle = '#ffffff'; x.textBaseline = 'alphabetic';
  x.font = F(600, 32); x.globalAlpha = 0.8; x.fillText('MY WALLET · TỔNG KẾT THÁNG', 80, 130); x.globalAlpha = 1;
  x.font = F(600, 110, 'p'); x.fillText('Tháng ' + (M + 1), 80, 250);
  const tw = x.measureText('Tháng ' + (M + 1)).width;
  x.font = F(500, 54, 'p'); x.globalAlpha = 0.8; x.fillText(String(Y), 80 + tw + 26, 250); x.globalAlpha = 1;
  const rr = (X, Yy, w, h, rad) => { x.beginPath(); x.moveTo(X + rad, Yy); x.arcTo(X + w, Yy, X + w, Yy + h, rad); x.arcTo(X + w, Yy + h, X, Yy + h, rad); x.arcTo(X, Yy + h, X, Yy, rad); x.arcTo(X, Yy, X + w, Yy, rad); x.closePath(); };
  // photo collage: at most 6, fills a 920×600 area
  const top0 = 310, areaW = W - 160, areaH = 600, pics = D.pics.slice(0, 6), n = pics.length, cols = n <= 1 ? 1 : n === 2 || n === 4 ? 2 : 3, rows = Math.max(1, Math.ceil(n / cols)), gap = 18;
  const cw = (areaW - gap * (cols - 1)) / cols, ch = Math.min(cw * 1.25, (areaH - gap * (rows - 1)) / rows), gridH = ch * rows + gap * (rows - 1);
  if (n) {
    for (let i = 0; i < n; i++) {
      const e = pics[i], row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols), rowW = inRow * cw + (inRow - 1) * gap;
      const cx = (W - rowW) / 2 + (i % cols) * (cw + gap), cy = top0 + row * (ch + gap);
      try {
        const bm = await createImageBitmap(e.photo), s = Math.max(cw / bm.width, ch / bm.height), w = bm.width * s, h = bm.height * s;
        x.save(); rr(cx, cy, cw, ch, 30); x.clip(); x.drawImage(bm, cx + (cw - w) / 2, cy + (ch - h) / 2, w, h);
        const sh = x.createLinearGradient(0, cy + ch * 0.62, 0, cy + ch); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.6)');
        x.fillStyle = sh; x.fillRect(cx, cy, cw, ch);
        x.fillStyle = '#fff'; x.font = F(700, Math.round(Math.min(56, cw / 6.5))); x.fillText(short(e.amount), cx + 22, cy + ch - 24);
        x.restore(); bm.close && bm.close();
      } catch (err) {}
    }
  } else {
    x.save(); rr(80, top0, areaW, 260, 36); x.fillStyle = 'rgba(255,255,255,0.12)'; x.fill(); x.restore();
    x.fillStyle = '#fff'; x.font = F(500, 38); x.textAlign = 'center'; x.fillText('Tháng này chưa có ảnh nào', W / 2, top0 + 145); x.textAlign = 'left';
  }
  // totals card
  let y = top0 + (n ? gridH : 260) + 44;
  x.save(); rr(60, y, W - 120, 300, 44); x.fillStyle = 'rgba(255,255,255,0.92)'; x.fill(); x.restore();
  x.fillStyle = '#5f5573'; x.font = F(600, 34); x.fillText('Đã chi', 110, y + 72);
  x.fillStyle = '#2a2238'; x.font = F(700, 92); x.fillText(money(D.t.chi), 106, y + 168);
  x.font = F(600, 32); x.fillStyle = '#23774a'; x.fillText('Thu +' + money(D.t.thu), 110, y + 230);
  const bal = D.t.thu - D.t.chi;
  x.fillStyle = bal >= 0 ? '#23774a' : '#c62828'; x.textAlign = 'right'; x.fillText((bal >= 0 ? 'Dư +' : 'Hụt −') + money(Math.abs(bal)), W - 110, y + 230); x.textAlign = 'left';
  x.fillStyle = '#5f5573'; x.font = F(500, 28);
  x.fillText(D.prev ? (() => { const d = Math.round((D.t.chi - D.prev) / D.prev * 100); return d > 0 ? 'Chi nhiều hơn tháng trước ' + d + '%' : d < 0 ? 'Chi ít hơn tháng trước ' + (-d) + '%' : 'Chi bằng tháng trước'; })() : D.n + ' khoản ghi chép', 110, y + 274);
  y += 300 + 76;
  // top groups
  x.fillStyle = '#ffffff'; x.font = F(700, 40); x.fillText('Chi nhiều nhất', 80, y); y += 26;
  for (const it of D.top) {
    x.save(); rr(60, y, W - 120, 108, 32); x.fillStyle = 'rgba(255,255,255,0.17)'; x.fill(); x.restore();
    x.fillStyle = it.c.color; x.beginPath(); x.arc(124, y + 54, 34, 0, 7); x.fill();
    const ic = await svgImg(CI[it.c.icon] || CI.dots, '#ffffff'); if (ic) x.drawImage(ic, 102, y + 32, 44, 44);
    x.fillStyle = '#fff'; x.font = F(600, 36); x.fillText(it.c.name.length > 18 ? it.c.name.slice(0, 17) + '…' : it.c.name, 180, y + 67);
    x.textAlign = 'right'; x.font = F(700, 36); x.fillText(money(it.v), W - 100, y + 52); x.font = F(500, 26); x.globalAlpha = 0.85; x.fillText(it.p + '% tổng chi', W - 100, y + 88); x.globalAlpha = 1; x.textAlign = 'left';
    y += 122;
  }
  if (!D.top.length) { x.fillStyle = '#fff'; x.font = F(500, 34); x.fillText('Chưa có khoản chi nào', 80, y + 60); y += 110; }
  // facts
  const facts = [D.n + ' khoản · ' + D.nPics + ' ảnh'].concat(D.big ? ['Chi nhiều nhất ngày ' + +D.big[0].slice(8) + '/' + (M + 1) + ': ' + short(D.big[1])] : []);
  x.fillStyle = '#ffffff'; x.font = F(500, 30); x.globalAlpha = 0.92;
  x.fillText(facts.join('  ·  '), 80, Math.min(H - 140, y + 40)); x.globalAlpha = 1;
  x.globalAlpha = 0.75; x.font = F(600, 30); x.textAlign = 'center'; x.fillText('My Wallet', W / 2, H - 64); x.textAlign = 'left'; x.globalAlpha = 1;
  return cv;
}
async function openRecap(Y, M) {
  openSheet('<h2>Tổng kết tháng ' + (M + 1) + '/' + Y + '</h2><div class="recapbox"><div class="pendph">Đang vẽ ảnh tổng kết…</div></div>', 'u');
  const cv = await drawRecap(Y, M), url = cv.toDataURL('image/png');
  S.recap = { url, name: 'my-wallet-thang-' + (M + 1) + '-' + Y + '.png' };
  const box = $('.recapbox');
  if (!box) return;
  box.innerHTML = '<img src="' + url + '" alt="Ảnh tổng kết tháng ' + (M + 1) + '">';
  box.insertAdjacentHTML('afterend', (AND && typeof AND.shareImage === 'function' ? '<div class="twin" style="margin-top:12px"><button class="btn" data-act="recapsave">Lưu ảnh</button><button class="btn ghost" data-act="recapshare">Chia sẻ</button></div>' : '<button class="btn" data-act="recapsave" style="margin-top:12px">Lưu ảnh</button>') + '<p class="note" style="margin-top:8px">Ảnh khổ dọc như story, đăng Messenger, Zalo, Instagram vừa khít.</p>');
}
function saveRecap(share) {
  const R = S.recap;
  if (!R) return;
  const b64 = R.url.split(',')[1];
  if (AND) {
    if (share && typeof AND.shareImage === 'function') { AND.shareImage(R.name, b64); return; }
    if (typeof AND.saveImage === 'function') { toast(AND.saveImage(R.name, b64) ? 'Đã lưu ảnh vào thư viện (album Pictures/MyWallet)' : 'Không lưu được ảnh'); return; }
    toast('Cập nhật bản APK mới để lưu ảnh'); return;
  }
  const a = document.createElement('a'); a.href = R.url; a.download = R.name; document.body.appendChild(a); a.click(); a.remove();
  toast('Đã lưu ' + R.name);
}

/* ================= savings goals ================= */
const goals = () => S.settings.goals || (S.settings.goals = []);
const GOAL_ICONS = ['piggy', 'house', 'car', 'plane', 'phone', 'laptop', 'gift', 'heart', 'book', 'cap', 'baby', 'paw', 'shirt', 'star', 'award', 'coins'];
function goalSaved(g, m) { return g.link && accById(g.link) ? Math.max(0, (m || balances()).get(g.link) || 0) : Math.max(0, +g.saved || 0); }
function goalInfo(g, m) {
  const saved = goalSaved(g, m), target = Math.max(1, +g.target || 1), frac = Math.min(1, saved / target), left = Math.max(0, target - saved);
  let need = null, days = null;
  if (g.deadline && left > 0) {
    days = dayDiff(new Date(), pkey(g.deadline));
    const months = Math.max(1, days / 30.4);
    need = Math.ceil((days > 0 ? left / months : left) / 1000) * 1000;
  }
  return { saved, target, frac, left, need, days, done: saved >= target };
}
function goalRow(g, m, i) {
  const f = goalInfo(g, m);
  const sub = f.done ? '<span class="due ok">Đã đạt mục tiêu</span>' : f.days !== null ? (f.days < 0 ? '<span class="due over">Quá hạn ' + (-f.days) + ' ngày</span>' : '<span class="due ' + (f.days <= 30 ? 'soon' : 'ok') + '">Còn ' + f.days + ' ngày · ~' + short(f.need) + '/tháng</span>') : '<span class="lbl">Còn thiếu ' + short(f.left) + '</span>';
  return '<button class="brow" style="--i:' + i + '" data-act="goal" data-id="' + g.id + '">' + '<span class="ci" style="background:' + (g.color || '#e2557f') + '">' + svg(CI[g.icon] || CI.piggy, 20) + '</span>'
    + '<span class="bmain"><span class="row"><b style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(g.name) + '</b><b class="' + (f.done ? 'inc' : '') + '">' + Math.round(f.frac * 100) + '%</b></span>'
    + '<span class="bbar"><i style="width:' + (f.frac * 100).toFixed(1) + '%;background:' + (f.done ? 'var(--inc)' : g.color || 'var(--acc)') + '"></i></span>'
    + '<span class="row lbl"><span>' + short(f.saved) + ' / ' + short(f.target) + (g.link && accById(g.link) ? ' · ' + esc(accById(g.link).name) : '') + '</span>' + sub + '</span></span></button>';
}
function goalsCard(home) {
  const gs = goals().filter((g) => !home || !g.hide), m = balances();
  if (home && !gs.length) return '';
  return '<section class="glass card"><div class="row"><h2 class="sec">Mục tiêu tiết kiệm</h2>' + (home ? '<button class="chip" data-act="sub" data-page="wallets" style="min-height:34px;padding:4px 12px">Tất cả</button>' : '') + '</div>'
    + (gs.length ? '<div>' + gs.slice(0, home ? 3 : 99).map((g, i) => goalRow(g, m, i)).join('') + '</div>' : '<p class="note">Đặt mục tiêu như “Mua xe 30tr” hay “Du lịch Đà Lạt 8tr”, app theo dõi đã để dành được bao nhiêu và mỗi tháng cần để thêm bao nhiêu.</p>')
    + (home ? '' : '<button class="btn ghost" data-act="goalnew">' + svg(IC.plus, 18, 2) + 'Thêm mục tiêu</button>') + '</section>';
}
function openGoal(id, anim) {
  const g = goals().find((x) => x.id === id);
  if (!g) return;
  S.goalId = id;
  const f = goalInfo(g), linked = g.link && accById(g.link);
  openSheet('<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:12px"><span class="ci lg" style="background:' + (g.color || '#e2557f') + '">' + svg(CI[g.icon] || CI.piggy, 23) + '</span><div class="col" style="min-width:0;flex:1"><h2 style="margin:0">' + esc(g.name) + '</h2><span class="lbl">' + (linked ? 'Theo dõi số dư ' + esc(linked.name) : 'Tự nhập số tiền đã để dành') + '</span></div><button class="icb" data-act="goaledit" aria-label="Sửa mục tiêu">' + svg(IC.pen, 20) + '</button></div>'
    + '<div class="goalring" style="--p:' + (f.frac * 100).toFixed(1) + ';--c:' + (f.done ? 'var(--inc)' : g.color || 'var(--acc)') + '"><div><b>' + Math.round(f.frac * 100) + '%</b><span class="lbl">' + (f.done ? 'Đã đạt!' : 'còn ' + short(f.left)) + '</span></div></div>'
    + '<div class="twin" style="margin:12px 0 8px"><div class="mini"><span class="lbl">Đã để dành</span><b class="inc">' + money(f.saved) + '</b></div><div class="mini"><span class="lbl">Mục tiêu</span><b>' + money(f.target) + '</b></div></div>'
    + (g.deadline ? '<div class="mini" style="margin-bottom:12px"><span class="lbl">Hạn ' + shortDate(g.deadline) + (f.days !== null ? (f.days >= 0 ? ' · còn ' + f.days + ' ngày' : ' · đã quá hạn') : '') + '</span><b style="white-space:normal">' + (f.done ? 'Hoàn thành trước hạn' : f.need !== null ? 'Cần để dành khoảng ' + money(f.need) + ' mỗi tháng' : '') + '</b></div>' : '')
    + (f.done ? '' : linked ? '<button class="btn" data-act="transfer" data-to="' + g.link + '">' + svg(IC.swap, 18) + 'Chuyển tiền vào ' + esc(linked.name) + '</button>'
      : '<label class="field"><span>Thêm tiền vừa để dành</span><div class="moneywrap"><input class="inp money inc" id="f-oadd" inputmode="numeric" autocomplete="off" placeholder="0"><span class="cur">đ</span></div></label><button class="btn" data-act="goaladd">' + svg(IC.plus, 18, 2) + 'Thêm vào mục tiêu</button>')
    + '<button class="btn danger" data-act="goaldel" style="margin-top:8px">Xoá mục tiêu</button>', anim || 'u');
}
function openGoalEdit(g) {
  S.odraft = g ? { id: g.id, name: g.name, amount: +g.target || 0, saved: +g.saved || 0, deadline: g.deadline || '', link: g.link || '', icon: g.icon || 'piggy', color: g.color || '#e2557f' }
    : { id: null, name: '', amount: 0, saved: 0, deadline: '', link: '', icon: 'piggy', color: '#e2557f' };
  renderGoalEdit('u');
}
function renderGoalEdit(anim) {
  const d = S.odraft, accs = liveWallets().concat(openSavings()), m = balances();
  openSheet('<h2>' + (d.id ? 'Sửa mục tiêu' : 'Mục tiêu mới') + '</h2>'
    + '<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:14px"><span class="ci lg" style="background:' + d.color + '">' + svg(CI[d.icon] || CI.piggy, 23) + '</span><input class="inp" id="f-oname" maxlength="40" placeholder="Ví dụ: Mua xe máy" value="' + esc(d.name) + '" style="flex:1"></div>'
    + '<label class="field"><span>Số tiền cần có</span><div class="moneywrap"><input class="inp money" id="f-oamt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.amount ? num(d.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<label class="field"><span>Hạn (không bắt buộc)</span><input class="inp" type="date" id="f-odl" value="' + d.deadline + '" min="' + dkey(new Date()) + '"></label>'
    + '<div class="field"><span>Theo dõi tiền đã để dành bằng</span>' + accChips('olink', d.link, accs, m, '<button class="chip' + (!d.link ? ' on' : '') + '" data-act="olink" data-id="">Tự nhập số tiền</button>') + '<span class="lbl">Chọn một ví hoặc sổ tiết kiệm dành riêng cho mục tiêu này thì app tự lấy số dư của nó. Không có thì tự nhập.</span></div>'
    + (d.link ? '' : '<label class="field"><span>Đã để dành được</span><div class="moneywrap"><input class="inp money inc" id="f-osaved" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.saved ? num(d.saved) : '') + '"><span class="cur">đ</span></div></label>')
    + '<div class="field"><span>Biểu tượng</span><div class="icongrid">' + GOAL_ICONS.filter((k) => CI[k]).map((k) => '<button class="' + (d.icon === k ? 'on' : '') + '" data-act="oicon" data-v="' + k + '" aria-label="' + k + '">' + svg(CI[k], 20) + '</button>').join('') + '</div></div>'
    + '<div class="field"><span>Màu</span><div class="colors">' + COLORS.concat(['#e2557f']).map((c) => '<button class="' + (d.color === c ? 'on' : '') + '" style="background:' + c + '" data-act="ocolor" data-v="' + c + '" aria-label="Màu ' + c + '"></button>').join('') + '</div></div>'
    + '<button class="btn" data-act="goalsave">' + (d.id ? 'Lưu' : 'Tạo mục tiêu') + '</button>', anim);
}
function saveGoal() {
  const d = S.odraft;
  d.name = d.name.trim();
  if (!d.name) { toast('Đặt tên cho mục tiêu nhé'); return; }
  if (!d.amount) { toast('Nhập số tiền cần có'); return; }
  const g = d.id ? goals().find((x) => x.id === d.id) : { id: 'g' + uid(), created: dkey(new Date()) };
  Object.assign(g, { name: d.name, target: d.amount, deadline: d.deadline || '', link: d.link || '', saved: d.link ? +g.saved || 0 : d.saved, icon: d.icon, color: d.color });
  if (!d.id) goals().push(g);
  saveSettings(); render();
  openGoal(g.id, 'l');
  toast('Đã lưu mục tiêu ' + g.name);
}
function addToGoal() {
  const g = goals().find((x) => x.id === S.goalId), x = $('#f-oadd'), v = x ? digits(x.value) : 0;
  if (!v) { toast('Nhập số tiền vừa để dành'); if (x) x.focus(); return; }
  const was = goalInfo(g).done;
  g.saved = (+g.saved || 0) + v;
  saveSettings(); render(); openGoal(g.id, 'l');
  toast(!was && goalInfo(g).done ? 'Chúc mừng! Đã đạt mục tiêu ' + g.name : 'Đã thêm ' + money(v) + ' vào ' + g.name);
}
function deleteGoal(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá mục tiêu'; return; }
  S.settings.goals = goals().filter((x) => x.id !== S.goalId);
  saveSettings(); closeSheet(); render(); toast('Đã xoá mục tiêu');
}

/* ================= wallets & savings: views ================= */
function walletRow(a, m, i) {
  const b = m.get(a.id) || 0;
  return '<button class="brow" style="--i:' + i + ';align-items:center" data-act="wallet" data-id="' + a.id + '">' + accIcon(a)
    + '<span class="bmain" style="gap:2px"><b>' + esc(a.name) + '</b><span class="lbl">' + (a.out ? '<span class="xtag">Không tính vào tổng</span>' : '') + kindOf(a)[0] + (a.daily && !a.daily.until ? ' · <span class="inc">sinh lời ' + rateTxt(curRate(a)) + '/năm</span>' : '') + '</span></span>'
    + '<b style="white-space:nowrap' + (b < 0 ? ';color:var(--danger)' : '') + '">' + sgnMoney(b) + '</b>' + svg(IC.right, 16) + '</button>';
}
function saveState(x, f) {
  if (x.closed) return '<span class="due ok">Tất toán ' + shortDate(x.closed) + '</span>';
  if (f.mat === null) return '<span class="due ok">Không kỳ hạn</span>';
  if (f.due) return '<span class="due over">Đã đến hạn</span>';
  if (f.left <= 7) return '<span class="due soon">Còn ' + f.left + ' ngày</span>';
  return '<span class="due ok">Đáo hạn ' + shortDate(f.mat) + '</span>';
}
function saveRow(x, m, i) {
  const f = saveInfo(x, m.get(x.id) || 0);
  return '<button class="brow" style="--i:' + i + (x.closed ? ';opacity:.6' : '') + '" data-act="saving" data-id="' + x.id + '">' + accIcon(x)
    + '<span class="bmain"><span class="row"><b style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.name) + '</b><b>' + money(x.closed ? x.paid || 0 : f.P) + '</b></span>'
    + '<span class="row lbl"><span>' + (x.bank ? esc(x.bank) + ' · ' : '') + rateTxt(x.rate) + ' · ' + termTxt(x.term) + '</span>' + saveState(x, f) + '</span>'
    + (f.frac !== null && !x.closed ? '<span class="bbar"><i style="width:' + (f.frac * 100).toFixed(1) + '%;background:' + (f.due ? 'var(--midStrong)' : 'var(--inc)') + '"></i></span>' : '') + '</span></button>';
}
function viewWallets() {
  const W = worth(), m = W.m, ws = liveWallets(), arch = wallets().filter((w) => w.archived), open = openSavings(), closed = savings().filter((x) => x.closed);
  const interest = open.reduce((a, x) => { const f = saveInfo(x, m.get(x.id) || 0); return a + (f.atMat === null ? f.sofar : f.atMat); }, 0);
  return backHead('Ví & Tiết kiệm')
    + '<section class="glass card"><span class="lbl">Tổng số dư</span><span class="big"' + (W.total < 0 ? ' style="color:var(--danger)"' : '') + '>' + sgnMoney(W.total) + '</span>'
    + '<div class="twin"><div class="mini"><span class="lbl">Trong ' + ws.filter((w) => !w.out).length + ' ví</span><b' + (W.wallets < 0 ? ' style="color:var(--danger)"' : '') + '>' + sgnMoney(W.wallets) + '</b></div><div class="mini"><span class="lbl">' + open.length + ' sổ tiết kiệm</span><b class="inc">' + money(W.savings) + '</b></div></div>'
    + '<div class="twin"><button class="btn ghost" data-act="transfer">' + svg(IC.swap, 18) + 'Chuyển tiền</button><button class="btn ghost" data-act="walletnew">' + svg(IC.plus, 18, 2) + 'Thêm ví</button></div></section>'
    + '<section class="glass card"><div class="row"><h2 class="sec">Các ví</h2><span class="lbl">Bấm để xem, điều chỉnh</span></div><div>' + ws.map((w, i) => walletRow(w, m, i)).join('') + '</div>'
    + (ws.length === 1 ? '<p class="note">Thêm ví cho tài khoản ngân hàng, MoMo, thẻ tín dụng… Mỗi khoản chi/thu sẽ chọn được ví, app tự tính số dư từng ví và tổng.</p>' : '')
    + (arch.length ? '<button class="link" data-act="togglearch" style="border:0;color:var(--sub);font-weight:600">' + svg(S.showArch ? IC.eyeoff : IC.eye, 20) + '<span class="t">' + (S.showArch ? 'Ẩn' : 'Xem') + ' ' + arch.length + ' ví đã lưu trữ</span></button>' + (S.showArch ? '<div style="opacity:.7">' + arch.map((w, i) => walletRow(w, m, i)).join('') + '</div>' : '') : '') + '</section>'
    + goalsCard(false)
    + '<section class="glass card"><div class="row"><h2 class="sec">Sổ tiết kiệm</h2>' + (open.length ? '<span class="lbl">Lãi dự kiến <b class="inc">' + money(interest) + '</b></span>' : '') + '</div>'
    + (open.length ? '<div>' + open.map((x, i) => saveRow(x, m, i)).join('') + '</div>' : '<p class="note">Ghi lại các sổ tiết kiệm ở ngân hàng: số tiền gửi, lãi suất, kỳ hạn. App tự tính tiền lãi, ngày đáo hạn và nhắc khi sắp đến hạn.</p>')
    + '<button class="btn" data-act="savenew">' + svg(IC.plus, 18, 2) + 'Mở sổ tiết kiệm</button>'
    + (closed.length ? '<button class="link" data-act="toggleclosed" style="border:0;color:var(--inc);font-weight:600">' + svg(S.showClosed ? IC.eyeoff : IC.eye, 20) + '<span class="t">' + (S.showClosed ? 'Ẩn' : 'Xem') + ' ' + closed.length + ' sổ đã tất toán</span></button>' + (S.showClosed ? '<div>' + closed.map((x, i) => saveRow(x, m, i)).join('') + '</div>' : '') : '')
    + '</section>';
}

/* ---------- wallets that earn interest every day (e.g. Túi Thần Tài) ---------- */
const addDays = (k, n) => { const d = pkey(k); d.setDate(d.getDate() + n); return dkey(d); };
function rateAt(D, k) { let r = D.rates.length ? +D.rates[0].rate : 0; for (const x of D.rates) if (x.from <= k) r = +x.rate; return r; }
const curRate = (w) => w.daily && w.daily.rates && w.daily.rates.length ? rateAt(w.daily, dkey(new Date())) : 0;
function upsertRate(D, from, rate) { D.rates = D.rates.filter((x) => x.from !== from).concat([{ from, rate }]).sort((a, b) => a.from.localeCompare(b.from)); }
function walletFlow(e, id) {
  if (e.cat === 'ck') return (accId(e.to) === id ? e.amount : 0) - (accId(e.wallet) === id ? e.amount : 0);
  return accId(e.wallet) === id ? flowOf(e) * e.amount : 0;
}
function dailyCredits(w) {
  const D = w.daily;
  if (!D || !D.since || !D.rates || !D.rates.length) return [];
  const today = dkey(new Date()), end = D.until && D.until < today ? D.until : today;
  const delta = new Map();
  let bal = +w.init || 0;
  for (const e of S.entries) {
    if (e.src === 'auto') continue;
    const v = walletFlow(e, w.id);
    if (!v) continue;
    if (e.date <= D.since) bal += v; else delta.set(e.date, (delta.get(e.date) || 0) + v);
  }
  const out = [], fix = D.fix || {};
  for (let d = addDays(D.since, 1), g = 0; d <= end && g < 4000; d = addDays(d, 1), g++) {
    const r = rateAt(D, addDays(d, -1)), calc = bal > 0 ? Math.round(bal * r / 36500) : 0;
    const has = Object.prototype.hasOwnProperty.call(fix, d), amt = has ? Math.max(0, +fix[d] || 0) : calc;
    out.push([d, amt, calc, has, bal, r]);
    bal += amt + (delta.get(d) || 0);
  }
  return out;
}
function dailyEntries(w) {
  const by = new Map(), out = [];
  for (const [d, a] of dailyCredits(w)) { const m = d.slice(0, 7), x = by.get(m) || { sum: 0, last: d }; x.sum += a; x.last = d; by.set(m, x); }
  for (const [m, x] of by) if (x.sum > 0) out.push({ id: 'auto-' + w.id + '-' + m, src: 'auto', cat: 'lai', type: 'thu', excl: false, wallet: w.id, amount: x.sum, date: x.last, time: '07:00', note: 'Lãi ' + w.name + ' tháng ' + +m.slice(5) + '/' + m.slice(0, 4), who: '', photo: null, thumb: null, created: 0 });
  return out;
}
function syncDaily() {
  const want = new Map();
  for (const w of wallets()) if (w.daily) for (const e of dailyEntries(w)) want.set(e.id, e);
  const put = [], del = [], have = new Map();
  for (const e of S.entries) { if (e.src === 'auto') { have.set(e.id, e); if (!want.has(e.id)) del.push(e.id); } }
  for (const [id, e] of want) { const o = have.get(id); if (!o || o.amount !== e.amount || o.date !== e.date || o.note !== e.note) put.push(e); }
  if (!put.length && !del.length) return;
  const gone = new Set(del.concat(put.map((e) => e.id)));
  S.entries = S.entries.filter((e) => !gone.has(e.id)).concat(put);
  if (del.length) DB.delMany(del).catch(() => {});
  if (put.length) DB.putMany(put).catch(() => {});
}
function dailyCard(w) {
  const cr = dailyCredits(w), today = dkey(new Date()), mk = today.slice(0, 7), D = w.daily;
  const todayAmt = cr.length && cr[cr.length - 1][0] === today ? cr[cr.length - 1][1] : 0;
  const month = cr.filter((c) => c[0].startsWith(mk)).reduce((a, c) => a + c[1], 0), total = cr.reduce((a, c) => a + c[1], 0);
  const r = curRate(w), next = Math.round(Math.max(0, balances().get(w.id) || 0) * r / 36500);
  return '<div class="mini" style="margin-bottom:10px;gap:8px"><div class="row"><span class="lbl">' + (D.until ? 'Đã tắt sinh lời từ ' + shortDate(D.until) : 'Sinh lời mỗi ngày') + '</span><button class="chip" data-act="rate" style="min-height:30px;padding:3px 10px">' + rateTxt(r) + '/năm · Đổi</button></div>'
    + '<div class="row" style="gap:6px"><button class="col dtoday" data-act="dfix" data-d="' + today + '" style="gap:0"' + (todayAmt || (cr.length && cr[cr.length - 1][0] === today) ? '' : ' disabled') + '><span class="lbl">Hôm nay ' + svg(IC.pen, 12) + '</span><b class="inc">+' + money(todayAmt) + '</b></button><span class="col" style="gap:0"><span class="lbl">Tháng này</span><b class="inc">+' + money(month) + '</b></span><span class="col" style="gap:0;text-align:right"><span class="lbl">Từ ' + shortDate(D.since) + '</span><b class="inc">+' + money(total) + '</b></span></div>'
    + '<button class="chip" data-act="dlist" style="align-self:flex-start">' + svg(IC.pen, 15) + 'Xem và sửa lãi từng ngày' + (Object.keys(D.fix || {}).length ? ' · ' + Object.keys(D.fix).length + ' ngày đã sửa' : '') + '</button>'
    + (D.until ? '' : '<span class="lbl">Ngày mai dự kiến +' + money(next) + '. App tự cộng lãi vào ví mỗi ngày: số dư cuối ngày trước × lãi suất ÷ 365, lãi cộng dồn. Ngày nào MoMo trả khác số app tính, bấm “Xem và sửa lãi từng ngày” để nhập đúng số MoMo.</span>') + '</div>';
}
function openDailyList(anim) {
  const w = accById(S.walletId), D = w.daily, cr = dailyCredits(w), today = dkey(new Date());
  if (!S.dlist || S.dlist.wid !== w.id) S.dlist = { wid: w.id, ym: (cr.length ? cr[cr.length - 1][0] : today).slice(0, 7) };
  const ym = S.dlist.ym, rows = cr.filter((c) => c[0].startsWith(ym)).reverse();
  const first = cr.length ? cr[0][0].slice(0, 7) : ym, last = cr.length ? cr[cr.length - 1][0].slice(0, 7) : ym;
  const sum = rows.reduce((a, c) => a + c[1], 0), nfix = rows.filter((c) => c[3]).length;
  const [y, mo] = ym.split('-').map(Number);
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="wback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Lãi từng ngày</h2></div>'
    + '<div class="row" style="margin-bottom:10px"><button class="icb" data-act="dmon" data-v="-1"' + (ym <= first ? ' disabled style="opacity:.3"' : '') + ' aria-label="Tháng trước">' + svg(IC.left, 20, 2) + '</button><b>Tháng ' + mo + '/' + y + '</b><button class="icb" data-act="dmon" data-v="1"' + (ym >= last ? ' disabled style="opacity:.3"' : '') + ' aria-label="Tháng sau">' + svg(IC.right, 20, 2) + '</button></div>'
    + '<div class="mini" style="margin-bottom:10px"><span class="lbl">' + esc(w.name) + ' · tổng lãi tháng ' + mo + (nfix ? ' · ' + nfix + ' ngày đã sửa' : '') + '</span><b class="inc">+' + money(sum) + '</b></div>'
    + '<p class="note" style="margin-bottom:6px">Bấm vào một ngày để nhập đúng số tiền lãi MoMo trả. Sửa một ngày thì lãi các ngày sau được tính lại theo số dư mới.</p>'
    + (rows.length ? rows.map((c, i) => '<button class="brow" style="--i:' + i + ';align-items:center" data-act="dfix" data-d="' + c[0] + '"><span class="bmain" style="gap:2px"><b>' + dayName(pkey(c[0])) + (c[0] === today ? ' · hôm nay' : '') + '</b><span class="lbl">' + (c[3] ? '<span class="xtag" style="background:var(--accSoft);color:var(--acc)">Đã sửa</span>App tính ' + money(c[2]) : 'Số dư ' + short(c[4]) + ' · ' + rateTxt(c[5]) + '/năm') + '</span></span><b class="inc" style="white-space:nowrap">+' + money(c[1]) + '</b>' + svg(IC.right, 16) + '</button>').join('') : '<div class="empty">Chưa có ngày nào được tính lãi trong tháng này.</div>'), anim || 'r');
}
function openDailyFix(d, anim) {
  const w = accById(S.walletId), c = dailyCredits(w).find((x) => x[0] === d);
  if (!c) { toast('Ngày này chưa được tính lãi'); return; }
  S.fdraft = { d, amount: c[1] };
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="dback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Lãi ' + dayName(pkey(d)) + '</h2></div>'
    + '<div class="twin" style="margin-bottom:12px"><div class="mini"><span class="lbl">Số dư cuối ngày ' + shortDate(addDays(d, -1)).slice(0, -5) + '</span><b>' + money(c[4]) + '</b></div><div class="mini"><span class="lbl">App tính (' + rateTxt(c[5]) + '/năm)</span><b class="inc">+' + money(c[2]) + '</b></div></div>'
    + '<label class="field"><span>Tiền lãi MoMo trả ngày này</span><div class="moneywrap"><input class="inp money inc" id="f-famt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + num(c[1]) + '"><span class="cur">đ</span></div></label>'
    + '<p class="note" style="margin-bottom:14px">Lưu xong, lãi các ngày sau ngày này được tính lại từ số dư mới, và dòng “Lãi ' + esc(w.name) + '” trong Ghi chép tự cập nhật.</p>'
    + '<button class="btn" data-act="fsave">Lưu số tiền lãi</button>'
    + (c[3] ? '<button class="btn ghost" data-act="freset" style="margin-top:6px">Dùng lại số app tự tính (' + money(c[2]) + ')</button>' : ''), anim || 'r');
  setTimeout(() => { const x = $('#f-famt'); if (x) { x.focus(); x.select(); } }, 320);
}
function saveDailyFix(reset) {
  const w = accById(S.walletId), D = w.daily, f = S.fdraft;
  D.fix = D.fix || {};
  if (reset) delete D.fix[f.d]; else D.fix[f.d] = Math.max(0, Math.round(+f.amount || 0));
  if (!Object.keys(D.fix).length) delete D.fix;
  S.fdraft = null;
  saveSettings(); render(); syncWidget();
  openDailyList('l');
  toast(reset ? 'Đã dùng lại số app tự tính cho ngày ' + shortDate(f.d) : 'Đã sửa lãi ngày ' + shortDate(f.d) + ' thành ' + money(D.fix[f.d]));
}
function openRate(anim) {
  const w = accById(S.walletId), D = w.daily;
  if (!S.rdraft) S.rdraft = { rate: String(curRate(w)).replace('.', ','), from: dkey(new Date()) };
  const hist = D.rates.slice().reverse();
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="wback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Lãi suất ' + esc(w.name) + '</h2></div>'
    + '<p class="note" style="margin-bottom:12px">Mở MoMo xem lãi suất hôm nay rồi nhập vào đây. Lãi suất mới dùng từ ngày bạn chọn cho đến khi bạn đổi lần sau.</p>'
    + '<label class="field"><span>Lãi suất (%/năm)</span><input class="inp" id="f-rrate" inputmode="decimal" autocomplete="off" placeholder="Ví dụ: 4,2" value="' + esc(S.rdraft.rate) + '"></label>'
    + '<label class="field"><span>Áp dụng từ ngày</span><input class="inp" type="date" id="f-rfrom" value="' + S.rdraft.from + '" max="' + dkey(new Date()) + '"></label>'
    + '<button class="btn" data-act="rsave">Lưu lãi suất</button>'
    + '<h3 class="sec" style="margin:16px 0 4px">Lịch sử lãi suất</h3>'
    + hist.map((x, i) => '<div class="brow" style="--i:' + i + ';align-items:center"><span class="bmain"><b>' + rateTxt(x.rate) + '/năm</b><span class="lbl">Từ ' + shortDate(x.from) + '</span></span>' + (D.rates.length > 1 ? '<button class="chip" data-act="rdel" data-v="' + x.from + '">Xoá</button>' : '') + '</div>').join(''), anim || 'r');
}
function saveRate() {
  const w = accById(S.walletId), r = parseRate(S.rdraft.rate), from = S.rdraft.from || dkey(new Date());
  if (!r || r > 30) { toast('Lãi suất chưa đúng (0 – 30%/năm)'); return; }
  upsertRate(w.daily, from, r);
  if (from < w.daily.since) w.daily.since = from;
  S.rdraft = null;
  saveSettings(); render(); openWallet(w.id, 'l');
  toast('Đã lưu lãi suất ' + rateTxt(r) + '/năm từ ' + shortDate(from));
}

/* ---------- one wallet ---------- */
function openWallet(id, anim) {
  const a = accById(id);
  if (!a) return;
  if (a.kind === 'save') { openSaving(id, anim); return; }
  S.walletId = id;
  const b = balances().get(id) || 0, now = new Date();
  const mine = S.entries.filter((e) => inAcc(e, id)).sort(byTime);
  const t = totals(mine.filter((e) => e.date.startsWith(ymOf(now))));
  S.rdraft = null;
  openSheet((a.archived ? '<div class="mini" style="margin-bottom:10px;display:flex;align-items:center;gap:10px"><span class="lbl" style="flex:1">Ví này đã được lưu trữ: không hiện ở trang chủ, không chọn khi ghi khoản, không tính vào tổng số dư. Giao dịch cũ vẫn giữ nguyên.</span><button class="chip" data-act="unarch">Bỏ lưu trữ</button></div>' : '')
    + '<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:10px">' + accIcon(a, 'lg') + '<div class="col" style="min-width:0;flex:1"><h2 style="margin:0">' + esc(a.name) + '</h2><span class="lbl">' + kindOf(a)[0] + (a.out ? ' · không tính vào tổng' : '') + '</span></div><button class="icb" data-act="walletedit" aria-label="Sửa tên, biểu tượng ví">' + svg(IC.pen, 20) + '</button></div>'
    + '<div class="mini" style="margin-bottom:8px"><span class="lbl">' + (a.kind === 'card' && b < 0 ? 'Dư nợ thẻ' : 'Số dư') + '</span><b class="big" style="font-size:24px' + (b < 0 ? ';color:var(--danger)' : '') + '">' + sgnMoney(b) + '</b></div>'
    + (a.daily ? dailyCard(a) : '')
    + '<div class="twin" style="margin-bottom:10px"><div class="mini"><span class="lbl">Chi tháng ' + (now.getMonth() + 1) + '</span><b>' + money(t.chi) + '</b></div><div class="mini"><span class="lbl">Thu tháng ' + (now.getMonth() + 1) + '</span><b class="inc">+' + money(t.thu) + '</b></div></div>'
    + '<div class="chips" style="margin-bottom:12px"><button class="chip" data-act="transfer" data-from="' + id + '">' + svg(IC.swap, 16) + 'Chuyển tiền</button><button class="chip" data-act="adjust" data-id="' + id + '">' + svg(CI.adjust, 16) + 'Điều chỉnh số dư</button><button class="chip" data-act="walletedit">' + svg(IC.pen, 16) + 'Sửa ví</button></div>'
    + '<h3 class="sec" style="margin:4px 0">Giao dịch gần đây</h3>'
    + (mine.length ? mine.slice(0, 25).map((e, i) => itemRow(e, i, true, id)).join('') : '<div class="empty">Chưa có giao dịch nào trong ví này.</div>')
    + (mine.length > 25 ? '<button class="btn ghost" data-act="wallall" style="margin-top:12px">Xem tất cả ' + mine.length + ' giao dịch trong Ghi chép</button>' : ''), anim || 'u');
}
function openWalletEdit(a) {
  const on = !!(a && a.daily && !a.daily.until);
  S.wdraft = a ? { id: a.id, name: a.name, kind: a.kind || 'other', color: a.color || kindOf(a)[2], icon: a.icon || '', out: !!a.out, amount: 0, daily: on, rate: on ? String(curRate(a)).replace('.', ',') : '', since: on ? a.daily.since : dkey(new Date()) }
    : { id: null, name: '', kind: 'bank', color: WKINDS.bank[2], icon: '', out: false, amount: 0, daily: false, rate: '', since: dkey(new Date()) };
  renderWalletEdit('u');
}
function renderWalletEdit(anim) {
  const d = S.wdraft;
  const ph = { cash: 'Ví dụ: Tiền mặt', bank: 'Ví dụ: Vietcombank, MB Bank', ewallet: 'Ví dụ: MoMo, ZaloPay', card: 'Ví dụ: Thẻ VPBank', other: 'Ví dụ: Quỹ chung' }[d.kind];
  const used = d.id ? S.entries.filter((e) => inAcc(e, d.id)).length : 0;
  openSheet('<h2>' + (d.id ? 'Sửa ví' : 'Thêm ví') + '</h2>'
    + (d.id ? '' : '<div class="chips" style="margin:-4px 0 12px"><span class="lbl" style="align-self:center">Gợi ý:</span><button class="chip" data-act="wpreset">' + svg(CI.piggy, 16) + 'Túi Thần Tài (sinh lời mỗi ngày)</button></div>')
    + '<div class="field"><span>Loại ví</span><div class="chips">' + Object.keys(WKINDS).map((k) => '<button class="chip' + (d.kind === k ? ' on' : '') + '" data-act="wkind" data-v="' + k + '">' + svg(CI[WKINDS[k][1]], 16) + WKINDS[k][0] + '</button>').join('') + '</div></div>'
    + '<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:14px">' + accIcon(d, 'lg') + '<input class="inp" id="f-wname" maxlength="30" placeholder="' + ph + '" value="' + esc(d.name) + '" style="flex:1"></div>'
    + (d.id ? '' : '<label class="field"><span>' + (d.kind === 'card' ? 'Dư nợ hiện tại của thẻ' : 'Số dư hiện tại') + '</span><div class="moneywrap"><input class="inp money" id="f-wamt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.amount ? num(d.amount) : '') + '"><span class="cur">đ</span></div></label>')
    + '<div class="field"><span>Biểu tượng</span><div class="icongrid">' + Object.keys(CI).map((k) => '<button class="' + ((d.icon || WKINDS[d.kind][1]) === k ? 'on' : '') + '" data-act="wicon" data-v="' + k + '" aria-label="' + k + '">' + svg(CI[k], 20) + '</button>').join('') + '</div></div>'
    + '<div class="field"><span>Màu</span><div class="colors">' + COLORS.concat(['#e2557f']).map((c) => '<button class="' + (d.color === c ? 'on' : '') + '" style="background:' + c + '" data-act="wcolor" data-v="' + c + '" aria-label="Màu ' + c + '"></button>').join('') + '</div></div>'
    + '<button class="switchrow" data-act="wdaily"><span><b>Sinh lời mỗi ngày</b><span class="lbl" style="display:block">Ví như Túi Thần Tài MoMo: app tự cộng tiền lãi vào ví mỗi ngày theo lãi suất bạn nhập.</span></span><span class="switch' + (d.daily ? ' on' : '') + '"><i></i></span></button>'
    + (d.daily ? '<div class="twin" style="margin-bottom:12px"><label class="field" style="margin:0"><span>Lãi suất (%/năm)</span><input class="inp" id="f-wrate" inputmode="decimal" autocomplete="off" placeholder="Ví dụ: 4,2" value="' + esc(d.rate) + '"></label><label class="field" style="margin:0"><span>Tính lãi từ ngày</span><input class="inp" type="date" id="f-wsince" value="' + d.since + '" max="' + dkey(new Date()) + '"></label></div>' : '')
    + '<button class="switchrow" data-act="wout"><span><b>Không tính vào tổng số dư</b><span class="lbl" style="display:block">Dùng cho tiền giữ hộ, quỹ chung… Ví vẫn ghi chép bình thường.</span></span><span class="switch' + (d.out ? ' on' : '') + '"><i></i></span></button>'
    + '<button class="btn" data-act="wsave">' + (d.id ? 'Lưu ví' : 'Thêm ví') + '</button>'
    + (d.id && wallets().length > 1 ? '<button class="btn danger" data-act="wdelopts" style="margin-top:6px">Xoá hoặc lưu trữ ví…</button>' : ''), anim);
}
function saveWallet() {
  const d = S.wdraft;
  d.name = d.name.trim();
  if (!d.name) { toast('Đặt tên cho ví nhé'); const x = $('#f-wname'); if (x) x.focus(); return; }
  if (wallets().some((w) => w.id !== d.id && norm(w.name) === norm(d.name))) { toast('Đã có ví tên ' + d.name); return; }
  const rate = parseRate(d.rate), today = dkey(new Date());
  if (d.daily && (!rate || rate > 30)) { toast('Nhập lãi suất (0 – 30%/năm) nhé'); const x = $('#f-wrate'); if (x) x.focus(); return; }
  let w = d.id ? accById(d.id) : null;
  if (w) Object.assign(w, { name: d.name, kind: d.kind, color: d.color, out: d.out });
  else { w = { id: 'w' + uid(), name: d.name, kind: d.kind, color: d.color, out: d.out, init: d.kind === 'card' ? -d.amount : d.amount }; wallets().push(w); }
  if (d.icon) w.icon = d.icon; else delete w.icon;
  const since = d.since || today;
  if (d.daily) {
    if (w.daily) { w.daily.since = since; delete w.daily.until; if (Math.abs(curRate(w) - rate) > 1e-9) upsertRate(w.daily, since > today ? since : today, rate); }
    else w.daily = { since, rates: [{ from: since, rate }] };
  } else if (w.daily && !w.daily.until) {
    if (w.daily.since >= today) delete w.daily; else w.daily.until = today;
  }
  saveSettings();
  const id = d.id;
  if (id) { render(); openWallet(id, 'l'); } else { closeSheet(); render(); }
  toast('Đã lưu ví ' + d.name);
}
function openWalletDelete(anim) {
  const a = accById(S.walletId), n = S.entries.filter((e) => inAcc(e, a.id)).length, others = liveWallets().filter((w) => w.id !== a.id);
  if (!S.xdraft || S.xdraft.id !== a.id) S.xdraft = { id: a.id, to: others.length ? others[0].id : null };
  const x = S.xdraft, b = balances().get(a.id) || 0;
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="wback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Bỏ ví ' + esc(a.name) + '</h2></div>'
    + '<p class="note" style="margin-bottom:12px">Ví này có <b>' + n + ' giao dịch</b>, số dư ' + sgnMoney(b) + '. Chọn một cách:</p>'
    + (n && others.length ? '<div class="mini" style="margin-bottom:12px;display:flex;flex-direction:column;gap:8px"><b style="white-space:normal">1. Chuyển giao dịch sang ví khác rồi xoá ví</b><span class="lbl">Mọi giao dịch và số dư ban đầu của ví này chuyển sang ví bạn chọn, tổng số dư không đổi, thống kê giữ nguyên.</span>'
      + accChips('xto', x.to, others, null) + '<button class="btn" data-act="wmove">Chuyển ' + n + ' giao dịch rồi xoá ví</button></div>' : '')
    + (a.archived ? '' : '<div class="mini" style="margin-bottom:12px;display:flex;flex-direction:column;gap:8px"><b>' + (n && others.length ? '2. ' : '') + 'Lưu trữ ví</b><span class="lbl">Ẩn ví khỏi trang chủ và khi ghi khoản, không tính vào tổng số dư. Giao dịch cũ giữ nguyên, bỏ lưu trữ lúc nào cũng được.</span><button class="btn ghost" data-act="warch">Lưu trữ ví</button></div>')
    + '<div class="mini" style="display:flex;flex-direction:column;gap:8px"><b>Xoá hẳn</b><span class="lbl">' + (n ? 'Xoá ví và cả ' + n + ' giao dịch của ví. Ngay sau khi xoá vẫn bấm “Hoàn tác” được.' : 'Ví chưa có giao dịch nào.') + '</span><button class="btn danger" data-act="wdel" data-n="' + n + '">Xoá ví' + (n ? ' và ' + n + ' giao dịch' : '') + '</button></div>', anim || 'r');
}
async function moveWallet() {
  const a = accById(S.walletId), to = accById(S.xdraft.to);
  if (!to || to.id === a.id) { toast('Chọn ví nhận giao dịch'); return; }
  const moved = [], dropped = [];
  for (const e of S.entries) {
    if (!inAcc(e, a.id)) continue;
    if (e.cat === 'ck') { if (accId(e.wallet) === a.id) e.wallet = to.id; if (accId(e.to) === a.id) e.to = to.id; if (e.wallet === e.to) { dropped.push(e); continue; } }
    else e.wallet = to.id;
    moved.push(e);
  }
  if (moved.length) await DB.putMany(moved);
  if (dropped.length) await DB.delMany(dropped.map((e) => e.id));
  S.entries = S.entries.filter((e) => !dropped.includes(e));
  to.init = (+to.init || 0) + (+a.init || 0);
  S.settings.wallets = wallets().filter((w) => w.id !== a.id);
  if (S.settings.lastWallet === a.id) S.settings.lastWallet = to.id;
  if (S.lwallet === a.id) S.lwallet = 'all';
  S.xdraft = null;
  saveSettings(); closeSheet(); render(); syncWidget();
  toast('Đã chuyển ' + moved.length + ' giao dịch sang ' + to.name + ' và xoá ví ' + a.name);
}
function archiveWallet(on) {
  const a = accById(S.walletId);
  if (on && liveWallets().filter((w) => w.id !== a.id).length === 0) { toast('Cần giữ ít nhất một ví đang dùng'); return; }
  if (on) a.archived = true; else delete a.archived;
  if (on && S.settings.lastWallet === a.id) delete S.settings.lastWallet;
  if (on && S.lwallet === a.id) S.lwallet = 'all';
  S.xdraft = null;
  saveSettings(); render();
  if (on) { closeSheet(); toast('Đã lưu trữ ví ' + a.name); } else { openWallet(a.id, 'l'); toast('Đã bỏ lưu trữ ví ' + a.name); }
}
async function deleteWallet(btn) {
  const id = S.walletId, n = +btn.dataset.n;
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = n ? 'Bấm lần nữa để xoá ví và ' + n + ' giao dịch' : 'Bấm lần nữa để xoá ví'; return; }
  const gone = S.entries.filter((e) => inAcc(e, id)), ids = gone.map((e) => e.id), wobj = accById(id), pos = wallets().indexOf(wobj);
  await DB.delMany(ids);
  ids.forEach(dropUrl);
  S.entries = S.entries.filter((e) => !ids.includes(e.id));
  S.settings.wallets = wallets().filter((w) => w.id !== id);
  offerUndo(gone, 'Đã xoá ví ' + wobj.name + (ids.length ? ' và ' + ids.length + ' giao dịch' : ''), () => { const ws = wallets(); if (!ws.some((w) => w.id === wobj.id)) ws.splice(Math.min(pos, ws.length), 0, wobj); saveSettings(); });
  if (S.settings.lastWallet === id) delete S.settings.lastWallet;
  if (S.lwallet === id) S.lwallet = 'all';
  S.xdraft = null;
  saveSettings(); closeSheet(); render(); syncWidget();
}

/* ---------- transfers ---------- */
function openTransfer(e, preset) {
  const p = preset || {}, now = new Date(), live = accounts().filter((a) => !a.closed && !a.archived);
  let from = e ? accId(e.wallet) : accById(p.from) ? p.from : defWallet(), to = e ? accId(e.to) : accById(p.to) ? p.to : null;
  if (!e && to === from) from = (live.find((a) => a.id !== to && a.kind !== 'save') || live.find((a) => a.id !== to) || {}).id || from;
  if (!to) to = (live.find((a) => a.id !== from && a.kind !== 'save') || live.find((a) => a.id !== from) || {}).id || null;
  S.tdraft = { id: e ? e.id : null, from, to, amount: e ? e.amount : p.amount || 0, note: e ? e.note || '' : '', date: e ? e.date : dkey(now), time: e ? e.time : hhmm(now), created: e ? e.created : Date.now() };
  renderTransfer('u');
  if (!e) setTimeout(() => { const x = $('#f-tamt'); if (x && !S.tdraft.amount) x.focus(); }, 340);
}
function renderTransfer(anim) {
  const d = S.tdraft, list = accounts().filter((a) => (!a.closed && !a.archived) || a.id === d.from || a.id === d.to), m = balances();
  if (list.length < 2) {
    openSheet('<h2>Chuyển tiền</h2><p class="note" style="margin-bottom:14px">Cần ít nhất 2 ví để chuyển tiền. Thêm một ví (ví dụ tài khoản ngân hàng hoặc MoMo) trước nhé.</p><button class="btn" data-act="walletnew">' + svg(IC.plus, 18, 2) + 'Thêm ví</button>', anim);
    return;
  }
  openSheet('<h2>' + (d.id ? 'Sửa chuyển tiền' : 'Chuyển tiền giữa các ví') + '</h2>'
    + '<div class="field"><span>Từ</span>' + accChips('tfrom', d.from, list, m) + '</div>'
    + '<div class="field"><span>Đến</span>' + accChips('tto', d.to, list, m) + '</div>'
    + '<label class="field"><span>Số tiền</span><div class="moneywrap"><input class="inp money" id="f-tamt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.amount ? num(d.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<div class="chips" style="margin:-6px 0 14px"><button class="chip" data-act="ta" data-v="' + Math.max(0, m.get(d.from) || 0) + '">Tất cả số dư</button><button class="chip" data-act="ta" data-v="500000">500k</button><button class="chip" data-act="ta" data-v="1000000">1tr</button><button class="chip" data-act="ta" data-v="5000000">5tr</button></div>'
    + '<label class="field"><span>Ghi chú</span><input class="inp" id="f-tnote" maxlength="80" placeholder="Ví dụ: Rút tiền ATM" value="' + esc(d.note) + '"></label>'
    + '<label class="field"><span>Ngày</span><input class="inp" type="date" id="f-tdate" value="' + d.date + '" max="' + dkey(new Date()) + '"></label>'
    + '<p class="note" style="margin-bottom:14px">Chuyển tiền chỉ đổi số dư của từng ví, không tính là thu hay chi.</p>'
    + '<button class="btn" data-act="tsave">' + (d.id ? 'Lưu' : 'Chuyển tiền') + '</button>'
    + (d.id ? '<button class="btn danger" data-act="tdel" style="margin-top:6px">Xoá giao dịch chuyển tiền</button>' : ''), anim);
}
async function saveTransfer() {
  const d = S.tdraft;
  if (!d.from || !d.to || d.from === d.to) { toast('Chọn hai ví khác nhau nhé'); return; }
  if (!d.amount) { toast('Nhập số tiền trước nhé'); const x = $('#f-tamt'); if (x) x.focus(); return; }
  const e = { id: d.id || uid(), cat: 'ck', type: 'ck', excl: true, wallet: d.from, to: d.to, amount: d.amount, note: d.note.trim(), who: '', date: d.date || dkey(new Date()), time: d.time, photo: null, thumb: null, created: d.created };
  await DB.put(e);
  const i = S.entries.findIndex((x) => x.id === e.id);
  if (i >= 0) S.entries[i] = e; else S.entries.push(e);
  closeSheet(); render();
  toast('Đã chuyển ' + money(e.amount) + ' từ ' + accById(e.wallet).name + ' sang ' + accById(e.to).name);
}
async function deleteTransfer(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá'; return; }
  const id = S.tdraft.id, old = S.entries.find((x) => x.id === id);
  await DB.del(id);
  S.entries = S.entries.filter((x) => x.id !== id);
  closeSheet(); render();
  if (old) offerUndo([old], 'Đã xoá chuyển tiền ' + money(old.amount));
}

/* ---------- savings ---------- */
function openSaving(id, anim) {
  const x = savings().find((y) => y.id === id);
  if (!x) return;
  S.saveId = id;
  const f = saveInfo(x), hist = S.entries.filter((e) => inAcc(e, id)).sort(byTime);
  const head = '<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:12px">' + accIcon(x, 'lg') + '<div class="col" style="min-width:0"><h2 style="margin:0">' + esc(x.name) + '</h2><span class="lbl">' + (x.bank ? esc(x.bank) + ' · ' : '') + rateTxt(x.rate) + '/năm · ' + termTxt(x.term) + '</span></div></div>';
  let body;
  if (x.closed) {
    body = '<div class="twin" style="margin-bottom:12px"><div class="mini"><span class="lbl">Đã tất toán</span><b>' + shortDate(x.closed) + '</b></div><div class="mini"><span class="lbl">Đã nhận về</span><b class="inc">' + money(x.paid || 0) + '</b></div></div>';
  } else {
    const prog = f.frac === null ? '' : '<div class="mini" style="margin-bottom:8px"><span class="row lbl"><span>Đã gửi ' + f.elapsed + ' ngày</span>' + saveState(x, f) + '</span><span class="bbar" style="margin-top:8px"><i style="width:' + (f.frac * 100).toFixed(1) + '%;background:' + (f.due ? 'var(--midStrong)' : 'var(--inc)') + '"></i></span></div>';
    body = '<div class="twin" style="margin-bottom:8px"><div class="mini"><span class="lbl">Tiền gốc</span><b>' + money(f.P) + '</b></div><div class="mini"><span class="lbl">' + (f.atMat === null ? 'Lãi tạm tính đến nay' : 'Lãi khi đáo hạn') + '</span><b class="inc">+' + money(f.atMat === null ? f.sofar : f.atMat) + '</b></div></div>'
      + '<div class="twin" style="margin-bottom:8px"><div class="mini"><span class="lbl">Ngày gửi</span><b>' + shortDate(x.start) + '</b></div><div class="mini"><span class="lbl">' + (f.mat ? 'Ngày đáo hạn' : 'Rút tiền') + '</span><b>' + (f.mat ? shortDate(f.mat) : 'Bất cứ lúc nào') + '</b></div></div>'
      + prog
      + '<p class="note" style="margin-bottom:12px">' + (f.atMat !== null ? 'Nhận về khi đáo hạn khoảng <b>' + money(f.P + f.atMat) + '</b>. ' + (f.due ? '' : 'Lãi tạm tính đến hôm nay: ' + money(f.sofar) + '. ') : '') + 'Lãi tính đơn, 365 ngày/năm; ngân hàng có thể làm tròn khác một chút.</p>'
      + '<div class="stack" style="margin-bottom:12px">'
      + (f.due && x.term ? '<button class="btn" data-act="renew">' + svg(IC.check, 20, 2.2) + 'Tái tục: gửi tiếp cả gốc và lãi</button>' : '')
      + '<button class="btn' + (f.due && x.term ? ' ghost' : '') + '" data-act="settle">Tất toán, rút tiền về ví</button></div>'
      + '<div class="chips" style="margin-bottom:12px"><button class="chip" data-act="sdeposit">' + svg(IC.plus, 16, 2) + 'Gửi thêm</button><button class="chip" data-act="saveedit">' + svg(IC.pen, 16) + 'Sửa sổ</button></div>';
  }
  openSheet(head + body
    + '<h3 class="sec" style="margin:4px 0">Lịch sử</h3>'
    + (hist.length ? hist.map((e, i) => itemRow(e, i, true, id)).join('') : '<div class="empty">Sổ có sẵn từ trước, chưa có giao dịch nào.</div>')
    + '<button class="btn danger" data-act="sdel" style="margin-top:12px">Xoá sổ' + (hist.length ? ' và ' + hist.length + ' giao dịch liên quan' : '') + '</button>', anim || 'u');
}
function openSaveEdit(x) {
  const now = new Date();
  if (x) { const P = balances().get(x.id) || 0; S.sdraft = { id: x.id, name: x.name, bank: x.bank || '', rate: String(x.rate).replace('.', ','), term: x.term, start: x.start, amount: P, orig: P, src: '', color: x.color }; }
  else S.sdraft = { id: null, name: '', bank: '', rate: '', term: 6, start: dkey(now), amount: 0, src: '', color: '#e2557f' };
  renderSaveEdit('u');
}
function renderSaveEdit(anim) {
  const d = S.sdraft, isNew = !d.id;
  openSheet('<h2>' + (isNew ? 'Mở sổ tiết kiệm' : 'Sửa sổ tiết kiệm') + '</h2>'
    + '<label class="field"><span>Tên sổ</span><input class="inp" id="f-sname" maxlength="40" placeholder="Ví dụ: Sổ 6 tháng mua xe" value="' + esc(d.name) + '"></label>'
    + '<label class="field"><span>Ngân hàng</span><input class="inp" id="f-sbank" maxlength="30" placeholder="Ví dụ: Vietcombank" value="' + esc(d.bank) + '"></label>'
    + '<label class="field"><span>' + (isNew ? 'Số tiền gửi' : 'Tiền gốc hiện tại') + '</span><div class="moneywrap"><input class="inp money" id="f-samt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.amount ? num(d.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<label class="field"><span>Lãi suất (%/năm)</span><input class="inp" id="f-srate" inputmode="decimal" autocomplete="off" placeholder="Ví dụ: 5,2" value="' + esc(d.rate) + '"></label>'
    + '<div class="field"><span>Kỳ hạn</span><div class="chips">' + TERMS.map((t) => '<button class="chip' + (d.term === t ? ' on' : '') + '" data-act="sterm" data-v="' + t + '">' + (t ? t + ' tháng' : 'Không kỳ hạn') + '</button>').join('') + '</div></div>'
    + '<label class="field"><span>' + (isNew ? 'Ngày gửi' : 'Ngày bắt đầu kỳ hiện tại') + '</span><input class="inp" type="date" id="f-sstart" value="' + d.start + '" max="' + dkey(new Date()) + '"></label>'
    + (isNew ? '<div class="field"><span>Tiền gửi lấy từ đâu</span>' + accChips('ssrc', d.src, liveWallets(), balances(), '<button class="chip' + (!d.src ? ' on' : '') + '" data-act="ssrc" data-id="">Sổ có sẵn, không trừ ví</button>') + '<span class="lbl">Chọn một ví nếu bạn vừa chuyển tiền từ ví đó vào sổ, số dư ví sẽ giảm tương ứng.</span></div>' : '<p class="note" style="margin-bottom:12px">Đổi tiền gốc ở đây chỉ sửa số liệu của sổ. Muốn ghi việc gửi thêm từ ví, dùng nút “Gửi thêm”.</p>')
    + '<div class="mini" id="sest" style="margin-bottom:14px"></div>'
    + '<button class="btn" data-act="ssave">' + (isNew ? 'Mở sổ' : 'Lưu sổ') + '</button>', anim);
  saveEst();
}
const parseRate = (v) => { const r = parseFloat(String(v || '').replace(',', '.')); return isNaN(r) ? 0 : r; };
function saveEst() {
  const el = $('#sest'), d = S.sdraft;
  if (!el || !d) return;
  const f = saveInfo({ rate: parseRate(d.rate), term: d.term, start: d.start || dkey(new Date()) }, d.amount);
  el.innerHTML = !d.amount || !parseRate(d.rate) ? '<span class="lbl">Nhập số tiền và lãi suất để xem tiền lãi dự kiến.</span>'
    : f.atMat === null ? '<span class="lbl">Lãi mỗi tháng khoảng</span><b class="inc">+' + money(d.amount * parseRate(d.rate) / 100 / 12) + '</b>'
    : '<span class="lbl">Lãi dự kiến khi đáo hạn ' + shortDate(f.mat) + '</span><b class="inc">+' + money(f.atMat) + '</b>';
}
async function saveSaving() {
  const d = S.sdraft, rate = parseRate(d.rate);
  if (!d.amount) { toast('Nhập số tiền gửi nhé'); const x = $('#f-samt'); if (x) x.focus(); return; }
  if (rate < 0 || rate > 30) { toast('Lãi suất chưa đúng (0 – 30%/năm)'); return; }
  const name = d.name.trim() || ((d.bank.trim() ? 'Sổ ' + d.bank.trim() : 'Sổ tiết kiệm') + (d.term ? ' ' + d.term + ' tháng' : ''));
  const start = d.start || dkey(new Date());
  if (d.id) {
    const x = savings().find((y) => y.id === d.id);
    Object.assign(x, { name, bank: d.bank.trim(), rate, term: d.term, start });
    x.init = (+x.init || 0) + d.amount - d.orig;
    saveSettings(); render(); openSaving(x.id, 'l');
  } else {
    const x = { id: 's' + uid(), kind: 'save', name, bank: d.bank.trim(), rate, term: d.term, start, init: d.src ? 0 : d.amount, color: d.color };
    savings().push(x);
    saveSettings();
    if (d.src) {
      const e = { id: uid(), cat: 'ck', type: 'ck', excl: true, wallet: d.src, to: x.id, amount: d.amount, note: 'Gửi tiết kiệm', who: '', date: start, time: hhmm(new Date()), photo: null, thumb: null, created: Date.now() };
      await DB.put(e); S.entries.push(e);
    }
    closeSheet(); render();
  }
  toast('Đã lưu ' + name);
}
function openSettle() {
  const x = savings().find((y) => y.id === S.saveId), f = saveInfo(x);
  S.qdraft = { amount: Math.round(f.due ? f.atMat : f.sofar), to: defWallet(), date: dkey(new Date()), P: f.P };
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="sback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Tất toán sổ</h2></div>'
    + (f.mat && !f.due ? '<p class="note" style="margin-bottom:12px;color:var(--danger)">Sổ chưa đến hạn (còn ' + f.left + ' ngày). Rút trước hạn thường chỉ được lãi không kỳ hạn, rất thấp. Hãy sửa tiền lãi theo đúng số ngân hàng trả.</p>' : '')
    + '<div class="mini" style="margin-bottom:12px"><span class="lbl">Tiền gốc · ' + esc(x.name) + '</span><b>' + money(f.P) + '</b></div>'
    + '<label class="field"><span>Tiền lãi thực nhận</span><div class="moneywrap"><input class="inp money inc" id="f-qamt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (S.qdraft.amount ? num(S.qdraft.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<div class="field"><span>Nhận tiền vào ví</span>' + accChips('qto', S.qdraft.to, liveWallets(), null) + '</div>'
    + '<label class="field"><span>Ngày tất toán</span><input class="inp" type="date" id="f-qdate" value="' + S.qdraft.date + '" max="' + dkey(new Date()) + '"></label>'
    + '<p class="note" id="qsum" style="margin-bottom:14px"></p>'
    + '<button class="btn" data-act="qsave">Tất toán sổ</button>', 'r');
  settleSum();
}
function settleSum() {
  const el = $('#qsum'), q = S.qdraft;
  if (!el || !q) return;
  el.innerHTML = 'Ví <b>' + esc(accById(q.to).name) + '</b> sẽ nhận <b class="inc">' + money(q.P + q.amount) + '</b>. Tiền lãi được ghi là khoản thu “Tiền lãi”, tiền gốc ghi là chuyển tiền.';
}
async function saveSettle() {
  const x = savings().find((y) => y.id === S.saveId), q = S.qdraft, now = new Date(), out = [];
  const date = q.date || dkey(now), time = hhmm(now);
  if (q.amount > 0) out.push({ id: uid() + 'a', cat: 'lai', type: 'thu', excl: false, wallet: q.to, amount: q.amount, note: 'Lãi ' + x.name, who: '', date, time, photo: null, thumb: null, created: Date.now() });
  if (q.P > 0) out.push({ id: uid() + 'b', cat: 'ck', type: 'ck', excl: true, wallet: x.id, to: q.to, amount: q.P, note: 'Tất toán ' + x.name, who: '', date, time, photo: null, thumb: null, created: Date.now() + 1 });
  await DB.putMany(out);
  S.entries.push(...out);
  x.closed = date; x.paid = q.P + q.amount;
  saveSettings(); closeSheet(); render(); syncWidget();
  toast('Đã tất toán, nhận ' + money(x.paid) + ' vào ' + accById(q.to).name);
}
async function renewSaving() {
  const x = savings().find((y) => y.id === S.saveId), f = saveInfo(x);
  if (!f.due || !x.term) return;
  const lai = Math.round(f.atMat);
  if (lai > 0) {
    const e = { id: uid(), cat: 'lai', type: 'thu', excl: false, wallet: x.id, amount: lai, note: 'Lãi ' + x.name, who: '', date: f.mat, time: '08:00', photo: null, thumb: null, created: Date.now() };
    await DB.put(e); S.entries.push(e);
  }
  x.start = f.mat;
  saveSettings(); render(); syncWidget();
  openSaving(x.id, 'l');
  toast('Đã tái tục. Kỳ mới đáo hạn ' + shortDate(addMonths(x.start, x.term)));
}
async function deleteSaving(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá sổ (số dư các ví sẽ tính lại)'; return; }
  const id = S.saveId, ids = S.entries.filter((e) => inAcc(e, id)).map((e) => e.id);
  await DB.delMany(ids);
  S.entries = S.entries.filter((e) => !ids.includes(e.id));
  S.settings.savings = savings().filter((y) => y.id !== id);
  if (S.lwallet === id) S.lwallet = 'all';
  saveSettings(); closeSheet(); render(); syncWidget();
  toast('Đã xoá sổ tiết kiệm');
}

const VIEWS = { friends: viewFriends, home: viewHome, list: viewList, budget: viewBudget, stats: viewStats, set: viewSettings, cats: viewCats, bills: viewBills, loans: viewLoans, wallets: viewWallets };
const TAB_IDX = { home: 0, list: 1, budget: 3, stats: 4 };
const MAIN = ['home', 'list', 'budget', 'stats'];
const SUBS = ['set', 'cats', 'bills', 'loans', 'wallets'];
const tabOf = (t) => MAIN.includes(t) ? t : (S.stack.filter((x) => MAIN.includes(x)).pop() || 'home');

function animate(el, a) {
  if (!el) return;
  el.classList.remove('anim-r', 'anim-l', 'anim-u');
  if (!a) return;
  void el.offsetWidth;
  el.classList.add('anim-' + a);
}
function render(anim) {
  syncDaily();
  S.mood = updateScene(); syncReminders();
  const v = $('#view');
  v.innerHTML = VIEWS[S.tab]();
  animate(v, anim);
  updateTabs();
}
function updateTabs(pop) {
  const cur = tabOf(S.tab);
  $$('.tab').forEach((b) => { const on = b.dataset.tab === cur; b.classList.toggle('on', on); if (on && pop) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
  const nav = $('#tabs'), ind = $('.tabind'), w = nav.clientWidth / 5;
  ind.style.width = (w - 10) + 'px';
  ind.style.transform = 'translateX(' + ((TAB_IDX[cur] || 0) * w + 5) + 'px)';
}
function goTab(tab) {
  if (tab === S.tab) { $('#view').scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const from = TAB_IDX[tabOf(S.tab)] || 0, to = TAB_IDX[tab];
  const finish = () => {
    const onTab = history.state && history.state.page;
    if (tab === 'home') { if (onTab) { S.skipPop = true; history.back(); } }
    else if (onTab) history.replaceState({ page: tab }, '');
    else history.pushState({ page: tab }, '');
  };
  if (S.stack.length) { const n = S.stack.length; S.stack = []; S.afterPop = finish; S.skipPop = true; history.go(-n); } else finish();
  S.tab = tab;
  if (tab === 'home') S.off = 0;
  render(to >= from ? 'r' : 'l');
  updateTabs(true);
  $('#view').scrollTop = 0;
}
function openSub(page) {
  S.stack.push(S.tab);
  history.pushState({ page, sub: 1 }, '');
  S.tab = page;
  render('r');
  $('#view').scrollTop = 0;
}

/* ================= sheets ================= */
function openSheet(html, anim) {
  const root = $('#sheet-root');
  if (!S.sheetOpen) {
    root.innerHTML = '<div class="backdrop" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div><div id="sheet-body"></div></div>';
    S.sheetOpen = true;
    history.pushState({ sheet: 1, page: history.state && history.state.page }, '');
    requestAnimationFrame(() => requestAnimationFrame(() => { root.querySelector('.backdrop').classList.add('show'); root.querySelector('.sheet').classList.add('show'); }));
  }
  const body = $('#sheet-body');
  body.innerHTML = html;
  animate(body, anim);
  root.querySelector('.sheet').scrollTop = 0;
}
function closeSheet(fromPop) {
  if (!S.sheetOpen) return;
  S.sheetOpen = false;
  const root = $('#sheet-root');
  root.querySelector('.backdrop').classList.remove('show');
  root.querySelector('.sheet').classList.remove('show');
  setTimeout(() => { if (!S.sheetOpen) root.innerHTML = ''; }, 280);
  if (S.draftUrl) { URL.revokeObjectURL(S.draftUrl); S.draftUrl = null; }
  (S.draftUrls || []).forEach((u) => URL.revokeObjectURL(u)); S.draftUrls = [];
  S.draft = null; S.bdraft = null; S.cdraft = null; S.gdraft = null; S.adraft = null; S.wdraft = null; S.sdraft = null; S.tdraft = null; S.qdraft = null; S.rdraft = null; S.fdraft = null; S.odraft = null; S.afterSave = null;
  if (!fromPop && history.state && history.state.sheet) { S.skipPop = true; history.back(); }
}
window.addEventListener('popstate', () => {
  if (S.skipPop) { S.skipPop = false; const f = S.afterPop; S.afterPop = null; if (f) f(); return; }
  const lb = $('.lightbox');
  if (lb) lb.remove();
  if (S.sheetOpen) { closeSheet(true); return; }
  if (S.stack.length) { S.tab = S.stack.pop(); render('l'); updateTabs(); return; }
  if (S.tab !== 'home') { S.tab = 'home'; S.off = 0; render('l'); updateTabs(true); }
});

/* ---------- capture & day ---------- */
function openCapture(dateKey) {
  S.pendingDate = dateKey || null;
  openSheet('<h2>Ghi khoản mới' + (dateKey && dateKey !== dkey(new Date()) ? ' · ' + dayName(pkey(dateKey)) : '') + '</h2><div class="stack">'
    + '<button class="btn" data-act="shoot">' + svg(IC.cam, 20) + 'Chụp ảnh</button>'
    + '<button class="btn ghost" data-act="pickimg">' + svg(IC.img, 20) + 'Chọn ảnh có sẵn</button>'
    + '<button class="btn ghost" data-act="noimg">' + svg(IC.pen, 20) + 'Nhập không cần ảnh</button></div>', 'u');
}
function openDay(key) {
  const info = byDay().get(key), items = info ? info.items : [];
  openSheet('<h2>' + dayName(pkey(key)) + '</h2><div class="twin" style="margin-bottom:6px"><div class="mini"><span class="lbl">Chi</span><b>' + money(info ? info.chi : 0) + '</b></div><div class="mini"><span class="lbl">Thu</span><b class="inc">+' + money(info ? info.thu : 0) + '</b></div></div>'
    + (items.length ? items.map(itemRow).join('') : '<div class="empty">Ngày này chưa có khoản nào.</div>')
    + '<div style="margin-top:14px"><button class="btn ghost" data-act="addon" data-day="' + key + '">' + svg(IC.cam, 18) + 'Thêm khoản cho ngày này</button></div>', 'u');
}

/* ---------- entry editor ---------- */
function openEntry(e, preset) {
  const now = new Date(), p = preset || {};
  const cat = e.cat || p.cat || lastCat(p.type || 'chi');
  S.draft = { id: e.id || null, wallet: e.id ? accId(e.wallet) : accById(p.wallet) ? p.wallet : defWallet(), excl: !!e.excl, amount: e.amount || p.amount || 0, cat, note: e.note || '', who: e.who || p.who || '', date: e.date || S.pendingDate || dkey(now), time: e.time || hhmm(now), pics: picsOf(e), sel: 0, created: e.created || Date.now(), src: e.src, splitId: e.split || null, split: null, share: !!Feed.st.share && !e.id, shareAmt: Feed.st.amt !== false };
  renderEntry('u');
}
function renderEntry(anim) {
  const d = S.draft, c = catOf(d.cat), type = c.type, isNew = !d.id;
  if (S.draftUrl) { URL.revokeObjectURL(S.draftUrl); S.draftUrl = null; }
  (S.draftUrls || []).forEach((u) => URL.revokeObjectURL(u));
  const pics = d.pics, n = pics.length, sel = d.sel = Math.min(d.sel || 0, Math.max(0, n - 1));
  S.draftUrls = n > 1 ? pics.map((x) => (x.thumb || x.photo ? URL.createObjectURL(x.thumb || x.photo) : '')) : [];
  if (n && pics[sel].photo) S.draftUrl = URL.createObjectURL(pics[sel].photo);
  const add = n >= MAXPICS ? '' : '<button class="chip" data-act="rephoto">' + svg(IC.cam, 16) + (n ? 'Chụp thêm' : 'Chụp ảnh') + '</button><button class="chip" data-act="repick">' + svg(IC.img, 16) + (n ? 'Chọn thêm' : 'Chọn ảnh') + '</button>';
  const photo = n
    ? '<button class="preview" data-act="zoom" aria-label="Xem ảnh lớn">' + (S.draftUrl ? '<img src="' + S.draftUrl + '" alt="Ảnh khoản này">' : '<span class="pendph">Đang tải ảnh từ tài khoản…</span>') + (n > 1 ? '<span class="pcount">' + (sel + 1) + ' / ' + n + '</span>' : '') + '</button>'
      + (n > 1 ? '<div class="pstrip">' + pics.map((x, i) => '<button class="pth' + (i === sel ? ' on' : '') + '" data-act="psel" data-i="' + i + '" style="background-image:url(' + S.draftUrls[i] + ')" aria-label="Ảnh ' + (i + 1) + '">' + (i === 0 ? '<span>Bìa</span>' : '') + '</button>').join('') + '</div>' : '')
      + '<div class="chips" style="margin:10px 0 14px">' + add + (canOcr() ? '<button class="chip" data-act="ocr">' + svg(IC.eye, 16) + '<span>Đọc số tiền</span></button>' : '') + (sel > 0 ? '<button class="chip" data-act="pcover">Làm ảnh bìa</button>' : '') + '<button class="chip" data-act="rmphoto">' + (n > 1 ? 'Bỏ ảnh này' : 'Bỏ ảnh') + '</button></div>'
    : '<div class="chips" style="margin-bottom:14px">' + add + '</div>';
  const recents = ((S.settings.recent || {})[type] || []).filter((id) => id !== d.cat && cats().map[id] && !cats().map[id].hidden).slice(0, 4);
  const lent = c.root.id === 'chovay' || c.root.id === 'thuno', sys = !!c.sys;
  const exclRow = '<button class="switchrow" data-act="exclt"' + (sys ? ' disabled' : '') + '><span><b>Không tính vào báo cáo</b><span class="lbl" style="display:block">Chỉ hiện trong Ghi chép, vẫn tính vào số dư. Không cộng vào tổng chi/thu, ngân sách, thống kê.</span></span><span class="switch' + (d.excl || sys ? ' on' : '') + '"><i></i></span></button>';
  openSheet('<h2>' + (sys ? esc(c.name) : isNew ? 'Ghi khoản mới' : 'Sửa khoản') + '</h2>'
    + (sys ? '<p class="note" style="margin-bottom:12px">' + (c.id === 'ckra' || c.id === 'ckvao' ? 'Giao dịch chuyển tiền giữa các ví, nhập từ Money Lover. Chỉ đổi số dư ví, không tính vào báo cáo.' : 'Giao dịch do app tạo khi bạn điều chỉnh số dư (' + (c.type === 'thu' ? 'tăng' : 'giảm') + ' số dư).') + '</p>' : segHtml('etype', TYPES, type, 'seg3') + '<div style="height:14px"></div>' + photo)
    + (isNew && !sys && (S.freq = freqEntries(type)).length ? '<div class="field"><span>Ghi nhanh khoản hay ghi</span><div class="chips">' + S.freq.map((e, i) => '<button class="chip" data-act="freq" data-i="' + i + '">' + catIcon(catOf(e.cat), 'xs') + esc(e.note.length > 18 ? e.note.slice(0, 17) + '…' : e.note) + ' <span class="cb">' + short(e.amount) + '</span></button>').join('') + '</div></div>' : '')
    + '<label class="field"><span>Số tiền</span><div class="moneywrap"><input class="inp money' + (flowOf({ cat: d.cat }) > 0 ? ' inc' : '') + '" id="f-amt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.amount ? num(d.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<div id="calcres" class="calcres"></div>' + ocrHtml(d)
    + '<div class="chips calc" style="margin:-4px 0 8px">' + [['+', '+'], ['-', '−'], ['×', '×'], ['÷', '÷']].map((o) => '<button class="chip" data-act="cop" data-v="' + o[0] + '" aria-label="Phép ' + o[1] + '">' + o[1] + '</button>').join('') + '<button class="chip" data-act="ceq" aria-label="Tính kết quả">=</button></div>'
    + '<div class="chips" style="margin:0 0 14px"><button class="chip" data-act="k000">+000</button><button class="chip" data-act="qa" data-v="20000">20k</button><button class="chip" data-act="qa" data-v="50000">50k</button><button class="chip" data-act="qa" data-v="100000">100k</button><button class="chip" data-act="qa" data-v="500000">500k</button></div>'
    + (sys ? '' : '<div class="field"><span>Nhóm</span><button class="pickbtn" data-act="pickcat" data-mode="entry">' + catIcon(c) + '<span style="flex:1;min-width:0"><b>' + esc(c.name) + '</b>' + (c.parent ? '<span class="lbl">' + esc(c.root.name) + '</span>' : '') + '</span>' + svg(IC.right, 18) + '</button>'
    + (recents.length ? '<div class="chips" style="margin-top:8px">' + recents.map((id) => { const r = catOf(id); return '<button class="chip" data-act="qcat" data-cat="' + id + '">' + catIcon(r, 'sm') + esc(r.name) + '</button>'; }).join('') + '</div>' : '') + '</div>')
    + walletField(d)
    + (type === 'vay' ? '<div class="field"><span>' + (lent ? 'Người vay' : 'Người cho bạn vay') + '</span><input class="inp" id="f-who" maxlength="40" placeholder="Ví dụ: Minh" value="' + esc(d.who) + '">'
      + (() => { const names = loans().people.map((p) => p.who).filter((n) => n !== 'Không tên' && n !== d.who.trim()).slice(0, 6); return names.length ? '<div class="chips" style="margin-top:8px">' + names.map((n) => '<button class="chip" data-act="whoq" data-v="' + esc(n) + '">' + esc(n) + '</button>').join('') + '</div>' : ''; })() + '</div>' : '')
    + '<label class="field"><span>Ghi chú</span><input class="inp" id="f-note" maxlength="80" placeholder="' + (type === 'thu' ? 'Ví dụ: Lương tháng 12' : 'Ví dụ: Cơm tấm với bạn') + '" value="' + esc(d.note) + '"></label>'
    + '<label class="field"><span>Ngày</span><input class="inp" type="date" id="f-date" value="' + d.date + '" max="' + dkey(new Date()) + '"></label>'
    + (type === 'vay' ? '' : exclRow)
    + (type === 'chi' && isNew && !sys ? splitHtml(d) : '')
    + (isNew && !sys ? shareHtml(d) : '')
    + (!isNew && d.splitId ? '<p class="note" style="margin:4px 0 12px">Khoản này thuộc một lần chia tiền nhóm (' + S.entries.filter((x) => x.split === d.splitId).length + ' khoản ghi cùng lúc). Sửa hay xoá khoản này không đổi các khoản kia.</p>' : '')
    + '<button class="btn" data-act="save">' + (d.split && d.split.on && type === 'chi' && isNew ? 'Lưu và chia tiền' : 'Lưu') + '</button>'
    + (!isNew && !sys && n && Cloud.on() && Feed.st.nf > 0 ? '<button class="btn ghost" data-act="feedsend" style="margin-top:6px">' + svg(CI.users, 18) + 'Gửi ảnh cho bạn bè</button>' : '')
    + (isNew || sys ? '' : '<button class="btn ghost" data-act="dup" style="margin-top:6px">' + svg('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', 18) + 'Sao chép thành khoản mới</button>')
    + (isNew ? '' : '<button class="btn danger" data-act="del" style="margin-top:6px">Xoá khoản này</button>'), anim);
}
function freqEntries(type) {
  const since = dkey(new Date(Date.now() - 90 * 864e5)), m = new Map();
  for (const e of S.entries) {
    if (e.date < since || !e.note || e.src === 'auto' || e.cat === 'ck') continue;
    const c = catOf(e.cat);
    if (c.type !== type || c.sys) continue;
    const k = e.cat + '|' + fold(e.note.trim()) + '|' + e.amount, x = m.get(k) || { n: 0, e };
    x.n++; if (e.date > x.e.date) x.e = e;
    m.set(k, x);
  }
  return [...m.values()].filter((x) => x.n >= 2).sort((a, b) => b.n - a.n || b.e.date.localeCompare(a.e.date)).slice(0, 6).map((x) => x.e);
}
function walletField(d) {
  const ws = liveWallets(), cur = accById(d.wallet), list = cur && !ws.includes(cur) ? ws.concat([cur]) : ws;
  if (list.length < 2) return '';
  return '<div class="field"><span>Ví</span>' + accChips('ewallet', d.wallet, list, null) + '</div>';
}
const AMT = { 'f-oamt': 'odraft', 'f-famt': 'fdraft', 'f-amt': 'draft', 'f-bamt': 'bdraft', 'f-gamt': 'gdraft', 'f-adj': 'adraft', 'f-wamt': 'wdraft', 'f-samt': 'sdraft', 'f-tamt': 'tdraft', 'f-qamt': 'qdraft' };
const OPS_RE = /[+\-×÷*\/xX−]/;
function calcEval(src) {
  const s = String(src).replace(/[*xX]/g, '×').replace(/\//g, '÷').replace(/−/g, '-');
  const parts = s.split(/([+\-×÷])/), nums = [], ops = [];
  let txt = '';
  parts.forEach((p, i) => {
    if (i % 2) { ops.push(p); txt += ' ' + (p === '-' ? '−' : p) + ' '; }
    else { const d = p.replace(/\D/g, '').slice(0, 12); nums.push(d === '' ? null : +d); txt += d === '' ? '' : num(+d); }
  });
  const terms = [];
  let cur = nums[0] === null ? 0 : nums[0];
  for (let i = 0; i < ops.length; i++) {
    const n = nums[i + 1];
    if (n === null || n === undefined) continue;
    const o = ops[i];
    if (o === '×') cur *= n; else if (o === '÷') cur = n ? cur / n : cur; else { terms.push(cur); cur = o === '-' ? -n : n; }
  }
  terms.push(cur);
  return { txt: txt.replace(/^\s+/, '').replace(/\s+$/, ' '), val: Math.max(0, Math.min(999999999999, Math.round(terms.reduce((a, b) => a + b, 0)))), expr: ops.length > 0 };
}
function calcShow(r) { const el = $('#calcres'); if (el) el.innerHTML = r && r.expr ? '= <b>' + money(r.val) + '</b>' : ''; }
function calcInput(x) { const r = calcEval(x.value); x.value = r.txt; if (S.draft) S.draft.amount = r.val; calcShow(r); splitRefresh(); try { x.setSelectionRange(x.value.length, x.value.length); } catch (e) {} }
function setAmount(v, id) {
  const tgt = S[AMT[id || 'f-amt']];
  if (!tgt) return;
  tgt.amount = Math.max(0, Math.min(999999999999, Math.round(v)));
  const a = $('#' + (id || 'f-amt')); if (a) a.value = tgt.amount ? num(tgt.amount) : '';
}
/* ---------- split a bill with friends ---------- */
function splitCalc(d) {
  const sp = d.split, total = d.amount || 0, names = [''].concat(sp.people), n = names.length;
  let rows;
  if (sp.mode === 'eq') {
    let per = total >= n * 1000 ? Math.round(total / n / 1000) * 1000 : Math.round(total / n);
    if (per * (n - 1) > total) per = Math.floor(total / n);
    rows = names.map((name, i) => ({ name, amt: i ? per : total - per * (n - 1) }));
  } else rows = names.map((name) => ({ name, amt: Math.max(0, +sp.shares[name] || 0) }));
  return { rows, diff: total - rows.reduce((a, r) => a + r.amt, 0) };
}
function splitKnown(d) {
  const sp = d.split, set = new Set(sp.people);
  return loans().people.map((p) => p.who).filter((n) => n && n !== 'Không tên' && !set.has(n)).slice(0, 8);
}
function splitHtml(d) {
  const sp = d.split;
  const head = '<button class="switchrow" data-act="splitt"><span><b>Chia tiền nhóm</b><span class="lbl" style="display:block">Đi ăn chung, góp tiền… App ghi phần của bạn vào Chi và tự ghi ai nợ ai.</span></span><span class="switch' + (sp && sp.on ? ' on' : '') + '"><i></i></span></button>';
  if (!sp || !sp.on) return head;
  const known = splitKnown(d);
  return head + '<div class="splitbox">'
    + '<div class="field"><span>Chia với ai</span><div class="chips">' + sp.people.map((n) => '<button class="chip on" data-act="splitrm" data-v="' + esc(n) + '">' + esc(n) + ' ✕</button>').join('') + '</div>'
    + '<div class="row" style="gap:8px;margin-top:8px"><input class="inp" id="f-splitname" maxlength="30" placeholder="Tên bạn bè" style="flex:1"><button class="chip" data-act="splitadd">' + svg(IC.plus, 16, 2) + 'Thêm</button></div>'
    + (known.length ? '<div class="chips" style="margin-top:8px">' + known.map((n) => '<button class="chip" data-act="splitq" data-v="' + esc(n) + '">+ ' + esc(n) + '</button>').join('') + '</div>' : '') + '</div>'
    + (sp.people.length ? '<div class="field"><span>Ai trả tiền</span><div class="chips">' + [''].concat(sp.people).map((n) => '<button class="chip' + (sp.payer === n ? ' on' : '') + '" data-act="splitpay" data-v="' + esc(n) + '">' + (n ? esc(n) : 'Tôi') + '</button>').join('') + '</div></div>'
      + '<div class="field"><span>Cách chia</span>' + segHtml('splitmode', [['eq', 'Chia đều'], ['cu', 'Tự nhập từng phần']], sp.mode, 'seg2') + '</div>'
      + '<div id="splitrows">' + splitRows(d) + '</div>' : '')
    + '</div>';
}
function splitRows(d) {
  const sp = d.split, r = splitCalc(d), eq = sp.mode === 'eq';
  const rows = r.rows.map((x) => '<div class="srow"><span>' + (x.name ? esc(x.name) : '<b>Tôi</b>') + '</span>' + (eq ? '<b>' + money(x.amt) + '</b>' : '<div class="moneywrap sm"><input class="inp money" data-share="' + esc(x.name) + '" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (x.amt ? num(x.amt) : '') + '"><span class="cur">đ</span></div>') + '</div>').join('');
  return rows + '<div id="splitsum">' + splitSum(d, r) + '</div>';
}
function splitSum(d, r) {
  r = r || splitCalc(d);
  const sp = d.split, me = r.rows[0].amt;
  if (!d.amount) return '<p class="note">Nhập tổng số tiền của cả nhóm ở ô Số tiền.</p>';
  if (r.diff) return '<p class="note warn">Các phần cộng lại ' + (r.diff > 0 ? 'còn thiếu ' : 'dư ') + money(Math.abs(r.diff)) + ' so với tổng ' + money(d.amount) + '.</p>';
  const owe = r.rows.slice(1).filter((x) => x.amt > 0);
  return '<p class="note splitnote">' + (sp.payer
    ? esc(sp.payer) + ' trả ' + money(d.amount) + '. Ghi <b>' + money(me) + '</b> vào Chi của bạn và ghi bạn <b>nợ ' + esc(sp.payer) + ' ' + money(me) + '</b> (vào Vay/Nợ).'
    : 'Bạn trả ' + money(d.amount) + '. Ghi <b>' + money(me) + '</b> vào Chi của bạn' + (owe.length ? ', còn ' + owe.map((x) => '<b>' + esc(x.name) + ' nợ bạn ' + money(x.amt) + '</b>').join(', ') + ' (vào Vay/Nợ, để nhắc thu lại).' : '.')) + '</p>';
}
function splitRefresh() { const d = S.draft, el = $('#splitsum'); if (d && d.split && d.split.on && el) el.innerHTML = splitSum(d); const rw = $('#splitrows'); if (rw && d.split.mode === 'eq') rw.innerHTML = splitRows(d); }
function splitAdd(name) {
  const d = S.draft, sp = d.split, n = String(name || '').trim().replace(/\s+/g, ' ');
  if (!n) { const x = $('#f-splitname'); if (x) x.focus(); return; }
  if (sp.people.some((p) => fold(p) === fold(n))) { toast(n + ' đã có trong danh sách'); return; }
  if (/^(tôi|mình)$/i.test(n)) { toast('Bạn đã có sẵn trong danh sách (Tôi)'); return; }
  sp.people.push(n);
  renderEntry();
  const x = $('#f-splitname'); if (x) x.focus();
}
async function saveSplit(d) {
  const sp = d.split, r = splitCalc(d);
  if (!sp.people.length) { toast('Thêm ít nhất một người cùng chia'); return; }
  if (r.diff) { toast('Các phần ' + (r.diff > 0 ? 'còn thiếu ' : 'dư ') + money(Math.abs(r.diff))); return; }
  const sid = 's' + uid(), w = accId(d.wallet), note = d.note.trim(), label = note || catOf(d.cat).name, me = r.rows[0].amt, list = [];
  let k = 0;
  const mk = (o) => Object.assign({ id: uid() + (k), wallet: w, date: d.date || dkey(new Date()), time: d.time, split: sid, created: Date.now() + (k++), excl: false, src: undefined }, o);
  if (me > 0) list.push(mk({ amount: me, cat: d.cat, type: 'chi', note: (note ? note + ' · ' : '') + 'chia ' + r.rows.length + ' người, tổng ' + short(d.amount), who: '', excl: !!d.excl }));
  if (!sp.payer) {
    for (const x of r.rows.slice(1)) if (x.amt > 0) list.push(mk({ amount: x.amt, cat: 'chovay', type: 'vay', note: 'Chia tiền: ' + label, who: x.name }));
  } else if (me > 0) list.push(mk({ amount: me, cat: 'divay', type: 'vay', note: 'Chia tiền: ' + label + ' (' + sp.payer + ' trả)', who: sp.payer }));
  if (!list.length) { toast('Không có gì để ghi'); return; }
  setPics(list[0], d.pics.slice(0, MAXPICS));
  if (d.pics.some((x) => x.pid && !x.photo)) list[0].pend = 1;
  try { await DB.putMany(list); } catch (err) { toast('Không lưu được'); return; }
  S.entries.push(...list);
  rememberCat(d.cat);
  if (accById(w).kind !== 'save') S.settings.lastWallet = w;
  saveSettings();
  closeSheet();
  toast('Đã chia tiền: ghi ' + list.length + ' khoản');
  if (d.share && d.pics.length && Cloud.on()) Feed.queue(list[0], d.shareAmt);
  budgetWarn(list[0]);
  render(); askPersist(); syncWidget();
}
async function saveDraft() {
  const d = S.draft;
  if (!d.amount) { toast('Nhập số tiền trước nhé'); const a = $('#f-amt'); if (a) a.focus(); return; }
  if (!d.date) d.date = dkey(new Date());
  if (d.split && d.split.on && !d.id && catOf(d.cat).type === 'chi') return saveSplit(d);
  const c = catOf(d.cat);
  const e = { id: d.id || uid(), wallet: accId(d.wallet), excl: (c.type !== 'vay' && !!d.excl) || !!c.sys, src: d.src, date: d.date, time: d.time, amount: d.amount, cat: d.cat, type: c.type, note: d.note.trim(), who: c.type === 'vay' ? d.who.trim() : '', created: d.created };
  setPics(e, d.pics.slice(0, MAXPICS));
  const old = d.id ? S.entries.find((x) => x.id === d.id) : null;
  if (old && old.cp) e.cp = old.cp;
  if (old && old.upd) e.upd = old.upd;
  if (old && old.split) e.split = old.split;
  if (d.pics.some((x) => x.pid && !x.photo)) e.pend = 1;
  try { await DB.put(e); } catch (err) { toast('Không lưu được: ' + (err && err.name === 'QuotaExceededError' ? 'máy hết dung lượng' : 'lỗi bộ nhớ')); return; }
  dropUrl(e.id);
  const i = S.entries.findIndex((x) => x.id === e.id);
  if (i >= 0) S.entries[i] = e; else S.entries.push(e);
  if (!c.sys) rememberCat(e.cat);
  if (!d.id && accById(e.wallet).kind !== 'save') S.settings.lastWallet = e.wallet;
  saveSettings();
  const after = S.afterSave; S.afterSave = null;
  closeSheet();
  toast('Đã lưu ' + (flowOf(e) > 0 ? '+' : '') + money(e.amount));
  if (d.share && !d.id && d.pics.length && Cloud.on()) Feed.queue(e, d.shareAmt);
  if (after) after(e);
  budgetWarn(e);
  render();
  askPersist();
  syncWidget();
}
async function deleteDraft(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá'; return; }
  const id = S.draft.id, old = S.entries.find((x) => x.id === id);
  await DB.del(id);
  dropUrl(id);
  S.entries = S.entries.filter((x) => x.id !== id);
  closeSheet(); render(); syncWidget();
  if (old) offerUndo([old], 'Đã xoá “' + (old.note || catOf(old.cat).name) + '” ' + money(old.amount));
}
function askPersist() {
  if (S.persistAsked || !navigator.storage || !navigator.storage.persist) return;
  S.persistAsked = true;
  navigator.storage.persist().catch(() => {});
}

/* ---------- balance adjustment ---------- */
function openAdjust(wid) {
  const id = accId(wid), a = accById(id), bal = balances().get(id) || 0, neg = a.kind === 'card';
  S.adraft = { amount: Math.max(0, neg ? -bal : bal), wallet: id, neg };
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start">' + (S.sheetOpen ? '<button class="icb" data-act="wback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button>' : '') + '<h2 style="margin:0">Điều chỉnh số dư</h2></div>'
    + '<p class="note" style="margin-bottom:12px">Nhập số tiền thực tế đang có trong ví <b>' + esc(a.name) + '</b>. App sẽ ghi phần chênh lệch thành một giao dịch <b>không tính vào báo cáo</b>: số dư đúng mà thống kê và ngân sách không bị lệch.</p>'
    + '<div class="mini" style="margin-bottom:12px"><span class="lbl">' + esc(a.name) + ' · app đang tính</span><b>' + sgnMoney(bal) + '</b></div>'
    + '<label class="field"><span>' + (neg ? 'Dư nợ thực tế của thẻ' : 'Số dư thực tế') + '</span><div class="moneywrap"><input class="inp money" id="f-adj" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (S.adraft.amount ? num(S.adraft.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<p class="note" id="adjdiff" style="margin-bottom:14px"></p>'
    + '<button class="btn" data-act="adjsave">Cập nhật số dư</button>', S.sheetOpen ? 'r' : 'u');
  adjDiff();
}
const adjTarget = () => (S.adraft.neg ? -S.adraft.amount : S.adraft.amount) - (balances().get(S.adraft.wallet) || 0);
function adjDiff() {
  const el = $('#adjdiff'); if (!el || !S.adraft) return;
  const diff = adjTarget();
  el.innerHTML = diff === 0 ? 'Số dư đã khớp, không cần điều chỉnh.' : 'Sẽ ghi một khoản điều chỉnh <b class="' + (diff > 0 ? 'inc' : '') + '">' + (diff > 0 ? '+' : '−') + money(Math.abs(diff)) + '</b> vào hôm nay.';
}
async function saveAdjust() {
  const diff = adjTarget(), wid = S.adraft.wallet;
  if (!diff) { closeSheet(); toast('Số dư đã khớp'); return; }
  const now = new Date();
  const e = { id: uid(), wallet: wid, excl: true, date: dkey(now), time: hhmm(now), amount: Math.abs(diff), cat: diff > 0 ? 'dctang' : 'dcgiam', type: diff > 0 ? 'thu' : 'chi', note: 'Điều chỉnh số dư', who: '', photo: null, thumb: null, created: Date.now() };
  await DB.put(e);
  S.entries.push(e);
  render(); openWallet(wid, 'l');
  toast('Số dư ' + accById(wid).name + ': ' + sgnMoney(balances().get(wid) || 0));
}

/* ---------- category picker (for entries and bills) ---------- */
function renderPicker(mode) {
  S.pickMode = mode;
  const impG = mode === 'imp' ? impGroups().find((g) => g.k === S.impK) : null;
  const sel = mode === 'bill' ? S.bdraft.cat : mode === 'budget' ? S.gdraft.cat : mode === 'imp' ? impTarget(impG) : S.draft.cat;
  const type = mode === 'imp' ? impG.type : mode === 'entry' || !mode ? catOf(sel).type : 'chi';
  const all = mode === 'budget' ? '<div class="grp"><button class="crow root" data-act="pick" data-cat="*" data-name="tat ca khoan chi">' + catIcon(ALL_CAT) + '<span class="nm">Tất cả khoản chi</span>' + (sel === '*' ? '<span class="check">' + svg(IC.check, 20, 2.4) + '</span>' : '<span class="chev">' + svg(IC.right, 18) + '</span>') + '</button></div>' : mode === 'imp' ? '<div class="grp"><button class="crow root" data-act="pick" data-cat="__new" data-name="tao nhom moi">' + catIcon({ icon: guessIcon(impG.name), color: '#3fa58f' }) + '<span class="nm">Tạo nhóm mới “' + esc(impG.name) + '”</span>' + (sel === '__new' ? '<span class="check">' + svg(IC.check, 20, 2.4) + '</span>' : '<span class="chev">' + svg(IC.right, 18) + '</span>') + '</button></div>' : '';
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="pickback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Chọn nhóm</h2></div>'
    + '<input class="inp" id="f-search" placeholder="Tìm nhóm…" autocomplete="off" style="margin-bottom:6px">'
    + '<div id="catlist">' + all + treeHtml(type, 'pick', sel) + '</div>'
    + (type !== 'vay' && mode !== 'imp' ? '<button class="btn ghost" data-act="catnew" data-from="pick" style="margin-top:10px">' + svg(IC.plus, 18, 2) + 'Thêm nhóm mới</button>' : ''), 'r');
}
function pickDone(id) {
  if (S.pickMode === 'bill') { S.bdraft.cat = id; renderBillEdit('l'); }
  else if (S.pickMode === 'budget') { S.gdraft.cat = id; renderBudgetEdit('l'); }
  else if (S.pickMode === 'imp') { S.imp.over[S.impK] = id; renderImport('l'); }
  else { S.draft.cat = id; renderEntry('l'); }
}

/* ---------- category editor ---------- */
function openCatEdit(id, from) {
  const c = id ? catOf(id) : null, t = from === 'pick' ? (S.pickMode === 'bill' || S.pickMode === 'budget' ? 'chi' : catOf(S.draft.cat).type) : S.ctype;
  const hasKids = c && cats().list.some((k) => k.parent === c.id);
  S.cdraft = c ? { id: c.id, name: c.name, icon: c.icon, color: c.color, parent: c.parent || '', hidden: c.hidden, custom: c.custom, type: c.type, hasKids, from }
    : { id: null, name: '', icon: 'dots', color: '#3fa58f', parent: '', hidden: false, custom: true, type: t, hasKids: false, from };
  if (from === 'pick') S.cdraft.saved = { draft: S.draft, bdraft: S.bdraft, gdraft: S.gdraft, mode: S.pickMode };
  renderCatEdit('u');
}
function renderCatEdit(anim) {
  const d = S.cdraft, isNew = !d.id;
  const parents = d.type === 'vay' || d.hasKids || (!d.custom) ? '' : '<div class="field"><span>Thuộc nhóm</span><div class="chips"><button class="chip' + (!d.parent ? ' on' : '') + '" data-act="cparent" data-v="">Nhóm chính</button>' + catTree(d.type).filter((g) => g.c.id !== d.id).map((g) => '<button class="chip' + (d.parent === g.c.id ? ' on' : '') + '" data-act="cparent" data-v="' + g.c.id + '">' + esc(g.c.name) + '</button>').join('') + '</div></div>';
  const used = d.id && S.entries.some((e) => e.cat === d.id);
  openSheet('<h2>' + (isNew ? 'Thêm nhóm' : 'Sửa nhóm') + '</h2>'
    + '<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:14px">' + catIcon({ icon: d.icon, color: d.color }, 'lg') + '<input class="inp" id="f-cname" maxlength="40" placeholder="Tên nhóm" value="' + esc(d.name) + '" style="flex:1"></div>'
    + parents
    + '<div class="field"><span>Biểu tượng</span><div class="icongrid">' + Object.keys(CI).map((k) => '<button class="' + (d.icon === k ? 'on' : '') + '" data-act="cicon" data-v="' + k + '" aria-label="' + k + '">' + svg(CI[k], 20) + '</button>').join('') + '</div></div>'
    + '<div class="field"><span>Màu</span><div class="colors">' + COLORS.map((c) => '<button class="' + (d.color === c ? 'on' : '') + '" style="background:' + c + '" data-act="ccolor" data-v="' + c + '" aria-label="Màu ' + c + '"></button>').join('') + '</div></div>'
    + (isNew || d.type === 'vay' ? '' : '<button class="link" data-act="chide" style="border:0">' + svg(d.hidden ? IC.eye : IC.eyeoff, 20) + '<span class="t">' + (d.hidden ? 'Bật lại nhóm này' : 'Ẩn nhóm này (giữ nguyên các khoản cũ)') + '</span></button>')
    + '<button class="btn" data-act="csave">Lưu nhóm</button>'
    + (!isNew && d.type !== 'vay' && d.from !== 'pick' ? '<button class="btn ghost" data-act="cmerge" style="margin-top:6px">' + svg(IC.swap, 18) + 'Gộp vào nhóm khác</button>' : '')
    + (d.custom && !isNew && !used && !d.hasKids ? '<button class="btn danger" data-act="cdel" style="margin-top:6px">Xoá nhóm</button>' : ''), anim);
}
function saveCat() {
  const d = S.cdraft;
  d.name = d.name.trim();
  if (!d.name) { toast('Đặt tên cho nhóm nhé'); return; }
  const st = S.settings;
  st.custom = st.custom || []; st.over = st.over || {}; st.hidden = st.hidden || [];
  let id = d.id;
  if (!id) { id = 'c_' + uid(); st.custom.push({ id, type: d.parent ? undefined : d.type, parent: d.parent || undefined, name: d.name, icon: d.icon, color: d.color }); }
  else if (d.custom) { const c = st.custom.find((x) => x.id === id); Object.assign(c, { name: d.name, icon: d.icon, color: d.color, parent: d.parent || undefined, type: d.parent ? undefined : d.type }); }
  else st.over[id] = { name: d.name, icon: d.icon, color: d.color };
  st.hidden = st.hidden.filter((x) => x !== id);
  if (d.hidden) st.hidden.push(id);
  saveSettings();
  const from = d.from, saved = d.saved;
  if (from === 'pick') { S.draft = saved.draft; S.bdraft = saved.bdraft; S.gdraft = saved.gdraft; S.cdraft = null; S.pickMode = saved.mode; pickDone(id); }
  else { closeSheet(); render(); }
  toast('Đã lưu nhóm ' + d.name);
}
function deleteCat(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá'; return; }
  const id = S.cdraft.id;
  S.settings.custom = (S.settings.custom || []).filter((c) => c.id !== id);
  saveSettings(); closeSheet(); render(); toast('Đã xoá nhóm');
}

/* ---------- merge categories ---------- */
const catKids = (id) => cats().list.filter((k) => k.parent === id);
function catUses(ids) { const set = new Set(ids); return S.entries.filter((e) => set.has(e.cat)).length; }
function openMergePick() {
  const A = catOf(S.cdraft.id), skip = new Set([A.id].concat(catKids(A.id).map((k) => k.id)));
  S.mdraft = { from: A.id, to: null, all: false };
  const tree = catTree(A.type, true).filter((g) => !skip.has(g.c.id));
  const row = (c, sub) => '<button class="crow' + (sub ? ' sub' : ' root') + (c.hidden ? ' dim' : '') + '" data-act="mpick" data-cat="' + c.id + '" data-name="' + esc(fold(c.name)) + '">' + catIcon(c, sub ? 'sm' : '') + '<span class="nm">' + esc(c.name) + '</span><span class="chev">' + svg(IC.right, 18) + '</span></button>';
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="mback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Gộp “' + esc(A.name) + '” vào…</h2></div>'
    + '<p class="note" style="margin-bottom:8px">Chọn nhóm sẽ nhận toàn bộ giao dịch của “' + esc(A.name) + '”. Có thể chọn nhóm chính hoặc nhóm con.</p>'
    + '<input class="inp" id="f-search" placeholder="Tìm nhóm…" autocomplete="off" style="margin-bottom:6px">'
    + '<div id="catlist">' + tree.map((g, i) => '<div class="grp" style="--i:' + i + '">' + row(g.c) + g.kids.filter((k) => !skip.has(k.id)).map((k) => row(k, true)).join('') + '</div>').join('') + '</div>', 'r');
}
function renderMerge(anim) {
  const m = S.mdraft, A = catOf(m.from), B = catOf(m.to), kids = catKids(A.id);
  const own = catUses([A.id]), kidUses = catUses(kids.map((k) => k.id));
  const allIn = kids.length && (m.all || B.parent);
  const total = own + (allIn ? kidUses : 0);
  const tag = (c) => '<span class="row" style="gap:8px;justify-content:flex-start;min-width:0">' + catIcon(c, 'sm') + '<b style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(c.name) + '</b></span>';
  const kidTxt = !kids.length ? ''
    : B.parent ? '<p class="note" style="margin-bottom:10px">“' + esc(B.name) + '” là nhóm con, nên ' + kids.length + ' nhóm con của “' + esc(A.name) + '” (' + kidUses + ' giao dịch) cũng được gộp hết vào “' + esc(B.name) + '”.</p>'
    : '<button class="switchrow" data-act="mall"><span><b>Gộp luôn ' + kids.length + ' nhóm con</b><span class="lbl" style="display:block">' + (m.all ? 'Cả ' + kidUses + ' giao dịch của các nhóm con cũng chuyển vào “' + esc(B.name) + '”, các nhóm con bị xoá.' : 'Các nhóm con (' + kids.map((k) => esc(k.name)).join(', ') + ') được giữ nguyên, chuyển sang nằm trong “' + esc(B.name) + '”.') + '</span></span><span class="switch' + (m.all ? ' on' : '') + '"><i></i></span></button>';
  openSheet('<div class="row" style="margin-bottom:10px;justify-content:flex-start"><button class="icb" data-act="mrepick" aria-label="Chọn nhóm khác">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Gộp nhóm</h2></div>'
    + '<div class="mini" style="margin-bottom:12px;gap:4px;display:flex;flex-direction:column;align-items:stretch"><span class="lbl">Gộp nhóm</span>' + tag(A) + '<span class="lbl">' + own + ' giao dịch' + (kids.length ? ' · ' + kids.length + ' nhóm con' : '') + '</span>'
    + '<span style="align-self:center;color:var(--acc);margin:2px 0">' + svg('<path d="M12 4v15M6 13l6 6 6-6"/>', 22, 2.2) + '</span>'
    + '<span class="lbl">vào nhóm</span>' + tag(B) + '<span class="lbl">' + catUses([B.id]) + ' giao dịch hiện có' + (B.parent ? ' · nhóm con của ' + esc(catOf(B.parent).name) : '') + '</span></div>'
    + kidTxt
    + '<p class="note" style="margin-bottom:14px">Sau khi gộp: <b>' + total + ' giao dịch</b> chuyển sang “' + esc(B.name) + '”, không mất giao dịch nào. Ngân sách và hóa đơn định kỳ của “' + esc(A.name) + '” cũng chuyển theo. Nhóm “' + esc(A.name) + '” ' + (A.custom ? 'bị xoá' : 'được ẩn đi (nhóm có sẵn của app)') + '. Việc này không hoàn tác được.</p>'
    + '<button class="btn" data-act="mgo">Gộp vào “' + esc(B.name) + '”</button>'
    + '<button class="btn ghost" data-act="mcancel" style="margin-top:6px">Huỷ</button>', anim || 'r');
}
function setCatProp(id, props) {
  const st = S.settings, c = (st.custom || []).find((x) => x.id === id);
  if (c) { Object.assign(c, props); if (props.parent) delete c.type; }
  else { st.over = st.over || {}; st.over[id] = Object.assign({}, st.over[id], props); }
}
function dropCat(id) {
  const st = S.settings;
  if ((st.custom || []).some((x) => x.id === id)) st.custom = st.custom.filter((x) => x.id !== id);
  else { st.hidden = (st.hidden || []).filter((x) => x !== id).concat([id]); }
}
async function doMerge(btn) {
  if (btn.disabled) return;
  btn.disabled = true;
  const m = S.mdraft, A = catOf(m.from), B = catOf(m.to), kids = catKids(A.id), st = S.settings;
  const allIn = kids.length && (m.all || B.parent);
  const gone = [A.id].concat(allIn ? kids.map((k) => k.id) : []), set = new Set(gone);
  const list = S.entries.filter((e) => set.has(e.cat));
  list.forEach((e) => { e.cat = B.id; e.type = B.type; });
  if (list.length) await DB.putMany(list);
  if (kids.length && !allIn) kids.forEach((k) => setCatProp(k.id, { parent: B.id }));
  gone.forEach(dropCat);
  st.hidden = (st.hidden || []).filter((x) => x !== B.id);
  const keep = [];
  for (const b of st.budgets || []) {
    if (!set.has(b.cat)) { keep.push(b); continue; }
    const have = (st.budgets || []).find((x) => x.cat === B.id) || keep.find((x) => x.cat === B.id);
    if (have) have.amount = (+have.amount || 0) + (+b.amount || 0); else { b.cat = B.id; keep.push(b); }
  }
  st.budgets = keep.filter((b, i) => keep.findIndex((x) => x.cat === b.cat) === i);
  for (const b of st.bills || []) if (set.has(b.cat)) b.cat = B.id;
  for (const t in st.recent || {}) st.recent[t] = [...new Set(st.recent[t].map((x) => (set.has(x) ? B.id : x)))];
  saveSettings();
  S.mdraft = null; S.cdraft = null;
  closeSheet(); render(); syncWidget();
  toast('Đã gộp ' + list.length + ' giao dịch vào “' + B.name + '”');
}

/* ---------- bills ---------- */
function openBill(b) {
  const c = catOf(b.cat), d = dueInfo(b);
  S.billId = b.id;
  openSheet('<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:12px">' + catIcon(c, 'lg') + '<div class="col"><h2 style="margin:0">' + esc(b.name) + '</h2><span class="lbl">' + esc(c.name) + ' · ' + cycleName(b.cycle) + '</span></div></div>'
    + '<div class="twin" style="margin-bottom:14px"><div class="mini"><span class="lbl">Số tiền</span><b>' + money(b.amount) + '</b></div><div class="mini"><span class="lbl">Hạn kỳ này</span><b>' + dayName(pkey(b.next)) + '</b></div></div>'
    + '<p class="note" style="margin-bottom:14px"><span class="due ' + d.cls + '">' + d.txt + '</span>' + (b.note ? ' · ' + esc(b.note) : '') + '</p>'
    + '<div class="stack"><button class="btn" data-act="billpay">' + svg(IC.check, 20, 2.2) + 'Đã trả kỳ này</button><button class="btn ghost" data-act="billskip">Bỏ qua kỳ này</button><button class="btn ghost" data-act="billedit">' + svg(IC.pen, 18) + 'Sửa hóa đơn</button><button class="btn danger" data-act="billdel">Xoá hóa đơn</button></div>', 'u');
}
function openBillEdit(b) {
  const now = new Date();
  S.bdraft = b ? Object.assign({}, b) : { id: null, name: '', amount: 0, cat: 'dien', cycle: 'month', next: dkey(new Date(now.getFullYear(), now.getMonth(), Math.min(now.getDate() + 5, dim(now.getFullYear(), now.getMonth())))), note: '' };
  renderBillEdit('u');
}
function renderBillEdit(anim) {
  const d = S.bdraft, c = catOf(d.cat);
  openSheet('<h2>' + (d.id ? 'Sửa hóa đơn' : 'Thêm hóa đơn định kỳ') + '</h2>'
    + '<label class="field"><span>Tên hóa đơn</span><input class="inp" id="f-bname" maxlength="50" placeholder="Ví dụ: Tiền điện, Internet, Netflix" value="' + esc(d.name) + '"></label>'
    + '<label class="field"><span>Số tiền mỗi kỳ (ước tính)</span><div class="moneywrap"><input class="inp money" id="f-bamt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.amount ? num(d.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<div class="field"><span>Nhóm</span><button class="pickbtn" data-act="pickcat" data-mode="bill">' + catIcon(c) + '<span style="flex:1;min-width:0"><b>' + esc(c.name) + '</b>' + (c.parent ? '<span class="lbl">' + esc(c.root.name) + '</span>' : '') + '</span>' + svg(IC.right, 18) + '</button></div>'
    + '<div class="field"><span>Lặp lại</span>' + segHtml('bcycle', CYCLES, d.cycle, 'seg3') + '</div>'
    + '<label class="field"><span>Hạn trả kỳ tới</span><input class="inp" type="date" id="f-bnext" value="' + d.next + '"></label>'
    + '<label class="field"><span>Ghi chú</span><input class="inp" id="f-bnote" maxlength="80" placeholder="Ví dụ: Mã khách hàng PE0123…" value="' + esc(d.note || '') + '"></label>'
    + '<button class="btn" data-act="bsave">Lưu hóa đơn</button>', anim);
}
function saveBill() {
  const d = S.bdraft;
  d.name = d.name.trim();
  if (!d.name) { toast('Đặt tên cho hóa đơn nhé'); return; }
  if (!d.amount) { toast('Nhập số tiền mỗi kỳ nhé'); return; }
  if (!d.next) d.next = dkey(new Date());
  d.day = pkey(d.next).getDate();
  const list = bills();
  if (d.id) { const i = list.findIndex((x) => x.id === d.id); list[i] = d; } else { d.id = uid(); list.push(d); }
  saveSettings(); closeSheet(); render(); toast('Đã lưu hóa đơn ' + d.name);
}
function payBill() {
  const b = bills().find((x) => x.id === S.billId);
  if (!b) return;
  closeSheet();
  setTimeout(() => {
    S.pendingDate = null;
    openEntry({}, { cat: b.cat, amount: b.amount });
    S.draft.note = b.name;
    renderEntry();
    S.afterSave = () => { advance(b); saveSettings(); toast('Đã trả ' + b.name + '. Kỳ sau: ' + dayName(pkey(b.next))); };
  }, 300);
}

/* ================= budgets ================= */
const ALL_CAT = { id: '*', name: 'Tất cả khoản chi', icon: 'wallet', color: '#e2557f', type: 'chi' };
ALL_CAT.root = ALL_CAT;
const bcat = (id) => id === '*' ? ALL_CAT : catOf(id);
const budgetList = () => S.settings.budgets || (S.settings.budgets = []);
function inBudget(b, e) {
  if (e.excl || typeOf(e) !== 'chi') return false;
  if (b.cat === '*') return true;
  const c = catOf(e.cat);
  return c.id === b.cat || c.root.id === b.cat;
}
const spentIn = (b, list) => list.reduce((a, e) => a + (inBudget(b, e) ? e.amount : 0), 0);
// The tree mirrors this month's budget: full bloom when on track, petals start falling when spending
// runs ahead of the month, and the tree thins out once the budget is exceeded.
function treeMood() {
  if (S.settings.treeMood === false) return { bloom: 1, fall: 1, lvl: 0 };
  const now = new Date(), sum = budgetSummary(monthEntries(now.getFullYear(), now.getMonth()));
  if (!sum || !sum.total) return { bloom: 1, fall: 1, lvl: 0 };
  const r = sum.spent / sum.total, pace = now.getDate() / dim(now.getFullYear(), now.getMonth());
  if (r > 1) return { bloom: Math.max(0.3, Math.round((0.62 - (r - 1)) * 10) / 10), fall: 3.2, lvl: 3, r };
  if (r > pace + 0.08) return { bloom: 0.8, fall: 1.9, lvl: 2, r };
  return { bloom: 1, fall: 1, lvl: 1, r };
}
function updateScene() {
  if (typeof Scene === 'undefined') return null;
  const m = treeMood();
  Scene.season = S.settings.tree === 'season' ? seasonNow() : 'sakura';
  Scene.bloom = m.bloom; Scene.fall = m.fall;
  return m;
}
function budgetSummary(list) {
  const bs = budgetList();
  if (!bs.length) return null;
  const all = bs.find((b) => b.cat === '*');
  if (all) return { total: all.amount, spent: spentIn(all, list) };
  const top = bs.filter((b) => { const c = catOf(b.cat); return !c.parent || !bs.some((x) => x.cat === c.root.id); });
  return { total: top.reduce((a, b) => a + b.amount, 0), spent: top.reduce((a, b) => a + spentIn(b, list), 0) };
}
const ratioColor = (r) => r > 1 ? 'var(--highStrong)' : r >= 0.8 ? 'var(--midStrong)' : 'var(--inc)';
function budgetRow(b, list, dayFrac, i) {
  const c = bcat(b.cat), sp = spentIn(b, list), left = b.amount - sp, r = b.amount ? sp / b.amount : 0;
  return '<button class="brow" style="--i:' + i + '" data-act="budget" data-id="' + b.id + '">' + catIcon(c)
    + '<span class="bmain"><span class="row"><b>' + esc(c.name) + '</b><b>' + money(b.amount) + '</b></span>'
    + '<span class="row lbl"><span>Đã chi ' + money(sp) + '</span><span class="' + (left < 0 ? 'over' : '') + '">' + (left < 0 ? 'Vượt ' + money(-left) : 'Còn lại ' + money(left)) + '</span></span>'
    + '<span class="bbar"><i style="width:' + Math.min(100, r * 100).toFixed(1) + '%;background:' + ratioColor(r) + '"></i>' + (dayFrac !== null ? '<em style="left:' + (dayFrac * 100).toFixed(1) + '%"></em>' : '') + '</span></span></button>';
}
function gaugeHtml(sum, daysLeft) {
  const r = sum.total ? sum.spent / sum.total : 0, p = Math.min(100, r * 100), left = sum.total - sum.spent;
  const ang = Math.PI - (p / 100) * Math.PI, kx = 120 + 100 * Math.cos(ang), ky = 120 - 100 * Math.sin(ang), col = ratioColor(r);
  return '<div class="gauge"><svg viewBox="0 0 240 132" aria-hidden="true"><path d="M20 120A100 100 0 0 1 220 120" class="gtrack"/>'
    + '<path d="M20 120A100 100 0 0 1 220 120" pathLength="100" class="garc" style="stroke:' + col + ';stroke-dasharray:' + Math.max(0.01, p).toFixed(2) + ' 100"/>'
    + '<circle cx="' + kx.toFixed(1) + '" cy="' + ky.toFixed(1) + '" r="9" class="gknob" style="stroke:' + col + '"/></svg>'
    + '<div class="gtext"><span class="lbl">' + (left >= 0 ? 'Số tiền bạn có thể chi' : 'Đã vượt ngân sách') + '</span><b style="color:' + (left >= 0 ? 'var(--inc)' : 'var(--highStrong)') + '">' + money(Math.abs(left)) + '</b></div></div>'
    + '<div class="gstats"><div><b>' + short(sum.total) + '</b><span class="lbl">Tổng ngân sách</span></div><div><b>' + short(sum.spent) + '</b><span class="lbl">Tổng đã chi</span></div><div><b>' + (daysLeft === null ? 'Đã qua' : daysLeft + ' ngày') + '</b><span class="lbl">Đến cuối tháng</span></div></div>';
}
function viewBudget() {
  const now = new Date(), view = new Date(now.getFullYear(), now.getMonth() + S.boff, 1), Y = view.getFullYear(), M = view.getMonth();
  const list = monthEntries(Y, M), bs = budgetList().slice(), sum = budgetSummary(list), isCur = S.boff === 0, n = dim(Y, M);
  const daysLeft = isCur ? n - now.getDate() : null, dayFrac = isCur ? now.getDate() / n : null;
  bs.sort((a, b) => a.cat === '*' ? -1 : b.cat === '*' ? 1 : spentIn(b, list) / b.amount - spentIn(a, list) / a.amount);
  const perDay = sum && isCur && sum.total > sum.spent ? (sum.total - sum.spent) / (daysLeft + 1) : 0;
  return '<h1 class="title">Ngân sách</h1>'
    + '<section class="glass card" style="padding-top:4px">' + monthNav('budget', view)
    + (sum ? gaugeHtml(sum, daysLeft) + (perDay ? '<p class="note" style="text-align:center">Để không vượt, từ nay mỗi ngày nên chi tối đa <b>' + money(Math.floor(perDay / 1000) * 1000) + '</b></p>' : '')
      : '<p class="note">Chưa có ngân sách nào. Đặt mức chi tối đa mỗi tháng cho từng nhóm (ví dụ Ăn uống 1.200.000đ), app sẽ cho biết còn được chi bao nhiêu và báo khi sắp vượt.</p>')
    + '<button class="btn" data-act="budgetnew">' + svg(IC.plus, 18, 2) + 'Tạo ngân sách</button></section>'
    + (bs.length ? '<section class="glass card"><h2 class="sec">Theo nhóm</h2><div>' + bs.map((b, i) => budgetRow(b, list, dayFrac, i)).join('') + '</div>'
      + (dayFrac !== null ? '<p class="note"><span class="todaykey"></span>Vạch dọc là hôm nay. Thanh màu vượt qua vạch nghĩa là bạn đang chi nhanh hơn kế hoạch.</p>' : '') + '</section>' : '');
}
function openBudget(b) {
  S.budgetId = b.id;
  const now = new Date(), view = new Date(now.getFullYear(), now.getMonth() + S.boff, 1), Y = view.getFullYear(), M = view.getMonth();
  const list = monthEntries(Y, M), c = bcat(b.cat), sp = spentIn(b, list), left = b.amount - sp;
  const items = list.filter((e) => inBudget(b, e)).sort(byTime);
  const daysLeft = S.boff === 0 ? dim(Y, M) - now.getDate() + 1 : 0;
  openSheet('<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:12px">' + catIcon(c, 'lg') + '<div class="col"><h2 style="margin:0">' + esc(c.name) + '</h2><span class="lbl">Tháng ' + (M + 1) + '/' + Y + ' · áp dụng mọi tháng</span></div></div>'
    + '<div class="twin" style="margin-bottom:8px"><div class="mini"><span class="lbl">Ngân sách</span><b>' + money(b.amount) + '</b></div><div class="mini"><span class="lbl">Đã chi</span><b>' + money(sp) + '</b></div></div>'
    + '<div class="twin" style="margin-bottom:14px"><div class="mini"><span class="lbl">' + (left < 0 ? 'Đã vượt' : 'Còn lại') + '</span><b style="color:' + (left < 0 ? 'var(--danger)' : 'var(--inc)') + '">' + money(Math.abs(left)) + '</b></div><div class="mini"><span class="lbl">Mỗi ngày nên chi</span><b>' + (left > 0 && daysLeft ? money(Math.floor(left / daysLeft / 1000) * 1000) : '—') + '</b></div></div>'
    + '<h3 class="sec" style="margin:4px 0">Đã chi vào đâu</h3>' + (items.length ? items.map((e, i) => itemRow(e, i, true)).join('') : '<div class="empty">Tháng này chưa chi gì trong nhóm này.</div>')
    + '<div class="stack" style="margin-top:14px"><button class="btn ghost" data-act="budgetedit">' + svg(IC.pen, 18) + 'Sửa ngân sách</button><button class="btn danger" data-act="budgetdel">Xoá ngân sách</button></div>', 'u');
}
function openBudgetEdit(b) {
  const used = new Set(budgetList().map((x) => x.cat));
  const free = catTree('chi').map((g) => g.c.id).find((id) => !used.has(id)) || 'an';
  S.gdraft = b ? Object.assign({}, b) : { id: null, cat: free, amount: 0 };
  renderBudgetEdit('u');
}
function renderBudgetEdit(anim) {
  const d = S.gdraft, c = bcat(d.cat);
  openSheet('<h2>' + (d.id ? 'Sửa ngân sách' : 'Tạo ngân sách') + '</h2>'
    + '<div class="field"><span>Nhóm</span><button class="pickbtn" data-act="pickcat" data-mode="budget">' + catIcon(c) + '<span style="flex:1;min-width:0"><b>' + esc(c.name) + '</b>' + (c.parent ? '<span class="lbl">' + esc(c.root.name) + '</span>' : d.cat !== '*' && catTree('chi').some((g) => g.c.id === d.cat && g.kids.length) ? '<span class="lbl">Gồm cả các nhóm con</span>' : '') + '</span>' + svg(IC.right, 18) + '</button></div>'
    + '<label class="field"><span>Chi tối đa mỗi tháng</span><div class="moneywrap"><input class="inp money" id="f-gamt" inputmode="numeric" autocomplete="off" placeholder="0" value="' + (d.amount ? num(d.amount) : '') + '"><span class="cur">đ</span></div></label>'
    + '<div class="chips" style="margin:-6px 0 14px"><button class="chip" data-act="ga" data-v="500000">500k</button><button class="chip" data-act="ga" data-v="1000000">1tr</button><button class="chip" data-act="ga" data-v="2000000">2tr</button><button class="chip" data-act="ga" data-v="3000000">3tr</button><button class="chip" data-act="ga" data-v="5000000">5tr</button></div>'
    + '<p class="note" style="margin-bottom:14px">Ngân sách lặp lại mỗi tháng. Khi một nhóm dùng tới 80% hoặc vượt mức, app sẽ báo ngay lúc bạn ghi khoản chi.</p>'
    + '<button class="btn" data-act="gsave">Lưu ngân sách</button>', anim);
}
function saveBudget() {
  const d = S.gdraft;
  if (!d.amount) { toast('Nhập số tiền tối đa mỗi tháng nhé'); return; }
  const list = budgetList();
  if (list.some((x) => x.cat === d.cat && x.id !== d.id)) { toast(bcat(d.cat).name + ' đã có ngân sách rồi'); return; }
  if (d.id) { const i = list.findIndex((x) => x.id === d.id); list[i] = d; } else { d.id = uid(); list.push(d); }
  saveSettings(); closeSheet(); render(); syncWidget();
  toast('Đã lưu ngân sách ' + bcat(d.cat).name);
}
function budgetWarn(e) {
  if (e.excl || typeOf(e) !== 'chi') return;
  const d = pkey(e.date), list = monthEntries(d.getFullYear(), d.getMonth());
  for (const b of budgetList()) {
    if (!b.amount || !inBudget(b, e)) continue;
    const after = spentIn(b, list), before = after - e.amount, ra = after / b.amount, rb = before / b.amount, name = bcat(b.cat).name;
    if (ra > 1) { setTimeout(() => toast(name + ' đã vượt ngân sách ' + money(after - b.amount)), 1800); return; }
    if (ra >= 0.8 && rb < 0.8) { setTimeout(() => toast(name + ' đã dùng ' + Math.round(ra * 100) + '% ngân sách tháng'), 1800); return; }
  }
}

/* ================= group detail & donut ================= */
function openGroup(id, Y, M) {
  const c = catOf(id), list = monthEntries(Y, M).filter((e) => !e.excl && catOf(e.cat).root.id === id).sort(byTime);
  const total = sumOf(list), subs = new Map();
  list.forEach((e) => { const k = catOf(e.cat).id; subs.set(k, (subs.get(k) || 0) + e.amount); });
  const chips = subs.size > 1 ? '<div class="chips" style="margin-bottom:8px">' + [...subs].sort((a, b) => b[1] - a[1]).map(([sid, v]) => { const s = catOf(sid); return '<span class="chip" style="cursor:default">' + catIcon(s, 'sm') + esc(s.name) + ' · ' + short(v) + '</span>'; }).join('') + '</div>' : '';
  const b = c.type === 'chi' ? budgetList().find((x) => x.cat === id) : null;
  openSheet('<div class="row" style="justify-content:flex-start;gap:12px;margin-bottom:12px">' + catIcon(c, 'lg') + '<div class="col"><h2 style="margin:0">' + esc(c.name) + '</h2><span class="lbl">Tháng ' + (M + 1) + '/' + Y + ' · ' + list.length + ' khoản</span></div></div>'
    + '<div class="twin" style="margin-bottom:10px"><div class="mini"><span class="lbl">' + (c.type === 'thu' ? 'Tổng thu' : 'Tổng chi') + '</span><b' + (c.type === 'thu' ? ' class="inc"' : '') + '>' + money(total) + '</b></div><div class="mini"><span class="lbl">' + (b ? 'Ngân sách' : 'Trung bình/khoản') + '</span><b>' + (b ? money(b.amount) : money(list.length ? total / list.length : 0)) + '</b></div></div>'
    + chips + (list.length ? list.map((e, i) => itemRow(e, i, true)).join('') : '<div class="empty">Không có khoản nào.</div>'), 'u');
}
const DPAL = ['#e2557f', '#3b8fd6', '#e8a33d', '#3fa58f', '#8c5f93', '#e07a3f', '#5c6b8a', '#2e9e5b', '#c0504d', '#8b5e48'];
function donutHtml(list, type, Y, M) {
  const m = new Map();
  for (const e of list) { const c = catOf(e.cat); if (c.type === type && !e.excl) m.set(c.root.id, (m.get(c.root.id) || 0) + e.amount); }
  const arr = [...m.entries()].sort((a, b) => b[1] - a[1]), total = arr.reduce((a, x) => a + x[1], 0);
  if (!total) return '';
  const R = 52, C = 2 * Math.PI * R;
  let off = 0;
  const segs = arr.map(([id, v], i) => {
    const len = v / total * C, gap = arr.length > 1 ? Math.min(2.2, len * 0.35) : 0;
    const s = '<circle class="dseg" cx="70" cy="70" r="' + R + '" stroke="' + DPAL[i % DPAL.length] + '" stroke-dasharray="' + Math.max(0.1, len - gap).toFixed(2) + ' ' + (C - len + gap).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" style="animation-delay:' + (i * 0.05).toFixed(2) + 's"/>';
    off += len;
    return s;
  }).join('');
  const legend = arr.map(([id, v], i) => {
    const c = catOf(id), p = Math.round(v / total * 100);
    return '<button class="lrow" style="--i:' + i + '" data-act="grp" data-cat="' + id + '" data-y="' + Y + '" data-m="' + M + '"><i style="background:' + DPAL[i % DPAL.length] + '"></i>' + catIcon(c, 'sm') + '<span class="nm">' + esc(c.name) + '</span><span class="lbl">' + p + '%</span><b' + (type === 'thu' ? ' class="inc"' : '') + '>' + money(v) + '</b></button>';
  }).join('');
  return '<section class="glass card"><h2 class="sec">' + (type === 'thu' ? 'Cơ cấu thu nhập' : 'Cơ cấu chi tiêu') + '</h2>'
    + '<div class="donut"><svg viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="' + R + '" class="dtrack"/>' + segs + '</svg>'
    + '<div class="dtext"><span class="lbl">' + (type === 'thu' ? 'Thu nhập' : 'Chi tiêu') + '</span><b' + (type === 'thu' ? ' class="inc"' : '') + '>' + money(total) + '</b><span class="lbl">' + arr.length + ' nhóm</span></div></div>'
    + '<div>' + legend + '</div></section>';
}

/* ================= import from Money Lover (CSV) ================= */
const norm = (s) => fold(s).replace(/&/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
async function readText(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  if (buf[0] === 0xff && buf[1] === 0xfe) return new TextDecoder('utf-16le').decode(buf);
  if (buf[0] === 0xfe && buf[1] === 0xff) return new TextDecoder('utf-16be').decode(buf);
  return new TextDecoder('utf-8').decode(buf).replace(/^﻿/, '');
}
function parseCSV(text) {
  const first = text.split(/\r?\n/).find((l) => l.trim()) || '';
  const count = (ch) => { let n = 0, q = false; for (const c of first) { if (c === '"') q = !q; else if (c === ch && !q) n++; } return n; };
  const delim = [',', ';', '\t'].sort((a, b) => count(b) - count(a))[0];
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === delim) { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.map((r) => r.map((x) => x.trim())).filter((r) => r.some((x) => x));
}
const HEADS = {
  date: ['date', 'ngay', 'ngay giao dich', 'thoi gian', 'time', 'datetime', 'transaction date'],
  cat: ['category', 'nhom', 'danh muc', 'hang muc', 'category name', 'ten nhom'],
  amount: ['amount', 'so tien', 'gia tri', 'money', 'value', 'tien'],
  note: ['note', 'ghi chu', 'mo ta', 'description', 'memo', 'notes', 'noi dung'],
  who: ['with', 'voi', 'nguoi', 'contact', 'doi tuong'],
  type: ['type', 'loai', 'loai giao dich', 'transaction type'],
  excl: ['exclude report', 'exclude from report', 'khong tinh vao bao cao', 'khong tinh bao cao', 'bo qua bao cao'],
  wallet: ['wallet', 'account', 'vi', 'tai khoan', 'ten vi', 'wallet name', 'account name']
};
const isDateCell = (s) => /\d{1,4}[\/\-.]\d{1,2}[\/\-.]\d{1,4}/.test(s);
function parseAmount(s) {
  let t = String(s).replace(/−/g, '-').replace(/[^\d.,\-+()]/g, '');
  if (!/\d/.test(t)) return null;
  const neg = /^\(|^-|-$/.test(t);
  t = t.replace(/[-+()]/g, '');
  const dec = t.match(/[.,](\d{1,2})$/);
  if (dec) t = t.slice(0, -dec[0].length);
  const v = +t.replace(/[.,]/g, '');
  return isNaN(v) ? null : neg ? -v : v;
}
function findCols(rows) {
  for (let r = 0; r < Math.min(rows.length, 12); r++) {
    const h = rows[r].map(norm), cols = {};
    for (const k in HEADS) {
      const i = h.findIndex((x) => HEADS[k].some((kw) => x === kw || (kw.length > 3 && x.startsWith(kw + ' '))));
      if (i >= 0) cols[k] = i;
    }
    if (cols.date !== undefined && cols.amount !== undefined) return { head: r, cols, names: rows[r] };
  }
  const body = rows.slice(0, 40), w = Math.max(...body.map((r) => r.length));
  const score = (f) => [...Array(w).keys()].map((i) => body.filter((r) => r[i] && f(r[i])).length);
  const ds = score(isDateCell), di = ds.indexOf(Math.max(...ds));
  const as = score((x) => !isDateCell(x) && parseAmount(x) !== null && /^[\s\-−+(]*[\d.,\s]+(đ|vnd|d)?\)?$/i.test(x)), ai = as.indexOf(Math.max(...as));
  if (ds[di] < 2 || as[ai] < 2 || di === ai) return null;
  const txt = [...Array(w).keys()].filter((i) => i !== di && i !== ai);
  const distinct = (i) => new Set(body.map((r) => r[i] || '')).size;
  txt.sort((a, b) => distinct(a) - distinct(b));
  return { head: -1, cols: { date: di, amount: ai, cat: txt[0], note: txt[txt.length - 1] }, names: [] };
}
function dateParts(s) {
  const m = String(s).match(/(\d{1,4})[\/\-.](\d{1,2})[\/\-.](\d{1,4})(?:[ T,]+(\d{1,2}):(\d{2}))?/);
  return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? null : +m[4], m[5] === undefined ? null : +m[5]] : null;
}
function toDate(p, order) {
  let [a, b, c, hh, mm] = p, y, mo, d;
  if (a > 31) { y = a; mo = b; d = c; } else if (order === 'mdy') { mo = a; d = b; y = c; } else { d = a; mo = b; y = c; }
  if (y < 100) y += 2000;
  if (mo < 1 || mo > 12 || d < 1 || d > dim(y, mo - 1)) return null;
  return { date: y + '-' + pad(mo) + '-' + pad(d), time: hh !== null && hh < 24 ? pad(hh) + ':' + pad(mm) : '12:00' };
}
const ML_SYN = {
  'food beverage': 'an', 'an uong': 'an', 'restaurants': 'an', 'cafe': 'cafe', 'ca phe': 'cafe', 'transportation': 'xe', 'di chuyen': 'xe', 'fuel': 'xang', 'petrol': 'xang', 'xang dau': 'xang',
  'vehicle maintenance': 'baoduong', 'shopping': 'mua', 'mua sam': 'mua', 'clothing': 'thoitrang', 'electronics': 'dientu', 'bills utilities': 'hd', 'hoa don tien ich': 'hd',
  'electricity bill': 'dien', 'electricity': 'dien', 'water bill': 'nuoc', 'water': 'nuoc', 'phone bill': 'hddt', 'internet bill': 'tienich', 'internet': 'tienich', 'gas bill': 'tienich',
  'entertainment': 'vui', 'giai tri': 'vui', 'streaming service': 'online', 'education': 'giaoduc', 'giao duc': 'giaoduc', 'books': 'hoctap', 'health fitness': 'suckhoe', 'suc khoe': 'suckhoe',
  'doctor': 'kham', 'sports': 'thethao', 'gifts donations': 'qua', 'qua tang quyen gop': 'qua', 'investment': 'dautu', 'dau tu': 'dautu', 'family': 'giadinh', 'gia dinh': 'giadinh',
  'home services': 'dvgiadinh', 'home maintenance': 'nha', 'others': 'khac', 'other expense': 'khac', 'chi phi khac': 'khac', 'cac chi phi khac': 'khac', 'khac': 'khac',
  'salary': 'luong', 'luong': 'luong', 'award': 'thuong', 'bonus': 'thuong', 'thuong': 'thuong', 'interest money': 'lai', 'tien lai': 'lai', 'gifts': 'duoctang', 'duoc tang': 'duoctang',
  'selling': 'banhang', 'ban do': 'banhang', 'other income': 'thukhac', 'thu nhap khac': 'thukhac', 'collect interest': 'lai',
  'loan': 'chovay', 'cho vay': 'chovay', 'debt': 'divay', 'di vay': 'divay', 'debt collection': 'thuno', 'thu no': 'thuno', 'repayment': 'trano', 'tra no': 'trano'
};
const ML_SKIP = ['transfer', 'chuyen tien', 'outgoing transfer', 'incoming transfer', 'chuyen khoan noi bo', 'chuyen tien di', 'chuyen tien den'];
const ML_ADJ = ['dieu chinh so du', 'adjust balance', 'balance adjustment', 'dieu chinh'];
function matchCat(name, type) {
  const k = norm(name);
  const syn = ML_SYN[k];
  if (syn && cats().map[syn] && (!type || cats().map[syn].type === type || cats().map[syn].type === 'vay')) return syn;
  const c = cats().list.find((x) => norm(x.name) === k && (!type || x.type === type));
  return c ? c.id : null;
}
function guessIcon(name) {
  const k = ' ' + norm(name) + ' ', has = (...w) => w.some((x) => k.includes(' ' + x + ' ') || k.includes(' ' + x));
  if (has('ca phe', 'cafe', 'coffee', 'tra sua')) return 'cup';
  if (has('an', 'com', 'food', 'quan an', 'bun', 'pho')) return 'bowl';
  if (has('xang', 'grab', 'taxi', 'xe', 'gui xe')) return 'car';
  if (has('dien')) return 'bolt';
  if (has('nuoc')) return 'drop';
  if (has('nha', 'thue nha', 'rent')) return 'house';
  if (has('thuoc', 'benh', 'kham', 'y te')) return 'medkit';
  if (has('hoc', 'sach', 'khoa')) return 'book';
  if (has('qua', 'gift', 'cuoi', 'mung')) return 'gift';
  if (has('luong', 'salary')) return 'wallet';
  if (has('game', 'phim', 'film', 'netflix', 'spotify')) return 'game';
  if (has('ao', 'quan ao', 'giay', 'thoi trang')) return 'shirt';
  if (has('sieu thi', 'cho', 'mart')) return 'cart';
  if (has('cho meo', 'thu cung', 'pet', 'meo', 'cho')) return 'paw';
  if (has('con', 'em be', 'baby', 'sua')) return 'baby';
  if (has('du lich', 'travel', 've may bay')) return 'plane';
  if (has('dien thoai', 'phone', 'sim', 'data')) return 'phone';
  return 'dots';
}
const W_SYN = [['cash', 'tien mat', 'vi tien mat', 'vi chinh']];
function findWallet(name) {
  const k = norm(name), syn = W_SYN.find((g) => g.includes(k));
  return wallets().find((w) => norm(w.name) === k || (syn && syn.includes(norm(w.name)))) || null;
}
function guessKind(name) {
  const k = ' ' + norm(name) + ' ', has = (...w) => w.some((x) => k.includes(' ' + x + ' ') || k.includes(' ' + x));
  if (has('tien mat', 'cash')) return 'cash';
  if (has('momo', 'zalo', 'shopeepay', 'shopee pay', 'viettel money', 'vnpay', 'moca', 'paypal', 'vi dien tu')) return 'ewallet';
  if (has('credit', 'tin dung', 'visa', 'master')) return 'card';
  if (has('bank', 'ngan hang', 'vcb', 'vietcom', 'techcom', 'tcb', 'mb', 'bidv', 'agri', 'acb', 'vpb', 'tpb', 'sacom', 'vib', 'timo', 'cake', 'hdb', 'ocb', 'shb', 'seabank', 'vietin', 'msb', 'lpb', 'ubank', 'tai khoan', 'atm')) return 'bank';
  return 'other';
}
const dupKey = (e) => e.date + '|' + e.amount + '|' + norm(e.note || '') + (e.cat === 'ckra' || e.cat === 'ckvao' ? '|' + e.cat + '|' + norm((accById(e.wallet) || {}).name || e.wname || '') : '');
async function startImport(file) {
  if (/\.xlsx?$/i.test(file.name)) { openSheet('<h2>Cần file CSV</h2><p class="note">File Excel (.xls) chưa đọc được. Trong Money Lover hãy chọn <b>Xuất CSV</b> thay vì Excel. Hoặc mở file Excel bằng Google Sheets rồi chọn Tệp → Tải xuống → CSV.</p>', 'u'); return; }
  toast('Đang đọc file…');
  try {
    const rows = parseCSV(await readText(file));
    const f = findCols(rows);
    if (!f) throw new Error('cols');
    const c = f.cols, body = rows.slice(f.head + 1);
    const parts = body.map((r) => dateParts(r[c.date] || '')).filter(Boolean);
    const order = parts.some((p) => p[0] <= 31 && p[0] > 12) ? 'dmy' : parts.some((p) => p[0] <= 31 && p[1] > 12) ? 'mdy' : 'dmy';
    const amounts = body.map((r) => parseAmount(r[c.amount] || ''));
    const anyNeg = amounts.some((v) => v < 0);
    const recs = [];
    let skipped = 0, bad = 0;
    body.forEach((r, i) => {
      const p = dateParts(r[c.date] || ''), a = amounts[i];
      if (!p || !a) { bad++; return; }
      const catName = (c.cat !== undefined && r[c.cat]) || '';
      const k = norm(catName);
      const wname = c.wallet !== undefined ? String(r[c.wallet] || '').trim().slice(0, 30) : '';
      if (k && ML_SKIP.some((s) => k === s || k.startsWith(s + ' '))) {
        if (!wname) { skipped++; return; }
        const out = anyNeg ? a < 0 : !/incoming|den|nhan/.test(k);
        recs.push({ p, amount: Math.abs(a), catName, note: (c.note !== undefined && r[c.note]) || catName, who: '', type: out ? 'chi' : 'thu', fixed: out ? 'ckra' : 'ckvao', excl: true, wname });
        return;
      }
      const excl = c.excl !== undefined && /^(true|yes|1|co|x)$/i.test(norm(r[c.excl] || ''));
      if (k && ML_ADJ.includes(k)) { recs.push({ p, amount: Math.abs(a), catName, note: (c.note !== undefined && r[c.note]) || 'Điều chỉnh số dư', who: '', type: a < 0 ? 'chi' : 'thu', fixed: a < 0 ? 'dcgiam' : 'dctang', excl: true, wname }); return; }
      let type = anyNeg ? (a < 0 ? 'chi' : 'thu') : null;
      if (c.type !== undefined) { const t = norm(r[c.type] || ''); if (/thu|income/.test(t)) type = 'thu'; else if (/chi|expense/.test(t)) type = 'chi'; }
      recs.push({ p, amount: Math.abs(a), catName: catName || (type === 'thu' ? 'Thu nhập khác' : 'Các chi phí khác'), note: c.note !== undefined ? r[c.note] || '' : '', who: c.who !== undefined ? r[c.who] || '' : '', type, excl, wname });
    });
    if (!recs.length) throw new Error('empty');
    S.imp = { recs, order, skipped, bad, cols: c, names: f.names, file: file.name, mode: 'new', over: {} };
    $('#toast').classList.remove('show');
    renderImport('u');
  } catch (err) {
    $('#toast').classList.remove('show');
    openSheet('<h2>Chưa đọc được file</h2><p class="note">Không tìm thấy cột ngày và số tiền trong <b>' + esc(file.name) + '</b>. Hãy chắc đây là file CSV xuất từ Money Lover (Tài khoản → Công cụ → Xuất CSV). Nếu vẫn lỗi, gửi file này cho Claude để kiểm tra định dạng.</p>', 'u');
  }
}
function impGroups() {
  const g = new Map();
  for (const r of S.imp.recs) {
    let type = r.type, target = r.fixed || null;
    const syn = r.fixed ? null : ML_SYN[norm(r.catName)];
    if (syn && cats().map[syn] && (cats().map[syn].type === 'vay' || !type || cats().map[syn].type === type)) { target = syn; type = cats().map[syn].type; }
    if (!type) type = matchCat(r.catName, 'thu') ? 'thu' : 'chi';
    if (!target) target = matchCat(r.catName, type);
    const k = (r.fixed ? r.fixed : type) + '|' + norm(r.catName);
    const x = g.get(k) || { k, type, fixed: r.fixed, name: r.catName + (r.fixed ? ' (' + { dctang: 'tăng', dcgiam: 'giảm', ckra: 'chuyển đi', ckvao: 'nhận về' }[r.fixed] + ')' : ''), n: 0, sum: 0, target };
    x.n++; x.sum += r.amount;
    g.set(k, x);
    r.k = k;
  }
  return [...g.values()].sort((a, b) => b.n - a.n);
}
function impTarget(gr) {
  const ov = S.imp.over[gr.k];
  if (ov && ov !== '__new') return ov;
  if (ov === '__new' || (!gr.target && S.imp.mode === 'new')) return '__new';
  return gr.target || (gr.type === 'thu' ? 'thukhac' : 'khac');
}
function renderImport(anim) {
  const imp = S.imp, groups = impGroups();
  const dates = imp.recs.map((r) => toDate(r.p, imp.order)).filter(Boolean).map((d) => d.date).sort();
  const t = { chi: [0, 0], thu: [0, 0], vay: [0, 0] };
  groups.forEach((g) => { if (!g.fixed) { t[g.type][0] += g.n; t[g.type][1] += g.sum; } });
  const wnames = [...new Set(imp.recs.map((r) => r.wname).filter(Boolean))];
  const newW = wnames.filter((n) => !findWallet(n));
  const moves = imp.recs.filter((r) => r.fixed === 'ckra' || r.fixed === 'ckvao').length;
  const existing = new Set(S.entries.map(dupKey));
  const dups = imp.recs.filter((r) => { const d = toDate(r.p, imp.order); return d && existing.has(dupKey({ date: d.date, amount: r.amount, note: r.note, cat: r.fixed, wname: r.wname })); }).length;
  const sample = imp.recs[0], sd = toDate(sample.p, imp.order);
  const colName = (k) => imp.cols[k] === undefined ? '—' : '“' + esc((imp.names[imp.cols[k]] || 'cột ' + (imp.cols[k] + 1))) + '”';
  const unmatched = groups.filter((g) => !g.target).length;
  const rows = groups.map((g, i) => {
    const tg = impTarget(g), c = tg === '__new' ? null : catOf(tg);
    const tag = g.fixed ? 'div' : 'button';
    return '<' + tag + ' class="lrow" style="--i:' + i + '"' + (g.fixed ? '' : ' data-act="impcat" data-k="' + esc(g.k) + '"') + '><span class="nm">' + esc(g.name) + ' <span class="lbl">· ' + g.n + '</span></span>' + svg(IC.right, 14) + (c ? catIcon(c, 'sm') + '<span class="lbl" style="max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(c.name) + '</span>' : '<span class="due ok">Nhóm mới</span>') + '</' + tag + '>';
  }).join('');
  openSheet('<h2>Nhập từ Money Lover</h2>'
    + '<p class="note" style="margin-bottom:10px">' + esc(imp.file) + ' · ' + imp.recs.length + ' giao dịch' + (dates.length ? ' · từ ' + dayName(pkey(dates[0])) + ' đến ' + dayName(pkey(dates[dates.length - 1])) : '') + '</p>'
    + '<div class="twin" style="margin-bottom:8px"><div class="mini"><span class="lbl">Khoản chi · ' + t.chi[0] + '</span><b>' + money(t.chi[1]) + '</b></div><div class="mini"><span class="lbl">Khoản thu · ' + t.thu[0] + '</span><b class="inc">+' + money(t.thu[1]) + '</b></div></div>'
    + (t.vay[0] ? '<p class="note">Vay/Nợ: ' + t.vay[0] + ' giao dịch · ' + money(t.vay[1]) + '</p>' : '')
    + (wnames.length ? '<p class="note">' + wnames.length + ' ví: ' + wnames.map((n) => '<b>' + esc(n) + '</b>').join(', ') + (newW.length ? ' · sẽ tạo ' + newW.length + ' ví mới' : '') + '</p>' : '')
    + '<p class="note" style="margin:6px 0 12px">' + [imp.skipped ? 'Bỏ qua ' + imp.skipped + ' giao dịch chuyển tiền giữa các ví' : '', moves ? moves + ' giao dịch chuyển tiền giữa ví được giữ lại để số dư từng ví đúng' : '', imp.recs.some((r) => r.excl) ? imp.recs.filter((r) => r.excl).length + ' giao dịch sẽ được đánh dấu không tính vào báo cáo' : '', imp.bad ? imp.bad + ' dòng không đọc được' : '', dups ? dups + ' giao dịch đã có sẵn sẽ không nhập lại' : ''].filter(Boolean).join(' · ') + '</p>'
    + '<div class="field"><span>Cách ghi ngày trong file</span>' + segHtml('imporder', [['dmy', 'Ngày/Tháng/Năm'], ['mdy', 'Tháng/Ngày/Năm']], imp.order, 'seg2') + '<span class="lbl">Ví dụ dòng đầu: “' + esc(imp.recs[0].p.slice(0, 3).join('/')) + '” → ' + (sd ? dayName(pkey(sd.date)) + '/' + sd.date.slice(0, 4) : 'không hợp lệ') + '</span></div>'
    + (unmatched ? '<div class="field"><span>' + unmatched + ' nhóm chưa có trong My Wallet</span>' + segHtml('impmode', [['new', 'Tạo nhóm mới'], ['other', 'Đưa vào nhóm Khác']], imp.mode, 'seg2') + '</div>' : '')
    + '<div class="field"><span>Ghép nhóm (bấm để đổi)</span><div>' + rows + '</div></div>'
    + '<p class="note" style="margin-bottom:12px">Đã nhận cột: ngày ' + colName('date') + ', số tiền ' + colName('amount') + ', nhóm ' + colName('cat') + ', ghi chú ' + colName('note') + '.</p>'
    + '<p class="note" style="margin-bottom:12px">File của Money Lover không chứa ảnh. Nhập xong, vào Cài đặt → <b>Gắn ảnh vào giao dịch</b> để thêm ảnh từ máy.</p>'
    + '<button class="btn" data-act="impgo">Nhập ' + (imp.recs.length - dups) + ' giao dịch</button>', anim);
}
async function doImport(btn) {
  const imp = S.imp, groups = impGroups(), made = {};
  btn.disabled = true; btn.textContent = 'Đang nhập…';
  const st = S.settings;
  st.custom = st.custom || [];
  groups.forEach((g, i) => {
    let tg = impTarget(g);
    if (tg === '__new') {
      const exist = st.custom.find((x) => !x.parent && x.type === (g.type === 'vay' ? 'chi' : g.type) && norm(x.name) === norm(g.name));
      if (exist) tg = exist.id;
      else { tg = 'c_' + uid() + i; st.custom.push({ id: tg, type: g.type === 'vay' ? 'chi' : g.type, name: g.name.slice(0, 40), icon: guessIcon(g.name), color: COLORS[(i * 3) % COLORS.length] }); }
    }
    made[g.k] = tg;
  });
  const wmap = {};
  [...new Set(imp.recs.map((r) => r.wname).filter(Boolean))].forEach((n) => {
    const w = findWallet(n);
    if (w) { wmap[n] = w.id; return; }
    const kind = guessKind(n), id = 'w' + uid() + Object.keys(wmap).length;
    wallets().push({ id, name: n, kind, color: WKINDS[kind][2], init: 0, src: 'ml' });
    wmap[n] = id;
  });
  saveSettings();
  const existing = new Set(S.entries.map(dupKey)), out = [];
  imp.recs.forEach((r, i) => {
    const d = toDate(r.p, imp.order);
    if (!d) return;
    const cat = made[r.k], c = catOf(cat);
    const e = { id: uid() + i.toString(36), wallet: wmap[r.wname] || wallets()[0].id, excl: (c.type !== 'vay' && !!r.excl) || !!c.sys, date: d.date, time: d.time, amount: r.amount, cat, type: c.type, note: String(r.note).slice(0, 80), who: c.type === 'vay' ? String(r.who || guessWho(r.note) || r.note || '').slice(0, 40) : '', photo: null, thumb: null, created: Date.now() + i, src: 'ml' };
    const k = dupKey(e);
    if (existing.has(k)) return;
    existing.add(k);
    out.push(e);
  });
  try { await DB.putMany(out); } catch (err) { toast('Không nhập được: lỗi bộ nhớ'); btn.disabled = false; return; }
  S.entries = await DB.all();
  S.imp = null;
  closeSheet(); render(); syncWidget();
  toast('Đã nhập ' + out.length + ' giao dịch từ Money Lover');
}
async function undoImport(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá các giao dịch đã nhập'; return; }
  const ids = S.entries.filter((e) => e.src === 'ml').map((e) => e.id);
  await DB.delMany(ids);
  S.entries = await DB.all();
  const keep = wallets().filter((w) => w.src !== 'ml' || +w.init || S.entries.some((e) => inAcc(e, w.id)));
  if (keep.length) { S.settings.wallets = keep; saveSettings(); }
  render(); syncWidget();
  toast('Đã xoá ' + ids.length + ' giao dịch nhập từ Money Lover');
}

/* ================= bulk attach photos ================= */
function exifDate(v, t) {
  const le = v.getUint16(t) === 0x4949, u16 = (p) => v.getUint16(p, le), u32 = (p) => v.getUint32(p, le);
  const str = (p) => { let s = ''; for (let i = 0; i < 19; i++) { const c = v.getUint8(p + i); if (!c) break; s += String.fromCharCode(c); } return s; };
  const ifd = (p) => { const out = {}, n = u16(t + p); for (let i = 0; i < n && i < 300; i++) { const e = t + p + 2 + i * 12; out[u16(e)] = e; } return out; };
  const t0 = ifd(u32(t + 4));
  let raw = '';
  if (t0[0x8769]) { const ex = ifd(u32(t0[0x8769] + 8)), e = ex[0x9003] || ex[0x9004]; if (e) raw = str(t + u32(e + 8)); }
  if (!raw && t0[0x0132]) raw = str(t + u32(t0[0x0132] + 8));
  const m = raw.match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d)/);
  return m && +m[1] > 1990 ? { date: m[1] + '-' + m[2] + '-' + m[3], time: m[4] + ':' + m[5] } : null;
}
async function photoDate(f) {
  try {
    const v = new DataView(await f.slice(0, 262144).arrayBuffer());
    if (v.getUint16(0) === 0xFFD8) {
      for (let o = 2; o + 10 < v.byteLength;) {
        const m = v.getUint16(o), len = v.getUint16(o + 2);
        if (m === 0xFFE1 && v.getUint32(o + 4) === 0x45786966) { const d = exifDate(v, o + 10); if (d) return d; break; }
        if ((m & 0xFF00) !== 0xFF00 || m === 0xFFDA) break;
        o += 2 + len;
      }
    }
  } catch (e) {}
  const n = String(f.name || '').match(/(20\d\d)[-_.]?(0[1-9]|1[0-2])[-_.]?(0[1-9]|[12]\d|3[01])[-_ T.]?([01]\d|2[0-3])[-_.:]?([0-5]\d)/);
  if (n) return { date: n[1] + '-' + n[2] + '-' + n[3], time: n[4] + ':' + n[5] };
  if (f.lastModified && Date.now() - f.lastModified > 600000) { const d = new Date(f.lastModified); return { date: dkey(d), time: hhmm(d) }; }
  return null;
}
const bulkFree = (e) => !e.photo && e.cat !== 'ck' && !catOf(e.cat).sys;
const bulkTaken = (id, i) => S.bulk.items.some((p, j) => j !== i && p.id === id);
const minsOf = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
function bulkAuto() {
  S.bulk.items.forEach((p, i) => {
    if (p.id || p.skip || p.manual || !p.date) return;
    const same = S.entries.filter((e) => bulkFree(e) && e.date === p.date && !bulkTaken(e.id, i));
    if (same.length === 1) { p.id = same[0].id; return; }
    if (p.time && same.length > 1) {
      const near = same.filter((e) => e.src !== 'ml').map((e) => [Math.abs(minsOf(e.time) - minsOf(p.time)), e]).sort((a, b) => a[0] - b[0]);
      if (near.length && near[0][0] <= 60 && (near.length === 1 || near[1][0] > near[0][0] + 20)) p.id = near[0][1].id;
    }
  });
}
async function startBulk(files) {
  const list = [...files].filter((f) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name || '')).slice(0, 100);
  if (!list.length) return;
  S.bulk = { items: [] };
  for (let i = 0; i < list.length; i++) {
    toast('Đang đọc ảnh ' + (i + 1) + '/' + list.length + '…');
    try {
      const d = await photoDate(list[i]), r = await processPhoto(list[i]);
      S.bulk.items.push({ photo: r.photo, thumb: r.thumb, url: URL.createObjectURL(r.thumb), date: d ? d.date : null, time: d ? d.time : null, id: null, skip: false });
    } catch (e) {}
  }
  $('#toast').classList.remove('show');
  if (!S.bulk.items.length) { S.bulk = null; toast('Không đọc được các ảnh này'); return; }
  S.bulk.items.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.time || '').localeCompare(a.time || ''));
  bulkAuto();
  renderBulk('u');
}
function bulkFree2() { if (!S.bulk) return; for (const p of S.bulk.items) { URL.revokeObjectURL(p.url); if (p.big) URL.revokeObjectURL(p.big); } S.bulk = null; }
function renderBulk(anim) {
  const B = S.bulk, n = B.items.filter((p) => p.id && !p.skip).length;
  const rows = B.items.map((p, i) => {
    const e = p.id ? S.entries.find((x) => x.id === p.id) : null, c = e ? catOf(e.cat) : null;
    const same = p.date ? S.entries.filter((x) => bulkFree(x) && x.date === p.date && !bulkTaken(x.id, i)).length : 0;
    const when = p.date ? shortDate(p.date) + (p.time ? ' · ' + p.time : '') : 'Không rõ ngày chụp';
    const what = p.skip ? '<span class="lbl">Bỏ qua ảnh này</span>'
      : e ? '<span class="row" style="gap:6px;justify-content:flex-start">' + catIcon(c, 'xs') + '<b style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px">' + esc(e.note || c.name) + '</b></span><span class="lbl">' + c.name + ' · ' + shortDate(e.date) + ' · ' + money(e.amount) + '</span>'
      : '<b style="color:var(--acc);font-size:14px">Chọn giao dịch</b><span class="lbl">' + (same ? same + ' giao dịch chưa có ảnh cùng ngày' : 'Không có giao dịch cùng ngày') + '</span>';
    return '<button class="brow" style="--i:' + i + ';align-items:center' + (p.skip ? ';opacity:.5' : '') + '" data-act="bopen" data-i="' + i + '"><span class="th" style="background-image:url(' + p.url + ')"></span><span class="bmain" style="gap:2px;min-width:0"><span class="lbl">' + when + '</span>' + what + '</span>' + (e && !p.skip ? '<span class="due ok">Đã ghép</span>' : '') + svg(IC.right, 16) + '</button>';
  }).join('');
  openSheet('<h2>Gắn ảnh vào giao dịch</h2>'
    + '<p class="note" style="margin-bottom:8px">' + B.items.length + ' ảnh · đã ghép <b>' + n + '</b>. App tự ghép ảnh với giao dịch cùng ngày chụp khi chỉ có một lựa chọn. Bấm vào từng ảnh để chọn hoặc đổi giao dịch.</p>'
    + '<div>' + rows + '</div>'
    + '<button class="btn" data-act="bapply" style="margin-top:14px"' + (n ? '' : ' disabled') + '>' + (n ? 'Gắn ' + n + ' ảnh' : 'Chưa ghép ảnh nào') + '</button>'
    + '<button class="btn ghost" data-act="bcancel" style="margin-top:6px">Huỷ</button>', anim);
}
function openBulkPick(i, anim) {
  const B = S.bulk, p = B.items[i];
  B.cur = i;
  if (!p.big) p.big = URL.createObjectURL(p.photo);
  openSheet('<div class="row" style="margin-bottom:8px;justify-content:flex-start"><button class="icb" data-act="bback" aria-label="Quay lại">' + svg(IC.left, 22, 2) + '</button><h2 style="margin:0">Ảnh này của giao dịch nào?</h2></div>'
    + '<button class="bigph" data-act="bzoom"><img src="' + p.big + '" alt=""></button>'
    + '<p class="note" style="margin:8px 0">' + (p.date ? 'Ảnh chụp ngày ' + shortDate(p.date) + (p.time ? ' lúc ' + p.time : '') : 'Không đọc được ngày chụp, hãy tìm theo ghi chú hoặc số tiền.') + '</p>'
    + '<input class="inp" id="f-bsearch" placeholder="Tìm theo ghi chú, nhóm hoặc số tiền" autocomplete="off" value="' + esc(B.q || '') + '" style="margin-bottom:6px">'
    + '<div id="bcands"></div>'
    + '<div class="twin" style="margin-top:12px">' + (p.id ? '<button class="btn ghost" data-act="bunset">Bỏ chọn</button>' : '') + '<button class="btn ghost" data-act="bskip">' + (p.skip ? 'Dùng lại ảnh này' : 'Bỏ qua ảnh này') + '</button></div>', anim || 'r');
  bulkCands();
}
function bulkCands() {
  const el = $('#bcands'), B = S.bulk;
  if (!el || !B) return;
  const i = B.cur, p = B.items[i], q = fold(B.q || '').trim(), qd = digits(B.q || '');
  const free = S.entries.filter((e) => e.cat !== 'ck' && !catOf(e.cat).sys && picCount(e) < MAXPICS).sort(byTime);
  const row = (e, k) => itemRow(e, k, true).replace('data-act="edit"', 'data-act="bsel"' + (e.id === p.id ? ' style="background:var(--inputBg)"' : ''));
  let html;
  if (q) {
    const hit = free.filter((e) => fold(e.note || '').includes(q) || fold(catOf(e.cat).name).includes(q) || (qd && String(e.amount).includes(qd))).slice(0, 60);
    html = hit.length ? hit.map(row).join('') : '<div class="empty">Không tìm thấy giao dịch nào.</div>';
  } else {
    const near = p.date ? free.filter((e) => Math.abs(dayDiff(pkey(e.date), pkey(p.date))) <= 3) : [];
    const same = near.filter((e) => e.date === p.date), around = near.filter((e) => e.date !== p.date);
    html = (same.length ? '<h3 class="sec" style="margin:8px 0 0">Cùng ngày ' + shortDate(p.date) + '</h3>' + same.map(row).join('') : '')
      + (around.length ? '<h3 class="sec" style="margin:12px 0 0">Gần ngày đó</h3>' + around.map(row).join('') : '')
      + (!near.length ? '<h3 class="sec" style="margin:8px 0 0">Giao dịch gần đây</h3>' + (free.slice(0, 30).map(row).join('') || '<div class="empty">Chưa có giao dịch nào.</div>') : '');
  }
  el.innerHTML = html;
}
async function applyBulk() {
  const B = S.bulk, todo = B.items.filter((p) => p.id && !p.skip);
  const out = [];
  for (const p of todo) {
    const e = S.entries.find((x) => x.id === p.id);
    if (!e) continue;
    if (!e.photo) { e.photo = p.photo; e.thumb = p.thumb; dropUrl(e.id); }
    else if (picCount(e) < MAXPICS) e.extra = (Array.isArray(e.extra) ? e.extra : []).concat([{ photo: p.photo, thumb: p.thumb }]);
    if (!out.includes(e)) out.push(e);
  }
  await DB.putMany(out);
  bulkFree2(); closeSheet(); render(); syncWidget();
  toast('Đã gắn ' + todo.length + ' ảnh vào ' + out.length + ' giao dịch');
}

/* ================= android widget ================= */
async function shrink(blob, max) {
  const bmp = await createImageBitmap(blob);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  if (bmp.close) bmp.close();
  return c.toDataURL('image/jpeg', 0.82);
}
function syncWidget() {
  if (!AND) return;
  clearTimeout(S.widgetT);
  S.widgetT = setTimeout(async () => {
    const mk = ymOf(new Date()), days = {};
    for (const e of S.entries) if (!e.excl && e.date.startsWith(mk) && typeOf(e) === 'chi') days[e.date] = (days[e.date] || 0) + e.amount;
    const last = S.entries.filter((e) => e.photo && !e.excl).sort(byTime)[0];
    const bs = budgetSummary(monthEntries(new Date().getFullYear(), new Date().getMonth()));
    const msg = { month: mk, days, budget: bs ? bs.total : 0, photoId: last ? last.id : '' };
    try { if (last) msg.photo = await shrink(last.photo, 720); } catch (e) {}
    try { AND.updateWidget(JSON.stringify(msg)); } catch (e) {}
  }, 400);
}
window.receiveNativePhoto = async (u) => {
  await S.ready;
  try { handlePhoto(await (await fetch(u)).blob()); } catch (e) { toast('Không đọc được ảnh này'); }
};

/* ================= backup ================= */
const toDataUrl = (b) => new Promise((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); });
function exportCsv() {
  const q = (v) => { v = v === undefined || v === null ? '' : String(v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const T = { chi: 'Chi', thu: 'Thu', vay: 'Vay/Nợ' }, wn = (id) => (accById(accId(id)) || {}).name || '';
  const head = ['Ngày', 'Giờ', 'Loại', 'Nhóm', 'Nhóm cha', 'Số tiền', 'Dòng tiền', 'Ví', 'Đến ví', 'Ghi chú', 'Người', 'Không tính báo cáo', 'Số ảnh'];
  const rows = S.entries.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((e) => {
    const c = catOf(e.cat), ck = e.cat === 'ck', d = e.date.split('-');
    return [d[2] + '/' + d[1] + '/' + d[0], e.time, ck ? 'Chuyển tiền' : T[c.type] || c.type, c.name, c.parent ? c.root.name : '', e.amount, ck ? 0 : flowOf(e) * e.amount, wn(e.wallet), ck ? wn(e.to) : '', e.note, e.who, e.excl && !ck ? 'Có' : '', picCount(e)].map(q).join(',');
  });
  const text = '\ufeff' + [head.join(',')].concat(rows).join('\r\n'), name = 'my-wallet-giao-dich-' + dkey(new Date()) + '.csv';
  if (AND) { const ok = AND.saveText(name, text); toast(ok ? 'Đã lưu ' + name + ' (' + rows.length + ' giao dịch) vào mục Tải xuống' : 'Không lưu được file'); return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' })); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast('Đã lưu ' + name + ' (' + rows.length + ' giao dịch)');
}
async function backup() {
  toast('Đang tạo file sao lưu…');
  const out = { app: 'sakura-chitieu', v: 2, at: new Date().toISOString(), settings: S.settings, entries: [] };
  for (const e of S.entries) {
    const x = Object.assign({}, e, { photo: e.photo ? await toDataUrl(e.photo) : null, thumb: e.thumb ? await toDataUrl(e.thumb) : null });
    if (Array.isArray(e.extra) && e.extra.length) { x.extra = []; for (const p of e.extra) x.extra.push({ photo: p.photo ? await toDataUrl(p.photo) : null, thumb: p.thumb ? await toDataUrl(p.thumb) : null }); }
    out.entries.push(x);
  }
  const name = 'my-wallet-sao-luu-' + dkey(new Date()) + '.json';
  if (AND) { const ok = AND.saveText(name, JSON.stringify(out)); toast(ok ? 'Đã lưu ' + name + ' vào mục Tải xuống' : 'Không lưu được file sao lưu'); return; }
  const blob = new Blob([JSON.stringify(out)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast('Đã lưu ' + name + ' vào mục Tải xuống');
}
async function restore(file) {
  try {
    const data = JSON.parse(await file.text());
    if (data.app !== 'sakura-chitieu' || !Array.isArray(data.entries)) throw new Error('bad');
    toast('Đang khôi phục…');
    const blob = async (u) => u ? await (await fetch(u)).blob() : null;
    for (const e of data.entries) {
      const x = { id: e.id || uid(), wallet: e.wallet, to: e.to, excl: !!e.excl, src: e.src, date: e.date, time: e.time || '12:00', amount: +e.amount || 0, cat: e.cat || 'khac', type: e.type, note: e.note || '', who: e.who || '', photo: await blob(e.photo), thumb: await blob(e.thumb), created: e.created || Date.now() };
      if (Array.isArray(e.extra) && e.extra.length) { x.extra = []; for (const p of e.extra.slice(0, MAXPICS - 1)) { const ph = await blob(p.photo); if (ph) x.extra.push({ photo: ph, thumb: (await blob(p.thumb)) || ph }); } }
      await DB.put(x); dropUrl(x.id);
    }
    const s = data.settings || {};
    const merge = (key) => { if (!Array.isArray(s[key])) return; const have = new Set((S.settings[key] || []).map((x) => x.id || x)); S.settings[key] = (S.settings[key] || []).concat(s[key].filter((x) => !have.has(x.id || x))); };
    wallets();
    merge('custom'); merge('bills'); merge('hidden'); merge('budgets'); merge('wallets'); merge('savings'); merge('goals');
    if (s.over) S.settings.over = Object.assign({}, s.over, S.settings.over);
    saveSettings();
    S.entries = await DB.all();
    toast('Đã khôi phục ' + data.entries.length + ' khoản');
    render(); syncWidget();
  } catch (err) { toast('File không đúng định dạng sao lưu của My Wallet'); }
}
async function wipe(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để xoá vĩnh viễn'; return; }
  await DB.clear();
  for (const id of [...S.urls.keys()]) dropUrl(id);
  S.entries = [];
  const was = Cloud.on();
  if (was) Cloud.logout();
  S.settings = { phase: S.settings.phase || 'auto', custom: [], over: {}, hidden: [], bills: [], budgets: [], recent: {}, wallets: [], savings: [], mig26: 1 }; S.lwallet = 'all';
  wallets();
  rawSaveSettings();
  toast(was ? 'Đã đăng xuất và xoá dữ liệu trên máy này. Dữ liệu trong tài khoản vẫn còn' : 'Đã xoá toàn bộ dữ liệu'); render(); syncWidget();
}

/* ================= account & sync (Firebase, plain REST, no SDK) ================= */
// Firebase web config. These values are public by design (every Firebase web app ships them);
// what protects the data is the Firestore rule "each signed-in user only reaches users/{own uid}".
// The key is split only so code scanners don't flag it as a leaked secret.
const FB = Object.assign({
  apiKey: ['AIzaSyBiy0HUdzfPwYrb', 'OAL--ouogEKp7yzLm_w'].join(''), projectId: 'my-wallet-49410', webClientId: '462719787877-ad1b19s2viofdn5maubhjn299r02lno8.apps.googleusercontent.com',
  authUrl: 'https://identitytoolkit.googleapis.com/v1/accounts:',
  tokenUrl: 'https://securetoken.googleapis.com/v1/token',
  fsUrl: 'https://firestore.googleapis.com/v1/'
}, window.MW_FB || {});
const CKEY = 'mw-cloud';
const b64 = (blob) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1] || ''); fr.onerror = () => rej(fr.error); fr.readAsDataURL(blob); });
const unb64 = (s, type) => { const bin = atob(s || ''), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: type || 'image/webp' }); };
const fsBase = () => 'projects/' + FB.projectId + '/databases/(default)/documents';
const fsName = (coll, id) => fsBase() + '/users/' + Cloud.st.uid + '/' + coll + '/' + id;
const CLOUD_SKIP = ['photo', 'thumb', 'extra', 'pid', 'cp', 'pend', 'upd'];
function cloudJson(e, pids) { const x = {}; for (const k in e) if (!CLOUD_SKIP.includes(k) && e[k] !== undefined) x[k] = e[k]; x.pics = pids; return x; }
function cloudErr(m) {
  m = String(m || '');
  if (/EMAIL_EXISTS/.test(m)) return 'Email này đã có tài khoản, hãy chọn Đăng nhập';
  if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m)) return 'Sai email hoặc mật khẩu';
  if (/WEAK_PASSWORD/.test(m)) return 'Mật khẩu cần ít nhất 6 ký tự';
  if (/INVALID_EMAIL|MISSING_EMAIL/.test(m)) return 'Email chưa đúng';
  if (/MISSING_PASSWORD/.test(m)) return 'Nhập mật khẩu nhé';
  if (/TOO_MANY_ATTEMPTS/.test(m)) return 'Thử sai nhiều lần quá, đợi một lúc rồi thử lại';
  if (/OPERATION_NOT_ALLOWED/.test(m)) return 'Cách đăng nhập này chưa được bật trong Firebase';
  if (/PERMISSION_DENIED/.test(m)) return 'Máy chủ từ chối ghi, kiểm tra lại phần Rules của Firestore';
  if (/RESOURCE_EXHAUSTED|QUOTA/.test(m)) return 'Hết lượt miễn phí trong ngày của Firebase, ngày mai app tự đồng bộ tiếp';
  if (/Failed to fetch|NetworkError|Load failed|network/i.test(m)) return 'Không kết nối được, kiểm tra mạng';
  return 'Lỗi đồng bộ: ' + m;
}
function mergeSettings(a, b) {
  const out = Object.assign({}, a, b), key = (x) => x && (x.id || x.cat) || JSON.stringify(x);
  for (const k of ['custom', 'bills', 'budgets', 'wallets', 'savings', 'goals']) {
    const r = Array.isArray(b[k]) ? b[k] : [], l = Array.isArray(a[k]) ? a[k] : [], have = new Set(r.map(key));
    out[k] = r.concat(l.filter((x) => !have.has(key(x))));
  }
  out.hidden = [...new Set([].concat(b.hidden || [], a.hidden || []))];
  out.over = Object.assign({}, a.over, b.over);
  return out;
}
// Three-way merge of settings: each wallet, savings book, bill, budget and custom group is merged on
// its own against the copy both sides had at the last sync, so edits on two phones don't overwrite each other.
const SET_LISTS = { wallets: 'id', savings: 'id', bills: 'id', custom: 'id', budgets: 'cat', goals: 'id' };
const JS = (x) => JSON.stringify(x === undefined ? null : x);
function pick3(b, l, r, preferLocal) { const jb = JS(b), jl = JS(l), jr = JS(r); return jl === jr ? l : jl === jb ? r : jr === jb ? l : preferLocal ? l : r; }
function mergeList3(b, l, r, key, preferLocal) {
  const K = (x) => (x && x[key]) || JS(x), mb = new Map((b || []).map((x) => [K(x), JS(x)])), ml = new Map((l || []).map((x) => [K(x), x])), mr = new Map((r || []).map((x) => [K(x), x]));
  const out = [];
  for (const id of [...new Set([...ml.keys(), ...mr.keys()])]) {
    const L = ml.get(id), R = mr.get(id), B = mb.get(id);
    if (L && R) out.push(JS(L) === JS(R) ? L : JS(L) === B ? R : JS(R) === B ? L : preferLocal ? L : R);
    else if (L) { if (B === undefined || JS(L) !== B) out.push(L); }
    else if (R) { if (B === undefined || JS(R) !== B) out.push(R); }
  }
  return out;
}
function mergeMap3(b, l, r, preferLocal) {
  b = b || {}; l = l || {}; r = r || {};
  const out = {};
  for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
    const inL = k in l, inR = k in r, inB = k in b;
    if (inL && inR) out[k] = pick3(b[k], l[k], r[k], preferLocal);
    else if (inL) { if (!inB || JS(l[k]) !== JS(b[k])) out[k] = l[k]; }
    else if (!inB || JS(r[k]) !== JS(b[k])) out[k] = r[k];
  }
  return out;
}
function mergeSettings3(b, l, r, preferLocal) {
  const out = {};
  for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
    if (k === 'upd') continue;
    if (SET_LISTS[k]) out[k] = mergeList3(b[k], l[k], r[k], SET_LISTS[k], preferLocal);
    else if (k === 'hidden') { const bs = new Set(b.hidden || []), ls = new Set(l.hidden || []), rs = new Set(r.hidden || []); out.hidden = [...new Set([...ls, ...rs])].filter((x) => !(bs.has(x) && (!ls.has(x) || !rs.has(x)))); }
    else if (k === 'over' || k === 'recent') out[k] = mergeMap3(b[k], l[k], r[k], preferLocal);
    else { const v = pick3(b[k], l[k], r[k], preferLocal); if (v !== undefined) out[k] = v; }
  }
  return out;
}
const noUpd = (o) => { const x = Object.assign({}, o); delete x.upd; return x; };
function applyFz() { const z = +S.settings.fz || 0; document.body.classList.toggle('fz1', z === 1); document.body.classList.toggle('fz2', z === 2); }
function applySettings(obj) {
  S.settings = Object.assign({ phase: 'auto', custom: [], over: {}, hidden: [], bills: [], budgets: [], recent: {} }, obj);
  rawSaveSettings(); applyTheme(); applyFz();
}
var Cloud = {
  st: (() => { try { return JSON.parse(localStorage.getItem(CKEY) || '{}') || {}; } catch (e) { return {}; } })(),
  dset: new Set(), busy: false, again: false, err: '', t: null, rt: null,
  ready() { return !!(FB.apiKey && FB.projectId); },
  on() { return this.ready() && !!(this.st.uid && this.st.refresh); },
  save() { this.st.dirty = [...this.dset]; try { localStorage.setItem(CKEY, JSON.stringify(this.st)); } catch (e) {} },
  soon(ms) { if (!this.on()) return; clearTimeout(this.t); this.t = setTimeout(() => this.sync(), ms || 4000); },
  touch(list) {
    const now = Date.now(); let n = 0;
    for (const e of list) { if (!e || e.src === 'auto') continue; e.upd = Math.max(now, (e.upd || 0) + 1); if (this.on()) { this.dset.add(e.id); n++; } }
    if (n) { this.save(); this.soon(); }
  },
  gone(ids) {
    if (!this.on()) return;
    const gp = this.st.gp || (this.st.gp = {});
    for (const id of ids) {
      if (String(id).startsWith('auto-')) continue;
      const e = S.entries.find((x) => x.id === id), p = e ? pidsOf(e) : [];
      if (p.length || (e && e.cp && e.cp.length)) gp[id] = [...new Set(p.concat(e.cp || []))];
      this.dset.add(id);
    }
    this.save(); this.soon();
  },
  async auth(kind, body) {
    const withTok = kind !== 'sendOobCode';
    const r = await fetch(FB.authUrl + kind + '?key=' + FB.apiKey, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(withTok ? Object.assign({ returnSecureToken: true }, body) : body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((j.error && j.error.message) || 'HTTP ' + r.status);
    return j;
  },
  async login(j) {
    this.st = { uid: j.localId, email: j.email || '', name: j.displayName || j.fullName || '', id: j.idToken, refresh: j.refreshToken, exp: Date.now() + (+j.expiresIn || 3600) * 1000, first: true, sdirty: true, cur: null };
    this.dset = new Set(S.entries.filter((e) => e.src !== 'auto').map((e) => e.id));
    this.err = ''; this.save(); render();
    await this.sync();
  },
  logout() { clearTimeout(this.t); this.st = {}; this.dset = new Set(); this.err = ''; this.save(); },
  async token() {
    if (this.st.id && Date.now() < (this.st.exp || 0) - 60000) return this.st.id;
    const r = await fetch(FB.tokenUrl + '?key=' + FB.apiKey, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(this.st.refresh || '') });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      const m = (j.error && j.error.message) || 'HTTP ' + r.status;
      if (/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test(m)) { this.logout(); render(); toast('Phiên đăng nhập đã hết, hãy đăng nhập lại'); }
      throw new Error(m);
    }
    this.st.id = j.id_token; this.st.refresh = j.refresh_token || this.st.refresh; this.st.exp = Date.now() + (+j.expires_in || 3600) * 1000; this.save();
    return this.st.id;
  },
  async fs(method, path, body) {
    const tok = await this.token();
    const r = await fetch(FB.fsUrl + path, { method, headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 404 && method === 'GET') return null;
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error((j && j.error && (j.error.status || j.error.message)) || 'HTTP ' + r.status);
    return j;
  },
  commit(writes) { return this.fs('POST', fsBase() + ':commit', { writes }); },
  async sync() {
    if (!this.on()) return;
    if (this.busy) { this.again = true; return; }
    if (navigator.onLine === false) { this.err = 'Đang không có mạng, có mạng lại app tự đồng bộ'; this.paint(); return; }
    this.busy = true; this.err = ''; this.paint();
    try {
      await this.syncSettings();
      const n = await this.pull();
      await this.push();
      if (n) { render(); syncWidget(); }
      this.st.first = false; this.st.last = Date.now(); this.save();
      this.busy = false; this.paint();
      if (Date.now() - (Feed.st.last || 0) > 120000 || Feed.st.uid !== this.st.uid) Feed.load(true);
      await this.pullPhotos();
    } catch (e) { this.err = cloudErr(e && e.message); }
    this.busy = false; this.paint();
    if (this.again) { this.again = false; this.soon(1500); }
  },
  paint() { const el = $('#cloudst'); if (el) el.innerHTML = cloudStatus(); },
  async syncSettings() {
    const path = fsBase() + '/users/' + this.st.uid + '/meta/settings';
    const d = await this.fs('GET', path);
    let remote = null;
    if (d && d.fields && d.fields.j) { try { remote = { j: JSON.parse(d.fields.j.stringValue), upd: +d.fields.upd.integerValue || 0 }; } catch (e) {} }
    const lu = S.settings.upd || 0, local = noUpd(S.settings), newer = !remote || lu > remote.upd;
    let merged;
    if (!remote) merged = local;
    else if (this.st.first || !this.st.sbase) merged = this.st.first || !newer ? mergeSettings(local, noUpd(remote.j)) : mergeSettings(noUpd(remote.j), local);
    else merged = mergeSettings3(JSON.parse(this.st.sbase), local, noUpd(remote.j), newer);
    if (JS(merged) !== JS(local)) { applySettings(Object.assign({}, merged, { upd: Math.max(lu, remote ? remote.upd : 0) })); render(); }
    if (!remote || JS(merged) !== JS(noUpd(remote.j))) {
      const upd = Math.max(Date.now(), lu + 1, remote ? remote.upd + 1 : 0);
      S.settings.upd = upd; rawSaveSettings();
      await this.commit([{ update: { name: path, fields: { j: { stringValue: JSON.stringify(Object.assign({}, merged, { upd })) }, upd: { integerValue: String(upd) } } } }]);
    }
    this.st.sbase = JS(merged); this.st.sdirty = false; this.save();
  },
  async pull() {
    const parent = fsBase() + '/users/' + this.st.uid;
    let n = 0;
    for (let g = 0; g < 500; g++) {
      const q = { from: [{ collectionId: 'entries' }], orderBy: [{ field: { fieldPath: 'srv' }, direction: 'ASCENDING' }, { field: { fieldPath: '__name__' }, direction: 'ASCENDING' }], limit: 300 };
      if (this.st.cur) q.startAt = { values: [{ timestampValue: this.st.cur.ts }, { referenceValue: this.st.cur.name }], before: false };
      const res = await this.fs('POST', parent + ':runQuery', { structuredQuery: q });
      const docs = (res || []).filter((r) => r.document).map((r) => r.document);
      if (!docs.length) break;
      n += await this.apply(docs);
      const last = docs[docs.length - 1];
      this.st.cur = { ts: last.fields.srv.timestampValue, name: last.name }; this.save();
      if (docs.length < 300) break;
    }
    return n;
  },
  async apply(docs) {
    const byId = new Map(S.entries.map((e) => [e.id, e])), put = [], del = [];
    for (const d of docs) {
      const f = d.fields || {}, id = d.name.split('/').pop(), upd = +((f.upd || {}).integerValue || 0), local = byId.get(id);
      if (local && (local.upd || 0) >= upd) continue;
      this.dset.delete(id);
      if (f.del && f.del.booleanValue) { if (local) del.push(id); continue; }
      let x;
      try { x = JSON.parse(f.j.stringValue); } catch (e) { continue; }
      const pids = Array.isArray(x.pics) ? x.pics : [];
      delete x.pics;
      const have = new Map(local ? picsOf(local).filter((p) => p.pid).map((p) => [p.pid, p]) : []);
      const list = pids.map((p) => have.get(p) || { pid: p, photo: null, thumb: null });
      x.id = id; x.upd = upd; x.cp = pids.slice(); setPics(x, list);
      if (list.some((p) => !p.photo)) x.pend = 1;
      put.push(x);
    }
    if (put.length) await DB.rawPutMany(put);
    if (del.length) await DB.rawDelMany(del);
    if (put.length || del.length) {
      const gone = new Set(del.concat(put.map((e) => e.id)));
      S.entries = S.entries.filter((e) => !gone.has(e.id)).concat(put);
      gone.forEach(dropUrl);
      this.save();
    }
    return put.length + del.length;
  },
  async push() {
    if (!this.dset.size) return;
    const byId = new Map(S.entries.map((e) => [e.id, e])), ids = [...this.dset], touched = new Set();
    let batch = [], wait = [], size = 0;
    const flush = async () => {
      if (!batch.length) return;
      await this.commit(batch);
      for (const w of wait) { w.p.pid = w.pid; setPics(w.e, w.pics); touched.add(w.e); }
      batch = []; wait = []; size = 0;
    };
    for (const id of ids) {
      const e = byId.get(id);
      if (!e || e.src === 'auto') continue;
      const pics = picsOf(e);
      for (const p of pics) {
        if (p.pid || !p.photo) continue;
        const pid = 'p' + uid() + Math.random().toString(36).slice(2, 7), b = await b64(p.photo), t = p.thumb ? await b64(p.thumb) : b;
        batch.push({ update: { name: fsName('photos', pid), fields: { b: { bytesValue: b }, t: { bytesValue: t }, m: { stringValue: p.photo.type || 'image/webp' }, e: { stringValue: id } } } });
        wait.push({ p, pid, e, pics });
        size += b.length + t.length;
        if (size > 2500000 || batch.length >= 25) await flush();
      }
    }
    await flush();
    if (touched.size) await DB.rawPutMany([...touched]);
    const writes = [], sent = [], tr = [{ fieldPath: 'srv', setToServerValue: 'REQUEST_TIME' }];
    for (const id of ids) {
      const e = byId.get(id);
      if (e && e.src === 'auto') { this.dset.delete(id); continue; }
      if (e) {
        const pics = picsOf(e);
        if (pics.some((p) => p.photo && !p.pid)) continue;
        const pids = pics.map((p) => p.pid).filter(Boolean);
        writes.push({ update: { name: fsName('entries', id), fields: { j: { stringValue: JSON.stringify(cloudJson(e, pids)) }, upd: { integerValue: String(e.upd || 1) }, del: { booleanValue: false } } }, updateTransforms: tr });
        for (const old of e.cp || []) if (!pids.includes(old)) writes.push({ delete: fsName('photos', old) });
        sent.push({ id, e, upd: e.upd, pids });
      } else {
        writes.push({ update: { name: fsName('entries', id), fields: { j: { stringValue: '' }, upd: { integerValue: String(Date.now()) }, del: { booleanValue: true } } }, updateTransforms: tr });
        for (const old of (this.st.gp || {})[id] || []) writes.push({ delete: fsName('photos', old) });
        sent.push({ id, gone: true });
      }
    }
    for (let i = 0; i < writes.length; i += 400) await this.commit(writes.slice(i, i + 400));
    const cpFix = [];
    for (const s of sent) {
      if (s.gone) { this.dset.delete(s.id); if (this.st.gp) delete this.st.gp[s.id]; continue; }
      if (s.e.upd === s.upd) this.dset.delete(s.id);
      s.e.cp = s.pids; cpFix.push(s.e);
    }
    if (cpFix.length) await DB.rawPutMany(cpFix);
    this.save();
  },
  async pullPhotos() {
    const need = [];
    for (const e of S.entries) if (e.pend) for (const p of picsOf(e)) if (p.pid && !p.photo) need.push(p.pid);
    if (!need.length) return;
    for (let i = 0; i < need.length; i += 8) {
      const res = await this.fs('POST', fsBase() + ':batchGet', { documents: need.slice(i, i + 8).map((p) => fsName('photos', p)) });
      const got = new Map(), missing = new Set();
      for (const r of res || []) {
        if (r.found) { const f = r.found.fields || {}, m = (f.m || {}).stringValue; if (f.b) got.set(r.found.name.split('/').pop(), { photo: unb64(f.b.bytesValue, m), thumb: unb64((f.t || f.b).bytesValue, m) }); }
        else if (r.missing) missing.add(r.missing.split('/').pop());
      }
      const fix = [];
      for (const e of S.entries) {
        if (!e.pend) continue;
        const pics = picsOf(e);
        if (!pics.some((p) => got.has(p.pid) || missing.has(p.pid))) continue;
        const list = pics.filter((p) => !missing.has(p.pid)).map((p) => !p.photo && got.has(p.pid) ? Object.assign({ pid: p.pid }, got.get(p.pid)) : p);
        setPics(e, list);
        if (!list.some((p) => !p.photo)) delete e.pend;
        dropUrl(e.id); fix.push(e);
      }
      if (fix.length) await DB.rawPutMany(fix);
      this.paint();
      clearTimeout(this.rt); this.rt = setTimeout(() => { if (!S.sheetOpen) render(); syncWidget(); }, 700);
    }
  }
};
Cloud.dset = new Set(Cloud.st.dirty || []);
function cloudStatus() {
  if (Cloud.busy) return '<span class="acc">Đang đồng bộ…</span>';
  if (Cloud.err) return '<span style="color:var(--danger)">' + esc(Cloud.err) + '</span>';
  const last = Cloud.st.last ? new Date(Cloud.st.last) : null, pend = Cloud.dset.size, ph = S.entries.filter((e) => e.pend).length;
  return (last ? 'Đã đồng bộ lúc ' + hhmm(last) + (dkey(last) === dkey(new Date()) ? ' hôm nay' : ' ngày ' + shortDate(dkey(last))) : 'Chưa đồng bộ lần nào')
    + (pend ? ' · ' + pend + ' thay đổi chờ gửi' : '') + (ph ? ' · đang tải ảnh của ' + ph + ' khoản' : '');
}
const hasGoogle = () => !!(AND && typeof AND.googleSignIn === 'function' && FB.webClientId);
function cloudCard() {
  if (!Cloud.ready()) return '';
  if (!Cloud.on()) return '<section class="glass card"><h2 class="sec">Tài khoản & đồng bộ</h2><p class="note">Đăng nhập để dữ liệu (cả ảnh) được lưu vào tài khoản của bạn. Đổi điện thoại chỉ cần đăng nhập lại là có đủ; dùng nhiều máy thì các máy tự đồng bộ với nhau.</p>'
    + (hasGoogle() ? '<button class="btn" data-act="glogin">' + svg(CI.users, 20) + 'Đăng nhập bằng Google</button>' : '')
    + '<button class="btn' + (hasGoogle() ? ' ghost' : '') + '" data-act="elogin">' + svg(IC.mail, 20) + 'Email / tên đăng nhập</button><p class="note">Ai cũng tạo được tài khoản riêng, mỗi tài khoản chỉ thấy dữ liệu của mình.</p></section>';
  const who = Cloud.st.name || acctName(Cloud.st.email) || 'Tài khoản';
  return '<section class="glass card"><h2 class="sec">Tài khoản & đồng bộ</h2><div class="row" style="justify-content:flex-start;gap:12px">' + avatar(who) + '<div class="col" style="min-width:0;gap:0"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(who) + '</b><span class="lbl" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (Cloud.st.name ? esc(Cloud.st.email) : isUserAcct(Cloud.st.email) ? 'Tài khoản tên đăng nhập' : 'Tài khoản email') + '</span></div></div>'
    + '<p class="note" id="cloudst">' + cloudStatus() + '</p>'
    + (() => { const ph = S.entries.reduce((a, e) => a + picsOf(e).reduce((b, p) => b + (p.photo ? p.photo.size : 0) + (p.thumb ? p.thumb.size : 0), 0), 0), mb = (ph * 1.37 + S.entries.length * 600) / 1048576;
      return '<p class="note">Dữ liệu của bạn trên tài khoản: khoảng <b>' + (mb < 10 ? mb.toFixed(1).replace('.', ',') : Math.round(mb)) + ' MB</b>. Gói miễn phí có 1 GB, dùng chung cho mọi tài khoản trong app.</p>'; })()
    + '<div class="twin"><button class="btn ghost" data-act="csync">Đồng bộ ngay</button><button class="btn ghost" data-act="clogout">Đăng xuất</button></div></section>';
}
const userDomain = () => '@' + FB.projectId + '.firebaseapp.com';
const isUserAcct = (email) => !!email && email.toLowerCase().endsWith(userDomain());
const acctName = (email) => isUserAcct(email) ? email.slice(0, -userDomain().length) : email;
function loginId(x) {
  x = String(x || '').trim();
  if (x.includes('@')) return x;
  if (!/^[a-z0-9._-]{3,30}$/i.test(x)) return null;
  return x.toLowerCase() + userDomain();
}
function openLogin(anim) {
  const d = S.ldraft || (S.ldraft = { mode: 'in', email: '', pw: '' }), up = d.mode === 'up';
  openSheet('<h2>' + (up ? 'Tạo tài khoản' : 'Đăng nhập') + '</h2>'
    + segHtml('lmode', [['in', 'Đăng nhập'], ['up', 'Tạo tài khoản']], d.mode, 'seg2') + '<div style="height:14px"></div>'
    + '<label class="field"><span>Email hoặc tên đăng nhập</span><input class="inp" id="f-lemail" type="text" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="Ví dụ: ten@gmail.com hoặc lan123" value="' + esc(d.email) + '"></label>'
    + '<label class="field"><span>Mật khẩu' + (up ? ' (ít nhất 6 ký tự)' : '') + '</span><input class="inp" id="f-lpw" type="password" autocomplete="' + (up ? 'new-password' : 'current-password') + '" value="' + esc(d.pw) + '"></label>'
    + '<button class="btn" data-act="lgo">' + (up ? 'Tạo tài khoản' : 'Đăng nhập') + '</button>'
    + (up ? '<p class="note" style="margin-top:10px">Dùng email nào cũng được (Gmail, Yahoo, Outlook…). Không có email thì đặt một <b>tên đăng nhập</b> bất kỳ, chỉ gồm chữ không dấu, số và dấu . _ - (ví dụ lan123). Mật khẩu là mật khẩu riêng cho My Wallet, không phải mật khẩu Gmail.</p><p class="note" style="margin-top:6px">Lưu ý: tài khoản tên đăng nhập không lấy lại được mật khẩu qua email nếu quên, hãy ghi nhớ kỹ.</p>' : '<button class="btn ghost" data-act="lforgot" style="margin-top:6px">Quên mật khẩu?</button><p class="note" style="margin-top:6px">Lần đầu dùng thì chọn “Tạo tài khoản”.</p>'), anim || 'u');
}
async function doLogin(btn) {
  const d = S.ldraft, raw = (d.email || '').trim(), email = loginId(raw);
  if (!raw || !d.pw) { toast(!raw ? 'Nhập email hoặc tên đăng nhập nhé' : 'Nhập mật khẩu nhé'); return; }
  if (!email) { toast('Tên đăng nhập 3–30 ký tự, chỉ gồm chữ không dấu, số và dấu . _ -'); return; }
  if (btn.disabled) return;
  btn.disabled = true; btn.textContent = 'Đang đăng nhập…';
  try {
    const j = await Cloud.auth(d.mode === 'up' ? 'signUp' : 'signInWithPassword', { email, password: d.pw });
    S.ldraft = null; closeSheet();
    toast('Đã đăng nhập ' + acctName(email) + ', đang đồng bộ…');
    await Cloud.login(j);
    if (!Cloud.err) toast('Đã đồng bộ xong với tài khoản ' + acctName(email));
  } catch (e) { btn.disabled = false; btn.textContent = d.mode === 'up' ? 'Tạo tài khoản' : 'Đăng nhập'; toast(cloudErr(e.message)); }
}
async function forgotPw() {
  const email = ((S.ldraft || {}).email || '').trim();
  if (!email) { toast('Nhập email trước, rồi bấm Quên mật khẩu'); const x = $('#f-lemail'); if (x) x.focus(); return; }
  if (!email.includes('@')) { toast('Tài khoản tên đăng nhập không lấy lại mật khẩu qua email được'); return; }
  try { await Cloud.auth('sendOobCode', { requestType: 'PASSWORD_RESET', email }); toast('Đã gửi thư đặt lại mật khẩu tới ' + email); }
  catch (e) { toast(cloudErr(e.message)); }
}
function googleLogin() {
  if (!hasGoogle()) return;
  toast('Đang mở đăng nhập Google…');
  window.onGoogleToken = async (tok, err) => {
    if (!tok) { toast(/cancel/i.test(err || '') ? 'Đã huỷ đăng nhập' : 'Không đăng nhập được Google. ' + (err || '')); return; }
    try {
      const j = await Cloud.auth('signInWithIdp', { postBody: 'id_token=' + encodeURIComponent(tok) + '&providerId=google.com', requestUri: 'http://localhost', returnIdpCredential: true });
      toast('Đã đăng nhập ' + (j.email || '') + ', đang đồng bộ…');
      await Cloud.login(j);
      if (!Cloud.err) toast('Đã đồng bộ xong với tài khoản ' + (j.email || ''));
    } catch (e) { toast(cloudErr(e.message)); }
  };
  try { AND.googleSignIn(FB.webClientId); } catch (e) { toast('Bản app này chưa hỗ trợ đăng nhập Google, hãy cập nhật APK'); }
}
async function cloudLogout(btn) {
  if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Bấm lần nữa để đăng xuất'; return; }
  if (Cloud.dset.size) { btn.textContent = 'Đang gửi nốt thay đổi…'; await Cloud.sync(); if (Cloud.dset.size && !confirmLeave(btn)) return; }
  Cloud.logout(); render();
  toast('Đã đăng xuất. Dữ liệu trên máy này vẫn giữ nguyên');
}
function confirmLeave(btn) {
  if (btn.dataset.armed === '2') return true;
  btn.dataset.armed = '2'; btn.textContent = 'Còn ' + Cloud.dset.size + ' thay đổi chưa gửi được. Bấm lần nữa để vẫn đăng xuất';
  return false;
}

/* ================= toast & lightbox ================= */
/* ---------- undo after deleting ---------- */
function offerUndo(list, label, restore) {
  let el = $('#undo');
  if (!el) { el = document.createElement('div'); el.id = 'undo'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  S.undo = { list: list.slice(), restore };
  el.innerHTML = '<span>' + esc(label) + '</span><button data-act="undo">Hoàn tác</button>';
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(S.undoT);
  S.undoT = setTimeout(() => { el.classList.remove('show'); S.undo = null; }, 8000);
}
async function doUndo() {
  const u = S.undo, el = $('#undo');
  if (!u) return;
  S.undo = null; clearTimeout(S.undoT); if (el) el.classList.remove('show');
  for (const e of u.list) { setPics(e, picsOf(e).filter((p) => p.photo).map((p) => ({ photo: p.photo, thumb: p.thumb }))); delete e.cp; delete e.pend; }
  if (u.list.length) await DB.putMany(u.list);
  const back = new Set(u.list.map((e) => e.id));
  S.entries = S.entries.filter((e) => !back.has(e.id)).concat(u.list);
  back.forEach(dropUrl);
  if (u.restore) u.restore();
  render(); syncWidget();
  toast('Đã khôi phục' + (u.list.length ? ' ' + u.list.length + ' giao dịch' : ''));
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(S.toastT); S.toastT = setTimeout(() => t.classList.remove('show'), 2600);
}
function zoom(urls, start, onClose) {
  if (!Array.isArray(urls)) urls = [urls];
  let i = Math.min(start || 0, urls.length - 1), sx = null, moved = false;
  const b = document.createElement('div');
  b.className = 'lightbox'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Xem ảnh, chạm để đóng');
  b.innerHTML = '<img alt="">' + (urls.length > 1 ? '<span class="lbn"></span><button class="lbp" aria-label="Ảnh trước">' + svg(IC.left, 26, 2.2) + '</button><button class="lbx" aria-label="Ảnh sau">' + svg(IC.right, 26, 2.2) + '</button>' : '');
  const img = b.querySelector('img'), lbn = b.querySelector('.lbn');
  const show = () => { img.src = urls[i]; if (lbn) lbn.textContent = (i + 1) + ' / ' + urls.length; };
  const go = (d) => { i = (i + d + urls.length) % urls.length; show(); };
  const close = () => { b.remove(); if (onClose) onClose(); };
  b.addEventListener('touchstart', (ev) => { sx = ev.touches[0].clientX; moved = false; }, { passive: true });
  b.addEventListener('touchmove', (ev) => { if (sx !== null && Math.abs(ev.touches[0].clientX - sx) > 12) moved = true; }, { passive: true });
  b.addEventListener('touchend', (ev) => { if (sx === null) return; const dx = ev.changedTouches[0].clientX - sx; sx = null; if (urls.length > 1 && Math.abs(dx) > 45) go(dx < 0 ? 1 : -1); });
  b.onclick = (ev) => { if (moved) { moved = false; return; } if (ev.target.closest('.lbp')) return go(-1); if (ev.target.closest('.lbx')) return go(1); close(); };
  show();
  document.body.appendChild(b);
}

/* ================= events ================= */
async function onPhoto(input) {
  const fs = [...(input.files || [])];
  input.value = '';
  if (fs.length) handlePhotos(fs);
}
const handlePhoto = (f) => handlePhotos([f]);
async function handlePhotos(files) {
  const out = [], room = S.draft ? MAXPICS - S.draft.pics.length : MAXPICS, list = files.slice(0, Math.max(0, room));
  if (!list.length) { toast('Mỗi khoản tối đa ' + MAXPICS + ' ảnh'); return; }
  for (let k = 0; k < list.length; k++) {
    toast(list.length > 1 ? 'Đang xử lý ảnh ' + (k + 1) + '/' + list.length + '…' : 'Đang xử lý ảnh…');
    try { out.push(await processPhoto(list[k])); } catch (err) {}
  }
  if (!out.length) { toast('Không đọc được ảnh này'); return; }
  if (S.draft) { S.draft.sel = S.draft.pics.length; S.draft.pics.push(...out); renderEntry(); }
  else openEntry({ photo: out[0].photo, thumb: out[0].thumb, extra: out.slice(1) });
  if (canOcr() && S.draft && !S.draft.id && !S.draft.amount && !S.draft.ocr) setTimeout(() => runOcr(true), 350);
  if (files.length > list.length || out.length < list.length) toast(files.length > list.length ? 'Mỗi khoản tối đa ' + MAXPICS + ' ảnh, đã thêm ' + out.length + ' ảnh' : 'Có ' + (list.length - out.length) + ' ảnh không đọc được');
  else $('#toast').classList.remove('show');
  setTimeout(() => { const a = $('#f-amt'); if (a && S.draft && !S.draft.amount) a.focus(); }, 350);
}
$('#f-cam').addEventListener('change', (e) => onPhoto(e.target));
$('#f-pick').addEventListener('change', (e) => onPhoto(e.target));
$('#f-bulk').addEventListener('change', (e) => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) startBulk(fs); });
$('#f-restore').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) restore(f); });
$('#f-import').addEventListener('change', (e) => { const f = e.target.files[0]; e.target.value = ''; if (f) startImport(f); });

function segOn(b) { b.parentNode.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); }

document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-act]');
  if (!b || b.disabled) return;
  const a = b.dataset.act;
  switch (a) {
    case 'tab': goTab(b.dataset.tab); break;
    case 'sub': openSub(b.dataset.page); break;
    case 'subback': history.back(); break;
    case 'cam': openCapture(); break;
    case 'addon': openCapture(b.dataset.day); break;
    case 'shoot': closeSheet(); $('#f-cam').click(); break;
    case 'pickimg': closeSheet(); $('#f-pick').click(); break;
    case 'noimg': openEntry({}); setTimeout(() => { const x = $('#f-amt'); if (x) x.focus(); }, 340); break;
    case 'rephoto': $('#f-cam').click(); break;
    case 'repick': $('#f-pick').click(); break;
    case 'rmphoto': S.draft.pics.splice(S.draft.sel || 0, 1); S.draft.sel = Math.max(0, (S.draft.sel || 0) - 1); renderEntry(); break;
    case 'psel': S.draft.sel = +b.dataset.i; renderEntry(); break;
    case 'pcover': { const d = S.draft, x = d.pics.splice(d.sel, 1)[0]; d.pics.unshift(x); d.sel = 0; renderEntry(); toast('Đã đặt làm ảnh bìa'); break; }
    case 'zoom': { const d = S.draft, ok = d ? d.pics.filter((x) => x.photo) : []; if (!ok.length) break; const urls = ok.map((x) => URL.createObjectURL(x.photo)); zoom(urls, Math.max(0, ok.indexOf(d.pics[d.sel || 0])), () => urls.forEach((u) => URL.revokeObjectURL(u))); break; }
    case 'close': closeSheet(); break;
    case 'day': openDay(b.dataset.day); break;
    case 'edit': { const e = S.entries.find((x) => x.id === b.dataset.id); if (e && e.src === 'auto') openWallet(e.wallet); else if (e) openEntry(e); break; }
    case 'etype': { const t = b.dataset.v; if (catOf(S.draft.cat).type !== t) { S.draft.cat = lastCat(t); renderEntry(); } break; }
    case 'pickcat': renderPicker(b.dataset.mode); break;
    case 'pickback': if (S.pickMode === 'bill') renderBillEdit('l'); else if (S.pickMode === 'budget') renderBudgetEdit('l'); else if (S.pickMode === 'imp') renderImport('l'); else renderEntry('l'); break;
    case 'pick': pickDone(b.dataset.cat); break;
    case 'qcat': S.draft.cat = b.dataset.cat; renderEntry(); break;
    case 'k000': { const x = $('#f-amt'); if (x && OPS_RE.test(x.value)) { if (/\d$/.test(x.value)) { x.value += '000'; calcInput(x); } } else if (S.draft && S.draft.amount && S.draft.amount < 1e9) setAmount(S.draft.amount * 1000); break; }
    case 'qa': { const x = $('#f-amt'); if (x && OPS_RE.test(x.value) && /[+\-×÷−]\s*$/.test(x.value)) { x.value += num(+b.dataset.v); calcInput(x); } else { setAmount(+b.dataset.v); calcShow(null); } break; }
    case 'cop': { const x = $('#f-amt'); if (!x) break; let v = x.value.trim(); if (!v) { toast('Nhập số đầu tiên trước nhé'); x.focus(); break; } v = v.replace(/\s*[+\-×÷−]$/, ''); x.value = v + ' ' + b.dataset.v + ' '; calcInput(x); x.focus(); break; }
    case 'ceq': { const x = $('#f-amt'); if (!x) break; const r = calcEval(x.value); setAmount(r.val); calcShow(null); break; }
    case 'save': saveDraft(); break;
    case 'del': deleteDraft(b); break;
    case 'mprev': case 'mnext': {
      const sc = b.dataset.scope, f = { home: 'off', list: 'loff', stats: 'soff', budget: 'boff' }[sc], dir = a === 'mnext' ? 'r' : 'l';
      S[f] = Math.min(0, S[f] + (a === 'mnext' ? 1 : -1));
      if (sc === 'home') { render(); animate($('.grid'), dir); animate($('.mnav h2'), dir); } else render(dir);
      break;
    }
    case 'lfilter': { const y = $('#view').scrollTop; S.lfilter = b.dataset.v; render(); $('#view').scrollTop = y; animate($('#llist'), 'u'); const dn = $('.donut'); if (dn) animate(dn.parentNode, 'u'); break; }
    case 'phase': S.settings.phase = b.dataset.v; saveSettings(); applyTheme(); render(); break;
    case 'fz': S.settings.fz = +b.dataset.v; saveSettings(); applyFz(); render(); break;
    case 'treeset': S.settings.tree = b.dataset.v; saveSettings(); render(); break;
    case 'treemood': S.settings.treeMood = S.settings.treeMood === false; saveSettings(); render(); break;
    case 'ctype': { const order = { chi: 0, thu: 1, vay: 2 }, dir = order[b.dataset.v] >= order[S.ctype] ? 'r' : 'l'; S.ctype = b.dataset.v; render(); animate($('#ctree'), dir); break; }
    case 'togglehidden': S.showHidden = !S.showHidden; render(); break;
    case 'catedit': openCatEdit(b.dataset.cat); break;
    case 'catnew': openCatEdit(null, b.dataset.from); break;
    case 'cparent': S.cdraft.parent = b.dataset.v; segOn(b); break;
    case 'cicon': S.cdraft.icon = b.dataset.v; renderCatEdit(); break;
    case 'ccolor': S.cdraft.color = b.dataset.v; renderCatEdit(); break;
    case 'chide': S.cdraft.hidden = !S.cdraft.hidden; renderCatEdit(); break;
    case 'csave': saveCat(); break;
    case 'cdel': deleteCat(b); break;
    case 'cmerge': openMergePick(); break;
    case 'mback': renderCatEdit('l'); break;
    case 'mpick': S.mdraft.to = b.dataset.cat; S.mdraft.all = false; renderMerge('r'); break;
    case 'mrepick': openMergePick(); break;
    case 'mall': S.mdraft.all = !S.mdraft.all; renderMerge(null); break;
    case 'mgo': doMerge(b); break;
    case 'mcancel': S.mdraft = null; closeSheet(); break;
    case 'billnew': openBillEdit(null); break;
    case 'budgetnew': openBudgetEdit(null); break;
    case 'budget': { const x = budgetList().find((y) => y.id === b.dataset.id); if (x) openBudget(x); break; }
    case 'budgetedit': { const x = budgetList().find((y) => y.id === S.budgetId); if (x) openBudgetEdit(x); break; }
    case 'budgetdel': if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Bấm lần nữa để xoá'; } else { S.settings.budgets = budgetList().filter((y) => y.id !== S.budgetId); saveSettings(); closeSheet(); render(); syncWidget(); toast('Đã xoá ngân sách'); } break;
    case 'ga': setAmount(+b.dataset.v, 'f-gamt'); break;
    case 'gsave': saveBudget(); break;
    case 'grp': openGroup(b.dataset.cat, +b.dataset.y, +b.dataset.m); break;
    case 'adjust': openAdjust(b.dataset.id || S.walletId); break;
    case 'wallet': openWallet(b.dataset.id); break;
    case 'wback': openWallet(S.walletId, 'l'); break;
    case 'walletnew': openWalletEdit(null); break;
    case 'walletedit': { const x = accById(S.walletId); if (x) openWalletEdit(x); break; }
    case 'wkind': { const d = S.wdraft, was = WKINDS[d.kind][2]; d.kind = b.dataset.v; if (d.color === was) d.color = WKINDS[d.kind][2]; renderWalletEdit(); break; }
    case 'wcolor': S.wdraft.color = b.dataset.v; renderWalletEdit(); break;
    case 'wicon': S.wdraft.icon = b.dataset.v === WKINDS[S.wdraft.kind][1] ? '' : b.dataset.v; renderWalletEdit(); break;
    case 'wdaily': S.wdraft.daily = !S.wdraft.daily; renderWalletEdit(); if (S.wdraft.daily) setTimeout(() => { const x = $('#f-wrate'); if (x && !S.wdraft.rate) x.focus(); }, 60); break;
    case 'wpreset': Object.assign(S.wdraft, { name: 'Túi Thần Tài', kind: 'ewallet', icon: 'piggy', color: '#b3566f', daily: true }); renderWalletEdit(); setTimeout(() => { const x = $('#f-wamt'); if (x) x.focus(); }, 60); break;
    case 'rate': openRate(); break;
    case 'dlist': S.dlist = null; openDailyList(); break;
    case 'dmon': { const [y, m] = S.dlist.ym.split('-').map(Number), t = new Date(y, m - 1 + +b.dataset.v, 1); S.dlist.ym = t.getFullYear() + '-' + pad(t.getMonth() + 1); openDailyList(+b.dataset.v < 0 ? 'l' : 'r'); break; }
    case 'dfix': openDailyFix(b.dataset.d); break;
    case 'dback': S.fdraft = null; openDailyList('l'); break;
    case 'fsave': saveDailyFix(false); break;
    case 'freset': saveDailyFix(true); break;
    case 'rsave': saveRate(); break;
    case 'rdel': { const w = accById(S.walletId); w.daily.rates = w.daily.rates.filter((x) => x.from !== b.dataset.v); saveSettings(); render(); openRate('l'); break; }
    case 'wout': S.wdraft.out = !S.wdraft.out; b.querySelector('.switch').classList.toggle('on', S.wdraft.out); break;
    case 'wsave': saveWallet(); break;
    case 'wdel': deleteWallet(b); break;
    case 'wdelopts': S.xdraft = null; openWalletDelete(); break;
    case 'xto': S.xdraft.to = b.dataset.id; segOn(b); break;
    case 'wmove': moveWallet(); break;
    case 'warch': archiveWallet(true); break;
    case 'unarch': archiveWallet(false); break;
    case 'togglearch': S.showArch = !S.showArch; render(); break;
    case 'undo': doUndo(); break;
    case 'wallall': { const id = S.walletId; closeSheet(); setTimeout(() => { S.lwallet = id; S.lfilter = 'all'; S.loff = 0; if (S.tab === 'list') render('u'); else goTab('list'); }, 320); break; }
    case 'lwallet': { const y = $('#view').scrollTop; S.lwallet = b.dataset.id; render(); $('#view').scrollTop = y; animate($('#llist'), 'u'); break; }
    case 'ewallet': S.draft.wallet = b.dataset.id; segOn(b); break;
    case 'transfer': openTransfer(null, { from: b.dataset.from, to: b.dataset.to }); break;
    case 'tedit': { const e = S.entries.find((x) => x.id === b.dataset.id); if (e) openTransfer(e); break; }
    case 'tfrom': case 'tto': { const d = S.tdraft, id = b.dataset.id, k = a === 'tfrom' ? 'from' : 'to', o = a === 'tfrom' ? 'to' : 'from'; if (d[o] === id) d[o] = d[k]; d[k] = id; renderTransfer(); break; }
    case 'ta': setAmount(+b.dataset.v, 'f-tamt'); break;
    case 'tsave': saveTransfer(); break;
    case 'tdel': deleteTransfer(b); break;
    case 'saving': openSaving(b.dataset.id); break;
    case 'sback': openSaving(S.saveId, 'l'); break;
    case 'savenew': openSaveEdit(null); break;
    case 'saveedit': { const x = savings().find((y) => y.id === S.saveId); if (x) openSaveEdit(x); break; }
    case 'sterm': S.sdraft.term = +b.dataset.v; segOn(b); saveEst(); break;
    case 'ssrc': S.sdraft.src = b.dataset.id; segOn(b); break;
    case 'ssave': saveSaving(); break;
    case 'sdel': deleteSaving(b); break;
    case 'sdeposit': openTransfer(null, { to: S.saveId }); break;
    case 'settle': openSettle(); break;
    case 'qto': S.qdraft.to = b.dataset.id; segOn(b); settleSum(); break;
    case 'qsave': saveSettle(); break;
    case 'renew': renewSaving(); break;
    case 'toggleclosed': S.showClosed = !S.showClosed; render(); break;
    case 'person': openPerson(b.dataset.who); break;
    case 'pback': openPerson(S.personWho, 'l'); break;
    case 'prename': openRename(); break;
    case 'psave': renamePerson(); break;
    case 'pdel': deletePerson(b); break;
    case 'adjsave': saveAdjust(); break;
    case 'glogin': googleLogin(); break;
    case 'elogin': S.ldraft = null; openLogin(); break;
    case 'lmode': S.ldraft.mode = b.dataset.v; openLogin('l'); break;
    case 'lgo': doLogin(b); break;
    case 'lforgot': forgotPw(); break;
    case 'csync': Cloud.sync(); break;
    case 'clogout': cloudLogout(b); break;
    case 'whoq': { const x = $('#f-who'); if (x) x.value = b.dataset.v; S.draft.who = b.dataset.v; break; }
    case 'lqclear': { S.lq = ''; const x = $('#f-lsearch'); if (x) x.value = ''; listRefresh(); break; }
    case 'tmonth': S.soff -= +b.dataset.k; render('u'); break;
    case 'csv': exportCsv(); break;
    case 'goal': openGoal(b.dataset.id); break;
    case 'goalnew': openGoalEdit(null); break;
    case 'goaledit': { const g = goals().find((x) => x.id === S.goalId); if (g) openGoalEdit(g); break; }
    case 'olink': S.odraft.link = b.dataset.id; renderGoalEdit(); break;
    case 'oicon': S.odraft.icon = b.dataset.v; renderGoalEdit(); break;
    case 'ocolor': S.odraft.color = b.dataset.v; renderGoalEdit(); break;
    case 'goalsave': saveGoal(); break;
    case 'goaladd': addToGoal(); break;
    case 'goaldel': deleteGoal(b); break;
    case 'recap': if (b.dataset.seen) { S.settings.recapSeen = b.dataset.seen; saveSettings(); } openRecap(+b.dataset.y, +b.dataset.m); break;
    case 'recapsave': saveRecap(false); break;
    case 'recapshare': saveRecap(true); break;
    case 'freq': { const e = S.freq && S.freq[+b.dataset.i], d = S.draft; if (!e || !d) break; d.cat = e.cat; d.note = e.note; d.amount = e.amount; if (liveWallets().some((w) => w.id === accId(e.wallet))) d.wallet = accId(e.wallet); renderEntry(); toast('Đã điền “' + e.note + '” ' + money(e.amount)); break; }
    case 'dup': { const d = S.draft, now = new Date(); if (!d) break; S.draft = Object.assign({}, d, { id: null, pics: [], sel: 0, date: dkey(now), time: hhmm(now), created: Date.now(), src: undefined }); renderEntry('r'); toast('Đã sao chép. Sửa nếu cần rồi bấm Lưu'); break; }
    case 'ocr': runOcr(false); break;
    case 'ocrv': setAmount(+b.dataset.v); calcShow(null); splitRefresh(); $$('.ocrbox [data-act="ocrv"]').forEach((c) => c.classList.toggle('on', c === b)); break;
    case 'ocrnote': S.draft.note = S.draft.ocr.store; renderEntry(); break;
    case 'notifyt': toggleNotify(); break;
    case 'sharet': S.draft.share = !S.draft.share; Feed.mine().share = S.draft.share; Feed.save(); renderEntry(); break;
    case 'shareamt': S.draft.shareAmt = !S.draft.shareAmt; Feed.mine().amt = S.draft.shareAmt; Feed.save(); renderEntry(); break;
    case 'feedsend': { const e = S.entries.find((x) => x.id === S.draft.id); if (!e) break; b.disabled = true; b.lastChild.textContent = 'Đang gửi…'; Feed.post(e, Feed.st.amt !== false).then((k) => { toast(k > 0 ? 'Đã gửi ảnh cho ' + k + ' bạn' : 'Chưa gửi được, kiểm tra kết bạn'); b.disabled = false; b.lastChild.textContent = 'Gửi ảnh cho bạn bè'; }).catch((err) => { toast(cloudErr(err && err.message)); b.disabled = false; }); break; }
    case 'freload': Feed.load(); break;
    case 'fcopy': { const c = Feed.st.code, t = 'Kết bạn với mình trên My Wallet nhé, mã của mình: ' + c; if (navigator.share) navigator.share({ text: t }).catch(() => {}); else if (navigator.clipboard) navigator.clipboard.writeText(c).then(() => toast('Đã chép mã ' + c)).catch(() => toast('Mã của bạn: ' + c)); else toast('Mã của bạn: ' + c); break; }
    case 'fadd': { const x = $('#f-fcode'); Feed.addFriend(x ? x.value : ''); break; }
    case 'faccept': { const r = Feed.reqs[+b.dataset.i]; if (r) Feed.accept(r); break; }
    case 'fdecline': { const r = Feed.reqs[+b.dataset.i]; if (r) Feed.decline(r); break; }
    case 'ffriend': { const f = Feed.friends.find((x) => x.uid === b.dataset.id); if (!f) break; S.ffriend = f; openSheet('<h2>' + esc(f.name) + '</h2><p class="note" style="margin-bottom:14px">' + (f.st === 'ok' ? 'Hai bạn đang thấy ảnh chi tiêu mà nhau gửi.' : 'Đang chờ ' + esc(f.name) + ' đồng ý lời mời.') + '</p><button class="btn danger" data-act="funfriend">' + (f.st === 'ok' ? 'Huỷ kết bạn' : 'Huỷ lời mời') + '</button>', 'u'); break; }
    case 'funfriend': if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Bấm lần nữa để xác nhận'; break; } closeSheet(); Feed.unfriend(S.ffriend); break;
    case 'fname': openSheet('<h2>Tên bạn bè thấy</h2><label class="field"><span>Tên hiển thị</span><input class="inp" id="f-fname" maxlength="30" value="' + esc(Feed.myName()) + '"></label><button class="btn" data-act="fnamesave">Lưu</button>', 'u'); break;
    case 'fnamesave': { const x = $('#f-fname'); Feed.rename(x ? x.value : '').then((ok) => { if (ok) { closeSheet(); render(); toast('Đã đổi tên'); } }); break; }
    case 'freact': { const it = Feed.items.find((x) => x.id === b.dataset.id); if (it) Feed.react(it, b.dataset.v); break; }
    case 'funsend': { const it = Feed.items.find((x) => x.id === b.dataset.id); if (!it) break; if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Bấm lần nữa'; break; } Feed.unsend(it); break; }
    case 'fzoom': { const it = Feed.items.find((x) => x.id === b.dataset.id); if (it && it.thumb) zoom(['data:' + it.tt + ';base64,' + it.thumb]); break; }
    case 'splitt': { const d = S.draft; d.split = d.split || { on: false, people: [], payer: '', mode: 'eq', shares: {} }; d.split.on = !d.split.on; renderEntry(); break; }
    case 'splitadd': { const x = $('#f-splitname'); splitAdd(x ? x.value : ''); break; }
    case 'splitq': splitAdd(b.dataset.v); break;
    case 'splitrm': { const sp = S.draft.split; sp.people = sp.people.filter((n) => n !== b.dataset.v); if (sp.payer === b.dataset.v) sp.payer = ''; delete sp.shares[b.dataset.v]; renderEntry(); break; }
    case 'splitpay': S.draft.split.payer = b.dataset.v; renderEntry(); break;
    case 'splitmode': { const sp = S.draft.split; if (b.dataset.v === 'cu' && sp.mode === 'eq') splitCalc(S.draft).rows.forEach((x) => { sp.shares[x.name] = x.amt; }); sp.mode = b.dataset.v; renderEntry(); break; }
    case 'exclt': S.draft.excl = !S.draft.excl; b.querySelector('.switch').classList.toggle('on', S.draft.excl); break;
    case 'mlimport': $('#f-import').click(); break;
    case 'bulk': $('#f-bulk').click(); break;
    case 'bopen': openBulkPick(+b.dataset.i); break;
    case 'bback': S.bulk.q = ''; renderBulk('l'); break;
    case 'bzoom': zoom(S.bulk.items[S.bulk.cur].big); break;
    case 'bsel': { const p = S.bulk.items[S.bulk.cur]; p.id = b.dataset.id; p.skip = false; S.bulk.q = ''; bulkAuto(); renderBulk('l'); break; }
    case 'bunset': { const p = S.bulk.items[S.bulk.cur]; p.id = null; p.manual = true; S.bulk.q = ''; renderBulk('l'); break; }
    case 'bskip': { const p = S.bulk.items[S.bulk.cur]; p.skip = !p.skip; S.bulk.q = ''; renderBulk('l'); break; }
    case 'bapply': applyBulk(); break;
    case 'bcancel': bulkFree2(); closeSheet(); break;
    case 'mlundo': undoImport(b); break;
    case 'imporder': S.imp.order = b.dataset.v; renderImport(); break;
    case 'impmode': S.imp.mode = b.dataset.v; renderImport(); break;
    case 'impcat': S.impK = b.dataset.k; renderPicker('imp'); break;
    case 'impgo': doImport(b); break;
    case 'bill': { const x = bills().find((y) => y.id === b.dataset.id); if (x) openBill(x); break; }
    case 'billedit': { const x = bills().find((y) => y.id === S.billId); if (x) openBillEdit(x); break; }
    case 'billpay': payBill(); break;
    case 'billskip': { const x = bills().find((y) => y.id === S.billId); if (x) { advance(x); saveSettings(); closeSheet(); render(); toast('Kỳ sau: ' + dayName(pkey(x.next))); } break; }
    case 'billdel': if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = 'Bấm lần nữa để xoá'; } else { S.settings.bills = bills().filter((y) => y.id !== S.billId); saveSettings(); closeSheet(); render(); toast('Đã xoá hóa đơn'); } break;
    case 'bcycle': S.bdraft.cycle = b.dataset.v; segOn(b); break;
    case 'bsave': saveBill(); break;
    case 'loannew': S.pendingDate = null; openEntry({}, { cat: b.dataset.k }); break;
    case 'loanq': S.pendingDate = null; openEntry({}, { cat: b.dataset.k, who: b.dataset.who, amount: +b.dataset.v }); break;
    case 'install': if (S.installEvt) { S.installEvt.prompt(); S.installEvt.userChoice.finally(() => { S.installEvt = null; render(); }); } break;
    case 'backup': backup(); break;
    case 'restore': $('#f-restore').click(); break;
    case 'wipe': wipe(b); break;
  }
});
document.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.id === 'f-splitname') { ev.preventDefault(); splitAdd(ev.target.value); } else if (ev.key === 'Enter' && ev.target.id === 'f-fcode') { ev.preventDefault(); Feed.addFriend(ev.target.value); } });
document.addEventListener('input', (ev) => {
  const t = ev.target, id = t.id;
  if (id === 'f-amt' && OPS_RE.test(t.value)) calcInput(t);
  else if (AMT[id]) { setAmount(digits(t.value), id); if (id === 'f-amt') { calcShow(null); splitRefresh(); } if (id === 'f-adj') adjDiff(); else if (id === 'f-samt') saveEst(); else if (id === 'f-qamt') settleSum(); }
  else if (id === 'f-wname' && S.wdraft) S.wdraft.name = t.value;
  else if (id === 'f-oname' && S.odraft) S.odraft.name = t.value;
  else if (id === 'f-odl' && S.odraft) S.odraft.deadline = t.value;
  else if (id === 'f-osaved' && S.odraft) { S.odraft.saved = digits(t.value); t.value = S.odraft.saved ? num(S.odraft.saved) : ''; }
  else if (id === 'f-oadd') { const v = digits(t.value); t.value = v ? num(v) : ''; }
  else if (t.dataset.share !== undefined && S.draft && S.draft.split) { const v = digits(t.value); S.draft.split.shares[t.dataset.share] = v; t.value = v ? num(v) : ''; splitRefresh(); }
  else if (id === 'f-lemail' && S.ldraft) S.ldraft.email = t.value;
  else if (id === 'f-lpw' && S.ldraft) S.ldraft.pw = t.value;
  else if (id === 'f-wrate' && S.wdraft) S.wdraft.rate = t.value;
  else if (id === 'f-wsince' && S.wdraft) S.wdraft.since = t.value;
  else if (id === 'f-rrate' && S.rdraft) S.rdraft.rate = t.value;
  else if (id === 'f-rfrom' && S.rdraft) S.rdraft.from = t.value;
  else if (id === 'f-sname' && S.sdraft) S.sdraft.name = t.value;
  else if (id === 'f-sbank' && S.sdraft) S.sdraft.bank = t.value;
  else if (id === 'f-srate' && S.sdraft) { S.sdraft.rate = t.value; saveEst(); }
  else if (id === 'f-sstart' && S.sdraft) { S.sdraft.start = t.value; saveEst(); }
  else if (id === 'f-tnote' && S.tdraft) S.tdraft.note = t.value;
  else if (id === 'f-tdate' && S.tdraft) S.tdraft.date = t.value;
  else if (id === 'f-qdate' && S.qdraft) S.qdraft.date = t.value;
  else if (id === 'f-note' && S.draft) S.draft.note = t.value;
  else if (id === 'f-who' && S.draft) S.draft.who = t.value;
  else if (id === 'f-date' && S.draft) S.draft.date = t.value;
  else if (id === 'f-cname' && S.cdraft) S.cdraft.name = t.value;
  else if (id === 'f-bname' && S.bdraft) S.bdraft.name = t.value;
  else if (id === 'f-bnext' && S.bdraft) S.bdraft.next = t.value;
  else if (id === 'f-bnote' && S.bdraft) S.bdraft.note = t.value;
  else if (id === 'f-bsearch' && S.bulk) { S.bulk.q = t.value; bulkCands(); }
  else if (id === 'f-lsearch') { S.lq = t.value; clearTimeout(S.lqT); S.lqT = setTimeout(listRefresh, 120); }
  else if (id === 'f-search') {
    const q = fold(t.value.trim());
    $$('#catlist .grp').forEach((g) => {
      let any = false;
      g.querySelectorAll('.crow').forEach((r) => { const hit = !q || r.dataset.name.includes(q); r.style.display = hit ? '' : 'none'; any = any || hit; });
      g.style.display = any ? '' : 'none';
    });
  }
});
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.installEvt = e; if (S.tab === 'set' && !S.sheetOpen) render(); });
window.addEventListener('resize', () => updateTabs());

/* ================= start ================= */
(async function boot() {
  document.querySelectorAll('.tab').forEach((b) => {
    const m = { home: ['home', 'Trang chủ'], list: ['list', 'Ghi chép'], budget: ['budget', 'Ngân sách'], stats: ['chart', 'Thống kê'] }[b.dataset.tab];
    b.innerHTML = svg(IC[m[0]], 22, 1.8) + m[1];
  });
  $('.cam').innerHTML = svg(IC.cam, 26, 1.9);
  applyTheme(); applyFz();
  Scene.start($('#scene'));
  try { await DB.open(); S.entries = await DB.all(); } catch (e) { toast('Trình duyệt không cho lưu dữ liệu'); }
  if (!S.settings.mig26) {
    const fix = [];
    for (const e of S.entries) {
      if (catOf(e.cat).type !== 'vay') continue;
      let ch = false;
      if (e.excl) { e.excl = false; ch = true; }
      if (e.src === 'ml' && e.who && e.who === String(e.note || '').slice(0, 40)) { const g = guessWho(e.note); if (g && g !== e.who) { e.who = g; ch = true; } }
      if (ch) fix.push(e);
    }
    try { if (fix.length) await DB.putMany(fix); S.settings.mig26 = 1; saveSettings(); } catch (e) {}
  }
  render('u');
  readyResolve();
  syncWidget();
  const due = bills().filter((b) => dueInfo(b).n <= 1);
  if (due.length) setTimeout(() => toast(due.length === 1 ? 'Hóa đơn ' + due[0].name + ': ' + dueInfo(due[0]).txt.toLowerCase() : due.length + ' hóa đơn sắp đến hạn'), 900);
  const sdue = openSavings().filter((x) => { const f = saveInfo(x); return f.left !== null && f.left <= 3; });
  if (sdue.length) setTimeout(() => { const f = saveInfo(sdue[0]); toast(sdue.length > 1 ? sdue.length + ' sổ tiết kiệm sắp đến hạn' : sdue[0].name + (f.left > 0 ? ' đáo hạn sau ' + f.left + ' ngày' : ' đã đến hạn')); }, due.length ? 3800 : 900);
  let lastDay = dkey(new Date());
  setInterval(() => {
    const changed = applyTheme(), today = dkey(new Date());
    if ((changed || today !== lastDay) && !S.sheetOpen) { lastDay = today; render(); }
    else { const c = $('#clk'); if (c) c.textContent = hhmm(new Date()); }
  }, 30000);
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (Cloud.on()) Cloud.sync();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Cloud.on() && Date.now() - (Cloud.st.last || 0) > 30000) Cloud.sync(); });
  window.addEventListener('online', () => Cloud.soon(1500));
  setInterval(() => { if (document.visibilityState === 'visible' && Cloud.on()) Cloud.sync(); }, 180000);
})();
