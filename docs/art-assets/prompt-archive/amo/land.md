# 阿墨 / 落地（Land）

- Character ID: `amo`
- Action ID: `land`
- Prompt version: v2.1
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
Create a six-frame 2D LAND animation for the exact same Amo character in the reference images. Preserve her face, teal hair bun, burgundy dress, ribbons, torch, side profile facing right, watercolor Kucha mural style and established proportions. Use jump frame 05 for character identity and idle frame 00 for the final standing pose.

MANDATORY GRID: One square 1024×1024 image, EXACTLY 3 COLUMNS × 2 ROWS, six equal portrait cells (about 341×512 px each). Frames 1–3 on the top row, left to right; frames 4–6 on the bottom row, left to right. One full-body pose per cell. No gaps, borders, labels or text. Do not use 1×6, 6×1 or any other layout.

ACTION: one gentle landing, played once:
1 top-left: feet touch ground, knees slightly bent.
2 top-middle: knees and hips bend further to absorb impact.
3 top-right: lowest, balanced compression; no deep crouch.
4 bottom-left: legs begin extending; torso rises.
5 bottom-middle: nearly upright; ribbons and dress settle subtly.
6 bottom-right: match idle frame 00 exactly; stable standing pose.

Keep the same model, scale, camera, perspective and facing in every cell. Feet share one ground baseline and fixed bottom-center anchor. Never resize, stretch, crop, recenter or shift the whole character. Only natural joint poses may change. Head follows the torso subtly; no independent nod. Keep the torch securely held and nearly upright.

Negative: no extra characters, duplicate poses, motion trails, foot sliding, steps, second jump, exaggerated bounce, head tilt, gaze change, torch swing, costume redesign, scale changes, camera changes, irregular grid, text or watermark.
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

- 2026-12-28 — v2.0: 修正 Land 提示词的版式要求，明确强制 1024×1024、3列×2行、六格。\n- 2026-12-28 — v2.1: 按 Microsoft Image Creator 拦截反馈大幅精简提示词，保留网格、六帧动作、角色一致性和锚点约束。