---
sidebar_position: 3
title: Stanowisko rejestracji
---

# Stanowisko rejestracji

:::warning[Szkic]
Szkic zebrany z ustaleń ze strony „Słownik pojęć” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Stanowisko rejestracji to lokalna aplikacja na komputerze przy rejestracji wydarzenia, na której obsługa generuje, drukuje i przyjmuje podpisane umowy. Ta strona opisuje, co obsługa robi na stanowisku i jakie zasady obowiązują umowy podpisywane na miejscu.

## Założenia

- Stanowisko służy do jednego celu: wolontariusz, który przyjechał bez podpisanej umowy, podpisuje ją na papierze przy rejestracji.
- Stanowisko działa dla jednego wydarzenia i wyszukuje tylko jego uczestników.
- Umowa ze stanowiska jest zwykłą umową w systemie. Wolontariusz widzi ją u siebie, a organizatorzy na swoich listach.
- Obsługa wybiera tylko spośród szablonów dokumentów i współpodpisujących ustawionych dla stanowiska.
- Umowy nie da się wygenerować, dopóki brakuje danych, które szablon drukuje. Brakujące dane obsługa uzupełnia na miejscu, a system zapisuje je w profilu osoby.
- Wgranie skanu podpisanej umowy kończy sprawę jednym krokiem: umowa jest podpisana przez wszystkich i zweryfikowana.
- Stanowisko nie przechowuje danych na komputerze. Wszystko zapisuje system.

## Jak działa stanowisko

Stanowisko jest osobnym programem uruchamianym na komputerze przy rejestracji. Otwiera się w przeglądarce tego komputera i nie jest dostępne z innych urządzeń. Z systemem łączy się kluczem API (zob. [Klucze API](../administrator/klucze-api.md)); obsługa się nie loguje.

Ustawienia stanowiska przedstawia tabela 1.

| Ustawienie | Co oznacza |
| --- | --- |
| Adres systemu i klucz API | Połączenie z systemem; klucz należy do konta z uprawnieniami administratora |
| Wydarzenie | Wydarzenie, którego uczestników obsługa wyszukuje |
| Szablony dokumentów | Jedyne szablony, z których obsługa może wygenerować umowę; każdy z datą wygaśnięcia albo bez niej |
| Współpodpisujący | Osoby, spośród których obsługa wybiera jedną do podpisania umowy ze strony organizacji |

*Tabela 1. Ustawienia stanowiska rejestracji*

Szablon bez daty wygaśnięcia daje umowę na czas nieokreślony. Szablon z datą daje umowę ważną do tego dnia; obsługa może zmienić datę przed wygenerowaniem.

## Przebieg obsługi wolontariusza

1. Obsługa wyszukuje wolontariusza wśród uczestników wydarzenia.
2. Stanowisko pokazuje kartę osoby: zdjęcie profilowe, identyfikator Foxcons, adres e-mail i kontakt na Telegramie.
3. Stanowisko pokazuje dokumenty osoby w tym wydarzeniu. Każdy można pobrać.
4. Obsługa wybiera szablon i współpodpisującego.
5. Stanowisko pokazuje dane, które szablon drukuje o osobie. Brakujące dane obsługa wpisuje na miejscu.
6. Obsługa sprawdza podgląd i generuje umowę.
7. Obsługa drukuje umowę. Wolontariusz i współpodpisujący podpisują ją na papierze.
8. Obsługa wgrywa skan podpisanej umowy. System oznacza umowę jako podpisaną i zweryfikowaną.

Przebieg przedstawia rysunek 1.

```mermaid
flowchart TD
    A[Wyszukanie wolontariusza] --> B{Ma już niepodpisaną umowę?}
    B -- tak --> G[Wgranie skanu]
    B -- nie --> C[Wybór szablonu i współpodpisującego]
    C --> D{Dane kompletne?}
    D -- nie --> E[Uzupełnienie danych w profilu]
    E --> D
    D -- tak --> F[Podgląd, wygenerowanie i wydruk]
    F --> G
    G --> H[Umowa podpisana i zweryfikowana]
```

*Rys. 1. Obsługa wolontariusza na stanowisku rejestracji*

## Dane do umowy

System sam ustala na podstawie szablonu, jakich danych osoby umowa potrzebuje (zob. [Szablony dokumentów](../dokumenty/szablony-dokumentow.md)). Stanowisko pokazuje je obsłudze i oznacza brakujące. Podgląd i generowanie są zablokowane, dopóki czegoś brakuje.

Dane wpisane na stanowisku trafiają do profilu osoby, tak jakby wpisał je organizator (zob. [Profil wolontariusza](../wolontariusz/profil.md)). Zostają tam po wydarzeniu.

## Generowanie i druk

Umowę generuje system, na tych samych zasadach co każdy dokument z szablonu (zob. [Generowanie dokumentów](../dokumenty/generowanie-dokumentow.md)). Zasady na stanowisku:

- ponowne wygenerowanie dla tej samej osoby i tego samego szablonu nie tworzy drugiej umowy – system używa tej samej, niepodpisanej,
- obsługa drukuje umowę na wybranej drukarce albo pobiera ją jako plik,
- po wygenerowaniu osoba i współpodpisujący dostają zwykłe powiadomienie z prośbą o podpis.

## Przyjęcie podpisanej umowy

Obsługa wgrywa skan albo zdjęcie podpisanej umowy. Skan można wgrać także do niepodpisanej umowy, która powstała wcześniej, poza stanowiskiem. System w jednym kroku:

- dołącza skan do umowy,
- oznacza jako podpisanych wszystkich, którzy jeszcze nie podpisali,
- oznacza umowę jako podpisaną i zweryfikowaną,
- wysyła powiadomienia o podpisaniu,
- od razu przekazuje do Foxcons, że osoba ma podpisaną umowę, gdy wydarzenie ma włączoną taką wymianę (zob. [Foxcons](../integracje-zewnetrzne/foxcons.md)).

System odmawia, gdy umowa jest już podpisana albo gdy któryś z podpisujących ją odrzucił. Podpisywanie i weryfikację poza stanowiskiem opisuje strona [Podpisywanie i weryfikacja umów](../dokumenty/podpisywanie-i-weryfikacja.md).

## Pytania otwarte

- TODO(pytanie): czy stanowisko ma zostać osobnym programem na komputerze, czy stać się częścią systemu dostępną po zalogowaniu? W wersji 1 to osobny program dla systemu Windows.
- TODO(pytanie): czy obsługa stanowiska ma się logować własnym kontem? W wersji 1 wszystkie czynności wykonuje jedno konto, do którego należy klucz, więc dziennik audytu nie pokazuje, kto obsłużył wolontariusza.
- TODO(pytanie): jakie uprawnienia ma mieć stanowisko? W wersji 1 klucz należy do konta z uprawnieniami administratora całego systemu, choć stanowisko używa tylko wyszukiwania osób, ich danych i umów.
- TODO(pytanie): czy wgranie skanu ma od razu weryfikować umowę, czy weryfikacja ma zostać osobnym krokiem organizatora? W wersji 1 obsługa stanowiska podpisuje i weryfikuje jednym krokiem, bez drugiej osoby.
- TODO(pytanie): czy system ma wysyłać prośbę o podpis, skoro umowa jest podpisywana od razu na papierze? W wersji 1 wysyła ją przy wygenerowaniu, a chwilę później powiadomienie o podpisaniu.
- TODO(pytanie): kto i gdzie ustawia szablony i współpodpisujących stanowiska? W wersji 1 są wpisane w pliku ustawień na komputerze, poza systemem.
- TODO(pytanie): czy stanowisko ma obsługiwać także inne sprawy przy rejestracji, np. wydanie identyfikatora albo przyjazd osoby? W wersji 1 obsługuje tylko umowy.
- TODO(pytanie): interfejs stanowiska w wersji 1 nazywa umowę „zgodą”. Czy chodzi o to samo pojęcie co „Umowa” w słowniku? Ta strona używa pojęcia „Umowa”.
