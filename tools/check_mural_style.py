from PIL import Image
import colorsys
im = Image.open(r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state1_damaged.png").convert("RGB")
w, h = im.size
s = im.resize((192, 108))
px = list(s.getdata())
sats = []; vals = []
for r, g, b in px:
    _, sa, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    sats.append(sa); vals.append(v)
sats.sort(); vals.sort(); n = len(sats)
print("size:", w, h)
print("saturation mean=%.3f p95=%.3f max=%.3f" % (sum(sats) / n, sats[int(n * 0.95)], sats[-1]))
print("value mean=%.3f p05=%.3f" % (sum(vals) / n, vals[int(n * 0.05)]))
print("high-sat(>0.55) ratio=%.3f" % (sum(1 for sa in sats if sa > 0.55) / n))
