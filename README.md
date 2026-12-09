# Volunteer Nexus — dokumentacja

Dokumentacja techniczna i użytkowa systemu Volunteer Nexus, budowana w Docusaurusie. Repozytorium jest podmodułem repozytorium `volunteer-crm` i leży w nim w folderze `doc-writer/`.

## Uruchomienie

Najpierw skopiuj `.env.example` do `.env` i ustaw `REMARK42_SECRET` i `REMARK42_ADMIN_PASSWD` (wymagane przez komentarze) oraz `DOCS_AUTH_USER` i `DOCS_AUTH_PASSWD` (login i hasło do strony).

Strona na produkcji wymaga logowania (HTTP basic auth, jeden login dla wszystkich czytelników). Podgląd na żywo logowania nie ma, więc portu 3100 nie wystawiaj na zewnątrz. Hasło idzie otwartym tekstem: poza siecią lokalną potrzebny jest HTTPS przed kontenerem.

Produkcja: gotowa strona w kontenerze (nginx, port 3200), z komentarzami:

```bash
docker compose up --build -d
```

Port zmienia zmienna `DOCS_PORT`. Kontener serwuje zbudowaną stronę, więc po zmianie treści trzeba uruchomić polecenie ponownie.

Podgląd na żywo podczas pisania (port 3100, odświeża się po zapisie pliku, z komentarzami):

```bash
docker compose --profile dev up docs-dev
```

Kontener montuje ten folder z dysku. Pierwsze uruchomienie instaluje pakiety do osobnego wolumenu i trwa dłużej. Bez Dockera działa też `npm install && npm start`, ale komentarze ładują się tam tylko wtedy, gdy Remark42 słucha pod `REMARK42_PROXY` (domyślnie `http://localhost:8080`).

## Komentarze

Anonimowe komentarze (Remark42) pod każdą stroną, pod adresem `/comments/` na tym samym adresie co strona: na produkcji przekazuje je nginx, w podglądzie na żywo serwer deweloperski. Oba korzystają z tego samego Remark42 i tych samych wątków.

- Wątek należy do adresu strony (`DOCS_PUBLIC_URL` + ścieżka). Strona przeniesiona albo przemianowana traci wątek; przenosi się go w panelu admina Remark42.
- Każdy, kto zna login do strony, może komentować pod dowolnym imieniem. Komentarze nie mają osobnego logowania.
- Wszystkie komentarze leżą w wolumenie Dockera `remark42-data`: trzeba go objąć kopiami zapasowymi.
- Polecenie „analyse comments” dla AI: przenosi komentarze do dokumentacji, zapisuje je w `COMMENTS_LOG.md` i usuwa obsłużone. Usuwanie wymaga `REMARK42_ADMIN_PASSWD` w `.env`.

Eksport, czyszczenie i import komentarzy (wymaga `REMARK42_ADMIN_PASSWD` w `.env`):

```bash
npm run comments -- export [plik]   # wszystkie komentarze do JSON, domyślnie comments.json
npm run comments -- cleanup         # usuwa wszystkie komentarze
npm run comments -- import <plik>   # zastępuje wszystkie komentarze zawartością pliku
```

To samo przez Dockera, bez Node na hoście i niezależnie od tego, czy działa strona (pliki trafiają do `doc-writer/`):

```bash
docker compose run --rm comments export
docker compose run --rm comments cleanup
docker compose run --rm comments import comments.json
```

- Skrypt łączy się z `http://localhost:3200/comments`. Gdy działa tylko podgląd na żywo: `COMMENTS_URL=http://localhost:3100/comments npm run comments -- export`.
- Wpis w JSON: `page` (adres strony), `comment` (treść), `time`, a do tego `author`, `id`, `pid` (komentarz, na który odpowiada) i `html`. Przy imporcie wymagane są tylko trzy pierwsze.
- `cleanup` i `import` zapisują najpierw to, co jest w Remark42, do `comments-backup-<czas>.json`.
- Głosy nie są przenoszone.
- Testy skryptu: `npm test`.

Sprawdzenie strony, w tym martwych odnośników:

```bash
npm run build
```

## Co gdzie jest

- `docs/system/` – jak system ma działać: założenia, pojęcia i opis funkcji,
- `docs/v1/` – co istnieje w wersji 1: dokumentacja techniczna i moduły,
- `docs/v2/` – nowa wersja systemu,
- `styl/` – przewodnik stylu, źródła stylu, przykłady i notatki do słownika,
- `szablony.md` – szkielety stron,
- `CLAUDE.md` – zasady dla AI przy pisaniu dokumentacji,
- `static/diagramy/` – diagram modelu danych (`.drawio` i `.svg`),
- `diagramy/generator/` – skrypty odtwarzające diagram z modeli backendu,
- `commit-history.md` – opis wszystkich commitów repozytorium `volunteer-crm`, materiał roboczy.

## Pobranie razem z repozytorium głównym

```bash
git clone --recurse-submodules <adres volunteer-crm>
# albo w istniejącym klonie:
git submodule update --init
```
