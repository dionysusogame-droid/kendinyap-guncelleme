/* Kendin Yap — 3. katalog: popüler planlar + Kendin Yap özel tasarımları (iç hesap mm) */
'use strict';

/** yz düzleminde eğik eleman: (y1,z1)→(y2,z2) merkez hattı, x genişliği dx, düzlem içi kalınlık th */
function strutX(name, m, x, dx, y1, z1, y2, z2, th, step, extra) {
  const dy = y2 - y1, dz = z2 - z1, L = Math.hypot(dy, dz), cy = (y1 + y2) / 2, cz = (z1 + z2) / 2;
  return part(name, m, [x, cy - th / 2, cz - L / 2, dx, th, L], step, Object.assign({ strut: true, rot: { ax: 'x', deg: Math.atan2(-dy, dz) * 180 / Math.PI } }, extra || {}));
}
/** xz düzleminde eğik eleman */
function strutY(name, m, y, dy, x1, z1, x2, z2, th, step, extra) {
  const dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz), cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  return part(name, m, [cx - th / 2, y, cz - L / 2, th, dy, L], step, Object.assign({ strut: true, rot: { ax: 'y', deg: Math.atan2(dx, dz) * 180 / Math.PI } }, extra || {}));
}
/** Bindirme kapaklar (gövde önünde, y = -T) */
function addDoors(parts, o) {
  // o: {x0, w, z0, h, n, step}
  const g = 3, dw = (o.w - (o.n + 1) * g) / o.n;
  for (let k = 0; k < o.n; k++) parts.push(part('Kapak', MDF, [o.x0 + g + k * (dw + g), -T, o.z0, dw, T, o.h], o.step, { ex: [0, -220, 0], band: 2 * (dw + o.h) }));
  const hinge = o.h > 1600 ? 4 : o.h > 900 ? 3 : 2;
  return { dw, hw: [['Kapak menteşesi 35 mm (yaylı)', hinge * o.n], [V.kulp, o.n], [V.s416, hinge * o.n * 4]] };
}
const D_TOOLS = ['35 mm menteşe (çanak) matkap ucu'];

PROJECTS.push(
/* ============================================================ ANTRE */
{
  id: 'sandikli-bank', name: 'Sandıklı Oturma Bankı', cat: 'Antre', level: 2, time: '4–5 saat', src: 'populer',
  desc: 'Kapağı oturak olan, içi depolama sandığı bank. Antre, balkon ya da yatak ucu için. Geri çekik bazası ayakları gizler.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'İsteğe bağlı minder'],
  params: [
    { id: 'W', label: 'Genişlik', min: 700, max: 1500, step: 10, def: 1000 },
    { id: 'D', label: 'Derinlik', min: 350, max: 480, step: 10, def: 400 },
    { id: 'H', label: 'Oturma yüksekliği', min: 400, max: 500, step: 5, def: 450 },
  ],
  build(p) {
    const { W, D, H } = p, B = 60, i = 30, h = H - T - B, parts = [], sb = stepper(), mid = W > 1000;
    const s1 = sb.add({ title: 'Bazayı kur', text: `Baza çerçevesi gövdeden her yönden ${cm(i)} içeride kalır (gölge boşluğu). Dört parçayı köşelerden vidala.`, hw: [[V.s450, 8]] });
    parts.push(part('Baza ön/arka', MDF, [i, i, 0, W - 2 * i, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Baza ön/arka', MDF, [i, D - i - T, 0, W - 2 * i, T, B], s1, { ex: [0, 120, 0] }));
    parts.push(part('Baza yanı', MDF, [i, i + T, 0, T, D - 2 * i - 2 * T, B], s1));
    parts.push(part('Baza yanı', MDF, [W - i - T, i + T, 0, T, D - 2 * i - 2 * T, B], s1));
    const s2 = sb.add({ title: 'Sandık gövdesi', text: 'Ön/arka paneller tam boy; yanlar aralarına girer, taban içeride. Gövdeyi bazanın üzerine oturt ve içeriden bazaya vidala.', hw: [[V.s450, 22]] });
    parts.push(part('Ön / Arka', MDF, [0, 0, B, W, T, h], s2, { ex: [0, -200, 0], band: W }));
    parts.push(part('Ön / Arka', MDF, [0, D - T, B, W, T, h], s2, { ex: [0, 200, 0], band: W }));
    parts.push(part('Yan', MDF, [0, T, B, T, D - 2 * T, h], s2, { ex: [-160, 0, 0], band: D - 2 * T }));
    parts.push(part('Yan', MDF, [W - T, T, B, T, D - 2 * T, h], s2, { ex: [160, 0, 0], band: D - 2 * T }));
    parts.push(part('Taban', MDF, [T, T, B, W - 2 * T, D - 2 * T, T], s2, { ex: [0, 0, -100] }));
    if (mid) {
      const s3 = sb.add({ title: 'Orta bölme', text: 'Ortaya bölme koy; oturak ortadan esnemez, sandık iki göz olur.', hw: [[V.s450, 4]] });
      parts.push(part('Orta bölme', MDF, [W / 2 - T / 2, T, B + T, T, D - 2 * T, h - T], s3, { ex: [0, 0, 160] }));
    }
    const s4 = sb.add({ title: 'Oturak kapağı', text: 'Kapak her yönden 1 cm taşar. Arkadan menteşe, yanlara 2 kapak amortisörü — kapak oturana çarpmaz.', hw: [[V.ayak, 4], ['Kapak amortisörü (yavaş kapanan)', 2], [mid ? 'Sandık menteşesi' : 'Piyano menteşe', mid ? 3 : 1]] });
    parts.push(part('Oturak kapağı', MDF, [-10, -10, H - T, W + 20, D + 20, T], s4, { ex: [0, 0, 200], band: 2 * (W + 20) + 2 * (D + 20) }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'kapakli-ayakkabilik', name: 'Kapaklı Ayakkabı Dolabı', cat: 'Antre', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'Bazalı, kapaklı, raflı klasik ayakkabılık. Kaç çift alacağı rafa göre hesaplanır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1200, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 700, max: 1300, step: 10, def: 1000 },
    { id: 'D', label: 'Derinlik', min: 300, max: 400, step: 10, def: 340 },
    { id: 'n', label: 'Raf', min: 2, max: 6, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D } = p, B = 70, iw = W - 2 * T, sh = H - T, parts = [], sb = stepper(), w = [];
    let n = p.n; const gf = k => (sh - T - B - T - k * T) / (k + 1); while (n > 1 && gf(n) < 140) n--;
    if (n < p.n) w.push(`Bu yükseklikte en fazla ${n} raf sığar.`);
    const gap = gf(n), pairs = (n + 1) * Math.floor(iw / 230) * 1;
    const s1 = sb.add({ title: 'Gövde', text: `Bazayı 2 cm içeriden, tabanı ${cm(B)} yükseğe yerleştir; üstte iki kuşak.`, hw: [[V.s450, 14]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, sh], s1, { ex: [-160, 0, 0], band: sh }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, sh], s1, { ex: [160, 0, 0], band: sh }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Üst kuşak', MDF, [T, 0, sh - T, iw, 90, T], s1, { ex: [0, 0, 120] }));
    parts.push(part('Üst kuşak', MDF, [T, D - 90, sh - T, iw, 90, T], s1, { ex: [0, 0, 120] }));
    const s2 = sb.add({ title: 'Raflar', text: `${n} raf, aralık ${cm(gap)}. Raf derinliği kapak için 2 cm kısa.`, hw: [[V.pim, n * 4]], tip: 'Raf pimi kullanırsan çizme ve bot için rafları sonradan aşağı yukarı alabilirsin.' });
    for (let k = 0; k < n; k++) parts.push(part('Raf', MDF, [T, 0, B + T + gap * (k + 1) + T * k, iw, D - 20, T], s2, { ex: [0, -220, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık ve tabla', text: 'Arkalığı çivile, üst tablayı (1 cm taşmalı) kuşaklardan alttan vidala.', hw: [[V.civi, Math.round(2 * (W + sh) / 100)], [V.s416, 8]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, sh], s3, { ex: [0, 200, 0] }));
    parts.push(part('Üst tabla', MDF, [-10, -10, sh, W + 20, D + 13, T], s3, { ex: [0, 0, 180], band: 2 * (W + 20) + 2 * (D + 13) }));
    const s4 = sb.add({ title: 'Kapaklar', text: `Kapakları bazanın üstünden tablaya kadar bindirme tak; aralarda 3 mm boşluk. Toplam yaklaşık ${pairs} çift ayakkabı alır.`, hw: [] });
    const d = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: sh - B - 4, n: W > 600 ? 2 : 1, step: s4 });
    sb.steps[s4 - 1].hw = d.hw;
    sb.add({ title: 'Duvara sabitle', text: 'Dar ve yüksek dolaplar kapak açıkken öne devrilebilir; üst arkadan duvara bağla.', hw: [[V.devr, 1], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'egimli-ayakkabilik', name: 'Eğimli Raflı Ayakkabılık', cat: 'Antre', level: 1, time: '3 saat', src: 'ozel',
  desc: 'Rafları 15° öne eğik açık ayakkabılık. Ayakkabılar önden görünür, az yer kaplar; her rafın önünde topuk tutucu çıta var.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Açı ölçer (gönye)'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1200, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 600, max: 1200, step: 10, def: 900 },
    { id: 'D', label: 'Derinlik', min: 250, max: 380, step: 10, def: 320 },
    { id: 'n', label: 'Raf', min: 2, max: 6, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D } = p, iw = W - 2 * T, a = 15, parts = [], sb = stepper(), w = [];
    let n = p.n; const sp = k => (H - T - 80) / k; while (n > 1 && sp(n) < 170) n--;
    if (n < p.n) w.push(`Bu yükseklikte en fazla ${n} raf sığar.`);
    const s1 = sb.add({ title: 'Yanlara raf taşıyıcı çizgileri', text: `Her yan panelin iç yüzüne 15° eğimli raf çizgilerini çiz; raflar arası dikey ${cm(sp(n))}.`, hw: [], tip: 'İki yanı üst üste koyup birlikte işaretle; çizgiler birebir aynı olur.' });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [160, 0, 0], band: H }));
    const s2 = sb.add({ title: 'Eğik rafları tak', text: 'Rafları çizgilere göre yanların arasına yerleştir, her uçtan 3 vida. Arka kenar yüksek, ön kenar alçak.', hw: [[V.s450, n * 6]] });
    const s3 = sb.add({ title: 'Topuk tutucu çıtalar', text: 'Her rafın ön alt kenarına çıtayı vidala; ayakkabı kaymaz.', hw: [[V.a440, n * 2]] });
    const rd = D - 30, cosA = Math.cos(a * Math.PI / 180), sinA = Math.sin(a * Math.PI / 180);
    for (let k = 0; k < n; k++) {
      const cz = 80 + sp(n) * k + 60, cy = D / 2 + 10;
      parts.push(part('Eğik raf', MDF, [T, cy - rd / 2, cz - T / 2, iw, rd, T], s2, { rot: { ax: 'x', deg: a }, cutAngle: 0, ex: [0, -200, 0], band: iw }));
      const fy = cy - (rd / 2) * cosA, fz = cz - (rd / 2) * sinA;
      parts.push(part('Topuk çıtası', C45, [T, fy - 20, fz - 10, iw, 20, 45], s3, { ex: [0, -160, 0] }));
    }
    const s4 = sb.add({ title: 'Üst tabla', text: 'Üst tablayı yanların arasına vidala; anahtar ve çanta koyma yeri olur.', hw: [[V.s450, 6], [V.devr, 1]] });
    parts.push(part('Üst tabla', MDF, [T, 0, H - T, iw, D, T], s4, { ex: [0, 0, 160], band: iw }));
    return { parts, steps: sb.steps, warnings: w };
  },
},
/* ============================================================ MUTFAK */
{
  id: 'sarap-rafi', name: 'Şarap / Şişe Rafı', cat: 'Mutfak', level: 1, time: '2–3 saat', src: 'ozel',
  desc: 'Şişeleri yatık tutan çift çıtalı raf. Mantar ıslak kalır; üstte bardak / şişe rafı.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Çıtalar için vernik'],
  params: [
    { id: 'W', label: 'Genişlik', min: 300, max: 1000, step: 10, def: 500 },
    { id: 'rows', label: 'Sıra', min: 2, max: 10, step: 1, def: 5, unit: 'sıra' },
    { id: 'D', label: 'Derinlik', min: 220, max: 320, step: 10, def: 260 },
  ],
  build(p) {
    const { W, rows, D } = p, iw = W - 2 * T, rh = 105, H = rows * rh + 60 + T, per = Math.floor(iw / 92), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yanlar ve üst raf', text: `Üst rafı yanların arasına vidala. Toplam yükseklik ${cm(H)}.`, hw: [[V.s450, 6]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-140, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [140, 0, 0], band: H }));
    parts.push(part('Üst raf', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 140], band: iw }));
    const s2 = sb.add({ title: 'Şişe çıtaları', text: `Her sırada biri öne (boyun tarafı) biri arkaya (dip tarafı) iki çıta. Sıra aralığı ${cm(rh)}. Her sıraya ${per} şişe, toplam ${per * rows} şişe.`, hw: [[V.a440, rows * 4]], tip: 'Ön çıtanın üstüne şişe boynu için 30 mm çaplı yarım daire oyuklar açarsan şişeler yana kaymaz.' });
    for (let r = 0; r < rows; r++) {
      const z = 40 + r * rh;
      parts.push(part('Ön çıta', C45, [T, 30, z, iw, 20, 45], s2, { ex: [0, -140, 0] }));
      parts.push(part('Arka çıta', C45, [T, D - 70, z + 15, iw, 20, 45], s2, { ex: [0, 140, 0] }));
    }
    sb.add({ title: 'Sabitle', text: 'Dolu şişe rafı ağırdır: üstten duvara 2 L köşebentle bağla.', hw: [[V.lk, 2], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'mutfak-adasi', name: 'Mutfak Adası', cat: 'Mutfak', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'İki gözlü açık raflı ada; tabla arkaya taşar, altına bar taburesi girer.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Tabla için su bazlı vernik'],
  params: [
    { id: 'W', label: 'Genişlik', min: 900, max: 1800, step: 10, def: 1200 },
    { id: 'D', label: 'Gövde derinliği', min: 400, max: 650, step: 10, def: 500 },
    { id: 'H', label: 'Tabla yüksekliği', min: 860, max: 950, step: 5, def: 900 },
    { id: 'ov', label: 'Bar taşması', min: 0, max: 350, step: 10, def: 250 },
  ],
  build(p) {
    const { W, D, H, ov } = p, B = 80, iw = W - 2 * T, sh = H - T, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Gövde', text: `Yanlar, ${cm(B)} yükseklikte taban, baza ve arka panel. Arka panel de 18 mm — ada her yandan görünür.`, hw: [[V.s450, 18]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, sh], s1, { ex: [-160, 0, 0], band: sh }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, sh], s1, { ex: [160, 0, 0], band: sh }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D - T, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 30, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Arka panel', MDF, [T, D - T, B, iw, T, sh - B], s1, { ex: [0, 200, 0], band: iw }));
    const s2 = sb.add({ title: 'Orta dikme ve raflar', text: 'Orta dikmeyi tabanın ortasına koy; her göze bir raf.', hw: [[V.s450, 4], [V.pim, 8]] });
    const cw = (iw - T) / 2, z0 = B + T, ih = sh - z0;
    parts.push(part('Orta dikme', MDF, [T + cw, 0, z0, T, D - T, ih], s2, { ex: [0, -220, 0], band: ih }));
    [T, T + cw + T].forEach(x => parts.push(part('Raf', MDF, [x, 0, z0 + ih / 2 - T / 2, cw, D - T - 20, T], s2, { ex: [0, -220, 0], band: cw })));
    const s3 = sb.add({ title: 'Tabla', text: `Tabla önden 2 cm, yanlardan 2 cm, arkadan ${cm(ov)} taşar. Taşan kısmın altına 2 adet tabla konsolu tak.`, hw: [[V.lk, 6], [V.s416, 12], ...(ov > 150 ? [['Tabla taşıma konsolu (metal)', 2]] : [])] });
    parts.push(part('Tabla', KON, [-20, -20, sh, W + 40, D + 20 + ov, T], s3, { ex: [0, 0, 220] }));
    return { parts, steps: sb.steps, warnings: D + 20 + ov > 1220 ? ['Tabla derinliği kontrplak eninden (122 cm) büyük.'] : [] };
  },
},
/* ============================================================ BANYO */
{
  id: 'lavabo-alti', name: 'Lavabo Altı Dolabı', cat: 'Banyo & Çamaşır', level: 2, time: '5 saat', src: 'populer',
  desc: 'Tezgah üstü lavabo için kapaklı alt dolap. Rafı yarım derinlikte — sifon ve borular rahat geçer.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Panç seti (boru delikleri)'],
  extras: ['Ahşap tutkalı (D3)', 'Kenar ve alt yüzeyler için silikon'],
  params: [
    { id: 'W', label: 'Genişlik', min: 450, max: 1200, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 750, max: 880, step: 5, def: 820 },
    { id: 'D', label: 'Derinlik', min: 380, max: 520, step: 10, def: 460 },
  ],
  build(p) {
    const { W, H, D } = p, B = 100, iw = W - 2 * T, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Gövde', text: `Taban ${cm(B)} yüksekte (zemin suyu değmez). Üstte ön ve arka kuşak — tezgah bunlara oturur.`, hw: [[V.s450, 14]], tip: 'Banyoda kesilen MDF-Lam kenarlarını bantla ya da silikonla kapat; çıplak kenar su çekip şişer.' });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [160, 0, 0], band: H }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 30, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Ön kuşak', MDF, [T, 0, H - 100, iw, T, 100], s1, { ex: [0, 0, 120] }));
    parts.push(part('Arka kuşak', MDF, [T, D - T, H - 100, iw, T, 100], s1, { ex: [0, 0, 120] }));
    const s2 = sb.add({ title: 'Yarım raf', text: 'Rafı önde yarım derinlikte yerleştir; arka taraf sifon için boş kalır. Arka panel yok — tesisat erişimi için.', hw: [[V.pim, 4]] });
    parts.push(part('Yarım raf', MDF, [T, 0, B + T + (H - 100 - B - T) / 2, iw, Math.round(D / 2), T], s2, { ex: [0, -200, 0], band: iw }));
    const s3 = sb.add({ title: 'Kapaklar', text: 'Kapaklar bazanın üstünden kuşağın üstüne kadar bindirme.', hw: [] });
    sb.steps[s3 - 1].hw = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: H - B - 4, n: W > 550 ? 2 : 1, step: s3 }).hw;
    sb.add({ title: 'Tezgah ve tesisat', text: 'Dolabı duvara sabitle, tezgahı oturt, lavabo ve sifonu bağla. Taban ve yanlarda boru deliklerini panç ile aç.', hw: [[V.lk, 2], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'havlu-dolabi', name: 'Dar Banyo Havlu Dolabı', cat: 'Banyo & Çamaşır', level: 2, time: '5 saat', src: 'ozel',
  desc: 'Banyo köşesine giren dar ve yüksek dolap: altı kapaklı, üstü açık raflı.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Kenar silikonu'],
  params: [
    { id: 'W', label: 'Genişlik', min: 280, max: 500, step: 10, def: 350 },
    { id: 'H', label: 'Yükseklik', min: 1400, max: 2000, step: 10, def: 1700 },
    { id: 'D', label: 'Derinlik', min: 250, max: 380, step: 10, def: 320 },
  ],
  build(p) {
    const { W, H, D } = p, B = 80, iw = W - 2 * T, parts = [], sb = stepper();
    const zd = Math.round((H * 0.45) / 10) * 10;
    const s1 = sb.add({ title: 'Gövde', text: `Taban ${cm(B)}, kapak bölümünü kapatan ara raf ${cm(zd)} yüksekte.`, hw: [[V.s450, 16]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-140, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [140, 0, 0], band: H }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -100, 0] }));
    parts.push(part('Ara raf', MDF, [T, 0, zd, iw, D, T], s1, { band: iw }));
    parts.push(part('Üst tabla', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 140], band: iw }));
    const n = Math.max(1, Math.floor((H - T - zd - T) / 300) - 1), gap = (H - T - zd - T - n * T) / (n + 1);
    const s2 = sb.add({ title: 'Açık raflar ve alt raf', text: `Üst bölmede ${n} raf (aralık ${cm(gap)}), kapaklı bölmede bir raf.`, hw: [[V.pim, (n + 1) * 4]] });
    for (let k = 0; k < n; k++) parts.push(part('Raf', MDF, [T, 0, zd + T + gap * (k + 1) + T * k, iw, D - 10, T], s2, { ex: [0, -200, 0], band: iw }));
    parts.push(part('Raf', MDF, [T, 0, B + T + (zd - B - T) / 2 - T / 2, iw, D - 20, T], s2, { ex: [0, -200, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık ve kapak', text: 'Arkalığı çivile. Tek kapak bazanın üstünden ara rafa kadar.', hw: [], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 200, 0] }));
    const d = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: zd + T - B - 4, n: 1, step: s3 });
    sb.steps[s3 - 1].hw = [[V.civi, Math.round(2 * (W + H) / 100)], ...d.hw];
    sb.add({ title: 'Duvara sabitle', text: 'Dar ve yüksek dolap mutlaka duvara bağlanır.', hw: [[V.devr, 1], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ RAF & DEPOLAMA */
{
  id: 'merdiven-raf', name: 'Duvara Yaslanan Merdiven Raf', cat: 'Raf & Depolama', level: 1, time: '3 saat', src: 'populer',
  desc: '12° eğimle duvara yaslanan, yukarı çıktıkça daralan raflı dekoratif raf.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer'],
  extras: ['Ahşap tutkalı (D3)', 'Ahşap boya / yağ'],
  params: [
    { id: 'W', label: 'Genişlik', min: 450, max: 900, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 1300, max: 2000, step: 10, def: 1700 },
    { id: 'n', label: 'Raf', min: 3, max: 6, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { W, H, n } = p, a = 12 * Math.PI / 180, ta = Math.tan(a), k = 45, parts = [], sb = stepper();
    const yTop = H * ta, wallY = yTop + k / 2 / Math.cos(a);
    const s1 = sb.add({ title: 'Dikmeleri kes', text: `İki dikmenin alt ve üst uçlarını 12° açılı kes (yere ve duvara düz otursun). Duvar dibinden ${cm(wallY)} uzağa yerleştirilir.`, hw: [] });
    [0, W - k].forEach(x => parts.push(strutX('Dikme', L45, x, k, 0, 0, yTop, H, k, s1, { bos: 'u' })));
    const s2 = sb.add({ title: 'Rafları tak', text: 'Rafları alttan başlayarak dikmelerin arasına yerleştir; arka kenarları duvara 1 cm kalacak. Her uca 2 L köşebent (alttan).', hw: [[V.lk, n * 2], [V.s416, n * 8]] });
    const zs = H * 0.82 / n;
    for (let i = 0; i < n; i++) {
      const z = 250 + i * zs, yf = z * ta - k / 2;
      parts.push(part('Raf', MDF, [k, yf, z, W - 2 * k, wallY - 10 - yf, T], s2, { ex: [0, -200, 0], band: W - 2 * k }));
    }
    sb.add({ title: 'Duvara emniyet', text: 'Yaslanan raf da kayabilir: üst arkadan duvara küçük bir L köşebent ile bağla, alt uçlara kaymaz keçe yapıştır.', hw: [[V.lk, 2], [V.dubel, 2], [V.ayak, 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ ATÖLYE */
{
  id: 'garaj-dolabi', name: 'Kapaklı Garaj / Depo Dolabı', cat: 'Atölye', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Garaj, depo ya da balkon için yüksek, kapaklı, ayarlı raflı dolap. Boya kutusu ve alet çantası taşır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Raf pimi delik şablonu'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1200, step: 10, def: 900 },
    { id: 'H', label: 'Yükseklik', min: 1500, max: 2200, step: 10, def: 1900 },
    { id: 'D', label: 'Derinlik', min: 350, max: 600, step: 10, def: 450 },
    { id: 'n', label: 'Raf', min: 2, max: 6, step: 1, def: 4, unit: 'adet' },
    { id: 'doors', label: 'Kapak', type: 'bool', def: true },
  ],
  build(p) {
    const { W, H, D, n, doors } = p, B = 80, iw = W - 2 * T, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Gövde', text: `Alt ve üst tabla yanların arasında; alt tabla ${cm(B)} yüksekte, önünde baza.`, hw: [[V.s450, 16]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [160, 0, 0], band: H }));
    parts.push(part('Alt / Üst', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Alt / Üst', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 180], band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    const gap = (H - T - B - T - n * T) / (n + 1);
    const s2 = sb.add({ title: 'Raflar', text: `Ortadaki raf sabit (vidalı) — gövdeyi rijit yapar. Diğerleri raf pimli; aralık ${cm(gap)}.`, hw: [[V.s450, 6], [V.pim, (n - 1) * 4]] });
    for (let k = 0; k < n; k++) parts.push(part(k === Math.floor(n / 2) ? 'Sabit raf' : 'Raf', MDF, [T, 0, B + T + gap * (k + 1) + T * k, iw, D - (doors ? 20 : 0), T], s2, { ex: [0, -240, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitleyip arkalığı çivile.', hw: [[V.civi, Math.round((2 * (W + H) + n * W) / 100)]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 220, 0] }));
    if (doors) {
      const s4 = sb.add({ title: 'Kapaklar', text: 'Bazanın üstünden tepeye kadar iki bindirme kapak.', hw: [] });
      sb.steps[s4 - 1].hw = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: H - B - 4, n: W > 600 ? 2 : 1, step: s4 }).hw;
    }
    sb.add({ title: 'Duvara sabitle', text: 'Dolu dolap çok ağırdır; üstten iki noktadan duvara bağla.', hw: [[V.devr, 2], [V.dubel, 4]] });
    if (iw > 900) w.push('Raf açıklığı 90 cm üstü; boya kutusu yükünde sehim yapar.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'matkap-istasyonu', name: 'Matkap Şarj İstasyonu', cat: 'Atölye', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Akülü aletler için duvar istasyonu: üstte şarj cihazları, ortada sapı yuvaya geçen matkaplar, altta yedek aküler.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Dekupaj testere', '35 mm panç'],
  extras: ['Ahşap tutkalı (D3)', 'Anahtarlı grup priz'],
  params: [
    { id: 'n', label: 'Alet sayısı', min: 2, max: 8, step: 1, def: 4, unit: 'adet' },
    { id: 'H', label: 'Yükseklik', min: 450, max: 700, step: 10, def: 550 },
    { id: 'D', label: 'Derinlik', min: 220, max: 320, step: 10, def: 260 },
  ],
  build(p) {
    const { n, H, D } = p, iw = n * 130, W = iw + 2 * T, zs = H - T - 230, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Kasa', text: `Genişlik ${cm(W)} (alet başına 13 cm). Alt ve üst tablayı yanların arasına vidala.`, hw: [[V.s450, 8]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-140, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [140, 0, 0], band: H }));
    parts.push(part('Alt / Üst', MDF, [T, 0, 0, iw, D, T], s1, { band: iw }));
    parts.push(part('Alt / Üst', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 140], band: iw }));
    const s2 = sb.add({ title: 'Matkap rafı', text: `Bu rafın ön kenarından ${n} adet 4,5 × 11 cm yuva kes (dekupaj): matkap sapı yuvaya girer, gövde rafın üstünde durur. Rafı yerden ${cm(zs)} yüksekliğe vidala.`, hw: [[V.s450, 6]] });
    parts.push(part('Matkap rafı', MDF, [T, 0, zs, iw, D, T], s2, { ex: [0, -200, 0], note: `Önden ${n} adet 4,5×11 cm yuva` }));
    const s3 = sb.add({ title: 'Askı kuşağı ve priz', text: 'Arka üste askı kuşağını vidala, bu kuşaktan duvara dübelle. Şarj cihazlarını üst bölmeye diz, grup prizi yan panele vidala; kabloları 35 mm delikten geçir.', hw: [[V.s450, 4], [V.dubel, 3], ['Anahtarlı grup priz', 1]] });
    parts.push(part('Askı kuşağı', MDF, [T, D - T, H - T - 100, iw, T, 100], s3, { ex: [0, 160, 0] }));
    parts.push(part('Askı kuşağı', MDF, [T, D - T, zs - 100, iw, T, 100], s3, { ex: [0, 160, 0] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'testere-sehpasi', name: 'Testere Sehpası (A Ayaklı)', cat: 'Atölye', level: 2, time: '2–3 saat', src: 'populer',
  desc: 'Kesim ve montaj için klasik A ayaklı sehpa. Genelde çift yapılır; adedi seç, kesim listesi ona göre çıksın.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'L', label: 'Kiriş boyu', min: 700, max: 1200, step: 10, def: 900 },
    { id: 'H', label: 'Yükseklik', min: 600, max: 850, step: 10, def: 750 },
    { id: 'qty', label: 'Adet', min: 1, max: 2, step: 1, def: 2, unit: 'adet' },
  ],
  build(p) {
    const { L, H, qty } = p, sp = Math.round(H * 0.28), parts = [], sb = stepper();
    const ang = Math.round(Math.atan((sp - 45) / (H - 20)) * 180 / Math.PI);
    const s1 = sb.add({ title: 'Ayakları kes', text: `Ayakların alt ve üst uçlarını ${ang}° açılı kes. Ayak tabanları açıklığı ${cm(2 * sp)}.`, hw: [] });
    const s2 = sb.add({ title: 'Ayakları kirişe bağla', text: 'Ayakları kirişin iki yanına, uçlardan 8 cm içeride vidala (her ayağa 3 adet 5×70).', hw: [[V.a570, 12 * qty]] });
    const s3 = sb.add({ title: 'Yan bağlantılar', text: 'Her uçta iki ayağı yatay bağlantı tahtasıyla birleştir — sehpa sallanmaz.', hw: [[V.a440, 8 * qty]] });
    for (let q = 0; q < qty; q++) {
      const y0 = q * (2 * sp + 300) + sp;
      parts.push(part('Kiriş', K95, [0, y0 - 22.5, H - 95, L, 45, 95], s2, { ex: [0, 0, 140] }));
      [80, L - 175].forEach(x => {
        parts.push(strutX('Ayak', K95, x, 95, y0 - sp, 0, y0 - 45, H - 25, 45, s1));
        parts.push(strutX('Ayak', K95, x, 95, y0 + sp, 0, y0 + 45, H - 25, 45, s1));
        const zb = 250, half = sp - (sp - 45) * zb / (H - 25) + 25;
        parts.push(part('Yan bağlantı', A95, [x < L / 2 ? x - 20 : x + 95, y0 - half, zb, 20, 2 * half, 95], s3, { ex: [x < L / 2 ? -120 : 120, 0, 0] }));
      });
    }
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'levha-arabasi', name: 'Tekerlekli Levha & Kereste Arabası', cat: 'Atölye', level: 2, time: '4 saat', src: 'ozel',
  desc: 'Ortadaki dik panelin iki yanına levha yaslanır, alttaki ceplere kısa kereste girer. Tekerlekli, atölyede yer kazandırır.',
  tools: [...BASE_TOOLS, 'Daire testere + kılavuz'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 800, max: 1600, step: 10, def: 1200 },
    { id: 'D', label: 'Derinlik', min: 450, max: 800, step: 10, def: 600 },
    { id: 'H', label: 'Orta panel yüksekliği', min: 700, max: 1200, step: 10, def: 1000 },
  ],
  build(p) {
    const { L, D, H } = p, t = 18, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Taban ve tekerlekler', text: 'Taban plakasının altına köşelerden 5 cm içeride 4 tekerlek vidala (2 frenli).', hw: [['Tabla tipi tekerlek 75 mm (frenli)', 2], ['Tabla tipi tekerlek 75 mm (frensiz)', 2], [V.a440, 16]] });
    parts.push(part('Taban', KON, [0, 0, 0, L, D, t], s1));
    const s2 = sb.add({ title: 'Orta panel ve uç panelleri', text: 'Orta paneli tabanın ortasına dik oturt, iki uç paneli yanlarına vidala. Uç paneller orta paneli dik tutar.', hw: [[V.a450, 16]] });
    parts.push(part('Orta panel', KON, [t, D / 2 - t / 2, t, L - 2 * t, t, H], s2, { ex: [0, 0, 200] }));
    parts.push(part('Uç paneli', KON, [0, 20, t, t, D - 40, Math.round(H * 0.6)], s2, { ex: [-140, 0, 0] }));
    parts.push(part('Uç paneli', KON, [L - t, 20, t, t, D - 40, Math.round(H * 0.6)], s2, { ex: [140, 0, 0] }));
    const s3 = sb.add({ title: 'Kenar dudakları', text: 'Tabanın uzun kenarlarına dudak tahtasını vidala: levhalar kayıp düşmez, araya kısa kereste konur.', hw: [[V.a440, 10]] });
    parts.push(part('Kenar dudağı', A95, [t, 0, t, L - 2 * t, 20, 95], s3, { ex: [0, -140, 0] }));
    parts.push(part('Kenar dudağı', A95, [t, D - 20, t, L - 2 * t, 20, 95], s3, { ex: [0, 140, 0] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ YATAK & ÇOCUK */
{
  id: 'gardirop', name: 'İki Kapaklı Gardırop', cat: 'Yatak Odası', level: 3, time: '1 gün', src: 'populer',
  desc: 'Askılık borulu, şapka raflı, altta ayakkabı raflı iki kapaklı gardırop.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Çekiç'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 800, max: 1200, step: 10, def: 1000 },
    { id: 'H', label: 'Yükseklik', min: 1800, max: 2400, step: 10, def: 2100 },
    { id: 'D', label: 'Derinlik', min: 520, max: 620, step: 10, def: 580 },
  ],
  build(p) {
    const { W, H, D } = p, B = 80, iw = W - 2 * T, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Gövdeyi yerde kur', text: 'Gardırobu yatarak kur, sonra kaldır. Alt tabla bazanın üstünde, üst tabla yanların arasında.', hw: [[V.s450, 16]], tip: `Kaldırırken köşegen tavana sürtmesin: tavan yüksekliği en az ${cm(Math.ceil(Math.hypot(H, D)))} olmalı.` });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-180, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [180, 0, 0], band: H }));
    parts.push(part('Alt / Üst', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Alt / Üst', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 200], band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    const zh = H - T - 320, zs = B + T + 250;
    const s2 = sb.add({ title: 'Şapka rafı, ayakkabı rafı, askı borusu', text: `Şapka rafı yerden ${cm(zh)}, alt ayakkabı rafı ${cm(zs)} yüksekte (sabit, vidalı). Askı borusunu şapka rafının 6 cm altına boru tutucularla tak.`, hw: [[V.s450, 12], [`Askı borusu ${cm(iw)}`, 1], ['Askı borusu tutucu', 2]] });
    parts.push(part('Şapka rafı', MDF, [T, 0, zh, iw, D - 20, T], s2, { ex: [0, -240, 0], band: iw }));
    parts.push(part('Ayakkabı rafı', MDF, [T, 0, zs, iw, D - 20, T], s2, { ex: [0, -240, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitle, arkalığı 10 cm arayla çivile; gardırobu sonra kaldır.', hw: [[V.civi, Math.round((2 * (W + H) + 2 * W) / 100)]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 240, 0] }));
    const s4 = sb.add({ title: 'Kapaklar', text: 'Gardırobu kaldırıp yerine koy, terazile. Kapakları tak ve menteşe vidalarıyla aralıkları ayarla.', hw: [] });
    sb.steps[s4 - 1].hw = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: H - B - 4, n: 2, step: s4 }).hw;
    sb.add({ title: 'Devrilme önleyici', text: 'Gardırobu üstten iki noktadan duvara bağla.', hw: [[V.devr, 2], [V.dubel, 4]] });
    return { parts, steps: sb.steps, warnings: H > 2000 ? ['Kapak boyu 2 m üstü; kapaklar zamanla eğilebilir, 4 menteşe şart.'] : [] };
  },
},
{
  id: 'ranza', name: 'Ranza', cat: 'Çocuk Odası', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Kalas çerçeveli, latalı, korkuluklu ve merdivenli çift katlı ranza. Yatak ölçüsüne göre hesaplanır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Daire testere', '10 mm ahşap matkap ucu (bijon)'],
  extras: ['Ahşap tutkalı (D3)', 'Çocuk dostu su bazlı boya / vernik'],
  params: [
    { id: 'Wm', label: 'Yatak eni', min: 800, max: 1000, step: 10, def: 900 },
    { id: 'Lm', label: 'Yatak boyu', min: 1800, max: 2000, step: 10, def: 1900 },
    { id: 'zu', label: 'Üst kat yüksekliği', min: 1100, max: 1400, step: 10, def: 1250 },
  ],
  build(p) {
    const { Wm, Lm, zu } = p, OX = Wm + 135, OY = Lm + 160, zl = 250, Hp = zu + 95 + 330, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Dikmeler', text: `4 dikmeyi ${cm(Hp)} boyunda kes. Üst kat ray yüksekliğini (${cm(zu)}) ve alt katı (${cm(zl)}) işaretle.`, hw: [] });
    [[0, 0], [OX - 70, 0], [0, OY - 70], [OX - 70, OY - 70]].forEach(([x, y]) => parts.push(part('Dikme', L70, [x, y, 0, 70, 70, Hp], s1)));
    const deck = (zr, sR, sS, lab) => {
      parts.push(part('Uzun kiriş', K95, [12.5, 70, zr, 45, OY - 140, 95], sR, { ex: [-140, 0, 0] }));
      parts.push(part('Uzun kiriş', K95, [OX - 57.5, 70, zr, 45, OY - 140, 95], sR, { ex: [140, 0, 0] }));
      parts.push(part('Uç kirişi', K95, [70, 12.5, zr, OX - 140, 45, 95], sR, { ex: [0, -140, 0] }));
      parts.push(part('Uç kirişi', K95, [70, OY - 57.5, zr, OX - 140, 45, 95], sR, { ex: [0, 140, 0] }));
      parts.push(part('Lata taşıyıcı', C45, [57.5, 70, zr + 30, 20, OY - 140, 45], sR));
      parts.push(part('Lata taşıyıcı', C45, [OX - 77.5, 70, zr + 30, 20, OY - 140, 45], sR));
      const ns = Math.floor((OY - 140 + 60) / 155), g = (OY - 140 - ns * 95) / (ns - 1);
      for (let k = 0; k < ns; k++) parts.push(part('Lata', A95, [57.5, 70 + k * (95 + g), zr + 75, OX - 115, 95, 20], sS, { ex: [0, 0, 140] }));
      return { ns, g };
    };
    const sA = sb.add({ title: 'Alt kat çerçevesi', text: `Kirişleri dikmelerin arasına yerden ${cm(zl)} yüksekte, her uca 2 bijon/cıvata ile bağla. İç yüzlere lata taşıyıcıları vidala.`, hw: [['Bijon cıvata M8×120 + somun', 8], [V.a450, 16]] });
    const sB = sb.add({ title: 'Alt kat lataları', text: '', hw: [] });
    const d1 = deck(zl, sA, sB);
    sb.steps[sB - 1].text = `${d1.ns} latayı ${cm(d1.g)} arayla diz, iki uçtan vidala.`; sb.steps[sB - 1].hw = [[V.a440, d1.ns * 2]];
    const sC = sb.add({ title: 'Üst kat çerçevesi', text: `Aynı çerçeveyi ${cm(zu)} yüksekte kur.`, hw: [['Bijon cıvata M8×120 + somun', 8], [V.a450, 16]] });
    const sD = sb.add({ title: 'Üst kat lataları', text: `Lataları diz; üst katta her latayı ayrıca orta noktadan bir vidayla bağla (zıplamaya karşı).`, hw: [[V.a440, d1.ns * 2]] });
    deck(zu, sC, sD);
    const ladY1 = OY - 70 - 520, ladY2 = OY - 70 - 95;
    const sE = sb.add({ title: 'Korkuluklar', text: `Üst katın dört yanına iki sıra korkuluk tahtası (yatağın 15 cm üstüne kadar). Merdiven tarafında ayak ucunda 52 cm giriş boşluğu bırak.`, hw: [[V.a440, 32]], tip: 'Korkuluk üst kenarı şiltenin üst yüzünden en az 16 cm yukarıda olmalı (çocuk güvenliği).' });
    [zu + 150, zu + 300].forEach(z => {
      parts.push(part('Korkuluk', A95, [12.5, 70, z, 20, ladY1 - 70, 95], sE, { ex: [-120, 0, 0] }));
      parts.push(part('Korkuluk', A95, [OX - 32.5, 70, z, 20, OY - 140, 95], sE, { ex: [120, 0, 0] }));
      parts.push(part('Uç korkuluğu', A95, [70, 12.5, z, OX - 140, 20, 95], sE, { ex: [0, -120, 0] }));
      parts.push(part('Uç korkuluğu', A95, [70, OY - 32.5, z, OX - 140, 20, 95], sE, { ex: [0, 120, 0] }));
    });
    const sF = sb.add({ title: 'Merdiven', text: 'Merdiven dikmelerini ranzanın yan kirişlerine vidala; basamakları 25 cm arayla dikmelerin arasına yerleştir.', hw: [[V.a570, 8], [V.a570, 2 * Math.floor((zu + 95) / 250) * 2]] });
    parts.push(part('Merdiven dikmesi', K95, [-32.5, ladY1, 0, 45, 95, zu + 95 + 330], sF, { ex: [-160, 0, 0] }));
    parts.push(part('Merdiven dikmesi', K95, [-32.5, ladY2, 0, 45, 95, zu + 95 + 330], sF, { ex: [-160, 0, 0] }));
    for (let z = 250; z < zu + 95; z += 250) parts.push(part('Basamak', L45, [-32.5, ladY1 + 95, z, 45, ladY2 - ladY1 - 95, 45], sF, { ex: [-160, 0, 0] }));
    sb.add({ title: 'Duvara bağla ve kontrol', text: 'Ranzayı iki noktadan duvara bağla. Tüm cıvataları sık, kıymık kontrolü yap. 6 yaş altı çocuklar üst katta yatmamalı.', hw: [[V.lk, 2], [V.dubel, 2]] });
    if (Hp > 3000) w.push('Dikme boyu 300 cm üstü.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'montessori-yatak', ayri: 'TAŞIYOR Çatı makası', name: 'Montessori Ev Yer Yatağı', cat: 'Çocuk Odası', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Çatılı ev görünümlü alçak çocuk yatağı. Çocuk kendi başına girip çıkar; çatı çerçevesine perde ya da ışık asılır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer'],
  extras: ['Ahşap tutkalı (D3)', 'Çocuk dostu su bazlı boya'],
  params: [
    { id: 'Wm', label: 'Yatak eni', min: 700, max: 1200, step: 10, def: 900 },
    { id: 'Lm', label: 'Yatak boyu', min: 1400, max: 2000, step: 10, def: 1900 },
    { id: 'Hw', label: 'Duvar yüksekliği', min: 900, max: 1400, step: 10, def: 1200 },
  ],
  build(p) {
    const { Wm, Lm, Hw } = p, OX = Wm + 110, OY = Lm + 110, k = 45, R = Math.round(OX / 2 * Math.tan(40 * Math.PI / 180)), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Taban çerçevesi', text: `Uzun ve kısa kirişleri dikdörtgen olarak birleştir; iç ölçü ${cm(OX - 90)} × ${cm(OY - 90)}.`, hw: [[V.a570, 8]] });
    parts.push(part('Uzun kiriş', K95, [0, k, 0, k, OY - 2 * k, 95], s1, { ex: [-120, 0, 0] }));
    parts.push(part('Uzun kiriş', K95, [OX - k, k, 0, k, OY - 2 * k, 95], s1, { ex: [120, 0, 0] }));
    parts.push(part('Kısa kiriş', K95, [k, 0, 0, OX - 2 * k, k, 95], s1, { ex: [0, -120, 0] }));
    parts.push(part('Kısa kiriş', K95, [k, OY - k, 0, OX - 2 * k, k, 95], s1, { ex: [0, 120, 0] }));
    const s2 = sb.add({ title: 'Duvar dikmeleri ve üst kirişler', text: `Köşe dikmelerini (${cm(Hw)}) taban çerçevesinin köşelerine, üst kirişleri dikmelerin tepesine bağla.`, hw: [[V.a570, 16]] });
    [[0, 0], [OX - k, 0], [0, OY - k], [OX - k, OY - k]].forEach(([x, y]) => parts.push(part('Köşe dikmesi', L45, [x, y, 0, k, k, Hw], s2)));
    parts.push(part('Üst yan kiriş', L45, [0, k, Hw - k, k, OY - 2 * k, k], s2, { ex: [-100, 0, 0] }));
    parts.push(part('Üst yan kiriş', L45, [OX - k, k, Hw - k, k, OY - 2 * k, k], s2, { ex: [100, 0, 0] }));
    const s3 = sb.add({ title: 'Çatı', text: `Çatı makaslarını 40° açılı kes; her uçta iki makas mahya kirişini taşır. Mahya yerden ${cm(Hw + R)}.`, hw: [[V.a570, 12]], tip: 'Makasları önce yerde mahya ile birleştir, sonra dikmelerin üstüne oturt.' });
    [0, OY - k].forEach(y => {
      parts.push(strutY('Çatı makası', L45, y, k, k / 2, Hw, OX / 2, Hw + R, k, s3, { ex: [0, 0, 120] }));
      parts.push(strutY('Çatı makası', L45, y, k, OX - k / 2, Hw, OX / 2, Hw + R, k, s3, { ex: [0, 0, 120] }));
    });
    parts.push(part('Mahya kirişi', L45, [OX / 2 - k / 2, k, Hw + R - k / 2, k, OY - 2 * k, k], s3, { ex: [0, 0, 160] }));
    const s4 = sb.add({ title: 'Lata taşıyıcı ve latalar', text: 'Uzun kirişlerin içine taşıyıcı çıtaları, üzerine lataları 6 cm arayla diz.', hw: [[V.a440, 40]] });
    parts.push(part('Lata taşıyıcı', C45, [k, k, 30, 20, OY - 2 * k, 45], s4));
    parts.push(part('Lata taşıyıcı', C45, [OX - k - 20, k, 30, 20, OY - 2 * k, 45], s4));
    const ns = Math.floor((OY - 2 * k + 60) / 155), g = (OY - 2 * k - ns * 95) / (ns - 1);
    for (let i = 0; i < ns; i++) parts.push(part('Lata', A95, [k, k + i * (95 + g), 75, OX - 2 * k, 95, 20], s4, { ex: [0, 0, 120] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'cocuk-masasi', name: 'Çocuk Aktivite Masası', cat: 'Çocuk Odası', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Boyama, oyun ve lego için alçak masa; alt rafa kutular girer.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Çocuk dostu su bazlı vernik'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 600, max: 1100, step: 10, def: 800 },
    { id: 'Wd', label: 'Genişlik', min: 450, max: 700, step: 10, def: 550 },
    { id: 'H', label: 'Yükseklik', min: 450, max: 580, step: 5, def: 500 },
    { id: 'shelf', label: 'Alt raf', type: 'bool', def: true },
  ],
  build(p) { return tableFrame(p, { legMat: L45, k: 45, i: 25, shelves: p.shelf ? [100] : [], finish: 'Tüm köşeleri en az 5 mm yuvarlat (çocuk güvenliği), su bazlı vernik uygula.' }); },
},
{
  id: 'montessori-kitaplik', name: 'Ön Yüzlü Çocuk Kitaplığı', cat: 'Çocuk Odası', level: 1, time: '2–3 saat', src: 'ozel',
  desc: 'Kitapların kapağı öne bakar; çocuk kitabını resminden tanıyıp kendisi seçer. Önündeki dudak çıtaları kitapları tutar.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1200, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 500, max: 1000, step: 10, def: 750 },
    { id: 'n', label: 'Raf sırası', min: 2, max: 4, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { W, H, n } = p, D = 140, iw = W - 2 * T, parts = [], sb = stepper();
    const gap = (H - 2 * T - n * T) / n;
    const s1 = sb.add({ title: 'Yanlar ve alt/üst', text: 'Alt ve üst tablayı yanların arasına vidala.', hw: [[V.s450, 8]], tip: 'Tüm köşeleri zımpara ile yuvarlat; çocuk boyunda keskin köşe kalmasın.' });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-140, 0, 0], band: H + D }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [140, 0, 0], band: H + D }));
    parts.push(part('Alt / Üst', MDF, [T, 0, 0, iw, D, T], s1, { band: iw }));
    parts.push(part('Alt / Üst', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 140], band: iw }));
    const s2 = sb.add({ title: 'Raflar ve dudak çıtaları', text: `Her raf sırasının önüne 8 cm yüksekliğinde dudak parçası; raflar arası ${cm(gap)}.`, hw: [[V.s450, n * 8]] });
    for (let k = 0; k < n; k++) {
      const z = k === 0 ? T : T + k * (gap + T) - T;
      if (k > 0) parts.push(part('Raf', MDF, [T, 0, z, iw, D, T], s2, { ex: [0, -160, 0], band: iw }));
      parts.push(part('Dudak', MDF, [T, 0, z + T, iw, T, 80], s2, { ex: [0, -200, 0], band: iw }));
    }
    const s3 = sb.add({ title: 'Arkalık ve sabitleme', text: 'Arkalığı çivile, üstten duvara mutlaka sabitle (çocuk tırmanabilir).', hw: [[V.civi, Math.round(2 * (W + H) / 100)], [V.devr, 1], [V.dubel, 2]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 180, 0] }));
    return { parts, steps: sb.steps, warnings: gap < 220 ? ['Raf arası ' + cm(gap) + '; çocuk kitapları için dar, sıra sayısını azaltın.'] : [] };
  },
},
{
  id: 'evcil-yatak', name: 'Kedi / Köpek Yatağı', cat: 'Oturma', level: 1, time: '2 saat', src: 'ozel',
  desc: 'Önü alçak, arkası ve yanları korumalı ahşap evcil hayvan yatağı. Minder ölçüsüne göre ayarla.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Minder'],
  params: [
    { id: 'W', label: 'Genişlik', min: 450, max: 1100, step: 10, def: 700 },
    { id: 'D', label: 'Derinlik', min: 400, max: 800, step: 10, def: 550 },
    { id: 'H', label: 'Arka yükseklik', min: 200, max: 450, step: 10, def: 300 },
  ],
  build(p) {
    const { W, D, H } = p, hf = Math.round(H * 0.4), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Taban ve kenarlar', text: `Ön kenar alçak (${cm(hf)}), arka ve yanlar ${cm(H)}. Tabanı kenarların arasına vidala; altına keçe ayak.`, hw: [[V.s450, 16], [V.ayak, 4]], tip: 'Yan parçaların üst kenarını önden arkaya eğimli keserek daha yumuşak görünüm verebilirsin.' });
    parts.push(part('Ön kenar', MDF, [0, 0, 0, W, T, hf], s1, { ex: [0, -140, 0], band: W }));
    parts.push(part('Arka kenar', MDF, [0, D - T, 0, W, T, H], s1, { ex: [0, 140, 0], band: W }));
    parts.push(part('Yan', MDF, [0, T, 0, T, D - 2 * T, H], s1, { ex: [-140, 0, 0], band: D }));
    parts.push(part('Yan', MDF, [W - T, T, 0, T, D - 2 * T, H], s1, { ex: [140, 0, 0], band: D }));
    parts.push(part('Taban', MDF, [T, T, 0, W - 2 * T, D - 2 * T, T], s1, { ex: [0, 0, 120] }));
    sb.add({ title: 'Minder', text: `İç ölçü ${cm(W - 2 * T)} × ${cm(D - 2 * T)}; bu ölçüde minder al ya da diktir.`, hw: [] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ BAHÇE & BALKON */
{
  id: 'balkon-sedir', name: 'Balkon Sederi (Köşe Olabilir)', cat: 'Bahçe & Balkon', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Minderli balkon sederi: tahta kaplı gövde, latalı oturak. İkinci kol girilirse L köşe sedir olur.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Dış cephe ahşap koruyucu', 'Su itici kumaşlı minder (10 cm sünger)'],
  params: [
    { id: 'L', label: 'Ana kol uzunluğu', min: 1000, max: 2600, step: 10, def: 1800 },
    { id: 'L2', label: 'Köşe kolu (0 = yok)', min: 0, max: 2000, step: 10, def: 1200 },
    { id: 'D', label: 'Derinlik', min: 550, max: 750, step: 10, def: 600 },
    { id: 'H', label: 'Gövde yüksekliği', min: 300, max: 420, step: 5, def: 360 },
  ],
  build(p) {
    const { L, D, H } = p, L2 = p.L2 >= 700 ? p.L2 : 0, rows = Math.max(2, Math.round((H - 20) / 95)), Hp = rows * 95, parts = [], sb = stepper();
    const sA = sb.add({ title: 'Gövde iskeleti', text: `Köşe dikmelerini (${cm(Hp)}) iskelet olarak dik; kaplama tahtaları bunlara vidalanır.`, hw: [] });
    const sB = sb.add({ title: 'Kaplama tahtaları', text: `${rows} sıra tahtayı dikmelere vidala; ön, arka ve uçları kapat.`, hw: [] });
    const sC = sb.add({ title: 'Ara kirişler ve oturak lataları', text: 'Oturak altına 60 cm arayla ara kiriş, üzerine lataları 1 cm aralıkla diz.', hw: [] });
    let screws = 0;
    const module = (len, map, endA, endB) => {
      const P = (name, m, b, s, ex) => parts.push(part(name, m, map(b), s, ex ? { ex: map([0, 0, 0, 0, 0, 0], ex) } : {}));
      [[20, 20], [len - 65, 20], [20, D - 65], [len - 65, D - 65]].forEach(([u, v]) => P('Köşe dikmesi', L45, [u, v, 0, 45, 45, Hp], sA));
      for (let r = 0; r < rows; r++) {
        P('Ön kaplama', A95, [0, 0, r * 95, len, 20, 95], sB, [0, -140, 0]);
        P('Arka kaplama', A95, [0, D - 20, r * 95, len, 20, 95], sB, [0, 140, 0]);
        if (endA) P('Uç kaplama', A95, [0, 20, r * 95, 20, D - 40, 95], sB, [-140, 0, 0]);
        if (endB) P('Uç kaplama', A95, [len - 20, 20, r * 95, 20, D - 40, 95], sB, [140, 0, 0]);
        screws += 8;
      }
      const nb = Math.max(0, Math.round(len / 600) - 1);
      for (let k = 1; k <= nb; k++) P('Ara kiriş', L45, [len * k / (nb + 1) - 22.5, 20, Hp - 45, 45, D - 40, 45], sC, [0, 0, -100]);
      const ns = Math.floor((len + 10) / 105), g = (len - ns * 95) / (ns - 1);
      for (let k = 0; k < ns; k++) P('Oturak latası', A95, [k * (95 + g), 0, Hp, 95, D, 20], sC, [0, 0, 140]);
      screws += ns * 4 + nb * 4;
    };
    module(L, (b, ex) => ex ? ex : b, true, true);
    if (L2) module(L2, (b, ex) => ex ? [ex[1], ex[0], ex[2]] : [L - D + b[1], D + b[0], b[2], b[4], b[3], b[5]], false, true);
    sb.steps[sA - 1].hw = [[V.a570, 8 * (L2 ? 2 : 1)]];
    sb.steps[sB - 1].hw = [[V.a440, Math.round(screws * 0.6)]];
    sb.steps[sC - 1].hw = [[V.a440, Math.round(screws * 0.4)]];
    sb.add({ title: 'Koruma ve minder', text: `Tüm yüzeylere 2 kat dış cephe koruyucu. Minder ${cm(D)} derinlikte, toplam oturma yüksekliği minderle ~${cm(Hp + 20 + 100)}.${L2 ? ' Köşe kolu ana kolun ucuna arkadan yaslanır; iki modülü birbirine vidala.' : ''}`, hw: [[V.ayak, L2 ? 8 : 4]] });
    return { parts, steps: sb.steps, warnings: L > 3000 || L2 > 3000 ? ['Tahta boyu 300 cm üstü.'] : [] };
  },
},
{
  id: 'piknik-masasi', name: 'Banklı Piknik Masası', cat: 'Bahçe & Balkon', level: 3, time: '1 gün', src: 'populer',
  desc: 'Klasik A ayaklı, bankları gövdeye bağlı bahçe piknik masası. 6–8 kişilik.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer', '10 mm matkap ucu (bijon)'],
  extras: ['Dış cephe ahşap koruyucu', 'Galvaniz bijon ve vida'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 1200, max: 2400, step: 10, def: 1800 },
    { id: 'Ht', label: 'Masa yüksekliği', min: 700, max: 780, step: 5, def: 750 },
  ],
  build(p) {
    const { L, Ht } = p, Hs = 450, nt = 7, Wt = nt * 95 + (nt - 1) * 6, yc = 700, xf = 250, parts = [], sb = stepper();
    const yS = Wt / 2 + 300, S = 2 * (yS + 210);
    const legBot = 560, legTop = 230;
    const ang = Math.round(Math.atan((legBot - legTop) / (Ht - 45)) * 180 / Math.PI);
    const s1 = sb.add({ title: 'Uç çerçeveleri (2 adet)', text: `Ayakları ${ang}° açılı kes. Her uçta tabla taşıyıcısı (üstte) ve bank taşıyıcısı (yerden ${cm(Hs - 45)}) ayaklara bijonla bağlanır.`, hw: [['Bijon cıvata M10×130 + somun', 8]], tip: 'İki çerçeveyi üst üste koyarak işaretle, birebir aynı olsunlar.' });
    [xf, L - xf - 45].forEach(x => {
      parts.push(part('Tabla taşıyıcı', K95, [x, yc - Wt / 2 + 50, Ht - 45 - 95, 45, Wt - 100, 95], s1));
      parts.push(part('Bank taşıyıcı', K95, [x, yc - S / 2, Hs - 45 - 95, 45, S, 95], s1));
      const xl = x < L / 2 ? x + 45 : x - 45;
      parts.push(strutX('Ayak', K95, xl, 45, yc - legBot, 0, yc - legTop, Ht - 45, 95, s1));
      parts.push(strutX('Ayak', K95, xl, 45, yc + legBot, 0, yc + legTop, Ht - 45, 95, s1));
    });
    const s2 = sb.add({ title: 'Orta bağlantı', text: 'İki çerçeveyi bank taşıyıcılarının hemen altından geçen orta kirişle birleştir; sallantıyı alır.', hw: [[V.a570, 4]] });
    parts.push(part('Orta kiriş', K95, [xf, yc - 22.5, Hs - 45 - 95 - 95, L - 2 * xf, 45, 95], s2, { ex: [0, 0, -120] }));
    const s3 = sb.add({ title: 'Tabla tahtaları', text: `${nt} tahtayı 6 mm aralıkla taşıyıcılara vidala (her uca 2 vida).`, hw: [[V.a570, nt * 4]] });
    for (let k = 0; k < nt; k++) parts.push(part('Tabla tahtası', K95, [0, yc - Wt / 2 + k * 101, Ht - 45, L, 95, 45], s3, { ex: [0, 0, 160] }));
    const s4 = sb.add({ title: 'Bank tahtaları', text: 'Her bank için iki tahta, 1 cm aralıkla.', hw: [[V.a570, 16]] });
    [-1, 1].forEach(sg => [0, 1].forEach(j => parts.push(part('Bank tahtası', K95, [0, yc + sg * (yS + j * 105) - (sg < 0 ? 95 : 0), Hs - 45, L, 95, 45], s4, { ex: [0, sg * 140, 60] }))));
    sb.add({ title: 'Koruma', text: 'Kenarları yuvarlat, 2 kat dış cephe koruyucu sür. Bijonları her sezon başında sık.', hw: [] });
    return { parts, steps: sb.steps, warnings: L > 2000 ? ['2 m üstü masalarda tahtalar ortada esner; orta taşıyıcı ekleyin.'] : [] };
  },
},
{
  id: 'kus-evi', name: 'Kuş Evi', cat: 'Bahçe & Balkon', level: 1, time: '1–2 saat', src: 'populer',
  desc: '2×14 çam tahtadan beşik çatılı kuş evi. Giriş deliği çapı hangi kuşun yerleşeceğini belirler.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'Panç seti (28–35 mm)'],
  extras: ['Dış cephe su bazlı koruyucu (sadece dışa)'],
  params: [
    { id: 'hole', label: 'Giriş deliği', min: 25, max: 35, step: 1, def: 32, unit: 'mm' },
    { id: 'qty', label: 'Adet', min: 1, max: 3, step: 1, def: 1, unit: 'adet' },
  ],
  build(p) {
    const { hole, qty } = p, parts = [], sb = stepper();
    const bird = hole <= 26 ? 'mavi baştankara' : hole <= 29 ? 'büyük baştankara' : hole <= 33 ? 'serçe' : 'sığırcık';
    const s1 = sb.add({ title: 'Taban ve yan duvarlar', text: 'Yan duvarların üstünü 45° sivrilterek kes (beşik çatı). Tabana köşelerinden 4 adet 6 mm su deliği aç.', hw: [[V.a440, 4 * qty]] });
    const s2 = sb.add({ title: 'Ön ve arka duvar', text: `Ön duvara yerden 12 cm yükseğe ${hole} mm giriş deliği aç (${bird} için). Arka duvar yukarı uzatılıp asma tahtası olarak da kullanılabilir.`, hw: [[V.a440, 8 * qty]], tip: 'Girişin altına tünek koyma; kediler ve saksağanlar yavrulara ulaşır.' });
    const s3 = sb.add({ title: 'Çatı', text: 'İki çatı tahtasını mahyada birleştir; bir tarafı vidalı yerine menteşeli yaparsan sezon sonu temizlik kolay olur.', hw: [[V.a440, 6 * qty], ['Küçük menteşe', 2 * qty]] });
    for (let q = 0; q < qty; q++) {
      const ox = q * 320, bes = [[0, 0], [140, 0], [140, 160], [70, 230], [0, 160]], M = (b) => [b[0] + ox, b[1], b[2], b[3], b[4], b[5]];
      parts.push(part('Taban', T140, M([20, 0, 0, 140, 140, 20]), s1));
      parts.push(polyPart('Yan duvar', T140, 'x', ox, 20, bes, s1, { ex: [-120, 0, 0], note: 'Üst 45° beşik kesim' }));
      parts.push(polyPart('Yan duvar', T140, 'x', ox + 160, 20, bes, s1, { ex: [120, 0, 0], note: 'Üst 45° beşik kesim' }));
      parts.push(part('Ön / arka duvar', T140, M([0, -20, 0, 180, 20, 140]), s2, { ex: [0, -140, 0] }));
      parts.push(part('Ön / arka duvar', T140, M([0, 140, 0, 180, 20, 140]), s2, { ex: [0, 140, 0] }));
      const r = 140 / Math.SQRT2, n = 10 / Math.SQRT2;
      parts.push(strutX('Çatı', T140, ox - 20, 220, 70 - n, 230 + n, 70 - r - n, 230 - r + n, 20, s3, { ex: [0, -60, 80], cutAngle: 45, note: 'Mahya kenarı 45° pahlı' }));
      parts.push(strutX('Çatı', T140, ox - 20, 220, 70 + n, 230 + n, 70 + r + n, 230 - r + n, 20, s3, { ex: [0, 60, 80], cutAngle: 45, note: 'Mahya kenarı 45° pahlı' }));
    }
    sb.add({ title: 'Asma', text: 'Doğu-güneydoğuya bakacak şekilde, yerden 2–4 m yükseğe, kedinin ulaşamayacağı yere as. Sadece dış yüzeyleri boya.', hw: [[V.dubel, 2 * qty]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'kompost', name: 'Kompost Kutusu', cat: 'Bahçe & Balkon', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Hava alan aralıklı tahtalı kompost kasası. Ön tahtalar sökülebilir, kompost alttan alınır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Galvaniz vida', 'Tel örgü (fare için, isteğe bağlı)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1200, step: 10, def: 900 },
    { id: 'D', label: 'Derinlik', min: 600, max: 1200, step: 10, def: 900 },
    { id: 'rows', label: 'Tahta sırası', min: 4, max: 9, step: 1, def: 7, unit: 'sıra' },
  ],
  build(p) {
    const { W, D, rows } = p, g = 25, k = 45, Hh = rows * 95 + (rows - 1) * g, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yan paneller', text: `İki yan paneli yere yatırarak yap: iki dikmeye ${rows} tahtayı ${cm(g)} hava aralığıyla vidala.`, hw: [[V.a440, rows * 8]], tip: 'Aralık için 2,5 cm kalınlığında iki takoz kullan.' });
    [[20, 20], [W - 65, 20], [20, D - 65], [W - 65, D - 65]].forEach(([x, y]) => parts.push(part('Dikme', L45, [x, y, 0, k, k, Hh + 100], s1, { note: 'Alt ucu sivri (toprağa girer)' })));
    for (let r = 0; r < rows; r++) {
      const z = 100 + r * (95 + g);
      parts.push(part('Yan tahta', A95, [0, 20, z, 20, D - 40, 95], s1, { ex: [-140, 0, 0] }));
      parts.push(part('Yan tahta', A95, [W - 20, 20, z, 20, D - 40, 95], s1, { ex: [140, 0, 0] }));
    }
    const s2 = sb.add({ title: 'Arka panel', text: 'Arka tahtaları dikmelerin dışına vidala.', hw: [[V.a440, rows * 4]] });
    for (let r = 0; r < rows; r++) parts.push(part('Arka tahta', A95, [0, D - 20, 100 + r * (95 + g), W, 20, 95], s2, { ex: [0, 140, 0] }));
    const s3 = sb.add({ title: 'Sökülebilir ön tahtalar', text: 'Ön dikmelerin arkasına dikey kılavuz çıtaları vidala. Ön tahtalar vidalanmaz; yukarıdan takılıp çıkarılır, kompost alttan boşaltılır.', hw: [[V.a440, 8]] });
    [[65, 20], [W - 85, 20]].forEach(([x, y]) => parts.push(part('Kılavuz çıta', C45, [x, y + 25, 0, 20, 45, Hh + 100], s3)));
    for (let r = 0; r < rows; r++) parts.push(part('Ön sürgü tahta', A95, [20, 0, 100 + r * (95 + g), W - 40, 20, 95], s3, { ex: [0, -160, 0] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'odunluk', name: 'Çatılı Odunluk', cat: 'Bahçe & Balkon', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Tek eğimli çatılı, yerden yükseltilmiş latalı tabanlı odun deposu. Odun hava alır, yağmur almaz.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer', 'Daire testere'],
  extras: ['Dış cephe ahşap koruyucu', 'Su yalıtım membranı / oluklu çatı levhası'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 1000, max: 2400, step: 10, def: 1500 },
    { id: 'D', label: 'Derinlik', min: 450, max: 800, step: 10, def: 600 },
    { id: 'H', label: 'Ön yükseklik', min: 1100, max: 1800, step: 10, def: 1400 },
  ],
  build(p) {
    const { L, D, H } = p, Hb = H - Math.round(D * 0.35), k = 70, cz = y => H - (H - Hb) * y / D, parts = [], sb = stepper();
    const ang = Math.round(Math.atan((H - Hb) / D) * 180 / Math.PI);
    const s1 = sb.add({ title: 'Dikmeler', text: `Ön dikmeler ${cm(H)}, arka dikmeler ${cm(Hb)}. Dikme tepelerini çatı eğimine göre ${ang}° açılı kes.`, hw: [] });
    [[0, 0, H], [L - k, 0, H], [0, D - k, Hb], [L - k, D - k, Hb]].forEach(([x, y, h]) => parts.push(slopeTop('Dikme', L70, [x, y, 0, k, k], cz, s1, { note: `Üst uç ${ang}° açılı` })));
    const s2 = sb.add({ title: 'Taban çerçevesi ve latalar', text: 'Yerden 10 cm yükseğe ön ve arka taban kirişlerini dikmelere vidala; üzerine lataları 2 cm aralıkla diz (odun hava alsın).', hw: [[V.a570, 8], [V.a440, 0]] });
    parts.push(part('Taban kirişi', K95, [k, 12, 100, L - 2 * k, 45, 95], s2, { ex: [0, -120, 0] }));
    parts.push(part('Taban kirişi', K95, [k, D - 57, 100, L - 2 * k, 45, 95], s2, { ex: [0, 120, 0] }));
    const ns = Math.floor((L - 2 * k + 20) / 115), g = (L - 2 * k - ns * 95) / (ns - 1);
    for (let i = 0; i < ns; i++) parts.push(part('Taban latası', A95, [k + i * (95 + g), 0, 195, 95, D, 20], s2, { ex: [0, 0, 140] }));
    sb.steps[s2 - 1].hw = [[V.a570, 8], [V.a440, ns * 4]];
    const s3 = sb.add({ title: 'Üst kirişler ve yan kuşaklar', text: 'Ön ve arka üst kirişleri dikmelere bağla. Yanlara orta yükseklikte kuşak tahtası — odunu tutar, gövdeyi rijit yapar.', hw: [[V.a570, 8], [V.a440, 8]] });
    parts.push(part('Üst kiriş', K95, [k, 12, Math.floor(cz(57)) - 95, L - 2 * k, 45, 95], s3, { ex: [0, -120, 0] }));
    parts.push(part('Üst kiriş', K95, [k, D - 57, Hb - 95, L - 2 * k, 45, 95], s3, { ex: [0, 120, 0] }));
    [-20, L].forEach(x => parts.push(part('Yan kuşak', A95, [x, 0, Math.round(Hb / 2), 20, D, 95], s3, { ex: [x < 0 ? -120 : 120, 0, 0] })));
    const s4 = sb.add({ title: 'Çatı', text: `Kontrplak çatıyı ${ang}° eğimle, önden ve arkadan 5 cm, yanlardan 5 cm taşırarak vidala; üzerine membran ya da oluklu levha kapla.`, hw: [[V.a450, Math.round(L / 150) * 2], ['Çatı membranı / oluklu levha', 1]] });
    
    parts.push(roofPanel('Çatı', KON, -50, L + 100, 0, H, D, Hb, 50, 50, 18, s4, { cutAngle: 0, ex: [0, 0, 220] }));
    return { parts, steps: sb.steps, warnings: L + 100 > 2440 ? ['Çatı kontrplak boyundan (244 cm) uzun; iki parça gerekir.'] : [] };
  },
},
{
  id: 'bitki-standi', name: 'Basamaklı Bitki Standı', cat: 'Bahçe & Balkon', level: 1, time: '3 saat', src: 'ozel',
  desc: 'Üç kademeli saksı standı: arkadaki bitkiler öndekilerin üzerinden güneş alır. Balkon köşesi için.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Dış cephe ahşap koruyucu'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1500, step: 10, def: 900 },
    { id: 'D', label: 'Derinlik', min: 450, max: 750, step: 10, def: 600 },
    { id: 'H', label: 'En üst kademe', min: 600, max: 1000, step: 10, def: 800 },
  ],
  build(p) {
    const { W, D, H } = p, k = 45, Dt = Math.round(D / 3), zs = [Math.round(H / 3), Math.round(2 * H / 3), H].map(z => z - 20), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yan çerçeveler', text: `Her yanda 4 ayak: önden arkaya ${cm(zs[0])}, ${cm(zs[1])}, ${cm(zs[2])}, ${cm(zs[2])}. İç yüzlerine kademe taşıyıcı çıtalarını vidala.`, hw: [[V.a440, 24]] });
    [0, W - k].forEach(x => {
      [[0, zs[0]], [Dt, zs[1]], [2 * Dt, zs[2]], [D - k, zs[2]]].forEach(([y, h]) => parts.push(part('Ayak', L45, [x, y, 0, k, k, h], s1)));
      const xi = x === 0 ? k : W - k - 20;
      [[0, zs[0]], [Dt, zs[1]], [2 * Dt, zs[2]]].forEach(([y, z]) => parts.push(part('Kademe taşıyıcı', C45, [xi, y, z - 45, 20, D - y, 45], s1, { ex: [x === 0 ? -100 : 100, 0, 0] })));
    });
    const s2 = sb.add({ title: 'Kademe lataları', text: 'Her kademeye lataları 1 cm aralıkla diz ve taşıyıcılara vidala.', hw: [] });
    let cnt = 0;
    [[0, Dt, zs[0]], [Dt, 2 * Dt, zs[1]], [2 * Dt, D, zs[2]]].forEach(([y0, y1, z]) => {
      const ns = Math.max(1, Math.floor((y1 - y0 + 10) / 105)), g = ns > 1 ? (y1 - y0 - ns * 95) / (ns - 1) : 0;
      for (let i = 0; i < ns; i++) { parts.push(part('Lata', A95, [0, y0 + i * (95 + g), z, W, 95, 20], s2, { ex: [0, 0, 120] })); cnt++; }
    });
    sb.steps[s2 - 1].hw = [[V.a440, cnt * 4]];
    return { parts, steps: sb.steps, warnings: W > 1200 ? ['120 cm üstü latalar saksı yükünde esner; ortaya ayak ekleyin.'] : [] };
  },
},
);
