---
sidebar_position: 2
title: Centrum informacji
---

# Centrum informacji

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Działy i zespoły” oraz „Rejestracja i logowanie” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Centrum informacji to miejsce w systemie z dokumentacją i informacjami ważnymi dla wolontariuszy wydarzenia: aktualnościami, instrukcjami i zasobami. Ta strona opisuje, z czego centrum się składa, kto je redaguje i kto widzi którą stronę.

## Założenia

- Każde wydarzenie ma własne centrum informacji. Wydarzenie decyduje, czy z niego korzysta.
- Centrum składa się ze stron, a strona z bloków treści ułożonych jeden pod drugim.
- Stronę widzą wszyscy wolontariusze wydarzenia albo tylko członkowie jednego działu.
- Stronę i blok można przygotować bez publikowania. Nieopublikowanej treści wolontariusze nie widzą.
- Jedna strona jest stroną startową: otwiera się, gdy osoba wchodzi do centrum.
- Tytuły stron i bloków podaje się osobno dla każdego języka.
- Treść centrum redaguje osoba, której rola na to pozwala. Wolontariusze tylko ją czytają.
- Osoba bez uczestnictwa w wydarzeniu nie widzi jego centrum informacji (zob. [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md)).
- Działu, który ma strony w centrum informacji, nie można usunąć (zob. [Działy i zespoły](dzialy-i-zespoly.md)).

## Centrum a wydarzenie

Wydarzenie włącza centrum informacji w swoich ustawieniach (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Centrum ma trzy stany:

- wyłączone – nikt go nie widzi,
- w przygotowaniu – widzą je tylko osoby, które je redagują; dostają przy tym informację, że wolontariusze centrum jeszcze nie widzą,
- włączone – widzą je wolontariusze wydarzenia.

Strony jednego wydarzenia nie są widoczne w innym wydarzeniu.

## Strona

Ustawienia strony przedstawia tabela 1.

| Ustawienie | Opis |
| --- | --- |
| Tytuł | Podawany osobno dla każdego języka; osoba widzi tytuł w swoim języku, a gdy go brakuje – w innym, który został podany |
| Adres | Krótka nazwa strony w adresie, niepowtarzalna w wydarzeniu; gdy redagujący jej nie poda, system tworzy ją z tytułu |
| Kolejność | Miejsce strony w spisie stron centrum |
| Strona startowa | Oznaczenie strony, która otwiera się jako pierwsza; wydarzenie ma najwyżej jedną taką stronę |
| Opublikowana | Czy wolontariusze widzą stronę |
| Widoczna dla | Wszyscy wolontariusze wydarzenia albo członkowie jednego wybranego działu |

*Tabela 1. Ustawienia strony centrum informacji*

Gdy żadna strona nie jest oznaczona jako startowa, centrum otwiera pierwszą stronę ze spisu, którą osoba może zobaczyć.

## Bloki treści

Strona składa się z bloków. Każdy blok ma rodzaj, opcjonalny tytuł w każdym języku, kolejność na stronie i własne oznaczenie publikacji. Rodzaje bloków przedstawia tabela 2.

| Rodzaj | Co zawiera | Do czego służy |
| --- | --- | --- |
| Tekst | Treść zapisana w Markdownie | Aktualności, instrukcje, opisy |
| HTML | Treść zapisana w HTML | Układ, którego nie da się uzyskać w Markdownie |
| Kafelki | Lista elementów; każdy ma treść, a może mieć tytuł i odnośnik | Zestaw skrótów, np. do regulaminu, mapy i kontaktów |

*Tabela 2. Rodzaje bloków treści*

Blok tekstowy i blok HTML muszą mieć treść. Każdy kafelek musi mieć treść. System usuwa z treści niebezpieczne elementy, zanim pokaże ją czytającemu.

Redagujący widzi podgląd strony w takiej postaci, w jakiej zobaczy ją wolontariusz.

## Kto widzi stronę

To, kto widzi stronę, przedstawia rysunek 1.

```mermaid
flowchart TD
    A[Osoba otwiera stronę centrum] --> B{Centrum włączone dla wolontariuszy?}
    B -- nie --> C{Osoba redaguje centrum?}
    C -- nie --> X[Nie widzi centrum]
    C -- tak --> Z[Widzi stronę]
    B -- tak --> C2{Osoba redaguje centrum?}
    C2 -- tak --> Z
    C2 -- nie --> D{Strona opublikowana?}
    D -- nie --> Y[Nie widzi strony]
    D -- tak --> E{Strona ograniczona do działu?}
    E -- nie --> Z
    E -- tak --> F{Osoba jest członkiem tego działu?}
    F -- tak --> Z
    F -- nie --> Y
```

*Rys. 1. Kto widzi stronę centrum informacji*

Strony, której osoba nie może zobaczyć, nie ma też w jej spisie stron. Na opublikowanej stronie wolontariusz widzi tylko opublikowane bloki.

Osoba usunięta z działu traci dostęp do stron ograniczonych do tego działu (zob. [Działy i zespoły](dzialy-i-zespoly.md)).

## Co robi redagujący

Osoba redagująca centrum:

- tworzy, zmienia i usuwa strony,
- ustawia kolejność stron i wybiera stronę startową,
- ogranicza stronę do członków działu albo udostępnia ją wszystkim,
- dodaje, zmienia, przestawia i usuwa bloki na stronie,
- publikuje strony i bloki oraz cofa publikację,
- ogląda podgląd strony przed publikacją.

Usunięcie strony usuwa wszystkie jej bloki. Zmiana treści jest widoczna dla wolontariuszy od razu.

## Pytania otwarte

- TODO(pytanie): kto redaguje centrum informacji – każdy organizator, organizator tylko dla stron swojego działu czy osoba z osobnym uprawnieniem? W wersji 1 robi to tylko administrator wydarzenia.
- TODO(pytanie): czy osoba bez uczestnictwa w wydarzeniu może przeczytać strony dostępne dla wszystkich? W wersji 1 może: system sprawdza tylko, czy osoba jest zalogowana, co jest niezgodne ze stroną „Rejestracja i logowanie”.
- TODO(pytanie): czy organizator działu, który nie jest jego członkiem, ma widzieć strony ograniczone do tego działu? W wersji 1 nie widzi – liczy się tylko członkostwo.
- TODO(pytanie): czy stronę można ograniczyć do kilku działów albo do zespołu? W wersji 1 tylko do jednego działu.
- TODO(pytanie): czy treść strony ma być pisana osobno w każdym języku? W wersji 1 tłumaczy się tylko tytuły stron i bloków; treść jest jedna dla wszystkich języków.
- TODO(pytanie): czy blok HTML ma zostać? W wersji 1 redagujący wpisuje dowolny HTML, a system czyści go dopiero przy wyświetlaniu.
- TODO(pytanie): czy wolontariusze mają dostawać powiadomienie o nowej albo zmienionej stronie? W wersji 1 nie dostają.
- TODO(pytanie): czy system ma zapisywać w dzienniku audytu zmiany w centrum informacji i przechowywać poprzednie wersje stron? W wersji 1 nie robi ani jednego, ani drugiego.
- TODO(pytanie): czy centrum ma być dostępne dla osób bez konta, np. jako informacja dla kandydatów na wolontariuszy? W wersji 1 wymaga zalogowania.
- TODO(pytanie): definicja w słowniku mówi, że centrum jest „wyświetlane publicznie dla wszystkich wolontariuszy” – czy „publicznie” oznacza tu wolontariuszy wydarzenia? Strona przyjmuje, że tak.
