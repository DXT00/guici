# -*- coding: utf-8 -*-
"""转正 BG-CAVE-07~16：08~16 中性亮棋盘假透明 -> 真 alpha，统一 1536x864；07 整幅不透明保留。
纯 Pillow，无额度消耗。
"""
import os
from PIL import Image, ImageFilter, ImageDraw

SRC = "assets/chapter01/backgrounds/cave/source"
DISTANT = "assets/chapter01/backgrounds/cave/distant"
MID = "assets/chapter01/backgrounds/cave/midground"
NEAR = "assets/chapter01/backgrounds/cave/near"
FORE = "assets/chapter01/backgrounds/cave/foreground"
ATMO = "assets/chapter01/backgrounds/cave/atmosphere"
for d in (DISTANT, MID, NEAR, FORE, ATMO):
    os.makedirs(d, exist_ok=True)

# 目标文件名与层
TARGET = {
    7:  (DISTANT, "bg_cave_07_pillar_hall.png", False),  # 整幅中心方柱窟内景（备选底图，不透明）
    8:  (MID,     "bg_cave_08_autumn_tree.png", True),
    9:  (NEAR,    "bg_cave_09_floor.png", True),
    10: (NEAR,    "bg_cave_10_stairs.png", True),
    11: (NEAR,    "bg_cave_11_upper_gallery.png", True),
    12: (NEAR,    "bg_cave_12_lower_passage.png", True),
    13: (NEAR,    "bg_cave_13_gates.png", True),
    14: (FORE,    "bg_cave_14_western_columns_UNUSED.png", True),  # 弃用：西方圆柱
    15: (FORE,    "bg_cave_15_foreground_rocks.png", True),
    16: (ATMO,    "bg_cave_16_mist_dust.png", True),
}
TW, TH = 1536, 864


def cut_alpha(im, idx):
    """中性亮棋盘底 -> 真透明。按通道色偏 + 亮度判据，兼容浅色主体。"""
    im = im.convert("RGB")
    w, h = im.size
    px = im.load()
    alpha = Image.new("L", (w, h), 0)
    ap = alpha.load()
    # 雾层(16)整体极淡，用更宽松的半透明保留
    loose = idx in (16,)
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            chroma = max(r, g, b) - min(r, g, b)
            v = max(r, g, b) / 255.0
            if loose:
                # 雾带：中性亮棋盘全透，其余保留可见的淡雾（雾本就淡，稍加强）
                if chroma <= 10 and v >= 0.78:
                    a = 0
                elif chroma <= 16 and v >= 0.80:
                    a = int(max(0.0, min(1.0, (v - 0.78) / 0.10)) * 95)
                else:
                    a = int(max(0.0, min(1.0, (chroma - 5) / 14 + (0.78 - v) * 3.5)) * 255)
            else:
                # 棋盘：中性(chroma<=12)且亮(v>=0.76) -> 全透
                if chroma <= 12 and v >= 0.76:
                    a = 0
                elif chroma <= 16 and v >= 0.80:
                    # 接近棋盘的浅灰过渡带：低透明
                    a = int(max(0.0, min(1.0, (chroma - 10) / 8)) * 90)
                else:
                    # 主体（有色偏或偏暗）：不透明
                    a = 255
            ap[x, y] = max(0, min(255, a))
    # 开运算去孤立点 + 轻微羽化
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.6))
    # 清除极低 alpha 残点
    alpha = alpha.point(lambda a: 0 if a < 24 else a)
    rgba = im.convert("RGBA")
    rgba.putalpha(alpha)
    return rgba


def make_preview(rgba, path):
    """铺暖灰底检查透明边缘"""
    bg = Image.new("RGBA", rgba.size, (205, 193, 170, 255))
    Image.alpha_composite(bg, rgba).convert("RGB").save(path)


previews = []
for idx in range(7, 17):
    src = os.path.join(SRC, f"BG-CAVE-{idx:02d}.png")
    out_dir, name, transparent = TARGET[idx]
    im = Image.open(src)
    if transparent:
        rgba = cut_alpha(im, idx)
    else:
        rgba = im.convert("RGBA")
    rgba = rgba.resize((TW, TH), Image.LANCZOS)
    out_path = os.path.join(out_dir, name)
    rgba.save(out_path)
    pv = os.path.join(SRC, f"bg_cave_{idx:02d}_cutout_preview.png")
    make_preview(rgba, pv)
    previews.append((idx, pv))
    bbox = rgba.getchannel("A").getbbox()
    print(f"{idx:02d} -> {out_path}  alpha_bbox={bbox}")

# 抠图预览拼图（3列）
cols, rows = 3, 3
pw, ph = 512, 288
sheet = Image.new("RGB", (cols * pw, rows * (ph + 20)), (230, 224, 210))
d = ImageDraw.Draw(sheet)
for k, (idx, pv) in enumerate(previews[1:]):  # 跳过 07 整幅
    r, c = divmod(k, cols)
    thumb = Image.open(pv).convert("RGB").resize((pw, ph))
    sheet.paste(thumb, (c * pw, r * (ph + 20) + 20))
    d.text((c * pw + 6, r * (ph + 20) + 3), f"BG-CAVE-{idx:02d}", fill=(60, 45, 35))
sheet.save(os.path.join(SRC, "bg_cave_08_16_cutout_sheet.png"))
print("sheet saved")
