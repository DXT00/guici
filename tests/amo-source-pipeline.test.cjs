const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'deer_king_chapter_demo.html'), 'utf8');

test('Amo source processing outputs are configured for all six actions', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets/amo/amo_animations.json'), 'utf8'));
  for (const action of ['idle','walk','jump','land','torch','interact']) {
    assert.equal(cfg.actions[action].count, 6);
    assert.equal(cfg.actions[action].frames.length, 6);
    assert.deepEqual(cfg.actions[action].frames[0].canvas, [288,576]);
    assert.deepEqual(cfg.actions[action].frames[0].anchor, [144,576]);
  }
});

test('HTML references generated Amo sheets for all six actions', () => {
  for (const action of ['idle','walk','jump','land','torch','interact']) {
    assert.match(html, new RegExp('assets/amo/' + action + '/amo_' + action + '\\\.png'));
  }
});
