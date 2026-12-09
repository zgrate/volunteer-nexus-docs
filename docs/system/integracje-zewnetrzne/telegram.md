---
sidebar_position: 2
title: Telegram
---

# Telegram

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Rejestracja i logowanie”, „Profil wolontariusza”, „Sposoby kontaktu” oraz „Kanały i ustawienia powiadomień” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Telegram to zewnętrzny komunikator, przez który system wysyła osobom wiadomości i przez który wolontariusze kontaktują się ze sobą. Ta strona opisuje, jak osoba łączy konto z Telegramem, co system wysyła przez Telegram i co z niego odbiera oraz co się dzieje, gdy wiadomości nie da się dostarczyć.

## Założenia

- Kontakt na Telegramie jest wymaganą daną profilu: nazwa użytkownika albo połączenie konta z Telegramem.
- Dopiero połączenie konta pozwala systemowi wysyłać osobie wiadomości na Telegramie.
- Jedno konto na Telegramie można połączyć tylko z jednym kontem w systemie.
- Po połączeniu nazwę użytkownika ustawia Telegram, a osoba nie wpisuje jej ręcznie.
- Gdy osoba nie ma zdjęcia profilowego, system używa jej zdjęcia z Telegrama.
- Telegram można wybrać jako kanał powiadomień dopiero po połączeniu konta. Osoba, która go wybrała, dostaje tam także kod logowania.
- Wiadomość, której nie da się dostarczyć na Telegramie, system wysyła e-mailem.
- Gdy osoba zablokuje bota systemu, profil pokazuje ostrzeżenie, a Telegramu nie da się wybrać jako kanału powiadomień, dopóki osoba nie odblokuje bota.
- Rozłączenie przywraca e-mail jako kanał powiadomień, także dla kodu logowania.
- System pisze do osoby przez bota. Bot systemu nie prowadzi rozmowy: osoba nie odpowiada mu na wiadomości.

## Boty

System korzysta na Telegramie z botów, czyli kont obsługiwanych przez program. Boty przedstawia tabela 1.

| Bot | Do czego służy | Kto go ustawia |
| --- | --- | --- |
| Bot systemu | Łączy konto osoby z Telegramem i wysyła jej wiadomości | Administrator, raz dla całego systemu |
| Bot grup wydarzenia | Obserwuje, kto jest w grupach i kanałach wydarzenia; może być tym samym botem co bot systemu | Administrator, raz dla całego systemu |
| Bot zgłoszeń | Przyjmuje zgłoszenia do dyspozytora w trakcie wydarzenia | Osobno dla wydarzenia |

*Tabela 1. Boty na Telegramie*

Bota zgłoszeń opisuje strona [Boty zgłoszeń](../zmiany/boty-zgloszen.md). Dopóki administrator nie ustawi bota systemu, osoby nie mogą połączyć konta z Telegramem, a system wysyła wszystkie wiadomości e-mailem (zob. [Ustawienia systemowe](../administrator/ustawienia-systemowe.md)).

## Kontakt na Telegramie

Osoba podaje kontakt na Telegramie na dwa sposoby:

- wpisuje nazwę użytkownika – wystarcza, żeby organizatorzy i wolontariusze mogli do niej napisać; system jej nie sprawdza i nie wysyła na nią wiadomości,
- łączy konto z Telegramem – system zna wtedy jej konto na Telegramie i może do niej pisać.

Kto widzi kontakt osoby, opisuje strona [Sposoby kontaktu](../wolontariusz/sposoby-kontaktu.md).

## Połączenie konta

Osoba łączy konto z Telegramem w profilu. Przebieg przedstawia rysunek 1.

```mermaid
sequenceDiagram
    actor O as Osoba
    participant S as Volunteer Nexus
    participant T as Telegram
    O->>S: wybiera połączenie z Telegramem w profilu
    S->>T: otwiera logowanie Telegrama
    O->>T: potwierdza, że udostępnia swoje dane
    T->>S: podpisane dane konta na Telegramie
    S->>S: sprawdza podpis i to, czy konto nie jest już połączone
    S->>T: sprawdza, czy bot systemu może pisać do osoby
    S->>O: pokazuje połączone konto albo ostrzeżenie
```

*Rys. 1. Połączenie konta z Telegramem*

1. Osoba wybiera w profilu połączenie z Telegramem i potwierdza w Telegramie, że udostępnia systemowi swoje dane.
2. Telegram przekazuje systemowi podpisane dane: identyfikator konta, nazwę użytkownika, imię i nazwisko oraz adres zdjęcia.
3. System sprawdza podpis i to, czy potwierdzenie nie jest starsze niż doba. Danych bez ważnego podpisu nie przyjmuje.
4. System sprawdza, czy to konto na Telegramie nie jest już połączone z innym kontem w systemie. Gdy jest, odmawia.
5. System zapisuje połączenie i ustawia nazwę użytkownika na tę z Telegrama. Gdy osoba nie ma zdjęcia profilowego, system pobiera jej zdjęcie z Telegrama.
6. System sprawdza, czy bot systemu może pisać do osoby. Gdy nie może, profil pokazuje ostrzeżenie.

Po połączeniu osoba nie zmienia nazwy użytkownika ręcznie; żeby ją zmienić, rozłącza konto. Połączenie jest wspólne dla konta i działa we wszystkich wydarzeniach. Może być krokiem listy kontrolnej osoby (zob. [Profil wolontariusza](../wolontariusz/profil.md)).

## Rozłączenie konta

Osoba rozłącza konto w profilu w każdej chwili. System usuwa wtedy dane pobrane z Telegrama i przestaje wysyłać osobie wiadomości na Telegramie. Jeżeli kanałem powiadomień osoby był Telegram, staje się nim e-mail – także dla kodu logowania.

Rozłączenie nie usuwa nazwy użytkownika ani zdjęcia profilowego pobranego z Telegrama. Nazwa użytkownika zostaje jako kontakt na Telegramie, a osoba znowu może ją zmienić ręcznie.

## Wiadomości od systemu

Na Telegramie system wysyła osobie te same wiadomości co e-mailem: powiadomienia, kod logowania i wiadomości od organizatorów. Wiadomość jest w języku osoby i zaczyna się od nagłówka, który mówi, że pochodzi z systemu. To, jakie wiadomości system wysyła i które z nich osoba może wyłączyć, opisuje strona [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md), a drogę wiadomości – strona [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md).

Kod logowania osoba dostaje na Telegramie wtedy, gdy wybrała Telegram jako kanał powiadomień. Wiadomość zawiera kod i odnośnik do logowania (zob. [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md)). Kod potwierdzający adres e-mail w aplikacji wolontariackiej nie przychodzi na Telegramie nigdy.

Organizator, który wysyła wiadomość przez [Mailer](../organizator/mailer.md), wybiera sposób dostarczenia. Na Telegramie dostają ją tylko osoby z połączonym kontem.

Każdą wiadomość wysłaną na Telegramie system zapisuje razem z wynikiem wysyłki. Osoba widzi ją w skrzynce powiadomień.

## Gdy wiadomości nie da się dostarczyć

System nie może dostarczyć wiadomości na Telegramie, gdy:

- osoba zablokowała bota systemu albo nigdy nie rozpoczęła z nim rozmowy,
- osoba usunęła konto na Telegramie,
- Telegram nie odpowiada,
- bot systemu nie jest ustawiony.

W każdym z tych przypadków system wysyła tę samą wiadomość e-mailem i zapisuje nieudaną próbę razem z powodem. Nie ponawia wysyłki na Telegramie. Na odpowiedź Telegrama czeka najwyżej 15 sekund.

Gdy powodem jest zablokowanie bota:

1. System zapamiętuje, że bot nie może pisać do osoby.
2. Profil pokazuje ostrzeżenie z informacją, jak odblokować bota.
3. Kanałem powiadomień osoby staje się e-mail. Telegramu nie da się wybrać, dopóki osoba nie odblokuje bota.
4. Gdy osoba odblokuje bota, system to sprawdza i ostrzeżenie znika. Osoba może znowu wybrać Telegram.

Stany połączenia przedstawia rysunek 2.

```mermaid
stateDiagram-v2
    [*] --> Niepołączone
    Niepołączone --> Połączone: osoba łączy konto, bot może pisać
    Niepołączone --> Zablokowane: osoba łączy konto, bot nie może pisać
    Połączone --> Zablokowane: osoba blokuje bota
    Zablokowane --> Połączone: osoba odblokowuje bota
    Połączone --> Niepołączone: osoba rozłącza konto
    Zablokowane --> Niepołączone: osoba rozłącza konto
```

*Rys. 2. Stany połączenia konta z Telegramem*

Tylko w stanie „Połączone” osoba może wybrać Telegram jako kanał powiadomień.

## Grupy i kanały wydarzenia

Organizatorzy prowadzą na Telegramie grupy i kanały wydarzenia. System pomaga sprawdzić, kto ma do nich dostęp i komu należy go odebrać. Wydarzenie włącza tę funkcję w ustawieniach.

Zasady:

- administrator wskazuje grupy i kanały wydarzenia, które system ma obserwować; bot grup wydarzenia musi do nich należeć,
- Telegram przekazuje systemowi, kto dołączył do grupy, kto ją opuścił i kto został usunięty; system zapisuje historię tych zdarzeń,
- system dopasowuje członka grupy do konta: najpierw po połączonym koncie na Telegramie, potem po nazwie użytkownika,
- administrator widzi członków grupy, których nie udało się dopasować do żadnego konta, oraz tych, którzy nie są wolontariuszami wydarzenia,
- administrator może oznaczyć niedopasowanego członka jako sprawdzonego, np. gościa, żeby nie pojawiał się na liście do wyjaśnienia,
- administrator może usunąć z grupy członka, który nie jest wolontariuszem wydarzenia; system nie pozwala usunąć wolontariusza wydarzenia ani członka oznaczonego jako sprawdzony,
- usunięta osoba może dołączyć ponownie, gdy dostanie nowe zaproszenie.

System nie odczytuje i nie zapisuje treści rozmów w grupach. Wiadomość członka służy tylko do stwierdzenia, że jest on w grupie.

Telegram nie udostępnia botowi listy członków grupy. System zna więc tylko osoby, które zobaczył od chwili dodania bota: dołączyły, odeszły albo napisały. Administrator może zlecić sprawdzenie, czy osoby znane z jednej grupy wydarzenia są także w pozostałych.

## Dane wymieniane z Telegramem

Dane wymieniane z Telegramem przedstawia tabela 2.

| Dane | Kierunek | Kiedy |
| --- | --- | --- |
| Identyfikator konta, nazwa użytkownika, imię i nazwisko, zdjęcie | Z Telegrama | Gdy osoba łączy konto |
| Informacja, czy bot może pisać do osoby | Z Telegrama | Gdy osoba łączy konto; przy każdej wysyłce |
| Treść wiadomości do osoby | Do Telegrama | Przy każdej wysyłce |
| Dołączenia, odejścia i usunięcia z grup wydarzenia | Z Telegrama | Na bieżąco |
| Polecenie usunięcia członka z grupy | Do Telegrama | Na żądanie administratora |

*Tabela 2. Dane wymieniane z Telegramem*

## Pytania otwarte

- TODO(pytanie): kiedy system ma stwierdzać, że osoba zablokowała bota – przy każdej nieudanej wysyłce? W wersji 1 sprawdza to tylko w chwili połączenia konta; późniejsza blokada nie pokazuje ostrzeżenia i nie zmienia kanału powiadomień, a każda wiadomość idzie e-mailem z dopiskiem o zmianie kanału.
- TODO(pytanie): jak system ma się dowiedzieć, że osoba odblokowała bota – sam czy po kliknięciu „sprawdź ponownie” w profilu? W wersji 1 osoba musi rozłączyć konto i połączyć je od nowa.
- TODO(pytanie): czy kod logowania na Telegramie ma zastępować e-mail, czy przychodzić obok niego? W wersji 1 kod przychodzi zawsze e-mailem, a na Telegramie dodatkowo, gdy osoba włączyła to osobnym ustawieniem albo zaznaczyła na stronie logowania; nie zależy to od kanału powiadomień.
- TODO(pytanie): czy wiadomość wysłana e-mailem zamiast na Telegramie ma zawierać dopisek, że kanał był niedostępny? W wersji 1 zawiera, po angielsku, bez względu na język osoby.
- TODO(pytanie): czy nazwa użytkownika i zdjęcie z Telegrama mają się odświeżać, gdy osoba zmieni je na Telegramie? W wersji 1 system pobiera je raz, przy połączeniu.
- TODO(pytanie): czy rozłączenie ma usuwać zdjęcie profilowe pobrane z Telegrama? W wersji 1 zdjęcie zostaje.
- TODO(pytanie): czy system ma sprawdzać wpisaną ręcznie nazwę użytkownika, np. czy ma poprawną postać? W wersji 1 sprawdza tylko długość.
- TODO(pytanie): czy obserwowanie grup i kanałów wydarzenia zostaje w systemie i kto poza administratorem ma z niego korzystać? W wersji 1 funkcja istnieje, wydarzenie może ją ograniczyć do administratorów, a słownik nie ma dla niej pojęcia.
- TODO(pytanie): czy system ma sam usuwać z grup wydarzenia osobę usuniętą z wydarzenia albo z działu? W wersji 1 nie usuwa; robi to administrator ręcznie, i tylko wobec osób, które nie są wolontariuszami wydarzenia.
- TODO(pytanie): czy osoba ma móc odpowiedzieć botowi systemu, np. potwierdzić przydział? W wersji 1 bot systemu nie czyta odpowiedzi.
