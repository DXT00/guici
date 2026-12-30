# 龟兹：壁中梦 · 项目长期约定

## 美术风格（强制，最高优先级）

- **基调样板图**：`docs/art-assets/style-reference-guide.jpg`。用户 2026-12-29 明确「这幅画的风格就是整个游戏的风格，后面所有素材都要基于这种风格生成」。
- 风格语言：暖金光雾中慢慢复活的龟兹壁画、半透明巨幅飞天、柔和发光灵鹿、赭干红叶秋树、峰柱与柔化瀑布、深灰褐前景石台、渺小举火女孩、古朴空灵；只学风格语言，不照搬其角色/UI/关卡元素。
- 正式基线：`docs/art-style-guide.md`（§0.1 基调样板图、§2 九色矿物色板、§6 验收清单第 0 条对照样板图）。所有背景、分层、壁画、道具、角色、演出素材及 `docs/art-prompts/` 全部提示词必须锚定样板图并过验收，不一致即退回重做。
- 九色锚点：石青 `#354D67`、青金石蓝 `#34436D`、石绿 `#52776C`、灰青 `#647B79`、赭石 `#895B45`、土红 `#985D4C`、土黄 `#A18A67`、灰褐 `#776B5B`、壁画白 `#C4BBA5`；禁荧光/霓虹/光斑/光柱爆发/3D/卡通日漫西方奇幻/纯黑纯白大面。
- 阿墨逻辑绘制高度 96px，环境为主体、角色渺小；角色为独立对象，不烘焙进背景或壁画。

## 采用版本与结构约定

- 立体洞窟探索主原型：`cave_exploration_prototype.html`（三层两回环 + 五主室逐章点亮 + 氛围升级版）。单屏 `prologue_arch_light_playable.html` 拱洞/光柱实验原型暂不采用（保留参考）。
- 五主室逐章点亮、串行解锁：一章一室（鹿王森林/天界遗音/夜叉古寺/沙海龙宫/雪山因缘），初始仅第一章可进，完成当前章壁画回响点亮后解锁下一室；第二至五章任务待细化，不擅自编造。
- 章节入口（2026-12-30 用户定）：第一章只在主室右下**鹿王壁画**处按 E 触碰入画（`MURAL_ENTRY` → 暖金过渡 → `mural_revival_deer_prototype.html?from=mural&start=forest` 直接落在有小鹿引导的画中森林入口，跳过该页自带现实洞窟观察；走完五区域记忆/壁画复苏后结局按钮回 `cave_exploration_prototype.html?ch1=lit` 点亮第一章并开启第二章）；**二层回廊没有第一章门**，`CHAPTER_DOORS` 只剩第二至五章 4 座门（1071/1311/1656/2007）；石窟总览也不直接跳入第一章。此前曾接 `deer_king_chapter_demo.html?from=mural&start=forest`，用户 2026-12-30 改为接有小鹿的 mural_revival 森林剧情（该页无参数原行为不变）。
- 章节基线：`docs/game-narrative-and-level-architecture.md`；第一章七阶段、碎片 3/3、宣言顺序已确认，不改动；现有 24 个回归测试须保持全绿。

## 资产与文档索引

- 素材清单：`docs/art-asset-inventory.md`（BG-CAVE-01~16、BG-CH1~5、BG-FE-01~05、ML-CH1~5 四状态等）。
- 已产出并接入：森林入口五层背景 `assets/chapter01/backgrounds/forest_entry/`（含 manifest 与加载器，带回退）。
- 序章提示词：`docs/art-prompts/prologue-cave-main-hall-prompts.md`（20 条，已适配基调样板图）；森林入口提示词 `docs/art-prompts/chapter01-background-art-and-parallax.md`（§8/§9）。
- 工程决策：`docs/development-memory/decisions.md`。

## 协作习惯

- 中文短句交流，先给结果再简述；用户偏好「先调研/设计 → 可视化图纸/原型 → 再决定接入」，不擅自改动已确认的第一章正式流程。
- 每次实质改动后追加当日日志 `.workbuddy/memory/YYYY-MM-DD.md`；`.workbuddy/` 按惯例不入 git。
