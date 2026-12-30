/* 《龟兹：壁中梦》鹿王壁画复活原型 · 主控制器
 * 组装 11 个模块，驱动输入、物理、事件与渲染。独立运行，不改动 deer_king_chapter_demo.html。
 */
(function () {
  "use strict";
  const D = window.GuiciMuralData, S = window.GuiciMuralSystems, R = window.GuiciMuralRender;
  const c = document.getElementById("proto"), g = c.getContext("2d");
  const W = D.VIEW.W, H = D.VIEW.H, GROUND = D.GROUND;

  // 与序章石窟（cave_exploration_prototype.html）的衔接：
  // ?from=mural&start=forest 时跳过本页自带的现实洞窟「观察壁画→入画」，
  // 直接落在有小鹿引导的画中森林入口；走完森林剧情唤醒壁画后，
  // 结局面板提供「回到石窟 · 第一章已点亮」按钮返回序章。
  // 不带参数时本页行为与原来完全相同。
  const caveLinkParams = new URLSearchParams(location.search);
  const fromCaveMural = caveLinkParams.get("from") === "mural";
  const startInForest = fromCaveMural && caveLinkParams.get("start") === "forest";
  const veil = document.getElementById("veil");
  const returnBar = document.getElementById("returnBar");
  if (fromCaveMural && veil) {
    veil.classList.add("show");
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => veil.classList.remove("show"), 120)));
  }
  if (returnBar) {
    returnBar.addEventListener("click", () => {
      location.href = "cave_exploration_prototype.html?ch1=lit";
    });
  }

  const bus = new S.EventBus();
  const store = new S.StateStore(D);
  const memory = new S.MemorySystem(store, bus);
  const puzzle = new S.PuzzleSystem(store, bus);
  const mural = new S.MuralSystem(store, bus, memory, puzzle);
  const companion = new S.CompanionSystem(store, bus);
  const discovery = new S.DiscoverySystem(store, bus, memory, puzzle);
  const scenes = new S.SceneManager(store, bus);
  const stats = new S.ProgressStats(store, memory, mural);
  const audio = new S.AudioSystem();
  const loader = new S.AssetManifestLoader("");
  const assets = { fawnIdle: [], fawnWalk: [] };

  let notice = "", noticeUntil = 0, t = 0, last = 0;
  function say(msg, ms) { notice = msg; noticeUntil = performance.now() + (ms || 2600); }

  bus.on("memory:clue_found", () => audio.cue("clue"));
  bus.on("memory:discovered", e => { say("记忆显现：" + e.recall, 3400); audio.cue("discovered"); });
  bus.on("memory:collected", e => { say("已纳入" + D.MEMORY_TYPES[e.type].label + "：" + e.recall, 3400); audio.cue("collected"); mural.evaluate(); });
  bus.on("puzzle:solved", () => { audio.cue("puzzle"); memory.checkDiscoveries(); mural.evaluate(); });
  bus.on("mural:awakened", e => {
    say("壁画复苏：" + e.recall, 4500); audio.awakenChord();
    setTimeout(() => {
      if (store.get().mural.awakened) {
        store.get().endingShown = true;
        if (fromCaveMural && returnBar) returnBar.classList.add("show");
      }
    }, 1600);
  });

  loader.load({
    amoIdle: "assets/amo/idle/amo_idle.png",
    amoWalk: "assets/amo/walk/amo_walk.png",
    fawnIdle: "assets/chapter01/characters/fawn/idle/fawn_idle_01.png",
    fawnWalk: "assets/chapter01/characters/fawn/walk/fawn_walk_01.png",
    bgDistant: "assets/chapter01/backgrounds/forest_entry/distant/forest_entry_distant.png",
    bgMidground: "assets/chapter01/backgrounds/forest_entry/midground/forest_entry_midground.png",
    bgNear: "assets/chapter01/backgrounds/forest_entry/near/forest_entry_near.png",
    bgMist: "assets/chapter01/backgrounds/forest_entry/atmosphere/forest_entry_mist.png",
    bgForeground: "assets/chapter01/backgrounds/forest_entry/foreground/forest_entry_foreground.png"
  }).then(() => {
    // 小鹿 idle / walk 两组均加载六帧；绘制时共用同一显示高度与底部锚点。
    const extra = {};
    for (let i = 2; i <= 6; i++) {
      extra["fawn" + i] = `assets/chapter01/characters/fawn/idle/fawn_idle_0${i}.png`;
      extra["fawnWalk" + i] = `assets/chapter01/characters/fawn/walk/fawn_walk_0${i}.png`;
    }
    return loader.load(extra);
  }).then(() => {
    const imgs = loader.images;
    Object.assign(assets, imgs);
    assets.fawnIdle = [imgs.fawnIdle, imgs.fawn2, imgs.fawn3, imgs.fawn4, imgs.fawn5, imgs.fawn6];
    assets.fawnWalk = [imgs.fawnWalk, imgs.fawnWalk2, imgs.fawnWalk3, imgs.fawnWalk4, imgs.fawnWalk5, imgs.fawnWalk6];
  });

  const keys = { left: false, right: false, jump: false };
  function setKey(code, down) {
    if (["ArrowLeft", "KeyA"].includes(code)) keys.left = down;
    else if (["ArrowRight", "KeyD"].includes(code)) keys.right = down;
    else if (["Space", "ArrowUp", "KeyW"].includes(code)) keys.jump = down;
  }
  window.addEventListener("keydown", e => {
    const s = store.get();
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(e.code)) e.preventDefault();
    if (s.observationOpen) {
      if (e.code === "Escape") { s.observationOpen = false; return; }
      if (["ArrowLeft", "KeyA"].includes(e.code)) { applyObservation("left"); return; }
      if (["ArrowRight", "KeyD"].includes(e.code)) { applyObservation("right"); return; }
      return;
    }
    if (e.repeat) { setKey(e.code, true); return; }
    if (e.code === "KeyM") { s.endingShown = false; s.codexOpen = !s.codexOpen; return; }
    if (e.code === "Escape" && s.codexOpen) { s.codexOpen = false; return; }
    if (s.endingShown) { s.endingShown = false; return; }
    if (e.code === "KeyR") { reset(); return; }
    if (e.code === "KeyQ" && s.world === D.WORLD.MURAL_WORLD) {
      const order = ["past", "present", "future"];
      s.timeState = order[(order.indexOf(s.timeState) + 1) % order.length];
      puzzle.solve("timeAltar");
      say("记忆状态：" + { past: "过去", present: "现在", future: "未来" }[s.timeState]);
      return;
    }
    if (e.code === "KeyE" || e.code === "Enter") { interact(); return; }
    setKey(e.code, true);
  });
  window.addEventListener("keyup", e => setKey(e.code, false));
  window.addEventListener("blur", () => { keys.left = keys.right = keys.jump = false; });

  function applyObservation(choice) {
    if (discovery.chooseObservation(choice)) say("你记住了：鹿应朝向右方。现在可以触碰壁画入画。", 3600);
    else say("再看看山形与植物舒展的方向。", 2200);
  }

  function interact() {
    const s = store.get();
    if (s.codexOpen || s.observationOpen) return;
    const node = discovery.nearbyNode();
    if (!node) { audio.cue("error"); return; }
    const res = discovery.interact(node);
    if (res === "companion:helped") {
      say("阿墨停下脚步，轻轻回应小鹿。小鹿决定跟在她身后，一起寻找鹿王。", 4200);
      audio.cue("portal");
      return;
    }
    if (res === "observe") return;
    if (res === "not_ready") { say("还缺少对应的记忆或环境线索。", 2200); audio.cue("error"); return; }
    if (res === "portal:enter_mural") { scenes.enterMural(); say("你踏入了画中的鹿王森林。"); audio.cue("portal"); return; }
    if (res === "portal:exit_portal") {
      scenes.returnToCave(); mural.awaken(); audio.cue("portal");
      return;
    }
    if (/^time:/.test(res)) { say("时间记忆切换：" + { past: "过去", present: "现在", future: "未来" }[s.timeState]); return; }
    if (/^puzzle:/.test(res)) { say(node.hint, 3200); return; }
    if (/^clue:/.test(res)) { say(node.hint, 3200); return; }
    if (/^collected:/.test(res)) mural.evaluate();
  }

  // 触控按键
  document.querySelectorAll("[data-k]").forEach(b => {
    const k = b.dataset.k;
    b.addEventListener("pointerdown", e => {
      e.preventDefault();
      if (k === "action") interact();
      else if (k === "jump") keys.jump = true;
      else keys[k] = true;
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(ev =>
      b.addEventListener(ev, () => {
        if (k === "jump") keys.jump = false;
        else if (k !== "action") keys[k] = false;
      }));
  });

  function reset() {
    store.reset();
    if (startInForest) scenes.enterMural();
    say(startInForest ? "森林剧情已重置，小鹿仍在岩壁前等待。" : "原型已重置。");
  }

  function update(dt) {
    const s = store.get();
    if (s.observationOpen || s.codexOpen) { keys.jump = false; return; }
    const p = s.player;
    const speed = 5.2;
    let a = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (s.world === D.WORLD.REAL_CAVE) a = Math.max(-1, Math.min(1, a));
    p.vx = a * speed;
    p.x += p.vx * dt;
    if (a) p.face = a;
    if (keys.jump && p.onGround) { p.vy = -14.2; p.onGround = false; }
    keys.jump = false;
    p.vy = Math.min(15, p.vy + 0.56 * dt);
    const prevY = p.y;
    p.y += p.vy * dt;

    if (s.world === D.WORLD.REAL_CAVE) {
      p.x = Math.max(50, Math.min(1100, p.x));
      p.y = GROUND; p.vy = 0; p.onGround = true;
    } else if (s.world === D.WORLD.MURAL_WORLD) {
      p.x = Math.max(50, Math.min(D.WORLD_WIDTH - 50, p.x));
      // 3-A 森林入口：先与小鹿建立同行关系，才开放通往 3-B 石阶的路线。
      if (!s.companion.helped) p.x = Math.min(p.x, 860);
      // 区域 3：石闸未开时河流阻断通行
      if (!s.mural.puzzles.riverFlow && p.y >= 500 && p.x > 2030 && p.x < 2400) p.x = 2030;
      // 单向平台：上一帧脚底在平台面之上（含容差）、当前下落穿过平台面时吸附
      let landed = false;
      if (p.y >= GROUND) { p.y = GROUND; p.vy = 0; p.onGround = true; landed = true; }
      if (!landed && p.vy >= 0) {
        for (const pl of D.PLATFORMS) {
          if (pl.hidden && !s.mural.puzzles.forestPath) continue;
          if (p.x >= pl.x - 14 && p.x <= pl.x + pl.w + 14 && prevY <= pl.y + 3 && p.y >= pl.y) {
            p.y = pl.y; p.vy = 0; p.onGround = true; landed = true; break;
          }
        }
      }
      if (!landed) p.onGround = false;
      // 小鹿使用独立二维跟随状态机；同一地面/石阶可达时追随，遇到高差时跳跃，无法到达则停在安全位置。
      companion.update(dt);
      s.cameraX = Math.max(0, Math.min(D.WORLD_WIDTH - W, p.x - W / 2));
    }
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = W * dpr; c.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", resize); resize();

  function draw() {
    const s = store.get(), hud = stats.hud();
    const region = s.world === D.WORLD.MURAL_WORLD
      ? D.REGIONS.find(r => s.player.x >= r.from && s.player.x < r.to) : null;
    const nearby = discovery.nearbyNode();
    g.clearRect(0, 0, W, H);
    if (s.world === D.WORLD.REAL_CAVE) {
      R.drawCave(g, s, t, assets, nearby);
    } else {
      R.drawMuralWorld(g, s, t, assets, nearby, companion.getBehavior());
      // 前景框景层（仅作边缘装饰）
      if (assets.bgForeground && s.player.x < 2700) {
        g.save(); g.globalAlpha = 0.5; g.drawImage(assets.bgForeground, 0, 0, W, H); g.restore();
      }
    }
    R.drawHUD(g, s, hud, region);
    if (s.observationOpen) R.drawObservation(g, t);
    if (s.codexOpen) R.drawCodex(g, stats.codex(), s);
    if (s.endingShown) R.drawEnding(g, stats.codex(), t);
    const alpha = Math.min(1, (noticeUntil - performance.now()) / 350);
    if (alpha > 0) R.drawNotice(g, notice, alpha);
  }

  function loop(now) {
    const dt = Math.min(2.5, (now - last) / 16.67 || 1); last = now; t = now / 1000;
    update(dt); draw(); requestAnimationFrame(loop);
  }

  // 暴露给自动化测试与调试
  window.__muralProto = {
    store, bus, memory, puzzle, mural, companion, discovery, scenes, stats, audio, assets,
    interact, reset, applyObservation,
    moveTo(x, y) { const s = store.get(); s.player.x = x; s.player.y = y != null ? y : GROUND; s.player.vy = 0; if (s.world === D.WORLD.MURAL_WORLD) s.cameraX = Math.max(0, Math.min(D.WORLD_WIDTH - W, x - W / 2)); },
    setWorld(w) { const s = store.get(); s.world = w; },
    getState: () => store.get(),
    getStats: () => stats.codex()
  };

  if (startInForest) {
    scenes.enterMural();
    say("阿墨踏入了画中的鹿王森林。小鹿守在前方岩壁前，跟随它、循着线索唤醒壁画。", 5200);
  } else {
    say("靠近右侧壁画按 E 观察，找出鹿原本的朝向。", 4200);
  }
  requestAnimationFrame(loop);
})();
