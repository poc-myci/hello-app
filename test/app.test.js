const assert = require('node:assert/strict');
const { test } = require('node:test');
const { greet } = require('../src/app.js');

test('greets', () => assert.equal(greet('Hi'), 'Hi, world'));
