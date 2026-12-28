# Kendin Yap — günlük proje ekleme kılavuzu

Uygulama (Android + Windows) içeriği bu deponun `main` dalından çeker. `www/` klasörü kaynağın kendisidir; `main`'e giden her sürüm kullanıcılara ulaşır.

## Her çalışmada
1. `git pull`, sonra `node araclar/test.js` (başta temiz olmalı: `bad 0`).
2. Bu dosyanın sonundaki **Sıradaki fikirler** ve **Eklenenler** bölümlerini oku. Mevcut adlar: `grep -ho "name: '[^']*', cat" www/projects*.js`.
3. Araştır: her gün farklı kaynak ve konu seç (aşağıdaki kaynak listesi). Aynı işi gören bir proje varsa ekleme.
4. 3–5 yeni proje yaz. Az ama doğru proje, çok ama hatalı projeden iyidir. En az biri dolap olsun, en az biri "Kolay" olsun.
5. Yeni projeleri en son `www/projectsN.js` dosyasına ekle; dosya 60 KB'ı geçtiyse yeni `projectsN+1.js` aç ve `www/index.html` içine `app.js`'ten önce script satırı koy.
6. `node araclar/test.js` → `bad 0` olmalı. `tooBig` satırı yeni projede çıkmamalı (ölçü sınırını daralt ya da uyarı ekle). Bilinen eski iki satır: kup-raf, odunluk.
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
2026-12-29'da kullanıcının "hepsini ekle" isteğiyle liste büyük ölçüde bitti; artık asıl iş yeni fikir bulmak. Aynı işi gören proje ekleme, önce `www/projects*.js` içindeki adlara bak.
- **Kalanlar:** ikiz köpek kulübesi, banka dönüşen piknik masası, konik saksı, çocuk Adirondack koltuğu, dolaplı saksı tezgahı, kaydırmalı küp kitaplık, çapraz ayaklı yuvarlak masa, kasalı salon kanepesi, epoksi nehir masa
- **Çizici elvermediği için bekleyen:** üç ayaklı yuvarlak tabure (iki eksende eğik ayak), eğri kesimli balkabağı saksı ve hayvan figürleri
- **Eklemeden önce kullanıcıya sorulacaklar (yük, düşme ya da yangın riski):** çalışma masalı yüksek yatak, basamaklı ranza, zincirli salıncak, salıncaklı oyun kulesi, iki katlı oyun evi, sauna, sera, büyük bahçe kulübesi, dış mutfak çatısı, şebeke elektrikli lamba

## Eklenenler
- 2026-12-28: kiler-dolabi, devirmeli-sepet, kahve-kosesi, surgulu-konsol, dosya-dolabi, akvaryum-dolabi, ecza-dolabi, mutfak-ust-dolap
- 2026-12-28 (2. çalışma): yatak-alti-kutu, cop-dolabi, vestiyer, gonye-testere-tezgahi, cocuk-mutfagi
- 2026-12-29: ayakli-bahce-yatagi, saksi-tezgahi, bahce-koltugu, ayakli-paravan, teras-platformu, kum-havuzu, futbol-kalesi, torba-atma, kus-yemligi, garaj-rafi, kose-tezgah, freze-tezgahi, makine-ustu-tezgah, katli-sebzelik, battaniye-merdiveni, acik-gardirop, mama-standi, resim-rafi, kasa-rafi
- 2026-12-29 (2): kapak-ici-kiler, ev-kitaplik, x-konsol, ayakkabi-kulesi, cizme-rafi, masa-ustu-unite, kablo-kutusu, asimetrik-kitaplik, cekmeceli-karyola, makyaj-masasi, kademeli-havluluk, agac-raf, kuvet-tepsisi, ic-odunluk. Ayrıca bütün projelerde teknik resim (üç görünüş) ve kesim listesinde parça çizimi var; yeni projeye ek bir şey yazmak gerekmez.
- 2026-12-29 (3): kalkar-sehpa, cubuk-yanli-sehpa, egik-ayakli-sehpa, kup-sehpa, egik-basamak, kutuphane-merdiveni, cekmeceli-basucu, saksi-sehpasi, kose-bitki-standi, oyun-masasi, ipli-raf, dergilik, kolcak-tepsisi, ekmek-dolabi, kitap-standi, kagit-havluluk, sise-tasiyici, bardaklikli-raf, kesme-tahtasi, rulo-havlu-rafi, delikli-saksi-rafi, ince-kiler, bot-izgarasi, kablo-duzenleyici, taki-panosu, resim-cercevesi, duvar-saati, tabela, tup-ciceklik, panjur, makine-altligi, tekerlekli-kitaplik, miknatisli-bicaklik, bardak-altligi, taki-standi, kapakli-kutu, mumluk-seti, kolon-ayakli-masa, cerceve-bank, hasir-dolap, vitrin, bar-dolabi, kapi-arkasi-raf, geyik-sandik
- 2026-12-29 (4): blok-bank, saksili-bank, pencere-saksisi, kafesli-saksi, karsilama-saksisi, merdiven-saksi, bahce-kemeri, pergola, bahce-kapisi, kumes, yarasa-evi, mangal-masasi, bahce-yemek-masasi, gecmeli-sandalye, latali-koltuk, minder-sandigi, sulamali-saksi, bahce-bari, bahce-oyun-evi, freze-ucu-dolabi, testere-yuvali-tezgah, mengeneli-tezgah, ayarli-sehpa, iskence-arabasi, testere-kizagi, cocuk-sovalesi, oyun-cadiri, cocuk-askiligi, kor-kose-dolap, doner-baharatlik
