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
- Wolontariusz wybiera benefit tylko wtedy, gdy ma na niego dość punktów. Skąd biorą się punkty, opisuje strona [Założenia systemu benefitów](zalozenia.md).
- Ten sam benefit wolontariusz wybiera najwyżej raz.
- Wybór jest możliwy w terminie ustalonym przez wydarzenie.
- Wolontariusz zatwierdza swój wybór. Po zatwierdzeniu nie zmienia go sam.
- Wydarzenie może pozwolić wolontariuszom tylko dodawać benefity, bez usuwania już wybranych.
- Benefit może być widoczny tylko dla części wolontariuszy albo niedostępny do samodzielnego wyboru – wtedy przyznaje go organizator.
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
- tylko dla wybranych poziomów – benefit widzi osoba, która ma jeden z nich (zob. [Benefity oparte na deklarowanym poziomie](benefity-oparte-na-deklarowanym-poziomie.md#benefity-z-poziomu)).

Benefit bez warunków widzą wszyscy wolontariusze wydarzenia. Benefit już wybrany albo przyznany wolontariusz widzi zawsze.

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
- zmienić poziom osoby,
- zatwierdzić wybór osoby albo cofnąć zatwierdzenie,
- wprowadzić te same zmiany naraz dla wielu zaznaczonych osób.

Organizatora nie obowiązuje termin wyboru ani zatwierdzenie wyboru przez wolontariusza.

Gdy organizator zmieni benefity, poziom albo punkty osoby, system wysyła jej powiadomienie (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)). Domyślnie powiadomienie mówi tylko, że coś się zmieniło; wydarzenie może ustawić, żeby wymieniało, co organizator zmienił. Zmiany wprowadzonej u samego siebie system nie zgłasza. Każdą zmianę system zapisuje w dzienniku audytu razem z tym, kto ją wprowadził.

## Zestawienia

Organizator pobiera listę wolontariuszy z ich benefitami, poziomem i punktami oraz listę osób, które wybrały wskazany benefit. Zestawienie służy do przygotowania i wydania benefitów na wydarzeniu.

## Pytania otwarte

- TODO(pytanie): czy organizator może przyznać benefit osobie, która nie ma na niego punktów? W wersji 1 może: system nie sprawdza wtedy punktów, a wydane punkty mogą przekroczyć posiadane.
- TODO(pytanie): czy powiadomienie o zmianie wprowadzonej przez organizatora wychodzi zawsze? W wersji 1 przy pojedynczej zmianie wychodzi zawsze, a przy zapisie kilku zmian naraz organizator decyduje, czy je wysłać.
- TODO(pytanie): czy wolontariusz ma móc sam cofnąć zatwierdzenie wyboru, dopóki trwa termin? W wersji 1 nie może, cofa je tylko organizator.
- TODO(pytanie): czy koniec terminu wyboru ma sam zatwierdzać wybór i zaliczać krok listy kontrolnej? W wersji 1 krok jest zaliczony tylko wtedy, gdy wolontariusz sam zatwierdził wybór.
- TODO(pytanie): jak liczyć warunek „liczba wydarzeń” – po wszystkich wydarzeniach, w których osoba brała udział, czy tylko po trwających? W wersji 1 liczą się tylko wydarzenia aktywne, więc historia z zakończonych wydarzeń nie jest brana pod uwagę.
- TODO(pytanie): czy warunek „tylko dla osób, które należą do działu trwającego wydarzenia” jest potrzebny? W wersji 1 istnieje, ale każda osoba z członkostwem w dziale spełnia go od razu.
- TODO(pytanie): czy benefit ma mieć limit sztuk, po którego wyczerpaniu nie da się go wybrać? W wersji 1 limitu nie ma.
- TODO(pytanie): czy system ma zapisywać, że benefit został wolontariuszowi wydany na wydarzeniu? W wersji 1 system zna tylko wybór, a wydanie odbywa się poza systemem.
- TODO(pytanie): co się dzieje z wyborem, gdy administrator usunie benefit z listy albo podniesie jego koszt? W wersji 1 usunięcie benefitu usuwa go u wszystkich, którzy go wybrali, bez powiadomienia, a zmiana kosztu od razu zmienia liczbę wydanych punktów.
