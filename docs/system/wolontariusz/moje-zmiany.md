---
sidebar_position: 7
title: Moje zmiany
---

# Moje zmiany

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Sposoby kontaktu”, „Rodzaje powiadomień” oraz „Definicje i podstawowe typy zmian”, uzupełniony na podstawie działania wersji 1 i odpowiedzi z komentarzy. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Moje zmiany to miejsce, w którym wolontariusz widzi zmiany, do których jest przydzielony w wydarzeniu, zapisuje się na wolne stanowiska i rezygnuje z przydziału. Ta strona opisuje, co osoba widzi i co może zrobić sama; zasady planowania zmian opisuje strona [Definicje i podstawowe typy zmian](../zmiany/definicje.md).

## Założenia

- Osoba widzi swoje zmiany osobno dla każdego wydarzenia. Musi mieć w nim uczestnictwo.
- Zmiana trafia na listę osoby, gdy osoba dostanie przydział do jednego z jej stanowisk.
- Osoba może sama zapisać się na stanowisko, które na to pozwala.
- Osoba rezygnuje z przydziału sama albo przez prośbę o rezygnację (zob. [Rezygnacja i zamiana zmiany](../zmiany/rezygnacja-i-zamiana.md)).
- Osoba może zamienić się zmianą z innym wolontariuszem; zasady zamiany czekają na decyzję.
- Osoba może wyeksportować swoje zmiany do kalendarza jako plik.
- Osoba ustawia w profilu dowolną liczbę przypomnień o zmianie.
- O przydziale, jego anulowaniu oraz o zmianie albo usunięciu zmiany osoba dostaje powiadomienie.
- Wydarzenie włącza albo wyłącza plan zmian dla wolontariuszy i ustala termin samodzielnego zapisu i termin samodzielnego wypisania. Zakres planu, który osoba widzi, zależy od jej uprawnień.

## Co widzi osoba

Osoba wybiera dzień wydarzenia i widzi swoje zmiany z tego dnia ułożone według godzin. Zmiana, która przechodzi przez północ, jest widoczna w obu dniach. Nad listą osoba widzi bieżącą godzinę i zmianę, na której właśnie jest, albo informację, że w tej chwili nie ma zmiany. Godziny są podane w czasie wydarzenia.

Dane zmiany przedstawia tabela 1.

| Dane | Opis |
| --- | --- |
| Nazwa i opis | Nazwa zmiany i opis tego, co jest do zrobienia |
| Czas | Początek, koniec i czas trwania |
| Lokalizacja | Miejsce na wydarzeniu; zmiana może nie mieć lokalizacji |
| Stan | Otwarta albo zamknięta |
| Stanowiska | Nazwa stanowiska, jego dział i zespół, liczba miejsc zajętych i potrzebnych |
| Obsada | Nickname każdej osoby przydzielonej do stanowiska |

*Tabela 1. Dane zmiany widoczne dla wolontariusza*

Osoba, która nie ma jeszcze żadnego przydziału, widzi informację, że nie ma zmian w wydarzeniu albo w wybranym dniu.

Osoba widzi też sumę swoich godzin zaplanowanych, a gdy wydarzenie korzysta z deklaracji godzin albo poziomu – porównanie z godzinami zadeklarowanymi (zob. [Karta godzin](../benefity/karta-godzin.md#godziny-zaplanowane)).

Plan zmian jest widoczny, gdy wydarzenie włączyło moduł „Plan zmian dla wolontariuszy” (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md#moduły)). To, czy osoba widzi wszystkie zmiany wydarzenia i obsadę każdego stanowiska, zależy od jej uprawnień (zob. [Uprawnienia i role](../administrator/uprawnienia-i-role.md)).

Wolontariusz nie widzi notatek do zmiany, które piszą operatorzy zmian (zob. [Notatki](../organizator/notatki.md)).

## Skąd biorą się zmiany osoby

Przydział powstaje na trzy sposoby:

- przydziela operator zmian,
- osoba zapisuje się sama na stanowisko, które na to pozwala,
- system tworzy zmianę z siatki godzin, którą wypełnia operator zmian.

Warunki, które osoba musi spełnić, żeby objąć stanowisko, opisuje strona [Definicje i podstawowe typy zmian](../zmiany/definicje.md).

Osoba z działu, który planuje zmiany w siatce godzin, widzi dodatkowo swój wiersz siatki: w których odcinkach pełni jaką służbę i kiedy ma przerwę. Nie widzi wierszy innych osób i sama niczego w siatce nie zmienia.

## Samodzielny zapis

Osoba przegląda wszystkie zmiany wydarzenia i zapisuje się na wolne stanowisko. Przebieg przedstawia rysunek 1.

```mermaid
flowchart TD
    A[Osoba wybiera stanowisko na zmianie] --> B{Stanowisko pozwala na samodzielny zapis?}
    B -- nie --> X[Zapis niemożliwy; osoba widzi powód]
    B -- tak --> C{Zmiana otwarta i termin samodzielnego zapisu nie minął?}
    C -- nie --> X
    C -- tak --> D{Osoba spełnia wszystkie warunki stanowiska?}
    D -- nie --> X
    D -- tak --> E[Osoba potwierdza zapis]
    E --> F[Powstaje przydział; zmiana trafia na listę osoby]
```

*Rys. 1. Samodzielny zapis na stanowisko*

Gdy osoba nie może się zapisać, widzi przy stanowisku powód. Powody przedstawia tabela 2.

| Powód | Znaczenie |
| --- | --- |
| Zapis wyłączony | Stanowisko obsadza tylko operator zmian |
| Zmiana zamknięta | Zmiana nie przyjmuje zapisów |
| Termin minął | Minął termin samodzielnego zapisu |
| Komplet | Wszystkie miejsca na stanowisku są zajęte |
| Inny dział albo zespół | Stanowisko jest dla członków innego działu albo zespołu |
| Niespełniona reguła | Osoba nie spełnia reguły stanowiska |
| Kolizja | Osoba ma w tym czasie inną zmianę albo prowadzi punkt programu |
| Niedyspozycyjność | Osoba ma w tym czasie pełną niedyspozycyjność, także przed przyjazdem i po wyjeździe |
| Już zapisana | Osoba ma już przydział do tego stanowiska |

*Tabela 2. Powody, dla których osoba nie może się zapisać*

System ostrzega osobę, zanim się zapisze, gdy:

- zapis podniesie jej godziny zaplanowane ponad godziny zadeklarowane,
- zmiana wypada w czasie, na który osoba zgłosiła niedyspozycyjność warunkową.

Ostrzeżenie nie blokuje zapisu.

## Rezygnacja i zamiana

Osoba rezygnuje z przydziału przy zmianie na swojej liście. Rezygnacja działa od razu albo wymaga prośby o rezygnację do operatora zmian. Osoba może też zamienić się zmianą z innym wolontariuszem; zasady zamiany czekają na decyzję.

Zasady rezygnacji i zamiany opisuje strona [Rezygnacja i zamiana zmiany](../zmiany/rezygnacja-i-zamiana.md).

## Przypomnienia i powiadomienia

Przed zmianą osoba dostaje przypomnienia o zmianie. Liczbę przypomnień i ich pory ustawia w profilu (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md#przypomnienie-o-zmianie)). Przypomnienie podaje nazwę zmiany, lokalizację i godzinę rozpoczęcia.

Gdy osoba zapisze się sama, dostaje potwierdzenie zapisu jako powiadomienie w systemie (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md#powiadomienia-w-systemie)).

Osoba dostaje też powiadomienie, gdy:

- ktoś przydzieli ją do zmiany,
- ktoś anuluje jej przydział,
- zmiana, do której jest przydzielona, zostanie zmieniona albo usunięta,
- dostanie zadanie na zmianie,
- operator zmian rozpatrzy jej prośbę o rezygnację.

Rodzaje powiadomień i to, które z nich osoba może wyłączyć, opisuje strona [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md), a kanał, którym przychodzą – strona [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md).

## Eksport do kalendarza

Osoba może wyeksportować swoje zmiany do kalendarza, którego używa na telefonie albo komputerze. Eksport do kalendarza jest jednorazowym plikiem.

Każda zmiana jest w pliku osobnym wpisem. Wpis zawiera:

- nazwę zmiany,
- czas: początek i koniec,
- lokalizację,
- stanowisko,
- opis zmiany.

## W trakcie wydarzenia

W trakcie wydarzenia osoba korzysta z ekranu Live, który pokazuje jej bieżącą zmianę i zadania (zob. [Ekran Live](../na-wydarzeniu/ekran-live.md)). Gdy wydarzenie na to pozwala, osoba sama potwierdza, że stawiła się na zmianie (zob. [Obecność](../na-wydarzeniu/obecnosc.md)).

Sprawy, których nie da się załatwić w systemie, osoba zgłasza dyspozytorowi (zob. [Boty zgłoszeń](../zmiany/boty-zgloszen.md)).

## Powiązane strony

Z tego samego miejsca osoba przechodzi do:

- zgłaszania niedyspozycyjności oraz przyjazdu i wyjazdu (zob. [Niedyspozycyjność, przyjazd i wyjazd](niedyspozycyjnosc-przyjazd-wyjazd.md)),
- notatek działu i notatek prywatnych (zob. [Notatki](../organizator/notatki.md)).

## Pytania otwarte

- TODO(pytanie): czy później eksport ma działać także jako adres kalendarza, który odświeża się po każdej zmianie przydziału? Na start eksport jest jednorazowym plikiem.
- TODO(pytanie): czy osoba może usunąć wszystkie przypomnienia o zmianie, czyli je wyłączyć? Czy liczba przypomnień albo czas przed zmianą mają jakąś granicę?
- TODO(pytanie): czy eksport do kalendarza obejmuje zmiany z całego wydarzenia, czy osoba wybiera dzień albo zakres dni?
- TODO(pytanie): gdy wydarzenie nie ustawiło terminu samodzielnego zapisu, czy osoba może zapisać się także na zmianę, która już się zaczęła?
- TODO(pytanie): czy po akceptacji prośby o rezygnację osoba dostaje dwa powiadomienia – o decyzji i o anulowaniu przydziału – czy jedno?
