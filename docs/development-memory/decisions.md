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
