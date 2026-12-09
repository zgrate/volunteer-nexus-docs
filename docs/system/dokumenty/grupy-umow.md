---
sidebar_position: 3
title: Grupy umów
---

# Grupy umów

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Rejestracja i logowanie” oraz „Profil wolontariusza” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Grupa umów to zestaw umów, które są zamienne: osoba, która ma jedną umowę z grupy, nie potrzebuje kolejnej. Ta strona opisuje, co należy do grupy, kiedy osoba jest objęta umową z grupy i do czego system tego używa.

## Założenia

- Umowy w jednej grupie są zamienne. Osoba objęta umową z grupy nie dostaje kolejnej umowy z szablonu tej grupy i nie wygeneruje jej sama, także jako nowej wersji swojej umowy.
- Osobę obejmuje umowa podpisana, która nie wygasła, albo umowa otwarta: szkic lub umowa oczekująca na podpis.
- Do grupy należą szablony dokumentów i pojedyncze umowy, np. skan umowy podpisanej poza systemem.
- Grupa należy do jednego wydarzenia albo jest wspólna dla wszystkich wydarzeń.
- Wydarzenie wskazuje jedną grupę jako grupę umowy wolontariackiej. Od niej zależy krok listy kontrolnej i status przekazywany do Foxcons.
- Administrator może oznaczyć, że osoba nie musi podpisywać umowy z grupy – bezterminowo albo do wybranego dnia.
- Ważna umowa na czas nieokreślony chroni osobę przed wyłączeniem w wydarzeniu po terminie ustalonym przez administratora.
- Grupami zarządza administrator. Organizator widzi grupy swoich wydarzeń i grupy wspólne.

## Co należy do grupy

Grupa ma nazwę, opis i wydarzenie; grupa bez wydarzenia jest wspólna. Umowa trafia do grupy na dwa sposoby:

- przez szablon – umowa utworzona z szablonu należy do grup tego szablonu,
- wprost – administrator albo organizator działu osoby przypisuje grupy konkretnej umowie.

Grupy przypisane wprost mają pierwszeństwo: umowa, która ma własne grupy, nie przejmuje grup szablonu.

Szablon i umowa mogą należeć do kilku grup. Umowa wydarzenia może należeć tylko do grup tego wydarzenia i do grup wspólnych.

Przykładowo, grupa „Umowa wolontariacka 2026” zawiera szablon umowy na jedno wydarzenie i szablon umowy na czas nieokreślony. Osoba, która podpisała dowolną z nich, jest objęta grupą i nie dostanie drugiej.

## Kiedy osoba jest objęta umową

System ustala dla osoby i grupy jeden z czterech statusów. Przedstawia je tabela 1.

| Status | Kiedy |
| --- | --- |
| Podpisana | Osoba ma w grupie umowę podpisaną, która nie wygasła |
| Niewymagana | Osoba nie ma podpisanej umowy, ale ma ważne zwolnienie z umowy |
| Oczekuje | Osoba ma w grupie szkic umowy albo umowę oczekującą na podpis |
| Brak | Osoba nie ma w grupie żadnej z tych umów ani zwolnienia |

*Tabela 1. Status osoby w grupie umów*

Umowy odrzucone i wygasłe nie obejmują osoby. Gdy osoba ma w grupie kilka umów, liczy się podpisana, a wśród umów w tym samym stanie – najnowsza.

Status „Podpisana” i „Oczekuje” sprawia, że generowanie dla wielu osób pomija osobę, a osoba nie może sama wygenerować umowy z szablonu tej grupy (zob. [Generowanie dokumentów](generowanie-dokumentow.md#samodzielne-generowanie-dokumentu)). Stany umowy opisuje strona [Podpisywanie i weryfikacja umów](podpisywanie-i-weryfikacja.md).

## Zwolnienie z umowy

Administrator może oznaczyć, że osoba nie musi podpisywać umowy z danej grupy, np. gdy jej umowa jest przechowywana poza systemem. Zwolnienie:

- dotyczy jednej osoby i jednej grupy,
- jest bezterminowe albo ważne do wybranego dnia włącznie,
- może mieć notatkę z uzasadnieniem,
- zapisuje, kto je nadał.

Administrator nadaje i cofa zwolnienie wielu osobom naraz. Osoba ze zwolnieniem ma zaliczony krok listy kontrolnej dotyczący umowy.

## Grupa umowy wolontariackiej wydarzenia

Administrator wskazuje w ustawieniach wydarzenia grupę umowy wolontariackiej (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Może to być grupa tego wydarzenia albo grupa wspólna. System używa jej w dwóch miejscach:

- lista kontrolna – krok „umowa wolontariacka” jest zaliczony, gdy osoba ma w tej grupie umowę podpisaną albo zwolnienie; umowa oczekująca na podpis go nie zalicza (zob. [Profil wolontariusza](../wolontariusz/profil.md)),
- Foxcons – system przekazuje do Foxcons, które osoby nie mają podpisanej umowy ani zwolnienia, żeby obsługa rejestracji mogła dopilnować podpisu (zob. [Foxcons](../integracje-zewnetrzne/foxcons.md)).

Wydarzenie bez wskazanej grupy nie wymaga umowy: lista kontrolna nie pokazuje kroku dotyczącego umowy.

## Umowa na czas nieokreślony a wyłączenie w wydarzeniu

Umowa na czas nieokreślony to umowa bez daty wygaśnięcia. Dopóki jest ważna, system nie wyłącza osoby w wydarzeniu po terminie ustalonym przez administratora. Wyłączanie osób i kont opisuje strona [Anonimizacja i usuwanie danych](../rodo/anonimizacja-i-usuwanie.md).

## Przegląd objęcia umową

Administrator sprawdza dla wydarzenia, które osoby są objęte umową z wybranej grupy albo umową z wybranego szablonu. Przegląd obejmuje osoby z uczestnictwem w wydarzeniu i członków jego działów. Pokazuje:

- status każdej osoby według tabeli 1 oraz umowę, która ją obejmuje,
- liczbę osób w każdym statusie,
- dane osoby, których wymagają szablony grupy, a których osoba nie podała,
- działy osoby i wybrane odpowiedzi na pola niestandardowe.

Przegląd da się zawęzić do działu, statusu, osób z brakami w danych i odpowiedzi na pole niestandardowe. Z przeglądu administrator nadaje zwolnienia i generuje dokumenty dla osób bez umowy.

Przegląd dla szablonu liczy także umowy utworzone z tego szablonu, więc działa również dla szablonu bez grupy.

## Wyłączanie i usuwanie grup

Grupę można wyłączyć. Nieaktywnej grupy nie da się przypisać do szablonu ani umowy, a system nie bierze jej pod uwagę przy pomijaniu osób podczas generowania.

Usunięcie grupy nie usuwa szablonów ani umów. Znika tylko ich przypisanie do grupy.

## Pytania otwarte

- TODO(pytanie): która umowa na czas nieokreślony chroni osobę przed wyłączeniem w wydarzeniu – dowolna, czy tylko umowa z grupy umowy wolontariackiej tego wydarzenia? W wersji 1 tej ochrony nie ma: system nie sprawdza umów przy wyłączaniu.
- TODO(pytanie): czy zwolnienie z umowy także chroni przed wyłączeniem w wydarzeniu? W wersji 1 zwolnienie wpływa tylko na listę kontrolną, przegląd objęcia i status w Foxcons.
- TODO(pytanie): czy szkic umowy ma obejmować osobę tak samo jak umowa wysłana do podpisu? W wersji 1 obejmuje, więc porzucony szkic blokuje wygenerowanie nowej umowy dla wielu osób.
- TODO(pytanie): czy umowa oczekująca na podpis ma zaliczać krok listy kontrolnej? W wersji 1 nie zalicza, choć ta sama umowa wystarcza, żeby pominąć osobę przy generowaniu.
- TODO(pytanie): czy organizator ma nadawać zwolnienia i oglądać przegląd objęcia dla swojego działu? W wersji 1 robi to tylko administrator całego systemu.
- TODO(pytanie): czy osoba ma widzieć, że jest zwolniona z umowy i do kiedy? W wersji 1 widzi tylko zaliczony krok listy kontrolnej.
- TODO(pytanie): czy wydarzenie może wymagać więcej niż jednej umowy, np. umowy i osobnego oświadczenia? W wersji 1 wydarzenie wskazuje jedną grupę.
