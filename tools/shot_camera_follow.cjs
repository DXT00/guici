// 核验：阿墨单根火炬 + 镜头贴近跟随（不再一上来全景）
const path = require("node:path");
const { chromium } = require("playwright-core");
const OUT = "E:\\龟兹小游戏\\guici\\assets\\chapter01\\backgrounds\\forest_entry\\preview";
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html");
  await p.waitForTimeout(1300);
  const init = await p.evaluate(() => ({ cam: window.__caveProto.scene.camera, player: window.__caveProto.scene.player }));
  await p.screenshot({ path: path.join(OUT, "cam_01_initial.png") });
  // 走到壁画附近，看镜头是否跟随过去
  await p.evaluate(() => window.__caveProto.moveTo(2038, 1180));
  await p.waitForTimeout(1400);
  const atMural = await p.evaluate(() => ({ cam: window.__caveProto.scene.camera, near: window.__caveProto.nearbyNode() }));
  await p.screenshot({ path: path.join(OUT, "cam_02_at_mural.png") });
  // 上到二层回廊
  await p.evaluate(() => window.__caveProto.moveTo(1311, 640));
  await p.waitForTimeout(1400);
  const upper = await p.evaluate(() => ({ cam: window.__caveProto.scene.camera, near: window.__caveProto.nearbyNode() }));
  await p.screenshot({ path: path.join(OUT, "cam_03_upper.png") });
  console.log(JSON.stringify({ init, atMural, upper, errs }, null, 2));
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
