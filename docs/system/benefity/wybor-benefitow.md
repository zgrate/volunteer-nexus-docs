---
sidebar_position: 5
title: Wybór benefitów
---

# Wybór benefitów

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Profil wolontariusza” oraz „Rodzaje powiadomień” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Wybór benefitów to czynność, w której wolontariusz wymienia swoje punkty na benefity z listy wydarzenia. Ta strona opisuje, czym jest benefit na liście, kto go widzi, kiedy i jak wolontariusz wybiera oraz co może zmienić organizator.

Wyboru nie ma, gdy wydarzenie przyznaje benefity oparte na deklarowanym poziomie ze stałym zestawem benefitów: osoba dostaje wtedy zestaw swojego poziomu (zob. [Benefity oparte na deklarowanym poziomie](benefity-oparte-na-deklarowanym-poziomie.md)).

## Założenia

- Wydarzenie ma własną listę benefitów. Każdy benefit ma koszt w punktach.
- Wolontariusz wybiera benefit tylko wtedy, gdy ma na niego dość punktów KC. Skąd biorą się punkty, opisuje strona [Punkty KC](punkty-kc.md).
- Ten sam benefit wolontariusz wybiera najwyżej raz.
- Wybór jest możliwy w terminie ustalonym przez wydarzenie.
- Wolontariusz zatwierdza swój wybór. Po zatwierdzeniu nie zmienia go sam.
- Wydarzenie może pozwolić wolontariuszom tylko dodawać benefity, bez usuwania już wybranych.
- Benefit może być widoczny tylko dla części wolontariuszy albo niedostępny do samodzielnego wyboru – wtedy przyznaje go organizator.
- Organizator przypisuje osobę do grupy benefitów. Grupa daje osobie dostęp do benefitów przypisanych do tej grupy, a jeśli wydarzenie tak ustawi – także punkty.
- Organizator może zmienić wybór wolontariusza także po terminie i po zatwierdzeniu. Wolontariusz dostaje o tym powiadomienie.
- Benefit, który wolontariusz już ma, widzi zawsze – także gdy przestał spełniać warunki widoczności.

## Benefit na liście wydarzenia

Listę benefitów wydarzenia ustawia administrator. Cechy benefitu przedstawia tabela 1.

| Cecha | Opis |
| --- | --- |
| Nazwa i opis | Podawane w językach systemu; wolontariusz widzi je w swoim języku |
| Koszt | Liczba punktów, którą wolontariusz wydaje na benefit; domyślnie 1 |
| Kolejność | Miejsce benefitu na liście |
| Wybór przez wolontariusza | Czy wolontariusz może wybrać benefit sam; gdy nie, benefit przyznaje organizator |
| Widoczność | Czy wolontariusze widzą benefit na liście i jakie warunki muszą spełnić |

*Tabela 1. Cechy benefitu*

Nazwa benefitu jest niepowtarzalna w wydarzeniu.

## Kto widzi benefit

Wolontariusz widzi na liście benefit, który jest oznaczony jako widoczny i którego warunki spełnia. Benefit może mieć następujące warunki:

- tylko dla stałych członków organizacji,
- najmniejsza liczba wydarzeń, w których osoba uczestniczy,
- tylko dla osób, które należą do działu trwającego wydarzenia,
- tylko dla wybranych grup benefitów – benefit widzi osoba przypisana do jednej z nich (zob. „Grupy benefitów”).

Benefit bez warunków widzą wszyscy wolontariusze wydarzenia. Benefit już wybrany albo przyznany wolontariusz widzi zawsze.

## Grupy benefitów

Grupa benefitów to zestaw osób w wydarzeniu, któremu organizator daje dostęp do wybranych benefitów. Osobę przypisuje do grupy organizator; osoba nie wybiera grupy sama.

Cechy grupy przedstawia tabela 2.

| Cecha | Opis |
| --- | --- |
| Nazwa | Niepowtarzalna w wydarzeniu, podawana w językach systemu |
| Opis | Co grupa daje wolontariuszowi |
| Opis wymagania | Czego wydarzenie oczekuje od osób w grupie, np. „minimum 10 godzin pracy”; tylko tekst, system go nie sprawdza |
| Punkty | Niewymagane; liczba punktów, którą grupa daje każdej przypisanej osobie |
| Kolejność | Miejsce grupy na liście |
| Widoczność na liście | Czy wolontariusze widzą grupę na liście wszystkich grup wydarzenia |

*Tabela 2. Cechy grupy benefitów*

Grupa wpływa na benefity na dwa sposoby:

- dostęp – benefit przypisany do wybranych grup widzi tylko osoba z jednej z nich; benefit bez przypisanych grup widzą wszyscy, o ile spełniają jego pozostałe warunki,
- punkty – dodatkowo, gdy grupa ma ustawione punkty, dodaje je osobie; sposób liczenia punktów opisuje strona [Punkty KC](punkty-kc.md).

Punkty grupy służą do tego, żeby zapewnić punkty osobom, które ich nie zbierają w zwykły sposób. Przykładowo, grupa „Organizatorzy” daje każdemu organizatorowi 15 punktów, a grupa „Nocleg” nie daje punktów, tylko dostęp do benefitu „Nocleg” przypisanego do tej grupy.

Osoba należy w wydarzeniu najwyżej do jednej grupy. Osoba bez grupy nie ma punktów z grupy i nie widzi benefitów przypisanych do grup.

### Przypisanie do grupy

Organizator działu osoby i administrator przypisują osobę do grupy, zmieniają jej grupę albo usuwają ją z grupy – pojedynczo albo dla wielu zaznaczonych osób naraz. Po zmianie punkty osoby i lista widocznych dla niej benefitów zmieniają się od razu, osoba dostaje powiadomienie, a system zapisuje zmianę w dzienniku audytu.

Listę grup wydarzenia ustawia administrator (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Gdy usunie grupę, osoby z tej grupy zostają bez grupy.

### Lista grup

Wolontariusz widzi swoją grupę oraz listę grup wydarzenia z opisem, opisem wymagania i punktami. Wydarzenie może:

- ukryć pojedynczą grupę na tej liście, np. grupę przeznaczoną dla wąskiego zespołu,
- ukryć całą listę – wolontariusz widzi wtedy tylko swoją grupę.

## Termin wyboru

Wydarzenie ustala, od kiedy i do kiedy wolontariusze wybierają benefity. Każdą z dwóch dat można pominąć: bez daty początku wybór jest otwarty od razu, bez daty końca się nie zamyka. Poza terminem wolontariusz widzi listę i swój wybór, ale niczego nie zmienia. Ustawienie opisuje strona [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md).

## Jak wolontariusz wybiera

1. Wolontariusz otwiera listę benefitów wydarzenia. Widzi swoje punkty: wszystkie, wydane i pozostałe.
2. Wybiera benefit. System sprawdza kolejno: czy trwa termin wyboru, czy wybór nie jest zatwierdzony, czy benefit można wybrać samodzielnie, czy wolontariusz go jeszcze nie ma i czy ma dość punktów.
3. System zapisuje wybór od razu i zmniejsza liczbę pozostałych punktów o koszt benefitu.

Gdy benefitu nie da się wybrać, wolontariusz widzi przyczynę, np. brak punktów albo zamknięty termin.

Wolontariusz może usunąć wybrany benefit i odzyskać punkty, dopóki trwa termin i dopóki nie zatwierdził wyboru. Nie dotyczy to wydarzenia, które pozwala tylko dodawać benefity: tam wybranego benefitu wolontariusz już nie usuwa i prosi o to organizatora.

## Zatwierdzenie wyboru

Wolontariusz zatwierdza wybór, gdy uzna go za gotowy. Zatwierdzić można tylko w terminie wyboru. Przed zatwierdzeniem system ostrzega, jeśli wolontariuszowi zostały niewykorzystane punkty.

Po zatwierdzeniu wolontariusz nie dodaje i nie usuwa benefitów. Zatwierdzenie może cofnąć tylko organizator.

Zatwierdzenie wyboru jest krokiem listy kontrolnej osoby, gdy wydarzenie korzysta z benefitów (zob. [Profil wolontariusza](../wolontariusz/profil.md)).

Stany wyboru przedstawia rysunek 1.

```mermaid
stateDiagram-v2
    [*] --> Zamknięty: przed terminem
    Zamknięty --> Otwarty: zaczyna się termin wyboru
    Otwarty --> Otwarty: wolontariusz dodaje albo usuwa benefit
    Otwarty --> Zatwierdzony: wolontariusz zatwierdza
    Zatwierdzony --> Otwarty: organizator cofa zatwierdzenie
    Otwarty --> Zamknięty: kończy się termin wyboru
```

*Rys. 1. Stany wyboru benefitów wolontariusza*

## Co zmienia organizator

Organizator działu, do którego osoba należy, i administrator mogą:

- dodać osobie benefit i usunąć go – także benefit niedostępny do samodzielnego wyboru,
- dodać albo odjąć osobie punkty,
- zmienić poziom osoby i przypisać ją do grupy benefitów albo usunąć z grupy,
- zatwierdzić wybór osoby albo cofnąć zatwierdzenie,
- wprowadzić te same zmiany naraz dla wielu zaznaczonych osób.

Organizatora nie obowiązuje termin wyboru ani zatwierdzenie wyboru przez wolontariusza.

Gdy organizator zmieni benefity, poziom, grupę benefitów albo punkty osoby, system wysyła jej powiadomienie (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)). Domyślnie powiadomienie mówi tylko, że coś się zmieniło; wydarzenie może ustawić, żeby wymieniało, co organizator zmienił. Zmiany wprowadzonej u samego siebie system nie zgłasza. Każdą zmianę system zapisuje w dzienniku audytu razem z tym, kto ją wprowadził.

## Zestawienia

Organizator pobiera listę wolontariuszy z ich benefitami, poziomem, grupą benefitów i punktami oraz listę osób, które wybrały wskazany benefit. Zestawienie służy do przygotowania i wydania benefitów na wydarzeniu.

## Pytania otwarte

- TODO(pytanie): czy powiadomienie o zmianie wprowadzonej przez organizatora wychodzi zawsze? W wersji 1 przy pojedynczej zmianie wychodzi zawsze, a przy zapisie kilku zmian naraz organizator decyduje, czy je wysłać.
- TODO(pytanie): czy wolontariusz ma móc sam cofnąć zatwierdzenie wyboru, dopóki trwa termin? W wersji 1 nie może, cofa je tylko organizator.
- TODO(pytanie): czy koniec terminu wyboru ma sam zatwierdzać wybór i zaliczać krok listy kontrolnej? W wersji 1 krok jest zaliczony tylko wtedy, gdy wolontariusz sam zatwierdził wybór.
- TODO(pytanie): jak liczyć warunek „liczba wydarzeń” – po wszystkich wydarzeniach, w których osoba brała udział, czy tylko po trwających? W wersji 1 liczą się tylko wydarzenia aktywne, więc historia z zakończonych wydarzeń nie jest brana pod uwagę.
- TODO(pytanie): czy warunek „tylko dla osób, które należą do działu trwającego wydarzenia” jest potrzebny? W wersji 1 istnieje, ale każda osoba z członkostwem w dziale spełnia go od razu.
- TODO(pytanie): czy benefit ma mieć limit sztuk, po którego wyczerpaniu nie da się go wybrać? W wersji 1 limitu nie ma.
- TODO(pytanie): czy system ma zapisywać, że benefit został wolontariuszowi wydany na wydarzeniu? W wersji 1 system zna tylko wybór, a wydanie odbywa się poza systemem.
- TODO(pytanie): co się dzieje z wyborem, gdy administrator usunie benefit z listy albo podniesie jego koszt? W wersji 1 usunięcie benefitu usuwa go u wszystkich, którzy go wybrali, bez powiadomienia, a zmiana kosztu od razu zmienia liczbę wydanych punktów.
- TODO(pytanie): czy poziom i grupa mają się łączyć, np. zadeklarowany poziom przypisuje osobę do grupy? W wersji 1 deklarowanego poziomu nie ma, a grupy (w interfejsie „poziomy”) pełnią jego rolę: mają opis wymagania, np. „minimum 10 godzin”, i punkty.
- TODO(pytanie): czy osoba może należeć do kilku grup benefitów naraz? W wersji 1 ma najwyżej jedną grupę w wydarzeniu.
- TODO(pytanie): co się dzieje z wybranymi benefitami, gdy organizator zmieni osobie grupę i osoba ma mniej punktów, niż wydała, albo traci dostęp do benefitu przypisanego do grupy? W wersji 1 wybrane benefity zostają.
- TODO(pytanie): czy usunięcie grupy, do której ktoś należy, powinno być zablokowane albo wymagać potwierdzenia? W wersji 1 grupa znika bez ostrzeżenia i bez powiadomienia osób.
- TODO(pytanie): czy system ma sprawdzać warunki widoczności także przy samym wyborze? W wersji 1 sprawdza je tylko przy pokazywaniu listy: przy wyborze nie sprawdza ani grupy, ani pozostałych warunków, więc benefit niewidoczny dla osoby da się wybrać z pominięciem interfejsu.
