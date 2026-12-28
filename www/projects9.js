/* Kendin Yap — 9. katalog: salon, mutfak, küçük işler (iç hesap mm) */
'use strict';

/** Kısa yazım yardımcısı: S adım açar, P/SX/SY o adıma parça ekler */
function kit() {
  const parts = [], sb = stepper(), w = []; let s = 0;
  return {
    parts, w, steps: sb.steps,
    S(title, text, hw, o) { s = sb.add(Object.assign({ title, text, hw: hw || [] }, o || {})); return s; },
    P(n, m, x, y, z, dx, dy, dz, e, o) { parts.push(part(n, m, [x, y, z, dx, dy, dz], s, Object.assign(e ? { ex: e } : {}, o || {}))); },
    SX(n, m, x, dx, y1, z1, y2, z2, th, o) { parts.push(strutX(n, m, x, dx, y1, z1, y2, z2, th, s, o)); },
    SY(n, m, y, dy, x1, z1, x2, z2, th, o) { parts.push(strutY(n, m, y, dy, x1, z1, x2, z2, th, s, o)); },
    end() { return { parts, steps: sb.steps, warnings: w }; },
  };
}
const pq = (id, label, min, max, step, def, unit) => Object.assign({ id, label, min, max, step, def }, unit ? { unit } : {});
const KAY = 'kayin20', TK = 'Ahşap tutkalı (D3)', TAH = [...BASE_TOOLS, ...LUMBER_TOOLS], TLV = [...BASE_TOOLS, ...SHEET_TOOLS];
const CORN = (W, D, k, i) => [[i, i], [W - i - k, i], [i, D - i - k], [W - i - k, D - i - k]];
/** Çerçeveli kapak çifti (cam ya da hasır dolgu) */
function frameDoors(K, W, z0, h, n) {
  const g = 3, dw = (W - (n + 1) * g) / n, r = 70;
  for (let i = 0; i < n; i++) {
    const x = g + i * (dw + g);
    [x, x + dw - r].forEach(a => K.P('Kapak dikmesi', MDF, a, -T, z0, r, T, h, [0, -200, 0], { band: 2 * h }));
    [z0, z0 + h - r].forEach(z => K.P('Kapak kaydı', MDF, x + r, -T, z, dw - 2 * r, T, r, [0, -260, 0], { band: 2 * (dw - 2 * r) }));
  }
  return { dw, iw: dw - 2 * r, ih: h - 2 * r };
}

PROJECTS.push(
{
  id: 'kalkar-sehpa', name: 'Kalkar Tablalı Orta Sehpa', cat: 'Salon', level: 3, time: '1 gün', src: 'populer',
  desc: 'Tablası öne ve yukarı kalkan, içi depolama olan sehpa. Koltukta yemek yerken ya da bilgisayar kullanırken masa olur.',
  tools: TLV, extras: [TK, 'Keçe pabuç'],
  params: [pq('L', 'Uzunluk', 900, 1300, 10, 1100), pq('D', 'Derinlik', 500, 700, 10, 600), pq('H', 'Yükseklik', 400, 480, 10, 440)],
  build(p) {
    const { L, D, H } = p, K = kit(), z = 100, h = H - T - z;
    K.S('Kasa', `Ön ve arka panelin arasına yanları, içine tabanı bağla. Kasa yüksekliği ${cm(h)}.`, [[V.s450, 28]]);
    [0, D - T].forEach(y => K.P('Uzun panel', MDF, 0, y, z, L, T, h, [0, y ? 150 : -150, 0], { band: 2 * L }));
    [0, L - T].forEach(x => K.P('Kısa panel', MDF, x, T, z, T, D - 2 * T, h, [x ? 120 : -120, 0, 0], { band: 2 * D }));
    K.P('Taban', MDF, T, T, z, L - 2 * T, D - 2 * T, T);
    K.S('Ayaklar', 'Ayakları tabana alttan ve panellerin içinden vidala. 110 cm üstünde ortaya beşinci ayak koy.', [[V.a450, 16]]);
    CORN(L, D, 70, 30).forEach(([x, y]) => K.P('Ayak', L70, x, y, 0, 70, 70, z, [0, 0, -100]));
    K.S('Mekanizma', 'Kalkar sehpa mekanizmasını kısa panellerin içine, üreticinin şablonuna göre bağla. Yay gücünü tablanın ağırlığına göre seç; zayıf yay tablayı tutmaz.', [['Kalkar sehpa mekanizması (yaylı, çift)', 1], [V.s416, 16]], { tip: 'Mekanizmayı önce al, iç derinliğe sığdığını ölç, sonra kes.' });
    K.S('Tabla', 'Tablayı mekanizmaya vidala; kapalıyken kasaya eşit otursun, açılırken panele sürtmesin.', [[V.s416, 8]]);
    K.P('Tabla', KON, 0, 0, H - T, L, D, T, [0, 0, 220]);
    K.w.push('Mekanizma yaylıdır: montajda parmak sıkışabilir. Küçük çocuk varsa yavaş kapanan model seçin.');
    return K.end();
  },
},
{
  id: 'cubuk-yanli-sehpa', name: 'Çubuk Yanlı Orta Sehpa', cat: 'Salon', level: 2, time: '6 saat', src: 'populer',
  desc: 'İki ucunda dikey çubuklar olan, alt raflı sehpa. Klasik marangoz işi görünümü, vidalı kolay yapım.',
  tools: TAH, extras: [TK, 'Ahşap yağı ya da vernik'],
  params: [pq('L', 'Uzunluk', 800, 1300, 10, 1050), pq('Wd', 'Derinlik', 450, 650, 10, 550), pq('H', 'Yükseklik', 400, 480, 10, 450)],
  build(p) {
    const sr = 80, r = tableFrame(p, { legMat: L45, k: 45, i: 30, shelves: [sr] }), { L, Wd, H } = p, n = r.steps.length, za = H - 18 - 95, f = spread(Wd - 150, 45, 25);
    r.steps.splice(n - 1, 0, { title: 'Yan çubuklar', text: `Her uçta alt kuşağı ayakların arasına bağla, ${f.n} çubuğu ${cm(f.g)} aralıkla alt kuşakla üst kuşağın arasına diz. Çubukları iç yüzden çapraz vida ve tutkalla sabitle.`, hw: [[V.a440, 8 + f.n * 4]], tip: 'Aralık boyunda bir takoz kes; ölçmeden dizersin.' });
    [30, L - 50].forEach(x => {
      r.parts.push(part('Alt kısa kuşak', C45, [x, 75, sr, 20, Wd - 150, 45], n, { ex: [x < 50 ? -140 : 140, 0, 0] }));
      f.at.forEach(a => r.parts.push(part('Çubuk', C45, [x, 75 + a, sr + 45, 20, 45, za - sr - 45], n, { ex: [x < 50 ? -140 : 140, 0, 0] })));
    });
    return r;
  },
},
{
  id: 'egik-ayakli-sehpa', name: 'Eğik Yuvarlak Ayaklı Sehpa', cat: 'Salon', level: 2, time: '3–4 saat', src: 'populer',
  desc: 'İnce tablalı, dışa açılan yuvarlak ayaklı retro sehpa. Ayaklar tablanın altındaki kuşağa eğik delikle girer.',
  tools: [...TAH, '35 mm ahşap matkap ucu', 'Açı ölçer'], extras: [TK, 'Ahşap yağı'],
  params: [pq('L', 'Uzunluk', 700, 1200, 10, 1000), pq('D', 'Derinlik', 400, 600, 10, 500), pq('H', 'Yükseklik', 380, 480, 10, 430)],
  build(p) {
    const { L, D, H } = p, K = kit(), zt = H - T, zk = zt - 45;
    K.S('Ayak kuşakları', 'Her uçta bir kadron kuşağa, 12° eğik 35 mm delik aç. Eğik kesilmiş bir takoz matkaba kılavuz olur.', []);
    [150, L - 195].forEach(x => K.P('Ayak kuşağı', L45, x, 50, zk, 45, D - 100, 45));
    K.S('Ayaklar', 'Çubukları tutkalla deliklere geçir, alt uçları yere paralel kes. Dört ayağı da takozla aynı boya getir.', [[V.a440, 4]]);
    const dx = (zk + 20) * Math.tan(12 * Math.PI / 180);
    [[172, -1], [L - 172, 1]].forEach(([x, s]) => [75, D - 110].forEach(y => K.SY('Ayak', 'kavela35', y, 35, x + s * dx, 0, x, zk + 20, 35, { ex: [0, 0, -120] })));
    K.S('Tabla', 'Tablanın alt kenarını 45° pahla incelt, iskeleti 8 tipi saclarla bağla. Yağ sür.', [[V.sekiz, 6], [V.s416, 12], [V.ayak, 4]]);
    K.P('Tabla', KON, 0, 0, zt, L, D, T, [0, 0, 180], { note: 'Alt kenar pahlı' });
    return K.end();
  },
},
{
  id: 'kup-sehpa', name: 'Lata Kaplı Küp Sehpa', cat: 'Salon', level: 2, time: '5 saat', src: 'populer',
  desc: 'Dört yanı dikey lata kaplı, geri çekik bazalı kare sehpa. Kapağı kalkar, içi battaniye sandığıdır.',
  tools: TAH, extras: [TK, 'Ahşap yağı'],
  params: [pq('S', 'Kenar', 500, 800, 10, 650), pq('H', 'Yükseklik', 340, 460, 10, 400)],
  build(p) {
    const { S, H } = p, K = kit(), b = 50, h = H - 18 - b, i = S - 40, f = spread(i, 45, 6);
    K.S('İç kasa', `Dört paneli kutu yap, tabanı içine vidala. Kasa dıştan ${cm(i)} olur.`, [[V.a450, 26]]);
    [20, S - 38].forEach(y => K.P('Kasa paneli', KON, 20, y, b, i, 18, h, [0, y > 30 ? 160 : -160, 0]));
    [20, S - 38].forEach(x => K.P('Kasa yan paneli', KON, x, 38, b, 18, i - 36, h, [x > 30 ? 160 : -160, 0, 0]));
    K.P('Taban', KON, 38, 38, b, i - 36, i - 36, 18);
    K.S('Baza', 'Bazayı 7 cm içeriden bağla; sehpa yerden kalkmış görünür.', [[V.a450, 8]]);
    [90, S - 135].forEach(y => K.P('Baza', L45, 90, y, 0, S - 180, 45, b, [0, 0, -90], { note: '4,5 × 5 cm ayarlanır' }));
    K.S('Latalar', `Her yüze ${f.n} latayı ${cm(f.g)} aralıkla tutkal ve çiviyle diz.`, [['Başsız çivi 30 mm', f.n * 16]]);
    f.at.forEach(a => { [0, S - 20].forEach(y => K.P('Lata', C45, 20 + a, y, b, 45, 20, h, [0, y ? 120 : -120, 0])); [0, S - 20].forEach(x => K.P('Lata', C45, x, 20 + a, b, 20, 45, h, [x ? 120 : -120, 0, 0])); });
    K.S('Kapak', 'Kapağı arkadan iki menteşeyle bağla, kapanışı yavaşlatan bir amortisör tak. İçeride parmak payı bırak.', [['Yaprak menteşe 60 mm', 2], ['Gazlı kapak amortisörü', 1]]);
    K.P('Kapak', KON, 0, 0, H - 18, S, S, 18, [0, 0, 180]);
    return K.end();
  },
},
{
  id: 'egik-basamak', name: 'Eğik Ayaklı Basamak Tabure', cat: 'Oturma', level: 1, time: '2 saat', src: 'populer',
  desc: 'Mutfakta üst dolaba yetişmek için alçak, sağlam basamak. Dışa açılan ayakları devrilmeyi zorlaştırır.',
  tools: [...TAH, 'Açı ölçer'], extras: [TK, 'Kaymaz bant', 'Vernik'],
  params: [pq('L', 'Uzunluk', 350, 500, 10, 420), pq('D', 'Derinlik', 220, 300, 10, 260), pq('H', 'Yükseklik', 180, 280, 10, 230)],
  build(p) {
    const { L, D, H } = p, K = kit(), dx = (H - 18) * Math.tan(10 * Math.PI / 180);
    K.S('Ayaklar ve orta bağ', 'Ayak panellerinin alt ve üst kenarını 10° kes. Aralarına orta bağı vidala; yana açılmayı bu parça önler.', [[V.a450, 8]]);
    K.SY('Ayak', KON, 15, D - 30, 25, 0, 25 + dx, H - 18, 18); K.SY('Ayak', KON, 15, D - 30, L - 25, 0, L - 25 - dx, H - 18, 18);
    K.P('Orta bağ', KON, 25 + dx + 10, D / 2 - 9, H - 118, L - 70 - 2 * dx, 18, 100, [0, -140, 0], { note: 'Uçlar 10° açılı' });
    K.S('Basamak', 'Üst tablayı ayaklara ve orta bağa vidala. Köşeleri yuvarlat, üstüne kaymaz bant yapıştır.', [[V.a450, 8], [V.ayak, 4]]);
    K.P('Basamak', KON, 0, 0, H - 18, L, D, 18, [0, 0, 130]);
    return K.end();
  },
},
{
  id: 'kutuphane-merdiveni', name: 'Üç Basamaklı Merdiven Tabure', cat: 'Oturma', level: 3, time: '1 gün', src: 'populer',
  desc: 'Kitaplığa ve üst dolaba yetişmek için sabit, üç basamaklı küçük merdiven. Arkası da ayaklıdır, duvara yaslanmaz.',
  tools: [...TAH, 'Açı ölçer'], extras: [TK, 'Kaymaz bant', 'Vernik'],
  params: [pq('W', 'Genişlik', 400, 550, 10, 460), pq('r', 'Basamak yüksekliği', 200, 230, 5, 220)],
  build(p) {
    const { W, r } = p, K = kit(), H = 3 * r, b = 45, y0 = 30, yT = 440, run = (yT - y0) / 3, yAt = z => y0 + (yT - y0) * z / H;
    K.S('Yan çerçeveler', 'Ön taşıyıcı ile arka ayağı üstte tek noktada birleştir, altta uzun bağla sabitle. İki çerçeveyi üst üste koyup birebir aynı yap.', [[V.a570, 16], ['Bijon cıvata M8×100 + somun', 4]]);
    [0, W - b].forEach(x => {
      K.SX('Ön taşıyıcı', K95, x, b, y0, 0, yT, H - 18, 95); K.SX('Arka ayak', L45, x, b, yT + 210, 0, yT + 90, H - 18, 45);
      K.P('Yan bağ', C45, x < 10 ? b : W - b - 20, y0 + 60, 90, 20, 560, 45);
    });
    K.S('Basamaklar', `Basamakları ${cm(r)} aralıkla, altlarındaki çıtalara oturtup hem çıtaya hem taşıyıcıya vidala. Tutkalı eksik etme.`, [[V.a570, 12], [V.a440, 18]]);
    for (let i = 1; i <= 2; i++) { const z = i * r - 18, y = yAt(z) - 90; K.P('Basamak', KON, b, y, z, W - 2 * b, 210, 18, [0, -180, 0]); [b, W - b - 20].forEach(x => K.P('Basamak çıtası', C45, x, y + 10, z - 45, 20, 190, 45, [0, -180, 0])); }
    K.P('Üst basamak', KON, 0, yT - 90, H - 18, W, 260, 18, [0, 0, 140]);
    K.S('Arka bağ ve deneme', 'Arka ayakları iki kuşakla bağla. Kullanmadan önce alçak basamakta, ardından üstte ağırlık vererek dene; esneme ya da gıcırtı varsa bağlantıları güçlendir.', [[V.a570, 8], [V.ayak, 4]], { yaw: 145 });
    [140, 380].forEach(z => K.P('Arka bağ', C45, b, yT + 190 - z * 0.2, z, W - 2 * b, 20, 45, [0, 140, 0]));
    K.w.push('Basamakta tek kişi dursun, en üst basamakta yana uzanmayın. Taşıma testi yapılmamıştır.');
    return K.end();
  },
},
{
  id: 'cekmeceli-basucu', name: 'Ayaklı Çekmeceli Başucu', cat: 'Yatak Odası', level: 2, time: '6 saat', src: 'populer',
  desc: 'İnce ayaklı, tek çekmeceli ve alt raflı başucu sehpası. Altı açık olduğu için süpürge rahat girer.',
  tools: [...TAH, ...SHEET_TOOLS], extras: [TK, 'Vernik'],
  params: [pq('W', 'Genişlik', 380, 550, 10, 450), pq('D', 'Derinlik', 340, 450, 10, 400), pq('H', 'Yükseklik', 500, 680, 10, 600)],
  build(p) {
    const { W, D, H } = p, K = kit(), k = 45, ph = 170, zp = H - T - ph, zs = 150;
    K.S('Yan çerçeveler', 'İki ayağın arasına üstte yan paneli, altta raf kuşağını bağla. Yan panelin iç yüzü ayağın iç yüzüyle aynı hizada olsun; ray buraya oturacak.', [[V.a450, 16]]);
    CORN(W, D, k, 0).forEach(([x, y]) => K.P('Ayak', L45, x, y, 0, k, k, H - T));
    [k - T, W - k].forEach(x => K.P('Yan panel', KON, x, k, zp, T, D - 2 * k, ph, [x < k ? -120 : 120, 0, 0]));
    [0, W - k].forEach(x => K.P('Raf kuşağı', L45, x, k, zs, k, D - 2 * k, k, [x ? 120 : -120, 0, 0]));
    K.S('Arka panel ve raf', 'İki yanı arka panelle birleştir, alt rafı kuşaklara vidala.', [[V.a450, 8], [V.a440, 8]]);
    K.P('Arka panel', KON, k, D - k, zp, W - 2 * k, T, ph, [0, 140, 0]);
    K.P('Alt raf', KON, 0, k, zs + k, W, D - 2 * k, T, [0, -200, 0]);
    K.P('Ön alt kayıt', C45, k, 0, zp, W - 2 * k, 45, 20, [0, -120, 0]);
    const a = K.S('Çekmece kutusu', '', []), b = K.S('Ray ve klapa', '', []);
    const d = addDrawer(K.parts, { x0: k, iw: W - 2 * k, zf: zp + 23, fh: ph - 26, D: D - 45, sBox: a, sFront: b });
    K.steps[a - 1].text = `Kutu ${cm(d.bw)} × ${cm(d.Ls)} × ${cm(d.bh)}. Tabanı alttan çak.`; K.steps[a - 1].hw = [[V.s450, 8], [V.civi, 14]];
    K.steps[b - 1].text = 'Rayları yan panellere yandan bağla, klapayı içeriden vidala.'; K.steps[b - 1].hw = [[`Teleskopik çekmece rayı ${cm(d.Ls)} (çift)`, 1], [V.s416, 16], [V.kulp, 1]];
    K.S('Tabla', 'Tablayı içeriden köşebentle bağla, vernikle.', [[V.lk, 4], [V.ayak, 4]]);
    K.P('Tabla', KON, 0, 0, H - T, W, D, T, [0, 0, 160]);
    return K.end();
  },
},
{
  id: 'saksi-sehpasi', name: 'Saksı Ayaklığı', cat: 'Salon', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Saksıyı yerden kaldıran, artı şeklinde tablalı dört ayaklı stand. Saksının çapını girince kendini ayarlar.',
  tools: TAH, extras: [TK, 'Ahşap yağı'],
  params: [pq('S', 'Saksı dış çapı', 160, 400, 5, 260), pq('H', 'Ayak yüksekliği', 250, 600, 10, 400), pq('z', 'Saksı tabanı yüksekliği', 120, 400, 10, 220)],
  build(p) {
    const { S, H } = p, K = kit(), z = Math.min(p.z, H - 60), k = 45, L = S + 10, m = L / 2 + k;
    K.S('Artı taban', 'Uzun kolun tam ortasına iki kısa kolu karşılıklı bağla. Geçme açmak istemeyen için en kolay yol budur.', [[V.a570, 4]]);
    K.P('Uzun kol', L45, k, m - k / 2, z - k, L, k, k);
    K.P('Kısa kol', L45, m - k / 2, k, z - k, k, L / 2 - k / 2, k, [0, -100, 0]); K.P('Kısa kol', L45, m - k / 2, m + k / 2, z - k, k, L / 2 - k / 2, k, [0, 100, 0]);
    K.S('Ayaklar', `Dört ayağı kolların ucuna dıştan vidala. Saksı ayakların arasına ${cm(10)} boşlukla oturur.`, [[V.a570, 8], [V.ayak, 4]]);
    [[0, m - k / 2, -100, 0], [L + k, m - k / 2, 100, 0], [m - k / 2, 0, 0, -100], [m - k / 2, L + k, 0, 100]].forEach(([x, y, a, b]) => K.P('Ayak', L45, x, y, 0, k, k, H, [a, b, 0]));
    if (H > S * 1.8) K.w.push('Ayak yüksekliği saksıya göre fazla; stand kolay devrilir.');
    return K.end();
  },
},
{
  id: 'kose-bitki-standi', name: 'Köşe Bitki Kademesi', cat: 'Salon', level: 2, time: '4 saat', src: 'populer',
  desc: 'Köşeye L biçiminde oturan, köşeden uçlara doğru alçalan beş tablalı bitki standı.',
  tools: TAH, extras: [TK, 'Vernik', 'Saksı altlığı'],
  params: [pq('t', 'Tabla ölçüsü', 200, 280, 10, 240), pq('H', 'En yüksek tabla', 700, 1200, 10, 1000), pq('a', 'En alçak tabla', 300, 500, 10, 350)],
  build(p) {
    const { t, H, a } = p, K = kit(), k = 45, s = t + 30, c = t / 2 - k / 2, hs = [H, (H + a) / 2, a], N = 2 * s + t;
    K.S('L taban çerçevesi', 'Beş dikmeyi iki sıra kuşakla L biçiminde bağla. İki kol birbirini tuttuğu için stand devrilmez.', [[V.a570, 40]]);
    const pos = [[0, 0, hs[0]], [1, 0, hs[1]], [2, 0, hs[2]], [0, 1, hs[1] - 80], [0, 2, hs[2]]];
    pos.forEach(([i, j, h]) => K.P('Dikme', L45, c + i * s, N - t + c - j * s, 0, k, k, h - 18));
    [40, 220].forEach(z => { for (let i = 0; i < 2; i++) { K.P('Kuşak', L45, c + i * s + k, N - t + c, z, s - k, k, k); K.P('Kuşak', L45, c, N - t + c - (i + 1) * s + k, z, k, s - k, k); } });
    K.S('Tablalar', 'Tablaları dikmelerin tepesine ortadan iki vidayla bağla, altlarına küçük birer köşebent koy.', [[V.a570, 10], [V.lk, 10], [V.ayak, 5]]);
    pos.forEach(([i, j, h]) => K.P('Tabla', KON, i * s, N - t - j * s, h - 18, t, t, 18, [0, 0, 120]));
    K.w.push('Ağır saksıyı alçak tablalara koyun; en yüksek tablayı köşede duvara bağlayın.');
    return K.end();
  },
},
{
  id: 'oyun-masasi', name: 'Kapaklı Oyun Masası', cat: 'Salon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Ortası çukur, üstü kapaklı masa. Yarım kalan oyun bozulmadan üstü kapanır, yemek masası olur.',
  tools: [...TAH, 'Daire testere + kılavuz'], extras: [TK, 'Oyun yüzeyi için keçe', 'Vernik'],
  params: [pq('L', 'Uzunluk', 1100, 1800, 10, 1400), pq('D', 'Genişlik', 800, 1100, 10, 900), pq('H', 'Yükseklik', 720, 780, 10, 750)],
  build(p) {
    const { L, D, H } = p, K = kit(), k = 70, i = 20, za = H - 18 - 140, b = 100, n = 3, cw = (L - 2 * b) / n;
    K.S('Ayak ve kuşaklar', 'Ayakları 14 cm geniş kuşaklarla bağla. Kuşaklar aynı zamanda oyun çukurunun kenarıdır.', [[V.a450, 32]]);
    CORN(L, D, k, i).forEach(([x, y]) => K.P('Ayak', L70, x, y, 0, k, k, H - 18));
    [i, D - i - 20].forEach(y => K.P('Uzun kuşak', T140, i + k, y, za, L - 2 * i - 2 * k, 20, 140, [0, y > 50 ? 150 : -150, 0]));
    [i, L - i - 20].forEach(x => K.P('Kısa kuşak', T140, x, i + k, za, 20, D - 2 * i - 2 * k, 140, [x > 50 ? 150 : -150, 0, 0]));
    K.S('Oyun tabanı', 'Uzun kuşakların içine taşıyıcı çıtaları bağla, oyun tabanını oturt ve keçeyi yapıştır. Çukur derinliği 7,7 cm olur.', [[V.a440, 30]]);
    const zb = za + 45, y1 = i + 20;
    [y1, D - y1 - 20].forEach(y => K.P('Taşıyıcı çıta', C45, i + k, y, za, L - 2 * i - 2 * k, 20, 45));
    K.P('Oyun tabanı', KON, i + k, y1, zb, L - 2 * i - 2 * k, D - 2 * y1, 18, [0, 0, 120]);
    K.S('Çerçeve', 'Üst çerçeveyi ayak ve kuşaklara vidala. İç kenardaki 1–2 cm pay kapakların oturduğu yerdir.', [[V.a440, 24]]);
    [0, D - b].forEach(y => K.P('Uzun çerçeve', KON, 0, y, H - 18, L, b, 18, [0, 0, 160]));
    [0, L - b].forEach(x => K.P('Kısa çerçeve', KON, x, b, H - 18, b, D - 2 * b, 18, [0, 0, 160]));
    K.S('Kapaklar', `Üç kapağı ${cm(cw - 2)} genişlikte kes. Altlarına çapraz iki çıta bağla; çıta uçları kuşaklara dayanır, kapak çerçeveyle aynı hizada durur.`, [[V.a440, 24]]);
    for (let q = 0; q < n; q++) { const x = b + q * cw + 1; K.P('Kapak', KON, x, b + 1, H - 18, cw - 2, D - 2 * b - 2, 18, [0, 0, 260]); [x + 30, x + cw - 77].forEach(xx => K.P('Kapak çıtası', C45, xx, y1 + 2, H - 38, 45, D - 2 * y1 - 4, 20, [0, 0, 220])); }
    K.S('Çıta dayamaları', 'Kapak çıtalarının uçları otursun diye uzun kuşakların iç yüzüne ince dayamalar bağla, vernikle.', [[V.a440, 16], [V.ayak, 4]]);
    [y1, D - y1 - 20].forEach(y => K.P('Kapak dayaması', C45, i + k, y, H - 38 - 45, L - 2 * i - 2 * k, 20, 45, [0, 0, 90]));
    return K.end();
  },
},
{
  id: 'ipli-raf', name: 'Halatlı Asma Raf', cat: 'Raf & Depolama', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Dört köşesinden geçen halatla tavana ya da duvara asılan katlı raf. Kitap değil, bitki ve süs eşyası içindir.',
  tools: [...BASE_TOOLS, '12 mm matkap ucu', 'Su terazisi'], extras: ['Pamuk ya da jüt halat 10 mm', 'Ahşap yağı'],
  params: [pq('L', 'Uzunluk', 350, 800, 10, 550), pq('D', 'Derinlik', 150, 250, 10, 180), pq('n', 'Kat', 1, 4, 1, 3, 'adet'), pq('g', 'Kat aralığı', 200, 350, 10, 260)],
  build(p) {
    const { L, D, n, g } = p, K = kit(), hl = Math.ceil(((n - 1) * g + 900) * 4 / 1000 + 1);
    K.S('Rafları del', 'Bütün rafları üst üste sık, dört köşeden 3 cm içeride 12 mm delikleri tek seferde del. Kenarları yuvarlat, yağla.', []);
    for (let i = 0; i < n; i++) K.P('Raf', KON, 0, 0, i * g, L, D, 18, null, { note: '4 köşede Ø12 mm delik' });
    K.S('Halatı geçir', `Yaklaşık ${hl} m halat gerekir. Her rafın altına birer düğüm at, terazileyip düğümleri sık. Halat çizimde görünmez.`, [['Halat (metre)', hl]]);
    K.S('As', 'Kancayı duvarda uygun dübele, tavanda betona ya da kirişe vidala. Alçıpana doğrudan asma.', [['Taşıyıcı kanca + dübel', 2]]);
    K.w.push('Rafların toplam yükünü 5–6 kg altında tutun; yatak başına asmayın.');
    return K.end();
  },
},
{
  id: 'dergilik', name: 'Duvar Dergiliği', cat: 'Salon', level: 1, time: '2 saat', src: 'populer',
  desc: 'Üst üste cepli dar dergi ve evrak rafı. Antrede posta, çalışma odasında dosya tutar.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 260, 420, 10, 320), pq('n', 'Cep', 2, 5, 1, 3, 'adet'), pq('g', 'Cep aralığı', 220, 320, 10, 260), pq('D', 'Cep derinliği', 70, 120, 5, 90)],
  build(p) {
    const { W, n, g, D } = p, K = kit(), H = n * g + 60, iw = W - 2 * T;
    K.S('Yanlar ve cep tabanları', `Yanların arasına cep tabanlarını ${cm(g)} aralıkla vidala.`, [[V.s450, n * 4]]);
    [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, 0, T, D + T, H, [x ? 120 : -120, 0, 0], { band: 2 * H }));
    for (let i = 0; i < n; i++) K.P('Cep tabanı', MDF, T, T, i * g, iw, D - 0, T, null, { band: 0 });
    K.S('Ön kapaklar', 'Cep önlerini tabanların önüne, yanların arasına vidala.', [[V.s450, n * 6]]);
    for (let i = 0; i < n; i++) K.P('Cep önü', MDF, T, 0, i * g, iw, T, 140, [0, -120, 0], { band: iw });
    K.S('Arkalık ve asma', 'Arkalığı çivile. En üst ve en alt cebin arkasından duvara dübelle.', [[V.civi, nails(2 * (W + H))], [V.dubel, 4]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D + T, 0, W, 3, H, [0, 120, 0]);
    K.P('Asma kuşağı', MDF, T, D, H - 80, iw, T, 80, [0, -120, 0]);
    return K.end();
  },
},
{
  id: 'kolcak-tepsisi', name: 'Koltuk Kolu Tepsisi', cat: 'Salon', level: 1, time: '1 saat', src: 'populer',
  desc: 'Koltuk kolunun üstüne geçen küçük sehpa. Bardak ve kumanda koymak için; artan parçadan çıkar.',
  tools: [...BASE_TOOLS, 'Gönye testere'], extras: [TK, 'Kaymaz keçe', 'Ahşap yağı'],
  params: [pq('A', 'Koltuk kolu genişliği', 100, 320, 5, 200), pq('D', 'Derinlik', 200, 350, 10, 260), pq('h', 'Yan yüksekliği', 100, 250, 10, 160)],
  build(p) {
    const { A, D, h } = p, K = kit(), W = A + 10 + 40;
    K.S('U gövde', 'Yanları tablanın altına tutkal ve vidayla bağla. Bardak yeri istersen tablaya 80 mm çapında, 8 mm derin yuva aç.', [[V.a440, 8]]);
    [0, W - 20].forEach(x => K.P('Yan', KAY, x, 0, 0, 20, D, h, [x ? 90 : -90, 0, 0]));
    K.P('Tabla', KAY, 0, 0, h, W, D, 20, [0, 0, 100]);
    K.S('Son işlem', 'Kenarları yuvarlat, yağla. İç yüzlere keçe yapıştır; kumaşı çizmez ve kaymaz.', []);
    if (A > 280) K.w.push('Geniş kollu koltukta yanları uzun tutun; tepsi yana kayabilir.');
    return K.end();
  },
},
{
  id: 'ekmek-dolabi', ayri: ' Kapak', name: 'Kapaklı Ekmek Dolabı', cat: 'Mutfak', level: 2, time: '3–4 saat', src: 'populer',
  desc: 'Öne açılan kapaklı, bir ya da iki katlı tezgah üstü ekmeklik. Arkasındaki deliklerden hava alır.',
  tools: [...TLV, '20 mm panç'], extras: [TK, 'Suya dayanıklı, gıdaya uygun yağ', 'Kapak camı (isteğe bağlı)'],
  params: [pq('W', 'Genişlik', 350, 550, 10, 420), pq('D', 'Derinlik', 240, 340, 10, 280), pq('n', 'Kat', 1, 2, 1, 2, 'adet'), pq('g', 'Kat yüksekliği', 170, 240, 5, 190)],
  build(p) {
    const { W, D, n, g } = p, K = kit(), t = 18, H = n * (g + t) + t, iw = W - 2 * t;
    K.S('Gövde', `Taban, ${n > 1 ? 'ara raf, ' : ''}ve üst tablayı yanların arasına bağla.`, [[V.a450, (n + 1) * 4]]);
    [0, W - t].forEach(x => K.P('Yan', KON, x, 0, 0, t, D, H, [x ? 130 : -130, 0, 0]));
    for (let i = 0; i <= n; i++) K.P('Taban / raf', KON, t, i === 0 || i === n ? 0 : t + 2, i * (g + t), iw, D - (i === 0 || i === n ? 0 : t + 2), t);
    K.S('Arkalık', 'Arkalığa her kat için 4 adet 20 mm hava deliği aç; kapalı kutuda ekmek küflenir.', [[V.civi, nails(2 * (W + H))]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 130, 0], { note: 'Ø20 mm hava delikleri' });
    K.S('Kapaklar', 'Kapakları altından menteşele, üstüne mıknatıs tak. Zincir ya da ip, kapağın yataydan fazla açılmasını önler.', [['Yaprak menteşe 40 mm', 2 * n], ['Dolap mıknatısı', n], ['Küçük zincir 20 cm', n], ['Düğme kulp', n]]);
    for (let i = 0; i < n; i++) K.P('Kapak', KON, t + 2, 0, t + i * (g + t) + 2, iw - 4, t, g - 4, [0, -140, 0]);
    K.S('Son işlem', 'İç yüze yalnızca gıdaya uygun yağ sür, 2–3 gün havalandır.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'kitap-standi', name: 'Yemek Kitabı Standı', cat: 'Mutfak', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Kitabı ya da tableti eğik tutan, arkası destekli mutfak standı.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'Açı ölçer'], extras: [TK, 'Gıdaya uygun yağ'],
  params: [pq('L', 'Genişlik', 260, 420, 10, 340), pq('h', 'Panel boyu', 200, 300, 10, 240)],
  build(p) {
    const { L, h } = p, K = kit(), a = 70 * Math.PI / 180, y0 = 40, y1 = y0 + h * Math.cos(a), z1 = 28 + h * Math.sin(a);
    K.S('Taban ve panel', 'Panelin alt kenarını 20° kes, taban tahtasına alttan vidala.', [[V.a440, 6]]);
    K.P('Taban', KAY, 0, 0, 0, L, 200, 20); K.SX('Panel', KAY, 0, L, y0 + 10, 20, y1 + 10, z1 - 8, 20, { bos: 'u' });
    K.S('Dudak ve destek', 'Kitabın altına dudak çıtasını, panelin arkasına iki destek ayağını bağla.', [[V.a440, 8]]);
    K.P('Dudak', KAY, 0, 0, 20, L, 20, 40, [0, -80, 0]);
    [40, L - 60].forEach(x => K.SX('Destek', KAY, x, 20, 185, 20, y1 - 5, z1 * 0.6, 30, { ex: [0, 90, 0] }));
    K.S('Son işlem', 'Sayfa tutucu için dudağa iki çivi başı bırakabilirsin. Yağla, altına ped yapıştır.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'kagit-havluluk', name: 'Ayaklı Kağıt Havluluk', cat: 'Mutfak', level: 1, time: '1 saat', src: 'populer',
  desc: 'Ağır tabanlı, tek elle koparmayı kolaylaştıran yan dayamalı rulo standı.',
  tools: [...BASE_TOOLS, 'Dekupaj testere', '35 mm ahşap matkap ucu'], extras: [TK, 'Suya dayanıklı vernik'],
  params: [pq('S', 'Taban çapı', 170, 220, 5, 190), pq('H', 'Rulo yüksekliği', 220, 280, 5, 240)],
  build(p) {
    const { S, H } = p, K = kit(), c = S / 2;
    K.S('Çift kat taban', 'İki kareyi üst üste tutkalla, ortasından geçen çemberi çiz ve dekupajla kes. Üst kata 35 mm kör delik aç.', [[V.s416, 4]]);
    [0, 20].forEach(z => K.P('Taban katı', KAY, 0, 0, z, S, S, 20, [0, 0, z ? 60 : 0], { note: 'Daire kesilir' }));
    K.S('Orta çubuk ve dayama', 'Çubuğu deliğe tutkalla. Yan dayamayı tabanın kenarına alttan vidala; rulo buna sürtünür, tek elle kopar.', [[V.a450, 3]]);
    K.P('Orta çubuk', 'kavela35', c - 17.5, c - 17.5, 40, 35, 35, H + 50, [0, 0, 90]);
    K.P('Dayama', KAY, S - 22, c - 20, 40, 20, 40, H * 0.6, [80, 0, 0]);
    K.S('Son işlem', 'Vernikle, altına silikon ped yapıştır.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'sise-tasiyici', name: 'Saplı Şişe Taşıyıcı', cat: 'Mutfak', level: 1, time: '2 saat', src: 'populer',
  desc: 'Altı bölmeli, yuvarlak saplı taşıyıcı. Piknikte içecek, mutfakta yağ ve sos şişesi taşır.',
  tools: [...TAH, '35 mm ahşap matkap ucu'], extras: [TK, 'Vernik'],
  params: [pq('s', 'Göz ölçüsü', 70, 100, 5, 80), pq('H', 'Yan yüksekliği', 280, 360, 10, 320)],
  build(p) {
    const { s, H } = p, K = kit(), t = 18, L = 3 * s + 4 * t, D = 2 * s + t;
    K.S('Uçlar ve taban', 'Uçların üst köşelerini sapa doğru daralacak şekilde kes, tepeye 35 mm delik aç. Tabanı aralarına vidala.', [[V.a450, 8]]);
    [0, L - t].forEach(x => K.P('Uç', KON, x, 20, 0, t, D, H, [x ? 120 : -120, 0, 0], { note: 'Üst köşeler pahlı, tepede Ø35 delik' }));
    K.P('Taban', KON, t, 20, 0, L - 2 * t, D, t);
    K.S('Bölmeler', 'Boy bölmesini ortaya, kısa bölmeleri iki yanına bağla.', [[V.a440, 12]]);
    K.P('Boy bölmesi', KON, t, 20 + s, t, L - 2 * t, t, 110, [0, 0, 120]);
    [1, 2].forEach(i => [20, 20 + s + t].forEach(y => K.P('Kısa bölme', KON, i * (s + t), y, t, t, s, 110, [0, 0, 160])));
    K.S('Yan çıtalar ve sap', 'İki yana ikişer çıta, tepeye sapı bağla. Sapı uçlardan vidayla sabitle; taşırken dönmesin.', [[V.a440, 18]]);
    [0, 20 + D].forEach(y => [15, 95].forEach(z => K.P('Yan çıta', C45, 0, y, z, L, 20, 45, [0, y ? 90 : -90, 0])));
    K.P('Sap', 'kavela35', t, 20 + D / 2 - 17.5, H - 55, L - 2 * t, 35, 35, [0, 0, 100]);
    return K.end();
  },
},
{
  id: 'bardaklikli-raf', name: 'Bardaklıklı Şişe Rafı', cat: 'Mutfak', level: 2, time: '3 saat', src: 'populer',
  desc: 'Üstünde şişe duran, altına ayaklı kadehlerin ters asıldığı duvar rafı.',
  tools: [...TAH, 'Su terazisi', 'Darbeli matkap'], extras: [TK, 'Vernik'],
  params: [pq('L', 'Uzunluk', 500, 1000, 10, 700), pq('D', 'Derinlik', 120, 180, 10, 140)],
  build(p) {
    const { L, D } = p, K = kit(), n = Math.max(2, Math.floor((L - 45) / 110)), st = (L - 45) / n, zr = 65;
    K.S('Kadeh askıları', `${n + 1} çıtayı ${cm(st - 45)} aralıkla rafın altına, araya takoz koyarak bağla. Kadehin tabanı takozun açtığı aralığa girer.`, [[V.a450, (n + 1) * 2]]);
    for (let i = 0; i <= n; i++) { K.P('Askı çıtası', C45, i * st, 0, 0, 45, D, 20, [0, 0, -80]); K.P('Takoz', C45, i * st + 12.5, 0, 20, 20, D, 45, [0, 0, -40]); }
    K.S('Raf ve sırt', 'Rafı takozlara üstten vidala, sırt panelini arkaya bağla. Uçları kapat.', [[V.a450, 14]]);
    K.P('Raf', KON, 0, 0, zr, L, D, 18); K.P('Sırt', KON, 0, D, 0, L, 18, 260, [0, 110, 0]);
    [0, L - 18].forEach(x => K.P('Uç', KON, x, 0, zr + 18, 18, D, 110, [x ? 90 : -90, 0, 0]));
    K.S('Ön çıta ve asma', 'Şişeler düşmesin diye ön çıtayı uçlara bağla. Sırttan duvara, dolu ağırlığı düşünerek en az dört dübelle as.', [[V.a440, 4], [V.dubel, 4 + Math.floor(L / 500)]]);
    K.P('Ön çıta', C45, 0, -20, zr + 60, L, 20, 45, [0, -90, 0]);
    return K.end();
  },
},
{
  id: 'kesme-tahtasi', name: 'Şeritli Kesme Tahtası', cat: 'Mutfak', level: 2, time: '3 saat + kuruma', src: 'populer',
  desc: 'Yan çevrilmiş kayın şeritlerin yapıştırılmasıyla yapılan kalın kesme tahtası. Şerit sayısı ölçüden hesaplanır.',
  tools: [...BASE_TOOLS, 'Daire testere + kılavuz', 'Uzun işkence (4)', 'Eksantrik zımpara'], extras: ['Gıdaya uygun suya dayanıklı tutkal (D3/D4)', 'Gıdaya uygun mineral yağ'],
  params: [pq('L', 'Uzunluk', 300, 500, 10, 400), pq('n', 'Şerit', 10, 18, 1, 14, 'adet'), pq('h', 'Kalınlık', 30, 45, 5, 40)],
  build(p) {
    const { L, n, h } = p, K = kit();
    K.S('Şeritleri kes', `Panelden ${n} adet ${cm(h)} genişliğinde şerit kes, yan çevir. Damarları bir sağa bir sola diz; tahta dönmez.`, []);
    for (let i = 0; i < n; i++) K.P('Şerit', KAY, 0, i * 20, 0, L, 20, h, i % 2 ? [0, 0, 60] : null);
    K.S('Yapıştır', `Bütün yüzlere tutkal sür, üstten ve alttan sırayla işkenceyle sık. ${cm(n * 20)} derinlik elde edersin. 24 saat beklet.`, [], { tip: 'İşkenceleri bir üstten bir alttan koyarsan tahta kamburlaşmaz.' });
    K.S('Zımpara ve yağ', '80–120–180 kum zımparala, nemli bezle silip tüyü kaldır ve yeniden zımparala. Mineral yağı 3 kat sür. Bulaşık makinesinde yıkama.', [['Silikon ayak + paslanmaz vida', 4]]);
    return K.end();
  },
},
{
  id: 'rulo-havlu-rafi', name: 'Rulo Havlu Rafı', cat: 'Banyo & Çamaşır', level: 1, time: '2 saat', src: 'populer',
  desc: 'Rulo yapılmış havluların üst üste durduğu önü açık duvar rafı.',
  tools: TAH, extras: [TK, 'Yat verniği'],
  params: [pq('W', 'Genişlik', 180, 350, 10, 240), pq('H', 'Yükseklik', 500, 1000, 10, 700), pq('D', 'Derinlik', 160, 260, 10, 200)],
  build(p) {
    const { W, H, D } = p, K = kit();
    K.S('Alt ve üst tabla, arka dikmeler', 'İki arka dikmeyi alt ve üst tablanın arasına bağla.', [[V.a450, 8]]);
    [0, H - 18].forEach(z => K.P('Alt / üst tabla', KON, 0, 0, z, W, D, 18, [0, 0, z ? 110 : -60]));
    [0, W - 45].forEach(x => K.P('Arka dikme', C45, x, D - 20, 18, 45, 20, H - 36));
    K.S('Ön çıtalar', 'Ön köşelere birer çıta koy; havlu yandan kaymaz, önden çekilir.', [[V.a450, 4]]);
    [0, W - 20].forEach(x => K.P('Ön çıta', C45, x, 0, 18, 20, 45, H - 36, [x ? 90 : -90, 0, 0]));
    K.S('Vernik ve asma', '3 kat yat verniği sür. Arka dikmelerden paslanmaz vidayla dübelle.', [[V.dubel, 4]]);
    return K.end();
  },
},
{
  id: 'delikli-saksi-rafi', name: 'Saksı Delikli Baharat Rafı', cat: 'Mutfak', level: 2, time: '2–3 saat', src: 'populer',
  desc: 'Saksıların deliğe oturduğu, çapraz destekli duvar rafı. Pencere yanında taze nane ve fesleğen için.',
  tools: [...TAH, 'Dekupaj testere ya da panç', 'Su terazisi'], extras: ['Yat verniği', 'Saksı ve damla kabı'],
  params: [pq('n', 'Saksı', 3, 7, 1, 5, 'adet'), pq('s', 'Saksı üst çapı', 90, 130, 5, 110)],
  build(p) {
    const { n, s } = p, K = kit(), L = n * (s + 25) + 45, z = 260, x1 = Math.min(120, L * 0.2);
    K.S('Konsollar', 'Duvar dikmesi, yatay kol ve çaprazdan iki konsol yap. Çaprazın uçlarını 45° kes.', [[V.a570, 8]]);
    [x1, L - x1 - 45].forEach(x => { K.P('Duvar dikmesi', L45, x, 115, 0, 45, 45, z + 90); K.P('Yatay kol', L45, x, 0, z - 45, 45, 115, 45, [0, -80, 0]); K.SX('Çapraz', L45, x, 45, 107, z - 116, 44, z - 53, 45, { ex: [0, -80, -40] }); });
    K.S('Delikli raf', `Tahtaya ${n} delik aç; çap saksının üst kenarından 1 cm küçük (${cm(s - 10)}). Delikten sonra kenarda en az 1 cm ahşap kalmalı.`, [[V.a440, 8]]);
    K.P('Raf', T140, 0, -30, z, L, 140, 20, [0, 0, 120], { note: `${n} adet Ø${fmt(s - 10)} cm delik` });
    K.S('Vernik ve asma', 'Delik içleri dahil 3 kat vernik sür. Dikmelerden duvara dübelle.', [[V.dubel, 4]]);
    if (s > 120) K.w.push('Bu saksı çapında 14 cm tahtada çok az ahşap kalır; daha küçük saksı seçin.');
    return K.end();
  },
},
{
  id: 'ince-kiler', name: 'Buzdolabı Yanı İnce Kiler', cat: 'Mutfak', level: 2, time: '5 saat', src: 'populer',
  desc: 'Dolapla buzdolabı arasındaki boşluğa giren, tekerlekli çekme kiler. Boşluğu ölç, genişliği 1 cm eksik gir.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 140, 260, 5, 180), pq('D', 'Derinlik', 450, 650, 10, 560), pq('H', 'Yükseklik', 1000, 1800, 10, 1500), pq('n', 'Raf', 3, 6, 1, 5, 'adet')],
  build(p) {
    const { W, D, H, n } = p, K = kit(), z0 = 60, h = H - z0, g = (h - 2 * T) / n;
    K.S('Ön, arka ve raflar', `Ön ve arka panelin arasına rafları ${cm(g)} adımla bağla; en üst parça tepeyi kapatır.`, [[V.s450, (n + 1) * 4]]);
    [0, D - T].forEach(y => K.P(y ? 'Arka panel' : 'Ön panel', MDF, 0, y, z0, W, T, h, [0, y ? 150 : -150, 0], { band: 2 * (W + h) }));
    for (let i = 0; i <= n; i++) K.P('Raf', MDF, 0, T, z0 + (i === n ? h - T : i * g), W, D - 2 * T, T, null, { band: 2 * D });
    K.S('Yan çıtalar', 'Her rafın iki yanına, 8 cm yukarıya düşme önleyici çıta bağla.', [[V.a440, n * 4]]);
    for (let i = 0; i < n; i++) [0, W - 20].forEach(x => K.P('Yan çıta', C45, x, T, z0 + i * g + T + 60, 20, D - 2 * T, 45, [x ? 100 : -100, 0, 0]));
    K.S('Tekerlek ve kulp', 'Alt tablaya dört sabit tekerlek, öne uzun kulp bağla. Ağırları alt raflara koy.', [['Sabit tekerlek 50 mm', 4], [V.s416, 16], [V.kulp, 1]]);
    K.w.push('Dar ve yüksektir: tamamen dışarı çekince devrilebilir. Üstten duvara kayar kılavuz ya da zincirle durdurucu takın.');
    return K.end();
  },
},
{
  id: 'bot-izgarasi', name: 'Islak Bot Izgarası', cat: 'Antre', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Islak ayakkabının suyunu altına süzen latalı altlık. Altına plastik tepsi konur.',
  tools: TAH, extras: ['Yat verniği', 'Plastik damla tepsisi'],
  params: [pq('L', 'Uzunluk', 500, 1200, 10, 800), pq('D', 'Derinlik', 300, 420, 10, 360)],
  build(p) {
    const { L, D } = p, K = kit(), f = spread(L - 40, 20, 22), m = L > 850;
    K.S('Çerçeve', 'Uzun ve kısa kenarları dik duracak şekilde kutu yap.', [[V.a440, 8]]);
    [0, D - 20].forEach(y => K.P('Uzun kenar', C45, 0, y, 0, L, 20, 45, [0, y ? 90 : -90, 0]));
    [0, L - 20].forEach(x => K.P('Kısa kenar', C45, x, 20, 0, 20, D - 40, 45, [x ? 90 : -90, 0, 0]));
    K.S('Latalar', `${f.n} latayı yan çevirip ${cm(f.g)} aralıkla uzun kenarların arasına diz, dıştan birer vida at.`, [[V.a440, f.n * 2]], { tip: 'Aralık için iki takoz yeter; her latayı bir öncekine göre koy.' });
    f.at.slice(1, -1).forEach(a => K.P('Lata', C45, 20 + a, 20, 0, 20, D - 40, 45, [0, 0, 90]));
    K.S('Vernik', 'Özellikle kesim uçlarına 3 kat vernik sür, altına pabuç tak.', [[V.ayak, m ? 6 : 4]]);
    return K.end();
  },
},
{
  id: 'kablo-duzenleyici', name: 'Masa Kablo Tutucusu', cat: 'Çalışma Odası', level: 1, time: '1 saat', src: 'populer',
  desc: 'Şarj kablolarının ucunu masada hazır tutan yarıklı küçük blok.',
  tools: [...BASE_TOOLS, 'El testeresi', '6 mm matkap ucu'], extras: [TK, 'Ahşap yağı', 'Mikro silikon ped'],
  params: [pq('n', 'Kablo', 3, 8, 1, 5, 'adet')],
  build(p) {
    const { n } = p, K = kit(), L = n * 35 + 35;
    K.S('Yarıkları aç', `Üst çıtaya 3,5 cm arayla ${n} adet 6 mm delik del, delikten ön kenara testereyle yarık aç. Kablo yarıktan girer, uç delikte kalır.`, []);
    K.P('Yarıklı çıta', KAY, 0, 25, 60, L, 45, 20, [0, 0, 60], { note: `${n} adet Ø6 mm yarık` });
    K.S('Birleştir', 'Dik parçayı tabana, yarıklı çıtayı dik parçaya tutkal ve vidayla bağla.', [[V.a440, 4]]);
    K.P('Dik parça', KAY, 0, 50, 20, L, 20, 40); K.P('Taban', KAY, 0, 0, 0, L, 90, 20, [0, 0, -40]);
    K.S('Son işlem', 'Yağla, altına silikon ped yapıştır; kablo çekince kaymaz.', []);
    return K.end();
  },
},
{
  id: 'taki-panosu', name: 'Raflı Takı Panosu', cat: 'Yatak Odası', level: 1, time: '2 saat', src: 'populer',
  desc: 'Küpe delikli, kolye çubuklu ve küçük raflı duvar panosu.',
  tools: [...BASE_TOOLS, '3 ve 8 mm matkap ucu', 'Su terazisi'], extras: [TK, 'Ahşap yağı'],
  params: [pq('W', 'Genişlik', 250, 450, 10, 340), pq('H', 'Yükseklik', 350, 600, 10, 480)],
  build(p) {
    const { W, H } = p, K = kit(), c = Math.floor((W - 60) / 25), r = Math.floor((H * 0.45) / 30), g = Math.floor((W - 60) / 45) + 1;
    K.S('Panoyu del', `Üst yarıya 2,5 × 3 cm arayla ${c * r} küpe deliği (3 mm), alta ${g} çubuk deliği (8 mm) aç. Delikleri ızgaralı kağıtla işaretle.`, []);
    K.P('Pano', KAY, 0, 0, 0, W, 20, H, null, { note: 'Ø3 küpe, Ø8 çubuk delikleri' });
    K.S('Raf ve çubuklar', 'Rafı arkadan vidala, 8 mm kavela çubuklarını hafif yukarı eğimli tutkalla.', [[V.a440, 3], ['Kavela Ø8 × 50 mm', g]]);
    K.P('Raf', KAY, 0, -70, H * 0.4, W, 70, 20, [0, -90, 0]);
    K.S('As', 'Yağla. Küpe iğnesine yer kalsın diye arkaya çıta koyup duvardan 2 cm uzak as.', [[V.dubel, 2]]);
    [0, H - 45].forEach(z => K.P('Ara çıta', C45, 0, 20, z, W, 20, 45, [0, 70, 0]));
    return K.end();
  },
},
{
  id: 'resim-cercevesi', name: 'Freze İstemeyen Resim Çerçevesi', cat: 'Salon', level: 1, time: '2 saat', src: 'ozel',
  desc: 'İki kat çıtanın kaydırılmasıyla cam yuvası kendiliğinden oluşan çerçeve. Freze ve 45° kesim gerekmez.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'İşkence (4)'], extras: [TK, 'Cam ya da pleksi', 'Askı kancası'],
  params: [pq('w', 'Resim genişliği', 180, 700, 5, 300), pq('h', 'Resim yüksekliği', 180, 900, 5, 400)],
  build(p) {
    const { w, h } = p, K = kit(), b = 45, W = w - 10 + 2 * b, H = h - 10 + 2 * b, o = 10;
    K.S('Ön kat', `Yatay çıtaları boydan boya, dikeyleri aralarına koy. Görünen açıklık ${cm(w - 10)} × ${cm(h - 10)}; resmi her kenardan 5 mm örter.`, []);
    [0, H - b].forEach(z => K.P('Ön yatay', C45, 0, 0, z, W, 20, b, [0, 0, z ? 80 : -80]));
    [0, W - b].forEach(x => K.P('Ön dikey', C45, x, 0, b, b, 20, H - 2 * b, [x ? 80 : -80, 0, 0]));
    K.S('Arka kat', `Arka çıtaları 6 mm dışa kaydır, bu kez dikeyler boydan boya gitsin. Köşe ekleri şaşırtılınca çerçeve metalsiz sağlam olur; kaydırma payı da cam yuvasını oluşturur.`, [[V.s416, 16]], { yaw: 145 });
    [-6, W - b + 6].forEach(x => K.P('Arka dikey', C45, x, 20, -6, b, 20, H + 12, [0, 100, 0]));
    [-6, H - b + 6].forEach(z => K.P('Arka yatay', C45, b - 6, 20, z, W - 2 * b + 12, 20, b, [0, 100, 0]));
    K.S('Cam ve arkalık', `Camı, resmi ve arkalığı ${cm(w)} × ${cm(h)} kesip yuvaya koy, küçük çivilerle tut.`, [['Çerçeve pimi', 8], ['Çerçeve askısı', 1]], { yaw: 145 });
    K.P('Arkalık', ARK, b - 4.9, 20, b - 4.9, W - 2 * b + 9.8, 3, H - 2 * b + 9.8, [0, 180, 0]);
    return K.end();
  },
},
{
  id: 'duvar-saati', name: 'Parçalı Ahşap Duvar Saati', cat: 'Salon', level: 1, time: '2 saat', src: 'populer',
  desc: 'Farklı tonda boyanmış şeritlerden oluşan kare duvar saati. Mekanizması pilli ve hazır alınır.',
  tools: [...BASE_TOOLS, 'Gönye testere', '10 mm matkap ucu'], extras: [TK, 'İki renk ahşap boyası', 'Vernik'],
  params: [pq('S', 'Kenar', 250, 450, 10, 320)],
  build(p) {
    const { S } = p, K = kit(), f = S / 5;
    K.S('Şeritler', 'Beş şeridi kes, ikisini koyu renge boya. Dizilişi yapıştırmadan önce masada dene.', []);
    for (let i = 0; i < 5; i++) K.P(i % 2 ? 'Koyu şerit' : 'Açık şerit', KAY, 0, 0, i * f, S, 20, f, [0, -60 - (i % 2) * 50, 0]);
    K.S('Arka çıtalar', 'Şeritleri arkadan iki çıtayla bağla; saat duvardan 2 cm uzak durur, mekanizma araya sığar.', [[V.s416, 20]], { yaw: 145 });
    [30, S - 75].forEach(x => K.P('Arka çıta', C45, x, 20, 10, 45, 20, S - 20, [0, 80, 0]));
    K.S('Mekanizma', 'Tam ortadan 10 mm delik del. Yüzey 2 cm kalın: en az 24 mm milli mekanizma al ya da arkadan yuva açıp incelt. Saat yerlerine pirinç çivi çak.', [['Saat mekanizması (uzun mil) + akrep yelkovan', 1], ['Pirinç başlı çivi', 12], ['Askı kancası', 1]]);
    return K.end();
  },
},
{
  id: 'tabela', name: 'Tahta Tabela', cat: 'Bahçe & Balkon', level: 1, time: '1 saat', src: 'populer',
  desc: 'Üç tahtadan, kapıya ya da bahçeye asılan isim tabelası. Yazısı şablonla boyanır.',
  tools: TAH, extras: ['Dış cephe ahşap koruyucu', 'Harf şablonu ve boya', 'Halat'],
  params: [pq('L', 'Uzunluk', 350, 900, 10, 550), pq('n', 'Tahta', 2, 4, 1, 3, 'adet')],
  build(p) {
    const { L, n } = p, K = kit(), H = n * 145 - 5;
    K.S('Tahtalar', 'Tahtaları 5 mm arayla diz; ahşap nemle genişleyince birbirini itmez.', []);
    for (let i = 0; i < n; i++) K.P('Tahta', T140, 0, 0, i * 145, L, 20, 140);
    K.S('Arka çıtalar', 'Arkadan iki çıtayla bağla, vida önden çıkmasın.', [['Ahşap vidası 4×35', n * 4]], { yaw: 145 });
    [60, L - 105].forEach(x => K.P('Arka çıta', C45, x, 20, 10, 45, 20, H - 20, [0, 90, 0]));
    K.S('Yazı ve asma', 'Koruyucuyu sür, kuruyunca şablonla yaz, üstüne mat vernik at. Halatı çıtaların üst ucundan geçir.', [['Halka vida', 2]]);
    return K.end();
  },
},
{
  id: 'tup-ciceklik', name: 'Cam Tüplü Çiçeklik', cat: 'Salon', level: 1, time: '1 saat', src: 'populer',
  desc: 'Tek kadrondan, deney tüplerinde köklendirme yapılan masa çiçekliği.',
  tools: [...BASE_TOOLS, '25 mm Forstner uç', 'Matkap sehpası ya da kılavuz'], extras: ['Ahşap yağı', 'Cam deney tüpü Ø25 mm'],
  params: [pq('n', 'Tüp', 3, 10, 1, 6, 'adet'), pq('a', 'Tüp aralığı', 40, 70, 5, 45)],
  build(p) {
    const { n, a } = p, K = kit(), L = (n - 1) * a + 80;
    K.S('Del', `Kadronun orta hattına 4 cm uçlardan başlayarak ${cm(a)} arayla ${n} adet, 5 cm derin delik del. Tüpü alıp çapını ölç, ucu ona göre seç.`, [], { tip: 'Önce ince kılavuz deliği del; Forstner uç kaymaz.' });
    K.P('Gövde', L70, 0, 0, 0, L, 70, 70, null, { note: `${n} adet Ø25 mm, 5 cm derin delik` });
    K.S('Son işlem', 'Kenarları 45° kır, 180 kum zımparala, yağla. Tüpleri tak, suyu haftada bir değiştir.', [['Cam deney tüpü', n], [V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'panjur', name: 'Sabit Lamelli İç Panjur', cat: 'Salon', level: 3, time: '1 gün', src: 'populer',
  desc: 'Pencere içine takılan, eğik sabit lamelli iki kanat. Işığı kırar, içeriyi göstermez.',
  tools: [...TAH, 'Açı ölçer'], extras: [TK, 'Su bazlı boya'],
  params: [pq('W', 'Pencere genişliği', 600, 1200, 10, 900), pq('H', 'Pencere yüksekliği', 700, 1400, 10, 1100)],
  build(p) {
    const { W, H } = p, K = kit(), w = (W - 9) / 2, k = 45, n = Math.floor((H - 2 * k - 54) / 42) + 1, st = (H - 2 * k - 54) / (n - 1);
    K.S('Kanat çerçeveleri', `İki kanadın dikme ve kayıtlarını topla. Kanat ölçüsü ${cm(w)} × ${cm(H - 6)}; çevrede 3 mm boşluk kalır.`, [[V.a570, 16]]);
    [3, w + 6].forEach(x => { [x, x + w - k].forEach(a => K.P('Kanat dikmesi', L45, a, 0, 3, k, k, H - 6)); [3, H - 3 - k].forEach(z => K.P('Kanat kaydı', L45, x + k, 0, z, w - 2 * k, k, k, [0, 0, z > 5 ? 80 : -80])); });
    K.S('Lameller', `Her kanada ${n} lameli 45° eğik, ${cm(st)} adımla diz. Dikmenin dışından birer vida at. Hepsini aynı açıda tutmak için eğik takoz kullan.`, [[V.a440, n * 4]]);
    [3, w + 6].forEach(x => { for (let i = 0; i < n; i++) K.parts.push(slab('Lamel', C45, x + k, w - 2 * k, 22.5, k + 27 + st * i, 45, 20, 45, 2, { ex: [0, -120, 0] })); });
    K.S('Boya ve montaj', 'Montajdan önce boya; lamel araları sonradan boyanmaz. Kanatları pencere kasasına menteşele, ortaya küçük sürgü tak.', [['Yaprak menteşe 60 mm', 4], [V.s416, 24], ['Küçük sürgü', 1]]);
    K.w.push('Pencereyi iki yerden ölçün; kasa gönyesizse dar olan ölçüyü girin.');
    return K.end();
  },
},
{
  id: 'makine-altligi', name: 'Çamaşır Makinesi Yükseltici', cat: 'Banyo & Çamaşır', level: 3, time: '5 saat', src: 'ozel',
  desc: 'Makineyi bel hizasına yaklaştıran kalın kadronlu altlık. Altındaki açık göze çamaşır sepeti girer.',
  tools: TAH, extras: [TK, 'Suya dayanıklı vernik', 'Titreşim önleyici makine pedi'],
  params: [pq('W', 'Genişlik', 620, 720, 10, 660), pq('D', 'Derinlik', 600, 700, 10, 640), pq('H', 'Yükseklik', 250, 420, 10, 340)],
  build(p) {
    const { W, D, H } = p, K = kit(), k = 70, zt = H - 36, za = zt - 95;
    K.S('Ayaklar ve üst kuşak', 'Dört kalın ayağı, dik duran kalaslarla çepeçevre bağla. Tutkal ve cıvata kullan; titreşim vidayı gevşetir.', [['Bijon cıvata M8×120 + somun', 16]]);
    CORN(W, D, k, 0).forEach(([x, y]) => K.P('Ayak', L70, x, y, 0, k, k, zt));
    [0, D - 45].forEach(y => K.P('Uzun kuşak', K95, k, y, za, W - 2 * k, 45, 95, [0, y ? 130 : -130, 0]));
    [0, W - 45].forEach(x => K.P('Kısa kuşak', K95, x, k, za, 45, D - 2 * k, 95, [x ? 130 : -130, 0, 0]));
    K.P('Orta kiriş', K95, W / 2 - 22.5, 45, za, 45, D - 90, 95, [0, 0, 90]);
    K.S('Yan ve arka perde', 'Yanlara ve arkaya kontrplak perdeyi ayakların iç yüzüne tutkalla vidala. Sallanmayı bu üç perde önler; atlama.', [[V.a440, 36]]);
    [k, W - k - 18].forEach(x => K.P('Yan perde', KON, x, 45, 20, 18, D - 90, za - 20, [x > k ? 160 : -160, 0, 0]));
    K.P('Arka perde', KON, k + 18, D - k - 18, 20, W - 2 * k - 36, 18, za - 20, [0, 160, 0]);
    K.S('Çift kat tabla ve kenar', 'İki kat kontrplağı tutkalla. Makine kayıp düşmesin diye dört kenara çıta bağla.', [[V.a450, 24], [V.a570, 10]]);
    [0, 18].forEach(z => K.P('Tabla katı', KON, 0, 0, zt + z, W, D, 18, [0, 0, 140 + z * 4]));
    [0, D - 20].forEach(y => K.P('Uzun kenar çıtası', C45, 0, y, H, W, 20, 45, [0, 0, 240])); [0, W - 20].forEach(x => K.P('Kısa kenar çıtası', C45, x, 20, H, 20, D - 40, 45, [0, 0, 240]));
    K.S('Yerleştir', 'Altlığı düz zeminde terazile, arkadan duvara bağla. Makineyi iki kişi kaldırın, pedlerin üstüne oturtun. İlk sıkmada yanında durup hareketini izle.', [[V.lk, 2], [V.dubel, 2], ['Titreşim önleyici ped', 4]]);
    K.w.push('Dolu makine 90–100 kg gelir ve sıkmada sarsar. Yük testi yapılmamıştır; sallanma görürseniz kullanmayın. Üstüne kurutma makinesi bindirmeyin.');
    return K.end();
  },
},
{
  id: 'tekerlekli-kitaplik', name: 'Tekerlekli A Kitaplık', cat: 'Salon', level: 2, time: '4 saat', src: 'populer',
  desc: 'Yanları A biçimli, iki yönden kullanılan alçak kitap arabası. Koltuk yanına çekilir.',
  tools: [...TAH, 'Açı ölçer'], extras: [TK, 'Ahşap yağı'],
  params: [pq('L', 'Uzunluk', 600, 1000, 10, 800), pq('H', 'Yükseklik', 600, 900, 10, 750)],
  build(p) {
    const { L, H } = p, K = kit(), D = 420, zc = 60, yT = 150, k = 45, at = z => k / 2 + yT * (z - zc - k) / (H - zc - 2 * k);
    K.S('A yanlar', 'Eğik dikmeleri alt kuşak ve üst başlıkla birleştir. İki yanı üst üste koyup aynı açıda olduğunu gör.', [[V.a570, 16]]);
    [0, L - k].forEach(x => {
      K.SX('Eğik dikme', L45, x, k, k / 2, zc + k, at(H - k), H - k, k); K.SX('Eğik dikme', L45, x, k, D - k / 2, zc + k, D - at(H - k), H - k, k);
      K.P('Alt kuşak', L45, x, 0, zc, k, D, k); K.P('Üst başlık', L45, x, at(H - k) - 40, H - k, k, D - 2 * at(H - k) + 80, k);
    });
    K.S('Raflar', 'Alt rafı kuşaklara, orta rafı dikmelere bağladığın çıtalara oturt. Rafın iki uzun kenarına durdurucu çıta koy.', [[V.a440, 28]]);
    const zm = Math.round(H * 0.52), dm = D - 2 * at(zm) + 40;
    K.P('Alt raf', KON, 0, 0, zc + k, L, D, 18, [0, -260, 0], { note: 'Köşeler dikme için kertilir' });
    [k, L - k - 20].forEach(x => K.P('Raf çıtası', C45, x, D / 2 - dm / 2, zm - 45, 20, dm, 45)); K.P('Orta raf', KON, k, D / 2 - dm / 2, zm, L - 2 * k, dm, 18, [0, -260, 0]);
    K.S('Boy kayıtları ve tekerlek', 'Üstte ve ortada boy kayıtları iki yanı bağlar. Frenli tekerlekleri alt kuşağa vidala.', [[V.a570, 8], ['Frenli döner tekerlek 50 mm', 4], [V.s416, 16]]);
    K.P('Boy kaydı', L45, k, D / 2 - k / 2, H - k, L - 2 * k, k, k, [0, 0, 100]); K.P('Orta dayama', C45, k, D / 2 - 10, zm + 18, L - 2 * k, 20, 45, [0, 0, 120]);
    return K.end();
  },
},
{
  id: 'miknatisli-bicaklik', name: 'Mıknatıslı Bıçak Askısı', cat: 'Mutfak', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Mıknatısı ahşabın içinde gizli duvar bıçaklığı. Bıçak ağzı metale değmez.',
  tools: [...BASE_TOOLS, '20 mm Forstner uç', 'İşkence'], extras: [TK, 'İki bileşenli epoksi', 'Gıdaya uygun yağ'],
  params: [pq('L', 'Uzunluk', 250, 600, 10, 400)],
  build(p) {
    const { L } = p, K = kit(), n = Math.floor((L - 40) / 30);
    K.S('Mıknatıs yuvaları', `Ön parçanın arkasına 3 cm arayla iki sıra, 20 mm çapında yuva aç; önde 2–3 mm ahşap kalsın. ${n * 2} mıknatısı aynı kutup öne gelecek şekilde epoksiyle.`, [['Neodyum mıknatıs Ø20×5 mm', n * 2]], { yaw: 145, tip: 'Derinlik için matkap ucuna bant sar; delip geçersen parça çöp olur.' });
    K.P('Ön parça', KAY, 0, 0, 0, L, 20, 100, null, { note: 'Arkada Ø20 mm yuvalar' });
    K.S('Arka parça', 'Arka parçayı tutkalla kapat, 24 saat işkencede beklet.', [], { yaw: 145 });
    K.P('Arka parça', KAY, 0, 20, 0, L, 20, 100, [0, 80, 0]);
    K.S('As ve dene', 'Yağla, iki uçtan duvara dübelle. En ağır bıçağı asıp hafifçe sarsarak dene. Çocukların uzanamayacağı yükseklikte olsun.', [[V.dubel, 2]]);
    K.w.push('Mıknatıslar parmak sıkıştırır; yutulursa çok tehlikelidir. Kalp pili olanlar uzak dursun.');
    return K.end();
  },
},
{
  id: 'bardak-altligi', name: 'Kutulu Bardak Altlığı', cat: 'Mutfak', level: 1, time: '1 saat', src: 'populer',
  desc: 'Altı kare altlık ve onları tutan küçük kutu. Artan parçaları değerlendirmek için birebir.',
  tools: [...BASE_TOOLS, 'Gönye testere'], extras: [TK, 'Suya dayanıklı vernik'],
  params: [pq('S', 'Altlık kenarı', 90, 110, 5, 100), pq('n', 'Altlık', 4, 8, 1, 6, 'adet')],
  build(p) {
    const { S, n } = p, K = kit(), W = S + 6 + 40, h = Math.max(50, n * 20 - 20);
    K.S('Kutu', 'İki yanı tabanın üstüne bağla. Önü ve arkası açık; altlık parmakla kolay alınır.', [[V.a440, 4]]);
    K.P('Taban', KAY, 0, 0, 0, W, S + 6, 20); [0, W - 20].forEach(x => K.P('Yan', KAY, x, 0, 20, 20, S + 6, h, [x ? 70 : -70, 0, 0]));
    K.S('Altlıklar', `${n} kareyi aynı dayamaya vurarak kes, köşeleri yuvarlat. İki kat vernik, altlarına ince keçe.`, []);
    for (let i = 0; i < n; i++) K.P('Altlık', KAY, 23, 3, 20 + i * 20, S, S, 20, [0, 0, 40 + i * 14]);
    return K.end();
  },
},
{
  id: 'taki-standi', name: 'Üç Kollu Takı Standı', cat: 'Yatak Odası', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Komodin üstünde kolye, bileklik ve küpe için T kollu stand. Tabanı tepsi gibi kenarlıdır.',
  tools: [...BASE_TOOLS, 'Gönye testere', '3 mm matkap ucu'], extras: [TK, 'Ahşap yağı'],
  params: [pq('L', 'Taban uzunluğu', 220, 360, 10, 280), pq('H', 'Yükseklik', 250, 420, 10, 340)],
  build(p) {
    const { L, H } = p, K = kit(), D = 140, m = L / 2 - 20;
    K.S('Taban ve dikme', 'Dikmeyi tabana alttan iki vidayla bağla.', [[V.a450, 2]]);
    K.P('Taban', KAY, 0, 0, 0, L, D, 20); K.P('Dikme', KAY, m, D - 50, 20, 40, 20, H - 20, [0, 0, 80]);
    K.S('Kollar', 'Üç kolu dikmenin önüne, aşağı doğru uzayarak bağla. Küpe için kolun altına 3 mm delikler aç.', [[V.a440, 6]]);
    [[0.62, 0.95], [0.78, 0.8], [0.94, 0.62]].forEach(([z, w]) => K.P('Kol ' + cm(L * w), KAY, L / 2 - L * w / 2, D - 70, H * z - 20, L * w, 20, 25, [0, -80, 0]));
    K.S('Kenar çıtaları', 'Ön ve yan kenara alçak çıta yapıştır; yüzük düşmez. Yağla.', []);
    K.P('Ön kenar', KAY, 0, 0, 20, L, 20, 20 + 5, [0, -60, 0]);
    [0, L - 20].forEach(x => K.P('Yan kenar', KAY, x, 20, 20, 20, D - 20, 25, [x ? 60 : -60, 0, 0]));
    return K.end();
  },
},
{
  id: 'kapakli-kutu', name: 'Kapaklı Ahşap Kutu', cat: 'Salon', level: 2, time: '3 saat', src: 'populer',
  desc: 'Kapağı içeri oturan sade masif kutu. Anı kutusu, çay kutusu ya da hediye için.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'Köşe işkencesi'], extras: [TK, 'Ahşap yağı', 'İç astar kumaşı (isteğe bağlı)'],
  params: [pq('L', 'Uzunluk', 200, 450, 10, 300), pq('W', 'Genişlik', 140, 300, 10, 200), pq('H', 'Yükseklik', 90, 200, 5, 130)],
  build(p) {
    const { L, W, H } = p, K = kit(), t = 20, h = H - 2 * t;
    K.S('Kenarlar', 'Uzun kenarların arasına kısaları tutkalla, köşegenleri eşitle. Kuruyunca her köşeye iki kavela çak; hem süs hem sağlamlık olur.', [['Kavela Ø6 × 40 mm', 8]]);
    [0, W - t].forEach(y => K.P('Uzun kenar', KAY, 0, y, t, L, t, h, [0, y ? 70 : -70, 0])); [0, L - t].forEach(x => K.P('Kısa kenar', KAY, x, t, t, t, W - 2 * t, h, [x ? 70 : -70, 0, 0]));
    K.S('Taban', 'Tabanı alttan tutkal ve vidayla bağla.', [[V.a440, 8]]);
    K.P('Taban', KAY, 0, 0, 0, L, W, t, [0, 0, -60]);
    K.S('Kapak', 'Kapağın altına iç ölçüden 2 mm küçük ikinci parçayı yapıştır; kapak yerine oturur. Yağla.', []);
    K.P('Kapak', KAY, 0, 0, H - t, L, W, t, [0, 0, 90]);
    K.P('Kapak iç parçası', ARK, t + 1, t + 1, H - t - 3, L - 2 * t - 2, W - 2 * t - 2, 3, [0, 0, 60]);
    return K.end();
  },
},
{
  id: 'mumluk-seti', ayri: 'Blok', name: 'Üçlü Ahşap Mumluk', cat: 'Salon', level: 1, time: '1 saat', src: 'populer',
  desc: 'Üç farklı boyda kadron bloktan tealight mumluk. Mum metal kabıyla yuvaya oturur.',
  tools: [...BASE_TOOLS, 'Gönye testere', '40 mm Forstner uç'], extras: ['Su bazlı vernik'],
  params: [pq('a', 'En kısa blok', 80, 120, 5, 90), pq('f', 'Boy farkı', 40, 90, 5, 60)],
  build(p) {
    const { a, f } = p, K = kit();
    K.S('Bloklar', 'Üç bloğu kes, tepelerine 40 mm çapında, 2 cm derin yuva aç. Tealight kabının çapını önce ölç.', []);
    [0, 1, 2].forEach(i => K.P('Blok ' + (i + 1), L70, i * 90, i === 1 ? 30 : 0, 0, 70, 70, a + i * f, null, { note: 'Tepede Ø40 mm, 2 cm derin yuva' }));
    K.S('Son işlem', 'Kenarları kır, vernikle ve en az bir hafta kurut. Yalnızca metal ya da cam kaplı mum kullan; çıplak mum koyma.', [['Metal kaplı tealight', 3]]);
    K.w.push('Yanan mumu başında kimse yokken bırakmayın; perdeden ve çocuktan uzak tutun. Pilli mum daha güvenlidir.');
    return K.end();
  },
},
{
  id: 'kolon-ayakli-masa', name: 'Kolon Ayaklı Yuvarlak Masa', cat: 'Mutfak', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Tek kolon üstünde duran yuvarlak yemek masası. Köşesinde ayak olmadığı için sandalye her yerine girer.',
  tools: [...TAH, 'Dekupaj testere ya da freze', 'Uzun işkence'], extras: [TK, 'Poliüretan vernik'],
  params: [pq('S', 'Çap', 800, 1200, 10, 1000), pq('H', 'Yükseklik', 720, 780, 10, 750)],
  build(p) {
    const { S, H } = p, K = kit(), c = S / 2, F = Math.round(S * 0.72 / 10) * 10, k = 70, zk = 95, zt = H - 36 - 95, a = c - F / 2, u = F / 2 - 22.5;
    K.S('Kolon', 'Dört kadronu dört yüzünden tutkallayıp tek kolon yap, sıkarken 5×70 vidayla destekle.', [[V.a570, 16]]);
    [c - k, c].forEach(x => [c - k, c].forEach(y => K.P('Kolon kadronu', L70, x, y, zk, k, k, zt - zk)));
    K.S('Artı ayak ve başlık', 'Altta ve üstte bir uzun, iki kısa kalastan artı yap. Kolonu alttan ve üstten uzun cıvata ya da 8×160 ahşap vidasıyla bağla.', [['Ahşap vidası 8×160', 10], [V.a570, 8]]);
    [[0, 0], [zt, 1]].forEach(([z, i]) => { const e = [0, 0, i ? 120 : -120]; K.P('Uzun kol', K95, a, c - 22.5, z, F, 45, 95, e); K.P('Kısa kol', K95, c - 22.5, a, z, 45, u, 95, e); K.P('Kısa kol', K95, c - 22.5, c + 22.5, z, 45, u, 95, e); });
    K.S('Tabla', 'İki kontrplağı damarları çapraz yapıştır, kuruyunca daireyi kes. Tablayı kollara köşebentle bağla; kenarı bantla ya da yuvarlat.', [[V.s416, 24], [V.lk, 8], [V.ayak, 4]]);
    [0, 18].forEach(z => K.P('Tabla katı', KON, 0, 0, H - 36 + z, S, S, 18, [0, 0, 180 + z * 4], { note: 'Daire kesilir' }));
    K.w.push('Kenarına oturmayın; tek kolonlu masa yandan yüklenince devrilir.');
    return K.end();
  },
},
{
  id: 'cerceve-bank', name: 'Çerçeve Ayaklı Bank', cat: 'Yatak Odası', level: 1, time: '3 saat', src: 'populer',
  desc: 'Kapalı dikdörtgen ayaklı, latalı oturaklı bank. Yatak ucunda, antrede ya da masada kullanılır.',
  tools: TAH, extras: [TK, 'Ahşap yağı ya da vernik'],
  params: [pq('L', 'Uzunluk', 800, 1600, 10, 1200), pq('D', 'Derinlik', 330, 450, 10, 380), pq('H', 'Yükseklik', 420, 480, 10, 450)],
  build(p) {
    const { L, D, H } = p, K = kit(), k = 45, zt = H - 20, f = spread(D, 95, 6), x1 = 120;
    K.S('Ayak çerçeveleri', 'Dört kadrondan iki kapalı çerçeve yap.', [[V.a570, 16]]);
    [x1, L - x1 - k].forEach(x => { [0, D - k].forEach(y => K.P('Dikme', L45, x, y, k, k, k, zt - 2 * k)); [0, zt - k].forEach(z => K.P('Yatay', L45, x, 0, z, k, D, k, [0, 0, z ? 80 : -80])); });
    K.S('Boy kirişleri', 'İki çerçeveyi üstten kalas kirişle birleştir; bank yana sallanmaz, oturak esnemez.', [[V.a570, 8]]);
    [60, D - 105].forEach(y => K.P('Boy kirişi', K95, x1 + k, y, zt - 95, L - 2 * x1 - 2 * k, 45, 95, [0, y > 70 ? 120 : -120, 0]));
    K.S('Oturak', `${f.n} tahtayı ${cm(f.g)} aralıkla çerçevelere ve kirişlere vidala.`, [[V.a440, f.n * 8], [V.ayak, 4]]);
    f.at.forEach(a => K.P('Oturak tahtası', A95, 0, a, zt, L, 95, 20, [0, 0, 130]));
    return K.end();
  },
},
{
  id: 'hasir-dolap', name: 'Hasır Kapaklı Dolap', cat: 'Salon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Çerçeve kapaklarına hasır gerilen ayaklı dolap. Kapaklar hafif olur, içerisi hava alır.',
  tools: [...TLV, ...D_TOOLS, 'Zımba tabancası'], extras: [TK, 'Rattan hasır', 'Hasır çıtası'],
  params: [pq('W', 'Genişlik', 700, 1100, 10, 900), pq('H', 'Yükseklik', 700, 1600, 10, 1200), pq('D', 'Derinlik', 350, 450, 10, 400), pq('n', 'Raf', 1, 4, 1, 3, 'adet')],
  build(p) {
    const { W, H, D, n } = p, K = kit(), B = 100, g = (H - B - 2 * T - n * T) / (n + 1);
    const s1 = K.S('Gövde', `Alt tablayı ${cm(B)} yükseğe, üst tablayı tepeye bağla, bazayı koy.`, [[V.s450, 16]]);
    const iw = carcass(K.parts, { W, H, D, B, s: s1 });
    K.S('Raflar ve arkalık', `Rafları ${cm(g)} aralıkla yerleştir, arkalığı çivile.`, [[V.pim, n * 4], [V.civi, nails(2 * (W + H))]]);
    for (let i = 0; i < n; i++) K.P('Raf', MDF, T, 0, B + T + g * (i + 1) + T * i, iw, D - 10, T, [0, -240, 0], { band: iw });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 200, 0]);
    K.S('Kapak çerçeveleri', 'Dikme ve kayıtları gizli vidayla birleştir, köşegenleri eşitle.', [['Gizli vida 32 mm', 16]]);
    const d = frameDoors(K, W, B + 2, H - B - 4, 2);
    K.S('Hasır ve menteşe', `Hasırı ılık suda 30 dakika beklet, arkadan ger ve zımbala. Kuruyunca gerilir. Açıklık ${cm(d.iw)} × ${cm(d.ih)}; hasırı her yönden 3 cm büyük kes. Zımbayı ince çıtayla kapat.`, [['Kapak menteşesi 35 mm (yaylı)', H > 1100 ? 6 : 4], [V.s416, 24], [V.kulp, 2], [V.devr, 2]]);
    return K.end();
  },
},
{
  id: 'vitrin', name: 'Cam Kapaklı Vitrin', cat: 'Salon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Çerçeveli cam kapaklı, raflı vitrin. Porselen, kitap ya da koleksiyon için; tozu dışarıda tutar.',
  tools: [...TLV, ...D_TOOLS], extras: [TK, 'Temperli cam (camcıda kesilir)', 'Cam tutucu silikon'],
  params: [pq('W', 'Genişlik', 600, 1000, 10, 800), pq('H', 'Yükseklik', 1200, 2100, 10, 1800), pq('D', 'Derinlik', 300, 420, 10, 360), pq('n', 'Raf', 2, 6, 1, 4, 'adet')],
  build(p) {
    const { W, H, D, n } = p, K = kit(), B = 80, g = (H - B - 2 * T - n * T) / (n + 1);
    const s1 = K.S('Gövde', `Alt tablayı ${cm(B)} yükseğe, üst tablayı tepeye bağla, bazayı koy.`, [[V.s450, 16]]);
    const iw = carcass(K.parts, { W, H, D, B, s: s1 });
    K.S('Raflar ve arkalık', `Rafları ${cm(g)} aralıkla yerleştir. Tabak dayanacaksa rafın arkasına 5 mm yarık aç.`, [[V.pim, n * 4], [V.civi, nails(2 * (W + H))]]);
    for (let i = 0; i < n; i++) K.P('Raf', MDF, T, 0, B + T + g * (i + 1) + T * i, iw, D - 10, T, [0, -240, 0], { band: iw });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 200, 0]);
    K.S('Kapak çerçeveleri', 'Dikme ve kayıtları gizli vidayla birleştir. Köşegen eşit değilse cam oturmaz.', [['Gizli vida 32 mm', 16]]);
    const d = frameDoors(K, W, B + 2, H - B - 4, 2), h = H > 1600 ? 4 : 3;
    K.S('Cam ve menteşe', `Camı çerçevenin arkasına ${cm(d.iw + 20)} × ${cm(d.ih + 20)} ölçüde, cam tutucularla bağla. Kapak başına ${h} menteşe tak. Dolabı duvara bağla.`, [['Cam tutucu + vidası', 16], ['Kapak menteşesi 35 mm (yaylı)', h * 2], [V.s416, h * 8], [V.kulp, 2], [V.devr, 2]]);
    K.w.push('Kapakta mutlaka temperli cam kullanın; düz cam kırılınca keser.');
    return K.end();
  },
},
{
  id: 'bar-dolabi', name: 'Kapağı Masa Olan Bar Dolabı', cat: 'Salon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Üst kapağı öne inip servis tablası olan dolap. Altta kapaklı şişe gözü var; ev ofisi olarak da kullanılır.',
  tools: [...TLV, ...D_TOOLS], extras: [TK, 'Suya dayanıklı vernik (servis yüzeyi)'],
  params: [pq('W', 'Genişlik', 600, 1000, 10, 800), pq('H', 'Yükseklik', 1200, 1600, 10, 1400), pq('D', 'Derinlik', 330, 450, 10, 380)],
  build(p) {
    const { W, H, D } = p, K = kit(), B = 80, zm = 780, hu = H - zm;
    const s1 = K.S('Gövde', `Alt tabla, üst tabla ve bazayı yanların arasına bağla.`, [[V.s450, 16]]);
    const iw = carcass(K.parts, { W, H, D, B, s: s1 });
    K.S('Servis rafı ve gözler', `Sabit servis rafını yerden ${cm(zm)} yüksekliğe vidala. Üste bir kadeh rafı, alta bir ara raf koy.`, [[V.s450, 18]]);
    K.P('Servis rafı', MDF, T, 0, zm - T, iw, D, T, [0, -240, 0], { band: iw });
    K.P('Kadeh rafı', MDF, T, 30, zm + (hu - T) * 0.55, iw, D - 30, T, [0, -240, 0], { band: iw });
    K.P('Alt raf', MDF, T, 0, (B + zm) / 2, iw, D - 10, T, [0, -240, 0], { band: iw });
    K.S('Arkalık', 'Arkalığı çivile, dolabı duvara bağla. Kapak öne indiğinde ağırlık öne kayar.', [[V.civi, nails(2 * (W + H) + W)], [V.devr, 2]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 200, 0]);
    const s4 = K.S('Kapaklar', '', []);
    const d = addDoors(K.parts, { x0: 0, w: W, z0: B + 2, h: zm - T - B - 4, n: 2, step: s4 });
    K.P('İnen kapak', MDF, 3, -T, zm - T + 1, W - 6, T, hu + T - 4, [0, -260, 0], { band: 2 * (W + hu) });
    K.steps[s4 - 1].text = 'Alt kapakları tak. İnen kapağı alttan menteşele, iki yana yavaş inen kapak makası bağla; kapak yatayda servis rafıyla aynı hizada durmalı.';
    K.steps[s4 - 1].hw = [...d.hw, ['İnen kapak menteşesi', 3], ['Yavaş inen kapak makası (çift)', 1], ['Mıknatıslı kilit', 1]];
    K.w.push('İnen kapağa yaslanmayın; açık kapak yalnızca bardak ve şişe taşır.');
    return K.end();
  },
},
{
  id: 'kapi-arkasi-raf', name: 'Kapı Arkası Sığ Raf', cat: 'Raf & Depolama', level: 1, time: '3 saat', src: 'populer',
  desc: 'Kapının arkasındaki boş duvara sığan ince raf. Temizlik malzemesi, baharat ya da kozmetik için.',
  tools: [...TLV, 'Su terazisi'], extras: [TK],
  params: [pq('W', 'Genişlik', 300, 700, 10, 500), pq('H', 'Yükseklik', 900, 1900, 10, 1600), pq('D', 'Derinlik', 80, 160, 5, 110), pq('n', 'Göz', 4, 9, 1, 7, 'adet')],
  build(p) {
    const { W, H, D, n } = p, K = kit(), iw = W - 2 * T, g = (H - T) / n;
    K.S('Gövde', `Rafları yanların arasına ${cm(g)} adımla vidala.`, [[V.s450, (n + 1) * 4]]);
    [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, 0, T, D, H, [x ? 140 : -140, 0, 0], { band: 2 * H }));
    for (let i = 0; i <= n; i++) K.P('Raf', MDF, T, 0, i * g, iw, D, T, null, { band: iw });
    K.S('Ön çıtalar', 'Kapı çarpınca eşya düşmesin diye her göze bir çıta bağla.', [[V.a440, n * 2]]);
    for (let i = 0; i < n; i++) K.P('Ön çıta', C45, 0, -20, i * g + T + 25, W, 20, 45, [0, -110, 0]);
    K.S('Arkalık ve asma', `Arkalığı çivile, üstten ve ortadan duvara dübelle. Toplam derinlik ${cm(D + 23)}: kapı kolunun açıldığı boşluğu önceden ölç, kapıya stoper tak.`, [[V.civi, nails(2 * (W + H))], [V.dubel, 6], ['Kapı stoperi', 1]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 160, 0]);
    return K.end();
  },
},
{
  id: 'geyik-sandik', name: 'Geyik Biçimli Hediye Sandığı', cat: 'Salon', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Yılbaşında hediye ve şeker konan, dört ayaklı sevimli sandık. Boynuzları kuru daldan takılır.',
  tools: TAH, extras: [TK, 'Siyah ve kırmızı boya', 'Kuru dal', 'Kurdele'],
  params: [pq('L', 'Gövde uzunluğu', 350, 600, 10, 450), pq('D', 'Gövde genişliği', 220, 320, 10, 260), pq('h', 'Bacak yüksekliği', 180, 320, 10, 230)],
  build(p) {
    const { L, D, h } = p, K = kit(), k = 45, zh = h + 200;
    K.S('Bacaklar ve gövde', 'Dört bacağın dışına ikişer sıra tahta sararak kasayı yap.', [[V.a440, 32]]);
    CORN(L, D, k, 20).forEach(([x, y]) => K.P('Bacak', L45, x, y, 0, k, k, zh));
    [0, 1].forEach(r => { [0, D - 20].forEach(y => K.P('Uzun tahta', A95, 0, y, h + r * 105, L, 20, 95, [0, y ? 110 : -110, 0])); [0, L - 20].forEach(x => K.P('Kısa tahta', A95, x, 20, h + r * 105, 20, D - 40, 95, [x ? 110 : -110, 0, 0])); });
    K.S('Taban', 'Tabanı içeriye, bacakların arasındaki çıtalara oturt.', [[V.a440, 8]]);
    [20, D - 40].forEach(y => K.P('Taban çıtası', C45, 20 + k, y, h, L - 40 - 2 * k, 20, 45)); K.P('Taban', KON, 20 + k, 20, h + 45, L - 40 - 2 * k, D - 40, 18, [0, 0, 110]);
    K.S('Boyun ve baş', 'Boynu ön kısa tahtaya içeriden, başı boynun tepesine bağla. Göz ve burnu boya, dalları başa açtığın deliklere tak.', [[V.a570, 6]]);
    K.P('Boyun', L70, 20, D / 2 - 35, h + 63, 70, 70, 330, [0, 0, 120], { note: '' }); K.P('Baş', L70, -70, D / 2 - 35, h + 393, 180, 70, 70, [0, 0, 180]);
    return K.end();
  },
},
);
