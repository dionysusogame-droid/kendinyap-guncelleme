/* Kendin Yap — arayüz */
'use strict';

const $ = (s, r) => (r || document).querySelector(s);
const view = $('#view');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('ky.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ky.' + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem('ky.' + k); } catch (e) {} },
};
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800); }
const LEVEL = ['', 'Kolay', 'Orta', 'Zor'];
const num = x => parseFloat(String(x).replace(',', '.')) || 0;
const pval = (q, v) => q.unit ? v + ' ' + q.unit : cm(v);
const stars = n => '<span class="lvl">' + '●'.repeat(n) + '○'.repeat(3 - n) + '</span>';

/* ---------- yönlendirme ---------- */
let cur = null; // açık proje durumu
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [a, b] = h.split('/');
  document.body.classList.toggle('sub', a === 'p');
  document.querySelectorAll('#bottom a').forEach(el => el.classList.toggle('on', el.dataset.nav === (a || 'home')));
  $('#backBtn').hidden = a !== 'p';
  $('#shareBtn').hidden = a !== 'p';
  window.scrollTo(0, 0);
  if (a === 'p' && PROJECTS.find(x => x.id === b)) return openProject(b);
  cur = null;
  if (a === 'kesim') return freeCut();
  if (a === 'ayarlar') return settingsPage();
  home();
}
window.addEventListener('hashchange', route);
$('#backBtn').onclick = () => history.length > 1 ? history.back() : (location.hash = '#/');
// Android geri tuşu
window.appBack = function () {
  const h = location.hash.replace(/^#\/?/, '');
  if (h && h !== '') { if (h.startsWith('p/')) location.hash = '#/'; else location.hash = '#/'; return true; }
  return false;
};

/* ---------- ana sayfa ---------- */
let catSel = 'Tümü', lvlSel = 0, query = '';
const CAT_ORDER = ['Raf & Depolama', 'Salon', 'Mutfak', 'Yatak Odası', 'Çocuk Odası', 'Çalışma Odası', 'Antre', 'Banyo & Çamaşır', 'Oturma', 'Bahçe & Balkon', 'Atölye'];
const thumbCache = new Map();
function defParams(p) { const o = {}; p.params.forEach(q => o[q.id] = q.def); return o; }
const favs = () => store.get('favs', []);
const badge = n => `<span class="lv lv${n}">${LEVEL[n]}</span>`;
const norm = t => t.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i');
function thumb(p) {
  const prm = Object.assign(defParams(p), store.get('params.' + p.id, {}));
  const k = p.id + JSON.stringify(prm);
  if (!thumbCache.has(k)) thumbCache.set(k, render3D(compile(p, prm).parts, { w: 240, h: 180, pad: 14 }));
  return thumbCache.get(k);
}
function home() {
  $('#title').textContent = 'Kendin Yap';
  const present = new Set(PROJECTS.map(p => p.cat));
  const cats = ['Tümü', ...CAT_ORDER.filter(c => present.has(c)), ...[...present].filter(c => !CAT_ORDER.includes(c))];
  view.innerHTML = `
    <div class="hero"><h2>Ne yapmak istersin?</h2><p>Bir proje seç, ölçülerini kendine göre ayarla; kesim listesi, levha şeması ve montaj adımları otomatik hazırlanır.</p></div>
    <div class="search"><input type="search" id="q" placeholder="Proje ara: raf, masa, çekmece…" value="${esc(query)}"></div>
    <div class="chips" id="cats">${cats.map(c => `<button class="chip ${c === catSel ? 'on' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="chips lvls" id="lvls">${[[0, 'Tüm zorluklar'], [1, 'Kolay'], [2, 'Orta'], [3, 'Zor'], [9, '★ Özel tasarımlar'], [8, '♥ Favorilerim']].map(([n, l]) => `<button class="chip ${n ? 'lvc' + n : ''} ${n === lvlSel ? 'on' : ''}" data-l="${n}">${l}</button>`).join('')}</div>
    <div class="count" id="cnt"></div><div class="grid" id="grid"></div>`;
  const grid = () => {
    const qn = norm(query.trim());
    const list = PROJECTS.filter(p => (catSel === 'Tümü' || p.cat === catSel) && (!lvlSel || (lvlSel === 9 ? p.src === 'ozel' : lvlSel === 8 ? favs().includes(p.id) : p.level === lvlSel))
      && (!qn || norm(p.name + ' ' + p.cat + ' ' + p.desc).includes(qn)));
    $('#cnt').textContent = list.length + ' proje';
    $('#grid').innerHTML = list.length ? list.map(p => `<a class="pcard" href="#/p/${p.id}"><div class="th">${badge(p.level)}${p.src === 'ozel' ? '<span class="ozel">Özel</span>' : ''}${thumb(p)}</div>
        <div class="bd"><b>${esc(p.name)}</b><small>${esc(p.cat)} · ${p.time}</small></div></a>`).join('')
      : `<div class="empty">${lvlSel === 8 ? 'Henüz favori yok. Proje sayfasındaki ♡ ile ekleyebilirsin.' : 'Bu filtreye uyan proje yok.'}</div>`;
  };
  view.querySelectorAll('#cats .chip').forEach(b => b.onclick = () => {
    catSel = b.dataset.c;
    view.querySelectorAll('#cats .chip').forEach(x => x.classList.toggle('on', x === b));
    grid();
  });
  view.querySelectorAll('#lvls .chip').forEach(b => b.onclick = () => {
    lvlSel = +b.dataset.l;
    view.querySelectorAll('#lvls .chip').forEach(x => x.classList.toggle('on', x === b));
    grid();
  });
  $('#q').oninput = e => { query = e.target.value; grid(); };
  grid();
}

/* ---------- proje sayfası ---------- */
function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  const params = Object.assign(defParams(p), store.get('params.' + id, {}));
  const prog = store.get('prog.' + id, { cuts: {}, steps: {}, tools: {} });
  cur = { p, params, prog, tab: cur && cur.p.id === id ? cur.tab : 'genel', step: 1, explode: true, yaw: -35, pitch: 28 };
  $('#title').textContent = p.name;
  recompute();
  view.innerHTML = `<div class="tabs">${[['genel', 'Genel'], ['malzeme', 'Malzeme'], ['kesim', 'Kesim Listesi'], ['sema', 'Kesim Şeması'], ['montaj', 'Montaj']]
    .map(([k, l]) => `<button data-t="${k}">${l}</button>`).join('')}</div><div id="tab" class="pad"></div>`;
  view.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { cur.tab = b.dataset.t; showTab(); window.scrollTo(0, 0); });
  showTab();
}
function recompute() { cur.c = compile(cur.p, cur.params); cur.plan = planMaterials(cur.c.groups); }
function saveProg() { store.set('prog.' + cur.p.id, cur.prog); }
function showTab() {
  view.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === cur.tab));
  const t = $('#tab');
  ({ genel: tabGenel, malzeme: tabMalzeme, kesim: tabKesim, sema: tabSema, montaj: tabMontaj })[cur.tab](t);
}

function viewer3D(id, opts) {
  return `<div class="view3d" id="${id}"><div class="svgwrap">${render3D(cur.c.parts, Object.assign({ yaw: cur.yaw, pitch: cur.pitch, w: 360, h: 300 }, opts))}</div>
    <span class="hint">Döndürmek için yana sürükle</span>
    <div class="rot left"><button class="rbtn" data-p="12">&#9650;</button><button class="rbtn" data-p="-12">&#9660;</button></div>
    <div class="rot"><button class="rbtn" data-r="-30">&#8634;</button><button class="rbtn" data-r="30">&#8635;</button></div></div>`;
}
function bindViewer(id, optsFn) {
  const el = $('#' + id); if (!el) return;
  const wrap = el.querySelector('.svgwrap');
  const redraw = () => { wrap.innerHTML = render3D(cur.c.parts, Object.assign({ yaw: cur.yaw, pitch: cur.pitch, w: 360, h: 300 }, optsFn())); };
  let drag = null, raf = 0;
  wrap.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw: cur.yaw, pitch: cur.pitch }; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener('pointermove', e => {
    if (!drag) return;
    cur.yaw = drag.yaw - (e.clientX - drag.x) * 0.6;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; redraw(); });
  });
  const end = () => { drag = null; };
  wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end);
  el.querySelectorAll('.rbtn[data-r]').forEach(b => b.onclick = () => { cur.yaw -= +b.dataset.r; redraw(); });
  el.querySelectorAll('.rbtn[data-p]').forEach(b => b.onclick = () => { cur.pitch = Math.max(5, Math.min(80, cur.pitch + +b.dataset.p)); redraw(); });
  return redraw;
}

function tabGenel(t) {
  const p = cur.p;
  cur.yaw = -35; cur.pitch = 28; cur.lastStep = 0;
  t.innerHTML = `<div class="gl"><div class="gl-l">${viewer3D('v1', { dims: true })}</div><div class="gl-r">
    <div class="meta"><button class="fav ${favs().includes(p.id) ? 'on' : ''}" id="favBtn">${favs().includes(p.id) ? '♥ Favoride' : '♡ Favorilere ekle'}</button><span>${badge(p.level)}</span>${p.src === 'ozel' ? '<span class="ozel2">★ Kendin Yap özel tasarımı</span>' : ''}<span>⏱ ${p.time}</span><span>${esc(p.cat)}</span></div>
    <p style="margin:0 0 12px">${esc(p.desc)}</p>
    <div id="warns"></div>
    <div class="card"><h3>Ölçüleri ayarla</h3>${p.params.map(q => q.type === 'bool'
      ? `<div class="sw"><span>${q.label}</span><input type="checkbox" class="toggle" data-p="${q.id}" ${cur.params[q.id] ? 'checked' : ''}></div>`
      : `<div class="prm"><label>${q.label}<output id="o_${q.id}">${pval(q, cur.params[q.id])}</output></label>
         <div class="row"><input type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${cur.params[q.id]}" data-p="${q.id}">
         <input type="text" inputmode="decimal" min="${q.unit ? q.min : q.min / 10}" max="${q.unit ? q.max : q.max / 10}" step="${q.unit ? q.step : q.step / 10}" value="${q.unit ? cur.params[q.id] : fmt(cur.params[q.id])}" data-n="${q.id}"></div></div>`).join('')}
      <button class="btn ghost block" id="resetP">Varsayılan ölçülere dön</button></div>
    <div class="btnrow"><button class="btn" id="goCut">Kesim listesi</button><button class="btn" id="goAsm">Montaja başla</button></div></div></div>
    <div class="card tech"><h3>Teknik resim</h3><p class="sub2" style="margin:0 0 8px">Ölçüler cm. Soldaki sayılar, yatay parçaların üst yüzünün yerden yüksekliğidir.</p><div class="views" id="views"></div></div>`;
  const redraw = bindViewer('v1', () => ({ dims: true }));
  const views = () => { const el = $('#views'); if (el) el.innerHTML = renderViews(cur.c.parts).map(v => `<figure>${v.svg}<figcaption>${v.name}</figcaption></figure>`).join(''); };
  views(); let vt = 0;
  const warns = () => { const el = $('#warns'); if (!el) return; el.innerHTML = cur.c.warnings.map(w => `<div class="warn">⚠ ${esc(w)}</div>`).join(''); };
  warns();
  let pend = 0;
  const apply = (id, v, from) => {
    const q = p.params.find(x => x.id === id);
    if (q.type !== 'bool') {
      v = Math.max(q.min, Math.min(q.max, Math.round(v / q.step) * q.step));
      $('#o_' + id).textContent = pval(q, v);
      if (from !== 'r') t.querySelector(`[data-p="${id}"]`).value = v;
      if (from !== 'n') t.querySelector(`[data-n="${id}"]`).value = q.unit ? v : fmt(v);
    }
    cur.params[id] = v;
    store.set('params.' + p.id, cur.params);
    if (!pend) pend = requestAnimationFrame(() => { pend = 0; recompute(); redraw(); warns(); clearTimeout(vt); vt = setTimeout(views, 180); });
  };
  t.querySelectorAll('input[type=range]').forEach(i => i.oninput = () => apply(i.dataset.p, +i.value, 'r'));
  t.querySelectorAll('input[data-n]').forEach(i => i.onchange = () => { const q = p.params.find(x => x.id === i.dataset.n); const v = parseFloat(String(i.value).replace(',', '.')) || 0; apply(i.dataset.n, q.unit ? v : v * 10); });
  t.querySelectorAll('.toggle').forEach(i => i.onchange = () => apply(i.dataset.p, i.checked));
  $('#favBtn').onclick = e => {
    const f = favs(), i = f.indexOf(p.id);
    if (i < 0) f.push(p.id); else f.splice(i, 1);
    store.set('favs', f);
    const on = i < 0; e.target.classList.toggle('on', on); e.target.textContent = on ? '♥ Favoride' : '♡ Favorilere ekle';
    toast(on ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı');
  };
  $('#resetP').onclick = () => { cur.params = defParams(p); store.del('params.' + p.id); recompute(); tabGenel(t); };
  $('#goCut').onclick = () => { cur.tab = 'kesim'; showTab(); window.scrollTo(0, 0); };
  $('#goAsm').onclick = () => { cur.tab = 'montaj'; showTab(); window.scrollTo(0, 0); };
}

function hardware(steps) {
  const m = {};
  steps.forEach(s => (s.hw || []).forEach(([n, q]) => { m[n] = (m[n] || 0) + q; }));
  return Object.entries(m);
}
function bandMeters(groups) {
  const mm = groups.filter(g => MATS[g.mat].type === 'sheet').reduce((a, g) => a + g.band, 0);
  return mm ? Math.ceil(mm / 1000 * 1.1) : 0;
}
function tabMalzeme(t) {
  const { c, plan, p } = cur;
  const bm = bandMeters(c.groups);
  const hw = hardware(c.steps);
  const pr = getSettings().prices || {};
  const costLines = [];
  plan.forEach(pl => { const u = +pr[pl.m.id] || 0; const q = pl.kind === 'sheet' ? pl.nest.sheets.length : pl.nest.bars.length; if (u) costLines.push([pl.m.short + ' × ' + q, u * q]); });
  if (bm && +pr.band) costLines.push(['Kenar bandı × ' + bm + ' m', bm * pr.band]);
  if (+pr.hw) costLines.push(['Hırdavat (vida, menteşe vb.) götürü', +pr.hw]);
  const total = costLines.reduce((a, x) => a + x[1], 0);
  const tl = v => v.toLocaleString('tr-TR', { maximumFractionDigits: 0 }) + ' ₺';
  const costHtml = costLines.length
    ? `<div class="card"><h3>Tahmini malzeme maliyeti</h3><ul class="list">${costLines.map(([n, v]) => `<li><span>${esc(n)}</span><b>${tl(v)}</b></li>`).join('')}<li><span><b>Toplam</b></span><b style="color:var(--wood-d);font-size:16px">${tl(total)}</b></li></ul><p class="sub2" style="margin:8px 0 0">Fiyatlar Ayarlar'da girdiğin birim fiyatlardan hesaplanır.</p></div>`
    : `<div class="card"><h3>Tahmini maliyet</h3><p class="sub2" style="margin:0">Ayarlar → Malzeme fiyatları bölümüne levha/boy fiyatlarını girersen projenin malzeme maliyeti burada hesaplanır.</p><button class="btn ghost block" style="margin-top:10px" onclick="location.hash='#/ayarlar'">Fiyatları gir</button></div>`;
  t.innerHTML = costHtml + `<div class="card"><h3>Alışveriş listesi</h3><ul class="list">
    ${plan.map(pl => pl.kind === 'sheet'
      ? `<li><span>${esc(pl.m.name)}<br><span class="sub2">${fmt(pl.m.sw)}×${fmt(pl.m.sh)} cm levha</span></span><b>${pl.nest.sheets.length} levha</b></li>`
      : `<li><span>${esc(pl.m.name)}<br><span class="sub2">${fmt(pl.m.len)} cm boy</span></span><b>${pl.nest.bars.length} boy</b></li>`).join('')}
    ${bm ? `<li><span>PVC kenar bandı (2,2 cm, %10 paylı)</span><b>${bm} m</b></li>` : ''}
    ${hw.map(([n, q]) => `<li><span>${esc(n)}</span><b>${q} adet</b></li>`).join('')}
    ${p.extras.map(e => `<li><span>${esc(e)}</span><b>1</b></li>`).join('')}
    </ul><p class="sub2" style="margin:10px 0 0">Vida adetlerine %10 yedek eklemeniz önerilir. Levha kesimini satıcıya yaptıracaksanız "Kesim Listesi" ekranını paylaşın.</p></div>
    <div class="card"><h3>Gereken aletler</h3><ul class="list">${p.tools.map((x, i) =>
      `<li class="chk ${cur.prog.tools[i] ? 'done' : ''}"><input type="checkbox" data-i="${i}" ${cur.prog.tools[i] ? 'checked' : ''}><span>${esc(x)}</span></li>`).join('')}</ul></div>`;
  t.querySelectorAll('input[type=checkbox]').forEach(i => i.onchange = () => { cur.prog.tools[i.dataset.i] = i.checked; saveProg(); i.parentNode.classList.toggle('done', i.checked); });
}

function tabKesim(t) {
  const { c } = cur;
  const total = c.groups.reduce((a, g) => a + g.qty, 0);
  const done = c.groups.reduce((a, g) => { for (let i = 0; i < g.qty; i++) if (cur.prog.cuts[g.key + i]) a++; return a; }, 0);
  t.innerHTML = `<div class="card"><h3>Kesim listesi <span class="sub2">(${total} parça)</span></h3>
    <div class="sub2">Harfe dokun: parçanın ölçülü çizimi. Numaraya dokun: kesildi işareti (${done}/${total}).</div>
    <div class="progress"><i style="width:${total ? done / total * 100 : 0}%"></i></div>
    <table class="cl"><tr><th></th><th>Parça</th><th>Ölçü (cm)</th></tr>
    ${c.groups.map(g => `<tr><td><button class="key" data-g="${g.key}" aria-label="${g.key} parçasının çizimi">${g.key}</button></td>
      <td><b>${esc(g.name)}</b> ×${g.qty}<br><span class="sub2">${esc(MATS[g.mat].short)}${g.note ? ' · <b style="color:#9b5f1f">' + esc(g.note) + '</b>' : ''}${g.band ? ' · bant ' + (g.band / g.qty / 1000).toFixed(2).replace('.', ',') + ' m/adet' : ''}</span>
        <div class="dots">${Array.from({ length: g.qty }, (_, i) => `<button class="dot ${cur.prog.cuts[g.key + i] ? 'on' : ''}" data-k="${g.key + i}">${i + 1}</button>`).join('')}</div></td>
      <td class="dim">${fmt(g.L)} × ${fmt(g.W)}<br><span class="sub2">kal. ${fmt(g.T)}</span></td></tr>${cur.pg === g.key ? `<tr class="pd"><td colspan="3">${renderPart(g)}${g.note ? `<div class="sub2">${esc(g.note)}</div>` : ''}</td></tr>` : ''}`).join('')}
    </table></div>
    <div class="btnrow"><button class="btn ghost" id="clr">İşaretleri sıfırla</button><button class="btn" id="shr">Listeyi paylaş</button></div>`;
  t.querySelectorAll('button.key').forEach(b => b.onclick = () => { cur.pg = cur.pg === b.dataset.g ? '' : b.dataset.g; tabKesim(t); });
  t.querySelectorAll('.dot').forEach(b => b.onclick = () => { const k = b.dataset.k; cur.prog.cuts[k] = !cur.prog.cuts[k]; saveProg(); tabKesim(t); });
  $('#clr').onclick = () => { cur.prog.cuts = {}; saveProg(); tabKesim(t); };
  $('#shr').onclick = shareProject;
}

function tabSema(t) {
  const s = getSettings();
  let h = `<div class="sub2" style="margin-bottom:10px">Testere payı ${cm(s.kerf)}, levha kenar payı ${cm(s.trim)} (Ayarlar'dan değiştirilebilir). Harfler kesim listesindeki parçalardır.</div>`;
  cur.plan.forEach(pl => {
    if (pl.kind === 'sheet') {
      pl.nest.sheets.forEach((sh, i) => {
        h += `<div class="card sheet"><h4><span>${esc(pl.m.short)} — Levha ${i + 1}/${pl.nest.sheets.length}</span><span class="sub2">kullanım %${Math.round(sh.eff * 100)}</span></h4>
          ${renderSheet(sh, pl.m, s.trim, pl.m.id + i)}<div class="cutsteps"><b>Kesim sırası</b> (önce boyuna şeritler, sonra enine):${sheetCutSteps(sh).map(l => `<div>${l}</div>`).join('')}</div></div>`;
      });
    } else {
      h += `<div class="card sheet"><h4><span>${esc(pl.m.name)}</span><span class="sub2">${pl.nest.bars.length} boy × ${cm(pl.m.len)}</span></h4>
        ${pl.nest.bars.map((b, i) => `<div style="margin:8px 0 2px" class="sub2">Boy ${i + 1} — artan ${cm(pl.m.len - b.used)}</div>${renderBar(b, pl.m)}`).join('')}</div>`;
    }
    if (pl.nest.tooBig.length) h += `<div class="warn">⚠ ${pl.nest.tooBig.map(x => x.key).join(', ')} parçaları ${esc(pl.m.short)} ölçüsünden büyük — ek yapılmalı ya da daha büyük levha seçilmeli.</div>`;
  });
  t.innerHTML = h;
}

function tabMontaj(t) {
  const { c } = cur;
  const N = c.steps.length;
  cur.step = Math.max(1, Math.min(N, cur.step));
  const st = c.steps[cur.step - 1];
  if (cur.lastStep !== cur.step) { cur.lastStep = cur.step; cur.yaw = st.yaw != null ? st.yaw : -35; cur.pitch = 28; }
  const newp = {};
  c.parts.filter(x => x.step === cur.step).forEach(x => { newp[x.group.key] = newp[x.group.key] || { g: x.group, n: 0 }; newp[x.group.key].n++; });
  t.innerHTML = `<div class="stepnav"><button class="btn ghost" id="prv" ${cur.step === 1 ? 'disabled' : ''}>‹ Önceki</button>
      <div class="num">Adım ${cur.step} / ${N}</div><button class="btn" id="nxt">${cur.step === N ? 'Bitir ✓' : 'Sonraki ›'}</button></div>
    <div class="gl"><div class="gl-l">${viewer3D('v2', { step: cur.step, explode: cur.explode, labels: true })}
    <div class="sw" style="margin:-4px 0 8px"><span>Patlatılmış görünüm</span><input type="checkbox" class="toggle" id="exp" ${cur.explode ? 'checked' : ''}></div></div><div class="gl-r">
    <div class="card"><h3>${cur.step}. ${esc(st.title)}</h3><div>${esc(st.text)}</div>
      ${Object.keys(newp).length ? `<div class="newparts">${Object.values(newp).map(o => `<span><b>${o.g.key}</b> ${esc(o.g.name)} ×${o.n}</span>`).join('')}</div>` : ''}
      ${st.hw && st.hw.length ? `<div class="hwlist">${st.hw.map(([n, q]) => `<div><span>${esc(n)}</span><b>${q}</b></div>`).join('')}</div>` : ''}
      ${st.tip ? `<div class="tip">💡 ${esc(st.tip)}</div>` : ''}
      <div class="sw" style="margin-top:10px"><span>Bu adımı tamamladım</span><input type="checkbox" class="toggle" id="sdone" ${cur.prog.steps[cur.step] ? 'checked' : ''}></div>
    </div>
    <div class="stepdots">${c.steps.map((_, i) => `<i class="${i + 1 === cur.step ? 'on' : ''} ${cur.prog.steps[i + 1] ? 'ok' : ''}"></i>`).join('')}</div></div></div>`;
  bindViewer('v2', () => ({ step: cur.step, explode: cur.explode, labels: true }));
  $('#prv').onclick = () => { cur.step--; tabMontaj(t); };
  $('#nxt').onclick = () => {
    cur.prog.steps[cur.step] = true; saveProg();
    if (cur.step === N) { toast('Tebrikler, proje tamamlandı! 🎉'); tabMontaj(t); return; }
    cur.step++; tabMontaj(t); window.scrollTo(0, 0);
  };
  $('#exp').onchange = e => { cur.explode = e.target.checked; tabMontaj(t); };
  $('#sdone').onchange = e => { cur.prog.steps[cur.step] = e.target.checked; saveProg(); tabMontaj(t); };
}

/* ---------- paylaşım ---------- */
function shareText(text, title) {
  if (window.Android && Android.share) { Android.share(title || 'Kendin Yap', text); if (Android.desktop) toast('Liste panoya kopyalandı — WhatsApp\'a yapıştırabilirsin'); return; }
  if (navigator.share) { navigator.share({ title, text }).catch(() => {}); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast('Panoya kopyalandı'));
}
function shareProject() {
  if (!cur) return;
  const { p, c, plan, params } = cur;
  let s = `${p.name}\n` + p.params.map(q => `${q.label}: ${q.type === 'bool' ? (params[q.id] ? 'Var' : 'Yok') : pval(q, params[q.id])}`).join(' | ') + '\n\nKESİM LİSTESİ (cm)\n';
  const byMat = {};
  c.groups.forEach(g => (byMat[g.mat] = byMat[g.mat] || []).push(g));
  Object.keys(byMat).forEach(m => {
    s += `\n[${MATS[m].name}]\n`;
    byMat[m].forEach(g => { s += `${g.key}) ${g.name}: ${g.qty} adet — ${fmt(g.L)} × ${fmt(g.W)}${g.band ? ' (bantlı)' : ''}${g.note ? ' — ' + g.note : ''}\n`; });
  });
  s += '\nALIŞVERİŞ\n';
  plan.forEach(pl => { s += pl.kind === 'sheet' ? `- ${pl.m.name}: ${pl.nest.sheets.length} levha\n` : `- ${pl.m.name}: ${pl.nest.bars.length} boy (${cm(pl.m.len)})\n`; });
  const bm = bandMeters(c.groups); if (bm) s += `- PVC kenar bandı: ${bm} m\n`;
  hardware(c.steps).forEach(([n, q]) => { s += `- ${n}: ${q} adet\n`; });
  s += '\nKendin Yap uygulaması ile hazırlandı.';
  shareText(s, p.name);
}
$('#shareBtn').onclick = shareProject;

/* ---------- serbest kesim planı ---------- */
function freeCut() {
  $('#title').textContent = 'Kesim Planla';
  const st = store.get('free', { mat: 'sunta18', rows: [{ n: 'Yan', L: 720, W: 560, q: 2 }, { n: 'Raf', L: 564, W: 540, q: 3 }] });
  const draw = () => {
    const m = mat(st.mat), lumber = m.type === 'lumber';
    view.innerHTML = `<div class="pad"><div class="card"><h3>Kendi parça listen</h3>
      <p class="sub2" style="margin:0 0 10px">Kendi tasarımın için parçaları gir; levhaya ya da kereste boyuna en az fireyle yerleşim ve kesim sırası çıksın.</p>
      <select class="inp" id="fm">${Object.keys(MATS).map(k => `<option value="${k}" ${k === st.mat ? 'selected' : ''}>${MATS[k].name}</option>`).join('')}</select>
      <div class="frow ${lumber ? 'lumber' : ''} fhead" style="margin-top:10px"><span>Parça adı</span><span>Boy cm</span>${lumber ? '' : '<span>En cm</span>'}<span>Adet</span><span></span></div>
      ${st.rows.map((r, i) => `<div class="frow ${lumber ? 'lumber' : ''}"><input data-i="${i}" data-f="n" value="${esc(r.n)}"><input type="text" inputmode="decimal" data-i="${i}" data-f="L" value="${fmt(r.L)}">${lumber ? '' : `<input type="text" inputmode="decimal" data-i="${i}" data-f="W" value="${fmt(r.W)}">`}<input type="number" data-i="${i}" data-f="q" value="${r.q}"><button class="xbtn" data-x="${i}">✕</button></div>`).join('')}
      <div class="btnrow" style="margin-top:8px"><button class="btn ghost" id="add">+ Parça ekle</button><button class="btn" id="calc">Hesapla</button></div></div><div id="res"></div></div>`;
    $('#fm').onchange = e => { st.mat = e.target.value; store.set('free', st); draw(); };
    view.querySelectorAll('.frow input').forEach(inp => inp.onchange = () => {
      const r = st.rows[inp.dataset.i], f = inp.dataset.f; r[f] = f === 'n' ? inp.value : Math.max(0, num(inp.value) * (f === 'q' ? 1 : 10)); store.set('free', st);
    });
    view.querySelectorAll('.xbtn').forEach(b => b.onclick = () => { st.rows.splice(+b.dataset.x, 1); store.set('free', st); draw(); });
    $('#add').onclick = () => { st.rows.push({ n: 'Parça ' + (st.rows.length + 1), L: 500, W: 300, q: 1 }); store.set('free', st); draw(); };
    $('#calc').onclick = calc;
    if (st.rows.length) calc();
  };
  const calc = () => {
    const m = mat(st.mat), s = getSettings();
    const groups = st.rows.filter(r => r.L > 0 && r.q > 0 && (m.type === 'lumber' || r.W > 0)).map((r, i) => ({
      key: letter(i), name: r.n, mat: st.mat, L: Math.max(r.L, m.type === 'lumber' ? 0 : r.W), W: m.type === 'lumber' ? m.b : Math.min(r.L, r.W), qty: Math.round(r.q), band: 0,
    }));
    const pl = planMaterials(groups)[0];
    let h = '';
    if (!pl) { $('#res').innerHTML = '<div class="empty">Parça ekleyin.</div>'; return; }
    if (pl.kind === 'sheet') {
      h += `<div class="card"><b>${pl.nest.sheets.length} levha</b> ${esc(m.name)} (${fmt(m.sw)}×${fmt(m.sh)} cm) gerekir.</div>`;
      pl.nest.sheets.forEach((sh, i) => { h += `<div class="card sheet"><h4><span>Levha ${i + 1}</span><span class="sub2">kullanım %${Math.round(sh.eff * 100)}</span></h4>${renderSheet(sh, m, s.trim, 'f' + i)}<div class="cutsteps">${sheetCutSteps(sh).map(l => `<div>${l}</div>`).join('')}</div></div>`; });
    } else {
      h += `<div class="card"><b>${pl.nest.bars.length} boy</b> ${esc(m.name)} (${cm(m.len)}) gerekir.${pl.nest.bars.map((b, i) => `<div style="margin:8px 0 2px" class="sub2">Boy ${i + 1} — artan ${cm(m.len - b.used)}</div>${renderBar(b, m)}`).join('')}</div>`;
    }
    if (pl.nest.tooBig.length) h += `<div class="warn">⚠ ${pl.nest.tooBig.map(x => x.key).join(', ')} malzeme ölçüsünden büyük.</div>`;
    h += `<div class="card"><table class="cl">${groups.map(g => `<tr><td><span class="key">${g.key}</span></td><td>${esc(g.name)} ×${g.qty}</td><td class="dim">${fmt(g.L)}${m.type === 'lumber' ? '' : ' × ' + fmt(g.W)}</td></tr>`).join('')}</table></div>`;
    $('#res').innerHTML = h;
  };
  draw();
}

/* ---------- ayarlar ---------- */
function settingsPage() {
  $('#title').textContent = 'Ayarlar';
  const s = getSettings();
  view.innerHTML = `<div class="pad"><div class="card"><h3>Kesim</h3>
    <div class="setrow"><span>Testere payı (kerf)<br><span class="sub2">Daire testere ~0,3–0,4 cm</span></span><input type="text" inputmode="decimal" id="kerf" value="${fmt(s.kerf)}"></div>
    <div class="setrow"><span>Levha kenar payı<br><span class="sub2">Kırık fabrika kenarı için</span></span><input type="text" inputmode="decimal" id="trim" value="${fmt(s.trim)}"></div></div>
    <div class="card"><h3>Malzeme ölçüleri</h3>
    ${Object.keys(MATS).map(k => { const m = mat(k); return m.type === 'sheet'
      ? `<div class="setrow"><span>${esc(m.name)}</span><span class="two"><input type="number" data-k="${k}" data-f="sw" inputmode="decimal" value="${fmt(m.sw)}">×<input type="number" data-k="${k}" data-f="sh" inputmode="decimal" value="${fmt(m.sh)}"></span></div>`
      : `<div class="setrow"><span>${esc(m.name)} boyu</span><input type="number" data-k="${k}" data-f="len" inputmode="decimal" value="${fmt(m.len)}"></div>`; }).join('')}
    </div>
    <div class="card"><h3>Malzeme fiyatları (₺)</h3><p class="sub2" style="margin:0 0 6px">Boş bırakılanlar maliyete katılmaz.</p>
    ${Object.keys(MATS).map(k => `<div class="setrow"><span>${esc(MATS[k].name)}<br><span class="sub2">${MATS[k].type === 'sheet' ? 'levha fiyatı' : 'boy fiyatı'}</span></span><input inputmode="decimal" data-pr="${k}" value="${(s.prices || {})[k] || ''}" placeholder="₺"></div>`).join('')}
    <div class="setrow"><span>PVC kenar bandı<br><span class="sub2">metre fiyatı</span></span><input inputmode="decimal" data-pr="band" value="${(s.prices || {}).band || ''}" placeholder="₺"></div>
    <div class="setrow"><span>Hırdavat götürü<br><span class="sub2">proje başına vida, menteşe vb.</span></span><input inputmode="decimal" data-pr="hw" value="${(s.prices || {}).hw || ''}" placeholder="₺"></div></div>
    <div class="card"><h3>Uygulama güncellemesi</h3>
    <div class="setrow"><span>Yüklü sürüm</span><b id="verInfo">${verText()}</b></div>
    <button class="btn block" id="chkUpd" style="margin-top:10px">Güncellemeleri denetle</button></div>
    <div class="card"><h3>Veriler</h3><button class="btn ghost block" id="rst">Tüm ölçü ve ilerleme kayıtlarını sil</button></div>
    <p class="sub2" style="text-align:center">Kendin Yap · tüm ölçüler cm</p></div>`;
  $('#chkUpd').onclick = () => {
    if (window.Android && Android.checkUpdate) { Android.checkUpdate(); toast('Denetleniyor…'); }
    else toast('Güncelleme yalnızca telefondaki uygulamada çalışır');
  };
  const save = () => saveSettings(s);
  view.querySelectorAll('[data-pr]').forEach(i => i.onchange = () => { s.prices = s.prices || {}; const v = num(i.value); if (v > 0) s.prices[i.dataset.pr] = v; else delete s.prices[i.dataset.pr]; save(); toast('Kaydedildi'); });
  $('#kerf').onchange = e => { s.kerf = Math.max(0, num(e.target.value) * 10); save(); toast('Kaydedildi'); };
  $('#trim').onchange = e => { s.trim = Math.max(0, num(e.target.value) * 10); save(); toast('Kaydedildi'); };
  view.querySelectorAll('[data-k]').forEach(i => i.onchange = () => { s.sizes[i.dataset.k] = s.sizes[i.dataset.k] || {}; s.sizes[i.dataset.k][i.dataset.f] = Math.max(100, num(i.value) * 10); save(); toast('Kaydedildi'); });
  $('#rst').onclick = () => {
    if (!confirm('Kayıtlı tüm ölçüler ve ilerleme silinsin mi?')) return;
    Object.keys(localStorage).filter(k => k.startsWith('ky.') && k !== 'ky.settings').forEach(k => localStorage.removeItem(k));
    toast('Silindi');
  };
}

/* ---------- güncelleme (Android köprüsünden gelir) ---------- */
function appInfo() { try { return window.Android && Android.info ? JSON.parse(Android.info()) : null; } catch (e) { return null; } }
function verText() { const i = appInfo(); return i ? `${i.desktop ? 'Masaüstü' : 'Uygulama'} ${i.native} · İçerik ${i.web}` : 'Tarayıcı önizleme'; }
function banner(html) {
  let b = $('#updBanner');
  if (!b) { b = document.createElement('div'); b.id = 'updBanner'; document.body.appendChild(b); }
  b.innerHTML = html; b.hidden = false;
  return b;
}
window.kyUpdate = function (u) {
  const v = $('#verInfo'); if (v) v.textContent = verText();
  if (u.state === 'updated') {
    toast('Güncellendi ✓ ' + (u.notes || ''));
    setTimeout(() => { if (window.Android && Android.reload) Android.reload(); else location.reload(); }, 1600);
  } else if (u.state === 'apk') {
    const b = banner(`<span>Yeni uygulama sürümü var. İndirip mevcut uygulamanın üstüne kurun.</span><button class="btn" id="apkDl">İndir</button><button class="xbtn" id="apkX">✕</button>`);
    $('#apkDl').onclick = () => { if (u.apkUrl) Android.openUrl(u.apkUrl); };
    $('#apkX').onclick = () => { b.hidden = true; };
  } else if (u.state === 'desktop') {
    const b = banner(`<span>Yeni masaüstü sürümü var. İndirip kurun.</span><button class="btn" id="apkDl">İndir</button><button class="xbtn" id="apkX">✕</button>`);
    $('#apkDl').onclick = () => { if (u.desktopUrl) Android.openUrl(u.desktopUrl); };
    $('#apkX').onclick = () => { b.hidden = true; };
  } else if (u.state === 'none') toast('Uygulama güncel');
  else if (u.state === 'error') toast('Güncelleme denetlenemedi (internet?)');
};

if (window.Android && Android.desktop) document.body.classList.add('desktop');
route();
