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

  const stages = [
    ["s1", () => { }],
    ["s2", () => { const s = window.__caveProto.scene; s.usedNodes.push("upper_diamond"); }],
    ["s3", () => { const s = window.__caveProto.scene; s.usedNodes.push("lower_mural_dummy"); s.clues.push("lower_mural"); s.muralState = "echo"; }],
    ["s4", () => { const a = window.__caveProto; a.scene.clues.push("lower_mural"); a.scene.muralState = "echo"; a.chambers.chambers[0].lit = true; }]
  ];
  for (const [name, fn] of stages) {
    await p.evaluate(fn);
    await p.evaluate(() => window.__caveProto.moveTo(1900, 1180));
    await p.waitForTimeout(1500);
    await p.screenshot({ path: OUT + "v2_mural_" + name + ".png" });
  }
  console.log(JSON.stringify({ errs }));
  await b.close();
})();
