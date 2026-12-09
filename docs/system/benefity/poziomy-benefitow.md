---
sidebar_position: 4
title: Poziomy benefitów
---

# Poziomy benefitów

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Aplikacja wolontariacka” oraz „Rozpatrywanie aplikacji” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Poziom benefitów to jeden z poziomów zdefiniowanych z góry dla wydarzenia, który daje wolontariuszowi ustaloną liczbę punktów. Ta strona opisuje, z czego składa się poziom, jak osoba go wybiera i co z niego wynika dla benefitów.

## Założenia

- Poziomy są zdefiniowane z góry, a ich lista jest wspólna dla wydarzenia.
- Osoba wybiera poziom w formularzu aplikacji wolontariackiej: osobno dla każdego działu albo jeden dla całego wydarzenia, zależnie od ustawienia wydarzenia.
- Akceptacja aplikacji blokuje poziom – od tej chwili zmienia go tylko organizator.
- Poziom daje ustaloną liczbę punktów, za które wolontariusz wybiera benefity.
- Benefit może być dostępny tylko dla wybranych poziomów.
- Poziom opisuje, czego wydarzenie oczekuje od wolontariusza, np. najmniejszą liczbę godzin pracy. System nie sprawdza sam, czy wolontariusz to oczekiwanie spełnił.
- O zmianie poziomu wprowadzonej przez organizatora wolontariusz dostaje powiadomienie.

## Poziomy a wydarzenie

Listę poziomów ustawia administrator w ustawieniach wydarzenia (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Każde wydarzenie ma własną listę; poziom z jednego wydarzenia nie przechodzi na następne.

Z poziomów korzysta wydarzenie, które przyznaje benefity oparte na poziomach (zob. [Założenia systemu benefitów](zalozenia.md)). Formularz aplikacji ma wtedy krok wyboru poziomu zamiast deklaracji godzin (zob. [Aplikacja wolontariacka](../wolontariusz/aplikacja.md)). Karta godzin działa wtedy niezależnie od benefitów (zob. [Karta godzin](karta-godzin.md)).

## Z czego składa się poziom

Cechy poziomu przedstawia tabela 1.

| Cecha | Opis |
| --- | --- |
| Nazwa | Niepowtarzalna w wydarzeniu, podawana w językach systemu |
| Opis | Co poziom daje wolontariuszowi |
| Wymaganie | Czego wydarzenie oczekuje od wolontariusza na tym poziomie, np. „minimum 20 godzin pracy” |
| Punkty | Liczba punktów, którą poziom daje wolontariuszowi |
| Kolejność | Miejsce poziomu na liście |
| Widoczność na liście | Czy wolontariusze widzą poziom na liście wszystkich poziomów wydarzenia |

*Tabela 1. Cechy poziomu benefitów*

Przykładowo, wydarzenie definiuje poziom „Poziom 2” z wymaganiem „minimum 20 godzin pracy” i 20 punktami oraz poziom „Poziom 3” z wymaganiem „minimum 30 godzin pracy” i 35 punktami.

## Wybór poziomu

1. Osoba wybiera poziom w formularzu aplikacji: osobno dla każdego działu, do którego aplikuje, albo jeden dla całego wydarzenia, zależnie od ustawienia wydarzenia.
2. Rozpatrujący widzi wybrany poziom przy aplikacji (zob. [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md)).
3. Dopóki aplikacja czeka na decyzję, osoba może zmienić poziom.
4. Akceptacja aplikacji blokuje poziom. Od tej chwili zmienia go tylko organizator.

## Co wynika z poziomu

Poziom wpływa na benefity na dwa sposoby:

- punkty – poziom dodaje wolontariuszowi swoją liczbę punktów; sposób liczenia punktów opisuje strona [Założenia systemu benefitów](zalozenia.md),
- dostęp do benefitów – benefit przypisany do wybranych poziomów widzi tylko osoba, która ma jeden z nich; benefit bez przypisanych poziomów jest dostępny na każdym poziomie (zob. [Wybór benefitów](wybor-benefitow.md)).

Osoba bez poziomu nie ma punktów z poziomu i nie widzi benefitów przypisanych do poziomów.

## Lista wszystkich poziomów

Wolontariusz widzi swój poziom oraz listę wszystkich poziomów wydarzenia z opisem, wymaganiem i punktami. Dzięki temu wie, co dałby mu inny poziom. Wydarzenie może:

- ukryć pojedynczy poziom na tej liście, np. poziom przeznaczony dla wąskiej grupy,
- ukryć całą listę – wolontariusz widzi wtedy tylko swój poziom.

## Zmiana poziomu przez organizatora

Organizator działu osoby i administrator mogą zmienić poziom osoby albo go usunąć – także po akceptacji aplikacji i dla wielu osób naraz. Po zmianie:

- punkty osoby zmieniają się od razu,
- osoba dostaje powiadomienie (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)),
- system zapisuje zmianę w dzienniku audytu.

Gdy administrator usunie poziom z listy wydarzenia, osoby, które go miały, zostają bez poziomu.

## Pytania otwarte

- TODO(pytanie): który poziom daje punkty, gdy osoba ma kilka zaakceptowanych aplikacji z różnymi poziomami – najwyższy, poziom działu głównego czy suma? W wersji 1 osoba ma jeden poziom na całe wydarzenie, a nie na aplikację.
- TODO(pytanie): czy osoba naprawdę wybiera poziom sama w formularzu aplikacji? W wersji 1 formularz o poziom nie pyta, a poziom przypisuje organizator.
- TODO(pytanie): czy system ma sprawdzać wymaganie poziomu, np. porównywać godziny zaplanowane albo przepracowane z liczbą godzin wymaganą na poziomie? W wersji 1 wymaganie jest tylko opisem i niczego nie blokuje.
- TODO(pytanie): co się dzieje z wybranymi benefitami, gdy organizator obniży osobie poziom i osoba ma mniej punktów, niż wydała, albo straci dostęp do benefitu przypisanego do poziomu? W wersji 1 wybrane benefity zostają.
- TODO(pytanie): gdy wydarzenie ustawia jeden poziom dla całego wydarzenia, a osoba aplikuje do kilku działów – która akceptacja blokuje poziom: pierwsza czy akceptacja w dziale głównym?
- TODO(pytanie): gdy osoba ma różne poziomy w różnych działach, który poziom decyduje o dostępie do benefitów przypisanych do poziomów?
- TODO(pytanie): czy rozpatrujący może zmienić poziom przy akceptacji aplikacji, np. zaakceptować osobę na niższym poziomie, niż wybrała? W wersji 1 poziom zmienia się osobno, poza rozpatrywaniem aplikacji.
- TODO(pytanie): czy usunięcie poziomu, który ktoś już ma, powinno być zablokowane albo wymagać potwierdzenia? W wersji 1 poziom znika bez ostrzeżenia i bez powiadomienia osób.
