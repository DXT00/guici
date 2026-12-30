// 截接入正式分层图后的洞窟原型（现实态 / 回响态 / 切换程序化对照）
const path = require("node:path");
const { chromium } = require("playwright-core");
const OUT = "E:\\龟兹小游戏\\guici\\assets\\chapter01\\backgrounds\\forest_entry\\preview";
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push("pageerror: " + e.message));
  p.on("response", r => { if (r.status() >= 400) errs.push("HTTP " + r.status() + " " + r.url()); });
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html", { waitUntil: "networkidle" });
  await p.waitForTimeout(1200);
  const ready = await p.evaluate(() => window.__caveProto.assets.caveBgReady);
  await p.screenshot({ path: path.join(OUT, "cave_bg_real.png") });
  // 回响态（建筑图模式下中心壁画已改为第一章入画入口，这里直接切状态截图）
  await p.evaluate(() => { window.__caveProto.scene.muralState = "echo"; });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, "cave_bg_echo.png") });
  // 程序化对照
  await p.keyboard.press("g");
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(OUT, "cave_bg_procedural.png") });
  console.log(JSON.stringify({ caveBgReady: ready, errs }, null, 2));
  await b.close();
})();
