/* Kendin Yap — 4. katalog (iç hesap mm) */
'use strict';

/** Eğik düz levha/tahta: yz düzleminde (y,z) merkezli, eğim açısı a (derece, + arkası yüksek), kendi ölçüleri */
function slab(name, m, x, dx, cy, cz, len, th, aDeg, step, extra) {
  return part(name, m, [x, cy - len / 2, cz - th / 2, dx, len, th], step, Object.assign({ rot: { ax: 'x', deg: aDeg }, cutAngle: 0 }, extra || {}));
}
/** Kontrplak bindirme kapak (dış mekan) */
function plyDoors(parts, x0, w, z0, h, n, step) {
  const g = 3, dw = (w - (n + 1) * g) / n;
  for (let k = 0; k < n; k++) parts.push(part('Kapak', KON, [x0 + g + k * (dw + g), -18, z0, dw, 18, h], step, { ex: [0, -220, 0] }));
  return dw;
}

PROJECTS.push(
/* ============================================================ OTURMA */
{
  id: 'sandalye', name: 'Yemek Sandalyesi', cat: 'Oturma', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'Kadron iskeletli, kontrplak oturaklı, dikey çıtalı sırtlıklı sade yemek sandalyesi. Takım halinde yapmak için adedi seç.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Gizli vida (pocket hole) aparatı', 'Eksantrik zımpara'],
  extras: ['Ahşap tutkalı (D3)', 'Poliüretan vernik', 'İsteğe bağlı oturak minderi'],
  params: [
    { id: 'W', label: 'Genişlik', min: 400, max: 500, step: 5, def: 440 },
    { id: 'D', label: 'Derinlik', min: 400, max: 480, step: 5, def: 440 },
    { id: 'SH', label: 'Oturma yüksekliği', min: 420, max: 480, step: 5, def: 450 },
    { id: 'Hb', label: 'Sırt yüksekliği', min: 800, max: 1000, step: 10, def: 880 },
    { id: 'qty', label: 'Adet', min: 1, max: 8, step: 1, def: 1, unit: 'adet' },
  ],
  build(p) {
    const { W, D, SH, Hb, qty } = p, k = 45, za = SH - 18 - 95, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yan çerçeveler', text: `Her yanda 1 ön ayak (${cm(SH - 18)}) + 1 arka dikme (${cm(Hb)}), yan kuşak ve alt bağlantı ile birleşir. Tutkal + gizli vida.`, hw: [[V.a450, 8 * qty]], tip: 'Arka dikmenin ön yüzünü oturak hizasından yukarı 5° rendelersen sırt daha rahat olur.' });
    const s2 = sb.add({ title: 'Ön ve arka kuşaklar', text: 'İki yan çerçeveyi ön ve arka kuşakla birleştir; köşegenleri ölç.', hw: [[V.a450, 8 * qty]] });
    const s3 = sb.add({ title: 'Sırtlık', text: 'Sırt üst kuşağı ve orta kuşağı arka dikmelerin arasına, dikey çıtaları ikisinin arasına yerleştir.', hw: [[V.a440, 10 * qty]] });
    const s4 = sb.add({ title: 'Oturak', text: 'Oturak arka dikmelere kadar uzanır; kenarları yuvarlat, alttan 4 köşebentle bağla.', hw: [[V.lk, 4 * qty], [V.s416, 8 * qty], [V.ayak, 4 * qty]] });
    for (let q = 0; q < qty; q++) {
      const ox = q * (W + 250), M = b => [b[0] + ox, b[1], b[2], b[3], b[4], b[5]];
      [[0, 0, SH - 18, 'Ön ayak'], [W - k, 0, SH - 18, 'Ön ayak'], [0, D - k, Hb, 'Arka dikme'], [W - k, D - k, Hb, 'Arka dikme']].forEach(([x, y, h, nm]) => parts.push(part(nm, L45, M([x, y, 0, k, k, h]), s1)));
      [0, W - 20].forEach(x => {
        parts.push(part('Yan kuşak', A95, M([x, k, za, 20, D - 2 * k, 95]), s1, { ex: [x ? 120 : -120, 0, 0] }));
        parts.push(part('Alt bağlantı', C45, M([x, k, 150, 20, D - 2 * k, 45]), s1, { ex: [x ? 120 : -120, 0, 0] }));
      });
      parts.push(part('Ön / arka kuşak', A95, M([k, 0, za, W - 2 * k, 20, 95]), s2, { ex: [0, -140, 0] }));
      parts.push(part('Ön / arka kuşak', A95, M([k, D - 20, za, W - 2 * k, 20, 95]), s2, { ex: [0, 140, 0] }));
      const yb = D - 32, z0 = SH + 120;
      parts.push(part('Sırt üst kuşağı', A95, M([k, yb, Hb - 95, W - 2 * k, 20, 95]), s3, { ex: [0, 120, 0] }));
      parts.push(part('Sırt orta kuşağı', C45, M([k, yb, z0, W - 2 * k, 20, 45]), s3, { ex: [0, 120, 0] }));
      const nv = 3, gv = (W - 2 * k - nv * 45) / (nv + 1);
      for (let i = 0; i < nv; i++) parts.push(part('Sırt çıtası', C45, M([k + gv + i * (45 + gv), yb, z0 + 45, 45, 20, Hb - 95 - z0 - 45]), s3, { ex: [0, 160, 0] }));
      parts.push(part('Oturak', KON, M([0, 0, SH - 18, W, D - k, 18]), s4, { ex: [0, 0, 160] }));
    }
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'adirondack', name: 'Adirondack Bahçe Koltuğu', cat: 'Bahçe & Balkon', level: 3, time: '1 gün', src: 'populer',
  desc: 'Geniş kolçaklı, geriye yatık sırtlı ikonik bahçe koltuğu. Eğik oturak kirişleri ve sırt lataları açılı kesimle hazırlanır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Dekupaj testere', 'Açı ölçer'],
  extras: ['Dış cephe ahşap koruyucu', 'Galvaniz vida'],
  params: [{ id: 'W', label: 'Genişlik', min: 640, max: 800, step: 10, def: 700 }],
  build(p) {
    const { W } = p, parts = [], sb = stepper();
    const y0 = 0, z0 = 400, y1 = 940, z1 = 10, len = Math.hypot(y1 - y0, z1 - z0), dy = (y1 - y0) / len, dz = (z1 - z0) / len, ny = -dz, nz = dy;
    const slope = Math.atan2(z1 - z0, y1 - y0) * 180 / Math.PI, at = (s, h) => [y0 + dy * s + ny * h, z0 + dz * s + nz * h];
    const s1 = sb.add({ title: 'Oturak kirişleri', text: `İki kirişin arka ucunu yere düz basacak, ön ucunu ön kuşağa dayanacak şekilde kes. Kirişler arkaya ${Math.round(-slope)}° iner.`, hw: [] });
    [60, W - 105].forEach(x => parts.push(strutX('Oturak kirişi', K95, x, 45, y0, z0, y1, z1, 95, s1)));
    const s2 = sb.add({ title: 'Ön ayaklar ve ön kuşak', text: 'Ön ayakları kirişlerin dışına, ön kuşağı ayakların ön yüzüne vidala.', hw: [[V.a570, 8], [V.a450, 4]] });
    parts.push(part('Ön ayak', K95, [15, 60, 0, 45, 95, 580], s2, { ex: [-100, 0, 0] }));
    parts.push(part('Ön ayak', K95, [W - 60, 60, 0, 45, 95, 580], s2, { ex: [100, 0, 0] }));
    parts.push(part('Ön kuşak', A95, [15, 40, 325, W - 30, 20, 95], s2, { ex: [0, -120, 0] }));
    const s3 = sb.add({ title: 'Oturak lataları', text: 'Lataları ön ayakların arasından başlayarak kirişlerin üst yüzüne 1 cm aralıkla vidala; ilk lata ön kuşağın üstüne gelir.', hw: [[V.a440, 24]] });
    for (let i = 0; i < 6; i++) { const [cy, cz] = at(60 + i * 105, 57.5); parts.push(slab('Oturak latası', A95, 60, W - 120, cy, cz, 95, 20, slope, s3, { ex: [0, 0, 120] })); }
    const sB = 645, hu = (580 - z0 - dz * (sB + 10)) / nz - 47.5, dik = slope + 90;
    const s4 = sb.add({ title: 'Sırt kuşakları ve lataları', text: `Alt kadronu kirişlerin üstüne, son oturak latasının 5,5 cm arkasına vidala. 4 sırt latasını oturağa dik (${Math.round(-slope)}° geriye yatık) olarak kadronun önüne, üst kuşağı da lataların arkasına bağla. Lataların üst uçlarını yay şeklinde kesebilirsin.`, hw: [[V.a450, 6], [V.a440, 16]] });
    { const [cy, cz] = at(sB + 32.5, 70); parts.push(slab('Alt sırt kadronu', L45, 60, W - 120, cy, cz, 45, 45, slope, s4, { ex: [0, 140, 0] })); }
    { const [cy, cz] = at(sB + 20, hu); parts.push(slab('Üst sırt kuşağı', A95, 0, W, cy, cz, 95, 20, dik, s4, { ex: [0, 140, 0], note: `Üst kenar ${Math.round(-slope)}° pahlı` })); }
    const nsl = 4, gsl = 12, wsl = nsl * 95 + (nsl - 1) * gsl, xs = W / 2 - wsl / 2;
    for (let i = 0; i < nsl; i++) { const [cy, cz] = at(sB, 47.5 + 380); parts.push(slab('Sırt latası', A95, xs + i * (95 + gsl), 95, cy, cz, 760, 20, dik, s4, { ex: [0, 120, 40] })); }
    const s5 = sb.add({ title: 'Kolçaklar', text: 'Kolçakları ön ayakların ve üst sırt kuşağının üzerine vidala; ön uçlarını yuvarlat.', hw: [[V.a450, 8]] });
    const kl = Math.round(at(sB + 30, hu + 47.5)[0]) + 40;
    [-50, W - 90].forEach(x => parts.push(part('Kolçak', T140, [x, -20, 580, 140, kl, 20], s5, { ex: [0, 0, 140] })));
    sb.add({ title: 'Koruma', text: 'Tüm kenarları yuvarlat, 2 kat dış cephe koruyucu sür.', hw: [[V.ayak, 4]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'sezlong', name: 'Bahçe Şezlongu', cat: 'Bahçe & Balkon', level: 3, time: '1 gün', src: 'ozel',
  desc: 'Latalı, 45° yatık sırtlıklı güneşlenme şezlongu. Baş tarafına tekerlek takılırsa kolay taşınır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer'],
  extras: ['Dış cephe ahşap koruyucu', 'Galvaniz vida', 'Şezlong minderi (isteğe bağlı)'],
  params: [
    { id: 'L', label: 'Boy', min: 1800, max: 2100, step: 10, def: 1950 },
    { id: 'W', label: 'Genişlik', min: 600, max: 800, step: 10, def: 680 },
  ],
  build(p) {
    const { L, W } = p, zr = 280, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Ana çerçeve ve ayaklar', text: 'İki uzun kirişi dört ayağa bağla; ayaklar kirişlerin içinde kalır. Ayak ucu kuşakları ile kare yap.', hw: [[V.a570, 16]] });
    parts.push(part('Uzun kiriş', K95, [0, 0, zr, 45, L, 95], s1, { ex: [-120, 0, 0] }));
    parts.push(part('Uzun kiriş', K95, [W - 45, 0, zr, 45, L, 95], s1, { ex: [120, 0, 0] }));
    [[45, 80], [W - 90, 80], [45, L - 175], [W - 90, L - 175]].forEach(([x, y]) => parts.push(part('Ayak', K95, [x, y, 0, 45, 95, zr + 95], s1)));
    parts.push(part('Uç kuşağı', K95, [45, 0, zr, W - 90, 45, 95], s1, { ex: [0, -120, 0] }));
    parts.push(part('Uç kuşağı', K95, [45, L - 45, zr, W - 90, 45, 95], s1, { ex: [0, 120, 0] }));
    const ns = Math.floor((L - 760) / 110), s2 = sb.add({ title: 'Oturak lataları', text: `Ayak tarafından başlayarak ${ns} latayı 1,5 cm aralıkla kirişlere vidala.`, hw: [[V.a440, ns * 4]] });
    for (let i = 0; i < ns; i++) parts.push(part('Lata', A95, [0, 20 + i * 110, zr + 95, W, 95, 20], s2, { ex: [0, 0, 120] }));
    const yb = L - 720, zb = zr + 47, bl = 690, a = 45 * Math.PI / 180, y2 = yb + bl * Math.cos(a), z2 = zb + bl * Math.sin(a), yd = L - 130, td = (yd - yb - (zr + 95 - zb)) / 2;
    const s3 = sb.add({ title: 'Sırtlık çerçevesi', text: 'Sırt kirişlerinin alt ucunu uzun kirişlerin iç yüzüne cıvatala; kiriş 45° yukarı çıkar. Destek ayağının alt ucunu 45° kes, arka ayağın tepesine oturt; üst ucu sırt kirişine dik dayanır. Desteği iki uçtan vidala.', hw: [['Bijon cıvata M8×100 + somun', 4], [V.a570, 8]] });
    [45, W - 90].forEach(x => {
      parts.push(strutX('Sırt kirişi', L45, x, 45, yb, zb, y2, z2, 45, s3, { bos: 'a', ex: [0, 0, 80] }));
      parts.push(strutX('Sırt desteği', L45, x, 45, yd, zr + 95, yd - td, zr + 95 + td, 45, s3));
    });
    const s4 = sb.add({ title: 'Sırt lataları', text: 'Sırt lataları sırt kirişlerine 1,2 cm aralıkla vidalanır.', hw: [[V.a440, 24]] });
    for (let i = 0; i < 6; i++) {
      const s = 105 + i * 107, cy = yb + Math.cos(a) * s - Math.sin(a) * 32.5, cz = zb + Math.sin(a) * s + Math.cos(a) * 32.5;
      parts.push(slab('Sırt latası', A95, 0, W, cy, cz, 95, 20, 45, s4, { ex: [0, 0, 120] }));
    }
    sb.add({ title: 'Tekerlek ve koruma', text: 'İstersen baş tarafındaki ayaklara iki küçük tekerlek tak. Tüm yüzeylere dış cephe koruyucu sür.', hw: [['Tekerlek 100 mm (dingilli)', 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'bar-masasi', name: 'Yüksek Bar Masası', cat: 'Mutfak', level: 1, time: '3 saat', src: 'populer',
  desc: 'Bar taburesi yüksekliğinde ayaklı masa. Alt kuşaklar ayak dayama yeri olur. (Uygun tabure: Ahşap Tabure projesinde yüksekliği 75 cm yap.)',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Vernik'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 900, max: 1600, step: 10, def: 1200 },
    { id: 'Wd', label: 'Genişlik', min: 450, max: 750, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 1000, max: 1100, step: 10, def: 1050 },
  ],
  build(p) {
    const r = tableFrame(p, { legMat: L70, k: 70, i: 30, shelves: [300] });
    const s = r.steps.find(x => x.title.includes('Alt rafı'));
    if (s) { s.title = 'Ayak dayama ve alt raf'; s.text += ' Bu raf aynı zamanda ayak dayama yeridir.'; }
    return r;
  },
},
/* ============================================================ SALON & RAF */
{
  id: 'kapakli-kitaplik', name: 'Alt Kapaklı Kitaplık', cat: 'Salon', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Altta kapaklı dolap, üstte açık raflı klasik kitaplık. Kapak arkası dağınıklığı gizler.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1000, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 1600, max: 2200, step: 10, def: 2000 },
    { id: 'D', label: 'Derinlik', min: 280, max: 400, step: 10, def: 330 },
    { id: 'n', label: 'Üst raf', min: 2, max: 5, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n } = p, B = 70, iw = W - 2 * T, zd = 800, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Gövde', text: `Taban ${cm(B)}, dolap üst rafı ${cm(zd)} yüksekte (sabit). Üst tabla yanların arasında.`, hw: [[V.s450, 18]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [160, 0, 0], band: H }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Dolap üst rafı', MDF, [T, 0, zd, iw, D, T], s1, { band: iw }));
    parts.push(part('Üst tabla', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 180], band: iw }));
    const gap = (H - T - zd - T - n * T) / (n + 1);
    const s2 = sb.add({ title: 'Raflar', text: `Üstte ${n} açık raf (aralık ${cm(gap)}), dolap içinde 1 raf.`, hw: [[V.pim, (n + 1) * 4]] });
    for (let k = 0; k < n; k++) parts.push(part('Raf', MDF, [T, 0, zd + T + gap * (k + 1) + T * k, iw, D - 10, T], s2, { ex: [0, -220, 0], band: iw }));
    parts.push(part('Dolap rafı', MDF, [T, 0, (B + T + zd) / 2 - T / 2, iw, D - 20, T], s2, { ex: [0, -220, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitle, arkalığı çivile.', hw: [[V.civi, Math.round((2 * (W + H) + (n + 2) * W) / 100)]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 220, 0] }));
    const s4 = sb.add({ title: 'Kapaklar', text: 'İki kapak bazanın üstünden dolap üst rafının üst kenarına kadar.', hw: [] });
    sb.steps[s4 - 1].hw = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: zd + T - B - 4, n: 2, step: s4 }).hw;
    sb.add({ title: 'Duvara sabitle', text: 'Üstten duvara bağla.', hw: [[V.devr, 1], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: gap < 220 ? ['Raf arası ' + cm(gap) + '; kitaplar için dar.'] : [] };
  },
},
{
  id: 'tv-duvar-paneli', name: 'Çıtalı TV Duvar Paneli', cat: 'Salon', level: 2, time: '1 gün', src: 'ozel',
  desc: 'Dikey çıtalı (lambri görünümlü) duvar paneli ve önünde gizli bağlantılı asma TV konsolu. Kablolar panel arkasından iner.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi', 'Darbeli matkap', 'Gönye testere'],
  extras: ['Ahşap tutkalı (D3)', 'Çıtalar için vernik / boya', 'Kablo kanalı'],
  params: [
    { id: 'W', label: 'Panel genişliği', min: 1000, max: 2700, step: 10, def: 1800 },
    { id: 'H', label: 'Panel yüksekliği', min: 1000, max: 2050, step: 10, def: 1600 },
    { id: 'gap', label: 'Çıta aralığı', min: 10, max: 60, step: 5, def: 25 },
    { id: 'Wc', label: 'Konsol genişliği', min: 800, max: 2000, step: 10, def: 1400 },
  ],
  build(p) {
    const { W, H, gap } = p, Wc = Math.min(p.Wc, W), Dc = 350, hc = 160, zc = 420, x0 = (W - Wc) / 2, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Arka paneli duvara bağla', text: 'Arka paneli su terazisiyle hizala, 40 cm\'de bir dübelle duvara bağla. TV kablosu için panelde 60 mm delik aç.', hw: [[V.dubel, Math.ceil(W / 400 + 1) * 3]] });
    parts.push(part('Arka panel', MDF, [0, 40, 0, W, T, H], s1, { band: 2 * (W + H) }));
    const nc = Math.floor((W + gap) / (45 + gap)), g2 = (W - nc * 45) / (nc - 1);
    const s2 = sb.add({ title: 'Dikey çıtalar', text: `${nc} çıtayı ${cm(g2)} aralıkla tutkal + kısa vida ile panele yapıştır. Aralık için ${cm(g2)} kalınlığında takoz kullan.`, hw: [[V.s416, nc * 4]], tip: 'Çıtaları panele takmadan önce boya/verniklersen aralara fırça girmez sorunu olmaz.' });
    for (let i = 0; i < nc; i++) parts.push(part('Çıta', C45, [i * (45 + g2), 20, 0, 45, 20, H], s2, { ex: [0, -140, 0] }));
    const s3 = sb.add({ title: 'Gizli kadron', text: `Konsol yüksekliğinde (yerden ${cm(zc)}) gizli kadronu çıtaların üzerinden panele ve duvara vidala.`, hw: [[V.a570, Math.ceil(Wc / 300)]] });
    parts.push(part('Gizli kadron', L45, [x0 + T, -25, zc + T, Wc - 2 * T, 45, 45], s3));
    const s4 = sb.add({ title: 'Asma konsol', text: 'Konsolun alt, ön ve uç parçalarını topla, kadronun üzerine geçir ve alttan vidala; üst tablayı en son kapat.', hw: [[V.s450, Math.ceil(Wc / 150) * 2 + 8]] });
    const yb = 20 - Dc;
    parts.push(part('Konsol alt/üst', MDF, [x0, yb, zc, Wc, Dc, T], s4, { ex: [0, -160, -60], band: Wc + 2 * Dc }));
    parts.push(part('Konsol alt/üst', MDF, [x0, yb, zc + hc - T, Wc, Dc, T], s4, { ex: [0, -160, 120], band: Wc + 2 * Dc }));
    parts.push(part('Konsol önü', MDF, [x0, yb, zc + T, Wc, T, hc - 2 * T], s4, { ex: [0, -240, 0], band: Wc }));
    parts.push(part('Konsol ucu', MDF, [x0, yb + T, zc + T, T, Dc - T, hc - 2 * T], s4, { ex: [-140, -160, 0], band: Dc }));
    parts.push(part('Konsol ucu', MDF, [x0 + Wc - T, yb + T, zc + T, T, Dc - T, hc - 2 * T], s4, { ex: [140, -160, 0], band: Dc }));
    return { parts, steps: sb.steps, warnings: W > 2800 ? ['Panel levha boyundan uzun; iki parça birleştirin.'] : [] };
  },
},
{
  id: 'kose-raf', name: 'Köşe Rafı', cat: 'Raf & Depolama', level: 1, time: '2 saat', src: 'ozel',
  desc: 'Boş duvar köşesini değerlendiren iki yanlı köşe rafı. Rafların ön köşesi istenirse çapraz kesilir.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'S', label: 'Kol ölçüsü', min: 250, max: 450, step: 10, def: 330 },
    { id: 'H', label: 'Yükseklik', min: 500, max: 1900, step: 10, def: 1200 },
    { id: 'n', label: 'Raf', min: 2, max: 7, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { S, H, n } = p, w = S - T, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'İki yanı birleştir', text: 'Sırt yanı sol yanın kenarına dayanır; L şeklinde birleştir.', hw: [[V.s450, Math.ceil(H / 200)]] });
    parts.push(part('Sol yan', MDF, [0, 0, 0, T, S, H], s1, { ex: [-140, 0, 0], band: H }));
    parts.push(part('Sırt yanı', MDF, [T, S - T, 0, w, T, H], s1, { ex: [0, 140, 0], band: H }));
    const gap = (H - n * T) / (n - 1);
    const s2 = sb.add({ title: 'Raflar', text: `${n} rafı eşit aralıkla (${cm(gap)}) yanlara vidala. İstersen rafların ön köşesini çapraz kesip üçgen yap.`, hw: [[V.s450, n * 4]] });
    for (let k = 0; k < n; k++) parts.push(part('Raf', MDF, [T, 0, k * (gap + T), w, w, T], s2, { ex: [0, -160, 0], band: 2 * w, note: 'İsteğe bağlı ön köşe çapraz kesim' }));
    sb.add({ title: 'Duvara sabitle', text: 'İki yandan duvara L köşebentle bağla.', hw: [[V.lk, 2], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'tezgah-ustu-raf', name: 'Tezgah Üstü İki Katlı Raf', cat: 'Mutfak', level: 1, time: '1–2 saat', src: 'ozel',
  desc: 'Mutfak tezgahında kahve makinesi, baharat ve kupalar için iki katlı raf; üst tablanın altına fincan kancası takılır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 400, max: 1000, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 300, max: 550, step: 10, def: 420 },
    { id: 'D', label: 'Derinlik', min: 180, max: 320, step: 10, def: 250 },
  ],
  build(p) {
    const { W, H, D } = p, iw = W - 2 * T, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yanlar ve raflar', text: `Orta rafı ${cm(H / 2)} yüksekliğe, üst tablayı yanların arasına vidala; arkaya kuşak.`, hw: [[V.s450, 12]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-120, 0, 0], band: H + D }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [120, 0, 0], band: H + D }));
    parts.push(part('Orta raf', MDF, [T, 0, Math.round(H / 2) - T, iw, D, T], s1, { ex: [0, -160, 0], band: iw }));
    parts.push(part('Üst tabla', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 140], band: iw }));
    parts.push(part('Arka kuşak', MDF, [T, D - T, H - T - 80, iw, T, 80], s1, { ex: [0, 140, 0] }));
    sb.add({ title: 'Kancalar ve ayaklar', text: 'Üst tablanın altına fincan kancalarını vidala, alta keçe ayak.', hw: [['Fincan kancası', Math.floor(iw / 90)], [V.ayak, 4]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ ÇALIŞMA */
{
  id: 'cekmeceli-masa', name: 'Çekmeceli Çalışma Masası', cat: 'Çalışma Odası', level: 3, time: '1 gün', src: 'populer',
  desc: 'Sağda 3 çekmeceli keson, solda yan panelli çalışma masası. Ön perde masanın sallanmasını önler.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Ray montaj takozları'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 1100, max: 1800, step: 10, def: 1400 },
    { id: 'D', label: 'Derinlik', min: 550, max: 750, step: 10, def: 650 },
    { id: 'H', label: 'Yükseklik', min: 720, max: 780, step: 5, def: 750 },
    { id: 'n', label: 'Çekmece', min: 2, max: 4, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { W, D, H, n } = p, h = H - T, kw = 420, kx = W - kw, B = 60, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Keson gövdesi', text: `Keson genişliği ${cm(kw)}. İki yan, ${cm(B)} yükseklikte taban ve baza.`, hw: [[V.s450, 10]] });
    parts.push(part('Keson yanı', MDF, [kx, 0, 0, T, D, h], s1, { ex: [-140, 0, 0], band: h }));
    parts.push(part('Keson yanı', MDF, [W - T, 0, 0, T, D, h], s1, { ex: [140, 0, 0], band: h }));
    parts.push(part('Keson tabanı', MDF, [kx + T, 0, B, kw - 2 * T, D, T], s1, { band: kw - 2 * T }));
    parts.push(part('Baza', MDF, [kx + T, 0, 0, kw - 2 * T, T, B], s1, { ex: [0, -120, 0] }));
    const s2 = sb.add({ title: 'Sol yan ve ön perde', text: 'Sol yan paneli dik tut; ön perdeyi sol yan ile keson arasına, arkadan 6 cm içeride vidala.', hw: [[V.s450, 8]] });
    parts.push(part('Sol yan', MDF, [0, 0, 0, T, D, h], s2, { ex: [-160, 0, 0], band: h + D }));
    parts.push(part('Ön perde', MDF, [T, D - 60 - T, h - 400, kx - T, T, 400], s2, { ex: [0, 200, 0], band: kx - T }));
    const s3 = sb.add({ title: 'Keson arkalığı ve tabla', text: 'Keson arkalığını çivile, tablayı içeriden köşebentlerle bağla.', hw: [[V.civi, 24], [V.lk, 8], [V.s416, 16]], yaw: 145 });
    parts.push(part('Keson arkalığı', ARK, [kx, D, 0, kw, 3, h], s3, { ex: [0, 200, 0] }));
    parts.push(part('Tabla', MDF, [0, 0, h, W, D + 3, T], s3, { ex: [0, 0, 220], band: 2 * W + 2 * D }));
    const sBox = sb.add({ title: 'Çekmece kutuları', text: '', hw: [] }), sFr = sb.add({ title: 'Raylar ve klapalar', text: '', hw: [] });
    const iw = kw - 2 * T, z0 = B + T, z1 = h, fh = (z1 - z0 - (n + 1) * 3) / n;
    let info;
    for (let k = 0; k < n; k++) info = addDrawer(parts, { x0: kx + T, iw, zf: z0 + 3 + k * (fh + 3), fh, D, sBox, sFront: sFr });
    sb.steps[sBox - 1].text = `${n} kutu, her biri ${cm(info.bw)} × ${cm(info.Ls)} × ${cm(info.bh)}.`; sb.steps[sBox - 1].hw = [[V.s450, n * 8], [V.civi, n * 14]];
    sb.steps[sFr - 1].text = 'Rayları alttan başlayarak takozla hizala, klapaları 3 mm aralıkla bağla.'; sb.steps[sFr - 1].hw = [[`Teleskopik çekmece rayı ${cm(info.Ls)} (çift)`, n], [V.s416, n * 12], [V.kulp, n]];
    return { parts, steps: sb.steps, warnings: kx - T > 1300 ? ['Diz boşluğu 130 cm üstü; tabla ortada esneyebilir.'] : [] };
  },
},
{
  id: 'katlanir-masa', ayri: 'Üst duvar kirişi|TAŞIYOR Destek kolu', name: 'Duvara Katlanır Balkon Masası', cat: 'Bahçe & Balkon', level: 2, time: '3 saat', src: 'populer',
  desc: 'Dar balkonlar için duvara monte, menteşeli açılır-kapanır masa. Kapatınca duvarda 6 cm yer kaplar.',
  tools: [...BASE_TOOLS, 'Daire testere', 'Darbeli matkap', 'Su terazisi'],
  extras: ['Dış cephe vernik', 'Paslanmaz vida'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1200, step: 10, def: 800 },
    { id: 'D', label: 'Derinlik', min: 350, max: 600, step: 10, def: 450 },
    { id: 'H', label: 'Masa yüksekliği', min: 720, max: 1050, step: 5, def: 750 },
  ],
  build(p) {
    const { W, D, H } = p, zt = H - 18, zl = zt - 480, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Duvar kirişleri', text: `Üst kirişi yerden ${cm(zt - 95)}, alt kirişi ${cm(zl)} yüksekliğe su terazisiyle duvara bağla (her 30 cm'de dübel).`, hw: [[V.dubel, Math.ceil(W / 300 + 1) * 2]] });
    parts.push(part('Üst duvar kirişi', K95, [0, D, zt - 95, W, 45, 95], s1));
    parts.push(part('Alt duvar kirişi', K95, [0, D, zl, W, 45, 95], s1));
    const s2 = sb.add({ title: 'Tabla ve menteşe', text: 'Tablayı üst kirişe piyano menteşe ile bağla; tabla aşağı katlanınca duvara yaslanır.', hw: [[`Piyano menteşe ${cm(W)}`, 1]] });
    parts.push(part('Tabla', KON, [0, 0, zt, W, D, 18], s2, { ex: [0, 0, 160] }));
    const s3 = sb.add({ title: 'Katlanır destek kolları', text: 'İki destek kolunu alt kirişe küçük menteşelerle bağla. Masa açıkken kollar çapraz tablayı taşır, kapatırken içeri katlanır.', hw: [['Küçük menteşe', 2], ['Tabla kilit mandalı', 2]], tip: 'Kolun tabla altındaki ucuna küçük bir takoz yapıştır; kol yerinden kaymaz.' });
    [80, W - 125].forEach(x => parts.push(strutX('Destek kolu', L45, x, 45, D + 17, zl + 95, D - 300, zt - 2, 45, s3)));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ ANTRE */
{
  id: 'antre-seti', name: 'Banklı Antre Askılık Seti', cat: 'Antre', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'Oturma bankı, altında ayakkabı rafı, arkasında askı panosu ve üstte şapka rafı olan tek parça antre ünitesi (hall tree).',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 700, max: 1400, step: 10, def: 1000 },
    { id: 'H', label: 'Yükseklik', min: 1600, max: 2100, step: 10, def: 1850 },
    { id: 'D', label: 'Derinlik', min: 330, max: 450, step: 10, def: 380 },
  ],
  build(p) {
    const { W, H, D } = p, iw = W - 2 * T, B = 80, zs = 450, parts = [], sb = stepper();
    const hooks = Math.max(3, Math.round(iw / 160));
    const s1 = sb.add({ title: 'Yanlar, oturak ve ayakkabı rafı', text: `Ayakkabı rafı yerden ${cm(B)}, oturak üst yüzü ${cm(zs)}.`, hw: [[V.s450, 14]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [160, 0, 0], band: H }));
    parts.push(part('Ayakkabı rafı', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Oturak', MDF, [T, 0, zs - T, iw, D, T], s1, { ex: [0, -200, 0], band: iw }));
    const s2 = sb.add({ title: 'Askı panosu ve üst raf', text: 'Askı panosu oturağın üstünden tepe tablaya kadar arkada; üst tabla şapka rafı olur.', hw: [[V.s450, 12]] });
    parts.push(part('Askı panosu', MDF, [T, D - T, zs, iw, T, H - zs - T], s2, { ex: [0, 200, 0] }));
    parts.push(part('Üst tabla', MDF, [T, 0, H - T, iw, D, T], s2, { ex: [0, 0, 180], band: iw }));
    parts.push(part('Şapka rafı alt kuşağı', MDF, [T, 0, H - T - 100, iw, T, 100], s2, { ex: [0, -160, 0], band: iw }));
    sb.add({ title: 'Kancalar ve sabitleme', text: `${hooks} kancayı oturağın ${cm(1100)} üstüne (yerden ~155 cm) diz. Üniteyi üstten duvara bağla — yüklü askılar öne devirebilir.`, hw: [['Askı kancası', hooks], [V.devr, 1], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ BAHÇE */
{
  id: 'alet-dolabi', name: 'Bahçe / Balkon Alet Dolabı', cat: 'Bahçe & Balkon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Tek eğimli çatılı, kapaklı, raflı dış mekan dolabı. Kızaklar üzerinde durur, zemin nemini almaz.',
  tools: [...BASE_TOOLS, 'Daire testere + kılavuz', 'Açı ölçer', ...D_TOOLS],
  extras: ['Dış cephe boyası / koruyucu', 'Çatı membranı', 'Kapı mandalı + asma kilit'],
  params: [
    { id: 'W', label: 'Genişlik', min: 700, max: 1200, step: 10, def: 1000 },
    { id: 'D', label: 'Derinlik', min: 400, max: 700, step: 10, def: 550 },
    { id: 'H', label: 'Ön yükseklik', min: 1400, max: 2000, step: 10, def: 1800 },
    { id: 'n', label: 'Raf', min: 1, max: 4, step: 1, def: 2, unit: 'adet' },
  ],
  build(p) {
    const { W, D, H, n } = p, Hb = H - Math.round(D * 0.25), t = 18, zf = 95 + t, parts = [], sb = stepper();
    const ang = Math.round(Math.atan((H - Hb) / D) * 180 / Math.PI);
    const s1 = sb.add({ title: 'Kızaklar ve taban', text: 'Kızakları zemine paralel koy (taş ya da beton blok üstüne), tabanı üstlerine vidala.', hw: [[V.a450, 8]] });
    parts.push(part('Kızak', K95, [60, 0, 0, 45, D, 95], s1));
    parts.push(part('Kızak', K95, [W - 105, 0, 0, 45, D, 95], s1));
    parts.push(part('Taban', KON, [0, 0, 95, W, D, t], s1, { ex: [0, 0, -60] }));
    const s2 = sb.add({ title: 'Yan ve arka duvarlar', text: `Yan duvarların üst kenarını önden arkaya ${cm(H - Hb)} düşecek şekilde (${ang}°) kes. Yanları ve arkayı tabana vidala.`, hw: [[V.a450, 24]] });
    const cz = y => H - (H - Hb) * y / D;
    parts.push(slopeTop('Yan duvar', KON, [0, 0, zf, t, D], cz, s2, { ex: [-160, 0, 0], note: `Üst kenar ${ang}° eğimli kesilir` }));
    parts.push(slopeTop('Yan duvar', KON, [W - t, 0, zf, t, D], cz, s2, { ex: [160, 0, 0], note: `Üst kenar ${ang}° eğimli kesilir` }));
    parts.push(part('Arka duvar', KON, [t, D - t, zf, W - 2 * t, t, Hb - zf], s2, { ex: [0, 200, 0] }));
    parts.push(part('Ön üst kuşak', KON, [t, 0, H - 120, W - 2 * t, t, Math.floor(cz(t) - H + 120)], s2, { ex: [0, -160, 0] }));
    const gap = (H - 120 - zf - n * t) / (n + 1);
    const s3 = sb.add({ title: 'Raflar', text: `${n} raf, aralık ${cm(gap)}; yanlara çıta taşıyıcılarla bağla.`, hw: [[V.a440, n * 6]] });
    for (let k = 0; k < n; k++) parts.push(part('Raf', KON, [t, 20, zf + gap * (k + 1) + t * k, W - 2 * t, D - t - 20, t], s3, { ex: [0, -240, 0] }));
    const s4 = sb.add({ title: 'Çatı', text: 'Çatı her yönden 6 cm taşar; üzerine membran kapla, kenarları kıvırıp zımbala.', hw: [[V.a450, 12], ['Çatı membranı', 1]] });
    parts.push(roofPanel('Çatı', KON, -60, W + 120, 0, H, D, Hb, 60, 60, t, s4, { cutAngle: 0, ex: [0, 0, 220] }));
    const s5 = sb.add({ title: 'Kapaklar', text: 'İki kapağı ön tarafa dış mekan menteşesiyle tak; ortaya mandal ve asma kilit.', hw: [['Dış mekan menteşesi (paslanmaz)', 6], ['Kapı mandalı + asma kilit', 1]] });
    plyDoors(parts, 0, W, zf + 2, H - 120 - zf - 4, 2, s5);
    sb.add({ title: 'Boya', text: 'Tüm kontrplak kenarlarını ve yüzeyleri 2 kat dış cephe boyasıyla kapat; kenarlar su çekmesin.', hw: [] });
    return { parts, steps: sb.steps, warnings: H > 2440 ? ['Yan duvar kontrplak boyundan uzun.'] : [] };
  },
},
{
  id: 'kopek-kulubesi', name: 'Köpek Kulübesi', cat: 'Bahçe & Balkon', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Yerden yükseltilmiş tabanlı, tek eğimli çatılı köpek kulübesi. Ölçüleri köpeğin boyuna göre ayarla.',
  tools: [...BASE_TOOLS, 'Daire testere', 'Dekupaj testere', 'Açı ölçer'],
  extras: ['Dış cephe boyası (zehirsiz)', 'Çatı membranı / shingle'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1100, step: 10, def: 900 },
    { id: 'D', label: 'Derinlik', min: 600, max: 1000, step: 10, def: 800 },
    { id: 'H', label: 'Ön yükseklik', min: 600, max: 1000, step: 10, def: 800 },
  ],
  build(p) {
    const { W, D, H } = p, Hb = H - 150, t = 18, zf = 45 + t, parts = [], sb = stepper();
    const ang = Math.round(Math.atan(150 / D) * 180 / Math.PI), dw = Math.round(W * 0.4 / 10) * 10, dh = Math.round(H * 0.6 / 10) * 10;
    const s1 = sb.add({ title: 'Kızaklar ve taban', text: 'Taban kızaklar üzerinde yerden yükseltilir; altından hava geçer, nem çekmez.', hw: [[V.a450, 8]] });
    parts.push(part('Kızak', L45, [60, 0, 0, 45, D, 45], s1));
    parts.push(part('Kızak', L45, [W - 105, 0, 0, 45, D, 45], s1));
    parts.push(part('Taban', KON, [0, 0, 45, W, D, t], s1));
    const s2 = sb.add({ title: 'Duvarlar', text: `Ön duvarda ${cm(dw)} × ${cm(dh)} kapı boşluğunu dekupajla kes (köşeleri yuvarlat). Yan duvarların üstünü ${ang}° eğimli kes.`, hw: [[V.a450, 24]], tip: 'Kapı boşluğu köpeğin omuz yüksekliğinin ~3/4\'ü olmalı; içerisi ise ayakta rahat dönebileceği kadar.' });
    const cz = y => H - 150 * y / D;
    parts.push(part('Ön duvar', KON, [0, 0, zf, W, t, Math.floor(cz(t) - zf)], s2, { ex: [0, -160, 0], note: `Kapı boşluğu ${cm(dw)}×${cm(dh)}` }));
    parts.push(part('Arka duvar', KON, [0, D - t, zf, W, t, Hb - zf], s2, { ex: [0, 160, 0] }));
    parts.push(slopeTop('Yan duvar', KON, [0, t, zf, t, D - 2 * t], cz, s2, { ex: [-140, 0, 0], note: `Üst kenar ${ang}° eğimli kesilir` }));
    parts.push(slopeTop('Yan duvar', KON, [W - t, t, zf, t, D - 2 * t], cz, s2, { ex: [140, 0, 0], note: `Üst kenar ${ang}° eğimli kesilir` }));
    const s3 = sb.add({ title: 'Çatı', text: 'Çatıyı önden 10 cm taşırarak vidala, üstünü membran/shingle ile kapla. Temizlik için çatıyı menteşeli de yapabilirsin.', hw: [[V.a450, 10], ['Çatı membranı', 1]] });
    parts.push(roofPanel('Çatı', KON, -40, W + 80, 0, H, D, Hb, 100, 40, t, s3, { cutAngle: 0, ex: [0, 0, 200] }));
    sb.add({ title: 'Boya', text: 'Yalnızca dış yüzeyleri zehirsiz dış cephe boyasıyla boya; içeriye köpek yatağı koy.', hw: [] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'dikey-bahce', name: 'Dikey Bahçe Paneli', cat: 'Bahçe & Balkon', level: 1, time: '3 saat', src: 'ozel',
  desc: 'Duvara yaslanan ya da vidalanan, üst üste sıralı saksı oluklu panel. Küçük balkonda maydanoz, nane, çilek yetiştirmek için.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Dış cephe ahşap koruyucu', 'Delikli naylon / jeotekstil (oluk içi)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1500, step: 10, def: 900 },
    { id: 'H', label: 'Yükseklik', min: 1000, max: 2000, step: 10, def: 1500 },
    { id: 'n', label: 'Oluk sayısı', min: 2, max: 5, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { W, H, n } = p, D = 160, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Dikmeler', text: 'İki dikmeyi duvara (ya da korkuluğa) dübelle sabitle; oluklar bunların önüne vidalanır.', hw: [[V.dubel, 4]] });
    parts.push(part('Dikme', L45, [0, D, 0, 45, 45, H], s1));
    parts.push(part('Dikme', L45, [W - 45, D, 0, 45, 45, H], s1));
    const sp = (H - 140) / Math.max(1, n - 1);
    const s2 = sb.add({ title: 'Oluk kutuları', text: `${n} oluğu ${cm(sp)} arayla yap: ön, arka, iki uç ve taban. Tabana 1 cm su delikleri aç, içini delikli naylonla kapla.`, hw: [[V.a440, n * 16]] });
    for (let k = 0; k < n; k++) {
      const z = 40 + k * sp;
      parts.push(part('Oluk arka', A95, [0, D - 20, z, W, 20, 95], s2));
      parts.push(part('Oluk ön', A95, [0, 0, z, W, 20, 95], s2, { ex: [0, -140, 0] }));
      parts.push(part('Oluk ucu', A95, [0, 20, z, 20, 120, 95], s2, { ex: [-100, 0, 0] }));
      parts.push(part('Oluk ucu', A95, [W - 20, 20, z, 20, 120, 95], s2, { ex: [100, 0, 0] }));
      parts.push(part('Oluk tabanı', T140, [20, 20, z, W - 40, 120, 20], s2, { ex: [0, 0, -80] }));
    }
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'balkon-paravan', name: 'Saksılı Balkon Paravanı', cat: 'Bahçe & Balkon', level: 1, time: '4 saat', src: 'ozel',
  desc: 'Altı saksı kutusu, üstü aralıklı tahtalı gizlilik paravanı. Komşu balkonu kapatır, sarmaşık için de destek olur.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Dış cephe ahşap koruyucu', 'Jeotekstil', 'Galvaniz vida'],
  params: [
    { id: 'W', label: 'Genişlik', min: 800, max: 2000, step: 10, def: 1200 },
    { id: 'H', label: 'Yükseklik', min: 1000, max: 1900, step: 10, def: 1600 },
    { id: 'gap', label: 'Tahta aralığı', min: 5, max: 60, step: 5, def: 20 },
  ],
  build(p) {
    const { W, H, gap } = p, D = 300, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Saksı kutusu', text: 'Ön, arka ve uç tahtalarını iki sıra halinde birleştir, tabana aralıklı tahta koy.', hw: [[V.a440, 24]] });
    for (let r = 0; r < 2; r++) {
      parts.push(part('Kutu önü', A95, [0, 0, r * 95, W, 20, 95], s1, { ex: [0, -140, 0] }));
      parts.push(part('Kutu arkası', A95, [0, D - 20, r * 95, W, 20, 95], s1));
      parts.push(part('Kutu ucu', A95, [0, 20, r * 95, 20, D - 40, 95], s1, { ex: [-120, 0, 0] }));
      parts.push(part('Kutu ucu', A95, [W - 20, 20, r * 95, 20, D - 40, 95], s1, { ex: [120, 0, 0] }));
    }
    for (let k = 0; k < 2; k++) parts.push(part('Kutu tabanı', A95, [20, 20 + k * 145, 0, W - 40, 95, 20], s1));
    const s2 = sb.add({ title: 'Dikmeler', text: 'İki dikmeyi kutunun arka yüzüne, iki uçtan vidala (dikmeler kutunun arkasında yere basar).', hw: [[V.a570, 8]] });
    parts.push(part('Dikme', L45, [0, D, 0, 45, 45, H], s2));
    parts.push(part('Dikme', L45, [W - 45, D, 0, 45, 45, H], s2));
    const z0 = 190 + gap, rows = Math.floor((H - z0 + gap) / (95 + gap));
    const s3 = sb.add({ title: 'Paravan tahtaları', text: `${rows} tahtayı ${cm(gap)} aralıkla dikmelerin önüne vidala.`, hw: [[V.a440, rows * 4]] });
    for (let r = 0; r < rows; r++) parts.push(part('Paravan tahtası', A95, [0, D - 20, z0 + r * (95 + gap), W, 20, 95], s3, { ex: [0, -140, 0] }));
    sb.add({ title: 'Sabitleme', text: 'Rüzgar yükü büyüktür: dikmeleri üstten korkuluğa ya da duvara mutlaka bağla.', hw: [[V.lk, 2], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: H > 1600 ? ['Yüksek paravan rüzgarda yelken gibi davranır; sağlam bağlayın.'] : [] };
  },
},
{
  id: 'servis-tepsisi', name: 'Saplı Servis Tepsisi', cat: 'Mutfak', level: 1, time: '1–2 saat', src: 'ozel',
  desc: 'Kahvaltı ve çay servisi için tutma delikli ahşap tepsi. Hediyelik olarak da ideal.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'Dekupaj testere', '25 mm panç'],
  extras: ['Ahşap tutkalı (D3)', 'Gıdaya uygun ahşap yağı'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 350, max: 650, step: 10, def: 480 },
    { id: 'W', label: 'Genişlik', min: 250, max: 420, step: 10, def: 320 },
  ],
  build(p) {
    const { L, W } = p, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Kenarlar', text: 'Uç parçalarına 2 adet 25 mm delik açıp arasını dekupajla keserek tutma yeri yap. Kenarları uçlara tutkal + vida ile birleştir.', hw: [[V.a440, 8]] });
    parts.push(part('Uzun kenar', C45, [0, 0, 0, L, 20, 45], s1, { ex: [0, -100, 0] }));
    parts.push(part('Uzun kenar', C45, [0, W - 20, 0, L, 20, 45], s1, { ex: [0, 100, 0] }));
    parts.push(part('Saplı uç', A95, [0, 20, 0, 20, W - 40, 95], s1, { ex: [-100, 0, 0], note: 'Tutma deliği 2,5×10 cm' }));
    parts.push(part('Saplı uç', A95, [L - 20, 20, 0, 20, W - 40, 95], s1, { ex: [100, 0, 0], note: 'Tutma deliği 2,5×10 cm' }));
    const s2 = sb.add({ title: 'Taban', text: 'Tabanı kenarların içine oturt, alttan çivi/vida ile bağla. Gıdaya uygun yağ sür.', hw: [[V.civi, 12]] });
    parts.push(part('Taban', KON, [20, 20, 0, L - 40, W - 40, 18], s2, { ex: [0, 0, -80] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
);
