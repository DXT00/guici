# BG-CAVE-03：假透明棋盘/灰底 → 真透明 RGBA，并扩展为 16:9（飞天置右上）
import colorsys
from PIL import Image, ImageFilter

SRC = r"C:\Users\Administrator\Downloads\BG-CAVE-03.png"
OUT = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\midground\bg_cave_03_apsara.png"
PREV = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\source\bg_cave_03_cutout_preview.png"

im = Image.open(SRC).convert("RGB")
w, h = im.size
px = im.load()

# 生成真 alpha：中性灰底(棋盘/水印)全透；有色偏的淡彩与彩色主体保留；深色线稿不透明
alpha = Image.new("L", (w, h), 0)
ap = alpha.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        _, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
        chroma = max(r, g, b) - min(r, g, b)   # 通道色偏：灰底≈0，淡彩>8
        if v < 0.42:
            a = 255                              # 深色轮廓/发髻/线描
        elif chroma <= 7 and v > 0.5:
            a = 0                                # 中性灰底 → 全透
        else:
            a = int(max(0.0, min(1.0, (s - 0.04) / 0.14)) * 255)
            a = max(a, 150)                      # 有色偏一律保留可见
        ap[x, y] = a
# 轻微收边去灰白残边
alpha = alpha.filter(ImageFilter.MinFilter(3))

# 清理：开运算去孤立噪点；半透明区中值滤波压水印灰斑（不动不透明主体线描）
alpha = alpha.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.5))
rgba0 = im.convert("RGBA")
soft = alpha.point(lambda v: 255 - v if v < 250 else 0).filter(ImageFilter.GaussianBlur(2))
rgb_med = im.filter(ImageFilter.MedianFilter(5))
rgb_clean = Image.composite(rgb_med, im, soft)
rgba = rgb_clean.convert("RGBA")
alpha = alpha.point(lambda v: 0 if v < 30 else v)   # 清掉零星极淡残点
rgba.putalpha(alpha)

# 裁到主体 bbox（按较实区域计算，避免零星残点扩大范围）
hard = alpha.point(lambda v: 255 if v >= 90 else 0)
bbox = hard.getbbox()
pad = 24
bbox = (max(0, bbox[0]-pad), max(0, bbox[1]-pad), min(w, bbox[2]+pad), min(h, bbox[3]+pad))
print("bbox:", bbox)
cut = rgba.crop(bbox)
cw, ch = cut.size

# 16:9 画布，飞天置右上：高约 86%，宽不超过 56%
CW, CH = 1536, 864
scale = min((CH * 0.86) / ch, (CW * 0.56) / cw)
nw, nh = int(cw * scale), int(ch * scale)
cut = cut.resize((nw, nh), Image.LANCZOS)
canvas = Image.new("RGBA", (CW, CH), (0, 0, 0, 0))
canvas.paste(cut, (CW - nw - 12, 26), cut)
canvas.save(OUT)
print("out:", OUT, canvas.size, "figure:", nw, "x", nh)

# 预览：铺暖灰底便于检查边缘质量
prev = Image.new("RGB", (CW, CH), (200, 190, 172))
prev.paste(canvas, (0, 0), canvas)
prev.save(PREV)
print("preview:", PREV)
