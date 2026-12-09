---
sidebar_position: 2
title: Benefity oparte na godzinach przydziału
---

# Benefity oparte na godzinach przydziału

:::warning[Szkic]
Szkic zebrany z ustaleń ze strony „Definicje i podstawowe typy zmian” i uzupełniony na podstawie działania wersji 1. Ta strona nie miała żadnych wcześniejszych ustaleń: samo znaczenie „godzin przydziału” wymaga potwierdzenia. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Godziny przydziału to godziny wynikające z przydziałów wolontariusza do zmian, czyli jego godziny zaplanowane. Ta strona opisuje, jak system je liczy, z czym je porównuje i jaki mają związek z benefitami.

## Założenia

- Godziny zaplanowane to suma czasu trwania zmian, do których wolontariusz jest przydzielony.
- System liczy je sam z przydziałów. Nikt ich nie wpisuje.
- Liczy się każdy aktualny przydział, bez względu na to, czy powstał z przydzielenia przez operatora zmian, z samodzielnego zapisu, czy z siatki godzin. Anulowany przydział się nie liczy.
- Godziny ze zmian są godzinami etapu „w trakcie wydarzenia”.
- System porównuje godziny zaplanowane z zadeklarowanymi. Przekroczenie daje ostrzeżenie, nie blokadę.
- Obecność na zmianie nie zmienia godzin zaplanowanych i nie tworzy przepracowanych godzin.
- Godziny zaplanowane same nie dają punktów. Punkty na benefity wynikają z poziomu i z zadeklarowanych godzin (zob. [Założenia systemu benefitów](zalozenia.md)).

## Godziny przydziału a wydarzenie

Godziny zaplanowane system liczy osobno dla każdego wydarzenia, z jego zmian. Liczy je także w wydarzeniu, które nie korzysta z deklaracji godzin – wtedy pokazuje samą sumę, bez porównania.

## Jak system liczy godziny

System sumuje czas trwania wszystkich zmian, do których wolontariusz ma aktualny przydział, i podaje wynik w godzinach z dokładnością do setnych części.

Przykładowo, wolontariusz jest przydzielony do zmiany trwającej 4 godziny i do zmiany trwającej 2 godziny 30 minut. Ma 6,5 godziny zaplanowanej. Gdy operator zmian anuluje drugi przydział, zostają 4 godziny.

Przydział do stanowiska liczy się w całości, na cały czas trwania zmiany. Zmiany i przydziały opisuje strona [Definicje i podstawowe typy zmian](../zmiany/definicje.md).

## Porównanie z zadeklarowanymi godzinami

Godziny zaplanowane system porównuje z godzinami, które osoba zadeklarowała na etap „w trakcie wydarzenia” (zob. [Benefity oparte na karcie godzin](benefity-oparte-na-karcie-godzin.md)). To, z którą częścią deklaracji porównuje, zależy od stanowiska. Przedstawia to tabela 1.

| Stanowisko | Z czym system porównuje |
| --- | --- |
| Należy do zespołu, dla którego osoba ma zadeklarowane godziny | Godziny zadeklarowane dla tego zespołu i zmiany na stanowiskach tego zespołu |
| Należy do działu | Godziny zadeklarowane dla tego działu i zmiany na stanowiskach tego działu |
| Nie należy do działu | Wszystkie godziny zadeklarowane w wydarzeniu i wszystkie zmiany osoby |

*Tabela 1. Zakres porównania godzin zaplanowanych z zadeklarowanymi*

Stanowisko bez działu system zalicza do działu lokalizacji zmiany, gdy lokalizacja ma dokładnie jeden dział.

## Ostrzeżenie o przekroczeniu

Przed przydziałem system sprawdza, czy po dodaniu zmiany godziny zaplanowane przekroczą zadeklarowane. Jeśli tak:

- operator zmian widzi ostrzeżenie z liczbą godzin zadeklarowanych, zaplanowanych dotąd i zaplanowanych po przydziale,
- wolontariusz, który zapisuje się sam, widzi takie samo ostrzeżenie przed potwierdzeniem zapisu,
- przydział można wykonać mimo ostrzeżenia; nie jest to pominięcie warunku i system nie zapisuje go jako pominięcia.

Operator zmian widzi też przy każdej osobie zestawienie „zaplanowane / zadeklarowane”, np. 5/4. Przykład takiego zestawienia zawiera strona [Definicje i podstawowe typy zmian](../zmiany/definicje.md).

## Związek z benefitami

Godziny zaplanowane służą do kontroli deklaracji: pokazują, czy dział zaplanował osobie tyle pracy, ile zadeklarowała, i czy jej nie przeciążył. Na punkty wpływa deklaracja, a nie plan:

- osoba, której zaplanowano mniej godzin, niż zadeklarowała, zachowuje punkty z deklaracji,
- osoba, której zaplanowano więcej, nie dostaje dodatkowych punktów; organizator może je dodać korektą punktów albo zmienić deklarację (zob. [Wybór benefitów](wybor-benefitow.md)).

## Pytania otwarte

- TODO(pytanie): co oznaczają „godziny przydziału” w tytule tej strony – godziny ze zmian, do których wolontariusz jest przydzielony (tak przyjęto w szkicu, zgodnie z pojęciem „Przydział” ze słownika), czy godziny, które organizator rozdziela osobie na działy i zespoły? W wersji 1 istnieje to drugie pod nazwą „godziny przydzielone” albo „cel godzinowy”: organizator dzieli deklarację osoby na działy, zespoły i etapy.
- TODO(pytanie): czy godziny przydziału mają być osobnym systemem benefitów, w którym punkty wynikają wprost ze zmian, bez deklaracji? Strony „Ustawienia wydarzenia” i „Aplikacja wolontariacka” znają tylko kartę godzin, poziomy i brak liczenia. W wersji 1 godziny ze zmian nie dają punktów.
- TODO(pytanie): jeśli godziny ze zmian mają dawać punkty – w której chwili: po przydziale, po potwierdzonej obecności czy po zakończeniu wydarzenia? I co z punktami już wydanymi na benefity, gdy przydział zostanie anulowany? W wersji 1 nie ma takiego mechanizmu.
- TODO(pytanie): czy nieobecność na zmianie ma zmniejszać godziny albo punkty? W wersji 1 obecność niczego nie zmienia: zmiana, na którą osoba nie przyszła, nadal liczy się do godzin zaplanowanych.
- TODO(pytanie): czy zmiany przed wydarzeniem i po nim, np. montaż i demontaż, mają liczyć się do etapów „przed” i „po”? W wersji 1 każda zmiana liczy się jako godziny „w trakcie wydarzenia”, bez względu na datę.
- TODO(pytanie): czy osoba ma dostać ostrzeżenie także wtedy, gdy zaplanowano jej wyraźnie mniej godzin, niż zadeklarowała? W wersji 1 ostrzeżenie dotyczy tylko przekroczenia.
- TODO(pytanie): czy blokada w siatce godzin, np. przerwa, ma zmniejszać godziny zaplanowane? W wersji 1 blokada nie tworzy zmiany, więc do godzin się nie liczy.
- TODO(pytanie): jak liczyć zastępstwo – czy godziny zmiany przechodzą z osoby zastępowanej na zastępującą? W wersji 1 liczy się każdy aktualny przydział, a anulowany nie.
