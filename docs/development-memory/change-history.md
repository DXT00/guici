# 开发变更历史

## 2026-12-28 — 第一章阿墨动画状态扩展

- 分支：`feature/amo-chapter01-html`
- 实现提交：`c3bbbe48ad971b6f4c08d4a41bd5edee9b5037af`
- 文件：`deer_king_chapter_demo.html`
- 内容：增加可选 Interact / Land Sprite Sheet 配置和加载函数；增加阿墨单次动作状态；落地时使用正式 Land 帧（资源就绪后）或短暂保持 Jump 末帧；Interact 暂时回退到现有 Torch。
- 边界：未修改第一章七阶段状态机、碎片数量/推进条件、小鹿/鹿王出场逻辑、其他角色或场景绘制。
- 验证：提交前使用 V8 编译器检查内嵌 JavaScript 语法，并执行静态边界断言；后续 Node 测试文件待在可运行仓库环境中执行。
