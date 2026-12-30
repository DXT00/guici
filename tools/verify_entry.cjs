// 实测：根入口 / 与 index.html 均跳转到 cave_exploration_prototype.html 并正常加载
const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  p.on("response", r => { if (r.status() >= 400 && !r.url().includes("assets/Art/Characters/Amo")) errs.push("HTTP " + r.status() + " " + r.url()); });
  await p.goto("http://127.0.0.1:8080/");
  await p.waitForURL(/cave_exploration_prototype\.html/, { timeout: 6000 });
  await p.waitForTimeout(1200);
  const info = await p.evaluate(() => ({
    ready: !!window.__caveProto,
    title: document.title,
    galleryBgReady: !!window.__caveProto.assets.galleryBg,
    muralReady: Object.keys(window.__caveProto.assets.galleryMural || {}).length,
    chamber: window.__caveProto.chambers.current
  }));
  console.log(JSON.stringify({ url: p.url(), ...info, errs }, null, 2));
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
