/* Kendin Yap — hesap motoru
 * Koordinatlar (mm): x = genişlik (sol→sağ), y = derinlik (ön→arka), z = yükseklik (alt→üst)
 * Parça kutusu: box = [x, y, z, dx, dy, dz]
 */
'use strict';

const MATS = {
  sunta18: { name: 'MDF-Lam 18 mm', short: 'MDF-Lam 18', type: 'sheet', t: 18, sw: 2800, sh: 2100, color: '#e2c79b' },
  kontra18: { name: 'Kontrplak 18 mm', short: 'Kontrplak 18', type: 'sheet', t: 18, sw: 2440, sh: 1220, color: '#d9b77e' },
  kayin20: { name: 'Kayın masif panel 20 mm', short: 'Kayın panel 20', type: 'sheet', t: 20, sw: 2000, sh: 600, color: '#e0b88a' },
  arkalik3: { name: 'Arkalık / Duralit 3 mm', short: 'Arkalık 3', type: 'sheet', t: 3, sw: 2800, sh: 2100, color: '#b79a76' },
  cam20x95: { name: 'Çam tahta 20×95', short: 'Tahta 20×95', type: 'lumber', a: 20, b: 95, len: 3000, color: '#e8c48a' },
  cam20x45: { name: 'Çam çıta 20×45', short: 'Çıta 20×45', type: 'lumber', a: 20, b: 45, len: 3000, color: '#edcf9c' },
  cam45x45: { name: 'Çam kadron 45×45', short: 'Kadron 45×45', type: 'lumber', a: 45, b: 45, len: 3000, color: '#dcb173' },
  cam20x140: { name: 'Çam tahta 20×140', short: 'Tahta 20×140', type: 'lumber', a: 20, b: 140, len: 3000, color: '#e6c287' },
  cam70x70: { name: 'Çam kadron 70×70', short: 'Kadron 70×70', type: 'lumber', a: 70, b: 70, len: 3000, color: '#d8ab6c' },
  kavela35: { name: 'Ahşap yuvarlak çubuk Ø35 (kayın)', short: 'Yuvarlak çubuk Ø35', type: 'lumber', a: 35, b: 35, len: 1000, color: '#e6c48e' },
  cam45x95: { name: 'Çam kalas 45×95', short: 'Kalas 45×95', type: 'lumber', a: 45, b: 95, len: 3000, color: '#d4a868' },
};

const DEFAULT_SETTINGS = { kerf: 4, trim: 10, sizes: {} };

function getSettings() {
  try { return Object.assign({}, DEFAULT_SETTINGS, JSON.parse(localStorage.getItem('ky.settings') || '{}')); }
  catch (e) { return Object.assign({}, DEFAULT_SETTINGS); }
}
function saveSettings(s) { try { localStorage.setItem('ky.settings', JSON.stringify(s)); } catch (e) {} }

/** Ayarlarla birleştirilmiş malzeme */
function mat(id) {
  const m = Object.assign({ id }, MATS[id]);
  const o = getSettings().sizes[id];
  if (o) {
    if (m.type === 'sheet') { if (o.sw) m.sw = +o.sw; if (o.sh) m.sh = +o.sh; }
    else if (o.len) m.len = +o.len;
  }
  return m;
}

const r1 = v => Math.round(v * 10) / 10;
/** mm değeri → cm metni (1 ondalık, virgüllü) */
const fmt = v => { const c = Math.round(v) / 10; return (Number.isInteger(c) ? String(c) : c.toFixed(1)).replace('.', ','); };
const cm = v => fmt(v) + ' cm';

/** Parçanın kesim ölçüsü: {L, W, T} */
function cutSize(part) {
  const m = MATS[part.mat];
  const d = [part.box[3], part.box[4], part.box[5]].map(r1);
  if (m.type === 'sheet') {
    // kalınlığa en yakın boyut = kalınlık
    let ti = 0, best = 1e9;
    d.forEach((v, i) => { const e = Math.abs(v - m.t); if (e < best) { best = e; ti = i; } });
    const o = d.filter((_, i) => i !== ti).sort((a, b) => b - a);
    return { L: o[0], W: o[1], T: m.t };
  }
  const s = d.slice().sort((a, b) => b - a);
  return { L: s[0], W: m.b, T: m.a };
}

/** Projeyi derle: parça harfleri, gruplu kesim listesi */
function compile(project, params) {
  const res = project.build(params);
  const parts = res.parts;
  const groups = [];
  const map = {};
  parts.forEach(p => {
    const c = cutSize(p);
    const note = p.note || (p.rot && p.rot.deg && p.cutAngle !== 0 ? `Uçlar ${Math.round(p.cutAngle != null ? p.cutAngle : Math.abs(((p.rot.deg + 90) % 180) - 90))}° açılı kesilir (boy orta hattan)` : '');
    const k = p.mat + '|' + p.name + '|' + c.L + '|' + c.W + '|' + note;
    if (!map[k]) {
      map[k] = { key: '', name: p.name, mat: p.mat, L: c.L, W: c.W, T: c.T, qty: 0, band: 0, grain: !!p.grain, note };
      groups.push(map[k]);
    }
    map[k].qty++;
    map[k].band += p.band || 0;
    p.group = map[k];
  });
  groups.forEach((g, i) => { g.key = letter(i); });
  return { parts, groups, steps: res.steps, warnings: res.warnings || [] };
}
function letter(i) { const A = 'ABCDEFGHIJKLMNOPRSTUVYZ'; return i < A.length ? A[i] : A[Math.floor(i / A.length) - 1] + A[i % A.length]; }

/* ---------------- Levha yerleşimi (önce boyuna şerit, sonra enine) ---------------- */
function nestSheets(pieces, m, kerf, trim) {
  const SL = m.sw - 2 * trim, SW = m.sh - 2 * trim;
  const items = [], tooBig = [];
  pieces.forEach(p => {
    // tercihen boy levha boyuna
    if (p.L <= SL && p.W <= SW) items.push({ p, len: p.L, h: p.W, rot: false });
    else if (!p.grain && p.L <= SW && p.W <= SL) items.push({ p, len: p.W, h: p.L, rot: true });
    else tooBig.push(p);
  });
  items.sort((a, b) => (b.h - a.h) || (b.len - a.len));
  const sheets = [];
  items.forEach(it => {
    let best = null, bestWaste = 1e9;
    sheets.forEach(sh => sh.strips.forEach(st => {
      const need = st.used ? it.len + kerf : it.len;
      if (st.h >= it.h && SL - st.used >= need) {
        const w = st.h - it.h;
        if (w < bestWaste) { bestWaste = w; best = st; }
      }
    }));
    // şerit çok yüksekse ve yeni şerit açmak daha az fireliyse yeni şerit aç
    if (best && bestWaste > it.h * 0.6) {
      const sh = sheets.find(s => SW - s.usedH >= it.h + (s.strips.length ? kerf : 0));
      if (sh) best = null;
    }
    if (!best) {
      let sh = sheets.find(s => SW - s.usedH >= it.h + (s.strips.length ? kerf : 0));
      if (!sh) { sh = { strips: [], usedH: 0 }; sheets.push(sh); }
      const y = sh.strips.length ? sh.usedH + kerf : 0;
      best = { y, h: it.h, used: 0, items: [] };
      sh.strips.push(best);
      sh.usedH = y + it.h;
    }
    const x = best.used ? best.used + kerf : 0;
    best.items.push({ x, len: it.len, h: it.h, p: it.p, rot: it.rot });
    best.used = x + it.len;
  });
  sheets.forEach(sh => {
    let a = 0; sh.strips.forEach(st => st.items.forEach(i => { a += i.len * i.h; }));
    sh.eff = a / (m.sw * m.sh);
  });
  return { sheets, tooBig, SL, SW };
}

/* ---------------- Kereste yerleşimi (1B, büyükten küçüğe ilk uyan) ---------------- */
function nestLumber(pieces, m, kerf) {
  const L = m.len;
  const items = pieces.slice().sort((a, b) => b.L - a.L);
  const bars = [], tooBig = [];
  items.forEach(p => {
    if (p.L > L) { tooBig.push(p); return; }
    let bar = bars.find(b => L - b.used >= (b.items.length ? p.L + kerf : p.L));
    if (!bar) { bar = { used: 0, items: [] }; bars.push(bar); }
    const x = bar.items.length ? bar.used + kerf : 0;
    bar.items.push({ x, L: p.L, p });
    bar.used = x + p.L;
  });
  return { bars, tooBig };
}

/** Gruplardan malzeme başına tek tek parça listesi */
function expandPieces(groups) {
  const byMat = {};
  groups.forEach(g => {
    (byMat[g.mat] = byMat[g.mat] || []);
    for (let i = 0; i < g.qty; i++) byMat[g.mat].push({ key: g.key, name: g.name, L: g.L, W: g.W, grain: g.grain, idx: i + 1 });
  });
  return byMat;
}

function planMaterials(groups) {
  const s = getSettings();
  const byMat = expandPieces(groups);
  const out = [];
  Object.keys(byMat).forEach(id => {
    const m = mat(id);
    if (m.type === 'sheet') out.push({ m, kind: 'sheet', nest: nestSheets(byMat[id], m, s.kerf, s.trim) });
    else out.push({ m, kind: 'lumber', nest: nestLumber(byMat[id], m, s.kerf) });
  });
  return out;
}

/** Açılı parça: p.rot = {ax:'x'|'y'|'z', deg, c?:[x,y,z]} — kutu merkezinden (ya da c) döndürülür */
function rotFn(p, off) {
  if (!p.rot || !p.rot.deg) return null;
  const [x, y, z, dx, dy, dz] = p.box, r = p.rot, t = r.deg * Math.PI / 180, C = Math.cos(t), S = Math.sin(t);
  const c = r.c ? [r.c[0] + off[0], r.c[1] + off[1], r.c[2] + off[2]] : [x + dx / 2 + off[0], y + dy / 2 + off[1], z + dz / 2 + off[2]];
  if (r.ax === 'x') return q => [q[0], c[1] + (q[1] - c[1]) * C - (q[2] - c[2]) * S, c[2] + (q[1] - c[1]) * S + (q[2] - c[2]) * C];
  if (r.ax === 'y') return q => [c[0] + (q[0] - c[0]) * C + (q[2] - c[2]) * S, q[1], c[2] - (q[0] - c[0]) * S + (q[2] - c[2]) * C];
  return q => [c[0] + (q[0] - c[0]) * C - (q[1] - c[1]) * S, c[1] + (q[0] - c[0]) * S + (q[1] - c[1]) * C, q[2]];
}
function rotNorm(p) {
  if (!p.rot || !p.rot.deg) return n => n;
  const f = rotFn(Object.assign({}, p, { box: [0, 0, 0, 0, 0, 0], rot: Object.assign({}, p.rot, { c: [0, 0, 0] }) }), [0, 0, 0]);
  return n => f(n);
}
/** Parçanın dünya köşeleri (döndürülmüş) */
function partCorners(p, off) {
  off = off || [0, 0, 0];
  const [x, y, z, dx, dy, dz] = p.box, f = rotFn(p, off) || (q => q), out = [];
  for (const a of [x, x + dx]) for (const b of [y, y + dy]) for (const cc of [z, z + dz]) out.push(f([a + off[0], b + off[1], cc + off[2]]));
  return out;
}

/* ---------------- 3B izometrik çizici ---------------- */
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f))));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
}

/**
 * parts: [{box, mat, step, ex, group}]
 * o: {yaw (derece), pitch, step (0=tümü), explode, labels, dims, w, h, mono}
 */
function render3D(parts, o) {
  o = Object.assign({ yaw: -35, pitch: 28, step: 0, explode: false, labels: false, dims: false, w: 360, h: 300, pad: 24 }, o);
  const th = o.yaw * Math.PI / 180, ph = o.pitch * Math.PI / 180;
  const ct = Math.cos(th), st = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph);
  const P = (x, y, z) => {
    const x1 = x * ct - y * st, y1 = x * st + y * ct;
    return [x1, -(z * cp + y1 * sp), y1 * cp - z * sp];
  };
  const g = [st * cp, ct * cp, -sp]; // derinlik gradyanı (artış = uzak)

  const vis = [];
  parts.forEach((p, i) => {
    if (o.step && p.step > o.step) return;
    const cur = o.step && p.step === o.step;
    let [x, y, z, dx, dy, dz] = p.box;
    let off = [0, 0, 0];
    if (cur && o.explode && p.ex) off = p.ex;
    const b = { p, i, cur, done: o.step && p.step < o.step, min: [x + off[0], y + off[1], z + off[2]], max: [x + dx + off[0], y + dy + off[1], z + dz + off[2]], off };
    b.rf = rotFn(p, off); b.rn = rotNorm(p);
    if (b.rf) {
      const dims = [dx, dy, dz], ti = dims.indexOf(Math.min(...dims)), ax = [0, 0, 0]; ax[ti] = 1;
      b.pn = b.rn(ax); b.thin = dims[ti];
      b.pc = b.rf([x + dx / 2 + off[0], y + dy / 2 + off[1], z + dz / 2 + off[2]]);
    }
    if (b.rf) { const cs = partCorners(p, off); b.bmin = b.min; b.bmax = b.max; b.min = [0, 1, 2].map(k => Math.min(...cs.map(q => q[k]))); b.max = [0, 1, 2].map(k => Math.max(...cs.map(q => q[k]))); }
    vis.push(b);
  });
  if (!vis.length) return '<svg xmlns="http://www.w3.org/2000/svg"></svg>';

  // yüzler
  const FACES = [
    { n: [0, 0, 1], v: (a, b) => [[a[0], a[1], b[2]], [b[0], a[1], b[2]], [b[0], b[1], b[2]], [a[0], b[1], b[2]]], f: 1.0 },
    { n: [0, 0, -1], v: (a, b) => [[a[0], a[1], a[2]], [a[0], b[1], a[2]], [b[0], b[1], a[2]], [b[0], a[1], a[2]]], f: 0.6 },
    { n: [0, -1, 0], v: (a, b) => [[a[0], a[1], a[2]], [b[0], a[1], a[2]], [b[0], a[1], b[2]], [a[0], a[1], b[2]]], f: 0.86 },
    { n: [0, 1, 0], v: (a, b) => [[a[0], b[1], a[2]], [a[0], b[1], b[2]], [b[0], b[1], b[2]], [b[0], b[1], a[2]]], f: 0.8 },
    { n: [-1, 0, 0], v: (a, b) => [[a[0], a[1], a[2]], [a[0], a[1], b[2]], [a[0], b[1], b[2]], [a[0], b[1], a[2]]], f: 0.72 },
    { n: [1, 0, 0], v: (a, b) => [[b[0], a[1], a[2]], [b[0], b[1], a[2]], [b[0], b[1], b[2]], [b[0], a[1], b[2]]], f: 0.76 },
  ];
  const visible = n => n[0] * g[0] + n[1] * g[1] + n[2] * g[2] < 0;

  let mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9;
  vis.forEach(b => {
    if (b.rf) b.faces = FACES.filter(F => visible(b.rn(F.n))).map(F => ({ F, pts: F.v(b.bmin, b.bmax).map(q => { const r = b.rf(q); return P(r[0], r[1], r[2]); }) }));
    else b.faces = FACES.filter(F => visible(F.n)).map(F => ({ F, pts: F.v(b.min, b.max).map(q => P(q[0], q[1], q[2])) }));
    let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
    b.faces.forEach(fc => fc.pts.forEach(q => { bx0 = Math.min(bx0, q[0]); bx1 = Math.max(bx1, q[0]); by0 = Math.min(by0, q[1]); by1 = Math.max(by1, q[1]); }));
    b.sb = [bx0, by0, bx1, by1];
    mnx = Math.min(mnx, bx0); mxx = Math.max(mxx, bx1); mny = Math.min(mny, by0); mxy = Math.max(mxy, by1);
    const c = P((b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2);
    b.depth = c[2]; b.c = c;
  });

  // ölçü çizgileri için genel kutu (yerine oturmuş parçalar)
  let A = [1e9, 1e9, 1e9], B = [-1e9, -1e9, -1e9];
  parts.forEach(p => partCorners(p).forEach(q => { for (let k = 0; k < 3; k++) { A[k] = Math.min(A[k], q[k]); B[k] = Math.max(B[k], q[k]); } }));
  const dimLines = [];
  if (o.dims) {
    const yN = g[1] > 0 ? A[1] : B[1], xN = g[0] > 0 ? A[0] : B[0];
    const yF = g[1] > 0 ? B[1] : A[1];
    dimLines.push({ a: P(A[0], yN, A[2]), b: P(B[0], yN, A[2]), v: B[0] - A[0] });
    dimLines.push({ a: P(xN, A[1], A[2]), b: P(xN, B[1], A[2]), v: B[1] - A[1] });
    dimLines.push({ a: P(xN, yF, A[2]), b: P(xN, yF, B[2]), v: B[2] - A[2] });
    const cx = (mnx + mxx) / 2, cy = (mny + mxy) / 2;
    dimLines.forEach(d => {
      const mx = (d.a[0] + d.b[0]) / 2, my = (d.a[1] + d.b[1]) / 2;
      let ux = d.b[0] - d.a[0], uy = d.b[1] - d.a[1];
      const L = Math.hypot(ux, uy) || 1; let nx = -uy / L, ny = ux / L;
      if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }
      d.n = [nx, ny];
    });
  }

  const sw = mxx - mnx || 1, shh = mxy - mny || 1;
  const pad = o.pad + (o.dims ? 34 : 0);
  const sc = o.sc || Math.min((o.w - 2 * pad) / sw, (o.h - 2 * pad) / shh);
  const ox = (o.w - sw * sc) / 2 - mnx * sc, oy = (o.h - shh * sc) / 2 - mny * sc;
  const S = q => [(q[0] * sc + ox).toFixed(1), (q[1] * sc + oy).toFixed(1)];

  // ressam sıralaması (eksen ayırma + topolojik)
  const n = vis.length, before = vis.map(() => []), indeg = new Array(n).fill(0);
  const eps = 0.01;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = vis[i], b = vis[j];
    if (a.sb[2] <= b.sb[0] || b.sb[2] <= a.sb[0] || a.sb[3] <= b.sb[1] || b.sb[3] <= a.sb[1]) continue;
    let aBehind = null;
    let clash = false;
    for (let k = 0; k < 3; k++) {
      if (Math.abs(g[k]) < 1e-6) continue;
      let r = null;
      if (a.max[k] <= b.min[k] + eps) r = g[k] < 0;
      else if (b.max[k] <= a.min[k] + eps) r = g[k] > 0;
      if (r === null) continue;
      if (aBehind === null) aBehind = r; else if (aBehind !== r) clash = true;
    }
    if (clash) continue; // iki eksen ters sıra veriyorsa parçalar birbirini örtemez
    if (aBehind === null && (a.rf || b.rf)) {
      // eğik ince parça: diğer parçanın merkezi düzlemin kamera tarafındaysa o öndedir
      const r = a.rf && b.rf ? (a.thin <= b.thin ? a : b) : (a.rf ? a : b), o2 = r === a ? b : a;
      const oc = [(o2.min[0] + o2.max[0]) / 2, (o2.min[1] + o2.max[1]) / 2, (o2.min[2] + o2.max[2]) / 2];
      const d = r.pn[0] * (oc[0] - r.pc[0]) + r.pn[1] * (oc[1] - r.pc[1]) + r.pn[2] * (oc[2] - r.pc[2]);
      const cam = -(r.pn[0] * g[0] + r.pn[1] * g[1] + r.pn[2] * g[2]);
      if (Math.abs(d) > 1e-6 && Math.abs(cam) > 1e-6) { const otherFront = (d > 0) === (cam > 0); aBehind = r === a ? otherFront : !otherFront; }
    }
    if (aBehind === null) aBehind = a.depth > b.depth;
    if (aBehind) { before[i].push(j); indeg[j]++; } else { before[j].push(i); indeg[i]++; }
  }
  const order = [], used = new Array(n).fill(false);
  for (let c = 0; c < n; c++) {
    let pick = -1;
    for (let i = 0; i < n; i++) if (!used[i] && indeg[i] === 0 && (pick < 0 || vis[i].depth > vis[pick].depth)) pick = i;
    if (pick < 0) { for (let i = 0; i < n; i++) if (!used[i] && (pick < 0 || indeg[i] < indeg[pick] || (indeg[i] === indeg[pick] && vis[i].depth > vis[pick].depth))) pick = i; }
    used[pick] = true; order.push(pick);
    before[pick].forEach(j => indeg[j]--);
  }

  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${o.w} ${o.h}" width="100%" style="display:block">`;
  s += `<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5b6b7a"/></marker></defs>`;
  // patlatma kılavuz çizgileri
  vis.forEach(b => {
    if (b.cur && (b.off[0] || b.off[1] || b.off[2])) {
      const c0 = P((b.min[0] + b.max[0]) / 2 - b.off[0], (b.min[1] + b.max[1]) / 2 - b.off[1], (b.min[2] + b.max[2]) / 2 - b.off[2]);
      const a = S(b.c), z = S(c0);
      s += `<line x1="${a[0]}" y1="${a[1]}" x2="${z[0]}" y2="${z[1]}" stroke="#e07b24" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#ar)"/>`;
    }
  });
  order.forEach(i => {
    const b = vis[i];
    const base = b.cur ? '#f2a54a' : (b.done ? '#d9d4cc' : MATS[b.p.mat].color);
    const stroke = b.cur ? '#8a4a0c' : (b.done ? '#9a9287' : '#6d5636');
    b.faces.forEach(fc => {
      s += `<polygon points="${fc.pts.map(q => S(q).join(',')).join(' ')}" fill="${o.tech ? '#fff' : shade(base, fc.F.f)}" stroke="${o.tech ? '#2b3d4d' : stroke}" stroke-width="0.7" stroke-linejoin="round"/>`;
    });
  });
  if (o.labels) {
    const seen = {};
    vis.filter(b => b.cur).forEach(b => {
      const k = b.p.group ? b.p.group.key : '';
      const c = S(b.c);
      const id = k + Math.round(c[0] / 30) + '_' + Math.round(c[1] / 30);
      if (seen[id]) return; seen[id] = 1;
      s += `<circle cx="${c[0]}" cy="${c[1]}" r="10" fill="#fff" stroke="#8a4a0c" stroke-width="1.4"/><text x="${c[0]}" y="${(+c[1] + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#8a4a0c" font-family="sans-serif">${k}</text>`;
    });
  }
  if (o.tech) {
    const x0 = mnx * sc + ox, x1 = mxx * sc + ox, y0 = mny * sc + oy, y1 = mxy * sc + oy;
    const ln = (a, b, c, d, e) => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" stroke="#3d5468" stroke-width="${e ? 0.9 : 0.5}"${e ? ' marker-start="url(#ar)" marker-end="url(#ar)"' : ''}/>`;
    const tx = (x, y, t, r, a) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a || 'middle'}" font-size="11" font-weight="700" fill="#24384a" font-family="sans-serif"${r ? ` transform="rotate(-90 ${x.toFixed(1)} ${y.toFixed(1)})"` : ''}>${t}</text>`;
    s += ln(x0, y1 + 3, x0, y1 + 20) + ln(x1, y1 + 3, x1, y1 + 20) + ln(x0, y1 + 16, x1, y1 + 16, 1) + tx((x0 + x1) / 2, y1 + 29, fmt(mxx - mnx));
    s += ln(x1 + 3, y0, x1 + 20, y0) + ln(x1 + 3, y1, x1 + 20, y1) + ln(x1 + 16, y0, x1 + 16, y1, 1) + tx(x1 + 29, (y0 + y1) / 2, fmt(mxy - mny), 1);
    (o.levels || []).forEach(z => { const y = -z * sc + oy; s += ln(x0 - 20, y, x0 - 2, y) + tx(x0 - 22, y + 3.5, fmt(z), 0, 'end'); });
  }
  dimLines.forEach(d => {
    const off = 22, a = S(d.a), b = S(d.b);
    const ax = +a[0] + d.n[0] * off, ay = +a[1] + d.n[1] * off, bx = +b[0] + d.n[0] * off, by = +b[1] + d.n[1] * off;
    s += `<line x1="${a[0]}" y1="${a[1]}" x2="${ax}" y2="${ay}" stroke="#7d8b99" stroke-width="0.6"/><line x1="${b[0]}" y1="${b[1]}" x2="${bx}" y2="${by}" stroke="#7d8b99" stroke-width="0.6"/>`;
    s += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#3d5468" stroke-width="1" marker-start="url(#ar)" marker-end="url(#ar)"/>`;
    const tx = (ax + bx) / 2 + d.n[0] * 10, ty = (ay + by) / 2 + d.n[1] * 10 + 4;
    s += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#24384a" font-family="sans-serif" paint-order="stroke" stroke="#fff" stroke-width="3">${fmt(d.v)}</text>`;
  });
  return s + '</svg>';
}

/* ---------------- Levha / kereste çizimleri ---------------- */
function renderSheet(sh, m, trim, idx) {
  const W = 340, sc = W / m.sw, H = m.sh * sc;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${W + 2} ${H + 2}" width="100%" style="display:block">`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#f3e9da" stroke="#6d5636" stroke-width="1"/>`;
  s += `<rect x="${trim * sc}" y="${trim * sc}" width="${(m.sw - 2 * trim) * sc}" height="${(m.sh - 2 * trim) * sc}" fill="url(#hatch${idx})" stroke="none"/>`;
  s = s.replace('<rect', `<defs><pattern id="hatch${idx}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#d8c8b0" stroke-width="2"/></pattern></defs><rect`);
  sh.strips.forEach(st => {
    st.items.forEach(it => {
      const x = (trim + it.x) * sc, y = (trim + st.y) * sc, w = it.len * sc, h = it.h * sc;
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${MATS[m.id].color}" stroke="#6d5636" stroke-width="0.8"/>`;
      const fs = Math.max(7, Math.min(12, Math.min(w / 4, h / 2.2)));
      if (w > 14 && h > 9) {
        s += `<text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + fs * 0.35).toFixed(1)}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="700" fill="#3b2a14" font-family="sans-serif">${it.p.key}</text>`;
      }
      if (w > 60 && h > 24) {
        s += `<text x="${(x + w / 2).toFixed(1)}" y="${(y + h / 2 + fs * 0.35 + 10).toFixed(1)}" text-anchor="middle" font-size="7.5" fill="#5a4426" font-family="sans-serif">${fmt(it.rot ? it.p.W : it.p.L)}×${fmt(it.rot ? it.p.L : it.p.W)}</text>`;
      }
    });
  });
  return s + '</svg>';
}

function renderBar(bar, m) {
  const W = 340, sc = W / m.len, H = 26;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${W + 2} ${H + 2}" width="100%" style="display:block">`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#f3e9da" stroke="#6d5636"/>`;
  bar.items.forEach(it => {
    const x = it.x * sc, w = it.L * sc;
    s += `<rect x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="${H}" fill="${m.color}" stroke="#6d5636" stroke-width="0.8"/>`;
    if (w > 26) s += `<text x="${(x + w / 2).toFixed(1)}" y="${H / 2 + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#3b2a14" font-family="sans-serif">${it.p.key} ${w > 60 ? fmt(it.L) : ''}</text>`;
  });
  return s + '</svg>';
}

/** Levha için kesim sırası metni */
function sheetCutSteps(sh) {
  const lines = [];
  sh.strips.forEach((st, i) => {
    const parts = st.items.map(it => `${it.p.key} ${fmt(it.len)}`).join(', ');
    lines.push(`<b>${i + 1}.</b> Boyuna <b>${fmt(st.h)} cm</b> şerit kes → enine: ${parts}`);
    const narrow = {};
    st.items.filter(it => it.h < st.h - 0.5).forEach(it => { (narrow[it.h] = narrow[it.h] || []).push(it.p.key); });
    Object.keys(narrow).forEach(h => lines.push(`&nbsp;&nbsp;&nbsp;↳ ${[...new Set(narrow[h])].join(', ')} parçalarını ${fmt(+h)} cm genişliğe düzelt`));
  });
  return lines;
}

if (typeof module !== 'undefined') module.exports = { partCorners, MATS, compile, cutSize, nestSheets, nestLumber, planMaterials, render3D, mat, fmt, cm };

/** Yatay parçaların üst yüz kotları (yerden, mm): önden görünüş için */
function levelMarks(parts, minGap) {
  const xs = parts.map(p => p.box[0] + p.box[3]), W = Math.max(...xs) - Math.min(...parts.map(p => p.box[0]));
  const c = [...new Set(parts.filter(p => !(p.rot && p.rot.deg) && p.box[3] > W * 0.3 && p.box[5] <= 45 && p.box[4] > p.box[5]).map(p => Math.round(p.box[2] + p.box[5])))].sort((a, b) => a - b);
  const r = []; c.forEach(z => { if (z > 0 && (!r.length || z - r[r.length - 1] >= minGap)) r.push(z); });
  return r;
}
/** Üç görünüş: ön, yan, üst — hepsi aynı ölçekte */
function renderViews(parts) {
  const A = [1e9, 1e9, 1e9], B = [-1e9, -1e9, -1e9];
  parts.forEach(p => partCorners(p).forEach(q => { for (let k = 0; k < 3; k++) { A[k] = Math.min(A[k], q[k]); B[k] = Math.max(B[k], q[k]); } }));
  const [W, D, H] = [0, 1, 2].map(k => B[k] - A[k]), sc = Math.min(250 / Math.max(W, D), 300 / Math.max(H, D));
  const v = (name, yaw, pitch, h, levels) => ({ name, svg: render3D(parts, { tech: true, yaw, pitch, sc, w: 360, h: Math.max(70, h * sc + 76), levels }) });
  return [v('Önden görünüş', 0, 0, H, levelMarks(parts, 13 / sc)), v('Sağ yandan görünüş', -90, 0, H), v('Üstten görünüş', 0, 90, D)];
}
/** Tek parçanın ölçülü çizimi */
function renderPart(g) {
  const sc = Math.min(270 / g.L, 120 / g.W), l = g.L * sc, w = Math.max(4, g.W * sc), t = Math.max(3, g.T * sc), x = 34, y = 26, X = x, yT = y + w + 40;
  const T1 = (a, b, s, r) => `<text x="${a}" y="${b}" text-anchor="middle" font-size="12" font-weight="700" fill="#24384a" font-family="sans-serif"${r ? ` transform="rotate(-90 ${a} ${b})"` : ''}>${s}</text>`;
  const R = (a, b, c, d) => `<rect x="${a}" y="${b}" width="${c}" height="${d}" fill="${MATS[g.mat].color}" fill-opacity=".45" stroke="#2b3d4d" stroke-width="1"/>`;
  const D = (a, b, c, d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#3d5468" stroke-width=".9" marker-start="url(#ar)" marker-end="url(#ar)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 ${(yT + t + 16).toFixed(0)}" width="100%" style="display:block;max-width:460px"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5b6b7a"/></marker></defs>`
    + R(X, y, l, w) + D(X, y - 8, X + l, y - 8) + T1(X + l / 2, y - 13, fmt(g.L)) + D(X - 9, y, X - 9, y + w) + T1(X - 15, y + w / 2, fmt(g.W), 1)
    + T1(X + l / 2, y + w / 2 + 5, g.key) + R(X, yT, l, t) + T1(X + l / 2, yT - 7, 'kalınlık ' + fmt(g.T)) + '</svg>';
}
