# 《龟兹：壁中梦》第一章美术素材提示词与参考资料

- 日期：2026-12-28
- 目标工具：Microsoft Image Creator
- 项目分支：main
- 适用角色：阿墨 Amo、小鹿 Fawn、鹿王 Deer King
- 本文档中的所有图像生成提示词均使用中文，可直接复制到 Microsoft Image Creator。
- 本文件只维护生成提示词与制作规范，不覆盖现有游戏素材、不修改运行时代码。

## 0. 执行顺序与共同硬约束

### 生成顺序

1. **阿墨**：仓库已有正常运行的角色素材，直接以现有阿墨素材作为唯一角色参考，不重新设计标准模型。
2. **小鹿**：仓库目前只有资源目录占位文件，没有可验证的正式模型图。先生成并人工确认“小鹿标准模型图”，确认后才能生成动作。
3. **鹿王**：仓库目前只有资源目录占位文件，没有可验证的正式模型图。先生成并人工确认“鹿王标准模型图”，确认后才能生成动作。
4. 每个动作组独立生成；每张动画源图使用正方形 1024×1024 画布，目标布局为 3 列×2 行，最多六个姿势。
5. 超过六帧的动作必须拆成多张图。后续图必须引用同一标准模型，并引用上一批最后一帧，明确从上一批最后姿势的下一瞬间继续。
6. Image Creator 生成的 3×2 只是布局目标，不保证像素级等分。收到图片后先检查真实格子边界，禁止盲目按 1024÷3 等分切片。

### 所有角色、所有动作通用的强制约束

- 视觉根基：克孜尔石窟龟兹壁画，尤其菱格本生故事的概括造型、装饰性轮廓和矿物色块；媒介为低饱和水彩手绘、颜料叠染、轻微渗化边缘、古老石灰墙/纸面颗粒。
- 色彩使用石青、石绿、灰青、赭石、土红、土黄、灰褐、壁画白等低饱和矿物色。禁止荧光色、鲜艳奇幻渐变、强烈金色外发光、现代 3D、日漫、Q 版、玩具感。
- 同一角色所有动作组必须锁定同一模型、身体比例、主体基准尺度、镜头、视角、透视、朝向规则和锚点；只改变动作所需关节姿态。
- 每格只出现一个完整角色姿势；不得有动作残影、重复角色、文字、数字、箭头、标题、装饰边框或场景物件。
- 角色及角、耳、尾、飘带、火炬等附属物必须完整留在格内，不得跨格、重叠、越界或裁切。
- 不允许逐帧自动缩放、拉伸、压扁、紧裁、重新居中或按可见范围自动适配。允许自然姿态变化，不允许整体角色尺寸和定位跳变。
- 生成背景应统一、简洁，优先纯色或低干扰浅色背景，便于后期抠图；最终游戏资源须单独校正为透明 PNG。
- 不要让模型在源图上绘制网格线或边框。格子靠清晰留白分隔。
- 提示词中的“六格”是视觉目标。若格数、顺序、边界或主体完整性不合格，必须重新生成，不得强行切图。

### 每次动画生成都必须遵守的统一提示语

以下内容应附加到每个角色的动作提示词末尾；如果某个动作提示词已经完整表达相同要求，也不能删掉关键约束：

> 本角色必须以已经确认的标准模型/参考素材为唯一造型依据。该角色所有动作组、所有动画帧必须共用完全相同的单帧画布宽高、主体基准尺度、身体比例、相机视角、透视、朝向、根节点和定位锚点。严禁逐帧或逐动作组自动缩放、拉伸、压扁、紧裁、重新居中或按外接框自动适配。动作只改变关节姿态和动作所需附属物；道具、火焰、飘带、尾巴、鹿角及特效不得参与主体缩放。必须保证同动作相邻帧及不同动作组切换时主体视觉尺度和定位连续，不出现忽大忽小、忽高忽低或突然跳位。每格只放一个完整姿势，主体和附属物均不得越界或裁切。若生成结果不满足，必须重新生成或先校正素材，不得直接交付或接入游戏。

---

# 1. 阿墨 Amo

## 1.1 已有模型与基准

阿墨已有正常游戏素材，必须以仓库现有素材作为唯一角色身份和造型依据：

- 参考素材目录：[assets/Art/Characters/Amo/](https://github.com/DXT00/guici/tree/main/assets/Art/Characters/Amo)
- 现有动作：idle 6 帧、walk 8 帧、jump 6 帧、torch 6 帧。
- 现有游戏绘制逻辑：可见人物高度统一为 178 个逻辑像素，以玩家脚底为绘制锚点。
- 新制作资源目标单帧画布：288×576 px；每格底部中心锚点 (144, 576)。
- 重要：288×576 是后处理目标格子，不是要求 Image Creator 在 1024×1024 源图中精确生成该像素尺寸。源图切分后，才统一归一化到该规格。
- 角色外观：严格侧身横版；青绿色自然盘发；酒红色传统长裙；轻盈飘带；手持古朴火炬。不得改脸型、发型、服装、比例或火炬造型。

**参考图使用方法：** 在 Microsoft Image Creator 中上传/引用仓库当前正常版阿墨动作帧作为参考图，优先选用 idle 中清晰完整的一帧；需要核对火炬、裙摆和飘带时，再附加 torch/walk 参考帧。所有动作批次都使用同一组参考图。

## 1.2 阿墨通用角色锁定提示词

每个阿墨动作提示词前都应附带：

**中文提示词：**

请严格以我上传的游戏现有阿墨角色素材作为唯一且权威的角色造型参考。必须保留她已经确定的全部外观特征：一位身形娇小的古代龟兹少女，严格侧身视角，青绿色自然盘发，酒红色传统长裙，轻盈飘带，以及造型与现有素材完全一致的手持火炬。严格保持原有侧脸轮廓、发型外形、服装结构、身体比例、色彩、火炬造型和角色整体视觉尺寸，不得重新设计。她是横版 2D 游戏角色，不是人物肖像插画。整体采用克孜尔石窟龟兹壁画视觉语言，以低饱和矿物颜料和克制的水彩叠染表现。

## 1.3 Idle 待机（6 帧，1 张）

**提示词版本：** v2.0（头部稳定、轻微呼吸）
**素材保存路径：**
- 原始生成图：[assets/amo/idle/source/](https://github.com/DXT00/guici/tree/main/assets/amo/idle/source)（建议文件名：`amo_idle_batch_01_source.png`）
- 最终帧目录：[assets/Art/Characters/Amo/idle/](https://github.com/DXT00/guici/tree/main/assets/Art/Characters/Amo/idle)
- 最终 Sprite Sheet：6 帧，每帧 288×576 px，合计 1728×576 px。

**参考素材：**
- [阿墨现有中性待机帧 00](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/idle/amo_idle_00.png)
- 必须同时使用现有阿墨素材锁定脸型、盘发、酒红长裙、飘带、火炬和侧身比例。

**动作顺序：**
1. 中性站姿，头部水平，视线稳定，双脚落地，火炬保持原位。
2. 极轻微吸气，只改变上胸部与肩部约 1–2%。
3. 呼吸达到极轻微幅度，飘带缓慢跟随。
4. 轻柔呼气，上胸部回到中性位置。
5. 身体恢复中性姿态，飘带缓慢收势。
6. 完全回到第 1 帧姿势，确保循环闭合。

**Microsoft Image Creator 提示词（完整可复制）：**

```text
Create a six-frame 2D idle animation for the exact same Amo character in the supplied reference. Preserve her face, teal hair bun, burgundy dress, ribbons, upright torch, strict side profile facing right, watercolor Kucha mural style and established proportions. Use the supplied neutral idle frame as the authoritative pose reference.

OUTPUT: one square 1024×1024 image, EXACTLY 3 columns × 2 rows, six equal cells. Frames 1–3 on the top row, left to right; frames 4–6 on the bottom row, left to right. One complete full-body pose per cell. No gaps, borders, labels or text.

This is an almost motionless idle loop. Keep the head, face, gaze, neck, hair bun, arms, hands, torch handle, torch height, legs and feet fixed in every frame. Keep the head level and pixel-stable; do not nod, tilt, turn or look around.

1 top-left: exact neutral standing pose, both feet planted.
2 top-middle: tiny inhale, upper chest expands only 1–2%.
3 top-right: barely visible breath hold; ribbons drift gently.
4 bottom-left: soft exhale; upper torso eases toward neutral.
5 bottom-middle: torso returns to neutral; ribbons settle.
6 bottom-right: match frame 1 exactly for a seamless loop.

Only a 1–2% upper-torso breathing change and tiny slow ribbon-tip movement are allowed. Keep the same model, scale, camera, perspective, facing and composition. Feet share one ground baseline. Never resize, stretch, crop, recenter or shift the whole character. Keep the torch upright and unchanged.

Negative: no head movement, no gaze change, no neck movement, no arm movement, no torch movement, no steps, no body sway, no skirt swish, no dramatic ribbon motion, no camera change, no redesign, no extra objects, no text or watermark.
```

**生成与验收：**
- 输出：尚未生成。
- 检查重点：头部、视线、颈部、手臂、火炬和脚底必须稳定；只允许极轻微呼吸与飘带尖端变化。
- 最终帧：待生成；不得覆盖现有正常素材。切片后统一为 288×576 px，并检查第 6 帧与第 1 帧无缝衔接。

## 1.4 Walk 行走（8 帧，2 张：6 + 2）

**素材保存路径：**
- 第一批 1—6 帧原始图：[assets/amo/walk/source/](https://github.com/DXT00/guici/tree/main/assets/amo/walk/source)（文件名：`amo_walk_batch_01_source.png`）
- 第二批 7—8 帧原始图：[assets/amo/walk/source/](https://github.com/DXT00/guici/tree/main/assets/amo/walk/source)（文件名：`amo_walk_batch_02_source.png`）
- 校正、切片后的最终帧：[assets/amo/walk/](https://github.com/DXT00/guici/tree/main/assets/amo/walk)
- 建议最终帧命名：`amo_walk_01.png` 至 `amo_walk_08.png`


**第一批 1—6 帧动作顺序：**
1. 前侧脚开始向前迈出，另一只脚支撑身体。
2. 前脚落地，身体轻微下沉。
3. 重心越过前脚，后脚脚跟开始离地。
4. 后腿向前摆动，手臂自然反向摆动。
5. 摆动脚经过支撑脚，身体自然略微抬起。
6. 进入下一步迈出前的过渡姿势。

**中文提示词——行走第一批（第 1—6 帧）：**

生成一张正方形 1024×1024 的动画姿势图，恰好包含同一个阿墨连续行走的 6 个姿势，采用 3 列×2 行布局，按从左到右、先上行后下行的顺序阅读。只能使用我上传的现有阿墨素材作为角色模型参考。表现自然、轻柔的严格侧视行走循环：1. 前侧脚开始向前迈出，后侧脚支撑身体；2. 前脚落地，身体轻微下沉；3. 重心平稳转移到前脚，后脚脚跟抬起；4. 后腿向前摆动，手臂轻微反向摆动；5. 摆动脚经过支撑脚，身体自然抬起；6. 进入下一步迈出前的过渡姿势。脚掌接地和重心转移必须符合自然步态；角色根节点在各格之间保持一致，不得在格子内无故漂移。火炬必须被稳定握住，并随手臂自然运动；飘带轻柔摆动，但不得改变身体主体尺寸。严格保持原有模型、侧脸、头发、裙装、火炬、颜色、身体比例、侧视相机、透视和角色大小。每格都是一个完整且独立的姿势。禁止肢体重复、残影、文字、标签、场景、网格线和边框。

**第二批第 7—8 帧动作顺序：**
7. 承接第 6 帧，继续完成摆动腿落地和重心转移。
8. 完成步态，形成可与第一批第 1 帧自然衔接的循环过渡姿势。

**中文提示词——行走第二批（第 7—8 帧，承接续帧）：**

这是同一阿墨行走循环的后续帧，必须紧接上一张行走图的第 6 帧。请同时使用同一张阿墨标准参考图和上一张图的最后一帧作为参考。生成一张正方形 1024×1024 图片，只包含 2 个新的连续姿势，放在 3 列×2 行布局的前两个格子中，其余四格保持干净空白。第 7 帧必须从上一批最后姿势的身体姿态、重心和腿部运动阶段继续，完成摆动腿自然落地和重心转移；第 8 帧完成这一步行走，并回到能够与第一批第 1 帧自然衔接的循环姿势。不能重新开始动作，不能倒退或重复上一批姿势。严格保持角色身份、身体比例、视觉尺寸、侧视角、相机、透视、朝向、火炬、服装和飘带设计完全一致。脚底接地状态和根节点位置必须连续稳定。禁止额外姿势、重复角色、文字、标签、场景、边框和网格线。

## 1.5 Jump 跳跃（6 帧，1 张）

**素材保存路径：**
- 1024×1024 原始生成图：[assets/amo/jump/source/](https://github.com/DXT00/guici/tree/main/assets/amo/jump/source)（文件名：`amo_jump_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/amo/jump/](https://github.com/DXT00/guici/tree/main/assets/amo/jump)
- 建议最终帧命名：`amo_jump_01.png` 至 `amo_jump_06.png`


**动作顺序：**
1. 起跳前屈膝蓄力。
2. 双脚蹬地离开地面。
3. 身体上升，裙摆和飘带向后上方轻扬。
4. 到达最高点，身体短暂舒展。
5. 身体下降，腿部准备落地。
6. 双脚落地并缓冲，回到稳定站姿。

**中文提示词：**

生成一张正方形 1024×1024 的阿墨跳跃动画图，采用 3 列×2 行布局，恰好包含 6 个连续姿势，按先上行后下行、每行从左到右的顺序排列。严格使用我上传的现有阿墨素材作为角色参考，表现一次完整、幅度适中的横版平台游戏跳跃：1. 起跳前轻微屈膝蓄力，双脚仍接触地面；2. 双脚蹬地，刚刚离开地面；3. 身体自然向上运动，形成适度的空中姿态；4. 到达最高点，身体短暂舒展并保持平衡；5. 身体下降，双腿准备落地；6. 双脚接触地面，身体轻微缓冲并回到稳定站姿。跳跃时角色可以在各自格子内部自然上下移动，以表达动作，但绝不能整体缩放或无规律平移。始终保持严格侧视角、相机、身体比例、侧脸、青绿色盘发、酒红色长裙、飘带和火炬完全一致。裙摆和飘带随动作自然摆动，但不得改变人物身体主体尺寸。每格必须完整显示全身，头顶和火炬周围留出足够空间。禁止重复肢体、动作残影、文字、标签、场景、边框和网格线。

## 1.6 Land 落地（6 帧，1 张）

**提示词版本：** v2.1（按 Microsoft Image Creator 拦截反馈精简）
**素材保存路径：**
- 原始生成图：[assets/amo/land/source/](https://github.com/DXT00/guici/tree/main/assets/amo/land/source)（建议文件名：`amo_land_batch_01_source.png`）
- 最终帧目录：[assets/amo/land/](https://github.com/DXT00/guici/tree/main/assets/amo/land)
- 最终 Sprite Sheet：6 帧，每帧 288×576 px，合计 1728×576 px。

**参考素材：**
- [阿墨 Jump 第 05 帧](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/jump/amo_jump_05.png)
- [阿墨中性 Idle 第 00 帧](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/idle/amo_idle_00.png)
- Jump 参考帧用于锁定角色身份与跳跃衔接，Idle 参考帧用于锁定最终站姿。

**动作顺序：**
1. 双脚接触地面，膝部微弯。
2. 膝部和髋部继续轻微弯曲，吸收冲击。
3. 到达最低、平衡的缓冲姿势。
4. 双腿开始伸展，躯干平稳回升。
5. 接近直立，裙摆与飘带轻柔收势。
6. 回到 Idle 第 00 帧的稳定站姿。

**Microsoft Image Creator 提示词（完整可复制）：**

```text
Create a six-frame 2D LAND animation for the exact same Amo character in the reference images. Preserve her face, teal hair bun, burgundy dress, ribbons, torch, side profile facing right, watercolor Kucha mural style and established proportions. Use jump frame 05 for character identity and idle frame 00 for the final standing pose.

MANDATORY GRID: One square 1024×1024 image, EXACTLY 3 COLUMNS × 2 ROWS, six equal portrait cells (about 341×512 px each). Frames 1–3 on the top row, left to right; frames 4–6 on the bottom row, left to right. One full-body pose per cell. No gaps, borders, labels or text. Do not use 1×6, 6×1 or any other layout.

ACTION: one gentle landing, played once:
1 top-left: feet touch ground, knees slightly bent.
2 top-middle: knees and hips bend further to absorb impact.
3 top-right: lowest, balanced compression; no deep crouch.
4 bottom-left: legs begin extending; torso rises.
5 bottom-middle: nearly upright; ribbons and dress settle subtly.
6 bottom-right: match idle frame 00 exactly; stable standing pose.

Keep the same model, scale, camera, perspective and facing in every cell. Feet share one ground baseline and fixed bottom-center anchor. Never resize, stretch, crop, recenter or shift the whole character. Only natural joint poses may change. Head follows the torso subtly; no independent nod. Keep the torch securely held and nearly upright.

Negative: no extra characters, duplicate poses, motion trails, foot sliding, steps, second jump, exaggerated bounce, head tilt, gaze change, torch swing, costume redesign, scale changes, camera changes, irregular grid, text or watermark.
```

**生成与验收：**
- 输出：尚未生成。
- 检查重点：必须确实为 3 列×2 行；先核对真实格子边界再切片，不要盲目等分。Jump 末帧→Land 第 1 帧、Land 第 6 帧→Idle 第 00 帧都要检查脚底基线、主体尺度、根节点和火炬位置。
- 最终 Sprite Sheet：待生成；不得覆盖现有 Jump/Idle 素材，验收通过后再接入游戏。

## 1.7 Torch 火炬互动（6 帧，1 张）

**素材保存路径：**
- 1024×1024 原始生成图：[assets/amo/torch/source/](https://github.com/DXT00/guici/tree/main/assets/amo/torch/source)（文件名：`amo_torch_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/amo/torch/](https://github.com/DXT00/guici/tree/main/assets/amo/torch)
- 建议最终帧命名：`amo_torch_01.png` 至 `amo_torch_06.png`


**动作顺序：**
1. 稳定站立，火炬自然持握。
2. 手臂开始抬起。
3. 火炬抬至胸肩之间。
4. 火炬举至互动高度，姿态庄重。
5. 停留片刻，火焰轻微摆动。
6. 手臂开始回落，过渡到自然持握姿态。

**中文提示词：**

生成一张正方形 1024×1024 的动画图，采用 3 列×2 行布局，恰好包含同一个阿墨进行火炬互动动作的 6 个连续姿势。动作依次为：1. 自然站立并握住火炬；2. 持火炬的手臂开始抬起；3. 火炬抬升至胸口与肩部之间；4. 平静、稳定地将火炬举至互动高度；5. 保持举起姿势短暂停留；6. 手臂开始下降，准备回到原本的持炬姿势。火焰必须小而克制，使用低饱和赭黄和水彩晕染效果，不能出现巨大光效。严格保持现有阿墨模型、侧脸、头发、裙装、飘带、火炬结构、身体比例、主体视觉尺寸、侧视相机和脚底锚点。火炬与火焰必须完整留在每格内，不能作为人物主体缩放的依据。每格只能有一个完整姿势。禁止额外角色、文字、标签、场景、边框和网格线。

---

# 2. 小鹿 Fawn

## 2.1 仓库状态与建模原则

当前已存在标准模型参考图 `fawn_model_reference.png`，但尚无可验证的正式动画帧：

- 标准模型：[assets/chapter01/characters/fawn/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/model)
- 待机：[assets/chapter01/characters/fawn/idle/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/idle)
- 行走：[assets/chapter01/characters/fawn/walk/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/walk)
- 转头：[assets/chapter01/characters/fawn/turn/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/turn)
- 跟随：[assets/chapter01/characters/fawn/follow/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/follow)

先检查并确认仓库中已有的 [fawn_model_reference.png](https://github.com/DXT00/guici/blob/main/assets/chapter01/characters/fawn/model/fawn_model_reference.png)。如果该图经人工验收符合角色基准，就直接作为后续所有动作的唯一参考；若不合格，再重新制作标准模型图。小鹿在第一章阶段 5 及之后出现，不得在阶段 4 碎片收集阶段提前出现。

## 2.2 小鹿标准模型图提示词（必须先生成、确认）

**素材保存路径：**
- 标准模型参考图：[assets/chapter01/characters/fawn/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/model)（当前文件：[fawn_model_reference.png](https://github.com/DXT00/guici/blob/main/assets/chapter01/characters/fawn/model/fawn_model_reference.png)，已存在，待视觉验收）
- 后续所有小鹿动作均以此文件作为唯一模型参考；确认前不得生成正式动作帧。


**中文提示词：**

为一款以克孜尔石窟和龟兹佛教壁画为美术根基的横版 2D 探索游戏，设计一只精致、自然的小鹿角色标准模型设定图。小鹿是一只年幼、纤细、温和的鹿，具有可信的幼鹿身体结构：四肢纤细但稳定，头部大小适中，耳朵柔和而略长，尾巴短小自然，躯干紧凑，并带有细微的幼年特征。不要长角；如果确实需要，只允许出现极小且不明显的自然角芽。必须一眼看出它是一只年幼的小鹿，而不是缩小版成年鹿王。神态谨慎、善良、好奇而平静，不夸张，不做玩具感造型。使用克制的土赭色、低饱和暖棕色、灰米色和柔和灰褐色矿物颜料，以细腻水彩叠染和古老壁画表面肌理表现。角色轮廓必须在较小的游戏显示尺寸下仍然清晰。请展示同一只小鹿的正面三分之四视图、严格侧视图和背面三分之四视图，三个角度必须具有完全一致的身体比例、毛色和斑纹。采用自然站立姿势，四只蹄子落在同一条清晰的地面接触基准线上。背景简洁安静。这是一张角色设计参考图，不是动画精灵图。不要文字、标签、装饰边框、环境场景、卡通风、Q 版、日漫、光亮 3D 或鲜艳奇幻色彩。

**确认后记录：** 模型图路径、身体主色/斑纹、头身比例、耳长、腿长、尾巴形状、侧视朝向、地面接触线、最大动作包络。未确认前不要猜最终画布宽高和游戏显示缩放。

## 2.3 小鹿通用模型锁定提示词

每个小鹿动作提示词前都应附带：

**中文提示词：**

请严格使用已确认并上传的“小鹿标准模型设定图”作为唯一角色身份参考。必须保持同一只小鹿的幼鹿身体结构、头身比例、口鼻形状、眼睛位置、耳朵形状和长度、毛色及斑纹、四肢比例、蹄子大小、尾巴形状和整体轮廓完全一致。小鹿在每一格、每一个动作组中的视觉尺寸必须完全相同。不得重新设计，不得让小鹿变成成年鹿，不得擅自增加鹿角、改变斑纹或改变身体比例。

## 2.4 Idle 待机（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/fawn/idle/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/idle/source)（文件名：`fawn_idle_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/fawn/idle/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/idle)
- 建议最终帧命名：`fawn_idle_01.png` 至 `fawn_idle_06.png`


**动作顺序：**
1. 四蹄平稳站立，耳朵自然竖起。
2. 轻微呼吸，胸腹有极小幅起伏。
3. 一只耳朵轻轻转向声音来源。
4. 头部小幅侧倾，表现谨慎观察。
5. 头部恢复，尾巴轻微摆动。
6. 回到初始安静姿态，可自然循环。

**中文提示词：**

生成一张正方形 1024×1024 的小鹿待机动画图，采用 3 列×2 行布局，恰好包含 6 个轻微的待机姿势。严格使用已确认的小鹿标准模型设定图作为唯一角色参考。动作依次为：1. 四只蹄子平稳落地、耳朵警觉竖起的自然站姿；2. 胸口和腹部出现非常轻微的呼吸起伏；3. 一只耳朵轻轻转向远处的声音；4. 头部谨慎地小幅侧倾；5. 头部恢复，短尾巴轻轻摆动；6. 回到平静自然的站姿，适合无缝循环。所有帧必须保持相同的四蹄地面接触基准线、身体中心、头身比例、腿长、耳长、毛色斑纹、相机、严格侧视角、透视和视觉尺寸。不得行走，不得发生根节点平移。每格完整显示小鹿全身，包括耳朵和尾巴。背景简洁安静，不要文字、标签、数字、场景、边框或网格线。

## 2.5 Walk 行走（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/fawn/walk/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/walk/source)（文件名：`fawn_walk_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/fawn/walk/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/walk)
- 建议最终帧命名：`fawn_walk_01.png` 至 `fawn_walk_06.png`


**动作顺序：**
1. 一侧前腿开始向前迈出。
2. 前蹄落地，身体重心前移。
3. 后腿跟进，身体轻微起伏。
4. 对侧前腿迈出。
5. 对侧后腿跟进，步态自然。
6. 回到可循环的步态衔接姿势。

**中文提示词：**

生成一张正方形 1024×1024 的小鹿行走动画图，采用 3 列×2 行布局，恰好包含 6 个连续步行动作姿势。严格使用已确认的小鹿标准模型作为唯一参考。表现温和、谨慎的四足行走：1. 一只前腿向前迈出，对侧后腿支撑身体；2. 前蹄落地，身体重心开始转移；3. 后腿跟进，身体自然轻微抬起；4. 对侧前腿向前迈出；5. 对侧后腿跟进；6. 回到能够自然衔接第 1 帧的过渡姿势。小鹿在精灵图各格中原地完成步态，不要让根节点逐格漂移，也不能改变整体尺寸或身体比例。严格保持幼鹿身体结构、毛色斑纹、耳朵、尾巴、头部比例和侧视角。四只蹄子必须遵循一致的地面接触基准线。禁止奔跑、跳跃、夸张弹跳、多余腿部、动作残影、文字、标签、场景、边框和网格线。

## 2.6 Turn 转头/回望（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/fawn/turn/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/turn/source)（文件名：`fawn_turn_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/fawn/turn/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/turn)
- 建议最终帧命名：`fawn_turn_01.png` 至 `fawn_turn_06.png`


**动作顺序：**
1. 侧身朝前，身体保持稳定。
2. 耳朵先转向后方。
3. 头部缓慢向镜头/后方转动。
4. 头部转至回望角度，身体仍以侧身为主。
5. 视线停留片刻，耳朵轻动。
6. 头部平稳转回原侧向姿态。

**中文提示词：**

生成一张正方形 1024×1024 的小鹿转头回望动画图，采用 3 列×2 行布局，恰好包含 6 个连续姿势。动作依次为：1. 保持自然的侧身朝向；2. 耳朵先转向后方；3. 头部开始缓慢向观察者/后方转动；4. 头部转到清晰但符合解剖结构的三分之四回望角度，躯干和四条腿仍基本保持侧身站姿；5. 短暂停留观察，耳朵轻微活动；6. 头部平稳转回最初的侧向姿态。四只蹄子始终落在相同的地面接触基准线上。除自然平衡所需外，不要转动或平移整个身体。严格保持已确认模型、毛色斑纹、身体比例、耳朵、尾巴、视觉尺寸、相机和水彩壁画风格。禁止文字、标签、其他动物、场景、边框和网格线。

## 2.7 Follow 跟随（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/fawn/follow/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/follow/source)（文件名：`fawn_follow_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/fawn/follow/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/follow)
- 建议最终帧命名：`fawn_follow_01.png` 至 `fawn_follow_06.png`


**动作顺序：**
1. 小鹿注意到阿墨，身体朝向前方。
2. 轻轻抬头确认阿墨的位置。
3. 开始迈步跟上，步幅小而谨慎。
4. 连续走两步，耳朵保持注意状态。
5. 稍微加快但不奔跑，保持与阿墨同行的温和节奏。
6. 稳定跟随姿态，可衔接下一轮跟随循环。

**中文提示词：**

生成一张正方形 1024×1024 的小鹿跟随动作动画图，采用 3 列×2 行布局，恰好包含同一只小鹿的 6 个连续姿势。跟随行为应表现安静的陪伴关系，而不是追逐。动作依次为：1. 小鹿注意到前方的旅人，转向她所在的方向；2. 轻轻抬头，确认前进方向；3. 谨慎地向前迈出一小步；4. 继续迈出第二个温和的步伐；5. 步幅略微加大，但仍然平静地靠近同行；6. 进入稳定跟随行走的过渡姿势。小鹿的根节点运动必须连贯，不能改变视觉尺寸或身体比例。严格保持已确认模型、毛色斑纹、头部、耳朵、尾巴、腿部结构和侧视相机。四蹄接地和身体平衡必须自然可信。禁止奔跑、跳跃、卡通式夸张动作、其他动物、文字、标签、场景、边框和网格线。

---

# 3. 鹿王 Deer King

## 3.1 仓库状态与建模原则

现有目录（目前只有 `.gitkeep`，没有可验证模型图或动画帧）：

- 标准模型：[assets/chapter01/characters/deer_king/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/model)
- 待机：[assets/chapter01/characters/deer_king/idle/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/idle)
- 低头：[assets/chapter01/characters/deer_king/lower_head/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/lower_head)
- 抬头：[assets/chapter01/characters/deer_king/raise_head/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/raise_head)
- 行走：[assets/chapter01/characters/deer_king/walk/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/walk)

鹿王在第一章阶段 6 出现。角色气质必须庄重、安静、具有精神性；神圣感来自姿态、轮廓、构图和克制的矿物色彩，不依赖全身强发光。鹿王与小鹿必须是两个明显不同的角色模型，不得复用小鹿模型后简单放大或加角。

## 3.2 鹿王标准模型图提示词（必须先生成、确认）

**素材保存路径：**
- 标准模型参考图：[assets/chapter01/characters/deer_king/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/model)（文件名：`deer_king_model_reference.png`）
- 后续所有鹿王动作均以此文件作为唯一模型参考；确认前不得生成正式动作帧。


**中文提示词：**

为一款以克孜尔石窟和龟兹佛教壁画为视觉根基的横版 2D 探索游戏，设计一只庄重、优雅的成年鹿王标准角色模型设定图。鹿王是一只成熟、优雅的雄鹿，具有可信的成年鹿身体结构：修长优美的颈部，平静而有神的眼睛，强健但不笨重的躯干，稳定的四条腿，精致的分趾蹄，以及自然分叉、结构清晰、左右平衡的鹿角。鹿角必须优雅且符合真实鹿类生长形态，不得设计成夸张的奇幻巨角。毛色采用克制的浅赭色、低饱和土金色颜料、暖灰褐色阴影和细微的米白色提亮；所谓金色必须像历经岁月的矿物颜料，绝不能呈现为金属、光亮材质或自发光效果。鹿王给人的感觉应是慈悲、智慧、安宁和守护，而不是具有攻击性的 Boss 怪物。采用克孜尔/龟兹佛教壁画视觉语言、装饰性轮廓节奏、低饱和矿物颜料、水彩层叠和古老墙面肌理。展示同一只鹿王的正面三分之四视图、严格侧视图和背面三分之四视图，三个视图中的鹿角形状、身体比例和毛色必须完全一致。采用庄重自然的站立姿势，四只蹄子落在同一条清晰的地面接触基准线上。背景简洁安静。这是一张角色设计参考图，不是动画精灵图。不要文字、标签、场景、装饰边框、战斗姿势、盔甲、首饰、现代奇幻特效、霓虹色、日漫、Q 版或光亮 3D。

**确认后记录：** 模型图路径、鹿角分叉形状、躯干长度/高度、颈部角度、腿长、蹄形、尾巴、毛色层次、侧视朝向、地面接触线、最大动作包络。未确认前不要猜最终画布宽高和游戏显示缩放。

## 3.3 鹿王通用模型锁定提示词

每个鹿王动作提示词前都应附带：

**中文提示词：**

请严格使用已经确认的“鹿王标准模型设定图”作为唯一角色身份参考。必须保持同一只成年雄鹿的身份、鹿角分叉形状和跨度、头部形状、口鼻、眼睛位置、颈部长度、躯干比例、腿长、蹄子形状、尾巴、毛色颜料层次和整体轮廓完全一致。鹿王在每一帧、每一个动作组中的视觉尺寸必须完全相同。鹿角只能随头骨和头部自然运动，不得改变鹿角的尺寸、分叉形状或结构。这是一只平静、慈悲的鹿王，不是具有攻击性的奇幻怪兽。

## 3.4 Idle 待机（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/deer_king/idle/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/idle/source)（文件名：`deer_king_idle_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/deer_king/idle/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/idle)
- 建议最终帧命名：`deer_king_idle_01.png` 至 `deer_king_idle_06.png`


**动作顺序：**
1. 四蹄稳定站立，头颈自然抬起。
2. 轻微呼吸，胸腹自然起伏。
3. 耳朵轻微转动，保持安静观察。
4. 头颈极轻微调整，鹿角整体随头部自然运动。
5. 身体重心细微变化，但四蹄保持合理承重。
6. 回到庄重稳定的初始姿态，可自然循环。

**中文提示词：**

生成一张正方形 1024×1024 的鹿王待机动画图，采用 3 列×2 行布局，恰好包含 6 个轻微连续的待机姿势。严格使用已确认的鹿王标准模型设定图作为唯一身份参考。动作依次为：1. 头颈自然抬起、庄重安静地站立；2. 胸部和身体侧腹出现轻微呼吸起伏；3. 一只耳朵轻轻转动，表现倾听；4. 头颈进行非常细微的自然调整，鹿角作为头骨的一部分整体随头部运动；5. 身体重心出现轻微且可信的调整，四只蹄子仍保持稳定承重；6. 回到相同的平静站姿，适合无缝循环。严格保持鹿角分叉形状、头部、颈部、躯干、四肢、蹄子、尾巴、毛色和视觉尺寸完全一致。鹿王必须庄严、安静、慈悲。不要使用戏剧性发光；精神性来自轮廓、姿态和克制的水彩矿物颜料。四蹄地面接触线、相机、严格侧视角、透视和根节点位置必须一致。禁止文字、标签、场景、边框和网格线。

## 3.5 Lower Head 低头（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/deer_king/lower_head/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/lower_head/source)（文件名：`deer_king_lower_head_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/deer_king/lower_head/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/lower_head)
- 建议最终帧命名：`deer_king_lower_head_01.png` 至 `deer_king_lower_head_06.png`


**动作顺序：**
1. 鹿王保持初始庄重站姿。
2. 头颈开始缓慢向下。
3. 颈部自然弯曲，鹿角随头部整体运动。
4. 头部降至温和、谦和的低头姿态。
5. 短暂停留，四蹄和躯干保持稳定。
6. 轻微回升，形成可衔接后续抬头动作的过渡姿势。

**中文提示词：**

生成一张正方形 1024×1024 的鹿王低头动画图，采用 3 列×2 行布局，恰好包含 6 个连续姿势。严格使用已确认的鹿王标准模型作为唯一角色参考，表现一次缓慢、温和的低头动作。姿势依次为：1. 保持原本庄重的站立姿势；2. 头部开始轻微向下；3. 修长的颈部自然弯曲；4. 头部下降至平静、谦和的低头位置；5. 短暂停留；6. 开始轻微抬头，形成能够自然衔接独立“抬头”动作的过渡姿势。鹿角必须作为头骨的一部分整体运动，分叉形状和尺寸完全不变。躯干、髋部和四只蹄子保持稳定，只允许自然的颈部/头部运动和极小幅度的平衡调整。严格保持角色模型、主体尺寸、身体比例、侧视相机、地面接触基准线和低饱和矿物水彩风格。禁止跪地、头部触地、鹿角变形、文字、标签、场景、边框和网格线。

## 3.6 Raise Head 抬头（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/deer_king/raise_head/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/raise_head/source)（文件名：`deer_king_raise_head_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/deer_king/raise_head/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/raise_head)
- 建议最终帧命名：`deer_king_raise_head_01.png` 至 `deer_king_raise_head_06.png`


**动作顺序：**
1. 从低头结束姿势开始。
2. 头部缓慢抬起。
3. 颈部逐渐舒展。
4. 鹿角随头部自然抬升。
5. 恢复庄重、平静的高头姿态。
6. 稳定停留，衔接待机姿态。

**中文提示词：**

生成一张正方形 1024×1024 的鹿王抬头动画图，采用 3 列×2 行布局，恰好包含 6 个连续姿势。动作必须从“低头”动作结束时的姿势开始。请同时使用已确认的鹿王标准模型设定图，以及低头动作序列的最后一帧作为参考。姿势依次为：1. 从低头结束姿势开始；2. 口鼻和头部略微抬起；3. 颈部逐渐舒展；4. 鹿角随头骨自然抬升；5. 恢复庄重、平静的自然抬头高度；6. 稳定下来，进入可衔接待机的姿势。这必须是低头动作的自然反向延续，不能重新设计角色或姿势。严格保持鹿角分叉形状、身体比例、主体尺寸、相机、透视、地面基准线、毛色和整体轮廓完全一致。禁止身体缩放、蹄子滑动、戏剧性光效、文字、标签、场景、边框和网格线。

## 3.7 Walk 行走（6 帧，1 张）

**素材保存路径：**
- 原始生成图：[assets/chapter01/characters/deer_king/walk/source/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/walk/source)（文件名：`deer_king_walk_batch_01_source.png`）
- 校正、切片后的最终帧：[assets/chapter01/characters/deer_king/walk/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/walk)
- 建议最终帧命名：`deer_king_walk_01.png` 至 `deer_king_walk_06.png`


**动作顺序：**
1. 一侧前腿缓慢迈出。
2. 前蹄落地，身体重心平稳前移。
3. 后腿跟进，躯干轻微起伏。
4. 对侧前腿迈出。
5. 对侧后腿跟进，鹿角随头颈自然稳定。
6. 回到可循环的缓步姿势。

**中文提示词：**

生成一张正方形 1024×1024 的鹿王行走动画图，采用 3 列×2 行布局，恰好包含 6 个连续姿势。严格使用已确认的成年鹿王标准模型作为唯一参考，表现缓慢、庄重的四足行走。姿势依次为：1. 一侧前腿轻柔向前迈出，其他腿自然支撑身体；2. 前蹄落地；3. 重心平稳转移，后腿开始跟进；4. 对侧前腿向前迈出；5. 对侧后腿跟进，躯干自然轻微起伏；6. 回到能够平滑衔接第 1 帧的过渡姿势。这是平静、庄严的缓步，不是奔跑或冲锋。严格保持鹿角分叉形状、成年雄鹿身体结构、头部、颈部、躯干、四肢、蹄子、尾巴、毛色和视觉尺寸完全一致。鹿角必须完整留在每格内并保留安全边距。蹄子必须遵循一致的地面接触基准线，身体不得逐格漂移或缩放。严格侧视角，相机和透视保持一致。禁止攻击性姿势、冲锋动作、动作残影、文字、标签、场景、边框和网格线。

---

# 4. Microsoft Image Creator 通用续批规则

任何动作超过六帧时，后续批次都使用以下中文结构，并结合具体动作重新写明每个姿势，不能只复制模板。

**中文续批提示词模板：**

这是同一角色、同一个连续动作序列的下一批动画帧，必须紧接上一张图的最后一个姿势。请同时使用已经确认的角色标准模型图，以及上一批动画图的最后一帧作为参考。必须从上一批最后一帧的准确身体姿态、重心分布、四肢运动阶段和朝向继续，不能重置动作，不能重复上一批已经出现的姿势。生成一张正方形 1024×1024 图片，目标布局为 3 列×2 行，最多包含 6 个新的连续姿势，先从左到右排列第一行，再排列第二行。具体动作依次为：【在这里写明本批每一帧的动作】。严格保持同一角色身份、身体比例、视觉尺寸、相机、透视、侧视角、朝向、地面接触线、根节点位置、颜色和水彩壁画风格。禁止缩放、拉伸、压扁、重新居中、紧裁或改变相机。禁止文字、标签、数字、箭头、边框、网格线、重复角色和无关物体。

**最后一批不足六帧时：** 只生成实际需要的帧数，不要用重复姿势填满空格；在提示词中明确说明其余格子保持空白。

---

# 5. 生成后检查与项目落盘路径

## 5.1 目标路径（源图与最终帧分开保存）

**阿墨：**
- Idle：[assets/amo/idle/](https://github.com/DXT00/guici/tree/main/assets/amo/idle)
- Walk：[assets/amo/walk/](https://github.com/DXT00/guici/tree/main/assets/amo/walk)
- Jump：[assets/amo/jump/](https://github.com/DXT00/guici/tree/main/assets/amo/jump)
- Torch：[assets/amo/torch/](https://github.com/DXT00/guici/tree/main/assets/amo/torch)
- 新生成的 1024 源图建议先放入对应目录的 `source/` 子目录；切分和归一化后再放入动作目录，避免覆盖旧文件。

**小鹿：**
- 模型图：[assets/chapter01/characters/fawn/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/model)
- Idle：[assets/chapter01/characters/fawn/idle/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/idle)
- Walk：[assets/chapter01/characters/fawn/walk/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/walk)
- Turn：[assets/chapter01/characters/fawn/turn/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/turn)
- Follow：[assets/chapter01/characters/fawn/follow/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/follow)

**鹿王：**
- 模型图：[assets/chapter01/characters/deer_king/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/model)
- Idle：[assets/chapter01/characters/deer_king/idle/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/idle)
- Lower head：[assets/chapter01/characters/deer_king/lower_head/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/lower_head)
- Raise head：[assets/chapter01/characters/deer_king/raise_head/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/raise_head)
- Walk：[assets/chapter01/characters/deer_king/walk/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/walk)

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


---

# 6. 第一章场景、环境、道具与特效提示词

本节补齐第一章除角色动画以外的美术素材。所有背景提示词均以“克孜尔石窟龟兹壁画视觉语言 + 传统水彩手绘”为统一方向。这里的水彩必须来自透明颜料叠染、湿画法色斑、自然渗边、干笔纹理和纸面/石灰墙肌理，不是给普通数字插画套模糊滤镜。

## 6.1 通用场景风格尾缀

将以下风格要求附加到本节每个场景提示词：

> 克孜尔石窟与古龟兹佛教壁画的视觉语言，低饱和石青、石绿、赭石、土红、土黄、灰褐和壁画白。传统手绘水彩媒介，湿画法颜料晕染、透明颜料层层叠加、自然颜料结晶与色斑、柔和渗化边缘、局部干笔纹理、旧纸与古老石灰墙颗粒。画面安静、古朴、诗意，具有清楚的远中近景层次。禁止照片写实、光亮 3D、日漫、Q 版、霓虹色、鲜艳奇幻渐变、强烈金色光效、现代建筑和现代物品。

## 6.2 石窟苏醒场景

**保存目录：** `assets/Art/Backgrounds/Chapter01_DeerKing/Cave/`

**建议输出：** 16:9 横向背景；完整背景建议 2560×1440 或更高；不出现角色。

**提示词：**

```text
绘制一幅横版 2D 游戏使用的古代龟兹佛教石窟内部全景。场景参考新疆克孜尔石窟：狭长而宁静的石窟空间，古老石灰岩墙面、褪色的佛教壁画、残存的装饰边带、风化的泥灰层和细微裂纹。洞窟深处有克制而温暖的一小片火炬照明，不能出现强烈光束或魔法光效。墙面壁画应像历经岁月的矿物颜料，局部剥落、颜色自然褪去。采用低饱和石青、土红、赭石、灰褐和壁画白。传统手绘水彩：大面积透明湿画法色层、自然渗边、颜料沉积与旧纸/石灰墙颗粒。宽幅 16:9 构图，保留清晰可辨的空间结构。不要人物、动物、文字、现代灯具、现代家具或摄影写实。
```

### 石窟壁画近景

**保存目录：** 同上，可另存为 `cave_mural_detail_reference.png`。

**提示词：**

```text
绘制一段直接绘制在古老石灰墙上的龟兹佛教壁画近景，参考克孜尔石窟菱格本生故事的构图语言。画面包含经过风化的几何边饰、矿物颜料色块、局部残损的石灰底层，以及简洁的叙事人物和动物轮廓。必须体现古代壁画的平面性、线描与色块关系，不要做成现代画框或博物馆展板。颜色以石青、石绿、赭红、土黄、灰褐为主，局部自然剥落、褪色和开裂。传统水彩手绘质感，透明颜料层、自然渗边和旧墙颗粒。横向构图，不要现代文字、标签或摄影写实。
```

## 6.3 森林入口

**保存目录：** `assets/Art/Backgrounds/Chapter01_DeerKing/Forest_Entry/`

**提示词：**

```text
绘制一幅古龟兹壁画世界中的森林入口横向全景，供 2D 横版探索游戏使用。远处有层叠的山脉和安静的山谷，中景有古老树木、岩石坡地和柔和瀑布，近景保留清楚的地面轮廓与可行走平台。树木造型带有龟兹壁画装饰性曲线，但植物结构仍自然可信。森林有纵深和空气透视，远处以透明水彩雾层逐渐淡出。传统手绘水彩，湿画法色层、透明叠色、自然颜料晕染、柔和渗边、纸面颗粒。低饱和石绿、石青、赭石和灰褐。16:9 横向构图。不要角色、动物、文字、现代物件、霓虹色或 3D 效果。
```

## 6.4 森林碎片区域

**保存目录：** `assets/Art/Backgrounds/Chapter01_DeerKing/Forest_Fragments/`

**提示词：**

```text
绘制古龟兹壁画世界深处的一处森林空地，作为横版 2D 游戏探索场景。古树围绕空地形成自然边界，地面散布风化岩石、苔藓石台和低矮植物。远处山体与树林逐层淡入灰青色水彩雾气。画面中部需要保留足够开阔、干净的空间，供游戏后续叠加漂浮的壁画碎片，但本背景本身不要绘制任何漂浮碎片。前景地面边缘清楚，便于角色行走和碰撞区域设计。传统水彩手绘，明显的透明颜料叠染、湿画法色斑、柔和渗边和旧纸肌理。低饱和石绿、石青、土黄和灰褐。16:9 横向构图。不要角色、动物、漂浮物、文字、强光效或 3D。
```

## 6.5 小鹿所在区域

**保存目录：** `assets/Art/Backgrounds/Chapter01_DeerKing/Forest_Fawn/`

**提示词：**

```text
绘制古龟兹森林中一处安静、隐蔽、适合小鹿停留的林间空地。场景有古树、交错树根、低矮灌木、风化岩石和柔和草丛，中央留出一块开阔地面供角色出现。远景使用透明水彩色层表现森林深处，近景树根和岩石轮廓清楚，能够支持横版游戏的角色遮挡和地面行走。画面气氛安宁、温柔，不要过度梦幻。传统水彩手绘，低饱和石绿、赭石、石青和暖灰褐，具有湿画法晕染、颜料叠色、自然渗边和纸面肌理。16:9 横向构图。不要动物、人物、文字、现代物品或强烈发光。
```

## 6.6 鹿王出现区域

**保存目录：** `assets/Art/Backgrounds/Chapter01_DeerKing/Forest_DeerKing/`

**提示词：**

```text
绘制古龟兹壁画世界深处一处庄严、宁静的森林圣境，作为鹿王登场的场景背景。古树环绕一片宽阔的自然空地，远处有层叠山脉和柔和瀑布。画面中央必须留出足够开阔的空间，供成年鹿王角色完整出现；不要在背景中绘制鹿或其他动物。树木和岩石的轮廓具有克孜尔壁画装饰性节奏，但整体仍保持自然可信。以克制的水彩雾气和透明颜料层表现纵深，气氛慈悲、安静、庄重。低饱和石青、石绿、赭石和暖灰褐。传统水彩手绘、可见颜料叠染、自然渗边、颜料沉积与纸面颗粒。16:9 横向构图。不要人物、动物、文字、魔法光柱、金色外发光或 3D。
```

## 6.7 森林复苏区域

**保存目录：** `assets/Art/Backgrounds/Chapter01_DeerKing/Forest_Restoration/`

**提示词：**

```text
绘制与“森林入口/森林碎片区域”属于同一地点的森林复苏状态。必须保留原场景的山体轮廓、古树位置、地面平台、瀑布走向和镜头构图，不要把它变成另一片森林。变化只体现在局部环境：溪流恢复流动，树枝重新长出少量叶片，枯萎植物恢复柔和色彩，温和的自然光重新落在地面。复苏后的颜色可以比原场景略丰富，但仍保持低饱和矿物色。传统水彩手绘，透明颜料层层叠加、自然渗边、湿画法色斑、旧纸肌理。16:9 横向构图。不要人物、动物、爆炸式魔法、强烈金色光效、霓虹色或文字。
```

**制作要求：** 优先以同一底图制作“枯萎/复苏”两种状态，再用局部叶片、溪流和植物素材替换；避免前后场景构图跳变。

## 6.8 可重复使用的环境素材

以下均放入 `assets/Art/Environment/` 对应分类。每个对象独立生成，透明背景 PNG；不要把多个对象拼成一张不可拆分的大图。

### 远山（Mountains）

```text
绘制一组适用于古龟兹横版游戏的远山剪影，山体层层叠加，轮廓自然起伏，参考新疆天山山地的形态与龟兹壁画的概括性造型。使用低饱和石青、灰青和灰绿色水彩色层，远处边缘柔和淡化，近处轮廓稍清楚。横向宽幅构图，透明背景，传统水彩颜料叠染和自然渗边。不要文字、建筑、人物或现代元素。
```

### 古树（Trees）

```text
绘制一棵独立的古老森林树木，树干略有扭曲，枝干自然舒展，造型参考龟兹壁画装饰性植物曲线，但树木结构必须自然可信。树皮有细腻风化纹理，树冠由低饱和石绿、灰绿和赭褐色水彩层构成。完整显示树根、树干和树冠，透明背景，适合作为 2D 游戏前景/中景图层。不要人物、动物、文字、花盆或现代物件。
```

### 岩石与石台（Rocks）

```text
绘制一组独立的古老风化岩石与天然石台，形状不规则但结构清晰，表面有岁月侵蚀、少量苔藓和矿物沉积。采用暖灰褐、赭石、灰青和低饱和石绿的传统水彩手绘质感。顶部边缘必须清楚，适合横版游戏角色站立或遮挡。透明背景，不要文字、人物、动物或现代建筑。
```

### 植物与树根（Plants）

```text
绘制独立的古代森林植物素材，包括蕨类、藤蔓、裸露树根、低矮灌木和细小叶片。每个对象应有清晰轮廓，适合单独叠加到 2D 横版游戏场景中。参考龟兹壁画植物装饰语言，采用低饱和石绿、赭石和灰褐色传统水彩，透明颜料叠染、自然渗边。透明背景，不要花盆、文字、人物或动物。
```

### 瀑布与溪流（Waterfalls）

```text
绘制一段独立的山间瀑布与溪流环境素材，水流柔和、自然，不要做成强烈白色光带。水体以半透明石青、灰蓝和灰绿色水彩层表现，边缘自然渗化，局部有轻微颜料沉积。画面可作为独立透明图层叠加到山石背景上，水流方向清楚。不要人物、动物、文字或发光粒子。
```

### 地面平台（Ground）

```text
绘制一段横版 2D 游戏使用的古老森林地面平台，地面顶部边缘必须连续、清楚、便于角色行走和碰撞区域校准；平台下方可以透明，方便与背景图层叠加。表面为自然泥土、风化岩石、少量苔藓和低矮草木，采用克制的龟兹矿物色水彩手绘。横向延展，轮廓不可模糊，不要人物、动物、文字或阴影光效。
```

## 6.9 第一章道具素材

保存到 `assets/Art/Props/Chapter01/` 对应目录。所有独立道具使用透明 PNG。

### 三枚壁画碎片（Fragments）

**保存目录：** `assets/Art/Props/Chapter01/Fragments/`

```text
设计三枚来自同一幅古龟兹佛教壁画的残破石灰墙碎片。三枚碎片必须分别输出为三张独立透明 PNG，不要合并在同一张图片中。每枚碎片具有不同的不规则破损外形，但壁画颜料、底层石灰质感和装饰语言必须看起来来自同一幅原始壁画。表面有细小裂纹、颜料剥落、褪色矿物色块和局部壁画线描。采用传统水彩叠染与古墙颗粒。不要水晶质感、金属边缘、强烈魔法发光、文字或现代物件。
```

**文件名：** `fragment_01.png`、`fragment_02.png`、`fragment_03.png`。

### 莲华图案（Lotus）

**保存目录：** `assets/Art/Props/Chapter01/Lotus/`

```text
绘制一枚古代龟兹佛教壁画风格的莲华装饰纹样，花瓣结构优雅、对称而有节奏，参考克孜尔石窟壁画中的莲花与植物装饰。采用褪色土红、赭石、石青、壁画白和灰褐色矿物颜料。传统水彩手绘，轻微颜料渗边、古老石灰墙肌理。居中构图，完整显示图案，透明背景。不要文字、霓虹光效、金属金色或现代图标风格。
```

### 壁画装饰边框（Mural）

**保存目录：** `assets/Art/Props/Chapter01/Mural/`

```text
绘制一条古龟兹佛教壁画装饰边框，参考克孜尔石窟壁画中的几何纹、植物纹和连续装饰节奏。横向延展，图案重复规律自然，首尾可无缝衔接。使用褪色土红、石青、赭石和灰褐色矿物颜料，表面具有风化石灰墙与传统水彩颜料叠染质感。不要文字、现代花纹、金属材质或强烈发光。
```

## 6.10 第一章特效素材

保存到 `assets/Art/Effects/Chapter01/` 对应目录。特效应像手绘颜料层，不要使用默认游戏粒子风格。

### 墨迹轨迹（Ink）

```text
绘制一条优雅流动的古代墨迹轨迹，参考龟兹壁画线描和传统毛笔笔势。颜色为低饱和蓝绿色与深灰青，笔触有自然断续、浓淡变化和水彩渗边。长弧线构图，透明背景，可作为游戏引导路径叠加。不要文字、箭头、发光粒子或现代 UI 符号。
```

### 水彩雾气（Mist）

```text
绘制一层横向延展的水彩森林薄雾，使用半透明灰绿色与石青色颜料层，具有湿画法自然融合、颜料色斑、柔和渗边和轻微旧纸颗粒。透明背景，边缘自然淡出，可叠加在森林远景与中景之间。不要白色粒子、光点、文字或实体云团。
```

### 飘落叶片（Leaves）

```text
绘制一组独立的古代森林叶片素材，叶形自然、大小略有差异，使用低饱和石绿、褪色赭黄和土褐色传统水彩。每片叶子边缘清楚，保留轻微手绘笔触和颜料叠色。透明背景，适合后续逐片制作轻柔飘落动画。不要树枝、文字、发光或卡通表情。
```

### 森林复苏效果（Restoration）

```text
绘制一组克制的森林复苏水彩特效素材：少量新叶舒展、枯枝局部恢复颜色、溪流水纹重新出现，以及颜料从灰褐向石绿自然过渡的痕迹。效果应像水彩画面逐渐重新显色，而不是魔法爆炸。使用低饱和矿物颜料、透明叠染、自然渗边和旧纸颗粒。透明背景，可拆分成多个独立小素材。不要爆炸、强烈金光、霓虹粒子、文字或现代特效。
```

## 6.11 参考照片与图像资料

以下链接用于研究真实龟兹壁画的构图、矿物色、人物/动物线描、洞窟空间和装饰纹样。它们是**美术参考**，不是可直接复制进游戏的素材授权。使用前需单独核对图片版权、署名和商业使用许可；没有明确授权时，只能用于观察与原创设计，不要直接描摹或把照片打包进游戏。

### 优先参考：克孜尔石窟与本生故事

- [故宫博物院：龟兹石窟本生因缘图像研究（含克孜尔本生图版说明）](https://img.dpm.org.cn/Uploads/File/2020/02/20/u5e4df85e05519.pdf#page=14) —— 重点观察菱格/平列叙事、树木分隔场景和故事构图。
- [中国皮书网：克孜尔第17窟主室券顶本生故事图](https://www.ydylcn.com/skwx_ydyl/multimedia/ImageDetail?ContentType=MultimediaImageContentType&ID=11728260&SiteID=1&isHost=null&type=Picture) —— 观察壁画色块、人物与动物在叙事空间中的组织。
- [中国皮书网：克孜尔第38窟主室券顶本生与因缘故事图](https://www.ydylcn.com/skwx_ydyl/multimedia/ImageDetail?ContentType=MultimediaImageContentType&ID=11728261&SiteID=1&isHost=null&type=Picture) —— 观察石青、石绿、赭色和残损壁画表面。
- [故宫博物院：克孜尔石窟第一二三窟复原（仰视）图版所在 PDF](https://www.dpm.org.cn/Uploads/File/2020/05/08/u5eb539c13c970.pdf#page=9) —— 观察洞窟穹顶、墙面与装饰边带的空间关系。
- [新华网：走进克孜尔石窟](https://www.xinhuanet.com/local/20240719/e79f97f731694719bea14ff354d13cda/c.html) —— 作为洞窟与壁画现场照片的新闻图像参考；使用前核对图片授权。
- [维基共享资源：Kizil Cave 80 niche wall 图片文件](https://upload.wikimedia.org/wikipedia/commons/9/9a/Cave_80%2C_niche_wall.jpg) —— 观察龛壁结构、壁画残损与整体矿物色；请同时核对文件页面的许可和署名要求。

### 莲花与装饰纹样参考

- [故宫博物院：库木吐喇千佛洞第21窟穹顶画](https://www.dpm.org.cn/subject_sino/project/china/98623.html) —— 这是库木吐喇石窟而非克孜尔石窟；仅用于观察龟兹地区莲花穹顶与连续花纹，不作为克孜尔特定洞窟的证据。
- [故宫博物院：克孜尔及新疆石窟图像研究 PDF](https://img.dpm.org.cn/Uploads/File/2021/12/21/u61c143a73dae6.pdf#page=7) —— 观察克孜尔壁画残片、人物线描和矿物颜料。

### 原始素材规划中提及、但尚未提供具体图片页面的来源线索

原始规划材料仅列出以下域名，没有给出具体文章、图片文件或授权信息，因此暂不把它们标记为已核实的参考照片：

- `br.pinterest.com`（森林入口参考线索）
- `mark.gg`（森林碎片区参考线索）
- `nihonbijutsuin.or.jp`（鹿王区域参考线索）
- `note.com`（森林复苏参考线索）
- `asia-archive.si.edu`（壁画碎片参考线索）
- `dragonsarmory.blogspot.com`（角色风格参考线索）

补齐这些来源时，应记录具体页面标题、原始图片 URL、作者/机构、访问日期和许可说明；只有域名时，不要猜测具体图片地址。

## 6.12 资产制作与验收顺序

1. 先确认石窟背景、森林入口、鹿王和小鹿的风格样稿。
2. 再制作森林碎片区、小鹿区域、鹿王区域和森林复苏状态。
3. 然后制作远山、古树、岩石、植物、瀑布和地面平台等可复用图层。
4. 最后制作壁画碎片、莲华、装饰边框、墨迹、雾气、落叶和复苏特效。
5. 所有背景都应预留角色活动空间；可行走地面必须清晰，不可被水彩雾化吞没。
6. 每个独立素材先进入对应 source/incoming 目录，检查尺寸、透明边缘和画风后再归入正式资源目录。
7. 不覆盖现有运行素材，不自动接入游戏；接入必须另行检查场景层级、遮挡、视差和性能。



---

# 6. 第一章背景场景提示词

本章背景统一采用“龟兹壁画造型语言 + 传统水彩手绘景观”的方向。背景不是角色立绘，不要把阿墨、鹿王、小鹿画进背景；角色、可交互物件和环境特效必须分层制作。

## 6.1 石窟苏醒场景

**素材目录：** [assets/chapter01/backgrounds/cave/](https://github.com/DXT00/guici/tree/main/assets/chapter01/backgrounds/cave)

**参考照片：**
- [克孜尔第 181 窟壁画照片](https://commons.wikimedia.org/wiki/File:Cave_181_mural.jpg)：参考壁画颜料、人物/装饰构图和墙面风化。
- [克孜尔第 198 窟壁画照片](https://commons.wikimedia.org/wiki/File:Mural,_Cave_198,_Kizil.jpg)：参考壁画局部、色彩衰变与墙面质感。
- [克孜尔画家窟照片/图像资料](https://commons.wikimedia.org/wiki/File:Kizil,_Cave_of_the_Painters.png)：参考洞窟壁画装饰与整体色彩。
- [克孜尔第 110 窟主室资料](https://sino-platonic.org/complete/spp348_kucha.pdf#page=21)：参考真实石窟内部空间、墙面和顶部结构；该链接为研究资料 PDF 页面。

**Microsoft Image Creator 中文提示词：**

为横版 2D 探索游戏绘制一张克孜尔石窟内部全景背景。场景是古老的龟兹佛教石窟主室，画面横向宽阔，能看见经长期风化的土黄色石壁、局部残存的龟兹佛教壁画、褪色的矿物颜料、古老装饰边带、墙面裂纹和自然剥落的灰泥。洞窟深处较暗，阿墨手中火炬形成一小片温暖、克制的局部照明，不要大面积金色光晕。地面必须形成清楚、连续、适合角色行走的横向平台轮廓。采用传统水彩手绘：透明颜料层层叠染、湿画法自然晕开、边缘轻微渗化、纸张和石灰墙颗粒清晰可见。色彩以石青、灰蓝、赭石、土红、灰褐和壁画白为主，整体安静、古老、神秘。16:9 横向构图，背景中不得出现人物、动物、火炬实体、UI、文字或现代物品。不要照片写实、3D 渲染、霓虹色或强烈魔法光效。

## 6.2 石窟壁画近景

**素材目录：** [assets/chapter01/backgrounds/cave/](https://github.com/DXT00/guici/tree/main/assets/chapter01/backgrounds/cave)

**参考照片：**
- [克孜尔第 219 窟壁画](https://commons.wikimedia.org/wiki/File:Mural,_Cave_219,_Kizil.jpg)
- [克孜尔红穹顶窟壁画](https://commons.wikimedia.org/wiki/File:Kizil,_Red_Dome_Cave_paintings.jpg)
- [Seattle Art Museum：克孜尔壁画残片藏品](https://art.seattleartmuseum.org/objects/35044/buddhist-mural-fragment-of-a-celestial-being)：参考灰泥底层、矿物颜料和壁画残片边缘。

**提示词：**

绘制一幅直接绘制在古老石窟灰泥墙面上的龟兹佛教壁画近景。画面表现一段已经褪色、局部剥落的古代本生故事壁画，使用龟兹壁画的平面化人物轮廓、装饰性边带、矿物颜料色块和克制的线描。墙面有细微裂纹、灰泥脱落、颜料斑驳和岁月留下的磨损。保留可辨认的古代绘画结构，但不要凭空添加现代画框、说明牌或文字。以传统水彩手绘方式重新表现壁画表面：透明颜料叠染、自然渗化、干笔纹理和旧墙颗粒。横向构图，适合作为游戏中可被点亮或修复的壁画主体。不要出现真实人物摄影、现代物品、发光符号或夸张魔法效果。

## 6.3 森林入口

**素材目录：** [assets/chapter01/backgrounds/forest_entry/](https://github.com/DXT00/guici/tree/main/assets/chapter01/backgrounds/forest_entry)

**参考照片：**
- [库车大龙池及天山山地景观摄影资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)：参考山谷、山体、草地与水系的空间关系。
- [联合国教科文组织新疆天山申报资料：天山野果林照片](https://whc.unesco.org/uploads/nominations/1414.pdf#page=61)：参考森林群落、山坡和远近层次。
- [联合国教科文组织新疆天山申报资料：喀拉峻森林草甸照片](https://whc.unesco.org/uploads/nominations/1414.pdf#page=105)：参考林地与开阔草甸的交界。

**提示词：**

绘制一幅古老龟兹壁画世界中的森林入口全景，作为横版 2D 探索游戏的第一片户外区域。远处是层叠的天山山脉和浅色山谷，中远景有稀疏的古树、山坡、溪流和远处瀑布，中景逐渐出现更密集的树木、岩石与草丛。画面要有明确的远景、中景、近景层次，留出阿墨可以行走的清晰地面轮廓。自然环境参考库车—天山山地、峡谷、河谷和林地的真实地貌，不要变成热带雨林或欧洲童话森林。采用低饱和石绿、石青、赭石、灰褐和柔和土黄。必须呈现传统水彩手绘质感：大面积湿画法颜料铺色、透明叠染、自然色彩晕开、干笔树皮和纸面肌理。16:9 横向游戏背景，不出现角色、动物、文字、UI、现代建筑或强烈魔法光效。

## 6.4 森林碎片区域

**素材目录：** [assets/chapter01/backgrounds/forest_fragments/](https://github.com/DXT00/guici/tree/main/assets/chapter01/backgrounds/forest_fragments)

**参考照片：**
- [库车 Aay Gorge 河谷与岩壁照片档案](https://searcharchives.bl.uk/?f%5Bmaterial_type_si%5D%5B%5D=Photographs&f%5Brelated_places_ssim%5D%5B%5D=Xinjiang%2C%20China%2C%20Asia&f%5Burl_non_blank_si%5D%5B%5D=No&per_page=100&sort=date-desc)：参考峡谷地貌和岩石层次。
- [克孜尔第 186 窟壁画照片](https://commons.wikimedia.org/wiki/File:Cave_186,_group,_Kizil.jpg)：参考龟兹壁画的构图节奏和矿物色彩。

**提示词：**

绘制古老龟兹壁画世界深处的一处森林空地。几株形态古朴、枝干扭曲的树木围出自然开阔空间，地面散布风化岩石、树根、低矮灌木和苔草。远处山体和森林逐渐融入石青、灰绿水彩雾气。画面中央和中上部留出足够空白，供游戏中独立的壁画碎片道具悬浮或出现；背景本身不要画出碎片。地面平台轮廓清楚，能够承载角色行走。整体是传统水彩手绘而不是数字模糊滤镜：有透明颜料层、湿画法色斑、自然渗边、干笔纹理和旧纸颗粒。低饱和矿物色，16:9 横向构图。不要角色、动物、碎片、文字、UI、发光粒子和现代物品。

## 6.5 小鹿所在区域

**素材目录：** [assets/chapter01/backgrounds/forest_fawn/](https://github.com/DXT00/guici/tree/main/assets/chapter01/backgrounds/forest_fawn)

**参考照片：**
- [联合国教科文组织新疆天山申报资料：野果林照片](https://whc.unesco.org/uploads/nominations/1414.pdf#page=61)：参考自然林地和树木群落。
- [库车大龙池及天山景观资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)：参考河谷、草地与林地交界。

**提示词：**

绘制一处安静、受到古树环抱的森林小空地，作为第一章小鹿出现和停留的区域。场景有低矮灌木、自然盘绕的树根、少量柔软草地、风化岩石和稀疏落叶。中央保留一片开阔、平整、容易辨认的地面区域，便于小鹿与阿墨进行互动。远景森林以轻柔的灰绿色、石青色水彩层层淡出，近景树根、石块和植物轮廓更清楚。场景氛围温柔、安静、略带谨慎感，但不要阴森。传统水彩手绘、矿物颜料、透明叠染、自然晕边、旧纸纹理。横向 16:9。背景不得出现小鹿、鹿王、阿墨或其他动物；角色单独制作并在游戏中叠加。

## 6.6 鹿王出现区域

**素材目录：** [assets/chapter01/backgrounds/forest_deer_king/](https://github.com/DXT00/guici/tree/main/assets/chapter01/backgrounds/forest_deer_king)

**参考照片：**
- [克孜尔第 181 窟壁画](https://commons.wikimedia.org/wiki/File:Cave_181_mural.jpg)：参考庄重的龟兹壁画构图和矿物色。
- [克孜尔第 17 窟供养人壁画资料](https://commons.wikimedia.org/wiki/File:Royal_family_Cave_17,_Kizil.jpg)：参考人物与装饰构图的秩序感。
- [库车—天山山谷景观摄影资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)：参考山谷和林地的空间氛围。

**提示词：**

绘制古老龟兹壁画世界深处一处庄严、宁静的森林圣境。画面两侧由古树和岩石自然围合，中远景有层叠山峦与柔和瀑布，中央必须留出宽阔、清晰的空地，作为鹿王出现和停留的位置。场景气质应安宁、慈悲、庄重，不要做成战斗 Boss 登场舞台。使用克孜尔壁画的装饰性轮廓和低饱和矿物色：石青、石绿、赭石、灰褐与壁画白。以真正的传统水彩手绘表现空气透视、湿画法颜料层、自然渗化边缘和纸面颗粒。16:9 横向游戏背景。不要画鹿王、其他动物、人物、光环、魔法阵、文字或UI。

## 6.7 森林复苏区域

**素材目录：** [assets/chapter01/backgrounds/forest_restoration/](https://github.com/DXT00/guici/tree/main/assets/chapter01/backgrounds/forest_restoration)

**参考照片：**
- [库车胡杨林摄影资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)：参考河流、胡杨和荒漠边缘的生态关系。
- [新疆天山野果林与森林景观资料](https://whc.unesco.org/uploads/nominations/1414.pdf#page=61)：参考复苏后的植被层次。

**提示词：**

绘制与“森林入口/森林碎片区域/小鹿区域/鹿王区域”属于同一地点的森林复苏状态。必须沿用同一组主要山体轮廓、树木位置、地面平台、岩石形状和镜头构图，不得生成一片完全不同的森林。变化只体现在局部环境：溪流恢复流动，原本枯淡的枝条出现少量新叶，草地和灌木恢复自然颜色，空气中的水彩雾气变得柔和清澈。颜色可以比复苏前稍丰富，但仍保持低饱和矿物颜料，不要突然变成鲜绿或金色奇幻世界。传统水彩手绘、透明颜料层层叠染、湿画法色彩过渡、纸面颗粒。16:9 横向构图，不出现角色、文字、UI、爆炸、光柱或魔法粒子。

**连续性要求：** 复苏前后优先使用同一张背景底图，通过局部树叶、溪流、植物和色彩状态素材叠加完成变化；若必须生成两张背景，必须以复苏前背景作为参考图，锁定构图和主要物体位置。

---

# 7. 环境分层素材提示词

环境素材必须拆成可独立摆放的透明图层，便于横向视差、前后遮挡和重复使用。不要把远山、树木、岩石、地面全部画在一张大图里。

## 7.1 远山（Mountains）

**目录：** [assets/chapter01/environment/mountains/](https://github.com/DXT00/guici/tree/main/assets/chapter01/environment/mountains)

**参考：** [新疆天山山地与森林地貌资料](https://whc.unesco.org/uploads/nominations/1414.pdf#page=61)、[库车峡谷与红色岩层摄影资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)。

**提示词：**

绘制一组适用于横版 2D 游戏远景视差层的库车—天山山脉剪影。山体有自然层叠的山脊、远处峡谷和轻微积雪或裸露岩层，轮廓简洁而富有节奏。使用石青、灰蓝、灰绿和柔和赭灰色水彩薄层，远处颜色更淡、边缘更柔。横向宽幅，透明背景或可单独抠出的纯净背景；只绘制山体，不要树木、人物、建筑、文字和地面平台。

## 7.2 古树（Trees）

**目录：** [assets/chapter01/environment/trees/](https://github.com/DXT00/guici/tree/main/assets/chapter01/environment/trees)

**参考：** [库车胡杨林景观摄影资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)、[新疆天山野果林资料](https://whc.unesco.org/uploads/nominations/1414.pdf#page=61)。

**提示词：**

绘制一株独立的古老树木，造型参考龟兹壁画中的装饰性树形，同时保留自然树木的结构逻辑。树干古朴、略有扭曲，树枝有清楚的分叉，树冠由可辨认的叶簇构成。低饱和石绿、灰绿、赭石和灰褐矿物色，树皮使用干笔纹理，树冠使用透明水彩叠染和自然颜料晕开。完整树体，透明背景 PNG，轮廓清晰，四周留安全边距。每张图只画一株树，不要森林背景、地面、人物、动物、文字或装饰边框。

## 7.3 岩石与石台（Rocks）

**目录：** [assets/chapter01/environment/rocks/](https://github.com/DXT00/guici/tree/main/assets/chapter01/environment/rocks)

**参考：** [库车红色岩层与峡谷照片资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)、[British Library 库车岩石地貌照片档案](https://searcharchives.bl.uk/?f%5Bmaterial_type_si%5D%5B%5D=Photographs&f%5Brelated_places_ssim%5D%5B%5D=Xinjiang%2C%20China%2C%20Asia&f%5Burl_non_blank_si%5D%5B%5D=No&per_page=100&sort=date-desc)。

**提示词：**

绘制可重复摆放的古老风化岩石和石台独立素材。岩石形态自然、不规则，有层理、裂隙、侵蚀边缘和少量苔草。石台顶部必须有清楚、近似水平的可站立表面，侧面体现自然岩层。使用灰褐、暖灰、赭石、少量灰绿水彩颜料。透明背景 PNG，完整物体不裁切，边缘清晰，不要投射到画布外的阴影。每张图片只出现一个独立岩石或石台，不要人物、树木、文字和背景。

## 7.4 植物与树根（Plants）

**目录：** [assets/chapter01/environment/plants/](https://github.com/DXT00/guici/tree/main/assets/chapter01/environment/plants)

**参考：** [新疆天山野果林资料](https://whc.unesco.org/uploads/nominations/1414.pdf#page=61)、[库车胡杨林摄影资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)。

**提示词：**

绘制一组可独立使用的古老森林植物素材，包括蕨类、低矮灌木、藤蔓、裸露树根和不同形态的叶片。植物造型自然、克制，叶片结构清楚，不要热带巨型叶片或现代园艺盆栽。采用低饱和石绿、灰绿、土黄和赭石色水彩叠染，保留纸面纹理和自然渗边。透明背景 PNG；每张图片只画一种独立植物或一组同类叶片，不能把整片森林合并在一起。不要花盆、人物、动物、文字或背景。

## 7.5 瀑布与溪流（Waterfalls）

**目录：** [assets/chapter01/environment/waterfalls/](https://github.com/DXT00/guici/tree/main/assets/chapter01/environment/waterfalls)

**参考：** [库车—天山河谷与水系景观摄影资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)、[British Library 库车河流照片档案](https://searcharchives.bl.uk/?f%5Bmaterial_type_si%5D%5B%5D=Photographs&f%5Brelated_places_ssim%5D%5B%5D=Xinjiang%2C%20China%2C%20Asia&f%5Burl_non_blank_si%5D%5B%5D=No&per_page=100&sort=date-desc)。

**提示词：**

绘制一段古老山谷中的小型瀑布与溪流独立环境素材。水流从岩石间自然落下，形成柔和、连续的水带，底部连接浅溪。水体使用透明石青、灰蓝和少量灰绿水彩层叠表现，边缘自然晕开，不使用纯白高光线或夸张喷溅。透明背景 PNG，水流形状完整，便于叠加在独立岩石和地面图层上。不要人物、动物、建筑、文字或整张山谷背景。

## 7.6 地面平台（Ground）

**目录：** [assets/chapter01/environment/ground/](https://github.com/DXT00/guici/tree/main/assets/chapter01/environment/ground)

**提示词：**

绘制一组横版 2D 平台探索游戏使用的古老森林地面和石质平台。每段平台的顶部边缘必须清楚、连续、接近水平，角色双脚可以稳定站立；侧面表现自然土层、岩层、细小根系和少量草叶。地面顶部与下方结构分明，下方背景可以透明，方便程序叠加。使用低饱和赭石、暖灰褐、灰绿水彩颜料和干笔纹理。横向长条构图，透明背景 PNG。不要人物、动物、文字、模糊的顶部边缘、过多凸起或无法判断的碰撞轮廓。

---

# 8. 第一章独立道具提示词

## 8.1 三枚壁画碎片

**目录：** [assets/chapter01/props/fragments/](https://github.com/DXT00/guici/tree/main/assets/chapter01/props/fragments)

**参考照片：**
- [克孜尔第 219 窟壁画](https://commons.wikimedia.org/wiki/File:Mural,_Cave_219,_Kizil.jpg)
- [Seattle Art Museum 克孜尔壁画残片藏品](https://art.seattleartmuseum.org/objects/35044/buddhist-mural-fragment-of-a-celestial-being)

**提示词：**

绘制三枚来自同一幅古代龟兹佛教壁画的独立灰泥碎片。每枚碎片都具有不同的不规则破损外轮廓，边缘能看见灰泥厚度、细小裂纹和风化痕迹；表面保留不同的褪色矿物颜料图案，三枚碎片的绘画风格、颜料和年代感必须属于同一幅壁画。使用克孜尔壁画的石青、石绿、赭石、土红、壁画白和灰褐色，表现传统水彩颜料叠染与旧墙颗粒。必须分别输出三张独立透明 PNG：fragment_01.png、fragment_02.png、fragment_03.png。每张图只出现一枚碎片，不能把三枚合成一张图，不能出现水晶、宝石、强发光、文字或现代装饰。

## 8.2 莲华图案

**目录：** [assets/chapter01/props/lotus/](https://github.com/DXT00/guici/tree/main/assets/chapter01/props/lotus)

**参考照片：**
- [克孜尔第 198 窟壁画](https://commons.wikimedia.org/wiki/File:Mural,_Cave_198,_Kizil.jpg)
- [克孜尔红穹顶窟壁画](https://commons.wikimedia.org/wiki/File:Kizil,_Red_Dome_Cave_paintings.jpg)

**提示词：**

绘制一枚源自古代龟兹佛教壁画装饰语汇的莲华纹样。花瓣层次清楚、整体对称而优雅，线条具有古代壁画的平面装饰感，不要现代 Logo 或卡通花朵。使用低饱和土红、赭石、石青、壁画白和灰褐色矿物颜料，呈现传统水彩手绘、轻微颜料渗化和古老灰泥表面纹理。居中构图，完整图案，透明背景 PNG。不要文字、边框、金属金色、霓虹光效或立体浮雕。

## 8.3 壁画装饰边框

**目录：** [assets/chapter01/props/mural/](https://github.com/DXT00/guici/tree/main/assets/chapter01/props/mural)

**参考照片：**
- [克孜尔第 181 窟壁画](https://commons.wikimedia.org/wiki/File:Cave_181_mural.jpg)
- [克孜尔第 219 窟壁画](https://commons.wikimedia.org/wiki/File:Mural,_Cave_219,_Kizil.jpg)

**提示词：**

绘制一段横向古代龟兹佛教壁画装饰边框，参考克孜尔石窟壁画中的几何纹样、连续花叶纹和重复装饰节奏。图案具有手绘的不完全规则感，颜料已经历岁月而褪色，局部有磨损和灰泥颗粒。使用低饱和土红、石青、赭石、灰绿和壁画白。传统水彩手绘，透明颜料叠染、自然渗边和旧墙肌理。横向长条，可平铺或重复使用；不要文字、现代花纹、金属质感和浮雕效果。

## 8.4 火炬独立道具（仅在现有角色火炬需要单独替换时制作）

**目录：** [assets/chapter01/props/torch/](https://github.com/DXT00/guici/tree/main/assets/chapter01/props/torch)

**参考素材：** [现有阿墨角色与火炬素材](https://github.com/DXT00/guici/tree/main/assets/Art/Characters/Amo/torch)。

**提示词：**

以现有阿墨火炬素材为唯一造型依据，绘制一支古朴、简洁的手持火炬独立道具。保持木柄长度、握持区域、顶部结构和火焰比例与现有角色素材相符。火焰小而克制，以赭黄、土红和少量暖色水彩层次表现，不要巨大火球或强烈外发光。严格侧视，透明背景 PNG，完整显示火炬，不要手臂、人物、文字或额外装饰。此素材只有在确认现有火炬确实需要独立替换时才制作，不要重复生成已有正常资源。

---

# 9. 第一章特效素材提示词

## 9.1 墨迹引导轨迹

**目录：** [assets/chapter01/effects/ink/](https://github.com/DXT00/guici/tree/main/assets/chapter01/effects/ink)

**提示词：**

绘制一条具有古代龟兹壁画笔意的流动墨迹轨迹，形状优雅、方向明确，像一笔自然落下并延展的毛笔笔触。使用深灰蓝、灰绿和少量土褐色透明水彩墨迹，边缘自然渗化，浓淡有变化，局部有干笔纹理。透明背景 PNG，长条弯曲构图，轨迹连续且便于程序平移或淡入淡出。不要箭头、文字、粒子、霓虹光效或立体能量轨道。

## 9.2 水彩雾气

**目录：** [assets/chapter01/effects/mist/](https://github.com/DXT00/guici/tree/main/assets/chapter01/effects/mist)

**参考：** [库车—天山河谷景观资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/)。

**提示词：**

绘制一层可叠加在森林远景上的柔和水彩雾气。雾气由灰绿、石青和暖灰色的透明颜料薄层组成，浓淡自然变化，有湿画法颜料融合和轻微纸面颗粒。整体轻盈、低对比，不遮挡角色和地面轮廓。横向宽幅、透明背景 PNG，可用于远景视差层。不要白色粒子、烟雾爆炸、发光光柱、文字或实体云朵。

## 9.3 飘落树叶

**目录：** [assets/chapter01/effects/leaves/](https://github.com/DXT00/guici/tree/main/assets/chapter01/effects/leaves)

**提示词：**

绘制一组可独立使用的森林树叶素材，叶片形态参考温带山地林木和古老胡杨林的自然叶形。每片叶子轮廓清楚，大小略有差异，颜色为低饱和石绿、灰绿、褪色赭黄和土褐。传统水彩手绘，透明颜料叠染、细微叶脉和自然渗边。透明背景 PNG，叶片之间留有足够空间，方便单独切片或程序旋转。不要树枝、整棵树、文字和荧光色。

## 9.4 森林复苏效果

**目录：** [assets/chapter01/effects/restoration/](https://github.com/DXT00/guici/tree/main/assets/chapter01/effects/restoration)

**提示词：**

绘制一组克制、细腻的森林复苏水彩效果素材：小叶片舒展、枯枝重新出现少量嫩叶、溪流恢复流动、淡淡的颜料色彩沿植物轮廓自然显现。效果像古老壁画逐渐恢复颜料，而不是魔法爆炸。使用低饱和石绿、灰绿、石青和柔和赭黄，透明水彩叠染、湿画法晕开、边缘自然渗化。透明背景 PNG，可拆成数个独立小元素。不要强光柱、金色爆闪、霓虹粒子、符文、文字或大面积遮挡。

---

# 10. 第一章参考照片与图像资料索引

以下链接用于美术研究、造型和环境参考，不代表这些照片可以不经授权直接作为游戏成品素材。优先把它们作为 Image Creator 的参考图或人工绘制依据；真正入库的游戏素材仍需确认授权、来源和文件记录。

## 10.1 克孜尔石窟壁画与洞窟照片

- [克孜尔第 181 窟壁画](https://commons.wikimedia.org/wiki/File:Cave_181_mural.jpg) — 壁画整体构图、颜料和墙面风化。
- [克孜尔第 198 窟壁画](https://commons.wikimedia.org/wiki/File:Mural,_Cave_198,_Kizil.jpg) — 壁画局部、矿物色和残损表面。
- [克孜尔第 219 窟壁画](https://commons.wikimedia.org/wiki/File:Mural,_Cave_219,_Kizil.jpg) — 壁画人物与装饰构图。
- [克孜尔红穹顶窟壁画](https://commons.wikimedia.org/wiki/File:Kizil,_Red_Dome_Cave_paintings.jpg) — 洞窟顶部装饰和色彩关系。
- [克孜尔画家窟](https://commons.wikimedia.org/wiki/File:Kizil,_Cave_of_the_Painters.png) — 洞窟壁画整体视觉资料。
- [克孜尔第 17 窟王族/供养人壁画](https://commons.wikimedia.org/wiki/File:Royal_family_Cave_17,_Kizil.jpg) — 人物造型、服饰和装饰性构图。
- [Seattle Art Museum 克孜尔壁画残片藏品](https://art.seattleartmuseum.org/objects/35044/buddhist-mural-fragment-of-a-celestial-being) — 灰泥、颜料和残片边缘的博物馆藏品记录。

## 10.2 鹿王本生故事叙事参考（注意地域区别）

- [大英图书馆 International Dunhuang Programme：九色鹿本生故事壁画](https://idp.bl.uk/discover/learning/buddhism-on-the-silk-roads/collection-items/) — 这是敦煌莫高窟第 257 窟的九色鹿本生故事，不是克孜尔壁画。只用于理解“鹿救人—被背叛—面见国王—慈悲宽恕”的叙事关系和连续画面组织；不能把敦煌画风直接替代龟兹画风。
- [克孜尔本生故事与动物图像研究资料](https://heritageuniversityofkerala.com/Publications/P1/40_Bankar_PPJ_20230202.pdf#page=9) — 研究文章图版提及克孜尔第 17 窟等本生故事图像，可辅助研究动物与人物在壁画中的组合方式。

## 10.3 库车与天山自然环境照片

- [古韵龟兹·丝路库车摄影展资料](https://www.cccstockholm.org/en/2021/05/19/the-ancient-silk-road-kingdom-of-kucha-a-photographic-exhibition-documenting-the-charm-of-xinjiang-china/) — 库车红色岩层、河谷、大小龙池、胡杨林等景观介绍。
- [British Library：新疆库车及 Aay Gorge 摄影档案检索](https://searcharchives.bl.uk/?f%5Bmaterial_type_si%5D%5B%5D=Photographs&f%5Brelated_places_ssim%5D%5B%5D=Xinjiang%2C%20China%2C%20Asia&f%5Burl_non_blank_si%5D%5B%5D=No&per_page=100&sort=date-desc) — 可查找库车河流、山体、岩石和峡谷历史摄影记录。
- [UNESCO 新疆天山世界遗产提名资料](https://whc.unesco.org/uploads/nominations/1414.pdf) — 参考天山森林、野果林、草甸、山地和河谷的生态层次。

## 10.4 项目自身角色参考图

- [阿墨现有角色素材目录](https://github.com/DXT00/guici/tree/main/assets/Art/Characters/Amo) — 阿墨所有新动作的权威造型依据。
- [阿墨 Idle 中性帧 00](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/idle/amo_idle_00.png) — 阿墨站姿、头部、火炬和脚底锚点参考。
- [阿墨 Jump 第 05 帧](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/jump/amo_jump_05.png) — 阿墨空中姿态与角色轮廓参考。
- [小鹿标准模型参考图](https://github.com/DXT00/guici/blob/main/assets/chapter01/characters/fawn/model/fawn_model_reference.png) — 小鹿后续动作的项目内模型参考，生成前先人工确认。
- [鹿王标准模型目录](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/deer_king/model) — 当前尚无已确认的鹿王标准模型图；不能把小鹿或其他动物照片直接当作鹿王模型。

---

# 11. 第一章素材生成顺序与验收清单

1. 先检查并确认现有小鹿模型参考图；再制作鹿王标准模型图。
2. 完成第一章关键背景样稿：石窟、森林入口、鹿王区域。
3. 确认同一森林的构图和地貌基准，再制作碎片区、小鹿区和复苏状态。
4. 制作远山、树木、岩石、植物、瀑布和地面平台独立图层。
5. 制作三枚壁画碎片、莲华、装饰边框等道具。
6. 制作墨迹、雾气、落叶和森林复苏特效。
7. 每个素材生成后先检查主体/构图、透明边缘、尺寸、画面风格和文件命名，再放入对应 Git 目录。
8. 任何图片未经人工验收，不得替换现有正式素材或接入游戏。

**背景验收重点：** 是否真正呈现水彩颜料叠染、自然渗化、纸面/灰泥肌理；是否保留横版游戏可读的地面平台；是否与其他森林区域保持同一地貌、树木和镜头连续性。

**角色与动画验收重点：** 继续遵守本文前面的跨帧、跨动作组主体尺度、比例、相机、视角、锚点和 Sprite Sheet 等尺寸规范。不得把 1024×1024 源图直接当作最终游戏精灵图；阿墨最终仍统一归一化为 288×576 px 单帧，小鹿和鹿王先确认各自模型和尺寸基准。

**版权与来源：** 参考照片应记录原始页面、作者/机构、许可说明和访问日期。研究参考不等于允许复制；未确认授权的图片不得直接作为游戏发布素材。
