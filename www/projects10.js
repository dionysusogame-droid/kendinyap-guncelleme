/* Kendin Yap — 10. katalog: bahçe, atölye, çocuk (iç hesap mm) */
'use strict';

/** Tahta sıralı kasa: köşe dikmeleri içeride (dış mekan) */
function plankBox(K, x, y, z, L, D, rows, h, e) {
  const q = e == null ? 130 : e;
  [[20, 20], [L - 65, 20], [20, D - 65], [L - 65, D - 65]].forEach(([a, b]) => K.P('Köşe dikmesi', L45, x + a, y + b, z, 45, 45, h || rows * 140));
  for (let r = 0; r < rows; r++) {
    [0, D - 20].forEach(b => K.P('Uzun tahta', T140, x, y + b, z + r * 140, L, 20, 140, [0, b ? q : -q, 0]));
    [0, L - 20].forEach(a => K.P('Kısa tahta', T140, x + a, y + 20, z + r * 140, 20, D - 40, 140, [a ? q : -q, 0, 0]));
  }
}
const KECE = 'Jeotekstil keçe';

PROJECTS.push(
{
  id: 'blok-bank', name: 'Dolu Ayaklı Blok Bank', cat: 'Bahçe & Balkon', level: 2, time: '5 saat', src: 'populer',
  desc: 'Yan yana dizilmiş kalaslardan, ayakları dolu görünen ağır bank. Uçtan uca geçen çubuk cıvatalarla sıkılır.',
  tools: [...TAH, 'Uzun matkap ucu 10 mm', 'Somun anahtarı'], extras: OUT,
  params: [pq('L', 'Uzunluk', 1000, 1800, 10, 1400), pq('n', 'Kalas sırası', 4, 8, 1, 6, 'adet'), pq('H', 'Yükseklik', 420, 480, 10, 450)],
  build(p) {
    const { L, n, H } = p, K = kit(), s = 65, D = n * 45 + (n - 1) * 20;
    K.S('Delme', 'Bütün oturak kalaslarını üst üste sık, uçlardan 5 ve 15 cm içeride cıvata deliklerini birlikte del. Ayak parçalarını da aynı şablonla del.', []);
    for (let i = 0; i < n; i++) K.P('Oturak kalası', K95, 0, i * s, H - 95, L, 45, 95, [0, 0, 60 + (i % 2) * 60]);
    K.S('Ayak blokları', 'Her kalasın altına, iki uca ikişer dikme koy. Dikme üst ucunu kalasa 8×160 vidayla da bağla.', [['Ahşap vidası 8×160', n * 4]]);
    for (let i = 0; i < n; i++) [0, 95, L - 190, L - 95].forEach(x => K.P('Ayak dikmesi', K95, x, i * s, 0, 95, 45, H - 95, [0, 0, -100]));
    K.S('Ara takozlar ve sıkma', `Sıraların arasına takozları koy, çubuk cıvataları geçir, ${cm(D)} derinlikte sık. Takozlar suyun akmasını da sağlar.`, [['Çubuk cıvata M10 (metre)', Math.ceil(6 * (D + 40) / 1000)], ['M10 somun + geniş pul', 12]]);
    for (let i = 0; i < n - 1; i++) [70, L - 115].forEach(x => K.P('Ara takoz', C45, x, i * s + 45, 60, 45, 20, H - 100, [0, 0, 160]));
    K.S('Koruma', 'Kesim uçlarına bolca koruyucu sür, ayak altına plastik pabuç koy.', [[V.ayak, 8]]);
    return K.end();
  },
},
{
  id: 'saksili-bank', name: 'İki Saksılı Bank', cat: 'Bahçe & Balkon', level: 2, time: '1 gün', src: 'populer',
  desc: 'İki büyük saksının arasına kurulan bank. Saksılar toprakla dolunca bank yerinden oynamaz.',
  tools: TAH, extras: [...OUT, KECE],
  params: [pq('S', 'Saksı kenarı', 400, 600, 10, 480), pq('L', 'Oturak uzunluğu', 900, 1500, 10, 1200), pq('H', 'Oturak yüksekliği', 420, 480, 10, 450)],
  build(p) {
    const { S, L, H } = p, K = kit(), rows = 4, zt = H - 20;
    K.S('İki saksı', 'Her saksı için dört dikmenin dışına dört sıra tahta vidala.', [[V.a450, rows * 32]]);
    [0, S + L].forEach(x => plankBox(K, x, 0, 0, S, S, rows));
    K.S('Saksı tabanları', 'Dikmelerin arasına taban tahtalarını çıtaya oturt, 1 cm su aralığı bırak.', [[V.a440, 32]]);
    const f = spread(S - 130, 95, 10);
    [0, S + L].forEach(x => { [20, S - 40].forEach(y => K.P('Taban çıtası', C45, x + 65, y, 60, S - 130, 20, 45)); f.at.forEach(a => K.P('Taban tahtası', A95, x + 65 + a, 20, 105, 95, S - 40, 20, [0, 0, 160])); });
    K.S('Oturak kirişleri', `İki kalası saksı duvarlarına, üstleri ${cm(zt)} yükseklikte olacak şekilde bağla. Saksı içinden 45 mm dikme parçasıyla arkala; yalnız tahtaya vidalama.`, [['Bijon cıvata M8×100 + somun', 8], ['Galvaniz kiriş pabucu', 4]]);
    const y0 = 30, d = S - 60;
    [y0 + 20, y0 + d - 65].forEach(y => K.P('Oturak kirişi', K95, S, y, zt - 95, L, 45, 95, [0, y > 100 ? 140 : -140, 0]));
    [S - 65, S + L + 20].forEach(x => K.P('Arka takviye', K95, x, 65, zt - 95, 45, S - 130, 95, [0, 0, 200]));
    K.S('Oturak', 'Oturak tahtalarını kirişlere vidala, saksılara keçe ser ve toprakla doldur.', [[V.a440, spread(L - 10, 95, 8).n * 4]]);
    const o = spread(L - 10, 95, 8); o.at.forEach(a => K.P('Oturak tahtası', A95, S + 5 + a, y0, zt, 95, d, 20, [0, 0, 140]));
    if (L > 1400) K.w.push('Bu açıklıkta üç kişi oturacaksa ortaya bir ayak ekleyin.');
    return K.end();
  },
},
{
  id: 'pencere-saksisi', name: 'Pencere Önü Saksısı', cat: 'Bahçe & Balkon', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Pencere altına ya da balkon duvarına konsolla asılan uzun saksı.',
  tools: [...TAH, 'Darbeli matkap'], extras: [...OUT, KECE],
  params: [pq('L', 'Uzunluk', 500, 1400, 10, 900), pq('D', 'Derinlik', 180, 260, 10, 220)],
  build(p) {
    const { L, D } = p, K = kit(), n = L > 1000 ? 3 : 2, z = 180, h = 140 + 20;
    K.S('Kasa', 'Tabana 15 cm arayla 10 mm su deliği aç. Kenarları tabanın üstüne vidala.', [[V.a440, 20]]);
    K.P('Taban', KON, 0, 0, z, L, D, 18, null, { note: 'Ø10 mm su delikleri' });
    [0, D - 20].forEach(y => K.P('Uzun kenar', T140, 0, y, z + 18, L, 20, 140, [0, y ? 110 : -110, 0])); [0, L - 20].forEach(x => K.P('Kısa kenar', T140, x, 20, z + 18, 20, D - 40, 140, [x ? 110 : -110, 0, 0]));
    K.S('Konsollar', `${n} konsolu yap: duvar dikmesi, yatay kol ve çapraz. Islak toprakla yaklaşık ${Math.round(L * D * 140 / 1e6 * 1.4 + 8)} kg taşır.`, [[V.a570, n * 5]]);
    for (let i = 0; i < n; i++) { const x = 60 + i * (L - 165) / (n - 1); K.P('Duvar dikmesi', L45, x, D, 0, 45, 45, z + 100, [0, 90, 0]); K.P('Yatay kol', L45, x, 20, z - 45, 45, D - 20, 45, [0, 0, -80]); K.SX('Çapraz', L45, x, 45, D - 8, 43, D - 92, 127, 45, { ex: [0, 0, -80] }); }
    K.S('Asma', 'Dikmeleri dolu duvara en az 10 mm dübelle bağla, kasayı konsollara vidala. Sokağa bakan pencerede kasayı ayrıca çelik telle emniyete al.', [['Duvar dübeli 10×100', n * 2], [V.a450, n * 2]]);
    K.w.push('Yüksek kattaki saksı düşerse can yakar; dübelin tuttuğundan emin olun ve emniyet teli takın.');
    return K.end();
  },
},
{
  id: 'kafesli-saksi', name: 'Tekerlekli Kafesli Saksı', cat: 'Bahçe & Balkon', level: 2, time: '5 saat', src: 'populer',
  desc: 'Arkasında sarmaşık kafesi olan uzun saksı. Balkonda yeşil bölme yapar, tekerlekle yer değiştirir.',
  tools: TAH, extras: [...OUT, KECE],
  params: [pq('L', 'Uzunluk', 600, 1200, 10, 900), pq('D', 'Derinlik', 330, 450, 10, 380), pq('H', 'Kafes yüksekliği', 1100, 1700, 10, 1500)],
  build(p) {
    const { L, D, H } = p, K = kit(), z = 70, rows = 2, f = spread(L - 130, 20, 130), nz = Math.floor((H - z - 330) / 150);
    K.S('Kasa', 'Ön dikmeler kısa, arka dikmeler kafes boyunca uzun. Tahtaları dışlarına vidala.', [[V.a450, 32]]);
    [[20, 20, 280], [L - 65, 20, 280], [20, D - 65, H - z], [L - 65, D - 65, H - z]].forEach(([x, y, h]) => K.P(h > 300 ? 'Arka dikme' : 'Ön dikme', L45, x, y, z, 45, 45, h));
    for (let r = 0; r < rows; r++) { [0, D - 20].forEach(y => K.P('Uzun tahta', T140, 0, y, z + r * 140, L, 20, 140, [0, y ? 130 : -130, 0])); [0, L - 20].forEach(x => K.P('Kısa tahta', T140, x, 20, z + r * 140, 20, D - 40, 140, [x ? 130 : -130, 0, 0])); }
    K.S('Taban ve tekerlek', 'Taban panelini kasanın altına vidala, 10 mm su delikleri aç. Dört frenli tekerleği dikmelerin altına denk getir.', [[V.a450, 14], ['Frenli döner tekerlek 75 mm', 4], [V.a440, 16]]);
    K.P('Taban', KON, 0, 0, z - 18, L, D, 18, [0, 0, -90], { note: 'Ø10 mm su delikleri' });
    K.S('Kafes', `Yatay çıtaları dikmelerin önüne ${cm(150)} arayla, dikey çıtaları onların önüne bağla.`, [[V.a440, nz * 2 + 4 + f.n * nz]]);
    for (let i = 0; i <= nz; i++) K.P('Yatay çıta', C45, 20, D - 85, z + 300 + i * 150 > H - 45 ? H - 45 : z + 300 + i * 150, L - 40, 20, 45, [0, -110, 0]);
    f.at.forEach(a => K.P('Dikey çıta', C45, 65 + a, D - 130, z + 285, 20, 45, H - z - 285, [0, -170, 0]));
    K.w.push('Boşken ve rüzgarda kafes devirir; toprağı doldurmadan sarmaşık bağlamayın, rüzgarlı balkonda duvara sabitleyin.');
    return K.end();
  },
},
{
  id: 'karsilama-saksisi', name: 'Fenerli Kapı Önü Saksısı', cat: 'Bahçe & Balkon', level: 1, time: '3 saat', src: 'populer',
  desc: 'Direğine fener ya da isim tabelası asılan kare saksı. Kapı girişine konur.',
  tools: TAH, extras: [...OUT, KECE, 'Fener ya da küçük tabela'],
  params: [pq('S', 'Saksı kenarı', 350, 500, 10, 420), pq('H', 'Direk yüksekliği', 900, 1500, 10, 1250), pq('A', 'Kol uzunluğu', 250, 400, 10, 320)],
  build(p) {
    const { S, H, A } = p, K = kit(), y = S - 90;
    K.S('Kasa', 'Dört köşe dikmesinin dışına iki sıra tahta vidala, tabanı alttan bağla.', [[V.a450, 40]]);
    plankBox(K, 0, 0, 18, S, S, 2); K.P('Taban', KON, 0, 0, 0, S, S, 18, [0, 0, -90], { note: 'Ø10 mm su delikleri' });
    K.S('Direk', 'Direği arka sol iç köşeye, iki kenar tahtasına da vidalayarak dik. Toprak ağırlığı direği tutar.', [[V.a570, 8]]);
    K.P('Direk', L70, 65, y, 18, 70, 70, H - 18, [0, 0, 160], { note: 'Tepe ucu piramit pahlı' });
    K.S('Kol', 'Kolu direğin yanına, altına 45° çaprazla bağla. Kancaları vidala.', [[V.a570, 6], ['Kapalı kanca', 2]]);
    K.P('Kol', L45, 135, y + 12, H - 130, A, 45, 45, [110, 0, 0]); K.SY('Kol çaprazı', C45, y + 24, 20, 140, H - 290, 290, H - 142, 45, { ex: [110, 0, 0] });
    if (A > S - 60) K.w.push('Kol saksıdan dışarı taşıyor; yalnızca hafif tabela asın.');
    return K.end();
  },
},
{
  id: 'merdiven-saksi', name: 'Merdiven Tipi Saksılık', cat: 'Bahçe & Balkon', level: 2, time: '5 saat', src: 'populer',
  desc: 'Duvara yaslanan iki kalas arasında kademeli ekim kutuları. Az yerde baharat ve çiçek yetiştirir.',
  tools: [...TAH, 'Açı ölçer'], extras: [...OUT, KECE],
  params: [pq('W', 'Genişlik', 500, 900, 10, 700), pq('H', 'Yükseklik', 1200, 1900, 10, 1600), pq('n', 'Kutu', 3, 5, 1, 4, 'adet')],
  build(p) {
    const { W, H, n } = p, K = kit(), a = Math.tan(17 * Math.PI / 180), iw = W - 90, yAt = z => 60 + z * a;
    K.S('Yan kalaslar', 'Alt ve üst uçları 17° kes. Kutu yerlerini iki kalasta birlikte işaretle.', []);
    [0, W - 45].forEach(x => K.SX('Yan kalas', K95, x, 45, yAt(0), 0, yAt(H), H, 95));
    K.S('Kutular', `Her kutu: taban, ön ve arka tahta, iki yan. Tabana su deliği aç; üstteki kutu alttakini sular.`, [[V.a440, n * 18]]);
    const g = (H - 330) / (n - 1);
    for (let i = 0; i < n; i++) {
      const z = 120 + i * g, y = yAt(z + 50) - 100;
      K.P('Kutu tabanı', T140, 45, y + 20, z, iw, 140, 20, [0, -180, 0], { note: 'Ø10 mm su delikleri' });
      [y, y + 160].forEach(b => K.P('Kutu önü / arkası', T140, 45, b, z, iw, 20, 140, [0, -180, 0]));
      [45, W - 65].forEach(x => K.P('Kutu yanı', T140, x, y + 20, z + 20, 20, 140, 140, [0, -180, 0], { note: '12 cm yüksekliğe kısaltılır' }));
    }
    K.S('Bağla ve yasla', 'Kutuları yan kalasların içine dörder vidayla bağla. Üst ucu duvara ya da çite köşebentle sabitle; dolu ünite kayarsa devrilir.', [[V.a570, n * 8], [V.lk, 2], [V.dubel, 2]]);
    return K.end();
  },
},
{
  id: 'bahce-kemeri', name: 'Sarmaşık Kemeri', cat: 'Bahçe & Balkon', level: 2, time: '1 gün', src: 'populer',
  desc: 'Bahçe girişine kurulan, yanları kafesli gül kemeri.',
  tools: [...TAH, 'Su terazisi', 'Kürek ya da zemin burgusu'], extras: OUT,
  params: [pq('W', 'Geçiş genişliği', 900, 1500, 10, 1200), pq('D', 'Derinlik', 450, 800, 10, 600), pq('H', 'Direk yüksekliği', 2000, 2300, 10, 2150)],
  build(p) {
    const { W, D, H } = p, K = kit(), k = 70, L = W + 2 * k, n = Math.floor((H - 500) / 250);
    K.S('Yan merdivenler', `Her yanda iki direği ${n + 1} çıtayla birleştir. Yanları yerde hazırla.`, [[V.a450, (n + 1) * 8]]);
    [0, W + k].forEach(x => { [0, D - k].forEach(y => K.P('Direk', L70, x, y, 0, k, k, H)); for (let i = 0; i <= n; i++) K.P('Kafes çıtası', C45, x ? x - 0 + k : -20, 0, 300 + i * 250, 20, D, 45, [x ? 120 : -120, 0, 0]); });
    K.S('Üst kirişler', 'Kirişleri direklerin ön ve arka yüzüne, iki uçta 25 cm taşacak şekilde cıvatayla bağla. Uçlarını kavisli kesebilirsin.', [['Bijon cıvata M8×140 + somun', 8]]);
    [-45, D].forEach(y => K.P('Üst kiriş', K95, -250, y, H - 95, L + 500, 45, 95, [0, y > 0 ? 150 : -150, 0]));
    const f = spread(L + 400, 45, 200);
    K.S('Üst çıtalar ve dikim', `${f.n} çıtayı kirişlerin üstüne diz. Direkleri galvaniz direk pabucuyla beton ayağa bağla; ahşabı doğrudan toprağa gömme.`, [[V.a570, f.n * 2], ['Galvaniz direk pabucu 70 mm', 4], ['Hazır beton torbası 25 kg', 4]]);
    f.at.forEach(a => K.P('Üst çıta', L45, -200 + a, -150, H, 45, D + 300, 45, [0, 0, 180]));
    K.w.push('Sarmaşık büyüyünce rüzgar yükü artar; dört direği de betona bağlayın.');
    return K.end();
  },
},
{
  id: 'pergola', name: 'Küçük Açık Pergola', cat: 'Bahçe & Balkon', level: 3, time: '2 gün', src: 'populer',
  desc: 'Yere oturan, üstü açık gölgelik iskeleti. Üzerine asma sardırılır ya da gölge filesi gerilir.',
  tools: [...TAH, 'Su terazisi', 'Somun anahtarı', 'Sağlam merdiven'], extras: OUT,
  params: [pq('L', 'Uzunluk', 1800, 2400, 10, 2400), pq('W', 'Genişlik', 1500, 2400, 10, 2000), pq('H', 'Direk yüksekliği', 2000, 2300, 10, 2200)],
  build(p) {
    const { L, W, H } = p, K = kit(), n = Math.ceil((L - 45) / 450), st = (L - 45) / n;
    K.S('Çift direkler', 'Her direk iki kalasın yüz yüze tutkallanıp vidalanmasıyla 90×95 mm olur. Galvaniz pabuçla beton ayağa dik, terazile, geçici çaprazla tut.', [[V.a570, 48], ['Galvaniz direk pabucu 90 mm', 4], ['Hazır beton torbası 25 kg', 8]]);
    [0, L - 90].forEach(x => [0, W - 95].forEach(y => [0, 45].forEach(o => K.P('Direk kalası', K95, x + o, y, 0, 45, 95, H))));
    K.S('Ana kirişler', 'Kirişleri direklerin iki yüzüne, her birleşimde iki cıvatayla bağla.', [['Bijon cıvata M10×200 + somun', 8]]);
    [-45, 95].forEach(o => [0, W - 95].forEach(y => K.P('Ana kiriş', K95, 0, y + o, H - 95, L, 45, 95, [0, o < 0 ? -160 : 160, 0])));
    K.S('Çaprazlar', 'Her direğin tepesine 45° çapraz koy; üst ucu dıştaki ana kirişin iç yüzüne cıvatalanır. Yana yatmayı bunlar önler; pergolanın vazgeçilmez parçasıdır.', [['Ahşap vidası 8×120', 16]]);
    [0, W - 95].forEach(y => { const yc = y ? y + 50 : y; K.SY('Çapraz', K95, yc, 45, 100, H - 520, 620, H, 95, { hz: [H] }); K.SY('Çapraz', K95, yc, 45, L - 100, H - 520, L - 620, H, 95, { hz: [H] }); });
    K.S('Üst mertekler', `${n + 1} merteği ${cm(st)} aralıkla kirişlere köşebentle bağla.`, [['Galvaniz köşebent 90 mm', (n + 1) * 4], [V.a440, (n + 1) * 24]]);
    for (let i = 0; i <= n; i++) K.P('Mertek', K95, i * st, -200, H, 45, W + 400, 95, [0, 0, 220]);
    K.w.push('Yalnızca üstü açık kullanım içindir. Çatı kaplaması, branda, kar, salıncak ya da hamak yükü hesaba katılmadı.');
    K.w.push('Balkon ve teras üstüne kurmadan önce ankraj ve rüzgar için teknik kontrol yaptırın.');
    return K.end();
  },
},
{
  id: 'bahce-kapisi', ayri: 'Direk', name: 'Çıtalı Bahçe Kapısı', cat: 'Bahçe & Balkon', level: 2, time: '5 saat', src: 'populer',
  desc: 'Dikey çıtalı, arkası çapraz takviyeli bahçe kapısı ve iki direği.',
  tools: [...TAH, 'Su terazisi', 'Kürek'], extras: OUT,
  params: [pq('W', 'Kapı genişliği', 700, 1100, 10, 900), pq('H', 'Kapı yüksekliği', 900, 1500, 10, 1100)],
  build(p) {
    const { W, H } = p, K = kit(), z = 50, f = spread(W, 95, 25), z1 = z + 120, z2 = z + H - 215;
    K.S('Yatay kayıtlar ve çapraz', 'Çapraz, menteşe tarafında altta başlayıp kilit tarafında üstte biter. Ters koyarsan kapı sarkar.', [[V.a440, 12]], { yaw: 145 });
    [z1, z2].forEach(a => K.P('Yatay kayıt', A95, 0, 20, a, W, 20, 95));
    const [c0, c1] = diagEnds(0, W, z1 + 95, z2, 95); K.SY('Çapraz', A95, 20, 20, c0[0], c0[1], c1[0], c1[1], 95, { hz: [z1 + 95, z2] });
    K.S('Dikey çıtalar', `${f.n} tahtayı ${cm(f.g)} aralıkla kayıtlara vidala. Üst uçlarını eğik ya da yuvarlak kes; su içine işlemez.`, [[V.a440, f.n * 6]]);
    f.at.forEach(a => K.P('Dikey tahta', A95, a, 0, z, 95, 20, H, [0, -150, 0]));
    K.S('Direkler ve montaj', 'Direkleri galvaniz pabuçla betona bağla. Kapı ile direk arasında menteşe tarafı 1 cm, kilit tarafı 1,5 cm boşluk bırak.', [['T menteşe 30 cm', 2], ['Bahçe kapısı mandalı', 1], ['Galvaniz direk pabucu 70 mm', 2], ['Hazır beton torbası 25 kg', 4]]);
    [-80, W + 15].forEach(x => K.P('Direk', L70, x, 0, 0, 70, 70, H + 150, [x < 0 ? -120 : 120, 0, 0]));
    if (W > 1000) K.w.push('1 m üstü kapıda üçüncü menteşe ekleyin.');
    return K.end();
  },
},
{
  id: 'kumes', name: 'Ayaklı Küçük Kümes', cat: 'Bahçe & Balkon', level: 3, time: '2 gün', src: 'populer',
  desc: 'Yerden yüksek, folluklu ve rampalı küçük kümes. Altındaki alan telle çevrilip gezinti yeri yapılır.',
  tools: [...TAH, 'Daire testere', 'Dekupaj testere', 'Tel makası'], extras: [...OUT, 'Kafes teli 13 mm puntalı', 'Bitümlü çatı örtüsü'],
  params: [pq('L', 'Uzunluk', 900, 1400, 10, 1100), pq('D', 'Derinlik', 700, 950, 10, 800), pq('n', 'Tavuk', 2, 4, 1, 3, 'adet')],
  build(p) {
    const { L, D, n } = p, K = kit(), zf = 500, hF = 1250, hB = 1100, k = 45;
    K.S('Ayaklar ve taban', 'Ön ayaklar arka ayaklardan 15 cm uzun; çatı arkaya akar. Tabanı kalas çerçeveye oturt.', [[V.a570, 24]]);
    [[0, 0, hF], [L - k, 0, hF], [0, D - k, hB], [L - k, D - k, hB]].forEach(([x, y, h]) => K.parts.push(slopeTop(h === hF ? 'Ön ayak' : 'Arka ayak', L45, [x, y, 0, k, k], v => hF - 150 * v / D, 1, { note: 'Üst uç çatı eğiminde' })));
    [0, D - k].forEach(y => K.P('Uzun taban kuşağı', K95, k, y, zf - 95, L - 2 * k, k, 95)); [0, L - k].forEach(x => K.P('Kısa taban kuşağı', K95, x, k, zf - 95, k, D - 2 * k, 95));
    K.P('Taban', KON, k, 0, zf, L - 2 * k, D, 18, [0, 0, 120]);
    K.S('Duvarlar', 'Panelleri ayakların dışına vidala. Üst kenara boydan 3 cm havalandırma payı bırak, telle kapat. Sağ yana 45×45 cm temizlik kapağı, öne 25×30 cm tavuk kapısı kes.', [[V.a440, 60], ['Yaprak menteşe 60 mm', 4], ['Tilki geçirmez sürgü', 2]]);
    K.P('Ön duvar', KON, 0, -18, zf, L, 18, hF - zf - 30, [0, -170, 0], { note: '25×30 cm tavuk kapısı kesilir' }); K.P('Arka duvar', KON, 0, D, zf, L, 18, hB - zf - 30, [0, 170, 0], { note: 'Folluk için 30×30 cm açıklık' });
    [-18, L].forEach(x => K.P('Yan duvar', KON, x, -18, zf, 18, D + 36, hB - zf - 30, [x < 0 ? -170 : 170, 0, 0]));
    const nb = 330 * Math.min(2, Math.ceil(n / 3)), fy = y => zf + 318 - 80 * (y - D - 18) / 320;
    K.S('Folluk ve tünek', `Dıştan açılan follukla yumurtayı kümese girmeden alırsın. ${n} tavuk için ${cm(n * 250)} tünek gerekir; tünek folluktan yüksek olsun.`, [[V.a440, 24], ['Yaprak menteşe 60 mm', 2]]);
    K.P('Folluk tabanı', KON, 60, D + 18, zf, nb, 320, 18, [0, 160, 0]); K.P('Folluk önü', KON, 60, D + 320, zf + 18, nb, 18, 220, [0, 200, 0]);
    [60, 60 + nb - 18].forEach(x => K.parts.push(slopeTop('Folluk yanı', KON, [x, D + 18, zf + 18, 18, 302], fy, K.steps.length, { ex: [0, 160, 0], note: 'Üst kenar eğik' }))); K.parts.push(roofPanel('Folluk kapağı', KON, 40, nb + 40, D + 18, zf + 318, D + 338, zf + 238, 0, 25, 18, K.steps.length, { ex: [0, 160, 120] }));
    K.P('Tünek', L45, 0, D * 0.42, zf + 330, L, k, k, [0, -300, 0]);
    K.S('Çatı ve rampa', 'Çatıyı dört yandan taşır, bitümlü örtüyle kapla. Rampaya 15 cm arayla çıta çak.', [[V.a450, 18], [V.a440, 20]]);
        K.parts.push(roofPanel('Çatı', KON, -100, L + 200, 0, hF, D, hB, 115, 115, 18, K.steps.length, { ex: [0, 0, 220] }));
    K.SX('Rampa', KON, L * 0.5, 250, -620, 20, -30, zf - 5, 18, { ex: [0, -160, 0] });
    K.S('Tel ve yerleşim', 'Alt alanı 13 mm puntalı telle çevir; ince altıgen tel tilki ve sansarı durdurmaz. Telin 30 cm kadarını dışa doğru toprağa göm.', [['Kafes teli (metre)', Math.ceil((2 * (L + D)) / 1000 + 1)]]);
    K.w.push('Tavuk başına en az 0,25 m² kapalı alan düşünün. Bahçede hayvan beslemek için belediye ve site kurallarına bakın.');
    if (L * D / 1e6 / n < 0.25) K.w.push('Bu ölçü seçilen tavuk sayısına dar.');
    return K.end();
  },
},
{
  id: 'yarasa-evi', name: 'Yarasa Evi', cat: 'Bahçe & Balkon', level: 2, time: '3 saat', src: 'populer',
  desc: 'Dar bölmeli yarasa yuvası. Sivrisinek yiyen yarasalara barınak sağlar; gürültü ve bakım istemez.',
  tools: [...BASE_TOOLS, 'Daire testere'], extras: ['Su bazlı koyu boya (yalnızca dışına)', 'Silikon mastik'],
  params: [pq('W', 'Genişlik', 300, 450, 10, 360), pq('H', 'Yükseklik', 450, 650, 10, 560), pq('n', 'Bölme', 1, 3, 1, 2, 'adet')],
  build(p) {
    const { W, H, n } = p, K = kit(), s = 38, tt = Math.tan(12 * Math.PI / 180), ust = y => Math.floor(H + 120 + y * tt);
    K.S('Arka panel', 'Arka panel alttan 12 cm uzundur; yarasa buraya konar. İç yüzlere 1 cm arayla yatay çizik at, pürüzsüz yüzeye tutunamaz.', []);
    K.P('Arka panel', KON, 0, n * s, 0, W, 18, ust(n * s), null, { note: 'İç yüz yatay çizikli' });
    K.S('Bölmeler', 'Her bölmenin iki yanına 2 cm kalınlığında çıta koy. Boşluk 2 cm olmalı; geniş olursa yarasa yerleşmez, eşek arısı yuvalar.', [[V.a440, n * 10]]);
    for (let i = 0; i < n; i++) { const y = (n - i) * s - 20; [0, W - 45].forEach(x => K.P('Aralık çıtası', C45, x, y, 120, 45, 20, ust(y) - 120, [0, -50 - i * 60, 0])); K.P(i === n - 1 ? 'Ön panel' : 'Ara panel', KON, 0, y - 18, 120, W, 18, ust(y - 18) - 120, [0, -90 - i * 60, 0], i === n - 1 ? { note: 'Alttan 15 cm yukarıda 1 cm hava yarığı' } : { note: 'İki yüz çizikli' }); }
    K.S('Çatı ve asma', 'Eğimli çatıyı vidala, birleşimleri dıştan mastikle. 3–5 m yükseğe, sabah güneşi alan duvara as; ağaca asma.', [[V.a440, 6], [V.dubel, 4]]);
    K.parts.push(roofPanel('Çatı', KON, -30, W + 60, 0, H + 120, n * s + 18, H + 120 + (n * s + 18) * tt, 80, 0, 18, K.steps.length, { ex: [0, 0, 110] }));
    K.w.push('Yarasalara çıplak elle dokunmayın; kuduz taşıyabilirler. Isırık ya da tırmıkta hemen sağlık kuruluşuna gidin.');
    return K.end();
  },
},
{
  id: 'mangal-masasi', name: 'Tekerlekli Mangal Servis Masası', cat: 'Bahçe & Balkon', level: 2, time: '6 saat', src: 'populer',
  desc: 'Mangalın yanında kesme, hazırlık ve servis için alt raflı sağlam masa. Kancalarına maşa ve fırça asılır.',
  tools: TAH, extras: OUT,
  params: [pq('L', 'Uzunluk', 900, 1600, 10, 1300), pq('D', 'Derinlik', 550, 800, 10, 650), pq('H', 'Yükseklik', 820, 920, 10, 870)],
  build(p) {
    const { L, D, H } = p, K = kit(), k = 70, zc = 110, zt = H - 20, za = zt - 95, f = spread(D, 95, 6), r = spread(D - 2 * k, 95, 12);
    K.S('Yan çerçeveler', 'İki ayağı üstte ve altta kalasla bağla.', [['Bijon cıvata M8×120 + somun', 16]]);
    CORN(L, D, k, 0).forEach(([x, y]) => K.P('Ayak', L70, x, y, zc, k, k, zt - zc));
    [0, L - 45].forEach(x => [za, zc + 80].forEach(z => K.P('Kısa kuşak', K95, x, k, z, 45, D - 2 * k, 95, [x ? 130 : -130, 0, 0])));
    K.S('Uzun kuşaklar', 'Üst ve alt uzun kuşaklarla iki yanı birleştir.', [['Bijon cıvata M8×120 + somun', 16]]);
    [0, D - 45].forEach(y => [za, zc + 80].forEach(z => K.P('Uzun kuşak', K95, k, y, z, L - 2 * k, 45, 95, [0, y ? 150 : -150, 0])));
    K.S('Tabla ve raf', `Tablaya ${f.n}, alt rafa ${r.n} tahta vidala. Hazırlık bölgesine paslanmaz çelik levha koyarsan temizliği kolaylaşır.`, [[V.a440, f.n * 6 + r.n * 4]]);
    f.at.forEach(a => K.P('Tabla tahtası', A95, 0, a, zt, L, 95, 20, [0, 0, 150])); r.at.forEach(a => K.P('Raf tahtası', A95, 0, k + a, zc + 175, L, 95, 20, [0, -220, 0]));
    K.S('Tekerlek ve kanca', 'İkisi frenli dört büyük tekerlek ve yan kuşağa kancalar tak.', [['Döner tekerlek 100 mm (2 frenli)', 4], [V.a440, 16], ['Alet kancası', 4]]);
    K.w.push('Bu masa servis içindir. Yanan mangalı ahşabın üstüne ya da bitişiğine koymayın.');
    return K.end();
  },
},
{
  id: 'bahce-yemek-masasi', name: 'Buzluklu Bahçe Yemek Masası', cat: 'Bahçe & Balkon', level: 2, time: '1 gün', src: 'populer',
  desc: '6–8 kişilik bahçe masası. İstersen ortasına buz ve içecek için oluk açılır.',
  tools: TAH, extras: OUT,
  params: [pq('L', 'Uzunluk', 1500, 2200, 10, 1900), pq('H', 'Yükseklik', 720, 770, 10, 750), { id: 'buz', label: 'Ortada buzluk oluğu', type: 'bool', def: true }],
  build(p) {
    const { L, H, buz } = p, K = kit(), n = 6, W = n * 145 - 5, k = 70, i = 60, zt = H - 20, za = zt - 95, bl = 800, xb = (L - bl) / 2, m = L - 2 * i - 2 * k;
    K.S('Ayak ve kuşaklar', 'Dört kalın ayağı kalas kuşaklarla bağla. Cıvata kullan, dışarıda vida zamanla gevşer.', [['Bijon cıvata M8×120 + somun', 16]]);
    CORN(L, W, k, i).forEach(([x, y]) => K.P('Ayak', L70, x, y, 0, k, k, zt));
    [i, W - i - 45].forEach(y => K.P('Uzun kuşak', K95, i + k, y, za, m, 45, 95, [0, y > 100 ? 150 : -150, 0])); [i, L - i - 45].forEach(x => K.P('Kısa kuşak', K95, x, i + k, za, 45, W - 2 * i - 2 * k, 95, [x > 100 ? 150 : -150, 0, 0]));
    K.S('Ara kirişler', 'İki ara kirişi uzun kuşakların arasına koy. Buzluk varsa oluk bunların arasına oturur.', [[V.a570, 8]]);
    [xb - 45, xb + bl].forEach(x => K.P('Ara kiriş', K95, x, i + 45, za, 45, W - 2 * i - 90, 95, [0, 0, 120]));
    K.S('Tabla', `Altı tahtayı 5 mm aralıkla vidala.${buz ? ' Ortadaki iki sırayı ara kirişlerin üstünde kes.' : ''}`, [[V.a450, buz ? 56 : 48]]);
    for (let j = 0; j < n; j++) { const mid = buz && (j === 2 || j === 3); if (mid) [0, xb + bl].forEach(x => K.P('Kısa tabla tahtası', T140, x, j * 145, zt, xb, 140, 20, [0, 0, 160])); else K.P('Tabla tahtası', T140, 0, j * 145, zt, L, 140, 20, [0, 0, 160]); }
    if (buz) {
      const y0 = 2 * 145, w = 285;
      K.S('Buzluk oluğu', 'Oluğu ara kirişlerin arasına, kenar tahtalarına bağla. İçine hazır plastik balkon saksısı ya da paslanmaz küvet koy, tabana tahliye deliği aç. Oluğun iki başına kapak çıtasını tabla altıyla aynı hizada vidala; kapak tahtaları buna oturur, oluk kullanılmayınca üstünü kapatır.', [[V.a450, 20], ['Oluğa uygun plastik ya da paslanmaz küvet', 1], ['Tahliye tıpası', 1]]);
      [y0 - 20, y0 + w].forEach(y => K.P('Oluk kenarı', T140, xb, y, zt - 140, bl, 20, 140, [0, 0, -140])); K.P('Oluk tabanı', KON, xb, y0 - 20, zt - 158, bl, w + 40, 18, [0, 0, -200]);
      [xb, xb + bl - 20].forEach(x => K.P('Kapak çıtası', C45, x, y0, zt - 45, 20, w, 45, [0, 0, 120]));
      [y0, y0 + 145].forEach(y => K.P('Oluk kapağı', T140, xb + 3, y, zt, bl - 6, 140, 20, [0, 0, 220]));
    }
    K.S('Koruma', 'Kenarları yuvarlat, 2 kat koruyucu sür. Yemek yüzeyi için kuruyunca gıdaya uygun olduğu belirtilen ürün seç.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'gecmeli-sandalye', name: 'Geçmeli İki Parça Sandalye', cat: 'Bahçe & Balkon', level: 2, time: '4 saat', src: 'populer',
  desc: 'Oturağı sırtlığın içinden geçen, sökülünce düz duran kamp sandalyesi. Bagajda yer kaplamaz.',
  tools: [...TAH, 'Açı ölçer'], extras: OUT,
  params: [pq('W', 'Genişlik', 450, 600, 10, 520), pq('h', 'Sırt yüksekliği', 800, 1000, 10, 900)],
  build(p) {
    const { W, h } = p, K = kit(), g = 47;
    const Bk = { y1: 150, z1: 0, y2: 150 + h * 0.61, z2: h }, St = { y1: -80, z1: 400, y2: 850, z2: 20 };
    const run = (o, name, d0, n, st, x, dx, s) => { const Ln = Math.hypot(o.y2 - o.y1, o.z2 - o.z1), uy = (o.y2 - o.y1) / Ln, uz = (o.z2 - o.z1) / Ln, a = Math.atan2(uz, uy) * 180 / Math.PI; for (let i = 0; i < n; i++) { const d = d0 + i * st; K.parts.push(slab(name, A95, x, dx, o.y1 + uy * d - uz * 32.5, o.z1 + uz * d + uy * 32.5, 95, 20, a, s, { ex: [0, -90, 90] })); } };
    K.S('Sırtlık', 'İki uzun kadronun önüne sırt tahtalarını bağla. En alttaki tahta, oturağın dayanacağı yerin hemen üstünde kalır.', []);
    [0, W - 45].forEach(x => K.SX('Sırt kadronu', L45, x, 45, Bk.y1, Bk.z1, Bk.y2, Bk.z2, 45));
    const Lb = Math.hypot(Bk.y2 - Bk.y1, Bk.z2 - Bk.z1), nb = Math.floor((Lb - 470) / 105) + 1; run(Bk, 'Sırt tahtası', Lb - 60 - (nb - 1) * 105, nb, 105, 0, W, 1); K.steps[0].hw = [[V.a440, nb * 4]];
    K.S('Oturak', `Oturak kadronlarını sırtlığın içinden geçecek kadar dar tut (iki yanda 2 mm boşluk). Öne tahtaları bağla.`, [[V.a440, 16]]);
    [g, W - g - 45].forEach(x => K.SX('Oturak kadronu', L45, x, 45, St.y1, St.z1, St.y2, St.z2, 45)); run(St, 'Oturak tahtası', 50, 4, 102, g, W - 2 * g, 2);
    K.S('Dayama kayıtları', 'Sırtlığın iki kadronunu altta bir kayıtla bağla; oturağın altı buraya yaslanır. Takıp otur, kayıt yerini denedikten sonra kesin vidala.', [['Bijon cıvata M8×100 + somun', 4], [V.a570, 4]]);
    const eg = (St.z1 - St.z2) / (St.y2 - St.y1), zd = St.z1 - eg * (293 - St.y1) - 22.5 * Math.hypot(1, eg); K.P('Dayama kaydı', L45, 45, 248, Math.round(zd) - 45, W - 90, 45, 45, [0, -160, 0]); K.P('Arka kayıt', L45, g + 45, 730, 38, W - 2 * g - 90, 45, 45, [0, 140, 0]);
    K.S('Dene ve koru', 'Önce hafifçe yüklenerek, sonra oturarak dene. Kenarları yuvarlat, koruyucu sür.', []);
    K.w.push('Oturma testi yapılmamıştır; dayama kaydını cıvatayla bağlayın ve ilk oturuşta destek alın.');
    return K.end();
  },
},
{
  id: 'latali-koltuk', name: 'Latalı Alçak Dinlenme Koltuğu', cat: 'Bahçe & Balkon', level: 2, time: '6 saat', src: 'populer',
  desc: 'Kolçaksız, geniş latalı alçak koltuk. İki tanesi yan yana gelince kanepe olur.',
  tools: [...TAH, 'Açı ölçer'], extras: [...OUT, 'Minder (isteğe bağlı)'],
  params: [pq('W', 'Genişlik', 550, 800, 10, 660), pq('D', 'Derinlik', 700, 850, 10, 760), pq('zs', 'Oturak yüksekliği', 260, 340, 10, 300)],
  build(p) {
    const { W, D, zs } = p, K = kit(), k = 45, zt = zs - 20;
    K.S('Kapalı ayaklar', 'İki dikdörtgen ayak çerçevesi yap.', [[V.a570, 16]]);
    [60, W - 60 - k].forEach(x => { [60, D - 60 - k].forEach(y => K.P('Ayak dikmesi', L45, x, y, k, k, k, zt - 95 - k)); K.P('Ayak yatayı', L45, x, 60, 0, k, D - 120, k, [0, 0, -80]); });
    K.S('Oturak çerçevesi', 'Kalas çerçeveyi ayakların üstüne bağla.', [[V.a570, 16]]);
    [0, W - k].forEach(x => K.P('Yan kalas', K95, x, 0, zt - 95, k, D, 95, [x ? 130 : -130, 0, 0])); [0, D - k].forEach(y => K.P('Ön / arka kalas', K95, k, y, zt - 95, W - 2 * k, k, 95, [0, y ? 130 : -130, 0]));
    [60, W - 60 - k].forEach(x => K.P('Oturak takviyesi', L45, x, k, zt - 95, k, D - 2 * k, k, [0, 0, 80]));
    const f = spread(D - 170, 45, 14);
    K.S('Oturak lataları', `${f.n} latayı ${cm(f.g)} aralıkla vidala.`, [[V.a440, f.n * 4]]);
    f.at.forEach(a => K.P('Oturak latası', C45, 0, a, zt, W, 45, 20, [0, 0, 120]));
    const y1 = D - 130, z1 = zt - 60, y2 = D + 10, z2 = zt + 520, Ln = Math.hypot(y2 - y1, z2 - z1), uy = (y2 - y1) / Ln, uz = (z2 - z1) / Ln, a = Math.atan2(uz, uy) * 180 / Math.PI;
    const s = K.S('Sırtlık', `Sırt kalaslarını ${Math.round(90 - a)}° yatık, yan kalasların iç yüzüne ikişer cıvatayla bağla. Lataları önüne diz.`, [['Bijon cıvata M8×100 + somun', 4], [V.a440, 32]]);
    [k, W - 2 * k].forEach(x => K.SX('Sırt kalası', K95, x, k, y1, z1, y2, z2, 95, { ex: [0, 120, 0] }));
    const n = Math.floor((Ln - 130) / 62); for (let i = 0; i < n; i++) { const d = 125 + i * 62; K.parts.push(slab('Sırt latası', C45, 0, W, y1 + uy * d - uz * 57.5, z1 + uz * d + uy * 57.5, 45, 20, a, s, { ex: [0, -120, 50] })); }
    K.S('Koruma', 'Kenarları yuvarlat, koruyucuyu lata aralarına da sür.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'minder-sandigi', name: 'Bahçe Minder Sandığı', cat: 'Bahçe & Balkon', level: 2, time: '6 saat', src: 'populer',
  desc: 'Minder, oyuncak ve örtüleri yağmurdan saklayan havalandırmalı sandık. Üstüne oturulabilir.',
  tools: TAH, extras: [...OUT, 'Kapak fitili', 'Bitümlü örtü ya da branda (kapak altına)'],
  params: [pq('L', 'Uzunluk', 1000, 1600, 10, 1300), pq('D', 'Derinlik', 500, 700, 10, 600), pq('r', 'Tahta sırası', 3, 4, 1, 4, 'sıra')],
  build(p) {
    const { L, D, r } = p, K = kit(), z = 40, H = z + r * 140, f = spread(L - 130, 95, 12);
    K.S('Kasa', 'Köşe dikmelerini 4 cm aşağı uzat; sandık yere değmez, altından hava alır. Tahtaları dışına vidala.', [[V.a450, r * 16]]);
    [[20, 20], [L - 65, 20], [20, D - 65], [L - 65, D - 65]].forEach(([x, y]) => K.P('Köşe dikmesi', L45, x, y, 0, 45, 45, H));
    for (let i = 0; i < r; i++) { [0, D - 20].forEach(y => K.P('Uzun tahta', T140, 0, y, z + i * 140, L, 20, 140, [0, y ? 140 : -140, 0])); [0, L - 20].forEach(x => K.P('Kısa tahta', T140, x, 20, z + i * 140, 20, D - 40, 140, [x ? 140 : -140, 0, 0])); }
    K.S('Taban', `${f.n} taban tahtasını ${cm(f.g)} aralıkla iki çıtaya oturt. Üst sıranın kısa tahtasına telle kapatılan iki hava deliği aç.`, [[V.a440, f.n * 4 + 8]]);
    [20, D - 40].forEach(y => K.P('Taban çıtası', C45, 65, y, z, L - 130, 20, 45)); f.at.forEach(a => K.P('Taban tahtası', A95, 65 + a, 20, z + 45, 95, D - 40, 20, [0, 0, 160]));
    K.S('Kapak', 'Kapağı üç çıtayla güçlendir, üstünü su geçirmez örtüyle kapla, önden 2 cm taşır. Yavaş kapanan amortisör şarttır; ağır kapak çocuğun üstüne düşmesin.', [['Paslanmaz yaprak menteşe', 3], ['Gazlı kapak amortisörü', 2], [V.a440, 18]]);
    K.P('Kapak', KON, -20, -20, H, L + 40, D + 30, 18, [0, 0, 200]); [80, L / 2 - 22.5, L - 125].forEach(x => K.P('Kapak çıtası', C45, x, 25, H - 20, 45, D - 60, 20, [0, 0, 170]));
    K.w.push('Dışarıdan kilitlenen mandal takmayın; içeri giren çocuk kapalı kalabilir.');
    return K.end();
  },
},
{
  id: 'sulamali-saksi', name: 'Kendinden Sulamalı Saksı', cat: 'Bahçe & Balkon', level: 2, time: '4 saat', src: 'ozel',
  desc: 'Altında su haznesi olan, bitkiyi fitille sulayan saksı. Tatilde bir hafta on gün idare eder.',
  tools: [...TAH, '25 mm panç'], extras: [...OUT, KECE, 'Havuz naylonu', 'Pamuk fitil ip', 'Plastik boru Ø40 mm'],
  params: [pq('L', 'Uzunluk', 500, 1100, 10, 800), pq('D', 'Derinlik', 330, 500, 10, 400)],
  build(p) {
    const { L, D } = p, K = kit(), lt = Math.round((L - 40) * (D - 40) * 90 / 1e6);
    K.S('Kasa', 'Üç sıra tahtayı dikmelerin dışına vidala, tabanı alttan bağla. Toprak ve su birlikte ağırdır, vidayı eksik etme.', [[V.a450, 64]]);
    plankBox(K, 0, 0, 18, L, D, 3); K.P('Taban', KON, 0, 0, 0, L, D, 18, [0, 0, -110]);
    K.S('Su haznesi', `İçini havuz naylonuyla tek parça kapla. Tabandan 9 cm yukarı, yan tahtadan dışarı 1 cm taşma deliği aç; fazla su köklere çıkmaz. Hazne yaklaşık ${lt} litre alır.`, [['Taşma borusu Ø10 mm', 1]]);
    K.S('Ara taban', 'Ara tabanı 11 cm yükseklikteki takozlara oturt. 25 mm fitil deliklerinden pamuk ipi sarkıt, bir köşeden doldurma borusunu geçir.', [['Pamuk fitil (50 cm)', Math.ceil(L / 200) * 2]]);
    [65, L - 110].forEach(x => K.P('Ara taban takozu', L45, x, 65, 18, 45, D - 130, 45, [0, 0, 100])); [65, L - 110].forEach(x => K.P('Üst takoz', L45, x, 65, 63, 45, D - 130, 45, [0, 0, 130]));
    K.P('Ara taban', KON, 22, 66, 108, L - 44, D - 132, 18, [0, 0, 260], { note: 'Ø25 fitil, Ø42 boru deliği' });
    K.S('Dikim', 'Ara tabana keçe ser, toprağı doldur. İlk sulamayı üstten yap; sonra yalnızca borudan doldur.', [[V.ayak, 4]]);
    return K.end();
  },
},
{
  id: 'bahce-bari', name: 'Bahçe Barı Tezgahı', cat: 'Bahçe & Balkon', level: 2, time: '1 gün', src: 'populer',
  desc: 'Önü ahşap kaplı, arkası raflı ayaklı bar. Bar masası yüksekliğindedir, iki kişi taşır.',
  tools: TAH, extras: OUT,
  params: [pq('L', 'Uzunluk', 1000, 1800, 10, 1500), pq('D', 'Derinlik', 420, 600, 10, 500), pq('H', 'Yükseklik', 1000, 1100, 10, 1050)],
  build(p) {
    const { L, D, H } = p, K = kit(), k = 45, zt = H - 20, r = Math.floor((zt - 60) / 145), f = spread(D + 100, 140, 5), m = L > 1300;
    K.S('İskelet', 'Dört dikmeyi üstten ve alttan kuşaklarla kutu hâline getir. Uzun barda ortaya bir dikme daha koy.', [[V.a570, 40]]);
    const xs = [20, L - 20 - k, ...(m ? [L / 2 - k / 2] : [])];
    xs.forEach(x => [20, D - k].forEach(y => K.P('Dikme', L45, x, y, 0, k, k, zt - k)));
    [20, D - k].forEach(y => K.P('Üst uzun kuşak', L45, 20, y, zt - k, L - 40, k, k, [0, 0, 100]));
    xs.forEach(x => [60, Math.round(H * 0.52)].forEach(z => K.P('Raf taşıyıcı', L45, x, 20 + k, z, k, D - 2 * k - 20, k))); xs.slice(0, 2).forEach(x => K.P('Üst kısa kuşak', L45, x, 20 + k, zt - k, k, D - 2 * k - 20, k));
    K.S('Raflar', 'İki rafı taşıyıcılara oturt; arka taraf açık kalır.', [[V.a440, 24]]);
    [60, Math.round(H * 0.52)].forEach(z => K.P('Raf', KON, 20, 20 + k, z + k, L - 40, D - 2 * k - 20, 18, [0, 200, 0]));
    K.S('Kaplama', `Öne ve iki yana ${r} sıra tahtayı 5 mm aralıkla diz.`, [[V.a440, r * 12]]);
    for (let i = 0; i < r; i++) { K.P('Ön kaplama', T140, 0, 0, 60 + i * 145, L, 20, 140, [0, -150, 0]); [0, L - 20].forEach(x => K.P('Yan kaplama', T140, x, 20, 60 + i * 145, 20, D - 20, 140, [x ? 150 : -150, 0, 0])); }
    K.S('Tezgah', 'Tezgah öne 10 cm taşar; dizler sığar. Arkadan duvara ya da zemine bağla, öne yaslanınca devrilmesin.', [[V.a450, f.n * (m ? 6 : 4)], [V.lk, 2]]);
    f.at.forEach(a => K.P('Tezgah tahtası', T140, -30, a - 100, zt, L + 60, 140, 20, [0, 0, 170]));
    return K.end();
  },
},
{
  id: 'bahce-oyun-evi', name: 'Çocuk Bahçe Kulübesi', cat: 'Bahçe & Balkon', level: 3, time: '2–3 gün', src: 'populer',
  desc: 'Yere oturan, kapı ve pencere açıklıklı tek katlı oyun evi. Yüksekte alan ve kaydırak yoktur.',
  tools: [...TAH, 'Daire testere', 'Dekupaj testere', 'Su terazisi'], extras: ['Çocuklara uygun su bazlı boya', 'Bitümlü çatı örtüsü', 'Beton plaka 30×30'],
  params: [pq('L', 'Genişlik', 1200, 1800, 10, 1500), pq('D', 'Derinlik', 1000, 1400, 10, 1200), pq('H', 'Ön yükseklik', 1400, 1700, 10, 1550)],
  build(p) {
    const { L, D, H } = p, K = kit(), k = 45, hb = H - 180, zf = 95 + 18, cz = y => H - 180 * y / D, zk = Math.floor(cz(45)) - 45, n = Math.ceil((L - 45) / 450), dw = 520, dh = 1050, wx = 100 + dw + 120, ww = Math.min(500, L - wx - 100);
    K.S('Döşeme', 'Kiriş ızgarasını beton plakalara terazile, üstüne kontrplak döşemeyi vidala.', [[V.a570, (n + 1) * 4], [V.a440, 30]]);
    [0, D - k].forEach(y => K.P('Çevre kirişi', K95, 0, y, 0, L, k, 95)); for (let i = 0; i <= n; i++) K.P('Ara kiriş', K95, i * (L - k) / n, k, 0, k, D - 2 * k, 95);
    [0, L / 2].forEach(x => K.P('Döşeme', KON, x, 0, 95, L / 2, D, 18, [0, 0, 130]));
    K.S('Dikme ve üst kuşaklar', 'Ön dikmeler 18 cm uzundur; çatı arkaya akar. Dikmeleri döşemeye köşebentle bağla.', [[V.a570, 28], [V.lk, 8]]);
    [0, L - k].forEach(x => { K.parts.push(slopeTop('Ön dikme', L45, [x, 0, zf, k, k], cz, 2, { note: 'Üst uç çatı eğiminde' })); K.P('Arka dikme', L45, x, D - k, zf, k, k, hb - zf); K.P('Yan orta dikme', L45, x, D / 2 - k / 2, zf, k, k, hb - zf); });
    K.P('Ön üst kuşak', L45, k, 0, zk, L - 2 * k, k, k, [0, 0, 120]); K.P('Arka üst kuşak', L45, k, D - k, hb - k, L - 2 * k, k, k, [0, 0, 120]);
    [100 - k, 100 + dw].forEach(x => K.P('Kapı dikmesi', L45, x, 0, zf, k, k, zk - zf)); K.P('Kapı üstü', L45, 100, 0, zf + dh, dw, k, k, [0, 0, 60]);
    K.S('Duvarlar', 'Arka ve yan panelleri dıştan vidala. Ön duvarı parça parça kapla: kapı ve pencere açık kalır. Kapı açıklığını en az 50 cm bırak; büyükler de girebilsin.', [[V.a440, 90]]);
    [0, L / 2].forEach(x => K.P('Arka duvar', KON, x, D, 0, L / 2, 18, hb - 4, [0, 180, 0])); [-18, L].forEach(x => [0, (D + 18) / 2].forEach(y => K.P('Yan duvar', KON, x, y, 0, 18, (D + 18) / 2, hb - 4, [x < 0 ? -180 : 180, 0, 0], { note: 'Üstteki üçgen boşluk artan parçayla kapatılır' })));
    const zw1 = zf + 480, zw2 = zf + 480 + 420;
    K.P('Ön sol panel', KON, 0, -18, 0, 100, 18, H, [0, -180, 0]); K.P('Kapı üstü paneli', KON, 100, -18, zf + dh, dw, 18, H - zf - dh, [0, -180, 0]);
    K.P('Pencere altı paneli', KON, 100 + dw, -18, 0, L - 100 - dw, 18, zw1, [0, -180, 0]); K.P('Pencere üstü paneli', KON, 100 + dw, -18, zw2, L - 100 - dw, 18, H - zw2, [0, -180, 0]);
    K.P('Pencere yanı', KON, 100 + dw, -18, zw1, 120, 18, zw2 - zw1, [0, -180, 0]); if (L - wx - ww > 5) K.P('Pencere yanı', KON, wx + ww, -18, zw1, L - wx - ww, 18, zw2 - zw1, [0, -180, 0]);
    
    const s = K.S('Çatı', 'Çatı panellerini kuşaklara vidala, bitümlü örtüyle kapla. Kenar ve köşelerin hepsini en az 5 mm yuvarlat, vida ucu bırakma.', [[V.a450, 24]]);
    [0, 1].forEach(q => K.parts.push(roofPanel('Çatı paneli', KON, -80 + q * (L + 160) / 2, (L + 160) / 2, 0, H, D, hb, 140, 140, 18, s, { ex: [0, 0, 240] })));
    K.S('Sabitle', 'Rüzgar için dört köşeden zemin kazığına bağla. Kapı takacaksan menteşe tarafına parmak koruyucu koy, kilit takma.', [['Zemin kazığı 40 cm', 4], [V.lk, 4]]);
    K.w.push('Çatısına çıkılmaz. Kilitli kapı ve cam pencere takmayın; pencere açık kalsın ya da pleksi kullanın.');
    return K.end();
  },
},
/* ============================================================ ATÖLYE */
{
  id: 'freze-ucu-dolabi', name: 'Freze Ucu Dolabı', cat: 'Atölye', level: 1, time: '3 saat', src: 'populer',
  desc: 'Uçları delikli raflarda dik tutan sığ duvar dolabı. Ağızlar birbirine çarpmaz, eksik uç hemen görülür.',
  tools: [...TLV, ...D_TOOLS, '6, 8 ve 12 mm matkap ucu'], extras: [TK],
  params: [pq('W', 'Genişlik', 350, 650, 10, 480), pq('H', 'Yükseklik', 450, 800, 10, 620), pq('n', 'Raf', 3, 6, 1, 5, 'adet')],
  build(p) {
    const { W, H, n } = p, K = kit(), D = 110, iw = W - 2 * T, g = (H - T) / n, d = Math.floor((iw - 20) / 35);
    K.S('Gövde ve delikli raflar', `Raflara sap çapından 0,5 mm büyük delikleri 3,5 cm arayla aç: raf başına iki sırada ${d * 2} uç. Sonra yanların arasına bağla.`, [[V.s450, (n + 1) * 4]], { tip: 'Delikleri rafları takmadan önce, takoza dayayıp aynı derinlikte del.' });
    [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, 0, T, D, H, [x ? 120 : -120, 0, 0], { band: 2 * H }));
    for (let i = 0; i <= n; i++) K.P(i === n ? 'Üst tabla' : 'Delikli raf', MDF, T, 0, i * g, iw, D, T, null, i === n ? { band: iw } : { band: iw, note: 'İki sıra uç deliği' });
    K.S('Arkalık', 'Arkalığı çivile, üst rafın altına asma kuşağı koy.', [[V.civi, nails(2 * (W + H))], [V.dubel, 2]], { yaw: 145 });
    K.P('Arkalık', ARK, 0, D, 0, W, 3, H, [0, 120, 0]);
    const s = K.S('Kapak', '', []), q = addDoors(K.parts, { x0: 0, w: W, z0: 2, h: H - 4, n: 1, step: s });
    K.steps[s - 1].text = 'Kapağı tak; talaş uçlara yapışmaz. İç yüzüne uç listesini yapıştır.'; K.steps[s - 1].hw = q.hw;
    return K.end();
  },
},
{
  id: 'testere-yuvali-tezgah', name: 'Masa Testeresi Yuvalı Tezgah', cat: 'Atölye', level: 3, time: '2 gün', src: 'populer',
  desc: 'Taşınabilir masa testeresinin yuvaya oturduğu tekerlekli tezgah. Tezgah testere tablasıyla aynı hizada olur, uzun parça rahat kesilir.',
  tools: [...TAH, 'Daire testere + kılavuz', 'Su terazisi'], extras: [TK, 'Balmumu'],
  params: [pq('L', 'Uzunluk', 1500, 2400, 10, 1900), pq('D', 'Derinlik', 700, 1000, 10, 850), pq('H', 'Yükseklik', 860, 940, 10, 900), pq('sw', 'Testere yuvası genişliği', 600, 800, 10, 700), pq('hs', 'Testere yüksekliği', 280, 420, 5, 330)],
  build(p) {
    const { L, D, H, sw, hs } = p, K = kit(), zc = 115, z0 = zc + 18, h = H - 18 - z0, zp = H - hs - 18, xs = [0, sw + 18, (sw + 18 + L - 18) / 2, L - 18];
    K.S('Alt tabla ve tekerlek', 'Alt tablayı kalas çerçeveyle güçlendir, frenli tekerlekleri kalasların altına bağla.', [[V.a450, 24], ['Frenli döner tekerlek 100 mm', 6], [V.a440, 24]]);
    K.P('Alt tabla', KON, 0, 0, zc, L, D, 18); [0, D - 95].forEach(y => K.P('Alt kalas', K95, 0, y, zc - 45, L, 95, 45, [0, 0, -100]));
    K.S('Dikmeler', 'Dikmeleri alt tablaya vidala, arkadan geniş kuşakla bağla.', [[V.a450, 40]]);
    xs.forEach((x, i) => K.P(i ? 'Dikme' : 'Yuva dış dikmesi', KON, x, 0, z0, 18, D - 18, i ? h : zp - z0, [0, 0, 160]));
    K.P('Arka kuşak', KON, sw + 18, D - 18, z0 + h - 300, L - sw - 18, 18, 300, [0, 160, 0]); K.P('Yuva arka kuşağı', KON, 0, D - 18, z0, sw + 18, 18, zp - z0, [0, 160, 0]);
    K.S('Testere platformu', `Platformu yerden ${cm(zp + 18)} yüksekliğe bağla. Testere tablası ile tezgah tam aynı hizada olmalı; ince ayarı ayak altına ince takozla yap. Talaş için platformda açıklık bırak.`, [[V.a450, 14], ['Testere sabitleme cıvatası M8', 4]]);
    K.P('Testere platformu', KON, 0, 0, zp, sw + 18, D, 18, [0, 0, 180], { note: 'Talaş açıklığı kesilir' });
    K.S('Raflar ve tabla', 'Sağ gözlere birer raf koy, üst tablayı bağla. Gönye kızağının arkaya geçebilmesi için kanalın devamına yarık aç.', [[V.a450, 34]]);
    [1, 2].forEach(i => K.P('Göz rafı', KON, xs[i] + 18, 0, z0 + h * 0.45, xs[i + 1] - xs[i] - 18, D - 18, 18, [0, -260, 0])); K.P('Üst tabla', KON, sw + 18, 0, H - 18, L - sw - 18, D, 18, [0, 0, 200]);
    K.S('Kullanım', 'Tekerlekleri kilitlemeden kesme. Testereyi cıvatayla bağla, siper, yarma bıçağı ve koruyucusunu sökme. Fişi erişilir yerde tut.', []);
    if (zp - z0 < 150) K.w.push('Testere yüksek, platform çok alçakta kalıyor; tezgahı yükseltin.');
    return K.end();
  },
},
{
  id: 'mengeneli-tezgah', name: 'Mengeneli Marangoz Tezgahı', cat: 'Atölye', level: 3, time: '2–3 gün', src: 'populer',
  desc: 'Kalın masif tablalı, ön mengeneli ağır el işi tezgahı. Rende çekerken yerinden oynamaz.',
  tools: [...TAH, 'Uzun işkence (6)', 'El rendesi', '20 mm matkap ucu', 'Somun anahtarı'], extras: [TK, 'Keten yağı'],
  params: [pq('L', 'Uzunluk', 1200, 2000, 10, 1600), pq('n', 'Tabla kalası', 10, 16, 1, 13, 'adet'), pq('H', 'Yükseklik', 780, 920, 10, 850)],
  build(p) {
    const { L, n, H } = p, K = kit(), D = n * 45, k = 70, zt = H - 95, x1 = Math.round(L * 0.12), i = 20;
    K.S('Tabla', `${n} kalası dik çevirip yüz yüze tutkalla. Dörderli gruplar hâlinde yapıştır, sonra grupları birleştir. ${cm(D)} derinlik olur; kuruyunca rendeyle düzle.`, [['Çubuk cıvata M10 (metre)', Math.ceil(3 * (D + 40) / 1000)], ['M10 somun + pul', 6]]);
    for (let q = 0; q < n; q++) K.P('Tabla kalası', K95, 0, q * 45, zt, L, 45, 95, q % 2 ? [0, 0, 70] : null);
    K.S('Ayak çerçeveleri', 'Her uçta iki ayağı üstte ve altta kalasla bağla.', [['Bijon cıvata M10×140 + somun', 16]]);
    [x1, L - x1 - k].forEach(x => { [i, D - i - k].forEach(y => K.P('Ayak', L70, x, y, 0, k, k, zt, [0, 0, -140])); [100, zt - 95].forEach(z => K.P('Yan kuşak', K95, x + 12, i + k, z, 45, D - 2 * i - 2 * k, 95, [0, 0, -140])); });
    K.S('Boy kuşakları ve raf', 'Boy kuşaklarını cıvatayla bağla; gevşeyince sıkarsın. Alt rafa takım koy, tezgahın ağırlığı artar.', [['Bijon cıvata M10×140 + somun', 8], [V.a440, 16]]);
    [i, D - i - 45].forEach(y => K.P('Boy kuşağı', K95, x1 + k, y, 100, L - 2 * x1 - 2 * k, 45, 95, [0, y > 100 ? 170 : -170, 0])); K.P('Alt raf', KON, x1 + k, i, 195, L - 2 * x1 - 2 * k, D - 2 * i, 18, [0, 0, 120]);
    K.S('Mengene ve durdurucu delikleri', 'Tablayı ayaklara köşebentle bağla. Mengeneyi sol ön ayağın yanına, çenesi tablayla sıfır olacak şekilde tak. Mengeneye hizalı, 10 cm arayla 20 mm durdurucu delikleri aç, keten yağı sür.', [['Marangoz ön mengenesi 175 mm', 1], ['Tezgah durdurucusu Ø20', 2], [V.lk, 6], ['Ahşap vidası 8×80', 12]]);
    K.w.push('Tezgah 80 kg üstüne çıkar; yerinde kurun, iki kişi çevirin.');
    return K.end();
  },
},
{
  id: 'ayarli-sehpa', name: 'Yüksekliği Ayarlı İş Sehpası', cat: 'Atölye', level: 2, time: '5 saat', src: 'populer',
  desc: 'Pimli dikmesiyle boyu değişen iki iş sehpası. Kapı boyama, levha kesme ve montaj için.',
  tools: [...TAH, '12 mm matkap ucu'], extras: [TK],
  params: [pq('L', 'Uzunluk', 700, 1100, 10, 900), pq('H', 'Çalışma yüksekliği', 700, 1000, 25, 850), pq('q', 'Adet', 1, 2, 1, 2, 'adet')],
  build(p) {
    const { L, H, q } = p, K = kit(), F = 560, h0 = 600, c = F / 2;
    const each = fn => { for (let i = 0; i < q; i++) fn(i * (F + 350)); };
    K.S('Sabit ayaklar', 'Her uçta bir taban kalası ve iki dikme var. Aralarındaki boşluk kayar kalasın genişliği kadardır (9,5 cm); 1 mm pay bırak.', [[V.a570, q * 16]]);
    each(o => [0, L - 45].forEach(x => { K.P('Taban kalası', K95, x, o, 0, 45, F, 95); [c - 48 - 45, c + 48].forEach(y => K.P('Sabit dikme', L45, x, o + y, 95, 45, 45, h0 - 95)); }));
    K.S('Boy bağlantısı ve payandalar', 'İki ucu altta, taban kalaslarının arasına koyduğun boy kalasıyla bağla. Dikmelerin yanına payanda koy; öne arkaya sallanmayı önler.', [[V.a570, q * 20]]);
    each(o => { K.P('Boy kalası', K95, 45, o + c - 22.5, 0, L - 90, 45, 95, [0, 0, 100]); [0, L - 45].forEach(x => { K.SX('Payanda', L45, x, 45, o + 50, 115, o + c - 108, 330, 45); K.SX('Payanda', L45, x, 45, o + F - 50, 115, o + c + 108, 330, 45); }); });
    K.S('Kayar parça', 'İki kayar dikmeyi üst kalasa bağla. Dikme ve sabit ayakları birlikte, 5 cm arayla 12 mm del; pimi iki yandan geçir.', [[V.a570, q * 8], ['Çelik pim Ø12 × 160 mm', q * 2]]);
    each(o => { [0, L - 45].forEach(x => K.P('Kayar dikme', K95, x, o + c - 47.5, H - 95 - 500, 45, 95, 500, [0, 0, 160], { note: '5 cm arayla Ø12 pim deliği' })); K.P('Üst kalas', K95, 0, o + c - 22.5, H - 95, L, 45, 95, [0, 0, 200]); });
    K.w.push('Pimler iki uçta da aynı deliğe takılı olmadan yük koymayın. Üstüne çıkmak için değildir.');
    return K.end();
  },
},
{
  id: 'iskence-arabasi', name: 'İşkence Arabası', cat: 'Atölye', level: 2, time: '5 saat', src: 'populer',
  desc: 'İki yüzüne farklı boyda işkence asılan A biçimli tekerlekli askı.',
  tools: [...TAH, 'Açı ölçer'], extras: [TK],
  params: [pq('L', 'Uzunluk', 700, 1200, 10, 900), pq('H', 'Yükseklik', 1200, 1700, 10, 1500), pq('n', 'Askı sırası', 2, 5, 1, 4, 'adet')],
  build(p) {
    const { L, H, n } = p, K = kit(), D = 620, k = 45, zc = 100, yT = 200, at = z => k / 2 + yT * (z - zc - 95) / (H - zc - 95 - k), eg = Math.atan2(H - zc - 95 - k, yT);
    K.S('A yanlar', 'Eğik dikmeleri altta kalasla, üstte başlıkla birleştir.', [[V.a570, 16]]);
    [0, L - k].forEach(x => { K.SX('Eğik dikme', L45, x, k, k / 2, zc + 95, at(H - k), H - k, k); K.SX('Eğik dikme', L45, x, k, D - k / 2, zc + 95, D - at(H - k), H - k, k); K.P('Alt kalas', K95, x, 0, zc, k, D, 95); K.P('Üst başlık', L45, x, at(H - k) - 40, H - k, k, D - 2 * at(H - k) + 80, k); });
    K.S('Alt tabla ve tekerlek', 'Alt tabla iki yanı bağlar; ağır köşe işkencelerini buraya koy, araba devrilmez.', [[V.a450, 14], ['Frenli döner tekerlek 75 mm', 4], [V.a440, 16]]);
    K.P('Alt tabla', KON, k, 0, zc + 77, L - 2 * k, D, 18, [0, 0, 140]);
    const g = (H - zc - 95 - 150) / n;
    const s = K.S('Askı çıtaları', `İki yüze ${n}'er askı kalasını ${cm(g)} aralıkla, dikmelerin dışından bağla. Aralığı en uzun işkencene göre seç.`, [[V.a570, n * 8]]);
    for (let i = 1; i <= n; i++) { const z = zc + 95 + g * i, y = at(z), cy = y - 32.5 * Math.sin(eg), cz = z + 32.5 * Math.cos(eg), dg = eg * 180 / Math.PI; [[cy, dg, -140], [D - cy, 180 - dg, 140]].forEach(([c, d, e]) => K.parts.push(slab('Askı kalası', C45, 0, L, c, cz, 45, 20, d, s, { ex: [0, e, 0] }))); }
    K.P('Boy kaydı', L45, k, D / 2 - k / 2, H - k, L - 2 * k, k, k, [0, 0, 100]);
    K.w.push('Ağır işkenceleri iki yüze eşit ve alt sıralara asın; tek yüzü dolu araba devrilir.');
    return K.end();
  },
},
{
  id: 'testere-kizagi', name: 'Masa Testeresi Kızağı', cat: 'Atölye', level: 3, time: '4 saat', src: 'populer',
  desc: 'Masa testeresinde tam 90° ve güvenli enine kesim için kızak. Parça kızakla birlikte ilerler, el bıçaktan uzak kalır.',
  tools: [...TAH, 'Masa testeresi', 'Hassas gönye', 'İşkence'], extras: [TK, 'Balmumu', 'Kırmızı boya'],
  params: [pq('W', 'Genişlik', 550, 800, 10, 680), pq('D', 'Derinlik', 400, 600, 10, 480), pq('a', 'Kanal aralığı (dıştan)', 250, 420, 1, 320)],
  build(p) {
    const { W, D, a } = p, K = kit(), z = 20, x0 = (W - a) / 2;
    K.S('Kılavuz kızaklar', 'Testerenin gönye kanallarını kumpasla ölç; genişlik ve derinlik markaya göre değişir. Kızak çıtalarını kanalda boşluksuz ama rahat kayacak kadar incelt.', [], { tip: 'Hazır ayarlı alüminyum T kızak alırsan boşluk sorunu olmaz.' });
    [x0, W - x0 - 45].forEach(x => K.P('Kızak çıtası', C45, x, 0, 0, 45, D, 20, [0, 0, -80], { note: 'Kanal ölçüsüne inceltilir' }));
    K.S('Taban', 'Çıtaları kanala oturt, tabanı üstlerine tutkal ve kısa vidayla bağla. Kuruyunca rahat kaydığını gör.', [[V.s416, 10]]);
    K.P('Taban', KON, 0, 0, z, W, D, 18, [0, 0, 80]);
    K.S('Dayamalar', 'Ön dayamayı geçici bağla. Bıçağı kaldırıp arka dayamaya kadar, ama içinden geçmeden bir yarık aç.', [[V.a570, 6]]);
    [0, D - 45].forEach(y => K.P(y ? 'Ön dayama' : 'Arka dayama (kullanıcı tarafı)', K95, 80, y, z + 18, W - 160, 45, 95, [0, 0, 140]));
    K.S('Gönye ayarı', 'Kullanıcı tarafındaki dayamayı bir vidadan döndürüp yarığa göre 90° ayarla. Dört kenarını sırayla kestiğin deneme parçasının son şeridindeki uç farkı, dört kat büyümüş hatadır. Sıfırlanınca bütün vidaları at.', [[V.a570, 4]]);
    K.S('Bıçak kutusu', 'Bıçağın çıktığı yere, dayamanın arkasına kapalı blok bağla ve kırmızıya boya. Elini bu hatta koyma.', [[V.a570, 6]]);
    K.P('Bıçak kutusu', L70, W / 2 - 60, -70, z + 18, 120, 70, 70, [0, -120, 0]);
    K.w.push('Kızakta koruyucu kapak çalışmaz: bıçağı parçadan en çok 5 mm yüksek ayarlayın, kesikten sonra bıçak durmadan parça almayın.');
    return K.end();
  },
},
/* ============================================================ ÇOCUK VE DOLAP */
{
  id: 'cocuk-sovalesi', name: 'Çift Taraflı Çocuk Şövalesi', cat: 'Çocuk Odası', level: 2, time: '5 saat', src: 'populer',
  desc: 'Bir yüzü yazı tahtası, bir yüzü kağıt rulolu şövale. Boya kapları için tepsisi var, katlanıp kaldırılır.',
  tools: [...TAH, 'Açı ölçer'], extras: ['Kara tahta boyası', 'Çizim kağıdı rulosu', 'Çocuklara uygun vernik'],
  params: [pq('W', 'Genişlik', 500, 700, 10, 600), pq('H', 'Yükseklik', 900, 1250, 10, 1100)],
  build(p) {
    const { W, H } = p, K = kit(), F = 640, k = 45, yt = F / 2 - 26, dz = H - 40;
    K.S('İki çerçeve', 'Her yüz için iki eğik ayağı üst ve alt kayıtla birleştir.', [[V.a570, 16]]);
    const line = (s, z) => s < 0 ? k / 2 + (yt - k / 2) * z / dz : F - (k / 2 + (yt - k / 2) * z / dz);
    [-1, 1].forEach(s => { [0, W - k].forEach(x => K.SX('Ayak', L45, x, k, line(s, 0), 0, line(s, dz), dz, k)); [180].forEach(z => K.P('Alt kayıt', C45, k, line(s, z + 20) - 10, z, W - 2 * k, 20, 45)); });
    K.S('Panolar', 'Panoları ayakların dış yüzüne bağla. Birini kara tahta boyasıyla, 3 kat boya.', [[V.a440, 16]]);
    const z1 = H * 0.42, z2 = H - 60, sl = (yt - k / 2) / dz, nx = 1 / Math.hypot(1, sl) * (k / 2 + 9);
    [-1, 1].forEach(s => { const o = s < 0 ? -nx : nx; K.SX(s < 0 ? 'Yazı tahtası' : 'Resim panosu', KON, 0, W, line(s, z1) + o, z1, line(s, z2) + o, z2, 18, { strut: 'free', cutAngle: 0, ex: [0, s * 160, 0] }); });
    K.S('Tepsiler', 'Panoların altına tepsiyi iki küçük köşebentle ayaklara bağla, önüne çıta koy. Dizilen kaplar düşmez.', [[V.lk, 4], [V.a440, 12]]);
    const zt = z1 - 50, ke = k / 2 * Math.hypot(1, sl), yl = line(-1, zt) - ke, yr = line(1, zt) + ke;
    K.P('Tepsi', A95, 0, yl - 95, zt, W, 95, 20, [0, -140, 0]); K.P('Tepsi', A95, 0, yr, zt, W, 95, 20, [0, 140, 0]); K.P('Tepsi kenarı', C45, 0, yl - 115, zt, W, 20, 45, [0, -180, 0]); K.P('Tepsi kenarı', C45, 0, yr + 95, zt, W, 20, 45, [0, 180, 0]);
    K.S('Menteşe ve emniyet', 'İki yüzü tepeden menteşele, yanlara zincir tak; şövale fazla açılmaz, birden kapanmaz. Kenarları yuvarlat, ayaklara kaymaz pabuç koy.', [['Yaprak menteşe 60 mm', 2], ['Zincir 40 cm', 2], [V.ayak, 4]]);
    K.w.push('Menteşe tarafında parmak sıkışabilir; iki yüz arasında kapalıyken 1 cm boşluk bırakın.');
    return K.end();
  },
},
{
  id: 'oyun-cadiri', name: 'Ahşap İskeletli Oyun Çadırı', cat: 'Çocuk Odası', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'İki A çerçeve ve bir üst çubuktan oluşan, kumaş örtülü okuma çadırı.',
  tools: [...TAH, 'Açı ölçer'], extras: ['Pamuklu kumaş', 'Çocuklara uygun vernik', 'Minder'],
  params: [pq('W', 'Taban genişliği', 800, 1200, 10, 1000), pq('D', 'Derinlik', 900, 1300, 10, 1100), pq('H', 'Yükseklik', 1000, 1400, 10, 1200)],
  build(p) {
    const { W, D, H } = p, K = kit(), k = 45, sl = Math.round(Math.hypot(W / 2, H));
    const cx = z => k / 2 + (W / 2 - 18 - k / 2) * z / (H - 30), a0 = Math.round(cx(82)) - 20, b0 = Math.round(cx(132)) - 10;
    K.S('A çerçeveler', 'Eğik çubukların tepesini birbirine cıvatala; alt kayıt açılmayı önler.', [['Bijon cıvata M8×110 + somun', 2], [V.a570, 8]]);
    [0, D - 2 * k].forEach(y => { K.SY('Eğik çubuk', L45, y, k, k / 2, 0, W / 2 - 18, H - 30, k); K.SY('Eğik çubuk', L45, y, k, W - k / 2, 0, W / 2 + 18, H - 30, k); K.P('Alt kayıt', C45, a0, y + k, 60, W - 2 * a0, 20, 45, [0, 0, -80]); });
    K.S('Boy çubukları', 'Üst çubuğu iki A arasına, alt çubukları yanlara bağla. Çadırı bunlar ayakta tutar.', [[V.a570, 12]]);
    K.P('Üst çubuk', L45, W / 2 - k / 2, k, H - 130, k, D - 3 * k, k, [0, 0, 130]); [b0, W - b0 - 20].forEach(x => K.P('Alt boy çubuğu', C45, x, k, 110, 20, D - 3 * k, 45, [x < 200 ? -130 : 130, 0, 0]));
    K.S('Örtü', `Kumaşı ${cm(D)} × ${cm(2 * sl + 60)} kes, tepeye ve alt çubuklara cırt bantla tuttur. Arkaya tül dik; içerisi hava alsın ve görülsün.`, [['Cırt bant (metre)', 3], [V.ayak, 4]]);
    K.w.push('Örtüyü uzun iple bağlamayın, içeride kablolu lamba kullanmayın; yalnızca pilli LED koyun.');
    return K.end();
  },
},
{
  id: 'cocuk-askiligi', name: 'Çocuk Boyu Ayaklı Askılık', cat: 'Çocuk Odası', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Çocuğun kendi başına ulaştığı, yuvarlak kollu ayaklı mont askısı.',
  tools: [...TAH, '35 mm ahşap matkap ucu'], extras: [TK, 'Çocuklara uygun vernik'],
  params: [pq('H', 'Yükseklik', 900, 1300, 10, 1100), pq('F', 'Ayak açıklığı', 450, 650, 10, 540)],
  build(p) {
    const { H, F } = p, K = kit(), c = F / 2, k = 70, u = c - 35, pl = 110;
    K.S('Artı ayak', 'Dört ayak kalasını direğin dört yüzüne uzun vidayla bağla. Ayak uçlarını eğik kes, takılma azalır.', [['Ahşap vidası 8×120', 8]]);
    K.P('Direk', L70, c - 35, c - 35, 0, k, k, H); [[0, c - 22.5, u, 45, -120, 0], [c + 35, c - 22.5, u, 45, 120, 0]].forEach(([x, y, a, b, e]) => K.P('Ayak', K95, x, y, 0, a, b, 95, [e, 0, 0])); [0, c + 35].forEach(y => K.P('Ayak', K95, c - 22.5, y, 0, 45, u, 95, [0, y ? 120 : -120, 0]));
    K.S('Payandalar', 'Dört ayağın üstüne 45° payanda koy; direği sallanmaz yapar.', [[V.a570, 8]]);
    K.SY('Payanda', L45, c - 22.5, 45, c - 170, 112, c - 50, 232, 45); K.SY('Payanda', L45, c - 22.5, 45, c + 170, 112, c + 50, 232, 45); K.SX('Payanda', L45, c - 22.5, 45, c - 170, 112, c - 50, 232, 45); K.SX('Payanda', L45, c - 22.5, 45, c + 170, 112, c + 50, 232, 45);
    K.S('Askı kolları', 'Kolları farklı yüksekliklerde, direğe 3 cm giren kör deliklere tutkalla. Uçlarını iyice yuvarlat; çocuk gözü hizasında sivri uç bırakma.', [[V.a570, 6]]);
    [[H - 90, 0], [H - 210, 1], [H * 0.62, 0]].forEach(([z, q]) => { const o = { note: 'Direğe 3 cm geçer; 14 cm kes' }; if (q) { K.P('Askı kolu', 'kavela35', c - 17.5, c - 35 - pl, z, 35, pl, 35, [0, -100, 0], o); K.P('Askı kolu', 'kavela35', c - 17.5, c + 35, z, 35, pl, 35, [0, 100, 0], o); } else { K.P('Askı kolu', 'kavela35', c - 35 - pl, c - 17.5, z, pl, 35, 35, [-100, 0, 0], o); K.P('Askı kolu', 'kavela35', c + 35, c - 17.5, z, pl, 35, 35, [100, 0, 0], o); } });
    if (F < 500 && H > 1150) K.w.push('Bu yükseklikte ayak açıklığını artırın; montlar dolunca devrilebilir.');
    K.w.push('Tırmanmaya elverişli değildir; oyun alanında duvara bağlayın.');
    return K.end();
  },
},
{
  id: 'kor-kose-dolap', name: 'Kör Köşe Mutfak Alt Dolabı', cat: 'Mutfak', level: 3, time: '1 gün', src: 'populer',
  desc: 'Mutfağın L köşesine giren alt dolap. Yandaki dolabın önünü kapattığı kısım kör panel, kalanı kapaktır.',
  tools: [...TLV, ...D_TOOLS, 'Su terazisi'], extras: [TK, 'Tezgah'],
  params: [pq('W', 'Dolap genişliği', 900, 1300, 10, 1100), pq('D', 'Gövde derinliği', 500, 600, 10, 560), pq('H', 'Gövde yüksekliği', 680, 760, 10, 720), pq('dw', 'Kapak genişliği', 400, 500, 10, 450)],
  build(p) {
    const { W, D, H, dw } = p, K = kit(), B = 100, Ht = H + B, iw = W - 2 * T, bw = W - dw - 6;
    K.S('Gövde', 'Alt tablayı yanların arasına bağla. Üstte tam tabla yerine iki kayıt var; tezgah buradan vidalanır.', [[V.s450, 20]]);
    [0, W - T].forEach(x => K.P('Yan', MDF, x, 0, B, T, D, H, [x ? 160 : -160, 0, 0], { band: H }));
    K.P('Alt tabla', MDF, T, 0, B, iw, D, T, null, { band: iw }); [0, D - 100].forEach(y => K.P('Üst kayıt', MDF, T, y, Ht - T, iw, 100, T, [0, 0, 140], { band: y ? 0 : iw }));
    K.S('Raf ve arkalık', 'Rafı pimle ortaya koy, arkalığı çivile.', [[V.pim, 6], [V.civi, nails(2 * (W + H) + W)]]);
    K.P('Raf', MDF, T, 30, B + H * 0.48, iw, D - 40, T, [0, -260, 0], { band: iw }); K.P('Arkalık', ARK, 0, D, B, W, 3, H, [0, 200, 0]);
    K.S('Kör panel ve dikme', `Kör paneli ${cm(bw)} genişlikte önden vidala, arkasına dikme koy; kapak menteşesi bu dikmeye tutunur.`, [[V.s450, 14]]);
    K.P('Menteşe dikmesi', MDF, bw - 100, 0, B + T, 100, T, H - 2 * T, [0, -140, 0], { band: H }); K.P('Kör panel', MDF, 0, -T, B + 2, bw, T, H - 4, [0, -220, 0], { band: 2 * (bw + H) });
    K.S('Kapak ve ayaklar', 'Kapağı dış yandan menteşele. Yandaki dolapla arada kulp ve kapak payı için en az 5 cm dolgu bırak; yoksa çekmece kulpa çarpar.', [['Kapak menteşesi 35 mm (yaylı)', 2], [V.s416, 8], [V.kulp, 1], ['Ayarlı plastik mutfak ayağı', 6], ['Baza klipsi', 3]]);
    K.P('Kapak', MDF, bw + 3, -T, B + 2, dw, T, H - 4, [0, -220, 0], { band: 2 * (dw + H) }); K.P('Baza', MDF, 0, 40, 0, W, T, B, [0, -160, 0], { band: W });
    if (bw < 560) K.w.push('Kör kısım 56 cm altında: yandaki dolabın kapağı bu dolabın kapağına çarpabilir.');
    return K.end();
  },
},
{
  id: 'doner-baharatlik', ayri: 'Sabit taban', name: 'İki Katlı Döner Baharatlık', cat: 'Mutfak', level: 2, time: '3 saat', src: 'populer',
  desc: 'Tezgahta dönen iki katlı yuvarlak baharatlık. Arkadaki kavanoza uzanmak gerekmez.',
  tools: [...BASE_TOOLS, 'Dekupaj testere ya da freze', 'Pergel', '35 mm ahşap matkap ucu'], extras: [TK, 'Gıdaya uygun vernik'],
  params: [pq('S', 'Çap', 240, 380, 10, 300), pq('g', 'Kat arası', 140, 220, 5, 170)],
  build(p) {
    const { S, g } = p, K = kit(), c = S / 2, r = c * 0.5;
    K.S('Diskler', 'Üç kareye çember çizip dekupajla kes; en alttaki sabit taban 4 cm küçük olsun. Kenarları birlikte zımparala.', []);
    K.P('Sabit taban', KAY, 20, 20, 0, S - 40, S - 40, 20, null, { note: 'Daire kesilir' }); K.P('Alt kat', KAY, 0, 0, 30, S, S, 20, null, { note: 'Daire kesilir' }); K.P('Üst kat', KAY, 0, 0, 50 + g, S, S, 20, [0, 0, 100], { note: 'Daire kesilir' });
    K.S('Çubuklar', 'Üç çubuğu iki katın arasına, 1 cm derin yuvalara tutkal ve vidayla bağla.', [[V.a450, 6]]);
    [90, 210, 330].forEach(d => K.P('Ara çubuk', 'kavela35', c + r * Math.cos(d * Math.PI / 180) - 17.5, c + r * Math.sin(d * Math.PI / 180) - 17.5, 50, 35, 35, g, [0, 0, 50], { note: 'Yuva payıyla 2 cm uzun kes' }));
    K.S('Rulman ve kenar', 'Döner tabla rulmanını sabit tabanla alt katın arasına vidala. Kat kenarlarına ince halat ya da bakır tel sararak kavanozları tut.', [['Döner tabla rulmanı 150 mm', 1], [V.s416, 8], [V.ayak, 4]]);
    return K.end();
  },
},
);
