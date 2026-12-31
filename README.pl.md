<!-- source-sha256: 575d51e198432bac89c2a6eefe728575a6f3b332187a4e2531f178fa2d7a11cc -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenDiagnose

Aplikacja na Windows i Linux, która monitoruje Twoje gry, komputer i połączenie internetowe, a następnie zbiera wszystkie informacje dotyczące awarii lub spadków wydajności w jednym czytelnych raporcie.

Jest darmowa i open source: kod w tym repozytorium to dokładnie ten, z którego budowane są pliki do pobrania, więc każdy może sprawdzić, co robi, zanim go uruchomi.

> [!WARNING]
> **Użyte w niewłaściwy sposób, może to zmienić sposób działania systemu Windows lub Twojego połączenia internetowego.** Większość funkcji tylko odczytuje dane,
> ale przyciski **⚡ … dla mnie** zmieniają ustawienia systemu Windows (ustawienia karty sieciowej), a zrzuty awarii mogą zostać włączone dla gry. Każda naprawa sieciowa ma opcję **Cofnij**. Stosuj jedną naprawę naraz i naciśnij **Cofnij**, jeśli coś się pogorszy.
> Zakładka **Ustawienia gry** zapisuje plik ustawień gry (lub jej klucz w rejestrze) tylko wtedy, gdy naciśniesz **Zapisz zmiany**,
> preset lub **Wszystkie … gry** (co wyświetla listę gier i najpierw pyta), po zachowaniu kopii w oryginalnym stanie: **Przywróć** przywraca ją.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

| Twoje gry | Raport o awarii |
|---|---|
| [![Karta Gry](screenshots/games.png)](screenshots/games.png) | [![Raport o awarii: co się stało, co spróbować, naprawy, które można cofnąć, dowody](screenshots/report.png)](screenshots/report.png) |
| **Wszystkie raporty: historia awarii, wzorce, lista** | **Komputer i internet (z włączonymi „Monitoruj komputer” i „Monitoruj internet”)** |
| [![Wszystkie raporty](screenshots/reports-all.png)](screenshots/reports-all.png) | [![Karta Komputer](screenshots/pc.png)](screenshots/pc.png) |
| **Ustawienia (wszystko wyłączone na starcie)** | **Sprawdź aktualizacje** |
| [![Karta Ustawienia](screenshots/settings.png)](screenshots/settings.png) | [![Ekran aktualizacji](screenshots/update.png)](screenshots/update.png) |
| **Ustawienia gry: gdzie każda gra przechowuje swoje ustawienia oraz same ustawienia** | **Raporty: awaria oraz lista gier posortowana według liczby awarii** |
| [![Karta Ustawienia gry](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Raport z posortowaną listą gier](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Wybierz grę: Szukaj Steam | Wybierz grę: Szukaj PCGamingWiki |
|---|---|
| [![Która to gra? po Szukaj Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Która to gra? po Szukaj PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Gry i komputery na tych obrazkach są wymyślone na potrzeby przykładu.

## Co robi

Cztery zakładki: **Gry**, **Raporty**, **Ustawienia gry** i **PC**, a obok **Sprawdź aktualizacje** u góry znajduje się **Ustawienia**.

- **Gra się zawiesza.** Wybierasz gry do monitorowania. Gdy jedna z nich zamknie się sama, zamarznie lub zakończy działanie z błędem, aplikacja zbiera pliki dziennika tej gry, zrzuty awarii oraz to, co system zapisał w danym momencie, do raportu, z prawdopodobną przyczyną na górze. Raporty można wyeksportować jako .zip, aby wysłać do kogoś, kto może pomóc.
- **Monitor PC i internetu.** Procesor, pamięć, karta graficzna, dyski i połączenie, wyświetlane na żywo. Gdy coś pójdzie nie tak (pamięć prawie pełna, karta graficzna zbyt gorąca, rozłączanie połączenia), jest to zapisywane z godziną.
- **Jeden wiersz na program.** Listy tego, co najbardziej używa procesora i pamięci, sumują wszystkie kopie programu i mówią, ile ich jest (× 12). Pamięć to własna część każdej kopii, tak jak w Menedżerze zadań.
- **Co to za program?** Naciśnij program na tych listach, aby zobaczyć, co mówi jego plik: co to jest, kto go zrobił, wersja, folder i kto go podpisał. Jest to odczytywane na twoim PC i nigdzie nie wysyłane. Gdy AI jest ustawiona, **✨ Sprawdź** najpierw odpowiada **Bezpieczny**, **Niebezpieczny** lub **Nieznany**, z powodem. Samo słowo AI nigdy nie czyni programu bezpiecznym: potrzebny jest też ważny podpis albo folder, w którym może pisać tylko administrator.
- **Pozostałe reguły zapory** (Windows). Na końcu karty PC są gry i programy, których już nie ma, ale nadal mają reguły w zaporze Windows. Zaznacz je i wybierz **Usuń zaznaczone**; usunięte są przechowywane, a **Przywróć** zapisuje te same reguły ponownie. To, co nadal jest na PC, pozostaje nietknięte.
- **Sprawdzenie stanu zdrowia.** Przegląd typowych przyczyn problemów: błędy w dzienniku systemu, wolna przestrzeń, sterowniki, pamięć.
- **Ustawienia gry** (Windows, własna karta). Mapa każdego miejsca na PC, gdzie gry przechowują swoje ustawienia (Documents\My Games, Dokumenty, AppData, Saved Games, rejestr pod `HKEY_CURRENT_USER\Software`, własny folder każdej monitorowanej gry, kopie w chmurze `userdata` Steam), z tym, co zostało w nich znalezione. Wybierz grę, aby zobaczyć jej pliki ustawień jako zwykłe ustawienia z przyjaznymi nazwami (Wyświetlanie, Grafika, Dźwięk, Sterowanie), z opcjami trybu okna i suwakami jakości, lub jako sam plik. Nic nie jest zapisywane, dopóki nie naciśniesz **Zapisz zmiany**, a najpierw tworzona jest kopia pliku w jego pierwotnym stanie (**Kopie zapasowe**, **Przywróć**). Gra, która nie jest zainstalowana, pokazuje, gdzie byłyby jej ustawienia. Zobacz **Co dotyka na Twoim PC**, aby dokładnie wiedzieć, co czyta i zapisuje.
- **Raporty, lista gier posortowana po Twojemu:** A–Z, najnowszy raport, najwięcej raportów lub najwięcej awarii (zapamiętane na tym PC).
- **Raporty awarii zajmują mało miejsca.** Zrzut awarii, który wcześniejszy raport tej samej gry już zawiera, nie jest kopiowany ponownie (jest odczytywany z miejsca, w którym się znajduje), a duży zrzut (32 MB lub więcej) jest przechowywany tylko w 2 najnowszych raportach tej gry (starsze zachowują to, co zawierały). **Ustawienia → Miejsce na raporty awarii** (domyślnie bez limitu; 1, 2, 5 lub 10 GB): po przekroczeniu limitu, duże zrzuty ze starszych raportów są usuwane jako pierwsze, a następnie najstarsze raporty; najnowszy raport każdej gry jest zawsze zachowywany.
- **Wzorce.** Karta Raporty analizuje również raporty łącznie: ta sama gra zawodzi powtarzalnie, ten sam plik sterownika w awariach różnych gier, lub kilka gier zawodzi w ciągu kilku minut jedna po drugiej (co wskazuje na PC, a nie na gry).
- **Rozwiązania z sieci.** Raport ma przyciski, które przeszukują internet w poszukiwaniu tej gry i tego błędu.
- **Udostępnianie raportu.** Wyeksportuj go jako .zip; możesz wybrać, aby Twoja nazwa użytkownika i nazwa Twojego PC zostały zastąpione gwiazdkami w każdym pliku .zip przed wysłaniem (raport przechowywany na Twoim PC nie jest zmieniany).
- **Prośba o pomoc na Discordzie.** **Skopiuj dla Discorda** umieszcza krótką wersję raportu w schowku (z ukrytymi Twoimi nazwami użytkownika i PC), gotową do wklejenia.
- **Historia awarii.** Karta Raporty pokazuje, które gry miały ostatnio najwięcej problemów, a dla jednej gry: ile, w ostatnich 7 i 30 dniach, jak długo zwykle działa przed awarią, rodzaje problemów oraz jeden słupek tygodniowo za ostatnie 12 tygodni.
- **Poprawki, które można cofnąć** (Windows). W raporcie zmiany, które można wypróbować po kolei, z wyszukiwarką. Tylko dla tej gry: wyłącz optymalizacje pełnoekranowe, karta graficzna o wysokiej wydajności, uruchom jako administrator (daje grze pełny dostęp do Twojego PC, Windows pyta za każdym razem przy starcie, a niektóre gry lub antycheaty odmawiają uruchomienia w ten sposób), gra wykonuje własne skalowanie wysokiego DPI, wyłącz Auto HDR, wyłącz optymalizacje dla gier w trybie okna, tryb zgodności z Windows 8 lub Windows 7. Dla każdej gry: wyłącz nagrywanie w tle Xbox Game Bar, wyłącz przechwytywanie, przycisk Xbox na kontrolerze nie otwiera go już, wyłącz Game Mode, wyłącz zmienną częstotliwość odświeżania dla gier w trybie okna oraz plan zasilania o wysokiej wydajności Windows. Nic się nie zmienia, dopóki nie naciśniesz **Włącz**; **Cofnij** przywraca dokładnie to, co było wcześniej, a Reset i Odinstaluj w strefie niebezpieczeństwa cofają je wszystkie jako pierwsze. Poprawki włączone przez aplikację są zwinięte u góry, z informacją o ich liczbie (wyszukiwarka je rozwija; pozostają rozwinięte lub zwinięte tak, jak je zostawiłeś). Każda poprawka włączona przez aplikację pokazuje raporty o problemach z 7 dni przed jej włączeniem i od tego czasu, policzone z Twoich własnych raportów na Twoim PC, a te, które pomogły, są wymieniane jako pierwsze.
- **Uruchom grę w oknie.** Dla gier opartych na Unity, Unreal Engine lub Source, raport pokazuje opcję uruchomienia, która startuje tę grę w oknie lub bez ramki, do wklejenia w jej launcher. Aplikacja rozpoznaje silnik z plików obok gry; sama niczego nie zmienia.
- **Znane problemy i łaty dla gry.** W raporcie przycisk dla każdej strony, pytany tylko wtedy, gdy go naciśniesz: [PCGamingWiki](https://www.pcgamingwiki.com) (tytuły sekcji napraw gry, każda otwierająca wiki), Steam (najnowsze wiadomości i notatki o łatach gry; jedna z 3 dni przed problemem jest wskazana), a na Linuxie [ProtonDB](https://www.protondb.com) i [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Poniżej nich, **Więcej rzeczy do wypróbowania**: własna lista napraw aplikacji, którą **Sprawdź nowe naprawy** aktualizuje z tej strony bez nowej wersji aplikacji.
- **Nie ta gra? Wybierz ją sam.** Aplikacja nadaje nazwę gry na podstawie szczegółów pliku programu, co może być nazwą innej edycji. **Wybierz grę…** na grze, lub **Nie ta gra?** na raporcie, ustawia jej nazwę i, jeśli chcesz, którą grą jest: **Szukaj w Steam** i **Szukaj w PCGamingWiki** (każde tylko wtedy, gdy je naciśniesz) wypisują dopasowania dla wpisanego przez Ciebie nazwy, lub wklejasz link lub numer gry ze Steam. Nazwa jest używana dla raportów i wyszukiwań tej gry, numer Steam dla notatek o łatach, a strona PCGamingWiki dla tego przycisku w raporcie.
- **Szybkie naprawy w raporcie.** **Sprawdź pliki gry** prosi launcher gry o sprawdzenie jej plików: Steam sprawdza je samodzielnie, Epic Games Launcher otwiera własną weryfikację, GOG Galaxy otwiera stronę gry, a dla Battle.net, aplikacji EA, Ubisoft Connect i aplikacji Xbox wskazuje, gdzie znajduje się ich naprawa; **Wyczyść pamięć podręczną shaderów…** czyści pamięci podręczne shaderów sterowników graficznych i pamięć Steam gry po pokazaniu ich rozmiarów (są one odbudowywane automatycznie).
- **Zmiany sterowników.** Karta Raporty wskazuje, gdy problemy zaczęły się po aktualizacji sterownika karty graficznej lub systemu.
- **Analiza przerw w internecie.** Po przerwie aplikacja odczytuje nazwę karty sieciowej, sterownik i ustawienia oraz mówi, co wypróbować. Przycisk **… dla mnie** zmienia jedno ustawienie karty za Ciebie (Windows najpierw pyta), a **Cofnij** przywraca je. **Raport o przerwie** wypisuje każdą przerwę z jej czasem i długością, gotowy do wysłania do Twojego dostawcy.
- **Co zmieniłeś.** Zapisz, co zmieniłeś sam (na przykład "nowy kabel Cat 6"), obok zmian, które aplikacja dokonała za Ciebie, z liczbą przerw dziennie przed i po każdej z nich, abyś mógł zobaczyć, czy pomogły.
- **Wyjaśnij z AI (opcjonalnie).** Raport lub problem może zostać wyjaśniony przez AI wybranego w Ustawienia → AI, zawsze z Twoim własnym kluczem: Claude, OpenRouter (darmowe modele oznaczone, rozmiar kontekstu każdego modelu wyświetlany, a listę można posortować według największego kontekstu lub najniższej ceny), dowolna usługa zgodna z OpenAI lub lokalny model AI na Twoim PC. **Zapytaj o to** przyjmuje pytanie o jeden problem na karcie PC. **Sprawdź** mówi, czym jest program z list procesora i pamięci oraz czy jego użycie jest normalne. **Wyjaśnij każdy raport samodzielnie** wyjaśnia nowy raport awarii przy pierwszym jego otwarciu. Wszystkie te funkcje są wyłączone, dopóki ich nie skonfigurujesz.
- **AI jest na początku wyłączona.** Ustawienia → **AI/Internet** → kto odpowiada. Dopóki jest tam Wyłączone, żaden przycisk ✨ się nie pojawia i nic nigdy nie jest wysyłane do AI.
- **Długie listy pozostają uporządkowane.** Każda lista, która może się wydłużyć, ma pole wyszukiwania, a wszystko, co się gromadzi, może zostać odrzucone, ukryte lub zarchiwizowane.
- **Link „Wykonano z” (domyślnie wyłączony).** Pole wyboru **Dodaj link „Wykonano z”** znajduje się obok **Skopiuj podsumowanie** i **Skopiuj dla Discorda** w raporcie. Gdy zostanie zaznaczone, skopiowany tekst kończy się pustą linią i `Made with aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Nic innego nie jest dodawane i nic nie jest wysyłane; aplikacja zapamiętuje Twój wybór na tym PC.
- **Aktualizacje, które wybierasz.** **Sprawdź aktualizacje** znajduje się u góry. Aplikacja nigdy nie sprawdza ich samodzielnie, chyba że włączysz **Ustawienia → Sprawdź aktualizacje przy otwarciu aplikacji** (domyślnie wyłączone). Gdy nowa wersja jest dostępna, przycisk zmienia się w **Zaktualizuj do v…**. **Ustawienia → Aktualizacje** ma również **Wymuś aktualizację**, która instaluje najnowszą wersję ponownie, nawet jeśli jest to ta, którą masz (przydatne, gdy aktualizacja utknęła). **Ustawienia → Aktualizacje → Instaluj od razu, gdy naciśniesz Sprawdź aktualizacje** (domyślnie wyłączone): włączone, rozpoczęte sprawdzenie przechodzi bezpośrednio do ekranu **Zgódź się i zaktualizuj** dla znalezionej wersji; wyłączone, pokazuje tylko, co znalazło, i czeka na **Zaktualizuj do v…**.
- **Twój wygląd.** Motyw Ciemny, Jasny lub AMOLED, rozmiar tekstu oraz minimalizuj lub zamykaj do zasobnika. **Ruch** (Pełny, Spokojny lub Wyłączone) jest wyłączony, dopóki go nie wybierzesz.
- **Uruchom konfigurację.** Za pierwszym razem, gdy ją otworzysz (i raz po aktualizacji), krótka konfiguracja przechodzi przez każde ustawienie, po jednym ekranie na raz, wszystkie wyłączone, dopóki ich nie włączysz. **Pomiń konfigurację startową** pozostawia wszystko wyłączone; **Ustawienia → Konfiguracja startowa → Uruchom konfigurację startową ponownie** uruchamia ją ponownie.
- **Pytaj przed wyjściem** (domyślnie wyłączone): X i **Zamknij** pytają najpierw. Pytanie ma pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** ponownie wyłącza to ustawienie.
- **Ustawienia → Strefa niebezpieczeństwa** (zwinięta, dopóki jej nie otworzysz): **Resetuj aplikację**, **Odinstaluj** oraz **Odinstaluj i usuń jej ustawienia**. Każdy przycisk musi być naciśnięty 3 razy, a następnie aplikacja pyta raz jeszcze i pokazuje dokładnie, co zostanie usunięte. Pliki, które zapisałeś za jej pomocą, pozostają.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français (tłumaczone ręcznie), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Pozostałe 13 zostało przetłumaczonych za pomocą lokalnego modelu AI
i następnie zweryfikowanych: kilka linii może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz issue).

Ekran Start setup najpierw pyta (Tak jak Windows lub język). **Ustawienia → Język** pozwala go zmienić w dowolnym momencie: to menu, które można zwinąć, z polem wyszukiwania (według własnej nazwy języka, jego angielskiej nazwy lub kodu). Wszystkie teksty znajdują się w samym programie (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane. Raporty Awarii, kopie i odpowiedzi AI podążają za językiem; dzienniki gier i własne komunikaty Windows pozostają bez zmian.

## Pobierz i uruchom

Wszystko zaczyna się **wyłączone** na obu systemach: każdy przełącznik w **Ustawieniach** jest wyłączony przy pierwszym otwarciu, w tym monitorowanie komputera, internetu i gier, powiadomienia, uruchamianie z Windowsem, utrzymywanie aktywności, opcje zasobnika systemowego, opcje AI oraz **Sprawdzaj aktualizacje przy uruchomieniu aplikacji**. (Niewiele ustawień ma wartości, np. kiedy pamięć jest uznawana za prawie pełną – zaczynają od rozsądnej wartości, ale nie robią niczego, dopóki nie włączysz monitorowania.) Otwórz **Ustawienia** i włącz to, czego potrzebujesz.

**Windows 10 i 11 (64-bit)**

1. Pobierz **aGoldenDiagnose.exe** z [najnowszej wersji](../../releases/latest).
2. Uruchom go z dowolnego folderu (Pobrane, Pulpit, pendrive…). Nie ma nic do instalacji, a plik .exe można później przenieść w inne miejsce: będzie nadal działał.

Niezależnie od tego, gdzie znajduje się plik .exe, wszystko, co aplikacja przechowuje, trafia do jednego folderu: `C:\Users\<you>\aGolden\aGoldenDiagnose`:
jej ustawienia w `Settings`, a raporty w `Files` (chyba że wybierzesz inny folder w Ustawieniach). Nie ma programu pomocniczego: od wersji 2.0 aplikacja pyta bezpośrednio Windowsa (starsza wersja `bin\agd-helper.exe` jest usuwana przy pierwszym uruchomieniu wersji 2.0 lub nowszej). (Sama aplikacja, jak każda aplikacja w jednym pliku zbudowana w Electronie, rozpakowuje własne pliki programowe do
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` za każdym razem, gdy się otwiera; nie są tam przechowywane żadne Twoje dane.)

Aktualizacja ze starszej wersji przenosi jej ustawienia jednorazowo z `%APPDATA%\aGoldenDiagnose` do tego folderu (stary folder jest usuwany dopiero po sprawdzeniu kopii). Twoje ustawienia i raporty są zachowane. (Kopia starej wersji, od 1.78 do 1.118, aktualizuje się do pojedynczego pliku .exe przez `aGoldenDiagnose-windows.zip` na stronie wydania; ten zip zawiera plik .exe i nieszkodliwy plik zastępczy o nazwie `agd-helper.exe` (kilka słów tekstu, nie program), a pojedynczy plik .exe sprząta stary folder przy pierwszym uruchomieniu. Kopia zaktualizowana wersją od 1.119 do 1.146 może nadal mieć folder `resources` obok
pliku .exe, zawierający `app.asar` i `elevate.exe`: nic ich nie używa, usuń ten folder ręcznie. Nowe pobrania nigdy
nie wymagają zipa.)

Albo zainstaluj go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), który instaluje i aktualizuje aplikacje aGolden na Windowsie (umieszcza aGoldenDiagnose.exe w `C:\Users\<you>\aGolden\aGoldenDiagnose`; Twoje ustawienia i raporty są zachowane). Pokazuje tylko to, co znalazł, gdy naciśniesz **Sprawdź aktualizacje**, i nie instaluje niczego, dopóki nie naciśniesz **Aktualizuj**.

Windows może wyświetlić komunikat „Windows chronił Twój komputer” przy pierwszym uruchomieniu, ponieważ plik nie posiada płatnego podpisu. Wybierz **Więcej informacji → Uruchom mimo to**.

**Jak komunikuje się z systemem Windows (bez programu pomocniczego).** Wszystko, czego aGoldenDiagnose potrzebuje od systemu Windows, jest żądane bezpośrednio przez aplikację, z jej własnego kodu, za pomocą własnych funkcji systemu Windows (tych samych, których używają Menedżer zadań i Podgląd zdarzeń), z wykorzystaniem małej biblioteki open-source [koffi](https://koffi.dev) (licencja MIT), która umożliwia aplikacji ich wywołanie. Żaden inny program nie jest zapisywany na dysku ani uruchamiany w tym celu. Ten kod znajduje się w pliku [`desktop/win-reader.js`](desktop/win-reader.js), w jednym pliku, który można przeczytać; działa jako druga kopia własnego pliku exe aplikacji, uruchamiana przez aplikację.

- **Co robi:** obserwuje gry z zewnątrz, tak jak Menedżer zadań (czy działa, ile procesora,
  pamięci i karty graficznej zużywa, czy jej okno odpowiada, jak się zakończyła), odczytuje dziennik zdarzeń systemu Windows dotyczący awarii,
  znajduje i kopiuje pliki dziennika i awarii gry do raportu, odczytuje temperatury oraz stan karty sieciowej dla
  zakładki PC, odczytuje to, co **Sprawdź mój komputer** bada (dyski, pamięć RAM, Aktualizacje systemu Windows, Zabezpieczenia systemu Windows, plan zasilania,
  ustawienia karty sieciowej i jej wpisy w dzienniku zdarzeń, a dla gier: czy są zainstalowane środowiska uruchomieniowe Microsoft Visual C++ oraz starsze pliki DirectX, ustawienia limitu czasu sterownika karty graficznej, planowanie GPU, spójność pamięci, tryb gry i nagrywanie w tle Paska gier, odczytywane z rejestru, kod zatrzymania na górze każdego zrzutu niebieskiego ekranu w C:\Windows\Minidump, gdy Windows pozwala na jego odczyt, oraz daty instalacji programów, sterowników i aktualizacji systemu Windows z ostatnich 60 dni, aby pokazać, co zmieniło się tuż przed rozpoczęciem awarii; funkcja Zapytaj o to (Claude) otrzymuje tylko liczbę, nigdy nazw. Raport wymienia programy i aktualizacje zainstalowane w ostatnich 60 dniach: sprawdź go, zanim go udostępnisz.), oraz otwiera własne narzędzia systemu Windows (Menedżer urządzeń itp.), gdy naciśniesz ich przyciski.
- **Co może to wywołać:** tylko aGoldenDiagnose. Aplikacja go uruchamia i komunikuje się z nim przez własny prywatny
  potok (jego standardowe wejście); żaden inny program nie może do niego pisać, a nie otwiera żadnego portu sieciowego, nazwanego potoku ani
  pliku, aby przyjmować polecenia.
- **Czego nigdy nie robi:** nie wstrzykuje niczego do gier ani nie odczytuje ich pamięci, nie pobiera niczego i nie wysyła
  niczego nigdzie. Jedyne programy, które uruchamia, to własne `nvidia-smi` od NVIDIA (dla temperatury karty graficznej, jeśli
  ją posiadasz), narzędzia systemu Windows, gdy naciśniesz ich przyciski, Windows PowerShell dla przypadków wymienionych poniżej oraz
  ponownie aGoldenDiagnose, jeśli **Uruchom ponownie** jest włączone (i tylko plik, którego własne szczegóły wskazują, że to aGoldenDiagnose).
- **Wymuń zamknięcie** (oferowane, gdy otwierasz drugą kopię, podczas gdy jedna jest już otwarta): jeśli otwarta kopia działa jako administrator, a Windows odmawia jej zamknięcia, pojawi się okno powiadomienia z informacją o tym i najpierw zapyta. Dopiero po naciśnięciu **Tak** aplikacja uruchomi Windows PowerShell jeden raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetli własne pytanie) i zamknąć tę kopię; nic innego nie zostanie uruchomione. **Nie** pozostawia wszystko bez zmian.
- **Gdzie używany jest Windows PowerShell** (własny systemu Windows, ukryty, nigdy w tle na timerze): gdy naciśniesz
  **Sprawdź mój komputer**, otworzysz stronę karty sieciowej lub raport sprawdzi, czego potrzebują gry (aby odczytać dane administracyjne systemu Windows:
  stan dysków, pamięć RAM, aktualizacje systemu Windows, Zabezpieczenia systemu Windows, ustawienia karty sieciowej); w dwóch krokach, które proszą o
  uprawnienia administratora, tylko po ich naciśnięciu (Windows zawsze najpierw pyta): **Głębokie sprawdzenie (jako administrator)** oraz
  przyciski **⚡ … dla mnie** karty sieciowej (i ich **Cofnij**); oraz gdy włączasz lub wyłączasz zrzuty awarii systemu Windows dla jednej
  gry, co zapisuje własne ustawienie systemu Windows za pomocą `reg.exe` systemu Windows, jako administrator (Windows najpierw pyta), z tylko
  zwykłą nazwą gry i folderem.

**Linux (64-bit)**

1. Pobierz **aGoldenDiagnose.AppImage** z [najnowszej wersji](../../releases/latest).
2. Uprawnij plik do uruchomienia i uruchom go: kliknij prawym przyciskiem myszy → Właściwości → "Zezwól na wykonywanie pliku jako programu", albo w terminalu `chmod +x aGoldenDiagnose.AppImage`, a następnie `./aGoldenDiagnose.AppImage`. Nie ma nic do instalowania.

Jeśli aplikacja nie uruchomi się, Twój system może nie mieć FUSE 2, którego używają AppImage (na Ubuntu 22.04 i nowszych: `sudo apt install libfuse2`, albo `libfuse2t64` na 24.04). Sama nigdy nie prosi o uprawnienia administratora.

## Sprawdź tę grę (z innego programu)

Dowolny program może przekazać mu grę: `aGoldenDiagnose.exe --check "C:\Games\Made Up Game\game.exe"`. Gra dołącza do obserwowanych gier i jest wyświetlana na karcie Gry. Gdy aplikacja jest już otwarta, gra trafia do otwartego okna.

## Co działa tylko jako administrator

Wszystko działa bez uprawnień administratora. Jako administrator (kliknij prawym przyciskiem → Uruchom jako administrator, lub przełącznik **Uruchom jako administrator** na karcie aGoldenHub), aGoldenDiagnose wykonuje poniższe czynności bez każdorazowego pytania Windows (bez tego własne okno systemowe Windows pyta za każdym razem):

- **Awaria** zrzutów pamięci włączone lub wyłączone dla gry.
- **Stan dysku** w ramach sprawdzianu (zużycie, temperatura, błędy).
- Naprawy **⚡ … dla mnie** na karcie sieciowej (oraz ich **Cofnij**).

## Czego dotyka na Twoim komputerze

**Windows**

| | |
|---|---|
| **Reads** | Lista uruchomionych programów (aby zauważyć uruchomienie i zamknięcie obserwowanej gry), pliki dzienników i zrzutów awaryjnych w folderach obserwowanych gier, dziennik zdarzeń Windows oraz odczyty sprzętowe (procesor, pamięć, karta graficzna, dyski i ich czujniki temperatury, adaptery sieciowe oraz sterownik i ustawienia oszczędzania energii adaptera sieciowego po utracie połączenia z internetem, wszystko tylko do odczytu). |
| **Writes** | Wszystko w jednym folderze, `C:\Users\<you>\aGolden\aGoldenDiagnose`: jego raporty i dzienniki w `Files` (lub `Documents\aGolden\aGoldenDiagnose\Files` lub `Documents\aGoldenDiagnose`, jeśli wcześniejsza wersja już je tam przechowywała: nic nie jest przenoszone automatycznie), jego ustawienia w `Settings` (przeniesione tam raz z `%APPDATA%\aGoldenDiagnose`), Twój klucz Claude (jeśli go dodasz) zaszyfrowany dla Twojego konta Windows (DPAPI) w `Settings\vault.json`, nigdy w postaci jawnej, oraz raport, który eksportujesz jako .zip, lub raport o awarii, który zapisujesz jako .txt, w `Exports` obok raportów (lub `Downloads\aGoldenDiagnose`, dopóki ten folder zawiera pliki). Gdy naciśniesz **Update** lub **Force update**, pobiera nową wersję i zastępuje nią własny plik .exe. Podczas gdy **Watch my PC** jest włączone, przechowuje również swoje ostatnie dwie minuty odczytów (wykorzystanie i temperatury procesora, karty graficznej i pamięci oraz do 5 nazw najbardziej obciążających programów) w `last-readings.json` w folderze ustawień, aby nagłe wyłączenie mogło zostać wyjaśnione po ponownym uruchomieniu; wyłączenie **Watch my PC** usuwa ten plik. Nic więcej. |
| **A note from aGoldenHub** | Tylko jeśli używasz [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) i klikasz tę aplikację tam, gdy jest już otwarta, a Windows nie pozwala Hubowi samemu podnieść okna (aplikacja znajduje się w zasobniku systemowym): Hub zapisuje `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, zawierający znacznik czasu i nic więcej. Aplikacja szuka tego pliku około dwa razy na sekundę, usuwa go i przynosi swoje okno na wierzch. Jeśli aplikacja nie pobrała go po około sekundzie, Hub usuwa go sam; aplikacja usuwa również pozostały plik przy starcie. Nic nie jest odczytywane z notatki i nic nie jest wysyłane online. `quit.txt` działa w ten sam sposób: aGoldenHub zostawia go przed aktualizacją lub zamknięciem aplikacji, a druga kopia tej aplikacji zostawia go, gdy wybierzesz **Force close it and open this one**; otwarta kopia usuwa go i kończy pracę w normalny sposób. |
| **Changes to Windows** | Brak, chyba że naciśniesz **Turn on** przy jednym z **Fixes you can undo** (poniżej), lub włączysz **Start with Windows** lub **Keep alive**, co dodaje aplikację do programów uruchamianych przy logowaniu (normalny sposób Windows, bez zadania zaplanowanego lub usługi). Wyłączenie ich ponownie ją usuwa. Przy włączonym **Keep alive**, aplikacja i jej mały pomocnik ponownie uruchamiają się nawzajem, jeśli jeden z nich zostanie zakończony. Przycisk **Crash dumps…** przy grze, jeśli go użyjesz, prosi Windows (raz, z monitem administratora) o zachowanie małego zrzutu awaryjnego dla tej jednej gry; ponowne naciśnięcie wyłącza to. Przyciski **… for me** pod sekcją utraty połączenia z internetem, jeśli naciśniesz jeden (dwukrotnie) i zgodzisz się na monit administratora Windows, zmieniają to jedno ustawienie Twojej karty sieciowej na jedno z wyborów wymienionych przez samą kartę; **Undo** pod sekcją **What you changed** przywraca je. **Windows shortcuts** na karcie PC otwierają jedynie własne narzędzia Windows (takie jak Menedżer urządzeń); same w sobie niczego nie zmieniają. |
| **Administrator rights** | Nie są wymagane. Tylko opcjonalne przyciski **Deep check (as administrator)** i **Crash dumps…** oraz usuwanie lub przywracanie pozostałych reguł zapory proszą o nie, raz za każdym razem, i tylko gdy ich naciśniesz. |
| **Game files** | Nigdy nie są zmieniane, z wyjątkiem plików ustawień gry, które wybierzesz do zapisania w karcie **Game settings** (poniżej). W przeciwnym razie odczytuje tylko dzienniki i zrzuty awaryjne. Nie dotyka pamięci gry ani jej systemu antycheat. **Verify the game's files** prosi jedynie launcher gry o ich sprawdzenie (to launcher wykonuje sprawdzenie). Z którego launchera pochodzi gra, jest odczytywane z plików, które launchery same przechowują (manifesty instalacji Epic w `C:\ProgramData\Epic`, `goggame-<id>.info`, `.build.info`, `__Installer`, `uplay_install.state` gry GOG, foldery XboxGames / WindowsApps). |
| **Game settings** | **Reads** tylko gdy otworzysz kartę Game settings lub naciśniesz **Look again** (lista jest ponownie używana przez minutę; nic nie działa w tle): małe pliki ustawień (ini, cfg, json, xml i podobne) w Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Saved Games, własnym folderze każdej obserwowanej gry oraz folderze `userdata` Steam, oraz rejestr pod `HKEY_CURRENT_USER\Software`. **Writes** tylko gdy naciśniesz **Save changes** lub **Put back**, i tylko ten plik lub klucz rejestru, na który patrzysz: plik ustawień jest zapisywany po zachowaniu kopii jego poprzedniego stanu; dla gry, która przechowuje ustawienia w `HKEY_CURRENT_USER\Software\<company>\<game>`, zmienione wartości są ustawiane za pomocą własnego `reg.exe` Windows, po `reg export` całego klucza. **Backups** trafiają do `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, jeden folder na plik, zachowywane są najnowsze 10 (Settings → Backups kept per file); **Put back** przywraca jeden (kopia zapasowa rejestru jest importowana za pomocą `reg.exe`). Wyłączone początkowo: **Make a file read-only after saving it** (ustawia znacznik tylko do odczytu pliku) i **Wait while the game is running** (zmiana wykonana podczas działania gry jest zapisywana po jej zamknięciu). Nic nie jest wysyłane nigdzie, z wyjątkiem opcjonalnego wyszukiwania w PCGamingWiki (poniżej). |
| **Fixes you can undo** | Tylko gdy naciśniesz **Turn on** przy raporcie, i tylko we własnych ustawieniach Windows (HKCU, bez administratora): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (jedno słowo na linii .exe tej gry: optymalizacje pełnoekranowe wyłączone, uruchom jako administrator, skalowanie wysokiego DPI przez grę, tryb zgodności z Windows 8 lub 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (jedno ustawienie na linii .exe tej gry: karta graficzna o wysokiej wydajności, Auto HDR wyłączone, optymalizacje dla gier okienkowych wyłączone; oraz na linii `DirectXUserGlobalSettings`, zmienna częstotliwość odświeżania wyłączone dla każdej gry), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (nagrywanie w tle Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (zrzuty Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 i `AutoGameModeEnabled` = 0 (przycisk Xbox, Tryb gry), oraz plan zasilania w użyciu (aplikacja uruchamia własne `powercfg.exe` Windows, aby go odczytać, ustawić na High performance, a przy Undo ustawić ten, który był używany wcześniej; bez administratora). Linia gry może zawierać kilka z tych; włączenie jednego lub cofnięcie go zmienia tylko jego własne słowo lub ustawienie. **Run as administrator** daje tej grze pełny dostęp do Twojego PC; Windows pyta za każdym razem przy starcie, a niektóre gry lub systemy antycheat odmawiają uruchomienia w ten sposób. To, co było wcześniej, jest przechowywane w `fixes.json` w folderze ustawień, wraz ze ścieżką .exe każdej zmienionej gry (ścieżka może zawierać nazwę użytkownika Windows); pozostaje na Twoim PC i nigdy nie znajduje się w raporcie ani eksporcie. **Undo** przywraca to dokładnie. Reset or Uninstall (Danger zone) najpierw przywraca je wszystkie. |
| **Shader caches** | Tylko gdy naciśniesz **Clear shader caches…** przy raporcie i potwierdzisz: opróżnia pamięci podręczne shaderów sterowników graficznych w `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) i `C:\ProgramData\NVIDIA Corporation\NV_Cache`, oraz pamięć podręczną shaderów Steam dla gry. |
| **Reguły zapory** | Tylko te, które zaznaczysz w **Pozostałe reguły zapory** (karta PC), po pytaniu aplikacji, a potem Windows (uprawnienia administratora, tylko na ten krok). Najpierw są zachowywane, a **Przywróć** zapisuje je ponownie. |

**Linux**

| | |
|---|---|
| **Reads** | Co Linux publikuje o działających programach w `/proc` (to samo miejsce, z którego czyta `top`), pliki dzienników i awarii obserwowanych gier (dla gier uruchamianych przez Proton lub Wine, wewnątrz własnego prefixu tej gry), dziennik systemowy przez `journalctl` (awarie, sterownik karty graficznej, braki pamięci, błędy sprzętu i dysków) oraz odczyty sprzętowe z `/sys`, `df` i, w przypadku kart NVIDIA, `nvidia-smi`. |
| **Writes** | Wszystko w jednym folderze, `~/aGolden/aGoldenDiagnose`: jego raporty i dzienniki w `Pliki` (lub `~/Dokumenty/aGoldenDiagnose`, jeśli wcześniejsza wersja już je tam przechowywała), jego ustawienia w `Ustawienia` (przeniesione tam raz z `~/.config/aGoldenDiagnose`), a raport, który eksportujesz jako .zip, lub raport o przerwie, który zapisujesz jako .txt, w `Exports` obok raportów (lub `~/Downloads/aGoldenDiagnose`, dopóki ten folder nadal zawiera pliki). Gdy naciśniesz **Aktualizuj** lub **Force update**, pobiera nowy AppImage i umieszcza go w miejscu starego. Jeśli używasz opcji uruchomieniowej Steam (poniżej): skrypt `~/aGolden/aGoldenDiagnose/agd-run.sh` oraz kilka małych plików na każdą uruchomioną grę w `~/aGolden/aGoldenDiagnose/runs`, usuwanych po utworzeniu raportu (lub po 7 dniach). Podczas gdy **Monitoruj komputer** jest włączony, przechowuje również swoje ostatnie dwie minuty odczytów (wykorzystanie i temperatury procesora, karty graficznej i pamięci oraz do 5 nazw najbardziej obciążających programów) w `last-readings.json` w folderze ustawień; wyłączenie **Monitoruj komputer** usuwa ten plik. Nic więcej. |
| **Changes to the system** | Żadnych, chyba że włączysz **Uruchom przy logowaniu** lub **Uruchom ponownie**, które umieszczają jeden mały plik, `~/.config/autostart/aGoldenDiagnose.desktop`, w twoim własnym folderze autostartu, lub **Pokaż w menu aplikacji**, który umieszcza jeden w `~/.local/share/applications`. Wyłączenie ich usuwa te pliki. Gdy **Uruchom ponownie** jest włączone, jego pomocniczy proces uruchamia aplikację ponownie, jeśli aplikacja zostanie zakończona. |
| **Administrator rights** | Nigdy nie są wymagane. Tylko opcjonalny przycisk **Głęboka kontrola (wymaga hasła)**, gdy go naciśniesz, uruchamia `smartctl` przez systemowe okno hasła (`pkexec`), aby odczytać własne zdrowie każdego dysku. Tylko odczytuje. |
| **Game files** | Nigdy nie są zmieniane. Nie dołącza się do gier (brak ptrace), nie odczytuje ich pamięci i nie dotyka ich antycheatu. **Sprawdź pliki gry** tylko prosi Steam o ich sprawdzenie. |
| **Shader caches** | Tylko gdy naciśniesz **Wyczyść pamięć podręczną shaderów…** w raporcie i potwierdzisz: opróżnia `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` i pamięć podręczną shaderów Steam dla tej gry. |

Linux nie pozwala zewnętrznemu programowi sprawdzić, jak zakończyła się gra, ani czy jej przestała odpowiadać. Samodzielnie aplikacja rozpoznaje awarię na podstawie tego, co po niej zostaje: zrzutu rdzenia zapisanego przez systemd, raportu o awarii w `/var/crash` (Ubuntu, Mint), wpisu w dzienniku systemowym, własnych plików awaryjnych i dziennika gry. Przycisk **Zrzuty awaryjne…**, dostępny tylko w Windows, nie jest wyświetlany.

### Opcja uruchomieniowa Steam (Linux, opcjonalnie)

Dla pełnego obrazu, uruchom grę za pomocą małego skryptu: **Ustawienia → Linux → Skopiuj opcję uruchomieniową**, a następnie w Steam wklej ją w **Właściwości → Ogólne → Opcje uruchamiania** gry. Wygląda to tak: `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Używałeś opcji uruchomieniowej przed tą wersją? Znajdowała się w `~/.local/share/aGoldenDiagnose`; aplikacja ją przeniosła i zostawiła dwu.linijkowy plik w starym miejscu, który przekazuje sterowanie nowemu skryptowi, dzięki czemu Twoje gry nadal się uruchamiają. Wklej nową opcję uruchomieniową raz (jest wyświetlana w Ustawieniach), a potem możesz usunąć ten stary plik.

- Raport zawiera wtedy **prawdziwy kod wyjścia** gry (lub sygnał, który ją zakończył, np. segmentation fault) oraz **wszystko, co gra wyświetliła** podczas działania, co często wskazuje, co poszło nie tak.
- Gry uruchamiane w ten sposób są obserwowane nawet wtedy, gdy **Obserwuj gry z moich launcherów samodzielnie** jest wyłączone.
- Jeśli aGoldenDiagnose został zamknięty podczas trwania gry, raport zostanie utworzony przy następnym uruchomieniu.
- Opcjonalnie: **własny log Proton** (wyłączony, dopóki go nie włączysz) prosi Proton o zapisanie szczegółowego logu dla tych uruchomień i dodaje go do raportu. Może to spowolnić grę i spowodować duże rozmiary plików.
- Skrypt to zwykły plik tekstowy, który możesz przeczytać: uruchamia grę dokładnie tak, jak poprosił Steam, notuje czas rozpoczęcia i zakończenia oraz kod wyjścia, a także zapisuje to, co gra wyświetliła. Nie uruchamia niczego innego i nie wysyła niczego nigdzie. Aby przestać go używać, usuń opcję uruchomieniową w Steam.

## Co wysyła przez internet

Samo z siebie: nic. Nie ma konta, nie ma śledzenia i nie ma „telefonu do domu”. Nic nie jest pobierane z internetu przy uruchamianiu: korektor ortografii Windowsa jest wyłączony, więc nie pobiera się słownika ortograficznego.

**Wcześniejsze wersje same wychodziły do internetu.** Wersje 1.73 i starsze same sprawdzały tę stronę pod kątem nowej wersji, około sekundę po uruchomieniu (oraz ponownie po powrocie do aplikacji po 30 minutach), a na Windowsie pobierały słownik ortograficzny z Google przy uruchamianiu. Nic nie było instalowane, a nic o Tobie ani o Twoim komputerze nie było wysyłane poza tym, co pokazuje dowolne żądanie sieciowe (Twój adres IP, a do GitHub nazwa aplikacji), ale działo się to bez Twojej prośby. Wersja 1.75 naprawia oba te problemy, a te starsze pobrania zostały usunięte ze strony Releases (ich kod pozostaje w historii tego repozytorium).

Wychodzi do internetu tylko w tych przypadkach i tylko wtedy, gdy używana jest odpowiadająca funkcja:

- **Sprawdź aktualizacje** (tylko wtedy, gdy naciśniesz, lub za każdym razem, gdy aplikacja się otwiera, jeśli włączysz **Sprawdzaj aktualizacje przy uruchomieniu aplikacji**, domyślnie wyłączona) pyta stronę Releases tego repozytorium o najnowszy wydanie. **Aktualizacja** najpierw wyświetla notatki, datę, rozmiar i SHA-256 tej wersji i pobiera ją stamtąd tylko wtedy, gdy naciśniesz **Zgadzam się i aktualizuję** (GitHub widzi Twój adres IP, jak przy dowolnym pobieraniu). **Wymuś aktualizację** (Ustawienia → Aktualizacje, po naciśnięciu drugi raz) robi to samo z najnowszą wersją, nawet jeśli już ją masz. Aplikacja nigdy nie aktualizuje się sama, a **Ustawienia → Powiadom mnie, gdy będzie dostępna aktualizacja** wyłącza powiadomienie, gdy pojawi się nowa wersja.
- **Monitoruj internet** (domyślnie wyłączony) wysyła ping do Twojego routera, `1.1.1.1` i `8.8.8.8` oraz wyszukuje `example.com`, aby sprawdzić, czy Twoje połączenie działa.
- **Przyciski wyszukiwania** w raporcie otwierają wyszukiwanie internetowe w Twojej przeglądarce (Brave Search), w tym wiersz **Płatki społecznościowe i mody naprawcze**, który wyszukuje tę grę na Nexus Mods, GitHub, ModDB i Steam Workshop. Sama aplikacja niczego nie pyta tych stron i nie pobiera żadnego moda.
- **Znane problemy i łatki** (w raporcie, każdy tylko wtedy, gdy naciśniesz jego przycisk) pyta jedną stronę o tę jedną grę, po jej numerze Steam, lub po nazwie, jeśli nie jest to gra ze Steama. Nic o Tobie ani o Twoim komputerze nie jest wysyłane. **PCGamingWiki**: `www.pcgamingwiki.com` (jej strona dla tej gry i lista sekcji tej strony). **Steam: notatki o łatkach**: `api.steampowered.com` (lista wiadomości o grze). **Linux: ProtonDB i antycheat** (Tylko Linux): `www.protondb.com` (ocena gry) i `raw.githubusercontent.com` (lista Are We Anti-Cheat Yet, cały plik). Wyświetlane są tylko tytuły i linki; strony otwierają się w Twojej przeglądarce.
- **Wyszukaj w Steam** (w **Wybierz grę…** / **Nie ta gra?**, tylko wtedy, gdy naciśniesz) wysyła nazwę gry, którą wpisałeś, do `store.steampowered.com` i wyświetla listę dopasowań, abyś mógł wskazać, którą grą jest naprawdę dany program. **Wyszukaj w PCGamingWiki**, obok, wysyła tę nazwę do `www.pcgamingwiki.com` i wyświetla listę jego stron (oryginał i jego remaster to osobne strony). Nic więcej nie jest wysyłane.
- **Okładki gier ze sklepów** (Ustawienia, domyślnie wyłączone) wyświetla własny obrazek każdej gry na jej okładce w zakładce Gry. Gry ze Steama najpierw używają obrazka, który Steam już przechowuje na Twoim komputerze: aplikacja odczytuje go z Twojego folderu Steam (`appcache\librarycache`), tylko gdy ustawienie jest włączone, i nic nie jest dla niego pobierane; w przeciwnym razie aplikacja pyta `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (gry Epic), `api.gog.com` (gry GOG) lub `store.steampowered.com` (dowolna inna gra, tylko gdy gra ze Steama ma tę samą nazwę, z pominięciem spacji, myślników i znaków ™, więc „Forza Horizon5” znajdzie „Forza Horizon 5”, ale nigdy jednego z jej pakietów dodatkowych; jeśli nazwa jest nieprawidłowa, **Zmień nazwę** gry i zostanie ponownie wyszukana; program o krótkiej nazwie, jak `PWAAT.exe`, jest również wyszukiwany po nazwie jego własnego folderu, „Phoenix Wright Ace Attorney Trilogy”, ale program pomocniczy w folderze gry nigdy nie przejmuje okładki tej gry). Obrazek, który należy do innej gry: kliknij prawym przyciskiem okładkę → **Zła okładka**, a zamiast tego pojawią się litery (**Szukaj okładki ponownie** cofa to). Wysyłana jest tylko numer sklepowy lub nazwa gry, nic o Tobie ani o Twoim komputerze. Obrazek, który wybierzesz samodzielnie (kliknij prawym przyciskiem okładkę → **Obrazek okładki…**) pozostaje na Twoim komputerze i nigdy nie jest wysyłany. **Znajdź okładkę po nazwie…** w tym samym menu działa niezależnie od przełącznika: wpisujesz nazwę i naciśniesz Szukaj (nazwa jest wysyłana do `store.steampowered.com`, nic więcej), wybierasz grę na liście (jej małe obrazki są pobierane z `steamstatic.com`), a jej okładka jest pobierana raz z `steamstatic.com` i przechowywana na Twoim komputerze jako własny obrazek tej gry. Zmienia to tylko okładkę, nie to, za jaką grę aplikacja ją uznaje.
- **Ustawienia gry: Wyszukaj, gdzie gra przechowuje swoje ustawienia na PCGamingWiki** (Ustawienia, domyślnie wyłączone): gdy włączone i naciśniesz wyszukiwanie, tylko nazwa gry jest wysyłana do `pcgamingwiki.com`; odpowiedzią jest lista miejsc wymienionych przez wiki, wyświetlana jako „byłyby tutaj”, jeśli nie istnieją na tym komputerze.
- **Sprawdź nowe naprawy** (w raporcie, tylko wtedy, gdy naciśniesz) pobiera jeden plik, `fixes.json`, z tego repozytorium przez `raw.githubusercontent.com`. Nic nie jest wysyłane. Plik zawiera teksty, linki i nazwy napraw, które aplikacja już ma; nie może dodać zmiany do Twojego komputera, której aplikacja nie oferuje już.
- **Wyjaśnij z AI** (opcjonalnie; na początku wyłączone; nic nie jest wysyłane, dopóki nie wybierzesz AI i nie naciśniesz **✨ Wyjaśnij**) wysyła tekst tylko tego jednego raportu do AI wybranego w **Ustawienia → AI**, z Twoim własnym kluczem:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Jego lista modeli jest odczytywana z `openrouter.ai/api/v1/models`, gdy otworzysz ten wybór (nic o Tobie nie jest z nim wysyłane). **Darmowe modele są uruchamiane przez dostawców, którzy mogą przechowywać to, co wysyłasz, lub trenować na tym**; aplikacja informuje o tym obok wyboru, a **Ustawienia → Prywatność** Twojego konta OpenRouter może wyłączyć tych dostawców.
  - **Inna usługa:** tylko adres, który wpiszesz (musi zaczynać się od `https://`, lub `http://` dla usługi na Twoim własnym komputerze); aplikacja dodaje do niego `/chat/completions`. Nic nie jest wysyłane nigdzie, dopóki nie wpiszesz jednego.
  - **Na tym komputerze (Ollama):** tylko `127.0.0.1`: nic nie opuszcza komputera.
  - Twój klucz jest przechowywany zaszyfrowany na Twoim komputerze (dla Twojego konta Windows) i idzie tylko do adresu AI, do którego należy. **Test** wysyła jedno słowo („Odpowiedz jednym słowem OK”).
- **Wyjaśnij każdy raport osobno** (opcjonalnie, domyślnie wyłączone) robi to samo co naciśnięcie **Wyjaśnij**, samodzielnie, za pierwszym razem, gdy otworzysz raport o awarii: tekst tego raportu jest wysyłany do AI, które skonfigurowałeś (AI wybranego w Ustawienia → AI). Raporty gier, które zamknęły się normalnie, są pozostawione w spokoju.
- **Zapytaj o to** (w zakładce PC, tylko wtedy, gdy naciśniesz **✨ Zapytaj**) wysyła Twoje pytanie wraz z tym, co aplikacja znalazła i zaproponowała dla tego jednego problemu (dla przerwania internetu: nazwa, sterownik i ustawienia karty sieciowej), do tego samego AI (tego wybranego w Ustawienia → AI, pod jego adresem powyżej). Długa odpowiedź może wymagać do 3 żądań dla jednego pytania (gdy odpowiedź osiągnie limit długości, aplikacja prosi o kontynuację, najwyżej dwukrotnie); każde żądanie jest naliczane na Twoim własnym kluczu. **✨ Zapytaj AI o tę grę** (w zakładce Gry, dla gry z raportami o problemach, tylko wtedy, gdy naciśniesz **Zapytaj** w jej oknie) wysyła nazwę tej gry, jej ostatnie 6 raportów o problemach (co aplikacja znalazła w każdym: jej tytuł i dlaczego, ustalenia, fakty, moduł, w którym się zatrzymała, istotne linie dziennika i zdarzenia błędów Windows), włączone naprawy Windows dla niej (z liczbami raportów o problemach przed i od czasu, gdy aplikacja włączyła każdą z nich) i ile razy zamknęła się normalnie od tego czasu, do tego samego AI. Nazwy użytkownika i komputera są najpierw usuwane. Ostatnia odpowiedź jest przechowywana na Twoim komputerze dla tej gry. Do 3 żądań, jak powyżej. **Zgłoś to** tylko otwiera formularz zgłoszenia problemu tej strony w Twojej przeglądarce; nic nie jest publikowane, dopóki Ty tego nie opublikujesz.
- **✨ Sprawdź** (na karcie PC, przy programie z list, tylko gdy naciśniesz) wysyła jego nazwę, dane z pliku (co to jest, producent, wersja, folder, kto go podpisał, ile kopii działa), ile zużywa i jak zajęty jest PC do tej samej AI. **✨ Sprawdź wszystkie** wysyła nazwy z obu list z producentem, podpisem i folderem każdego. Nazwy użytkownika i PC są wcześniej usuwane. **Szukaj w sieci** otwiera Google w przeglądarce z nazwą programu.
- **Znajdź naprawy w internecie** (w raporcie, tylko wtedy, gdy naciśniesz; wymaga Claude, lub OpenRouter z włączonym **Pozwól „Znajdź naprawy” wyszukiwać w internecie przez OpenRouter**, również domyślnie wyłączonym) wysyła ten jeden raport do Twojego własnego AI, który wyszukuje naprawy w internecie: grę, błąd, to, co pokazuje strona raportu (numery, rzeczy do spróbowania, włączone naprawy i jak się sprawdziły, co innego działało) oraz, z każdego dziennika zebranego przez aplikację, każdą linię błędu i ostatnie 50 linii (najwyżej około 14 000 znaków dzienników). Twoja nazwa użytkownika Windows i nazwa komputera są zastępowane `*` przed wysłaniem czegokolwiek. Idzie tylko do `api.anthropic.com` (Claude) lub `openrouter.ai` (OpenRouter).
- **Temperatury z LibreHardwareMonitor** (tylko jeśli go uruchamiasz): aplikacja odczytuje temperatury procesora, pamięci i płyty głównej z własnego serwera webowego LibreHardwareMonitor na Twoim komputerze (`127.0.0.1:8085`), ponieważ Windows nie może ich podać bez sterownika. Nic nie opuszcza komputera, i nic nie jest pytane, gdy nie działa (sprawdza ponownie co 2 minuty).
- **Odczyty z MSI Afterburner** (tylko z włączonym przełącznikiem **Używaj odczytów z narzędzia monitorującego, które już działa**; domyślnie wyłączony, i tylko jeśli uruchamiasz MSI Afterburner): aplikacja odczytuje blok odczytów udostępnianych przez MSI Afterburner na Twoim komputerze (jego pamięć współdzielona, tylko do odczytu) i używa go tylko dla odczytu, którego nie mogła uzyskać sama: obciążenie, temperatura, pamięć karty graficznej i moc (tak AMD i Intel karty je uzyskują), oraz obciążenie i temperatura procesora. Jego inne odczyty (prędkości wentylatorów, napięcia, zegary, liczba klatek…) są wymienione pod kafelkiem, do którego należą, pod własnymi nazwami narzędzia. Nic nie opuszcza komputera, nic nie jest uruchamiane ani instalowane, a ustawienia MSI Afterburner nie są dotykane. Pomysł: B.K.
- **Temperatury w Celsjuszu, Fahrenheicie lub Kelvinach**: Ustawienia → Komputer i internet → **Pokaż temperatury w** (domyślnie Celsjusze; wykres temperatury w raporcie pozostaje w °C).
- **Skąd pochodzi odczyt** jest napisane obok: kliknij kafel Procesor, Pamięć RAM lub Karta graficzna w zakładce PC, a każda wartość kończy się jej źródłem (Windows, własne narzędzie sterownika karty graficznej, LibreHardwareMonitor lub MSI Afterburner). Lista **Źródła** pod nimi pokazuje każde źródło, które ma teraz wartość; przy dwóch lub więcej, klikasz to, które kafel powinien wyświetlać (przechowywane w ustawieniach aplikacji; **Domyślne** cofa to).

## Sprawdź to samodzielnie

Nic tu nie jest ukryte ani zaszyfrowane: pliki w pobraniach to właśnie te pliki, takie, jakie są. Możesz otworzyć .exe za pomocą 7-Zip, albo uruchomić AppImage z opcją `--appimage-extract` i porównać.

- **Kod** znajduje się w `desktop/` (sama aplikacja), `web/` (ekrany), `desktop/win-reader.js` (część, która pyta Windows o listę procesów, dziennik zdarzeń i sprzęt; patrz „Jak komunikuje się z Windows” powyżej) oraz `desktop/linux-helper.js` (to samo dla Linuxa).
- **Sprawdź SHA-256 pobrania.** W notatkach o wydaniu wymieniono SHA-256 każdego pliku (GitHub również to wyświetla, obok każdego pliku na stronie wydania). Na Windows, w PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

  Na Linux: `sha256sum aGoldenDiagnose.AppImage`. Obie wartości muszą być takie same.
- **Pliki do pobrania są tworzone tutaj, w sposób jawny.** Każde wydanie jest generowane przez własne maszyny GitHub z kodu w tym repozytorium: zobacz zakładkę **Actions**. Notatki wydania zawierają SHA-256 każdego pliku oraz link do uruchomienia, które go wygenerowało. Każde wydanie jest najpierw tworzone jako **draft**: jego pliki są skanowane i testowane, a dopiero potem wydanie jest publikowane ręcznie. Funkcja Sprawdź aktualizacje w aplikacji widzi wyłącznie opublikowane wydania.
- **Każdy plik do pobrania zawiera podpisane poświadczenie.** GitHub podpisuje rekord, który dokładnie wskazuje, które uruchomienie budowania, z którego commitu tego repozytorium, wygenerowało każdy plik. Za pomocą [narzędzia wiersza poleceń GitHub](https://cli.github.com) możesz samodzielnie zweryfikować pobrany plik:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

  (lub `aGoldenDiagnose.AppImage`). Jeśli plik został w jakikolwiek sposób zmodyfikowany po jego zbudowaniu tutaj, kontrola nie przejdzie.
- **Skanowanie antywirusowe:** gdy notatki o wydaniu zawierają linki do VirusTotal, `aGoldenDiagnose.exe`, AppImage oraz `aGoldenDiagnose-windows.zip` zostały tam przesłane bezpośrednio po zbudowaniu, a linki pokazują, co około 70 silników antywirusowych o nich myśli.
- **Brak serwera dziennika, brak ukrytego przesyłania.** Własny dziennik aplikacji pozostaje na Twoim PC. Jedyne miejsca, z którymi się łączy, są wymienione powyżej, w sekcji „Co wysyła przez internet”.
- **Zbuduj ją samodzielnie na Windowsie,** z Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Wynikiem jest `desktop\dist\aGoldenDiagnose.exe`.
- **Zbuduj go samodzielnie na Linuxie,** z Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

  Wynikiem jest `desktop/dist/aGoldenDiagnose.AppImage`.

## Usuwanie

**Windows:** najprostszy sposób to **Ustawienia → Strefa niebezpieczna → Odinstaluj**: przywraca to **Poprawki, które możesz cofnąć**, usuwa aplikację z listy programów uruchamianych z Windows oraz z menu Start, usuwa jej ustawienia w `C:\Users\<you>\aGolden\aGoldenDiagnose`, a następnie informuje, gdzie znajduje się `aGoldenDiagnose.exe`, abyś mógł/mogła go usunąć. Twoje raporty (folder `Pliki`) pozostają, chyba że zaznaczysz **Usuń również moje zapisane pliki** w oknie dialogowym; folder, który wybrałeś/wybrałaś samodzielnie dla raportów, zawsze pozostaje. Ręcznie: najpierw wyłącz poprawki (**Cofnij** w raporcie lub usuń wartości wymienione pod **Poprawki, które możesz cofnąć** powyżej), wyłącz **Uruchom z Windows** i **Uruchom ponownie**, jeśli są włączone, zamknij aplikację (kliknij prawym przyciskiem jej ikonę obok zegara → Zamknij), a następnie usuń `aGoldenDiagnose.exe` i `C:\Users\<you>\aGolden\aGoldenDiagnose` (lub odinstaluj ją z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Ustawienia → Strefa niebezpieczna → Odinstaluj** usuwa jej ustawienia w `~/aGolden/aGoldenDiagnose` oraz wpisy autostartu i menu, a następnie informuje, gdzie znajduje się AppImage; Twoje raporty pozostają, chyba że zaznaczysz pole wyboru. Ręcznie: wyłącz **Uruchom przy logowaniu**, **Uruchom ponownie** i **Pokaż w menu aplikacji**, jeśli je włączyłeś/włączyłaś, usuń opcję uruchamiania z Twoich gier w Steam, jeśli jej używałeś/używałaś, zamknij aplikację z jej ikony w zasobniku systemowym, usuń AppImage oraz `~/aGolden/aGoldenDiagnose` (oraz `~/.local/share/aGoldenDiagnose/agd-run.sh`, jeśli nadal istnieje z wcześniejszej wersji).

## Uwagi

- **Brak synchronizacji w tej kopii.** Ta kopia nie posiada synchronizacji ani możliwości Zaloguj się na serwerze synchronizacji. Wersje do 1.118 błędnie wyświetlały przełącznik Claude w Ustawieniach (należy on do własnej kopii właściciela); nigdy nie wykonywał on żadnej funkcji tutaj (nic nie było wysyłane), a ta strona błędnie opisywała synchronizację do 1 grudnia 2026 r.
- Windows 10 i 11, 64-bit. Linux, 64-bit, z systemd (większość dystrybucji) do odczytu logów systemu.
- Odczyty temperatury i zużycia mocy karty graficznej wymagają karty NVIDIA na Windowsie lub uruchomionego MSI Afterburner z włączonym przełącznikiem dla niego (dowolna karta); na Linuxie działają również na kartach AMD. Reszta działa na dowolnym sprzęcie.
- Ukrywanie nazw podczas eksportu zastępuje Twoją nazwę użytkownika, nazwę folderu domowego oraz nazwę komputera wszędzie tam, gdzie się pojawiają (nazwy krótsze niż 3 litery pozostają bez zmian, ponieważ mogłyby odpowiadać zwykłym słowom). Inne informacje zapisywane przez grę w jej własnych logach, takie jak nazwa gracza w grze, pozostają bez zmian: jeśli to dla Ciebie ważne, przejrzyj zawartość .zip przed wysłaniem.
- Ikona zasobnika na Linuxie wymaga pulpitu, który wyświetla ikony zasobnika (KDE, Cinnamon, Xfce tak; GNOME wymaga rozszerzenia AppIndicator).
- **Steam Deck:** używaj go w trybie Desktop Mode. W trybie Game Mode nie ma zasobnika ani okna, do którego można się przełączyć; opcja uruchomieniowa Steam nadal rejestruje każdy uruchomiony program, a raport jest tworzony za następnym razem, gdy otworzysz aplikację w trybie Desktop Mode.
- **Steam zainstalowany jako Flatpak:** Steam nie może zobaczyć skryptu opcji uruchomieniowej, dopóki nie zezwolisz mu na to raz: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Zużycie grafiki per gra: karty NVIDIA przez `nvidia-smi`; karty AMD i Intel przez własne liczniki per program jądra (nie jest potrzebne dodatkowe narzędzie).
- To jest projekt hobbystyczny, dostarczany w takim stanie, w jakim jest, bez gwarancji. Nie jest powiązany z żadną grą, launcherem ani producentem sprzętu.
- Znalazłeś problem? Otwórz zgłoszenie w tym repozytorium (formularz przypomina, aby nie umieszczać w nim danych osobowych). Znalazłeś problem bezpieczeństwa? Prosimy o zgłoszenie go prywatnie, jak wyjaśnia [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Każda wersja oraz wszystkie wprowadzone w niej zmiany znajdują się w [dzienniku zmian](CHANGELOG.md). Każde wydanie zawiera również listę zmienionych plików oraz linki do dokładnych różnic.

## Licencja

MIT: patrz [LICENSE](LICENSE).
