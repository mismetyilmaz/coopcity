# Çiykent görsel varlık dökümü

## Kıyıpark

Yeni şehir arması ve araç ikonları `public/city.svg` ile `command.ts` içinde çizildi. Ana menünün `public/vista-evening.jpg` arka planı Çiykent oyun içi görüntüsünden alındı. Kıyıpark haritası `node riverside.mjs` komutuyla yeniden oluşturulabilir. Taşıtlar, yaya gövdeleri ve ağaç dalları çalışma sırasında geometriden üretilir.

## Yeni dış kaynaklar

Aşağıdaki indirilen modeller, HDR ve yüzeyler [Poly Haven CC0](https://polyhaven.com/license) kapsamındadır. Oyun çalışırken bu kaynaklara ağ isteği gönderilmez. Kaynak dosyalar 1K sürümünden alınmış, oyun için dönüştürülmüş ve public/district içine yerleştirilmiştir. Her dosyanın kaynak bağlantısı ve boyutu asset-manifest.json içinde de bulunur.

| Yerel ad | Kaynak | Kullanım ve dönüşüm |
|---|---|---|
| modular_urban_apartments_facade.glb | [Modular Urban Apartments Facade](https://polyhaven.com/a/modular_urban_apartments_facade) | Kapı, büyük ve küçük pencere. Seçilen parçalar sadeleştirildi. Pencerelerde günün saatine bağlı cam kullanılıyor. |
| modular_factory_facade.glb, brick_* | [Modular Factory Facade](https://polyhaven.com/a/modular_factory_facade) | Vitrin, yükleme girişi ve uzun pencere. Tuğla seti ayrıca konut ve ticaret cephelerinde kullanılıyor. |
| fire_hydrant.glb | [Fire Hydrant](https://polyhaven.com/a/fire_hydrant) | Gövde ve üç kapak. Zincir ve ikinci varyant çıkarıldı. |
| fir.glb, fir-canopy.webp | [Fir Tree 01](https://polyhaven.com/a/fir_tree_01) | C varyantı. Yakında 11.280 üçgenli model ve tam modelin tarayıcıda üretilen dallı görünümü birlikte çiziliyor. |
| asphalt_02_* | [Asphalt 02](https://polyhaven.com/a/asphalt_02) | Düz yollarda dünya koordinatlarında asfalt. |
| concrete_pavement_* | [Concrete Pavement](https://polyhaven.com/a/concrete_pavement) | Kaldırım ve bordür. |
| aerial_grass_rock_* | [Aerial Grass Rock](https://polyhaven.com/a/aerial_grass_rock) | Ana arazi ve mevsim renklendirmesi. |
| gravelly_sand_* | [Gravelly Sand](https://polyhaven.com/a/gravelly_sand) | Kıyıda mesafe ile karıştırılan kum rengi. |
| stone_* | [Rock Boulder Dry](https://polyhaven.com/a/rock_boulder_dry) | Kıyı kayaları için PBR doku seti. |
| sky.hdr | [Kloppenheim 06 Pure Sky](https://polyhaven.com/a/kloppenheim_06_puresky) | Çevre ışığı, malzeme yansımaları ve yaya kamerasında gökyüzü. |

GLB paketleme sırasında glTF Transform ve meshoptimizer kullanıldı. JPEG ve WebP boyutlandırması Sharp ile yapıldı. Yüzey setlerinde diff renk, nor_gl OpenGL normal haritası, arm ise sırasıyla ortam gölgelemesi, pürüzlülük ve metalik değeri taşır. Dış model paketleri bütün bina değildir. Yerleşim, parsel kütlesi, çatı, balkon, ekipman, yollar ve karakter hareketleri oyun koduyla oluşturulur.

## Yerel içerik ve kapsam

- public/catalog.webp oyun modellerinden alınmış küçük resim atlasıdır. public/port.webp Yolçatı oyun kamerasından alınmıştır. public/yolcati.json yerel deneme haritasıdır.
- public/city.svg ve coin.otf yerel simge çizimleridir. Yüzey gürültüsü, kiremit, su dalgası, araçlar, duraklar ve trafik lambaları proje kodundan üretilir.
- public/linden.webp ve public/spruce.webp dosya adları uyumluluk için korunmuştur. İçerikleri [Tree Small 02](https://polyhaven.com/a/tree_small_02) ve [Pine Sapling Small](https://polyhaven.com/a/pine_sapling_small) CC0 modellerini farklı açılarla birleştirip saydam zemine çizerek üretilen yeni görsellerdir. public/field.webp ise [Aerial Grass Rock](https://polyhaven.com/a/aerial_grass_rock) kaynaklı 512 piksel sürümdür. Önceki üç görsel bu dalın çalışma ağacında kullanılmıyor.
- Referans oyunların model, arayüz resmi, sesi ve müziği dağıtıma dahil edilmedi. [ambientCG](https://docs.ambientcg.com/license/), [Kenney](https://kenney.nl/assets), [Quaternius](https://quaternius.com/faq.html) ve [Sketchfab](https://sketchfab.com/licenses) kaynakları değerlendirme aşamasında kaldı. Bu kaynaklardan içerik pakete eklenmedi.

## İkinci görsel güncelleme

- public/district/facades.png bu proje için OpenAI görsel üretim aracıyla oluşturulan bir cephe atlasıdır. Dört bölüm taş, tuğla, cam ve sıva yüzeyleri içerir. Bu dosya Poly Haven dış kaynak listesine dahil değildir.
- blocks.ts bina kütlelerini ve gece pencerelerini, fleet-model.ts üç araç gövdesini, foliage.ts yakın ağaçların yaprak kümelerini tanımlar. public/catalog.webp yeni bina modellerinden tekrar çizildi.

## Üçüncü görsel güncelleme

| Yerel ad | Kaynak (CC0) | Kullanım ve dönüşüm |
|---|---|---|
| fleet.glb | [Low Poly Car 3D](https://opengameart.org/content/low-poly-car-3d), [3D Bus (ajanhallinta)](https://opengameart.org/content/3d-bus) | Kupe, minibüs, hatchback, kamyonet ve otobüs gövdeleri. Ölçek, renk kanalı ve normaller yeniden üretildi, tekerlekler proje için çizildi. |
| clay_roof_tiles_02_diff.webp | [Clay Roof Tiles 02](https://polyhaven.com/a/clay_roof_tiles_02) | Sıcak renkli çatılar |
| roof_slates_03_diff.webp | [Roof Slates 03](https://polyhaven.com/a/roof_slates_03) | Diğer eğimli çatılar |
| concrete_wall_008_diff.webp | [Concrete Wall 008](https://polyhaven.com/a/concrete_wall_008) | Duvar ve cephelerde doku, leke ve kabartma |
| leafy_grass_diff.webp | [Leafy Grass](https://polyhaven.com/a/leafy_grass) | Yakın plan çim |
| leaf-spray.webp | [Island Tree 01](https://polyhaven.com/a/island_tree_01) | Tek yapraklardan birleştirilen dal görünümü |
| bark_diff.webp | [Jacaranda Tree](https://polyhaven.com/a/jacaranda_tree) | Ağaç gövdesi |
