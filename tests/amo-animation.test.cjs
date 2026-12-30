const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync(require.resolve("../deer_king_chapter_demo.html"), "utf8");
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim());
const gameScript = scripts.at(-1);

test("chapter demo inline JavaScript parses", () => {
  assert.doesNotThrow(() => new vm.Script(gameScript));
});

test("Amo keeps all four existing runtime animation groups", () => {
  for (const action of ["idle", "walk", "jump", "torch"]) {
    assert.match(gameScript, new RegExp(action + ":\\{count:"));
  }
});

test("optional Amo sheets use six fixed 288x576 frames", () => {
  assert.match(gameScript, /frameWidth:288,frameHeight:576/);
  assert.match(gameScript, /naturalWidth!==spec\.count\*spec\.frameWidth/);
  assert.match(gameScript, /naturalHeight!==spec\.frameHeight/);
});

test("Interact falls back to the existing Torch animation", () => {
  assert.match(gameScript, /playAmoOneShot\('interact','torch',performance\.now\(\),1200\)/);
});

test("Land falls back to the last Jump frame until final Land art exists", () => {
  assert.match(gameScript, /playAmoOneShot\('land','jumpEnd',performance\.now\(\),140\)/);
  assert.match(gameScript, /amoSprites\.jump\[amoSpriteSpec\.jump\.count-1\]/);
});

test("first chapter stage names and animal appearance gates remain unchanged", () => {
  for (const stage of ["序章 · 苏醒", "触碰壁画", "森林入口 · 初遇小鹿", "寻找壁画碎片", "陪伴小鹿寻找鹿王", "鹿王 · 相遇", "森林复苏", "返回石窟 · 点亮壁画"]) {
    assert.ok(html.includes(stage), "missing stage: " + stage);
  }
  assert.match(gameScript, /if\(scene===5\)\{deer\(850,ground,.86,false\);deer\(1000,ground,1.08,true\)\}/);
  assert.match(gameScript, /if\(scene===6\|\|scene===7\)\{deer\(850,ground,.86,false\);deer\(1000,ground,1.08,true\)\}/);
});
