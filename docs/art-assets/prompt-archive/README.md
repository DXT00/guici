# 角色动画提示词归档规范

本目录定义《龟兹：壁中梦》角色与动画素材的 Microsoft Image Creator 提示词归档方式。每次生成或修改角色动画提示词，都必须将最终可用版本归档到 GitHub；不得只留在聊天记录中。

## 归档时机

严格顺序：

1. 建立/核对角色标准模型。
2. 制定动作清单。
3. 为每个动作组生成完整 Microsoft Image Creator 提示词。
4. **先归档提示词到本仓库，再将提示词提交给 Microsoft Image Creator。**
5. 生成参考图、提取帧、组装最终 Sprite Sheet。
6. 质量检查、接入 HTML 游戏、游戏内验收。

若提示词在生成后有任何实质修改，必须先更新 GitHub 对应文档，再使用修改后的版本生成图片。不得出现“实际生成用的是新提示词，仓库仍保存旧提示词”的情况。

## 文件组织

建议每个角色的每个动作组单独一个 Markdown 文件：

\`\`\`text
docs/
  art-assets/
    prompt-archive/
      README.md
      <character-id>/
        <action-id>.md
\`\`\`

文件名使用稳定、简洁的角色 ID 与动作 ID，例如 \`amo/idle.md\`、\`amo/walk.md\`。若一个动作超过六帧并拆成多个生成批次，在同一动作文档中按 Batch 01、Batch 02 等逐批记录；每批提示词必须完整、独立可复制。

## 每条提示词必须逐项列出

每个动作组的归档文档必须包含：

1. **角色 / Character**：角色中文名、稳定 ID。
2. **动作 / Action**：动作中文名、稳定 ID、循环或单次播放属性。
3. **版本与日期**：提示词版本、更新日期、状态（草稿/已确认/已用于生成/已废弃）。
4. **标准模型链接**：指向仓库中已确认的角色标准模型文件或目录。
5. **资源目录链接**：指向 GitHub 仓库中该角色该动作的真实资源目录（使用完整网络 URL，例如 \`https://github.com/DXT00/guici/tree/main/assets/...\`）。
6. **源素材链接**：列出实际使用的标准模型图、上一批末帧或其他参考素材的 GitHub 文件链接。
7. **生成规格**：Square 1024×1024、3列×2行、最多六个连续姿势、阅读顺序。
8. **逐帧姿势**：按 1–6 分别说明每帧姿势，不得只写概括性动作。
9. **完整提示词正文**：原样保存可直接复制到 Microsoft Image Creator 的完整提示词，使用独立代码块。
10. **负面约束与一致性要求**：角色身份、比例、视角、朝向、主体尺度、锚点、背景和禁止项。
11. **生成结果记录**：生成图片文件名/链接、是否通过检查、返工次数；未生成时明确写“尚未生成”，不得虚构结果。
12. **最终资源链接**：最终 Sprite Sheet 文件或目录链接，尚未制作时明确标注待完成。

## 资源目录链接校验

- 必须先检查仓库当前分支中的真实目录结构，再填写资源目录 URL。
- 链接必须使用 GitHub 网络地址，优先使用 \`https://github.com/DXT00/guici/tree/main/<path>\`；文件使用 \`/blob/main/<path>\`。
- 不得猜测目录名、大小写或路径；不得把本地路径、聊天附件路径当成 GitHub 链接。
- 如果动作资源目录尚不存在，先检查该角色现有目录与项目命名惯例。只有路径规则得到确认后，才创建目录占位文件并生成可访问的目录链接；无法确认时，明确列出最近的已验证父目录链接，并标注“动作目录待创建”，不能伪造目标目录链接。
- 每条动作提示词都必须单独重复列出自己的资源目录链接，不得只在文档顶部放一个总目录链接。
- 若资源目录在分支中而非 main，链接必须指向实际归档分支；合并后再更新为 main 链接。

## 单动作文档模板

\`\`\`markdown
# <角色名> / <动作名>

- Character ID:
- Action ID:
- Prompt version:
- Updated:
- Status:
- Playback: loop / one-shot
- Character baseline: [标准模型文件或目录链接]
- Asset directory: [GitHub 资源目录网络链接]
- Reference assets:
  - [参考素材名称](GitHub 文件链接)
- Generation format: Square 1024×1024, 3 columns × 2 rows, up to six consecutive poses
- Reading order: first row left-to-right, then second row left-to-right

## Frame-by-frame poses
1. ...
2. ...
3. ...
4. ...
5. ...
6. ...

## Microsoft Image Creator prompt
\`\`\`text
在此放入完整、可直接复制的最终提示词。
\`\`\`

## Generation result
- Output:
- Review:
- Rework:
- Notes:

## Final Sprite Sheet
- Format: 288×576 per frame; six frames = 1728×576 PNG; N frames = (N×288)×576 PNG.
- Final asset:
\`\`\`

## 用户交付格式

每次提示词任务完成时，聊天回复也必须逐个动作列出：

- 角色 / 动作名称
- 对应 GitHub 资源目录网络链接
- GitHub 提示词文档链接
- 完整提示词正文（可直接复制）

多个动作不得合并成一段笼统说明。若有多个批次，逐批列出。提示词文档提交成功后，才可称为“已归档”；必须给出实际 GitHub 文档链接和 commit SHA。提交失败时应明确说明未归档，不能声称已保存。

## 变更管理

- 更新提示词时保留历史：在对应文档中递增 Prompt version，记录变更原因与日期；重大改动可另存旧版本。
- 每个动作提示词独立维护，避免一个动作修改覆盖其他动作。
- 只提交提示词文档和必要的归档索引，不夹带无关游戏代码、资源或配置变更。
- 不提交密钥、令牌或私人信息。

## 当前已归档提示词

| 角色 | 动作 | 资源目录 | 提示词文档 | 状态 |
|---|---|---|---|---|
| 阿墨（Amo） | Idle v2.0（头部稳定、轻微呼吸） | [assets/Art/Characters/Amo/idle](https://github.com/DXT00/guici/tree/main/assets/Art/Characters/Amo/idle) | [amo/idle.md](https://github.com/DXT00/guici/blob/main/docs/art-assets/prompt-archive/amo/idle.md) | 已归档，待生成与验收 |
| 阿墨（Amo） | Land v2.0（落地缓冲与恢复，严格 3×2） | [assets/amo/land](https://github.com/DXT00/guici/tree/main/assets/amo/land) | [amo/land.md](https://github.com/DXT00/guici/blob/main/docs/art-assets/prompt-archive/amo/land.md) | 已归档，待生成与验收 |

## 第一章完整美术提示词总入口

- [第一章美术素材提示词与参考资料](https://github.com/DXT00/guici/blob/main/docs/art-prompts/chapter01-character-animation-prompts.md)：集中维护第一章角色动画提示词（含 Amo Idle/Land）、石窟与森林背景、环境图层、道具、特效，以及已核实的壁画/图像参考链接。
- [第一章背景美术与视差分层规范](https://github.com/DXT00/guici/blob/main/docs/art-prompts/chapter01-background-art-and-parallax.md)：第一章八个背景场景的五层图层规范与首批提示词。

## 序章《苏醒》美术提示词总入口

- [三层沉睡石窟场景美术设计与完整素材提示词](https://github.com/DXT00/guici/blob/main/docs/art-prompts/prologue-three-level-cave-design.md)：包括三层空间关系、入口/主室/壁画发现区镜头流程、资产清单、每个场景和独立素材的 Microsoft Image Creator 提示词、图层组合与验收规则。文档已归档；图片尚未生成。


## 第一章《鹿王森林》壁画提示词

- [九色鹿本生图（残缺版）](https://github.com/DXT00/guici/blob/main/docs/art-assets/prompt-archive/murals/chapter01-nine-color-deer-damaged.md) — [壁画资源目录](https://github.com/DXT00/guici/tree/main/assets/chapter01/mural/nine_color_deer)；首次发现时的残损状态。
- [九色鹿本生图（复原上色版）](https://github.com/DXT00/guici/blob/main/docs/art-assets/prompt-archive/murals/chapter01-nine-color-deer-restored.md) — [壁画资源目录](https://github.com/DXT00/guici/tree/main/assets/chapter01/mural/nine_color_deer)；必须以残缺版为构图参考，只恢复颜料与可读性。
