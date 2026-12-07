const test = require('node:test');
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const lock = require('../package-lock.json').packages;
test('rimraf resolves the reviewed callback adapter and only the patched glob tarball is present', () => {
  const consumer = createRequire(require.resolve('rimraf'));
  assert.equal(consumer('glob/package.json').name, '@sprut/glob-compat');
  const engines = Object.entries(lock).filter(([k,p]) => !p.link && (p.name === 'glob' || k.endsWith('/glob') || k.endsWith('/glob-engine')));
  assert.ok(engines.length > 0);
  for (const [,p] of engines) {
    assert.equal(p.version, '14.0.6');
    assert.equal(p.resolved, 'https://registry.npmjs.org/glob/-/glob-14.0.6.tgz');
    assert.match(p.integrity, /^sha512-/);
  }
  assert.equal(require('glob-engine/package.json').version, '14.0.6');
  assert.equal(require('glob').hasMagic('{one,two}'), true);
});
