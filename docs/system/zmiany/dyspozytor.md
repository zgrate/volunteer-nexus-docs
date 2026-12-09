---
sidebar_position: 2
title: Dyspozytor
---

# Dyspozytor

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Działy i zespoły”, „Rodzaje powiadomień” oraz „Definicje i podstawowe typy zmian” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Dyspozytor to osoba, która w trakcie wydarzenia pilnuje, żeby zmiany były obsadzone, i kieruje wolontariuszy do bieżących spraw. Ta strona opisuje, co robi dyspozytor, czym jest zgłoszenie, jakie ma stany i jak łączy się z zadaniami na zmianie.

## Założenia

- Dyspozytor pracuje w trakcie wydarzenia. Zmiany planuje wcześniej operator zmian (zob. [Definicje i podstawowe typy zmian](definicje.md)).
- Dyspozytor ma dwa zakresy pracy: zmiany działu i zgłoszenia. Osobę wyznacza się do każdego z nich osobno.
- Dyspozytor działu oznacza obecność, znajduje zastępstwo i przydziela zadania na zmianach swojego działu.
- Zgłoszenie to prośba o pomoc w konkretnej sprawie: co trzeba zrobić, gdzie, ile osób jest potrzebnych i na kiedy.
- Zgłoszenie przychodzi od osoby przez bota zgłoszeń na Telegramie albo wpisuje je sam dyspozytor (zob. [Boty zgłoszeń](boty-zgloszen.md)).
- Do zgłoszenia dyspozytor przydziela osoby. Przydzielona osoba dostaje powiadomienie i widzi zgłoszenie na [ekranie Live](../na-wydarzeniu/ekran-live.md).
- Zgłoszenie zamyka dyspozytor albo system – gdy wszystkie przydzielone osoby oznaczą je jako wykonane.
- Zgłaszający dostaje wiadomość o każdym kroku: przejęciu zgłoszenia, przydzieleniu osób, wykonaniu albo odrzuceniu.
- Wydarzenie może wyłączyć pracę dyspozytorów w całości albo osobno przydzielanie zadań.

## Zakresy pracy dyspozytora

Zakresy pracy dyspozytora przedstawia tabela 1.

| Zakres | Kto wyznacza | Co robi dyspozytor |
| --- | --- | --- |
| Zmiany działu | Organizator działu, w ustawieniach działu | Oznacza obecność, znajduje zastępstwo, anuluje przydział, przydziela zadania na zmianie, pisze notatki dyspozytorskie |
| Zgłoszenia | Administrator, w ustawieniach bota zgłoszeń | Przejmuje zgłoszenia, przydziela do nich osoby, rozmawia ze zgłaszającym, zamyka zgłoszenia |

*Tabela 1. Zakresy pracy dyspozytora*

Dyspozytor działu nie musi być członkiem działu (zob. [Działy i zespoły](../organizator/dzialy-i-zespoly.md)). To samo co dyspozytor działu mogą zrobić na zmianach działu jego organizator i operator zmian.

## Praca ze zmianami działu

Dyspozytor działu widzi zmiany, na których są stanowiska jego działu: trwające, nadchodzące i niedawno zakończone. Na tych zmianach:

- oznacza obecność osoby i może dopisać notatkę, której osoba nie widzi (zob. [Obecność](../na-wydarzeniu/obecnosc.md)),
- znajduje zastępstwo za osobę, która nie przyszła albo nie może dokończyć zmiany,
- anuluje przydział osoby,
- przydziela osobom zadania,
- widzi dane kontaktowe osób na zmianie.

### Zastępstwo

Zastępstwo to nowy przydział, który zastępuje przydział innej osoby na tym samym stanowisku. Dyspozytor wybiera osobę, a system sprawdza ją tak samo jak przy zwykłym przydziale: reguły i sprawdzenia stałe opisuje strona [Definicje i podstawowe typy zmian](definicje.md). Dyspozytor może świadomie pominąć niespełniony warunek, a system zapisuje, co zostało pominięte.

Po zastępstwie:

- przydział zastępowanej osoby jest anulowany, a jej przypomnienia o zmianie nie zostaną wysłane,
- nowa osoba dostaje przydział z informacją, kogo zastępuje, i własne przypomnienia o zmianie,
- zadania zastępowanej osoby przechodzą na nową osobę,
- obecność nowej osoby zaczyna się od stanu „Oczekuje”.

### Zadania na zmianie

Zadanie to praca do wykonania w trakcie zmiany. Zmiana ma listę zadań tylko wtedy, gdy operator zmian włączył dla niej zadania. Zadania dodaje operator zmian albo dyspozytor – doraźnie, w trakcie zmiany.

Stany zadania przedstawia tabela 2.

| Stan | Co oznacza |
| --- | --- |
| Dostępne | Nikt nie wykonuje zadania |
| Przydzielone | Zadanie wykonuje co najmniej jedna osoba ze zmiany |
| Zakończone | Zadanie wykonane; zakończyć może je przydzielona osoba albo dyspozytor |

*Tabela 2. Stany zadania na zmianie*

Osoba wykonuje naraz jedno zadanie. Gdy dyspozytor przydzieli jej kolejne, poprzednie wraca do stanu „Dostępne”, o ile nie wykonuje go nikt inny. Jedno zadanie może wykonywać kilka osób. O przydzieleniu, odebraniu i zakończeniu zadania osoba dostaje powiadomienie (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)).

## Zgłoszenia

### Co zawiera zgłoszenie

Zgłoszenie zawiera:

- zadanie – krótką nazwę tego, co trzeba zrobić,
- opis – szczegóły, niewymagane,
- miejsce – salę z harmonogramu Foxcons albo miejsce opisane słowami,
- liczbę potrzebnych osób – od 1 do 99,
- czas – „jak najszybciej”, „na godzinę” albo „do godziny”,
- zgłaszającego – osobę, która wysłała zgłoszenie; zgłoszenie wpisane przez dyspozytora nie ma zgłaszającego.

Każde zgłoszenie ma numer. System podaje go w wiadomościach do zgłaszającego i do przydzielonych osób.

### Stany zgłoszenia

Stany zgłoszenia przedstawia rysunek 1. Stany „Nowe” i „Przydzielone” oznaczają zgłoszenie otwarte, a „Rozwiązane” i „Odrzucone” – zamknięte.

```mermaid
stateDiagram-v2
    [*] --> Nowe: zgłaszający wysyła albo dyspozytor wpisuje
    Nowe --> Przydzielone: dyspozytor przydziela osobę
    Przydzielone --> Nowe: dyspozytor zdejmuje ostatnią osobę
    Przydzielone --> Rozwiązane: wszystkie osoby oznaczają wykonanie
    Nowe --> Rozwiązane: dyspozytor zamyka
    Przydzielone --> Rozwiązane: dyspozytor zamyka
    Nowe --> Odrzucone: dyspozytor odrzuca
    Przydzielone --> Odrzucone: dyspozytor odrzuca
    Rozwiązane --> [*]
    Odrzucone --> [*]
```

*Rys. 1. Stany zgłoszenia*

Zamkniętego zgłoszenia nie da się otworzyć ponownie. Przy odrzuceniu dyspozytor może podać powód; system wysyła go zgłaszającemu.

### Przejęcie zgłoszenia

Dyspozytor przejmuje zgłoszenie, żeby pozostali dyspozytorzy wiedzieli, że ktoś się nim zajmuje. Zasady przejęcia:

- zgłoszenie przejmuje jedna osoba; gdy dwie próbują naraz, wygrywa pierwsza,
- przejęte zgłoszenie zamyka tylko ten, kto je przejął,
- zgłoszenie, którego nikt nie przejął, może zamknąć każdy dyspozytor tego bota zgłoszeń,
- przejęcie zwalnia ten, kto przejął, albo administrator,
- zgłoszenie wpisane przez dyspozytora jest od razu przejęte przez niego,
- zgłaszający dostaje wiadomość, kto zajmuje się jego zgłoszeniem.

Przejęcie nie ogranicza pozostałych czynności: każdy dyspozytor bota może przydzielać osoby, pisać wiadomości i notatki.

### Pilność

System oznacza pilność otwartych zgłoszeń i układa je od najpilniejszych. Poziomy pilności przedstawia tabela 3.

| Zgłoszenie | Ostrzeżenie | Stan krytyczny |
| --- | --- | --- |
| Bez przydzielonych osób, „jak najszybciej” | Po 5 minutach od wysłania | Po 10 minutach od wysłania |
| Bez przydzielonych osób, z godziną | 15 minut przed podaną godziną | Po podanej godzinie |
| Z przydzielonymi osobami | Przydzielono mniej osób, niż potrzeba | Minęła godzina podana jako „do godziny” |

*Tabela 3. Pilność zgłoszenia*

### Przydzielanie osób

Dyspozytor przydziela do zgłoszenia osoby z wydarzenia. System podpowiada mu najpierw osoby, które są teraz na zmianach wskazanych w ustawieniach bota zgłoszeń, np. na zmianie pomocników bez stałego miejsca. Dyspozytor może też wyszukać dowolną osobę z wydarzenia.

Przy każdej osobie system pokazuje, czy jest teraz na zmianie i czym jest zajęta: innym otwartym zgłoszeniem albo zadaniem na zmianie. Zajętą osobę można przydzielić po potwierdzeniu. Liczba potrzebnych osób jest wskazówką – system nie blokuje przydzielenia mniejszej ani większej liczby.

Po przydzieleniu:

- osoba dostaje powiadomienie z treścią zgłoszenia i notatkami dla wolontariuszy,
- zgłaszający dostaje wiadomość, kogo przydzielono,
- osoba widzi zgłoszenie na ekranie Live, może pisać do dyspozytora i do zgłaszającego oraz oznaczyć zgłoszenie jako wykonane.

Dyspozytor może zdjąć osobę ze zgłoszenia; osoba dostaje o tym powiadomienie. Gdy wszystkie przydzielone osoby oznaczą wykonanie, system zamyka zgłoszenie jako rozwiązane.

### Zgłoszenie a zadanie na zmianie

Gdy przydzielona osoba jest w tej chwili na zmianie, system tworzy na tej zmianie zadanie z numerem i nazwą zgłoszenia. Dzięki temu dyspozytor działu widzi, czym osoba jest zajęta. Takim zadaniem zarządza się tylko przez zgłoszenie:

- oznaczenie wykonania albo zamknięcie zgłoszenia kończy zadanie,
- zdjęcie osoby ze zgłoszenia usuwa zadanie,
- zdjęcie osoby z takiego zadania na zmianie zdejmuje ją także ze zgłoszenia.

Osoba, która nie jest teraz na zmianie, nie dostaje zadania; zgłoszenie widzi na ekranie Live tak samo.

### Rozmowa i notatki

Zgłoszenie ma historię: wszystko, co się z nim działo, w kolejności czasu. Rodzaje wpisów przedstawia tabela 4.

| Wpis | Kto pisze | Kto widzi |
| --- | --- | --- |
| Wiadomość od zgłaszającego | Zgłaszający, przez bota zgłoszeń | Dyspozytorzy i przydzielone osoby |
| Odpowiedź do zgłaszającego | Dyspozytor albo przydzielona osoba | Zgłaszający, dyspozytorzy i przydzielone osoby |
| Notatka dla dyspozytorów | Dyspozytor | Tylko dyspozytorzy |
| Notatka dla wolontariuszy | Dyspozytor | Dyspozytorzy i przydzielone osoby; system wysyła ją przydzielonym osobom jako powiadomienie |
| Wiadomość od wolontariusza | Przydzielona osoba | Dyspozytorzy i przydzielone osoby |
| Wpis systemowy | System: przejęcie, przydzielenie, wykonanie, zamknięcie | Tylko dyspozytorzy |

*Tabela 4. Wpisy w historii zgłoszenia*

Do wiadomości można dołączyć plik do 20 MB, np. zdjęcie. Zgłoszenie wpisane przez dyspozytora nie ma zgłaszającego, więc nie da się z niego pisać do zgłaszającego.

### Blokada zgłaszającego

Dyspozytor może zablokować zgłaszającego, który nadużywa bota. Bot nie odpowiada wtedy na jego wiadomości i nie przyjmuje od niego zgłoszeń. Blokadę zdejmuje każdy dyspozytor tego bota. System zapisuje blokadę i jej zdjęcie w dzienniku audytu.

## Powiadomienia

Wiadomości związane ze zgłoszeniami:

- przydzielona osoba – przydzielenie do zgłoszenia, notatka dla wolontariuszy, nowa wiadomość od zgłaszającego, zdjęcie ze zgłoszenia,
- dyspozytor – nowe zgłoszenie, gdy ustawił bota zgłoszeń na swoim ekranie Live,
- zgłaszający – wiadomości od bota zgłoszeń na Telegramie.

Wiadomości te są operacyjne: wydarzenie ich nie wyłącza (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)).

## Pytania otwarte

- TODO(pytanie): czy dyspozytor działu i dyspozytor zgłoszeń to jedna funkcja, czy dwie? Strona „Działy i zespoły” mówi, że dyspozytor działu „obsługuje zgłoszenia działu”. W wersji 1 zgłoszenia nie należą do działu: obsługują je osoby wyznaczone przy bocie zgłoszeń, a dyspozytor działu zajmuje się tylko zmianami działu.
- TODO(pytanie): czy operator zmian i organizator działu mają mieć te same możliwości co dyspozytor działu? W wersji 1 mają: oznaczają obecność, znajdują zastępstwo i przydzielają zadania.
- TODO(pytanie): czy zgłaszający ma poznawać nazwy dyspozytora i przydzielonych osób? W wersji 1 bot wysyła mu nazwę dyspozytora, który przejął zgłoszenie, i nazwy przydzielonych osób.
- TODO(pytanie): czy przejęte zgłoszenie ma wracać do puli, gdy dyspozytor kończy pracę? W wersji 1 zostaje przejęte, dopóki dyspozytor albo administrator go nie zwolni, i nikt inny go nie zamknie.
- TODO(pytanie): czy zamknięte zgłoszenie można otworzyć ponownie? W wersji 1 nie można; zgłaszający musi wysłać nowe.
- TODO(pytanie): czy progi pilności mają być ustawiane dla wydarzenia albo bota? W wersji 1 są stałe: 5 i 10 minut dla „jak najszybciej”, 15 minut przed podaną godziną.
- TODO(pytanie): jak długo system przechowuje zamknięte zgłoszenia i ich pliki? W wersji 1 dyspozytor widzi zamknięte zgłoszenia z ostatnich 7 dni, ale system niczego nie usuwa.
- TODO(pytanie): czy praca przy zgłoszeniu ma się liczyć do przepracowanych godzin osoby, która nie jest w tym czasie na zmianie? W wersji 1 się nie liczy.
- TODO(pytanie): czy osoba może odmówić przydzielonego zgłoszenia albo zadania? W wersji 1 nie ma takiej możliwości; może napisać do dyspozytora.
