---
sidebar_position: 1
title: Założenia systemu benefitów
---

# Założenia systemu benefitów

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Aplikacja wolontariacka”, „Rozpatrywanie aplikacji”, „Działy i zespoły” oraz „Ustawienia wydarzenia” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

System benefitów ustala, które benefity przysługują wolontariuszowi w wydarzeniu, i pozwala mu je wybrać. Ta strona opisuje pojęcia wspólne dla całego modułu: punkty, systemy benefitów i podział pracy między wolontariusza, organizatora i administratora.

## Założenia

- Benefity, poziomy i punkty należą do wydarzenia. Każde wydarzenie ma własną listę benefitów, a wolontariusz ma w każdym wydarzeniu osobne punkty i osobny wybór.
- Wolontariusz wybiera benefity za punkty. Każdy benefit ma koszt w punktach, a wolontariusz nie może wybrać benefitu, na który nie ma punktów. Wyjątkiem jest poziom ze stałym zestawem benefitów: osoba dostaje wtedy zestaw swojego poziomu i nie wybiera.
- Punkty wolontariusza pochodzą z trzech źródeł: z poziomu, z zadeklarowanych godzin i z korekty punktów.
- Wydarzenie wybiera sposób przyznawania benefitów: benefity oparte na karcie godzin, benefity oparte na deklarowanym poziomie albo brak deklaracji i liczenia godzin. Karta godzin jest osobnym modułem wydarzenia i działa niezależnie od tego wyboru.
- Osoba deklaruje godziny albo poziom w aplikacji wolontariackiej. Zadeklarowany poziom wyznacza godziny, które osoba musi przepracować. Akceptacja aplikacji blokuje deklarację i poziom – od tej chwili zmienia je tylko organizator. O zmianę deklaracji wolontariusz może poprosić w systemie (zob. [Benefity oparte na karcie godzin](benefity-oparte-na-karcie-godzin.md#prośba-o-zmianę-deklaracji)).
- Benefity wybiera sam wolontariusz, w terminie ustalonym przez wydarzenie. Organizator może ten wybór zmienić.
- O zmianie benefitów, punktów, poziomu albo deklaracji wprowadzonej przez organizatora wolontariusz dostaje powiadomienie.
- System zapisuje każdą zmianę benefitów, punktów, poziomu i godzin w dzienniku audytu.
- Usunięcie osoby z wydarzenia usuwa jej benefity i przepracowane godziny w tym wydarzeniu.

## Benefity a wydarzenie

Konto osoby jest wspólne dla wszystkich wydarzeń, a benefity nie. Lista benefitów, lista poziomów, przeliczniki godzin na punkty i termin wyboru są ustawieniami wydarzenia (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Punkty z jednego wydarzenia nie przechodzą na następne.

Benefity widzi i wybiera tylko osoba z uczestnictwem w wydarzeniu i z aktywnym kontem. Osoba, która ma w wydarzeniu tylko aplikację, nie widzi jego benefitów ani karty godzin (zob. [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md)).

## Punkty

Punkty to miara, za którą wolontariusz wybiera benefity. Źródła punktów przedstawia tabela 1.

| Źródło | Skąd się bierze | Opis zasad |
| --- | --- | --- |
| Poziom | Zadeklarowany poziom daje ustaloną liczbę punktów, gdy wydarzenie przyznaje za poziom punkty, a nie stały zestaw | [Benefity oparte na deklarowanym poziomie](benefity-oparte-na-deklarowanym-poziomie.md) |
| Zadeklarowane godziny | Każda zadeklarowana godzina daje punkty według przelicznika wydarzenia | [Benefity oparte na karcie godzin](benefity-oparte-na-karcie-godzin.md) |
| Korekta punktów | Organizator dodaje albo odejmuje punkty konkretnej osobie | [Wybór benefitów](wybor-benefitow.md) |

*Tabela 1. Źródła punktów wolontariusza*

System liczy punkty w trzech krokach:

1. Sumuje punkty z poziomu, punkty z zadeklarowanych godzin i korektę punktów. Suma nie może być mniejsza niż zero.
2. Odejmuje koszt wybranych benefitów.
3. Wynik to punkty, które wolontariusz może jeszcze wydać.

Przykładowo, poziom daje osobie 10 punktów, zadeklarowane godziny 8 punktów, a organizator odjął jej 2 punkty. Osoba ma 16 punktów. Po wyborze benefitów o koszcie 5 i 7 punktów zostają jej 4 punkty.

## Systemy benefitów

Wydarzenie wybiera, na czym opiera benefity. Dostępne systemy przedstawia tabela 2.

| Sposób | Co osoba podaje w aplikacji | Co dostaje | Ile godzin musi przepracować | Opis zasad |
| --- | --- | --- | --- | --- |
| Benefity oparte na karcie godzin | Godziny zadeklarowane osobno dla każdego działu | Punkty z zadeklarowanych godzin | Zadeklarowane godziny | [Benefity oparte na karcie godzin](benefity-oparte-na-karcie-godzin.md) |
| Benefity oparte na deklarowanym poziomie | Poziom z listy wydarzenia, dla działu albo dla całego wydarzenia | Stały zestaw benefitów albo punkty z poziomu, zależnie od ustawienia wydarzenia | Wymagane godziny poziomu, w dziale albo w całym wydarzeniu | [Benefity oparte na deklarowanym poziomie](benefity-oparte-na-deklarowanym-poziomie.md) |
| Brak deklaracji i liczenia godzin | Nic | Tylko punkty z korekty punktów | – | – |

*Tabela 2. Sposoby przyznawania benefitów*

Karta godzin, w której system liczy godziny zadeklarowane, zaplanowane i przepracowane, jest osobnym modułem wydarzenia. Działa przy każdym sposobie przyznawania benefitów. Przy deklarowanym poziomie godzinami zadeklarowanymi są wymagane godziny poziomu, więc karta pokazuje, czy osoba przepracowała tyle, ile wymaga jej poziom (zob. [Karta godzin](karta-godzin.md)).

Sam wybór benefitów za punkty działa tak samo w każdym systemie (zob. [Wybór benefitów](wybor-benefitow.md)). Przy poziomie ze stałym zestawem benefitów osoba nie wybiera.

## Kto co robi

Podział czynności przedstawia tabela 3.

| Kto | Co robi |
| --- | --- |
| Wolontariusz | Deklaruje godziny albo poziom w aplikacji, wybiera benefity, zatwierdza wybór, przegląda swoją kartę godzin |
| Organizator działu osoby | Zmienia jej deklarację, poziom, punkty i wybrane benefity, wpisuje przepracowane godziny |
| Administrator | Ustawia system benefitów wydarzenia, listę benefitów i poziomów, przeliczniki, limity i termin wyboru; może wszystko to, co organizator |

*Tabela 3. Podział czynności w systemie benefitów*

To, co wolontariusz widzi i robi, opisuje strona [Benefity i karta godzin](../wolontariusz/benefity-i-karta-godzin.md).

## Usunięcie z działu i z wydarzenia

- Usunięcie osoby z działu usuwa godziny albo poziom zadeklarowane dla tego działu, a przepracowane godziny zostawia.
- Usunięcie osoby z wydarzenia usuwa jej przepracowane godziny, deklarację, poziom, punkty i wybrane benefity.

Usunięte dane system zapisuje w dzienniku audytu. Szczegóły opisuje strona [Działy i zespoły](../organizator/dzialy-i-zespoly.md).

## Pytania otwarte

- TODO(pytanie): czy punkty mają zależeć od godzin zadeklarowanych, czy przepracowanych? Słownik przy pojęciu „Benefit” mówi o przepracowanych godzinach. W wersji 1 punkty dają tylko godziny zadeklarowane, a przepracowane niczego nie zmieniają.
- TODO(pytanie): kto może zmieniać benefity, punkty i poziom osoby – każdy organizator działu, do którego osoba należy, czy osoba z osobnym uprawnieniem? W wersji 1 robi to administrator i organizator dowolnego działu osoby, choć benefity dotyczą całego wydarzenia, a nie działu.
- TODO(pytanie): co się dzieje z wybranymi benefitami, gdy osoba traci punkty, np. po usunięciu z działu albo po zmianie poziomu? W wersji 1 wybrane benefity zostają, a osoba ma zero punktów do wydania.
- TODO(pytanie): czy wydarzenie ma móc włączyć deklarację godzin albo kartę godzin tylko dla administratorów, na próbę? W wersji 1 każdą z nich można włączyć w takim trybie.
- TODO(pytanie): czy punkty niewykorzystane w jednym wydarzeniu mają przechodzić na następne? W wersji 1 nie przechodzą.
