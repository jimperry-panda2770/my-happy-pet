'use strict';
// The recorded voices: every file is there, every phrase the game says has a recording, and a changed file gets a new number.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const { ROOT } = require('./helpers.js'), read = name => fs.readFileSync(path.join(ROOT, name), 'utf8'), sw = read('sw.js'), game = read('game.js');
const FILES = [...sw.matchAll(/'(voice-[\w-]+\.json)'/g)].map(m => m[1]), packs = Object.fromEntries(FILES.map(f => [f, JSON.parse(read(f))])), slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

test('sw.js keeps every voice file, and each holds sounds', () => {
  assert.deepEqual([...FILES].sort(), fs.readdirSync(ROOT).filter(f => /^voice-.*\.json$/.test(f)).sort());
  for (const [name, pack] of Object.entries(packs)) { assert.ok(Object.keys(pack).length > 20, name); for (const [k, v] of Object.entries(pack)) { assert.match(k, /^[a-z0-9-]+$/); assert.ok(typeof v === 'string' && Buffer.from(v, 'base64').length > 500, `${name}: ${k}`); } }
});
test('every phrase without a name has a recording', () => {
  const quiet = new Set([.../QUIET=new Set\(\[([^\]]+)\]/.exec(game)[1].matchAll(/'([^']+)'/g)].map(m => m[1])), said = new Set([...game.matchAll(/\b(?:say|voice|head)\((?:[^()'"`]*\?)?(['"])((?:(?!\1).)+)\1/g)].map(m => m[2]));
  assert.ok(said.size > 20, `found ${said.size}`); const lost = [...said].filter(t => !quiet.has(t) && !packs['voice-common.json'][slug(t)]); assert.deepEqual(lost, []);
});
test('each pet name has the same phrases', () => { const names = FILES.filter(f => f !== 'voice-common.json'), count = f => Object.keys(packs[f]).length; for (const f of names) assert.ok(count(f) >= count('voice-your-kitty.json') - 5, `${f}: ${count(f)}`); });
// People keep the voices through updates. So a changed file reaches them only when VOICE_NO in sw.js goes up. Then put the new number and fingerprint here.
test('the voice files haven’t changed without a new number', () => { const print = crypto.createHash('sha256').update(FILES.map(read).join()).digest('hex').slice(0, 16); assert.deepEqual([/VOICE_NO = (\d+)/.exec(sw)[1], print], ['1', '4e21c57a88a6b0da']); });
