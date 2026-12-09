---
sidebar_position: 3
title: Boty zgłoszeń
---

# Boty zgłoszeń

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Sposoby kontaktu” oraz „Telegram” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Bot zgłoszeń to bot na Telegramie, przez którego osoba na wydarzeniu wysyła zgłoszenie do dyspozytorów i rozmawia z nimi o nim. Ta strona opisuje, jak ustawia się bota, kto może przez niego pisać i jak przebiega rozmowa. Obsługę zgłoszeń opisuje strona [Dyspozytor](dyspozytor.md).

## Założenia

- Bot zgłoszeń należy do jednego wydarzenia. Wydarzenie może mieć kilka botów, np. osobny dla każdej grupy dyspozytorów.
- Bot zgłoszeń jest osobnym botem, innym niż bot systemu, który wysyła powiadomienia (zob. [Telegram](../integracje-zewnetrzne/telegram.md)).
- Każdy bot ma własną listę dyspozytorów i własną listę zgłoszeń.
- Przez bota pisze osoba, którą system rozpoznaje jako uczestnika wydarzenia. Bot może dopuścić także osoby nierozpoznane.
- Bot rozmawia tylko w rozmowie prywatnej. Wiadomości z grup pomija.
- Odpowiedzi dyspozytora i przydzielonych osób wracają do zgłaszającego w tej samej rozmowie.
- Bot pisze w języku osoby. Do osoby nierozpoznanej pisze po polsku.
- Dyspozytor może zablokować zgłaszającego. Bot nie odpowiada wtedy na jego wiadomości.

## Ustawienia bota

Bota tworzy na Telegramie administrator i wpisuje w systemie jego klucz dostępu. Ustawienia bota przedstawia tabela 1.

| Ustawienie | Co oznacza |
| --- | --- |
| Nazwa | Nazwa, pod którą dyspozytorzy widzą bota i jego listę zgłoszeń |
| Klucz dostępu | Sekret z Telegrama, którym system łączy się z botem; po zapisaniu system go nie pokazuje |
| Dyspozytorzy | Osoby z wydarzenia, które obsługują zgłoszenia tego bota; administrator obsługuje je zawsze |
| Zmiany pomocników | Zmiany, z których system podpowiada dyspozytorowi osoby w pierwszej kolejności |
| Gotowe zadania | Lista najczęstszych zadań, z której zgłaszający wybiera jednym kliknięciem |
| Osoby nierozpoznane | Czy bot przyjmuje zgłoszenia od osób, których system nie rozpoznał |
| Aktywny | Wyłączony bot nie odbiera wiadomości |
| Dźwięk | Dźwięk odtwarzany dyspozytorowi, gdy przychodzi nowe zgłoszenie |

*Tabela 1. Ustawienia bota zgłoszeń*

Wydarzenia bota nie da się zmienić. System zapisuje utworzenie, zmianę i usunięcie bota w dzienniku audytu, bez klucza dostępu.

## Kto może wysłać zgłoszenie

Bot rozpoznaje osobę po kontakcie na Telegramie zapisanym w jej profilu (zob. [Sposoby kontaktu](../wolontariusz/sposoby-kontaktu.md)). Osoba jest rozpoznana, gdy ma konto w systemie i należy do wydarzenia bota.

Osobie nierozpoznanej bot odpowiada na jeden z dwóch sposobów:

- gdy bot nie przyjmuje osób nierozpoznanych – prosi o połączenie konta z Telegramem w profilu i nie przyjmuje zgłoszenia,
- gdy bot je przyjmuje – ostrzega, że nie znalazł konta, i pozwala kontynuować po potwierdzeniu.

Zgłoszenie od osoby nierozpoznanej dyspozytor widzi z jej nazwą z Telegrama i z oznaczeniem, że nie jest powiązana z kontem.

## Wysłanie zgłoszenia

1. Osoba zaczyna rozmowę z botem.
2. Bot pyta o zadanie. Osoba wybiera jedno z gotowych zadań albo wpisuje własne.
3. Bot pyta o opis. Osoba może go pominąć.
4. Bot pyta o miejsce. Osoba wybiera salę z harmonogramu Foxcons albo wpisuje miejsce słowami.
5. Bot pyta o liczbę potrzebnych osób – od 1 do 99.
6. Bot pyta o czas: „jak najszybciej”, „na godzinę” albo „do godziny”. Godzinę osoba podaje w czasie wydarzenia.
7. Bot pokazuje podsumowanie. Osoba wysyła zgłoszenie albo je anuluje.
8. Bot potwierdza przyjęcie i podaje numer zgłoszenia.

Te same dane osoba może podać naraz, w formularzu otwieranym z rozmowy z botem. Osoba może przerwać wypełnianie w każdej chwili; niewysłane zgłoszenie przepada.

Godzina, która minęła ponad godzinę temu, oznacza następny dzień. Przykładowo, „00:30” podane o 23:50 oznacza pół godziny po północy, a „15:00” podane o 15:20 oznacza zgłoszenie już spóźnione.

Dyspozytorzy widzą nowe zgłoszenie od razu, a dyspozytor, który ustawił bota na swoim [ekranie Live](../na-wydarzeniu/ekran-live.md), dostaje powiadomienie.

## Rozmowa o zgłoszeniu

Po wysłaniu zgłoszenia osoba pisze do bota zwykłe wiadomości, a bot dopisuje je do zgłoszenia. Zasady rozmowy:

- odpowiedź na konkretną wiadomość bota trafia do zgłoszenia, którego ta wiadomość dotyczy,
- wiadomość bez odpowiedzi trafia do jedynego otwartego zgłoszenia osoby,
- gdy osoba ma kilka otwartych zgłoszeń, wiadomość trafia do tego, o którym rozmawiano w ostatnich 5 minutach; inaczej bot pyta, którego zgłoszenia dotyczy,
- gdy osoba nie ma otwartych zgłoszeń, bot proponuje wysłanie nowego,
- bot potwierdza każdą przekazaną wiadomość.

Osoba może wysłać plik: zdjęcie, film, nagranie głosowe albo dokument, do 20 MB. Większego pliku bot nie przekazuje i informuje o tym osobę. Plików nie da się dołączyć w trakcie wypełniania nowego zgłoszenia – osoba wysyła je po jego przyjęciu.

Wiadomości, które bot wysyła zgłaszającemu, przedstawia tabela 2.

| Kiedy | Co bot wysyła |
| --- | --- |
| Zgłoszenie przyjęte | Potwierdzenie z numerem zgłoszenia |
| Dyspozytor przejmuje zgłoszenie | Informację, kto się nim zajmuje |
| Dyspozytor przydziela osoby | Informację, kogo przydzielono |
| Dyspozytor albo przydzielona osoba pisze | Treść wiadomości z numerem zgłoszenia; osoba odpisuje, odpowiadając na nią |
| Zgłoszenie wykonane | Informację o wykonaniu |
| Zgłoszenie odrzucone | Informację o odrzuceniu i powód, jeśli dyspozytor go podał |

*Tabela 2. Wiadomości bota do zgłaszającego*

## Blokada

Gdy dyspozytor zablokuje zgłaszającego, bot przestaje reagować na jego wiadomości i nie informuje go o blokadzie. Listę zablokowanych osób widzą dyspozytorzy bota i każdy z nich może zdjąć blokadę (zob. [Dyspozytor](dyspozytor.md#blokada-zgłaszającego)).

## Pytania otwarte

- TODO(pytanie): kto tworzy i ustawia boty zgłoszeń – tylko administrator czy także organizator z odpowiednim uprawnieniem? W wersji 1 robi to tylko administrator wydarzenia.
- TODO(pytanie): czy zgłoszenie może wysłać każdy uczestnik wydarzenia, czy tylko wybrane osoby, np. koordynatorzy? W wersji 1 każda rozpoznana osoba z wydarzenia, a przy włączonym ustawieniu także osoba bez konta.
- TODO(pytanie): czy zgłoszenia mają być dostępne tylko przez Telegram? W wersji 1 osoba bez Telegrama nie wyśle zgłoszenia sama; może je za nią wpisać dyspozytor.
- TODO(pytanie): czy bot ma informować zablokowaną osobę o blokadzie? W wersji 1 milczy.
- TODO(pytanie): czy zgłaszający może sam wycofać wysłane zgłoszenie? W wersji 1 nie może; może napisać do dyspozytora.
- TODO(pytanie): czy miejsce zgłoszenia ma pochodzić z sal harmonogramu Foxcons, czy z lokalizacji zmian? W wersji 1 bot pokazuje do 40 sal z harmonogramu Foxcons, a lokalizacji zmian nie używa.
- TODO(pytanie): czy bot ma ograniczać liczbę zgłoszeń od jednej osoby? W wersji 1 nie ma limitu; jedyną ochroną jest blokada.
- TODO(pytanie): w jakim języku bot pisze do osoby nierozpoznanej? W wersji 1 zawsze po polsku; rozpoznanej osobie pisze po polsku albo po angielsku.
