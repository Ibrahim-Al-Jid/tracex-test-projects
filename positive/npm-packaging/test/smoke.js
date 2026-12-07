const assert = require('assert');
const { manifest } = require('../index');

const entries = manifest();
assert.strictEqual(entries.length, 3);
assert.strictEqual(entries[0].slug, 'pricing');
console.log('ok');
