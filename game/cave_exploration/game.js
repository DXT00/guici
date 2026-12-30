/* 《龟兹：壁中梦》立体洞窟探索原型 · 主控制器
 * 组装 9 类模块，驱动输入、物理、镜头、交互与渲染。独立运行。
 */
(function () {
  "use strict";
  const D = window.GuiciCaveData, S = window.GuiciCaveSystems, R = window.GuiciCaveRender;
  const c = document.getElementById("cave"), g = c.getContext("2d");

  const scene = new S.CaveScene();
  scene.useSourcedBg = false; // 主版本默认程序化自绘；G 键可切正式分层图对照
  const collision = new S.CaveCollision(D);
  const depthSys = new S.CaveDepth(scene);
  const camera = new S.CaveCamera(D);
  const occlusion = new S.CaveOcclusion(D);
  const lighting = new S.CaveLighting();
  const mural = new S.MuralSystem(scene);
  const audio = new S.CaveAudio();
  const chambers = new S.ChamberSystem(D);
  const sys = { scene, collision, depth: depthSys, camera, occlusion, lighting,
    mural, audio, chambers, LAYER_PARALLAX: S.LAYER_PARALLAX };

  const assets = { idle: null, walk: null, caveBg: {}, caveBgReady: 0 };
  const veil = document.getElementById("veil"); // 入画 / 回窟 暖金过渡遮罩
  let enteringMural = false;
  function loadImg(src, key) { const i = new Image(); i.decoding = "async"; i.onload = () => { assets[key] = i; }; i.src = src; }
  loadImg("assets/amo/idle/amo_idle.png", "idle");
  loadImg("assets/amo/walk/amo_walk.png", "walk");
  // 序章石窟主室 6 张正式分层背景（就绪后按视差叠加，缺图回退程序化）
  const CAVE_BG = {
    "01": "assets/chapter01/backgrounds/cave/distant/bg_cave_01_warm_sky_peaks.png",
    "02": "assets/chapter01/backgrounds/cave/distant/bg_cave_02_waterfall_mist.png",
    "03": "assets/chapter01/backgrounds/cave/midground/bg_cave_03_apsara.png",
    "04": "assets/chapter01/backgrounds/cave/midground/bg_cave_04_vault_diamonds.png",
    "05": "assets/chapter01/backgrounds/cave/midground/bg_cave_05_wall_arches.png",
    "06": "assets/chapter01/backgrounds/cave/midground/bg_cave_06_thousand_buddha_niches.png"
  };
  // 追加 08~16 正式近/前景层（07 为整幅备选底图，不载入；14 为正式龟兹方柱）
  Object.assign(CAVE_BG, {
    "08": "assets/chapter01/backgrounds/cave/midground/bg_cave_08_autumn_tree.png",
    "09": "assets/chapter01/backgrounds/cave/near/bg_cave_09_floor.png",
    "10": "assets/chapter01/backgrounds/cave/near/bg_cave_10_stairs.png",
    "11": "assets/chapter01/backgrounds/cave/near/bg_cave_11_upper_gallery.png",
    "12": "assets/chapter01/backgrounds/cave/near/bg_cave_12_lower_passage.png",
    "13": "assets/chapter01/backgrounds/cave/near/bg_cave_13_gates.png",
    "15": "assets/chapter01/backgrounds/cave/foreground/bg_cave_15_foreground_rocks.png",
    "16": "assets/chapter01/backgrounds/cave/atmosphere/bg_cave_16_mist_dust.png",
    "14": "assets/chapter01/backgrounds/cave/foreground/bg_cave_14_foreground_pillars.png"
  });
  for (const [k, src] of Object.entries(CAVE_BG)) {
    const img = new Image(); img.decoding = "async";
    img.onload = () => { assets.caveBg[k] = img; assets.caveBgReady++; };
    img.src = src;
  }
  // 第一章鹿王壁画四状态（残缺/显现/复原/回响，用户定稿 + 派生，1536x864 同构图）
  const MURAL_STATES = {
    s1: "assets/chapter01/props/mural/ml_ch1_state1_damaged.png",
    s2: "assets/chapter01/props/mural/ml_ch1_state2_emerging.png",
    s3: "assets/chapter01/props/mural/ml_ch1_state3_restored.png",
    s4: "assets/chapter01/props/mural/ml_ch1_state4_echo.png"
  };
  assets.mural = {}; assets.muralReady = 0;
  for (const [k, src] of Object.entries(MURAL_STATES)) {
    const img = new Image(); img.decoding = "async";
    img.onload = () => { assets.mural[k] = img; assets.muralReady++; };
    img.src = src;
  }
  // 用户指定的两层石窟建筑背景图（世界 1.0 层，提供回廊/拱门/券顶/下层拱洞）；楼梯由程序化自建
  assets.galleryBg = null;
  { const img = new Image(); img.decoding = "async"; img.onload = () => { assets.galleryBg = img; };
    img.src = "assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png"; }
  // 光影适配到建筑图右下壁画框的鹿王壁画四状态
  assets.galleryMural = {};
  for (const k of [1, 2, 3, 4]) {
    const img = new Image(); img.decoding = "async";
    img.onload = () => { assets.galleryMural["s" + k] = img; };
    img.src = "assets/chapter01/backgrounds/cave/near/ml_ch1_gallery_s" + k + ".png";
  }

  const keys = { left: false, right: false, jump: false };
  let focus = null, focusUntil = 0, last = 0;
  function setKey(code, down) {
    if (["ArrowLeft", "KeyA"].includes(code)) keys.left = down;
    else if (["ArrowRight", "KeyD"].includes(code)) keys.right = down;
    else if (["Space", "ArrowUp", "KeyW"].includes(code)) keys.jump = down;
  }
  window.addEventListener("keydown", e => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space", "Tab"].includes(e.code)) e.preventDefault();
    if (e.repeat) { setKey(e.code, true); return; }
    if (e.code === "KeyR") {
      scene.reset(); chambers.reset(); focus = null;
      scene.say("洞窟探索已重置，仅第一章主室点亮。"); return;
    }
    if (e.code === "KeyG") { // 建筑图背景 / 程序化自绘 对照切换
      scene.useSourcedBg = scene.useSourcedBg === "gallery_off" ? false : "gallery_off";
      return;
    }
    if (e.code === "KeyC" || e.code === "Tab") { chambers.overviewOpen = !chambers.overviewOpen; return; }
    if (chambers.overviewOpen) {
      if (/^Digit[1-5]$/.test(e.code)) { chooseFromOverview(+e.code.slice(5) - 1); return; }
      if (e.code === "Escape") { chambers.overviewOpen = false; return; }
      return;
    }
    if (e.code === "KeyE" || e.code === "Enter") { interact(); return; }
    setKey(e.code, true);
  });

  // 总览点击选择主室
  c.addEventListener("pointerdown", e => {
    if (!chambers.overviewOpen) return;
    const rect = c.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * D.VIEW.W;
    const y = (e.clientY - rect.top) / rect.height * D.VIEW.H;
    const gap = 228, startX = D.VIEW.W / 2 - gap * 2;
    for (let i = 0; i < D.CHAMBERS.length; i++) {
      const cx = startX + i * gap;
      if (Math.abs(x - cx) < 92 && y > 220 && y < 590) { chooseFromOverview(i); return; }
    }
  });
  window.addEventListener("keyup", e => setKey(e.code, false));
  window.addEventListener("blur", () => { keys.left = keys.right = keys.jump = false; });

  document.querySelectorAll("[data-k]").forEach(b => {
    const k = b.dataset.k;
    b.addEventListener("pointerdown", e => {
      e.preventDefault();
      if (k === "action") interact();
      else if (k === "overview") chambers.overviewOpen = !chambers.overviewOpen;
      else if (k === "jump") keys.jump = true;
      else keys[k] = true;
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(ev =>
      b.addEventListener(ev, () => {
        if (k === "jump") keys.jump = false;
        else if (k !== "action") keys[k] = false;
      }));
  });

  function galleryModeOn() {
    return scene.depth === D.DEPTH.MAIN && !!assets.galleryBg && scene.useSourcedBg !== "gallery_off";
  }

  function nearbyNode() {
    const s = scene;
    const galleryOn = galleryModeOn();
    const node = D.NODES.find(n => {
      if (n.depth !== s.depth) return false;
      if (s.usedNodes.includes(n.id)) return false;
      // 建筑图模式：中心壁画不再是“回响开关”，第一章改为右下鹿王壁画入画进入
      if (galleryOn && n.id === "center_mural") return false;
      return Math.abs(s.player.x - n.x) < n.area && Math.abs(s.player.y - n.y) < 150;
    });
    if (node) return node;
    // 建筑图模式：主室右下鹿王壁画 = 第一章《鹿王森林》入口（触碰入画，接上森林入口的故事）
    if (galleryOn) {
      const me = D.MURAL_ENTRY;
      if (Math.abs(s.player.x - me.x) < me.area && Math.abs(s.player.y - me.y) < 150) {
        const ch = D.CHAMBERS[me.chapter];
        return { ...me, title: chambers.isLit(me.chapter)
          ? "鹿王壁画 · 重入" + ch.chapter + "《" + ch.name + "》"
          : "触碰鹿王壁画 · 入画进入" + ch.chapter + "《" + ch.name + "》" };
      }
    }
    // 二层石窟回廊的洞窟门（第二至五章入口，可反复通行；需玩家在上层回廊 y=UPPER）
    if (s.depth === D.DEPTH.MAIN && Math.abs(s.player.y - D.FLOORS.UPPER) < 150) {
      const door = D.CHAPTER_DOORS.find(d => Math.abs(s.player.x - d.x) < d.area);
      if (door) {
        const unlocked = chambers.isUnlocked(door.chapter);
        const ch = D.CHAMBERS[door.chapter];
        return { ...door, title: unlocked
          ? "进入 " + ch.chapter + " · " + ch.name + "（" + ch.motto + "）"
          : ch.chapter + " · " + ch.name + " 洞窟未开发 · 需先点亮前一章" };
      }
    }
    // 主室石门（不进 usedNodes，可反复通行）；建筑图模式已移除左右程序化石门，走上层洞窟门进章节
    if (s.depth === D.DEPTH.MAIN && !galleryOn) {
      const gate = D.CHAMBER_GATES.find(gt =>
        Math.abs(s.player.x - gt.x) < gt.area && Math.abs(s.player.y - gt.y) < 150);
      if (gate) {
        const target = chambers.current + gate.dir;
        const unlocked = chambers.isUnlocked(target);
        return { ...gate, title: unlocked
          ? (gate.dir > 0 ? "进入 " + chambers.get(target).chapter + " · " + chambers.get(target).name
                          : "返回 " + chambers.get(target).chapter + " · " + chambers.get(target).name)
          : "石门封印 · 需先点亮当前主室" };
      }
    }
    return null;
  }

  /** 本室核心闭环达成：观察券顶 + 下层线索 + 壁画回响 → 点亮本室并开启下一主室 */
  function checkChapterComplete() {
    const done = scene.muralState === D.STATE.ECHO
      && scene.clues.includes("lower_mural")
      && scene.usedNodes.includes("upper_diamond");
    if (!done) return null;
    const res = chambers.completeCurrent();
    if (res && res.firstTime) {
      audio.cue("echo", scene.depth);
      if (res.opened) {
        scene.say(`${res.lit.chapter}《${res.lit.name}》壁画点亮，${res.opened.chapter} · ${res.opened.name} 主室已开启！按 C 查看石窟总览。`, 6000);
        return "chamber:opened:" + res.opened.id;
      }
      scene.say(`${res.lit.chapter}《${res.lit.name}》壁画点亮，五主室全部复苏。`, 6000);
      return "chamber:all_lit";
    }
    return null;
  }

  /** 进入指定主室（仅已解锁），重置本室探索状态并切换主题 */
  function enterChamber(idx) {
    if (!chambers.enter(idx)) {
      scene.say("该主室尚未点亮开启，需先完成前一章。", 3000);
      return false;
    }
    const ch = chambers.get();
    scene.depth = D.DEPTH.MAIN;
    scene.muralState = D.STATE.REAL;
    scene.clues = [];
    scene.usedNodes = [];
    scene.player.x = 1240; scene.player.y = D.FLOORS.MAIN; scene.player.vy = 0; scene.player.onGround = true;
    scene.camera.x = 1240; scene.camera.y = D.FLOORS.MAIN - 180; scene.camera.zoom = 1.0;
    focus = null; focusUntil = 0;
    chambers.overviewOpen = false;
    audio.cue("portal", scene.depth);
    scene.say(`${ch.chapter} · ${ch.name}（${ch.motto}）：${ch.lit ? "壁画已点亮" : "壁画沉睡，待点亮"}`, 4600);
    return true;
  }

  /** 石窟总览选择主室：第一章只能从鹿王壁画入画，不在总览里直接跳入 */
  function chooseFromOverview(i) {
    if (i === 0) {
      chambers.overviewOpen = false;
      focus = null; focusUntil = 0;
      scene.say("第一章《鹿王森林》需在石窟中入画：走到主室右下方的鹿王壁画前，按 E 触碰进入。", 5200);
      audio.cue("clue", scene.depth);
      return false;
    }
    return enterChamber(i);
  }

  /** 从鹿王壁画入画进入第一章：暖金过渡后接入有小鹿引导的画中森林剧情（mural_revival_deer_prototype.html） */
  function enterChapterOneFromMural() {
    if (enteringMural) return "mural:entering";
    enteringMural = true;
    audio.cue("portal", scene.depth);
    scene.say("鹿王壁画的颜色像水一样荡开——阿墨举起火炬，踏入了有小鹿的画中森林。", 2400);
    if (veil) veil.classList.add("show");
    setTimeout(() => { location.href = "mural_revival_deer_prototype.html?from=mural&start=forest"; }, 760);
    return "mural:enter_ch1";
  }

  function interact() {
    const node = nearbyNode();
    if (!node) { audio.cue("clue", scene.depth); return null; }
    if (node.type === "mural_entry") return enterChapterOneFromMural();
    if (node.type === "chapter_door") {
      const idx = node.chapter;
      if (!chambers.isUnlocked(idx)) {
        const ch = D.CHAMBERS[idx];
        scene.say(`${ch.chapter} · ${ch.name} 的洞窟尚未开发——先走完并点亮前一章壁画。`, 3600);
        audio.cue("clue", scene.depth);
        return "door:locked:" + idx;
      }
      enterChamber(idx);
      return "door:" + idx;
    }
    if (node.type === "chamber_gate") {
      const res = chambers.move(node.dir);
      if (!res.ok) {
        const next = chambers.get(chambers.current + node.dir);
        scene.say(next && !next.lit
          ? `通往${next.chapter} · ${next.name}的石门仍封印着——先点亮当前主室壁画。`
          : "已到石窟尽头。", 3600);
        audio.cue("clue", scene.depth);
        return "gate:locked";
      }
      enterChamber(res.target);
      return "gate:" + res.target;
    }
    if (node.type === "mural") {
      const st = mural.toggle();
      audio.cue("echo", scene.depth);
      focus = "mural"; focusUntil = scene.time + 2.0;
      scene.usedNodes.push(node.id);
      checkChapterComplete();
      return st;
    }
    if (node.type === "observe") {
      scene.say(node.hint, 4000); audio.cue("clue", scene.depth);
      focus = "upper"; focusUntil = scene.time + 1.6;
      scene.usedNodes.push(node.id);
      checkChapterComplete();
      return "observe";
    }
    if (node.type === "clue") {
      if (!scene.clues.includes(node.id)) scene.clues.push(node.id);
      scene.say(node.hint, 4000); audio.cue("clue", scene.depth);
      scene.usedNodes.push(node.id);
      checkChapterComplete();
      return "clue";
    }
    if (node.type === "depth_portal") {
      depthSys.switchTo(node.to, node.spawn, node.hint);
      focus = null; focusUntil = 0; // 清除旧聚光，避免镜头被拽回上一个空间
      // 前后景通道切换时镜头立即对齐新空间，避免角色过渡期出画
      scene.camera.x = node.spawn.x;
      scene.camera.y = node.spawn.y - (D.VIEW.H / (2 * scene.camera.zoom)) * (node.spawn.y > 1400 ? 0.28 : 0.5);
      audio.cue("portal", node.to);
      return "depth:" + node.to;
    }
    return null;
  }

  /** 石窟建筑图在世界里的矩形（相机限制在其中，画面始终被画铺满） */
  function galleryBounds() {
    const img = assets.galleryBg;
    if (!img || !img.naturalWidth) return null;
    const M = D.GALLERY_MAP;
    return { left: M.x0, top: M.y0,
      right: M.x0 + img.naturalWidth * M.sx, bottom: M.y0 + img.naturalHeight * M.sy };
  }

  function update(dt) {
    const s = scene, p = s.player;
    s.time += dt / 60;
    lighting.update(s.time);
    const a = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    p.vx = a * 3.6;
    p.x += p.vx * dt;
    if (a) p.face = a;
    if (keys.jump && p.onGround) { p.vy = -11; p.onGround = false; }
    keys.jump = false;
    p.vy = Math.min(13, p.vy + 0.42 * dt);
    const segs = D.GROUND_SEGMENTS[s.depth];
    // 左边界放宽到左坡脚 x=120，确保下楼能走到坡底端点落到主室地面
    const minX = Math.min(...segs.map(v => v.x1));
    let maxX = Math.max(...segs.map(v => v.x2)) - 20;
    // 建筑图模式：走到画的右沿内侧即停（不进入画外/右侧石柱）
    const galleryOn = galleryModeOn();
    if (galleryOn) maxX = Math.min(maxX, 2270);
    p.x = Math.max(minX, Math.min(maxX, p.x));
    const prevY = p.y;
    p.y += p.vy * dt;
    collision.resolve(p, s.depth, prevY);
    if (focus && s.time > focusUntil) focus = null;
    camera.update(s.camera, p, dt, focus, galleryOn ? galleryBounds() : null);
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = D.VIEW.W * dpr; c.height = D.VIEW.H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", resize); resize();

  function loop(now) {
    const dt = Math.min(2.5, (now - last) / 16.67 || 1); last = now;
    update(dt);
    R.render(g, scene, sys, assets, nearbyNode());
    requestAnimationFrame(loop);
  }
  // 从第一章森林入口故事（点亮鹿王壁画）返回：第一章点亮、第二章开启，壁画呈回响态
  const bootCh1Lit = new URLSearchParams(location.search).get("ch1") === "lit";
  if (bootCh1Lit) {
    const res = chambers.completeCurrent(); // current=0：点亮第一章《鹿王森林》并解锁第二章《天界遗音》
    scene.muralState = D.STATE.ECHO;
    scene.player.x = D.MURAL_ENTRY.x; scene.player.y = D.FLOORS.MAIN; scene.player.vy = 0; scene.player.onGround = true;
    camera.update(scene.camera, scene.player, 1000, null, galleryBounds());
    scene.say(res && res.opened
      ? `第一章《${res.lit.name}》完成：鹿王壁画已点亮，${res.opened.chapter} · ${res.opened.name} 的洞窟已开启——沿左侧石阶上二层回廊，走进新的洞窟。`
      : "第一章《鹿王森林》完成：鹿王壁画已点亮。", 7000);
    if (veil) {
      veil.classList.add("show");
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => veil.classList.remove("show"), 160)));
    }
  } else {
    scene.say("走近主室右下方的鹿王壁画按 E 触碰入画，进入第一章《鹿王森林》；沿左侧石阶可上二层回廊，石柱后有隐蔽入口。", 6200);
  }
  requestAnimationFrame(loop);

  window.__caveProto = {
    scene, collision, depthSys, camera, occlusion, lighting, mural, audio, chambers, assets,
    interact, nearbyNode, update, enterChamber, checkChapterComplete, chooseFromOverview, enterChapterOneFromMural,
    moveTo(x, y) { const s = scene; s.player.x = x; if (y != null) { s.player.y = y; s.player.vy = 0; }
      const gOn = s.depth === D.DEPTH.MAIN && !!assets.galleryBg && s.useSourcedBg !== "gallery_off";
      camera.update(s.camera, s.player, 6, null, gOn ? galleryBounds() : null); },
    getState() { return { depth: scene.depth, muralState: scene.muralState,
      player: { ...scene.player }, camera: { ...scene.camera }, clues: [...scene.clues],
      chambers: { current: chambers.current, ...chambers.stats(),
        list: chambers.chambers.map(c => ({ id: c.id, name: c.name, lit: c.lit, unlocked: c.unlocked })) } }; }
  };
})();
