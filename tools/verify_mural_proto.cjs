const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright-core");

const ROOT = "E:\\龟兹小游戏\\guici";
const OUT = path.join(ROOT, "assets/chapter01/backgrounds/forest_entry/preview");
const URL = "http://127.0.0.1:8080/mural_revival_deer_prototype.html";

(async () => {
  const b = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, args: ["--no-sandbox", "--disable-gpu"] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  p.on("console", m => { if (m.type() === "error") errs.push("console: " + m.text()); });
  p.on("response", r => { if (r.status() >= 400) errs.push("HTTP " + r.status() + " " + r.url()); });
  await p.goto(URL);
  await p.waitForTimeout(1500);

  const log = [];
  const snap = async name => { await p.waitForTimeout(220); await p.screenshot({ path: path.join(OUT, name) }); };
  const act = async (x, y) => p.evaluate(([x, y]) => {
    const a = window.__muralProto; a.moveTo(x, y); a.interact();
    return { res: a.getStats().stats.totalCollected, state: a.getState().mural.state, world: a.getState().world };
  }, [x, y]);

  await snap("proto_01_cave_damaged.png");

  // 洞窟观察壁画 -> 朝右 -> 入画
  await act(840);
  await p.evaluate(() => window.__muralProto.applyObservation("right"));
  const enter = await act(1010);
  log.push("enter_mural: " + JSON.stringify(enter));
  await snap("proto_02_forest_entry.png");

  // 区域 1：三条线索 + 图像记忆
  await act(420); await act(545); await act(720);
  const img = await act(760);
  log.push("image_memory: " + JSON.stringify(img));

  // 区域 2：小鹿线索 + 石块机关 + 纹样记忆
  await act(1120); await act(1280);
  const pat = await act(1620, 380);
  log.push("pattern_memory: " + JSON.stringify(pat));

  // 区域 3：石闸 + 色彩记忆
  await act(1920);
  const col = await act(2220);
  log.push("color_memory: " + JSON.stringify(col));

  // 区域 4：切换时间并收集三时刻线索 + 故事记忆
  // 初始 present；Q 依次 present -> future -> past
  await p.evaluate(() => window.__muralProto.moveTo(2750));
  await p.keyboard.press("q"); await p.keyboard.press("q"); // 现在 -> 未来 -> 过去
  await snap("proto_03_diamond_world.png");
  await act(2830, 490); // 过去
  await p.keyboard.press("q"); // 过去 -> 现在
  await act(3080, 420); // 现在
  await p.keyboard.press("q"); // 现在 -> 未来
  await act(3330, 470); // 未来
  const story = await act(3500, 510);
  log.push("story_memory: " + JSON.stringify(story));

  // 区域 5：核心图像关系谜题 + 返回石门
  const core = await act(3900);
  log.push("core_puzzle: " + JSON.stringify(core));
  await snap("proto_04_mural_restore.png");
  const back = await act(4250);
  log.push("return_cave: " + JSON.stringify(back));
  await p.waitForTimeout(1900);
  await snap("proto_06_ending.png");
  await p.keyboard.press("Escape");
  await p.evaluate(() => window.__muralProto.moveTo(880));
  await snap("proto_05_cave_restored.png");

  // 打开记忆册
  await p.keyboard.press("Escape");
  await p.keyboard.press("m");
  await p.waitForTimeout(250);
  await snap("proto_07_codex.png");
  const final = await p.evaluate(() => {
    const a = window.__muralProto, s = a.getState(), codex = a.getStats();
    return {
      world: s.world, state: s.mural.state, awakened: s.mural.awakened,
      memories: s.mural.memories, puzzles: s.mural.puzzles,
      clues: s.clues.length,
      totalCollected: codex.stats.totalCollected, totalDefined: codex.stats.totalDefined,
      completionRatio: codex.stats.completionRatio,
      byDiscoverySource: codex.stats.byDiscoverySource
    };
  });
  log.push("FINAL: " + JSON.stringify(final));
  log.push("errors: " + (errs.length ? errs.join(" | ") : "none"));
  fs.writeFileSync("C:\\Users\\Administrator\\proto_report.txt", log.join("\n"), "utf8");
  await b.close();
})().catch(e => {
  fs.writeFileSync("C:\\Users\\Administrator\\proto_report.txt", "ERROR: " + e.stack, "utf8");
});
