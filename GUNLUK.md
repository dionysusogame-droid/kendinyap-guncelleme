# Kendin Yap — günlük proje ekleme kılavuzu

Uygulama (Android + Windows) içeriği bu deponun `main` dalından çeker. `www/` klasörü kaynağın kendisidir; `main`'e giden her sürüm kullanıcılara ulaşır.

## Her çalışmada
1. `git pull`, sonra `node araclar/test.js` (başta temiz olmalı: `bad 0`).
2. Bu dosyanın sonundaki **Sıradaki fikirler** ve **Eklenenler** bölümlerini oku. Mevcut adlar: `grep -ho "name: '[^']*', cat" www/projects*.js`.
3. Araştır: her gün farklı kaynak ve konu seç (aşağıdaki kaynak listesi). Aynı işi gören bir proje varsa ekleme.
4. 3–5 yeni proje yaz. Az ama doğru proje, çok ama hatalı projeden iyidir. En az biri dolap olsun, en az biri "Kolay" olsun.
5. Yeni projeleri en son `www/projectsN.js` dosyasına ekle; dosya 60 KB'ı geçtiyse yeni `projectsN+1.js` aç ve `www/index.html` içine `app.js`'ten önce script satırı koy.
6. `node araclar/test.js` → `bad 0` olmalı. `tooBig` satırı yeni projede çıkmamalı (ölçü sınırını daralt ya da uyarı ekle). Bilinen eski iki satır: kup-raf, odunluk.
   **Zorunlu:** `node araclar/denetim.js www id1 id2 …`, en sonda da kimlik vermeden hepsi → `sorunlu proje: 0`. Havada kalan, ayrı duran, iç içe geçen parçaları ve bir yere değmeyen / taşan eğik uçları bulur; `yayinla.sh` hata varken yayınlamaz. Kurallar:
   - Eğik eleman için `strutX/strutY` (kit: `K.SX/K.SY`) kullan; uçlar dayandığı yüzeye göre kendiliğinden kesilir, açı kesim listesine yazılır. Uçları yüzeye yakın ver. Yatay/düşey düzlemde kesmek için `hz: [z…]` / `vt: [x…]`; duvara yaslanan boş uç için `bos: 'u'` ya da `'a'`.
   - Tepesi eğimli duvar/dikme: `slopeTop`; yamuk/üçgen parça: `polyPart`; tek eğimli çatı: `roofPanel`; X çapraz: `xBrace`; köşeden köşeye çapraz: `diagEnds`.
   - Bilerek ayrı duran parça (menteşe payı, duvara bağlı parça) için projeye `ayri: 'Parça adı'` yaz. Gerçek hatayı bununla gizleme.
7. `python3 araclar/gorsel.py www /tmp/g.png id1 id2 …` çalıştır (gerekirse `pip install playwright pillow --break-system-packages`), PNG'yi aç ve bak: parça havada mı, ters mi, montaj sırası mantıklı mı? Kesim listesindeki ölçüleri en az bir proje için elle doğrula.
8. Bu dosyadaki iki listeyi güncelle, sonra `araclar/yayinla.sh "kısa not"`. Test geçmiyorsa yayınlama.

## Kurallar
- Fikir başka yerden gelebilir; tasarım, ölçü ve metin bizim olmalı. Planı, görseli, metni veya ölçü tablosunu kopyalama. Marka ve ürün adını proje adı yapma.
- Bütün metinler Türkçe; ekranda cm, kodda mm. Metindeki ölçüler `cm(x)` ya da `fmt(x)` ile yazılır. Levha adı MDF-Lam.
- Koordinat: x sol→sağ, y ön→arka, z yukarı. `part(ad, malzeme, [x,y,z,dx,dy,dz], adım, {ex, band, note, rot, cutAngle})`. Bindirme kapak y = -18'de durur.
- Hazır yardımcılar: `stepper`, `tableFrame`, `addDrawer`, `addDoors`, `carcass`, `strutX`, `strutY`, `slab`, `nails`, `spread` (tahta dizme), `kit` (kısa yazım: S adım, P parça, SX/SY eğik parça; örnek `projects9.js`), `plankBox`, `frameDoors`. Kayın panel malzemesi `KAY`. Yeni dosyada baştan tanımlama. Örnek için `projects6.js`.
- Malzemeler `engine.js` içindeki `MATS`. Hırdavat adları `projects.js` içindeki `V`.
- Alanlar: `id` (tekil), `name`, `cat` (mevcut kategorilerden), `level` 1/2/3, `time`, `src` ('populer' = yaygın fikir, 'ozel' = kendi tasarımımız), `desc`, `tools`, `extras`, `params`, `build`.
- Atölye usulü: çekmece tabanı alttan çakılır; ray yandan takılır; üst kayıtlar ara dikmenin üstünden/içinden boydan boya geçer; dolap tek başına dururken görünen her kenar bantlı (`band`) olur; kalkar kapakta gazlı amortisör ilk seçenektir.
- Güvenlik: devrilebilecek dolapta duvara bağlama adımı, çocuk mobilyasında yuvarlatma ve sıkışma uyarısı şart. Yük taşıyan ya da düşünce yaralayan işlerde (duvar yatağı, salıncak, asma yatak gibi) hesabı ve üretici donanımı net değilse ekleme.
- `app.js`, `engine.js`, `style.css`, `apk/` ve `version.json` içindeki `minNative`/`apk` alanlarına dokunma.

## Kaynaklar (sırayla dolaş)
Ana White, Woodshop Diaries, Shanty-2-Chic, Kreg planları, Houseful of Handmade, Anika's DIY Life, Family Handyman, Instructables, Bob Vila, This Old House, Popular Mechanics, Rogue Engineer, HGTV, Hometalk; IKEA, Koçtaş, Bauhaus, n11, Akakçe, Trendyol dolap modelleri (fikir için); WoodSense kategorileri (backyard, home, workshop); YouTube kanallarının kendi blog yazıları.
YouTube, Pinterest ve Play Store sayfaları doğrudan açılmayabilir; o zaman arama sonuçlarını ve proje sahibinin kendi sitesini kullan, engeli dolanmaya çalışma.

## Sıradaki fikirler
2026-12-29'da WoodSense listeleri iki kez tarandı ve karşılaştırıldı; oradan konu kalmadı sayılır. Artık asıl iş başka kaynaklardan yeni fikir bulmak. Aynı işi gören proje ekleme, önce `www/projects*.js` içindeki adlara bak.
- **Kalanlar:** banka dönüşen piknik masası, merdivene dönüşen sandalye, kapalı gezinti alanlı büyük kümes, çapraz ayaklı yuvarlak masa
- **2026-12-29 araştırmasından kalanlar:** duvara gömme ütü masası dolabı (katlanan destek ve menteşe hesabı net olmalı), geçmeli satranç tahtası (iki renk ahşap ister, çizici tek renk gösterir), dev denge kulesi, üst üste binen oyuncak kasası, yüzer başlıklı raf
- **2026-12-30 araştırmasından kalanlar:** kedi tırmanma kulesi (devrilme hesabı net olmalı), tezgah üstü küçük ev aleti dolabı, sigorta kutusu gizleyen dolap
- **2026-12-31 araştırmasından kalanlar:** mikrodalga köşesi dolabı (tezgah üstü mikrodalga kapalı göze konmaz; GE yanlarda ve üstte 7,5 cm, arkada 2,5 cm boşluk ister, kahve-kosesi ile de örtüşmesin), gardırop içi düzenleyici, telefon ve tablet şarj istasyonu, fırın kabı taşıyıcı, döner fotoğraf standı
- **2027-01-01 araştırmasından kalanlar:** açılınca çalışma masası olan kapalı hobi/dikiş dolabı (tekerlekli iç arabalı), akordeon askı, pasta/börek taşıma kutusu, peçete ve çatal-kaşık kutusu, yatak altı hediye kağıdı arabası (yatak-alti-kutu ile örtüşmesin)
- **Çizici elvermediği için bekleyen (eğri kesim ya da iki eksende eğik ayak):** sallanan bahçe koltuğu, üç ayaklı tabure ve lambader, balkabağı saksı, tavşan ve ördek figürü, oyuncak tren rayı, çam ağacı masa lambası
- **Eklemeden önce kullanıcıya sorulacaklar (yük, düşme ya da yangın riski):** çalışma masalı yüksek yatak, basamaklı ranza, zincirli salıncak, salıncaklı oyun kulesi, iki katlı oyun evi, ağaç platformu, sauna, sera, büyük bahçe kulübesi, dış mutfak çatısı, çatılı bahçe barı

- **Facebook sayfası (DIY Woodworking Projects):** 28 Aralık'tan geriye 17 Eylül 2026'ya kadar gezildi; kaldığı yer fbid=122118861369372840 (giriş ister, kullanıcının Chrome'u gerekir). Oradan bekleyenler: freze/zımpara makine gövdeleri (motorlu, riskli), çatılı piknik masası, kamelya, garaj, sundurma, depo kulübesi (taşıyıcı hesap ister), kedi/at arabası gibi eğri kesimler, sallanan sandalye, uzun kümes, güvercinlik

## Eklenenler
- 2026-12-28: kiler-dolabi, devirmeli-sepet, kahve-kosesi, surgulu-konsol, dosya-dolabi, akvaryum-dolabi, ecza-dolabi, mutfak-ust-dolap
- 2026-12-28 (2. çalışma): yatak-alti-kutu, cop-dolabi, vestiyer, gonye-testere-tezgahi, cocuk-mutfagi
- 2026-12-29: ayakli-bahce-yatagi, saksi-tezgahi, bahce-koltugu, ayakli-paravan, teras-platformu, kum-havuzu, futbol-kalesi, torba-atma, kus-yemligi, garaj-rafi, kose-tezgah, freze-tezgahi, makine-ustu-tezgah, katli-sebzelik, battaniye-merdiveni, acik-gardirop, mama-standi, resim-rafi, kasa-rafi
- 2026-12-29 (2): kapak-ici-kiler, ev-kitaplik, x-konsol, ayakkabi-kulesi, cizme-rafi, masa-ustu-unite, kablo-kutusu, asimetrik-kitaplik, cekmeceli-karyola, makyaj-masasi, kademeli-havluluk, agac-raf, kuvet-tepsisi, ic-odunluk. Ayrıca bütün projelerde teknik resim (üç görünüş) ve kesim listesinde parça çizimi var; yeni projeye ek bir şey yazmak gerekmez.
- 2026-12-29 (3): kalkar-sehpa, cubuk-yanli-sehpa, egik-ayakli-sehpa, kup-sehpa, egik-basamak, kutuphane-merdiveni, cekmeceli-basucu, saksi-sehpasi, kose-bitki-standi, oyun-masasi, ipli-raf, dergilik, kolcak-tepsisi, ekmek-dolabi, kitap-standi, kagit-havluluk, sise-tasiyici, bardaklikli-raf, kesme-tahtasi, rulo-havlu-rafi, delikli-saksi-rafi, ince-kiler, bot-izgarasi, kablo-duzenleyici, taki-panosu, resim-cercevesi, duvar-saati, tabela, tup-ciceklik, panjur, makine-altligi, tekerlekli-kitaplik, miknatisli-bicaklik, bardak-altligi, taki-standi, kapakli-kutu, mumluk-seti, kolon-ayakli-masa, cerceve-bank, hasir-dolap, vitrin, bar-dolabi, kapi-arkasi-raf, geyik-sandik
- 2026-12-29 (4): blok-bank, saksili-bank, pencere-saksisi, kafesli-saksi, karsilama-saksisi, merdiven-saksi, bahce-kemeri, pergola, bahce-kapisi, kumes, yarasa-evi, mangal-masasi, bahce-yemek-masasi, gecmeli-sandalye, latali-koltuk, minder-sandigi, sulamali-saksi, bahce-bari, bahce-oyun-evi, freze-ucu-dolabi, testere-yuvali-tezgah, mengeneli-tezgah, ayarli-sehpa, iskence-arabasi, testere-kizagi, cocuk-sovalesi, oyun-cadiri, cocuk-askiligi, kor-kose-dolap, doner-baharatlik
- 2026-12-29 (5): citali-cit, konik-saksi, dolapli-saksi-tezgahi, buyuk-kulube, tek-yanli-piknik, askili-saksi-banki, palet-sehpa, gecmeli-sehpa, ucgen-oyun-evi, acik-barinak, cocuk-bahce-koltugu, montaj-tezgahi, cekmeceli-gonye-tezgahi, iskence-tezgahi, a-kereste-arabasi, alet-arabasi, bicak-blogu, sunum-tahtasi, capraz-saraplik, dikey-saraplik, havlu-barli-raf, banyo-kulesi, bolmeli-duvar-rafi, uclu-bitki-rafi, capraz-kitaplik, citali-konsol, alcak-dolap, konsollu-cift-raf, cerceveli-saksi, direkli-bitki-rafi, baklava-pano, vazo-panosu, ani-panosu, nehir-masa, salon-kanepesi, baslikli-karyola, yatak-ucu-rafi, kitaplikli-cocuk-karyolasi, oyuncak-alet-kutusu, cekmeceli-bebek-evi, ciftlik-masasi
- 2026-12-29 (6, Facebook "DIY Woodworking Projects" sayfasındaki fotoğraflardan fikir; ölçü ve çizim bizim): kademeli-alet-standi, testere-askisi, anahtar-askisi, uc-standi, sprey-rafi, zimpara-rafi, kanatli-alet-dolabi, kereste-kulesi, hirdavat-dolabi, iskence-kulesi, kompresor-arabasi, duvar-tezgahi, dolapli-tezgah, vidalik, siklon-arabasi, takim-sandigi, dikey-kesim, katlanir-tezgah, doner-tablali-tezgah, kolcakli-bank, orta-masali-bank, antre-banki, katlanir-sandalye, divan, okul-sirasi, cocuk-masa-takimi, ic-ice-kare-raf, kitaplikli-masa, kursu, dikis-masasi, devirmeli-ayakkabilik, cekmeceli-bufe, siselikli-ada, kadehli-raf, laptop-standi, x-cicek-standi, kus-direkli-saksi, katli-yemlik, duvar-yemligi, besik-catili-kulube, tabureli-bahce-masasi
- 2026-12-29 (7, günlük çalışma; This Old House, HGTV, Family Handyman, Woodshop Diaries, Saws on Skates tarandı): kedi-kumu-dolabi, hayvan-rampasi, kopek-evi-konsol, c-sehpa. Yeni dosya: `projects13.js`.
- 2026-12-30 (günlük çalışma; Saws on Skates, This Old House, Ideal Home, Bosch DIY, Popular Science, Anika's DIY Life, Keep Them Spinning tarandı): supurge-dolabi, plak-dolabi, petek-ortusu, anahtar-dolabi. `projects13.js` içinde.
- 2026-12-31 (günlük çalışma; Houseful of Handmade, Pine and Poplar, House Digest, Popular Science, Ana White, Woodsmith tarandı): damacana-dolabi, dambil-rafi, oyun-kolu-standi, hasat-sepeti. `projects13.js` içinde.
- 2027-01-01 (günlük çalışma; Woodshop Diaries, Kreg, Bob Vila, Popular Science, Her Tool Belt, I Like To Make Stuff tarandı): hediye-paketi-dolabi, katlanir-kurutmalik, gitar-standi, masa-duzenleyici. `projects13.js` içinde.
