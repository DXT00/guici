// 完整回环：上楼 → 下楼 → 往右走主室 → 回到坡脚 → 再上楼
const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  await p.goto("http://127.0.0.1:8080/cave_exploration_prototype.html");
  await p.waitForTimeout(1000);
  const st = () => p.evaluate(() => { const s = window.__caveProto.scene; return { x: +s.player.x.toFixed(1), y: +s.player.y.toFixed(1), onRamp: s.player.onRamp, latch: s.player.rampLatch }; });
  const hold = async (key, ms) => { await p.keyboard.down(key); await p.waitForTimeout(ms); await p.keyboard.up(key); };
  // 1) 主室地面走到坡脚再上楼
  await p.evaluate(() => window.__caveProto.moveTo(125, 1180));
  await hold("ArrowRight", 2600);
  console.log("1_up:", JSON.stringify(await st()));
  // 2) 下楼到坡底
  await hold("ArrowLeft", 3300);
  console.log("2_down:", JSON.stringify(await st()));
  // 3) 往右走主室地面（不能爬回坡）
  await hold("ArrowRight", 2200);
  console.log("3_right_main:", JSON.stringify(await st()));
  // 4) 再往左回到坡脚
  await hold("ArrowLeft", 2400);
  console.log("4_back_foot:", JSON.stringify(await st()));
  // 5) 再往右应能重新上楼
  await hold("ArrowRight", 2700);
  console.log("5_up_again:", JSON.stringify(await st()));
  console.log("errors:", errs.length ? errs.join(" | ") : "none");
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
