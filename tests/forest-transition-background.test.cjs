const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const assetPath = "assets/chapter01/backgrounds/forest_3a1_to_3b_transition/forest_3a1_to_3b_transition_concept_v02.png";
const assetFile = path.join(root, assetPath);
const game = fs.readFileSync(path.join(root, "game/mural_revival/game.js"), "utf8");
const render = fs.readFileSync(path.join(root, "game/mural_revival/render.js"), "utf8");
const data = require("../game/mural_revival/data.js");

test("the approved forest-to-stairs panorama is present with its uploaded dimensions", () => {
  assert.ok(fs.existsSync(assetFile), "transition panorama must exist in the repository");
  const png = fs.readFileSync(assetFile);
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", "asset must be a PNG");
  assert.equal(png.readUInt32BE(16), 1674);
  assert.equal(png.readUInt32BE(20), 957);
});

test("3-B loads the transition panorama and keeps the original stairs image as fallback", () => {
  assert.ok(game.includes('bgTransition: "' + assetPath + '"'));
  assert.ok(game.includes('bgStairs: "assets/chapter01/backgrounds/forest_3b_stairs/forest_3b_stairs_background.png"'));
  assert.match(render, /const transitionBg = assets\.bgTransition[\s\S]*?\? assets\.bgTransition : assets\.bgStairs/);
  assert.match(render, /ctx\.drawImage\(transitionBg, 900, bgY, bgW, bgH\)/);
});

test("background artwork does not replace the seven independent 2-D collision platforms", () => {
  assert.equal(data.STAIR_PLATFORMS.filter(platform => platform.type === "step").length, 7);
  assert.match(render, /for \(const p of D\.STAIR_PLATFORMS\)/);
  assert.match(game, /for \(const pl of D\.STAIR_PLATFORMS\)/);
});
