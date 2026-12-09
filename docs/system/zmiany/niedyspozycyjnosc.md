---
sidebar_position: 1.5
title: Niedyspozycyjność
---

# Niedyspozycyjność

Niedyspozycyjność to okres, w którym wolontariusz nie może pracować na wydarzeniu. Ta strona opisuje jej rodzaje, to, skąd się bierze, jak wpływa na przydział i co robi z nią operator zmian. To, jak osoba ją zgłasza, opisuje strona [Niedyspozycyjność, przyjazd i wyjazd](../wolontariusz/niedyspozycyjnosc-przyjazd-wyjazd.md).

## Założenia

- Niedyspozycyjność jest pełna albo warunkowa. Pełna blokuje przydział w tym czasie, warunkowa tylko ostrzega operatora zmian.
- Zgłoszenie niedyspozycyjności działa od razu. Nie czeka na akceptację.
- Osoba, której rola na to pozwala, może odrzucić zgłoszenie. Musi podać powód, a osoba dostaje o tym powiadomienie.
- Niedyspozycyjność nie może kolidować z istniejącym przydziałem. Najpierw operator zmian zmienia przydział.
- Z przyjazdu i wyjazdu system sam tworzy niedyspozycyjność. Przyjazdu i wyjazdu nie da się odrzucić.
- Niedyspozycyjność osoby widzą tylko osoby, których rola na to pozwala. Inni wolontariusze jej nie widzą.

## Rodzaje

Rodzaje niedyspozycyjności przedstawia tabela 1.

| Rodzaj | Co oznacza | Skutek dla planowania |
| --- | --- | --- |
| Pełna | Osoba w tym czasie nie może pracować | Osoby nie da się przydzielić do zmiany w tym czasie |
| Warunkowa | Osoba może pracować pod pewnym warunkiem, który opisuje w uwadze | Operator zmian widzi ostrzeżenie i sam decyduje |

*Tabela 1. Rodzaje niedyspozycyjności*

Miejsce niedyspozycyjności wśród warunków przydziału opisuje strona [Definicje i podstawowe typy zmian](definicje.md).

## Skąd bierze się niedyspozycyjność

Niedyspozycyjność osoby powstaje na cztery sposoby:

- osoba zgłasza ją sama,
- osoba, której rola na to pozwala, wpisuje ją w imieniu osoby,
- system tworzy ją z przyjazdu i wyjazdu osoby,
- operator zmian wpisuje osobie w siatce godzin kategorię służby oznaczoną jako blokada, np. przerwę.

Odrzucić można tylko niedyspozycyjność zgłoszoną przez osobę. Pozostałe zmienia ten, kto je wprowadził: osoba z uprawnieniem, operator zmian w siatce godzin albo osoba przez zmianę przyjazdu i wyjazdu.

## Kolizja z przydziałem

System nie przyjmuje niedyspozycyjności na czas, w którym osoba ma już przydział – ani od osoby, ani od kogoś, kto wpisuje ją w jej imieniu. Operator zmian najpierw zmienia albo anuluje przydział, a dopiero potem wpisuje niedyspozycyjność.

Wyjątkiem jest przyjazd i wyjazd (zob. sekcję „Niedyspozycyjność z przyjazdu i wyjazdu”).

## Stany zgłoszenia

Zgłoszenie osoby działa od razu. Osoba, której rola na to pozwala, może je odrzucić. Podaje powód, a system wysyła osobie powiadomienie z tym powodem. Odrzucone zgłoszenie przestaje wpływać na planowanie; osoba widzi je nadal razem z powodem, ale nie może go już zmienić. Odrzucone zgłoszenie zmienia tylko operator zmian.

Osoba może zgłosić ponownie okres, którego zgłoszenie zostało odrzucone. Takie zgłoszenie nie działa od razu: czeka, aż zaakceptuje je operator zmian. Operator zmian może je też odrzucić. Osoba dostaje wtedy powiadomienie, a zgłoszenie znika.

Stany zgłoszenia przedstawia rysunek 1.

```mermaid
stateDiagram-v2
    [*] --> Aktywne: osoba zgłasza
    Aktywne --> Aktywne: osoba zmienia
    Aktywne --> Odrzucone: osoba z uprawnieniem odrzuca z powodem
    Aktywne --> [*]: osoba usuwa
    [*] --> Oczekujące: osoba zgłasza ponownie odrzucony okres
    Oczekujące --> Aktywne: operator zmian akceptuje
    Oczekujące --> [*]: operator zmian odrzuca, zgłoszenie znika
```

*Rys. 1. Stany zgłoszenia niedyspozycyjności*

## Niedyspozycyjność z przyjazdu i wyjazdu

Z przyjazdu i wyjazdu osoby system tworzy pełną niedyspozycyjność w oknie planowania zmian:

- od początku okna do przyjazdu,
- od wyjazdu do końca okna.

Przykładowo, okno planowania zmian trwa od środy do poniedziałku, a osoba przyjeżdża w czwartek o 16:00 i wyjeżdża w niedzielę o 12:00. Osoby nie da się przydzielić do zmiany od środy do czwartku 16:00 ani od niedzieli 12:00 do końca poniedziałku.

Gdy osoba zmieni przyjazd albo wyjazd, system tworzy tę niedyspozycyjność od nowa.

Osoba może zmienić przyjazd albo wyjazd także wtedy, gdy nowy czas koliduje z jej przydziałem: przyjazd wypada po początku zmiany albo wyjazd przed jej końcem. System przyjmuje zmianę, ostrzega osobę i wysyła operatorowi zmian działu powiadomienie o nowej kolizji.

Przyjazdu i wyjazdu nie da się odrzucić. Osoba z uprawnieniem może je tylko zmienić w imieniu osoby.

## Kto co robi

Odrzucać zgłoszenia i wpisywać niedyspozycyjność za osobę może tylko ten, komu pozwala na to rola (zob. [Uprawnienia i role](../administrator/uprawnienia-i-role.md)). Taka osoba:

- widzi niedyspozycyjność oraz przyjazd i wyjazd osób,
- odrzuca zgłoszenie niedyspozycyjności, podając powód,
- wpisuje niedyspozycyjność oraz przyjazd i wyjazd w imieniu osoby, także poza terminem zgłaszania i wtedy, gdy wydarzenie wyłączyło samodzielne zgłaszanie.

Operator zmian:

- widzi niedyspozycyjność członków swojego działu,
- zmienia odrzucone zgłoszenia,
- akceptuje albo odrzuca ponowne zgłoszenia odrzuconych okresów,
- widzi listę osób, które nie podały przyjazdu i wyjazdu, i wpisuje je za osobę,
- dostaje powiadomienie, gdy przyjazd albo wyjazd osoby zaczyna kolidować z jej przydziałem,
- może włączyć sobie w profilu powiadomienie o każdym nowym zgłoszeniu niedyspozycyjności; domyślnie go nie dostaje.

Termin zgłaszania ustala wydarzenie (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)).
