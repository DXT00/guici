// 实测：二层石窟探索回廊可达性与 5 座洞窟门章节入口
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
  const near = () => p.evaluate(() => { const n = window.__caveProto.nearbyNode(); return n ? { type: n.type, chapter: n.chapter, title: n.title } : null; });

  // 1. 二层回廊左拱门 x=838：第一章已不从二层进入 → 无任何交互节点
  await p.evaluate(() => window.__caveProto.moveTo(838, 640));
  log.push("at_2f_x838_no_ch1_door: " + JSON.stringify(await near()));
  // 直接看二层回廊（镜头抬到回廊高度），再回到主室壁画
  await p.evaluate(() => { const a = window.__caveProto; a.scene.camera.y = 640; });
  await snap("gallery_01_door1.png");
  await p.evaluate(() => { const a = window.__caveProto; a.scene.camera.y = 1180 - 360; });
  await p.waitForTimeout(700);

  // 2. 锁门：第二章门（未解锁）
  await p.evaluate(() => window.__caveProto.moveTo(1071, 640));
  log.push("at_door_ch2_locked: " + JSON.stringify(await near()));
  log.push("interact_ch2: " + await act());

  // 3. 沿回廊走到 cada 门，确认脚步贴 y=640（真实可走）
  for (const x of [838, 1071, 1311, 1500, 1656, 2007]) {
    await p.evaluate(xx => window.__caveProto.moveTo(xx, 640), x);
    const s = await st();
    log.push(`walk_x${x}: y=${s.player.y.toFixed(0)} near=${JSON.stringify(await near())}`);
  }
  await snap("gallery_02_door5.png");

  // 4. 完成第一章点亮 → 第二章门解锁 → 走到 ch2 门按 E 进入第二章
  await p.evaluate(() => {
    const a = window.__caveProto;
    a.scene.usedNodes.push("upper_diamond");
    a.scene.clues.push("lower_mural");
    a.scene.muralState = "echo";
    a.checkChapterComplete();
    a.moveTo(1071, 640);
  });
  log.push("after_ch1_complete_unlocked: " + JSON.stringify((await st()).chambers.list.map(c => c.unlocked)));
  log.push("interact_ch2_unlocked: " + await act());
  log.push("current_after_enter_ch2: " + (await st()).chambers.current);
  await snap("gallery_03_enter_ch2.png");

  log.push("errors: " + (errs.length ? errs.join(" | ") : "none"));
  fs.writeFileSync("C:\\Users\\Administrator\\gallery_report.txt", log.join("\n"), "utf8");
  await b.close();
})().catch(e => fs.writeFileSync("C:\\Users\\Administrator\\gallery_report.txt", "ERROR: " + e.stack, "utf8"));
