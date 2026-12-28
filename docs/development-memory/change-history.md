# 开发变更历史

## 2026-12-28 — 第一章美术提示词与参考资料补全

- 文件：`docs/art-prompts/chapter01-character-animation-prompts.md`、`docs/art-assets/prompt-archive/README.md`。
- 内容：将第一章提示词总文档扩展为美术素材提示词与参考资料总入口；保留阿墨 Idle v2.0、Land v2.1，并补充石窟、森林入口/区域/复苏、远山、古树、岩石、植物、瀑布、地面平台、壁画碎片、莲华、装饰边框及水彩特效提示词。
- 参考资料：加入故宫博物院、中国皮书网、新华网及维基共享资源的可访问参考页面；对原始材料中只有域名、没有具体页面的来源明确标注为待核实，不伪造图片链接或授权状态。
- 边界：仅修改 Markdown 文档，不改游戏代码、图片资源和部署配置；参考图仅作为外链资料，不代表取得再分发授权。
- 总文档提交：`1a42318597bc923cfbc147c3883c8c7db9fe5849`。
- 归档索引提交：`058d4ee3ddd93e0dc0562a844a29068874203ead`。



## 2026-12-28 — 角色动画提示词 GitHub 归档规范

- 文件：`docs/art-assets/prompt-archive/README.md`、`docs/development-memory/README.md`。
- 内容：规定每个角色的每个动作组单独归档完整 Microsoft Image Creator 提示词；逐条记录标准模型链接、已核实的 GitHub 资源目录网络链接、逐帧姿势、生成规格、参考素材、生成结果和最终 Sprite Sheet 链接。
- 流程：提示词生成后、提交 Microsoft Image Creator 前先归档；提示词发生实质修改时先更新 GitHub 文档再生成。
- 约束：不得猜测资源目录路径；目录不存在时按已核实的项目命名惯例创建，无法确认时链接最近的已验证父目录并标注待创建。
- 文档提交：`1dfd801adf2a1f41e84249842ebfe3aba7df5e46`。
- 验证：GitHub Contents API 返回成功 commit SHA；文档链接为 `https://github.com/DXT00/guici/blob/main/docs/art-assets/prompt-archive/README.md`。

## 2026-12-28 — 插件增加逐动作 GitHub 提示词归档步骤

- 插件：`guici-development`，版本 `1.0.12`。
- 新增技能：`skills/github-prompt-archive/SKILL.md`，将提示词归档设为微软图片生成前的独立步骤，并明确覆盖旧版九步流程的编号。
- 每个角色/动作组必须独立保存完整提示词，逐条列出已核实的 GitHub 资源目录网络链接、提示词文档链接、标准模型与参考素材、逐帧姿势及生成状态。
- 插件更新：`splugrel_6b323ed471d08191bde9e6ce8f4c070d`。
- 验证：插件文件读取确认版本、技能文件、10步顺序和逐动作资源目录链接要求；GitHub 归档规范文档可读取。

## 2026-12-28 — 第一章阿墨动画状态扩展

- 分支：`feature/amo-chapter01-html`
- 实现提交：`c3bbbe48ad971b6f4c08d4a41bd5edee9b5037af`
- 文件：`deer_king_chapter_demo.html`
- 内容：增加可选 Interact / Land Sprite Sheet 配置和加载函数；增加阿墨单次动作状态；落地时使用正式 Land 帧（资源就绪后）或短暂保持 Jump 末帧；Interact 暂时回退到现有 Torch。
- 边界：未修改第一章七阶段状态机、碎片数量/推进条件、小鹿/鹿王出场逻辑、其他角色或场景绘制。
- 验证：V8 内嵌 JavaScript 语法编译通过；静态边界检查 12 项通过；动作状态单元模拟 5 项通过（缺失素材回退、回退时长、可选 Land/Interact 六帧播放）。新增 Node 测试文件尚未在仓库本地运行：当前执行环境无法连接 GitHub 克隆仓库，浏览器真实视觉回归也尚未执行。

## 2026-12-28 — 网站首页切换到第一章游戏

- 分支：`chore/chapter-one-homepage`
- 文件：`index.html`、`world.html`、`docs/development-memory/decisions.md`、`docs/development-memory/regression-checklist.md`。
- 内容：根入口改为相对路径跳转至 `deer_king_chapter_demo.html`；删除已退役的 `world.html` 原型；保留第一章游戏文件及资源。
- PWA：核对 `manifest.webmanifest`，其 `start_url` 已是 `/deer_king_chapter_demo.html`，本次未改。
- 验证：待执行首页/文件引用静态检查；浏览器与实际网站部署验证需在合并后执行。


## 2026-12-28 — 第一章美术提示词总文档扩充

- 文件：`docs/art-prompts/chapter01-character-animation-prompts.md`。
- 内容：在保留阿墨 Idle/Land 及小鹿、鹿王角色动画提示词的基础上，补充石窟与五类森林场景背景、远山/古树/岩石/植物/瀑布/地面分层、壁画碎片/莲华/边框/火炬道具、墨迹/雾气/落叶/森林复苏特效提示词。
- 参考资料：增加克孜尔石窟壁画、库车—天山自然景观、UNESCO 天山生态资料、British Library 摄影档案、Seattle Art Museum 藏品及敦煌九色鹿叙事参考链接；明确敦煌九色鹿仅作叙事参考，不混同为龟兹画风。
- 仓库核对：发现并更新了已存在的 `fawn_model_reference.png` 状态，标记为待视觉验收；鹿王模型图仍待制作。
- 范围：仅更新提示词文档与本变更记录；未修改游戏代码、正式资源或部署配置。
- 提示词文档提交：`38265ff204b196211e77b083ac2a5a67c14d8fbd`。
- 验证：待回读 GitHub 文件并检查章节、路径链接与引用状态；未执行图片生成、游戏集成或浏览器视觉测试。


## 2026-12-28 — 第一章美术总文档去重与路径校准

- 文件：`docs/art-prompts/chapter01-character-animation-prompts.md`。
- 内容：将第一章背景、环境、道具、特效和参考资料统一保留为一套连续章节，删除重复的场景/环境提示词段落；统一使用仓库中已核实的 `assets/chapter01/...` 目录链接。
- 状态校准：确认小鹿模型参考图已存在于 `assets/chapter01/characters/fawn/model/fawn_model_reference.png`，文档改为“待人工视觉验收”；鹿王模型图仍待制作。
- 最终文档提交：`0b7f998c1463b26b2aa9a6e21b6a4c40ac8919a9`。
- 验证：回读 GitHub 文件，确认阿墨 Idle/Land、小鹿/鹿王动作、7 类场景背景、6 类环境素材、道具、特效、参考资料索引和制作顺序均存在；确认仅保留一套第 6 章。未执行图片生成、游戏集成或浏览器视觉测试。

## 2026-12-28 — 阿墨 source 到最终 PNG 与第一章 HTML 接入

- 分支：feature/amo-source-to-final。
- 插件：guici-development 更新至 1.0.13；新增 source-to-final-sprite-production 技能，明确用户只提供 source，最终帧由助手负责。
- 新增：tools/amo_sprite_pipeline.py、.github/workflows/amo-assets.yml、tests/amo-source-pipeline.test.cjs。
- 生成：Idle、Walk、Jump、Land、Torch、Interact 六组最终 Sprite Sheet 和 36 张单帧 PNG；单帧 288×576 RGBA，图集 1728×576，统一锚点 (144,576)。
- 接入：deer_king_chapter_demo.html 增加六组图集配置及异步加载，保留旧资源回退；Idle 在新图集加载后循环播放。
- 自动化：GitHub Actions run 52288501247 成功；素材生成校验与 node --test tests/*.test.cjs 均通过。
- 生成资源提交：9f83aee844304dbd280843818188d04a768a8161。插件版本：1.0.13。
- 视觉检查：已回读图集与 Idle 单帧；透明背景仍需人工复核边缘残留和动作连续性。尚未合并 main 或部署。

## 2026-12-28 — 阿墨最终素材合并 main

- PR #4 已 squash 合并：6163408b522e66ac2224b93841df5a7218efcd79。
- GitHub Actions run 52289339441 全部通过：Python 语法检查、六组 Sprite Sheet 生成与校验、Node 回归测试、生成资源提交和推送。
- 最终六组图集与 36 张逐帧 PNG 已进入 main；单帧 288×576 RGBA，图集 1728×576，固定锚点 (144,576)。
- main 现仅保留一个阿墨生产工作流：.github/workflows/amo-assets.yml。
- 第一章 HTML、动画配置、源图处理脚本、自动化测试和开发记忆已一并合并。
- 本次为 GitHub main 合并；未执行线上部署，也未进行真实浏览器/移动设备验收。


## 2026-12-28：第一章多场景完成流程增量

- 分支：`feature/chapter01-multi-scene-flow`。
- 在 `deer_king_chapter_demo.html` 增加独立的返回现实石窟场景；森林恢复不再直接结束章节，必须返回壁画前互动并点亮后才完成。
- 增加 `tests/chapter01-scene-flow.test.cjs`，保护场景分离、石窟构图、重玩重置和既有小鹿/鹿王/碎片阶段门槛。
- 增加 `.github/workflows/chapter01-tests.yml`，在该功能分支 push 和相关 PR 上运行全部 Node 测试。
- 本记录随功能分支提交；尚未合并 main，也未确认线上部署或浏览器视觉验收。

## 2026-12-28：第一章场景背景构图拆分

- 分支：`feature/chapter01-multi-scene-flow`。
- 文件：`deer_king_chapter_demo.html`、`tests/chapter01-scene-flow.test.cjs`。
- 内容：新增石窟、壁画入境、森林探索、碎片峡谷、小鹿空地、鹿王山谷、森林复苏、森林出口、现实石窟等独立背景绘制入口；场景 0–8 按运行时状态选择不同构图。
- 保持：七阶段任务顺序、三枚碎片及自动推进、小鹿/鹿王出场门槛、记忆段落、森林恢复与返回现实点亮壁画流程；不调整阿墨角色尺寸、锚点、动作或移动参数。
- 验证：新增场景构图静态回归断言；GitHub Actions 待最新提交运行。当前构图为程序化首轮结构，不代表最终水彩手绘背景；浏览器/移动端视觉验收尚未完成。
