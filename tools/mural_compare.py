from PIL import Image, ImageDraw
import colorsys

ref = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\source\ml_ch1_reference_damaged.jpg"
res = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state3_restored.png"
out = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_before_after.png"

a = Image.open(ref).convert("RGB")
b = Image.open(res).convert("RGB")
tw, th = 900, 506
a = a.resize((tw, th), Image.LANCZOS)
b = b.resize((tw, th), Image.LANCZOS)
canvas = Image.new("RGB", (tw * 2 + 24, th + 52), (239, 227, 200))
canvas.paste(a, (8, 44))
canvas.paste(b, (tw + 16, 44))
d = ImageDraw.Draw(canvas)
d.text((14, 16), "残缺版（构图参考）", fill=(74, 60, 52))
d.text((tw + 22, 16), "修复上色版（完整状态）", fill=(74, 60, 52))
canvas.save(out)

# 色板验收（修复版）
s = Image.open(res).convert("RGB").resize((192, 108))
sats = []; vals = []
for r, g, bl in s.get_flattened_data():
    _, sa, v = colorsys.rgb_to_hsv(r/255, g/255, bl/255)
    sats.append(sa); vals.append(v)
sats.sort(); vals.sort(); n = len(sats)
print("restored size:", Image.open(res).size)
print("saturation mean=%.3f p95=%.3f max=%.3f" % (sum(sats)/n, sats[int(n*0.95)], sats[-1]))
print("value mean=%.3f p05=%.3f" % (sum(vals)/n, vals[int(n*0.05)]))
print("high-sat(>0.55) ratio=%.3f" % (sum(1 for sa in sats if sa > 0.55)/n))
print("before-after:", out)
