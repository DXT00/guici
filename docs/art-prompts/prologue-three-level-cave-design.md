# 序章《苏醒》——三层沉睡石窟场景美术设计与素材提示词

- 项目：龟兹：壁中梦
- 场景 ID：prologue_three_level_cave
- 文档版本：v1.0
- 日期：2026-12-29
- 目标分支：main
- 状态：设计与提示词已归档；图片尚未生成；未修改游戏代码
- 适用引擎：现有 HTML + JavaScript / Canvas
- 美术依据：项目 \`guici-art-direction\`、\`guici-first-principle\`、\`guici-game-narrative-architecture\`、\`guici-mural-gameplay-research\`

> 本文是游戏概念空间设计，不是对某一座克孜尔洞窟的历史测绘复原。三层空间是为序章镜头与后续章节伏笔设计的原创组合。若后续要标注具体洞窟原型，必须先锁定洞窟编号、建筑类型和壁画分布证据。

---

## 1. 设计目标

序章洞窟命名为**「三层沉睡石窟」**。玩家从狭窄入口苏醒，向前走入第一层主室时，镜头逐步拉远并上移，第一次看见一座向上延伸、内部纵深很大的古代石窟空间：第一层主室位于画面下方，第二层侧廊横跨主室上方，第三层深窟只在更高、更远处露出轮廓。

这次美术升级的重点不是单纯增加岩石细节，而是让玩家一眼理解：

1. 这是一座规模远大于当前可探索范围的洞窟建筑群。
2. 三层空间在视觉上真实连通，有前后遮挡和高度差，不是三条平行平台。
3. 阿墨当前只在第一层活动；第二、第三层暂时不可到达。
4. 第一层才是序章的实际探索空间，玩家最终在第一层发现壁画并进入第一章。
5. 场景的视觉主角是洞窟本身，阿墨只作为空间尺度参照。

### 不改变的项目内容

- 不改变序章既有剧情、任务状态、交互触发和章节切换逻辑。
- 不把阿墨安排到第二层或第三层。
- 不新增战斗、敌人、攀爬高层或必须完成的额外收集任务。
- 不把第二、第三层做成可碰撞平台；它们在本阶段只是背景空间。
- 不覆盖现有角色素材，不修改阿墨的锚点、动画缩放或绘制逻辑。
- 新背景未完成并通过游戏内验收前，现有背景绘制必须保留为回退方案。

## 2. 空间结构总览

### 2.1 三层职责

| 空间层 | 视觉内容 | 游戏职责 | 玩家可达性 |
|---|---|---|---|
| 第一层：主室探索区 | 入口、主室地面、主壁画、石柱、侧室入口、火炬 | 序章唯一可玩区域 | 可玩 |
| 第二层：环形侧廊 | 横跨主室上方的高位回廊、石柱、壁龛、侧室门洞 | 展示建筑尺度、形成中景遮挡 | 不可玩 |
| 第三层：深窟高层 | 更高处的洞室轮廓、远处通道、顶部岩层和微弱自然光 | 建立纵深与未知感 | 不可玩 |

**重要空间关系：**
- 第一层地面是唯一连续可行走地面。
- 第二层回廊必须与侧墙、承重墙或石柱结构相连，不能像悬空的游戏浮台。
- 第二层横跨主室上方，但不能完全封住主室顶部空间；应留出中央纵向空腔，让玩家看到第三层。
- 第三层位于画面更高、更远的深处，细节少、对比低。
- 拱形券顶是洞室顶部结构，不是可行走平台。若画面出现高位通道，必须明确画出它是沿墙延伸的侧廊或石桥。
- 石柱、墙体、回廊边缘应产生真实遮挡：部分回廊被柱体挡住，部分门洞被墙体切断视线。
- 不出现三条平行横线式楼层，不出现现代商场中庭、现代楼梯间或西方城堡式悬空走廊。

### 2.2 推荐构图比例

以下是全景概念图的初始构图参考，不是代码坐标或硬性比例：

- 第一层主室：画面下方约 50%—55%，必须留出清晰的地面探索带。
- 第二层回廊：画面中部约 25%—30%，横向延伸但被柱体和墙体分段遮挡。
- 第三层深窟：画面上方约 15%—20%，轮廓化、低对比、少细节。
- 中央纵向空腔：从第一层主室上方贯通至高处，让空间显得高大。
- 阿墨：如果全景图中需要尺度参照，只能作为极小的独立参考剪影，不应直接烘焙进正式背景；正式素材提示词一律不画人物。

## 3. 场景分区与镜头流程

### A 区：苏醒入口（第一层西侧入口）

**情绪：** 安静、局促、刚刚苏醒。  
**空间：** 狭窄的岩壁通道，低矮但向前方打开；地面连续，墙面有少量残损壁画和沉积层。  
**构图：** 入口近处形成天然框景，前方一侧只能看到主室巨大空间的一部分。不要一开始就完整展示三层全景。  
**玩法：** 玩家在第一层学习基础移动与跳跃；具体触发仍由现有代码控制。  
**美术注意：** 入口不是天然洞穴隧道，而是经过人工开凿、具有古代石窟空间特征的入口过渡。

### B 区：第一层巨大主室（序章核心空间）

**情绪：** 从局促突然转为庄严、空旷、沉静。  
**空间：** 宽阔主室、较高的券顶、局部中心石柱或结构性岩柱、侧壁龛和主壁画区域。  
**构图：** 第一层地面从左向右连续；上方明显看见第二层回廊，回廊后方和上方露出第三层深窟。  
**玩法：** 玩家只在第一层地面活动；石柱、壁画、火炬是视觉地标。  
**美术注意：** 主室不能被上层平台切成上下两个房间；必须保留足够的垂直空腔和顶部空间。

### C 区：主壁画发现区（第一层东侧）

**情绪：** 安静、凝视、发现。  
**空间：** 第一层主室侧壁或尽端的壁画龛，墙体略向内凹，周围有旧颜料、灰泥脱落和局部装饰边框。  
**构图：** 壁画是近景视觉焦点，但仍能从画面边缘看出主室的宏大纵深。  
**玩法：** 沿用现有壁画交互和进入第一章的逻辑，不新增额外步骤。  
**美术注意：** 壁画不能像一张矩形海报贴在墙上；它必须与灰泥、墙体裂纹、边框和石壁自然结合。故事图像只借鉴龟兹菱格本生的构图语汇；若未指定具体洞窟壁画，不得声称复刻某一幅真实壁画。

## 4. 镜头揭示节奏

| 镜头 | 画面 | 镜头行为 | 玩家感受 |
|---|---|---|---|
| 01 入口 | 近处岩壁、狭窄通道、主室一角 | 镜头贴近阿墨，视野局促 | 苏醒、未知 |
| 02 踏入主室 | 第一层主室打开，第二层回廊进入视野 | 镜头缓慢拉远并上移 | 空间突然变大 |
| 03 三层显现 | 第二层回廊完整呈现，第三层远处洞室露出 | 镜头到达全景构图并短暂停留 | 认识洞窟规模 |
| 04 恢复探索 | 回到第一层角色高度 | 镜头回落至第一层探索视角 | 确认可玩区域 |
| 05 接近壁画 | 主壁画逐渐占据画面，背景空间仍可辨认 | 镜头缓慢向壁画靠近 | 发现叙事入口 |

镜头 02—03 是序章最重要的视觉记忆点。它可以是一次短暂的镜头演出，但具体触发条件、时长和镜头代码必须在后续检查当前仓库后再确定；本文不指定未经核实的代码变量或坐标。

## 5. 美术风格统一规范

### 5.1 视觉公式

**克孜尔石窟龟兹壁画的造型与矿物颜料 + 低饱和水彩手绘媒介 + 横版探索游戏的空间分层。**

- 石壁有人工开凿痕迹、层理、灰泥和颜料沉积。
- 壁画具有龟兹艺术的平面装饰性、人物概括性、边框节奏和菱格叙事语汇。
- 水彩质感体现在颜料叠染、边缘渗化、矿物颗粒和色层自然融合。
- 现实洞窟以沉静、古老、幽暗为主；局部火炬暖光只用于引导视线。
- 环境是主角，不能用强烈特效替代建筑结构。

### 5.2 色彩方向

| 色彩 | 参考 HEX | 用途 |
|---|---|---|
| 石青 | \`#354D67\` | 深处岩壁、冷暗面 |
| 青金石蓝 | \`#34436D\` | 深层空间、壁画冷色 |
| 石绿 | \`#52776C\` | 壁画残色、少量苔痕 |
| 灰青 | \`#647B79\` | 远景空气层、薄雾 |
| 赭石 | \`#895B45\` | 岩壁、石柱、土色 |
| 土红 | \`#985D4C\` | 壁画人物和装饰残色 |
| 土黄 | \`#A18A67\` | 石壁受光面、灰泥 |
| 灰褐 | \`#776B5B\` | 暗部、沉积、古旧结构 |
| 壁画白 | \`#C4BBA5\` | 灰泥底层、微弱高光 |

禁止大面积鲜艳金黄、橙色光圈、荧光绿、亮青蓝、霓虹、纯黑阴影和现代游戏式体积光。

### 5.3 统一负面约束

以下约束应附加到每条提示词末尾：

- 不要人物、阿墨、动物、怪物或剪影角色。
- 不要文字、题字、标识、UI、按钮、水印和边框。
- 不要现代建筑、现代灯具、现代家具、金属栏杆和现代施工设备。
- 不要西方城堡、哥特教堂、地下城、矿洞、地铁站、现代博物馆或商场中庭。
- 不要三条平行悬空平台，不要把券顶画成地板。
- 不要高饱和奇幻色彩、荧光色、霓虹、强烈橙色光圈、镜头光斑。
- 不要日漫、Q版、卡通、写实3D、游戏引擎截图或塑料质感。
- 不要把壁画做成悬浮矩形画框或现代画布。
- 不要将不同图层的职责混在一张图里；每张图只画指定层级内容。

## 6. 生成工具与画布规格

### 6.1 Microsoft Image Creator 源图

Microsoft Image Creator 横版源图使用其支持的横向规格 **1536×1024**。提示词统一要求横向 3:2 构图。不要要求工具输出 2560×1440 等不支持的精确尺寸。

### 6.2 游戏统一母版

项目现有背景规范使用 1280×720 逻辑视口，背景母版建议 2560×1440。Image Creator 源图生成后再进行人工扩画/裁切与统一对齐：

- 所有同场景图层最终统一为 2560×1440。
- 不允许把 3:2 源图直接非等比拉伸为 16:9。
- 优先通过左右扩画补足横向画幅；如必须裁切上下区域，先确认不损失关键建筑结构。
- 透明层应保留完整 2560×1440 母版画布，不能按可见内容紧裁。
- 远景为不透明图；中景、近景、前景和效果层应处理为透明 PNG/WebP。
- 如果工具不能输出透明背景，先生成干净的单层源图，再人工去背景、修边、补绘和统一画布；不得把白底直接当透明层使用。

### 6.3 同场景图层对齐

同一场景所有图层必须遵循同一相机、同一透视、同一地面基准和同一构图。提示词中应重复强调：这是同一座洞窟、同一个镜头的独立图层，不是不同洞窟的拼贴。

## 7. 资产总清单与建议目录

已验证的 GitHub 背景资产父目录：  
[assets/backgrounds](https://github.com/DXT00/guici/tree/main/assets/backgrounds)

序章专属子目录尚未创建。以下是**计划目录**，不是当前已存在的 GitHub 路径；正式生成并准备入库时再创建：

\`\`\`text
assets/backgrounds/prologue/three_level_cave/
  panorama/
    cave_three_level_overview_source.png
  scene_a_entry/
    distant/
    midground/
    near/
    foreground/
    atmosphere/
  scene_b_main_hall/
    distant/
    midground/
    near/
    foreground/
    atmosphere/
  scene_c_mural_chamber/
    distant/
    midground/
    near/
    foreground/
    atmosphere/
  architecture/
    upper_gallery/
    pillars/
    stairs/
    niches/
    vaults/
    walls/
    floor/
  mural/
    mural_base/
    mural_restored/
    mural_border/
  props/
    torch_sconce/
    stone_lamp/
    dust/
  effects/
    torch_light/
    mural_revival/
    ambient_dust/
  manifest.json
\`\`\`

### 资产清单

| ID | 素材 | 类型 | 用途 | 生成方式 |
|---|---|---|---|---|
| P00 | 三层洞窟全景概念图 | 完整构图参考 | 统一三层空间关系 | 单张概念图 |
| A01 | 苏醒入口远景 | 不透明背景 | 入口深处与主室一角 | 独立远景 |
| A02 | 苏醒入口中景 | 透明层 | 入口侧壁、远处门洞轮廓 | 独立中景 |
| A03 | 苏醒入口近景 | 透明层 | 近处岩壁和地面边缘 | 独立近景 |
| A04 | 苏醒入口前景 | 透明层 | 洞口边缘框景 | 独立前景 |
| B01 | 第一层主室远景 | 不透明背景 | 主室深处与远端墙体 | 独立远景 |
| B02 | 第二层回廊中景 | 透明层 | 主室上方横向回廊 | 独立中景 |
| B03 | 第一层主室近景 | 透明层 | 主室侧墙、石柱、壁龛 | 独立近景 |
| B04 | 第一层地面与石阶 | 透明层 | 第一层可玩地面视觉层 | 独立资产 |
| B05 | 主室前景遮挡 | 透明层 | 近处石柱、岩壁边缘 | 独立前景 |
| C01 | 第三层深窟远景 | 透明层 | 最高处洞室轮廓 | 独立远景 |
| C02 | 第三层顶部岩壁 | 透明层 | 顶部岩层和券顶轮廓 | 独立远景 |
| C03 | 高位通道局部 | 透明层 | 远处连接关系 | 独立中景 |
| D01 | 高位回廊结构 | 透明层 | 第二层回廊墙体和栏墙 | 独立建筑资产 |
| D02 | 石柱组 | 透明层 | 结构支撑和前后遮挡 | 独立建筑资产 |
| D03 | 石阶与侧向坡道 | 透明层 | 视觉连接，不开放碰撞 | 独立建筑资产 |
| D04 | 壁龛与侧室门洞 | 透明层 | 建筑细节和暗部层次 | 独立建筑资产 |
| D05 | 券顶结构 | 透明层 | 拱形洞顶，不可行走 | 独立建筑资产 |
| D06 | 第一层墙体与灰泥 | 透明层 | 近景墙体底层 | 独立建筑资产 |
| D07 | 第一层地面石板 | 透明层 | 地面纹理与高差 | 独立建筑资产 |
| M01 | 主壁画底图 | 透明层 | 未恢复的残损壁画 | 独立壁画 |
| M02 | 壁画装饰边框 | 透明层 | 壁画龛边缘装饰 | 独立壁画 |
| M03 | 壁画局部恢复色层 | 透明层 | 交互后局部颜色恢复 | 独立效果层 |
| E01 | 火炬壁灯道具 | 透明层 | 墙面火炬支架 | 独立道具 |
| E02 | 柔和火炬光 | 透明层 | 低饱和暖色光晕 | 独立效果层 |
| E03 | 空气尘埃 | 透明层 | 洞窟微尘和空气层 | 独立效果层 |
| E04 | 壁画复苏微光 | 透明层 | 壁画恢复时局部颜料显色 | 独立效果层 |

注意：火炬道具、火焰、壁画恢复效果、尘埃都应与建筑背景分离。正式游戏中的阿墨、角色、交互提示和碰撞对象绝不烘焙进这些背景图层。

---

# 8. Microsoft Image Creator 完整提示词

以下每条都是独立素材提示词。每次只生成当前条目所描述的单一素材，不要让模型把所有素材拼成一张资产表或拼贴图。

## P00｜三层沉睡石窟全景概念图

- 目标：确定整体空间关系，作为后续所有图层的构图母版。
- 源图：横向 1536×1024。
- 状态：尚未生成。
- 资源目录：序章专属目录待建立；当前已验证父目录为 [assets/backgrounds](https://github.com/DXT00/guici/tree/main/assets/backgrounds)。

**提示词：**

\`\`\`text
Create a grand horizontal 2D side-scrolling game environment concept art of an ancient Kucha Buddhist cave complex inspired by the architectural atmosphere and mural culture of the Kizil Caves in Xinjiang. This is an original fictional composite cave, not an exact reconstruction of a specific numbered cave.

Show a clearly readable three-level vertical cave interior in one coherent side-view / slightly angled side-section composition. The FIRST LEVEL occupies the lower half of the image: a broad walkable main hall floor, ancient carved walls, a few massive stone pillars, recessed mural niches and a quiet entrance passage on the left. The SECOND LEVEL is a high side gallery crossing part of the main hall above, physically connected to side walls and structural pillars, with sections hidden behind pillars and wall masses. The THIRD LEVEL is much higher and farther back, visible only as a few distant cave chambers, partial corridors and a faint ceiling opening.

The three levels must feel like one enormous connected rock-cut architectural space, with a tall central vertical void and convincing depth, occlusion and perspective. Do not draw three parallel floating platforms. The first-level floor is the only clear continuous playable ground. The upper gallery is architectural background only. The uppermost chambers are distant silhouettes only. Arched vault ceilings are ceilings, never walkable floors. Any elevated path must visibly be a side gallery attached to a wall.

Make the environment monumental and quiet; no characters at all. Keep the lower first-level floor visually readable and spacious. Use Kizil / Kucha Buddhist mural visual language, aged plaster, mineral pigment traces, muted azurite blue, lapis blue, malachite green, ochre, earth red, warm gray-brown and mural off-white. Watercolor pigment layering, soft bleeding edges, hand-painted rock strata, subtle aged wall grain, restrained atmospheric depth.

The lighting is dim and natural, with only a few subdued warm torch accents and a very faint cool light from the highest distant opening. The mural areas are damaged and incomplete, not bright glowing portals. Architectural forms should feel ancient, hand-cut and culturally grounded, not like a western fantasy castle.

Wide horizontal composition, 3:2 landscape source image, clear silhouette hierarchy, no text, no labels, no UI, no people, no animals, no modern objects, no modern railings, no neon, no saturated fantasy colors, no orange bloom, no lens flare, no glossy 3D, no anime, no chibi, no floating platforms, no game screenshot.
\`\`\`

## A01｜苏醒入口远景（不透明底图）

- 用途：入口视角的最深层底图，前方隐约露出主室一角。
- 源图：横向 1536×1024；后期统一至 2560×1440。
- 状态：尚未生成。
- 资源目录：入口专属目录待建立；已验证父目录：[assets/backgrounds](https://github.com/DXT00/guici/tree/main/assets/backgrounds)。

**提示词：**

\`\`\`text
Create one horizontal 2D side-scrolling game background, the distant layer for the entrance passage of an ancient Kucha Buddhist cave inspired by the Kizil Caves. This must be the same fictional three-level cave complex as the master overview concept: preserve the same rock-cut architectural language, muted mineral palette, side-view camera and spatial direction.

Show the far end of a narrow ancient cave entrance opening toward only a partial glimpse of a vast first-level main hall. The main hall should be mostly hidden by the entrance walls; only a portion of a distant stone pillar, a dim wall recess and a faint suggestion of the enormous chamber can be seen. The passage feels human-made and ancient, not a natural mine tunnel. Keep the composition enclosed and quiet, with a low-contrast deep background and subtle atmospheric perspective.

Use muted azurite blue, gray-green, ochre, earth red and warm gray-brown mineral pigments, watercolor layering, aged plaster grain, soft pigment edges and hand-painted rock strata. This is an opaque background plate with no transparent areas.

No character, no animal, no foreground branches, no detailed close wall objects, no text, no UI, no modern objects, no fantasy castle, no mine cart, no modern tunnel, no neon, no vivid orange light, no glossy 3D, no anime.
\`\`\`

## A02｜苏醒入口中景（透明层）

- 用途：入口侧壁、门洞边缘和通往主室的结构。
- 源图：横向 1536×1024；后期去背景并统一母版。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create a single isolated midground layer for the exact same ancient Kucha cave entrance scene and camera as the entrance distant background. Horizontal side-view game environment asset, landscape 3:2 source composition.

Show only the middle-distance architectural forms: the left and right carved stone side walls of a narrow cave entrance, a partial rock-cut doorway edge, shallow wall recesses and a few broad hand-cut stone planes that guide the eye toward the unseen main hall. The wall masses should frame the passage without closing it. Preserve a clear open passage through the center.

The architecture must feel like an ancient Buddhist cave carved and shaped by human hands, with worn plaster, subtle tool marks, mineral deposits and a few extremely faded mural pigment traces. Kucha / Kizil mural atmosphere, muted azurite, ochre, earth red and gray-brown watercolor pigments.

This is an isolated transparent layer: no sky, no distant hall background, no floor base, no people, no objects in the center passage. Keep the original full canvas composition and leave the surrounding areas empty for later alpha cleanup. No text, no UI, no modern architecture, no neon, no 3D, no fantasy dungeon.
\`\`\`

## A03｜苏醒入口近景（透明层）

- 用途：近处墙体、地面边缘和局部石块。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated foreground-near architectural layer for the same ancient Kucha cave entrance scene, matching the established side-view camera and perspective. Horizontal 3:2 landscape source.

Show only a few close-up rock-cut wall masses and broken stone edges at the extreme left and right sides, with a small amount of uneven stone floor edge along the bottom. The central walking corridor must remain open and readable. Use broad hand-painted rock planes, chipped plaster, subtle strata and restrained aged surface texture.

Muted Kizil cave mineral pigments: azurite blue, gray-green, ochre, earth red and warm gray-brown, watercolor pigment layering and soft bleeding edges. Isolated layer intended for transparent background cleanup. Do not draw a complete background, distant architecture, people, animals, text, UI, modern objects, dramatic light beams, neon or 3D.
\`\`\`

## A04｜入口前景框景（透明层）

- 用途：极近处洞口边缘，强化从入口向主室窥视的镜头感。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated extreme foreground frame layer for the same ancient Kucha cave entrance side-scrolling scene. Horizontal 3:2 landscape source, same camera and composition.

Only show a small amount of very close dark stone edge along the far left and far right borders and a few irregular rock silhouettes near the upper corners, as if the camera is looking out from just inside the entrance. Keep at least 75 percent of the center unobstructed. These edges should create a subtle natural frame, not a tunnel that blocks the view.

Aged rock-cut plaster, hand-painted watercolor mineral pigments, muted gray-brown, azurite and ochre. Transparent layer intended for alpha cleanup. No distant scene, no floor, no people, no animals, no text, no UI, no modern objects, no bright glow, no 3D.
\`\`\`

## B01｜第一层主室远景（不透明底图）

- 用途：主室深处、后墙和空间底色；这是主室场景的底图。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create the opaque distant background plate for a monumental first-level main hall inside the same fictional ancient Kucha Buddhist cave complex inspired by the Kizil Caves. Horizontal 3:2 landscape source, side-scrolling 2D game environment, consistent with the approved three-level cave overview.

Show the far back wall of a vast rock-cut main hall, with a high arched vault ceiling rising beyond the upper frame, distant recessed chambers and a few dark mural niches. The lower portion should show the far wall meeting the first-level floor in a believable continuous space. Leave enough open vertical space above the floor so the second-level gallery can later be composited in front of this background. The central upper space should remain visually deep, not filled with a flat wall.

The room is monumental, solemn and quiet. Kucha Buddhist cave atmosphere, aged plaster, hand-cut rock strata, faded mural pigment traces and subtle wall recesses. Muted azurite blue, gray-green, ochre, earth red, warm gray-brown and mural off-white. Watercolor pigment layering, soft edges, restrained atmospheric perspective.

Opaque background. No second-floor platform in this image, no foreground pillars, no characters, no animals, no text, no UI, no modern objects, no fantasy castle, no neon, no orange bloom, no glossy 3D.
\`\`\`

## B02｜第二层环形侧廊（透明中景）

- 用途：主室上方的高位回廊，是三层空间关系的关键。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated architectural midground layer: the SECOND-LEVEL side gallery inside the exact same ancient Kucha cave main hall. Horizontal 3:2 landscape source, matching the established side-view camera and perspective of the cave overview.

Show a high rock-cut gallery crossing only part of the enormous main hall above the first-level floor. It must be physically attached to the side walls and supported by believable thick stone piers or wall masses. The gallery is not a floating platform. Its parapet is low, ancient and built from stone, not modern metal railings. Break the gallery into sections: some parts disappear behind a massive pillar, some continue into a dark side chamber, and some are hidden by the wall edge. Include a few recessed door openings and worn mural traces along the gallery wall.

Keep a large central vertical void open so the distant third-level cave chambers can still be seen above and behind it. Do not draw the first-level floor. Do not draw the third-level chambers. Transparent isolated layer for compositing.

Ancient Kucha / Kizil cave architecture, aged plaster and mineral pigments, muted azurite, ochre, earth red, gray-green and warm gray-brown watercolor texture. No people, no animals, no text, no UI, no floating platforms, no parallel three-floor design, no modern railings, no fantasy castle, no 3D.
\`\`\`

## B03｜第一层主室近景墙体与石柱（透明层）

- 用途：主室左右墙体、前后石柱和壁龛，形成纵深遮挡。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated near architectural layer for the same monumental first-level Kucha cave main hall, matching the exact side-view camera and perspective of the master overview.

Show selected near-side wall sections, a few massive ancient stone pillars and recessed wall niches. Arrange the pillars at different depths: one closer pillar partially occludes the gallery behind it, while another reveals a glimpse of the upper gallery through the gap. The pillars must look structurally connected to the cave architecture, carved from the same rock mass, not decorative freestanding columns from a palace.

Keep the center of the first-level playable floor visually open. Place the largest pillars toward the sides or behind the playable corridor. Add restrained cracks, plaster loss and faint mural pigment remains. Transparent isolated layer for compositing, with the full canvas preserved for alignment.

Kizil cave-inspired architecture, muted mineral colors, watercolor pigment layering and aged plaster grain. No floor base, no distant background, no characters, no animals, no text, no UI, no modern objects, no bright fantasy glow, no glossy 3D.
\`\`\`

## B04｜第一层地面、石板与低矮石阶（透明层）

- 用途：唯一可玩层的地面视觉资产；不能暗示上层可走。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated first-level floor asset for the same ancient Kucha cave main hall, horizontal 3:2 landscape source, matching the established side-view camera.

Show a continuous walkable stone floor across the lower part of the image, with large irregular ancient stone slabs, worn edges, subtle sediment and a few shallow natural level changes. Include only low steps or gentle floor transitions that remain part of the FIRST LEVEL. The floor must read as one continuous ground plane for a side-scrolling character. Do not create elevated floating platforms or upper-level walkways.

Keep the upper two-thirds mostly empty and transparent for compositing with the cave walls and gallery. The floor edge should be stable and easy to align. Use muted ochre, gray-brown, azurite shadows and restrained mural-white highlights, watercolor hand-painted texture.

Transparent isolated layer after cleanup. No characters, no animals, no text, no UI, no modern tiles, no glossy stone, no 3D, no fantasy dungeon.
\`\`\`

## B05｜主室前景遮挡石壁（透明层）

- 用途：近镜头石壁与局部石柱边缘，增加空间纵深。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated extreme foreground occlusion layer for the same enormous first-level Kucha cave main hall. Horizontal 3:2 source, matching the master side-view camera.

Show only a few close-up stone wall edges and partial pillar silhouettes near the far left and right borders and lower corners. These foreground masses should frame the hall and create depth, but must not cover the central playable floor, the mural focal wall or the visible second-level gallery. Preserve large transparent openings between the foreground shapes.

Aged hand-cut cave rock, worn plaster, mineral pigment traces, muted gray-brown, azurite and ochre watercolor textures. Transparent layer intended for alpha cleanup. No complete hall, no distant architecture, no characters, no animals, no text, no UI, no modern objects, no dramatic glow, no 3D.
\`\`\`

## C01｜第三层深窟洞室轮廓（透明远景层）

- 用途：最高处的远处洞室，只显示轮廓和少量门洞。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated distant background layer showing the THIRD LEVEL of the same ancient Kucha cave complex. Horizontal 3:2 landscape source, consistent side-view perspective.

Show only a few very distant rock-cut cave chambers high above the main hall: partial chamber openings, shadowed door-like recesses, a short fragment of a wall-connected distant passage and layered rock silhouettes. The chambers should feel far away and partly hidden by the cave's enormous central void. Keep details soft, low contrast and atmospheric. This is not a playable platform and must not look reachable from the first-level floor.

The architecture should be physically embedded in the upper rock mass. No floating bridges. If a high passage is visible, it must attach to the cave wall and disappear behind rock. Use low-saturation azurite, gray-blue, muted ochre and warm gray-brown watercolor layers, with softened edges and aged mineral texture.

Transparent isolated distant layer. No characters, no animals, no text, no UI, no bright windows, no magical portal, no neon, no 3D, no fantasy castle.
\`\`\`

## C02｜第三层顶部岩壁与券顶轮廓（透明远景层）

- 用途：上方洞顶、券顶和岩层，建立空间上限。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated uppermost cave ceiling and rock vault layer for the same ancient Kucha cave complex. Horizontal 3:2 source, same camera and perspective as the three-level cave overview.

Show the high irregular rock ceiling, broad arched vault contours and layered natural stone masses. The vault is clearly a ceiling, not a floor or walkable platform. Let the upper rock forms frame a small distant opening where a faint cool natural light enters. Keep the opening subtle and small; no dramatic sunbeam.

Use hand-painted watercolor mineral pigments, muted azurite, gray-green, ochre, warm gray-brown and mural off-white, with aged plaster and rock grain. Transparent isolated layer for compositing. No rooms on the floor plane, no people, no animals, no text, no UI, no modern objects, no fantasy magic, no glossy 3D.
\`\`\`

## C03｜第三层远处墙连通道局部（透明层）

- 用途：补充高处空间的连接关系，避免第三层只是孤立洞口。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated distant architectural fragment for the upper third-level area of the same Kucha cave complex. Horizontal 3:2 source, consistent side-view camera.

Show a small fragment of a high narrow passage or stone bridge that is visibly attached to a distant cave wall and partially hidden behind rock. It should connect two distant chamber openings but remain mostly obscured by the cave structure. This is a background-only architectural clue, not a route for the player.

The fragment must be subtle, low contrast and smaller in visual importance than the second-level gallery. Aged hand-cut rock, muted mineral pigments, watercolor layering and atmospheric distance. Transparent isolated layer. No floating platform, no modern railing, no people, no animals, no text, no UI, no glowing portal, no 3D.
\`\`\`

## D01｜第二层回廊结构细节（独立透明建筑资产）

- 用途：在回廊底图之外补充局部墙体、矮栏墙、凹槽。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create a single isolated architectural asset sheet containing only one coherent section of an ancient Kucha Buddhist cave side gallery: a thick stone parapet, attached side wall, shallow recesses and worn plaster edges. Horizontal 3:2 composition, but present one large gallery segment only, not multiple panels or a labeled catalog.

The gallery must look carved into and supported by the cave wall, structurally plausible and ancient. Its top edge is a boundary wall, not a modern handrail. Include subtle mineral pigment traces and aged plaster. Muted azurite, ochre, earth red and gray-brown watercolor style. Transparent background after cleanup. No people, no animals, no text, no UI, no modern metal, no floating platform, no 3D.
\`\`\`

## D02｜主室石柱组（独立透明建筑资产）

- 用途：主室的结构性石柱，用于前后遮挡和尺度对比。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated group of two ancient rock-cut structural pillars from a Kucha Buddhist cave main hall, side-view game environment asset. Horizontal 3:2 source. One pillar is broad and closer, the second is slimmer and farther back; both have believable bases and capitals integrated into the cave architecture. Their proportions are monumental and understated, not Greek, Roman or Gothic columns.

Surface: hand-cut stone, aged plaster remnants, subtle cracks, mineral pigment stains, watercolor layering. Muted ochre, gray-brown, azurite shadows and mural off-white. Transparent background intended for cleanup and compositing. No floor, no room background, no people, no animals, no text, no UI, no shiny marble, no 3D.
\`\`\`

## D03｜侧向石阶与短坡道（独立透明建筑资产）

- 用途：作为建筑背景细节，表现高差；不自动赋予玩家通行能力。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated ancient rock-cut stone stairway segment for a Kucha cave interior, side-view architectural game asset. Horizontal 3:2 source. The stairway is attached to a thick cave wall and rises only a short distance toward a recessed side chamber. Show worn irregular stone steps, eroded edges and a compact landing. It must read as a real architectural stair, not a floating game platform.

Muted mineral pigments, aged plaster, watercolor texture, restrained contrast. Transparent background for compositing. No people, no animals, no text, no UI, no modern handrail, no floating stairs, no fantasy castle, no 3D.
\`\`\`

## D04｜壁龛与侧室门洞（独立透明建筑资产）

- 用途：第一层及第二层的侧室开口和墙面凹龛。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated architectural asset showing an ancient Kucha cave wall section with two recessed niches and one dark side-chamber opening. Side-view 2D game environment asset, horizontal 3:2 source.

The niches are carved into thick stone and have irregular hand-shaped edges, worn plaster and faint mineral pigment remnants. The dark opening should reveal depth but not a detailed new room. The forms must feel like ancient Buddhist cave architecture, not a medieval dungeon doorway.

Muted azurite, ochre, earth red, gray-green and warm gray-brown watercolor texture. Transparent background for compositing. No statues, no people, no animals, no text, no UI, no modern objects, no gothic arch, no 3D.
\`\`\`

## D05｜券顶拱形结构（独立透明建筑资产）

- 用途：明确洞室顶部是拱形天花，不是可行走平台。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated architectural ceiling segment: an ancient arched rock-cut vault from a Kucha Buddhist cave. Side-view environment asset, horizontal 3:2 source.

Show the underside of a broad curved vault ceiling with layered rock, aged plaster, subtle hand-painted mural border remnants and natural erosion. The curvature must clearly read as an overhead ceiling. Do not create any horizontal walkable surface on top of the arch. No stairs, no gallery, no floor.

Use muted azurite, gray-green, ochre, earth red and warm gray-brown mineral pigments, watercolor layering and aged wall grain. Transparent background for compositing. No people, no animals, no text, no UI, no modern objects, no 3D.
\`\`\`

## D06｜第一层墙体与灰泥表面（独立透明建筑资产）

- 用途：主室墙面基底，可与壁画图层分离。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated ancient cave wall surface section for a Kucha Buddhist cave interior. Horizontal 3:2 source, side-view environment asset.

Show a broad irregular rock-cut wall with aged pale plaster, mineral deposits, subtle cracks, small areas of flaking plaster and a few nearly erased pigment stains. The wall should be relatively quiet and leave enough blank plaster area for separately composited mural artwork. Do not paint a complete mural on this asset.

Muted warm gray-brown, ochre, mural off-white, azurite shadows and restrained earth red. Watercolor pigment layers, hand-painted texture and natural erosion. Transparent background outside the wall silhouette. No people, no animals, no text, no UI, no modern objects, no 3D.
\`\`\`

## D07｜第一层地面石板纹理（独立透明建筑资产）

- 用途：地面局部纹理叠层，避免整张地面显得平滑重复。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated ground texture layer for an ancient Kucha cave main hall floor, side-view 2D game environment asset, horizontal 3:2 source.

Show a handful of irregular worn stone slabs, shallow cracks, dusty sediment and small areas of faded mineral staining. Keep the forms broad and low-profile so they can be layered over a continuous first-level floor. Do not create vertical walls, stairs, raised platforms or a complete room.

Muted ochre, gray-brown, azurite shadows and mural off-white, watercolor hand-painted texture. Transparent background for compositing. No people, no animals, no text, no UI, no modern tiles, no glossy 3D.
\`\`\`

## M01｜第一层主壁画残损底图

- 用途：主室发现区的壁画主体；需后期与墙面自然融合。
- 状态：尚未生成。
- 文化边界：原创游戏壁画构图，借鉴龟兹菱格本生叙事语汇，不冒称复刻具体洞窟原作。

**提示词：**

\`\`\`text
Create one original damaged ancient Kucha Buddhist mural panel for a fictional cave wall in a game prologue. The composition should be inspired by the visual language of Kizil cave murals and diamond-shaped Jataka narrative framing, but must not copy or claim to reproduce a specific surviving mural.

Show a restrained central narrative image with a symbolic landscape, a few simplified human and animal forms in traditional Central Asian Buddhist mural visual language, decorative contour rhythm and a partially preserved border. Keep the figures stylized and flat like ancient mural painting, not modern cartoon characters. Several areas of pigment and plaster are lost, leaving irregular gaps that reveal the aged wall beneath. The image should feel quiet and contemplative, not dramatic or violent.

Use muted azurite blue, lapis blue, malachite green, ochre, earth red, warm gray-brown and mural off-white. Mineral pigment layering, aged plaster grain, flaking paint, soft watercolor edges and hand-painted imperfections. The mural is painted directly onto a wall-like surface, not a framed canvas or floating poster.

Horizontal 3:2 source. No readable text, no labels, no UI, no modern objects, no neon, no saturated gold, no glossy 3D, no anime, no chibi, no photorealistic people.
\`\`\`

## M02｜壁画装饰边框（独立透明层）

- 用途：壁画龛周围的边框和残存装饰。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated decorative border layer for an ancient Kucha Buddhist cave mural. Horizontal 3:2 source, intended to be composited around a separately generated mural image.

Use restrained Kizil mural visual language: hand-painted ornamental bands, simple repeating geometric borders, subtle diamond-inspired framing only where appropriate, and worn pigment transitions. The border should feel painted directly onto aged plaster and partially eroded. Keep the center completely transparent and empty; create only the border strips and small corner ornaments.

Muted azurite, earth red, ochre, malachite green and mural off-white mineral pigments, watercolor layering and aged plaster grain. Transparent background after cleanup. No readable text, no people, no animals, no modern frame, no gold foil, no neon, no 3D.
\`\`\`

## M03｜壁画局部恢复色层（透明效果层）

- 用途：交互后局部颜料逐渐显色；不生成魔法传送门。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated subtle mural-restoration overlay for the same original damaged Kucha cave mural. Horizontal 3:2 source, transparent effect layer.

Show only a few small irregular patches where faded mineral pigments gently regain clarity on the mural surface: muted azurite blue, malachite green, earth red and ochre become slightly more legible, while damaged plaster and missing areas remain visible. The effect should look like pigment details becoming visible through soft watercolor layering, not like the wall is being magically repaired or emitting energy.

Keep the overlay sparse and localized, with feathered watercolor edges and low opacity. Transparent background. No glowing portal, no gold explosion, no bright rays, no particles burst, no text, no people, no UI, no neon, no 3D.
\`\`\`

## E01｜古代壁灯与火炬支架（独立透明道具）

- 用途：墙面火炬支架；火焰另行处理。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated ancient wall-mounted torch holder from a Kucha Buddhist cave interior, side-view 2D game prop. Horizontal 3:2 source.

Show a simple aged iron or darkened metal bracket embedded into a stone wall, with a small shallow holder suitable for a torch. The design is modest, historically restrained and integrated with the cave wall; no ornate medieval fantasy styling. Surface shows oxidation, soot and mineral dust.

Muted gray-brown, dark ochre and subdued earth tones, watercolor hand-painted texture. Transparent background. Do not include a burning flame, wall, person, animal, text, UI, modern hardware, shiny metal or 3D.
\`\`\`

## E02｜柔和火炬光晕（透明效果层）

- 用途：局部照亮墙面和地面；可程序化轻微变化。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated subtle torchlight watercolor overlay for an ancient Kucha cave environment. Horizontal 3:2 source, transparent background.

Show a restrained warm ochre and muted earth-yellow light bloom with irregular watercolor edges, brightest near one small off-center source area and fading softly outward. The glow must be low intensity and suitable for overlaying aged stone walls. It should resemble warm reflected light on plaster, not a modern lens flare or fantasy magic effect.

Transparent layer, no torch object, no flame, no wall, no characters, no text, no UI, no hard circular gradient, no orange neon, no bright golden bloom, no 3D.
\`\`\`

## E03｜洞窟空气尘埃与微雾（透明效果层）

- 用途：表现空气厚度；数量少、对比低。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated atmospheric overlay for a quiet ancient Kucha cave interior, horizontal 3:2 source, transparent background.

Show a very subtle layer of fine suspended dust and faint gray-blue watercolor haze, with slightly denser haze in distant upper areas and near the cave floor. Keep the central playable area clear. Dust particles are tiny, sparse and soft, almost invisible. The atmosphere should feel still and ancient.

No large smoke clouds, no white fog banks, no magical particles, no glitter, no light beams, no lens flare, no people, no animals, no text, no UI, no neon, no 3D.
\`\`\`

## E04｜壁画复苏微光（透明效果层）

- 用途：壁画局部恢复时的极轻微视觉强调；显色仍以颜料层为主。
- 状态：尚未生成。

**提示词：**

\`\`\`text
Create one isolated extremely restrained watercolor highlight overlay for a damaged ancient Kucha cave mural, horizontal 3:2 source, transparent background.

The effect is not a magical beam. Show only a faint soft mural-white and muted ochre ambient lift around a few restored pigment details, like a gentle reflected warmth on aged plaster. The edges should be irregular, soft and absorbed into the wall texture. Most of the image remains fully transparent.

No portal, no rays, no bright gold, no explosion, no sparkles, no neon, no lens flare, no characters, no text, no UI, no 3D.
\`\`\`

---

## 9. 图层组合与视差建议

### 9.1 推荐渲染顺序

由远及近：

1. 第三层深窟远景与顶部岩壁（视差 0.08—0.12）。
2. 第一层主室远景底图（视差 0.12—0.18）。
3. 第二层回廊与高位通道（视差 0.22—0.32）。
4. 第一层侧墙、石柱和壁龛（视差 0.35—0.55）。
5. 第一层地面与石阶（随世界坐标；是否视差由实际相机系统决定）。
6. 近处石壁和前景遮挡（视差 0.75—1.00）。
7. 尘埃、薄雾和火炬光（独立效果层，低速或局部变化）。
8. 阿墨、交互对象和 UI（由现有游戏对象系统绘制，绝不烘焙进背景）。

视差系数是相对镜头位移比例，不是缩放比例。当前若场景仍为单屏、cameraX 为 0，视差不会产生横向位移；不得为了展示视差擅自扩大玩家活动范围。

### 9.2 三个场景状态的图层复用

- 入口 A：入口远景 + 入口中景 + 入口近景 + 入口前景 + 微尘。
- 主室 B：主室远景 + 第三层远景 + 第二层回廊 + 主室墙体/石柱 + 地面 + 前景遮挡 + 火炬光。
- 壁画 C：复用主室基础空间，切换为壁画近景构图；叠加壁画底图、边框和局部恢复色层。
- 不要为 A/B/C 三个镜头各自生成三座完全不同的洞窟。它们必须是同一座洞窟的不同取景和图层组合。

## 10. 资源后处理要求

1. 每张生成图先检查空间关系、结构逻辑和风格，不合格先返工。
2. 对透明层做背景分离和边缘清理；检查白边、黑边、残留色块。
3. 所有图层统一到 2560×1440 母版，不允许逐层自动紧裁或独立 fit-to-bounds。
4. 3:2 源图转 16:9 母版时，优先左右扩画，不得非等比拉伸。
5. 同一场景各层的墙体、石柱、地面、回廊和券顶必须逐像素对齐检查。
6. 远景对比度最低，近景次之，前景轮廓最清楚；不得把前景做得过于浓重。
7. 背景中不得包含阿墨、鹿王、小鹿、互动提示、收集物或 UI。
8. 在 1280×720 逻辑视口与手机横屏布局下检查清晰度、遮挡和构图。
9. 先以独立静态图层完成验收，再接入 Canvas；旧背景保持回退。
10. 只有素材和代码都经过游戏内验收，才可将新背景设为正式默认。

## 11. 验收清单

### 空间结构
- [ ] 第一层是唯一连续可玩地面。
- [ ] 第二层回廊明确连接侧墙/石柱，不是悬浮平台。
- [ ] 第三层位于更高更远处，只作为远景。
- [ ] 中央纵向空腔能让玩家看出洞窟高度。
- [ ] 券顶明确是天花，不会被误认为平台。
- [ ] 三层之间有真实遮挡、前后关系和深度层次。
- [ ] 不出现现代建筑、城堡或普通矿洞风格。

### 美术表现
- [ ] 使用低饱和龟兹矿物色。
- [ ] 墙体有古老灰泥、矿物颜料和自然剥落质感。
- [ ] 火炬光克制，不使用橙色光圈或强烈镜头光斑。
- [ ] 壁画融入墙体，不像贴图或海报。
- [ ] 环境为主角，没有人物被烘焙进背景。
- [ ] 入口、主室、壁画区是同一洞窟的不同视角。

### 技术接入
- [ ] 所有同场景图层统一母版尺寸和镜头。
- [ ] 透明层具有真实 Alpha 通道。
- [ ] 不存在非等比拉伸、逐层紧裁或锚点漂移。
- [ ] 背景视差不影响角色坐标和碰撞。
- [ ] 旧背景可回退。
- [ ] 不改变现有任务逻辑、角色动画和触控/键盘操作。

## 12. 生成与接入顺序

建议按以下顺序生产，先建立空间母版，再做拆层：

1. P00 三层洞窟全景概念图：先确认三层结构与整体构图。
2. B01 主室远景：建立主室的统一墙体、地面和透视。
3. B02 第二层回廊：验证高位结构确实与墙体相连。
4. C01/C02 第三层深窟与券顶：确定顶部空间。
5. A01—A04 入口图层：制作局促入口视角。
6. B03—B05 主室近景、地面和前景：补足遮挡关系。
7. D01—D07 建筑模块：补充可复用细节。
8. M01—M03 壁画及恢复层：最后确定叙事焦点。
9. E01—E04 火炬、光影和尘埃：最后添加气氛。
10. 统一母版、Alpha、资源 manifest 和游戏内回归验收。

**第一张必须先做 P00 全景概念图。** 在三层空间关系未确认前，不要批量生成所有细节素材；否则不同图很容易出现回廊位置、石柱比例和洞顶透视互相矛盾。

## 13. 史料与改编边界

- 本设计只采用“龟兹/克孜尔石窟建筑与壁画氛围”作为文化方向，不声称三层沉睡石窟对应某一特定洞窟。
- 克孜尔不同洞窟类型和建筑结构存在差异，中心柱窟、主室、侧廊、后室和券顶关系不能机械套用于所有洞窟。
- 本设计中的三层纵向空间、镜头揭示和不可达高层均属于游戏空间转译。
- 壁画提示词是原创游戏图像，不得把模型生成内容标注为真实文物复原。
- 如后续选择某一真实洞窟作为原型，需另行核对洞窟编号、平面结构、券顶形制、壁画分布和学术来源。

## 14. 版本记录

- 2026-12-29 — v1.0：建立序章三层沉睡石窟完整空间设计、入口/主室/壁画区镜头流程、资产清单、统一美术规范、24 条独立素材提示词、图层组合与验收规则。仅新增设计文档，不修改游戏代码，不生成图片。
