---
sidebar_position: 2
title: Anonimizacja i usuwanie danych
---

# Anonimizacja i usuwanie danych

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Rejestracja i logowanie”, „Rozpatrywanie aplikacji” oraz „Profil wolontariusza” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Anonimizacja to usunięcie z systemu danych, które pozwalają rozpoznać osobę. Ta strona opisuje, kiedy system wyłącza osobę w wydarzeniu i całe konto, co się dzieje przy anonimizacji i trwałym usunięciu danych oraz kto je wykonuje.

## Założenia

- Wyłączenie działa na dwóch poziomach: w jednym wydarzeniu i dla całego konta.
- Administrator ustala dla wydarzenia termin wyłączenia. Gdy termin minie, system wyłącza osobę w tym wydarzeniu.
- System nie wyłącza w wydarzeniu osoby, która ma ważną umowę na czas nieokreślony.
- Konto staje się nieaktywne, gdy wyłączy je administrator, gdy dane osoby zostaną zanonimizowane albo gdy osoba nie jest już w żadnym wydarzeniu.
- System nie wyłącza konta osoby, która zgodziła się na dłuższe przetwarzanie danych.
- Konto wyłącza tylko administrator albo system. Organizator nie wyłącza kont – może usunąć osobę z wydarzenia.
- Anonimizacja wyłącza konto osoby i usuwa jej aplikacje.
- Pobranie danych osoby, wycofanie zgody i usunięcie danych wykonuje administrator na prośbę osoby. Osoba nie robi tego sama w profilu.
- Anonimizacji i trwałego usunięcia danych nie da się cofnąć.

## Poziomy wyłączenia

Wyłączenie ogranicza dostęp osoby, ale nie usuwa jej danych. Poziomy przedstawia tabela 1.

| Poziom | Kto wyłącza | Skutek |
| --- | --- | --- |
| Wyłączenie w wydarzeniu | System, po terminie wyłączenia wydarzenia | Osoba traci dostęp do spraw tego wydarzenia; nadal może się zalogować i korzystać z innych wydarzeń |
| Konto nieaktywne | Administrator albo system | Osoba nie może korzystać z systemu |

*Tabela 1. Poziomy wyłączenia*

## Wyłączenie w wydarzeniu

Administrator ustala dla wydarzenia termin wyłączenia (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Gdy termin minie, system wyłącza w tym wydarzeniu każdą osobę, która w nim jest, z jednym wyjątkiem: osoby z ważną umową na czas nieokreślony system nie wyłącza (zob. [Grupy umów](../dokumenty/grupy-umow.md)).

Osoba jest w wydarzeniu, gdy ma w nim uczestnictwo albo aplikację oczekującą na rozpatrzenie.

## Wyłączenie konta

Konto staje się nieaktywne w trzech przypadkach:

- wyłącza je administrator,
- dane osoby zostają zanonimizowane,
- osoba nie jest w żadnym wydarzeniu albo została wyłączona we wszystkich swoich wydarzeniach – wtedy konto wyłącza system.

System nie wyłącza konta osoby, która zgodziła się na dłuższe przetwarzanie danych (zob. [Zgoda RODO](zgoda-rodo.md)).

To, co chroni osobę przed wyłączeniem, przedstawia tabela 2.

| Ochrona | Przed czym chroni |
| --- | --- |
| Ważna umowa na czas nieokreślony | Przed wyłączeniem w wydarzeniu |
| Zgoda na dłuższe przetwarzanie danych | Przed wyłączeniem konta przez system |

*Tabela 2. Co chroni osobę przed wyłączeniem*

Żadna z nich nie chroni przed wyłączeniem konta przez administratora.

Przykładowo, osoba brała udział w jednym wydarzeniu, nie ma umowy na czas nieokreślony ani zgody na dłuższe przetwarzanie danych. Po terminie wyłączenia system wyłącza ją w tym wydarzeniu, a ponieważ nie jest w żadnym innym – wyłącza także jej konto.

To, jak osoba wraca do systemu po wyłączeniu konta, opisuje strona [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md#powrót-do-systemu).

## Prośba osoby

Osoba, która chce pobrać swoje dane, wycofać zgodę albo usunąć dane, zgłasza to administratorowi (zob. [Sposoby kontaktu](../wolontariusz/sposoby-kontaktu.md)). Administrator ma do wyboru:

- pobranie danych – przekazuje osobie kopię danych, które system o niej przechowuje,
- anonimizację – usuwa dane, które pozwalają rozpoznać osobę, i zostawia resztę,
- trwałe usunięcie danych – usuwa konto razem ze wszystkim, co do niego należy.

## Anonimizacja

Anonimizację wykonuje administrator. System:

1. Usuwa dane podstawowe osoby: imię, nazwisko, nickname, adres e-mail i kontakt na Telegramie, razem z połączeniem konta z Telegramem.
2. Usuwa zdjęcie profilowe, odpowiedzi na pola niestandardowe, identyfikator Foxcons i dane pobrane z Foxcons.
3. Usuwa notatki zapisane przy osobie.
4. Usuwa aplikacje osoby (zob. [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md)).
5. Wyłącza konto, odbiera uprawnienia administratora i uniemożliwia logowanie.
6. Usuwa poprzednie wersje danych osoby z historii zmian oraz kopie tych danych z dziennika audytu.
7. Zapisuje w dzienniku audytu, kto i kiedy wykonał anonimizację.

W miejsce adresu e-mail i nickname system wpisuje oznaczenie, które nie pozwala rozpoznać osoby. Konto pozostaje w systemie jako zanonimizowane, żeby zachować spójność danych wydarzenia: przydziały do zmian, przepracowane godziny i wpisy dziennika audytu nadal istnieją, ale nie wskazują już konkretnej osoby.

## Trwałe usunięcie danych

Trwałe usunięcie wykonuje administrator. System usuwa konto razem ze wszystkim, co do niego należy: aplikacjami, uczestnictwem, członkostwami w działach, umowami i wygenerowanymi dokumentami. Usuwa też poprzednie wersje danych osoby z historii zmian i kopie tych danych z dziennika audytu. W dzienniku audytu zostaje wpis, kto i kiedy usunął konto.

Różnice między anonimizacją a trwałym usunięciem przedstawia tabela 3.

| Co się dzieje | Anonimizacja | Trwałe usunięcie |
| --- | --- | --- |
| Dane, które pozwalają rozpoznać osobę | Usunięte | Usunięte |
| Konto | Zostaje, nieaktywne i bez danych | Usunięte |
| Przydziały, godziny, członkostwa | Zostają, bez wskazania osoby | Usunięte |
| Aplikacje | Usunięte | Usunięte |
| Kiedy stosować | Gdy wydarzenie potrzebuje zachować dane o pracy | Gdy osoba żąda usunięcia wszystkiego |

*Tabela 3. Anonimizacja a trwałe usunięcie danych*

## Ślad w dzienniku audytu

Wyłączenie konta, anonimizację i trwałe usunięcie system zapisuje w dzienniku audytu razem z osobą, która je wykonała. Wyłączenia wykonane przez system zapisuje jako jeden wpis z listą kont. Dziennik opisuje strona [Dziennik audytu](../administrator/dziennik-audytu.md).

## Pytania otwarte

- TODO(pytanie): co anonimizacja ma zrobić z umowami, skanami i wygenerowanymi dokumentami osoby? Zawierają jej imię, nazwisko i często dane wrażliwe. W wersji 1 anonimizacja ich nie rusza – pliki i umowy zostają przypisane do zanonimizowanego konta.
- TODO(pytanie): ustalenie mówi, że anonimizacja usuwa aplikacje osoby. W wersji 1 aplikacje zostają razem z odpowiedziami z formularza. Czy usuwać całe aplikacje, czy tylko odpowiedzi?
- TODO(pytanie): co anonimizacja ma zrobić z wiadomościami wysłanymi do osoby, notatkami o niej w działach i zgłoszeniami dyspozytorskimi? W wersji 1 zostają bez zmian, razem z treścią.
- TODO(pytanie): czy trwałe usunięcie ma kasować także pliki: skany umów, wygenerowane dokumenty i zdjęcie? W wersji 1 system usuwa zapisy o plikach, ale same pliki zostają na serwerze i w kopiach zapasowych.
- TODO(pytanie): jak ma działać wyłączenie w wydarzeniu? W wersji 1 nie ma go wcale: nie ma terminu wyłączenia ustawianego przez administratora, a wydarzenie staje się nieaktywne dla wszystkich dzień po dacie zakończenia.
- TODO(pytanie): kiedy system ma wyłączać konto? W wersji 1 wyłącza konto osoby, która nie jest członkiem ani organizatorem działu w żadnym aktywnym wydarzeniu; nie bierze pod uwagę uczestnictwa bez działu, aplikacji oczekującej ani umowy na czas nieokreślony.
- TODO(pytanie): ustalenie mówi, że konto wyłączone przez administratora włącza tylko administrator. W wersji 1 system nie rozróżnia, kto wyłączył konto, i sam włącza z powrotem każde konto osoby, która jest członkiem działu w aktywnym wydarzeniu.
- TODO(pytanie): czy wyłączanie ma działać samo, codziennie? W wersji 1 sprawdzenie wymaga ręcznego uruchomienia przez administratora technicznego.
- TODO(pytanie): w jakiej postaci administrator przekazuje osobie jej dane? W wersji 1 nie ma pobrania danych jednej osoby; jest tylko eksport listy wolontariuszy do pliku CSV.
- TODO(pytanie): czy system ma sam anonimizować konta nieaktywne po określonym czasie? W wersji 1 nie anonimizuje niczego sam, więc dane osób z wyłączonym kontem zostają bezterminowo.
