# Volunteer Nexus — dokumentacja

Dokumentacja techniczna i użytkowa systemu Volunteer Nexus, budowana w Docusaurusie. Repozytorium jest podmodułem repozytorium `volunteer-crm` i leży w nim w folderze `doc-writer/`.

## Uruchomienie

Najpierw skopiuj `.env.example` do `.env` i ustaw `REMARK42_SECRET` (wymagany przez komentarze).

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
- Każdy, kto otworzy stronę, może komentować pod dowolnym imieniem. W sieci lokalnej to wystarcza; przed wystawieniem strony na zewnątrz trzeba włączyć prawdziwe logowanie.
- Wszystkie komentarze leżą w wolumenie Dockera `remark42-data`: trzeba go objąć kopiami zapasowymi.
- Polecenie „analyse comments” dla AI: przenosi komentarze do dokumentacji, zapisuje je w `COMMENTS_LOG.md` i usuwa obsłużone. Usuwanie wymaga `REMARK42_ADMIN_PASSWD` w `.env`; API admina działa tylko z wnętrza kontenera Remark42 (nginx zwraca 403). Podgląd na żywo (port 3100) go nie blokuje, więc nie wystawiaj go na zewnątrz.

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
