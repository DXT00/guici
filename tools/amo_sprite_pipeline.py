#!/usr/bin/env python3
"""Build Amo transparent animation sheets from user-supplied 3x2 source images.

The script intentionally fails closed when segmentation or fit would crop content.
It never overwrites the source images.
"""
from __future__ import annotations
import json, statistics, sys
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
ACTIONS = ("idle", "walk", "jump", "land", "torch", "interact")
CELL_W, CELL_H = 288, 576
ANCHOR = (144, 576)
TARGET_HEIGHT = 410
GRID_COLS, GRID_ROWS = 3, 2


def source_for(action: str) -> Path:
    folder = ROOT / "assets" / "amo" / action
    candidates = sorted((folder / "source").glob("*_source.png"))
    if not candidates:
        candidates = sorted(folder.glob("*_source.png"))
    if len(candidates) != 1:
        raise RuntimeError(f"{action}: expected exactly one *_source.png, found {len(candidates)}")
    return candidates[0]


def split_cells(image: Image.Image):
    w, h = image.size
    if w != 1024 or h != 1024:
        raise RuntimeError(f"Expected 1024x1024 source, got {w}x{h}")
    # Use the verified 3x2 composition grid with rounded fractional boundaries;
    # do not use a constant integer 341px crop that loses the final column.
    xs = [round(i * w / GRID_COLS) for i in range(GRID_COLS + 1)]
    ys = [round(i * h / GRID_ROWS) for i in range(GRID_ROWS + 1)]
    cells = []
    for row in range(GRID_ROWS):
        for col in range(GRID_COLS):
            cells.append(image.crop((xs[col], ys[row], xs[col + 1], ys[row + 1])))
    return cells


def clean_speckles(image: Image.Image) -> Image.Image:
    """Remove tiny detached segmentation islands while retaining soft watercolor edges."""
    rgba = np.asarray(image.convert("RGBA")).copy()
    alpha = rgba[:, :, 3]
    foreground = alpha >= 40
    labels, count = ndimage.label(foreground, structure=np.ones((3, 3), dtype=np.uint8))
    if count == 0:
        return image
    sizes = np.bincount(labels.ravel())
    largest = int(sizes[1:].max())
    minimum = max(24, int(largest * 0.0008))
    keep = sizes >= minimum
    keep[0] = False
    mask = keep[labels]
    # A two-pixel dilation keeps antialiased edges around accepted components.
    mask = ndimage.binary_dilation(mask, iterations=2)
    rgba[:, :, 3] = np.where(mask, alpha, 0).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def alpha_bbox(image: Image.Image):
    alpha = image.getchannel("A")
    # Ignore low-alpha paper noise but retain antialiased watercolor edges.
    mask = alpha.point(lambda p: 255 if p >= 24 else 0)
    return mask.getbbox()


def main():
    session = new_session("u2net")
    extracted = {}
    reference_heights = []
    reference_widths = []
    for action in ACTIONS:
        src = source_for(action)
        raw = Image.open(src).convert("RGBA")
        cells = split_cells(raw)
        frames = []
        for idx, cell in enumerate(cells):
            # Existing transparent source pixels remain available to rembg.
            cut = remove(cell, session=session, alpha_matting=True,
                         alpha_matting_foreground_threshold=235,
                         alpha_matting_background_threshold=12,
                         alpha_matting_erode_size=8)
            cut = clean_speckles(cut.convert("RGBA"))
            bbox = alpha_bbox(cut)
            if not bbox:
                raise RuntimeError(f"{action} frame {idx}: segmentation returned an empty frame")
            x0, y0, x1, y1 = bbox
            subject = cut.crop(bbox)
            if action in ("idle", "walk", "jump", "torch"):
                reference_heights.append(subject.height)
                reference_widths.append(subject.width)
            frames.append(subject)
        extracted[action] = frames

    if not reference_heights:
        raise RuntimeError("No reference poses available for common character scale")
    median_height = statistics.median(reference_heights)
    # One shared scale across the four character-reference actions. Fit both axes
    # with safety padding; never shrink individual frames independently.
    max_reference_width = max(reference_widths)
    max_reference_height = max(reference_heights)
    scale = min(
        TARGET_HEIGHT / median_height,
        (CELL_W - 24) / max_reference_width,
        (CELL_H - 24) / max_reference_height,
    )

    manifest = {
        "character": "amo", "frameWidth": CELL_W, "frameHeight": CELL_H,
        "anchor": {"x": ANCHOR[0], "y": ANCHOR[1]},
        "targetVisibleHeight": round(median_height * scale), "referenceMedianHeight": median_height,
        "scale": scale, "actions": {}
    }

    for action, frames in extracted.items():
        action_dir = ROOT / "assets" / "amo" / action
        frames_dir = action_dir / "frames"
        frames_dir.mkdir(parents=True, exist_ok=True)
        sheet = Image.new("RGBA", (CELL_W * len(frames), CELL_H), (0, 0, 0, 0))
        frame_meta = []
        for idx, subject in enumerate(frames):
            nw, nh = round(subject.width * scale), round(subject.height * scale)
            if nw > CELL_W or nh > CELL_H:
                raise RuntimeError(
                    f"{action} frame {idx}: normalized subject {nw}x{nh} exceeds "
                    f"{CELL_W}x{CELL_H}; refusing to crop or independently shrink it"
                )
            resized = subject.resize((nw, nh), Image.Resampling.LANCZOS)
            canvas = Image.new("RGBA", (CELL_W, CELL_H), (0, 0, 0, 0))
            # The normalized subject's lower-center point is the fixed root anchor.
            px = ANCHOR[0] - nw // 2
            py = ANCHOR[1] - nh
            canvas.alpha_composite(resized, (px, py))
            frame_path = frames_dir / f"amo_{action}_{idx:02d}.png"
            canvas.save(frame_path, optimize=True)
            sheet.alpha_composite(canvas, (idx * CELL_W, 0))
            frame_meta.append({
                "index": idx, "file": str(frame_path.relative_to(ROOT)),
                "canvas": [CELL_W, CELL_H], "anchor": list(ANCHOR),
                "bbox": [px, py, px + nw, py + nh]
            })
        sheet_path = action_dir / f"amo_{action}.png"
        sheet.save(sheet_path, optimize=True)
        manifest["actions"][action] = {
            "count": len(frames), "fps": {"idle": 3, "walk": 8, "jump": 7,
            "land": 12, "torch": 5, "interact": 10}[action],
            "playback": "one-shot" if action in ("land", "interact") else "loop",
            "sheet": str(sheet_path.relative_to(ROOT)), "frames": frame_meta
        }

    config_path = ROOT / "assets" / "amo" / "amo_animations.json"
    config_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    validate(manifest)
    print(json.dumps({"status": "ok", "config": str(config_path), "scale": scale,
                      "referenceMedianHeight": median_height,
                      "sheets": {a: v["sheet"] for a, v in manifest["actions"].items()}},
                     ensure_ascii=False, indent=2))


def validate(manifest):
    for action, spec in manifest["actions"].items():
        sheet = Image.open(ROOT / spec["sheet"])
        expected = (spec["count"] * CELL_W, CELL_H)
        if sheet.size != expected or sheet.mode != "RGBA":
            raise RuntimeError(f"{action}: expected RGBA {expected}, got {sheet.mode} {sheet.size}")
        for frame in spec["frames"]:
            im = Image.open(ROOT / frame["file"])
            if im.size != (CELL_W, CELL_H) or im.mode != "RGBA":
                raise RuntimeError(f"{frame['file']}: invalid frame format {im.mode} {im.size}")
            if tuple(frame["anchor"]) != ANCHOR:
                raise RuntimeError(f"{frame['file']}: invalid anchor")
    print("Amo sprite validation passed: 36 RGBA frames and six sheets.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"AMO_PIPELINE_ERROR: {exc}", file=sys.stderr)
        raise
