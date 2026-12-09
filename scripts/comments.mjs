// Komentarze Remark42: eksport do JSON, czyszczenie i import z JSON przez API administracyjne.
// Użycie: npm run comments -- export [plik] | cleanup | import <plik>
import {createHash, randomUUID} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';

const SITE = 'nexus-docs';
const BASE = process.env.COMMENTS_URL || `http://localhost:${process.env.DOCS_PORT || 3200}/comments`;

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Komentarz w formacie Remark42 -> wpis w naszym JSON
export function toEntry(c) {
  return {
    page: c.locator.url,
    comment: c.orig ?? c.text,
    time: c.time,
    author: c.user.name,
    id: c.id,
    pid: c.pid || '',
    html: c.text,
  };
}

// Wpis z naszego JSON -> komentarz w formacie Remark42. Wymagane tylko page, comment i time.
export function toNative(e, i) {
  for (const k of ['page', 'comment', 'time']) {
    if (typeof e[k] !== 'string' || !e[k]) throw new Error(`wpis ${i}: brak pola "${k}"`);
  }
  if (Number.isNaN(Date.parse(e.time))) throw new Error(`wpis ${i}: zła data "${e.time}"`);
  const name = e.author || 'anonymous';
  return {
    id: e.id || randomUUID(),
    pid: e.pid || '',
    text: e.html || `<p>${escapeHtml(e.comment).replace(/\n/g, '<br>')}</p>\n`,
    orig: e.comment,
    // Stałe id z imienia: komentarze jednego autora zostają razem. To nie jest id, które Remark42 nadał mu przy logowaniu.
    user: {name, id: `anonymous_${createHash('sha1').update(name).digest('hex')}`, picture: '', admin: false},
    locator: {site: SITE, url: e.page},
    score: 0,
    vote: 0,
    time: new Date(e.time).toISOString(),
  };
}

async function api(path, init = {}) {
  const passwd = process.env.REMARK42_ADMIN_PASSWD;
  if (!passwd) throw new Error('brak REMARK42_ADMIN_PASSWD (doc-writer/.env)');
  const sep = path.includes('?') ? '&' : '?';
  let res;
  try {
    res = await fetch(`${BASE}/api/v1/admin/${path}${sep}site=${SITE}`, {
      ...init,
      headers: {Authorization: `Basic ${Buffer.from(`admin:${passwd}`).toString('base64')}`, ...init.headers},
    });
  } catch (err) {
    throw new Error(`brak połączenia z ${BASE} (ustaw COMMENTS_URL, np. http://localhost:3100/comments): ${err.message}`);
  }
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status} ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}

async function fetchEntries() {
  let body = await api('export?mode=stream');
  if (body[0] === 0x1f && body[1] === 0x8b) body = gunzipSync(body);
  // Pierwsza linia to nagłówek, dalej jeden komentarz na linię
  return body
    .toString('utf8')
    .split('\n')
    .slice(1)
    .filter(Boolean)
    .map((line) => JSON.parse(line))
    .filter((c) => !c.delete)
    .map(toEntry);
}

function save(file, entries) {
  writeFileSync(file, JSON.stringify(entries, null, 2) + '\n');
  console.log(`${entries.length} komentarzy -> ${file}`);
}

// Import w formacie "native" kasuje wszystkie komentarze strony i wstawia podane, stąd kopia przed każdym użyciem
async function replaceAll(natives) {
  const current = await fetchEntries();
  if (current.length) save(`comments-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`, current);
  const body = [{version: 1, users: [], posts: []}, ...natives].map((o) => JSON.stringify(o)).join('\n') + '\n';
  await api('import?provider=native', {method: 'POST', body});
  await api('wait?timeout=5m');
  const after = (await fetchEntries()).length;
  if (after !== natives.length) throw new Error(`po imporcie jest ${after} komentarzy, miało być ${natives.length}`);
  console.log(`w Remark42 jest teraz ${after} komentarzy`);
}

async function main([cmd, file]) {
  if (cmd === 'export') return save(file || 'comments.json', await fetchEntries());
  if (cmd === 'cleanup') return replaceAll([]);
  if (cmd === 'import' && file) {
    const entries = JSON.parse(readFileSync(file, 'utf8'));
    if (!Array.isArray(entries)) throw new Error(`${file}: oczekiwana tablica wpisów`);
    return replaceAll(entries.map(toNative));
  }
  console.error('Użycie: npm run comments -- export [plik] | cleanup | import <plik>');
  process.exitCode = 2;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(`Błąd: ${err.message}`);
    process.exitCode = 1;
  });
}
