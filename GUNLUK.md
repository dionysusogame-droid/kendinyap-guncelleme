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
- Hazır yardımcılar: `stepper`, `tableFrame`, `addDrawer`, `addDoors`, `carcass`, `strutX`, `strutY`, `slab`, `nails`, `spread` (tahta dizme). Yeni dosyada baştan tanımlama. Örnek için `projects6.js`.
- Malzemeler `engine.js` içindeki `MATS`. Hırdavat adları `projects.js` içindeki `V`.
- Alanlar: `id` (tekil), `name`, `cat` (mevcut kategorilerden), `level` 1/2/3, `time`, `src` ('populer' = yaygın fikir, 'ozel' = kendi tasarımımız), `desc`, `tools`, `extras`, `params`, `build`.
- Atölye usulü: çekmece tabanı alttan çakılır; ray yandan takılır; üst kayıtlar ara dikmenin üstünden/içinden boydan boya geçer; dolap tek başına dururken görünen her kenar bantlı (`band`) olur; kalkar kapakta gazlı amortisör ilk seçenektir.
- Güvenlik: devrilebilecek dolapta duvara bağlama adımı, çocuk mobilyasında yuvarlatma ve sıkışma uyarısı şart. Yük taşıyan ya da düşünce yaralayan işlerde (duvar yatağı, salıncak, asma yatak gibi) hesabı ve üretici donanımı net değilse ekleme.
- `app.js`, `engine.js`, `style.css`, `apk/` ve `version.json` içindeki `minNative`/`apk` alanlarına dokunma.

## Kaynaklar (sırayla dolaş)
Ana White, Woodshop Diaries, Shanty-2-Chic, Kreg planları, Houseful of Handmade, Anika's DIY Life, Family Handyman, Instructables, Bob Vila, This Old House, Popular Mechanics, Rogue Engineer, HGTV, Hometalk; IKEA, Koçtaş, Bauhaus, n11, Akakçe, Trendyol dolap modelleri (fikir için); WoodSense kategorileri (backyard, home, workshop); YouTube kanallarının kendi blog yazıları.
YouTube, Pinterest ve Play Store sayfaları doğrudan açılmayabilir; o zaman arama sonuçlarını ve proje sahibinin kendi sitesini kullan, engeli dolanmaya çalışma.

## Sıradaki fikirler
Kullanıcı 2026-12-29'da başka bir uygulamanın ekran görüntülerini gönderdi; aşağıdaki başlıklar oradaki konulardan bizde olmayanlardır. Yalnızca konu adı alınır, tasarım bizimdir.
- **Dolap / depolama:** bahçe için çift kapaklı yüksek dolap, freze ucu dolabı, alt dolaplı saksı tezgahı, köşe mutfak alt dolabı, döner tepsili garaj dolabı, vitrin ve bar dolabı, kapı arkası sığ raf, kapaklı minder sandığı (dış mekan)
- **Atölye:** çok amaçlı mobil tezgah (gönye + daire testere yuvalı), mengeneli marangoz tezgahı, yüksekliği ayarlı sehpa, işkence ve malzeme arabası, A tipi kereste arabası, daire testere kızağı
- **Çocuk:** bahçe oyun evi (tek katlı), çocuk Adirondack koltuğu ve sehpası, oyuncak alet kutusu
- **Bahçe:** bank arkalıklı kollu, iki saksı arası bank, blok ayaklı bank, konik saksı, pencere önü saksısı, kafesli tekerlekli saksı, kapı önü karşılama saksısı, merdiven tipi saksı, saksı askılı stand, bahçe kemeri, pergola (taşıyıcı uyarısıyla), çit ve bahçe kapısı, kümes, ikiz köpek kulübesi, yarasa evi, mangal ve servis masası, buzluklu bahçe masası, geçmeli iki parçalı sandalye, latalı alçak koltuk, dönüşen piknik bankı
- **Ev:** kalkar tablalı orta sehpa, çubuk yanlı orta sehpa, firkete ayaklı sehpa, küp sehpa, üç ayaklı tabure, eğik ayaklı basamak, üç basamaklı kütüphane merdiveni, çekmeceli başucu sehpası, çekmeceli küçük masa, saksı sehpası, köşe bitki standı, oyun masası, ipli asma raf, duvar dergiliği, koltuk kolu tepsisi
- **Mutfak / banyo:** ekmek kutusu, kitap standı, kağıt havluluk, şişe taşıyıcı, döner baharatlık, çapraz şarap rafı, duvar şarap rafı, kesme tahtası, rulo havlu rafı, saksı delikli baharat rafı, makine arası ince kiler
- **Küçük işler:** kablo düzenleyici, takı panosu, resim çerçevesi, duvar saati, tabela, deney tüplü çiçeklik, ağaç şeklinde masa lambası (düşük voltaj), panjur
- **Katalog taramasından eklenenler (2026-12-29):** çekmeceli çamaşır makinesi altlığı (titreşim ve yük uyarısıyla), çocuk resim şövalesi, çocuk oyun çadırı, dönen kollu çocuk askılığı, tekerlekli kitaplık, kaydırmalı küp kitaplık, üç gözlü bitki rafı, bıçaklık, bardaklıklı duvar şaraplığı, bardak altlığı seti, takı standı, kutu/sandık, şamdan, çapraz ayaklı yuvarlak masa, kolon ayaklı yuvarlak masa, epoksi nehir masa, salon kanepesi, ayaklı bitki askısı, tepsi masa, yatak ucu bankı, rattan görünümlü kapaklı dolap, balkabağı saksı ve geyik sandık (mevsimlik), kapalı bahçe barı
- **Eklemeden önce kullanıcıya sorulacaklar (yük, düşme ya da yangın riski):** çalışma masalı yüksek yatak, basamaklı ranza, zincirli salıncak, salıncaklı oyun kulesi, iki katlı oyun evi, sauna, sera, büyük bahçe kulübesi, dış mutfak çatısı

## Eklenenler
- 2026-12-28: kiler-dolabi, devirmeli-sepet, kahve-kosesi, surgulu-konsol, dosya-dolabi, akvaryum-dolabi, ecza-dolabi, mutfak-ust-dolap
- 2026-12-28 (2. çalışma): yatak-alti-kutu, cop-dolabi, vestiyer, gonye-testere-tezgahi, cocuk-mutfagi
- 2026-12-29: ayakli-bahce-yatagi, saksi-tezgahi, bahce-koltugu, ayakli-paravan, teras-platformu, kum-havuzu, futbol-kalesi, torba-atma, kus-yemligi, garaj-rafi, kose-tezgah, freze-tezgahi, makine-ustu-tezgah, katli-sebzelik, battaniye-merdiveni, acik-gardirop, mama-standi, resim-rafi, kasa-rafi
- 2026-12-29 (2): kapak-ici-kiler, ev-kitaplik, x-konsol, ayakkabi-kulesi, cizme-rafi, masa-ustu-unite, kablo-kutusu, asimetrik-kitaplik, cekmeceli-karyola, makyaj-masasi, kademeli-havluluk, agac-raf, kuvet-tepsisi, ic-odunluk. Ayrıca bütün projelerde teknik resim (üç görünüş) ve kesim listesinde parça çizimi var; yeni projeye ek bir şey yazmak gerekmez.
