# 3-A-1 → 3-B 森林至石阶过渡背景

本目录保存第一章 3-A-1「森林延续探索」过渡到 3-B「横向石阶」的背景概念图与后续正式图层。

## 已上传并接入的概念图

- 文件：`forest_3a1_to_3b_transition_concept_v02.png`
- 尺寸：1674 × 957 PNG。
- 风格：水彩淡彩；近景保留笔触，中景轮廓柔化，远景逐渐淡化并融入灰青雾气。
- 用途：当前作为 3-B 横向石阶场景的优先背景全景图，形成森林向石阶过渡的连续构图。
- 加载失败时，运行时回退到 `assets/chapter01/backgrounds/forest_3b_stairs/forest_3b_stairs_background.png`。

## 后续图层规划

- `distant/`：远景。
- `midground/`：中景。
- `near/`：近景。
- `foreground/`：前景遮挡。
- `ground/`：如确有需要，独立地面/平台美术层。

当前 PNG 是完整合成概念背景，不代表已拆分为独立图层；与 3-A-1 现有背景的像素级无缝接缝也尚未完成人工验收。

## 2D 接入约束

背景按原图宽高比绘制，不横向拉伸。背景只负责美术表现；地面高度、七块石阶、平台顶面和碰撞仍由 `game/mural_revival/data.js` 中的 `STAIR_PLATFORMS` 独立定义。不得根据图片轮廓自动生成碰撞体。
