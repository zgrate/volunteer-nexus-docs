---
sidebar_position: 1.7
title: Rezygnacja i zamiana zmiany
---

# Rezygnacja i zamiana zmiany

:::warning[Szkic]
Szkic zebrany z ustaleń ze strony „Moje zmiany”. Zamiana zmiany jest nową funkcją, której zasady nie zostały jeszcze ustalone; miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Rezygnacja z przydziału to anulowanie przydziału przez samego wolontariusza. Ta strona opisuje, kiedy wolontariusz rezygnuje sam, kiedy musi poprosić o zgodę operatora zmian i jak ma działać zamiana zmiany z innym wolontariuszem. To, co wolontariusz widzi na swojej liście zmian, opisuje strona [Moje zmiany](../wolontariusz/moje-zmiany.md).

## Założenia

- Wolontariusz rezygnuje sam tylko z przydziału, który powstał przez samodzielny zapis, przed terminem samodzielnego wypisania i przed rozpoczęciem zmiany.
- W pozostałych przypadkach wolontariusz wysyła prośbę o rezygnację. Akceptuje ją albo odrzuca operator zmian działu.
- W trakcie zmiany wolontariusz nie rezygnuje sam; może tylko wysłać prośbę o rezygnację.
- O rezygnacji bez prośby operator zmian dostaje powiadomienie w systemie.
- O decyzji w sprawie prośby o rezygnację wolontariusz dostaje powiadomienie.
- Wolontariusz może zamienić się zmianą z innym wolontariuszem; zasady zamiany czekają na decyzję.

## Rezygnacja z przydziału

To, czy wolontariusz rezygnuje sam, czy wysyła prośbę, zależy od pochodzenia przydziału, terminu i chwili rozpoczęcia zmiany. Przedstawia to rysunek 1.

```mermaid
flowchart TD
    A[Wolontariusz chce zrezygnować z przydziału] --> B{Przydział powstał przez samodzielny zapis?}
    B -- nie --> P[Prośba o rezygnację do operatora zmian]
    B -- tak --> C{Termin samodzielnego wypisania minął?}
    C -- tak --> P
    C -- nie --> D{Zmiana już się zaczęła?}
    D -- tak --> P
    D -- nie --> E[Rezygnacja od razu; operator zmian dostaje powiadomienie w systemie]
    P --> F{Operator zmian akceptuje?}
    F -- tak --> G[Przydział anulowany]
    F -- nie --> H[Przydział zostaje]
```

*Rys. 1. Rezygnacja z przydziału*

Prośbę o rezygnację wysyła wolontariusz z przydziału, który:

- nadał ktoś inny, np. operator zmian albo dyspozytor przy zastępstwie,
- powstał z siatki godzin,
- powstał przez samodzielny zapis, ale minął termin samodzielnego wypisania albo zmiana już się zaczęła.

Po anulowaniu przydziału miejsce na stanowisku jest znowu wolne, a przypomnienia o tej zmianie nie przychodzą. Termin samodzielnego wypisania ustala wydarzenie (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)).

## Zamiana zmiany

Zamiana zmiany to wymiana przydziałów między dwoma wolontariuszami. Dzięki niej stanowisko nie zostaje z wolnym miejscem. Zasady zamiany czekają na decyzję (zob. „Pytania otwarte”).

## Pytania otwarte

- TODO(pytanie): czy prośba o rezygnację wymaga podania powodu?
- TODO(pytanie): co się dzieje z prośbą o rezygnację, której operator zmian nie rozpatrzy przed rozpoczęciem zmiany – zostaje, wygasa, czy przydział anuluje się sam?
- TODO(pytanie): czy operator zmian dostaje prośbę o rezygnację jako powiadomienie w systemie, czy wybranym kanałem powiadomień? Prośba czeka na jego decyzję, a zmiana może zaczynać się wkrótce.
- TODO(pytanie): kto rozpatruje prośbę o rezygnację, gdy dział nie ma operatora zmian?
- TODO(pytanie): czy wolontariusz może wycofać prośbę o rezygnację, zanim operator zmian ją rozpatrzy? Co widzi przy przydziale, na który czeka prośba?
- TODO(pytanie): czy wolontariusz rezygnuje sam także ze zmiany zamkniętej? Zamknięcie blokuje samodzielny zapis, ale strona nie mówi, czy blokuje rezygnację.
- TODO(pytanie): czy po akceptacji prośby o rezygnację z przydziału z siatki godzin system sam czyści komórki osoby w siatce, czy operator zmian musi zmienić siatkę sam?
- TODO(pytanie): czy w trakcie wydarzenia prośbę o rezygnację rozpatruje także dyspozytor działu? To on pilnuje obsady i znajduje zastępstwa.
- TODO(pytanie): czy akceptacja i odrzucenie prośby o rezygnację trafiają do dziennika audytu jako decyzje? Strona „Dziennik audytu” wymienia tylko przydziały i ich anulowanie.
- TODO(pytanie): czy zamiana zmiany wymaga zgody drugiego wolontariusza, operatora zmian, czy obu?
- TODO(pytanie): czy zamiana zmiany to wymiana dwóch przydziałów, czy także oddanie przydziału innej osobie bez nic w zamian?
- TODO(pytanie): czy przy zamianie system sprawdza warunki stanowiska u nowej osoby: reguły, kolizje, niedyspozycyjność? Czy zamiana jest możliwa tylko w obrębie działu?
- TODO(pytanie): czy zamiana podlega terminowi samodzielnego wypisania i czy działa także w siatce godzin?
