<!-- source-sha256: 329a7a6293a54911df3832c466789d248a5f97aed1aa75861a806547ba9350eb -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenDiagnose

Windows ve Linux için bir uygulama olup oyunlarınızı, bilgisayarınızı ve internet bağlantınızı izler ve bir çökme veya düşüş hakkında her şeyi tek bir okuyabileceğiniz raporda toplar.

Ücretsiz ve açık kaynaklıdır: bu depodaki kod, indirmelerin oluşturulduğu tam koddur, böylece herkes çalıştırmadan önce ne yaptığını kontrol edebilir.

> [!WARNING]
> **Yanlış kullanıldığında, Windows veya internet bağlantınızın davranışını değiştirebilir.** Çoğunlukla sadece okur,
> ancak **⚡ … benim için** butonları Windows ayarlarını (ağ kartının ayarlarını) değiştirir ve bir oyun için çökme dökümleri etkinleştirilebilir. Ağ düzeltmelerinin her birinin bir **Geri Al** seçeneği vardır. Her seferinde tek bir düzeltme kullanın ve bir şey kötüleşirse **Geri Al** tuşuna basın.
> **Oyun ayarları** sekmesi bir oyunun ayar dosyasını (veya kayıt defteri anahtarını) yalnızca **Değişiklikleri kaydet**'e bastığınızda yazar,
> önceki halinin bir kopyasını tuttuktan sonra: **Geri koy** onu geri getirir.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

| Oyunlarınız | Çökme Raporu |
|---|---|
| [![Oyunlar Sekmesi](screenshots/games.png)](screenshots/games.png) | [![Bir Çökme Raporu: Ne oldu, ne denemeli, geri alabileceğiniz düzeltmeler, kanıt](screenshots/report.png)](screenshots/report.png) |
| **Tüm Raporlar: Çökme Geçmişi, Örüntüler, Liste** | **PC ve İnternet ( "PC'mi İzle" ve "İnternetimi İzle" açıkken)** |
| [![Tüm Raporlar](screenshots/reports-all.png)](screenshots/reports-all.png) | [![PC Sekmesi](screenshots/pc.png)](screenshots/pc.png) |
| **Ayarlar (her şey başlangıçta)** | **Güncellemeleri Kontrol Et** |
| [![Ayarlar Sekmesi](screenshots/settings.png)](screenshots/settings.png) | [![Güncelleme Ekranı](screenshots/update.png)](screenshots/update.png) |
| **Oyun ayarları: her oyunun ayarlarını nerede tuttuğu ve ayarların kendisi** | **Raporlar: bir çökme ve en çok çökmeye göre sıralanmış oyun listesi** |
| [![Oyun ayarları sekmesi](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Oyun listesi sıralanmış bir rapor](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Oyunu Seç: Steam'de Ara | Oyunu Seç: PCGamingWiki'de Ara |
|---|---|
| [![Bu oyun nedir? Steam'de Ara sonrası](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Bu oyun nedir? PCGamingWiki'de Ara sonrası](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Bu resimlerdeki oyunlar ve PC'ler örnek amaçlı uydurulmuştur.

## Ne İşe Yarar

Dört sekme: **Oyunlar**, **Raporlar**, **Oyun ayarları** ve **PC**; üstte **Güncellemeleri kontrol et**'in yanında **Ayarlar**.

- **Oyun çökmesi.** İzlemek istediğiniz oyunları seçersiniz. Bunlardan biri kendi kendine kapanır, donar veya bir hatayla çıkarsa, uygulama o oyunun günlük dosyalarını, çökme dökümlerini ve sistemin o anda kaydettiği bilgileri bir rapora toplar; olası neden en üstte yer alır. Raporlar, yardım edebilecek birine göndermek için .zip olarak dışa aktarılabilir.
- **PC ve internet izleme.** İşlemci, bellek, ekran kartı, sürücüler ve bağlantı, canlı olarak gösterilir. Bir sorun olduğunda (bellek neredeyse dolu, ekran kartı çok ısınıyor, bağlantı kesiliyor) zamanla birlikte kaydedilir.
- **Sağlık kontrolü.** Sistemin günlüklerindeki hatalar, boş alan, sürücüler, bellek gibi sık karşılaşılan sorunlara bir bakış.
- **Oyun ayarları** (Windows, kendi sekmesi). Bilgisayarda oyunların ayarlarını tuttuğu her yerin haritası (Documents\My Games, Documents, AppData, Saved Games, `HKEY_CURRENT_USER\Software` altındaki kayıt defteri, izlenen her oyunun kendi klasörü, Steam'in `userdata` bulut kopyaları) ve her birinde bulunanlar. Bir oyunun ayar dosyalarını basit adlarla anlaşılır ayarlar olarak (Ekran, Grafik, Ses, Kontroller), pencere modu için seçenekler ve kalite için kaydırıcılarla ya da dosyanın kendisi olarak görmek için bir oyun seçin. **Değişiklikleri kaydet**'e basana kadar hiçbir şey yazılmaz ve önce dosyanın önceki halinin bir kopyası tutulur (**Yedekler**, **Geri koy**). Yüklü olmayan bir oyun, ayarlarının nerede olacağını gösterir. Tam olarak neyi okuyup yazdığı için **Bilgisayarınızda neye dokunur** bölümüne bakın.
- **Raporlar, oyun listesi istediğiniz gibi sıralı:** A–Z, en yeni rapor, en çok rapor veya en çok çökme (bu bilgisayarda hatırlanır).
- **Çökme raporları az yer kaplar.** Aynı oyunun önceki bir raporunda zaten bulunan bir çökme dökümü yeniden kopyalanmaz (bulunduğu yerde okunur) ve büyük bir döküm (32 MB veya daha fazla) yalnızca o oyunun en yeni 2 raporunda tutulur (eskiler onun söylediğini tutar). **Ayarlar → Çökme raporları için alan** (başta Sınır yok; 1, 2, 5 veya 10 GB): aşıldığında önce eski raporların büyük dökümleri, sonra en eski raporlar gider; her oyunun en yeni raporu her zaman tutulur.
- **Desenler.** Raporlar sekmesi ayrıca raporları birlikte de inceler: aynı oyunun tekrar tekrar başarısız olması, farklı oyunların çökmelerinde aynı sürücü dosyasının bulunması veya birkaç oyunun birbirine çok yakın zamanlarda başarısız olması (bu, sorunun oyunlardan değil PC'den kaynaklandığını gösterir).
- **Web'den düzeltmeler.** Bir rapor, o oyun ve o hata için web'de arama yapan düğmeler içerir.
- **Raporu paylaşma.** .zip olarak dışa aktarın; önce .zip'in her dosyasındaki kullanıcı adınızı ve PC'nizin adını yıldızlarla değiştirmeyi seçebilirsiniz (PC'nizde saklanan rapor değişmez).
- **Discord'da yardım isteme.** **Discord için Kopyala** raporun kısa bir sürümünü panoya koyar (kullanıcı ve PC adlarınız gizlenmiş halde), yapıştırmaya hazır.
- **Çökme geçmişi.** Raporlar sekmesi, son zamanlarda en çok sorunu olan oyunları ve bir oyun için: kaç tane, son 7 ve 30 gün, başarısız olmadan önce genellikle ne kadar süre çalıştığı, sorun türleri ve son 12 hafta için haftalık bir çubuk gösterir.
- **Geri alınabilen düzeltmeler** (Windows). Bir raporda, tek tek deneyebileceğiniz değişiklikler ve bir arama. Yalnızca o oyun için: tam ekran optimizasyonları kapalı, yüksek performanslı ekran kartı, yönetici olarak çalıştır (oyuna PC'nize tam erişim verir, Windows her başlatıldığında sorar ve bazı oyunlar veya hile önleme yazılımları bu şekilde çalışmayı reddeder), oyun kendi yüksek DPI ölçeklemesini yapar, Otomatik HDR kapalı, pencere oyunları için optimizasyonlar kapalı, Windows 8 veya Windows 7 uyumluluk modu. Her oyun için: Xbox Game Bar'ın arka plan kaydı kapalı, yakalamaları kapalı, denetleyicinin Xbox düğmesi artık açmıyor, Oyun Modu kapalı, pencere oyunları için değişken yenileme hızı kapalı ve Windows'un Yüksek performans güç planı. Hiçbir şey **Devreye Al**'a basana kadar değişmez; **Geri Al** daha önce ne olduğunu geri getirir ve Tehlike Bölgesi'ndeki Sıfırla ve Kaldır hepsiyle geri alır. Uygulamanın etkinleştirdiği her düzeltme, kendi raporlarınızdan PC'nizdeki 7 gün öncesi ve sonrasındaki sorun raporlarını gösterir ve yardımcı olanlar önce listelenir.
- **Oyunu bir pencerede başlat.** Unity, Unreal Engine veya Source üzerine inşa edilmiş oyunlar için bir rapor, o oyunu bir pencerede veya kenarlıksız başlatan başlatma seçeneğini gösterir, başlatıcısına yapıştırmak için. Uygulama, oyunun yanındaki dosyalardan motoru anlar; kendisi hiçbir şeyi değiştirmez.
- **Bir oyun için bilinen sorunlar ve yamalar.** Bir raporda, her site için bir düğme, yalnızca bastığınızda sorulur: [PCGamingWiki](https://www.pcgamingwiki.com) (oyunun düzeltme bölümlerinin başlıkları, her biri wiki'yi açar), Steam (oyunun en son haberleri ve yama notları; sorunun işaret edildiği günden önceki 3 günden biri), ve Linux'ta [ProtonDB](https://www.protondb.com) ve [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Onların altında, **Denenecek daha fazla şey**: uygulamanın kendi düzeltme listesi, bu sayfadan yeni bir uygulama sürümü olmadan güncellenir.
- **Yanlış oyun mu? Kendiniz seçin.** Uygulama, bir oyunun program dosyası ayrıntılarından bir ad belirler, bu başka bir sürümün adı olabilir. Bir oyunda **Oyunu Seç…** veya bir raporda **Yanlış oyun mu?** adını ayarlar ve isterseniz hangi oyun olduğunu: **Steam'de Ara** ve **PCGamingWiki'de Ara** (her biri yalnızca bastığınızda) yazdığınız adla eşleşmeleri listeler veya oyunun Steam bağlantısını veya numarasını yapıştırırsınız. Ad, o oyunun raporları ve aramaları için kullanılır, yama notları için Steam numarası ve rapor üzerindeki düğme için PCGamingWiki sayfası.
- **Bir raporda hızlı düzeltmeler.** **Oyun dosyalarını doğrula** oyunun başlatıcısından dosyalarını kontrol etmesini ister: Steam kendisi kontrol eder, Epic Games Launcher kendi doğrulamasını açar, GOG Galaxy oyunun sayfasını açar ve Battle.net, EA uygulaması, Ubisoft Connect ve Xbox uygulaması için onarımlarının nerede olduğunu söyler; **Gölge önbelleğini temizle…** grafik sürücülerinin gölge önbelleğini ve oyunun Steam önbelleğini boyutlarını gösterdikten sonra temizler (kendileri tarafından yeniden oluşturulurlar).
- **Sürücü değişiklikleri.** Raporlar sekmesi, sorunların grafik sürücüsü veya sistem güncellendikten sonra başladığında gösterir.
- **İnternet kesintileri araştırıldı.** Bir kesintiden sonra, uygulama ağ kartının adını, sürücüsünü ve ayarlarını okur ve ne denemenizi gerektiğini söyler. Bir **… benim için** düğmesi kartınızın bir ayarını sizin için değiştirir (Windows önce sorar) ve **Geri Al** onu geri koyar. **Kesinti raporu**, her kesintiyi zamanı ve süresiyle birlikte, sağlayıcınıza göndermek için listeler.
- **Sizin değiştirdiğiniz şeyler.** Kendiniz yaptığınız değişiklikleri (örneğin "yeni Cat 6 kablosu"), uygulamanın sizin için yaptığı değişikliklerin yanına, her birinden sonraki günlük kesinti sayısıyla birlikte not edin, böylece yardım edip etmediğini görebilirsiniz.
- **Yapay zekâyla açıkla (isteğe bağlı).** Bir rapor veya sorun, Ayarlar → Yapay zekâ'da seçtiğiniz yapay zekâ tarafından, her zaman kendi anahtarınızla açıklanabilir: Claude, OpenRouter (ücretsiz modeller işaretli, her modelin bağlam boyutu gösterilir ve liste en büyük bağlama veya en düşük fiyata göre sıralanabilir), OpenAI uyumlu herhangi bir hizmet ya da bilgisayarınızda yerel bir yapay zekâ modeli. **Bunu sor**, PC sekmesindeki bir sorunla ilgili bir soru alır. **Her raporu ayrı ayrı açıkla**, yeni bir çökme raporunu ilk açtığınızda açıklar. Bunların hepsi siz ayarlayana kadar kapalıdır.
- **AI, istediğinizde görüş alanınızdan çıkar.** Ayarlar → AI → **AI özelliklerini göster** başlar: açana kadar, uygulamanın herhangi bir yerinde AI ile ilgili hiçbir şey gösterilmez (Açıkla veya Sor düğmeleri, AI ayarları), her AI ayarı kapalıdır ve hiçbir şey bir AI'ye gönderilmez. Tekrar kapatmak, AI ayarlarını da kapatır.
- **Uzun listeler düzenli kalır.** Uzun olabilecek her listenin bir arama kutusu vardır ve biriken her şey atılabilir, gizlenebilir veya arşivlenebilir.
- **"Şununla yapıldı" bağlantısı (varsayılan olarak kapalı).** Bir rapordaki **Özeti kopyala** ve **Discord için kopyala**'nın yanında bir onay kutusu **"Şununla yapıldı" bağlantısı ekle** bulunur. İşaretlendiğinde, kopyalanan metin boş bir satır ve `aGoldenDiagnose ile yapıldı · github.com/SirGoldenTaco/agoldendiagnose-app` ile biter. Başka hiçbir şey eklenmez ve hiçbir şey gönderilmez; uygulama bu PC'deki tercihlerinizi hatırlar.
- **Sizin seçtiğiniz güncellemeler.** **Güncellemeleri kontrol et** en üstte bulunur. Uygulama, Ayarlar → Uygulama açıldığında güncellemeleri kontrol et'i (varsayılan olarak kapalı) açana kadar kendisi kontrol etmez. Yeni bir sürüm olduğunda, düğme **v…'ye güncelle**'ye dönüşür. **Ayarlar → Güncellemeler** ayrıca, zaten sahip olduğunuz sürüm olsa bile en son sürümü yeniden yükleyen **Zorla güncelle**'ye sahiptir (bir güncelleme takıldığında kullanışlıdır). **Ayarlar → Güncellemeler → Güncellemeleri kontrol ettiğimde hemen yükle** (varsayılan olarak kapalı): açık, başlattığınız bir kontrol doğrudan bulunan sürüm için **Onayla ve güncelle** ekranına gider; kapalı, yalnızca bulduğunu gösterir ve **v…'ye güncelle**'yi bekler.
- **Sizin görünümünüz.** Koyu, Açık veya AMOLED teması, metin boyutu ve tepsiye küçültme veya kapatma.
- **Kurulumu başlat.** İlk açtığınızda (ve bir güncellemeden sonra), kısa bir kurulum her ayardan tek tek geçer, hepsi açana kadar kapalıdır. **Kurulumu atla** her şeyi kapalı bırakır; **Ayarlar → Kurulumu başlat → Kurulumu tekrar çalıştır** tekrar çalıştırır.
- **Çıkmadan önce sor** (varsayılan olarak kapalı): X ve **Çıkış** önce sorar. Soruda **Tekrar sorma** kutusu vardır: işaretleyip **Çıkış**'a basmak bu ayarı tekrar kapatır.
- **Ayarlar → Tehlike Bölgesi** (açana kadar katlanmış): **Uygulamayı sıfırla**, **Kaldır** ve **Kaldır ve ayarlarını sil**. Her düğme 3 kez basılmalıdır, ardından uygulama bir kez daha sorar ve tam olarak neyin silineceğini gösterir. Onunla kaydettiğiniz dosyalar kalır.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français (elle ile çevrildi), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. Diğer 13 dil yerel bir yapay zeka
modeli ile çevrildi ve ardından kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

İlk kurulum, sizden dilinizi sorar (Windows'taki gibi veya bir dil). **Settings → Language** istediğiniz zaman değiştirebilir: katlanabilir bir menü, bir arama kutusu içerir (dilin kendi adıyla, İngilizce adıyla veya koduyla). Tüm metin uygulamanın içindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez. Kilitlenme raporları, kopyalar ve yapay zeka yanıtları dili takip eder; oyun günlükleri ve Windows'un kendi mesajları olduğu gibi kalır.

## İndirme ve Çalıştırma

Her şey her iki sistemde de **kapalı** olarak başlar: ilk açtığınızda **Ayarlar** içindeki her anahtar kapalıdır, bilgisayarınızı izleme, internetiniz ve oyunlarınız, bildirimler, Windows ile başlatma, çalışır durumda tutma, sistem tepsisi seçenekleri, yapay zeka seçenekleri ve **Uygulama açıldığında güncellemeleri kontrol et** dahil. (Belleğin neredeyse dolu sayılması gibi değerler olan birkaç ayar makul bir değerle başlar, ancak izlemeyi açana kadar hiçbir şey yapmaz.) **Ayarlar**'ı açın ve istediğiniz ayarları etkinleştirin.

**Windows 10 ve 11 (64-bit)**

1. **aGoldenDiagnose.exe** dosyasını [en son sürümden](../../releases/latest) edinin.
2. İstediğiniz herhangi bir klasörden (İndirilenler, Masaüstü, bir USB sürücü…) çalıştırın. Kurulacak bir şey yoktur ve .exe dosyasını daha sonra başka bir yere taşıyabilirsiniz: çalışmaya devam eder.

.exe dosyasının bulunduğu yerin herhangi bir yerinde, uygulamanın sakladığı her şey tek bir klasörde toplanır: `C:\Users\<you>\aGolden\aGoldenDiagnose`:
ayarları `Ayarlar` içinde ve raporları `Dosyalar` içinde (Ayarlar'da başka bir klasör seçmediğiniz sürece). Yardımcı bir program yoktur: 2.0 sürümünden itibaren uygulama, Windows'tan kendisi ister (daha eski bir sürümün `bin\agd-helper.exe` dosyası, 2.0 veya sonraki bir sürüm ilk başladığında silinir). (Uygulama, Electron ile oluşturulmuş herhangi bir tek dosyalı uygulama gibi, program dosyalarını her açıldığında `%LOCALAPPDATA%\Temp\aGoldenDiagnose` içine açar; hiçbir şeyiniz orada saklanmaz.)

Daha eski bir sürümden güncelleme, ayarlarınızı bir kez `%APPDATA%\aGoldenDiagnose` konumundan bu klasöre taşır (eski klasör, kopyanın kontrol edilmesinden sonra silinir). Ayarlarınız ve raporlarınız saklanır. (Eski klasör sürümü, 1.78'den 1.118'e kadar olanlar, tek .exe dosyasına `aGoldenDiagnose-windows.zip` aracılığıyla sürüm sayfasında güncellenir; bu zip dosyası .exe ve zararsız bir yer tutucu dosyası olan `agd-helper.exe` (birkaç kelime metin, bir program değil) içerir ve tek .exe dosyası ilk çalıştırmada eski klasörü temizler. 1.119 ile 1.146 sürümleriyle güncellenmiş bir kopya hala `app.asar` ve `elevate.exe` içeren bir `resources` klasörüne sahip olabilir: hiçbir şey bunları kullanmaz, bu klasörü manuel olarak silin. Yeni indirmeler asla zip dosyasına ihtiyaç duymaz.)

Veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) aracılığıyla kurun, bu Windows'ta aGolden uygulamalarını kurar ve günceller (aGoldenDiagnose.exe dosyasını `C:\Users\<you>\aGolden\aGoldenDiagnose` konumuna yerleştirir; ayarlarınız ve raporlarınız saklanır). Yalnızca **Güncellemeleri Kontrol Et** düğmesine bastığınızda bulduklarını gösterir ve **Güncelle** düğmesine basana kadar hiçbir şey yüklemez.

Windows, ilk çalıştırmada dosyada ücretli bir imza bulunmadığı için "Windows bilgisayarınızı korudu" uyarısı gösterebilir. **Daha fazla bilgi → Yine de çalıştır** seçeneklerini seçin.

**Windows ile nasıl iletişim kurar (yardımcı program yok).** aGoldenDiagnose'ın Windows'tan ihtiyaç duyduğu her şey, uygulamanın kendi kodu aracılığıyla Windows'un kendi işlevleri (Görev Yöneticisi ve Olay Görüntüleyicisi'nin kullandığı aynı işlevler) aracılığıyla sorulur. Uygulamanın bunları çağırmasına olanak tanıyan küçük, açık kaynaklı [koffi](https://koffi.dev) (MIT lisansı) kütüphanesi ile. Onun için diske başka bir program yazılmaz veya çalıştırılmaz. Bu kod [`desktop/win-reader.js`](desktop/win-reader.js) adlı tek bir dosyadır ve okunabilir; uygulama tarafından başlatılan uygulamanın kendi .exe dosyasının ikinci bir kopyası olarak çalışır.

- **Ne işe yarar:** Oyunları, Görev Yöneticisi'nin yaptığı gibi dışarıdan izler (çalışıyor mu, ne kadar işlemci,
  bellek ve ekran kartı kullanıyor, penceresi yanıt veriyor mu, nasıl sona erdi), bir çökme hakkında Windows olay günlüğünü
  okur, oyunun günlük ve çökme dosyalarını bulur ve rapora kopyalar, PC sekmesi için sıcaklıkları ve ağ kartının durumunu
  okur, **Bilgisayarımı Kontrol Et**'in baktığı şeyleri (sürücüler, bellek, Windows Update, Windows Güvenliği, güç planı,
  ağ kartının ayarları ve olay günlüğündeki girdileri ve oyunlar için: Microsoft Visual C++ çalışma zamanlarının ve eski
  DirectX dosyalarının yüklü olup olmadığını, grafik sürücüsünün zaman aşımı ayarlarını, GPU zamanlamasını, Bellek
  Bütünlüğünü, Oyun Modunu ve Oyun Çubuğu'nun arka plan kaydını, kayıt defterinden okur, Windows izin verirse
  C:\Windows\Minidump içindeki her mavi ekran dökümünün en üstündeki durdurma kodunu okur ve son 60 gün içindeki
  programların, sürücülerin ve Windows güncellemelerinin kurulum tarihlerini, çökmeler başlamadan hemen önce nelerin
  değiştiğini göstermek için; Sorun (Claude) sadece sayısını alır, isimleri almaz. Rapor, son 60 gün içinde yüklü
  programları ve güncellemeleri listeler: paylaşmadan önce kontrol edin.), ve siz butonlarına bastığınızda Windows'un kendi
  araçlarını (Aygıt Yöneticisi vb.) açar.
- **Ne yaptırır:** sadece aGoldenDiagnose. Uygulama onu başlatır ve kendi özel borusu (standart girişi) aracılığıyla
  iletişime geçer; başka hiçbir program ona yazamaz ve hiçbir ağ portu, adlandırılmış boru veya sipariş almak için dosya
  açmaz.
- **Asla yapmadığı şeyler:** oyunlara hiçbir şey enjekte etmez veya belleğini okumaz, hiçbir şey indirmez ve hiçbir şeyi
  hiçbir yere göndermez. Başlattığı tek programlar, eğer varsa NVIDIA'nın kendi `nvidia-smi`'si (ekran kartının sıcaklığı
  için), siz butonlarına bastığınızda Windows araçları, aşağıdaki durumlar için Windows PowerShell ve **Canlı tut**
  açıksa aGoldenDiagnose'ın kendisi (ve sadece kendi detaylarının aGoldenDiagnose olduğunu söyleyen bir dosya).
- **Zorla Kapat** (ikinci bir kopya açtığınızda ve biri zaten açıksa sunulur): açık kopya yönetici olarak çalışıyorsa ve
  Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu söyler ve önce sorar. Sadece **Evet** dedikten sonra
  uygulama bir kez Windows PowerShell'i, penceresiz, Windows'tan yönetici hakları istemesi (Windows kendi sorusunu
  gösterir) ve o kopyayı kapatması için başlatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.
- **Windows PowerShell'in Nerede Kullanıldığı** (Windows'un kendi, gizli, asla zamanlayıcıda arka planda değil):
  **Bilgisayarımı Kontrol Et**'e bastığınızda, ağ kartı sayfasına açtığınızda veya bir rapor oyunların neye ihtiyacı olduğunu
  kontrol ettiğinde (Windows'un yönetim verilerini okumak için: sürücülerin sağlığı, bellek, Windows güncellemeleri,
  Windows Güvenliği, ağ kartının ayarları); yönetici hakları isteyen iki adımda, sadece siz bastıktan sonra (Windows
  her seferinde önce sorar): **Derin Kontrol (Yönetici olarak)** ve ağ kartının **⚡ … benim için** butonları (ve onların
  **Geri Al**'ları); ve bir oyun için Windows çökme dökümlerini açıp kapattığınızda, Windows'un kendi ayarını Windows'un
  `reg.exe`'si aracılığıyla yönetici olarak yazar (Windows önce sorar), sadece düz bir oyun adı ve bir klasör ile.

**Linux (64-bit)**

1. [latest release](../../releases/latest) adresinden **aGoldenDiagnose.AppImage** dosyasını edinin.
2. Çalıştırma izni verin ve başlatın: sağ tıklayın → Özellikler → "Dosyayı program olarak çalıştırmaya izin ver", veya bir terminalde `chmod +x aGoldenDiagnose.AppImage` ardından `./aGoldenDiagnose.AppImage`. Kurulum yapılması gerekmez.

Başlamazsa, sisteminizde AppImage'lerin kullandığı FUSE 2 eksik olabilir (Ubuntu 22.04 ve sonrasında: `sudo apt install libfuse2`, veya 24.04'te `libfuse2t64`). Kendisi asla yönetici hakları istemez.

## Yalnızca yönetici olarak çalışanlar

Her şey yönetici hakları olmadan çalışır. Yönetici olarak (sağ tıklayın → Yönetici olarak çalıştır, veya aGoldenHub'daki kartında bulunan **Yönetici olarak çalıştır** anahtarı), aGoldenDiagnose şunları Windows her seferinde sormadan yapar (bunu yapmadığınızda, Windows'un kendi istemi her seferinde sorar):

- Bir oyun için **kilitlenme dökümlerini** açma veya kapama.
- Sürücünün **sağlığını** (aşınma, sıcaklık, hatalar) kontrol etme.
- Ağ kartının **⚡ … benim için** düzeltmeleri (ve bunların **Geri Al**'ı).

## Bilgisayarınızda neye dokunur

**Windows**

| | |
|---|---|
| **Okur** | Çalışan programların listesi (izlenen bir oyunun başlangıcını ve kapanışını fark etmek için), izlediğiniz oyunların klasörlerindeki günlük ve çökme dökümü dosyaları, Windows olay günlüğü ve donanım okumaları (işlemci, bellek, ekran kartı, sürücüler ve sıcaklık sensörleri, ağ bağdaştırıcıları ve internet bağlantısı kesildiğinde ağ bağdaştırıcısının sürücüsü ve güç tasarrufu ayarları, hepsi salt okunur). |
| **Yazar** | Her şeyi tek bir klasörde, `C:\Users\<you>\aGolden\aGoldenDiagnose`: raporlarını ve günlüklerini `Files` (veya daha önceki bir sürüm zaten onları orada tutuyorsa `Documents\aGolden\aGoldenDiagnose\Files` veya `Documents\aGoldenDiagnose`, hiçbir şey kendi başına taşınmaz), ayarlarını `Settings` (bir kez `%APPDATA%\aGoldenDiagnose`'den taşınır), Claude anahtarınızı (eklerseniz) Windows hesabınız için şifrelenmiş olarak `Settings\vault.json` içinde, asla düz metin olarak değil ve dışa aktardığınız bir .zip raporunu veya kaydettiğiniz bir .txt kesinti raporunu raporların yanında `Exports` içinde (veya dosyalar hala orada tutuluyorsa `Downloads\aGoldenDiagnose`). **Update** veya **Force update**'e bastığınızda, yeni sürümü indirir ve kendi .exe'sini onunla değiştirir. **Watch my PC** açıkken, son iki dakikalık okumalarını (işlemci, ekran kartı ve bellek kullanımı ve sıcaklıkları ve en yoğun 5 program adı) ayarlar klasöründeki `last-readings.json` içinde tutar, böylece ani bir kapanma yeniden başlatma sonrasında açıklanabilir; **Watch my PC**'yi kapatmak bu dosyayı siler. Başka bir şey değil. |
| **aGoldenHub'dan bir not** | Yalnızca [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) kullanıyorsanız ve uygulama zaten açıkken orada bu uygulamaya tıklarsanız ve Windows Hub'ın pencereyi yükseltmesine izin vermezse (uygulama tepside oturur): Hub, zaman damgası içeren ve başka hiçbir şey içermeyen `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt` yazacaktır. Uygulama bu dosyayı yaklaşık iki saniyede bir arar, siler ve penceresini öne getirir. Uygulama dosyayı yaklaşık bir saniye sonra alamazsa, Hub kendisi siler; uygulama başlatıldığında kalan bir dosyayı da siler. Noteden hiçbir şey okunmaz ve hiçbir şey çevrimiçi gitmez. `quit.txt` aynı şekilde çalışır: aGoldenHub, uygulamayı güncellemeden veya kapatmadan önce onu bırakır ve bu uygulamanın ikinci bir kopyası **Force close it and open this one** seçeneğini seçtiğinizde onu bırakır; açık kopya onu siler ve normal şekilde çıkar. |
| **Windows'ta yapılan değişiklikler** | Yok, aşağıda bulunan **Fixes you can undo**'dan birine **Turn on**'a basmadığınız veya **Start with Windows** veya **Keep alive**'ı açmadığınız sürece, bu da uygulamayı oturum açtığınızda başlayan programlara ekler (normal Windows yolu, planlanmış görev veya hizmet yok). Kapatmak onu tekrar kaldırır. **Keep alive** açıkken, uygulama ve küçük yardımcısı birbirlerini yeniden başlatır eğer biri kapatılırsa. Bir oyundaki **Crash dumps…** düğmesine, eğer kullanırsanız, Windows'tan (bir kez, yönetici istemiyle) o oyun için küçük bir çökme dökümü tutmasını ister; tekrar basmak kapatır. İnternet kesintisi altında bulunan **… for me** düğmelerine, eğer birine basarsanız (iki kez) ve Windows'un yönetici istemine katılırsanız, o ayarı ağ kartınızın listelediği seçeneklerden birine değiştirir; **Undo** altında bulunan **What you changed** onu geri koyar. PC sekmesindeki **Windows shortcuts** yalnızca Windows'un kendi araçlarını açar (örneğin, Aygıt Yöneticisi); kendi başlarına hiçbir şeyi değiştirmezler. |
| **Yönetici hakları** | Gerekli değil. Yalnızca isteğe bağlı **Deep check (as administrator)** ve **Crash dumps…** düğmeleri, her seferinde bir kez ve yalnızca bastığınızda ister. |
| **Oyun dosyaları** | Asla değiştirilmez; yalnızca **Oyun ayarları** sekmesinde kaydetmeyi seçtiğiniz oyun ayar dosyaları hariç (sonraki satır). Bunun dışında yalnızca günlükleri ve çökme dökümlerini okur. Bir oyunun belleğine veya hile önleyicisine dokunmaz. **Oyun dosyalarını doğrula** yalnızca oyunun başlatıcısından onları kontrol etmesini ister (kontrolü başlatıcı yapar). Bir oyunun hangi başlatıcıdan olduğu, başlatıcıların kendi tuttuğu dosyalardan okunur (Epic'in `C:\ProgramData\Epic` içindeki kurulum bildirimleri, bir GOG oyununun `goggame-<id>.info` dosyası, `.build.info`, `__Installer`, `uplay_install.state`, XboxGames / WindowsApps klasörleri). |
| **Oyun ayarları** | Yalnızca Oyun ayarları sekmesini açtığınızda veya **Tekrar bak**'a bastığınızda **okur** (liste bir dakika yeniden kullanılır; arka planda hiçbir şey çalışmaz): Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Saved Games, izlenen her oyunun kendi klasörü ve Steam'in `userdata` klasöründeki küçük ayar dosyaları (ini, cfg, json, xml ve benzerleri) ile `HKEY_CURRENT_USER\Software` altındaki kayıt defteri. Yalnızca **Değişiklikleri kaydet** veya **Geri koy**'a bastığınızda ve yalnızca baktığınız dosyayı veya kayıt defteri anahtarını **yazar**: bir ayar dosyası, önceki halinin bir kopyası tutulduktan sonra yazılır; ayarlarını `HKEY_CURRENT_USER\Software\<company>\<game>` içinde tutan bir oyun için değiştirdiğiniz değerler, tüm anahtarın `reg export`'undan sonra Windows'un kendi `reg.exe`'si ile yazılır. **Yedekler** `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups` klasörüne gider, dosya başına bir klasör, en yeni 10 tanesi tutulur (Ayarlar → Dosya başına tutulan yedek); **Geri koy** birini geri getirir (bir kayıt defteri yedeği `reg.exe` ile içe aktarılır). Başta kapalı: **Kaydettikten sonra dosyayı salt okunur yap** (dosyanın salt okunur işaretini koyar) ve **Oyun çalışırken bekle** (oyun çalışırken yapılan bir değişiklik oyun kapanınca yazılır). İsteğe bağlı PCGamingWiki araması (aşağıda) dışında hiçbir yere hiçbir şey gönderilmez. |
| **Geri alınabilen düzeltmeler** | Yalnızca bir rapordaki **Turn on**'a bastığınızda ve yalnızca kendi Windows ayarlarınızda (HKCU, yönetici yok): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (o oyunun .exe satırında bir kelime: tam ekran optimizasyonları kapalı, yönetici olarak çalıştır, oyun tarafından yüksek DPI ölçeklendirmesi, Windows 8 veya 7 uyumluluk modu), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (o oyunun .exe satırında bir ayar: yüksek performanslı grafik kartı, Auto HDR kapalı, pencerede oyunlar için optimizasyonlar kapalı; ve `DirectXUserGlobalSettings` satırında, her oyun için değişken yenileme hızı kapalı), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (Oyun Çubuğu'nun arka plan kaydı), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (Oyun Çubuğu'nun yakalamaları), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 ve `AutoGameModeEnabled` = 0 (Xbox düğmesi, Oyun Modu) ve kullanılan güç planı (uygulama, okumak için Windows'un kendi `powercfg.exe`'sini çalıştırır, Yüksek Performans'ı ayarlamak için ve Geri Al'a bastığınızda kullanılanı ayarlamak için; yönetici yok). Bir oyunun satırında bunların birkaçı bulunabilir; birini açmak veya geri almak yalnızca kendi kelimesini veya ayarını değiştirir. **Run as administrator** o oyuna bilgisayarınıza tam erişim verir; Windows her başlattığında sorar ve bazı oyunlar veya hile engelleyiciler bu şekilde çalışmayı reddeder. Önceki olanlar, değiştirdiği her oyunun .exe yolunu içeren ayarlar klasöründeki `fixes.json` içinde saklanır (bir yol Windows kullanıcı adınızı içerebilir); bilgisayarınızda kalır ve hiçbir zaman bir raporda veya dışa aktarımda yer almaz. **Undo** onu tam olarak geri koyar. Sıfırla veya Kaldır (Tehlike Bölgesi) önce hepsini geri koyar. |
| **Gölge önbellekleri** | Yalnızca bir rapordaki **Clear shader caches…**'e bastığınızda ve onayladığınızda: grafik sürücülerinin gölge önbelleklerini `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) ve `C:\ProgramData\NVIDIA Corporation\NV_Cache` içinde ve oyunun Steam gölge önbelleğini boşaltır. |

**Linux**

| | |
|---|---|
| **Okur** | Linux'un programları çalıştırma hakkında `/proc`'tan ( `top`'un okuduğu aynı yer), izlediğiniz oyunların günlük ve çökme dosyalarından (Proton veya Wine aracılığıyla çalıştırılan oyunlar için, o oyunun kendi ön eki içinde), sistem günlüğünü `journalctl` aracılığıyla (çökmeler, grafik sürücüsü, bellek yetersizliği, donanım ve sürücü hataları) ve `/sys`, `df`'den ve NVIDIA kartlarda `nvidia-smi`'den donanım okumalarını yayınladığı bilgileri okur. |
| **Yazar** | Her şeyi tek bir klasöre, `~/aGolden/aGoldenDiagnose`: raporlarını ve günlüklerini `Files` (veya daha önceki bir sürüm zaten onları orada tutuyorsa `~/Documents/aGoldenDiagnose`), ayarlarını `Settings` (bir zamanlar `~/.config/aGoldenDiagnose`'den oraya taşındı) içinde ve bir raporu .zip olarak dışa aktardığınız veya bir kesinti raporunu .txt olarak kaydettiğiniz `Exports`'ta (raporların yanında veya dosyalar hala orada tutuluyorsa `~/Downloads/aGoldenDiagnose`). **Güncelle** veya **Zorla Güncelle**'ye bastığınızda, yeni AppImage'i indirir ve eskisinin yerine koyar. Steam başlatma seçeneğini kullanırsanız (aşağıda): `~/aGolden/aGoldenDiagnose/agd-run.sh` betiği ve çalıştırılan her oyun için `~/aGolden/aGoldenDiagnose/runs` içinde birkaç küçük dosya, rapor oluşturulduktan sonra (veya 7 gün sonra) silinir. **PC'mi İzle** açıkken, son iki dakikalık okumalarını (işlemci, grafik kartı ve bellek kullanımı ve sıcaklıkları ve en yoğun 5 program adı) ayarlar klasöründeki `last-readings.json` içinde saklar; **PC'mi İzle**'yi kapatmak bu dosyayı siler. Başka bir şey değil. |
| **Sistemdeki değişiklikler** | Yok, **Oturum açtığımda başlat** veya **Canlı tut**'u açmadığınız sürece, bunlar kendi otomatik başlatma klasörünüze `~/.config/autostart/aGoldenDiagnose.desktop` adlı tek bir küçük dosya koyar veya **Uygulamalar menüsünde göster**'i açarsanız, tek bir dosya `~/.local/share/applications`'a koyar. Bunları kapatmak onları siler. **Canlı tut** açıkken, yardımcı program uygulamayı sonlandırılırsa tekrar başlatır. |
| **Yönetici hakları** | Asla gerekmez. Sadece isteğe bağlı **Derin Kontrol (şifrenizi ister)** düğmesi, bastığınızda, her sürücünün kendi sağlığını okumak için sisteminizin şifre istemi (`pkexec`) aracılığıyla `smartctl`'yi çalıştırır. Sadece okur. |
| **Oyun dosyaları** | Asla değiştirilmez. Oyunlara bağlanmaz (ptrace yok), belleğini okumaz ve hile önleme sistemlerine dokunmaz. **Oyun dosyalarını doğrula** sadece Steam'den bunları kontrol etmesini ister. |
| **Gölge önbellekleri** | Sadece bir raporda **Gölge önbelleklerini temizle…**'ye bastığınızda ve onayladığınızda: `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` ve oyunun Steam gölge önbelleğini boşaltır. |

Linux, bir programın bir oyunun nasıl sona erdiğini veya penceresinin yanıt vermeyi durdurup durdurmadığını görmesine izin vermez. Uygulama, kendi başına, geride bıraktıklarından bir çöküşü tanır: systemd tarafından kaydedilen bir çekirdek dökümü, `/var/crash` (Ubuntu, Mint) içinde bir çöküş raporu, sistem günlüğünde bir satır, oyunun kendi çöküş dosyaları ve günlüğü. Windows'a özel **Çöküş Dökümleri…** butonu gösterilmez.

### Steam başlatma seçeneği (Linux, isteğe bağlı)

Tam resim için, bir oyunu küçük bir betik aracılığıyla başlatın: **Ayarlar → Linux → Başlatma Seçeneğini Kopyala**, ardından Steam'de bunu oyunun **Özellikleri → Genel → Başlatma Seçenekleri** bölümüne yapıştırın. `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%` gibi görünür.

Bu sürümden önce başlatma seçeneğini kullanmış mıydınız? `~/.local/share/aGoldenDiagnose` içinde bulunuyordu; uygulama onu taşıdı ve eski yere yeni betiğe devreden iki satırlık bir dosya bıraktı, böylece oyunlarınız başlatmaya devam etti. Yeni başlatma seçeneğini bir kez yapıştırın (Ayarlar gösterir), ardından o eski dosya silinebilir.

- Rapor daha sonra oyunun **gerçek çıkış kodunu** (veya onu sonlandıran sinyali, örneğin bir bölümleme hatası) ve **oyunun çalışırken yazdığı her şeyi** içerir; bu genellikle neyin yanlış gittiğini gösterir.
- Bu şekilde başlatılan oyunlar, **Fırlatıcılarımdan Oyunları Kendi Başlarına İzle** kapalı olsa bile izlenir.
- aGoldenDiagnose oyunu çalışırken kapatıldıysa, rapor bir sonraki açılışında oluşturulur.
- İsteğe bağlı: **Proton'un kendi günlüğü** (açana kadar kapalı), Proton'dan bu çalıştırmalar için ayrıntılı günlüğünü yazmasını ister ve bunu rapora ekler. Bir oyunu yavaşlatabilir ve büyüyebilir.
- Betik, okuyabileceğiniz düz bir metin dosyasıdır: oyunu Steam'in istediği gibi tam olarak başlatır, başlangıç ve bitiş zamanını ve çıkış kodunu not eder ve oyunun yazdıklarını kaydeder. Başka hiçbir şey başlatmaz ve hiçbir şeyi göndermez. Kullanmayı bırakmak için Steam'deki başlatma seçeneğini silin.

## İnternete Ne Gönderiyor

Kendi başına: hiçbir şey. Hesap, izleme veya "eve telefon" yoktur. Açıldığında internetten hiçbir şey yüklenmez: Windows'un yazım denetleyicisi kapalıdır, bu nedenle yazım sözlüğü indirilmez.

**Daha önceki sürümler kendi kendine çevrimiçi oldu.** 1.73 ve daha eski sürümler, açıldıktan yaklaşık bir saniye sonra (ve 30 dakika sonra uygulamaya geri döndüğünüzde) bu sayfayı yeni bir sürüm için kendi kendine kontrol ediyordu ve Windows'ta açıldığında Google'dan bir yazım sözlüğü indiriyordu. Hiçbir şey kurulmadı ve sizin veya bilgisayarınızla ilgili hiçbir şey, herhangi bir web isteğinin gösterdiğinden (IP adresiniz ve GitHub'a uygulamanın adı) daha fazlası gönderilmedi, ancak bu durum siz istemeden gerçekleşti. Sürüm 1.75 her ikisini de düzeltiyor ve bu eski indirmeler Releases sayfasından kaldırıldı (kodları bu depodaki geçmişte kalıyor).

Sadece şunlar için ve yalnızca ilgili özellik kullanıldığında çevrimiçi oluyor:

- **Güncellemeleri kontrol et** (sadece tıkladığınızda veya uygulama açıldığında, **Uygulama açıldığında güncellemeleri kontrol et** seçeneğini etkinleştirdiyseniz, varsayılan olarak kapalıdır) bu depodaki Yayınlar sayfasına en son sürümü sorar. **Güncelle** önce o sürümün notlarını, tarihini, boyutunu ve SHA-256 değerini gösterir ve sadece **Onayla ve güncelle**'ye bastığınızda oradan indirir (GitHub, herhangi bir indirmede olduğu gibi IP adresinizi görür). **Zorla güncelle** (Ayarlar → Güncellemeler, ikinci kez tıkladıktan sonra) zaten sahip olsanız bile en son sürümle aynı şeyi yapar. Kendiliğinden güncellemez ve **Ayarlar → Güncelleme çıktığında bana bildir** ayarı, yeni bir sürüm çıktığında bildirimi kapatır.
- **İnternetimi izle** (varsayılan olarak kapalıdır) yönlendiricinize, `1.1.1.1` ve `8.8.8.8` adreslerine ping atar ve bağlantınızın çalışıp çalışmadığını anlamak için `example.com` adresine bakar.
- Bir rapordaki **arama düğmeleri**, tarayıcınızda (Brave Search) bir web araması açar; bu, o oyun için Nexus Mods, GitHub, ModDB ve Steam Workshop'ta arama yapan **Topluluk yamaları ve düzeltme modları** satırını da içerir. Uygulama bu sitelerden hiçbir şey istemez ve hiçbir mod indirmez.
- **Bilinen sorunlar ve yamalar** (bir raporda, her biri sadece düğmesine tıkladığınızda) o oyunla ilgili bir siteye, Steam numarasıyla veya Steam oyunu değilse adıyla sorar. Sizin veya bilgisayarınızla ilgili hiçbir şey gönderilmez. **PCGamingWiki**: `www.pcgamingwiki.com` (oyunun sayfası ve o sayfanın bölüm listesi). **Steam: yama notları**: `api.steampowered.com` (oyunun haber listesi). **Linux: ProtonDB ve hile karşıtı koruma** (sadece Linux): `www.protondb.com` (oyunun derecelendirmesi) ve `raw.githubusercontent.com` (Are We Anti-Cheat Yet listesi, tüm dosya). Sadece başlıklar ve bağlantılar gösterilir; sayfalar tarayıcınızda açılır.
- **Steam'de ara** ( **Oyunu seç…** / **Doğru oyun değil mi?** içinde, sadece tıkladığınızda) yazdığınız oyun adını `store.steampowered.com` adresine gönderir ve eşleşmeleri listeler, böylece bir programın gerçekten hangi oyun olduğunu söyleyebilirsiniz. Yanındaki **PCGamingWiki'de ara**, o adı `www.pcgamingwiki.com` adresine gönderir ve sayfalarını listeler (orijinal ve yeniden yapımı ayrı sayfalardır). Başka hiçbir şey gönderilmez.
- **Mağazalardan oyun kapakları** (Ayarlar, varsayılan olarak kapalı), Oyunlar sekmesinde her oyunun kapağında kendi resmini gösterir. Steam oyunları önce Steam'in bilgisayarınızda zaten tuttuğu resmi kullanır: uygulama onu Steam klasörünüzden (`appcache\librarycache`), yalnızca ayar açıkken okur ve bunun için hiçbir şey yüklenmez; aksi halde uygulama `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (Epic oyunları), `api.gog.com` (GOG oyunları) veya `store.steampowered.com` adresine sorar (başka herhangi bir oyun, yalnızca bir Steam oyunu aynı ada sahipse; boşluklar, tireler ve ™ işaretleri sayılmaz, yani “Forza Horizon5” “Forza Horizon 5”i bulur ama asla ek paketlerinden birini bulmaz; ad yanlışsa oyuna **Yeniden Adlandır** uygulayın, yeniden aranır). Yalnızca oyunun mağaza numarası veya adı gönderilir, sizinle veya bilgisayarınızla ilgili hiçbir şey gönderilmez. Kendiniz seçtiğiniz bir resim (bir kapağa sağ tık → **Kapak resmi…**) bilgisayarınızda kalır ve asla gönderilmez. Aynı menüdeki **Ada göre kapak bul…**, anahtar açık da olsa kapalı da olsa çalışır: bir ad yazıp Ara'ya basarsınız (ad `store.steampowered.com` adresine gider, başka bir şey gitmez), listeden oyunu seçersiniz (küçük resimleri `steamstatic.com`'dan yüklenir) ve kapağı `steamstatic.com`'dan bir kez indirilip o oyunun kendi resmi olarak bilgisayarınızda tutulur. Yalnızca kapağı değiştirir, uygulamanın onu hangi oyun saydığını değiştirmez.
- **Oyun ayarları: Bir oyunun ayarlarını nerede tuttuğuna PCGamingWiki'de bak** (Ayarlar, varsayılan olarak kapalı): açıkken ve aramaya bastığınızda yalnızca oyunun adı `pcgamingwiki.com` adresine gider; yanıt, wiki'nin adını verdiği yerlerin listesidir ve bu bilgisayarda olmayanlar “burada olurdu” olarak gösterilir.
- **Yeni düzeltmeleri kontrol et** (bir raporda, sadece tıkladığınızda) bu depodan `fixes.json` adlı bir dosyayı `raw.githubusercontent.com` üzerinden indirir. Hiçbir şey gönderilmez. Dosya, uygulamanın zaten sahip olduğu düzeltmelerin metinlerini, bağlantılarını ve adlarını içerir; uygulamanın zaten sunmadığı bir değişikliği bilgisayarınıza ekleyemez.
- **AI ile açıkla** (isteğe bağlı; **AI özelliklerini göster** açık olana kadar hiçbir şey görüntülenmez ve bir AI seçip **✨ Açıkla**'ya basana kadar hiçbir şey gönderilmez) o raporun metnini sadece **Ayarlar → AI**'da seçtiğiniz AI'ya, kendi anahtarınızla gönderir:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Modellerin listesi, o seçeneği açtığınızda `openrouter.ai/api/v1/models` adresinden okunur (sizinle ilgili hiçbir şey onunla gönderilmez). **Ücretsiz modeller, gönderdiğinizi saklayabilecek veya üzerinde eğitilebilecek sağlayıcılar tarafından çalıştırılır**; uygulama bunu seçeneğin yanında belirtir ve OpenRouter hesabınızın **Ayarlar → Gizlilik** bölümü bu sağlayıcıları kapatabilir.
  - **Diğer hizmet:** sadece yazdığınız adresi ( `https://` ile başlamalıdır veya bilgisayarınızdaki bir hizmet için `http://` ile); uygulama `/chat/completions` adresini ona ekler. Hiçbir şey, bir tane yazana kadar hiçbir yere gönderilmez.
  - **Bu bilgisayarda (Ollama):** sadece `127.0.0.1`: hiçbir şey bilgisayardan çıkmaz.
  - Anahtarınız, bilgisayarınızda şifrelenmiş olarak saklanır (Windows hesabınız için) ve sadece ait olduğu AI'nın adresine gider. **Test** tek bir kelime ("OK kelimesiyle cevap ver") gönderir.
- **Her raporu ayrı ayrı açıkla** (isteğe bağlı, varsayılan olarak kapalıdır) bir kaza raporu açıldığında ilk kez **Açıkla**'ya bastığınızda aynı şeyi yapar: o raporun metni, ayarladığınız AI'ya (Ayarlar → AI'da seçilen AI) gider. Normalde kapanan oyunların raporları olduğu gibi bırakılır.
- **Bunu sor** (PC sekmesinde, sadece **✨ Sor**'a tıkladığınızda) sorunuzu, uygulamanın o sorun için bulduğu ve önerdiği şeylerle (bir internet kesintisi için: ağ kartının adı, sürücüsü ve ayarları) aynı AI'ya (Ayarlar → AI'da seçilen AI, yukarıdaki adreste) gönderir. Uzun bir cevap, tek bir soru için 3 isteğe kadar sürebilir (bir cevap uzunluk sınırına ulaştığında, uygulama ondan devam etmesini ister, en fazla iki kez); her istek kendi anahtarınızda sayılır. **Raporla** sadece bu sayfanın sorun formunu tarayıcınızda açar; göndermeden önce göndermezsiniz.
- **Web'de düzeltmeler bul** (bir raporda, sadece tıkladığınızda; **AI özelliklerini göster**'in açık olması ve Claude'un veya **Let "Find fixes" search the web through OpenRouter**'ın OpenRouter ile birlikte açık olması gerekir, bu da varsayılan olarak kapalıdır) o raporu kendi AI'nıza gönderir ve web'de düzeltmeler arar: oyun, hata, rapor sayfasında gösterilenler (sayılar, denenecek şeyler, etkinleştirdiğiniz düzeltmeler ve nasıl çalıştıkları, başka neler çalışıyordu) ve uygulama tarafından toplanan her logdan her hata satırı ve son 50 satır (en fazla yaklaşık 14.000 karakter log). Windows kullanıcı adınız ve bilgisayar adınız gönderilmeden önce `*` ile değiştirilir. Sadece `api.anthropic.com` (Claude) veya `openrouter.ai` (OpenRouter) adresine gider.
- **LibreHardwareMonitor'den sıcaklıklar** (sadece çalıştırırsanız): uygulama, işlemcinin, belleğin ve anakartın sıcaklıklarını LibreHardwareMonitor'ün bilgisayarınızdaki kendi web sunucusundan (`127.0.0.1:8085`) okur, çünkü Windows bunları bir sürücü olmadan veremez. Hiçbir şey bilgisayardan çıkmaz ve çalışmıyorken hiçbir şey istenmez (her 2 dakikada bir tekrar kontrol eder).
- **MSI Afterburner'den okumalar** (sadece **Zaten çalışan bir izleme aracından okumaları kullan** anahtarı açıksa; varsayılan olarak kapalıdır ve sadece MSI Afterburner çalışıyorsa): uygulama, MSI Afterburner'ün bilgisayarınızda paylaştığı okuma bloğunu (salt okunur paylaşılan belleği) okur ve sadece kendisinin alamadığı bir okuma için kullanır: grafik kartının yükü, sıcaklığı, video belleği ve gücü (AMD ve Intel kartları için bu şekilde alınır) ve işlemcinin yükü ve sıcaklığı. Diğer okumaları (fan hızları, voltajlar, saat hızları, kare hızı…) kendi adlarıyla ilgili başlığın altında listelenir. Hiçbir şey bilgisayardan çıkmaz, hiçbir şey başlatılmaz veya yüklenmez ve MSI Afterburner'ün ayarları değiştirilmez. Fikir: B.K.
- **Sıcaklıklar Celsius, Fahrenheit veya Kelvin cinsinden**: Ayarlar → PC ve internet → **Sıcaklıkları göster** (varsayılan olarak Celsius; bir raporun sıcaklık grafiği °C cinsinden kalır).
- Bir okumanın **kaynağı** yanında yazılır: PC sekmesindeki İşlemci, Bellek veya Ekran Kartı kutucuğuna tıklayın ve her değerin kaynağıyla biter (Windows, grafik sürücüsünün kendi aracı, LibreHardwareMonitor veya MSI Afterburner). Altlarındaki **Kaynaklar** listesi, şu anda değeri olan her kaynağı gösterir; ikiden fazla varsa, kutucuğun göstermesi gerekeni tıklayın (uygulamanın ayarlarında saklanır; **Varsayılan** onu geri alır).

## Kendi Kontrolünüz

Burada gizlenen veya karıştırılan bir şey yok: indirmelerdeki dosyalar, oldukları gibi bu dosyalardır. .exe dosyasını 7-Zip ile açabilir veya AppImage'i `--appimage-extract` ile çalıştırıp karşılaştırabilirsiniz.

- **Kod**, `desktop/` (uygulamanın kendisi), `web/` (ekranlar), `desktop/win-reader.js` (Windows'tan işlem listesini, olay günlüğünü ve donanımı isteyen kısım; yukarıdaki "Windows ile Nasıl İletişime Geçiyor" bölümüne bakın) ve `desktop/linux-helper.js` (Linux için aynı) içinde bulunur.
- **Bir indirmenin SHA-256'sını kontrol edin.** Yayın notları, her dosyanın SHA-256'sını listeler (GitHub da yayın sayfasındaki her dosyanın yanında gösterir). Windows'ta, PowerShell'de:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

On Linux: `sha256sum aGoldenDiagnose.AppImage`. İki değerin de aynı olması gerekir.
- **İndirmeler burada, açık bir şekilde oluşturulmaktadır.** Her sürüm, bu depodaki koddan GitHub'ın kendi makineleri tarafından oluşturulur: **Eylemler** sekmesine bakın. Sürüm notları, her dosyanın SHA-256 değerini ve onu oluşturan çalıştırmaya bağlantı verir. Her sürüm önce **taslak** olarak yayınlanır: dosyaları taranır ve test edilir ve yalnızca daha sonra manuel olarak yayınlanır. Uygulamanın Güncellemeleri Kontrol Et özelliği yalnızca yayınlanmış sürümleri görür.
- **Her indirme, imzalı bir onay taşır.** GitHub, her dosyanın bu depodaki hangi derleme çalıştırmasından, hangi taahhütten oluşturulduğunu belirten bir kayıt imzalar. [GitHub komut satırı aracı](https://cli.github.com) ile bir indirmeyi kendiniz kontrol edebilirsiniz:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **Virus taramaları:** sürüm notlarında VirusTotal bağlantıları listeleniyorsa, `aGoldenDiagnose.exe`, AppImage ve `aGoldenDiagnose-windows.zip` dosyaları oluşturulduktan hemen sonra oraya gönderildi ve bağlantılar yaklaşık 70 antivirüs motorunun bu dosyalar hakkında ne düşündüğünü gösteriyor.
- **Günlük sunucusu yok, gizli yükleme yok.** Uygulamanın kendi günlüğü bilgisayarınızda kalır. Bağlantı kurduğu tek yerler yukarıda, "İnternet üzerinden ne gönderiyor" bölümünde listelenmiştir.
- **Windows'ta kendiniz oluşturun,** Node.js 22 ile:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Sonuç `desktop\dist\aGoldenDiagnose.exe`'dir.
- **Linux üzerinde kendiniz oluşturun**, Node.js 22 ile:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

Sonuç `desktop/dist/aGoldenDiagnose.AppImage`'dir.

## Kaldırma

**Windows:** En basit yol **Ayarlar → Tehlike Bölgesi → Kaldır**'dır: **Geri Alabileceğiniz Düzeltmeler**'i geri getirir, uygulamayı Windows ile birlikte başlatmayı ve Başlat menüsünden kaldırır, ayarlarını `C:\Users\<you>\aGolden\aGoldenDiagnose` konumunda siler ve ardından `aGoldenDiagnose.exe` dosyasının nerede olduğunu söyleyerek silmenizi sağlar. Raporlarınız (its `Files` klasörü) açılır pencerede **Ayrıca Kaydedilmiş Dosyalarımı Sil** seçeneğini işaretlemediğiniz sürece kalır; raporlar için kendiniz seçtiğiniz bir klasör her zaman kalır. Elle: önce düzeltmeleri kapatın (**Bir raporda Geri Al** veya yukarıda listelenen değerleri **Geri Alabileceğiniz Düzeltmeler**'den kaldırın), **Windows ile Başlat** ve **Canlı Tut** açıksa kapatın, uygulamadan çıkın (saat yanındaki simgesine sağ tıklayın → Çıkış), ardından `aGoldenDiagnose.exe` ve `C:\Users\<you>\aGolden\aGoldenDiagnose` klasörünü silin (veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden kaldırın).

**Linux:** **Ayarlar → Tehlike Bölgesi → Kaldır** ayarlarınızı `~/aGolden/aGoldenDiagnose` konumunda, otomatik başlatma ve menü girişlerinizi siler ve AppImage'in nerede olduğunu söyler; kutuyu işaretlemediğiniz sürece raporlarınız kalır. Elle: **Oturum Açtığımda Başlat**, **Canlı Tut** ve **Uygulamalar menüsünde göster**'i açtıysanız kapatın, Steam'deki oyunlarınızda kullandıysanız başlatma seçeneğini kaldırın, sistem tepsisindeki simgesinden çıkın, AppImage'i ve `~/aGolden/aGoldenDiagnose` klasörünü silin (ve eski bir sürümden kalmışsa `~/.local/share/aGoldenDiagnose/agd-run.sh` dosyasını da silin).

## Notlar

- **Bu kopyada senkronizasyon yok.** Bu kopyada senkronizasyon bulunmuyor ve senkronizasyon sunucusuna giriş yapmanın bir yolu yok. 1.118 sürümüne kadar Ayarlar'da yanlışlıkla **Senkronizasyon sunucum aracılığıyla Claude kullan** seçeneği gösteriliyordu; burada hiçbir şey yapmıyordu (hiçbir şey gönderilmedi) ve bu sayfa 1 Aralık 2026'ya kadar senkronizasyonu yanlış tanımlıyordu.
- Windows 10 ve 11, 64-bit. Linux, 64-bit, sistem günlüklerini okumak için systemd ile (çoğu dağıtım).
- Grafik kartı sıcaklığı ve güç okumaları Windows'ta bir NVIDIA kartı gerektirir veya herhangi bir kart için açık olan anahtarla MSI Afterburner'ın çalışması gerekir; Linux'ta AMD kartlarında da çalışırlar. Geri kalanı herhangi bir cihazda çalışır.
- Dışa aktarırken adlarınızı gizleme, kullanıcı adınızı, ana dizininizin adını ve bilgisayarınızın adını göründükleri her yerde değiştirir (3 harften kısa isimler yalnız bırakılır, çünkü normal kelimelerle eşleşebilirler). Bir oyunun kendi günlüklerine yazdığı diğer şeyler, oyun içi bir oyuncu adı gibi, olduğu gibi kalır: eğer bu sizin için önemliyse göndermeden önce .zip dosyasına göz atın.
- Linux'taki sistem tepsisi simgesi, sistem tepsisi simgeleri gösteren bir masaüstüne ihtiyaç duyar (KDE, Cinnamon, Xfce yapar; GNOME'un AppIndicator uzantısına ihtiyacı vardır).
- **Steam Deck:** Masaüstü Modunda kullanın. Oyun Modunda sistem tepsisi ve geçiş yapılacak pencere yoktur; Steam başlatma seçeneği her çalıştırmayı kaydeder ve rapor bir sonraki açılışınızda Masaüstü Modunda açtığınızda oluşturulur.
- **Steam, Flatpak olarak kuruldu:** Steam, bir kez izin vermediğiniz sürece başlatma betiğini göremez: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Oyun başına grafik kullanımı: NVIDIA kartları aracılığıyla `nvidia-smi`; AMD ve Intel kartları aracılığıyla çekirdeğin kendi program başına sayaçları (ekstra araç gerekmez).
- Bu bir hobi projesi olup, herhangi bir garanti olmaksızın mevcut haliyle sağlanmaktadır. Herhangi bir oyun, başlatıcı veya donanım üreticisi ile bağlantılı değildir.
- Bir sorun buldunuz mu? Bu depoda bir sorun açın (form, kişisel bilgilerinizi dışarıda tutmanızı hatırlatır). Bir güvenlik sorunu buldunuz mu? Lütfen [SECURITY.md](.github/SECURITY.md) adresinde açıklanan şekilde özel olarak bildirin.

## Ne değişti

Her sürüm ve içindeki değişikliklerin tamamı [değişiklik günlüğünde](CHANGELOG.md) bulunabilir. Her sürümde ayrıca değişen dosyalar listelenir ve tam farklılıklara bağlantılar verilir.

## Lisans

MIT: [LİSANS](LICENSE) dosyasını inceleyin.
