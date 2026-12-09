---
sidebar_position: 1.2
title: Punkty KC
---

# Punkty KC

:::warning[Szkic]
Szkic zebrany ze stron modułu „Benefity” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Punkty KC są walutą systemu benefitów: wolontariusz zbiera je w wydarzeniu i wydaje na benefity. Ta strona opisuje, skąd biorą się punkty KC, jak system je liczy i jak wolontariusz je wydaje. Dalej na stronie „punkty” oznaczają punkty KC.

## Założenia

- Punkty należą do wydarzenia. Wolontariusz ma w każdym wydarzeniu osobne punkty; punkty z jednego wydarzenia nie przechodzą na następne.
- Punkty pochodzą z czterech źródeł: z poziomu, z grupy benefitów, z zadeklarowanych godzin i z korekty punktów.
- Suma punktów nie może być mniejsza niż zero.
- Wolontariusz wydaje punkty tylko na benefity. Każdy benefit ma koszt w punktach.
- Zmiana któregokolwiek źródła od razu zmienia punkty osoby.
- Przy poziomie ze stałym zestawem benefitów osoba dostaje zestaw bez wydawania punktów.

## Źródła punktów

Źródła punktów przedstawia tabela 1.

| Źródło | Skąd się bierze | Kiedy działa | Opis zasad |
| --- | --- | --- | --- |
| Poziom | Zadeklarowany poziom daje ustaloną liczbę punktów | Przy benefitach opartych na deklarowanym poziomie, gdy wydarzenie przyznaje za poziom punkty, a nie stały zestaw | [Benefity oparte na deklarowanym poziomie](benefity-oparte-na-deklarowanym-poziomie.md#benefity-z-poziomu) |
| Grupa benefitów | Grupa, do której organizator przypisał osobę, daje ustaloną liczbę punktów, np. organizatorom | Przy każdym sposobie przyznawania benefitów, gdy grupa ma ustawione punkty | [Wybór benefitów](wybor-benefitow.md#grupy-benefitów) |
| Zadeklarowane godziny | Każda zadeklarowana godzina daje punkty według przelicznika etapu | Przy benefitach opartych na karcie godzin | [Benefity oparte na karcie godzin](benefity-oparte-na-karcie-godzin.md#punkty-z-deklaracji) |
| Korekta punktów | Organizator dodaje albo odejmuje punkty konkretnej osobie | Zawsze | „Korekta punktów” |

*Tabela 1. Źródła punktów KC*

Godziny zaplanowane i przepracowane nie dają punktów (zob. [Karta godzin](karta-godzin.md)).

## Jak system liczy punkty

System liczy punkty w trzech krokach:

1. Sumuje punkty z poziomu, punkty z grupy benefitów, punkty z zadeklarowanych godzin i korektę punktów. Suma nie może być mniejsza niż zero.
2. Odejmuje koszt wybranych benefitów.
3. Wynik to punkty, które wolontariusz może jeszcze wydać.

Przykładowo, grupa „Organizatorzy” daje osobie 15 punktów, zadeklarowane godziny 8 punktów, a organizator odjął jej 2 punkty. Osoba ma 21 punktów. Po wyborze benefitów o koszcie 5 i 7 punktów zostaje jej 9 punktów.

## Korekta punktów

Korekta punktów to punkty, które organizator działu osoby albo administrator dodaje albo odejmuje konkretnej osobie, poza pozostałymi źródłami. Organizator może ustawić korektę wielu osobom naraz. Osoba dostaje o zmianie powiadomienie, a system zapisuje ją w dzienniku audytu.

## Wydawanie punktów

Wolontariusz wydaje punkty, wybierając benefity z listy wydarzenia:

- wybór benefitu zmniejsza punkty do wydania o jego koszt,
- benefitu, na który nie ma dość punktów, wolontariusz nie wybierze,
- usunięcie wybranego benefitu zwraca jego koszt, o ile wydarzenie pozwala usuwać benefity,
- punkty wydaje tylko w terminie wyboru benefitów i przed zatwierdzeniem wyboru.

Kolejne kroki wyboru, termin i zatwierdzenie opisuje strona [Wybór benefitów](wybor-benefitow.md).

Organizator może dodać osobie benefit także poza terminem i po zatwierdzeniu wyboru. Koszt takiego benefitu też pomniejsza punkty osoby.

## Co widzi wolontariusz

Wolontariusz widzi swoje punkty w wydarzeniu:

- punkty z każdego źródła osobno,
- sumę punktów, punkty wydane na benefity i punkty, które zostały mu do wydania.

Przed zatwierdzeniem wyboru system ostrzega, jeśli wolontariuszowi zostały niewydane punkty. Widok wolontariusza opisuje strona [Benefity i karta godzin](../wolontariusz/benefity-i-karta-godzin.md#punkty).

## Pytania otwarte

- TODO(pytanie): czy punkty grupy dodają się do pozostałych punktów osoby, czy są najmniejszą liczbą punktów, jaką osoba ma, np. organizator z 15 punktami grupy i 20 z deklaracji ma 35 czy 20 punktów? W wersji 1 punkty grupy dodają się do pozostałych.
- TODO(pytanie): czy punkty mają zależeć od godzin zadeklarowanych, czy przepracowanych? Słownik przy pojęciu „Benefit” mówi o przepracowanych godzinach. W wersji 1 punkty dają tylko godziny zadeklarowane, a przepracowane niczego nie zmieniają.
- TODO(pytanie): co się dzieje z wybranymi benefitami, gdy osoba traci punkty, np. po usunięciu z działu, po zmianie poziomu albo grupy? W wersji 1 wybrane benefity zostają, a osoba ma zero punktów do wydania.
- TODO(pytanie): czy organizator może przyznać benefit osobie, która nie ma na niego punktów? W wersji 1 może: system nie sprawdza wtedy punktów, a wydane punkty mogą przekroczyć posiadane.
- TODO(pytanie): czy punkty niewykorzystane w jednym wydarzeniu mają przechodzić na następne? W wersji 1 nie przechodzą.
- TODO(pytanie): czy przy poziomie ze stałym zestawem osoba może wydać punkty z grupy benefitów i z korekty na benefity spoza zestawu?
- TODO(pytanie): czy korekta punktów wymaga podania powodu, widocznego dla osoby albo tylko dla organizatorów? W wersji 1 korekta to sama liczba, bez powodu.
