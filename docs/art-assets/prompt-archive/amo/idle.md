# 阿墨 / 待机（头部稳定版）

- Character ID: `amo`
- Action ID: `idle`
- Prompt version: v2.0
- Updated: 2026-12-28
- Status: 已归档，待使用 Microsoft Image Creator 生成
- Playback: loop
- Character baseline: [当前已使用的阿墨待机中性帧（amo_idle_00.png）](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/idle/amo_idle_00.png)
- Asset directory: [阿墨 Idle 资源目录](https://github.com/DXT00/guici/tree/main/assets/Art/Characters/Amo/idle)
- Source archive: [旧版 Idle 参考图（仅供识别角色，不作为动作姿势依据）](https://github.com/DXT00/guici/blob/main/assets/amo/idle/source/amo_idle_batch_01_source.png)
- Reference assets:
  - [当前中性待机帧](https://github.com/DXT00/guici/blob/main/assets/Art/Characters/Amo/idle/amo_idle_00.png)
- Generation format: Square 1024×1024, 3 columns × 2 rows, six consecutive poses
- Reading order: first row left-to-right, then second row left-to-right
- Final game format: six cells, each 288×576 px; final sheet 1728×576 PNG; fixed bottom-center anchor (144, 576); game display baseline remains drawHeight = 178 logical pixels.

## Diagnosis and intended correction

The currently integrated six PNGs are not a clean idle loop: later frames visibly change the head/neck angle and raise the torch arm, while the skirt and body silhouette also change substantially. Playing them as an idle loop creates unintended nodding and pose transitions. Until the replacement sheet is generated and reviewed, the game temporarily holds frame 00, the least animated neutral pose.

The replacement must make the head a stable visual anchor. Idle motion should be almost imperceptible and come primarily from a tiny breathing change in the upper torso and slow, low-amplitude ribbon drift. The feet, head, gaze, neck angle, arm, torch handle and torch position remain fixed. The torch flame may have only a tiny shape variation, without changing its handle or arm position.

## Frame-by-frame poses

1. **Neutral / loop start:** Match the reference frame's exact side profile. Head level, gaze steady, neck relaxed, shoulders neutral, torch upright at the same height, feet fully planted.
2. **Soft inhale:** Keep the entire head, face, bun, gaze, neck, arms, hands, torch and feet pixel-aligned to the neutral pose. Expand the upper chest/shoulder area only very slightly (about 1–2%); ribbon tips drift gently backward.
3. **Breath hold:** Keep head and all fixed landmarks unchanged. Upper torso reaches only a barely perceptible inhale maximum; ribbons continue a slow, smooth follow-through.
4. **Soft exhale:** Head remains exactly level and in the same location. Return the upper torso toward neutral; ribbons ease back without a sharp reversal.
5. **Settling:** Match the neutral torso and shoulder position. Ribbon tips settle gently; no body lean, no arm movement, no torch lift.
6. **Neutral / loop end:** Return to the same pose as frame 01, with matching head, gaze, shoulders, arm, torch, feet and overall silhouette so the loop closes cleanly.

## Microsoft Image Creator prompt

```text
Create a high-quality 2D game character idle-animation sprite reference sheet for the exact same established character shown in the supplied reference image. The character is Amo: a small ancient Kucha mural-inspired girl in strict side profile facing right, with the same teal-green hair bun and loose strands, the same muted burgundy/red long dress, the same soft watercolor ribbons, and the same hand-held upright torch. Preserve her exact identity, face, hairstyle, costume design, body proportions, visible scale, side-view camera, perspective, facing direction, and watercolor-painted appearance from the reference. Use the supplied neutral idle frame as the single authoritative model and pose reference.

OUTPUT LAYOUT: one square 1024×1024 image, a perfectly regular 3-column by 2-row grid containing exactly six equal-sized animation cells. No gutters, no borders, no labels, no numbering, no captions, no panel separators. Reading order is left-to-right across the top row, then left-to-right across the bottom row. Each cell contains one complete full-body character pose. Keep the character at the same scale and position in every cell. Use a clean, uniform, pale neutral background that can be removed during production; do not add scenery or props beyond the character's existing torch.

THIS IS A QUIET IDLE LOOP, NOT A WALK, NOT A GESTURE, NOT A PERFORMANCE. The head must remain almost perfectly still in all six frames. Keep the head center, skull shape, face profile, chin, nose, eye direction, gaze, hair bun, loose hair strands, neck angle and head-to-body relationship unchanged. Do not nod, tilt, turn, bob, look up, look down, look around, or rotate the head. The face must retain the same expression and direction in all six frames.

Frame 1, top-left: exact neutral standing pose matching the reference. Head level, gaze steady, shoulders relaxed, both feet planted, torch held upright in the same position.
Frame 2, top-middle: an extremely subtle inhale shown only by a barely perceptible expansion of the upper torso and shoulder fabric. Head, neck, face, arms, hands, torch and feet remain unchanged.
Frame 3, top-right: the smallest continuation of that gentle breath. Keep the head and all facial landmarks exactly fixed. Only the upper torso changes by a tiny amount; the long ribbons drift softly backward.
Frame 4, bottom-left: a very gentle exhale. Upper torso eases back toward neutral. Head remains level and motionless. Ribbons follow with slow, low-amplitude movement.
Frame 5, bottom-middle: body returns almost completely to the neutral stance. Ribbons settle softly. Do not move the arm or raise/lower the torch.
Frame 6, bottom-right: return to the exact same neutral pose as frame 1 so the loop can repeat seamlessly. Head, gaze, neck, shoulders, hands, torch, feet and body placement match frame 1.

MOTION LIMITS: the only allowed changes are a 1–2% breathing change in the upper torso and very small, slow ribbon-tip movement. The head, face, gaze, neck, bun, arms, hands, torch handle, torch height, legs and feet are fixed. The dress silhouette must remain almost unchanged. Keep the torch flame's variation extremely subtle and do not let it move the torch or alter the character's pose.

CROSS-FRAME CONSISTENCY: all six frames must use exactly the same canvas size, character model, body proportions, subject scale, camera, perspective, side-facing direction, lighting, color palette, and composition. The character's feet must rest on one identical ground baseline in all six cells. Keep the head at the exact same screen coordinate in every frame. Do not resize, stretch, squash, crop, recenter, reposition, or fit-to-bounds any frame. Do not let the ribbons or flame affect character scale. Preserve the established muted Kucha mural palette, watercolor pigment layering, soft bleeding edges, aged mural texture, and restrained mineral colors.

NEGATIVE CONSTRAINTS: no head nodding, no head tilt, no head rotation, no gaze shift, no facial expression change, no neck bending, no body sway, no torso lean, no arm movement, no torch raising, no torch lowering, no foot movement, no walking, no stepping, no jumping, no skirt swishing, no dramatic ribbon whipping, no camera movement, no perspective change, no character redesign, no anime style, no chibi proportions, no glossy 3D, no neon colors, no extra character, no extra objects, no text, no watermark.

The result must read as one calm, almost motionless character breathing gently while her ribbons move softly in the air. Head stability is more important than visible motion.
```

## Generation result

- Output: 尚未生成；待在 Microsoft Image Creator 中使用上述提示词。
- Review: pending
- Rework: pending
- Current runtime mitigation: game holds existing neutral frame 00 while waiting for the replacement asset.

## Final Sprite Sheet

- Format: 288×576 px per frame; six frames = 1728×576 PNG.
- Final asset: 待生成；不得覆盖旧版帧，验收通过后再单独替换。

## Prompt change log

- 2026-12-28 — v2.0: 根据实际集成的六张旧帧检查结果重写 Idle。锁定头部、视线、颈部、手臂、火炬和脚底，只允许极轻微呼吸与飘带摆动；明确逐帧姿势和无点头约束。
