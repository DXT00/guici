const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = (name) => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const entry = read("index.html");
const cave = read("cave_exploration_prototype.html");
const caveGame = read("game/cave_exploration/game.js");
const chapter = read("mural_revival_deer_prototype.html");
const data = read("game/mural_revival/data.js");
const systems = read("game/mural_revival/systems.js");
const game = read("game/mural_revival/game.js");
const render = read("game/mural_revival/render.js");

test("the published entry leads from the cave mural into the integrated first chapter", () => {
  assert.match(entry, /cave_exploration_prototype\.html/);
  assert.match(cave, /game\/cave_exploration\/game\.js/);
  assert.match(caveGame, /mural_revival_deer_prototype\.html\?from=mural&start=forest/);
  assert.match(chapter, /game\/mural_revival\/game\.js/);
});

test("the forest entrance requires the player to meet the fawn before entering the stair route", () => {
  assert.match(data, /id: "fawn_meet", type: "companion", x: 690/);
  assert.match(data, /companion: \{[\s\S]*?helped: false, following: false/);
  assert.match(game, /if \(!s\.companion\.helped\) p\.x = Math\.min\(p\.x, 860\)/);
  assert.match(systems, /if \(node\.type === "companion"\)[\s\S]*?s\.companion\.following = true/);
});

test("the 3-B stone stair route is built from independent platforms with matching collision data", () => {
  assert.match(data, /x: 960,\s+y: 520, w: 150, region: "ancient_tree", stair: 1/);
  assert.match(data, /x: 1190,\s+y: 450, w: 150, region: "ancient_tree", stair: 2/);
  assert.match(data, /x: 1420,\s+y: 380, w: 160, region: "ancient_tree", stair: 3, hidden: true/);
  assert.match(game, /for \(const pl of D\.PLATFORMS\)/);
  assert.match(render, /3-B 横向石阶：独立小型踏台/);
});

test("the fawn follows across ground and reachable stairs using idle and walk animation frames", () => {
  assert.match(game, /fawnWalk: "assets\/chapter01\/characters\/fawn\/walk\/fawn_walk_01\.png"/);
  assert.match(game, /assets\.fawnWalk = \[imgs\.fawnWalk, imgs\.fawnWalk2/);
  assert.match(game, /companion\.update\(dt\)/);
  assert.match(systems, /const canClimb = targetY < c\.y - 38/);
  assert.match(systems, /D\.PLATFORMS\.find\(pl =>/);
  assert.match(render, /const walking = !!state && state\.state === "walk"/);
  assert.match(render, /同一显示宽高与地面锚点/);
});

test("desktop and touch interaction paths remain available", () => {
  assert.match(game, /e\.code === "KeyE" \|\| e\.code === "Enter"/);
  assert.match(game, /document\.querySelectorAll\("\[data-k\]"\)/);
});
