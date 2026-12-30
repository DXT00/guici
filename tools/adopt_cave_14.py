# -*- coding: utf-8 -*-
"""BG-CAVE-14 前景龟兹方柱转正：假透明棋盘 -> 真 alpha，裁 bbox，入 1536x864 画布，轻校暖色。"""
import os
from PIL import Image, ImageFilter

SRC = "assets/chapter01/backgrounds/cave/source/制作一张用于_2D_横版探索游戏_龟兹_壁中梦_的透明图层素_2026-12-29T14-39-27.png"
OUT = "assets/chapter01/backgrounds/cave/foreground/bg_cave_14_foreground_pillars.png"
PV = "assets/chapter01/backgrounds/cave/source/bg_cave_14_kizil_cutout_preview.png"
TW, TH = 1536, 864

im = Image.open(SRC).convert("RGB")
w, h = im.size
px = im.load()

# 1) 抠真透明：中性亮棋盘全透；柱体（偏暗或有暖色偏）保留
alpha = Image.new("L", (w, h), 0)
ap = alpha.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        chroma = max(r, g, b) - min(r, g, b)
        v = max(r, g, b) / 255.0
        if chroma <= 12 and v >= 0.76:
            a = 0                       # 灰白棋盘
        elif chroma <= 16 and v >= 0.80:
            a = int(max(0.0, min(1.0, (chroma - 10) / 8)) * 90)  # 过渡带
        else:
            a = 255                     # 柱体
        ap[x, y] = a
alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
alpha = alpha.filter(ImageFilter.GaussianBlur(0.6))
alpha = alpha.point(lambda a: 0 if a < 24 else a)

rgba = im.convert("RGBA")
rgba.putalpha(alpha)

# 2) 裁柱体 bbox（去水印与空边），留 8px 边距
bbox = alpha.getbbox()
if bbox:
    l = max(0, bbox[0] - 8); t = max(0, bbox[1] - 8)
    r = min(w, bbox[2] + 8); b = min(h, bbox[3] + 8)
    rgba = rgba.crop((l, t, r, b))

# 3) 等比缩放进 1536x864（高度优先），水平居中
bw, bh = rgba.size
scale = min(TW / bw, TH / bh)
nw, nh = max(1, int(bw * scale)), max(1, int(bh * scale))
rgba = rgba.resize((nw, nh), Image.LANCZOS)
canvas = Image.new("RGBA", (TW, TH), (0, 0, 0, 0))
canvas.paste(rgba, ((TW - nw) // 2, (TH - nh) // 2), rgba)

# 4) 轻校暖色（让灰褐偏暖赭，贴近基调；温和不破坏）
r, g, b, a = canvas.split()
r = r.point(lambda v: min(255, int(v * 1.06 + 4)))
b = b.point(lambda v: int(v * 0.94))
canvas = Image.merge("RGBA", (r, g, b, a))

canvas.save(OUT)

# 预览：铺暖灰底检查
bg = Image.new("RGBA", canvas.size, (205, 193, 170, 255))
Image.alpha_composite(bg, canvas).convert("RGB").save(PV)

ab = canvas.getchannel("A").getbbox()
print("saved", OUT, "alpha_bbox", ab)
