# Dziennik komentarzy

Komentarze z Remark42 przeniesione do dokumentacji (skill `analyse-comments`). Oryginalna treść zostaje tu po usunięciu komentarza.

## 2026-12-09

### /system/wolontariusz/umowy-i-dokumenty — gdz, 2026-12-09 09:48

> 1. Tak, osoba powinna widzieć dokumenty, które nie są umową - teraz zaświadczenia o wolontariacie dodajemy jako umowy podpisane przez kogoś innego, bez udziału tej osoby
> 2. Zgoda rodo nie musi być nigdzie pokazywana - skoro ktoś jest na srtonie to musiał zgodzić się na rodo
> 3. Może pokazuwać obierzeczy
> 4. Nie może poprawiać pliku - musi ją organizator wycofwać
> 5. Nie może, ale powinna móc prosić o jakiś rodzaj dokumentu - typu prośba o zaświadczenie lub o jakieś coś innego
> 6. Tak, musi widzieć, to naturalne że nie można podpisać czegoś czego nie widzi się
> 7. Utwórz nową kartegorię w zakładce Wolontariusz - niepełnoletni wolontariusz. Zapisz tam, że aktualnie nie przewidujemy możliwości używania wolo systemy dla osób -18
> 8. Tak, powinno być taka możliwośc automatyczna - punkt 5

Doprecyzowane z użytkownikiem: (2) zgoda RODO znika tylko z widoków wolontariusza, lista wolontariuszy organizatora ją zachowuje; (4) organizator cofa podpis i usuwa plik, umowa wraca do „Oczekuje na podpis”; (5, 8) „automatyczna” = system generuje dokument od razu, bez organizatora.

- Zmiany: `docs/system/wolontariusz/umowy-i-dokumenty.md` (8 pytań otwartych rozstrzygniętych: dokumenty bez umowy, brak zgody RODO, data wygaśnięcia i weryfikacja w tabeli, cofnięcie podpisu przez organizatora, prośba o dokument, dane osoby przy cudzej umowie, odnośnik do niepełnoletnich), `docs/system/dokumenty/generowanie-dokumentow.md` (sekcja „Prośba osoby o dokument” + 3 nowe TODO), `docs/system/dokumenty/podpisywanie-i-weryfikacja.md` (sekcja „Cofnięcie podpisu”, wiersz w tabeli 4, dane osoby przy cudzej umowie, TODO o osobie bez konta bez przykładu z rodzicem), `docs/system/rodo/zgoda-rodo.md` i `docs/system/wolontariusz/profil.md` (zgoda RODO niewidoczna dla osoby, usunięta z listy kontrolnej i profilu), nowa kategoria `docs/system/wolontariusz/niepelnoletni-wolontariusz/`
- Status: usunięty

### /system/wolontariusz/moje-zmiany — gdz, 2026-12-09 11:19

> 1. Dajmy na start export do kalendarza - jednorazowy plik. Nazwe zmiany, czas, lokalizacje, stanowisko, opis potencjalny
> 2. Może sobie dodać dowolne minuty powiadomień, ile chce tych powiadomień
> 3. Generalnie fajnie byłoby system, gdy jest po terminie samodzielnego wypisywania lub zmiana nadana przez operatora, to wtedy powinien operator dostać pytanie do akceptacji "czy możę zrezygnować". Dodałbym też moduł zamiany zmiany z innym wolontariuszem
> 4. Tak powinna, dodaj najlepiej powiadomienia tylko w aplikacji jako nowy rodzaj powiadomień (uzupełnij zakładkę o powiadomieniań)
> 5. Nie może być zrzygnowana w trakcie zmiany - tyko przez operatora lub po akceptacji
> 6. Zależnie od uprawnień wolontariusza + global switch na moduł
> 7. Powinien dostać powiadomienie w aplikacji, nie na sposobie kontaktu
> 8. Może widzieć w sumie

Doprecyzowane z użytkownikiem: (4, 7) powiadomienie w systemie trafia tylko do skrzynki powiadomień, bez powiadomienia na urządzenie.

- Zmiany: `docs/system/wolontariusz/moje-zmiany.md` (8 pytań rozstrzygniętych: eksport jako jednorazowy plik z treścią wpisu, dowolne przypomnienia, rezygnacja i prośba o rezygnację, potwierdzenie zapisu w systemie, widoczność planu wg modułu i uprawnień, suma godzin; 4 nowe TODO), nowa strona `docs/system/zmiany/rezygnacja-i-zamiana.md` (zasady rezygnacji, diagram, zamiana zmiany; 8 TODO), `docs/system/zmiany/definicje.md` (założenie o rezygnacji), `docs/system/powiadomienia/rodzaje-powiadomien.md` (sekcja „Powiadomienia w systemie”, nowe rodzaje dla zmian, przypomnienia; 3 TODO), `docs/system/powiadomienia/kanaly-i-ustawienia.md` (droga powiadomienia w systemie na rys. 1, skrzynka), `docs/system/administrator/ustawienia-wydarzenia.md` (termin samodzielnego wypisania, moduł planu zmian), `docs/system/administrator/uprawnienia-i-role.md` (prośby o rezygnację w „zarządzaniu zmianami działu”; TODO o uprawnieniu do widoku planu), `docs/system/wolontariusz/sposoby-kontaktu.md` (przypomnienia), `docs/system/slownik.md` i `styl/pojecia-w-kodzie.md` (nowe pojęcia: rezygnacja z przydziału, prośba o rezygnację, zamiana zmiany, powiadomienie w systemie; zmienione przypomnienie o zmianie)
- Status: usunięty

### /system/wolontariusz/benefity-i-karta-godzin — gdz, 2026-12-09 11:29

> 1. Gdy włączona jest karta godzin i deklaracje godzinowe na podstawie benefitów, to tak
> 2. Powinna być taka opcja
> 3. Jeżeli administrator o to poprosi
> 4. Może poprawić
> 5. Nie ma potrzeby
> 6. Tak powinno dostać
> 7. Nie powinna

Doprecyzowane z użytkownikiem: (3) to ustawienie wydarzenia – powiadomienie wymienia zmiany, gdy administrator to włączy; (6) odpowiedź nie pasowała do pytania – osoba z wyłączonym dostępem albo nieaktywnym kontem widzi tylko informację o braku dostępu.

- Zmiany: `docs/system/wolontariusz/benefity-i-karta-godzin.md` (7 pytań rozstrzygniętych: godziny zaplanowane w karcie godzin, zgłoszenie poprawki, szczegóły w powiadomieniu wg ustawienia, poprawa deklaracji poza aplikacją, brak historii benefitów, informacja o braku dostępu, niewidoczne benefity bez spełnionych warunków; 3 nowe TODO), `docs/system/benefity/karta-godzin.md` (sekcja „Zgłoszenie poprawki”, poprawa deklaracji w benefitach; TODO o przepracowanych godzinach zastąpione 4 nowymi), `docs/system/administrator/ustawienia-wydarzenia.md` (ustawienie szczegółów w powiadomieniu o zmianie benefitów), `docs/system/powiadomienia/rodzaje-powiadomien.md` (benefity)
- Status: usunięty
