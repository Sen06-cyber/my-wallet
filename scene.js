'use strict';
/* ---------- theme & scene palettes ---------- */
const PH = {
  sang: { sky: ['#9cc3e6', '#f4c9d3', '#ffe2c4'], sun: [44, 204, 22], core: '#fff6dc', glow: '255,214,170', cl: [255, 246, 250], cs: [214, 186, 212], st: [255, 222, 215], ca: 0.92, far: '#b8b7d8', snow: 'rgba(255,255,255,0.85)', near: '#9098c3', water: ['#f2cfd6', '#a8bedc', '#7e95c2'], isle: '#6d7f63', trunk: '#4b3036', bark: '#7a5560', bl: ['#d9809c', '#f4a7bd', '#ffd3df', '#fff1f5'], cen: '#c94a6f', stars: 0 },
  trua: { sky: ['#4f9de6', '#8fc6f2', '#e0f1fb'], sun: [150, 32, 20], core: '#ffffff', glow: '255,250,225', cl: [255, 255, 255], cs: [192, 208, 230], st: [255, 255, 255], ca: 0.96, far: '#a0b5d3', snow: 'rgba(255,255,255,0.95)', near: '#7e99bc', water: ['#aad6f2', '#609dd0', '#3c70a6'], isle: '#5f7d58', trunk: '#4a2f2e', bark: '#7a5552', bl: ['#e08aa6', '#f9b2c6', '#ffdbe6', '#fff6f9'], cen: '#d0567a', stars: 0 },
  chieu: { sky: ['#6a6aad', '#e68da3', '#ffc088'], sun: [165, 214, 26], core: '#ffdca6', glow: '255,170,120', cl: [255, 224, 204], cs: [178, 118, 152], st: [255, 204, 168], ca: 0.9, far: '#8d70a0', snow: 'rgba(255,226,216,0.8)', near: '#6b5488', water: ['#f4ae95', '#b47a9c', '#5e5491'], isle: '#4d3f55', trunk: '#3a2230', bark: '#5e3a4c', bl: ['#c45f86', '#ee8ea9', '#ffc4d2', '#ffe8ee'], cen: '#b8466b', stars: 0.2 },
  toi: { sky: ['#0a1030', '#1b2658', '#3a3b72'], sun: [262, 44, 16], core: '#f6f2e0', glow: '190,200,255', cl: [138, 148, 200], cs: [48, 56, 108], st: [118, 128, 186], ca: 0.55, far: '#262d5e', snow: 'rgba(200,210,240,0.45)', near: '#171d44', water: ['#2b3468', '#141a40', '#080c24'], isle: '#12162e', trunk: '#22152a', bark: '#3a2840', bl: ['#6e3f66', '#a5648c', '#d496b3', '#f1c8da'], cen: '#5e2f52', stars: 1 }
};
const LIGHT = { head: '#2a2140', headSub: '#4a3f5e', shadow: '0 1px 14px rgba(255,255,255,0.7)', chip: 'rgba(255,255,255,0.55)', card: 'rgba(255,249,251,0.68)', line: 'rgba(255,255,255,0.7)', ink: '#2a2238', sub: '#5f5573', acc: '#c2185b', accSoft: 'rgba(194,24,91,0.12)', track: 'rgba(42,34,56,0.12)', onAcc: '#ffffff', ring: 'rgba(255,255,255,0.85)', sheet: 'rgba(255,250,252,0.97)', line2: 'rgba(42,34,56,0.12)', inputBg: 'rgba(255,255,255,0.85)', danger: '#c62828', lowBg: '#e1ecdc', lowInk: '#2f4a2c', lowStrong: '#7fa77a', midBg: '#f7e6c6', midInk: '#5b4214', midStrong: '#e0a845', highBg: '#f9d3dd', highInk: '#7a1f3d', highStrong: '#e2557f', chipLv: 'rgba(255,255,255,0.75)', empty: 'rgba(255,255,255,0.42)', emptyLine: 'rgba(255,255,255,0.6)', inc: '#23774a' };
const TH = {
  sang: LIGHT,
  trua: Object.assign({}, LIGHT, { head: '#0f2236', headSub: '#2c4560', card: 'rgba(250,252,255,0.68)', ink: '#14263a', sub: '#4b5d72' }),
  chieu: Object.assign({}, LIGHT, { head: '#ffffff', headSub: 'rgba(255,255,255,0.92)', shadow: '0 1px 12px rgba(70,20,50,0.5)', chip: 'rgba(255,255,255,0.22)', card: 'rgba(255,246,242,0.66)', ink: '#33202e', sub: '#6a5260', acc: '#b8174f' }),
  toi: { head: '#ffffff', headSub: '#d7d3ea', shadow: '0 1px 12px rgba(0,0,0,0.5)', chip: 'rgba(255,255,255,0.14)', card: 'rgba(20,24,56,0.58)', line: 'rgba(255,255,255,0.14)', ink: '#f5f0fb', sub: '#c2bdd9', acc: '#ff8fb3', accSoft: 'rgba(255,143,179,0.16)', track: 'rgba(255,255,255,0.14)', onAcc: '#2a1030', ring: 'rgba(30,34,70,0.9)', sheet: 'rgba(24,28,62,0.97)', line2: 'rgba(255,255,255,0.14)', inputBg: 'rgba(255,255,255,0.07)', danger: '#ff8a80', lowBg: 'rgba(140,200,150,0.24)', lowInk: '#e6f5e6', lowStrong: '#8fcf96', midBg: 'rgba(240,200,120,0.24)', midInk: '#fbecd0', midStrong: '#f0c060', highBg: 'rgba(255,140,180,0.26)', highInk: '#ffe3ec', highStrong: '#ff8fb3', chipLv: 'rgba(255,255,255,0.16)', empty: 'rgba(255,255,255,0.05)', emptyLine: 'rgba(255,255,255,0.1)', inc: '#86e0a8' }
};
/* seasons: blossom/leaf colours and what falls from the tree */
const SEASONS = {
  xuan: null,
  ha: { bl: ['#3d7a3b', '#5c9c4c', '#86c26a', '#b9e08f'], cen: '#e9c95a', fall: 0.35 },
  thu: { bl: ['#a8432a', '#d9672e', '#f0983b', '#f7c766'], cen: '#7d351c', fall: 1.3 },
  dong: { bl: ['#bfcbdf', '#dde6f3', '#f1f5fc', '#ffffff'], cen: '#9fb0cb', fall: 1.5, snow: 1 }
};
const SEASON_NAME = { xuan: 'Mùa xuân', ha: 'Mùa hạ', thu: 'Mùa thu', dong: 'Mùa đông' };
function seasonNow() { const m = new Date().getMonth() + 1; return m >= 2 && m <= 4 ? 'xuan' : m >= 5 && m <= 7 ? 'ha' : m >= 8 && m <= 10 ? 'thu' : 'dong'; }
function mixHex(a, b, t) {
  const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const PHASES = [['auto', 'Tự động'], ['sang', 'Sáng'], ['trua', 'Trưa'], ['chieu', 'Chiều'], ['toi', 'Tối']];
function phaseKey() {
  const p = S.settings.phase;
  if (PH[p]) return p;
  const h = new Date().getHours();
  return h < 5 || h >= 18 ? 'toi' : h < 10 ? 'sang' : h < 15 ? 'trua' : 'chieu';
}
function applyTheme() {
  const k = phaseKey();
  if (k === S.k) return false;
  S.k = k;
  const t = TH[k], st = document.body.style;
  for (const n in t) st.setProperty('--' + n, t[n]);
  st.setProperty('--fallback', PH[k].sky[1]);
  $('meta[name=theme-color]').setAttribute('content', PH[k].sky[0]);
  if (AND) { try { AND.setBars(PH[k].sky[0], PH[k].water[2]); } catch (e) {} }
  return true;
}

/* ---------- animated scene ---------- */
const Scene = {
  start(cv) {
    this.cv = cv;
    let s = 11;
    const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    this.rnd = r;
    this.stars = Array.from({ length: 70 }, () => ({ x: r() * 390, y: r() * 230, z: 0.8 + r() * 1.4, v: 0.5 + r(), p: r() * 6 }));
    this.clouds = [{ w: 220, h: 96, y: 40, x0: 390, v: 0.0045, k: 3 }, { w: 150, h: 68, y: 116, x0: 180, v: 0.0032, k: 9 }, { w: 120, h: 54, y: 168, x0: 380, v: 0.0024, k: 17 }, { w: 270, h: 26, y: 98, x0: 330, v: 0.0018, k: 23, st: 1 }, { w: 230, h: 22, y: 210, x0: 370, v: 0.0013, k: 31, st: 1 }];
    this.rip = Array.from({ length: 40 }, () => ({ x: r() * 390, y: 268 + r() * 576, w: 12 + r() * 40, p: r() * 6 }));
    this.buildTree();
    this.petals = Array.from({ length: 36 }, () => this.spawn({}, true));
    this.bloom = 1; this.fall = 1; this.season = 'sakura';
    this.lastDraw = 0;
    const loop = (t) => { this.frame(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  },
  buildTree() {
    const r = this.rnd;
    const segs = [
      { x: 326, y: 288, cx: 332, cy: 262, x1: 322, y1: 236, w0: 17, w1: 12, g: 0 },
      { x: 322, y: 238, cx: 300, cy: 222, x1: 274, y1: 182, w0: 11, w1: 4, g: 0 },
      { x: 322, y: 238, cx: 352, cy: 222, x1: 372, y1: 172, w0: 10, w1: 4, g: 0 },
      { x: 322, y: 238, cx: 328, cy: 198, x1: 318, y1: 156, w0: 9, w1: 3, g: 0 },
      { x: 296, y: 216, cx: 268, cy: 214, x1: 244, y1: 204, w0: 5, w1: 2, g: 0 },
      { x: 352, y: 214, cx: 378, cy: 208, x1: 392, y1: 198, w0: 5, w1: 2, g: 0 },
      { x: 328, y: 287, cx: 312, cy: 286, x1: 302, y1: 291, w0: 7, w1: 2, g: 0 },
      { x: 324, y: 287, cx: 340, cy: 286, x1: 350, y1: 291, w0: 7, w1: 2, g: 0 }
    ];
    const lobes = [[328,150,60],[266,166,42],[244,196,28],[290,112,46],[348,104,48],[384,140,46],[380,186,34],[306,196,34],[350,188,34],[222,206,18]].sort((a, b) => a[1] - b[1]);
    const groups = [{ px: 326, py: 288, ph: 0, amp: 0 }], fl = [], mass = [];
    lobes.forEach((L) => {
      const cx = L[0], cy = L[1], R = L[2], gi = groups.length;
      groups.push({ px: 322, py: 236, ph: r() * 6, amp: 0.6 + (236 - cy) / 200 });
      mass.push({ x: cx, y: cy, r: R * 0.8, g: gi });
      const add = (ox, oy, rad, n) => {
        for (let i = 0; i < n; i++) {
          const a = r() * 6.283, dd = rad * Math.pow(r(), 0.4);
          const fx = ox + Math.cos(a) * dd, fy = oy + Math.sin(a) * dd * 0.9;
          const sh = 0.65 * (fy - cy) / R + 0.3 * (fx - cx) / R + (r() - 0.5) * 0.45;
          const c = sh > 0.42 ? 0 : sh > 0.05 ? 1 : sh > -0.45 ? 2 : 3;
          fl.push({ x: fx, y: fy, g: gi, c, r: 2.6 + r() * 1.6, rot: r() * 6.283, sq: 0.55 + r() * 0.45, a: c === 0 ? 0.9 : 0.97 });
        }
      };
      add(cx, cy, R, Math.round(R * R * 0.16));
      const m = 4 + Math.floor(r() * 3);
      for (let j = 0; j < m; j++) {
        const a = r() * 6.283, rad = 7 + r() * 6;
        add(cx + Math.cos(a) * R * 0.92, cy + Math.sin(a) * R * 0.85, rad, Math.round(rad * rad * 0.35));
      }
    });
    fl.sort((u, v) => u.c - v.c);
    fl.forEach((f, i) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; f.h = v - Math.floor(v); });
    groups.forEach((G) => { G.x0 = 1e9; G.y0 = 1e9; G.x1 = -1e9; G.y1 = -1e9; });
    const ext = (G, x, y, m) => { G.x0 = Math.min(G.x0, x - m); G.y0 = Math.min(G.y0, y - m); G.x1 = Math.max(G.x1, x + m); G.y1 = Math.max(G.y1, y + m); };
    segs.forEach((q) => { const G = groups[q.g]; ext(G, q.x, q.y, q.w0); ext(G, q.cx, q.cy, q.w0); ext(G, q.x1, q.y1, q.w0); });
    fl.forEach((f) => ext(groups[f.g], f.x, f.y, f.r + 2));
    groups.forEach((G) => { G.x0 = Math.floor(G.x0); G.y0 = Math.floor(G.y0); G.x1 = Math.ceil(G.x1); G.y1 = Math.ceil(G.y1); });
    this.segs = segs; this.flowers = fl; this.groups = groups; this.mass = mass;
  },
  flower(x, f, p) {
    const r = f.r;
    x.save(); x.translate(f.x, f.y); x.rotate(f.rot); x.scale(1, f.sq); x.fillStyle = p.bl[f.c];
    x.beginPath();
    for (let k = 0; k < 5; k++) {
      x.moveTo(0, 0);
      x.quadraticCurveTo(-r * 0.8, -r * 0.3, -r * 0.42, -r);
      x.lineTo(0, -r * 0.8);
      x.lineTo(r * 0.42, -r);
      x.quadraticCurveTo(r * 0.8, -r * 0.3, 0, 0);
      x.rotate(1.2566);
    }
    x.fill();
    if (f.c > 0) { x.fillStyle = p.cen; x.beginPath(); x.arc(0, 0, r * 0.24, 0, 7); x.fill(); }
    x.restore();
  },
  limb(x, x0, y0, cx, cy, x1, y1, w0, w1) {
    let px = x0, py = y0;
    for (let i = 1; i <= 10; i++) {
      const s = i / 10, u = 1 - s;
      const nx = u * u * x0 + 2 * u * s * cx + s * s * x1, ny = u * u * y0 + 2 * u * s * cy + s * s * y1;
      x.lineWidth = w0 + (w1 - w0) * s; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke();
      px = nx; py = ny;
    }
  },
  cloud(p, c, sc) {
    let s = c.k * 7919;
    const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const w = c.w, h = c.h, cv = document.createElement('canvas');
    cv.width = Math.ceil(w * sc); cv.height = Math.ceil(h * sc);
    const x = cv.getContext('2d'); x.scale(sc, sc);
    const rgba = (q, a) => 'rgba(' + q[0] + ',' + q[1] + ',' + q[2] + ',' + a + ')';
    if (c.st) {
      for (let i = 0; i < 12; i++) {
        const rx = 30 + r() * 60, px = rx + r() * (w - 2 * rx), py = h / 2 + (r() - 0.5) * h * 0.4;
        x.save(); x.translate(px, py); x.scale(1, (2 + r() * 3) / rx);
        const g = x.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, rgba(p.st, 0.45)); g.addColorStop(1, rgba(p.st, 0));
        x.fillStyle = g; x.beginPath(); x.arc(0, 0, rx, 0, 7); x.fill(); x.restore();
      }
      return cv;
    }
    const base = h * 0.8, pts = [];
    for (let i = 0; i < 50; i++) {
      const u = (r() * 2 - 1) * 0.92, px = w / 2 + u * w * 0.36;
      const top = base - (1 - u * u) * h * 0.5 * (0.55 + r() * 0.45) - h * 0.1;
      pts.push({ px, py: top + r() * (base - top) * 0.85, rad: (14 + r() * 16) * (1 - Math.abs(u) * 0.35) * (w / 200) });
    }
    pts.sort((a, b) => b.py - a.py);
    x.filter = 'blur(' + (2.4 * w / 200) + 'px)';
    for (const q of pts) {
      const k = Math.max(0, Math.min(1, (q.py - h * 0.2) / (h * 0.6)));
      const col = [0, 1, 2].map((i) => Math.round(p.cl[i] + (p.cs[i] - p.cl[i]) * k));
      const hi = [0, 1, 2].map((i) => Math.round(col[i] + (p.cl[i] - col[i]) * 0.6));
      const g = x.createRadialGradient(q.px - q.rad * 0.15, q.py - q.rad * 0.2, 0, q.px, q.py, q.rad);
      g.addColorStop(0, rgba(hi, 0.9)); g.addColorStop(0.6, rgba(col, 0.75)); g.addColorStop(1, rgba(col, 0));
      x.fillStyle = g; x.beginPath(); x.arc(q.px, q.py, q.rad, 0, 7); x.fill();
    }
    x.filter = 'none';
    x.globalCompositeOperation = 'destination-out';
    const g2 = x.createLinearGradient(0, base - 5, 0, base + 9);
    g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)');
    x.fillStyle = g2; x.fillRect(0, base - 5, w, h - base + 5);
    return cv;
  },
  pal(key) {
    const base = PH[key], o = SEASONS[this.season];
    if (!o) return base;
    const tone = key === 'toi' ? '#141a40' : '#6a3a5a', d = key === 'toi' ? 0.5 : key === 'chieu' ? 0.14 : 0;
    return Object.assign({}, base, { bl: o.bl.map((c) => mixHex(c, tone, d)), cen: mixHex(o.cen, tone, d) });
  },
  renderSprites(p, key, sc) {
    const bloom = this.bloom;
    this.sprites = this.groups.map((G, gi) => {
      const c = document.createElement('canvas');
      c.width = Math.ceil((G.x1 - G.x0) * sc); c.height = Math.ceil((G.y1 - G.y0) * sc);
      const x = c.getContext('2d');
      x.setTransform(sc, 0, 0, sc, -G.x0 * sc, -G.y0 * sc);
      x.lineCap = 'round';
      const ss = this.segs.filter((q) => q.g === gi);
      x.strokeStyle = p.trunk;
      ss.forEach((q) => this.limb(x, q.x, q.y, q.cx, q.cy, q.x1, q.y1, q.w0, q.w1));
      x.strokeStyle = p.bark;
      ss.forEach((q) => { if (q.w0 > 4) { const o = q.w0 * 0.22; this.limb(x, q.x - o, q.y, q.cx - o, q.cy, q.x1 - o * 0.7, q.y1, q.w0 * 0.25, q.w1 * 0.25); } });
      x.globalAlpha = Math.max(0.12, bloom * bloom);
      for (const m of this.mass) if (m.g === gi) {
        const g = x.createRadialGradient(m.x - m.r * 0.3, m.y - m.r * 0.4, m.r * 0.1, m.x, m.y, m.r);
        g.addColorStop(0, p.bl[1]); g.addColorStop(1, p.bl[0]);
        x.fillStyle = g; x.beginPath(); x.arc(m.x, m.y, m.r, 0, 7); x.fill();
      }
      for (const f of this.flowers) if (f.g === gi && f.h <= bloom) { x.globalAlpha = f.a; this.flower(x, f, p); }
      x.globalAlpha = 1;
      return c;
    });
    this.cloudSprites = this.clouds.map((c) => this.cloud(p, c, sc));
    this.spriteKey = key;
  },
  drawTree(x, t, m) {
    this.sprites.forEach((c, gi) => {
      const G = this.groups[gi];
      x.save(); x.globalAlpha = m;
      if (gi) {
        const a = (Math.sin(t * 0.0009) * 0.014 + Math.sin(t * 0.0021 + G.ph) * 0.006) * G.amp;
        x.translate(G.px, G.py); x.rotate(a); x.translate(-G.px, -G.py);
      }
      x.drawImage(c, G.x0, G.y0, G.x1 - G.x0, G.y1 - G.y0);
      x.restore();
    });
  },
  spawn(q, first) {
    const r = this.rnd;
    q.x = first ? r() * 390 : 200 + r() * 195;
    q.y = first ? r() * 844 : 70 + r() * 160;
    q.vy = 0.018 + r() * 0.028; q.vx = -0.01 - r() * 0.02;
    q.rot = r() * 6; q.vr = (r() - 0.5) * 0.004; q.s = 3 + r() * 2.6; q.ph = r() * 6; q.c = r() > 0.5 ? 2 : 3;
    const so = SEASONS[this.season];
    if (so && so.snow && q.s < 4.2 && !first) { q.x = r() * 430; q.y = -10; q.vx = -0.004 - r() * 0.006; q.vy = 0.02 + r() * 0.02; }
    return q;
  },
  poly(x, pts) {
    x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
    x.closePath(); x.fill();
  },
  frame(t) {
    if (t - this.lastDraw < 30) return;
    const dt = Math.min(60, this.lastDraw ? t - this.lastDraw : 16); this.lastDraw = t;
    const cv = this.cv, W = window.innerWidth, H = window.innerHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (this.W !== W || this.H !== H) { this.W = W; this.H = H; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const k = Math.max(W / 390, H / 844), ox = (W - 390 * k) / 2, sc = dpr * k, BOT = Math.max(844, H / k);
    const key = S.k || phaseKey(), p = this.pal(key), so = SEASONS[this.season] || {}, skey = key + '|' + sc.toFixed(2) + '|' + this.season + '|' + this.bloom.toFixed(2), HZ = 262;
    const want = Math.round(36 * this.fall * (so.fall || 1));
    while (this.petals.length < want) this.petals.push(this.spawn({}, false));
    if (this.petals.length > want) this.petals.length = want;
    if (this.spriteKey !== skey) this.renderSprites(p, skey, sc);
    const x = cv.getContext('2d');
    x.setTransform(sc, 0, 0, sc, ox * dpr, 0);
    let g = x.createLinearGradient(0, 0, 0, HZ);
    g.addColorStop(0, p.sky[0]); g.addColorStop(0.62, p.sky[1]); g.addColorStop(1, p.sky[2]);
    x.fillStyle = g; x.fillRect(-200, -10, 790, HZ + 11);
    if (p.stars) {
      x.fillStyle = '#ffffff';
      for (const s of this.stars) { x.globalAlpha = p.stars * (0.3 + 0.7 * Math.abs(Math.sin(t * 0.0007 * s.v + s.p))); x.fillRect(s.x, s.y, s.z, s.z); }
      x.globalAlpha = 1;
    }
    const sx = p.sun[0], sy = p.sun[1], sr = p.sun[2];
    g = x.createRadialGradient(sx, sy, sr * 0.8, sx, sy, sr * 6);
    g.addColorStop(0, 'rgba(' + p.glow + ',0.55)'); g.addColorStop(1, 'rgba(' + p.glow + ',0)');
    x.fillStyle = g; x.fillRect(-200, 0, 790, HZ);
    x.fillStyle = p.core; x.beginPath(); x.arc(sx, sy, sr, 0, 7); x.fill();
    if (p.stars === 1) {
      x.fillStyle = 'rgba(150,150,180,0.22)';
      [[-5, -4, 4], [6, 3, 3], [-2, 7, 2.5]].forEach((c) => { x.beginPath(); x.arc(sx + c[0], sy + c[1], c[2], 0, 7); x.fill(); });
    }
    x.globalAlpha = p.ca;
    this.clouds.forEach((c, i) => { const span = 390 + c.w + 40; x.drawImage(this.cloudSprites[i], ((c.x0 + t * c.v) % span) - c.w - 20, c.y, c.w, c.h); });
    x.globalAlpha = 1;
    g = x.createLinearGradient(0, 160, 0, HZ); g.addColorStop(0, p.far); g.addColorStop(1, p.sky[2]);
    x.fillStyle = g;
    this.poly(x, [[-200, 262], [-200, 240], [-10, 238], [30, 226], [70, 200], [104, 174], [122, 163], [140, 174], [176, 200], [214, 222], [250, 232], [290, 226], [330, 236], [400, 230], [590, 236], [590, 262]]);
    x.fillStyle = p.snow;
    this.poly(x, [[104, 174], [122, 163], [140, 174], [134, 180], [128, 175], [121, 182], [115, 176], [109, 180]]);
    x.fillStyle = p.near;
    this.poly(x, [[-200, 262], [-200, 250], [-10, 248], [30, 241], [70, 244], [110, 250], [150, 256], [180, 262]]);
    g = x.createLinearGradient(0, HZ, 0, BOT);
    g.addColorStop(0, p.water[0]); g.addColorStop(0.35, p.water[1]); g.addColorStop(1, p.water[2]);
    x.fillStyle = g; x.fillRect(-200, HZ, 790, BOT - HZ + 10);
    x.fillStyle = 'rgba(255,255,255,0.25)'; x.fillRect(-200, HZ, 790, 1);
    x.fillStyle = p.core;
    for (let i = 0; i < 18; i++) {
      const w = (sr * 2.2 - i * 1.6) * (0.65 + 0.35 * Math.sin(t * 0.002 + i * 1.7));
      if (w <= 0) break;
      x.globalAlpha = Math.max(0, 0.55 - i * 0.03);
      x.fillRect(sx - w / 2 + Math.sin(t * 0.0011 + i) * 3, HZ + 5 + i * 9, w, 2);
    }
    x.fillStyle = '#ffffff';
    for (const q of this.rip) { x.globalAlpha = 0.07 + 0.07 * Math.sin(t * 0.0013 + q.p); x.fillRect(q.x + Math.sin(t * 0.0007 + q.p) * 8, q.y, q.w, 1.2); }
    x.globalAlpha = 1;
    x.save(); x.beginPath(); x.rect(-200, 294, 790, BOT); x.clip(); x.translate(0, 580); x.scale(1, -1); this.drawTree(x, t, 0.22); x.restore();
    x.fillStyle = 'rgba(0,0,0,0.12)'; x.beginPath(); x.ellipse(326, 294, 84, 6, 0, 0, 7); x.fill();
    x.fillStyle = p.isle; x.beginPath(); x.ellipse(326, 289, 74, 9, 0, 0, 7); x.fill();
    this.drawTree(x, t, 1);
    for (const q of this.petals) {
      q.y += q.vy * dt; q.x += (q.vx + Math.sin(t * 0.0012 + q.ph) * 0.012) * dt; q.rot += q.vr * dt;
      if (q.y > BOT + 16 || q.x < -20) this.spawn(q, false);
      if (so.snow && q.s < 4.2) { x.globalAlpha = 0.85; x.fillStyle = '#ffffff'; x.beginPath(); x.arc(q.x, q.y, q.s * 0.42, 0, 7); x.fill(); continue; }
      x.save(); x.translate(q.x, q.y); x.rotate(q.rot); x.scale(1, 0.45 + 0.55 * Math.abs(Math.sin(q.rot * 1.4 + q.ph)));
      x.globalAlpha = 0.92; x.fillStyle = p.bl[q.c];
      const s = q.s;
      x.beginPath(); x.moveTo(0, s); x.quadraticCurveTo(-s * 1.1, -s * 0.1, -s * 0.45, -s); x.lineTo(0, -s * 0.7); x.lineTo(s * 0.45, -s); x.quadraticCurveTo(s * 1.1, -s * 0.1, 0, s); x.fill();
      x.restore();
    }
    x.globalAlpha = 1;
  }
};
