# 《龟兹：壁中梦》壁画复活系统 · 模块拆分与记忆统计设计

> 文档性质：配套 `docs/mural-revival-core-gameplay-proposal.md` 的技术模块梳理（待评审）  
> 目标：把「壁画复活」提案拆成可独立开发、可接入现有 HTML + JS + Canvas 运行时的模块，重点定义记忆系统与记忆碎片统计  
> 整理日期：2026-12-28

---

## 1. 模块总览

共分三层：核心玩法模块（提案五大模块）、基础支撑模块（落地必需）、数据与表现模块。

| 分层 | 模块 | 一句话职责 | 状态 |
|---|---|---|---|
| 核心玩法 | **SceneManager** | 现实洞窟 / 壁画世界 / 复原壁画三世界的场景加载与切换 | 待开发 |
| 核心玩法 | **MemorySystem** | 五类记忆碎片的定义、发现、收集、状态与统计 | 待开发 |
| 核心玩法 | **PuzzleSystem** | 六类谜题的条件、机关与完成判定 | 待开发 |
| 核心玩法 | **MuralSystem** | 壁画四状态（残缺/显现/复原/回响）的渲染与动画 | 待开发 |
| 核心玩法 | **CompanionSystem** | 小鹿、小羊的行为状态机、线索表达与协助 | 待开发 |
| 基础支撑 | **GameState / StateStore** | 单一状态源、存档/读档、重置；避免各系统数据冲突 | 待开发 |
| 基础支撑 | **EventBus** | 模块间解耦通信（发现记忆、解开谜题、壁画状态变化） | 待开发 |
| 基础支撑 | **DiscoverySystem** | 观察、放大、线索链与「发现过程」判定（非单纯拾取） | 待开发 |
| 基础支撑 | **AudioSystem** | 方向音源、乐器音色、共鸣与声音记忆触发 | 待开发 |
| 数据表现 | **ProgressStats / Codex** | **记忆碎片统计**、完成度、图鉴与解锁内容 | 待开发 |
| 数据表现 | **AssetManifestLoader** | 场景/背景层/动画资源清单加载（可复用现有五层背景加载器） | 已有雏形 |

> 现有可复用：`deer_king_chapter_demo.html` 中的五层背景加载器 + `assets/chapter01/backgrounds/forest_entry/manifest.json`；`game/data/narrative/narrative-loader.js` 的只读叙事数据校验与事件/前置条件模型。

---

## 2. 核心玩法模块

### 2.1 SceneManager — 三世界切换

- **职责**：管理三个世界的进入、离开与过渡演出；负责现实洞窟 ↔ 壁画世界的双向切换。
- **世界枚举**：`real_cave`（现实洞窟）、`mural_world`（画中世界）、`restored_mural`（复原后壁画/现实）。与 `narrative-loader.js` 的 `WORLD_LAYERS`（`real_kucha / mural_world / memory_dream`）对齐。
- **关键状态**：`currentWorld`、`currentSceneId`、`returnSceneId`（进入壁画前的现实锚点）、`transitionState`。
- **接口草案**：`enterMural(muralId, fromScene)`、`exitMural()`、`loadScene(sceneId)`、`getWorld()`。
- **约束**：进入画中、完成画中目标、返回现实唤醒壁画是三个独立节点，不得合并为一次拾取或一次互动。

### 2.2 MemorySystem — 记忆系统（核心）

详见第 3、4 节。职责：五类记忆碎片的定义、发现过程、收集状态、与壁画层的映射、统计数据源。

### 2.3 PuzzleSystem — 谜题系统

- **职责**：管理六类谜题（观察、光影、菱格路径、时间记忆、动物协助、声音）的条件、机关状态与完成判定。
- **数据结构**：每题含 `id`、`type`、`worldLayer`、`prerequisites`（引用记忆/线索/机关）、`mechanismState`、`solved`、`effects`（解锁记忆、改变场景、唤醒 mural）。
- **接口草案**：`register(puzzleDef)`、`evaluate(puzzleId)`、`setMechanism(id, value)`、`isSolved(puzzleId)`、`onSolved(callback)`。
- **设计约束**：
  - 支持「线索链」：谜题由多个环境线索共同满足，而非单一按 E。
  - 每幅壁画配置不同谜题组合，禁止所有章节套用同一模板。
  - 与 `narrative-loader.js` 的 `prerequisites / effects / repeat_policy` 模型兼容。

### 2.4 MuralSystem — 壁画系统

- **职责**：管理壁画的残缺、修复与动画，输出四种视觉状态。
- **四状态**：`damaged`（残缺）→ `emerging`（显现）→ `restored`（复原）→ `echoing`（回响）。
- **状态推进**：由 `MemorySystem` 的记忆完成度与 `PuzzleSystem` 的核心谜题结果共同决定，不单独维护收集数据。
- **渲染**：以独立底图 + 透明图层 + 透明动画图层叠加实现；回响态接入 `AudioSystem`。
- **接口草案**：`setState(muralId, state)`、`getState(muralId)`、`renderMural(ctx, muralId, rect)`、`getRevealProgress(muralId)`。
- **世界影响**：唤醒后触发现实洞窟、环境、声音、角色或后续路线的可见变化（不只是上色）。

### 2.5 CompanionSystem — 同伴系统

- **职责**：小鹿、小羊的行为状态机、线索表达与协助玩法。
- **状态机**：`idle / follow / linger_at_clue / guide / trigger_switch / react`，由场景位置、玩家行为与谜题状态驱动。
- **核心原则**：动物通过**行为本身**表达线索（如停留岩壁前、走向古树），不是随时可控的万能工具，不出现任务感叹号。
- **与现有基线对齐**：第一章小鹿最早阶段 5、鹿王阶段 6 出现，出场时机不得提前。

---

## 3. 记忆系统数据结构（重点）

### 3.1 五类记忆定义

```javascript
const MEMORY_TYPES = Object.freeze({
  image:   { label: "图像记忆", layer: "figure",  desc: "人物、动物、山石、建筑局部" },
  color:   { label: "色彩记忆", layer: "pigment", desc: "石青、石绿、赭石、土红等矿物色" },
  sound:   { label: "声音记忆", layer: "audio",   desc: "乐器音色、环境回声、旋律片段" },
  story:   { label: "故事记忆", layer: "narrative", desc: "一段动作、一处关系、一个瞬间" },
  pattern: { label: "纹样记忆", layer: "ornament", desc: "边框、装饰纹样、菱格结构" }
});
```

### 3.2 单幅壁画状态（单一状态源）

```javascript
const mural = {
  id: "deer_mural_01",
  state: "damaged",                 // damaged | emerging | restored | echoing
  memories: {                       // 五类记忆碎片收集位
    image: false,
    color: false,
    sound: false,
    story: false,
    pattern: false
  },
  clues: [],                        // 已发现的环境线索 id（构成发现过程）
  puzzles: {
    forestPath: false,
    riverFlow: false,
    memorySequence: false
  },
  awakened: false
};
```

### 3.3 记忆碎片记录（每条含发现过程）

```javascript
const memoryRecord = {
  id: "mem_deer_image_01",
  muralId: "deer_mural_01",
  type: "image",                    // MEMORY_TYPES 之一
  status: "undiscovered",           // undiscovered | hinted | discovered | collected
  discovery: {
    sourceType: "companion_clue",   // observe | explore | puzzle | companion_clue | sound | light
    clueIds: ["clue_deer_rock", "clue_deer_track_1", "clue_deer_track_2"],
    requiredClues: 3,
    hint: "小鹿一直停留在一处岩壁前"
  },
  revealEffect: "岩壁鹿形记忆显现",
  worldLayer: "mural_world"
};
```

> 说明：`status` 区分「已发现（看见记忆显现）」与「已收集（纳入壁画）」，让「发现感」可被系统记录与统计。

### 3.4 MemorySystem 接口草案

| 接口 | 说明 |
|---|---|
| `register(memoryDef)` | 注册一枚记忆碎片定义 |
| `discover(memoryId)` | 线索齐全后触发记忆显现（`undiscovered → discovered`） |
| `collect(memoryId)` | 纳入壁画（`discovered → collected`），更新 `mural.memories[type]` |
| `addClue(clueId)` | 记录发现的环境线索，推进线索链 |
| `getByMural(muralId)` | 取某幅壁画的记忆清单 |
| `getStats(scope)` | 返回统计结果（见第 4 节），供 ProgressStats 消费 |
| `reset(muralId?)` | 重置单幅或全部记忆状态 |

---

## 4. 记忆碎片统计（重点）

统计由 **MemorySystem 提供数据源**、**ProgressStats / Codex 负责汇总与展示**，避免重复维护计数。

### 4.1 统计维度

| 维度 | 指标 | 用途 |
|---|---|---|
| 按壁画 | 已收集数 / 总数、完成百分比、当前四状态 | 单幅壁画复活进度 |
| 按类型 | image / color / sound / story / pattern 各自已收集数与总数 | 显示五类记忆的收集分布，提示玩家还缺哪类体验 |
| 按发现方式 | observe / explore / puzzle / companion_clue / sound / light 占比 | 验证「发现感」设计是否生效 |
| 全局 | 全部壁画已收集记忆总数、已唤醒壁画数、图鉴解锁数 | 游戏总进度与成就 |
| 线索链 | 已发现线索数、线索 → 记忆转化率 | 评估谜题/线索是否过难或过易（调试指标） |

### 4.2 统计数据结构

```javascript
function getStats(scope) { /* scope: { muralId? } */
  return {
    totalCollected: 0,
    totalDefined: 0,
    byType: { image: 0, color: 0, sound: 0, story: 0, pattern: 0 },
    byTypeTotal: { image: 0, color: 0, sound: 0, story: 0, pattern: 0 },
    byDiscoverySource: {},          // observe/explore/puzzle/... -> count
    murals: {                       // muralId -> { collected, total, ratio, state, awakened }
      // "deer_mural_01": { collected: 3, total: 5, ratio: 0.6, state: "emerging", awakened: false }
    },
    completionRatio: 0,             // 0~1
    awakenedCount: 0,
    codexUnlocked: 0
  };
}
```

### 4.3 事件驱动更新

```
DiscoverySystem 发现线索 ──> EventBus("memory:clue_found")
                                   │
线索链满足 ──> MemorySystem.discover() ──> EventBus("memory:discovered")
                                   │
玩家纳入壁画 ──> MemorySystem.collect() ──> EventBus("memory:collected")
                                   │                ├─> ProgressStats 重算统计 / 刷新 HUD
                                   │                ├─> MuralSystem 评估是否升级壁画状态
                                   │                └─> Codex 解锁条目
                                   └─> PuzzleSystem 复核依赖记忆的谜题条件
```

### 4.4 展示建议（不打断探索）

- HUD 只显示**当前壁画**的轻量进度（如五类记忆的小图标 + 已收集数，不用满屏数字）。
- 完整统计放进「壁画图鉴 / 记忆册」面板，按壁画分页，展示五类分布与发现方式。
- 每枚记忆附一句发现回述（如「因为小鹿停在岩壁前，你找到了鹿形」），强化发现感。

---

## 5. 基础支撑模块

| 模块 | 要点 |
|---|---|
| **GameState / StateStore** | 唯一状态容器，持有 SceneManager / MemorySystem / PuzzleSystem / MuralSystem / CompanionSystem 的状态；提供序列化存档（`localStorage`）、读档与重置；所有系统只读写此容器，杜绝各自维护冲突 |
| **EventBus** | 同步/异步事件总线，事件名规范 `memory:*`、`puzzle:*`、`mural:*`、`scene:*`、`companion:*` |
| **DiscoverySystem** | 统一管理「观察 → 线索 → 记忆显现」的发现流程；定义线索链与触发条件；包办放大局部、点击选择图案等交互判定 |
| **AudioSystem** | 管理方向音源（左低沉/右清脆/上回声）、乐器音色、石刻共鸣；为声音记忆与壁画「回响」态提供音频，不做高难度音游 |
| **AssetManifestLoader** | 统一加载场景 manifest、背景五层、壁画四状态图层、角色动画；复用现有 `forest_entry/manifest.json` 模式与「全层成功才启用、否则回退」策略 |

---

## 6. 与现有基线的兼容方案（重要）

现有已确认基线不可直接改动，接入需分层处理：

- **第一章七阶段、碎片数量 3、小鹿阶段 5、鹿王阶段 6、返回点亮壁画**保持原样。
- 第一章现有的「三枚壁画碎片」可作为 `image` 类记忆的 **legacy 映射来源**，保持 `chapter01.fragment_count === 3` 与「3/3 自动推进阶段 5」的既有校验与测试不变。
- 新增的色彩 / 声音 / 故事 / 纹样记忆与六类谜题，先作为**可选深化层**在独立原型中验证；不改动正式流程的完成条件与触发。
- 原型阶段：MemorySystem / PuzzleSystem / MuralSystem 等以独立模块运行，通过 `GameState` 注入，不侵入 `deer_king_chapter_demo.html` 的既有剧情状态机。

> 校验基线：`game/data/narrative/narrative-loader.js` 与 `tests/chapter01-scene-flow.test.cjs`、`tests/narrative-loader.test.cjs` 必须继续全绿。

---

## 7. 原型阶段最小模块集

按提案第 9 节「先做一幅壁画的完整闭环」，最小可玩原型只需：

1. **GameState / StateStore**（单一状态源 + 内存态，可暂不做存档）
2. **SceneManager**（现实洞窟 ↔ 画中森林两世界）
3. **MemorySystem**（先实现 3 类记忆 + 统计 `getStats`）
4. **PuzzleSystem**（2 个环境谜题 + 1 个小鹿协助线索链）
5. **MuralSystem**（残缺 → 显现 → 复原 → 回响四状态）
6. **CompanionSystem**（小鹿停留引导行为）
7. **DiscoverySystem**（线索链发现流程）
8. **ProgressStats**（当前壁画进度 + 记忆册统计面板）

AudioSystem 与完整五类碎片、六类谜题可在原型验证通过后扩展。

---

## 8. 版本记录

- 2026-12-28：拆分壁画复活系统为 11 个模块（5 核心 + 5 支撑/数据 + 资源加载器），重点定义 MemorySystem 五类记忆数据结构、发现流程与记忆碎片统计维度/数据结构/事件流，并给出与第一章现有基线的兼容方案及原型最小模块集。
