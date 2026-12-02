/* Kendin Yap — ek proje kataloğu (iç hesap mm, ekranda cm) */
'use strict';

/** Adım sırası yardımcısı: adımı ekler, numarasını döndürür */
function stepper() { const steps = []; return { add(s) { steps.push(s); return steps.length; }, steps }; }
const L45 = 'cam45x45', L70 = 'cam70x70', A95 = 'cam20x95', C45 = 'cam20x45', K95 = 'cam45x95', T140 = 'cam20x140';
const MDF = 'sunta18', KON = 'kontra18', ARK = 'arkalik3';

/** Kuşaklı masa / sehpa iskeleti (ayak + kuşak + alt raflar + tabla) */
function tableFrame(p, c) {
  const { L, Wd, H } = p;
  const k = c.k, i = c.i, a = 20, ab = 95, tt = 18, cz = c.casterH || 0;
  const lh = H - tt, za = lh - ab, ax = L - 2 * i - 2 * k, ay = Wd - 2 * i - 2 * k;
  const parts = [], sb = stepper(), w = [];
  const s1 = sb.add({ title: 'Yan çerçeveleri topla', text: `Her yanda 2 ayak + 1 kısa kuşak. Kuşağın dış yüzü ayağın dış yüzüyle hizalı, üst kenarı ayak ucuyla aynı seviyede. Her uca 2 vida + tutkal.`, hw: [[V.a450, 8]], tip: 'Gizli vida (pocket hole) aparatıyla vidaları kuşağın iç yüzünden atarsan dışta vida başı görünmez.' });
  [[i, i], [L - i - k, i], [i, Wd - i - k], [L - i - k, Wd - i - k]].forEach(([x, y]) => parts.push(part('Ayak', c.legMat, [x, y, cz, k, k, lh - cz], s1)));
  parts.push(part('Kısa kuşak', A95, [i, i + k, za, a, ay, ab], s1, { ex: [-140, 0, 0] }));
  parts.push(part('Kısa kuşak', A95, [L - i - a, i + k, za, a, ay, ab], s1, { ex: [140, 0, 0] }));
  const mid = ax > 1100;
  const s2 = sb.add({ title: 'Uzun kuşakları bağla', text: `İki yan çerçeveyi uzun kuşaklarla birleştir.${mid ? ' Tabla esnemesin diye tam ortaya bir orta kuşak ekle.' : ''} Köşegenleri ölçerek gönyeyi kontrol et.`, hw: [[V.a450, 8 + (mid ? 4 : 0)]] });
  parts.push(part('Uzun kuşak', A95, [i + k, i, za, ax, a, ab], s2, { ex: [0, -160, 0] }));
  parts.push(part('Uzun kuşak', A95, [i + k, Wd - i - a, za, ax, a, ab], s2, { ex: [0, 160, 0] }));
  if (mid) parts.push(part('Orta kuşak', A95, [L / 2 - a / 2, i + a, za, a, Wd - 2 * i - 2 * a, ab], s2, { ex: [0, 0, -120] }));
  (c.shelves || []).forEach((sz, n) => {
    const s = sb.add({ title: (c.shelves.length > 1 ? (n + 1) + '. ' : '') + 'Alt rafı kur', text: `Raf taşıyıcı çıtaları yerden ${cm(sz)} yüksekliğe, ayakların arasına vidala. Rafı üzerine oturtup alttan çıtalara vidala.`, hw: [[V.a450, 4], [V.s416, 8]] });
    parts.push(part('Raf taşıyıcı', C45, [i + k, i, sz, ax, a, k === 45 ? 45 : 45], s, { ex: [0, -140, 0] }));
    parts.push(part('Raf taşıyıcı', C45, [i + k, Wd - i - a, sz, ax, a, 45], s, { ex: [0, 140, 0] }));
    parts.push(part('Alt raf', KON, [i + k, i, sz + 45, ax, Wd - 2 * i, 18], s, { ex: [0, 0, 160] }));
  });
  const st = sb.add({ title: 'Tablayı bağla', text: `Tablayı ters çevir, iskeleti üzerine ortala (her yönden ${cm(i)} taşma). Kuşakların iç yüzünden 8 tipi bağlantı sacları ile bağla — ahşap mevsimle oynarken tabla çatlamaz.`, hw: [[V.sekiz, mid ? 8 : 6], [V.s416, mid ? 16 : 12]] });
  parts.push(part('Tabla', c.topMat || KON, [0, 0, lh, L, Wd, tt], st, { ex: [0, 0, 200] }));
  sb.add({ title: 'Son işlemler', text: c.finish || 'Köşeleri 180 kum zımpara ile yuvarlat, 2 kat yağ ya da vernik uygula. Ayak altlarına keçe yapıştır.', hw: c.finishHw || [[V.ayak, 4]] });
  if (ax > 1800) w.push('Uzun kuşak çok uzun; tabla için ek ayak ya da daha kalın kuşak düşünün.');
  return { parts, steps: sb.steps, warnings: w };
}

/** Raylı çekmece kutusu + klapa (iç ölçü içine, gömme klapa) */
function addDrawer(parts, o) {
  // o: {x0 (iç sol), iw (iç genişlik), zf (klapa altı), fh (klapa yükseklik), D, sBox, sFront}
  let Ls = 250;[250, 300, 350, 400, 450, 500, 550].forEach(l => { if (l <= o.D - T - 13) Ls = l; });
  const bw = o.iw - 26, bh = Math.max(50, o.fh - 40), zb = o.zf + 15, x0 = o.x0 + 13;
  parts.push(part('Çekmece yanı', MDF, [x0, T, zb, T, Ls, bh], o.sBox, { ex: [-100, -240, 0], band: Ls }));
  parts.push(part('Çekmece yanı', MDF, [x0 + bw - T, T, zb, T, Ls, bh], o.sBox, { ex: [100, -240, 0], band: Ls }));
  parts.push(part('Çekmece ön/arka', MDF, [x0 + T, T, zb, bw - 2 * T, T, bh], o.sBox, { ex: [0, -320, 0], band: bw - 2 * T }));
  parts.push(part('Çekmece ön/arka', MDF, [x0 + T, T + Ls - T, zb, bw - 2 * T, T, bh], o.sBox, { ex: [0, -160, 0], band: bw - 2 * T }));
  parts.push(part('Çekmece tabanı', ARK, [x0, T, zb - 3, bw, Ls, 3], o.sBox, { ex: [0, -240, -60] }));
  parts.push(part('Çekmece klapası', MDF, [o.x0 + 2, 0, o.zf, o.iw - 4, T, o.fh], o.sFront, { ex: [0, -200, 0], band: 2 * (o.iw - 4 + o.fh) }));
  return { Ls, bw, bh };
}

PROJECTS.push(
/* ============================================================ RAF & DEPOLAMA */
{
  id: 'yuzer-raf', name: 'Gizli Bağlantılı Yüzer Raf', cat: 'Raf & Depolama', level: 1, time: '2 saat',
  desc: 'Duvardaki gizli kadronun üzerine geçirilen içi boş kutu raf. Bağlantı elemanı görünmez, raf duvardan "yüzüyormuş" gibi durur.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi', 'Darbeli matkap', '8 mm beton matkap ucu'],
  extras: ['Ahşap tutkalı (D3)', 'Zımpara kağıdı 120'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 400, max: 1600, step: 10, def: 800 },
    { id: 'D', label: 'Derinlik', min: 150, max: 300, step: 10, def: 220 },
    { id: 'H', label: 'Kalınlık', min: 90, max: 140, step: 5, def: 100 },
  ],
  build(p) {
    const { L, D, H } = p, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Gizli kadronu duvara sabitle', text: `Kadronu su terazisiyle hizala, her 40 cm'de bir dübel + 8×80 vida ile duvara bağla. Kadronun üst yüzü rafın iç üst yüzüne denk gelecek.`, hw: [[V.dubel, Math.ceil(L / 400) + 1]], tip: 'Kadron ne kadar düz olursa raf o kadar düz durur; önce duvara ölçü çizgisi çiz.' });
    parts.push(part('Gizli kadron', L45, [T, D - 45, T, L - 2 * T, 45, 45], s1));
    const s2 = sb.add({ title: 'Raf kabuğunu topla', text: 'Alt tabla, ön kuşak ve iki uç kapağı tutkal + vida ile birleştir. Ön kuşak alt tablanın üzerine oturur.', hw: [[V.s450, Math.ceil(L / 150) + 6]] });
    parts.push(part('Alt / Üst tabla', MDF, [0, 0, 0, L, D, T], s2, { ex: [0, -200, -80], band: L + 2 * D }));
    parts.push(part('Ön kuşak', MDF, [0, 0, T, L, T, H - 2 * T], s2, { ex: [0, -260, 0], band: L }));
    parts.push(part('Uç kapağı', MDF, [0, T, T, T, D - T, H - 2 * T], s2, { ex: [-160, -200, 0], band: D }));
    parts.push(part('Uç kapağı', MDF, [L - T, T, T, T, D - T, H - 2 * T], s2, { ex: [160, -200, 0], band: D }));
    const s3 = sb.add({ title: 'Kadrona geçir ve üstü kapat', text: 'Kabuğu kadronun üzerine sür, alttan kadrona 20 cm arayla vidala. Sonra üst tablayı tutkal + vida ile kapat.', hw: [[V.s450, Math.ceil(L / 200) * 2 + 4]] });
    parts.push(part('Alt / Üst tabla', MDF, [0, 0, H - T, L, D, T], s3, { ex: [0, 0, 180], band: L + 2 * D }));
    if (D > 250) w.push('25 cm üstü derinlikte yüzer raf ağır yükte öne eğilir; kitap için 22 cm altı önerilir.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'kup-raf', name: 'Küp Raf (Kallax Tipi)', cat: 'Raf & Depolama', level: 2, time: '4–6 saat',
  desc: 'Satır ve sütun sayısı ayarlanabilen kare gözlü raf. Kutu sepetlerle depolama, yatay kullanımda TV altı ya da oda bölücü.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç', '8 mm ahşap kavela ucu (isteğe bağlı)'],
  extras: ['Ahşap tutkalı (D3)', 'Ahşap kavela 8×35 (isteğe bağlı)'],
  params: [
    { id: 'c', label: 'Sütun', min: 1, max: 5, step: 1, def: 3, unit: 'adet' },
    { id: 'r', label: 'Satır', min: 1, max: 5, step: 1, def: 3, unit: 'adet' },
    { id: 'g', label: 'Göz ölçüsü', min: 250, max: 400, step: 5, def: 330 },
    { id: 'D', label: 'Derinlik', min: 300, max: 450, step: 10, def: 390 },
    { id: 'back', label: 'Arkalık', type: 'bool', def: true },
  ],
  build(p) {
    const { c, r, g, D, back } = p, W = c * g + (c + 1) * T, H = r * g + (r + 1) * T, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Dış kasa', text: `Alt ve üst tablayı yanların arasına koy. Dış ölçü ${cm(W)} × ${cm(H)}. Her birleşime 3 vida + tutkal.`, hw: [[V.s450, 12]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [160, 0, 0], band: H }));
    parts.push(part('Alt / Üst', MDF, [T, 0, 0, W - 2 * T, D, T], s1, { band: W - 2 * T }));
    parts.push(part('Alt / Üst', MDF, [T, 0, H - T, W - 2 * T, D, T], s1, { ex: [0, 0, 180], band: W - 2 * T }));
    if (c > 1) {
      const s2 = sb.add({ title: 'Dikey bölmeler', text: `${c - 1} dikey bölmeyi ${cm(g)} göz aralığıyla yerleştir; alttan ve üstten 2'şer vida.`, hw: [[V.s450, (c - 1) * 4]] });
      for (let k = 1; k < c; k++) parts.push(part('Dikey bölme', MDF, [k * (g + T), 0, T, T, D, H - 2 * T], s2, { ex: [0, -240, 0], band: H - 2 * T }));
    }
    if (r > 1) {
      const s3 = sb.add({ title: 'Ara raflar', text: `Her göze kısa rafları ${cm(g)} yükseklikte yerleştir. Bölmeler içinden vida atılamayan raflarda kavela + tutkal kullan.`, hw: [[V.s450, (r - 1) * c * 4]], tip: `Rafları ${cm(g)} boyunda bir ölçü takozuna oturtarak yerleştirirsen bütün gözler eşit olur.` });
      for (let i = 1; i < r; i++) for (let j = 0; j < c; j++) parts.push(part('Göz rafı', MDF, [T + j * (g + T), 0, i * (g + T), g, D, T], s3, { ex: [0, -240, 0], band: g }));
    }
    if (back) {
      const s4 = sb.add({ title: 'Arkalığı çivile', text: 'Yüzüstü yatır, köşegenleri eşitle, arkalığı tüm kenar ve bölmelere 10 cm arayla çivile.', hw: [[V.civi, Math.round((2 * (W + H) + (c - 1) * H + (r - 1) * W) / 100)]], yaw: 145 });
      parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s4, { ex: [0, 260, 0] }));
    }
    sb.add({ title: 'Yerleştir ve sabitle', text: r >= 3 ? 'Dik kullanımda üst arkadan devrilme önleyici aparatla duvara bağla.' : 'Yere koy; dik kullanıyorsan duvara sabitle.', hw: r >= 3 ? [[V.devr, 1], [V.dubel, 2]] : [[V.ayak, 4]] });
    if (H > 1500 && !back) w.push('Yüksek küp raf arkalıksız yana yatabilir; arkalık ekleyin.');
    if (back && Math.min(W, H) > 2100) w.push('Arkalık tek levhadan çıkmaz; iki parça birleştirin.');
    if (W > 2440 || H > 2440) w.push('Yan ya da tabla boyu 244 cm üstü; levhadan tek parça çıkmayabilir.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'baharatlik', name: 'Duvar Baharatlığı', cat: 'Mutfak', level: 1, time: '2 saat',
  desc: 'Önü çıtalı, sığ duvar rafı. Baharat kavanozları, şişeler ya da küçük süs eşyaları için.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi', 'Darbeli matkap'],
  extras: ['Ahşap tutkalı (D3)', 'Zımpara kağıdı 120', 'Vernik (çıtalar için)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 300, max: 900, step: 10, def: 500 },
    { id: 'H', label: 'Yükseklik', min: 300, max: 800, step: 10, def: 500 },
    { id: 'D', label: 'Derinlik', min: 80, max: 160, step: 5, def: 110 },
    { id: 'n', label: 'Ara raf', min: 1, max: 4, step: 1, def: 2, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D } = p, iw = W - 2 * T, parts = [], sb = stepper(), w = [];
    let n = p.n; const gf = k => (H - 2 * T - k * T) / (k + 1);
    while (n > 1 && gf(n) < 70) n--;
    if (n < p.n) w.push(`Bu yükseklikte en fazla ${n} ara raf sığar; raf sayısı ${n} olarak hesaplandı.`);
    const gap = gf(n);
    const s1 = sb.add({ title: 'Kasa', text: 'Alt ve üst tablayı yanların arasına vidala.', hw: [[V.s450, 8]], tip: 'Sığ parçalarda vida kenara çok yakın; mutlaka 3 mm kılavuz delik aç.' });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-120, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [120, 0, 0], band: H }));
    parts.push(part('Alt / Üst', MDF, [T, 0, 0, iw, D, T], s1, { band: iw }));
    parts.push(part('Alt / Üst', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 140], band: iw }));
    const s2 = sb.add({ title: 'Rafları tak', text: `Raflar arası net ${cm(gap)}. Her uçtan 2 vida.`, hw: [[V.s450, n * 4]] });
    const zs = [T];
    for (let i = 0; i < n; i++) { const z = T + gap * (i + 1) + T * i; zs.push(z + T); parts.push(part('Raf', MDF, [T, 0, z, iw, D, T], s2, { ex: [0, -180, 0], band: iw })); }
    const s3 = sb.add({ title: 'Ön çıtaları tak', text: 'Her rafın ön kenarına, raf yüzünden itibaren çıtayı dik olarak yerleştir; yanlardan 1\'er vida. Kavanozlar öne düşmez.', hw: [[V.a440, zs.length * 2]] });
    zs.forEach(z => parts.push(part('Ön çıta', C45, [T, 0, z, iw, 20, 45], s3, { ex: [0, -160, 0] })));
    const s4 = sb.add({ title: 'Arkalık ve askı', text: 'Arkalığı çivile, üst köşelere 2 askı aparatı tak ve duvara as.', hw: [[V.civi, Math.round(2 * (W + H) / 100)], [V.asma, 2], [V.dubel, 2]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s4, { ex: [0, 200, 0] }));
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'camasir-rafi', name: 'Çamaşır Makinesi Üstü Raf', cat: 'Banyo & Çamaşır', level: 2, time: '4–5 saat',
  desc: 'Çamaşır ya da kurutma makinesinin etrafına oturan, üstünde raflar olan dolap gövdesi. Deterjan ve havlular için boşa giden alanı kullanır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi', 'Darbeli matkap'],
  extras: ['Ahşap tutkalı (D3)', 'Silikon (zemin teması için)'],
  params: [
    { id: 'mw', label: 'Makine genişliği', min: 550, max: 700, step: 5, def: 600 },
    { id: 'mh', label: 'Makine yüksekliği', min: 800, max: 900, step: 5, def: 850 },
    { id: 'H', label: 'Toplam yükseklik', min: 1600, max: 2400, step: 10, def: 2000 },
    { id: 'D', label: 'Derinlik', min: 580, max: 700, step: 10, def: 640 },
    { id: 'n', label: 'Üst raf', min: 1, max: 4, step: 1, def: 2, unit: 'adet' },
  ],
  build(p) {
    const { mw, mh, H, D, n } = p, iw = mw + 40, W = iw + 2 * T, z1 = mh + 100, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Yanları ve üst tablayı birleştir', text: `İç genişlik ${cm(iw)} — makinenin her yanında 2 cm titreşim boşluğu kalır. Üst tablayı yanların arasına vidala.`, hw: [[V.s450, 6]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s1, { ex: [160, 0, 0], band: H }));
    parts.push(part('Üst tabla', MDF, [T, 0, H - T, iw, D, T], s1, { ex: [0, 0, 180], band: iw }));
    const s2 = sb.add({ title: 'Makine üstü rafı ve arka kuşak', text: `Makine üstü rafını yerden ${cm(z1)} yüksekliğe (makinenin 10 cm üstü) yerleştir. Altına arka kuşağı vidala — gövdeyi sağlamlaştırır.`, hw: [[V.s450, 10]], tip: 'Kapağı üstten açılan makinelerde bu yükseklik yetmez; kapağı açıp ölçün.' });
    parts.push(part('Makine üstü raf', MDF, [T, 0, z1, iw, D, T], s2, { ex: [0, -260, 0], band: iw }));
    parts.push(part('Arka kuşak', MDF, [T, D - T, z1 - 100, iw, T, 100], s2, { ex: [0, 200, 0] }));
    const top0 = z1 + T, gap = (H - T - top0 - (n - 1) * T) / n;
    if (n > 1) {
      const s3 = sb.add({ title: 'Üst rafları tak', text: `Raflar arası net ${cm(gap)}.`, hw: [[V.s450, (n - 1) * 6]] });
      for (let i = 1; i < n; i++) parts.push(part('Raf', MDF, [T, 0, top0 + gap * i + T * (i - 1), iw, D, T], s3, { ex: [0, -240, 0], band: iw }));
    }
    sb.add({ title: 'Duvara sabitle', text: 'Gövdeyi makinenin üzerinden geçirerek yerine it. Yanların içinden L köşebentlerle duvara bağla; zemine değen kenarlara silikon çek (nem).', hw: [[V.lk, 4], [V.dubel, 4]], tip: 'Bu gövdenin tabanı yok; duvara sabitlenmeden kullanılmaz.' });
    if (gap < 250) w.push('Üst raflar arası ' + cm(gap) + '; deterjan şişeleri için dar.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'portmanto', name: 'Raflı Duvar Askılığı (Portmanto)', cat: 'Antre', level: 1, time: '2 saat',
  desc: 'Antre için askı panosu ve üstünde şapka/anahtar rafı. Kanca sayısı genişliğe göre önerilir.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi', 'Darbeli matkap'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1400, step: 10, def: 900 },
    { id: 'Hb', label: 'Pano yüksekliği', min: 150, max: 350, step: 10, def: 220 },
    { id: 'D', label: 'Raf derinliği', min: 150, max: 300, step: 10, def: 220 },
  ],
  build(p) {
    const { W, Hb, D } = p, hooks = Math.max(3, Math.round(W / 150)), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Panoyu ve konsolları birleştir', text: 'Konsolları panonun iki ucuna, arkadan vidala (konsollar panonun önünde, rafın altında kalır).', hw: [[V.s450, 4]] });
    parts.push(part('Pano', MDF, [0, D - T, 0, W, T, Hb], s1, { band: 2 * W + 2 * Hb }));
    parts.push(part('Konsol', MDF, [40, 0, Hb - 140, T, D - T, 140], s1, { ex: [0, -160, 0], band: D - T }));
    parts.push(part('Konsol', MDF, [W - 40 - T, 0, Hb - 140, T, D - T, 140], s1, { ex: [0, -160, 0], band: D - T }));
    const s2 = sb.add({ title: 'Rafı üstten bağla', text: 'Rafı panonun ve konsolların üzerine oturt, üstten vidala (vida başlarını macunla kapatabilirsin).', hw: [[V.s450, 6]] });
    parts.push(part('Raf', MDF, [0, 0, Hb, W, D, T], s2, { ex: [0, 0, 160], band: W + 2 * D }));
    sb.add({ title: 'Kancalar ve duvar', text: `${hooks} kancayı ${cm((W - 120) / (hooks - 1))} arayla panoya vidala. Panodan dübel ile duvara as.`, hw: [['Askı kancası', hooks], [V.dubel, 3]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'oyuncak-sandigi', name: 'Kapaklı Oyuncak Sandığı', cat: 'Çocuk Odası', level: 2, time: '3–4 saat',
  desc: 'Taşmalı kapaklı, menteşeli sandık. Oturak olarak da kullanılır. Kapak amortisörü ile parmak sıkışmasını önler.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Zımpara kağıdı 120'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1100, step: 10, def: 800 },
    { id: 'D', label: 'Derinlik', min: 350, max: 550, step: 10, def: 420 },
    { id: 'H', label: 'Yükseklik', min: 350, max: 600, step: 10, def: 450 },
  ],
  build(p) {
    const { W, D, H } = p, h = H - T, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Kasa', text: 'Ön ve arka panel tam genişlikte; yanlar aralarına girer. Tutkal + her köşeye 3 vida.', hw: [[V.s450, 12]] });
    parts.push(part('Ön / Arka', MDF, [0, 0, 0, W, T, h], s1, { ex: [0, -180, 0], band: W }));
    parts.push(part('Ön / Arka', MDF, [0, D - T, 0, W, T, h], s1, { ex: [0, 180, 0], band: W }));
    parts.push(part('Yan', MDF, [0, T, 0, T, D - 2 * T, h], s1, { ex: [-160, 0, 0], band: D - 2 * T }));
    parts.push(part('Yan', MDF, [W - T, T, 0, T, D - 2 * T, h], s1, { ex: [160, 0, 0], band: D - 2 * T }));
    const s2 = sb.add({ title: 'Tabanı tak', text: 'Tabanı kasanın içine, alt kenarla hizalı yerleştir ve dört yandan vidala. Havalandırma için tabana 2–3 adet 25 mm delik aç.', hw: [[V.s450, 10]] });
    parts.push(part('Taban', MDF, [T, T, 0, W - 2 * T, D - 2 * T, T], s2, { ex: [0, 0, -120] }));
    const s3 = sb.add({ title: 'Kapak ve menteşe', text: 'Kapak her yönden 1 cm taşar. Piyano menteşe ile arkaya bağla, bir yana kapak amortisörü (yavaş kapanma) tak.', hw: [[`Piyano menteşe ${cm(W - 40)}`, 1], ['Kapak amortisörü (yavaş kapanan)', 1], [V.ayak, 4]], tip: 'Çocuk odasında amortisörsüz kapak kullanma; kapak düşerek parmak sıkıştırır.' });
    parts.push(part('Kapak', MDF, [-10, -10, h, W + 20, D + 20, T], s3, { ex: [0, 0, 200], band: 2 * (W + 20) + 2 * (D + 20) }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'cocuk-basamagi', name: 'Çocuk Basamağı', cat: 'Çocuk Odası', level: 1, time: '2 saat',
  desc: 'Lavabo ve tezgaha uzanmak için iki basamaklı sağlam tabure.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Dekupaj testere (köşe kesimi için)'],
  extras: ['Ahşap tutkalı (D3)', 'Kaymaz bant / kaymaz ayak'],
  params: [
    { id: 'W', label: 'Genişlik', min: 350, max: 550, step: 10, def: 420 },
    { id: 'H', label: 'Üst basamak', min: 300, max: 450, step: 10, def: 380 },
    { id: 'D', label: 'Derinlik', min: 300, max: 420, step: 10, def: 360 },
  ],
  build(p) {
    const { W, H, D } = p, iw = W - 2 * T, h1 = Math.round(H / 2 / 10) * 10, half = Math.round(D / 2), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yanlar ve alt basamak', text: `Alt basamağın üst yüzü yerden ${cm(h1)}. Altına ön kuşağı koy. Tutkal + her uca 3 vida.`, hw: [[V.s450, 10]], tip: `Yanların ön üst köşesini ${cm(half)} × ${cm(H - h1)} kesersen basamak daha şık görünür ve köşe çarpmaz.` });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H - T], s1, { ex: [-140, 0, 0], band: 2 * H + D }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H - T], s1, { ex: [140, 0, 0], band: 2 * H + D }));
    parts.push(part('Alt basamak', MDF, [T, 0, h1 - T, iw, D, T], s1, { ex: [0, -180, 0], band: iw }));
    parts.push(part('Ön kuşak', MDF, [T, 0, h1 - T - 80, iw, T, 80], s1, { ex: [0, -140, 0], band: iw }));
    const s2 = sb.add({ title: 'Arka panel', text: 'Arka paneli alt basamakla üst basamak arasına yerleştir, yanlardan vidala.', hw: [[V.s450, 6]] });
    parts.push(part('Arka panel', MDF, [T, D - T, h1, iw, T, H - T - h1], s2, { ex: [0, 180, 0] }));
    const s3 = sb.add({ title: 'Üst basamak', text: 'Üst basamak arka yarıda; yanlara ve arka panele vidala. Basamaklara kaymaz bant yapıştır.', hw: [[V.s450, 6]] });
    parts.push(part('Üst basamak', MDF, [T, half, H - T, iw, D - half, T], s3, { ex: [0, 0, 160], band: iw }));
    return { parts, steps: sb.steps, warnings: H > 420 ? ['Üst basamak yüksek; çocuk kullanımında devrilmeye karşı derinliği artırın.'] : [] };
  },
},
/* ============================================================ SALON */
{
  id: 'tv-unitesi', name: 'TV Ünitesi', cat: 'Salon', level: 2, time: '5–6 saat',
  desc: 'Bazalı, bölmeli alçak TV ünitesi. Bölme sayısı ve her gözde ara raf ayarlanabilir; arkada kablo geçişi.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, '60 mm panç ucu (kablo deliği)'],
  extras: ['Ahşap tutkalı (D3)', 'Kablo geçiş rozeti 60 mm'],
  params: [
    { id: 'W', label: 'Genişlik', min: 1000, max: 2200, step: 10, def: 1600 },
    { id: 'H', label: 'Yükseklik', min: 380, max: 600, step: 10, def: 480 },
    { id: 'D', label: 'Derinlik', min: 320, max: 480, step: 10, def: 400 },
    { id: 'n', label: 'Bölme', min: 2, max: 5, step: 1, def: 3, unit: 'adet' },
    { id: 'sh', label: 'Gözlerde ara raf', type: 'bool', def: true },
  ],
  build(p) {
    const { W, H, D, n, sh } = p, B = 80, iw = W - 2 * T, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Gövde: yanlar, taban, baza', text: `Tabanı yerden ${cm(B)} yükseğe, bazayı 3 cm içeriden yerleştir.`, hw: [[V.s450, 10]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, H - T], s1, { ex: [-160, 0, 0], band: H - T }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H - T], s1, { ex: [160, 0, 0], band: H - T }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 30, 0, iw, T, B], s1, { ex: [0, -140, 0] }));
    const cw = (iw - (n - 1) * T) / n, z0 = B + T, ih = H - T - z0;
    const s2 = sb.add({ title: 'Dikey bölmeler', text: `Göz genişliği ${cm(cw)}. Bölmeleri tabandan alttan vidala.`, hw: [[V.s450, (n - 1) * 3]] });
    for (let k = 1; k < n; k++) parts.push(part('Bölme', MDF, [T + k * cw + (k - 1) * T, 0, z0, T, D, ih], s2, { ex: [0, -240, 0], band: ih }));
    if (sh) {
      const s3 = sb.add({ title: 'Ara rafları tak', text: 'Her gözde rafı ortaya yerleştir. Vida atılamayan yerlerde raf pimi kullan (ayarlı raf).', hw: [[V.pim, n * 4]] });
      const zr = z0 + (ih - T) / 2;
      for (let k = 0; k < n; k++) parts.push(part('Ara raf', MDF, [T + k * (cw + T), 0, zr, cw, D - 20, T], s3, { ex: [0, -240, 0], band: cw }));
    }
    const s4 = sb.add({ title: 'Üst tabla', text: 'Üst tablayı yanların ve bölmelerin üzerine oturt; içeriden L köşebent ya da üstten gizlenmiş vida ile bağla.', hw: [[V.lk, 2 + n], [V.s416, 2 * (2 + n)]] });
    parts.push(part('Üst tabla', MDF, [0, 0, H - T, W, D + 3, T], s4, { ex: [0, 0, 180], band: 2 * W + 2 * D }));
    const s5 = sb.add({ title: 'Arkalık ve kablo deliği', text: 'Arkalığı çivile. Her gözün arkasında 60 mm kablo deliği aç, rozet tak.', hw: [[V.civi, Math.round((2 * (W + H) + (n - 1) * H) / 100)], ['Kablo geçiş rozeti', n]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H - T], s5, { ex: [0, 220, 0] }));
    if (cw > 800) w.push('Göz genişliği ' + cm(cw) + '; ağır cihazlarda ara raf sehim yapar, bölme ekleyin.');
    if (W > 2100) w.push('Üst tabla 210 cm üstü; levha boyuna (280 cm) dikkat, ek yerine gerek olabilir.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'yan-sehpa', name: 'Yan Sehpa', cat: 'Salon', level: 1, time: '2–3 saat',
  desc: 'Koltuk yanı için alt raflı küçük sehpa. İlk kereste projesi olarak idealdir.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Vernik ya da ahşap yağı'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 350, max: 650, step: 10, def: 450 },
    { id: 'Wd', label: 'Genişlik', min: 350, max: 600, step: 10, def: 450 },
    { id: 'H', label: 'Yükseklik', min: 450, max: 650, step: 10, def: 550 },
    { id: 'shelf', label: 'Alt raf', type: 'bool', def: true },
  ],
  build(p) { return tableFrame(p, { legMat: L45, k: 45, i: 20, shelves: p.shelf ? [120] : [] }); },
},
{
  id: 'konsol-masa', name: 'Konsol Masa', cat: 'Antre', level: 2, time: '3–4 saat',
  desc: 'Antre ya da koltuk arkası için dar ve uzun konsol. Alt rafta sepet veya ayakkabı durur.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Gizli vida (pocket hole) aparatı — isteğe bağlı'],
  extras: ['Ahşap tutkalı (D3)', 'Vernik ya da ahşap yağı'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 800, max: 1600, step: 10, def: 1200 },
    { id: 'Wd', label: 'Derinlik', min: 280, max: 450, step: 10, def: 350 },
    { id: 'H', label: 'Yükseklik', min: 700, max: 850, step: 10, def: 780 },
    { id: 'shelf', label: 'Alt raf', type: 'bool', def: true },
  ],
  build(p) {
    const r = tableFrame(p, { legMat: L45, k: 45, i: 20, shelves: p.shelf ? [120] : [] });
    r.steps[r.steps.length - 1].text += ' Dar ve yüksek olduğu için üst arkadan duvara bir L köşebentle sabitle.';
    r.steps[r.steps.length - 1].hw = [[V.ayak, 4], [V.lk, 1], [V.dubel, 1]];
    return r;
  },
},
{
  id: 'yemek-masasi', name: 'Yemek Masası', cat: 'Mutfak', level: 2, time: '6–8 saat',
  desc: '7×7 kadron ayaklı, kuşaklı çiftlik tipi yemek masası. Uzun masalarda orta kuşak otomatik eklenir.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Gizli vida (pocket hole) aparatı', 'Eksantrik zımpara'],
  extras: ['Ahşap tutkalı (D3)', 'Mobilya cilası / poliüretan vernik (2–3 kat)'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 1000, max: 2200, step: 10, def: 1600 },
    { id: 'Wd', label: 'Genişlik', min: 700, max: 1000, step: 10, def: 850 },
    { id: 'H', label: 'Yükseklik', min: 720, max: 780, step: 5, def: 750 },
  ],
  build(p) {
    const r = tableFrame(p, { legMat: L70, k: 70, i: 40, topMat: KON, finish: `Masa yaklaşık ${Math.max(4, Math.floor(p.L / 600) * 2)} kişiliktir. Tabla kenarlarını yuvarlat. Yemek masası suya ve sıcağa maruz kalır: 2–3 kat poliüretan vernik, katlar arasında 240 kum zımpara.` });
    if (p.L > 2440) r.warnings.push('Tabla kontrplak boyundan (244 cm) uzun.');
    return r;
  },
},
/* ============================================================ MUTFAK */
{
  id: 'servis-arabasi', name: 'Tekerlekli Mutfak Arabası', cat: 'Mutfak', level: 2, time: '4–5 saat',
  desc: 'Tezgah yüksekliğinde, iki alt raflı, tekerlekli mutfak adası / servis arabası.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Gıdaya uygun ahşap yağı (tabla için)'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 600, max: 1200, step: 10, def: 800 },
    { id: 'Wd', label: 'Derinlik', min: 400, max: 650, step: 10, def: 500 },
    { id: 'H', label: 'Tabla yüksekliği', min: 800, max: 950, step: 10, def: 900 },
    { id: 'two', label: 'İki alt raf', type: 'bool', def: true },
  ],
  build(p) {
    const cz = 75;
    const r = tableFrame(p, { legMat: L45, k: 45, i: 0, casterH: cz, shelves: p.two ? [cz + 80, Math.round((p.H + cz) / 2 / 10) * 10] : [cz + 80],
      finish: `Ayak altlarına tekerlekleri vidala (2 frenli + 2 frensiz). Tekerlek yüksekliği ${cm(cz)} ayak boyundan düşülmüştür. Tablaya gıdaya uygun yağ sür.`,
      finishHw: [['Tabla tipi tekerlek 75 mm (frenli)', 2], ['Tabla tipi tekerlek 75 mm (frensiz)', 2], [V.a440, 16]] });
    return r;
  },
},
/* ============================================================ ÇALIŞMA */
{
  id: 'calisma-masasi', name: 'Çalışma Masası', cat: 'Çalışma Odası', level: 1, time: '3 saat',
  desc: 'İki yan panelli, ön perdeli sade çalışma / bilgisayar masası. Diz boşluğu geniş, kablo arkadan iner.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Kablo kanalı (isteğe bağlı)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 900, max: 1800, step: 10, def: 1200 },
    { id: 'D', label: 'Derinlik', min: 500, max: 800, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 700, max: 780, step: 5, def: 750 },
  ],
  build(p) {
    const { W, D, H } = p, iw = W - 2 * T, h = H - T, yb = D - 60 - T, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Yanları ve perdeyi birleştir', text: `Ön perde (modesty panel) arkadan 6 cm içeride, masanın üst kısmında; alt kuşak yerden 10 cm. Perde masanın yana sallanmasını önler.`, hw: [[V.s450, 12]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, h], s1, { ex: [-160, 0, 0], band: h + D }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, h], s1, { ex: [160, 0, 0], band: h + D }));
    parts.push(part('Perde', MDF, [T, yb, h - 400, iw, T, 400], s1, { ex: [0, 200, 0], band: iw }));
    parts.push(part('Alt kuşak', MDF, [T, yb, 100, iw, T, 100], s1, { ex: [0, 200, 0] }));
    const s2 = sb.add({ title: 'Tablayı bağla', text: 'Tablayı yanların ve perdenin üzerine oturt; içeriden L köşebentlerle bağla. Arka kenarda kablo için 6 cm boşluk kalır.', hw: [[V.lk, 6], [V.s416, 12]] });
    parts.push(part('Tabla', MDF, [0, 0, h, W, D, T], s2, { ex: [0, 0, 200], band: 2 * W + 2 * D }));
    sb.add({ title: 'Son kontrol', text: 'Ayak pabuçlarını yapıştır, sallantı varsa ayarlı ayak kullan.', hw: [[V.ayak, 4]] });
    if (iw > 1400) w.push('140 cm üstü açıklıkta 18 mm tabla esneyebilir; ortaya destek ya da tabla altına çıta ekleyin.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'monitor-yukseltici', name: 'Monitör Yükseltici', cat: 'Çalışma Odası', level: 1, time: '1 saat',
  desc: 'Monitörü göz hizasına kaldıran, altında klavye saklanan masa üstü raf.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Keçe ayak'],
  params: [
    { id: 'W', label: 'Genişlik', min: 400, max: 1000, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 80, max: 180, step: 5, def: 120 },
    { id: 'D', label: 'Derinlik', min: 180, max: 300, step: 10, def: 230 },
  ],
  build(p) {
    const { W, H, D } = p, x1 = 40, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Ayaklar ve arka kuşak', text: 'İki ayağı uçlardan 4 cm içeride dik tut, arka kuşağı aralarına vidala.', hw: [[V.s450, 4]] });
    parts.push(part('Ayak', MDF, [x1, 0, 0, T, D, H - T], s1, { ex: [-120, 0, 0], band: D + 2 * (H - T) }));
    parts.push(part('Ayak', MDF, [W - x1 - T, 0, 0, T, D, H - T], s1, { ex: [120, 0, 0], band: D + 2 * (H - T) }));
    parts.push(part('Arka kuşak', MDF, [x1 + T, D - T, H - T - 60, W - 2 * x1 - 2 * T, T, 60], s1, { ex: [0, 140, 0] }));
    const s2 = sb.add({ title: 'Tablayı bağla', text: 'Tablayı üstten vidala, vida başlarını havşala ve macunla.', hw: [[V.s450, 6], [V.ayak, 4]] });
    parts.push(part('Tabla', MDF, [0, 0, H - T, W, D, T], s2, { ex: [0, 0, 140], band: 2 * W + 2 * D }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ YATAK ODASI */
{
  id: 'sifonyer', name: 'Çekmeceli Şifonyer', cat: 'Yatak Odası', level: 3, time: '10–12 saat',
  desc: 'Teleskopik raylı 3–6 çekmeceli şifonyer. Çekmece kutuları ray boyuna göre otomatik ölçülendirilir.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç', 'Ray montaj şablonu (ya da ölçü takozları)'],
  extras: ['Ahşap tutkalı (D3)', 'Çift taraflı bant (klapa ayarı için)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 500, max: 1000, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 600, max: 1300, step: 10, def: 950 },
    { id: 'D', label: 'Derinlik', min: 380, max: 560, step: 10, def: 450 },
    { id: 'n', label: 'Çekmece', min: 3, max: 6, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D } = p, B = 80, iw = W - 2 * T, sh = H - T, parts = [], sb = stepper(), w = [];
    let n = p.n; const ff = k => (sh - T - B - T - (k + 1) * 3) / k;
    while (n > 1 && ff(n) < 100) n--;
    if (n < p.n) w.push(`Bu yükseklikte en fazla ${n} çekmece sığar; çekmece sayısı ${n} olarak hesaplandı.`);
    const s1 = sb.add({ title: 'Gövde', text: `Tabanı ${cm(B)} yükseğe, bazayı öne sıfır yerleştir. Yanlara tutkal + vida.`, hw: [[V.s450, 10]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, sh], s1, { ex: [-160, 0, 0], band: sh }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, sh], s1, { ex: [160, 0, 0], band: sh }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 0, 0, iw, T, B], s1, { ex: [0, -140, 0], band: iw }));
    parts.push(part('Üst kuşak', MDF, [T, D - 100, sh - T, iw, 100, T], s1, { ex: [0, 0, 120] }));
    parts.push(part('Üst kuşak', MDF, [T, 0, sh - T, iw, 100, T], s1, { ex: [0, 0, 120] }));
    const s2 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitleyip arkalığı çivile. Çekmeceler gönyesiz gövdede sürtünür; bu adım önemli.', hw: [[V.civi, Math.round(2 * (W + sh) / 100)]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, sh], s2, { ex: [0, 220, 0] }));
    const s3 = sb.add({ title: 'Üst tabla', text: 'Üst tabla önden ve yanlardan 1 cm taşar; üst kuşaklardan alttan vidala.', hw: [[V.s416, 10]] });
    parts.push(part('Üst tabla', MDF, [-10, -10, sh, W + 20, D + 13, T], s3, { ex: [0, 0, 200], band: 2 * (W + 20) + 2 * (D + 13) }));
    const sBox = sb.add({ title: 'Çekmece kutularını topla', text: '', hw: [] });
    const sFront = sb.add({ title: 'Raylar ve klapalar', text: '', hw: [] });
    const z0 = B + T, z1 = sh - T, fh = (z1 - z0 - (n + 1) * 3) / n;
    let info;
    for (let k = 0; k < n; k++) info = addDrawer(parts, { x0: T, iw, zf: z0 + 3 + k * (fh + 3), fh, D, sBox, sFront });
    sb.steps[sBox - 1].text = `${n} kutu, her biri ${cm(info.bw)} × ${cm(info.Ls)} × ${cm(info.bh)}. Ön/arka parçaları yanların arasına vidala, tabanı alttan çivile.`;
    sb.steps[sBox - 1].hw = [[V.s450, n * 8], [V.civi, n * 16]];
    sb.steps[sFront - 1].text = `Rayları alttan başlayarak her klapa hizasının 1,5 cm üstüne vidala. Klapalar arasında 0,3 cm boşluk kalır; klapayı içeriden 4 kısa vida ile bağla.`;
    sb.steps[sFront - 1].hw = [[`Teleskopik çekmece rayı ${cm(info.Ls)} (çift)`, n], [V.s416, n * 12], [V.kulp, n]];
    sb.steps[sFront - 1].tip = 'Ray hizası için klapa yüksekliğinde takozlar kes; en alttan başlayıp takozu yukarı taşıyarak her rayı aynı yükseklikte vidala.';
    sb.add({ title: 'Devrilme önleyici', text: 'Çekmeceler dolu açıldığında şifonyer öne devrilebilir. Üst arkadan duvara mutlaka bağla.', hw: [[V.devr, 1], [V.dubel, 2], [V.ayak, 4]] });
    if (iw > 900) w.push('90 cm üstü çekmece eğilir; iki sütunlu tasarım önerilir.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'yatak-basligi', name: 'Tahta Yatak Başlığı', cat: 'Yatak Odası', level: 1, time: '3 saat',
  desc: 'Yatak genişliğine göre ölçülenen, yatay tahtalı rustik yatak başlığı. Duvara ya da karyolaya bağlanır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Su terazisi'],
  extras: ['Ahşap tutkalı (D3)', 'Ahşap boyası / vernik'],
  params: [
    { id: 'Wb', label: 'Yatak genişliği', min: 900, max: 2000, step: 10, def: 1600 },
    { id: 'H', label: 'Başlık yüksekliği', min: 900, max: 1500, step: 10, def: 1200 },
    { id: 'zs', label: 'Tahtaların başladığı yükseklik', min: 300, max: 700, step: 10, def: 450 },
  ],
  build(p) {
    const { Wb, zs } = p, W = Wb + 60, rows = Math.max(2, Math.floor((p.H - zs) / 95)), Ht = zs + rows * 95, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Dikmeleri hazırla', text: `İki dikmeyi uçlardan 5 cm içeride, aralarındaki ölçü eşit olacak şekilde yere yatır. Tahtaların başlangıç yüksekliğini (${cm(zs)}) işaretle.`, hw: [] });
    parts.push(part('Dikme', K95, [50, 20, 0, 95, 45, Ht], s1));
    parts.push(part('Dikme', K95, [W - 145, 20, 0, 95, 45, Ht], s1));
    const s2 = sb.add({ title: 'Tahtaları vidala', text: `${rows} sıra tahtayı yukarıdan aşağı dikmelere vidala; her uca 2 vida. Toplam genişlik ${cm(W)} (yatağın her yanından 3 cm taşar).`, hw: [[V.a440, rows * 4]], tip: 'Tahtalar arasına 2–3 mm çıta koyarak çizgili görünüm de verebilirsin.' });
    for (let r = 0; r < rows; r++) parts.push(part('Yatay tahta', A95, [0, 0, zs + r * 95, W, 20, 95], s2, { ex: [0, -160, 0] }));
    const s3 = sb.add({ title: 'Üst kapak ve montaj', text: 'Üst kapak tahtasını yatık olarak üstten vidala. Başlığı karyola gövdesine cıvatayla ya da duvara dübelle bağla.', hw: [[V.a440, 6], [V.dubel, 4]] });
    parts.push(part('Üst kapak', A95, [-15, -15, Ht, W + 30, 95, 20], s3, { ex: [0, 0, 140] }));
    return { parts, steps: sb.steps, warnings: W > 3000 ? ['Tahta boyu 300 cm üstü; ek gerekir.'] : [] };
  },
},
{
  id: 'karyola', name: 'Platform Karyola', cat: 'Yatak Odası', level: 3, time: '1–2 gün',
  desc: 'Kalas çerçeveli, orta kirişli, latalı sağlam karyola. Yatak ölçüsünü gir, tüm kesimler buna göre hesaplanır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Daire testere', '10 mm matkap ucu (cıvata)'],
  extras: ['Ahşap tutkalı (D3)', 'Vernik / boya'],
  params: [
    { id: 'Wm', label: 'Yatak eni', min: 900, max: 2000, step: 10, def: 1600 },
    { id: 'Lm', label: 'Yatak boyu', min: 1900, max: 2100, step: 10, def: 2000 },
    { id: 'zr', label: 'Çerçeve yerden yüksekliği', min: 150, max: 400, step: 10, def: 250 },
  ],
  build(p) {
    const { Wm, Lm, zr } = p, IW = Wm + 20, IL = Lm + 20, OX = IW + 90, OY = IL + 90, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Dış çerçeve', text: `Uzun kirişlerin uçlarına baş ve ayak kirişlerini bindir. Her köşeye 3 adet 5×70 vida + tutkal. İç ölçü ${cm(IW)} × ${cm(IL)} (yatağın her yanında 1 cm pay).`, hw: [[V.a570, 12]], tip: 'Köşegenleri ölçmeden vidaları sıkma; yatak çarpık çerçeveye oturmaz.' });
    parts.push(part('Baş / ayak kirişi', K95, [0, 0, zr, OX, 45, 95], s1, { ex: [0, -180, 0] }));
    parts.push(part('Baş / ayak kirişi', K95, [0, OY - 45, zr, OX, 45, 95], s1, { ex: [0, 180, 0] }));
    parts.push(part('Uzun kiriş', K95, [0, 45, zr, 45, IL, 95], s1, { ex: [-160, 0, 0] }));
    parts.push(part('Uzun kiriş', K95, [OX - 45, 45, zr, 45, IL, 95], s1, { ex: [160, 0, 0] }));
    const s2 = sb.add({ title: 'Ayaklar ve orta kiriş', text: `Köşe ayaklarını çerçevenin iç köşelerine, orta ayakları uzun kirişlerin ortasına vidala. Orta kirişi baş ve ayak kirişi arasına, latalarla aynı seviyeye gelecek şekilde (2 cm aşağı) yerleştir.`, hw: [[V.a570, 28]] });
    const hl = zr + 75;
    [[45, 45], [OX - 115, 45], [45, OY - 115], [OX - 115, OY - 115]].forEach(([x, y]) => parts.push(part('Ayak', L70, [x, y, 0, 70, 70, hl], s2)));
    parts.push(part('Orta kiriş', K95, [OX / 2 - 22.5, 45, zr - 20, 45, IL, 95], s2, { ex: [0, 0, -140] }));
    parts.push(part('Orta ayak', L70, [OX / 2 - 35, OY / 2 - 35, 0, 70, 70, zr - 20], s2, { ex: [0, 0, -140] }));
    parts.push(part('Yan orta ayak', L70, [45, OY / 2 - 35, 0, 70, 70, zr + 30], s2));
    parts.push(part('Yan orta ayak', L70, [OX - 115, OY / 2 - 35, 0, 70, 70, zr + 30], s2));
    const s3 = sb.add({ title: 'Lata taşıyıcıları', text: 'Uzun kirişlerin iç yüzüne, üst kenardan 2 cm aşağıda lata taşıyıcı çıtaları vidala.', hw: [[V.a450, Math.ceil(IL / 250) * 2]] });
    parts.push(part('Lata taşıyıcı', C45, [45, 115, zr + 30, 20, IL - 140, 45], s3, { ex: [120, 0, 0] }));
    parts.push(part('Lata taşıyıcı', C45, [OX - 65, 115, zr + 30, 20, IL - 140, 45], s3, { ex: [-120, 0, 0] }));
    const ns = Math.floor((IL + 60) / 155), gap = (IL - ns * 95) / (ns - 1);
    const s4 = sb.add({ title: 'Lataları diz', text: `${ns} latayı ${cm(gap)} arayla diz; her latayı iki uçtan ve orta kirişten vidala. Lata arası 7 cm'yi geçmemeli (yatak garantisi için).`, hw: [[V.a440, ns * 3]], tip: `${cm(gap)} boyunda bir ara takozu kes; latalar hep eşit aralıklı olur.` });
    for (let k = 0; k < ns; k++) parts.push(part('Lata', A95, [65, 45 + k * (95 + gap), zr + 75, OX - 130, 95, 20], s4, { ex: [0, 0, 160] }));
    if (gap > 70) w.push('Lata arası ' + cm(gap) + '; 7 cm üstü yataklara zarar verir.');
    if (Wm >= 1400 && Lm > 2000) w.push('Uzun kirişler 3 m kereste boyuna yakın; satın alırken düzlüğünü kontrol edin.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
/* ============================================================ BAHÇE & BALKON */
{
  id: 'bahce-banki', name: 'Bahçe Bankı', cat: 'Bahçe & Balkon', level: 2, time: '4–5 saat',
  desc: 'Kalas ayaklı, tahta oturaklı sırtlıksız bahçe / balkon bankı.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Dış cephe ahşap koruyucu', 'Galvaniz vida tercih edin'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 800, max: 1800, step: 10, def: 1200 },
    { id: 'D', label: 'Oturak derinliği', min: 300, max: 450, step: 10, def: 380 },
    { id: 'H', label: 'Oturma yüksekliği', min: 400, max: 480, step: 5, def: 450 },
  ],
  build(p) {
    const { L, D, H } = p, lh = H - 20, zt = lh - 95, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Uç çerçeveleri', text: 'Her uçta iki ayağı üst ve alt kısa kirişle birleştir. Her birleşime 2 adet 5×70 vida.', hw: [[V.a570, 16]] });
    [[0, 0], [L - 45, 0], [0, D - 95], [L - 45, D - 95]].forEach(([x, y]) => parts.push(part('Ayak', K95, [x, y, 0, 45, 95, lh], s1)));
    [0, L - 45].forEach(x => {
      parts.push(part('Kısa kiriş', K95, [x, 95, zt, 45, D - 190, 95], s1));
      parts.push(part('Kısa kiriş', K95, [x, 95, 150, 45, D - 190, 95], s1));
    });
    const mid = L > 1300;
    const s2 = sb.add({ title: 'Uzun kirişler', text: `Uç çerçeveleri ön ve arka uzun kirişle birleştir; alttan ortadan bir alt kiriş geçir.${mid ? ' Oturağın ortasına destek kirişi ekle.' : ''}`, hw: [[V.a570, 12 + (mid ? 4 : 0)]] });
    parts.push(part('Uzun kiriş', K95, [45, 0, zt, L - 90, 45, 95], s2, { ex: [0, -160, 0] }));
    parts.push(part('Uzun kiriş', K95, [45, D - 45, zt, L - 90, 45, 95], s2, { ex: [0, 160, 0] }));
    parts.push(part('Alt kiriş', K95, [45, D / 2 - 22.5, 150, L - 90, 45, 95], s2, { ex: [0, 0, -100] }));
    if (mid) parts.push(part('Orta destek', K95, [L / 2 - 22.5, 45, zt, 45, D - 90, 95], s2, { ex: [0, 0, -120] }));
    const ns = Math.max(3, Math.floor((D + 10) / 105)), g = (D - ns * 95) / (ns - 1);
    const s3 = sb.add({ title: 'Oturak tahtaları', text: `${ns} tahtayı ${cm(g)} su aralığıyla diz, her kirişe 2 vida.`, hw: [[V.a450, ns * (mid ? 6 : 4)]], tip: 'Tahta uçlarını zımparayla yuvarlat; dış mekanda keskin köşe çabuk kıymık yapar.' });
    for (let k = 0; k < ns; k++) parts.push(part('Oturak tahtası', A95, [0, k * (95 + g), lh, L, 95, 20], s3, { ex: [0, 0, 160] }));
    sb.add({ title: 'Koruma', text: 'Tüm yüzeylere 2 kat dış cephe ahşap koruyucu sür; ayak altlarına plastik pabuç tak (zeminden su çekmesin).', hw: [[V.ayak, 4]] });
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'bahce-yatagi', name: 'Yükseltilmiş Bahçe Yatağı', cat: 'Bahçe & Balkon', level: 1, time: '3 saat',
  desc: 'Sebze ve çiçek için tabansız yükseltilmiş tarh. Uzun kenarlarda ara dikme otomatik eklenir.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Dış cephe ahşap koruyucu', 'Jeotekstil keçe', 'Galvaniz vida'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 800, max: 2400, step: 10, def: 1600 },
    { id: 'Wd', label: 'Genişlik', min: 500, max: 1200, step: 10, def: 800 },
    { id: 'rows', label: 'Tahta sırası', min: 1, max: 4, step: 1, def: 2, unit: 'sıra' },
  ],
  build(p) {
    const { L, Wd, rows } = p, t = 20, b = 140, k = 45, Hh = rows * b, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Uç panelleri', text: `Kısa tahtaları köşe dikmelerine vidala; dikmeler kutunun içinde kalır.`, hw: [[V.a440, rows * 8]] });
    [[t, t], [L - t - k, t], [t, Wd - t - k], [L - t - k, Wd - t - k]].forEach(([x, y]) => parts.push(part('Köşe dikmesi', L45, [x, y, 0, k, k, Hh], s1)));
    for (let r = 0; r < rows; r++) {
      parts.push(part('Kısa tahta', T140, [0, t, r * b, t, Wd - 2 * t, b], s1, { ex: [-140, 0, 0] }));
      parts.push(part('Kısa tahta', T140, [L - t, t, r * b, t, Wd - 2 * t, b], s1, { ex: [140, 0, 0] }));
    }
    const mid = L > 1200;
    const s2 = sb.add({ title: 'Uzun tahtalar', text: `Uzun tahtaları uç panellere vidala.${mid ? ' Uzun kenarların ortasına içeriden ara dikme ekle — toprak basıncı kenarı şişirmesin.' : ''}`, hw: [[V.a440, rows * 8 + (mid ? rows * 4 : 0)]] });
    for (let r = 0; r < rows; r++) {
      parts.push(part('Uzun tahta', T140, [0, 0, r * b, L, t, b], s2, { ex: [0, -180, 0] }));
      parts.push(part('Uzun tahta', T140, [0, Wd - t, r * b, L, t, b], s2, { ex: [0, 180, 0] }));
    }
    if (mid) {
      parts.push(part('Ara dikme', L45, [L / 2 - k / 2, t, 0, k, k, Hh], s2));
      parts.push(part('Ara dikme', L45, [L / 2 - k / 2, Wd - t - k, 0, k, k, Hh], s2));
    }
    sb.add({ title: 'Yerleştir ve doldur', text: 'Zemini düzle, yatağı yerleştir. İç yüzlere jeotekstil zımbala, tabana köstebek teli serebilirsin. Toprakla doldur.', hw: [] });
    if (L > 3000) w.push('Tahta boyu 300 cm üstü.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'ahsap-kasa', name: 'Ahşap Kasa (Sandık)', cat: 'Raf & Depolama', level: 1, time: '1–2 saat',
  desc: 'Aralıklı tahtalı klasik meyve kasası. Üst üste dizilerek raf, ayak eklenerek sehpa olur.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Ahşap yağı / eskitme boyası'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 350, max: 700, step: 10, def: 500 },
    { id: 'Wd', label: 'Genişlik', min: 250, max: 450, step: 10, def: 350 },
    { id: 'rows', label: 'Tahta sırası', min: 2, max: 4, step: 1, def: 3, unit: 'sıra' },
  ],
  build(p) {
    const { L, Wd, rows } = p, t = 20, b = 95, g = 12, Hh = rows * b + (rows - 1) * g, parts = [], sb = stepper();
    const nb = Math.max(2, Math.floor((L + 10) / (b + 10))), gb = (L - nb * b) / (nb - 1);
    const s1 = sb.add({ title: 'Taban tahtaları', text: `${nb} tahtayı ${cm(gb)} aralıkla yere diz; bunlar kasanın tabanı olacak.`, hw: [] });
    for (let k = 0; k < nb; k++) parts.push(part('Taban tahtası', A95, [k * (b + gb), 0, 0, b, Wd, t], s1));
    const s2 = sb.add({ title: 'Uç panelleri', text: `Her uçta iki köşe çıtasına ${rows} kısa tahtayı ${cm(g)} aralıkla vidala.`, hw: [[V.a440, rows * 8]] });
    [[t, t], [L - t - 20, t], [t, Wd - t - 45], [L - t - 20, Wd - t - 45]].forEach(([x, y]) => parts.push(part('Köşe çıtası', C45, [x, y, t, 20, 45, Hh], s2)));
    for (let r = 0; r < rows; r++) {
      parts.push(part('Kısa tahta', A95, [0, t, t + r * (b + g), t, Wd - 2 * t, b], s2, { ex: [-120, 0, 0] }));
      parts.push(part('Kısa tahta', A95, [L - t, t, t + r * (b + g), t, Wd - 2 * t, b], s2, { ex: [120, 0, 0] }));
    }
    const s3 = sb.add({ title: 'Uzun tahtalar ve taban', text: 'Uzun tahtaları uç panellere vidala, sonra kasayı ters çevirip taban tahtalarını alttan vidala.', hw: [[V.a440, rows * 8 + nb * 4]] });
    for (let r = 0; r < rows; r++) {
      parts.push(part('Uzun tahta', A95, [0, 0, t + r * (b + g), L, t, b], s3, { ex: [0, -140, 0] }));
      parts.push(part('Uzun tahta', A95, [0, Wd - t, t + r * (b + g), L, t, b], s3, { ex: [0, 140, 0] }));
    }
    return { parts, steps: sb.steps, warnings: [] };
  },
},
/* ============================================================ ATÖLYE */
{
  id: 'alet-panosu', name: 'Fransız Askılı Alet Panosu', cat: 'Atölye', level: 1, time: '2–3 saat',
  desc: 'Duvara kontrplak pano ve 45° kesilmiş askı çıtaları. Alet tutucular çıtaların üzerine asılır, istendiği an yeri değişir.',
  tools: [...BASE_TOOLS, 'Daire testere (45° eğimli kesim)', 'Su terazisi', 'Darbeli matkap'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 2400, step: 10, def: 1200 },
    { id: 'H', label: 'Yükseklik', min: 400, max: 1200, step: 10, def: 900 },
    { id: 'sp', label: 'Çıta aralığı', min: 120, max: 300, step: 10, def: 180 },
  ],
  build(p) {
    const { W, H, sp } = p, rows = Math.max(1, Math.floor((H - 40) / sp)), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Panoyu duvara bağla', text: 'Panoyu su terazisiyle hizala, her 40 cm\'de bir dübel + vida ile duvara bağla. Mümkünse duvar dikmelerine denk getir.', hw: [[V.dubel, Math.ceil(W / 400 + 1) * 2]] });
    parts.push(part('Pano', KON, [0, 18, 0, W, 18, H], s1));
    const s2 = sb.add({ title: 'Askı çıtalarını kes ve tak', text: `Çıtaları uzun kenarından 45° eğimli kes (eğim yukarı ve duvara doğru bakmalı). ${rows} çıtayı ${cm(sp)} arayla tutkal + vida ile panoya bağla.`, hw: [[V.a440, rows * Math.ceil(W / 250)]], tip: 'Bir çıta şeridinden 45° tek kesimle iki parça çıkar: biri panoya, diğeri alet tutuculara.' });
    for (let r = 0; r < rows; r++) parts.push(part('Askı çıtası', KON, [0, 0, H - 30 - (r + 1) * sp + 50, W, 18, 80], s2, { ex: [0, -160, 0] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'alet-kutusu', name: 'Saplı Alet Kutusu', cat: 'Atölye', level: 1, time: '1–2 saat',
  desc: 'Ortası saplı, açık üstlü klasik alet / malzeme kutusu. Hurda tahtalarla da yapılabilir.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, '25 mm panç ya da dekupaj (sap deliği)'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [{ id: 'L', label: 'Uzunluk', min: 350, max: 750, step: 10, def: 500 }],
  build(p) {
    const { L } = p, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Taban ve uçlar', text: 'Uç parçaları tabanın üzerine, iki uca dik olarak vidala.', hw: [[V.a440, 4]] });
    parts.push(part('Taban', T140, [0, 20, 0, L, 140, 20], s1));
    parts.push(part('Uç parçası', T140, [0, 20, 20, 20, 140, 140], s1, { ex: [-120, 0, 0] }));
    parts.push(part('Uç parçası', T140, [L - 20, 20, 20, 20, 140, 140], s1, { ex: [120, 0, 0] }));
    const s2 = sb.add({ title: 'Orta sap', text: 'Sap tahtasının üst ortasına 2 adet 25 mm delik açıp arasını dekupajla kes (el tutma yeri). Uçlar arasına vidala.', hw: [[V.a440, 4]] });
    parts.push(part('Sap tahtası', T140, [20, 80, 20, L - 40, 20, 140], s2, { ex: [0, 0, 140] }));
    const s3 = sb.add({ title: 'Yan tahtalar', text: 'Yan tahtaları tabanın ve uçların dış yüzüne vidala.', hw: [[V.a440, 8]] });
    parts.push(part('Yan tahta', A95, [0, 0, 0, L, 20, 95], s3, { ex: [0, -140, 0] }));
    parts.push(part('Yan tahta', A95, [0, 160, 0, L, 20, 95], s3, { ex: [0, 140, 0] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
);
