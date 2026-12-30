# 采用用户定稿两幅（残缺/修复）作为 ML-CH1 状态1/状态3 正式资产
import colorsys
from PIL import Image, ImageDraw

SRC1 = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\source\ml_ch1_state1_damaged_final.jpg"
SRC3 = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\source\ml_ch1_state3_restored_final.jpg"
OUT1 = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state1_damaged.png"
OUT3 = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state3_restored.png"
OUTC = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_before_after.png"

a = Image.open(SRC1).convert("RGB").resize((1536, 864), Image.LANCZOS)
b = Image.open(SRC3).convert("RGB").resize((1536, 864), Image.LANCZOS)
a.save(OUT1, "PNG")
b.save(OUT3, "PNG")

# 前后对照
tw, th = 900, 506
ca = a.resize((tw, th), Image.LANCZOS)
cb = b.resize((tw, th), Image.LANCZOS)
canvas = Image.new("RGB", (tw*2 + 24, th + 52), (239, 227, 200))
canvas.paste(ca, (8, 44)); canvas.paste(cb, (tw + 16, 44))
d = ImageDraw.Draw(canvas)
d.text((14, 16), "状态1 · 残缺版", fill=(74, 60, 52))
d.text((tw + 22, 16), "状态3 · 修复复原版", fill=(74, 60, 52))
canvas.save(OUTC)

def stats(im, tag):
    s = im.resize((192, 108))
    sats = []; vals = []
    for r, g, bl in s.get_flattened_data():
        _, sa, v = colorsys.rgb_to_hsv(r/255, g/255, bl/255)
        sats.append(sa); vals.append(v)
    sats.sort(); vals.sort(); n = len(sats)
    print("%s: sat mean=%.3f p95=%.3f high(>0.55)=%.3f | val mean=%.3f" %
          (tag, sum(sats)/n, sats[int(n*0.95)], sum(1 for x in sats if x>0.55)/n, sum(vals)/n))

stats(a, "state1 damaged")
stats(b, "state3 restored")
print("saved:", OUT1, OUT3, OUTC)
