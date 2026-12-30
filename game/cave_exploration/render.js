/* 《龟兹：壁中梦》立体洞窟探索原型 · 渲染层 v2
 * 氛围基调（参考序章概念图）：古朴、空灵、宏大。
 * 暖金米色天光 + 层叠远山 + 雾带 + 瀑布 + 巨大半透明飞天 + 金鹿；
 * 龟兹矿物色（石青/石绿/赭石/土红/土黄/灰褐/壁画白）低饱和叠染。
 * 现实（安静的石窟）↔ 记忆回响（暖金亮起、飞天浮现、金鹿现身）。
 */
(function (root, factory) {
  const D = root && root.GuiciCaveData;
  const api = factory(D);
  if (root) root.GuiciCaveRender = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (D) {
  "use strict";

  const P = Object.freeze({
    stoneBlue: "#354D67", lapis: "#34436D", stoneGreen: "#52776C",
    greyCyan: "#647B79", ochre: "#895B45", earthRed: "#985D4C",
    earthYellow: "#A18A67", greyBrown: "#776B5B", muralWhite: "#C4BBA5",
    plaster: "#C9BDA3", ink: "#4A3C34", deep: "#2A2320",
    sun: "#F3E5C4", mist: "#F1E5CC", gold: "#D9A95E", goldLight: "#F0D9A6"
  });
  const PAD = 1800;

  function seeded(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }
  function mod(v, m) { return ((v % m) + m) % m; }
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

  /* ---------- 远景：暖天光 / 层叠远山 / 瀑布 ---------- */
  function drawHills(ctx, baseY, amp, color, alpha, seed, step) {
    const W = D.WORLD.W;
    const g = ctx.createLinearGradient(0, baseY - amp, 0, baseY + 170);
    g.addColorStop(0, hexA(color, alpha));
    g.addColorStop(0.6, hexA(color, alpha * 0.92));
    g.addColorStop(1, hexA(color, 0));
    ctx.save();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-PAD, baseY + 1200);
    ctx.lineTo(-PAD, baseY);
    let x = -PAD, i = 0;
    while (x < W + PAD) {
      const w = step * (0.72 + seeded(i + seed) * 0.6);
      const h = amp * (0.55 + seeded(i * 3 + seed) * 0.8);
      const nx = x + w;
      // 圆顶馒头山（克孜尔式概括山形，非尖峰）
      ctx.bezierCurveTo(x + w * 0.16, baseY - h * 0.45, x + w * 0.3, baseY - h, x + w * 0.5, baseY - h);
      ctx.bezierCurveTo(x + w * 0.7, baseY - h, x + w * 0.86, baseY - h * 0.5, nx, baseY - amp * 0.06);
      x = nx; i++;
    }
    ctx.lineTo(W + PAD, baseY + 1200);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawWaterfall(ctx, x, top, bottom, echo, t) {
    const w = 66;
    // 底部水雾
    const mg = ctx.createRadialGradient(x, bottom - 10, 10, x, bottom - 10, 260);
    mg.addColorStop(0, echo ? "rgba(252,245,226,0.6)" : "rgba(244,236,216,0.42)");
    mg.addColorStop(1, "rgba(244,236,216,0)");
    ctx.fillStyle = mg; ctx.fillRect(x - 270, bottom - 190, 540, 320);
    // 水带（4 股）+ 从上到下渐显
    const wg = ctx.createLinearGradient(0, top, 0, bottom);
    wg.addColorStop(0, "rgba(250,243,226,0)");
    wg.addColorStop(0.12, "rgba(250,243,226,0.85)");
    wg.addColorStop(0.9, "rgba(250,243,226,0.7)");
    wg.addColorStop(1, "rgba(250,243,226,0.2)");
    ctx.save();
    ctx.fillStyle = wg;
    ctx.globalAlpha = echo ? 0.92 : 0.6;
    for (let i = 0; i < 4; i++) {
      const sx = x - w / 2 + i * (w / 4);
      const sw = w / 4 + 3;
      ctx.beginPath();
      ctx.moveTo(sx, top);
      for (let y = top; y <= bottom; y += 70) {
        ctx.lineTo(sx + Math.sin(y * 0.016 + t * 1.5 + i) * 2.6, y);
      }
      ctx.lineTo(sx + sw, bottom);
      for (let y = bottom; y >= top; y -= 70) {
        ctx.lineTo(sx + sw + Math.sin(y * 0.016 + t * 1.5 + i) * 2.6, y);
      }
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function drawSky(ctx, echo, t, chamber) {
    const W = D.WORLD.W, H = D.WORLD.H;
    const top = (chamber && chamber.skyTop) || "#F1E5CA";
    const mid = (chamber && chamber.skyMid) || "#EBD9B4";
    const g = ctx.createLinearGradient(0, -400, 0, 1300);
    g.addColorStop(0.0, echo ? "#F8ECD2" : top);
    g.addColorStop(0.42, echo ? "#F5E4BF" : mid);
    g.addColorStop(0.76, echo ? "#E7D0A8" : "#DBC59E");
    g.addColorStop(1.0, echo ? "#D2B78D" : "#C2A983");
    ctx.fillStyle = g;
    ctx.fillRect(-PAD, -PAD, W + PAD * 2, H + PAD * 2);

    // 右上方天光来处
    const sg = ctx.createRadialGradient(2460, 250, 40, 2460, 250, 1400);
    sg.addColorStop(0, echo ? "rgba(255,243,208,0.78)" : "rgba(252,238,203,0.52)");
    sg.addColorStop(0.45, "rgba(250,231,192,0.16)");
    sg.addColorStop(1, "rgba(250,231,192,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(-PAD, -PAD, W + PAD * 2, H + PAD * 2);

    // 层叠远山（越远越淡越偏灰青）
    drawHills(ctx, 640, 190, "#C9CDBB", 0.55, 11, 520);
    drawHills(ctx, 720, 230, "#A3B5AB", 0.70, 37, 470);
    drawHills(ctx, 800, 250, "#8A9E94", 0.80, 73, 420);

    // 山谷亮雾：山脚没入雾中，中下部透亮而不是一片灰绿
    const mp = ctx.createLinearGradient(0, 800, 0, 1180);
    mp.addColorStop(0, "rgba(248,238,216,0)");
    mp.addColorStop(0.42, echo ? "rgba(251,242,222,0.6)" : "rgba(248,238,217,0.48)");
    mp.addColorStop(0.75, echo ? "rgba(252,244,226,0.88)" : "rgba(249,239,219,0.78)");
    mp.addColorStop(1, echo ? "rgba(252,244,226,0.98)" : "rgba(250,241,221,0.92)");
    ctx.fillStyle = mp; ctx.fillRect(-PAD, 800, W + PAD * 2, 400);

    drawWaterfall(ctx, 2560, 230, 1170, echo, t);

    // 山前远景树影（很小，融在雾里）
    for (let i = 0; i < 22; i++) {
      const bx = mod(seeded(i * 9.3) * W + 120, W);
      const by = 900 + seeded(i * 4.1) * 120;
      wash(ctx, bx, by, 15 + seeded(i * 2) * 11, 38 + seeded(i * 6) * 20, "#6F8276", 0.3);
    }
  }

  /* ---------- 巨型飞天（半透明壁画式，悬在洞窟上空） ---------- */
  function drawApsara(ctx, echo, t) {
    const A = echo ? 0.7 : 0.3;
    const sway = Math.sin(t * 0.55) * 12;
    ctx.save();
    ctx.translate(1540, 470);
    ctx.rotate(-0.07);

    // 长飘带（四条，绕大弧）
    const ribbons = [
      { c: P.stoneGreen, w: 30, p: [[-30, -50], [-360, -300 + sway], [-680, -170], [-880, 80]] },
      { c: P.earthRed, w: 22, p: [[20, -40], [360, -260 - sway], [700, -130], [900, 110]] },
      { c: P.stoneBlue, w: 18, p: [[-20, 30], [-320, -120 + sway], [-600, -30], [-760, 190]] },
      { c: P.earthYellow, w: 14, p: [[40, 40], [350, -80 - sway], [590, 10], [740, 210]] }
    ];
    ctx.lineCap = "round";
    for (const r of ribbons) {
      ctx.globalAlpha = A * 0.72;
      ctx.strokeStyle = r.c; ctx.lineWidth = r.w;
      ctx.beginPath();
      ctx.moveTo(r.p[0][0], r.p[0][1]);
      ctx.bezierCurveTo(r.p[1][0], r.p[1][1], r.p[2][0], r.p[2][1], r.p[3][0], r.p[3][1]);
      ctx.stroke();
    }

    // 下身长裙（飘向左下）
    ctx.globalAlpha = A;
    ctx.fillStyle = P.stoneGreen;
    ctx.beginPath();
    ctx.moveTo(70, -14);
    ctx.quadraticCurveTo(130, 30, 200, 96);
    ctx.quadraticCurveTo(110, 110, 40, 70);
    ctx.quadraticCurveTo(-10, 40, -40, 14);
    ctx.quadraticCurveTo(10, -10, 70, -14);
    ctx.closePath(); ctx.fill();

    // 身躯（斜卧）
    ctx.fillStyle = P.earthRed;
    ctx.beginPath(); ctx.ellipse(40, -14, 52, 38, -0.34, 0, Math.PI * 2); ctx.fill();

    // 裙褶线
    ctx.strokeStyle = P.muralWhite; ctx.globalAlpha = A * 0.8; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, -4); ctx.quadraticCurveTo(120, 40, 168, 82); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(40, 6); ctx.quadraticCurveTo(80, 46, 100, 88); ctx.stroke();

    // 头 + 发髻 + 鬓发
    ctx.globalAlpha = A;
    ctx.fillStyle = "#DCB88E";
    ctx.beginPath(); ctx.arc(-40, -68, 31, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6B5340";
    ctx.beginPath(); ctx.arc(-46, -98, 15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-68, -74, 10, 24, 0.32, 0, Math.PI * 2); ctx.fill();

    // 双臂（前臂抬起，作散花状）
    ctx.strokeStyle = "#DCB88E"; ctx.lineWidth = 15; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(2, -26); ctx.quadraticCurveTo(-86, -8, -146, -64); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(58, -34); ctx.quadraticCurveTo(110, -92, 168, -84); ctx.stroke();

    // 项圈 / 臂钏
    ctx.strokeStyle = P.earthYellow; ctx.lineWidth = 3.5; ctx.globalAlpha = A * 0.85;
    ctx.beginPath(); ctx.arc(-6, -34, 18, 0.2, Math.PI - 0.5); ctx.stroke();

    ctx.restore();
  }

  /* ---------- 用户指定两层石窟建筑背景（世界 1.0 层，等比精确对齐两层可走地面） ----------
   * 参考图 1360x768：上层回廊地面亮沿 y≈349、下层石台顶 y≈651。
   * 映射见 data.js GALLERY_MAP（s=1.7881, x0=-25, y0=15.95）：上层回廊↔640、下层石台↔1180 精确对齐；
   * 图自带楼梯即视觉可走楼梯。相机被 clamp 在这张画内（见 CaveCamera.update bounds），
   * 所以画面永远铺满整张画，不再需要镜像补边/兜底色带。
   */
  function drawGalleryBackdrop(ctx, img) {
    if (!img || !img.complete || !img.naturalWidth) return false;
    const M = D.GALLERY_MAP, iw = img.naturalWidth, ih = img.naturalHeight;
    ctx.drawImage(img, M.x0, M.y0, iw * M.sx, ih * M.sy);
    return true;
  }

  /* ---------- 建筑图右下壁画框：替换成定稿鹿王壁画四状态（光影已适配） ----------
   * 框内区在原图 x=1008~1300, y=411~600，按 GALLERY_MAP 映射到世界矩形，
   * 贴入已按本图石灰墙底烘焙暖金低饱和/颗粒/羽化的 ml_ch1_gallery_s1~s4，随 muralStage 切换。
   * 这幅鹿王壁画就是第一章《鹿王森林》的入口：框下标注章名，阿墨走近时暖金描边高亮。
   */
  const GALLERY_MURAL_RECT = Object.freeze({ x: 1777.4, y: 750.9, w: 522.1, h: 338.0 });
  function drawGalleryMural(ctx, scene, sys, assets, nearby) {
    const m = assets.galleryMural;
    if (!m || !m.s1) return;
    const st = muralStage(scene, sys);
    const img = m["s" + st] || m.s1;
    const R = GALLERY_MURAL_RECT;
    if (img && img.complete && img.naturalWidth) {
      ctx.save();
      ctx.drawImage(img, R.x, R.y, R.w, R.h);
      ctx.restore();
    }
    // 第一章入口标识：走近时的暖金描边 + 柔和外溢暖光（克制，不产生光斑/光柱）
    const ch = D.CHAMBERS[0];
    const chLit = sys.chambers.isLit(0);
    const hi = !!(nearby && nearby.type === "mural_entry");
    ctx.save();
    if (hi) {
      const pulse = 0.55 + 0.25 * Math.sin(scene.time * 3);
      const lg = ctx.createRadialGradient(R.x + R.w / 2, R.y + R.h, 30, R.x + R.w / 2, R.y + R.h, R.w * 0.62);
      lg.addColorStop(0, "rgba(246,220,160,0.20)"); lg.addColorStop(1, "rgba(246,220,160,0)");
      ctx.fillStyle = lg; ctx.fillRect(R.x - 40, R.y, R.w + 80, R.h + 110);
      ctx.strokeStyle = "rgba(250,226,160," + pulse.toFixed(3) + ")";
      ctx.lineWidth = 4;
      ctx.strokeRect(R.x - 3, R.y - 3, R.w + 6, R.h + 6);
    }
    // 走近时已有上沿大提示条，框下小标签仅在未走近时显示，避免与变大的阿墨重叠
    if (!hi) {
      ctx.textAlign = "center";
      ctx.font = '15px "Songti SC",serif';
      ctx.fillStyle = "#EBD9B6";
      ctx.fillText(chLit ? "第一章 · " + ch.name + " · 已点亮" : "第一章 · " + ch.name + " · 入画",
        R.x + R.w / 2, R.y + R.h + 38);
    }
    ctx.restore();
  }

  /* ---------- 建筑图上的洞窟门交互标识（对齐上层回廊地面 y=UPPER） ----------
   * 参考图上层自带三座拱门；在 CHAPTER_DOORS（第二至五章，共 4 座）位置叠加克制的暖光/封印印与章名，
   * 让阿墨能辨认哪座已开启可进入、哪座未开发，不破坏背景建筑本体。
   * （第一章不在二层设门：入口是主室右下的鹿王壁画，见 drawGalleryMural。）
   */
  function drawGalleryDoorMarks(ctx, chambers, nearby, echo, t) {
    const gy = D.FLOORS.UPPER;
    const hi = nearby && nearby.type === "chapter_door" ? nearby.chapter : -1;
    ctx.save();
    for (const door of D.CHAPTER_DOORS) {
      const idx = door.chapter, x = door.x;
      const unlocked = chambers.isUnlocked(idx), lit = chambers.isLit(idx);
      const ch = D.CHAMBERS[idx];
      const isHi = hi === idx;
      // 门槛暖光（已解锁）或封印印（未开发）
      if (unlocked) {
        const lg = ctx.createRadialGradient(x, gy - 90, 8, x, gy - 90, 130);
        lg.addColorStop(0, lit ? "rgba(250,226,160,0.42)" : "rgba(244,214,156,0.24)");
        lg.addColorStop(1, "rgba(244,214,156,0)");
        ctx.fillStyle = lg; ctx.fillRect(x - 140, gy - 220, 280, 230);
      } else {
        wash(ctx, x, gy - 96, 11, 11, P.ochre, 0.4);
      }
      if (isHi) {
        ctx.strokeStyle = P.gold; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 48, gy + 2); ctx.lineTo(x + 48, gy + 2); ctx.stroke();
      }
      ctx.textAlign = "center";
      ctx.font = '12px "Songti SC",serif';
      ctx.fillStyle = unlocked ? "#F4E8CE" : "#C9B79B";
      ctx.fillText(unlocked ? (ch.chapter + " · " + ch.name) : "未开发", x, gy - 176);
    }
    ctx.restore();
  }

  /* ---------- 二层石窟探索回廊（真实建筑，世界 1.0 层，与玩家同坐标系） ----------
   * 上层回廊(y=UPPER)不是悬空细梁，而是凿在后方崖壁里的石廊：
   * 后方整面崖壁承托 + 券顶压顶 + 厚石台 + 间隔石牛腿/石拱支撑；
   * 崖壁上按 CHAPTER_DOORS 凿出 5 座章节洞窟门，门底精确落在回廊地面 y=UPPER，
   * 阿墨沿左右石阶上到回廊后可走到任意已解锁门口按 E 进入对应章节。
   * 主室中下部(y>760)保持敞开，透出远山天光，中心壁画不被封死。
   */
  function drawUpperGallery(ctx, echo, t, chambers, highlightIdx) {
    const W = D.WORLD.W;
    const gy = D.FLOORS.UPPER;          // 回廊地面（可走面）
    const crown = gy - 250;             // 崖壁顶 / 券顶压顶高度（留出上方天光）
    const rx1 = 640, rx2 = 2400;        // 上层回廊可走区间
    ctx.save();

    // 1) 后方崖壁整面（凿出石廊的山体，承托所有洞窟门）
    const wall = ctx.createLinearGradient(0, crown, 0, gy);
    wall.addColorStop(0, echo ? "#AC9674" : "#9B8667");
    wall.addColorStop(0.35, echo ? "#C4AF89" : "#B29C79");
    wall.addColorStop(1, echo ? "#9A8464" : "#8A7557");
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = wall; ctx.fillRect(-PAD, crown, W + PAD * 2, gy - crown);
    ctx.globalAlpha = 1;
    // 崖壁层理与斑驳残彩
    ctx.save(); ctx.globalAlpha = 0.16;
    for (let i = 0; i < 7; i++) {
      ctx.strokeStyle = i % 2 ? "#E8D9BC" : "#5E4C3B"; ctx.lineWidth = 2 + i % 2;
      ctx.beginPath(); ctx.moveTo(-PAD, crown + 24 + i * 50);
      ctx.bezierCurveTo(1000, crown + 16 + i * 50, 2100, crown + 32 + i * 50, W + PAD, crown + 20 + i * 50);
      ctx.stroke();
    }
    ctx.restore();
    for (let i = 0; i < 26; i++) {
      const wx = seeded(i * 4.3) * W, wy = crown + 20 + seeded(i * 9.1) * (gy - crown - 40);
      wash(ctx, wx, wy, 20 + seeded(i * 2) * 40, 8 + seeded(i * 5) * 18,
        i % 3 ? P.muralWhite : P.earthRed, 0.05 + seeded(i * 7) * 0.06, seeded(i) * 2);
    }

    // 2) 券顶压顶弧（崖壁上缘与天光衔接，不悬空）
    ctx.fillStyle = echo ? "#6E5B47" : "#5F4E3D";
    ctx.beginPath(); ctx.moveTo(-PAD, crown + 30);
    for (let x = -PAD; x <= W + PAD; x += 120) {
      ctx.lineTo(x, crown - 12 + Math.sin(x / 420) * 26);
    }
    ctx.lineTo(W + PAD, crown + 44); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = echo ? P.earthYellow : "#8C785F"; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -PAD; x <= W + PAD; x += 120) {
      const y = crown - 12 + Math.sin(x / 420) * 26;
      if (x === -PAD) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 3) 5 座章节洞窟门（门底 y=gy，与回廊地面齐平）
    for (const door of D.CHAPTER_DOORS) {
      const idx = door.chapter;
      const cx = door.x;
      const unlocked = chambers ? chambers.isUnlocked(idx) : idx === 0;
      const lit = chambers ? chambers.isLit(idx) : false;
      const ch = D.CHAMBERS[idx];
      const dw = 116, dh = 250, top = gy - dh, r = dw / 2;
      const isHi = highlightIdx === idx;

      ctx.save();
      // 门框（土黄灰褐拱券，凿自崖壁）
      const fg = ctx.createLinearGradient(cx - r, 0, cx + r, 0);
      fg.addColorStop(0, echo ? "#9E8768" : "#8E785C");
      fg.addColorStop(0.5, echo ? "#C9B48F" : "#B7A07C");
      fg.addColorStop(1, "#77634C");
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(cx - r - 16, gy); ctx.lineTo(cx - r - 16, top + r);
      ctx.arc(cx, top + r, r + 16, Math.PI, 0);
      ctx.lineTo(cx + r + 16, gy); ctx.closePath(); ctx.fill();

      // 门洞：已解锁透暖光（可进入），未解锁封石缝
      ctx.beginPath();
      ctx.moveTo(cx - r + 4, gy); ctx.lineTo(cx - r + 4, top + r);
      ctx.arc(cx, top + r, r - 4, Math.PI, 0);
      ctx.lineTo(cx + r - 4, gy); ctx.closePath();
      if (unlocked) {
        const ig = ctx.createRadialGradient(cx, gy - dh * 0.42, 10, cx, gy - dh * 0.42, dh * 0.8);
        ig.addColorStop(0, lit ? "rgba(250,228,168,0.78)" : "rgba(244,216,158,0.48)");
        ig.addColorStop(0.6, "rgba(150,120,86,0.42)");
        ig.addColorStop(1, "#4B3C30");
        ctx.fillStyle = ig; ctx.fill();
        // 门内隐约壁画/空间轮廓
        wash(ctx, cx, gy - dh * 0.34, r * 0.5, dh * 0.24, ch.accent, lit ? 0.28 : 0.16);
      } else {
        ctx.fillStyle = "#342A22"; ctx.fill();
        ctx.save(); ctx.clip();
        ctx.strokeStyle = "rgba(138,114,86,0.45)"; ctx.lineWidth = 2;
        for (let k = 0; k < 5; k++) {
          const sy = top + r + k * 40;
          ctx.beginPath(); ctx.moveTo(cx - r, sy); ctx.lineTo(cx + r, sy + 14); ctx.stroke();
        }
        wash(ctx, cx, gy - dh * 0.44, 13, 13, P.ochre, 0.42);
        ctx.restore();
      }
      // 拱券描边 + 联珠
      ctx.strokeStyle = unlocked ? (isHi ? P.gold : P.earthYellow) : "rgba(196,178,146,0.55)";
      ctx.lineWidth = isHi ? 4 : (unlocked ? 3 : 2.6);
      ctx.beginPath();
      ctx.moveTo(cx - r - 16, gy); ctx.lineTo(cx - r - 16, top + r);
      ctx.arc(cx, top + r, r + 16, Math.PI, 0);
      ctx.lineTo(cx + r + 16, gy); ctx.stroke();
      ctx.fillStyle = unlocked ? "rgba(217,169,94,0.6)" : "rgba(186,166,132,0.45)";
      for (let a = Math.PI; a <= Math.PI * 2 + 0.01; a += Math.PI / 10) {
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * (r + 24), top + r + Math.sin(a) * (r + 24), 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // 门框剥落残彩 + 门槛
      wash(ctx, cx - r - 6, top + r + 40, 8, 18, P.earthRed, echo ? 0.28 : 0.16);
      wash(ctx, cx + r + 6, top + r + 90, 7, 16, P.stoneGreen, echo ? 0.24 : 0.14);
      wash(ctx, cx, gy, r + 24, 7, "#5E4C3B", 0.4);
      // 门楣章节名（未解锁仅示「未开发」）
      ctx.textAlign = "center";
      ctx.font = '13px "Songti SC",serif';
      ctx.fillStyle = unlocked ? "#F0E4CF" : "#B9A88D";
      ctx.fillText(unlocked ? (ch.chapter + " · " + ch.name) : "未开发 · 封印", cx, top + 44);
      ctx.restore();
    }

    // 4) 回廊厚石台 + 下方间隔石牛腿/石拱支撑（真实承托，主室中下部仍透空）
    const slab = ctx.createLinearGradient(0, gy, 0, gy + 48);
    slab.addColorStop(0, echo ? "#EAD8B0" : "#DCC69E");
    slab.addColorStop(0.18, echo ? "#C3AB84" : "#B29A75");
    slab.addColorStop(1, "#7A664D");
    ctx.fillStyle = slab; ctx.fillRect(rx1 - 40, gy, rx2 - rx1 + 80, 46);
    ctx.fillStyle = echo ? "#F4E4BE" : "#E7D3AB";
    ctx.fillRect(rx1 - 40, gy - 4, rx2 - rx1 + 80, 6);
    // 间隔石牛腿（自台底向下向内收，撑在后方崖壁，拱间透空）
    for (let x = rx1; x <= rx2; x += 220) {
      ctx.fillStyle = echo ? "#8F7A5C" : "#7C684E";
      ctx.beginPath();
      ctx.moveTo(x - 20, gy + 46); ctx.lineTo(x + 20, gy + 46);
      ctx.lineTo(x + 8, gy + 108); ctx.lineTo(x - 8, gy + 108);
      ctx.closePath(); ctx.fill();
      // 牛腿间浅弧券（连接相邻牛腿，形成连续石拱承托）
      if (x + 220 <= rx2) {
        ctx.strokeStyle = "rgba(122,102,77,0.6)"; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(x + 16, gy + 96);
        ctx.quadraticCurveTo(x + 110, gy + 52, x + 204, gy + 96); ctx.stroke();
      }
    }
    // 回廊外沿矮栏板（通透，不横断画面）
    ctx.fillStyle = echo ? "rgba(176,152,120,0.42)" : "rgba(160,138,110,0.34)";
    ctx.fillRect(rx1 - 20, gy - 30, rx2 - rx1 + 40, 14);
    ctx.fillStyle = echo ? "rgba(228,204,164,0.72)" : "rgba(214,192,158,0.62)";
    ctx.fillRect(rx1 - 20, gy - 33, rx2 - rx1 + 40, 4);
    for (let x = rx1; x < rx2; x += 136) {
      ctx.fillStyle = "rgba(142,122,91,0.6)"; ctx.fillRect(x, gy - 33, 9, 33);
    }
    ctx.restore();
  }

  /* ---------- 中景：石壁层理 / 侧室拱门 / 千佛小龛 / 石柱列 / 树 ---------- */
  function drawTree(ctx, x, baseY, h, echo, t, assets) {
    const treeImg = assets && assets.caveBg && assets.caveBg["08"];
    if (treeImg && treeImg.complete && treeImg.naturalWidth) {
      // 正式秋树（08 图左侧赭红叶秋树，左龛带已清理；裁树干+叶簇）
      sliceImg(ctx, treeImg, 0.13, 0.01, 0.33, 0.98, x - h * 0.44, baseY - h, h * 0.88, h, echo ? 0.95 : 0.9);
      return;
    }
    const sw = Math.sin(t * 0.8) * 5;
    ctx.save();
    // 树干
    ctx.strokeStyle = "#6E4E3A"; ctx.lineCap = "round";
    ctx.lineWidth = h * 0.085;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.bezierCurveTo(x - 22, baseY - h * 0.32, x + 30, baseY - h * 0.56, x - 8, baseY - h * 0.78);
    ctx.stroke();
    // 枝
    ctx.lineWidth = h * 0.042;
    ctx.beginPath();
    ctx.moveTo(x + 6, baseY - h * 0.44);
    ctx.quadraticCurveTo(x + 92, baseY - h * 0.62, x + 150, baseY - h * 0.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 4, baseY - h * 0.56);
    ctx.quadraticCurveTo(x - 86, baseY - h * 0.68, x - 128, baseY - h * 0.84);
    ctx.stroke();
    // 叶簇（土红 / 赭石，低饱和）
    const leaves = [
      [-150, -0.86, 66, 44], [-64, -0.76, 60, 40], [26, -0.94, 88, 54],
      [152, -0.82, 72, 46], [98, -0.68, 66, 42], [-16, -0.64, 56, 36],
      [196, -0.70, 46, 30], [-196, -0.72, 44, 28], [64, -0.86, 58, 38]
    ];
    for (const [lx, ly, rx, ry] of leaves) {
      const swayX = sw * (ly * -0.8);
      wash(ctx, x + lx + swayX, baseY + h * ly, rx, ry, lx % 2 ? P.earthRed : P.ochre, echo ? 0.62 : 0.56);
      wash(ctx, x + lx + swayX - rx * 0.2, baseY + h * ly - ry * 0.25, rx * 0.6, ry * 0.55,
        lx % 2 ? "#B06A54" : "#A5725A", echo ? 0.42 : 0.36);
    }
    // 根部
    wash(ctx, x, baseY - 4, 54, 14, "#5E4837", 0.5);
    ctx.restore();
  }

  /* ---------- 龟兹中心方柱 ----------
   * 依克孜尔中心柱窟形制：方形平面、立面上宽下窄呈倒梯形/蘑菇状，
   * 由山体岩体直接凿出并与纵券顶相接，正面开圆拱浅龛，草泥石灰底上
   * 残留剥落壁画（菱格山、千佛、联珠边饰）。无圆柱、无希腊罗马柱头柱础。
   */
  function drawKizilPillar(ctx, p, echo, foreground) {
    const cx = p.x + p.w / 2, top = p.top, bottom = p.bottom, h = bottom - top;
    const topW = p.w * 1.18, botW = p.w * 0.84;   // 上宽下窄：倒梯形 / 蘑菇状
    const tl = cx - topW / 2, tr = cx + topW / 2;
    const bl = cx - botW / 2, br = cx + botW / 2;
    const ridgeTop = tl + topW * 0.74, ridgeBot = bl + botW * 0.74; // 方柱转棱：正面74% + 右侧面26%
    ctx.save();

    // 正面（受光，草泥石灰底）
    const fg = ctx.createLinearGradient(0, top, 0, bottom);
    if (foreground) {
      fg.addColorStop(0, echo ? "#6E5A48" : "#5A4939");
      fg.addColorStop(0.55, echo ? "#544336" : "#45362B");
      fg.addColorStop(1, echo ? "#3D3027" : "#332820");
    } else {
      fg.addColorStop(0, echo ? "#D8C6A3" : "#C8B493");
      fg.addColorStop(0.5, echo ? "#BAA482" : "#A99272");
      fg.addColorStop(1, echo ? "#938061" : "#827058");
    }
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(tl, top); ctx.lineTo(ridgeTop, top);
    ctx.lineTo(ridgeBot, bottom); ctx.lineTo(bl, bottom);
    ctx.closePath(); ctx.fill();

    // 右侧背光面（方形转折，非圆柱对称渐变）
    const sg = ctx.createLinearGradient(ridgeTop, 0, tr, 0);
    if (foreground) {
      sg.addColorStop(0, echo ? "#4A3B2F" : "#3A2E25");
      sg.addColorStop(1, echo ? "#352A21" : "#2A221B");
    } else {
      sg.addColorStop(0, echo ? "#8C765C" : "#7A6852");
      sg.addColorStop(1, echo ? "#6F5D4A" : "#5F503F");
    }
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(ridgeTop, top); ctx.lineTo(tr, top);
    ctx.lineTo(br, bottom); ctx.lineTo(ridgeBot, bottom);
    ctx.closePath(); ctx.fill();

    // 方柱转棱线
    ctx.strokeStyle = foreground ? "rgba(28,22,18,0.55)" : "rgba(238,224,196,0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ridgeTop, top); ctx.lineTo(ridgeBot, bottom); ctx.stroke();

    // 顶部与底部自然融入岩体/券顶（无独立柱头、柱础、圆盘）
    wash(ctx, cx, top, topW * 0.56, 22, foreground ? "#3A2D24" : "#8E7A60", foreground ? 0.6 : 0.32);
    wash(ctx, cx, bottom, botW * 0.55, 16, foreground ? "#2E241C" : "#6B5A46", foreground ? 0.65 : 0.35);

    // 正面圆拱浅龛（龟兹中心方柱正面开圆拱佛龛）
    const nw = p.w * 0.52, nh = Math.min(h * 0.24, 190);
    const nx = (tl + ridgeTop) / 2, ny = top + h * 0.26, archR = nw / 2;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(nx - archR, ny + nh);
    ctx.lineTo(nx - archR, ny + archR);
    ctx.arc(nx, ny + archR, archR, Math.PI, 0);
    ctx.lineTo(nx + archR, ny + nh);
    ctx.closePath();
    ctx.fillStyle = foreground ? (echo ? "#2A2019" : "#241C16") : (echo ? "#6E5343" : "#6A5746");
    ctx.fill();
    ctx.strokeStyle = foreground
      ? (echo ? "rgba(217,169,94,0.35)" : "rgba(180,152,110,0.18)")
      : (echo ? "rgba(240,217,166,0.6)" : "rgba(196,187,165,0.42)");
    ctx.lineWidth = foreground ? 2 : 2.4; ctx.stroke();
    if (echo) wash(ctx, nx, ny + nh * 0.62, archR * 0.55, nh * 0.36,
      foreground ? P.earthRed : P.goldLight, foreground ? 0.22 : 0.28);
    // 龛内简笔坐佛残影
    ctx.fillStyle = foreground ? "rgba(150,120,88,0.28)" : "rgba(110,88,66,0.42)";
    ctx.beginPath(); ctx.arc(nx, ny + archR + nh * 0.16, archR * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(nx, ny + archR + nh * 0.5, archR * 0.42, nh * 0.26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 柱面草泥石灰底剥落残彩（菱格山、土红石绿褪色斑）
    const sd = p.x * 0.017;
    for (let i = 0; i < 7; i++) {
      const ry = top + 40 + seeded(i * 3 + sd) * (h - 110);
      const rx = tl + 14 + seeded(i * 7 + sd) * (ridgeTop - tl - 28);
      const c = i % 3 === 0 ? P.earthRed : (i % 3 === 1 ? P.stoneGreen : P.stoneBlue);
      wash(ctx, rx, ry, 6 + seeded(i * 11) * 12, 4 + seeded(i * 5) * 9, c,
        foreground ? 0.14 : (echo ? 0.26 : 0.16), seeded(i * 2) * 1.2);
    }
    // 横向稀疏岩体层理线
    ctx.strokeStyle = foreground ? "rgba(28,22,18,0.25)" : "rgba(238,224,196,0.22)";
    ctx.lineWidth = 1.5;
    for (let y = top + 70; y < bottom - 30; y += 115) {
      const t = (y - top) / h;
      const lx = tl + (bl - tl) * t, rx = ridgeTop + (ridgeBot - ridgeTop) * t;
      ctx.beginPath(); ctx.moveTo(lx + 8, y); ctx.lineTo(rx - 8, y + 3); ctx.stroke();
    }
    // 上缘联珠残痕
    if (!foreground) {
      ctx.fillStyle = echo ? "rgba(217,169,94,0.45)" : "rgba(196,180,148,0.30)";
      for (let x = tl + 12; x < ridgeTop - 8; x += 16) {
        ctx.beginPath(); ctx.arc(x, top + 10, 2.4, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawMidground(ctx, echo, t, assets) {
    const W = D.WORLD.W;
    // 岩壁横向层理
    ctx.save(); ctx.globalAlpha = 0.14;
    for (let i = 0; i < 18; i++) {
      ctx.strokeStyle = i % 2 ? "#F0E3C8" : "#5E4E40"; ctx.lineWidth = 2 + i % 3;
      ctx.beginPath(); ctx.moveTo(-PAD, 140 + i * 78);
      ctx.bezierCurveTo(900, 100 + i * 80, 2000, 190 + i * 74, W + PAD, 130 + i * 78); ctx.stroke();
    }
    ctx.restore();

    // 侧室拱门 + 暖光（回响态更亮）
    for (const ax of [760, 2660]) {
      ctx.save();
      ctx.fillStyle = echo ? "#4A382B" : "#3A2E25";
      ctx.beginPath(); ctx.moveTo(ax - 105, D.FLOORS.MAIN); ctx.lineTo(ax - 105, 760);
      ctx.quadraticCurveTo(ax, 600, ax + 105, 760); ctx.lineTo(ax + 105, D.FLOORS.MAIN); ctx.closePath(); ctx.fill();
      const lg = ctx.createRadialGradient(ax, 980, 20, ax, 980, 300);
      lg.addColorStop(0, echo ? "rgba(250,226,168,0.62)" : "rgba(244,214,156,0.34)");
      lg.addColorStop(1, "rgba(244,214,156,0)");
      ctx.fillStyle = lg; ctx.fillRect(ax - 300, 680, 600, 520);
      ctx.strokeStyle = echo ? P.earthYellow : "#B59A7D99"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(ax - 105, D.FLOORS.MAIN); ctx.lineTo(ax - 105, 760);
      ctx.quadraticCurveTo(ax, 600, ax + 105, 760); ctx.lineTo(ax + 105, D.FLOORS.MAIN); ctx.stroke();
      // 拱券装饰线
      ctx.strokeStyle = echo ? P.earthRed + "AA" : "#8E7A6777"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ax - 88, D.FLOORS.MAIN); ctx.lineTo(ax - 88, 770);
      ctx.quadraticCurveTo(ax, 620, ax + 88, 770); ctx.lineTo(ax + 88, D.FLOORS.MAIN); ctx.stroke();
      ctx.restore();
    }

    // 千佛小龛
    for (let band = 0; band < 2; band++) {
      const by = 560 + band * 130;
      for (let i = 0; i < 16; i++) {
        const cx = 240 + i * 185;
        if (cx > 1500 && cx < 2400) continue;
        ctx.save();
        ctx.fillStyle = echo ? "rgba(120,92,66,0.38)" : "rgba(110,88,68,0.30)";
        ctx.beginPath(); ctx.moveTo(cx - 34, by + 96); ctx.lineTo(cx - 34, by + 16);
        ctx.quadraticCurveTo(cx, by - 18, cx + 34, by + 16); ctx.lineTo(cx + 34, by + 96); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = echo ? P.earthYellow + "99" : "#BBA38366"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = echo ? P.earthRed : "#8E7A66";
        ctx.globalAlpha = echo ? 0.72 : 0.4;
        ctx.beginPath(); ctx.arc(cx, by + 34, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx, by + 68, 16, 22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    // 中景龟兹中心方柱（上宽下窄、正面圆拱浅龛、无西式柱头柱础）
    for (const p of D.MID_PILLARS) drawKizilPillar(ctx, p, echo, false);

    // 古树（参考图左侧的秋树意象，放在主室中左）
    drawTree(ctx, 1120, D.FLOORS.MAIN, 470, echo, t, assets);
  }

  /* ---------- 主室主题意象（按章节 motif 切换） ---------- */
  function drawMotif(ctx, motif, sc, echo, t) {
    const a = echo ? P.earthRed : "#8C775E";
    const line = echo ? P.lapis : "#57493A";
    const gold = echo ? P.earthYellow : "#8C7C69";
    ctx.lineCap = "round";
    if (motif === "apsara") {
      // 飞天与乐器（飘带 + 琵琶）
      ctx.strokeStyle = echo ? P.stoneGreen : "#7E7866"; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(-90, -30); ctx.bezierCurveTo(-40, -90, 40, -90, 100, -20); ctx.stroke();
      ctx.strokeStyle = gold; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-80, -10); ctx.bezierCurveTo(-20, -60, 40, -50, 92, 4); ctx.stroke();
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.ellipse(0, -20, 22, 40, -0.35 + (echo ? Math.sin(t * 1.4) * 0.04 : 0), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#DCB88E"; ctx.beginPath(); ctx.arc(-14, -68, 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#DCB88E"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(6, -30); ctx.quadraticCurveTo(44, -40, 62, -70); ctx.stroke();
      // 琵琶
      ctx.fillStyle = echo ? P.earthYellow : "#9A8360";
      ctx.beginPath(); ctx.ellipse(66, -62, 14, 20, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = line; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(72, -78); ctx.lineTo(92, -104); ctx.stroke();
      return;
    }
    if (motif === "temple") {
      // 古寺与灯火
      ctx.fillStyle = a;
      for (let k = 0; k < 3; k++) {
        const w2 = 82 - k * 18, y2 = 10 - k * 34;
        ctx.fillRect(-w2 / 2, y2 - 22, w2, 24);
        ctx.beginPath(); ctx.moveTo(-w2 / 2 - 10, y2 - 22); ctx.lineTo(0, y2 - 44); ctx.lineTo(w2 / 2 + 10, y2 - 22); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = gold; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-46, 10); ctx.lineTo(46, 10); ctx.stroke();
      if (echo) {
        wash(ctx, 0, -78, 16, 24, "#F2D79E", 0.55 + 0.15 * Math.sin(t * 3));
        wash(ctx, 0, -78, 46, 46, "#F2D79E", 0.16);
      }
      return;
    }
    if (motif === "river") {
      // 沙海河流与龙珠
      ctx.strokeStyle = echo ? P.greyCyan : "#8C7C69"; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(-90, -10); ctx.bezierCurveTo(-40, -46, 20, 26, 92, -18); ctx.stroke();
      ctx.strokeStyle = echo ? P.stoneGreen : "#9A8F78"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-88, 10); ctx.bezierCurveTo(-30, -22, 24, 42, 90, 2); ctx.stroke();
      // 龙形曲线
      ctx.strokeStyle = echo ? P.lapis : "#6E6053"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(-70, -60); ctx.bezierCurveTo(-20, -96, 30, -34, 74, -80); ctx.stroke();
      if (echo) wash(ctx, 0, -50, 18, 18, "#F5E3B2", 0.65 + 0.15 * Math.sin(t * 2));
      return;
    }
    if (motif === "snow") {
      // 雪山与太子剪影
      ctx.fillStyle = echo ? P.greyCyan : "#8C7C69";
      ctx.beginPath(); ctx.moveTo(-100, 20); ctx.lineTo(-30, -86); ctx.lineTo(6, -32);
      ctx.lineTo(46, -104); ctx.lineTo(104, 20); ctx.closePath(); ctx.fill();
      if (echo) {
        ctx.fillStyle = P.muralWhite;
        ctx.beginPath(); ctx.moveTo(-30, -86); ctx.lineTo(-48, -52); ctx.lineTo(-16, -58); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(46, -104); ctx.lineTo(24, -58); ctx.lineTo(64, -68); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = a;
      ctx.beginPath(); ctx.arc(-4, 4, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-4, 24, 12, 18, 0, 0, Math.PI * 2); ctx.fill();
      return;
    }
    // 默认：鹿王（朝右）
    ctx.fillStyle = a;
    ctx.beginPath(); ctx.ellipse(0, -12, 56, 26, -0.06, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(46, -42, 16, 28, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(60, -58, 12, 9, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 6;
    for (const lx of [-34, -16, 20, 38]) { ctx.beginPath(); ctx.moveTo(lx, 4); ctx.lineTo(lx - 3, 46); ctx.stroke(); }
    ctx.lineWidth = 4; ctx.strokeStyle = gold;
    ctx.beginPath(); ctx.moveTo(52, -76); ctx.lineTo(42, -108); ctx.lineTo(26, -124);
    ctx.moveTo(42, -108); ctx.lineTo(58, -130);
    ctx.moveTo(62, -74); ctx.lineTo(74, -102); ctx.lineTo(88, -116); ctx.stroke();
    if (echo) for (let i = 0; i < 6; i++) wash(ctx, -30 + i * 13, -16 + (i % 2) * 10, 4, 3, P.muralWhite, 0.65);
    ctx.fillStyle = P.deep; ctx.beginPath(); ctx.arc(64, -60, 2, 0, Math.PI * 2); ctx.fill();
  }

  /* ---------- 第一章鹿王壁画：四状态正式图（残缺/显现/复原/回响） ----------
   * 四张 1536x864 同构图定稿，按探索/回响/点亮进度切换，避免程序化重绘。
   */
  function muralStage(scene, sys) {
    // 鹿王壁画永远是第一章的壁画：点亮状态看第一章（chambers[0]），
    // 线索进度只算当前正在探索第一章时的观察/线索。
    const lit = sys.chambers.chambers[0].lit;
    const echo = sys.mural.isEcho();
    const progress = sys.chambers.current === 0
      ? (scene.usedNodes.includes("upper_diamond") ? 1 : 0)
        + (scene.clues.includes("lower_mural") ? 1 : 0)
      : 0;
    if (echo) return lit ? 4 : 3;   // 回响态：已点亮→回响(4)，未点亮→复原(3)
    if (lit) return 3;               // 已点亮主室，现实中壁画亦为复原态
    return progress > 0 ? 2 : 1;     // 未点亮：有线索→显现(2)，否则残缺(1)
  }
  function drawSourcedMural(ctx, x, y, w, h, echo, t, assets, stage, fragment) {
    const img = assets && assets.mural && (assets.mural["s" + stage] || assets.mural.s1);
    if (!img) return false;
    ctx.save(); ctx.translate(x, y);
    // 石壁龛框（沿用原拱顶暗框造型，与场景融合）
    ctx.fillStyle = echo ? "#6A5647" : "#5A4B41";
    ctx.beginPath(); ctx.moveTo(-20, 24); ctx.quadraticCurveTo(w / 2, -56, w + 20, 24);
    ctx.lineTo(w + 20, h + 14); ctx.lineTo(-20, h + 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = echo ? P.earthYellow : "#8C785F"; ctx.lineWidth = 3.5; ctx.stroke();
    // 壁画本体（16:9 等比铺满，保留石灰墙颗粒与哑光质感）
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    if (fragment) {
      // 下层残片：取画面中央菱形鹿区域，做「残片」裁切
      const sw = img.width * 0.56, sh = img.height * 0.78;
      const sx = (img.width - sw) / 2, sy = (img.height - sh) / 2;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    } else {
      ctx.drawImage(img, 0, 0, w, h);
    }
    // 回响态极克制的暖金呼吸洗色（不产生光斑/光柱）
    if (echo) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      const a = 0.06 + 0.03 * Math.sin(t * 1.3);
      g.addColorStop(0, "rgba(247,229,186," + a + ")");
      g.addColorStop(1, "rgba(247,229,186,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 14; i++) {
        const px = 20 + seeded(i * 9 + 3) * (w - 40);
        const py = 16 + seeded(i * 17 + 5) * (h - 32) + Math.sin(t * 1.1 + i) * 5;
        wash(ctx, px, py, 2 + seeded(i) * 2, 2, P.muralWhite,
          0.12 + 0.1 * Math.sin(t * 2 + i));
      }
    }
    ctx.restore();
    ctx.restore();
    return true;
  }

  /* ---------- 鹿形壁画（中心大壁画 / 下层残片） ---------- */
  function drawDeerMural(ctx, x, y, w, h, echo, t, fragment, motif) {
    ctx.save(); ctx.translate(x, y);
    // 龛楣拱顶
    ctx.fillStyle = echo ? "#6A5647" : "#5A4B41";
    ctx.beginPath(); ctx.moveTo(-24, 30); ctx.quadraticCurveTo(w / 2, -70, w + 24, 30);
    ctx.lineTo(w + 24, h + 16); ctx.lineTo(-24, h + 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = echo ? P.earthYellow : "#8C785F"; ctx.lineWidth = 4; ctx.stroke();
    // 壁画墙面
    const wall = ctx.createLinearGradient(0, 0, 0, h);
    wall.addColorStop(0, echo ? "#E6D4AE" : "#D6C4A2");
    wall.addColorStop(1, echo ? "#B09A76" : "#A39070");
    ctx.fillStyle = wall; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      wash(ctx, 12 + seeded(i * 3) * (w - 24), 12 + seeded(i * 7 + 1) * (h - 24),
        5 + seeded(i * 11) * 20, 3 + seeded(i * 5) * 11,
        i % 3 ? P.muralWhite : "#6B5745", 0.05 + seeded(i * 13) * 0.08, seeded(i) * 3);
    }
    const reveal = echo ? 1 : (fragment ? 0.34 : 0.30);
    const sway = echo ? Math.sin(t * 1.6) * 3 : 0;
    // 菱格边框
    ctx.save(); ctx.globalAlpha = 0.3 + 0.65 * reveal;
    ctx.strokeStyle = echo ? P.earthYellow : "#8A755C"; ctx.lineWidth = 3.4;
    roundRect(ctx, 16, 16, w - 32, h - 32, 4); ctx.stroke();
    const n = Math.max(5, Math.floor(w / 72));
    for (let i = 0; i < n; i++) {
      const gx = 20 + i * ((w - 40) / n), s = (w - 40) / (n * 2);
      ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx + s, 34);
      ctx.lineTo(gx, 52); ctx.lineTo(gx - s, 34); ctx.closePath(); ctx.stroke();
    }
    ctx.restore();
    // 层叠山峦
    ctx.save(); ctx.globalAlpha = 0.22 + 0.78 * reveal;
    ctx.fillStyle = echo ? P.stoneBlue : "#6F6252";
    ctx.beginPath(); ctx.moveTo(20, h - 72);
    ctx.quadraticCurveTo(w * 0.22, h * 0.42, w * 0.42, h * 0.62);
    ctx.quadraticCurveTo(w * 0.65, h * 0.32, w - 20, h - 72); ctx.closePath(); ctx.fill();
    ctx.fillStyle = echo ? P.greyCyan : "#7A7060";
    ctx.beginPath(); ctx.moveTo(20, h - 72);
    ctx.quadraticCurveTo(w * 0.35, h * 0.58, w * 0.58, h * 0.7);
    ctx.quadraticCurveTo(w * 0.8, h * 0.48, w - 20, h - 72); ctx.closePath(); ctx.fill();
    // 石绿植物
    ctx.fillStyle = echo ? P.stoneGreen : "#7E7866";
    for (let i = 0; i < 7; i++) {
      const px = 44 + i * ((w - 88) / 6) + sway * (i % 2 ? 1 : -1);
      ctx.beginPath(); ctx.ellipse(px, h - 80, 22, 42, (i - 3) * 0.13, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // 飞天小像（回响态显现）
    if (echo && w > 450) {
      ctx.save(); ctx.globalAlpha = 0.7;
      ctx.strokeStyle = P.muralWhite; ctx.lineWidth = 3; ctx.lineCap = "round";
      const fx = w * 0.2, fy = h * 0.24;
      ctx.beginPath(); ctx.moveTo(fx - 40, fy); ctx.quadraticCurveTo(fx, fy - 32, fx + 42, fy - 8); ctx.stroke();
      ctx.fillStyle = P.earthRed; ctx.beginPath(); ctx.ellipse(fx, fy - 6, 10, 14, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = P.stoneBlue; ctx.beginPath(); ctx.arc(fx - 4, fy - 24, 7, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // 章节主题意象
    ctx.save(); ctx.translate(w * 0.56, h * 0.7 + (echo ? Math.sin(t * 2) * 1.6 : 0));
    ctx.globalAlpha = 0.24 + 0.76 * reveal;
    const sc = Math.min(w / 520, h / 440) * 1.08;
    ctx.scale(sc, sc);
    drawMotif(ctx, motif || "deer", sc, echo, t);
    ctx.restore();
    // 回响光尘
    if (echo) {
      for (let i = 0; i < 22; i++) {
        const px = 26 + seeded(i * 9) * (w - 52);
        const py = 20 + seeded(i * 17) * (h - 40) + Math.sin(t * 1.1 + i) * 6;
        wash(ctx, px, py, 2 + seeded(i) * 2.5, 2, P.muralWhite, 0.16 + 0.14 * Math.sin(t * 2 + i));
      }
    }
    ctx.restore();
  }

  /* ---------- 金鹿（记忆回响时立于主室右侧） ---------- */
  function drawGoldenDeer(ctx, x, y, echo, t) {
    if (!echo) return;
    const breathe = Math.sin(t * 1.3) * 2;
    ctx.save();
    ctx.translate(x, y);
    // 光晕
    const rg = ctx.createRadialGradient(0, -110, 10, 0, -110, 230);
    rg.addColorStop(0, "rgba(250,227,163,0.40)");
    rg.addColorStop(0.5, "rgba(240,200,124,0.16)");
    rg.addColorStop(1, "rgba(240,200,124,0)");
    ctx.fillStyle = rg; ctx.fillRect(-240, -350, 480, 500);
    // 鹿体（朝左望）
    ctx.save();
    ctx.translate(0, breathe * 0.3);
    ctx.scale(1.55, 1.55);
    const body = ctx.createLinearGradient(0, -100, 0, 20);
    body.addColorStop(0, "rgba(238,206,140,0.95)");
    body.addColorStop(0.6, "rgba(217,169,94,0.92)");
    body.addColorStop(1, "rgba(186,136,66,0.88)");
    ctx.fillStyle = body;
    // 躯干 + 颈 + 头
    ctx.beginPath();
    ctx.moveTo(-30, -22);
    ctx.quadraticCurveTo(-22, -46, 10, -44);
    ctx.quadraticCurveTo(30, -44, 34, -66);
    ctx.quadraticCurveTo(36, -86, 44, -82);
    ctx.quadraticCurveTo(54, -78, 50, -62);
    ctx.quadraticCurveTo(48, -46, 40, -32);
    ctx.quadraticCurveTo(34, -14, 14, -6);
    ctx.quadraticCurveTo(-12, 2, -26, -6);
    ctx.quadraticCurveTo(-32, -12, -30, -22);
    ctx.closePath(); ctx.fill();
    // 四肢
    ctx.strokeStyle = "rgba(205,158,86,0.92)"; ctx.lineWidth = 5; ctx.lineCap = "round";
    for (const lx of [-22, -8, 14, 26]) {
      ctx.beginPath(); ctx.moveTo(lx, -8); ctx.lineTo(lx + 1, 26); ctx.stroke();
    }
    // 鹿角
    ctx.strokeStyle = "rgba(246,227,180,0.95)"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(40, -78); ctx.quadraticCurveTo(32, -100, 18, -106);
    ctx.moveTo(42, -80); ctx.quadraticCurveTo(54, -104, 72, -112);
    ctx.moveTo(18, -106); ctx.quadraticCurveTo(13, -116, 4, -120);
    ctx.moveTo(72, -112); ctx.quadraticCurveTo(80, -122, 92, -122);
    ctx.stroke();
    // 尾
    ctx.beginPath(); ctx.moveTo(-30, -26); ctx.quadraticCurveTo(-46, -34, -50, -48); ctx.stroke();
    // 轮廓光
    ctx.strokeStyle = "rgba(252,240,205,0.75)"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-30, -22); ctx.quadraticCurveTo(-22, -46, 10, -44);
    ctx.quadraticCurveTo(30, -44, 34, -66); ctx.quadraticCurveTo(36, -86, 44, -82);
    ctx.stroke();
    // 眼
    ctx.fillStyle = "rgba(90,62,26,0.9)";
    ctx.beginPath(); ctx.arc(44, -72, 2, 0, Math.PI * 2); ctx.fill();
    // 身上光斑
    for (let i = 0; i < 6; i++) {
      wash(ctx, -22 + i * 11, -30 + (i % 2) * 9, 3.2, 2.4, "#F8ECCB", 0.55 + 0.2 * Math.sin(t * 2 + i));
    }
    ctx.restore();
    // 脚下光晕
    wash(ctx, 0, 2, 70, 12, "rgba(246,220,150,0.35)", 1);
    ctx.restore();
  }

  /* ---------- 地面与石阶（近景层） ---------- */
  /* 按 0~1 比例裁切贴图（把正式图局部精确贴到世界坐标矩形） */
  function sliceImg(ctx, img, rx, ry, rw, rh, dx, dy, dw, dh, alpha, flipX) {
    if (!img || !img.complete || !img.naturalWidth) return false;
    ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
    if (flipX) {
      ctx.translate(dx + dw, dy); ctx.scale(-1, 1);
      ctx.drawImage(img, rx * img.width, ry * img.height, rw * img.width, rh * img.height,
        0, 0, dw, dh);
    } else {
      ctx.drawImage(img, rx * img.width, ry * img.height, rw * img.width, rh * img.height,
        dx, dy, dw, dh);
    }
    ctx.restore();
    return true;
  }

  function drawGround(ctx, depth, echo, t, thin, assets, galleryMode) {
    const W = D.WORLD.W, H = D.WORLD.H;
    const floorImg = assets && assets.caveBg && assets.caveBg["09"];
    for (const seg of D.GROUND_SEGMENTS[depth]) {
      // 上层回廊的建筑（厚石台+石拱承托+崖壁+窟门）已由 drawUpperGallery 在世界 1.0 层统一绘制，
      // 这里跳过上层段，避免其向下填实把整个主室糊住。
      if (depth === "main" && seg.y === D.FLOORS.UPPER) continue;
      // 建筑图模式：图已含石台/地面视觉，只画极淡可走亮沿定位，不填厚块盖住下层拱洞
      if (galleryMode) {
        ctx.save(); ctx.globalAlpha = 0.28; ctx.strokeStyle = echo ? "#F4E3BC" : "#E8D6B0";
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(seg.x1, seg.y); ctx.lineTo(seg.x2, seg.y); ctx.stroke();
        ctx.restore();
        continue;
      }
      const thick = thin ? 84 : (H - seg.y + 400);
      // 正式石板地面（09，亮沿在图 y≈0.40 处对齐 seg.y；仅主室地面，上层回廊段保持薄石梁），缺图回退程序化渐变
      const sourcedFloor = depth === "main" && thin && seg.y === D.FLOORS.MAIN && floorImg
        && sliceImg(ctx, floorImg, 0, 0.40, 1, 0.60, seg.x1 - 20, seg.y, seg.x2 - seg.x1 + 40, thick, 1);
      if (!sourcedFloor) {
        const grad = ctx.createLinearGradient(0, seg.y, 0, seg.y + Math.min(300, thick));
        grad.addColorStop(0, echo ? "#E6D2AA" : "#D8C49C");
        grad.addColorStop(0.07, echo ? "#BFA67F" : "#B09874");
        grad.addColorStop(0.45, "#86704F");
        grad.addColorStop(1, "#5C4A38");
        ctx.fillStyle = grad; ctx.fillRect(seg.x1 - 20, seg.y, seg.x2 - seg.x1 + 40, thick);
      }
      // 受光亮沿
      ctx.strokeStyle = echo ? "#F4E3BC" : "#E8D6B0"; ctx.globalAlpha = 0.9; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(seg.x1 - 20, seg.y); ctx.lineTo(seg.x2 + 20, seg.y); ctx.stroke();
      // 石板铺地
      ctx.globalAlpha = 0.2; ctx.strokeStyle = "#E8D6B0"; ctx.lineWidth = 1.5;
      for (let x = seg.x1; x < seg.x2; x += 84) {
        ctx.beginPath(); ctx.moveTo(x, seg.y + 4); ctx.lineTo(x - 12, seg.y + 34); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, seg.y + 4); ctx.lineTo(x + 84, seg.y + 4); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    if (depth === D.DEPTH.MAIN && !galleryMode) {
      const stairImg = assets && assets.caveBg && assets.caveBg["10"];
      // 石阶坡道（10 图两座楼梯均「左低右高」：左坡道直接同向贴合，右坡道需水平镜像成「左高右低」）
      for (let ri = 0; ri < D.RAMPS.length; ri++) {
        const r = D.RAMPS[ri];
        const steps = 18, dx = (r.x2 - r.x1) / steps, dy = (r.y2 - r.y1) / steps;
        const ok = stairImg && sliceImg(ctx, stairImg, ri === 0 ? 0 : 0.5, 0.10, 0.5, 0.72,
          Math.min(r.x1, r.x2) - 10, Math.min(r.y1, r.y2), Math.abs(r.x2 - r.x1) + 20, Math.abs(r.y2 - r.y1) + 74, 0.9, ri === 1);
        if (!ok) {
          const g2 = ctx.createLinearGradient(r.x1, 0, r.x2, 0);
          g2.addColorStop(0, echo ? "#CDB590" : "#BBA280");
          g2.addColorStop(1, echo ? "#DCC7A2" : "#C9B18C");
          ctx.fillStyle = g2;
          ctx.beginPath(); ctx.moveTo(r.x1, r.y1); ctx.lineTo(r.x2, r.y2);
          ctx.lineTo(r.x2, r.y2 + 74); ctx.lineTo(r.x1, r.y1 + 74); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = echo ? "#F0DDB6" : "#E2CFA8"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(r.x1, r.y1); ctx.lineTo(r.x2, r.y2); ctx.stroke();
          ctx.strokeStyle = "rgba(120,98,70,0.55)"; ctx.lineWidth = 1.8;
          for (let i = 0; i <= steps; i++) {
            const sx = r.x1 + dx * i, sy = r.y1 + dy * i;
            ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 26); ctx.stroke();
          }
        }
      }
      // 上层回廊的完整建筑（崖壁承托、石台、牛腿、栏板、5 座章节窟门）由 drawUpperGallery 在世界 1.0 层统一绘制，
      // 与玩家同坐标系、门底落在可走地面 y=UPPER，避免旧细梁的悬空与视差错位。
    }
  }

  /* ---------- 前景遮挡方柱（BG-CAVE-14 正式龟兹方柱，左右半各对齐一柱；缺图回退程序化） ---------- */
  function drawOccluders(ctx, echo, t, assets) {
    const pilImg = assets && assets.caveBg && assets.caveBg["14"];
    for (let i = 0; i < D.OCCLUDERS.length; i++) {
      const o = D.OCCLUDERS[i];
      if (pilImg && pilImg.complete && pilImg.naturalWidth) {
        // 裁柱身中段（无顶檐底座）瘦高拉伸，与碰撞柱同宽窄比例，避免遮住中央壁画
        const dh = o.bottom - o.top + 60, dw = o.w + 100;
        sliceImg(ctx, pilImg, i === 0 ? 0.10 : 0.60, 0.28, 0.30, 0.50,
          o.x + o.w / 2 - dw / 2, o.top - 30, dw, dh, 0.94);
        continue;
      }
      drawKizilPillar(ctx, o, echo, true);
    }
  }

  /* ---------- 前后景过场：底部岩台剪影（前景层 1.22） ---------- */
  function drawForegroundRocks(ctx, echo, t, assets) {
    const W = D.WORLD.W;
    const base = D.FLOORS.MAIN + 6;
    const rockImg = assets && assets.caveBg && assets.caveBg["15"];
    if (rockImg && rockImg.complete && rockImg.naturalWidth) {
      // 正式岩台草叶（15，底部 y=0.60~1.0），镜像交替平铺、压低避开地面石板亮沿
      const tileW = 1536, tileH = 170, top = base + 86;
      let ti = 0;
      for (let x = -PAD; x < W + PAD; x += tileW) {
        sliceImg(ctx, rockImg, 0, 0.66, 1, 0.34, x, top, tileW, tileH, echo ? 0.92 : 0.86, ti % 2 === 1);
        ti++;
      }
      return;
    }
    ctx.save();
    // 连续暗色底台（起伏岩面，覆盖画面底缘，不切断）
    ctx.fillStyle = echo ? "#423327" : "#3D2E24";
    ctx.beginPath();
    ctx.moveTo(-PAD, 1600);
    ctx.lineTo(-PAD, base + 46);
    let x = -PAD, i = 0;
    while (x < W + PAD) {
      const w = 300 + seeded(i * 3.7) * 360;
      const nx = Math.min(x + w, W + PAD);
      const h = 22 + seeded(i * 5.1) * 46;
      ctx.bezierCurveTo(x + w * 0.3, base + 46 - h, x + w * 0.6, base + 46 + h * 0.2,
        nx, base + 46 - seeded(i * 7.3) * 28);
      x = nx; i++;
    }
    ctx.lineTo(W + PAD, 1600);
    ctx.closePath(); ctx.fill();
    // 更近一层更深的底部台阶
    ctx.fillStyle = echo ? "#2E2219" : "#2A2018";
    ctx.beginPath();
    ctx.moveTo(-PAD, 1600); ctx.lineTo(-PAD, base + 120);
    let x2 = -PAD, j = 0;
    while (x2 < W + PAD) {
      const w = 420 + seeded(j * 4.3) * 420;
      const nx = Math.min(x2 + w, W + PAD);
      ctx.quadraticCurveTo((x2 + nx) / 2, base + 120 - 26 - seeded(j * 6.1) * 36, nx, base + 120);
      x2 = nx; j++;
    }
    ctx.lineTo(W + PAD, 1600); ctx.closePath(); ctx.fill();
    // 丛草剪影
    ctx.strokeStyle = "rgba(44,33,24,0.9)"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
    for (let i = 0; i < 30; i++) {
      const gx = seeded(i * 13.7) * W;
      const gh = 28 + seeded(i * 5.3) * 50;
      const sway = Math.sin(t * 1.1 + i) * 6;
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath();
        ctx.moveTo(gx + k * 5, base + 48);
        ctx.quadraticCurveTo(gx + k * 8 + sway * 0.4, base + 48 - gh * 0.6, gx + k * 12 + sway + k * 6, base + 48 - gh);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /* ---------- 雾带 / 浮尘 ---------- */
  function drawFog(ctx, echo, t, assets) {
    const W = D.WORLD.W;
    const mistImg = assets && assets.caveBg && assets.caveBg["16"];
    if (mistImg && mistImg.complete && mistImg.naturalWidth) {
      // 正式雾带与浮尘（16，底部 y=0.62~1.0），横向平铺于低处
      const tileW = 1536;
      let ti = 0;
      for (let x = -PAD; x < W + PAD; x += tileW) {
        sliceImg(ctx, mistImg, 0, 0.62, 1, 0.38, x, 1050, tileW, 200, echo ? 0.6 : 0.45, ti % 2 === 1);
        ti++;
      }
      return;
    }
    ctx.save();
    // 低处薄雾：一条横向渐变带（只压在下部，避免整屏发灰）
    const bands = [
      { y: 1130, h: 110, a: echo ? 0.3 : 0.18 }
    ];
    for (const b of bands) {
      const g = ctx.createLinearGradient(0, b.y - b.h, 0, b.y + b.h);
      g.addColorStop(0, "rgba(246,236,214,0)");
      g.addColorStop(0.5, `rgba(250,240,220,${b.a})`);
      g.addColorStop(1, "rgba(246,236,214,0)");
      ctx.fillStyle = g; ctx.fillRect(-PAD, b.y - b.h, W + PAD * 2, b.h * 2);
    }
    // 漂移的柔雾团（少量）
    for (let i = 0; i < 6; i++) {
      const cx = mod(i * 610 + t * 10 * (i % 2 ? 1 : -1) + 200, W + 800) - 400;
      const cy = 1080 + Math.sin(t * 0.25 + i * 1.9) * 30 + (i % 3) * 26;
      const r = 260 + seeded(i * 7.1) * 140;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, `rgba(250,242,224,${0.2 * (echo ? 1.15 : 1)})`);
      g.addColorStop(1, "rgba(250,242,224,0)");
      ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r * 0.55, r * 2, r * 1.1);
    }
    ctx.restore();
  }

  function drawDust(ctx, echo, t) {
    const W = D.WORLD.W;
    ctx.save();
    for (let i = 0; i < 64; i++) {
      const bx = seeded(i * 3.1) * W;
      const by = 320 + seeded(i * 7.7) * 1000;
      const drift = Math.sin(t * 0.3 + i) * 34;
      const vy = Math.sin(t * 0.5 + i * 1.3) * 26;
      const x = mod(bx + drift, W);
      const y = by + vy;
      const a = 0.10 + 0.20 * (0.5 + 0.5 * Math.sin(t * 1.4 + i * 1.7));
      wash(ctx, x, y, 2.2 + seeded(i * 5) * 3.4, 2.2, echo ? "#FBEBC0" : "#F3E8CE", a);
    }
    // 回响时几颗较大的金色光点
    if (echo) {
      for (let i = 0; i < 14; i++) {
        const x = mod(seeded(i * 21.3) * W + Math.sin(t * 0.4 + i) * 40, W);
        const y = 460 + seeded(i * 11.7) * 760 + Math.sin(t * 0.7 + i * 2) * 30;
        const a = 0.25 + 0.25 * Math.sin(t * 1.6 + i * 2.3);
        wash(ctx, x, y, 5 + seeded(i) * 4, 5, "#F8E4AE", a);
      }
    }
    ctx.restore();
  }

  /* ---------- 下层：隐蔽甬道（洞内，暖暗调） ---------- */
  function drawLower(ctx, echo, t, assets) {
    const W = D.WORLD.W, H = D.WORLD.H;
    // 石壁底
    const g = ctx.createLinearGradient(0, 1120, 0, 2200);
    g.addColorStop(0, echo ? "#5C4A3A" : "#51412F");
    g.addColorStop(0.5, echo ? "#7C6650" : "#6C5845");
    g.addColorStop(1, "#44372B");
    ctx.fillStyle = g; ctx.fillRect(-PAD, -PAD, W + PAD * 2, H + PAD * 2);
    // 岩壁层理
    ctx.save(); ctx.globalAlpha = 0.16;
    for (let i = 0; i < 12; i++) {
      ctx.strokeStyle = i % 2 ? "#EADBBD" : "#3A2E24"; ctx.lineWidth = 2 + i % 3;
      ctx.beginPath(); ctx.moveTo(-PAD, 1230 + i * 52);
      ctx.bezierCurveTo(900, 1210 + i * 54, 2100, 1260 + i * 48, W + PAD, 1220 + i * 52); ctx.stroke();
    }
    ctx.restore();
    const passageImg = assets && assets.caveBg && assets.caveBg["12"];
    if (passageImg && passageImg.complete && passageImg.naturalWidth) {
      // 正式下层甬道岩顶（12 图 y=0.58~1.0 的拱形岩带），横向平铺于压低岩顶
      const tileW = 1536;
      let ti = 0;
      for (let x = -PAD; x < W + PAD; x += tileW) {
        sliceImg(ctx, passageImg, 0, 0.58, 1, 0.42, x, 1160, tileW, 300, echo ? 0.92 : 0.86, ti % 2 === 1);
        ti++;
      }
    } else {
      // 压低的岩顶
      ctx.fillStyle = echo ? "#3C3026" : "#372B22";
      ctx.beginPath(); ctx.moveTo(-PAD, -PAD); ctx.lineTo(W + PAD, -PAD);
      ctx.lineTo(W + PAD, 1246);
      for (let x = W + PAD; x >= -PAD; x -= 120) {
        ctx.lineTo(x, 1246 - Math.abs(Math.sin(x / 260)) * 46);
      }
      ctx.closePath(); ctx.fill();
      // 甬道拱廊
      ctx.strokeStyle = echo ? P.earthYellow + "77" : "#B9A58366"; ctx.lineWidth = 6;
      for (let x = 600; x < 2800; x += 360) {
        ctx.beginPath(); ctx.moveTo(x - 130, D.FLOORS.LOWER); ctx.lineTo(x - 130, 1360);
        ctx.quadraticCurveTo(x, 1240, x + 130, 1360); ctx.lineTo(x + 130, D.FLOORS.LOWER); ctx.stroke();
      }
    }
    // 从上方竖井洒下的光锥
    const bg = ctx.createLinearGradient(0, 1200, 0, D.FLOORS.LOWER);
    bg.addColorStop(0, echo ? "rgba(248,226,170,0.45)" : "rgba(240,218,168,0.25)");
    bg.addColorStop(1, "rgba(240,218,168,0)");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(500, 1200); ctx.lineTo(640, 1200); ctx.lineTo(700, D.FLOORS.LOWER); ctx.lineTo(470, D.FLOORS.LOWER);
    ctx.closePath(); ctx.fill();
    // 地面
    drawGround(ctx, "lower", echo, t, false, assets);
    // 隐藏壁画残片（接正式鹿王壁画残缺态局部裁切，风格统一；缺图回退程序化）
    if (!drawSourcedMural(ctx, 1300, 1240, 400, 300, echo, t, assets, 1, true)) {
      drawDeerMural(ctx, 1300, 1240, 400, 300, echo, t, true);
    }
    // 浮尘
    ctx.save();
    for (let i = 0; i < 28; i++) {
      const x = 500 + seeded(i * 3.3) * 2200;
      const y = 1260 + seeded(i * 7.9) * 280 + Math.sin(t * 0.6 + i) * 12;
      wash(ctx, x, y, 2.4, 2.4, echo ? "#F8E8BC" : "#EFE2C4", 0.12 + 0.16 * Math.sin(t * 1.3 + i));
    }
    ctx.restore();
  }

  /* ---------- 阿墨（复用现有精灵表；显示尺度小） ---------- */
  function drawAmo(ctx, s, t, assets) {
    const moving = Math.abs(s.player.vx || 0) > 0.2;
    const sheet = moving ? assets.walk : assets.idle;
    const frameW = 288, frameH = 576, dh = D.AMO_DRAW_HEIGHT || 78, dw = dh * (frameW / frameH);
    ctx.save(); ctx.translate(s.player.x, s.player.y); ctx.scale(s.player.face, 1);
    // 脚下影
    wash(ctx, 0, 1, dw * 0.24, 3, "rgba(60,44,32,0.28)", 1);
    // 暖光包裹（在明亮背景里让角色立得住）
    wash(ctx, 0, -dh * 0.45, dw * 0.62, dh * 0.58, "rgba(250,228,172,0.22)", 1);
    let drawn = false;
    if (sheet && sheet.complete && sheet.naturalWidth >= 6 * frameW) {
      const idx = Math.floor(t * (moving ? 8 : 3)) % 6;
      ctx.drawImage(sheet, idx * frameW, 0, frameW, frameH, -dw / 2, -dh, dw, dh);
      drawn = true;
    }
    if (!drawn) {
      ctx.fillStyle = "#8A5253"; ctx.beginPath(); ctx.ellipse(0, -dh * 0.42, dw * 0.24, dh * 0.36, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#4B7A70"; ctx.beginPath(); ctx.arc(0, -dh * 0.86, dw * 0.19, 0, Math.PI * 2); ctx.fill();
    }
    // 火炬已由正式精灵表自带，不再额外程序化补画（避免「两根蜡烛」）
    ctx.restore();
  }

  /* ---------- 主室石门（左右两端，点亮与解锁状态可视化） ---------- */
  function drawChamberGates(ctx, chambers, echo, t, assets) {
    const FM = D.FLOORS.MAIN;
    const gateImg = assets && assets.caveBg && assets.caveBg["13"];
    for (const gate of D.CHAMBER_GATES) {
      const target = chambers.current + gate.dir;
      const unlocked = chambers.isUnlocked(target);
      const lit = chambers.isLit(target);
      const x = gate.x;
      const gw = 116, gh = 300, top = FM - gh;
      const hasGateImg = gateImg && gateImg.complete && gateImg.naturalWidth;
      ctx.save();
      if (hasGateImg) {
        // 正式尖拱石门（13：左/右门分别在图左右半）作门框，保留下方门洞状态与题字
        const half = gate.dir < 0 ? 0 : 0.5;
        sliceImg(ctx, gateImg, half, 0.05, 0.5, 0.90, x - gw / 2 - 24, top - 30, gw + 48, gh + 44, 0.94);
      } else {
        const grad = ctx.createLinearGradient(x - gw / 2, 0, x + gw / 2, 0);
        grad.addColorStop(0, "#46382C"); grad.addColorStop(0.5, unlocked ? "#8C7254" : "#3A2F26"); grad.addColorStop(1, "#382C22");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x - gw / 2, FM); ctx.lineTo(x - gw / 2, top + 90);
        ctx.quadraticCurveTo(x, top - 30, x + gw / 2, top + 90);
        ctx.lineTo(x + gw / 2, FM); ctx.closePath(); ctx.fill();
      }
      // 门洞内景：已解锁透出暖光，未解锁是封石
      ctx.fillStyle = unlocked ? (lit ? "#E7C98E" : "#6B5841") : "#241D17";
      ctx.beginPath();
      ctx.moveTo(x - gw / 2 + 16, FM); ctx.lineTo(x - gw / 2 + 16, top + 100);
      ctx.quadraticCurveTo(x, top - 2, x + gw / 2 - 16, top + 100);
      ctx.lineTo(x + gw / 2 - 16, FM); ctx.closePath(); ctx.fill();
      if (unlocked) {
        const lg = ctx.createRadialGradient(x, FM - 90, 10, x, FM - 90, 190);
        lg.addColorStop(0, lit ? "rgba(250,226,160,0.55)" : "rgba(244,214,156,0.26)");
        lg.addColorStop(1, "rgba(244,214,156,0)");
        ctx.fillStyle = lg; ctx.fillRect(x - 200, FM - 300, 400, 320);
      } else {
        // 封印纹（斜向石缝 + 锁印）
        ctx.strokeStyle = "#6E5B46"; ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath(); ctx.moveTo(x - 40, top + 120 + i * 42); ctx.lineTo(x + 40, top + 140 + i * 42); ctx.stroke();
        }
        wash(ctx, x, FM - 130, 16, 16, "#8A7256", 0.5);
      }
      ctx.strokeStyle = unlocked ? P.earthYellow : "#78634C"; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x - gw / 2, FM); ctx.lineTo(x - gw / 2, top + 90);
      ctx.quadraticCurveTo(x, top - 30, x + gw / 2, top + 90);
      ctx.lineTo(x + gw / 2, FM); ctx.stroke();
      // 门楣题字
      const label = target < 0 ? "已无前室" : unlocked
        ? (chambers.get(target).chapter + " · " + chambers.get(target).name)
        : "未点亮 · 封印";
      ctx.font = '13px "Songti SC",serif'; ctx.textAlign = "center";
      ctx.fillStyle = "#F0E4CF";
      ctx.fillText(label, x, top + 46);
      ctx.restore();
    }
  }

  /* ---------- 石窟总览：五主室逐个点亮 / 串行解锁 ---------- */
  function drawChamberOverview(ctx, chambers, t) {
    const V = D.VIEW, list = chambers.chambers;
    ctx.save();
    ctx.fillStyle = "rgba(36,29,23,0.94)"; ctx.fillRect(0, 0, V.W, V.H);
    // 背景淡纸纹
    for (let i = 0; i < 60; i++) {
      wash(ctx, seeded(i * 3) * V.W, seeded(i * 7 + 1) * V.H,
        30 + seeded(i * 11) * 80, 20 + seeded(i * 5) * 60, P.muralWhite, 0.02);
    }
    ctx.textAlign = "center";
    ctx.fillStyle = "#F0E4CF"; ctx.font = '24px "Songti SC",serif';
    ctx.fillText("龟兹石窟 · 五主室", V.W / 2, 74);
    ctx.fillStyle = "#C7B99E"; ctx.font = '12px "Songti SC",serif';
    ctx.fillText("一章一室 · 逐个点亮 · 完成前章、点亮壁画，才会开启下一主室", V.W / 2, 104);

    const st = chambers.stats();
    ctx.fillStyle = "#E7C98E"; ctx.font = '13px "Songti SC",serif';
    ctx.fillText(`已点亮 ${st.lit} / ${st.total} 主室　·　已开启 ${st.unlocked} / ${st.total}`, V.W / 2, 136);

    // 五个拱形主室一字排开
    const gap = 228, startX = V.W / 2 - gap * 2, baseY = 500, gw = 176, gh = 250;
    for (let i = 0; i < list.length; i++) {
      const ch = list[i], cx = startX + i * gap, top = baseY - gh;
      const isCurrent = i === chambers.current;
      const lit = ch.lit, unlocked = ch.unlocked;
      ctx.save();
      // 拱门
      ctx.fillStyle = lit ? "#4A3A2A" : unlocked ? "#3A3027" : "#26201B";
      ctx.beginPath();
      ctx.moveTo(cx - gw / 2, baseY); ctx.lineTo(cx - gw / 2, top + 70);
      ctx.quadraticCurveTo(cx, top - 26, cx + gw / 2, top + 70);
      ctx.lineTo(cx + gw / 2, baseY); ctx.closePath(); ctx.fill();
      // 室内壁画缩略
      ctx.save();
      ctx.clip();
      if (lit) {
        const rg = ctx.createRadialGradient(cx, baseY - 100, 8, cx, baseY - 100, 150);
        rg.addColorStop(0, "rgba(250,226,160,0.65)"); rg.addColorStop(1, "rgba(250,226,160,0)");
        ctx.fillStyle = rg; ctx.fillRect(cx - gw, top, gw * 2, gh + 40);
        drawChamberThumb(ctx, cx, top + 90, ch, t);
      } else if (unlocked) {
        ctx.fillStyle = "#6B5841";
        ctx.beginPath(); ctx.moveTo(cx - 60, baseY - 30); ctx.quadraticCurveTo(cx, baseY - 140, cx + 60, baseY - 30); ctx.closePath(); ctx.fill();
      } else {
        // 封印石缝
        ctx.strokeStyle = "#584937"; ctx.lineWidth = 2;
        for (let k = 0; k < 5; k++) {
          ctx.beginPath(); ctx.moveTo(cx - 60, top + 80 + k * 34); ctx.lineTo(cx + 60, top + 98 + k * 34); ctx.stroke();
        }
      }
      ctx.restore();
      ctx.strokeStyle = lit ? "#E7C98E" : unlocked ? "#B59A7D" : "#5C4C3B";
      ctx.lineWidth = isCurrent ? 4 : 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - gw / 2, baseY); ctx.lineTo(cx - gw / 2, top + 70);
      ctx.quadraticCurveTo(cx, top - 26, cx + gw / 2, top + 70);
      ctx.lineTo(cx + gw / 2, baseY); ctx.stroke();
      // 灯龛：点亮=暖光，未点亮=暗
      wash(ctx, cx, top + 56, lit ? 14 : 6, lit ? 14 : 6,
        lit ? "#F5D48C" : "#6B5B47", lit ? 0.85 + 0.1 * Math.sin(t * 3 + i) : 0.5);
      if (lit) wash(ctx, cx, top + 56, 34, 34, "#F5D48C", 0.16);

      // 文字
      ctx.fillStyle = lit ? "#F0E4CF" : unlocked ? "#C7B99E" : "#7E6E59";
      ctx.font = '14px "Songti SC",serif';
      ctx.fillText(ch.chapter + " · " + ch.name, cx, baseY + 32);
      ctx.font = '11px "Songti SC",serif';
      ctx.fillStyle = lit ? "#E7C98E" : unlocked ? "#A8977B" : "#6E5F4C";
      ctx.fillText(lit ? "已点亮 · 可进入" : unlocked ? (i === 0 ? "从鹿王壁画入画" : "已开启 · 待点亮") : "未开启 · 完成前章解锁", cx, baseY + 54);
      ctx.fillStyle = "#8C7C69"; ctx.font = '10px "Songti SC",serif';
      ctx.fillText(ch.theme, cx, baseY + 74);
      if (isCurrent) {
        ctx.fillStyle = "#E7C98E"; ctx.font = '11px system-ui,sans-serif';
        ctx.fillText("◆ 当前所在", cx, top - 34);
      }
      ctx.restore();
    }

    // 连接线
    ctx.strokeStyle = "#8C7254"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(startX - 130, baseY + 8); ctx.lineTo(startX + gap * 4 + 130, baseY + 8); ctx.stroke();

    ctx.fillStyle = "#C7B99E"; ctx.font = '12px system-ui,sans-serif';
    ctx.fillText("按 C / Tab 返回主室　·　第一章：在主室右下的鹿王壁画前按 E 入画　·　点击已开启主室或数字键 2–5 进入", V.W / 2, 668);
    ctx.restore();
  }

  /** 总览中的章节壁画缩略 */
  function drawChamberThumb(ctx, cx, cy, ch, t) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(0.42, 0.42);
    ctx.globalAlpha = 0.9;
    drawMotif(ctx, ch.motif, 0.42, true, t);
    ctx.restore();
  }

  function drawNodeHints(ctx, s, nearby) {
    if (!nearby) return;
    // 鹿王壁画入口提示：放到壁画框上沿（二层檐带）并放大字号，清晰可读且不遮挡壁画本体
    if (nearby.type === "mural_entry") {
      const R = GALLERY_MURAL_RECT, text = "[E] " + nearby.title;
      ctx.save();
      ctx.font = '22px "Songti SC",serif';
      const tw = ctx.measureText(text).width + 44, bx = R.x + R.w / 2 - tw / 2, by = R.y - 62;
      ctx.fillStyle = "#2A241EE8"; roundRect(ctx, bx, by, tw, 46, 23); ctx.fill();
      ctx.strokeStyle = "#E7C98EAA"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#FBF0D8"; ctx.textAlign = "left"; ctx.fillText(text, bx + 22, by + 31);
      wash(ctx, R.x + R.w / 2, R.y - 10, 24, 10, P.earthYellow, 0.2 + 0.12 * Math.sin(s.time * 3));
      ctx.restore();
      return;
    }
    ctx.save(); ctx.font = '13px "Songti SC",serif';
    const text = "[E] " + nearby.title;
    const tw = ctx.measureText(text).width + 26;
    const bx = nearby.x - tw / 2, by = nearby.y - 132;
    ctx.fillStyle = "#2A241EE8"; roundRect(ctx, bx, by, tw, 32, 16); ctx.fill();
    ctx.strokeStyle = "#D5C3A099"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#F0E4CF"; ctx.fillText(text, bx + 13, by + 21);
    wash(ctx, nearby.x, nearby.y - 20, 18, 9, P.earthYellow, 0.2 + 0.12 * Math.sin(s.time * 3));
    ctx.restore();
  }

  /* ---------- 6 张正式分层背景叠加（屏幕空间，视差微移，覆盖全画幅） ---------- */
  const BG_ORDER = [
    { k: "01", f: 0.15, a: 1.0 },   // 暖金天光与层叠峰柱（不透明底图）
    { k: "02", f: 0.15, a: 0.95 },  // 瀑布与山雾（透明，已增强）
    { k: "05", f: 0.35, a: 0.80 },  // 石壁层理与侧室拱门（两侧，中央已渐隐）
    { k: "06", f: 0.35, a: 0.30 },  // 千佛小龛壁面（更淡，作两侧框景，避免满铺压画面）
    { k: "04", f: 0.35, a: 0.52 },  // 券顶菱格本生拱带（下缘已渐隐，透出峰柱天光）
    { k: "03", f: 0.35, a: 0.65 }   // 巨型半透明飞天（透明，最前）
  ];
  function drawSourcedBackdrop(ctx, assets, cam, echo) {
    const V = D.VIEW, bg = assets.caveBg;
    const ov = 80, oy = 44; // 过扫描，视差微移不露边
    for (const item of BG_ORDER) {
      const img = bg[item.k];
      if (!img || !img.complete || !img.naturalWidth) continue;
      const sx = Math.max(-ov, Math.min(ov, (cam.x - 1600) * (1 - item.f) * 0.06));
      const sy = Math.max(-oy, Math.min(oy, (cam.y - 1000) * (1 - item.f) * 0.05));
      ctx.save();
      ctx.globalAlpha = item.a * (echo && item.k === "03" ? 1.4 : 1);
      ctx.drawImage(img, -ov + sx, -oy + sy, V.W + ov * 2, V.H + oy * 2);
      ctx.restore();
    }
    // 回响态：整体极淡暖金提亮（克制，无光斑）
    if (echo) {
      ctx.fillStyle = "rgba(248,226,176,0.10)";
      ctx.fillRect(0, 0, V.W, V.H);
    }
  }

  /* ---------- 主渲染入口 ---------- */
  function render(ctx, scene, sys, assets, nearby) {
    const V = D.VIEW, cam = scene.camera, echo = sys.mural.isEcho();
    const isLower = scene.depth === D.DEPTH.LOWER;
    const chamber = sys.chambers.get();
    const sourced = !isLower && scene.useSourcedBg !== false && assets.caveBg && assets.caveBg["01"];
    // G 键关闭时，近/前景正式层也一并回退程序化，实现整场景对照
    const sceneAssets = scene.useSourcedBg === false ? null : assets;
    ctx.clearRect(0, 0, V.W, V.H);
    ctx.fillStyle = isLower ? "#4A3B2F" : "#DDCAA6";
    ctx.fillRect(0, 0, V.W, V.H);
    if (sourced) drawSourcedBackdrop(ctx, assets, cam, echo);

    ctx.save();
    ctx.translate(V.W / 2, V.H / 2);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);

    const L = sys.LAYER_PARALLAX;
    const BX = 1600, BY = 1000;
    function layer(factor, fn) {
      ctx.save();
      ctx.translate((cam.x - BX) * (1 - factor), (cam.y - BY) * (1 - factor));
      fn(); ctx.restore();
    }

    // 用户指定两层石窟建筑图作背景（世界 1.0 层，等比对齐两层可走地面）；
    // G 键按住时临时切回程序化/正式分层图对照。
    const useGallery = !isLower && !!assets.galleryBg && scene.useSourcedBg !== "gallery_off";
    if (useGallery) {
      layer(1.0, () => drawGalleryBackdrop(ctx, assets.galleryBg));
    } else if (!isLower && !sourced) {
      layer(L.distant, () => drawSky(ctx, echo, scene.time, chamber));
      layer(L.midground, () => {
        drawApsara(ctx, echo, scene.time);
        drawMidground(ctx, echo, scene.time, null);
      });
    }
    // 正式图对照模式（G 键）保留中景方柱贴图；默认程序化走 drawMidground 内的方柱
    if (!isLower && sourced && !useGallery) {
      layer(L.midground, () => {
        for (const p of D.MID_PILLARS) drawKizilPillar(ctx, p, echo, false);
      });
    }

    layer(1.0, () => {
      if (isLower) {
        drawLower(ctx, echo, scene.time, sceneAssets);
      } else {
        drawGround(ctx, scene.depth, echo, scene.time, sourced || useGallery, sceneAssets, useGallery);
        // 建筑图模式：图本身已含券顶/飞天与上层三座拱门，仅替换右下鹿王壁画、叠加交互门高亮；左右程序化石门已移除
        if (useGallery) {
          drawGalleryMural(ctx, scene, sys, assets, nearby);
          drawGalleryDoorMarks(ctx, sys.chambers, nearby, echo, scene.time);
        } else {
          // 第一章鹿王壁画始终用四状态定稿（独立于背景模式）；其余章节用程序化主题意象
          if (chamber.motif === "deer" && assets.mural && assets.mural.s1) {
            const st = muralStage(scene, sys);
            drawSourcedMural(ctx, 1580, 676, 760, 428, echo, scene.time, assets, st, false);
          } else {
            drawDeerMural(ctx, 1660, 640, 600, 500, echo, scene.time, false, chamber.motif);
          }
          drawGoldenDeer(ctx, 2540, D.FLOORS.MAIN, echo && chamber.motif === "deer", scene.time);
          // 二层石窟探索回廊（世界 1.0 层，真实建筑支撑 + 5 座章节窟门；高亮阿墨身旁的门）
          const hiDoor = nearby && nearby.type === "chapter_door" ? nearby.chapter : -1;
          drawUpperGallery(ctx, echo, scene.time, sys.chambers, hiDoor);
        }
        if (!useGallery) drawChamberGates(ctx, sys.chambers, echo, scene.time, sceneAssets);
        drawFog(ctx, echo, scene.time, sceneAssets);
        drawDust(ctx, echo, scene.time);
      }
      drawNodeHints(ctx, scene, nearby);
      drawAmo(ctx, scene, scene.time, assets);
      // 前景遮挡柱已按用户要求移除（挡住画面且显杂乱）；OCCLUDERS 数据与 occlusion 判定保留，下层入口交互不变
    });

    if (!isLower && !useGallery) {
      layer(L.foreground, () => drawForegroundRocks(ctx, echo, scene.time, sceneAssets));
    }

    // 火炬光照（随阿墨尺度抬高光源中心）
    const tx = scene.player.x + 12 * scene.player.face, ty = scene.player.y - D.AMO_DRAW_HEIGHT * 0.55;
    const rad = sys.lighting.torchRadius(echo);
    const lg = ctx.createRadialGradient(tx, ty, 10, tx, ty, rad);
    lg.addColorStop(0, echo ? "rgba(246,220,160,0.42)" : "rgba(242,210,160,0.34)");
    lg.addColorStop(0.45, "rgba(215,180,124,0.14)");
    lg.addColorStop(1, "rgba(215,180,124,0)");
    ctx.fillStyle = lg; ctx.fillRect(tx - rad, ty - rad, rad * 2, rad * 2);
    ctx.restore();

    // 暗角（微弱）
    const vg = ctx.createRadialGradient(V.W / 2, V.H / 2, 320, V.W / 2, V.H / 2, 880);
    vg.addColorStop(0, "rgba(45,32,22,0)");
    vg.addColorStop(1, isLower ? "rgba(30,22,16,0.55)" : (echo ? "rgba(60,42,26,0.22)" : "rgba(48,34,22,0.34)"));
    ctx.fillStyle = vg; ctx.fillRect(0, 0, V.W, V.H);

    if (sys.chambers.overviewOpen) {
      drawChamberOverview(ctx, sys.chambers, scene.time);
    } else {
      drawHUD(ctx, scene, sys, assets);
      if (scene.notice && scene.noticeUntil > scene.time) {
        const a = Math.min(1, (scene.noticeUntil - scene.time) / 0.5);
        drawNotice(ctx, scene.notice, a);
      }
    }
  }

  function drawHUD(ctx, scene, sys, assets) {
    const V = D.VIEW, ch = sys.chambers.get(), st = sys.chambers.stats();
    ctx.save();
    ctx.fillStyle = "#2A241EDD"; roundRect(ctx, 20, 16, 400, 78, 8); ctx.fill();
    ctx.strokeStyle = "#D5C3A066"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = "#F0E4CF"; ctx.font = '14px "Songti SC",serif';
    const layerName = scene.depth === D.DEPTH.LOWER ? "下层 · 隐蔽甬道"
      : scene.player.y < 800 ? "上层 · 高位观察回廊" : "中层 · 主室";
    ctx.fillText(`${ch.chapter} · ${ch.name}　${layerName}`, 34, 39);
    ctx.fillStyle = "#C7B99E"; ctx.font = '11px system-ui,sans-serif';
    ctx.fillText(`空间状态：${scene.muralState === D.STATE.ECHO ? "记忆回响" : "现实"}　线索 ${scene.clues.length}/1　主室点亮 ${st.lit}/${st.total}`, 34, 61);
    ctx.fillStyle = "#E7C98E"; ctx.font = '11px "Songti SC",serif';
    ctx.fillText("C / Tab 石窟总览　·　触碰右下鹿王壁画入画第一章 · 二层洞窟门进后续章", 34, 82);
    ctx.textAlign = "left"; ctx.font = '11px system-ui,sans-serif'; ctx.fillStyle = "#DFD3BCCC";
    const px = assets.galleryBg && scene.useSourcedBg !== "gallery_off"
      ? "石窟建筑图" : "程序化自绘";
    ctx.fillText(`← → 行走　空格 跳跃　E 互动　R 重置　G 切换背景（当前：${px}）`, 24, 112);
    ctx.restore();
  }

  function drawNotice(ctx, text, alpha) {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.font = '14px "Songti SC",serif';
    const w = ctx.measureText(text).width + 44;
    ctx.fillStyle = "#2A241EE8"; roundRect(ctx, (D.VIEW.W - w) / 2, 96, w, 42, 8); ctx.fill();
    ctx.strokeStyle = "#D5C3A088"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = "#F0E4CF"; ctx.textAlign = "center"; ctx.fillText(text, D.VIEW.W / 2, 123);
    ctx.restore();
  }

  return Object.freeze({ P, render, drawDeerMural });
});
