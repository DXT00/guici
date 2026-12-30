// 核验第一章鹿王壁画四状态接入实机效果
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
  const info = await p.evaluate(() => ({
    caveBgReady: window.__caveProto.assets.caveBgReady,
    muralReady: window.__caveProto.assets.muralReady
  }));
  // 镜头聚焦中心壁画
  await p.evaluate(() => {
    const a = window.__caveProto;
    a.moveTo(1960, 1180);
    a.scene.camera.x = 1960; a.scene.camera.y = 900; a.scene.camera.zoom = 0.82;
  });
  await p.waitForTimeout(250);

  // 状态1 残缺（初始 real, 无线索）
  await p.screenshot({ path: path.join(OUT, "mural_ingame_s1_damaged.png") });

  // 状态2 显现（有线索，real）
  await p.evaluate(() => { const s = window.__caveProto.scene; s.usedNodes.push("upper_diamond"); s.clues.push("lower_mural"); });
  await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(OUT, "mural_ingame_s2_emerging.png") });

  // 状态3 复原（echo，未点亮）
  await p.evaluate(() => { const a = window.__caveProto; a.scene.muralState = "echo"; });
  await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(OUT, "mural_ingame_s3_restored.png") });

  // 状态4 回响（完成任务点亮当前主室，echo）
  await p.evaluate(() => { const a = window.__caveProto; a.chambers.completeCurrent(); });
  await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(OUT, "mural_ingame_s4_echo.png") });

  // 下层隐藏残片
  await p.evaluate(() => {
    const a = window.__caveProto;
    a.depthSys.switchTo("lower", { x: 1500, y: 1580 }, "");
    a.scene.camera.x = 1500; a.scene.camera.y = 1400; a.scene.camera.zoom = 0.82;
  });
  await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(OUT, "mural_ingame_lower_fragment.png") });

  console.log(JSON.stringify({ ...info, errs }, null, 2));
  await b.close();
})();
