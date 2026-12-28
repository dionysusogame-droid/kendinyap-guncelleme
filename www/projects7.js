/* Kendin Yap — 7. katalog: bahçe, atölye, ev (iç hesap mm) */
'use strict';

const OUT = ['Dış cephe ahşap koruyucu', 'Galvaniz vida'];
/** w genişliğini b enindeki tahtalarla kaplar: başlangıç konumları + aralık */
function spread(w, b, gmin) { const n = Math.max(1, Math.floor((w + gmin) / (b + gmin))), g = n > 1 ? (w - n * b) / (n - 1) : 0; return { n, g, at: Array.from({ length: n }, (_, i) => n > 1 ? i * (b + g) : (w - b) / 2) }; }

PROJECTS.push(
{
  id: 'ayakli-bahce-yatagi', name: 'Ayaklı Bahçe Yatağı', cat: 'Bahçe & Balkon', level: 2, time: '4–5 saat', src: 'populer',
  desc: 'Eğilmeden ekim yapılan, bel hizasında sebze yatağı. Alt rafa saksı ve toprak torbası konur; balkonda da kullanılır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Zımba tabancası'], extras: [...OUT, 'Jeotekstil keçe'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 800, max: 1600, step: 10, def: 1200 },
    { id: 'Wd', label: 'Genişlik', min: 400, max: 600, step: 10, def: 500 },
    { id: 'H', label: 'Yükseklik', min: 700, max: 900, step: 10, def: 800 },
  ],
  build(p) {
    const { L, Wd, H } = p, k = 70, zb = H - 280, parts = [], sb = stepper(), w = [];
    const kg = Math.round((L - 40) * (Wd - 40) * 215 / 1e6 * 1.4 / 10) * 10;
    const s1 = sb.add({ title: 'Uç çerçeveleri', text: 'Her uçta iki ayağı iki sıra kısa tahta ve altta bir kuşakla birleştir. Ayaklar kutunun içinde kalır.', hw: [[V.a450, 20]] });
    [[20, 20], [L - 20 - k, 20], [20, Wd - 20 - k], [L - 20 - k, Wd - 20 - k]].forEach(([x, y]) => parts.push(part('Ayak', L70, [x, y, 0, k, k, H], s1)));
    [0, L - 20].forEach(x => [0, 1].forEach(r => parts.push(part('Kısa tahta', T140, [x, 20, zb + r * 140, 20, Wd - 40, 140], s1, { ex: [x ? 140 : -140, 0, 0] }))));
    [45, L - 65].forEach(x => parts.push(part('Alt kuşak', C45, [x, 20 + k, 150, 20, Wd - 40 - 2 * k, 45], s1)));
    const s2 = sb.add({ title: 'Uzun tahtalar ve taşıyıcılar', text: 'Uzun tahtaları ayaklara vidala. İç yüzün en altına taban taşıyıcı çıtaları bağla.', hw: [[V.a450, 16], [V.a440, 2 * Math.ceil(L / 200)]] });
    [0, Wd - 20].forEach(y => [0, 1].forEach(r => parts.push(part('Uzun tahta', T140, [0, y, zb + r * 140, L, 20, 140], s2, { ex: [0, y ? 160 : -160, 0] }))));
    [20, Wd - 40].forEach(y => parts.push(part('Taban taşıyıcı', C45, [20 + k, y, zb, L - 40 - 2 * k, 20, 45], s2)));
    const f = spread(L - 40 - 2 * k, 95, 8), r = spread(Wd - 40 - 2 * k, 95, 12);
    const s3 = sb.add({ title: 'Taban ve alt raf', text: `${f.n} taban tahtasını ${cm(f.g)} su aralığıyla taşıyıcılara, ${r.n} raf tahtasını alt kuşaklara vidala.`, hw: [[V.a440, f.n * 4 + r.n * 4]] });
    f.at.forEach(a => parts.push(part('Taban tahtası', A95, [20 + k + a, 20, zb + 45, 95, Wd - 40, 20], s3, { ex: [0, 0, 160] })));
    r.at.forEach(a => parts.push(part('Raf tahtası', A95, [0, 20 + k + a, 195, L, 95, 20], s3, { ex: [0, -200, 0] })));
    sb.add({ title: 'Keçe ve toprak', text: `Koruyucuyu sür ve kurut. İçini jeotekstille kapla, toprağı doldur. Islak toprakla yük yaklaşık ${kg} kg olur; balkonda taşıyıcı duvar kenarına koy.`, hw: [] });
    if (L > 1400) w.push('140 cm üstünde uzun kenar toprakla bel verir; ortaya bir ayak daha ekleyin.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'saksi-tezgahi', name: 'Saksı ve Fide Tezgahı', cat: 'Bahçe & Balkon', level: 2, time: '5 saat', src: 'populer',
  desc: 'Saksı değiştirmek ve fide dikmek için ayakta çalışılan tezgah. Arkada raf ve alet kancaları, altta depolama var.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS], extras: OUT,
  params: [
    { id: 'L', label: 'Uzunluk', min: 800, max: 1500, step: 10, def: 1100 },
    { id: 'D', label: 'Derinlik', min: 450, max: 650, step: 10, def: 550 },
    { id: 'H', label: 'Tezgah yüksekliği', min: 800, max: 950, step: 10, def: 880 },
  ],
  build(p) {
    const { L, D, H } = p, k = 45, za = H - 20 - 95, Hb = H + 480, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yan çerçeveler', text: `Ön ayaklar ${cm(H - 20)}, arka dikmeler ${cm(Hb)}. Her yanda üstte geniş kuşak, altta raf taşıyıcı.`, hw: [[V.a450, 16]] });
    [[0, 0, H - 20, 'Ön ayak'], [L - k, 0, H - 20, 'Ön ayak'], [0, D - k, Hb, 'Arka dikme'], [L - k, D - k, Hb, 'Arka dikme']].forEach(([x, y, h, n]) => parts.push(part(n, L45, [x, y, 0, k, k, h], s1)));
    [0, L - 20].forEach(x => { parts.push(part('Yan kuşak', A95, [x, k, za, 20, D - 2 * k, 95], s1, { ex: [x ? 120 : -120, 0, 0] })); parts.push(part('Raf taşıyıcı', C45, [x, k, 180, 20, D - 2 * k, 45], s1, { ex: [x ? 120 : -120, 0, 0] })); });
    const s2 = sb.add({ title: 'Uzun kuşaklar', text: 'Ön ve arka uzun kuşakla iki yanı birleştir, köşegenleri eşitle.', hw: [[V.a450, 8]] });
    [0, D - 20].forEach(y => parts.push(part('Uzun kuşak', A95, [k, y, za, L - 2 * k, 20, 95], s2, { ex: [0, y ? 150 : -150, 0] })));
    const t = spread(D - k, 95, 3), r = spread(D - 2 * k, 95, 12);
    const s3 = sb.add({ title: 'Tezgah ve alt raf tahtaları', text: `${t.n} tezgah tahtasını ${cm(t.g)}, ${r.n} raf tahtasını ${cm(r.g)} aralıkla vidala; su ve toprak aradan dökülür.`, hw: [[V.a440, (t.n + r.n) * 4]] });
    t.at.forEach(a => parts.push(part('Tezgah tahtası', A95, [0, a, H - 20, L, 95, 20], s3, { ex: [0, 0, 160] })));
    r.at.forEach(a => parts.push(part('Raf tahtası', A95, [0, k + a, 225, L, 95, 20], s3, { ex: [0, -200, 0] })));
    const s4 = sb.add({ title: 'Arka tahta ve üst raf', text: 'Arka tahtayı dikmelerin önüne, üst rafı dikmelerin tepesine vidala. Kancaları üst kuşağa diz.', hw: [[V.a440, 14], ['Alet kancası', 5]] });
    parts.push(part('Arka tahta', A95, [0, D - 65, H, L, 20, 95], s4, { ex: [0, -120, 0] }));
    parts.push(part('Üst kuşak', A95, [0, D - 65, Hb - 95, L, 20, 95], s4, { ex: [0, -120, 0] }));
    parts.push(part('Üst raf', T140, [0, D - 140, Hb, L, 140, 20], s4, { ex: [0, 0, 140] }));
    sb.add({ title: 'Koruma', text: 'Kenarları yuvarlat, 2 kat koruyucu sür. Ayak altlarına plastik pabuç tak.', hw: [[V.ayak, 4]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'bahce-koltugu', ayri: 'TAŞIYOR Sırt dikmesi', name: 'Minderli Bahçe Koltuğu / Kanepe', cat: 'Bahçe & Balkon', level: 3, time: '1 gün', src: 'populer',
  desc: 'Geniş kolçaklı, sırtı hafif yatık oturma grubu. Oturma genişliğini büyütünce tekli koltuk kanepeye döner.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer'], extras: [...OUT, 'Su itici kumaşlı minder (10–12 cm)'],
  params: [
    { id: 'S', label: 'Oturma genişliği', min: 550, max: 1900, step: 10, def: 650 },
    { id: 'D', label: 'Derinlik', min: 700, max: 850, step: 10, def: 780 },
    { id: 'zs', label: 'Oturak yüksekliği (mindersiz)', min: 280, max: 350, step: 10, def: 310 },
  ],
  build(p) {
    const { S, D, zs } = p, k = 70, L = S + 2 * k, za = 580, parts = [], sb = stepper(), mid = S > 1200;
    const s1 = sb.add({ title: 'Kol çerçeveleri', text: `Her yanda iki ayağı altta ve üstte kuşakla birleştir. Ayak boyu ${cm(za)}.`, hw: [[V.a570, 16]] });
    [0, L - k].forEach(x => {
      [0, D - k].forEach(y => parts.push(part('Ayak', L70, [x, y, 0, k, k, za], s1)));
      [zs - 115, za - 95].forEach(z => parts.push(part('Yan kuşak', K95, [x + 12.5, k, z, 45, D - 2 * k, 95], s1)));
    });
    const s2 = sb.add({ title: 'Oturak kirişleri', text: `İki kol çerçevesini ön ve arka kirişle birleştir.${mid ? ' Ortaya destek kirişi ve ayağı ekle.' : ''}`, hw: [[V.a570, 8 + (mid ? 6 : 0)]] });
    [12.5, D - 57.5].forEach(y => parts.push(part('Oturak kirişi', K95, [k, y, zs - 115, S, 45, 95], s2, { ex: [0, y > 20 ? 150 : -150, 0] })));
    if (mid) {
      parts.push(part('Orta kiriş', K95, [L / 2 - 22.5, 57.5, zs - 115, 45, D - 115, 95], s2));
      parts.push(part('Orta ayak', L70, [L / 2 - 35, D / 2 - 35, 0, 70, 70, zs - 115], s2, { ex: [0, 0, -100] }));
    }
    const f = spread(S, 95, 12);
    const s3 = sb.add({ title: 'Oturak lataları', text: `${f.n} latayı ${cm(f.g)} aralıkla kirişlere vidala.`, hw: [[V.a440, f.n * 4]] });
    f.at.forEach(a => parts.push(part('Oturak latası', A95, [k + a, 0, zs - 20, 95, D, 20], s3, { ex: [0, 0, 140] })));
    const y1 = D - 190, y2 = D - 75, z1 = zs + 5, z2 = zs + 470, Ln = Math.hypot(y2 - y1, z2 - z1), uy = (y2 - y1) / Ln, uz = (z2 - z1) / Ln, ang = Math.atan2(uz, uy) * 180 / Math.PI;
    const s4 = sb.add({ title: 'Sırtlık', text: `Sırt dikmelerini ${Math.round(90 - ang)}° geriye yatık kes; alttan oturak latasına, üstten arka ayağa takozla bağla. Sırt tahtalarını önlerine vidala.`, hw: [[V.a570, mid ? 12 : 8], [V.a440, (mid ? 6 : 4) * 4]] });
    [k, L - k - 45, ...(mid ? [L / 2 - 22.5] : [])].forEach(x => parts.push(strutX('Sırt dikmesi', L45, x, 45, y1, z1, y2, z2, 45, s4, { hz: [zs], ex: [0, 120, 0] })));
    for (let i = 0; i < 4; i++) { const d = 60 + i * 112; parts.push(slab('Sırt tahtası', A95, k, S, y1 + uy * d - uz * 32.5, z1 + uz * d + uy * 32.5, 95, 20, ang, s4, { ex: [0, -140, 60] })); }
    const s5 = sb.add({ title: 'Kolçaklar ve koruma', text: `Kolçağı çerçevenin üstüne vidala, köşelerini yuvarlat. Minder ölçüsü ${cm(S)} × ${cm(y1 - 20)}. Tüm yüzeylere 2 kat koruyucu sür.`, hw: [[V.a450, 8], [V.ayak, mid ? 5 : 4]] });
    [-25, L - k].forEach(x => parts.push(part('Kolçak', A95, [x, -20, za, 95, D + 20, 20], s5, { ex: [0, 0, 140] })));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'ayakli-paravan', name: 'Ayaklı Çıtalı Paravan', cat: 'Bahçe & Balkon', level: 1, time: '3 saat', src: 'populer',
  desc: 'Duvara bağlanmadan duran, yatay çıtalı bölme. Balkonda mahremiyet, bahçede gölge sağlar.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS], extras: OUT,
  params: [
    { id: 'W', label: 'Genişlik', min: 700, max: 1500, step: 10, def: 1000 },
    { id: 'H', label: 'Yükseklik', min: 1200, max: 1800, step: 10, def: 1600 },
    { id: 'gap', label: 'Çıta aralığı', min: 10, max: 50, step: 5, def: 20 },
  ],
  build(p) {
    const { W, H, gap } = p, F = 600, y = F / 2 - 22.5, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Ayaklar ve dikmeler', text: `Dikmeleri ${cm(F)} boyundaki ayakların tam ortasına oturt, alttan 2 uzun vida ile bağla.`, hw: [[V.a570, 4]] });
    [0, W - 45].forEach(x => { parts.push(part('Ayak', K95, [x, 0, 0, 45, F, 95], s1)); parts.push(part('Dikme', L45, [x, y, 95, 45, 45, H - 95], s1, { ex: [0, 0, 120] })); });
    const s2 = sb.add({ title: 'Payandalar', text: 'Dikmenin iki yanına 45° kesilmiş payanda koy; öne arkaya devrilmeyi bunlar önler.', hw: [[V.a450, 16]] });
    [0, W - 45].forEach(x => { parts.push(strutX('Payanda', L45, x, 45, y - 172, 103, y - 8, 267, 45, s2)); parts.push(strutX('Payanda', L45, x, 45, y + 217, 103, y + 53, 267, 45, s2)); });
    const z0 = 330, n = Math.floor((H - z0 + gap) / (45 + gap));
    const s3 = sb.add({ title: 'Çıtalar', text: `${n} çıtayı ${cm(gap)} aralıkla yukarıdan aşağı diz. Aralık için takoz kullan.`, hw: [[V.a440, n * 2]] });
    for (let i = 0; i < n; i++) parts.push(part('Çıta', C45, [0, y - 20, H - 45 - i * (45 + gap), W, 20, 45], s3, { ex: [0, -160, 0] }));
    sb.add({ title: 'Sabitle', text: 'Rüzgarlı yerde ayakları zemine vidala ya da üstlerine ağır saksı koy.', hw: [[V.lk, 4]] });
    if (H > 1500 || W > 1200) w.push('Bu boyda paravan rüzgarda yelken gibi çalışır; mutlaka zemine ya da korkuluğa bağlayın.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'teras-platformu', name: 'Alçak Ahşap Teras Platformu', cat: 'Bahçe & Balkon', level: 2, time: '1 gün', src: 'populer',
  desc: 'Bahçede oturma alanı ya da şezlong altı için zemine yakın döşeme. Kiriş sayısı ölçüye göre hesaplanır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Su terazisi', 'İp ve kazık'], extras: [...OUT, 'Çakıl ve yabani ot örtüsü', 'Beton plaka 30×30'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 1200, max: 3000, step: 10, def: 2400 },
    { id: 'Wd', label: 'Genişlik', min: 1200, max: 3000, step: 10, def: 2000 },
  ],
  build(p) {
    const { L, Wd } = p, n = Math.ceil((L - 45) / 400), st = (L - 45) / n, parts = [], sb = stepper();
    const rows = Math.ceil(Wd / 800) + 1, pads = (n + 1) * rows;
    const s2 = sb.add({ title: 'Zemin ve kiriş ızgarası', text: `Alanı düzle, ot örtüsü ve çakıl ser. ${pads} beton plakayı kiriş hatlarına en çok 80 cm arayla terazile. Ön ve arka kirişin arasına ${n + 1} ara kirişi ${cm(st)} aralıkla vidala. Köşegenleri eşitle.`, hw: [[V.a570, (n + 1) * 4]], tip: 'Ahşap toprağa değmesin; altından hava geçmeyen kiriş birkaç yılda çürür.' });
    [0, Wd - 45].forEach(y => parts.push(part('Çevre kirişi', K95, [0, y, 0, L, 45, 95], s2, { ex: [0, y ? 200 : -200, 0] })));
    for (let i = 0; i <= n; i++) parts.push(part('Ara kiriş', K95, [i * st, 45, 0, 45, Wd - 90, 95], s2));
    const f = spread(Wd, 140, 5);
    const s3 = sb.add({ title: 'Döşeme tahtaları', text: `${f.n} tahtayı ${cm(f.g)} aralıkla diz, her kirişe 2 vida at. Vida başlarını yüzeyle sıfırla.`, hw: [[V.a450, f.n * (n + 1) * 2]] });
    f.at.forEach(a => parts.push(part('Döşeme tahtası', T140, [0, a, 95, L, 140, 20], s3, { ex: [0, 0, 220] })));
    sb.add({ title: 'Koruma', text: 'Kesim uçları dahil her yere koruyucu sür; her yıl yenile.', hw: [] });
    return { parts, steps: sb.steps, warnings: ['Yalnızca zemine oturan alçak platform içindir. Yüksek teras ve balkon üstü taşıyıcı hesap ister.'] };
  },
},
{
  id: 'kum-havuzu', name: 'Gölgelikli Kum Havuzu', cat: 'Bahçe & Balkon', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'İki yanında oturma tahtası olan çocuk kum havuzu. Üstündeki çerçeveye güneşlik bezi gerilir.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS], extras: ['Çocuklara uygun su bazlı koruyucu', 'Jeotekstil keçe', 'Yıkanmış oyun kumu', 'Güneşlik bezi', 'Kapak brandası'],
  params: [
    { id: 'S', label: 'Kenar ölçüsü', min: 1000, max: 1800, step: 10, def: 1400 },
    { id: 'rows', label: 'Tahta sırası', min: 1, max: 2, step: 1, def: 2, unit: 'sıra' },
    { id: 'H', label: 'Gölgelik yüksekliği', min: 1400, max: 1800, step: 10, def: 1600 },
  ],
  build(p) {
    const { S, rows, H } = p, h = rows * 140, parts = [], sb = stepper();
    const lt = Math.round((S - 40) ** 2 * (h - 60) / 1e6 / 10) * 10;
    const s1 = sb.add({ title: 'Kasa ve dikmeler', text: 'Tahtaları dört köşe dikmesine vidala; dikmeler içeride kalır.', hw: [[V.a450, rows * 16]] });
    [[20, 20], [S - 65, 20], [20, S - 65], [S - 65, S - 65]].forEach(([x, y]) => parts.push(part('Dikme', L45, [x, y, 0, 45, 45, H - 45], s1)));
    for (let r = 0; r < rows; r++) {
      [0, S - 20].forEach(y => parts.push(part('Uzun tahta', T140, [0, y, r * 140, S, 20, 140], s1, { ex: [0, y ? 160 : -160, 0] })));
      [0, S - 20].forEach(x => parts.push(part('Kısa tahta', T140, [x, 20, r * 140, 20, S - 40, 140], s1, { ex: [x ? 160 : -160, 0, 0] })));
    }
    const s2 = sb.add({ title: 'Oturma tahtaları', text: 'Ön ve arka kenarın üstüne, dikmelerin arasına oturma tahtasını vidala. Köşeleri en az 5 mm yuvarlat.', hw: [[V.a450, 12]] });
    [0, S - 140].forEach(y => parts.push(part('Oturma tahtası', T140, [65, y, h, S - 130, 140, 20], s2, { ex: [0, 0, 120] })));
    const s3 = sb.add({ title: 'Gölgelik çerçevesi', text: 'Üst çıtaları dikmelerin tepesine bağla, bezi ger ve zımbala.', hw: [[V.a570, 8], [V.lk, 4]] });
    [20, S - 65].forEach(y => parts.push(part('Üst çerçeve', L45, [20, y, H - 45, S - 40, 45, 45], s3, { ex: [0, 0, 140] })));
    [20, S - 65].forEach(x => parts.push(part('Üst çerçeve yanı', L45, [x, 65, H - 45, 45, S - 130, 45], s3, { ex: [0, 0, 140] })));
    sb.add({ title: 'Sabitle ve doldur', text: `Kasayı zemine kazık ya da ankrajla bağla, rüzgarda bezi topla. Tabana keçe serip yaklaşık ${lt} litre kum doldur. Kullanılmadığında üstünü ört; kediler tuvalet yapar.`, hw: [['Zemin kazığı 40 cm', 4]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'futbol-kalesi', name: 'Bahçe Futbol Kalesi', cat: 'Bahçe & Balkon', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Çocuklar için ahşap iskeletli, fileli mini kale. İki kale için adedi değiştir.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer'], extras: [...OUT, 'Kale filesi'],
  params: [
    { id: 'W', label: 'Genişlik', min: 1000, max: 2400, step: 10, def: 1800 },
    { id: 'H', label: 'Yükseklik', min: 800, max: 1500, step: 10, def: 1200 },
    { id: 'qty', label: 'Adet', min: 1, max: 2, step: 1, def: 1, unit: 'adet' },
  ],
  build(p) {
    const { W, H, qty } = p, D = Math.round(H * 0.7 / 10) * 10, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Taban çerçevesi', text: `İki yan tabanı ve arka tabanı birleştir. Derinlik ${cm(D)}.`, hw: [[V.a570, 4 * qty]] });
    const s2 = sb.add({ title: 'Direkler', text: 'Ön direkleri yan tabanların önüne dik, üst direği aralarına bağla.', hw: [[V.a570, 8 * qty], [V.lk, 4 * qty]] });
    const s3 = sb.add({ title: 'Çaprazlar ve file', text: 'Direklerin tepesinden arka köşelere çapraz bağla, fileyi kancalarla as. Ön kenarları iyice yuvarlat.', hw: [[V.a570, 8 * qty], ['File kancası', 24 * qty]] });
    for (let q = 0; q < qty; q++) {
      const o = q * (D + 500);
      [0, W - 45].forEach(x => {
        parts.push(part('Yan taban', L45, [x, o + 45, 0, 45, D - 45, 45], s1));
        parts.push(part('Direk', L45, [x, o, 0, 45, 45, H], s2));
        parts.push(strutX('Çapraz', L45, x, 45, o + 45, H - 42, o + D - 34, 45, 45, s3));
      });
      parts.push(part('Arka taban', L45, [45, o + D - 45, 0, W - 90, 45, 45], s1, { ex: [0, 160, 0] }));
      parts.push(part('Üst direk', L45, [45, o, H - 45, W - 90, 45, 45], s2, { ex: [0, 0, 140] }));
    }
    sb.add({ title: 'Zemine sabitle', text: 'Kaleyi arka tabandan en az iki kazıkla yere bağla. Serbest duran kale, asılan çocuğun üstüne devrilebilir; sabitlemeden kullandırma.', hw: [['Zemin kazığı 40 cm', 4 * qty]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'torba-atma', name: 'Torba Atma Oyunu (Cornhole)', cat: 'Bahçe & Balkon', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Delikli eğik tahtaya kum torbası atılan bahçe oyunu. Tahta 61 × 122 cm, arka yükseklik 30,5 cm; yaygın oyun ölçüsüdür.',
  tools: [...BASE_TOOLS, 'Daire testere', 'Dekupaj testere', 'Pergel'], extras: ['Ahşap tutkalı (D3)', 'Yarı parlak vernik', 'Oyun torbası (8 adet)'],
  params: [{ id: 'qty', label: 'Tahta adedi', min: 1, max: 2, step: 1, def: 2, unit: 'adet' }],
  build(p) {
    const { qty } = p, W = 610, L = 1220, a = 9.1, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Çerçeve', text: 'Uzun ve kısa tahtaları dikdörtgen birleştir, köşegenleri eşitle.', hw: [[V.a440, 8 * qty]] });
    const s2 = sb.add({ title: 'Oyun yüzeyi ve delik', text: 'Kontrplağı çerçeveye vidala. Deliğin merkezi üst kenardan 23 cm, yanlardan ortada; çapı 15,2 cm. Dekupajla kes, kenarını zımparala.', hw: [[V.a440, 12 * qty]] });
    const s3 = sb.add({ title: 'Arka ayaklar', text: 'Ayakları çerçevenin içine, arka uca yakın bijonla bağla. Alt uçları yere düz basacak şekilde yaklaşık 9° kes. Bijonu gevşetince ayak içeri katlanır.', hw: [['Bijon cıvata M8×80 + somun', 2 * qty]] });
    for (let q = 0; q < qty; q++) {
      const o = q * (W + 300), R = { rot: { ax: 'x', deg: a, c: [0, 0, 0] }, cutAngle: 0 };
      [0, W - 20].forEach(x => parts.push(part('Uzun kenar', A95, [o + x, 0, 0, 20, L, 95], s1, R)));
      [0, L - 20].forEach(y => parts.push(part('Kısa kenar', A95, [o + 20, y, 0, W - 40, 20, 95], s1, R)));
      parts.push(part('Oyun yüzeyi', KON, [o, 0, 95, W, L, 18], s2, Object.assign({ ex: [0, 0, 160], note: 'Ø15,2 cm delik, merkezi üst kenardan 23 cm' }, R)));
      [20, W - 65].forEach(x => parts.push(part('Ayak', K95, [o + x, 1070, 0, 45, 95, 255], s3, { note: 'Alt uç yaklaşık 9° kesilir' })));
    }
    sb.add({ title: 'Vernik ve oyun', text: 'Yüzeye 2–3 kat vernik sür. Resmi oyunda tahtaların ön kenarları arası 8,2 m olur; çocuklar için yaklaştır.', hw: [] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'kus-yemligi', name: 'Çatılı Kuş Yemliği', cat: 'Bahçe & Balkon', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Yemi yağmurdan koruyan beşik çatılı, asmalı yemlik. Artan tahtalarla yapılır.',
  tools: [...BASE_TOOLS, 'Gönye testere'], extras: ['Su bazlı koruyucu (yalnızca çatının üstüne)', 'Asma ipi ya da zinciri'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 250, max: 450, step: 10, def: 320 },
    { id: 'W', label: 'Genişlik', min: 180, max: 260, step: 10, def: 210 },
  ],
  build(p) {
    const { L, W } = p, zt = 270, c = W / 2, parts = [], sb = stepper(), n = 10 / Math.SQRT2, r = 140 / Math.SQRT2;
    const s1 = sb.add({ title: 'Tepsi', text: 'Tabana 6 adet 5 mm su deliği aç, kenar çıtalarını vidala.', hw: [[V.a440, 10]] });
    parts.push(part('Taban', KON, [0, 0, 0, L, W, 18], s1));
    [0, W - 20].forEach(y => parts.push(part('Uzun kenar çıtası', C45, [0, y, 18, L, 20, 45], s1, { ex: [0, y ? 100 : -100, 0] })));
    [0, L - 20].forEach(x => parts.push(part('Kısa kenar çıtası', C45, [x, 20, 18, 20, W - 40, 45], s1, { ex: [x ? 100 : -100, 0, 0] })));
    const s2 = sb.add({ title: 'Dikmeler', text: 'Dikmelerin üst ucunu 45° beşik kes, tepsinin iki ucuna alttan vidala.', hw: [[V.a440, 4]] });
    [20, L - 40].forEach(x => parts.push(part('Dikme', C45, [x, c - 22.5, 18, 20, 45, zt - 40], s2, { note: 'Üst uç 45° beşik kesim' })));
    const s3 = sb.add({ title: 'Çatı', text: 'İki çatı tahtasını mahyada birleştirip dikmelere vidala. Mahyaya iki halka vida tak, ipi geçir.', hw: [[V.a440, 8], ['Halka vida', 2]] });
    parts.push(strutX('Çatı', T140, -20, L + 40, c - n, zt + n, c - r - n, zt - r + n, 20, s3, { cutAngle: 45, note: 'Mahya kenarı 45° pahlı', ex: [0, -50, 80] }));
    parts.push(strutX('Çatı', T140, -20, L + 40, c + n, zt + n, c + r + n, zt - r + n, 20, s3, { cutAngle: 45, note: 'Mahya kenarı 45° pahlı', ex: [0, 50, 80] }));
    sb.add({ title: 'Asma ve temizlik', text: 'Kedinin zıplayamayacağı yere as. Islanan yemi at, tepsiyi düzenli yıka.', hw: [] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'garaj-rafi', name: 'Ağır Yük Garaj Rafı', cat: 'Atölye', level: 1, time: '4 saat', src: 'populer',
  desc: 'Kalas dikmeli, kontrplak raflı açık depo rafı. Boya kutusu, plastik sandık ve alet çantaları için.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Daire testere'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 1000, max: 2400, step: 10, def: 1800 },
    { id: 'D', label: 'Derinlik', min: 400, max: 650, step: 10, def: 500 },
    { id: 'H', label: 'Yükseklik', min: 1500, max: 2200, step: 10, def: 1800 },
    { id: 'n', label: 'Raf', min: 3, max: 5, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { L, D, H, n } = p, mid = L > 1400, parts = [], sb = stepper(), z0 = 100, dz = (H - 113 - z0) / (n - 1);
    const xs = [0, L - 95, ...(mid ? [L / 2 - 47.5] : [])];
    const s1 = sb.add({ title: 'Ön ve arka merdivenler', text: `Dikmeleri yere yatır, raf kirişlerini arkalarına ${cm(dz)} aralıkla vidala. Aynısından bir tane daha yap; biri ön, biri arka.`, hw: [[V.a570, n * xs.length * 4]], tip: 'İki çerçeveyi üst üste işaretle; raflar terazide çıkar.' });
    xs.forEach(x => { parts.push(part('Dikme', K95, [x, 0, 0, 95, 45, H], s1)); parts.push(part('Dikme', K95, [x, D - 45, 0, 95, 45, H], s1)); });
    for (let i = 0; i < n; i++) [45, D - 90].forEach(y => parts.push(part('Raf kirişi', K95, [0, y, z0 + i * dz, L, 45, 95], s1)));
    const s2 = sb.add({ title: 'Raflar', text: 'İki çerçeveyi dik tut, rafları kirişlerin üstüne vidala. Raflar iki çerçeveyi birbirine bağlar.', hw: [[V.a440, n * 10]] });
    for (let i = 0; i < n; i++) parts.push(part('Raf', KON, [0, 45, z0 + i * dz + 95, L, D - 90, 18], s2, { ex: [0, 0, 140] }));
    const s3 = sb.add({ title: 'Arka çapraz ve duvar', text: 'Arkaya çapraz tahtayı vidala; yana yatmayı bu önler. Rafı üstten iki noktadan duvara bağla, ağırları alta koy.', hw: [[V.a450, 6], [V.lk, 2], [V.dubel, 2]], yaw: 145 });
    const cx = mid ? L / 2 + 47.5 : L;
    parts.push(strutY('Arka çapraz', A95, D, 20, 0, 200, cx, H - 200, 95, s3, { vt: [0, cx], ex: [0, 160, 0] }));
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'kose-tezgah', name: 'L Köşe Çalışma Tezgahı', cat: 'Atölye', level: 2, time: '1 gün', src: 'populer',
  desc: 'Atölye köşesini dolduran, iki kollu ve alt raflı tezgah. Bir kolda kesim, diğerinde montaj yapılır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Daire testere'], extras: ['Ahşap tutkalı (D3)', 'Tabla için yağ / vernik'],
  params: [
    { id: 'A', label: 'Uzun kol', min: 1200, max: 2400, step: 10, def: 2000 },
    { id: 'B', label: 'Kısa kol (köşe dahil)', min: 1300, max: 2400, step: 10, def: 1600 },
    { id: 'D', label: 'Derinlik', min: 500, max: 700, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 800, max: 950, step: 10, def: 880 },
  ],
  build(p) {
    const { A, B, D, H } = p, parts = [], sb = stepper(), zu = H - 18 - 95, zl = 150;
    const s1 = sb.add({ title: 'Çerçeveler', text: 'Her kol için bir üst, bir alt çerçeve yap. Kısa kol, uzun kolun ön kenarına dayanır.', hw: [] });
    const s2 = sb.add({ title: 'Ayaklar', text: `Ayakları çerçevelerin iç köşelerine bağla; alt çerçeve yerden ${cm(zl)}.`, hw: [[V.a570, 64]] });
    const s3 = sb.add({ title: 'İki kolu birleştir', text: 'Kolları yerinde terazile, temas eden kirişleri bijonla birbirine sık.', hw: [['Bijon cıvata M10×100 + somun', 4]] });
    const s4 = sb.add({ title: 'Tablalar ve raflar', text: 'Tablaları 20 cm arayla vidala; ek yeri iki kolun birleştiği kirişe gelir. Alt rafları ayakların arasına oturt.', hw: [[V.a440, Math.round((A + B) / 200) * 4 + 16]] });
    let sc = 0;
    const arm = (len, m) => {
      const P = (n, mt, b, s, e) => parts.push(part(n, mt, m(b), s, e ? { ex: e } : {})), c = len > 1100 ? Math.ceil(len / 800) - 1 : 0;
      [zu, zl].forEach(z => {
        P('Uzun kiriş', K95, [0, 0, z, len, 45, 95], s1); P('Uzun kiriş', K95, [0, D - 45, z, len, 45, 95], s1);
        for (let i = 0; i <= c + 1; i++) { P('Kısa kiriş', K95, [(len - 45) * i / (c + 1), 45, z, 45, D - 90, 95], s1); sc += 4; }
      });
      [[45, 45], [len - 115, 45], [45, D - 115], [len - 115, D - 115]].forEach(([u, v]) => P('Ayak', L70, [u, v, 0, 70, 70, H - 18], s2));
      P('Tabla', KON, [0, 0, H - 18, len, D, 18], s4, [0, 0, 180]);
      P('Alt raf', KON, [115, 0, zl + 95, len - 230, D, 18], s4, [0, 0, 100]);
    };
    arm(A, b => b);
    arm(B - D, b => [b[1], b[0] - (B - D), b[2], b[4], b[3], b[5]]);
    sb.steps[s1 - 1].hw = [[V.a570, sc]];
    return { parts, steps: sb.steps, warnings: s3 && B - D < 700 ? ['Kısa kol dar kalıyor; ölçüyü büyütün.'] : [] };
  },
},
{
  id: 'freze-tezgahi', name: 'Freze Tezgahı', cat: 'Atölye', level: 3, time: '1 gün', src: 'populer',
  desc: 'El frezesini ters bağlayıp profil açmak için siperli tezgah. Tabla çift kat kontrplak, siperde toz emme ağzı var.',
  tools: [...BASE_TOOLS, 'Daire testere + kılavuz', 'El frezesi', 'Dekupaj testere', '12 mm düz freze ucu'], extras: ['Ahşap tutkalı (D3)', 'Balmumu (tabla kayganlığı için)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 650, max: 1000, step: 10, def: 800 },
    { id: 'D', label: 'Derinlik', min: 500, max: 700, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 800, max: 950, step: 10, def: 880 },
  ],
  build(p) {
    const { W, D, H } = p, t = 18, sh = H - 2 * t, x0 = 60, iw = W - 2 * x0 - 2 * t, parts = [], sb = stepper(), yf = Math.round(D * 0.6);
    const s1 = sb.add({ title: 'Gövde', text: 'İki yan paneli ön ve arka kuşakla, altta rafla birleştir. Ön kuşak frezeye ulaşmak için dar tutulur.', hw: [[V.a450, 22]] });
    [x0, W - x0 - t].forEach(x => parts.push(part('Yan panel', KON, [x, 40, 0, t, D - 80, sh], s1, { ex: [x > x0 ? 150 : -150, 0, 0] })));
    parts.push(part('Ön kuşak', KON, [x0 + t, 40, sh - 80, iw, t, 80], s1, { ex: [0, -140, 0] }));
    parts.push(part('Arka kuşak', KON, [x0 + t, D - 40 - t, sh - 250, iw, t, 250], s1, { ex: [0, 140, 0] }));
    parts.push(part('Alt raf', KON, [x0 + t, 40, 150, iw, D - 80, t], s1));
    const s2 = sb.add({ title: 'Çift kat tabla', text: 'İki katı yüzeyden tutkallayıp vidala, düz zeminde ağırlık altında kurut. Ortasına freze plakasının ölçüsünde yuva aç; plaka tablayla tam sıfır olmalı.', hw: [[V.s416, 16], [V.a450, 8], ['Freze plakası (makineye uygun)', 1]], tip: 'Plaka yüksekte kalırsa parça takılır. Yuvanın köşelerine ayar vidası koy.' });
    [0, 1].forEach(i => parts.push(part('Tabla katı', KON, [0, 0, sh + i * t, W, D, t], s2, { ex: [0, 0, 140 + 80 * i], note: 'Freze plakası yuvası' })));
    const s3 = sb.add({ title: 'Siper', text: 'Siper tahtasını tabanına tam 90° bağla, köşelerini takozla. Ortasına uç için boşluk, arkasına emme ağzı aç. Siperi iki uçtan işkenceyle ya da kanal cıvatasıyla sabitle.', hw: [[V.a440, 14], ['Kanal cıvatası + yıldız somun', 2]] });
    parts.push(part('Siper', KON, [0, yf, H, W, t, 100], s3, { ex: [0, 0, 160], note: 'Ortada uç boşluğu' }));
    parts.push(part('Siper tabanı', KON, [0, yf + t, H, W, 100, t], s3, { ex: [0, 0, 160] }));
    [x0, W / 2 - 120, W / 2 + 102, W - x0 - t].forEach(x => parts.push(part('Siper takozu', KON, [x, yf + t, H + t, t, 82, 82], s3, { ex: [0, 0, 160] })));
    sb.add({ title: 'Anahtar ve güvenlik', text: 'Frezenin fişini ön tarafa taktığın acil durdurmalı anahtara bağla. Uç değiştirirken fişi çek. Parçayı ucun dönüş yönünün tersine besle, küçük parçada itme takozu kullan.', hw: [['Acil durdurmalı anahtar', 1], [V.ayak, 4]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'makine-ustu-tezgah', name: 'Çamaşır Makinesi Üstü Tezgah', cat: 'Banyo & Çamaşır', level: 1, time: '3 saat', src: 'populer',
  desc: 'Bir ya da yan yana iki makinenin üstünde katlama tezgahı. Önü açık kaldığı için makine çekilip çıkarılabilir.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi'], extras: ['Ahşap tutkalı (D3)', 'Su bazlı vernik (tabla)', 'Kenar silikonu'],
  params: [
    { id: 'n', label: 'Makine', min: 1, max: 2, step: 1, def: 2, unit: 'adet' },
    { id: 'mw', label: 'Makine genişliği', min: 550, max: 650, step: 5, def: 600 },
    { id: 'mh', label: 'Makine yüksekliği', min: 800, max: 900, step: 5, def: 850 },
    { id: 'D', label: 'Derinlik', min: 550, max: 700, step: 10, def: 640 },
  ],
  build(p) {
    const { n, mw, mh, D } = p, iw = n * (mw + 30) + 20, W = iw + 2 * T, zk = mh + 20, sh = zk + T, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Yanlar ve kayıtlar', text: `İç genişlik ${cm(iw)}, iç yükseklik ${cm(zk)}. Üste ön ve arka kayıt, arkaya iki kuşak bağla.`, hw: [[V.s450, 16]] });
    [0, W - T].forEach(x => parts.push(part('Yan', MDF, [x, 0, 0, T, D, sh], s1, { ex: [x ? 160 : -160, 0, 0], band: sh })));
    [0, D - 100].forEach(y => parts.push(part('Üst kayıt', MDF, [T, y, zk, iw, 100, T], s1, { ex: [0, 0, 120], band: y ? 0 : iw })));
    parts.push(part('Arka kuşak', MDF, [T, D - T, zk - 120, iw, T, 120], s1, { ex: [0, 160, 0] }));
    const s2 = sb.add({ title: 'Tezgah', text: 'Tablayı kayıtlardan alttan vidala; önden 2 cm taşar. Arkaya süpürgelik parçasını koy, çorap arkaya düşmez.', hw: [[V.a440, 12]] });
    parts.push(part('Tabla', KON, [0, -20, sh, W, D + 20, T], s2, { ex: [0, 0, 180] }));
    parts.push(part('Tabla arkalığı', KON, [0, D - T, sh + T, W, T, 80], s2, { ex: [0, 0, 220] }));
    sb.add({ title: 'Yerleştir', text: 'Tezgahı makinelerin üstünden geçir, terazile ve arka kuşaktan duvara bağla. Makineye değmesin; sıkma titreşimi tezgahı sallar.', hw: [[V.lk, 2], [V.dubel, 2], [V.ayak, 4]] });
    if (n === 2) w.push('İki makinelik açıklıkta tablaya ağır yük koymayın; ortası esner.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'katli-sebzelik', name: 'Katlı Sebzelik', cat: 'Mutfak', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Önü alçak dudaklı, üst üste gözlü patates-soğan dolabı. Önden açık olduğu için hava alır, tekerlekle çekilir.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, '25 mm panç'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 300, max: 600, step: 10, def: 420 },
    { id: 'D', label: 'Derinlik', min: 280, max: 400, step: 10, def: 340 },
    { id: 'n', label: 'Göz', min: 1, max: 4, step: 1, def: 3, unit: 'adet' },
    { id: 'g', label: 'Göz yüksekliği', min: 220, max: 320, step: 10, def: 250 },
  ],
  build(p) {
    const { W, D, n, g } = p, cz = 60, iw = W - 2 * T, h = n * (g + T) + T, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Gövde ve raflar', text: `Yanlara her göz için 4 adet 25 mm hava deliği aç. Tabanı, rafları ve üst tablayı ${cm(g)} aralıkla vidala.`, hw: [[V.s450, (n + 1) * 6]] });
    [0, W - T].forEach(x => parts.push(part('Yan', MDF, [x, 0, cz, T, D, h], s1, { ex: [x ? 140 : -140, 0, 0], band: h + D, note: 'Ø25 mm hava delikleri' })));
    for (let i = 0; i <= n; i++) parts.push(part('Raf / tabla', MDF, [T, 0, cz + i * (g + T), iw, D, T], s1, { band: iw }));
    const s2 = sb.add({ title: 'Ön dudaklar', text: 'Her gözün önüne 9 cm dudak parçasını yanlardan vidala.', hw: [[V.s450, n * 4]] });
    for (let i = 0; i < n; i++) parts.push(part('Ön dudak', MDF, [T, 0, cz + T + i * (g + T), iw, T, 90], s2, { ex: [0, -160, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık ve tekerlek', text: 'Arkalığı çivile, tabana 4 küçük tekerlek vidala. Patates ile soğanı ayrı gözlere koy; yan yana çabuk filizlenir.', hw: [[V.civi, nails(2 * (W + h))], ['Tabla tipi tekerlek 50 mm', 4], [V.s416, 16]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, cz, W, 3, h], s3, { ex: [0, 160, 0] }));
    if (n === 4) w.push('Dört gözlü yapıda ağır sebzeyi alta koyun ve üstten duvara bağlayın.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'battaniye-merdiveni', name: 'Battaniye Merdiveni', cat: 'Salon', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Duvara yaslanan, yuvarlak basamaklı dekoratif merdiven. Battaniye, havlu ya da çamaşır asılır; üstüne çıkılmaz.',
  tools: [...BASE_TOOLS, 'Gönye testere', '35 mm ahşap matkap ucu', 'Açı ölçer'], extras: ['Ahşap tutkalı (D3)', 'Ahşap yağı'],
  params: [
    { id: 'W', label: 'Genişlik', min: 400, max: 700, step: 10, def: 500 },
    { id: 'H', label: 'Yükseklik', min: 1400, max: 2000, step: 10, def: 1700 },
    { id: 'n', label: 'Basamak', min: 3, max: 6, step: 1, def: 5, unit: 'adet' },
  ],
  build(p) {
    const { W, H, n } = p, y2 = H * Math.tan(12 * Math.PI / 180), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yan kollar', text: 'İki kolun alt ve üst uçlarını 12° kes. Basamak yerlerine 35 mm çaplı, 2,5 cm derin kör delik aç; iki kolu birlikte işaretle.', hw: [] });
    [0, W - 45].forEach(x => parts.push(strutX('Yan kol', L45, x, 45, 0, 0, y2, H, 45, s1, { bos: 'u', note: `${n} adet Ø35 kör delik` })));
    const s2 = sb.add({ title: 'Basamaklar', text: `Basamak boyu ${cm(W - 90)} görünür, her uçtan 2,5 cm deliğe girer; çubuğu ${cm(W - 40)} kes. Tutkalla geçir, arkadan birer vida at ve işkenceyle sık.`, hw: [[V.a440, n * 2]] });
    for (let i = 0; i < n; i++) { const t = 0.16 + i * 0.74 / (n - 1); parts.push(part('Basamak', 'kavela35', [45, y2 * t - 17.5, H * t - 17.5, W - 90, 35, 35], s2, { ex: [0, -120, 0], note: `Geçme payıyla ${cm(W - 40)} kes` })); }
    sb.add({ title: 'Duvara emniyet', text: 'Alt uçlara kaymaz keçe yapıştır, üstten küçük bir köşebentle duvara bağla. Çocuk tırmanabilir; bağlamadan bırakma.', hw: [[V.ayak, 2], [V.lk, 1], [V.dubel, 1]] });
    return { parts, steps: sb.steps, warnings: ['Bu bir askılıktır, üzerine çıkılmaz.'] };
  },
},
{
  id: 'acik-gardirop', name: 'Açık Giyinme Ünitesi', cat: 'Yatak Odası', level: 2, time: '1 gün', src: 'populer',
  desc: 'Kadron iskeletli, kapaksız giyinme rafı. Ortada katlı giysi rafları, iki yanda askı boruları, altta ayakkabı yeri.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Daire testere + kılavuz'], extras: ['Ahşap tutkalı (D3)', 'Su bazlı vernik'],
  params: [
    { id: 'L', label: 'Genişlik', min: 1500, max: 2400, step: 10, def: 2200 },
    { id: 'H', label: 'Yükseklik', min: 1800, max: 2200, step: 10, def: 2000 },
    { id: 'D', label: 'Derinlik', min: 400, max: 550, step: 10, def: 480 },
    { id: 'n', label: 'Orta raf', min: 2, max: 5, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { L, H, D, n } = p, k = 45, xm = Math.round(L * 0.33), xs = [0, xm, L - xm - k, L - k], parts = [], sb = stepper(), w = [];
    const zb = 120, zt = H - 300, zz = [zb, zt], gap = (zt - zb) / (n + 1), side = xm - k;
    const s1 = sb.add({ title: 'Dört çerçeve', text: `Her çerçevede iki dikme ve derinlik kuşakları var. Ortadaki iki çerçeveye orta rafların kuşaklarını da ${cm(gap)} aralıkla ekle.`, hw: [[V.a570, 16 + n * 8 + 8]] });
    xs.forEach((x, i) => {
      [0, D - k].forEach(y => parts.push(part('Dikme', L45, [x, y, 0, k, k, H], s1)));
      [...zz, H - 63, ...(i === 1 || i === 2 ? Array.from({ length: n }, (_, j) => zb + gap * (j + 1)) : [])].forEach(z => parts.push(part('Derinlik kuşağı', L45, [x, k, z, k, D - 2 * k, k], s1)));
    });
    const s2 = sb.add({ title: 'Boydan raflar', text: 'Çerçeveleri dik tut; alt, üst ve tepe rafını dikmelerin arasına, kuşakların üstüne vidala. Çerçeveleri birbirine bu raflar bağlar.', hw: [[V.a440, 36]] });
    [...zz, H - 63].forEach(z => parts.push(part('Boydan raf', KON, [0, k, z + k, L, D - 2 * k, 18], s2, { ex: [0, 0, 140] })));
    const s3 = sb.add({ title: 'Orta raflar ve borular', text: `Orta rafları yerleştir. İki yandaki askı borularını üst rafın altına, dikmeler arasına tak.`, hw: [[V.a440, n * 6], [`Askı borusu ${cm(side)}`, 2], ['Askı borusu tutucu', 4]] });
    for (let j = 0; j < n; j++) parts.push(part('Orta raf', KON, [xm, k, zb + gap * (j + 1) + k, L - 2 * xm, D - 2 * k, 18], s3, { ex: [0, -220, 0] }));
    const s4 = sb.add({ title: 'Arka çapraz ve duvar', text: 'Arkaya çapraz tahtayı vidala, ünitenin her çerçevesini üstten duvara bağla. Askılar dolunca yük öne ve yana biner.', hw: [[V.a450, 8], [V.lk, 4], [V.dubel, 4]], yaw: 145 });
    parts.push(strutY('Arka çapraz', A95, D, 20, 0, 200, L, H - 400, 95, s4, { vt: [0, L], ex: [0, 160, 0] }));
    if (L - 2 * xm > 800) w.push('Orta raf açıklığı 80 cm üstünde; ağır giyside esner.');
    if (D < 450) w.push('45 cm altı derinlikte askıdaki omuzlar dışarı taşar.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'mama-standi', name: 'Köpek / Kedi Mama Standı', cat: 'Oturma', level: 1, time: '2 saat', src: 'populer',
  desc: 'İki kabın tablaya oturduğu ayaklı mama standı. Yüksekliği hayvanın boyuna göre ayarlanır, kaplar kaymaz.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Dekupaj testere', 'Pergel'], extras: ['Ahşap tutkalı (D3)', 'Suya dayanıklı, kuruyunca zararsız vernik', 'Kenarlı metal kap (2 adet)'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 400, max: 750, step: 10, def: 560 },
    { id: 'Wd', label: 'Derinlik', min: 240, max: 360, step: 10, def: 280 },
    { id: 'H', label: 'Yükseklik', min: 160, max: 400, step: 10, def: 240 },
    { id: 'cap', label: 'Kap delik çapı', min: 110, max: 220, step: 5, def: 170 },
  ],
  build(p) {
    const r = tableFrame(p, { legMat: L45, k: 45, i: 10, shelves: [], finish: 'Kenarları yuvarlat, delik içleri dahil 3 kat vernik sür; dökülen su kontrplağı şişirir.' });
    r.steps[r.steps.length - 2].text += ` Bağlamadan önce tablaya iki adet ${cm(p.cap)} çapında delik aç; çapı kabın kenarının altından ölç, kenarı tablaya otursun.`;
    if (2 * p.cap + 90 > p.L || p.cap + 60 > p.Wd - 60) r.warnings.push('Bu delik çapı tablaya dar geliyor; standı büyütün ya da küçük kap kullanın.');
    return r;
  },
},
{
  id: 'resim-rafi', name: 'Resim ve Kitap Rafı', cat: 'Raf & Depolama', level: 1, time: '1 saat', src: 'populer',
  desc: 'Önü dudaklı ince duvar rafı. Çerçeveler duvara çivi çakmadan dizilir, yeri istendiği gibi değişir.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'Su terazisi', 'Darbeli matkap'], extras: ['Ahşap tutkalı (D3)', 'Boya ya da yağ'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 400, max: 1800, step: 10, def: 1000 },
    { id: 'qty', label: 'Adet', min: 1, max: 4, step: 1, def: 2, unit: 'adet' },
  ],
  build(p) {
    const { L, qty } = p, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Rafı topla', text: 'Taban tahtasını sırt tahtasının önüne, dudak çıtasını tabanın ön kenarına tutkal ve vida ile bağla. Vida başlarını macunla kapat.', hw: [[V.a440, qty * Math.ceil(L / 200) * 2 + 2]] });
    for (let q = 0; q < qty; q++) {
      const z = q * 450;
      parts.push(part('Sırt', A95, [0, 95, z, L, 20, 95], s1, { ex: [0, 120, 0] }));
      parts.push(part('Taban', A95, [0, 0, z, L, 95, 20], s1));
      parts.push(part('Dudak', C45, [0, -20, z, L, 20, 45], s1, { ex: [0, -120, 0] }));
    }
    sb.add({ title: 'Duvara as', text: 'Sırt tahtasından terazide duvara dübelle. Birden çok rafta aralığı en büyük çerçevene göre ayarla.', hw: [[V.dubel, qty * Math.max(2, Math.ceil(L / 500))]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'kasa-rafi', name: 'Plastik Kasa Rafı ve Tezgahı', cat: 'Atölye', level: 1, time: '3 saat', src: 'populer',
  desc: 'Hazır plastik kasaların çekmece gibi sürüldüğü raf. Ray gerekmez; kasa alt kenarından kızaklara oturur, üstü tezgah olur.',
  tools: [...BASE_TOOLS, 'Daire testere + kılavuz'], extras: ['Ahşap tutkalı (D3)', 'Mum (kızaklara)', 'Plastik kasa'],
  params: [
    { id: 'c', label: 'Sütun', min: 1, max: 4, step: 1, def: 3, unit: 'adet' },
    { id: 'r', label: 'Sıra', min: 1, max: 4, step: 1, def: 2, unit: 'adet' },
    { id: 'bw', label: 'Kasa genişliği', min: 280, max: 420, step: 5, def: 400 },
    { id: 'bd', label: 'Kasa derinliği', min: 380, max: 600, step: 5, def: 600 },
    { id: 'bh', label: 'Kasa yüksekliği', min: 150, max: 340, step: 5, def: 220 },
  ],
  build(p) {
    const { c, r, bw, bd, bh } = p, t = 18, g = bw + 10, W = c * g + (c + 1) * t, D = bd + 10, rh = bh + 65, H = r * rh + 2 * t, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Kızakları dikmelere bağla', text: `Dikmeleri yere yatır, kızak çıtalarını ${cm(rh)} aralıkla vidala. Karşılıklı kızaklar aynı yükseklikte olsun.`, hw: [[V.s416, 2 * c * r * 4]], tip: 'Önce kasayı al ve ölç; tabanı konik kasalarda genişliği alttan değil en geniş yerden ölç.' });
    for (let i = 0; i <= c; i++) parts.push(part('Dikme', KON, [i * (g + t), 0, t, t, D, H - 2 * t], s1));
    for (let i = 0; i < c; i++) for (let j = 0; j < r; j++) [t + i * (g + t), t + i * (g + t) + g - 20].forEach(x => parts.push(part('Kızak', C45, [x, 0, t + j * rh, 20, D, 45], s1)));
    const s2 = sb.add({ title: 'Alt, üst ve arka', text: `Alt ve üst tablayı dikmelere vidala, arkaya kuşakları bağla. Göz genişliği ${cm(g)}, yani kasanın iki yanında toplam 1 cm boşluk.`, hw: [[V.a450, (c + 1) * 8], [V.a440, (c + 1) * 4]] });
    [0, H - t].forEach(z => parts.push(part('Alt / üst tabla', KON, [0, 0, z, W, D, t], s2, { ex: [0, 0, z ? 180 : -120] })));
    [t, H - t - 95].forEach(z => parts.push(part('Arka kuşak', A95, [0, D, z, W, 20, 95], s2, { ex: [0, 140, 0] })));
    sb.add({ title: 'Kasaları sür', text: 'Kızaklara mum sür, kasaları yerleştir. Kasayı tamamen dışarı çekerken alttan tut; durdurucu yoktur. Yüksek rafı duvara bağla.', hw: [['Plastik kasa', c * r], [V.ayak, 4], [V.lk, 2], [V.dubel, 2]] });
    if (H > 1100) w.push('Bu yükseklikte üstü tezgah olarak kullanılamaz; rafı mutlaka duvara bağlayın.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
);
