---
sidebar_position: 1
title: Ekran Live
---

# Ekran Live

:::warning[Szkic]
Szkic napisany na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Ekran Live to widok dla wolontariusza w trakcie wydarzenia: pokazuje na telefonie, co osoba robi teraz i co ją czeka. Ta strona opisuje, co ekran pokazuje, co osoba może na nim zrobić i jak działa przy słabym połączeniu.

## Założenia

- Ekran Live jest przeznaczony na telefon i do pracy w biegu: najważniejsza informacja to bieżąca i następna zmiana.
- Ekran pokazuje tylko sprawy zalogowanej osoby w wybranym wydarzeniu. Zmian innych osób nie pokazuje, poza składem własnej zmiany.
- Ekran nie służy do planowania. Zapisy na zmiany i pełny plan opisuje strona [Moje zmiany](../wolontariusz/moje-zmiany.md).
- Na ekranie osoba potwierdza obecność, kończy zadania i odpowiada na zgłoszenia, do których przydzielił ją dyspozytor.
- Ekran można zainstalować na telefonie jako aplikację.
- Ekran odświeża się sam. Bez połączenia pokazuje ostatnie zapisane dane i ich wiek.
- Wydarzenie może wyłączyć ekran Live albo udostępnić go tylko administratorom.

## Co pokazuje ekran

Części ekranu przedstawia tabela 1.

| Część | Co pokazuje | Co osoba może zrobić |
| --- | --- | --- |
| Teraz | Bieżącą zmianę z czasem do końca i następną zmianę z czasem do rozpoczęcia | Potwierdzić obecność, otworzyć szczegóły zmiany |
| Harmonogram | Nadchodzące zmiany osoby; na życzenie także zakończone tego dnia | Otworzyć szczegóły zmiany |
| Zadania | Zadanie osoby na bieżącej zmianie, pozostałe zadania tej zmiany i zgłoszenia, do których osoba jest przydzielona | Zakończyć zadanie, pisać w zgłoszeniu, oznaczyć zgłoszenie jako wykonane |
| Notatki | Notatki prywatne osoby i notatki jej działów | Czytać i dopisywać notatki |
| Powiadomienia | Skrzynkę powiadomień osoby | Przeczytać wiadomość, oznaczyć wszystkie jako przeczytane |
| Ustawienia | Stan powiadomień na urządzenie | Włączyć powiadomienia, wysłać powiadomienie próbne, wylogować się |

*Tabela 1. Części ekranu Live*

Szczegóły zmiany to jej nazwa, godziny, lokalizacja, opis oraz skład: stanowiska i osoby na nich, z obecnością i informacją o zastępstwie.

## Bieżąca i następna zmiana

Bieżąca zmiana to zmiana osoby, która już się zaczęła i jeszcze się nie skończyła. Następna zmiana to najbliższa zmiana osoby, która się jeszcze nie zaczęła. Ekran odlicza czas do końca bieżącej i do początku następnej zmiany według zegara serwera, a nie telefonu.

Gdy osoba nie ma żadnych zmian, ekran mówi o tym wprost i odsyła do planu zmian.

## Potwierdzenie obecności

Osoba potwierdza na ekranie, że stawiła się na zmianie. Może to zrobić od ustawionej liczby minut przed zmianą do jej końca, o ile wydarzenie na to pozwala i dyspozytor nie oznaczył jeszcze jej obecności. Przy swojej zmianie osoba widzi stan obecności. Zasady opisuje strona [Obecność](obecnosc.md).

## Zadania i zgłoszenia

Gdy bieżąca zmiana ma włączone zadania, osoba widzi:

- swoje zadanie – z opisem, notatką i osobami, które wykonują je razem z nią,
- pozostałe zadania zmiany, do których ktoś jest przydzielony.

Osoba oznacza swoje zadanie jako zakończone. Zadania przydziela dyspozytor; osoba nie wybiera ich sama.

Zgłoszenie, do którego dyspozytor przydzielił osobę, ekran pokazuje osobno, także wtedy, gdy osoba nie jest na zmianie. Osoba widzi treść zgłoszenia, miejsce, czas, pozostałe przydzielone osoby oraz rozmowę – bez notatek przeznaczonych tylko dla dyspozytorów. W zgłoszeniu osoba:

- pisze do dyspozytora albo wprost do zgłaszającego i może dołączyć plik,
- oznacza zgłoszenie jako wykonane; znika ono wtedy z jej ekranu.

Zasady zadań i zgłoszeń opisuje strona [Dyspozytor](../zmiany/dyspozytor.md).

## Ekran Live dyspozytora

Dyspozytor zgłoszeń może ustawić jednego bota zgłoszeń na swoim ekranie Live. Ekran pokazuje mu wtedy listę zgłoszeń tego bota i pozwala je obsługiwać z telefonu tak samo jak przy komputerze. Dyspozytor dostaje też powiadomienie o każdym nowym zgłoszeniu tego bota. Ustawienie dotyczy jednego bota naraz: wybór kolejnego zastępuje poprzedni.

Dyspozytor działu widzi dodatkowo notatki dyspozytorskie swoich działów (zob. [Notatki](../organizator/notatki.md)).

## Powiadomienia i instalacja

Ekran zachęca osobę, żeby:

- zainstalowała go na telefonie jako aplikację – otwiera się wtedy jednym dotknięciem,
- włączyła powiadomienia na urządzenie – dostaje wtedy przypomnienia o zmianie i powiadomienia o zadaniach także przy zamkniętej aplikacji.

Osoba może odłożyć obie zachęty. Powiadomienia na urządzenie opisuje strona [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md), a przypomnienia o zmianie – strona [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md#przypomnienie-o-zmianie).

## Odświeżanie i praca bez połączenia

Ekran pobiera dane co minutę, gdy jest otwarty na pierwszym planie, a rozmowy w zgłoszeniach – co 15 sekund. Osoba może odświeżyć dane ręcznie.

Ostatnio pobrane zmiany ekran zapisuje na urządzeniu. Gdy nie ma połączenia, pokazuje zapisane dane z informacją, ile minut temu je pobrał. Czynności, które zmieniają dane – potwierdzenie obecności, zakończenie zadania, wiadomość w zgłoszeniu – wymagają połączenia.

## Ustawienia wydarzenia

Wydarzenie ustawia, czy ekran Live jest dostępny i czy tylko dla administratorów. Ekran nie działa też, gdy wydarzenie ma wyłączone zmiany. Ustawienia opisuje strona [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md).

## Pytania otwarte

- TODO(pytanie): czym ekran Live ma się różnić od strony „Moje zmiany” i czy osoba ma się na nim zapisywać na zmiany? W wersji 1 ekran Live pokazuje tylko przydzielone zmiany i nie pozwala się zapisać.
- TODO(pytanie): czy osoba ma widzieć na ekranie Live obecność innych osób ze swojej zmiany? W wersji 1 widzi ją w składzie zmiany.
- TODO(pytanie): czy potwierdzenie obecności i zakończenie zadania mają działać bez połączenia i wysyłać się później? W wersji 1 bez połączenia nie działają.
- TODO(pytanie): czy osoba ma widzieć zadania, do których nikt nie jest przydzielony, i czy może sama wziąć zadanie? W wersji 1 nie widzi ich i nie może.
- TODO(pytanie): czy aplikacją instalowaną na telefonie ma być tylko ekran Live, czy cały system? W wersji 1 instalacja i zachęta do powiadomień są związane z ekranem Live.
- TODO(pytanie): czy dyspozytor ma móc ustawić na ekranie Live więcej niż jednego bota zgłoszeń? W wersji 1 jednego.
- TODO(pytanie): czy ekran ma pokazywać także niedyspozycyjność oraz przyjazd i wyjazd osoby? W wersji 1 pokazuje tylko zmiany.
- TODO(pytanie): jak długo ekran ma pokazywać zapisane dane bez połączenia i kiedy ma ostrzegać, że są nieaktualne? W wersji 1 pokazuje je bez ograniczenia, z informacją o wieku.
