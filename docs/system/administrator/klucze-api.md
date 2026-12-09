---
sidebar_position: 5
title: Klucze API
---

# Klucze API

:::warning[Szkic]
Szkic napisany na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Klucz API to sekret, którym urządzenie lub integracja łączy się z systemem zamiast logowania użytkownika. Ta strona opisuje, jak administrator tworzy klucze, jak je wymienia i wyłącza oraz co klucz pozwala zrobić.

## Założenia

- Klucz służy urządzeniom i integracjom, nie ludziom. Osoba loguje się kodem logowania albo przez dostawcę logowania.
- Klucz jest przypisany do jednego konta i działa w jego imieniu: pozwala na to samo, na co pozwalają uprawnienia tego konta.
- Klucze tworzy, wymienia, wyłącza i usuwa tylko administrator.
- System pokazuje wartość klucza tylko raz, zaraz po utworzeniu albo wymianie. Później nie da się jej odczytać.
- System nie przechowuje wartości klucza, tylko jej skrót. Zgubiony klucz trzeba wymienić.
- Wyłączony klucz przestaje działać od razu.
- Klucz przestaje działać także wtedy, gdy konto, do którego jest przypisany, staje się nieaktywne.
- Klucz ekranu Conops jest osobnym rodzajem klucza: pozwala tylko wyświetlać ten jeden ekran.

## Co zawiera klucz

Dane klucza przedstawia tabela 1.

| Dane | Opis |
| --- | --- |
| Konto | Konto, w którego imieniu klucz działa |
| Nazwa | Nazwa nadana przez administratora, np. nazwa integracji; konto nie może mieć dwóch kluczy o tej samej nazwie |
| Początek klucza | Kilkanaście pierwszych znaków wartości; pozwala rozpoznać klucz bez ujawniania go |
| Stan | Aktywny albo wyłączony |
| Uwagi | Dowolny opis, np. gdzie klucz jest używany |
| Kto i kiedy utworzył | Administrator, który utworzył klucz, i data utworzenia |
| Ostatnia wymiana | Data ostatniej wymiany wartości |
| Ostatnie użycie | Data i adres sieciowy ostatniego użycia |

*Tabela 1. Dane klucza API*

## Utworzenie klucza

1. Administrator wybiera konto, w którego imieniu klucz ma działać, i nadaje kluczowi nazwę.
2. Administrator wybiera, czy system ma wylosować wartość klucza, czy wpisuje ją sam. Wartość wpisana ręcznie musi mieć co najmniej 20 znaków.
3. System pokazuje wartość klucza jeden raz. Administrator przekazuje ją osobie, która ustawia urządzenie lub integrację.
4. Od tej chwili system pokazuje tylko początek klucza.

Zalecane jest, żeby każda integracja miała własne konto z uprawnieniami ograniczonymi do tego, czego potrzebuje, a nie korzystała z konta administratora.

## Wymiana i wyłączenie

Administrator może w każdej chwili:

- wymienić klucz – system nadaje nową wartość i pokazuje ją jeden raz; stara wartość przestaje działać od razu,
- wyłączyć klucz – klucz przestaje działać, ale zostaje na liście i można go włączyć ponownie,
- włączyć wyłączony klucz,
- usunąć klucz – klucz znika razem z informacją o użyciu.

Usunięcie konta usuwa wszystkie jego klucze. Każdą z tych czynności system zapisuje w [dzienniku audytu](dziennik-audytu.md), bez wartości klucza.

Stany klucza przedstawia rysunek 1.

```mermaid
stateDiagram-v2
    [*] --> Aktywny: administrator tworzy
    Aktywny --> Aktywny: administrator wymienia wartość
    Aktywny --> Wyłączony: administrator wyłącza
    Wyłączony --> Aktywny: administrator włącza
    Aktywny --> [*]: administrator usuwa
    Wyłączony --> [*]: administrator usuwa
```

*Rys. 1. Stany klucza API*

## Użycie klucza

Urządzenie lub integracja podaje klucz przy każdym połączeniu z systemem. System sprawdza, czy klucz istnieje, czy jest aktywny i czy konto, do którego jest przypisany, jest aktywne. Gdy którykolwiek warunek nie jest spełniony, system odmawia.

System zapisuje przy kluczu datę i adres sieciowy ostatniego użycia. Administrator widzi dzięki temu, które klucze są używane, a które można usunąć.

## Klucz ekranu Conops

Ekran Conops działa na osobnym urządzeniu, przy którym nikt się nie loguje. System tworzy dla każdego takiego ekranu własny klucz, zawarty w odnośniku do ekranu. Klucz ekranu różni się od zwykłego klucza:

- pozwala tylko wyświetlać ten jeden ekran i przyjmować na nim zameldowania na zmianę,
- nie pozwala na nic innego, nawet jeśli ekran utworzył administrator,
- tworzy go i wymienia osoba, która zarządza ekranami Conops, a nie administrator,
- wyłączenie albo usunięcie ekranu wyłącza jego klucz,
- ma własny limit liczby połączeń na minutę, osobny dla każdego ekranu.

Ekrany opisuje strona [Ekran Conops](../na-wydarzeniu/ekran-conops.md).

## Pytania otwarte

- TODO(pytanie): czy klucz ma mieć własny, węższy zakres uprawnień, np. tylko odczyt albo tylko jedno wydarzenie? W wersji 1 zwykły klucz pozwala na wszystko, na co pozwala konto, do którego jest przypisany; klucz przypisany do konta administratora daje pełny dostęp do systemu.
- TODO(pytanie): czy klucz ma mieć termin ważności? W wersji 1 klucz działa bez końca, dopóki administrator go nie wyłączy albo nie usunie.
- TODO(pytanie): czy integracje mają mieć osobny rodzaj konta, którego nie widać na liście wolontariuszy? W wersji 1 klucz przypisuje się do zwykłego konta osoby.
- TODO(pytanie): które integracje mają korzystać z kluczy API? W wersji 1 korzystają z nich ekrany Conops; innych stałych zastosowań system nie ma.
- TODO(pytanie): czy klucze mają być zarządzane w tym samym miejscu co pozostałe ustawienia systemowe? W wersji 1 administrator zarządza nimi w osobnym narzędziu technicznym.
- TODO(pytanie): czy administrator ma móc wpisać własną wartość klucza? W wersji 1 może, o ile ma ona co najmniej 20 znaków; bezpieczniej jest, gdy wartość zawsze losuje system.
- TODO(pytanie): czy zwykłe klucze mają mieć limit liczby połączeń? W wersji 1 limit mają tylko klucze ekranów Conops.
- TODO(pytanie): czy system ma ostrzegać o kluczach, których od dawna nikt nie używa? W wersji 1 pokazuje tylko datę ostatniego użycia.
