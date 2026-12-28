const fs = require("node:fs");
const { chromium } = require("playwright-core");
const URL = "http://127.0.0.1:8080/mural_revival_deer_prototype.html";
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(URL); await p.waitForTimeout(1200);
  const out = [];
  await p.evaluate(() => { const a = window.__muralProto; a.moveTo(840); a.interact(); a.applyObservation("right"); a.moveTo(1010); a.interact();
    window.__muralProto.getState().mural.puzzles.forestPath = true; });
  await p.waitForTimeout(300);

  // 模拟玩家：从 start 起跳，向右移动到 targetX 附近松开，等落地
  const hop = async (startX, startY, targetX, label, expectY) => {
    await p.evaluate(([x, y]) => { const s = window.__muralProto.getState();
      s.player.x = x; s.player.y = y; s.player.vy = 0; s.player.onGround = true; }, [startX, startY]);
    await p.waitForTimeout(120);
    await p.keyboard.down("Space"); await p.waitForTimeout(55); await p.keyboard.up("Space");
    await p.keyboard.down("ArrowRight");
    // 轮询到目标位置就松右
    for (let i = 0; i < 40; i++) {
      await p.waitForTimeout(18);
      const x = await p.evaluate(() => window.__muralProto.getState().player.x);
      if (x >= targetX) break;
    }
    await p.keyboard.up("ArrowRight");
    await p.waitForTimeout(900);
    const st = await p.evaluate(() => { const s = window.__muralProto.getState();
      return { x: +s.player.x.toFixed(1), y: +s.player.y.toFixed(1), on: s.player.onGround }; });
    out.push(`${label}: (${startX},${startY}) -> ${JSON.stringify(st)} ${st.y === expectY ? "OK" : "FAIL"}`);
    return st;
  };
  const r1 = await hop(1080, 590, 1140, "地面 -> 平台1(y=510)", 510);
  const r2 = await hop(1180, 510, 1360, "平台1 -> 平台2(y=450)", 450);
  const r3 = await hop(1480, 450, 1600, "平台2 -> 平台3(y=380)", 380);
  await p.screenshot({ path: "E:\\龟兹小游戏\\guici\\assets\\chapter01\\backgrounds\\forest_entry\\preview\\proto_platform_fix.png" });
  out.push(`errors: ${errs.length ? errs.join("|") : "none"}`);
  out.push(`PASS: ${r1.y === 510 && r2.y === 450 && r3.y === 380}`);
  fs.writeFileSync("C:\\Users\\Administrator\\jump_report.txt", out.join("\n"), "utf8");
  await b.close();
})().catch(e => fs.writeFileSync("C:\\Users\\Administrator\\jump_report.txt", "ERROR: " + e.stack, "utf8"));
