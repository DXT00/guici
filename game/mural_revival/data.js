/* 《龟兹：壁中梦》第一章《鹿王森林》主流程 · 关卡数据定义
 * 由石窟主入口进入；森林入口初遇小鹿后，接续横向石阶探索。
 * 浏览器挂到 window.GuiciMuralData；Node.js 可 require 做数据测试。
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.GuiciMuralData = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const WORLD = Object.freeze({
    REAL_CAVE: "real_cave",
    MURAL_WORLD: "mural_world",
    RESTORED_MURAL: "restored_mural"
  });

  const MURAL_STATES = Object.freeze(["damaged", "emerging", "restored", "echoing"]);

  const MEMORY_TYPES = Object.freeze({
    image:   { label: "图像记忆", color: "#985D4C", desc: "人物、动物、山石、建筑局部", layer: "figure" },
    pattern: { label: "纹样记忆", color: "#A18A67", desc: "边框、装饰纹样、菱格结构", layer: "ornament" },
    color:   { label: "色彩记忆", color: "#52776C", desc: "石青、石绿、赭石、土红等矿物色", layer: "pigment" },
    story:   { label: "故事记忆", color: "#34436D", desc: "一段动作、一处关系、一个瞬间", layer: "narrative" },
    sound:   { label: "声音记忆", color: "#647B79", desc: "乐器音色、环境回声、旋律片段", layer: "audio" }
  });
  const MEMORY_TYPE_KEYS = Object.freeze(Object.keys(MEMORY_TYPES));

  const DISCOVERY_SOURCES = Object.freeze({
    observe: "观察环境",
    explore: "探索隐藏路线",
    puzzle: "解开谜题",
    companion_clue: "动物行为线索",
    sound: "声音呼应",
    light: "光影变化"
  });

  // 画中森林为横向宽世界；五区域沿 x 排布，地面基准 y=590。
  const WORLD_WIDTH = 4400;
  const GROUND = 590;
  const VIEW = Object.freeze({ W: 1280, H: 720 });

  const REGIONS = Object.freeze([
    { id: "forest_entry", name: "森林入口", from: 0,    to: 900,  hint: "观察小鹿与岩壁，寻找它停留的理由" },
    { id: "ancient_tree", name: "古树平台", from: 900,  to: 1800, hint: "跟随小鹿，登上古树间的隐藏路线" },
    { id: "valley_river", name: "山谷河流", from: 1800, to: 2700, hint: "改变水流，寻找河床下的颜料" },
    { id: "diamond_world", name: "菱格画中世界", from: 2700, to: 3600, hint: "切换过去、现在与未来，建立记忆的因果" },
    { id: "mural_restore", name: "壁画复原", from: 3600, to: 4400, hint: "完成图像关系谜题，返回现实唤醒壁画" }
  ]);

  // 3-A：帮助小鹿后，沿林缘路线收集固定三枚壁画碎片。
  const FRAGMENTS = Object.freeze([
    { id: "fragment_01", x: 500, y: GROUND - 96, radius: 54 },
    { id: "fragment_02", x: 660, y: GROUND - 112, radius: 54 },
    { id: "fragment_03", x: 835, y: GROUND - 98, radius: 54 }
  ]);

  // 3-B 独立横向石阶：平路为连续地面，上行区使用七块独立跳台。
  const STAIR_PLATFORMS = Object.freeze([
    { x1: 1000, x2: 1645, y: 590, type: "flat", id: "lower_path" },
    { x1: 1685, x2: 1805, y: 575, type: "step", id: "step_pad_01" },
    { x1: 1880, x2: 2000, y: 554, type: "step", id: "step_pad_02" },
    { x1: 2075, x2: 2195, y: 533, type: "step", id: "step_pad_03" },
    { x1: 2270, x2: 2390, y: 512, type: "step", id: "step_pad_04" },
    { x1: 2465, x2: 2585, y: 491, type: "step", id: "step_pad_05" },
    { x1: 2660, x2: 2780, y: 470, type: "step", id: "step_pad_06" },
    { x1: 2855, x2: 2975, y: 449, type: "step", id: "step_pad_07" },
    { x1: 2990, x2: 3650, y: 452, type: "flat", id: "upper_path" }
  ]);

  // 古树倒下后形成可攀爬斜坡。碰撞顶面与渲染树干共用此几何数据。
  const TREE_RAMP = Object.freeze({ x1: 1128, y1: 578, x2: 1680, y2: 430, thickness: 42 });

  // 3-C 及后续森林区域的平台。
  const PLATFORMS = Object.freeze([
    { x: 2730, y: 490, w: 230, region: "diamond_world" },
    { x: 2960, y: 420, w: 250, region: "diamond_world" },
    { x: 3200, y: 470, w: 240, region: "diamond_world" },
    { x: 3430, y: 510, w: 210, region: "diamond_world" },
    { x: 2430, y: 510, w: 210, region: "valley_river" }
  ]);

  // 可交互节点：线索、机关、记忆、进出壁画。
  const NODES = Object.freeze([
    // 3-A：森林入口初遇。必须先与小鹿互动，才可继续前往 3-B 石阶。
    { id: "fawn_meet", type: "companion", x: 350, y: GROUND, region: "forest_entry",
      title: "与迷路的小鹿同行", hint: "小鹿终于愿意靠近阿墨。她决定陪它一起寻找鹿王。", label: "小鹿初遇" },
    // 区域 1：图像记忆线索链（小鹿行为引导）
    { id: "clue_prints", type: "clue", x: 420, y: GROUND, region: "forest_entry", source: "observe",
      title: "观察地面", hint: "泥地上有一串细小的鹿蹄印，朝岩壁方向延伸", label: "鹿蹄印" },
    { id: "clue_branch", type: "clue", x: 545, y: GROUND, region: "forest_entry", source: "observe",
      title: "观察折断的树枝", hint: "低枝被蹭断，断口新鲜——有东西常在这里停留", label: "折断树枝" },
    { id: "clue_rock", type: "clue", x: 720, y: GROUND, region: "forest_entry", source: "companion_clue",
      title: "观察岩壁", hint: "小鹿守在岩壁前。斑驳石面上，浮现出一只鹿的轮廓", label: "岩壁鹿形" },
    { id: "mem_image", type: "memory", memoryType: "image", x: 760, y: GROUND, region: "forest_entry",
      requiresClues: ["clue_prints", "clue_branch", "clue_rock"],
      title: "纳入图像记忆", hint: "鹿形记忆与蹄印、断枝连成一线，岩壁上的鹿重新清晰", label: "图像记忆 · 鹿形" },

    // 区域 2：古树平台（动物协助 + 隐藏路线 → 纹样记忆）
    { id: "companion_tree", type: "clue", x: 1120, y: GROUND, region: "ancient_tree", source: "companion_clue",
      title: "跟随小鹿", hint: "小鹿停在古树根旁，低头望着一块松动的石头", label: "小鹿的停留" },
    { id: "mech_stone", type: "mechanism", puzzleId: "forestPath", x: 1280, y: GROUND, region: "ancient_tree",
      title: "推倒古树", hint: "阿墨推动树根处松动的石块，古树倾倒，横卧的树干让出一条通路", label: "古树机关" },
    { id: "mem_pattern", type: "memory", memoryType: "pattern", x: 1620, y: 380, region: "ancient_tree",
      requiresPuzzles: ["forestPath"],
      title: "纳入纹样记忆", hint: "高处石面上的菱格边框重新拼接，露出完整的装饰纹样", label: "纹样记忆 · 菱格" },

    // 区域 3：山谷河流（改变水流 → 色彩记忆）
    { id: "mech_sluice", type: "mechanism", puzzleId: "riverFlow", x: 1920, y: GROUND, region: "valley_river",
      title: "拨动石闸", hint: "水流改道，河床渐渐露出，沉在底部的矿物颜料泛出微光", label: "石闸机关" },
    { id: "mem_color", type: "memory", memoryType: "color", x: 2220, y: GROUND, region: "valley_river",
      requiresPuzzles: ["riverFlow"],
      title: "纳入色彩记忆", hint: "石青、石绿与赭石从河床浮起，回到属于它们的色层", label: "色彩记忆 · 矿物色" },

    // 区域 4：菱格画中世界（时间记忆 → 故事记忆）
    { id: "altar_time", type: "mechanism", puzzleId: "timeAltar", x: 2750, y: GROUND, region: "diamond_world",
      title: "触碰记忆碑", hint: "在「过去 / 现在 / 未来」之间切换，同一只小鹿出现在不同位置", label: "时间记忆碑" },
    { id: "clue_past", type: "clue", x: 2830, y: 490, region: "diamond_world", source: "observe", timeState: "past",
      title: "过去 · 树下", hint: "过去，小鹿安静地卧在树下", label: "过去记忆" },
    { id: "clue_present", type: "clue", x: 3080, y: 420, region: "diamond_world", source: "observe", timeState: "present",
      title: "现在 · 河边", hint: "现在，小鹿正沿着河岸寻找道路", label: "现在记忆" },
    { id: "clue_future", type: "clue", x: 3330, y: 470, region: "diamond_world", source: "observe", timeState: "future",
      title: "未来 · 山坡", hint: "未来，一座通道在山坡间显现，连接起断裂的画面", label: "未来记忆" },
    { id: "mem_story", type: "memory", memoryType: "story", x: 3500, y: 510, region: "diamond_world",
      requiresClues: ["clue_past", "clue_present", "clue_future"],
      title: "纳入故事记忆", hint: "三个时刻原是同一段旅程，因果终于连成完整的一笔", label: "故事记忆 · 因果" },

    // 区域 5：核心图像关系谜题 → 返回现实
    { id: "core_puzzle", type: "puzzle", puzzleId: "memorySequence", x: 3900, y: GROUND, region: "mural_restore",
      title: "复原图像关系", hint: "依岩壁线索，让鹿面向右方，四层记忆便归回原位", label: "图像关系壁画" },
    { id: "exit_portal", type: "portal", x: 4250, y: GROUND, region: "mural_restore",
      requiresPuzzles: ["memorySequence"],
      title: "返回现实洞窟", hint: "画中的光收拢回壁画，洞窟正在等待复苏", label: "返回石门" }
  ]);

  // 现实洞窟：观察壁画 → 入画
  const CAVE_NODES = Object.freeze([
    { id: "observe_mural", type: "observe", x: 840, y: GROUND,
      title: "观察残缺壁画", hint: "山形与植物暗示鹿原本应朝向右方；记住这个方向", label: "残缺鹿形壁画" },
    { id: "enter_mural", type: "portal", x: 1010, y: GROUND,
      requiresPuzzles: ["muralObservation"],
      title: "进入画中世界", hint: "壁画的颜色像水一样荡开，阿墨踏入画中的森林", label: "入画" }
  ]);

  const MURALS = Object.freeze({
    deer_mural_01: {
      id: "deer_mural_01",
      name: "鹿王壁画",
      state: "damaged",
      memories: { image: false, color: false, sound: false, story: false, pattern: false },
      clues: [],
      puzzles: {
        muralObservation: false,
        forestPath: false,
        riverFlow: false,
        timeAltar: false,
        memorySequence: false
      },
      awakened: false
    }
  });

  // 记忆定义：每条含发现方式与线索链，让「发现感」可被系统记录与统计。
  const MEMORIES = Object.freeze({
    mem_image: { id: "mem_image", muralId: "deer_mural_01", type: "image", source: "companion_clue",
      clueIds: ["clue_prints", "clue_branch", "clue_rock"],
      recall: "因为小鹿守在岩壁前，你循着蹄印与断枝，看见了一只鹿的轮廓。" },
    mem_pattern: { id: "mem_pattern", muralId: "deer_mural_01", type: "pattern", source: "explore",
      clueIds: ["companion_tree"], requiresPuzzles: ["forestPath"],
      recall: "跟着小鹿推动树根石块，树枝落下，高处的菱格边框重新接拢。" },
    mem_color: { id: "mem_color", muralId: "deer_mural_01", type: "color", source: "puzzle",
      clueIds: [], requiresPuzzles: ["riverFlow"],
      recall: "拨开石闸让河水流向别处，石青、石绿与赭石从河床回到画里。" },
    mem_story: { id: "mem_story", muralId: "deer_mural_01", type: "story", source: "observe",
      clueIds: ["clue_past", "clue_present", "clue_future"],
      recall: "树下、河边、山坡，三个时刻原是同一只小鹿走过的路。" },
    mem_sound: { id: "mem_sound", muralId: "deer_mural_01", type: "sound", source: "sound",
      clueIds: [], autoOnAwaken: true,
      recall: "壁画复苏时，一段平缓的回声从石壁深处浮起，与画中鹿影相和。" }
  });

  const PUZZLES = Object.freeze({
    muralObservation: { id: "muralObservation", type: "observation", worldLayer: "real_kucha", requiresClues: [] },
    forestPath:       { id: "forestPath", type: "animal_assist", worldLayer: "mural_world", requiresClues: ["companion_tree"] },
    riverFlow:        { id: "riverFlow", type: "environment", worldLayer: "mural_world", requiresClues: [] },
    timeAltar:        { id: "timeAltar", type: "time_memory", worldLayer: "mural_world", requiresClues: [] },
    memorySequence:   { id: "memorySequence", type: "image_relation", worldLayer: "mural_world",
      requiresMemories: ["image", "pattern", "color", "story"] }
  });

  return Object.freeze({
    WORLD, MURAL_STATES, MEMORY_TYPES, MEMORY_TYPE_KEYS, DISCOVERY_SOURCES,
    WORLD_WIDTH, GROUND, VIEW, REGIONS, FRAGMENTS, STAIR_PLATFORMS, TREE_RAMP, PLATFORMS, NODES, CAVE_NODES,
    MURALS, MEMORIES, PUZZLES
  });
});
