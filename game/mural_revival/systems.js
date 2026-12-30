/* 《龟兹：壁中梦》鹿王壁画复活原型 · 核心系统模块
 * 对应 docs/mural-revival-modules.md 的 11 个模块，各自独立、通过单一状态源与事件总线协作。
 * 浏览器挂到 window.GuiciMuralSystems；Node.js 可 require 做逻辑测试。
 */
(function (root, factory) {
  const api = factory(typeof module === "object" && module.exports
    ? require("./data.js") : (root && root.GuiciMuralData));
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GuiciMuralSystems = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (D) {
  "use strict";

  /* ---------- 1. EventBus ---------- */
  class EventBus {
    constructor() { this.listeners = new Map(); }
    on(name, fn) {
      if (!this.listeners.has(name)) this.listeners.set(name, new Set());
      this.listeners.get(name).add(fn);
      return () => this.off(name, fn);
    }
    off(name, fn) { const s = this.listeners.get(name); if (s) s.delete(fn); }
    emit(name, payload) {
      (this.listeners.get(name) || new Set()).forEach(fn => fn(payload));
      (this.listeners.get("*") || new Set()).forEach(fn => fn({ name, payload }));
    }
  }

  /* ---------- 2. GameState / StateStore（单一状态源） ---------- */
  class StateStore {
    constructor(data) {
      this.data = data;
      this.state = this.initial();
    }
    initial() {
      const mural = JSON.parse(JSON.stringify(this.data.MURALS.deer_mural_01));
      const memories = {};
      Object.keys(this.data.MEMORIES).forEach(id => {
        memories[id] = { id, status: "undiscovered" }; // undiscovered | hinted | discovered | collected
      });
      return {
        world: this.data.WORLD.REAL_CAVE,
        sceneId: "cave_01",
        chapterStage: "3A_FAWN",
        fragments: [false, false, false],
        fragmentsCollected: 0,
        timeState: "present", // past | present | future（菱格世界）
        player: { x: 160, y: this.data.GROUND, vy: 0, face: 1, onGround: true },
        cameraX: 0,
        // 第一章 3-A：小鹿在林缘等待互动；帮助后由 CompanionSystem 独立跟随。
        companion: { helped: false, following: false, x: 350, y: this.data.GROUND, vx: 0, vy: 0, onGround: true, face: 1, state: "idle", waitAt: null },
        mural,
        memories,
        clues: [],             // 已发现线索 id
        usedNodes: [],         // 已交互过的节点 id
        activeMemoryId: null,  // 当前显现待纳入的记忆
        codexOpen: false,
        observationOpen: false,
        observationChoice: null,
        endingShown: false
      };
    }
    get() { return this.state; }
    reset() { this.state = this.initial(); }
  }

  /* ---------- 3. MemorySystem（记忆系统与统计数据源） ---------- */
  class MemorySystem {
    constructor(store, bus) {
      this.store = store; this.bus = bus;
      this.defs = D.MEMORIES;
    }
    addClue(clueId) {
      const s = this.store.get();
      if (s.clues.includes(clueId)) return false;
      s.clues.push(clueId);
      s.mural.clues.push(clueId);
      this.bus.emit("memory:clue_found", { clueId });
      this.checkDiscoveries();
      return true;
    }
    hasClue(id) { return this.store.get().clues.includes(id); }
    checkDiscoveries() {
      const s = this.store.get();
      for (const def of Object.values(this.defs)) {
        if (def.autoOnAwaken) continue;
        const rec = s.memories[def.id];
        if (rec.status !== "undiscovered") continue;
        const cluesOk = (def.clueIds || []).every(c => this.hasClue(c));
        const puzzlesOk = (def.requiresPuzzles || []).every(p => s.mural.puzzles[p]);
        const hasCondition = (def.clueIds || []).length || (def.requiresPuzzles || []).length;
        if (hasCondition && cluesOk && puzzlesOk) {
          rec.status = "discovered";
          s.activeMemoryId = def.id;
          this.bus.emit("memory:discovered", { memoryId: def.id, type: def.type, recall: def.recall });
        }
      }
    }
    canCollect(memoryId) {
      const def = this.defs[memoryId], s = this.store.get();
      if (!def || s.memories[memoryId].status !== "discovered") return false;
      if ((def.requiresPuzzles || []).some(p => !s.mural.puzzles[p])) return false;
      return true;
    }
    collect(memoryId) {
      if (!this.canCollect(memoryId)) return false;
      const def = this.defs[memoryId], s = this.store.get();
      s.memories[memoryId].status = "collected";
      s.mural.memories[def.type] = true;
      if (s.activeMemoryId === memoryId) s.activeMemoryId = null;
      this.bus.emit("memory:collected", { memoryId, type: def.type, muralId: def.muralId, recall: def.recall });
      return true;
    }
    /** 记忆碎片统计（供 ProgressStats / Codex 消费） */
    getStats(scope) {
      const s = this.store.get();
      const stats = {
        totalCollected: 0, totalDefined: Object.keys(this.defs).length,
        byType: {}, byTypeTotal: {}, byDiscoverySource: {},
        murals: {}, completionRatio: 0, awakenedCount: 0, codexUnlocked: 0
      };
      D.MEMORY_TYPE_KEYS.forEach(k => { stats.byType[k] = 0; stats.byTypeTotal[k] = 0; });
      for (const def of Object.values(this.defs)) {
        if (scope && scope.muralId && def.muralId !== scope.muralId) continue;
        stats.byTypeTotal[def.type] = (stats.byTypeTotal[def.type] || 0) + 1;
        stats.byDiscoverySource[def.source] = stats.byDiscoverySource[def.source] || { collected: 0, total: 0 };
        stats.byDiscoverySource[def.source].total++;
        const rec = s.memories[def.id];
        if (rec && rec.status === "collected") {
          stats.totalCollected++;
          stats.byType[def.type] = (stats.byType[def.type] || 0) + 1;
          stats.byDiscoverySource[def.source].collected++;
          stats.codexUnlocked++;
        }
      }
      const m = s.mural;
      const muralKeys = Object.keys(m.memories);
      const muralCollected = muralKeys.filter(k => m.memories[k]).length;
      stats.murals[m.id] = {
        collected: muralCollected, total: muralKeys.length,
        ratio: muralCollected / muralKeys.length, state: m.state, awakened: m.awakened
      };
      stats.completionRatio = stats.totalDefined ? stats.totalCollected / stats.totalDefined : 0;
      stats.awakenedCount = m.awakened ? 1 : 0;
      return stats;
    }
  }

  /* ---------- 4. PuzzleSystem ---------- */
  class PuzzleSystem {
    constructor(store, bus) { this.store = store; this.bus = bus; this.defs = D.PUZZLES; }
    isSolved(id) { return !!this.store.get().mural.puzzles[id]; }
    prerequisitesMet(id) {
      const def = this.defs[id], s = this.store.get();
      if (!def) return false;
      const cluesOk = (def.requiresClues || []).every(c => s.clues.includes(c));
      const memOk = (def.requiresMemories || []).every(t => s.mural.memories[t]);
      return cluesOk && memOk;
    }
    solve(id) {
      if (this.isSolved(id) || !this.prerequisitesMet(id)) return false;
      this.store.get().mural.puzzles[id] = true;
      this.bus.emit("puzzle:solved", { puzzleId: id, type: this.defs[id].type });
      return true;
    }
  }

  /* ---------- 5. MuralSystem（壁画四状态与世界变化） ---------- */
  class MuralSystem {
    constructor(store, bus, memory, puzzle) {
      this.store = store; this.bus = bus; this.memory = memory; this.puzzle = puzzle;
    }
    evaluate() {
      const s = this.store.get(), m = s.mural;
      const stats = this.memory.getStats({ muralId: m.id });
      const collected = stats.murals[m.id].collected;
      const coreSolved = this.puzzle.isSolved("memorySequence");
      let next = "damaged";
      if (coreSolved && m.awakened) next = "echoing";
      else if (coreSolved) next = "restored";
      else if (collected >= 2) next = "emerging";
      if (next !== m.state) {
        m.state = next;
        this.bus.emit("mural:state_changed", { muralId: m.id, state: next });
      }
      return next;
    }
    awaken() {
      const s = this.store.get(), m = s.mural;
      if (!this.puzzle.isSolved("memorySequence")) return false;
      if (m.awakened) return true;
      m.awakened = true;
      m.memories.sound = true;
      const soundRec = s.memories["mem_sound"];
      if (soundRec) soundRec.status = "collected";
      this.evaluate();
      this.bus.emit("mural:awakened", {
        muralId: m.id, stats: this.memory.getStats({ muralId: m.id }),
        recall: D.MEMORIES["mem_sound"].recall
      });
      return true;
    }
    getState() { return this.store.get().mural.state; }
  }

  /* ---------- 6. CompanionSystem（同行小鹿：等待、追随与石阶跳跃） ---------- */
  class CompanionSystem {
    constructor(store, bus) { this.store = store; this.bus = bus; }
    help() {
      const c = this.store.get().companion;
      c.helped = true; c.following = true; c.state = "walk"; c.waitAt = null;
      this.bus.emit("companion:joined", { x: c.x, y: c.y });
      return true;
    }
    update(dt) {
      const s = this.store.get(), c = s.companion, p = s.player;
      if (s.world !== D.WORLD.MURAL_WORLD || !c.following) return;
      let targetX = p.x - (p.face || 1) * 82;
      const targetY = p.onGround ? p.y : D.GROUND;
      const platforms = s.chapterStage === "3B_STAIRS" ? D.STAIR_PLATFORMS : D.PLATFORMS;
      // 阿墨站在石阶上时，小鹿先对准同一踏台的安全落脚区，再起跳；不向踏台下方空跳。
      if (targetY < D.GROUND - 40) {
        const landing = platforms.find(pl => (!pl.hidden || s.mural.puzzles.forestPath)
          && Math.abs(pl.y - targetY) < 14);
        if (landing) targetX = Math.max(landing.x + 22, Math.min(landing.x + landing.w - 22, targetX));
      }
      const dx = targetX - c.x, dy = targetY - c.y;
      const prevY = c.y;
      const canClimb = targetY < c.y - (s.chapterStage === "3B_STAIRS" ? 12 : 38) && Math.abs(dx) < (s.chapterStage === "3B_STAIRS" ? 260 : 190);
      if (c.onGround && canClimb) {
        c.vy = -11.5; c.onGround = false; c.state = "walk";
        c.waitAt = null;
      }
      const speed = 5.6;
      if (Math.abs(dx) > 30) {
        c.vx = Math.sign(dx) * speed;
        c.face = p.face || Math.sign(dx);
        c.state = "walk";
      } else {
        c.vx = 0;
        if (c.onGround) c.state = "idle";
      }
      c.x += c.vx * dt;
      c.vy = Math.min(14, c.vy + 0.56 * dt);
      c.y += c.vy * dt;
      let landed = false;
      if (c.vy >= 0) {
        if (prevY <= D.GROUND + 4 && c.y >= D.GROUND) {
          c.y = D.GROUND; c.vy = 0; c.onGround = true; landed = true;
        }
        if (!landed) {
          for (const pl of platforms) {
            if (pl.hidden && !s.mural.puzzles.forestPath) continue;
            if (c.x >= pl.x - 12 && c.x <= pl.x + pl.w + 12
              && prevY <= pl.y + 4 && c.y >= pl.y) {
              c.y = pl.y; c.vy = 0; c.onGround = true; landed = true; break;
            }
          }
        }
      }
      if (!landed && c.y < D.GROUND) c.onGround = false;
      if (s.chapterStage !== "3B_STAIRS" && c.y >= D.GROUND) { c.y = D.GROUND; c.vy = 0; c.onGround = true; }
      if (s.chapterStage === "3B_STAIRS") {
        if (c.y > D.VIEW.H + 100) {
          const safe = c.lastSafe || { x: 1288, y: D.GROUND };
          c.x = safe.x; c.y = safe.y; c.vy = 0; c.onGround = true;
        }
        if (c.onGround) {
          const safePlatform = platforms.find(pl => c.x >= pl.x1 + 8 && c.x <= pl.x2 - 8 && Math.abs(c.y - pl.y) < 1);
          if (safePlatform) c.lastSafe = { x: Math.max(safePlatform.x1 + 18, Math.min(safePlatform.x2 - 18, c.x)), y: safePlatform.y };
        }
      }
      if (!c.onGround) c.state = "walk";
      // 若阿墨已越过较高落差，小鹿留在最近的安全踏面，不瞬移、不穿越平台。
      c.waitAt = Math.abs(dx) > 300 ? { x: c.x, y: c.y } : null;
    }
    getBehavior() {
      const s = this.store.get();
      if (s.world !== D.WORLD.MURAL_WORLD) return { visible: false };
      const c = s.companion;
      return { visible: true, x: c.x, y: c.y, face: c.face,
        state: c.state, following: c.following, helped: c.helped, note: c.following ? "小鹿跟在阿墨身后" : "小鹿在森林入口等待阿墨" };
    }
  }

  /* ---------- 7. DiscoverySystem（发现流程与线索链） ---------- */
  class DiscoverySystem {
    constructor(store, bus, memory, puzzle) {
      this.store = store; this.bus = bus; this.memory = memory; this.puzzle = puzzle;
    }
    /** 返回当前玩家附近可交互节点 */
    nearbyNode() {
      const s = this.store.get();
      if (s.world === D.WORLD.REAL_CAVE) {
        return D.CAVE_NODES.find(n => {
          if (s.mural.awakened && n.id === "observe_mural") return false;
          return Math.abs(s.player.x - n.x) < 62;
        }) || null;
      }
      if (s.world !== D.WORLD.MURAL_WORLD || s.chapterStage === "3B_STAIRS") return null;
      return D.NODES.find(n => {
        if (Math.abs(s.player.x - n.x) > 72 || Math.abs(s.player.y - n.y) > 75) return false;
        if (n.timeState && n.timeState !== s.timeState) return false;
        if ((n.requiresPuzzles || []).some(p => !this.puzzle.isSolved(p))) return false;
        if (s.usedNodes.includes(n.id)) return false;
        return true;
      }) || null;
    }
    interact(node) {
      if (!node) return null;
      const s = this.store.get();
      if (node.type === "observe" && node.id === "observe_mural") {
        s.observationOpen = true;
        this.bus.emit("scene:observe_open", {});
        return "observe";
      }
      if (node.type === "companion") {
        if (s.companion.helped) return "companion:already_joined";
        this.companionHelped = true;
        s.companion.helped = true;
        s.companion.following = true;
        s.chapterStage = "STAGE4_FRAGMENTS";
        s.companion.state = "walk";
        s.usedNodes.push(node.id);
        this.bus.emit("companion:joined", { x: s.companion.x, y: s.companion.y });
        return "companion:helped";
      }
      if (node.type === "clue") {
        this.memory.addClue(node.id);
        s.usedNodes.push(node.id);
        return "clue:" + node.id;
      }
      if (node.type === "mechanism") {
        if (node.id === "altar_time") {
          const order = ["past", "present", "future"];
          s.timeState = order[(order.indexOf(s.timeState) + 1) % order.length];
          this.puzzle.solve("timeAltar");
          this.bus.emit("scene:time_changed", { timeState: s.timeState });
          return "time:" + s.timeState;
        }
        if (this.puzzle.solve(node.puzzleId)) { s.usedNodes.push(node.id); return "puzzle:" + node.puzzleId; }
        return null;
      }
      if (node.type === "memory") {
        if (this.memory.collect(node.id)) { s.usedNodes.push(node.id); return "collected:" + node.id; }
        return "not_ready";
      }
      if (node.type === "puzzle") {
        if (this.puzzle.solve(node.puzzleId)) { s.usedNodes.push(node.id); return "puzzle:" + node.puzzleId; }
        return "not_ready";
      }
      if (node.type === "portal") {
        if ((node.requiresPuzzles || []).every(p => this.puzzle.isSolved(p))) return "portal:" + node.id;
        return "not_ready";
      }
      return null;
    }
    /** 观察壁画谜题：选择与山形/植物一致的「鹿朝右」 */
    chooseObservation(choice) {
      const s = this.store.get();
      s.observationChoice = choice;
      s.observationOpen = false;
      if (choice === "right") {
        this.puzzle.solve("muralObservation");
        this.bus.emit("scene:observe_solved", {});
        return true;
      }
      return false;
    }
  }

  /* ---------- 8. SceneManager（三世界切换） ---------- */
  class SceneManager {
    constructor(store, bus) { this.store = store; this.bus = bus; }
    enterMural() {
      const s = this.store.get();
      if (!this.store.data.WORLD) return false;
      s.world = D.WORLD.MURAL_WORLD;
      s.sceneId = "mural_forest";
      s.player.x = 120; s.player.y = D.GROUND; s.player.vy = 0; s.player.onGround = true;
      s.cameraX = 0; s.timeState = "present";
      this.bus.emit("scene:changed", { world: s.world });
      return true;
    }
    enterForest3B() {
      const s = this.store.get();
      if (!s.companion.helped || s.fragmentsCollected !== 3) return false;
      s.chapterStage = "3B_STAIRS";
      s.sceneId = "forest_3b_stairs";
      s.player.x = 1370; s.player.y = D.GROUND; s.player.vy = 0; s.player.onGround = true;
      s.player.lastSafe = { x: 1370, y: D.GROUND };
      s.cameraX = 980;
      s.companion.x = 1288; s.companion.y = D.GROUND; s.companion.vy = 0; s.companion.onGround = true;
      this.bus.emit("scene:changed", { world: s.world, sceneId: s.sceneId, chapterStage: s.chapterStage });
      return true;
    }
    completeForest3B() {
      const s = this.store.get();
      if (s.chapterStage !== "3B_STAIRS") return false;
      s.chapterStage = "3C_RIVER";
      s.sceneId = "mural_river_3c";
      s.player.x = 1800; s.player.y = D.GROUND; s.player.vy = 0; s.player.onGround = true;
      s.player.lastSafe = { x: 1800, y: D.GROUND };
      s.companion.x = 1718; s.companion.y = D.GROUND; s.companion.vy = 0; s.companion.onGround = true;
      s.cameraX = Math.max(0, s.player.x - D.VIEW.W / 2);
      this.bus.emit("scene:changed", { world: s.world, sceneId: s.sceneId, chapterStage: s.chapterStage });
      return true;
    }
    exitMural() { return this.returnToCave(); }
    returnToCave() {
      const s = this.store.get();
      s.world = D.WORLD.REAL_CAVE;
      s.sceneId = s.mural.awakened ? "cave_restored" : "cave_01";
      s.player.x = 640; s.player.y = D.GROUND; s.player.vy = 0; s.player.onGround = true;
      this.bus.emit("scene:changed", { world: s.world });
      return s.world;
    }
  }

  /* ---------- 9. ProgressStats / Codex ---------- */
  class ProgressStats {
    constructor(store, memory, mural) { this.store = store; this.memory = memory; this.mural = mural; }
    hud() {
      const s = this.store.get(), stats = this.memory.getStats({ muralId: s.mural.id });
      return {
        muralState: s.mural.state,
        collected: stats.murals[s.mural.id].collected,
        total: stats.murals[s.mural.id].total,
        byType: stats.byType,
        byTypeTotal: stats.byTypeTotal,
        cluesFound: s.clues.length,
        timeState: s.timeState
      };
    }
    codex() {
      const s = this.store.get(), stats = this.memory.getStats();
      return {
        stats,
        entries: Object.values(D.MEMORIES).map(def => ({
          id: def.id, type: def.type, label: D.MEMORY_TYPES[def.type].label,
          source: D.DISCOVERY_SOURCES[def.source],
          status: s.memories[def.id].status,
          recall: s.memories[def.id].status === "collected" ? def.recall : "尚未找回这段记忆"
        }))
      };
    }
  }

  /* ---------- 10. AudioSystem（方向音源与壁画回响，WebAudio 合成） ---------- */
  class AudioSystem {
    constructor() { this.ctx = null; this.enabled = true; }
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx && typeof AudioContext !== "undefined") {
        try { this.ctx = new AudioContext(); } catch (e) { this.enabled = false; return null; }
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    }
    tone(freq, duration, gainVal, panVal) {
      const ctx = this.ensure(); if (!ctx) return;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(gainVal || 0.06, ctx.currentTime + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (duration || 0.6));
      if (ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner(); pan.pan.value = panVal || 0;
        osc.connect(g); g.connect(pan); pan.connect(ctx.destination);
      } else { osc.connect(g); g.connect(ctx.destination); }
      osc.start(); osc.stop(ctx.currentTime + (duration || 0.6) + 0.02);
    }
    cue(name) {
      const map = {
        clue: [523, 0.45, 0.05], discovered: [659, 0.75, 0.07],
        collected: [784, 0.9, 0.08], puzzle: [440, 0.6, 0.06],
        portal: [392, 1.1, 0.07], error: [220, 0.25, 0.04]
      };
      const a = map[name]; if (a) this.tone(a[0], a[1], a[2], 0);
    }
    awakenChord() {
      [261.6, 329.6, 392, 523.2].forEach((f, i) =>
        setTimeout(() => this.tone(f, 2.2, 0.05, (i - 1.5) * 0.25), i * 180));
    }
  }

  /* ---------- 11. AssetManifestLoader ---------- */
  class AssetManifestLoader {
    constructor(base) { this.base = base || ""; this.images = {}; }
    load(entries) {
      return Promise.all(Object.entries(entries).map(([key, rel]) => new Promise(res => {
        const img = new Image(); img.decoding = "async";
        img.onload = () => { this.images[key] = img; res([key, true]); };
        img.onerror = () => res([key, false]);
        img.src = this.base + rel;
      })));
    }
    get(key) { const i = this.images[key]; return i && i.complete && i.naturalWidth ? i : null; }
  }

  return Object.freeze({
    EventBus, StateStore, MemorySystem, PuzzleSystem, MuralSystem, CompanionSystem,
    DiscoverySystem, SceneManager, ProgressStats, AudioSystem, AssetManifestLoader
  });
});
