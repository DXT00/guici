/* 《龟兹：壁中梦》鹿王壁画复活原型 · 渲染层
 * 龟兹矿物色 + 低饱和水彩手绘风格；复用森林入口五层背景，菱格世界与壁画四状态为原创绘制。
 * 浏览器挂到 window.GuiciMuralRender。
 */
(function (root, factory) {
  const api = factory(root && root.GuiciMuralData);
  if (root) root.GuiciMuralRender = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (D) {
  "use strict";

  const P = Object.freeze({
    stoneBlue: "#354D67", lapis: "#34436D", stoneGreen: "#52776C",
    greyCyan: "#647B79", ochre: "#895B45", earthRed: "#985D4C",
    earthYellow: "#A18A67", greyBrown: "#776B5B", muralWhite: "#C4BBA5",
    plaster: "#C9BDA3", ink: "#4A3C34", deep: "#3B322E"
  });

  function seeded(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function wash(ctx, x, y, rx, ry, color, alpha, rot) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    ctx.translate(x, y); if (rot) ctx.rotate(rot);
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  /* ---------- 背景：远景山峦（无素材时回退） ---------- */
  function fallbackSky(ctx, H) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#C4BBA5"); g.addColorStop(0.55, "#8A9A93"); g.addColorStop(1, "#6F8278");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, H);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = [P.greyCyan, P.stoneGreen, "#6A8077", "#5D726B"][i];
      ctx.globalAlpha = 0.32 + i * 0.12;
      ctx.beginPath(); ctx.moveTo(0, 430 + i * 25);
      for (let x = 0; x <= 1280; x += 160) {
        const y = 430 + i * 25 - Math.sin(x / 180 + i * 1.7) * (60 - i * 8) - seeded(i * 13 + x) * 28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawParallaxLayer(ctx, img, cameraX, factor, alpha, W, H) {
    if (!img) return;
    const dw = W * 1.30, dh = H * 1.30;
    const shift = (cameraX * factor) % dw;
    ctx.save(); ctx.globalAlpha = alpha;
    for (let k = -1; k <= 1; k++) ctx.drawImage(img, (W - dw) / 2 - shift + k * dw, (H - dh) / 2, dw, dh);
    ctx.restore();
  }

  /* ---------- 阿墨（复用现有 288×576 六帧精灵表） ---------- */
  function drawAmo(ctx, x, y, face, moving, t, assets) {
    const sheet = assets.amoWalk || assets.amoIdle;
    const frameW = 288, frameH = 576, scale = 178 / 278;
    const dw = frameW * scale, dh = frameH * scale;
    ctx.save(); ctx.translate(x, y); ctx.scale(face, 1);
    wash(ctx, 0, 2, dw * 0.19, 4, "#463B3438", 1);
    if (sheet && sheet.complete && sheet.naturalWidth >= frameW) {
      const count = 6, fps = moving ? 8 : 3;
      const idx = Math.floor(t * fps) % count;
      const use = moving ? assets.amoWalk : assets.amoIdle;
      if (use && use.complete && use.naturalWidth >= count * frameW) {
        ctx.drawImage(use, idx * frameW, 0, frameW, frameH, -dw / 2, -dh, dw, dh);
        ctx.restore(); return;
      }
    }
    // 回退剪影
    ctx.fillStyle = "#7D4C50"; ctx.beginPath(); ctx.ellipse(0, -46, 17, 43, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#54776E"; ctx.beginPath(); ctx.arc(0, -91, 13, 0, 0, 7); ctx.fill();
    ctx.restore();
  }

  /* ---------- 小鹿（idle / walk 共用底部锚点与显示基准） ---------- */
  function drawFawn(ctx, x, y, scale, t, assets, state) {
    const idle = (assets.fawnIdle || []).filter(i => i && i.complete && i.naturalWidth);
    const walking = !!state && state.state === "walk";
    const actionFrames = walking ? (assets.fawnWalk || []) : (assets.fawnIdle || []);
    const ready = actionFrames.filter(i => i && i.complete && i.naturalWidth);
    const base = idle[0] || ready[0];
    const h = 96 * (scale || 1);
    const w = base ? h * (base.naturalWidth / base.naturalHeight) : h * 0.92;
    ctx.save(); ctx.translate(x, y); ctx.scale(state && state.face === -1 ? -1 : 1, 1);
    wash(ctx, 0, 2, w * 0.34, 4, "#463B3430", 1);
    if (ready.length) {
      const fps = walking ? 8 : 3;
      const f = ready[Math.floor(t * fps) % ready.length];
      // idle / walk 始终使用同一显示宽高与地面锚点，避免动作切换时忽大忽小。
      ctx.drawImage(f, -w / 2, -h, w, h);
    } else {
      ctx.fillStyle = P.muralWhite; ctx.beginPath(); ctx.ellipse(0, -30, 28, 14, 0, 0, 7); ctx.fill();
      ctx.fillStyle = P.ochre; ctx.fillRect(-16, -20, 4, 20); ctx.fillRect(12, -20, 4, 20);
      ctx.beginPath(); ctx.arc(26, -46, 9, 0, 7); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- 鹿形壁画（四状态核心视觉，画在洞窟墙上） ---------- */
  function drawDeerMural(ctx, x, y, w, h, muralState, t, awakened) {
    ctx.save(); ctx.translate(x, y);
    // 石壁底与斑驳
    ctx.fillStyle = "#8E7A67"; roundRect(ctx, 0, 0, w, h, 6); ctx.fill();
    const wall = ctx.createLinearGradient(0, 0, 0, h);
    wall.addColorStop(0, "#9E8B74"); wall.addColorStop(1, "#6E5D51");
    ctx.fillStyle = wall; ctx.fillRect(8, 8, w - 16, h - 16);
    for (let i = 0; i < 90; i++) {
      wash(ctx, 12 + seeded(i * 3) * (w - 24), 12 + seeded(i * 7 + 1) * (h - 24),
        3 + seeded(i * 11) * 14, 2 + seeded(i * 5) * 7,
        i % 3 ? "#C4BBA5" : "#5B4A41", 0.06 + seeded(i * 13) * 0.08, seeded(i) * 3);
    }

    const reveal = { damaged: 0.15, emerging: 0.55, restored: 1, echoing: 1 }[muralState] || 0.15;
    const colorReady = reveal >= 1;
    const sway = awakened && muralState === "echoing" ? Math.sin(t * 1.6) * 3 : 0;
    const breathe = awakened && muralState === "echoing" ? Math.sin(t * 2.1) * 1.5 : 0;

    // 菱格边框：随设色恢复
    ctx.save(); ctx.globalAlpha = 0.25 + 0.65 * reveal;
    ctx.strokeStyle = colorReady ? P.earthYellow : "#B4A48C"; ctx.lineWidth = 3;
    roundRect(ctx, 14, 14, w - 28, h - 28, 4); ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const gx = 22 + i * ((w - 44) / 7);
      ctx.beginPath(); ctx.moveTo(gx, 14); ctx.lineTo(gx + (w - 44) / 14, 32);
      ctx.lineTo(gx, 50); ctx.lineTo(gx - (w - 44) / 14, 32); ctx.closePath(); ctx.stroke();
    }
    ctx.restore();

    // 山形与植物（龟兹概括性山峦，非机械菱格）
    ctx.save(); ctx.globalAlpha = 0.2 + 0.75 * reveal;
    ctx.fillStyle = colorReady ? P.stoneBlue : "#837668";
    ctx.beginPath(); ctx.moveTo(20, h - 56);
    ctx.quadraticCurveTo(w * 0.22, h * 0.42, w * 0.42, h * 0.62);
    ctx.quadraticCurveTo(w * 0.65, h * 0.34, w - 20, h - 56);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = colorReady ? P.stoneGreen : "#8D8574";
    for (let i = 0; i < 5; i++) {
      const px = 40 + i * 62 + sway * (i % 2 ? 1 : -1);
      ctx.beginPath(); ctx.ellipse(px, h - 62, 20, 32, (i - 2) * 0.18, 0, 7); ctx.fill();
    }
    ctx.restore();

    // 鹿：朝右（核心谜题答案），随复原逐步清晰
    ctx.save(); ctx.translate(w * 0.56, h * 0.68 + breathe); ctx.globalAlpha = 0.25 + 0.75 * reveal;
    const body = colorReady ? P.earthRed : "#A38E78";
    const line = colorReady ? P.lapis : "#6E6053";
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(0, -12, 54, 25, -0.06, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(44, -40, 15, 26, 0.35, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(58, -56, 12, 9, -0.15, 0, 7); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 6; ctx.lineCap = "round";
    for (const lx of [-34, -16, 20, 36]) {
      ctx.beginPath(); ctx.moveTo(lx, 4); ctx.lineTo(lx - 3, 44); ctx.stroke();
    }
    // 鹿角
    ctx.lineWidth = 4; ctx.strokeStyle = colorReady ? P.earthYellow : "#8C7C69";
    ctx.beginPath(); ctx.moveTo(50, -74); ctx.lineTo(40, -104); ctx.lineTo(26, -120);
    ctx.moveTo(40, -104); ctx.lineTo(56, -124);
    ctx.moveTo(60, -72); ctx.lineTo(72, -100); ctx.lineTo(86, -112); ctx.stroke();
    // 装饰斑纹（复原态显现）
    if (reveal >= 0.55) {
      ctx.fillStyle = colorReady ? P.muralWhite : "#B6A891";
      for (let i = 0; i < 6; i++) wash(ctx, -30 + i * 13, -16 + (i % 2) * 10, 4, 3, ctx.fillStyle, 0.7);
    }
    ctx.fillStyle = P.deep; ctx.beginPath(); ctx.arc(62, -58, 2, 0, 7); ctx.fill();
    ctx.restore();

    // 回响态：植物摇曳光尘与柔和回声波纹
    if (muralState === "echoing" && awakened) {
      for (let i = 0; i < 14; i++) {
        const px = 30 + seeded(i * 9) * (w - 60);
        const py = 24 + seeded(i * 17) * (h - 48) + Math.sin(t * 1.1 + i) * 6;
        wash(ctx, px, py, 2 + seeded(i) * 2, 2, P.muralWhite, 0.18 + 0.14 * Math.sin(t * 2 + i));
      }
      ctx.save(); ctx.globalAlpha = 0.22; ctx.strokeStyle = P.muralWhite; ctx.lineWidth = 2;
      const r = ((t * 28) % 140);
      ctx.beginPath(); ctx.arc(w * 0.56, h * 0.62, 30 + r, 0, 7); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }

  /* ---------- 现实洞窟 ---------- */
  function drawCave(ctx, state, t, assets, nearby) {
    const W = 1280, H = 720;
    const wall = ctx.createLinearGradient(0, 0, 0, H);
    wall.addColorStop(0, "#6E6157"); wall.addColorStop(0.55, "#9C8774"); wall.addColorStop(1, "#4E433D");
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
    // 穹顶与岩层
    ctx.fillStyle = "#342B28";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 175);
    ctx.quadraticCurveTo(280, 70, 450, 145); ctx.quadraticCurveTo(680, 20, 870, 130);
    ctx.quadraticCurveTo(1100, 50, W, 165); ctx.lineTo(W, 0); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.2;
    for (let i = 0; i < 14; i++) {
      ctx.strokeStyle = i % 2 ? "#D7C3A6" : "#342D2A"; ctx.lineWidth = 2 + i % 3;
      ctx.beginPath(); ctx.moveTo(0, 90 + i * 28);
      ctx.bezierCurveTo(330, 40 + i * 30, 780, 130 + i * 20, W, 60 + i * 30); ctx.stroke();
    }
    ctx.restore();
    // 侧壁凹龛
    for (let i = 0; i < 4; i++) {
      const cx = 70 + i * 260;
      ctx.fillStyle = "#5B4B43"; ctx.beginPath(); ctx.moveTo(cx, 520); ctx.lineTo(cx + 16, 200);
      ctx.quadraticCurveTo(cx + 95, 95, cx + 174, 200); ctx.lineTo(cx + 190, 520); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#B59A7D55"; ctx.lineWidth = 4; ctx.stroke();
    }
    // 地面
    ctx.fillStyle = "#403832"; ctx.fillRect(0, D.GROUND, W, H - D.GROUND);
    ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = "#D9B98D";
    for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.ellipse(i * 60, 610 + (i % 4) * 20, 24, 5, 0, 0, 7); ctx.fill(); }
    ctx.restore();

    // 鹿形壁画：随四状态变化
    drawDeerMural(ctx, 760, 210, 370, 330, state.mural.state, t, state.mural.awakened);

    // 火炬柔光
    const px = state.player.x;
    const glow = ctx.createRadialGradient(px + 30, 470, 10, px + 30, 470, 240);
    glow.addColorStop(0, "#D7B47C2E"); glow.addColorStop(1, "#D7B47C00");
    ctx.fillStyle = glow; ctx.fillRect(px - 210, 230, 480, 460);

    // 交互标记
    drawNodeHints(ctx, state, nearby);
    drawAmo(ctx, px, state.player.y, state.player.face, false, t, assets);

    // 洞窟文案引导
    ctx.save(); ctx.font = '14px "Songti SC",serif'; ctx.fillStyle = "#E9DEC9CC";
    const caption = state.mural.awakened
      ? "鹿形重新有了颜色，草木轻晃，石壁深处浮起一段平缓的回声。"
      : "一面残缺的鹿形壁画。山形与植物似乎在暗示什么。";
    ctx.fillText(caption, 40, 660);
    ctx.restore();
  }

  /* ---------- 菱格画中世界的抽象空间 ---------- */
  function drawDiamondBackground(ctx, cameraX, timeState, t) {
    const W = 1280, H = 720;
    const pal = { past: ["#9B8B72", "#6E7C72"], present: ["#8A9A93", "#52776C"], future: ["#7E93A0", "#34436D"] }[timeState];
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, pal[0]); g.addColorStop(1, pal[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const ox = -(cameraX - 2700) * 0.35;
    ctx.save(); ctx.globalAlpha = 0.28; ctx.strokeStyle = P.muralWhite; ctx.lineWidth = 2;
    for (let i = -2; i < 10; i++) {
      const cx = ox + i * 190, cy = 240 + (i % 3) * 95;
      ctx.beginPath(); ctx.moveTo(cx, cy - 70); ctx.lineTo(cx + 70, cy);
      ctx.lineTo(cx, cy + 70); ctx.lineTo(cx - 70, cy); ctx.closePath(); ctx.stroke();
    }
    ctx.restore();
    // 时间指示
    ctx.save(); ctx.font = '13px "Songti SC",serif'; ctx.fillStyle = "#F0E6D2";
    ctx.fillText("记忆状态：" + { past: "过去", present: "现在", future: "未来" }[timeState] + "　（按 Q 切换）", 36, 40);
    ctx.restore();
  }

  /* ---------- 画中森林（五区域横版） ---------- */
  function drawForest3B(ctx, state, t, assets, companion) {
    const W = 1280, H = 720, cam = state.cameraX;
    // 3-B 使用整张森林→石阶全景作为唯一背景底图；禁止叠加森林入口视差层。
    ctx.fillStyle = "#B8B09B"; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(-cam, 0);
    // 新上传的森林→石阶全景优先作为 3-B 背景；加载失败时回退到原石阶背景。
    const transitionBg = assets.bgTransition && assets.bgTransition.complete && assets.bgTransition.naturalWidth
      ? assets.bgTransition : assets.bgStairs;
    if (transitionBg && transitionBg.complete && transitionBg.naturalWidth) {
      // 按原图宽高比绘制，避免横向压扁/拉长；垂直超出部分自然裁切。
      // 背景只负责美术表现，七块跳台与碰撞仍由 STAIR_PLATFORMS 独立控制。
      const bgW = 3650;
      const bgH = bgW * transitionBg.naturalHeight / transitionBg.naturalWidth;
      // 以世界左边界和地面基线统一定位整张全景，避免 x=900 处出现垂直硬切口。
      const bgY = D.GROUND - bgH;
      ctx.drawImage(transitionBg, 0, bgY, bgW, bgH);
    } else {
      const cliff = ctx.createLinearGradient(0, 150, 0, 600);
      cliff.addColorStop(0, "#B5A88C"); cliff.addColorStop(.58, "#9A8B70"); cliff.addColorStop(1, "#756852");
      ctx.fillStyle = cliff;
      ctx.beginPath();
      ctx.moveTo(900, 590); ctx.lineTo(900, 390);
      ctx.quadraticCurveTo(1220, 260, 1510, 365);
      ctx.quadraticCurveTo(1850, 440, 2110, 330);
      ctx.quadraticCurveTo(2480, 210, 2740, 300);
      ctx.quadraticCurveTo(3100, 365, 3710, 250);
      ctx.lineTo(3710, 590); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#D9C7A2AA"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(990, 480); ctx.quadraticCurveTo(1510, 365, 1890, 415);
      ctx.quadraticCurveTo(2400, 450, 2760, 335); ctx.quadraticCurveTo(3100, 315, 3620, 300); ctx.stroke();
      const ground = ctx.createLinearGradient(0, 570, 0, H);
      ground.addColorStop(0, "#8A795F"); ground.addColorStop(1, "#554A3A");
      ctx.fillStyle = ground; ctx.fillRect(980, 590, 680, 130); ctx.fillRect(2990, 452, 660, 268);
      ctx.strokeStyle = "#C8B58E99"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(980, 590); ctx.lineTo(1645, 590); ctx.moveTo(2990, 452); ctx.lineTo(3650, 452); ctx.stroke();
  
    }
    for (const p of D.STAIR_PLATFORMS) {
      if (p.type !== "step") continue;
      const x = p.x1, w = p.x2 - p.x1, y = p.y, h = 18;
      ctx.fillStyle = "rgba(55,45,34,.24)";
      ctx.beginPath(); ctx.ellipse(x + w / 2, y + 8, w * .58, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 7, y - 2); ctx.lineTo(x + w * .22, y - 7); ctx.lineTo(x + w * .48, y - 5);
      ctx.lineTo(x + w * .76, y - 8); ctx.lineTo(x + w - 5, y - 3);
      ctx.lineTo(x + w - 10, y + h); ctx.lineTo(x + w * .68, y + h + 3);
      ctx.lineTo(x + w * .35, y + h + 1); ctx.lineTo(x + 3, y + h - 2); ctx.closePath();
      const side = ctx.createLinearGradient(0, y, 0, y + h + 3);
      side.addColorStop(0, "#8F8065"); side.addColorStop(1, "#625744"); ctx.fillStyle = side; ctx.fill();
      ctx.strokeStyle = "#4E4739AA"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 7, y - 2); ctx.lineTo(x + w * .22, y - 7); ctx.lineTo(x + w * .48, y - 5);
      ctx.lineTo(x + w * .76, y - 8); ctx.lineTo(x + w - 5, y - 3);
      ctx.lineTo(x + w - 12, y + 4); ctx.lineTo(x + w * .70, y + 6);
      ctx.lineTo(x + w * .34, y + 5); ctx.lineTo(x + 3, y + 4); ctx.closePath();
      const top = ctx.createLinearGradient(0, y - 8, 0, y + 7);
      top.addColorStop(0, "#C6B58E"); top.addColorStop(.55, "#AA9874"); top.addColorStop(1, "#8F8065");
      ctx.fillStyle = top; ctx.fill(); ctx.strokeStyle = "#E0CFAA99"; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = "rgba(91,112,94,.42)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 18, y + 1); ctx.quadraticCurveTo(x + 27, y - 2, x + 39, y); ctx.stroke();
      ctx.strokeStyle = "rgba(75,65,51,.35)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x + w * .62, y + 1); ctx.lineTo(x + w * .66, y + 4); ctx.lineTo(x + w * .72, y + 2); ctx.stroke();
    }
    if (companion && companion.visible) drawFawn(ctx, companion.x, companion.y, 1, t, assets, companion);
    drawAmo(ctx, state.player.x, state.player.y, state.player.face, Math.abs(state.player.vx || 0) > .2, t, assets);
    ctx.restore();
  }

  /* ---------- 3-C 溪流渡口：独立 2D 场景背景 ---------- */
  function drawRiver3C(ctx, state, t, assets, nearby, companion) {
    const W = 1280, H = 720, cam = state.cameraX;
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#C8C0A8"); sky.addColorStop(0.58, "#AAB4A5"); sky.addColorStop(1, "#778A7D");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    // 远处山脊：低对比矿物色水彩块面，不复用森林入口图片图层。
    ctx.save(); ctx.translate(-cam * 0.16, 0);
    for (let i = 0; i < 7; i++) {
      const x = i * 260 - 180, base = 440 + (i % 3) * 22;
      ctx.fillStyle = ["#89998F", "#9AA797", "#7D9087"][i % 3]; ctx.globalAlpha = 0.34 + (i % 2) * 0.08;
      ctx.beginPath(); ctx.moveTo(x, base); ctx.quadraticCurveTo(x + 100, base - 170 - (i % 3) * 18, x + 205, base - 24);
      ctx.quadraticCurveTo(x + 245, base + 12, x + 290, base); ctx.lineTo(x + 290, 720); ctx.lineTo(x, 720); ctx.closePath(); ctx.fill();
    }
    ctx.restore(); ctx.globalAlpha = 1;
    ctx.save(); ctx.translate(-cam, 0);
    // 两岸岩壁收束成渡口；水面、岸线与角色地面分层绘制。
    ctx.fillStyle = "#8C806C"; ctx.beginPath(); ctx.moveTo(1650, 590); ctx.lineTo(1680, 390);
    ctx.quadraticCurveTo(1770, 320, 1880, 410); ctx.lineTo(1960, 590); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#A89A7D"; ctx.beginPath(); ctx.moveTo(2320, 590); ctx.lineTo(2380, 350);
    ctx.quadraticCurveTo(2490, 280, 2600, 395); ctx.lineTo(2660, 590); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 18; i++) wash(ctx, 1670 + i * 54, 410 + (i % 4) * 38, 20 + (i % 3) * 8, 8 + (i % 2) * 5, i % 2 ? "#C3B18D" : "#6D7F73", 0.16);
    const water = ctx.createLinearGradient(0, 500, 0, 720); water.addColorStop(0, "#6F9189"); water.addColorStop(1, "#526F6B");
    ctx.fillStyle = water; ctx.globalAlpha = state.mural.puzzles.riverFlow ? 0.78 : 0.92;
    ctx.beginPath(); ctx.moveTo(1900, 535); ctx.quadraticCurveTo(2110, 495, 2320, 535);
    ctx.quadraticCurveTo(2490, 565, 2660, 525); ctx.lineTo(2660, 720); ctx.lineTo(1900, 720); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1; ctx.strokeStyle = "#D9D9C3AA"; ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) { const x = 1940 + i * 78, y = 558 + (i % 3) * 23 + Math.sin(t * 1.2 + i) * 3;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 24, y - 7, x + 52, y + 1); ctx.stroke(); }
    for (let i = 0; i < 22; i++) wash(ctx, 1680 + i * 46, 584 + (i % 3) * 7, 14 + (i % 3) * 5, 5, i % 2 ? "#A99576" : "#697A69", 0.48);
    ctx.fillStyle = "#7C795F"; ctx.fillRect(1500, D.GROUND, 1450, H - D.GROUND);
    ctx.strokeStyle = "#C6B18A99"; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(1500, D.GROUND); ctx.lineTo(1900, D.GROUND); ctx.moveTo(2660, D.GROUND); ctx.lineTo(2950, D.GROUND); ctx.stroke();
    drawWorldNodes(ctx, state, t);
    if (companion && companion.visible) drawFawn(ctx, companion.x, companion.y, 1, t, assets, companion);
    drawAmo(ctx, state.player.x, state.player.y, state.player.face, Math.abs(state.player.vx || 0) > .2, t, assets);
    ctx.restore(); drawNodeHints(ctx, state, nearby);
  }

  function drawMuralWorld(ctx, state, t, assets, nearby, companion) {
    const W = 1280, H = 720, cam = state.cameraX;
    const inDiamond = state.player.x >= 2700 && state.player.x < 3600;
    if (inDiamond) {
      drawDiamondBackground(ctx, cam, state.timeState, t);
    } else {
      fallbackSky(ctx, H);
      if (assets.bgDistant) drawParallaxLayer(ctx, assets.bgDistant, cam, 0.12, 1, W, H);
      if (assets.bgMidground) drawParallaxLayer(ctx, assets.bgMidground, cam, 0.30, 0.9, W, H);
      if (assets.bgNear) drawParallaxLayer(ctx, assets.bgNear, cam, 0.60, 0.95, W, H);
      if (assets.bgMist) drawParallaxLayer(ctx, assets.bgMist, cam, 0.08, 0.55, W, H);
    }

    ctx.save(); ctx.translate(-cam, 0);

    // 地面（随区域调色）
    const groundGrad = ctx.createLinearGradient(0, D.GROUND, 0, H);
    groundGrad.addColorStop(0, inDiamond ? "#5A6B72" : "#776B5B");
    groundGrad.addColorStop(1, "#4A4038");
    ctx.fillStyle = groundGrad; ctx.fillRect(cam - 50, D.GROUND, W + 100, H - D.GROUND);
    ctx.strokeStyle = P.earthYellow + "66"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cam - 50, D.GROUND); ctx.lineTo(cam + W + 50, D.GROUND); ctx.stroke();

    // 区域 3：河流（石闸未开时水位高、阻断；开后露出河床）
    const riverOpen = state.mural.puzzles.riverFlow;
    const waterY = riverOpen ? 650 : 530;
    ctx.save();
    ctx.fillStyle = "#5A7773"; ctx.globalAlpha = riverOpen ? 0.45 : 0.85;
    ctx.beginPath(); ctx.moveTo(2050, waterY);
    ctx.quadraticCurveTo(2220, waterY - 14, 2380, waterY);
    ctx.lineTo(2380, 720); ctx.lineTo(2050, 720); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#D8D6BD88"; ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(2080 + i * 70, waterY + 22 + (i % 2) * 10);
      ctx.quadraticCurveTo(2110 + i * 70, waterY + 10, 2140 + i * 70, waterY + 24); ctx.stroke();
    }
    ctx.restore();
    if (riverOpen) {
      // 河床颜料光泽
      for (let i = 0; i < 6; i++) wash(ctx, 2100 + i * 45, D.GROUND - 4, 18, 6,
        [P.stoneBlue, P.stoneGreen, P.ochre, P.earthRed][i % 4], 0.35 + 0.1 * Math.sin(t * 2 + i));
    }

    // 区域 2：古树 + 石块机关 + 树枝通道
    if (!state.mural.puzzles.forestPath) {
      ctx.strokeStyle = P.greyBrown; ctx.lineWidth = 26; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(1150, D.GROUND); ctx.quadraticCurveTo(1130, 400, 1170, 230); ctx.stroke();
      wash(ctx, 1170, 210, 95, 55, P.stoneGreen, 0.55);
      wash(ctx, 1110, 235, 60, 38, "#6A8A76", 0.5);
      ctx.fillStyle = P.greyBrown; roundRect(ctx, 1256, D.GROUND - 26, 48, 26, 5); ctx.fill();
      ctx.strokeStyle = P.earthYellow; ctx.lineWidth = 2; ctx.stroke();
    } else {
      // 倒下的古树延伸至高处碎片平台；树干上缘与 D.TREE_RAMP 碰撞斜面完全共用坐标。
      const ramp = D.TREE_RAMP;
      const dx = ramp.x2 - ramp.x1, dy = ramp.y2 - ramp.y1;
      const len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
      const cx1 = ramp.x1 + nx * ramp.thickness / 2;
      const cy1 = ramp.y1 + ny * ramp.thickness / 2;
      const cx2 = ramp.x2 + nx * ramp.thickness / 2;
      const cy2 = ramp.y2 + ny * ramp.thickness / 2;
      ctx.save();
      ctx.strokeStyle = "#4B4038"; ctx.lineWidth = ramp.thickness + 8; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(ramp.x1, ramp.y1 + 9); ctx.lineTo(ramp.x2, ramp.y2 + 9); ctx.stroke();
      ctx.strokeStyle = P.greyBrown; ctx.lineWidth = ramp.thickness; 
      ctx.beginPath(); ctx.moveTo(cx1, cy1); ctx.lineTo(cx2, cy2); ctx.stroke();
      // 树皮纹理沿树干方向铺开，避免看起来像一条平直的程序线。
      ctx.strokeStyle = "#A58A68"; ctx.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        const u = 0.12 + i * 0.105;
        const x = ramp.x1 + dx * u, y = ramp.y1 + dy * u;
        ctx.beginPath(); ctx.moveTo(x - 12, y + 11); ctx.lineTo(x + 15, y + 5); ctx.stroke();
      }
      // 残枝从树干下缘伸出，保留古树倒伏的自然形态。
      ctx.strokeStyle = "#5C4B3C"; ctx.lineWidth = 13; ctx.lineCap = "round";
      for (const u of [0.22, 0.43, 0.68]) {
        const x = ramp.x1 + dx * u, y = ramp.y1 + dy * u + 20;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 18, y + 38); ctx.stroke();
      }
      ctx.restore();
      wash(ctx, 1290, D.GROUND - 42, 54, 14, P.stoneGreen, 0.28);
    }

    // 区域 5：复原壁画远景与返回石门
    ctx.fillStyle = "#66584D";
    ctx.beginPath(); ctx.moveTo(3830, D.GROUND); ctx.lineTo(3830, 320);
    ctx.quadraticCurveTo(3980, 190, 4130, 320); ctx.lineTo(4130, D.GROUND); ctx.closePath(); ctx.fill();
    drawDeerMural(ctx, 3848, 320, 264, 240,
      state.mural.puzzles.memorySequence ? "restored" : "damaged", t, state.mural.awakened);
    ctx.fillStyle = "#9B8A73";
    ctx.beginPath(); ctx.moveTo(4175, D.GROUND); ctx.lineTo(4180, 370);
    ctx.quadraticCurveTo(4250, 300, 4320, 370); ctx.lineTo(4320, D.GROUND); ctx.closePath(); ctx.fill();

    // 3-B 横向石阶：独立小型踏台，仅出现在上行区域；平路不额外铺设台阶。
    for (const p of D.PLATFORMS) {
      if (p.hidden && !state.mural.puzzles.forestPath) continue;
      const stair = !!p.stair;
      const side = stair ? "#5B5045" : (inDiamond ? "#34436D" : P.greyBrown);
      const top = stair ? "#A18D70" : (inDiamond ? "#647B91" : "#8B7A63");
      ctx.save();
      ctx.fillStyle = side;
      ctx.beginPath(); ctx.moveTo(p.x + 5, p.y + 5); ctx.lineTo(p.x + p.w, p.y + 5);
      ctx.lineTo(p.x + p.w - 9, p.y + 24); ctx.lineTo(p.x + 13, p.y + 24); ctx.closePath(); ctx.fill();
      const stone = ctx.createLinearGradient(p.x, p.y, p.x, p.y + 9);
      stone.addColorStop(0, stair ? "#C1AD8B" : top);
      stone.addColorStop(1, top);
      ctx.fillStyle = stone;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.w - 5, p.y);
      ctx.lineTo(p.x + p.w, p.y + 5); ctx.lineTo(p.x + 5, p.y + 5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = stair ? "#D0B99599" : P.earthYellow + "88";
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(p.x + 7, p.y + 2);
      ctx.lineTo(p.x + p.w - 9, p.y + 2); ctx.stroke();
      if (stair) {
        ctx.strokeStyle = "#75634F88"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(p.x + p.w * 0.34, p.y + 7);
        ctx.lineTo(p.x + p.w * 0.31, p.y + 15);
        ctx.moveTo(p.x + p.w * 0.72, p.y + 7);
        ctx.lineTo(p.x + p.w * 0.76, p.y + 13); ctx.stroke();
      }
      ctx.restore();
    }

    if (state.chapterStage === "STAGE4_FRAGMENTS") {
      D.FRAGMENTS.forEach((fragment, index) => {
        if (state.fragments[index]) return;
        const bob = Math.sin(t * 2.4 + index * 1.7) * 7;
        ctx.save(); ctx.translate(fragment.x, fragment.y + bob); ctx.rotate(Math.sin(t + index) * .12);
        ctx.fillStyle = ["#A9B9A0", "#C9A66B", "#7E9E9A"][index];
        ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(16, -4); ctx.lineTo(8, 18); ctx.lineTo(-13, 10); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#F0E4CF"; ctx.lineWidth = 2; ctx.stroke();
        ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(0, 0, 28 + Math.sin(t * 2 + index) * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      });
    }
    // 交互节点视觉
    drawWorldNodes(ctx, state, t);

    // 小鹿（行为线索）
    if (companion && companion.visible) {
      drawFawn(ctx, companion.x, companion.y, 1, t, assets, companion);
    }
    // 阿墨（世界坐标）
    const moving = Math.abs(state.player.vx) > 0.2;
    drawAmo(ctx, state.player.x, state.player.y, state.player.face, moving, t, assets);
    ctx.restore();

    drawNodeHints(ctx, state, nearby);
  }

  function drawWorldNodes(ctx, state, t) {
    for (const n of D.NODES) {
      if (n.timeState && n.timeState !== state.timeState) continue;
      if ((n.requiresPuzzles || []).some(p => !state.mural.puzzles[p])) continue;
      const done = state.usedNodes.includes(n.id);
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.4 + n.x * 0.01);
      if (n.type === "companion") {
        if (done) continue;
        ctx.save(); ctx.globalAlpha = 0.62 + 0.25 * pulse;
        ctx.strokeStyle = P.earthYellow; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(n.x, n.y - 34, 18 + 3 * pulse, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      } else if (n.type === "clue") {
        if (done) continue;
        wash(ctx, n.x, n.y - 8, 10, 5, P.muralWhite, 0.2 + 0.25 * pulse);
        ctx.fillStyle = "#E7D9BC"; ctx.beginPath(); ctx.arc(n.x, n.y - 22, 3.5, 0, 7); ctx.fill();
      } else if (n.type === "mechanism") {
        ctx.save(); ctx.globalAlpha = 0.5 + 0.3 * pulse;
        ctx.strokeStyle = n.id === "altar_time" ? P.lapis : P.earthYellow;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(n.x, n.y - 20, 14 + 3 * pulse, 0, 7); ctx.stroke();
        ctx.restore();
      } else if (n.type === "memory") {
        const collected = state.mural.memories[n.memoryType];
        const visible = n.requiresClues ? n.requiresClues.every(c => state.clues.includes(c)) : true;
        if (!visible || collected) continue;
        const col = D.MEMORY_TYPES[n.memoryType].color;
        ctx.save(); ctx.translate(n.x, n.y - 42 + Math.sin(t * 2) * 5); ctx.rotate(Math.sin(t + n.x) * 0.12);
        ctx.fillStyle = col; ctx.globalAlpha = 0.85;
        ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(13, -2); ctx.lineTo(6, 15); ctx.lineTo(-12, 8); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = P.muralWhite; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      } else if (n.type === "puzzle" || n.type === "portal") {
        ctx.save(); ctx.globalAlpha = done ? 0.25 : 0.55 + 0.25 * pulse;
        ctx.strokeStyle = P.earthYellow; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(n.x, n.y - 30, 22 + 4 * pulse, 0, 7); ctx.stroke(); ctx.restore();
      }
    }
  }

  function drawNodeHints(ctx, state, nearby) {
    if (!nearby) return;
    const label = nearby.title || nearby.label || "互动";
    ctx.save(); ctx.font = '13px "Songti SC",serif';
    const tw = ctx.measureText("[E] " + label).width + 24;
    const bx = Math.max(20, Math.min(1280 - tw - 20, (nearby.x - state.cameraX) - tw / 2));
    const by = Math.max(60, nearby.y - 92);
    ctx.fillStyle = "#26251EDD"; roundRect(ctx, bx, by, tw, 30, 15); ctx.fill();
    ctx.strokeStyle = "#D5C3A088"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = "#F0E4CF"; ctx.fillText("[E] " + label, bx + 12, by + 20);
    ctx.restore();
  }

  /* ---------- HUD / 观察谜题 / 记忆册 / 结局 ---------- */
  function drawHUD(ctx, state, hud, region) {
    const W = 1280;
    ctx.save();
    ctx.fillStyle = "#26251ECC"; roundRect(ctx, 22, 18, 346, 62, 8); ctx.fill();
    ctx.strokeStyle = "#D5C3A055"; ctx.lineWidth = 1; ctx.stroke();
    ctx.font = '14px "Songti SC",serif'; ctx.fillStyle = "#F0E4CF";
    ctx.fillText("鹿王壁画 · " + { damaged: "残缺", emerging: "显现", restored: "复原", echoing: "回响" }[state.mural.state], 36, 42);
    ctx.font = '11px system-ui,sans-serif'; ctx.fillStyle = "#C7B99E";
    const stageLabel = state.chapterStage === "3B_STAIRS" ? "3-B 横向石阶" : state.chapterStage === "STAGE4_FRAGMENTS" ? `阶段4 碎片 ${state.fragmentsCollected}/3` : state.chapterStage === "3C_RIVER" ? "3-C 溪流渡口" : "3-A 林缘初醒";
    ctx.fillText(`${stageLabel}　记忆 ${hud.collected}/${hud.total}　${region ? region.name : "现实洞窟"}`, 36, 64);
    // 五类记忆图标
    let ix = 392;
    for (const k of D.MEMORY_TYPE_KEYS) {
      const col = D.MEMORY_TYPES[k].color;
      const got = state.mural.memories[k];
      ctx.beginPath(); ctx.arc(ix, 36, 8, 0, 7);
      ctx.fillStyle = got ? col : "#C4BBA522"; ctx.fill();
      ctx.strokeStyle = got ? P.muralWhite : "#C4BBA566"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.font = '10px "Songti SC",serif'; ctx.fillStyle = "#DFD3BC";
      ctx.fillText(D.MEMORY_TYPES[k].label.slice(0, 2), ix - 10, 62);
      ix += 44;
    }
    // 右上操作
    ctx.textAlign = "right"; ctx.font = '11px system-ui,sans-serif'; ctx.fillStyle = "#DFD3BCCC";
    ctx.fillText("← → 移动　空格 跳跃　E 互动　M 记忆册　Q 切换时间　R 重置", W - 22, 34);
    ctx.restore();
  }

  function drawObservation(ctx, t) {
    ctx.save(); ctx.fillStyle = "#211B1BE8"; ctx.fillRect(0, 0, 1280, 720);
    ctx.textAlign = "center";
    ctx.fillStyle = "#E9D9BC"; ctx.font = '22px "Songti SC",serif';
    ctx.fillText("观察壁画 · 鹿原本朝向哪一边？", 640, 150);
    ctx.fillStyle = "#C7B99E"; ctx.font = '13px "Songti SC",serif';
    ctx.fillText("旁边的山形与植物都向右舒展，鹿的姿态应与它们呼应。", 640, 190);

    // 左 / 右两个选择
    const opts = [{ key: "left", x: 440, label: "朝左" }, { key: "right", x: 840, label: "朝右" }];
    for (const o of opts) {
      ctx.save(); ctx.translate(o.x, 400);
      ctx.fillStyle = "#3A322B"; roundRect(ctx, -140, -120, 280, 240, 10); ctx.fill();
      ctx.strokeStyle = "#D5C3A077"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.scale(o.key === "left" ? -1 : 1, 1);
      // 简化鹿剪影
      ctx.fillStyle = P.earthRed;
      ctx.beginPath(); ctx.ellipse(0, 10, 60, 28, -0.06, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(50, -20, 16, 28, 0.35, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(64, -40, 12, 9, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = P.lapis; ctx.lineWidth = 6; ctx.lineCap = "round";
      for (const lx of [-38, -18, 22, 40]) { ctx.beginPath(); ctx.moveTo(lx, 30); ctx.lineTo(lx - 3, 80); ctx.stroke(); }
      ctx.lineWidth = 4; ctx.strokeStyle = P.earthYellow;
      ctx.beginPath(); ctx.moveTo(56, -60); ctx.lineTo(46, -92); ctx.lineTo(32, -108); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "#E9D9BC"; ctx.font = '15px "Songti SC",serif';
      ctx.fillText(o.label + "　（按 " + (o.key === "left" ? "A / ←" : "D / →") + "）", o.x, 560);
    }
    ctx.fillStyle = "#C7B99E"; ctx.font = '12px system-ui,sans-serif';
    ctx.fillText("ESC 退出观察", 640, 650);
    ctx.restore();
  }

  function drawCodex(ctx, codex, state) {
    ctx.save(); ctx.fillStyle = "#211B1BE8"; ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = "#E9D9BC"; ctx.font = '22px "Songti SC",serif';
    ctx.fillText("记忆册 · 鹿王壁画", 60, 70);
    const st = codex.stats, m = st.murals["deer_mural_01"];
    ctx.font = '13px system-ui,sans-serif'; ctx.fillStyle = "#C7B99E";
    ctx.fillText(`已收集 ${st.totalCollected}/${st.totalDefined}　完成度 ${Math.round(st.completionRatio * 100)}%　已唤醒壁画 ${st.awakenedCount}`, 60, 104);
    // 五类统计条
    let y = 150;
    for (const k of D.MEMORY_TYPE_KEYS) {
      const label = D.MEMORY_TYPES[k].label, got = st.byType[k] || 0, total = st.byTypeTotal[k] || 0;
      ctx.fillStyle = "#DFD3BC"; ctx.font = '13px "Songti SC",serif'; ctx.fillText(label, 60, y);
      ctx.fillStyle = "#443B33"; roundRect(ctx, 150, y - 13, 180, 12, 6); ctx.fill();
      ctx.fillStyle = D.MEMORY_TYPES[k].color;
      if (total) { roundRect(ctx, 150, y - 13, 180 * (got / total), 12, 6); ctx.fill(); }
      ctx.fillStyle = "#C7B99E"; ctx.font = '12px system-ui,sans-serif'; ctx.fillText(`${got}/${total}`, 342, y);
      y += 32;
    }
    // 发现方式统计
    ctx.fillStyle = "#DFD3BC"; ctx.font = '13px "Songti SC",serif';
    ctx.fillText("发现方式分布", 460, 150);
    y = 186;
    for (const [src, v] of Object.entries(st.byDiscoverySource)) {
      ctx.fillStyle = "#C7B99E"; ctx.font = '12px "Songti SC",serif';
      ctx.fillText(`${D.DISCOVERY_SOURCES[src]}：${v.collected}/${v.total}`, 460, y);
      y += 28;
    }
    // 记忆条目与回述
    ctx.fillStyle = "#DFD3BC"; ctx.font = '13px "Songti SC",serif';
    ctx.fillText("记忆条目", 760, 150);
    y = 186;
    for (const e of codex.entries) {
      ctx.fillStyle = e.status === "collected" ? "#F0E4CF" : "#9C9282";
      ctx.font = '13px "Songti SC",serif';
      ctx.fillText(`${e.status === "collected" ? "◆" : "◇"} ${e.label}（${e.source}）`, 760, y);
      ctx.fillStyle = "#A99E8B"; ctx.font = '11px "Songti SC",serif';
      wrapText(ctx, e.recall, 760, y + 18, 460, 16, 2);
      y += 66;
    }
    ctx.textAlign = "center"; ctx.fillStyle = "#C7B99E"; ctx.font = '12px system-ui,sans-serif';
    ctx.fillText("按 M 或 ESC 关闭记忆册", 640, 680);
    ctx.restore();
  }

  function wrapText(ctx, text, x, y, maxW, lh, maxLines) {
    let line = "", lines = 0;
    for (const ch of text) {
      if (ctx.measureText(line + ch).width > maxW) {
        ctx.fillText(line, x, y + lines * lh); lines++; line = ch;
        if (lines >= maxLines) return;
      } else line += ch;
    }
    if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lh);
  }

  function drawEnding(ctx, codex, t) {
    ctx.save(); ctx.fillStyle = "#211B1BCC"; ctx.fillRect(0, 0, 1280, 720);
    const w = 660, h = 360, x = (1280 - w) / 2, y = (720 - h) / 2;
    ctx.fillStyle = "#2B2622F2"; roundRect(ctx, x, y, w, h, 12); ctx.fill();
    ctx.strokeStyle = "#D5C3A088"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#E8C99A"; ctx.font = '26px "Songti SC",serif';
    ctx.fillText("鹿王壁画 · 重新苏醒", 640, y + 64);
    const st = codex.stats;
    ctx.fillStyle = "#DFD3BC"; ctx.font = '14px "Songti SC",serif';
    ctx.fillText("色彩回到石壁，草木轻轻摇动，鹿影缓缓呼吸，石壁深处浮起一段平缓的回声。", 640, y + 112);
    ctx.fillStyle = "#C7B99E"; ctx.font = '13px system-ui,sans-serif';
    ctx.fillText(`记忆 ${st.totalCollected}/${st.totalDefined}　完成度 ${Math.round(st.completionRatio * 100)}%　线索 ${codex.entries.length ? "已串联" : ""}`, 640, y + 156);
    // 五类记忆图标
    let ix = x + 110;
    for (const k of D.MEMORY_TYPE_KEYS) {
      ctx.beginPath(); ctx.arc(ix, y + 202, 15, 0, 7);
      ctx.fillStyle = D.MEMORY_TYPES[k].color; ctx.fill();
      ctx.strokeStyle = P.muralWhite; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#DFD3BC"; ctx.font = '11px "Songti SC",serif';
      ctx.fillText(D.MEMORY_TYPES[k].label, ix, y + 236);
      ix += 110;
    }
    ctx.fillStyle = "#A99E8B"; ctx.font = '12px "Songti SC",serif';
    ctx.fillText("她不寻找答案。她只是经过，记得，并看见。", 640, y + 290);
    ctx.fillStyle = "#C7B99E"; ctx.font = '11px system-ui,sans-serif';
    ctx.fillText("按任意键继续留在洞窟 · M 打开记忆册", 640, y + 328);
    ctx.restore();
  }

  function drawNotice(ctx, text, alpha) {
    if (!text) return;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.font = '14px "Songti SC",serif';
    const w = ctx.measureText(text).width + 44;
    ctx.fillStyle = "#26251EE8"; roundRect(ctx, (1280 - w) / 2, 110, w, 42, 8); ctx.fill();
    ctx.strokeStyle = "#D5C3A088"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = "#F0E4CF"; ctx.textAlign = "center";
    ctx.fillText(text, 640, 137); ctx.restore();
  }

  return Object.freeze({
    P, drawCave, drawMuralWorld, drawForest3B, drawRiver3C, drawDeerMural, drawAmo, drawFawn,
    drawHUD, drawObservation, drawCodex, drawEnding, drawNotice
  });
});
