---
sidebar_position: 4
title: Podpisywanie i weryfikacja umów
---

# Podpisywanie i weryfikacja umów

:::warning[Szkic]
Szkic zebrany z ustaleń ze stron „Założenia systemu” oraz „Rodzaje powiadomień” i uzupełniony na podstawie działania wersji 1. Miejsca wymagające decyzji zebrano w sekcji „Pytania otwarte”.
:::

Umowa to umowa wolontariacka albo inny dokument, który osoba podpisuje. Ta strona opisuje stany umowy, sposoby podpisywania, kolejność podpisujących oraz to, kiedy umowa jest zweryfikowana i kiedy wygasa.

## Założenia

- Umowa należy do jednej osoby. Może dotyczyć jednego wydarzenia albo żadnego.
- Przy każdej umowie system pokazuje, kto ją podpisał, czy została zweryfikowana i kiedy wygasa.
- Umowa ma jeden rodzaj podpisu. Od niego zależy, jak podpisujący potwierdza podpis.
- Umowę podpisuje sama osoba albo kilku podpisujących w ustalonej kolejności.
- Podpisujący może umowę podpisać, odrzucić albo odesłać poprzedniemu podpisującemu do poprawy.
- Umowa jest podpisana, gdy podpisali ją wszyscy podpisujący. Odrzucenie przez jednego zatrzymuje umowę dla wszystkich.
- Każdy przesłany plik system zachowuje jako kolejną wersję umowy.
- Umowa z datą wygaśnięcia wygasa sama. Umowa bez tej daty jest umową na czas nieokreślony.
- Podpisanej umowy nie da się usunąć.
- Powiadomień o umowach osoba nie może wyłączyć.

## Stany umowy

Stany umowy przedstawia rysunek 1.

```mermaid
stateDiagram-v2
    state "Oczekuje na podpis" as Oczekuje
    [*] --> Szkic: powstaje umowa
    Szkic --> Oczekuje: prośba o podpis
    Oczekuje --> Oczekuje: odesłanie do poprawy
    Oczekuje --> Podpisana: podpisali wszyscy
    Oczekuje --> Odrzucona: podpisujący odrzuca umowę
    Podpisana --> Wygasła: mija data wygaśnięcia
    [*] --> Podpisana: dodanie umowy podpisanej poza systemem
```

*Rys. 1. Stany umowy*

Znaczenie stanów przedstawia tabela 1.

| Stan | Znaczenie |
| --- | --- |
| Szkic | Umowa istnieje, ale nikt nie dostał jeszcze prośby o podpis |
| Oczekuje na podpis | Prośba o podpis została wysłana; co najmniej jeden podpisujący jeszcze nie podpisał |
| Podpisana | Podpisali wszyscy podpisujący |
| Odrzucona | Jeden z podpisujących odrzucił umowę |
| Wygasła | Umowa była podpisana, a jej data wygaśnięcia minęła |

*Tabela 1. Stany umowy*

## Rodzaje podpisu

Rodzaj podpisu wybiera osoba, która tworzy umowę. Rodzaje przedstawia tabela 2.

| Rodzaj podpisu | Jak podpisujący potwierdza podpis |
| --- | --- |
| Wyrażenie zgody | Czyta umowę w systemie i potwierdza ją jednym kliknięciem |
| Podpis fizyczny (odręczny) | Podpisuje wydruk i przesyła skan albo podpisuje na miejscu, a skan przesyła obsługa |
| Podpis kwalifikowany | Podpisuje plik poza systemem i przesyła podpisany plik |
| Profil Zaufany | Podpisuje plik poza systemem i przesyła podpisany plik |
| Inny | Przesyła plik potwierdzający podpis |

*Tabela 2. Rodzaje podpisu*

Rozszerzenia plików, które wolno przesłać jako podpisaną umowę, ustala administrator (zob. [Ustawienia systemowe](../administrator/ustawienia-systemowe.md)). Przed przesłaniem pliku system prosi podpisującego o potwierdzenie, bo przesłanego pliku podpisujący nie cofnie sam (zob. sekcję „Cofnięcie podpisu”).

## Prośba o podpis

Prośba o podpis przenosi umowę ze stanu „Szkic” do stanu „Oczekuje na podpis” i wysyła powiadomienie. Powstaje na trzy sposoby:

- system wysyła ją sam, gdy dokument umowy jest gotowy (zob. [Generowanie dokumentów](generowanie-dokumentow.md)),
- wysyła ją organizator działu osoby albo administrator,
- organizator albo administrator wysyła ją wielu osobom naraz – system tworzy wtedy każdej z nich umowę wybranego typu.

Ponowna prośba o podpis dla umowy, która już oczekuje, jest przypomnieniem. Przypomnienie wysyła człowiek; system nie przypomina sam.

Powiadomienie dostaje osoba, której dotyczy umowa, o ile sama ją podpisuje, oraz podpisujący, na którego przypada kolej.

## Kolejka podpisów

Umowa może mieć kilku podpisujących, np. wolontariusza i przedstawiciela organizacji. Każdy podpisujący ma miejsce w kolejce i rolę w umowie.

- Wolontariusz podpisuje pierwszy, a dodatkowi podpisujący po nim, w ustalonej kolejności.
- Podpisujący nie może podpisać ani odrzucić umowy, dopóki nie podpisali wszyscy przed nim.
- Podpisujący na tym samym miejscu w kolejce podpisują niezależnie od siebie.
- Gdy podpisujący podpisze, system powiadamia następnego, że nadeszła jego kolej.
- Dokument może dotyczyć osoby, która sama go nie podpisuje – podpisują go wtedy tylko dodatkowi podpisujący.

Podpisujący widzi umowę, pod którą ma się podpisać, także wtedy, gdy dotyczy ona innej osoby: jej treść i dane osoby, której dotyczy.

Organizator działu osoby i administrator mogą odnotować podpis w imieniu podpisującego, np. gdy dostali od niego podpisany egzemplarz.

Umowa bez kolejki ma jednego podpisującego: osobę, której dotyczy.

## Odrzucenie i odesłanie do poprawy

Podpisujący, na którego przypada kolej, ma dwie możliwości poza podpisem:

- odrzucenie umowy – umowa przechodzi w stan „Odrzucona” i zatrzymuje się dla wszystkich; powiadomienie dostają osoba, której dotyczy umowa, ten, kto prosił o podpis, i wszyscy podpisujący,
- odesłanie do poprawy – umowa wraca do poprzedniego podpisującego i pozostaje w stanie „Oczekuje na podpis”.

W obu przypadkach podpisujący może podać powód. Odbiorcy widzą powód i to, kto odrzucił albo odesłał umowę.

Odesłanie do poprawy cofa podpis poprzedniego podpisującego i usuwa plik, który przesłał. Umowa wraca do postaci sprzed jego podpisu. Poprzedni podpisujący dostaje powiadomienie i podpisuje ponownie. Pierwszy podpisujący nie ma komu odesłać umowy – może ją tylko odrzucić.

## Cofnięcie podpisu

Cofnięcie podpisu to odesłanie do poprawy, które wykonuje organizator, a nie kolejny podpisujący. Obowiązują te same zasady: system cofa podpis i usuwa przesłany plik, umowa wraca do postaci sprzed tego podpisu i do stanu „Oczekuje na podpis”, a podpisujący dostaje powiadomienie i podpisuje ponownie.

Podpisujący nie poprawia sam przesłanego pliku i nie cofa swojego podpisu. Przykładowo, osoba przesłała przez pomyłkę skan innego dokumentu. Prosi organizatora o cofnięcie podpisu, a potem przesyła właściwy skan.

## Podpis na papierze

Gdy wszyscy podpisali wydruk, administrator przesyła jeden skan i system oznacza wszystkich pozostałych podpisujących jako podpisanych, bez względu na kolejność. Tak działa też stanowisko rejestracji na wydarzeniu (zob. [Stanowisko rejestracji](../na-wydarzeniu/stanowisko-rejestracji.md)). System odmawia, gdy umowa jest już podpisana albo gdy podpisujący ją odrzucił.

Organizator działu osoby i administrator mogą też:

- oznaczyć umowę jako podpisaną bez pliku, także wiele umów naraz,
- dodać osobie umowę podpisaną poza systemem: podają typ, rodzaj podpisu, datę podpisania, a opcjonalnie datę wygaśnięcia, skan i grupy umów; osoba może dostać o tym powiadomienie.

## Weryfikacja

Umowa zweryfikowana to umowa, której podpis organizacja uznała za prawidłowy. To, kiedy umowa jest zweryfikowana, przedstawia tabela 3.

| Jak umowa została podpisana | Zweryfikowana |
| --- | --- |
| Osoba potwierdziła umowę kliknięciem | Tak, od razu |
| Podpisali wszyscy podpisujący z kolejki | Tak, od razu |
| Administrator przesłał skan podpisany przez wszystkich | Tak, od razu |
| Organizator albo administrator oznaczył umowę jako podpisaną albo dodał umowę podpisaną poza systemem | Tak, od razu |
| Osoba sama przesłała podpisany plik do umowy bez kolejki podpisów | Nie – plik musi sprawdzić organizator albo administrator |

*Tabela 3. Kiedy umowa jest zweryfikowana*

## Wygaśnięcie

Umowa może mieć datę wygaśnięcia. Gdy data minie, podpisana umowa przechodzi w stan „Wygasła” i przestaje obejmować osobę w grupach umów (zob. [Grupy umów](grupy-umow.md)). Umowa bez daty wygaśnięcia jest umową na czas nieokreślony.

## Pliki i wersje

Treścią umowy jest wygenerowany dokument, a po podpisaniu – przesłany plik. Każdy przesłany plik system zachowuje jako wersję: z datą, osobą, która go przesłała, i podpisującym, którego dotyczy. Umowa pokazuje zawsze najnowszy plik, a poprzednie wersje i dokument pierwotny da się pobrać osobno.

Pliki umów widzą tylko: osoba, której dotyczy umowa, jej podpisujący, organizatorzy działów osoby i administrator.

## Usuwanie

Administrator usuwa umowę tylko wtedy, gdy nigdy nie stała się ważna: jest szkicem, oczekuje na podpis albo została odrzucona, i nie podpisał jej jeszcze żaden podpisujący. Razem z umową system usuwa jej wygenerowane dokumenty i przesłane pliki. Umowy podpisanej, wygasłej ani podpisanej przez część podpisujących usunąć się nie da.

## Kto co robi

Czynności i role przedstawia tabela 4.

| Czynność | Kto |
| --- | --- |
| Podpisanie, odrzucenie, odesłanie do poprawy | Podpisujący, na którego przypada kolej |
| Prośba o podpis i przypomnienie | Organizator działu osoby, administrator |
| Oznaczenie jako podpisanej, dodanie umowy podpisanej poza systemem, zmiana danych umowy | Organizator działu osoby, administrator |
| Pobranie plików wielu umów naraz | Organizator działu osoby, administrator |
| Cofnięcie podpisu | Organizator działu osoby, administrator |
| Przesłanie skanu podpisanego przez wszystkich | Administrator |
| Usunięcie niepodpisanej umowy | Administrator |

*Tabela 4. Kto wykonuje czynności na umowie*

Podpisanie, odrzucenie, odesłanie, cofnięcie podpisu, prośbę o podpis, wygaśnięcie i usunięcie system zapisuje w dzienniku audytu (zob. [Dziennik audytu](../administrator/dziennik-audytu.md)).

## Powiadomienia

System wysyła powiadomienia o prośbie o podpis, przypomnieniu, kolei na podpis, podpisaniu umowy przez wszystkich, odrzuceniu, odesłaniu do poprawy i cofnięciu podpisu oraz dodaniu umowy. Osoba nie może ich wyłączyć (zob. [Rodzaje powiadomień](../powiadomienia/rodzaje-powiadomien.md)).

To, co widzi i robi wolontariusz, opisuje strona [Umowy i dokumenty](../wolontariusz/umowy-i-dokumenty.md).

## Pytania otwarte

- TODO(pytanie): kto i jak weryfikuje umowę? W wersji 1 nie ma osobnej czynności weryfikacji: umowa staje się zweryfikowana sama przy większości sposobów podpisania, a pliku przesłanego samodzielnie przez osobę nikt nie może zatwierdzić w interfejsie.
- TODO(pytanie): czy umowa niezweryfikowana ma obejmować osobę w grupie umów i zaliczać krok listy kontrolnej? W wersji 1 obejmuje i zalicza – weryfikacja niczego nie zmienia.
- TODO(pytanie): czy organizator ma móc oznaczyć umowę jako podpisaną bez pliku? W wersji 1 może, a taka umowa jest od razu zweryfikowana.
- TODO(pytanie): czy system ma sam oznaczać umowy jako wygasłe i uprzedzać osobę przed wygaśnięciem? W wersji 1 wygaśnięcie wymaga ręcznego uruchomienia przez administratora technicznego, a powiadomienia o nim nie ma.
- TODO(pytanie): co wolno zrobić z umową odrzuconą – wznowić ją czy wygenerować nową? W wersji 1 ponowna prośba o podpis przenosi do stanu „Oczekuje na podpis” każdą umowę, także odrzuconą i podpisaną.
- TODO(pytanie): czy podpisaną umowę da się unieważnić albo rozwiązać przed datą wygaśnięcia? W wersji 1 nie ma takiej czynności.
- TODO(pytanie): czy podpisującym może być osoba bez konta? Osoby niepełnoletnie nie korzystają z systemu, więc nie dotyczy to ich opiekunów (zob. [Niepełnoletni wolontariusz](../wolontariusz/niepelnoletni-wolontariusz/niepelnoletni-wolontariusz.md)). W wersji 1 taką osobę da się tylko odnotować z imienia i adresu e-mail; sama nie podpisze, a podpis odnotowuje za nią organizator albo administrator.
- TODO(pytanie): czy organizator ma móc podpisać umowę w imieniu dowolnego podpisującego? W wersji 1 może, jeśli zarządza osobą, której dotyczy umowa.
- TODO(pytanie): czy system ma przypominać o niepodpisanej umowie sam, np. po kilku dniach? W wersji 1 przypomnienie wysyła tylko człowiek.
