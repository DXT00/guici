// 截图纸的镜头收束分镜：node shot_scene.cjs <idx>
const path = require("node:path");
const { chromium } = require("playwright-core");
const idx = +(process.argv[2] || 3);
const OUT = "E:\\龟兹小游戏\\guici\\assets/chapter01/backgrounds/forest_entry/preview";
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1400, height: 1180 } });
  const errs = [];
  p.on("pageerror", e => errs.push("pageerror: " + e.message));
  await p.goto("http://127.0.0.1:8080/prologue_grand_exploration_map.html", { waitUntil: "networkidle" });
  await p.click(`#scenes button[data-i="${idx}"]`);
  await p.waitForTimeout(400);
  const out = path.join(OUT, `grand_map_0${idx + 1}_scene.png`);
  await p.screenshot({ path: out, fullPage: true });
  console.log(JSON.stringify({ out, errs }));
  await b.close();
})();
