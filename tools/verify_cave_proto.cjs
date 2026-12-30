const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");
const ROOT = "E:\\龟兹小游戏\\guici";
const OUT = path.join(ROOT, "assets/chapter01/backgrounds/forest_entry/preview");
const URL = "http://127.0.0.1:8080/cave_exploration_prototype.html";

(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  p.on("response", r => { if (r.status() >= 400) errs.push("HTTP " + r.status() + " " + r.url()); });
  await p.goto(URL); await p.waitForTimeout(1200);
  const log = [];
  const snap = async name => { await p.waitForTimeout(260); await p.screenshot({ path: path.join(OUT, name) }); };
  const st = () => p.evaluate(() => window.__caveProto.getState());
  const act = () => p.evaluate(() => window.__caveProto.interact());

  // 1. 主室初始（恢弘尺度 + 阿墨很小）
  log.push("init: " + JSON.stringify(await st()));
  await snap("cave_01_main_realm.png");

  // 2. 沿左侧石阶上行到上层（真实按键走坡道）
  await p.evaluate(() => window.__caveProto.moveTo(125, 1180));
  await p.keyboard.down("ArrowRight"); await p.waitForTimeout(2600); await p.keyboard.up("ArrowRight");
  await p.waitForTimeout(300);
  const upper = await st();
  log.push("after_ramp_up: " + JSON.stringify(upper.player));
  await snap("cave_02_upper_gallery.png");

  // 3. 上层观察券顶菱格
  await p.evaluate(() => window.__caveProto.moveTo(1500, 640));
  log.push("observe: " + await act());

  // 4. 回到主室：右下鹿王壁画处出现第一章入画提示（建筑图模式不再用中心壁画切回响）
  await p.evaluate(() => window.__caveProto.moveTo(2038, 1180));
  const mNear = await p.evaluate(() => { const n = window.__caveProto.nearbyNode(); return n ? n.type + ":" + n.title : null; });
  log.push("mural_entry_nearby: " + mNear);
  await p.evaluate(() => { window.__caveProto.scene.muralState = "echo"; });
  await p.waitForTimeout(400);
  await snap("cave_03_main_echo.png");

  // 5. 石柱遮挡判定
  const occ = await p.evaluate(() => {
    const a = window.__caveProto;
    a.moveTo(1475, 1180);
    return a.occlusion.isBehind(1475, a.scene.depth);
  });
  log.push("pillar_occlusion_at_1475: " + occ);

  // 6. 石柱后隐蔽入口 → 下层甬道
  const portal = await act();
  const lower = await st();
  log.push("portal_to_lower: " + portal + " -> " + JSON.stringify({ depth: lower.depth, player: lower.player }));
  await snap("cave_04_lower_passage.png");

  // 7. 下层隐藏壁画线索
  await p.evaluate(() => window.__caveProto.moveTo(1500, 1580));
  log.push("lower_clue: " + await act());

  // 8. 下层出口 → 回主室右侧石柱背面
  await p.evaluate(() => window.__caveProto.moveTo(2560, 1580));
  const back = await act();
  const mainAgain = await st();
  log.push("portal_back: " + back + " -> " + JSON.stringify({ depth: mainAgain.depth, player: mainAgain.player, clues: mainAgain.clues }));
  await snap("cave_05_return_main.png");

  // 9. 从主室右下鹿王壁画触碰入画 → 进入第一章《鹿王森林》有小鹿引导的画中森林
  await p.evaluate(() => { window.__caveProto.scene.muralState = "real"; window.__caveProto.moveTo(2038, 1180); });
  const enterRes = await act();
  log.push("mural_enter: " + enterRes);
  await p.waitForURL(/mural_revival_deer_prototype\.html/, { timeout: 6000 });
  await p.waitForTimeout(1700);
  log.push("forest_url: " + p.url());
  log.push("forest_world: " + await p.evaluate(() => window.__muralProto.getState().world)
    + " companion=" + JSON.stringify(await p.evaluate(() => window.__muralProto.companion.getBehavior())));
  await snap("cave_06_forest_entry.png");

  log.push("errors: " + (errs.length ? errs.join(" | ") : "none"));
  fs.writeFileSync("C:\\Users\\Administrator\\cave_report.txt", log.join("\n"), "utf8");
  await b.close();
})().catch(e => fs.writeFileSync("C:\\Users\\Administrator\\cave_report.txt", "ERROR: " + e.stack, "utf8"));
