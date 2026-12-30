/* 《龟兹：壁中梦》鹿王壁画复活原型 · 主控制器
 * 组装 11 个模块，驱动输入、物理、事件与渲染；作为石窟主流程进入的第一章鹿王森林。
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
  // 不带参数时保留本页自带的现实洞窟观察入口。
  const caveLinkParams = new URLSearchParams(location.search);
  const fromCaveMural = caveLinkParams.get("from") === "mural";
  const startInForest = fromCaveMural && caveLinkParams.get("start") === "forest";
  const veil = document.getElementById("veil");
  const returnBar = document.getElementById("returnBar");
  // 首屏必须由遮罩覆盖，直到本场景所需图片全部完成加载；
  // 不允许先绘制无资源的旧场景/占位场景，再切换到正式背景。
  if (veil) veil.classList.add("show");
  let assetsReady = false;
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
  let fawnDialogueStep = 0;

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
    bgForeground: "assets/chapter01/backgrounds/forest_entry/foreground/forest_entry_foreground.png",
    bgTransition: "assets/chapter01/backgrounds/forest_3a1_to_3b_transition/forest_3a1_to_3b_transition_concept_v02.png",
    bgStairs: "assets/chapter01/backgrounds/forest_3b_stairs/forest_3b_stairs_background.png"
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
    // 两批资源都完成（包括失败回调）后，才允许显示游戏画面。
    assetsReady = true;
    requestAnimationFrame(() => {
      if (veil) veil.classList.remove("show");
    });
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
    if (node.id === "fawn_meet" && !s.companion.helped) {
      if (fawnDialogueStep === 0) {
        fawnDialogueStep = 1;
        say("阿墨：小鹿，你怎么一个人在这里？你的鹿群呢？", 4200);
        return;
      }
      if (fawnDialogueStep === 1) {
        fawnDialogueStep = 2;
        say("小鹿：我和鹿群走散了……这里的路我不认识，我找不到回去的方向。", 4800);
        const joined = discovery.interact(node);
        if (joined === "companion:helped") {
          say("阿墨：那我陪你一起找路。小鹿轻轻点头，开始跟在阿墨身后。", 4200);
          audio.cue("portal");
        }
        return;
      }
    }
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
    fawnDialogueStep = 0;
    if (startInForest) scenes.enterMural();
    say(startInForest ? "森林剧情已重置：先帮助林缘小鹿，再收集三枚碎片。" : "原型已重置。");
  }

  function update(dt) {
    const s = store.get();
    if (s.observationOpen || s.codexOpen) { keys.jump = false; return; }
    const p = s.player, speed = 5.2;
    const prevX = p.x;
    const wasGrounded = p.onGround && !keys.jump;
    let a = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (s.world === D.WORLD.REAL_CAVE) a = Math.max(-1, Math.min(1, a));
    p.vx = a * speed; p.x += p.vx * dt;
    if (a) p.face = a;
    if (keys.jump && p.onGround) { p.vy = -14.2; p.onGround = false; }
    keys.jump = false;
    p.vy = Math.min(15, p.vy + 0.56 * dt);
    const prevY = p.y; p.y += p.vy * dt;

    if (s.world === D.WORLD.REAL_CAVE) {
      p.x = Math.max(50, Math.min(1100, p.x));
      p.y = GROUND; p.vy = 0; p.onGround = true;
    } else if (s.world === D.WORLD.MURAL_WORLD) {
      if (s.chapterStage === "3A_FAWN" && !s.companion.helped) p.x = Math.min(p.x, 430);
      // 3-A-1 延续森林入口原有玩法：三枚碎片、古树机关与河流改道均在同一森林背景中完成。

      // 3-A-1 保留三枚碎片收集；完成后继续探索古树与河流，不立即切换场景。
      if (s.chapterStage === "STAGE4_FRAGMENTS") {
        D.FRAGMENTS.forEach((fragment, index) => {
          if (s.fragments[index]) return;
          if (Math.abs(p.x - fragment.x) <= fragment.radius && Math.abs((p.y - 70) - fragment.y) <= fragment.radius) {
            s.fragments[index] = true;
            s.fragmentsCollected += 1;
            say("壁画碎片 " + s.fragmentsCollected + " / 3", 1800);
            audio.cue("collected");
          }
        });
      }

      // 必须完成三枚碎片、推倒古树形成通路、拨动石闸让河流改道，
      // 再沿森林路线走到出口，才进入独立的 3-B 横向石阶场景。
      if (s.chapterStage === "STAGE4_FRAGMENTS") {
        const forestTasksDone = s.fragmentsCollected === 3
          && s.mural.puzzles.forestPath && s.mural.puzzles.riverFlow;
        if (!forestTasksDone) p.x = Math.min(p.x, 2500);
        if (forestTasksDone && p.x > 2550 && scenes.enterForest3B()) {
          say("碎片已收集，古树倒下让出道路，河水也已改道。沿着墨迹继续前行——进入 3-B 横向石阶。小鹿仍与你同行。", 5200);
          audio.cue("discovered");
        }
      }

      if (s.chapterStage === "3B_STAIRS") {
        // 3-B 只使用独立平台碰撞；平台间隙是真实落差，不铺连续地面。
        p.x = Math.max(1000, Math.min(3650, p.x));
        let landed = false;
        if (p.vy >= 0) {
          for (const pl of D.STAIR_PLATFORMS) {
            if (p.x >= pl.x1 - 10 && p.x <= pl.x2 + 10 && prevY <= pl.y + 4 && p.y >= pl.y) {
              p.y = pl.y; p.vy = 0; p.onGround = true; landed = true; break;
            }
          }
        }
        if (!landed) p.onGround = false;
        if (p.y > H + 100) {
          const safe = p.lastSafe || { x: 1370, y: GROUND };
          p.x = safe.x; p.y = safe.y; p.vy = 0; p.onGround = true;
          say("留意石阶间距，阿墨回到了上一处稳固落脚点。", 2400);
        }
        if (p.onGround) {
          const safePlatform = D.STAIR_PLATFORMS.find(pl => p.x >= pl.x1 + 10 && p.x <= pl.x2 - 10 && Math.abs(p.y - pl.y) < 1);
          if (safePlatform) p.lastSafe = { x: Math.max(safePlatform.x1 + 24, Math.min(safePlatform.x2 - 24, p.x)), y: safePlatform.y };
        }
        companion.update(dt);
        s.cameraX = Math.max(0, Math.min(3650 - W, p.x - 390));
        if (p.x > 3460 && scenes.completeForest3B()) {
          say("阿墨沿着横向石阶走到山道尽头。远处传来溪水声，进入 3-C「溪流渡口」。", 5000);
          audio.cue("discovered");
        }
      } else {
        p.x = Math.max(50, Math.min(D.WORLD_WIDTH - 50, p.x));
        if (s.chapterStage === "3A_FAWN" && !s.companion.helped) p.x = Math.min(p.x, 430);
        let landed = false;
        // 古树倒下后成为真实可攀爬斜坡。行走时沿斜面贴合，跳跃/下落时按顶面进行落地判定。
        const ramp = s.mural.puzzles.forestPath ? D.TREE_RAMP : null;
        if (ramp && p.x >= ramp.x1 && p.x <= ramp.x2) {
          const surfaceAt = x => ramp.y1 + (x - ramp.x1) * (ramp.y2 - ramp.y1) / (ramp.x2 - ramp.x1);
          const surfaceY = surfaceAt(p.x);
          const prevSurfaceY = surfaceAt(Math.max(ramp.x1, Math.min(ramp.x2, prevX)));
          const steppedOntoRamp = wasGrounded && prevX <= ramp.x2 && prevX >= ramp.x1 - 24;
          const crossedRampTop = p.vy >= 0 && prevY <= prevSurfaceY + 5 && p.y >= surfaceY;
          if (steppedOntoRamp || crossedRampTop) {
            p.y = surfaceY; p.vy = 0; p.onGround = true; landed = true;
          }
        }
        if (!landed && p.y >= GROUND) { p.y = GROUND; p.vy = 0; p.onGround = true; landed = true; }
        if (!landed && p.vy >= 0) {
          for (const pl of D.PLATFORMS) {
            if (p.x >= pl.x - 14 && p.x <= pl.x + pl.w + 14 && prevY <= pl.y + 3 && p.y >= pl.y) {
              p.y = pl.y; p.vy = 0; p.onGround = true; landed = true; break;
            }
          }
        }
        if (!landed) p.onGround = false;
        if (s.chapterStage === "3C_RIVER" && !s.mural.puzzles.riverFlow && p.y >= 500 && p.x > 2030 && p.x < 2400) p.x = 2030;
        companion.update(dt);
        s.cameraX = s.chapterStage === "3B_STAIRS" ? Math.max(0, Math.min(3650 - W, p.x - 390)) : Math.max(0, Math.min(D.WORLD_WIDTH - W, p.x - W / 2));
      }
    }
  }
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = W * dpr; c.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", resize); resize();

  function draw() {
    // 保险闸：即使遮罩 CSS 尚未绘制，也绝不渲染未准备好的旧场景。
    if (!assetsReady) {
      g.clearRect(0, 0, W, H);
      g.fillStyle = "#211b1b";
      g.fillRect(0, 0, W, H);
      return;
    }
    const s = store.get(), hud = stats.hud();
    const region = s.world === D.WORLD.MURAL_WORLD
      ? D.REGIONS.find(r => s.player.x >= r.from && s.player.x < r.to) : null;
    const nearby = discovery.nearbyNode();
    g.clearRect(0, 0, W, H);
    if (s.world === D.WORLD.REAL_CAVE) {
      R.drawCave(g, s, t, assets, nearby);
    } else {
      if (s.sceneId === "forest_3b_stairs") R.drawForest3B(g, s, t, assets, companion.getBehavior());
      else if (s.sceneId === "mural_river_3c") R.drawRiver3C(g, s, t, assets, nearby, companion.getBehavior());
      else R.drawMuralWorld(g, s, t, assets, nearby, companion.getBehavior());
      // 森林入口前景只属于森林入口场景；3-B/3-C 不叠加旧森林框景。
      if (s.sceneId === "mural_forest" && assets.bgForeground && s.player.x < 2700) {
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
    say("阿墨踏入森林入口。先找到并帮助迷路的小鹿，再收集三枚壁画碎片；集齐后自动进入 3-B 横向石阶。", 6000);
  } else {
    say("靠近右侧壁画按 E 观察，找出鹿原本的朝向。", 4200);
  }
  requestAnimationFrame(loop);
})();
