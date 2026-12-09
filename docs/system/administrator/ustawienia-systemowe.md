---
sidebar_position: 2
title: Ustawienia systemowe
---

# Ustawienia systemowe

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Rejestracja i logowanie” oraz „Kanały i ustawienia powiadomień” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Ustawienia systemowe to ustawienia wspólne dla całego systemu, niezależne od pojedynczego wydarzenia. Ta strona opisuje, co administrator w nich ustawia i na co każde ustawienie wpływa.

## Założenia

- Ustawienia systemowe są jedne dla całego systemu i działają we wszystkich wydarzeniach.
- Zmienia je tylko administrator.
- Zmiana działa od razu, bez ponownego uruchamiania systemu.
- To, co dotyczy jednego wydarzenia, ustawia się w [ustawieniach wydarzenia](ustawienia-wydarzenia.md). Wydarzenie może nadpisać część ustawień systemowych, np. treść strony „O nas”.
- Hasła i klucze do usług zewnętrznych administrator może wpisać i zastąpić, ale system nie pokazuje ich ponownie.
- Każdą zmianę ustawień system zapisuje w [dzienniku audytu](dziennik-audytu.md), bez wartości haseł i kluczy.

## Co obejmują ustawienia systemowe

Grupy ustawień przedstawia tabela 1.

| Grupa | Co administrator ustawia |
| --- | --- |
| Języki | Języki, w których działa system i w których wpisuje się treści |
| Wygląd | Kolory systemu i dodatkowe style |
| Strony informacyjne | Treść stron „O nas” i „RODO” |
| Logowanie | Listę dostawców logowania i adresy sieciowe bez limitu prób |
| Wiadomości | Wzór wiadomości e-mail, limit wysyłki i połączenie z Telegramem |
| Pola niestandardowe | Domyślne limity długości odpowiedzi |
| Umowy | Dozwolone rodzaje plików |
| Przechowywanie | Czas przechowywania dziennika audytu i wiadomości |

*Tabela 1. Grupy ustawień systemowych*

## Języki

Administrator ustala listę języków systemu. Domyślnie są to polski i angielski. Lista decyduje o tym, w jakich językach wpisuje się treści tworzone w systemie: nazwy działów, pytania pól niestandardowych, strony informacyjne i wzór wiadomości e-mail.

Gdy treści brakuje w języku osoby, system pokazuje ją w innym dostępnym języku. Język osoby i jego wybór opisuje strona [Profil wolontariusza](../wolontariusz/profil.md#język-i-ustawienia-lokalizacyjne).

## Wygląd

Administrator ustawia kolory systemu: kolory główne, kolor wyróżnienia, kolory tła i kolor tekstu. Te same kolory system stosuje w wiadomościach e-mail. Administrator może też dodać własne style, które zmieniają wygląd systemu ponad to, na co pozwalają kolory.

Kolor, którym wyróżnia się pojedyncze wydarzenie, ustawia się w ustawieniach wydarzenia.

## Strony informacyjne

System ma dwie strony informacyjne dostępne dla każdego, także dla osoby bez konta:

- „O nas” – informacja o organizacji i systemie,
- „RODO” – informacja o przetwarzaniu danych osobowych.

Administrator wpisuje tytuł i treść każdej strony osobno w każdym języku systemu. Wydarzenie może podać własną treść tych stron; wtedy osoba, która wybrała to wydarzenie, widzi treść wydarzenia zamiast wspólnej. Zgodę RODO opisuje strona [Zgoda RODO](../rodo/zgoda-rodo.md).

## Logowanie

### Dostawcy logowania

Administrator ustawia listę dostawców logowania – zewnętrznych usług, które potwierdzają tożsamość osoby. Dla każdego dostawcy podaje nazwę widoczną na stronie logowania oraz dane połączenia otrzymane od dostawcy. Może dostawcę dodać, zmienić i usunąć.

Usunięcie dostawcy nie usuwa kont. Osoby, które logowały się przez niego, logują się dalej kodem logowania. Zasady logowania przez dostawcę opisują strony [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md#logowanie-przez-dostawcę-logowania) i [OIDC](../integracje-zewnetrzne/oidc.md).

### Limity prób

System ogranicza, ile razy na minutę z jednego adresu sieciowego można poprosić o kod logowania albo kod potwierdzający i ile razy można taki kod wpisać. Chroni to przed zgadywaniem kodów i zasypywaniem osób wiadomościami.

Administrator może wpisać adresy sieciowe, których limit nie dotyczy. Przykładowo, na wydarzeniu wielu wolontariuszy loguje się jednocześnie z jednej sieci; administrator dodaje adres tej sieci, żeby system nie odmawiał im kodów.

## Wiadomości

Administrator ustawia:

- wzór wiadomości e-mail – wspólną oprawę, w którą system wstawia tytuł i treść każdej wiadomości; osobno w każdym języku systemu,
- limit wysyłki – największą liczbę wiadomości e-mail, jaką system wysyła na minutę; domyślnie 100; wiadomości ponad limit czekają w kolejce,
- połączenie z Telegramem – bota, przez którego system wysyła wiadomości i łączy konta osób z Telegramem.

To, którym kanałem wiadomość trafia do osoby, opisuje strona [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md), a połączenie z Telegramem – strona [Telegram](../integracje-zewnetrzne/telegram.md). Rodzaje wiadomości wyłącza się osobno dla każdego wydarzenia.

## Pola niestandardowe

Administrator ustawia domyślne limity długości odpowiedzi tekstowych: dla tekstu krótkiego, domyślnie 100 znaków, i dla tekstu długiego, domyślnie 500 znaków. Limit tekstu krótkiego nie może być większy niż limit tekstu długiego. Limity obowiązują w polach, które nie mają własnego limitu (zob. [Pola niestandardowe](pola-niestandardowe.md)).

## Umowy

Administrator ustala, jakie rodzaje plików można wgrać jako skan podpisanej umowy albo potwierdzenie. Domyślnie jest to tylko PDF. Wgrywanie umów opisuje strona [Podpisywanie i weryfikacja umów](../dokumenty/podpisywanie-i-weryfikacja.md).

## Przechowywanie

Administrator ustala, ile dni system przechowuje wpisy [dziennika audytu](dziennik-audytu.md). Domyślnie jest to 365 dni; wartość 0 oznacza przechowywanie bez końca. Starsze wpisy system usuwa raz na dobę.

Wiadomości w skrzynce powiadomień system przechowuje 365 dni (zob. [Kanały i ustawienia powiadomień](../powiadomienia/kanaly-i-ustawienia.md#skrzynka-powiadomień)).

## Czego ustawienia systemowe nie obejmują

Ustawienia systemowe nie obejmują:

- ustawień jednego wydarzenia – zob. [Ustawienia wydarzenia](ustawienia-wydarzenia.md),
- ról i uprawnień – zob. [Uprawnienia i role](uprawnienia-i-role.md),
- kluczy API – zob. [Klucze API](klucze-api.md),
- połączenia z Foxcons – ustawia się je osobno dla każdego wydarzenia (zob. [Foxcons](../integracje-zewnetrzne/foxcons.md)),
- spraw technicznych, które ustawia się przy wdrożeniu systemu, np. adresu serwera poczty.

## Pytania otwarte

- TODO(pytanie): czy czas przechowywania skrzynki powiadomień ma być osobnym ustawieniem? W wersji 1 jedna wartość ustala czas przechowywania dziennika audytu i wiadomości jednocześnie; wartość 0 wyłącza usuwanie obu, co kłóci się z zasadą 365 dni dla skrzynki.
- TODO(pytanie): czy „stały członek organizacji” i organizacja mają mieć własne ustawienia, np. nazwę organizacji i dane do umów? W wersji 1 system nie ma ustawień organizacji.
- TODO(pytanie): czy ustawienie „nieznany adres e-mail może założyć konto przez samo logowanie” ma być systemowe, czy osobne dla wydarzenia? Strona „Ustawienia wydarzenia” przypisuje je wydarzeniu. W wersji 1 jest ustawieniem wydarzenia.
- TODO(pytanie): czy administrator ma móc dodawać własne style? W wersji 1 może; błędny styl potrafi zepsuć wygląd całego systemu dla wszystkich.
- TODO(pytanie): czy wszystkie ustawienia systemowe mają być w jednym miejscu? W wersji 1 część zmienia się w systemie, a część – języki, kolory, wzór wiadomości, połączenie z Telegramem, limit wysyłki i czas przechowywania – tylko w osobnym narzędziu technicznym.
- TODO(pytanie): czy limity prób logowania mają być ustawiane przez administratora? W wersji 1 są stałe i ustawia się je przy wdrożeniu: 5 próśb o kod i 10 prób wpisania kodu na minutę; administrator zmienia tylko listę adresów bez limitu.
- TODO(pytanie): czy system ma dodać kolejne języki poza polskim i angielskim? W wersji 1 lista języków treści jest ustawieniem, ale osoba wybiera język interfejsu tylko spośród polskiego i angielskiego.
- TODO(pytanie): czy system potrzebuje dwóch botów na Telegramie? W wersji 1 można ustawić osobnego bota do śledzenia grup wydarzenia, żeby nie mieszał się z botem wysyłającym wiadomości.
- TODO(pytanie): czy limit wysyłki wiadomości e-mail ma zostać i co dzieje się z wiadomościami ponad limit? W wersji 1 ustawienie istnieje z wartością domyślną 100 na minutę, ale system go nie stosuje: wysyła wiadomości bez ograniczenia.
- TODO(pytanie): czy czas ważności kodu logowania (15 minut) i sesji (30 dni) ma być ustawieniem systemowym? W wersji 1 administrator ich nie zmienia.
