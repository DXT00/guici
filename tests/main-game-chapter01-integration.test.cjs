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
  assert.match(data, /id: "fawn_meet", type: "companion", x: 350/);
  assert.match(systems, /companion: \{ helped: false, following: false/);
  assert.match(game, /chapterStage === "3A_FAWN" && !s\.companion\.helped/);
  assert.match(systems, /if \(node\.type === "companion"\)[\s\S]*?s\.companion\.following = true/);
});


test("the fawn is helped first, then three fragments are collected before the separate 3-B scene", () => {
  assert.match(data, /const FRAGMENTS = Object\.freeze/);
  assert.match(data, /id: "fragment_01"/);
  assert.match(data, /id: "fragment_02"/);
  assert.match(data, /id: "fragment_03"/);
  assert.match(systems, /chapterStage: "3A_FAWN"/);
  assert.match(systems, /s\.chapterStage = "3A_FRAGMENTS"/);
  assert.match(game, /s\.chapterStage === "3A_FRAGMENTS"/);
  assert.match(game, /s\.fragmentsCollected === 3 && scenes\.enterForest3B\(\)/);
  assert.match(systems, /sceneId = "forest_3b_stairs"/);
  assert.match(game, /s\.sceneId === "forest_3b_stairs"\) R\.drawForest3B/);
  assert.match(game, /scenes\.completeForest3B\(\)/);
  assert.match(render, /function drawForest3B/);
});

test("the 3-B stone stair route is built from independent platforms with matching collision data", () => {
  assert.match(data, /x1: 1685, x2: 1805, y: 575, type: "step", id: "step_pad_01"/);
  assert.match(data, /x1: 1880, x2: 2000, y: 554, type: "step", id: "step_pad_02"/);
  assert.match(data, /x1: 2855, x2: 2975, y: 449, type: "step", id: "step_pad_07"/);
  assert.match(game, /for \(const pl of D\.STAIR_PLATFORMS\)/);
  assert.match(render, /for \(const p of D\.STAIR_PLATFORMS\)/);
});

test("the fawn follows across ground and reachable stairs using idle and walk animation frames", () => {
  assert.match(game, /fawnWalk: "assets\/chapter01\/characters\/fawn\/walk\/fawn_walk_01\.png"/);
  assert.match(game, /assets\.fawnWalk = \[imgs\.fawnWalk, imgs\.fawnWalk2/);
  assert.match(game, /companion\.update\(dt\)/);
  assert.match(systems, /const canClimb = targetY < c\.y - \(s\.chapterStage === "3B_STAIRS" \? 12 : 38\)/);
  assert.match(systems, /platforms\.find\(pl =>/);
  assert.match(render, /const walking = !!state && state\.state === "walk"/);
  assert.match(render, /同一显示宽高与地面锚点/);
});

test("desktop and touch interaction paths remain available", () => {
  assert.match(game, /e\.code === "KeyE" \|\| e\.code === "Enter"/);
  assert.match(game, /document\.querySelectorAll\("\[data-k\]"\)/);
});
