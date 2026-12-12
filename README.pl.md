<!-- source-sha256: 329a7a6293a54911df3832c466789d248a5f97aed1aa75861a806547ba9350eb -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenDiagnose

Aplikacja na Windows i Linux, która monitoruje Twoje gry, komputer i połączenie internetowe, a następnie zbiera wszystkie informacje o błędzie lub spadku wydajności w jeden raport, który możesz przeczytać.

Jest darmowa i otwarta: kod w tym repozytorium jest dokładnie tym, z czego zbudowane są pobierane pliki, więc każdy może sprawdzić, co robi, zanim ją uruchomi.

> [!WARNING]
> **Używana w niewłaściwy sposób, może zmienić sposób działania Windows lub Twojego połączenia internetowego.** Większość z niej tylko odczytuje,
> ale przyciski **⚡ … dla mnie** zmieniają ustawienia Windows (ustawienia karty sieciowej), a zrzuty pamięci mogą zostać włączone dla gry. Każde z rozwiązań sieciowych ma opcję **Cofnij**. Używaj jednego rozwiązania na raz i naciśnij **Cofnij**, jeśli coś się pogorszy.
> Karta **Ustawienia gier** zapisuje plik ustawień gry (lub jej klucz rejestru) tylko wtedy, gdy naciśniesz **Zapisz zmiany**,
> po zachowaniu kopii sprzed zmian: **Przywróć** ją przywraca.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

| Twoje gry | Raport awarii |
|---|---|
| [![Zakładka Gry](screenshots/games.png)](screenshots/games.png) | [![Raport awarii: co się stało, co spróbować, naprawy do cofnięcia, dowód](screenshots/report.png)](screenshots/report.png) |
| **Wszystkie raporty: historia awarii, wzorce, lista** | **PC i internet (z włączonymi opcjami "Monitoruj mój PC" i "Monitoruj mój internet")** |
| [![Wszystkie raporty](screenshots/reports-all.png)](screenshots/reports-all.png) | [![Zakładka PC](screenshots/pc.png)](screenshots/pc.png) |
| **Ustawienia (wszystko zaczyna się tutaj)** | **Sprawdź aktualizacje** |
| [![Zakładka Ustawienia](screenshots/settings.png)](screenshots/settings.png) | [![Ekran aktualizacji](screenshots/update.png)](screenshots/update.png) |
| **Ustawienia gier: gdzie każda gra trzyma ustawienia, i same ustawienia** | **Raporty: awaria i lista gier posortowana według największej liczby awarii** |
| [![Karta Ustawienia gier](screenshots/game-settings.png)](screenshots/game-settings.png) | [![Raport z posortowaną listą gier](screenshots/reports-sort.png)](screenshots/reports-sort.png) |

| Wybierz grę: Wyszukaj w Steam | Wybierz grę: Wyszukaj w PCGamingWiki |
|---|---|
| [![Która to gra? po Wyszukaj w Steam](screenshots/chooser-steam.png)](screenshots/chooser-steam.png) | [![Która to gra? po Wyszukaj w PCGamingWiki](screenshots/chooser-pcgamingwiki.png)](screenshots/chooser-pcgamingwiki.png) |

Gry i komputery na tych obrazach zostały stworzone na potrzeby przykładu.

## Co to robi

Cztery karty: **Gry**, **Raporty**, **Ustawienia gier** i **Komputer**, z **Ustawieniami** obok **Sprawdź aktualizacje** na górze.

- **Awaria gry.** Wybierasz gry, które chcesz monitorować. Kiedy jedna z nich sama się zamknie, zawiesi lub wyjdzie z błędem, aplikacja zbiera pliki dziennika i zrzuty pamięci tej gry oraz informacje, które system zapisał w tym momencie, tworząc raport z prawdopodobną przyczyną na górze. Raporty można wyeksportować jako .zip, aby wysłać je do kogoś, kto może pomóc.
- **Monitor PC i internetu.** Procesor, pamięć, karta graficzna, dyski i połączenie, wyświetlane na żywo. Kiedy coś pójdzie nie tak (pamięć prawie pełna, karta graficzna się przegrzewa, połączenie przerywa), jest to zapisywane z godziną.
- **Sprawdzenie stanu.** Przegląd typowych przyczyn problemów: błędy w dzienniku systemu, wolne miejsce, sterowniki, pamięć.
- **Ustawienia gier** (Windows, osobna karta). Mapa każdego miejsca na komputerze, w którym gry trzymają ustawienia (Documents\My Games, Documents, AppData, Saved Games, rejestr w `HKEY_CURRENT_USER\Software`, folder każdej obserwowanej gry, kopie w chmurze w `userdata` Steama), z tym, co znaleziono w każdym z nich. Wybierz grę, aby zobaczyć jej pliki ustawień jako czytelne ustawienia o prostych nazwach (Ekran, Grafika, Dźwięk, Sterowanie), z wyborem trybu okna i suwakami jakości, albo jako sam plik. Nic nie jest zapisywane, dopóki nie naciśniesz **Zapisz zmiany**, a najpierw zachowywana jest kopia pliku sprzed zmian (**Kopie zapasowe**, **Przywróć**). Gra, która nie jest zainstalowana, pokazuje, gdzie byłyby jej ustawienia. Zobacz **Czego dotyka na twoim komputerze**, aby dokładnie wiedzieć, co czyta i co zapisuje.
- **Raporty, lista gier posortowana po twojemu:** A–Z, najnowszy raport, najwięcej raportów lub najwięcej awarii (zapamiętane na tym komputerze).
- **Raporty awarii zajmują mało miejsca.** Zrzut awarii, który zawiera już wcześniejszy raport tej samej gry, nie jest kopiowany ponownie (jest odczytywany tam, gdzie jest), a duży zrzut (32 MB lub więcej) zostaje tylko w 2 najnowszych raportach tej gry (starsze zachowują to, co mówił). **Ustawienia → Miejsce na raporty awarii** (na początku Bez limitu; 1, 2, 5 lub 10 GB): po przekroczeniu najpierw usuwane są duże zrzuty starszych raportów, potem najstarsze raporty; najnowszy raport każdej gry jest zawsze zachowany.
- **Wzorce.** Zakładka Raporty analizuje również raporty razem: ta sama gra zawiesza się znowu i znowu, ten sam plik sterownika w awariach różnych gier lub kilka gier zawiesza się w ciągu kilku minut od siebie (co wskazuje na problem z komputerem, a nie z grami).
- **Rozwiązania z sieci.** Raport zawiera przyciski, które wyszukują w sieci informacje o danej grze i błędzie.
- **Udostępnianie raportu.** Wyeksportuj go jako .zip; możesz wybrać, czy zastąpić nazwę użytkownika i nazwę komputera gwiazdkami we wszystkich plikach .zip (raport zapisany na twoim komputerze pozostaje niezmieniony).
- **Prośba o pomoc na Discordzie.** **Skopiuj do Discorda** umieszcza skróconą wersję raportu w schowku (z ukrytymi nazwami użytkownika i komputera), gotową do wklejenia.
- **Historia awarii.** Zakładka Raporty pokazuje, które gry ostatnio sprawiały najwięcej problemów, a dla jednej gry: ile ich było, w ciągu ostatnich 7 i 30 dni, jak długo zwykle działa przed awarią, rodzaje problemów oraz jeden pasek na tydzień z ostatnich 12 tygodni.
- **Rozwiązania, które możesz cofnąć** (Windows). W raporcie znajdują się zmiany, które możesz wypróbować pojedynczo, wraz z wyszukiwaniem. Tylko dla danej gry: wyłącz optymalizacje pełnoekranowe, użyj karty graficznej o wysokiej wydajności, uruchom jako administrator (daje grze pełny dostęp do twojego komputera, Windows pyta za każdym razem, gdy się uruchamia, a niektóre gry lub programy anty-cheat odmawiają uruchomienia w ten sposób), gra wykonuje własne skalowanie DPI, wyłącz Auto HDR, wyłącz optymalizacje dla gier w oknie, tryb kompatybilności Windows 8 lub Windows 7. Dla każdej gry: wyłącz rejestrowanie w tle przez Xbox Game Bar, wyłącz jego zrzuty ekranu, wyłącz otwieranie go przez przycisk Xbox na kontrolerze, wyłącz tryb gry, wyłącz zmienną częstotliwość odświeżania dla gier w oknie oraz plan zasilania o wysokiej wydajności Windows. Nic się nie zmienia, dopóki nie naciśniesz **Włącz**; **Cofnij** przywraca dokładnie to, co było wcześniej, a Reset i Odinstaluj w Strefie Zagrożenia najpierw je wszystkie cofają. Każde włączone przez aplikację rozwiązanie pokazuje raporty problemów z 7 dni przed i po, liczone z twoich raportów na twoim komputerze, a te, które pomogły, są wymienione na początku.
- **Uruchom grę w oknie.** Dla gier zbudowanych na Unity, Unreal Engine lub Source, raport pokazuje opcję uruchomienia, która uruchamia grę w oknie lub bez obramowania, aby wkleić ją do launchera. Aplikacja rozpoznaje silnik na podstawie plików obok gry; sama niczego nie zmienia.
- **Znane problemy i łatki dla gry.** W raporcie znajduje się przycisk dla każdej strony, pytany tylko po naciśnięciu: [PCGamingWiki](https://www.pcgamingwiki.com) (tytuły sekcji poprawek gry, każda otwiera wiki), Steam (najnowsze wiadomości i notatki do aktualizacji gry; jedna z 3 dni przed zgłoszeniem problemu) oraz na Linuxie [ProtonDB](https://www.protondb.com) i [Are We Anti-Cheat Yet](https://areweanticheatyet.com). Poniżej znajdują się **Więcej rzeczy do wypróbowania**: własna lista poprawek aplikacji, która **Sprawdź nowe poprawki** aktualizuje z tej strony bez nowej wersji aplikacji.
- **Źle rozpoznana gra? Wybierz ją samodzielnie.** Aplikacja rozpoznaje grę na podstawie szczegółów pliku programu, które mogą być nazwą innej edycji. **Wybierz grę…** w grze lub **Źle rozpoznana gra?** w raporcie ustawia jej nazwę i, jeśli chcesz, którą grę to jest: **Wyszukaj w Steam** i **Wyszukaj w PCGamingWiki** (każdy tylko po naciśnięciu) wyświetla pasujące wyniki dla wpisanej nazwy lub wklejasz link Steam lub numer gry. Nazwa jest używana dla raportów i wyszukiwań danej gry, numer Steam dla notatek do aktualizacji, a strona PCGamingWiki dla przycisku w raporcie.
- **Szybkie poprawki w raporcie.** **Zweryfikuj pliki gry** prosi launcher gry o sprawdzenie jej plików: Steam sprawdza je sam, Epic Games Launcher otwiera własną weryfikację, GOG Galaxy otwiera stronę gry, a dla Battle.net, EA app, Ubisoft Connect i aplikacji Xbox pokazuje, gdzie znajduje się ich naprawa; **Wyczyść pamięć podręczną shaderów…** czyści pamięć podręczną shaderów sterowników graficznych i Steam po wyświetleniu ich rozmiarów (są one odbudowywane samodzielnie).
- **Zmiany sterowników.** Zakładka Raporty wskazuje, kiedy problemy zaczęły się po zaktualizowaniu sterownika graficznego lub systemu.
- **Przerwy w internecie zbadane.** Po przerwie aplikacja odczytuje nazwę, sterownik i ustawienia karty sieciowej i mówi, co spróbować. Przycisk **… dla mnie** zmienia jedno ustawienie karty za ciebie (Windows pyta najpierw), a **Cofnij** przywraca je. **Raport o awarii** zawiera listę każdej przerwy z jej czasem i długością, gotową do wysłania do dostawcy.
- **Co zmieniłeś.** Zanotuj, co zmieniłeś samodzielnie (np. „nowy kabel Cat 6”), obok zmian dokonanych przez aplikację, z liczbą przerw na dzień przed i po każdej z nich, aby zobaczyć, czy pomogło.
- **Wyjaśnij z AI (opcjonalnie).** Raport lub problem może wyjaśnić AI wybrana w Ustawienia → AI, zawsze z twoim własnym kluczem: Claude, OpenRouter (darmowe modele oznaczone, rozmiar kontekstu każdego modelu widoczny, a listę można sortować według największego kontekstu lub najniższej ceny), dowolna usługa zgodna z OpenAI lub lokalny model AI na twoim komputerze. **Zapytaj o to** przyjmuje pytanie o jeden problem na karcie Komputer. **Wyjaśnij każdy raport osobno** wyjaśnia nowy raport awarii przy pierwszym otwarciu. Wszystko to jest wyłączone, dopóki tego nie skonfigurujesz.
- **AI pozostaje niewidoczne, dopóki go nie chcesz.** Ustawienia → AI → **Pokaż funkcje AI** zaczyna się od wyłączenia: dopóki go nie włączysz, nic o AI nie pojawia się nigdzie w aplikacji (brak przycisków Wyjaśnij lub Zapytaj, brak ustawień AI), każde ustawienie AI jest wyłączone i nic nie jest wysyłane do AI. Wyłączenie go ponownie wyłącza również ustawienia AI.
- **Długie listy pozostają uporządkowane.** Każda lista, która może się wydłużyć, ma pole wyszukiwania, a wszystko, co się nagromadzi, można odrzucić, ukryć lub zarchiwizować.
- **Link „Wykonane z” (domyślnie wyłączony).** Pole wyboru **Dodaj link „Wykonane z”** znajduje się obok **Skopiuj podsumowanie** i **Skopiuj do Discorda** w raporcie. Po zaznaczeniu skopiowany tekst kończy się pustym wierszem i `Wykonane z aGoldenDiagnose · github.com/SirGoldenTaco/agoldendiagnose-app`. Nic więcej nie jest dodawane i nic nie jest wysyłane; aplikacja zapamiętuje twój wybór na tym komputerze.
- **Aktualizacje, które wybierasz.** **Sprawdź aktualizacje** znajduje się na górze. Aplikacja nigdy nie sprawdza samodzielnie, chyba że włączysz **Ustawienia → Sprawdzaj aktualizacje po uruchomieniu aplikacji** (domyślnie wyłączone). Kiedy nowa wersja jest dostępna, przycisk zmienia się w **Zaktualizuj do v…**. **Ustawienia → Aktualizacje** ma również **Wymuś aktualizację**, która ponownie instaluje najnowszą wersję, nawet jeśli masz już ją (przydatne, gdy aktualizacja utknęła). **Ustawienia → Aktualizacje → Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje** (domyślnie wyłączone): włączone, sprawdzenie, które uruchomisz, przechodzi bezpośrednio do ekranu **Zaakceptuj i zaktualizuj** dla znalezionej wersji; wyłączone, wyświetla tylko to, co znalazło i czeka na **Zaktualizuj do v…**.
- **Twój wygląd.** Tryb ciemny, jasny lub AMOLED, rozmiar tekstu oraz minimalizacja lub zamknięcie do zasobnika systemowego.
- **Uruchom konfigurację.** Za pierwszym razem, gdy go otworzysz (i raz po aktualizacji), krótka konfiguracja przeprowadzi cię przez każde ustawienie, jeden ekran na raz, wszystkie wyłączone, dopóki ich nie włączysz. **Pomiń początkową konfigurację** pozostawia wszystko wyłączone; **Ustawienia → Uruchom konfigurację → Uruchom ponownie konfigurację** uruchamia ją ponownie.
- **Zapytaj przed zamknięciem** (domyślnie wyłączone): X i **Zamknij** pytają najpierw. Pytanie ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** ponownie wyłącza to ustawienie.
- **Ustawienia → Strefa zagrożenia** (złożona, dopóki jej nie otworzysz): **Zresetuj aplikację**, **Odinstaluj** i **Odinstaluj i usuń jej ustawienia**. Każdy przycisk musi zostać naciśnięty 3 razy, a następnie aplikacja zapyta raz jeszcze i pokaże dokładnie, co zostanie usunięte. Pliki, które zapisałeś z nią, pozostaną nietknięte.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français (przetłumaczone ręcznie), Español, Deutsch, Português (Brasil), Italiano, Nederlands,
Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Pozostałe 13 zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Pierwsze uruchomienie pyta o język (tak samo jak w Windows, lub język). **Settings → Language** pozwala zmienić go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania (po nazwie języka, jego angielskim odpowiedniku lub kodzie). Każdy tekst znajduje się w aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane. Raporty o błędach, kopie i odpowiedzi AI podążają za językiem; logi gry i wiadomości systemu Windows pozostają bez zmian.

## Pobieranie i uruchamianie

Wszystko startuje **wyłączone** w obu systemach: każdy przełącznik w **Ustawieniach** jest wyłączony za pierwszym uruchomieniem, w tym monitorowanie komputera, internetu i gier, powiadomienia, uruchamianie z Windowsem, utrzymywanie działania, opcje w zasobniku systemowym, opcje AI i **Sprawdzanie aktualizacji przy uruchomieniu aplikacji**. (Kilka ustawień, które są wartościami, takich jak moment, w którym pamięć jest uznawana za prawie pełną, zaczyna się od rozsądnej wartości, ale nic się nie dzieje, dopóki nie włączysz monitorowania.) Otwórz **Ustawienia** i włącz to, czego chcesz.

**Windows 10 i 11 (64-bit)**

1. Pobierz **aGoldenDiagnose.exe** z [najnowszej wersji](../../releases/latest).
2. Uruchom go z dowolnego folderu (Pobrane, Pulpit, klucz USB…). Nie ma nic do instalacji i możesz przenieść
   .exe gdzie indziej później: nadal będzie działać.

Gdziekolwiek znajduje się .exe, wszystko, co aplikacja przechowuje, trafia do jednego folderu, `C:\Users\<you>\aGolden\aGoldenDiagnose`:
jej ustawienia w `Settings` i raporty w `Files` (chyba że wybierzesz inny folder w Ustawieniach). Nie ma programu pomocniczego:
od wersji 2.0 aplikacja pyta Windows bezpośrednio (starsza wersja `bin\agd-helper.exe` jest usuwana przy pierwszym uruchomieniu wersji 2.0
lub nowszej). (Sama aplikacja, jak każda aplikacja jednoplikowa zbudowana za pomocą Electron, rozpakowuje swoje pliki programów do
`%LOCALAPPDATA%\Temp\aGoldenDiagnose` za każdym razem, gdy się otwiera; nic twojego tam nie jest przechowywane.)

Aktualizacja z wcześniejszej wersji przenosi jej ustawienia raz z `%APPDATA%\aGoldenDiagnose` do tego folderu (stary
folder jest usuwany dopiero po sprawdzeniu kopii). Twoje ustawienia i raporty są zachowywane. (Kopia starej edycji,
1.78 do 1.118, aktualizuje się do pojedynczego .exe za pomocą `aGoldenDiagnose-windows.zip` na stronie wydań; ten zip
zawiera .exe i nieszkodliwy plik zastępczy o nazwie `agd-helper.exe` (kilka słów tekstu, nie program), a pojedynczy .exe czyści stary
folder przy pierwszym uruchomieniu. Kopia, która została zaktualizowana za pomocą wersji 1.119 do 1.146, może nadal mieć folder `resources` obok
.exe, zawierający `app.asar` i `elevate.exe`: nic ich nie używa, usuń ten folder ręcznie. Nowe pobrania nigdy
nie potrzebują zipa.)

Lub zainstaluj go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), który instaluje i aktualizuje aplikacje aGolden na Windows (umieszcza aGoldenDiagnose.exe w `C:\Users\<you>\aGolden\aGoldenDiagnose`; twoje ustawienia i raporty są zachowywane). Pokazuje tylko to, co znalazł po naciśnięciu **Sprawdź aktualizacje** i nic nie instaluje, dopóki nie naciśniesz **Aktualizuj**.

Windows może wyświetlić komunikat „Windows chroni twój komputer” przy pierwszym uruchomieniu, ponieważ plik nie posiada płatnego podpisu. Wybierz **Więcej informacji → Uruchom mimo wszystko**.

**Jak komunikuje się z Windowsem (bez programu pomocniczego).** Wszystko, czego potrzebuje aGoldenDiagnose od Windows, jest wysyłane przez aplikację
bezpośrednio, z jej własnego kodu, za pomocą funkcji Windows (tych samych, których używają Menedżer Zadań i Podgląd Zdarzeń), z wykorzystaniem
niewielkiej biblioteki open-source [koffi](https://koffi.dev) (licencja MIT), która umożliwia aplikacji wywoływanie tych funkcji. Żaden inny program nie jest zapisywany na dysku
ani uruchamiany w jej imieniu. Ten kod to [`desktop/win-reader.js`](desktop/win-reader.js), jeden plik, który możesz przeczytać; działa on jako druga
kopia pliku wykonywalnego aplikacji, uruchomiona przez nią.

- **Co to robi:** Monitoruje gry z zewnątrz, podobnie jak Menedżer Zadań (czy gra jest uruchomiona, ile procesora,
  pamięci i karty graficznej zużywa, czy okno odpowiada, jak się zakończyła), odczytuje dziennik zdarzeń Windows w przypadku awarii,
  znajduje i kopiuje pliki dziennika gry oraz pliki awaryjne do raportu, odczytuje temperatury i stan karty sieciowej dla
  zakładki PC, odczytuje, co sprawdza **Sprawdź mój komputer** (dyski, pamięć, Windows Update, Windows Security, plan zasilania,
  ustawienia karty sieciowej i jej wpisy w dzienniku zdarzeń oraz dla gier: czy zainstalowane są środowiska uruchomieniowe Microsoft Visual C++ i starsze pliki DirectX, ustawienia czasu oczekiwania sterownika graficznego, planowanie GPU, Integralność pamięci, Tryb gry i rejestrowanie w tle przez Game Bar, odczyt z rejestru, kod zatrzymania na górze każdego pliku zrzutu niebieskiego ekranu w C:\Windows\Minidump, gdy Windows pozwala go odczytać, oraz daty instalacji programów, sterowników i aktualizacji Windows z ostatnich 60 dni, aby pokazać, co się zmieniło tuż przed rozpoczęciem awarii; Zapytaj o to (Claude) otrzymuje tylko liczbę, nigdy nazwy. Raport zawiera listę programów i aktualizacji zainstalowanych w ciągu ostatnich 60 dni: sprawdź go przed udostępnieniem.), oraz otwiera własne narzędzia Windows (Menedżer urządzeń i tym podobne) po naciśnięciu odpowiednich przycisków.
- **Co pozwala mu robić cokolwiek:** wyłącznie aGoldenDiagnose. Aplikacja uruchamia go i komunikuje się z nim za pomocą własnego, prywatnego
  potoku (jego standardowego wejścia); żaden inny program nie może do niego zapisywać, a on nie otwiera żadnego portu sieciowego, nazwanego potoku ani
  pliku do odbierania poleceń.
- **Czego nigdy nie robi:** nie wstrzykuje nic do gier ani nie odczytuje ich pamięci, nie pobiera niczego i nie wysyła
  niczego nigdzie. Jedynymi programami, które uruchamia, są `nvidia-smi` firmy NVIDIA (w celu odczytu temperatury karty graficznej, jeśli
  ją posiadasz), narzędzia Windows po naciśnięciu ich przycisków, Windows PowerShell w przypadkach wymienionych poniżej oraz
  aGoldenDiagnose ponownie, jeśli włączona jest opcja **Utrzymuj działanie** (i tylko plik, którego własne szczegóły wskazują, że jest to aGoldenDiagnose).
- **Wymuszone zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli działająca kopia uruchomiona jest jako administrator, a Windows odmawia jej zamknięcia, wyświetla się okienko dialogowe z tą informacją i prosi o potwierdzenie. Dopiero po wybraniu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.
- **Gdzie używany jest Windows PowerShell** (własny, ukryty, nigdy działający w tle w harmonogramie): kiedy naciskasz
  **Sprawdź mój komputer**, otwierasz stronę karty sieciowej lub raport sprawdza, czego potrzebują gry (aby odczytać dane zarządzania systemu Windows:
  stan dysków, pamięć, aktualizacje systemu Windows, Windows Security, ustawienia karty sieciowej); w dwóch krokach, które proszą o
  uprawnienia administratora, tylko po ich naciśnięciu (Windows pyta za każdym razem): **Głębokie sprawdzenie (jako administrator)** i
  przyciski karty sieciowej **⚡ … dla mnie** (i ich **Cofnij**); oraz gdy włączasz lub wyłączasz zrzuty awaryjne systemu Windows dla jednej
  gry, która zapisuje własne ustawienie systemu Windows za pomocą Windows `reg.exe`, jako administrator (Windows pyta za każdym razem), używając tylko
  samej nazwy gry i folderu.

**Linux (64-bit)**

1. Pobierz **aGoldenDiagnose.AppImage** z [najnowszej wersji](../../releases/latest).
2. Uczyń go wykonywalnym i uruchom: kliknij go prawym przyciskiem myszy → Właściwości → „Zezwól na wykonywanie pliku jako programu”, lub w terminalu `chmod +x aGoldenDiagnose.AppImage` a następnie `./aGoldenDiagnose.AppImage`. Nie ma nic do instalowania.

Jeśli nie uruchamia się, twój system może wymagać FUSE 2, z którego korzystają AppImage (na Ubuntu 22.04 i nowszych: `sudo apt install libfuse2`, lub `libfuse2t64` na 24.04). Nigdy nie prosi o uprawnienia administratora.

## Co działa tylko jako administrator

Wszystko działa bez uprawnień administratora. Jako administrator (kliknij prawym przyciskiem myszy → Uruchom jako administrator, lub przełącznik **Uruchom jako administrator** na karcie aGoldenHub), aGoldenDiagnose wykonuje to bez pytania Windowsa za każdym razem (bez tego, Windows pyta za każdym razem):

- Włączanie lub wyłączanie **zrzutów awaryjnych** dla gry.
- Sprawdzanie **stanu dysku** (zużycie, temperatura, błędy).
- Naprawy **⚡ … dla mnie** karty sieciowej (i ich **Cofnij**).

## W co ingeruje na twoim komputerze

**Windows**

| | |
|---|---|
| **Odczyty** | Lista uruchomionych programów (aby zauważyć uruchomienie i zamknięcie obserwowanej gry), pliki dziennika i zrzuty pamięci w folderach obserwowanych gier, dziennik zdarzeń Windows oraz odczyty sprzętowe (procesor, pamięć, karta graficzna, dyski i ich czujniki temperatury, karty sieciowe oraz sterownik i ustawienia oszczędzania energii karty sieciowej po utracie połączenia z internetem, wszystko tylko do odczytu). |
| **Zapisy** | Wszystko w jednym folderze, `C:\Users\<you>\aGolden\aGoldenDiagnose`: raporty i dzienniki w `Files` (lub `Documents\aGolden\aGoldenDiagnose\Files` lub `Documents\aGoldenDiagnose`, jeśli wcześniejsza wersja już je tam przechowywała: nic nie jest przenoszone automatycznie), ustawienia w `Settings` (przeniesione tam raz z `%APPDATA%\aGoldenDiagnose`), klucz Claude (jeśli go dodasz) zaszyfrowany dla Twojego konta Windows (DPAPI) w `Settings\vault.json`, nigdy w postaci zwykłego tekstu, oraz raport, który eksportujesz jako .zip lub raport awarii, który zapisujesz jako .txt, w `Exports` obok raportów (lub `Downloads\aGoldenDiagnose`, jeśli nadal zawiera pliki). Po naciśnięciu **Aktualizuj** lub **Wymuś aktualizację** pobiera nową wersję i zastępuje nią swój plik .exe. Gdy **Monitoruj mój komputer** jest włączony, przechowuje również ostatnie dwie minuty odczytów (użycie procesora, karty graficznej i pamięci oraz temperatury, a także do 5 najbardziej obciążających nazw programów) w `last-readings.json` w folderze ustawień, aby nagłe wyłączenie mogło zostać wyjaśnione po ponownym uruchomieniu; wyłączenie **Monitoruj mój komputer** usuwa ten plik. Nic więcej. |
| **Uwaga od aGoldenHub** | Tylko jeśli używasz [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) i klikniesz tę aplikację tam, gdy jest już otwarta, a Windows nie pozwala Hubowi podnieść okna (aplikacja znajduje się na tacy systemowej): Hub zapisuje `C:\Users\<you>\aGolden\aGoldenDiagnose\Settings\raise.txt`, zawierający tylko znacznik czasu. Aplikacja szuka tego pliku około dwa razy na sekundę, usuwa go i wyświetla swoje okno na pierwszym planie. Jeśli aplikacja nie przejęła go po około sekundzie, Hub usuwa go samodzielnie; aplikacja również usuwa pozostały plik podczas uruchamiania. Nic nie jest odczytywane z notatki i nic nie jest wysyłane online. `quit.txt` działa w ten sam sposób: aGoldenHub pozostawia go przed aktualizacją lub zamknięciem aplikacji, a druga kopia tej aplikacji pozostawia go, gdy wybierzesz **Wymuś zamknięcie i otwórz tę**; otwarta kopia usuwa go i zamyka się w normalny sposób. |
| **Zmiany w Windows** | Żadne, chyba że naciśniesz **Włącz** w jednym z **Poprawek, które możesz cofnąć** (poniżej) lub włączysz **Uruchom z Windowsem** lub **Utrzymuj uruchomioną**, co doda aplikację do programów uruchamianych podczas logowania (w normalny sposób Windows, bez zadania zaplanowanego ani usługi). Wyłączenie ich ponownie ją usuwa. Gdy **Utrzymuj uruchomioną** jest włączona, aplikacja i jej mały pomocnik uruchamiają się ponownie, jeśli jeden z nich zostanie zakończony. Przycisk **Zrzuty pamięci…** w grze, jeśli go użyjesz, poprosi Windows (raz, z monitą administratora) o zachowanie małego zrzutu pamięci dla tej gry; ponowne naciśnięcie go wyłącza tę funkcję. Przyciski **… dla mnie** pod utratą połączenia z internetem, jeśli je naciśniesz (dwa razy) i zgodzisz się z monitą administratora Windows, zmienią jedno ustawienie Twojej karty sieciowej na jedną z opcji wymienionych przez samą kartę; **Cofnij** pod **Co zmieniłeś** przywróci je. **Skróty Windows** na karcie PC tylko otwierają własne narzędzia Windows (np. Menedżer urządzeń); same niczego nie zmieniają. |
| **Prawa administratora** | Nie są wymagane. Tylko opcjonalne przyciski **Głęboka analiza (jako administrator)** i **Zrzuty pamięci…** proszą o nie, tylko raz za każdym razem i tylko po naciśnięciu. |
| **Pliki gier** | Nigdy nie zmieniane, poza plikami ustawień gry, które sam zdecydujesz się zapisać na karcie **Ustawienia gier** (następny wiersz). Poza tym czyta tylko logi i zrzuty awarii. Nie dotyka pamięci gry ani jej systemu anti-cheat. **Sprawdź pliki gry** tylko prosi launcher gry o ich sprawdzenie (sprawdza launcher). To, z którego launchera jest gra, odczytywane jest z plików, które launchery same trzymają (manifesty instalacji Epic w `C:\ProgramData\Epic`, `goggame-<id>.info` gry z GOG, `.build.info`, `__Installer`, `uplay_install.state`, foldery XboxGames / WindowsApps). |
| **Ustawienia gier** | **Czyta** tylko wtedy, gdy otworzysz kartę Ustawienia gier lub naciśniesz **Sprawdź ponownie** (lista jest używana ponownie przez minutę; nic nie działa w tle): małe pliki ustawień (ini, cfg, json, xml i podobne) w Documents\My Games, Documents, AppData\Local, AppData\LocalLow, AppData\Roaming, Saved Games, folderze każdej obserwowanej gry i folderze `userdata` Steama oraz rejestr w `HKEY_CURRENT_USER\Software`. **Zapisuje** tylko wtedy, gdy naciśniesz **Zapisz zmiany** lub **Przywróć**, i tylko plik lub klucz rejestru, który oglądasz: plik ustawień jest zapisywany po zachowaniu jego kopii sprzed zmian; dla gry, która trzyma ustawienia w `HKEY_CURRENT_USER\Software\<company>\<game>`, zmienione wartości są ustawiane własnym `reg.exe` systemu Windows, po `reg export` całego klucza. **Kopie zapasowe** trafiają do `C:\Users\<you>\aGolden\aGoldenDiagnose\Files\Game settings\Backups`, jeden folder na plik, zachowywanych jest 10 najnowszych (Ustawienia → Kopie zapasowe na plik); **Przywróć** przywraca jedną (kopia rejestru jest importowana przez `reg.exe`). Na początku wyłączone: **Ustaw plik tylko do odczytu po zapisaniu** (ustawia atrybut tylko do odczytu pliku) i **Czekaj, gdy gra jest uruchomiona** (zmiana zrobiona podczas działania gry jest zapisywana, gdy gra się zamknie). Nic nie jest nigdzie wysyłane, poza opcjonalnym wyszukiwaniem w PCGamingWiki (niżej). |
| **Poprawki, które możesz cofnąć** | Tylko po naciśnięciu **Włącz** w raporcie i tylko w Twoich ustawieniach Windows (HKCU, bez administratora): `HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers` (jedno słowo w linii pliku .exe gry: wyłącz optymalizacje pełnoekranowe, uruchom jako administrator, skalowanie DPI przez grę, tryb kompatybilności z Windows 8 lub 7), `HKCU\Software\Microsoft\DirectX\UserGpuPreferences` (jedno ustawienie w linii pliku .exe gry: karta graficzna o wysokiej wydajności, Auto HDR wyłączone, optymalizacje dla gier w oknie wyłączone; a w linii `DirectXUserGlobalSettings`, wyłącz zmienną częstotliwość odświeżania dla każdej gry), `HKCU\System\GameConfigStore` → `GameDVR_Enabled` = 0 (rejestrowanie w tle przez Game Bar), `HKCU\Software\Microsoft\Windows\CurrentVersion\GameDVR` → `AppCaptureEnabled` = 0 (zrzuty ekranu przez Game Bar), `HKCU\Software\Microsoft\GameBar` → `UseNexusForGameBarEnabled` = 0 i `AutoGameModeEnabled` = 0 (przycisk Xbox, tryb gry) oraz używany plan zasilania (aplikacja uruchamia własne `powercfg.exe` Windows, aby go odczytać, ustawić Wysoką wydajność i na Cofnij ustawić ten, który był używany wcześniej; bez administratora). W linii gry może znajdować się kilka z nich; włączenie lub cofnięcie jednego zmienia tylko jego własne słowo lub ustawienie. **Uruchom jako administrator** daje grze pełny dostęp do Twojego komputera; Windows pyta za każdym razem, gdy ją uruchamiasz, a niektóre gry lub systemy anty-cheat odmawiają uruchomienia w ten sposób. To, co było wcześniej, jest przechowywane w `fixes.json` w folderze ustawień, wraz ze ścieżką pliku .exe każdej gry, którą zmieniłeś (ścieżka może zawierać Twoją nazwę użytkownika Windows); pozostaje na Twoim komputerze i nigdy nie znajduje się w raporcie ani eksporcie. **Cofnij** przywraca to dokładnie. Reset lub Odinstaluj (Strefa zagrożenia) najpierw przywraca je wszystkie. |
| **Pamięci podręczne shaderów** | Tylko po naciśnięciu **Wyczyść pamięci podręczne shaderów…** w raporcie i potwierdzeniu: czyści pamięci podręczne shaderów sterowników graficznych w `%LOCALAPPDATA%` (NVIDIA, AMD, Intel, DirectX) i `C:\ProgramData\NVIDIA Corporation\NV_Cache`, a także pamięć podręczną shaderów Steam gry. |

**Linux**

| | |
|---|---|
| **Reads** | Co Linux publikuje na temat uruchamianych programów w `/proc` (to samo miejsce, z którego odczytuje `top`), pliki logów i awarii obserwowanych gier (dla gier uruchomionych przez Proton lub Wine, wewnątrz własnego prefiksu gry), log systemowy za pomocą `journalctl` (awarie, sterownik graficzny, brak pamięci, błędy sprzętowe i dyskowe) oraz odczyty sprzętowe z `/sys`, `df` i, w przypadku kart NVIDIA, `nvidia-smi`. |
| **Writes** | Wszystko w jednym folderze, `~/aGolden/aGoldenDiagnose`: jego raporty i logi w `Files` (lub `~/Documents/aGoldenDiagnose`, jeśli wcześniejsza wersja już je tam przechowywała), ustawienia w `Settings` (przeniesione tam z `~/.config/aGoldenDiagnose`) oraz raport, który eksportujesz jako .zip, lub raport awarii, który zapisujesz jako .txt, w `Exports` obok raportów (lub `~/Downloads/aGoldenDiagnose`, jeśli nadal zawiera pliki). Po naciśnięciu **Update** lub **Force update**, pobiera nowy AppImage i umieszcza go w miejscu starego. Jeśli używasz opcji uruchamiania Steam (poniżej): skrypt `~/aGolden/aGoldenDiagnose/agd-run.sh` oraz kilka małych plików dla każdej uruchomionej gry w `~/aGolden/aGoldenDiagnose/runs`, usuwanych po utworzeniu raportu (lub po 7 dniach). Gdy **Watch my PC** jest włączone, przechowuje również swoje ostatnie dwa minuty odczytów (użycie procesora, karty graficznej i pamięci oraz temperatury, a także do 5 najbardziej obciążających nazw programów) w `last-readings.json` w folderze ustawień; wyłączenie **Watch my PC** usuwa ten plik. Nic więcej. |
| **Zmiany w systemie** | Żadne, chyba że włączysz **Start when I sign in** (Uruchom przy starcie systemu) lub **Keep alive** (Utrzymuj uruchomioną), które umieszczają jeden mały plik, `~/.config/autostart/aGoldenDiagnose.desktop`, w folderze autostartu, lub **Show in the applications menu** (Pokaż w menu aplikacji), który umieszcza jeden w `~/.local/share/applications`. Wyłączenie ich je usuwa. Przy włączonym **Keep alive**, jego pomocnik uruchamia ponownie aplikację, jeśli zostanie zamknięta. |
| **Administrator rights** | Nigdy nie są wymagane. Tylko opcjonalowy przycisk **Deep check (asks for your password)** (Głęboka analiza (prosi o hasło)), po naciśnięciu, uruchamia `smartctl` przez okno prośby o hasło systemu (`pkexec`), aby odczytać stan zdrowia każdego dysku. Tylko odczytuje. |
| **Game files** | Nigdy nie są zmieniane. Nie dołącza się do gier (brak ptrace), nie odczytuje ich pamięci i nie dotyka ich zabezpieczeń anty-cheat. **Verify the game's files** (Sprawdź pliki gry) tylko prosi Steam o ich sprawdzenie. |
| **Shader caches** | Tylko po naciśnięciu **Clear shader caches…** (Wyczyść pamięć podręczną shaderów…) na raporcie i potwierdzeniu: czyści `~/.cache/nvidia/GLCache`, `~/.cache/mesa_shader_cache` oraz pamięć podręczną shaderów Steam gry. |

Linux nie pozwala zewnętrznemu programowi zobaczyć, jak zakończyła się gra, ani czy jej okno przestało odpowiadać. Sam program rozpoznaje awarię po tym, co pozostawia: zrzut pamięci zarejestrowany przez systemd, raport awarii w `/var/crash` (Ubuntu, Mint), linia w dzienniku systemowym, własne pliki awarii i dzienniki gry. Przycisk **Zrzuty pamięci…** dostępny tylko na Windows nie jest wyświetlany.

### Opcja uruchamiania w Steam (Linux, opcjonalnie)

Aby uzyskać pełny obraz, uruchom grę przez mały skrypt: **Ustawienia → Linux → Skopiuj opcję uruchamiania**, a następnie w Steam wklej ją w **Właściwości → Ogólne → Opcje uruchamiania**. Wygląda to tak: `"/home/<you>/aGolden/aGoldenDiagnose/agd-run.sh" %command%`.

Czy używałeś opcji uruchamiania przed tą wersją? Była w `~/.local/share/aGoldenDiagnose`; program przeniósł ją i pozostawił dwuwierszowy plik w starym miejscu, który przekazuje sterowanie do nowego skryptu, dzięki czemu twoje gry nadal się uruchamiają. Wklej nową opcję uruchamiania raz (Ustawienia ją pokazują), a następnie stary plik można usunąć.

- Raport zawiera wtedy **rzeczywisty kod zakończenia** gry (lub sygnał, który ją zakończył, taki jak błąd segmentacji) oraz **wszystko, co gra wydrukowała** podczas działania, co często wskazuje, co poszło nie tak.
- Gry uruchamiane w ten sposób są monitorowane nawet wtedy, gdy **Monitoruj gry z moich programów uruchamiających samodzielnie** jest wyłączone.
- Jeśli aGoldenDiagnose zostało zamknięte podczas działania gry, raport zostanie utworzony przy następnym otwarciu.
- Opcjonalnie: **Własny dziennik Protona** (wyłączony, dopóki go nie włączysz) prosi Protona o zapisanie jego szczegółowego dziennika dla tych uruchomień i dodaje go do raportu. Może to spowolnić grę i spowodować jej znaczny wzrost rozmiaru.
- Skrypt to zwykły plik tekstowy, który możesz przeczytać: uruchamia grę dokładnie tak, jak zażądał Steam, notuje, kiedy się rozpoczęła i zakończyła oraz jej kod zakończenia, a następnie zapisuje wszystko, co gra wydrukowała. Nie uruchamia niczego innego i nie wysyła nic nigdzie. Aby przestać go używać, usuń opcję uruchamiania w Steam.

## Co wysyła przez Internet

Sam w sobie: nic. Nie ma konta, śledzenia ani „telefonu do domu”. Nic nie jest ładowane z Internetu po otwarciu: korektor pisowni Windows jest wyłączony, więc żadny słownik nie jest pobierany.

**Starsze wersje łączyły się z Internetem samodzielnie.** Wersje 1.73 i starsze sprawdzały samodzielnie tę stronę w poszukiwaniu nowej wersji, około sekundy po uruchomieniu (i ponownie po powrocie do aplikacji po 30 minutach), a na Windows pobierały słownik sprawdzania pisowni z Google przy uruchomieniu. Nic nie było instalowane i żadne informacje o Tobie ani Twoim komputerze nie były wysyłane poza to, co pokazuje każde żądanie sieciowe (Twój adres IP oraz nazwę aplikacji do GitHub), ale działo się to bez Twojej zgody. Wersja 1.75 naprawia oba te problemy, a stare pliki pobierane zostały usunięte ze strony Wydań (ich kod pozostaje w historii tego repozytorium).

Łączy się z Internetem tylko w tych przypadkach i tylko wtedy, gdy używana jest odpowiednia funkcja:

- **Sprawdzanie aktualizacji** (tylko po naciśnięciu, lub za każdym razem przy uruchomieniu aplikacji, jeśli włączysz **Sprawdzaj aktualizacje przy uruchomieniu aplikacji**, domyślnie wyłączone) sprawdza stronę Wydań tego repozytorium w poszukiwaniu najnowszej wersji. **Aktualizuj** najpierw wyświetla informacje o wersji, datę, rozmiar i SHA-256, a następnie pobiera ją stamtąd tylko po naciśnięciu **Zgadzam się i aktualizuj** (GitHub widzi Twój adres IP, jak w przypadku każdego pobrania). **Wymuś aktualizację** (Ustawienia → Aktualizacje, po naciśnięciu drugi raz) robi to samo z najnowszą wersją, nawet jeśli ją już masz. Nigdy nie aktualizuje się samodzielnie, a **Ustawienia → Poinformuj mnie, gdy dostępna jest aktualizacja** wyłącza powiadomienie o nowej wersji.
- **Monitoruj moje połączenie internetowe** (domyślnie wyłączone) pinguje Twój router, `1.1.1.1` i `8.8.8.8` oraz wyszukuje `example.com`, aby sprawdzić, czy Twoje połączenie działa.
- **Przyciski wyszukiwania** w raporcie otwierają wyszukiwanie w sieci w Twojej przeglądarce (Brave Search), w tym wiersz **Modyfikacje społeczności i poprawki**, który wyszukuje w Nexus Mods, GitHub, ModDB i Warsztacie Steam dla danej gry. Sama aplikacja nie pyta tych stron o nic i nie pobiera żadnych modów.
- **Znane problemy i poprawki** (w raporcie, każdy tylko po naciśnięciu jego przycisku) pyta jedną stronę o daną grę, używając jej numeru Steam lub nazwy, jeśli nie jest to gra Steam. Nic o Tobie ani Twoim komputerze nie jest wysyłane. **PCGamingWiki**: `www.pcgamingwiki.com` (jej strona dla gry i lista sekcji tej strony). **Steam: informacje o poprawkach**: `api.steampowered.com` (lista wiadomości gry). **Linux: ProtonDB i ochrona przed oszustwami** (tylko Linux): `www.protondb.com` (ocena gry) i `raw.githubusercontent.com` (lista Are We Anti-Cheat Yet, cały plik). Wyświetlane są tylko tytuły i linki; strony otwierają się w Twojej przeglądarce.
- **Wyszukaj w Steam** (w **Wybierz grę…** / **Źle wybrana gra?**, tylko po naciśnięciu) wysyła nazwę gry, którą wpisałeś, na `store.steampowered.com` i wyświetla pasujące wyniki, abyś mógł określić, o jaką grę naprawdę chodzi. **Wyszukaj w PCGamingWiki**, obok, wysyła tę nazwę na `www.pcgamingwiki.com` i wyświetla jej strony (oryginał i jej remaster to oddzielne strony). Nic innego nie jest wysyłane.
- **Okładki gier ze sklepów** (Ustawienia, domyślnie wyłączone) pokazuje na okładce każdej gry na karcie Gry jej własny obraz. Gry ze Steama najpierw używają obrazu, który Steam już trzyma na twoim komputerze: aplikacja czyta go z twojego folderu Steama (`appcache\librarycache`), tylko gdy ustawienie jest włączone, i nic nie jest dla niego pobierane; w przeciwnym razie aplikacja pyta `steamstatic.com` (Steam), `catalog-public-service-prod06.ol.epicgames.com` (gry z Epic), `api.gog.com` (gry z GOG) lub `store.steampowered.com` (każda inna gra, tylko gdy gra na Steamie ma tę samą nazwę, nie licząc spacji, myślników i znaków ™, więc „Forza Horizon5” znajduje „Forza Horizon 5”, ale nigdy żadnego z jej dodatków; jeśli nazwa się nie zgadza, użyj **Zmień nazwę** na grze, a zostanie wyszukana ponownie). Wysyłany jest tylko numer sklepu lub nazwa gry, nic o tobie ani twoim komputerze. Obraz, który wybierzesz sam (prawy klik na okładce → **Obrazek okładki…**), zostaje na twoim komputerze i nigdy nie jest wysyłany. **Znajdź okładkę po nazwie…** w tym samym menu działa z włączonym lub wyłączonym przełącznikiem: wpisujesz nazwę i naciskasz Szukaj (nazwa trafia do `store.steampowered.com`, nic więcej), wybierasz grę z listy (jej małe obrazki ładują się z `steamstatic.com`), a jej okładka jest raz pobierana z `steamstatic.com` i zachowywana na twoim komputerze jako własny obraz tej gry. Zmienia tylko okładkę, nie to, za jaką grę aplikacja ją uważa.
- **Ustawienia gier: Sprawdź w PCGamingWiki, gdzie gra trzyma ustawienia** (Ustawienia, domyślnie wyłączone): gdy jest włączone i naciśniesz wyszukiwanie, tylko nazwa gry trafia do `pcgamingwiki.com`; odpowiedzią jest lista miejsc wskazanych przez wiki, pokazanych jako „byłoby tutaj”, gdy nie ma ich na tym komputerze.
- **Sprawdź nowe poprawki** (w raporcie, tylko po naciśnięciu) pobiera jeden plik, `fixes.json`, z tego repozytorium przez `raw.githubusercontent.com`. Nic nie jest wysyłane. Plik zawiera teksty, linki i nazwy poprawek, które aplikacja już posiada; nie może dodać zmiany do Twojego komputera, której aplikacja nie oferuje.
- **Wyjaśnij z pomocą AI** (opcjonalne; nic nie jest wyświetlane, dopóki **Pokaż funkcje AI** nie jest włączone, i nic nie jest wysyłane, dopóki nie wybierzesz AI i nie naciśniesz **✨ Wyjaśnij**), wysyła tekst tego raportu tylko do wybranego AI w **Ustawienia → AI**, z Twoim własnym kluczem:
  - **Claude:** `api.anthropic.com`.
  - **OpenRouter:** `openrouter.ai`. Jego lista modeli jest odczytywana z `openrouter.ai/api/v1/models` po otwarciu tego wyboru (nic o Tobie nie jest z nią wysyłane). **Bezpłatne modele są uruchamiane przez dostawców, którzy mogą zachować to, co wyślesz, lub uczyć się na tym**; aplikacja informuje o tym obok wyboru, a **Ustawienia → Prywatność** Twojego konta OpenRouter może wyłączyć tych dostawców.
  - **Inna usługa:** tylko adres, który wpiszesz (musi zaczynać się od `https://` lub `http://` dla usługi na Twoim własnym komputerze); aplikacja dodaje `/chat/completions` do niego. Nic nie jest wysyłane nigdzie, dopóki nie wpiszesz jednego.
  - **Na tym komputerze (Ollama):** tylko `127.0.0.1`: nic nie opuszcza komputera.
  - Twój klucz jest przechowywany w zaszyfrowanej postaci na Twoim komputerze (dla Twojego konta Windows) i trafia tylko do adresu AI, do którego należy. **Test** wysyła jedno słowo ("Odpowiedz słowem OK").
- **Wyjaśnij każdy raport osobno** (opcjonalne, domyślnie wyłączone) robi to samo, co naciśnięcie **Wyjaśnij**, samodzielnie, za pierwszym razem, gdy otworzy się raport awarii: tekst tego raportu trafia do ustawionego AI (AI wybranego w Ustawienia → AI). Raporty gier, które zamknęły się normalnie, są pozostawiane w spokoju.
- **Zapytaj o to** (na karcie PC, tylko po naciśnięciu **✨ Zapytaj**), wysyła Twoje pytanie, wraz z tym, co aplikacja znalazła i zasugerowała dla tego problemu (w przypadku przerwy w internecie: nazwa karty sieciowej, sterownik i ustawienia), do tego samego AI (AI wybranego w Ustawienia → AI, na jego adres powyżej). Długa odpowiedź może wymagać do 3 żądań dla jednego pytania (gdy odpowiedź osiągnie limit długości, aplikacja prosi ją o kontynuowanie, maksymalnie dwa razy); każde żądanie jest liczone na Twój własny klucz. **Zgłoś to** tylko otwiera formularz zgłaszania problemów na tej stronie w Twojej przeglądarce; nic nie jest publikowane, dopóki tego nie zrobisz.
- **Znajdź poprawki w sieci** (w raporcie, tylko po naciśnięciu; wymaga **Pokaż funkcje AI**, domyślnie wyłączone, i Claude, lub OpenRouter z włączonym **Zezwól "Znajdź poprawki" na wyszukiwanie w sieci za pomocą OpenRouter**, również domyślnie wyłączone), wysyła ten raport do Twojego AI, które wyszukuje w sieci poprawki: gra, błąd, co pokazuje strona raportu (liczby, rzeczy do wypróbowania, włączone poprawki i jak działały, co jeszcze było uruchomione) i z każdego dziennika, który aplikacja zebrała, każda linia błędu i ostatnich 50 linii (maksymalnie około 14 000 znaków dzienników). Twoja nazwa użytkownika Windows i nazwa komputera są zastępowane przez `*` przed wysłaniem czegokolwiek. Trafia to tylko do `api.anthropic.com` (Claude) lub `openrouter.ai` (OpenRouter).
- **Temperatury z LibreHardwareMonitor** (tylko jeśli go uruchomisz): aplikacja odczytuje temperatury procesora, pamięci i płyty głównej z własnego serwera internetowego LibreHardwareMonitor na Twoim komputerze (`127.0.0.1:8085`), ponieważ Windows nie może ich podać bez sterownika. Nic nie opuszcza komputera i nic nie jest pytane, gdy nie jest uruchomiony (ponownie sprawdza co 2 minuty).
- **Odczyty z MSI Afterburner** (tylko z włączonym przełącznikiem **Użyj odczytów z narzędzia do monitorowania, które jest już uruchomione**; domyślnie wyłączone, i tylko jeśli uruchomisz MSI Afterburner): aplikacja odczytuje blok odczytów, które MSI Afterburner udostępnia na Twoim komputerze (jego współdzielona pamięć, tylko do odczytu) i używa go tylko dla odczytu, którego nie mógł uzyskać samodzielnie: obciążenie karty graficznej, temperatura, pamięć wideo i moc (w ten sposób karty AMD i Intel je pobierają) oraz obciążenie i temperatura procesora. Pozostałe odczyty (prędkości wentylatorów, napięcia, zegary, liczba klatek na sekundę…) są wyświetlane pod kafelkiem, do którego należą, używając własnych nazw narzędzia. Nic nie opuszcza komputera, nic nie jest uruchamiane ani instalowane, a ustawienia MSI Afterburner nie są dotykane. Pomysł: B.K.
- **Temperatury w stopniach Celsjusza, Fahrenheita lub Kelvina**: Ustawienia → Komputer i internet → **Pokaż temperatury w** (domyślnie Celsjusza; wykres temperatury raportu pozostaje w °C).
- **Skąd pochodzi odczyt** jest napisane obok niego: kliknij kafelek Procesora, Pamięci lub Karty graficznej na karcie PC, a każda wartość kończy się jej źródłem (Windows, własne narzędzie sterownika graficznego, LibreHardwareMonitor lub MSI Afterburner). Lista **Źródła** pod nimi pokazuje każde źródło, które ma wartość w danym momencie; mając dwa lub więcej, kliknij to, które kafelek powinien wyświetlać (przechowywane w ustawieniach aplikacji; **Domyślne** cofa to).

## Sprawdzenie samodzielnie

Nic tutaj nie jest ukryte ani zaciemnione: pliki w pobraniach to te same pliki, w takiej postaci. Możesz otworzyć .exe za pomocą 7-Zip, lub uruchomić AppImage z `--appimage-extract`, i porównać.

- **Kod** znajduje się w `desktop/` (sama aplikacja), `web/` (ekrany), `desktop/win-reader.js` (część, która pyta Windows o listę procesów, dziennik zdarzeń i sprzęt; zobacz "Jak komunikuje się z Windowsem" powyżej) i `desktop/linux-helper.js` (to samo dla Linuksa).
- **Sprawdź sumę SHA-256 pobranego pliku.** Notatki wydawnicze zawierają listę SHA-256 każdego pliku (GitHub również pokazuje ją obok każdego pliku na stronie wydania). Na Windows, w PowerShell:

  ```
  Get-FileHash .\aGoldenDiagnose.exe -Algorithm SHA256
  ```

Na Linuksie: `sha256sum aGoldenDiagnose.AppImage`. Oba wyniki muszą być identyczne.
- **Pobrane pliki są tworzone tutaj, w sposób otwarty.** Każda wersja jest tworzona przez maszyny GitHub na podstawie kodu w tym repozytorium: zobacz zakładkę **Actions**. Informacje o wydaniu zawierają sumę SHA-256 każdego pliku i link do uruchomienia, które go zbudowało. Każde wydanie jest początkowo tworzone jako **wersja robocza**: jej pliki są skanowane i testowane, a dopiero potem publikowane ręcznie. Funkcja sprawdzania aktualizacji w aplikacji widzi tylko opublikowane wersje.
- **Każde pobranie zawiera podpisany certyfikat.** GitHub podpisuje rekord wskazujący, które uruchomienie budowania, z którego commitu tego repozytorium, wygenerowało każdy plik. Za pomocą [narzędzia wiersza poleceń GitHub](https://cli.github.com) możesz samodzielnie sprawdzić pobrany plik:

  ```
  gh attestation verify aGoldenDiagnose.exe -R SirGoldenTaco/agoldendiagnose-app
  ```

- **Pliki wykonywalne:** Upewnij się, że używasz pliku `aGoldenDiagnose.exe` (Windows), pliku `aGoldenDiagnose.AppImage` (Linux) lub pliku `aGoldenDiagnose-windows.zip` (Windows). Jeśli plik został zmieniony po zbudowaniu, sprawdzenie się nie powiedzie.
- **Skanowanie antywirusowe:** gdy notatki do wydania zawierają linki do VirusTotal, `aGoldenDiagnose.exe`, AppImage i `aGoldenDiagnose-windows.zip` zostały tam wysłane zaraz po zbudowaniu, a linki pokazują, co o nich myślą około 70 silników antywirusowych.
- **Brak serwera logów, brak ukrytego przesyłania.** Logi aplikacji pozostają na Twoim komputerze. Jedynymi miejscami, z którymi się łączy, są te wymienione powyżej, w sekcji "Co wysyła przez Internet".
- **Skompiluj samodzielnie na Windows,** używając Node.js 22:

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Wynikiem jest `desktop\dist\aGoldenDiagnose.exe`.
- **Skompiluj samodzielnie na Linuxie,** używając Node.js 22:

  ```
  cd desktop
  cp -r ../web web
  mkdir -p native
  npm install
  npm run dist:linux
  ```

Wynik to `desktop/dist/aGoldenDiagnose.AppImage`.

## Removing it

**Windows:** najprostszym sposobem jest **Ustawienia → Strefa zagrożeń → Odinstaluj**: przywraca **Naprawy, które możesz cofnąć**, usuwa aplikację z uruchamiania wraz z Windowsem i menu Start, usuwa jej ustawienia w `C:\Users\<you>\aGolden\aGoldenDiagnose`, a następnie informuje, gdzie znajduje się `aGoldenDiagnose.exe`, aby można go było usunąć. Twoje raporty (folder `Files`) pozostają, chyba że zaznaczysz **Usuń również moje zapisane pliki** w wyskakującym oknie; folder, który sam wybrałeś na raporty, zawsze pozostaje. Ręcznie: najpierw wyłącz naprawy (**Cofnij** w raporcie lub usuń wartości wymienione powyżej w **Naprawy, które możesz cofnąć**), wyłącz **Uruchamiaj z Windowsem** i **Utrzymuj działanie**, jeśli są włączone, zamknij aplikację (kliknij prawym przyciskiem myszy ikonę obok zegara → Zamknij), a następnie usuń `aGoldenDiagnose.exe` i `C:\Users\<you>\aGolden\aGoldenDiagnose` (lub odinstaluj z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)).

**Linux:** **Ustawienia → Strefa zagrożeń → Odinstaluj** usuwa ustawienia w `~/aGolden/aGoldenDiagnose` oraz wpisy autostartu i menu, a także informuje, gdzie znajduje się AppImage; Twoje raporty pozostają, chyba że zaznaczysz pole wyboru. Ręcznie: wyłącz **Uruchamiaj przy logowaniu**, **Utrzymuj działanie** i **Pokaż w menu aplikacji**, jeśli wcześniej je włączyłeś, usuń opcję uruchamiania z gier w Steam, jeśli z niej korzystałeś, zamknij aplikację z ikony w zasobniku systemowym, usuń AppImage i `~/aGolden/aGoldenDiagnose` (oraz `~/.local/share/aGoldenDiagnose/agd-run.sh`, jeśli pozostał z wcześniejszej wersji).

## Uwagi

- **Brak synchronizacji w tej wersji.** Ta wersja nie ma synchronizacji i nie ma możliwości zalogowania się do serwera synchronizacji. Wersje do 1.118 zawierały błędnie przełącznik **Użyj Claude przez mój serwer synchronizacji** w Ustawieniach; tutaj nigdy nic nie działało (nic nie było wysyłane), a ta strona błędnie opisywała synchronizację do 1 grudnia 2026 roku.
- Windows 10 i 11, 64-bit. Linux, 64-bit, z systemd (większość dystrybucji) do odczytu logów systemowych.
- Odczyty temperatury i poboru mocy karty graficznej wymagają karty NVIDIA w Windows, lub działającego MSI Afterburner z włączonym przełącznikiem (dowolna karta); na Linuxie działają również na kartach AMD. Reszta działa na dowolnej.
- Ukrywanie nazw podczas eksportu zastępuje Twoją nazwę użytkownika, nazwę folderu domowego i nazwę komputera wszędzie tam, gdzie się pojawiają (nazwy krótsze niż 3 litery pozostawiane są bez zmian, ponieważ mogłyby pasować do zwykłych słów). Inne rzeczy, które gra zapisuje w swoich własnych logach, takie jak nazwa gracza w grze, pozostają bez zmian: przejrzyj .zip przed wysłaniem, jeśli to ma znaczenie.
- Ikona w zasobniku systemowym na Linuxie wymaga pulpitu, który wyświetla ikony w zasobniku (KDE, Cinnamon, Xfce to robią; GNOME wymaga rozszerzenia AppIndicator).
- **Steam Deck:** używaj go w Trybie Pulpitu. W Trybie Gry nie ma zasobnika i okna do przełączania; opcja uruchamiania Steam nadal rejestruje każde uruchomienie, a raport jest tworzony następnym razem, gdy otworzysz aplikację w Trybie Pulpitu.
- **Steam zainstalowany jako Flatpak:** Steam nie może zobaczyć skryptu opcji uruchamiania, dopóki nie zezwolisz na to raz: `flatpak override --user --filesystem=xdg-data/aGoldenDiagnose com.valvesoftware.Steam`.
- Wykorzystanie grafiki w grach: karty NVIDIA przez `nvidia-smi`; karty AMD i Intel przez własne liczniki programowe jądra (nie potrzeba dodatkowego narzędzia).
- To projekt hobbystyczny, dostarczany taki, jaki jest, bez gwarancji. Nie jest powiązany z żadnym producentem gier, launchera ani sprzętu.
- Znalazłeś problem? Otwórz zgłoszenie w tym repozytorium (formularz przypomina o niepodawaniu danych osobowych). Znalazłeś lukę w zabezpieczeniach? Zgłoś ją prywatnie, zgodnie z wyjaśnieniami w [SECURITY.md](.github/SECURITY.md).

## Co się zmieniło

Każda wersja i wszystkie wprowadzone w niej zmiany znajdują się w [changelogu](CHANGELOG.md). Każda wersja zawiera również listę zmienionych plików i linki do dokładnych różnic.

## Licencja

MIT: zobacz [LICENSE](LICENSE).
