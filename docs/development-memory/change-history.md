# 开发变更历史

## 2026-12-28 — 第一章阿墨动画状态扩展

- 分支：`feature/amo-chapter01-html`
- 实现提交：`c3bbbe48ad971b6f4c08d4a41bd5edee9b5037af`
- 文件：`deer_king_chapter_demo.html`
- 内容：增加可选 Interact / Land Sprite Sheet 配置和加载函数；增加阿墨单次动作状态；落地时使用正式 Land 帧（资源就绪后）或短暂保持 Jump 末帧；Interact 暂时回退到现有 Torch。
- 边界：未修改第一章七阶段状态机、碎片数量/推进条件、小鹿/鹿王出场逻辑、其他角色或场景绘制。
- 验证：V8 内嵌 JavaScript 语法编译通过；静态边界检查 12 项通过；动作状态单元模拟 5 项通过（缺失素材回退、回退时长、可选 Land/Interact 六帧播放）。新增 Node 测试文件尚未在仓库本地运行：当前执行环境无法连接 GitHub 克隆仓库，浏览器真实视觉回归也尚未执行。
