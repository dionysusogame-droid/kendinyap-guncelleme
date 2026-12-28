/* Kendin Yap — 8. katalog: dolap, depolama, yatak odası, ev (iç hesap mm) */
'use strict';

PROJECTS.push(
{
  id: 'kapak-ici-kiler', name: 'Kapak İçi Raflı Kiler', cat: 'Mutfak', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Kapakların iç yüzünde kavanoz rafı olan boy kiler. İçerideki raflar kısa tutulur, kapak kapanınca iki sıra iç içe geçer.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Çekiç', 'Su terazisi'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 700, max: 1000, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 1600, max: 2200, step: 10, def: 2000 },
    { id: 'D', label: 'Derinlik', min: 400, max: 600, step: 10, def: 480 },
    { id: 'n', label: 'İç raf', min: 3, max: 6, step: 1, def: 4, unit: 'adet' },
    { id: 'm', label: 'Kapak rafı', min: 3, max: 7, step: 1, def: 5, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n, m } = p, B = 80, yR = 130, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Gövde', text: `Alt tablayı ${cm(B)} yükseğe, üst tablayı tepeye yanların arasına bağla. Bazayı 2 cm içeriden koy.`, hw: [[V.s450, 16]] });
    const iw = carcass(parts, { W, H, D, B, s: s1 }), z0 = B + T, ih = H - B - 2 * T, gap = (ih - n * T) / (n + 1);
    const s2 = sb.add({ title: 'İç raflar', text: `Rafları önden ${cm(yR)} içeride kalacak şekilde ${cm(gap)} aralıkla vidala. Öndeki boşluk kapak raflarının yeridir.`, hw: [[V.s450, n * 6]], tip: 'Ortadaki rafı sabit vidala, diğerlerini raf pimiyle ayarlı yapabilirsin.' });
    for (let k = 0; k < n; k++) parts.push(part('İç raf', MDF, [T, yR, z0 + gap * (k + 1) + T * k, iw, D - yR, T], s2, { ex: [0, -240, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitle, arkalığı 10 cm arayla çivile.', hw: [[V.civi, nails(2 * (W + H) + W)]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 220, 0] }));
    const s4 = sb.add({ title: 'Kapak rafları', text: '', hw: [] }), s5 = sb.add({ title: 'Kapaklar', text: '', hw: [] });
    const d = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: H - B - 4, n: 2, step: s5 });
    const rw = d.dw - T - 62, rh = ih - 80, rz = z0 + 40, rg = (rh - T - 45) / m;
    [T + 35, W - T - 35 - rw].forEach(x => {
      [x, x + rw - T].forEach(xx => parts.push(part('Raf yanı', MDF, [xx, 0, rz, T, 90, rh], s4, { ex: [0, -260, 0], band: rh * 2 })));
      for (let k = 0; k < m; k++) {
        parts.push(part('Kapak rafı', MDF, [x + T, 0, rz + rg * k, rw - 2 * T, 90, T], s4, { ex: [0, -260, 0], band: rw - 2 * T }));
        parts.push(part('Kavanoz çıtası', C45, [x, 90, rz + rg * k + T, rw, 20, 45], s4, { ex: [0, -160, 0] }));
      }
    });
    sb.steps[s4 - 1].text = `İki raf ünitesini tezgahta topla: ${cm(rw)} × ${cm(rh)}, derinlik 11 cm. Raf aralığı ${cm(rg)}. Çıtalar kavanozların düşmesini önler.`;
    sb.steps[s4 - 1].hw = [[V.s450, m * 8], [V.a440, m * 4]];
    const h = H > 1800 ? 5 : 4;
    sb.steps[s5 - 1].text = `Üniteleri kapakların iç yüzüne, menteşe tarafından 3,5 cm içeride kalacak şekilde önden vidala (vida boyu 3 cm, kapağı delip çıkmasın). Kapak başına ${h} menteşe tak ve dolabı duvara bağla.`;
    sb.steps[s5 - 1].hw = [['Kapak menteşesi 35 mm (yaylı)', h * 2], [V.s416, h * 8], ['Sunta vidası 4×30', 24], [V.kulp, 2], [V.devr, 2]];
    w.push('Kapak raflarına ağır konserve değil baharat ve küçük kavanoz koyun; dolu kapak dolabı öne çeker, duvara bağlamak şarttır.');
    if (iw > 850) w.push('85 cm üstü açıklıkta ağır bakliyat rafı esnetir.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'ev-kitaplik', name: 'Ev Biçimli Çocuk Kitaplığı', cat: 'Çocuk Odası', level: 2, time: '6–8 saat', src: 'populer',
  desc: 'Çatısı olan, şaşırtmalı bölmeli kitaplık. Bebek evi ya da oyuncak rafı olarak da kullanılır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Açı ölçer', 'Çekiç'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 700, max: 1200, step: 10, def: 900 },
    { id: 'H', label: 'Saçak yüksekliği', min: 700, max: 1200, step: 10, def: 950 },
    { id: 'D', label: 'Derinlik', min: 220, max: 350, step: 10, def: 280 },
    { id: 'n', label: 'Kat', min: 2, max: 4, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n } = p, a = 40 * Math.PI / 180, ta = Math.tan(a), B = 60, iw = W - 2 * T, g = (H - B - T) / n, hs = H + T * ta, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Yanlar ve katlar', text: `Yanların üst kenarını 40° pahlı kes; dış yüz ${cm(H)}, iç yüz ${cm(hs)}. Katları ${cm(g)} adımla yanların arasına vidala, bazayı ekle.`, hw: [[V.s450, (n + 1) * 6 + 4]] });
    [0, W - T].forEach(x => parts.push(polyPart('Yan', MDF, 'y', 0, D, [[x, 0], [x + T, 0], [x + T, x ? H : hs], [x, x ? hs : H]], s1, { ex: [x ? 160 : -160, 0, 0], band: hs + D, note: 'Üst kenar 40° pahlı' })));
    for (let i = 0; i <= n; i++) parts.push(part('Kat', MDF, [T, 0, B + i * g, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    const s2 = sb.add({ title: 'Bölmeler', text: 'Bölmeleri katlarda bir sola bir sağa kaydırarak vidala; şaşırtma vidalamayı da kolaylaştırır.', hw: [[V.s450, n * 6]] });
    for (let i = 0; i < n; i++) parts.push(part('Bölme', MDF, [Math.round(W * (i % 2 ? 0.6 : 0.4)) - T / 2, 0, B + i * g + T, T, D, g - T], s2, { ex: [0, -240, 0], band: g - T }));
    const off = T / 2 / Math.cos(a), zt = H + W / 2 * ta + off, xo = 60, zo = H - xo * ta + off;
    const s3 = sb.add({ title: 'Çatı', text: 'Çatı panellerinin tepe kenarını 50° kes, tutkal ve vida ile birleştir. Yanların pahına oturtup üstten vidala. Saçak uçlarını yuvarlat.', hw: [[V.s450, 12]] });
    parts.push(strutY('Çatı', MDF, 0, D, -xo, zo, W / 2, zt, T, s3, { ex: [0, 0, 160], cutAngle: 50, note: 'Tepe kenarı 50° açılı', band: D }));
    parts.push(strutY('Çatı', MDF, 0, D, W + xo, zo, W / 2, zt, T, s3, { ex: [0, 0, 160], cutAngle: 50, note: 'Tepe kenarı 50° açılı', band: D }));
    const s4 = sb.add({ title: 'Arkalık ve duvar', text: 'Arkalığı saçak hizasına kadar çivile, çatı arası açık kalır. Kitaplığı üst kattan duvara bağla; çocuk raflara tırmanır.', hw: [[V.civi, nails(2 * (W + H))], [V.devr, 2]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s4, { ex: [0, 200, 0] }));
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'x-konsol', name: 'Çapraz Yanlı Konsol', cat: 'Antre', level: 2, time: '5 saat', src: 'populer',
  desc: 'Yanlarında X çapraz olan, alt raflı ince uzun konsol. Çaprazlar yan yana geçtiği için geçme açmak gerekmez.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS, 'Açı ölçer'], extras: ['Ahşap tutkalı (D3)', 'Boya ya da yağ'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 800, max: 1600, step: 10, def: 1200 },
    { id: 'Wd', label: 'Derinlik', min: 300, max: 450, step: 10, def: 360 },
    { id: 'H', label: 'Yükseklik', min: 700, max: 900, step: 10, def: 800 },
  ],
  build(p) {
    const sr = 120, r = tableFrame(p, { legMat: L45, k: 45, i: 20, shelves: [sr] }), { L, Wd, H } = p, n = r.steps.length;
    const z1 = sr + 45, z2 = H - 18 - 95;
    r.steps.splice(n - 1, 0, { title: 'Yan çaprazlar', text: 'Her yanda ayakların arasına alt kuşağı bağla. Üstüne X çaprazı kur: bir çıta boydan boya gider, ikincisi ortada iki parçadır ve birincinin iki yanına dayanır. Uçları yerinde işaretleyip kes, tutkalla ve vidala.', hw: [[V.a440, 20], [V.a570, 4]], tip: 'Önce ince vida yeri del; çıta ucu kolay çatlar.' });
    [20, L - 40].forEach(a => {
      const ex = [a < L / 2 ? -140 : 140, 0, 0];
      r.parts.push(part('Alt yan kuşak', C45, [a, 65, sr, 20, Wd - 130, 45], n, { ex }), ...xBrace('x', 'Çapraz', C45, a, 20, 65, Wd - 65, z1, z2, 45, n, { ex }));
    });
    return r;
  },
},
{
  id: 'ayakkabi-kulesi', name: 'Dar Ayakkabı Kulesi', cat: 'Antre', level: 1, time: '3 saat', src: 'populer',
  desc: 'Kapı arkası ya da köşe için 30 cm genişliğinde yüksek ayakkabı rafı. Her katta bir çift durur, tepesi anahtar tepsisi.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 240, max: 400, step: 10, def: 280 },
    { id: 'D', label: 'Derinlik', min: 280, max: 350, step: 10, def: 320 },
    { id: 'n', label: 'Kat', min: 5, max: 11, step: 1, def: 9, unit: 'adet' },
    { id: 'g', label: 'Kat aralığı', min: 130, max: 200, step: 5, def: 150 },
  ],
  build(p) {
    const { W, D, n, g } = p, iw = W - 2 * T, B = 40, H = B + n * (g + T) + T, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Raflar', text: `Yanları yan yana koyup raf yerlerini birlikte işaretle. Rafları ${cm(g)} net aralıkla vidala; ${cm(g)} boyunda bir takoz işi hızlandırır.`, hw: [[V.s450, (n + 1) * 4]] });
    [0, W - T].forEach(x => parts.push(part('Yan', MDF, [x, 0, 0, T, D, H + 40], s1, { ex: [x ? 150 : -150, 0, 0], band: H + 40 + 2 * D })));
    for (let i = 0; i <= n; i++) parts.push(part('Raf', MDF, [T, 0, B + i * (g + T), iw, D, T], s1, { band: iw }));
    const s2 = sb.add({ title: 'Baza ve tepsi kenarı', text: 'Alta bazayı, tepe rafının önüne 4 cm dudağı vidala.', hw: [[V.s450, 8]] });
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s2, { ex: [0, -120, 0] }));
    parts.push(part('Tepsi dudağı', MDF, [T, 0, H, iw, T, 40], s2, { ex: [0, -120, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık ve duvar', text: 'Arkalığı çivile. Kule dar olduğu için üstten iki noktadan duvara bağlamadan kullanma.', hw: [[V.civi, nails(2 * (W + H))], [V.devr, 2]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H + 40], s3, { ex: [0, 180, 0] }));
    w.push('Dar ve yüksek mobilya kolay devrilir; duvara bağlamak şarttır.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'cizme-rafi', name: 'Çizme Bölmeli Ayakkabılık', cat: 'Antre', level: 2, time: '5 saat', src: 'populer',
  desc: 'Altta çizmeler için yüksek göz, üstte sık raflar. Bütün ailenin ayakkabısı tek yerde durur.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1200, step: 10, def: 900 },
    { id: 'D', label: 'Derinlik', min: 300, max: 380, step: 10, def: 330 },
    { id: 'hb', label: 'Çizme gözü yüksekliği', min: 350, max: 550, step: 10, def: 430 },
    { id: 'n', label: 'Ayakkabı katı', min: 3, max: 6, step: 1, def: 5, unit: 'adet' },
    { id: 'g', label: 'Kat aralığı', min: 140, max: 220, step: 5, def: 170 },
  ],
  build(p) {
    const { W, D, hb, n, g } = p, B = 70, H = B + T + hb + T + n * (g + T), parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Gövde', text: `Alt tablayı ${cm(B)} yükseğe, üst tablayı tepeye bağla, bazayı ekle. Toplam yükseklik ${cm(H)}.`, hw: [[V.s450, 16]] });
    const iw = carcass(parts, { W, H, D, B, s: s1 });
    const s2 = sb.add({ title: 'Raflar', text: `Çizme gözünün üst rafını sabit vidala, diğerlerini ${cm(g)} net aralıkla bağla.`, hw: [[V.s450, n * 6]] });
    for (let i = 0; i < n; i++) parts.push(part('Raf', MDF, [T, 0, B + T + hb + i * (g + T), iw, D, T], s2, { ex: [0, -240, 0], band: iw }));
    const zl = B + T + hb + T, hl = n * (g + T) - T;
    if (W > 900) {
      const s3 = sb.add({ title: 'Ön dikme', text: 'Rafların önüne, tam ortaya bir çıta dikme vidala. Uzun rafların esnemesini önler; çizme gözü açık kalır.', hw: [[V.a440, n + 1]] });
      parts.push(part('Ön dikme', C45, [W / 2 - 22.5, -20, B + T + hb, 45, 20, H - B - T - hb], s3, { ex: [0, -160, 0] }));
    }
    const s4 = sb.add({ title: 'Arkalık ve duvar', text: 'Arkalığı çivile, dolabı üstten duvara bağla. Çizme gözüne su geçirmez bir paspas koy.', hw: [[V.civi, nails(2 * (W + H) + W)], [V.devr, 2]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s4, { ex: [0, 200, 0] }));
    if (H > 2100) w.push(`Toplam yükseklik ${cm(H)}; tavan yüksekliğini ve MDF-Lam boyunu kontrol edin.`);
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'masa-ustu-unite', name: 'Masa Üstü Raf Köprüsü', cat: 'Çalışma Odası', level: 1, time: '3 saat', src: 'populer',
  desc: 'İki yanında gözleri olan, ortasından monitör geçen masa üstü raf. Çalışma masasının tamamı boşta kalır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS], extras: ['Ahşap tutkalı (D3)', 'Keçe pabuç'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 1000, max: 1500, step: 10, def: 1200 },
    { id: 'D', label: 'Derinlik', min: 200, max: 300, step: 10, def: 240 },
    { id: 'H', label: 'Yükseklik', min: 400, max: 650, step: 10, def: 560 },
    { id: 'tw', label: 'Yan göz genişliği', min: 180, max: 300, step: 10, def: 230 },
  ],
  build(p) {
    const { L, D, H, tw } = p, parts = [], sb = stepper(), w = [], iw = tw - 2 * T, gap = L - 2 * tw, zi = H - T;
    const s1 = sb.add({ title: 'İki yan kule', text: `Her kulede iki yan, bir taban ve bir ara raf var. Kule genişliği ${cm(tw)}, aradaki monitör boşluğu ${cm(gap)}.`, hw: [[V.s450, 16]] });
    [0, L - tw].forEach((x, q) => {
      [x, x + tw - T].forEach(xx => parts.push(part('Kule yanı', MDF, [xx, 0, 0, T, D, zi], s1, { band: zi * 2 + D })));
      parts.push(part('Kule tabanı', MDF, [x + T, 0, 0, iw, D, T], s1, { ex: [0, -160, 0], band: iw }));
      parts.push(part('Ara raf', MDF, [x + T, 0, Math.round(zi * (q ? 0.62 : 0.5)), iw, D, T], s1, { ex: [0, -160, 0], band: iw }));
    });
    const s2 = sb.add({ title: 'Üst köprü', text: 'Uzun tablayı iki kulenin üstüne vidala. Arkadaki kuşak tablanın esnemesini ve yana yatmayı önler; kablolar altından geçer.', hw: [[V.s450, 14]] });
    parts.push(part('Üst tabla', MDF, [0, 0, zi, L, D, T], s2, { ex: [0, 0, 160], band: 2 * (L + D) }));
    parts.push(part('Arka kuşak', MDF, [tw, D - T, zi - 100, gap, T, 100], s2, { ex: [0, -160, 0], band: gap }));
    sb.add({ title: 'Yerleştir', text: 'Altına keçe yapıştır, masaya koy. Masa duvara dayalıysa üst tablayı köşebentle duvara bağla.', hw: [[V.ayak, 8]] });
    if (gap > 900) w.push('90 cm üstü köprüye ağır kitap koymayın; ortası esner.');
    if (gap < 560) w.push('Boşluk çoğu monitöre dar; yan gözleri daraltın.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'kablo-kutusu', name: 'Priz ve Kablo Kutusu', cat: 'Çalışma Odası', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Çoklu prizi ve sarkan kabloları saklayan, kapağı kalkan kutu. Uçlarında kablo yarığı, arkasında havalandırma delikleri var.',
  tools: [...BASE_TOOLS, 'Gönye testere', 'Dekupaj testere', '20 mm panç'], extras: ['Ahşap tutkalı (D3)', 'Ahşap yağı'],
  params: [
    { id: 'L', label: 'Uzunluk', min: 300, max: 600, step: 10, def: 450 },
    { id: 'W', label: 'Genişlik', min: 140, max: 220, step: 5, def: 170 },
    { id: 'H', label: 'Yükseklik', min: 130, max: 200, step: 5, def: 160 },
  ],
  build(p) {
    const { L, W, H } = p, t = 18, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Delik ve yarıklar', text: 'Uç parçalarının üst ortasına 4 cm genişlik, 5 cm derinlikte kablo yarığı kes. Arka panele 6–8 adet 20 mm havalandırma deliği aç.', hw: [] });
    const s2 = sb.add({ title: 'Kutuyu topla', text: 'Tabanın çevresine uzun panelleri, aralarına uçları tutkal ve vidayla bağla. Yarık kenarlarını yuvarlat, kabloyu kesmesin.', hw: [[V.a440, 16]] });
    parts.push(part('Uç', KON, [0, t, t, t, W - 2 * t, H - 2 * t], s1, { ex: [-90, 0, 0], note: 'Üstte 4 × 5 cm kablo yarığı' }));
    parts.push(part('Uç', KON, [L - t, t, t, t, W - 2 * t, H - 2 * t], s1, { ex: [90, 0, 0], note: 'Üstte 4 × 5 cm kablo yarığı' }));
    parts.push(part('Ön panel', KON, [0, 0, t, L, t, H - 2 * t], s2, { ex: [0, -90, 0] }));
    parts.push(part('Arka panel', KON, [0, W - t, t, L, t, H - 2 * t], s2, { ex: [0, 90, 0], note: 'Ø20 mm hava delikleri' }));
    parts.push(part('Taban', KON, [0, 0, 0, L, W, t], s2, { ex: [0, 0, -70] }));
    const s3 = sb.add({ title: 'Kapak', text: 'Kapağın altına iki çıta yapıştır; kapak yerine oturur, kaymaz. Menteşe gerekmez.', hw: [[V.s416, 4]] });
    parts.push(part('Kapak', KON, [0, 0, H - t, L, W, t], s3, { ex: [0, 0, 120] }));
    [60, L - 80].forEach(x => parts.push(part('Kapak çıtası', C45, [x, t + 5, H - t - 45, 20, W - 2 * t - 10, 45], s3, { ex: [0, 0, 90] })));
    sb.add({ title: 'Güvenli kullanım', text: 'Kutuya yalnızca priz ve küçük şarj aletlerini koy, hava deliklerini kapatma. Isıtıcı, ütü gibi yüksek güç çeken aletleri buradaki prize takma.', hw: [[V.ayak, 4]] });
    return { parts, steps: sb.steps, warnings: ['Çoklu priz kapalı yerde ısınır; elektrikli ısıtıcı ve klima gibi cihazları bağlamayın.'] };
  },
},
{
  id: 'asimetrik-kitaplik', name: 'Şaşırtmalı Bölmeli Kitaplık', cat: 'Salon', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'Bölmeleri her katta yer değiştiren açık kitaplık. Uzun raflar ortadan desteklendiği için geniş ölçüde de esnemez.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 800, max: 1600, step: 10, def: 1200 },
    { id: 'H', label: 'Yükseklik', min: 1000, max: 2000, step: 10, def: 1500 },
    { id: 'D', label: 'Derinlik', min: 250, max: 380, step: 10, def: 300 },
    { id: 'n', label: 'Kat', min: 3, max: 6, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n } = p, B = 60, parts = [], sb = stepper(), w = [], pos = [0.36, 0.64, 0.5, 0.3, 0.7, 0.45];
    const s1 = sb.add({ title: 'Gövde', text: `Alt tablayı ${cm(B)} yükseğe, üst tablayı tepeye bağla, bazayı ekle.`, hw: [[V.s450, 16]] });
    const iw = carcass(parts, { W, H, D, B, s: s1 }), g = (H - B - T - n * T) / n;
    const s2 = sb.add({ title: 'Raflar ve bölmeler', text: `Aşağıdan yukarı çalış: bölmeyi alttan vidala, rafı üstüne oturt, yanlardan ve üstten vidala. Kat aralığı ${cm(g)}. En üst bölme üst tabladan vidalanır.`, hw: [[V.s450, (n - 1) * 6 + n * 6]] });
    for (let i = 0; i < n; i++) {
      const z = B + T + i * (g + T);
      if (i < n - 1) parts.push(part('Raf', MDF, [T, 0, z + g, iw, D, T], s2, { ex: [0, -240, 0], band: iw }));
      parts.push(part('Bölme', MDF, [Math.round(W * pos[i]) - T / 2, 0, z, T, D, g], s2, { ex: [0, -360, 0], band: g }));
    }
    const s3 = sb.add({ title: 'Arkalık ve duvar', text: 'Köşegenleri eşitle, arkalığı her rafa da çivile. Üstten duvara bağla.', hw: [[V.civi, nails(2 * (W + H) + (n - 1) * W)], [V.devr, 2]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 220, 0] }));
    if (g < 230) w.push(`Kat aralığı ${cm(g)}; büyük boy kitaplar sığmaz.`);
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'cekmeceli-karyola', name: 'Çekmeceli Karyola', cat: 'Yatak Odası', level: 3, time: '2 gün', src: 'populer',
  desc: 'Bir yanında üç büyük çekmecesi olan bazalı yatak. Çekmecelerin arkası da taşıyıcı bölmelidir, ortadan çökmez.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Su terazisi'], extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'M', label: 'Yatak genişliği', min: 900, max: 1800, step: 100, def: 1600 },
    { id: 'ML', label: 'Yatak boyu', min: 1900, max: 2000, step: 100, def: 2000 },
    { id: 'H', label: 'Baza yüksekliği', min: 320, max: 420, step: 10, def: 360 },
  ],
  build(p) {
    const { M, ML, H } = p, L = ML + 50, W = M + 50, h = H - T, B = 60, dD = 620, parts = [], sb = stepper(), w = [];
    const iw = (L - 4 * T) / 3, xs = [0, T + iw, 2 * (T + iw), L - T], yb = dD + T;
    const s1 = sb.add({ title: 'Çekmece modülü', text: `Dört dikme, taban ve arka bölmeyle üç gözlü ön modülü topla. Göz genişliği ${cm(iw)}.`, hw: [[V.s450, 40]] });
    xs.forEach(x => parts.push(part('Modül dikmesi', MDF, [x, 0, 0, T, dD, h], s1, { band: h })));
    for (let i = 0; i < 3; i++) parts.push(part('Göz tabanı', MDF, [xs[i] + T, 0, B, iw, dD, T], s1, { band: iw }));
    parts.push(part('Boy bölmesi', MDF, [0, dD, 0, L, T, h], s1, { ex: [0, 160, 0] }));
    for (let i = 0; i < 3; i++) parts.push(part('Baza', MDF, [xs[i] + T, 20, 0, iw, T, B], s1, { ex: [0, -100, 0] }));
    const s2 = sb.add({ title: 'Arka taşıyıcılar', text: 'Boy bölmesinin arkasına enine taşıyıcıları ve arka paneli bağla. Modülü burada, odada birleştir; bütün hâlde kapıdan geçmez.', hw: [[V.s450, 28]] });
    const n = W - T - yb;
    xs.forEach(x => parts.push(part('Enine taşıyıcı', MDF, [x, yb, 0, T, n, h], s2)));
    parts.push(part('Arka panel', MDF, [0, W - T, 0, L, T, h], s2, { ex: [0, 180, 0], band: L }));
    const s3 = sb.add({ title: 'Yatak tablası', text: 'İki kontrplak tablayı orta gözün tam ortasındaki takviye çıtasında buluştur, bütün taşıyıcılara vidala. Yatağın hava alması için 15 cm arayla 30 mm delik aç.', hw: [[V.a440, 48]] });
    parts.push(part('Ek yeri takviyesi', K95, [L / 2 - 47.5, T, h - 45, 95, dD - T, 45], s3, { ex: [0, 0, 80] }));
    parts.push(part('Ek yeri takviyesi', K95, [L / 2 - 47.5, yb, h - 45, 95, n, 45], s3, { ex: [0, 0, 80] }));
    [0, L / 2].forEach(x => parts.push(part('Yatak tablası', KON, [x, 0, h, L / 2, W, T], s3, { ex: [0, 0, 200], note: 'Ø30 mm hava delikleri' })));
    const s4 = sb.add({ title: 'Yatak çerçevesi', text: 'Tablanın kenarına çıta çerçeveyi vidala; yatak kaymaz. Köşeleri yuvarlat.', hw: [[V.a440, 24]] });
    [0, W - 20].forEach(y => parts.push(part('Uzun kenar çıtası', C45, [0, y, H, L, 20, 45], s4, { ex: [0, 0, 120] })));
    [0, L - 20].forEach(x => parts.push(part('Kısa kenar çıtası', C45, [x, 20, H, 20, W - 40, 45], s4, { ex: [0, 0, 120] })));
    const s5 = sb.add({ title: 'Çekmece kutuları', text: '', hw: [] }), s6 = sb.add({ title: 'Raylar ve klapalar', text: '', hw: [] });
    const zf = B + T + 3, fh = h - zf - 48; let i;
    for (let k = 0; k < 3; k++) i = addDrawer(parts, { x0: xs[k] + T, iw, zf, fh, D: dD, sBox: s5, sFront: s6 });
    sb.steps[s5 - 1].text = `3 kutu, her biri ${cm(i.bw)} × ${cm(i.Ls)} × ${cm(i.bh)}. Tabanı alttan çak, önce köşegenleri eşitle.`;
    sb.steps[s5 - 1].hw = [[V.s450, 24], [V.civi, 60]];
    sb.steps[s6 - 1].text = 'Teleskopik rayları yandan bağla, klapaları içeriden vidala. Çekmeceyi açmak için yatağın yanında en az 65 cm boşluk bırak.';
    sb.steps[s6 - 1].hw = [[`Teleskopik çekmece rayı ${cm(i.Ls)} (çift)`, 3], [V.s416, 48], [V.kulp, 3]];
    if (M < 1000) w.push('Tek kişilik ölçüde çekmecelerin arkasında dar bir boşluk kalır.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'makyaj-masasi', name: 'Aynalı Makyaj Masası', cat: 'Yatak Odası', level: 3, time: '1 gün', src: 'populer',
  desc: 'İki çekmeceli, ortası açık gözlü makyaj masası. Ayna paneli duvara bağlanır, masaya yük bindirmez.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...LUMBER_TOOLS, 'Darbeli matkap'], extras: ['Ahşap tutkalı (D3)', 'Ayna yapıştırıcısı', 'Rodajlı ayna'],
  params: [
    { id: 'W', label: 'Genişlik', min: 900, max: 1300, step: 10, def: 1050 },
    { id: 'D', label: 'Derinlik', min: 400, max: 550, step: 10, def: 450 },
    { id: 'H', label: 'Yükseklik', min: 720, max: 800, step: 10, def: 760 },
    { id: 'dw', label: 'Çekmece gözü', min: 260, max: 380, step: 10, def: 300 },
  ],
  build(p) {
    const { W, D, H, dw } = p, fh = 120, zb = H - 2 * T - fh - 6, parts = [], sb = stepper(), mw = W - 2 * dw - 4 * T;
    const s1 = sb.add({ title: 'Gövde kasası', text: `Alt tabla, dört dikme ve arka parçayla ${cm(H - zb)} yüksekliğinde sığ kasayı topla. Orta göz açık kalır (${cm(mw)}).`, hw: [[V.s450, 28]] });
    parts.push(part('Alt tabla', MDF, [0, 0, zb, W, D, T], s1, { band: 2 * D + W }));
    [0, T + dw, W - 2 * T - dw, W - T].forEach(x => parts.push(part('Dikme', MDF, [x, 0, zb + T, T, D - T, fh + 6], s1, { ex: [0, 0, 100], band: fh })));
    parts.push(part('Arka', MDF, [0, D - T, zb + T, W, T, fh + 6], s1, { ex: [0, 140, 0] }));
    const s2 = sb.add({ title: 'Ayak çerçevesi', text: 'Ayakları yanlarda ve arkada kuşaklarla birleştir; önü açık kalır, bacaklar rahat girer. Çerçeveyi alt tablaya vidala.', hw: [[V.a450, 24]] });
    const k = 45, i = 20, za = zb - 45;
    [[i, i], [W - i - k, i], [i, D - i - k], [W - i - k, D - i - k]].forEach(([x, y]) => parts.push(part('Ayak', L45, [x, y, 0, k, k, zb], s2, { ex: [0, 0, -120] })));
    [i, W - i - k].forEach(x => { parts.push(part('Yan kuşak', L45, [x, i + k, za, k, D - 2 * i - 2 * k, k], s2, { ex: [0, 0, -120] })); parts.push(part('Alt yan kuşak', L45, [x, i + k, 150, k, D - 2 * i - 2 * k, k], s2, { ex: [0, 0, -120] })); });
    [za, 150].forEach(z => parts.push(part('Arka kuşak', L45, [i + k, D - i - k, z, W - 2 * i - 2 * k, k, k], s2, { ex: [0, 0, -120] })));
    const s3 = sb.add({ title: 'Çekmeceler', text: '', hw: [] }), s4 = sb.add({ title: 'Raylar ve klapalar', text: '', hw: [] });
    let d; [T, W - T - dw].forEach(x => { d = addDrawer(parts, { x0: x, iw: dw, zf: zb + T + 3, fh, D: D - T, sBox: s3, sFront: s4 }); });
    sb.steps[s3 - 1].text = `2 kutu, her biri ${cm(d.bw)} × ${cm(d.Ls)} × ${cm(d.bh)}. Tabanı alttan çak.`; sb.steps[s3 - 1].hw = [[V.s450, 16], [V.civi, 24]];
    sb.steps[s4 - 1].text = 'Rayları yandan bağla, klapaları içeriden vidala. Üst tabla açıkken ayar yapmak kolaydır.'; sb.steps[s4 - 1].hw = [[`Teleskopik çekmece rayı ${cm(d.Ls)} (çift)`, 2], [V.s416, 32], [V.kulp, 2]];
    const s5 = sb.add({ title: 'Üst tabla', text: 'Tablayı dikmelere vidala, vida başlarını kapakçıkla gizle ya da alttan köşebentle bağla.', hw: [[V.s450, 10]] });
    parts.push(part('Üst tabla', MDF, [0, 0, H - T, W, D, T], s5, { ex: [0, 0, 180], band: 2 * (W + D) }));
    const pw = Math.min(700, W - 200);
    const s6 = sb.add({ title: 'Ayna paneli', text: `Ayna panelini duvara dübelle, aynayı (${cm(pw - 60)} × 64 cm) ayna yapıştırıcısıyla ortala. Kuruyana kadar bantla destekle.`, hw: [[V.dubel, 4]] });
    parts.push(part('Ayna paneli', MDF, [(W - pw) / 2, D - T, H, pw, T, 700], s6, { ex: [0, -160, 0], band: 2 * (pw + 700) }));
    return { parts, steps: sb.steps, warnings: ['Ayna ağırdır; panel duvara bağlanmadan aynayı yapıştırmayın.'] };
  },
},
{
  id: 'kademeli-havluluk', name: 'Kademeli Havluluk', cat: 'Banyo & Çamaşır', level: 1, time: '3 saat', src: 'populer',
  desc: 'Arkaya doğru yükselen üç askılı, sepet raflı ayaklı havluluk. Duvara delik açmadan kullanılır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS], extras: ['Ahşap tutkalı (D3, suya dayanıklı)', 'Yat verniği'],
  params: [
    { id: 'W', label: 'Genişlik', min: 450, max: 800, step: 10, def: 600 },
    { id: 'H', label: 'Arka yükseklik', min: 850, max: 1200, step: 10, def: 1000 },
    { id: 'n', label: 'Askı', min: 2, max: 4, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { W, H, n } = p, st = 130, D = (n - 1) * st + 45, zs = 200, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Askı çerçeveleri', text: `Her çerçevede iki dikme ve üstte bir askı çubuğu var. Her çerçeve öndekinden 15 cm yüksek.`, hw: [[V.a570, n * 4]] });
    for (let i = 0; i < n; i++) {
      const h = H - (n - 1 - i) * 150, y = i * st;
      [0, W - 45].forEach(x => parts.push(part('Dikme', L45, [x, y, 0, 45, 45, h - 45], s1)));
      parts.push(part('Askı çubuğu', L45, [0, y, h - 45, W, 45, 45], s1, { ex: [0, 0, 100] }));
    }
    const s2 = sb.add({ title: 'Yan bağlantılar', text: 'Çerçeveleri dış yanlardan ikişer çıtayla birleştir. Alttaki çıta rafı da taşır.', hw: [[V.a450, n * 8]] });
    const f = spread(D, 45, 25);
    [-20, W].forEach(x => [zs - 45, zs + 200].forEach(z => parts.push(part('Yan çıta', C45, [x, 0, z, 20, D, 45], s2, { ex: [x < 0 ? -120 : 120, 0, 0] }))));
    const s3 = sb.add({ title: 'Sepet rafı', text: 'Raf çıtalarını her çerçevenin iki dikmesi arasına, dikmelerin önünden yatay bağla. Köşeleri yuvarlat, 2–3 kat yat verniği sür.', hw: [[V.a440, n * 4], [V.ayak, n * 2]] });
    for (let i = 0; i < n; i++) parts.push(part('Raf çıtası', L45, [45, i * st, zs - 45, W - 90, 45, 45], s3, { ex: [0, -140, 0] }));
    for (let i = 0; i < n - 1; i++) parts.push(part('Ara raf çıtası', C45, [-20, i * st + 45 + 20, zs, W + 40, 45, 20], s3, { ex: [0, 0, 100] }));
    if (n === 2) w.push('İki askılı yapıda taban dardır; arka dikmeyi duvara bağlayın.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'agac-raf', name: 'Çam Ağacı Biçimli Raf', cat: 'Salon', level: 2, time: '3–4 saat', src: 'populer',
  desc: 'Yılbaşında süslenen, yıl boyunca bitki ve biblo rafı olan üçgen raf. Işık zinciri kenarlarına sarılır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Açı ölçer'], extras: ['Ahşap tutkalı (D3)', 'Boya ya da yağ', 'Pilli ışık zinciri (isteğe bağlı)'],
  params: [
    { id: 'W', label: 'Taban genişliği', min: 500, max: 900, step: 10, def: 700 },
    { id: 'H', label: 'Ağaç yüksekliği', min: 900, max: 1700, step: 10, def: 1300 },
    { id: 'D', label: 'Derinlik', min: 150, max: 250, step: 10, def: 180 },
    { id: 'n', label: 'Raf', min: 3, max: 6, step: 1, def: 4, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n } = p, z0 = 160, al = Math.atan(W / 2 / H), deg = Math.round(al * 180 / Math.PI), off = T / 2 / Math.cos(al), parts = [], sb = stepper();
    const eg = (W / 2 - off) / (H - off), xin = z => off + (z - z0) * eg + T / 2 * Math.hypot(1, eg);
    const s1 = sb.add({ title: 'Gövde ve ayak', text: 'Ayak tablasının ortasına iki gövde parçasını dik bağla. Ayak, rafın derinliğinden geniş tutulur; öne devrilmez.', hw: [[V.a450, 8]] });
    parts.push(part('Ayak', KON, [W / 2 - 160, -60, 0, 320, D + 120, T], s1));
    [W / 2 - 70, W / 2 + 70 - T].forEach(x => parts.push(part('Gövde', KON, [x, 0, T, T, D, z0 - 2 * T], s1, { ex: [0, 0, 100] })));
    const s2 = sb.add({ title: 'Taban rafı ve kenarlar', text: `Kenarların tepe uçlarını ${deg}° kes, tepede birleştir. Alt uçlarını taban rafına ${deg}° eğimle vidala.`, hw: [[V.a450, 10]] });
    parts.push(part('Taban rafı', KON, [0, 0, z0 - T, W, D, T], s2));
    parts.push(strutY('Eğik kenar', KON, 0, D, off, z0, W / 2, z0 + H - off, T, s2, { ex: [-120, 0, 60] }));
    parts.push(strutY('Eğik kenar', KON, 0, D, W - off, z0, W / 2, z0 + H - off, T, s2, { ex: [120, 0, 60] }));
    const s3 = sb.add({ title: 'Raflar', text: `Rafların iki ucunu ${deg}° pahlı kes; verilen boy alt yüzdeki uzun kenardır. Kenarların dışından vidala.`, hw: [[V.a440, n * 4]] });
    for (let i = 1; i <= n; i++) { const z = z0 + H * 0.82 * i / (n + 0.4), a = xin(z), b = xin(z + T); parts.push(polyPart('Raf ' + i, KON, 'y', 0, D, [[a, z], [W - a, z], [W - b, z + T], [b, z + T]], s3, { ex: [0, -200, 0], note: `Uçlar ${deg}° pahlı` })); }
    sb.add({ title: 'Son işlem ve duvar', text: 'Kenarları yuvarlat, boyayı sür. Üstten küçük bir köşebentle duvara bağla. Işık için yalnızca pilli ya da düşük voltajlı LED kullan.', hw: [[V.lk, 1], [V.dubel, 1]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'kuvet-tepsisi', name: 'Küvet Tepsisi', cat: 'Banyo & Çamaşır', level: 1, time: '1–2 saat', src: 'populer',
  desc: 'Küvetin iki kenarına oturan latalı tepsi. Altındaki dayama takozları kaymasını önler.',
  tools: [...BASE_TOOLS, 'Gönye testere'], extras: ['Suya dayanıklı tutkal (D3)', 'Yat verniği', 'Kaymaz silikon ped'],
  params: [
    { id: 'L', label: 'Küvet dış genişliği', min: 650, max: 900, step: 5, def: 750 },
    { id: 'I', label: 'Küvet iç genişliği', min: 500, max: 750, step: 5, def: 600 },
    { id: 'W', label: 'Tepsi derinliği', min: 180, max: 300, step: 10, def: 230 },
  ],
  build(p) {
    const { L, W } = p, I = Math.min(p.I, L - 60), parts = [], sb = stepper(), w = [], x0 = (L - I) / 2, f = spread(I - 60, 45, 8);
    const s1 = sb.add({ title: 'Taşıyıcılar ve latalar', text: `İki uzun taşıyıcının üstüne ${f.n} latayı ${cm(f.g)} su aralığıyla alttan vidala.`, hw: [[V.s416, f.n * 4]] });
    [0, W - 45].forEach(y => parts.push(part('Uzun taşıyıcı', C45, [0, y, 45, L, 45, 20], s1)));
    f.at.forEach(a => parts.push(part('Lata', C45, [x0 + 30 + a, 0, 65, 45, W, 20], s1, { ex: [0, 0, 80] })));
    const s2 = sb.add({ title: 'Kenarlar ve dayamalar', text: `Bardak kaymasın diye iki uca kenar çıtası, alta küvetin iç kenarına 1 cm boşlukla değen dayama takozlarını bağla.`, hw: [[V.a440, 8]] });
    [x0 + 10, L - x0 - 30].forEach(x => { parts.push(part('Kenar çıtası', C45, [x, 0, 65, 20, W, 45], s2, { ex: [0, 0, 110] })); parts.push(part('Dayama', C45, [x, 0, 0, 20, W, 45], s2, { ex: [0, 0, -80] })); });
    sb.add({ title: 'Su yalıtımı', text: 'Her yüze, kesim uçlarına özellikle, 3 kat yat verniği sür. Küvete oturan uçların altına silikon ped yapıştır.', hw: [['Kaymaz silikon ped', 4]] });
    if (p.I > L - 60) w.push('İç genişlik dış ölçüye çok yakın; küvet kenarını yeniden ölçün.');
    w.push('Tepsiye fişe takılı elektrikli alet koymayın.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'ic-odunluk', name: 'Şömine Yanı Odunluk', cat: 'Salon', level: 1, time: '3 saat', src: 'populer',
  desc: 'Altta kalın odun, üstte çıra ve kibrit rafı olan ayaklı odunluk. Lata taban odunun altına hava aldırır.',
  tools: [...BASE_TOOLS, ...LUMBER_TOOLS], extras: ['Ahşap tutkalı (D3)', 'Ahşap yağı'],
  params: [
    { id: 'W', label: 'Genişlik', min: 400, max: 900, step: 10, def: 550 },
    { id: 'D', label: 'Derinlik', min: 300, max: 420, step: 10, def: 350 },
    { id: 'H', label: 'Yükseklik', min: 700, max: 1200, step: 10, def: 950 },
  ],
  build(p) {
    const { W, D, H } = p, k = 45, zt = H - 200, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Yan çerçeveler', text: 'Her yanda iki ayağı altta, üst rafta ve tepede kısa kuşakla birleştir. Ortadaki kuşak odunun yana dökülmesini önler.', hw: [[V.a570, 16]] });
    [0, W - k].forEach(x => { [0, D - k].forEach(y => parts.push(part('Ayak', L45, [x, y, 0, k, k, H], s1))); [80, Math.round((80 + zt) / 2), zt, H - k].forEach(z => parts.push(part('Kısa kuşak', L45, [x, k, z, k, D - 2 * k, k], s1))); });
    const s2 = sb.add({ title: 'Uzun kuşaklar', text: 'Ön ve arka uzun kuşaklarla iki yanı bağla. Arkada bir de orta kuşak var; odun duvara yaslanmaz.', hw: [[V.a570, 20]] });
    [[0, 80], [D - k, 80], [0, zt], [D - k, zt], [D - k, Math.round((80 + zt) / 2)]].forEach(([y, z]) => parts.push(part('Uzun kuşak', L45, [k, y, z, W - 2 * k, k, k], s2, { ex: [0, y ? 140 : -140, 0] })));
    const f = spread(W - 2 * k, 45, 20);
    const s3 = sb.add({ title: 'Lata raflar', text: `Alt ve üst rafa ${f.n}'er latayı ${cm(f.g)} aralıkla, uzun kuşakların üstüne vidala.`, hw: [[V.a440, f.n * 8]] });
    [125, zt + k].forEach(z => f.at.forEach(a => parts.push(part('Lata', C45, [k + a, 0, z, 45, D, 20], s3, { ex: [0, 0, 100] }))));
    sb.add({ title: 'Yerleştir', text: 'Odunluğu açık şömineden ve soba borusundan en az 1 m uzağa koy. Yağ sürülen bezleri açıkta kurut, buruşturup bırakma; kendiliğinden tutuşabilir.', hw: [[V.ayak, 4]] });
    return { parts, steps: sb.steps, warnings: ['Ateşe ve soba borusuna yakın koymayın; soba üreticisinin güvenlik mesafesine uyun.'] };
  },
},
);
