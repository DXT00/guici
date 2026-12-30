// 复现：上到二层后下楼梯，再往右走是否卡住
const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html");
  await p.waitForTimeout(1000);
  const st = () => p.evaluate(() => { const s = window.__caveProto.scene; return { x: +s.player.x.toFixed(1), y: +s.player.y.toFixed(1), onGround: s.player.onGround }; });
  // 从上层回廊 x=700,y=640 往左走下楼梯（左坡道 x 640->120）
  await p.evaluate(() => window.__caveProto.moveTo(640, 640));
  console.log("start upper:", JSON.stringify(await st()));
  await p.keyboard.down("ArrowLeft");
  for (let i = 0; i < 18; i++) { await p.waitForTimeout(180); console.log("L" + i, JSON.stringify(await st())); }
  await p.keyboard.up("ArrowLeft");
  const latch = await p.evaluate(() => ({ onRamp: window.__caveProto.scene.player.onRamp, latch: window.__caveProto.scene.player.rampLatch, latchX: window.__caveProto.scene.player.rampLatchX }));
  console.log("state_after_down:", JSON.stringify(latch));
  // 现在往右走
  await p.keyboard.down("ArrowRight");
  for (let i = 0; i < 14; i++) { await p.waitForTimeout(180); console.log("R" + i, JSON.stringify(await st())); }
  await p.keyboard.up("ArrowRight");
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
