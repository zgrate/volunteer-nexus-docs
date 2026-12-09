import assert from 'node:assert/strict';
import test from 'node:test';
import {toEntry, toNative} from './comments.mjs';

test('wpis przechodzi przez format Remark42 bez strat', () => {
  const entry = {
    page: 'http://localhost:3200/intro',
    comment: 'Pierwszy **test**',
    time: '2026-12-07T10:24:00.000Z',
    author: 'Tester',
    id: 'abc',
    pid: 'parent',
    html: '<p>Pierwszy <strong>test</strong></p>\n',
  };
  const native = toNative(entry, 0);
  assert.equal(native.user.id, toNative({...entry, id: 'inny'}, 1).user.id);
  assert.deepEqual(toEntry(native), entry);
});

test('wystarczą page, comment i time; tekst jest escapowany', () => {
  const native = toNative({page: 'http://x/a', comment: 'a <b>\nb', time: '2026-12-07T10:24:00Z'}, 0);
  assert.equal(native.text, '<p>a &lt;b&gt;<br>b</p>\n');
  assert.equal(native.user.name, 'anonymous');
  assert.ok(native.id);
  assert.throws(() => toNative({page: 'http://x/a', comment: 'a'}, 3), /wpis 3: brak pola "time"/);
});
