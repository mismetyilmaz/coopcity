# Çiykent • Söğüt Vadisi

Aşama 2 / 5. 41 × 41 karelik vadiyi keşfet ve bir kare seçerek türünü ve koordinatlarını incele. Şehri kurmaya 3.000 parayla başla. Sayfayı yenileyince şehir sıfırlanır. Vergiler ve nüfus üçüncü aşamada, kayıt ve ortak oyun dördüncü aşamada eklenecek.

## İlk sokağını kur

1. Yol aracını seç. Düz çayırda sürükle. Önce yatay, ardından dikey giden rota mevcut yollarla birleşir. Yeni yol karesi 10 tutar.
2. Ev aracını seç. Yolla kenar paylaşan düz bir kareye küçük ev koy. Fiyatı 100. R veya döndürme düğmesiyle yönünü değiştir.
3. Köprü aracını seçip nehirde bir kare seç. İki kıyı arasındaki su karelerinin tanesi 40 tutar. Girişlere sonradan yol bağlayabilirsin.
4. Masaüstünde sol tuşu bırakınca, mobilde Onayla düğmesine dokununca işlem uygulanır. Kırmızı önizleme geçersiz konumu veya yıkılacak alanı gösterir. Esc ya da İptal ile Gez moduna dön.
5. Yık aracı ücretin yarısını iade eder. Bir evin son yol bağlantısı korunur. Köprü tek parça kaldırılır. Geri al son başarılı işlemi ve para değişimini bir kez tersine çevirir.

## Yerelde çalıştırma

Node.js 24 ve WebGL 2 destekli bir tarayıcı kullan. Proje kökünde sırasıyla `npm ci` ve `npm run dev` çalıştır. Terminalde görünen adresi aç.

- Masaüstünde WASD veya sol sürükleme ile gezin. Sağ sürükleme döndürür, tekerlek yakınlığı değiştirir. Sol tık kare seçer, Esc seçimi kaldırır.
- Telefonda tek parmakla kaydır, iki parmakla yakınlaştır ve döndür. Dokunarak kare seç.
- Izgara düğmesi kareleri gösterir. Sağdaki hedef düğmesi kamerayı sıfırlar.

## Test

`npm test` komut ve arazi testlerini çalıştırır. `npm run build` TypeScript denetimi yapar ve dist klasörünü üretir.
Ardından `npx vite preview --host 127.0.0.1` çalışırken ikinci terminalden kamera için `node browser.mjs`, inşa için `node build-test.mjs` çalıştır. Test 4173 portunu ve /usr/bin/chromium yolunu kullanır. Başka bir Chromium için CHROME ortam değişkenine çalıştırılabilir dosyanın yolunu ver. Test üç ekran görüntüsünü proje köküne yazar.

## GitHub Pages

1. Proje kökünü, gizli .github klasörü dahil, GitHub deponun köküne gönder.
2. Settings → Pages → Build and deployment → Source bölümünden GitHub Actions seç.
3. Actions → Çiykent Pages → Run workflow ile yayınlamak istediğin dalı çalıştır.
4. İş tamamlandığında Settings → Pages adresini aç. Sonraki sürümler için iş akışını yeniden başlat.

Derleme göreli dosya yolları kullanır. Böylece depo adı URL içinde bulunabilir. GitHub Pages yalnızca statik istemciyi sunar. Bu sürüm Firebase kullanmaz. Dördüncü aşamada Colyseus oda sunucusu için ayrı Node.js barındırma ve Firebase ile kalıcı kayıt seçeneği değerlendirilecek. Sunucu anahtarlarını istemciye koyma.

## Kod düzeni

world.ts saf arazi sorgusunu ve yerel komutları, terrain.ts örneklenmiş 3B modelleri, main.ts girdi ve sahneyi, tr.ts arayüz metinlerini içerir. Kamera ve seçim kişiseldir. city.ts şehir komutlarını doğrulayıp uygular. config.ts fiyatları, buildings.ts yapıların örneklenmiş modellerini içerir.
