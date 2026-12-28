/* Kendin Yap — 12. katalog: atölye düzeni, oturma ve bahçe ekleri (iç hesap mm) */
'use strict';

const TEK = 'Frenli döner tekerlek 75 mm', MEN = 'Yaprak menteşe 60 mm', PIY = 'Piyano menteşe';
/** Yan yana n çekmecelik sıra: x0..x0+w içinde, dikme/bölme genişliği T */
function drawerRow(K, x0, w, z, fh, D, n, s1, s2) {
  const iw = (w - (n - 1) * T) / n; let r;
  for (let i = 0; i < n; i++) r = addDrawer(K.parts, { x0: x0 + i * (iw + T), iw, zf: z + 3, fh: fh - 6, D, sBox: s1, sFront: s2 });
  return r;
}
/** Küçük sandalye: m=1 ise sırtı öne bakar */
function miniChair(K, ox, oy, W, D, sh, bh, m) {
  const P = (n, mt, x, y, z, a, b, c, e, o) => K.P(n, mt, ox + x, oy + (m ? D - y - b : y), z, a, b, c, e, o), k = 45, z = sh - 18;
  [0, W - k].forEach(x => { P('Sandalye ön ayağı', L45, x, 0, 0, k, k, z); P('Sandalye arka ayağı', L45, x, D - k, 0, k, k, bh); P('Sandalye yan kaydı', C45, x + 12, k, z - 45, 20, D - 2 * k, 45); });
  [12, D - 32].forEach(y => P('Sandalye ön-arka kaydı', C45, k, y, z - 45, W - 2 * k, 20, 45));
  P('Oturak', KON, 0, 0, z, W, D - k, 18, [0, 0, 80], { note: 'Köşeleri yuvarlat' });
  [bh - 95, bh - 215].forEach(q => { if (q > sh + 20) P('Sırt tahtası', A95, k, D - 32, q, W - 2 * k, 20, 95, [0, 0, 60]); });
}
/** Kolçaklı bank iskeleti: L boy, D derinlik, zs oturak, za kolçak, H sırt */
function armBench(K, L, D, zs, H, bol) {
  const k = 70, za = zs + 210, a = 8, t = Math.tan(a * Math.PI / 180), c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), yk = z => D - 52 + (z - zs) * t;
  K.S('Yan çerçeveler', `Ön ve arka ayağı altta kuşak, üstte kolçakla birleştir. Aynısından iki tane yap.`, [[V.a570, 16]]);
  [0, L - k].forEach(x => {
    K.P('Ön ayak', L70, x, 0, 0, k, k, za); K.P('Arka ayak', L70, x, D - k, 0, k, k, H);
    K.P('Yan kuşak', K95, x + 12, k, zs - 115, 45, D - 2 * k, 95); K.P('Alt yan kuşak', L45, x + 12, k, 110, 45, D - 2 * k, 45);
    K.P('Kolçak', A95, x ? L - k - 10 : -15, -30, za, 95, D - k + 30, 20, [0, 0, 100], { note: 'Köşeleri yuvarlat' });
  });
  K.S('Uzun kirişler', 'Ön ve arka oturak kirişini yan çerçevelerin arasına cıvatala.', [['Bijon cıvata M8×120 + somun', 8]]);
  [12, D - 57].forEach(y => K.P('Uzun kiriş', K95, k, y, zs - 115, L - 2 * k, 45, 95, [0, y > 50 ? 130 : -130, 0]));
  if (L > 1300) K.P('Orta kayıt', K95, L / 2 - 22.5, 57, zs - 115, 45, D - 114, 95);
  const n = Math.floor((D - 95) / 103), st = K.S('Oturak', `${n} tahtayı 8 mm aralıkla kirişlere vidala.`, [[V.a440, n * (L > 1300 ? 6 : 4)]]);
  for (let i = 0; i < n; i++) { const e = i * 103 < k - 5; K.P('Oturak tahtası', A95, e ? k : 0, i * 103, zs - 20, e ? L - 2 * k : L, 95, 20, [0, 0, 120]); }
  const zu = H - 40, f = spread(L - 2 * k - 10, 45, 40), zb = zs + 60, sr = K.S('Sırtlık', `Alt ve üst kaydı arka ayakların arasına ${a}° geriye yatık bağla. ${bol ? 'Çıtaları iki yana diz, orta kısmı sehpaya bırak.' : `${f.n} çıtayı eşit aralıkla önüne vidala.`}`, [[V.a570, 8], [V.a440, f.n * 4]]);
  [zb, zu].forEach(z => K.parts.push(slab('Sırt kaydı', C45, k, L - 2 * k, yk(z), z, 45, 20, 90 - a, sr, { ex: [0, 120, 0] })));
  const zm = (zb + zu) / 2, len = (zu - zb) / c + 60;
  f.at.forEach(q => { const x = k + 5 + q; if (bol && x + 45 > L / 2 - bol / 2 && x < L / 2 + bol / 2) return; K.parts.push(slab('Sırt çıtası', C45, x, 45, yk(zm) - 20 * c, zm + 20 * s, len, 20, 90 - a, sr, { ex: [0, -110, 40] })); });
  return { k, za, f, n };
}

PROJECTS.push(
/* ============================================================ ATÖLYE */
{
  id: 'kademeli-alet-standi', name: 'Kademeli Eğik Alet Standı', cat: 'Atölye', level: 2, time: '1 gün', src: 'populer',
  desc: 'Öne eğik tepsilerde anahtar, lokma, pense ve batarya; hepsi tek bakışta görünür.',
  tools: [...TLV, 'Açı ölçer'], extras: [TK, 'Vernik'],
  params: [pq('W', 'Genişlik', 600, 1100, 10, 900), pq('H', 'Yükseklik', 1000, 1500, 10, 1350), pq('n', 'Tepsi', 3, 5, 1, 4, 'adet')],
  build(p) {
    const { W, H, n } = p, K = kit(), D = 460, t = 18, yf = z => 30 + (D - 200) * z / H, a = 18 * Math.PI / 180, g = (H - 330) / (n - 1);
    K.S('Yanlar ve kızak', 'Yanların ön kenarını eğik kes. Altlarına kalas kızak bağla; stand devrilmez.', [[V.a450, 8], [V.a570, 8]]);
    [0, W - t].forEach(x => { K.parts.push(polyPart('Yan', KON, 'x', x, t, [[yf(0), 45], [D, 45], [D, H], [yf(H), H]], 1, { ex: [x ? 160 : -160, 0, 0], note: 'Ön kenar eğik kesilir' })); K.P('Kızak', L45, x ? W - t - 14 : -13, -60, 0, 45, D + 120, 45, [0, 0, -80]); });
    K.S('Arka panel', 'Arka paneli çivile ya da vidala; stand bununla gönyede kalır.', [[V.a440, 24]], { yaw: 145 }); K.P('Arka panel', KON, 0, D, 45, W, t, H - 45, [0, 200, 0]);
    const s = K.S('Eğik tepsiler', `${n} tepsiyi ${cm(g)} aralıkla, arkası yukarıda 18° eğimle yanların arasına vidala. Ön kenarlarına dudak çıtası koy.`, [[V.a450, n * 6], [V.a440, n * 5]], { tip: 'Eğimi bir kez şablona çiz, iki yana aynı şablonla aktar.' });
    for (let i = 0; i < n; i++) { const z = 120 + i * g, y = yf(z) + 32, len = (D - 8 - y) / Math.cos(a), cy = y + len / 2 * Math.cos(a), cz = z + len / 2 * Math.sin(a), u = [Math.cos(a), Math.sin(a)];
      K.parts.push(slab('Tepsi', KON, t, W - 2 * t, cy, cz, len, t, 18, s, { ex: [0, -220, 0] }));
      K.parts.push(slab('Tepsi dudağı', C45, t, W - 2 * t, y - u[0] * 10 - u[1] * 13.5, z - u[1] * 10 + u[0] * 13.5, 45, 20, 108, s, { ex: [0, -260, 0] })); }
    K.S('Bölmeler', 'Artan parçalardan bölme kes; ölçüyü kendi anahtar ve lokmalarına göre ver. Lokma için tepsiye çubuk ya da delik aç.', [[V.a440, n * 4], [V.devr, 1]]);
    return K.end();
  },
},
{
  id: 'testere-askisi', name: 'Daire Testere Duvar Yuvası', cat: 'Atölye', level: 2, time: '3 saat', src: 'populer',
  desc: 'Daire testere eğik yuvada, kablosu ve yedek bıçakları alttaki gözde durur.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 300, 450, 10, 360), pq('H', 'Yükseklik', 620, 850, 10, 700), pq('d', 'Yuva derinliği', 200, 300, 10, 250)],
  build(p) {
    const { W, H, d } = p, K = kit(), t = 18, z1 = H - 400, iw = W - 2 * t - 20;
    K.S('Sırt', 'Sırt levhasını kes, dört köşesine dübel deliği aç.', []); K.P('Sırt', KON, 0, d, 0, W, t, H);
    K.S('Testere yuvası', 'Yanları eğik kes, tabanı aralarına bağla. Taban ortasına bıçağın gireceği 1,5 cm geniş yarık aç.', [[V.a450, 14]]);
    [10, W - 10 - t].forEach(x => K.parts.push(polyPart('Yuva yanı', KON, 'x', x, t, [[0, z1], [d, z1], [d, z1 + 320], [d - 50, z1 + 320], [0, z1 + 90]], 2, { ex: [x > 20 ? 110 : -110, 0, 0], note: 'Ön kenar eğik' })));
    K.P('Yuva tabanı', KON, 10 + t, 0, z1, iw, d, t, [0, -160, 0], { note: 'Bıçak yarığı açılır' }); K.P('Ön dudak', KON, 10 + t, 0, z1 + t, iw, t, 60, [0, -200, 0]);
    K.S('Kablo gözü', 'Alt gözü kur. Kabloyu sardığın iki çubuğu ön tahtaya geçir.', [[V.a450, 12]]);
    const zb = 40, hb = 150, db = 150; [10, W - 10 - t].forEach(x => K.P('Göz yanı', KON, x, d - db, zb, t, db, hb, [x > 20 ? 110 : -110, 0, 0])); K.P('Göz tabanı', KON, 10 + t, d - db, zb, iw, db, t); K.P('Göz önü', KON, 10 + t, d - db, zb + t, iw, t, hb - t, [0, -140, 0]);
    [W * 0.3, W * 0.7].forEach(x => K.P('Kablo çubuğu', 'kavela35', x - 17.5, d - db - 80, zb + 65, 35, 80, 35, [0, -200, 0]));
    K.S('Duvara as', 'Sırtı dikmeye ya da dolu duvara dört dübelle bağla. Testereyi fişi çekili, bıçak koruması kapalı yerleştir.', [[V.dubel, 4]]);
    return K.end();
  },
},
{
  id: 'anahtar-askisi', name: 'Yarıklı Anahtar Askılığı', cat: 'Atölye', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Kombine anahtarlar üst çıtadaki yarıktan geçer, alt rafa basar; boy sırasına dizilir.',
  tools: [...TLV, 'Dekupaj testere'], extras: [TK, 'Yağ ya da vernik'],
  params: [pq('n', 'Anahtar', 8, 20, 1, 14, 'adet'), pq('a', 'Yarık aralığı', 28, 45, 1, 34), pq('H', 'Yükseklik', 380, 560, 10, 480)],
  build(p) {
    const { n, a, H } = p, K = kit(), W = n * a + 60;
    K.S('Sırt', 'Sırtı kes, köşelerini yuvarlat, dört asma deliği aç.', []); K.P('Sırt', KAY, 0, 60, 0, W, 20, H);
    K.S('Yarıklı çıta', `Üst çıtanın ön kenarına ${n} yarık aç (${cm(a)} aralıkla, 3 cm derin). Küçük anahtara dar, büyüğe geniş yarık kes.`, [[V.a440, 4]], { tip: 'Önce yarık dibine delik del, sonra iki yandan testereyle kes; dibi yuvarlak ve temiz olur.' });
    K.P('Yarıklı çıta', KAY, 0, 0, H - 130, W, 60, 20, [0, -140, 0], { note: `${n} yarık, 3 cm derin` });
    K.S('Alt raf', 'Alt rafı ve ön dudağı bağla; anahtarların ucu buraya basar.', [[V.a440, 8]]); K.P('Alt raf', KAY, 0, 0, 70, W, 60, 20, [0, -140, 0]); K.P('Alt dudak', KAY, 0, -20, 70, W, 20, 45, [0, -190, 0]);
    K.S('Bitir ve as', 'Yağla, duvara dört dübelle bağla. Ölçüleri yakma ya da etiketle altına yaz.', [[V.dubel, 4]]);
    return K.end();
  },
},
{
  id: 'uc-standi', name: 'Basamaklı Matkap ve Freze Ucu Standı', cat: 'Atölye', level: 1, time: '3 saat', src: 'populer',
  desc: 'Üç basamakta matkap, freze ve kazıyıcı uçlar; en altta pens ve anahtar gözü.',
  tools: [...TLV, 'Matkap ucu takımı'], extras: [TK],
  params: [pq('W', 'Genişlik', 280, 500, 10, 390), pq('H', 'Yükseklik', 260, 380, 10, 320), pq('D', 'Derinlik', 220, 320, 10, 260)],
  build(p) {
    const { W, H, D } = p, K = kit(), t = 20, n = 3, b = (D - 20) / n, zz = [60, 60 + (H - 90) * 0.45, 60 + (H - 90) * 0.9], iw = W - 2 * t;
    K.S('Yanlar ve taban', 'Yanların ön kenarını eğik kes, tabanı aralarına bağla.', [[V.a440, 8]]);
    [0, W - t].forEach(x => K.parts.push(polyPart('Yan', KAY, 'x', x, t, [[0, 0], [D, 0], [D, H], [D - b, H], [0, 110]], 1, { ex: [x ? 100 : -100, 0, 0], note: 'Ön kenar eğik' })));
    K.P('Taban', KAY, t, 0, 0, iw, D, t); K.P('Arka', KAY, t, D - t, t, iw, t, H - t - 10, [0, 100, 0]);
    K.S('Basamaklar', 'Her basamağa uç çapından 0,5 mm geniş, 15 mm derin delik aç. Delikleri montajdan önce del; sonra matkap sığmaz.', [[V.a440, 18]]);
    zz.forEach((z, i) => { const y = i * b; K.P('Basamak ' + (i + 1), KAY, t, y, z, iw, (i === n - 1 ? D - t : y + b) - y, t, [0, -120, 40], { note: 'Uç delikleri açılır' }); if (i) K.P('Alın ' + i, KAY, t, y, zz[i - 1] + t, iw, t, z - zz[i - 1] - t, [0, -160, 0]); });
    K.S('Bitir', 'Deliklerin ağzını havşala, vernikle, altına ped yapıştır. Ölçüleri önüne yaz.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'sprey-rafi', name: 'Delikli Sprey Boya Rafı', cat: 'Atölye', level: 1, time: '3 saat', src: 'populer',
  desc: 'Kutular delikten geçer, alttaki rafa basar; düşmez ve etiketi görünür.',
  tools: [...TLV, '70 mm panç'], extras: [TK],
  params: [pq('m', 'Sırada kutu', 4, 8, 1, 5, 'adet'), pq('n', 'Sıra', 2, 5, 1, 4, 'kat')],
  build(p) {
    const { m, n } = p, K = kit(), t = 18, D = 100, W = m * 82 + 20 + 2 * t, st = 250, H = n * st + 20, iw = W - 2 * t;
    K.S('Yanlar', 'İki yanı kes, raf yerlerini birlikte işaretle.', []); [0, W - t].forEach(x => K.P('Yan', KON, x, 0, 0, t, D, H, [x ? 110 : -110, 0, 0]));
    K.S('Delikli raflar', `Her delikli rafa ${m} adet 70 mm delik aç. Kutu çapı 65 mm'dir; önce artık parçada dene.`, [[V.a450, n * 8]], { tip: 'Pançı iki yüzden yarıya kadar çalıştır, kontrplak patlamaz.' });
    for (let i = 0; i < n; i++) { K.P('Taban rafı', KON, t, 0, i * st + 20, iw, D, t, [0, -130, 0]); K.P('Delikli raf', KON, t, 0, i * st + 20 + 90, iw, D, t, [0, -190, 0], { note: `${m} adet Ø70 delik` }); }
    K.S('Askı çıtaları', 'Üste ve alta arka çıta bağla, buradan duvara as. Boyayı ısıdan ve güneşten uzak tut.', [[V.a440, 8], [V.dubel, 4]]);
    [H - 65, 145].forEach(z => K.P('Askı çıtası', C45, 0, D, z, W, 20, 45, [0, 120, 0]));
    return K.end();
  },
},
{
  id: 'zimpara-rafi', name: 'Zımpara ve Disk Dolabı', cat: 'Atölye', level: 1, time: '3 saat', src: 'populer',
  desc: 'Zımpara makinesi üstte, diskler kum sırasıyla gözlerde, kablo yanda.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'İç genişlik', 150, 260, 10, 170), pq('n', 'Disk gözü', 4, 8, 1, 6, 'adet'), pq('g', 'Göz yüksekliği', 40, 70, 5, 45)],
  build(p) {
    const { W, n, g } = p, K = kit(), t = 18, D = W, zt = 80 + t + n * (g + t), H = zt + 90;
    K.S('Gövde', 'Yanları ve sırtı birleştir. Sırt üstten ve alttan taşar; vida yeri kalır.', [[V.a450, 12]]);
    [0, W + t].forEach(x => K.P('Yan', KON, x, 0, 40, t, D, H - 40, [x ? 120 : -120, 0, 0])); K.P('Sırt', KON, 0, D, 0, W + 2 * t, t, H + 60, [0, 140, 0]);
    K.S('Gözler', `${n + 1} rafı ${cm(g)} boşlukla diz. Ön kenarlara parmak oyuğu aç; disk kolay alınır.`, [[V.a450, (n + 2) * 4]]);
    K.P('Aksesuar tabanı', KON, t, 0, 40, W, D, t, [0, -120, 0]); for (let i = 0; i <= n; i++) K.P(i === n ? 'Makine rafı' : 'Disk rafı', KON, t, 0, 80 + t + i * (g + t), W, D, t, [0, -180, 0], { note: i === n ? 'Makine tabanına göre yuva açılır' : 'Önde parmak oyuğu' });
    K.S('Kablo sargısı', 'Yana iki çubuk vidala, kabloyu bunlara sar. Duvara as.', [[V.a570, 2], [V.dubel, 4]]);
    [H * 0.35, H * 0.7].forEach(z => K.P('Kablo çubuğu', 'kavela35', -70, D / 2 - 17, z, 70, 35, 35, [-160, 0, 0]));
    return K.end();
  },
},
{
  id: 'kanatli-alet-dolabi', ayri: 'Yan, Alt', name: 'Kanatları Raflı Duvar Alet Dolabı', cat: 'Atölye', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Kapıların içi de raflı. Kapanınca ince bir dolap, açılınca iki katı alet panosu olur.',
  tools: TLV, extras: [TK, 'Mıknatıslı kapak tutucu'],
  params: [pq('W', 'Genişlik', 700, 1100, 10, 900), pq('H', 'Yükseklik', 600, 1000, 10, 760), pq('d', 'Kanat derinliği', 80, 110, 5, 90)],
  build(p) {
    const { W, H, d } = p, K = kit(), t = 18, y0 = d + 3, D = 160, iw = W - 2 * t, dw = (W - 3) / 2;
    K.S('Orta kutu', 'Yanları, alt ve üst tablayı, arka panoyu birleştir.', [[V.a450, 24]]);
    [0, W - t].forEach(x => K.P('Yan', KON, x, y0, 0, t, D, H, [x ? 150 : -150, 0, 0])); [0, H - t].forEach(z => K.P('Alt / üst', KON, t, y0, z, iw, D, t, [0, 0, z ? 100 : -100])); K.P('Arka pano', KON, 0, y0 + D, 0, W, t, H, [0, 170, 0]);
    K.S('İç raflar', 'Alta kutular için derin raf, ortaya delikli tornavida rafı koy.', [[V.a450, 12]]); K.P('Alt raf', KON, t, y0, 160, iw, D, t, [0, -160, 0]); K.P('Tornavida rafı', KON, t, y0 + D - 80, H * 0.6, iw, 80, t, [0, -160, 0], { note: 'Alet çapına göre delikler' });
    K.S('Raflı kanatlar', `İki sığ kutu yap (${cm(dw)} × ${cm(H)} × ${cm(d)}). Her birine üç raf ve ön dudak koy.`, [[V.a450, 40]]);
    [0, dw + 3].forEach((x, q) => { const e = [q ? 120 : -120, -200, 0]; K.P('Kapak yüzü', KON, x, 0, 0, dw, t, H, e); [x, x + dw - t].forEach(a => K.P('Kapak yanı', KON, a, t, 0, t, d - t, H, e)); [0, H - t].forEach(z => K.P('Kapak altı / üstü', KON, x + t, t, z, dw - 2 * t, d - t, t, e)); [0.25, 0.5, 0.75].forEach(r => K.P('Kapak rafı', KON, x + t, t, H * r, dw - 2 * t, d - t, t, e)); });
    K.S('Menteşe ve asma', 'Kanatları boydan piyano menteşeyle bağla; dolu kanat ağırdır, küçük menteşe taşımaz. Dolabı en az dört noktadan dolu duvara bağla.', [[`${PIY} ${cm(H)}`, 2], ['Mıknatıslı kapak tutucu', 2], [V.kulp, 2], ['Duvar dübeli 10×100', 4]]);
    K.w.push('Dolu hâli çok ağır olur; alçıpan duvara yalnız dikmelere denk getirerek asın.');
    return K.end();
  },
},
{
  id: 'kereste-kulesi', name: 'Çekmeceli Kereste ve Artık Parça Kulesi', cat: 'Atölye', level: 3, time: '2 gün', src: 'populer',
  desc: 'Kısa keresteler tam açılan alçak tepsilerde durur; altındakini almak için yığın devrilmez.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 700, 1000, 10, 900), pq('D', 'Derinlik', 500, 650, 10, 600), pq('n', 'Tepsi', 3, 6, 1, 5, 'adet')],
  build(p) {
    const { W, D, n } = p, K = kit(), t = 18, B = 100, g = 250, zu = B + t + n * g, H = zu + 300, iw = W - 2 * t, Ls = D >= 582 ? 550 : D >= 532 ? 500 : 450;
    K.S('Gövde', 'Yanları tabana ve üst tablaya bağla. Baza yükü taşır, geniş tut.', [[V.a450, 40]]);
    [0, W - t].forEach(x => K.P('Yan', KON, x, 0, 0, t, D, H, [x ? 170 : -170, 0, 0])); [[B, 'Taban'], [zu, 'Üst göz tabanı'], [H - t, 'Üst tabla']].forEach(([z, a]) => K.P(a, KON, t, 0, z, iw, D, t)); [20, D - 38].forEach(y => K.P('Baza', KON, t, y, 0, iw, t, B, [0, y > 50 ? 100 : -100, 0]));
    K.S('Arkalık', 'Kontrplak arkalık gövdeyi gönyede tutar.', [[V.a440, 30]], { yaw: 145 }); K.P('Arkalık', KON, 0, D, 0, W, t, H, [0, 200, 0]);
    const s = K.S('Tepsiler', `${n} alçak tepsi yap; dış genişlik ray için ${cm(iw - 26)}. Kontrplak tabanı yanların altına vidala.`, [[V.a450, n * 26]]);
    for (let i = 0; i < n; i++) { const z = B + t + i * g + 14, e = [0, -260, 0]; K.P('Çekmece tabanı', KON, t + 13, 0, z, iw - 26, Ls, t, e); [t + 13, W - t - 13 - 20].forEach(x => K.P('Çekmece yanı', A95, x, 0, z + t, 20, Ls, 95, e)); [0, Ls - 20].forEach(y => K.P('Çekmece ön/arka', A95, t + 33, y, z + t, iw - 66, 20, 95, e)); }
    K.S('Ağır yük rayları', 'En az 45 kg taşıyan ray kullan. Aynı anda tek tepsi aç; gövdeyi üstten duvara bağla.', [[`Ağır yük çekmece rayı ${cm(Ls)} (çift)`, n], [V.s416, n * 16], [V.kulp, n * 2], [V.devr, 2]]);
    K.w.push('Kereste çok ağırdır; duvara bağlamadan yüklemeyin, uzun boyları alta koyun.');
    return K.end();
  },
},
{
  id: 'hirdavat-dolabi', name: 'Çok Çekmeceli Hırdavat Dolabı', cat: 'Atölye', level: 3, time: '3 gün', src: 'populer',
  desc: 'Üstte açık gözler, ortada vida için küçük, altta alet için derin çekmeceler.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 600, 900, 10, 700), pq('D', 'Derinlik', 300, 450, 10, 400), pq('H', 'Yükseklik', 1600, 2000, 10, 1800)],
  build(p) {
    const { W, D, H } = p, K = kit(), B = 80, iw = W - 2 * T, hb = 170, hs = 105, nb = 3, z1 = B + T + nb * hb, z2 = z1 + T + 2 * (hs + T);
    K.S('Gövde', 'Taban, ara tablalar ve üst tablayı yanların arasına bağla, bazayı ekle.', [[V.s450, 36]]);
    [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, 0, T, D, H, [x ? 170 : -170, 0, 0], { band: H })); [B, z1, z1 + T + hs, z2, H - T].forEach(z => K.P('Yatay tabla', MDF, T, 0, z, iw, D, T, null, { band: iw })); K.P('Baza', MDF, T, 20, 0, iw, T, B, [0, -110, 0]);
    K.S('Bölmeler ve arkalık', 'Küçük çekmece bölmelerini ve üst gözün dikmesini koy, arkalığı çivile.', [[V.s450, 28], [V.civi, nails(2 * (W + H))]]);
    const q = (iw - 2 * T) / 3; [0, 1].forEach(r => [1, 2].forEach(i => K.P('Küçük bölme', MDF, T + i * q + (i - 1) * T, 0, z1 + T + r * (hs + T), T, D, hs, [0, -200, 0])));
    const hu = H - T - z2 - T; K.P('Üst dikme', MDF, W / 2 - T / 2, 0, z2 + T, T, D, hu, [0, -200, 0], { band: hu }); [0, 1].forEach(i => [1, 2].forEach(r => K.P('Üst raf', MDF, i ? W / 2 + T / 2 : T, 0, z2 + T + r * hu / 3 - 9, (iw - T) / 2, D, T, [0, -240, 0], { band: iw / 2 }))); K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 180, 0]);
    const s1 = K.S('Çekmece kutuları', '', []), s2 = K.S('Ray ve klapa', '', []); let a, b;
    for (let i = 0; i < nb; i++) a = drawerRow(K, T, iw, B + T + i * hb, hb, D, 1, s1, s2); for (let r = 0; r < 2; r++) b = drawerRow(K, T, iw, z1 + T + r * (hs + T), hs, D, 3, s1, s2);
    K.steps[s1 - 1].text = `${nb} büyük kutu ${cm(a.bw)} × ${cm(a.Ls)} × ${cm(a.bh)}, 6 küçük kutu ${cm(b.bw)} × ${cm(b.Ls)} × ${cm(b.bh)}. Tabanları alttan çak.`; K.steps[s1 - 1].hw = [[V.s450, 72], [V.civi, 120]];
    K.steps[s2 - 1].text = 'Rayları bağla, klapaları 3 mm boşlukla hizala. Dolabı üstten duvara bağla; birkaç çekmece birden açılınca öne devrilir.'; K.steps[s2 - 1].hw = [[`Teleskopik çekmece rayı ${cm(a.Ls)} (çift)`, 9], [V.s416, 144], [V.kulp, 9], [V.devr, 2]];
    return K.end();
  },
},
{
  id: 'iskence-kulesi', name: 'Tekerlekli İşkence Kulesi', cat: 'Atölye', level: 2, time: '5 saat', src: 'populer',
  desc: 'Dar tabanda dört yüzü askılı tekerlekli kule. Alt sandığa yaylı işkenceler girer.',
  tools: TAH, extras: [TK],
  params: [pq('W', 'Genişlik', 450, 700, 10, 560), pq('D', 'Derinlik', 420, 600, 10, 480), pq('H', 'Yükseklik', 1200, 1600, 10, 1450), pq('n', 'Askı sırası', 3, 6, 1, 5, 'adet')],
  build(p) {
    const { W, D, H, n } = p, K = kit(), k = 45, z0 = 118, g = (H - z0 - 300 - 80) / (n - 1);
    K.S('Taban ve dikmeler', 'Tabana dört tekerlek, köşelere dört dikme bağla.', [[TEK, 4], [V.s416, 16], [V.a570, 8]]);
    K.P('Taban', KON, -40, -40, z0 - 18, W + 80, D + 80, 18); CORN(W, D, k, 0).forEach(([x, y]) => K.P('Dikme', L45, x, y, z0, k, k, H - z0));
    K.S('Üst çerçeve', 'Dikmeleri üstte kadronla bağla, üst tablayı kapat, itme kolunu ekle.', [[V.a570, 8], [V.a450, 8]]);
    [0, D - k].forEach(y => K.P('Üst kayıt', L45, k, y, H - k, W - 2 * k, k, k)); [0, W - k].forEach(x => K.P('Üst yan kayıt', L45, x, k, H - k, k, D - 2 * k, k)); K.P('Üst tabla', KON, 0, 0, H, W, D, 18, [0, 0, 120]);
    K.S('Askı çıtaları', `Ön ve arkaya ${n}'er, yanlara ikişer çıta vidala. Çıta aralığını en kısa işkencene göre ayarla.`, [[V.a450, n * 8 + 16]]);
    for (let i = 0; i < n; i++) [-20, D].forEach(y => K.P('Askı çıtası', C45, 0, y, z0 + 300 + i * g, W, 20, 45, [0, y < 0 ? -130 : 130, 0])); [-20, W].forEach(x => [0, n - 1].forEach(i => K.P('Yan askı çıtası', C45, x, 0, z0 + 300 + i * g, 20, D, 45, [x < 0 ? -130 : 130, 0, 0])));
    K.S('Alt sandık', 'Dikmelerin çevresine iki sıra tahta çevir.', [[V.a440, 32]]);
    [0, 1].forEach(r => { [-20, D].forEach(y => K.P('Sandık tahtası', A95, 0, y, z0 + r * 100, W, 20, 95, [0, y < 0 ? -130 : 130, 0])); [-20, W].forEach(x => K.P('Yan sandık tahtası', A95, x, -20, z0 + r * 100, 20, D + 40, 95, [x < 0 ? -130 : 130, 0, 0])); });
    K.w.push('Ağır işkenceleri karşılıklı yüzlere eşit asın; taşırken alttan itin.');
    return K.end();
  },
},
{
  id: 'kompresor-arabasi', name: 'Kompresör ve Çivi Tabancası Arabası', cat: 'Atölye', level: 2, time: '1 gün', src: 'populer',
  desc: 'Altta kompresör, ortada çivi kutuları, üstte tabanca yuvaları. Arkadan itilir.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 480, 700, 10, 560), pq('D', 'Derinlik', 380, 520, 10, 440), pq('hk', 'Kompresör gözü', 350, 550, 10, 420)],
  build(p) {
    const { W, D, hk } = p, K = kit(), t = 18, z0 = 100, z1 = z0 + t + hk, z2 = z1 + t + 150, H = z2 + 330, iw = W - 2 * t;
    K.S('Yanlar ve arka', 'Yanların üst ön köşesini eğik kes. Arka paneli bağla; kompresör sıcağı için alt göze gelen yeri açık bırak.', [[V.a450, 30]]);
    [0, W - t].forEach(x => K.parts.push(polyPart('Yan', KON, 'x', x, t, [[0, z0], [D, z0], [D, H], [D - 160, H], [0, z2 + 120]], 1, { ex: [x ? 170 : -170, 0, 0], note: 'Üst ön köşe eğik' }))); K.P('Arka panel', KON, 0, D, z1, W, t, H - z1 - 60, [0, 180, 0]);
    K.S('Raflar', `Alt tabla kompresörü taşır. Orta göz çivi kutuları için ${cm(150)} yüksek.`, [[V.a450, 24]]);
    [[z0, 'Alt tabla'], [z1, 'Orta raf'], [z2, 'Tabanca rafı']].forEach(([z, a]) => K.P(a, KON, t, 0, z, iw, D, t, [0, -200, 0])); [z0, z2].forEach(z => K.P('Ön dudak', C45, 0, -20, z, W, 20, 45, [0, -260, 0]));
    K.S('Tabanca bölmeleri', 'Bölmeleri 12–14 cm aralıkla koy; önce kendi tabancanı ölç.', [[V.a450, 12]]); const m = Math.floor(iw / 150); for (let i = 1; i < m; i++) K.P('Tabanca bölmesi', KON, t + i * iw / m - 9, 60, z2 + t, t, D - 60, 120, [0, -240, 60]);
    K.S('Kol ve tekerlek', 'Kolu yanların arasına geçir, tekerlekleri alt tablaya cıvatala. Yana hortum için iki kanca tak.', [[V.a570, 2], [TEK, 4], ['M8×40 cıvata + somun', 16], ['Alet kancası', 2]]); K.P('İtme kolu', L45, t, D - 80, H - 60, iw, 45, 45, [0, 0, 120], { note: 'Kenarları yuvarlatılır' });
    K.w.push('Kompresör çalışırken önü ve arkası açık kalsın; taşımadan önce havasını boşaltın.');
    return K.end();
  },
},
{
  id: 'duvar-tezgahi', name: 'Duvara Asılı Gözlü Çalışma Tezgahı', cat: 'Atölye', level: 3, time: '2 gün', src: 'populer',
  desc: 'Ayaksız tezgah: yükü duvar dikmeleri ve çaprazlar taşır, altı süpürmeye açık kalır. Üstünde gözlü raf var.',
  tools: [...TAH, 'Darbeli matkap', 'Su terazisi'], extras: [TK, 'Yağ ya da vernik'],
  params: [pq('L', 'Uzunluk', 1200, 2000, 10, 1700), pq('n', 'Tezgah tahtası', 5, 7, 1, 6, 'sıra'), pq('H', 'Tezgah yüksekliği', 820, 950, 10, 880)],
  build(p) {
    const { L, n, H } = p, K = kit(), k = 70, D = n * 95 + k, Ht = 1900, xs = [200, L - 270, ...(L > 1500 ? [L / 2 - 35] : [])], yp = D - k, d = Math.min(yp - 110, 380), zu = H + 520;
    K.S('Duvar dikmeleri', `${xs.length} dikmeyi terazide dik, her birini dört dübelle duvara bağla. Bütün yük buradadır.`, [['Duvar dübeli 10×140', xs.length * 4]]);
    xs.forEach(x => K.P('Duvar dikmesi', L70, x, yp, 0, k, k, Ht, [0, 120, 0]));
    K.S('Kollar ve çaprazlar', 'Kolu dikmeye, 45° çaprazı ikisinin arasına bağla. Önce yerde kuru dene.', [['Ahşap vidası 8×120', xs.length * 4], [V.a570, xs.length * 6]]);
    xs.forEach(x => { K.P('Kol', K95, x + 12.5, 40, H - 140, 45, yp - 40, 95, [0, -120, 0]); K.SX('Çapraz', K95, x + 12.5, 45, yp - 8, H - 140 - d + 8, yp - d + 8, H - 148, 95, { ex: [0, -140, -60] }); });
    K.S('Tezgah tablası', `${n} kalası yüz yüze tutkalla ve kollara alttan vidala.`, [[V.a570, n * xs.length * 2]]); for (let i = 0; i < n; i++) K.P('Tezgah kalası', K95, 0, i * 95, H - 45, L, 95, 45, [0, 0, 150]);
    const hg = 340, dg = 240, m = 4, iw = L - 236 - 36, yg = yp - dg; K.S('Gözlü üst raf', 'Kutuyu yerde kur, dikmelerin ön yüzüne vidala.', [[V.a450, 40], [V.a570, xs.length * 4]]);
    [zu, zu + hg - 18].forEach(z => K.P('Göz alt / üst tabla', KON, 118, yg, z, L - 236, dg, 18, [0, 0, z > zu ? 90 : -90])); for (let i = 0; i <= m; i++) K.P('Göz dikmesi', KON, 118 + i * (L - 236 - 18) / m, yg, zu + 18, 18, dg, hg - 36, [0, -120, 0]);
    K.S('Dene', 'Tezgaha yavaşça ağırlık vererek dikmelerin duvardan açılmadığına bak, sonra kullan.', []);
    K.w.push('Alçıpan ve boşluklu tuğlada kimyasal dübel gerekir; duvarı bilmiyorsanız öne ayak ekleyin.');
    return K.end();
  },
},
{
  id: 'dolapli-tezgah', name: 'Üst Dolaplı Atölye Tezgahı', cat: 'Atölye', level: 3, time: '3 gün', src: 'populer',
  desc: 'Altta kapaklı ve raflı göz, ortada alet panosu, üstte kapaklı dolap. Küçük atölyeyi tek duvara sığdırır.',
  tools: TLV, extras: [TK],
  params: [pq('L', 'Uzunluk', 1200, 1800, 10, 1500), pq('D', 'Derinlik', 500, 650, 10, 600), pq('Hu', 'Üst dolap', 450, 700, 10, 600)],
  build(p) {
    const { L, D, Hu } = p, K = kit(), t = 18, B = 100, H = 880, Du = 300, za = H + 450, Ht = za + Hu, m = L / 2 - 9, iw = L - 2 * t, zi = B + t, hi = H - 36 - zi;
    K.S('Alt gövde', 'Taban, yanlar ve orta dikmeyi bağla. Bazayı öne ve arkaya koy.', [[V.a450, 40]]);
    [0, L - t].forEach(x => K.P('Alt yan', KON, x, 0, 0, t, D, H - 36, [x ? 160 : -160, 0, 0])); K.P('Taban', KON, t, 0, B, iw, D, t); K.P('Orta dikme', KON, m, 0, zi, t, D, hi, [0, 0, 120]); [20, D - 38].forEach(y => K.P('Baza', KON, t, y, 0, iw, t, B, [0, y > 50 ? 100 : -100, 0])); [0.5].forEach(r => { K.P('Sol raf', KON, t, 22, zi + hi * r, m - t, D - 22, t, [0, -200, 0]); K.P('Sağ raf', KON, m + t, 0, zi + hi * r, L - m - 2 * t, D, t, [0, -200, 0]); });
    K.S('Tezgah ve sırt', 'Tezgah iki kat kontrplaktır; tutkalla ve alttan vidala. Sırt iki panelden çıkar; arkadaki iki boy dikme panelleri birleştirir ve üst dolabı taşır.', [[V.a450, 50]]); [0, 1].forEach(i => K.P('Tezgah katı', KON, -20, -30, H - 36 + i * t, L + 40, D + 30, t, [0, 0, 130 + i * 40]));
    K.P('Alt sırt paneli', KON, 0, D, 0, L, t, H, [0, 220, 0]); K.P('Üst sırt paneli', KON, 0, D, H, L, t, Ht - H, [0, 260, 0]); [0, L - 45].forEach(x => K.P('Sırt dikmesi', L45, x, D + t, 0, 45, 45, Ht, [0, 320, 0]));
    K.S('Üst dolap', 'Üst kutuyu ve yan destekleri sırt paneline ve duvara bağla.', [[V.a450, 34], ['Duvar dübeli 10×100', 6]]);
    [0, L - t].forEach(x => K.P('Üst yan', KON, x, D - Du, H, t, Du, Ht - H, [x ? 160 : -160, 0, 0])); [za, za + Hu / 2, Ht - t].forEach((z, i) => K.P('Üst tabla / raf', KON, t, D - Du + (i === 1 ? 22 : 0), z, iw, Du - (i === 1 ? 22 : 0), t, [0, -160, 0]));
    const s = K.S('Kapaklar', 'Alt sola ve üste kapakları tak, 3 mm boşluk bırak. Panoya kancaları diz.', [['Kapak menteşesi 35 mm (düz)', 8], [V.s416, 32], [V.kulp, 4], ['Alet kancası', 12]]);
    const kap = (x, w, z, h, y, q) => { const a = (w - 3 * (q + 1)) / q; for (let i = 0; i < q; i++) K.parts.push(part('Kapak', KON, [x + 3 + i * (a + 3), y - 18, z + 2, a, 18, h - 4], s, { ex: [0, -220, 0] })); };
    kap(0, m + 9, B, H - 36 - B, 0, 2); kap(0, L, za, Hu, D - Du, 2); K.w.push('Üst dolabı mutlaka duvara bağlayın; sırt tek başına emniyet değildir.');
    return K.end();
  },
},
{
  id: 'vidalik', name: 'Gözlü Duvar Vidalığı ve Matkap Rafı', cat: 'Atölye', level: 2, time: '6 saat', src: 'populer',
  desc: 'Üstte matkap yuvaları, altta bölmeli vida gözleri. Tezgahın üstünde el altında durur.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 600, 1100, 10, 850), pq('n', 'Vida sırası', 2, 4, 1, 3, 'sıra'), pq('m', 'Sırada göz', 4, 8, 1, 6, 'adet')],
  build(p) {
    const { W, n, m } = p, K = kit(), t = 18, D = 200, st = 190, zm = n * st + 60, H = zm + 260, d = 140;
    K.S('Sırt', 'Sırt levhasını kes, asma deliklerini aç.', []); K.P('Sırt', KON, 0, D, 0, W, t, H);
    K.S('Vida gözleri', `Her sırada taban, ön tahta ve ${m + 1} bölme var. Bölmeleri takozla eşit dağıt.`, [[V.a450, n * (m + 1) * 4 + n * 6]]);
    for (let i = 0; i < n; i++) { const z = 20 + i * st; K.P('Göz tabanı', KON, 0, D - d, z, W, d, t, [0, -120, 0]); K.P('Göz önü', A95, 0, D - d - 20, z, W, 20, 95, [0, -220, 0]); for (let j = 0; j <= m; j++) K.P('Göz bölmesi', KON, j * (W - t) / m, D - d, z + t, t, d, 95, [0, -170, 0]); }
    K.S('Matkap yuvası', 'Yuva tahtasına 5 cm geniş, 13 cm derin yarıklar aç; matkap sapından asılır.', [[V.a450, 12]]); const q = Math.floor(W / 130); K.P('Matkap yuvası', KON, t, D - 180, zm + 60, W - 2 * t, 180, t, [0, -160, 0], { note: `${q} yarık, 5 × 13 cm` }); [0, W - t].forEach(x => K.parts.push(polyPart('Yuva yanı', KON, 'x', x, t, [[D - 90, zm - 60], [D, zm - 60], [D, zm + 200], [D - 180, zm + 200], [D - 180, zm + 40]], 3, { ex: [x ? 110 : -110, 0, 0] })));
    K.P('Batarya rafı', KON, t, D - 180, zm + 182, W - 2 * t, 180, t, [0, -160, 60]);
    K.S('Duvara as', 'Dolu gözler çok ağırdır; en az altı dübelle dolu duvara bağla.', [['Duvar dübeli 10×100', 6]]);
    return K.end();
  },
},
{
  id: 'siklon-arabasi', name: 'Siklonlu Toz Toplama Arabası', cat: 'Atölye', level: 2, time: '5 saat', src: 'populer',
  desc: 'Altta elektrikli süpürge, üstte siklon ve toz kovası. Talaş torbaya gitmeden kovada kalır.',
  tools: [...TAH, 'Dekupaj testere'], extras: ['Siklon başlık', 'Kapaklı 30–60 L kova', 'Hortum ve kelepçe'],
  params: [pq('W', 'Genişlik', 480, 700, 10, 560), pq('hs', 'Süpürge gözü', 380, 600, 10, 480), pq('hk', 'Kova gözü', 350, 550, 10, 420)],
  build(p) {
    const { W, hs, hk } = p, K = kit(), k = 45, z0 = 100, z1 = z0 + 18 + hs, H = z1 + 18 + hk, D = W;
    K.S('İki yan çerçeve', 'Dikmeleri derinlik kayıtlarıyla birleştir.', [[V.a570, 24]]); CORN(W, D, k, 0).forEach(([x, y]) => K.P('Dikme', L45, x, y, z0 - 0, k, k, H - z0)); [z0, z1 - k, H - k].forEach(z => [0, W - k].forEach(x => K.P('Derinlik kaydı', L45, x, k, z, k, D - 2 * k, k, [x ? 110 : -110, 0, 0])));
    K.S('Genişlik kayıtları', 'İki çerçeveyi ön ve arka kayıtlarla bağla.', [[V.a570, 20]]); [z0, z1 - k].forEach(z => [0, D - k].forEach(y => K.P('Genişlik kaydı', L45, k, y, z, W - 2 * k, k, k, [0, y ? 110 : -110, 0]))); K.P('Üst arka kayıt', L45, k, D - k, H - k, W - 2 * k, k, k, [0, 110, 0]);
    K.S('Tablalar', 'Alt ve kova tablasını kayıtların üstüne vidala; köşeleri dikme için kert ya da dikmelerin arasına kes.', [[V.a450, 20]]); [z0 + k, z1].forEach((z, i) => K.P(i ? 'Kova tablası' : 'Süpürge tablası', KON, k, 0, z, W - 2 * k, D, 18, [0, -180, 0]));
    K.S('Tekerlek ve siklon', 'Tekerlekleri bağla. Siklonu kovanın kapağına cıvatala, kenarını silikonla kapat; hava kaçağı çekişi öldürür. Süpürge hortumunu siklonun üstüne tak.', [[TEK, 4], [V.a450, 16], ['Siklon başlık + kelepçe takımı', 1]]);
    K.w.push('Yanıcı toz birikir; sıcak talaş ve metal kıvılcımı çekmeyin, kovayı her iş sonunda boşaltın.');
    return K.end();
  },
},
{
  id: 'takim-sandigi', name: 'Çekmeceli Takım Sandığı', cat: 'Atölye', level: 3, time: '2 gün', src: 'populer',
  desc: 'Üst kapağı kalkan, önü çekmeceli masa üstü sandık. El aletleri için kuşaktan kuşağa kalır.',
  tools: TLV, extras: [TK, 'Yağ ya da vernik'],
  params: [pq('W', 'Genişlik', 550, 850, 10, 680), pq('D', 'Derinlik', 300, 400, 10, 330), pq('n', 'Geniş çekmece', 1, 3, 1, 2, 'adet')],
  build(p) {
    const { W, D, n } = p, K = kit(), iw = W - 2 * T, fh = 105, zu = T + n * fh + T + fh, H = zu + T + 90;
    K.S('Gövde', 'Taban, ara tabla ve üst göz tabanını yanların arasına bağla.', [[V.s450, 24]]); [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, 0, T, D, H, [x ? 130 : -130, 0, 0], { band: 2 * (D + H) })); [0, T + n * fh, zu].forEach(z => K.P('Yatay tabla', MDF, T, 0, z, iw, D, T, null, { band: iw }));
    const q = (iw - 2 * T) / 3; [1, 2].forEach(i => K.P('Küçük bölme', MDF, T + i * q + (i - 1) * T, 0, 2 * T + n * fh, T, D, fh - T, [0, -170, 0])); K.P('Üst ön', MDF, T, 0, zu + T, iw, T, 90, [0, -130, 0], { band: iw }); K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 130, 0]);
    const s1 = K.S('Çekmece kutuları', '', []), s2 = K.S('Ray ve klapa', '', []); let a, b; for (let i = 0; i < n; i++) a = drawerRow(K, T, iw, T + i * fh, fh, D, 1, s1, s2); b = drawerRow(K, T, iw, 2 * T + n * fh, fh - T, D, 3, s1, s2);
    K.steps[s1 - 1].text = `${n} geniş kutu ${cm(a.bw)} × ${cm(a.Ls)} × ${cm(a.bh)}, 3 küçük kutu ${cm(b.bw)} × ${cm(b.Ls)} × ${cm(b.bh)}. Tabanları keçe ya da ince mantarla kapla.`; K.steps[s1 - 1].hw = [[V.s450, (n + 3) * 8], [V.civi, (n + 3) * 14]]; K.steps[s2 - 1].text = 'Rayları bağla, klapaları 3 mm boşlukla ayarla.'; K.steps[s2 - 1].hw = [[`Teleskopik çekmece rayı ${cm(a.Ls)} (çift)`, n + 3], [V.s416, (n + 3) * 16], [V.kulp, n * 2 + 3]];
    K.S('Kapak', 'Kapağı arkadan menteşele, yavaş kapanan makas tak. Yanlara taşıma kolu vidala; dolu sandığı iki kişi kaldır.', [[MEN, 3], ['Kapak makası', 2], ['Sandık kolu', 2], [V.s416, 24], [V.ayak, 4]]); K.P('Üst kapak', MDF, 0, -10, H, W, D + 10, T, [0, 0, 150], { band: 2 * (W + D) });
    return K.end();
  },
},
{
  id: 'dikey-kesim', name: 'Dikey Levha Kesim Sehpası', cat: 'Atölye', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Tam boy levhayı dik tutar; daire testereyi kılavuz raylı kızakla yukarıdan aşağı indirirsin.',
  tools: [...TAH, 'Açı ölçer', 'Su terazisi'], extras: ['Doğrusal ray ya da alüminyum profil'],
  params: [pq('L', 'Uzunluk', 1500, 2400, 10, 2000), pq('H', 'Yükseklik', 1500, 2000, 10, 1700), pq('n', 'Dikme', 3, 5, 1, 4, 'adet')],
  build(p) {
    const { L, H, n } = p, K = kit(), k = 45, y0 = 60, a = 10 * Math.PI / 180, u = [Math.sin(a), Math.cos(a)], y1 = y0 + H * Math.tan(a), yb = y1 + 330, xs = Array.from({ length: n }, (_, i) => i * (L - 2 * k) / (n - 1)), at = z => y0 + z * Math.tan(a);
    K.S('Eğik dikmeler', `${n} dikmenin iki ucunu 10° kes. Levha hafif arkaya yatar ve kendiliğinden durur.`, []); xs.forEach(x => K.SX('Eğik dikme', L45, x, k, y0, 0, y1, H, k, { bos: 'u' }));
    K.S('Arka ayaklar', 'Arka ayağı dikmenin yanına üstten cıvatala, altta kayıtla bağla.', [['Bijon cıvata M8×110 + somun', n * 2], [V.a450, n * 4]]); xs.forEach(x => { K.SX('Arka ayak', L45, x + k, k, yb, 0, at(H - 120), H - 120, k, { bos: 'u' }); K.SX('Alt bağ', C45, x + k, 20, at(130), 130, yb - (yb - at(H - 120)) * 130 / (H - 120) - 20, 131, 45, { ex: [0, 0, -60] }); });
    const s = K.S('Yatay çıtalar', 'Levhanın yaslanacağı çıtaları dikmelerin önüne vidala. Testere bunlara hafif iz yapar; vida başlarını kesim hattından uzak tut.', [[V.a440, 5 * n * 2]]); [0.3, 0.47, 0.64, 0.81, 0.97].forEach(q => { const z = H * q; K.parts.push(slab('Yatay çıta', C45, 0, L, at(z) - u[1] * 32.5, z + u[0] * 32.5, 45, 20, 80, s, { ex: [0, -140, 0] })); });
    K.parts.push(slab('Levha dayaması', K95, 0, L, at(260) - u[1] * 70, 260 + u[0] * 70, 95, 45, -10, s, { ex: [0, -200, 0] }));
    K.S('Kılavuz ray', 'İki rayı dikey ve birbirine paralel bağla, testere plakasını arabalara cıvatala. Boş levhada köşegen ölçerek 90° ayarla.', [['Doğrusal ray + araba (150 cm)', 2], ['Testere plakası 6 mm', 1], ['Karşı ağırlık ya da geri çekme yayı', 1]]);
    K.w.push('Testere aşağı düşmesin diye karşı ağırlık ya da yay şarttır; kesim bitince bıçak durmadan bırakmayın.'); K.w.push('Sehpayı duvara ya da zemine bağlayın; levha takılınca öne devrilebilir.');
    return K.end();
  },
},
{
  id: 'katlanir-tezgah', name: 'İki Kanadı Katlanan Çalışma Masası', cat: 'Atölye', level: 2, time: '1 gün', src: 'populer',
  desc: 'Kapalıyken duvar dibinde dar bir konsol, açılınca tam boy montaj masası. Kanatları döner ayaklar taşır.',
  tools: TLV, extras: [TK],
  params: [pq('L', 'Uzunluk', 1100, 1800, 10, 1500), pq('k', 'Kanat genişliği', 300, 550, 10, 400), pq('H', 'Yükseklik', 740, 920, 10, 860)],
  build(p) {
    const { L, H } = p, wk = p.k, K = kit(), b = 45, C = 280, zt = H - 18, xm = L / 2 - 22.5, lg = wk - 60;
    K.S('Orta iskelet', 'Dört ayağı üstte ve altta kayıtlarla birleştir.', [[V.a570, 32]]); CORN(L - 120, C, b, 0).forEach(([x, y]) => K.P('Ayak', L45, x + 60, y, 0, b, b, zt)); [zt - b, 120].forEach(z => { [0, C - b].forEach(y => K.P('Boy kaydı', L45, 60 + b, y, z, L - 120 - 2 * b, b, b)); [60, L - 60 - b].forEach(x => K.P('En kaydı', L45, x, b, z, b, C - 2 * b, b)); });
    K.S('Orta tabla', 'Dar orta tablayı iskelete vidala.', [[V.a450, 10]]); K.P('Orta tabla', KON, 0, 0, zt, L, C, 18, [0, 0, 120]);
    K.S('Döner ayaklar', 'Her kanada bir çerçeve ayak yap, iskeletin boy kayıtlarına menteşele. Çerçeve dışa dönünce kanadı taşır.', [[V.a570, 16], [MEN, 4], [V.s416, 32]]);
    [-1, 1].forEach(s => { const y = s < 0 ? -lg : C, e = [0, s * 160, 0]; [zt - b, 120].forEach(z => K.P('Döner kayıt', L45, xm, y, z, b, lg, b, e)); K.P('Döner ayak', L45, xm, s < 0 ? y + 0 : y + lg - b, 120 + b, b, b, zt - 120 - 2 * b, e); K.P('Döner iç dikme', L45, xm, s < 0 ? -b : C, 120 + b, b, b, zt - 120 - 2 * b, e); });
    K.S('Kanatlar', 'Kanatları orta tablaya boydan menteşele. Açıkken döner ayağın kanada bastığı yere durdurucu takoz koy.', [[`${PIY} ${cm(L)}`, 2], [V.a440, 4]]); [-wk, C].forEach(y => K.P('Kanat', KON, 0, y, zt, L, wk, 18, [0, y < 0 ? -200 : 200, 0]));
    K.S('Tekerlek', 'Frenli tekerlek takarsan ayak boylarını tekerlek kadar kısalt.', [['Frenli döner tekerlek 50 mm', 4]]);
    K.w.push('Kanat ucuna oturmayın; ağır parçayı orta tablaya koyun.');
    return K.end();
  },
},
{
  id: 'doner-tablali-tezgah', ayri: 'Döner tabla', name: 'Döner Tablalı İki Makineli Tezgah', cat: 'Atölye', level: 3, time: '2 gün', src: 'populer',
  desc: 'Bir yüzde gönye testere, öbür yüzde planya: tabla mil üstünde döner, iki makine tek yere sığar.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 750, 1100, 10, 900), pq('D', 'Derinlik', 550, 750, 10, 650), pq('H', 'Yükseklik', 850, 950, 10, 900)],
  build(p) {
    const { W, D, H } = p, K = kit(), t = 18, z0 = 100, S = 2 * t, iw = W - 2 * S, zp = H - 90, zd = z0 + t + 230;
    K.S('Taban ve çift kat yanlar', 'Yanları iki kat kontrplaktan tutkalla. Mil deliğini iki yana birlikte del; delik kaçık olursa tabla sıkışır.', [[V.a450, 60], [TEK, 4], ['M8×40 cıvata + somun', 16]]);
    K.P('Taban', KON, 0, 0, z0, W, D, t, [0, 0, -80]); [0, t, W - S, W - t].forEach((x, i) => K.P('Yan (çift kat)', KON, x, 0, z0 + t, t, D, H - z0 - t, [i > 1 ? 170 + i * 20 : -170 + i * 20, 0, 0], { note: 'Üstte 25 mm mil deliği' }));
    K.S('Alt göz ve arka', 'Üst rafı makinenin dönebileceği kadar aşağı koy; dönüş yarıçapını makinende ölç.', [[V.a450, 26]]); K.P('Üst raf', KON, S, 0, zd, iw, D, t, [0, -180, 0]); K.P('Orta dikme', KON, S + iw / 2 - 9, 0, z0 + t, t, D, zd - z0 - t, [0, -180, 0]); K.P('Arka panel', KON, S, D - t, zd + t, iw, t, 120, [0, 160, 0]);
    K.S('Döner tabla', 'İki kat kontrplağın arasına çıtaları ve ortaya mil yatağını koy, tutkalla. Mili geçir, iki uca bilezik tak.', [[V.a450, 30], ['Çelik mil Ø25 + bilezik', 1], ['Sürgü (kilit)', 4]]);
    [zp, zp + t + 45].forEach(z => K.P('Döner tabla katı', KON, S + 4, 0, z, iw - 8, D, t, [0, 0, 180])); [0, D - 45, D / 2 - 45, D / 2 + 25].forEach((y, i) => K.P('Ara çıta', C45, S + 4, i === 1 ? D - 20 : y, zp + t, iw - 8, 20, 45, [0, 0, 180]));
    K.S('Çekmece ya da kutu', 'Sol göze hazır kutu, sağ göze uzatma kablosu koy. Makineleri dört cıvatayla bağla.', [['M8×60 cıvata + fiberli somun', 8]]);
    K.w.push('Çevirmeden önce iki makinenin de fişini çekin; çevirdikten sonra dört sürgüyü kilitlemeden çalıştırmayın.');
    return K.end();
  },
},
/* ============================================================ OTURMA */
{
  id: 'kolcakli-bank', name: 'Klasik Çıta Sırtlı Kolçaklı Bank', cat: 'Oturma', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Dikey çıtalı sırtı ve geniş kolçaklarıyla park bankı. Kısa ölçüde tek kişilik koltuk olur.',
  tools: [...TAH, 'Açı ölçer'], extras: OUT,
  params: [pq('L', 'Uzunluk', 650, 1800, 10, 1500), pq('D', 'Derinlik', 540, 640, 10, 580), pq('H', 'Sırt yüksekliği', 820, 950, 10, 880)],
  build(p) {
    const K = kit(); armBench(K, p.L, p.D, 430, p.H, 0);
    K.S('Koruma', 'Bütün kenarları yuvarlat, dış cephe koruyucu sür. Ayak altlarına plastik pabuç çak.', [[V.a450, 8], [V.ayak, 4]]); if (p.L > 1600) K.w.push('1,6 m üstünde ön kirişin ortasına ayak ekleyin.');
    return K.end();
  },
},
{
  id: 'orta-masali-bank', name: 'Orta Sehpalı İkili Bahçe Bankı', cat: 'Oturma', level: 3, time: '2 gün', src: 'populer',
  desc: 'İki kişilik bankın ortasında bardak ve kitap için sabit sehpa.',
  tools: [...TAH, 'Açı ölçer'], extras: OUT,
  params: [pq('L', 'Uzunluk', 1500, 1900, 10, 1700), pq('D', 'Derinlik', 540, 640, 10, 580), pq('b', 'Sehpa genişliği', 320, 450, 10, 380)],
  build(p) {
    const { L, D, b } = p, K = kit(), zs = 430; armBench(K, L, D, zs, 880, b);
    const x0 = L / 2 - b / 2, h = 190, y1 = D - 150; K.S('Orta sehpa', 'Dört kısa ayağı oturak tahtalarına alttan vidala, üstüne tahtaları diz.', [[V.a570, 8], [V.a440, 16]]);
    [x0, x0 + b - 45].forEach(x => { [90, y1 - 45].forEach(y => K.P('Sehpa ayağı', L45, x, y, zs, 45, 45, h - 65)); K.P('Sehpa kaydı', L45, x, 60, zs + h - 65, 45, y1 - 60, 45, [0, 0, 70]); });
    const m = Math.floor((y1 - 50) / 98); for (let i = 0; i < m; i++) K.P('Sehpa tahtası', A95, x0 - 10, 55 + i * 98, zs + h - 20, b + 20, 95, 20, [0, 0, 130]);
    K.S('Koruma', 'Kenarları yuvarlat, dış cephe koruyucu sür.', [[V.a450, 8], [V.ayak, 4]]); return K.end();
  },
},
{
  id: 'antre-banki', name: 'Sırtlıklı Sepet Gözlü Antre Bankı', cat: 'Oturma', level: 2, time: '1 gün', src: 'populer',
  desc: 'Dikey tahta sırtlı, altında üç sepet gözü olan giriş bankı.',
  tools: TLV, extras: [TK],
  params: [pq('L', 'Uzunluk', 900, 1400, 10, 1100), pq('D', 'Derinlik', 360, 450, 10, 400), pq('H', 'Yükseklik', 850, 1100, 10, 950), pq('n', 'Sepet gözü', 2, 4, 1, 3, 'adet')],
  build(p) {
    const { L, D, H, n } = p, K = kit(), t = 18, zs = 450, B = 80, iw = L - 2 * t, za = zs + 210;
    K.S('Yanlar', 'Arka dikmeleri yan panellere bağla; sırt ve kolçak bunlara tutunur.', [[V.a450, 16]]); [0, L - t].forEach(x => K.P('Yan', KON, x, 0, 0, t, D - 45, zs - t, [x ? 150 : -150, 0, 0])); [0, L - 45].forEach(x => { K.P('Arka dikme', L45, x, D - 45, 0, 45, 45, H); K.P('Kolçak ayağı', L45, x, 0, zs, 45, 45, za - zs - 20, [0, 0, 80]); K.P('Kolçak', A95, x ? L - 70 : -25, -15, za - 20, 95, D - 30, 20, [0, 0, 120]); });
    K.S('Sepet gözleri', `Tabanı ve ${n - 1} bölmeyi bağla; göz genişliği ${cm((iw - (n - 1) * t) / n)}. Sepeti almadan önce bu ölçüyü götür.`, [[V.a450, 8 + n * 6]]); K.P('Taban', KON, t, 0, B, iw, D - 45, t); const q = (iw - (n - 1) * t) / n; for (let i = 1; i < n; i++) K.P('Göz bölmesi', KON, t + i * q + (i - 1) * t, 0, B + t, t, D - 45, zs - 2 * t - B, [0, -200, 0]); K.P('Baza', KON, t, 20, 0, iw, t, B, [0, -120, 0]);
    K.S('Oturak', 'Oturağı üstten ortala, bölmelere alttan köşebentle bağla.', [[V.a450, 6], [V.lk, 4]]); K.P('Oturak', KON, 0, 0, zs - t, L, D - 45, t, [0, 0, 150]);
    const f = spread(L - 90, 95, 2); K.S('Sırt', `Üst ve alt kaydı dikmelere, ${f.n} dikey tahtayı kayıtlara vidala. Arkadan duvara bağla.`, [[V.a450, 8], [V.a440, f.n * 4], [V.lk, 2]]); [zs + 20, H - 95].forEach(z => K.P('Sırt kaydı', A95, 45, D - 20, z, L - 90, 20, 95, [0, 130, 0])); f.at.forEach(a => K.P('Sırt tahtası', A95, 45 + a, D - 40, zs, 95, 20, H - zs, [0, -120, 0]));
    return K.end();
  },
},
{
  id: 'katlanir-sandalye', name: 'Çapraz Ayaklı Katlanır Sandalye', cat: 'Oturma', level: 3, time: '1 gün', src: 'populer',
  desc: 'Uzun ayak sırtı, kısa ayak oturağı taşır; kesişme noktasındaki cıvatadan katlanır.',
  tools: [...TAH, 'Açı ölçer'], extras: OUT,
  params: [pq('W', 'Genişlik', 400, 500, 10, 440), pq('zs', 'Oturak yüksekliği', 420, 460, 5, 440), pq('H', 'Yükseklik', 780, 880, 10, 820)],
  build(p) {
    const { W, zs, H } = p, K = kit(), yT = 440, at = z => 30 + (yT - 30) * z / H, zr = zs - 20, dg = Math.atan2(H, yT - 30) * 180 / Math.PI, yB = 460, yF = 40;
    K.S('Uzun ayaklar', 'İki uzun ayağın alt ucunu yere göre açılı kes. Dört ayağı üst üste koyup cıvata deliğini birlikte del.', []); [0, W - 20].forEach(x => K.SX('Uzun ayak', C45, x, 20, 30, 0, yT, H, 45, { bos: 'u', note: 'Ø8 mm cıvata deliği' }));
    K.S('Kısa ayaklar', 'Kısa ayakları uzunların içine al, kesişme noktasından cıvatala; araya pul koy.', [['M8×50 cıvata + fiberli somun', 2], ['M8 pul', 6]]); [20, W - 40].forEach(x => K.SX('Kısa ayak', C45, x, 20, yB, 0, yF, zr, 45, { hz: [zr], note: 'Ø8 mm cıvata deliği' }));
    const s = K.S('Sırt ve bağlar', 'Sırt tahtalarını uzun ayakların arasına, alt bağları karşılıklı ayaklara tutkal ve vidayla bağla.', [[V.a450, 16]]); [H - 60, H - 175].forEach(z => K.parts.push(slab('Sırt tahtası', A95, 20, W - 40, at(z), z, 95, 20, dg, s, { ex: [0, 0, 100] })));
    K.parts.push(slab('Ön alt bağ', C45, 20, W - 40, at(110), 110, 45, 20, dg, s, { ex: [0, -100, 0] })); { const zz = 110, y = yB + (yF - yB) * zz / zr; K.parts.push(slab('Arka alt bağ', C45, 40, W - 80, y, zz, 45, 20, 180 - Math.atan2(zr, yB - yF) * 180 / Math.PI, s, { ex: [0, 100, 0] })); }
    K.S('Oturak', 'Oturak kayıtlarını önden kısa ayaklara menteşe cıvatasıyla bağla; arkada uzun ayaklar arasındaki dayama çubuğuna oturur. Tahtaları vidala.', [['M6×50 cıvata + fiberli somun', 2], [V.a440, 16]]); [40, W - 60].forEach(x => K.P('Oturak kaydı', C45, x, 15, zr - 45, 20, 400, 45, [0, 0, 90])); for (let i = 0; i < 4; i++) K.P('Oturak tahtası', A95, 22, 10 + i * 101, zr, W - 44, 95, 20, [0, 0, 150]);
    K.w.push('Açılınca oturak dayamaya tam oturmalı; parmak sıkışmasına dikkat edin. İlk oturuşta yüklenerek deneyin.');
    return K.end();
  },
},
{
  id: 'divan', name: 'Üç Yanı Çıtalı Divan', cat: 'Yatak Odası', level: 3, time: '2 gün', src: 'populer',
  desc: 'Gündüz kanepe, gece tek kişilik yatak. Üç yanı çıtalı, önü açık.',
  tools: TAH, extras: [TK],
  params: [pq('L', 'Yatak boyu', 1800, 2000, 10, 1900), pq('W', 'Yatak eni', 800, 1000, 10, 900), pq('H', 'Yan yüksekliği', 700, 900, 10, 800)],
  build(p) {
    const { L, W, H } = p, K = kit(), k = 70, X = L + 2 * k + 10, Y = W + k + 10, zr = 230, f1 = spread(X - 2 * k, 45, 70), f2 = spread(Y - 2 * k, 45, 70);
    const kor = (n, ax, a) => { [zr + 190, H - 45].forEach(z => ax ? K.P(n + ' kaydı', L45, a, k, z, 45, Y - 2 * k, 45) : K.P(n + ' kaydı', L45, k, a, z, X - 2 * k, 45, 45)); (ax ? f2 : f1).at.forEach(q => ax ? K.P(n + ' çıtası', C45, a + 12, k + q, zr + 235, 20, 45, H - 45 - zr - 235) : K.P(n + ' çıtası', C45, k + q, a + 12, zr + 235, 45, 20, H - 45 - zr - 235)); };
    K.S('Yan başlıklar', `Dikmeler arasına kayıt ve ${f2.n} çıta koyarak iki yan başlığı kur.`, [[V.a570, 16], [V.a440, f2.n * 4]]); [0, X - k].forEach(x => { [0, Y - k].forEach(y => K.P('Dikme', L70, x, y, 0, k, k, H)); kor('Yan', 1, x + 12); });
    K.S('Sırt', `Sırtı arka dikmelerin arasına kur; ${f1.n} çıta eşit aralıkla dizilir.`, [[V.a570, 8], [V.a440, f1.n * 4]]); kor('Sırt', 0, Y - k + 12);
    K.S('Kasa kirişleri', 'Ön ve arka kirişi cıvatayla bağla; divan taşınırken sökülür. İçlerine lata taşıyıcı çıta vidala.', [['Yatak bağlantı cıvatası M8×100', 8], [V.a450, 24]]); [12, Y - k + 12].forEach(y => K.P('Boy kirişi', K95, k, y, zr, X - 2 * k, 45, 95)); [12, X - 57].forEach(x => K.P('En kirişi', K95, x, k, zr, 45, Y - 2 * k, 95)); [57, Y - k - 8].forEach(y => K.P('Lata taşıyıcı', C45, k, y, zr + 30, X - 2 * k, 20, 45)); K.P('Orta kiriş', K95, k, Y / 2 - 22, zr - 20, X - 2 * k, 45, 95); K.P('Orta ayak', L70, X / 2 - 35, Y / 2 - 35, 0, 70, 70, zr - 20);
    const g = spread(X - 2 * k, 95, 60); K.S('Latalar', `${g.n} latayı ${cm(g.g)} aralıkla vidala; şilte altı hava alır.`, [[V.a440, g.n * 4], [V.ayak, 5]]); g.at.forEach(q => K.P('Lata', A95, k + q, 57, zr + 75, 95, Y - k - 45, 20, [0, 0, 120]));
    return K.end();
  },
},
/* ============================================================ ÇOCUK */
{
  id: 'okul-sirasi', ayri: 'Sandalye', name: 'Kapaklı Çocuk Sırası ve Sandalyesi', cat: 'Çocuk Odası', level: 2, time: '1 gün', src: 'populer',
  desc: 'Tablası kalkan, içi defterlik eski usul sıra. Sandalyesi aynı malzemeden çıkar.',
  tools: TAH, extras: [TK, 'Çocuğa uygun su bazlı vernik'],
  params: [pq('W', 'Masa genişliği', 500, 800, 10, 600), pq('D', 'Masa derinliği', 400, 550, 10, 450), pq('H', 'Masa yüksekliği', 480, 620, 10, 560), { id: 's', label: 'Sandalye', type: 'bool', def: true }],
  build(p) {
    const { W, D, H, s } = p, K = kit(), k = 45, h = 95, zt = H - 18, zb = zt - h;
    K.S('Ayak ve kutu', 'Dört ayağı üst tahtalarla kutu hâlinde birleştir.', [[V.a450, 24]]); CORN(W, D, k, 0).forEach(([x, y]) => K.P('Masa ayağı', L45, x, y, 0, k, k, zt)); [0, D - 20].forEach(y => K.P('Kutu önü / arkası', A95, k, y, zb, W - 2 * k, 20, h)); [0, W - 20].forEach(x => K.P('Kutu yanı', A95, x, k, zb, 20, D - 2 * k, h)); [0, W - k].forEach(x => K.P('Yan alt kayıt', C45, x + 12, k, 120, 20, D - 2 * k, 45)); K.P('Arka alt kayıt', C45, k, D - 32, 200, W - 2 * k, 20, 45);
    K.S('Kutu tabanı', 'Tabanı kutunun altına vidala; ayaklar için dört köşeyi kert.', [[V.a440, 12]]); K.P('Kutu tabanı', KON, k, 0, zb - 18, W - 2 * k, D, 18, [0, 0, -120]);
    K.S('Kalkan tabla', 'Arkadaki dar parça sabit kalır, tabla ona menteşelenir. Yavaş kapanan makas mutlaka tak; parmak sıkışmaz.', [[V.a450, 4], [MEN, 2], ['Yavaş kapanan kapak makası', 2], [V.s416, 16]]); K.P('Sabit arka parça', KON, -15, D - 90, zt, W + 30, 100, 18, [0, 0, 80]); K.P('Kapak tabla', KON, -15, -20, zt, W + 30, D - 73, 18, [0, 0, 160], { note: 'Köşeleri 2 cm yuvarlat' });
    if (s) { K.S('Sandalye', `Oturağı ${cm(Math.round(H * 0.56))} yüksekte. Arka ayaklar sırtı da taşır.`, [[V.a450, 24], [V.a440, 8]]); miniChair(K, W / 2 - 160, -420, 320, 320, Math.round(H * 0.56), Math.round(H * 0.56) + 270, 1); }
    K.S('Zımpara ve vernik', 'Bütün kenarları yuvarlat, çocuğa uygun vernik sür.', [[V.ayak, s ? 8 : 4]]); K.w.push('Masa ile oturak farkı 22–25 cm olmalı; çocuğun dirseği tabla hizasına gelsin.');
    return K.end();
  },
},
{
  id: 'cocuk-masa-takimi', ayri: 'Masa ayağı', name: 'Çocuk Masası ve Sandalye Takımı', cat: 'Çocuk Odası', level: 2, time: '2 gün', src: 'populer',
  desc: 'Kare masa ile iki ya da dört küçük sandalye; masanın altına girer.',
  tools: TAH, extras: [TK, 'Çocuğa uygun su bazlı vernik'],
  params: [pq('S', 'Masa kenarı', 600, 900, 10, 750), pq('H', 'Masa yüksekliği', 460, 560, 10, 500), pq('n', 'Sandalye', 1, 2, 1, 2, 'çift')],
  build(p) {
    const { S, H, n } = p, K = kit(), k = 45, zt = H - 18, zs = H - 220, cw = Math.min(300, (S - 40) / 2 - 10);
    K.S('Masa', 'Dört ayağı üst kuşaklarla birleştir, tablayı alttan vidala.', [[V.a450, 24], [V.a440, 8]]); CORN(S, S, k, 20).forEach(([x, y]) => K.P('Masa ayağı', L45, x, y, 0, k, k, zt)); [20, S - 40].forEach(q => { K.P('Masa kuşağı', A95, 20 + k, q, zt - 95, S - 40 - 2 * k, 20, 95); K.P('Masa yan kuşağı', A95, q, 20 + k, zt - 95, 20, S - 40 - 2 * k, 95); }); K.P('Tabla', KON, 0, 0, zt, S, S, 18, [0, 0, 140], { note: 'Köşeleri 3 cm yuvarlat' });
    K.S('Sandalyeler', `${n * 2} sandalyenin parçalarını seri kes; bir şablonla hepsi aynı çıkar.`, [[V.a450, n * 48], [V.a440, n * 16]]); const xs = n === 2 ? [S / 2 - cw - 8, S / 2 + 8] : [S / 2 - cw / 2]; xs.forEach(x => { miniChair(K, x, -380, cw, 300, zs, zs + 270, 1); miniChair(K, x, S + 80, cw, 300, zs, zs + 270, 0); });
    K.S('Bitir', 'Kenarları yuvarlat, su bazlı vernik sür, ayaklara keçe yapıştır.', [[V.ayak, 4 + n * 8]]); return K.end();
  },
},
/* ============================================================ MOBİLYA */
{
  id: 'ic-ice-kare-raf', name: 'İç İçe Kare Duvar Rafı', cat: 'Raf & Depolama', level: 2, time: '4 saat', src: 'populer',
  desc: 'Büyük karenin ortasında asılı duran küçük kare. Dört bağ parçası gözleri oluşturur.',
  tools: TLV, extras: [TK],
  params: [pq('S', 'Dış kenar', 450, 800, 10, 600), pq('s', 'İç kenar', 240, 400, 10, 300), pq('D', 'Derinlik', 120, 200, 10, 150)],
  build(p) {
    const { S, D } = p, s = Math.min(p.s, S - 180), K = kit(), t = T, a = (S - s) / 2, kare = (n, o, q, e) => { [o, o + q - t].forEach(x => K.P(n + ' yan', MDF, x, 0, o, t, D, q, [x > S / 2 ? e : -e, 0, 0], { band: q })); [o, o + q - t].forEach(z => K.P(n + ' alt / üst', MDF, o + t, 0, z, q - 2 * t, D, t, [0, 0, z > S / 2 ? e : -e], { band: q })); };
    K.S('Dış kare', 'Dört parçayı gönyede birleştir, köşegenleri ölç.', [[V.s450, 8]]); kare('Dış', 0, S, 120);
    K.S('İç kare', 'Küçük kareyi aynı usulle kur.', [[V.s450, 8]]); kare('İç', a, s, 0);
    K.S('Bağ parçaları', `Dört bağı (${cm(a - t)}) iç karenin kenar ortalarına, sonra dış kareye vidala. Bağlar tam aynı boyda olmalı.`, [[V.s450, 16]]); const c = S / 2 - t / 2, l = a - t; [[c, t], [c, S - a]].forEach(([x, z]) => K.P('Dikey bağ', MDF, x, 0, z, t, D, l, [0, -140, 0], { band: l })); [[t, c], [S - a, c]].forEach(([x, z]) => K.P('Yatay bağ', MDF, x, 0, z, l, D, t, [0, -140, 0], { band: l }));
    K.S('Duvara as', 'Üst parçanın arkasına iki askı aparatı göm, terazide as.', [[V.asma, 2], [V.dubel, 2]]); return K.end();
  },
},
{
  id: 'kitaplikli-masa', name: 'Üst Kitaplıklı Çalışma Masası', cat: 'Çalışma Odası', level: 3, time: '2 gün', src: 'populer',
  desc: 'Üç çekmeceli masa ile gözlü üst raf tek parça; küçük odada kitaplık yerine geçer.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 1100, 1500, 10, 1200), pq('D', 'Derinlik', 500, 650, 10, 600), pq('H', 'Toplam yükseklik', 1400, 1800, 10, 1500)],
  build(p) {
    const { W, D, H } = p, K = kit(), zt = 732, cw = 380, x1 = W - cw, B = 72, Du = 260, zu = 750 + 350, iw = W - 2 * T;
    K.S('Masa ayakları', 'Sol yanı ve çekmece gövdesini kur, arkaya bağ tahtası koy.', [[V.s450, 28]]); K.P('Sol yan', MDF, 0, 0, 0, T, D, zt, [-160, 0, 0], { band: zt }); [x1, W - T].forEach(x => K.P('Gövde yanı', MDF, x, 0, 0, T, D, zt, [x > x1 ? 160 : 0, 0, 0], { band: zt })); K.P('Gövde tabanı', MDF, x1 + T, 0, B, cw - 2 * T, D, T); K.P('Gövde bazası', MDF, x1 + T, 20, 0, cw - 2 * T, T, B, [0, -110, 0]); K.P('Gövde üst kaydı', MDF, x1 + T, 0, zt - T, cw - 2 * T, 80, T); K.P('Arka bağ', MDF, T, D - T, zt - 350, x1 - T, T, 350, [0, 150, 0]);
    K.S('Tabla', 'Tablayı üç yana alttan köşebentle bağla.', [[V.s450, 6], [V.lk, 6]]); K.P('Tabla', MDF, 0, 0, zt, W, D, T, [0, 0, 150], { band: 2 * (W + D) });
    const s1 = K.S('Çekmece kutuları', '', []), s2 = K.S('Ray ve klapa', '', []), fh = (zt - T - B - T) / 3; let a; for (let i = 0; i < 3; i++) a = drawerRow(K, x1 + T, cw - 2 * T, B + T + i * fh, fh, D, 1, s1, s2); K.steps[s1 - 1].text = `3 kutu ${cm(a.bw)} × ${cm(a.Ls)} × ${cm(a.bh)}.`; K.steps[s1 - 1].hw = [[V.s450, 24], [V.civi, 48]]; K.steps[s2 - 1].text = 'Rayları bağla, klapaları 3 mm boşlukla ayarla.'; K.steps[s2 - 1].hw = [[`Teleskopik çekmece rayı ${cm(a.Ls)} (çift)`, 3], [V.s416, 48], [V.kulp, 3]];
    const y0 = D - Du, hu = H - zu, m = W * 0.62; K.S('Üst kitaplık', 'Yanları tablaya, rafları yanların arasına bağla. Arkalık üst rafı gönyede tutar.', [[V.s450, 30], [V.civi, nails(2 * (W + hu))]]); [0, W - T].forEach(x => K.P('Üst yan', MDF, x, y0, 750, T, Du, H - 750, [x ? 160 : -160, 0, 0], { band: H - 750 })); [zu, H - T].forEach(z => K.P('Üst raf', MDF, T, y0, z, iw, Du, T, [0, -160, 0], { band: iw })); K.P('Üst dikme', MDF, m, y0, zu + T, T, Du, hu - 2 * T, [0, -180, 0], { band: hu }); K.P('Ara raf', MDF, T, y0, zu + hu / 2 - 9, m - T, Du, T, [0, -200, 0], { band: m }); K.P('Üst arkalık', ARK, 0, D, zu, W, 3, hu, [0, 160, 0]);
    K.S('Duvara bağla', 'Kitaplık dolunca ağırlık yukarıda toplanır; üstten iki noktadan duvara bağla.', [[V.devr, 2]]); return K.end();
  },
},
{
  id: 'kursu', name: 'Çıtalı Konuşma Kürsüsü', cat: 'Çalışma Odası', level: 2, time: '1 gün', src: 'populer',
  desc: 'Eğik okuma yüzeyli, ön yüzü çıtalı kürsü. Okul, dernek ve tören için.',
  tools: [...TLV, 'Açı ölçer'], extras: [TK, 'Vernik'],
  params: [pq('W', 'Üst genişlik', 550, 750, 10, 650), pq('D', 'Üst derinlik', 420, 520, 10, 460), pq('H', 'Ön yükseklik', 1050, 1250, 10, 1150)],
  build(p) {
    const { W, D, H } = p, K = kit(), t = 18, w = W - 220, d = D - 160, x0 = 110, y0 = 80, zb = 36, dz = 110, zt = y => H - dz * (y - y0) / d;
    K.S('Kaide', 'İki kademeli tabanı tutkalla ve alttan vidala. Geniş taban devrilmeyi önler.', [[V.a450, 12]]); K.P('Alt kaide', KON, 0, 0, 0, W, D, t, [0, 0, -120]); K.P('Üst kaide', KON, 50, 40, t, W - 100, D - 80, t, [0, 0, -60]);
    K.S('Gövde', 'Yanların üstünü konuşmacıya doğru inen eğimde kes. Ön panel ve rafı bağla.', [[V.a450, 24]]); [x0, x0 + w - t].forEach(x => K.parts.push(slopeTop('Gövde yanı', KON, [x, y0, zb, t, d], zt, 2, { ex: [x > W / 2 ? 140 : -140, 0, 0], note: 'Üst kenar eğimli' }))); K.P('Ön panel', KON, x0 + t, y0, zb, w - 2 * t, t, Math.floor(zt(y0 + t)) - zb, [0, -140, 0]); [H * 0.35, H * 0.68].forEach(z => K.P('İç raf', KON, x0 + t, y0 + t, z, w - 2 * t, d - t, t, [0, 180, 0]));
    const f = spread(w, 45, 25); K.S('Ön çıtalar', `${f.n} dikey çıtayı ${cm(f.g)} aralıkla ön yüze yapıştır, arkadan vidala.`, [[V.a440, f.n * 3]]); f.at.forEach(a => K.P('Ön çıta', C45, x0 + a, y0 - 20, zb, 45, 20, H - zb - 40, [0, -190, 0]));
    const s = K.S('Eğik tabla', 'Tablayı yanlara vidala, alt kenarına kağıt dudağı koy. Kablo için arkaya delik aç.', [[V.a450, 8], [V.a440, 4], [V.ayak, 4]]); K.parts.push(roofPanel('Okuma tablası', KON, 0, W, y0, H, y0 + d, H - dz, 60, 60, t, s, { ex: [0, 0, 160] })); const e = Math.atan2(-dz, d), ye = y0 + d + 60, ze = H - dz - dz / d * 60; K.parts.push(slab('Kağıt dudağı', C45, 0, W, ye + 10 * Math.cos(e) - 22.5 * Math.sin(e), ze + 10 * Math.sin(e) + 22.5 * Math.cos(e), 20, 45, e * 180 / Math.PI, s, { ex: [0, 90, 160] }));
    return K.end();
  },
},
{
  id: 'dikis-masasi', name: 'Açılır Kanatlı Dikiş Masası', cat: 'Çalışma Odası', level: 3, time: '2 gün', src: 'populer',
  desc: 'Kapalıyken dar bir dolap; kapağı açılınca makine tezgahı, kanadı kalkınca kesim masası.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Gövde genişliği', 700, 1000, 10, 850), pq('D', 'Derinlik', 420, 550, 10, 480), pq('w', 'Kanat boyu', 400, 650, 10, 500)],
  build(p) {
    const { W, D, w } = p, K = kit(), H = 750, zt = H - T, B = 80, iw = W - 2 * T, m = Math.round(W * 0.62);
    K.S('Gövde', 'Taban, yanlar ve orta dikmeyi bağla. Makine gözünde diz boşluğu için taban koyma.', [[V.s450, 24]]); [0, m, W - T].forEach(x => K.P(x === m ? 'Orta dikme' : 'Yan', MDF, x, 0, 0, T, D, zt, [x === m ? 0 : x ? 150 : -150, 0, 0], { band: zt })); K.P('Dolap tabanı', MDF, m + T, 0, B, W - m - 2 * T, D, T); K.P('Dolap bazası', MDF, m + T, 20, 0, W - m - 2 * T, T, B, [0, -110, 0]); K.P('Arka bağ', MDF, T, D - T, zt - 400, m - T, T, 400, [0, 150, 0]); [0.4, 0.7].forEach(r => K.P('Makara rafı', MDF, m + T, 20, zt * r, W - m - 2 * T, D - 20, T, [0, -200, 0], { band: 200 }));
    K.S('Tabla', 'Tablaya makinenin plakasına göre yuva aç; makine tabanı tabla ile aynı hizaya gelsin. Alttan taşıyıcı tahta koy.', [[V.s450, 8], [V.lk, 6]]); K.P('Tabla', MDF, 0, 0, zt, W, D, T, [0, 0, 150], { band: 2 * (W + D), note: 'Makine yuvası açılır' });
    K.S('Kalkan kanat ve ayağı', 'Kanadı sol kenara menteşele. Döner ayak çerçevesi sol yana menteşelidir; dışa açılınca kanadı taşır.', [[`${PIY} ${cm(D)}`, 1], [MEN, 2], [V.s416, 24], [V.a570, 8]]); K.P('Kanat', MDF, -w, 0, zt, w, D, T, [-200, 0, 0], { band: 2 * (w + D) }); const y = D / 2 - 22, l = w - 80; [zt - 45, 110].forEach(z => K.P('Döner kayıt', L45, -l, y, z, l, 45, 45, [-160, 0, 0])); [-l, -45].forEach(x => K.P('Döner dikme', L45, x, y, 155, 45, 45, zt - 200, [-160, 0, 0]));
    const s = K.S('Dolap kapağı', 'Kapağı tak, iç yüzüne makara çubukları diz.', [['Kapak menteşesi 35 mm (düz)', 2], [V.s416, 8], [V.kulp, 1], [V.ayak, 4]]); addDoors(K.parts, { x0: m, w: W - m, z0: B, h: zt - B - 3, n: 1, step: s });
    return K.end();
  },
},
{
  id: 'devirmeli-ayakkabilik', ayri: 'kapak', name: 'Devirmeli Dar Ayakkabı Dolabı', cat: 'Antre', level: 3, time: '1 gün', src: 'populer',
  desc: 'Duvardan yalnızca 24 cm çıkan, öne devrilen gözlü ayakkabı dolabı.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 600, 900, 10, 750), pq('n', 'Devirmeli göz', 2, 4, 1, 3, 'adet'), pq('D', 'Derinlik', 200, 280, 10, 240)],
  build(p) {
    const { W, n, D } = p, K = kit(), B = 100, h = 360, H = B + T + n * h + T, iw = W - 2 * T;
    K.S('Gövde', 'Yanları taban ve üst tablayla birleştir, arkalığı çivile.', [[V.s450, 12], [V.civi, nails(2 * (W + H))]]); [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, 0, T, D, H - T, [x ? 150 : -150, 0, 0], { band: H })); K.P('Taban', MDF, T, 0, B, iw, D, T, null, { band: iw }); K.P('Üst tabla', MDF, 0, -10, H - T, W, D + 10, T, [0, 0, 130], { band: 2 * (W + D) }); K.P('Baza', MDF, T, 20, 0, iw, T, B, [0, -110, 0]); K.P('Arkalık', ARK, 0, D, B, W, 3, H - T - B, [0, 150, 0]); for (let i = 1; i < n; i++) K.P('Ara bağ', MDF, T, D - 60, B + T + i * h - 9, iw, 60, T, [0, 0, 80]);
    K.S('Devirme makasları', 'Her göze bir çift hazır devirme takımı tak. Takımın istediği iç ölçüyü almadan gövdeyi kesme; markaya göre değişir.', [['Ayakkabılık devirme takımı (çift)', n], [V.s416, n * 12]]);
    const s = K.S('Klapalar', `${n} klapayı takımlara bağla, aralarında 3 mm bırak.`, [[V.s416, n * 8], [V.kulp, n]]); for (let i = 0; i < n; i++) K.parts.push(part('Devirmeli kapak', MDF, [T + 3, 0, B + T + i * h + 3, iw - 6, T, h - 6], s, { ex: [0, -220, 0], band: 2 * (iw + h) }));
    K.S('Duvara bağla', 'Dar olduğu için ayakta durmaz; mutlaka iki noktadan duvara bağla.', [[V.devr, 2], [V.dubel, 2]]); K.w.push('Bağlanmadan kullanılmaz: göz açılınca dolap öne gelir.');
    return K.end();
  },
},
{
  id: 'cekmeceli-bufe', ayri: ' Kapak', name: 'Orta Çekmeceli Ayaklı Büfe', cat: 'Salon', level: 3, time: '2–3 gün', src: 'populer',
  desc: 'Ortada üç çekmece, iki yanda kapaklı dolap; kadron ayaklar üstünde yemek odası büfesi.',
  tools: TLV, extras: [TK],
  params: [pq('W', 'Genişlik', 1300, 1900, 10, 1600), pq('D', 'Derinlik', 400, 500, 10, 450), pq('H', 'Yükseklik', 750, 900, 10, 820)],
  build(p) {
    const { W, D, H } = p, K = kit(), z0 = 150, zi = z0 + T, hi = H - T - zi, w = (W - 4 * T) / 3, xb = [0, T + w, 2 * T + 2 * w, W - T];
    K.S('Ayak çerçevesi', 'Dört kısa ayağı kayıtlarla birleştir, gövdeyi üstüne oturt.', [[V.a570, 16], [V.a450, 8]]); CORN(W - 80, D - 40, 45, 0).forEach(([x, y]) => K.P('Ayak', L45, x + 40, y + 20, 0, 45, 45, z0)); [20, D - 65].forEach(y => K.P('Boy kaydı', L45, 85, y, z0 - 45, W - 170, 45, 45)); [40, W - 85].forEach(x => K.P('En kaydı', L45, x, 65, z0 - 45, 45, D - 130, 45));
    K.S('Gövde', 'Tabanı ve dört dikmeyi bağla, üst tablayı kapat, arkalığı çivile.', [[V.s450, 36], [V.civi, nails(2 * (W + H))]]); K.P('Taban', MDF, 0, 0, z0, W, D, T, null, { band: 2 * (W + D) }); xb.forEach((x, i) => K.P(i % 3 ? 'Ara dikme' : 'Yan', MDF, x, 0, zi, T, D, hi, [i ? (i === 3 ? 160 : 0) : -160, 0, i % 3 ? 120 : 0], { band: hi })); K.P('Üst tabla', MDF, -15, -20, H - T, W + 30, D + 20, T, [0, 0, 160], { band: 2 * (W + D) }); [xb[0], xb[2]].forEach(x => K.P('Dolap rafı', MDF, x + T, 22, zi + hi / 2, w, D - 22, T, [0, -200, 0], { band: w })); K.P('Arkalık', ARK, 0, D, z0, W, 3, H - T - z0, [0, 160, 0]);
    const s1 = K.S('Çekmece kutuları', '', []), s2 = K.S('Ray ve klapa', '', []), fh = hi / 3; let a; for (let i = 0; i < 3; i++) a = drawerRow(K, xb[1] + T, w, zi + i * fh, fh, D, 1, s1, s2); K.steps[s1 - 1].text = `3 kutu ${cm(a.bw)} × ${cm(a.Ls)} × ${cm(a.bh)}. Tabanları alttan çak.`; K.steps[s1 - 1].hw = [[V.s450, 24], [V.civi, 48]]; K.steps[s2 - 1].text = 'Rayları bağla, klapaları 3 mm boşlukla ayarla.'; K.steps[s2 - 1].hw = [[`Teleskopik çekmece rayı ${cm(a.Ls)} (çift)`, 3], [V.s416, 48], [V.kulp, 3]];
    const s = K.S('Gömme kapaklar', 'İki yan kapağı gövdenin içine oturt; klapalarla aynı hizada dursun.', [['Kapak menteşesi 35 mm (gömme kapak için)', 4], [V.s416, 16], [V.kulp, 2], [V.ayak, 4]]); [xb[0], xb[2]].forEach(x => K.parts.push(part('Kapak', MDF, [x + T + 3, 0, zi + 3, w - 6, T, hi - 6], s, { ex: [0, -220, 0], band: 2 * (w + hi) })));
    return K.end();
  },
},
{
  id: 'siselikli-ada', name: 'Şişe Gözlü Mutfak Adası', cat: 'Mutfak', level: 3, time: '2 gün', src: 'populer',
  desc: 'Bir yanı ızgara şişelik, bir yanı raf; kalın tezgahı hazırlık alanı olur.',
  tools: TLV, extras: [TK, 'Gıdaya uygun yağ'],
  params: [pq('W', 'Genişlik', 900, 1400, 10, 1150), pq('D', 'Derinlik', 450, 650, 10, 550), pq('c', 'Şişe sütunu', 3, 5, 1, 4, 'adet')],
  build(p) {
    const { W, D, c } = p, K = kit(), t = 18, B = 80, H = 900, zt = H - 36, zi = B + t, hi = zt - zi, q = 105, ws = c * q + (c - 1) * t, r = Math.floor((hi + t) / (q + t)), hr = (hi - (r - 1) * t) / r, xm = t + ws;
    K.S('Gövde', 'Taban ve üç dikmeyi bağla, bazaları koy.', [[V.a450, 30]]); K.P('Taban', KON, t, 0, B, W - 2 * t, D, t); [0, W - t].forEach(x => K.P('Yan', KON, x, 0, 0, t, D, zt, [x ? 160 : -160, 0, 0])); K.P('Orta dikme', KON, xm, 0, zi, t, D, hi, [0, 0, 100]); [30, D - 48].forEach(y => K.P('Baza', KON, t, y, 0, W - 2 * t, t, B, [0, y > 60 ? 110 : -110, 0]));
    K.S('Şişe ızgarası', `Dikey bölmeleri boydan, yatayları parça parça koy. Göz ölçüsü yaklaşık ${cm(q)} × ${cm(hr)}; ${c * r} şişe alır.`, [[V.a450, (c - 1) * 4 + c * (r - 1) * 4]], { tip: 'Yatay parçaların hepsini aynı dayamayla kes.' }); for (let i = 1; i < c; i++) K.P('Dikey bölme', KON, t + i * q + (i - 1) * t, 0, zi, t, D, hi, [0, -200, 0]); for (let j = 1; j < r; j++) for (let i = 0; i < c; i++) K.P('Yatay göz parçası', KON, t + i * (q + t), 0, zi + j * hr + (j - 1) * t, q, D, t, [0, -260, 0]);
    K.S('Raflar ve arka', 'Açık tarafa iki raf koy, arka paneli vidala.', [[V.a450, 34]]); [1, 2].forEach(i => K.P('Açık raf', KON, xm + t, 0, zi + i * hi / 3, W - 2 * t - xm, D, t, [0, -220, 0])); K.P('Arka panel', KON, 0, D, 0, W, t, zt, [0, 180, 0]);
    K.S('Kalın tezgah', 'İki kat levhayı tutkalla, kenarını temizle, gıdaya uygun yağ sür.', [[V.a450, 20], [V.ayak, 4]]); [0, 1].forEach(i => K.P('Tezgah katı', KON, -30, -30, zt + i * t, W + 60, D + 78, t, [0, 0, 140 + i * 40])); if (W - 2 * t - xm < 300) K.w.push('Raf tarafı dar kaldı; şişe sütununu azaltın.');
    return K.end();
  },
},
{
  id: 'kadehli-raf', name: 'Kadeh Askılı Duvar Şişe Rafı', cat: 'Mutfak', level: 1, time: '3 saat', src: 'populer',
  desc: 'Üç dikey tahta üstünde şişe rafı; altından kadehler baş aşağı asılır.',
  tools: TAH, extras: [TK, 'Yağ'],
  params: [pq('n', 'Dikey tahta', 3, 5, 1, 3, 'adet'), pq('H', 'Yükseklik', 500, 800, 10, 640), pq('g', 'Kadeh aralığı', 90, 120, 5, 100)],
  build(p) {
    const { n, H, g } = p, K = kit(), W = n * 145 - 5, D = 140, z = 150, m = Math.floor((W - 45) / g) + 1, st = (W - 45) / (m - 1);
    K.S('Sırt', 'Tahtaları 5 mm aralıkla yan yana diz, arkadan iki kayıtla bağla. Orta tahtayı biraz uzun bırakabilirsin.', [[V.a440, n * 4]]); for (let i = 0; i < n; i++) K.P('Sırt tahtası', T140, i * 145, D, 0, 140, 20, H - (i % 2 ? 0 : 40)); [120, H - 140].forEach(q => K.P('Arka kayıt', C45, 20, D + 20, q, W - 40, 20, 45, [0, 90, 0]));
    K.S('Şişe rafı', 'Rafı ve ön korkuluğu bağla; şişeler dik durur.', [[V.a450, 8], [V.a440, 8]]); K.P('Raf', T140, 0, 0, z, W, D, 20, [0, -120, 0]); [0, W - 20].forEach(x => K.P('Raf yanı', A95, x, 0, z + 20, 20, D, 95, [x ? 90 : -90, 0, 0])); K.P('Ön korkuluk', C45, 0, -20, z + 70, W, 20, 45, [0, -170, 0]);
    K.S('Kadeh çıtaları', `Rafın altına ${m} çıta vidala. Çıtaların alt kenarına kadeh tabanı otursun diye altlarına geniş çıta ekle; aradaki boşluk 2–3 cm kalmalı.`, [[V.a450, m * 2], [V.a440, m * 2]]); for (let i = 0; i < m; i++) { K.P('Ara çıta', L45, i * st, 0, z - 45, 45, D, 45, [0, 0, -70], { note: 'Orta kısmı 20 mm eninde kalacak şekilde inceltilebilir' }); K.P('Kadeh çıtası', A95, Math.max(0, Math.min(W - 70, i * st - 12)), 0, z - 65, 70, D, 20, [0, 0, -130], { note: '70 mm eninde kes' }); }
    K.S('Duvara as', 'Arka kayıtlardan dört dübelle as.', [[V.dubel, 4]]); return K.end();
  },
},
{
  id: 'laptop-standi', name: 'Eğik Dizüstü Bilgisayar Standı', cat: 'Çalışma Odası', level: 1, time: '2 saat', src: 'populer',
  desc: 'Ekranı göz hizasına kaldıran eğik stand; altında klavye ve defter gözü var.',
  tools: TLV, extras: [TK, 'Yağ ya da vernik'],
  params: [pq('W', 'Genişlik', 320, 480, 10, 380), pq('D', 'Derinlik', 230, 320, 10, 270), pq('H', 'Arka yükseklik', 130, 220, 10, 170)],
  build(p) {
    const { W, D, H } = p, K = kit(), t = 20, h0 = 70, zt = y => h0 + (H - h0) * y / D, a = Math.atan2(H - h0, D);
    K.S('Yanlar ve taban', 'Yanların üst kenarını öne inen eğimde kes, tabanı ve arka bağı aralarına koy.', [[V.a440, 10]]); [20, W - 40].forEach(x => K.parts.push(slopeTop('Yan', KAY, [x, 0, 0, t, D], zt, 1, { ex: [x > 30 ? 80 : -80, 0, 0], note: 'Üst kenar eğimli' }))); K.P('Taban', KAY, 40, 0, 0, W - 80, D, t); K.P('Arka bağ', KAY, 40, D - t, t, W - 80, t, 70, [0, 80, 0]);
    const s = K.S('Üst tabla', 'Tablaya havalandırma için birkaç yarık aç, yanlara vidala. Ön kenara dudak koy; bilgisayar kaymaz.', [[V.a440, 8], [V.ayak, 4]]); K.parts.push(roofPanel('Üst tabla', KAY, 0, W, 0, h0, D, H, 20, 10, t, s, { ex: [0, 0, 110], note: 'Havalandırma yarıkları' }));
    const u = [Math.cos(a), Math.sin(a)], F = [-20, zt(-20)]; K.parts.push(slab('Ön dudak', KAY, 60, W - 120, F[0] - u[0] * 10 - u[1] * 17.5, F[1] - u[1] * 10 + u[0] * 17.5, 20, 35, a * 180 / Math.PI, s, { ex: [0, -70, 90] }));
    return K.end();
  },
},
{
  id: 'x-cicek-standi', name: 'Üç Boy Çapraz Ayaklı Çiçek Standı', cat: 'Bahçe & Balkon', level: 2, time: '4 saat', src: 'populer',
  desc: 'Ortak taban çıtaları üstünde yan yana üç X ayak; saksılar basamak gibi yükselir.',
  tools: [...TAH, 'Açı ölçer'], extras: OUT,
  params: [pq('S', 'Saksı tablası', 180, 240, 10, 210), pq('h', 'İlk yükseklik', 260, 360, 10, 280), pq('f', 'Kademe farkı', 80, 160, 10, 120)],
  build(p) {
    const { S, h, f } = p, K = kit(), g = 30, L = 3 * S + 2 * g, y0 = S / 2 - 70, y1 = S / 2 + 50;
    K.S('Taban', 'İki taban çıtasını iki kısa bağla birleştir.', [[V.a450, 8]]); [y0, y1].forEach(y => K.P('Taban çıtası', C45, 0, y, 0, L, 20, 45)); [0, L - 45].forEach(x => K.P('Taban bağı', C45, x, y0 + 20, 0, 45, y1 - y0 - 20, 20));
    K.S('X ayaklar', 'Her stand için önde ve arkada birer X kur. Bir çıta boydan gider, öteki ortada iki parçadır; uçları yatay kes.', [[V.a440, 48]]); for (let i = 0; i < 3; i++) { const x = i * (S + g), z = h + i * f; [y0, y1].forEach(y => { K.parts.push(...xBrace('y', 'X ayak', C45, y, 20, x + 10, x + S - 10, 45, z - 45, 45, 2, { ex: [0, y > S / 2 ? 80 : -80, 0] })); K.P('Tabla kaydı', C45, x + 5, y, z - 45, S - 10, 20, 45); }); }
    K.S('Tablalar', 'Üç tablayı kayıtlara üstten vidala, dış cephe koruyucu sür.', [[V.a440, 12], [V.ayak, 4]]); for (let i = 0; i < 3; i++) K.P('Saksı tablası', KAY, i * (S + g), 0, h + i * f, S, S, 20, [0, 0, 110], { note: 'Daire de kesilebilir' });
    return K.end();
  },
},
/* ============================================================ BAHÇE */
{
  id: 'kus-direkli-saksi', name: 'Kuş Evli Bahçe Saksısı', cat: 'Bahçe & Balkon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Çit tahtalı saksının ortasından yükselen direkte kuş evi ve yem tablası.',
  tools: TAH, extras: [...OUT, KECE],
  params: [pq('W', 'Saksı eni', 600, 1000, 10, 800), pq('D', 'Saksı derinliği', 450, 650, 10, 550), pq('H', 'Direk', 1500, 2000, 10, 1800)],
  build(p) {
    const { W, D, H } = p, K = kit(), cx = W / 2, cy = D / 2, hb = 280;
    K.S('Saksı kasası', 'Köşe kadronlarına iki sıra tahta çevir, tabanı deliklerle hazırla.', [[V.a450, 48]]); CORN(W, D, 45, 20).forEach(([x, y]) => K.P('Köşe kadronu', L45, x, y, 18, 45, 45, hb)); [0, 1].forEach(r => { [0, D - 20].forEach(y => K.P('Uzun tahta', T140, 0, y, 18 + r * 140, W, 20, 140, [0, y ? 110 : -110, 0])); [0, W - 20].forEach(x => K.P('Kısa tahta', T140, x, 20, 18 + r * 140, 20, D - 40, 140, [x ? 110 : -110, 0, 0])); }); K.P('Taban', KON, 0, 0, 0, W, D, 18, [0, 0, -100], { note: 'Ø10 mm su delikleri' });
    K.S('Direk', 'Direği tabana alttan vidala, kasaya iki kuşakla bağla; toprak ağırlığı sabitler.', [[V.a570, 8], [V.lk, 4]]); K.P('Direk', L70, cx - 35, cy - 35, 18, 70, 70, H - 18, [0, 0, 160]); [-55, 35].forEach(o => K.P('Direk kuşağı', A95, 20, cy + o, 160, W - 40, 20, 95, [0, 0, 90]));
    const bw = 200, bd = 200, z = H + 18; K.S('Yem tablası ve kuş evi', 'Tablayı direğe otur, üstüne evi kur. Ön duvara 32 mm giriş aç; ev temizlik için sökülsün.', [[V.a450, 6], [V.a440, 28]]); K.P('Yem tablası', KON, cx - 210, cy - 180, H, 420, 360, 18, [0, 0, 120]);
    const pr = [[cx - bw / 2, z], [cx + bw / 2, z], [cx + bw / 2, z + 180], [cx, z + 280], [cx - bw / 2, z + 180]]; [cy - bd / 2, cy + bd / 2 - 20].forEach(y => K.parts.push(polyPart('Ev önü / arkası', KAY, 'y', y, 20, pr, 3, { ex: [0, y > cy ? 100 : -100, 60], note: 'Tepe 45°; öne Ø32 giriş' }))); [cx - bw / 2, cx + bw / 2 - 20].forEach(x => K.parts.push(part('Ev yanı', KAY, [x, cy - bd / 2 + 20, z, 20, bd - 40, 180], 3, { ex: [x > cx ? 100 : -100, 0, 60] })));
    const o = 10 * Math.SQRT2; K.S('Çatı', 'İki çatı tahtasını mahyada 45° kes, önden ve arkadan 4 cm taşır.', [[V.a440, 10]]); [-1, 1].forEach(q => K.SY('Çatı', KAY, cy - bd / 2 - 40, bd + 80, cx + q * (bw / 2 + 50), z + 130 + o, cx, z + 280 + o, 20, { ex: [q * 60, 0, 140], cutAngle: 45 }));
    const f = spread(W, 45, 40); K.S('Çit tahtaları', `Ön ve arkaya ${f.n}'er kısa çit çıtası çak, uçlarını sivrilt.`, [[V.a440, f.n * 4]]); [-20, D].forEach(y => f.at.forEach(a => K.P('Çit çıtası', C45, a, y, 60, 45, 20, 380, [0, y < 0 ? -110 : 110, 0], { note: 'Üst uç sivri' })));
    K.w.push('Rüzgarda devrilmesin diye toprakla doldurmadan evi takmayın.'); return K.end();
  },
},
{
  id: 'katli-yemlik', name: 'Katlı Kuş Yemlik Direği', cat: 'Bahçe & Balkon', level: 2, time: '6 saat', src: 'populer',
  desc: 'Çapraz ayaklı direkte iki ya da üç tepsi, en üstte küçük çatı.',
  tools: TAH, extras: OUT,
  params: [pq('n', 'Tepsi', 2, 3, 1, 2, 'adet'), pq('S', 'Tepsi kenarı', 300, 450, 10, 360), pq('H', 'Yükseklik', 1300, 1800, 10, 1500)],
  build(p) {
    const { n, S, H } = p, K = kit(), c = 400, k = 70, F = 2 * c;
    K.S('Artı ayak ve direk', 'Dört ayak kalasını direğin dört yüzüne uzun vidayla bağla, 45° payandalarla sağlamlaştır.', [['Ahşap vidası 8×120', 8], [V.a570, 8]]); K.P('Direk', L70, c - 35, c - 35, 0, k, k, H); [[0, c - 22.5, c - 35, 45], [c + 35, c - 22.5, c - 35, 45], [c - 22.5, 0, 45, c - 35], [c - 22.5, c + 35, 45, c - 35]].forEach(([x, y, a, b]) => K.P('Ayak', K95, x, y, 0, a, b, 95)); [-1, 1].forEach(s => { K.SY('Payanda', L45, c - 22.5, 45, c + s * 190, 112, c + s * 50, 252, 45); K.SX('Payanda', L45, c - 22.5, 45, c + s * 190, 112, c + s * 50, 252, 45); });
    const g = (H - 260 - 500) / Math.max(1, n - 1); K.S('Tepsiler', `Tepsiyi direğin çevresine dört parça hâlinde kur, altına iki taşıyıcı çıta vidala. Köşelere su deliği del.`, [[V.a440, n * 24]]); for (let i = 0; i < n; i++) { const z = 500 + i * g; [c - 55, c + 35].forEach(y => K.P('Tepsi taşıyıcı', C45, c - S / 2 + 20, y, z - 45, S - 40, 20, 45, [0, 0, -60])); [[c - S / 2, S / 2 - 35], [c + 35, S / 2 - 35]].forEach(([x, w]) => K.P('Tepsi yanı', KON, x, c - S / 2, z, w, S, 18, [0, 0, 60])); [c - S / 2, c + 35].forEach(y => K.P('Tepsi ortası', KON, c - 35, y, z, 70, S / 2 - 35, 18, [0, 0, 60])); [c - S / 2 - 20, c + S / 2].forEach(y => K.P('Tepsi kenarı', C45, c - S / 2 - 20, y, z, S + 40, 20, 45, [0, y > c ? 80 : -80, 60])); [c - S / 2 - 20, c + S / 2].forEach(x => K.P('Tepsi yan kenarı', C45, x, c - S / 2, z, 20, S, 45, [x > c ? 80 : -80, 0, 60])); }
    const r = S / 2 + 60, dz = Math.round(r * 0.6), al = Math.atan(0.6), o = 9 / Math.cos(al); K.S('Çatı', 'Direğin tepesine iki üçgen alın bağla, çatı panellerini üstüne vidala.', [[V.a450, 20]]); [c - 53, c + 35].forEach(y => K.parts.push(polyPart('Çatı alnı', KON, 'y', y, 18, [[c - r + 40, H - 80], [c + r - 40, H - 80], [c, H - 80 + (r - 40) * 0.6]], 3, { ex: [0, y > c ? 90 : -90, 60] }))); const zp = H - 80 + (r - 40) * 0.6 + o; [-1, 1].forEach(q => K.SY('Çatı', KON, c - S / 2 - 30, S + 60, c + q * r, zp - dz, c, zp, 18, { ex: [q * 70, 0, 140], cutAngle: Math.round(al * 180 / Math.PI) }));
    if (H - 80 + (r - 40) * 0.6 < H) K.w.push('Direğin tepesini çatı eğimine göre sivriltin.'); K.w.push('Yemliği haftada bir temizleyin; ıslak yem kuşları hasta eder.'); return K.end();
  },
},
{
  id: 'duvar-yemligi', name: 'Hazneli Duvar Kuş Yemliği', cat: 'Bahçe & Balkon', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Yem hazneden kendiliğinden tepsiye iner; çatısı kalkar, doldurması kolaydır.',
  tools: TAH, extras: [...OUT, 'Pleksi 3 mm'],
  params: [pq('W', 'Genişlik', 180, 320, 10, 220), pq('H', 'Yükseklik', 260, 400, 10, 320)],
  build(p) {
    const { W, H } = p, K = kit(), t = 20, D = 200, dh = 110, zc = y => H - 40 - (D - y) * 0.45;
    K.S('Sırt ve yanlar', 'Yanların üstünü öne eğimli kes, sırta ve tabana bağla.', [[V.a440, 14]]); K.P('Sırt', KAY, 0, D, -30, W, t, H + 30); [0, W - t].forEach(x => K.parts.push(slopeTop('Hazne yanı', KAY, [x, D - dh, t, t, dh], zc, 1, { ex: [x ? 80 : -80, 0, 0], note: 'Üst kenar eğimli' }))); K.P('Taban', KAY, 0, 0, 0, W, D, t);
    K.S('Tepsi ve ön', 'Tepsi kenarlarını bağla. Ön yüze pleksi koyarsan yem bitince görürsün; altta 2 cm akış boşluğu bırak.', [[V.a440, 12]]); K.P('Ön yüz', KAY, t, D - dh, t + 22, W - 2 * t, t, Math.floor(zc(D - dh)) - t - 22, [0, -90, 0], { note: 'Pleksi de olur' }); K.P('Tepsi önü', C45, 0, -20, 0, W, 20, 45, [0, -130, 0]); [0, W - t].forEach(x => K.P('Tepsi yanı', KAY, x, 0, t, t, D - dh, 25, [x ? 90 : -90, 0, 0]));
    K.S('Kalkan çatı', 'Çatıyı sırta menteşele; yağmur haznenin arkasına girmesin diye birleşime şerit yapıştır. Duvara ya da ağaca iki vidayla as.', [['Paslanmaz yaprak menteşe', 2], [V.s416, 8], [V.dubel, 2]]); K.parts.push(roofPanel('Çatı kapağı', KAY, -25, W + 50, D - dh, zc(D - dh), D, zc(D), 70, 0, t, 3, { ex: [0, 0, 100] }));
    return K.end();
  },
},
{
  id: 'besik-catili-kulube', name: 'Beşik Çatılı Köpek Kulübesi', cat: 'Bahçe & Balkon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Üçgen alınlı, çatısı sökülür klasik kulübe. Temizlik için çatı tek parça kalkar.',
  tools: [...TLV, 'Dekupaj testere'], extras: [...OUT, 'Bitümlü çatı örtüsü'],
  params: [pq('W', 'Genişlik', 600, 900, 10, 700), pq('D', 'Derinlik', 700, 1100, 10, 850), pq('h', 'Duvar yüksekliği', 450, 700, 10, 550)],
  build(p) {
    const { W, D, h } = p, K = kit(), t = 18, z0 = 45, zi = z0 + t, a = 35 * Math.PI / 180, ta = Math.tan(a), o = 9 / Math.cos(a), zm = zi + h + W / 2 * ta, xo = 80, pr = [[0, zi], [W, zi], [W, zi + h], [W / 2, zm], [0, zi + h]];
    K.S('Kızak ve taban', 'Taban yerden yüksek durur, nem çekmez.', [[V.a450, 12]]); [40, D / 2 - 22, D - 85].forEach(y => K.P('Kızak', L45, 0, y, 0, W, 45, 45, [0, 0, -80])); K.P('Taban', KON, 0, 0, z0, W, D, t);
    K.S('Duvarlar', 'Ön ve arkayı tek parça üçgen alınlı kes. Kapı eşiği 8 cm kalsın, kapıyı bir yana kaydır.', [[V.a450, 32]], { tip: 'Kapı, köpeğin omuzundan 5–8 cm geniş olmalı.' }); [0, D - t].forEach(y => K.parts.push(polyPart(y ? 'Arka duvar' : 'Ön duvar', KON, 'y', y, t, pr, 2, { ex: [0, y ? 180 : -180, 0], note: y ? 'Üst köşeye 2 hava deliği' : 'Kapı deliği kesilir' }))); [0, W - t].forEach(x => K.parts.push(polyPart('Yan duvar', KON, 'y', t, D - 2 * t, [[x, zi], [x + t, zi], [x + t, zi + h + (x ? 0 : t * ta)], [x, zi + h + (x ? t * ta : 0)]], 2, { ex: [x ? 170 : -170, 0, 0], note: 'Üst kenar 35° pahlı' })));
    K.S('Çatı', 'İki paneli mahyada birleştir, bitümlü örtüyle kapla. Yanlara köşebentle bağlarsan kolay sökülür.', [[V.a450, 14], [V.lk, 4]]); [-1, 1].forEach(q => K.SY('Çatı', KON, -80, D + 140, q < 0 ? -xo : W + xo, zi + h - xo * ta + o, W / 2, zm + o, t, { ex: [q * 80, 0, 170], cutAngle: 55 }));
    K.w.push('İçini boyamayın; dışına su bazlı koruyucu sürüp havalandırın.'); return K.end();
  },
},
{
  id: 'tabureli-bahce-masasi', ayri: 'Tabure', name: 'Dört Tabureli Kare Bahçe Masası', cat: 'Bahçe & Balkon', level: 2, time: '1–2 gün', src: 'populer',
  desc: 'Tabureler masanın altına girer; toplandığında tek bir küp kadar yer kaplar.',
  tools: TAH, extras: OUT,
  params: [pq('S', 'Masa kenarı', 750, 1000, 10, 850), pq('H', 'Masa yüksekliği', 700, 760, 10, 740), pq('s', 'Tabure kenarı', 320, 380, 10, 350)],
  build(p) {
    const { S, H, s } = p, K = kit(), k = 70, fr = (n, m, b, ox, oy, w, h, kh) => { const M = m === L70 ? K95 : L45, dk = m === L70 ? 45 : 45; CORN(w, w, b, 0).forEach(([x, y]) => K.P(n + ' ayağı', m, ox + x, oy + y, 0, b, b, h)); [0, w - dk].forEach(q => { K.P(n + ' kuşağı', M, ox + b, oy + q, h - kh, w - 2 * b, dk, kh); K.P(n + ' yan kuşağı', M, ox + q, oy + b, h - kh, dk, w - 2 * b, kh); }); }, tah = (n, ox, oy, w, z) => { const f = spread(w, 95, 6); f.at.forEach(a => K.P(n + ' tahtası', A95, ox, oy + a, z, w, 95, 20, [0, 0, 120])); return f; };
    K.S('Masa iskeleti', 'Dört ayağı kuşaklarla cıvatala.', [['Bijon cıvata M8×120 + somun', 16]]); fr('Masa', L70, k, 0, 0, S, H - 20, 95);
    K.S('Masa tablası', 'Tahtaları 6 mm aralıkla vidala.', [[V.a440, 36]]); const f = tah('Masa', 0, 0, S, H - 20); K.steps[1].hw = [[V.a440, f.n * 4]];
    K.S('Tabureler', 'Dört taburenin ayaklarını ve kuşaklarını seri kes, tutkal ve vidayla kur.', [[V.a570, 64], [V.a440, 48]]); const m = (S - s) / 2, e = 120; [[m, -s - e], [m, S + e], [-s - e, m], [S + e, m]].forEach(([x, y]) => { fr('Tabure', L45, 45, x, y, s, 425, 45); tah('Tabure', x, y, s, 425); });
    K.S('Koruma', 'Kenarları yuvarlat, dış cephe koruyucu sür, ayaklara pabuç çak.', [[V.ayak, 20]]); return K.end();
  },
},
);
