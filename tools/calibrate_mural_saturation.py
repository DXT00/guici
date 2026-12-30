# 克制降饱和校准：把高饱和段压回低饱和矿物色范围，保留色彩层次与哑光质感
import colorsys
from PIL import Image

src = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state3_restored.png"
out = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state3_restored.png"
im = Image.open(src).convert("RGB")
w, h = im.size
px = im.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        hh, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
        # 软压缩：0.42 以下不动，以上渐近压到 ~0.52，避免鲜艳橙红/高饱和
        if s > 0.42:
            s = 0.42 + (s - 0.42) * 0.28
            # 轻微降低明度峰值、保留哑光
            v = v * 0.985
            r, g, b = colorsys.hsv_to_rgb(hh, s, v)
            px[x, y] = (int(r*255), int(g*255), int(b*255))
im.save(out, "PNG")

# 复验
s_img = im.resize((192, 108))
sats = []; vals = []
for r, g, b in s_img.get_flattened_data():
    _, sa, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
    sats.append(sa); vals.append(v)
sats.sort(); vals.sort(); n = len(sats)
print("after calibrate: size=%dx%d" % (w, h))
print("saturation mean=%.3f p95=%.3f max=%.3f" % (sum(sats)/n, sats[int(n*0.95)], sats[-1]))
print("value mean=%.3f p05=%.3f" % (sum(vals)/n, vals[int(n*0.05)]))
print("high-sat(>0.55) ratio=%.3f" % (sum(1 for sa in sats if sa > 0.55)/n))
