---
sidebar_position: 2
title: Ekran Conops
---

# Ekran Conops

:::warning[Szkic]
Szkic zebrany z ustaleń ze strony „Słownik pojęć” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Ekran Conops to ekran pokazujący bieżące i nadchodzące zmiany wybranych działów lub lokalizacji, wyświetlany na osobnym urządzeniu, np. na monitorze w pokoju działu. Ta strona opisuje, co ekran pokazuje, jak się go ustawia i jak urządzenie uzyskuje do niego dostęp.

## Założenia

- Ekran Conops należy do jednego wydarzenia. Wydarzenie może mieć wiele ekranów.
- Ekran działa bez logowania. Urządzenie otwiera go odnośnikiem z kluczem przypisanym do tego jednego ekranu.
- Ekran tylko pokazuje dane. Jedyną czynnością, którą można na nim wykonać, jest potwierdzenie obecności identyfikatorem.
- Ekran pokazuje zmiany trwające, najbliższe i kilka kolejnych. Zakończonych zmian nie pokazuje.
- Ekran odświeża się sam i działa bez obsługi przez całe wydarzenie.
- Gdy urządzenie traci połączenie, ekran pokazuje ostatnie zapisane dane i czas ich pobrania.
- Wydarzenie może wyłączyć ekrany Conops.

## Co pokazuje ekran

Ekran dzieli zmiany na trzy grupy, które przedstawia tabela 1.

| Grupa | Które zmiany |
| --- | --- |
| Trwające | Zmiany, które już się zaczęły i jeszcze się nie skończyły |
| Następne | Zmiany z najbliższą godziną rozpoczęcia; gdy kilka zaczyna się o tej samej godzinie, ekran pokazuje wszystkie |
| Później | Najwyżej cztery kolejne zmiany |

*Tabela 1. Grupy zmian na ekranie Conops*

Przy każdej zmianie ekran pokazuje:

- nazwę, godziny i lokalizację; przy zmianie trwającej także czas do jej końca,
- stanowiska z działem oraz liczbą osób obsadzonych i potrzebnych,
- osoby na stanowisku – nickname, obecność i zadanie, które osoba teraz wykonuje.

Ekran pokazuje też zegar z czasem wydarzenia, swoją nazwę i ustawiony wybór działów i lokalizacji. Innych danych osób, np. imienia i nazwiska albo kontaktu, nie pokazuje.

## Wybór zmian

Ekran ma listę działów i listę lokalizacji. System wybiera stanowiska, a nie całe zmiany: ze zmiany łączącej kilka działów ekran pokazuje tylko pasujące stanowiska. Sposoby wyboru przedstawia tabela 2.

| Ustawienie | Co ekran pokazuje |
| --- | --- |
| Bez działów i bez lokalizacji | Wszystkie zmiany wydarzenia |
| Tylko działy | Stanowiska wybranych działów |
| Tylko lokalizacje | Stanowiska na zmianach w wybranych lokalizacjach |
| Działy i lokalizacje, tryb „wszystkie” | Stanowiska wybranych działów na zmianach w wybranych lokalizacjach |
| Działy i lokalizacje, tryb „dowolne” | Stanowiska wybranych działów oraz wszystkie stanowiska na zmianach w wybranych lokalizacjach |

*Tabela 2. Wybór zmian na ekranie Conops*

Przykładowo, ekran przy wejściu głównym ma dział Ochrona, lokalizację „Wejście główne” i tryb „wszystkie”. Pokazuje tylko osoby z Ochrony pracujące przy wejściu głównym, bez pozostałych posterunków Ochrony i bez innych działów przy wejściu.

## Dostęp urządzenia

Przy tworzeniu ekranu system generuje klucz i pokazuje go jeden raz, w odnośniku do ekranu. Osoba, która ustawia ekran, otwiera odnośnik na urządzeniu. Urządzenie nie loguje się na żadne konto.

Zasady dostępu:

- klucz daje dostęp tylko do danych tego jednego ekranu,
- klucz można wygenerować ponownie; poprzedni odnośnik przestaje wtedy działać,
- wyłączenie ekranu wyłącza jego klucz, a ponowne włączenie go przywraca,
- usunięcie ekranu unieważnia klucz na stałe,
- gdy klucz jest nieprawidłowy albo wydarzenie wyłączyło ekrany Conops, urządzenie pokazuje komunikat zamiast danych.

Klucze opisuje strona [Klucze API](../administrator/klucze-api.md).

## Odświeżanie i praca bez połączenia

Ekran pobiera dane co 30 sekund, także wtedy, gdy nie jest na pierwszym planie. Gdy pobranie się nie uda, ekran zostawia ostatnie dane, pokazuje czas ostatniej aktualizacji i próbuje dalej. Po ponownym otwarciu bez połączenia ekran pokazuje dane zapisane na urządzeniu, nie starsze niż doba.

## Potwierdzanie obecności identyfikatorem

Do urządzenia z ekranem można podłączyć czytnik identyfikatorów. Osoba przykłada identyfikator, a system potwierdza jej obecność na zmianach, które pokazuje ten ekran. Ekran wyświetla wynik: kto i na jakiej zmianie został potwierdzony albo dlaczego się nie udało. Zasady opisuje strona [Obecność](obecnosc.md#potwierdzenie-identyfikatorem).

Potwierdzanie identyfikatorem wymaga połączenia wydarzenia z Foxcons. Bez niego ekran pokazuje zmiany, ale nie przyjmuje odczytów.

## Kto ustawia ekrany

Ekrany tworzy, zmienia, wyłącza i usuwa:

- administrator – wszystkie ekrany wydarzenia,
- operator zmian – ekrany, których wszystkie działy sam planuje.

Ekran bez wybranych działów pokazuje całe wydarzenie, więc ustawia go tylko administrator. Operator zmian widzi ekrany, na których jest co najmniej jeden jego dział. System zapisuje utworzenie, zmianę, usunięcie ekranu i wygenerowanie nowego klucza w dzienniku audytu.

## Pytania otwarte

- TODO(pytanie): skąd nazwa „Conops” i czy ma zostać nazwą w interfejsie? W wersji 1 interfejs używa nazwy „Ekran Conops” bez wyjaśnienia.
- TODO(pytanie): czy ekran bez logowania może pokazywać nickname i obecność osób, skoro stoi w miejscu dostępnym dla innych? W wersji 1 pokazuje nickname, obecność i bieżące zadanie każdemu, kto widzi ekran.
- TODO(pytanie): kto ma tworzyć ekrany – operator zmian, dyspozytor czy osoba z osobnym uprawnieniem? W wersji 1 administrator wydarzenia oraz operator zmian wszystkich działów ekranu; dyspozytor nie może.
- TODO(pytanie): czy ekran ma pokazywać braki w obsadzie siatki godzin, czyli wymaganie obsady? W wersji 1 pokazuje tylko liczbę miejsc stanowiska.
- TODO(pytanie): czy klucz ekranu ma wygasać po wydarzeniu? W wersji 1 działa, dopóki ktoś nie wyłączy albo nie usunie ekranu.
- TODO(pytanie): ile kolejnych zmian ma pokazywać grupa „Później” i czy ma to być ustawienie ekranu? W wersji 1 zawsze cztery.
- TODO(pytanie): czy czytnik ma działać bez połączenia i wysyłać odczyty później? W wersji 1 odczyt bez połączenia przepada, a ekran pokazuje błąd.
- TODO(pytanie): w jakim języku działa ekran? W wersji 1 w języku przeglądarki urządzenia; nie ma ustawienia języka dla ekranu.
