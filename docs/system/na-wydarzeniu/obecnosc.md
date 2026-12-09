---
sidebar_position: 4
title: Obecność
---

# Obecność

:::warning[Szkic]
Szkic zebrany z ustaleń ze strony „Słownik pojęć” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Obecność to informacja, czy wolontariusz stawił się na zmianie. Ta strona opisuje stany obecności, kto i kiedy je ustawia oraz co z nich wynika.

## Założenia

- Obecność jest zapisana przy przydziale: osobno dla każdej osoby na każdym stanowisku.
- Obecność potwierdza się na trzy sposoby: osoba potwierdza ją sama, przykłada identyfikator do czytnika przy ekranie Conops albo oznacza ją dyspozytor.
- Decyzja dyspozytora jest ostateczna. Osoba ani czytnik jej nie zmieniają.
- Osoba potwierdza obecność dopiero krótko przed zmianą i tylko do jej końca.
- System zapisuje, kto i kiedy ustawił obecność.
- Obecność nie tworzy przepracowanych godzin.
- System sam nie oznacza nikogo jako nieobecnego ani spóźnionego.

## Stany obecności

Stany obecności przedstawia tabela 1.

| Stan | Co oznacza | Kto ustawia |
| --- | --- | --- |
| Oczekuje | Nikt jeszcze nie potwierdził obecności; stan początkowy każdego przydziału | System, dyspozytor |
| Zgłosił się sam | Osoba potwierdziła, że jest na zmianie; nikt tego nie sprawdził | Osoba |
| Obecny | Obecność potwierdzona przez dyspozytora albo identyfikatorem | Dyspozytor, czytnik przy ekranie Conops |
| Spóźniony | Osoba przyszła po rozpoczęciu zmiany | Dyspozytor |
| Nieobecny | Osoba nie stawiła się na zmianie | Dyspozytor |

*Tabela 1. Stany obecności*

Przejścia między stanami przedstawia rysunek 1.

```mermaid
stateDiagram-v2
    state "Zgłosił się sam" as ZglosilSie
    state "Spóźniony" as Spozniony
    [*] --> Oczekuje: powstaje przydział
    Oczekuje --> ZglosilSie: osoba potwierdza
    Oczekuje --> Obecny: identyfikator albo dyspozytor
    ZglosilSie --> Obecny: identyfikator albo dyspozytor
    Oczekuje --> Spozniony: dyspozytor
    Oczekuje --> Nieobecny: dyspozytor
    ZglosilSie --> Spozniony: dyspozytor
    ZglosilSie --> Nieobecny: dyspozytor
```

*Rys. 1. Stany obecności; dyspozytor może ustawić także każdy inny stan, w tym wrócić do „Oczekuje”*

## Potwierdzenie przez osobę

Osoba potwierdza obecność na swojej zmianie na [ekranie Live](ekran-live.md). Warunki:

- wydarzenie pozwala osobom potwierdzać obecność samodzielnie,
- przydział jest aktywny i należy do tej osoby,
- obecność jest w stanie „Oczekuje”,
- trwa okno potwierdzania: od ustawionej liczby minut przed początkiem zmiany do jej końca.

Liczbę minut ustawia wydarzenie; domyślnie jest to 10 minut. Przykładowo, zmiana trwa od 14:00 do 18:00, więc osoba może potwierdzić obecność od 13:50 do 18:00.

Po potwierdzeniu obecność ma stan „Zgłosił się sam”. Osoba nie cofa potwierdzenia.

## Potwierdzenie identyfikatorem

Osoba przykłada swój identyfikator uczestnika do czytnika podłączonego do [ekranu Conops](ekran-conops.md). System:

1. Pyta Foxcons, do kogo należy identyfikator, i odnajduje tę osobę po identyfikatorze Foxcons (zob. [Foxcons](../integracje-zewnetrzne/foxcons.md)).
2. Wybiera przydziały tej osoby do zmian, które pokazuje ten ekran i które trwają albo zaczną się w oknie potwierdzania.
3. Ustawia stan „Obecny” w przydziałach, które miały stan „Oczekuje” albo „Zgłosił się sam”.

Ekran pokazuje wynik odczytu. Możliwe wyniki przedstawia tabela 2.

| Wynik | Kiedy |
| --- | --- |
| Obecność potwierdzona | System ustawił stan „Obecny” w co najmniej jednym przydziale |
| Obecność już odnotowana | Wszystkie przydziały osoby mają już stan ustawiony przez dyspozytora albo czytnik |
| Brak zmiany | Osoba nie ma teraz zmiany, którą pokazuje ten ekran |
| Nieznany identyfikator | Foxcons nie zna identyfikatora albo osoba nie ma w systemie identyfikatora Foxcons |

*Tabela 2. Wyniki odczytu identyfikatora*

Odczyt nie zmienia stanów „Spóźniony” i „Nieobecny”. System zapisuje każdy odczyt w dzienniku audytu, także nieudany.

## Oznaczenie przez dyspozytora

Dyspozytor ustawia dowolny stan obecności w dowolnym czasie – przed zmianą, w jej trakcie i po niej. Może też wrócić do stanu „Oczekuje”. Do obecności może dopisać notatkę, której osoba nie widzi.

Obecność na stanowisku oznaczają dyspozytor, organizator i operator zmian działu, do którego należy stanowisko, oraz administrator (zob. [Dyspozytor](../zmiany/dyspozytor.md)). System zapisuje każdą zmianę obecności w dzienniku audytu.

Gdy osoba nie przyszła, dyspozytor może znaleźć za nią zastępstwo. Nowy przydział zaczyna się od stanu „Oczekuje”.

## Co wynika z obecności

Obecność jest informacją dla dyspozytora i organizatorów. Sama z siebie:

- nie tworzy przepracowanych godzin i ich nie odejmuje,
- nie anuluje przydziału,
- nie wysyła powiadomień – ani osobie, ani organizatorom.

Obecność osób widać u dyspozytora działu, na ekranie Conops oraz na ekranie Live – w składzie zmiany. Dyspozytor może wyszukać zmiany po stanie obecności, np. wszystkie z osobami nieobecnymi.

## Ustawienia wydarzenia

Wydarzenie ustawia:

- czy osoby mogą potwierdzać obecność samodzielnie,
- ile minut przed zmianą otwiera się okno potwierdzania – wspólne dla potwierdzenia przez osobę i identyfikatorem,
- czy w wydarzeniu pracują dyspozytorzy; bez nich nikt nie ustawia stanów „Spóźniony” i „Nieobecny”.

Ustawienia opisuje strona [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md).

## Pytania otwarte

- TODO(pytanie): czy obecność ma wpływać na przepracowane godziny, np. czy nieobecność ma je zmniejszać, a potwierdzona obecność tworzyć wpis w Karcie Godzin? W wersji 1 nie wpływa, zgodnie ze słownikiem.
- TODO(pytanie): czy system ma sam oznaczać osobę jako nieobecną albo ostrzegać dyspozytora, gdy nikt nie potwierdził obecności po rozpoczęciu zmiany? W wersji 1 przydział zostaje w stanie „Oczekuje” bez żadnego sygnału.
- TODO(pytanie): czy stan „Zgłosił się sam” wystarcza, czy dyspozytor ma go zawsze potwierdzać? W wersji 1 nikt nie musi go potwierdzać.
- TODO(pytanie): kto oznacza obecność na stanowisku, które nie należy do żadnego działu? W wersji 1 nie może tego zrobić nikt, nawet administrator; działa tylko potwierdzenie przez osobę i identyfikatorem.
- TODO(pytanie): kto widzi obecność innych osób? W wersji 1 widzą ją także osoby przydzielone do tej samej zmiany oraz każdy, kto patrzy na ekran Conops.
- TODO(pytanie): czy osoba ma dostawać powiadomienie, gdy dyspozytor oznaczy ją jako spóźnioną albo nieobecną? W wersji 1 nie dostaje.
- TODO(pytanie): czy notatka do obecności ma zostawać przy kolejnej zmianie stanu? W wersji 1 każde oznaczenie zastępuje ją nową treścią, także pustą.
- TODO(pytanie): jak nazywać fizyczny identyfikator uczestnika, żeby nie mylił się z pojęciem „Identyfikator Foxcons” ze słownika? Ta strona używa określenia „identyfikator uczestnika”.
- TODO(pytanie): czy osoba może potwierdzić obecność bez połączenia z siecią? W wersji 1 nie może; ekran Live pokazuje wtedy tylko zapisane dane.
