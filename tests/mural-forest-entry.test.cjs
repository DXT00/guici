const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const data = fs.readFileSync(path.join(root, "game/mural_revival/data.js"), "utf8");
const systems = fs.readFileSync(path.join(root, "game/mural_revival/systems.js"), "utf8");
const game = fs.readFileSync(path.join(root, "game/mural_revival/game.js"), "utf8");
const render = fs.readFileSync(path.join(root, "game/mural_revival/render.js"), "utf8");
const page = fs.readFileSync(path.join(root, "mural_revival_deer_prototype.html"), "utf8");
const cave = fs.readFileSync(path.join(root, "game/cave_exploration/game.js"), "utf8");

test("the main cave mural entry opens Chapter 1 forest", () => {
  assert.match(cave, /mural_revival_deer_prototype\.html\?from=mural&start=forest/);
  assert.match(page, /第一章 鹿王森林/);
  assert.match(game, /startInForest/);
});

test("the forest entrance encounter has initialized companion state", () => {
  assert.match(data, /id: "fawn_meet", type: "companion", x: 350/);
  assert.match(systems, /companion: \{ helped: false, following: false, x: 690/);
  assert.match(systems, /if \(node\.type === "companion"\)/);
  assert.match(game, /if \(!s\.companion\.helped\) p\.x = Math\.min\(p\.x, 860\)/);
  assert.match(game, /companion\.update\(dt\)/);
});

test("three fragments unlock the dedicated seven-pad 3-B stair route", () => {
  assert.match(data, /const FRAGMENTS = Object\\.freeze/);
  assert.match(data, /const STAIR_PLATFORMS = Object\\.freeze/);
  assert.equal((data.match(/type: "step", id: "step_pad_/g) || []).length, 7);
  assert.match(game, /s\\.fragmentsCollected === 3 && scenes\\.enterForest3B\\(\\)/);
  assert.match(render, /function drawForest3B/);
  assert.match(systems, /const platforms = s\\.chapterStage === "3B_STAIRS" \\? D\\.STAIR_PLATFORMS/);
  assert.match(systems, /c\\.vy = -11\\.5/);
});

test("fawn idle and walk animations use a shared display anchor", () => {
  assert.match(game, /assets\.fawnIdle = \[/);
  assert.match(game, /assets\.fawnWalk = \[/);
  assert.match(render, /const walking = !!state && state.state === "walk"/);
  assert.match(render, /同一显示宽高与地面锚点/);
});
