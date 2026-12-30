const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const data = read("game/mural_revival/data.js");
const systems = read("game/mural_revival/systems.js");
const game = read("game/mural_revival/game.js");
const render = read("game/mural_revival/render.js");
const page = read("mural_revival_deer_prototype.html");
const cave = read("game/cave_exploration/game.js");

test("the main cave mural entry opens Chapter 1 forest", () => {
  assert.ok(cave.includes("mural_revival_deer_prototype.html?from=mural&start=forest"));
  assert.ok(page.includes("第一章 鹿王森林"));
  assert.ok(game.includes("startInForest"));
});

test("the forest entrance encounter initializes the fawn and gates the route", () => {
  assert.ok(data.includes('id: "fawn_meet", type: "companion", x: 350'));
  assert.ok(systems.includes("companion: { helped: false, following: false, x: 350"));
  assert.ok(systems.includes('if (node.type === "companion")'));
  assert.ok(game.includes('s.chapterStage === "3A_FAWN" && !s.companion.helped'));
  assert.ok(game.includes("companion.update(dt)"));
});

test("three fragments unlock the dedicated seven-pad 3-B stair route", () => {
  assert.ok(data.includes("const FRAGMENTS = Object.freeze(["));
  assert.ok(data.includes("const STAIR_PLATFORMS = Object.freeze(["));
  assert.equal((data.match(/type: "step", id: "step_pad_/g) || []).length, 7);
  assert.ok(game.includes("forestTasksDone && p.x > 2550 && scenes.enterForest3B()"));
  assert.ok(game.includes("阿墨：小鹿，你怎么一个人在这里？"));
  assert.ok(game.includes("小鹿：我和鹿群走散了"));
  assert.ok(render.includes("bgW * assets.bgStairs.naturalHeight / assets.bgStairs.naturalWidth"));
  assert.ok(render.includes("function drawForest3B"));
  assert.ok(systems.includes("const platforms = s.chapterStage === \"3B_STAIRS\" ? D.STAIR_PLATFORMS"));
  assert.ok(systems.includes("c.vy = -11.5"));
});

test("fallen ancient tree is a climbable collision ramp reaching the elevated fragment", () => {
  assert.ok(data.includes("const TREE_RAMP = Object.freeze({ x1: 1128, y1: 578, x2: 1680, y2: 430"));
  assert.ok(data.includes("TREE_RAMP, PLATFORMS"));
  assert.ok(game.includes("const ramp = s.mural.puzzles.forestPath ? D.TREE_RAMP : null"));
  assert.ok(game.includes("const crossedRampTop = p.vy >= 0"));
  assert.ok(game.includes("Math.abs((p.y - 70) - fragment.y) <= fragment.radius"));
  assert.ok(render.includes("const ramp = D.TREE_RAMP"));
  assert.ok(render.includes("ctx.lineTo(cx2, cy2)"));
});

test("fawn idle and walk animations use a shared display anchor", () => {
  assert.ok(game.includes("assets.fawnIdle = ["));
  assert.ok(game.includes("assets.fawnWalk = ["));
  assert.ok(render.includes('const walking = !!state && state.state === "walk"'));
  assert.ok(render.includes("同一显示宽高与地面锚点"));
});
