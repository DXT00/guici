# 清理生成壁画右下角 AI生成 水印，导出正式命名
import os
from PIL import Image, ImageFilter

src = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\严格以输入图为唯一构图与造型参考_修复并上色这幅古代龟兹佛教_2026-12-29T11-17-43.png"
out = r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state3_restored.png"
im = Image.open(src).convert("RGB")
w, h = im.size
print("src size:", w, h)

# 右下角水印：取左侧等宽相邻块柔化后贴入，渐变遮罩避免硬边
box = (int(w * 0.905), int(h * 0.895), w, h)
bw, bh = box[2] - box[0], box[3] - box[1]
donor = im.crop((box[0] - bw - 4, box[1], box[0] - 4, box[3])).filter(ImageFilter.GaussianBlur(0.6))
mask = Image.new("L", (bw, bh), 0)
mp = mask.load()
for y in range(bh):
    for x in range(bw):
        fx = min(1.0, x / (bw * 0.35))
        fy = min(1.0, y / (bh * 0.35))
        mp[x, y] = int(255 * min(fx, fy))
im.paste(donor, (box[0], box[1]), mask)
im.save(out, "PNG")
print("out:", out)
