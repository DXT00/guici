# 第一章壁画 / 九色鹿本生图（复原上色版）

- Asset ID: chapter01_nine_color_deer_restored
- Artwork type: Static in-game mural, restored state
- Prompt version: v1.0
- Updated: 2026-12-29
- Status: 已归档，尚未生成
- Character baseline: 不适用；本素材为静态叙事壁画，不是角色动画
- Asset directory: [assets/chapter01/mural/nine_color_deer](https://github.com/DXT00/guici/tree/main/assets/chapter01/mural/nine_color_deer)
- Reference assets:
  - 必须先生成并上传残缺版：[`nine_color_deer_damaged.png`](https://github.com/DXT00/guici/tree/main/assets/chapter01/mural/nine_color_deer)
  - 故事传统参考：敦煌莫高窟第257窟《鹿王本生图》相关研究与图像资料；本提示词不要求复制原画。
  - 美术基准：项目 guici-art-direction（Kucha / Kizil mural visual language、低饱和矿物颜料、水彩叠染）
- Generation format: Microsoft Image Creator landscape 1536×1024 source image (3:2), using the damaged mural as an image reference.
- Reading order: Preserve the exact left-to-right narrative composition of the damaged reference.

## Restoration requirements
- The damaged image is the mandatory composition reference.
- Preserve every figure, pose, contour, object, border and story position.
- Restore pigment and legibility only; do not redesign or add content.
- Keep the nine deer colors distinct but subdued mineral pigments.

## Microsoft Image Creator prompt

```text
Use the uploaded damaged Nine-Color Deer Jataka mural as the STRICT composition and design reference. Create the restored, fully legible version of that exact same mural for the first chapter of the 2D exploration game 《龟兹：壁中梦》.

ABSOLUTE MATCH REQUIREMENT:
Preserve the reference image's exact composition, aspect ratio, camera angle, mural boundaries, decorative border, central diamond-shaped narrative field, deer position and silhouette, antlers, body proportions, all human figures, gestures, river, rocks, landscape motifs, and the left-to-right story sequence. Do not redesign, rearrange, add, remove, enlarge, shrink, mirror, crop, or reinterpret any figure or object. The restored image must align with the damaged image as a direct before-and-after pair. Only restore missing plaster details, recover faded contours, and reinstate the original mineral-pigment colors.

STORY CONTENT TO PRESERVE:
The Nine-Color Deer compassionately rescues a drowning traveler; the traveler promises not to reveal the deer's whereabouts; later the traveler betrays the deer before a king; the deer calmly stands before the king and the truth is understood. Preserve the same narrative moments and figure positions shown in the reference. Do not add extra episodes or characters.

RESTORATION:
Reveal the original mural beneath the damage. Reconstruct missing pigment areas in a conservative manner consistent with the surviving shapes and linework in the reference. Restore elegant contour lines, the deer's nine distinct color areas, human garments, river and landscape details, and the ornamental border. Keep the nine deer colors distinct but subdued, using harmonious mineral pigments rather than a bright rainbow. The deer should remain dignified, graceful and compassionate, never cute, aggressive or magical.

KUCH AESTHETIC:
Ancient Kucha / Kizil Buddhist mural visual language: flattened decorative space, rhythmic contour lines, stylized human figures, elegant animal anatomy, mineral-pigment color blocks, restrained ornament and a subtle diamond-shaped Jataka composition. Watercolor pigment layering, soft pigment edges, granular mineral color, aged plaster surface. This is an original game-art fusion inspired by the Ruru / Nine-Color Deer Jataka narrative tradition; do not imitate a specific surviving mural pixel-for-pixel and do not claim it is an authentic Kizil mural.

RESTORED PALETTE:
Muted azurite and lapis blue, malachite green, ochre, earth red, muted reddish brown, warm gray-brown and mural off-white. Use soft, historically inspired mineral colors with clear separation between forms. No bright cyan, neon green, vivid orange-red, saturated rainbow, metallic gold, glossy highlights or modern digital gradients. The restored mural may be more legible and chromatically complete than the damaged state, but it must still look ancient and matte, with subtle age and plaster grain.

PRESENTATION:
Straight-on flat mural view, identical framing and scale to the reference image. Preserve the surrounding plaster margin and full mural boundaries. The final result should look like the same ancient wall painting after careful pigment recovery, not a newly painted poster.

STRICT EXCLUSIONS:
No changes to composition or story sequence, no new figures, no missing figures, no text, no captions, no labels, no watermark, no UI, no modern objects, no western medieval fantasy, no glossy 3D, no anime, no chibi, no cute cartoon deer, no photorealistic wildlife, no neon, no saturated rainbow, no shiny gold, no magical glow, no glowing portal, no museum display, no frame mockup.
```

## Generation result
- Output: 尚未生成
- Review: pending
- Rework: 待生成后检查与残缺版的构图一致性、颜色层次和壁画质感。

## Final mural asset
- Restored mural: `nine_color_deer_restored.png` — 待生成

## Prompt change log
- 2026-12-29 — v1.0：初次归档；明确以残缺版作为复原版唯一构图参考。
