const { chromium } = require("playwright-core");
const path = require("path");
const OUT = "E:/龟兹小游戏/guici/assets/chapter01/backgrounds/forest_entry/preview/";

(async () => {
  const b = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html");
  await p.waitForTimeout(1000);

  async function shot(name, x, y, wait) {
    await p.evaluate(([px, py]) => window.__caveProto.moveTo(px, py), [x, y]);
    await p.waitForTimeout(wait || 1600);
    await p.screenshot({ path: OUT + name });
  }
  await shot("edge_left_main.png", 140, 1180, 2000);
  await shot("edge_right_main.png", 2250, 1180, 2000);
  await shot("edge_left_upper.png", 640, 640, 2000);
  await shot("edge_right_upper.png", 2400, 640, 2000);

  const info = await p.evaluate(() => {
    const s = window.__caveProto.scene;
    return { cam: s.camera, px: s.player.x, py: s.player.y, scroll: window.__caveProto.canvas ? 0 : 0 };
  });
  console.log(JSON.stringify(info));
  await b.close();
})();
