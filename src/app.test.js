const { test } = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('App object is exported and defined', () => {
  assert.ok(app !== undefined);
});
