// CommonJS surface used by rimraf 3. Traversal stays in upstream glob.
'use strict';
const engine = require('glob-engine');
function results(found, pattern, opts) {
  return found.length || !opts.nonull ? found : [pattern];
}
function glob(pattern, opts, callback) {
  if (typeof opts === 'function') { callback = opts; opts = {}; }
  opts ??= {};
  if (typeof callback !== 'function') throw new TypeError('glob callback required');
  Promise.resolve().then(() => engine.glob(pattern, opts))
    .then(found => results(found, pattern, opts)).then(found => callback(null, found), callback);
}
glob.sync = (pattern, opts = {}) => results(engine.globSync(pattern, opts), pattern, opts);
glob.hasMagic = (pattern, opts = {}) => engine.hasMagic(pattern, { ...opts, magicalBraces: true });
module.exports = glob;
