---
sidebar_position: 1
title: Foxcons
---

# Foxcons

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Profil wolontariusza”, „Działy i zespoły” oraz „Definicje i podstawowe typy zmian” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Foxcons to osobny system organizacji, który obsługuje rejestrację uczestników wydarzeń, przydzielanie pokojów i płatności. Ta strona opisuje, jakie dane Volunteer Nexus wymienia z Foxcons, w którą stronę, kiedy, i co się dzieje, gdy Foxcons nie odpowiada.

## Założenia

- Połączenie z Foxcons ustawia się osobno dla każdego wydarzenia. Wydarzenie bez połączenia działa normalnie, tylko bez danych z Foxcons.
- Osobę w obu systemach łączy identyfikator Foxcons. Jest przypisany do wydarzenia: osoba ma osobny identyfikator dla każdego wydarzenia.
- System szuka identyfikatora Foxcons sam, po adresie e-mail osoby. Osoba wpisuje go ręcznie tylko wtedy, gdy system go nie znalazł.
- Identyfikator znaleziony przez system zmienia tylko osoba, której rola na to pozwala.
- Z Foxcons system pobiera: identyfikatory osób, dane o ich rejestracji, harmonogram Foxcons i właścicieli plakietek.
- Do Foxcons system wysyła: typ konta osoby w wydarzeniu, grupy dostępu i stan umowy wolontariackiej.
- Foxcons pozostaje źródłem prawdy o rejestracji, pokojach i płatnościach. Volunteer Nexus tych danych nie zmienia, tylko je pokazuje.
- Gdy Foxcons nie odpowiada, system korzysta z ostatnio pobranych danych i nie blokuje pracy. Każdą wymianę danych zapisuje w dzienniku audytu.

## Połączenie wydarzenia z Foxcons

Administrator podaje w ustawieniach wydarzenia adres Foxcons, identyfikator wydarzenia w Foxcons i dane dostępu (zob. [Ustawienia wydarzenia](../administrator/ustawienia-wydarzenia.md)). Dopóki ich nie poda, system nie wymienia z Foxcons żadnych danych tego wydarzenia.

W ustawieniach wydarzenia administrator wybiera też:

- czy system pomija sale o programie ciągłym przy pobieraniu harmonogramu,
- czy system sam wysyła do Foxcons stan umów wolontariackich,
- jak długo system pamięta, do kogo należy zeskanowana plakietka.

## Wymieniane dane

Dane wymieniane z Foxcons przedstawia tabela 1.

| Dane | Kierunek | Kiedy |
| --- | --- | --- |
| Identyfikator Foxcons osoby | Z Foxcons | Gdy osoba zostaje dodana do wydarzenia; przy każdym uruchomieniu systemu; na żądanie administratora |
| Dane o rejestracji osoby: typ konta, opłata za udział, pokój i opłata za pokój | Z Foxcons | Razem z identyfikatorem Foxcons |
| Harmonogram Foxcons: sale i punkty programu | Z Foxcons | Co 15 minut; na żądanie administratora |
| Właściciel plakietki | Z Foxcons | Przy każdym skanie plakietki na ekranie Conops |
| Typ konta osoby w wydarzeniu | Do Foxcons | Na żądanie administratora |
| Grupy dostępu z identyfikatorami członków | Do Foxcons | Na żądanie administratora |
| Stan umowy wolontariackiej | Do Foxcons | Co 15 minut, gdy wydarzenie to włączyło; po każdej zmianie umowy osoby; na żądanie administratora |

*Tabela 1. Dane wymieniane z Foxcons*

## Identyfikator Foxcons

Identyfikator Foxcons łączy osobę z jej rejestracją w Foxcons w danym wydarzeniu. Bez niego system nie pobiera danych o rejestracji osoby, nie wysyła jej typu konta, grup dostępu ani stanu umowy i nie rozpoznaje jej plakietki.

System szuka identyfikatora w następujący sposób:

1. System pyta Foxcons o uczestnika wydarzenia z adresem e-mail konta osoby.
2. Gdy Foxcons znajdzie uczestnika, system zapisuje jego identyfikator i dane o rejestracji.
3. Gdy Foxcons nie znajdzie uczestnika albo nie odpowie, system zapisuje powód. Osoba i organizator widzą, że identyfikatora nie udało się ustalić.

Osoba, której system nie znalazł w Foxcons, wpisuje identyfikator ręcznie w profilu (zob. [Profil wolontariusza](../wolontariusz/profil.md)). Przykładowo, osoba zarejestrowała się w Foxcons na inny adres e-mail niż adres konta – system jej nie znajdzie, więc wpisuje identyfikator sama.

Identyfikator znaleziony przez system zmienia tylko osoba, której rola na to pozwala. Identyfikatora wpisanego ręcznie system nie nadpisuje przy kolejnym wyszukiwaniu; odświeża wtedy tylko dane o rejestracji.

Identyfikator Foxcons może być krokiem listy kontrolnej osoby.

## Dane o rejestracji

Razem z identyfikatorem system pobiera z Foxcons dane o rejestracji osoby w wydarzeniu:

- typ konta w wydarzeniu,
- informację, czy osoba opłaciła udział,
- pokój: hotel, numer i rodzaj pokoju, liczbę osób w pokoju oraz to, czy osoba jest jego właścicielem,
- informację, czy osoba opłaciła pokój.

Organizator widzi te dane na liście wolontariuszy i może je wyeksportować (zob. [Lista wolontariuszy](../organizator/lista-wolontariuszy.md)). Dane są kopią z chwili ostatniego pobrania; zmienia się je tylko w Foxcons.

## Harmonogram Foxcons

System pobiera z Foxcons sale i punkty programu wydarzenia. Punkt programu ma nazwę i opis w językach wydarzenia, salę, początek i koniec, prowadzących oraz oznaczenia: opóźniony, odwołany, transmitowany.

Zasady pobierania:

- system pobiera harmonogram co 15 minut dla każdego wydarzenia połączonego z Foxcons; administrator może pobrać go od razu,
- pobrany harmonogram zastępuje poprzedni: punkty i sale, których nie ma już w Foxcons, znikają z systemu,
- system pomija punkty programu oznaczone w Foxcons jako szkic,
- gdy wydarzenie tak ustawi, system pomija sale o programie ciągłym i ich punkty programu,
- gdy Foxcons nie zwróci żadnej sali albo żadnego punktu programu, system zostawia poprzedni harmonogram.

Harmonogramu Foxcons system używa na dwa sposoby:

- dział wybiera sale i punkty programu, którymi się zajmuje; operator zmian widzi je obok zmian działu (zob. [Działy i zespoły](../organizator/dzialy-i-zespoly.md)),
- osoba, która prowadzi punkt programu, nie może mieć w tym czasie przydziału; system rozpoznaje prowadzących po identyfikatorze Foxcons (zob. [Definicje i podstawowe typy zmian](../zmiany/definicje.md)).

Odwołany punkt programu nie blokuje przydziału.

## Typ konta w wydarzeniu

Foxcons nadaje każdemu uczestnikowi wydarzenia typ konta, np. uczestnik, pomocnik albo koordynator. Od typu konta zależy, jak Foxcons traktuje osobę przy rejestracji.

Administrator widzi zestawienie wolontariuszy wydarzenia z ich rejestracją w Foxcons. Zestawienie pokazuje aktualne dane z Foxcons i wskazuje osoby, które:

- nie mają identyfikatora Foxcons,
- mają identyfikator, ale nie są uczestnikami wydarzenia w Foxcons,
- są uczestnikami wydarzenia w Foxcons, ale nie są jego wolontariuszami.

Administrator ustawia typ konta jednej osobie albo wielu osobom naraz. Zmiana dotyczy tylko rejestracji w tym wydarzeniu. System pomija osoby bez identyfikatora Foxcons i osoby spoza wydarzenia w Foxcons. Nie zmienia też typu konta osobom, które w Foxcons mają typ zastrzeżony dla jego administratorów i organizatorów. Po zmianie wielu osób administrator widzi, ile zmian się udało, ile nie i dlaczego.

## Grupy dostępu

Grupa dostępu odpowiada karcie dostępu w Foxcons, który drukuje plakietki. Administrator wysyła do Foxcons wszystkie grupy dostępu wydarzenia naraz: nazwę każdej grupy i identyfikatory Foxcons jej członków. Wysłany zestaw zastępuje poprzedni; gdy wydarzenie nie ma żadnej grupy, wysyłka usuwa karty dostępu w Foxcons, a system prosi wcześniej o potwierdzenie.

Członków bez identyfikatora Foxcons system pomija i podaje ich liczbę. Grupy opisuje strona [Grupy dostępu](../organizator/grupy-dostepu.md).

## Stan umowy wolontariackiej

System przekazuje do Foxcons, czy wolontariusz ma podpisaną umowę wolontariacką. Obsługa rejestracji w Foxcons widzi tę informację przy uczestniku. Gdy umowy brakuje, Foxcons wymaga potwierdzenia, a obsługa może zebrać podpis na miejscu.

Zasady:

- osoba liczy się jako „z umową”, gdy ma podpisaną umowę z grupy umów wskazanej przez wydarzenie albo jest z niej zwolniona (zob. [Grupy umów](../dokumenty/grupy-umow.md)),
- gdy wydarzenie nie wskazało grupy umów, system nie wysyła niczego,
- system wysyła stan co 15 minut, gdy wydarzenie to włączyło, oraz od razu po każdej zmianie umowy osoby,
- system wysyła tylko różnice: nie zmienia informacji, która jest już aktualna,
- system nie zmienia informacji, którą obsługa rejestracji już zatwierdziła,
- system pomija osoby bez identyfikatora Foxcons i osoby, których Foxcons nie ma w rejestracji wydarzenia.

## Plakietki

Wolontariusz potwierdza obecność na zmianie, przykładając plakietkę do czytnika ekranu Conops. System pyta wtedy Foxcons, do kogo należy plakietka, i po identyfikatorze Foxcons znajduje osobę oraz jej zmiany (zob. [Ekran Conops](../na-wydarzeniu/ekran-conops.md) i [Obecność](../na-wydarzeniu/obecnosc.md)).

System pamięta właściciela zeskanowanej plakietki przez czas ustawiony w wydarzeniu. Zapamiętana plakietka działa także wtedy, gdy Foxcons nie odpowiada. Administrator może wyczyścić zapamiętane plakietki, np. gdy plakietki zmieniły właścicieli.

## Gdy Foxcons nie odpowiada

Zachowanie systemu, gdy Foxcons nie odpowiada albo odrzuca dane dostępu, przedstawia tabela 2.

| Wymiana | Co robi system |
| --- | --- |
| Wyszukanie identyfikatora Foxcons | Zapisuje powód niepowodzenia przy osobie; zostawia dotychczasowy identyfikator i dane o rejestracji; próbuje ponownie przy następnym wyszukiwaniu |
| Pobranie harmonogramu Foxcons | Zostawia poprzedni harmonogram; próbuje ponownie po 15 minutach |
| Skan plakietki | Rozpoznaje plakietki, które pamięta; przy pozostałych ekran Conops informuje, że Foxcons jest niedostępny; przez pół minuty system nie pyta Foxcons ponownie, żeby nie spowalniać pozostałych skanów |
| Wysyłka typu konta | Informuje administratora, których osób nie udało się zmienić i dlaczego; niczego nie ponawia sam |
| Wysyłka grup dostępu | Informuje administratora o niepowodzeniu; karty dostępu w Foxcons zostają bez zmian |
| Wysyłka stanu umowy | Ponawia wysyłkę dla osoby co minutę, do 10 razy; resztę nadrabia przy następnej wysyłce okresowej |

*Tabela 2. Zachowanie systemu, gdy Foxcons nie odpowiada*

System czeka na odpowiedź Foxcons najwyżej 15 sekund, a przy skanie plakietki 5 sekund. Wynik każdej wymiany – liczbę sprawdzonych, zmienionych i pominiętych pozycji oraz błędy – zapisuje w dzienniku audytu (zob. [Dziennik audytu](../administrator/dziennik-audytu.md)).

## Logowanie kontem Foxcons

Osoba może zalogować się do systemu kontem Foxcons przez dostawcę logowania Login Hub. Logowanie nie korzysta z identyfikatora Foxcons: konto dopasowuje się po adresie e-mail. Zasady opisuje strona [OIDC](oidc.md).

## Pytania otwarte

- TODO(pytanie): identyfikator Foxcons ma być osobny dla każdego wydarzenia – czy tak samo osobne mają być dane o rejestracji (pokój, opłaty, typ konta)? W wersji 1 osoba ma jeden identyfikator i jeden zestaw danych o rejestracji na całe konto; pochodzą z wydarzenia, w którym system szukał jej ostatnio.
- TODO(pytanie): która rola pozwala zmienić identyfikator znaleziony przez system? W wersji 1 osoba może nadpisać identyfikator w profilu także wtedy, gdy system go znalazł; poza nią zmienia go administrator.
- TODO(pytanie): kiedy system ma ponawiać wyszukiwanie identyfikatora – np. okresowo albo po akceptacji aplikacji? W wersji 1 szuka tylko przy dodaniu osoby do wydarzenia przez organizatora, przy uruchomieniu systemu i na żądanie administratora; osoba przyjęta przez aplikację czeka na jedno z dwóch ostatnich.
- TODO(pytanie): czy osoba ma dostać powiadomienie, gdy system nie znalazł jej w Foxcons? W wersji 1 widzi to tylko w profilu i na liście kontrolnej.
- TODO(pytanie): czy typ konta w Foxcons ma się ustawiać sam, np. po akceptacji aplikacji albo po usunięciu z wydarzenia? W wersji 1 ustawia go wyłącznie administrator, ręcznie.
- TODO(pytanie): czy grupy dostępu mają być wysyłane do Foxcons same po każdej zmianie? W wersji 1 wysyła je administrator, ręcznie; zmiana składu grupy nie trafia do Foxcons, dopóki tego nie zrobi.
- TODO(pytanie): co ma się stać z wyborem działu, gdy sala albo punkt programu zniknie z Foxcons? W wersji 1 znika także z ustawień działu, bez ostrzeżenia.
- TODO(pytanie): czy dane o rejestracji (pokój, opłaty) ma widzieć także sama osoba w profilu? W wersji 1 widzi je tylko organizator.
- TODO(pytanie): jak nazywać w dokumentacji plakietkę uczestnika i typ konta w Foxcons? Słownik nie ma tych pojęć; w wersji 1 interfejs pisze „identyfikator” i „typ konta Foxcons”.
- TODO(pytanie): kto poza administratorem ma dostać informację, że Foxcons od dłuższego czasu nie odpowiada? W wersji 1 nikt; błędy widać tylko w dzienniku audytu.
