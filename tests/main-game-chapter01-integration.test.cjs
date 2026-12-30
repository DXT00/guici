const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const entry = read("index.html");
const cave = read("cave_exploration_prototype.html");
const caveGame = read("game/cave_exploration/game.js");
const chapter = read("mural_revival_deer_prototype.html");
const data = read("game/mural_revival/data.js");
const systems = read("game/mural_revival/systems.js");
const game = read("game/mural_revival/game.js");
const render = read("game/mural_revival/render.js");

test("the published entry leads from the cave mural into the integrated first chapter", () => {
  assert.ok(entry.includes("cave_exploration_prototype.html"));
  assert.ok(cave.includes("game/cave_exploration/game.js"));
  assert.ok(caveGame.includes("mural_revival_deer_prototype.html?from=mural&start=forest"));
  assert.ok(chapter.includes("game/mural_revival/game.js"));
});

test("the fawn encounter precedes the three-fragment stage", () => {
  assert.ok(data.includes('id: "fawn_meet", type: "companion", x: 350'));
  assert.ok(systems.includes('chapterStage: "3A_FAWN"'));
  assert.ok(systems.includes('s.chapterStage = "STAGE4_FRAGMENTS"'));
  assert.ok(game.includes('s.chapterStage === "3A_FAWN" && !s.companion.helped'));
  assert.ok(game.includes('s.chapterStage === "STAGE4_FRAGMENTS"'));
});

test("3-A-1 retains fragments, fallen-tree and river-flow tasks before 3-B", () => {
  assert.ok(data.includes('id: "fragment_01"'));
  assert.ok(data.includes('id: "fragment_02"'));
  assert.ok(data.includes('id: "fragment_03"'));
  assert.ok(game.includes("s.fragmentsCollected === 3"));
  assert.ok(game.includes("s.mural.puzzles.forestPath && s.mural.puzzles.riverFlow"));
  assert.ok(game.includes("forestTasksDone && p.x > 2550 && scenes.enterForest3B()"));
  assert.ok(game.includes("阿墨：小鹿，你怎么一个人在这里？"));
  assert.ok(game.includes("小鹿：我和鹿群走散了"));
  assert.ok(render.includes("const ramp = D.TREE_RAMP"));
  assert.ok(render.includes("bgW * transitionBg.naturalHeight / transitionBg.naturalWidth"));
  assert.ok(systems.includes('s.sceneId = "forest_3b_stairs"'));
  assert.ok(game.includes('s.sceneId === "forest_3b_stairs"'));
  assert.ok(game.includes("scenes.completeForest3B()"));
  assert.ok(systems.includes('s.chapterStage = "3C_RIVER"'));
});

test("3-B uses seven visible stair pads and the same platform data for collision", () => {
  assert.equal((data.match(/type: "step", id: "step_pad_/g) || []).length, 7);
  assert.ok(data.includes('x1: 1685, x2: 1805, y: 575'));
  assert.ok(data.includes('x1: 2855, x2: 2975, y: 449'));
  assert.ok(game.includes("for (const pl of D.STAIR_PLATFORMS)"));
  assert.ok(render.includes("for (const p of D.STAIR_PLATFORMS)"));
  assert.ok(render.includes("function drawForest3B"));
});

test("the fawn continues to follow and can jump the smaller 3-B step rises", () => {
  assert.ok(game.includes('fawnWalk: "assets/chapter01/characters/fawn/walk/fawn_walk_01.png"'));
  assert.ok(game.includes("companion.update(dt)"));
  assert.ok(systems.includes('s.chapterStage === "3B_STAIRS" ? 12 : 38'));
  assert.ok(systems.includes("platforms.find(pl =>"));
  assert.ok(render.includes('const walking = !!state && state.state === "walk"'));
});

test("desktop and touch interaction paths remain available", () => {
  assert.ok(game.includes('e.code === "KeyE" || e.code === "Enter"'));
  assert.ok(game.includes('document.querySelectorAll("[data-k]")'));
});
