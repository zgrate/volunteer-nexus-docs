---
sidebar_position: 3
title: Mailer
---

# Mailer

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Sposoby kontaktu”, „Kanały i ustawienia powiadomień”, „Rodzaje powiadomień” oraz „Działy i zespoły” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Mailer to miejsce w systemie, z którego organizator wysyła wiadomość do wybranych osób, do członków działu albo do wszystkich uczestników wydarzenia. Ta strona opisuje, kto i do kogo może pisać, jak wiadomość trafia do odbiorców i co wysyłający widzi po wysyłce.

## Założenia

- Organizator wysyła wiadomość do wybranych osób, do członków działu albo do wszystkich uczestników wydarzenia.
- Wysyłający wybiera sposób dostarczenia. Opcja „preferowany kanał” wysyła wiadomość każdej osobie kanałem powiadomień, który ta osoba wybrała.
- Wiadomość trafia też do skrzynki powiadomień osoby.
- Osoba nie może wyłączyć wiadomości wysłanych przez Mailer.
- System nie ma czatu. Organizator pisze w systemie do pojedynczej osoby tylko przez Mailer, a osoba nie odpowiada organizatorowi w systemie.
- Organizator pisze do członków swoich działów, administrator do wszystkich uczestników wydarzenia.
- System wysyła wiadomości w tle, jedna po drugiej. Wysyłający nie czeka na koniec wysyłki.
- Wysyłający widzi, do kogo wiadomość dotarła, którym kanałem i komu nie udało się jej dostarczyć.
- System zapisuje każdą wysyłkę w dzienniku audytu: kto, do ilu osób i jakim sposobem.

## Mailer a wydarzenie

Wysyłka dotyczy jednego wydarzenia: odbiorców wybiera się spośród osób, które w nim uczestniczą, a wysyłka jest zapisana przy tym wydarzeniu. Administrator systemu może wysłać wiadomość także bez wybierania wydarzenia – do osób z całego systemu.

## Odbiorcy

Wysyłający buduje listę odbiorców z trzech źródeł, które może łączyć:

- wybrane osoby – wyszukane po nicknamie, adresie e-mail albo kontakcie na Telegramie, albo zaznaczone wcześniej na liście wolontariuszy (zob. [Lista wolontariuszy](lista-wolontariuszy.md)),
- członkowie działu – wszyscy członkowie wybranego działu albo kilku działów,
- wszyscy uczestnicy wydarzenia.

Osoba, która trafia na listę kilkoma drogami, dostaje wiadomość raz. Przed wysyłką wysyłający widzi podgląd listy odbiorców i może usunąć z niej wybrane osoby.

To, do kogo można pisać, zależy od tego, kim jest wysyłający. Przedstawia to tabela 1.

| Wysyłający | Do kogo może pisać |
| --- | --- |
| Organizator działu | Członkowie działów, którymi się zajmuje |
| Administrator wydarzenia | Wszyscy uczestnicy wydarzenia |
| Administrator systemu | Wszystkie osoby w systemie |

*Tabela 1. Zakres odbiorców*

Osoba spoza zakresu wysyłającego nie trafia na listę, także wtedy, gdy wysyłający wskaże ją wprost.

## Treść wiadomości

Wiadomość ma temat i treść; oba są wymagane. Treść jest zwykłym tekstem, a adresy stron w treści stają się w e-mailu odnośnikami. Wiadomość e-mail ma ten sam wygląd co pozostałe wiadomości systemu (zob. [Poczta](../integracje-zewnetrzne/poczta.md)).

Wysyłający pisze jedną treść dla wszystkich odbiorców. System jej nie tłumaczy i nie wstawia do niej danych odbiorcy.

## Sposób dostarczenia

Wysyłający wybiera, jak wiadomość ma dotrzeć do odbiorców. Sposoby przedstawia tabela 2.

| Sposób | Jak system wysyła wiadomość |
| --- | --- |
| Preferowany kanał | Każdej osobie kanałem powiadomień, który wybrała; gdy się nie uda – e-mailem |
| Tylko e-mail | E-mailem, bez względu na wybrany kanał |
| Tylko Telegram | Na Telegramie; tylko do osób z kontem połączonym z Telegramem |
| E-mail i Telegram | Obiema drogami naraz |
| Telegram, a przy błędzie e-mail | Na Telegramie, a gdy się nie uda – e-mailem |
| Tylko powiadomienie na urządzenie | Jako powiadomienie na urządzenie; tylko do osób, które je włączyły |
| Powiadomienie na urządzenie, a przy błędzie preferowany kanał | Jako powiadomienie na urządzenie, a gdy osoba go nie włączyła albo nie dotarło – preferowanym kanałem |

*Tabela 2. Sposoby dostarczenia wiadomości*

„Preferowany kanał” jest sposobem domyślnym. Drogę wiadomości wysyłanej kanałem osoby opisuje strona [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md).

Osoba, do której nie da się dotrzeć wybranym sposobem, nie trafia do wysyłki. Przykładowo, przy sposobie „Tylko Telegram” system pomija osoby bez połączonego konta. Gdy wybranym sposobem nie da się dotrzeć do nikogo z listy, system nie przyjmuje wysyłki i podaje przyczynę.

Powiadomienie na urządzenie pokazuje temat i początek treści.

## Przebieg wysyłki

Przebieg wysyłki przedstawia rysunek 1.

```mermaid
flowchart TD
    A[Wysyłający podaje temat, treść, odbiorców i sposób dostarczenia] --> B[System ustala listę osób, do których da się dotrzeć]
    B --> C{Lista jest pusta?}
    C -- tak --> D[System odmawia i podaje przyczynę]
    C -- nie --> E[Wysyłka trafia do kolejki]
    E --> F[System wysyła wiadomość kolejnym osobom]
    F --> G[Wiadomość trafia do skrzynki powiadomień każdej osoby]
    G --> H[Wysyłający widzi wynik dla każdego odbiorcy]
```

*Rys. 1. Przebieg wysyłki z Mailera*

System wysyła wiadomości z odstępami, żeby nie przekroczyć ograniczeń poczty i Telegrama. Duża wysyłka może więc trwać kilka minut. Listę odbiorców system ustala w chwili przyjęcia wysyłki; osoba dodana do działu później tej wiadomości nie dostanie.

## Historia wysyłek

Wysyłający widzi listę swoich wysyłek, a przy każdej:

- temat, wydarzenie i sposób dostarczenia,
- stan wysyłki – stany przedstawia tabela 3,
- liczbę osób, do których wiadomość dotarła, i liczbę wszystkich odbiorców,
- wynik dla każdego odbiorcy: którym kanałem system próbował, czy się udało i jaka była przyczyna błędu,
- czas przyjęcia i zakończenia wysyłki.

| Stan | Znaczenie |
| --- | --- |
| W kolejce | Wysyłka czeka na rozpoczęcie |
| W trakcie | System wysyła wiadomości |
| Zakończona | System obsłużył wszystkich odbiorców; części wiadomości mogło się nie udać dostarczyć |
| Błąd | Wysyłka została przerwana |

*Tabela 3. Stany wysyłki*

Administrator systemu widzi wysyłki wszystkich osób. Listę można ograniczyć do jednego wydarzenia.

## Co widzi odbiorca

Osoba dostaje wiadomość wybraną drogą i widzi ją w skrzynce powiadomień, także wtedy, gdy nie udało się jej dostarczyć (zob. [Skrzynka powiadomień](../powiadomienia/kanaly-i-ustawienia.md#skrzynka-powiadomień)). Wiadomości z Mailera nie da się wyłączyć w ustawieniach powiadomień (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)).

Osoba nie odpowiada na wiadomość w systemie. Z organizatorem kontaktuje się poza systemem (zob. [Sposoby kontaktu](../wolontariusz/sposoby-kontaktu.md)).

## Ustawienia zaawansowane

Administrator systemu może zmienić dla jednej wysyłki nadawcę wiadomości e-mail, odbiorców kopii, adres do odpowiedzi i nagłówki wiadomości. Organizator i administrator wydarzenia tego nie zmieniają: ich wiadomości wychodzą zawsze z adresu nadawcy ustawionego dla systemu.

## Pytania otwarte

- TODO(pytanie): gdy wiadomości nie da się dostarczyć kanałem wybranym przez osobę, ostatnią drogą ma być e-mail (strona „Kanały i ustawienia powiadomień”). W wersji 1 „preferowany kanał” próbuje wtedy drugiego kanału – także Telegrama, gdy osoba wybrała e-mail – i dopisuje do treści ostrzeżenie po angielsku. Czy ostrzeżenie ma zostać?
- TODO(pytanie): kto może korzystać z Mailera – każdy organizator działu czy osoba z osobnym uprawnieniem? W wersji 1 do członków działu może pisać także dyspozytor i operator zmian tego działu.
- TODO(pytanie): czy potrzebne są wszystkie sposoby dostarczenia z tabeli 2, skoro osoba sama wybiera kanał? W wersji 1 wysyłający może ominąć wybór osoby, np. sposobem „Tylko e-mail”.
- TODO(pytanie): czy sposób „E-mail i Telegram” ma liczyć wiadomość jako dostarczoną, gdy dotarła jedną z dróg? W wersji 1 liczy ją jako nieudaną, jeśli zawiodła którakolwiek.
- TODO(pytanie): czy wysyłający ma widzieć przed wysyłką, które osoby system pominie, bo nie da się do nich dotrzeć wybranym sposobem? W wersji 1 system pomija je bez informacji.
- TODO(pytanie): czy wiadomość ma być pisana w kilku językach i wysyłana każdej osobie w jej języku, tak jak inne wiadomości systemu? W wersji 1 treść jest jedna dla wszystkich.
- TODO(pytanie): czy „wszyscy uczestnicy wydarzenia” obejmują osoby z kontem nieaktywnym albo wyłączone w wydarzeniu? W wersji 1 system nie sprawdza stanu konta odbiorcy.
- TODO(pytanie): czy organizator ma widzieć wysyłki innych organizatorów tego samego działu albo wydarzenia? W wersji 1 widzi tylko własne.
- TODO(pytanie): czy Mailer ma mieć szablony wiadomości, załączniki, wysyłkę o ustalonej godzinie albo wstawianie danych odbiorcy, np. nickname? W wersji 1 nie ma żadnej z tych rzeczy.
- TODO(pytanie): jak długo system przechowuje historię wysyłek z listą odbiorców? W wersji 1 bez ograniczenia, mimo że skrzynka powiadomień przechowuje wiadomości 365 dni.
