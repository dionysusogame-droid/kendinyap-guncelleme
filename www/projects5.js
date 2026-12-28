/* Kendin Yap — 5. katalog (iç hesap mm) */
'use strict';

PROJECTS.push(
{
  id: 'doner-havluluk', ayri: 'Duvar takozu', name: 'Döner Kollu Havluluk', cat: 'Banyo & Çamaşır', level: 1, time: '2–3 saat', src: 'populer',
  desc: 'Dikey çelik çubuk etrafında dönen yuvarlak ahşap kollar. Kullanılmazken kollar duvara yaslanır, havlu asarken yelpaze gibi açılır; dar banyolarda çok havluyu az yerde kurutur.',
  tools: [...BASE_TOOLS, 'Gönye testere', '13 mm ahşap matkap ucu', 'Dik matkap standı (önerilir)', 'Darbeli matkap + 8 mm beton ucu', 'Su terazisi', 'Zımpara (120–180)'],
  extras: ['Su itici ahşap yağı / vernik (banyo için)', 'Mum ya da sabun (dönüşü yumuşatmak için)'],
  params: [
    { id: 'n', label: 'Kol sayısı', min: 3, max: 14, step: 1, def: 8, unit: 'adet' },
    { id: 'L', label: 'Kol boyu', min: 250, max: 650, step: 10, def: 450 },
    { id: 's', label: 'Kollar arası (eksenden eksene)', min: 45, max: 120, step: 5, def: 70 },
    { id: 'open', label: 'Kolları açık göster', type: 'bool', def: true },
  ],
  build(p) {
    const { n, L, s, open } = p, d = 35, k = 45, xr = 40, yr = 60, bl = 105, sp = s - d, parts = [], sb = stepper(), w = [];
    const zArm0 = k + 2, Htot = k + 2 + n * d + (n - 1) * sp + 2 + k, rod = Htot + 40;
    const s1 = sb.add({ title: 'Kolları ve ara takozları kes, del', text: `${n} kolu ${cm(L)}, ${n - 1} ara takozu ${cm(sp)} boyunda kes. Her kolda uçtan 2 cm içeriye, ara takozların tam ortasına dikey 13 mm delik aç. Kolların dış uçlarını zımparayla yuvarlat.`, hw: [], tip: 'Delikler tam dik olmazsa kollar dönerken yalpalar: dik matkap standı ya da delik kılavuzu kullan, deliği iki taraftan yarıya kadar aç.' });
    const s2 = sb.add({ title: 'Yağla / verniğe', text: 'Banyo nemli olduğu için tüm parçalara (delik içleri dahil) su itici yağ ya da vernik sür, kurumaya bırak.', hw: [] });
    const s3 = sb.add({ title: 'Alt takozu duvara bağla', text: `Alt takozu yerden istediğin yüksekliğe, takozun ucundan 2 cm içeride dikey 13 mm delik açılmış olarak 2 dübelle duvara vidala. Çubuğu alttan somun + pulla takoza sabitle.`, hw: [[V.dubel, 2], ['M12 somun', 2], ['M12 pul', 4]] });
    parts.push(part('Duvar takozu', L45, [xr - k / 2, yr - k / 2, 0, k, bl, k], s3, { note: 'Uçtan 2 cm içeride dikey Ø13 delik' }));
    const s4 = sb.add({ title: 'Kolları ve takozları diz', text: `Çubuğa sırayla kol, ara takoz, kol… diz (${n} kol). Kollar arasına birer pul koyarsan dönüş daha rahat olur.`, hw: [['M12 pul', n]] });
    const ang = i => open ? -(i * 80 / Math.max(1, n - 1)) - 5 : 0;
    for (let i = 0; i < n; i++) {
      const z = zArm0 + i * s;
      parts.push(part('Kol', 'kavela35', [xr - 20, yr - d / 2, z, L, d, d], s4, { rot: { ax: 'z', deg: ang(i), c: [xr, yr, z + d / 2] }, cutAngle: 0, note: 'Uçtan 2 cm içeride Ø13 delik' }));
      if (i < n - 1 && sp > 0) parts.push(part('Ara takoz', 'kavela35', [xr - d / 2, yr - d / 2, z + d, d, d, sp], s4, { note: 'Ortadan boydan boya Ø13 delik' }));
    }
    const s5 = sb.add({ title: 'Üst takoz ve sıkma', text: `Üst takozu çubuğa geçir, su terazisiyle çubuğun dik olduğunu kontrol ederek duvara vidala. Üstten somunu kolların dönebileceği kadar (sıkıp çeyrek tur gevşeterek) sık.`, hw: [[V.dubel, 2], [`M12 trifon (saplama) ${cm(rod)}`, 1]], tip: 'Kollar ağır dönüyorsa delik içlerine mum sür.' });
    parts.push(part('Duvar takozu', L45, [xr - k / 2, yr - k / 2, Htot - k, k, bl, k], s5, { note: 'Uçtan 2 cm içeride dikey Ø13 delik', ex: [0, 0, 120] }));
    if (L > 550) w.push('55 cm üstü kollar ıslak havlu yükünde çubuğu öne çeker; takozları dikme/sağlam duvara bağlayın.');
    if (sp < 15) w.push('Kollar arası çok dar; havlular üst üste biner.');
    return { parts, steps: sb.steps, warnings: w };
  },
},
);
