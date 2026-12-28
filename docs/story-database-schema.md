# 《龟兹：壁中梦》故事数据库字段规范

> 版本：1.0.0  
> 状态：数据规范草案，可作为后续内容录入基线  
> 适用运行环境：当前 HTML + JavaScript/Canvas 游戏  
> 设计原则：数据与引擎分离；史料与游戏改编分离；新增内容优先采用增量方式。

## 1. 目标与边界

故事数据库用于管理“讲什么、发生在哪里、谁参与、玩家经历什么、依据什么资料、使用哪些资源”。它不负责直接执行游戏逻辑，也不替代现有 HTML 游戏中的场景状态机。

第一阶段只建立数据与文档，不修改现有游戏代码，不改变第一章任务触发、场景切换、角色出现条件、碎片坐标、输入控制或章节完成逻辑。

## 2. 数据组织

建议按职责拆分为以下数据集合。初期可以放在一个 JSON 文件中，数据量增加后再拆分，ID 保持不变。

| 集合 | 用途 | 核心 ID |
|---|---|---|
| project | 项目元信息、数据版本 | project_id |
| chapters | 章节顺序、主题、策划状态 | chapter_id |
| stories | 故事母题、叙事梗概、史料与改编关系 | story_id |
| scenes | 场景、世界层、场景顺序 | scene_id |
| characters | 角色身份、叙事职责、出场约束 | character_id |
| events | 可观察的叙事事件及其前后关系 | event_id |
| research_sources | 史料、论文、图像资料等来源 | source_id |
| assets | 图片、动画、音频等资源登记 | asset_id |

关系建议：
- 一个 chapter 可以关联一个或多个 story、scene。
- 一个 story 可以跨多个 scene 展开；同一 story 也可以对应不同版本或不同 cave/mural 证据。
- scene 通过 character_ids、event_ids、asset_ids 引用其他记录。
- story 的 historical_basis 引用 research_sources；游戏中的具体表现放在 adaptation 中。
- 任何引用都使用稳定 ID，不依赖数组下标或显示名称。

## 3. 通用字段约定

### 3.1 每条记录的基础字段

| 字段 | 类型 | 必填 | 说明 |
|---|---|---:|---|
| id | string | 是 | 全局稳定 ID，建议小写英文 + 下划线，不因改名而改变 |
| title | string | 是 | 面向编辑者的中文标题 |
| status | enum | 是 | 内容成熟度，见下文 |
| summary | string | 是 | 简短说明 |
| tags | string[] | 否 | 检索标签 |
| created_at | string | 否 | ISO 8601 日期时间 |
| updated_at | string | 否 | ISO 8601 日期时间 |
| notes | string | 否 | 内部备注 |

### 3.2 状态枚举

- `confirmed`：项目负责人已确认的游戏设定。
- `researching`：史料或图像依据仍在核对。
- `adapted`：明确属于游戏转译或艺术加工，不等同于历史原貌。
- `proposed`：候选方案，尚未批准进入正式内容。
- `draft`：正在编写，内容尚不完整。
- `deprecated`：已停用，仅为兼容或追溯而保留。

注意：状态描述的是记录本身的成熟度。史料可信度必须另设字段，不能把 `confirmed` 当作“历史事实已证实”。

### 3.3 史料状态枚举

- `verified`：已有可追溯的可靠资料支持该具体判断。
- `partially_verified`：部分信息有依据，仍有关键细节待核实。
- `unverified`：尚未找到足够依据。
- `not_applicable`：纯游戏原创内容，不主张历史对应关系。

## 4. 核心实体字段

### 4.1 project

| 字段 | 类型 | 说明 |
|---|---|---|
| project_id | string | 项目标识 |
| title | string | 项目名称 |
| engine | string | 当前技术形态，例如 html_canvas |
| narrative_premise | string | 项目叙事核心 |
| world_layers | object[] | 世界层 ID、名称、说明 |
| database_version | string | 数据结构版本 |

### 4.2 chapters

| 字段 | 类型 | 说明 |
|---|---|---|
| chapter_id | string | 章节 ID |
| order | number | 章节顺序，从 0 或 1 统一使用；本项目示例使用 0 起始 |
| title | string | 章节标题 |
| story_ids | string[] | 关联故事 |
| scene_ids | string[] | 章节场景顺序 |
| theme | string[] | 主题词 |
| premise | string | 章节方向 |
| status | enum | 章节策划状态 |
| completion_contract | object | 章节完成条件的策划描述，不直接绑定代码变量 |
| primary_mechanic | string/null | 主玩法；未定时为 null |
| open_questions | string[] | 待确认问题 |

### 4.3 stories

| 字段 | 类型 | 说明 |
|---|---|---|
| story_id | string | 故事 ID |
| title | string | 故事名称 |
| tradition_or_motif | string | 本生、因缘、佛传、游戏原创等类型 |
| synopsis | string | 中性梗概 |
| narrative_theme | string[] | 叙事主题 |
| historical_basis | object | 历史/图像依据及考证状态 |
| adaptation | object | 游戏改编说明、改编边界、与原故事的差异 |
| variants | object[] | 不同文本或图像版本，不将不同版本混为一谈 |
| source_ids | string[] | 关联来源 ID |
| status | enum | 故事记录成熟度 |

### 4.4 scenes

| 字段 | 类型 | 说明 |
|---|---|---|
| scene_id | string | 场景 ID |
| chapter_id | string | 所属章节 |
| scene_order | number | 章节内顺序 |
| title | string | 场景名称 |
| world_layer | enum | real_kucha / mural_world / memory_dream |
| location_id | string/null | 对应地点 |
| story_ids | string[] | 场景承载的故事 |
| character_ids | string[] | 允许出现的角色 |
| event_ids | string[] | 场景叙事事件 |
| entry_condition | object | 策划层进入条件 |
| exit_condition | object | 策划层离开条件 |
| visual_intent | string | 场景视觉意图 |
| audio_intent | string | 声音意图 |
| status | enum | 场景成熟度 |

### 4.5 characters

| 字段 | 类型 | 说明 |
|---|---|---|
| character_id | string | 角色 ID |
| name | string | 名称 |
| role | string | 叙事角色定位 |
| description | string | 角色描述 |
| behavior_notes | string[] | 行为与表演要求 |
| appearance_rules | object | 出场阶段、条件或禁止条件 |
| scene_ids | string[] | 可出现的场景 |
| asset_ids | string[] | 角色资源 |
| status | enum | 角色设定成熟度 |

角色出场约束必须显式记录。例如小鹿只允许在第一章阶段 5 及之后出现；鹿王在阶段 6 出现。数据库记录是策划约束，运行时是否执行仍由后续适配层负责。

### 4.6 events

| 字段 | 类型 | 说明 |
|---|---|---|
| event_id | string | 事件 ID |
| chapter_id | string | 所属章节 |
| scene_id | string | 所属场景 |
| event_type | enum/string | narrative / interaction / transition / reveal / completion 等 |
| title | string | 事件标题 |
| description | string | 玩家可观察到的事情 |
| actor_ids | string[] | 参与角色 |
| prerequisites | object[] | 前置条件，使用语义化条件 ID |
| effects | object[] | 叙事结果或状态意图，不写入具体代码实现 |
| next_event_ids | string[] | 后续事件 |
| repeat_policy | enum | once / repeatable / while_condition |
| status | enum | 事件成熟度 |

不要在数据中写入未经确认的坐标、碰撞盒、帧数、按键细节或现有 JS 变量名。此类内容属于关卡实现配置，应在确认接入方案后单独映射。

### 4.7 research_sources

| 字段 | 类型 | 说明 |
|---|---|---|
| source_id | string | 来源 ID |
| title | string | 资料标题 |
| creator | string/null | 作者或机构 |
| source_type | enum | academic / museum / archive / book / website / field_record |
| url | string/null | 可访问链接 |
| publication_date | string/null | 发布日期 |
| accessed_date | string/null | 查阅日期 |
| supports | string[] | 该来源实际支持的判断 |
| limitations | string[] | 资料边界、争议或尚不能证明的内容 |
| reliability_note | string | 使用说明 |

来源记录要写清“它支持什么”和“它不能证明什么”。不能只保存一个网址就把关联故事全部视为已证实。

### 4.8 assets

| 字段 | 类型 | 说明 |
|---|---|---|
| asset_id | string | 资源 ID |
| asset_type | enum | image / sprite / animation / audio / video / font |
| path | string/null | 仓库内相对路径；未入库时为 null |
| source_url | string/null | 外部来源或授权来源 |
| license | string | 授权/使用状态，未知时写 unknown |
| description | string | 资源内容 |
| related_ids | string[] | 关联角色、场景、故事或章节 |
| technical_notes | object | 尺寸、格式、透明通道、帧率等技术信息 |
| status | enum | planned / available / needs_review / rejected |

## 5. ID 命名规则

- 章节：`chapter_00_prologue`、`chapter_01_deer_forest`。
- 故事：`story_deer_forest_game_adaptation`。
- 场景：`scene_ch01_stage_01_cave_wake`。
- 角色：`character_amo`、`character_fawn`。
- 事件：`event_ch01_stage04_fragments_complete`。
- 地点：`location_kizil_cave_reference_x`；未确认具体洞窟时不要伪造洞窟编号。
- 史料：`source_palace_museum_wangfang_jataka`。
- 资源：`asset_amo_idle_side`。

ID 一经发布不因标题、排序或文件移动而改变。删除记录优先标记 deprecated，不复用旧 ID。

## 6. 内容录入规则

1. 先录入资料来源，再录入史料判断；每个历史判断都应能追溯到来源。
2. 把“壁画上实际可见的内容”“学术解释”“游戏改编”分别写入不同字段。
3. 不确定具体洞窟、年代、故事版本时，明确写 unknown / researching，不猜测补齐。
4. 已确认的第一章七阶段必须完整保留；数据库不能把七阶段合并成一个任务。
5. 第二至第五章只登记已确认的章节主题和待研究问题，不自动生成关卡。
6. 角色出场规则、章节完成条件和故事世界/现实世界转换必须独立记录。
7. 数据内容不得直接执行脚本、表达式或任意代码；事件条件只使用受控的语义化键值。
8. 资源路径使用仓库相对路径，不写本机绝对路径；未取得授权的外部素材不得标为可发布。

## 7. 与 HTML 游戏接入的边界

后续接入建议采用只读数据适配层：

`narrative JSON → 校验/加载 → 只读查询接口 → 现有关卡状态机`

- 第一阶段：数据库仅供编辑、审阅和一致性检查，不参与运行。
- 第二阶段：选取一个无风险的展示信息（例如章节标题或角色描述）做只读接入试验。
- 第三阶段：在单独适配模块中映射已确认的任务事件；不直接用数据库替换现有状态机。
- 第四阶段：通过回归测试后，再逐项扩大接入范围。

任何阶段都不得擅自改变第一章七阶段、3 枚碎片自动推进、小鹿/鹿王出场时机、森林恢复和现实壁画点亮的完成顺序。

## 8. JSON 校验清单

- JSON 必须可被标准解析器解析。
- 所有 ID 唯一；所有引用 ID 必须存在，或明确标注为外部待建记录。
- chapter.order、scene_order 不重复。
- 所有 status、world_layer、repeat_policy 使用约定枚举。
- 章节完成条件必须与当前策划基线一致。
- researching / proposed 内容不得被运行时当作已批准任务。
- 任何 historical_basis 声明必须能追溯到 source_ids，或明确说明尚无对应史料。
