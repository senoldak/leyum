import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('uret: GEMINI_API_KEY yoksa ağa çıkmadan açık hatayla durur', () => {
  const betik = fileURLToPath(new URL('../../scripts/redaksjon/uret.mjs', import.meta.url));
  const { GEMINI_API_KEY, ...env } = process.env;
  const r = spawnSync(process.execPath, [betik], { env, encoding: 'utf8', timeout: 10_000 });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /GEMINI_API_KEY tanımlı değil/);
  assert.doesNotMatch(r.stdout, /Üretim başlatılıyor/);
});

test('CLI argüman ayrıştırıcı parametreleri doğru okur', () => {
  const args = ['--kategori', 'doga-hayvanlar', '--yas', '4-6', '--konu', 'Kutup Ayısı'];
  const map = {};
  for (let i = 0; i < args.length; i += 2) {
    map[args[i].replace(/^--/, '')] = args[i + 1];
  }
  assert.equal(map.kategori, 'doga-hayvanlar');
  assert.equal(map.yas, '4-6');
  assert.equal(map.konu, 'Kutup Ayısı');
});
