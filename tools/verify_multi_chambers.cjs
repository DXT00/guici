// 实测多主室逐个点亮与串行解锁链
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
  const evalFn = (fn, arg) => p.evaluate(fn, arg);
  const completeCurrent = async () => {
    // 观察券顶 + 下层线索 + 壁画回响（第一章入口已改为鹿王壁画入画，此处按同一闭环判定直接推进）
    await p.evaluate(() => { const a = window.__caveProto;
      if (!a.scene.usedNodes.includes("upper_diamond")) a.scene.usedNodes.push("upper_diamond");
      if (!a.scene.clues.includes("lower_mural")) a.scene.clues.push("lower_mural");
      a.scene.muralState = "echo";
      a.checkChapterComplete(); });
  };

  // 1. 初始：仅第一章可进入，未点亮
  let s = await st();
  log.push("init: " + JSON.stringify(s.chambers));
  await snap("multi_01_initial.png");
  await evalFn(() => { window.__caveProto.chambers.overviewOpen = true; });
  await snap("multi_02_overview_initial.png");
  await evalFn(() => { window.__caveProto.chambers.overviewOpen = false; });

  // 2. 锁着的第二室洞窟门（二层回廊）不可通行
  await p.evaluate(() => window.__caveProto.moveTo(1071, 640));
  log.push("locked_gate: " + await act());
  log.push("after_locked_gate_current: " + (await st()).chambers.current);

  // 3. 完成第一章闭环 → 点亮第一室 + 开启第二室
  await completeCurrent();
  s = await st();
  log.push("after_ch1_complete: " + JSON.stringify(s.chambers));
  await snap("multi_03_ch1_lit.png");
  await evalFn(() => { window.__caveProto.chambers.overviewOpen = true; });
  await snap("multi_04_overview_after_ch1.png");
  await evalFn(() => { window.__caveProto.chambers.overviewOpen = false; });

  // 4. 走到二层回廊第二室洞窟门，按 E 进入第二室
  await p.evaluate(() => window.__caveProto.moveTo(1071, 640));
  log.push("enter_gate: " + await act());
  s = await st();
  log.push("in_ch2: " + JSON.stringify(s.chambers));
  await snap("multi_05_ch2_apsara.png");

  // 5. 完成第二章 → 点亮第二室 + 开启第三室
  await completeCurrent();
  s = await st();
  log.push("after_ch2_complete: " + JSON.stringify(s.chambers));

  // 6. 逐章推进到第五章全点亮
  for (let k = 3; k <= 5; k++) {
    await evalFn(idx => window.__caveProto.enterChamber(idx), k - 1);
    await completeCurrent();
    s = await st();
    log.push(`after_ch${k}_complete: ` + JSON.stringify(s.chambers.list.map(c => c.lit)));
  }
  await evalFn(() => { window.__caveProto.enterChamber(4); });
  await snap("multi_06_ch5_snow.png");
  await evalFn(() => { window.__caveProto.chambers.overviewOpen = true; });
  await snap("multi_07_overview_all_lit.png");

  log.push("errors: " + (errs.length ? errs.join(" | ") : "none"));
  fs.writeFileSync("C:\\Users\\Administrator\\multi_report.txt", log.join("\n"), "utf8");
  await b.close();
})().catch(e => fs.writeFileSync("C:\\Users\\Administrator\\multi_report.txt", "ERROR: " + e.stack, "utf8"));
