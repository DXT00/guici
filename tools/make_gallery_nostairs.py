# -*- coding: utf-8 -*-
"""修补掉参考图自带楼梯，只保留程序化可走楼梯。
用楼梯斜带两侧的干净石壁/拱洞颜色做插值填充，不留楼梯边影。
"""
from PIL import Image, ImageFilter, ImageDraw

SRC = "assets/chapter01/backgrounds/cave/source/bg_cave_gallery_ref.jpg"
OUT = "assets/chapter01/backgrounds/cave/source/bg_cave_gallery_nostairs.jpg"

im = Image.open(SRC).convert("RGB")
w, h = im.size

# 楼梯斜带多边形（含栏杆与投影），外扩
poly = [(30, 760), (40, 660), (430, 380), (545, 380), (545, 470), (170, 760)]
mask = Image.new("L", (w, h), 0)
ImageDraw.Draw(mask).polygon(poly, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(10))

# 用大范围模糊的原图作为「去细节底色」，再叠一层从左侧石柱到下层大拱洞的水平色带
base = im.filter(ImageFilter.GaussianBlur(28))
bp = base.load()

# 采样几个干净锚点色
def avg(im_, x0, y0, r=14):
    p = im_.load(); s = [0, 0, 0]; n = 0
    for y in range(y0 - r, y0 + r):
        for x in range(x0 - r, x0 + r):
            if 0 <= x < im_.width and 0 <= y < im_.height:
                c = p[x, y]; s[0] += c[0]; s[1] += c[1]; s[2] += c[2]; n += 1
    return tuple(v / n for v in s)

c_pillar = avg(im, 55, 560)      # 左侧石柱
c_arch = avg(im, 480, 690)       # 下层拱洞内壁
c_band = avg(im, 620, 450)       # 回廊石梁

fill = base.copy()
fp = fill.load()
for y in range(360, 780):
    for x in range(20, 565):
        # 上部靠近回廊石梁、下部过渡到拱洞，横向从石柱过渡到拱洞
        tx = max(0.0, min(1.0, (x - 60) / 460))
        ty = max(0.0, min(1.0, (y - 400) / 340))
        c = [c_pillar[k] * (1 - tx) + c_arch[k] * tx for k in range(3)]
        # 顶缘融入石梁色
        tb = max(0.0, 1.0 - abs(y - 405) / 45)
        c = [c[k] * (1 - tb * 0.5) + c_band[k] * tb * 0.5 for k in range(3)]
        fp[x, y] = tuple(int(v) for v in c)

# 轻微叠加原图模糊底，保留石壁明暗起伏
blend = Image.blend(fill, base, 0.35).filter(ImageFilter.GaussianBlur(3))
out = Image.composite(blend, im, mask)
out.save(OUT, quality=92)
print("saved", out.size)
