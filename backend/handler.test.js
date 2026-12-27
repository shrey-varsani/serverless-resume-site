const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { handler } = require('./handler');

const COUNT_FILE = path.join(__dirname, 'count.json');

test('handler returns 200, JSON header, and increments count by 1', async () => {
  const originalContent = fs.readFileSync(COUNT_FILE, 'utf8');

  try {
    const first = await handler();
    assert.equal(first.statusCode, 200);
    assert.equal(first.headers['Content-Type'], 'application/json');
    const firstBody = JSON.parse(first.body);
    assert.equal(typeof firstBody.count, 'number');

    const second = await handler();
    assert.equal(second.statusCode, 200);
    assert.equal(second.headers['Content-Type'], 'application/json');
    const secondBody = JSON.parse(second.body);
    assert.equal(secondBody.count, firstBody.count + 1);
  } finally {
    fs.writeFileSync(COUNT_FILE, originalContent, 'utf8');
  }
});
