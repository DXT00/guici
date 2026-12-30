# 6 张 BG-CAVE 原图总览（3x2 拼图 + 尺寸/模式）
import os
from PIL import Image, ImageDraw

ROOT = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\source"
names = ["BG-CAVE-01.png","BG-CAVE-02.jpeg","BG-CAVE-03.png",
         "BG-CAVE-04.png","BG-CAVE-05.png","BG-CAVE-06.png"]
tw, th = 560, 315
canvas = Image.new("RGB", (tw*3 + 32, (th+30)*2 + 12), (239,227,200))
d = ImageDraw.Draw(canvas)
for i, n in enumerate(names):
    p = os.path.join(ROOT, n)
    im = Image.open(p).convert("RGB")
    print(n, im.size, Image.open(p).mode)
    col, row = i % 3, i // 3
    x = 8 + col*(tw+8); y = 26 + row*(th+30)
    canvas.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    d.text((x+4, y-20), n, fill=(74,60,52))
out = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\source\bg_cave_overview.png"
canvas.save(out)
print("overview:", out)
