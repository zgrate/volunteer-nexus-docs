---
sidebar_position: 1.5
title: Karta godzin
---

# Karta godzin

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Aplikacja wolontariacka”, „Rozpatrywanie aplikacji”, „Definicje i podstawowe typy zmian” oraz „Działy i zespoły” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Karta godzin jest modułem wydarzenia, w którym system liczy godziny wolontariusza: zadeklarowane, zaplanowane i przepracowane. Działa niezależnie od sposobu przyznawania benefitów, także przy benefitach opartych na poziomach. Ta strona opisuje etapy, wpisywanie przepracowanych godzin, zgłoszenie poprawki i porównanie godzin. Deklarację godzin i punkty z niej opisuje strona [Benefity oparte na karcie godzin](benefity-oparte-na-karcie-godzin.md).

## Założenia

- Każde wydarzenie ma osobne karty godzin: godziny z jednego wydarzenia nie przechodzą na następne.
- Wydarzenie włącza kartę godzin jako moduł, niezależnie od sposobu przyznawania benefitów.
- Godziny zadeklarowane i ich porównanie z innymi godzinami są w karcie tylko wtedy, gdy wydarzenie przyznaje benefity oparte na karcie godzin.
- Przepracowane godziny wpisuje organizator. Wolontariusz widzi je, ale ich nie zmienia; może zgłosić błąd we wpisie albo zaproponować brakujący wpis.
- System porównuje godziny przepracowane z zadeklarowanymi i pokazuje, czy deklaracja jest zrealizowana.
- System sumuje godziny zaplanowane dla wolontariusza i porównuje je z zadeklarowanymi. Przekroczenie daje ostrzeżenie i nie wstrzymuje przydziału.

## Karta godzin a wydarzenie

Wydarzenie ustala:

- czy ma włączony moduł karty godzin (zob. [Założenia systemu benefitów](zalozenia.md)),
- chwilę, w której kończy się etap „przed wydarzeniem”, i chwilę, w której zaczyna się etap „po wydarzeniu”.

Ustawienia opisuje strona [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md).

## Etapy

Godziny zadeklarowane i przepracowane dzielą się na trzy etapy. Przedstawia je tabela 1.

| Etap | Co obejmuje |
| --- | --- |
| Przed wydarzeniem | Przygotowania: praca do chwili, którą wydarzenie ustawiło jako koniec tego etapu |
| W trakcie wydarzenia | Praca na miejscu, między końcem etapu „przed” a początkiem etapu „po” |
| Po wydarzeniu | Sprzątanie i rozliczenie: praca od chwili, którą wydarzenie ustawiło jako początek tego etapu |

*Tabela 1. Etapy karty godzin*

## Przepracowane godziny

Przepracowane godziny wpisuje organizator działu, dla którego osoba pracowała, albo administrator, osobnymi wpisami. Wpis przedstawia tabela 2.

| Pole | Opis |
| --- | --- |
| Dział | Dział, dla którego osoba pracowała; wymagany |
| Zespół | Zespół tego działu; niewymagany |
| Data | Dzień, w którym osoba pracowała |
| Liczba godzin | Nie mniejsza niż zero; może mieć część ułamkową |
| Etap | System ustala go sam z daty wpisu |
| Notatka | Niewymagana |

*Tabela 2. Wpis przepracowanych godzin*

Organizator poprawia i usuwa wpisy. System zapisuje, kto dodał wpis, a każdą zmianę i usunięcie odnotowuje w dzienniku audytu.

Obecność na zmianie nie tworzy wpisu sama (zob. [Obecność](../na-wydarzeniu/obecnosc.md)).

### Zgłoszenie poprawki

Wolontariusz, który widzi błąd w swojej karcie godzin, zgłasza go w systemie. Może:

- zgłosić błąd przy istniejącym wpisie,
- zaproponować wpis przepracowanych godzin, którego brakuje.

Zgłoszenie samo niczego w karcie nie zmienia. Wpis dodaje albo poprawia organizator działu.

## Porównanie godzin

Karta godzin zestawia trzy liczby. Przedstawia je tabela 3.

| Godziny | Skąd pochodzą | Kto je wprowadza |
| --- | --- | --- |
| Zadeklarowane | Deklaracja godzin (zob. [Benefity oparte na karcie godzin](benefity-oparte-na-karcie-godzin.md)) | Osoba; po akceptacji aplikacji tylko organizator |
| Zaplanowane | Suma czasu trwania zmian, do których osoba jest przydzielona | System |
| Przepracowane | Wpisy w karcie godzin | Organizator |

*Tabela 3. Rodzaje godzin wolontariusza*

System porównuje je na dwa sposoby:

- zaplanowane z zadeklarowanymi – gdy przydział do zmiany podniósłby godziny zaplanowane ponad zadeklarowane, operator zmian widzi ostrzeżenie; przydział nie jest blokowany (zob. [Benefity oparte na godzinach przydziału](godziny-przydzialu.md)),
- przepracowane z zadeklarowanymi – dla każdego działu i zespołu oraz łącznie dla wydarzenia; system pokazuje, czy deklaracja jest zrealizowana.

Organizator widzi to zestawienie dla wszystkich członków swoich działów i filtruje je po dziale i zespole. Wolontariusz widzi tylko swoje (zob. [Benefity i karta godzin](../wolontariusz/benefity-i-karta-godzin.md)).

## Usunięcie z działu i z wydarzenia

- Usunięcie osoby z działu usuwa godziny zadeklarowane dla tego działu. Przepracowane godziny w tym dziale zostają.
- Usunięcie osoby z wydarzenia usuwa także jej przepracowane godziny. Skutki dla benefitów opisuje strona [Założenia systemu benefitów](zalozenia.md#usunięcie-z-działu-i-z-wydarzenia).

Usunięte dane system zapisuje w dzienniku audytu (zob. [Działy i zespoły](../organizator/dzialy-i-zespoly.md)).

## Pytania otwarte

- TODO(pytanie): w słowniku nie ma słowa na czas „przed wydarzeniem, w jego trakcie i po nim”. Ta strona używa słowa „etap”; słownik przy pojęciu „Wydarzenie” mówi o „fazie”, a strona „Ustawienia wydarzenia” – o „okresie”. Które obowiązuje?
- TODO(pytanie): jak system ustala etap wpisu, gdy wydarzenie nie ustawiło granic etapów? W wersji 1 etap wybiera wtedy ręcznie organizator.
- TODO(pytanie): granica etapu to chwila (data i godzina), a wpis przepracowanych godzin ma tylko dzień. Do którego etapu trafia wpis z dnia, w którym etap „przed wydarzeniem” się kończy albo etap „po wydarzeniu” się zaczyna?
- TODO(pytanie): czy organizator przyjmuje propozycję wpisu jednym kliknięciem, czy wpisuje go sam na jej podstawie? Czy odrzucenie zgłoszenia wymaga powodu?
- TODO(pytanie): kto dostaje zgłoszenie poprawki – organizator działu z wpisu, koordynator, czy każda osoba, która może wpisywać przepracowane godziny w tym dziale? Czy dostaje o nim powiadomienie?
- TODO(pytanie): czy propozycja wpisu może wskazać zmianę, na której wolontariusz pracował, i czy potwierdzona obecność na zmianie ma podpowiadać propozycję?
- TODO(pytanie): do kiedy wolontariusz może zgłaszać poprawki – bez ograniczenia czy do terminu ustalonego przez wydarzenie?
- TODO(pytanie): czy wolontariusz widzi w karcie godzin swoje zgłoszenia poprawki i prośby o zmianę deklaracji oraz ich stan (oczekuje, przyjęte, odrzucone)?
- TODO(pytanie): czy nazwa „zgłoszenie poprawki” zostaje? Myli się ze zgłoszeniem do dyspozytora. Inne prośby, które ktoś akceptuje, słownik nazywa „prośbą”, np. prośba o rezygnację, prośba o zmianę deklaracji; pasowałaby „prośba o poprawkę”.
