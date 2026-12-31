(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ma={title:`Çiykent`,dryLand:`Yapının tamamı karada olmalı`,mute:`Müziği ve efektleri kapat`,unmute:`Müziği ve efektleri aç`,needs:`Eksik hizmetler`,complete:`Temel ihtiyaçlar karşılandı`,shops:`Eksik işyerleri`,region:`Söğüt Vadisi`,chatButton:`Sohbet`,help:`Kontroller`,left:`Sola döndür`,right:`Sağa döndür`,home:`Merkezle`,plus:`Yaklaş`,minus:`Uzaklaş`,water:`Nehir`,hill:`Tepe`,land:`Çayır`,close:`Tamam`,hint:`Bir kare seçerek araziyi incele`,desktop:`WASD ile gezin. Sağ tuşu basılı tutup sürükleyerek döndürün. Fare tekerleğiyle yakınlaşın. Sol tıkla kare seçin, Esc ile seçimi kaldırın.`,mobile:`Tek parmakla kaydırın. İki parmağınızı açıp kapatarak yakınlaşın veya uzaklaşın. İki parmağınızı çevirerek döndürün. Bir kareye dokunarak araziyi inceleyin.`},W={plaza:`Şehir meydanı`,commons:`Büyük park`,stadium:`Stadyum`,station:`Tren garı`,airport:`Havalimanı`,decor:`Dekor`,grade:`Tesviye`,cabin:`Dağ evi`,bungalow:`Bungalov`,stone:`Taş ev`,terrace:`Sıra ev`,duplex:`Dubleks`,villa:`Bahçeli villa`,mansion:`Konak`,loft:`Loft daireler`,studio:`Stüdyo blok`,residence:`Rezidans`,tower:`Konut kulesi`,chalet:`Alp evi`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,nursery:`Anaokulu`,hospital:`Hastane`,dental:`Diş kliniği`,ambulance:`Ambulans merkezi`,police:`Karakol`,rescue:`Arama kurtarma`,guard:`Zabıta merkezi`,garden:`Botanik bahçesi`,sports:`Spor salonu`,museum:`Müze`,theatre:`Tiyatro`,parking:`Otopark`,pool:`Yüzme havuzu`,wheat:`Buğday tarlası`,mill:`Un değirmeni`,pasture:`Süt çiftliği`,dairy:`Mandıra`,orchard:`Meyve bahçesi`,juice:`Meyve suyu tesisi`,cotton:`Pamuk tarlası`,textile:`Dokuma atölyesi`,timber:`Oduncu kampı`,sawmill:`Kereste fabrikası`,market:`Market`,pharmacy:`Eczane`,mall:`AVM`,fashion:`Giyim mağazası`,book:`Kitapçı`,flower:`Çiçekçi`,tech:`Elektronik mağazası`,furniture:`Mobilyacı`,toy:`Oyuncakçı`,cafe:`Kafe`,restaurant:`Restoran`,bakery:`Fırın`,ice:`Dondurmacı`,pizza:`Pizzacı`,patisserie:`Pastane`,burger:`Burgerci`,barber:`Kuaför`,hotel:`Otel`,cinema:`Sinema`,bank:`Banka`,gym:`Fitness merkezi`,vet:`Veteriner`,bike:`Bisikletçi`,office:`Ofis kulesi`,entry:`Şehir girişi korunuyor`,gate:`Şehir girişi`,isolated:`Dış bağlantı yok`,emptyHome:`Boş ev`,closed:`Hizmet kapalı`,linked:`Bağlı`,catalog:`Yapılar`,family:`Aile evi`,flats:`Apartman`,park:`Park`,clinic:`Sağlık ocağı`,fire:`İtfaiye`,library:`Kütüphane`,fund:`Ortak Fon`,school:`İlkokul`,locked:`Nüfus hedefi gerekli`,motorway:`Otoyol koridoru · Kavşaktan uzakta alt geçit için yol çiz`,privateLot:`Yalnızca kendi mahallene inşa edebilirsin`,area:`İnşa alanının dışında`,move:`Gez`,road:`Yol`,house:`Ev`,bridge:`Köprü`,remove:`Yık`,undo:`Geri al`,turn:`Döndür`,ok:`Onayla`,cancel:`İptal`,bounds:`Harita dışında`,flat:`Yolu iki kıyı arasında düz çiz`,river:`Nehri seç`,already:`Burada tepe yok`,shore:`Köprü girişini boş bırak`,liftLength:`Düz bir hat üzerinde 7–32 kare seç`,liftBusy:`Burada başka bir geçiş var`,circleSpace:`3×3 boş alan veya isimsiz 1 + 1 kavşak seç`,traceSpace:`Yolu binalardan ve diğer hatlardan uzaklaştır`,traceLength:`İki farklı nokta seç · En fazla 128 kare`,traceWater:`Su geçişi için standart yolu kullan`,tunnelPick:`Tünel ağzını veya hattını seç`,tunnelMouth:`Her iki uçta girişten sonraki iki kareyi boş bırak`,tunnelWater:`Tüneli karada çiz`,liftRamp:`Alt yolu iki uçtan en az 3 kare uzakta tut`,liftStreet:`İsimsiz çift yönlü 1 + 1 yol seç`,liftPick:`Üst geçide veya rampasına dokun`,roadOnly:`Yalnızca mevcut kara yollarını seç`,roadOwner:`Yalnızca kendi yolunu genişletebilirsin`,roadGap:`Seçilen yollar birbirine bağlı değil`,pathUpgrade:`Yaya ve bisiklet yolları genişletilemez`,roadDirection:`Tek ve çift yönlü yolları ayrı genişlet`,roadNarrow:`Daha geniş bir yol türü seç`,roadSame:`Yol zaten bu genişlikte`,occupied:`Kare dolu`,access:`Yapı yola bitişik olmalı`,empty:`Yıkılacak yapı yok`,funds:`Para yetersiz`,same:`Burada yol var`,tips:{decor:`Dekor seç`,grade:`Tepeyi düzleştir`,road:`Giriş yolunu uzat`,bridge:`Nehirde bir kare seç`,house:`Yol kenarını seç`,remove:`Yapı seç · %50 iade`},instructions:`Şehir girişinden yol çiz. Bağlantısı kopan evler boşalır ve kamu hizmetleri durur. Yeşil yollar hizmetin yaya erişimini gösterir. Giriş için yola komşu bir kare seç. Arsa ölçüsünde ilk sayı yol boyunca genişliği, ikincisi derinliği gösterir. Yolu bir kıyıdan diğerine çizerek köprü kur. Sınırdaki + ile alanı genişlet. Binalar yola döner. Gez modunda eve dokunarak eksikleri gör. Aynı yapıdan yenisini açmak için nüfusu artır. Dokunmatik ekranda Onayla ile işlemi tamamla.`},hd={day:`Gün`,catalog:`Yapılar`,budget:`Şehir bütçesi`,population:`Nüfus`,level:`Sv.`,tax:`Vergi`,fees:`Bakım`,net:`Günlük fark`,happy:`Mutluluk`,next:`Sonraki hedef`,people:`kişi`,radius:`yol karesi`,zone:`İnşa alanı`,low:`Düşük`,normal:`Normal`,high:`Yüksek`,growth:`Mutluluk %35 ile başlar. Ev vergisinin tahsil edilen payı 😢 %10 · 😟 %20 · 😐 %50 · 🙂 %70 · 😄 %100. Park +35 puan sağlar. Evler iki gün boyunca en az %70 mutluluk ve hizmetle gelişir.`,rate:`Vergi oranı`,max:`Tüm yapılar açık`,up:`Ev gelişti`,unlocked:`Yeni yapı`,daily:`Günlük`,range:`Etki`,seconds:`sn`},Sd={west:`Batı`,east:`Doğu`,north:`Kuzey`,south:`Güney`,rows:`sıra`,zero:`Ücretsiz`,owned:`Şehir sınırı`,buy:`Alanı büyüt`,free:`kişide ücretsiz`,full:`Tüm vadi senin`,close:`Şehre dön`,added:`Yeni alan açıldı`,preview:`Sarı çizgi yeni sınırı gösterir.`,outside:`Sınır dışında`,inside:`Şehir içinde`,undo:`Geri al`},i={add:`İsim ver`,edit:`İsmi değiştir`,save:`Kaydet`,clear:`İsmi kaldır`,invalid:`En fazla 40 karakter kullan. < ve > işaretleri kullanılamaz.`,x:`Doğu – Batı`,z:`Kuzey – Güney`,road:`Sokak`,bridge:`Köprü`,examples:{decor:`Lale`,cabin:`Dağ evi`,bungalow:`Bungalov`,stone:`Taş ev`,terrace:`Sıra ev`,duplex:`Dubleks`,villa:`Bahçeli villa`,mansion:`Konak`,loft:`Loft daireler`,studio:`Stüdyo blok`,residence:`Rezidans`,tower:`Konut kulesi`,chalet:`Alp evi`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,nursery:`Anaokulu`,hospital:`Hastane`,dental:`Diş kliniği`,ambulance:`Ambulans merkezi`,police:`Karakol`,rescue:`Arama kurtarma`,guard:`Zabıta merkezi`,garden:`Botanik bahçesi`,sports:`Spor salonu`,museum:`Müze`,theatre:`Tiyatro`,parking:`Otopark`,pool:`Yüzme havuzu`,wheat:`Buğday tarlası`,mill:`Un değirmeni`,pasture:`Süt çiftliği`,dairy:`Mandıra`,orchard:`Meyve bahçesi`,juice:`Meyve suyu tesisi`,cotton:`Pamuk tarlası`,textile:`Dokuma atölyesi`,timber:`Oduncu kampı`,sawmill:`Kereste fabrikası`,market:`Market`,pharmacy:`Eczane`,mall:`AVM`,fashion:`Giyim mağazası`,book:`Kitapçı`,flower:`Çiçekçi`,tech:`Elektronik mağazası`,furniture:`Mobilyacı`,toy:`Oyuncakçı`,cafe:`Kafe`,restaurant:`Restoran`,bakery:`Fırın`,ice:`Dondurmacı`,pizza:`Pizzacı`,patisserie:`Pastane`,burger:`Burgerci`,barber:`Kuaför`,hotel:`Otel`,cinema:`Sinema`,bank:`Banka`,gym:`Fitness merkezi`,vet:`Veteriner`,bike:`Bisikletçi`,office:`Ofis kulesi`,house:`Menekşe Evi`,family:`Çınar Konağı`,flats:`Yıldız Apartmanı`,school:`Güneş İlkokulu`,clinic:`Umut Hastanesi`,library:`Çınar Kütüphanesi`,fund:`Ortak Fon Merkezi`,fire:`Vadi İtfaiyesi`,plaza:`Şehir meydanı`,commons:`Büyük park`,stadium:`Stadyum`,station:`Tren garı`,airport:`Havalimanı`,park:`Lale Parkı`,road:`Papatya Sokağı`,bridge:`Deniz Köprüsü`},hint:`Gez modunda bir yapı, köprü veya yol seçip İsim ver düğmesine dokun.`},a={homes:`Evler`,public:`Kamu binaları`,shops:`İşyerleri`,education:`Eğitim`,health:`Sağlık`,safety:`Güvenlik`,culture:`Sosyal ve ulaşım`,production:`Üretim`,retail:`Mağazalar`,food:`Yeme içme`,other:`Hizmetler`,free:`Serbest açı`,arc:`Viraj`,circle:`Dönel kavşak`,alignHint:`1 + 1 · İki uç arasında sürükle`,tunnel:`Tünel`,bore:`Tünel aç`,unbore:`Tüneli sök`,tunnelHint:`7–32 kare düz çiz. İki uçta girişten sonraki ikişer kare boş olmalı. Orta bölüm tepelerin, yapıların ve yolların altından geçebilir.`,underground:`Yer altı`,portals:`Turuncu halkalar tünel ağızları`,emptyTunnel:`Henüz tünel yok`,tunnelRate:`İç kare başına`,fly:`Üst geçit`,raise:`Yükselt`,lower:`İndir`,dismantle:`Sök`,liftHint:`Düz bir hat çiz. İki uçta üçer kare rampa için ayrılır. İndirince alttaki yol kavşağa dönüşür. Sökünce alt yol ve iki uç kalır.`,liftRate:`Ek ücret / kare`,newRoad:`Yeni yol`,widen:`Genişlet`,widenHint:`Kendi yolunun üzerinde sürükle. Fiyat farkı önizlemede görünür. 1 + 1 yolu ağaçlandırabilir, 2 + 2 yola refüj ekleyebilirsin.`,roads:`Yollar ve arazi`,median:`Refüjlü bulvar`,grove:`Ağaçlı cadde`,walkway:`Yaya yolu`,cycle:`Bisiklet yolu`,quietHint:`Motorlu taşıtlara kapalı`,rideHint:`Şehre bağlı bisiklet yolunda en az iki kare çiz.`,street:`Çift yön · 1 + 1`,lane:`Tek yön · 1 şerit`,avenue:`Tek yön · 2 şerit`,boulevard:`Çift yön · 2 + 2`,express:`Çift yön · 3 + 3`,curve:`╭ Viraj`,square:`┌ Dik dönüş · 90°`,drag:`Serbest açı ve viraj için iki uç arasında sürükle. Ters viraj için diğer uçtan başla. Dönel kavşak için 3×3 alanın ortasına dokun.`,grade:`Tepeyi düzleştir`,income:`Günlük vergi`,already:`Burada tepe yok`,terrain:`Yol ve bina zemine otomatik uyum sağlar.`},o={wait:`Önceki işlem sürüyor. Birazdan tekrar dene.`,button:`Çevrimiçi`,create:`Şehir kur`,join:`Katıl`,name:`Oyuncu adın`,title:`Şehir adı`,code:`Davet kodu veya bağlantı`,copy:`Daveti kopyala`,copied:`Davet bağlantısı kopyalandı`,players:`Oyuncu bütçeleri`,chat:`Sohbet`,send:`Gönder`,write:`Mesaj yaz`,money:`Tutar`,pay:`Transfer et`,leave:`Ana menüye dön`,build:`Ortak Fon kur`,connect:`Ortak Fon binasını dış yola bağla.`,hint:`10 oyuncuya kadar · Bu tarayıcıdaki misafir kimliğinle tekrar katılabilirsin.`,fund:`Ortak Fon`,partner:`Alıcı seç`,you:`(sen)`,pending:`Bağlanıyor…`,ping:`📍 İşaretle`,place:`Haritada bir noktaya dokun.`,offline:`Bağlantı kesildi. Yeniden bağlanılıyor…`,saved:`Şehir otomatik kaydediliyor`,close:`Kapat`,ok:`Transfer tamamlandı`,again:`Son şehrime dön`,access:`Ortak Fon’a git`,price:`Dış yola bağlı bir Ortak Fon kurarak herkese transfer aç.`,init:`Şehir kur veya katıl`,errors:{rules:`Şehre erişim reddedildi. Firebase Realtime Database kurallarını kontrol et.`,setup:`Çevrimiçi mod henüz yapılandırılmadı. Firebase kurulumunu README’den tamamla.`,code:`Şehir kodu bulunamadı.`,full:`Şehirdeki 10 yer dolu.`,taken:`Bu isim kullanılıyor.`,name:`1–24 karakterlik bir isim gir.`,host:`Vergi oranını şehir kurucusu değiştirebilir.`,lastLink:`Önce alternatif bir yol bağla. Bu işlem komşunun veya ortak yapının son dış bağlantısını kesiyor.`,owner:`Bu işlem yalnızca sahibine açık.`,fund:`Dış yola bağlı Ortak Fon gerekli.`,amount:`Alıcıyı ve kullanılabilir bütçeni kontrol et.`,rejected:`İşlem uygulanamadı. Alanı ve bütçeni kontrol et.`,stale:`Şehir güncellendi. Bütçeni kontrol edip tekrar dene.`,invalid:`Geçersiz işlem.`,network:`Bağlantı kurulamadı. İnternet ve Firebase ayarlarını kontrol et.`}},s={newCity:`Yeni şehir`,resume:`Devam et`,multi:`Çok oyunculu`,history:`Geçmiş şehirler`,back:`Geri`,main:`Ana menü`,join:`Şehre katıl`,start:`Şehri kur`,solo:`Tek kişilik`,guest:`Davet bağlantısı hazır. Takma adını girip katıl.`,empty:`Bu cihazda henüz çevrimiçi şehir yok.`,save:`Bu tarayıcıya otomatik kaydedilir.`,replace:`Yeni şehir kurarsan önceki tek kişilik kaydın değişecek.`,confirm:`Kaydı değiştir ve kur`,nickname:`Takma adın`,recent:`Son çevrimiçi şehir`,failed:`Şehir kaydedilemedi. Tarayıcı depolama alanını kontrol et.`,tag:`Kendi köşeni kur, birlikte büyüt.`,day:`Gün`,welcome:`Şehrine hoş geldin`,local:`Henüz kayıt yok`,close:`Oyuna dön`},c={off:`Normal görünüm`,happy:`Mutluluk`,health:`Sağlık`,education:`Eğitim`,trade:`Ticaret`,money:`Günlük gelir`,people:`Nüfus`,road:`Yol bağlantısı`,owner:`Mülkiyet`},l={title:`Bilgi katmanları`,mine:`Ben`,access:`✓ Erişim var · × Yok · ◆ Hizmet`,road:`✓ Bağlı · × Kopuk`,people:`Ev başına kişi`,money:`Vergi ve bakım · 🪙`,happy:`Ev başına %`,owner:`Yapı sahibi`},u={search:`Tüm yapılarda ara`,stars:`Favoriler`,recent:`Son seçilenler`,empty:`Eşleşen yapı yok`,star:`Favori`,camera:`Kamera ve fotoğraf`,save:`Konumu kaydet`,remove:`Sil`,slot:`Manzara`,photo:`Fotoğraf modu`,download:`PNG indir`,exit:`Çık`,failed:`Tarayıcı kaydedemedi`},d={move:`Taşı`,copy:`Kopyala`,batch:`Çoklu seç`,single:`Tekli`,select:`Yıkılacak yapıları seç`,refund:`seçim · İade`,limit:`Seçim sınırı`,blocked:`Geri alınamadı. Bağlantıyı, alanı ve bütçeyi kontrol et.`,locked:`Nüfus gerekiyor`,undo:`Geri al`},f={title:`Kayıtlar ve yedekler`,export:`Yedeği indir`,online:`Tek kişilik kopya indir`,import:`Dosyadan yükle`,restore:`Bu kayda dön`,confirm:`Yükle ve oyna`,hint:`Son beş yedek bu tarayıcıda saklanır. Her beş oyun gününde ve şehir değiştirirken yedek alınır.`,invalid:`Bu dosya geçerli bir Çiykent yedeği değil veya 8 MB sınırını aşıyor.`,failed:`Yedek için yeterli alan yok. Önce mevcut kaydı indir.`,warn:`Mevcut şehir önce yedeklenecek. Dosyadan yükleme tek kişilik bir şehir açar.`,empty:`Henüz otomatik yedek yok.`,save:`Şimdi yedekle`,auto:`Otomatik yedek alınamadı. Kayıtlar menüsünden bir kopya indir.`},p={title:`Grafik kalitesi`,low:`Düşük`,medium:`Orta`,high:`Yüksek`,monitor:`Performans göstergesi`,idle:`Beklemede`,tri:`üçgen`,heap:`JS belleği`},m={nature:`Doğa`,street:`Sokak`,park:`Park`,beach:`Sahil`,garden:`Bahçe`,terrain:`Arazi`,oak:`Meşe`,pine:`Çam`,palm:`Palmiye`,cherry:`Kiraz`,flowers:`Çiçeklik`,bush:`Çalı`,forest:`Orman fırçası`,rail:`Tren rayı`,tram:`Tramvay rayı`,depot:`Tren istasyonu`,tramStop:`Tramvay durağı`,stop:`Durak`,bench:`Bank`,lamp:`Sokak lambası`,bin:`Çöp kutusu`,sign:`Yön tabelası`,fountain:`Fıskiye`,statue:`Heykel`,square:`Meydan`,gazebo:`Kamelya`,play:`Oyun alanı`,pier:`İskele`,sunbed:`Şezlong`,umbrella:`Şemsiye`,beacon:`Deniz feneri`,fence:`Çit`,wall:`Taş duvar`,path:`Patika`,clock:`Saat kulesi`,flag:`Bayrak`,monument:`Anıt`,raise:`Yükselt`,lower:`Alçalt`,level:`Düzleştir`,smooth:`Yumuşat`,lake:`Göl oluştur`,title:`Dekorasyon ve arazi`,bonus:`Çevre`,shore:`Suyun yanındaki karayı seç`,dry:`Boş bir kara karesi seç`,brush:`Sürükleyerek çiz`,per:`kare`,open:`Yapılardan uzak, boş alan seç`,unchanged:`Burada arazi değişmiyor`,tips:`Evlerin 3 kare yakınında her farklı dekor +2 mutluluk verir. En fazla +8.`,max:`Bir seferde en fazla 32 kare çiz`,water:`Su`},h={open:`Aileler`,family:`Ailesi`,students:`Öğrenci`,unplaced:`Okul bekliyor`,seeking:`İş arıyor`,jobs:`Dolu pozisyon / kapasite`,idle:`İş arayan`,unemployment:`İşsizlik`,effect:`İstihdam katkısı`,school:`İlkokul`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,names:`Ece Deniz Barış Melis Eren Zeynep Arda İpek Mert Yağmur Can Ada Tuna Aslı Kerem Elif Ozan Duru Efe Defne Selin Alp Nil Bora`.split(` `),surnames:`Çınar Aydın Demir Kaya Şen Aksoy Kılıç Öztürk Deniz Sönmez Yıldız Doğan Ergin Güneş Aras Yalçın`.split(` `),roles:{school:`Öğretmen`,middle:`Öğretmen`,high:`Öğretmen`,university:`Akademisyen`,hospital:`Hekim`,clinic:`Hemşire`,dental:`Diş hekimi`,police:`Polis`,fire:`İtfaiyeci`,wheat:`Çiftçi`,mill:`Değirmenci`,pasture:`Hayvancı`,dairy:`Peynir ustası`,orchard:`Bahçıvan`,juice:`Gıda teknisyeni`,cotton:`Çiftçi`,textile:`Dokumacı`,timber:`Ormancı`,sawmill:`Marangoz`,market:`Kasiyer`,cafe:`Barista`,bakery:`Fırıncı`,park:`Bahçıvan`,garden:`Bahçıvan`,restaurant:`Aşçı`,barber:`Kuaför`,library:`Kütüphaneci`,pharmacy:`Eczacı`,hotel:`Resepsiyonist`,vet:`Veteriner`,flower:`Çiçekçi`,bank:`Bankacı`,ice:`Dondurmacı`,office:`Uzman`,museum:`Rehber`,gym:`Antrenör`,patisserie:`Pastacı`,tech:`Teknisyen`,ambulance:`Paramedik`,rescue:`Kurtarma görevlisi`,nursery:`Eğitmen`,guard:`Bekçi`,theatre:`Oyuncu`,sports:`Antrenör`,parking:`Otopark görevlisi`,pool:`Cankurtaran`,bike:`Tamirci`,pizza:`Pizzacı`,burger:`Aşçı`,cinema:`Gişe görevlisi`},clerk:`Satış danışmanı`},g={title:`Üretim ve tedarik`,back:`Bütçeye dön`,customers:`Müşteri`,imported:`İthal`,local:`Yerel`,output:`Üretim`,bonus:`Yerel katkı`,units:`birim/gün`,base:`Taban`,work:`iş`,raw:`Ham madde`,goods:`Ürün`,auto:`Eksikler otomatik ithal edilir. Yerel ham madde ve işleme, mağaza gelirini %45’e kadar artırır.`,products:[`Buğday → Un`,`Süt → Süt ürünleri`,`Meyve → Meyve suyu`,`Pamuk → Kumaş`,`Odun → Kereste`],empty:`Talep yok`,demand:`Talep`},_={reserved:`Özel arsa veya ortak proje alanı`,newDeal:`Yeni teklif`,title:`Ortak projeler`,select:`Yer seç ve öner`,open:`Öneri`,built:`Tamamlandı`,cancelled:`İptal · iade edildi`,vote:`Oy`,yes:`Destekle`,no:`Reddet`,cancel:`İptal ve iade`,withdraw:`Katkımı çek`,contribute:`Katkı yap`,ledger:`Katkı defteri`,help:`Öneri sahibinin oyu evet sayılır. Üyelerin yarısından fazlası onayladığında katkı açılır. Bütçe tamamlanınca proje kalıcı olarak inşa edilir.`,target:`Gez modunda haritadan bir kare seçip bu menüyü aç.`,landTitle:`Harita notları ve teklifler`,save:`Kaydet`,note:`Harita notu · silmek için boş bırak`,claim:`Arsa al`,land:`Arsa satışı`,sale:`Bina satışı`,access:`Hizmet anlaşması`,offer:`Teklif gönder`,price:`Fiyat`,partner:`Oyuncu seç`,accept:`Kabul et`,decline:`Vazgeç`,done:`Ödendi`,void:`Kapatıldı`,public:`Ortak`,bridge:`Büyük asma köprü`,projectHint:`Kara projeleri için yol kenarını, köprü için suyu seç.`,details:`Hizmet bedeli tek seferliktir. Bina bağlıyken alıcının tüm bağlı evlerine hizmet verir. Bina satışına altındaki özel arsa da dahildir.`,release:`Hizmetten vazgeç`,released:`Sona erdi`,free:`Ödeme iade edilmez`,plot:`Arsa`,focus:`Göster`,proposed:`Yeni ortak proje`,closed:`Ortak proje kapandı`,refunded:`İptal edildi`,funding:`Katkıya açık`,amount:`Katkı tutarı`,selectFirst:`Gez ile bir kare seç`,single:`Şehirde aynı anda bir proje yürütülür.`,landHelp:`Boş bir kara karesini satın alabilir ve başka bir oyuncuya satabilirsin.`,noVote:`Oylama`,prompt:`Öner`,claimHint:`Özel arsa`,active:`Aktif`,check:`Alanı, katkı tutarını ve proje durumunu kontrol et.`},v={title:`Mahalleler`,new:`Mahalle çiz`,name:`Mahalle adı`,start:`Sınır çiz`,edit:`Düzenle`,focus:`Göster`,add:`Alan ekle`,trim:`Alan çıkar`,rename:`Adı kaydet`,delete:`Mahalle sil`,sure:`Yalnızca mahalle sınırları silinir. Yapılar korunur.`,yes:`Silmeyi onayla`,back:`Geri`,close:`Kapat`,save:`Onayla`,cancel:`İptal`,finish:`Bitir`,invalid:`Adı ve alanı kontrol et. Mahalleler çakışamaz veya boş kalamaz.`,nameError:`Benzersiz bir mahalle adı gir. En fazla 24 karakter.`,big:`Şehir sınırları içinde tek seferde en fazla 4.096 kare seç.`,first:`İki köşeye dokun veya sürükle`,second:`Karşı köşeyi seç`,cells:`kare`,empty:`İlk mahallene bir ad ver ve haritada sınırlarını çiz.`,hint:`Gelir, günlük vergilerden bakımı düşer. Eğitim ve sağlık yüzdeleri hizmete ulaşan nüfusu gösterir.`,pop:`Nüfus`,happy:`Mutluluk`,idle:`İşsizlik`,income:`Net/gün`,school:`Eğitim`,clinic:`Sağlık`,local:`Mahalle`,retry:`Şehir değişti. Alanı kontrol edip tekrar dene.`,guide:`Alan ekleyip çıkararak sınırları şekillendirebilirsin.`,compare:`Mahalle karşılaştırması`,owner:`Çizen`,emptyStat:`—`,replace:`Yeniden seç`},y={title:`Otobüs hatları`,names:[`Gelincik`,`Deniz`,`Çınar`,`Lavanta`],intro:`Bir hat seçip araç yolunun yanına en az iki durak koy. Otobüs durakları eklediğin sırayla dolaşır.`,empty:`İlk durağı ekle`,single:`Bir durak daha ekle`,offline:`Şehir bağlantısı eksik`,duplicate:`Aynı yol karesinde iki durak`,broken:`Gidiş veya dönüş yolu yok`,active:`Seferde`,stop:`durak`,length:`karelik tur`,access:`Durağı düz bir araç yolunun yanına koy`,back:`Yollar`,hint:`Durak ekle`,onboard:`yolcu`,waiting:`bekleyen`},b={menu:`Raylı sistem`,train:`Tren`,tram:`Tramvay`,intro:`Boş arazide rayı sürükleyerek çiz. Aynı rayın iki farklı noktasının yanına istasyon veya durak yerleştir.`,access:`Eşleşen rayın yanına yerleştir`,active:`Seferde`,idle:`Bağlantı bekliyor`,routes:`hat`,stops:`durak`,trackHint:`Ray çizmek için sürükle`,overlap:`Bu ray zaten döşenmiş`,unserved:`bağlantı bekliyor`,platform:`Aynı ray karesinde bir durak var`},x={opened:`Hizmete katılanlar · `,events:`Şehir günlüğü`,firstHomes:`Başlangıç yapıları`,changeLabel:[`nüfus`,`ev`,`işyeri`,`kamu binası`],steady:`Bu baskı döneminde nüfus ve yapı sayıları sabit kaldı.`,title:`Şehir hikâyesi`,paper:`Çiykent Postası`,tabs:[`Seviyeler`,`Görevler`,`Gazete`],names:[`Yerleşim`,`Köy`,`Kasaba`,`İlçe`,`Şehir`,`Büyükşehir`,`Metropol`,`Başkent`,`Dünya şehri`],level:`Seviye`,peak:`Nüfus rekoru`,prize:`Gün sonunda`,complete:`Tamamlandı`,next:`Sıradaki hedef`,top:`En yüksek seviyedesin`,earned:`Ödül`,paid:`Ödendi`,pending:`Gün sonunda ödenecek`,personal:`Kendi hedeflerin`,shared:`Şehrin ortak hedefleri`,mine:[`İki eve hayat ver`,`İlk işyerini aç`,`Üç evi en az ikinci seviyeye taşı`],all:[`İki kamu binasını hizmete açın`,`Beş işyerini faaliyete geçirin`,`En az üç evle %75 mutluluğa ulaşın`],note:`Şehre bağlı yapılar sayılır. Süre sınırı yok. Gün sonunda her hedef bir kez ödüllendirilir. Ortak ödülü her oyuncu alır.`,first:`İlk baskı`,recent:`Yeni baskı`,day:`Gün`,issue:`Sayı`,read:`Oku`,older:`← Önceki`,newer:`Sonraki →`,homes:`ev`,services:`kamu binası`,shops:`işyeri`,people:`kişi`,report:(e,t)=>e?`Kentte ${e} kişi yaşıyor. Evlerde ortalama mutluluk %${t}.`:`Şehir ilk sakinlerini bekliyor.`,change:e=>e>0?`Son baskıdan bu yana nüfus ${e} kişi arttı.`:e<0?`Son baskıdan bu yana nüfus ${-e} kişi azaldı.`:`Son baskıdan bu yana nüfus değişmedi.`,headline:e=>`Şehir ${e} kişiye ulaştı`,opening:`İlk sokaklar sakinlerini bekliyor`,rise:`Yeni seviye`,nextIssue:`Sonraki baskı`,active:`Şehre bağlı yapılar`,budget:`← Bütçe`,later:`Yeni baskı her üç oyun gününde bir çıkar.`,record:`Ödül hesabı için gün sonu bekleniyor.`},S={title:`Atmosfer`,auto:`Şehir takvimi`,spring:`İlkbahar yağmuru`,summer:`Yaz güneşi`,autumn:`Sonbahar akşamı`,winter:`Kış karı`,night:`Gece`,seasons:[`İlkbahar`,`Yaz`,`Sonbahar`,`Kış`],hint:`Seçim yalnızca senin görünümünü ve çevre seslerini değiştirir.`},C={mode:`✓ Tatlı Rekabet · Mahalleli`,classic:`Klasik · Ortak arazi`,hint:`Oyun modunu değiştirmek için dokun. Tatlı Rekabet’te ana yolun iki yanından kendi mahalleni seçersin.`,title:`Mahalleni seç`,name:`Mahalle adı`,claim:`Ücretsiz yerleş`,west:`Batı`,east:`Doğu`,guide:`Ana yol ortada. Bir cephe seç ve mahallene ad ver. Seçimin kalıcı, ilk 120 kare ücretsiz.`,own:`Mahallem`,again:`Bu parsel veya isim alınmış olabilir. Başka bir seçim dene.`,road:`Ana yol`},w={find:`Arka sınıra git`,unit:` kare`,title:`Mahalleni genişlet`,rows:`4 sıra · 48 yeni kare`,water:` su karesi için indirim −`,tunnel:`Otoyolun ötesine ücretsiz alt geçit açılır. Yolunu girişe kadar uzat.`,cash:`Bütçen · `},T={title:`Mahalle bütçem`,rate:`Mahallemin vergisi`,credit:`Belediye desteği`,shared:`Ortak hizmetler`,city:`Şehir geneli`,hint:`Komşuya da hizmet veren kamu yapılarının bakımının yarısını belediye karşılar. Aynı türdeki en yakın yapı sayılır.`,home:`ev`,player:`Ortak`,none:`Henüz hizmet alan ev yok.`,choose:`Vergi seçmek için önce bir mahalleye yerleş.`},E=e=>3*Math.sin(e*.32+.5)-4;function D(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^n;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function O(e,t,n){return Math.abs(!n&&Math.abs(e)<24?e-E(t):e-k(Math.round((e+6)/54),t,n))}function k(e,t,n){if(!n&&e===0)return E(t);let r=n??0,i=D(e,0,r)*6.28;return e*54-6+4*Math.sin(.135*t+i)+2*Math.sin(.21*t+D(e,1,r)*6.28)+4*D(e,2,r)-2}function A(e,t){return e>=21&&e<=26&&Math.abs(t)<=96}function j(e,t,n){let r=Math.floor(e/10),i=Math.floor(t/10),a=0;for(let o=r-1;o<=r+1;o++)for(let r=i-1;r<=i+1;r++){let i=D(o,r,n);if(i<.38)continue;let s=e-(o+.2+D(o,r,n^131)*.6)*10,c=t-(r+.2+D(o,r,n^897)*.6)*10,l=(s*s+c*c)/(18+26*i);l<1&&(a+=(.4+i*1.5)*(1-l)**2)}let o=Math.max(Math.abs(e-18)-6,Math.abs(t)-3),s=Math.max(Math.abs(e-23.5)-3.5,Math.abs(t)-97);return a*Math.max(0,Math.min(1,o/4,s/3))}var M=[[-10,-5],[5,-8],[9,4],[-4,10],[-14,12],[15,-12],[12,15],[-13,-15]];function N(e,t,n){let r=O(e,t,n.seed);for(let i of n)i.sculpt===`lake`&&(r=Math.min(r,Math.hypot(i.x-e,i.z-t)));return r}function ee(e,t,n=[]){let r=N(e,t,n);if(r<1.62)return Math.max(-.48,(r-1.62)*.62);let i=n.seed?j(e,t,n.seed):0;if(!n.seed&&Math.max(Math.abs(e),Math.abs(t))>21&&(i=j(e,t,123456)*Math.min(1,(Math.max(Math.abs(e),Math.abs(t))-21)/4)),!n.seed)for(let[n,r]of M){let a=((e-n)**2+(t-r)**2)/32;a<1&&(i+=1.5*(1-a)**2)}for(let r of n){if(r.sculpt){let n=Math.hypot(e-r.x,t-r.z);if(n>=2.4||r.sculpt===`lake`)continue;let a=Math.min(1,(2.4-n)/(r.sculpt===`level`?1.3:2.4)),o=a*a*(3-2*a);r.sculpt===`raise`||r.sculpt===`lower`?i=Math.max(0,Math.min(3,i+(r.sculpt===`raise`?.42:-.42)*o)):i+=((r.target??0)-i)*o*(r.sculpt===`smooth`?.75:1);continue}let n=Math.max(0,Math.min(1,(Math.hypot(e-r.x,t-r.z)-1.5)/3));i*=n*n*(3-2*n)}let a=O(e,t,n.seed);return i*Math.min(1,(a-1.62)/1.6,r<a?(r-1.62)/.82:1)}var te=(e,t,n=[])=>Math.max(-.12,ee(e,t,n));function ne(e,t,n=[]){if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||n.seed===void 0&&Math.max(Math.abs(e),Math.abs(t))>20)return null;let r=N(e,t,n)<1.5;return{x:e,z:t,water:r,y:r?-.12:Math.max(0,ee(e,t,n))}}var re={x:0,z:0,angle:.57,scale:1,grid:!1,selected:null};function ie(e,t,n={west:20,east:20,north:20,south:20},r=[]){let i=(e,t,n)=>Math.min(n+(r.seed===void 0?0:5),Math.max(-t-(r.seed===void 0?0:5),e));switch(t.type){case`pan`:return{...e,x:i(e.x+t.dx*Math.cos(e.angle)+t.dz*Math.sin(e.angle),n.west,n.east),z:i(e.z+t.dz*Math.cos(e.angle)-t.dx*Math.sin(e.angle),n.north,n.south)};case`rotate`:return{...e,angle:e.angle+t.value};case`zoom`:return{...e,scale:Math.min(3,Math.max(.65,e.scale*t.value))};case`grid`:return{...e,grid:!e.grid};case`reset`:return{...re,grid:e.grid};case`select`:return{...e,selected:ne(t.x,t.z,r)};case`clear`:return{...e,selected:null}}}var P={neighborSupport:.5,rotary:220,viaduct:40,tunnel:66,cash:2e3,previousCash:450,milestones:{middle:32,high:64,university:150,hospital:90,museum:60,theatre:48,mall:120,hotel:72,office:96,cinema:56,bank:48,tech:28,restaurant:20},repeat:{shop:20,service:32},plaza:1200,commons:1800,stadium:3200,station:3600,airport:4800,walkRange:{plaza:24,commons:36,stadium:48,station:56,airport:80,parking:16,park:12,guard:23,clinic:16,dental:15,nursery:24,library:25,ambulance:32,rescue:31,school:33,garden:34,police:42,fire:40,theatre:36,middle:49,sports:45,museum:50,pool:44,high:60,hospital:120,university:144,fund:0,market:13,pharmacy:17,book:11,flower:8,toy:10,cafe:9,bakery:20,ice:6,pizza:14,patisserie:21,burger:22,barber:7,vet:18,bike:19,fashion:28,tech:30,restaurant:29,bank:26,gym:27,office:39,hotel:48,cinema:46,furniture:47,mall:96},commerce:{radius:4,points:5,max:20},startArea:{west:26,east:14,north:20,south:20},expansionStep:6,homeIncome:[{min:70,share:1,icon:`😄`},{min:50,share:.7,icon:`🙂`},{min:40,share:.5,icon:`😐`},{min:25,share:.2,icon:`😟`},{min:0,share:.1,icon:`😢`}],legacyCash:3e3,publicMultiplier:1.6,moodPerBonus:3.5,fund:300,playerLimit:10,road:10,bridge:40,refund:.5,daySeconds:30,house:100,family:250,flats:600,parking:300,park:250,school:800,clinic:900,fire:700,library:600,cabin:140,bungalow:160,stone:190,terrace:210,duplex:290,villa:390,mansion:490,loft:450,studio:500,residence:850,tower:1100,chalet:330,middle:950,high:1150,university:1900,nursery:380,hospital:1550,dental:550,ambulance:660,police:680,rescue:790,guard:470,garden:450,sports:650,museum:940,theatre:820,pool:580,wheat:320,mill:520,pasture:420,dairy:620,orchard:380,juice:680,cotton:480,textile:860,timber:550,sawmill:960,plants:{wheat:{tax:18,unlock:8},mill:{tax:31,unlock:12},pasture:{tax:23,unlock:16},dairy:{tax:37,unlock:20},orchard:{tax:21,unlock:24},juice:{tax:40,unlock:28},cotton:{tax:27,unlock:36},textile:{tax:51,unlock:44},timber:{tax:32,unlock:52},sawmill:{tax:57,unlock:60}},market:180,pharmacy:230,mall:1450,fashion:330,book:240,flower:120,tech:500,furniture:480,toy:220,cafe:160,restaurant:350,bakery:180,ice:140,pizza:260,patisserie:240,burger:280,barber:160,hotel:960,cinema:720,bank:800,gym:390,vet:320,bike:200,office:1200,grade:20,shops:{market:{tax:16,unlock:0},pharmacy:{tax:22,unlock:4},mall:{tax:130,unlock:48},fashion:{tax:30,unlock:8},book:{tax:22,unlock:6},flower:{tax:12,unlock:0},tech:{tax:46,unlock:16},furniture:{tax:44,unlock:16},toy:{tax:20,unlock:6},cafe:{tax:16,unlock:0},restaurant:{tax:34,unlock:10},bakery:{tax:18,unlock:0},ice:{tax:14,unlock:4},pizza:{tax:25,unlock:8},patisserie:{tax:23,unlock:6},burger:{tax:27,unlock:8},barber:{tax:16,unlock:0},hotel:{tax:89,unlock:32},cinema:{tax:66,unlock:24},bank:{tax:74,unlock:28},gym:{tax:36,unlock:12},vet:{tax:29,unlock:8},bike:{tax:19,unlock:4},office:{tax:110,unlock:40}},homes:{cabin:{tax:19,people:4,unlock:0},bungalow:{tax:21,people:4,unlock:0},stone:{tax:25,people:5,unlock:0},terrace:{tax:29,people:6,unlock:4},duplex:{tax:40,people:9,unlock:8},villa:{tax:54,people:7,unlock:12},mansion:{tax:65,people:12,unlock:16},loft:{tax:59,people:14,unlock:20},studio:{tax:68,people:16,unlock:24},residence:{tax:112,people:26,unlock:40},tower:{tax:145,people:36,unlock:52},chalet:{tax:46,people:8,unlock:10},house:{tax:15,people:4,unlock:0},family:{tax:35,people:8,unlock:8},flats:{tax:80,people:20,unlock:32}},services:{plaza:{unlock:0,bonus:10,fee:0,radius:24},commons:{unlock:0,bonus:16,fee:0,radius:36},stadium:{unlock:0,bonus:20,fee:0,radius:48},station:{unlock:0,bonus:21,fee:0,radius:56},airport:{unlock:0,bonus:24,fee:0,radius:80},middle:{fee:34,bonus:21,radius:5,unlock:18},high:{fee:40,bonus:22,radius:6,unlock:26},university:{fee:60,bonus:28,radius:8,unlock:52},nursery:{fee:12,bonus:11,radius:3,unlock:4},hospital:{fee:52,bonus:26,radius:7,unlock:40},dental:{fee:18,bonus:13,radius:4,unlock:10},ambulance:{fee:21,bonus:15,radius:5,unlock:16},police:{fee:23,bonus:16,radius:5,unlock:12},rescue:{fee:26,bonus:17,radius:5,unlock:22},guard:{fee:14,bonus:12,radius:4,unlock:6},garden:{fee:14,bonus:13,radius:4,unlock:6},sports:{fee:20,bonus:16,radius:5,unlock:14},museum:{fee:30,bonus:20,radius:6,unlock:26},theatre:{fee:25,bonus:18,radius:5,unlock:20},pool:{fee:18,bonus:14,radius:4,unlock:12},parking:{fee:8,bonus:6,radius:4,unlock:0},park:{fee:5,bonus:10,radius:3,unlock:0},school:{fee:30,bonus:20,radius:5,unlock:12},clinic:{fee:35,bonus:20,radius:5,unlock:24},fire:{fee:25,bonus:15,radius:4,unlock:20},library:{fee:20,bonus:15,radius:4,unlock:16},fund:{fee:0,bonus:0,radius:0,unlock:0}},rates:{low:{factor:.8,mood:10},normal:{factor:1,mood:0},high:{factor:1.25,mood:-20}},levels:[1,1.5,2],maxBonus:75,baseMood:35,minMood:70,growthDays:2,zones:[{people:0,size:14,price:0},{people:16,size:17,price:500},{people:40,size:20,price:1e3}]},ae=e=>Object.hasOwn(P.plants,e),oe={...P.plants,...P.homes,...P.services,...P.shops},F=e=>Object.hasOwn(oe,e),se=e=>Object.hasOwn(P.services,e),ce=e=>Object.hasOwn(P.homes,e),le=e=>Object.hasOwn(P.shops,e),I={median:{cost:32,lanes:4,one:!1,width:.92},grove:{cost:18,lanes:2,one:!1,width:.56},walkway:{cost:6,lanes:0,one:!1,width:.46},cycle:{cost:8,lanes:0,one:!1,width:.56},street:{cost:10,lanes:2,one:!1,width:.64},lane:{cost:6,lanes:1,one:!0,width:.4},avenue:{cost:14,lanes:2,one:!0,width:.64},boulevard:{cost:24,lanes:4,one:!1,width:.84},express:{cost:36,lanes:6,one:!1,width:.94}},ue=e=>e===`walkway`||e===`cycle`,de=[`median`,`grove`,`walkway`,`cycle`];function fe(e,t){let n=I[e],r=I[t];return ue(e)||ue(t)||n.one!==r.one||n.lanes>r.lanes||r.cost<n.cost?null:r.cost-n.cost}function pe(e,t=!1){return!t&&!xe(e)&&se(e)&&e!==`fund`?Math.round(P[e]*P.publicMultiplier):P[e]}var me={oak:18,pine:16,palm:24,cherry:32,flowers:10,bush:10,forest:12,rail:28,tram:18,depot:320,tramStop:140,stop:65,bench:20,lamp:28,bin:12,sign:16,fountain:140,statue:120,square:90,gazebo:100,play:90,pier:70,sunbed:26,umbrella:30,beacon:180,fence:10,wall:16,path:8,clock:160,flag:30,monument:150},he={raise:30,lower:24,level:20,smooth:20,lake:120},ge={radius:3,points:2,max:8},_e={mood:5,income:.08,jobsPerTile:2},ve=[[`wheat`,`mill`,`bakery`],[`pasture`,`dairy`,`market`],[`orchard`,`juice`,`cafe`],[`cotton`,`textile`,`fashion`],[`timber`,`sawmill`,`furniture`]],ye={perWorker:8,clientsPerSlot:4,localBonus:.3,rawBonus:.15,baseStaff:.25},be=[`plaza`,`commons`,`stadium`,`station`,`airport`,`bridge`],xe=e=>be.includes(e),L=e=>e===`bridge`?2400:P[e],Se={population:[0,8,16,32,48,64,90,120,150],prizes:[0,60,90,120,150,180,220,260,320],homes:{mansion:32,residence:48,tower:64},personal:[[2,50],[1,60],[3,100]],shared:[[2,90],[5,120],[75,160]],editionDays:3},Ce=[`auto`,`spring`,`summer`,`autumn`,`winter`,`night`],we={low:60,medium:240,high:480};function R(e,t,n,r=`auto`){let i=r===`auto`?Math.floor((e-1)/6)%4:r===`night`?1:Ce.indexOf(r)-1,a=(r===`auto`?e%6==2||e%6==5||e%6!=1&&D(e,1,t)<[.32,.05,.35,.55][i]:r===`spring`||r===`winter`)?i===3?`snow`:`rain`:i===2?`leaves`:`clear`,o=r===`auto`?Math.min(1,Math.max(0,(n-.57)/.14),Math.max(0,(1-n)/.13)):+(r===`night`);return{season:i,weather:a,night:o,dusk:r===`autumn`?1:Math.sin(o*Math.PI)}}function Te(e,t,n){let r=Math.round((e+6)/54),i=e=>k(r,e,n),a=i(t);return{x:a,z:t,yaw:Math.atan2(-.2,i(t+.1)-i(t-.1)),wet:O(a,t,n)<.6}}function Ee(e,t){return e<1200?1:e<2600?2:e<4100&&t!==`low`?3:0}var et=e=>F(e)&&![`park`,`garden`,`sports`,`parking`,`pool`,`commons`,`plaza`,`stadium`].includes(e)&&!ae(e),tt=1e3,nt=1001,rt=1002,it=1003,at=1004,ot=1005,st=1006,ct=1007,lt=1008,ut=1009,dt=1010,ft=1011,pt=1012,mt=1013,ht=1014,gt=1015,_t=1016,vt=1017,yt=1018,bt=1020,xt=35902,St=35899,Ct=1021,wt=1022,Tt=1023,Et=1026,en=1027,tn=1028,nn=1029,rn=1030,an=1031,on=1033,sn=33776,cn=33777,ln=33778,un=33779,dn=35840,fn=35841,pn=35842,mn=35843,hn=36196,gn=37492,_n=37496,vn=37488,yn=37489,bn=37490,xn=37491,Sn=37808,Cn=37809,wn=37810,Tn=37811,En=37812,er=37813,tr=37814,nr=37815,rr=37816,ir=37817,ar=37818,or=37819,sr=37820,cr=37821,lr=36492,ur=36494,dr=36495,fr=36283,pr=36284,mr=36285,hr=36286,gr=2300,_r=2301,vr=2302,yr=2303,br=2400,xr=2401,Sr=2402,Cr=3200,wr=`srgb`,Tr=`srgb-linear`,Er=`linear`,ei=`srgb`,ti=7680,ni=35044,ri=2e3;function ii(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ai={};function oi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function si(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=si(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=si(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ci(...e){let t=e.join(` `);t in ai||(ai[t]=!0,z(...e))}var li={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},di=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fi=Math.PI/180,pi=180/Math.PI;function mi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(di[e&255]+di[e>>8&255]+di[e>>16&255]+di[e>>24&255]+`-`+di[t&255]+di[t>>8&255]+`-`+di[t>>16&15|64]+di[t>>24&255]+`-`+di[n&63|128]+di[n>>8&255]+`-`+di[n>>16&255]+di[n>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function hi(e,t,n){return Math.max(t,Math.min(n,e))}function gi(e,t,n){return(1-n)*e+n*t}function _i(e){return 2**Math.floor(Math.log2(e))}function vi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var yi=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Si.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Si.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xi.copy(this).projectOnVector(e),this.sub(xi)}reflect(e){return this.sub(xi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xi=new V,Si=new bi,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ci(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ci.makeScale(e,t)),this}rotate(e){return ci(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ci.makeRotation(-e)),this}translate(e,t){return ci(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ci.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ci=new H,wi=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ti=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ei=function(){let e={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ea(e.r),e.g=ea(e.g),e.b=ea(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ta(e.r),e.g=ta(e.g),e.b=ta(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Er:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Tr]:{primaries:t,whitePoint:r,transfer:Er,toXYZ:wi,fromXYZ:Ti,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wr},outputColorSpaceConfig:{drawingBufferColorSpace:wr}},[wr]:{primaries:t,whitePoint:r,transfer:ei,toXYZ:wi,fromXYZ:Ti,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wr}}}),e}();function ea(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ta(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var na,ra=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{na===void 0&&(na=ii(`canvas`)),na.width=e.width,na.height=e.height;let t=na.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=na}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ii(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ea(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ea(t[e]/255)*255):t[e]=ea(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ia=0,aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ia++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(oa(r[t].image)):e.push(oa(r[t]))}else e=oa(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function oa(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ra.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var sa=0,ca=new V,la=class e extends ui{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=nt,i=nt,a=st,o=lt,s=Tt,c=ut,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sa++}),this.uuid=mi(),this.name=``,this.source=new aa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new yi(0,0),this.repeat=new yi(1,1),this.center=new yi(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tt:e.x-=Math.floor(e.x);break;case nt:e.x=e.x<0?0:1;break;case rt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case tt:e.y-=Math.floor(e.y);break;case nt:e.y=e.y<0?0:1;break;case rt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};la.DEFAULT_IMAGE=null,la.DEFAULT_MAPPING=300,la.DEFAULT_ANISOTROPY=1;var ua=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hi(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this.w=hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this.w=hi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:st,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ua(0,0,e,t),this.scissorTest=!1,this.viewport=new ua(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new la({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:st,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fa=class extends da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends la{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=it,this.minFilter=it,this.wrapR=nt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends la{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=it,this.minFilter=it,this.wrapR=nt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ha=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ga.setFromMatrixColumn(e,0).length(),i=1/ga.setFromMatrixColumn(e,1).length(),a=1/ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(va,e,ya)}lookAt(e,t,n){let r=this.elements;return Sa.subVectors(e,t),Sa.lengthSq()===0&&(Sa.z=1),Sa.normalize(),ba.crossVectors(n,Sa),ba.lengthSq()===0&&(Math.abs(n.z)===1?Sa.x+=1e-4:Sa.z+=1e-4,Sa.normalize(),ba.crossVectors(n,Sa)),ba.normalize(),xa.crossVectors(Sa,ba),r[0]=ba.x,r[4]=xa.x,r[8]=Sa.x,r[1]=ba.y,r[5]=xa.y,r[9]=Sa.y,r[2]=ba.z,r[6]=xa.z,r[10]=Sa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ga.set(r[0],r[1],r[2]).length(),o=ga.set(r[4],r[5],r[6]).length(),s=ga.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_a.copy(this);let c=1/a,l=1/o,u=1/s;return _a.elements[0]*=c,_a.elements[1]*=c,_a.elements[2]*=c,_a.elements[4]*=l,_a.elements[5]*=l,_a.elements[6]*=l,_a.elements[8]*=u,_a.elements[9]*=u,_a.elements[10]*=u,t.setFromRotationMatrix(_a),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ri,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ri,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ga=new V,_a=new ha,va=new V(0,0,0),ya=new V(1,1,1),ba=new V,xa=new V,Sa=new V,Ca=new ha,wa=new bi,Ta=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-hi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(hi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-hi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(hi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ca.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ca,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wa.setFromEuler(this),this.setFromQuaternion(wa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ta.DEFAULT_ORDER=`XYZ`;var Ea=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},eo=0,to=new V,no=new bi,ro=new ha,io=new V,ao=new V,oo=new V,so=new bi,co=new V(1,0,0),lo=new V(0,1,0),uo=new V(0,0,1),fo={type:`added`},po={type:`removed`},mo={type:`childadded`,child:null},ho={type:`childremoved`,child:null},go=!0,_o=!0,vo=class e extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=mi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Ta,r=new bi,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ha},normalMatrix:{value:new H}}),this.matrix=new ha,this.matrixWorld=new ha,this.matrixAutoUpdate=go,this.matrixWorldAutoUpdate=_o,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(co,e)}rotateY(e){return this.rotateOnAxis(lo,e)}rotateZ(e){return this.rotateOnAxis(uo,e)}translateOnAxis(e,t){return to.copy(e).applyQuaternion(this.quaternion),this.position.add(to.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(co,e)}translateY(e){return this.translateOnAxis(lo,e)}translateZ(e){return this.translateOnAxis(uo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ro.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ro.lookAt(ao,io,this.up):ro.lookAt(io,ao,this.up),this.quaternion.setFromRotationMatrix(ro),r&&(ro.extractRotation(r.matrixWorld),no.setFromRotationMatrix(ro),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fo),mo.child=e,this.dispatchEvent(mo),mo.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(po),ho.child=e,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ro.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ro.multiply(e.parent.matrixWorld)),e.applyMatrix4(ro),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fo),mo.child=e,this.dispatchEvent(mo),mo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,oo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,so,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),go}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),go=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_o=e}};vo.DEFAULT_UP=new V(0,1,0);var yo=class extends vo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bo={type:`move`},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},So={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Co={h:0,s:0,l:0},wo={h:0,s:0,l:0};function To(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ei.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ei.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ei.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ei.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=hi(t,0,1),n=hi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=To(i,r,e+1/3),this.g=To(i,r,e),this.b=To(i,r,e-1/3)}return Ei.colorSpaceToWorking(this,r),this}setStyle(e,t=wr){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wr){let n=So[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}copyLinearToSRGB(e){return this.r=ta(e.r),this.g=ta(e.g),this.b=ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wr){return Ei.workingToColorSpace(Eo.copy(this),e),Math.round(hi(Eo.r*255,0,255))*65536+Math.round(hi(Eo.g*255,0,255))*256+Math.round(hi(Eo.b*255,0,255))}getHexString(e=wr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ei.workingColorSpace){Ei.workingToColorSpace(Eo.copy(this),t);let n=Eo.r,r=Eo.g,i=Eo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ei.workingColorSpace){return Ei.workingToColorSpace(Eo.copy(this),t),e.r=Eo.r,e.g=Eo.g,e.b=Eo.b,e}getStyle(e=wr){Ei.workingToColorSpace(Eo.copy(this),e);let t=Eo.r,n=Eo.g,r=Eo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Co),this.setHSL(Co.h+e,Co.s+t,Co.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Co),e.getHSL(wo),Co.s===0&&(Co.h=wo.h),wo.s===0&&(wo.h=Co.h);let n=gi(Co.h,wo.h,t),r=gi(Co.s,wo.s,t),i=gi(Co.l,wo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Eo=new U;U.NAMES=So;var t=class extends vo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ta,this.environmentIntensity=1,this.environmentRotation=new Ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new V,ts=new V,ns=new V,rs=new V,is=new V,as=new V,os=new V,ss=new V,cs=new V,ls=new V,us=new ua,ds=new ua,fs=new ua,ps=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),es.subVectors(e,t),r.cross(es);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){es.subVectors(r,t),ts.subVectors(n,t),ns.subVectors(e,t);let a=es.dot(es),o=es.dot(ts),s=es.dot(ns),c=ts.dot(ts),l=ts.dot(ns),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rs)!==null&&rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rs.x),s.addScaledVector(a,rs.y),s.addScaledVector(o,rs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return us.setScalar(0),ds.setScalar(0),fs.setScalar(0),us.fromBufferAttribute(e,t),ds.fromBufferAttribute(e,n),fs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(us,i.x),a.addScaledVector(ds,i.y),a.addScaledVector(fs,i.z),a}static isFrontFacing(e,t,n,r){return es.subVectors(n,t),ts.subVectors(e,t),es.cross(ts).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),es.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;is.subVectors(r,n),as.subVectors(i,n),ss.subVectors(e,n);let s=is.dot(ss),c=as.dot(ss);if(s<=0&&c<=0)return t.copy(n);cs.subVectors(e,r);let l=is.dot(cs),u=as.dot(cs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(is,a);ls.subVectors(e,i);let f=is.dot(ls),p=as.dot(ls);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(as,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return os.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(os,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(is,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ms=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gs):gs.fromBufferAttribute(r,t),gs.applyMatrix4(e.matrixWorld),this.expandByPoint(gs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gs),gs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ws),Ts.subVectors(this.max,ws),vs.subVectors(e.a,ws),ys.subVectors(e.b,ws),bs.subVectors(e.c,ws),!nc(tc,vs,ys,bs,Ts)))return!1;xs.subVectors(ys,vs),Ss.subVectors(bs,ys),Cs.subVectors(vs,bs);let t=[0,-xs.z,xs.y,0,-Ss.z,Ss.y,0,-Cs.z,Cs.y,xs.z,0,-xs.x,Ss.z,0,-Ss.x,Cs.z,0,-Cs.x,-xs.y,xs.x,0,-Ss.y,Ss.x,0,-Cs.y,Cs.x,0];return nc(t,vs,ys,bs,Ts)?(Es.crossVectors(xs,Ss),t=[Es.x,Es.y,Es.z],nc(t,vs,ys,bs,Ts)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new V,new V,new V,new V,new V,new V,new V,new V],gs=new V,_s=new ms,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new V,Cs=new V,ws=new V,Ts=new V,Es=new V,ec=new V,tc=[1,0,0,0,1,0,0,0,1];function nc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ec.fromArray(e,a);let o=i.x*Math.abs(ec.x)+i.y*Math.abs(ec.y)+i.z*Math.abs(ec.z),s=t.dot(ec),c=n.dot(ec),l=r.dot(ec);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rc=new V,ic=new yi,ac=0,oc=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ac++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ni,this.updateRanges=[],this.gpuType=gt,this.version=0,this._normalizationScale=e===void 0?void 0:vi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix4(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyNormalMatrix(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.transformDirection(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},sc=class extends oc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cc=class extends oc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lc=class extends oc{constructor(e,t,n){super(new Float32Array(e),t,n)}},uc=new ms,dc=new V,fc=new V,pc=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dc.subVectors(e,this.center);let t=dc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dc.copy(e.center).add(fc)),this.expandByPoint(dc.copy(e.center).sub(fc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mc=0,hc=new ha,gc=new vo,_c=new V,vc=new ms,yc=new ms,bc=new V,xc=new V,Sc=new V,Cc=class e extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=mi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cc:sc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hc.makeRotationFromQuaternion(e),this.applyMatrix4(hc),this}rotateX(e){return hc.makeRotationX(e),this.applyMatrix4(hc),this}rotateY(e){return hc.makeRotationY(e),this.applyMatrix4(hc),this}rotateZ(e){return hc.makeRotationZ(e),this.applyMatrix4(hc),this}translate(e,t,n){return hc.makeTranslation(e,t,n),this.applyMatrix4(hc),this}scale(e,t,n){return hc.makeScale(e,t,n),this.applyMatrix4(hc),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_c).negate(),this.translate(_c.x,_c.y,_c.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,vc.min),Sc.addVectors(this.boundingBox.max,vc.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(Sc)):(this.boundingBox.expandByPoint(vc.min),this.boundingBox.expandByPoint(vc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(vc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(vc.min,yc.min),Sc.addVectors(vc.max,yc.max),vc.expandByPoint(xc),vc.expandByPoint(Sc)):(vc.expandByPoint(yc.min),vc.expandByPoint(yc.max))}vc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bc.fromBufferAttribute(a,t),o&&(_c.fromBufferAttribute(e,t),bc.add(_c)),r=Math.max(r,n.distanceToSquared(bc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new yi,p=new yi,m=new yi,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bc.fromBufferAttribute(e,t),bc.normalize(),e.setXYZ(t,bc.x,bc.y,bc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oc(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wc=new V,Tc=new V,Ec=new H,el=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wc.subVectors(n,t).cross(Tc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ec.getNormalMatrix(e),r=this.coplanarPoint(wc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tl=0,nl=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=mi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new el().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new yi().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yi().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rl=new V,il=new V,al=new V,ol=new V,sl=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rl.copy(this.origin).addScaledVector(this.direction,t),rl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){il.copy(e).add(t).multiplyScalar(.5),al.copy(t).sub(e).normalize(),ol.copy(this.origin).sub(il);let i=e.distanceTo(t)*.5,a=-this.direction.dot(al),o=ol.dot(this.direction),s=-ol.dot(al),c=ol.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(il).addScaledVector(al,d),f}intersectSphere(e,t){if(e.radius<0)return null;rl.subVectors(e.center,this.origin);let n=rl.dot(this.direction),r=rl.dot(rl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,P=O-ee*A,ae=k-te*A,oe=j-ee*N,F=M-te*N,se=oe*ae-F*P,ce=re*F-ie*oe,le=P*ie-ae*re;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let I=se+ce+le;if(I===0)return null;let ue=ne*(se*D+ce*A+le*N);return(I>0?ue<0:ue>0)?null:this.at(ue/I,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cl=class extends nl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ta,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ll=new ha,ul=new sl,dl=new pc,fl=new V,pl=new V,ml=new V,hl=new V,gl=new V,_l=new V,vl=new V,yl=new yi,bl=new yi,xl=new yi,Sl=new ua,Cl=new ua,wl=new V,Tl=new V,El=class extends vo{constructor(e=new Cc,t=new cl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sl.fromBufferAttribute(a[e],t),o?Cl.addScaledVector(Sl,r):Cl.addScaledVector(Sl.sub(n),r))}n.add(Cl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(i),ul.copy(e.ray).recast(e.near),dl.containsPoint(ul.origin)===!1&&(ul.intersectSphere(dl,fl)===null||ul.origin.distanceToSquared(fl)>(e.far-e.near)**2)||(ll.copy(i).invert(),ul.copy(e.ray).applyMatrix4(ll),(n.boundingBox===null||ul.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ul)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=eu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=eu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=eu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=eu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function eu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pl),e.getVertexAttribute(`position`,c,ml),e.getVertexAttribute(`position`,l,hl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Tl.copy(s),Tl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tl);return c<n.near||c>n.far?null:{distance:c,point:Tl.clone(),object:e}}(e,t,n,r,pl,ml,hl,wl);if(u){let t=new V;ps.getBarycoord(wl,pl,ml,hl,t),i&&(e.getVertexAttribute(`uv`,s,yl),e.getVertexAttribute(`uv`,c,bl),e.getVertexAttribute(`uv`,l,xl),u.uv=new yi().addScaledVector(yl,t.x).addScaledVector(bl,t.y).addScaledVector(xl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,yl),e.getVertexAttribute(`uv1`,c,bl),e.getVertexAttribute(`uv1`,l,xl),u.uv1=new yi().addScaledVector(yl,t.x).addScaledVector(bl,t.y).addScaledVector(xl,t.z)),o&&(e.getVertexAttribute(`normal`,s,gl),e.getVertexAttribute(`normal`,c,_l),e.getVertexAttribute(`normal`,l,vl),u.normal=new V().addScaledVector(gl,t.x).addScaledVector(_l,t.y).addScaledVector(vl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ps.getNormal(pl,ml,hl,n.normal),u.face=n,u.barycoord=t}return u}var tu=class extends la{constructor(e=null,t=1,n=1,r,i,a,o,s,c=it,l=it,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nu=class extends oc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ru=new ha,iu=new ha,au=[],ou=new ms,su=new ha,cu=new El,lu=new pc,uu=class extends El{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,su)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ru),ou.copy(e.boundingBox).applyMatrix4(ru),this.boundingBox.union(ou)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ru),lu.copy(e.boundingSphere).applyMatrix4(ru),this.boundingSphere.union(lu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cu.geometry=this.geometry,cu.material=this.material,cu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lu.copy(this.boundingSphere),lu.applyMatrix4(n),e.ray.intersectsSphere(lu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ru),iu.multiplyMatrices(n,ru),cu.matrixWorld=iu,cu.raycast(e,au);for(let e=0,n=au.length;e<n;e++){let n=au[e];n.instanceId=i,n.object=this,t.push(n)}au.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tu(new Float32Array(r*this.count),r,this.count,tn,gt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},du=new pc,fu=new yi(.5,.5),pu=new V,mu=class{constructor(e=new el,t=new el,n=new el,r=new el,i=new el,a=new el){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),du.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),du.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(du)}intersectsSprite(e){return du.center.set(0,0,0),du.radius=.7071067811865476+fu.distanceTo(e.center),du.applyMatrix4(e.matrixWorld),this.intersectsSphere(du)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pu.x=r.normal.x>0?e.max.x:e.min.x,pu.y=r.normal.y>0?e.max.y:e.min.y,pu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new ha,gu=class e{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new mu),n[e].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_u=class extends nl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vu=new V,yu=new V,bu=new ha,xu=new sl,Su=new pc,Cu=new V,wu=new V,Tu=class extends vo{constructor(e=new Cc,t=new _u){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)vu.fromBufferAttribute(t,e-1),yu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=vu.distanceTo(yu);e.setAttribute(`lineDistance`,new lc(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(r),Su.radius+=i,e.ray.intersectsSphere(Su)===!1)return;bu.copy(r).invert(),xu.copy(e.ray).applyMatrix4(bu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Eu(this,e,xu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Eu(this,e,xu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Eu(this,e,xu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Eu(this,e,xu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Eu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(vu.fromBufferAttribute(s,i),yu.fromBufferAttribute(s,a),n.distanceSqToSegment(vu,yu,Cu,wu)>r)return;Cu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Cu);if(!(c<t.near||c>t.far))return{distance:c,point:wu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ed=new V,td=new V,nd=class extends Tu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ed.fromBufferAttribute(t,e),td.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ed.distanceTo(td);e.setAttribute(`lineDistance`,new lc(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},rd=class extends la{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},id=class extends la{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ad=class extends la{constructor(e,t,n=ht,r,i,a,o=it,s=it,c,l=Et,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},od=class extends ad{constructor(e,t=ht,n=301,r,i,a=it,o=it,s,c=Et){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sd=class extends la{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cd=class e extends Cc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lc(c,3)),this.setAttribute(`normal`,new lc(l,3)),this.setAttribute(`uv`,new lc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ld=class e extends Cc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new yi;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new lc(a,3)),this.setAttribute(`normal`,new lc(o,3)),this.setAttribute(`uv`,new lc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ud=class e extends Cc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new lc(u,3)),this.setAttribute(`normal`,new lc(d,3)),this.setAttribute(`uv`,new lc(f,2));function _(n){let i=p,a=new yi,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dd=class e extends ud{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fd=class e extends Cc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new yi,s=new yi,c=new yi;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new lc(i,3)),this.setAttribute(`normal`,new lc(i.slice(),3)),this.setAttribute(`uv`,new lc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pd=class e extends fd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},md=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new yi:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new ha;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(hi(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(hi(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var gd=new V,_d=new V,vd=new n,yd=new n,bd=new n,xd=class extends md{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(_d.subVectors(n[0],n[1]).add(n[0]),s=_d);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(gd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=gd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),vd.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),yd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),bd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(vd.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),yd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),bd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(vd.calc(o),yd.calc(o),bd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},r=class extends md{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class e extends Cc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lc(p,3)),this.setAttribute(`normal`,new lc(m,3)),this.setAttribute(`uv`,new lc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wd=class e extends Cc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new lc(p,3)),this.setAttribute(`normal`,new lc(m,3)),this.setAttribute(`uv`,new lc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Td=class e extends Cc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new lc(c,3)),this.setAttribute(`normal`,new lc(l,3)),this.setAttribute(`uv`,new lc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ed(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tf(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ef(e){let t={};for(let n=0;n<e.length;n++){let r=Ed(e[n]);for(let e in r)t[e]=r[e]}return t}function tf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ei.workingColorSpace}var rf={clone:Ed,merge:ef},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sf=class extends nl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ed(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new yi().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ua().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ha().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cf=class extends sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lf=class extends nl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new yi(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends nl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Cr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},df=class extends nl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ff(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hf=class extends mf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:br,endingEnd:br}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xr:i=e,o=2*t-n;break;case Sr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xr:a=e,s=2*n-t;break;case Sr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gf=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_f=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vf=class extends mf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xf(n,t,g,y,r);i[p]=yf(x,o,_,b,m)}return i}};function yf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ff(t,this.TimeBufferType),this.values=ff(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ff(e.times,Array),values:ff(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pf(e.settings)&&(n.settings={inTangents:ff(e.settings.inTangents,Array),outTangents:ff(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case vr:t=this.InterpolantFactoryMethodSmooth;break;case yr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return vr;case this.InterpolantFactoryMethodBezier:return yr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pf(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pf(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sf.prototype.ValueTypeName=``,Sf.prototype.TimeBufferType=Float32Array,Sf.prototype.ValueBufferType=Float32Array,Sf.prototype.DefaultInterpolation=_r;var Tf=class extends Sf{constructor(e,t,n){super(e,t,n)}};Tf.prototype.ValueTypeName=`bool`,Tf.prototype.ValueBufferType=Array,Tf.prototype.DefaultInterpolation=gr,Tf.prototype.InterpolantFactoryMethodLinear=void 0,Tf.prototype.InterpolantFactoryMethodSmooth=void 0;var Ef=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};Ef.prototype.ValueTypeName=`color`;var ep=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ep.prototype.ValueTypeName=`number`;var tp=class extends mf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bi.slerpFlat(i,0,a,c-o,a,c,s);return i}},np=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tp(this.times,this.values,this.getValueSize(),e)}};np.prototype.ValueTypeName=`quaternion`,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends Sf{constructor(e,t,n){super(e,t,n)}};rp.prototype.ValueTypeName=`string`,rp.prototype.ValueBufferType=Array,rp.prototype.DefaultInterpolation=gr,rp.prototype.InterpolantFactoryMethodLinear=void 0,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends Sf{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`vector`;var ap=class extends vo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},op=class extends ap{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sp=new ha,cp=new V,lp=new V,up=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yi(512,512),this.mapType=ut,this.map=null,this.mapPass=null,this.matrix=new ha,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mu,this._frameExtents=new yi(1,1),this._viewportCount=1,this._viewports=[new ua(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(cp),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dp=new V,fp=new bi,pp=new V,mp=class extends vo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ha,this.projectionMatrix=new ha,this.projectionMatrixInverse=new ha,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dp,fp,pp),pp.x===1&&pp.y===1&&pp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dp,fp,pp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dp,fp,pp),pp.x===1&&pp.y===1&&pp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dp,fp,pp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hp=new V,gp=new yi,_p=new yi,vp=class extends mp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hp.x,hp.y).multiplyScalar(-e/hp.z),hp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hp.x,hp.y).multiplyScalar(-e/hp.z)}getViewSize(e,t){return this.getViewBounds(e,gp,_p),t.subVectors(_p,gp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yp=class extends mp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bp=class extends up{constructor(){super(new yp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xp=class extends ap{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vo.DEFAULT_UP),this.updateMatrix(),this.target=new vo,this.shadow=new bp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sp=-90,Cp=1,wp=class extends vo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vp(Sp,Cp,e,t);r.layers=this.layers,this.add(r);let i=new vp(Sp,Cp,e,t);i.layers=this.layers,this.add(i);let a=new vp(Sp,Cp,e,t);a.layers=this.layers,this.add(a);let o=new vp(Sp,Cp,e,t);o.layers=this.layers,this.add(o);let s=new vp(Sp,Cp,e,t);s.layers=this.layers,this.add(s);let c=new vp(Sp,Cp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tp=class extends vp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ep=RegExp(`[\\[\\]\\.:\\/]`,`g`),em=`[^\\[\\]\\.:\\/]`,tm=`((?:WC+[\\/:])*)`.replace(`WC`,em),nm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,em),rm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,em),im=RegExp(`^`+tm+`([^\\[\\]:\\/]+)?`+nm+rm+`$`),am=[`material`,`materials`,`bones`,`map`],om=[`__proto__`,`constructor`,`prototype`],sm=class{constructor(e,t,n){let r=n||cm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ep,``)}static parseTrackName(e){let t=im.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);am.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(om.includes(r)||om.includes(n.objectIndex)||om.includes(i)||om.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cm.Composite=sm,cm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},cm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},cm.prototype.GetterByBindingType=[cm.prototype._getValue_direct,cm.prototype._getValue_array,cm.prototype._getValue_arrayElement,cm.prototype._getValue_toArray],cm.prototype.SetterByBindingTypeAndVersioning=[[cm.prototype._setValue_direct,cm.prototype._setValue_direct_setNeedsUpdate,cm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cm.prototype._setValue_array,cm.prototype._setValue_array_setNeedsUpdate,cm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cm.prototype._setValue_arrayElement,cm.prototype._setValue_arrayElement_setNeedsUpdate,cm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cm.prototype._setValue_fromArray,cm.prototype._setValue_fromArray_setNeedsUpdate,cm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lm=new ha,um=class{constructor(e,t,n=0,r=1/0){this.ray=new sl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lm),this}intersectObject(e,t=!0,n=[]){return fm(e,this,n,t),n.sort(dm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)fm(e[r],this,n,t);return n.sort(dm),n}};function dm(e,t){return e.distance-t.distance}function fm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)fm(r[e],t,n,!0)}}function pm(e,t,n,r){let i=function(e){switch(e){case ut:case dt:return{byteLength:1,components:1};case pt:case ft:case _t:return{byteLength:2,components:1};case vt:case yt:return{byteLength:2,components:4};case ht:case mt:case gt:return{byteLength:4,components:1};case xt:case St:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case Ct:return e*t;case tn:case nn:return e*t/i.components*i.byteLength;case rn:case an:return e*t*2/i.components*i.byteLength;case wt:return e*t*3/i.components*i.byteLength;case Tt:case on:return e*t*4/i.components*i.byteLength;case sn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ln:case un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fn:case mn:return Math.max(e,16)*Math.max(t,8)/4;case dn:case pn:return Math.max(e,8)*Math.max(t,8)/2;case hn:case gn:case vn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _n:case bn:case xn:case Sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Tn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case En:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case er:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case tr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case nr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case rr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ir:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ar:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case or:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case cr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case lr:case ur:case dr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fr:case pr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mr:case hr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var gm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},_m=class extends fa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cd(5,5,5),i=new sf({name:`CubemapFromEquirect`,uniforms:Ed(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new El(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=st),new wp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wp(1,10,null),this._boxMesh=new El(new cd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ym(e,t,n){return new _m(e,{minFilter:lt,generateMipmaps:t,type:_t,colorSpace:Tr,depthBuffer:n})}function bm(e,t,n){return new sf({name:e,uniforms:t,vertexShader:gm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xm(e){return bm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sm(e){return bm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cm=256,wm=256,Tm=512,Em=class{constructor(e){this._cubeMapGenerator=new vm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_i(6/i),16),Cm),o=Math.min(2*a,wm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ym(a,!1,!1),n.texture.minFilter=st);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_i(n),wm),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ym(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new yi(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new yi(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},eh={basic:{uniforms:ef([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:gm.meshbasic_vert,fragmentShader:gm.meshbasic_frag},lambert:{uniforms:ef([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:gm.meshlambert_vert,fragmentShader:gm.meshlambert_frag},phong:{uniforms:ef([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gm.meshphong_vert,fragmentShader:gm.meshphong_frag},standard:{uniforms:ef([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gm.meshphysical_vert,fragmentShader:gm.meshphysical_frag},toon:{uniforms:ef([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:gm.meshtoon_vert,fragmentShader:gm.meshtoon_frag},matcap:{uniforms:ef([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:gm.meshmatcap_vert,fragmentShader:gm.meshmatcap_frag},points:{uniforms:ef([G.points,G.fog]),vertexShader:gm.points_vert,fragmentShader:gm.points_frag},dashed:{uniforms:ef([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gm.linedashed_vert,fragmentShader:gm.linedashed_frag},depth:{uniforms:ef([G.common,G.displacementmap]),vertexShader:gm.depth_vert,fragmentShader:gm.depth_frag},normal:{uniforms:ef([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:gm.meshnormal_vert,fragmentShader:gm.meshnormal_frag},sprite:{uniforms:ef([G.sprite,G.fog]),vertexShader:gm.sprite_vert,fragmentShader:gm.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gm.background_vert,fragmentShader:gm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:gm.backgroundCube_vert,fragmentShader:gm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gm.cube_vert,fragmentShader:gm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gm.equirect_vert,fragmentShader:gm.equirect_frag},distance:{uniforms:ef([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gm.distance_vert,fragmentShader:gm.distance_frag},shadow:{uniforms:ef([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:gm.shadow_vert,fragmentShader:gm.shadow_frag}};eh.physical={uniforms:ef([eh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new yi(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new yi},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new yi},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:gm.meshphysical_vert,fragmentShader:gm.meshphysical_frag};var th={r:0,b:0,g:0},nh=new ha,rh=new H;rh.set(-1,0,0,0,1,0,0,0,1);function ih(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Em(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(th,nf(e)),n.buffers.color.setClear(th.r,th.g,th.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new El(new cd(1,1,1),new sf({name:`BackgroundCubeMaterial`,uniforms:Ed(eh.backgroundCube.uniforms),vertexShader:eh.backgroundCube.vertexShader,fragmentShader:eh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rh),l.material.toneMapped=Ei.getTransfer(i.colorSpace)!==ei,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new El(new Cd(2,2),new sf({name:`BackgroundMaterial`,uniforms:Ed(eh.background.uniforms),vertexShader:eh.background.vertexShader,fragmentShader:eh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ei.getTransfer(i.colorSpace)!==ei,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ah(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function oh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ch(e){let t=this,n=null,r=0,i=!1,a=!1,o=new el,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lh=256,uh=3,dh=20,fh=256,ph=16,mh=3,hh=new V,gh=new U,_h=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gh));let h=new wp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lh,_i(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ym(e,!1,!1),n=Math.log2(e)-uh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ym(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=bm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ph);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _h(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _m(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ci(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cc:sc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function Ch(e,t,n){let r=new WeakMap,i=new ua;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pa(h,p,m,u);g.type=gt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new yi(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Th={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Eh(e,t,n,r,i,a){let o=new fa(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cc;u.setAttribute(`position`,new lc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lc([0,2,0,0,2,0],2));let d=new cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new El(u,d),p=new yp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new fa(t,n,{type:_t,depthBuffer:!1,stencilBuffer:!1}),c=new fa(t,n,{type:_t,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ad(t,n),a===!0&&(l.format=en,l.type=bt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ei.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Th[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var eg=new la,tg=new ad(1,1),ng=new od(1),rg=new pa,ig=new e,ag=new rd,og=[],sg=[],cg=new Float32Array(16),lg=new Float32Array(9),ug=new Float32Array(4);function dg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=og[i];if(a===void 0&&(a=new Float32Array(i),og[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mg(e,t){let n=sg[t];n===void 0&&(n=new Int32Array(t),sg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2fv(this.addr,t),pg(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fg(n,t))return;e.uniform3fv(this.addr,t),pg(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4fv(this.addr,t),pg(n,t)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;ug.set(r),e.uniformMatrix2fv(this.addr,!1,ug),pg(n,r)}}function bg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;lg.set(r),e.uniformMatrix3fv(this.addr,!1,lg),pg(n,r)}}function xg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pg(n,t)}else{if(fg(n,r))return;cg.set(r),e.uniformMatrix4fv(this.addr,!1,cg),pg(n,r)}}function Sg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2iv(this.addr,t),pg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3iv(this.addr,t),pg(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4iv(this.addr,t),pg(n,t)}}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fg(n,t))return;e.uniform2uiv(this.addr,t),pg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fg(n,t))return;e.uniform3uiv(this.addr,t),pg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fg(n,t))return;e.uniform4uiv(this.addr,t),pg(n,t)}}function r_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?r_(tg):eg,n.setTexture2D(t||a,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ig,i)}function o_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?r_(ng):ag,n.setTextureCube(t||a,i)}function s_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rg,i)}function c_(e,t){e.uniform1fv(this.addr,t)}function l_(e,t){let n=dg(t,this.size,2);e.uniform2fv(this.addr,n)}function u_(e,t){let n=dg(t,this.size,3);e.uniform3fv(this.addr,n)}function d_(e,t){let n=dg(t,this.size,4);e.uniform4fv(this.addr,n)}function f_(e,t){let n=dg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p_(e,t){let n=dg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m_(e,t){let n=dg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h_(e,t){e.uniform1iv(this.addr,t)}function g_(e,t){e.uniform2iv(this.addr,t)}function __(e,t){e.uniform3iv(this.addr,t)}function v_(e,t){e.uniform4iv(this.addr,t)}function y_(e,t){e.uniform1uiv(this.addr,t)}function b_(e,t){e.uniform2uiv(this.addr,t)}function x_(e,t){e.uniform3uiv(this.addr,t)}function S_(e,t){e.uniform4uiv(this.addr,t)}function C_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i),o;fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?r_(tg):eg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ig,a[e])}function T_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i),o;fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?r_(ng):ag;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E_(e,t,n){let r=this.cache,i=t.length,a=mg(n,i);fg(r,a)||(e.uniform1iv(this.addr,a),pg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rg,a[e])}var e1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return s_}}(t.type)}},t1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return h_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return b_;case 36295:return x_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}(t.type)}},n1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r1=/(\w+)(\])?(\[|\.)?/g;function i1(e,t){e.seq.push(t),e.map[t.id]=t}function a1(e,t,n){let r=e.name,i=r.length;for(r1.lastIndex=0;;){let a=r1.exec(r),o=r1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i1(n,l===void 0?new e1(s,e,t):new t1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n1(s),i1(n,e)),n=e}}}var o1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c1=37297,l1=0,u1=new H;function d1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p1=new V;function m1(e){return e!==``}function h1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function v1(e){return e.replace(_1,y1)}function y1(e,t){let n=gm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v1(n)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x1(e){return e.replace(b1,S1)}function S1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T1={302:`ENVMAP_MODE_REFRACTION`},E1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m1).join(`
`)).length>0&&(g+=`
`)):(h=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m1).join(`
`),g=[C1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:gm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f1[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,gm.colorspace_pars_fragment,function(e,t){let n=function(e){Ei._getMatrix(u1,Ei.workingColorSpace,e);let t=`mat3( ${u1.elements.map(e=>e.toFixed(4))} )`;switch(Ei.getTransfer(e)){case Er:return[t,`LinearTransferOETF`];case ei:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Ei.getLuminanceCoefficients(p1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p1.x.toFixed(4)}, ${p1.y.toFixed(4)}, ${p1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m1).join(`
`)),o=v1(o),o=h1(o,n),o=g1(o,n),s=v1(s),s=h1(s,n),s=g1(s,n),o=x1(o),s=x1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s1(i,i.VERTEX_SHADER,v),x=s1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d1(i,b,`vertex`),n=d1(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var t0=0,n0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new r0(e),t.set(e,n)),n}},r0=class{constructor(e){this.id=t0++,this.code=e,this.usedTimes=0}};function i0(e,t,n,r,i,a){let o=new Ea,s=new n0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=eh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,P=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,I=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=_e&&!!i.transmissionMap,nt=_e&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ei.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?lt.length-1:null,envMapSize:ie?lt[0].width:null,aoMap:P,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:I,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:_e,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:I&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Ei.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Ei.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=eh[t];n=rf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new e0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function o0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o0),r.length>1&&r.sort(t||s0),i.length>1&&i.sort(t||s0)}}}function l0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c0,e.set(t,[i])):n>=r.length?(i=new c0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function u0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var d0=0;function f0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p0(e){let t=new u0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yi};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yi,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new ha,o=new ha;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(f0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=d0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m0(e){let t=new p0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m0(e),t.set(n,[a])):r>=i.length?(a=new m0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],y0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],b0=new ha,x0=new V,S0=new V;function C0(e,t,n){let r=new mu,i=new yi,a=new yi,o=new ua,s=new uf,c=new df,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yi},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cc;m.setAttribute(`position`,new oc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new El(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new fa(i.x,i.y,{format:rn,type:_t,minFilter:st,magFilter:st,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ad(i.x,i.y,gt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Et,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=it,d.map.depthTexture.magFilter=it}else l.isPointLight?(d.map=new _m(i.x),d.map.depthTexture=new od(i.x,ht)):(d.map=new fa(i.x,i.y),d.map.depthTexture=new ad(i.x,i.y,ht)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Et,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=it,d.map.depthTexture.magFilter=it);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x0.setFromMatrixPosition(l.matrixWorld),e.position.copy(x0),S0.copy(e.position),S0.add(v0[t]),e.up.copy(y0[t]),e.lookAt(S0),e.updateMatrixWorld(),n.makeTranslation(-x0.x,-x0.y,-x0.z),b0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(b0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new fa(i.x,i.y,{format:rn,type:_t}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w0(e,t){let n=new function(){let t=!1,n=new ua,r=null,i=new ua(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=li[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ua().fromArray(te),ie=new ua().fromArray(ne);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),I(!1),ue(1),oe(e.CULL_FACE),le(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function I(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),I(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:I,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yi,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ii(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Er:Ei.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=P(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ei.getPrimaries(Ei.workingColorSpace),r=o.colorSpace===``?null:Ei.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===en,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[tt]:e.REPEAT,[nt]:e.CLAMP_TO_EDGE,[rt]:e.MIRRORED_REPEAT},ne={[it]:e.NEAREST,[at]:e.NEAREST_MIPMAP_NEAREST,[ot]:e.NEAREST_MIPMAP_LINEAR,[st]:e.LINEAR,[ct]:e.LINEAR_MIPMAP_NEAREST,[lt]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ci(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=it,s=s!==1003&&s!==1006&&a.mipmaps.length>0?at:it),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function P(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=P(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ei.getPrimaries(Ei.workingColorSpace),r=o.colorSpace===``?null:Ei.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===en,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=pm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=pm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let I=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ei.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(I.length=0,I.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&I.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,I))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=F,this.useMultisampledRTT=de,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function E0(e,t){return{convert:function(n,r=``){let i,a=Ei.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sf({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new El(new Cd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rv=class extends ui{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new nv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new yi,C=null,w=null,T=new vp;T.viewport=new ua;let E=new vp;E.viewport=new ua;let D=[T,E],O=new Tp,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new xo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new xo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new xo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?en:Et,a=_.stencil?bt:ht);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new fa(d.textureWidth,d.textureHeight,{format:Tt,type:ut,depthTexture:new ad(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fa(f.framebufferWidth,f.framebufferHeight,{format:Tt,type:ut,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new mm;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new vp,o.layers.enable(n),o.viewport=new ua,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new sd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},iv=new ha,av=new H;av.set(-1,0,0,0,1,0,0,0,1);function ov(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(av),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lv=null,uv=class{constructor(e={}){let{canvas:t=function(){let e=ii(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ut}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([on,an,nn]),g=new Set([ut,ht,pt,bt,vt,yt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=wr;let j=0,M=0,N=null,ee=-1,te=null,ne=new ua,re=new ua,ie=null,P=new U(0),ae=0,oe=t.width,F=t.height,se=1,ce=null,le=null,I=new ua(0,0,oe,F),ue=new ua(0,0,oe,F),de=!1,fe=new mu,pe=new gu,me=!1,he=!1,ge=new ha,_e=new V,ve=new ua,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return N===null?se:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,Ee,et,tt,rt,it,at,ot,ct,dt,ft,mt,gt,xt,St,Ct,wt,Tt,Et,en;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tn()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function tn(){Ce=new yh(L),Ce.init(),Tt=new E0(L,Ce),we=new sh(L,Ce,e,Tt),R=new w0(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new Sh(L),Ee=new a0,et=new T0(L,Ce,R,Ee,we,Tt,Te),tt=new vh(T),rt=new hm(L),Et=new ah(L,rt),it=new bh(L,rt,Te,Et),at=new wh(L,it,rt,Et,Te),St=new Ch(L,we,et),mt=new ch(Ee),ot=new i0(T,tt,Ce,we,Et,mt),ct=new ov(T,Ee),dt=new l0,ft=new h0(Ce),xt=new ih(T,tt,R,at,p,s),gt=new C0(T,at,we),en=new sv(L,Te,we,R),Ct=new oh(L,Ce,Te),wt=new xh(L,Ce,Te),Te.programs=ot.programs,T.capabilities=we,T.extensions=Ce,T.properties=Ee,T.renderLists=dt,T.shadowMap=gt,T.state=R,T.info=Te}m!==1009&&(w=new Eh(m,t.width,t.height,o,r,i));let sn=new rv(T,L);function cn(e){e.preventDefault(),oi(`WebGLRenderer: Context Lost.`),E=!0}function ln(){oi(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=gt.enabled,n=gt.autoUpdate,r=gt.needsUpdate,i=gt.type;tn(),Te.autoReset=e,gt.enabled=t,gt.autoUpdate=n,gt.needsUpdate=r,gt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=Ee.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),Ee.remove(e)}(t)}function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&mt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*se,F*se).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(I)},this.setViewport=function(e,t,n,r){e.isVector4?I.set(e.x,e.y,e.z,e.w):I.set(e,t,n,r),R.viewport(ne.copy(I).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(re.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=xt.getClearColor(),r=xt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),xt.dispose(),dt.dispose(),ft.dispose(),et.dispose(),Ee.dispose(),tt.dispose(),at.dispose(),it.dispose(),Et.dispose(),en.dispose(),ot.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ye),et.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ei.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ee.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==te)){let t=e===te&&r.id===ee;mt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==mt.numPlanes||v.numIntersection!==mt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=Ee.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,et),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,et),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,et),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,et)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,et))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,et),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,et),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,et));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&St.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(lv===null&&(lv=new tu(cv,16,16,rn,_t),lv.name=`DFG_LUT`,lv.minFilter=st,lv.magFilter=st,lv.wrapS=nt,lv.wrapT=nt,lv.generateMipmaps=!1,lv.needsUpdate=!0),lv)),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ct.refreshFogUniforms(j,a),ct.refreshMaterialUniforms(j,r,se,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}o1.upload(L,wn(v),j,et)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o1.upload(L,wn(v),j,et),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];en.update(n,w),en.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Et.setup(i,r,s,n,c);let h,g=Ct;if(c!==null&&(h=rt.get(c),(g=wt).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=Ee.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ft.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=mt.init(this.clippingPlanes,he))===!0&&mt.setGlobalState(this.clippingPlanes,t),D!==null&&gt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ee.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new mm;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&mt.setGlobalState(T.clippingPlanes,n),r&&R.viewport(ne.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new fa(1,1,{generateMipmaps:!0,type:e?_t:ut,minFilter:lt,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ei.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(P),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&xt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&mt.setGlobalState(T.clippingPlanes,r),bn(e,n,r),et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(P,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=ye);let r=Ee.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=Ee.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=Ee.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ft.get(e,C.length),x.init(t),x.state.textureUnits=et.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,ri,t.reversedDepth),he=this.localClippingEnabled,me=mt.init(this.clippingPlanes,he),b=dt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(be=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&xt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&mt.beginShadows();let i=x.state.shadowsArray;if(gt.render(i,e,t),me===!0&&mt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);be&&xt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),be&&xt.render(e),vn(b,e,t)}N!==null&&M===0&&(et.updateMultisampleRenderTarget(N),et.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Et.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],et.setTextureUnits(x.state.textureUnits),me===!0&&mt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Ee.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ee.get(e.texture).__webglTexture=t,Ee.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ee.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=Ee.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,R.viewport(ne),R.scissor(re),R.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)et.setupRenderTarget(e);else if(o.__hasExternalTextures)et.rebindTextures(e,Ee.get(e.texture).__webglTexture,Ee.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ee.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);et.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ee.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&et.useMultisampledRTT(e)===!1?Ee.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(I).multiplyScalar(se).round(),re.copy(ue).multiplyScalar(se).round(),ie=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ne),R.scissor(re),R.setScissorTest(ie),i){let r=Ee.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=Ee.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=Ee.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ee.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Tt.convert(c),Tt.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ee.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Tt.convert(u),Tt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;et.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Tt.convert(t.format),_=Tt.convert(t.type),v;t.isData3DTexture?(et.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(et.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(et.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ee.get(e),r=Ee.get(t),h=Ee.get(n.__renderTarget),g=Ee.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ee.has(e)){let n=Ee.get(e),r=Ee.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){Ee.get(e).__webglFramebuffer===void 0&&et.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?et.setTextureCube(e,0):e.isData3DTexture?et.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?et.setTexture2DArray(e,0):et.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ei._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ei._getUnpackColorSpace()}},dv={house:[1,1],cabin:[1,1],bungalow:[1,1],stone:[1,1],family:[1,1],terrace:[2,1],duplex:[2,1],villa:[2,2],mansion:[3,2],loft:[1,2],studio:[1,1],residence:[2,2],tower:[2,2],flats:[2,1],chalet:[1,2],nursery:[1,2],school:[2,2],middle:[3,2],high:[3,3],university:[4,4],library:[2,1],clinic:[1,1],hospital:[4,3],dental:[1,1],ambulance:[2,1],police:[2,2],guard:[1,1],fire:[2,2],rescue:[2,1],parking:[2,2],park:[1,1],garden:[2,2],sports:[3,2],pool:[2,3],museum:[3,2],theatre:[2,2],fund:[1,1],wheat:[3,2],mill:[2,2],pasture:[3,2],dairy:[2,2],orchard:[3,2],juice:[2,2],cotton:[3,2],textile:[3,2],timber:[3,2],sawmill:[3,2],plaza:[3,3],commons:[4,3],stadium:[4,4],station:[5,3],airport:[6,4],market:[1,1],pharmacy:[1,1],mall:[4,4],fashion:[1,2],book:[1,1],flower:[1,1],tech:[2,1],furniture:[3,2],toy:[1,1],cafe:[1,1],restaurant:[2,1],bakery:[1,1],ice:[1,1],pizza:[1,1],patisserie:[1,1],burger:[1,1],barber:[1,1],hotel:[2,3],cinema:[3,2],bank:[2,1],gym:[2,1],vet:[1,1],bike:[1,1],office:[2,2]},fv=e=>dv[e].join(`×`),pv=e=>e.plot?{x:e.plot.x+(e.plot.w-1)/2,z:e.plot.z+(e.plot.d-1)/2}:e;function mv(e){let t=e.plot;return t?Array.from({length:t.w*t.d},(e,n)=>({x:t.x+n%t.w,z:t.z+Math.floor(n/t.w)})):[e]}var hv=[[0,1],[1,0],[0,-1],[-1,0]];function gv(e,t,n){let[r,i]=dv[t],[a,o]=hv[n],s=a?i:r,c=a?r:i;return Array.from({length:r},(e,t)=>t).sort((e,t)=>Math.abs(e-(r-1)/2)-Math.abs(t-(r-1)/2)).map(t=>({x:e.x-(a?a>0?s-1:0:t),z:e.z-(o?o>0?c-1:0:t),w:s,d:c}))}var _v=new WeakMap;function vv(e){let t=_v.get(e);if(!t){t={...e};for(let n of Object.values(e))if(n.plot)for(let e of mv(n))t[e.x+`,`+e.z]=n;_v.set(e,t)}return t}function yv(e,t){let n=vv(e)[t.x+`,`+t.z];return n?.plot?{x:n.x,z:n.z}:t}var bv={x:14,z:-1};function xv(){let e={};for(let t=bv.x;t<=20;t++)for(let n of[0,-1])e[t+`,`+n]={x:t,z:n,kind:`road`,turn:0,level:1,progress:0,road:`avenue`,dir:n===bv.z?2:0};return e}var Sv=({x:e,z:t})=>(t===0||t===-1)&&e>=bv.x&&e<=20,K=({x:e,z:t})=>e+`,`+t,Cv=({x:e,z:t})=>[{x:e+1,z:t},{x:e-1,z:t},{x:e,z:t+1},{x:e,z:t-1}];function wv(e,t,n=0){let r=[1,3,0,2],i=Cv(t).flatMap((t,n)=>e[K(t)]?.kind===`road`?[r[n]]:[]);return i.includes(n)?n:i[0]??n}function Tv(e,t){return e.kind===`road`&&t.kind===`road`?(!e.ports||e.ports.includes(K(t)))&&(!t.ports||t.ports.includes(K(e))):[e,t].every(n=>n.kind!==`bridge`||(n.axis===`z`?e.x===t.x:e.z===t.z))}function Ev(e,t){let n=Cv(t);if(t.kind===`road`)for(let r of[-1,1])for(let i of[-1,1]){let a=e[t.x+r+`,`+(t.z+i)];a?.kind===`road`&&(t.ports||a.ports)&&Tv(t,a)&&n.push({x:a.x,z:a.z})}return n}function ey(e,t=!1){let n=[{x:20,z:bv.z}],r=vv(e),i=new Set;if(e[K(n[0])]?.kind!==`road`)return i;i.add(K(n[0]));for(let a of n){let{kind:o,span:s}=e[K(a)];s&&!i.has(K(s))&&e[K(s)]?.span&&(i.add(K(s)),n.push(s));for(let s of Ev(e,e[K(a)])){let c=K(r[K(s)]??s),l=e[c]?.kind;t&&ue(e[c]?.road)||l&&l!==`decor`&&!i.has(c)&&(o!==`road`||l!==`road`||Tv(e[K(a)],e[c]))&&(o!==`bridge`&&l!==`bridge`||Tv(e[K(a)],e[c])&&!F(l))&&(i.add(c),F(l)||n.push(s))}}return i}var ty=e=>e.trace??e,ny=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z),ry=(e,t)=>e.x===t.x&&e.z===t.z;function iy(e){return Array.from({length:8},(t,n)=>{let r=Math.cos(-n*Math.PI/4),i=Math.sin(-n*Math.PI/4);return{x:e.x+Math.round(r),z:e.z+Math.round(i),trace:{x:e.x+r,z:e.z+i}}})}function ay(e){let t=vv(e);for(let n of Object.values(e)){if(n.circle!==void 0){let t=n.circle;if(!t||!Number.isSafeInteger(t.x)||!Number.isSafeInteger(t.z)||Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1)return!1;let r=e[K(t)];if(r?.decor!==`fountain`||!r.circle||!ry(r.circle,t))return!1;if(ry(n,t)){if(n.kind!==`decor`||n.trace)return!1;let r=iy(t);if(r.some((n,i)=>{let a=e[K(n)];return!a?.circle||!ry(a.circle,t)||!a.trace||ny(a.trace,n.trace)>1e-4||!a.ports?.includes(K(r[(i+1)%8]))||!a.ports.includes(K(r[(i+7)%8]))||a.ports.some(e=>!r.some(t=>K(t)===e)&&(i%2==1||e!==K({x:n.x*2-t.x,z:n.z*2-t.z})))}))return!1}else if(!n.trace)return!1}if(n.trace!==void 0){if(!n.trace||n.kind!==`road`||n.road!==`street`||n.span||Sv(n)||!n.ports||![n.trace.x,n.trace.z].every(Number.isFinite)||Math.max(Math.abs(n.trace.x-n.x),Math.abs(n.trace.z-n.z))>.501)return!1;for(let t of n.ports){let r=e[t];if(!r||r.kind!==`road`||!Tv(n,r))continue;let i=r.x-n.x,a=r.z-n.z;if(Math.max(Math.abs(i),Math.abs(a))!==1)return!1;if(i&&a){let t=e[n.x+`,`+r.z],i=e[r.x+`,`+n.z];if(t&&i&&t.ports?.includes(K(i))&&i.ports?.includes(K(t)))return!1}}if(!n.circle)for(let e of Cv(n)){let r=t[K(e)];if(r&&F(r.kind)&&ny(e,n.trace)<.8)return!1}}}return!0}function oy(e,t,n){let r=ty(e),i=ty(t),a=e.circle;if(a&&t.circle&&ry(a,t.circle)){let e=Math.atan2(r.z-a.z,r.x-a.x),t=Math.sign((r.x-a.x)*(i.z-a.z)-(r.z-a.z)*(i.x-a.x)),o=e+t*n*Math.PI/4;return{x:a.x+Math.cos(o),z:a.z+Math.sin(o),dx:-t*Math.sin(o),dz:t*Math.cos(o)}}let o=i.x-r.x,s=i.z-r.z,c=Math.hypot(o,s)||1;return{x:r.x+o*n,z:r.z+s*n,dx:o/c,dz:s/c}}function sy(e){let t=[];for(let n of Object.values(e))if(n.trace)for(let e of Cv(n))ny(n.trace,e)<1.16&&t.push(K(e));return t}function cy(e,t,n,r){let i=1-r,a=i*(t.x-e.x)+r*(n.x-t.x),o=i*(t.z-e.z)+r*(n.z-t.z),s=Math.hypot(a,o)||1;return{x:i*i*e.x+2*r*i*t.x+r*r*n.x,z:i*i*e.z+2*r*i*t.z+r*r*n.z,dx:a/s,dz:o/s}}function ly(e,t){let n=Math.abs(e.x-t.x)+Math.abs(e.z-t.z);return!Number.isSafeInteger(n)||n<6||n>31||e.x!==t.x&&e.z!==t.z?[]:Array.from({length:n+1},(n,r)=>({x:e.x+r*Math.sign(t.x-e.x),z:e.z+r*Math.sign(t.z-e.z)}))}function uy(e,t,n){let r=e.start.x===e.end.x?`z`:`x`,i=r===`x`?t:n;return .86*Math.max(0,Math.min(1,(Math.min(Math.abs(i-e.start[r]),Math.abs(i-e.end[r]))-.5)/2))}function dy(e,t,n,r){let i=Math.max(0,ee(t,n,r));if(!e)return i;if(!e.tunnel)return i+uy(e,t,n);let a=e.start.x===e.end.x?`z`:`x`,o=a===`x`?t:n,s=o-e.start[a]<e.end[a]-o,c=s?e.start:e.end,l=Math.max(0,Math.min(1,(Math.abs(o-c[a])-.85)/1.65));if(!l)return i;if(l===1)return-.8;let u=c[a]+(s?.85:-.85);return Math.max(0,ee(a===`x`?u:t,a===`z`?u:n,r))*(1-l)-.8*l}function fy(e){let t=e.deck;return!!t?.tunnel&&Math.min(Math.abs(t.start.x-e.x)+Math.abs(t.start.z-e.z),Math.abs(t.end.x-e.x)+Math.abs(t.end.z-e.z))===1}function py(e){let t=[];for(let[n,r]of hy(e))if(!r.deck?.tunnel)t.push(n);else if(fy(r))for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)t.push(K({x:r.x+e,z:r.z+n}));return t}var my=new WeakMap;function hy(e){let t=my.get(e);if(t)return t;t=new Map;for(let n of Object.values(e)){if(!n.span||n.x>n.span.x||n.z>n.span.z)continue;let e={tunnel:n.tunnel,start:{x:n.x,z:n.z},end:n.span};for(let r of ly(n,n.span).slice(1,-1))t.set(K(r),{...r,kind:`road`,level:1,progress:0,turn:0,road:`street`,dir:+(n.x===n.span.x),deck:e})}return my.set(e,t),t}function gy(e,t){let n=t.deck;if(n){let r=n.start.x===n.end.x?`z`:`x`;return[-1,1].map(n=>{let i=K({...t,[r]:t[r]+n});return hy(e).get(i)??e[i]}).filter(Boolean)}if(!t.span)return[];let r=ly(t,t.span)[1],i=r&&hy(e).get(K(r));return i?[i]:[]}function _y(e){let t=vv(e),n=new Set;for(let r of Object.values(e)){if(r.deck||r.tunnel!==void 0&&(r.tunnel!==!0||!r.span))return!1;if(!r.span)continue;let i=e[K(r.span)],a=ly(r,r.span);if(!a.length||r.kind!==`road`||r.road!==`street`||!i?.span||K(i.span)!==K(r)||i.tunnel!==r.tunnel||Sv(r))return!1;if(!(r.x>i.x||r.z>i.z))for(let[e,i]of a.entries()){let o=K(i);if(n.has(o))return!1;if(n.add(o),!e||e===a.length-1||r.tunnel&&e>=3&&e<a.length-3)continue;let s=t[o];if(s&&(s.kind!==`road`||e<3||e>=a.length-3||s.span))return!1}}return!0}var vy=[[1,0],[0,1],[-1,0],[0,-1]],yy=`#535a60`,by=(e,t,n)=>Math.max(0,ee(e,t,n))+.057;function xy(e,t){return t.deck?gy(e,t):Ev(e,t).map(t=>e[K(t)]).filter(e=>e&&(e.kind===`bridge`||e.kind===`road`)&&!(!t.ports&&!e.ports&&I[t.road??`street`].one&&I[e.road??`street`].one&&(t.dir??0)%2==(e.dir??0)%2&&((t.dir??0)%2==0?t.x===e.x:t.z===e.z))&&Tv(t,e)&&(t.z===e.z||!(Sv(t)&&Sv(e)))).concat(gy(e,t))}function Sy(e,t,n){let r=xy(e,t);return t.road===`cycle`?r.filter(n=>n.road===`cycle`||!n.circle&&!n.span&&!n.trace&&n.kind===`road`&&xy(e,n).some(e=>e.road===`cycle`&&e.x===2*n.x-t.x&&e.z===2*n.z-t.z)):n?r.filter(e=>e.road===`cycle`&&e.x===2*t.x-n.x&&e.z===2*t.z-n.z):[]}function Cy(e,t){return ue(t.road)?[]:xy(e,t).filter(e=>{if(ue(e.road))return!1;if(t.circle&&e.circle)return(t.x-t.circle.x)*(e.z-t.circle.z)-(t.z-t.circle.z)*(e.x-t.circle.x)<0;let n=vy.findIndex(([n,r])=>e.x===n+t.x&&e.z===r+t.z);return(!I[t.road??`street`].one||t.dir===n)&&(!I[e.road??`street`].one||(n+2)%4!==e.dir)})}function wy(e,t,n,r){let i=r<.5,a=i?t:n;if(de.some(e=>e===a.road)&&a.round!==!1&&!a.trace&&!a.deck&&!a.circle){let o=xy(e,a);if(o.length===2&&o.every(e=>!e.trace)&&o[0].x!==o[1].x&&o[0].z!==o[1].z){let e=i?o.find(e=>e!==n):t,s=i?n:o.find(e=>e!==t),c=(i?r+.5:r-.5)*Math.PI/2,l=e.x-a.x,u=e.z-a.z,d=s.x-a.x,f=s.z-a.z,p=Math.sin(c),m=Math.cos(c);return{x:a.x+.5*(l*(1-p)+d*(1-m)),z:a.z+.5*(u*(1-p)+f*(1-m)),dx:-l*m+d*p,dz:-u*m+f*p}}}if(!a.circle&&!a.deck&&(t.trace||n.trace)){let o=xy(e,a);if(o.length===2){let e=i?o.find(e=>e!==n):t,s=i?n:o.find(e=>e!==t);return cy(oy(a,e,.5),ty(a),oy(a,s,.5),i?r+.5:r-.5)}}return oy(t,n,r)}function Ty(e,t,n){let r=I[e.road??`street`],i=r.width,a=xy(t,e);if(e.trace||a.some(t=>t.trace||t.x!==e.x&&t.z!==e.z))return function(e,t,n){let r=ty(e);function i(t,r,i=!1,a=!1,o=!0){let s=ny(t,r);if(s<1e-5)return;let c=(r.x-t.x)/s,l=(r.z-t.z)/s;function u(i,a,o,u,d,f){n((t.x+r.x)/2-e.x-l*i,a,(t.z+r.z)/2-e.z+c*i,s+f,o,u,d,0,-Math.atan2(l,c))}u(0,.003,.082,.64,yy,i?.036:.014),!i&&o&&u(0,.049,.009,.021,`#ffd588`,.006);for(let e of[-1,1])a&&e>0||(u(.34*e,.02,.099,.048,`#c5beb0`,i?.036:.012),u(.295*e,.048,.008,.012,`#fff7dd`,i?.033:.009))}let a=e.circle;if(a){let o=t.filter(e=>!e.circle);for(let n of t.filter(e=>e.circle)){let t=r;for(let s=1;s<=5;s++){let c=oy(e,n,s/10);c.dx*(r.z-a.z)-c.dz*(r.x-a.x)>0?i(t,c,!0,!!o.length):i(c,t,!0,!!o.length),t=c}}for(let t of o)i(r,oy(e,t,.5),!1,!1,!1);if(e.x!==a.x&&e.z!==a.z){let t=r.z-a.z,i=a.x-r.x;for(let a of[-1,1])n(r.x-e.x+i*a*.048,.053,r.z-e.z-t*a*.048,.166,.012,.036,`#fff9db`,0,-Math.atan2(i,t)-a*.68)}}else if(!t.length)n(r.x-e.x,.003,r.z-e.z,.64,.082,.64,yy);else if(t.length===2){let n=oy(e,t[0],.5),a=oy(e,t[1],.5),o=Math.abs(n.dx*a.dz-n.dz*a.dx)<.001?1:8,s=n;for(let e=1;e<=o;e++){let t=cy(n,r,a,e/o);i(s,t),s=t}}else{for(let n of t){let a=oy(e,n,.5);i(t.length===1?{x:r.x-a.dx*.34,z:r.z-a.dz*.34}:r,a,!1,!1,t.length===1)}if(t.length>=3)for(let t=0;t<6;t++)n(r.x-e.x,.025,r.z-e.z,.79,.096,.42,yy,0,t*Math.PI/6)}}(e,a,n);let o=a.some(t=>e.x!==t.x),s=a.some(t=>e.z!==t.z),c=s&&!o?1:o?0:(e.dir??0)%2,l=o&&s,u=e.road===`walkway`,d=e.road===`cycle`,f=e.road===`median`,p=d?`#268f94`:u?`#dbb68a`:yy,m=`#c5beb0`;function h(e,t,r,i,a,o,s){n(c?t:e,a,c?e:t,c?i:r,o,c?r:i,s)}if(l&&a.length===2&&e.round!==!1){let t=a.find(t=>t.x!==e.x).x-e.x,o=a.find(t=>t.z!==e.z).z-e.z,s=Math.PI/24;for(let e=0;e<12;e++){let a=(e+.5)*s,c=Math.cos(a),l=Math.sin(a);function u(e,r,i,a,u){n(t*(.5-e*c),i,o*(.5-e*l),(e+r/2)*2*Math.tan(s/2)+.001,a,r,u,0,Math.atan2(o*c,t*l))}u(.5,i,.003,.082,p);for(let e of[-1,1])u(.5+e*(i/2+.02),.04,.02,.099,m),u(.5+e*(i/2-.026),.014,.048,.008,`#f3eee1`);f&&(u(.5,.12,.057,.032,`#e4d9c0`),u(.5,.084,.077,.016,`#88ae5e`)),d&&e%6<3&&u(.5,.013,.049,.009,`#fffbed`);for(let t=1;t<r.lanes;t++){if(f&&t===2)continue;let n=!r.one&&t*2===r.lanes;(n||e%6<3)&&u(.5+i*(t/r.lanes-.5),n?.022:.014,.048,.008,n?`#ffd588`:`#fffbed`)}}}else if(l){n(0,.003,0,i,.082,i,p);for(let t of a){let r=t.x-e.x,o=t.z-e.z,s=(1+i)/4,c=(1-i)/2;if(n(r*s,.003,o*s,r?c:i,.082,r?i:c,p),a.length>=3&&c>.12)for(let e=-2;e<=2;e++)n(r*s+o*e*i/6,.049,o*s+r*e*i/6,r?.09:.035,.008,r?.035:.09,`#ece9d9`)}}else{h(0,0,1,i,.003,.082,p);for(let e of[-1,1])h(0,e*(i/2-.026),1,.013,.048,.008,`#f3eee1`),h(0,e*(i/2+.026),1,Math.min(.08,1-i),.02,.099,m);if(f){h(0,0,1,.115,.056,.03,`#e4d9c0`),h(0,0,1,.084,.076,.018,`#83aa5c`);for(let e of[-1,1])h(.24*e,0,.29,.074,.097,.044,`#629453`),h(.25*e,0,.06,.055,.127,.021,e>0?`#ffc653`:`#ff9680`)}if(u){for(let e=0;e<4;e++)h(-.375+e*.25,0,.237,i-.08,.047,.008,e%2?`#ebcfa4`:`#e4c096`);h(0,0,1,.009,.052,.004,`#c9a37b`)}if(d)for(let e of[-1,1])h(.25*e,0,.25,.014,.048,.008,`#fff9db`);for(let e=1;e<r.lanes;e++){if(f&&e===2)continue;let t=i*(e/r.lanes-.5);if(!r.one&&t===0)h(0,0,1,.022,.048,.008,`#ffd588`);else for(let e of[-.25,.25])h(e,t,.24,.014,.048,.008,`#fffbed`)}if(r.one){let t=(e.dir??0)<2?1:-1,n=r.lanes===1?0:i/4;h(-.04*t,n,.21,.027,.055,.01,`#ffffff`);for(let e=0;e<5;e++)h((.045+e*.025)*t,n,.027,.17-e*.032,.055,.01,`#ffffff`)}}}function Ey(e,t,n,r){let i=`#db9556`,a=`#546978`,o=`#ffaf22`;e(0,.095,0,t*.83,.12,n*.81,`#cfc0ae`);for(let r of[-1,1])for(let i of[-1,1])e(r*t*.396,.447,i*n*.39,.045,.8,.045,a);for(let a=0;a<r;a++){let r=.23+a*.256;for(let a of[-1,1])e(0,r,a*n*.39,.84*t,.042,.062,i);for(let a of[-1,1])e(a*t*.39,r,0,.064,.04,n*.81,i);a&&e(0,r-.142,0,t*.667,.228,n*.65,a===1?`#ba6846`:`#e6d3a4`)}let s=-.32*t,c=-.29*n,l=1.48+.15*(t-1);for(let t of[-1,1])e(s+t*.06,l/2,c,.03,l,.08,o);for(let t=0;t<8;t++)e(s,l*(t+.5)/8,c,.217,.024,.035,o,t%2?1:-1);e(0,l,c,t*1.26,.073,.09,o),e(-t*.55,l-.067,c,.155,.139,.144,a),e(s+.12,l-.089,c,.16,.14,.151,`#edb446`),e(s+.12,l-.073,c+.08,.115,.078,.016,`#29576c`);let u=t*(.13*r-.06);e(u,l-.19,c,.013,.38,.013,a),e(u,l-.395,c,.164,.076,.128,i)}var e2=[`rail`,`tram`],t2=e=>e===`rail`||e===`tram`,n2=e=>e===`depot`?`rail`:e===`tramStop`?`tram`:void 0;function r2(e,t,n,r){let[i,a]=hv[n],o=e[K({x:t.x+i,z:t.z+a})];return o?.decor===r?o:void 0}function i2(e,t){return Cv(t).map(t=>e[K(t)]).filter(e=>e?.decor===t.decor)}function a2(e,t,n){let r=new Map,i=[t];for(let a of i){if(a===n){let e=[];for(let i=n;i!==t;i=r.get(i))e.push(i);return e.reverse()}for(let n of i2(e,a))n!==t&&!r.has(n)&&(i.push(n),r.set(n,a))}return[]}function o2(e){let t=[],n=new Set,r=new Set,i=Object.values(e);for(let a of e2){let o=new Map;for(let t of i)if(n2(t.decor)===a){let r=r2(e,t,t.turn,a);r&&o.set(r,t),n.add(t)}for(let i of o.keys()){if(r.has(i))continue;let s=[i];r.add(i);for(let t of s)for(let n of i2(e,t))r.has(n)||(s.push(n),r.add(n));let c=s.filter(e=>o.has(e)).sort((e,t)=>(o.get(e).stopOrder??0)-(o.get(t).stopOrder??0));if(c.length<2)continue;let l=c.map(e=>o.get(e));for(let e of l)n.delete(e);let u=[c[0]],d=new Set([0]);for(let t=1;t<c.length;t++){for(let n of a2(e,c[t-1],c[t]))u.push(n);d.add(u.length-1)}let f=u.length-1;for(let e=f-1;e>0;e--)d.has(e)&&d.add(u.length),u.push(u[e]);t.push({track:a,path:u,calls:d,stops:l,index:0,progress:0,wait:1.6})}}return{routes:t,unserved:n}}function s2(e,t){e.wait>0?e.wait=Math.max(0,e.wait-t):(e.progress+=Math.min(.2,t)*(e.track===`rail`?1.65:1.05),e.progress>=1&&(e.index=(e.index+1)%e.path.length,--e.progress,e.calls.has(e.index)&&(e.wait=e.track===`rail`?2:1.4,e.progress=0)))}function c2(e,t){let n=e.path.length,r=e.index+e.progress+t,i=Math.floor(r+.5),a=r-i+.5,o=t=>e.path[(t%n+n)%n],s=o(i),c=o(i-1),l=o(i+1);function u(e){return c===l?s[e]+Math.abs(a-.5)*(c[e]-s[e]):s[e]+.5*((1-a)**2*(c[e]-s[e])+a*a*(l[e]-s[e]))}return{x:u(`x`),z:u(`z`)}}var l2=`#fff1c9`,u2=`#43515b`,d2=`#264657`,f2=`#d6dfe0`;function p2(e,t,n){let r=t.decor===`tram`||t.decor===`tramStop`,i=r?`#159785`:`#ba4436`;if(t.decor===`rail`||t.decor===`tram`){let i=i2(n,t).map(e=>[e.x-t.x,e.z-t.z]);i.length||i.push([-1,0],[1,0]),i.length===1&&i.push([-i[0][0],-i[0][1]]);let a=r?.092:.13,o=i.length===2&&i[0][0]!==i[1][0]&&i[0][1]!==i[1][1];for(let[t,n]of i){let i=Math.atan2(-n,t);e(t*.13,.023,n*.13,.74,.046,r?.42:.5,r?`#8fa89a`:`#85817a`,0,i);for(let o of[.12,.32])e(o*t,.052,o*n,.071,.024,a*2+.137,r?`#adbbb1`:`#695343`,0,i);if(!o)for(let r of[-a,a])e(t*.18-n*r,.077,n*.18+t*r,.64,.042,.036,f2,0,i)}if(o){let[[t,n],[r,o]]=i;for(let i of[-a,a]){let a=e=>{let a=.5*(1-e)**2,s=.5*e*e,c=-t*(1-e)+r*e,l=-n*(1-e)+o*e,u=Math.hypot(c,l);return[t*a+r*s-i*l/u,n*a+o*s+i*c/u]};for(let t=0;t<7;t++){let[n,r]=a(t/7),[i,o]=a((t+1)/7);e((n+i)/2,.077,(r+o)/2,Math.hypot(n-i,r-o)+.012,.042,.036,f2,0,Math.atan2(r-o,i-n))}}}}else{e(0,.069,0,.97,.138,.96,`#b6aaa0`),e(0,.145,.432,.945,.02,.058,`#ffd051`);for(let t of[-1,1])e(.36*t,.4,.15,.047,.54,.05,u2),e(.27*t,.235,.11,.21,.084,.126,`#d9964f`);if(r)e(0,.4,-.08,.75,.465,.036,`#8ebfc1`);else{e(0,.428,-.158,.86,.57,.52,l2),e(0,.428,.109,.186,.55,.03,d2);for(let t of[-.276,.276])e(t,.483,.11,.167,.21,.032,`#65a8b7`);e(0,.743,-.132,.97,.095,.638,i),e(0,.82,-.125,.76,.075,.446,`#873d33`),e(0,.773,.216,.224,.229,.046,l2),e(0,.815,.248,.018,.084,.02,u2),e(.036,.773,.248,.087,.018,.02,u2)}e(0,.66,.246,.93,.069,.382,i),e(0,.61,.44,.32,.098,.024,u2);for(let t of[-.092,0,.092])e(t,.61,.457,.061,.039,.012,`#ffd476`)}}function m2(e,t,n){let r=(n+(e.x===t.x?5e3:0))%1e4;return r<3800?2:+(r<4600)}function h2(e,t,n,r,i,a){return n<=.36&&a.has(t)&&m2(e,t,i)!==2?Math.min(.36,n+r):n+r}var g2=[`#e65947`,`#338ada`,`#10856d`,`#905ac2`];function _2(e,t,n){let[r,i]=hv[n],a=e[K({x:t.x+r,z:t.z+i})];return a?.kind===`road`&&!a.circle&&!a.trace&&!ue(a.road)?a:void 0}function v2(e,t,n){let r=new Map,i=[t];for(let a of i){if(a===n){let e=[];for(let i=n;i!==t;i=r.get(i))e.push(i);return e.reverse()}for(let n of Cy(e,a))n!==t&&!r.has(n)&&(r.set(n,a),i.push(n))}}function y2(e){let t=Object.values(e).filter(e=>e.decor===`stop`&&e.bus),n=t.length?ey(e,!0):new Set;return g2.map((r,i)=>{let a=t.filter(e=>e.bus===i+1).sort((e,t)=>(e.stopOrder??0)-(t.stopOrder??0)),o=[],s=new Map,c=a.map(t=>_2(e,t,t.turn)),l=e=>({color:r,stations:a,path:o,calls:s,status:e,id:i+1});if(!c.length)return l(`empty`);if(c.some(e=>!e||!n.has(K(e))))return l(`offline`);if(c.length===1)return l(`single`);if(new Set(c).size!==c.length)return l(`duplicate`);for(let t=0;t<c.length;t++){let n=c[t],r=v2(e,n,c[(t+1)%c.length]);if(!r)return l(`broken`);s.set(o.length,a[t]),o.push(n,...r.slice(0,-1))}return l(`active`)})}function b2(e){return e.filter(e=>e.status===`active`).map(e=>({line:e,index:0,t:0,dwell:1.6,onboard:0,waiting:new Map}))}function x2(e,t,n,r){let{path:i,calls:a}=e.line;if(e.dwell>0){if(e.dwell-=t,e.dwell<=0){let t=K(a.get(e.index)),n=e.waiting.get(t)??0;e.onboard=Math.min(n,6),e.waiting.set(t,n-e.onboard)}return}let o=i[e.index],s=i[(e.index+1)%i.length];e.t=h2(o,s,e.t,t*.94/Math.max(.5,ny(ty(o),ty(s))),n,r),e.t>=1&&(e.index=(e.index+1)%i.length,--e.t,a.has(e.index)&&(e.t=0,e.dwell=1.6,e.onboard=0))}function S2(e,t,n){function r(r,i,a,o,s,c,l){t?e(a,i,r*n,c,s,o,l):e(r*n,i,a,o,s,c,l)}let i=`#c6b797`,a=`#495e62`;r(.135,.235,0,.68,.47,.91,a),r(-.226,.225,0,.05,.42,.735,`#192934`),r(.06,.51,0,.86,.105,.99,i),r(.06,.58,0,.89,.05,1.02,a),r(.06,.625,0,.76,.055,.92,`#9aa59c`),r(.12,.663,0,.32,.038,.56,a);for(let e=-2;e<=2;e++)r(.12,.69,e*.1,.29,.02,.04,`#899b99`);for(let e=-3;e<=3;e++)r(-.352,.616,e*.115,.07,.025,.113,e%2?`#ffbc49`:`#324149`);for(let e of[-1,1])r(-.32,.673,e*.405,.095,.12,.09,a),r(-.32,.754,e*.405,.079,.063,.079,`#ffda75`);for(let e of[-1,1]){r(-.21,.23,e*.406,.37,.46,.123,i),r(-.312,.048,e*.41,.23,.096,.185,a),r(-.365,.377,e*.306,.065,.098,.095,i),r(-.395,.317,e*.271,.04,.052,.046,`#ffcb63`);for(let t=0;t<3;t++)r(-.404,.125+t*.069,e*.404,.024,.04,.084,t%2?`#374947`:`#ffbd50`);r(-.38,.481,e*.162,.023,.045,.092,`#fff1ba`)}r(-.373,.522,0,.03,.08,.135,`#efe4c8`)}function C2(e,t,n){let r=`#206b60`,i=`#fff2d6`,a=`#386582`,o=`#cd5540`,s=`#4b575e`,c=`#e8cc9f`,l=[-1,1],u=(e,r)=>{t(e,.27,r,.1,.45,.1,`#966345`),n(`orb`,e,.63,r,.5,.61,.51,`#52904b`)};if(e===`plaza`||e===`commons`){let a=e===`commons`,o=a?3.95:2.95;t(0,.05,0,o,.05,2.95,a?`#84b84e`:c);for(let e of l){t(0,.087,0,o,.025,.245,i,0,e*.64);for(let n of l)u(e*(o/2-.36),n*1.07),t(.77*e,.15,n*.45,.36,.12,.11,`#975738`),a&&u(e*1.44,n*.41)}if(a){n(`orb`,-.35,.105,0,1.35,.06,1.5,`#50bccc`);for(let e of[-.58,-.32,-.06])t(e,.184,0,.246,.095,.42,`#af7748`);for(let e of l)for(let n of l)t(.94+e*.32,.445,.32*n,.065,.77,.065,i);n(`roof`,.94,1,0,1.36,.42,1.36,r)}else{for(let[e,t,r]of[[.16,1.35,i],[.24,1.2,`#52bbd0`],[.33,.73,i],[.4,.61,`#6ed5e9`],[.51,.29,i]])n(`drum`,0,e,0,t,.13,t,r);n(`orb`,0,.82,0,.44,.49,.44,`#f6bc54`);for(let e=0;e<12;e++)n(`orb`,.495*Math.cos(e*.524),.48,.495*Math.sin(e*.524),.062,.35,.062,`#b0eef3`)}}else if(e===`stadium`){t(0,.069,0,3.92,.07,3.92,r);for(let e=0;e<10;e++)t(0,.12,(e-4.5)*.278,1.79,.03,.278,e%2?`#6ab458`:`#75bf5a`);t(0,.15,0,1.8,.01,.03,i),n(`ring`,0,.15,0,.58,.58,.16,i,Math.PI/2);for(let e of l){t(.89*e,.15,0,.03,.02,2.8,i),t(0,.15,e*1.38,1.8,.02,.03,i),t(0,.28,e*1.36,.58,.255,.055,i);for(let n=0;n<5;n++)t(e*(1.02+.18*n),.2+n*.067,0,.2,.23+n*.15,3.51,n%2?i:r),t(0,.19+n*.044,e*(1.48+.094*n),1.9,.17+n*.1,.1,n%2?o:i);t(e*1.64,1.1,0,.61,.075,3.78,i,e*.16);for(let n of l)t(e*1.8,1.13,n*1.73,.065,1.98,.065,s),t(e*1.8,2.08,n*1.73,.38,.23,.12,`#ffdf95`)}}else if(e===`station`){for(let e of[-1.15,-.42]){for(let n=-12;n<=12;n++)t(n*.195,.085,e,.08,.06,.47,`#996641`);for(let n of l)t(0,.15,e+n*.145,4.92,.08,.05,s)}for(let e of[-1.52,0,1.52])t(e,.45,-1.15,1.45,.54,.53,o),t(e,.53,-1.15,1.47,.19,.55,a),t(e,.75,-1.15,1.46,.09,.53,i);t(0,.52,.64,4.48,.93,1.23,`#dc935f`);for(let e=-4;e<=4;e++)t(e*.477,.49,1.263,.34,.68,.04,a);for(let e of l)t(0,1.1,.64+.32*e,4.71,.13,.79,r,0,0);t(0,.95,.83,1.01,1.86,.97,c),n(`roof`,0,2.09,.83,1.73,.52,1.73,r),n(`drum`,0,1.5,1.35,.56,.09,.56,i,Math.PI/2),t(0,1.59,1.41,.035,.21,.03,s),t(.086,1.5,1.41,.19,.038,.03,s)}else if(e===`airport`){t(0,.07,-1.04,5.9,.065,1.23,s);for(let e=-6;e<=6;e++)t(e*.43,.11,-1.04,.23,.012,.041,i);for(let e of l)for(let n=-3;n<=3;n++)t(e*2.63,.11,-1.04+n*.136,.35,.012,.058,i);t(.55,.43,1,4.21,.8,1.26,a),t(.55,.88,1,4.42,.12,1.45,i);for(let e=-3;e<=4;e++)t(.28+e*.52,.47,1.65,.07,.81,.09,i);n(`drum`,-2.08,1.03,1,.44,2,.44,i),n(`drum`,-2.08,2.02,1,.86,.47,.86,a),n(`drum`,-2.08,2.31,1,.95,.12,.95,o),n(`orb`,0,.37,-1.04,2.45,.41,.44,i),t(-.23,.36,-1.04,.39,.105,1.89,i),t(-.88,.56,-1.04,.37,.49,.092,r,-.33),t(-.89,.4,-1.04,.26,.08,.84,r);for(let e of l)n(`drum`,0,.29,-1.04+e*.53,.17,.44,.17,o,0,Math.PI/2)}}function w2(e,t,n,r){let i=`#985936`,a=`#db9e5c`,o=`#334d51`,s=`#fff1d5`,c=`#b4aca0`,l=`#cb513c`,u=`#4ec4d2`,d=`#ffca50`,f=(e,t,r,i=.055,a=o)=>n(`drum`,e,r/2,t,i,r,i,a),p=(e,t,r,i)=>n(`drum`,0,e,0,t,r,t,i),m=(e,t,r,i,a)=>n(`orb`,e,t,r,i,i,i,a),h=[-1,1];switch(e){case`stop`:t(0,.035,0,.9,.07,.48,c);for(let e of[-.32,.32])f(e,-.13,.68,.045);t(0,.36,-.14,.62,.42,.03,`#9dcacb`),t(0,.7,0,.8,.065,.45,`#218679`),t(0,.21,.04,.61,.055,.16,a);for(let e of[-.24,.24])t(e,.13,.04,.045,.18,.08,o);f(.4,.17,.74,.026),t(.4,.69,.17,.13,.15,.045,u),t(.4,.69,.198,.085,.063,.02,s);return;case`forest`:case`cherry`:case`pine`:case`oak`:case`palm`:{let a=e===`pine`||e===`forest`&&r%2==0,o=.84+r%7*.047;if(f(0,0,o,.115,i),a)for(let e=0;e<3;e++)n(`cone`,0,o*(.58+.27*e),0,.86-.17*e,o*.72,.86-.17*e,[`#1e5a48`,`#317355`,`#529162`][e]);else if(e===`palm`){for(let e=0;e<8;e++){let n=e*Math.PI/4;t(Math.cos(n)*.21,o,-Math.sin(n)*.21,.52,.06,.14,e%2?`#4d964a`:`#72ad51`,-.28,n)}for(let e of h)m(e*.07,o-.11,.07,.14,i)}else{let t=e===`cherry`?[`#ed92a0`,`#ffb5b3`,`#ffd0bc`]:[`#4e8a46`,`#74a944`,`#96c457`];for(let e=0;e<5;e++)m(Math.cos(e*2.4)*.19,o*(.65+e*.095),Math.sin(e*2.4)*.18,.53,t[(r+e)%3])}break}case`flowers`:case`bush`:for(let t=0;t<7;t++){let n=Math.cos(t*2.4)*Math.sqrt(t)*.14,r=Math.sin(t*2.4)*Math.sqrt(t)*.14;m(n,.105,r,e===`flowers`?.21:.31,t%2?`#40864b`:`#719f3b`),e===`flowers`&&m(n,.225,r,.114,[d,`#fe8172`,s,`#bb81d5`][t%4])}break;case`bench`:case`sunbed`:for(let e of h)t(e*.26,.115,0,.046,.23,.32,o),t(e*.26,.29,-.12,.042,.32,.04,o);for(let n=0;n<4;n++){let r=e===`bench`?a:n%2?s:u;t(0,.215,-.09+n*.08,.71,.036,.073,r),n<2&&t(0,.33+n*.09,-.12,.71,.078,.036,r)}break;case`lamp`:p(.09,.15,.18,o),f(0,0,1.03),p(.92,.26,.055,o),p(1.06,.19,.24,`#ffe49a`),n(`roof`,0,1.25,0,.44,.15,.44,o),m(0,1.35,0,.075,d);break;case`bin`:p(.19,.31,.38,`#34685d`),p(.4,.345,.06,o),p(.436,.19,.02,`#172c30`),t(0,.22,.154,.13,.088,.02,s);break;case`sign`:case`flag`:if(f(0,0,1.12),m(0,1.14,0,.084,d),e===`flag`)t(.19,.91,0,.38,.27,.032,l),t(.37,.88,.026,.17,.26,.03,`#e76843`);else for(let e of h)t(e*.065,.81+e*.1,.05,.55,.16,.06,e>0?`#337566`:i),t(e*.15,.81+e*.1,.085,.23,.027,.008,s);break;case`square`:case`fountain`:case`statue`:case`monument`:case`clock`:t(0,.025,0,.99,.065,.99,`#e1ceac`);for(let e of h)for(let n of h)t(.29*e,.062,.29*n,.34,.015,.34,`#c69977`,0,.785);if(e===`square`){p(.075,.45,.03,`#ad765c`),p(.1,.32,.03,s);break}if(e===`fountain`){p(.14,.91,.16,c),p(.225,.81,.034,u),p(.33,.14,.36,s),p(.51,.49,.08,c),p(.56,.43,.028,u);for(let e=0;e<6;e++)t(0,.38,0,.024,.31,.52,`#a4edf1`,0,e*.52);p(.65,.065,.2,u),m(0,.78,0,.13,`#9be1e6`);break}if(t(0,.165,0,.54,.21,.54,c),t(0,.305,0,.43,.1,.43,s),e===`statue`&&(n(`cone`,0,.68,0,.35,.76,.35,`#478377`),m(0,1.03,0,.23,`#488274`),t(.15,.79,0,.32,.07,.08,`#427968`,.6)),e===`monument`&&(t(0,.77,0,.26,.85,.26,c),n(`roof`,0,1.33,0,.37,.28,.37,d),t(0,.57,.14,.18,.18,.02,d)),e===`clock`){t(0,.9,0,.39,1.14,.39,`#b86a48`);for(let e of h)n(`drum`,0,1.25,e*.21,.31,.04,.31,s,Math.PI/2),t(0,1.31,e*.235,.021,.12,.01,o),t(.04,1.25,e*.236,.09,.021,.01,o);n(`roof`,0,1.68,0,.8,.48,.8,`#367068`),m(0,1.95,0,.1,d)}break;case`gazebo`:p(.09,.9,.16,a);for(let e of h)for(let t of h)f(e*.28,t*.28,.82,.06,i);n(`roof`,0,1,0,1.31,.42,1.31,`#417b72`);break;case`play`:for(let e of h)f(.33*e,0,.73,.055,l),t(.135*e,.46,0,.018,.47,.018,o);t(0,.75,0,.82,.062,.065,d),t(0,.22,0,.34,.05,.19,u);break;case`umbrella`:f(0,0,.81,.04,i),n(`cone`,0,.85,0,.94,.29,.94,l),p(.704,.94,.049,s),m(0,1,0,.075,s);break;case`beacon`:for(let e=0;e<6;e++)p(.11+e*.21,.49-e*.04,.215,e%2?s:l);p(1.29,.47,.06,o),p(1.42,.25,.23,d),n(`cone`,0,1.65,0,.48,.24,.48,l);break;case`pier`:for(let e=0;e<10;e++)t(0,.12,-.33+e*.11,.62,.063,.104,e%2?a:`#c48752`);for(let e of h)for(let n=0;n<3;n++)t(.28*e,.02,-.3+n*.47,.066,.65,.066,i);break;case`fence`:for(let e of h)t(0,.245+e*.095,0,1,.065,.045,a);for(let e=-2;e<=2;e++)t(.2*e,.24,0,.094,.48,.061,s);break;case`wall`:for(let e=0;e<3;e++)for(let n=-1;n<=1;n++)t(.33*n,.075+.15*e,0,.319,.143,.22,(n+e)%2?c:`#9e9486`);break;case`path`:t(0,.024,0,1,.055,.55,`#ba9969`);for(let e=-1;e<=1;e++)t(e*.333,.059,0,.308,.035,.48,`#ead9b5`)}}var q=`#fff3da`,T2=`#f8bb4f`,E2=`#367789`,e4=`#284559`,t4=`#cf4938`,n4=`#277961`,r4=`#aa6540`,i4=`#70c9c1`,a4=`#ee8c98`,o4=[-1,1];function s4(e,t,n){let r=e===`university`,i=e===`hospital`,a=r?`#456b61`:i?`#138b92`:`#b6543c`,o=r?`#c47552`:i?`#f1efdf`:`#ebcba2`;t(0,.034,0,3.96,.068,(i?3:4)-.04,r?`#85af62`:`#cfbfaa`);function s(e,i,s,c,l){let u=.2+.38*l;t(e,u/2,i,s,u,c,o),t(e,u,i,s+.06,.11,c+.06,a),t(e,u+.06,i,s-.09,.025,c-.09,`#bcb7a7`);for(let n=0;n<l;n++){let a=.31+n*.38;for(let n of o4){let l=i+n*(c/2+.01),u=e+n*(s/2+.01);t(e,a,l,s-.08,.237,.023,E2),t(u,a,i,.023,.237,c-.1,E2),t(e,a-.13,l,s+.03,.042,.094,q),t(u,a-.13,i,.085,.042,c,q);for(let n=-s/2+.06;n<s/2;n+=r?.245:.29)t(e+n,a,l,.046,.29,.058,r?q:o);for(let e=-c/2+.06;e<c/2;e+=.285)t(u,a,i+e,.058,.29,.046,o)}}if(r)n(`roof`,e,u+.2,i,s*1.49,.37,c*1.49,a);else for(let r of o4)t(e+r*s*.24,u+.145,i-.14,.32,.14,.31,`#ece3cd`),n(`drum`,e+r*s*.24,u+.22,i-.14,.23,.02,.23,e4)}function c(e){for(let r of o4){t(1.23*r,.115,e,.88,.12,.28,q);for(let t=-1;t<=1;t++)n(`orb`,1.23*r+t*.28,.24,e,.29,.25,.26,t?`#498555`:`#799e48`);t(r*.62,.36,e,.035,.62,.035,e4),n(`orb`,r*.62,.7,e,.125,.15,.125,`#ffdf89`)}}if(r){t(0,.077,.37,.64,.025,3.22,`#e4cfa6`),t(0,.081,.3,3.56,.03,.46,`#e4cfa6`),s(0,-1.15,3.52,.94,3);for(let e of o4){s(1.4*e,.18,.74,1.92,2);for(let n=0;n<4;n++)t(e*(.14+n*.215),.68,-.38,.092,1.25,.11,q)}t(0,1.31,-.36,1.88,.135,.63,a),n(`roof`,0,1.55,-.37,2.65,.4,.96,a),t(0,1.87,-1.12,.64,1.04,.63,`#e7b17c`),t(0,2.38,-1.12,.77,.115,.76,q),n(`roof`,0,2.75,-1.12,1.08,.68,1.08,a),n(`orb`,0,3.11,-1.12,.115,.15,.115,T2),n(`drum`,0,2.08,-.79,.44,.04,.44,q,Math.PI/2),n(`ring`,0,2.08,-.76,.46,.46,.22,T2),t(0,2.15,-.747,.025,.16,.024,e4),t(.05,2.06,-.746,.13,.026,.025,e4,-.35);for(let e=0;e<4;e++)t(0,.089+e*.05,-.02-e*.087,1.78,.06,.115,q);n(`drum`,0,.11,1,.96,.12,.96,q),n(`drum`,0,.18,1,.82,.04,.82,i4),n(`drum`,0,.32,1,.13,.29,.13,q),n(`orb`,0,.57,1,.39,.39,.39,T2),c(1.65)}else if(i){s(-.5,-.64,2.54,1.28,5),s(1.2,-.22,1.18,1.89,3),s(-.59,.44,2.34,.86,2),t(-.26,1.46,.045,.76,1.41,.14,a);for(let[e,n]of[[.5,.15],[.15,.5]])t(-.26,1.68,.136,e,n,.046,q);n(`drum`,-.53,2.38,-.6,1.26,.1,1.26,`#446567`),n(`ring`,-.53,2.44,-.6,1.06,1.06,.25,T2,Math.PI/2);for(let e of o4)t(-.53+e*.165,2.45,-.6,.078,.03,.59,q);t(-.53,2.45,-.6,.31,.03,.08,q),t(-.4,.57,1.063,1.34,.105,.49,t4);for(let e of o4)t(-.4+e*.59,.312,1.23,.052,.51,.052,q);for(let e of[.92,1.44]){t(e,.231,1.08,.346,.24,.59,q),t(e,.284,1.347,.33,.114,.085,E2),t(e,.204,1.09,.355,.041,.58,t4),t(e,.377,1.19,.21,.05,.058,`#488cea`);for(let t of o4)for(let r of o4)n(`drum`,e+t*.168,.15,1.08+r*.18,.125,.048,.125,e4,0,Math.PI/2)}}else{s(0,-.35,3.64,2.6,3);for(let e of o4){s(1.35*e,.91,.95,1.04,2);for(let n=0;n<5;n++)t(e*(.95+.18*n),.74,1.46,.09,1.38,.075,[t4,T2,n4,a4,E2][n])}n(`orb`,0,1.37,-.32,2.4,1.06,1.91,`#73b9bf`);for(let e=-2;e<=2;e++)n(`ring`,0,1.37,-.32+e*.31,2.4*Math.sqrt(1-(e*.31/.955)**2),1.09*Math.sqrt(1-(e*.31/.955)**2),.37,q,0,0);n(`drum`,0,.75,.95,1.74,1.39,1.74,`#46899b`);for(let e=0;e<=12;e++){let n=e*Math.PI/12;t(.872*Math.cos(n),.76,.95+.872*Math.sin(n),.034,1.42,.035,q)}for(let e of[.53,1,1.47])n(`drum`,0,e,.95,1.843,.079,1.843,q);t(0,.31,1.821,.48,.44,.053,e4);for(let e of o4)t(.12*e,.31,1.86,.212,.4,.028,i4);t(0,1.72,1.12,.6,.46,.17,t4),n(`ring`,0,1.98,1.12,.33,.35,.36,T2);for(let e of o4)t(e*.176,1.72,1.218,.052,.34,.04,T2);c(1.76)}}function c4(e,t,n,r){let i=t+.26,a=(e,t,n,a,o=0)=>r(`orb`,e,i+t,.15+o,n,n,n,a),o=(e,t,n,a)=>r(`ring`,e,i+t,.15,n,n,n,a),s=(e,t,r,a,o,s=0)=>n(e,i+t,.15,r,a,.052,o,s),c=e=>{s(-.12,0,.022,.52,r4),s(.023,.16,.27,.15,e)};function l(){for(let e of o4)s(e*.117,0,.25,.147,q,.23*e),s(e*.117,-.074,.26,.026,t4,.23*e)}function u(){for(let e of o4)o(e*.151,-.11,.221,e4)}switch(e!==`pool`&&e!==`garden`&&e!==`park`&&(n(0,t+.083,.163,.49,.049,.29,`#ede3cb`),n(0,t+.138,.15,.057,.126,.06,e4)),e){case`ice`:r(`cone`,0,i+.045,.15,.222,.43,.222,`#d48f36`,Math.PI+.35);for(let e=0;e<3;e++)r(`drum`,0,i-.034+e*.074,.176-e*.025,.074+.035*e,.017,.074+.035*e,q,.35);a(0,.26,.238,a4,-.076),a(-.066,.388,.164,q,-.109),a(.018,.464,.061,t4,-.1);break;case`barber`:s(0,.104,.55,.074,T2,-.12);for(let e=-5;e<=5;e++)s(e*.047,-.003-e*.005,.024,e===-5?.33:.2,T2,-.12);for(let e of o4){r(`drum`,e*.342,.69,.37,.054,.41,.054,q);for(let t=0;t<4;t++)r(`drum`,e*.342,.555+t*.09,.37,.057,.043,.057,t%2?t4:E2)}break;case`cafe`:r(`drum`,0,i,.15,.305,.198,.305,q),r(`drum`,0,i+.102,.15,.254,.015,.254,`#6a3926`),r(`drum`,0,i-.113,.15,.433,.04,.433,q),o(.16,.006,.147,q);for(let e of o4)s(e*.052,.212,.016,.104,q,e*.23);break;case`police`:r(`roof`,0,i+.052,.15,.569,.43,.144,`#204480`,Math.PI),s(0,.229,.4,.12,`#204480`),r(`drum`,0,i+.099,.20199999999999999,.303,.041,.303,`#265ba1`,Math.PI/2),r(`ring`,0,i+.1,.23099999999999998,.302,.302,.16,T2);for(let e=0;e<3;e++)n(0,i+.1,.246,.212,.041,.041,T2,e*Math.PI/3);for(let e of o4)n(e*.151,.55,.389,.29,.041,.065,e===1?t4:`#60b5ff`),n(e*.323,.297,.363,.056,.463,.071,`#294b73`);break;case`hotel`:for(let e of o4)for(let t=0;t<4;t++){let r=.543+t*.319;n(-.088,r,e*.369,.467,.031,.074,q),n(-.088,r+.089,e*.402,.467,.088,.014,E2)}n(.33,t*.62,.395,.162,t*.79,.088,`#893648`);for(let e of o4)n(.33+e*.084,t*.62,.399,.012,t*.8,.1,T2);for(let e=-2;e<=2;e++)a(e*.09,0,.082,T2);break;case`market`:u(),s(0,.047,.407,.183,n4),s(-.22,.078,.045,.31,e4,.31);for(let e=-2;e<=2;e++)s(e*.073,.05,.014,.137,q);break;case`pharmacy`:case`clinic`:case`vet`:for(let[t,n]of[[.3,.087],[.087,.3]])s(0,0,t,n,e===`pharmacy`?`#20ae62`:t4);if(e===`vet`){a(.2,.024,.121,r4);for(let e=-1;e<=1;e++)a(.201+.068*e,.12-Math.abs(e)*.039,.055,r4)}e===`clinic`&&o(0,0,.403,q);break;case`dental`:for(let e of o4)a(e*.063,.086,.209,q),r(`cone`,e*.073,i-.061,.15,.123,.27,.121,q,Math.PI,e*.15);break;case`ambulance`:u(),s(0,.069,.48,.202,q),s(.167,.09,.103,.087,E2),s(-.059,.063,.122,.031,t4),s(-.059,.063,.031,.122,t4),s(.1,.202,.086,.055,t4);break;case`flower`:s(0,-.055,.024,.242,n4);for(let e=0;e<6;e++)a(.125*Math.cos(e*1.047),.108+.123*Math.sin(e*1.047),.139,a4);a(0,.106,.135,T2,.051);break;case`book`:l();break;case`library`:for(let e=-3;e<=3;e++)s(e*.063,0,.056,.217+e%3*.038,[n4,t4,T2,E2][e+3&3],e===3?-.18:0);break;case`fashion`:s(0,.02,.236,.29,a4);for(let e of o4)s(e*.134,.092,.127,.117,a4,-e*.54);a(0,.169,.09,q);break;case`tech`:s(0,.04,.42,.26,e4),n(0,i+.04,.18,.373,.202,.014,i4),s(0,-.132,.26,.036,e4);break;case`furniture`:s(0,.03,.459,.223,n4),n(0,i-.055,.24,.413,.092,.213,i4);for(let e of o4)n(e*.212,i,.214,.076,.2,.226,n4);break;case`toy`:a(0,.03,.318,`#c48243`);for(let e of o4)a(e*.13,.143,.127,r4),a(e*.065,.052,.039,e4,.142);a(0,-.012,.105,q,.131);break;case`bakery`:r(`orb`,0,i,.15,.51,.242,.2,`#d78133`);for(let e=-1;e<=1;e++)n(e*.104,i+.037,.235,.026,.126,.043,q,-.43);break;case`pizza`:r(`cone`,0,i,.15,.4,.321,.22,T2,Math.PI),s(0,.142,.429,.062,r4);for(let e=-1;e<=1;e++)a(.084*e,e===0?-.04:.065,.066,t4,.069);break;case`patisserie`:r(`drum`,0,i,.15,.32,.16,.32,a4),r(`drum`,0,i+.106,.15,.227,.101,.227,q),a(0,.197,.09,t4);break;case`burger`:for(let e=0;e<4;e++)r(`drum`,0,i-.093+e*.058,.15,.35,.053,.35,[T2,r4,n4,t4][e]);r(`orb`,0,i+.124,.15,.361,.16,.361,T2);break;case`restaurant`:o(0,0,.326,q);for(let e of o4)s(.216*e,0,.021,.329,T2);for(let e=-1;e<=1;e++)s(-.215+e*.029,.11,.013,.11,T2);a(.215,.102,.081,T2);break;case`bike`:u();for(let e of o4)s(e*.076,-.052,.19,.026,t4,e*-.72);s(.136,0,.024,.247,e4,.2),s(0,.015,.279,.026,t4);break;case`gym`:s(0,0,.48,.043,e4);for(let e of o4)s(.167*e,0,.073,.26,e4),s(.229*e,0,.043,.176,E2);break;case`cinema`:s(0,0,.466,.226,e4),s(0,.148,.452,.062,q,.19);for(let e=-2;e<=2;e++)s(e*.084,.068,.04,.051,q,-.31);for(let e=-4;e<=4;e++)r(`orb`,e*.091,.486,.37,.031,.046,.032,T2);break;case`bank`:case`fund`:if(r(`drum`,0,i,.15,.32,.08,.32,T2,Math.PI/2),o(0,0,.34,q),e===`fund`)for(let e=0;e<3;e++)r(`drum`,-.2,i-.108+e*.047,.15,.143,.039,.143,T2);else n(0,i,.201,.054,.239,.032,q);break;case`office`:for(let e=-1;e<=1;e++)s(e*.104,.01+e*.065,.087,.289+e*.132,i4);for(let e of o4)n(.35*e,t/2,.35,.027,t,.06,q);break;case`fire`:r(`cone`,0,i,.15,.322,.361,.26,t4,0,-.15),a(0,-.055,.165,T2,.074);for(let e=0;e<6;e++)n(-.315,.14+e*.105,.371,.104,.016,.033,q);break;case`guard`:c(`#314e91`),a(.013,.16,.085,T2,.033);break;case`rescue`:o(0,0,.354,t4);for(let e of o4)s(e*.171,0,.055,.08,q),s(0,e*.171,.08,.055,q);break;case`nursery`:for(let e=-1;e<=1;e++)s(e*.139,-.049,.122,.133,[t4,T2,i4][e+1]),r(`roof`,e*.139,i+.069,.15,.177,.105,.153,t4);break;case`school`:o(0,0,.302,q),s(.008,.06,.017,.145,e4),s(.053,.005,.12,.024,e4);break;case`middle`:l(),s(0,.147,.309,.037,T2,.65);break;case`high`:a(0,.042,.244,i4),o(0,.045,.31,T2),s(0,.025,.418,.017,q,.38);break;case`museum`:r(`roof`,0,i+.097,.15,.837,.263,.437,`#dbc29d`);for(let e=-2;e<=2;e++)s(e*.091,-.052,.047,.225,q);break;case`theatre`:for(let e of o4){a(.093*e,.01,.201,e===1?q:t4);for(let t of o4)a(.093*e+.037*t,.043,.025,e4,.093)}break;case`sports`:a(0,.02,.327,`#ea8439`),o(0,.02,.337,e4),n(0,i+.02,.311,.281,.014,.014,e4);break;case`pool`:for(let e of o4)n(e*.205,.18,-.38,.069,.14,.067,E2),n(e*.205,.262,-.33,.101,.028,.232,q);break;case`garden`:for(let e=-3;e<=3;e++)r(`orb`,e*.117,.19,.406,.105,.123,.091,e%2?a4:T2);break;case`park`:r(`drum`,0,.12,0,.334,.065,.334,q),r(`drum`,0,.156,0,.291,.021,.291,i4),r(`orb`,0,.245,0,.083,.182,.083,i4)}}function l4(e,t,n,r,i,a){let o=r/2+.046;function s(e,t,n,r){i(e,t,o,n,.031,.167,q),i(e,t+.104,o+.078,n,.023,.023,r);for(let a=-2;a<=2;a++)i(e+a*n*.218,t+.056,o+.078,.012,.109,.013,r)}function c(e,t,n,r){a(`drum`,e,t,n,.084,.069,.085,r4),a(`orb`,e,t+.068,n,.12,.112,.118,r)}switch(e){case`house`:i(-.211,.174,.392,.238,.06,.059,r4);for(let e=-1;e<=1;e++)a(`orb`,-.211+e*.075,.223,.398,.066,.066,.066,e?a4:T2);break;case`cabin`:for(let e=0;e<3;e++)a(`drum`,-.222,.114+e*.069,.319,.079,.254,.078,r4,0,Math.PI/2);break;case`bungalow`:for(let e of[-.24,.24])i(e,.217,.392,.039,.348,.033,q);i(0,.393,.37,.65,.031,.182,n4);break;case`stone`:for(let e=0;e<7;e++){let t=e*Math.PI/6;i(.109*Math.cos(t),.287+.109*Math.sin(t),.38,.052,.063,.062,`#a48f79`,t)}break;case`family`:s(0,.425,.63,r4),c(.25,.48,.39,n4);break;case`duplex`:for(let e of[-.176,.176])i(e,.204,.363,.113,.236,.037,e>0?n4:r4),i(e,.347,.398,.165,.028,.139,q);break;case`terrace`:for(let e of[-.31,0,.31])i(e,.22,.344,.115,.269,.026,r4),i(e,.363,.372,.18,.033,.096,n4),i(e,.566,.321,.18,.22,.022,E2);break;case`villa`:for(let e=-3;e<=3;e++)i(e*.084,.428,.37,.024,.041,.201,r4);for(let e of[-.25,.25])i(e,.229,.448,.029,.39,.033,r4);break;case`mansion`:for(let e=-2;e<=2;e++)a(`drum`,e*.123,.452,.39,.055,.775,.057,q);a(`roof`,0,.922,.381,1.013,.224,.293,q);break;case`chalet`:s(0,.403,n,r4);for(let e of[-.17,.17])i(e,.305,.383,.029,.47,.021,t4,e);break;case`loft`:for(let e=-2;e<=2;e++)i(e*.144,t/2,.367,.024,t,.047,r4);i(0,t+.086,0,.45,.153,.283,E2);break;case`flats`:for(let e=.413;e<t-.18;e+=.335)s(.21,e,.32,e4);break;case`studio`:for(let e=0;e<3;e++)s(e%2?.163:-.163,.41+e*.335,.323,n4);break;case`residence`:for(let e=-2;e<=2;e++)c(e*.136,t+.091,.24,n4);i(0,t+.296,.22,.716,.028,.169,r4);for(let e of o4)i(e*.328,t+.17,.22,.02,.262,.025,r4);break;case`tower`:i(0,t/2,.364,.166,t,.039,E2),a(`drum`,.18,t+.37,-.09,.024,.47,.028,e4),a(`orb`,.18,t+.61,-.09,.057,.065,.057,t4)}}var u4,d4={education:[`nursery`,`school`,`middle`,`high`,`university`,`library`],health:[`clinic`,`hospital`,`dental`,`ambulance`],safety:[`police`,`fire`,`guard`,`rescue`],culture:[`plaza`,`commons`,`stadium`,`station`,`airport`,`parking`,`park`,`garden`,`sports`,`pool`,`theatre`,`museum`,`fund`],production:Object.keys(P.plants),retail:[`market`,`pharmacy`,`mall`,`fashion`,`book`,`flower`,`tech`,`furniture`,`toy`],food:[`cafe`,`restaurant`,`bakery`,`ice`,`pizza`,`patisserie`,`burger`],other:[`barber`,`hotel`,`cinema`,`bank`,`gym`,`vet`,`bike`,`office`]},f4={house:[1,.66,.6,0],family:[2,.77,.62,1],flats:[4,.84,.72,2],cabin:[1,.61,.53,3],bungalow:[1,.82,.57,4],stone:[1,.73,.67,5],terrace:[2,.88,.62,6],duplex:[2,.72,.69,7],villa:[2,.79,.55,8],mansion:[3,.85,.65,9],loft:[3,.81,.69,10],studio:[4,.73,.64,11],residence:[5,.81,.72,12],tower:[7,.74,.66,13],chalet:[2,.69,.62,14]};function p4(e,t){let n=le(e),r=Object.keys(n?P.shops:P.services).indexOf(e),i=d4.food.includes(e),a=d4.health.includes(e),o=d4.education.includes(e),s=d4.safety.includes(e),c=[`fund`,`bank`,`museum`,`university`,`theatre`].includes(e),l={mall:3,hotel:5,office:7,hospital:4,police:2,high:3,school:2,library:2,bank:2,theatre:2,museum:2,fire:2,sports:2,middle:2,university:3,gym:2,cinema:2,tech:2,furniture:2}[e]??1,u=l*.32+.27,d=a?`#138778`:s?e===`police`?`#24578c`:`#b63624`:[`#247f66`,`#50a067`,`#3c5576`,`#bb5772`,`#984835`,`#b87da8`,`#247997`,`#cf792c`,`#607bbc`,`#47624c`,`#a7492b`,`#c58644`,`#df8da5`,`#b84031`,`#bf706f`,`#e09928`][r%16],f=c?`#e9d9b6`:o?`#d78755`:a?`#f7f6e7`:[`#eadfc8`,`#bcac99`,`#cfcaaf`][r%3],p=`#315063`;if(e===`pool`||e===`garden`){t(0,.065,0,.94,.13,.92,e===`pool`?`#f2e8d2`:`#689944`),t(0,.133,0,.77,.012,.68,e===`pool`?`#48bed6`:`#88bab0`);for(let e=-2;e<=2;e++)t(e*.145,.149,0,.015,.013,.67,`#f7f2d7`);if(e===`garden`)for(let e of[-1,1]){t(e*.19,.33,0,.47,.04,.73,`#84bbae`,-e*.56);for(let n of[-.34,0,.34])t(e*.19,.36,n,.47,.028,.026,`#f4efe2`,-e*.56);t(e*.38,.19,0,.025,.19,.73,`#eae3cd`)}return 0}t(0,.034,0,.95,.066,.96,`#c2bdb1`),t(0,u/2,0,.82,u,.67,f),t(0,u,0,.89,.065,.73,d),t(0,u+.039,0,.8,.035,.63,`#938f82`);for(let e of[-1,1]){let n=e*.342;t(0,.258,n,.758,.337,.022,p),t(0,.47,n,.83,.118,.033,d);for(let r=-3;r<=3;r++)t(r*.12,.26,n+e*.018,.016,.34,.026,`#e4d7bb`);for(let r=0;r<l;r++){for(let n=-2;n<=2;n++)t(e*.413,.29+r*.329,n*.121,.019,.178,.085,p);if(r>0){for(let e=-3;e<=3;e++)t(e*.111,.322+r*.32,n,.087,.189,.02,p);t(0,.2+r*.32,n,.843,.026,.06,`#f9ebd3`)}}if(c){for(let r=-2;r<=2;r++)t(r*.179,u/2,n+e*.055,.052,u,.06,`#f4e6c7`);t(0,u,n,.9,.081,.198,`#e4c8a5`)}}for(let e of[-1,1]){t(e*.23,u+.119,-.14,.204,.127,.174,`#bcbab3`);for(let n=-1;n<=1;n++)t(e*.23+n*.047,u+.188,-.14,.027,.01,.103,`#52646a`)}if(e===`hospital`){let e=`#cf3927`;t(0,u+.18,.22,.108,.32,.072,e),t(0,u+.18,.22,.32,.108,.072,e)}else if(n&&!c&&e!==`hotel`){for(let n=-4;n<=4;n++){let r=n%2&&e!==`office`?`#fff6d6`:d;t(n*.09,.396,.408,.09,.035,.144,r),t(n*.09,.369,.472,.09,.061,.019,r)}if(i)for(let e of[-1,1])t(e*.302,.135,.426,.114,.026,.115,`#724836`),t(e*.302,.1,.426,.023,.081,.025,`#513d33`);[`office`,`mall`].includes(e)&&t(.232,u/2,.36,.155,u,.06,`#44778d`)}else if(s){t(.26,u+.196,0,.024,.36,.024,`#544e46`),t(.26,u+.387,0,.087,.067,.07,`#4b79ff`),t(0,.22,.381,.42,.297,.033,d);for(let e=0;e<5;e++)t(0,.114+e*.05,.403,.395,.015,.01,`#f1dfbc`)}else o&&(t(.22,u+.233,0,.027,.421,.027,`#65493c`),t(.32,u+.38,0,.18,.122,.023,`#df5747`));if(!s){t(0,.224,.378,.201,.304,.026,`#244155`);for(let e of[-1,1])t(.046*e,.238,.396,.071,.239,.017,`#67979b`),t(.018*e,.211,.411,.011,.059,.016,`#ffdc9d`),t(.364*e,.293,.362,.032,.465,.04,f);t(0,.079,.412,.303,.027,.136,`#f8ebce`)}if([`museum`,`theatre`,`bank`,`fund`].includes(e)&&t(0,.116,.456,.73,.045,.082,`#eee1c4`),[`middle`,`high`,`school`,`nursery`].includes(e))for(let e of[-1,1])t(.24*e,u+.037,0,.49,.051,.795,`#914832`,-e*.19);if(e===`office`||e===`hotel`)for(let e=-2;e<=2;e++)t(e*.159,u*.53,-.36,.023,u*.86,.044,`#d3dacb`);return u}function m4(e,t,n,r){let i=`#fff1cd`,a=`#935637`,o=`#b24533`,s=`#499246`,c=`#f4bd46`,l=`#305b69`,u=(e,n,r,o,s,c,u)=>{t(e,o/2+.04,n,r,o,s,c);for(let i of[-1,1])t(e+i*r*.255,o+.119,n,r*.57,.06,s+.055,u,-i*.46);t(e,.18,n+s/2,.112,.28,.02,a);for(let a of[-1,1])t(e+a*r*.31,o*.62,n+s/2,.065,.14,.02,l),t(e+a*r*.31,o*.62-.075,n+s/2,.08,.025,.033,i)},d=(r,i)=>{if(t(r,.21,i,.035,.34,.05,a),e===`timber`)for(let e=0;e<3;e++)n(`cone`,r,.4+e*.17,i,.23-e*.04,.5,.33-e*.05,`#286349`);else{n(`orb`,r,.4,i,.21,.4,.28,s);for(let e of[-1,1])n(`orb`,r+.049*e,.39+.05*e,i+.106,.045,.07,.06,`#ff7230`)}},f=[`pasture`,`orchard`,`wheat`,`cotton`,`timber`].includes(e);if(t(0,.047,0,.976,.032,.96,f?`#93b756`:`#d8c8ac`),f){u(-.278,-.22,.32,.4,.35,o,`#664238`);for(let e of[-.44,.455]){for(let n=0;n<7;n++)t(-.435+n*.145,.14,e,.018,.19,.022,i);t(0,.175,e,.9,.04,.016,i)}if(e===`wheat`||e===`cotton`)for(let a=0;a<6;a++){let o=-.4+a*.156,l=a<3?.335:.76,u=a<3?.23:0;if(t(o,.09,u,.139,.06,l,`#a5673e`),t(o,.151,u,.105,.12,l-.03,e===`cotton`?s:`#ce8b25`),!r)for(let t=0;t<Math.floor(l*10);t++)n(`orb`,o,.224,u-l/2+.085+t*.098,.09,.116,.096,e===`cotton`?i:c)}else if(e===`pasture`)for(let[e,n]of[[.18,-.21],[.3,.23],[-.18,.22]]){t(e,.216,n,.2,.17,.115,i),t(e,.245,n,.065,.115,.121,`#332e27`),t(e-.094,.295,n,.086,.118,.12,`#332e27`),t(e-.135,.254,n,.05,.05,.11,`#e49685`);for(let r of[-1,1])for(let i of[-1,1])t(e+r*.062,.115,n+i*.035,.028,.119,.025,a)}else{for(let e of[.07,.31])for(let t of[-.29,.03,.316])d(e,t);for(let t of[-.34,-.21])for(let r=0;r<3;r++)n(`drum`,t,.12+r*.097,.205,.077,.33,.104,e===`timber`?a:c,Math.PI/2)}return}if(e===`mill`){t(0,.06,0,.94,.05,.94,`#94b765`),t(0,.09,.33,.18,.02,.32,`#e4ca93`),n(`drum`,0,.53,-.05,.46,1,.46,i);for(let e of[.14,.66,1.01])n(`drum`,0,e,-.05,.475,.046,.475,a);for(let e of[-1,1]){t(.23*e,.5,-.05,.02,.18,.08,l),t(.23*e,.39,-.05,.04,.03,.11,i),t(0,.49,.177*e-.05,.085,.16,.1,l);for(let t=0;t<2;t++)n(`drum`,.328*e,.178,t*.156+.124,.13,.184,.13,c)}n(`cone`,0,1.19,-.05,.6,.4,.6,o),t(0,.25,.178,.12,.36,.04,a);for(let e=0;e<4;e++){let n=.45+e*Math.PI/2;t(Math.cos(n)*.22,.88+Math.sin(n)*.44,.24,.49,.06,.034,a,n),t(Math.cos(n)*.31,.88+Math.sin(n)*.62,.23,.26,.155,.025,c,n)}n(`drum`,0,.88,.27,.09,.1,.1,o,Math.PI/2);return}let p=e===`juice`?`#e48f38`:e===`dairy`?`#6ea5b4`:e===`textile`?`#b77283`:`#8f5940`;u(-.15,-.108,.55,.56,.56,i,p);for(let r=0;r<3;r++){let s=-.32+r*.17;if(e===`textile`){n(`drum`,s,.215,.31,.12,.28,.16,[o,l,c][r]);for(let e of[.09,.35])n(`drum`,s,e,.31,.14,.035,.19,a)}else if(e===`sawmill`)for(let e=0;e<3;e++)t(s,.1+e*.082,.31,.154,.063,.18,e===1?a:`#ce9659`);else{t(s,.135,.32,.14,.15,.17,a);for(let t of[-1,1])n(`orb`,s+t*.027,.223,.32,.068,.11,.103,e===`juice`?`#ff9025`:i)}}for(let e of[-.24,.11])n(`drum`,.313,.395,e,.217,.67,.31,`#90a9a7`),n(`orb`,.313,.73,e,.213,.17,.31,i),n(`drum`,.313,.51,e,.221,.14,.315,p);if(e===`sawmill`&&n(`ring`,.31,.39,.32,.26,.72,.15,l),e===`juice`&&d(.34,.326),e===`dairy`)for(let e of[-1,1])t(-.15,.77,.182,.067,.23,.055,`#4183aa`,e*Math.PI/2*(e+1)/2)}function h4(e){if(typeof e!=`string`||/[\p{Cc}\p{Cf}<>]/u.test(e))return null;let t=e.normalize(`NFC`).trim().replace(/\s+/g,` `);return t.length<=40?t:null}function g4(e,t,n,r){let i=e[K({...t,[n]:t[n]+r})],a=e[K(t)];return i&&a&&!Tv(a,i)?void 0:i}function _4(e,t){if(t.kind!==`road`)return[`place`];let n=[`x`,`z`].filter(n=>t.names?.[n]||[-1,1].some(r=>g4(e,t,n,r)?.kind===`road`));return n.length?n:[`x`,`z`]}function v4(e,t,n){let r=[t];if(n===`place`&&t.kind!==`bridge`)return r;let i=n===`place`?t.axis??`x`:n;for(let a of[-1,1]){let o=g4(e,t,i,a);for(;o?.kind===t.kind&&o.owner===t.owner&&o.axis===t.axis&&o.names?.[n]===t.names?.[n];)a<0?r.unshift(o):r.push(o),o=g4(e,o,i,a)}return r}function y4(e,t=0){return e.family??(Math.imul(e.x,73856093)^Math.imul(e.z,19349663)^t)>>>0}var b4=e=>ce(e.kind)?Math.round(P.homes[e.kind].people*P.levels[e.level-1]):0,x4=e=>ae(e.kind)?4:(le(e.kind)||se(e.kind))&&e.kind!==`fund`?mv(e).length*_e.jobsPerTile:0,S4=e=>2*Math.floor(e/4)+Math.min(e%4,2),C4=new WeakMap,w4=new WeakMap;function T4(e,t,n=!1){let r=n?C4:w4,i=r.get(e);return i||(i=function(e,t){let n=new Map,r=new Map,i=0,a=0,o=0,s=[],c=[];for(let t of e)ce(t.kind)&&s.push(t),x4(t)&&(c.push(t),i+=x4(t),n.set(t,0));let l=(e,t)=>e.x-t.x||e.z-t.z;s.sort(l),c.sort(l);let u=0,d=0;for(let e of s){let t=S4(b4(e));a+=t,u=Math.max(u,t),r.set(e,[])}for(let e=0;e<u&&o<i;e++)for(let i of s){let a=c[d];if(!a)break;if(e>=S4(b4(i)))continue;r.get(i).push(a);let s=n.get(a)+1;n.set(a,s),o++,t?(s===x4(a)?c.splice(d,1):d++,d>=c.length&&(d=0)):s===x4(a)&&d++}return{slots:i,workers:a,employed:o,jobs:r,employers:n}}(t,n),r.set(e,i)),i}function E4(e,t,n,r){let i=y4(e,t),a=0;return Array.from({length:b4(e)},(e,t)=>{let o=t%4>=2,s=[`school`,`middle`,`high`,`university`][(i+t)%4],c=o?void 0:n[a++],l=c&&[`school`,`middle`,`high`,`university`,`hospital`,`clinic`,`dental`,`vet`,`pharmacy`].includes(c.kind)?`university`:s;return{family:Math.floor(t/4),surname:(i+Math.floor(t/4)*7)%16,name:(Math.floor(i/17)+t*5)%24,child:o,school:l,attends:o&&r.has(s),job:c,workplace:c&&K(c)}})}var e3=[`#117b61`,`#c56235`,`#496ab6`,`#994f88`,`#918029`,`#247786`],t3=e=>{let[t,n]=e.split(`,`).map(Number);return{x:t,z:n}};function n3(e,t){return!!t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&i6(e,t)}function r3(e,t,n){if(!t||!n||!n3(e,t)||!n3(e,n)||(1+Math.abs(t.x-n.x))*(1+Math.abs(t.z-n.z))>4096)return[];let r=[];for(let e=Math.min(t.x,n.x);e<=Math.max(t.x,n.x);e++)for(let i=Math.min(t.z,n.z);i<=Math.max(t.z,n.z);i++)r.push(K({x:e,z:i}));return r}var i3=e=>e.toLocaleLowerCase(`tr`);function a3(e,t){let n=new Set,r=new Set,i=new Set;for(let a of t){if(!a||!Number.isSafeInteger(a.id)||a.id<1||n.has(a.id)||!Number.isInteger(a.color)||!e3[a.color]||!a.name||typeof a.name!=`string`||a.name!==h4(a.name)||a.name.length>24||r.has(i3(a.name))||!Array.isArray(a.cells)||!a.cells.length)return!1;n.add(a.id),r.add(i3(a.name));for(let t of a.cells){if(typeof t!=`string`||i.has(t))return!1;let n=t3(t);if(K(n)!==t||!n3(e,n))return!1;i.add(t)}}return!0}function o3(e,t,n){let r=e.wards??[],i=r.find(e=>e.id===t.id),a=e.wardSerial??0,o=h4(t.name??``),s=r3(e,t.a,t.b),c;if(t.mode===`create`){if(t.id!==0||!o)return;c={id:a+1,name:o,cells:s,color:a%e3.length,owner:n}}else{if(!i||i.owner!==n)return;if(t.mode===`rename`){if(!o||o===i.name)return;c={...i,name:o}}else if(t.mode===`add`||t.mode===`trim`){let e=new Set(i.cells);for(let n of s)t.mode===`add`?e.add(n):e.delete(n);if(e.size===i.cells.length)return;c={...i,cells:[...e]}}else if(t.mode!==`delete`)return}let l=r.filter(e=>e!==i);if(c&&l.push(c),l.sort((e,t)=>e.id-t.id),a3(e,l))return{wards:l,wardSerial:i?a:a+1,patch:{id:i?.id??a+1,old:i}}}function s3(e){let t=e.cells.map(t3),n=0,r=0;for(let e of t)n+=e.x,r+=e.z;let i=e=>(e.x-n/t.length)**2+(e.z-r/t.length)**2;return t.reduce((e,t)=>i(e)<=i(t)?e:t)}var c3=[-39,-26,-13,2,15,28].flatMap(e=>[0,11].map(t=>({a:{x:t,z:e},b:{x:t+9,z:e+11}})));function l3(e){let t={...e.board},n=(e,n)=>t[K({x:e,z:n})]={x:e,z:n,kind:`road`,road:`boulevard`,level:1,turn:0,progress:0};for(let e=-116;e<=116;e++)n(10,e);for(let e=11;e<14;e++)for(let t of[-1,0])n(e,t);return{...e,board:t,boulevard:!0,sides:{west:1,east:20,north:42,south:42}}}function u3(e,t,n,r=!1){let i=e.wards?.find(e=>e.owner===t);if(!i)return!1;let a=new Set(i.cells);return n.every(e=>a.has(K(e))||r&&e.x===10&&(a.has(`9,`+e.z)||a.has(`11,`+e.z)))}function d3(e,t){if(!e.boulevard)return;let n=e.wards?.find(e=>e.owner===t);if(!n)return;let r=c3.find(e=>n.cells.includes(K(e.a)));if(!r)return;let i=r.a.x===0?`west`:`east`,a=(n.cells.length-120)/48;if(!Number.isSafeInteger(a)||a<0)return;let o=i===`west`?-4*a:a===0?20:26+4*a,s=i===`west`?o-4:27+4*a,c=[],l=Object.assign(e.cuts.slice(),{seed:e.seed});for(let e=s;e<s+4;e++)for(let t=r.a.z;t<=r.b.z;t++)c.push({x:e,z:t});let u=c.filter(e=>ne(e.x,e.z,l)?.water).length,d=a===0?250:200*(a+1),f=Math.round(d*u/48*.75);return{side:i,tier:a,edge:o,cells:c,water:u,discount:f,price:d-f,z:r.a.z+5,pass:i===`east`&&a===0}}function f3(e){return se(e)||le(e)?P.walkRange[e]:0}function p3(e,t,n,r){let i=new Map,a=[];function o(e,t){let n=(e.deck?`^`:``)+K(e);!i.has(n)&&(e.deck||r.has(n))&&(i.set(n,t),a.push(e))}for(let n of t)for(let t of mv(n))for(let n of Cv(t)){let t=e[K(n)];t?.kind===`road`&&o(t,0)}for(let t=0;t<a.length;t++){let r=a[t],s=i.get((r.deck?`^`:``)+K(r));if(s<n)for(let t of xy(e,r))o(t,s+1)}for(let e of i.keys())e.startsWith(`^`)&&i.delete(e);return i}var m3=new WeakMap,h3=new WeakMap,g3=new WeakMap,_3=new WeakMap;function v3(e){let t=_3.get(e);if(t)return t;let n=new Map,r=vv(e);for(let t of Object.values(e))if(t.kind===`decor`&&t.decor&&!t2(t.decor))for(let e=-ge.radius;e<=ge.radius;e++)for(let i=-ge.radius;i<=ge.radius;i++){if(e*e+i*i>ge.radius**2)continue;let a=r[t.x+e+`,`+(t.z+i)];a&&ce(a.kind)&&(n.has(a)||n.set(a,new Set),n.get(a).add(t.decor))}let i=new Map;for(let[e,t]of n)i.set(e,Math.min(ge.max,t.size*ge.points));return _3.set(e,i),i}function y3(e){return P.homeIncome.find(t=>e>=t.min)}function b3(e,t,n,r=!1,i=!0,a=!0,o=!1,s=!1,c=!1,l){let u=ey(e),d=o?void 0:function(e,t){let n=m3.get(e);if(n)return n;let r=new Map,i=new Map,a=vv(e);for(let n of Object.values(e))if(f3(n.kind)&&t.has(K(n))){if(n.contracts?.length)for(let r of Object.values(e))ce(r.kind)&&r.owner&&n.contracts.includes(r.owner)&&t.has(K(r))&&(i.has(K(r))||i.set(K(r),new Set),i.get(K(r)).add(n.kind));r.has(n.kind)||r.set(n.kind,[]),r.get(n.kind).push(n)}for(let[n,o]of r)for(let r of p3(e,o,f3(n),t).keys()){let t=e[r];if(t.kind!==`bridge`)for(let e of Cv(t)){let t=a[K(e)];if(!t||!ce(t.kind))continue;let r=K(t);i.has(r)||i.set(r,new Set),i.get(r).add(n)}}return m3.set(e,i),i}(e,u),f=Object.values(e).filter(e=>u.has(K(e))),p=T4(e,f,c),m=l?function(e,t){let n=h3.get(e);if(n)return n;let r=new Map,i=vv(e),a=new Map,o=Object.values(e).filter(e=>t.has(K(e)));for(let n of o){if(!se(n.kind)||!P.services[n.kind].fee)continue;r.set(n,{homes:[],credit:0});function s(e,r){if(!e||!ce(e.kind)||!t.has(K(e)))return;let i=n.kind+`:`+K(e),o=a.get(i);(!o||r<o.distance||r===o.distance&&K(n)<K(o.source))&&a.set(i,{source:n,distance:r,house:e})}for(let[r,a]of p3(e,[n],f3(n.kind),t))if(e[r].kind!==`bridge`)for(let t of Cv(e[r]))s(i[K(t)],a);if(n.contracts?.length)for(let e of o)e.owner&&n.contracts.includes(e.owner)&&s(e,1/0)}for(let{source:e,house:t}of a.values()){let n=r.get(e);n.homes.push(t),e.owner&&t.owner&&e.owner!==t.owner&&se(e.kind)&&(n.credit=Math.ceil(P.services[e.kind].fee*P.neighborSupport))}return h3.set(e,r),r}(e,u):new Map,h=e=>e.owner?l?.[e.owner]??t:t,g=c?function(e,t,n,r,i){let a=g3.get(e);a||(a=new Map,g3.set(e,a));let o=a.get(i);return o||(o=function(e,t,n,r,i){let a=vv(e),o=new Map,s=new Map,c=t.filter(e=>le(e.kind)||ae(e.kind)).sort((e,t)=>e.x-t.x||e.z-t.z);for(let t of c)if(o.set(t,{clients:0,output:0,demand:0,local:0,imported:0,income:0,bonus:0}),le(t.kind)){for(let[r,i]of p3(e,[t],f3(t.kind),n))if(e[r].kind===`road`)for(let o of Cv(e[r])){let e=a[K(o)];if(!e||!ce(e.kind)||!n.has(K(e)))continue;let r=t.kind+`:`+K(e);(s.get(r)?.distance??1/0)>i&&s.set(r,{distance:i,store:t,count:b4(e)})}}for(let{store:e,count:t}of s.values())o.get(e).clients+=t;let l=e=>r.get(e)??0,u=ve.map(([e,t,n])=>{let r=c.filter(t=>t.kind===e),i=c.filter(e=>e.kind===t),a=c.filter(e=>e.kind===n);for(let e of r)o.get(e).output=l(e)*ye.perWorker;let s=e=>e.reduce((e,t)=>e+o.get(t).output,0),u=s(r),d=i.reduce((e,t)=>e+l(t)*ye.perWorker,0);function f(e,t,n,r){let i=t,a=n;for(let t of e){let e=o.get(t);e.demand=ae(t.kind)?l(t)*ye.perWorker:e.clients,e.local=a?Math.min(e.demand,Math.round(i*e.demand/a)):0,i-=e.local,a-=e.demand,e.imported=e.demand-e.local,e.bonus=e.demand?r*e.local/e.demand:0,ae(t.kind)&&(e.output=e.demand)}}f(i,u,d,ye.localBonus);let p=s(i),m=a.reduce((e,t)=>e+o.get(t).clients,0);return f(a,p,m,ye.localBonus+(d?ye.rawBonus*Math.min(1,u/d):0)),{farm:e,mill:t,store:n,raw:u,needed:d,output:p,demand:m,imports:Math.max(0,d-u)+Math.max(0,m-p)}});for(let[e,t]of o){let n=l(e)/x4(e);t.income=(ae(e.kind)?P.plants[e.kind].tax*n:le(e.kind)?P.shops[e.kind].tax*(ye.baseStaff+(1-ye.baseStaff)*n)*Math.min(1,t.clients/(x4(e)*ye.clientsPerSlot)):0)*(1+t.bonus)*P.rates[i].factor}return{records:o,totals:u}}(e,t,n,r,i),a.set(i,o)),o}(e,f,u,p.employers,t):void 0,_=g&&l?{...g,records:new Map([...g.records].map(([e,n])=>[e,{...n,income:n.income*(P.rates[h(e)].factor/P.rates[t].factor)}]))}:g,v=0;for(let[e,t]of m)n&&e.owner!==n||(v+=t.credit);let y=f.flatMap(e=>se(e.kind)?[{...e,...P.services[e.kind]}]:[]),b=a?f.filter(e=>le(e.kind)):[],x=y.filter(e=>!n||e.owner===n).reduce((e,t)=>e+t.fee,0),S=0,C=0,w=0,T=new Map;for(let t of f){let o=h(t);if(n&&n!==t.owner||(_?C+=_.records.get(t)?.income??0:le(t.kind)&&(C+=P.shops[t.kind].tax*P.rates[o].factor)),!ce(t.kind))continue;let c=new Map,l=d?.get(K(t));if(d)for(let e of l??[])se(e)&&c.set(e,P.services[e].bonus);else for(let e of y)Math.hypot(pv(e).x-pv(t).x,pv(e).z-pv(t).z)<=e.radius&&c.set(e.kind,e.bonus);let u=Math.min(P.maxBonus,[...c.values()].reduce((e,t)=>e+t,0)),f=new Set(d?a?[...l??[]].filter(le):[]:b.filter(e=>Math.hypot(pv(e).x-pv(t).x,pv(e).z-pv(t).z)<=P.commerce.radius).map(e=>e.kind)),m=Math.min(P.commerce.max,f.size*P.commerce.points),g=new Set([...c.keys(),...f]),v=v3(e).get(t)??0,x=s?(p.jobs.get(t)?.length??0)/S4(b4(t)):0,E=Math.round(x*_e.mood),D=Math.min(100,(r?60+u:P.baseMood+Math.round(P.moodPerBonus*u))+P.rates[o].mood+m+v+E),O=P.homes[t.kind],k=P.levels[t.level-1],A=O.tax*(1+x*_e.income)*k*(1+u/100)*P.rates[o].factor*(i?y3(D).share:1),j=Math.round(O.people*k);n&&n!==t.owner||(C+=A),S+=j,w+=D,T.set(t,{work:E,beauty:v,covered:g,shopMood:m,bonus:u,happy:D,tax:A,residents:j})}return{active:u,commerce:_,labor:p,houses:T,people:S,fees:x,gross:Math.round(C),support:m,credit:v,net:Math.round(C)-x+v,happiness:T.size?Math.round(w/T.size):0}}function x3(e){let t=b3(e.board,e.rate,void 0,e.legacy,e.seed!==void 0,!!e.districts,!!e.legacyRadius,!!e.jobs,!!e.production,e.localRates),n={...e.board};for(let[e,r]of Object.entries(n)){let i=t.houses.get(r);if(!i&&r.progress&&(n[e]={...r,progress:0}),!i||r.level>=P.levels.length)continue;let a=i.bonus&&i.happy>=P.minMood?r.progress+1:0;n[e]=a>=P.growthDays?{...r,level:r.level+1,progress:0}:{...r,progress:a}}return{...e,board:n,day:e.day+1,cash:Math.max(0,e.cash+t.net),peak:Math.max(e.peak,b3(n,e.rate).people)}}var S3=e=>Se.population.filter(t=>t<=e).length-1;function C3(e,t,n){let r=b3(e.board,e.rate,void 0,e.legacy,e.seed!==void 0,!!e.districts,!!e.legacyRadius,!!e.jobs,!!e.production,e.localRates),i=Object.fromEntries(t.map(e=>[e,[0,0,0]])),a=new Set,o={facilities:[],day:e.day,people:r.people,mood:r.happiness,homes:0,shops:0,services:0,level:S3(e.peak)};for(let t of Object.values(e.board)){if(!r.active.has(K(t)))continue;(le(t.kind)||se(t.kind))&&a.add(t.kind);let e=i[n?`local`:t.owner??``];ce(t.kind)?(o.homes++,e&&(e[0]++,t.level>=2&&e[2]++)):le(t.kind)?(o.shops++,e&&e[1]++):se(t.kind)&&o.services++}return o.facilities=[...a],{sample:o,personal:i,shared:[o.services,o.shops,o.homes>=3?o.mood:0]}}function w3(e,t=!1){if(e.story)return e;let{sample:n}=C3(e,[],!1);return{...e,story:{modern:t,level:S3(e.peak),shared:0,personal:{},paid:{},news:[n],log:[n],sample:n,since:e.day}}}function T3(e,t,n){let r=0;return t.forEach(([t,i],a)=>{e[a]>=t&&!(n&1<<a)&&(n|=1<<a,r+=i)}),{amount:r,done:n}}function E3(e,t=[`local`],n=!0){let r=e.story;if(!r||r.sample.day>=e.day)return e;let{sample:i,personal:a,shared:o}=C3(e,t,n),s=T3(o,Se.shared,r.shared),c=Se.prizes.slice(r.level+1,i.level+1).reduce((e,t)=>e+t,0),l={...r,log:[...r.log,i].slice(-21),level:i.level,shared:s.done,personal:{...r.personal},paid:{},sample:i};for(let e of t){let t=T3(a[e],Se.personal,r.personal[e]??0);l.personal[e]=t.done,l.paid[e]=t.amount+s.amount+c}return(e.day-r.since)%Se.editionDays===0&&(l.news=[...r.news,i].slice(-6)),{...e,story:l,cash:e.cash+(n?l.paid.local:0)}}function e6(e,t=`local`){return{...e,personal:{local:e.personal[t]??0},paid:{local:e.paid[t]??0}}}var t6=[`west`,`east`,`north`,`south`],n6=e=>({west:e,east:e,north:e,south:e});function r6(e){return e.sides??n6(v6(e))}function i6(e,t){let n=r6(e);return t.x>=-n.west&&t.x<=n.east&&t.z>=-n.north&&t.z<=n.south}function a6(e,t){if(e.boulevard)return;if(e.seed!==void 0){let n=r6(e)[t],r=e.seed===0?14:P.startArea[t],i=Math.floor((n-r)/P.expansionStep),a=16+24*i;return{size:n+P.expansionStep,people:a,price:e.peak>=a?0:(i+1)*500}}let n=P.zones.find(n=>n.size>r6(e)[t]);return n&&{people:n.people,size:n.size,price:e.peak>=n.people?0:n.price}}var o6={sides:n6(14),board:xv(),cuts:[],day:1,peak:0,purchased:0,rate:`normal`,cash:P.cash};function s6(e=crypto.getRandomValues(new Uint32Array(1))[0]||1){return{...o6,multiLot:!0,routes:!0,districts:!0,seed:e,sides:{...P.startArea},board:xv(),cuts:[]}}var c6=new WeakMap;function l6(e){if(e.seed===void 0)return e.cuts;let t=c6.get(e.cuts);if(t?.seed===e.seed)return t;let n=Object.assign(e.cuts.slice(),{seed:e.seed});return c6.set(e.cuts,n),n}function u6(e,t,n=!1){let{x:r,z:i}=e,a=[{x:r,z:i}];for(;r!==t.x||i!==t.z;)r!==t.x&&(!n||i===t.z)?r+=Math.sign(t.x-r):i+=Math.sign(t.z-i),a.push({x:r,z:i});return a}function d6({x:e,z:t},n){let r=e,i=e;for(;ne(r-1,t,n)?.water;)r--;for(;ne(i+1,t,n)?.water;)i++;return u6({x:r,z:t},{x:i,z:t})}var f6=new WeakMap;function p6(e,t){let n=(e.story?.modern?Se.homes[t]:void 0)??oe[t].unlock;if(!e.districts||Object.hasOwn(P.homes,t))return n;let r=P.milestones[t]??n;return r+function(e,t){let n=f6.get(e);if(!n){n=new Map;for(let t of Object.values(e))n.set(t.kind,(n.get(t.kind)??0)+1);f6.set(e,n)}return n.get(t)??0}(e.board,t)*Math.max(r,Object.hasOwn(P.shops,t)?P.repeat.shop:P.repeat.service)}function m6(e){return t2(e)||e===`forest`||e===`path`||e===`fence`||e===`wall`||e===`flowers`||e===`bush`}function h6(e){return e===`pier`||e===`beacon`}function g6(e,t){let{x:n,z:r}=e.at;if(!e.sculpt)return{x:n,z:r};let i=e.sculpt===`smooth`?Cv(e.at).reduce((e,n)=>e+Math.max(0,ee(n.x,n.z,t)),0)/4:0;return{x:n,z:r,sculpt:e.sculpt,target:i}}function _6(e,t,n){let{type:r}=t,i=r===`remove`?yv(e.board,t.at):t.at,a=t.end??i,o=vv(e.board),s=l6(e),c=e=>ne(e.x,e.z,s),l={...e.board},u=[i],d=0,f=e=>({cells:u,cost:d,error:e,board:l});if(!c(i)||!c(a))return f(`bounds`);if(r===`decor`){let n=t.decor;if(!n||!Object.hasOwn(me,n)||!Number.isInteger(t.turn)||t.turn<0||t.turn>3)return f(`empty`);if(m6(n)){if(Math.abs(a.x-i.x)+Math.abs(a.z-i.z)>31)return f(`bounds`);let e=n===`wall`||n===`fence`||n===`path`,r=Math.abs(a.z-i.z)>Math.abs(a.x-i.x);if(u=u6(i,e?r?{x:i.x,z:a.z}:{x:a.x,z:i.z}:a,t.zFirst),t2(n)&&!(u=u.filter(e=>l[K(e)]?.decor!==n)).length)return f(`same`)}for(let a of u){if(!i6(e,a))return f(`area`);if(o[K(a)])return f(`occupied`);if(A(a.x,a.z))return f(`motorway`);if(c(a)?.water)return f(`flat`);let s=Cv(a).findIndex(e=>c(e)?.water);if(h6(n)&&s<0)return f(`shore`);let p=n===`stop`?t.bus:void 0;if(p!==void 0&&(!Number.isInteger(p)||p<1||p>4))return f(`empty`);let m=n2(n),h=t2(n)?0:m?hv.findIndex((e,t)=>r2(l,a,t,m)):p?hv.findIndex((e,t)=>_2(l,a,t)):n===`pier`?[1,3,0,2][s]:u.length>1?+(u[1].x===i.x):t.turn;if(h<0)return f(`access`);if(m&&Object.values(l).some(e=>e.decor===n&&r2(l,e,e.turn,m)===r2(l,a,h,m))||p&&Object.values(l).some(e=>e.bus===p&&_2(l,e,e.turn)===_2(l,a,h)))return f(`occupied`);l[K(a)]={...m?{stopOrder:Object.values(l).reduce((e,t)=>t.decor===n?Math.max(e,t.stopOrder??0):e,0)+1}:{},...p?{bus:p,stopOrder:Object.values(l).reduce((e,t)=>t.bus===p?Math.max(e,t.stopOrder??0):e,0)+1}:{},x:a.x,z:a.z,kind:r,decor:n,turn:h,level:1,progress:0,paid:me[n]},d+=me[n]}return f(d>e.cash?`funds`:``)}if(r===`grade`&&t.sculpt){if(!Object.hasOwn(he,t.sculpt))return f(`empty`);u=[];let n=Object.assign([...s,g6(t,s)],{seed:s.seed}),r=!1;for(let a=i.x-2;a<=i.x+2;a++)for(let l=i.z-2;l<=i.z+2;l++){let d={x:a,z:l};if(!i6(e,d))return f(`area`);if(o[K(d)]||A(a,l))return f(`occupied`);if(Math.hypot(a-i.x,l-i.z)<2.4){if(u.push(d),c(d)?.water&&t.sculpt!==`lake`)return f(`flat`);Math.abs(ee(a,l,n)-ee(a,l,s))>.001&&(r=!0)}}return r?(d=he[t.sculpt],f(d>e.cash?`funds`:``)):f(`same`)}if(r===`grade`)return o[K(i)]?.plot?f(`occupied`):i6(e,i)?ne(i.x,i.z,s).y<.01?f(`already`):(d=P.grade,f(e.cash<d?`funds`:``)):f(`area`);if(r===`road`&&t.road!==void 0&&!Object.hasOwn(I,t.road))return f(`bounds`);if(!t.from&&F(r)&&e.peak<p6(e,r))return f(`locked`);if(!i6(e,i)||!i6(e,a))return f(`area`);if(e.multiLot&&F(r)&&dv[r].some(e=>e>1)){let t=hv.flatMap(([e,t],n)=>{let a=l[K({x:i.x+e,z:i.z+t})];return a?.kind===`road`&&(r!==`parking`||!ue(a.road))?[n]:[]}),n;d=pe(r,e.legacy);for(let a of t.length?t:[0])for(let s of gv(i,r,a)){u=mv({...i,plot:s});let p=t.length?u.some(t=>!i6(e,t))?`area`:u.some(e=>o[K(e)])?`occupied`:u.some(e=>A(e.x,e.z))?`motorway`:u.some(e=>c(e)?.water)?`flat`:u.some(e=>Cv(e).some(t=>{let n=l[K(t)];return n?.kind===`bridge`&&(n.axis===`z`?n.x===e.x:n.z===e.z)}))?`shore`:``:`access`;if(p)n??=f(p);else return l[K(i)]={...i,plot:s,kind:r,level:1,progress:0,turn:a,paid:d},f(d>e.cash?`funds`:``)}return n}let p=r===`road`?t.alignment:void 0;if(p&&(t.lift||t.widen||t.road&&t.road!==`street`||![`free`,`arc`,`circle`].includes(p)))return f(`bounds`);let m=r===`remove`?l[K(i)]?.circle:void 0;if(p===`circle`||m){let t=m??{x:i.x,z:i.z};if(u=[t,...iy(t).map(({x:e,z:t})=>({x:e,z:t}))],m){for(let e of u){let t=l[K(e)];if(!t?.circle||t.owner&&t.owner!==n)return f(`roadOwner`);delete l[K(e)]}d=-P.rotary*P.refund}else{if(u.some(t=>!i6(e,t)||!c(t)||c(t)?.water||Sv(t)||A(t.x,t.z)||o[K(t)]?.plot))return f(`circleSpace`);let r=function(e,t,n){let r=iy(t),i=P.rotary;for(let a of[t,...r]){let r=e[K(a)];if(r){if(r.owner&&r.owner!==n)return`roadOwner`;if(r.kind!==`road`||r.span||r.trace||r.road!==`street`||r.names||a!==t&&a.x!==t.x&&a.z!==t.z)return`circleSpace`;i-=I.street.cost}}return e[K(t)]={owner:e[K(t)]?.owner,x:t.x,z:t.z,kind:`decor`,decor:`fountain`,paid:P.rotary-8*I.street.cost,level:1,progress:0,turn:0,circle:t},r.forEach((n,i)=>{let a=[K(r[(i+1)%8]),K(r[(i+7)%8])],o={x:2*n.x-t.x,z:2*n.z-t.z};i%2==0&&e[K(o)]?.kind===`road`&&!e[K(o)].circle&&(a.push(K(o)),function(e,t,n){let r=e[K(t)];r?.ports&&!r.ports.includes(K(n))&&(e[K(t)]={...r,ports:[...r.ports,K(n)]})}(e,o,n)),e[K(n)]={...n,owner:e[K(n)]?.owner,kind:`road`,road:`street`,turn:0,ports:a,level:1,progress:0,circle:t,dir:i%2||i%4==0?0:1}}),i}(l,t,n);if(typeof r!=`number`)return f(r);d=r}return function(e){return!Object.values(e).some(t=>F(t.kind)&&!mv(t).some(t=>Cv(t).some(t=>e[K(t)]?.kind===`road`)))}(l)?f(d>e.cash?`funds`:``):f(`access`)}if(r===`road`&&t.lift){if(t.widen||![`bore`,`unbore`,`raise`,`lower`,`dismantle`].includes(t.lift))return f(`bounds`);let r=e.board[K(i)],o=hy(e.board).get(K(i))?.deck,s=t.lift===`raise`||t.lift===`bore`,p=t.lift===`bore`||t.lift===`unbore`;if(!s&&(!r?.span&&!o||p!==!!(o?.tunnel||r?.tunnel)))return f(p?`tunnelPick`:`liftPick`);let m=s?ly(i,a):o?ly(o.start,o.end):ly(i,r.span);if(!m.length)return f(`liftLength`);if(u=m,m.some(t=>!i6(e,t)))return f(`area`);if(m.some(e=>A(e.x,e.z)))return f(`motorway`);if(m.some(e=>c(e)?.water))return f(p?`tunnelWater`:`flat`);let h=function(e,t,n,r){let i=n===`bore`||n===`unbore`,a=n===`bore`?`raise`:n===`unbore`?`dismantle`:n,o=t[0],s=t.at(-1),c={...e},l=vv(c),u=hy(c),d=0,f=e=>e===0||e===t.length-1,p=o.x===s.x;for(let[n,m]of t.entries()){let h=K(m),g=e[h];if(i&&!f(n)){if(a===`dismantle`)continue;if(u.has(h)||g?.span||Sv(m))return`liftBusy`;if(l[h]&&(n<3||n>=t.length-3))return`tunnelMouth`;d+=P.tunnel+I.street.cost;continue}if(l[h]&&!g||g&&g.kind!==`road`)return`occupied`;if(Sv(m))return`entry`;if(a===`raise`&&(g?.span||u.has(h)))return`liftBusy`;if(!f(n)&&a===`dismantle`)continue;if(a===`raise`&&!f(n)){if(d+=P.viaduct,!g){d+=I.street.cost;continue}let i=Cv(m).map(e=>c[K(e)]).filter(e=>e&&(e.kind===`road`||e.kind===`bridge`)&&Tv(g,e)),a=i.some(e=>p?e.z!==m.z:e.x!==m.x);if(i.some(e=>p?e.x!==m.x:e.z!==m.z)||!a&&(g.dir??0)%2!==Number(p)){if(n<3||n>=t.length-3)return`liftRamp`;d+=I.street.cost;continue}if(g.owner&&g.owner!==r)return`roadOwner`;if(g.road!==`street`||g.names&&Object.keys(g.names).length)return`liftStreet`;delete e[h];continue}if(g?.owner&&g.owner!==r)return`roadOwner`;if(g&&g.road!==`street`)return`liftStreet`;let _=g?{...g}:{...m,kind:`road`,level:1,turn:0,progress:0,road:`street`,dir:+!!p,ports:[]};if(a===`raise`){if(!g){d+=I.street.cost;let r=t[n?n-1:1],i=K({x:2*m.x-r.x,z:2*m.z-r.z}),a=e[i];a?.kind===`road`&&(a.dir??0)%2===Number(p)&&(_.ports=[i],a.ports&&!a.ports.includes(h)&&(e[i]={...a,ports:[...a.ports,h]}))}let r=n?o:s;i&&(_.tunnel=!0),_.span={x:r.x,z:r.z},_.ports&&=_.ports.filter(e=>e!==K(t[n?n-1:1]))}else delete _.tunnel,delete _.span,f(n)||(d-=P.viaduct*P.refund),_.ports&&a===`lower`&&(_.ports=[...new Set([..._.ports,...[t[n-1],t[n+1]].filter(Boolean).map(K)])]);e[h]=_}return a===`dismantle`&&(d=-(t.length-2)*((i?P.tunnel:P.viaduct)+I.street.cost)*P.refund),a===`raise`&&Object.values(e).some(t=>F(t.kind)&&!mv(t).some(t=>Cv(t).some(t=>e[K(t)]?.kind===`road`)))?`access`:d}(l,m,t.lift,n);return typeof h==`string`?f(h):(d=h,f(d>e.cash?`funds`:``))}if(r===`road`){if(p){if(!(u=function(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.max(Math.abs(r),Math.abs(i));if(!a||a>128)return[];let o=[{x:e.x,z:e.z,trace:{x:e.x,z:e.z}}],s=t=>{let a=n?.88*t*(1-t):0,o=e.x+r*t-i*a,s=e.z+i*t+r*a;return{x:Math.round(o),z:Math.round(s),trace:{x:o,z:s}}};if(!n){for(let e=1;e<=a;e++)o.push(s(e/a));return o}let c=o[0];for(let e=1;e<=a*16;e++){let t=s(e/(a*16)),n=o.at(-1);(Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1||ny(t.trace,n.trace)>1.22)&&(ry(n,c)||o.push(c)),c=t}return ry(o.at(-1),t)&&o.pop(),o.push(s(1)),o}(i,a,p===`arc`)).length||new Set(u.map(K)).size!==u.length)return f(`traceLength`);if(u.some(e=>!c(e)||c(e)?.water))return f(`traceWater`);if(u.some(e=>{let t=l[K(e)];return t&&(t.kind!==`road`||t.span||Sv(e)||t.road!==`street`)}))return f(`traceSpace`)}else u=u6(i,a,t.zFirst)}if(r===`road`&&t.widen){if(!t.road)return f(`roadOnly`);let r=I[t.road],i;for(let a of u){let o=K(a),s=e.board[o];if(Sv(a))return f(`entry`);if(s?.kind!==`road`)return f(`roadOnly`);if(s.owner&&s.owner!==n)return f(`roadOwner`);if(i&&!Tv(i,s))return f(`roadGap`);i=s;let c=I[s.road??`street`];if(ue(s.road)||ue(t.road))return f(`pathUpgrade`);if(r.one!==c.one)return f(`roadDirection`);let u=fe(s.road??`street`,t.road);if(u===null)return f(`roadNarrow`);u&&(d+=u,l[o]={...s,road:t.road})}return f(d?d>e.cash?`funds`:``:`roadSame`)}if(r!==`remove`&&u.some(e=>o[K(e)]?.plot))return f(`occupied`);if(r===`bridge`||r===`remove`&&l[K(i)]?.kind===`bridge`){if(!c(i)?.water)return f(`river`);if(l[K(i)]?.axis===`z`){let e=i.z,t=e;for(;l[i.x+`,`+(e-1)]?.axis===`z`;)e--;for(;l[i.x+`,`+(t+1)]?.axis===`z`;)t++;u=u6({x:i.x,z:e},{x:i.x,z:t})}else u=d6(i,s);if(r===`bridge`&&[u[0].x-1,u.at(-1).x+1].some(e=>!ne(e,i.z,s)||F(l[K({x:e,z:i.z})]?.kind)))return f(`shore`)}let h=new Map;if(r===`road`&&!e.legacy)for(let e=0;e<u.length;e++){let t=u[e];if(!c(t)?.water)continue;let n=u[e-1],r=u[e+1];if(!n||!r||n.x!==r.x&&n.z!==r.z)return f(`flat`);h.set(K(t),n.x===r.x?`z`:`x`)}for(let n of u){let o=K(n),s=l[o];if(r===`remove`){if(Sv(n))return f(`entry`);if(s?.span)return f(`liftBusy`);if(!s)return f(`empty`);d-=(s.kind===`road`?I[s.road??`street`].cost:s.paid??(s.kind===`decor`?0:P[s.kind]))*P.refund,delete l[o];continue}if(!i6(e,n))return f(`area`);if(A(n.x,n.z)&&(r!==`road`||Math.abs(n.z)<16))return f(`motorway`);let m=h.get(o);if(m){if(s?.kind===`bridge`&&(s.axis??`x`)===m)continue;if(s)return f(`occupied`);l[o]={...n,kind:`bridge`,axis:m,turn:0,level:1,progress:0,road:t.road??`street`,dir:m===`x`?a.x>i.x?0:2:a.z>i.z?1:3},d+=P.bridge}else{if(r!==`bridge`&&c(n)?.water)return f(`flat`);if(r!==`road`||s?.kind!==`road`){if(s)return f(`occupied`);if(F(r)&&Cv(n).some(e=>{let t=l[K(e)];return t?.kind===`bridge`&&(t.axis===`z`?n.x===t.x:n.z===t.z)}))return f(`shore`);if(l[o]={...n,turn:F(r)&&e.districts?wv(l,n):t.turn,kind:r,level:1,progress:0},r===`road`){let r=t.road??`street`,i=u.indexOf(n),a=u[i+1]?n:u[i-1]??n,s=u[i+1]??n,c=u.length===1?t.turn%4:s.x>a.x?0:s.x<a.x?2:s.z>a.z?1:3;(e.routes||p)&&(l[o].ports=[]),l[o].round=e.routes||t.round!==!1,l[o].dir=c,l[o].road=r,d+=I[r].cost}else l[o].paid=pe(r,e.legacy),d+=l[o].paid}}}let g=!1;if((e.routes||p)&&r===`road`){function t(e,t){let n=l[K(e)],r=l[K(t)];if(!(!n||!r||Sv(n)&&Sv(r)))for(let[e,t]of[[n,r],[r,n]])e.ports&&!e.ports.includes(K(t))&&(l[K(e)]={...e,ports:[...e.ports,K(t)],round:!0},g=!0)}for(let e=1;e<u.length;e++)t(u[e-1],u[e]);if(!p)for(let n of new Set([0,u.length-1])){let r=u[n];if(e.board[K(r)]||l[K(r)].kind!==`road`)continue;let i=u[n===0?1:n-1];for(let n of Cv(r)){let a=e.board[K(n)];if(a?.kind!==`road`)continue;let o=n.z===r.z?0:1;(a.dir??0)%2===o&&(!i||n.x===2*r.x-i.x&&n.z===2*r.z-i.z)&&t(r,n)}}}if(p&&u.some((e,t)=>t>0&&e.x!==u[t-1].x&&e.z!==u[t-1].z&&!l[K(e)].ports&&!l[K(u[t-1])].ports))return f(`traceSpace`);if(!d&&!g)return f(`same`);if(r===`road`&&u.length>1){let n=u[0],r=u[1],i=e.board[K(n)];i?.kind===`road`&&!Sv(n)&&(!e.board[K(r)]||e.routes&&g)&&(i.ports?.filter(t=>e.board[t]?.kind===`road`).length??Cv(n).filter(t=>e.board[K(t)]?.kind===`road`).length)<=1&&(l[K(n)]={...l[K(n)],round:e.routes||t.round!==!1,dir:r.x>n.x?0:r.x<n.x?2:r.z>n.z?1:3})}return r===`road`&&function(e,t){for(let n of[`x`,`z`]){let r=new Set;for(let i of t){if(r.has(i))continue;let t=v4(e,i,n);t.forEach(e=>r.add(e));let a=[g4(e,t[0],n,-1),g4(e,t.at(-1),n,1)],o=new Set(a.map(e=>e?.names?.[n]).filter(Boolean));if(o.size===1)for(let r of t){let t=K(r);e[t]={...e[t],names:{...e[t].names,[n]:[...o][0]}}}}}}(l,u.filter(t=>!e.board[K(t)]&&l[K(t)].kind===`road`).map(e=>l[K(e)])),Object.values(l).some(e=>F(e.kind)&&!mv(e).some(e=>Cv(e).some(e=>l[K(e)]?.kind===`road`)))?f(`access`):f(d>e.cash?`funds`:``)}var v6=e=>Math.max(e.purchased,(e=>P.zones.filter(t=>e>=t.people).at(-1).size)(e.peak)),y6=e=>P.zones.find(t=>t.size>v6(e));function b6(e,t,n){let r=function(e,t,n){let r=t=>({cells:t,cost:0,error:`empty`,board:e.board});if(t.batch){if(t.type!==`remove`||!t.batch.length||t.batch.length>24||t.from)return r([]);let i=t.batch.map(t=>yv(e.board,t)),a=t=>Number(e.board[K(t)]?.kind===`road`);i.sort((e,t)=>a(e)-a(t));let o=e.board,s=0,c=[];for(let t of i){let a=_6({...e,board:o},{type:`remove`,at:t,turn:0},n);if(a.error)return{...a,cells:i};if(a.cells.some(e=>o[K(e)].owner&&o[K(e)].owner!==n))return r(i);c.push(...a.cells),s+=a.cost,o=a.board}return{cells:c,cost:s,board:o,error:``}}if(!t.from)return _6(e,t,n);let i=K(yv(e.board,t.from)),a=e.board[i];if(!a||!F(t.type)||a.kind!==t.type||a.owner&&a.owner!==n)return r([t.at]);if(i===K(t.at))return{...r([t.at]),error:`same`};let o={...e.board};delete o[i];let s=_6({...e,board:o,cash:1/0},t);if(!s.error){let n=s.board[K(t.at)];s.board[K(t.at)]={...n,...ce(a.kind)?{family:y4(a,e.seed),arrived:a.arrived}:{},paid:a.paid,owner:a.owner,names:a.names,level:a.level,progress:a.progress}}return{...s,cost:0}}(e,t,n);if(e.boulevard&&n&&!u3(e,n,r.cells,t.type===`road`&&!t.widen&&!t.lift))return{...r,error:`privateLot`};if(!r.error){if(!ay(r.board))return{...r,error:`traceSpace`};let n=hy(e.board);if((n.size||t.lift)&&(!_y(r.board)||t.type===`grade`&&r.cells.some(e=>n.has(K(e)))))return{...r,error:`liftBusy`}}return r}function x6(e,t,n){let r=function(e,t,n){if(t.type===`ward`){let r=o3(e,t,n);if(!r)return e;let{patch:i,...a}=r;return{...e,...a,last:{owner:n,ward:i,cost:0,before:e.board}}}if(t.type===`rename`)return function(e,t,n){let r=e.board[K(t.at)],i=h4(t.name);if(!r||r.owner!==void 0&&r.owner!==n||i===null||!_4(e.board,r).includes(t.axis)||i===(r.names?.[t.axis]??``))return e;let a={...e.board};for(let e of v4(a,r,t.axis)){let n={...e.names};i?n[t.axis]=i:delete n[t.axis],a[K(e)]={...e,names:n}}return{...e,board:a,last:{owner:n,before:e.board,cost:0}}}(e,{...t,at:yv(e.board,t.at)},n);if(t.type===`expand`){if(!e.legacy){if(!t.side||!t6.includes(t.side))return e;let r=a6(e,t.side);return!r||t.size!==r.size||e.cash<r.price?e:{...e,sides:{...r6(e),[t.side]:r.size},cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,sides:r6(e)}}}let r=y6(e);return!r||r.size!==t.size||e.cash<r.price?e:{...e,purchased:r.size,cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,purchased:e.purchased}}}if(t.type===`day`)return E3(x3(e));if(t.type===`rate`)return t.rate===e.rate?e:{...e,rate:t.rate,last:{owner:n,cost:0,before:e.board,rate:e.rate}};if(t.type===`undo`){let t=e.last;if(!t||t.owner!==n||e.cash+t.cost<0)return e;if(t.ward){let n=(e.wards??[]).filter(e=>e.id!==t.ward.id);return t.ward.old&&n.push(t.ward.old),a3(e,n)?{...e,wards:n.sort((e,t)=>e.id-t.id),last:void 0}:e}let r=t.ids?{...e.board}:{...t.before};for(let e of t.ids??[])delete r[e];Object.assign(r,t.before);for(let n in t.before)e.board[n]&&(r[n]={...r[n],level:e.board[n].level,progress:e.board[n].progress});if(t.moved){let[n,i]=t.moved,a=e.board[i];if(!a||!r[n])return e;r[n]={...r[n],level:a.level,progress:a.progress}}if(t.ids){let n={...e,sides:t.sides??e.sides,purchased:t.purchased??e.purchased},i=new Set,a=t.cuts?l6({...e,cuts:t.cuts}):l6(e),o=t.cuts&&e.cuts.at(-1);for(let s of Object.values(r)){let c=mv(s);for(let r of c){let c=e.localRates&&r.x===10&&s.kind===`road`&&!s.owner&&Math.abs(r.z)<=116;if(i.has(K(r))||!c&&!Sv(r)&&!i6(n,r)||o?.sculpt&&Math.abs(r.x-o.x)<=2&&Math.abs(r.z-o.z)<=2||t.before[K(s)]&&s.kind!==`bridge`&&ne(r.x,r.z,a)?.water)return e;i.add(K(r))}if(F(s.kind)&&!c.some(e=>Cv(e).some(e=>r[K(e)]?.kind===`road`)))return e}if(!_y(r)||!ay(r)||t.sides&&!a3(n,e.wards??[])||t.sides&&e.cuts.some(e=>!i6(n,e)))return e}return{...e,board:r,last:void 0,cuts:t.cuts??e.cuts,sides:t.sides??e.sides,purchased:t.purchased??e.purchased,rate:t.rate??e.rate,cash:e.cash+t.cost}}let{board:r,cost:i,error:a}=b6(e,t,n);if(!a&&ce(t.type)&&!t.from){let n=r[K(t.at)];n.family=y4(n,(e.seed??0)^Math.imul(e.day,65537)),n.arrived=e.day}return t.type===`grade`&&!a?{...e,cash:e.cash-i,cuts:[...e.cuts,g6(t,l6(e))],last:{owner:n,cost:i,before:e.board,cuts:e.cuts}}:a?e:{...e,board:r,peak:Math.max(e.peak,b3(r,e.rate).people),cash:e.cash-i,last:{before:e.board,cost:i,owner:n}}}(e,t,n);if(r===e||e.singleUndo||t.type===`day`)return r;let i=e.history??[];if(t.type===`undo`){let e=i.map(e=>e.owner).lastIndexOf(n),t=i.filter((t,n)=>n!==e);return{...r,history:t,last:t.slice().reverse().find(e=>e.owner===n)}}if(!r.last)return r;let a={},o=new Set;for(let t in e.board)e.board[t]!==r.board[t]&&(a[t]=e.board[t],o.add(t));for(let t in r.board)e.board[t]||o.add(t);let s={...r.last,before:a,ids:[...o]};`from`in t&&t.from&&(s.moved=[K(yv(e.board,t.from)),K(t.at)]);let c=[],l=new Set,u=0;for(let e=i.length-1;e>=0;e--){let t=i[e];if(t.owner===n){if(++u>=20)continue}else(t.ids?.some(e=>o.has(e))||t.sides&&s.sides||t.cuts&&s.cuts||t.purchased&&s.purchased)&&l.add(t.owner);l.has(t.owner)||c.push(t)}return{...r,last:s,history:[...c.reverse(),s]}}var S6=new lf({color:`#365461`,emissive:`#ffbe62`,emissiveIntensity:0}),C6=new pd(.5,0),w6={orb:new pd(.5,1),ring:new Td(.45,.05,6,20),drum:new ud(.5,.5,1,16),cone:new dd(.5,1,14),roof:new dd(.5,1,4).rotateY(Math.PI/4)},T6=new cd,E6=new Map;function eb(e,t){let n=Math.ceil(e*8),r=Math.ceil(t*8),i=n*100+r;return E6.has(i)||E6.set(i,new cd(1,1,1,n,1,r)),E6.get(i)}function tb(e,t=!1,n=!1){let r=new lf({transparent:t,opacity:t?.78:1,depthTest:n||!t,depthWrite:!t}),i=r.clone();i.vertexColors=!0;let a,o=t?null:function(e){let t=[...Object.keys(P.services).filter(e=>!xe(e)),...Object.keys(P.shops)],n=new El(new Cc,u4??=function(){let e=[...Object.keys(P.services).filter(e=>!xe(e)),...Object.keys(P.shops)],t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`);n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#fff8de`,n.font=`bold 28px system-ui`,e.forEach((e,t)=>n.fillText(W[e].toLocaleUpperCase(`tr-TR`),t%4*256+128,Math.floor(t/4)*40+20,242)),`HOTEL`.split(``).forEach((e,t)=>n.fillText(e,32+t*48,484));let r=new id(t);return r.colorSpace=wr,new cl({map:r,alphaTest:.3,transparent:!0,depthWrite:!1})}());e.add(n);let r=[],i=[];return{add:function(e,n,a=!1){let o=t.indexOf(e);function s(e,t,a,s,c,l,u=-1){for(let[d,f]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let p=new V(e+(d-.5)*l*s,t+(f-.5)*c,a).applyMatrix4(n);r.push(p.x,p.y,p.z),u<0?i.push((o%4+d)*.25,1-(Math.floor(o/4)+1-f)*40/512):i.push((32+u*48+(d-.5)*36)/1024,1-(484+(.5-f)*38)/512)}}if(a)e===`mall`&&s(0,.76,1.835,.915,.218,1),e===`hospital`&&s(-.4,.57,1.314,1.03,.138,1),e===`university`&&s(0,1.31,-.036,1.36,.163,1);else{for(let e of[1,-1])s(0,.475,.383*e,.702,.11,e);if(e===`hotel`)for(let e=0;e<5;e++)s(.33,1.753-e*.275,.442,.132,.222,1,e)}},finish:function(){n.geometry.dispose(),n.geometry=new Cc,n.geometry.setAttribute(`position`,new lc(r,3)),n.geometry.setAttribute(`uv`,new lc(i,2)),n.visible=r.length>0,r=[],i=[]}}}(e),s=[];return(c,l,u=!1,d=[],f=!1,p,m)=>{a&&=(e.remove(a),a.geometry.dispose(),void 0);let h=[],g=[],_=[],v=[],y=[],b=[],x={orb:b,ring:[],drum:[],cone:[],roof:[]},S=u?`#fa3841`:`#24ee84`;for(let e of l??Object.values(c)){let r=`deck`in e&&e.deck?e:c[K(e)],i=r?.deck,a=r?.axis===`z`?1:r?.kind===`decor`?r.turn:r&&F(r.kind)?r.plot?r.turn:wv(c,r,r.turn):0,s=!1,l=(e,t)=>s?Math.max(0,ee(e,t,d)):dy(i,e,t,d),C=l(e.x,e.z),w=r?pv(r):e,[T,E]=r?.plot&&F(r.kind)?dv[r.kind]:[1,1],D=r&&F(r.kind)?mv(r).flatMap(e=>[-.49,0,.49].flatMap(t=>[-.49,0,.49].map(n=>l(e.x+t,e.z+n)))):[C],O=Math.max(...D),k=new ha().makeRotationY(a*Math.PI/2).setPosition(w.x,r?.kind===`bridge`?0:O,w.z),A=(e,n,r,i,a,o,s,c,l=0,u=0)=>{if(f&&(e===`ring`||Math.max(a,o,s)<.18))return;let d=new ha().makeRotationFromEuler(new Ta(l,0,u)).scale(new V(a,o,s)).setPosition(n,r,i).premultiply(k);x[e].push([d,t?S:c])},j=(r?.kind===`road`||t2(r?.decor))&&(!!i?.tunnel||[0,-.5,.5].some(t=>[0,-.5,.5].some(n=>l(e.x+t,e.z+n)>0)));function M(e,n,i,a,o,s,c,u=0,d=0){if(f&&r&&F(r.kind)&&Math.max(a*o,o*s,a*s)<.009)return;let p=new ha().makeRotationY(d).multiply(new ha().makeRotationZ(u)).scale(new V(a,o,s)).setPosition(e,n,i);if(p.premultiply(k),!j){!t&&(c===`#365461`||c===`#405f6b`||c===`#547681`)?y.push([p,`#ffffff`]):v.push([p,t?S:c]);return}let m=eb(a,s),b=m.attributes.position,x=h.length/3,w=new U(t?S:c),T=new V;for(let e=0;e<b.count;e++)T.fromBufferAttribute(b,e).applyMatrix4(p),h.push(T.x,T.y-C+l(T.x,T.z),T.z),g.push(w.r,w.g,w.b);for(let e of m.index.array)_.push(e+x)}if(n&&r)r.kind===`bridge`?M(0,.066,0,1,.006,.72,`#23ea89`):Ty(r,c,(e,t,n,r,i,a,o,s,c)=>{(o===`#535a60`||o===`#268f94`||o===`#dbb68a`)&&M(e,.057,n,r,.005,a,o,s,c)});else if(t&&(u||r?.kind!==`road`)&&M(0,.04,0,T-.03,.05,E-.03,S),!(!r||u&&r.kind!==`house`)){if(r.kind===`decor`&&r.decor){if(t2(r.decor)||n2(r.decor)){p2(M,r,c);continue}r.bus&&M(0,.741,0,.81,.026,.46,g2[r.bus-1]),w2(r.decor,M,A,Math.abs(e.x*31+e.z*17))}else{if(F(r.kind)){let e=O-Math.min(...D)+.25;M(0,-e/2,0,T-.052,e+.046,E-.052,`#96816c`);let t=m?.get(K(r));if(t){Ey(M,T,E,t);continue}if(M(0,.008,0,T-.027,.054,E-.027,`#d3c4ae`),r.plot&&(r.kind===`mall`||r.kind===`hospital`||r.kind===`university`)){s4(r.kind,M,A),f||o?.add(r.kind,k,!0);continue}if(r.kind===`parking`){r.plot||k.scale(new V(.5,1,.5)),M(0,.045,0,1.91,.034,1.91,`#586571`);for(let e of[-1,1]){M(e*.91,.113,0,.07,.115,1.88,`#e6dac1`),M(e*.65,.105,-.88,.48,.1,.11,`#60954c`);for(let t=0;t<6;t++){let n=-.78+t*.315;M(e*.6,.064,n,.51,.006,.016,`#fff2ca`),t===5||t===(e===1?1:3)||t===4&&e===-1||(M(e*.6,.121,n+.155,.373,.102,.186,[`#ffc15c`,`#488ab3`,`#fff5d9`,`#d45543`,`#87c6a3`][e===1?t:4-t]),M(e*.61,.193,n+.155,.213,.064,.162,`#28475b`),M(e*.61,.23,n+.155,.144,.019,.166,`#edf4e8`))}}M(-.42,.24,.87,.034,.38,.034,`#334456`),M(-.42,.474,.87,.253,.259,.036,`#2264af`);for(let[e,t,n,r]of[[-.055,0,.03,.18],[0,.078,.126,.03],[.051,.039,.029,.09],[0,0,.126,.028]])M(-.42+e,.474+t,.892,n,r,.01,`#fffefa`);M(.32,.16,.89,.085,.22,.09,`#ffc44d`);for(let e=0;e<6;e++)M(.265-e*.09,.247,.89,.09,.032,.033,e%2?`#fff5da`:`#e15542`);continue}if(xe(r.kind)){C2(r.kind,M,A);continue}k.scale(new V(T,1,E))}if(r.kind===`road`){if(Ty(r,c,M),!t&&r.road===`grove`){let t=xy(c,r),n=t.some(e=>e.x!==r.x),i=t.some(e=>e.z!==r.z);if(!(n&&i)){let t=i||!n&&(r.dir??0)%2==1;for(let n of[-1,1]){let r=t?.429*n:0,i=t?0:.429*n,a=l(e.x+r,e.z+i)-C,o=[`#59985f`,`#7da957`,`#95b653`,`#4f9270`][Math.abs(e.x*3+e.z*5+n)%4];M(r,.046,i,t?.124:.32,.075,t?.32:.124,`#789a51`),M(r,.194,i,.04,.31,.04,`#84552f`),A(`orb`,r,a+.398,i,.303,.368,.303,o),f||A(`orb`,r+.02,a+.508,i,.215,.202,.216,`#9bc866`)}}}if(i){let t=i.start.x===i.end.x;if(i.tunnel){fy(r)&&(s=!0,S2(M,t,(t?e.z-i.start.z:e.x-i.start.x)===1?1:-1));continue}let n=(e,n,r,i,a,o,s)=>t?M(r,n,e,o,a,i,s):M(e,n,r,i,a,o,s),a=uy(i,e.x,e.z);n(0,-.065,0,1,.076,.74,`#92999c`);for(let e of[-1,1]){n(0,-.045,e*.365,1,.083,.045,`#466567`),n(0,.155,e*.347,1,.026,.032,`#f8d699`);for(let t of[-.35,0,.35])n(t,.115,e*.347,.026,.09,.026,`#53656b`)}if(!c[K(e)]&&a>.35){n(0,-.136,0,.24,.09,.67,`#b8b6aa`);for(let e of[-1,1])n(0,-a/2-.06,e*.205,.16,a-.09,.125,`#d6d3c6`),n(0,-a+.01,e*.205,.28,.09,.23,`#899494`)}}if(e.x===bv.x&&e.z===bv.z){for(let e of[-.43,.43])M(0,.345,e,.032,.69,.04,`#394845`);M(0,.69,0,.075,.24,.91,`#faf6dc`),M(0,.69,0,.087,.2,.86,`#126755`);for(let e of[-.2,.2])M(0,.69,e,.1,.12,.035,`#fff9df`)}}else if(r.kind===`bridge`){let t=t=>{let n=0;for(;;){let i=c[K({x:e.x+(a?0:(n+1)*t),z:e.z-(a?(n+1)*t:0)})];if(i?.kind!==`bridge`||i.axis!==r.axis)return n;n++}},n=t(-1),i=n+1+t(1),o=i===1?.2:.5;r.shared&&k.scale(new V(1,1.5,1.1));let s=r.shared?`#217a7a`:`#bc4938`,l=`#ffebbd`,u=`#384954`;M(0,.005,0,1,.09,.86,u),M(0,.052,0,1,.012,.72,`#626568`);for(let e of[-.25,.25])M(e,.061,0,.26,.006,.022,l);let d=e=>{let t=Math.min(e,i-e);return t<o?.18+.98*t/o:.4+.76*((2*e-i)/(i-2*o))**2};for(let e of[-.4,.4]){M(0,.068,e,1,.05,.1,l),M(0,.17,e,1,.032,.036,s);for(let t=0;t<10;t++){let r=t/10,i=d(n+r),a=d(n+r+.1);M(r-.45,(i+a)/2,e,Math.hypot(.1,a-i)+.01,.032,.032,s,Math.atan2(a-i,.1)),t%2==1&&M(r-.5,(i+.09)/2,e,.015,i-.09,.015,u)}}for(let e of[o,i-o]){let t=e-n-.5;if(!(Math.abs(t)>.49)){for(let e of[-.4,.4])M(t,-.16,e,.2,.38,.19,`#a7957d`),M(t,.59,e,.11,1.26,.1,s),M(t,1.24,e,.13,.05,.12,l);if(r.shared){M(t,1.32,0,.16,.08,1.02,`#edb745`);for(let e of[-1,1])M(t,1.413,.4*e,.095,.144,.095,`#fff0ac`)}for(let e of[.88,1.11])M(t,e,0,.1,.075,.8,s)}}}else if(r.kind===`park`){c4(r.kind,0,M,A),M(0,.04,0,.96,.08,.96,`#78bc54`),M(0,.09,0,.2,.03,.94,`#f4d594`);for(let e of[-1,1]){M(.28*e,.31,-.19,.09,.5,.09,`#955632`);let n=e===1?`#f3967b`:`#499758`;for(let r of[-1,0,1]){let i=r===0?.395:.27;b.push([new ha().makeScale(i,i*1.2,i).setPosition(.28*e+r*.093,.58-Math.abs(r)*.095,-.21+r*.077).premultiply(k),t?S:n])}for(let t of[-1,1])M(.28*e+.11*t,.135,.26,.025,.11,.092,`#604534`);for(let t=0;t<3;t++)M(.28*e,.19,.21+t*.045,.31,.025,.039,`#bb7948`);M(.28*e,.264,.2,.31,.093,.022,`#965132`);for(let n=0;n<4;n++)b.push([new ha().makeScale(.083,.078,.085).setPosition(.17*e+n*e*.08,.117,.42).premultiply(k),t?S:n%2?`#ffbc44`:`#fff3db`])}}else if(ae(r.kind))m4(r.kind,M,A,f);else if(se(r.kind)||le(r.kind)){let e=p4(r.kind,M);f||c4(r.kind,e,M,A),[`pool`,`garden`,`fire`,`guard`,`police`,`rescue`].includes(r.kind)||f||o?.add(r.kind,k)}else if(ce(r.kind)){let e=r.kind,[t,n,i,a]=f4[e],o=[`flats`,`residence`,`tower`,`studio`,`loft`].includes(e),s=t>=2,c=t+(o?r.level-1:+(r.level===3||t===1&&r.level>1)),l=[`#ffe9c7`,`#a7c3ba`,`#efe3cb`,`#af7846`,`#f5e7cf`,`#a09d92`,`#c67e5f`,`#ddb792`,`#faf6e9`,`#ead4ae`,`#ae6f53`,`#b7b9aa`,`#e9e1c9`,`#8caebb`,`#bc895b`][a],u=[`#ad4932`,`#40616e`,`#89513d`,`#5c473d`,`#8e6448`,`#684e46`][a%6];if(f){let e=c*.335+.07;M(0,e/2,0,n,e,i,l);for(let e of[-1,1])for(let t=0;t<c;t++){let r=.25+t*.335;for(let t of[-1,1])M(t*n*.29,r,e*(i/2+.006),.14,.16,.02,`#405f6b`);M(e*(n/2+.005),r,0,.018,.14,i*.52,`#547681`)}if(M(0,.17,i/2+.014,.125,.27,.025,`#715043`),o)M(0,e,0,n+.07,.08,i+.07,u);else{let t=n/2+.05,r=Math.atan2(.24,t);for(let n of[-1,1])M(n*t/2,e+.12,0,Math.hypot(t,.24)+.02,.065,i+.12,u,-n*r);M(0,e+.045,0,n*.64,.12,i,l),M(-.18,e+.19,-.12,.095,.3,.105,`#aa6549`)}continue}if([`cabin`,`chalet`,`stone`].includes(e))for(let e=0;e<5*t;e++)M(0,.12+e*.064,i/2+.004,n,.014,.016,`#78553c`),M(n/2+.004,.12+e*.064,0,.016,.014,i,`#78553c`);(e===`villa`||e===`bungalow`)&&M(0,.064,-.367,.631,.015,.14,`#40b3c5`),(e===`terrace`||e===`duplex`)&&M(0,.35,i/2+.007,.046,.69,.02,`#ffead2`);let d=c*.335+.07;l4(e,d,n,i,M,A);let m=p?.get(r)?.happy??0;if(!f&&m>=50){for(let e of[-1,1]){M(e*.31,.09,.405,.22,.09,.095,`#43865a`);for(let t=-1;t<=1;t++)M(e*.31+t*.068,.15,.405,.046,.046,.045,t===0?`#ffcc48`:`#ff7891`)}if(m>=70&&c>1){M(0,.422,i/2+.05,n*.73,.036,.145,`#fff0ca`),M(0,.532,i/2+.116,n*.73,.021,.018,`#36625c`);for(let e=-3;e<=3;e++)M(e*n*.11,.478,i/2+.116,.013,.118,.015,`#36625c`)}}M(0,.027,0,.94,.05,.91,`#c8b99b`),M(0,.075,0,n+.04,.11,i+.04,`#a08b75`),M(0,d/2+.05,0,n,d-.1,i,l);let h=`#365461`,g=`#fff3d8`;for(let e of[-1,1]){let t=e*(i/2+.009);for(let i=0;i<c;i++){let a=.25+i*.335;for(let i of[-1,1]){let c=i*n*.303;if(M(c,a,t,.154,.194,.023,g),M(c,a,t+e*.015,.126,.162,.012,h),M(c,a,t+e*.023,.012,.164,.009,g),M(c,a-.103,t,.18,.021,.08,`#d3c1a2`),(s||r.level>1)&&!o)for(let e of[-1,1])M(c+.096*e,a,t,.032,.19,.024,u);let l=e*(n/2+.005);M(l,a,i*.145,.026,.18,.13,g),M(l+.014*e,a,i*.145,.012,.15,.104,h)}if(i>0&&(M(0,a,t,.126,.2,.03,h),o||r.level===3||s)){M(0,a-.13,t+e*.045,n*.86,.034,.134,g),M(0,a-.032,t+e*.104,n*.86,.015,.015,`#47565a`);for(let r=-3;r<=3;r++)M(r*n*.138,a-.084,t+e*.104,.012,.106,.014,`#47565a`)}}M(e*(n/2-.018),d/2,i/2+.006,.026,d,.025,g),o||(M(e*.29,.116,.4,.23,.126,.112,`#488052`),M(e*.27,.187,.4,.08,.036,.07,r.level>1?`#ff9b76`:`#93b951`))}if(M(0,.211,i/2+.015,.132,.26,.037,`#74432c`),M(0,.255,i/2+.036,.079,.115,.01,`#9bc2c7`),M(0,.071,i/2+.079,.22,.061,.12,`#e2d6bf`),M(0,.357,i/2+.05,.22,.027,.125,u),o){M(0,d,0,n+.065,.045,i+.065,g),M(0,d+.035,0,n,.04,i,`#697577`),M(.18,d+.115,-.09,.257,.15,.29,l);for(let e=-1;e<2;e++)M(-.166,d+.075,e*.15,.23,.034,.123,`#304f66`)}else{let t=e===`chalet`?.85:e===`bungalow`?.28:.55,a=n/2+.062,o=a*Math.tan(t);for(let e=0;e<12;e++)M(0,d+e*o/12,0,n*(1-e/12),o/12+.006,i,l);for(let e of[-1,1])M(e*a/2,d+o/2,0,a/Math.cos(t)+.018,.052,i+.134,u,-e*t),M(e*a,d-.016,0,.032,.039,i+.133,`#66483e`);if(M(0,d+o+.019,0,.051,.042,i+.16,`#733f32`),M(-.19,d+o-.025,-.134,.09,.294,.108,`#aa6549`),M(-.19,d+o+.125,-.134,.113,.033,.14,`#66483e`),r.level>1||s)for(let e=0;e<(r.level===3?3:2);e++)M(a*.48,d+o*.52+.04,-.19+e*.195,.244,.02,.181,`#335570`,-t)}}}}}for(let t of s)e.remove(t),t.dispose();s.length=0;function C(n,i){if(!i.length)return;let a=new uu(n,i===y?S6:r,i.length);i.forEach(([e,t],n)=>{a.setMatrixAt(n,e),a.setColorAt(n,new U(t))}),a.castShadow=a.receiveShadow=!t,a.renderOrder=t?10:0,e.add(a),s.push(a)}if(h.length){let n=new Cc;n.setAttribute(`position`,new lc(h,3)),n.setAttribute(`color`,new lc(g,3)),n.setIndex(_),n.computeVertexNormals(),a=new El(n,i),a.castShadow=a.receiveShadow=!t,a.renderOrder=t?10:0,e.add(a)}o?.finish(),C(T6,v),C(T6,y);for(let e of Object.keys(x))C(f&&e===`orb`?C6:w6[e],x[e])}}function nb(e,t){let n=new Cc,r=new El(n,new cl({vertexColors:!0,transparent:!0,side:2,depthTest:!1,depthWrite:!1}));return r.frustumCulled=!1,r.renderOrder=t,r.visible=!1,e.add(r),{mesh:r,draw(e,t){let i=[],a=[],o=l6(e);for(let{color:e,cells:n}of t){let t=new Set(n),r=new U(e);function s(e,t,n,s,c){for(let[l,u]of[[e,n],[t,n],[e,s],[e,s],[t,n],[t,s]])i.push(l,te(l,u,o)+.026,u),a.push(r.r,r.g,r.b,c)}for(let e of n){let{x:n,z:r}=t3(e),i=n-.5,a=n+.5,o=r-.5,c=r+.5;s(i,a,o,c,.23),t.has(n-1+`,`+r)||s(i,i+.068,o,c,.95),t.has(n+1+`,`+r)||s(a-.068,a,o,c,.95),t.has(n+`,`+(r-1))||s(i,a,o,o+.068,.95),t.has(n+`,`+(r+1))||s(i,a,c-.068,c,.95)}}n.dispose(),n.setAttribute(`position`,new lc(i,3)),n.setAttribute(`color`,new lc(a,4)),r.visible=i.length>0}}}var rb=e=>({paid:Object.values(e.paid).reduce((e,t)=>e+t,0),yes:Object.values(e.votes).filter(Boolean).length,need:Math.floor(e.members.length/2)+1});function ib(e,t=`rejected`){if(!e)throw Error(t)}function ab(e,t,n){let r=b6({...e,cash:1/0,peak:1/0},{type:t,at:n,turn:0});return{...r,stamp:r.cells.map(K).join(`|`),cost:L(t)}}var ob=e=>Number.isSafeInteger(e)&&e>0;function sb(e,t){return{...e,last:void 0,history:e.history?.filter(e=>!e.ids?.some(e=>t.includes(e)))}}function cb(e,t,n){ib(Number.isSafeInteger(e.players[t].cash+n),`amount`),e.players[t].cash+=n}function lb(e,t){for(let[n,r]of Object.entries(t.paid))cb(e,n,r);t.state=`cancelled`}function ub(e,t,n){let r=ab(e.city,n.kind,n.at);return!r.error&&r.stamp===n.site&&r.cells.every(e=>!t.plots[K(e)])?r:null}var db={low:{ratio:.85,shadow:0,lod:1.15,interval:32},medium:{ratio:1.25,shadow:1024,lod:.85,interval:15},high:{ratio:1.6,shadow:2048,lod:.68,interval:15}},fb=e=>Math.floor((e+.5)/8);function pb(e){return e>=70?2:+(e>=50)}function mb(e){if(!e)throw Error(`invalid`)}var hb=(e,t=0,n=2**53-1)=>Number.isSafeInteger(e)&&e>=t&&e<=n,gb=e=>hb(e.x,-1e6,1e6)&&hb(e.z,-1e6,1e6);function _b(e){mb(e.length<=8388608);let{format:t,version:n,title:r,city:i,camera:a}=JSON.parse(e);mb(t===`ciykent`&&n===1&&r&&h4(r)===r),mb(hb(i.seed,0,0xffffffff)&&hb(i.cash)&&hb(i.day,1)&&hb(i.peak)&&hb(i.purchased)&&typeof i.rate==`string`&&Object.hasOwn(P.rates,i.rate)),mb(typeof i.board==`object`&&!Array.isArray(i.board)&&Array.isArray(i.cuts));let o={...s6(i.seed),cash:i.cash,day:i.day,rate:i.rate,peak:i.peak,purchased:i.purchased,districts:!!i.districts,jobs:!0,production:!0,routes:!!i.routes};i.story!==void 0&&(mb(function(e,t){let n=(e,t=2**53-1)=>Number.isSafeInteger(e)&&e>=0&&e<=t,r=e=>e&&Array.isArray(e.facilities)&&e.facilities.every(e=>typeof e==`string`&&(le(e)||se(e)))&&n(e.day,t)&&n(e.people)&&n(e.mood,100)&&n(e.level,8)&&n(e.homes)&&n(e.shops)&&n(e.services);return e&&typeof e.modern==`boolean`&&n(e.level,8)&&n(e.since,t)&&n(e.shared,7)&&n(e.personal?.local??0,7)&&n(e.paid?.local??0)&&r(e.sample)&&Array.isArray(e.news)&&e.news.length>0&&e.news.length<=6&&Array.isArray(e.log)&&e.log.length<=21&&e.log.every(r)&&e.news.every(r)}(i.story,i.day)),o.story=e6(i.story));for(let e of[`west`,`east`,`north`,`south`])mb(hb(i.sides[e],14,1e6)),o.sides[e]=i.sides[e];i.wards!==void 0&&(mb(Array.isArray(i.wards)&&a3(o,i.wards)),o.wards=i.wards.map(({id:e,name:t,color:n,cells:r})=>({id:e,name:t,color:n,cells:r,owner:`local`})),o.wardSerial=o.wards.reduce((e,t)=>Math.max(e,t.id),0)),o.cuts=i.cuts.map(e=>(mb(gb(e)&&i6(o,e)),e.sculpt===void 0?{x:e.x,z:e.z}:(mb(typeof e.sculpt==`string`&&Object.hasOwn(he,e.sculpt)&&typeof e.target==`number`&&e.target>=0&&e.target<=4),{x:e.x,z:e.z,sculpt:e.sculpt,target:e.target})));let s=new Set;o.board={};for(let[e,t]of Object.entries(i.board)){if(mb(gb(t)&&K(t)===e&&typeof t.kind==`string`&&(F(t.kind)||t.kind===`decor`&&typeof t.decor==`string`&&Object.hasOwn(me,t.decor)&&t.paid===me[t.decor]||t.kind===`road`||t.kind===`bridge`)),mb((t.stopOrder===void 0||hb(t.stopOrder,1,1e9))&&(t.bus===void 0||t.decor===`stop`&&hb(t.bus,1,4))&&hb(t.turn,0,3)&&(t.family===void 0||hb(t.family,0,0xffffffff))&&(t.arrived===void 0||hb(t.arrived))&&hb(t.level,1,3)&&hb(t.progress)&&t.owner===void 0),mb(t.paid===void 0||hb(t.paid,0,1e6)),mb(t.road===void 0||typeof t.road==`string`&&Object.hasOwn(I,t.road)),mb(t.dir===void 0||hb(t.dir,0,3)),mb(t.axis===void 0||t.axis===`x`||t.axis===`z`),mb(t.round===void 0||typeof t.round==`boolean`),mb(t.ports===void 0||Array.isArray(t.ports)&&t.ports.length<=8&&t.ports.every(e=>typeof e==`string`&&/^-?\d+,-?\d+$/.test(e))),t.names!==void 0&&mb(!Array.isArray(t.names)&&typeof t.names==`object`&&Object.entries(t.names).every(([e,t])=>[`x`,`z`,`place`].includes(e)&&h4(t)===t&&!!t)),t.plot!==void 0){mb(F(t.kind)&&gb(t.plot));let[n,r]=dv[t.kind],i=t.plot;mb(i.w===n&&i.d===r||i.d===n&&i.w===r),mb(mv(t).some(t=>K(t)===e))}for(let e of mv(t))mb(!s.has(K(e))&&(Sv(e)?t.kind===`road`:i6(o,e))),s.add(K(e));mb(t.span===void 0||!!t.span&&gb(t.span)&&i6(o,t.span)),o.board[e]=t}mb(_y(o.board)&&ay(o.board));for(let e in xv())mb(o.board[e]?.kind===`road`);return mb([a.x,a.z,a.angle,a.scale].every(Number.isFinite)&&Math.abs(a.x)<=0xf42a4&&Math.abs(a.z)<=0xf42a4&&a.scale>=.65&&a.scale<=3),{title:r,city:o,camera:{...re,x:a.x,z:a.z,angle:a.angle,scale:a.scale}}}function vb(){try{let e=JSON.parse(localStorage.getItem(`history50`)??`[]`);return Array.isArray(e)?e.filter(e=>e?.save?.city?.board).slice(0,5):[]}catch{return[]}}function yb(e){let t=vb(),n=JSON.stringify(e);if(t[0]&&JSON.stringify(t[0].save)===n)return;let r=[{time:Date.now(),save:e},...t].slice(0,5);for(;r.length;)try{localStorage.setItem(`history50`,JSON.stringify(r));return}catch{r.pop()}throw Error(`storage`)}function bb(e){let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([function(e){let{localRates:t,history:n,last:r,singleUndo:i,...a}=e.city,o=Object.fromEntries(Object.entries(a.board).map(([e,{owner:t,contracts:n,...r}])=>[e,r]));return JSON.stringify({format:`ciykent`,version:1,title:e.title,city:{...a,...a.boulevard&&a.sides?{boulevard:void 0,sides:{...a.sides,west:Math.max(14,a.sides.west),north:Math.max(116,a.sides.north),south:Math.max(116,a.sides.south)}}:{},story:a.story?e6(a.story):void 0,wards:a.wards?.map(({owner:e,...t})=>t),seed:a.seed??0,board:o},camera:{...e.camera,selected:null}})}(e)],{type:`application/json`})),t.download=`Ciykent-`+e.city.day+`-`+Date.now()+`.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function xb(e,t=!1){let n=JSON.stringify(e),r=vb();for(;;)try{localStorage.setItem(`solo45`,n);return}catch{if(r.length<=+!!t)throw Error(`storage`);r.pop(),localStorage.setItem(`history50`,JSON.stringify(r))}}var Sb=e=>e.trim().toLocaleLowerCase(`tr`).normalize(`NFD`).replace(/\p{M}/gu,``).replaceAll(`ı`,`i`);function Cb(e){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&F(e)):[]}catch{return[]}}function wb(e,t,n,r){let i=n.houses.get(t),a=n.active.has(K(t)),o=`#176649`,s=`#ad3e35`,c=`#315995`,l=(e,t)=>({text:e,color:t}),u=e=>e?l(`✓`,o):l(`×`,s);switch(e){case`road`:return u(a);case`health`:case`education`:case`trade`:{let n=t=>e===`trade`?le(t):d4[e].includes(t);return n(t.kind)?a?l(`◆`,c):u(!1):Object.hasOwn(P.homes,t.kind)?u(!!i&&[...i.covered].some(n)):void 0}case`money`:{let e=a?n.commerce?.records.get(t)?.income??(se(t.kind)?-P.services[t.kind].fee+(n.support.get(t)?.credit??0):le(t.kind)?P.shops[t.kind].tax*P.rates[r].factor:i?.tax??0):0;return l(String(Math.round(e)),e<0?s:e>0?o:c)}case`happy`:case`people`:return Object.hasOwn(P.homes,t.kind)?i?e===`people`?l(String(i.residents),i.residents>=10?c:o):l(`%`+i.happy,i.happy>=70?o:i.happy>=45?`#96560c`:s):u(!1):void 0}}var Tb=e=>e===`bridge`?_.bridge:W[e];function Eb(e,t){try{return JSON.parse(localStorage.getItem(e)??`null`)??t}catch{return t}}function e8(){let e=Eb(`visits`,[]),t=localStorage.getItem(`recentCity`);return t&&!e.some(e=>e.code===t)&&e.push({code:t,title:s.recent}),e}function t8(e,t){let n=e8().filter(t=>t.code!==e);localStorage.setItem(`visits`,JSON.stringify([{code:e,title:t},...n])),localStorage.setItem(`recentCity`,e)}function n8(e,t=`invalid`){if(!e)throw Error(t)}function r8(e){let t=h4(e);return n8(t&&t.length<=24,`name`),t}function i8(e,t,n,r){return{title:r8(e),host:t,players:{[t]:{name:r8(n),cash:P.cash,seq:0}},city:structuredClone(o6),rev:0,clock:r,log:[]}}function a8(e,t){return{...e.city,cash:e.players[t].cash,last:e.city.history?.slice().reverse().find(e=>e.owner===t)??(e.city.last?.owner===t?e.city.last:void 0)}}function o8(e){let t=b3(e.board,e.rate).active;return Object.values(e.board).some(e=>e.kind===`fund`&&t.has(K(e)))}function s8(e){return n8(e&&Number.isInteger(e.x)&&Number.isInteger(e.z)&&Number.isSafeInteger(e.x)&&Number.isSafeInteger(e.z)),{x:e.x,z:e.z}}function c8(e,t,n,r,i){if(n8(n&&typeof n.type==`string`),n.type===`join`){if(!Object.hasOwn(e.players,t)){n8(Object.keys(e.players).length<P.playerLimit,`full`);let r=r8(n.name);n8(!Object.values(e.players).some(e=>e.name.toLocaleLowerCase(`tr`)===r.toLocaleLowerCase(`tr`)),`taken`),e.players[t]={name:r,cash:e.city.legacy?P.legacyCash:P.cash,seq:0}}}else n8(Object.hasOwn(e.players,t),`member`);let a=e.players[t];n.type!==`tick`&&n.type!==`join`&&n8(Number.isSafeInteger(i)&&i===a.seq+1,`stale`);let o=n.type===`join`,s=P.daySeconds*1e3;if(r-e.clock>=s){for(let[t,n]of Object.entries(e.players))n.cash=Math.max(0,n.cash+b3(e.city.board,e.city.rate,t,!1,e.city.seed!==void 0,!!e.city.districts,!!e.city.legacyRadius,!!e.city.jobs,!!e.city.production,e.city.localRates).net);if(e.city=E3({...x3(e.city),cash:0},Object.keys(e.players),!1),e.city.story)for(let[t,n]of Object.entries(e.players))n.cash+=e.city.story.paid[t]??0;e.rev++,e.clock=r-e.clock>=2*s?r:e.clock+s,o=!0}if(n.type===`tick`||n.type===`join`)return o;if(n.type===`grow`){let r=function(e,t,n,r){let i=d3(e,t);if(!i||!e.sides||n!==i.tier||r!==i.price)return;let a={...e.sides};for(let e of i.cells)a[i.side]=Math.max(a[i.side],Math.abs(e.x));let o=e.wards.map(e=>e.owner===t?{...e,cells:e.cells.concat(i.cells.map(K))}:e),s={...e,sides:a,wards:o};if(a3(s,o)){if(i.pass){let t=i.z;s.board={...e.board};let n=K({x:20,z:t}),r=K({x:21,z:t}),a=e.board[n];a?.kind===`road`&&a.ports&&!a.ports.includes(r)&&(s.board[n]={...a,ports:[...a.ports,r]});for(let e of[21,27]){let n=K({x:e,z:t});if(s.board[n])return;s.board[n]={kind:`road`,turn:0,progress:0,level:1,road:`street`,x:e,z:t,tunnel:!0,span:{x:48-e,z:t}}}}return s}}(e.city,t,n.tier,n.price);n8(r,`rejected`),n8(a.cash>=n.price,`funds`),a.cash-=n.price,e.city=r,e.rev++}else if(n.type===`settle`){let r=function(e,t,n,r){let i=c3[n];if(!e.boulevard||!Number.isInteger(n)||!i||typeof r!=`string`||e.wards?.some(e=>e.owner===t))return;let a=o3(e,{type:`ward`,mode:`create`,id:0,name:r,...i},t);if(a)return{...e,wards:a.wards,wardSerial:a.wardSerial}}(e.city,t,n.slot,n.name);n8(r,`rejected`),e.city=r,e.rev++}else if(n.type===`civic`)e.city.boulevard&&n8(n.op!==`claim`&&(n.op!==`offer`||n.mode===`access`),`owner`),function(e,t,n){let r=structuredClone(e.council??{serial:0,projects:[],notes:[],plots:{},deals:[]}),i=e.players[t];if(`at`in n){let a=function(e,t){return ib(t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&i6(e,t)),{x:t.x,z:t.z}}(e.city,n.at),o=K(a),s=e.city.board[o];if(n.op===`note`){let e=h4(n.text);ib(e!==null),r.notes=r.notes.filter(e=>e.uid!==t||K(e.at)!==o),e&&(ib(r.notes.filter(e=>e.uid===t).length<12),r.notes.push({uid:t,at:a,text:e}))}else if(n.op===`claim`)ib(!r.plots[o]&&!vv(e.city.board)[o]&&!A(a.x,a.z)&&!Sv(a)&&!ne(a.x,a.z,l6(e.city))?.water),ib(!r.projects.some(e=>e.state===`open`&&e.site.split(`|`).includes(o))),ib(i.cash>=100,`amount`),i.cash-=100,r.plots[o]=t;else if(n.op===`offer`)ib(typeof n.buyer==`string`&&n.buyer!==t&&Object.hasOwn(e.players,n.buyer)&&ob(n.amount)),ib(!r.deals.some(e=>e.state===`open`&&K(e.at)===o)),n.mode===`land`?ib(r.plots[o]===t&&!vv(e.city.board)[o],`owner`):(ib(s&&s.owner===t&&F(s.kind),`owner`),n.mode===`access`?ib(se(s.kind)&&s.kind!==`fund`&&!s.contracts?.includes(n.buyer)&&ey(e.city.board).has(o)):ib(n.mode===`sale`&&!s.contracts?.length)),r.deals.push({id:++r.serial,mode:n.mode,seller:t,buyer:n.buyer,at:a,amount:n.amount,state:`open`,title:s?.kind??``});else{ib(n.op===`propose`&&xe(n.kind)&&!r.projects.some(e=>e.state===`open`));let i=ab(e.city,n.kind,a);e.city.boulevard&&ib(u3(e.city,t,i.cells),`owner`),ib(!i.error&&i.cells.every(e=>!r.plots[K(e)])),r.projects.push({id:++r.serial,kind:n.kind,at:a,site:i.stamp,author:t,members:Object.keys(e.players),votes:{[t]:!0},paid:{},state:`open`})}}else if(n.op===`release`){let i=r.deals.find(e=>e.id===n.id&&e.state===`done`&&e.mode===`access`&&e.buyer===t);ib(i);let a=K(i.at),o=e.city.board[a];ib(o?.contracts?.includes(t)),e.city={...sb(e.city,[a]),board:{...e.city.board,[a]:{...o,contracts:o.contracts.filter(e=>e!==t)}}},i.state=`released`}else if(n.op===`accept`||n.op===`decline`){let a=r.deals.find(e=>e.id===n.id&&e.state===`open`);if(ib(a&&(t===a.buyer||t===a.seller),`owner`),n.op===`decline`)a.state=`cancelled`;else{ib(t===a.buyer,`owner`),ib(i.cash>=a.amount,`amount`);let n=K(a.at),o=e.city.board[n];if(a.mode===`land`)ib(!vv(e.city.board)[n]&&r.plots[n]===a.seller),r.plots[n]=t;else{ib(o?.owner===a.seller&&o.kind===a.title),a.mode===`access`&&ib(ey(e.city.board).has(n)&&!o.contracts?.includes(t));let i=a.mode===`sale`?{...o,owner:t}:{...o,contracts:[...o.contracts??[],t]};if(a.mode===`sale`)for(let e of mv(o))r.plots[K(e)]===a.seller&&(r.plots[K(e)]=t);e.city={...sb(e.city,[n]),board:{...e.city.board,[n]:i}}}cb(e,a.seller,a.amount),i.cash-=a.amount,a.state=`done`}}else{let a=r.projects.find(e=>e.id===n.id&&e.state===`open`);ib(a);let{yes:o,need:s,paid:c}=rb(a);if(n.op===`cancel`)ib(t===a.author||t===e.host,`owner`),lb(e,a);else if(n.op===`vote`)ib(a.members.includes(t)&&typeof n.yes==`boolean`&&o<s),a.votes[t]=n.yes,Object.values(a.votes).filter(e=>!e).length>a.members.length-s&&lb(e,a);else if(n.op===`withdraw`)ib(a.paid[t]>0),cb(e,t,a.paid[t]),delete a.paid[t];else{ib(n.op===`give`&&o>=s),ib(ob(n.amount)&&n.amount<=i.cash&&c+n.amount<=L(a.kind),`amount`);let l=ub(e,r,a);if(ib(l),i.cash-=n.amount,a.paid[t]=(a.paid[t]??0)+n.amount,c+n.amount===L(a.kind)){let t=a.kind===`bridge`?l.cells.map(K):[K(a.at)];for(let e of t)l.board[e]={...l.board[e],shared:!0,paid:0};e.city={...sb(e.city,t),board:l.board},a.state=`built`}}}e.council=r,e.rev++}(e,t,n);else if(n.type===`chat`)n8(typeof n.text==`string`&&n.text.trim()&&n.text.length<=240,`invalid`),e.log.push({uid:t,text:n.text.trim()});else if(n.type===`pay`)n8(o8(e.city),`fund`),n8(typeof n.to==`string`&&n.to!==t&&Object.hasOwn(e.players,n.to)&&Number.isSafeInteger(n.amount)&&n.amount>0&&n.amount<=a.cash&&Number.isSafeInteger(e.players[n.to].cash+n.amount),`amount`),a.cash-=n.amount,e.players[n.to].cash+=n.amount,e.log.push({uid:t,text:``,to:n.to,amount:n.amount});else if(n.type===`play`){let r=t,i=n.cmd,a=a8(e,r),o;switch(a.localRates&&(a.rate=a.localRates[r]??a.rate),n8(i&&typeof i.type==`string`&&i.type!==`day`),n8(!xe(i.type)||i.type===`bridge`,`rejected`),a.boulevard&&n8(i.type!==`ward`&&i.type!==`expand`,`owner`),i.type){case`ward`:o=i;break;case`undo`:n8(a.last,`owner`),o={type:`undo`};break;case`rate`:n8(a.localRates?a.wards?.some(e=>e.owner===r):r===e.host,`host`),n8(Object.hasOwn(P.rates,i.rate)),o={type:`rate`,rate:i.rate};break;case`expand`:o={type:`expand`,size:i.size,side:i.side};break;case`rename`:case`remove`:{if(i.type===`remove`&&i.batch){n8(!a.singleUndo&&Array.isArray(i.batch)&&i.batch.length>0&&i.batch.length<=24);let e=i.batch.map(e=>yv(a.board,s8(e)));for(let t of e)n8(a.board[K(t)]?.owner===r,`owner`);o={type:`remove`,at:e[0],batch:e,turn:0};break}let e=yv(a.board,s8(i.at));n8(a.board[K(e)]?.owner===r,`owner`),o=i.type===`rename`?{type:`rename`,at:e,name:i.name,axis:i.axis}:{type:`remove`,at:e,turn:0};break}default:n8(F(i.type)||[`road`,`bridge`,`grade`,`decor`].includes(i.type)),n8(Number.isInteger(i.turn)&&i.turn>=0&&i.turn<4),n8(i.road===void 0||typeof i.road==`string`),i.type===`decor`&&n8(typeof i.decor==`string`&&Object.hasOwn(me,i.decor)),i.sculpt!==void 0&&n8(i.type===`grade`&&typeof i.sculpt==`string`&&Object.hasOwn(he,i.sculpt)),i.from&&(n8(!a.singleUndo&&F(i.type)),n8(a.board[K(yv(a.board,s8(i.from)))]?.owner===r,`owner`)),o={bus:i.type===`decor`&&i.decor===`stop`?i.bus:void 0,decor:i.type===`decor`?i.decor:void 0,sculpt:i.sculpt,from:i.from?s8(i.from):void 0,type:i.type,at:s8(i.at),end:i.end?s8(i.end):void 0,turn:i.turn,lift:i.type===`road`?i.lift:void 0,alignment:i.type===`road`?i.alignment:void 0,widen:i.type===`road`&&i.widen===!0,road:i.road,zFirst:!!i.zFirst,round:i.round!==!1}}e.strictLedger&&o.type===`road`&&o.end&&n8(Math.abs(o.at.x-o.end.x)+Math.abs(o.at.z-o.end.z)<=4096,`rejected`);let s=x6(a,o,r);if(n8(Number.isSafeInteger(s.cash)&&s.cash>=0,`funds`),n8(s!==a,`rejected`),o.type!==`undo`){for(let[e,t]of Object.entries(s.board))a.board[e]||(s.board[e]={...t,owner:r});for(let[e,t]of Object.entries(a.board))if(s.board[e]||n8(t.owner===r,`owner`),t.owner!==r&&s.board[e]!==t){let n=s.board[e]?.ports;s.board[e]=t.ports&&n&&n!==t.ports?{...t,ports:n}:t}}if(e.protectLinks&&a.board!==s.board){let e=ey(a.board),t=ey(s.board);for(let n of e){let e=a.board[n];F(e.kind)&&(e.shared||e.owner!==r)&&n8(t.has(n),`lastLink`)}}a.localRates&&(s.rate!==a.rate&&(s.localRates={...a.localRates,[r]:s.rate}),s.rate=e.city.rate),function(e,t,n,r){if(!e.council)return;let i=e.council,a=vv(n.board),o=hy(n.board);for(let[s,c]of Object.entries(i.plots)){let i=a[s];o.has(s)&&!hy(e.city.board).has(s)&&ib(c===t,`owner`),i&&!e.city.board[K(i)]&&ib(c===t,`owner`);let[l,u]=s.split(`,`).map(Number);ib(i6(n,{x:l,z:u})&&!ne(l,u,l6(n))?.water),r.type===`grade`&&Math.abs(r.at.x-l)<=2&&Math.abs(r.at.z-u)<=2&&ib(c===t,`owner`)}for(let t of i.projects)t.state===`open`&&ib(ub({...e,city:n},i,t));for(let e of i.deals)if(e.state===`open`){let t=K(e.at);e.mode===`land`?ib(!a[t]):ib(n.board[t]?.owner===e.seller&&n.board[t]?.kind===e.title)}for(let[t,r]of Object.entries(e.city.board))(r.shared||r.contracts?.length)&&ib(n.board[t]?.kind===r.kind&&n.board[t]?.contracts===r.contracts&&n.board[t]?.shared===r.shared,`owner`)}(e,r,s,o),e.players[r].cash=s.cash,e.city={...s,board:{...s.board},cash:0},e.rev++}else throw Error(`invalid`);return a.seq++,e.log=e.log.slice(-50),!0}var l8=`modulepreload`,u8={},d8={},f8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},p8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return f8(u8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?d8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:l8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete d8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(d8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},m8=20.5,h8=(e,t,n=.045)=>new V(e,n,t),g8=m8+2.7,_8=g8+1.2;function v8(e,t){let n=e?[h8(_8+.24,10),h8(_8+.24,9),h8(_8+.72,6),h8(_8+1,4),h8(_8+.75,2.6,.24),h8(_8+.05,1.65,.54),h8(g8,.78,.65),h8(m8+2.08,-.5,.58),h8(m8+1.45,-.8,.34),h8(m8+.55,-.84,.07),h8(m8,-.84)]:[h8(g8-.24,-10),h8(g8-.24,-9),h8(g8-.74,-6),h8(g8-.84,-4),h8(g8-1.02,-2.5),h8(m8+1.15,-1.46),h8(m8+.55,-1.16),h8(m8,-1.16)];if(!t){n.reverse();for(let t of n)t.z=-1-t.z,e&&(t.y=.045+(t.y-.045)*1.95)}return new xd(n)}var y8=[new r(h8(g8,-96),h8(g8,96)),new r(h8(_8,96),h8(_8,-96)),v8(!1,!0),v8(!1,!1),v8(!0,!0),v8(!0,!1)];function b8(e,t){let n=y8[e].getPointAt(t);return e>=2?n.y+=.002:n.y+=.68*Math.min(1,Math.max(0,(Math.abs(n.z)-11)/4)),n}function x8(e,t,n,r){let i=[],a=t=>mv(t).flatMap(t=>Cv(t).map(t=>e[K(t)]).filter(e=>e?.kind===`road`)),o=Object.values(e).filter(e=>t.active.has(K(e))||e.decor===`bench`||e.decor===`square`||e.decor===`stop`),s=o.filter(e=>e.decor===`stop`),c=o.filter(e=>e.kind===`park`||e.kind===`cafe`||e.decor===`bench`||e.decor===`square`);function l(t,n,r,o=1,s,c){if(!n.length||!t.length)return;let l=new Set(n.flatMap(t=>t.bus?[_2(e,t,t.turn)].filter(e=>!!e):a(t))),u=new Map,d=[...t];for(let e of d)u.set(e,null);for(let t=0;t<d.length&&t<768;t++){let a=d[t];if(l.has(a)){let t=[];for(let e=a;e;e=u.get(e)??null)t.unshift(e);if(t.length===1){if(r===`truck`)return;let n=xy(e,a)[0];if(!n)return;t.push(n,a)}i.push({path:t,kind:r,side:o,house:s,rider:c,station:r===`stop`?n.find(t=>t.bus&&_2(e,t,t.turn)===a):void 0});return}for(let t of(r===`truck`?Cy:xy)(e,a))u.has(t)||(u.set(t,a),d.push(t))}}let u=0,d=t.houses.size,f=d?(n-1)*12%d:0,p=e[`20,-1`];for(let[e,m]of t.houses){if(e.arrived===n&&p&&i.length<48&&l([p],[e],`truck`,1,e),(u+++d-f)%d>=12)continue;let h=a(e),g=t.labor.jobs.get(e)??[];g.length&&l(h,[g[0]],`worker`);let _=E4(e,r,g,m.covered).find(e=>e.attends);_&&l(h,o.filter(e=>e.kind===_.school),`student`,-1),l(h,s,`stop`,-1,void 0,K(e)),l(h,c,`social`,u%2?1:-1)}return i}var S8=new Map,C8=[[50,57,61,66,69,73],[45,57,64,68,71,76],[47,54,62,66,69,74],[43,55,59,62,66,71],[42,54,57,62,66,69],[43,55,59,62,69,74],[45,52,59,62,64,69],[50,57,61,64,66,69]];function w8(e,t,n,r,i,a){let o=t+7.5,s=n+7.5,c=new Cd(16,16,64,64).rotateX(-Math.PI/2).translate(o,0,s),l=new oc(new Float32Array(c.attributes.position.count*3),3);c.setAttribute(`color`,l);let u=new El(c,new lf({map:i,vertexColors:!0,roughness:1}));u.receiveShadow=!0,e.add(u);let d=new Cd(16,16,48,48).rotateX(-Math.PI/2).translate(o,0,s),f=[];for(let e=0;e<d.attributes.position.count;e++){let t=d.attributes.position.getX(e),n=d.attributes.position.getZ(e),i=Math.min(1,N(t,n,r)*.68),a=new U(`#1c829a`).lerp(new U(`#7adacc`),i**2).multiplyScalar(.97+.05*Math.sin(t*7+n*16));f.push(a.r,a.g,a.b)}d.setAttribute(`color`,new lc(f,3));let p=new El(d,new lf({vertexColors:!0,roughness:.27}));p.position.y=-.12,p.receiveShadow=!0,e.add(p);let m=new nd(new Cc,new _u({color:0xfffce0,transparent:!0,opacity:.24}));e.add(m);let h={trunk:new ud(.034,.068,1,6),pine:new dd(.48,1,9),ball:new pd(.5),rock:new pd(.5),wave:new cd,tuft:new dd(.5,1,4)},g=new lf({roughness:1}),_=[],v;return{clearLots:function(r,i){if(v!==i){v=i;let e=c.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getZ(t),o=ee(n,r,i);e.setY(t,o);let s=Math.sin(n*1.6+r*.8)*.14+Math.sin(r*2-n*.33)*.09+Math.cos(n*9+r*4)*.025+Math.sin(38*n+25*r)*.055,c=N(n,r,i),u=new U(`#78af63`).lerp(new U(`#bed67a`),.48+s*1.6).lerp(new U(`#8f9e53`),Math.max(o,0)*.34).lerp(new U(`#d6b781`),Math.max(0,Math.min(1,(1.99+s-c)*2.6)));a===3?u.lerp(new U(`#d3e3ef`),.84):a===2?u.lerp(new U(`#d7a05c`),.44):a===1&&u.lerp(new U(`#9fb850`),.26),l.setXYZ(t,u.r,u.g,u.b)}e.needsUpdate=l.needsUpdate=!0,c.computeVertexNormals(),c.computeBoundingSphere();let t=[],n=(e,n)=>t.push(e,te(e,n,i)+.018,n);for(let e=-8;e<8;e++)for(let t=-8;t<8;t+=.25){for(let r of[t,t+.25])n(o+e,s+r);for(let r of[t,t+.25])n(o+r,s+e)}m.geometry.dispose(),m.geometry=new Cc().setAttribute(`position`,new lc(t,3))}for(let t of _)e.remove(t),t.dispose();_.length=0;let u=new Map,d=1267,f=()=>(d=d*16807%0x7fffffff)/0x7fffffff;for(let e=t;e<t+16;e++)for(let t=n;t<n+16;t++){d=1+Math.floor(D(e,t,i.seed??1267)*0x7ffffffd);let n=A(e,t)||r.has(e+`,`+t)||e>=13&&e<=15&&t===1,o=e+f()*.43-.215,s=t+f()*.43-.215,c=ee(o,s,i);function l(e,t,r,i,a,o,s,c){let l=f()*6,d=.9+.2*f();n&&e!==`wave`||(u.has(e)||u.set(e,[]),u.get(e).push([new ha().makeRotationY(e===`wave`?0:l).scale(new V(a,o,s)).setPosition(t,r,i),new U(c).multiplyScalar(d)]))}if(c<-.12){for(let e=0;e<3;e++)l(`wave`,o+f()*.55-.3,-.114,s+f()*.6-.3,.08+f()*.27,.005,.009,`#ace8dc`);continue}if(N(o,s,i)<2.04){for(let e=0;e<4;e++){let t=o+f()*.36-.18,n=s+f()*.46-.23;l(`rock`,t,ee(t,n,i),n,.11+f()*.25,.08+f()*.2,.18+f()*.17,e%2?`#989582`:`#c1ae90`)}continue}let p=Math.sin(o*.86+s*.45)+Math.cos(s*1.05-o*.67);if(f()<(p>.54?.67:.075)&&Math.hypot(e,t)>2.5){let e=.67+f()*.64;if(l(`trunk`,o,c+.32*e,s,e,.85*e,e,`#76523b`),f()<.54)for(let t=0;t<5;t++){let n=(.91-t*.126)*e;l(`pine`,o,c+(.63+t*.225)*e,s,n,(.8-t*.052)*e,n,a===3&&t>=2?`#c2dce2`:[`#245744`,`#296745`,`#327750`,`#458950`,`#61a05a`][t])}else{let t=[[`#85af51`,`#8abc5b`,`#ffadbb`,`#b1bc48`,`#f4baba`,`#629b49`],[`#508a43`,`#629d47`,`#3c8741`,`#9bbd38`,`#539245`,`#82aa46`],[`#ba4e26`,`#ed9d34`,`#dc7033`,`#cd5033`,`#eaaa44`,`#ac4628`],[`#bcd6e1`,`#d8ebfa`,`#a8c7c9`,`#bedadf`,`#adcbd2`,`#d7e7e9`]][a][Math.floor(f()*6)];for(let n=0;n<6;n++){let r=n*1.257,i=n===5?0:.244*e;l(`ball`,o+Math.sin(r)*i,c+(n===5?1.22:.85+.19*f())*e,s+Math.cos(r)*i,.71*e,.79*e,.7*e,t)}}}else if(f()<.42)for(let e=0;e<6;e++){let t=o+f()*.33,n=s+f()*.3;l(`tuft`,t,ee(t,n,i)+.045,n,.04,.12+f()*.07,.054,e===1?`#ffecc0`:`#62913d`)}}for(let[t,n]of u){let r=new uu(h[t],g,n.length);n.forEach(([e,t],n)=>{r.setMatrixAt(n,e),r.setColorAt(n,t)}),r.castShadow=t!==`wave`&&t!==`tuft`,r.receiveShadow=!0,e.add(r),_.push(r)}},grid:m,dispose(){e.remove(u,p,m,..._);for(let e of _)e.dispose();for(let e of[c,d,m.geometry,...Object.values(h)])e.dispose();for(let e of[u.material,p.material,m.material,g])e.dispose()}}}var T8={chatButton:`M4 4H20V16H11L5 21V16H4Z M8 9H16M8 12H13`,help:`M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9C9 5 16 6 15 10Q15 11 12 13V14M12 17v.1`,left:`M3 4V10H9M3 10A9 9 0 1 1 5 18`,right:`M21 4V10H15M21 10A9 9 0 1 0 19 18`,minus:`M5 12H19`,plus:`M5 12H19M12 5V19`,home:`M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 1V6M12 18V23M1 12H6M18 12H23M12 11V13`};function E8(e){return`<button id="${e}" title="${ma[e]}" aria-label="${ma[e]}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${T8[e]}"/></svg>${e===`chatButton`?`<span>`+ma.chatButton+`</span><b id=badge hidden></b>`:``}</button>`}document.body.innerHTML=`<header><svg width="54" height="54" viewBox="0 0 54 54"><clipPath id="disc"><circle cx="27" cy="27" r="27"/></clipPath><g clip-path="url(#disc)"><rect width="54" height="54" fill="#a5e3db"/><circle cx="35" cy="16" r="9" fill="#ffcf52"/><path d="M0 18Q21 18 54 49V54H0" fill="#78b54e"/><path d="M0 52Q28 23 54 24V54H0" fill="#267555"/><path d="M16 54Q44 41 30 34Q57 42 29 55" fill="#fffbee"/><path d="M14 10L5 28H10L4 36H24L18 28H23Z" fill="#195b46"/></g></svg><div><strong>${ma.title}</strong><small>${ma.region}</small></div></header><aside><button id="audio"></button>${E8(`chatButton`)}<i></i>${E8(`help`)}</aside><output></output><nav>${E8(`left`)}${E8(`right`)}<i></i>${E8(`home`)}<i></i>${E8(`minus`)}${E8(`plus`)}</nav><dialog>${ma.help}<p>${navigator.maxTouchPoints?ma.mobile:ma.desktop}</p><button>${ma.close}</button></dialog>`;var ex=`medium`;try{let e=localStorage.getItem(`quality`);e&&Object.hasOwn(db,e)&&(ex=e)}catch{}var tx=new uv({antialias:!0}),nx=tx.domElement;document.body.append(nx),tx.shadowMap.enabled=!!db[ex].shadow,tx.shadowMap.autoUpdate=!1,tx.shadowMap.needsUpdate=!0,tx.shadowMap.type=1;var rx=new t,ix=new yp(-1,1,1,-1,.1,160);rx.background=new U(`#a6dedb`);var ax=new xp(0xffecc8,2.15);ax.position.set(-23,34,10),rx.add(ax.target),ax.castShadow=!0,Object.assign(ax.shadow.camera,{left:-31,right:31,bottom:-31,top:31,far:100}),ax.shadow.mapSize.setScalar(db[ex].shadow||1024),ax.shadow.normalBias=.025;var ox=new op(0xfffaff,0xf4ded9,1.65);rx.add(ox,ax);var sx=function(e){let t=new uu(new cd,new lf,1200),n=new uu(new cd,new cl({transparent:!0,opacity:.82,depthWrite:!1}),480),r=new uu(new wd(.065,7,4),new cl({color:`#fff7bf`}),140),i=new uu(new ld(.43,16).rotateX(-Math.PI/2),new cl({color:`#ffcf62`,transparent:!0,blending:2,depthWrite:!1}),140);for(let a of[t,n,r,i])e.add(a),a.frustumCulled=!1,a.count=0;let a=new ha,o=new U,s=new V,c=new Ta;function l(e,n,r,i,l,u,d,f=0,p=0,m=t){m.count>=m.instanceMatrix.count||(a.makeRotationFromEuler(c.set(0,f,p,`YXZ`)).scale(s.set(i,l,u)).setPosition(e,n,r),m.setMatrixAt(m.count,a),m.setColorAt(m.count++,o.set(d)))}let u=Array.from({length:480},(e,t)=>[D(t,1,111),D(t,2,124),D(t,4,143),D(t,7,598)]),d=[],f=[];return{update:function(e,o,s,c,p,m,h,g){let _=e/1e3,v=m===`low`,y=o.night;t.count=n.count=r.count=i.count=0,i.material.opacity=y*.36;for(let e of d){if(Math.abs(e.x-s.x)>h||Math.abs(e.z-s.z)>h)continue;if(r.count>=(v?26:135))break;let{x:t,z:n}=e,o=te(t,n,c),u=`decor`in e,d=o+(u?1.06:.606);u||(l(t,o+.332,n,.025,.59,.025,`#335356`),l(t,d+.079,n,.14,.034,.14,`#224147`),l(t,d-.066,n,.114,.027,.114,`#224147`)),r.setMatrixAt(r.count++,a.makeScale(u?1.8:.84,u?1.9:1,u?1.8:.84).setPosition(t,d,n)),y>.02&&i.setMatrixAt(i.count++,a.makeTranslation(t,o+.101,n))}if(o.weather!==`clear`){let e=o.weather===`rain`,t=o.weather===`leaves`,r=we[m]/(t?3:1);for(let i=0;i<r;i++){let[r,a,o,c]=u[i],d=1-(_*(e?1.42:t?.205:.237)+o)%1,f=s.x+(r-.5)*h*2+(e?d*.75:Math.sin(_+c*20)*.38),p=s.z+(a-.5)*h*2;l(f,d*6,p,t?.085:e?.014:.045,e?.21:t?.039:.045,t?.062:e?.014:.045,t?i%2?`#ed8432`:`#ffbe49`:e?`#b9e5fa`:`#ffffff`,t?_+c*10:0,t?_*3+c*10:-.14,n)}}if(!v&&o.season!==1){let e=0;for(let t of f){if(Math.abs(t.x-s.x)>h||Math.abs(t.z-s.z)>h||g?.has(K(t)))continue;if(++e>12)break;let n=t.turn*Math.PI/2,r=t.x-.19*Math.cos(n)-.134*Math.sin(n),i=t.z+.19*Math.sin(n)-.134*Math.cos(n),a=te(t.x,t.z,c);for(let e=0;e<3;e++){let n=(_*.47+e/3+D(t.x,t.z,48))%1,o=.08*(1-n)+.015;l(r+n*.28,a+.81+(t.level>1?.335:0)+n*.8,i,o,o,o,`#e1ddd3`,_+e,n)}}}if(o.weather!==`rain`&&y<.7)for(let e=0;e<(v?2:6);e++){let t=s.x+Math.sin(_*.11)*h*.62+e%3*.65-2,n=s.z+Math.cos(_*.13)*h*.42+Math.abs(e-2)*.43-3,r=3.5+Math.sin(_*.76+e)*.12;for(let i of[-1,1])l(t+i*.095,r,n,.206,.028,.054,`#394755`,0,i*(.24+.53*Math.sin(_*6+e)))}for(let e=0;e<(v?1:2);e++){let t=_*.51+e*15+2,n=t+30*Math.round((s.z-t)/30),r=Te(s.x,n,c.seed);if(!r.wet||Math.abs(r.x-s.x)>h||p[K({x:Math.round(r.x),z:Math.round(n)})]?.kind===`bridge`)continue;let i=(e,t,i,a,o,s)=>l(r.x+e*Math.cos(r.yaw),t-.12+.014*Math.sin(2*_),n-e*Math.sin(r.yaw),i,a,o,s,r.yaw);i(0,.051,.84,.144,.344,e?`#235981`:`#c55139`),i(.425,.068,.105,.113,.206,`#f3c27b`),i(0,.145,.804,.048,.362,`#fff6d4`),i(-.058,.235,.438,.153,.27,`#37697d`),i(-.058,.331,.494,.047,.302,`#ffecba`),i(-.189,.43,.064,.184,.067,`#bb4434`);for(let e=0;e<4;e++)i(-.52-e*.15,.02,.08,.018,.312+e*.117,`#c3f1e8`)}for(let e of[t,n,r,i])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)},reset:function(e){d=[],f=[];for(let t of Object.values(e)){if(t.decor===`lamp`&&d.push(t),t.kind===`house`&&f.push(t),t.kind!==`road`||t.trace||t.circle||t.deck||t.road===`cycle`||t.road===`walkway`||(t.x+t.z)%3!=0)continue;let n=xy(e,t);if(n.length!==2||n[0].x!==n[1].x&&n[0].z!==n[1].z)continue;let r=I[t.road??`street`].width/2+.025;d.push({x:t.x+(n[0].x===t.x?r:0),z:t.z+(n[0].z===t.z?r:0)})}}}}(rx),cx=`auto`,lx=performance.now(),ux=-1,dx=-1e3,fx=new U(`#a6dedb`),px=new U(`#ecb288`),mx=new U(`#344774`);function hx(e){ux!==J.day&&(ux=J.day,lx=e);let t=R(J.day,J.seed??0,Math.max(0,(e-lx)/(P.daySeconds*1e3)),cx),n=t.weather===`rain`;Sx(t.season);let r=Z(`skyBadge`);if(r){let e=t.night>.55?`🌙`:n?`🌧️`:t.weather===`snow`?`🌨️`:t.weather===`leaves`?`🍂`:`☀️`;r.textContent!==e&&(r.textContent=e),r.title=S.seasons[t.season]}let i=t.night;ax.intensity=(n?1.13:2.15)*(1-.87*i),ox.intensity=1.65-i*.83,ox.color.set(`#fffaff`).lerp(mx,i*.64),ax.color.set(`#ffecc8`).lerp(px,t.dusk).lerp(mx,i),rx.background.copy(fx).lerp(px,t.dusk).lerp(mx,i),S6.emissiveIntensity=i*1.27,gx.update(e,n,i);let a=Math.min(40,Math.hypot(innerWidth,innerHeight/.7474)/(2*Tx.scale*Math.max(innerWidth/23,innerHeight/16,Math.min(innerWidth,innerHeight)/12)));sx.update(_x.matches?0:e,t,Tx,l6(J),J.board,ex,a,i5.stages),e-dx>480&&(dx=e,p5.environment(function(e,t,n){let r=Math.max(0,1-N(n.x,n.z,t)/7),i=0;for(let t=-4;t<=4;t++)for(let r=-4;r<=4;r++){let a=e[Math.round(n.x)+t+`,`+(Math.round(n.z)+r)];a&&(a.kind===`road`||F(a.kind))&&(i+=1/(1+Math.abs(t)+Math.abs(r)))}let a=Math.min(1,i/6);return{town:a,water:r,nature:(1-a)*(1-r*.65)}}(J.board,l6(J),Tx),n,i))}var gx=function(e){let t=o2({}),n=function(e){let t=new cd,n=new lf,r,i=new ha,a=new ha,o=new U;function s(e,t,n,s,c,l,u){a.makeScale(s,c,l).setPosition(e,t,n).premultiply(i),r.setMatrixAt(r.count,a),r.setColorAt(r.count++,o.set(u))}return{reset:function(i){r&&r.instanceMatrix.count>=i*60||(r&&(e.remove(r),r.dispose()),r=new uu(t,n,Math.max(1,i*60)),r.frustumCulled=!1,r.count=0,e.add(r))},update:function(e,t){r.count=0;for(let n of e){let e=n.track===`tram`,r=e?`#129781`:`#c54532`,o=e?.436:.556,c=e||n.path.length===2?[-.5,.5]:[-1,0,1];for(let e of c){let l=n.path.length/2,u=n.index+n.progress,d=(c.length-1)*(o+.04)/2,f=u<=l?u:n.path.length-u,p=(l===1?d+f*(1-2*d):f<1?d+f*(1-d):f>l-1?l-d-(l-f)*(1-d):f)+e*(o+.04)-u,m=c2(n,p),h=c2(n,Math.max(-u,p-.21)),g=c2(n,Math.min(l-u,p+.21)),_=e=>by(e.x,e.z,t);i.makeRotationY(-Math.atan2(g.z-h.z,g.x-h.x)).multiply(a.makeRotationZ(Math.atan2(_(g)-_(h),Math.hypot(g.x-h.x,g.z-h.z)))).setPosition(m.x,_(m)+.04,m.z),s(0,.055,0,o-.05,.082,.234,u2),s(0,.146,0,o,.14,.283,r),s(0,.264,0,o-.01,.116,.275,d2),s(0,.34,0,o,.056,.302,l2),s(0,.389,0,.206,.041,.16,u2);for(let e of[-1,1]){for(let t of[-1,0,1])s(t*o*.275,.259,e*.14,.024,.135,.01,l2);s(.122,.18,e*.143,.071,.238,.012,d2),s(e*o*.5,.15,.087,.012,.043,.048,`#fff4ab`),s(e*o*.5,.15,-.087,.012,.043,.048,`#fff4ab`)}}}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}}(e),r=function(e){let t=new yo;e.add(t);let n=new cd,r=new lf({color:2441284}),i=new cl,a,o=-1,s=[],c=[0xff3933,0xffc334,3342228].map(e=>new U(e)),l=new U(1057571);return{reset:function(e,c){for(let e of t.children)e.dispose();t.clear(),s.length=0,o=-1;let l=new uu(n,r,e.size*8);a=new uu(n,i,e.size*12),l.count=a.count=0,t.add(l,a);for(let[t,n]of e)for(let e of n){s.push([e,t]);let n=e.x-t.x,r=e.z-t.z,i=I[e.road??`street`].width/2+.035,o=t.x+n*.538+r*i,u=t.z+r*.538-n*i,d=by(o,u,c),f=(e,t,n,r,i)=>e.setMatrixAt(e.count++,new ha().makeScale(n,r,i).setPosition(o,d+t,u));f(l,.17,.024,.39,.024),f(l,.41,n?.058:.103,.215,r?.058:.103);for(let e=0;e<3;e++)f(a,.475-e*.065,n?.067:.056,.048,r?.067:.056)}},update:function(e){let t=Math.floor(e/100);o!==t&&s.length&&(o=t,s.forEach(([t,n],r)=>{let i=m2(t,n,e);c.forEach((e,t)=>a.setColorAt(r*3+t,t===i?e:l))}),a.instanceColor.needsUpdate=!0)}}}(e),i=new Map,a=new WeakMap,o=new uu(new cd,new lf,2800);o.frustumCulled=!1,o.count=0,e.add(o);let s=y2({}),c=b2([]),l=new Set,u=[],d={},f=[],p=new ha,m=new ha,h=new U,g=new WeakMap,_=[],v=0,y=-1,b=0;function x(e,t,n,r,i,a,s,c=0){b>=o.instanceMatrix.count||(m.makeRotationZ(c).scale(new V(r,i,a)).setPosition(e,t,n).premultiply(p),o.setMatrixAt(b,m),o.setColorAt(b++,h.set(s)))}let S=new uu(new dd(.172,.102,8),new lf({side:2}),160),C=new uu(new Cd(1,1).rotateX(-Math.PI/2),new cl({color:`#ffe695`,transparent:!0,depthWrite:!1,blending:2}),320);for(let t of[S,C])t.frustumCulled=!1,t.count=0,e.add(t);function w(e){x(0,.064,0,.378,.082,.171,e),x(-.021,.129,0,.217,.069,.153,`#2f444e`),x(-.022,.168,0,.19,.016,.154,e);for(let e of[-1,1]){for(let t of[-1,1])x(.115*t,.039,e*.083,.069,.068,.022,`#242932`);C.material.opacity>.01&&C.count<320&&(m.makeScale(.335,1,.081).setPosition(.36,.042,.052*e).premultiply(p),C.setMatrixAt(C.count++,m)),x(.19,.071,.052*e,.01,.027,.04,`#fff4b4`),x(-.19,.071,.052*e,.01,.024,.046,`#a51619`)}}let T=new uu(new Td(.051,.008,5,14),new lf({color:`#273440`}),32);T.count=0,T.frustumCulled=!1,e.add(T);function E(e,t){let n=`#ffc05a`;function r(e,t,n,r,i,a,o){x((e+n)/2,(t+r)/2,i,Math.hypot(n-e,r-t),a,a,o,Math.atan2(r-t,n-e))}for(let e of[-1,1]){let i=.096*e;T.setMatrixAt(T.count++,m.makeRotationZ(t).setPosition(i,.059,0).premultiply(p)),x(i,.059,0,.091,.004,.004,`#d8e9df`,t),x(i,.059,0,.091,.004,.004,`#d8e9df`,t+Math.PI/2),r(i,.059,-.013,.062,0,.01,n)}r(-.096,.059,-.036,.143,0,.011,n),r(-.036,.143,-.013,.062,0,.011,n),r(-.036,.129,.067,.132,0,.012,n),r(.096,.059,.063,.176,0,.012,`#344554`),x(.063,.176,0,.021,.013,.096,`#344554`),x(-.034,.146,0,.054,.013,.036,`#4b4143`),x(-.014,.199,0,.069,.113,.082,e,-.34),x(.015,.274,0,.063,.064,.06,`#ffcf98`),x(.014,.303,0,.087,.036,.076,`#fce6ae`);for(let n of[-1,1]){let i=-.01+n*.031*Math.cos(t),a=.071+n*.031*Math.sin(t),o=.021+(a-.071)*.55,s=.125+n*.016*Math.sin(t);r(-.034,.165,o,s,.027*n,.027,`#354868`),r(o,s,i,a,.027*n,.021,`#354868`),x(i+.008,a,.027*n,.035,.013,.023,`#fff6e5`),r(.008,.226,.063,.176,.038*n,.02,e)}}let D=0;return{reset:function(e,a,o,p){let m=o2(e);for(let e of m.routes){let n=t.routes.find(t=>t.track===e.track&&K(e.path[0])===K(t.path[0]));n&&n.path.length===e.path.length&&n.path.every((t,n)=>K(t)===K(e.path[n]))&&(e.index=n.index,e.progress=n.progress,e.wait=n.wait)}t=m,n.reset(t.routes.length),s=y2(e);let h=b2(s);for(let e of h){let t=c.find(t=>t.line.id===e.line.id);t&&t.line.calls.size===e.line.calls.size&&t.line.path.length===e.line.path.length&&t.line.path.every((t,n)=>K(t)===K(e.line.path[n]))&&[...t.line.calls].every(([t,n])=>e.line.calls.has(t)&&K(e.line.calls.get(t))===K(n))&&Object.assign(e,{index:t.index,t:t.t,dwell:t.dwell,onboard:t.onboard,waiting:t.waiting})}c=h,y!==p&&l.clear(),_=o;for(let e of _)e.house&&!g.has(e.house)&&g.set(e.house,performance.now());y!==p&&(v=performance.now(),y=p),d=e,f=a;let b=ey(e),x=ey(e,!0),S=Object.values(e).filter(t=>t.kind===`road`&&b.has(K(t))&&xy(e,t).length).sort((e,t)=>e.x*e.x+e.z*e.z-t.x*t.x-t.z*t.z);i=function(e,t){let n=new Map;for(let r of t){if(r.kind!==`road`||r.circle||r.trace||r.deck||ue(r.road))continue;let t=xy(e,r).filter(e=>!ue(e.road));if(t.length<3||t.some(e=>e.deck||e.trace||e.circle||Math.abs(e.x-r.x)+Math.abs(e.z-r.z)!==1))continue;let i=t.filter(t=>Cy(e,t).includes(r));i.some(e=>e.x===r.x)&&i.some(e=>e.z===r.z)&&n.set(r,i)}return n}(e,S),r.reset(i,a),u=[];for(let e of[!1,!0]){let t=0;for(let n of S){if(!e&&!x.has(K(n)))continue;let r=e?xy(d,n):Cy(d,n);if(!(!r.length||t++%(e?2:4))&&(u.push({from:n,to:r[0],walk:e,t:.16+t%4*.15,side:t%3==1?1:-1,style:t}),u.length>=(e?64:24)))break}}let C=0;for(let t of S){if(t.road!==`cycle`)continue;let n=Sy(e,t);if(!(!n.length||C++%4)&&(u.push({from:t,to:n[0],bike:!0,walk:!1,style:C,side:1,t:.27}),C>=61))break}},update:function(e,s=!1,y=0){S.count=C.count=0,C.material.opacity=y*.48;let O=Math.max(0,Math.min(.18,(e-D)/1e3));D=e,r.update(e);for(let e of t.routes)s2(e,O);n.update(t.routes,f),b=0,T.count=0;let k=Math.min(1,Math.max(0,(e-v)/(P.daySeconds*1e3))),A=[];for(let t of c){x2(t,O,e,i);let{path:n}=t.line;A.push({bus:t,kind:`stop`,from:n[t.index],to:n[(t.index+1)%n.length],walk:!1,style:0,side:1,t:t.t})}_.forEach((t,n)=>{let{path:r,kind:o,side:s,house:u,station:d}=t,f=o===`social`,p=o===`truck`,m=(f?.61:0)+n%5*.018,h=p&&u?(e-g.get(u))/Math.min(14e3,r.length*800):(k-m)/(f?.21:o===`stop`?.19:.33);if(p&&u&&i.size){let t=r.length-1,n=a.get(u)??0,o=Math.min(t-1,Math.floor(n));if(n>=t)return;let s=o+h2(r[o],r[o+1],n-o,Math.min(.3,O*t/Math.min(14,r.length*.8)),e,i);a.set(u,s),h=s/t}if(d&&h>=1){let e=c.find(e=>e.line.id===d.bus);if(e){let r=t.rider??String(n);if(!l.has(r)){let t=K(d);e.waiting.set(t,Math.min(18,(e.waiting.get(t)??0)+1)),l.add(r)}return}}if(h<0||h>(p?1:o===`stop`?2.5:1.4))return;let _=r.length-1,v=Math.min(1,h)*_,y=Math.min(_-1,Math.floor(v));A.push({from:r[y],to:r[y+1],walk:!p,style:n,side:s,kind:o,t:v-y,waiting:h>=1})});for(let t of[...u,...A]){let{walk:n,style:r,bike:a}=t;if(t.kind||(t.t=h2(t.from,t.to,t.t,O*(a?.72:n?.31:.99+r%4*.11)/Math.max(.5,ny(ty(t.from),ty(t.to))),e,n||a?S8:i)),!t.kind&&t.t>=1){let e=t.to,r=a?Sy(d,e,t.from):n?xy(d,e):Cy(d,e),i=r.filter(e=>e!==t.from);if(r.length===0){if(a){t.to=t.from,t.from=e,--t.t;continue}let n=Object.values(d).find(e=>e.x===20&&e.z===-1);if(!n)continue;t.from=n,t.to=d[`19,-1`],t.t=0}else t.from=e,t.to=i.length?i[Math.floor(Math.random()*i.length)]:r[0],--t.t}let{from:o,to:c,t:l}=t,u=wy(d,o,c,l),{dx:g,dz:_}=u,v=I[o.road??`street`],y=a?.112:n?t.side*(o.kind===`bridge`?.316:o.road===`walkway`?.095:o.road===`cycle`?.238:v.width/2+.024):v.one?v.lanes===1?0:t.side*.14:o.road===`median`||c.road===`median`?.18:.13,b=t.waiting||a||o.road===`median`||c.road===`median`?1:Math.min(1,.48+Math.min(l,1-l)*3),C=u.x-_*y*b,T=u.z+g*y*b,D=o.deck??c.deck,k=(e,t)=>D?dy(D,e,t,f)+.057:by(e,t,f),A=k(C,T)+(n?.021:0)+(o.kind===`bridge`||c.kind===`bridge`?.025:0),j=Math.atan2(k(C+g*.15,T+_*.15)-k(C-g*.15,T-_*.15),.3);p.makeRotationY(-Math.atan2(_,g)).multiply(new ha().makeRotationZ(j)).setPosition(C,A,T);let M=[`#ef9a38`,`#d34c38`,`#5383ad`,`#fff3d5`,`#438576`,`#9c6789`][r%6];if(t.bus){let e=t.bus,n=e.line.color;x(0,.12,0,.59,.16,.204,n),x(0,.225,0,.574,.108,.197,`#203a4a`),x(0,.29,0,.59,.033,.21,`#fff3cf`),x(-.09,.316,0,.195,.026,.136,n),x(.29,.237,0,.012,.033,.119,`#ffce57`);for(let t of[-1,1]){for(let e of[-.19,.19])x(e,.052,t*.095,.089,.098,.039,`#263238`),x(e,.052,t*.118,.044,.043,.01,`#d5e0df`);for(let r=0;r<6;r++)x(-.22+r*.084,.224,t*.1,.013,.108,.01,n),r<e.onboard&&x(-.182+r*.084,.218,t*.102,.041,.046,.01,`#ffd3a6`);x(.218,.159,t*.103,.071,.217,.012,`#203a4a`),x(.295,.099,t*.067,.01,.04,.038,`#fff9bd`)}}else if(a)E(M,e*.013+r);else if(n){t.kind===`student`&&(p.scale(new V(.81,.81,.81)),x(-.04,.14,0,.046,.09,.084,`#eeac37`)),s&&S.count<160&&(x(.055,.252,.044,.01,.238,.01,`#493e3d`),m.makeTranslation(.054,.361,.044).premultiply(p),S.setMatrixAt(S.count,m),S.setColorAt(S.count++,h.set([`#f56c4b`,`#ffbf32`,`#25a1bb`,`#9055b4`][r%4])));let n=t.waiting?0:Math.sin(e*.008+r)*.48;x(0,.132,0,.055,.087,.078,M),x(0,.201,0,.057,.061,.056,`#e2a276`),x(-.008,.23,0,.068,.026,.064,`#573928`);for(let e of[-1,1])x(0,.056,.019*e,.027,.096,.029,`#334558`,e*n),x(0,.132,.05*e,.023,.076,.02,M,-e*n)}else w(M),t.kind===`truck`&&(x(-.065,.175,0,.29,.226,.207,`#ffedcc`),x(-.065,.19,0,.293,.048,.21,`#398770`),x(.143,.14,0,.13,.087,.18,`#388877`))}for(let e of c)for(let t of e.line.stations){let n=_2(d,t,t.turn),r=Math.min(4,e.waiting.get(K(t))??0);for(let i=0;i<r;i++){let r=i*.136-.21,a=n.x-t.x,o=n.z-t.z,s=t.x+a*.32+o*r,c=t.z+o*.32-a*r;p.makeTranslation(s,by(s,c,f),c),x(0,.1,0,.069,.19,.065,i%2?`#efaa46`:e.line.color),x(0,.225,0,.064,.066,.067,`#ffca98`)}}(function(e,t){y8.forEach((n,r)=>{let i=r<2?24:1;for(let a=0;a<i;a++){let o=(e*.001*(r<2?2.6:1.6)/n.getLength()+(a+.23+r*.17)/i)%1,s=b8(r,o),c=b8(r,Math.min(1,o+.002)).sub(b8(r,Math.max(0,o-.002))).normalize();r<2&&(s.x+=a%2?.21:-.21),t(s,c,r*3+a)}})})(e,(e,t,n)=>{p.makeRotationY(-Math.atan2(t.z,t.x)).multiply(new ha().makeRotationZ(Math.asin(t.y))).setPosition(e),w([`#e75539`,`#ffeabf`,`#5992a6`,`#ece5d1`,`#e2a443`][n%5])}),S.count&&(S.instanceMatrix.needsUpdate=!0,S.instanceColor.needsUpdate=!0),C.count&&(C.instanceMatrix.needsUpdate=!0),T.instanceMatrix.needsUpdate=!0,o.count=b,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)},rail:()=>t,buses:()=>c,routes:()=>s}}(rx);(function(e){let t=[],n=[];function r(e,r,i,a,o,s=!1,c=0){let l=new U(o),u=e<2?768:112,d=[];for(let o=0;o<=u;o++){let f=o/u,p=b8(e,f),m=y8[e].getTangentAt(f),h=[-1,1].map(e=>{let t=r+e*i/2;return p.clone().add(new V(-m.z*t,a-(e===1?c:0),m.x*t))}),g=e<2&&r>0&&Math.abs(p.z+.5)>(e?6.5:5.5)&&Math.abs(p.z+.5)<(e?10.5:9.5),_=e>=2&&(e%2?f>.69:f<.31);if(o&&!(e>=4&&(a>.05||c>0)&&p.y<.18)&&!(g&&c)&&!(_&&r<0&&a>0)&&(!(s||g)||o%4<2))for(let e of[d[0],d[1],h[0],h[0],d[1],h[1]])t.push(e.x,e.y,e.z),n.push(l.r,l.g,l.b);d=h}}y8.forEach((e,t)=>{let n=t<2?.96:.32;r(t,0,n,0,`#505862`);for(let e of[-1,1])r(t,e*(n/2-.035),.018,.006,`#fff6df`),r(t,e*n/2,0,.002,`#9b9588`,!1,.115),t>=4&&(r(t,e*n/2,0,.067,`#cfcabd`,!1,.07),r(t,e*n/2,.033,.067,`#efe8d5`));t<2&&r(t,0,.016,.006,`#fffdf0`,!0)});let i=new Cc;i.setAttribute(`position`,new lc(t,3)),i.setAttribute(`color`,new lc(n,3)),i.computeVertexNormals();let a=new El(i,new lf({side:2,vertexColors:!0,flatShading:!0}));a.castShadow=a.receiveShadow=!0,e.add(a);let o=new uu(new cd,new lf({color:`#b8b1a2`}),2);for(let e=0;e<2;e++){let t=y8[4+e].getPoint(e?.2:.8);o.setMatrixAt(e,new ha().makeScale(.15,t.y,.19).setPosition(t.x,t.y/2,t.z))}e.add(o)})(rx);var _x=matchMedia(`(prefers-reduced-motion: reduce)`),vx=0,{focus:yx,clearLots:bx,setGrid:xx,setSeason:Sx}=function(e){let t=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#ebebeb`,t.fillRect(0,0,512,512);let n=345,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<47e3;e++)t.fillStyle=e%2?`#67593c22`:`#fffece51`,t.fillRect(r()*512,r()*512,.6+r()*1.7,1+r()*3);let i=new id(e);return i.wrapS=i.wrapT=tt,i.repeat.set(3,3),i}(),n=new Map,r=new Set,i=[],a=e=>Math.floor((e+.5)/16)*16,o=!0,s=0;return{clearLots:function(e,t){if(i!==t){for(let e of n.values())e.dispose();n.clear()}else{let i=new Set;for(let t of new Set([...r,...e]))r.has(t)!==e.has(t)&&i.add(t.split(`,`).map(Number).map(a).join(`,`));for(let r of i)n.get(r)?.clearLots(e,t)}i=t,r=e},focus:function(c,l,u,d,f){let p=Math.abs(Math.cos(f)),m=Math.abs(Math.sin(f)),h=p*u+m*d/.747+3,g=m*u+p*d/.747+3,_=new Set,v=!1;for(let u=a(c-h);u<=a(c+h);u+=16)for(let c=a(l-g);c<=a(l+g);c+=16){let a=u+`,`+c;if(_.add(a),n.has(a))continue;let l=w8(e,u,c,i,t,s);l.grid.visible=o,l.clearLots(r,i),n.set(a,l),v=!0}for(let[e,t]of n)_.has(e)||(t.dispose(),n.delete(e));return v},setSeason(e){if(e!==s){s=e;for(let e of n.values())e.dispose();n.clear()}},setGrid(e){o=e;for(let t of n.values())t.grid.visible=e}}}(rx),Cx=new El(new cd(1,.045,1),new cl({color:0xfff5a1,transparent:!0,opacity:.8}));rx.add(Cx);var wx={...re,x:16.7,z:-.5,angle:-Math.PI/2,scale:.65},Tx={...re,x:-5},Ex=1,e5=!0;function t5(e){Tx=ie(Tx,e,r6(J),l6(J)),e5=!0}var n5=document.querySelector(`output`),r5=function(e,t,n){let r=document.createElement(`dialog`);r.id=`nameEditor`,document.body.append(r);let a=document.createElement(`button`);a.id=`rename`;let o=document.createElement(`b`),s=document.createElement(`div`),c=document.createElement(`div`);c.append(o,s);let l;return a.onclick=()=>{if(!l)return;let e=t().board,a=e[K(l)];if(!a)return;let o=_4(e,a),s=o[0];r.innerHTML=`<form><div class="heading"><label for="placeName">${a.kind===`road`?i.road:W[a.kind]}</label><button type="button" id="dismiss" aria-label="${W.cancel}">×</button></div><div class="directions"></div><input id="placeName" autocomplete="off" maxlength="40" placeholder="${i.examples[a.kind]}"><div class="nameActions"><button id="erase" type="button">${i.clear}</button><button id="saveName">${i.save}</button></div></form>`;let c=r.querySelector(`input`),u=r.querySelector(`#erase`),d=r.querySelector(`#saveName`);function f(){let e=h4(c.value);c.setCustomValidity(e===null?i.invalid:``),d.disabled=!e||e===a.names?.[s]}function p(e){s=e,c.value=a.names?.[s]??``,u.hidden=!c.value,r.querySelectorAll(`.directions button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.axis===s))),f()}if(a.kind===`road`)for(let t of o){if(t===`place`)continue;let n=document.createElement(`button`);n.type=`button`,n.dataset.axis=t,n.textContent=i[t]+` · `+v4(e,a,t).length,n.onclick=()=>p(t),r.querySelector(`.directions`).append(n)}function m(e){n({type:`rename`,at:{x:a.x,z:a.z},axis:s,name:e}),r.close()}c.oninput=f,u.onclick=()=>m(``),r.querySelector(`#dismiss`).onclick=()=>r.close(),r.querySelector(`form`).onsubmit=e=>{e.preventDefault(),d.disabled||m(c.value)},p(s),r.showModal(),c.focus(),c.select()},{modal:r,display:function(t,n){if(l=n,e.classList.toggle(`editable`,!!n),!n){(e.contains(a)||e.value!==t)&&(e.value=t);return}let r=Object.values(n.names??{}).join(` · `);e.contains(a)||e.replaceChildren(c,a),o.textContent=r,o.hidden=!r,s.textContent=t,a.textContent=`✎ `+(r?i.edit:i.add)}}}(n5,()=>J,aS),i5=function(e){let t=new Map,n=[],r=new Map,i={},a=[],o=!1,s=new Set,c=new Map,l=new Map,u=new Map;return{reset:function(e,n,o){for(let[e,t]of o)pb(t.happy)!==pb(u.get(e)?.happy??0)&&s.add(fb(e.x)+`,`+fb(e.z));if(u=o,r.clear(),a!==n)for(let e of t.keys())s.add(e);for(let t of[...Object.values(e),...hy(e).values()]){let e=fb(t.x)+`,`+fb(t.z);r.has(e)||r.set(e,[]),r.get(e).push(t)}for(let n of new Set([...Object.keys(i),...Object.keys(e)])){let r=i[n],a=e[n];if(r===a)continue;let o=r??a;if(r?.span||a?.span||hy(e).has(n)||hy(i).has(n)||r?.kind===`bridge`||a?.kind===`bridge`){for(let e of t.keys())s.add(e);break}for(let e=fb(o.x-1);e<=fb(o.x+1);e++)for(let t=fb(o.z-1);t<=fb(o.z+1);t++)s.add(e+`,`+t)}i=e,a=n},display:function(c,d){let f=new Set(c.regions().filter(e=>r.has(e))),p=!1;for(let[e,r]of t)f.has(e)||(r({}),t.delete(e),n.push(r),p=!0);for(let c of f){let f=t.get(c);(!f||o!==d||s.has(c))&&(f||(f=n.pop()??tb(e),t.set(c,f)),f(i,r.get(c),!1,a,d,u,l),p=!0)}return o=d,s.clear(),p},track:function(e,n,r){if(e){for(let t of c.keys())e[t]?.kind!==n[t]?.kind&&(c.delete(t),l.delete(t));for(let[t,i]of Object.entries(n))!e[t]&&et(i.kind)&&(l.set(t,1),c.set(t,r))}else{c.clear(),l.clear();for(let e of t.keys())s.add(e)}},progress:function(e,t,n){let r=!1;for(let[a,o]of c){let u=n?0:Ee(e-o,t);if(u===l.get(a))continue;u?l.set(a,u):(c.delete(a),l.delete(a));let d=i[a];d&&s.add(fb(d.x)+`,`+fb(d.z)),r=!0}return r},stages:l}}(rx),a5=tb(rx,!0),J=s6(),Y=`move`,o5=0,s5=null,X=null,c5=!1,l5=``,u5,d5,f5={move:`<path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/>`,road:`<path d="M7 3L3 21M17 3l4 18M12 4v3m0 4v3m0 4v3"/>`,catalog:`<path d="M2 21h20M4 21V9h7v12m0-16h9v16M7 13v1m8-5h1m-1 4h1m-1 4h1"/>`,decor:`<path d="M12 22V12M12 17C2 17 3 10 3 10Q12 9 12 17M12 13Q11 2 21 2Q22 13 12 13"/>`,remove:`<path d="M3 6h18M9 6V3h6v3M5 6l2 15h10l2-15M10 10v7m4-7v7"/>`,undo:`<path d="M8 4L2 10l6 6M3 10h12a6 6 0 0 1 0 12h-4"/>`};document.body.insertAdjacentHTML(`beforeend`,`<section>${Object.keys(f5).map(e=>`<button id="${e}"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${f5[e]}</svg>${W[e]}</button>`).join(``)}</section><div id="actions"><button id="multi" hidden></button><button id="turn">↻ ${W.turn}</button><button id="cancel">${W.cancel}</button><button id="ok">${W.ok}</button></div>`);var Z=e=>document.getElementById(e),p5=function(e){let t,n,r=0,i=0,a=[],o=0,s=localStorage.getItem(`quiet`)===`1`;function c(){e.textContent=s?`🔇`:`🎵`,e.title=s?ma.unmute:ma.mute,e.setAttribute(`aria-label`,e.title)}function l(e,r,i,a){if(t&&!s)for(let o of[1,2]){let s=t.createOscillator(),c=t.createGain();s.frequency.value=440*2**((e-69)/12)*o,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(a/(o===1?1:7),r+.024),c.gain.exponentialRampToValueAtTime(1e-5,r+i/o),s.connect(c).connect(n),s.start(r),s.stop(r+i/o+.02)}}function u(){if(!(!t||t.state!==`running`||s||document.hidden))for(r=Math.max(t.currentTime,r);r<t.currentTime+.45;){let e=Math.floor(i/8)%8,t=i%8,n=C8[e],a=e%2?[1,3,2,4,-1,3,5,-1]:[1,2,3,-1,5,4,2,-1];t||l(n[0],r,3.6,.045),a[t]>0&&l(n[a[t]],r,2.45,t%4==0?.052:.032),r+=.42,i++}}function d(){if(!s&&window.AudioContext){if(!t){t=new AudioContext,n=t.createGain(),n.connect(t.destination);let e=t.createBuffer(1,t.sampleRate*3,t.sampleRate),r=e.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;for(let r of[950,130,410,3400]){let i=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();i.buffer=e,i.loop=!0,o.type=`bandpass`,o.frequency.value=r,o.Q.value=.64,s.gain.value=0,a.push(s),i.connect(o).connect(s).connect(n),i.start(0,Math.random()*2)}}t.state===`suspended`&&t.resume(),u()}}function f(e){if(!t||s||e===`day`)return;let n=e===`tap`?[76]:e===`remove`||e===`undo`?[66,59]:e===`error`?[50]:e===`road`?[62,69]:e===`expand`?[62,66,69,74]:[69,73,78],r=t.currentTime;n.forEach((t,n)=>l(t,r+n*.078,e===`tap`?.16:.51,e===`tap`?.028:.072))}return window.addEventListener(`pointerdown`,d),window.addEventListener(`keydown`,d),setInterval(u,180),document.addEventListener(`visibilitychange`,()=>{document.hidden?t?.suspend():t&&!s&&t.resume()}),document.addEventListener(`click`,e=>{e.target.closest(`button`)&&f(`tap`)}),e.onclick=()=>{s=!s,localStorage.setItem(`quiet`,s?`1`:`0`),c(),d(),t&&n.gain.setTargetAtTime(+!s,t.currentTime,.015)},c(),Object.assign(f,{environment:function(e,n,r){if(!t||s||t.state!==`running`||document.hidden)return;let i=t.currentTime,c=[e.water*.105,e.town*.12,e.nature*.072,n?.048:0];a.forEach((e,t)=>e.gain.setTargetAtTime(c[t],i,.55)),i>=o&&e.nature>.35&&!n&&r<.34&&(l(96,i,.14,.012),l(101,i+.18,.19,.009),o=i+5+Math.random()*6)}})}(Z(`audio`)),m5=document.querySelector(`small`);document.querySelector(`dialog p`).append(` `+W.instructions+` `+i.hint);var h5=Object.keys(oe).filter(e=>!xe(e)).sort((e,t)=>oe[e].unlock-oe[t].unlock||pe(e)-pe(t)),g5=`homes`,_5=`education`,v5,y5=!1,b5=`street`,x5=[`education`,`health`,`safety`,`culture`],S5=[`retail`,`food`,`other`,`production`],C5=Cb(`stars5`),w5=Cb(`recent5`),T5=`all`,E5=``;function e7(e,t=!1){let n=function(e,t,n){let r=e.filter(e=>e!==t);return n&&e.includes(t)?r:[t,...r].slice(0,n?1/0:8)}(t?C5:w5,e,t);t?C5=n:w5=n;try{localStorage.setItem(t?`stars5`:`recent5`,JSON.stringify(n))}catch{window.alert(u.failed)}}function t7(){let e=g5===`homes`?[]:g5===`public`?x5:S5,t=(T5===`recent`?w5:T5===`stars`?C5:h5).filter(e=>!xe(e)&&(e!==`fund`||$.active)).filter(e=>Sb(E5)?Sb(W[e]).includes(Sb(E5)):T5!==`all`||(g5===`homes`?ce(e):d4[_5].includes(e))),n=[`🏡`,`🏠`,`🏘️`,`🏢`,`🏛️`];Q.dataset.view=`catalog`;let r=[`homes`,`public`,`shops`],i=Q.querySelector(`#findLot`),s=i&&document.activeElement===i,c=Q.querySelector(`.lots`)?.scrollTop||0;i||(Q.innerHTML=`<div class="heading">${hd.catalog}<button id="hideMenu" aria-label="${ma.close}">×</button></div>
 <div class="quick"><input type="search" id="findLot" aria-label="${u.search}" placeholder="${u.search}"><button id="stars">★ ${u.stars}</button><button id="recent">↺ ${u.recent}</button></div><div id="results"></div>`);let l=Q.querySelector(`#findLot`);s||(l.value=E5),l.oninput=()=>{E5=l.value,T5=`all`,t7()};for(let e of[`stars`,`recent`])Z(e).setAttribute(`aria-pressed`,String(T5===e)),Z(e).onclick=()=>{T5=T5===e?`all`:e,E5=``,l.value=``,t7()};Z(`results`).innerHTML=`
 <div class="tabs">${r.map(e=>`<button id="cat-${e}" aria-pressed="${e===g5&&T5===`all`&&!E5}">${a[e]}</button>`).join(``)}</div>
 <div class="tabs subs">${(E5||T5!==`all`?[]:e).map(e=>`<button id="sub-${e}" aria-pressed="${e===_5}">${a[e]}</button>`).join(``)}</div>
 <div class="lots">${t.map((e,t)=>{let r=oe[e],i=p6(J,e),a=i>J.peak,s=ae(e)?g.base+` `+P.plants[e].tax+` 🪙 · 4 `+g.work:e===`fund`?o.pay:`fee`in r?`−`+r.fee+` 🪙 · +%`+r.bonus+` · `+f3(e)+` `+hd.radius:(le(e)?g.base+` `:`+`)+r.tax+` 🪙`+(`people`in r?` · `+r.people+` 👥`:` · +`+P.commerce.points+` 🙂 · `+f3(e)+` `+hd.radius);return`<div class="lotCard"><button id="lot-${e}" ${a?`disabled`:``}><div>${ce(e)?n[t%5]:ae(e)?`🌾`:le(e)?`🏪`:`🏛️`} ${W[e]}</div><em>${fv(e)} · ${pe(e)} 🪙 ${a?` · 🔒 `+i+` 👥`:``}</em><em>${s}</em></button><button class="star" id="star-${e}" aria-label="${u.star} · ${W[e]}" aria-pressed="${C5.includes(e)}">${C5.includes(e)?`★`:`☆`}</button></div>`}).join(``)}</div>`;let d=Q.querySelector(`.lots`);t.length||(d.textContent=u.empty),s||(d.scrollTop=c);for(let e of t)Z(`star-`+e).onclick=()=>{e7(e,!0),t7()};Z(`hideMenu`).onclick=()=>Q.close();for(let e of r)Z(`cat-`+e).onclick=()=>{T5=`all`,E5=``,l.value=``,g5=e,_5=e===`public`?`education`:`retail`,t7()};if(!E5&&T5===`all`)for(let t of e)Z(`sub-`+t).onclick=()=>{_5=t,t7()};for(let e of t)Z(`lot-`+e).onclick=()=>{e7(e),Q.close(),iS(e)}}var n7,r7=!1,i7=!1,a7=!1,o7,s7=1;function c7(){Q.dataset.view=`rail`;let e=gx.rail();Q.innerHTML=`<div class="heading">🚆 ${b.menu}<button id="hideMenu" aria-label="${ma.close}">×</button></div>
 <p>${b.intro}</p>${e2.map(t=>{let n=t===`rail`,r=n?`depot`:`tramStop`,i=e.routes.filter(e=>e.track===t),a=[...e.unserved].filter(e=>e.decor===r).length;return`<article class="railCard ${t}"><b>${n?`🚆 `+b.train:`🚋 `+b.tram}</b>
 <small>${i.length} ${b.routes} · ${i.reduce((e,t)=>e+t.stops.length,0)+a} ${b.stops}${a?` · `+a+` `+b.unserved:i.length?` · `+b.active:``}</small>
 <div>${[t,r].map(e=>`<button id="build-${e}">${m[e]}<small>${me[e]} 🪙${t2(e)?` / `+m.per:``}</small></button>`).join(``)}</div></article>`}).join(``)}<button id="railBack">← ${y.back}</button>`,Q.scrollTop=0,Z(`hideMenu`).onclick=()=>Q.close(),Z(`railBack`).onclick=()=>{x7=`roads`,u7()};for(let e of[`rail`,`tram`,`tramStop`,`depot`])Z(`build-`+e).onclick=()=>{m7=e,o5=0,Q.close(),iS(`decor`)}}function l7(){Q.scrollTop=0,Q.dataset.view=`transit`,Q.innerHTML=`<div class="heading">🚌 ${y.title}<button id="hideMenu" aria-label="${ma.close}">×</button></div>
 <p>${y.intro}</p><div class="busList">${gx.routes().map(e=>{let t=gx.buses().find(t=>t.line.id===e.id);return`<button id="bus-${e.id}"><strong style="background:${e.color}">${e.id}</strong><div>${y.names[e.id-1]} · ${e.stations.length} ${y.stop}<small>${y[e.status]}${t?` · `+e.path.length+` `+y.length+`<br>`+t.onboard+` `+y.onboard+` · `+[...t.waiting.values()].reduce((e,t)=>e+t,0)+` `+y.waiting:``}</small></div><em>+ ${me.stop} 🪙</em></button>`}).join(``)}</div><button id="busBack">← ${y.back}</button>`,Z(`hideMenu`).onclick=()=>Q.close(),Z(`busBack`).onclick=()=>{x7=`roads`,u7()};for(let e=1;e<=4;e++)Z(`bus-`+e).onclick=()=>{s7=e,m7=`stop`,o5=0,Q.close(),iS(`decor`)}}function u7(e=!1,t=!1,n=!1){a7=n,i7=t,r7=e,Q.dataset.view=`roads`;let r=e=>Object.keys(I).map(t=>fe(t,e)??0).filter(e=>e>0).sort((e,t)=>e-t),i={median:`<path d="M5 21V3M2 6L5 3L8 6M19 3V21M16 18L19 21L22 18"/><rect x="11" y="2" width="2" height="20" rx="1"/>`,grove:`<path d="M6 15v6M18 15v6M3 21h18M6 3L1 15h10ZM18 3l-5 12h10Z"/>`,walkway:`<circle cx="13" cy="4" r="2"/><path d="M6 11l5-4 4 4 4 1M11 7l-1 7 5 3 1 5M10 14l-5 8"/>`,cycle:`<circle cx="5" cy="16" r="4"/><circle cx="19" cy="16" r="4"/><path d="M5 16l4-8 4 8H5M9 8h7l-3 8M19 16l-4-12h4M6 5h4"/>`},o=t=>{let n=r(t);return e?n.length>1?n[0]+`–`+n.at(-1):n[0]:I[t].cost},s=Object.keys(I).filter(t=>!e||r(t).length);if(Q.innerHTML=`<div class="heading">${a.roads}<button id="hideMenu" aria-label="${ma.close}">×</button></div><div class="tabs"><button id="newRoad" aria-pressed="${!e&&!t&&!n}">${a.newRoad}</button><button id="widen" aria-pressed="${e}">${a.widen}</button><button id="fly" aria-pressed="${t}">${a.fly}</button><button id="tunnel" aria-pressed="${n}">${a.tunnel}</button></div><div class="goal">${e?a.widenHint:a.drag}</div><div class="roadChoices">${!t&&!n?`<div class="greenWays">${de.filter(e=>s.includes(e)).map(e=>`<button id="way-${e}" class="${e}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${i[e]}</svg><span>${a[e]}<small>${e===`median`?`2 + 2 · `:e===`grove`?`1 + 1 · `:``}${o(e)} 🪙</small></span></button>`).join(``)}</div>`:``}${s.filter(e=>!Object.hasOwn(i,e)).map(e=>{let t=I[e];return`<button id="way-${e}"><b>${Array.from({length:t.lanes},(e,n)=>!t.one&&n<t.lanes/2?`←`:`→`).join(``)}</b>${a[e]}<em>${o(e)} 🪙</em></button>`}).join(``)}<button id="grade">⛰ ${a.grade}<em>${P.grade} 🪙</em></button></div><p>${a.terrain}</p>`,!e&&!t&&!n){let e=[`free`,`arc`,`circle`];Q.querySelector(`.roadChoices`).insertAdjacentHTML(`afterbegin`,`<div class="alignments">${e.map((e,t)=>`<button id="path-${e}"><svg viewBox="0 0 46 26" width="46" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="${[`M6 21L40 5`,`M5 21Q8 -5 41 13`,`M23 4a9 9 0 1 0 .01 0M4 13H14M32 13H42M23 1V4M23 22V25`][t]}"/></svg>${a[e]}<small>${e===`circle`?P.rotary:I.street.cost} 🪙</small></button>`).join(``)}</div>`);for(let t of e)Z(`path-`+t).onclick=()=>{v5=t,o7=void 0,y5=!1,b5=`street`,o5=0,Q.close(),iS(`road`)}}if(Z(`hideMenu`).onclick=()=>Q.close(),Q.querySelector(`.goal`).insertAdjacentHTML(`beforebegin`,`<div class="transport"><button id="transit">🚌 ${y.title}</button><button id="railMenu">🚋 ${b.menu}</button></div>`),Z(`railMenu`).onclick=()=>{x7=`rail`,c7()},Z(`transit`).onclick=()=>{x7=`transit`,l7()},Z(`newRoad`).onclick=()=>u7(),Z(`widen`).onclick=()=>u7(!0),Z(`fly`).onclick=()=>u7(!1,!0),Z(`tunnel`).onclick=()=>u7(!1,!1,!0),t||n){Q.querySelector(`.goal`).textContent=n?a.tunnelHint:a.liftHint,Q.querySelector(`p`).textContent=n?a.tunnelRate+` · `+(P.tunnel+I.street.cost)+` 🪙`:a.liftRate+` · `+P.viaduct+` 🪙`;let e=n?[`bore`,`unbore`]:[`raise`,`lower`,`dismantle`];Q.querySelector(`.roadChoices`).innerHTML=e.map((e,t)=>`<button id="lift-${e}"><b><svg width="50" height="16" viewBox="0 0 50 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${n&&!t?`M3 13H12Q12 2 25 2Q38 2 38 13H47M18 13Q18 6 25 6Q32 6 32 13`:[`M2 13L15 4H35L48 13M17 4V13M33 4V13`,`M3 13H47M25 2V10M20 6L25 11L30 6`,`M19 2L31 14M31 2L19 14`][n?2:t]}"/></svg></b>${a[e]}<em>${t?``:a.street}</em></button>`).join(``);for(let t of e)Z(`lift-`+t).onclick=()=>{v5=void 0,o7=t,y5=!1,b5=`street`,o5=0,Q.close(),iS(`road`)}}else{e&&(Z(`grade`).hidden=!0,Q.querySelector(`p`).hidden=!0);for(let t of s)Z(`way-`+t).onclick=()=>{v5=o7=void 0,y5=e,b5=t,o5=0,Q.close(),iS(`road`)};Z(`grade`).onclick=()=>{Q.close(),h7=void 0,iS(`grade`)}}}var d7={nature:[`oak`,`pine`,`palm`,`cherry`,`flowers`,`bush`,`forest`],street:[`bench`,`stop`,`lamp`,`bin`,`sign`,`clock`,`flag`,`monument`],park:[`fountain`,`statue`,`square`,`gazebo`,`play`],beach:[`pier`,`sunbed`,`umbrella`,`beacon`],garden:[`fence`,`wall`,`path`],terrain:[`raise`,`lower`,`level`,`smooth`,`lake`]},f7={oak:`🌳`,pine:`🌲`,palm:`🌴`,cherry:`🌸`,flowers:`🌷`,bush:`🌿`,forest:`🌲🌳`,stop:`🚏`,bench:`🪑`,lamp:`💡`,bin:`🗑️`,sign:`🪧`,clock:`🕰️`,flag:`🚩`,monument:`🏛️`,fountain:`⛲`,statue:`🗿`,square:`🏘️`,gazebo:`🛖`,play:`🛝`,pier:`⚓`,sunbed:`🏖️`,umbrella:`⛱️`,beacon:`🌊`,fence:`🪵`,wall:`🧱`,path:`👣`,raise:`⛰️`,lower:`⛏️`,smooth:`〰️`,level:`🟩`,lake:`💧`},p7=`nature`,m7=`oak`,h7;function g7(){Q.dataset.view=`decor`;let e=Object.keys(d7),t={...me,...he};Q.innerHTML=`<div class="heading">${m.title}<button id="hideMenu">×</button></div>
 <div class="greenTabs">${e.map(e=>`<button id="green-${e}" aria-pressed="${p7===e}">${m[e]}</button>`).join(``)}</div>
 <div class="greenCards">${d7[p7].map(e=>`<button id="plant-${e}"><span>${f7[e]}</span>${m[e]}<em>${t[e]} 🪙${m6(e)?` / `+m.per:``}</em></button>`).join(``)}</div>
 <p>${p7===`terrain`?m.open:p7===`beach`?m.shore:m.tips}</p>`,Z(`hideMenu`).onclick=()=>Q.close();for(let t of e)Z(`green-`+t).onclick=()=>{p7=t,g7()};for(let e of d7[p7])Z(`plant-`+e).onclick=()=>{e===`stop`?(x7=`transit`,l7()):(Q.close(),o5=0,Object.hasOwn(he,e)?(h7=e,iS(`grade`)):(m7=e,iS(`decor`)))}}var Q=document.createElement(`dialog`);Q.id=`panel`,document.body.append(Q);var _7=document.createElement(`button`);_7.id=`stats`,document.body.append(_7);var v7=document.createElement(`button`);v7.id=`crest`;var y7=document.querySelector(`header svg`);y7.replaceWith(v7),v7.append(y7),v7.onclick=()=>{x7=`story`,g9(J,$.uid||`local`,!$.active,!0),Q.showModal()};var b7=b3(J.board,J.rate),x7=`budget`,S7=e=>(e>=0?`+`:``)+e,C7=document.createElement(`div`);C7.id=`pins`,document.body.append(C7);var w7=[];function T7(e,t,n,r=!1){let i=document.createElement(`div`);i.className=r?`gate`:`offline`,i.textContent=t,i.title=r?W.gate:W.isolated,C7.append(i),w7.push({node:i,point:pv(e),height:n})}var E7=function(e,t,n){let r,i=new yo,a=new Cd().rotateX(-Math.PI/2);e.add(i);let o=(e,t)=>new cl({color:e,opacity:t,transparent:!0,depthWrite:!1,depthTest:!1}),s=o(1652805,.39),c=o(1464131,.77),l=o(0xfffddd,1);function u(e,t,n,r,o,s){if(!n||!r)return;let c=new El(a,o);c.position.set(e,.04,t),c.scale.set(n,1,r),c.renderOrder=s,i.add(c)}let d,f,p=``,m=document.createElement(`dialog`);m.id=`parcel`;let h=document.createElement(`h3`),g=document.createElement(`p`),_=document.createElement(`button`),v=document.createElement(`button`);v.textContent=W.cancel,v.onclick=()=>m.close(),m.append(h,g,_,v),document.body.append(m);function y(e){if(r&&e===r.side){let t=r;f=e,h.textContent=Sd[e]+` · `+w.title,g.textContent=w.rows+` · `+t.price+` 🪙`+(t.water?`
`+t.water+w.water+t.discount+` 🪙`:``)+(t.pass?`
`+w.tunnel:``)+`
`+w.cash+d.cash+` 🪙`,_.disabled=d.cash<t.price,_.textContent=_.disabled?W.funds:Sd.buy,_.onclick=async()=>{_.disabled=!0,m.close(),await n(t.tier,t.price)},m.open||m.showModal();return}let i=a6(d,e);i?(f=e,h.textContent=Sd[e]+` · `+Sd.buy,g.textContent=`+`+(i.size-r6(d)[e])+` `+Sd.rows+` · `+(i.price?i.price+` 🪙 · `+i.people+` `+Sd.free:Sd.zero),_.disabled=d.cash<i.price,_.textContent=_.disabled?W.funds:Sd.buy,_.onclick=()=>{m.close(),t(e,i.size)},m.open||m.showModal()):m.close()}let b=t6.map(e=>{let t=document.createElement(`button`);return t.className=`expandEdge`,t.id=`expand-`+e,t.hidden=!0,t.title=Sd[e]+` · `+Sd.buy,t.setAttribute(`aria-label`,t.title),t.textContent=`+`,t.onclick=()=>y(e),document.body.append(t),{side:e,button:t}});return{update:function(e,t){d=e,r=t?d3(e,t):void 0,m.open&&f&&y(f);let n=r6(e),a=e.boulevard&&e.wards?.find(e=>e.owner===t),o=a?a.cells.map(e=>e.split(`,`).map(Number)):[],h=JSON.stringify([n,a&&a.id,r?.tier]);if(p===h)return;p=h,i.clear();let g=(a?Math.min(...o.map(e=>e[0])):-n.west)-.5,_=(a?Math.max(...o.map(e=>e[0])):n.east)+.5,v=(a?Math.min(...o.map(e=>e[1])):-n.north)-.5,b=(a?Math.max(...o.map(e=>e[1])):n.south)+.5,x=(g+_)/2,S=(v+b)/2,C=Math.max(...Object.values(n))+60;u((g-C)/2,0,C+g,2*C,s,2),u((_+C)/2,0,C-_,2*C,s,2),u(x,(v-C)/2,_-g,C+v,s,2),u(x,(b+C)/2,_-g,C-b,s,2);for(let[e,t,n]of[[c,.26,3],[l,.116,4]]){for(let r of[g,_])u(r,S,t,b-v,e,n);for(let r of[v,b])u(x,r,_-g,t,e,n)}},draw:function(e,t,n,i,a=!1){let o=r6(d);for(let{side:s,button:c}of b){let l=s===`east`||s===`west`,u=s===`west`||s===`north`?-1:1,f=r?r.edge+u*1.25:u*(o[s]+1.65),p=Math.min(o.east-2,Math.max(-o.west+2,t)),m=Math.min(o.south-2,Math.max(-o.north+2,n)),h=new V(l?f:p,0,l?r?r.z+.5:s===`east`&&Math.abs(m+1)<92/i?-1+(m>0?92:-92)/i:m:f).project(e),g=(1+h.x)*innerWidth/2,_=(1-h.y)*innerHeight/2;c.hidden=a||(r?r.side!==s:!a6(d,s))||g<24||Math.abs(f-(l?t:n))>11||g>innerWidth-(r?74:95)||_<100||_>innerHeight-87,c.style.left=g+`px`,c.style.top=_+`px`}},modal:m,group:i}}(rx,(e,t)=>aS({type:`expand`,side:e,size:t}),(e,t)=>$.grow(e,t)),e9=!1,t9=``,n9=0;function r9(){if(t9&&!$.active)try{xb({title:t9,city:J,camera:Tx})}catch{Z(`online`).textContent=s.failed,window.alert(s.failed),clearInterval(n9)}}window.addEventListener(`pagehide`,r9);var $=function(e,t,n,r,i,a){let c=document.createElement(`dialog`),l=document.createElement(`button`),u=document.createElement(`div`);l.id=`online`,l.textContent=`☰ `+s.main,c.id=`coop`,u.id=`notice`,u.hidden=!0,document.querySelector(`header div`).append(l),document.body.append(c,u);let d,p,m=``,h=!1,g=!1,v=0,y=0,b=new Map,x=[`#1d735c`,`#ae5237`,`#3f61a5`,`#934882`,`#725732`,`#077288`,`#bc355b`,`#616f29`,`#6455ab`,`#405c69`],S=e=>x[Object.keys(p.players).indexOf(e)],T=e=>c.querySelector(`#`+e),E=e=>c.querySelector(`#`+e);function D(e){let t=c.open?T(`feedback`):u;t.hidden=!1,t.textContent=e,clearTimeout(v),v=window.setTimeout(()=>t.hidden=!0,5e3)}function O(e){let t=e instanceof Error?e.message:`network`;/permission.denied/i.test(t)?D(o.errors.rules):D(Object.hasOwn(o.errors,t)?o.errors[t]:o.errors.network)}async function k(e){if(!p||!d)return!1;if(h)return e.type!==`tick`&&D(o.wait),!1;h=!0;try{return await d.send(e),!0}catch(e){return O(e),!1}finally{h=!1}}let j=`<div class="heading"><b id="heading"></b><button id="dismissOnline" aria-label="`+o.close+`">×</button></div><div id="feedback" hidden></div>`,M=new URL(location.href),N=M.searchParams.get(`city`)||``,ee=-1;function te(e,t){return e.players[t.uid].name+` · `+(t.to?`→ `+e.players[t.to].name+` · `+t.amount+` 🪙`:t.text)}let ie=0,ae=document.getElementById(`badge`);function oe(e){c.dataset.chat=String(e),e&&(ie=0,ae.hidden=!0)}let ce;function le(){c.innerHTML=j+`<div class="account"><div id="boulevardMap"></div><div class="pair"><input id="invite" readonly><button id="copy">${o.copy}</button></div>
 <h3>${o.players}</h3><div id="players"></div>
 <details id="jointMenu"><summary>${_.title} · ${_.landTitle}</summary><div id="council"></div></details>
 <h3>🏛 ${o.fund}</h3><div id="needFund"><p>${o.price}</p><button id="buildFund">${o.build} · ${P.fund} 🪙</button></div>
 <form id="transfer" class="pair"><select id="recipient" aria-label="${o.partner}"></select><input id="amount" type="number" min="1" step="1" required placeholder="${o.money}"><button>${o.pay}</button></form>
 </div><div class="conversation"><h3>${o.chat}</h3><div id="messages" aria-live="polite"></div>
 <form class="pair" id="chat"><input id="message" maxlength="240" required placeholder="${o.write}"><button>${o.send}</button></form>
 <div class="pair"><button id="ping">${o.ping}</button>${[`👋`,`💚`,`👏`].map((e,t)=>`<button id="emo`+t+`">`+e+`</button>`).join(``)}</div>
 </div><div class="account"><p>${o.saved}</p><button id="soloCopy">${f.online}</button><button id="leave">${o.leave}</button></div>`,ce=function(e,t,n,r,i){let a=``,o=``,s=(e,t,n=``)=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.onclick=t,n&&(r.id=n),r},c=(e,t=!1)=>{let n=document.createElement(`input`);return n.placeholder=e,n.setAttribute(`aria-label`,e),t&&(n.type=`number`,n.min=`1`,n.step=`1`,n.inputMode=`numeric`),n};return(l,u)=>{let d=l.council,f=Object.keys(l.players),p=e=>l.players[e]?.name??``,m=e=>[e.x+21,e.z+21].join(`, `),h=u&&K(u),g=h?l.city.board[h]:void 0,v=h&&d?.plots[h],y=e.querySelector(`#pledge`),b=d?.projects.find(e=>e.state===`open`);y&&b&&(y.max=String(Math.min(l.players[t].cash,L(b.kind)-rb(b).paid)),y.valueAsNumber>Number(y.max)&&(y.value=y.max));let x=JSON.stringify([d,f,h,g?.owner,g?.kind,u&&i6(l.city,u)]);if(x===a)return;a=x;let S=e.querySelector(`#pledge`)?.value,C=d?.projects.find(e=>e.state===`open`),w=JSON.stringify([C?.id,h]),T=w===o;o=w,e.replaceChildren();let E=t=>{let n=document.createElement(`article`),r=document.createElement(`h3`);return r.textContent=t,n.append(r),e.append(n),n};function D(e,t){let n=document.createElement(`p`);n.textContent=t,e.append(n)}let O=E(_.title);if(D(O,_.help),!C){let e=document.createElement(`div`);e.className=`civicGrid`;for(let t of be)e.append(s(Tb(t)+` · `+L(t)+` 🪙`+(t===`bridge`?``:`
`+fv(t)),()=>r(t),`proposal-`+t));O.append(e),D(O,_.projectHint)}for(let e of[...d?.projects??[]].reverse()){let{yes:r,need:a,paid:o}=rb(e),u=L(e.kind),d=e.id,f=E(Tb(e.kind)+` · `+(e.state===`open`?r>=a?_.funding:_.noVote:_[e.state]));D(f,p(e.author)+` · `+m(e.at)+` · `+_.vote+` `+r+`/`+a),f.append(s(_.focus,()=>i(e.at)));let h=document.createElement(`progress`);h.max=u,h.value=o,f.append(h),D(f,_.ledger+` · `+o+` / `+u+` 🪙`);for(let[t,n]of Object.entries(e.paid))D(f,p(t)+` +`+n+` 🪙`);if(e.state===`open`){if(r<a){for(let t of e.members)D(f,(e.votes[t]===void 0?`○ `:e.votes[t]?`✓ `:`✕ `)+p(t));if(e.members.includes(t))for(let e of[!0,!1])f.append(s(e?_.yes:_.no,()=>n({type:`civic`,op:`vote`,id:d,yes:e}),e?`support`:`oppose`))}else{let r=c(_.amount,!0);r.id=`pledge`,r.max=String(Math.min(l.players[t].cash,u-o)),r.value=T&&S?String(Math.min(Number(S),Number(r.max))):r.max,f.append(r,s(_.contribute,()=>n({type:`civic`,op:`give`,id:d,amount:r.valueAsNumber}),`give`)),e.paid[t]&&f.append(s(_.withdraw,()=>n({type:`civic`,op:`withdraw`,id:d}),`withdraw`))}(e.author===t||l.host===t)&&f.append(s(_.cancel,()=>n({type:`civic`,op:`cancel`,id:d}),`voidProject`))}}let k=E(_.landTitle);if(u&&h&&i6(l.city,u)){let e={x:u.x,z:u.z};D(k,m(e)+(v?` · `+_.plot+` · `+p(v):``));let r=c(_.note);r.id=`mapNote`,r.maxLength=40,r.value=d?.notes.find(e=>e.uid===t&&K(e.at)===h)?.text??``,k.append(r,s(_.save,()=>n({type:`civic`,op:`note`,at:e,text:r.value}),`saveNote`));let i=!vv(l.city.board)[h]&&!A(e.x,e.z)&&!ne(e.x,e.z,l6(l.city))?.water;if(!l.city.boulevard&&i&&!v&&k.append(s(_.claim+` · 100 🪙`,()=>n({type:`civic`,op:`claim`,at:e}),`buyPlot`)),i&&v===t||g?.owner===t&&F(g.kind)&&(!l.city.boulevard||se(g.kind)&&g.kind!==`fund`)){D(k,_.details);let r=document.createElement(`select`);r.id=`offerBuyer`,r.add(new Option(_.partner,``));for(let e of f)e!==t&&r.add(new Option(p(e),e));let a=c(_.price,!0);a.id=`offerPrice`,k.append(r,a);let o=t=>k.append(s(_[t]+` · `+_.offer,()=>n({type:`civic`,op:`offer`,at:e,buyer:r.value,amount:a.valueAsNumber,mode:t}),`offer-`+t));i?o(`land`):g&&(!l.city.boulevard&&!g.contracts?.length&&o(`sale`),se(g.kind)&&g.kind!==`fund`&&o(`access`))}}else D(k,_.target);l.city.boulevard||D(k,_.landHelp);for(let e of d?.notes??[])k.append(s(`📌 `+p(e.uid)+` · `+e.text,()=>i(e.at)));for(let e of[...d?.deals??[]].reverse()){let r=e.id,a=E(_[e.mode]+` · `+(e.state===`open`?_.active:e.state===`done`?_.done:e.state===`released`?_.released:_.void));D(a,p(e.seller)+` → `+p(e.buyer)+` · `+e.amount+` 🪙`),D(a,(e.title&&F(e.title)?W[e.title]+` · `:``)+m(e.at)),a.append(s(_.focus,()=>i(e.at))),e.state===`done`&&e.mode===`access`&&t===e.buyer&&a.append(s(_.release+` · `+_.free,()=>n({type:`civic`,op:`release`,id:r}))),e.state===`open`&&(t===e.buyer&&a.append(s(_.accept,()=>n({type:`civic`,op:`accept`,id:r}),`accept-`+r)),t===e.buyer||t===e.seller)&&a.append(s(_.decline,()=>n({type:`civic`,op:`decline`,id:r})))}}}(T(`council`),m,k,e=>{c.close(),t(e)},e=>{c.close(),t(`move`),i(e)}),T(`heading`).textContent=p.title,T(`soloCopy`).onclick=()=>bb({title:p.title,city:{...a8(p,m),story:p.city.story?e6(p.city.story,m):void 0},camera:re}),l.textContent=`● `+o.button,T(`dismissOnline`).onclick=()=>c.close(),E(`invite`).value=M.href,T(`copy`).onclick=async()=>{E(`invite`).select();try{await navigator.clipboard.writeText(M.href),D(o.copied)}catch{E(`invite`).focus(),E(`invite`).select()}},T(`buildFund`).onclick=()=>{c.close(),t(`fund`)},T(`ping`).onclick=()=>{c.close(),t(`move`),g=!0,D(o.place)},T(`leave`).onclick=()=>{M.searchParams.delete(`city`),location.assign(M.href)},T(`chat`).onsubmit=async e=>{e.preventDefault();let t=E(`message`);await k({type:`chat`,text:t.value})&&(t.value=``)};for(let e=0;e<3;e++){let t=T(`emo`+e);t.onclick=()=>void k({type:`chat`,text:t.textContent})}T(`transfer`).onsubmit=async e=>{e.preventDefault(),await k({type:`pay`,to:E(`recipient`).value,amount:E(`amount`).valueAsNumber})&&(E(`amount`).value=``,D(o.ok))}}function I(){if(!p)return;(function(e){let n=T(`boulevardMap`);if(!e.city.boulevard)return;let r=e.city.wards?.find(e=>e.owner===m);if(r){let a=d3(e.city,m);if(!a||n.dataset.size===String(r.cells.length))return;n.dataset.size=String(r.cells.length),n.textContent=C.own+` · `+r.name+` · `+r.cells.length+w.unit;let o=document.createElement(`button`);o.id=`rearGo`,o.textContent=w.find+` · `+a.price+` 🪙`,o.onclick=()=>{c.close(),t(`move`),i({x:a.edge,z:a.z})},n.append(o)}else{if(!n.childElementCount){n.innerHTML=`<h3>${C.title}</h3><p>${C.guide}</p><div class="lotGrid"><span>${C.west}</span><span>${C.east}</span></div><input id="lotName" maxlength="24" placeholder="${C.name}" aria-label="${C.name}"><button id="lotJoin" disabled>${C.claim}</button>`;let e=T(`lotJoin`),t=-1,r=()=>e.disabled=t<0||!E(`lotName`).value.trim()||T(`slot`+t).disabled;E(`lotName`).oninput=r,c3.forEach((e,i)=>{let a=document.createElement(`button`);a.id=`slot`+i,a.onclick=()=>{t>=0&&T(`slot`+t).classList.remove(`picked`),t=i,a.classList.add(`picked`),r()},n.querySelector(`.lotGrid`).append(a)}),e.onclick=async()=>{e.disabled=!0,await k({type:`settle`,slot:t,name:E(`lotName`).value.trim()})?c.close():(r(),D(C.again))}}c3.forEach(({a:t},n)=>{let r=e.city.wards?.find(e=>e.cells.includes(t.x+`,`+t.z)),i=T(`slot`+n);i.disabled=!!r,i.textContent=r?.name??(n%2?C.east:C.west)+` `+(1+Math.floor(n/2)),r&&i.classList.contains(`picked`)&&(T(`lotJoin`).disabled=!0)})}})(p);let e=p,n=T(`recipient`),a=n.value;n.replaceChildren(new Option(o.partner,``)),T(`players`).replaceChildren();for(let[t,r]of Object.entries(e.players)){let e=document.createElement(`div`),i=document.createElement(`b`);e.style.color=S(t),e.textContent=`● `+r.name+(t===m?` `+o.you:``),i.textContent=r.cash.toLocaleString(`tr-TR`)+` 🪙`,e.append(i),T(`players`).append(e),t!==m&&n.add(new Option(r.name,t))}n.value=a,ce?.(e,r()),T(`needFund`).hidden=o8(e.city),T(`transfer`).hidden=!T(`needFund`).hidden,T(`messages`).replaceChildren(...e.log.map(t=>{let n=document.createElement(`div`);return n.textContent=te(e,t),n.style.color=S(t.uid),n})),T(`messages`).scrollTop=T(`messages`).scrollHeight}l.onclick=()=>{p?(oe(!1),c.showModal(),I()):ue.show(`home`)};let ue=function(e,t,n,r){let i,a=`home`,c=`home`,l=!1,u=document.querySelector(`header strong`),d=new URL(location.href);function p(t){u.textContent=t,u.setAttribute(`title`,t),document.body.classList.remove(`opening`),e.classList.remove(`lobby`),e.close(),e.oncancel=null}function m(u,d=``,g=``){if(r())return;a=u,e.classList.add(`lobby`),e.innerHTML=`<div class="brand"></div><h2></h2><div id="feedback" hidden></div><form></form>`;let _=e.querySelector(`form`);_.onsubmit=e=>e.preventDefault();let v=e.querySelector(`h2`),y=e.querySelector(`.brand`),b=document.querySelector(`header svg`).cloneNode(!0);b.querySelector(`clipPath`).id=`menuDisc`,b.querySelector(`g`).setAttribute(`clip-path`,`url(#menuDisc)`),y.append(b,ma.title);let x=(e,t,n,r=``)=>{let i=document.createElement(`button`);if(i.id=e,i.type=`button`,i.textContent=t,i.onclick=n,r){let e=document.createElement(`small`);e.textContent=r,i.append(e)}return _.append(i),i},S=(e,t,n=24)=>{let r=document.createElement(`input`);return r.id=e,r.placeholder=t,r.setAttribute(`aria-label`,t),r.maxLength=n,r.required=!0,_.append(r),r};function w(e){let t=document.createElement(`p`);t.textContent=e,_.append(t)}function T(e,t,n){let r=x(e,t,()=>{});r.type=`submit`,_.onsubmit=e=>{e.preventDefault(),n()}}let E=Eb(`solo45`,void 0),D=t=>{let n=e.querySelector(`#feedback`);n.hidden=!1,n.textContent=t};function O(){try{return E&&yb(E),!0}catch{return D(f.failed),!1}}if(u===`archive`){v.textContent=f.title,w(f.hint),E&&(x(`downloadCity`,f.export,()=>bb(E),E.title+` · `+s.day+` `+E.city.day),x(`backupNow`,f.save,()=>{O()&&m(`archive`)}));let t=document.createElement(`input`);t.type=`file`,t.accept=`.json,application/json`,t.hidden=!0,t.id=`backupFile`,_.append(t),x(`importCity`,f.import,()=>t.click()),t.onchange=async()=>{let n=t.files?.[0];if(n)try{if(n.size>8388608)throw Error();let r=_b(await n.text());if(!t.isConnected||!e.open)return;i=r,m(`review`)}catch{D(f.invalid),t.value=``}};let n=vb();n.length||w(f.empty),n.forEach(({save:e,time:t},n)=>x(`snapshot`+n,e.title+` · `+s.day+` `+e.city.day,()=>{i=e,m(`review`)},new Date(t).toLocaleString(`tr-TR`)))}else if(u===`review`&&i){let e=i;v.textContent=e.title,w(s.day+` `+e.city.day+` · 🪙 `+e.city.cash.toLocaleString(`tr-TR`)),w(f.warn),x(`loadBackup`,f.confirm,()=>{if(O()){try{xb(e,!!E)}catch{D(f.failed);return}l=!0,p(e.title),t(e.title,e),i=void 0}}),x(`downloadSnapshot`,f.export,()=>bb(e))}else if(u===`home`||u===`new`){if(u===`home`)v.textContent=s.tag,x(`newCity`,`＋  `+s.newCity,()=>m(`new`)),x(`continue`,s.resume,()=>{E&&(l=!0,p(E.title),t(E.title,E))},E?E.title+` · `+s.day+` `+E.city.day:s.local).disabled=!E,x(`multiplayer`,s.multi,()=>m(`multi`)),x(`archive`,f.title,()=>m(`archive`));else{v.textContent=s.newCity;let e=S(`soloTitle`,o.title);w(E?E.title+` · `+s.replace:s.save),T(`startCity`,E?s.confirm:s.start,()=>{let n=h4(e.value);n?O()&&(l=!0,p(n),t(n)):(e.setCustomValidity(o.errors.name),e.reportValidity())}),e.oninput=()=>e.setCustomValidity(``)}}else if(u===`multi`)v.textContent=s.multi,x(`hostCity`,o.create,()=>m(`create`)),x(`joinCity`,s.join,()=>{c=`multi`,m(`join`)}),x(`past`,s.history,()=>m(`history`)),w(o.hint);else if(u===`history`){v.textContent=s.history;let e=e8();e.length||w(s.empty),e.forEach((e,t)=>x(`visit`+t,e.title,()=>{c=`history`,m(`join`,e.code,e.title)},e.code))}else{let e=u===`create`;v.textContent=e?o.create:s.join,d&&w(g||s.guest);let t=S(`nick`,s.nickname);t.value=localStorage.getItem(`cityNick`)||``;let r=e?S(`townTitle`,o.title):void 0,i=!1;if(e){let e=x(`boulevard`,C.classic,()=>{i=!i,e.textContent=i?C.mode:C.classic,e.setAttribute(`aria-pressed`,String(i))});w(C.hint)}let a=!e&&!d?S(`joinCode`,o.code,1024):void 0;T(u,e?o.create:o.join,()=>n(e,t.value.trim(),r?.value.trim()??``,d||a?.value.trim().split(`city=`).pop()?.split(/[&#]/)[0]||``,i))}u!==`home`&&x(`back`,`← `+s.back,h),l&&x(`returnGame`,s.close,()=>{r()||e.close()}),e.oncancel=e=>{e.preventDefault(),h()},e.open||e.showModal()}function h(){r()||(a===`home`?l&&e.close():(a===`join`&&d.searchParams.has(`city`)&&(d.searchParams.delete(`city`),history.replaceState(null,``,d)),m(a===`join`?c:a===`review`?`archive`:a===`archive`||a===`new`||a===`multi`?`home`:`multi`)))}document.body.classList.add(`opening`);let g=d.searchParams.get(`city`);return c=`multi`,g&&/^[a-f0-9]{18}$/.test(g)?m(`join`,g):m(`home`),{show:m,close:p}}(c,a,async function(r,i,a,s,l){if(!h){if(!i||r&&!a)return D(o.errors.name);if(!r&&!/^[a-f0-9]{18}$/.test(s))return D(o.errors.code);h=!0,D(o.pending);try{d??=await(await p8(async()=>{let{connect:e}=await import(`./firebase-client-C70uyMfQ.js`);return{connect:e}},[],import.meta.url)).connect(),N=await d.enter(r?``:s,a,i,l),m=d.uid,localStorage.setItem(`cityNick`,i),M.searchParams.set(`city`,N),history.replaceState(null,``,M),d.listen(n=>{let r=!p,i=r||n.rev!==p?.rev,a=n.city.day!==p?.city.day,o=n.log.at(-1);if(!r&&o&&n.log.length&&(!c.open||c.dataset.chat!==`true`)){let e=p.log,t=n.log.indexOf(e.at(-1)),r=n.log.length<50?n.log.slice(e.length):t>=0?n.log.slice(t+1):n.log,i=r.filter(e=>e.text&&e.uid!==m);i.length&&(ie+=i.length,ae.textContent=String(ie),ae.hidden=!1),r.length&&!c.open&&D(te(n,o))}let s=n.council?.deals.at(-1);!r&&s?.buyer===m&&s.id!==p?.council?.deals.at(-1)?.id&&D(_.newDeal+` · `+n.players[s.seller].name+` · `+s.amount+` 🪙`);let l=n.council?.projects.at(-1);r||!l||c.open||l.id===p?.council?.projects.at(-1)?.id&&l.state===p?.council?.projects.at(-1)?.state||D(l.state===`open`?_.proposed:_[l.state]),p=n,r&&(t8(N,n.title),ue.close(n.title),t(`move`),le(),c.open||c.showModal()),(i||a||n.players[m].cash!==ee)&&e(a8(n,m),i||a),ee=n.players[m].cash,I()},(e,t,r,i)=>{if(!p||!Object.hasOwn(p.players,e)||Date.now()-i>6e3)return;let a=r===`ping`?`📍`:Object.hasOwn(W,r)&&typeof W[r]==`string`?String(W[r]):``;b.set(e,{point:t,text:p.players[e].name+` `+a,color:S(e),time:i}),n()},O),setInterval(()=>{p&&!document.hidden&&d.clock()-p.clock>=P.daySeconds*1e3&&k({type:`tick`})},5e3)}catch(e){O(e)}finally{h=!1}}},()=>h);return setInterval(()=>{for(let[e,t]of b)Date.now()-t.time>6e3&&(b.delete(e),n())},1e3),window.addEventListener(`offline`,()=>{p&&D(o.offline)}),{grow:(e,t)=>k({type:`grow`,tier:e,price:t}),get council(){return p?.council},async propose(e,t){return await k({type:`civic`,op:`propose`,kind:e,at:{x:t.x,z:t.z}})?(oe(!1),c.showModal(),I(),T(`jointMenu`).setAttribute(`open`,``),T(`jointMenu`).scrollIntoView(),!0):!1},ready:()=>Date.now()-y>=1200,chat(){p?(oe(!0),c.showModal(),I(),E(`message`).focus()):ue.show(`multi`)},openFund(){p&&(oe(!1),c.showModal(),I(),T(`transfer`).scrollIntoView({block:`center`}))},panel:c,marks:b,get uid(){return m},get active(){return!!p},get host(){return!p||m===p.host},ownerColor:e=>p&&e?S(e):void 0,owner:e=>e?p?.players[e]?.name:``,play:e=>k({type:`play`,cmd:e}),signal(e,t,n=!1){e&&p&&d&&(!g||n)&&(!g&&Date.now()-y<1200||(y=Date.now(),d.signal(e,g?`ping`:t).catch(O),g&&(y+=4e3),g=!1))}}}((e,t)=>{t&&i5.track(!t9&&e9&&!_x.matches?J.board:void 0,e.board,performance.now()),!t9&&e9&&y9(J,e,$.uid),(t9||!e9)&&(Tx={...wx},e9=!0,clearInterval(n9),t9=``);let n=e.boulevard&&e.wards?.find(e=>e.owner===$.uid);!e.boulevard||J.boulevard&&J.wards?.some(e=>e.owner===$.uid)||(Tx={...wx,...n?{x:s3(n).x<10?5:15,z:s3(n).z+.5}:{x:10,z:0},angle:0,scale:innerWidth<innerHeight?.65:.78});let r=J.boulevard&&J.wards?.find(e=>e.owner===$.uid);if(n&&r&&n.cells.length>r.cells.length){let[e,t]=n.cells.at(-48).split(`,`).map(Number);Tx={...Tx,x:e+1.5,z:t+5.5,selected:null},p5(`expand`)}J={...e,multiLot:!0,legacyRadius:!1},h9(),t&&wS(),rS()},iS,()=>{h9(),e5=!0},()=>Tx.selected??null,e=>{Tx={...Tx,x:e.x,z:e.z},t5({type:`select`,...e})},(e,t)=>{i5.track(void 0,{},0),ux=-1,cx=`auto`,t9=e,J=t?{...t.city,multiLot:!0,legacyRadius:!1}:s6(),J.jobs=!0,J.production=!0,J=w3(J,!t),Tx=t?.camera??{...wx},iS(`move`),h9(),wS(),rS(),r9(),clearInterval(n9),n9=window.setInterval(()=>{$.panel.open||aS({type:`day`})},P.daySeconds*1e3)}),i9=`off`,a9=function(){let e=document.createElement(`canvas`);e.id=`tunnelOverlay`,e.hidden=!0,document.body.append(e);let t=e.getContext(`2d`),n=[];return{draw:(r,i,a,o,s,c)=>{if(n.length=0,e.hidden=!s,!s)return;let l=Math.min(devicePixelRatio,2),u=innerWidth,d=innerHeight;(e.width!==Math.round(u*l)||e.height!==Math.round(d*l))&&(e.width=Math.round(u*l),e.height=Math.round(d*l)),t.setTransform(l,0,0,l,0,0),t.clearRect(0,0,u,d),t.fillStyle=s===`map`?`rgba(10,31,47,.68)`:`rgba(12,37,49,.28)`,t.fillRect(0,0,u,d);let f=e=>{let t=new V(e.x,te(e.x,e.z,a)+.08,e.z).project(r);return[(1+t.x)*u/2,(1-t.y)*d/2]},p=Math.max(5,o*.48);function m(e,r,i){let a=f(e),o=f(r);function s(e,n){t.strokeStyle=e,t.lineWidth=n,t.stroke()}i===`#74e4ed`&&n.push({x:a[0],y:a[1],dx:o[0]-a[0],dy:o[1]-a[1],at:e}),t.beginPath(),t.moveTo(...a),t.lineTo(...o),t.lineCap=`round`,s(`#14283b`,p+5),s(i,p),s(`#254557`,p*.7),t.setLineDash([p*.24,p*.42]),s(i,Math.max(1.6,p*.085)),t.setLineDash([]);for(let e of[a,o])t.beginPath(),t.arc(...e,p*.55,0,Math.PI*2),t.fillStyle=`#193548`,t.fill(),s(i===`#74e4ed`?`#ffc365`:i,Math.max(2,p*.19))}for(let e of Object.values(i))e.span&&e.tunnel&&e.x<=e.span.x&&e.z<=e.span.z&&m(e,e.span,`#74e4ed`);c?.cells.length&&m(c.cells[0],c.cells.at(-1),c.bad?`#ff8274`:`#56f3a9`)},pick:function(e,t,r){let i=Math.max(18,r*.42),a;for(let r of n){let n=e-r.x,o=t-r.y,s=Math.max(0,Math.min(1,(n*r.dx+o*r.dy)/(r.dx*r.dx+r.dy*r.dy||1))),c=Math.hypot(n-s*r.dx,o-s*r.dy);c<i&&(i=c,a=r.at)}return a&&{x:a.x,z:a.z}}}}(),o9=e=>e===`bore`||e===`unbore`,s9=!1,c9,l9=document.createElement(`button`);l9.id=`layers`,l9.title=l.title,l9.setAttribute(`aria-label`,l.title),l9.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17"/></svg>`,document.querySelector(`nav`).prepend(l9);var u9=document.createElement(`div`);u9.id=`picker`,u9.popover=`auto`,l9.popoverTargetElement=u9;var d9=document.createElement(`button`);d9.id=`legend`,document.body.append(u9,d9),d9.hidden=!0;for(let e of Object.keys(c)){let t=document.createElement(`button`);t.id=`map-`+e,t.textContent=c[e],u9.append(t),t.onclick=()=>m9(e)}var f9=function(e,t,n,r,i,a,o,s){let c=nb(e,32),l=nb(e,33),u=document.createElement(`dialog`),d=document.createElement(`div`),f=document.createElement(`button`);u.id=`wards`,d.id=`wardBar`,d.hidden=!0,f.id=`map-wards`,f.textContent=v.title,document.body.append(u,d);let p=!1,m,h,g,_=!1,y=!1,b,x,S=(e,t,n)=>{let r=document.createElement(`button`);return r.id=e,r.textContent=t,r.onclick=n,r},C=(e,t)=>{let n=document.createElement(e);return n.textContent=t,n};function w(){let e=t();p&&(b!==e.wards||x!==e.cuts)&&(b=e.wards,x=e.cuts,c.draw(e,(e.wards??[]).map(e=>({color:e3[e.color],cells:e.cells})))),u.open&&g===void 0&&O(),m&&A()}function T(){p=!1,m=h=void 0,d.hidden=!0,u.close(),b=void 0,x=void 0,c.mesh.visible=l.mesh.visible=!1,document.body.classList.remove(`wardMode`),s()}function E(){p=!0,document.body.classList.add(`wardMode`),m=h=void 0,l.mesh.visible=!1,d.hidden=!1,d.replaceChildren(S(`wardList`,v.title,E),S(`wardExit`,v.finish,T)),g=void 0,w(),O(),u.open||u.showModal(),s()}function D(e){let t=C(`div`,``);t.className=`heading`,t.append(C(`b`,e),S(`wardClose`,`×`,()=>u.close())),u.replaceChildren(t)}function O(){let e=u.scrollTop;D(v.compare);let o=function(e,t){let n=(e.wards??[]).map(e=>({w:e,pop:0,happy:0,workers:0,employed:0,income:0,education:0,health:0})),r=new Map;for(let e of n)for(let t of e.w.cells)r.set(t,e);for(let[n,i]of Object.entries(e.board)){let e=r.get(n);if(!e||!t.active.has(n))continue;let a=t.houses.get(i);if(a){e.pop+=a.residents,e.happy+=a.happy*a.residents,e.workers+=S4(a.residents),e.employed+=t.labor.jobs.get(i)?.length??0;for(let t of[`education`,`health`])d4[t].some(e=>a.covered.has(e))&&(e[t]+=a.residents)}e.income+=a?.tax??t.commerce?.records.get(i)?.income??(se(i.kind)?-P.services[i.kind].fee+(t.support.get(i)?.credit??0):0)}return n}(t(),n());t().boulevard||u.append(S(`wardNew`,`＋ `+v.new,()=>k()),C(`p`,o.length?v.hint:v.empty));let s=(e,t)=>t?`%`+Math.round(e/t*100):v.emptyStat;for(let e of o){let{w:n}=e,o=C(`article`,``),c=C(`div`,``);o.style.setProperty(`--accent`,e3[n.color]),c.className=`wardActions`,c.append(C(`strong`,n.name),S(`wardFocus`+n.id,v.focus,()=>{u.close(),a(s3(n))})),!t().boulevard&&n.owner===r()&&c.append(S(`wardEdit`+n.id,v.edit,()=>k(n)));let l=C(`div`,``);l.className=`wardMetrics`;for(let[t,n]of[[v.pop,e.pop],[v.happy,s(e.happy,e.pop*100)],[v.idle,s(e.workers-e.employed,e.workers)],[v.income,Math.round(e.income)+` 🪙`],[v.school,s(e.education,e.pop)],[v.clinic,s(e.health,e.pop)]]){let e=C(`div`,String(t));e.append(C(`b`,String(n))),l.append(e)}let d=i(n.owner);o.append(c,C(`small`,n.cells.length+` `+v.cells+(d?` · `+v.owner+` `+d:``)),l),u.append(o)}u.scrollTop=e}function k(e){g=e?.id??0,_=!1,D(e?.name??v.new);let n=document.createElement(`input`);n.id=`wardName`,n.maxLength=24,n.placeholder=v.name,n.setAttribute(`aria-label`,v.name),n.value=e?.name??``;let i=C(`p`,``);i.role=`alert`;let a=a=>{let s=n.value.trim().normalize(`NFC`);if((a===`create`||a===`rename`)&&(!s||/[<>\p{Cf}\p{Cc}]/u.test(s)||t().wards?.some(t=>t.id!==e?.id&&t.name.toLocaleLowerCase(`tr`)===s.toLocaleLowerCase(`tr`)))){i.textContent=v.nameError;return}let c={type:`ward`,id:e?.id??0,mode:a,name:e&&a!==`rename`?e.name:s};if(a===`rename`||a===`delete`){if(!o3(t(),c,r())){i.textContent=v.nameError;return}y||(y=!0,o(c))}else m=c,u.close(),A()};if(u.append(C(`p`,v.guide),n,i,S(`wardStart`,e?v.rename:v.start,()=>a(e?`rename`:`create`))),e){u.append(S(`wardAdd`,v.add,()=>a(`add`)),S(`wardTrim`,v.trim,()=>a(`trim`)));let e=S(`wardDelete`,v.delete,()=>{_?a(`delete`):(_=!0,i.textContent=v.sure,e.textContent=v.yes)});u.append(e)}u.append(S(`wardBack`,v.back,E)),e||n.focus()}function A(){if(!m)return;let e=t(),n=r3(e,m.a,m.b),i=!!o3(e,m,r()),a=m.a?m.b?n.length?i?n.length+` `+v.cells:v.invalid:v.big:v.second:v.first,c=m,u=S(`wardOK`,v.save,()=>{!y&&i&&(y=!0,u.disabled=!0,o(c))});u.disabled=!i||y;let f=C(`b`,m.name+` · `+a);d.replaceChildren(f,S(`wardCancel`,v.cancel,E)),m.a&&d.append(S(`wardReset`,`↺`,()=>{m&&(m.a=m.b=void 0,A())})),d.append(u),l.draw(e,[{cells:m.a&&!m.b?r3(e,m.a,m.a):n,color:m.b&&!i?`#d72c42`:m.mode===`trim`?`#e58b29`:`#17a977`}]),s()}return{shortcut:f,menu:E,refresh:w,stop:T,modal:u,get active(){return p},get drawing(){return!!m},get dragging(){return!!h},down(e){h=e??void 0},move(e){e&&m&&h&&(m.b?.x!==e.x||m.b?.z!==e.z)&&(e.x!==h.x||e.z!==h.z)&&(m.a=h,m.b=e,A())},cancel(){h=void 0},up(e){let t=h;h=void 0,e&&t&&m&&(e.x!==t.x||e.z!==t.z?(m.a=t,m.b=e):!m.a||m.b?(m.a=e,m.b=void 0):m.b=e,A())},result(e){y=!1,e?E():m?(A(),d.querySelector(`b`).textContent=v.retry):u.open&&(u.querySelector(`[role="alert"]`).textContent=v.retry)}}}(rx,()=>J,()=>b7,()=>$.uid||`local`,e=>$.owner(e),e=>{Tx={...Tx,x:e.x,z:e.z,scale:.8},e5=!0},aS,()=>{e5=!0}),p9=document.createElement(`button`);p9.id=`map-tunnel`,p9.textContent=a.underground,p9.onclick=()=>{m9(`off`),iS(`move`),s9=!0,l9.setAttribute(`aria-pressed`,`true`),p9.setAttribute(`aria-pressed`,`true`),Z(`map-off`).setAttribute(`aria-pressed`,`false`),d9.hidden=!1,d9.textContent=a.underground+` · `+(Object.values(J.board).some(e=>e.tunnel)?a.portals:a.emptyTunnel)+`  ✕`,e5=!0},u9.append(p9,f9.shortcut),f9.shortcut.onclick=()=>{m9(`off`),iS(`move`),f9.menu()},d9.onclick=()=>m9(`off`);function m9(e){f9.active&&f9.stop(),s9=!1,i9=e,u9.hidePopover();for(let t of u9.children)t.setAttribute(`aria-pressed`,String(t.id===`map-`+e));l9.setAttribute(`aria-pressed`,String(e!==`off`)),d9.hidden=e===`off`,e!==`off`&&(d9.textContent=c[e]+` · `+(e===`trade`||e===`health`||e===`education`?l.access:l[e])+`  ✕`,iS(`move`)),h9(),mS()}function h9(){v7.dataset.level=String(S3(J.peak)+1),v7.title=x.title+` · `+x.names[S3(J.peak)],v7.setAttribute(`aria-label`,v7.title),E7.update(J,$.uid),b7=b3(J.board,J.rate,$.uid||void 0,!1,!0,!0,!1,!!J.jobs,!!J.production,J.localRates),C7.replaceChildren(),w7=[],f9.refresh();for(let e of J.wards??[]){T7(s3(e),e.name,.55,!0);let t=w7.at(-1).node;t.className=`placeTag wardLabel`,t.style.background=e3[e.color],t.title=e.name}for(let e of $.council?.notes??[])T7(e.at,`📌 `+e.text,.82,!0);for(let e of $.council?.projects??[])e.state===`open`&&T7(e.at,`🏗 `+(e.kind===`bridge`?_.bridge:W[e.kind]),1,!0);if(i9===`owner`)for(let[e,t]of Object.entries($.council?.plots??{})){let[n,r]=e.split(`,`).map(Number);T7({x:n,z:r},_.plot+` · `+$.owner(t),.15,!0)}for(let e of $.marks.values())T7(e.point,e.text,.6,!0),w7.at(-1).node.style.background=e.color;if(!J.board[K({x:bv.x-1,z:bv.z})]&&!J.board[K(bv)]?.names?.x&&T7(bv,W.gate,1,!0),i9!==`off`)for(let e of Object.values(J.board)){if(!F(e.kind)&&(e.kind!==`decor`||i9!==`owner`))continue;let t=i9===`owner`?{text:$.owner(e.owner)||l.mine,color:$.ownerColor(e.owner)||`#206450`}:wb(i9,e,b7,J.rate);if(!t)continue;T7(e,t.text,.78,!0);let n=w7.at(-1).node;n.className=`mood metric`,n.style.background=t.color,n.title=c[i9]+` · `+W[e.kind]+` · `+t.text}else{for(let e of Object.values(J.board))F(e.kind)&&!b7.active.has(K(e))&&T7(e,`!`,e.kind===`flats`?1.4+e.level*.335:1.25);for(let[e,t]of b7.houses){let n=y3(t.happy),r=f4[e.kind][0]+e.level-1;T7(e,n.icon,.75+.335*r,!0);let i=w7.at(-1).node;i.className=`mood`,i.title=n.icon+` %`+t.happy+` · 🪙 `+Math.round(t.tax),i.setAttribute(`aria-label`,i.title)}let e=new Set;for(let t of Object.values(J.board))for(let n of Object.keys(t.names??{})){if(e.has(K(t)+n))continue;let r=v4(J.board,t,n);for(let t of r)e.add(K(t)+n);let i=r.find(e=>Sv(e)&&e.x===bv.x)??r[Math.floor((r.length-1)/2)],a=t.kind===`road`?.12:t.kind===`bridge`?.44:t.kind===`flats`?1.55+t.level*.34:1.22;T7(i,t.names[n],b7.houses.has(t)?.45:a);let o=w7.at(-1).node;o.className=`placeTag`,o.title=t.names[n]}}let e=b7;_7.innerHTML=`<b><i id="skyBadge">☀️</i> ${hd.day} ${J.day}</b> <b>👥 ${e.people}</b> <b>🙂 %${e.happiness}</b> <b>🪙 ${S7(e.net)}</b> ▾`,_7.title=hd.budget+` · `+x.title+` · `+x.names[S3(J.peak)],Q.open&&b9()}var g9=function(e,t){let n=0,r=0;function i(a,o,s,c=!1){c&&(n=0,r=0);let l=a.story??w3(a).story,u=S3(a.peak),d=Se.population[u+1],f=c?0:e.scrollTop;e.dataset.view=`journal`;let p=``;if(n===0){let e={...a,board:{}},t=Object.keys(oe).filter(e=>!xe(e)&&e!==`fund`);p=`<div class="storyHero"><small>${x.level} ${u+1} / 9</small><h2>${x.names[u]}</h2><div>${x.peak} · ${a.peak} ${d?`/ `+d:``} 👥</div><progress value="${a.peak||0}" max="${d||a.peak||1}"></progress>${d?x.next+` · `+x.names[u+1]:x.top}</div>`,p+=Se.population.map((n,r)=>{let i=t.filter(t=>p6(e,t)===n);return`<div class="storyRow ${r===u?`currentRank`:``}"><b>${r<=u?`✓`:r+1}</b><div>${x.names[r]} · ${n} 👥<small>${r===0?x.firstHomes:i.map(e=>W[e]).join(` · `)}</small></div><em>${r===0?``:(r<=l.level?`✓ `:`+`)+Se.prizes[r]+` 🪙`}</em></div>`}).join(``)+`<p>${x.note}</p>`}else if(n===1){let e=C3(a,[o],s);p=`<p>${x.note}</p>`;for(let t of[!0,!1]){let n=t?l.personal[o]??0:l.shared,r=t?e.personal[o]:e.shared;p+=`<h3>${t?x.personal:x.shared}</h3>`+(t?Se.personal:Se.shared).map(([e,i],a)=>{let o=!!(n&1<<a),s=r[a];return`<div class="mission"><div>${(t?x.mine:x.all)[a]}<em>+${i} 🪙</em></div><progress value="${o?e:s}" max="${e}"></progress><small>${o?`✓ `+x.paid:s>=e?x.pending:s+` / `+e}</small></div>`}).join(``)}}else{let e=r?l.news.findIndex(e=>e.day===r):-1,t=e<0?l.news.length-1:e,n=l.news[t]??l.sample,i=l.news[t-1],a=l.log.flatMap((e,t)=>{if(!t||e.day>n.day||e.day<=n.day-Se.editionDays)return[];let r=l.log[t-1],i=e.facilities.filter(e=>!r.facilities.includes(e)),a=[`people`,`homes`,`shops`,`services`].flatMap((t,n)=>{let i=e[t]-r[t];return i?[(i>0?`+`:``)+i+` `+x.changeLabel[n]]:[]});return i.length&&a.push(x.opened+i.map(e=>W[e]).join(`, `)),a.length?[`<div><b>${x.day} ${e.day}</b> · ${a.join(` · `)}</div>`]:[]});p=`<article class="gazette"><div class="dateline">${x.day} ${n.day} · ${x.issue} ${1+(n.day-l.since)/Se.editionDays}</div><h2>${x.paper}</h2><b id="byline"></b>
 <h3>${i&&n.level>i.level?x.rise+` · `+x.names[n.level]:n.people?x.headline(n.people):x.opening}</h3>
 <p>${x.report(n.people,n.mood)} ${i?x.change(n.people-i.people):``}</p>
 <div class="figures">${[[n.homes,x.homes],[n.shops,x.shops],[n.services,x.services]].map(([e,t])=>`<div><b>${e}</b>${t}</div>`).join(``)}</div><small>${x.active}</small>${n.day>l.since?`<div class="dailyLog"><b>${x.events}</b>${a.join(``)||`<div>`+x.steady+`</div>`}</div>`:``}</article>
 <div class="issues"><button id="older" ${t<=0?`disabled`:``}>${x.older}</button><button id="newer" ${t>=l.news.length-1?`disabled`:``}>${x.newer}</button></div>
 <p>${x.nextIssue} · ${x.day} ${(l.news.at(-1)?.day??l.since)+Se.editionDays}</p>`}e.innerHTML=`<div class="heading">${x.title}<button aria-label="${ma.close}" id="hideMenu">×</button></div><div class="tabs">${x.tabs.map((e,t)=>`<button id="journal-${t}" aria-pressed="${t===n}">${e}</button>`).join(``)}</div>${p}<button id="backBudget">${x.budget}</button>`;let m=t=>e.querySelector(`#`+t);m(`hideMenu`).onclick=()=>e.close(),m(`backBudget`).onclick=t;let h=()=>{e.scrollTop=0,i(a,o,s)};if(x.tabs.forEach((e,t)=>m(`journal-`+t).onclick=()=>{n=t,r=0,h()}),n===2){m(`byline`).textContent=document.querySelector(`header strong`).textContent;for(let[e,t]of[[`older`,-1],[`newer`,1]])m(e).onclick=()=>{let e=r?l.news.findIndex(e=>e.day===r):l.news.length-1;r=l.news[e+t].day,h()}}e.scrollTop=f}return i}(Q,()=>{x7=`budget`,b9(),Q.scrollTop=0}),_9=document.createElement(`div`);_9.id=`prizeToast`,_9.setAttribute(`role`,`status`),document.body.append(_9);var v9=0;function y9(e,t,n){let r=t.story;if(!r||t.day===e.day)return;let i=r.paid[n]??0,a=r.level>(e.story?.level??S3(e.peak)),o=r.news.at(-1)?.day===t.day;(i||o||a)&&(_9.textContent=[a?`🎉 `+x.names[r.level]:``,i?`+`+i+` 🪙`:``,o?`📰 `+x.recent:``].filter(Boolean).join(` · `),_9.hidden=!1,(a||i)&&p5(`expand`),_x.matches||_9.animate([{opacity:0,scale:.7},{opacity:1,scale:1.06},{scale:1}],440),clearTimeout(v9),v9=window.setTimeout(()=>_9.hidden=!0,4200))}function b9(){if(x7===`story`)return g9(J,$.uid||`local`,!$.active);if(x7===`rail`)return c7();if(x7===`transit`)return l7();if(x7===`supply`)return function(){Q.dataset.view=`supply`;let e=Q.scrollTop,t=b7.commerce?.totals.map((e,t)=>{let n=(e,t,n)=>`<div class="supplyLine"><b>${e}</b><span>${g.output} ${t} · ${g.demand} ${n}</span></div><progress max="${n||1}" value="${Math.min(t,n)}"></progress>`;return`<article><strong>${g.products[t]} → ${W[e.store]}</strong><small>${W[e.farm]} · ${W[e.mill]}</small>${n(g.raw,e.raw,e.needed)}${n(g.goods,e.output,e.demand)}<div class="supplyLine"><b>${g.imported} · ${e.imports} ${g.units}</b><span>${e.demand?g.local+` %`+Math.round(100*Math.min(e.output/e.demand,1)):g.empty}</span></div></article>`}).join(``)??``;Q.innerHTML=`<div class="heading">${g.title}<button aria-label="${ma.close}">×</button></div><div class="goal">${g.auto}</div>${t}<button id="backBudget">${g.back}</button>`,Q.querySelector(`button`).onclick=()=>Q.close(),Z(`backBudget`).onclick=()=>{x7=`budget`,b9(),Q.scrollTop=0},Q.scrollTop=e}();if(x7===`families`)return function(){let e=Tx.selected&&J.board[K(Tx.selected)],t=e&&b7.houses.get(e);if(!e||!t){Q.close();return}let n=b7.labor.jobs.get(e)??[];Q.dataset.view=`families`;let r=E4(e,J.seed??0,n,t.covered),i=r.map((e,t)=>{let n=e.job?.kind,r=n&&F(n)?(h.roles[n]??h.clerk)+` · `+W[n]:h.seeking;return(t%4==0?`<h3>`+h.surnames[e.surname]+` `+h.family+`</h3>`:``)+`<div class="citizen"><b>`+(e.child?`🎒 `:`👤 `)+h.names[e.name]+`</b><small>`+(e.child?h[e.school]+` · `+(e.attends?h.students:h.unplaced):r+` · `+h[e.school])+`</small></div>`}).join(``),a=Q.scrollTop;Q.innerHTML=`<div class="heading">${h.open} · ${r.length}<button aria-label="${ma.close}">×</button></div><div class="goal">${h.effect} +${t.work} 🙂 · ${t.tax.toFixed(2)} 🪙</div>${i}<p class="houseNeeds"></p>`,Q.querySelector(`.houseNeeds`).textContent=nS(e),Q.querySelector(`button`).onclick=()=>Q.close(),Q.scrollTop=a}();if(x7===`decor`)return g7();if(x7===`roads`)return u7(r7,i7,a7);if(x7===`catalog`)return t7();Q.dataset.view=`budget`;let e=b7,t=h5.filter(e=>p6(J,e)>J.peak&&(e!==`fund`||$.active)).sort((e,t)=>p6(J,e)-p6(J,t))[0],n=t?hd.next+` · `+W[t]+` · `+p6(J,t)+` `+hd.people:hd.max,r=r6(J),i=r.east+r.west+1,a=Object.keys(P.rates),o=J.localRates,s=o?.[$.uid]??J.rate,c=J.wards?.find(e=>e.owner===$.uid),l=Q.querySelector(`#publicLedger`)?.open,u=e=>[J.wards?.find(t=>t.owner===e)?.name,$.owner(e)].filter(Boolean).join(` · `)||T.player;Q.innerHTML=`<div class="heading">${o?T.title:hd[x7]}<button aria-label="${ma.close}">×</button></div>
 <button id="storyOpen">🏅 ${x.names[S3(J.peak)]} · ${x.title} ›<small>📰 ${x.paper} · ${x.tabs[1]}</small></button><div class="goal">${n}</div><button id="supplyBtn">🌾 ${g.title} ›</button><div class="rows">${[[hd.tax,e.gross],[hd.fees,e.fees],...o?[[T.credit,S7(e.credit)]]:[],[hd.net,S7(e.net)],...o?[[T.city,``]]:[],[hd.population,e.people],[h.jobs,e.labor.employed+` / `+e.labor.slots],[h.idle,e.labor.workers-e.labor.employed],[h.unemployment,`%`+(e.labor.workers?Math.round(100*(1-e.labor.employed/e.labor.workers)):0)],[hd.happy,`%`+e.happiness],[hd.zone,i+` × `+(r.north+r.south+1)]].map(([e,t])=>`<div>`+e+`<b>`+t+`</b></div>`).join(``)}</div>
 ${o?T.rate:hd.rate}<div class="rates">${a.map(e=>`<button id="rate-`+e+`" aria-pressed="`+(e===s)+`">`+hd[e]+`<em>×`+P.rates[e].factor+` · `+S7(P.rates[e].mood)+` 🙂</em></button>`).join(``)}</div><div id="municipal"></div><p>${hd.growth}</p>`,Q.querySelector(`button`).onclick=()=>Q.close(),Z(`storyOpen`).onclick=()=>{x7=`story`,g9(J,$.uid||`local`,!$.active,!0)},Z(`supplyBtn`).onclick=()=>{x7=`supply`,b9(),Q.scrollTop=0};for(let e of a)Z(`rate-`+e).disabled=o?!c:!$.host,Z(`rate-`+e).onclick=()=>aS({type:`rate`,rate:e});if(o){let t=Z(`municipal`);c||(t.textContent=T.choose);let n=document.createElement(`details`);n.id=`publicLedger`,n.open=!!l;let r=document.createElement(`summary`);r.textContent=T.shared+` · `+e.support.size;let i=document.createElement(`p`);i.textContent=T.hint,n.append(r,i);for(let[t,r]of e.support){let e=document.createElement(`article`),i=document.createElement(`strong`);i.textContent=W[t.kind]+` (`+K(t)+`) · `+u(t.owner)+` · +`+r.credit+` 🪙`,e.append(i);let a=new Map;for(let e of r.homes){let t=e.owner??``;a.has(t)||a.set(t,[]),a.get(t).push(e)}a.size||e.append(document.createTextNode(T.none));for(let[t,n]of a){let r=document.createElement(`div`);r.textContent=u(t)+` · `+n.length+` `+T.home+` · `+n.map(e=>`(`+K(e)+`)`).join(`, `),e.append(r)}n.append(e)}t.append(n)}}function x9(e){x7=e,r7=i7=a7=!1,x7===`catalog`&&(E5=``,T5=`all`,Q.replaceChildren()),b9(),Q.showModal()}_7.onclick=()=>x9(`budget`);var S9=tb(rx,!0,!0),C9,w9,T9,E9,eS;function tS(e){return f3(e)?` · `+f3(e)+` `+hd.radius:``}function nS(e){let t=J.board[K(e)];if(!t)return i6(J,e)?``:Sd.outside;let n=b7.houses.get(t),r=t.kind;if(t.decor&&n2(t.decor))return m[t.decor]+` · `+(gx.rail().unserved.has(t)?b.idle:b.active);if(t.bus)return y.names[t.bus-1]+` · `+y.stop+` · `+y[gx.routes()[t.bus-1].status];if(r===`decor`)return t.decor?m[t.decor]:W.decor;if(r===`road`)return(Sv(e)?W.gate+` · `:``)+a[t.road??`street`];if(!b7.active.has(K(e)))return(F(r)?ce(r)?W.emptyHome:W.closed:W[r])+` · `+W.isolated;let i=x4(t)?` · 💼 `+(b7.labor.employers.get(t)??0)+`/`+x4(t):``,o=b7.commerce?.records.get(t);if(o&&(le(r)||ae(r))){let e=b7.commerce?.totals.find(e=>e.store===r||e.mill===r||e.farm===r),t=ae(r)?g.output+` `+o.output+` `+g.units:g.customers+` `+o.clients+tS(r),n=e?` · `+W[e.farm]+` → `+W[e.mill]+` → `+W[e.store]:``,a=e&&e.farm!==r?` · `+g.local+` `+o.local+` · `+g.imported+` `+o.imported+` · `+g.bonus+` +%`+Math.round(o.bonus*100):``;return W[r]+i+` · +`+o.income.toFixed(2)+` 🪙 · `+t+a+n}if(le(r))return W[r]+i+` · +`+P.shops[r].tax+` 🪙`+tS(r);if(n){let e=function(e){let t=t=>t.filter(t=>!t.some(t=>e.has(t))).map(e=>e[0]);return{public:t([[`park`,`garden`,`sports`,`pool`,`plaza`,`commons`,`stadium`],[`school`,`nursery`,`middle`,`high`,`university`,`library`],[`clinic`,`hospital`,`dental`,`ambulance`],[`fire`,`police`,`guard`,`rescue`]]),shops:t([[`market`,`mall`],[`cafe`,`bakery`,`restaurant`,`ice`,`pizza`,`patisserie`,`burger`],[`pharmacy`]])}}(n.covered),i=e=>e.map(e=>W[e]+(J.peak<p6(J,e)?` 🔒`+p6(J,e):``)).join(`, `),a=[e.public.length?ma.needs+` · `+i(e.public):``,e.shops.length?ma.shops+` · `+i(e.shops):``].filter(Boolean);return W[r]+` · `+hd.level+` `+t.level+` · `+y3(n.happy).icon+` %`+n.happy+` · +%`+n.bonus+` · `+Number(n.tax.toFixed(2))+` 🪙`+(n.beauty?` · 🌿 `+m.bonus+` +`+n.beauty:``)+(n.shopMood?` · 🏪 +`+n.shopMood:``)+`
`+(a.join(`
`)||ma.complete)}return r===`fund`?W.fund:se(r)?W[r]+` · −`+P.services[r].fee+` 🪙 · +%`+P.services[r].bonus+i+tS(r)+(b7.support.has(t)?`
`+b7.support.get(t).homes.length+` `+T.home+` · `+T.credit+` +`+b7.support.get(t).credit+` 🪙`:``):W[r]+` · `+W.linked}bx(new Set([...Object.keys(vv(J.board)),...sy(J.board),...py(J.board)]),l6(J)),i5.reset(J.board,l6(J),b7.houses),gx.reset(J.board,l6(J),x8(J.board,b7,J.day,J.seed??0),J.day),gx.update(performance.now()),h9();function rS(){E9=C9=c9=void 0,e5=!0,m5.textContent=`🪙 `+J.cash.toLocaleString(`tr-TR`);for(let e of Object.keys(f5))Z(e).setAttribute(`aria-pressed`,String(e===Y||e===`decor`&&Y===`grade`&&!!h7||e===`catalog`&&F(Y)));if(Z(`undo`).title=d.undo+` · `+(J.history?.filter(e=>e.owner===($.uid||`local`)).length??Number(!!J.last)),Z(`multi`).hidden=Y!==`remove`,Z(`multi`).textContent=d5?d.single:d.batch,Z(`undo`).disabled=!J.last||J.cash+J.last.cost<0,Z(`turn`).hidden=!(Y===`road`&&!y5&&I[b5].one)&&(Y!==`decor`||m7===`stop`||t2(m7)||!!n2(m7)),Z(`cancel`).hidden=Y===`move`,Z(`ok`).hidden=!X||!c5&&!d5,d5){if(!d5.length){l5=d.select,a5({}),Z(`ok`).hidden=!0;return}let e=b6(J,{type:`remove`,batch:d5,turn:0,at:d5[0]},$.uid||`local`);Z(`ok`).hidden=!1,Z(`ok`).disabled=!!e.error,l5=e.error?W[e.error]:d5.length+` `+d.refund+` +`+Math.abs(e.cost)+` 🪙`,a5(J.board,e.cells,!0,l6(J));return}if(!X){if(a5({}),Y===`decor`){l5=(m7===`stop`?y.names[s7-1]+` · `+y.hint:m[m7])+` · `+me[m7]+` 🪙`+(t2(m7)?` · `+b.trackHint:n2(m7)?` · `+b.access:m6(m7)?` · `+m.brush:h6(m7)?` · `+m.shore:``);return}if(Y===`grade`&&h7){l5=m[h7]+` · `+he[h7]+` 🪙`;return}if($.active&&xe(Y)){l5=_.prompt+` · `+(Y===`bridge`?_.bridge:W[Y])+` · `+L(Y)+` 🪙`;return}l5=u5?d.move+` · `+W[Y]+` · 0 🪙`:Y===`road`?v5?a[v5]+` · `+(v5===`circle`?P.rotary+` 🪙`:a.alignHint):o7?(o9(o7)?a.tunnel:a.fly)+` · `+a[o7]:y5?a.widen+` · `+a[b5]:a[b5]+` · `+I[b5].cost+` 🪙`+(ue(b5)?` · `+(b5===`cycle`?a.rideHint:a.quietHint):``):Y===`move`?``:(F(Y)?W[Y]+` · `+fv(Y):W.tips[Y])+(Y===`remove`?``:` · `+pe(Y)+` 🪙`);return}if($.active&&X.type===`remove`&&J.board[K(X.at)]?.owner!==$.uid){l5=o.errors.owner,Z(`ok`).disabled=!0,a5(J.board,[X.at],!0,l6(J));return}let e=$.active&&xe(X.type)?ab(J,X.type,X.at):b6(J,X,$.uid||`local`);if($.active&&!e.error&&$.council){let t=$.council,n=t.projects.find(e=>e.state===`open`),r=new Set(n?.site.split(`|`)??[]);if(e.cells.some(e=>{let n=t.plots[K(e)];return r.has(K(e))||n&&(n!==$.uid||xe(X.type))&&!J.board[K(e)]})){l5=_.reserved,Z(`ok`).disabled=!0,a5({},e.cells,!0,l6(J));return}}if(F(X.type)&&(!e.error||e.error===`funds`)&&(C9=e.board[K(X.at)]),Z(`ok`).disabled=!!e.error,l5=e.error?(e.error===`flat`&&F(X.type)?ma.dryLand:W[e.error])+(e.error===`locked`&&F(X.type)?` · `+p6(J,X.type)+` 👥`:``):(X.type===`road`&&X.road&&!X.widen&&!X.alignment&&!X.lift?a[X.road]:X.alignment?a[X.alignment]:X.lift?(o9(X.lift)?a.tunnel:a.fly)+` · `+a[X.lift]:X.widen?a.widen+` · `+a[b5]:X.decor?m[X.decor]:X.sculpt?m[X.sculpt]:W[Y])+(F(Y)?` · `+fv(Y):``)+` · `+(e.cost<0?`+`:`−`)+Math.abs(e.cost)+` 🪙`,$.active&&xe(X.type)&&!e.error&&(l5=_.prompt+` · `+(X.type===`bridge`?_.bridge:W[X.type])+` · `+e.cost+` 🪙`),X.decor||X.sculpt?(X.bus&&(e.error===`access`&&(l5=y.access),e.error||(E9=y2(e.board)[X.bus-1],l5=y.names[X.bus-1]+` · `+y[E9.status]+` · `+e.cost+` 🪙`)),e.error===`flat`&&(l5=m.dry),e.error===`shore`&&(l5=m.shore),e.error===`same`&&(l5=t2(X.decor)?b.overlap:m.unchanged),n2(X.decor)&&e.error===`access`&&(l5=b.access),e.error===`bounds`&&(l5=m.max),e.error===`occupied`&&X.sculpt&&(l5=m.open),!e.error&&e.cells.length>1&&X.decor&&(l5+=` · `+e.cells.length+` `+m.per)):!e.error&&X.type!==`remove`&&X.type!==`grade`&&!X.lift&&!ey(e.board).has(K(X.at))?l5+=` · `+W.isolated:C9&&!e.error&&(l5+=tS(C9.kind)),!e.error&&X.type===`road`){let t=e.cells.filter(t=>e.board[K(t)]?.kind===`bridge`&&!J.board[K(t)]).length;t&&(l5+=` · `+W.bridge+` × `+t)}o9(X.lift)?(c9={cells:e.error===`liftLength`&&X.end?[X.at,X.end]:e.cells,bad:!!e.error||X.lift===`unbore`},a5({})):a5(X.type===`remove`?J.board:X.sculpt||e.error&&(F(X.type)||X.decor)?{}:e.board,!e.error&&X.lift===`raise`?e.cells.map(t=>hy(e.board).get(K(t))??t):!e.error&&F(X.type)?[X.at]:e.cells,!!e.error||X.type===`remove`,l6(J))}function iS(e){f9.active&&f9.stop(),(s9||e!==`move`&&i9!==`off`)&&m9(`off`),d5=u5=void 0,Y=e,Z(`turn`).textContent=Y===`road`?[`→`,`↓`,`←`,`↑`][o5]:`↻ `+W.turn,s5=X=null,t5({type:`clear`}),rS()}function aS(e){if($.active){if(`at`in e&&xe(e.type)){$.propose(e.type,e.at).then(e=>{p5(e?`fund`:`error`),e&&iS(`move`)});return}e.type!==`day`&&$.play(e).then(t=>{p5(t?e.type:`error`),e.type===`ward`&&f9.result(t),!t&&e.type===`undo`&&(l5=d.blocked,e5=!0),t&&((`from`in e&&e.from||`batch`in e&&e.batch)&&iS(`move`),X=null,rS())});return}let t=x6(J,e,`local`);if(p5(t===J?`error`:e.type),t===J){e.type===`ward`&&f9.result(!1),e.type===`undo`&&(l5=d.blocked,e5=!0),n5.animate([{transform:`translateX(-53%)`},{transform:`translateX(-47%)`},{transform:`translateX(-50%)`}],180);return}let n=![`day`,`rename`,`expand`,`ward`].includes(e.type)||Object.keys(t.board).some(e=>t.board[e].level!==J.board[e].level);if(e.type===`day`&&J.day%5==0&&t9)try{yb({title:t9,city:J,camera:Tx})}catch{window.alert(f.auto)}n&&i5.track(!_x.matches&&`at`in e&&!(`from`in e&&e.from)?J.board:void 0,t.board,performance.now()),y9(J,t,`local`),J=t,e.type===`ward`&&f9.result(!0),(`from`in e&&e.from||`batch`in e&&e.batch)&&iS(`move`),r9(),h9(),n?wS():e.type===`day`&&gx.reset(J.board,l6(J),x8(J.board,b7,J.day,J.seed??0),J.day),e.type!==`day`&&(X=null),rS(),m5.animate([{transform:`scale(1.25)`},{transform:`scale(1)`}],300)}function oS(){o5=(o5+1)%4,X&&={...X,turn:o5},rS(),Z(`turn`).textContent=Y===`road`?[`→`,`↓`,`←`,`↑`][o5]:`↻ `+o5*90+`°`}for(let e of Object.keys(f5))Z(e).onclick=()=>e===`undo`?aS({type:`undo`}):e===`decor`?x9(`decor`):e===`road`?x9(`roads`):e===`catalog`?x9(`catalog`):iS(e);Z(`online`).addEventListener(`click`,r9),Z(`turn`).onclick=oS,Z(`cancel`).onclick=()=>iS(`move`),Z(`multi`).onclick=()=>{d5=d5?void 0:[],X=null,rS()},Z(`ok`).onclick=()=>{d5?d5.length&&aS({type:`remove`,at:d5[0],turn:0,batch:d5}):X&&aS(X)},rS();function sS(e){let t=CS(e);c5=e.pointerType!==`mouse`,t&&s5&&n7===void 0&&(t.x!==s5.x||t.z!==s5.z)&&(n7=Math.abs(t.z-s5.z)>Math.abs(t.x-s5.x)),X=t&&Y!==`move`?{type:Y,bus:Y===`decor`&&m7===`stop`?s7:void 0,decor:Y===`decor`?m7:void 0,sculpt:Y===`grade`?h7:void 0,from:u5,at:Y===`road`&&v5===`circle`?t:s5??t,alignment:Y===`road`?v5:void 0,end:t,road:b5,lift:Y===`road`?o7:void 0,widen:Y===`road`&&y5,turn:o5,round:!0,zFirst:n7}:null,rS()}var cS=document.createElement(`button`);cS.id=`familyBtn`,cS.textContent=h.open,cS.onclick=()=>x9(`families`);var lS=document.createElement(`div`);lS.id=`editTools`,lS.innerHTML=`<button id="moveLot">${d.move}</button><button id="copyLot">${d.copy}</button>`,lS.onclick=e=>{let t=Tx.selected;if(!t)return;let n=J.board[K(t)];if(!n||!F(n.kind)||$.active&&n.owner!==$.uid)return;let r=e.target===Z(`moveLot`);(r||e.target===Z(`copyLot`))&&(iS(n.kind),r?u5={x:t.x,z:t.z}:e7(n.kind),rS())};var uS=document.createElement(`div`);uS.id=`meter`,uS.hidden=!0,document.body.append(uS);var dS=0,fS=0;function pS(){if(tx.render(rx,ix),uS.hidden)return;let e=performance.now();if(!dS)dS=e,fS=0;else if(fS++,e-dS>=1e3){let t=performance.memory;uS.textContent=Number((fS*1e3/(e-dS)).toFixed(1))+` FPS · `+tx.info.render.triangles.toLocaleString(`tr-TR`)+` `+p.tri+(t?` · `+p.heap+` `+Math.round(t.usedJSHeapSize/1048576)+` MiB`:``),fS=0,dS=e}}function mS(){let{x:e,z:t,angle:n,scale:r,selected:i}=Tx;Ex=Math.max(innerWidth/23,innerHeight/16,Math.min(innerWidth,innerHeight)/12)*r;let a=innerWidth/(2*Ex),o=innerHeight/(2*Ex);Object.assign(ix,{left:-a,right:a,top:o-0/(2*Ex),bottom:-o-0/(2*Ex)}),ix.position.set(e+40*Math.sin(n),45,t+40*Math.cos(n)),ix.lookAt(e,0,t),ix.updateProjectionMatrix();let s=function(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s=Math.abs(a),c=Math.abs(o),l=r/.747,u=n*s+l*c,d=n*c+l*s;function f(r,i,u=0){let d=r-e,f=i-t,p=u*(s+c);return Math.abs(d*a-f*o)<=n+p&&Math.abs(d*o+f*a)<=l+p}return{includes:f,regions:function(){let n=[];for(let r=fb(e-u-7);r<=fb(e+u+7);r++)for(let e=fb(t-d-7);e<=fb(t+d+7);e++)f((r+.5)*8-.5,(e+.5)*8-.5,11)&&n.push(r+`,`+e);return n}}}(e,t,a,o,n),c=i5.display(s,r<db[ex].lod);(yx(e,t,a,o,n)||c)&&(ax.position.set(e-23,34,t+10),ax.target.position.set(e,0,t),tx.shadowMap.needsUpdate=!0),ix.updateMatrixWorld();let l=Y===`road`&&o9(o7);a9.draw(ix,J.board,l6(J),Ex,s9?`map`:l?`tool`:null,l?c9:void 0),E7.draw(ix,e,t,Ex,s9||Y===`road`&&(!!v5||!!o7)),Cx.visible=!!i,i&&Cx.position.set(i.x,te(i.x,i.z,l6(J))+.08,i.z),function(e){let t=E9??(e?.bus?gx.buses().find(t=>t.line.id===e?.bus)?.line:void 0);if((t||eS)&&(t===eS||(eS=t,w9=void 0,S9(J.board,t?.status===`active`?[...new Set(t.path)]:[],!1,l6(J)),t))||(e&&f3(e.kind)||(e=void 0),e===w9&&(!e||T9===J.board)))return;w9=e,T9=J.board;let n=e?[...p3(J.board,[e],f3(e.kind),b7.active).keys()].map(e=>J.board[e]):[];S9(J.board,n,!1,l6(J))}(X?C9:Y===`move`&&i?J.board[K(i)]:void 0);let u=l5||i&&nS(i)||(i?[i.water?ma.water:te(i.x,i.z,l6(J))>.01?ma.hill:ma.land,i.x+21,i.z+21].join(` · `):ma.hint),f=i?J.board[K(i)]:void 0,p=f?.shared?_.public:$.owner(f?.owner),m=$.active&&f?.owner!==$.uid,h=m&&f?Object.values(f.names??{}).join(` · `):``;n5.classList.toggle(`needs`,!!f&&(ce(f.kind)||le(f.kind)||ae(f.kind))&&Y===`move`),r5.display(p&&Y===`move`?[h,u,p].filter(Boolean).join(` · `):u,i&&Y===`move`&&!Sv(i)&&!m?J.board[K(i)]:void 0),i&&f&&F(f.kind)&&!m&&Y===`move`?(n5.contains(lS)||n5.append(lS),Z(`copyLot`).disabled=p6(J,f.kind)>J.peak,Z(`copyLot`).title=Z(`copyLot`).disabled?d.locked+` `+p6(J,f.kind):pe(f.kind)+` 🪙`):lS.remove(),Y===`move`&&f&&b7.houses.has(f)?n5.contains(cS)||n5.append(cS):cS.remove(),pS();let g=[];for(let{node:e,point:t,height:n}of w7){if(e.classList.contains(`wardLabel`)&&!f9.active&&(r>.95||i9!==`off`)||!s.includes(t.x,t.z,6)){e.hidden||=!0;continue}!e.classList.contains(`mood`)&&!e.classList.contains(`placeTag`)&&(e.hidden=!1);let i=new V(t.x,n+te(t.x,t.z,l6(J)),t.z).project(ix),a=(1+i.x)*innerWidth/2,o=(1-i.y)*innerHeight/2;if(e.classList.contains(`mood`)&&(e.hidden=a<-20||o<-20||a>innerWidth+20||o>innerHeight+40,e.hidden))continue;let c=e.classList.contains(`placeTag`)?Math.min(92,14+(e.textContent?.length??0)*3.6):20;e.classList.contains(`placeTag`)&&(e.hidden=Y!==`move`||g.some(e=>Math.abs(e.x-a)<e.w+c&&Math.abs(e.y-o)<32),e.hidden)||(g.push({x:a,y:o,w:c}),e.style.left=(1+i.x)*innerWidth/2+`px`,e.style.top=(1-i.y)*innerHeight/2+`px`)}e5=!1}function hS(){tx.setPixelRatio(Math.min(devicePixelRatio,db[ex].ratio)),tx.setSize(innerWidth,innerHeight),mS()}window.onresize=hS,hS();var gS=document.querySelector(`dialog`);gS.querySelector(`button`).onclick=()=>gS.close(),document.querySelectorAll(`nav button,aside button`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.id;t!==`audio`&&t!==`layers`&&(t===`help`?gS.showModal():t===`chatButton`?$.chat():t5(t===`home`?{type:`reset`}:t===`left`||t===`right`?{type:`rotate`,value:t===`left`?-.3:.3}:{type:`zoom`,value:t===`plus`?1.24:1/1.24}))}));var _S=new Set;window.onkeydown=e=>{f9.modal.open||(E7.modal.open?e.code===`Escape`&&E7.modal.close():$.panel.open||gS.open||Q.open||r5.modal.open||(TS&&e.code===`Escape`?nC(!1):(_S.add(e.code),e.code===`Escape`&&iS(`move`),e.code===`KeyR`&&(Y===`decor`||Y===`road`&&!y5&&I[b5].one)&&oS())))},window.onkeyup=e=>_S.delete(e.code);var vS=performance.now();function yS(e){let t=Math.min(.05,(e-vS)/1e3)*480/Ex;vS=e;let n=+_S.has(`KeyD`)-_S.has(`KeyA`),r=+_S.has(`KeyS`)-_S.has(`KeyW`);!n&&!r||E7.modal.open||$.panel.open||gS.open||Q.open||r5.modal.open||t5({type:`pan`,dx:n*t,dz:r*t});let i=!_x.matches&&!E7.modal.open&&!Q.open&&!$.panel.open&&!gS.open&&!r5.modal.open&&e-vx>db[ex].interval;i5.progress(e,ex,_x.matches)&&(e5=!0,tx.shadowMap.needsUpdate=!0),i&&(hx(e),vx=e),e5&&!i&&hx(e),e5?mS():i&&pS(),!uS.hidden&&dS&&e-dS>3e3&&uS.textContent!==p.idle&&(uS.textContent=p.idle,dS=0),requestAnimationFrame(yS)}requestAnimationFrame(yS),nx.oncontextmenu=e=>e.preventDefault(),nx.onwheel=e=>{e.preventDefault(),t5({type:`zoom`,value:Math.exp(-.001*e.deltaY)})};var bS=new Map,xS=null;window.onblur=()=>{s5=null,_S.clear(),bS.clear(),xS=null};var SS=e=>new yi(e.clientX,e.clientY);nx.onpointerdown=e=>{nx.setPointerCapture(e.pointerId),bS.set(e.pointerId,SS(e)),f9.drawing&&!e.button&&bS.size===1?(f9.down(CS(e)),xS=null):(bS.size>1?(f9.cancel(),s5=X=null,rS()):!e.button&&(Y===`road`||Y===`decor`&&m6(m7))&&(n7=void 0,s5=CS(e),sS(e)),xS=!e.button&&bS.size===1?SS(e):null)},nx.onpointermove=e=>{if(f9.dragging){f9.move(CS(e));return}$.active&&$.ready()&&$.signal(CS(e),Y);let t=bS.get(e.pointerId);if(!t){!d5&&Y!==`move`&&e.pointerType===`mouse`&&!e.buttons&&sS(e);return}if(s5){sS(e);return}let n=SS(e);if(!(xS&&xS.distanceTo(n)<6)){if(xS=null,bS.set(e.pointerId,n),bS.size===2){let e=[...bS.values()].find(e=>e!==n),r=t.clone().sub(e),i=n.clone().sub(e);Math.min(r.length(),i.length())>5&&(t5({type:`zoom`,value:i.length()/r.length()}),t5({type:`rotate`,value:i.angle()-r.angle()}))}else e.buttons&2?t5({type:`rotate`,value:(n.x-t.x)*.008}):t5({type:`pan`,dx:(t.x-n.x)/Ex,dz:(t.y-n.y)/Ex/.7474})}},nx.onpointercancel=e=>{f9.cancel(),s5=X=null,rS(),bS.delete(e.pointerId),xS=null},nx.onpointerup=e=>{if(bS.delete(e.pointerId),f9.dragging){f9.up(CS(e));return}if(d5){if(!xS)return;xS=null;let t=CS(e);if(!t)return;let n=d5.findIndex(e=>K(e)===K(t)),r=J.board[K(t)];if(n>=0)d5.splice(n,1);else if(!r||Sv(t)||$.active&&r.owner!==$.uid||d5.length>=24){l5=r?Sv(t)?W.entry:d5.length>=24?d.limit+` 24`:o.errors.owner:W.empty,e5=!0;return}else d5.push(t);rS();return}if(s5||xS&&Y!==`move`){sS(e),s5=xS=null,X&&!c5&&aS(X);return}if(TS){xS=null;return}if(!xS)return;xS=null;let t=CS(e);$.signal(t,Y,!0),t?(t5({type:`select`,...t}),J.board[K(t)]?.kind===`fund`&&$.openFund()):t5({type:`clear`})};function CS(e){if(Y===`road`&&o7===`unbore`){let t=a9.pick(e.clientX,e.clientY,Ex);if(t)return t}let t=new um;t.setFromCamera(new yi(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),ix);let n=0,r=new V;for(let e=0;e<9;e++)t.ray.intersectPlane(new el(new V(0,1,0),-n),r),n=te(r.x,r.z,l6(J));if(Y===`road`&&o7&&!o9(o7)&&o7!==`raise`){let e=new V;for(let r of[.91,.65,.35]){t.ray.intersectPlane(new el(new V(0,1,0),-n-r),e);let i={x:Math.round(e.x),z:Math.round(e.z)};if(hy(J.board).has(K(i)))return i}}let i=Math.round(r.x),a=Math.round(r.z);return ne(i,a,l6(J))?!f9.drawing&&(Y===`move`||Y===`remove`)?yv(J.board,{x:i,z:a}):{x:i,z:a}:null}function wS(){sx.reset(J.board),bx(new Set([...Object.keys(vv(J.board)),...sy(J.board),...py(J.board)]),l6(J)),i5.reset(J.board,l6(J),b7.houses),gx.reset(J.board,l6(J),x8(J.board,b7,J.day,J.seed??0),J.day),gx.update(performance.now()),tx.shadowMap.needsUpdate=!0}var TS=!1,ES=document.createElement(`button`);ES.id=`cameraMenu`,ES.title=u.camera,ES.setAttribute(`aria-label`,u.camera),ES.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M2 7H7L9 4H15L17 7H22V20H2Z"/><circle cx="12" cy="13" r="4"/></svg>`,l9.after(ES);var eC=document.createElement(`dialog`);eC.id=`views`;var tC=document.createElement(`div`);function nC(e){TS=e,e&&iS(`move`),document.body.classList.toggle(`photo`,e),E7.group.visible=!e,xx(!e),mS()}function rC(){let e=`views5-`+($.active?new URL(location.href).searchParams.get(`city`):`solo-`+J.seed);eC.innerHTML=`<div class="heading">${u.camera}<button id="closeViews">×</button></div><button id="photo">${u.photo}</button>`,eC.insertAdjacentHTML(`beforeend`,`<fieldset id="quality"><legend>${p.title}</legend>${Object.keys(db).map(e=>`<button id="quality-${e}" aria-pressed="${e===ex}">${p[e]}</button>`).join(``)}</fieldset><button id="monitor" aria-pressed="${!uS.hidden}">${p.monitor}</button>`),eC.insertAdjacentHTML(`beforeend`,`<fieldset id="skyOptions"><legend>${S.title}</legend>${Ce.map((e,t)=>`<button id="sky-${e}" aria-pressed="${cx===e}">${[`📅`,`🌧️`,`☀️`,`🍂`,`❄️`,`🌙`][t]} ${S[e]}</button>`).join(``)}<small>${S.hint}</small></fieldset>`);for(let e of Ce)Z(`sky-`+e).onclick=()=>{cx=e,dx=-1e3,e5=!0,eC.close()};Z(`monitor`).onclick=()=>{uS.hidden=!uS.hidden,dS=fS=0,uS.textContent=p.idle,Z(`monitor`).setAttribute(`aria-pressed`,String(!uS.hidden))};for(let e of Object.keys(db))Z(`quality-`+e).onclick=()=>{if(e===ex)return;ex=e;try{localStorage.setItem(`quality`,e)}catch{}let t=db[e].shadow;tx.shadowMap.enabled=!!t,ax.shadow.map?.dispose(),ax.shadow.map=null,ax.shadow.mapSize.setScalar(t||1024),tx.shadowMap.needsUpdate=!0;for(let t of eC.querySelectorAll(`#quality button`))t.setAttribute(`aria-pressed`,String(t.id===`quality-`+e));hS()};Z(`closeViews`).onclick=()=>eC.close(),Z(`photo`).onclick=()=>{eC.close(),nC(!0)};for(let t=1;t<=3;t++){let n=e+`-`+t,r;try{r=JSON.parse(localStorage.getItem(n)||`null`)}catch{}let i=r&&[r.x,r.z,r.angle,r.scale].every(Number.isFinite)&&r.scale>0,a=document.createElement(`div`);a.innerHTML=`<button id="view${t}" ${i?``:`disabled`}>${u.slot} ${t}</button><button id="save${t}" ${i?`class="remove"`:``}>${i?u.remove:u.save}</button>`,eC.append(a),i&&(Z(`view`+t).onclick=()=>{eC.close();let{x:e,z:t,angle:n,scale:i}=r;Tx={...re,x:e,z:t,angle:n,scale:i},iS(`move`),mS(),r9()}),Z(`save`+t).onclick=()=>{let{x:e,z:t,angle:r,scale:a}=Tx;try{i?localStorage.removeItem(n):localStorage.setItem(n,JSON.stringify({x:e,z:t,angle:r,scale:a}))}catch{window.alert(u.failed)}rC()}}eC.open||eC.showModal()}tC.id=`photoTools`,tC.innerHTML=`<button id="snap">${u.download}</button><button id="leavePhoto">${u.exit} ×</button>`,document.body.append(eC,tC),Z(`leavePhoto`).onclick=()=>nC(!1),Z(`snap`).onclick=()=>{mS(),nx.toBlob(e=>{if(!e)return window.alert(u.failed);let t=document.createElement(`a`);t.download=`Ciykent-`+Date.now()+`.png`,t.href=URL.createObjectURL(e),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)})},ES.onclick=rC;export{v6 as a,P as c,n6 as i,i8 as n,w3 as o,s6 as r,l3 as s,c8 as t};