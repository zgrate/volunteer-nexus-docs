---
sidebar_position: 3
title: Benefity oparte na karcie godzin
---

# Benefity oparte na karcie godzin

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Aplikacja wolontariacka”, „Rozpatrywanie aplikacji”, „Definicje i podstawowe typy zmian” oraz „Działy i zespoły” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

W benefitach opartych na karcie godzin punkty na benefity wynikają z zadeklarowanych godzin. Ta strona opisuje deklarację godzin, prośbę o zmianę deklaracji i przeliczanie godzin na punkty. Samą kartę godzin, etapy i przepracowane godziny opisuje strona [Karta godzin](karta-godzin.md).

## Założenia

- Osoba deklaruje godziny w aplikacji wolontariackiej osobno dla każdego działu i każdego etapu karty godzin.
- Do deklaracji osoba może dodać notatkę.
- Zadeklarowane godziny dają punkty według przeliczników wydarzenia. Za punkty wolontariusz wybiera benefity.
- Wolontariusz poprawia deklarację sam, dopóki nie jest zablokowana: w formularzu aplikacji albo na stronie [Benefity i karta godzin](../wolontariusz/benefity-i-karta-godzin.md).
- Akceptacja aplikacji blokuje deklarację – od tej chwili zmienia ją tylko organizator. Wolontariusz może poprosić o zmianę w systemie.

## Ustawienia wydarzenia

Wydarzenie, które przyznaje benefity oparte na karcie godzin, ustala:

- przelicznik godzin na punkty, osobno dla każdego etapu,
- największą liczbę godzin, jaką osoba może zadeklarować w każdym etapie,
- tytuł i treść objaśnienia, które osoba widzi przy deklaracji.

Każdy etap ma własny przelicznik i własny limit deklaracji. Przykładowo, wydarzenie może wyżej cenić godziny przygotowań niż godziny na miejscu. Granice etapów opisuje strona [Karta godzin](karta-godzin.md#etapy), a ustawienia – strona [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md).

## Deklaracja godzin

1. Osoba wpisuje w formularzu aplikacji godziny dla każdego działu, do którego aplikuje, osobno dla każdego etapu. Może dopisać notatkę.
2. System sprawdza, czy godziny są liczbami całkowitymi nie mniejszymi niż zero i czy nie przekraczają limitu etapu.
3. Osoba od razu widzi, ile punktów wynika z jej deklaracji.
4. Rozpatrujący widzi godziny zadeklarowane dla swojego działu, punkty i notatkę, a także godziny z pozostałych aplikacji osoby (zob. [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md)).
5. Dopóki deklaracja nie jest zablokowana, osoba może ją zmienić, także poza formularzem aplikacji, na stronie [Benefity i karta godzin](../wolontariusz/benefity-i-karta-godzin.md).
6. Akceptacja aplikacji blokuje deklarację.

Formularz aplikacji opisuje strona [Aplikacja wolontariacka](../wolontariusz/aplikacja.md).

### Prośba o zmianę deklaracji

Po akceptacji aplikacji wolontariusz nie zmienia deklaracji sam. Gdy chce ją zmienić, wysyła w systemie prośbę o zmianę deklaracji. Organizator zmienia deklarację albo odrzuca prośbę. Sama prośba niczego w deklaracji nie zmienia.

### Zmiana deklaracji przez organizatora

Po akceptacji deklarację zmienia organizator działu osoby albo administrator. Organizator może:

- zmienić godziny w każdym etapie i notatkę,
- odblokować deklarację, żeby osoba poprawiła ją sama, i zablokować ją ponownie,
- wpisać godziny ponad limit etapu – system pokazuje wtedy ostrzeżenie, ale zapisuje zmianę.

Zmiana deklaracji od razu zmienia punkty osoby. Osoba dostaje powiadomienie o zmianie (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)), a system zapisuje zmianę w dzienniku audytu.

## Punkty z deklaracji

System mnoży godziny każdego etapu przez przelicznik tego etapu, sumuje wyniki i zaokrągla sumę w dół do pełnych punktów.

Przykładowo, przeliczniki wynoszą 1,5 punktu za godzinę przed wydarzeniem, 1 punkt za godzinę w trakcie i 1 punkt za godzinę po nim. Osoba deklaruje 5, 20 i 2 godziny. Dostaje 7,5 + 20 + 2 = 29,5, czyli 29 punktów.

Punkty z deklaracji są jednym ze źródeł punktów wolontariusza. Pozostałe źródła i sposób wydawania punktów opisują strony [Założenia systemu benefitów](zalozenia.md) i [Wybór benefitów](wybor-benefitow.md).

## Pytania otwarte

- TODO(pytanie): czy osoba deklaruje godziny osobno dla każdego działu już w aplikacji? W wersji 1 osoba podaje jedną deklarację na całe wydarzenie, a na działy i zespoły rozdziela ją dopiero organizator.
- TODO(pytanie): czy limit godzin w etapie dotyczy jednego działu, czy sumy godzin osoby we wszystkich działach? W wersji 1 dotyczy sumy na całe wydarzenie. Limit, którego nikt nie ustawił, wynosi w wersji 1 zero i nie pozwala zadeklarować niczego.
- TODO(pytanie): co blokuje akceptacja jednej aplikacji, gdy osoba aplikuje do kilku działów – deklarację dla tego działu czy wszystkie? W wersji 1 pierwsza akceptacja blokuje całą deklarację.
- TODO(pytanie): czy osoba ma móc sama zatwierdzić deklarację przed decyzją o aplikacji? W wersji 1 może, i od tej chwili już jej nie zmienia.
- TODO(pytanie): co się dzieje, gdy osoba przepracuje mniej godzin, niż zadeklarowała – traci punkty albo benefity? W wersji 1 nic się nie dzieje: punkty zależą tylko od deklaracji, a karta godzin pokazuje jedynie, że deklaracja nie jest zrealizowana.
- TODO(pytanie): czy deklaracja ma sięgać poziomu zespołu? Ustalenia mówią o działach. W wersji 1 godziny przepracowane i rozdzielone przez organizatora mogą wskazywać zespół.
- TODO(pytanie): czy odblokowanie deklaracji przez organizatora zostaje, skoro po akceptacji deklarację zmienia tylko organizator, a wolontariusz prosi o zmianę w systemie? Jeśli zostaje: czy odblokowana deklaracja blokuje się sama, np. gdy osoba zapisze poprawkę, czy zawsze blokuje ją ponownie organizator?
- TODO(pytanie): kto dostaje prośbę o zmianę deklaracji – organizator działu, którego dotyczy deklaracja, czy każda osoba, która może ją zmienić? Czy odrzucenie prośby wymaga powodu?
