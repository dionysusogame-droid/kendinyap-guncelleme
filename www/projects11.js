/* Kendin Yap — 11. katalog: karşılaştırmada eksik çıkanlar (iç hesap mm) */
'use strict';

/** Geçmeli (birbirinin içinden geçen) düz parça işareti */
const GEC = { rot: { ax: 'x', deg: 0 }, cutAngle: 0 };
/** Eğimli panel sırası: d0'dan başlayarak n tahta, (y1,z1)-(y2,z2) hattının ön/üst yüzüne */
function lineSlabs(K, name, m, b, x, dx, y1, z1, y2, z2, off, d0, n, st, s, ex) {
  const Ln = Math.hypot(y2 - y1, z2 - z1), uy = (y2 - y1) / Ln, uz = (z2 - z1) / Ln, a = Math.atan2(uz, uy) * 180 / Math.PI;
  for (let i = 0; i < n; i++) { const d = d0 + i * st; K.parts.push(slab(name, m, x, dx, y1 + uy * d - uz * off, z1 + uz * d + uy * off, b, 20, a, s, { ex: ex || [0, -120, 60] })); }
  return { Ln, a };
}

PROJECTS.push(
/* ============================================================ BAHÇE */
{
  id: 'citali-cit', name: 'Çıtalı Bahçe Çiti', cat: 'Bahçe & Balkon', level: 2, time: '1 gün', src: 'populer',
  desc: 'Direk, kayıt ve sivri tahtalardan oluşan klasik çit. Bölme sayısını girince bütün malzeme hesaplanır.',
  tools: [...TAH, 'Su terazisi', 'İp ve kazık', 'Zemin burgusu ya da kürek'], extras: OUT,
  params: [pq('n', 'Bölme', 1, 6, 1, 2, 'adet'), pq('W', 'Bölme genişliği', 1200, 2000, 10, 1800), pq('H', 'Tahta boyu', 600, 1200, 10, 900), pq('g', 'Tahta aralığı', 20, 90, 5, 50)],
  build(p) {
    const { n, W, H, g } = p, K = kit(), k = 70, f = spread(W - k, 95, g);
    K.S('Direkler', 'İpi ger, direk yerlerini işaretle. Direkleri galvaniz pabuçla betona bağla, bir gün kurut.', [['Galvaniz direk pabucu 70 mm', n + 1], ['Hazır beton torbası 25 kg', (n + 1) * 2]]);
    for (let i = 0; i <= n; i++) K.P('Direk', L70, i * W, 0, 0, k, k, H + 130, null, { note: 'Tepesi pahlı kesilir' });
    K.S('Yatay kayıtlar', 'Her bölmeye altta ve üstte birer kayıt bağla. Eğimli yerde kayıtları basamaklı koy, tahtaları dik tut.', [['Galvaniz köşebent 90 mm', n * 4], [V.a440, n * 24]]);
    for (let i = 0; i < n; i++) [160, H - 110].forEach(z => K.P('Yatay kayıt', L45, i * W + k, 0, z, W - k, 45, 45, [0, 0, 80]));
    K.S('Çit tahtaları', `Bölme başına ${f.n} tahtayı ${cm(f.g)} aralıkla vidala. Üst uçları sivri ya da yuvarlak kes; alttan yere 5 cm boşluk kalsın.`, [[V.a440, n * f.n * 4]], { tip: 'Aralık genişliğinde bir takozun üstüne kanca çak; hem aralığı hem yüksekliği tutar.' });
    for (let i = 0; i < n; i++) f.at.forEach(a => K.P('Çit tahtası', A95, i * W + k + a, -20, 50, 95, 20, H, [0, -120, 0], { note: 'Üst uç sivri' }));
    K.w.push('Komşu sınırına ve yola bakan çitte belediye ve site kurallarına bakın.');
    return K.end();
  },
},
{
  id: 'konik-saksi', name: 'Aşağı Daralan Saksı', cat: 'Bahçe & Balkon', level: 2, time: '4 saat', src: 'populer',
  desc: 'İki yanı aşağı doğru daralan yüksek saksı. Kapı önünde çift olarak kullanılır.',
  tools: [...TAH, 'Açı ölçer'], extras: [...OUT, KECE],
  params: [pq('W', 'Üst genişlik', 380, 600, 10, 460), pq('b', 'Alt genişlik', 240, 420, 10, 320), pq('D', 'Derinlik', 300, 500, 10, 400), pq('r', 'Tahta sırası', 3, 5, 1, 4, 'sıra')],
  build(p) {
    const { W, D, r } = p, b = Math.min(p.b, W - 40), K = kit(), H = r * 140, s = (W - b) / 2 / H, deg = Math.round(Math.atan(s) * 180 / Math.PI), off = z => (H - z) * s;
    K.S('Eğik yanlar', `Yan panellerin alt ve üst kenarını ${deg}° kes. Tabanı aralarına bağla.`, [[V.a450, 8]]);
    K.SY('Eğik yan', KON, 20, D - 40, off(0) + 10, 0, 10, H, 18); K.SY('Eğik yan', KON, 20, D - 40, W - off(0) - 10, 0, W - 10, H, 18);
    K.P('Taban', KON, off(60) + 24, 20, 50, W - 2 * off(60) - 48, D - 40, 18, [0, 0, 160], { note: 'Uzun kenarlar açılı, Ø10 su delikleri' });
    K.S('Ön ve arka tahtalar', `Her sıranın iki ucunu ${deg}° açılı kes; verilen boy üst kenardır. Alttan yukarı diz.`, [[V.a440, r * 8]]);
    for (let i = 0; i < r; i++) [0, D - 20].forEach(y => { const a = off(i * 140), b = off((i + 1) * 140); K.parts.push(polyPart('Tahta ' + (i + 1) + '. sıra', T140, 'y', y, 20, [[a, i * 140], [W - a, i * 140], [W - b, (i + 1) * 140], [b, (i + 1) * 140]], 2, { ex: [0, y ? 130 : -130, 0], note: `Uçlar ${deg}° açılı` })); });
    K.S('Üst çerçeve', 'Üst kenara çıta çerçeve koy, içini keçeyle kapla. Dolu saksı dar tabanda dengesizdir; dibine çakıl koy.', [[V.a440, 12], [V.ayak, 4]]);
    [-15, D - 30].forEach(y => K.P('Uzun çerçeve', C45, -15, y, H, W + 30, 45, 20, [0, 0, 100])); [-15, W - 30].forEach(x => K.P('Kısa çerçeve', C45, x, 30, H, 45, D - 60, 20, [0, 0, 100]));
    if (H > b * 1.9) K.w.push('Saksı tabanına göre yüksek; rüzgarda devrilmesin diye duvara bağlayın.');
    return K.end();
  },
},
{
  id: 'dolapli-saksi-tezgahi', name: 'Dolaplı Saksı Tezgahı', cat: 'Bahçe & Balkon', level: 3, time: '1 gün', src: 'populer',
  desc: 'Bir yanı kapaklı dolap, bir yanı açık raflı bahçe tezgahı. Arka panoya el aletleri asılır.',
  tools: [...TAH, 'Daire testere + kılavuz'], extras: OUT,
  params: [pq('L', 'Uzunluk', 1000, 1600, 10, 1300), pq('D', 'Derinlik', 480, 650, 10, 550), pq('H', 'Yükseklik', 820, 920, 10, 880)],
  build(p) {
    const { L, D, H } = p, K = kit(), t = 18, z0 = 80, h = H - 20 - z0, m = Math.round(L * 0.52), f = spread(D + 40, 95, 4);
    K.S('Gövde', 'Alt tablayı ayak kadronlarına, yanları ve bölmeyi alt tablaya bağla.', [[V.a450, 36]]);
    [0, D - 45].forEach(y => K.P('Ayak kadronu', L45, 0, y, z0 - 45 - 35 + 35, L, 45, 45, [0, 0, -90]));
    K.P('Alt tabla', KON, 0, 0, z0, L, D, t); [0, m, L - t].forEach(x => K.P(x === m ? 'Orta bölme' : 'Yan', KON, x, 0, z0 + t, t, D, h - t, [x < m ? -140 : x > m ? 140 : 0, 0, 100]));
    K.S('Raflar ve arka pano', 'Açık göze iki, dolaba bir raf koy. Arka pano tezgahtan 50 cm yukarı uzar; delikli levha da kullanabilirsin.', [[V.a440, 46]]);
    [0.36, 0.68].forEach(q => K.P('Açık raf', KON, m + t, 0, z0 + h * q, L - m - 2 * t, D, t, [0, -220, 0])); K.P('Dolap rafı', KON, t, 20, z0 + h * 0.5, m - t, D - 20, t, [0, -220, 0]);
    K.P('Arka panel', KON, 0, D, z0, L, t, h, [0, 180, 0]); K.P('Üst pano', KON, 0, D, z0 + h, L, t, 520, [0, 180, 0]); [0, L - 45].forEach(x => K.P('Pano dikmesi', L45, x, D + t, z0, 45, 45, h + 520, [0, 260, 0]));
    K.S('Tezgah', `${f.n} tahtayı ${cm(f.g)} aralıkla vidala, önden 4 cm taşır.`, [[V.a440, f.n * 6]]);
    f.at.forEach(a => K.P('Tezgah tahtası', A95, -20, a - 40, H - 20, L + 40, 95, 20, [0, 0, 160]));
    const s = K.S('Kapaklar', 'İki kapağı dış mekan menteşesiyle tak, mandal koy. Alet kancalarını arka panoya diz, tezgahı duvara bağla.', [['Paslanmaz yaprak menteşe', 4], ['Mandal', 1], ['Alet kancası', 6], [V.lk, 2]]);
    plyDoors(K.parts, 0, m + t / 2, z0 + 2, h - 6, 2, s);
    return K.end();
  },
},
{
  id: 'buyuk-kulube', name: 'İkiz ya da Verandalı Köpek Kulübesi', cat: 'Bahçe & Balkon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Bir ya da iki köpek için yerden yüksek kulübe. Verandayı açarsan önüne gölgelik platform eklenir.',
  tools: [...TAH, 'Daire testere', 'Dekupaj testere'], extras: [...OUT, 'Bitümlü çatı örtüsü'],
  params: [pq('n', 'Oda', 1, 2, 1, 2, 'adet'), pq('w', 'Oda genişliği', 600, 1000, 10, 780), pq('D', 'Derinlik', 700, 1100, 10, 850), pq('H', 'Ön yükseklik', 700, 1000, 10, 820), { id: 'v', label: 'Veranda', type: 'bool', def: true }],
  build(p) {
    const { n, w, D, H, v } = p, K = kit(), t = 18, V0 = v ? 500 : 0, L = n * w + (n + 1) * t, zf = 120, hb = H - 100, cz = y => H - 100 * y / D, f = spread(Math.max(V0, 100), 95, 6);
    K.S('Zemin ızgarası', 'Kalas ızgarayı takozların üstüne terazile; köpek soğuk zemine değmez.', [[V.a570, 24]]);
    [-V0, D - 45].forEach(y => K.P('Uzun kalas', K95, 0, y, zf - 95, L, 45, 95)); [0, L / 2 - 22.5, L - 45].forEach(x => K.P('Kısa kalas', K95, x, -V0 + 45, zf - 95, 45, D + V0 - 90, 95));
    K.P('Taban', KON, 0, 0, zf, L, D, t, [0, 0, 120]); if (v) f.at.forEach(a => K.P('Veranda tahtası', A95, 0, -V0 + a, zf, L, 95, 20, [0, 0, 120]));
    K.S('Duvarlar', 'Ön duvara her oda için kapı deliği kes: genişlik köpeğin omuzundan 5–8 cm fazla, eşik 8 cm yüksek. Kapıyı ortaya değil yana aç; içeride rüzgar almaz köşe kalır.', [[V.a440, 50]]);
    const zw = zf + t;
    for (let i = 0; i <= n; i++) K.parts.push(slopeTop(i && i < n ? 'Ara duvar' : 'Yan duvar', KON, [i * (w + t), t, zw, t, D - 2 * t], cz, 2, { ex: [i ? (i < n ? 0 : 160) : -160, 0, i && i < n ? 120 : 0], note: 'Üst kenar çatı eğiminde kesilir' }));
    K.P('Ön duvar', KON, 0, 0, zw, L, t, Math.floor(cz(t)) - zw, [0, -160, 0], { note: `${n} kapı deliği kesilir` }); K.P('Arka duvar', KON, 0, D - t, zw, L, t, hb - zw, [0, 160, 0]);
    if (v) { K.S('Veranda direkleri', 'İki direği ve üst kayıtı bağla.', [[V.a570, 8]]); [20, L - 65].forEach(x => K.P('Veranda direği', L45, x, -V0 + 20, zf + 20, 45, 45, Math.floor(cz(65 - V0)) - 65 - zf)); K.P('Veranda kaydı', L45, 20, -V0 + 20, Math.floor(cz(65 - V0)) - 45, L - 40, 45, 45, [0, 0, 90]); }
    const s = K.S('Çatı', 'Çatıyı arkadan menteşele; açılınca içi kolay temizlenir. Üstünü bitümlü örtüyle kapla.', [['Paslanmaz yaprak menteşe', 3], [V.a440, 16]]);
    const np = L + 100 > 1190 ? 2 : 1;
    for (let i = 0; i < np; i++) K.parts.push(roofPanel('Çatı paneli', KON, -50 + i * (L + 100) / np, (L + 100) / np, -V0, cz(-V0), D, hb, 80, 80, t, s, { ex: [0, 0, 200] }));
    K.w.push('İçini boyamayın; dışına su bazlı koruyucu sürüp en az bir hafta havalandırın.');
    return K.end();
  },
},
{
  id: 'tek-yanli-piknik', name: 'Tek Yanlı Piknik Masası', cat: 'Bahçe & Balkon', level: 2, time: '6 saat', src: 'populer',
  desc: 'Bankı tek tarafında olan dar masa. Balkon kenarı ya da duvar dibi için; çalışma masası gibi kullanılır.',
  tools: [...TAH, 'Açı ölçer', 'Somun anahtarı'], extras: OUT,
  params: [pq('L', 'Uzunluk', 1000, 1700, 10, 1400), pq('H', 'Masa yüksekliği', 720, 770, 10, 750)],
  build(p) {
    const { L, H } = p, K = kit(), n = 4, zt = H - 20, xs = [120, L - 210];
    K.S('Yan iskeletler', 'Her iskelette bir masa kolu, bir oturak kolu ve iki eğik ayak var. Birleşimleri cıvatayla sık.', [['Bijon cıvata M10×110 + somun', 16]]);
    xs.forEach(x => {
      K.P('Masa kolu', K95, x + 45, 0, zt - 95, 45, 575, 95); K.P('Oturak kolu', K95, x + 45, 150, 335, 45, 900, 95);
      K.SX('Ön ayak', K95, x, 45, 110, 0, 210, zt - 5, 95); K.SX('Arka ayak', K95, x, 45, 960, 0, 480, zt - 5, 95);
    });
    K.S('Boy bağlantıları', 'İki iskeleti üstte ve oturak kolunun altında boy kalaslarıyla bağla, çaprazla sağlamlaştır.', [[V.a570, 12]]);
    K.P('Boy kalası', K95, xs[0] + 45, 270, 240, xs[1] - xs[0] + 45, 45, 95, [0, -140, 0]); K.P('Üst boy kalası', K95, xs[0] + 90, 265, zt - 95, xs[1] - xs[0] - 45, 45, 95, [0, 0, 100]);
    K.S('Masa ve oturak', 'Masaya dört, oturağa iki tahta vidala.', [[V.a450, 24]]);
    for (let i = 0; i < n; i++) K.P('Masa tahtası', T140, 0, i * 145, zt, L, 140, 20, [0, 0, 140]); [760, 905].forEach(y => K.P('Oturak tahtası', T140, 0, y, 430, L, 140, 20, [0, 0, 180]));
    K.S('Sabitle', 'Kenarları yuvarlat, koruyucu sür. Oturan kişi banka yüklenince devrilmesin diye masa tarafını zemine ya da duvara bağla.', [[V.lk, 2], [V.ayak, 4]]);
    K.w.push('Tek yana yük biner; sabitlemeden kullanmayın.');
    return K.end();
  },
},
{
  id: 'askili-saksi-banki', name: 'Askılı Saksı Bankı', cat: 'Bahçe & Balkon', level: 1, time: '3 saat', src: 'populer',
  desc: 'Altında latalı saksı sehpası, arkasında sarkan çiçek için direği olan stand.',
  tools: TAH, extras: OUT,
  params: [pq('L', 'Uzunluk', 450, 900, 10, 600), pq('D', 'Derinlik', 350, 500, 10, 400), pq('H', 'Direk yüksekliği', 1000, 1500, 10, 1300)],
  build(p) {
    const { L, D, H } = p, K = kit(), h = 220, f = spread(L, 95, 10), xm = L / 2 - 35;
    K.S('Alçak sehpa', 'Dört ayağı iki uzun ve iki kısa kuşakla bağla.', [[V.a450, 16]]);
    CORN(L, D, 45, 0).forEach(([x, y]) => K.P('Ayak', L45, x, y, 0, 45, 45, h - 20)); [0, D - 20].forEach(y => K.P('Uzun kuşak', A95, 45, y, h - 115, L - 90, 20, 95, [0, y ? 110 : -110, 0])); [0, L - 20].forEach(x => K.P('Kısa kuşak', A95, x, 45, h - 115, 20, D - 90, 95, [x ? 110 : -110, 0, 0]));
    K.S('Direk ve kol', 'Direği arka kuşağın dışına üç cıvatayla bağla. Öne uzanan kolu çaprazla destekle.', [['Bijon cıvata M8×120 + somun', 3], [V.a570, 6], ['Kapalı kanca', 1]]);
    K.P('Direk', L70, xm, D, 0, 70, 70, H, [0, 130, 0]); K.P('Kol', L45, xm + 12, D - 260, H - 110, 45, 260, 45, [0, -100, 0]); K.SX('Kol çaprazı', C45, xm + 25, 20, D - 180, H - 125, D - 5, H - 290, 45, { ex: [0, -100, 0] });
    K.S('Latalar', 'Lataları kuşakların üstüne diz. Ağır saksıyı sehpaya koy; direkteki saksıyı bu dengeler.', [[V.a440, f.n * 4]]);
    f.at.forEach(a => K.P('Lata', A95, a, 0, h - 20, 95, D, 20, [0, 0, 110]));
    K.w.push('Sehpa boşken direğe saksı asmayın; öne devrilir.');
    return K.end();
  },
},
{
  id: 'palet-sehpa', name: 'Palet Tahtasından Raflı Sehpa', cat: 'Bahçe & Balkon', level: 1, time: '3 saat', src: 'populer',
  desc: 'Yanları aralıklı tahta kaplı, iki raflı balkon sehpası. Sökülmüş palet tahtasıyla da yapılır.',
  tools: TAH, extras: OUT,
  params: [pq('L', 'Uzunluk', 500, 900, 10, 650), pq('D', 'Derinlik', 300, 500, 10, 400), pq('H', 'Yükseklik', 650, 950, 10, 800)],
  build(p) {
    const { L, D, H } = p, K = kit(), n = Math.floor((H - 20) / 125), st = (H - 20 - 95) / (n - 1);
    K.S('Yanlar', `Her yanda iki dikmeye ${n} tahtayı ${cm(st - 95)} aralıkla vidala.`, [[V.a440, n * 8]]);
    [20, L - 65].forEach(x => [0, D - 45].forEach(y => K.P('Dikme', L45, x, y, 0, 45, 45, H - 20))); for (let i = 0; i < n; i++) [0, L - 20].forEach(x => K.P('Yan tahta', A95, x, 0, i * st, 20, D, 95, [x ? 120 : -120, 0, 0]));
    K.S('Raflar', 'İki rafın taşıyıcı çıtalarını dikmelere bağla, rafları oturt.', [[V.a440, 24]]);
    [0.18, 0.56].forEach(q => { const z = H * q; [0, D - 20].forEach(y => K.P('Raf taşıyıcı', C45, 65, y, z, L - 130, 20, 45)); K.P('Raf', KON, 65, 0, z + 45, L - 130, D, 18, [0, -200, 0]); });
    const f = spread(D + 20, 95, 5);
    K.S('Üst tabla', 'Üst tahtaları dikmelere ve yan tahtalara vidala. Palet kullanıyorsan üzerinde HT damgası olanı seç; MB damgalı palet ilaçlıdır, kullanma.', [[V.a440, f.n * 4]]);
    f.at.forEach(a => K.P('Üst tahta', A95, -10, a - 10, H - 20, L + 20, 95, 20, [0, 0, 130]));
    return K.end();
  },
},
{
  id: 'gecmeli-sehpa', name: 'Vidasız Geçmeli Sehpa', cat: 'Bahçe & Balkon', level: 2, time: '3 saat', src: 'populer',
  desc: 'İki panelin yarıklardan birbirine geçtiği, sökülüp düz kalan yuvarlak sehpa. Vida ve tutkal yok.',
  tools: [...BASE_TOOLS, 'Dekupaj testere ya da freze', 'Törpü'], extras: ['Dış cephe vernik ya da yağ'],
  params: [pq('S', 'Tabla çapı', 450, 800, 10, 600), pq('H', 'Yükseklik', 350, 500, 10, 420)],
  build(p) {
    const { S, H } = p, K = kit(), w = Math.round(S * 0.72), c = S / 2, h = H - 18;
    K.S('Ayak panelleri', `İki eş panel kes. Birine üstten, diğerine alttan, ortadan ${cm(h / 2)} derinlikte 18,5 mm yarık aç. Altlarını kemer gibi oyarsan dört noktaya basar.`, [], { tip: 'Yarığı dar kes, törpüyle alıştır; gevşek geçme sallanır.' });
    K.P('Ayak paneli (üst yarık)', KON, c - w / 2, c - 9, 0, w, 18, h, [0, 0, -60], Object.assign({ note: 'Üstten yarık' }, GEC)); K.P('Ayak paneli (alt yarık)', KON, c - 9, c - w / 2, 0, 18, w, h, [0, 0, 160], Object.assign({ note: 'Alttan yarık' }, GEC));
    K.S('Tabla', 'Tablanın altına artı şeklinde dört kısa çıta bağla; ayaklar çıtaların arasına oturur, tabla kaymaz.', [[V.s416, 8]]);
    K.P('Tabla', KON, 0, 0, h, S, S, 18, [0, 0, 160], { note: 'Daire kesilir' }); [[c + 12, c + 12], [c - 32, c + 12], [c + 12, c - 72], [c - 32, c - 72]].forEach(([x, y]) => K.P('Kilit çıtası', C45, x, y, h - 45, 20, 60, 45, [0, 0, 120]));
    K.S('Son işlem', 'Kontrplağın kesik kenarlarına fazladan iki kat vernik sür; su buradan girer.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'ucgen-oyun-evi', name: 'Üçgen Bahçe Oyun Evi', cat: 'Bahçe & Balkon', level: 3, time: '2 gün', src: 'populer',
  desc: 'Çatısı yere kadar inen, önü açık A biçimli oyun ve okuma evi. Yere oturur, yüksekte alanı yoktur.',
  tools: [...TAH, 'Açı ölçer', 'Su terazisi'], extras: ['Çocuklara uygun su bazlı boya', 'Bitümlü çatı örtüsü', 'Beton plaka 30×30'],
  params: [pq('W', 'Taban genişliği', 1400, 2000, 10, 1700), pq('D', 'Derinlik', 1000, 1600, 10, 1300), pq('H', 'Tepe yüksekliği', 1500, 1900, 10, 1700)],
  build(p) {
    const { W, D, H } = p, K = kit(), k = 45, z0 = 95 + 18, h = H - z0, al = Math.atan(W / 2 / h), ny = Math.ceil((D - k) / 650);
    K.S('Döşeme', 'Kalas ızgarayı beton plakalara terazile, döşemeyi vidala.', [[V.a570, 20], [V.a440, 30]]);
    [0, D - k].forEach(y => K.P('Uzun kalas', K95, 0, y, 0, W, k, 95)); for (let i = 0; i <= 4; i++) K.P('Ara kalas', K95, i * (W - k) / 4, k, 0, k, D - 2 * k, 95);
    [0, W / 2].forEach(x => K.P('Döşeme', KON, x, 0, 95, W / 2, D, 18, [0, 0, 110]));
    K.S('A çerçeveler', `${ny + 1} adet A çerçeveyi yerde hazırla: tepe cıvatalı, 2/3 yükseklikte yatay kuşaklı. Döşemeye köşebentle dik.`, [['Bijon cıvata M8×110 + somun', ny + 1], [V.a570, (ny + 1) * 6], [V.lk, (ny + 1) * 2]]);
    for (let i = 0; i <= ny; i++) { const y = i * (D - k) / ny; K.SY('Mertek', L45, y, k, k / 2, z0, W / 2, H - 25, k); K.SY('Mertek', L45, y, k, W - k / 2, z0, W / 2, H - 25, k); const zq = z0 + h * 0.72, half = (W / 2 - k / 2) * (H - 25 - zq - 22) / (H - 25 - z0) + 15; K.P('Yatay kuşak', C45, W / 2 - half, i ? y - 20 : y + k, zq, 2 * half, 20, 45, [0, 0, 80]); }
    const ux = W / 2 - k / 2, uz = H - 25 - z0, uL = Math.hypot(ux, uz), px = k / 2 - uz / uL * 31.5 - ux / uL * 30, pz = z0 + ux / uL * 31.5 - uz / uL * 30, pt = pz + (W / 2 - px) * uz / ux;
    const np = Math.ceil((D + 120) / 1190), s = K.S('Çatı panelleri', 'Panelleri merteklerin dışına vidala, tepeyi sac ya da örtüyle kapat. Üstünü bitümlü örtüyle kapla.', [[V.a450, 48]]);
    for (let q = 0; q < np; q++) { const dy = (D + 120) / np, y = -60 + q * dy; [[px, -1], [W - px, 1]].forEach(([x, e]) => K.SY('Çatı paneli', KON, y, dy, x, pz, W / 2, pt, 18, { ex: [e * 140, 0, 90], cutAngle: Math.round(al * 180 / Math.PI) })); }
    const nr = Math.floor((h * 0.86) / 145);
    K.S('Arka duvar', `${nr} sıra tahtayı alttan yukarı diz, uçları çatı açısında kes. Bir sırayı atlarsan pencere olur; içerisi dışarıdan görülsün.`, [[V.a440, nr * 6]], { yaw: 145 });
    for (let i = 0; i < nr; i++) { const zz = z0 + i * 145, hf = z => (W / 2) * (H - z) / h - 10, a = hf(zz), b = hf(zz + 140); if (b > 30 && i !== Math.floor(nr / 2)) K.parts.push(polyPart('Arka tahta ' + (i + 1), T140, 'y', D, 20, [[W / 2 - a, zz], [W / 2 + a, zz], [W / 2 + b, zz + 140], [W / 2 - b, zz + 140]], K.steps.length, { ex: [0, 140, 0], note: 'Uçlar çatı açısında' })); }
    K.S('Son işlem', 'Bütün kenarları yuvarlat, vida ucu bırakma. Dört köşeden zemine bağla.', [['Zemin kazığı 40 cm', 4]]);
    K.w.push('Çatısına tırmanmaya izin vermeyin; eğimli yüzey kaygandır.');
    return K.end();
  },
},
{
  id: 'acik-barinak', name: 'Önü Açık Çocuk Barınağı', cat: 'Bahçe & Balkon', level: 3, time: '2 gün', src: 'populer',
  desc: 'Beşik çatılı, önünde platformu olan açık oyun ve dinlenme köşesi. İçerisi hep görünür.',
  tools: [...TAH, 'Daire testere', 'Açı ölçer', 'Su terazisi'], extras: ['Çocuklara uygun su bazlı boya', 'Bitümlü çatı örtüsü', 'Beton plaka 30×30'],
  params: [pq('W', 'Genişlik', 1200, 1800, 10, 1500), pq('D', 'Kapalı derinlik', 800, 1150, 10, 1000), pq('h', 'Duvar yüksekliği', 800, 1150, 10, 950), pq('P', 'Ön platform', 300, 700, 10, 500)],
  build(p) {
    const { W, D, h, P } = p, K = kit(), k = 45, z0 = 95, T0 = D + P, a = 40 * Math.PI / 180, ta = Math.tan(a), f = spread(T0, 140, 5), t = 18, zw = z0 + 20;
    K.S('Platform', 'Kalas ızgarayı terazile, döşeme tahtalarını 5 mm aralıkla vidala.', [[V.a570, 24], [V.a450, f.n * 10]]);
    [-P, D - k].forEach(y => K.P('Uzun kalas', K95, 0, y, 0, W, k, 95)); for (let i = 0; i <= 4; i++) K.P('Ara kalas', K95, i * (W - k) / 4, -P + k, 0, k, T0 - 2 * k, 95); f.at.forEach(b => K.P('Döşeme tahtası', T140, 0, -P + b, z0, W, 140, 20, [0, 0, 120]));
    K.S('İskelet', 'Dört dikme, üst kuşaklar ve arka orta dikmeyle iskeleti kur.', [[V.a570, 20], [V.lk, 5]]);
    [0, W - k].forEach(x => { [0, D - k].forEach(y => K.P('Dikme', L45, x, y, zw, k, k, h - k)); K.P('Yan kuşak', L45, x, 0, zw + h - k, k, D, k, [0, 0, 90]); }); K.P('Arka kuşak', L45, k, D - k, zw + h - k, W - 2 * k, k, k, [0, 0, 90]);
    const zt = zw + h + W / 2 * ta;
    K.P('Arka orta dikme', L45, W / 2 - k / 2, D - k, zw + h, k, k, W / 2 * ta - 60, [0, 0, 130]);
    K.S('Duvarlar', 'Yan ve arka panelleri dıştan vidala. Arka üçgeni iki parça hâlinde, çatı açısında kes.', [[V.a440, 60]]);
    [-t, W].forEach(x => K.parts.push(polyPart('Yan duvar', KON, 'y', 0, D, [[x, zw], [x + t, zw], [x + t, zw + h - (x < 0 ? 0 : t * ta)], [x, zw + h - (x < 0 ? t * ta : 0)]], 3, { ex: [x < 0 ? -160 : 160, 0, 0], note: 'Üst kenar 40° pahlı' }))); [0, W / 2].forEach(x => K.P('Arka duvar', KON, x, D, zw, W / 2, t, h, [0, 160, 0]));
    const off = 9 / Math.cos(a), nq = 3; for (let i = 0; i < nq; i++) { const zz = zw + h + i * 145, a = (zt - zz) / ta, b = (zt - zz - 140) / ta; if (b > 30) K.parts.push(polyPart('Arka alın tahtası ' + (i + 1), T140, 'y', D, 20, [[W / 2 - a, zz], [W / 2 + a, zz], [W / 2 + b, zz + 140], [W / 2 - b, zz + 140]], K.steps.length, { ex: [0, 160, 0], note: 'Uçlar 40° açılı' })); }
    K.S('Çatı', 'Mahya kaydını orta dikmeye ve öndeki alın üçgenine bağla, çatı panellerini vidala. Örtüyle kapla.', [[V.a450, 36], [V.lk, 4]]);
    K.P('Mahya', K95, W / 2 - 22.5, 0, zt - 115, 45, D - k - 2, 95, [0, 0, 160]); [k, W / 2 + 22.5].forEach((x, i) => K.P('Ön bağ', C45, k, i ? 20 : 0, zw + h - k, W - 2 * k, 20, 45, [0, -120, 0]));
    [0, 1].forEach(q => { const dy = (D + 160) / 2, y = -80 + q * dy; K.SY('Çatı paneli', KON, y, dy, -90, zw + h - 90 * ta + off, W / 2, zt + off, t, { ex: [-120, 0, 140], cutAngle: 50 }); K.SY('Çatı paneli', KON, y, dy, W + 90, zw + h - 90 * ta + off, W / 2, zt + off, t, { ex: [120, 0, 140], cutAngle: 50 }); });
    K.S('Son işlem', 'Kenarları en az 5 mm yuvarlat, dört köşeden zemine bağla.', [['Zemin kazığı 40 cm', 4]]);
    K.w.push('Çatısına çıkılmaz; tırmanmayı kolaylaştıracak eşyayı yanına koymayın.');
    return K.end();
  },
},
{
  id: 'cocuk-bahce-koltugu', name: 'Çocuk Bahçe Koltuğu', cat: 'Çocuk Odası', level: 2, time: '4 saat', src: 'populer',
  desc: 'Yatık sırtlı, geniş kolçaklı küçük bahçe koltuğu. 3–8 yaş boyuna göre.',
  tools: [...TAH, 'Açı ölçer'], extras: ['Çocuklara uygun su bazlı koruyucu', 'Galvaniz vida'],
  params: [pq('W', 'Oturma genişliği', 330, 450, 10, 380), pq('za', 'Kolçak yüksekliği', 300, 380, 10, 340)],
  build(p) {
    const { W, za } = p, K = kit(), k = 45, L = W + 2 * k, y1 = 20, z1 = za - 140, y2 = 580, z2 = 45;
    const Lc = Math.hypot(y2 - y1, z2 - z1), cs = (y2 - y1) / Lc, sn = (z2 - z1) / Lc, at = (s, h) => [y1 + cs * s - sn * h, z1 + sn * s + cs * h], eg = Math.atan2(sn, cs) * 180 / Math.PI;
    const sB = 413, hm = (za - 45 - z1 - sn * (sB + 20)) / cs, ya = Math.round(at(sB + 20, hm)[0]) - 22, hs = 47.5 + 240;
    K.S('Yanlar', 'Ayakları eğik oturak taşıyıcısının dışına bağla; taşıyıcının arka ucunu yere düz basacak şekilde kes. İki yan birbirinin aynası olsun.', [[V.a450, 12]]);
    [0, L - k].forEach(x => { K.P('Ön ayak', L45, x, 60, 0, k, k, za - 20); K.P('Arka ayak', L45, x, ya, 0, k, k, za - 20); });
    [k, L - k - 20].forEach(x => K.SX('Oturak taşıyıcı', A95, x, 20, y1, z1, y2, z2, 95, { bos: 'u' }));
    const s = K.S('Oturak', 'Oturak tahtalarını taşıyıcılara vidala, ön kenarı yuvarlat.', [[V.a440, 16]]);
    lineSlabs(K, 'Oturak tahtası', A95, 95, k, W, y1, z1, y2, z2, 57.5, 50, 4, 101, s, [0, 0, 120]);
    const s2 = K.S('Sırtlık', `Alt kaydı taşıyıcıların üstüne, orta kaydı arka ayakların arasına vidala. Sırt tahtalarını oturağa dik (${Math.round(-eg)}° geriye yatık) olarak kayıtların önüne diz, üst kaydı arkadan bağla. Üst köşeleri yay gibi kes.`, [[V.a440, 28]]);
    [['Alt sırt kaydı', 47.5 + 22.5], ['Orta sırt kaydı', hm], ['Üst sırt kaydı', 47.5 + 480 - 80]].forEach(([n, h]) => { const [cy, cz] = at(sB + 20, h); K.parts.push(slab(n, C45, k, W, cy, cz, 45, 20, eg + 90, s2, { ex: [0, 100, 0] })); });
    const f = spread(W - 10, 95, 8); f.at.forEach(a => { const [cy, cz] = at(sB, hs); K.parts.push(slab('Sırt tahtası', A95, k + 5 + a, 95, cy, cz, 480, 20, eg + 90, s2, { ex: [0, -100, 60], note: 'Üst uç yuvarlatılır' })); });
    K.S('Kolçaklar', 'Kolçakları ayakların üstüne vidala. Bütün köşeleri en az 1 cm yuvarlat, kıymık bırakma.', [[V.a450, 8], [V.ayak, 4]]);
    [-50, L - k].forEach(x => K.P('Kolçak', A95, x, 30, za - 20, 95, ya + 25, 20, [0, 0, 100]));
    return K.end();
  },
},
/* ============================================================ ATÖLYE */
{
  id: 'montaj-tezgahi', name: 'Dolaplı Çekmeceli Montaj Tezgahı', cat: 'Atölye', level: 3, time: '2 gün', src: 'populer',
  desc: 'Bir yanı kapaklı dolap, bir yanı üç çekmece olan tezgah. Çevresinde dolaşılan ada tezgah olarak kullanılır.',
  tools: [...TLV, 'Daire testere + kılavuz'], extras: [TK, 'Tabla için yağ'],
  params: [pq('L', 'Uzunluk', 1100, 1800, 10, 1400), pq('D', 'Derinlik', 600, 850, 10, 700), pq('H', 'Yükseklik', 820, 920, 10, 870)],
  build(p) {
    const { L, D, H } = p, K = kit(), t = 18, zc = 100, zt = H - 36, z0 = zc + t, h = zt - z0, m = Math.round(L * 0.5), iw = L - m - 2 * t;
    K.S('Gövde', 'Alt tablayı kalaslarla güçlendir, yan, bölme ve arkayı bağla. Taşıyıcı gövde kontrplaktır, çekmeceler MDF-Lam.', [[V.a450, 50], ['Frenli döner tekerlek 100 mm', 4], [V.a440, 16]]);
    K.P('Alt tabla', KON, 0, 0, zc, L, D, t); [40, D - 135].forEach(y => K.P('Alt kalas', K95, 0, y, zc - 45, L, 95, 45, [0, 0, -90]));
    [0, m, L - t].forEach(x => K.P(x === m ? 'Bölme' : 'Yan', KON, x, 0, z0, t, D - t, h, [x < m ? -150 : x > m ? 150 : 0, 0, 80])); K.P('Arka', KON, 0, D - t, z0, L, t, h, [0, 170, 0]);
    K.S('Dolap rafı', 'Dolap gözüne bir raf koy.', [[V.a440, 8]]); K.P('Dolap rafı', KON, t, 20, z0 + h * 0.5, m - t, D - t - 20, t, [0, -240, 0]);
    const a = K.S('Çekmece kutuları', '', []), b = K.S('Raylar ve klapalar', '', []); const fh = Math.floor((h - 12) / 3) - 3; let d; for (let i = 0; i < 3; i++) d = addDrawer(K.parts, { x0: m + t, iw, zf: z0 + 3 + i * (fh + 3), fh, D: D - t, sBox: a, sFront: b });
    K.steps[a - 1].text = `3 kutu, her biri ${cm(d.bw)} × ${cm(d.Ls)} × ${cm(d.bh)}. Tabanı alttan çak.`; K.steps[a - 1].hw = [[V.s450, 24], [V.civi, 48]];
    K.steps[b - 1].text = 'Ağır takım için en az 45 kg taşıyan ray seç, yandan bağla. Dolu çekmecelerin ikisini birden açma; tezgah öne devrilebilir.'; K.steps[b - 1].hw = [[`Ağır yük çekmece rayı ${cm(d.Ls)} (çift)`, 3], [V.s416, 48], [V.kulp, 3]];
    const s = K.S('Tabla ve kapaklar', 'İki kat kontrplağı tutkalla, önden ve yandan 3 cm taşır; işkence tutunur. Kapakları tak.', [[V.a450, 24], ['Kapak menteşesi 35 mm (yaylı)', 4], [V.s416, 16], [V.kulp, 2]]);
    [0, 18].forEach(z => K.P('Tabla katı', KON, -30, -30, zt + z, L + 60, D + 60, 18, [0, 0, 150 + z * 4])); plyDoors(K.parts, 0, m + 9, z0 + 2, h - 6, 2, s);
    return K.end();
  },
},
{
  id: 'cekmeceli-gonye-tezgahi', name: 'Çekmeceli Gönye Testere Tezgahı', cat: 'Atölye', level: 3, time: '2 gün', src: 'populer',
  desc: 'Ortasında gönye testere yuvası, iki yanında çekmece kuleleri olan duvar tezgahı.',
  tools: [...TLV, 'Daire testere + kılavuz', 'Su terazisi'], extras: [TK],
  params: [pq('L', 'Uzunluk', 1800, 2600, 10, 2200), pq('D', 'Derinlik', 550, 700, 10, 620), pq('H', 'Yükseklik', 860, 950, 10, 900), pq('sw', 'Testere yuvası', 600, 900, 10, 750), pq('hs', 'Testere tabla yüksekliği', 70, 140, 5, 100)],
  build(p) {
    const { L, D, H, sw, hs } = p, K = kit(), t = 18, B = 80, w = (L - sw) / 2, h = H - t - B, iw = w - 2 * t, zp = H - hs - t;
    K.S('İki çekmece kulesi', `Her kule ${cm(w)} genişliğinde. Yanları, alt tablayı ve arkayı bağla.`, [[V.a450, 44]]);
    [0, w + sw].forEach(x => { [x, x + w - t].forEach(q => K.P('Kule yanı', KON, q, 0, B, t, D - t, h, [q > x ? 120 : -120, 0, 0])); K.P('Kule tabanı', KON, x + t, 0, B, iw, D - t, t); K.P('Kule arkası', KON, x, D - t, B, w, t, h, [0, 150, 0]); K.P('Baza', KON, x, 40, 0, w, t, B, [0, -100, 0]); K.P('Arka baza', KON, x, D - 80, 0, w, t, B, [0, 100, 0]); });
    K.S('Testere platformu', `Platformu yerden ${cm(zp + t)} yüksekliğe koy; testerenin tablası yan tezgahlarla aynı hizaya gelir. Kendi testerenin tabla yüksekliğini ölçüp gir.`, [[V.a450, 12], ['Testere sabitleme cıvatası M8', 4]]);
    K.P('Testere platformu', KON, w, 0, zp, sw, D, t, [0, 0, 160]); K.P('Platform ön kuşağı', K95, w, 0, zp - 95, sw, 45, 95, [0, -130, 0]); K.P('Platform arka kuşağı', K95, w, D - 45, zp - 95, sw, 45, 95, [0, 130, 0]);
    const a = K.S('Çekmece kutuları', '', []), b = K.S('Raylar ve klapalar', '', []); const fh = Math.floor((h - t - 10) / 4) - 3; let d; [0, w + sw].forEach(x => { for (let i = 0; i < 4; i++) d = addDrawer(K.parts, { x0: x + t, iw, zf: B + t + 3 + i * (fh + 3), fh, D: D - t, sBox: a, sFront: b }); });
    K.steps[a - 1].text = `8 kutu, her biri ${cm(d.bw)} × ${cm(d.Ls)} × ${cm(d.bh)}. Tabanı alttan çak.`; K.steps[a - 1].hw = [[V.s450, 64], [V.civi, 130]]; K.steps[b - 1].text = 'Rayları yandan bağla, klapaları içeriden vidala.'; K.steps[b - 1].hw = [[`Teleskopik çekmece rayı ${cm(d.Ls)} (çift)`, 8], [V.s416, 128], [V.kulp, 8]];
    K.S('Tablalar', 'Yan tablaları bağla, tezgahı duvara sabitle. Testerenin arkasında kolun geriye gidebileceği kadar boşluk bırak, siper ve durdurucu rayını yan tablalara tak.', [[V.a450, 24], [V.lk, 4], ['Durdurucu rayı (metre)', 2]]);
    [0, w + sw].forEach(x => K.P('Yan tabla', KON, x, 0, H - t, w, D, t, [0, 0, 180]));
    return K.end();
  },
},
{
  id: 'iskence-tezgahi', name: 'İşkence Raflı Tekerlekli Tezgah', cat: 'Atölye', level: 2, time: '6 saat', src: 'populer',
  desc: 'İki ucunda işkenceler asılan küçük tekerlekli montaj tezgahı. Yapıştırırken aradığın işkence elinin altında olur.',
  tools: TAH, extras: [TK],
  params: [pq('L', 'Uzunluk', 800, 1300, 10, 1000), pq('Wd', 'Derinlik', 500, 700, 10, 600), pq('H', 'Yükseklik', 820, 920, 10, 870)],
  build(p) {
    const zc = 100, r = tableFrame(p, { legMat: L70, k: 70, i: 90, shelves: [160], casterH: zc, finish: 'Frenli tekerlekleri ayakların altına bağla, tablaya yağ sür. Tutkal damlasın diye üstüne mumlu kağıt ser.', finishHw: [['Frenli döner tekerlek 75 mm', 4], [V.a440, 16]] }), { L, Wd, H } = p, n = r.steps.length;
    r.steps.splice(n - 1, 0, { title: 'İşkence askıları', text: 'İki uçta ayakların dışına ikişer çıta bağla. Üstteki çıtaya işkencenin çenesi asılır, alttaki sallanmasını önler.', hw: [[V.a450, 16]] });
    [70, L - 90].forEach(x => [H - 190, 420].forEach(z => r.parts.push(part('Askı çıtası', C45, [x, 90, z, 20, Wd - 180, 45], n, { ex: [x < 100 ? -120 : 120, 0, 0] }))));
    return r;
  },
},
{
  id: 'a-kereste-arabasi', name: 'A Biçimli Kereste Arabası', cat: 'Atölye', level: 3, time: '1 gün', src: 'populer',
  desc: 'İki yanında kademeli kolları, altında kısa parça gözü olan tekerlekli kereste askısı.',
  tools: [...TAH, 'Açı ölçer', 'Somun anahtarı'], extras: [TK],
  params: [pq('L', 'Uzunluk', 1200, 2000, 10, 1600), pq('H', 'Yükseklik', 1300, 1700, 10, 1500), pq('n', 'Kol katı', 2, 4, 1, 3, 'adet')],
  build(p) {
    const { L, H, n } = p, K = kit(), D = 800, k = 45, zc = 130, z0 = zc + 95, yT = 300, at = z => 60 + (yT - 60) * (z - z0) / (H - 95 - z0), xs = [0, L / 2 - k / 2, L - k];
    K.S('Taban', 'Kalas çerçeveyi üç enine kalasla kur, altına ağır yük tekerleği bağla. Bütün yük buradan geçer.', [['Bijon cıvata M10×140 + somun', 12], ['Frenli döner tekerlek 125 mm (100 kg)', 6], ['Bijon cıvata M8×60 + somun', 24]]);
    [0, D - k].forEach(y => K.P('Boy kalası', K95, 0, y, zc, L, k, 95)); xs.forEach(x => K.P('Enine kalas', K95, x, k, zc, k, D - 2 * k, 95));
    K.S('A çerçeveler', 'Üç çift eğik dikmeyi tabana cıvatala, her çifti üst bağla yandan birleştir. Tepe kalasını üst bağların üstüne oturtup köşebentle bağla.', [['Bijon cıvata M10×110 + somun', 12], [V.lk, 6]]);
    xs.forEach(x => { K.SX('Eğik dikme', K95, x, k, 60, z0, yT, H - 95, 95); K.SX('Eğik dikme', K95, x, k, D - 60, z0, D - yT, H - 95, 95); K.P('Üst bağ', K95, x + k > L - 1 ? x - k : x + k, yT - 80, H - 190, k, D - 2 * yT + 160, 95, [0, 0, 60]); }); K.P('Tepe kalası', K95, 0, D / 2 - 22.5, H - 95, L, k, 95, [0, 0, 130]);
    K.S('Kollar', `Her dikmeye ${n} kol bağla, uçları 1,5 cm yukarı baksın; tahta dışarı kaymaz. Her kolu iki cıvatayla tuttur.`, [['Bijon cıvata M8×110 + somun', n * 12]]);
    const g = (H - 95 - z0 - 430) / Math.max(1, n - 1); for (let i = 0; i < n; i++) { const z = z0 + 260 + i * g, y = at(z); xs.forEach(x => { const xx = x + k > L - 1 ? x - k : x + k; K.P('Kol', L45, xx, y - 260, z, k, 380, k, [0, -130, 0], { rot: { ax: 'x', deg: -2 }, cutAngle: 0 }); K.P('Kol', L45, xx, D - y - 120, z, k, 380, k, [0, 130, 0], { rot: { ax: 'x', deg: 2 }, cutAngle: 0 }); }); }
    K.S('Kısa parça gözü', 'Tabana kontrplak koy, iki uzun kenara dudak bağla. Artan kısa parçalar burada durur.', [[V.a440, 24]]);
    K.P('Taban tablası', KON, 0, 0, z0, L, D, 18, [0, 0, 110], GEC); [0, D - 20].forEach(y => K.P('Dudak', T140, 0, y ? D : -20, z0 - 60, L, 20, 140, [0, y ? 130 : -130, 0]));
    K.w.push('İki yanı eşit doldurun, ağırı alta koyun. Tek yanı dolu araba devrilebilir; tekerlekleri yük altında kilitleyin.');
    return K.end();
  },
},
{
  id: 'alet-arabasi', name: 'Raflı Tekerlekli Alet Arabası', cat: 'Atölye', level: 1, time: '4 saat', src: 'populer',
  desc: 'Önü açık raflı, üstü kenarlı tepsi olan küçük alet arabası. İşin yanına çekilir.',
  tools: [...BASE_TOOLS, 'Daire testere + kılavuz'], extras: [TK],
  params: [pq('W', 'Genişlik', 400, 700, 10, 550), pq('D', 'Derinlik', 350, 500, 10, 420), pq('H', 'Yükseklik', 750, 1000, 10, 880), pq('n', 'Raf', 2, 4, 1, 3, 'adet')],
  build(p) {
    const { W, D, H, n } = p, K = kit(), t = 18, zc = 95, h = H - 60 - zc, g = (h - t) / n;
    K.S('Gövde ve raflar', `Rafları yanların arasına ${cm(g)} adımla bağla. Önü 3 cm alçak dudaklı yap; aletler dökülmez.`, [[V.a450, (n + 1) * 6]]);
    [0, W - t].forEach(x => K.P('Yan', KON, x, 0, zc, t, D, h + 60, [x ? 140 : -140, 0, 0])); for (let i = 0; i <= n; i++) K.P('Raf', KON, t, 0, zc + i * g, W - 2 * t, D, t);
    K.S('Arka ve kenarlar', 'Arka paneli bağla, tepsi çevresini ve raf dudaklarını tak. Bir yana maşon askısı için delikli çıta koyabilirsin.', [[V.a440, 30]]);
    K.P('Arka panel', KON, 0, D, zc, W, t, h + 60, [0, 150, 0]); K.P('Tepsi önü', KON, t, 0, zc + h, W - 2 * t, t, 60, [0, -110, 0]); for (let i = 0; i < n; i++) K.P('Raf dudağı', C45, 0, -20, zc + i * g + 10, W, 20, 45, [0, -110, 0]);
    K.S('Tekerlek ve kol', 'İkisi frenli dört tekerlek ve yandan itme kolu tak.', [['Döner tekerlek 75 mm (2 frenli)', 4], [V.s416, 16], [V.kulp, 1]]);
    return K.end();
  },
},
/* ============================================================ MUTFAK VE BANYO */
{
  id: 'bicak-blogu', name: 'Katmanlı Bıçak Bloğu', cat: 'Mutfak', level: 2, time: '3 saat', src: 'populer',
  desc: 'Kayın katmanların arasına ince şerit konarak yarık açılan bıçaklık. Freze ve uzun matkap ucu gerekmez.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'İşkence (4)', 'Eksantrik zımpara'], extras: ['Suya dayanıklı tutkal (D3)', 'Gıdaya uygun yağ'],
  params: [pq('n', 'Yarık', 3, 6, 1, 4, 'adet'), pq('D', 'Derinlik', 110, 170, 5, 140), pq('H', 'Yükseklik', 200, 280, 5, 240)],
  build(p) {
    const { n, D, H } = p, K = kit(), st = 23;
    K.S('Katmanlar', `${n + 1} kayın katman ve aralarına 3 mm şeritler kes. Şeritler ön ve arka kenarda durur, ortada bıçak yarığı kalır.`, []);
    for (let i = 0; i <= n; i++) K.P('Katman', KAY, i * st, 0, 20, 20, D, H, [(i - n / 2) * 30, 0, 0]);
    K.S('Yapıştır', 'Şeritleri tutkalla, tutkal yarığa taşmasın diye içe 5 mm boşluk bırak. Hepsini hizalayıp işkenceyle sık, 24 saat beklet.', []);
    for (let i = 0; i < n; i++) [0, D - 35].forEach(y => K.P('Ara şerit', ARK, i * st + 20, y, 20, 3, 35, H, [(i - n / 2) * 30, y ? 60 : -60, 0]));
    K.S('Taban ve yağ', 'Bloğu geniş tabana alttan vidala, zımparala, yağla. Bıçakları kuru koy; ara sıra ters çevirip kırıntıyı dök.', [[V.a440, 4], [V.ayak, 4]]);
    K.P('Taban', KAY, -30, -15, 0, n * st + 80, D + 30, 20, [0, 0, -70]);
    return K.end();
  },
},
{
  id: 'sunum-tahtasi', name: 'Saplı Sunum Tahtası', cat: 'Mutfak', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Peynir ve kahvaltılık için uzun, saplı servis tahtası.',
  tools: [...BASE_TOOLS, 'Dekupaj testere', '30 mm panç'], extras: ['Gıdaya uygun mineral yağ', 'Deri ip'],
  params: [pq('L', 'Toplam uzunluk', 350, 700, 10, 520), pq('W', 'Genişlik', 140, 240, 5, 180)],
  build(p) {
    const { L, W } = p, K = kit();
    K.S('Kesim', `Sap için bir uçta ${cm(120)} uzunluk ve ${cm(45)} genişlik bırak, omuzları yuvarlak kes. Sapın ucuna 30 mm delik aç.`, [], { tip: 'Önce kartondan şablon kes; iki yanın aynı olur.' });
    K.P('Tahta', KAY, 0, 0, 0, L, W, 20, null, { note: 'Bir uçta 12 × 4,5 cm sap, Ø30 delik' });
    K.S('Zımpara ve yağ', 'Kenarları yuvarlat, 80–120–180 kum zımparala. Nemli bezle sil, kuruyunca son kez zımparala, üç kat yağ sür. Bulaşık makinesine koyma.', []);
    return K.end();
  },
},
{
  id: 'capraz-saraplik', name: 'Çapraz Geçmeli Şişelik', cat: 'Mutfak', level: 2, time: '2 saat', src: 'populer',
  desc: 'Dört tahtanın çapraz geçtiği, tezgahta kendi durduğu şişelik. Vida görünmez.',
  tools: [...BASE_TOOLS, 'Dekupaj testere', 'Törpü'], extras: [TK, 'Ahşap yağı'],
  params: [pq('S', 'Tahta boyu', 360, 520, 10, 420), pq('D', 'Derinlik', 160, 220, 10, 190)],
  build(p) {
    const { S, D } = p, K = kit(), r = S / 2 / Math.SQRT2, q = 58, zc = r;
    K.S('Yarıklar', `Her tahtaya, ortadan 5,8 cm iki yana kaydırılmış iki yarık aç: ${cm(D / 2)} derin, 20,5 mm geniş. İkisine önden, ikisine arkadan. Şişe gözü yaklaşık 9,5 cm olur.`, []);
    [-1, 1].forEach(i => K.SY('Sağa yatık tahta', KAY, 0, D, i * q, zc - r, 2 * r + i * q, zc + r, 20, { strut: 'free', gec: true, cut: [1, 0], ex: [0, -90, 0], cutAngle: 45, note: 'İki yarık (önden)' }));
    K.S('Geçir', 'Sola yatık tahtaları yarıklardan geçir. Alt uçları 45° kes; dört uç tezgaha düz basar.', []);
    [-1, 1].forEach(i => K.SY('Sola yatık tahta', KAY, 0, D, 2 * r + i * q, zc - r, i * q, zc + r, 20, { strut: 'free', gec: true, cut: [-1, 0], ex: [0, 120, 0], cutAngle: 45, note: 'İki yarık (arkadan)' }));
    K.S('Son işlem', 'Oturduysa tutkalla sabitle, yağla, altına kaymaz ped yapıştır.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'dikey-saraplik', name: 'Çıtalı Duvar Şişeliği', cat: 'Mutfak', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Çift çıtaların arasında yatan şişeler için duvar panosu. Şişe boynu öne bakar, etiket görünür.',
  tools: [...TAH, 'Su terazisi', 'Darbeli matkap'], extras: ['Ahşap yağı'],
  params: [pq('c', 'Sütun', 1, 5, 1, 3, 'adet'), pq('r', 'Sıra', 3, 7, 1, 5, 'adet')],
  build(p) {
    const { c, r } = p, K = kit(), st = 210, W = c * st - 30, H = r * 120 + 80;
    K.S('Yatay taşıyıcılar', 'İki yatay tahtayı terazide duvara dübelle. Dolu şişe 1,3 kg gelir; dübeli buna göre seç.', [[V.dubel, Math.max(4, Math.ceil(c * r / 3))]]);
    [90, H - 185].forEach(z => K.P('Yatay taşıyıcı', A95, 0, 40, z, W, 20, 95));
    K.S('Çift çıtalar', 'Her sütunda iki çıtayı 9 cm aralıkla bağla. Her şişe için önden metal tel tutucu ya da deri kayış tak.', [[V.a440, c * 8], ['Metal şişe tutucu', c * r]]);
    for (let i = 0; i < c; i++) [0, 135].forEach(x => K.P('Dikey çıta', C45, i * st + x, 20, 0, 45, 20, H, [0, -110, 0]));
    K.S('Yağla', 'Yağla ve şişeleri alttan başlayarak yerleştir.', []);
    return K.end();
  },
},
{
  id: 'havlu-barli-raf', name: 'Havlu Barlı Banyo Rafı', cat: 'Banyo & Çamaşır', level: 1, time: '3 saat', src: 'populer',
  desc: 'Üstünde katlı havlu, altında askı çubuğu olan iki katlı duvar rafı.',
  tools: [...TAH, '35 mm ahşap matkap ucu', 'Su terazisi'], extras: [TK, 'Yat verniği'],
  params: [pq('W', 'Genişlik', 450, 900, 10, 600), pq('D', 'Derinlik', 180, 280, 10, 230), pq('H', 'Yükseklik', 380, 550, 10, 450)],
  build(p) {
    const { W, D, H } = p, K = kit();
    K.S('Yan çerçeveler', 'Her yanda iki dikme ve iki yatay kayıt var. Ön dikmenin altına çubuk için kör delik aç.', [[V.a450, 16]]);
    [0, W - 20].forEach(x => { K.P('Ön dikme', C45, x, 0, 0, 20, 45, H); K.P('Arka dikme', C45, x, D - 45, 0, 20, 45, H); [140, H - 63].forEach(z => K.P('Yan kayıt', C45, x, 45, z, 20, D - 90, 45, [x ? 90 : -90, 0, 0])); });
    K.S('Raflar ve çubuk', 'Çubuğu iki yanın arasına koyup rafları bağla. Raf altına boydan çıta koyarsan sırt sağlam olur.', [[V.a440, 20]]);
    K.P('Alt raf', KON, 20, 0, 185 - 18, W - 40, D, 18, [0, 0, 100]); K.P('Üst raf', KON, 0, 0, H, W, D, 18, [0, 0, 130]); K.P('Asma çıtası', C45, 20, D - 20, H - 45, W - 40, 20, 45, [0, 90, 0]); K.P('Havlu çubuğu', 'kavela35', 20, 5, 30, W - 40, 35, 35, [0, -100, 0], { note: 'Kör delik payıyla 2 cm uzun kes' });
    K.S('Vernik ve asma', 'Üç kat yat verniği sür, asma çıtasından paslanmaz vidayla duvara bağla.', [[V.dubel, 3]]);
    return K.end();
  },
},
{
  id: 'banyo-kulesi', name: 'Klozet Yanı Dar Kule', cat: 'Banyo & Çamaşır', level: 1, time: '3 saat', src: 'populer',
  desc: 'Tuvalet kağıdı çubuklu, altı raflı dar kule. 20 cm boşluğa sığar.',
  tools: TLV, extras: [TK, 'Kenar silikonu'],
  params: [pq('W', 'Genişlik', 180, 320, 10, 220), pq('D', 'Derinlik', 180, 300, 10, 220), pq('H', 'Yükseklik', 900, 1500, 10, 1150), pq('n', 'Göz', 2, 4, 1, 3, 'adet')],
  build(p) {
    const { W, D, H, n } = p, K = kit(), iw = W - 2 * T, zu = H - 230, g = (zu - 50 - T) / n;
    K.S('Gövde', `Alt rafları ${cm(g)} adımla yanların arasına bağla. Üst 23 cm kağıt gözüdür; bir yanı açık kalır.`, [[V.s450, (n + 2) * 4]]);
    K.P('Uzun yan', MDF, 0, 0, 0, T, D, H - T, [-120, 0, 0], { band: 2 * H }); K.P('Kısa yan', MDF, W - T, 0, 0, T, D, zu, [120, 0, 0], { band: 2 * zu });
    for (let i = 0; i <= n; i++) K.P('Raf', MDF, T, 0, 50 + i * g, iw, D, T, null, { band: iw });
    K.P('Üst tabla', MDF, 0, 0, H - T, W, D, T, [0, 0, 110], { band: 2 * (W + D) }); K.P('Baza', MDF, T, 15, 0, iw, T, 50, [0, -80, 0]);
    K.S('Arkalık ve çubuk', 'Arkalığı çivile, üst gözün arkasına kağıt askısını bağla. Kuleyi duvara sabitle, tabanını silikonla.', [[V.civi, nails(2 * (W + H))], ['Tuvalet kağıdı askısı', 1], [V.devr, 1]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 120, 0]);
    return K.end();
  },
},
/* ============================================================ SALON */
{
  id: 'bolmeli-duvar-rafi', name: 'Bölmeli Duvar Kutusu', cat: 'Raf & Depolama', level: 2, time: '4 saat', src: 'populer',
  desc: 'Farklı boyda gözleri olan asma kutu raf. Çerçeve, bitki ve kitap bir arada durur.',
  tools: [...TLV, 'Su terazisi'], extras: [TK],
  params: [pq('W', 'Genişlik', 600, 1200, 10, 850), pq('H', 'Yükseklik', 600, 1000, 10, 750), pq('D', 'Derinlik', 130, 240, 10, 180)],
  build(p) {
    const { W, H, D } = p, K = kit(), x1 = Math.round(W * 0.55), z1 = Math.round(H * 0.42), x2 = Math.round(W * 0.3), z2 = Math.round(H * 0.68);
    K.S('Dış çerçeve', 'Dört kenarı birleştir, köşegenleri eşitle.', [[V.s450, 8]]);
    [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, T, T, D, H - 2 * T, [x ? 130 : -130, 0, 0], { band: H })); [0, H - T].forEach(z => K.P('Alt / üst', MDF, 0, 0, z, W, D, T, [0, 0, z ? 130 : -80], { band: W + 2 * D }));
    K.S('Bölmeler', 'Önce boydan dikey bölmeyi, sonra yatayları, en son küçük dikmeyi bağla.', [[V.s450, 16]]);
    K.P('Uzun dikey', MDF, x1, 0, T, T, D, H - 2 * T, [0, -180, 0], { band: H }); K.P('Sol yatay', MDF, T, 0, z2, x1 - T, D, T, [0, -240, 0], { band: x1 }); K.P('Sol alt yatay', MDF, T, 0, z1 * 0.8, x1 - T, D, T, [0, -240, 0], { band: x1 }); K.P('Sağ yatay', MDF, x1 + T, 0, z1, W - x1 - 2 * T, D, T, [0, -240, 0], { band: W - x1 }); K.P('Kısa dikey', MDF, x2, 0, z1 * 0.8 + T, T, D, z2 - z1 * 0.8 - T, [0, -300, 0], { band: z2 - z1 });
    K.S('Arkalık ve asma', 'Arkalığı çivile, üst tablanın altına asma çıtası koyup duvara dübelle.', [[V.civi, nails(2 * (W + H))], [V.dubel, 4]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 130, 0]);
    return K.end();
  },
},
{
  id: 'uclu-bitki-rafi', name: 'Üç Sütunlu Bitki Rafı', cat: 'Salon', level: 2, time: '5 saat', src: 'populer',
  desc: 'Üç sütunda şaşırtmalı raflı, ortası yüksek bitki rafı. Oda bölücü olarak da durur.',
  tools: TAH, extras: [TK, 'Vernik'],
  params: [pq('w', 'Sütun genişliği', 220, 350, 10, 270), pq('D', 'Derinlik', 220, 320, 10, 270), pq('H', 'Yükseklik', 900, 1400, 10, 1150)],
  build(p) {
    const { w, D, H } = p, K = kit(), k = 45, xs = [0, 1, 2, 3].map(i => i * (w + k)), hs = [H - 180, H, H, H - 180];
    K.S('Dört çerçeve', 'Her çerçevede iki dikme ve raf hizalarında kuşaklar var. Raf yüksekliklerini önce işaretle.', [[V.a570, 48]]);
    const rows = [[120, 0.46, 0.82], [260, 0.62, 0.96], [120, 0.46, 0.82]].map((r, c) => [r[0], Math.round((H - 180) * r[1]), Math.round((c === 1 ? H - k - 18 : (H - 180) * 1) * (c === 1 ? 1 : 1)) - (c === 1 ? 0 : k + 18)]);
    xs.forEach((x, i) => { [0, D - k].forEach(y => K.P('Dikme', L45, x, y, 0, k, k, hs[i])); });
    K.S('Raf kuşakları', 'Her rafın altına önde ve arkada birer çıta bağla; çerçeveleri de bunlar birbirine tutar.', [[V.a450, 36]]);
    rows.forEach((r, c) => r.forEach(z => [0, D - 20].forEach(y => K.P('Raf kuşağı', C45, xs[c] + k, y, z, w, 20, 45, [0, y ? 110 : -110, 0]))));
    [0, 1, 2, 3].forEach(i => [60, Math.round(hs[i] * 0.72)].forEach(z => K.P('Derinlik kuşağı', L45, xs[i], k, z, k, D - 2 * k, k)));
    K.S('Raflar', 'Rafları kuşaklara vidala, vernikle. Üstten duvara bağla; ağır saksı alt rafa.', [[V.a440, 36], [V.devr, 2], [V.ayak, 8]]);
    rows.forEach((r, c) => r.forEach(z => K.P('Raf', KON, xs[c] + k, 0, z + 45, w, D, 18, [0, 0, 110])));
    return K.end();
  },
},
{
  id: 'capraz-kitaplik', name: 'Çapraz Yanlı Kitaplık', cat: 'Salon', level: 2, time: '1 gün', src: 'populer',
  desc: 'Kadron ayaklı, yanları X çaprazlı açık kitaplık. Çaprazlar sallanmayı önler.',
  tools: [...TAH, 'Açı ölçer', 'Daire testere'], extras: [TK, 'Ahşap yağı ya da boya'],
  params: [pq('W', 'Genişlik', 600, 1100, 10, 850), pq('D', 'Derinlik', 280, 380, 10, 330), pq('H', 'Yükseklik', 1300, 1900, 10, 1700), pq('n', 'Raf', 4, 6, 1, 5, 'adet')],
  build(p) {
    const { W, D, H, n } = p, K = kit(), k = 45, z0 = 100, g = (H - z0 - k - 18) / (n - 1), nx = 2, hx = (H - z0 - 90) / nx;
    K.S('Yan çerçeveler', `Her yanda iki dikme ve ${n} kısa kuşak var; raflar bunlara oturur. Kuşak aralığı ${cm(g)}.`, [[V.a570, n * 8]]);
    [0, W - k].forEach(x => { [0, D - k].forEach(y => K.P('Dikme', L45, x, y, 0, k, k, H - 18)); for (let i = 0; i < n; i++) K.P('Kısa kuşak', L45, x, k, z0 + i * g, k, D - 2 * k, k, [x ? 110 : -110, 0, 0]); });
    K.S('Raflar', 'Rafları kuşaklara vidala; köşelerini dikme kadar kert ya da dikmelerin arasında bırak.', [[V.a440, n * 8]]);
    for (let i = 0; i < n; i++) K.P(i === n - 1 ? 'Üst tabla' : 'Raf', KON, 0, i === n - 1 ? 0 : k, z0 + i * g + k, W, i === n - 1 ? D : D - 2 * k, 18, [0, 0, 100]);
    K.S('Yan ve arka çaprazlar', 'Yanlara dıştan ikişer çapraz çift, arkaya bir büyük çapraz bağla. Her çiftte bir çıta boydan gider, ikincisi ortada iki parçadır. Üstten duvara sabitle.', [[V.a440, 32], [V.devr, 2]], { yaw: 145 });
    [-20, W].forEach(x => { for (let i = 0; i < nx; i++) { const a = z0 + i * hx + 30, b = z0 + (i + 1) * hx - 5; K.parts.push(...xBrace('x', 'Yan çapraz', C45, x, 20, 0, D, a, b, 45, 3, { ex: [x < 0 ? -120 : 120, 0, 0] })); } });
    K.SY('Arka çapraz', C45, D, 20, 30, z0 + 30, W - 30, H - 120, 45, { ex: [0, 120, 0] });
    if (W > 1000) K.w.push('1 m üstü açıklıkta kitap dolu raf esner.');
    return K.end();
  },
},
{
  id: 'citali-konsol', name: 'Çıta Kaplı Büfe', cat: 'Salon', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Kapakları dikey çıta kaplı, ortası açık raflı büfe. TV altı ya da yemek odası için.',
  tools: [...TLV, ...D_TOOLS, 'Zımba ya da çivi tabancası'], extras: [TK, 'Ahşap boyası'],
  params: [pq('W', 'Genişlik', 1200, 2000, 10, 1600), pq('H', 'Yükseklik', 600, 900, 10, 750), pq('D', 'Derinlik', 380, 480, 10, 420)],
  build(p) {
    const { W, H, D } = p, K = kit(), B = 80, dw = Math.round(W * 0.34), xm = [dw - T / 2, W - dw - T / 2];
    const s1 = K.S('Gövde', 'Alt ve üst tablayı yanların arasına bağla, bazayı ve iki ara dikmeyi koy.', [[V.s450, 28]]);
    const iw = carcass(K.parts, { W, H, D, B, s: s1 }), h = H - B - 2 * T; xm.forEach(x => K.P('Ara dikme', MDF, x, 0, B + T, T, D, h, [0, -200, 0], { band: h }));
    K.S('Raflar ve arkalık', 'Üç göze de birer raf koy, arkalığı çivile.', [[V.pim, 12], [V.civi, nails(2 * (W + H) + W)]]);
    [[T, xm[0] - T], [xm[0] + T, xm[1] - xm[0] - T], [xm[1] + T, W - T - xm[1] - T]].forEach(([x, w]) => K.P('Raf', MDF, x, 10, B + T + h * 0.5, w, D - 20, T, [0, -260, 0], { band: w })); K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 200, 0]);
    const s3 = K.S('Kapaklar', 'İki kapağı tak ve ayarla; çıtaları ayardan sonra yapıştıracaksın.', []);
    const a = addDoors(K.parts, { x0: 0, w: dw, z0: B + 2, h: H - B - 4, n: 1, step: s3 }); addDoors(K.parts, { x0: W - dw, w: dw, z0: B + 2, h: H - B - 4, n: 1, step: s3 }); K.steps[s3 - 1].hw = a.hw.map(([n, q]) => [n, q * 2]);
    const f = spread(dw - 14, 20, 12);
    K.S('Çıta kaplama', `Her kapağa ${f.n} çıtayı yan çevirip ${cm(f.g)} aralıkla tutkal ve çiviyle diz. Çıta kapağı kalınlaştırır: menteşe tarafında 1,5 cm pay bırak, komşu dolaba çarpmasın.`, [['Başsız çivi 30 mm', f.n * 6]], { tip: 'Çıtaları takmadan önce boya; aralar sonradan boyanmaz.' });
    [0, W - dw].forEach(x => f.at.forEach(b => K.P('Kapak çıtası', C45, x + 7 + b, -T - 45, B + 6, 20, 45, H - B - 12, [0, -160, 0])));
    return K.end();
  },
},
{
  id: 'alcak-dolap', name: 'İki Kapaklı Alçak Dolap Bank', cat: 'Antre', level: 2, time: '6 saat', src: 'populer',
  desc: 'Üstüne oturulabilen, iki kapaklı alçak dolap. Antrede ayakkabı, yatak ucunda nevresim saklar.',
  tools: [...TLV, ...D_TOOLS], extras: [TK, 'Minder (isteğe bağlı)'],
  params: [pq('W', 'Genişlik', 700, 1200, 10, 950), pq('H', 'Yükseklik', 420, 560, 10, 480), pq('D', 'Derinlik', 360, 460, 10, 400)],
  build(p) {
    const { W, H, D } = p, K = kit(), B = 70, Hg = H - T;
    const s1 = K.S('Gövde', 'Gövdeyi bağla, tam ortaya oturma yükünü taşıyan dikme koy.', [[V.s450, 22]]);
    carcass(K.parts, { W, H: Hg, D, B, s: s1 }); K.P('Orta dikme', MDF, W / 2 - T / 2, 0, B + T, T, D, Hg - B - 2 * T, [0, -200, 0], { band: Hg }); K.P('Orta baza desteği', MDF, W / 2 - T / 2, 38, 0, T, D - 60, B, [0, 0, -90]);
    K.S('Raflar ve arkalık', 'Her göze bir raf koy, arkalığı çivile.', [[V.pim, 8], [V.civi, nails(2 * (W + H))]]);
    [T, W / 2 + T / 2].forEach(x => K.P('Raf', MDF, x, 10, B + T + (Hg - B) * 0.42, W / 2 - 1.5 * T, D - 20, T, [0, -240, 0], { band: W / 2 })); K.P('Arkalık', ARK, 0, D, 0, W, 3, Hg, [0, 180, 0]);
    const s = K.S('Kapaklar ve oturak', '', []); const d = addDoors(K.parts, { x0: 0, w: W, z0: B + 2, h: Hg - B - 4, n: 2, step: s }); K.P('Oturak tablası', KON, -15, -30, Hg, W + 30, D + 33, T, [0, 0, 150]);
    K.steps[s - 1].text = 'Kapakları tak. Kontrplak oturağı alttan vidala; öne 3 cm taşar, kapağın üstünü örter.'; K.steps[s - 1].hw = [...d.hw, [V.s416, 8], [V.a440, 8]];
    return K.end();
  },
},
{
  id: 'konsollu-cift-raf', name: 'Ahşap Konsollu Çift Raf', cat: 'Raf & Depolama', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Tek dikmeye bağlı ahşap konsolların taşıdığı iki kat duvar rafı.',
  tools: [...TAH, 'Su terazisi', 'Darbeli matkap'], extras: [TK, 'Ahşap yağı'],
  params: [pq('L', 'Uzunluk', 700, 1500, 10, 1100), pq('D', 'Derinlik', 180, 280, 10, 230), pq('g', 'Raf arası', 280, 420, 10, 340)],
  build(p) {
    const { L, D, g } = p, K = kit(), n = L > 1100 ? 3 : 2, H = g + 230, dc = Math.min(D - 95, 105);
    K.S('Konsollar', `${n} konsol yap: duvar dikmesine iki yatay kol ve altlarına birer çapraz bağla.`, [[V.a570, n * 10]]);
    for (let i = 0; i < n; i++) { const x = 100 + i * (L - 245) / (n - 1); K.P('Duvar dikmesi', L45, x, D - 45, 0, 45, 45, H); [160, 160 + g].forEach(z => { K.P('Yatay kol', L45, x, 15, z - 45 + 30, 45, D - 60, 45, [0, -90, 0]); K.SX('Çapraz', C45, x + 12, 20, D - 53, z - 7 - dc, D - 37 - dc, z - 23, 45, { ex: [0, -90, -40] }); }); }
    K.S('Duvara as', 'Dikmeleri taşıyıcı duvara dübelle; üst dübel yükü çeker, onu en sağlam yere getir.', [['Duvar dübeli 10×100', n * 3]]);
    K.S('Raflar', 'Rafları kollara alttan vidala. Üst raf dikmeleri örter, alt rafı dikmelere göre kert.', [[V.a440, n * 4]]);
    K.P('Alt raf', KON, 0, 0, 190, L, D - 45, 18, [0, 0, 100]); K.P('Üst raf', KON, 0, 0, H - 40, L, D - 45, 18, [0, 0, 130]);
    return K.end();
  },
},
{
  id: 'cerceveli-saksi', name: 'Çerçeveli Duvar Saksısı', cat: 'Salon', level: 1, time: '2 saat', src: 'populer',
  desc: 'Tablo gibi asılan geniş çerçevenin içinde küçük saksı kutusu.',
  tools: [...TAH, 'Su terazisi'], extras: [TK, 'Ahşap yağı', 'Sızdırmaz iç saksı'],
  params: [pq('W', 'Genişlik', 350, 600, 10, 440), pq('H', 'Yükseklik', 400, 750, 10, 540)],
  build(p) {
    const { W, H } = p, K = kit(), b = 95;
    K.S('Çerçeve', 'Yatay tahtaları boydan, dikeyleri aralarına koy. Arkadan düz bağlantı sacıyla birleştir.', [['Düz bağlantı sacı', 4], [V.s416, 16]], { yaw: 145 });
    [0, H - b].forEach(z => K.P('Yatay', A95, 0, 100, z, W, 20, b, [0, 0, z ? 90 : -90])); [0, W - b].forEach(x => K.P('Dikey', A95, x, 100, b, b, 20, H - 2 * b, [x ? 90 : -90, 0, 0]));
    K.S('Saksı kutusu', 'Kutuyu alt tahtanın önüne bağla. İçine mutlaka sızdırmaz saksı koy; duvar ve ahşap ıslanmasın.', [[V.a440, 12]]);
    const w = W - 60; K.P('Kutu tabanı', A95, 30, 5, b - 40, w, 95, 20, [0, -110, 0]); K.P('Kutu önü', A95, 30, -15, b - 40, w, 20, 95, [0, -160, 0]); [30, 30 + w - 20].forEach(x => K.P('Kutu yanı', C45, x, 5, b - 20, 20, 95, 45, [0, -110, 40]));
    K.S('As', 'Yağla, iki noktadan duvara dübelle.', [[V.dubel, 2]]);
    return K.end();
  },
},
{
  id: 'direkli-bitki-rafi', name: 'Yerden Tavana Bitki Direği', cat: 'Salon', level: 2, time: '3 saat', src: 'populer',
  desc: 'Tavan ile taban arasına sıkışan direkte sağa sola açılan küçük raflar. Tavan yüksekliğini gir.',
  tools: [...TAH, 'Su terazisi'], extras: [TK, 'Vernik'],
  params: [pq('H', 'Tavan yüksekliği', 2200, 2900, 10, 2600), pq('n', 'Raf', 4, 7, 1, 5, 'adet'), pq('w', 'Raf uzunluğu', 300, 500, 10, 380)],
  build(p) {
    const { H, n, w } = p, K = kit(), h = H - 40, g = (h - 700) / (n - 1), xm = w;
    K.S('Direk', `Direği tavandan 4 cm kısa kes (${cm(h)}). Üst uca ayarlı ayak tak; tavan ile taban arasında sıkışır.`, [['Ayarlı makine ayağı M10', 1], ['M10 gömme somun', 1], [V.ayak, 1]]);
    K.P('Direk', L70, xm, 65, 0, 70, 70, h);
    K.S('Raflar', 'Rafları direğe dayanan köşesinden vidala, altına kısa destek kadronu koy. Bir sağa bir sola diz; yük dengelenir.', [[V.a570, n * 4], [V.a440, n * 4]]);
    for (let i = 0; i < n; i++) { const z = 400 + i * g, r = i % 2; K.P('Raf', KON, r ? xm + 70 : xm - w, 0, z, w, 200, 18, [r ? 120 : -120, 0, 0]); K.P('Raf desteği', L45, r ? xm + 70 : xm - 220, 77, z - 45, 220, 45, 45, [r ? 120 : -120, 0, 0]); }
    K.S('Dik ve emniyet', 'Direği terazile, ayağı sıkarak yerleştir. Yalnız sıkıştırmaya güvenme; üstten tavana ya da duvara bir köşebentle bağla.', [[V.lk, 2], [V.dubel, 2]]);
    K.w.push('Raf başına en çok 3 kg koyun. Alçıpan ya da asma tavana sıkıştırmayın.');
    return K.end();
  },
},
{
  id: 'baklava-pano', name: 'Baklava Desenli Duvar Süsü', cat: 'Salon', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Farklı tonlarda karelerin köşe üstü dizilmesiyle oluşan duvar panosu. Artan parçalarla yapılır.',
  tools: [...BASE_TOOLS, 'Gönye testere'], extras: ['Üç ton ahşap boyası', 'Montaj yapıştırıcısı', 'Vernik'],
  params: [pq('s', 'Kare kenarı', 100, 200, 5, 140), pq('c', 'Sütun', 2, 6, 1, 4, 'adet'), pq('r', 'Sıra', 2, 4, 1, 3, 'adet'), pq('g', 'Aralık', 5, 25, 5, 10)],
  build(p) {
    const { s, c, r, g } = p, K = kit(), d = s * Math.SQRT2 + g * Math.SQRT2, W = c * d, H = r * d;
    K.S('Arka çıtalar', 'Yatay çıtaları karelerin merkez hattına gelecek şekilde hazırla.', [[V.dubel, Math.max(2, r)]]);
    for (let i = 0; i < r; i++) K.P('Arka çıta', C45, d / 2 - 40, 20, (i + 0.5) * d - 22.5, W - d + 80, 20, 45, [0, 90, 0]);
    K.S('Kareler', `Aynı dayamaya vurarak ${c * r + (c - 1) * (r - 1)} kare kes, üç tona boya. Yerde diz, renkleri beğenince yapıştır.`, []);
    const sq = (x, z, n) => K.P('Kare', KAY, x - s / 2, 0, z - s / 2, s, 20, s, [0, -90, 0], { rot: { ax: 'y', deg: 45 }, cutAngle: 0 });
    for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) sq((i + 0.5) * d, (j + 0.5) * d);
    for (let i = 1; i < c; i++) for (let j = 1; j < r; j++) sq(i * d, j * d);
    K.S('Bağla ve as', 'Ara kareleri komşularının arkasına koyduğun küçük parçalarla bağla ya da tek tek duvara yapıştır. Çıtalardan duvara as.', [[V.s416, c * r * 2]], { yaw: 145 });
    return K.end();
  },
},
{
  id: 'vazo-panosu', name: 'Kavanoz Vazolu Duvar Tahtası', cat: 'Salon', level: 1, time: '1 saat', src: 'populer',
  desc: 'Cam kavanozun kelepçeyle bağlandığı küçük duvar tahtası. Kuru çiçek, fırça ya da mum için.',
  tools: BASE_TOOLS, extras: ['Ahşap yağı', 'Cam kavanoz'],
  params: [pq('n', 'Kavanoz', 1, 4, 1, 1, 'adet'), pq('H', 'Tahta boyu', 250, 500, 10, 360)],
  build(p) {
    const { n, H } = p, K = kit(), W = n * 150;
    K.S('Tahtayı hazırla', 'Tahtayı kes, kenarlarını kır, yağla.', []); K.P('Tahta', KAY, 0, 0, 0, W, 20, H);
    K.S('Kelepçe', 'Hortum kelepçesini arkadan açtığın iki yarıktan geçirip vidala. Kavanozu bez ya da lastik üstünden sık, camı çatlatma.', [['Hortum kelepçesi 70–90 mm', n], [V.s416, n * 2]]);
    K.S('As', 'Arkaya ince çıta koyup duvara dübelle.', [[V.dubel, n > 1 ? 2 : 1]], { yaw: 145 }); K.P('Asma çıtası', C45, 15, 20, H - 80, W - 30, 20, 45, [0, 70, 0]);
    return K.end();
  },
},
{
  id: 'ani-panosu', name: 'Ayaklı Fotoğraf Panosu', cat: 'Salon', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Tahta zemine çerçevelenmiş fotoğraf ve isim. Masada iki küçük ayakla durur.',
  tools: [...BASE_TOOLS, 'Gönye testere'], extras: [TK, 'Ahşap yağı', 'Harf şablonu', 'Pleksi'],
  params: [pq('W', 'Genişlik', 260, 450, 10, 340), pq('n', 'Tahta sırası', 2, 4, 1, 3, 'adet')],
  build(p) {
    const { W, n } = p, K = kit(), H = n * 95;
    K.S('Zemin', 'Tahtaları yan yana koyup arkadan iki çıtayla bağla.', [['Ahşap vidası 4×35', n * 4]], { yaw: 145 });
    for (let i = 0; i < n; i++) K.P('Zemin tahtası', A95, 0, 45, 30 + i * 95, W, 20, 95); [40, W - 85].forEach(x => K.P('Arka çıta', C45, x, 65, 40, 45, 20, H - 20, [0, 70, 0]));
    K.S('Fotoğraf çerçevesi', 'Sağ yarıya ince çıtadan çerçeve yapıştır, fotoğrafı pleksinin altına koy. Sola yazıyı şablonla boya.', [['Çerçeve pimi', 6]]);
    const x = W * 0.52, w = W * 0.4, z = 50, h = H - 40; [z, z + h - 20].forEach(q => K.P('Çerçeve yatay', KAY, x, 25, q, w, 20, 20, [0, -60, 0])); [x, x + w - 20].forEach(q => K.P('Çerçeve dikey', KAY, q, 25, z + 20, 20, 20, h - 40, [0, -60, 0]));
    K.S('Ayaklar', 'Yarıklı iki ayak kes, panoyu içine oturt.', []); [30, W - 75].forEach(q => K.P('Ayak', L45, q, 0, 0, 45, 120, 45, [0, 0, -60], Object.assign({ note: 'Ortada 2 cm geniş, 1,5 cm derin yarık' }, GEC)));
    return K.end();
  },
},
{
  id: 'nehir-masa', name: 'Epoksi Nehir Masa', cat: 'Mutfak', level: 3, time: '1 hafta (kuruma dahil)', src: 'populer',
  desc: 'İki masif levhanın arası renkli epoksiyle doldurulan masa. Reçine miktarı ölçüden hesaplanır.',
  tools: [...TAH, 'Freze ve düzleme kızağı', 'Eksantrik zımpara', 'Gazlı yüz maskesi (organik buhar)', 'Nitril eldiven'], extras: ['Kalın döküm epoksisi', 'Pigment', 'Kalıp ayırıcı bant', 'Kenar silikonu', 'Sert balmumu yağ'],
  params: [pq('L', 'Uzunluk', 1200, 1950, 10, 1700), pq('W', 'Genişlik', 700, 1000, 10, 850), pq('g', 'Nehir genişliği', 80, 250, 5, 150), pq('H', 'Yükseklik', 730, 770, 10, 750)],
  build(p) {
    const { L, W, g, H } = p, K = kit(), t = 40, w = (W - g) / 2, lt = Math.ceil(L * g * t / 1e6 * 1.15), k = 95, F = W - 120;
    K.S('Levhalar', `İki levhayı iki kat kayından yapıştır ya da ${cm(t)} kalınlıkta, nemi %10 altında kütük kullan. Doğal kenarı ortaya getir, kabuğu tamamen temizle.`, [[V.s416, 24]]);
    [0, W - w].forEach(y => [0, 20].forEach(z => K.P('Levha katı', KAY, 0, y, H - t + z, L, w, 20, [0, y ? 90 : -90, 60 + z * 3])));
    K.S('Kalıp ve döküm', `Kontrplaktan kalıp yap, her dikişi silikonla. Yaklaşık ${lt} litre epoksi gerekir. Önce kenarları ince sür, sonra üreticinin izin verdiği kalınlıkta kat kat dök. Kalın dökülen reçine aşırı ısınır, dumanlanır ve çatlar.`, [['Döküm epoksisi (litre, karışım)', lt]], { tip: 'Kalıbı teraziye al; reçine su gibi düzlenir.' });
    K.S('Düzleme', 'Tam sertleşince (genelde 3–7 gün) kalıptan çıkar, freze kızağıyla iki yüzü düzle, 80’den 240 kuma kadar zımparala. Toz maskesi tak.', []);
    K.S('Ayak çerçeveleri', 'Kalaslardan iki kapalı çerçeve yap.', [['Ahşap vidası 8×120', 16]]);
    [220, L - 220 - 45].forEach(x => { [60, 60 + F - k].forEach(y => K.P('Ayak dikmesi', K95, x, y, k, 45, k, H - t - 2 * k, [0, 0, -120])); [0, H - t - k].forEach(z => K.P('Ayak yatayı', K95, x, 60, z, 45, F, k, [0, 0, -120])); });
    K.S('Bağla ve yağla', 'Tablayı oval delikli sacla bağla; ahşap mevsimle oynar. Sert balmumu yağ sür.', [[V.sekiz, 8], [V.s416, 16], [V.ayak, 4]]);
    K.w.push('Epoksi tene ve ciğere zararlıdır: eldiven, organik buhar filtreli maske ve havalandırma şarttır. Çocuk ve hamileler uzak dursun.');
    return K.end();
  },
},
{
  id: 'salon-kanepesi', ayri: 'TAŞIYOR Sırt dikmesi', name: 'Kasalı Salon Kanepesi', cat: 'Salon', level: 3, time: '2 gün', src: 'populer',
  desc: 'Geniş tahta kolçaklı, latalı oturaklı iki ya da üç kişilik kanepe. Minderleri hazır alınır.',
  tools: [...TAH, 'Açı ölçer', 'Somun anahtarı'], extras: [TK, 'Oturma minderi (12–15 cm)', 'Sırt minderi', 'Vernik'],
  params: [pq('S', 'Oturma genişliği', 1200, 2000, 10, 1600), pq('D', 'Derinlik', 780, 900, 10, 840), pq('za', 'Kolçak yüksekliği', 560, 640, 10, 600)],
  build(p) {
    const { S, D, za } = p, K = kit(), kw = 110, L = S + 2 * kw, zs = 270, r = Math.floor((za - 20 - 60) / 145);
    K.S('Kolçak kutuları', `Her kolçakta dört dikme ve iki yüzde ${r} sıra tahta var.`, [[V.a440, r * 32]]);
    [0, L - kw].forEach(x => { [0, D - 70].forEach(y => K.P('Kolçak dikmesi', L70, x + 20, y, 0, 70, 70, za - 20)); for (let i = 0; i < r; i++) [x, x + 90].forEach(q => K.P('Kolçak tahtası', T140, q, 0, 60 + i * 145, 20, D, 140, [q === x ? -130 : 130, 0, 0])); });
    K.S('Oturak kasası', 'Ön ve arka kalası kolçakların iç yüzüne cıvatala. Ortaya ayaklı destek kirişi koy; üç kişilik yükü bu taşır.', [['Bijon cıvata M10×140 + somun', 8], [V.a570, 8]]);
    [0, D - 145].forEach(y => K.P('Boy kalası', K95, kw, y, zs - 115, S, 45, 95, [0, y ? 140 : -140, 0])); K.P('Orta kiriş', K95, L / 2 - 22.5, 45, zs - 115, 45, D - 190, 95, [0, 0, 90]); K.P('Orta ayak', L70, L / 2 - 35, D / 2 - 80, 0, 70, 70, zs - 115, [0, 0, -100]);
    const f = spread(S, 95, 25); K.S('Latalar', `${f.n} latayı ${cm(f.g)} aralıkla vidala.`, [[V.a440, f.n * 4]]); f.at.forEach(a => K.P('Lata', A95, kw + a, 0, zs - 20, 95, D - 100, 20, [0, 0, 120]));
    const s = K.S('Sırtlık', 'Eğik sırt dikmelerini arka kalasa cıvatayla bağla, sırt tahtalarını önüne diz.', [['Bijon cıvata M8×110 + somun', 6], [V.a440, 24]]), y1 = D - 170, z1 = zs + 5, y2 = D - 60, z2 = zs + 470;
    [kw, L / 2 - 22.5, L - kw - 45].forEach(x => K.SX('Sırt dikmesi', L45, x, 45, y1, z1, y2, z2, 45, { hz: [zs], ex: [0, 120, 0] })); lineSlabs(K, 'Sırt tahtası', T140, 140, kw, S, y1, z1, y2, z2, 32.5, 90, 3, 160, s, [0, -140, 50]);
    K.S('Kolçak üstü', `Üst tahtayı vidala, vernikle. Minder ölçüsü ${cm(S)} × ${cm(D - 190)}.`, [[V.a450, 12], [V.ayak, 5]]); [-30, L - kw].forEach(x => K.P('Kolçak üstü', T140, x, -15, za - 20, 140, D + 30, 20, [0, 0, 130]));
    return K.end();
  },
},
/* ============================================================ YATAK VE ÇOCUK */
{
  id: 'baslikli-karyola', name: 'Çubuk Başlıklı Karyola', cat: 'Yatak Odası', level: 3, time: '2 gün', src: 'populer',
  desc: 'Başucu ve ayakucu dikey çubuklu, ayaklı klasik karyola. Altı açık kalır.',
  tools: [...TAH, 'Somun anahtarı'], extras: [TK, 'Vernik', 'Keçe'],
  params: [pq('M', 'Yatak genişliği', 900, 1800, 100, 1600), pq('ML', 'Yatak boyu', 1900, 2000, 100, 2000), pq('Hb', 'Başlık yüksekliği', 900, 1200, 10, 1050)],
  build(p) {
    const { M, ML, Hb } = p, K = kit(), k = 70, W = M + 20 + 2 * k, L = ML + 20, zr = 220, hr = 140, Hf = 620, f = spread(M + 20, 45, 75), big = M > 1200;
    const end = (y, H, e) => { [0, W - k].forEach(x => K.P(H === Hb ? 'Başlık ayağı' : 'Ayakucu ayağı', L70, x, y, 0, k, k, H, e)); [zr + hr + 40, H - 115].forEach(z => K.P('Yatay kayıt', K95, k, y + 12, z, M + 20, 45, 95, e)); f.at.forEach(a => K.P(H === Hb ? 'Başlık çubuğu' : 'Ayakucu çubuğu', C45, k + a, y + 25, zr + hr + 135, 45, 20, H - 115 - zr - hr - 135, e)); K.P('Alt kayıt', T140, k, y + 25, zr, M + 20, 20, hr, e); };
    K.S('Ayakucu ve başlık', 'Çubukları iki yatay kaydın arasına gizli vida ya da kavelayla bağla, sonra ayaklara tuttur.', [['Kavela Ø10 × 60 mm', f.n * 4], ['Ahşap vidası 8×100', 16]]);
    end(0, Hf, [0, -160, 0]); end(k + L, Hb, [0, 160, 0]);
    K.S('Yan tahtalar', 'Yanları ayaklara karyola bağlantı demiri ya da cıvatayla bağla; taşınırken sökülür.', [['Karyola bağlantı demiri (çift)', 4], ['Bijon cıvata M8×100 + somun', 8]]);
    [25, W - 45].forEach(x => { K.P('Yan tahta', T140, x, k, zr, 20, L, hr, [x < 50 ? -140 : 140, 0, 0]); K.P('Lata taşıyıcı', L45, x < 50 ? x + 20 : x - 45, k, zr, 45, L, 45, [x < 50 ? -140 : 140, 0, 0]); });
    if (big) { K.S('Orta kiriş', 'Çift kişilikte orta kiriş ve üç ayak şarttır; koymazsan latalar kırılır.', [[V.a570, 10], [V.lk, 2]]); K.P('Orta kiriş', K95, W / 2 - 22.5, k, zr - 50, 45, L, 95, [0, 0, -120]); [0.2, 0.5, 0.8].forEach(q => K.P('Orta ayak', L70, W / 2 - 35, k + L * q - 35, 0, 70, 70, zr - 50, [0, 0, -160])); }
    const g = spread(L - 20, 95, 60); K.S('Latalar', `${g.n} latayı ${cm(g.g)} aralıkla taşıyıcılara vidala.`, [[V.a440, g.n * (big ? 6 : 4)], [V.ayak, big ? 7 : 4]]); g.at.forEach(a => K.P('Lata', A95, 47, k + 10 + a, zr + 45, W - 94, 95, 20, [0, 0, 150]));
    return K.end();
  },
},
{
  id: 'yatak-ucu-rafi', name: 'İki Katlı Yatak Ucu Rafı', cat: 'Yatak Odası', level: 1, time: '3 saat', src: 'populer',
  desc: 'Kalın kadron yanlı, iki uzun raflı alçak ünite. Yatak ucunda ya da TV altında durur.',
  tools: [...TAH, 'Daire testere + kılavuz'], extras: [TK, 'Ahşap yağı'],
  params: [pq('L', 'Uzunluk', 900, 1600, 10, 1200), pq('D', 'Derinlik', 320, 420, 10, 370), pq('H', 'Yükseklik', 420, 550, 10, 480)],
  build(p) {
    const { L, D, H } = p, K = kit(), k = 70, z = [120, H - 160];
    K.S('Yan çerçeveler', 'İki ayağı altta ve üstte aynı kalınlıkta kadronla birleştir.', [['Ahşap vidası 8×120', 8]]);
    [0, L - k].forEach(x => { [0, D - k].forEach(y => K.P('Ayak', L70, x, y, k, k, k, H - 2 * k)); [0, H - k].forEach(q => K.P('Yatay', L70, x, 0, q, k, D, k, [0, 0, q ? 80 : -80])); });
    K.S('Raf kirişleri', 'Her rafın altına iki boy çıtası bağla.', [[V.a570, 16]]);
    z.forEach(q => [15, D - 60].forEach(y => K.P('Boy kirişi', L45, k, y, q, L - 2 * k, 45, 45, [0, y > 20 ? 120 : -120, 0])));
    K.S('Raflar', 'Rafları kirişlere vidala, yağla.', [[V.a440, 20], [V.ayak, 4]]); z.forEach(q => K.P('Raf', KON, k, 0, q + 45, L - 2 * k, D, 18, [0, 0, 110]));
    if (L > 1400) K.w.push('Üstüne oturulacaksa ortaya bir ayak ekleyin.');
    return K.end();
  },
},
{
  id: 'kitaplikli-cocuk-karyolasi', name: 'Kitaplıklı Çocuk Karyolası', cat: 'Çocuk Odası', level: 3, time: '2 gün', src: 'populer',
  desc: 'Ayakucunda kitaplığı, yanlarında kısa düşme korkuluğu olan alçak karyola.',
  tools: [...TLV, ...LUMBER_TOOLS], extras: [TK, 'Çocuklara uygun vernik'],
  params: [pq('M', 'Yatak genişliği', 800, 900, 100, 900), pq('ML', 'Yatak boyu', 1600, 1900, 100, 1900), pq('zs', 'Lata yüksekliği', 180, 280, 10, 230)],
  build(p) {
    const { M, ML, zs } = p, K = kit(), Bw = 280, x0 = Bw, L = ML + 10, W = M + 50, Hk = 750, Hh = 850, x1 = x0 + L;
    K.S('Ayakucu kitaplık', 'Kitaplığı ayrı bir dolap gibi topla; karyolanın ayakucunu o taşır. Rafları odaya, arkası yatağa bakar.', [[V.s450, 20]]);
    [0, W - T].forEach(y => K.P('Kitaplık yanı', MDF, 0, y, 0, Bw - T, T, Hk, [0, y ? 130 : -130, 0], { band: 2 * Hk })); [60, 60 + (Hk - 78) / 2, Hk - T].forEach(z => K.P('Kitaplık rafı', MDF, 0, T, z, Bw - T, W - 2 * T, T, null, { band: W })); K.P('Kitaplık arkası', MDF, Bw - T, 0, 0, T, W, Hk, [130, 0, 0], { band: W });
    K.S('Başlık', 'Başlık panelini iki dikmeyle güçlendir, üst köşeleri yuvarlak kes.', [[V.a450, 12]]);
    K.P('Başlık', MDF, x1, 0, 0, T, W, Hh, [150, 0, 0], { band: 2 * Hh + W }); [0, W - 45].forEach(y => K.P('Başlık dikmesi', L45, x1 + T, y, 0, 45, 45, Hh - 100, [180, 0, 0]));
    K.S('Yan tahtalar', 'Yan tahtaları kitaplık arkasına ve başlığa cıvatayla bağla.', [['Bijon cıvata M8×80 + somun', 8], [V.lk, 4]]);
    [0, W - 20].forEach(y => { K.P('Yan tahta', T140, x0, y, zs - 60, L, 20, 140, [0, y ? 140 : -140, 0]); K.P('Lata taşıyıcı', L45, x0, y ? y - 45 : 20, zs - 45, L, 45, 45, [0, y ? 140 : -140, 0]); });
    const f = spread(L, 95, 55); K.S('Latalar', `${f.n} latayı ${cm(f.g)} aralıkla vidala.`, [[V.a440, f.n * 4]]); f.at.forEach(a => K.P('Lata', A95, x0 + a, 22, zs, 95, W - 44, 20, [0, 0, 140]));
    K.S('Korkuluk', 'Baş tarafına yarım korkuluk koy; kalan açıklıktan çocuk iner. Yatak üstünden en az 16 cm yüksek kalsın, çıtalar arasında 6,5 cm’den az ya da 23 cm’den çok boşluk bırak; baş sıkışmaz.', [[V.a440, 24]]);
    const lr = L * 0.5; [0, W - 20].forEach(y => { [x1 - lr, x1 - lr / 2 - 22, x1 - 45].forEach(x => K.P('Korkuluk dikmesi', C45, x, y ? W : -20, zs - 40, 45, 20, 420, [0, y ? 130 : -130, 0])); [zs + 140, zs + 240, zs + 335].forEach(z => K.P('Korkuluk çıtası', C45, x1 - lr, y, z, lr, 20, 45, [0, y ? 160 : -160, 0])); });
    K.S('Son işlem', 'Bütün köşeleri 1 cm yuvarlat, kitaplığı duvara bağla.', [[V.devr, 2], [V.ayak, 4]]);
    K.w.push('Yatak kalınlığı 12 cm’yi geçmesin; geçerse korkuluk alçak kalır.');
    return K.end();
  },
},
{
  id: 'oyuncak-alet-kutusu', name: 'Oyuncak Alet Kutusu', cat: 'Çocuk Odası', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Yuvarlak saplı küçük kutu. Artan parçalardan oyuncak çekiç ve anahtar da kesilir.',
  tools: [...BASE_TOOLS, 'Gönye testere', '35 mm ahşap matkap ucu'], extras: [TK, 'Oyuncağa uygun su bazlı boya'],
  params: [pq('L', 'Uzunluk', 240, 360, 10, 300), pq('D', 'Derinlik', 130, 180, 10, 150)],
  build(p) {
    const { L, D } = p, K = kit(), t = 20, H = 200;
    K.S('Uçlar ve taban', 'Uçları ev biçiminde kes, tepeye 35 mm delik aç. Tabanı aralarına bağla.', [[V.a440, 6]]); [0, L - t].forEach(x => K.P('Uç', KAY, x, 0, 0, t, D, H, [x ? 80 : -80, 0, 0], { note: 'Üst köşeler pahlı, Ø35 delik' })); K.P('Taban', KAY, t, 20, 0, L - 2 * t, D - 40, t);
    K.S('Yanlar ve sap', 'Yanları tak, sapı geçirip iki uçtan vidala. Kenarları iyice yuvarlat.', [[V.a440, 10]]); [0, D - t].forEach(y => K.P('Yan', KAY, t, y, 0, L - 2 * t, t, 85, [0, y ? 70 : -70, 0])); K.P('Sap', 'kavela35', t, D / 2 - 17.5, H - 45, L - 2 * t, 35, 35, [0, 0, 80], { note: 'Uçlardan geçer; tam boy kes' });
    K.S('Boya', 'Su bazlı, oyuncağa uygun boya kullan. 3 yaş altı için ağza sığan küçük parça yapma.', []);
    return K.end();
  },
},
{
  id: 'cekmeceli-bebek-evi', name: 'Çekmeceli Bebek Evi', cat: 'Çocuk Odası', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Üç katlı, çatılı bebek evi; altında oyuncak için iki çekmece var.',
  tools: [...TLV, 'Açı ölçer', 'Dekupaj testere'], extras: [TK, 'Duvar kağıdı artıkları'],
  params: [pq('W', 'Genişlik', 750, 1100, 10, 900), pq('H', 'Saçak yüksekliği', 900, 1200, 10, 1050), pq('D', 'Derinlik', 300, 400, 10, 340)],
  build(p) {
    const { W, H, D } = p, K = kit(), a = 35 * Math.PI / 180, ta = Math.tan(a), B = 50, iw = W - 2 * T, zd = B + T + 190, g = (H - zd - T) / 2;
    K.S('Gövde', 'Yanların üst kenarını 35° pahlı kes; istersen yanlara pencere oy. Katları bağla.', [[V.s450, 26]]);
    [0, W - T].forEach(x => K.parts.push(polyPart('Yan', MDF, 'y', 0, D, [[x, 0], [x + T, 0], [x + T, H + (x ? 0 : T * ta)], [x, H + (x ? T * ta : 0)]], 1, { ex: [x ? 150 : -150, 0, 0], band: H + D, note: 'Üst kenar 35° pahlı' }))); [B, zd, zd + g, H - T].forEach(z => K.P('Kat', MDF, T, 0, z, iw, D, T, null, { band: iw })); K.P('Baza', MDF, T, 20, 0, iw, T, B, [0, -110, 0]); K.P('Çekmece bölmesi', MDF, W / 2 - T / 2, 0, B + T, T, D, zd - B - T, [0, -200, 0], { band: 190 });
    K.S('Oda bölmeleri', 'Bölmeleri şaşırtmalı koy, içlerine kapı geçişi oy.', [[V.s450, 12]]); [[0.42, zd], [0.6, zd + g]].forEach(([q, z]) => K.P('Oda bölmesi', MDF, W * q, 0, z + T, T, D, g - T, [0, -260, 0], { band: g, note: 'Kapı geçişi oyulur' })); K.P('Çatı arası bölmesi', MDF, W / 2 - T / 2, 0, H, T, D, W / 2 * ta - 25, [0, -260, 0], { note: 'Üst uç mahya açısında' });
    const o = T / 2 / Math.cos(a), zt = H + W / 2 * ta + o, xo = 50, zo = H - xo * ta + o; K.S('Çatı ve arkalık', 'Çatıyı mahyada birleştir, arkalığı saçağa kadar çivile. Üstten duvara bağla.', [[V.s450, 12], [V.civi, nails(2 * (W + H))], [V.devr, 2]]);
    K.SY('Çatı', MDF, 0, D, -xo, zo, W / 2, zt, T, { ex: [-90, 0, 130], cutAngle: 55, band: D }); K.SY('Çatı', MDF, 0, D, W + xo, zo, W / 2, zt, T, { ex: [90, 0, 130], cutAngle: 55, band: D }); K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 170, 0]);
    const s1 = K.S('Çekmeceler', '', []), s2 = K.S('Ray ve klapa', '', []); let d; const w = (iw - T) / 2; [T, W / 2 + T / 2].forEach(x => { d = addDrawer(K.parts, { x0: x, iw: w, zf: B + T + 3, fh: zd - B - T - 6, D, sBox: s1, sFront: s2 }); });
    K.steps[s1 - 1].text = `2 kutu, her biri ${cm(d.bw)} × ${cm(d.Ls)} × ${cm(d.bh)}. Tabanı alttan çak.`; K.steps[s1 - 1].hw = [[V.s450, 16], [V.civi, 24]]; K.steps[s2 - 1].text = 'Yavaş kapanan ray kullan; parmak sıkışmaz. Klapaya kulp yerine tutma oyuğu aç.'; K.steps[s2 - 1].hw = [[`Frenli çekmece rayı ${cm(d.Ls)} (çift)`, 2], [V.s416, 32]];
    return K.end();
  },
},
/* ============================================================ MASA */
{
  id: 'ciftlik-masasi', name: 'Alt Bağlantılı Çiftlik Masası', cat: 'Mutfak', level: 3, time: '2 gün', src: 'populer',
  desc: 'Kalın ayaklı, altı H bağlantılı büyük yemek masası. Aynı ayakla bank da yapılır.',
  tools: [...TAH, 'Uzun işkence', 'Somun anahtarı'], extras: [TK, 'Poliüretan vernik'],
  params: [pq('L', 'Uzunluk', 1400, 2400, 10, 1900), pq('n', 'Tabla tahtası', 5, 7, 1, 6, 'adet'), pq('H', 'Yükseklik', 730, 780, 10, 760)],
  build(p) {
    const { L, n, H } = p, K = kit(), W = n * 140, k = 90, x1 = 150, zt = H - 20 - 18, i = 60;
    K.S('Ayaklar', 'Her ayak iki kalasın yapıştırılmasıyla 9×9,5 cm olur. İki ayağı üst başlık ve alt kuşakla birleştir.', [[V.a570, 24], ['Ahşap vidası 8×160', 16]]);
    [x1, L - x1 - k].forEach(x => { [i, W - i - 95].forEach(y => [0, 45].forEach(o => K.P('Ayak kalası', K95, x + o, y, 0, 45, 95, zt - 95))); K.P('Üst başlık', K95, x + 22, 20, zt - 95, 45, W - 40, 95, [0, 0, 100]); K.P('Alt kuşak', K95, x + 22, i + 95, 120, 45, W - 2 * i - 190, 95); });
    K.S('Boy bağlantısı', 'İki yanı ortadan geçen kalasla bağla, üstte iki boy kirişi koy.', [['Bijon cıvata M10×160 + somun', 6], [V.a570, 8]]);
    K.P('Alt boy kalası', K95, x1 + 67, W / 2 - 22.5, 120, L - 2 * x1 - 135, 45, 95, [0, 0, -120]); [i + 20, W - i - 65].forEach(y => K.P('Üst boy kirişi', K95, x1 + 67, y, zt - 95, L - 2 * x1 - 135, 45, 95, [0, 0, 100]));
    K.S('Tabla', 'Kontrplak alt tablanın üstüne tahtaları yapıştırıp alttan vidala; aralık kalmaz, tahta dönmez. Kenarı tahta şeritle kapat.', [[V.a440, n * 12], [V.sekiz, 8], [V.s416, 16]]);
    [0, L / 2].forEach(x => K.P('Alt tabla', KON, x, 0, zt, L / 2, W, 18, [0, 0, 150])); for (let j = 0; j < n; j++) K.P('Tabla tahtası', T140, 0, j * 140, zt + 18, L, 140, 20, [0, 0, 220]);
    K.S('Vernik', 'Zımparala, üç kat vernik sür. Son katı ince at.', [[V.ayak, 4]]);
    return K.end();
  },
},
);
