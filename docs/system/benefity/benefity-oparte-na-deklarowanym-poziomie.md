---
sidebar_position: 4
title: Benefity oparte na deklarowanym poziomie
---

# Benefity oparte na deklarowanym poziomie

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Aplikacja wolontariacka” oraz „Rozpatrywanie aplikacji”, uzupełniony na podstawie działania wersji 1 i odpowiedzi użytkownika. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Benefity oparte na deklarowanym poziomie to sposób przyznawania benefitów, w którym osoba deklaruje poziom benefitów zamiast godzin. Poziom daje osobie benefity i wyznacza, ile godzin musi przepracować. Ta strona opisuje, z czego składa się poziom, jak osoba go deklaruje i co z niego wynika.

## Założenia

- Poziomy są zdefiniowane z góry, a ich lista jest wspólna dla wydarzenia.
- Osoba deklaruje poziom w formularzu aplikacji wolontariackiej: osobno dla każdego działu albo jeden dla całego wydarzenia, zależnie od ustawienia wydarzenia.
- Poziom daje benefity na jeden z dwóch sposobów, zależnie od ustawienia wydarzenia: stały zestaw benefitów albo punkty, za które osoba wybiera benefity.
- Poziom wyznacza wymagane godziny: najmniejszą liczbę godzin, które osoba musi przepracować w dziale, dla którego go zadeklarowała, albo w całym wydarzeniu, gdy poziom jest jeden dla wydarzenia.
- Wymagane godziny poziomu są godzinami zadeklarowanymi osoby. Karta godzin porównuje z nimi godziny zaplanowane i przepracowane tak samo jak przy benefitach opartych na karcie godzin.
- Akceptacja aplikacji blokuje poziom – od tej chwili zmienia go tylko organizator.
- O zmianie poziomu wprowadzonej przez organizatora wolontariusz dostaje powiadomienie.

## Poziomy a wydarzenie

Listę poziomów ustawia administrator w ustawieniach wydarzenia (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Każde wydarzenie ma własną listę; poziom z jednego wydarzenia nie przechodzi na następne.

Wydarzenie, które przyznaje benefity oparte na deklarowanym poziomie, ustala:

- czy osoba deklaruje poziom osobno dla każdego działu, czy jeden dla całego wydarzenia,
- czy poziom daje stały zestaw benefitów, czy punkty.

Formularz aplikacji ma wtedy krok deklaracji poziomu zamiast deklaracji godzin (zob. [Aplikacja wolontariacka](../wolontariusz/aplikacja.md)).

## Z czego składa się poziom

Cechy poziomu przedstawia tabela 1.

| Cecha | Opis |
| --- | --- |
| Nazwa | Niepowtarzalna w wydarzeniu, podawana w językach systemu |
| Opis | Co poziom daje wolontariuszowi |
| Wymagane godziny | Najmniejsza liczba godzin, które osoba musi przepracować na tym poziomie |
| Zestaw benefitów | Benefity, które osoba dostaje na tym poziomie; gdy wydarzenie przyznaje stały zestaw |
| Punkty | Liczba punktów, którą poziom daje osobie; gdy wydarzenie przyznaje punkty |
| Kolejność | Miejsce poziomu na liście |

*Tabela 1. Cechy poziomu benefitów*

Przykładowo, wydarzenie ze stałymi zestawami definiuje „Poziom 1” z 10 wymaganymi godzinami i zestawem „koszulka, posiłek” oraz „Poziom 2” z 20 wymaganymi godzinami i zestawem „koszulka, posiłek, nocleg”.

## Deklaracja poziomu

1. Osoba deklaruje poziom w formularzu aplikacji: osobno dla każdego działu, do którego aplikuje, albo jeden dla całego wydarzenia, zależnie od ustawienia wydarzenia.
2. Osoba widzi przy każdym poziomie wymagane godziny oraz zestaw benefitów albo punkty.
3. Rozpatrujący widzi zadeklarowany poziom przy aplikacji (zob. [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md)).
4. Dopóki aplikacja czeka na decyzję, osoba może zmienić poziom.
5. Akceptacja aplikacji blokuje poziom. Od tej chwili zmienia go tylko organizator.

## Benefity z poziomu

To, co osoba dostaje z poziomu, zależy od ustawienia wydarzenia. Oba warianty przedstawia tabela 2.

| Wariant | Co osoba dostaje | Czy wybiera benefity |
| --- | --- | --- |
| Stały zestaw | Wszystkie benefity z zestawu swojego poziomu | Nie |
| Punkty | Punkty poziomu | Tak, za punkty (zob. [Wybór benefitów](wybor-benefitow.md)) |

*Tabela 2. Warianty benefitów z poziomu*

Sposób liczenia punktów opisuje strona [Punkty KC](punkty-kc.md). Poziom nie ogranicza, które benefity osoba widzi – robi to grupa benefitów (zob. [Wybór benefitów](wybor-benefitow.md#grupy-benefitów)).

Osoba bez poziomu nie dostaje benefitów z poziomu.

## Wymagane godziny

Poziom wyznacza najmniejszą liczbę godzin, które osoba musi przepracować. Gdzie musi je przepracować, zależy od ustawienia wydarzenia:

- poziom osobno dla każdego działu – w dziale, dla którego osoba zadeklarowała poziom,
- jeden poziom dla wydarzenia – łącznie we wszystkich działach wydarzenia.

Wymagane godziny są godzinami zadeklarowanymi osoby. Karta godzin pokazuje je obok godzin zaplanowanych i przepracowanych i pokazuje, czy deklaracja jest zrealizowana (zob. [Karta godzin](karta-godzin.md#porównanie-godzin)).

Przykładowo, osoba deklaruje „Poziom 1” (10 godzin) w dziale A i „Poziom 2” (20 godzin) w dziale B. Musi przepracować co najmniej 10 godzin dla działu A i 20 dla działu B; 30 godzin przepracowanych w samym dziale B nie realizuje deklaracji w dziale A.

## Zmiana poziomu przez organizatora

Organizator działu osoby i administrator mogą zmienić poziom osoby albo go usunąć – także po akceptacji aplikacji i dla wielu osób naraz. Po zmianie:

- benefity albo punkty osoby oraz jej wymagane godziny zmieniają się od razu,
- osoba dostaje powiadomienie (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)),
- system zapisuje zmianę w dzienniku audytu.

Gdy administrator usunie poziom z listy wydarzenia, osoby, które go miały, zostają bez poziomu.

## Pytania otwarte

- TODO(pytanie): co się dzieje, gdy osoba nie przepracuje wymaganych godzin poziomu – traci benefity, organizator obniża jej poziom, czy karta godzin tylko pokazuje, że deklaracja nie jest zrealizowana? W wersji 1 deklarowanego poziomu nie ma; grupa benefitów ma tylko tekstowy opis wymagania, którego system nie sprawdza.
- TODO(pytanie): czy wymagane godziny poziomu dzielą się na etapy karty godzin (przed wydarzeniem, w trakcie, po nim), czy są jedną liczbą na cały czas wydarzenia?
- TODO(pytanie): jakie benefity dostaje osoba, która ma różne poziomy w kilku działach – zestaw albo punkty z najwyższego poziomu, z poziomu działu głównego czy sumę?
- TODO(pytanie): czy osoba widzi listę wszystkich poziomów także po akceptacji aplikacji, tak jak listę grup benefitów?
- TODO(pytanie): czy w wariancie ze stałym zestawem organizator może dodać osobie benefit spoza zestawu albo zabrać benefit z zestawu?
- TODO(pytanie): co się dzieje z wybranymi benefitami, gdy organizator obniży osobie poziom i osoba ma mniej punktów, niż wydała?
- TODO(pytanie): gdy wydarzenie ustawia jeden poziom dla całego wydarzenia, a osoba aplikuje do kilku działów – która akceptacja blokuje poziom: pierwsza czy akceptacja w dziale głównym?
- TODO(pytanie): czy rozpatrujący może zmienić poziom przy akceptacji aplikacji, np. zaakceptować osobę na niższym poziomie, niż zadeklarowała?
- TODO(pytanie): czy usunięcie poziomu, który ktoś już ma, powinno być zablokowane albo wymagać potwierdzenia?
