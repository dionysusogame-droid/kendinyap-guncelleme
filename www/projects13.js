/* Kendin Yap — 13. katalog: evcil hayvan mobilyaları ve küçük salon işleri (iç hesap mm) */
'use strict';

PROJECTS.push(
{
  id: 'kedi-kumu-dolabi', name: 'Kum Kabı Gizleyen Kedi Dolabı', cat: 'Banyo & Çamaşır', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'Kum kabı kapakların arkasında durur. Kedi yandaki delikten girer, önce paspaslı gözden geçer; patisindeki kum dolabın içinde kalır.',
  tools: [...TLV, ...D_TOOLS, 'Dekupaj testere', 'Çekiç'],
  extras: [TK, 'Sıhhi silikon', 'Kum tutan paspas', 'Kendinden yapışkanlı kenar fitili'],
  params: [pq('W', 'Genişlik', 850, 1200, 10, 950), pq('D', 'Derinlik', 450, 600, 10, 520), pq('H', 'Yükseklik', 550, 750, 10, 620), pq('g', 'Paspas gözü', 260, 340, 10, 280)],
  build(p) {
    const { W, D, H, g } = p, K = kit(), B = 60, z0 = B + T, hi = H - T - z0, gec = 220, bd = D - gec, zr = z0 + 320, kw = W - 3 * T - g;
    K.S('Giriş deliği', `Sol yana 22 cm çapında delik çiz: alt kenarı yerden ${cm(z0 + 70)} yukarıda, önden arkaya ortada. Bir köşesine matkapla delik aç, dekupajla çevresini kes. Kenarı zımparala, fitille kapat.`, [], { tip: 'Çiziğin üstüne kağıt bant yapıştır; dekupaj MDF-Lam yüzeyini daha az tırtıklar.' });
    const s = K.S('Gövde', `Alt tablayı ${cm(B)} yükseğe, üst tablayı en üste yanların arasına bağla. Bazayı 2 cm içeriden koy.`, [[V.s450, 16]]);
    carcass(K.parts, { W, H, D, B, s }); Object.assign(K.parts[0], { name: 'Giriş yanı', step: 1 }); K.parts[0].note = 'Ø22 cm giriş deliği açılır';
    K.S('Ara bölme', `Bölmeyi sol yandan ${cm(g)} içeriye, ön kenara hizalı bağla. Arkada ${cm(gec)} geçit kalır; kedi kum gözüne buradan döner.`, [[V.s450, 6]]);
    K.P('Ara bölme', MDF, T + g, 0, z0, T, bd, hi, [0, -240, 0], { band: 2 * hi });
    K.S('Malzeme rafı', `Kürek ve poşet rafını tabandan ${cm(320)} yukarıya, sol yanla bölmenin arasına vidala. Altında kedinin geçeceği boşluk kalır.`, [[V.s450, 4]]);
    K.P('Malzeme rafı', MDF, T, 0, zr, g, bd, T, [0, -240, 0], { band: 2 * g });
    const ha = H - 80;
    K.S('Arkalık ve hava boşluğu', 'Köşegenleri eşitle, arkalığı alta hizalayıp çivile. Üstte 8 cm açık kalır; koku ve nem buradan çıkar.', [[V.civi, nails(2 * ha + W)]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, ha, [0, 220, 0]);
    const d = K.S('Kapaklar', 'İki kapağı bindirme tak. İkisi de açılınca kum kabı önden rahat çıkar.', []);
    K.steps[d - 1].hw = addDoors(K.parts, { x0: 0, w: W, z0: B + 2, h: H - B - 4, n: 2, step: d }).hw;
    K.S('Yalıtım ve yerleştirme', 'Tabanın bütün iç birleşimlerine silikon çek, kuruyup kokusu çıkmadan kediyi alıştırma. Paspası sol göze, kum kabını sağ göze koy. Dolabı üstten duvara bağla, arkasında 2 cm hava payı bırak.', [[V.devr, 2], [V.dubel, 2]], { tip: 'İlk hafta kapakları açık bırak; kedi yeni yere daha kolay alışır.' });
    K.w.push(`Kum gözü içten ${fmt(kw)} × ${cm(D)}. Kum kabını kesimden önce ölç, iki yanda en az 2 cm pay bırak.`);
    if (kw < 480) K.w.push('Kum gözü 48 cm altında; büyük kum kabı sığmaz, genişliği artır.');
    K.w.push('Üst tabla eşya içindir, üstüne oturulmaz.');
    return K.end();
  },
},
{
  id: 'hayvan-rampasi', name: 'Koltuk Yanı Evcil Hayvan Rampası', cat: 'Oturma', level: 1, time: '3 saat', src: 'populer',
  desc: 'Yaşlı ya da kısa bacaklı köpek ve kediler koltuğa, yatağa zıplamadan çıkar. Üstü halı kaplı, kenarları çıtalıdır.',
  tools: [...TLV, 'Açı ölçer', 'Maket bıçağı'], extras: [TK, 'Kısa tüylü halı', 'Halı yapıştırıcısı', 'Kaymaz lastik pabuç'],
  params: [pq('H', 'Çıkış yüksekliği', 300, 600, 10, 420), pq('R', 'Yerdeki boy', 900, 1700, 10, 1250), pq('W', 'Genişlik', 350, 500, 10, 400)],
  build(p) {
    const { H, R, W } = p, K = kit(), t = 18, z0 = 20; let h1 = H - t;
    for (let i = 0; i < 6; i++) h1 = H - t * Math.hypot(1, (h1 - z0) / R);
    const k = (h1 - z0) / R, a = Math.atan(k), dg = Math.round(a * 180 / Math.PI), c = Math.cos(a), s = Math.sin(a), o0 = Math.min(40, 16 / k), iw = W - 2 * t, zt = y => z0 + y * k;
    K.S('Yanlar', `İki yanı aynı ölçüde kes: önde ${cm(z0)}, arkada ${cm(h1)} yüksek, boyu ${cm(R)}. Üst kenarın eğimi ${dg}°.`, [], { tip: 'İkisini ters yüz edip tek dikdörtgenden çıkarırsan daha az fire verir.' });
    [0, W - t].forEach(x => K.parts.push(polyPart('Yan', KON, 'x', x, t, [[0, 0], [R, 0], [R, h1], [0, z0]], 1, { ex: [x ? 160 : -160, 0, 0], note: 'Üst kenar eğik kesilir' })));
    K.S('Ara bağlar', 'Dört kadronu yanların arasına, dıştan ikişer vidayla bağla. Üstteki ikisi tablanın altında kalır, yanları açılmaktan korur.', [[V.a570, 16]]);
    [[R - 45, 0], [R - 45, zt(R - 45) - 45], [R * 0.45, 0], [R * 0.45, zt(R * 0.45) - 45]].forEach(([y, z], i) => { if (i === 3 && z < 47) return; K.P('Ara bağ', L45, t, y, z, iw, 45, 45, [0, 0, i % 2 ? 90 : -90]); });
    if (zt(R * 0.45) - 45 < 47) K.steps[1].hw = [[V.a570, 12]];
    K.S('Tabla', 'Tablayı yanların eğik kenarına tutkalla ve vidala. Alt ucunu yere doğru pahla; hayvan basamağa takılmasın.', [[V.a450, 2 * Math.ceil(R / 150)]]);
    K.parts.push(roofPanel('Tabla', KON, 0, W, 0, z0, R, h1, o0, 0, t, 3, { ex: [0, 0, 200], note: 'Alt ucu pahlanır' }));
    const Lc = Math.floor((R / c - 40) / 10) * 10, ym = R / 2, zm = zt(ym), q = t + 22.5;
    K.S('Halı ve kenar çıtaları', `Halıyı tablaya boydan yapıştır, sonra iki kenar çıtasını üstüne vidala. Çıtalar patinin yana kaymasını önler, halının kenarını da tutar.`, [[V.a440, 2 * Math.ceil(Lc / 250)]]);
    [0, W - 20].forEach(x => K.parts.push(slab('Kenar çıtası', C45, x, 20, ym - s * q, zm + c * q, Lc, 45, a * 180 / Math.PI, 4, { ex: [0, 0, 160], note: 'Üst köşeleri yuvarlat' })));
    K.S('Kaymaz pabuç ve deneme', 'Alt kenarlara lastik pabuç çak, rampayı koltuğa sıkı yasla. Elinle bastırıp kaymadığını gör, sonra hayvanı ödülle yavaşça alıştır.', [['Kaymaz lastik pabuç', 6]]);
    if (dg > 22) K.w.push(`Eğim ${dg}°. Yaşlı ya da eklemi ağrıyan hayvan için dik; yerdeki boyu uzat.`);
    K.w.push('Rampa hayvan içindir, insan ağırlığına göre değildir. Ağrılı ya da ameliyatlı hayvanda önce veterinere sor.');
    return K.end();
  },
},
{
  id: 'kopek-evi-konsol', name: 'Çubuklu Köpek Evi Konsolu', cat: 'Oturma', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Üstü konsol, içi köpek yuvası. Dört yanı çubuklu olduğu için havadar; çubuklu kapısı iki sürgüyle kapanır.',
  tools: [...TAH, 'Gizli vida (pocket hole) aparatı', 'Daire testere + kılavuz cetvel'], extras: [TK, 'Su bazlı, evcil hayvana uygun vernik', 'Yıkanır minder'],
  params: [pq('L', 'İç uzunluk', 600, 1100, 10, 850), pq('D', 'İç genişlik', 450, 750, 10, 560), pq('h', 'İç yükseklik', 480, 780, 10, 620), pq('m', 'En geniş çubuk aralığı', 20, 45, 5, 35)],
  build(p) {
    const { L, D, h, m } = p, K = kit(), k = 45, W = D + 2 * k, Y = L + 2 * k, za = 30, zk = za + k, zf = zk + 18, zu = zf + h, Hp = zu + k, zt = Hp;
    // aralık m'yi geçmesin diye çubuk sayısı yukarı yuvarlanır
    const sik = w => { const n = Math.ceil((w + m) / (45 + m)), g = (w - n * 45) / (n - 1); return { n, g, at: Array.from({ length: n }, (_, i) => i * (45 + g)) }; };
    const dw = D - 4, dz0 = zk + 2, dh = zu - 2 - dz0, cz = zu - zk, f = sik(L), b = sik(D), e = sik(dw - 90);
    K.S('Yan çerçeveler', `Her yanda alt ve üst kuşağın arasına ${f.n} çubuğu ${cm(f.g)} aralıkla diz. Kuşağın dışından çubuk ucuna birer vida at ve tutkalla, sonra iki ayağın arasına bağla.`, [[V.a570, f.n * 4 + 16]], { tip: 'Aralık boyunda iki takoz kes; her çubukta yeniden ölçmezsin.' });
    [0, W - k].forEach(x => {
      const o = x ? 140 : -140; [0, Y - k].forEach(y => K.P('Ayak', L45, x, y, 0, k, k, Hp, [o, 0, 0]));
      [za, zu].forEach(z => K.P('Yan kuşak', L45, x, k, z, k, L, k, [o, 0, 0]));
      f.at.forEach(a => K.P('Çubuk', C45, x ? W - 20 : 0, k + a, zk, 20, 45, cz, [o, 0, 0]));
    });
    K.S('Arka çerçeve', `Arka kuşakların arasına ${b.n} çubuğu ${cm(b.g)} aralıkla aynı yolla diz, yan çerçeveleri bununla birleştir.`, [[V.a570, b.n * 2 + 8]], { yaw: 145 });
    [za, zu].forEach(z => K.P('Ön-arka kuşak', L45, k, Y - k, z, D, k, k, [0, 160, 0]));
    b.at.forEach(a => K.P('Çubuk', C45, k + a, Y - 20, zk, 45, 20, cz, [0, 160, 0]));
    K.S('Ön kuşaklar ve taban kaydı', 'Öne alt ve üst kuşağı, tabanın altına orta kaydı bağla.', [[V.a570, 12]]);
    [za, zu].forEach(z => K.P('Ön-arka kuşak', L45, k, 0, z, D, k, k, [0, -160, 0]));
    K.P('Taban kaydı', L45, k, Y / 2 - k / 2, za, D, k, k, [0, 0, -100]);
    K.S('Taban', 'Tabanı yan kuşakların üstüne oturt, orta kayda da vidala. Vernikle; minder yıkanırken taban silinebilsin.', [[V.a440, 14]]);
    K.P('Taban', KON, 25, k, zk, W - 50, L, 18, [0, 0, 160]);
    K.S('Kapı', `Kapı çerçevesini ${fmt(dw)} × ${cm(dh)} kur, içine ${e.n} çubuğu ${cm(e.g)} aralıkla bağla. Menteşeyle ayağa as, karşı tarafa altlı üstlü iki sürgü tak.`, [['Gizli vida 32 mm', 8 + e.n * 2], ['Yaprak menteşe 60 mm', 2], ['Sürgü 60 mm', 2]]);
    const x0 = k + 2; [x0, x0 + dw - 45].forEach(x => K.P('Kapı dikmesi', C45, x, 0, dz0, 45, 20, dh, [0, -200, 0]));
    [dz0, dz0 + dh - 45].forEach(z => K.P('Kapı kaydı', C45, x0 + 45, 0, z, dw - 90, 20, 45, [0, -200, 0]));
    e.at.forEach(a => K.P('Kapı çubuğu', C45, x0 + 45 + a, 0, dz0 + 45, 45, 20, dh - 90, [0, -260, 0]));
    K.S('Üst tabla', 'Tablayı her yandan 2 cm taşır, üst kuşaklara 8 tipi sacla bağla. Bütün kenarları yuvarlat, içeride çıkan vida ucu kalmadığını elinle yokla.', [[V.sekiz, 8], [V.s416, 16]]);
    K.P('Tabla', KON, -20, -20, zt, W + 40, Y + 40, 18, [0, 0, 200]);
    K.w.push('Ölçüyü köpeğine göre ver: içeride dik durabilmeli, dönebilmeli, yan yatıp bacaklarını uzatabilmeli; otururken başının üstünde en az 5 cm kalmalı.');
    if (m > 25) K.w.push('Yavru ya da minik ırk başını çubukların arasına sokabilir; onlar için en geniş aralığı 2,5 cm ya da altına indir.');
    K.w.push('Köpeğin tasması içeride takılı kalmasın; çubuğa takılabilir. Kemirme huyu olan köpek için uygun değildir.');
    return K.end();
  },
},
{
  id: 'c-sehpa', name: 'Koltuğa Sokulan C Sehpa', cat: 'Salon', level: 1, time: '3–4 saat', src: 'populer',
  desc: 'Tabanı koltuğun altına girer, tablası kucağın hizasına gelir. Kahve, kitap ya da dizüstü bilgisayar için.',
  tools: TAH, extras: [TK, 'Ahşap yağı ya da vernik'],
  params: [pq('L', 'Tabla boyu', 360, 500, 10, 430), pq('D', 'Derinlik', 280, 420, 10, 340), pq('H', 'Yükseklik', 540, 700, 10, 620)],
  build(p) {
    const { L, D, H } = p, K = kit(), k = 45, zu = H - 18 - k, yy = [0, D - k];
    K.S('C çerçeveler', 'Dikmeyi alt ve üst kolun arasına tutkalla, kolların dışından ikişer uzun vida at. Aynısından iki tane yap; ikisi üst üste konunca tam örtüşmeli.', [['Ahşap vidası 6×100', 8]], { tip: 'Vida başlarını gömüp ağaç tıpayla kapat; alt taraf zemini çizmez.' });
    yy.forEach(y => { const o = y ? 120 : -120; K.P('Alt kol', L45, 0, y, 0, L, k, k, [0, o, 0]); K.P('Dikme', L45, 0, y, k, k, k, zu - k, [0, o, 0]); K.P('Üst kol', L45, 0, y, zu, L, k, k, [0, o, 0]); });
    K.S('Köşe takozları', 'Üçgen takozları dört iç köşeye tutkalla ve vidala. Tablanın ucuna yük binince köşeyi bunlar tutar; atlama.', [[V.a440, 16]]);
    yy.forEach(y => { K.parts.push(polyPart('Üst köşe takozu', KON, 'y', y + 13.5, 18, [[k, zu], [k, zu - 130], [k + 130, zu]], 2, { ex: [120, 0, 0], note: 'Üçgen kesilir' })); K.parts.push(polyPart('Alt köşe takozu', KON, 'y', y + 13.5, 18, [[k, k], [k + 80, k], [k, k + 80]], 2, { ex: [120, 0, 0], note: 'Üçgen kesilir' })); });
    K.S('Arka panel ve uç bağı', 'İki çerçeveyi dikmelerin arasındaki panelle birleştir. Alt kolların ucuna bağ koy; sehpa burulmaz.', [[V.a450, 12], [V.a570, 4]]);
    K.P('Arka panel', KON, 13.5, k, k, 18, D - 2 * k, zu - k, [-160, 0, 0]); K.P('Uç bağı', L45, L - k, k, 0, k, D - 2 * k, k, [140, 0, 0]);
    K.S('Tabla', 'Tablayı üst kollara alttan vidala, köşelerini yuvarlat. Yağla ya da vernikle, altına keçe yapıştır.', [[V.a450, 6], [V.ayak, 4]]);
    K.P('Tabla', KON, 0, -10, H - 18, L, D + 20, 18, [0, 0, 180], { note: 'Köşeleri yuvarlat' });
    K.w.push('Alt kollar 4,5 cm kalındır. Koltuğun altında en az 6 cm boşluk olduğunu ölç.');
    K.w.push('Tablaya yaslanma ya da oturma; yaklaşık 10 kg eşya için düşünülmüştür.');
    return K.end();
  },
},
);
