const fs = require("node:fs");
const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.goto("http://127.0.0.1:8080/mural_revival_deer_prototype.html");
  await p.waitForTimeout(1000);
  await p.evaluate(() => { const a = window.__muralProto; a.moveTo(840); a.interact(); a.applyObservation("right"); a.moveTo(1010); a.interact();
    const s = a.getState(); s.mural.puzzles.forestPath = true; s.player.x = 1400; s.player.y = 490; s.player.vy = 0; s.player.onGround = true; });
  const trace = [];
  await p.keyboard.down("Space");
  for (let i = 0; i < 60; i++) {
    await p.waitForTimeout(20);
    if (i === 4) await p.keyboard.up("Space");
    const st = await p.evaluate(() => { const s = window.__muralProto.getState(); return [ +s.player.y.toFixed(1), +s.player.vy.toFixed(1), s.player.onGround ]; });
    trace.push(i + ": " + st.join(" / "));
  }
  fs.writeFileSync("C:\\Users\\Administrator\\jump_trace.txt", trace.join("\n"), "utf8");
  await b.close();
})().catch(e => fs.writeFileSync("C:\\Users\\Administrator\\jump_trace.txt", "ERR:"+e.stack,"utf8"));
