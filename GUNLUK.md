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
- Hazır yardımcılar: `stepper`, `tableFrame`, `addDrawer`, `addDoors`, `carcass`, `strutX`, `strutY`, `slab`, `nails`. Yeni dosyada baştan tanımlama. Örnek için `projects6.js`.
- Malzemeler `engine.js` içindeki `MATS`. Hırdavat adları `projects.js` içindeki `V`.
- Alanlar: `id` (tekil), `name`, `cat` (mevcut kategorilerden), `level` 1/2/3, `time`, `src` ('populer' = yaygın fikir, 'ozel' = kendi tasarımımız), `desc`, `tools`, `extras`, `params`, `build`.
- Atölye usulü: çekmece tabanı alttan çakılır; ray yandan takılır; üst kayıtlar ara dikmenin üstünden/içinden boydan boya geçer; dolap tek başına dururken görünen her kenar bantlı (`band`) olur; kalkar kapakta gazlı amortisör ilk seçenektir.
- Güvenlik: devrilebilecek dolapta duvara bağlama adımı, çocuk mobilyasında yuvarlatma ve sıkışma uyarısı şart. Yük taşıyan ya da düşünce yaralayan işlerde (duvar yatağı, salıncak, asma yatak gibi) hesabı ve üretici donanımı net değilse ekleme.
- `app.js`, `engine.js`, `style.css`, `apk/` ve `version.json` içindeki `minNative`/`apk` alanlarına dokunma.

## Kaynaklar (sırayla dolaş)
Ana White, Woodshop Diaries, Shanty-2-Chic, Kreg planları, Houseful of Handmade, Anika's DIY Life, Family Handyman, Instructables, Bob Vila, This Old House, Popular Mechanics, Rogue Engineer, HGTV, Hometalk; IKEA, Koçtaş, Bauhaus, n11, Akakçe, Trendyol dolap modelleri (fikir için); WoodSense kategorileri (backyard, home, workshop); YouTube kanallarının kendi blog yazıları.
YouTube, Pinterest ve Play Store sayfaları doğrudan açılmayabilir; o zaman arama sonuçlarını ve proje sahibinin kendi sitesini kullan, engeli dolanmaya çalışma.

## Sıradaki fikirler
- Çocuk bahçe oyun evi
- Kapı arkası sığ raf
- Köşe mutfak alt dolabı, çöp kovalı çekmeceli alt dolap
- Vestiyer (kapaklı + askılı portmanto dolabı)
- Döner tepsili (lazy susan) garaj dolabı
- Mobil gönye testere tezgahı (açılır kanatlı)
- Çocuk oyun mutfağı
- Çekmeceli yatak altı depolama kutusu
- Vitrin (cam kapaklı dolap), bar dolabı
- Kendinden sulamalı saksı
- Mevsimlik: yılbaşı süs kutusu, ahşap ağaç standı

## Eklenenler
- 2026-12-28: kiler-dolabi, devirmeli-sepet, kahve-kosesi, surgulu-konsol, dosya-dolabi, akvaryum-dolabi, ecza-dolabi, mutfak-ust-dolap
