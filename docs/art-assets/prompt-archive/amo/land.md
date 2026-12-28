# 阿墨 / 落地（Land）

- Character ID: `amo`
- Action ID: `land`
- Prompt version: v2.0
- Updated: 2026-12-28
- Status: 已归档，待使用 Microsoft Image Creator 生成
- Playback: one-shot
- Character baseline: [阿墨当前跳跃动作帧（用于确认空中姿态与角色模型）](https://github.com/DXT00/guici/tree/main/assets/Art/Characters/Amo/jump)
- Asset directory: [阿墨 Land 源图与落地动作资源目录](https://github.com/DXT00/guici/tree/main/assets/amo/land)
- Reference assets:
  - [阿墨当前跳跃第 05 帧](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/jump/amo_jump_05.png)
  - [阿墨当前中性待机帧](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/idle/amo_idle_00.png)
- Generation format: Square 1024×1024, exactly 3 columns × 2 rows, six sequential poses
- Reading order: first row left-to-right (frames 1–3), then second row left-to-right (frames 4–6)
- Final game format: six cells, each 288×576 px; final sheet 1728×576 PNG; fixed bottom-center anchor (144, 576); compatible with Amo's drawHeight = 178 logical-pixel display baseline.

## Action definition

Land is a short one-shot animation played immediately after the jump ends and the feet make contact with the ground. It is not another jump, not a fall from a great height, and not an idle loop. The motion should communicate a soft, controlled landing: feet contact, knees and lower body absorb the impact, the torso/head respond naturally but subtly, then the character settles into the established standing pose.

The six frames must form one continuous landing sequence. Keep both feet on the same ground-contact baseline in all six cells; show impact absorption through joint articulation and body compression, not by shifting the entire character canvas. Do not create a large vertical bounce.

## Frame-by-frame poses

1. **Initial contact:** The soles have just met the ground. Knees are slightly flexed, torso remains mostly upright, arms and upright torch stay controlled. This is the beginning of impact absorption, not an airborne pose.
2. **Impact absorption:** Knees bend a little more; hips and torso lower slightly through natural joint compression. The head follows the torso with a small, anatomically coherent response. Both feet remain planted.
3. **Compression:** Reach the lowest point of the landing. Knees are visibly but gently bent, body lowered a little, skirt folds respond naturally. Keep the pose compact and balanced; torch remains securely held and upright.
4. **Release:** The legs begin extending. Torso rises smoothly, head follows the body without an independent nod or tilt. Feet remain planted.
5. **Recovery:** Return close to the normal standing height. Clothing and ribbons settle with a small follow-through; no extra hop or step.
6. **Settled finish:** Match the established neutral standing pose as closely as possible, with both feet planted, stable head/gaze, and torch at its normal idle position. This frame must transition cleanly into Idle frame 00.

## Microsoft Image Creator prompt

```text
Create a high-quality 2D game character LANDING animation reference sprite sheet for the exact established character Amo shown in the supplied reference images. Use the supplied Amo jump frame 05 as the primary reference for her character identity, costume, proportions and recent airborne pose; use the supplied Amo idle frame 00 as the authoritative reference for her neutral standing pose, face, head shape, hair, torch position and final settled stance.

Amo is the same small ancient Kucha mural-inspired girl: strict side profile facing right, teal-green hair gathered in the same bun with the same loose strands, the same muted burgundy/red traditional long dress, the same soft watercolor ribbons, and the same hand-held torch. Preserve her exact face profile, body proportions, hairstyle, costume construction, colors, torch design, side-view camera, perspective and watercolor-painted appearance. Do not redesign or reinterpret her.

MANDATORY OUTPUT GRID — DO NOT CHANGE THIS:
Create ONE square image with an exact 1024×1024 canvas. Divide it into EXACTLY 3 COLUMNS × 2 ROWS, producing exactly SIX equal square cells. The grid must be perfectly regular: each cell is exactly 1024/3 pixels wide by 512 pixels high only if the canvas grid requires rectangular cells; however, the intended layout is a 3-column by 2-row grid spanning the full 1024×1024 image, with all six cells exactly equal in size. No gutters, no margins, no borders, no separators, no panel outlines, no labels, no numbers, no captions, no text, and no watermark. Reading order is top row left-to-right (frames 1, 2, 3), then bottom row left-to-right (frames 4, 5, 6). Put exactly one complete Amo pose in each cell. Never output a 1×6 strip, 6×1 strip, 2×3 swapped orientation, 3×2 characters in a single row, or a collage with irregular panels.

ACTION: a short, gentle, controlled landing immediately after a normal jump. This is a one-shot six-pose sequence, not a loop. The landing is soft and balanced, with modest knee compression and a smooth recovery. The soles remain in contact with one identical ground baseline in all six frames. The character must not move as a whole within the cells; show the landing by bending and extending the knees and hips.

FRAME-BY-FRAME POSES:
Frame 1 — top-left: first ground contact. Both feet meet the ground, knees slightly flexed, hips just beginning to absorb impact. Torso mostly upright. Arms maintain the established controlled pose; torch stays securely held and upright.
Frame 2 — top-middle: impact absorption increases. Knees and hips flex a little more, lowering the torso slightly. The head follows the torso naturally as one connected body movement. Both soles stay planted.
Frame 3 — top-right: deepest compression of the landing. Knees are gently bent, body reaches its lowest position in this sequence, skirt folds compress naturally. Keep balance stable. No exaggerated crouch, no dramatic head dip, and no torch swing.
Frame 4 — bottom-left: smooth recovery begins. Knees extend slightly, hips and torso rise. Head follows the torso with no separate nod, tilt or rotation. Feet remain planted.
Frame 5 — bottom-middle: body returns close to normal standing height. Knees are almost extended; dress and ribbons show only a small settling follow-through. No extra bounce, no step.
Frame 6 — bottom-right: fully settled neutral standing pose. Match the supplied Amo idle frame 00 as closely as possible: same head level, gaze, neck angle, upright torch position, arm placement, foot placement and overall silhouette. This is the exact transition pose into Idle.

CROSS-FRAME AND CROSS-ACTION CONSISTENCY:
All six cells must use the same character model, body proportions, subject scale, camera, perspective, side-facing direction, lighting, palette and rendering style. Keep the same head-to-body proportions and the same visible character size as the supplied jump and idle references. Keep the feet on one shared ground-contact baseline and use the same bottom-center anchor in every cell. Do not resize, stretch, squash, crop, recenter, or independently reposition any frame. Do not use fit-to-bounds. The body may change pose through joint articulation, but the character's model and overall scale must not change. Leave enough transparent/neutral safety space for the hair, ribbons and torch; these accessories must never determine character scale.

The landing must read clearly at small game-display size: contact → compression → release → settled stance. Use restrained, believable movement. Head movement must be coupled to the torso and very small; do not create a separate head-bobbing gesture. Keep the torch handle and hand relationship stable, with only minimal natural response and no large flame trails.

ART DIRECTION:
Kizil Caves / Kucha Buddhist mural visual language, muted low-saturation mineral pigments (azurite/lapis blue, malachite green, ochre, earth red, warm gray-brown), watercolor pigment layering, softly bleeding edges, aged mural/plaster texture. Preserve the established character artwork; no bright fantasy palette, no neon, no glossy 3D, no anime, no chibi.

NEGATIVE CONSTRAINTS:
No wrong grid layout; no 1×6 strip; no 6×1 strip; no irregular panels; no unequal cells; no gutters; no borders; no separators; no text; no numbering; no watermark; no extra character; no duplicate character in one cell; no motion trails or ghost images; no exaggerated bounce; no airborne frame after initial contact; no foot sliding; no stepping; no walking; no second jump; no deep squat; no independent head nod; no head tilt; no gaze shift; no face redesign; no arm gesture; no torch raising or lowering; no torch dropping; no costume redesign; no body scaling; no frame-to-frame resizing; no canvas drift; no camera movement; no perspective change; no crop; no automatic recentering; no fit-to-bounds; no vivid saturated colors; no modern clothing; no glossy 3D; no cartoon or anime styling.

The final image must be a strict 3-column × 2-row, six-cell landing sequence on a square 1024×1024 canvas. The first three frames occupy the top row; the last three frames occupy the bottom row. The animation must end in the same neutral standing pose as Amo idle frame 00.
```

## Generation result

- Output: 尚未生成；待在 Microsoft Image Creator 中使用上述提示词。
- Review: pending
- Rework: pending

## Final Sprite Sheet

- Format: 288×576 px per frame; six frames = 1728×576 PNG.
- Playback: one-shot, frames 1→6; transition to Idle frame 00 after frame 6.
- Final asset: 待生成；不得覆盖旧版跳跃帧，验收通过后再接入。

## Prompt change log

- 2026-12-28 — v2.0: 修正 Land 提示词的版式要求，明确强制 1024×1024、3列×2行、六格、按第一行再第二行读取；补全逐帧落地压缩与恢复动作，并明确与 Idle 的衔接。