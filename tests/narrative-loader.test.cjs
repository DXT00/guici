const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const narrative = require("../game/data/narrative/narrative-loader.js");

const dataPath = path.join(__dirname, "../game/data/narrative/story-database.example.json");
const validData = JSON.parse(fs.readFileSync(dataPath, "utf8"));

test("example narrative database passes validation", () => {
  const result = narrative.validate(validData);
  assert.equal(result.valid, true, result.errors.join("\n"));
  assert.equal(result.summary.chapters, 7);
  assert.equal(result.summary.scenes, 7);
});

test("duplicate IDs are rejected", () => {
  const data = structuredClone(validData);
  data.characters.push(structuredClone(data.characters[0]));
  const result = narrative.validate(data);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes("ID 重复")));
});

test("broken story references are rejected", () => {
  const data = structuredClone(validData);
  data.scenes[0].story_ids.push("story_does_not_exist");
  const result = narrative.validate(data);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes("不存在的 stories ID")));
});

test("the first chapter must keep seven independent ordered stages", () => {
  const data = structuredClone(validData);
  data.scenes.pop();
  const result = narrative.validate(data);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes("必须保留 7 个独立阶段")));
});

test("fawn and deer king appearance gates are protected", () => {
  const data = structuredClone(validData);
  data.characters.find(item => item.character_id === "character_fawn").appearance_rules.minimum_stage_order = 4;
  const result = narrative.validate(data);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes("小鹿必须从第一章阶段 5")));
});

test("three fragments must auto-advance to the fawn stage", () => {
  const data = structuredClone(validData);
  data.events[0].prerequisites[0].value = 2;
  const result = narrative.validate(data);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes("必须以收集 3 枚碎片为条件")));
});

test("asset-specific lifecycle statuses are accepted", () => {
  const data = structuredClone(validData);
  data.assets.push({
    asset_id: "asset_test_placeholder",
    asset_type: "image",
    path: null,
    source_url: null,
    license: "unknown",
    description: "validator test fixture",
    related_ids: ["character_amo"],
    technical_notes: {},
    status: "planned"
  });
  const result = narrative.validate(data);
  assert.equal(result.valid, true, result.errors.join("\\n"));
});

test("asset references to unknown entities are rejected", () => {
  const data = structuredClone(validData);
  data.assets.push({
    asset_id: "asset_test_bad_reference",
    asset_type: "image",
    path: null,
    source_url: null,
    license: "unknown",
    description: "validator test fixture",
    related_ids: ["entity_does_not_exist"],
    technical_notes: {},
    status: "planned"
  });
  const result = narrative.validate(data);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes("不存在的关联记录")));
});

test("read-only loader returns validated data and summary", async () => {
  const result = await narrative.load("mock://narrative.json", async () => ({
    ok: true,
    json: async () => validData
  }));
  assert.equal(result.validation.valid, true);
  assert.equal(result.summary.chapters, 7);
});

test("read-only loader rejects invalid data", async () => {
  const invalid = structuredClone(validData);
  invalid.scenes.pop();
  await assert.rejects(
    () => narrative.load("mock://invalid.json", async () => ({
      ok: true,
      json: async () => invalid
    })),
    /叙事数据库校验失败/
  );
});
