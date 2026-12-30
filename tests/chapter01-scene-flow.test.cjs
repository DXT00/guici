const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "../deer_king_chapter_demo.html"), "utf8");

test("forest restoration and chapter completion are separate scenes", () => {
  assert.match(html, /scene===7&&near\(1060,ground,200\)\)\{setScene\(8\)/);
  assert.match(html, /scene===8&&near\(920,ground,200\)\)\{muralLit=true/);
});

test("return-to-cave scene uses the cave composition and mural lighting state", () => {
  assert.match(html, /if\(scene===0\)caveBackdrop\(false\)/);
  assert.match(html, /else if\(scene===1\)muralThresholdBackdrop\(\)/);
  assert.match(html, /else caveBackdrop\(muralLit\)/);
  assert.match(html, /muralLit=false/);
});

test("chapter replay resets the final mural state", () => {
  assert.match(html, /restart'\)\.onclick=\(\)=>\{scene=0;[\s\S]*?muralLit=false/);
});

test("fawn, deer king, and three-fragment stage gates remain intact", () => {
  assert.match(html, /scene===3&&shards>=3/);
  assert.match(html, /scene===4&&player\.x>850/);
  assert.match(html, /scene===5&&near\(900,ground,170\)/);
  assert.match(html, /scene===6&&player\.x>1020&&!restored/);
});

test("deer king encounter opens a distinct memory scene before forest restoration", () => {
  assert.match(html, /scene===5&&near\(900,ground,170\)\)\{memoryMode=true/);
  assert.match(html, /scene===5&&memoryMode\)\{memoryMode=false;kingFound=true;setScene\(6\)/);
  assert.match(html, /if\(memoryMode\)\{g\.save\(\);g\.fillStyle/);
  assert.match(html, /memoryMode=false/);\n  assert.match(html, /collected\.fill\(false\)/);
});

test("each chapter runtime scene has a dedicated background composition", () => {
  for (const painter of [
    "caveBackdrop", "muralThresholdBackdrop", "forestBackdrop",
    "fragmentGlenBackdrop", "fawnClearingBackdrop", "deerSanctuaryBackdrop",
    "restoredGroveBackdrop", "forestExitBackdrop"
  ]) assert.match(html, new RegExp("function " + painter + "\\("));
  assert.match(html, /if\(scene===0\)caveBackdrop\(false\)/);
  assert.match(html, /else if\(scene===1\)muralThresholdBackdrop\(\)/);
  assert.match(html, /else if\(scene===2\)forestBackdrop\(\)/);
  assert.match(html, /else if\(scene===3\)fragmentGlenBackdrop\(\)/);
  assert.match(html, /else if\(scene===4\)fawnClearingBackdrop\(\)/);
  assert.match(html, /else if\(scene===5\)deerSanctuaryBackdrop\(\)/);
  assert.match(html, /else if\(scene===6\)restoredGroveBackdrop\(\)/);
  assert.match(html, /else if\(scene===7\)forestExitBackdrop\(\)/);
  assert.match(html, /else caveBackdrop\(muralLit\)/);
});

test("fawn is introduced at the forest entrance and follows Amo through later stages", () => {
  assert.match(html, /fawnCompanion=\{visible:false,following:false/);
  assert.match(html, /assets\/chapter01\/characters\/fawn\/idle\/fawn_idle_/);
  assert.match(html, /assets\/chapter01\/characters\/fawn\/walk\/fawn_walk_/);
  assert.match(html, /scene===2&&near\(fawnCompanion\.x,ground,150\)&&!fawnCompanion\.following/);
  assert.match(html, /updateFawnCompanion\(dt\)/);
  assert.match(html, /if\(scene>=2&&scene<=7\)drawFawnCompanion\(\)/);
  assert.match(html, /scene===2&&player\.x>1030&&fawnCompanion\.following/);
  assert.match(html, /陪伴小鹿寻找鹿王/);
});
