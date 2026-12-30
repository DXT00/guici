/* 《龟兹：壁中梦》立体洞窟探索原型 · 空间与配置数据
 * 世界为宏大石窟，阿墨显示尺度刻意偏小；三层空间、两条回环、四层纵深。
 * 独立原型，不改动 deer_king_chapter_demo.html 的序章与第一章流程。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GuiciCaveData = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const VIEW = Object.freeze({ W: 1280, H: 720 });
  const WORLD = Object.freeze({ W: 3200, H: 2400 });

  // 石窟建筑图（两层回廊背景）图→世界映射：等比 s=1.7881=540/(651-349)，使上层回廊↔640、下层石台↔1180。
  // 1360x768 原图 → 世界 2432x1373（x -25~2407，y 15.9~1389）；相机被限制在这张画内，画始终铺满屏幕。
  const GALLERY_MAP = Object.freeze({ sx: 1.7881, sy: 1.7881, x0: -25, y0: 15.95 });
  const AMO_DRAW_HEIGHT = 150; // 精灵表人物仅占下半幅，150px 绘制高度下可见人物约 75px，清晰可辨而仍显环境宏大

  // 三层地面基准（世界坐标）
  const FLOORS = Object.freeze({
    UPPER: 640,   // 上层：高位观察回廊
    MAIN: 1180,   // 中层：主室
    LOWER: 1580   // 下层：隐蔽甬道
  });

  const DEPTH = Object.freeze({ MAIN: "main", LOWER: "lower" });

  // 可行走地面段（当前所在 depth 下的水平地面）
  const GROUND_SEGMENTS = Object.freeze({
    main: [
      { x1: 120, x2: 3080, y: FLOORS.MAIN },
      { x1: 640, x2: 2400, y: FLOORS.UPPER }
    ],
    lower: [
      { x1: 520, x2: 2680, y: FLOORS.LOWER }
    ]
  });

  // 石阶坡道：无需跳跃，沿坡平滑上下，连通三层形成回环 A
  const RAMPS = Object.freeze([
    { x1: 120,  y1: FLOORS.MAIN,  x2: 640,  y2: FLOORS.UPPER }, // 主室左 → 上层
    { x1: 2400, y1: FLOORS.UPPER, x2: 2920, y2: FLOORS.MAIN }   // 上层右 → 主室
  ]);

  // 前景遮挡石柱：阿墨进入 x 区间时被部分遮挡，增强空间感
  const OCCLUDERS = Object.freeze([
    { id: "pillar_left",  x: 1420, w: 110, top: 260, bottom: FLOORS.MAIN },
    { id: "pillar_right", x: 2320, w: 120, top: 260, bottom: FLOORS.MAIN }
  ]);

  // 中景石柱列（视差层，营造纵深）
  const MID_PILLARS = Object.freeze([
    { x: 340, w: 78, top: 300, bottom: FLOORS.MAIN },
    { x: 980, w: 84, top: 280, bottom: FLOORS.MAIN },
    { x: 2460, w: 90, top: 260, bottom: FLOORS.MAIN },
    { x: 2720, w: 76, top: 300, bottom: FLOORS.MAIN }
  ]);

  const STATE = Object.freeze({ REAL: "real", ECHO: "echo" });

  // 五个章节主室：一章一室，沿石窟长廊依次排布，逐个点亮、串行解锁。
  // 第二至第五章任务在策划基线中仍待细化，此处仅锁定空间与点亮/解锁规则。
  const CHAMBERS = Object.freeze([
    { id: "ch1", no: 1, chapter: "第一章", name: "鹿王森林", theme: "慈悲·信义·守护",
      motif: "deer", motto: "鹿王本生 · 森林与金鹿",
      skyTop: "#F1E5CA", skyMid: "#EBD9B4", glow: "#F6E3B8", accent: "#985D4C" },
    { id: "ch2", no: 2, chapter: "第二章", name: "天界遗音", theme: "记忆·音乐·分享",
      motif: "apsara", motto: "飞天伎乐 · 乐器与回声",
      skyTop: "#E6E7DC", skyMid: "#D5D9CC", glow: "#E9E4C6", accent: "#34436D" },
    { id: "ch3", no: 3, chapter: "第三章", name: "夜叉古寺", theme: "误解·理解·守护",
      motif: "temple", motto: "古寺夜叉 · 灯与影",
      skyTop: "#EDDCC8", skyMid: "#DAC3A6", glow: "#ECD0A4", accent: "#895B45" },
    { id: "ch4", no: 4, chapter: "第四章", name: "沙海龙宫", theme: "执念·因缘·放下",
      motif: "river", motto: "沙海龙宫 · 水与珠",
      skyTop: "#E2E5D9", skyMid: "#CBD3C7", glow: "#DEE7D8", accent: "#52776C" },
    { id: "ch5", no: 5, chapter: "第五章", name: "雪山因缘", theme: "慈悲·愿行",
      motif: "snow", motto: "萨埵太子 · 雪山",
      skyTop: "#EEECE2", skyMid: "#DCDACD", glow: "#F4EFE1", accent: "#647B79" }
  ]);

  // 主室之间的石门（左右两端）：仅在目标主室已解锁时可通行
  const CHAMBER_GATES = Object.freeze([
    { id: "gate_prev", type: "chamber_gate", dir: -1, depth: "main", x: 190, y: FLOORS.MAIN,
      area: 100, title: "返回上一主室" },
    { id: "gate_next", type: "chamber_gate", dir: 1, depth: "main", x: 2980, y: FLOORS.MAIN,
      area: 100, title: "通往下一主室的石门" }
  ]);

  // 二层石窟探索回廊上的洞窟门：第二至第五章的章节入口，门底落在上层回廊地面 y=UPPER。
  // 与玩家同在世界 1.0 层（非视差背景），阿墨沿石阶上回廊后可走到任意已解锁门前按 E 进入。
  // 第一章《鹿王森林》不从二层门进入——改由主室右下方的鹿王壁画直接入画（见 MURAL_ENTRY）。
  // 门位对齐建筑图上层拱门（世界 x≈1311 / 2007）＋拱间墙位，均匀避开观察点(1500,UPPER)
  const CHAPTER_DOORS = Object.freeze([
    { id: "door_ch2", type: "chapter_door", chapter: 1, x: 1071, y: FLOORS.UPPER, area: 92 },
    { id: "door_ch3", type: "chapter_door", chapter: 2, x: 1311, y: FLOORS.UPPER, area: 92 },
    { id: "door_ch4", type: "chapter_door", chapter: 3, x: 1656, y: FLOORS.UPPER, area: 92 },
    { id: "door_ch5", type: "chapter_door", chapter: 4, x: 2007, y: FLOORS.UPPER, area: 92 }
  ]);

  // 主室右下方的鹿王壁画（建筑图右下壁画框，世界矩形见 render.js GALLERY_MURAL_RECT：
  // x 1777.4~2299.5 / y 750.9~1088.9，中心 x≈2038.5）：第一章《鹿王森林》的唯一入口。
  // 阿墨沿主室地面走到壁画下方按 E → 触碰入画 → 接入已做好的森林入口故事（deer_king_chapter_demo.html）。
  const MURAL_ENTRY = Object.freeze({
    id: "deer_mural", type: "mural_entry", chapter: 0,
    x: 2038, y: FLOORS.MAIN, area: 160
  });

  // 交互节点
  const NODES = Object.freeze([
    // 中心壁画：现实 / 记忆回响切换
    { id: "center_mural", type: "mural", depth: "main", x: 1960, y: FLOORS.MAIN,
      title: "火炬照亮中心壁画", area: 120,
      hint: "残缺的鹿形壁画在火光里泛起旧色，某个菱格仿佛可以走进去" },
    // 上层观察券顶菱格
    { id: "upper_diamond", type: "observe", depth: "main", x: 1500, y: FLOORS.UPPER,
      title: "观察券顶菱格", area: 110,
      hint: "从高处看清了券顶的菱格本生故事，与主室壁画遥相呼应" },
    // 主室石柱后隐蔽入口 → 下层甬道（前后景通道）
    { id: "to_lower", type: "depth_portal", depth: "main", x: 1475, y: FLOORS.MAIN,
      to: "lower", spawn: { x: 640, y: FLOORS.LOWER },
      title: "石柱后的隐蔽入口", area: 95,
      hint: "石柱背后竟有一段向下的甬道" },
    // 下层隐藏壁画残片
    { id: "lower_mural", type: "clue", depth: "lower", x: 1500, y: FLOORS.LOWER,
      title: "下层隐藏壁画残片", area: 110,
      hint: "被遮挡的残片上，鹿朝向右方，与主室壁画是同一段故事" },
    // 下层另一端出口 → 回到主室右侧石柱背面（形成认出同一空间的回环）
    { id: "to_main", type: "depth_portal", depth: "lower", x: 2560, y: FLOORS.LOWER,
      to: "main", spawn: { x: 2380, y: FLOORS.MAIN },
      title: "甬道另一端出口", area: 100,
      hint: "走出甬道，发现自己回到了刚才见过的石柱背面" }
  ]);

  return Object.freeze({
    VIEW, WORLD, AMO_DRAW_HEIGHT, FLOORS, DEPTH, GALLERY_MAP,
    GROUND_SEGMENTS, RAMPS, OCCLUDERS, MID_PILLARS, STATE, NODES,
    CHAMBERS, CHAMBER_GATES, CHAPTER_DOORS, MURAL_ENTRY
  });
});
