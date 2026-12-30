// 实测拱洞穿透 + 光柱贯通完整解谜闭环
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");
const ROOT = "E:\\龟兹小游戏\\guici";
const OUT = path.join(ROOT, "assets/chapter01/backgrounds/forest_entry/preview");
const URL = "http://127.0.0.1:8080/prologue_arch_light_playable.html";

(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push("pageerror: " + e.message));
  p.on("response", r => { if (r.status() >= 400) errs.push("HTTP " + r.status() + " " + r.url()); });
  await p.goto(URL); await p.waitForTimeout(1000);
  const log = [];
  const st = () => p.evaluate(() => window.__archProto.getState());
  const act = () => p.evaluate(() => window.__archProto.interact());
  const mv = x => p.evaluate(x => window.__archProto.moveTo(x), x);
  const setLight = i => p.evaluate(i => window.__archProto.setLight(i), i);
  const snap = async name => { await p.waitForTimeout(220); await p.screenshot({ path: path.join(OUT, name) }); };
  const waitTrans = async () => { await p.waitForTimeout(900); };

  log.push("init: " + JSON.stringify(await st()));
  await snap("arch_01_init.png");

  // 光柱未对准时，试图穿左拱洞应被拒
  await mv(280); await setLight(1);
  log.push("wrong_light_portal: " + await act() + " -> " + JSON.stringify(await st()));
  await p.keyboard.press("r"); await p.waitForTimeout(200);

  // 1. 光柱对准左拱洞，穿到上层
  await setLight(0); await mv(280);
  log.push("portal_up_target: " + (await st()).target);
  await act(); await waitTrans();
  log.push("after_portal_up: " + JSON.stringify(await st()));
  await snap("arch_02_upper.png");

  // 2. 上层观察券顶菱格 → 图像记忆
  await mv(640);
  log.push("image_target: " + (await st()).target);
  await act();
  log.push("after_image: " + JSON.stringify(await st()));

  // 3. 光柱移到右拱洞，从右拱洞穿回下层
  await setLight(2); await mv(1000);
  log.push("portal_down_target: " + (await st()).target);
  await act(); await waitTrans();
  log.push("after_portal_down: " + JSON.stringify(await st()));

  // 4. 下层右光揭示颜料龛 → 色彩记忆
  await mv(1140);
  log.push("color_target: " + (await st()).target);
  await act();
  log.push("after_color: " + JSON.stringify(await st()));
  await snap("arch_03_color.png");

  // 5. 光柱移到中拱洞，到壁画前点亮
  await setLight(1); await mv(640);
  log.push("mural_target: " + (await st()).target);
  await act(); await p.waitForTimeout(2200);
  log.push("after_mural: " + JSON.stringify(await st()));
  await snap("arch_04_ending.png");

  log.push("errors: " + (errs.length ? errs.join(" | ") : "none"));
  fs.writeFileSync("C:\\Users\\Administrator\\arch_report.txt", log.join("\n"), "utf8");
  await b.close();
})().catch(e => fs.writeFileSync("C:\\Users\\Administrator\\arch_report.txt", "ERROR: " + e.stack, "utf8"));
