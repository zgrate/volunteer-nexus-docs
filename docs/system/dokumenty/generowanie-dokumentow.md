---
sidebar_position: 2
title: Generowanie dokumentów
---

# Generowanie dokumentów

:::warning[Szkic]
Szkic napisany na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Wygenerowany dokument to dokument utworzony z szablonu dla jednej osoby, wypełniony jej danymi. Ta strona opisuje, jak powstaje dokument, jak łączy się z umową i jak generuje się dokumenty dla wielu osób naraz.

## Założenia

- Dokument powstaje zawsze z jednego szablonu i dla jednej osoby.
- Dokumenty generuje administrator: dla jednej osoby albo dla wielu osób naraz. Na wydarzeniu generuje je także obsługa stanowiska rejestracji.
- Osoba może sama wygenerować dla siebie dokument z szablonu oznaczonego do samodzielnego generowania. Nie może tak wygenerować umowy z grupy umów, którą jest już objęta.
- Przed generowaniem system pokazuje podgląd z prawdziwymi danymi osoby.
- Generowanie odbywa się w tle. Generujący widzi stan każdego dokumentu.
- Dokument może powstać razem z umową. System tworzy wtedy umowę i wysyła prośbę o podpis, gdy dokument jest gotowy.
- Brak danych osoby nie blokuje generowania. System ostrzega, które miejsca zostaną puste.
- Przy generowaniu dla wielu osób system pomija osoby, które mają już ten dokument albo umowę z grupy szablonu.
- Wygenerowany dokument widzą: osoba, której dotyczy, organizatorzy jej działów i administrator.

## Co ustawia generujący

Ustawienia generowania przedstawia tabela 1.

| Ustawienie | Opis |
| --- | --- |
| Szablon | Aktywny szablon dokumentu (zob. [Szablony dokumentów](szablony-dokumentow.md)) |
| Osoba | Osoba, której dotyczy dokument; przy generowaniu dla wielu osób – lista osób |
| Format | PDF, HTML albo Markdown; domyślnie format ustawiony w szablonie |
| Umowa | Nowa umowa, wskazana istniejąca umowa albo sam dokument bez umowy |
| Typ umowy | Nazwa umowy; domyślnie nazwa szablonu |
| Rodzaj podpisu | Sposób, w jaki umowa ma zostać podpisana |
| Data wygaśnięcia | Dzień, do którego umowa jest ważna; brak daty oznacza umowę na czas nieokreślony |
| Czy osoba podpisuje | Wyłączane, gdy dokument dotyczy osoby, ale podpisuje go ktoś inny w jej imieniu |
| Dodatkowi podpisujący | Osoby, które podpisują po wolontariuszu, w ustalonej kolejności |
| Pola wpisywane przy generowaniu | Wartości własnych pól szablonu dla tej osoby |

*Tabela 1. Ustawienia generowania dokumentu*

Rodzaje podpisu i kolejność podpisywania opisuje strona [Podpisywanie i weryfikacja umów](podpisywanie-i-weryfikacja.md).

## Podgląd

Podgląd pokazuje dokument dokładnie taki, jaki powstanie: z danymi wybranej osoby, w wybranym formacie. Niczego nie zapisuje. Razem z podglądem generujący widzi:

- która umowa zostanie użyta – nowa, otwarta umowa tego samego typu czy wskazana,
- kto i w jakiej kolejności będzie podpisywał,
- które miejsca na dane zostaną puste,
- czy osoba ma już umowę z grupy tego szablonu.

Dwie ostatnie informacje są ostrzeżeniami. Pojedynczy dokument da się wygenerować mimo nich.

## Stany dokumentu

Stany wygenerowanego dokumentu przedstawia rysunek 1.

```mermaid
stateDiagram-v2
    state "W kolejce" as Kolejka
    state "W trakcie" as Trwa
    [*] --> Kolejka: generujący zleca dokument
    Kolejka --> Trwa: system zaczyna generowanie
    Trwa --> Gotowy: dokument powstał
    Trwa --> Nieudany: błąd generowania
```

*Rys. 1. Stany wygenerowanego dokumentu*

Przy dokumencie nieudanym system zapisuje opis błędu. Nieudanego dokumentu nie ponawia sam – generujący zleca go ponownie.

Zlecenie, wygenerowanie i niepowodzenie system zapisuje w dzienniku audytu (zob. [Dziennik audytu](../administrator/dziennik-audytu.md)).

## Dokument a umowa

Dokument może istnieć sam, np. zaświadczenie, albo być treścią umowy. Gdy generujący wybiera nową umowę, system:

1. Szuka otwartej umowy osoby – szkicu albo umowy oczekującej na podpis – tego samego typu i tego samego wydarzenia. Gdy ją znajdzie, używa jej zamiast tworzyć kolejną.
2. Gdy jej nie ma, tworzy umowę w stanie „Szkic”.
3. Przypisuje umowie grupy umów szablonu, o ile umowa nie ma własnych.
4. Ustawia datę wygaśnięcia wybraną przez generującego.
5. Ustawia podpisujących: wolontariusza jako pierwszego, a po nim dodatkowych podpisujących.
6. Generuje dokument.
7. Gdy dokument jest gotowy, wysyła prośbę o podpis i umowa przechodzi w stan „Oczekuje na podpis”.

Gdy generowanie się nie uda, a umowa powstała tylko na potrzeby tego dokumentu, system ją usuwa. Umowa, która ma już inny gotowy dokument, skan albo podpis, zostaje.

Umowa może mieć kilka wygenerowanych dokumentów. Jej treścią jest najnowszy gotowy dokument, dopóki nikt nie prześle podpisanego pliku.

Dokument bez umowy osoba widzi obok swoich umów i może go pobrać (zob. [Umowy i dokumenty](../wolontariusz/umowy-i-dokumenty.md)).

## Samodzielne generowanie dokumentu

Samodzielne generowanie to wygenerowanie dokumentu przez samą osobę, której dokument dotyczy, bez udziału organizatora. Osoba wybiera szablon spośród tych, które administrator oznaczył do samodzielnego generowania (zob. [Szablony dokumentów](szablony-dokumentow.md)). System od razu generuje dokument z jej aktualnymi danymi, tak jak przy generowaniu przez administratora. Gdy dokument jest treścią umowy, system tworzy umowę i wysyła prośbę o podpis według kroków z sekcji „Dokument a umowa”.

Osoba objęta umową z grupy umów nie wygeneruje sama kolejnej umowy z szablonu tej grupy, także nowej wersji swojej umowy (zob. [Grupy umów](grupy-umow.md)). W takiej sprawie kontaktuje się z organizatorem.

Przykładowo, osoba potrzebuje zaświadczenia o wolontariacie do szkoły. Wybiera szablon zaświadczenia i od razu pobiera gotowy dokument.

## Generowanie dla wielu osób

Przed generowaniem system sprawdza każdą osobę z listy i niczego jeszcze nie zapisuje. Wynik sprawdzenia przedstawia tabela 2.

| Wynik | Kiedy | Co robi system |
| --- | --- | --- |
| Do wygenerowania | Dokument da się utworzyć | Tworzy dokument |
| Pominięta – ma już ten dokument | Osoba ma dokument z tego szablonu: gotowy albo w trakcie generowania | Nie tworzy dokumentu |
| Pominięta – ma już umowę z grupy | Osoba ma podpisaną albo otwartą umowę z grupy umów szablonu | Nie tworzy dokumentu |
| Błąd | Dokumentu nie da się utworzyć, np. szablon wymaga drugiego podpisującego, a umowa go nie ma | Nie tworzy dokumentu i pokazuje powód |

*Tabela 2. Wynik sprawdzenia przed generowaniem dla wielu osób*

Generujący może zdecydować, że osoby pominięte także dostaną dokument. Osób z błędem nie da się wygenerować.

System tworzy dokumenty osobno dla każdej osoby. Niepowodzenie u jednej osoby nie zatrzymuje pozostałych. Na koniec generujący widzi, dla kogo dokument powstał, kto został pominięty i u kogo generowanie się nie udało.

Zasady grup umów opisuje strona [Grupy umów](grupy-umow.md).

## Braki w danych

Miejsce na dane zostaje puste, gdy osoba nie podała danej informacji albo gdy szablon odwołuje się do pola, którego nie ma. System pokazuje takie miejsca w podglądzie i w sprawdzeniu przed generowaniem dla wielu osób. Jest to ostrzeżenie, a nie blokada.

Administrator może sprawdzić przed generowaniem, którym osobom w wydarzeniu brakuje danych potrzebnych do szablonu (zob. [Grupy umów](grupy-umow.md#przegląd-objęcia-umową)).

## Generowanie na wydarzeniu

Na wydarzeniu dokumenty generuje obsługa stanowiska rejestracji: wybiera szablon i drugiego podpisującego, uzupełnia brakujące dane osoby, drukuje umowę i przesyła podpisany skan. Opisuje to strona [Stanowisko rejestracji](../na-wydarzeniu/stanowisko-rejestracji.md).

## Pytania otwarte

- TODO(pytanie): czy dokumenty ma generować także organizator, np. dla członków swojego działu? W wersji 1 generuje je tylko administrator całego systemu; organizator widzi gotowe dokumenty osób ze swoich działów.
- TODO(pytanie): które formaty są potrzebne? W wersji 1 są trzy: PDF, HTML i Markdown; plik powstaje tylko dla PDF, a dwa pozostałe system pokazuje jako treść na stronie.
- TODO(pytanie): czy brak danych wymaganych przez szablon ma blokować generowanie? W wersji 1 w systemie tylko ostrzega, a blokuje jedynie na stanowisku rejestracji.
- TODO(pytanie): czy osoba ma dostać powiadomienie o dokumencie bez umowy, np. o zaświadczeniu? W wersji 1 nie dostaje i nie ma miejsca, w którym widzi takie dokumenty.
- TODO(pytanie): czy samodzielne generowanie dokumentu, w którym brakuje danych osoby, ma się udać z pustymi miejscami, czy system ma najpierw poprosić osobę o uzupełnienie danych?
- TODO(pytanie): czy organizator ma dostać powiadomienie, gdy osoba sama wygeneruje dokument lub umowę?
- TODO(pytanie): czy nieudany dokument ma być ponawiany automatycznie? W wersji 1 nie jest.
- TODO(pytanie): czy wygenerowany dokument da się usunąć albo zastąpić? W wersji 1 dokument znika tylko razem z niepodpisaną umową, którą usuwa administrator; kolejne generowanie dodaje nowy dokument obok starego.
- TODO(pytanie): czy ponowne użycie otwartej umowy tego samego typu jest pożądane także wtedy, gdy zmienia się szablon? W wersji 1 system dopasowuje umowę tylko po typie i wydarzeniu.
- TODO(pytanie): czy osoba, której dotyczy dokument, ma go widzieć zawsze, także gdy szablon wstawia odpowiedzi na pola wrażliwe? W wersji 1 widzi każdy swój dokument.
