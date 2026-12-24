<!-- source-sha256: 049ab5226d740908e5d557f319ba5055c4956956d88ffe85f0c28b24e4e4a7ed -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenDiagnose

Oyunlarınızı, bilgisayarınızı ve internet bağlantınızı izleyen; bir çökme veya düşüşle ilgili her şeyi okuyabileceğiniz tek bir raporda toplayan Windows ve Linux için bir uygulama.

Ücretsiz ve açık kaynaklıdır: bu depodaki kod, indirmelerin oluşturulduğu koddur, bu nedenle herkes çalıştırmadan önce ne yaptığını kontrol edebilir.

> [!WARNING]
> **Yanlış kullanıldığında, Windows'un veya internet bağlantınızın davranışını değiştirebilir.** Çoğu yalnızca okur,
> ancak **⚡ … benim için** düğmeleri Windows ayarlarını (ağ kartının ayarlarını) değiştirir ve oyunlar için çökme dökümleri
> etkinleştirilebilir. Her ağ düzeltmesinin bir **Geri Al** seçeneği vardır. Bir seferde bir düzeltme kullanın ve bir şeyler kötüleşirse **Geri Al**'a basın.
> **Oyun ayarları** sekmesi, bir oyunun ayar dosyasını (veya kayıt defteri anahtarını) yalnızca **Değişiklikleri Kaydet**'e, bir
> hazır ayara veya **Tümü … oyunlar**'a (oyunları listeler ve önce sorar) bastığınızda yazar, önceki halinin bir kopyasını sakladıktan sonra: **Geri Yükle** bunu geri yükler.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

| Oyunlarınız | Bir çökme raporu |
|---|---|
| [![Oyunlar sekmesi](screenshots/games.png)](screenshots/games.png) | [![Bir çökme raporu: ne oldu, neler denenebilir, geri alınabilir düzeltmeler, kanıt](screenshots/report.png)](screenshots/report.png) |
| **Tüm raporlar: çökme geçmişi, örüntüler, liste** | **PC ve internet ("PC'mi izle" ve "İnternetimi izle" açıkken)** |
| [![Tüm raporlar](screenshots/reports-all.png)](screenshots/reports-all.png) | [![PC sekmesi](screenshots/pc.png)](screenshots/pc.png) |
| **Ayarlar (her şey kapalı başlar)** | **Güncellemeleri kontrol et** |
| [![Ayarlar sekmesi](screenshots/settings.png)](screenshots/settings.png) | [![Güncelleme ekranı](screenshots/update.png)](screenshots/update.png) |
| **Oyun ayarları: her oyunun ayarlarını nerede tuttuğu ve ayarların kendisi** | **Raporlar: bir çökme ve en çok çökme sayısına göre sıralanmış oyunlar listesi** |
| [![Oyun ayarları sekmesi](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Sıralanmış oyunlar listesiyle bir rapor](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Oyunu seçin: Steam'de Ara | Oyunu seçin: PCGamingWiki'de Ara |
|---|---|
| [![Bu hangi oyun? Steam'de Ara'dan sonra](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Bu hangi oyun? PCGamingWiki'de Ara'dan sonra](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Bu resimlerdeki oyunlar ve PC'ler örnek için uydurmadır.

## Ne yapar

Dört sekme: **Oyunlar**, **Raporlar**, **Oyun ayarları** ve **PC**, üstte **Güncellemeleri kontrol et** yanında **Ayarlar**.

- **Oyun çökmesi.** İzlenecek oyunları siz seçersiniz. Bunlardan biri kendi kendine kapanırsa, donarsa veya bir hata ile çıkarsa, uygulama o oyunun günlük dosyalarını, çökme dökümlerini ve o anda sistemin yazdıklarını muhtemel nedenin en üstte olduğu bir rapora derler. Raporlar, yardım edebilecek birine göndermek için .zip olarak dışa aktarılabilir.
- **Bilgisayar ve internet izleyicisi.** İşlemci, bellek, ekran kartı, sürücüler ve bağlantı, canlı olarak gösterilir. Bir sorun olduğunda (bellek neredeyse dolu, ekran kartı çok sıcak, bağlantı düşüyor) saatle birlikte kaydedilir.
- **Sağlık kontrolü.** Sorunların yaygın nedenlerine bir bakış: sistemin günlüğündeki hatalar, boş alan, sürücüler, bellek.
- **Oyun ayarları** (Windows, kendi sekmesi). Oyunların ayarlarını sakladığı PC'deki her yerin haritası (Documents\My Games, Documents, AppData, Saved Games, `HKEY_CURRENT_USER\Software` altındaki kayıt defteri, izlenen her oyunun kendi klasörü, Steam'in `userdata` bulut kopyaları) ve her birinde ne bulundu. Ayar dosyalarını dostça adlarla (Görüntü, Grafikler, Ses, Kontroller) düz ayarlar olarak, pencere modu için seçenekler ve kalite için kaydırıcılarla veya dosyanın kendisi olarak görmek için bir oyun seçin. **Değişiklikleri kaydet** düğmesine basana kadar hiçbir şey yazılmaz ve dosyanın önceki hali bir kopya olarak saklanır (**Yedekler**, **Geri yükle**). Kurulu olmayan bir oyun, ayarlarının nerede olacağını gösterir. Tam olarak neyi okuduğunu ve yazdığını görmek için **Bilgisayarınızda neye dokunur** bölümüne bakın.
- **Raporlar, oyun listesi sizin istediğiniz gibi sıralı:** A–Z, en son rapor, en çok rapor veya en çok çökme (bu PC'de hatırlanır).
- **Çökme raporları az yer kaplar.** Aynı oyunun daha önceki bir raporu zaten içeren bir çökme dökümü tekrar kopyalanmaz (olduğu yerden okunur) ve büyük bir döküm (32 MB veya daha fazla) yalnızca o oyunun en son 2 raporunda saklanır (eski olanlar ne dediğini saklar). **Ayarlar → Çökme raporları için alan** (Başlangıçta sınırsız; 1, 2, 5 veya 10 GB): sınırı aşarsa, önce eski raporların büyük dökümleri, sonra en eski raporlar silinir; her oyunun en son raporu her zaman saklanır.
- **Kalıplar.** Raporlar sekmesi raporları birlikte de inceler: aynı oyunun tekrar tekrar başarısız olması, farklı oyunların çöküşlerinde aynı sürücü dosyası veya birkaç oyunun birbirini izleyen dakikalar içinde başarısız olması (bu, oyunlara değil PC'ye işaret eder).
- **Web'den çözümler.** Bir raporda, o oyun ve o hata için web'de arama yapan düğmeler vardır.
- **Bir raporu paylaşma.** .zip olarak dışa aktarın; .zip'deki her dosyada kullanıcı adınız ve PC adınızın yıldızlarla değiştirilmesini seçebilirsiniz (PC'nizdeki rapor değiştirilmez).
- **Discord'da yardım isteme.** **Discord için kopyala**, raporun kısa bir versiyonunu panoya kopyalar (kullanıcı ve PC adlarınız gizli olarak), yapıştırılmaya hazır.
- **Çökme geçmişi.** Raporlar sekmesi, son zamanlarda en çok sorunu olan oyunları gösterir ve tek bir oyun için: kaç kez, son 7 ve 30 gün, başarısız olmadan önce genellikle ne kadar süre çalıştığı, sorun türleri ve son 12 hafta için haftada bir çubuk.
- **Geri alınabilir çözümler** (Windows). Bir raporda, tek tek denenebilecek, arama içeren değişiklikler. Yalnızca o oyun için: tam ekran optimizasyonları kapalı, yüksek performanslı ekran kartı, yönetici olarak çalıştır (oyuna PC'nize tam erişim verir, Windows her başlatıldığında sorar ve bazı oyunlar veya hile önleme sistemleri bu şekilde çalışmayı reddeder), oyun kendi yüksek DPI ölçeklemesini yapar, Auto HDR kapalı, pencereli oyunlar için optimizasyonlar kapalı, Windows 8 veya Windows 7 uyumluluk modu. Her oyun için: Xbox Game Bar'ın arka plan kaydı kapalı, yakalamaları kapalı, oyun kontrolcüsünün Xbox düğmesi artık açmıyor, Oyun Modu kapalı, pencereli oyunlar için değişken yenileme hızı kapalı ve Windows'un Yüksek performans güç planı. **Aç** düğmesine basana kadar hiçbir şey değişmez; **Geri Al** tam olarak önceki hali geri yükler ve Tehlike bölgesindeki Sıfırla ve Kaldır önce hepsini geri alır. Uygulamanın açtığı çözümler üstte katlanmış olarak bir arada gösterilir ve kaç tane olduğu belirtilir (bir arama onları açar; onları bıraktığınız gibi açık veya katlanmış kalırlar). Uygulamanın açtığı her çözüm, kendi raporlarınıza göre, ondan önceki 7 gün ve sonrasında sorun raporlarını gösterir ve yardımcı olanlar önce listelenir.
- **Bir oyunu pencerede başlat.** Unity, Unreal Engine veya Source tabanlı oyunlar için, bir rapor, o oyunu pencerede veya kenarlıksız başlatan başlatma seçeneğini gösterir, başlatıcısına yapıştırmak için. Uygulama motoru, oyunun yanındaki dosyalardan anlar; kendisi hiçbir şeyi değiştirmez.
- **Bir oyun için bilinen sorunlar ve yamalar.** Bir raporda, yalnızca basıldığında sorulan her site için bir düğme: [PCGamingWiki](https://www.pcgamingwiki.com) (oyunun çözüm bölümlerinin başlıkları, her biri wiki'yi açar), Steam (oyunun en son haberleri ve yama notları; sorundan 3 gün önceki bir tane işaretlenir) ve Linux'ta [ProtonDB](https://www.protondb.com) ve [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Altında, **Daha fazla denenecek şey**: uygulamanın kendi çözüm listesi, **Yeni çözümleri kontrol et** bu sayfadan uygulamanın yeni bir sürümüne gerek kalmadan günceller.
- **Doğru oyun değil mi? Kendiniz seçin.** Uygulama, oyunun program dosyası ayrıntılarından bir oyun adı belirler, bu başka bir sürümün adı olabilir. Bir oyunda **Oyunu seçin…** veya bir raporda **Doğru oyun değil?**, adını ve isterseniz hangi oyun olduğunu belirler: **Steam'de ara** ve **PCGamingWiki'de ara** (her biri yalnızca basıldığında) yazdığınız ad için eşleşmeleri listeler veya oyunun Steam bağlantısını veya numarasını yapıştırırsınız. Ad, o oyunun raporları ve aramaları için, Steam numarası yama notları için ve PCGamingWiki sayfası rapordaki o düğme için kullanılır.
- **Raporda hızlı çözümler.** **Oyun dosyalarını doğrula**, oyunun başlatıcısından dosyalarını kontrol etmesini ister: Steam kendisi kontrol eder, Epic Games Launcher kendi doğrulamasını açar, GOG Galaxy oyunun sayfasını açar ve Battle.net, EA uygulaması, Ubisoft Connect ve Xbox uygulaması için tamirlerinin nerede olduğunu söyler; **Shader önbelleklerini temizle…**, boyutlarını gösterdikten sonra ekran kartı sürücülerinin shader önbelleklerini ve oyunun Steam önbelleğini temizler (kendileri yeniden oluşturulur).
- **Sürücü değişiklikleri.** Raporlar sekmesi, sorunların ekran kartı sürücüsü veya sistem güncellendikten sonra başladığında belirtir.
- **İnternet kesintileri incelenir.** Bir kesintiden sonra, uygulama ağ kartının adını, sürücüsünü ve ayarlarını okur ve ne deneneceğini söyler. Bir **… benim için** düğmesi, kartın bir ayarını sizin için değiştirir (Windows önce sorar) ve **Geri Al** geri yükler. **Kesinti raporu**, her kesintiyi saati ve süresiyle listeler, sağlayıcınıza göndermeye hazır.
- **Ne değiştirdiniz.** Kendi değiştirdiklerinizi (örneğin "yeni Cat 6 kablosu") not edin, uygulamanın sizin için yaptığı değişikliklerin yanında, her birinin öncesi ve sonrası için günlük kesinti sayılarıyla, böylece yardımcı olup olmadığını görebilirsiniz.
- **Yapay zeka ile açıklama (isteğe bağlı).** Bir rapor veya sorun, Ayarlar → Yapay Zeka'da seçtiğiniz yapay zeka tarafından açıklanabilir, her zaman kendi anahtarınızla: Claude, OpenRouter (ücretsiz modeller işaretli, her modelin bağlam boyutu gösterilir ve liste en büyük bağlama veya en düşük fiyata göre sıralanabilir), herhangi bir OpenAI uyumlu hizmet veya PC'nizdeki yerel bir yapay zeka modeli. **Bunu sor**, PC sekmesindeki tek bir sorun hakkında bir soruyu alır. **Her raporu tek başına açıkla**, yeni bir çökme raporunu ilk açtığınızda açıklar. Bunların hepsi ayarlayana kadar kapalıdır.
- **Yapay zeka, istemedikçe görünmez.** Ayarlar → Yapay Zeka → **Yapay zeka özelliklerini göster** kapalı başlar: açana kadar, uygulamanın hiçbir yerinde yapay zeka ile ilgili hiçbir şey görünmez (Açıkla veya Sor düğmeleri yok, yapay zeka ayarları yok), tüm yapay zeka ayarları kapalıdır ve hiçbir şey asla bir yapay zekaya gönderilmez. Tekrar kapatmak, yapay zeka ayarlarını da kapatır.
- **Uzun listeler düzenli kalır.** Uzun olabilen her listede bir arama kutusu vardır ve biriken her şey kapatılabilir, gizlenebilir veya arşivlenebilir.
- **"Şununla yapıldı" bağlantısı (varsayılan olarak kapalı).** Bir raporda **Özeti kopyala** ve **Discord için kopyala** yanında bir onay kutusu **Bir "Şununla yapıldı" bağlantısı ekle** bulunur. İşaretlendiğinde, kopyalanan metin boş bir satırla ve `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app` ile biter. Başka hiçbir şey eklenmez ve hiçbir şey gönderilmez; uygulama seçiminizi bu PC'de hatırlar.
- **Seçtiğiniz güncellemeler.** **Güncellemeleri kontrol et** en üstte bulunur. Uygulama, **Ayarlar → Uygulama açıldığında güncellemeleri kontrol et**'i açmadıkça asla kendi kendine kontrol etmez (varsayılan olarak kapalı). Yeni bir sürüm çıktığında, düğme **v… sürümüne güncelle** olur. **Ayarlar → Güncellemeler** ayrıca **Zorla güncelle**'ye de sahiptir, bu en son sürümü zaten sahip olduğunuzda bile tekrar yükler (bir güncelleme takıldığında kullanışlıdır). **Ayarlar → Güncellemeler → Güncellemeleri kontrol et'e bastığımda hemen yükle** (varsayılan olarak kapalı): açıkken, başlattığınız bir kontrol, bulduğu sürüm için doğrudan **Kabul et ve güncelle** ekranına gider; kapalıyken, yalnızca ne bulduğunu gösterir ve **v… sürümüne güncelle** için bekler.
- **Görünümünüz.** Koyu, Açık veya AMOLED teması, metin boyutu ve tepside küçült veya kapat.
- **Kurulumu başlat.** İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir kurulum her ayarı tek tek, ekrandan ekrana geçer, hepsi açana kadar kapalıdır. **Başlangıç kurulumunu atla** her şeyi kapalı bırakır; **Ayarlar → Başlangıç kurulumu → Başlangıç kurulumunu tekrar çalıştır** tekrar çalıştırır.
- **Çıkmadan önce sor** (varsayılan olarak kapalı): X ve **Kapat** önce sorar. Soruda bir **Tekrar sorma** kutusu vardır: işaretleyip **Kapat**'a basmak bu ayarı tekrar kapatır.
- **Ayarlar → Tehlike bölgesi** (açana kadar katlanmış): **Uygulamayı sıfırla**, **Kaldır** ve **Kaldır ve ayarlarını sil**. Her düğmeye 3 kez basılmalı, sonra uygulama bir kez daha sorar ve tam olarak neyin silineceğini gösterir. Onunla kaydettiğiniz dosyalar kalır.

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français (elle tarafından çevrildi), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. Diğer 13 dil yerel bir yapay zeka
modeli ile çevrildi ve ardından kontrol edildi: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir issue açın).

Kurulum başlangıcı önce sorar (Aynı olarak Windows, veya bir dil). **Ayarlar → Dil** bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusuyla (dilin kendi adı, İngilizce adı veya kodu ile). Tüm metinler uygulamanın kendisindedir (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez. Çökme raporları, kopyalar ve yapay zeka yanıtları dili takip eder; oyun günlükleri ve Windows'un kendi mesajları olduğu gibi kalır.

## İndir ve çalıştır

Her şey her iki sistemde de **kapalı** olarak başlar: **Ayarlar**'daki her anahtar, ilk açtığınızda kapalıdır; bunlar arasında bilgisayarınızı, internetinizi ve oyunlarınızı izleme, bildirimler, Windows ile başlat, canlı tutma, tepsisi seçenekleri, yapay zekâ seçenekleri ve **Uygulama açıldığında güncellemeleri kontrol et** de vardır. (Belleğin neredeyse dolu sayılacağı zaman gibi değer olan birkaç ayar, makul bir değerde başlar ancak izlemeyi açana kadar hiçbir şey yapmaz.) **Ayarlar**'ı açın ve istediğiniz şeyleri açın.

**Windows 10 and 11 (64-bit)**

1. **aGoldenDiagnose.exe** dosyasını [en son sürümden](../../releases/latest) alın.
2. İstediğiniz herhangi bir klasörden çalıştırın (İndirilenler, Masaüstü, bir USB bellek…). Kurulacak bir şey yoktur ve .exe dosyasını daha sonra başka bir yere taşıyabilirsiniz: çalışmaya devam eder.

.exe dosyası nerede olursa olsun, uygulamanın sakladığı her şey tek bir klasörde tutulur: `C:\Users\<you>\aGolden\aGoldenDiagnose`:
ayarları `Settings` klasöründe, raporları ise `Files` klasöründedir (Ayarlar'da başka bir klasör seçmedikçe). Yardımcı bir program yoktur: 2.0 sürümünden itibaren uygulama doğrudan Windows'tan ister (daha önceki bir sürümün `bin\agd-helper.exe` dosyası, 2.0 veya sonrasının ilk çalıştırılmasında silinir). (Uygulamanın kendisi, Electron ile derlenen herhangi bir tek dosyalı uygulama gibi, her açıldığında kendi program dosyalarını
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` klasörüne açar; orada sizin bir şeyiniz saklanmaz.)

Daha önceki bir sürümden güncelleme, ayarlarını bir kez `%APPDATA%\aGoldenDiagnose` klasöründen bu klasöre taşır (eski klasör, kopya kontrol edilmeden silinmez). Ayarlarınız ve raporlarınız saklanır. (Eski klasör sürümünün bir kopyası,
1.78'den 1.118'e, sürüm sayfasındaki `aGoldenDiagnose-windows.zip` dosyası üzerinden tek .exe dosyasına kendisini günceller; bu zip, .exe dosyasını ve zararsız bir yer tutucu dosya olan `agd-helper.exe` adlı dosyayı içerir (birkaç kelime metin, bir program değil) ve tek .exe dosyası ilk çalıştırmada eski klasörü temizler. 1.119'dan 1.146 sürümleriyle güncellenmiş bir kopyada, .exe dosyasının yanında `app.asar` ve `elevate.exe` içeren bir `resources` klasörü hâlâ olabilir: bunları kullanan bir şey yoktur, bu klasörü elle silin. Yeni indirmeler asla zip dosyasına ihtiyaç duymaz.)

Ya da Windows'ta aGolden uygulamalarını kuran ve güncelleyen [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden kurun (aGoldenDiagnose.exe dosyasını `C:\Users\<you>\aGolden\aGoldenDiagnose` klasörüne koyar; ayarlarınız ve raporlarınız saklanır). Sadece **Güncellemeleri kontrol et** düğmesine bastığınızda bulduklarını gösterir ve **Güncelle** düğmesine basana kadar hiçbir şey kurmaz.

Windows, dosyanın ücretli bir imzası olmadığı için ilk seferde "Windows bilgisayarınızı korudu" mesajını gösterebilir. **Daha fazla bilgi → Yine de çalıştır** seçeneğini seçin.

**Windows ile nasıl iletişim kurar (yardımcı program yok).** aGoldenDiagnose'ın Windows'tan ihtiyaç duyduğu her şey, uygulamanın kendi kodu tarafından, Windows'un kendi işlevleri (Görev Yöneticisi ve Olay Görüntüleyicisi'nin kullandığı işlevler) aracılığıyla ve uygulamanın bunları çağırmasını sağlayan küçük açık kaynaklı [koffi](https://koffi.dev) kütüphanesi (MIT lisansı) ile istenir. Bunun için diske başka bir program yazılmaz veya çalıştırılmaz. Bu kod [`desktop/win-reader.js`](desktop/win-reader.js) dosyasıdır, okuyabileceğiniz tek bir dosyadır; uygulama tarafından başlatılan uygulamanın kendi exe dosyasının ikinci bir kopyası olarak çalışır.

- **Ne yapar:** Oyunları dışarıdan, Görev Yöneticisi'nin yaptığı gibi izler (çalışıyor mu, ne kadar işlemci, bellek ve ekran kartı kullanıyor, penceresi yanıt veriyor mu, nasıl sonlandı), bir çökme hakkında Windows olay günlüğünü okur, oyunun günlük ve çökme dosyalarını bulup rapora kopyalar, PC sekmesi için sıcaklıkları ve ağ kartının durumunu okur, **PC'mi Kontrol Et**'in baktıklarını okur (sürücüler, bellek, Windows Güncelleştirmesi, Windows Güvenliği, güç planı, ağ kartının ayarları ve olay günlüğündeki kayıtları ve oyunlar için: Microsoft Visual C++ çalışma zamanları ve eski DirectX dosyalarının kurulu olup olmadığı, ekran kartı sürücüsünün zaman aşımı ayarları, GPU zamanlaması, Bellek bütünlüğü, Oyun Modu ve Oyun Çubuğu'nun arka plan kaydı, kayıt defterinden okunur, Windows'un okunmasına izin verdiğinde C:\Windows\Minidump içindeki her mavi ekran dökümünün üstündeki durdurma kodu ve son 60 günün program, sürücü ve Windows güncelleştirmesi kurulum tarihleri, çökme sorunları başlamadan hemen önce ne değiştiğini göstermek için; Bunu sor (Claude) yalnızca sayıyı alır, asla adları almaz. Rapor, son 60 günde kurulan programları ve güncelleştirmeleri listeler: paylaşmadan önce kontrol edin.) ve butonlarına bastığınızda Windows'un kendi araçlarını (Aygıt Yöneticisi ve benzerleri) açar.
- **Onu ne yapabilir:** Yalnızca aGoldenDiagnose. Uygulama onu başlatır ve kendi özel boru hattı (standart girdisi) üzerinden onunla konuşur; başka hiçbir program oraya yazamaz ve emir almak için hiçbir ağ portu, adlandırılmış boru hattı veya dosya açmaz.
- **Asla ne yapmaz:** Oyunlara hiçbir şey enjekte etmez veya belleklerini okumaz, hiçbir şey indirmez ve hiçbir yere hiçbir şey göndermez. Başlattığı tek programlar, ekran kartının sıcaklığı için (varsa) NVIDIA'nın kendi `nvidia-smi`'si, butonlarına bastığınızda Windows'un araçları, aşağıda listelenen durumlar için Windows PowerShell ve **Arka planda çalışmaya devam et** açıksa aGoldenDiagnose'un kendisi tekrar (ve yalnızca kendi ayrıntıları aGoldenDiagnose olduğunu söyleyen bir dosya).
- **Zorla kapat** (zaten açıkken ikinci bir kopya açtığınızda teklif edilir): Açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu belirtir ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama, penceresiz olarak Windows PowerShell'i bir kez başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.
- **Windows PowerShell nerede kullanılır** (Windows'un kendi, gizli, asla zamanlayıcıda arka planda değil): **PC'mi Kontrol Et**'e bastığınızda, ağ kartının sayfasını açtığınızda veya bir raporun oyunların neye ihtiyacı olduğunu kontrol ettiği durumlarda (Windows'un yönetim verilerini okumak için: sürücülerin sağlığı, bellek, Windows güncelleştirmeleri, Windows Güvenliği, ağ kartının ayarları); yönetici hakları isteyen iki adımda, yalnızca onlara bastıktan sonra (Windows her seferinde önce sorar): **Derinlemesine kontrol (yönetici olarak)** ve ağ kartının **⚡ … için** butonları (ve onların **Geri Al**'ı); ve bir oyun için Windows'un çökme dökümlerini açtığınızda veya kapattığınızda, bu Windows'un kendi ayarını Windows'un `reg.exe`'si üzerinden yönetici olarak yazar (Windows önce sorar), yalnızca düz bir oyun adı ve bir klasörle.

**Linux (64-bit)**

1. **aGoldenDiagnose.AppImage** dosyasını [en son sürüm](../../releases/latest) adresinden edinin.
2. Çalıştırılabilir hale getirin ve başlatın: Dosyaya sağ tıklayın → Özellikler → "Dosyayı program olarak çalıştırmaya izin ver" seçeneğini işaretleyin veya bir terminalde `chmod +x aGoldenDiagnose.AppImage` komutunu çalıştırıp ardından `./aGoldenDiagnose.AppImage` komutunu kullanın. Kurulacak hiçbir şey yoktur.

Eğer uygulama başlamazsa, sisteminizde AppImage dosyalarının kullandığı FUSE 2 bileşeni eksik olabilir (Ubuntu 22.04 ve üzeri sürümlerde: `sudo apt install libfuse2`, 24.04 sürümünde ise `libfuse2t64`). Uygulama asla kendiliğinden yönetici yetkileri istemez.

## Bu oyunu kontrol et (başka bir programdan)

Herhangi bir program ona bir oyun verebilir: `aGoldenDiagnose.exe --check "C:\Games\Made Up Game\game.exe"`. Oyun, izlenen oyunlara eklenir ve Oyunlar sekmesinde gösterilir. Uygulama zaten açıksa, oyun açık pencereye gider.

## Yalnızca yönetici olarak çalışanlar

Her şey yönetici hakları olmadan çalışır. Yönetici olarak (sağ tık → Yönetici olarak çalıştır veya aGoldenHub kartındaki
**Yönetici olarak çalıştır** anahtarı), aGoldenDiagnose bunları Windows her seferinde sormadan yapar (yoksa
Windows'un kendi uyarısı her seferinde önce sorar):

- Bir oyun için **Çökme dökümleri** açık veya kapalı.
- Kontrolün **sürücü sağlığı** (aşınma, sıcaklık, hatalar).
- Ağ kartının **⚡ … benim için** düzeltmeleri (ve bunların **Geri Al** işlemleri).

## Bilgisayarınızda nelere dokunur

**Windows**

| | |
|---|---|
| **Okumalar** | Çalışan programların listesi (izlenen bir oyunun başlatıldığını ve kapatıldığını fark etmek için), izlediğiniz oyunların klasörlerindeki günlük ve çökme dökümü dosyaları, Windows olay günlüğü ve donanım okumaları (işlemci, bellek, grafik kartı, sürücüler ve sıcaklık sensörleri, ağ adaptörleri ve internet kesintisi sonrasında ağ adaptörünün sürücüsü ve güç tasarrufu ayarları, hepsi salt okunur). |
| **Yazmalar** | Her şey tek bir klasörde, `C:\Users\<you>\aGolden\aGoldenDiagnose`: raporları ve günlükleri `Files` içinde (veya daha önceki bir sürüm bunları orada tutuyorsa `Documents\aGolden\aGoldenDiagnose\Files` veya `Documents\aGoldenDiagnose`: hiçbir şey kendiliğinden taşınmaz), ayarları `Settings` içinde (bir kez `%APPDATA%\aGoldenDiagnose`'dan oraya taşındı), Claude anahtarınız (eklerseniz) Windows hesabınız için (DPAPI) şifrelenmiş olarak `Settings\vault.json` içinde, asla düz metin olarak değil, ve .zip olarak dışa aktardığınız bir rapor veya .txt olarak kaydettiğiniz bir kesinti raporu, raporların yanındaki `Exports` içinde (veya o klasör hâlâ dosyalar içeriyorsa `Downloads\aGoldenDiagnose`). **Güncelle** veya **Zorla güncelle** tuşuna bastığınızda, yeni sürümü indirir ve kendi .exe dosyasını onunla değiştirir. **PC'mi izle** açıkken, son iki dakikalık okumalarını (işlemci, grafik kartı ve bellek kullanımı ve sıcaklıkları, ve en yoğun 5 program adı) ayarlar klasöründeki `last-readings.json` dosyasında tutar, böylece ani bir kapanma yeniden başlatmadan sonra açıklanabilir; **PC'mi izle** kapatıldığında bu dosya silinir. Başka hiçbir şey. |
| **aGoldenHub'dan bir not** | Yalnızca [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) kullanıyorsanız ve uygulama zaten açıkken orada bu uygulamaya tıklarsanız ve Hub pencereyi kendisi yükseltemezse (uygulama tepsidedir): Hub, bir zaman damgası ve başka hiçbir şey içeren `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt` dosyasını yazar. Uygulama bu dosyayı saniyede yaklaşık iki kez arar, siler ve penceresini öne getirir. Uygulama yaklaşık bir saniye içinde almazsa, Hub onu kendisi siler; uygulama başlarken kalan bir dosyayı da siler. Notun içinden hiçbir şey okunmaz ve hiçbir şey çevrimiçi gitmez. `quit.txt` aynı şekilde çalışır: aGoldenHub uygulamayı güncellemesinden veya kapatmasından önce bırakır ve bu uygulamanın ikinci bir kopyası, **Zorla kapat ve bunu aç** seçeneğini seçtiğinizde bırakır; açık kopya onu siler ve normal şekilde çıkar. |
| **Windows'a yapılan değişiklikler** | Hiçbiri, eğer **Geri alınabilir düzeltmeler**'den (aşağıda) birinde **Aç** tuşuna basmıyorsanız veya oturum açtığınızda başlatılan programlara uygulamayı ekleyen **Windows ile başlat** veya **Arka planda çalışmaya devam et**'i açmıyorsanız (normal Windows yolu, zamanlanmış görev veya hizmet yok). Kapatıldığında tekrar kaldırılır. **Arka planda çalışmaya devam et** açıkken, uygulama ve küçük yardımcısı, biri sonlandırılırsa birbirini yeniden başlatır. Bir oyundaki **Çökme dökümleri…** düğmesi, kullanırsanız, Windows'tan (bir kez, yönetici istemiyle) o oyun için küçük bir çökme dökümü tutmasını ister; tekrar basmak bunu kapatır. Bir internet kesintisinin altındaki **… benim için** düğmeleri, birine (iki kez) basıp Windows'un yönetici istemine onay verirseniz, ağ kartınızın o tek ayarını, kartın kendisinin listelediği seçeneklerden birine değiştirir; **Değiştirdikleriniz** altındaki **Geri Al** onu geri koyar. PC sekmesindeki **Windows Kısayolları** yalnızca Windows'un kendi araçlarını (Aygıt Yöneticisi gibi) açar; kendileri hiçbir şey değiştirmez. |
| **Yönetici yetkileri** | Gerekli değil. Yalnızca isteğe bağlı **Derinlemesine kontrol (yönetici olarak)** ve **Çökme dökümleri…** düğmeleri her basışta bir kez ve yalnızca onlara bastığınızda bunları ister. |
| **Oyun dosyaları** | Asla değiştirilmez, **Oyun ayarları** sekmesinde (sonraki satır) kaydetmeyi seçtiğiniz bir oyunun ayar dosyaları dışında. Aksi halde yalnızca günlükleri ve çökme dökümlerini okur. Bir oyunun belleğine veya anti-cheat'ine dokunmaz. **Oyun dosyalarını doğrula** yalnızca oyunun başlatıcısından onları kontrol etmesini ister (kontrolü başlatıcı yapar). Bir oyunun hangi başlatıcıdan olduğu, başlatıcıların kendilerinin tuttuğu dosyalardan okunur (Epic'in `C:\ProgramData\Epic` içindeki kurulum manifestleri, bir GOG oyununun `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state`, XboxGames / WindowsApps klasörleri). |
| **Oyun ayarları** | Yalnızca Oyun ayarları sekmesini açtığınızda veya **Tekrar bak**'a bastığınızda **Okur** (liste bir dakika boyunca yeniden kullanılır; arka planda hiçbir şey çalışmaz): Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Kaydedilmiş Oyunlar, her izlenen oyunun kendi klasörü ve Steam'in `userdata` klasöründeki küçük ayar dosyaları (ini, cfg, json, xml ve benzeri) ve `HKEY_CURRENT_USER\Software` altındaki kayıt defteri. Yalnızca **Değişiklikleri kaydet** veya **Geri koy**'a bastığınızda ve yalnızca baktığınız dosya veya kayıt defteri anahtarı için **Yazar**: bir ayar dosyası, önceki hâlinin bir kopyası tutulduktan sonra yazılır; ayarlarını `HKEY_CURRENT_USER\Software\<company>\<game>` içinde tutan bir oyun için, değiştirdiğiniz değerler, tüm anahtarın `reg export`'undan sonra Windows'un kendi `reg.exe`'siyle ayarlanır. **Yedekler** `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`'a gider, dosya başına bir klasör, en yeni 10 tanesi tutulur (Ayarlar → Dosya başına tutulan yedekler); **Geri koy** birini geri yükler (bir kayıt defteri yedeği `reg.exe` ile içe aktarılır). Başlangıçta kapalı: **Kaydettikten sonra dosyayı salt okunur yap** (dosyanın salt okunur işaretini ayarlar) ve **Oyun çalışırken bekle** (çalışırken yapılan bir değişiklik, kapandığında yazılır). Herhangi bir yere hiçbir şey gönderilmez, isteğe bağlı PCGamingWiki araması dışında (aşağıda). |
| **Geri alınabilir düzeltmeler** | Yalnızca bir raporda **Aç**'a bastığınızda ve yalnızca kendi Windows ayarlarınızda (HKCU, yönetici yok): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (o oyunun .exe satırında bir kelime: tam ekran optimizasyonları kapalı, yönetici olarak çalıştır, yüksek-DPI ölçekleme oyun tarafından, Windows 8 veya 7 uyumluluk modu), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (o oyunun .exe satırında bir ayar: yüksek performanslı grafik kartı, Auto HDR kapalı, pencereli oyunlar için optimizasyonlar kapalı; ve `DirectXUserGlobalSettings` satırında, her oyun için değişken yenileme hızı kapalı), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (Game Bar'ın arka plan kaydı), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (Game Bar'ın yakalamaları), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 ve `AutoGameModeEnabled` = 0 (Xbox düğmesi, Oyun Modu) ve kullanılan güç planı (uygulama Windows'un kendi `powercfg.exe`'sini okumak, Yüksek performans ayarlamak ve Geri Al'da önce kullanılanı ayarlamak için çalıştırır; yönetici yok). Bir oyunun satırı bunlardan birkaçını içerebilir; birini açmak veya geri almak yalnızca kendi kelimesini veya ayarını değiştirir. **Yönetici olarak çalıştır** o oyuna PC'nize tam erişim verir; Windows her başlatışında sorar ve bazı oyunlar veya anti-cheat'ler bu şekilde çalışmayı reddeder. Önceden orada olanlar, ayarlar klasöründeki `fixes.json` dosyasında, değiştirdiği her oyunun .exe dosyasının yoluyla (bir yol Windows kullanıcı adınızı içerebilir) tutulur; PC'nizde kalır ve asla bir raporda veya dışa aktarımda yer almaz. **Geri Al** onu tam olarak geri koyar. Sıfırla veya Kaldır (Tehlike bölgesi) önce hepsini geri koyar. |
| **Shader önbellekleri** | Yalnızca bir raporda **Shader önbelleklerini temizle…**'e bastığınızda ve onayladığınızda: grafik sürücülerinin shader önbelleklerini `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) ve `C:\ProgramData\NVIDIA Corporation\NV_Cache` içinde ve oyunun Steam shader önbelleğini boşaltır. |

**Linux**

| | |
|---|---|
| **Okur** | Linux'un `/proc` içinde çalışan programlar hakkında yayınladıkları (`top`'un okuduğu yer), izlediğiniz oyunların günlük ve çökme dosyaları (Proton veya Wine üzerinden çalıştırılan oyunlar için, o oyunun kendi ön ekinde), `journalctl` üzerinden sistem günlüğü (çökmeler, ekran kartı sürücüsü, bellek yetersizliği, donanım ve sürücü hataları) ve `/sys`, `df` ile NVIDIA kartlarda `nvidia-smi`'den donanım okumaları. |
| **Yazar** | Her şeyi tek bir klasörde, `~/aGolden/aGoldenDiagnose`: raporları ve günlükleri `Dosyalar` içinde (daha önceki bir sürüm bunları orada tutuyorsa `~/Belgeler/aGoldenDiagnose`), ayarları `Ayarlar` içinde (bir kez `~/.config/aGoldenDiagnose`'dan oraya taşındı) ve dışa aktardığınız .zip formatında bir rapor veya .txt olarak kaydettiğiniz bir kesinti raporu, raporların yanında `Dışa Aktarımlar` içinde (o klasör hâlâ dosyalar içeriyorsa `~/İndirilenler/aGoldenDiagnose`). **Güncelle** veya **Zorla güncelle**'ye bastığınızda, yeni AppImage'yi indirir ve eski olanın yerine koyar. Steam başlatma seçeneğini kullanıyorsanız (aşağıda): `~/aGolden/aGoldenDiagnose/agd-run.sh` betiği ve `~/aGolden/aGoldenDiagnose/runs` içinde her oyun çalıştırması için birkaç küçük dosya, rapor oluşturulduktan sonra (veya 7 gün sonra) silinir. **PC'mi izle** açıkken, son iki dakikalık okumalarını (işlemci, ekran kartı ve bellek kullanımı ve sıcaklıkları, en fazla 5 en yoğun program adı) ayarlar klasöründeki `last-readings.json` dosyasında tutar; **PC'mi izle** kapatıldığında bu dosya silinir. Başka hiçbir şey. |
| **Sisteme yapılan değişiklikler** | Yok, eğer **Oturum açtığımda başla** veya **Arka planda çalışmaya devam et**'i açmıyorsanız; bunlar kendi otomatik başlatma klasörünüze `~/.config/autostart/aGoldenDiagnose.desktop` adlı tek küçük dosyayı koyar, ya da **Uygulamalar menüsünde göster**, ki bu da `~/.local/share/applications` içine bir tane koyar. Kapatıldıklarında silinirler. **Arka planda çalışmaya devam et** açıkken, yardımcı program uygulama sonlandırılırsa uygulamayı yeniden başlatır. |
| **Yönetici yetkileri** | Hiçbir zaman gerekmez. Sadece isteğe bağlı **Derin inceleme (şifrenizi ister)** düğmesi, bastığınızda, her sürücünün kendi sağlığını okumak için `smartctl`'yi sisteminizin şifre istemi (`pkexec`) üzerinden çalıştırır. Sadece okur. |
| **Oyun dosyaları** | Hiçbir zaman değiştirilmez. Oyunlara bağlanmaz (ptrace yok), belleklerini okumaz ve anti-cheat'lerine dokunmaz. **Oyun dosyalarını doğrula** sadece Steam'den bunları kontrol etmesini ister. |
| **Shader önbellekleri** | Sadece bir raporda **Shader önbelleklerini temizle…**'ye bastığınızda ve onayladığınızda: `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` ve oyunun Steam shader önbelleğini boşaltır. |

Linux, dış bir programın bir oyunun nasıl sonlandığını veya penceresinin yanıt vermemeyi durdurup durdurmadığını görmesine izin vermez. Uygulama, bir çökme olayını kendi başına, geride bıraktığı izlerden tanır: systemd tarafından kaydedilen bir çekirdek dökümü, `/var/crash` içindeki bir çökme raporu (Ubuntu, Mint), sistem günlüğünde bir satır, oyunun kendi çökme dosyaları ve günlüğü. Sadece Windows'ta bulunan **Çökme dökümleri…** düğmesi gösterilmez.

### Steam başlatma seçeneği (Linux, isteğe bağlı)

Tam resim için, küçük bir betik üzerinden bir oyun başlatın: **Ayarlar → Linux → Başlatma seçeneğini kopyala**, ardından Steam'de bunu oyunun **Özellikler → Genel → Başlatma seçenekleri** alanına yapıştırın. Görünümü `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%` şeklindedir.

Bu sürümden önce başlatma seçeneğini kullandınız mı? `~/.local/share/aGoldenDiagnose` konumundaydı; uygulama bunu taşıdı ve eski konumda yeni betiğe devralan iki satırlık bir dosya bıraktı, böylece oyunlarınız başlatmaya devam eder. Yeni başlatma seçeneğini bir kez yapıştırın (Ayarlar bunu gösterir), ardından o eski dosya kaldırılabilir.

- Rapor, o zaman oyunun **gerçek çıkış kodunu** (veya onu sonlandıran sinyali, örneğin bir segmentasyon hatası) ve çalışırken **oyunun yazdırdığı her şeyi** içerir; bu genellikle neyin yanlış gittiğini söyler.
- Bu şekilde başlatılan oyunlar, **Oyunlarımı başlatıcılarımdan kendileri izle** kapalıyken bile izlenir.
- Oyun çalışırken aGoldenDiagnose kapatıldıysa, rapor bir sonraki açılışta oluşturulur.
- İsteğe bağlı: **Proton'un kendi günlüğü** (açana kadar kapalı) Proton'dan bu çalıştırmalar için ayrıntılı günlüğünü yazmasını ister ve rapora ekler. Bir oyunu yavaşlatabilir ve büyük boyutlara ulaşabilir.
- Betik, okuyabileceğiniz düz bir metin dosyasıdır: oyunu tam olarak Steam'in istediği gibi başlatır, ne zaman başladığını ve bittiğini ve çıkış kodunu not eder ve oyunun yazdırdıklarını kaydeder. Başka hiçbir şeyi başlatmaz ve hiçbir yere hiçbir şey göndermez. Kullanmayı durdurmak için Steam'deki başlatma seçeneğini silin.

## İnternet üzerinden ne gönderir

Kendi başına: hiçbir şey. Hesap yok, takip yok ve "ana makineye arama" yok. Açıldığında internetten hiçbir şey yüklenmez: Windows'un yazım denetleyicisi kapalıdır, bu nedenle yazım sözlüğü indirilmez.

**Daha önceki sürümler kendi kendine internete çıkıyordu.** 1.73 ve daha eski sürümler, açıldıktan yaklaşık bir saniye sonra (ve 30 dakika sonra uygulamaya geri döndüğünüzde tekrar) bu sayfayı yeni sürüm olup olmadığını kontrol etmek için kendi kendine ziyaret ediyordu ve Windows'ta açıldıklarında Google'dan bir yazım sözlüğü indiriyordu. Hiçbir şey kurulmadı ve herhangi bir web isteğinin gösterdiği (IP adresiniz ve GitHub'a uygulamanın adı) dışında sizin veya bilgisayarınızla ilgili hiçbir şey gönderilmedi, ancak bu sizin istemeden gerçekleşti. Sürüm 1.75 her ikisini de düzeltir ve bu eski indirmeler Releases sayfasından kaldırıldı (kodları bu repozituarın geçmişinde kalır).

Sadece bunlar için ve yalnızca eşleşen özellik kullanıldığında internete çıkar:

- **Güncellemeleri kontrol et** (yalnızca bastığınızda veya **Uygulama açıldığında güncellemeleri kontrol et** seçeneğini açtıysanız her uygulama açılışında, varsayılan olarak kapalı) bu deposunun Releases sayfasından en yeni sürümü ister. **Güncelleme** önce o sürümün notlarını, tarihini, boyutunu ve SHA-256 değerini gösterir ve yalnızca **Onayla ve güncelle** düğmesine bastığınızda oradan indirir (GitHub, herhangi bir indirmede olduğu gibi IP adresinizi görür). **Zorla güncelle** (Ayarlar → Güncellemeler, ikinci kez bastıktan sonra) en yeni sürümle aynı işlemi, zaten sahip olsanız bile yapar. Kendi kendine asla güncellemez ve **Ayarlar → Güncelleme olduğunda bana bildir**, yeni bir sürüm çıktığında bildirimi kapatır.
- **İnternetimi izle** (varsayılan olarak kapalı) yönlendiricinize, `1.1.1.1` ve `8.8.8.8` adreslerine ping atar ve `example.com` adresini arar, bağlantınızın çalışıp çalışmadığını söylemek için.
- Bir rapordaki **Ara düğmeleri** tarayıcınızda (Brave Search) bir web araması açar; bunlara **Topluluk yamaları ve düzeltme modları** satırı da dahildir, bu satır o oyun için Nexus Mods, GitHub, ModDB ve Steam Workshop'ta arama yapar. Uygulamanın kendisi bu sitelere hiçbir şey sormaz ve hiçbir mod indirmezi.
- **Bilinen sorunlar ve yamalar** (bir raporda, her biri yalnızca düğmesine bastığınızda) o tek oyun için tek bir siteye, Steam numarasıyla veya Steam oyunu değilse adıyla soru sorar. Sizin veya PC'nizle ilgili hiçbir şey gönderilmez. **PCGamingWiki**: `www.pcgamingwiki.com` (oyunun sayfası ve o sayfanın bölümlerinin listesi). **Steam: yama notları**: `api.steampowered.com` (oyunun haber listesi). **Linux: ProtonDB ve anti-cheat** (Sadece Linux): `www.protondb.com` (oyunun puanı) ve `raw.githubusercontent.com` (Are We Anti-Cheat Yet listesi, dosyanın tamamı). Yalnızca başlıklar ve bağlantılar gösterilir; sayfalar tarayıcınızda açılır.
- **Steam'de Ara** (**Oyunu seç…** / **Doğru oyun değil mi?**, yalnızca bastığınızda) yazdığınız oyun adını `store.steampowered.com` adresine gönderir ve eşleşmeleri listeler, böylece bir programın gerçekten hangi oyun olduğunu söyleyebilirsiniz. Yanındaki **PCGamingWiki'de Ara**, o adı `www.pcgamingwiki.com` adresine gönderir ve sayfalarını listeler (orijinal ve remaster ayrı sayfalardır). Başka hiçbir şey gönderilmez.
- **Mağazalardan oyun kapakları** (Ayarlar, varsayılan olarak kapalı) Oyunlar sekmesindeki her oyunun kapağında kendi resmini gösterir. Steam oyunları, Steam'in PC'nizde zaten tuttuğu resmi önce kullanır: uygulama bunu Steam klasörünüzden (`appcache\librarycache`) okur, yalnızca ayar açıkken ve bunun için hiçbir şey yüklenmez; aksi halde uygulama `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (Epic oyunları), `api.gog.com` (GOG oyunları) veya `store.steampowered.com` (diğer herhangi bir oyun, yalnızca bir Steam oyunu aynı ada sahipse, boşluklar, tireler ve ™ işaretleri hariç, böylece "Forza Horizon5" "Forza Horizon 5"i bulur ama eklenti paketlerinden hiçbirini bulmaz; ad yanlışsa, oyunu **Yeniden Adlandır** ve tekrar aranır; kısa adlı bir program, örneğin `PWAAT.exe`, kendi klasörünün adıyla da aranır, "Phoenix Wright Ace Attorney Trilogy", ancak bir oyunun klasöründeki yardımcı program asla o oyunun kapağını almaz). Başka bir oyunun resmi olan bir resim: kapağa sağ tıklayın → **Yanlış kapak**, ve harfler bunun yerine gösterilir (**Kapağını tekrar ara** bunu geri alır). Yalnızca oyunun mağaza numarası veya adı gönderilir, sizin veya PC'nizle ilgili hiçbir şey gönderilmez. Kendi seçtiğiniz bir resim (bir kapağa sağ tıklayın → **Kapak resmi…**) PC'nizde kalır ve asla gönderilmez. Aynı menüdeki **Ada göre kapak bul…**, anahtar açık veya kapalıyken çalışır: bir ad yazarsınız ve Ara'ya basarsınız (ad `store.steampowered.com` adresine gider, başka hiçbir şey), listeden oyunu seçersiniz (küçük resimleri `steamstatic.com` adresinden yüklenir) ve kapağı bir kez `steamstatic.com` adresinden indirilir ve PC'nizde o oyunun kendi resmi olarak saklanır. Yalnızca kapağı değiştirir, uygulamanın onu hangi oyun olarak aldığını değiştirmez.
- **Oyun ayarları: Bir oyunun ayarlarını PC'de nerede tuttuğunu PCGamingWiki'de ara** (Ayarlar, varsayılan olarak kapalı): açıkken ve aramaya bastığınızda, yalnızca oyunun adı `pcgamingwiki.com` adresine gider; cevap, wiki'nin adlandırdığı yerlerin listesi olup, bu PC'de yoklarsa "burada olurdu" olarak gösterilir.
- **Yeni düzeltmeleri kontrol et** (bir raporda, yalnızca bastığınızda) bu depodan `raw.githubusercontent.com` üzerinden tek bir dosya, `fixes.json`, indirir. Hiçbir şey gönderilmez. Dosya, uygulamanın zaten sahip olduğu düzeltmelerin metinlerini, bağlantılarını ve adlarını içerir; uygulamanın zaten sunmadığı bir değişikliği PC'nize ekleyemez.
- **AI ile açıkla** (isteğe bağlı; **AI özelliklerini göster** açık olana kadar hiçbir şey görünmez ve bir AI seçip **✨ Açıkla**'ya basana kadar hiçbir şey gönderilmez) yalnızca o tek raporun metnini, kendi anahtarınızla, **Ayarlar → AI**'da seçilen AI'ya gönderir:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Model listesi, o seçimi açtığınızda `openrouter.ai/api/v1/models` adresinden okunur (bununla birlikte sizinle ilgili hiçbir şey gönderilmez). **Ücretsiz modeller, gönderdiklerinizi saklayabilecek veya üzerinde eğitme yapabilecek sağlayıcılar tarafından çalıştırılır**; uygulama bunu seçimin yanında belirtir ve OpenRouter hesabınızın **Ayarlar → Gizlilik** bölümü bu sağlayıcıları kapatabilir.
  - **Diğer hizmet:** yalnızca yazdığınız adres (kendi PC'nizdeki bir hizmet için `https://` veya `http://` ile başlamalıdır); uygulama buna `/chat/completions` ekler. Bir tane yazana kadar hiçbir yere hiçbir şey gönderilmez.
  - **Bu PC'de (Ollama):** yalnızca `127.0.0.1`: hiçbir şey PC'den çıkmaz.
  - Anahtarınız PC'nizde şifreli olarak saklanır (Windows hesabınız için) ve yalnızca ait olduğu AI'nın adresine gider. **Test** tek bir kelime gönderir ("Tek kelimeyle OK yanıtla").
- **Her raporu ayrı ayrı açıkla** (isteğe bağlı, varsayılan olarak kapalı) bir çökme raporu ilk kez açıldığında, **Açıkla**'ya basmakla aynı şeyi kendi kendine yapar: o raporun metni, ayarladığınız AI'ya gider (Ayarlar → AI'da seçilen AI). Normal şekilde kapanan oyunların raporlarına dokunulmaz.
- **Bunu sor** (PC sekmesinde, yalnızca **✨ Sor**'a bastığınızda) sorunuzla, uygulamanın o tek sorun için bulup önerdiği şeyleri (bir internet kesintisi için: ağ kartının adı, sürücüsü ve ayarları), aynı AI'ya gönderir (Ayarlar → AI'da seçilen, yukarıdaki adresindeki AI). Uzun bir yanıt, tek bir soru için en fazla 3 istek sürebilir (bir yanıt uzunluk sınırına ulaştığında, uygulama en fazla iki kez devam etmesini ister); her istek kendi anahtarınızda sayılır. **✨ AI'ya bu oyun hakkında sor** (Oyunlar sekmesinde, sorun raporları olan bir oyun için, yalnızca penceresindeki **Sor**'a bastığınızda) o oyunun adını, son 6 sorun raporunu (her birinde uygulamanın bulduğu şeyler: başlığı ve nedeni, bulgular, olgular, durduğu modül, önemli log satırları ve Windows'un hata olayları), onun için açık olan Windows düzeltmelerini (her birini uygulamanın açmasından önce ve sonra sorun-raporu sayıları) ve o zamandan beri normal şekilde kaç kez kapandığını, aynı AI'ya gönderir. Kullanıcı ve PC adları önce çıkarılır. Son yanıt, o oyun için PC'nizde saklanır. Yukarıdaki gibi en fazla 3 istek. **Bildir** yalnızca bu sayfanın sorun formunu tarayıcınızda açar; siz paylaşana kadar hiçbir şey yayınlanmaz.
- **Web'de düzeltmeler bul** (bir raporda, yalnızca bastığınızda; **AI özelliklerini göster** gerektirir, varsayılan olarak kapalı, ve Claude, veya **Web'de "Düzeltmeler bul" OpenRouter üzerinden arama yapsın** açık olan OpenRouter, bu da varsayılan olarak kapalı) o tek raporu kendi AI'nıza gönderir, bu da web'de düzeltmeler için arama yapar: oyun, hata, rapor sayfasının gösterdiği şeyler (sayılar, denenecek şeyler, açtığınız düzeltmeler ve nasıl yaptılar, başka ne çalışıyordu) ve uygulamanın topladığı her log'dan her hata satırı ve son 50 satır (en fazla yaklaşık 14.000 karakter log). Windows kullanıcı adınız ve PC adınız, herhangi bir şey gönderilmeden önce `*` ile değiştirilir. Yalnızca `api.anthropic.com` (Claude) veya `openrouter.ai` (OpenRouter) adresine gider.
- **LibreHardwareMonitor'dan sıcaklıklar** (yalnızca çalıştırıyorsanız): uygulama, Windows'un bir sürücü olmadan bunları verememesi nedeniyle, PC'nizdeki LibreHardwareMonitor'un kendi web sunucusundan (`127.0.0.1:8085`) işlemcinin, belleğin ve anakartın sıcaklıklarını okur. Hiçbir şey PC'den çıkmaz ve çalışmıyorken hiçbir şey istenmez (her 2 dakikada bir tekrar bakar).
- **MSI Afterburner'dan okumalar** (yalnızca **Zaten çalışan bir izleme aracından okumaları kullan** anahtarı açıkken; varsayılan olarak kapalıdır ve yalnızca MSI Afterburner çalıştırıyorsanız): uygulama, MSI Afterburner'ın PC'nizde paylaştığı okuma bloğunu (paylaşımlı belleği, salt okunur) okur ve yalnızca kendi alamadığı bir okuma için kullanır: ekran kartının yükü, sıcaklığı, ekran kartı belleği ve gücü (AMD ve Intel kartlar bunları bu şekilde alır) ve işlemcinin yükü ve sıcaklığı. Diğer okumaları (fan hızları, voltajlar, saatler, kare hızı…) araca ait kendi adlarıyla, ait oldukları karoyun altında listelenir. Hiçbir şey PC'den çıkmaz, hiçbir şey başlatılmaz veya kurulmaz ve MSI Afterburner'ın ayarlarına dokunulmaz. Fikir: B.K.
- **Santigrat, Fahrenheit veya Kelvin cinsinden sıcaklıklar**: Ayarlar → PC ve internet → **Sıcaklıkları şununla göster** (varsayılan olarak Santigrat; bir raporun sıcaklık grafiği °C'de kalır).
- **Bir okumanın nereden geldiği** yanına yazılır: PC sekmesindeki İşlemci, Bellek veya Ekran kartı karosuna tıklayın ve her değer kaynağıyla biter (Windows, ekran kartı sürücüsünün kendi aracı, LibreHardwareMonitor veya MSI Afterburner). Altındaki bir **Kaynaklar** listesi, şu anda değeri olan her kaynağı gösterir; ikiden fazla varsa, karonun göstermesi gereken kaynağa tıklarsınız (uygulamanın ayarlarında saklanır; **Varsayılan** bunu geri alır).

## Kendiniz doğrulayın

Burada gizli veya karıştırılmış hiçbir şey yok: indirmelerdeki dosyalar, oldukları gibi bu dosyalardır. .exe dosyasını 7-Zip ile açabilir veya AppImage dosyasını `--appimage-extract` ile çalıştırıp karşılaştırabilirsiniz.

- **Kod**, `desktop/` (uygulamanın kendisi), `web/` (ekranlar), `desktop/win-reader.js` (Windows'tan süreç listesini, olay günlüğünü ve donanımı isteyen kısım; yukarıdaki "Windows ile nasıl iletişim kurar" bölümüne bakın) ve `desktop/linux-helper.js` (Linux için aynı işlev) içinde yer alır.
- **Bir indirmenin SHA-256 değerini kontrol edin.** Sürüm notlarında her dosyanın SHA-256 değeri listelenir (GitHub da sürüm sayfasında her dosyanın yanında gösterir). Windows'ta, PowerShell'de:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

  Linux'ta: `sha256sum aGoldenDiagnose.AppImage`. İkisi aynı olmalıdır.
- **İndirmeler burada, açıkça derlenir.** Her sürüm, bu depodaki koddan GitHub'ın kendi makineleri tarafından oluşturulur: **Actions** sekmesine bakın. Sürüm notları, her dosyanın SHA-256 değerini ve onu derleyen çalıştırmanın bağlantısını verir. Her sürüm önce bir **taslak** olarak oluşturulur: dosyaları taranır ve test edilir, yalnızca ardından elle yayınlanır. Uygulamanın Güncellemeleri kontrol et özelliği yalnızca yayınlanmış sürümleri görür.
- **Her indirme, imzalı bir onay belgesi taşır.** GitHub, bu depodan hangi commit'ten, hangi derleme çalıştırmasının her dosyayı oluşturduğunu tam olarak belirten bir kaydı imzalar. [GitHub komut satırı aracı](https://cli.github.com) ile bir indirmeyi kendiniz kontrol edebilirsiniz:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

  (veya `aGoldenDiagnose.AppImage`). Dosya burada derlendikten sonra herhangi bir şekilde değiştirildiyse, kontrol başarısız olur.
- **Virus taramaları:** Sürüm notlarında VirusTotal bağlantıları listeleniyorsa, `aGoldenDiagnose.exe`, AppImage ve `aGoldenDiagnose-windows.zip` derlendikten hemen sonra oraya gönderilir ve bağlantılar, yaklaşık 70 antivirüs motorunun bunlar hakkında ne düşündüğünü gösterir.
- **Günlük sunucusu yok, gizli yükleme yok.** Uygulamanın kendi günlüğü bilgisayarınızda kalır. Bağlandığı tek yerler, yukarıda "İnternet üzerinden ne gönderir" başlığı altında listelenmiştir.
- **Windows'ta kendiniz derleyin,** Node.js 22 ile:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Sonuç `desktop\dist\aGoldenDiagnose.exe` dosyasıdır.
- **Linux'ta kendiniz derleyin,** Node.js 22 ile:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

  Sonuç `desktop/dist/aGoldenDiagnose.AppImage` olacaktır.

## Kaldırma

**Windows:** en basit yol **Ayarlar → Tehlike bölgesi → Kaldır**: **Geri alabileceğin düzeltmeler** geri yüklenir, uygulama Windows ile başlatma listesinden ve Başlat menüsünden çıkarılır, `C:\Users\<you>\aGolden\aGoldenDiagnose` içindeki ayarları silinir ve ardından `aGoldenDiagnose.exe` dosyasının nerede olduğunu söyleyerek onu silebilmenizi sağlar. Raporlarınız (uygulamanın `Dosyalar` klasörü), açılan pencerede **Kaydettiğim dosyaları da sil** seçeneğini işaretledikçe kalır; raporlar için kendinizin seçtiği bir klasör her zaman kalır. Manuel olarak: önce düzeltmeleri kapatın (bir raporda **Geri Al** seçeneğine tıklayın veya yukarıdaki **Geri alabileceğin düzeltmeler** altında listelenen değerleri kaldırın), **Windows ile birlikte başlat** ve **Arka planda çalışmaya devam et** seçenekleri açıksa kapatın, uygulamayı kapatın (saat yanındaki simgesine sağ tıklayın → Kapat), ardından `aGoldenDiagnose.exe` ve `C:\Users\<you>\aGolden\aGoldenDiagnose` dosyalarını silin (veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden kaldırın).

**Linux:** **Ayarlar → Tehlike bölgesi → Kaldır**, `~/aGolden/aGoldenDiagnose` içindeki ayarlarını, otomatik başlatma ve menü girdilerini siler ve AppImage dosyasının nerede olduğunu söyler; kutuyu işaretledikçe raporlarınız kalır. Manuel olarak: **Oturum açtığımda başla**, **Arka planda çalışmaya devam et** ve **Uygulamalar menüsünde göster** seçeneklerini açtıysanız kapatın, kullandıysanız Steam'deki oyunlarınızdan başlatma seçeneğini kaldırın, tepsisinden kapatın, AppImage dosyasını ve `~/aGolden/aGoldenDiagnose` klasörünü silin (ve `~/.local/share/aGoldenDiagnose/agd-run.sh` dosyasını, hâlâ eski bir sürümden orada duruyorsa).

## Notlar

- **Bu kopyada senkronizasyon yok.** Bu kopyada senkronizasyon yok ve bir senkronizasyon sunucusuna Oturum aç için bir yol yok. 1.118'e kadar olan sürümler, Ayarlar içinde yanlışlıkla bir Claude anahtarı gösteriyordu (bu, sahibin kendi kopyasına aittir); burada hiçbir işlevi yoktu (hiçbir şey gönderilmedi) ve bu sayfa, 1 Aralık 2026'ya kadar senkronizasyonu yanlış tanımlıyordu.
- Windows 10 ve 11, 64-bit. Linux, 64-bit, sistem günlük okumaları için systemd (çoğu dağıtım).
- Grafik kartı sıcaklık ve güç okumaları, Windows'ta bir NVIDIA kartı gerektirir veya MSI Afterburner'ın ilgili anahtarı açık şekilde çalışıyor olması gerekir (herhangi bir kart); Linux'ta AMD kartlarda da çalışır. Geri kalanı her kartta çalışır.
- Dışa aktarırken adlarınızı gizleme, kullanıcı adınızı, ana dizininizin adını ve bilgisayarınızın adını, bunların göründüğü her yerde değiştirir (3 harften kısa adlar, sıradan kelimelerle eşleşebileceği için olduğu gibi bırakılır). Bir oyunun kendi günlüklerine yazdığı diğer şeyler, örneğin oyun içi oyuncu adı, olduğu gibi kalır: bu sizin için önemliyse göndermeden önce .zip dosyasını gözden geçirin.
- Linux'ta tepsisi simgesi, tepsi simgelerini gösteren bir masaüstü gerektirir (KDE, Cinnamon, Xfce gösterir; GNOME, AppIndicator eklentisini gerektirir).
- **Steam Deck:** Masaüstü Modu'nda kullanın. Oyun Modu'nda tepsi ve geçilecek bir pencere yoktur; Steam başlatma seçeneği her çalıştırmayı yine de kaydeder ve rapor, Masaüstü Modu'nda uygulamayı bir sonraki açtığınızda oluşturulur.
- **Flatpak olarak kurulu Steam:** Steam, başlatma seçeneği betiğini bir kez izin verene kadar göremez: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Oyun başına grafik kullanımı: NVIDIA kartlar için `nvidia-smi` üzerinden; AMD ve Intel kartlar için çekirdeğin kendi program başına sayaçları üzerinden (ekstra araç gerekmez).
- Bu bir hobi projesidir, olduğu gibi sunulmakta olup hiçbir garanti verilmemektedir. Hiçbir oyun, başlatıcı veya donanım üreticisiyle bağlantılı değildir.
- Bir sorun mu buldunuz? Bu depoda bir sorun açın (form, kişisel bilgileri dışarıda tutmanızı hatırlatır). Bir güvenlik sorunu mu buldunuz? Lütfen [SECURITY.md](.github/SECURITY.md) dosyasında açıklandığı gibi özel olarak bildirin.

## Neler değişti

Her sürüm ve içindeki tüm değişiklikler [değişiklik günlüğünde](CHANGELOG.md) yer alır. Her sürüm, ayrıca değişen dosyaları ve tam farklara giden bağlantıları da listeler.

## Lisans

MIT: bkz. [LICENSE](LICENSE).
