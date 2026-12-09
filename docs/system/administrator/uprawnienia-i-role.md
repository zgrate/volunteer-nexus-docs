---
sidebar_position: 4
title: Uprawnienia i role
---

# Uprawnienia i role

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Rozpatrywanie aplikacji”, „Rejestracja i logowanie”, „Sposoby kontaktu”, „Działy i zespoły” oraz „Definicje i podstawowe typy zmian” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Uprawnienia i role (zob. [Słownik pojęć](../slownik.md)) decydują o tym, co osoba może zrobić w systemie. Ta strona opisuje, jak administrator tworzy role i nadaje je osobom, jakie uprawnienia system rozróżnia i co może zrobić tylko administrator.

## Założenia

- To, co osoba widzi i może zrobić po zalogowaniu, wynika z jej uprawnień, a nie ze sposobu logowania. System sprawdza uprawnienie przy każdej czynności, a nie tylko przy wyświetlaniu strony.
- Uprawnienia daje rola.
- Samo oznaczenie osoby jako organizatora, koordynatora albo lidera nie daje żadnych uprawnień.
- Rolę nadaje się osobie w konkretnym wydarzeniu. Rola nadana w jednym wydarzeniu nie działa w innym.
- Uprawnienia do działu działają we własnych działach osoby – tych, których jest członkiem.
- Gdy osoba przestaje być członkiem działu, jej uprawnienia w tym dziale przestają działać.
- Uprawnienia są od siebie niezależne. Przykładowo, przeglądanie aplikacji nie pozwala podjąć decyzji.
- Role i uprawnienia ustawia administrator. Część czynności może wykonać tylko on.
- Osoba bez żadnej roli ma uprawnienia wolontariusza: widzi i zmienia swoje sprawy.

## Oznaczenie a rola

Oznaczenie w dziale i rola to dwie różne rzeczy (zob. [Słownik pojęć](../slownik.md)). Oznaczenie niczego w systemie nie odblokowuje. Przykładowo, osoba oznaczona jako koordynator działu nie widzi aplikacji do tego działu, dopóki nie dostanie roli z uprawnieniem do przeglądania aplikacji. Oznaczenia opisuje strona [Działy i zespoły](../organizator/dzialy-i-zespoly.md).

Gdy organizator działu albo administrator dodaje do działu organizatora, system może zasugerować rolę odpowiednią dla tego oznaczenia. Sugestia niczego nie nadaje: rolę przydziela się osobno.

## Zakres uprawnienia

Każde uprawnienie działa w określonym zakresie. Zakresy przedstawia tabela 1.

| Zakres | Gdzie uprawnienie działa | Przykład |
| --- | --- | --- |
| Dział | W działach wydarzenia, których osoba jest członkiem | Decyzja w dziale, zarządzanie osobami w dziale |
| Wydarzenie | We wszystkich działach jednego wydarzenia | Decyzja w całym wydarzeniu |
| System | We wszystkich wydarzeniach i w sprawach wspólnych | Wyłączenie konta, ustawienia systemowe |

*Tabela 1. Zakresy uprawnień*

Przykładowo, organizator z uprawnieniem „zarządzanie osobami w dziale” zarządza członkami tych działów, do których sam należy, a nie wszystkich działów wydarzenia. Uprawnienia o zakresie systemu ma tylko administrator.

## Uprawnienia

Uprawnienia ustalone dotąd przedstawia tabela 2. Lista nie jest zamknięta (zob. „Pytania otwarte”).

| Uprawnienie | Zakres | Na co pozwala |
| --- | --- | --- |
| Przeglądanie aplikacji | Dział | Osoba widzi aplikacje i ich dane, ale nie podejmuje decyzji |
| Wgląd w dane wrażliwe | Dział | Razem z przeglądaniem aplikacji pozwala zobaczyć odpowiedzi na pola wrażliwe; pozwala też zobaczyć numer telefonu osoby, która go nie udostępniła |
| Wgląd w numer telefonu | Dział | Pozwala zobaczyć numer telefonu osoby, która go nie udostępniła |
| Decyzja w dziale | Dział | Osoba akceptuje i odrzuca aplikacje do swojego działu, także jako dział główny (zob. [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md)) |
| Decyzja w całym wydarzeniu | Wydarzenie | Osoba akceptuje i odrzuca aplikacje do każdego działu wydarzenia |
| Usuwanie aplikacji | Wydarzenie | Osoba usuwa aplikację całkowicie; ma je tylko administrator |
| Zarządzanie osobami w dziale | Dział | Osoba dodaje i usuwa członków działu, przypisuje ich do zespołów i zmienia ich oznaczenia |
| Zarządzanie działami | Wydarzenie | Osoba tworzy, zmienia i usuwa działy oraz ich zespoły |
| Zarządzanie zmianami działu | Dział | Osoba tworzy zmiany, wypełnia siatkę godzin, ustawia reguły i przydziela wolontariuszy; może świadomie pominąć niespełniony warunek przydziału; rozpatruje prośby o rezygnację (zob. [Rezygnacja i zamiana zmiany](../zmiany/rezygnacja-i-zamiana.md)) |
| Zarządzanie niedyspozycyjnością | Dział | Osoba widzi niedyspozycyjność oraz przyjazd i wyjazd osób, odrzuca zgłoszenia niedyspozycyjności i wpisuje je w imieniu osoby (zob. [Niedyspozycyjność](../zmiany/niedyspozycyjnosc.md)) |
| Obsługa zgłoszeń działu | Dział | Osoba przyjmuje zgłoszenia, oznacza obecność i wyznacza zastępstwa |
| Nadpisanie oznaczenia stałego członka organizacji | Wydarzenie | Osoba zmienia oznaczenie, które wolontariusz ustawił sobie sam |
| Zmiana identyfikatora Foxcons | Wydarzenie | Osoba zmienia identyfikator, który system znalazł w Foxcons |

*Tabela 2. Uprawnienia*

Zasady korzystania z każdego uprawnienia opisują strony modułów:

- aplikacje – [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md),
- członkostwo i działy – [Działy i zespoły](../organizator/dzialy-i-zespoly.md),
- zmiany, pominięcie warunku i siatka godzin – [Definicje i podstawowe typy zmian](../zmiany/definicje.md),
- zgłoszenia – [Dyspozytor](../zmiany/dyspozytor.md),
- widoczność danych kontaktowych – [Sposoby kontaktu](../wolontariusz/sposoby-kontaktu.md).

## Role

Rolami zarządza administrator:

1. Tworzy rolę: nadaje jej nazwę i wybiera uprawnienia, które zawiera.
2. Nadaje rolę osobie w wybranym wydarzeniu. Osoba może mieć kilka ról; jej uprawnienia się sumują.
3. Odbiera rolę, gdy osoba przestaje pełnić swoje zadanie. Uprawnienia przestają działać od razu.

Zmiana uprawnień w roli działa od razu u wszystkich osób, które ją mają. Każde nadanie i odebranie roli oraz zmianę jej uprawnień system zapisuje w [dzienniku audytu](dziennik-audytu.md).

Rola nie zastępuje członkostwa: osoba, która przestaje być członkiem działu, zachowuje rolę, ale jej uprawnienia w tym dziale przestają działać.

## Co robi tylko administrator

Administrator ma wszystkie uprawnienia we wszystkich wydarzeniach. Poza tym tylko on:

- tworzy wydarzenia i zmienia [ustawienia wydarzenia](ustawienia-wydarzenia.md),
- zmienia [ustawienia systemowe](ustawienia-systemowe.md), w tym listę dostawców logowania,
- tworzy role i nadaje je osobom,
- wyłącza i włącza konta; organizator może tylko usunąć osobę z wydarzenia (zob. [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md#konto-nieaktywne)),
- zmienia adres e-mail konta,
- usuwa aplikacje wolontariackie,
- pobiera dane osoby, wycofuje jej zgodę i usuwa jej dane na jej prośbę (zob. [Anonimizacja i usuwanie danych](../rodo/anonimizacja-i-usuwanie.md)),
- tworzy [pola niestandardowe](pola-niestandardowe.md),
- zarządza [kluczami API](klucze-api.md),
- przegląda [dziennik audytu](dziennik-audytu.md).

## Pytania otwarte

- TODO(pytanie): jak ma wyglądać pełna lista uprawnień? Tabela 2 zbiera tylko te wymienione dotąd na innych stronach. Brakuje m.in. uprawnień do benefitów i karty godzin, umów i dokumentów, Mailera, Centrum informacji, notatek, grup dostępu, ekranów Conops i listy osób z zakazem wolontariatu.
- TODO(pytanie): czy administrator tworzy role sam, czy system ma stały zestaw ról? W wersji 1 nie ma ról tworzonych przez administratora. Jest pięć stałych poziomów: administrator całego systemu, osoba zarządzająca jednym wydarzeniem, organizator działu, dyspozytor działu i operator zmian działu.
- TODO(pytanie): czy samo oznaczenie ma nic nie dawać także w wersji 1? W wersji 1 jest odwrotnie: wyznaczenie osoby na organizatora działu od razu daje jej zarządzanie członkami tego działu, a oznaczenie koordynatora i lidera nie daje nic.
- TODO(pytanie): czy potrzebna jest osoba zarządzająca jednym wydarzeniem, która nie jest administratorem całego systemu? W wersji 1 taka osoba istnieje i może w swoim wydarzeniu prawie wszystko, łącznie ze zmianą jego ustawień. Słownik zna tylko „Administratora”.
- TODO(pytanie): kto nadaje role – tylko administrator, czy także organizator w swoim dziale? W wersji 1 dyspozytorów i operatorów zmian działu wyznacza osoba zarządzająca wydarzeniem, a osoby zarządzające wydarzeniem wyznacza tylko administrator całego systemu.
- TODO(pytanie): kto przegląda i rozpatruje aplikacje? Strona „Rozpatrywanie aplikacji” opisuje pięć niezależnych uprawnień. W wersji 1 aplikacje rozpatruje tylko osoba zarządzająca wydarzeniem; organizator działu nie podejmuje decyzji.
- TODO(pytanie): czy uprawnienie „wgląd w numer telefonu” jest potrzebne obok „wglądu w dane wrażliwe”? W wersji 1 nie ma numeru telefonu ani żadnego z tych dwóch uprawnień; odpowiedzi na pola wrażliwe widzi tylko administrator całego systemu.
- TODO(pytanie): czy operator zmian i dyspozytor muszą być członkami działu, żeby ich uprawnienia działały? Strona „Działy i zespoły” mówi, że nie muszą, a zasada ogólna – że uprawnienia do działu działają tylko w działach, których osoba jest członkiem. W wersji 1 nie muszą.
- TODO(pytanie): jakie uprawnienie pozwala wolontariuszowi widzieć wszystkie zmiany wydarzenia i obsadę każdego stanowiska? Co widzi wolontariusz bez niego – tylko swoje zmiany czy zmiany swoich działów? Zakres planu zmian zależy od uprawnień wolontariusza (zob. [Moje zmiany](../wolontariusz/moje-zmiany.md)).
- TODO(pytanie): czy rola ma mieć termin ważności, np. do końca wydarzenia? W wersji 1 nadane poziomy dostępu działają bez końca, także po zakończeniu wydarzenia.
- TODO(pytanie): czy administrator to rola, którą się nadaje, czy osobny stan konta poza rolami? Strona mówi, że administrator ma wszystkie uprawnienia we wszystkich wydarzeniach, a strona „Rozpatrywanie aplikacji” – że aplikacje usuwa „administrator, którego rola ma uprawnienie do usuwania aplikacji”. Jak nadaje się uprawnienie o zakresie systemu, skoro rolę nadaje się w jednym wydarzeniu?
- TODO(pytanie): czy rola (nazwa i lista uprawnień) jest wspólna dla wszystkich wydarzeń i tylko nadawana w jednym z nich, czy każde wydarzenie ma własne role?
- TODO(pytanie): czy „dyspozytor” to osoba z uprawnieniem „obsługa zgłoszeń działu”, tak jak operator zmian to osoba z uprawnieniem „zarządzanie zmianami działu”?
- TODO(pytanie): czy organizator działu ma widzieć dane kontaktowe osoby, w tym numer telefonu bez udostępnienia, z samego oznaczenia? Strona „Sposoby kontaktu” daje mu je zawsze, a ta strona mówi, że oznaczenie nie daje uprawnień, i opisuje osobne uprawnienie „wgląd w numer telefonu”.
- TODO(pytanie): słownik przy pojęciu „Organizator” mówi, że organizator zarządza wolontariuszami i działami, w których jest członkiem. Ta strona mówi, że oznaczenie w dziale nie daje uprawnień – daje je dopiero rola. Czy definicję organizatora należy zmienić, np. „osoba oznaczona jako organizator działu; zarządza nim, gdy ma odpowiednią rolę”?
- TODO(pytanie): słownik definiuje „Dostęp” jako „uprawnienie wolontariusza do systemu, konta lub kanału komunikacji”, a przy pojęciu „Uprawnienie” każe nie mylić go z dostępem. Czym dokładnie różnią się te pojęcia i jak zmienić definicję dostępu?
