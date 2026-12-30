# 生成带坐标网格的定位图，用于精确圈定鹿身多边形
from PIL import Image, ImageDraw, ImageFont

src = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state3_restored.png"
out = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\forest_entry\preview\mural_grid.png"
im = Image.open(src).convert("RGB")
w, h = im.size
g = Image.new("RGBA", (w, h), (0, 0, 0, 0))
d = ImageDraw.Draw(g)
for x in range(0, w, 100):
    d.line([(x, 0), (x, h)], fill=(0, 200, 255, 120), width=1)
    d.text((x + 3, 4), str(x), fill=(0, 60, 120, 255))
for y in range(0, h, 100):
    d.line([(0, y), (w, y)], fill=(0, 200, 255, 120), width=1)
    d.text((4, y + 3), str(y), fill=(0, 60, 120, 255))
Image.alpha_composite(im.convert("RGBA"), g).convert("RGB").save(out)
print("grid:", out, w, h)
