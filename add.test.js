const { test } = require('node:test');
const assert = require('node:assert');
const add = require('./src/add');
test('adds two numbers', () => assert.equal(add(2, 3), 5));
