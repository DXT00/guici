# 《龟兹：壁中梦》第一章角色图像生成提示词

- 日期：2026-12-28
- 目标工具：Microsoft Image Creator
- 项目分支：main
- 适用角色：阿墨 Amo、小鹿 Fawn、鹿王 Deer King
- 本文件只新增提示词文档，不覆盖现有游戏素材、不修改运行时代码。

## 0. 执行顺序与共同硬约束

### 生成顺序

1. **阿墨**：仓库已有角色素材，直接以现有阿墨素材作为唯一角色参考，不重新设计标准模型。
2. **小鹿**：仓库目前只有资源目录占位文件，没有可验证的正式模型图。先生成并人工确认「小鹿标准模型图」，确认后才能生成动作。
3. **鹿王**：仓库目前只有资源目录占位文件，没有可验证的正式模型图。先生成并人工确认「鹿王标准模型图」，确认后才能生成动作。
4. 每个动作组独立生成；每张动画源图使用 Square 1024×1024，目标布局为 3 列×2 行，最多六个姿势。
5. 超过六帧的动作必须拆成多张图。后续图必须引用同一标准模型，并引用上一批最后一帧，明确从上一批最后姿势的下一瞬间继续。
6. Image Creator 生成的 3×2 只是布局意图，不保证像素级等分。收到图片后先检查真实格子边界，禁止盲目按 1024/3 等分切片。

### 所有角色、所有动作通用的强制约束

- 视觉根基：克孜尔石窟龟兹壁画，尤其菱格本生故事的概括造型、装饰性轮廓和矿物色块；媒介为低饱和水彩手绘、颜料叠染、轻微渗化边缘、古老石灰墙/纸面颗粒。
- 色彩使用石青、石绿、灰青、赭石、土红、土黄、灰褐、壁画白等低饱和矿物色。禁止荧光色、鲜艳奇幻渐变、强烈金色外发光、现代 3D、日漫、Q 版、玩具感。
- 同一角色所有动作组必须锁定同一模型、身体比例、主体基准尺度、镜头、视角、透视、朝向规则和锚点；只改变动作所需关节姿态。
- 每格只出现一个完整角色姿势；不得有动作残影、重复角色、文字、数字、箭头、标题、装饰边框或场景物件。
- 角色及角、耳、尾、飘带、火炬等附属物必须完整留在格内，不得跨格、重叠、越界或裁切。
- 不允许逐帧自动缩放、拉伸、压扁、紧裁、重新居中或 fit-to-bounds。允许自然姿态变化，不允许整体角色尺寸和定位跳变。
- 生成背景应统一、简洁，优先纯色或低干扰浅色背景，便于后期抠图；最终游戏资源须单独校正为透明 PNG。
- 不要让模型在源图上绘制网格线或边框。格子靠清晰留白分隔。
- 提示词中的「六格」是视觉目标。若格数、顺序、边界或主体完整性不合格，必须重新生成，不得强行切图。

---

# 1. 阿墨 Amo

## 1.1 已有模型与基准

阿墨已有正常游戏素材，必须以仓库现有素材作为唯一角色身份和造型依据：

- 参考素材目录：`assets/Art/Characters/Amo/`
- 现有动作：idle 6 帧、walk 8 帧、jump 6 帧、torch 6 帧。
- 现有游戏绘制逻辑：可见人物高度统一为 178 个逻辑像素，以玩家脚底为绘制锚点。
- 新制作资源目标单帧画布：288×576 px；每格底部中心锚点 (144, 576)。
- 重要：288×576 是后处理目标格子，不是要求 Image Creator 在 1024×1024 源图中精确生成该像素尺寸。源图切分后，才统一归一化到该规格。
- 角色外观：严格侧身横版；青绿色自然盘发；酒红色传统长裙；轻盈飘带；手持古朴火炬。不得改脸型、发型、服装、比例或火炬造型。

**参考图使用方法：** 在 Microsoft Image Creator 中上传/引用仓库当前正常版阿墨动作帧作为参考图，优先选用 idle 中清晰完整的一帧；需要核对火炬、裙摆和飘带时，再附加 torch/walk 参考帧。所有动作批次都使用同一组参考图。

## 1.2 阿墨通用角色锁定提示词（每个动作提示词前都应附带）

Use the uploaded existing in-game Amo sprite as the sole and authoritative character identity reference. Preserve her exact established design: a small young Kucha woman in strict side view, natural teal-green coiled hair, muted burgundy traditional long dress, delicate flowing ribbons, and the same simple hand-held torch. Keep her face profile, hairstyle silhouette, costume construction, body proportions, colors, torch design, and overall character scale unchanged. This is a 2D side-scrolling game character, not a portrait illustration. Maintain the established Kizil / Kucha Buddhist mural visual language with muted mineral pigments and restrained watercolor layering.

## 1.3 Idle 待机（6 帧，1 张）

**文件建议：** `assets/amo/idle/amo_idle_prompt.png`（此处仅为最终素材命名建议；提示词文档保存在 docs）

**动作顺序：**
1. 自然站立，双脚稳定落地，火炬保持原有自然高度。
2. 轻微呼吸，肩部和胸口极小幅起伏。
3. 头部轻微抬起，视线平静向前。
4. 发束和飘带出现非常轻微的自然摆动。
5. 身体回到接近初始的放松姿态。
6. 回到可无缝循环的待机姿态，不能突然跳位。

**Prompt**

Create one Square 1024×1024 animation pose sheet for the referenced existing Amo character. Target exactly 6 sequential idle poses in a clean 3-column × 2-row layout, read left-to-right across the first row, then left-to-right across the second row. Use the attached Amo sprite as the exact model reference. The six poses show a subtle breathing idle: (1) relaxed neutral standing, (2) a barely visible chest and shoulder breathing lift, (3) a tiny calm head movement while looking forward, (4) a slight natural movement of the hair ribbon and dress ribbon, (5) returning toward the neutral posture, (6) the same relaxed pose prepared for a seamless loop. Keep both feet planted on the exact same ground baseline in all six cells. Preserve the exact same character scale, face profile, hair bun, burgundy dress, ribbon design, torch, camera, side view, perspective and proportions. No walking, no stepping, no large body translation. Each cell contains one complete character only, fully visible with safe margins. Plain quiet background, no floor props, no scenery, no text, no labels, no numbers, no arrows, no borders, no grid lines, no motion trails.

## 1.4 Walk 行走（8 帧，2 张：6 + 2）

**第一批 1–6 帧动作顺序：**
1. 右脚向前迈出，左脚支撑。
2. 前脚落地，身体轻微下沉。
3. 重心越过前脚，后脚开始离地。
4. 后腿向前摆动，手臂自然反向摆动。
5. 后脚经过支撑脚，身体略微抬起。
6. 下一步迈出前的过渡姿势。

**Prompt — Walk Batch 1/2**

Create a Square 1024×1024 sheet with exactly six sequential walking poses of the same referenced Amo character, arranged 3 columns × 2 rows and read left-to-right, top row first. Use the attached existing Amo sprite as the only model reference. Show a natural, gentle side-view walk cycle: (1) lead foot begins reaching forward while the rear foot supports, (2) lead foot contacts the ground and the body settles slightly, (3) weight transfers over the lead foot as the rear heel lifts, (4) rear leg swings forward with a subtle opposite arm swing, (5) the moving foot passes the support foot and the body rises naturally, (6) transition into the next stride. Keep the foot-ground contact behavior believable and the character's overall root progression consistent; do not make the character drift within the cells. Torch remains securely held and follows the arm naturally; ribbons trail softly without changing body scale. Preserve the exact model, face, hair, dress, torch, colors, proportions, side camera, perspective and character size. Each pose is complete and isolated in its own cell. No duplicate limbs, no ghosting, no text, no labels, no scenery, no grid lines, no borders.

**第二批 7–8 帧动作顺序：**
7. 承接第 6 帧，完成摆动腿落地和重心转移。
8. 形成可与第 1 帧自然衔接的循环过渡姿势。

**Prompt — Walk Batch 2/2 (continuation)**

This is the continuation of the exact same Amo walk cycle, immediately after frame 6 of the previous sheet. Use the same canonical Amo reference image and the previous sheet's final pose as references. Create a Square 1024×1024 image with only two sequential poses, placed in the first two cells of a visually consistent 3-column × 2-row layout; leave the other four cells empty and clean. Pose 7 continues the leg swing from the previous final pose into a natural foot contact and weight transfer. Pose 8 completes the stride and returns to a pose that can connect smoothly to pose 1 of the first sheet. Do not restart the walk or jump backward in the action. Preserve identical character identity, body proportions, visible scale, side view, camera, perspective, facing direction, torch, costume and ribbon design. Maintain consistent ground contact and root alignment. No additional poses, no duplicate character, no text, no labels, no scenery, no borders or grid lines.

## 1.5 Jump 跳跃（6 帧，1 张）

**动作顺序：**
1. 起跳前屈膝蓄力。
2. 双脚蹬地离开地面。
3. 身体上升，裙摆和飘带向后上方轻扬。
4. 到达最高点，身体短暂舒展。
5. 身体下降，腿部准备落地。
6. 双脚落地并缓冲，回到稳定站姿。

**Prompt**

Create one Square 1024×1024 sheet with exactly six sequential poses of the referenced Amo performing one complete small platform-game jump, arranged in a 3-column × 2-row layout, read left-to-right then top row to bottom row. Poses: (1) a small crouch and preparation, feet still on the ground; (2) push-off, feet just leaving the ground; (3) rising through the air with a modest natural body arc; (4) the apex, briefly balanced in the air; (5) descending with legs preparing for landing; (6) both feet contacting the ground with a gentle landing compression, returning toward neutral. The pose may move vertically within its own cell to express the jump, but the character must not be globally rescaled or shifted unpredictably. Keep the same strict side view, camera, proportions, face, teal-green hair bun, burgundy dress, ribbons and torch. Ribbons and dress respond naturally to motion but never alter the character's body scale. Show the complete figure in every cell, with enough space above the head and around the torch. No duplicate limbs, no motion trails, no text, no labels, no scenery, no borders, no grid lines.

## 1.6 Torch 举起火炬/互动（6 帧，1 张）

**动作顺序：**
1. 稳定站立，火炬自然持握。
2. 手臂开始抬起。
3. 火炬抬至胸肩之间。
4. 火炬举至互动高度，姿态庄重。
5. 停留片刻，火焰轻微摆动。
6. 手臂开始回落，过渡到自然持握姿态。

**Prompt**

Create a Square 1024×1024 3-column × 2-row sheet with exactly six sequential poses of the same referenced Amo performing her torch interaction gesture. Poses: (1) neutral standing while holding the torch, (2) the torch arm begins to rise, (3) the torch reaches chest-to-shoulder height, (4) she gently raises the torch to its interaction height with a calm, steady posture, (5) a brief held pose, (6) the arm begins to lower toward the original holding position. The flame is small, warm, muted ochre and watercolor-like, never a large glowing effect. Preserve the exact existing Amo model, profile, hair, dress, ribbons, torch construction, body scale, side camera, proportions and foot anchor. Keep the torch and flame inside every cell without using them to determine character scale. Each cell has one complete pose. No extra character, no text, no labels, no scenery, no borders, no grid lines.

---

# 2. 小鹿 Fawn

## 2.1 仓库状态与建模原则

现有目录（目前只有 `.gitkeep`，没有可验证模型图或动画帧）：

- 标准模型：`assets/chapter01/characters/fawn/model/`
- 待机：`assets/chapter01/characters/fawn/idle/`
- 行走：`assets/chapter01/characters/fawn/walk/`
- 转头：`assets/chapter01/characters/fawn/turn/`
- 跟随：`assets/chapter01/characters/fawn/follow/`

先生成一张标准模型设定图并确认，再把确认后的模型图作为后续所有动作的唯一参考。小鹿在第一章阶段 5 及之后出现，不得在阶段 4 碎片收集阶段提前出现。

## 2.2 小鹿标准模型图 Prompt（先生成、确认）

Create a refined character model reference sheet for the young fawn in a 2D side-scrolling exploration game inspired by Kizil Caves and Kucha Buddhist murals. The fawn is a young, slender, gentle deer with believable juvenile deer anatomy: delicate but stable legs, a small proportionate head, soft long ears, a short natural tail, a compact torso and subtle juvenile features. No antlers, or only tiny unobtrusive natural buds if absolutely necessary; it must read clearly as a young fawn, not a miniature adult stag. Its expression is cautious but kind, curious and calm, never exaggerated or toy-like. Use restrained earth-ochre, muted warm brown, dusty cream and soft grey-brown mineral pigments, with delicate watercolor layering and aged mural surface texture. The silhouette should remain clear at small in-game scale. Show consistent front three-quarter, strict side view and rear three-quarter reference views of the exact same fawn, with matching proportions and markings. Neutral standing pose, all four hooves on one clearly defined ground-contact line. Plain quiet background. This is a design reference sheet, not an animation sprite sheet. No text, no labels, no decorative frame, no environment, no cartoon, no chibi, no anime, no glossy 3D, no bright fantasy colors.

**确认后记录：** 模型图路径、身体主色/斑纹、头身比例、耳长、腿长、尾巴形状、侧视朝向、地面接触线、最大动作包络。未确认前不要猜最终画布宽高和游戏显示缩放。

## 2.3 小鹿通用模型锁定语句

Use the approved Fawn Character Model Sheet attached as the only identity reference. Preserve the exact same juvenile deer anatomy, head-to-body ratio, muzzle, eye placement, ear shape and length, coat color and markings, leg proportions, hoof size, tail shape and overall silhouette. Keep the fawn at exactly the same visual scale in every cell and every action group. This is the same individual fawn throughout; do not redesign, age up, add antlers, change markings or change body proportions.

## 2.4 Idle 待机（6 帧，1 张）

**动作顺序：**
1. 四蹄平稳站立，耳朵自然竖起。
2. 轻微呼吸，胸腹有极小幅起伏。
3. 一只耳朵轻轻转向声音来源。
4. 头部小幅侧倾，表现谨慎观察。
5. 头部恢复，尾巴轻微摆动。
6. 回到初始安静姿态，可自然循环。

**Prompt**

Create one Square 1024×1024 3-column × 2-row animation sheet with exactly six subtle idle poses of the approved same young fawn. Use the attached approved Fawn Model Sheet as the sole character reference. Poses: (1) quiet neutral standing on all four hooves, ears alert; (2) very subtle breathing movement in the chest and belly; (3) one ear gently turns toward a distant sound; (4) a small cautious head tilt; (5) the head returns while the short tail makes a tiny natural movement; (6) return to a calm neutral stance suitable for a seamless idle loop. Keep the same four-hoof ground-contact baseline, body center, head-to-body ratio, leg length, ear length, coat markings, camera, strict side view, perspective and visual scale. No walking or root translation. Full body visible in every cell, including ears and tail. Quiet plain background, no text, no labels, no numbers, no scenery, no borders, no grid lines.

## 2.5 Walk 行走（6 帧，1 张）

**动作顺序：**
1. 一侧前腿开始向前迈出。
2. 前蹄落地，身体重心前移。
3. 后腿跟进，身体轻微起伏。
4. 对侧前腿迈出。
5. 对侧后腿跟进，步态自然。
6. 回到可循环的步态衔接姿势。

**Prompt**

Create one Square 1024×1024 3-column × 2-row sheet with exactly six sequential walk-cycle poses of the approved same young fawn. Use the approved Fawn Model Sheet as the only model reference. Show a gentle, cautious four-legged walk: (1) one front leg reaches forward while the opposite hind leg supports, (2) the leading hoof touches down and weight transfers, (3) the hind legs follow with a small natural body rise, (4) the opposite front leg advances, (5) the opposite hind leg follows, (6) a transition pose that connects naturally back to pose 1. Keep the fawn moving in place within the sprite cells; do not change its root position or overall scale from cell to cell. Preserve the exact juvenile anatomy, coat markings, ears, tail, head proportions and side view. Hooves must meet a consistent ground baseline. No running, jumping, exaggerated bounce, extra legs, motion trails, text, labels, scenery, borders or grid lines.

## 2.6 Turn 转头/回望（6 帧，1 张）

**动作顺序：**
1. 侧身朝前，身体保持稳定。
2. 耳朵先转向后方。
3. 头部缓慢向镜头/后方转动。
4. 头部转至回望角度，身体仍以侧身为主。
5. 视线停留片刻，耳朵轻动。
6. 头部平稳转回原侧向姿态。

**Prompt**

Create a Square 1024×1024 3-column × 2-row sheet with exactly six sequential poses of the same approved young fawn performing a gentle look-back action. Poses: (1) neutral side-facing stance, (2) ears turn backward first, (3) head begins a slow turn toward the viewer/rear, (4) head reaches a clear but anatomically natural three-quarter look-back while the torso and four legs remain in the same side-facing stance, (5) hold the glance briefly with a tiny ear movement, (6) smoothly return the head to the original side-facing direction. Keep all four hooves planted on the same ground-contact baseline. Do not rotate or shift the whole body unless required by natural balance. Preserve the exact approved model, markings, proportions, ears, tail, scale, camera and watercolor mural style. No text, labels, extra animals, scenery, borders or grid lines.

## 2.7 Follow 跟随（6 帧，1 张）

**动作顺序：**
1. 小鹿注意到阿墨，身体朝向前方。
2. 轻轻抬头确认阿墨的位置。
3. 开始迈步跟上，步幅小而谨慎。
4. 连续走两步，耳朵保持注意状态。
5. 稍微加快但不奔跑，保持与阿墨同行的温和节奏。
6. 稳定跟随姿态，可衔接下一轮跟随循环。

**Prompt**

Create one Square 1024×1024 3-column × 2-row sheet with exactly six sequential follow-action poses of the same approved young fawn. This is a calm companionship behavior, not a chase. Poses: (1) the fawn notices the traveler and looks toward her, (2) gently raises its head and confirms the direction, (3) begins a small cautious step forward, (4) continues with a second gentle walking step, (5) slightly lengthens its stride while remaining calm and close, (6) settles into a steady follow-walk transition pose. Keep the fawn's root progression consistent and avoid changing its scale or body proportions. Preserve the approved model, markings, head, ears, tail, leg anatomy and side-view camera. Four-hoof contact and body balance must remain believable. No running, leaping, playful cartoon exaggeration, extra animals, text, labels, scenery, borders or grid lines.

---

# 3. 鹿王 Deer King

## 3.1 仓库状态与建模原则

现有目录（目前只有 `.gitkeep`，没有可验证模型图或动画帧）：

- 标准模型：`assets/chapter01/characters/deer_king/model/`
- 待机：`assets/chapter01/characters/deer_king/idle/`
- 低头：`assets/chapter01/characters/deer_king/lower_head/`
- 抬头：`assets/chapter01/characters/deer_king/raise_head/`
- 行走：`assets/chapter01/characters/deer_king/walk/`

鹿王在第一章阶段 6 出现。角色气质必须庄重、安静、具有精神性；神圣感来自姿态、轮廓、构图和克制的矿物色彩，不依赖全身强发光。鹿王与小鹿必须是两个明显不同的角色模型，不得复用小鹿模型后简单放大或加角。

## 3.2 鹿王标准模型图 Prompt（先生成、确认）

Create a dignified adult Deer King character model reference sheet for a 2D side-scrolling exploration game rooted in Kizil Caves and Kucha Buddhist mural art. The Deer King is a mature, graceful stag with anatomically believable adult deer proportions, a long elegant neck, calm expressive eyes, a strong but slender torso, stable four legs, refined cloven hooves, and a natural branching antler crown with balanced, recognizable silhouette. The antlers should be elegant and biologically plausible, not oversized fantasy horns. The coat uses restrained pale ochre, muted earth-gold pigment, warm grey-brown shadows and subtle cream highlights; the gold must look like aged mineral pigment, never metallic, glossy or luminous. The Deer King feels compassionate, wise, still and protective, not aggressive, not a boss monster. Use Kizil / Kucha Buddhist mural visual language, decorative contour rhythm, low-saturation mineral pigments, layered watercolor washes and aged plaster texture. Show consistent front three-quarter, strict side view and rear three-quarter reference views of the exact same stag, with matching antler shape, body proportions and coat. Neutral dignified standing pose, all four hooves on one clearly defined ground-contact line. Plain quiet background. This is a character design reference sheet, not an animation sprite sheet. No text, labels, scenery, decorative frame, battle pose, armor, jewelry, modern fantasy effects, neon, anime, chibi or glossy 3D.

**确认后记录：** 模型图路径、鹿角分叉形状、躯干长度/高度、颈部角度、腿长、蹄形、尾巴、毛色层次、侧视朝向、地面接触线、最大动作包络。未确认前不要猜最终画布宽高和游戏显示缩放。

## 3.3 鹿王通用模型锁定语句

Use the approved Deer King Character Model Sheet as the only identity reference. Preserve the exact same adult stag identity, antler branching pattern and span, head shape, muzzle, eye placement, neck length, torso proportions, leg length, hoof shape, tail, coat pigment and silhouette. Keep the Deer King at exactly the same visual scale in every frame and every action group. The antlers must never change size, branching pattern or orientation except for natural head movement. This is a calm, compassionate Deer King, not an aggressive fantasy creature.

## 3.4 Idle 待机（6 帧，1 张）

**动作顺序：**
1. 四蹄稳定站立，头颈自然抬起。
2. 轻微呼吸，胸腹自然起伏。
3. 耳朵轻微转动，保持安静观察。
4. 头颈极轻微调整，鹿角整体随头部自然运动。
5. 身体重心细微变化，但四蹄保持合理承重。
6. 回到庄重稳定的初始姿态，可自然循环。

**Prompt**

Create one Square 1024×1024 3-column × 2-row sheet with exactly six subtle idle poses of the same approved adult Deer King. Use the approved Deer King Model Sheet as the sole identity reference. Poses: (1) dignified neutral standing, head and neck naturally raised; (2) subtle breathing visible in the chest and flank; (3) one ear gently turns as the stag listens; (4) a very small natural head-and-neck adjustment, antlers moving rigidly with the skull; (5) a slight believable weight adjustment while all four hooves remain grounded and balanced; (6) return to the same calm neutral stance for a seamless idle loop. Preserve the exact antler branching, head, neck, torso, legs, hooves, tail, coat and visual scale. The Deer King must feel solemn, quiet and compassionate. No dramatic glow; spiritual presence comes from silhouette, posture and restrained watercolor pigment. Keep a consistent four-hoof ground-contact line, camera, strict side view, perspective and root alignment. No text, labels, scenery, borders or grid lines.

## 3.5 Lower Head 低头（6 帧，1 张）

**动作顺序：**
1. 鹿王保持初始庄重站姿。
2. 头颈开始缓慢向下。
3. 颈部自然弯曲，鹿角随头部整体运动。
4. 头部降至温和、谦和的低头姿态。
5. 短暂停留，四蹄和躯干保持稳定。
6. 轻微回升，形成可衔接后续抬头动作的过渡姿势。

**Prompt**

Create a Square 1024×1024 3-column × 2-row sheet with exactly six sequential poses of the same approved Deer King performing a slow, gentle head-lowering gesture. Poses: (1) original dignified standing pose, (2) the head begins to lower slightly, (3) the long neck bends naturally downward, (4) the head reaches a calm respectful lowered position, (5) a brief still hold, (6) a small beginning lift that can connect naturally to the separate raise-head action. The antlers move as a rigid part of the skull and keep exactly the same branching pattern and size. Keep the torso, hips and four hooves stable; only natural neck/head movement and minimal balance adjustment are allowed. Preserve the exact model, scale, body proportions, side camera, ground-contact baseline and muted mineral watercolor style. No kneeling, bowing to the ground, antler deformation, text, labels, scenery, borders or grid lines.

## 3.6 Raise Head 抬头（6 帧，1 张）

**动作顺序：**
1. 从低头结束姿势开始。
2. 头部缓慢抬起。
3. 颈部逐渐舒展。
4. 鹿角随头部自然抬升。
5. 恢复庄重、平静的高头姿态。
6. 稳定停留，衔接待机姿态。

**Prompt**

Create a Square 1024×1024 3-column × 2-row sheet with exactly six sequential poses of the same approved Deer King raising his head, continuing from the lowered-head pose. Use both the approved Deer King Model Sheet and the final pose of the lower-head sequence as references. Poses: (1) begin from the lowered head position, (2) the muzzle rises slightly, (3) the neck gradually extends, (4) the antlers rise naturally with the skull, (5) return to the dignified neutral head height, (6) settle into a stable idle-ready pose. This must feel like the reverse continuation of the lower-head action, not a redesigned pose. Preserve identical antler branching, body proportions, scale, camera, perspective, ground line, coat and silhouette. No body resizing, no hoof sliding, no dramatic light, no text, labels, scenery, borders or grid lines.

## 3.7 Walk 行走（6 帧，1 张）

**动作顺序：**
1. 一侧前腿缓慢迈出。
2. 前蹄落地，身体重心平稳前移。
3. 后腿跟进，躯干轻微起伏。
4. 对侧前腿迈出。
5. 对侧后腿跟进，鹿角随头颈自然稳定。
6. 回到可循环的缓步姿势。

**Prompt**

Create one Square 1024×1024 3-column × 2-row sheet with exactly six sequential poses of the same approved adult Deer King performing a slow, dignified four-legged walk. Poses: (1) one front leg gently reaches forward, opposite legs support the body, (2) the leading hoof contacts the ground, (3) weight transfers smoothly and a hind leg begins to follow, (4) the opposite front leg advances, (5) the opposite hind leg follows with a subtle natural torso rise, (6) a transition pose that connects smoothly back to pose 1. This is a calm ceremonial walk, not a run or charge. Preserve the exact antler branching pattern, adult stag anatomy, head, neck, torso, legs, hooves, tail, coat and visual scale. Keep the antlers fully inside every cell with safe margins. Hooves must follow a consistent ground-contact line and the body must not drift or resize between cells. Strict side view, same camera and perspective. No aggression, no attack pose, no motion trails, no text, labels, scenery, borders or grid lines.

---

# 4. Microsoft Image Creator 通用续批规则

任何动作超过六帧时，后续批次都使用以下结构，且必须结合具体动作重新写明六个姿势，不能只复制模板：

This is the next batch of the same character and the same continuous action sequence, immediately after the previous sheet's final pose. Use the same approved canonical character model reference and the previous batch's final pose as references. Continue from the exact body posture, weight distribution, limb phase and facing direction of the previous final pose. The first pose in this new batch must be the next natural instant, not a reset or a repeated pose. Create a Square 1024×1024 image, target a 3-column × 2-row layout, with no more than six new sequential poses, read left-to-right across row one and then row two. The six poses are: [write the six new action poses here]. Preserve the exact same character identity, body proportions, visual scale, camera, perspective, side view, facing direction, ground-contact line, root alignment, colors and watercolor mural style. Do not resize, stretch, squash, recenter, crop tightly or change the camera. No text, labels, numbers, arrows, borders, grid lines, duplicate characters or unrelated objects.

**最后一批不足六帧时：** 只生成实际需要的帧数，不要用重复姿势填满空格；在提示词中说明其余格子保持空白。

---

# 5. 生成后检查与项目落盘路径

## 5.1 目标路径（源图与最终帧分开保存）

**阿墨：**
- Idle：`assets/amo/idle/`
- Walk：`assets/amo/walk/`
- Jump：`assets/amo/jump/`
- Torch：`assets/amo/torch/`
- 新生成的 1024 源图建议先放入对应目录的 `source/` 子目录；切分和归一化后再放入动作目录，避免覆盖旧文件。

**小鹿：**
- 模型图：`assets/chapter01/characters/fawn/model/`
- Idle：`assets/chapter01/characters/fawn/idle/`
- Walk：`assets/chapter01/characters/fawn/walk/`
- Turn：`assets/chapter01/characters/fawn/turn/`
- Follow：`assets/chapter01/characters/fawn/follow/`

**鹿王：**
- 模型图：`assets/chapter01/characters/deer_king/model/`
- Idle：`assets/chapter01/characters/deer_king/idle/`
- Lower head：`assets/chapter01/characters/deer_king/lower_head/`
- Raise head：`assets/chapter01/characters/deer_king/raise_head/`
- Walk：`assets/chapter01/characters/deer_king/walk/`

源图文件建议命名：
- `<character>_<action>_batch_01_source.png`
- `<character>_<action>_batch_02_source.png`
- 标准模型图：`<character>_model_reference.png`

## 5.2 生成验收

每张源图先整体检查，再决定是否切片：

- 实际画布是否为 1024×1024。
- 帧数、阅读顺序和动作阶段是否正确。
- 是否每格只有一个完整、独立的姿势。
- 是否有跨格、重叠、粘连、缺帧、重复帧或主体裁切。
- 角色模型、比例、主体尺度、镜头、朝向和锚点是否稳定。
- 后续批次第一帧是否自然承接上一批最后一帧。
- 鹿王与小鹿是否保持独立模型，未发生角色混用。
- 阿墨是否仍与现有游戏素材一致。

若图像不合格，先重新生成；禁止为了完成任务强行切图。

## 5.3 后处理前的尺寸登记

- 阿墨最终每帧统一为 288×576 px，底部中心锚点 (144, 576)，并兼容游戏显示高度 178 逻辑像素。
- 小鹿与鹿王必须分别依据已确认模型图、动作最大包络、地面接触线和实际游戏显示比例确定各自单帧画布；当前仓库没有可靠尺寸，禁止猜测或套用阿墨尺寸。
- 最终 Sprite Sheet 必须由后处理程序重新组装为严格等尺寸网格；生成源图不直接作为运行时 Sprite Sheet。
- 不覆盖现有正常运行的阿墨旧素材；不自动接入或替换正式资源。所有新资源先独立保存、验收，再另行批准接入。

