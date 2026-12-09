---
sidebar_position: 3
title: Pola niestandardowe
---

# Pola niestandardowe

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Aplikacja wolontariacka”, „Rozpatrywanie aplikacji” oraz „Profil wolontariusza” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Pole niestandardowe to pytanie, na które osoba odpowiada w aplikacji wolontariackiej i w profilu. Ta strona opisuje, jak administrator tworzy pola, co w nich ustawia i co z tych ustawień wynika dla osoby i dla organizatorów.

## Założenia

- Pole jest przypisane do wydarzenia albo jest polem systemowym – wspólnym dla konta, np. PESEL.
- Pole przypisane do wydarzenia może dotyczyć całego wydarzenia, wybranych działów albo wybranych zespołów.
- Pole jest w aplikacji wymagane albo opcjonalne.
- Pytanie wspólne dla kilku wybranych działów pojawia się w formularzu aplikacji raz.
- Pola niestandardowe są częścią aplikacji i profilu, a nie pierwszego logowania.
- Odpowiedzi na pola wydarzenia są przypisane do wydarzenia. Akceptacja aplikacji zastępuje odpowiedzi w profilu osoby w tym wydarzeniu.
- Pole systemowe rozszerza dane podstawowe. Osoba może je uzupełnić w profilu później, ale po pierwszym wprowadzeniu zmienia je tylko organizator.
- Dla każdego pola ustala się osobno, czy jest widoczne w profilu, czy osoba może zmienić odpowiedź i czy odpowiedź jest wymagana.
- Brak wymaganej odpowiedzi nie blokuje korzystania z systemu. Widać go na liście kontrolnej.
- Osoba zmienia odpowiedzi do terminu ustalonego przez wydarzenie.
- Pole można oznaczyć jako wrażliwe. Odpowiedzi widzi wtedy tylko osoba z uprawnieniami do przeglądania aplikacji i do wglądu w dane wrażliwe.
- Lista aplikacji pozwala filtrować po odpowiedziach.

## Pole wydarzenia a pole systemowe

Różnice między polem przypisanym do wydarzenia a polem systemowym przedstawia tabela 1.

| Cecha | Pole wydarzenia | Pole systemowe |
| --- | --- | --- |
| Zasięg | Jedno wydarzenie | Konto – wszystkie wydarzenia |
| Przykład | Rozmiar koszulki, dieta | PESEL |
| Gdzie osoba odpowiada | W aplikacji wolontariackiej i w profilu | W profilu, jako część danych podstawowych |
| Kogo dotyczy | Całego wydarzenia, wybranych działów albo wybranych zespołów | Każdej osoby z kontem |
| Kto zmienia odpowiedź | Osoba, gdy pole na to pozwala i termin nie minął; potem organizator | Osoba przy pierwszym wprowadzeniu; potem organizator |

*Tabela 1. Pole wydarzenia a pole systemowe*

Każde wydarzenie ma własną listę pól. Pole o tej samej nazwie w dwóch wydarzeniach to dwa osobne pola z osobnymi odpowiedziami. Dane podstawowe i pola systemowe z punktu widzenia osoby opisuje strona [Profil wolontariusza](../wolontariusz/profil.md).

## Co administrator ustawia w polu

Ustawienia pola przedstawia tabela 2.

| Ustawienie | Opis |
| --- | --- |
| Nazwa | Treść pytania, którą widzi osoba; osobno w każdym języku systemu |
| Opis | Niewymagana podpowiedź pod pytaniem; osobno w każdym języku systemu |
| Rodzaj odpowiedzi | Jeden z rodzajów z tabeli 3 |
| Lista opcji | Opcje do wyboru; wymagana dla pól wyboru |
| Limit długości | Największa liczba znaków odpowiedzi tekstowej |
| Kolejność | Miejsce pola w formularzu i w profilu |
| Zakres | Całe wydarzenie, wybrane działy albo wybrane zespoły |
| Wymagane w aplikacji | Osoba musi odpowiedzieć, żeby wysłać aplikację |
| Widoczne w profilu | Osoba widzi pole i swoją odpowiedź w profilu |
| Możliwe do zmiany przez osobę | Osoba sama zmienia odpowiedź w profilu |
| Wymagane w profilu | Brak odpowiedzi widać na liście kontrolnej |
| Wrażliwe | Odpowiedzi widzi tylko osoba z odpowiednimi uprawnieniami |

*Tabela 2. Ustawienia pola niestandardowego*

Ustawienia dotyczące profilu zależą od siebie:

- pole możliwe do zmiany przez osobę musi być widoczne w profilu,
- pole wymagane w profilu musi być widoczne w profilu i możliwe do zmiany przez osobę.

Pole ma także stały identyfikator, niepowtarzalny w wydarzeniu. Korzystają z niego reguły przydziału i szablony dokumentów.

### Rodzaje odpowiedzi

Rodzaje odpowiedzi przedstawia tabela 3.

| Rodzaj | Odpowiedź |
| --- | --- |
| Tekst krótki | Jedna linia tekstu |
| Tekst długi | Kilka zdań |
| Liczba | Wartość liczbowa |
| Tak/Nie | Jedna z dwóch wartości |
| Wybór | Jedna opcja z listy |
| Wybór wielokrotny | Dowolna liczba opcji z listy |

*Tabela 3. Rodzaje odpowiedzi*

Odpowiedź tekstowa ma limit długości. Administrator ustawia go w polu albo zostawia limit domyślny: 100 znaków dla tekstu krótkiego i 500 dla długiego. Limity domyślne zmienia się w [ustawieniach systemowych](ustawienia-systemowe.md). Limit dotyczy odpowiedzi wpisywanych przez osobę; organizator, który poprawia odpowiedź, nie jest nim ograniczony.

### Zakres pola

Pole wydarzenia dotyczy:

- całego wydarzenia – gdy administrator nie wybierze działów ani zespołów,
- wybranych działów – pole widzą osoby, które aplikują do któregoś z nich albo są jego członkami,
- wybranych zespołów – pole widzą osoby, które aplikują do któregoś z nich albo są jego członkami.

Gdy pole ma jednocześnie działy i zespoły, wystarczy, że pasuje jedno z nich. Przykładowo, pole „Prawo jazdy” przypisane do działu Logistyka i do zespołu Transport widzi członek Logistyki oraz członek zespołu Transport z innego działu.

Formularz aplikacji pokazuje pole raz, także wtedy, gdy osoba wybrała kilka działów, których ono dotyczy (zob. [Aplikacja wolontariacka](../wolontariusz/aplikacja.md)).

## Gdzie pole się pojawia

Pole niestandardowe jest używane w kilku miejscach systemu:

- formularz aplikacji – osoba odpowiada na pola pasujące do wybranych działów i zespołów; pola wymagane musi wypełnić,
- profil – osoba widzi pola oznaczone jako widoczne w profilu i zmienia te, które na to pozwalają (zob. [Profil wolontariusza](../wolontariusz/profil.md)),
- lista kontrolna – pokazuje brak wymaganej odpowiedzi,
- lista aplikacji – rozpatrujący widzi odpowiedzi i filtruje po nich (zob. [Rozpatrywanie aplikacji](../organizator/rozpatrywanie-aplikacji.md)),
- lista wolontariuszy – organizator widzi odpowiedzi osób ze swoich działów (zob. [Lista wolontariuszy](../organizator/lista-wolontariuszy.md)),
- reguły – warunek przydziału do stanowiska może sprawdzać odpowiedź na pole (zob. [Definicje i podstawowe typy zmian](../zmiany/definicje.md)),
- dokumenty – szablon dokumentu może wstawiać odpowiedź na pole (zob. [Szablony dokumentów](../dokumenty/szablony-dokumentow.md)).

Pola niestandardowe nie są częścią pierwszego logowania (zob. [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md)).

## Odpowiedzi

Odpowiedzi na pola wydarzenia są przypisane do wydarzenia: ta sama osoba ma osobne odpowiedzi w każdym wydarzeniu. Akceptacja aplikacji zastępuje odpowiedzi w profilu osoby w tym wydarzeniu odpowiedziami z aplikacji.

Osoba zmienia odpowiedzi w profilu do terminu ustalonego w [ustawieniach wydarzenia](ustawienia-wydarzenia.md). Po terminie zmienia je tylko organizator. Odpowiedź na pole systemowe osoba wpisuje raz; później zmienia ją tylko organizator.

Brak wymaganej odpowiedzi nie blokuje korzystania z systemu. Osoba widzi go na liście kontrolnej, a organizator na liście wolontariuszy.

## Pole wrażliwe

Pole wrażliwe to pole, którego odpowiedzi widzi tylko osoba z dwoma uprawnieniami jednocześnie: do przeglądania aplikacji i do wglądu w dane wrażliwe. Pozostali organizatorzy widzą, że pole istnieje, ale nie widzą odpowiedzi. Uprawnienia opisuje strona [Uprawnienia i role](uprawnienia-i-role.md).

Osoba widzi własną odpowiedź na pole wrażliwe w profilu zasłoniętą i odsłania ją sama.

## Zmiana i usunięcie pola

Administrator może zmienić każde ustawienie pola. Zmiana działa od razu w formularzu aplikacji i w profilu. Dotychczasowe odpowiedzi zostają bez zmian.

Usunięcie pola usuwa pytanie z formularza, profilu i list. Każde utworzenie, zmianę i usunięcie pola system zapisuje w [dzienniku audytu](dziennik-audytu.md).

## Pytania otwarte

- TODO(pytanie): kto tworzy i zmienia pola – tylko administrator, czy także organizator z osobnym uprawnieniem, np. pola swojego działu? W wersji 1 pola tworzy tylko administrator i osoba zarządzająca całym wydarzeniem; organizator działu widzi pola swoich działów, ale ich nie zmienia.
- TODO(pytanie): jak ma działać pole systemowe? W wersji 1 pól systemowych nie ma: każde pole należy do jednego wydarzenia, więc PESEL trzeba by tworzyć osobno w każdym wydarzeniu. Do ustalenia: kto tworzy pola systemowe, czy pojawiają się w formularzu aplikacji i czy mogą być wrażliwe.
- TODO(pytanie): kto widzi odpowiedzi na pola wrażliwe? Słownik mówi o osobie z dwoma uprawnieniami. W wersji 1 widzi je tylko administrator całego systemu; osoba zarządzająca jednym wydarzeniem i organizatorzy ich nie widzą.
- TODO(pytanie): co dzieje się z odpowiedziami po usunięciu pola? W wersji 1 odpowiedzi zostają zapisane przy osobie, ale nigdzie ich nie widać. Do ustalenia, czy system ma je usuwać, czy pole z odpowiedziami ma być tylko wyłączane.
- TODO(pytanie): co dzieje się z odpowiedziami, gdy administrator zmieni rodzaj odpowiedzi albo usunie opcję z listy? W wersji 1 stare odpowiedzi zostają, nawet gdy nie pasują już do pola.
- TODO(pytanie): czy pole wymagane w profilu musi być możliwe do zmiany przez osobę? W wersji 1 musi, co wyklucza pole wymagane, które wypełnia tylko organizator.
- TODO(pytanie): czy organizator poprawiający odpowiedź ma być ograniczony limitem długości? W wersji 1 limit dotyczy tylko odpowiedzi wpisywanych przez osobę.
- TODO(pytanie): czy pola można kopiować z poprzedniego wydarzenia? W wersji 1 każde wydarzenie tworzy swoje pola od zera.
- TODO(pytanie): czy stały identyfikator pola da się zmienić po utworzeniu? W wersji 1 da się, ale wtedy dotychczasowe odpowiedzi, reguły i szablony dokumentów przestają wskazywać na to pole.
- TODO(pytanie): czy odpowiedzi osoby mają być naprawdę osobne w każdym wydarzeniu? W wersji 1 pola są osobne dla wydarzeń, ale odpowiedzi są zapisane wspólnie przy koncie – dwa wydarzenia z polem o tym samym identyfikatorze dzielą jedną odpowiedź.
