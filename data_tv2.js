
SEC({ id:'tv-vsetup', prog:'tv', title:'Topaz Video: Video Setup — rozdzielczość wyjścia i typ wideo',
 intro:'Dwie podstawowe decyzje według dokumentacji: Output Resolution i Video Type. Zrzut pochodzi z dokumentacji (starszy układ, zawartość listy taka sama jak w opisie).',
 img:{src:'img/tv_vsetup.jpg', w:1600, h:1493, kind:'real', credit:TVC},
 items:[
 H('tv-vs-res','Output resolution (lista rozwijana)','Ustawienia wideo',[21,8,21,7],'Wybierasz końcowy rozmiar filmu. Lista na zrzucie: Original, 2x Upscale, 4x Upscale, 640×480 (SD NTSC), 768×576 (SD PAL), 1280×720 (HD), 1920×1080 (FHD), 3840×2160 (4K), 7680×4320 (8K) i na dole Custom resolution. Jeśli plik ma niekwadratowe piksele, dokumentacja podaje dodatkowe pytanie: zostawić oryginalny typ piksela czy zamienić na kwadratowy.','Zawsze.','VHS PAL w 4:3: wyjście oryginalne (1×) lub Custom 960×720; dla niekwadratowych pikseli wybierz kwadratowe (poprawna geometria na TV).','rozdzielczość wyjścia output resolution kwadratowe piksele pal 720p'),
 H('tv-vs-list','Lista rozdzielczości','Ustawienia wideo',[59,14.5,38,38],'Rozwinięta lista: Original, 2x Upscale, 4x Upscale oraz stałe rozmiary od 640×480 do 7680×4320; na dole Custom resolution (poza ramką).','Gdy wybierasz stały rozmiar.','','lista rozdzielczości 768x576 1280x720 custom',true),
 H('tv-vs-pal','768×576 (SD PAL)','Ustawienia wideo',[59.5,31,36,5],'Rozmiar PAL z kwadratowymi pikselami (4:3). Bez skalowania w górę: „czysty PAL”.','Gdy chcesz tylko deinterlacing i czyszczenie bez powiększania.','To mój pierwszy wybór dla autentycznego wyglądu VHS.','768x576 pal sd czysty',true),
 H('tv-vs-720','1280×720 (HD)','Ustawienia wideo',[59.5,36,36,5],'Rozmiar 16:9. Dla materiału 4:3 źródło zostanie dopasowane do tego kadru (sprawdź w podglądzie, czy są pasy po bokach, a nie rozciągnięcie).','Gdy chcesz od razu dostać plik 720p.','Lepiej wybierz Custom 960×720 i dodaj pasy w Premiere.','1280x720 hd 720p',true),
 H('tv-vs-type','Video type','Ustawienia wideo',[21,15.5,21,7],'Progressive / Interlaced / Interlaced Progressive. Zmiana filtruje listę modeli.','Zaraz po rozdzielczości.','Interlaced dla surowego materiału z kasety.','video type przeplot interlaced progressive'),
 H('tv-vs-typelist','Lista typów wideo','Ustawienia wideo',[58.5,67,38,22],'Rozwinięta lista trzech typów wraz z opisem.','','','typy wideo lista interlaced',true)
 ]});

SEC({ id:'tv-models', prog:'tv', title:'Topaz Video: modele AI (widok ikon)',
 intro:'Ikony modeli dla typu Progressive w dokumentacji. Wybrany model ma biały kontur. Poniżej są też modele i warianty bez własnych ikon (tylko opis).',
 img:{src:'img/tv_models.jpg', w:1600, h:1868, kind:'real', maxw:700, credit:TVC},
 items:[
 H('tv-mo-sl','Starlight','Modele',[4.5,26,19.5,22],'Pierwszy model dyfuzyjny Topaz (dawniej Project Starlight, dziś „Precise”). Działa głównie w chmurze.','Raczej nie do wiernej odnowy domowych kaset.','','starlight chmura',true),
 H('tv-mo-slsharp','Starlight Sharp','Modele',[29,26,19.5,22],'Wariant rodziny Starlight; według dokumentacji ograniczony do wyjścia maks. 1080p (bez 4K).','','','starlight sharp',true),
 H('tv-mo-proteus','Proteus','Modele',[53.5,26,19.5,22],'Ogólny, dostrajalny model; dobry na szum w materiale niskiej i średniej jakości. Wariant Proteus Natural: bez ustawień, łagodniejszy, nie przeostrza, redukuje halo i aliasing, dobry do łączenia z drugim enhancementem; wymaga macOS 15 lub nowszego na Macu.','Dla VHS po deinterlacingu lub z typem Interlaced.','Proteus (Dynamic, łagodnie) albo Proteus Natural, jeśli zależy Ci na naturalnym obrazie bez przeostrzenia.','proteus natural model szum halo'),
 H('tv-mo-iris','Iris','Modele',[78,26,19.5,22],'Redukcja szumu i artefaktów, znana z poprawy twarzy; najlepsza dla interlaced, mocno skompresowanego, zaszumionego lub zdegradowanego materiału. W trybie ręcznym zwracaj uwagę na Improve detail (wrażliwy suwak). Może być drugim enhancementem.','Gdy twarze są rozmyte.','Iris MQ lub LQ, wyjście 1×.','iris twarze lq mq'),
 H('tv-mo-nyx','Nyx','Modele',[4.5,51,19.5,22],'Denoise z zachowaniem detali (tryb 1× lub 2×). Dokumentacja: przydatny także dla starego filmu, VHS, VHS-C, miniDV; ma Dehalo w trybie ręcznym; często łączony z Iris jako drugim enhancementem.','Przy mocnym szumie.','Nyx 1× jako drugi krok po Dione.','nyx denoise vhs dehalo'),
 H('tv-mo-rhea','Rhea','Modele',[29,51,19.5,22],'Model do skalowania 4× z delikatnymi detalami; Rhea XL jest wymagający i „kapryśny”.','Raczej do materiału wysokiej jakości.','Nie dla VHS.','rhea 4x xl'),
 H('tv-mo-artemis','Artemis','Modele',[53.5,51,19.5,22],'Ogólny, zrównoważony model; warianty: High Quality, Medium Quality, Low Quality, Medium Halo, Strong Halo, Aliasing/Moire. LQ ma najsilniejszą redukcję szumu i wyostrzenie.','Gdy halo jest głównym problemem.','Medium Halo, jeśli Dione zostawia obwódki.','artemis halo aliasing moire warianty'),
 H('tv-mo-gaia','Gaia','Modele',[78,51,19.5,22],'Gaia HQ: dopracowanie już dobrej jakości, także CG; Gaia CG: animacje; Gaia 2: animacja klatka po klatce, bez ustawień.','Do animacji.','Nie dla VHS.','gaia hq cg 2 animacja'),
 H('tv-mo-theia','Theia','Modele',[4.5,76,19.5,22],'Dodaje detal i ostrość: tryby Fine Tune Fidelity (spójny detal, mniej artefaktów) i Fine Tune Detail (detal w każdej klatce, mogą być niespójne).','Do miękkiego materiału o dobrej jakości.','Dla VHS: ostrożnie, najlepiej Fidelity.','theia fidelity detail'),
 H('tv-mo-list','Przełącznik List view','Modele',[76,15.5,20,4],'Zmienia ikony w rozwijaną listę nazw z opisami. Powrót do ikon — w Preferences.','Gdy ikony zajmują za dużo miejsca.','','list view widok listy',true),
 H('tv-mo-type','Video type (u góry zrzutu)','Modele',[51,3.5,44,6.5],'Wybór typu; lista modeli zmienia się razem z nim.','','','video type lista modeli',true),
 H('tv-mo-dione','Dione DV / Dione TV / Dione Dehalo (tylko Interlaced)','Modele',null,'Trzy modele deinterlacingu. DV: cyfrowe DV, DVCPRO, DVCAM, 720i, 1080i. TV: analogowe nagrania z telewizorów, kamer, DVD i SD (480i, 576i) — ma dodatkowe odhalowanie i lekko rozjaśnia cienie. Dehalo: wariant TV wyspecjalizowany w obwódkach i prążkach. Poza kolejnością pól i Add noise nie mają ustawień. Dokumentacja zachęca przepuścić materiał przez wszystkie trzy i porównać.','Dla każdej kasety VHS/Video8/Hi8 z przeplotem.','Zacznij od Dione TV; jeśli widać obwódki wokół ludzi — Dione Dehalo.','dione dv tv dehalo deinterlace przeplot'),
 H('tv-mo-robust','Dione Robust i Dione Robust DeHalo (tylko Interlaced Progressive)','Modele',null,'Agresywniejszy deinterlacing dla materiału, który został wcześniej zamieniony na progresywny z zachowaniem „zapieczonych” pól. Najlepiej na 480i, 576i, 720i, 1080i. Gdy wynik nie jest dobry, dokumentacja radzi spróbować zwykłych modeli Dione z typem Interlaced.','Gdy plik po przechwyceniu wygląda jak „grzebień” mimo oznaczenia progresywne.','','dione robust interlaced progressive grzebień'),
 H('tv-mo-nyxvar','Nyx, Nyx Fast, Nyx XL','Modele',null,'Nyx: denoise z detalem; Nyx XL: bardziej wyostrza i odszumia, powolny, bez ustawień, nie powiększa (działa w rozdzielczości wejścia). Dokumentacja: podgląd może trwać długo; nie zalecany z Live Preview; chmura w momencie opisu niedostępna.','Gdy komputer ma dużo mocy.','Nyx XL pomiń dla VHS (zbyt agresywny).','nyx fast xl'),
 H('tv-mo-slfam','Rodzina Starlight (Precise, Mini, Sharp, HQ, Fast 2)','Modele',null,'Modele dyfuzyjne. Według dokumentacji przy licencji osobistej wymagają chmury (Mini może działać lokalnie na Windows z kartą NVIDIA); limit 9000 klatek na zadanie w chmurze; w chmurze Starlight nie łączy się z Grain (potrzebny re-import).','Raczej nie.','Nie polecam do wiernej odnowy domowych kaset — generują nowe detale.','starlight precise mini sharp hq fast chmura nvidia')
 ]});

SEC({ id:'tv-interlaced', prog:'tv', title:'Topaz Video: deinterlacing — typ Interlaced',
 intro:'Najważniejsza sekcja dla kaset VHS i kamer analogowych. Zrzut z dokumentacji. Dione modele deinterlacują i skalują jednym modelem; każdy ma wybór kolejności pól i Add noise.',
 img:{src:'img/tv_interlaced.jpg', w:1600, h:2158, kind:'real', maxw:560, credit:TVC},
 items:[
 H('tv-il-seg','Przełącznik typu: Progressive | Interlaced | Interlaced Progressive','Przeplot',[10,2,85,10],'Zaznaczone jest Interlaced. Program zaoferuje modele deinterlacujące.','Dla kaset VHS z przeplotem.','Interlaced.','przeplot interlaced typ wideo'),
 H('tv-il-dv','Dione DV','Przeplot',[10,23,85,6],'Dla cyfrowych kamer (DV, DVCAM, DVCPRO, 1080i).','Dla kamer miniDV.','','dione dv minidv'),
 H('tv-il-tv','Dione TV','Przeplot',[10,29,85,6],'Dla analogowych nagrań starszych kamer i telewizji (576i); z dodatkowym odhalowaniem.','Dla VHS, VHS-C, Video8, Hi8.','Mój pierwszy wybór dla Twoich kaset.','dione tv vhs analog 576i'),
 H('tv-il-dehalo','Dione Dehalo','Przeplot',[10,35.5,85,6],'Wariant TV wyspecjalizowany w obwódkach (halo) i prążkach.','Gdy ludzie mają jasne obwódki.','Przy pasku halo wypróbuj ten zamiast TV.','dione dehalo halo'),
 H('tv-il-iris','Iris LQ / Iris MQ','Przeplot',[10,42,85,12],'Deinterlacing + poprawa twarzy i artefaktów; z ustawieniami ręcznymi.','Gdy chcesz więcej poprawy twarzy.','Iris MQ; w ręcznym trybie nie przesadzaj z Improve detail.','iris lq mq twarze deinterlace'),
 H('tv-il-proteus','Proteus','Przeplot',[10,54,85,5],'Deinterlacing + redukcja szumu; z dostrajaniem.','Gdy chcesz silniejszy denoise.','Dynamic z łagodnymi wartościami.','proteus deinterlace szum'),
 H('tv-il-noise','Add noise','Przeplot',[10,62,85,5],'Dodaje szum, żeby przełamać „plastikowość”.','Gdy twarze są gładkie jak wosk.','0–3.','add noise szum plastik'),
 H('tv-il-field','Field order (kolejność pól)','Przeplot',[10,69,85,6],'Wybór: Auto-Detect, Top field first, Bottom field first. Zła kolejność daje drgające, „szarpane” ruchy.','Na początku testu.','Auto-Detect; jeśli ruch drga w tył i w przód, spróbuj ręcznie drugą opcję. Dla DV zwykle Bottom field first (z praktyki, nie z dokumentacji).','field order kolejność pól top bottom auto detect drżenie'),
 H('tv-il-list','Lista opcji pól','Przeplot',[40,77,57,20],'Rozwinięta lista Auto-Detect / Top / Bottom.','','','field order lista',true)
 ]});

SEC({ id:'tv-interlprog', prog:'tv', title:'Topaz Video: typ Interlaced Progressive',
 intro:'Dla plików, które zostały wcześniej zamienione na progresywne bez deinterlacingu (pola „zapieczone” w klatkach), np. po złym eksporcie.',
 img:{src:'img/tv_interlprog.jpg', w:1600, h:1325, kind:'real', maxw:600, credit:TVC},
 items:[
 H('tv-ip-seg','Przełącznik typu (Interlaced Progressive zaznaczone)','Przeplot',[5,10,90,12],'Trzeci typ wideo.','Tylko gdy widzisz „grzebień” w pliku oznaczonym jako progresywny.','','interlaced progressive typ',true),
 H('tv-ip-dr','Dione Robust','Przeplot',[6,41,90,10],'Agresywny deinterlacing dla zapieczonych pól.','','','dione robust'),
 H('tv-ip-drd','Dione Robust Dehalo','Przeplot',[6,51.5,90,10],'To samo z odhalowaniem.','','','dione robust dehalo'),
 H('tv-ip-iris','Iris LQ / MQ','Przeplot',[6,62,90,20],'Działa tak samo jak w typach Interlaced i Progressive; ma dodatkowe ustawienia ręczne.','','','iris'),
 H('tv-ip-proteus','Proteus','Przeplot',[6,83,90,10],'Jak wyżej; po drobnym dostrojeniu może być dobrym narzędziem do starego materiału.','','','proteus')
 ]});

SEC({ id:'tv-stab', prog:'tv', title:'Topaz Video: panel Stabilization',
 intro:'Zrzut z dokumentacji (fragment panelu po prawej). Szczegółowy przepis bez „galarety” znajdziesz w zakładce „Stabilizacja bez galarety”.',
 img:{src:'img/tv_stab.jpg', w:1600, h:869, kind:'real', credit:TVC},
 items:[
 H('tv-st-head','Stabilization (włącznik)','Stabilizacja Topaz',[86.5,38.5,13,3.5],'Włącza stabilizację. Według dokumentacji model stabilizuje obraz, przesuwając i obracając oryginalne klatki; wejście i wyjście nie zgadzają się piksel do piksela. Nie ma podglądu na żywo (live render); stabilizacji nie da się wstrzymać i wznowić.','Po deinterlacingu, przy drżącym obrazie.','Najpierw deinterlace (osobne przejście), potem stabilizacja.','stabilizacja włącznik drżenie'),
 H('tv-st-method','Method (Full-Frame / Auto-Crop)','Stabilizacja Topaz',[87,41.2,12,3.4],'Full Frame: wypełnia puste krawędzie interpolacją i uczeniem głębokim, zachowuje rozdzielczość, ale krawędzie mogą być rozmyte. Auto-Crop: przycina puste krawędzie — obraz zawsze ostry, ale mniejszy kadr.','Auto-Crop dla stałej ostrości; Full Frame, gdy nie możesz tracić kadru.','Auto-Crop (dokumentacja nazywa go zalecanym dla większości potrzeb).','stabilizacja full frame auto crop przycięcie',false),
 H('tv-st-strength','Strength (siła; na zrzucie 100 jako przykład)','Stabilizacja Topaz',[87,44.5,12.5,3.2],'Im wyższa, tym stabilniej, ale więcej artefaktów (Full Frame) lub bardziej przycięty kadr (Auto-Crop).','Gdy drżenie jest słabe: niska siła.','Zacznij nisko (ok. 20–30%) i zwiększaj tylko tyle, ile trzeba. To moja propozycja startowa, nie wartość z dokumentacji.','strength siła stabilizacji galareta',true),
 H('tv-st-rs','Rolling shutter: Apply correction (pole wyboru)','Stabilizacja Topaz',[87,47.5,12.5,3.2],'Zmniejsza falowe zniekształcenie (wobble), gdy kamera szybko się porusza. To funkcja, która ingeruje w geometrię obrazu.','Tylko gdy widzisz „skośne” pionowe linie przy szybkim ruchu — kamery CMOS, nie VHS/CCD.','Off dla kamer analogowych z matrycą CCD i dla VHS (z praktyki, nie z dokumentacji).','rolling shutter falowanie galareta jelly'),
 H('tv-st-jitter','Jittery motion: Apply correction (pole wyboru)','Stabilizacja Topaz',[87,50.8,12.5,3.2],'Przełącznik korygujący zniekształcenia paralaksy i przechył, uruchamiając Chronos Fast w każdym dodatkowym przejściu. Dodatkowe przejścia znacząco wydłużają czas.','Gdy zostaje szarpany ruch po podstawowej stabilizacji.','Off na początku; potem 1 przejście.','jittery motion paralaksa chronos'),
 H('tv-st-passes','# of passes (liczba przejść)','Stabilizacja Topaz',[87,54.2,12.5,3.2],'Liczba przejść interpolacji (dotyczy Reduce jittery motion). Każde przejście znacząco zwiększa czas.','Rzadko.','1.','passes przejścia liczba'),
 H('tv-st-hint','Ostrzeżenia pod ustawieniami','Stabilizacja Topaz',[86.5,57,13,9],'Tekst w programie: „Każde dodatkowe przejście uruchamia Chronos Fast i znacząco zwiększa czas”; „po stabilizacji wejście i wyjście nie będą zgodne piksel do piksela”; „stabilizacja nie ma podglądu na żywo”.','',' ','ostrzeżenia czas podgląd',true),
 H('tv-st-tabs','Zakładki: Original i „Stabilization Full-Frame”','Stabilizacja Topaz',[0.5,8,12,2.5],'Na zrzucie podgląd stabilizacji w drugiej zakładce do porównania z oryginałem.','','','zakładki porównanie stabilizacja',true)
 ]});

SEC({ id:'tv-fi', prog:'tv', title:'Topaz Video: Frame Interpolation (klatkaż i zwolnienie)',
 intro:'Zmienia liczbę klatek na sekundę lub zwalnia film. Dla VHS PAL (25 kl/s) zwykle NIE jest potrzebne; dokumentacja ostrzega, że interpolacja usuwa dźwięk z filmu, a przy szybkich zmianach między klatkami nie wymyśli ruchu.',
 img:{src:'img/tv_fi.jpg', w:1600, h:855, kind:'real', credit:TVC},
 items:[
 H('tv-fi-head','Frame Interpolation (włącznik)','Interpolacja klatek',[2,6,94,14],'Włącza zmianę klatkażu lub zwolnienie. Interpolacja dotyczy tylko obrazu; dźwięk nie jest modyfikowany i zostaje usunięty z filmu.','Do zwolnień i konwersji klatkażu.','Off dla zwykłych filmów rodzinnych 25 kl/s.','interpolacja klatek frame interpolation klatkaż'),
 H('tv-fi-rate','Frame rate','Interpolacja klatek',[5,36,90,22],'Lista klatkażu (PAL: 25 kl/s, NTSC 29,97, kino 24 itd.) lub własna wartość wpisana ręcznie. Ograniczenie zależy od kodeka.','Gdy zmieniasz klatkaż.','Zostaw 25 kl/s.','frame rate klatkaż 25 pal fps'),
 H('tv-fi-slow','Slow motion i opcje','Interpolacja klatek',[5,64,90,28],'Współczynnik zwolnienia (lub None). Replace Duplicate Frames zamienia powielone klatki na interpolowane, Sensitivity określa próg wykrywania powtórzeń.','Do zwolnień i usuwania powielonych klatek.','None; Replace Duplicate Frames tylko jeśli przechwytywanie zrobiło powielone klatki.','slow motion zwolnienie replace duplicate frames sensitivity'),
 H('tv-fi-models','Modele: Apollo, Apollo Fast, Chronos, Chronos Fast, Aion','Interpolacja klatek',null,'Apollo: nieliniowy ruch i lekko nieostre wejście; dokładnie 2×, 4×, 8×; szybszy od Chronos. Apollo Fast: szybszy, przy dużym ruchu gorszy; do konwersji niecałkowitych (np. 24→29,97 lub 60). Chronos: ogólny, FPS i zwolnienie do ok. 4×. Chronos Fast: szybki ruch i duże zmiany między klatkami. Aion: najdokładniejszy i najcięższy, duże ruchy w całym kadrze.','Tylko gdy świadomie zmieniasz klatkaż.','','apollo chronos aion model interpolacja')
 ]});

SEC({ id:'tv-deblur', prog:'tv', title:'Topaz Video: Motion Deblur (Themis)',
 intro:'Zmniejsza rozmycie ruchu od szybkiego ruchu kamery lub obiektu. Model Themis (niedostępny na macOS wg dokumentacji). Dostępny pod filtrem Stabilization.',
 img:{src:'img/tv_deblur.jpg', w:1600, h:463, kind:'real', credit:TVC},
 items:[
 H('tv-db-toggle','Motion Deblur (włącznik)','Motion Deblur',[3,10,92,22],'Włącza usuwanie rozmycia ruchu; efekt jest widoczny od razu.','Dla klatek rozmazanych szybkim panoramowaniem.','Off, chyba że rozmycie od ruchu psuje cały fragment.','motion deblur rozmycie ruchu themis'),
 H('tv-db-model','Model Themis','Motion Deblur',[38,58,58,30],'Usuwa rozmycie spowodowane panoramowaniem, obrotem lub zoomem, zamiast zwiększać kontrast krawędzi.','','Zastosuj ostrożnie: na VHS może uwydatnić szum i halo.','themis model deblur',true)
 ]});

SEC({ id:'tv-grain', prog:'tv', title:'Topaz Video: Grain (ziarno) i Denoise',
 intro:'Od wersji 1.8.0 ziarno jest osobnym filtrem. Grain „samo” nie jest wspierane w chmurze. Poniżej też filtr Denoise.',
 img:{src:'img/tv_grain.jpg', w:1600, h:1395, kind:'real', maxw:620, credit:TVC},
 items:[
 H('tv-gr-toggle','Grain (włącznik)','Ziarno',[5,22,92,10],'Włącza ziarno filmowe; dobrze łączy się z poprawą AI, bo maskuje wygładzone tekstury i banding.','Gdy wynik jest „plastikowy”.','Off albo bardzo delikatnie.','grain ziarno włącznik'),
 H('tv-gr-type','Grain type','Ziarno',[50,39.5,47,11],'Gaussian (kolorowe RGB), Silver Rich (organiczne jak klisza), Grey (szare).','','Gaussian, bardzo słabe.','typ ziarna gaussian silver grey'),
 H('tv-gr-amount','Amount','Ziarno',[5,55.5,90,8],'Ilość ziarna (wg dokumentacji: „quantity”).','','Niska.','ziarno amount ilość'),
 H('tv-gr-size','Size','Ziarno',[5,70.5,90,8],'Rozmiar ziarna.','','Małe.','ziarno size rozmiar'),
 H('tv-gr-density','Density','Ziarno',[5,85,90,8],'Gęstość/siła ziarna.','','Niska.','ziarno density gęstość siła'),
 H('tv-gr-denoise','Denoise (osobny filtr)','Ziarno',[5,5,92,8],'Filtr Denoise (Nyx High-Fidelity) tylko usuwa ziarno z materiału wysokiej jakości — nie skaluje i nie wyostrza; bez ustawień. Opcja „Extract noise on export” zapisuje mapę szumu jako sekwencję TIFF.','Do czystych plików filmowych; VHS ma za dużo zniekształceń.','Off dla VHS.','denoise odszumianie nyx high fidelity',true)
 ]});

SEC({ id:'tv-more', prog:'tv', title:'Topaz Video: pozostałe funkcje (SDR→HDR, drugi enhancement, chmura, wersje modeli)',
 intro:'Funkcje bez zrzutu w tym poradniku, opisane według dokumentacji.',
 img:null,
 items:[
 H('tv-mr-hdr','SDR to HDR (Hyperion, Hyperion 2/2.5)','Inne funkcje',null,'Zamienia obraz SDR w HDR, zwiększając zakres jasności. Do oglądania potrzebny jest ekran HDR; na zwykłym ekranie wartości mogą być spłaszczone lub przycięte. Niedostępne we wtyczkach do After Effects i DaVinci Resolve.','Nie dla domowych VHS.','Off.','sdr hdr hyperion'),
 H('tv-mr-second','Second Pass Enhancement (drugi enhancement)','Inne funkcje',null,'Drugi filtr po pierwszym. Domyślnie wyłączony (Preferences > Advanced > Features). Dokumentacja podaje przykłady: deinterlace (Iris/Dione) potem Nyx lub Proteus. Jest też opcjonalny przełącznik Intermediate Resolution (1×, 2×, 4×, tryb Auto = 2×). Można też wyrenderować pierwszy etap i zaimportować go ponownie.','Gdy jeden model nie daje efektu.','Dione TV w 1×, potem delikatny Proteus 1×. Test krótkiego fragmentu.','second enhancement drugi etap intermediate resolution'),
 H('tv-mr-prev','Previous model versions','Inne funkcje',null,'Preferences > Advanced > Features: „Enable previous model” udostępnia starsze wersje modeli; dokumentacja nie zaleca, bo nie są wspierane.','','Off.','poprzednie wersje modeli previous model'),
 H('tv-mr-cloud','Cloud rendering','Inne funkcje',null,'Renderowanie w chmurze za kredyty. Niektóre modele (np. Starlight) są tylko chmurowe i mają małą ikonę chmury; limity klatek i rozdzielczości zależą od modelu.','Gdy komputer jest za wolny.','','chmura cloud kredyty'),
 H('tv-mr-enc','Custom encoder options','Inne funkcje',null,'Zaawansowane, własne opcje kodera (ffmpeg). Szczegóły w dokumentacji Topaz „Custom Encoder Options”.','Zwykle niepotrzebne.','','custom encoder opcje ffmpeg',true),
 H('tv-mr-import','Import: formaty i sekwencje obrazów','Inne funkcje',null,'Obsługiwane m.in. .avi, .dv, .mov, .mp4, .mpg, .mpeg, .mkv, .mts, .m2ts, .mxf, .vob, .wmv, .ts. Sekwencje obrazów: PNG, TIFF, JPEG (min. 5 kolejnych klatek w jednym folderze). W oknie wyboru plików zmień „Video Files” na „Image Sequences”.','Przy wczytywaniu kaset.','Plik z przechwytywania AVI lub MPEG-2 (DVD .vob) wczytuj bez wcześniejszej obróbki.','import formaty avi vob dv mpg sekwencja obrazów'),
 H('tv-mr-lib','Start from Scratch / Preset (okno po imporcie)','Inne funkcje',null,'Po imporcie program pyta, czy zacząć od zera, czy od presetu. „Don’t Show Again” wyłącza okno.','','Start from Scratch.','start from scratch preset okno po imporcie')
 ]});

SEC({ id:'tv-codec', prog:'tv', title:'Topaz Video: Codec settings (eksport)',
 intro:'Zakładka Codec settings obok Adjustments. Zrzut z dokumentacji. Poniżej opisy według dokumentacji i moje propozycje dla plików do ok. 195 MB.',
 img:{src:'img/tv_codec.jpg', w:1600, h:2449, kind:'real', maxw:560, credit:TVC},
 items:[
 H('tv-cd-tabs','Zakładki Adjustments / Codec settings','Kodek',[20,11,75,5],'Przełączanie między filtrami a ustawieniami eksportu.','Przed eksportem.','','zakładki codec settings adjustments',true),
 H('tv-cd-type','Output type (rodzaj wyjścia)','Kodek',[53,24.5,45,5.5],'Wideo lub sekwencja obrazów.','','Wideo.','output type wideo sekwencja obrazów'),
 H('tv-cd-codec','Encoder (kodek)','Kodek',[53,31,45,5],'Dokumentacja wymienia m.in. ProRes (422 Proxy/LT/Standard/HQ; 4444 XQ tylko Mac), H264 High, H265 High (Windows), H265 Main/Main10, VP9, DNxHR (Windows), AV1 (Windows), FFV1, TIFF, PNG, JPEG, EXR/DPX (Pro). Zazwyczaj Dynamic mode, High lub Medium, zanim sięgniesz po stały bitrate.','Zawsze.','Do pliku końcowego: H264 High. Jeśli potem montujesz w Premiere i masz dysk: ProRes 422 HQ (bez strat jakości, duże pliki) lub DNxHR na Windows.','kodek encoder h264 h265 prores dnxhr eksport'),
 H('tv-cd-profile','Profile','Kodek',[53,37.2,45,5],'Profil kodeka (dostępne zależnie od kodeka).','','Domyślny.','profile profil kodek',true),
 H('tv-cd-gpu','Video encoding GPU','Kodek',[53,43.5,45,5],'Wybór karty graficznej używanej do kodowania.','','Auto/Twoja karta.','gpu karta graficzna enkoder',true),
 H('tv-cd-rate','Rate control (Dynamic / Constant) i Quality level / Bitrate','Kodek',[53,49.5,45,12],'Dynamic dopasowuje bitrate do złożoności sceny; Constant ustala stały bitrate. Wyższy bitrate = większy plik.','Do ograniczenia rozmiaru.','Dynamic; poziom Medium lub High. Przy limicie 195 MB sprawdź rozmiar po eksporcie.','bitrate dynamic constant jakość rozmiar pliku 195 mb'),
 H('tv-cd-audio','Audio mode (Copy / Convert / None)','Kodek',[53,62,45,5],'Domyślnie Copy (kopiuje dźwięk bez zmian). Convert, gdy format wymaga; None usuwa dźwięk.','Zawsze.','Copy. Pamiętaj: Frame Interpolation usuwa dźwięk z pliku.','audio copy convert none dźwięk'),
 H('tv-cd-cont','Container (kontener)','Kodek',[53,68.2,45,5],'Format pliku (np. MP4, MOV, MKV…) zależny od kodeka.','','MP4 dla H264.','container kontener mp4 mov mkv'),
 H('tv-cd-lut','Apply LUT','Kodek',[53,74.5,45,5.5],'Nakładanie tablicy kolorów LUT do wyniku.','','Off (kolor zostaw na Premiere).','lut kolor tablica',true)
 ]});

SEC({ id:'tv-crop', prog:'tv', title:'Topaz Video: Crop and Transform (kadrowanie i obracanie)',
 intro:'Okno otwierane przyciskiem kadrowania pod odtwarzaczem. Po „Apply Crop” nowy rozmiar jest traktowany jako oryginalny, a zapisane podglądy są kasowane.',
 img:{src:'img/tv_crop.jpg', w:1600, h:912, kind:'real', credit:TVC},
 items:[
 H('tv-cr-frame','Pole kadru (Crop Placement)','Kadrowanie',[6,0,88,86],'Siatka kadru; jeśli rozdzielczość lub proporcje są mniejsze niż źródło, możesz przesunąć kadr niebieskim krzyżykiem.','','Dla VHS: kadruj tylko, żeby ściąć brudne brzegi lub pas głowic wideo na dole.','kadr crop placement krzyżyk'),
 H('tv-cr-tools','Auto Crop, Reset, odbicia','Kadrowanie',[3,86,14,5],'Auto Crop wykrywa czarne pasy na górze i dole oraz dopasowuje kadr; Reset cofa zmiany; Horizontal/Vertical Flip odbijają obraz.','','Auto Crop przydatny przy czarnych pasach z przechwytywania.','auto crop reset flip odbicie czarne pasy',true),
 H('tv-cr-aspect','Aspect ratio','Kadrowanie',[13.5,86,7.5,5],'Wybór proporcji kadru; nie skaluje w górę, tylko przycina.','','Zostaw 4:3.','proporcje aspect ratio',true),
 H('tv-cr-size','Resolution (szerokość i wysokość)','Kadrowanie',[17.5,86,12,5],'Własny rozmiar kadru. Nie skaluje w górę, tylko przycina.','','','rozdzielczość szerokość wysokość crop',true),
 H('tv-cr-cancel','Cancel','Kadrowanie',[92,86.5,3.7,4],'Anuluje zmiany w oknie.','','','cancel anuluj'),
 H('tv-cr-apply','Apply Crop','Kadrowanie',[95.8,86.5,4.2,4],'Zatwierdza kadrowanie i transformacje.','','','apply crop zastosuj')
 ]});

SEC({ id:'tv-prefs', prog:'tv', title:'Topaz Video: Preferences (ustawienia programu)',
 intro:'Windows: File > Preferences; Mac: Topaz Video > Preferences. Cztery działy: Application, Import, Export, Advanced. Poniżej dział Application (zrzut) oraz dodatkowe zrzuty Export i Advanced.',
 img:{src:'img/tv_prefs.jpg', w:1600, h:1018, kind:'real', credit:TVC},
 items:[
 H('tv-pf-side','Lewy panel działów','Preferencje',[2,11,25,62],'Application (General, Timecode, Directories, Processing, GPU Settings), Import, Export, Advanced (Disk Space, Features).','',' ','preferences preferencje działy',true),
 H('tv-pf-prev','Default preview mode','Preferencje',[28,20,70,9],'Domyślny tryb podglądu: Single, Side by Side lub Split.','','Split.','default preview mode split single side by side'),
 H('tv-pf-zoom','Default zoom','Preferencje',[28,34,70,9],'Domyślne powiększenie podglądu.','','','default zoom powiększenie',true),
 H('tv-pf-preset','Default preset','Preferencje',[28,48,70,9],'Domyślnie None; można ustawić preset startowy (9 do wyboru).','','Własny preset VHS (gdy go zapiszesz).','default preset domyślny'),
 H('tv-pf-help','Show help prompts','Preferencje',[28,62,70,8],'Podpowiedzi z propozycjami workflow; domyślnie wyłączone.','','','help prompts podpowiedzi'),
 H('tv-pf-anon','Allow anonymous data collection','Preferencje',[28,77,70,8],'Czy program wysyła anonimowe dane o użyciu.','','Do Twojej decyzji.','anonimowe dane telemetria'),
 H('tv-pf-save','Save / Cancel','Preferencje',[85,92,14,5],'Zapis albo anulowanie zmian.','','','save cancel zapisz',true),
 H('tv-pf-other','Pozostałe opcje Application (tekst)','Preferencje',null,'Auto-Detect Proxy Settings, Start in A/B Comparison Mode, Processing Speed Display, Timecode Display Format (timecode lub numer klatki; wymaga restartu), Directories (folder tymczasowy i podglądów), GPU Settings.','','Timecode: wolę numer klatki przy dokładnym przycinaniu.','proxy a/b comparison timecode klatki katalog gpu')
 ]});

SEC({ id:'tv-prefs-exp', prog:'tv', title:'Topaz Video: Preferences > Export',
 intro:'Domyślne ustawienia eksportu. Zrzut z dokumentacji.',
 img:{src:'img/tv_prefs_exp.jpg', w:1600, h:1232, kind:'real', maxw:760, credit:TVC},
 items:[
 H('tv-pe-codec','Codec (domyślny)','Preferencje',[2,10,47,10],'Domyślny kodek eksportu.','','H264 High.','domyślny kodek h264'),
 H('tv-pe-profile','Profile','Preferencje',[51,10,47,10],'Domyślny profil kodeka.','','','domyślny profil',true),
 H('tv-pe-gpu','Video encoding GPU','Preferencje',[2,28,95,10],'Karta graficzna do kodowania.','','','gpu kodowanie',true),
 H('tv-pe-rate','Rate control mode','Preferencje',[2,44,48,10],'Dynamic lub Constant. Duży bitrate = duży plik.','','Dynamic.','rate control dynamic constant'),
 H('tv-pe-q','Quality level / Bitrate','Preferencje',[51,44,47,10],'Poziom jakości lub bitrate dla wybranego trybu.','','Medium–High.','quality level bitrate'),
 H('tv-pe-audio','Default audio settings','Preferencje',[2,60,95,10],'Copy (domyślnie), Convert lub None.','','Copy.','audio domyślne copy convert none'),
 H('tv-pe-cont','Default container','Preferencje',[2,74,95,10],'Domyślny format pliku.','','MP4.','domyślny kontener mp4'),
 H('tv-pe-other','Pozostałe opcje Export (tekst)','Preferencje',null,'Export Folder (domyślnie folder pliku wejściowego), Crash Recovery, Enable externally previewable exports (wymaga 2× miejsca), Clean-Up Preview Headers, Use Temporary Directory, a także włączanie pauzy i wznowienia eksportu (nie działa dla Starlight na Windows i dla Stabilization).','','Włącz pauzę/wznowienie, jeśli renderujesz długo.','export folder crash recovery pauza wznowienie katalog tymczasowy')
 ]});

SEC({ id:'tv-prefs-adv', prog:'tv', title:'Topaz Video: Preferences > Advanced',
 intro:'Dwa podstawowe ustawienia Advanced: miejsce na dysku i funkcje eksperymentalne. Zrzut z dokumentacji.',
 img:{src:'img/tv_prefs_adv.jpg', w:1600, h:685, kind:'real', credit:TVC},
 items:[
 H('tv-pa-disk','Critical low disk space threshold','Preferencje',[20,13,43,10],'Domyślnie 5 GB; poniżej program prosi o potwierdzenie podglądu i eksportu.','','Zostaw.','miejsce na dysku próg',true),
 H('tv-pa-second','Show second enhancement feature','Preferencje',[20,34,43,12],'Włącza „Add second enhancement” w panelu Enhancement.','Gdy chcesz łączyć dwa modele.','Włącz do testów Dione + Proteus.','drugi enhancement włącz',true),
 H('tv-pa-prev','Enable previous model versions','Preferencje',[20,56,43,10],'Udostępnia starsze wersje modeli (niezalecane — nie są wspierane).','','Off.','previous model stare wersje',true),
 H('tv-pa-cloud','Cloud processing','Preferencje',[20,70,43,10],'Opcja związana z chmurą (nazwa na zrzucie; dokładnie nie opisana w dokumentacji).','','Off.','chmura cloud processing',true),
 H('tv-pa-reset','Reset to defaults','Preferencje',[52,24,13,5],'Przywraca domyślne ustawienia.','','','reset domyślne',true),
 H('tv-pa-save','Save & restart','Preferencje',[58,89,12,8],'Zapisuje i uruchamia ponownie program.','','','save restart zapisz',true)
 ]});
