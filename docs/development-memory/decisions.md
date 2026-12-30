# 工程决策记录

## 2026-12-28：第一章阿墨动画增量接入

- 当前运行入口为 `deer_king_chapter_demo.html`；`index.html` 是另一份壁画修复交互原型，不作为本轮角色接入目标。
- 第一轮只改第一章页面中的阿墨动画逻辑，不改七阶段任务、场景绘制、小鹿或鹿王。
- 保留 `assets/Art/Characters/Amo/` 下已经运行的 idle、walk、jump、torch 逐帧资源，作为兼容层，不覆盖旧素材。
- 新的 Interact / Land 采用可选的 6 帧横向 Sprite Sheet，固定单帧 288×576 px、总尺寸 1728×576 px；只有最终 PNG 入库后才启用加载。
- 新素材未就绪时，Interact 回退到 Torch；Land 暂时保持 Jump 最后一帧 140ms，再回到 Idle/Walk。该回退不是正式 Land 动画。
- 当前旧素材仍使用历史 178 逻辑像素可见高度绘制算法；在取得完整新动作帧并完成实际视觉校准前，不更改旧资源缩放基准，以免破坏现有显示。

## 2026-12-28：网站首页切换到第一章游戏

- 网站根入口 `index.html` 只负责跳转到 `deer_king_chapter_demo.html`；游戏主体仍由章节 HTML 独立维护，避免复制两份游戏代码。
- 跳转使用相对路径，并保留无脚本/跳转失败时的手动进入链接，兼容根目录部署和基础访问能力。
- 删除已退役的旧世界原型 `world.html`；不删除第一章游戏及其资源。
- `manifest.webmanifest` 的 `start_url` 已指向第一章页面，无需改动。


## 2026-12-28：角色动画源图与最终帧职责

- 用户只提供 Microsoft Image Creator 生成的 source 源图；用户不负责切帧、去背景、修边、归一化、制作最终帧或组装 Sprite Sheet。
- 项目制作流程由助手负责：读取动作源图，识别真实网格并提取姿势，处理背景与边缘，统一主体尺度/视角/锚点，输出 288×576 透明单帧并横向组装最终 Sprite Sheet。
- 源图保留在各动作的 `source/` 子目录；最终资源写入对应动作目录根部。若历史源图暂时位于动作目录根部，仍按 source 输入处理，不把它误认为最终帧。
- HTML 游戏只加载最终 Sprite Sheet，不直接加载 source 参考图。最终资源生成并通过尺寸、透明通道、帧序及视觉连续性验收后，才更新运行时引用。

## 2026-12-28：阿墨 source 到最终 Sprite Sheet 自动生产

- 用户只提供 source 源图；最终帧切分、背景处理、修边、统一尺度、锚点归一化、Sprite Sheet 组装、动画配置、HTML 接入和测试均由助手负责。
- 六个动作源图：Idle、Walk、Jump、Torch、Interact、Land。Land 源图即使历史上位于动作目录根部，也按 source 输入处理。
- 最终资源：每帧 288×576 RGBA，锚点 (144,576)；六帧横向图集 1728×576，最终文件位于 assets/amo/{action}/amo_{action}.png；逐帧诊断文件放在 frames/。
- 统一尺度按 Idle/Walk/Jump/Torch 的参考帧统计，并同时受画布宽高约束；不得逐帧独立缩放。运行时保留 178 逻辑像素可见高度。
- 第一章入口仍为 deer_king_chapter_demo.html；六组图集作为可选新资源加载，旧 assets/Art/Characters/Amo/ 逐帧资源保留作加载失败回退。
- 开发分支：feature/amo-source-to-final。最终图集生成和回归通过后再由用户决定是否合并 main；本次未修改 main。

## 2026-12-28：阿墨素材正式合并 main

- 阿墨 source-to-final 生产链路已通过 GitHub Actions 自动化检查并 squash 合并到 main（PR #4）。
- main 的阿墨素材生产入口固定为 .github/workflows/amo-assets.yml，避免多个并行工作流重复生成和推送相同资源。
- GitHub 合并不代表线上部署或游戏内视觉验收完成；后续需单独检查部署状态与实际浏览器运行效果。


## 2026-12-28：第一章森林完成与现实壁画完成分离

- 在保留既定七阶段及其顺序的前提下，增加独立的运行时场景 8：返回现实石窟。
- 阶段 7 只负责森林世界恢复；进入场景 8 后，玩家必须靠近现实壁画并再次互动，点亮壁画后才显示章节完成面板。
- 场景 8 复用石窟构图，壁画点亮状态由 `muralLit` 单独控制；重玩时重置该状态。
- 此改动仅补齐现有流程中“森林恢复 → 返回现实 → 点亮壁画”的场景表现，不改变叙事数据库中的七阶段定义。

## 2026-12-28：第一章运行时场景独立构图

- 在保留第一章既定七阶段和额外返回现实节点的前提下，为运行时场景 0–8 建立独立背景构图入口：石窟、壁画入境、森林探索、碎片峡谷、小鹿空地、鹿王山谷、森林复苏、森林出口、现实石窟。
- 背景绘制按场景职责拆分，不再让所有森林阶段共用同一套山峦/瀑布/树木构图；阿墨角色坐标、脚底锚点、动画资源和阶段推进条件保持不变。
- 当前属于程序化场景布局首轮搭建，不等同于最终手绘背景资产；后续需逐场景替换/叠加正式分层美术，并进行浏览器视觉验收。

## 2026-12-29：美术风格定位确立为正式基线

- 正式基线文档：`docs/art-style-guide.md`（三大支柱：龟兹壁画艺术 / 低饱和水彩手绘 / 横版电影化场景）。
- 九色矿物色板作为唯一锚点：石青 `#354D67`、青金石蓝 `#34436D`、石绿 `#52776C`、灰青 `#647B79`、赭石 `#895B45`、土红 `#985D4C`、土黄 `#A18A67`、灰褐 `#776B5B`、壁画白 `#C4BBA5`。
- 场景用色分配：森林=石绿/灰青/赭石；石窟=土黄/灰褐/石青；壁画=土红/石绿/青金石蓝；梦境=在原有色彩上恢复颜料层次，不用荧光与强发光。
- 派生判据：锚点色仅允许明度 ±14%、饱和度向下；HSL 饱和度 >55% 或明度 >88% 判为越界；火光/洞口光为唯一暖光源例外且只做点状。
- 禁区：荧光/霓虹/光斑/粒子爆发、现代卡通日漫与西方奇幻造型、大跨度数字渐变、3D 质感、纯黑纯白大面、滥用通用国风纹样。

## 2026-12-29：多主室逐章点亮解锁

- 一座石窟含五个章节主室（鹿王森林/天界遗音/夜叉古寺/沙海龙宫/雪山因缘），一章一室，沿长廊依次排布，逐个点亮、串行解锁。
- 初始仅第一章主室 unlocked、未 lit；完成当前章核心闭环（观察券顶 + 下层线索 + 壁画记忆回响）即点亮当前室并解锁紧邻下一主室。「第一章过来才会开第二个」通过石门封印状态与 `ChamberSystem` 严格串行保证。
- 点亮/解锁事实与第一章「回到现实点亮鹿王壁画才算完成」基线共用同一判定；第二至五章任务待细化，原型只实现解锁链、总览界面与各室主题意象，不预写未定案任务。
- 原型入口 `cave_exploration_prototype.html`，模块在 `game/cave_exploration/`，石窟总览按 C/Tab。

## 2026-12-29：确立基调样板图为全项目唯一视觉准绳（强制）

- 用户提供基调图并明确「这幅画的风格就是整个游戏的风格，后面所有素材都要基于这种风格生成」；样板图归档为 `docs/art-assets/style-reference-guide.jpg`。
- `docs/art-style-guide.md` 新增 §0.1「基调样板图（全项目强制基准）」与 §6 验收第 0 条：暖金光雾中慢慢复活的龟兹壁画、半透明巨幅飞天、柔和发光灵鹿、赭干红叶秋树、峰柱与柔化瀑布、深灰褐前景石台、渺小举火女孩、古朴空灵；只学风格语言，不照搬其角色/UI/关卡元素。
- 所有后续背景、分层、壁画、道具、角色、演出素材及 `docs/art-prompts/` 全部提示词须锚定该样板图并过 §6 验收，不一致即退回重做。
- 序章 20 条提示词 `docs/art-prompts/prologue-cave-main-hall-prompts.md` 已同步适配该样板图。
- `cave_exploration_prototype.html` 主版本取向（2026-12-29 用户定）：默认程序化自绘背景与楼梯（`scene.useSourcedBg=false`），不用外部正式分层图，去掉券顶菱格本生饰带；正式分层图保留在 `assets/` 供 G 键切换对照；中心鹿王壁画四状态定稿图仍保留接入（独立于背景模式）。
- 二层改为真实可走的「石窟探索回廊」（世界 1.0 层）：`data.js` 的 `CHAPTER_DOORS` 5 座章节洞窟门（门底落在 y=UPPER，x=700/1000/1229/1620/1872，对齐图里三座拱门并避开观察点 1500）；阿墨沿楼梯上回廊后可走到任意已解锁门口按 E `enterChamber` 进入对应章，未解锁提示封印。与 CHAMBER_GATES、石窟总览共用 `ChamberSystem` 串行解锁，机制一致。
- **背景最终定稿（2026-12-29 用户提供两层石窟建筑图）**：`assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.jpg` 作世界 1.0 层背景（`drawGalleryBackdrop`，等比 s=1.3846、x0=-25、y0=86 使上层回廊↔y=640、下层石台↔y=1180 精确对齐，左右镜像补边）；图自带楼梯即视觉可走楼梯，可走坡道 RAMPS 贴合它，程序化不再另画楼梯/地面厚块/前景遮挡柱；`drawGalleryDoorMarks` 在门位叠加暖光/封印/章名。G 键在「石窟建筑图 / 程序化自绘」间对照。旧的 `drawUpperGallery`（程序化崖壁回廊）保留为程序化对照模式的分支。
- 建筑图模式细化（2026-12-30 用户定）：移除左边程序化石门（gate_prev 不绘制、不响应）；右侧行走限制在画面右沿内侧（`update` 中 galleryOn 时 maxX=2250，走到画边沿即停）；右下壁画框（原飞天壁画）替换成定稿鹿王壁画四状态——`tools/adapt_mural_to_gallery.py` 生成 `near/ml_ch1_gallery_s1~s4.png`（裁成框比例、降饱和暖金洗色、降对比、石灰颗粒、四周羽化），`drawGalleryMural` 按 `muralStage` 贴入世界矩形并叠淡暖金洗色统一光影。
- **换用新版建筑图（2026-12-30 用户出图 1360×768，右下已留空石灰墙框）**：`distant/bg_cave_gallery_two_tiers.png`（旧版归档 `source/bg_cave_gallery_two_tiers_v1_1672x941_UNUSED.jpg`）。`GALLERY_MAP` 重算为 sx=sy=1.7881(=540/(651-349))、x0=-25、y0=15.95，使上层回廊地面(x≈349)↔y=640、下层石台顶(x≈651)↔y=1180 精确对齐；图→世界 2432×1373。`CHAPTER_DOORS` 改对齐图上三座拱门（838/1311/2007）＋拱间两处（1071/1656）；右侧行走钳制 maxX 2270。壁画框内区（原图 1008~1300 / 411~600）映射世界矩形 (1777.4,750.9,522.1,338)。`adapt_mural_to_gallery.py` 改为「以框内原生石灰墙为底、鹿王壁画按状态透明度（0.62/0.80/0.93/0.97）叠回并四周羽化」烘焙 584×378 输出，去掉贴图后叠的暖金洗色层（已烘焙进图，避免矩形色差）。

## 2026-12-30：第一章改由鹿王壁画入画进入，接上森林入口故事；二层不再进第一章

- 用户定：`cave_exploration_prototype.html` 建筑图模式下，第一章《鹿王森林》的唯一入口是主室右下的鹿王壁画（`GALLERY_MURAL_RECT` 中心 x≈2038，`data.js` 新增 `MURAL_ENTRY`）；二层回廊 `CHAPTER_DOORS` 删除 `door_ch1`，只保留第二至五章 4 座门（1071/1311/1656/2007）；石窟总览点击/数字键 1 不再直接跳入第一章（改为提示到壁画前入画）。
- 中心壁画节点 `center_mural`（现实/回响开关）仅在程序化/G 键对照模式保留；建筑图模式靠近鹿王壁画时 `nearbyNode()` 返回 `type:"mural_entry"`，按 E → 暖金遮罩过渡（`#veil`）→ `deer_king_chapter_demo.html?from=mural&start=forest`。
- `deer_king_chapter_demo.html` 增量衔接（不带参数时行为完全不变）：`from=mural` 时暖金淡入、`start=forest` 直接 `setScene(2); ink=true` 落在森林入口「墨迹感知」（跳过其自带石窟序章 0–1）；七阶段故事与判定原样复用；结局面板按钮改为「回到石窟 · 第一章已点亮」，点击回 `cave_exploration_prototype.html?ch1=lit`。
- 回窟 `?ch1=lit`：`chambers.completeCurrent()` 点亮第一章并解锁第二章，`scene.muralState="echo"`（壁画呈回响态 s4），阿墨落在壁画前并提示走上二层回廊；`muralStage` 改为以第一章（chambers[0]）的 lit 判定鹿王壁画状态，线索进度只在当前在第一章时计入，避免进第二章后壁画状态错乱。
- 渲染：`drawGalleryMural` 框下加「第一章 · 鹿王森林」章名标识、走近时暖金描边；`drawNodeHints` 对 `mural_entry` 用 22px 大提示条放在壁画上沿檐带（不遮壁画）；HUD/总览文案同步。
- 实测：新增 `tools/verify_mural_ch1_entry.cjs` 全流程通过（2F x=838 无节点 → 锁门提示 → 壁画入画 → 森林入口 → 七阶段真实按键走通 → 回到石窟 ch1 lit/ch2 unlocked/muralState echo → 2F 第二室门进入第二章且壁画保持复原）；同步更新 verify_cave_proto / verify_gallery_doors / verify_multi_chambers / shot_cave_bg；24 单测全绿。

## 2026-12-30：第一章入画改接 mural_revival_deer_prototype.html 的有小鹿森林剧情

- 用户指定第一章接 `mural_revival_deer_prototype.html` 里的森林剧情（有小鹿引导的画中森林），替换此前接入的 `deer_king_chapter_demo.html`。
- `game/cave_exploration/game.js` 的 `enterChapterOneFromMural()` 跳转目标改为 `mural_revival_deer_prototype.html?from=mural&start=forest`，入画提示文案同步。
- `game/mural_revival/game.js` 增量支持 `?from=mural&start=forest`（无参数时行为完全不变）：暖金淡入遮罩 `#veil`；`startInForest` 时跳过本页自带现实洞窟「观察壁画→选鹿朝右→入画」，直接 `scenes.enterMural()` 落在画中森林入口（x=120，小鹿 x=690 在岩壁前可见）；`mural:awakened` 结局时显示 `#returnBar`「回到石窟 · 第一章已点亮」按钮，点击回 `cave_exploration_prototype.html?ch1=lit`；`reset()` 在衔接模式下重置后也回到森林入口。
- `mural_revival_deer_prototype.html` 加 `#veil` 与 `#returnBar` 样式/元素。
- 实测：重写 `tools/verify_mural_ch1_entry.cjs` 为 mural_revival 五区域流程（小鹿在森林入口、图像/纹样/色彩/故事四记忆、核心谜题、返回石门唤醒壁画、结局按钮回窟点亮 ch1/解锁 ch2、二层进 ch2 壁画保持复原），errors: none；`verify_cave_proto` / `verify_mural_proto` 同步通过；24 单测全绿。

## 2026-12-30：cave_exploration_prototype.html 定为全游戏入口

- 用户要求把 `cave_exploration_prototype.html` 作为整个游戏的入口（取代此前首页直跳第一章的做法）。
- `index.html` 的 meta refresh / canonical / JS replace 与 `manifest.webmanifest` 的 `start_url` 均改为 `cave_exploration_prototype.html`。根路径 `/` 与 `index.html` 统一进入序章石窟，玩家在主室右下鹿王壁画按 E 入画第一章，走完返回并点亮第一章、开启第二章。
- 实测 `tools/verify_entry.cjs`：`/` 正确跳转到 cave_exploration_prototype.html、`__caveProto` 与建筑图/鹿王壁画四状态就绪、errors none；24 单测全绿。

## 2026-12-30：序章石窟阿墨单火炬 + 放大 + 镜头贴近跟随

- 用户截图反馈「阿墨两根蜡烛、人有点小、不要一上来全景」。根因：正式精灵表本身已举火炬，`drawAmo` 又程序化补画一根；默认 `zoom=0.56` 使视口≈整张建筑图，镜头被 bounds 卡住几乎不动；精灵表人物仅占下半幅，96px 绘制高度实际可见约 48px。
- 修复：`render.js drawAmo` 删除程序化火炬补画；`data.js AMO_DRAW_HEIGHT` 96→150（可见约 75px，仍显环境宏大）；相机默认 zoom 0.56→1.0、跟随系数 0.08→0.14、focus mural/upper 1.08/1.04（`systems.js` + `game.js enterChamber`）；火炬光照中心随 `AMO_DRAW_HEIGHT` 抬高并随 face 偏移；`drawGalleryMural` 走近时隐藏框下小标签避免与放大的阿墨重叠。
- 实测 `tools/shot_camera_follow.cjs`：单根火炬、阿墨清晰、镜头随阿墨移动（x 1240→1766.8→1311）；`verify_cave_proto` / `verify_mural_ch1_entry` / 24 单测全绿，errors none。

## 2026-12-30：修复下楼梯后不能往右走（坡道碰撞状态机）

- 用户反馈：上楼后下楼，往右走又被吸回楼梯爬上去。根因：左坡道 `(120,1180)→(640,640)` 与主室地面 `y=1180` 在 `x=120..640` 重叠，旧 `CaveCollision.resolve` 仅按「邻近坡面(±44px)」贴坡，下到坡脚后往右的每一步都重新贴坡上爬；且 `minX=140` 使角色卡在坡面上、够不到坡底端点 `x=120`。
- 修复：`systems.js` player 增 `onRamp/rampLatch/rampLatchX`，`CaveCollision.resolve` 改为坡道状态机——仅在坡脚/坡顶端点、朝上坡/下坡方向移动时接入坡道；沿坡面平滑上下；抵达坡底后落到主室地面并上锁（`rampLatch=true, rampLatchX=bottomX`），离开坡脚 >100px 自动解锁；普通地面吸附只取水平段（过滤 `ramp`）。`game.js update` 的 `minX` 去掉 `+20` 放宽到坡脚 `x=120`。
- 实测：`tools/probe_stair_down.cjs`（下坡底后往右一路 y=1180）、`tools/probe_ramp_roundtrip.cjs`（上楼→下楼→往右走主室→回坡脚→再上楼完整回环）；`verify_cave_proto` / `verify_gallery_doors` / `verify_multi_chambers` / `verify_mural_ch1_entry` / 24 单测全绿，errors none。
