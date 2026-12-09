---
sidebar_position: 1
title: Szablony dokumentów
---

# Szablony dokumentów

:::warning[Szkic]
Szkic napisany na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Szablon dokumentu to wzór, z którego system tworzy dokumenty dla osób, np. umowę wolontariacką albo zaświadczenie. Ta strona opisuje, z czego składa się szablon, jakie dane system do niego wstawia i kto zarządza szablonami.

## Założenia

- Szablon ma treść z miejscami na dane. Przy generowaniu system wstawia w nie dane osoby, wydarzenia i podpisujących.
- Szablon należy do jednego wydarzenia albo jest wspólny dla wszystkich wydarzeń.
- Szablon może mieć własne pola, które generujący wypełnia osobno dla każdej osoby.
- Szablon może należeć do grup umów. Umowa utworzona z szablonu należy wtedy do tych samych grup.
- Administrator może oznaczyć szablon do samodzielnego generowania. Z takiego szablonu osoba sama generuje dokument dla siebie.
- System sprawdza treść szablonu i pokazuje podgląd na przykładowych danych, zanim szablon zostanie użyty.
- Szablonu, z którego powstał już dokument, nie da się usunąć. Staje się nieaktywny.
- Odpowiedzi na pola wrażliwe nie wolno wstawiać do dokumentu, który trafia do podpisu osobie spoza administracji.
- Szablonami zarządza administrator.

## Z czego składa się szablon

Elementy szablonu przedstawia tabela 1.

| Element | Opis |
| --- | --- |
| Nazwa | Wymagana. Jest też domyślnym typem umowy tworzonej z szablonu |
| Opis | Niewymagany; informacja dla osób, które wybierają szablon |
| Treść | Tekst dokumentu z miejscami na dane |
| Wydarzenie | Wydarzenie, do którego należy szablon; puste oznacza szablon wspólny |
| Domyślny format | Format podglądu i format podpowiadany przy generowaniu: PDF, HTML albo Markdown |
| Grupy umów | Grupy, do których należą umowy tworzone z szablonu (zob. [Grupy umów](grupy-umow.md)) |
| Pola wpisywane przy generowaniu | Własne pola szablonu, wypełniane osobno dla każdej osoby |
| Samodzielne generowanie | Czy osoba może sama wygenerować dokument z tego szablonu (zob. [Generowanie dokumentów](generowanie-dokumentow.md#samodzielne-generowanie-dokumentu)) |
| Aktywność | Nieaktywnego szablonu nie da się wybrać przy generowaniu |

*Tabela 1. Elementy szablonu dokumentu*

## Dane wstawiane do dokumentu

Miejsce na dane wskazuje, skąd system bierze wartość. Dostępne dane przedstawia tabela 2.

| Dane | Co zawierają |
| --- | --- |
| Osoba, której dotyczy dokument | Imię, nazwisko, imię i nazwisko razem, adres e-mail, nickname |
| Odpowiedzi osoby na pola niestandardowe | Odpowiedzi na pola wydarzenia, do którego należy szablon; odpowiedzi na pola wrażliwe są dostępne osobno |
| Podpisujący | Te same dane co dla osoby oraz rola w umowie – osobno dla pierwszego, drugiego i kolejnych podpisujących, w kolejności podpisywania |
| Wydarzenie | Nazwa, lokalizacja, data rozpoczęcia i zakończenia – tylko w szablonie należącym do wydarzenia |
| Pola wpisywane przy generowaniu | Wartości wpisane przez generującego dla tej osoby |
| Pozostałe | Data wygenerowania oraz imię i nazwisko osoby, która generuje dokument |

*Tabela 2. Dane, które system wstawia do dokumentu*

Szablon może uzależnić fragment treści od danych, np. pokazać akapit tylko wtedy, gdy osoba odpowiedziała na dane pytanie.

Szablon, który odwołuje się do podpisujących, wymaga umowy z odpowiednią liczbą podpisujących. Przykładowo, szablon z danymi drugiego podpisującego da się wygenerować tylko razem z umową, którą podpisują co najmniej dwie osoby (zob. [Generowanie dokumentów](generowanie-dokumentow.md)).

Pola niestandardowe i pola wrażliwe opisuje strona [Pola niestandardowe](../administrator/pola-niestandardowe.md).

## Pola wpisywane przy generowaniu

Pole wpisywane przy generowaniu to tekst, którego nie ma w profilu osoby, a który ma się znaleźć w jej dokumencie, np. opis wykonanej pracy w zaświadczeniu. Pole ma:

- etykietę – widzi ją generujący,
- wartość domyślną – system używa jej, gdy generujący nic nie wpisze,
- oznaczenie, czy tekst może mieć wiele linii.

Szablon może mieć najwyżej 20 takich pól. Wartość pola może mieć najwyżej 5000 znaków.

## Sprawdzenie i podgląd

System sprawdza treść szablonu w trakcie edycji i wskazuje linię, w której jest problem. Rozróżnia:

- błędy – treść jest niepoprawna i dokumentu nie da się utworzyć,
- ostrzeżenia – dokument powstanie, ale miejsce na dane zostanie puste, np. gdy szablon odwołuje się do pola niestandardowego, którego nie ma w wydarzeniu.

System ostrzega także wtedy, gdy szablon wstawia odpowiedź na pole wrażliwe.

Podgląd pokazuje dokument wypełniony przykładowymi danymi: przykładową osobą, przykładowymi podpisującymi i etykietami pól zamiast odpowiedzi. Gdy podglądu nie da się utworzyć, system pokazuje ostatnią poprawną wersję i listę błędów.

## Usuwanie i wyłączanie

Szablon, z którego nie powstał żaden dokument, administrator usuwa. Szablon, z którego powstał choć jeden dokument, zostaje w systemie jako nieaktywny: nie da się go wybrać przy generowaniu, ale wygenerowane dokumenty i ich umowy pozostają bez zmian.

Zmiana treści szablonu nie zmienia dokumentów, które już powstały.

Utworzenie, zmianę i usunięcie szablonu system zapisuje w dzienniku audytu (zob. [Dziennik audytu](../administrator/dziennik-audytu.md)).

## Pytania otwarte

- TODO(pytanie): w jakim formacie administrator pisze treść szablonu? W wersji 1 treść jest pisana w LaTeX-u, co wymaga znajomości tego języka.
- TODO(pytanie): czy szablonami ma zarządzać także organizator wydarzenia? W wersji 1 robi to tylko administrator całego systemu.
- TODO(pytanie): czy szablon wydarzenia ma mieć dostęp do pól systemowych, np. numeru PESEL? W wersji 1 szablon wydarzenia widzi tylko pola tego wydarzenia, a pola systemowe są dostępne tylko w szablonie wspólnym.
- TODO(pytanie): czy system ma blokować wstawianie odpowiedzi na pola wrażliwe do dokumentów wysyłanych do podpisu? W wersji 1 tylko ostrzega, a decyzja należy do administratora.
- TODO(pytanie): czy szablon z błędami da się zapisać? W wersji 1 sprawdzenie pokazuje błędy w trakcie edycji, ale zapis nie jest od niego uzależniony.
- TODO(pytanie): czy szablon ma mieć wersje, żeby dało się sprawdzić, z jakiej treści powstał dany dokument? W wersji 1 system zapisuje historię zmian szablonu, ale dokument nie wskazuje wersji, z której powstał.
- TODO(pytanie): czy do dokumentu mają trafiać także inne dane osoby, np. numer telefonu, działy albo przepracowane godziny? W wersji 1 nie są dostępne.
