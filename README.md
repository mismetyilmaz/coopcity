# Çiykent • Söğüt Vadisi

Sürüm 6.7.2. Tek kişilik oyun bu tarayıcıda otomatik kaydedilir. Çevrimiçi şehirler Firebase projesinde otomatik kaydedilir.

## Geliştirme dalı için güncel kontroller

Tek kişilik oyunda **Yollar** ile iki şeritli yol hemen seçilir. **Serbest** modunda başlangıçtan bitişe sürükle. Uçları mevcut yollara yaklaştırdığında bağlantı kurulur. **Viraj** modunda çizerken fare tekerleğiyle eğriliği ve yönü değiştir. Telefonda parmağını kaldırınca çıkan kaydırıcıyı kullan ve onayla. **Kavşak** sekmesi dönel kavşak yerleştirir. Esc ile araçtan çıkabilirsin.

Yolun görsel hattı ve araç hareketi kesirli dünya koordinatlarını izler. Binaların cepheleri yakındaki yol parçasına göre döner. Arazi sahipliği, arsa, bağlantı ve maliyet hesabı hücre anahtarları kullanır. Köprü, tünel, genişletme ve çevrimiçi oyun mevcut yerleşim kurallarını korur. Tramvay ve trenleri **Ulaşım**, arazi araçlarını **Peyzaj** altında bulabilirsin.

**Konut**, **Ticaret**, **Sanayi** ve **Hizmetler** ayrı düğmelerdir. Bina kartlarını yatay kaydırabilir, fare tekerleğini kullanabilir veya ada göre arayabilirsin. Kayıtlarını etkilemeden incelemek için ana menüden Kıyıpark demosunu aç veya yerel oyun adresine `?demo=kiyipark` ekle. Eski örnek şehre `?demo=yolcati` ile erişebilirsin.

Üretim derlemesinden sonra önizlemeyi 4187 numaralı bağlantı noktasında çalıştırıp `node construction-test.mjs`, `node free-road-test.mjs` ve `node alignment-test.mjs` ile yol çizimi, geri alma ve kategori geçişlerini kontrol edebilirsin. Tarayıcı yolu için CHROME, farklı bir oyun adresi için CITY_URL ortam değişkeni kullanılabilir. Alttaki sürüm notları önceki menülere ait yönergeler de içerir.

## Ana menü

**Yeni şehir** ile isim verip başla. **Devam et** son tek kişilik şehrini, bütçeni ve son işlemi geri getirir. Sol üstteki **Ana menü** ile seçim ekranına dönebilirsin. Tek kişilik bir kayıt yuvası var. Yeni şehri onaylamak önceki yerel kaydın üzerine yazar. Tarayıcının site verilerini silersen kayıt ve çevrimiçi geçmiş listesi kaybolur.

**Çok oyunculu → Geçmiş şehirler** bu cihazda katıldığın şehirleri son ziyaret sırasına göre listeler. Önceki sürümden kalan son oda kodu da varsa gösterilir. Çevrimiçi şehre katılmak tek kişilik kaydı değiştirmez.

## Çevrimiçi şehir

**Çok oyunculu → Şehir kur** seçeneğini aç. Oyuncu ve şehir adını yazıp **Şehir kur** seçeneğini kullan. **Daveti kopyala** ile aldığın bağlantıyı arkadaşlarınla paylaş. Davet bağlantısı doğrudan **Şehre katıl** ekranını açar. Takma adını yaz ve **Katıl** düğmesine bas. Bağlantıyı herkese açık paylaşma. İstersen Katıl alanına bağlantının tamamını veya city parametresindeki kodu yazabilirsin.

**Dairesel şehir** yeni çevrimiçi oyunlarda seçili gelir. Kurucu 2–8 oyuncu seçer. Şehir aynı sayıda eşit açılı mahalleye ayrılır. Oyuncular ayrıldığında sınırlar değişmez. Boş bir mahalle seçip adlandır. Muhtarlığın dönel kavşağın kenarındaki 1×2 karelik, kırmızı çatılı ve saatli binadır. Her iki karesine de dokunabilirsin. Dış sınırdaki + düğmesiyle mahalleni beş kare genişletebilirsin. İlk genişletme 250 tutar. Sonraki halkaların fiyatı artar, suya denk gelen alanlar için indirim uygulanır.
Yeni dairesel şehirlerde nehirler mahallelerden geçebilir. Nehir belediye meydanının çevresinden dolaşır. Hazır yollar suyu otomatik olarak korkuluklu köprülerle geçer. Önceden kurulmuş şehirlerin arazi düzeni korunur.

Ev vergileri muhtarlıkta, ticari kazançlar ilgili işletmede birikir. Her birinde 5 para biriktiğinde dönen simgeye dokunarak payını alabilirsin. Yıktığın işletmenin bekleyen geliri muhtarlığa geçer. Bakım giderleri ve ödüller doğrudan bütçeye yansır. Bütçe bakıma yetmezse o günün gelirinden kesinti yapılır. Yeni odalara katılmadan önce tüm oyuncular sayfayı yenilemeli. Eski mahalleli kayıtlar önceki yerleşim ve tahsilat sistemini korur.

- Dairesel şehirlerde kurucunun seçimine göre 2–8, klasik şehirlerde 10 ayrı oyuncu kimliğine kadar yer ayrılır. Aynı tarayıcı profili ve site adresi aynı anonim Firebase kimliğini kullanır. Çevrimdışı oyuncunun bütçesi, yapıları ve yeri saklanır. Site verilerini silmek, gizli pencereyi kapatmak veya cihaz değiştirmek eski kimliğe erişimi kaybettirebilir. Hesap kurtarma yoktur.
- Yeni şehirlerde oyuncular 25.000 parayla başlar. Mevcut oyuncuların bakiyeleri korunur. Yola bağlı konut ve işyerlerinden gelen vergi ve aktif kamu binalarının bakımı sahibine aittir. Hizmet etkileri, harita, nüfus ve kilitler ortaktır. Vergi oranını kurucu değiştirir. Arazi genişletme bedelini satın alan öder.
- Bina, yol veya köprüyü yalnızca sahibi adlandırabilir ve yıkabilir. Geri alma şehirdeki en son düzenlemeyi yapan kişiye açıktır. Gez modunda kare seçerek sahibini görebilirsin.
- Sağ üstte **Sohbet** düğmesi son 50 mesaj ve transfer kaydını açar. Kırmızı rozet okunmamış mesaj sayısını gösterir. Sol üstteki Çevrimiçi düğmesine dokunarak bütçeleri gör. **Ortak Fon kur** ile 300 paraya binayı yerleştir. Dış bağlantılı bir yolun yanında olmalı. Binaya veya Çevrimiçi düğmesine dokunarak alıcı ve tutar seç. Para doğrudan iki oyuncu arasında taşınır. Binanın sahibi ayrıca onay vermez.
- İşaretle düğmesi haritada bir noktayı geçici olarak vurgular. Diğer oyuncuların imleç etiketi seçili aracı gösterir. Oyun açıkken her 5 dakikada bir ortak gün işlenir. Uzun süre kimse oynamazsa geri dönüşte en fazla bir gün işlenir.

## Firebase kurulumu

Çiykent 4.7, GitHub Pages üzerinde Firebase Anonymous Authentication ve Realtime Database ile çalışır. Spark planı yeterlidir. Cloud Functions, Firestore, Node.js sunucusu ve Blaze planı gerekmez. Web yapılandırması `citycoop-11a6f` projesi için hazırdır.

1. Firebase Authentication → Sign-in method altında Anonymous seçeneğini aç. Settings → Authorized domains listesinde `mismetyilmaz.github.io` bulunmalı.
2. [Realtime Database → Rules](https://console.firebase.google.com/project/citycoop-11a6f/database/citycoop-11a6f-default-rtdb/rules) ekranında doğru veritabanının seçildiğini doğrula. Bu oyun için ayrılmış veritabanına [database.rules.json](database.rules.json) içeriğinin tamamını yapıştırıp **Publish / Yayınla** düğmesine bas. Başka uygulama kurallarını ezme. Herkese okuma ve yazma yetkisi verme.
3. [Oyunu aç](https://mismetyilmaz.github.io/coopcity/?v=47), Çok oyunculu düğmesiyle bir şehir kur. Davet bağlantısını farklı bir tarayıcı profilinde açıp ikinci oyuncuyla katıl. GitHub Pages güncellemesi Firebase kurallarını kendiliğinden yayımlamaz.
4. Başka bir projeye geçersen web uygulamasının herkese açık SDK bilgilerini, özellikle Realtime Database adresini [docs/firebase-config.json](docs/firebase-config.json) ve [public/firebase-config.json](public/firebase-config.json) içinde güncelle. Özel anahtar veya yönetici kimlik bilgisi ekleme.

Konsol yerine Firebase CLI ile kural yayımlamak istersen proje kökünde şu komutları kullanabilirsin.

```sh
npx firebase-tools login
npx firebase-tools deploy --project citycoop-11a6f --only database
```

## Kayıt ve güvenlik

Her şehir için `towns/{kod}/orders` altına sıralı komutlar eklenir. Bir komutun numarası aynı anda yalnızca bir kez yazılabilir. Çakışmada son durum okunur ve işlem yeniden değerlendirilir. Kurallar oyuncu kimliğini, on kişilik üye sınırını, kayıt sırasını ve zaman aralığını denetler. Geçmiş kayıtların değiştirilmesini veya silinmesini engeller. İmleçler `signals` altında tutulur ve bağlantı kapanınca temizlenir.

Şehir kodunu bilen ve anonim oturum açan herkes o şehrin geçmişini okuyabilir. Daveti güvenilir kişilerle paylaş. Sohbet panelinde son 50 kayıt gösterilir, eski komutlar ve sohbetler de veritabanında kalır. Şehre girerken tüm komut geçmişi indirilip oynatılır. Uzun oyunlarda veri indirme ve saklama miktarını Firebase Usage ekranından izle.

Bütçe, bina sahipliği, vergi ve geçerli hamleler her oyuncunun tarayıcısında aynı kodla hesaplanır. Geçersiz hamleler atlanır. Kurallar bütün oyun mantığını doğrulamaz. Değiştirilmiş bir istemci gereksiz kayıt ekleyebilir veya kotayı tüketebilir. Bu düzen güvenilen arkadaş grupları içindir. Eski Firestore kayıtları otomatik aktarılmaz.

## Yerel çevrimiçi test

Node.js 24 ve Java 21 ile önce `npm ci` ve `npm run build` çalıştır. İki terminalde şu servisleri aç.

```sh
npx firebase-tools emulators:start --project demo-ciykent --only auth,database
npx vite preview --host 127.0.0.1 --port 4177
```

Ardından `npm test`, `node emulator-test.mjs` ve `node coop-test.mjs` çalıştır. Tarayıcı testi /usr/bin/chromium kullanır ve Firebase ayarlarını geçici olarak yerel emülatörlere yönlendirir. Normal oyun gerçek projeyi kullanır.

## Arazi sınırı ve genişleme

Yeni şehirlerin başlangıç alanı 41 × 41 karedir. Kamerayı sınıra kaydır ve **+** düğmesine bas. Her onay seçilen kenara altı sıra ekler. Doğuya ilk genişlemeden sonra alan 47 × 41 olur. Genişleme sayısı için sabit bir üst sınır yoktur. Her kenarda ilk genişleme 500, sonraki her genişleme bir öncekinden 500 daha pahalıdır. Ücretsiz genişleme eşikleri 16 kişiden başlar ve her adımda 24 kişi artar.

Her yeni şehirde rastgele bir tohum nehirlerin, tepelerin ve ağaçların konumunu belirler. Giriş çevresi inşaata uygun kalır. Çevrimiçi şehirlerde ilk kayıt bu tohumu içerir. Eski şehirler mevcut yüzeyini ve geçmiş günlerin gelirlerini korur. Kamera hareket ettikçe 16 × 16 karelik arazi parçaları yüklenir ve uzak parçalar kaldırılır. Yapı sayısı, cihaz belleği ve Firebase kotası pratik sınırlar oluşturur.

Nüfus eşiğine ulaşınca alanı + ile ücretsiz açabilirsin. Geri al son genişletmeyi ve ücretini geri çevirir. Çevrimiçi şehirde alan ortaktır. Önceki sürümde açılan alanlar ve bakiyeler korunur. Birlikte oynarken herkes yeni sürümü yüklemeli.

## İlk sokağını kur

1. Yol menüsünden şerit sayısını ve yönü seç. Şehir girişi tabelasının önünden merkeze doğru sürükle. Köşeler otomatik kıvrılır. İlk yönde en az bir kare ilerle, sonra bırakmadan yana sürükle. Her sürükleme bir dönüş yapar. U şeklinde yol için uçtan ikinci kez sürükle. Standart çift yönlü yolun karesi 10 tutar.
2. Yapılar → Evler → Ev seç. Yolla kenar paylaşan bir kareye küçük ev koy. Fiyatı 100. Binaların ön cephesi otomatik olarak bitişik yola döner.
3. Karadan başlayıp nehri düz geçerek karşı kıyıya yol çiz. Su karelerine otomatik asma köprü kurulur. Her su karesi 40 tutar. Önizleme toplam maliyeti gösterir.
4. Masaüstünde sol tuşu bırakınca, mobilde Onayla düğmesine dokununca işlem uygulanır. Kırmızı önizleme geçersiz konumu veya yıkılacak alanı gösterir. Esc ya da İptal ile Gez moduna dön.
5. Yık aracı ücretin yarısını iade eder. Bir yapının son yol bağlantısı korunur. Köprü tek parça kaldırılır. Geri al son başarılı işlemi ve para değişimini bir kez tersine çevirir.

## Arsa ölçüleri

Yolun yanındaki bir kareyi giriş olarak seç. İlk sayı cephe genişliğini, ikinci sayı derinliği gösterir. Oyun seçilen kareyi cephede tutarak binayı uygun boşluğa kaydırır. Tüm kareler şehir sınırında, karada ve boş olmalıdır. Bir yapının herhangi bir karesinden bilgi alabilir, isim verebilir veya yapıyı kaldırabilirsin. Yıkımda toplam bedelin yarısı geri gelir. Bakım ve vergi her bina için bir kez hesaplanır.

| Cephe × derinlik | Yapılar |
|---|---|
| 1×1 | Ev, Dağ evi, Bungalov, Taş ev, Aile evi, Stüdyo blok, Sağlık ocağı, Diş kliniği, Zabıta merkezi, Park, Ortak Fon, Market, Eczane, Kitapçı, Çiçekçi, Oyuncakçı, Kafe, Fırın, Dondurmacı, Pizzacı, Pastane, Burgerci, Kuaför, Veteriner, Bisikletçi |
| 2×1 | Sıra ev, Dubleks, Apartman, Kütüphane, Ambulans merkezi, Arama kurtarma, Elektronik mağazası, Restoran, Banka, Fitness merkezi |
| 1×2 | Loft daireler, Alp evi, Anaokulu, Giyim mağazası |
| 2×2 | Bahçeli villa, Rezidans, Konut kulesi, İlkokul, Karakol, İtfaiye, Botanik bahçesi, Tiyatro, Ofis kulesi |
| 3×2 | Konak, Ortaokul, Spor salonu, Müze, Mobilyacı, Sinema |
| 2×3 | Yüzme havuzu, Otel |
| 3×3 | Lise |
| 4×3 | Hastane |
| 4×4 | Üniversite, AVM |

Eski kayıtlarda kurulu yapılar bir karede kalır. Yeni yapılar güncel ölçülerle yerleşir. Aynı şehirdeki tüm oyuncular bu sürümü kullanmalıdır.

## Yollar ve arazi

Şehir girişinde yan yana iki yol vardır. Oklar giriş ve çıkış yönlerini gösterir. Tek yönlü yolu sürüklediğin yönde çizersin. Tek karede R veya ekrandaki ok ile yönü değiştir. Yol türü yeni karelere uygulanır. Yaya ve araç hareketleri görseldir. Araçlar tek yönleri izler. Trafik yoğunluğu ve çarpışma hesabı yapılmaz. Evler ve hizmetler için girişe fiziksel yol bağlantısı yeterlidir. Cihazda hareket azaltma açıksa araçlar ve yayalar sabit görünür.

| Yol | Kare başına |
|---|---:|
| Çift yön · 1 + 1 | 10 |
| Tek yön · 1 şerit | 6 |
| Tek yön · 2 şerit | 14 |
| Çift yön · 2 + 2 | 24 |
| Çift yön · 3 + 3 | 36 |

Yollar tepe eğimine otomatik oturur. Yapılar düz bir temel üzerine kurulur. Yol menüsündeki Tepeyi düzleştir aracı seçilen noktanın çevresini 20 karşılığında alçaltır. Tesviye geri alınabilir. Su üzerinde köprü gerekir. Arazi yüzeyi kesintisizdir. Izgara sürekli görünür.

## İsim verme

Gez modunda bir binanın tabanını, yol karesini veya köprüyü seç. Bilgi kutusundaki **İsim ver** düğmesine bas. En fazla 40 karakterle tam adı yazıp **Kaydet** düğmesine dokun. Örneğin Yıldız Apartmanı, Güneş İlkokulu veya İnci Köprüsü yazabilirsin. İsim değiştirmek ve kaldırmak ücretsizdir. Son işlemini geri alabilirsin.

- Bir köprünün tüm kareleri aynı adı taşır. Evler seviye atladığında adları korunur.
- Sokak adı aynı doğrultuda kesintisiz devam eden yol boyunca uygulanır. Kavşaklarda doğu–batı ve kuzey–güney ayrı isimler alabilir. Yönün yanındaki sayı seçilen uzunluğu kare olarak gösterir. Dönüşten sonraki kol ayrı isim alır.
- Gez modunda isimler haritada görünür. Birbirine çok yakın etiketlerin bazıları gizlenir. İlgili kareyi seçtiğinde tam adı bilgi kutusunda görebilirsin.
- Çevrimiçi şehirde isimler komut geçmişinde saklanır.

## Şehir girişi ve doluluk

Bulvar şehirlerinde mahalleler arasındaki ana yol harita sınırlarını aşar. Şehir dışındaki ikinci otoyol ve rampalar kaldırıldı. Eski şehirlerin bağlantıları ve tek kişilik oyunun giriş yolu korunur.

Bağımsız bir sokak ve yanına yapılar kurabilirsin. Dışarıya yol yoksa ünlem görünür. Gez modunda yapının tabanına dokunarak durumunu kontrol et. Bağlantı yokken evler nüfus ve vergi üretmez, seviye atlamaz. Kamu yapılarının hizmeti ve bakım gideri durur. Bir yol veya köprü yıkıldığında alternatif güzergâh varsa mahalle çalışmaya devam eder. Yeniden bağlantı kurduğunda doluluk ve hizmet anında geri döner. Kazanılan bina seviyeleri ve açılmış alanlar korunur.

## Kasabanı büyüt

2.000 para ile beş standart yol karesi, dört küçük ev ve bir park kurduğunda 450 paran kalır. Yapılar düğmesi Evler, Kamu binaları ve İşyerleri sekmelerini açar. Yapı kartında hizmet mesafesi yol karesi olarak gösterilir. Yerleştirme önizlemesinde veya Gez modunda bir hizmet binasını seçtiğinde ulaşılabilen yollar yeşil olur. Gez modunda bir evin tabanına dokunarak seviyesini, mutluluğunu, bonusunu ve vergisini incele.

Üstteki gün ve nüfus düğmesi bütçeyi açar. Her 5 dakikada bir konut ve işyeri vergileri toplanır, toplam en yakın tam sayıya yuvarlanır ve bakım düşülür. Kasa sıfırın altına inmez. Gelir yoksa yıkım iadesiyle tekrar inşa edebilirsin. Vergi değişiklikleri de geri alınabilir.

### Yoldan erişim

Hizmet binasının arsasına bitişik aktif yol kareleri sıfırdan başlar. Her bağlı yol veya köprü karesine geçiş bir adım sayılır. Evin arsasına dokunan yollardan birine en kısa yürüyüş mesafesi kadar adımda ulaşmak yeterlidir. Örneğin park 12 adım uzaktaki eve hizmet verir. 13 adım gerekiyorsa bir kestirme açabilirsin. Yayalar tek yönlü yolları iki yönde de kullanır. Bağlantısız paralel sokaklar ve binaların içi geçiş sağlamaz. Ortak Fon bir transfer noktasıdır ve çevresine mutluluk dağıtmaz.

### Mahalle ihtiyaçları ve nüfus

Gez modunda bir ev seç. Eksikler listesinde yeşil alan, eğitim, sağlık, güvenlik, alışveriş, yeme içme ve eczane ihtiyaçları için öneriler görünür. Örneğin fırın, kafe ihtiyacını da karşılar. Aktif işyerleri kendi erişim mesafelerinde farklı tür başına 5 mutluluk puanı verir. Ev başına üst sınır 20 puandır. Kamu binalarının vergi bonusu ayrı hesaplanır.

Şehir nüfusu hedeflerine ek olarak kendi bağlı evlerinde işletme için 12, kamu binası için 16, üretim için 24 sakin gerekir. Ortak Fon ve ortak projeler ayrı kurallara tabidir. Tablolardaki hedef ilk bina içindir. Aynı türde her ek işyeri için ilk hedef veya 20, her ek kamu binası için ilk hedef veya 32 kadar nüfus daha gerekir. İki değerden büyük olanı kullanılır. Örneğin market 0, 20, 40 ve lise 64, 128, 192 kişide açılır. Tüm oyuncuların yapıları birlikte sayılır. Şehrin ulaştığı en yüksek nüfus esas alınır. Yıkılan yapı sayımdan çıkar.

İlk dokunuş veya tuşla müzik başlar. Sağ üstteki 🎵 düğmesi müziği ve efektleri birlikte kapatır. Tercih cihazda saklanır.

### Evler

| Yapı | Nüfus hedefi | Fiyat | Günlük vergi veya bakım | Bonus | Yol karesi |
|---|---:|---:|---:|---:|---:|
Dağ evi | 0 | 140 | +19 | — | —
Bungalov | 0 | 160 | +21 | — | —
Taş ev | 0 | 190 | +25 | — | —
Ev | 0 | 100 | +15 | — | —
Sıra ev | 4 | 210 | +29 | — | —
Dubleks | 8 | 290 | +40 | — | —
Aile evi | 8 | 250 | +35 | — | —
Alp evi | 10 | 330 | +46 | — | —
Bahçeli villa | 12 | 390 | +54 | — | —
Konak | 16 | 490 | +65 | — | —
Loft daireler | 20 | 450 | +59 | — | —
Stüdyo blok | 24 | 500 | +68 | — | —
Apartman | 32 | 600 | +80 | — | —
Rezidans | 40 | 850 | +112 | — | —
Konut kulesi | 52 | 1100 | +145 | — | —

### Kamu binaları

| Yapı | Nüfus hedefi | Fiyat | Günlük vergi veya bakım | Bonus | Yol karesi |
|---|---:|---:|---:|---:|---:|
Park | 0 | 1100 | −5 | %10 | 12
Anaokulu | 4 | 1140 | −12 | %11 | 24
Zabıta merkezi | 6 | 1410 | −14 | %12 | 23
Botanik bahçesi | 6 | 1350 | −14 | %13 | 34
Diş kliniği | 10 | 1650 | −18 | %13 | 15
Karakol | 12 | 2040 | −23 | %16 | 42
Yüzme havuzu | 12 | 1740 | −18 | %14 | 44
İlkokul | 12 | 2400 | −30 | %20 | 33
Spor salonu | 14 | 1950 | −20 | %16 | 45
Ambulans merkezi | 16 | 1980 | −21 | %15 | 32
Kütüphane | 16 | 1800 | −20 | %15 | 25
Ortaokul | 32 | 2850 | −34 | %21 | 49
Tiyatro | 48 | 2460 | −25 | %18 | 36
İtfaiye | 20 | 2100 | −25 | %15 | 40
Arama kurtarma | 22 | 2370 | −26 | %17 | 31
Sağlık ocağı | 24 | 2700 | −35 | %20 | 16
Lise | 64 | 3450 | −40 | %22 | 60
Müze | 60 | 2820 | −30 | %20 | 50
Hastane | 90 | 4650 | −52 | %26 | 120
Üniversite | 150 | 5700 | −60 | %28 | 144

### İşyerleri

Bu tablodaki vergiler tam personel ve yeterli müşteri ile normal oranda elde edilen taban değerlerdir.

| Yapı | Nüfus hedefi | Fiyat | Günlük vergi veya bakım | Bonus | Yol karesi |
|---|---:|---:|---:|---:|---:|
Market | 0 | 850 | +16 | — | 13
Çiçekçi | 0 | 850 | +12 | — | 8
Kafe | 0 | 850 | +16 | — | 9
Fırın | 0 | 850 | +18 | — | 20
Kuaför | 0 | 850 | +16 | — | 7
Eczane | 4 | 920 | +22 | — | 17
Dondurmacı | 4 | 850 | +14 | — | 6
Bisikletçi | 4 | 850 | +19 | — | 19
Kitapçı | 6 | 960 | +22 | — | 11
Oyuncakçı | 6 | 880 | +20 | — | 10
Pastane | 6 | 960 | +23 | — | 21
Giyim mağazası | 8 | 1320 | +30 | — | 28
Pizzacı | 8 | 1040 | +25 | — | 14
Burgerci | 8 | 1120 | +27 | — | 22
Veteriner | 8 | 1280 | +29 | — | 18
Restoran | 20 | 1400 | +34 | — | 29
Fitness merkezi | 12 | 1560 | +36 | — | 27
Elektronik mağazası | 28 | 2000 | +46 | — | 30
Mobilyacı | 16 | 1920 | +44 | — | 47
Sinema | 56 | 2880 | +66 | — | 46
Banka | 48 | 3200 | +74 | — | 26
Otel | 72 | 3840 | +89 | — | 48
Ofis kulesi | 96 | 4800 | +110 | — | 39
AVM | 120 | 5800 | +130 | — | 96

- Tablodaki konut vergileri taban değerlerdir. Seviye, hizmet bonusu ve vergi oranından sonra mutluluk payı uygulanır. %25 altında 😢 %10, %25–39 arasında 😟 %20, %40–49 arasında 😐 %50, %50–69 arasında 🙂 %70, %70 ve üzerinde 😄 %100 tahsil edilir. Normal oranda hizmet almayan küçük ev günde 3 kazandırır. İşyerleri bu kesintiden etkilenmez.
- Hizmet bonusları tür başına bir kez uygulanır. Toplam bonus en fazla %75 olur. Normal vergide mutluluk %38 ile başlar. Hizmet bonusunun her puanı 0,85 mutluluk puanı getirir. Yedi ihtiyaç grubunun her eksiği mutluluk tavanını 8 puan düşürür. Düşük vergi ×0,8 ve +10 puan, normal ×1 ve yüksek ×1,25 ve −20 puan getirir.
- Hizmet alan ve en az %70 mutlu olan evler iki ardışık gün sonunda bir seviye yükselir. Üç seviyenin nüfus ve vergi çarpanları 1, 1,5 ve 2 olur. Yeni seviye bir sonraki günün vergisini etkiler.

## Yerelde çalıştırma

Node.js 24 ve WebGL 2 destekli bir tarayıcı kullan. Proje kökünde sırasıyla `npm ci` ve `npm run dev` çalıştır. Terminalde görünen adresi aç.

- Masaüstünde WASD veya sol sürükleme ile gezin. Sağ sürükleme döndürür, tekerlek yakınlığı değiştirir. Sol tık kare seçer, Esc seçimi kaldırır.
- Telefonda tek parmakla kaydır, iki parmakla yakınlaştır ve döndür. Dokunarak kare seç.
- Izgara hep açıktır. Sağdaki hedef düğmesi kamerayı sıfırlar.

## Test

`npm test` komut ve arazi testlerini çalıştırır. `npm run build` TypeScript denetimi yapar ve dist klasörünü üretir.
Tarayıcı denemeleri için yerel önizlemede node reach-test.mjs, node plots-test.mjs, node place-test.mjs, node menu-test.mjs, node growth-test.mjs ve node road-test.mjs çalıştır. Eski aşamalardaki ekran koordinatlarına dayalı testler önceki arayüz sürümlerine aittir.

## GitHub Pages

1. Yayın ZIP dosyasını aç. İçindeki docs klasörünü deponun köküne yükle. docs/index.html ve docs/assets aynı düzeyde olmalı.
2. Settings → Pages → Build and deployment → Source altında Deploy from a branch seç. Ana dalı ve /docs klasörünü seçip Save ile kaydet.
3. Yayın tamamlanınca Pages adresini aç. Sonraki sürümlerde docs içeriğini birlikte güncelle. Kaynak kodun kökündeki index.html geliştirme içindir.
4. Kaynaktan yeniden üretmek için `npm ci` ve `npm run build` çalıştırıp dist içeriğini docs içine kopyala. Alternatif olarak Source ayarını GitHub Actions yapıp paketteki .github/workflows/pages.yml üzerinden Çiykent Pages iş akışını elle çalıştırabilirsin.

Derleme göreli dosya yolları kullanır. Böylece depo adı URL içinde bulunabilir. GitHub Pages yalnızca statik istemciyi sunar.
## Kod düzeni

world.ts saf arazi sorgusunu ve yerel komutları, terrain.ts örneklenmiş 3B modelleri, main.ts girdi ve sahneyi, tr.ts arayüz metinlerini içerir. Kamera ve seçim kişiseldir. network.ts dış bağlantıdan erişilebilen yolları ve yapıları hesaplar. city.ts şehir komutlarını doğrulayıp uygular. economy.ts günlük hesapları, config.ts denge değerlerini, buildings.ts yapıların örneklenmiş modellerini içerir.

## 5.0a • Bilgi katmanları

Sağdaki üst üste duran katlar simgesinden bir görünüm seç. Alt açıklamaya dokunarak normal görünüme dön. Sağlık, eğitim ve ticarette ◆ etkin hizmet sağlayıcıyı, ✓ erişimi, × eksik bağlantı veya hizmeti gösterir. Günlük gelir, her yapının yuvarlanmış vergisini ya da eksi işaretiyle bakım giderini gösterir. Toplam kasada yuvarlama tüm gelirler toplandıktan sonra yapılır. Nüfus her evdeki kişi sayısıdır. Mülkiyet çevrimiçi oyunda oyuncu adı ve rengini kullanır.

Üretim derlemesini 127.0.0.1:4174 üzerinde sunup Chromium yüklü Linux ortamında `node layers-test.mjs` ile üç ekran boyutunu dene. [Geliştirme planı](ROADMAP.md)

## 5.0b • Katalog ve kamera

Yapılar panelinde tüm kategorilerde ara. Yıldız ile kilitli yapıları da favorilere alabilirsin. Son seçilenler en son seçtiğin sekiz farklı yapı türünü gösterir. Bu listeler aynı tarayıcıdaki şehirler arasında paylaşılır.

Sağdaki kamera simgesinden şehir başına üç manzara saklayabilirsin. Bir manzara konumu, açıyı ve yakınlaştırmayı içerir. Kayıtlar bu tarayıcıda tutulur. Fotoğraf modunda kamerayı hareket ettir, PNG indir düğmesiyle arayüzsüz görüntüyü al. Çık veya Esc ile oyuna dön. Simülasyon çekim boyunca sürer.

Üretim derlemesini 127.0.0.1:4175 üzerinde sunup Chromium kurulu Linux ortamında `node shortcuts-test.mjs` ile dene.

## 5.0c • Yapı düzenleme

Gez modunda kendi binanı seç. Taşı adı, seviyeyi ve gelişimi korur, ücret almaz. Kopyala aynı türü normal bedelle yeniden inşa etmeye hazırlar. Nüfus eşiği, yol, zemin ve boş alan denetimi geçerlidir. Kopya ilk seviyede ve isimsiz başlar.

Yık menüsünde **Çoklu seç** ile en fazla 24 hedefe dokun. Tekrar dokunarak seçimden çıkar. Bir köprü için tek noktayı seçmek yeterlidir. Toplam iade önizlemesini kontrol edip Onayla'ya bas. Geçersiz seçim tüm işlemi durdurur. Tekli yıkım masaüstünde doğrudan uygulanır.

Geri al son 20 kişisel düzenlemeyi sırayla tersine çevirir. Toplu yıkım bir adımdır. İadeyi geri ödeyecek para, boş alan ve yapıların yol erişimi kontrol edilir. Bir başkası aynı kareyi düzenlerse çakışan işlem ve öncesi geçmişten düşer. Günler, sohbet ve para transferleri geçmişe girmez. Geçmiş yeni kayıtlarla tarayıcıda, çevrimiçi şehirlerde komutlardan yeniden oluşturulur. Eski olaylar kendi sürüm kurallarıyla okunur. Tüm katılımcılar 5.0c için sayfayı yenilemeli. Firebase kurallarında değişiklik yoktur.

Üretim derlemesini 127.0.0.1:4176 üzerinde sunup `node edits-test.mjs` ile üç ekran boyutunda taşıma, kopyalama, toplu iade ve geri alma akışını dene.

## 5.0d • Kayıtlar ve yedekler

Ana menüden **Kayıtlar ve yedekler** bölümünü aç. Her beşinci oyun gününün sonunda, yeni şehir açarken ve geri yüklemeden önce mevcut tek kişilik şehir yedeklenir. **Şimdi yedekle** elle kayıt alır. Aynı tarayıcıda tüm şehirler için toplam beş geçmiş kayıt saklanır. Yer azalırsa önce en eski yedekler çıkarılır. Tarayıcı verilerini silmeden önce **Yedeği indir** ile JSON dosyasını başka bir yerde sakla.

Bir kayda dokun veya **Dosyadan yükle** ile en fazla 8 MiB büyüklüğünde bir Çiykent JSON dosyası seç. Şehir adı, gün ve bakiyeyi kontrol ettikten sonra **Yükle ve oyna** ile onayla. Cihazdaki depolama kotası dosya sınırından küçük olabilir. İçe aktarılan şehir yeni bir geri alma geçmişiyle açılır.

Çevrimiçi şehir panelindeki **Tek kişilik kopya indir** ortak haritayı, günü ve kendi bakiyeni alır. Kopyadaki yapıları tek başına yönetebilirsin. Oyuncu kimlikleri, diğer cüzdanlar, sohbet ve işlem geçmişi dosyada yer almaz. Yükleme ortak şehre yazmaz. Ortak şehir bağlantıda komut kaydından yeniden kurulur.

**Çevrimiçi sürüm geçişi** Tüm oyuncular sayfayı yenilemeli. İlk kabul edilen v10 olayıyla eski protokolden gelen yeni komutlar reddedilir. Önceki geçmiş korunur. Mevcut Firebase kurallarını yeniden yayımlamak gerekmez. Açılışta orders geçmişi bir kez okunur. İzleyici sadece sıradaki eN kaydını bekler. Çakışma halinde ilgili kayıt alınır, art arda dört çakışmada geçmiş tekrar okunabilir. İlk bağlantı maliyeti geçmişle büyür. SDK protokol trafiği ve abonelik masrafı JSON boyutundan farklıdır.

Para transferinde alıcı, gönderici, bakiye, tutar, sayı taşması ve işlem sırası kontrol edilir. Sürüm denetimi ve ekonomik doğrulama tarayıcıda gerçekleşir. RTDB kuralları yazan kimliği ve kayıt sırasını korur. Bunlar sunucu otoriteli bir ekonomi sağlamaz. Geçersiz komutlar da veritabanında yer kaplayabilir.

Yerel test sunucusu 4177 portundayken `node archive-test.mjs` ile üç ekran boyutunda dosya ve geçmiş yüklemeyi dene. Çevrimiçi testler için yukarıdaki Firebase emülatörü adımlarını kullan.

`node checkpoint-test.mjs` ile beşinci günün sonunda yedek ve altıncı günün başında aktif kayıt oluşumunu dene. v10 çevrimiçi odalarda tek yol çizimi en fazla 4096 adım olabilir. Daha uzun güzergâhları birden fazla çizimle oluştur.

## 5.0e • Grafik ve performans

Sağdaki kamera simgesinden **Grafik kalitesi** seç. Tercih bu tarayıcıda saklanır. **Performans göstergesi** çizilen karelerin hızını, son çizimdeki üçgen sayısını ve tarayıcı destekliyorsa JavaScript bellek kullanımını gösterir. Uzun süre çizim yapılmadığında bekleme durumuna geçer. JS belleği ekran kartı veya toplam cihaz belleğini ölçmez.

| Ayar | Piksel oranı üst sınırı | Gölge haritası | Sade modellerin kullanıldığı kamera ölçeği |
|---|---:|---:|---:|
| Düşük | 0,85 | Kapalı | 1,15 altı |
| Orta (varsayılan) | 1,25 | 1024² | 0,85 altı |
| Yüksek | 1,60 | 2048² | 0,68 altı |

Kamera ortografik olduğu için detay seviyesi yakınlaştırmayla değişir. Binalar ve yollar 8×8 karelik gruplar halinde hazırlanır. Kamera dışına çıkan grupların çizim verileri serbest bırakılır. Çatı, gölge ve çok kareli binalar için çerçevenin kenarında pay bırakılır. Simülasyon şehir genelinde sürer.

### Tekrar ölçmek için

Node.js 24, Chromium ve /usr/bin/chromium bulunan Linux ortamında `npm run build` ardından `npx vite preview --host 127.0.0.1 --port 4180` çalıştır.

- `node graphics-test.mjs` üç ekran boyutunda kalite değişimini, çizim çözünürlüğünü ve göstergeyi denetler.
- `node performance-test.mjs 4180 medium` 1.710 parçalık sentetik şehirde 1200×760 uzak görünümde kamera kaydırırken 12 kare ölçer. Eski sürümü ayrı portta sunup aynı betiği o porta karşı çalıştırabilirsin. Yazılımsal WebGL sonuçları gerçek cihaz hızlarını göstermez.
- Yerel Firebase emülatörleri açıkken `node load-test.mjs` 10 anonim istemci arasında aynı kare için yarış, 30 mesaj ve durum eşitliği denetimi yapar. Bu test 10 ayrı 3B görüntü açmaz. Çakışmalarda reddedilen yazmalar emülatör günlüğünde görünür. Kazanan olay henüz okunamıyorsa istemci kısa süre bekleyip durumu yeniden alır.

## 5.1 • Dekorasyon ve arazi

Alt çubuktaki Dekor menüsünde 26 dekor seçeneği ve 5 arazi aracı bulunur. Dekor için yol gerekmez. İskele ve deniz feneri kıyıya yerleştirilir. Orman, çiçeklik, çalı, patika, duvar ve çit için sürükleyebilirsin. Patika, duvar ve çit baskın eksen boyunca düz çizilir. Tek harekette en fazla 32 kare seçilir. Mobilde önizlemeyi onayla. Bir fırça darbesini tek seferde geri alabilirsin.

Evin üç kare yakınındaki her farklı dekor türü mutluluğa 2 puan ekler. Aynı tür tekrar sayılmaz ve toplam katkı 8 puanı geçmez. Dekor fiyatları, arazi maliyetleri ve mutluluk sınırı config.ts içindedir.

Arazi sekmesinden yükseltme, alçaltma, düzleştirme, yumuşatma veya gölet seç. Merkez çevresinde 5×5 boş alan bırak. Göleti geçmek için iki kıyı arasında yol çiz.

Çevrimiçi şehirlerde tüm oyuncular sayfayı yenilesin. Eski kayıtlar okunur. Yeni komutlar için Firebase kuralları değişmedi. Tarayıcı testi için üretim derlemesini 127.0.0.1 üzerinde 4181 portunda sun ve Chromium kurulu Linux ortamında node garden-test.mjs çalıştır.

## 5.2 • Aileler ve istihdam

Gez modunda bağlı bir eve dokun ve Aileler düğmesini kullan. Hane adları, sakinler, eğitim, meslek, okul erişimi ve eksik hizmetler burada görünür. Aile isimleri kayıt ve taşınma sırasında korunur. Dört kişilik bir hanede ilk iki kişi iş gücüne katılır. Yeni seviye ile nüfus arttıkça listeye sakinler eklenir.

Üstteki gün ve nüfus çubuğuna dokunarak şehir genelindeki çalışan sayısını, iş kapasitesini ve işsizliği görebilirsin. Bağlı işyerleri ve ortak fon dışındaki kamu binaları kare başına iki kişiye iş sağlar. Her eve önce bir iş ayrılmaya çalışılır. Çalışabilecek herkes iş bulduğunda ev en fazla 5 ek mutluluk ve vergi hesabında 1,08 çarpanı kazanır. İşsizlik doğrudan para kaybettirmez. İstihdam şehir genelinde paylaşılır. Vergi ve giderler bina sahibine aittir. Ayarlar config.ts içindeki workforce bölümündedir.

Mutluluk 50 olunca evin bahçesi çiçeklenir. 70 olunca çok katlı evlere balkon eklenir. Dekor → Sokak → Durak ile bekleme noktası oluşturabilirsin. Sabah iş ve okul, akşam park ve kafe yürüyüşleri için yol bağlantısı gerekir. Taşınma kamyonu eve ulaşan bir giriş rotası bulduğunda ilk gün görünür. Hareketi azalt ayarı animasyonları durdurur.

Görsel yürüyüşler her gün en fazla 12 evden örneklenir ve rota araması başına 768 yol karesi taranır. Ekonomi tüm bağlı evleri hesaba katar. Duraklarda bekleme görseldir. Henüz otobüs seferi yoktur.

Eski kayıtlar açılabilir. Çevrimiçi oyunda herkes sayfayı yenilemeli. Firebase kurallarında değişiklik gerekmez. Üretim derlemesini 127.0.0.1 üzerinde 4181 portunda sunup node family-test.mjs ile masaüstü ve mobil panel testlerini çalıştırabilirsin.

## 5.3 • İşletmeler ve üretim

Yapılar → İşyerleri → Üretim sekmesinden tesis seç. Üst çubuktan bütçeyi açıp Üretim ve tedarik düğmesine basarak günlük arz, talep ve ithalatı gör. Gez modunda bir işletmeye dokununca personel, tahmini vergi ve varsa tedarik ayrıntıları gösterilir.

| Ham madde tesisi | İşleme tesisi | Mağaza | İlk tesislerin nüfus eşikleri |
|---|---|---|---|
| Buğday tarlası | Un değirmeni | Fırın | 8 / 12 |
| Süt çiftliği | Mandıra | Market | 16 / 20 |
| Meyve bahçesi | Meyve suyu tesisi | Kafe | 24 / 28 |
| Pamuk tarlası | Dokuma atölyesi | Giyim mağazası | 36 / 44 |
| Oduncu kampı | Kereste fabrikası | Mobilyacı | 52 / 60 |

Klasik ve tek kişilik oyunda her sakin, yol erişim sınırı içindeki her mağaza türü için en yakın işletmenin bir müşterisi sayılır. Eşit uzaklıkta önce x, sonra z koordinatı küçük olan kazanır. Müşterisi olmayan mağaza vergi getirmez. İş pozisyonu başına dört müşteride talep çarpanı en yüksek değerine ulaşır. Personel çarpanı %25 ile %100 arasındadır. Her işyerine sırayla personel atanır.

Her üretim tesisi dört kişi çalıştırır. Her çalışan günde sekiz birim üretir. Üretim tesisinin taban vergisi dolulukla orantılıdır. Günlük ihtiyaçlar şehir genelinde paylaşılır. Ham madde işleme tesisleri arasında, işlenen ürünler mağazalar arasında taleple orantılı dağıtılır. Eksik miktar otomatik ithal edilir. İthalat için kasadan ayrıca para çekilmez. Günlük üretim fazlası stoklanmaz. Fiziksel nakliye simülasyonu yoktur.

Yerel ham madde işleyicinin gelirini %30’a kadar artırır. Yerel ürün satışı mağazaya en fazla %30, o ürünün yerel ham maddesi ise ayrıca en fazla %15 katkı sağlar. Gelir yapı sahibine gider. Fiyatlar ve çarpanlar config.ts içinde bulunur.

Çevrimiçi şehirlerde herkes sayfayı yenilemeli. Eski komutlar kaydedildikleri sürümün ekonomisiyle tekrar oynatılır. Yeni kurala geçmek için Firebase değişikliği gerekmez. Tarayıcı kontrolü için üretim derlemesini 127.0.0.1 adresinde 4181 portunda sun ve node trade-test.mjs çalıştır.

## 5.4 • İş birliği

Çevrimiçi şehirde sol üstteki Çevrimiçi düğmesinden Ortak projeler bölümünü aç. Bir proje seç ve haritadaki konumunu belirle. Kara projeleri yol kenarına yerleştirilir. Büyük asma köprü için suya dokun. Köprü doğu ve batı kıyıları arasına kurulur. Yaklaşım yollarını ayrıca bağla.

| Proje | Bedel | Boyut | Yol erişimi | Vergi bonusu |
|---|---:|---|---:|---:|
| Şehir meydanı | 1.200 | 3×3 | 24 | %10 |
| Büyük park | 1.800 | 4×3 | 36 | %16 |
| Büyük asma köprü | 2.400 | Su genişliği | Yol bağlantısı | — |
| Stadyum | 3.200 | 4×4 | 48 | %20 |
| Tren garı | 3.600 | 5×3 | 56 | %21 |
| Havalimanı | 4.800 | 6×4 | 80 | %24 |

Bir defada bir proje açıktır. Öneri anında odada kayıtlı oyuncuların yarısından fazlasının evet oyu gerekir. Çevrimdışı üyeler de bu sayıya dahildir. Öneren kişi evet oyu ile başlar. Yer oylama ve finansman sırasında ayrılır. Onaydan sonra herkes katkıda bulunabilir. Proje bitmeden katkını geri çekebilirsin. Öneren kişi veya şehir kurucusu iptal ettiğinde katkılar sahiplerine döner. Tam bedel toplandığında yapı otomatik kurulur ve ortak mülk olarak kalır. Tamamlanan ortak yapılar yıkılamaz veya satılamaz. Gar ve havalimanı bu aşamada hizmet ve iş sağlar. Tren ve uçak seferleri henüz yoktur.

### Notlar, arsa ve teklifler

Gez modunda bir kare seçip aynı menüyü aç. En fazla 12 konuma 40 karakterlik not bırakabilirsin. Boş metin kendi notunu siler. Göster düğmesi kamerayı konuma taşır.

Boş bir kara karesi 100 para karşılığında özel arsa olur. Özel arsalar mülkiyet katmanında görünür. Satış için boş özel arsayı veya kendi binanı seç, alıcı ve fiyat belirle. Açık teklifi iki taraf da kapatabilir. Alıcı kabul ettiğinde mülk ve bedel aynı işlemde el değiştirir. Bina altındaki özel arsa da devredilir. Mülk devrini geri alma ile iptal edemezsin.

Yola bağlı kamu binasının sahibi tek seferlik ücretle hizmet anlaşması önerebilir. Kabul eden oyuncunun bağlı evleri bu hizmetten mesafe sınırı olmadan yararlanır. Aynı hizmet iki kez sayılmaz. Bina bağlantısı kesilirse hizmet de kesilir. Aktif anlaşma varken bina taşınamaz, satılamaz ve yıkılamaz. Alıcı anlaşmadan iadesiz vazgeçebilir.

Oda kayıtlarını kullanan tüm oyuncular sayfayı yenilemeli. Mevcut Firebase kuralları değişmedi. Ortak katkılar, teklifler ve notlar oda olaylarından yeniden oluşturulur. Tek kişilik kopyada üyelik ve anlaşma kayıtları bulunmaz. RTDB kayıt sırasını ve üyeliği doğrular. Oyun kuralları istemcilerde aynı sırayla uygulanır. Güvenilir sunucu doğrulaması bulunmaz.

Doğrulama için npm test ve yerel Firebase emülatörlerinde node emulator-test.mjs çalıştır. Üretim derlemesini 127.0.0.1 üzerinde 4181 portunda sun. node civic-test.mjs iki tarayıcı oturumunu demo-ciykent emülatörüne bağlar. node monument-test.mjs örnek proje görünümünü oluşturur.

## 5.5 • Mahalleler

**Katmanlar → Mahalleler → Mahalle çiz** ile ad ver. Haritada sürükle veya iki karşı köşeye dokun ve onayla. Tek seçimde en fazla 4096 kare işaretleyebilirsin. **Düzenle** ile parça ekleyip çıkarabilir, adı değiştirebilir veya mahalleyi silebilirsin. Mahalleler çakışamaz. Uzaklaşınca adlar haritada görünür.

Mahalle karşılaştırmasında nüfus, mutluluk, işsizlik, günlük net gelir ve eğitim ile sağlık hizmetlerine ulaşan nüfusun yüzdesi gösterilir. Birden fazla kare kaplayan binalar ön cephedeki yerleştirme karesine göre tek mahalleye sayılır. Günlük gelir, bölgedeki vergilerden bakım giderleri çıkarılarak hesaplanır. Sınırlar mülkiyeti ve bütçeleri değiştirmez. Çevrimiçi şehirde yalnızca mahalleyi kuran oyuncu sınırlarını ve adını düzenleyebilir. Tek kişilik oyuna aktarılan mahalleleri yerel oyuncu yönetir.

Arayüz testi için üretim derlemesini 4181 portunda sunup ayrı terminalde `node ward-test.mjs` çalıştır.

## 5.6a • Yerinde yol genişletme

**Yol → Genişlet** sekmesinden hedef şerit sayısını seç. Tek bir yol karesine dokun veya bağlantılı bir kesimin üzerinde sürükle. Masaüstünde fareyi bıraktığında, dokunmatik ekranda **Onayla** düğmesine bastığında seçim uygulanır. **Geri al** son değişikliği ve ücretini geri verir.

| Mevcut yol | Hedef | Kare başına altın |
| --- | --- | ---: |
| Tek yön 1 | Tek yön 2 | 8 |
| Çift yön 1 + 1 | Çift yön 2 + 2 | 14 |
| Çift yön 1 + 1 | Çift yön 3 + 3 | 26 |
| Çift yön 2 + 2 | Çift yön 3 + 3 | 12 |

Hedef genişlikteki kareler ücretsiz geçilir. Mevcut yönler, bağlantılar ve sokak isimleri korunur. Yol aynı kareler içinde genişler. Köprüler, sabit giriş yolları, bağlantısız kesimler ve başkasının yolu seçime dahilse işlem iptal edilir. Çevrimiçi oyunda tüm oyuncular güncel sürümü açmalı.

Üretim derlemesini 127.0.0.1 üzerinde 4181 portunda sunarken `node widen-test.mjs` ile üç ekran boyutunda genişletme ve geri alma akışını dene.

## 5.6b • Üst geçitler

**Yol → Üst geçit → Yükselt** ile düz bir hat üzerinde 5–32 kare sürükle. 5–6 karelik geçitlerde her uçta iki, daha uzun geçitlerde üç kareyi yaklaşım ve rampaya ayır. Örneğin dokuz karelik bir çizginin tam ortasından başka bir yol geçebilir. Dokunmatik ekranda önizlemeyi **Onayla** ile tamamla.

- Yükseltme tek katlı ve çift yönlü 1 + 1 yollarda kullanılabilir. Boş araziye çizebilir veya kendi isimsiz düz yolunu yükseltebilirsin. Su geçişinde normal yolun otomatik köprü özelliğini kullan.
- İki uç zeminde kalır. Aradaki her kare için 40 altın ek ücret alınır. Yeni yol gereken her kareye 10 altın eklenir. Dokuz boş kare toplam 370 altına mal olur.
- **İndir** ile üst geçidi seçtiğinde hat zemine iner. Altındaki kendi 1 + 1 yolunla kavşak oluşur. Başkasının yoluna ve farklı şerit sayısına bu şekilde bağlanamazsın.
- **Sök** üst yolu ve rampaları kaldırır. Alttaki yollar ve iki uç yerinde kalır. İndirme ve sökme sırasında kaldırılan kısmın bedelinin yarısını geri alırsın.
- Binaların zeminde yol erişimi olmalı. Geçidin altına bina yerleştirilemez. Yükseltilmiş bölümden alttaki yola dönüş yapılamaz. Hizmet mesafesi rampalar dahil gerçek güzergâh boyunca sayılır.
- Çevrimiçi tüm oyuncular güncel sayfayı yüklemeli. Eski kayıtlar açılır. Yeni Firebase kuralı gerekmez.

Üretim derlemesini 127.0.0.1 üzerinde 4181 portunda sunarken `node lift-test.mjs` ile masaüstü ve iki mobil ekran yönünde yükseltme, indirme ve geri alma akışlarını dene.

## 5.6c • Tüneller

**Yol → Tünel → Tünel aç** ile iki uç arasında düz bir hat çiz. Başlangıç ve bitiş dahil 7–32 kare seç. İlk ve son kare boş veya sana ait çift yönlü 1 + 1 yol olabilir. Her iki uçtan sonraki ikişer kare giriş ve iniş için boş olmalı. Mobilde önizlemeyi **Onayla** ile tamamla.

- Tünel orta bölümde tepelerin, evlerin ve yolların altından geçer. Yüzeydeki yapılar yerinde kalır. Araçlar ve yayalar iki uçtan girip çıkar. Üstteki yola kendiliğinden kavşak açılmaz. Hizmetlerin yürüme mesafesi tüm hattı kapsar.
- **Katmanlar → Yer altı** görünümünde turuncu halkalar girişleri, mavi çizgiler bağlantıları gösterir. Alt etikete dokunarak kapatabilirsin. Tünel aracı açıkken de mevcut hatlar görünür.
- İki uç arasındaki her iç kare 76 altın tutar. Bu tutara 10 altın yol ve 66 altın kazı dahildir. Yeni açılan her uç için ayrıca 10 altın ödenir. Dokuz boş karede toplam bedel 552 altındır.
- **Yol → Tünel → Tüneli sök** ile kendi hattını seç. İki uç ve yüzeydeki yapılar kalır. İç karelerin bedelinin yarısı iade edilir. İşlem geri alınabilir.
- Bu sürüm tek yer altı katı ve düz 1 + 1 yolları destekler. Su, diğer tüneller ve viyadüklerle aynı kareden geçilemez. Bağımsız hatları yüzey yollarıyla bağlayabilirsin.

Çevrimiçi oyuncular güncel sayfayı yüklemeli. Firebase kuralları değişmedi. Üretim derlemesini 127.0.0.1 üzerinde 4181 portunda sunarken `node tunnel-test.mjs` ile inşa, yer altı görünümü, sökme ve geri alma adımlarını üç ekran boyutunda dene.

## 5.6d • Serbest yollar, virajlar ve dönel kavşaklar

**Yol** menüsünün üst sırasındaki araçlar çift yönlü 1 + 1 karayolları içindir. Masaüstünde sürükleyip bırak, dokunmatik ekranda **Onayla** ile tamamla.

- **Serbest açı** ile başlangıç ve bitiş karesini seç. Uçlar ızgaraya oturur. Aradaki asfalt her açıda düz çizilir. Birbirine bağlamak istediğin yolları ortak bir kareden geçir. İki çapraz yol karelerin arasında kesişirse araç işlemi durdurur.
- **Viraj** ile iki nokta arasında yumuşak bir yay çiz. Ters tarafa kıvırmak için karşı uçtan başla. İki araçta da tek çizimde yatay ve dikey uzaklık en fazla 128 kare olabilir. Yeni yol karesi 10 altındır. Su üzerinde otomatik köprü için standart yol aracını kullan.
- **Dönel kavşak** için 3×3 boş alanın veya kendine ait isimsiz 1 + 1 kavşağın ortasına dokun. Dört ana yönden yol bağlayabilirsin. Fıskiyenin çevresinde araçlar saat yönünün tersine ilerler. Yayalar iki yönde de yürür. Yeni kavşak 220 altındır. Dönüşümde kullanılan mevcut her yol karesi bedelden 10 altın düşürür. Yıkma aracı kavşağın tamamını kaldırır ve 110 altını iade eder.

Mevcut şehirler önceki bağlantılarını korur. Kayıt dönüştürmek veya Firebase kurallarını değiştirmek gerekmez. Ortak şehre girmeden önce herkes güncel sayfayı yüklemeli. Üretim derlemesini 127.0.0.1 üzerinde 4181 portunda sunarken `node alignment-test.mjs` ile üç ekran boyutunda araçları ve geri almayı sınayabilirsin.

## 5.6e • Bulvarlar ve araçsız yollar

**Yol → Yeni yol** menüsünden dört yeni yol tipi seçebilirsin.

| Yol | Kare başına bedel |
| --- | ---: |
| Refüjlü bulvar (2 + 2) | 32 |
| Ağaçlı cadde (1 + 1) | 18 |
| Bisiklet yolu | 8 |
| Yaya yolu | 6 |

**Genişlet** ile mevcut 1 + 1 yolu ağaçlı caddeye, 2 + 2 yolu refüjlü bulvara çevirmek kare başına 8 tutar.

Yaya ve bisiklet yolları evlere ve hizmetlere erişim sağlar. Otomobiller ve kamyonlar bu yolları kullanamaz. Bisikletlileri görmek için şehir ağına bağlı, en az iki kare uzunluğunda bir bisiklet yolu çiz. Tek karelik bir kavşağın karşısında rota devam ediyorsa bisikletliler düz geçer.

Tarayıcı testi için üretim derlemesini 127.0.0.1:4181 adresinde çalıştırıp ayrı terminalde `node ways-test.mjs` komutunu kullan. Test, /usr/bin/chromium ile masaüstünde ve iki mobil ekran yönünde menüyü, yol çizmeyi ve geri almayı sınar.

## 5.6f • Trafik ışıkları ve otoparklar

Şehir ağına bağlı, iki eksenden araç girişi olan standart T ve dört kollu kavşaklarda ışıklar kendiliğinden kurulur. Otomobiller ve taşınma kamyonları sarıda ve kırmızıda durur. Kavşağa girmiş araçlar geçişlerini tamamlar. Her eksene 3,8 saniye yeşil, 0,8 saniye sarı ve yön değişiminden önce 0,4 saniye ortak kırmızı ayrılır. Işıklar her cihazda yerel olarak çalışır. Dönel kavşaklar, rampalar ve serbest açılı bağlantılar bu sistemin dışında kalır.

**Yapılar → Kamu binaları → Sosyal ve ulaşım → Otopark** veya yapı aramasından Otopark seç. Araç yoluna cepheli 2×2 boş alan gerekir. Yapım bedeli 480, günlük bakım 8, yol ağı üzerinden erişim mesafesi 16 karedir. Erişebilen evlere %6 hizmet bonusu sağlar. Her yeni otopark için nüfus eşiği 32 artar. Park edilmiş araçlar modelin parçasıdır. Doluluk ve park yeri arama simüle edilmez.

Üretim derlemesini 127.0.0.1:4181 üzerinde sunup `node traffic-test.mjs` çalıştırarak üç ekran boyutunda otopark yerleştirme ve geri alma testini tekrarlayabilirsin. Işık döngüsü ve araçların durma davranışı `npm test` kapsamındadır.

## 5.6g • Otobüs hatları

**Yol → Otobüs hatları** menüsünden Gelincik, Deniz, Çınar veya Lavanta hattını seç. Her durak 65 altın tutar. İlk durağı araç yolunun yanındaki boş kareye, ikincisini aynı hattın ulaşabileceği başka bir yol karesinin yanına yerleştir. Durak otomatik olarak yola döner. Dekor menüsündeki Durak da aynı hat seçimini açar.

- Şehir ağına bağlı durakların arasında gidiş ve dönüş varsa sefer başlar. Her hat için bir otobüs çalışır. Duraklar eklenme sırasıyla gezilir ve son duraktan ilkine dönülür.
- Güzergâh, her iki durak arasında en az yol bağlantısı kullanan geçerli rotayı seçer. Tek yönlere ve ışıklara uyar. Yaya ve bisiklet yollarına girmez. Yol değişince hat tekrar hesaplanır.
- Durak yerleştirirken etkin güzergâh yeşil görünür. Hat panelinde durak sayısını, tur uzunluğunu, bekleyenleri ve araçtaki yolcu sayısını görebilirsin. Hat kesilirse paneldeki uyarıya göre yol bağlantısını veya yönünü kontrol et.
- Durakta otobüs 1,6 saniye bekler. Altı kişiye kadar yolcu alır ve onları sonraki durakta indirir. Sayılar günlük yürüyüş animasyonlarındaki küçük bir sakin grubunu temsil eder. Bilet geliri veya işletme gideri yoktur.
- Çevrimiçi şehirde oyuncular aynı hatlara durak ekleyebilir. Durakların konumu, sırası ve hat numarası kaydedilir. Otobüs konumu ve yolcu sayıları cihazda canlandırılır. Önceki sürümlerde yerleştirilen dekoratif durakları hatta katmak için kaldırıp hat seçerek yeniden yerleştir.

Tarayıcı testi için üretim derlemesini 127.0.0.1:4181 adresinde sun ve ayrı terminalde `node bus-test.mjs` çalıştır. Test üç ekran boyutunda ikinci durak inşasını, hat durumunu ve geri almayı kontrol eder.

## 5.6h • Tren ve tramvay

**Yol → Raylı sistem** menüsünde tren rayı kare başına 28, tramvay rayı 18 altındır. Tren istasyonu 320, tramvay durağı 140 altın tutar.

1. Bir ray türü seç ve boş kara karelerinde sürükle. Tek seferde en fazla 32 kare döşe. Aynı türde mevcut raydan devam edersen yalnız yeni karelerin bedeli alınır.
2. Aynı ray ağında iki farklı karenin yanına uygun istasyon veya durak koy. Yapı otomatik olarak raya döner. Menüde hat ve durak sayısını, bağlantı bekleyenleri ve sefer durumunu görürsün.
3. Birbirine kenardan değen aynı türdeki raylar birleşir. Her bağımsız ağda en az iki bağlı istasyon varsa bir araç çalışır. İstasyonlara eklenme sırasıyla en kısa ray yolu üzerinden gider, son duraktan aynı yolla geri döner. Bağlantıyı kesersen kalan ağlara göre seferler yeniden hesaplanır.

Raylar karayolu veya su üzerinden geçmez. Yol ağına bağlanmak gerekmez. Bu sürümde raylı ulaşımın yolcu, bilet veya işletme bütçesi hesabı yoktur. Raylar, istasyonlar ve sıraları kaydedilir. Anlık araç konumları her cihazda yerel olarak canlandırılır.

Üretim derlemesi 127.0.0.1:4181 üzerinde açıkken `node rail-test.mjs` ile üç ekran boyutunda ray çizimi, istasyon kurma, sefer durumu ve geri almayı sınayabilirsin. Araç hareketleri ve bağlantı kesintileri `npm test` kapsamındadır.

## 5.7 • Şehir hikâyesi ve Çiykent Postası

Sol üstteki şehir amblemine dokun. Rozette mevcut seviye yazar. Aynı ekrana üstteki bütçe panelinden de ulaşabilirsin.

- **Seviyeler** nüfus rekoruna göre kalıcı olarak açılır. Yerleşimden dünya şehrine eşikler 0, 8, 16, 32, 48, 64, 90, 120 ve 150 kişidir. Yeni şehirlerde konak 32, rezidans 48, konut kulesi 64 kişide açılır. Eski şehirlerde önceki konut eşikleri korunur. Önceden ulaşılan seviyeler için geriye dönük ödeme yapılmaz.
- **Görevler** sekmesinde üç kişisel ve üç ortak hedef bulunur. Süre sınırı yoktur. Yalnızca şehre bağlı yapılar sayılır. Üç ev ve %75 mutluluk hedefinde en az üç aktif ev ile şehir ortalaması birlikte aranır. Gün sonunda kişisel ödüller ilgili oyuncuya, ortak hedef ve seviye ödülleri o sırada şehre kayıtlı her oyuncuya bir kez ödenir. Ödüller vergi gelirinden ayrıdır. Eşikler ve tutarlar config.ts içindeki progression bölümündedir.
- **Gazete** şehir başlarken ilk baskıyı çıkarır. Ardından üç oyun gününde bir yayımlanır. Son altı baskı ve 21 günlük özet kayıtlıdır. Çiykent Postası gün sonlarındaki nüfus, mutluluk ve bağlı yapı sayılarını kullanır. Bir yapı türü önceki gün etkin değilken etkinleşirse günlükte görünür. Aynı gün yapılıp kaldırılan yapılar rapora girmez. Gazete çevrimdışı da hazırlanır.

Üretim derlemesini 127.0.0.1:4181 üzerinde çalıştır. `node story-test.mjs` masaüstü, dikey ve yatay mobil ekranlarda rozet, görev, gazete ve bütçeye geri dönüşü sınar. `npm test` kayıt aktarımını, eşikleri ve ödül hesaplarını denetler. `node emulator-test.mjs` iki oturumun aynı oyun gününü ilerletmesini ve yeniden katılımı da sınar. Bu test gerçek bir oyun günü bekler.

## 5.8 • Atmosfer

Her mevsim 6 oyun günü sürer. 24 gün sonra yeniden ilkbahar başlar. Kamera menüsündeki **Atmosfer** bölümünden yağmuru, yaz güneşini, sonbahar akşamını, karı veya geceyi seçebilirsin. **Şehir takvimi** otomatik geçişleri geri getirir. Bu seçim yalnızca senin görüntünü ve çevre seslerini etkiler. Kıyı, doğa ve şehir sesleri kamera konumuna göre karışır. Nota düğmesi tüm sesleri kapatır.

Yeni binaların hizmet ve gelirleri hemen başlar. İnşaat animasyonu normalde 4,1 saniye, düşük kalitede 2,6 saniye sürer. Cihazın hareketi azaltma ayarında animasyon atlanır. Hava efektleri düşük, orta ve yüksek kalitede sırasıyla en fazla 60, 240 ve 480 parçacık kullanır.

Arayüz testi için üretim derlemesini 127.0.0.1 adresinde 4181 numaralı portta sunarken ayrı terminalde `node atmosphere-test.mjs` çalıştır. Test Playwright ve Chromium kullanır.

## 6.0 • İlk mahallem

Çok oyunculu → Şehir kur ekranında **Klasik · Ortak arazi** düğmesine dokunup **Tatlı Rekabet · Mahalleli** seç. Şehri kur. Batı veya doğudan boş bir parsel seç, isim ver ve **Ücretsiz yerleş** düğmesine bas. Bu ekranı kapattıysan Çevrimiçi panelinden yeniden açabilirsin. Arkadaşın davette yalnızca takma adını girer ve oyuna katılınca kendi mahallesini seçer. Tüm oyuncular güncel sürümü kullanmalı.

Her oyuncunun bir adet 10×12 parsel hakkı var. On oyuncu için 12 seçenek bulunur. Seçim kalıcıdır. Beyaz sınır kendi mahalleni gösterir. İlk evi doğrudan ana yola bakan kenara koyabilir veya ana yoldan içeriye yol çizebilirsin. Hizmetler ve işletmeler mevcut yol erişimi kurallarına göre komşulara ulaşır. Mahalle istatistikleri Katmanlar menüsündedir. Özel parsellerde bağımsız arsa ve bina satışı kapalıdır. Hizmet anlaşmaları sürer. Ortak projeyi kendi alanında öner.

Rekabet odalarında mahalleler ana yoldan uzaklaşarak arkaya doğru büyür. Çevrimdışı kopyada kişisel inşa kısıtı kaldırılır.

Mevcut Firebase emülatörleri çalışırken `node boulevard-race.mjs` aynı parsel için yarış ve 10 oyuncuyla yeniden oynatma testi yapar. Üretim derlemesi 127.0.0.1 üzerinde 4181 portunda sunulurken `node boulevard-test.mjs` iki tarayıcı bağlamıyla katılımı, seçimleri ve yeniden bağlanmayı sınar. Denetimler mevcut RTDB olay defterinden istemcide yürütülür. Kurallar ve sunucu altyapısı değişmedi.

## 6.1 • Arka sınırdan büyüme

Tatlı Rekabet odalarında mahalle seçtikten sonra **Çevrimiçi → Arka sınıra git** düğmesine bas veya haritayı arka sınıra kaydır. Beyaz çizginin dışındaki **+** düğmesi fiyatı ve varsa su indirimini gösterir. **Alanı büyüt** ile kalıcı satın almayı onayla. Kamera yeni alanı gösterir. İlk genişlemede 120 kareden 168 kareye çıkarsın.

- Cephe 12 kare kalır. Her alım batıda batıya, doğuda doğuya 4 sıra ekler. Komşuların sınırı ve bütçesi değişmez.
- İlk üç taban fiyat 250, 400 ve 600 altındır. Sonrasında taban fiyat alım başına 200 artar. Su oranının %75’i kadar indirim en yakın altına yuvarlanır. Su kareleri alanın parçasıdır ve köprü kuralları geçerlidir.
- Yeni doğu parselleri ilk alımda 21. sütundan itibaren kesintisiz genişler. Eski kayıtlarda daha önce satın alınan alanların ve geçitlerin konumu korunur.
- 6.0 odaları desteklenir. Herkes güncel sürümü açmalı. Oyuncu ve şehir bilgileri mevcut Firebase olay defterinde tutulur. Yeni bir Firebase kuralı gerekmez.
- Yerel denetim için `npm test` ve `npm run build` çalıştır. Firebase emülatörleriyle `node boulevard-race.mjs` komutu satın almanın tekrarını da denetler. Derleme 127.0.0.1:4181 adresinde sunulurken `node rear-test.mjs` ile masaüstü, dikey ve yatay mobil akışlarını çalıştır.

## 6.2 • Mahalle ekonomisi

Tatlı Rekabet odasında günlük göstergeye dokun. **Mahallemin vergisi** ile kendi evlerinin ve işletmelerinin oranını seç. Komşularının vergi kararı sana uygulanmaz. Yeni oran günlük hesaplamaya, evlerin mutluluğuna ve gelişimine yansır. Ortak nüfus ve mutluluk şehir genelini gösterir. Eski odadaki son vergi, değiştirilene kadar herkese başlangıç değeri olur. Klasik odada vergi kararı hâlâ oda sahibindedir.

**Ortak hizmetler** bölümünde aktif, bakım gideri olan kamu yapılarının sahibi, hizmet alan oyuncu ve mahalleler, ev koordinatları ve günlük destek görünür. Aynı hizmet türü için ev başına en yakın yapı sayılır. Yol mesafeleri eşitse koordinat anahtarı belirleyicidir. Sözleşmeyle alınan uzak hizmet, normal erişim yoksa sayılır. Başka oyuncunun en az bir aktif evine hizmet veren özel kamu binasının bakımının yarısı yukarı yuvarlanarak sahibine ödenir. Her binaya günde en fazla bir ödeme yapılır. Bu destek oyun ekonomisinden gelir, Ortak Fon bakiyelerinden kesilmez.

Tüm çevrimiçi odalarda komşuya ait veya ortak bir binanın son dış bağlantısını kesen işlemler reddedilir. Önce ikinci bir güzergâh bağla. Tek kişilik oyunda kurallar değişmedi.

Olay defteri sürümü 25. Eski olaylar kendi kurallarıyla okunur. Birlikte oynayan herkes sayfayı yenilemeli. Firebase kuralları değişmedi. Yerel Firebase emülatörleri ve 127.0.0.1:4181 üzerinde üretim derlemesi açıkken `node municipal-test.mjs` ile iki komşu ve üçüncü oyuncunun bütçe ekranı sınanır.

## 6.3 • Çarşı

Tatlı Rekabet odasında üstteki gün göstergesine dokun ve **Mahalle bütçem → Çarşı** bölümünü aç. Yola bağlı işletmelerden seninkiler önce görünür. Her kartta işletmenin günlük müşteri sayısı, ulaşabildiği toplam talep, komşu mahallelerden gelenler, çalışan sayısı, rakipler ve gelir görünür. Rakipsiz gelir tahmini aynı personel, yerel tedarik oranı, fiyat, vergi ve seviyede, erişilebilen tüm talebi bu işletmenin aldığı varsayımıyla hesaplanır.

| Fiyat | Tercih ağırlığı | Gelir çarpanı |
|---|---:|---:|
| İndirim | ×1,75 | ×0,80 |
| Standart | ×1 | ×1 |
| Premium | ×0,55 | ×1,15 |

Fiyatı yalnızca sahibi değiştirebilir. Sonuç ekranda hemen görünür. Gün bittiğinde o anki değerlerle gelir ve ziyaretler kaydedilir. Her aktif evin her alışveriş kategorisinde nüfusu kadar günlük ziyareti vardır. Market ile AVM, kafe ile dondurmacı, pastane ve fırın, ayrıca restoran ile pizzacı ve hamburgerci kendi gruplarında yarışır. Kalan işletmeler kendi türleriyle yarışır. Aynı oyuncunun dükkânları da birbirine rakip olabilir.

Her ev için yol üzerinden ulaşılabilen işletmelerin tercih ağırlığı fiyat, personel doluluğu ve seviyeye göre artar, yol mesafesine göre azalır. Tam ziyaretler en büyük kalan yöntemiyle dağıtılır. Eşitlikte önce x sonra z koordinatı kullanılır. Müşteri hesabı simülasyondaki nüfusa dayanır. Sokaktaki görsel yayalar ayrı hareket eder.

İşletme 12 ziyarette ikinci seviyeye, 32 ek ziyarette üçüncü seviyeye çıkar. Her seviye taban gelire ve tercih ağırlığına %15 ekler. Başarılar mahallede toplam 50 ziyarette **Mahalle favorisi**, ilk üçüncü seviye işletmede **Usta esnaf** olarak açılır. Bunlar rozetlerdir. Ek para vermez.

Olay defteri sürümü 26. 6.2 ve önceki kayıtların geçmiş günleri eski kurallarıyla okunur. Yeni rekabet hesapları Tatlı Rekabet odalarında uygulanır. Her oyuncu sayfayı yenilemeli. Firebase kuralları değişmedi. Yerel Firebase emülatörleri ve 127.0.0.1:4181 üzerinde üretim derlemesiyle `node bazaar-test.mjs` bir fırın ve kafenin müşteri paylaşımını üç ekran boyutunda sınar.

## 6.4a • Mahalle rekabeti

Tüm oyuncuların sayfayı yenilemesi gerekir. Gez aracında başka bir mahalleye ait işletmeye dokun. Girişimi seçip ödemeyi ayrıca onayla. İstatistiklerdeki Olay günlüğü son 50 girişimi gösterir. Tek kişilik oyunda ve klasik ortak şehirlerde sabotaj yoktur.

- **Yangın** için kendi mahallende 40 sakin ve 3 aktif işletme gerekir. Yakındaki itfaiye veya kurtarma binası başarı şansını düşürür. Trafik, beş yol karesi içinde kalan yapıların ve sakinlerin oluşturduğu tahmini yüktür. Başarı halinde işletme iki oyun günü kapanır. Sahibi işletmeye dokunup yapım bedelinin %40’ını ödeyerek hemen açabilir. Beklerse kendiliğinden ücretsiz açılır.
- **Gürültülü etkinlik** için 2 aktif işletme ve hedefin yakınında en az bir aktif komşu evi gerekir. Sekiz yol karesi içindeki parklar ve bahçeler savunma sağlar. Başarı halinde hedef oyuncunun beş kare içindeki evlerinde mutluluk iki gün boyunca 20 puan azalır. Gürültü cezaları birikmez.
- Başarı olasılığı %15 ile %85 arasındadır. Temel fiyat yangında 300, etkinlikte 150. Ücret, temel fiyatın 1,5 eksi başarı olasılığı ile çarpılıp yuvarlanmasıyla bulunur. Her kabul edilen deneme ücreti tüketir ve tüm hedefler için 7 oyun günü bekleme başlatır. Hedef çevrimdışı olabilir. Süreler şehir günleriyle ilerler.
- Yakalanma olasılığı %20, 15 yol karesi içinde karakol varsa %65. İsim yalnızca yakalanınca başkalarına gösterilir. Bu gizlilik oyun arayüzüyle sınırlıdır. Oda kayıtlarında oyuncu kimlikleri bulunur.

RTDB kuralları değişmedi. Oyun Firebase saat farkıyla düzeltilmiş istemci zamanını komutla birlikte sabitler. RTDB kuralları bu zamanı sunucu saatine göre sınırlar. İstemciler aynı kayıttan sonucu hesaplar. Kurallar oyun mantığını ve çekilişi bağımsız doğrulamadığından değiştirilmiş istemcilere karşı güvenilir hakem garantisi yoktur.

Emülatörler ve 4181 portundaki yerel önizleme açıkken `node incident-test.mjs` ile paneli, `node incident-race.mjs` ile iki eşzamanlı istek ve yeniden bağlantıyı dene.

## 6.4b • Rekabet olayları

Gez modunda rakip işletmeye dokun. Üstteki simgeler ilgili karta götürür. Beş yeni olayın savunma öncesi başarı şansı %75. Karttaki puan kadar düşer. Yangın ve gürültü dahil bütün girişimler aynı 7 günlük bekleme süresini paylaşır.

| Olay ve temel fiyat | Açılma | Etki | Savunma |
|---|---|---|---|
| Mevsimsel hastalık · 420 | 80 sakin ve sağlık ocağı veya hastane | 3 gün hedef oyuncunun her evindeki çalışan sayısı %75’e iner, aşağı yuvarlanır. | 16 yol karesinde sağlık ocağı, 40 karede hastane. Kapasite nüfusa oranlanır. |
| Soğutucu arızası · 190 | 3 gıda işletmesi | Gıda işletmesi 1 gün müşterilerin yarısına hizmet verebilir. | İşletme seviyesi ve yakın işleyiciler |
| Teslimat karmaşası · 230 | Aynı zincirde üretici, işleyici ve mağaza | Zincire bağlı mağazada 1 gün teslimat ve yerel ürün bonusu durur. Satış geliri yarıya iner. | 40 yol karesinde aynı ürünü işleyen ek tesisler |
| Neon tabela krizi · 205 | 5 işletme | Tabela ve pencere aydınlatması kapanır. Günlük müşteri sayısı 1 gün %40 düşer. | İşletme seviyesi |
| Festival kapma · 340 | Tamamlanmış ortak projeye maddi katkı ve 1 işletme | 1 gün boyunca hedef oyuncunun işletme gelirleri %25 düşer, girişimi yapanınki %25 artar. | 25 yol karesinde müze, kütüphane ve sinema |

Festival etkisi her yönde bir kez uygulanır. Stok kaybı karşılanabilen müşteri sayısıyla, bakım ve tabela kalitesi işletme seviyesiyle modellenir. Olaylar kendiliğinden sona erer.

**Sen yokken** raporu yeniden girişte şehir panelinde çıkar. Aynı tarayıcıdaki son görülme kaydından itibaren sana yönelik girişimleri, sonuçları ve kalan süreyi gösterir. Son 50 şehir olayıyla sınırlıdır. Yerel depolama temizlenirse eski olaylar yeniden görünebilir. Firebase emülatörleri ve yerel önizleme açıkken `node away-test.mjs` bu akışı sınar.

## 6.5 • Diplomasi ve sigorta

Mahalle rekabeti açık şehirde parselini seç. Sol üstteki menüden **Diplomasi ve sigorta** bölümünü aç. Komşuyu ve teklif türünü seç. Teklifler 3 oyun günü açık kalır. Gönderen geri çekebilir, alıcı reddedebilir. Kabul anında arsa, işletme ve bütçe yeniden kontrol edilir.

- **Saldırmazlık** iki oyuncunun birbirine sabotaj yapmasını 7 gün engeller.
- **İttifak** 14 gün saldırmazlık sağlar. Üçüncü kişilerin başarı şansı 10 puan düşer. %15 alt sınırı korunur. Aynı anda tek müttefik mümkündür.
- **Arsa kiralama** için Gez ile kendi mahallende dış bağlantısı olan yolun kenarında boş bir kare seç. Teklif kabul edilince kiracı yeşil filiz işaretine tek karelik işletme kurabilir. Arsa sahibi günlük gelirden %25 pay alır. Kiracı boş arsayı bırakabilir. 14 gün sonunda boş arsa geri döner. İşletme varsa kiracı binayı kaldırana dek paylaşım sürer.
- **İşletme ortaklığı** için Gez ile kendi işletmeni seç. Yatırımcı 60 altın öder ve 14 gün boyunca günlük satış gelirinin %30’unu alır. Bu sırada işletme taşınamaz ve yıkılamaz. Kira ve ortaklık aynı karede birleşmez. Günlük paylar tam altına aşağı yuvarlanır.
- **Sabotaj sigortası** 60 altındır. 10 gün içinde sana karşı ilk başarılı sabotajda 120 altın ödenir ve sigorta biter. Olayın etkisi devam eder. Ödeme olay günlüğünde görülür.

Süreler şehir günleriyle ilerler. Tek kişilik dışa aktarıma sözleşmeler taşınmaz. Firebase kuralı değişmedi. Tüm oyuncular sayfayı yenilemeli. Emülatörler ve 127.0.0.1:4181 önizlemesi açıkken `node pact-test.mjs` ile teklif, ortaklık, sigorta ve yeniden bağlanma akışını sınayabilirsin.

## 6.6 • Mahalle uzmanlığı

Mahalle rekabeti açık bir şehirde kendine ait, dış yola bağlı evlerde en az 8 sakin olduğunda sol üst menüden **Mahalle uzmanlığı** bölümünü aç. İlk seçim ücretsizdir. Her oyuncu kendi uzmanlığını seçer. Birden çok oyuncu aynı alanı seçebilir.

| Uzmanlık | Temel avantaj | Dönüşüm | Özel bina faalken toplam avantaj |
|---|---|---|---|
| Bahçecilik | Evlerde +4 mutluluk | Park → Çiçek Serası, 360 altın | +8 mutluluk |
| Ticaret | İşletmelerde +%12 gelir | Fırın → Kapalı Çarşı, 420 altın | +%24 gelir |
| Bilim | Tam istihdamda +%10 konut vergisi | Kütüphane → Yıldız Gözlemevi, 500 altın | Tam istihdamda +%20 konut vergisi |

Seçimden sonra aynı bölümde kendi bağlı yapılarından birini seçip dönüşümü onayla. En az 8 sakin ve yeterli bütçe gerekir. Dönüşüm yapının adını, kapladığı alanı, temel hizmetini ve işletme seviyesini korur. Normal hizmetlerden yol mesafesine göre diğer mahalleler de yararlanabilir. Uzmanlık bonusu sahibinin yapılarına uygulanır. Bilim bonusu evdeki çalışma oranıyla orantılıdır. Ticaret bonusu kira ve ortaklık payından önce hesaplanır.

Aynı anda tek özel bina olabilir. Bağlantı koparsa veya özel binada bir olay sürüyorsa yalnız temel avantaj geçerlidir. Son seçimden 14 oyun günü sonra 150 altına uzmanlık değiştirilebilir. Özel bina eski hâline döner ve dönüşüm bedeli geri ödenmez. Tek kişilik kopyaya temel binalar aktarılır.

Tüm oyuncular sayfayı yenilemeli. Yeni Firebase kuralı gerekmez. RTDB ve Auth emülatörleri ile 127.0.0.1:4181 önizlemesi açıkken `node specialty-test.mjs` iki oyuncunun seçimlerini ve yeniden bağlantıyı sınar. `node model-test.mjs` üç modeli oyun çizim koduyla görüntüler.

## 6.7 • Belediye ve atık yönetimi

Mahalleli şehirlerde Gez aracıyla merkezdeki belediyeye dokun veya çevrimiçi panelinden belediyeyi aç. Kamera artık daha fazla uzaklaşır. Mevcut şehirlerde tüm oyuncuların sayfayı yenilemesi önerilir. Firebase kuralları değişmedi.

- Kurucu ilk gün belediye başkanıdır. Otomatik seçim yoktur. İki veya daha fazla mahalle olduğunda her mahalle sahibi belediyeden **Başkan değişimi talep et** ile oylama açabilir. Her mahalle bir oy verir. Salt çoğunluk hemen kazanır. Bir oyun günü sonunda en çok oyu alan kazanır. Eşitlikte veya oy verilmezse başkan değişmez. Oylama sırasında mevcut başkan çalışmaya devam eder.
- Belediyeli şehirlerde ilk iki gün yeni atık oluşmaz. Üçüncü günden itibaren üretim önceki hızın yarısıdır. Bir binada en az iki birim biriktiğinde uyarı görünür.
- Belediye kasası 900 ile başlar. Nüfusa göre günlük destek ve gönüllü katkı alır. Meclis yedi günlük yeşil alan desteğini (+6 mutluluk) veya geri dönüşümü (%40 daha az yeni atık) oylayabilir.
- Başkan kuzey veya güneyde 1.200 birim kapasiteli bir atık sahası kurar (500). Her kamyon (180) günde 24 birim toplar. Filo en çok 20 araçtır. Bulvardaki araçlar görseldir. Toplama en çok atık biriken adreslerden başlar. Haritadaki çöp kutusuna dokunarak Belediye → Atık yönetimi bölümünü açabilirsin. Saha %80 dolduğunda bu bölümde uyarı çıkar. Dolunca kamyonlar durur. Başkan 500 altın karşılığında diğer bölgede yeni saha kurduğunda eski saha boşaltılıp kaldırılır. Filo ve henüz toplanmayan sokak atıkları korunur. Eski kayıtlardaki sahalar güncellemeden sonra sıfır dolulukla başlar. Birikmiş her 10 birim atık yukarı yuvarlanarak mutluluğu bir puan düşürür. Kayıp 15 puanla sınırlıdır.

Arayüz testi için Firebase Auth ve Realtime Database emülatörlerini çalıştır. Derlemeden sonra ayrı terminalde `python3 -m http.server 4181 --directory dist` ve ardından `node government-test.mjs` kullan.

## 6.7.1 • Oyun arayüzü

- Gez modunda bir yapı seç. Masaüstünde solda, dikey telefonda altta açılan kartın Ayrıntılar bölümünde ihtiyaçları ve hizmet bilgilerini bulabilirsin. Kartı × ile kapatabilirsin.
- Rakip işletmede müşteri, günlük kazanç ve çalışan sayıları görünür. Sabotaj seçenekleri ayrı açılır ve girişim için ayrıca onay gerekir. Rekabet açıkken kendi faal işletmenin fiyatlarını Ayrıntılar üzerinden değiştirebilirsin.
- Yapılar menüsünde Kilidi açık filtresi nüfus koşulu karşılanmış seçenekleri gösterir. Bütçeyi ve olay günlüğünü üstteki şehir göstergelerinden açabilirsin.
- Çevrimiçi menüsünde Şehir sekmesi mahalle ve belediye yönetimini, Oyuncular davet ve bütçeleri, Fon para transferini, Kayıt ise kopyalama ve ayrılma işlemlerini içerir.

Arayüz testi için 6.7 bölümündeki yerel sunucuyu ve emülatörleri kullanarak `node incident-test.mjs` ve `node family-test.mjs` çalıştır.

## 6.7.2 • Sokakta gezinti, ekonomi ve mobil çizim

Kamera menüsünden **Sokakta gez** seçeneğini aç. Seçili noktaya veya ekran merkezine en yakın yolda başlarsın. Bilgisayarda WASD, telefonda yön düğmeleri ile yürü. Bakış yönü için sürükle. Esc veya Haritaya dön düğmesi üstten görünüme döndürür.

- Otomatik aydınlatmada 2 dakika 30 saniye gündüz, 2 dakika 30 saniye gece yaşanır. On iki oyun günü bir saattir. Solo otomatik kayıt gün içindeki ilerlemeyi saklar. Oda geçmişi 28. komut sürümüyle yeni fiyatlara geçer. Aynı odadaki tüm oyuncular sayfayı yenilemeli.
- Başlangıç bütçesi 2.000, küçük ev 100 altındır. İşletmeler en az 850, üretim yapıları en az 1.600, kişisel kamu yapıları en az 1.100 altına mal olur.
- Atık sahası yönetilen şehirlerde birikim büyüdükçe daha fazla evde turuncu çöp işareti görünür. Gösterge toplam birikimin evlere dağıtılmış temsili görünümüdür. Kamyonlar tek tek kapıya uğramaz.
- Telefonda kayıtlı bir tercih yoksa düşük kaliteyle başlanır. Arazi ve binalar kamera dönerken yeniden üretimi azaltacak şekilde çevrede tutulur. Görsel yolculuklar vergi süresinden bağımsızdır.

Derleme sonrası 4181 numaralı yerel sunucuda `node walk-test.mjs`, `node timer-test.mjs` ve `node rotation-test.mjs 4181` ile gezinti, saat ve büyük şehirde dönüş testlerini çalıştırabilirsin. Testler Chromium kullanır. Sonuçlar cihaz ve grafik sürücüsüne bağlıdır.

## 6.8 • Gerçekçi yollar, canlı şehir ve akıcı çevrimiçi oyun

- Yollar ve kavşaklar tek parça yüzey olarak üretilir (`street-mesh.ts`, `street-material.ts`). Bordürler köşelerde kavisle döner, kaldırımlar kesilmez, yaya geçitleri ve durma çizgileri kavşağın biçimine uyar. Döner kavşak, köprü, yaya ve bisiklet yolları eski modellerini kullanır.
- Güneş gün içinde yer değiştirir, gölge alanı görünen bölgeye göre daralır. Ağaçlar yaprak kümelerinden oluşur.
- Trafik, hava ve inşaat, işletim sisteminin hareketi azalt ayarından bağımsız çalışır. Bu ayar yalnızca arayüz geçişlerini etkiler.
- Çevrimiçi hamleler doğrulandıktan sonra hemen gösterilir, sunucu reddederse geri alınır. Art arda yapılan hamleler sıraya girer.
- Yeni çevrimiçi şehirler 29. defter sürümüyle ve ikinci ekonomiyle kurulur. Eski odalar eski fiyatlarıyla sürer. Yeni sürümde kurulan odaya eski sürümden katılmak desteklenmez.
- İkinci ekonomide ilk işletmeler daha ucuzdur, her yol karesi günde 0,5 bakım ister ve hizmetlerin gelir etkisi daha düşüktür. Tek kişilik şehirlerin tümü bu ekonomiyi kullanır.
- Yeni tek kişilik şehirlerde beş adımlık bir başlangıç kartı görünür.

### 6.9 · Serbest yol, deneme şehri ve gerçek yüzeyler

- Serbest araç farenin izini izler. Çizgi yumuşatılır, binaların önüne oturur, yakındaki yolsuz binalara yanaşır, kestiği yollarla kavşak kurar. Shift düz çizer. Su üstünde köprüye döner. Çevrim içi odalarda da çalışır.
- Binalar yol olmadan kurulabilir. Yol bağlanınca çalışmaya başlar.
- Yeni şehir 25.000 ile başlar. Deneme şehri 1.000.000 para, açık yapı listesi ve 50 karelik arazi verir. Eski kayıt ve odaların kuralları değişmez (yeni odalar kayıt sürümü 30).
- Çatı, duvar, çim, ağaç ve araçlar CC0 kaynaklardan yenilendi (ASSET-MANIFEST.md).

### 7.0 · İmar, yeni arayüz ve mutluluk ipuçları

- **İmar** (kısayol 3) ile bina dikmek yerine bölge boyarsın. Konutta 6, ticarette 3, ofiste 3, sanayide 3 tür vardır. Fırça (1, 3, 5 kare), alan ve yol boyu doldurma ile boyanır.
- İmarlı kareler yola bağlanınca ve talep varsa kendiliğinden yapılaşır. Yapıyı özel girişim kurar, belediye parası harcanmaz. Alt çubuktaki dört gösterge talebi verir.
- Yoğun türler nüfus eşiğine ulaşınca yapılaşır. Çevrimiçi şehirde bir oyuncu başkasının imarını değiştiremez.
- Elle yapı koymak için imar rafındaki **Özel yapı** düğmelerini kullan.
- Fareyi evin veya alt çubuktaki mutluluğun üstünde tutunca neyin kaç puan kazandıracağı görünür (`advice.ts`).
- Arayüz `skin.css` içinde yeniden kuruldu. Bir kuralda `translate` her zaman `transform` satırından sonra yazılmalıdır, yoksa CSS küçültücü onu siler (`style-order.test.mjs`).
- `zones` kaydındaki sıra numaraları değiştirilmez, yeni türler sona eklenir (`zoning.ts`).

### 7.1 · Oyuncu alanları, ortak bütçe ve imarda en az alan

- Çevrimiçi şehir 10×10 karelere bölünür (`estate.ts`). Her oyuncu girince bir kareyi ücretsiz seçer, sonrakiler 1.000, 2.000… tutar, en fazla 9 kare alınır. Sahibi izin vermeden kimse orada yapı, yol, arazi veya imar işlemi yapamaz.
- İzin, ana menüdeki **Şehir** sayfasından kişi kişi verilir ve geri alınır. İzinli oyuncu senin yapını yıkamaz. Alan sahibi kendi karesindeki her yapıyı kaldırabilir, iade yapının sahibine gider.
- Kareler arasındaki şeritler ve boş kareler ortak alandır. Buraya yalnızca yol ve kamu binası yapılır, parası ortak bütçeden çıkar. Ortak bütçe 30.000 ile başlar, her gün oyuncuların kazancının %10'u kadar artar ve bağış alır. Ortak yapıyı yapan oyuncu veya şehrin kurucusu kaldırabilir.
- Eski odalar, yeni sürümle ilk girişte `estate/start` olayıyla bu düzene geçer. Her kare orada en çok yapısı olan oyuncuya verilir.
- İmar yalnızca bina sığan yerlere boyanır. Boşta kalacak kareler çizerken kırmızı görünür.

### 7.2 · Daha serin ekran kartı, yeni su ve menü

- Ayarlar → **Ekran kartı**: Tasarruf (30 kare), Dengeli (oynarken 60, haritaya dokunulmadığında 30) ve Tam hız (60). Pencere arka plandayken 20 kareye iner.
- Gökyüzü en son ve yalnızca göründüğü yerde çizilir (`horizon.ts`). Temas gölgesi dörtte bir pikselde hesaplanır (`daylight.ts`). Yakın çamların yaprakları seyreltilip büyütülür (`thin.ts`).
- Kart zorlanırsa çözünürlük küçük adımlarla düşer, rahatlayınca geri çıkar (`gpu-meter.ts`, `nextScale`).
- Nehir (`water.ts`) ve gemiler (`boats.ts`) yeniden yapıldı. Ana menü ve ayarların stilleri `finish.css` içinde.

## Büyük şehirlerde kamera performansı

1. **Bölge yükleme ve etiketler.** Önce kamera merkezine yakın bölgeleri hazırla. Bir karede yaklaşık 4 ms boyunca yeni bölge işi başlat, kalanları sonraki karelere bırak. Tek bölge bu süreyi aşabilir. Görüşten çıkan son 12 bölgeyi tekrar kullanım için sakla. Etiketlerin konumunu yalnızca görüş çevresinde güncelle.
2. **Arazi.** Kamera bölge sınırını geçerken arazi ve bitki üretimini ölç. Hareket yönünde önceden hazırla, tek karede toplu üretim ve silmeyi önle.
3. **Çizim.** Uzak modeller, gölgeler ve araçlarda ayrıntı seviyelerini ayarla. Yakın planla uzak plan arasında gidip gelirken model değişimlerini ve çizim çağrılarını ölç.
4. **Simülasyon.** Gün geçişi, inşaat ve eşzamanlı oyuncu işlemlerinde tam şehir hesaplarını ölç. Önce değişen verileri güncelle, ağır hesapları oyun kurallarının deterministik kalmasını sağlayarak ayır.
5. **Dayanıklılık.** Aynı kamera rotasını farklı şehir boyutlarında tekrarla. Gerçek cihazlarda kare sürelerinin yüzde 95 ve 99 değerlerini, 50 ms üzerindeki kareleri ve bellek artışını izle. Hedef mobilde 30 ve bilgisayarda 60 FPS.

İlk aşamanın karşılaştırmasını Node 24 ile `node camera-bench.mjs` çalıştırarak tekrarlayabilirsin. Test 10.000 parçalık yapay şehirde iki ekran oranı için kaydırma ve dönüş yapar. İlk yüklemeyi ayrı ölçer. Sonuçlar milisaniye cinsinden yalnızca bölge modellerini hazırlayan işlemci kodunu kapsar. GPU çizimi, simülasyon, arazi ve arayüz süreleri dahil değildir.

İkinci aşamayı Chromium ve Playwright ile `CHROME=/usr/bin/chromium node terrain-bench.mjs` komutuyla ölçebilirsin. Test, 390×844 ve 1280×720 boyutlarında aynı nehirli arazide 400 kamera adımı uygular. İlk yüklemeyi dışarıda tutar. Ölçüm sadece arazi ve bitki modellerini hazırlayan işlemci süresini kapsar. Sonrasında uzak konuma atlamayı, yerinde dönüşü ve ızgara yüksekliğini denetler.

Kamera ilerlerken görüş alanı dışında her güncellemede en fazla bir yeni arazi parçası hazırlanır. Hızlı yakınlaştırma ve konum atlamalarında görünür zemini eksiksiz tutmak için aynı karede birden fazla parça üretilebilir. Bu durumlarda ve mevsim değişimlerinde kısa gecikmeler hâlâ mümkündür.

Üçüncü aşamanın geometri ölçümünü `node detail-bench.mjs` ile çalıştırabilirsin. Test aynı sahnenin yakın, orta ve uzak modellerindeki üçgenleri sayar. Gölge sütunu gölge oluşturabilen modelleri sayar. Araç ve yayalar ayrı bir sahnede karşılaştırılır. Bu ölçümler GPU süresi veya FPS tahmini değildir. Gerçek oyunda kamera dışındaki araçlar ve yayalar hareket etmeyi sürdürür. Kamera geri geldiğinde bulundukları güncel konumda çizilirler.

Dördüncü aşamada `node economy-bench.mjs` aynı 1.081 parçalık şehirde tek ev inşasını, fon denetimini, gün geçişini ve sekiz oyuncunun günlük hesaplarını ölçer. İki ısınma turundan sonra yedi işlemin ortanca süresini milisaniye olarak ve sonuçların karşılaştırılması için bir özet değerini yazdırır. `hudDay` mevcut bütçe raporunun hazır olduğu tek oyunculu gün geçişidir. `day` hazır raporsuz aynı işlemdir. Bu süreler grafik, ağ ve disk işlemlerini kapsamaz.

Odaya ilk girişte en az 16 kayıt varsa tarayıcı geçmişi ayrı bir Web Worker içinde işler. Worker kullanılamazsa komut sırasını koruyarak yaklaşık 6 ms aralıklarla tarayıcıya kontrol verir. Tek bir komut bu süreyi aşabilir. Canlı komutlar ve günlük hesaplar ana iş parçacığında kalır. Firebase kuralı değişmez. `CHROME=/usr/bin/chromium node history-ui-test.mjs` iki ekran boyutunda yapay oda geçmişini hem Worker ile hem de Worker kapalıyken yükler, sonuçları doğrudan hesapla karşılaştırır. Canlı veritabanına yazmaz.

### 5. aşama — Kamera ve bellek stres testi

`node --expose-gc stress.mjs` komutu 10.000 ve 160.000 parçalık sentetik yol ve konut haritalarında aynı rotayı 390×844 ve 1280×720 görüş alanlarıyla üçer kez döner. İlk tur ısınma içindir. Diğer iki turda 362 adımın bölge hazırlama sürelerini milisaniye olarak raporlar. p95 ve p99 sırasıyla adımların %95 ve %99'unun altında kaldığı sürelerdir. over50, 50 ms'yi geçen adım sayısıdır. Her turun sonunda bekleyen işler bitirilir ve görünen modellerin geometri verileri karşılaştırılır.

mb dizisindeki her çift, o turun sonunda çöp toplama sonrasındaki JavaScript yığını ve ArrayBuffer belleğini MiB olarak gösterir. Tamponların serbest bırakılması gecikebilir. Bu test oyun simülasyonunu, arayüzü, GPU belleğini veya ekrana çizim süresini ölçmez. Gerçek cihazda kare hızını ayrıca ölçmek gerekir.

### 6. aşama — Bina ve yol geometrisi için Web Worker

Kamera hareketinde yeni bölgelerin yol yüzeyleri, bina dönüşümleri ve renkleri ayrı bir Worker içinde hesaplanır. Three.js sahnesi, paylaşılan modeller, dokular ve tabelalar ana iş parçacığında kalır. Worker'a yalnızca ilgili bölge, komşuları ve gerekli bağlantılar gönderilir. Tamamlanan sayısal dizilerin bellek sahipliği doğrudan tarayıcıya aktarılır.

En fazla dört bölge aynı anda sırada veya teslim edilmeyi bekliyor olabilir. Şehir ya da ayrıntı seviyesi değiştiğinde eski sonuçlar atılır. Worker yüklenemezse, mesaj hatası oluşursa veya 10 saniye boyunca yanıt gelmezse oyun aynı model üretimini ana iş parçacığında sürdürür. Hızlı kamera sıçramalarında yeni bölgeler aşamalı görünebilir.

Üretim paketini oluşturduktan sonra `node geometry-ui-test.mjs` ile 160.000 parçalık sentetik şehirde Chromium karşılaştırmasını çalıştır. Test üç ayrıntı seviyesinde görünür geometri ve örnek verilerini karşılaştırır, bekleyen bir yol işlemini geçersiz kılar ve mesaj hatasından dönüşü denetler. timings dizisinde her konum için sırasıyla Worker açık ve kapalı toplam ana iş parçacığı süreleri (ms) yer alır. Arka planda geçen bekleme, GPU çizimi ve gerçek kare hızı bu ölçüme dahil değildir.
