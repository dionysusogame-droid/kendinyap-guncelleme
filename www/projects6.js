/* Kendin Yap — 6. katalog: dolaplar (iç hesap mm) */
'use strict';

/** Bazalı dolap gövdesi: yanlar tam boy, taban/üst yanların arasında. Üst kenar açıkta kaldığı için bantlanır. */
function carcass(parts, o) {
  const { W, H, D, B, s } = o, iw = W - 2 * T;
  parts.push(part('Yan', MDF, [0, 0, 0, T, D, H], s, { ex: [-160, 0, 0], band: H + D }));
  parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, H], s, { ex: [160, 0, 0], band: H + D }));
  parts.push(part('Alt / Üst', MDF, [T, 0, B, iw, D, T], s, { band: iw }));
  parts.push(part('Alt / Üst', MDF, [T, 0, H - T, iw, D, T], s, { ex: [0, 0, 180], band: iw }));
  if (B > 0) parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s, { ex: [0, -120, 0] }));
  return iw;
}
const nails = mm => Math.round(mm / 100);

PROJECTS.push(
{
  id: 'kiler-dolabi', name: 'İç Çekmeceli Kiler Dolabı', cat: 'Mutfak', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Kapakların arkasında altta çekmeceler, üstte ayarlı raflar olan boy kiler. Arkada kalan bakliyat ve konserveye eğilmeden ulaşılır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Çekiç', 'Su terazisi'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1000, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 1600, max: 2200, step: 10, def: 2000 },
    { id: 'D', label: 'Derinlik', min: 350, max: 600, step: 10, def: 450 },
    { id: 'nd', label: 'İç çekmece', min: 1, max: 4, step: 1, def: 3, unit: 'adet' },
    { id: 'n', label: 'Üst raf', min: 1, max: 4, step: 1, def: 3, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, nd, n } = p, B = 80, fh = 200, parts = [], sb = stepper(), w = [];
    const s1 = sb.add({ title: 'Gövde', text: `Alt tablayı ${cm(B)} yükseğe, üst tablayı en üste yanların arasına bağla; bazayı 2 cm içeriden koy.`, hw: [[V.s450, 16]] });
    const iw = carcass(parts, { W, H, D, B, s: s1 });
    const z0 = B + T, zd = z0 + nd * (fh + 3) + 6;
    const s2 = sb.add({ title: 'Sabit raf ve ray takozları', text: `Sabit rafı yerden ${cm(zd)} yüksekliğe vidala. Her çekmece hizasına, iki yana 2 cm kalınlığında ray takozu bağla; çekmeceler böylece kapak menteşelerine çarpmaz.`, hw: [[V.s450, 6], [V.a440, nd * 6]], tip: 'Takozsuz yaparsan menteşe gövdeleri çekmecenin çıkışını engeller.' });
    parts.push(part('Sabit raf', MDF, [T, 0, zd, iw, D, T], s2, { ex: [0, -240, 0], band: iw }));
    for (let k = 0; k < nd; k++) [T, W - T - 20].forEach(x => parts.push(part('Ray takozu', C45, [x, 30, z0 + 20 + k * (fh + 3), 20, D - 40, 45], s2)));
    const gap = (H - T - zd - T - n * T) / (n + 1);
    const s3 = sb.add({ title: 'Üst raflar', text: `${n} rafı raf pimiyle ${cm(gap)} aralıkla yerleştir.`, hw: [[V.pim, n * 4]] });
    for (let k = 0; k < n; k++) parts.push(part('Raf', MDF, [T, 0, zd + T + gap * (k + 1) + T * k, iw, D - 10, T], s3, { ex: [0, -240, 0], band: iw }));
    const s4 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitle, arkalığı 10 cm arayla çivile.', hw: [[V.civi, nails(2 * (W + H) + W)]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s4, { ex: [0, 220, 0] }));
    const sBox = sb.add({ title: 'Çekmece kutuları', text: '', hw: [] }), sFr = sb.add({ title: 'Raylar ve çekmece önleri', text: '', hw: [] });
    let i;
    for (let k = 0; k < nd; k++) i = addDrawer(parts, { x0: T + 20, iw: iw - 40, zf: z0 + 3 + k * (fh + 3), fh, D, sBox, sFront: sFr });
    sb.steps[sBox - 1].text = `${nd} kutu, her biri ${cm(i.bw)} × ${cm(i.Ls)} × ${cm(i.bh)}. Tabanı alttan çak; önce köşegenleri eşitle.`;
    sb.steps[sBox - 1].hw = [[V.s450, nd * 8], [V.civi, nd * 16]];
    sb.steps[sFr - 1].text = 'Yandan takılan rayları takozlara ve kutulara vidala. İç önleri kutuya içeriden bağla; kapak kapanacağı için kulp takma, üstte parmak payı yeter.';
    sb.steps[sFr - 1].hw = [[`Teleskopik çekmece rayı ${cm(i.Ls)} (çift)`, nd], [V.s416, nd * 16]];
    const s7 = sb.add({ title: 'Kapaklar', text: 'İki kapağı bazanın üstünden tepeye kadar bindirme tak. Çekmeceler ancak kapak tam açıkken çıkar.', hw: [] });
    sb.steps[s7 - 1].hw = addDoors(parts, { x0: 0, w: W, z0: B + 2, h: H - B - 4, n: 2, step: s7 }).hw;
    sb.add({ title: 'Duvara sabitle', text: 'Dolu kiler çok ağırdır; çekmeceler açılınca öne devrilmemesi için üstten iki noktadan duvara bağla.', hw: [[V.devr, 2], [V.dubel, 4]] });
    if (gap < 180) w.push('Üst raf aralığı ' + cm(gap) + '; kavanozlar için dar, raf ya da çekmece azaltın.');
    if (iw > 900) w.push('90 cm üstü raf açıklığı konserve yükünde sehim yapar.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'devirmeli-sepet', name: 'Devirmeli Kirli Çamaşır Dolabı', cat: 'Banyo & Çamaşır', level: 2, time: '5–6 saat', src: 'populer',
  desc: 'Kapağı öne devrilen, içinde sepet duran çamaşır dolabı. İki gözlü yapılırsa beyaz ve renkliler ayrılır; üstü katlama tezgahı olur.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç'],
  extras: ['Ahşap tutkalı (D3)', 'Çamaşır sepeti (göz başına 1)', 'Kenar silikonu'],
  params: [
    { id: 'n', label: 'Göz sayısı', min: 1, max: 2, step: 1, def: 2, unit: 'adet' },
    { id: 'cw', label: 'Göz genişliği', min: 350, max: 550, step: 10, def: 420 },
    { id: 'H', label: 'Yükseklik', min: 750, max: 950, step: 10, def: 850 },
    { id: 'D', label: 'Derinlik', min: 330, max: 450, step: 10, def: 380 },
  ],
  build(p) {
    const { n, cw, H, D } = p, B = 80, W = n * cw + (n + 1) * T, iw = W - 2 * T, sh = H - T, parts = [], sb = stepper();
    const sd = D - 80, inH = sh - T - B - T, maxH = Math.floor((Math.sqrt(inH * inH - sd * sd) - 20) / 10) * 10;
    const s1 = sb.add({ title: 'Gövde', text: `Tabanı ${cm(B)} yükseğe, bazayı ön kenardan 2 cm içeri bağla. Üstte ön ve arka kayıt var.${n > 1 ? ' Ara dikmeyi tam ortaya koy; kayıtlar dikmenin üstünden boydan boya geçer.' : ''}`, hw: [[V.s450, 14 + (n - 1) * 6]] });
    parts.push(part('Yan', MDF, [0, 0, 0, T, D, sh], s1, { ex: [-160, 0, 0], band: sh }));
    parts.push(part('Yan', MDF, [W - T, 0, 0, T, D, sh], s1, { ex: [160, 0, 0], band: sh }));
    parts.push(part('Taban', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Üst kayıt', MDF, [T, 0, sh - T, iw, 80, T], s1, { ex: [0, 0, 120], band: iw }));
    parts.push(part('Üst kayıt', MDF, [T, D - 80, sh - T, iw, 80, T], s1, { ex: [0, 0, 120] }));
    if (n > 1) parts.push(part('Ara dikme', MDF, [T + cw, 0, B + T, T, D, inH], s1, { band: inH }));
    const s2 = sb.add({ title: 'Arkalık ve tabla', text: 'Köşegenleri eşitleyip arkalığı çivile. Tablayı kayıtlardan alttan vidala; önden ve yanlardan 1 cm taşar.', hw: [[V.civi, nails(2 * (W + sh))], [V.s416, 8]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, sh], s2, { ex: [0, 200, 0] }));
    parts.push(part('Tabla', MDF, [-10, -T - 10, sh, W + 20, D + T + 13, T], s2, { ex: [0, 0, 180], band: 2 * (W + 20) + 2 * (D + T + 13) }));
    const s3 = sb.add({ title: 'Kapak ve sepet tablası', text: `Sepet tablasını kapağın arkasına, alt kenardan 2 cm yukarı dik bağla. Sepet bu tablanın üstünde durur ve kapakla birlikte öne gelir. Sepet yüksekliği en fazla ${cm(maxH)} olmalı.`, hw: [[V.s450, n * 3], [V.lk, n * 2], [V.s416, n * 4]], tip: 'Kapak devrilirken sepetin arka üst köşesi yukarı doğru yay çizer. Daha uzun sepet üst kayda takılır.' });
    const g = 3, dw = (W - (n + 1) * g) / n;
    for (let k = 0; k < n; k++) {
      parts.push(part('Devirmeli kapak', MDF, [g + k * (dw + g), -T, B + 2, dw, T, sh - B - 5], s3, { ex: [0, -240, 0], band: 2 * (dw + sh - B - 5) }));
      parts.push(part('Sepet tablası', MDF, [T + k * (cw + T) + 10, 0, B + T + 4, cw - 20, sd, T], s3, { ex: [0, -160, 0], band: 2 * (cw - 20 + sd) }));
    }
    sb.add({ title: 'Menteşe ve durdurucu', text: 'Kapağın alt kenarını tabanın ön kenarına piyano menteşeyle bağla. İki yana zincir ya da makas tak; kapak yaklaşık 35° açılınca dursun. Üste mıknatıslı tutucu ve kulp ekle.', hw: [[`Piyano menteşe ${cm(cw)}`, n], ['Durdurucu zincir / makas', n * 2], ['Mıknatıslı kapak tutucu', n], [V.kulp, n]] });
    sb.add({ title: 'Duvara sabitle', text: 'Kapak açıkken yük öne gelir; dolabı arkadan duvara bağla. Zemine değen kenarlara silikon çek.', hw: [[V.devr, 1], [V.dubel, 2]] });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'kahve-kosesi', name: 'Kahve Köşesi Dolabı', cat: 'Mutfak', level: 3, time: '1–2 gün', src: 'populer',
  desc: 'Altta çekmece ve kapaklı dolap, tezgahta kahve makinesi, üstte fincan rafları. İki ayrı gövde olduğu için taşıması kolaydır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Çekiç', '60 mm panç ucu (kablo deliği)'],
  extras: ['Ahşap tutkalı (D3)', 'Tezgah için su bazlı vernik'],
  params: [
    { id: 'W', label: 'Genişlik', min: 600, max: 1100, step: 10, def: 800 },
    { id: 'H', label: 'Toplam yükseklik', min: 1700, max: 2100, step: 10, def: 1900 },
    { id: 'D', label: 'Alt dolap derinliği', min: 400, max: 550, step: 10, def: 450 },
    { id: 'n', label: 'Üst raf', min: 1, max: 3, step: 1, def: 2, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n } = p, B = 80, hL = 900, sh = hL - T, iw = W - 2 * T, fh = 150, Du = 250, parts = [], sb = stepper(), w = [];
    const zs = sh - T - fh - 6 - T;
    const s1 = sb.add({ title: 'Alt gövde', text: `Taban ${cm(B)}, çekmece altı rafı ${cm(zs)} yüksekte. Üstte ön ve arka kayıt.`, hw: [[V.s450, 20]] });
    parts.push(part('Alt yan', MDF, [0, 0, 0, T, D, sh], s1, { ex: [-160, 0, 0], band: sh }));
    parts.push(part('Alt yan', MDF, [W - T, 0, 0, T, D, sh], s1, { ex: [160, 0, 0], band: sh }));
    parts.push(part('Taban / ara raf', MDF, [T, 0, B, iw, D, T], s1, { band: iw }));
    parts.push(part('Taban / ara raf', MDF, [T, 0, zs, iw, D, T], s1, { band: iw }));
    parts.push(part('Baza', MDF, [T, 20, 0, iw, T, B], s1, { ex: [0, -120, 0] }));
    parts.push(part('Üst kayıt', MDF, [T, 0, sh - T, iw, 80, T], s1, { ex: [0, 0, 120], band: iw }));
    parts.push(part('Üst kayıt', MDF, [T, D - 80, sh - T, iw, 80, T], s1, { ex: [0, 0, 120] }));
    const s2 = sb.add({ title: 'Alt arkalık ve tezgah', text: 'Arkalığı çivile, tezgahı kayıtlardan alttan vidala. Tezgah önden 2 cm taşar.', hw: [[V.civi, nails(2 * (W + sh))], [V.s416, 8]], yaw: 145 });
    parts.push(part('Alt arkalık', ARK, [0, D, 0, W, 3, sh], s2, { ex: [0, 200, 0] }));
    parts.push(part('Tezgah', KON, [0, -20, sh, W, D + 23, T], s2, { ex: [0, 0, 180] }));
    const s3 = sb.add({ title: 'Çekmece kutusu', text: '', hw: [] }), s4 = sb.add({ title: 'Ray ve klapa', text: '', hw: [] });
    const i = addDrawer(parts, { x0: T, iw, zf: zs + T + 3, fh, D, sBox: s3, sFront: s4 });
    sb.steps[s3 - 1].text = `Kutu ${cm(i.bw)} × ${cm(i.Ls)} × ${cm(i.bh)}. Tabanı alttan çak.`; sb.steps[s3 - 1].hw = [[V.s450, 8], [V.civi, 16]];
    sb.steps[s4 - 1].text = 'Yandan takılan rayları bağla, klapayı çevresinde 2–3 mm boşlukla ayarla.'; sb.steps[s4 - 1].hw = [[`Teleskopik çekmece rayı ${cm(i.Ls)} (çift)`, 1], [V.s416, 16], [V.kulp, 2]];
    const s5 = sb.add({ title: 'Gömme kapaklar ve iç raf', text: 'Kapaklar gövdenin içine oturur, çekmece klapasıyla aynı hizada durur. İç rafı pimlere yerleştir.', hw: [['Kapak menteşesi 35 mm (gömme kapak için)', 4], [V.s416, 16], [V.kulp, 2], [V.pim, 4]] });
    const hz = zs - B - T - 6, dw = (iw - 9) / 2;
    [0, 1].forEach(k => parts.push(part('Kapak', MDF, [T + 3 + k * (dw + 3), 0, B + T + 3, dw, T, hz], s5, { ex: [0, -220, 0], band: 2 * (dw + hz) })));
    parts.push(part('İç raf', MDF, [T, T + 4, B + T + hz / 2, iw, D - T - 6, T], s5, { ex: [0, -120, 0], band: iw }));
    const uh = H - hL, gap = (uh - T - 300 - n * T) / n, y0 = D - Du;
    const s6 = sb.add({ title: 'Üst raf gövdesi', text: `Yanları, üst tablayı ve rafları birleştir. İlk raf tezgahtan 30 cm yukarıda; kahve makinenin boyunu ölç, gerekirse yukarı al. Arkalıkta 6 cm kablo deliği aç.`, hw: [[V.s450, 6 + n * 6], [V.civi, nails(2 * (W + uh))]] });
    parts.push(part('Üst yan', MDF, [0, y0, hL, T, Du, uh], s6, { ex: [-140, 0, 0], band: uh + Du }));
    parts.push(part('Üst yan', MDF, [W - T, y0, hL, T, Du, uh], s6, { ex: [140, 0, 0], band: uh + Du }));
    parts.push(part('Üst tabla / raf', MDF, [T, y0, H - T, iw, Du, T], s6, { ex: [0, 0, 140], band: iw }));
    for (let k = 0; k < n; k++) parts.push(part('Üst tabla / raf', MDF, [T, y0, hL + 300 + k * (gap + T), iw, Du, T], s6, { ex: [0, -160, 0], band: iw }));
    parts.push(part('Üst arkalık', ARK, [0, D, hL, W, 3, uh], s6, { ex: [0, 160, 0] }));
    sb.add({ title: 'Birleştir ve sabitle', text: 'Üst gövdeyi tezgaha oturt, alttan vidala ve duvara bağla. İlk rafın altına fincan kancalarını tak.', hw: [[V.a440, 6], [V.devr, 2], [V.dubel, 4], ['Fincan kancası', Math.floor(iw / 90)]] });
    if (gap < 150) w.push('Üst raf aralığı ' + cm(gap) + '; raf sayısını azaltın.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'surgulu-konsol', name: 'Sürgülü Kapaklı Konsol', cat: 'Salon', level: 2, time: '1 gün', src: 'populer',
  desc: 'Önünde kapak açma payı istemeyen alçak büfe. Dar koridor ve salonlarda iki kapak yana kayar.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 1000, max: 1800, step: 10, def: 1400 },
    { id: 'H', label: 'Yükseklik', min: 650, max: 950, step: 10, def: 800 },
    { id: 'D', label: 'Derinlik', min: 350, max: 480, step: 10, def: 400 },
  ],
  build(p) {
    const { W, H, D } = p, B = 80, iw = W - 2 * T, y0 = 60, z0 = B + T, ih = H - T - z0, parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Gövde', text: `Alt tablayı ${cm(B)} yükseğe, üst tablayı en üste bağla.`, hw: [[V.s450, 16]] });
    carcass(parts, { W, H, D, B, s: s1 });
    const cw = (iw - T) / 2;
    const s2 = sb.add({ title: 'Orta dikme ve raflar', text: 'Orta dikme ve raflar önden 6 cm geride durur; öndeki boşlukta kapaklar kayar.', hw: [[V.s450, 6], [V.pim, 8]] });
    parts.push(part('Orta dikme', MDF, [T + cw, y0, z0, T, D - y0, ih], s2, { ex: [0, -220, 0], band: ih }));
    [T, 2 * T + cw].forEach(x => parts.push(part('Raf', MDF, [x, y0, z0 + (ih - T) / 2, cw, D - y0, T], s2, { ex: [0, -220, 0], band: cw })));
    const s3 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitle, arkalığı çivile. Sürgü kapak gönyesiz gövdede takılır.', hw: [[V.civi, nails(2 * (W + H) + H)]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 220, 0] }));
    const dw = (iw + 40) / 2, dh = ih - 10;
    const s4 = sb.add({ title: 'Ray ve sürgü kapaklar', text: `Çift kanallı alt ve üst rayı gövdenin önüne vidala. Kapaklar ortada 4 cm bindirir. Kapak boyu ${cm(dh)}, 1 cm toplam ray payıyla hesaplandı; aldığın takımın kendi payı farklıysa kapağı kesmeden önce düzelt.`, hw: [[`18 mm kapak için çift kanallı sürgü takımı ${cm(iw)}`, 1], ['Gömme kulp', 2], [V.s416, 16]], tip: 'Önce rayı al, sonra kapağı kes. Ray payı markadan markaya değişir.' });
    parts.push(part('Sürgü kapak', MDF, [T, 5, z0 + 5, dw, T, dh], s4, { ex: [0, -260, 0], band: 2 * (dw + dh) }));
    parts.push(part('Sürgü kapak', MDF, [W - T - dw, 32, z0 + 5, dw, T, dh], s4, { ex: [0, -160, 0], band: 2 * (dw + dh) }));
    sb.add({ title: 'Yerleştir', text: 'Terazile; eğik zeminde kapaklar kendiliğinden kayar.', hw: [[V.ayak, 6]] });
    return { parts, steps: sb.steps, warnings: cw > 800 ? ['Raf açıklığı ' + cm(cw) + '; ağır yükte sehim yapar.'] : [] };
  },
},
{
  id: 'dosya-dolabi', name: 'Tekerlekli Dosya Dolabı & Yazıcı Standı', cat: 'Çalışma Odası', level: 3, time: '1 gün', src: 'populer',
  desc: 'Altta askılı dosya çekmeceleri, üstte kağıt rafı, tablasında yazıcı. Masanın yanına tekerlekle çekilir.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, 'Çekiç', 'Ray montaj takozları'],
  extras: ['Ahşap tutkalı (D3)', 'Askılı dosya çıtası (çekmece başına 2)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 450, max: 600, step: 10, def: 480 },
    { id: 'D', label: 'Derinlik', min: 420, max: 600, step: 10, def: 500 },
    { id: 'n', label: 'Dosya çekmecesi', min: 1, max: 2, step: 1, def: 2, unit: 'adet' },
    { id: 'gp', label: 'Kağıt rafı yüksekliği', min: 80, max: 200, step: 10, def: 120 },
  ],
  build(p) {
    const { W, D, n, gp } = p, cz = 75, fh = 320, iw = W - 2 * T, parts = [], sb = stepper();
    const zm = cz + T + n * (fh + 3) + 3, sh = zm + T + gp, h = sh - cz;
    const s1 = sb.add({ title: 'Gövde', text: `Tabanı en alta, ara rafı çekmecelerin üstüne vidala. Bitmiş yükseklik tekerlekle ${cm(sh + T)}.`, hw: [[V.s450, 12]] });
    parts.push(part('Yan', MDF, [0, 0, cz, T, D, h], s1, { ex: [-140, 0, 0], band: h + D }));
    parts.push(part('Yan', MDF, [W - T, 0, cz, T, D, h], s1, { ex: [140, 0, 0], band: h + D }));
    parts.push(part('Taban / ara raf', MDF, [T, 0, cz, iw, D, T], s1, { band: iw }));
    parts.push(part('Taban / ara raf', MDF, [T, 0, zm, iw, D, T], s1, { ex: [0, 0, 100], band: iw }));
    const s2 = sb.add({ title: 'Arkalık ve tabla', text: 'Arkalığı çivile, tablayı içeriden köşebentle bağla.', hw: [[V.civi, nails(2 * (W + h))], [V.lk, 4], [V.s416, 8]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, cz, W, 3, h], s2, { ex: [0, 180, 0] }));
    parts.push(part('Tabla', MDF, [0, 0, sh, W, D + 3, T], s2, { ex: [0, 0, 160], band: 2 * (W + D + 3) }));
    const s3 = sb.add({ title: 'Çekmece kutuları', text: '', hw: [] }), s4 = sb.add({ title: 'Raylar ve klapalar', text: '', hw: [] });
    let i;
    for (let k = 0; k < n; k++) i = addDrawer(parts, { x0: T, iw, zf: cz + T + 3 + k * (fh + 3), fh, D, sBox: s3, sFront: s4 });
    sb.steps[s3 - 1].text = `${n} kutu, her biri ${cm(i.bw)} × ${cm(i.Ls)} × ${cm(i.bh)}; iç genişlik ${cm(i.bw - 2 * T)}. Tabanı alttan çak. Askılı dosya çıtalarını, elindeki dosyanın kanca aralığını ölçerek kutunun üst kenarına bağla.`;
    sb.steps[s3 - 1].hw = [[V.s450, n * 8], [V.civi, n * 16]];
    sb.steps[s4 - 1].text = 'Dolu dosya ağırdır; tam açılır ve yüksek taşımalı ray kullan. Klapayı 3 mm boşlukla ayarla.';
    sb.steps[s4 - 1].hw = [[`Tam açılır çekmece rayı ${cm(i.Ls)} (çift)`, n], [V.s416, n * 16], [V.kulp, n]];
    sb.add({ title: 'Tekerlekler', text: 'Dört tekerleği tabanın köşelerine vidala; frenli olanlar önde.', hw: [['Tabla tipi tekerlek 75 mm (frenli)', 2], ['Tabla tipi tekerlek 75 mm (frensiz)', 2], [V.s416, 16]], tip: 'İki dolu çekmeceyi aynı anda açma; dolap öne devrilebilir.' });
    return { parts, steps: sb.steps, warnings: [] };
  },
},
{
  id: 'akvaryum-dolabi', name: 'Akvaryum Dolabı', cat: 'Salon', level: 3, time: '1 gün', src: 'populer',
  desc: 'Yükü dikmelerle doğrudan zemine indiren, çift kat tablalı kontrplak akvaryum altlığı. Filtre ve yemler kapağın arkasında durur.',
  tools: [...BASE_TOOLS, 'Daire testere + kılavuz', ...D_TOOLS, 'Su terazisi', '60 mm panç ucu (hortum ve kablo)'],
  extras: ['Ahşap tutkalı (D3)', 'Su bazlı poliüretan vernik', 'Akvaryum altı köpük şilte'],
  params: [
    { id: 'L', label: 'Akvaryum boyu', min: 600, max: 1200, step: 10, def: 800 },
    { id: 'D', label: 'Akvaryum eni', min: 300, max: 500, step: 10, def: 400 },
    { id: 'ha', label: 'Akvaryum yüksekliği', min: 300, max: 600, step: 10, def: 450 },
    { id: 'H', label: 'Dolap yüksekliği', min: 650, max: 850, step: 10, def: 750 },
  ],
  build(p) {
    const { L: W, D, ha, H } = p, t = 18, sh = H - 2 * t, B = 60, iw = W - 2 * t, m = Math.max(0, Math.ceil((iw + t) / (400 + t)) - 1), cw = (iw - m * t) / (m + 1), parts = [], sb = stepper(), w = [];
    const kg = Math.round(W * D * ha / 1e6 * 1.2 / 5) * 5;
    const s1 = sb.add({ title: 'Dikmeler ve arka panel', text: `Yanlar${m ? ' ve ' + m + ' ara dikme' : ''} zemine kadar iner, tabla bunların üstüne oturur. Dikme arası ${cm(cw)}. Arka panel 18 mm; sallantıyı bu parça önler.`, hw: [[V.a450, 12 + m * 5]], tip: 'Arka panele hortum ve kablo için dikmelerden en az 5 cm uzakta delik aç.' });
    parts.push(part('Yan / dikme', KON, [0, 0, 0, t, D - t, sh], s1, { ex: [-150, 0, 0] }));
    parts.push(part('Yan / dikme', KON, [W - t, 0, 0, t, D - t, sh], s1, { ex: [150, 0, 0] }));
    for (let k = 1; k <= m; k++) parts.push(part('Yan / dikme', KON, [k * (cw + t), 0, 0, t, D - t, sh], s1, { ex: [0, -200, 0] }));
    parts.push(part('Arka panel', KON, [0, D - t, 0, W, t, sh], s1, { ex: [0, 200, 0] }));
    const s2 = sb.add({ title: 'Göz tabanları ve baza', text: `Her göze tabanı ${cm(B)} yükseğe, altına bazayı bağla.`, hw: [[V.a450, (m + 1) * 8]] });
    for (let k = 0; k <= m; k++) {
      parts.push(part('Göz tabanı', KON, [t + k * (cw + t), 0, B, cw, D - t, t], s2, { ex: [0, -200, 0] }));
      parts.push(part('Baza', KON, [t + k * (cw + t), 20, 0, cw, t, B], s2, { ex: [0, -140, 0] }));
    }
    const s3 = sb.add({ title: 'Çift kat tabla', text: 'İki tablayı yüzeyine tutkal sürüp üst üste vidala, sonra dikmelere bağla. Vida başlarını havşala; tabla tam düz olmalı.', hw: [[V.a440, 12], [V.a450, 6 + m * 3]] });
    [0, 1].forEach(k => parts.push(part('Tabla katı', KON, [0, 0, sh + k * t, W, D, t], s3, { ex: [0, 0, 140 + k * 80] })));
    const s4 = sb.add({ title: 'Kapaklar ve vernik', text: 'Kapakları tak. Tüm yüzeylere ve özellikle kesim kenarlarına 3 kat vernik sür; dökülen su kontrplağı şişirir.', hw: [['Kapak menteşesi 35 mm (yaylı)', (m + 1) * 2], [V.kulp, m + 1], [V.s416, (m + 1) * 8]] });
    const dw = (W - (m + 2) * 3) / (m + 1);
    for (let k = 0; k <= m; k++) parts.push(part('Kapak', KON, [3 + k * (dw + 3), -t, B + 2, dw, t, sh - B - 5], s4, { ex: [0, -220, 0] }));
    sb.add({ title: 'Terazile ve yükle', text: `Dolu akvaryum yaklaşık ${kg} kg gelir (su, cam ve kum için kaba hesap). Dolabı iki yönde terazile, duvara sabitle, köpük şilteyi ser. Suyu yarıya kadar doldurup bir gün bekle, terazi bozulmadıysa tamamla.`, hw: [[V.lk, 2], [V.dubel, 2]] });
    if (kg > 200) w.push(`Dolu ağırlık yaklaşık ${kg} kg. Zeminin bu yükü taşıdığından emin olun, taşıyıcı duvar kenarına koyun.`);
    return { parts, steps: sb.steps, warnings: w };
  },
},
{
  id: 'ecza-dolabi', name: 'Aynalı Ecza Dolabı', cat: 'Banyo & Çamaşır', level: 1, time: '3–4 saat', src: 'populer',
  desc: 'Lavabo üstüne asılan sığ dolap. Kapaklarına yapıştırılan ayna, banyoda ayrı ayna ihtiyacını kaldırır.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Su terazisi', 'Darbeli matkap'],
  extras: ['Ahşap tutkalı (D3)', 'Ayna yapıştırıcısı (aynaya zarar vermeyen tür)', 'Kenar silikonu'],
  params: [
    { id: 'W', label: 'Genişlik', min: 400, max: 900, step: 10, def: 600 },
    { id: 'H', label: 'Yükseklik', min: 500, max: 800, step: 10, def: 650 },
    { id: 'D', label: 'Derinlik', min: 120, max: 200, step: 10, def: 140 },
    { id: 'n', label: 'Raf', min: 1, max: 3, step: 1, def: 2, unit: 'adet' },
  ],
  build(p) {
    const { W, H, D, n } = p, iw = W - 2 * T, nd = W > 500 ? 2 : 1, gap = (H - 2 * T - n * T) / (n + 1), parts = [], sb = stepper();
    const s1 = sb.add({ title: 'Kasa ve askı kuşağı', text: 'Alt ve üst tablayı yanların arasına vidala. Askı kuşağını üst tablanın altına, arkaya bağla; dolabın yükünü bu parça taşır.', hw: [[V.s450, 12]] });
    carcass(parts, { W, H, D, B: 0, s: s1 });
    parts.push(part('Askı kuşağı', MDF, [T, D - T, H - T - 70, iw, T, 70], s1, { ex: [0, 120, 0] }));
    const s2 = sb.add({ title: 'Raflar', text: `Rafları pimlere yerleştir; aralık ${cm(gap)}.`, hw: [[V.pim, n * 4]] });
    for (let k = 0; k < n; k++) parts.push(part('Raf', MDF, [T, 0, T + gap * (k + 1) + T * k, iw, D - T - 2, T], s2, { ex: [0, -160, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık', text: 'Arkalığı çivile; kesim kenarlarına ince silikon sür, banyo nemi içeri girmesin.', hw: [[V.civi, nails(2 * (W + H))]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 160, 0] }));
    const s4 = sb.add({ title: 'Aynalı kapaklar', text: '', hw: [] });
    const d = addDoors(parts, { x0: 0, w: W, z0: 2, h: H - 4, n: nd, step: s4 });
    sb.steps[s4 - 1].text = `${nd} ayna camını ${cm(d.dw - 10)} × ${cm(H - 14)} ölçüsünde, kenarı rodajlı kestir. Kapağa yapıştır ve 24 saat yatık beklet, sonra kapağı as.`;
    sb.steps[s4 - 1].hw = [...d.hw, [`Ayna 4 mm ${cm(d.dw - 10)} × ${cm(H - 14)}`, nd]];
    sb.add({ title: 'Duvara as', text: 'Askı kuşağından en az iki dübelle duvara bağla. İlaçlar için çocuk kilidi tak.', hw: [[V.dubel, 3], ['Çocuk kilidi', 1]] });
    return { parts, steps: sb.steps, warnings: gap < 110 ? ['Raf aralığı ' + cm(gap) + '; şişeler için dar.'] : [] };
  },
},
{
  id: 'mutfak-ust-dolap', name: 'Mutfak Üst Dolabı', cat: 'Mutfak', level: 2, time: '4–5 saat', src: 'ozel',
  desc: 'Duvara asılan standart üst modül. Yana açılan kapak ya da gazlı amortisörlü kalkar kapak seçilir; yan yana birkaç tane yapılınca mutfak dizisi olur.',
  tools: [...BASE_TOOLS, ...SHEET_TOOLS, ...D_TOOLS, 'Su terazisi', 'Darbeli matkap'],
  extras: ['Ahşap tutkalı (D3)'],
  params: [
    { id: 'W', label: 'Genişlik', min: 300, max: 1000, step: 10, def: 800 },
    { id: 'H', label: 'Yükseklik', min: 360, max: 900, step: 10, def: 720 },
    { id: 'D', label: 'Derinlik', min: 280, max: 380, step: 10, def: 320 },
    { id: 'n', label: 'Raf', min: 1, max: 3, step: 1, def: 1, unit: 'adet' },
    { id: 'lift', label: 'Kalkar kapak', type: 'bool', def: false },
  ],
  build(p) {
    const { W, H, D, lift } = p, iw = W - 2 * T, parts = [], sb = stepper(), w = [];
    const gf = k => (H - 2 * T - k * T) / (k + 1); let n = p.n; while (n > 1 && gf(n) < 150) n--;
    if (n < p.n) w.push(`Bu yükseklikte en fazla ${n} raf sığar.`);
    const s1 = sb.add({ title: 'Gövde ve askı kuşağı', text: 'Alt ve üst tablayı yanların arasına vidala. Askı kuşağını üst tablanın altına, arkaya bağla.', hw: [[V.s450, 14]] });
    carcass(parts, { W, H, D, B: 0, s: s1 });
    parts.push(part('Askı kuşağı', MDF, [T, D - T, H - T - 90, iw, T, 90], s1, { ex: [0, 140, 0] }));
    const s2 = sb.add({ title: 'Raflar', text: `${n} rafı pimlere yerleştir; aralık ${cm(gf(n))}.`, hw: [[V.pim, n * 4]] });
    for (let k = 0; k < n; k++) parts.push(part('Raf', MDF, [T, 0, T + gf(n) * (k + 1) + T * k, iw, D - T - 4, T], s2, { ex: [0, -200, 0], band: iw }));
    const s3 = sb.add({ title: 'Arkalık', text: 'Köşegenleri eşitle, arkalığı çivile.', hw: [[V.civi, nails(2 * (W + H))]], yaw: 145 });
    parts.push(part('Arkalık', ARK, [0, D, 0, W, 3, H], s3, { ex: [0, 180, 0] }));
    if (lift) {
      const kg = Math.round((W - 6) * (H - 4) * 18 * 7.3e-7 * 10) / 10;
      const s4 = sb.add({ title: 'Kalkar kapak', text: `Tek kapağı üstten menteşele, iki yana gazlı amortisör tak. Kapak yaklaşık ${String(kg).replace('.', ',')} kg; amortisör gücünü (N) üreticinin tablosundan kapak ağırlığı ve yüksekliğine göre seç.`, hw: [['Kapak menteşesi 35 mm (yaylı)', W > 800 ? 3 : 2], ['Gazlı amortisör', 2], [V.kulp, 1], [V.s416, 16]] });
      parts.push(part('Kalkar kapak', MDF, [3, -T, 2, W - 6, T, H - 4], s4, { ex: [0, -220, 0], band: 2 * (W - 6 + H - 4) }));
      if (H > 500) w.push('Kalkar kapak 50 cm üstü yükseklikte açılınca yukarıda kalır, uzanması zorlaşır.');
    } else {
      const s4 = sb.add({ title: 'Kapaklar', text: 'Kapakları tak, menteşe vidalarıyla aralıkları eşitle.', hw: [] });
      sb.steps[s4 - 1].hw = addDoors(parts, { x0: 0, w: W, z0: 2, h: H - 4, n: W > 500 ? 2 : 1, step: s4 }).hw;
    }
    sb.add({ title: 'Duvara as', text: 'Dolabın altını genelde tezgahtan 50–60 cm yukarıya getir. Askı kuşağından duvarın cinsine uygun ağır yük dübeliyle bağla; alçıpanda mutlaka dikmeye denk getir.', hw: [['Ağır yük dübeli + vidası', W > 600 ? 4 : 2]], tip: 'Duvara geçici bir çıta vidala, dolabı üstüne oturtup öyle deliklerini işaretle.' });
    return { parts, steps: sb.steps, warnings: w };
  },
},
);
