---
sidebar_position: 7
title: Grupy dostępu
---

# Grupy dostępu

:::warning[Szkic]
Szkic zebrany z ustaleń ze strony „Działy i zespoły” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Grupa dostępu to zestaw działów, zespołów i wolontariuszy, którzy mogą wchodzić do tych samych stref wydarzenia. Odpowiada karcie dostępu w Foxcons. Ta strona opisuje, jak powstaje grupa, kto do niej należy i jak system przekazuje grupy do Foxcons.

## Założenia

- Grupa dostępu należy do jednego wydarzenia.
- Grupa dostępu nie jest zestawem uprawnień w systemie. Nie zmienia tego, co osoba widzi i może zrobić w Volunteer Nexus – to wynika z roli (zob. [Uprawnienia i role](../administrator/uprawnienia-i-role.md)).
- Grupa obejmuje działy, zespoły i pojedynczych wolontariuszy. Do grupy należy każda osoba, która jest członkiem wskazanego działu, członkiem wskazanego zespołu albo została wskazana osobno.
- Skład grupy liczy się na bieżąco: osoba przyjęta do działu trafia do grup tego działu bez dodatkowej czynności.
- Osoba może należeć do kilku grup dostępu.
- To, do których stref wchodzi posiadacz karty, ustawia się w Foxcons. Volunteer Nexus przekazuje tylko, kto należy do której grupy.
- Grupy przekazuje do Foxcons osoba zarządzająca grupami, ręcznie. System nie robi tego sam.
- System zapisuje w dzienniku audytu utworzenie, zmianę i usunięcie grupy oraz każde przekazanie grup do Foxcons.

## Grupa dostępu

Ustawienia grupy przedstawia tabela 1.

| Ustawienie | Opis |
| --- | --- |
| Nazwa | Nazwa grupy widoczna dla zarządzających, np. „Zaplecze sceny” |
| Identyfikator | Krótka nazwa, po której Foxcons rozpoznaje kartę dostępu; niepowtarzalna w wydarzeniu; gdy zarządzający jej nie poda, system tworzy ją z nazwy |
| Działy | Działy wydarzenia, których wszyscy członkowie należą do grupy |
| Zespoły | Zespoły wydarzenia, których wszyscy członkowie należą do grupy |
| Pojedynczy wolontariusze | Osoby dodane do grupy osobno, bez względu na dział i zespół |

*Tabela 1. Ustawienia grupy dostępu*

Do grupy można dodać tylko działy i zespoły tego samego wydarzenia oraz osoby, które w nim uczestniczą. Przy grupie widać, ile osób do niej należy.

Przykładowo, grupa „Zaplecze sceny” obejmuje dział Scena, zespół Dźwięk z działu Technika i jedną osobę z działu Rejestracja, która pomaga przy ceremonii otwarcia. Każda nowa osoba przyjęta do działu Scena należy do tej grupy od chwili przyjęcia.

## Kto należy do grupy

Skład grupy przedstawia rysunek 1.

```mermaid
flowchart LR
    D[Członkowie wskazanych działów] --> G[Grupa dostępu]
    Z[Członkowie wskazanych zespołów] --> G
    P[Osoby wskazane osobno] --> G
    G --> F[Karta dostępu w Foxcons]
```

*Rys. 1. Skład grupy dostępu*

Osoba, która trafia do grupy kilkoma drogami, liczy się raz.

Zmiany w członkostwie zmieniają skład grupy:

- usunięcie osoby z działu albo zdjęcie jej z zespołu usuwa ją z grup, do których należała przez ten dział albo zespół,
- usunięcie osoby z wydarzenia usuwa ją także z grup, do których była dodana osobno (zob. [Lista wolontariuszy](lista-wolontariuszy.md)).

## Przekazanie do Foxcons

Zarządzający przekazuje grupy do Foxcons jednym poleceniem dla całego wydarzenia. System wysyła wtedy wszystkie grupy naraz: identyfikator każdej grupy i identyfikatory Foxcons jej członków. Foxcons na tej podstawie drukuje identyfikatory uczestników z właściwą kartą dostępu.

Zasady przekazania:

- przekazanie zastępuje stan w Foxcons: grupa, której nie ma już w Volunteer Nexus, znika także tam,
- osoba bez identyfikatora Foxcons w tym wydarzeniu nie jest przekazywana; system podaje, ile osób pominął (zob. [Profil wolontariusza](../wolontariusz/profil.md)),
- gdy wydarzenie nie ma żadnej grupy, przekazanie usuwa wszystkie karty w Foxcons; system prosi wcześniej o potwierdzenie,
- po przekazaniu system pokazuje, ile grup i ile identyfikatorów wysłał,
- gdy Foxcons nie przyjmie danych, system pokazuje błąd.

Zmiana składu grupy po przekazaniu nie trafia do Foxcons sama. Zarządzający przekazuje grupy ponownie.

Zarządzający może też pobrać dane w takiej postaci, w jakiej system wysłałby je do Foxcons, żeby je sprawdzić albo przekazać inną drogą. Wymianę danych z Foxcons opisuje strona [Foxcons](../integracje-zewnetrzne/foxcons.md).

## Co robi zarządzający

Osoba zarządzająca grupami dostępu:

- tworzy, zmienia i usuwa grupy,
- wybiera działy, zespoły i pojedyncze osoby należące do grupy,
- sprawdza, ile osób należy do każdej grupy,
- przekazuje grupy do Foxcons i pobiera dane do sprawdzenia.

Wolontariusz nie widzi w systemie, do których grup dostępu należy.

## Pytania otwarte

- TODO(pytanie): kto zarządza grupami dostępu – organizator czy administrator? W wersji 1 robi to tylko administrator wydarzenia, choć strona leży w folderze „Organizator”.
- TODO(pytanie): w słowniku pojęcie nazywa się „Grupa dostępu”, a w interfejsie wersji 1 „Karta dostępu”. Która nazwa ma być w interfejsie?
- TODO(pytanie): czy system ma przekazywać grupy do Foxcons sam po każdej zmianie składu? W wersji 1 przekazanie jest tylko ręczne, więc osoba przyjęta do działu po przekazaniu nie ma karty, dopóki ktoś nie przekaże grup ponownie.
- TODO(pytanie): czy wolontariusz ma widzieć swoje grupy dostępu, np. w profilu? W wersji 1 nie widzi.
- TODO(pytanie): czy organizator działu, który nie jest jego członkiem, ma należeć do grup tego działu? W wersji 1 nie należy – liczy się tylko członkostwo.
- TODO(pytanie): co z osobami bez identyfikatora Foxcons – czy zarządzający ma widzieć ich listę? W wersji 1 widzi tylko liczbę pominiętych osób.
- TODO(pytanie): czy zarządzający ma widzieć listę osób w grupie? W wersji 1 widzi tylko ich liczbę.
- TODO(pytanie): czy strefy wydarzenia mają być opisane w Volunteer Nexus? W wersji 1 system ich nie zna; zna tylko nazwę i identyfikator grupy.
