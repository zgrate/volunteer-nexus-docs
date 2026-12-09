---
sidebar_position: 3
title: OIDC
---

# OIDC

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Rejestracja i logowanie” oraz „Uprawnienia i role” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

OIDC (OpenID Connect) to protokół, którym dostawca logowania potwierdza systemowi tożsamość osoby. Ta strona opisuje, jak system łączy się z dostawcą logowania, jakie dane od niego dostaje i co się dzieje, gdy dostawca nie odpowiada.

## Założenia

- Dostawca logowania jest drugim sposobem logowania, obok kodu logowania. Osoba sama wybiera, którego używa.
- Dostawca logowania nie zakłada kont. Loguje tylko do konta, które już istnieje.
- Konto dopasowuje się wyłącznie po adresie e-mail, który przekazał dostawca.
- Gdy konta z tym adresem nie ma, system odmawia i informuje, że konto nie istnieje.
- System bierze od dostawcy tylko potwierdzenie tożsamości. Nie przepisuje z niego imienia, nazwiska, zdjęcia ani uprawnień.
- Wylogowanie kończy także sesję u dostawcy.
- Listę dostawców ustawia administrator.
- System korzysta z dwóch dostawców: authentik oraz Login Hub, który pozwala zalogować się kontem Foxcons.

## Dostawcy logowania

Administrator dodaje, zmienia i usuwa dostawców logowania (zob. [Uprawnienia i role](../administrator/uprawnienia-i-role.md)). Dla każdego dostawcy podaje:

- nazwę, którą osoba widzi na stronie logowania,
- adres dostawcy,
- identyfikator i sekret, którymi system przedstawia się dostawcy.

Sekretu nie da się odczytać po zapisaniu; administrator może go tylko zastąpić nowym. Pozostałe adresy potrzebne do logowania system pobiera od dostawcy sam.

Strona logowania pokazuje wszystkich dostawców, których ustawił administrator. Gdy nie ma żadnego, osoba loguje się tylko kodem logowania. Usunięcie dostawcy nie usuwa kont: osoby, które z niego korzystały, logują się dalej kodem logowania.

## Przebieg logowania

Przebieg logowania przez dostawcę przedstawia rysunek 1.

```mermaid
sequenceDiagram
    actor O as Osoba
    participant S as Volunteer Nexus
    participant D as Dostawca logowania
    O->>S: wybiera dostawcę na stronie logowania
    S->>O: przekierowuje do dostawcy
    O->>D: loguje się u dostawcy
    D->>O: przekierowuje z powrotem z jednorazowym kodem
    O->>S: przekazuje kod
    S->>D: wymienia kod na potwierdzenie tożsamości
    D->>S: adres e-mail osoby
    alt konto z tym adresem istnieje
        S->>O: loguje osobę
    else konta nie ma
        S->>O: odmawia: konto nie istnieje
    end
```

*Rys. 1. Logowanie przez dostawcę logowania*

1. Osoba wybiera dostawcę na stronie logowania. System przekierowuje ją na stronę dostawcy.
2. Osoba loguje się u dostawcy. System nie widzi jej hasła.
3. Dostawca przekierowuje osobę z powrotem z jednorazowym kodem.
4. System wymienia kod u dostawcy na potwierdzenie tożsamości i sprawdza, czy potwierdzenie naprawdę pochodzi od tego dostawcy.
5. System odczytuje z potwierdzenia adres e-mail i szuka konta z tym adresem. Wielkość liter w adresie nie ma znaczenia.
6. Gdy konto istnieje, system loguje osobę i rozpoczyna sesję. Dalej obowiązują te same zasady co po logowaniu kodem: uzupełnienie profilu, zgoda RODO, wybór wydarzenia (zob. [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md)).

System odrzuca powrót od dostawcy, którego sam nie rozpoczął, np. gdy osoba otworzy stary odnośnik albo zacznie logowanie w jednej karcie przeglądarki, a skończy w innej. Osoba zaczyna wtedy logowanie od nowa.

## Dane od dostawcy

System odczytuje z potwierdzenia tożsamości tylko adres e-mail. Służy on wyłącznie do znalezienia konta: system nie zmienia adresu e-mail konta ani innych danych profilu na podstawie tego, co przekazał dostawca. System nie zapisuje też trwałego powiązania konta z kontem u dostawcy – przy każdym logowaniu szuka konta po adresie od nowa.

Do dostawcy system nie wysyła żadnych danych o osobie.

## Gdy logowanie się nie udaje

Sytuacje, w których logowanie przez dostawcę się nie udaje, przedstawia tabela 1.

| Sytuacja | Co robi system |
| --- | --- |
| Konto z adresem od dostawcy nie istnieje | Odmawia i informuje, że konto nie istnieje; nie zakłada konta |
| Dostawca nie przekazał adresu e-mail | Odmawia logowania |
| Osoba odmówiła zgody u dostawcy albo przerwała logowanie | Wraca na stronę logowania z informacją, że dostawca odmówił dostępu |
| Potwierdzenia tożsamości nie da się sprawdzić | Odmawia logowania |
| Dostawca nie odpowiada | Informuje, że logowanie się nie udało; osoba może zalogować się kodem logowania |

*Tabela 1. Nieudane logowanie przez dostawcę*

Komunikat „konto nie istnieje” nie zdradza cudzych danych, bo osoba potwierdziła u dostawcy, że adres należy do niej. Osoba bez konta zakłada je tak, jak opisuje strona [Rejestracja i logowanie](../wolontariusz/rejestracja-i-logowanie.md).

System czeka na odpowiedź dostawcy najwyżej kilkanaście sekund. Niedostępność dostawcy nie wpływa na osoby już zalogowane ani na logowanie kodem.

Każde udane i każde odrzucone logowanie przez dostawcę system zapisuje w dzienniku audytu, razem z nazwą dostawcy i powodem odrzucenia (zob. [Dziennik audytu](../administrator/dziennik-audytu.md)). Nie zapisuje jednorazowego kodu.

## Sesja i wylogowanie

Sesja rozpoczęta przez dostawcę działa tak samo jak sesja po logowaniu kodem: odnawia się, gdy osoba korzysta z systemu, i wygasa po 30 dniach bez użycia. System nie pyta dostawcy ponownie w trakcie sesji.

Gdy osoba, która logowała się przez dostawcę, wylogowuje się z systemu, system kończy jej sesję i przekierowuje ją do dostawcy, żeby zakończyć sesję także tam. Osoba, która logowała się kodem logowania, nie jest przekierowywana.

## Pytania otwarte

- TODO(pytanie): czy konto wyłączone może zalogować się przez dostawcę? W wersji 1 logowanie przez dostawcę nie sprawdza, czy konto jest nieaktywne; sprawdzenie następuje dopiero przy korzystaniu z systemu.
- TODO(pytanie): czy system ma wymagać, żeby dostawca oznaczył adres e-mail jako potwierdzony? W wersji 1 system przyjmuje każdy adres, który przekazał dostawca; uzasadnienie komunikatu „konto nie istnieje” zakłada, że adres jest potwierdzony.
- TODO(pytanie): czy wydarzenie, które pozwala założyć konto przez samo logowanie, ma na to pozwalać także przy logowaniu przez dostawcę? W wersji 1 dostawca nigdy nie zakłada konta, ale komunikat odmowy wspomina o wyłączonym samodzielnym zakładaniu kont.
- TODO(pytanie): czy system ma zapisywać trwałe powiązanie konta z kontem u dostawcy, tak żeby zmiana adresu e-mail u dostawcy nie odcinała osoby od konta? W wersji 1 nie zapisuje; po zmianie adresu po jednej ze stron logowanie przez dostawcę przestaje działać.
- TODO(pytanie): czy wylogowanie u dostawcy ma następować także wtedy, gdy sesję kończy system, administrator albo osoba z listy sesji na innym urządzeniu? W wersji 1 sesję u dostawcy kończy tylko wylogowanie na urządzeniu, na którym osoba się logowała.
- TODO(pytanie): czy lista dostawców ma być wspólna dla całego systemu, czy osobna dla wydarzenia? W wersji 1 jest wspólna.
- TODO(pytanie): czy system ma obsługiwać dostawców innych niż authentik i Login Hub? W wersji 1 administrator może dodać także logowanie kontem Google i GitHub, ale nie jest ono używane.
- TODO(pytanie): czy wyłączenie konta albo zakończenie sesji u dostawcy ma wylogować osobę z systemu? W wersji 1 nie; sesja w systemie trwa do wygaśnięcia.
