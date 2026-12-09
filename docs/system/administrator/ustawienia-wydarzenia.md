---
sidebar_position: 1
title: Ustawienia wydarzenia
---

# Ustawienia wydarzenia

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Aplikacja wolontariacka”, „Rozpatrywanie aplikacji”, „Rejestracja i logowanie”, „Definicje i podstawowe typy zmian”, „Profil wolontariusza” oraz „Niedyspozycyjność, przyjazd i wyjazd” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Ustawienia wydarzenia decydują o tym, jak działa jedno wydarzenie: jego dane, terminy, włączone moduły i zasady aplikowania. Ta strona opisuje, co administrator ustawia w wydarzeniu i na co każde ustawienie wpływa.

## Założenia

- Każde wydarzenie ma własne ustawienia. Zmiana w jednym wydarzeniu nie wpływa na inne.
- Wydarzenie tworzy i ustawia administrator.
- Wydarzenie decyduje, czy i do kiedy przyjmuje aplikacje wolontariackie, kto może aplikować i do ilu działów naraz.
- Wydarzenie wybiera sposób przyznawania benefitów: benefity oparte na karcie godzin, benefity oparte na deklarowanym poziomie albo brak deklaracji godzin.
- Wydarzenie wybiera moduły, z których korzysta.
- Terminy wydarzenia zamykają czynności wolontariuszy, a nie organizatorów: po terminie organizator nadal może wprowadzić zmianę za osobę.
- Wydarzenie ustala okno planowania zmian, w którym musi się mieścić każda zmiana.
- Wydarzenie może wyłączyć wybrane rodzaje powiadomień.
- Ustawienia wspólne dla wszystkich wydarzeń opisuje strona [Ustawienia systemowe](ustawienia-systemowe.md), a ustawienia działu – strona [Działy i zespoły](../organizator/dzialy-i-zespoly.md).

## Dane wydarzenia

Dane wydarzenia przedstawia tabela 1.

| Ustawienie | Opis |
| --- | --- |
| Nazwa | Nazwa wydarzenia widoczna przy wyborze wydarzenia i w wiadomościach |
| Daty | Dzień rozpoczęcia i dzień zakończenia |
| Miejsce | Gdzie wydarzenie się odbywa |
| Strefa czasowa | Wyznacza granice dni w planowaniu zmian |
| Opis | Tekst widoczny przy wyborze wydarzenia |
| Adres e-mail do kontaktu | Widzi go każdy przy wyborze wydarzenia, także osoba bez konta |
| Kolor | Wyróżnia wydarzenie na liście wydarzeń |
| Aktywne | Wydarzenie nieaktywne jest zakończone: nie wybiera się go i nie przyjmuje aplikacji |
| Widoczne przy wyborze wydarzenia | Czy osoba, która nie jest jeszcze w wydarzeniu, widzi je na liście |
| Strony „O nas” i „RODO” | Własna treść tych stron; gdy pusta, obowiązuje treść z ustawień systemowych |

*Tabela 1. Dane wydarzenia*

## Aplikacje

Ustawienia aplikacji wolontariackich przedstawia tabela 2. Zasady aplikowania opisuje strona [Aplikacja wolontariacka](../wolontariusz/aplikacja.md), a rozpatrywania – strona [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md).

| Ustawienie | Opis |
| --- | --- |
| Otwarte na aplikacje | Czy wydarzenie przyjmuje aplikacje |
| Termin aplikacji | Do kiedy osoby mogą wysyłać aplikacje; rozpatrywać można także po terminie |
| Aplikacja bez konta | Czy może aplikować osoba bez konta |
| Aplikacja osoby zalogowanej | Czy może aplikować osoba zalogowana |
| Limit działów | Do ilu działów najwięcej może aplikować jedna osoba; nie dotyczy osób dodawanych ręcznie przez organizatora |
| Aplikacja czekająca na dział główny | Co dzieje się z aplikacją, gdy jej dział sam staje się działem głównym: przyjęcie od razu albo ponowne potwierdzenie |
| Wiadomość o akceptacji | Czy wydarzenie wysyła osobie wiadomość o akceptacji aplikacji |
| Wiadomość o odrzuceniu | Czy wydarzenie wysyła osobie wiadomość o odrzuceniu aplikacji |

*Tabela 2. Ustawienia aplikacji*

To, czy do konkretnego działu można aplikować, ustawia się w dziale, a nie w wydarzeniu.

## Konta i dostęp

Wydarzenie ustala:

- czy nieznany adres e-mail może założyć konto przez samo logowanie – gdy nie, osoba bez konta dostaje komunikat, którego treść administrator wpisuje w każdym języku systemu,
- termin wyłączenia.

Jak powstaje konto, opisuje strona [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md). Wyłączenie w wydarzeniu i to, co przed nim chroni, opisuje strona [Anonimizacja i usuwanie danych](../rodo/anonimizacja-i-usuwanie.md).

## Profil i lista kontrolna

Wydarzenie ustala:

- termin zmiany odpowiedzi – do kiedy osoba zmienia w profilu odpowiedzi na pola niestandardowe; po terminie zmienia je tylko organizator,
- kroki listy kontrolnej – których kroków wydarzenie używa,
- wymaganą grupę umów – którą umowę osoba musi mieć podpisaną, żeby krok „umowa wolontariacka” był wykonany.

Dostępne kroki zależą od modułów i wymagań wydarzenia. Listę kroków opisuje strona [Profil wolontariusza](../wolontariusz/profil.md#lista-kontrolna), pola – strona [Pola niestandardowe](pola-niestandardowe.md), a grupy umów – strona [Grupy umów](../dokumenty/grupy-umow.md).

## Benefity i godziny

Wydarzenie wybiera sposób przyznawania benefitów. Możliwości przedstawia tabela 3.

| Sposób przyznawania benefitów | Co osoba podaje w aplikacji | Opis |
| --- | --- | --- |
| Benefity oparte na karcie godzin | Zadeklarowane godziny, osobno dla każdego działu | [Benefity oparte na karcie godzin](../benefity/benefity-oparte-na-karcie-godzin.md) |
| Benefity oparte na deklarowanym poziomie | Poziom benefitów – dla każdego działu osobno albo jeden dla całego wydarzenia | [Benefity oparte na deklarowanym poziomie](../benefity/benefity-oparte-na-deklarowanym-poziomie.md) |
| Bez deklaracji godzin | Nic; punkty pochodzą tylko z korekty punktów | – |

*Tabela 3. Sposoby przyznawania benefitów*

Karta Godzin jest osobnym modułem wydarzenia, który wydarzenie włącza niezależnie od sposobu przyznawania benefitów (zob. „Moduły”).

Administrator ustawia:

- listę benefitów i ich koszt w punktach,
- listę grup benefitów – przy każdym sposobie przyznawania benefitów – z benefitami przypisanymi do każdej grupy i, opcjonalnie, punktami, które grupa daje, oraz to, czy osoby widzą listę grup (zob. [Wybór benefitów](../benefity/wybor-benefitow.md#grupy-benefitów)),
- przy benefitach opartych na deklarowanym poziomie – listę poziomów benefitów, wspólną dla wydarzenia, z wymaganymi godzinami każdego poziomu,
- przy benefitach opartych na deklarowanym poziomie – czy osoba deklaruje poziom dla każdego działu osobno, czy jeden dla całego wydarzenia; od tego zależy też, czy wymagane godziny dotyczą działu, czy całego wydarzenia,
- przy benefitach opartych na deklarowanym poziomie – czy poziom daje stały zestaw benefitów, czy punkty,
- przy benefitach opartych na karcie godzin – ile punktów daje zadeklarowana godzina przed wydarzeniem, w jego trakcie i po nim,
- przy benefitach opartych na karcie godzin – największą liczbę godzin, jaką osoba może zadeklarować w każdym z tych trzech etapów,
- przy benefitach opartych na karcie godzin – chwilę, w której kończy się etap „przed wydarzeniem”, i chwilę, w której zaczyna się etap „po wydarzeniu”,
- przy benefitach opartych na karcie godzin – tytuł i treść objaśnienia, które osoba widzi przy deklaracji godzin, w każdym języku systemu,
- termin wyboru benefitów – od kiedy i do kiedy osoby wybierają benefity,
- czy po wybraniu benefitu osoba może z niego zrezygnować, czy może tylko dobierać kolejne,
- czy powiadomienie o zmianie wprowadzonej przez organizatora wymienia, co zmienił.

Zasady benefitów opisują strony [Założenia systemu benefitów](../benefity/zalozenia.md) i [Wybór benefitów](../benefity/wybor-benefitow.md).

## Zmiany

Ustawienia zmian przedstawia tabela 4. Zasady planowania opisuje strona [Definicje i podstawowe typy zmian](../zmiany/definicje.md).

| Ustawienie | Opis |
| --- | --- |
| Okno planowania zmian | Ile dni przed rozpoczęciem i ile dni po zakończeniu wydarzenia można planować zmiany; każda zmiana musi się mieścić w oknie |
| Termin samodzielnego zapisu | Do kiedy wolontariusze zapisują się sami na stanowiska |
| Termin samodzielnego wypisania | Do kiedy wolontariusze sami rezygnują z przydziałów z samodzielnego zapisu; później wysyłają prośbę o rezygnację (zob. [Rezygnacja i zamiana zmiany](../zmiany/rezygnacja-i-zamiana.md)) |
| Okno potwierdzania obecności | Ile minut przed początkiem zmiany wolontariusz może potwierdzić obecność (zob. [Obecność](../na-wydarzeniu/obecnosc.md)) |
| Termin zgłaszania | Od kiedy i do kiedy osoby same zgłaszają niedyspozycyjność oraz podają przyjazd i wyjazd |
| Stanowiska bez działu | Czy wolontariusze widzą lokalizacje i stanowiska, które nie należą do żadnego działu |

*Tabela 4. Ustawienia zmian*

Przykładowo, wydarzenie trwa od piątku do niedzieli, a okno planowania zmian obejmuje dwa dni przed nim i jeden dzień po nim. Zmiany można planować od środy do poniedziałku.

Zasady terminu zgłaszania opisuje strona [Niedyspozycyjność](../zmiany/niedyspozycyjnosc.md).

## Moduły

Wydarzenie wybiera moduły, z których korzysta. Moduły przedstawia tabela 5.

| Moduł | Co wyłączenie oznacza |
| --- | --- |
| Zmiany | Wydarzenie nie planuje zmian; wyłącza to także wszystkie pozostałe moduły związane ze zmianami |
| Plan zmian dla wolontariuszy | Wolontariusze nie widzą planu zmian ani swoich przydziałów; gdy moduł jest włączony, zakres planu, który widzi wolontariusz, zależy od jego uprawnień |
| [Ekran Live](../na-wydarzeniu/ekran-live.md) | Ekran jest niedostępny |
| [Ekran Conops](../na-wydarzeniu/ekran-conops.md) | Ekrany są niedostępne |
| [Dyspozytor](../zmiany/dyspozytor.md) | Zgłoszenia i wyznaczanie zastępstw są niedostępne |
| Zadania | Osobom na zmianie nie przydziela się zadań |
| Samodzielne potwierdzanie obecności | Osoba nie potwierdza obecności sama; robi to dyspozytor albo czytnik identyfikatorów (zob. [Obecność](../na-wydarzeniu/obecnosc.md)) |
| [Notatki do zmian](../organizator/notatki.md) | Zmiany, stanowiska i zadania nie mają notatek |
| Zgłaszanie niedyspozycyjności | Niedyspozycyjność oraz przyjazd i wyjazd wpisuje tylko osoba, której rola na to pozwala |
| Deklaracja godzin | Formularz aplikacji nie pyta o godziny |
| Karta godzin | Wydarzenie nie zapisuje przepracowanych godzin i nie pokazuje Karty Godzin; sposób przyznawania benefitów się nie zmienia |
| [Centrum informacji](../organizator/centrum-informacji.md) | Wolontariusze nie widzą Centrum informacji |
| [Śledzenie grup na Telegramie](../integracje-zewnetrzne/telegram.md#grupy-i-kanały-wydarzenia) | System nie sprawdza, kto należy do grup wydarzenia na Telegramie |

*Tabela 5. Moduły wydarzenia*

Każdy moduł ma trzy stany:

- wyłączony – nikt z niego nie korzysta,
- tylko dla osób zarządzających wydarzeniem – moduł można przygotować, zanim zobaczą go wolontariusze,
- włączony – korzystają z niego wszyscy, których uprawnienia na to pozwalają.

## Powiadomienia

Wydarzenie może wyłączyć wybrane rodzaje powiadomień, np. o akceptacji albo o odrzuceniu aplikacji. Rodzaje powiadomień opisuje strona [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md).

## Połączenie z Foxcons

Wydarzenie ma własne połączenie z Foxcons: adres, identyfikator wydarzenia w Foxcons i dane dostępu. Administrator ustawia także:

- czy system pomija sale, w których program trwa bez przerwy,
- czy system przekazuje do Foxcons informację o podpisanych umowach,
- jak długo system pamięta, do kogo należy zeskanowany identyfikator.

Wymianę danych opisuje strona [Foxcons](../integracje-zewnetrzne/foxcons.md), a grupy dostępu wydarzenia – strona [Grupy dostępu](../organizator/grupy-dostepu.md).

## Pytania otwarte

- TODO(pytanie): kto zmienia ustawienia wydarzenia – tylko administrator, czy także organizator z osobnym uprawnieniem? W wersji 1 wydarzenie tworzy tylko administrator całego systemu, a ustawienia zmienia także osoba zarządzająca tym jednym wydarzeniem; może ona również usunąć wydarzenie.
- TODO(pytanie): jak ma działać limit działów, do których może aplikować jedna osoba? W wersji 1 takiego ustawienia nie ma: osoba aplikuje do dowolnej liczby działów.
- TODO(pytanie): jak ma działać wybór przy aplikacji czekającej na dział główny? W wersji 1 nie ma działu głównego ani stanu „Czeka na dział główny”, więc ustawienie nie istnieje.
- TODO(pytanie): jak ustawia się termin wyłączenia osoby w wydarzeniu – jako datę, czy jako liczbę dni po zakończeniu wydarzenia? W wersji 1 system nie wyłącza osób w wydarzeniu i nie ma takiego terminu.
- TODO(pytanie): czy moduł „Deklaracja godzin” jest nadal potrzebny? Deklarację godzin w aplikacji włącza wybór benefitów opartych na karcie godzin, a przy benefitach opartych na deklarowanym poziomie godziny wynikają z poziomu. W wersji 1 deklaracja godzin i karta godzin to dwa niezależne przełączniki, a poziomy benefitów działają zawsze.
- TODO(pytanie): jak wydarzenie wybiera kroki listy kontrolnej? W wersji 1 lista jest stała; wydarzenie wpływa tylko na krok umowy, wskazując wymaganą grupę umów.
- TODO(pytanie): czy ustawienie „nieznany adres e-mail może założyć konto przez samo logowanie” należy do wydarzenia, skoro konto jest wspólne dla wszystkich wydarzeń? W wersji 1 jest ustawieniem wydarzenia i działa dla logowania rozpoczętego z tego wydarzenia.
- TODO(pytanie): czy potrzebne są osobno „otwarte na aplikacje”, „aplikacja bez konta” i „aplikacja osoby zalogowanej”? W wersji 1 są cztery przełączniki, które częściowo się pokrywają: widoczność wydarzenia przy wyborze, całkowite wyłączenie aplikowania oraz zgoda osobno dla osób bez konta i zalogowanych.
- TODO(pytanie): czy stan „tylko dla osób zarządzających wydarzeniem” ma zostać dla każdego modułu? W wersji 1 ma go każdy moduł jako osobny przełącznik, który unieważnia przełącznik główny.
- TODO(pytanie): czy dane dostępu do Foxcons ma wpisywać administrator w ustawieniach wydarzenia? W wersji 1 tak; system nie pokazuje ich ponownie, ale przechowuje je razem z pozostałymi ustawieniami wydarzenia.
- TODO(pytanie): kto i kiedy oznacza wydarzenie jako nieaktywne – administrator ręcznie czy system po dacie zakończenia? Czy wydarzenie nieaktywne wyłącza osoby tak samo jak termin wyłączenia, czy to dwa osobne mechanizmy?
- TODO(pytanie): które moduły wyłącza wyłączenie modułu „Zmiany”? Czy także zgłaszanie niedyspozycyjności, ekran Live i dyspozytora, którego zgłoszenia nie zależą od zmian?
- TODO(pytanie): co dzieje się z danymi modułu, gdy wydarzenie wyłączy go albo zmieni sposób przyznawania benefitów w trakcie – np. z przydziałami, zadeklarowanymi godzinami, notatkami do zmian? Zostają ukryte czy system je usuwa?
- TODO(pytanie): które rodzaje powiadomień wydarzenie może wyłączyć – także te, których osoba nie może wyłączyć, np. decyzję o aplikacji, umowy i RODO? Czy wyłączone powiadomienie trafia mimo to do skrzynki powiadomień?
- TODO(pytanie): czy wolontariusz może zapisać się sam na stanowisko bez działu? Słownik wymaga przy samodzielnym zapisie przynależności do działu stanowiska, a ustawienie „Stanowiska bez działu” pokazuje takie stanowiska wolontariuszom.
