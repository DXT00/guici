// 通用页面截图：node tools/shot_page.cjs <url> <outPath> [width] [height] [waitMs]
const path = require("node:path");
const { chromium } = require("playwright-core");
(async () => {
  const [url, out, w = "1400", h = "1200", wait = "900"] = process.argv.slice(2);
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  const errs = [];
  p.on("pageerror", e => errs.push("pageerror: " + e.message));
  p.on("console", m => { if (m.type() === "error") errs.push("console: " + m.text()); });
  p.on("response", r => { if (r.status() >= 400) errs.push("HTTP " + r.status() + " " + r.url()); });
  await p.goto(url, { waitUntil: "networkidle" }).catch(e => errs.push("goto: " + e.message));
  await p.waitForTimeout(+wait);
  await p.screenshot({ path: out, fullPage: true });
  console.log(JSON.stringify({ out, errs }, null, 2));
  await b.close();
})();
