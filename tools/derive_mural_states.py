# 基于用户定稿状态1(残缺)/状态3(复原) 派生状态2(显现)、状态4(回响)
# 构图 100% 锁定于定稿，不引入新元素，光效克制符合 art-style-guide 禁区
import math, random, colorsys
from PIL import Image, ImageDraw, ImageFilter

ROOT = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural"
S1 = ROOT + r"\ml_ch1_state1_damaged.png"
S3 = ROOT + r"\ml_ch1_state3_restored.png"
S2 = ROOT + r"\ml_ch1_state2_emerging.png"
S4 = ROOT + r"\ml_ch1_state4_echo.png"
S4_OV = ROOT + r"\ml_ch1_state4_echo_overlay.png"
CMP = ROOT + r"\ml_ch1_four_states.png"

a = Image.open(S1).convert("RGB")
b = Image.open(S3).convert("RGB")
W, H = a.size

# ---- 状态2：局部不均显现蒙版（中心先显、边缘仍残缺 + 低频手绘起伏）----
mw, mh = 256, 144
mask = Image.new("L", (mw, mh), 0)
mp = mask.load()
for y in range(mh):
    ny = y / mh
    for x in range(mw):
        nx = x / mw
        dist = math.sqrt(((nx - 0.50) / 0.58) ** 2 + ((ny - 0.48) / 0.62) ** 2)
        w = 0.50 + 0.18 * (1.0 - min(1.0, dist))
        w += 0.10 * math.sin(x / 12.0) * math.cos(y / 10.0) + 0.07 * math.sin((x + y) / 19.0)
        w = max(0.24, min(0.78, w))
        mp[x, y] = int(w * 255)
mask = mask.resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
s2 = Image.composite(b, a, mask)
s2.save(S2)

# ---- 状态4 透明回响叠层：克制的暖金辉晕 + 稀疏光尘 + 微亮入画菱格 ----
ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow, "RGBA")
cx, cy = int(W * 0.50), int(H * 0.44)
for r, al in [(420, 10), (300, 14), (180, 16), (90, 14)]:
    gd.ellipse((cx - r, cy - r * 0.72, cx + r, cy + r * 0.72), fill=(246, 224, 168, al))
glow = glow.filter(ImageFilter.GaussianBlur(45))
ov = Image.alpha_composite(ov, glow)

diamond = Image.new("RGBA", (W, H), (0, 0, 0, 0))
dd = ImageDraw.Draw(diamond, "RGBA")
dx, dy = int(W * 0.50), int(H * 0.47)
dd.polygon([(dx, dy - 26), (dx + 22, dy), (dx, dy + 26), (dx - 22, dy)], fill=(248, 232, 186, 70))
dd.ellipse((dx - 46, dy - 46, dx + 46, dy + 46), fill=(248, 232, 186, 18))
diamond = diamond.filter(ImageFilter.GaussianBlur(6))
ov = Image.alpha_composite(ov, diamond)

od = ImageDraw.Draw(ov, "RGBA")
random.seed(20261229)
for _ in range(95):
    px = int(W * (0.12 + 0.76 * random.random()))
    py = int(H * (0.16 + 0.70 * random.random()))
    if abs(px - cx) > 520 and random.random() < 0.6:
        continue
    rad = random.uniform(0.9, 2.1)
    al = random.randint(28, 72)
    od.ellipse((px - rad, py - rad, px + rad, py + rad), fill=(250, 238, 200, al))
ov.save(S4_OV)

s4 = Image.alpha_composite(b.convert("RGBA"), ov).convert("RGB")
s4.save(S4)

# 四状态对照图
imgs = [Image.open(p).convert("RGB") for p in (S1, S2, S3, S4)]
labels = ["状态1 · 残缺", "状态2 · 显现", "状态3 · 复原", "状态4 · 回响"]
tw, th = 760, 428
canvas = Image.new("RGB", (tw * 2 + 24, (th + 34) * 2 + 12), (239, 227, 200))
cd = ImageDraw.Draw(canvas)
for i, im in enumerate(imgs):
    col, row = i % 2, i // 2
    x = 8 + col * (tw + 8)
    y = 30 + row * (th + 34)
    canvas.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    cd.text((x + 4, y - 20), labels[i], fill=(74, 60, 52))
canvas.save(CMP)

def sat_stats(im, tag):
    tiny = im.resize((192, 108))
    sats = []
    for r, g, bl in tiny.get_flattened_data():
        _, sa, _ = colorsys.rgb_to_hsv(r/255, g/255, bl/255)
        sats.append(sa)
    sats.sort(); n = len(sats)
    print("%s: sat mean=%.3f p95=%.3f high(>0.55)=%.3f" %
          (tag, sum(sats)/n, sats[int(n*0.95)], sum(1 for x in sats if x > 0.55)/n))

sat_stats(s2, "state2 emerging")
sat_stats(s4, "state4 echo")
print("saved:", S2, S4, S4_OV, CMP)
