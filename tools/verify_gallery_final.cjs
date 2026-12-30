const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html");
  await p.waitForTimeout(900);
  // 右边界限制
  await p.evaluate(() => window.__caveProto.moveTo(2100, 1180));
  await p.keyboard.down("ArrowRight"); await p.waitForTimeout(1600); await p.keyboard.up("ArrowRight");
  const rightX = await p.evaluate(() => window.__caveProto.scene.player.x);
  // 左门是否已移除交互（x=190 应无 gate 节点）
  await p.evaluate(() => window.__caveProto.moveTo(190, 1180));
  const leftGate = await p.evaluate(() => { const n = window.__caveProto.nearbyNode(); return n ? n.type : null; });
  // 鹿王壁画四状态图就绪
  const muralReady = await p.evaluate(() => Object.keys(window.__caveProto.assets.galleryMural || {}).length);
  console.log(JSON.stringify({ rightX: +rightX.toFixed(1), leftGate, muralReady, errs }, null, 2));
  await b.close();
})();
