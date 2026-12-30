// 实测：从主室右下鹿王壁画入画 → 接上有小鹿引导的画中森林剧情（mural_revival_deer_prototype.html）
// → 走完五区域唤醒壁画 → 结局按钮回石窟点亮第一章、开启第二章；二层不再进第一章。
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");
const ROOT = "E:\\龟兹小游戏\\guici";
const OUT = path.join(ROOT, "assets/chapter01/backgrounds/forest_entry/preview");
const CAVE = "http://127.0.0.1:8080/cave_exploration_prototype.html";

(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  p.on("response", r => { if (r.status() >= 400) errs.push("HTTP " + r.status() + " " + r.url()); });
  const log = [];
  const snap = async name => { await p.waitForTimeout(240); await p.screenshot({ path: path.join(OUT, name) }); };
  const near = () => p.evaluate(() => { const n = window.__caveProto.nearbyNode(); return n ? { id: n.id, type: n.type, chapter: n.chapter, title: n.title } : null; });
  // mural_revival 节点交互：moveTo + interact
  const act = async (x, y) => p.evaluate(([x, y]) => {
    const a = window.__muralProto; a.moveTo(x, y); a.interact();
    const s = a.getState();
    return { collected: a.getStats().stats.totalCollected, muralState: s.mural.state, world: s.world, awakened: s.mural.awakened };
  }, [x, y]);

  // ---------- A. 序章石窟：二层不再有第一章门，第一章入口只在鹿王壁画 ----------
  await p.goto(CAVE); await p.waitForTimeout(1300);
  await p.evaluate(() => window.__caveProto.moveTo(838, 640));
  log.push("A1_2f_x838_old_ch1_door: " + JSON.stringify(await near()));
  await snap("ch1_01_no_2f_door.png");
  const doors = [];
  for (const x of [1071, 1311, 1656, 2007]) {
    await p.evaluate(xx => window.__caveProto.moveTo(xx, 640), x);
    const n = await near();
    doors.push(x + ":" + (n ? n.type + "#" + n.chapter : "null"));
  }
  log.push("A2_2f_doors: " + doors.join(" | "));
  await p.evaluate(() => window.__caveProto.moveTo(1071, 640));
  log.push("A3_interact_locked_ch2_door: " + await p.evaluate(() => window.__caveProto.interact()));
  log.push("A4_overview_choose_ch1: " + await p.evaluate(() => window.__caveProto.chooseFromOverview(0)) + " current=" + await p.evaluate(() => window.__caveProto.chambers.current));

  // ---------- B. 主室右下鹿王壁画：走近出现入画提示 ----------
  await p.evaluate(() => window.__caveProto.moveTo(2038, 1180));
  await p.waitForTimeout(900);
  log.push("B1_near_mural: " + JSON.stringify(await near()));
  await snap("ch1_02_mural_prompt.png");

  // ---------- C. 按 E 触碰入画 → 直接落在有小鹿的画中森林入口 ----------
  await p.keyboard.press("KeyE");
  await p.waitForTimeout(320);
  await snap("ch1_02b_mural_fade.png");
  await p.waitForURL(/mural_revival_deer_prototype\.html/, { timeout: 6000 });
  await p.waitForTimeout(1900);
  log.push("C1_url: " + p.url());
  const cState = await p.evaluate(() => ({
    world: window.__muralProto.getState().world,
    x: Math.round(window.__muralProto.getState().player.x),
    companion: window.__muralProto.companion.getBehavior()
  }));
  log.push("C2_forest_entry_with_fawn: " + JSON.stringify(cState));
  await snap("ch1_03_forest_entry_fawn.png");

  // ---------- D. 走通有小鹿引导的画中森林剧情（跳过本页自带的现实洞窟观察） ----------
  // 区域 1：三条线索 + 图像记忆
  await act(420); await act(545); await act(720);
  log.push("D1_image_memory: " + JSON.stringify(await act(760)));
  // 区域 2：小鹿线索 + 石块机关 + 纹样记忆
  await act(1120); await act(1280);
  log.push("D2_pattern_memory: " + JSON.stringify(await act(1620, 380)));
  // 区域 3：石闸 + 色彩记忆
  await act(1920);
  log.push("D3_color_memory: " + JSON.stringify(await act(2220)));
  // 区域 4：切换时间并收集三时刻线索 + 故事记忆（初始 present；Q 依次 present->future->past）
  await p.evaluate(() => window.__muralProto.moveTo(2750));
  await p.keyboard.press("q"); await p.keyboard.press("q"); // 现在 -> 未来 -> 过去
  await snap("ch1_04_diamond_world.png");
  await act(2830, 490); // 过去
  await p.keyboard.press("q"); // 过去 -> 现在
  await act(3080, 420); // 现在
  await p.keyboard.press("q"); // 现在 -> 未来
  await act(3330, 470); // 未来
  log.push("D4_story_memory: " + JSON.stringify(await act(3500, 510)));
  // 区域 5：核心图像关系谜题 + 返回石门 → 唤醒壁画
  log.push("D5_core_puzzle: " + JSON.stringify(await act(3900)));
  await snap("ch1_05_mural_restore.png");
  log.push("D6_return_cave_awaken: " + JSON.stringify(await act(4250)));
  await p.waitForTimeout(1900);
  const returnShown = await p.evaluate(() => document.getElementById("returnBar").classList.contains("show"));
  log.push("D7_return_bar_shown: " + returnShown + " text=" + await p.textContent("#returnBar"));
  await snap("ch1_06_story_done.png");

  // ---------- E. 结局「回到石窟」→ 序章石窟：第一章点亮、第二章开启、壁画回响态 ----------
  await p.click("#returnBar");
  await p.waitForURL(/cave_exploration_prototype\.html\?ch1=lit/, { timeout: 6000 });
  await p.waitForTimeout(1900);
  log.push("E1_url: " + p.url());
  let s = await p.evaluate(() => window.__caveProto.getState());
  log.push("E2_state: " + JSON.stringify({ current: s.chambers.current, list: s.chambers.list, player: { x: Math.round(s.player.x), y: s.player.y }, muralState: s.muralState }));
  log.push("E3_near_mural_after_lit: " + JSON.stringify(await near()));
  await snap("ch1_07_back_lit.png");

  // ---------- F. 二层第二室门已解锁，可进入第二章（鹿王壁画保持复原态） ----------
  await p.keyboard.press("KeyC"); await p.waitForTimeout(300);
  await snap("ch1_08_overview_after_ch1.png");
  await p.keyboard.press("Escape"); await p.waitForTimeout(250);
  await p.evaluate(() => window.__caveProto.moveTo(1071, 640));
  await p.waitForTimeout(500);
  log.push("F1_near_ch2_door: " + JSON.stringify(await near()));
  await snap("ch1_09_ch2_door_unlocked.png");
  await p.keyboard.press("KeyE");
  await p.waitForTimeout(900);
  s = await p.evaluate(() => window.__caveProto.getState());
  log.push("F2_after_enter_ch2: " + JSON.stringify({ current: s.chambers.current, muralState: s.muralState, lit: s.chambers.list.map(c => c.lit), unlocked: s.chambers.list.map(c => c.unlocked) }));
  await snap("ch1_10_in_ch2_mural_restored.png");

  log.push("errors: " + (errs.length ? errs.join(" | ") : "none"));
  const report = log.join("\n");
  fs.writeFileSync("C:\\Users\\Administrator\\mural_ch1_report.txt", report, "utf8");
  console.log(report);
  await b.close();
})().catch(e => { const msg = "ERROR: " + e.stack; fs.writeFileSync("C:\\Users\\Administrator\\mural_ch1_report.txt", msg, "utf8"); console.log(msg); process.exit(1); });
