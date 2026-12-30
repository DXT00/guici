/* 《龟兹：壁中梦》立体洞窟探索原型 · 系统模块
 * CaveScene / CaveCollision / CaveDepth / CaveCamera / CaveOcclusion /
 * CaveLighting / MuralSystem / CaveAudio / CaveLayers 配置
 * 纯逻辑可测；渲染见 render.js。
 */
(function (root, factory) {
  const D = typeof module === "object" && module.exports
    ? require("./data.js") : (root && root.GuiciCaveData);
  const api = factory(D);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GuiciCaveSystems = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (D) {
  "use strict";

  /* ---------- CaveScene ---------- */
  class CaveScene {
    constructor() { this.reset(); }
    reset() {
      this.depth = D.DEPTH.MAIN;
      this.muralState = D.STATE.REAL;
      this.clues = [];
      this.usedNodes = [];
      this.notice = "";
      this.noticeUntil = 0;
      this.player = { x: 1240, y: D.FLOORS.MAIN, vy: 0, face: 1, onGround: true,
        onRamp: null, rampLatch: null, rampLatchX: null };
      this.camera = { x: 1240, y: D.FLOORS.MAIN - 180, zoom: 1.0 };
      this.time = 0;
    }
    say(msg, ms) { this.notice = msg; this.noticeUntil = this.time + (ms || 3000); }
  }

  /* ---------- CaveCollision（地面段 + 石阶坡道） ---------- */
  class CaveCollision {
    constructor(data) { this.d = data; }
    surfacesAt(x, depth) {
      const out = [];
      for (const seg of this.d.GROUND_SEGMENTS[depth]) {
        if (x >= seg.x1 && x <= seg.x2) out.push({ y: seg.y, ramp: false });
      }
      if (depth === D.DEPTH.MAIN) {
        for (const r of this.d.RAMPS) {
          if (x >= r.x1 - 2 && x <= r.x2 + 2) {
            const k = Math.max(0, Math.min(1, (x - r.x1) / (r.x2 - r.x1)));
            out.push({ y: r.y1 + (r.y2 - r.y1) * k, ramp: true });
          }
        }
      }
      return out;
    }
    /** 坡道状态机：只在端点接入坡道，下到坡底后落主室地面并上锁，避免下楼后往右又被吸回坡上 */
    resolve(p, depth, prevY) {
      // 离开坡脚一段距离后解除「刚下楼」锁，允许再次上楼
      if (p.rampLatch != null && Math.abs(p.x - p.rampLatchX) > 100) {
        p.rampLatch = null; p.rampLatchX = null;
      }
      if (depth === D.DEPTH.MAIN) {
        // 1) 已在坡道上：沿坡面平滑上下，到达端点则离坡
        if (p.onRamp != null) {
          const r = this.d.RAMPS[p.onRamp];
          const k = Math.max(0, Math.min(1, (p.x - r.x1) / (r.x2 - r.x1)));
          const ry = r.y1 + (r.y2 - r.y1) * k;
          const atBottom = Math.abs(ry - Math.max(r.y1, r.y2)) < 2;
          if (atBottom && (p.x <= r.x1 + 2 || p.x >= r.x2 - 2)) {
            // 抵达坡底（主室地面）：落到主室地面，并上锁防止立即又爬回坡
            p.onRamp = null;
            const bottomX = r.y1 > r.y2 ? r.x1 : r.x2;
            p.rampLatch = true; p.rampLatchX = bottomX;
            p.y = Math.max(r.y1, r.y2); p.vy = 0; p.onGround = true;
            return { y: p.y, ramp: false };
          }
          if (Math.abs(p.x - r.x1) <= 2 || Math.abs(p.x - r.x2) <= 2) {
            // 抵达坡顶（上层回廊）
            p.onRamp = null;
            p.y = Math.min(r.y1, r.y2); p.vy = 0; p.onGround = true;
            return { y: p.y, ramp: false };
          }
          p.y = ry; p.vy = 0; p.onGround = true;
          return { y: ry, ramp: true };
        }
        // 2) 仅在坡脚/坡顶端点、朝上坡/下坡方向移动时接入坡道
        if (!p.rampLatch) {
          for (let i = 0; i < this.d.RAMPS.length; i++) {
            const r = this.d.RAMPS[i];
            const bottomX = r.y1 > r.y2 ? r.x1 : r.x2;
            const topX = r.y1 > r.y2 ? r.x2 : r.x1;
            const bottomY = Math.max(r.y1, r.y2), topY = Math.min(r.y1, r.y2);
            const climbDir = Math.sign(topX - bottomX); // 朝坡顶的 x 方向
            const nearBottom = Math.abs(p.x - bottomX) <= 22 && Math.abs(p.y - bottomY) <= 14;
            const nearTop = Math.abs(p.x - topX) <= 22 && Math.abs(p.y - topY) <= 14;
            if ((nearBottom && p.vx * climbDir > 0) || (nearTop && p.vx * climbDir < 0)) {
              p.onRamp = i;
              const k = Math.max(0, Math.min(1, (p.x - r.x1) / (r.x2 - r.x1)));
              const ry = r.y1 + (r.y2 - r.y1) * k;
              p.y = ry; p.vy = 0; p.onGround = true;
              return { y: ry, ramp: true };
            }
          }
        }
      }
      // 3) 普通地面吸附：只取水平地面段（坡道已由状态机处理）
      const surfaces = this.surfacesAt(p.x, depth).filter(s => !s.ramp);
      if (p.vy >= 0) {
        let best = null;
        for (const s of surfaces) {
          if (prevY <= s.y + 8 && p.y >= s.y) {
            if (best === null || s.y < best.y) best = s;
          }
        }
        if (best) { p.y = best.y; p.vy = 0; p.onGround = true; return best; }
      }
      p.onGround = false;
      return null;
    }
    floorYAt(x, depth) {
      const s = this.surfacesAt(x, depth);
      return s.length ? Math.min(...s.map(v => v.y)) : null;
    }
  }

  /* ---------- CaveDepth（前后景通道切换） ---------- */
  class CaveDepth {
    constructor(scene) { this.scene = scene; }
    switchTo(depth, spawn, hint) {
      const s = this.scene;
      s.depth = depth;
      s.player.x = spawn.x; s.player.y = spawn.y; s.player.vy = 0; s.player.onGround = true;
      s.usedNodes = s.usedNodes.filter(id => !id.startsWith("depth_portal")); // 通道可双向复用
      if (hint) s.say(hint, 3600);
    }
  }

  /* ---------- CaveCamera（横纵镜头 + 缩放 + 平滑跟随） ---------- */
  class CaveCamera {
    constructor(data) { this.d = data; }
    update(cam, player, dt, focus, bounds) {
      // 相机中心直接对准目标（视口以 cam 为中心），并把角色放在画面中下方
      const halfW = this.d.VIEW.W / (2 * cam.zoom);
      const halfH = this.d.VIEW.H / (2 * cam.zoom);
      let tx = player.x;
      let ty = player.y - halfH * (player.y > 1400 ? 0.28 : 0.5);
      // 镜头贴近阿墨跟随（zoom 1.0，不再一上来展示全景）；聚焦壁画/上层时略微推近
      let tz = 1.0;
      if (focus === "mural") { tx = 1920; ty = 840; tz = 1.08; }
      else if (focus === "upper") tz = 1.04;
      tx = Math.max(halfW, Math.min(this.d.WORLD.W - halfW, tx));
      ty = Math.max(halfH, Math.min(this.d.WORLD.H - halfH, ty));
      // 建筑图模式：镜头限制在这张画内，保证画面始终被画铺满，不露出画外空白
      if (bounds) {
        const spanX = bounds.right - bounds.left, spanY = bounds.bottom - bounds.top;
        tx = spanX > halfW * 2
          ? Math.max(bounds.left + halfW, Math.min(bounds.right - halfW, tx))
          : (bounds.left + bounds.right) / 2;
        ty = spanY > halfH * 2
          ? Math.max(bounds.top + halfH, Math.min(bounds.bottom - halfH, ty))
          : (bounds.top + bounds.bottom) / 2;
      }
      const k = Math.min(1, 0.14 * dt);
      cam.x += (tx - cam.x) * k;
      cam.y += (ty - cam.y) * k;
      cam.zoom += (tz - cam.zoom) * Math.min(1, 0.05 * dt);
    }
  }

  /* ---------- CaveOcclusion（石柱遮挡判定） ---------- */
  class CaveOcclusion {
    constructor(data) { this.d = data; }
    isBehind(x, depth) {
      if (depth !== D.DEPTH.MAIN) return false;
      return this.d.OCCLUDERS.some(o => x >= o.x && x <= o.x + o.w);
    }
    occluderAt(x, depth) {
      if (depth !== D.DEPTH.MAIN) return null;
      return this.d.OCCLUDERS.find(o => x >= o.x && x <= o.x + o.w) || null;
    }
  }

  /* ---------- CaveLighting ---------- */
  class CaveLighting {
    constructor() { this.flicker = 0; }
    update(t) { this.flicker = 0.92 + 0.08 * Math.sin(t * 9) + 0.04 * Math.sin(t * 17); }
    torchRadius(echo) { return (echo ? 340 : 270) * this.flicker; }
  }

  /* ---------- MuralSystem（现实 / 记忆回响） ---------- */
  class MuralSystem {
    constructor(scene) { this.scene = scene; }
    toggle() {
      const s = this.scene;
      s.muralState = s.muralState === D.STATE.REAL ? D.STATE.ECHO : D.STATE.REAL;
      s.say(s.muralState === D.STATE.ECHO
        ? "记忆回响：局部壁画恢复色彩，墙上的鹿影微微呼吸，隐藏的通道显现。"
        : "回到现实：石壁重归昏暗，唯有火炬照亮的颜料仍在。", 3600);
      return s.muralState;
    }
    isEcho() { return this.scene.muralState === D.STATE.ECHO; }
  }

  /* ---------- CaveAudio（区域空间声，WebAudio 合成） ---------- */
  class CaveAudio {
    constructor() { this.ctx = null; this.enabled = true; }
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx && typeof AudioContext !== "undefined") {
        try { this.ctx = new AudioContext(); } catch (e) { this.enabled = false; return null; }
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    }
    tone(freq, dur, gain, pan) {
      const ctx = this.ensure(); if (!ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(gain || 0.04, ctx.currentTime + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
      if (ctx.createStereoPanner) {
        const p = ctx.createStereoPanner(); p.pan.value = pan || 0;
        o.connect(g); g.connect(p); p.connect(ctx.destination);
      } else { o.connect(g); g.connect(ctx.destination); }
      o.start(); o.stop(ctx.currentTime + dur + 0.03);
    }
    cue(name, depth) {
      // 主室开阔低沉、下层甬道短促反射
      const base = { clue: 520, portal: 392, mural: 440, echo: 659 }[name] || 440;
      const dur = depth === D.DEPTH.LOWER ? 0.35 : 1.0;
      this.tone(base, dur, 0.045, 0);
      if (name === "echo") [329.6, 392, 523.2].forEach((f, i) =>
        setTimeout(() => this.tone(f, 1.8, 0.04, (i - 1) * 0.2), i * 170));
    }
  }

  /* ---------- ChamberSystem（多主室 · 逐章点亮 / 串行解锁） ---------- */
  class ChamberSystem {
    constructor(data) {
      this.d = data;
      this.reset();
    }
    reset() {
      // 第 1 主室初始已开启（可进入）、但尚未点亮（壁画待复活）；
      // 其余主室沉睡封闭，须逐章完成并点亮前一主室才会开启。
      this.chambers = this.d.CHAMBERS.map((c, i) => ({
        ...c,
        lit: false,          // 本章壁画是否已复活点亮
        unlocked: i === 0    // 石门是否已开启、可进入
      }));
      this.current = 0;      // 当前所在主室索引
      this.overviewOpen = false;
    }
    get(idx) { return this.chambers[idx == null ? this.current : idx] || null; }
    isUnlocked(idx) { return !!(this.chambers[idx] && this.chambers[idx].unlocked); }
    isLit(idx) { return !!(this.chambers[idx] && this.chambers[idx].lit); }
    /** 完成当前主室：点亮当前室，并串行解锁紧邻的下一主室 */
    completeCurrent() {
      const cur = this.chambers[this.current];
      if (!cur) return null;
      const wasLit = cur.lit;
      cur.lit = true;
      const next = this.chambers[this.current + 1];
      let opened = null;
      if (next && !next.unlocked) { next.unlocked = true; opened = next; }
      return { lit: cur, opened, firstTime: !wasLit };
    }
    /** 进入主室（仅允许已解锁） */
    enter(idx) {
      if (!this.isUnlocked(idx)) return false;
      this.current = idx;
      return true;
    }
    /** 相邻主室移动；dir = -1 上一室 / +1 下一室 */
    move(dir) {
      const target = this.current + dir;
      if (!this.isUnlocked(target)) return { ok: false, target };
      this.current = target;
      return { ok: true, target, chamber: this.chambers[target] };
    }
    stats() {
      return {
        total: this.chambers.length,
        lit: this.chambers.filter(c => c.lit).length,
        unlocked: this.chambers.filter(c => c.unlocked).length,
        current: this.current
      };
    }
  }

  /* ---------- CaveLayers（四层视差配置） ---------- */
  const LAYER_PARALLAX = Object.freeze({
    distant: 0.15, midground: 0.35, near: 1.0, foreground: 1.22
  });

  return Object.freeze({
    CaveScene, CaveCollision, CaveDepth, CaveCamera, CaveOcclusion,
    CaveLighting, MuralSystem, CaveAudio, ChamberSystem, LAYER_PARALLAX
  });
});
