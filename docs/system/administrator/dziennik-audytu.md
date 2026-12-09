---
sidebar_position: 6
title: Dziennik audytu
---

# Dziennik audytu

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Rozpatrywanie aplikacji” oraz „Działy i zespoły” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Dziennik audytu to zapis tego, kto i kiedy zmienił dane lub podjął decyzję. Ta strona opisuje, co system zapisuje w dzienniku, jak administrator go przegląda i jak długo wpisy są przechowywane.

## Założenia

- System zapisuje wpisy sam, w chwili zmiany. Nikt nie dopisuje ich ręcznie.
- Wpis mówi, kto wykonał czynność, kiedy, na czym i w którym wydarzeniu.
- Wpisu nie da się zmienić ani usunąć. Znika dopiero po upływie czasu przechowywania.
- Dziennik przegląda tylko administrator.
- Dziennik zapisuje każdą decyzję o aplikacji wolontariackiej, notatkę wewnętrzną i usunięcie aplikacji.
- Dziennik zapisuje każde dodanie, zmianę i usunięcie członkostwa w dziale.
- Dane usuwane razem z członkostwem albo uczestnictwem trafiają do wpisu, żeby dało się je odtworzyć.
- Dziennik nie zapisuje haseł, kluczy ani innych sekretów.
- Dziennik audytu to nie to samo co historia poprawek aplikacji ani skrzynka powiadomień.

## Co zawiera wpis

Zawartość wpisu przedstawia tabela 1.

| Element | Opis |
| --- | --- |
| Czas | Data i godzina czynności |
| Kto | Osoba, która wykonała czynność; puste, gdy zrobił to system albo osoba niezalogowana |
| Czynność | Rodzaj czynności, np. utworzenie, zmiana, usunięcie, akceptacja, odrzucenie |
| Czego dotyczy | Rodzaj i nazwa zmienionego elementu, np. aplikacja wolontariacka konkretnej osoby |
| Wydarzenie | Wydarzenie, którego dotyczy czynność; puste dla spraw wspólnych dla całego systemu |
| Szczegóły | Wartości przed zmianą i po zmianie oraz dane potrzebne do odtworzenia tego, co usunięto |
| Adres sieciowy | Adres, z którego wykonano czynność |

*Tabela 1. Zawartość wpisu w dzienniku audytu*

Gdy osoba, która wykonała czynność, zostanie później usunięta z systemu, wpis zostaje, ale bez wskazania osoby.

## Co system zapisuje

System zapisuje w dzienniku:

- utworzenie, zmianę i usunięcie danych – z wartościami przed zmianą i po niej,
- decyzje – akceptację i odrzucenie aplikacji, weryfikację umowy, odrzucenie niedyspozycyjności,
- czynności na aplikacji wolontariackiej – każdą decyzję, notatkę wewnętrzną i usunięcie aplikacji (zob. [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md)),
- członkostwo – każde dodanie, zmianę i usunięcie członkostwa w dziale i w zespole (zob. [Działy i zespoły](../organizator/dzialy-i-zespoly.md)),
- usunięcie osoby z wydarzenia,
- przydziały do zmian, ich anulowanie oraz zaznaczenie obecności,
- wybór i rezygnację z benefitu,
- wygenerowanie dokumentu i podpisanie umowy,
- wysyłkę wiadomości przez Mailer,
- anonimizację i usunięcie danych osoby,
- logowanie i nieudane próby logowania,
- wymianę danych z Foxcons,
- zmianę ustawień wydarzenia, ustawień systemowych, pól niestandardowych i kluczy API,
- błędy systemu – razem z opisem tego, co system w tej chwili robił.

Dziennik nie zapisuje danych, które zmieniają się bez niczyjej decyzji, np. pobranych punktów programu ani wysłanych przypomnień o zmianie.

### Dane usuwane razem z członkostwem

Usunięcie osoby z działu albo z wydarzenia usuwa także część jej danych. System zapisuje je we wpisie:

- przy usunięciu z działu – zadeklarowane godziny osoby dla tego działu,
- przy usunięciu z wydarzenia – przepracowane godziny i benefity osoby w tym wydarzeniu.

Dzięki temu administrator może sprawdzić, co osoba miała przed usunięciem, i w razie pomyłki wprowadzić te dane ponownie.

### Sekrety

Dziennik nie zapisuje wartości haseł, kluczy API ani danych logowania do systemów zewnętrznych. We wpisie widać, że taka wartość się zmieniła, ale nie widać jej treści.

## Przeglądanie dziennika

Administrator przegląda wpisy od najnowszego. Może ograniczyć listę według:

- rodzaju czynności,
- rodzaju elementu, którego dotyczy wpis,
- osoby, która wykonała czynność,
- wydarzenia,
- zakresu dat.

Administrator otwiera wpis i widzi jego szczegóły. Nie zmienia go i nie usuwa.

Operator zmian nie przegląda dziennika audytu. Widzi tylko wpisy o planie zmian swojego działu, w osobnym miejscu przy zmianach.

## Czas przechowywania

Administrator ustala w [ustawieniach systemowych](ustawienia-systemowe.md), ile dni system przechowuje wpisy. Domyślnie jest to 365 dni. System raz na dobę usuwa wpisy starsze niż ustalony czas i zapisuje w dzienniku, ile ich usunął. Wartość 0 oznacza, że wpisy nie są usuwane.

## Dziennik audytu a inne zapisy

System prowadzi kilka zapisów, które łatwo pomylić. Różnice przedstawia tabela 2.

| Zapis | Co zawiera | Kto go widzi |
| --- | --- | --- |
| Dziennik audytu | Kto i kiedy zmienił dane lub podjął decyzję | Administrator |
| Historia poprawek aplikacji | Poprawki, które osoba wprowadziła w swojej aplikacji wolontariackiej | Osoby, które mogą przeglądać aplikacje |
| Skrzynka powiadomień | Wiadomości wysłane do osoby | Ta osoba |

*Tabela 2. Dziennik audytu a inne zapisy*

Historię poprawek aplikacji opisuje strona [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md), a skrzynkę powiadomień – strona [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md#skrzynka-powiadomień).

## Pytania otwarte

- TODO(pytanie): kto poza administratorem ma przeglądać dziennik – czy organizator widzi wpisy swojego wydarzenia albo swojego działu, np. z osobnym uprawnieniem? W wersji 1 dziennik widzi tylko administrator całego systemu; osoba zarządzająca jednym wydarzeniem nie ma do niego dostępu.
- TODO(pytanie): czy dziennik ma mieć własne miejsce w systemie obok pozostałych narzędzi administratora? W wersji 1 administrator przegląda go w osobnym narzędziu technicznym, a w samym systemie widać tylko historię planu zmian.
- TODO(pytanie): czy czas przechowywania 365 dni wystarcza przy wydarzeniach organizowanych raz w roku i czy jest zgodny z zasadami RODO? W wersji 1 ten sam czas obowiązuje dla dziennika i dla skrzynki powiadomień, bo oba ustawia jedna wartość.
- TODO(pytanie): co dzieje się z wpisami o osobie po anonimizacji jej danych? W wersji 1 system czyści szczegóły wpisów o samym koncie tej osoby, ale wpisy o jej aplikacjach, członkostwach i umowach zostają z dawnymi wartościami aż do upływu czasu przechowywania.
- TODO(pytanie): czy dziennik ma zapisywać odpowiedzi na pola wrażliwe i inne dane osobowe w wartościach „przed” i „po”? W wersji 1 zapisuje je w całości; ukrywa tylko hasła, klucze i tokeny.
- TODO(pytanie): czy dziennik ma zapisywać także samo przeglądanie danych, np. odsłonięcie odpowiedzi na pole wrażliwe albo pobranie danych osoby? W wersji 1 zapisuje tylko zmiany i decyzje.
- TODO(pytanie): czy błędy systemu mają trafiać do dziennika audytu, czy do osobnego zapisu dla osób utrzymujących system? W wersji 1 trafiają do dziennika i mieszają się z decyzjami ludzi.
- TODO(pytanie): czy administrator ma móc pobrać wpisy do pliku albo przywrócić usunięte dane jednym poleceniem? W wersji 1 nie ma ani pobierania, ani przywracania; dane wprowadza się ponownie ręcznie.
- TODO(pytanie): czy jedna czynność człowieka ma dawać jeden wpis? W wersji 1 jedna czynność często tworzy kilka wpisów – osobny dla decyzji i osobne dla każdej zmienionej przy tym danej.
