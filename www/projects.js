/* Kendin Yap — parametrik DIY proje kataloğu (ölçüler mm) */
'use strict';

const T = 18;
const part = (name, m, box, step, extra) => Object.assign({ name, mat: m, box, step }, extra || {});
const V = {
  s450: 'Sunta vidası 4×50', s416: 'Sunta vidası 3,5×16', a440: 'Ahşap vidası 4×40', a450: 'Ahşap vidası 4×50',
  a570: 'Ahşap vidası 5×70', civi: 'Arkalık çivisi / zımba 20 mm', pim: 'Raf pimi 5 mm', lk: 'L köşebent + vidası',
  dubel: 'Duvar dübeli + vidası', devr: 'Devrilme önleyici duvar aparatı', kulp: 'Kulp (vidasıyla)',
  asma: 'Gizli raf askı aparatı', ayak: 'Keçe / plastik ayak pabucu', sekiz: '8 tipi tabla bağlantı sacı',
};
const BASE_TOOLS = ['Şerit metre', 'Gönye', 'Kurşun kalem', 'Akülü vidalama', '3 mm matkap ucu (kılavuz delik)', 'Havşa ucu', 'İşkence (en az 2 adet)'];
const SHEET_TOOLS = ['Daire testere + kılavuz cetvel (ya da kesimi satıcıda yaptır)', 'Kenar bandı + ütü (ya da hazır bantlı kesim)'];
const LUMBER_TOOLS = ['Gönye testere / daire testere', 'Zımpara (80–120–180 kum)'];

const PROJECTS = [
/* ------------------------------------------------------------ 1 */
{
  id: 'duvar-rafi', name: 'Duvar Rafı (Kutu Raf)', cat: 'Raf & Depolama', level: 1, time: '2–3 saat',
  desc: 'İlk proje için ideal: dört parçalı açık kutu, istenirse ara bölmeler. Salon, mutfak ya da çocuk odası için.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi', 'Darbeli matkap (duvar için)'],
  extras: ['Ahşap tutkalı (D3)', 'Zımpara kağıdı 120'],
  params: [
    { id: 'W', label: 'Genişlik', min: 300, max: 1400, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 180, max: 500, step: 10, def: 260 },
    { id: 'D', label: 'Derinlik', min: 120, max: 350, step: 10, def: 200 },
    { id: 'n', label: 'Ara bölme', min: 0, max: 4, step: 1, def: 1, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n } = p, M = 'sunta18', parts = [], w = [];
    parts.push(part('Yan', M, [0, 0, 0, T, D, H], 1, { ex: [-140, 0, 0], band: H }));
    parts.push(part('Yan', M, [W - T, 0, 0, T, D, H], 1, { ex: [140, 0, 0], band: H }));
    parts.push(part('Alt / Üst', M, [T, 0, 0, W - 2 * T, D, T], 1, { band: W - 2 * T }));
    parts.push(part('Alt / Üst', M, [T, 0, H - T, W - 2 * T, D, T], 2, { ex: [0, 0, 160], band: W - 2 * T }));
    const iw = W - 2 * T, gap = (iw - n * T) / (n + 1);
    for (let i = 0; i < n; i++) parts.push(part('Ara bölme', M, [T + gap * (i + 1) + T * i, 0, T, T, D, H - 2 * T], 3, { ex: [0, -220, 0], band: H - 2 * T }));
    if (gap < 120) w.push('Bölmeler arası boşluk ' + Math.round(gap) + ' mm — çok dar, bölme sayısını azaltın.');
    const steps = [
      { title: 'Yanları alt tablaya bağla', text: 'Alt tablayı iki yanın arasına koy, ön kenarları hizala. Her yandan 3 kılavuz delik açıp tutkal + vida ile bağla. Gönyeyi kontrol et.', hw: [[V.s450, 6]], tip: 'Sunta kenarına vida atmadan önce 3 mm kılavuz delik açmazsan levha çatlar.' },
      { title: 'Üst tablayı tak', text: 'Üst tablayı yanların arasına üstten oturt, her yandan 3 vida ile bağla. Köşegenleri ölç: iki köşegen eşitse kutu gönyededir.', hw: [[V.s450, 6]] },
      ...(n ? [{ title: 'Ara bölmeleri yerleştir', text: `Bölmeleri öne doğru kaydırarak eşit aralıkla (${Math.round(gap)} mm) yerleştir. Alttan ve üstten 2'şer vida ile sabitle.`, hw: [[V.s450, n * 4]], tip: 'Aralık için hurda bir parçayı ölçü takozu olarak kes; tüm bölmeleri aynı takozla yerleştir.' }] : []),
      { title: 'Duvara as', text: 'Arka üst köşelere 2 gizli askı aparatı vida ile tak. Duvarda su terazisi ile işaretle, dübel çakıp asın.', hw: [[V.asma, 2], [V.dubel, 2]], tip: 'Alçıpan duvarda kelebek dübel kullan; mümkünse dikmeye denk getir.' },
    ];
    return { parts, steps, warnings: w };
  },
},
/* ------------------------------------------------------------ 2 */
{
  id: 'kitaplik', name: 'Kitaplık', cat: 'Raf & Depolama', level: 2, time: '4–6 saat',
  desc: 'Bazalı, sabit raflı, arkalıklı klasik kitaplık. Raf sayısı ve tüm ölçüler ayarlanabilir.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç', 'Su terazisi', 'Darbeli matkap (duvar için)'],
  extras: ['Ahşap tutkalı (D3)', 'Zımpara kağıdı 120'],
  params: [
    { id: 'W', label: 'Genişlik', min: 400, max: 1200, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 800, max: 2200, step: 10, def: 1800 },
    { id: 'D', label: 'Derinlik', min: 220, max: 450, step: 10, def: 300 },
    { id: 'n', label: 'Raf sayısı', min: 1, max: 8, step: 1, def: 4, unit: 'adet' },
    { id: 'back', label: 'Arkalık', type: 'bool', def: true },
  ],
  build(p) {
    const { W, H, D, n, back } = p, M = 'sunta18', B = 70, parts = [], w = [];
    const iw = W - 2 * T;
    parts.push(part('Yan', M, [0, 0, 0, T, D, H], 1, { ex: [-160, 0, 0], band: H }));
    parts.push(part('Yan', M, [W - T, 0, 0, T, D, H], 1, { ex: [160, 0, 0], band: H }));
    parts.push(part('Taban', M, [T, 0, B, iw, D, T], 1, { band: iw }));
    parts.push(part('Baza', M, [T, 20, 0, iw, T, B], 1, { ex: [0, -120, 0], band: iw }));
    parts.push(part('Üst tabla', M, [T, 0, H - T, iw, D, T], 2, { ex: [0, 0, 200], band: iw }));
    const z0 = B + T, z1 = H - T, gap = (z1 - z0 - n * T) / (n + 1);
    for (let i = 0; i < n; i++) parts.push(part('Raf', M, [T, 0, z0 + gap * (i + 1) + T * i, iw, D, T], 3, { ex: [0, -260, 0], band: iw }));
    if (back) parts.push(part('Arkalık', 'arkalik3', [0, D, 0, W, 3, H], 4, { ex: [0, 260, 0] }));
    if (iw > 800) w.push('Raf açıklığı ' + iw + ' mm: kitap yükünde sehim yapar. 800 mm altı önerilir ya da ortaya dikme ekleyin.');
    if (gap < 180) w.push('Raf arası ' + Math.round(gap) + ' mm — kitaplar için dar olabilir.');
    if (!back) w.push('Arkalıksız kitaplık yana yatabilir (çapraz esneme); arkalık önerilir.');
    const nails = Math.round((2 * (W + H) + n * W) / 120);
    const steps = [
      { title: 'Gövdeyi kur: yanlar, taban, baza', text: `Yanları yere yatır. Bazayı öne 20 mm içeriden, tabanı ${B} mm yükseğe yerleştir. Tutkal + vida ile her iki yandan bağla.`, hw: [[V.s450, 10]], tip: 'Taban yüksekliği için 70 mm boyunda iki takoz kes; tabanı takozlara oturtarak vidala.' },
      { title: 'Üst tablayı bağla', text: 'Üst tablayı yanların arasına oturt, her yandan 3 vida. Köşegenleri ölçerek gönyeyi kontrol et.', hw: [[V.s450, 6]] },
      { title: 'Rafları yerleştir', text: `Raflar arası net boşluk ${Math.round(gap)} mm. Rafları önden sürerek yerleştir, her uçtan 2 vida ile sabitle. Ayarlı raf istersen vida yerine raf pimi kullan.`, hw: [[V.s450, n * 4]], tip: 'Tüm rafları aynı ölçü takozuyla yerleştirirsen aralıklar birebir eşit olur.' },
      ...(back ? [{ title: 'Arkalığı çivile', yaw: 145, text: 'Gövdeyi yüzüstü yatır. Önce köşegenleri eşitle, sonra arkalığı yanlara, tabana, üst tablaya ve raf arka kenarlarına 10–12 cm arayla çivile.', hw: [[V.civi, nails]], tip: 'Arkalık gövdeyi gönyeye kilitler; çivilemeden önce köşegenlerin eşit olduğundan emin ol.' }] : []),
      { title: 'Duvara sabitle', text: 'Kitaplığı yerine koy, üst arka kısmından devrilme önleyici aparat ile duvara bağla. Çocuklu evlerde bu adım zorunludur.', hw: [[V.devr, 1], [V.dubel, 2]] },
    ];
    return { parts, steps, warnings: w };
  },
},
/* ------------------------------------------------------------ 3 */
{
  id: 'komodin', name: 'Çekmeceli Komodin', cat: 'Yatak Odası', level: 3, time: '6–8 saat',
  desc: 'Bazalı gövde, taşmalı üst tabla, teleskopik raylı çekmece ve altta açık raf. Çekmece ölçüleri ray boyuna göre otomatik hesaplanır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç', '35 mm ölçü takozu (ray hizası için)'],
  extras: ['Ahşap tutkalı (D3)', 'Zımpara kağıdı 120'],
  params: [
    { id: 'W', label: 'Genişlik', min: 380, max: 650, step: 10, def: 450 },
    { id: 'H', label: 'Yükseklik', min: 420, max: 700, step: 10, def: 550 },
    { id: 'D', label: 'Derinlik', min: 330, max: 500, step: 10, def: 400 },
    { id: 'drawer', label: 'Çekmece', type: 'bool', def: true },
    { id: 'dh', label: 'Çekmece boşluğu', min: 120, max: 240, step: 5, def: 160 },
  ],
  build(p) {
    const { W, H, D, drawer, dh } = p, M = 'sunta18', B = 60, o = 10, parts = [], w = [];
    const iw = W - 2 * T, sh = H - T;
    parts.push(part('Yan', M, [0, 0, 0, T, D, sh], 1, { ex: [-150, 0, 0], band: sh }));
    parts.push(part('Yan', M, [W - T, 0, 0, T, D, sh], 1, { ex: [150, 0, 0], band: sh }));
    parts.push(part('Taban', M, [T, 0, B, iw, D, T], 1, { band: iw }));
    parts.push(part('Baza', M, [T, 0, 0, iw, T, B], 1, { ex: [0, -120, 0], band: iw }));
    let zd;
    if (drawer) {
      zd = sh - dh - T;
      parts.push(part('Ara raf', M, [T, 0, zd, iw, D, T], 2, { ex: [0, -220, 0], band: iw }));
      if (zd - (B + T) < 120) w.push('Çekmece altındaki raf boşluğu çok küçük; çekmece boşluğunu azaltın ya da yüksekliği artırın.');
    } else {
      zd = B + T + (sh - B - T - T) / 2 - T / 2;
      parts.push(part('Ara raf', M, [T, 0, zd, iw, D, T], 2, { ex: [0, -220, 0], band: iw }));
    }
    parts.push(part('Arkalık', 'arkalik3', [0, D, 0, W, 3, sh], 3, { ex: [0, 220, 0] }));
    parts.push(part('Üst tabla', M, [-o, -o, sh, W + 2 * o, D + o + 3, T], 4, { ex: [0, 0, 180], band: 2 * (W + 2 * o) + 2 * (D + o + 3) }));
    let Ls = 0, steps2 = [];
    if (drawer) {
      [250, 300, 350, 400, 450, 500].forEach(l => { if (l <= D - T - 10) Ls = l; });
      if (!Ls) { w.push('Derinlik ray için yetersiz.'); Ls = 250; }
      const bw = iw - 26, bh = Math.max(70, dh - 40), zb = zd + T + 15, x0 = T + 13;
      parts.push(part('Çekmece yanı', M, [x0, T, zb, T, Ls, bh], 5, { ex: [-120, -260, 0], band: Ls }));
      parts.push(part('Çekmece yanı', M, [x0 + bw - T, T, zb, T, Ls, bh], 5, { ex: [120, -260, 0], band: Ls }));
      parts.push(part('Çekmece ön/arka', M, [x0 + T, T, zb, bw - 2 * T, T, bh], 5, { ex: [0, -360, 0], band: bw - 2 * T }));
      parts.push(part('Çekmece ön/arka', M, [x0 + T, T + Ls - T, zb, bw - 2 * T, T, bh], 5, { ex: [0, -160, 0], band: bw - 2 * T }));
      parts.push(part('Çekmece tabanı', 'arkalik3', [x0, T, zb - 3, bw, Ls, 3], 5, { ex: [0, -260, -80] }));
      const fw = iw - 4, fh = dh - 4;
      parts.push(part('Çekmece klapası', M, [T + 2, 0, zd + T + 2, fw, T, fh], 6, { ex: [0, -220, 0], band: 2 * (fw + fh) }));
      steps2 = [
        { title: 'Çekmece kutusunu topla', text: `Kutu dış ölçüsü ${bw} × ${Ls} × ${bh} mm. Ön ve arka parçaları yanların arasına vidala, sonra tabanı alttan çivile — çivilemeden önce köşegenleri eşitle.`, hw: [[V.s450, 8], [V.civi, 16]], tip: `Teleskopik ray her yanda 12,5–13 mm boşluk ister; kutu genişliği tam ${bw} mm olmalı.` },
        { title: 'Rayları ve klapayı tak', text: `${Ls} mm rayların gövde tarafını yanlara ara rafın ${15} mm üstüne hizalayarak vidala, kutu tarafını çekmeceye tak. Klapayı içeriden 4 adet kısa vida ile bağla; etrafında 2 mm eşit boşluk kalsın. Kulpu tak.`, hw: [[`Teleskopik çekmece rayı ${Ls} mm (çift)`, 1], [V.s416, 12], [V.kulp, 1]], tip: 'Klapayı bağlamadan önce çift taraflı bantla tuttur, boşlukları ayarla, sonra çekmeceyi açıp içeriden vidala.' },
      ];
    }
    const steps = [
      { title: 'Gövde: yanlar, taban, baza', text: 'Bazayı ön kenara sıfır, tabanı 60 mm yükseğe yerleştir. Tutkal + vida ile bağla.', hw: [[V.s450, 10]] },
      { title: drawer ? 'Çekmece altı rafını tak' : 'Ara rafı tak', text: drawer ? `Ara rafın üst yüzü üst kenardan ${dh} mm aşağıda olmalı (çekmece boşluğu). Her yandan 3 vida.` : 'Ara rafı gövdenin ortasına yerleştir, her yandan 3 vida.', hw: [[V.s450, 6]] },
      { title: 'Arkalığı çivile', yaw: 145, text: 'Gövdeyi yüzüstü yatır, köşegenleri eşitle ve arkalığı 10 cm arayla çivile.', hw: [[V.civi, Math.round((2 * (W + sh) + W) / 100)]] },
      { title: 'Üst tablayı bağla', text: 'Üst tabla önden ve yanlardan 10 mm taşar. Gövdeyi ters çevirip tablanın üzerine ortala; yanların içinden L köşebentle bağla (tabla yüzünde vida başı görünmez).', hw: [[V.lk, 4], [V.s416, 8]] },
      ...steps2,
      { title: 'Ayaklar ve son kontrol', text: 'Bazanın altına keçe pabuçları yapıştır. Çekmece rahat açılıp kapanıyor mu kontrol et.', hw: [[V.ayak, 4]] },
    ];
    return { parts, steps, warnings: w };
  },
},
/* ------------------------------------------------------------ 4 */
{
  id: 'ayakkabilik', name: 'Ayakkabılık Bank', cat: 'Antre', level: 2, time: '3–4 saat',
  desc: 'Üzerine oturulabilen, altı açık raflı antre bankı. Arka kuşak gövdeyi sağlamlaştırır, orta dikme isteğe bağlı.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS],
  extras: ['Ahşap tutkalı (D3)', 'Zımpara kağıdı 120', 'İsteğe bağlı minder'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1400, step: 10, def: 900 },
    { id: 'H', label: 'Yükseklik', min: 380, max: 520, step: 10, def: 460 },
    { id: 'D', label: 'Derinlik', min: 280, max: 420, step: 10, def: 340 },
    { id: 'n', label: 'Raf sayısı', min: 1, max: 2, step: 1, def: 1, unit: 'adet' },
    { id: 'mid', label: 'Orta dikme', type: 'bool', def: true },
  ],
  build(p) {
    const { W, H, D, n, mid } = p, M = 'sunta18', o = 15, parts = [], w = [];
    const iw = W - 2 * T, sh = H - T, zb = 40;
    parts.push(part('Yan', M, [0, 0, 0, T, D, sh], 1, { ex: [-150, 0, 0], band: sh }));
    parts.push(part('Yan', M, [W - T, 0, 0, T, D, sh], 1, { ex: [150, 0, 0], band: sh }));
    parts.push(part('Taban', M, [T, 0, zb, iw, D, T], 1, { band: iw }));
    parts.push(part('Arka kuşak', M, [T, D - T, sh - 80, iw, T, 80], 1, { ex: [0, 160, 0] }));
    const z0 = zb + T, gap = (sh - z0 - n * T) / (n + 1);
    const hw = mid ? (iw - T) / 2 : iw;
    if (mid) parts.push(part('Orta dikme', M, [T + hw, 0, z0, T, D - T, sh - z0], 2, { ex: [0, -220, 0], band: sh - z0 }));
    for (let i = 0; i < n; i++) {
      const z = z0 + gap * (i + 1) + T * i;
      const dd = z + T > sh - 80 ? D - T : D;
      if (mid) {
        parts.push(part('Raf', M, [T, 0, z, hw, dd, T], 3, { ex: [0, -220, 0], band: hw }));
        parts.push(part('Raf', M, [T + hw + T, 0, z, hw, dd, T], 3, { ex: [0, -220, 0], band: hw }));
      } else parts.push(part('Raf', M, [T, 0, z, iw, dd, T], 2, { ex: [0, -220, 0], band: iw }));
    }
    parts.push(part('Oturak tablası', M, [-o, -o, sh, W + 2 * o, D + o, T], mid ? 4 : 3, { ex: [0, 0, 180], band: 2 * (W + 2 * o) + 2 * (D + o) }));
    if (!mid && iw > 900) w.push('Oturak 900 mm üstü açıklıkta esner; orta dikme açın.');
    if (gap < 110) w.push('Raf arası ' + Math.round(gap) + ' mm — spor ayakkabı için dar.');
    const steps = [
      { title: 'Gövde: yanlar, taban, arka kuşak', text: 'Tabanı yerden 40 mm yükseğe yerleştir (yanlar ayak görevi görür). Arka kuşağı üst arka köşeye koy. Hepsini tutkal + vida ile bağla.', hw: [[V.s450, 10]] },
      ...(mid ? [{ title: 'Orta dikmeyi tak', text: 'Dikmeyi tabanın tam ortasına koy (iki göz eşit). Tabandan alttan 2 vida, arka kuşaktan 1 vida ile bağla.', hw: [[V.s450, 3]] }] : []),
      { title: 'Rafları yerleştir', text: `Raflar arası net boşluk ${Math.round(gap)} mm. Rafları yanlardan ve dikmeden vidala.`, hw: [[V.s450, n * (mid ? 8 : 4)]] },
      { title: 'Oturak tablasını bağla', text: 'Oturak her yönden 15 mm taşar (arka hariç, duvara yaslanır). İçeriden L köşebentlerle bağla; oturma yükü için en az 6 köşebent.', hw: [[V.lk, 6], [V.s416, 12]], tip: 'Oturak üstünde vida başı kalmaz; misafirin kıyafeti takılmaz.' },
    ];
    return { parts, steps, warnings: w };
  },
},
/* ------------------------------------------------------------ 5 */
{
  id: 'saksi-kutusu', name: 'Ahşap Saksı Kutusu', cat: 'Bahçe & Balkon', level: 1, time: '2–3 saat',
  desc: 'Çam tahtadan sıralı yükselen saksı / çiçeklik. Köşe dikmeli sağlam gövde, aralıklı taban çıtaları ile su tahliyesi.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Zımba tabancası (naylon için)'],
  extras: ['Dış cephe ahşap koruyucu / vernik', 'Jeotekstil keçe ya da kalın naylon', 'Paslanmaz (galvaniz) vida tercih edin'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 500, max: 1600, step: 10, def: 900 },
    { id: 'Wd', label: 'Genişlik', min: 250, max: 600, step: 10, def: 400 },
    { id: 'rows', label: 'Tahta sırası', min: 2, max: 5, step: 1, def: 3, unit: 'sıra' },
  ],
  build(p) {
    const { L, Wd, rows } = p, t = 20, b = 95, k = 45, Hh = rows * b, parts = [], w = [];
    [[t, t], [L - t - k, t], [t, Wd - t - k], [L - t - k, Wd - t - k]].forEach(([x, y]) => parts.push(part('Köşe dikmesi', 'cam45x45', [x, y, 0, k, k, Hh], 1)));
    for (let r = 0; r < rows; r++) {
      parts.push(part('Kısa yan tahta', 'cam20x95', [0, t, r * b, t, Wd - 2 * t, b], 1, { ex: [-140, 0, 0] }));
      parts.push(part('Kısa yan tahta', 'cam20x95', [L - t, t, r * b, t, Wd - 2 * t, b], 1, { ex: [140, 0, 0] }));
      parts.push(part('Uzun yan tahta', 'cam20x95', [0, 0, r * b, L, t, b], 2, { ex: [0, -180, 0] }));
      parts.push(part('Uzun yan tahta', 'cam20x95', [0, Wd - t, r * b, L, t, b], 2, { ex: [0, 180, 0] }));
    }
    const cl = L - 2 * (t + k);
    parts.push(part('Taban kirişi', 'cam20x45', [t + k, t, 0, cl, t, k], 3, { ex: [0, 0, -100] }));
    parts.push(part('Taban kirişi', 'cam20x45', [t + k, Wd - 2 * t, 0, cl, t, k], 3, { ex: [0, 0, -100] }));
    const ns = Math.max(2, Math.floor((cl + 10) / (b + 10))), g = (cl - ns * b) / (ns - 1);
    for (let i = 0; i < ns; i++) parts.push(part('Taban tahtası', 'cam20x95', [t + k + i * (b + g), t, k, b, Wd - 2 * t, t], 3, { ex: [0, 0, 160] }));
    if (L > 1200) w.push('1200 mm üstü uzunlukta toprak basıncı uzun kenarı şişirebilir; ortaya ek bir dikme koyun.');
    const steps = [
      { title: 'Uç panellerini hazırla', text: `Her uçta ${rows} kısa tahtayı iki köşe dikmesine diz; dikmelerin dış yüzü tahtanın iç yüzüne, yan kenarları 20 mm içeride olacak. Her tahta ucuna 2 vida.`, hw: [[V.a440, rows * 8]], tip: 'Uç kesimlerine vidadan önce kılavuz delik aç; çam ucu kolay yarılır.' },
      { title: 'Uzun tahtaları bağla', text: 'İki uç panelini dik tut, uzun tahtaları sırayla alttan yukarı vidala. Uzun tahta uçları kısa tahtaların dış yüzünü örter.', hw: [[V.a440, rows * 8]] },
      { title: 'Taban kirişleri ve tahtaları', text: `Kirişleri uzun kenarların iç alt kısmına vidala. ${ns} taban tahtasını kirişlerin üstüne ~${Math.round(g)} mm aralıkla diz (su tahliyesi).`, hw: [[V.a440, 8 + ns * 2]] },
      { title: 'Koruma ve astar', text: 'Tüm yüzeyleri zımparala, dış cephe ahşap koruyucu sür. İçine jeotekstil ya da delikli naylon zımbala (toprak tahtaya temas etmesin).', hw: [] },
    ];
    return { parts, steps, warnings: w };
  },
},
/* ------------------------------------------------------------ 6 */
{
  id: 'tabure', name: 'Ahşap Tabure', cat: 'Oturma', level: 2, time: '3–4 saat',
  desc: 'Kadron ayaklı, kuşaklı ve alt bağlantılı sağlam tabure. Yükseklik ayarı ile mutfak tezgahı / bar taburesine dönüşür.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Gizli vida (pocket hole) aparatı — isteğe bağlı'],
  extras: ['Ahşap tutkalı (D3)', 'Vernik ya da ahşap yağı'],
  params: [
    { id: 'H', label: 'Oturma yüksekliği', min: 400, max: 780, step: 10, def: 460 },
    { id: 'S', label: 'Oturak ölçüsü', min: 300, max: 420, step: 10, def: 350 },
  ],
  build(p) {
    const { H, S } = p, i = 15, k = 45, a = 20, ab = 95, lh = H - 18, parts = [], w = [];
    const ap = S - 2 * i - 2 * k, za = lh - ab, zs = H >= 600 ? 220 : 120;
    [[i, i], [S - i - k, i], [i, S - i - k], [S - i - k, S - i - k]].forEach(([x, y], j) => parts.push(part('Ayak', 'cam45x45', [x, y, 0, k, k, lh], 1, { ex: [0, 0, 0] })));
    parts.push(part('Kuşak', 'cam20x95', [i, i + k, za, a, ap, ab], 1, { ex: [-140, 0, 0] }));
    parts.push(part('Kuşak', 'cam20x95', [S - i - a, i + k, za, a, ap, ab], 1, { ex: [140, 0, 0] }));
    parts.push(part('Alt bağlantı', 'cam20x45', [i, i + k, zs, a, ap, k], 1, { ex: [-140, 0, 0] }));
    parts.push(part('Alt bağlantı', 'cam20x45', [S - i - a, i + k, zs, a, ap, k], 1, { ex: [140, 0, 0] }));
    parts.push(part('Kuşak', 'cam20x95', [i + k, i, za, ap, a, ab], 2, { ex: [0, -160, 0] }));
    parts.push(part('Kuşak', 'cam20x95', [i + k, S - i - a, za, ap, a, ab], 2, { ex: [0, 160, 0] }));
    parts.push(part('Alt bağlantı', 'cam20x45', [i + k, i, zs + 60, ap, a, k], 2, { ex: [0, -160, 0] }));
    parts.push(part('Alt bağlantı', 'cam20x45', [i + k, S - i - a, zs + 60, ap, a, k], 2, { ex: [0, 160, 0] }));
    parts.push(part('Oturak', 'kontra18', [0, 0, lh, S, S, 18], 3, { ex: [0, 0, 180] }));
    if (H / S > 2) w.push('Yükseklik/taban oranı yüksek; devrilmeye karşı oturağı büyütün ya da ayakları dışa açın.');
    const steps = [
      { title: 'Yan çerçeveleri topla (2 adet)', text: 'İki ayağı paralel yatır. Kuşağı üst uca, alt bağlantıyı ' + zs + ' mm yüksekliğe, dış yüzler ayak dış yüzüyle hizalı koy. Tutkal + her uçta 2 vida.', hw: [[V.a450, 16]], tip: 'Gizli vida aparatın varsa vidaları kuşağın iç yüzünden at; dışta vida görünmez.' },
      { title: 'Çerçeveleri birleştir', text: 'İki yan çerçeveyi ön/arka kuşak ve alt bağlantılarla birleştir. Alt bağlantılar yan bağlantılardan 60 mm yukarıda — vidalar çakışmaz.', hw: [[V.a450, 16]] },
      { title: 'Oturağı tak', text: 'Oturağın kenarlarını zımpara ile yuvarlat. Taburenin üzerine ortala, kuşakların içinden 4 L köşebentle bağla.', hw: [[V.lk, 4], [V.s416, 8], [V.ayak, 4]] },
    ];
    return { parts, steps, warnings: w };
  },
},
/* ------------------------------------------------------------ 7 */
{
  id: 'tezgah', name: 'Atölye Çalışma Tezgahı', cat: 'Atölye', level: 2, time: '5–7 saat',
  desc: 'Kalas çerçeveli, kontrplak tablalı, alt raflı ağır hizmet tezgahı. Uzunluğa göre ara kirişler otomatik eklenir.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Daire testere', '5 mm matkap ucu'],
  extras: ['Ahşap tutkalı (D3)', 'Tabla için yağ / vernik'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 1000, max: 2400, step: 10, def: 1500 },
    { id: 'Wd', label: 'Derinlik', min: 500, max: 900, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 750, max: 1000, step: 10, def: 900 },
    { id: 'shelf', label: 'Alt raf', type: 'bool', def: true },
  ],
  build(p) {
    const { L, Wd, H, shelf } = p, a = 45, b = 95, tt = 18, parts = [], w = [];
    const zu = H - tt - b, zl = 150, m = L >= 1800 ? 2 : (L >= 1200 ? 1 : 0);
    const frame = (z, step, ex) => {
      parts.push(part('Uzun kiriş', 'cam45x95', [0, 0, z, L, a, b], step, { ex: [0, -160, 0] }));
      parts.push(part('Uzun kiriş', 'cam45x95', [0, Wd - a, z, L, a, b], step, { ex: [0, 160, 0] }));
      parts.push(part('Kısa kiriş', 'cam45x95', [0, a, z, a, Wd - 2 * a, b], step, { ex: [-140, 0, 0] }));
      parts.push(part('Kısa kiriş', 'cam45x95', [L - a, a, z, a, Wd - 2 * a, b], step, { ex: [140, 0, 0] }));
      for (let k = 1; k <= m; k++) parts.push(part('Kısa kiriş', 'cam45x95', [(L - a) * k / (m + 1), a, z, a, Wd - 2 * a, b], step, { ex: [0, 0, ex] }));
    };
    frame(zu, 1, 120);
    frame(zl, 2, -120);
    [[a, a], [L - a - b, a], [a, Wd - 2 * a], [L - a - b, Wd - 2 * a]].forEach(([x, y]) => parts.push(part('Ayak', 'cam45x95', [x, y, 0, b, a, H - tt], 3, { ex: [0, 0, 0] })));
    parts.push(part('Tabla', 'kontra18', [0, 0, H - tt, L, Wd, tt], 4, { ex: [0, 0, 200] }));
    if (shelf) parts.push(part('Alt raf', 'kontra18', [a + b, 0, zl + b, L - 2 * (a + b), Wd, tt], 5, { ex: [0, -260, 0] }));
    if (L > 2440) w.push('Tabla tek kontrplaktan çıkmaz (2440 mm).');
    const joints = (2 + m) * 4;
    const steps = [
      { title: 'Üst çerçeveyi kur', text: `Uzun kirişlerin arasına ${2 + m} kısa kiriş koy (uçlarda ve aralıklı). Her birleşime 2 adet 5×70 vida + tutkal.`, hw: [[V.a570, joints]], tip: 'Düz bir zeminde kur; çerçeve çarpık olursa tabla oturmaz.' },
      { title: 'Alt çerçeveyi kur', text: 'Aynı çerçeveyi alt raf için tekrar et.', hw: [[V.a570, joints]] },
      { title: 'Ayakları bağla', text: `Üst çerçeveyi ters çevir. Ayakları iç köşelere oturt, her çerçeveye 4'er vida. Sonra alt çerçeveyi yerden ${zl} mm yükseğe kaldırıp ayaklara vidala.`, hw: [[V.a570, 32]], tip: 'Alt çerçeveyi 150 mm takozların üstüne oturtarak vidalarsan dört köşe aynı yükseklikte olur.' },
      { title: 'Tablayı vidala', text: 'Tablayı çerçevenin üstüne hizala; kirişlere 20 cm arayla havşalı vida at. Vida başları yüzeyin altında kalsın.', hw: [[V.a450, Math.round(2 * L / 200 + (2 + m) * 3)]] },
      ...(shelf ? [{ title: 'Alt rafı yerleştir', text: 'Alt raf ayakların arasına oturur; alt çerçeveye 25 cm arayla vidala.', hw: [[V.a440, Math.round(2 * L / 250 + 4)]] }] : []),
    ];
    return { parts, steps, warnings: w };
  },
},
/* ------------------------------------------------------------ 8 */
{
  id: 'orta-sehpa', name: 'Alt Raflı Orta Sehpa', cat: 'Salon', level: 2, time: '4–5 saat',
  desc: 'Kadron ayaklı, kuşaklı, kontrplak tablalı orta sehpa. Alt raf kumanda, dergi ve sepetler için.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Gizli vida (pocket hole) aparatı — isteğe bağlı'],
  extras: ['Ahşap tutkalı (D3)', 'Vernik ya da ahşap yağı', 'Zımpara kağıdı 180'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 700, max: 1400, step: 10, def: 1000 },
    { id: 'Wd', label: 'Genişlik', min: 450, max: 750, step: 10, def: 560 },
    { id: 'H', label: 'Yükseklik', min: 350, max: 520, step: 10, def: 420 },
    { id: 'shelf', label: 'Alt raf', type: 'bool', def: true },
  ],
  build(p) {
    const { L, Wd, H, shelf } = p, i = 30, k = 45, a = 20, ab = 95, lh = H - 18, parts = [], w = [];
    const ax = L - 2 * i - 2 * k, ay = Wd - 2 * i - 2 * k, za = lh - ab;
    [[i, i], [L - i - k, i], [i, Wd - i - k], [L - i - k, Wd - i - k]].forEach(([x, y]) => parts.push(part('Ayak', 'cam45x45', [x, y, 0, k, k, lh], 1)));
    parts.push(part('Kısa kuşak', 'cam20x95', [i, i + k, za, a, ay, ab], 1, { ex: [-140, 0, 0] }));
    parts.push(part('Kısa kuşak', 'cam20x95', [L - i - a, i + k, za, a, ay, ab], 1, { ex: [140, 0, 0] }));
    parts.push(part('Uzun kuşak', 'cam20x95', [i + k, i, za, ax, a, ab], 2, { ex: [0, -160, 0] }));
    parts.push(part('Uzun kuşak', 'cam20x95', [i + k, Wd - i - a, za, ax, a, ab], 2, { ex: [0, 160, 0] }));
    if (shelf) {
      parts.push(part('Raf taşıyıcı', 'cam20x45', [i + k, i, 100, ax, a, k], 3, { ex: [0, -140, 0] }));
      parts.push(part('Raf taşıyıcı', 'cam20x45', [i + k, Wd - i - a, 100, ax, a, k], 3, { ex: [0, 140, 0] }));
      parts.push(part('Alt raf', 'kontra18', [i + k, i, 100 + k, ax, Wd - 2 * i, 18], 3, { ex: [0, 0, 160] }));
    }
    parts.push(part('Tabla', 'kontra18', [0, 0, lh, L, Wd, 18], shelf ? 4 : 3, { ex: [0, 0, 200] }));
    if (ax > 1100) w.push('Uzun kuşak 1100 mm üstü; tabla ortasına bir kısa kuşak ekleyin.');
    const steps = [
      { title: 'Yan çerçeveleri topla', text: 'Her yanda 2 ayak + 1 kısa kuşak. Kuşak dış yüzü ayak dış yüzüyle hizalı, üst kenarı ayak ucuyla aynı seviyede. Her uca 2 vida + tutkal.', hw: [[V.a450, 8]] },
      { title: 'Uzun kuşakları bağla', text: 'İki yan çerçeveyi uzun kuşaklarla birleştir. Köşegenleri ölçerek gönyeyi kontrol et.', hw: [[V.a450, 8]] },
      ...(shelf ? [{ title: 'Alt rafı kur', text: 'Raf taşıyıcı çıtaları yerden 100 mm yüksekliğe, ayakların arasına vidala. Alt rafı üzerine oturtup alttan çıtaya vidala.', hw: [[V.a450, 4], [V.s416, 8]] }] : []),
      { title: 'Tablayı bağla', text: 'Tablayı ters çevirip üzerine iskeleti ortala (her yönden 30 mm taşma). Kuşakların iç yüzünden 8 tipi bağlantı sacları ile bağla — ahşap mevsimle oynarken tabla çatlamaz.', hw: [[V.sekiz, 6], [V.s416, 12]] },
      { title: 'Son işlemler', text: 'Tüm köşeleri 180 kum zımpara ile yuvarlat, 2 kat yağ ya da vernik uygula. Ayak altlarına keçe yapıştır.', hw: [[V.ayak, 4]] },
    ];
    return { parts, steps, warnings: w };
  },
},
];

if (typeof module !== 'undefined') module.exports = { PROJECTS };
