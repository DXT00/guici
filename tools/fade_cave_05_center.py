# 05 石壁层理与侧室拱门：中央渐隐透明，露出 01/02 的暖金天光峰柱，两侧拱门保留
from PIL import Image

P = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\midground\bg_cave_05_wall_arches.png"
im = Image.open(P).convert("RGBA")
w, h = im.size
a = im.getchannel("A")
ap = a.load()
for y in range(h):
    for x in range(w):
        t = x / w
        # 中央 0.30~0.70 全透，0.18~0.30 与 0.70~0.82 线性过渡，两侧保留
        if t < 0.18 or t > 0.82:
            f = 1.0
        elif t < 0.30:
            f = (0.30 - t) / 0.12
        elif t > 0.70:
            f = (t - 0.70) / 0.12
        else:
            f = 0.0
        ap[x, y] = int(ap[x, y] * f)
im.putalpha(a)
im.save(P)

prev = Image.new("RGB", (w, h), (206, 190, 168))
prev.paste(im, (0, 0), im)
prev.save(r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\source\bg_cave_05_centerfade_preview.png")
print("updated:", P)
