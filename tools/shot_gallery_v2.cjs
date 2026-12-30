const { chromium } = require("playwright-core");
const OUT = "E:/龟兹小游戏/guici/assets/chapter01/backgrounds/forest_entry/preview/";

(async () => {
  const b = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html");
  await p.waitForTimeout(1200);

  async function shot(name, x, y, wait) {
    await p.evaluate(([px, py]) => window.__caveProto.moveTo(px, py), [x, y]);
    await p.waitForTimeout(wait || 1500);
    await p.screenshot({ path: OUT + name });
  }

  await shot("v2_left_lower.png", 150, 1180, 1800);
  await shot("v2_right_lower.png", 2265, 1180, 1800);
  await shot("v2_left_upper.png", 660, 640, 1800);
  await shot("v2_right_upper.png", 2260, 640, 1800);
  await shot("v2_stair_mid.png", 380, 910, 1800);
  await shot("v2_stair_low.png", 200, 1180, 1800);
  const info = await p.evaluate(() => {
    const s = window.__caveProto.scene;
    return { cam: { x: +s.camera.x.toFixed(1), y: +s.camera.y.toFixed(1), zoom: +s.camera.zoom.toFixed(2) }, errs: [] };
  });
  console.log(JSON.stringify({ info, errs }));
  await b.close();
})();
