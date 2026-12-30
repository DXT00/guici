# 诊断图：6 张正式层各自铺满画幅的样子（暖灰底）+ 当前叠层合成
import os
from PIL import Image, ImageDraw

ROOT = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave"
layers = [
    ("01 暖金峰柱(底)", "distant/bg_cave_01_warm_sky_peaks.png"),
    ("02 瀑布山雾", "distant/bg_cave_02_waterfall_mist.png"),
    ("05 石壁拱门", "midground/bg_cave_05_wall_arches.png"),
    ("06 千佛小龛", "midground/bg_cave_06_thousand_buddha_niches.png"),
    ("04 券顶菱格", "midground/bg_cave_04_vault_diamonds.png"),
    ("03 飞天", "midground/bg_cave_03_apsara.png"),
]
tw, th = 480, 270
canvas = Image.new("RGB", (tw*3 + 32, (th+30)*2 + 12), (239,227,200))
d = ImageDraw.Draw(canvas)
for i, (label, rel) in enumerate(layers):
    im = Image.open(os.path.join(ROOT, rel)).convert("RGBA")
    bg = Image.new("RGB", im.size, (206,192,172))
    bg.paste(im, (0,0), im)
    col, row = i % 3, i // 3
    x = 8 + col*(tw+8); y = 26 + row*(th+30)
    canvas.paste(bg.resize((tw, th), Image.LANCZOS), (x, y))
    d.text((x+4, y-20), label, fill=(74,60,52))
out = ROOT + r"\source\bg_cave_layers_diagnostic.png"
canvas.save(out)
print("diagnostic:", out)
