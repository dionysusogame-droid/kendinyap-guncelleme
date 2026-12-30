/* Kendin Yap — 13. katalog: evcil hayvan mobilyaları, salon, antre ve temizlik dolapları (iç hesap mm) */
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
{
  id: 'supurge-dolabi', name: 'Süpürge ve Temizlik Dolabı', cat: 'Banyo & Çamaşır', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Bir yanda süpürge, paspas ve dik şarjlı süpürge için boy göz, öbür yanda kova ve deterjan rafları. Hepsi iki kapağın arkasında kalır.',
  tools: [...TLV, ...D_TOOLS, 'Çekiç', '60 mm delik testeresi', 'Su terazisi'],
  extras: [TK, 'Yaylı sap tutucu', 'Plastik damla tepsisi'],
  params: [pq('W', 'Genişlik', 600, 900, 10, 700), pq('H', 'Yükseklik', 1800, 2200, 10, 1950), pq('D', 'Derinlik', 350, 500, 10, 400), pq('c', 'Boy göz iç genişliği', 220, 320, 10, 270), pq('n', 'Ayarlı raf', 2, 5, 1, 4, 'adet')],
  build(p) {
    const { W, H, D, c, n } = p, K = kit(), B = 80, z0 = B + T, ih = H - T - z0, sap = 1500, xR = 2 * T + c, rw = W - T - xR, kova = 420, zk = 1200;
    const s = K.S('Gövde ve ara dikme', `Alt tablayı ${cm(B)} yükseğe, üst tablayı en üste yanların arasına bağla. Ara dikmeyi sol yandan ${cm(c)} net açıklıkla ikisinin arasına koy.`, [[V.s450, 22]], { tip: 'Gövdeyi yerde yatık topla. Ayağa kaldırırken tavana çarpmasın diye yan köşegenini tavan yüksekliğiyle karşılaştır.' });
    carcass(K.parts, { W, H, D, B, s });
    K.P('Ara dikme', MDF, T + c, 0, z0, T, D, ih, [0, -240, 0], { band: ih, note: 'Raf pimi delikleri açılır' });
    K.S('Boy göz', `Üst rafı tabandan net ${cm(sap)} yukarıya bağla; uzun saplar altına sığar. Askı kuşağını arka kenara hizalı, altı tabandan ${cm(zk)} yukarıda vidala. Sap tutucular ince arkalığa değil bu kuşağa girer.`, [[V.s450, 8], ['Yaylı sap tutucu', Math.floor(c / 90)], [V.s416, 2 * Math.floor(c / 90)]], { tip: 'En uzun sapını önce ölç. 150 cm\'den uzunsa bu rafı hiç takma, göz tepeye kadar açık kalsın.' });
    K.P('Üst raf', MDF, T, 0, z0 + sap, c, D, T, [0, -240, 0], { band: c });
    K.P('Askı kuşağı', MDF, T, D - T, z0 + zk, c, T, 100, [0, -300, 0], { band: 2 * c });
    const g = (ih - kova - n * T) / n;
    K.S('Kova gözü ve raflar', `Sağda en alt göz ${cm(kova)} yüksekliğindedir, kova buraya girer. Üstüne ${n} rafı pimlerle ${cm(g)} arayla diz.`, [[V.pim, n * 4]]);
    for (let i = 0; i < n; i++) K.P('Ayarlı raf', MDF, xR + 1, 20, z0 + kova + i * (g + T), rw - 2, D - 20, T, [0, -260, 0], { band: rw - 2 });
    K.S('Arkalık ve hava delikleri', 'Arkalığın bir alt, bir üst köşesine 6 cm çapında delik aç, menfez tak. Köşegenleri eşitleyip arkalığı çivile. Şarjlı süpürge koyacaksan priz hizasına kablo deliği de aç.', [[V.civi, nails(2 * (W + H) + ih)], ['Yuvarlak havalandırma menfezi Ø60', 2]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 220, 0], { note: 'İki Ø6 cm hava deliği' });
    const d = K.S('Kapaklar', 'Menteşe çanaklarını aç, iki kapağı bindirme tak. Üç yandan ayarlayıp aradaki boşluğu eşitle.', []);
    K.steps[d - 1].hw = addDoors(K.parts, { x0: 0, w: W, z0: B + 2, h: H - B - 4, n: 2, step: d }).hw;
    K.S('Duvara bağla ve yerleştir', 'Dolabı terazile, üstten iki noktadan duvara bağla. Boy gözün tabanına damla tepsisi koy; paspası suyu süzülmeden asma.', [[V.devr, 2], [V.dubel, 2]]);
    K.w.push('Yüksek ve sığ dolaptır; duvara bağlamadan kullanma.');
    K.w.push('Çocuk olan evde deterjanı üst raflara koy, kapağa çocuk kilidi tak. Çamaşır suyuyla asitli temizleyiciyi (tuz ruhu, kireç çözücü) aynı rafa koyma; karışırsa zehirli gaz çıkar.');
    if (rw < 280) K.w.push(`Sağ göz ${cm(rw)}; çoğu kova sığmaz. Genişliği artır ya da boy gözü daralt.`);
    return K.end();
  },
},
{
  id: 'plak-dolabi', name: 'Pikap ve Plak Dolabı', cat: 'Salon', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Pikap üstte, amfi açık gözde, plaklar kapakların arkasında dik durur. Bölmeler plakların yana yatıp eğilmesini önler.',
  tools: [...TLV, ...D_TOOLS, 'Çekiç', 'Su terazisi'], extras: [TK],
  params: [pq('W', 'Genişlik', 800, 1200, 10, 1000), pq('D', 'Derinlik', 370, 450, 10, 400), pq('H', 'Yükseklik', 640, 820, 10, 700), pq('n', 'Plak gözü', 3, 5, 1, 4, 'adet')],
  build(p) {
    const { W, D, H, n } = p, K = kit(), B = 80, z0 = B + T, hp = 340, iw = W - 2 * T, gw = (iw - (n - 1) * T) / n, zr = z0 + hp, zu = zr + T, hu = H - T - zu, mid = iw > 900, adet = Math.floor(gw / 40) * 10, xs = Array.from({ length: n - 1 }, (_, i) => T + gw + i * (gw + T));
    const s = K.S('Gövde', `Alt tablayı ${cm(B)} yükseğe, üst tablayı en üste yanların arasına bağla. Bazayı 2 cm içeriden koy.`, [[V.s450, 16]]);
    carcass(K.parts, { W, H, D, B, s });
    K.S(mid ? 'Ara raf ve orta dikme' : 'Ara raf', `${mid ? 'Orta dikmeyi tezgahta ara rafın ortasına alttan vidala. ' : ''}Ara rafı alt tabladan net ${cm(hp)} yukarıya, yanların dışından bağla.${mid ? ' Dikmenin üst ucunu üst tabladan vidala; pikabın durduğu tabla esnemez.' : ''}`, [[V.s450, mid ? 12 : 6]], { tip: `Rafı iki yanda ${cm(hp)} boyunda takozlara oturtursan elle tutman gerekmez.` });
    K.P('Ara raf', MDF, T, 0, zr, iw, D, T, [0, -240, 0], { band: iw });
    if (mid) K.P('Orta dikme', MDF, W / 2 - T / 2, 0, zu, T, D, hu, [0, -240, 0], { band: hu });
    K.S('Plak bölmeleri', `${n - 1} bölmeyi önden sür, ${cm(gw)} net aralıkla diz. Alttan alt tabladan, üstten ara raftan üçer vidayla bağla. Plak gözü net ${cm(hp)} yüksektir; 31,5 cm plak kapağı rahat girer.`, [[V.s450, (n - 1) * 6]], { tip: `Aralık için ${cm(gw)} boyunda bir takoz kes, hepsini onunla diz.${mid && n % 2 === 0 ? ' Ortadaki bölmenin üst vidalarını orta dikmenin iki yanından eğik at.' : ''}` });
    xs.forEach(x => K.P('Plak bölmesi', MDF, x, 0, z0, T, D, hp, [0, -240, 0], { band: hp }));
    K.S('Arka baza ve taban desteği', 'Gövdeyi yan yatır. Arka bazayı yanların arasına, destekleri tam bölmelerin altına koy. Destekleri tutkalla, ön ve arka bazanın dışından ikişer vidayla bağla. Plağın ağırlığı buradan zemine iner; atlama.', [[V.s450, 4 + (n - 1) * 4]]);
    K.P('Arka baza', MDF, T, D - T, 0, iw, T, B, [0, 120, 0]);
    xs.forEach(x => K.P('Taban desteği', MDF, x, 20 + T, 0, T, D - 20 - 2 * T, B, [0, 0, -120]));
    const uw = mid ? (iw - T) / 2 : iw;
    K.S('Arkalık', 'Üst gözün arkasına gelecek yere 6 cm çapında kablo ve hava delikleri aç. Köşegenleri eşitle, arkalığı çivile.', [[V.civi, nails(2 * (W + H) + W + (n - 1) * hp)]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 220, 0], { note: 'Kablo ve hava delikleri açılır' });
    const d = K.S('Kapaklar', 'İki kapağı plak gözlerinin önüne bindirme tak. Üst göz açık kalır; amfi ısınır, önünü kapatma.', []);
    K.steps[d - 1].hw = addDoors(K.parts, { x0: 0, w: W, z0: B + 2, h: zu - B - 4, n: 2, step: d }).hw;
    K.S('Yerleştirme', 'Dolabı terazile ve arkadan duvara bağla. Pikabın altına lastik ped koy, hoparlörü aynı tablaya koyma; titreşim iğneye geçer.', [[V.devr, 2], [V.dubel, 2], [V.ayak, 6]], { tip: 'Plakları dik ve hafif sıkı diz. Yarı boş gözde plak yana yatar, zamanla eğilir.' });
    K.w.push(`Her göz yaklaşık ${adet} plak alır; bir plak kapağıyla 250–300 gram gelir. Dolu dolap toplam ${Math.round(adet * n * 0.28 / 5) * 5} kg kadar plak taşır, doluyken kaldırıp taşıma.`);
    K.w.push(`Üst göz net ${fmt(uw)} × ${fmt(hu)} × ${cm(D)}. Amfiyi önce ölç; üstünde en az 5 cm hava payı bırak.`);
    if (uw < 450) K.w.push('Çoğu amfi 43–45 cm genişliktedir; bu göze sığmayabilir. Genişliği artır.');
    if (gw > 300) K.w.push('Plak gözü 30 cm üstünde; plaklar yana yatar. Göz sayısını artır.');
    return K.end();
  },
},
{
  id: 'petek-ortusu', name: 'Çıtalı Petek Örtüsü', cat: 'Salon', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'Kalorifer peteğini gizleyen, üstü raf olan çıtalı örtü. Ön panel mıknatısla tutunur; vanaya ulaşmak için çekip alırsın.',
  tools: [...TAH, 'Daire testere + kılavuz cetvel', 'Su terazisi', 'Darbeli matkap'],
  extras: [TK, 'Su bazlı boya ya da vernik', 'Isı yansıtıcı folyo (petek arkası için)'],
  params: [pq('pw', 'Petek genişliği (vana dahil)', 500, 1500, 10, 1000), pq('ph', 'Petek üstü, yerden', 550, 850, 10, 720), pq('pd', 'Petek önü, duvardan', 90, 200, 5, 130)],
  build(p) {
    const { pw, ph, pd } = p, K = kit(), W = pw + 100 + 2 * T, D = pd + 60, h = ph + 100, iw = W - 2 * T, zl = 80, zt = ph - 25, f = spread(W, 45, 25), za = zl + 30, zb = zt - 30 - 95;
    K.S('Yanlar', `İki yanı ${cm(D)} derin, ${cm(h)} yüksek kes. Duvardaki süpürgeliğin kalınlığı kadar arka alt köşeyi oy; yan duvara tam yaslansın. İçlerine, ön kenardan 2 cm geriye dayama çıtasını vidala.`, [[V.a440, 8]], { tip: 'Peteği soğukken ölç. Vananın ve borunun en dışa çıkan yerini de hesaba kat.' });
    [0, W - T].forEach(x => { const o = x ? 150 : -150; K.P('Yan', KON, x, 0, 0, T, D, h, [o, 0, 0], { note: 'Süpürgelik payı oyulur' }); K.P('Dayama çıtası', C45, x ? W - T - 20 : T, 20, 0, 20, 45, h - 45, [o * 0.5, 0, 0]); });
    K.S('Kuşaklar', 'Arka kuşağı duvar tarafına, ön kuşağı ön kenara, ikisini de üst hizada yanların arasına bağla. Ön kuşağın altı açık kalır; sıcak hava oradan odaya çıkar.', [[V.a450, 8]]);
    K.P('Arka kuşak', C45, T, D - 20, h - 45, iw, 20, 45, [0, 140, 0]); K.P('Ön kuşak', C45, T, 0, h - 45, iw, 20, 45, [0, -140, 0]);
    K.S('Tabla', 'Tablayı önden ve yanlardan 2 cm taşır, arkada duvara sıfır tut. Kuşaklara alttan vidala.', [['Ahşap vidası 4×30', 4 + 2 * Math.ceil(iw / 300)]]);
    K.P('Tabla', KON, -20, -20, h, W + 40, D + 20, T, [0, 0, 160]);
    K.S('Oturma takozları', `Takozları yanların iç yüzüne, üstü yerden ${cm(za)} olacak şekilde vidala. Ön panelin ağırlığını bunlar taşır.`, [[V.a440, 4]]);
    [T, W - T - 45].forEach(x => K.P('Oturma takozu', C45, x, 0, za - 45, 45, 20, 45, [0, -160, 0]));
    K.S('Çıtalı ön panel', `İki taşıyıcı tahtayı yere paralel koy, üstüne ${f.n} çıtayı ${cm(f.g)} aralıkla diz. Her çıtayı arkadan ikişer vidayla bağla. Taşıyıcılar yanların arasına rahat girsin diye ${cm(4)} kısa kesilir.`, [['Ahşap vidası 4×30', f.n * 4]], { tip: 'Çıtaları dizmeden önce boya. Dizdikten sonra aralarına fırça zor girer.' });
    [za, zb].forEach(z => K.P('Panel taşıyıcısı', A95, T + 2, 0, z, iw - 4, 20, 95, [0, -220, 0]));
    f.at.forEach(a => K.P('Çıta', C45, a, -20, zl, 45, 20, zt - zl, [0, -320, 0]));
    K.S('Mıknatıs ve montaj', `Mıknatısları üst taşıyıcının uçlarına, karşılıklarını dayama çıtasına tak. Örtüyü peteğe ortala: yanlarda 5 cm, önde 4 cm, üstte 10 cm boşluk kalmalı. Arka kuşaktan duvara bağla, paneli takozlara oturtup yasla.`, [['Kapak mıknatısı', 4], [V.dubel, 3]]);
    K.w.push('Yalnız sıcak sulu kalorifer peteği içindir. Elektrikli ısıtıcının, sobanın ya da kombinin önüne yapılmaz; yangın çıkarır.');
    K.w.push('Alttaki ve üstteki açıklıkları kapatma, içine eşya koyma. Örtü ısının bir kısmını keser; çok soğuk günde ön paneli çıkar.');
    K.w.push('Termostatik vana örtünün içinde kalırsa odayı olduğundan sıcak sanıp erken kapanır. Uzaktan algılayıcılı başlık tak ya da vanayı dışarıda bırak.');
    K.w.push('Tabla hafif süs eşyası içindir; üstüne oturulmaz, elektronik eşya konmaz.');
    return K.end();
  },
},
{
  id: 'anahtar-dolabi', name: 'Mektup Gözlü Anahtar Dolabı', cat: 'Antre', level: 1, time: '3 saat', src: 'populer',
  desc: 'Kapı girişine asılan küçük duvar dolabı. Anahtarlar kapağın arkasında kancada, mektup ve cüzdan üstteki açık gözde durur.',
  tools: [...TAH, 'Su terazisi', 'Darbeli matkap'], extras: [TK, 'Ahşap yağı ya da vernik'],
  params: [pq('W', 'Genişlik', 260, 460, 10, 320), pq('H', 'Yükseklik', 340, 540, 10, 420), pq('D', 'Derinlik', 100, 160, 5, 120)],
  build(p) {
    const { W, H, D } = p, K = kit(), t = 20, iw = W - 2 * t, zs = H - t - 130 - t, ih = zs - t, sira = Math.floor(ih / 110), kn = Math.floor((iw - 20) / 50);
    K.S('Kasa', `Alt, ara ve üst tablayı yanların arasına bağla. Ara raf üst gözü net ${cm(130)}, anahtar gözünü net ${cm(ih)} bırakır.`, [[V.a450, 12]], { tip: 'Kayın serttir; 3 mm kılavuz delik açmadan vida atma, parça yarılır.' });
    [0, W - t].forEach(x => K.P('Yan', KAY, x, 0, 0, t, D, H, [x ? 110 : -110, 0, 0]));
    [0, zs, H - t].forEach((z, i) => K.P('Yatay parça', KAY, t, 0, z, iw, D, t, [0, 0, (i - 1) * 70]));
    K.S('Sırtlar', 'İki sırt parçasını gözlerin içine, arka kenara hizalı bağla. Dolabı duvarda bu parçalar taşır.', [[V.a450, 12]], { yaw: 145 });
    K.P('Alt sırt', KAY, t, D - t, t, iw, t, ih, [0, 120, 0]); K.P('Üst sırt', KAY, t, D - t, zs + t, iw, t, 130, [0, 120, 0]);
    K.S('Ön dudak', 'Dudağı ara rafın ön kenarına, yanların arasına bağla; zarflar öne kaymaz.', [[V.a440, 2]]);
    K.P('Ön dudak', C45, t, 0, zs + t, iw, 20, 45, [0, -120, 0]);
    K.S('Kancalar', `Alt sırta ${sira} sıra, sıra başına ${kn} kanca tak. Kancaların arası 5 cm, sıraların arası 11 cm olsun.`, [['Vidalı küçük kanca', sira * kn]], { tip: 'Kancaları kapaktan önce tak, içeride elin rahat döner.' });
    K.S('Kapak', 'Kapağı yanların önüne bindirme koy, bir yana iki küçük menteşeyle as. Karşı yana mıknatıs, öne düğme kulp tak.', [['Yaprak menteşe 40 mm', 2], ['Kapak mıknatısı', 1], [V.kulp, 1]]);
    K.P('Kapak', KAY, 2, -t, 2, W - 4, t, zs + t - 4, [0, -200, 0]);
    K.S('Yağla ve as', 'Kenarları yuvarlat, iki kat yağla. Göz hizasına terazile; iki sırttan ikişer vidayla duvara bağla.', [[V.dubel, 4]]);
    K.w.push('Yedek ev ve araba anahtarını dış kapının camından ya da aralığından görünecek yere asma.');
    return K.end();
  },
},
);
