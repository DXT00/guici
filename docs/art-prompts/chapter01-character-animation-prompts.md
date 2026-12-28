# 《龟兹：壁中梦》第一章角色图像生成提示词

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

现有目录（目前只有 `.gitkeep`，没有可验证模型图或动画帧）：

- 标准模型：[assets/chapter01/characters/fawn/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/model)
- 待机：[assets/chapter01/characters/fawn/idle/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/idle)
- 行走：[assets/chapter01/characters/fawn/walk/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/walk)
- 转头：[assets/chapter01/characters/fawn/turn/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/turn)
- 跟随：[assets/chapter01/characters/fawn/follow/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/follow)

先生成一张标准模型设定图并确认，再把确认后的模型图作为后续所有动作的唯一参考。小鹿在第一章阶段 5 及之后出现，不得在阶段 4 碎片收集阶段提前出现。

## 2.2 小鹿标准模型图提示词（必须先生成、确认）

**素材保存路径：**
- 标准模型参考图：[assets/chapter01/characters/fawn/model/](https://github.com/DXT00/guici/tree/main/assets/chapter01/characters/fawn/model)（文件名：`fawn_model_reference.png`）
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
