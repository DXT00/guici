# 工程决策记录

## 2026-12-28：第一章阿墨动画增量接入

- 当前运行入口为 `deer_king_chapter_demo.html`；`index.html` 是另一份壁画修复交互原型，不作为本轮角色接入目标。
- 第一轮只改第一章页面中的阿墨动画逻辑，不改七阶段任务、场景绘制、小鹿或鹿王。
- 保留 `assets/Art/Characters/Amo/` 下已经运行的 idle、walk、jump、torch 逐帧资源，作为兼容层，不覆盖旧素材。
- 新的 Interact / Land 采用可选的 6 帧横向 Sprite Sheet，固定单帧 288×576 px、总尺寸 1728×576 px；只有最终 PNG 入库后才启用加载。
- 新素材未就绪时，Interact 回退到 Torch；Land 暂时保持 Jump 最后一帧 140ms，再回到 Idle/Walk。该回退不是正式 Land 动画。
- 当前旧素材仍使用历史 178 逻辑像素可见高度绘制算法；在取得完整新动作帧并完成实际视觉校准前，不更改旧资源缩放基准，以免破坏现有显示。
