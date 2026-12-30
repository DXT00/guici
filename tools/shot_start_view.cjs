// 截起点视角（相机在初始位置）核验整体叠层
const path = require("node:path");
const { chromium } = require("playwright-core");
const OUT = "E:\\龟兹小游戏\\guici\\assets\\chapter01\\backgrounds\\forest_entry\\preview";
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push("pageerror: " + e.message));
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html", { waitUntil: "networkidle" });
  await p.waitForTimeout(1200);
  await p.evaluate(() => {
    const a = window.__caveProto;
    a.scene.camera.x = 1240; a.scene.camera.y = 858; a.scene.camera.zoom = 0.56;
  });
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(OUT, "cave_bg_start_view.png") });
  console.log(JSON.stringify({ errs }, null, 2));
  await b.close();
})();
