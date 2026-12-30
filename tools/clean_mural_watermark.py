# 清理生成壁画右下角水印，导出规范命名
import os, glob
from PIL import Image, ImageFilter

d = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural"
src = sorted(glob.glob(os.path.join(d, "制作一张*.png")))[-1]
im = Image.open(src).convert("RGB")
w, h = im.size
print("src:", os.path.basename(src), "size:", w, h)

# 右下角水印区域：取左侧同高度的一块等宽区域柔化后贴入，做渐变遮罩避免硬边
box = (int(w * 0.905), int(h * 0.90), w, h)
bw, bh = box[2] - box[0], box[3] - box[1]
donor = im.crop((box[0] - bw - 6, box[1], box[0] - 6, box[3])).filter(ImageFilter.GaussianBlur(0.8))
mask = Image.new("L", (bw, bh), 0)
md = ImageDraw.Draw(mask) if False else None
# 用像素渐变：从左向右渐入，从上向下渐入
mp = mask.load()
for y in range(bh):
    for x in range(bw):
        fx = min(1.0, x / (bw * 0.35))
        fy = min(1.0, y / (bh * 0.35))
        mp[x, y] = int(255 * min(fx, fy))
im.paste(donor, (box[0], box[1]), mask)

out = os.path.join(d, "ml_ch1_state1_damaged.png")
im.save(out, "PNG")
print("out:", out)
