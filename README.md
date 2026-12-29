# Çiykent • Söğüt Vadisi

Aşama 4 / 5. Tek kişilik oyun tarayıcıda çalışır ve yenilenince sıfırlanır. Çevrimiçi şehirler Firebase projesinde otomatik kaydedilir.

## Çevrimiçi şehir

Sol üstte **Çevrimiçi** düğmesine bas. Oyuncu ve şehir adını yazıp **Şehir kur** seçeneğini kullan. **Daveti kopyala** ile aldığın bağlantıyı arkadaşlarınla paylaş. Bağlantıya sahip herkes bir isim seçip katılabilir. Bağlantıyı herkese açık paylaşma. İstersen Katıl alanına bağlantının tamamını veya city parametresindeki kodu yazabilirsin.

- 10 ayrı oyuncu kimliğine kadar yer ayrılır. Aynı tarayıcı profili ve site adresi aynı anonim Firebase kimliğini kullanır. Çevrimdışı oyuncunun bütçesi, yapıları ve yeri saklanır. Site verilerini silmek, gizli pencereyi kapatmak veya cihaz değiştirmek eski kimliğe erişimi kaybettirebilir. Hesap kurtarma yoktur.
- Her oyuncu 3.000 parayla başlar. Yola bağlı konut ve işyerlerinden gelen vergi ve aktif kamu binalarının bakımı sahibine aittir. Hizmet etkileri, harita, nüfus ve kilitler ortaktır. Vergi oranını kurucu değiştirir. Arazi genişletme bedelini satın alan öder.
- Bina, yol veya köprüyü sahibi yıkabilir. Geri alma şehirdeki en son düzenlemeyi yapan kişiye açıktır. Gez modunda kare seçerek sahibini görebilirsin.
- Şehir adına dokunarak bütçeleri ve son 50 sohbet veya transfer kaydını gör. **Ortak Fon kur** ile 300 paraya binayı yerleştir. Dış bağlantılı bir yolun yanında olmalı. Binaya veya şehir adına dokunarak alıcı ve tutar seç. Para doğrudan iki oyuncu arasında taşınır. Binanın sahibi ayrıca onay vermez.
- İşaretle düğmesi haritada bir noktayı geçici olarak vurgular. Diğer oyuncuların imleç etiketi seçili aracı gösterir. Oyun açıkken sunucu her 30 saniyede bir gün hesaplar. Uzun süre kimse oynamazsa geri dönüşte en fazla bir gün işlenir.

## Firebase kurulumu

Yeni ve bu oyuna özel bir Firebase projesi kullan. Aşağıdaki dağıtım varsayılan Firestore veritabanının kurallarını değiştirir. Mevcut başka bir uygulamayla paylaşılan projeye doğrudan yükleme.

1. [Firebase konsolunda](https://console.firebase.google.com/) proje aç. Cloud Functions için Blaze planı gerekir. Bütçe uyarısı tanımla. Uyarılar harcamayı otomatik durdurmaz. Gerçek zamanlı okumalar, imleç yazımları ve fonksiyon çağrıları kullanım ücreti oluşturabilir.
2. Authentication → Sign-in method → Anonymous seçeneğini etkinleştir. Authentication → Settings → Authorized domains listesine `mismetyilmaz.github.io` ekle.
3. Firestore Database altında varsayılan `(default)` veritabanını Native modda ve üretim kurallarıyla oluştur. Functions bölgesi `europe-west1` olduğu için yakın bir Avrupa konumu seç.
4. Bilgisayarda Node.js 22.13+ veya 24 ile projenin tamamını indir. Terminalde package.json ve firebase.json dosyalarının olduğu kökte çalış. Aşağıdaki PROJE_KIMLIGI yerine Firebase Project ID değerini yaz. Google hesabınla oturum açtıktan sonra proje kimliğini kontrol et.

```sh
npm ci
npm --prefix functions ci
npx firebase-tools login
npx firebase-tools deploy --project PROJE_KIMLIGI --only firestore:rules,functions:city
```

Dağıtım öncesinde `npm run server` ortak komut kodunu ve fonksiyonu functions/index.cjs dosyasına derler. İlk dağıtımda Google Cloud servislerinin etkinleşmesi birkaç dakika sürebilir. Projede fonksiyon adı city olmalı.

5. Firebase → Proje ayarları → Uygulamalarım altında bir web uygulaması ekle. Hosting gerekli değil. Web SDK yapılandırmasından dört değeri [docs/firebase-config.json](docs/firebase-config.json) dosyasına yaz ve main dalına kaydet. Dosya geçerli JSON olmalı.

```json
{
  "apiKey": "WEB_API_KEY",
  "authDomain": "PROJE_KIMLIGI.firebaseapp.com",
  "projectId": "PROJE_KIMLIGI",
  "appId": "WEB_APP_ID"
}
```

GitHub Pages bu dosyayı çalışma anında okur. Bir sonraki derlemede ayarların korunması için aynı değerleri [public/firebase-config.json](public/firebase-config.json) dosyasına da yaz. Yalnızca web yapılandırması paylaşılır. Servis hesabı, özel anahtar, erişim belirteci veya Admin SDK dosyası ekleme.

6. Pages güncellenince oyunu açıp şehir kur. Daveti farklı bir tarayıcı profilinde açarak ikinci oyuncuyu doğrula. Yapılandırma boş kalırsa tek kişilik oyun kullanılabilir.

## Sunucu ve yerel test

Bu sürümde sunucu otoritesi Firebase Cloud Functions ve Firestore işlemlerinde. Firebase Authentication kimliği sunucudan alınır. İstemci şehir verisine doğrudan yazamaz. Üyeler kendi geçici imleç belgelerini güncelleyebilir. Oda durumu tek Firestore belgesindedir ve belge sınırı 1 MiB'dir. Küçük arkadaş grupları için tasarlandı. Herkese açık büyük bir dağıtım öncesinde App Check, istek sınırlandırma ve kullanım izlemesi kur.

`npm ci`, `npm --prefix functions ci`, `npm run server` ve `npm run build` komutlarından sonra Java 21 kurulu bir ortamda ayrı terminallerde çalıştır.

```sh
npx firebase-tools emulators:start --project demo-ciykent --only auth,functions,firestore
npx vite preview --host 127.0.0.1
```

Sonra `npm test`, `node emulator-test.mjs` ve `node coop-test.mjs` çalıştır. Son test /usr/bin/chromium kullanır. Test web yapılandırmasını tarayıcıda geçici olarak değiştirir ve demo-ciykent projesinde yerel emülatörlere bağlanır. Üretim projesine bağlanmaz.

## Arazi sınırı ve genişleme

Sol üstteki Arazim düğmesinde açık renkli kare senin alanın, nokta kameranın odağıdır. Oyun haritasında sınırın dışı gölgelidir. Arazim düğmesine basarak vadiyi tepeden incele. Krem çizgi mevcut sınırı, sarı şerit bir sonraki genişlemeyi gösterir. Şehre dön ile önceki kamera konumuna dönersin.

| Alan | Ücretsiz açılış | Erken satın alma |
|---|---:|---:|
| 29 × 29 | Başlangıç | — |
| 35 × 35 | 16 kişi | 500 |
| 41 × 41 | 40 kişi | 1.000 |

Alanı büyüt düğmesi gösterilen tutarı kasadan düşer. Geri al son satın almayı iptal eder. Nüfusla açılmış bir alan kapanmaz. Arazi almak yapıların nüfus hedeflerini değiştirmez.

## İlk sokağını kur

1. Yol menüsünden şerit sayısını ve yönü seç. Şehir girişi tabelasının önünden merkeze doğru sürükle. Viraj veya Dik dönüş seçeneğini kullan. İlk yönde en az bir kare ilerle, sonra bırakmadan yana sürükle. Her sürükleme bir dönüş yapar. U şeklinde yol için uçtan ikinci kez sürükle. Standart çift yönlü yolun karesi 10 tutar.
2. Ev aracını seç. Yolla kenar paylaşan bir kareye küçük ev koy. Fiyatı 100. R veya döndürme düğmesiyle yönünü değiştir.
3. Köprü aracını seçip nehirde bir kare seç. İki kıyı arasındaki su karelerinin tanesi 40 tutar. Girişlere sonradan yol bağlayabilirsin.
4. Masaüstünde sol tuşu bırakınca, mobilde Onayla düğmesine dokununca işlem uygulanır. Kırmızı önizleme geçersiz konumu veya yıkılacak alanı gösterir. Esc ya da İptal ile Gez moduna dön.
5. Yık aracı ücretin yarısını iade eder. Bir yapının son yol bağlantısı korunur. Köprü tek parça kaldırılır. Geri al son başarılı işlemi ve para değişimini bir kez tersine çevirir.

## Yollar ve arazi

Şehir girişinde yan yana iki yol vardır. Oklar giriş ve çıkış yönlerini gösterir. Tek yönlü yolu sürüklediğin yönde çizersin. Tek karede R veya ekrandaki ok ile yönü değiştir. Yol türü yeni karelere uygulanır. Yaya ve araç hareketleri görseldir. Araçlar tek yönleri izler. Trafik yoğunluğu ve çarpışma hesabı yapılmaz. Evler ve hizmetler için girişe fiziksel yol bağlantısı yeterlidir. Cihazda hareket azaltma açıksa araçlar ve yayalar sabit görünür.

| Yol | Kare başına |
|---|---:|
| Çift yön · 1 + 1 | 10 |
| Tek yön · 1 şerit | 6 |
| Tek yön · 2 şerit | 14 |
| Çift yön · 2 + 2 | 24 |
| Çift yön · 3 + 3 | 36 |

Yollar tepe eğimine otomatik oturur. Yapılar düz bir temel üzerine kurulur. Yol menüsündeki Tepeyi düzleştir aracı seçilen noktanın çevresini 20 karşılığında alçaltır. Tesviye geri alınabilir. Su üzerinde köprü gerekir. Arazi yüzeyi kesintisizdir. Yerleştirme karelerini görmek için Izgara düğmesini kullan.

## İsim verme

Gez modunda bir binanın tabanını, yol karesini veya köprüyü seç. Bilgi kutusundaki **İsim ver** düğmesine bas. En fazla 40 karakterle tam adı yazıp **Kaydet** düğmesine dokun. Örneğin Yıldız Apartmanı, Güneş İlkokulu veya İnci Köprüsü yazabilirsin. İsim değiştirmek ve kaldırmak ücretsizdir. Son işlemini geri alabilirsin.

- Bir köprünün tüm kareleri aynı adı taşır. Evler seviye atladığında adları korunur.
- Sokak adı aynı doğrultuda kesintisiz devam eden yol boyunca uygulanır. Kavşaklarda doğu–batı ve kuzey–güney ayrı isimler alabilir. Yönün yanındaki sayı seçilen uzunluğu kare olarak gösterir. Dönüşten sonraki kol ayrı isim alır.
- Gez modunda isimler haritada görünür. Birbirine çok yakın etiketlerin bazıları gizlenir. İlgili kareyi seçtiğinde tam adı bilgi kutusunda görebilirsin.
- Bu sürümde isimler de şehir gibi oturum boyunca tutulur.

## Şehir girişi ve doluluk

Haritanın dışında iki yönde uzanan otoyol, dört rampayla başlangıç arazisinin doğu sınırına bağlanır. Otoyoldaki araçlar ve şehir içi hareket ayrı görsel döngülerdir. Şehirde ve otoyolda trafik sağdan akar. Dış şeritlerden ayrılan rampalar, şehir sınırında iki şeritli giriş ve çıkışa bağlanır. Yamaçta asfalt, çizgiler ve kaldırımlar arazi yüksekliğini birlikte izler. Otoyoldan gelen iki ayrı tek yönlü yol ücretsizdir ve korunur. Tabelanın önünden uzatabilir veya yanına sokak bağlayabilirsin. Yalnızca ortak kenarı olan yollar birleşir. Nehrin iki kıyısı köprüyle bağlanır. Binalar, çapraz kareler ve yan yana iki köprünün korkulukları geçiş sağlamaz.

Bağımsız bir sokak ve yanına yapılar kurabilirsin. Dışarıya yol yoksa ünlem görünür. Gez modunda yapının tabanına dokunarak durumunu kontrol et. Bağlantı yokken evler nüfus ve vergi üretmez, seviye atlamaz. Kamu yapılarının hizmeti ve bakım gideri durur. Bir yol veya köprü yıkıldığında alternatif güzergâh varsa mahalle çalışmaya devam eder. Yeniden bağlantı kurduğunda doluluk ve hizmet anında geri döner. Kazanılan bina seviyeleri ve açılmış alanlar korunur.

## Kasabanı büyüt

İki küçük ev ve bir park iyi bir başlangıçtır. Yapılar düğmesi Evler, Kamu binaları ve İşyerleri sekmelerini açar. Kamu yapılarının kartlarında sırasıyla bakım, bonus ve yarıçap gösterilir. Yerleştirmeden önce görünen çember, kare merkezleri arasındaki kuş uçuşu mesafeyi kullanır. Gez modunda bir evin tabanına dokunarak seviyesini, mutluluğunu, bonusunu ve vergisini incele.

Üstteki gün ve nüfus düğmesi bütçeyi açar. Her 30 saniyede bir konut ve işyeri vergileri toplanır, toplam en yakın tam sayıya yuvarlanır ve bakım düşülür. Kasa sıfırın altına inmez. Gelir yoksa yıkım iadesiyle tekrar inşa edebilirsin. Vergi değişiklikleri de geri alınabilir.

### Evler

| Yapı | Nüfus hedefi | Fiyat | Günlük vergi veya bakım | Bonus | Yarıçap |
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

| Yapı | Nüfus hedefi | Fiyat | Günlük vergi veya bakım | Bonus | Yarıçap |
|---|---:|---:|---:|---:|---:|
Park | 0 | 250 | −5 | %10 | 3
Anaokulu | 4 | 380 | −12 | %11 | 3
Zabıta merkezi | 6 | 470 | −14 | %12 | 4
Botanik bahçesi | 6 | 450 | −14 | %13 | 4
Diş kliniği | 10 | 550 | −18 | %13 | 4
Karakol | 12 | 680 | −23 | %16 | 5
Yüzme havuzu | 12 | 580 | −18 | %14 | 4
İlkokul | 12 | 800 | −30 | %20 | 5
Spor salonu | 14 | 650 | −20 | %16 | 5
Ambulans merkezi | 16 | 660 | −21 | %15 | 5
Kütüphane | 16 | 600 | −20 | %15 | 4
Ortaokul | 18 | 950 | −34 | %21 | 5
Tiyatro | 20 | 820 | −25 | %18 | 5
İtfaiye | 20 | 700 | −25 | %15 | 4
Arama kurtarma | 22 | 790 | −26 | %17 | 5
Sağlık ocağı | 24 | 900 | −35 | %20 | 5
Lise | 26 | 1150 | −40 | %22 | 6
Müze | 26 | 940 | −30 | %20 | 6
Hastane | 40 | 1550 | −52 | %26 | 7
Üniversite | 52 | 1900 | −60 | %28 | 8

### İşyerleri

| Yapı | Nüfus hedefi | Fiyat | Günlük vergi veya bakım | Bonus | Yarıçap |
|---|---:|---:|---:|---:|---:|
Market | 0 | 180 | +16 | — | —
Çiçekçi | 0 | 120 | +12 | — | —
Kafe | 0 | 160 | +16 | — | —
Fırın | 0 | 180 | +18 | — | —
Kuaför | 0 | 160 | +16 | — | —
Eczane | 4 | 230 | +22 | — | —
Dondurmacı | 4 | 140 | +14 | — | —
Bisikletçi | 4 | 200 | +19 | — | —
Kitapçı | 6 | 240 | +22 | — | —
Oyuncakçı | 6 | 220 | +20 | — | —
Pastane | 6 | 240 | +23 | — | —
Giyim mağazası | 8 | 330 | +30 | — | —
Pizzacı | 8 | 260 | +25 | — | —
Burgerci | 8 | 280 | +27 | — | —
Veteriner | 8 | 320 | +29 | — | —
Restoran | 10 | 350 | +34 | — | —
Fitness merkezi | 12 | 390 | +36 | — | —
Elektronik mağazası | 16 | 500 | +46 | — | —
Mobilyacı | 16 | 480 | +44 | — | —
Sinema | 24 | 720 | +66 | — | —
Banka | 28 | 800 | +74 | — | —
Otel | 32 | 960 | +89 | — | —
Ofis kulesi | 40 | 1200 | +110 | — | —
AVM | 48 | 1450 | +130 | — | —

- Konutların nüfus kapasitesi türe ve seviyeye bağlıdır. En yüksek nüfus 16 ve 40 olduğunda merkezdeki 29 × 29 alan önce 35 × 35, sonra 41 × 41 olur. Ulaşılan hedefler oturum boyunca açık kalır.
- Hizmet bonusları tür başına bir kez uygulanır. Toplam bonus en fazla %75 olur. Mutluluk 60 puandan başlar ve bonus kadar puan artar. Düşük vergi ×0,8 ve +10 puan, normal ×1 ve yüksek ×1,25 ve −20 puan getirir.
- Hizmet alan ve en az %70 mutlu olan evler iki ardışık gün sonunda bir seviye yükselir. Üç seviyenin nüfus ve vergi çarpanları 1, 1,5 ve 2 olur. Yeni seviye bir sonraki günün vergisini etkiler.

## Yerelde çalıştırma

Node.js 24 ve WebGL 2 destekli bir tarayıcı kullan. Proje kökünde sırasıyla `npm ci` ve `npm run dev` çalıştır. Terminalde görünen adresi aç.

- Masaüstünde WASD veya sol sürükleme ile gezin. Sağ sürükleme döndürür, tekerlek yakınlığı değiştirir. Sol tık kare seçer, Esc seçimi kaldırır.
- Telefonda tek parmakla kaydır, iki parmakla yakınlaştır ve döndür. Dokunarak kare seç.
- Izgara düğmesi kareleri gösterir. Sağdaki hedef düğmesi kamerayı sıfırlar.

## Test

`npm test` komut ve arazi testlerini çalıştırır. `npm run build` TypeScript denetimi yapar ve dist klasörünü üretir.
Ardından `npx vite preview --host 127.0.0.1` çalışırken ikinci terminalden yeni menüler için `node update-test.mjs`, tesviye ve hareket için `node hill-test.mjs`, isimler için `node names-test.mjs`, arazi için `node land-test.mjs`, bağlantı testi için `node network-test.mjs`, kamera için `node browser.mjs`, inşa ve kontrollü gün geçişleri için `node build-test.mjs`, gerçek zamanlayıcı için `node timer-test.mjs` çalıştır. Test 4173 portunu ve /usr/bin/chromium yolunu kullanır. Başka bir Chromium için CHROME ortam değişkenine çalıştırılabilir dosyanın yolunu ver. Test üç ekran görüntüsünü proje köküne yazar.

## GitHub Pages

1. Yayın ZIP dosyasını aç. İçindeki docs klasörünü deponun köküne yükle. docs/index.html ve docs/assets aynı düzeyde olmalı.
2. Settings → Pages → Build and deployment → Source altında Deploy from a branch seç. Ana dalı ve /docs klasörünü seçip Save ile kaydet.
3. Yayın tamamlanınca Pages adresini aç. Sonraki sürümlerde docs içeriğini birlikte güncelle. Kaynak kodun kökündeki index.html geliştirme içindir.
4. Kaynaktan yeniden üretmek için `npm ci` ve `npm run build` çalıştırıp dist içeriğini docs içine kopyala. Alternatif olarak Source ayarını GitHub Actions yapıp paketteki .github/workflows/pages.yml üzerinden Çiykent Pages iş akışını elle çalıştırabilirsin.

Derleme göreli dosya yolları kullanır. Böylece depo adı URL içinde bulunabilir. GitHub Pages yalnızca statik istemciyi sunar.
## Kod düzeni

world.ts saf arazi sorgusunu ve yerel komutları, terrain.ts örneklenmiş 3B modelleri, main.ts girdi ve sahneyi, tr.ts arayüz metinlerini içerir. Kamera ve seçim kişiseldir. network.ts dış bağlantıdan erişilebilen yolları ve yapıları hesaplar. city.ts şehir komutlarını doğrulayıp uygular. economy.ts günlük hesapları, config.ts denge değerlerini, buildings.ts yapıların örneklenmiş modellerini içerir.
