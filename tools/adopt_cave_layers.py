# 转正 BG-CAVE-01/02/04/05/06：统一 1536x864；05/06 假透明棋盘转真 alpha
import os, colorsys
from PIL import Image, ImageFilter

SRC = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\source"
DST = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave"
W, H = 1536, 864

def load(src_name):
    im = Image.open(os.path.join(SRC, src_name)).convert("RGB")
    return im if im.size == (W, H) else im.resize((W, H), Image.LANCZOS)

def save(im, sub, name):
    out = os.path.join(DST, sub, name)
    im.save(out, "PNG")
    print("saved:", out, im.mode, im.size)
    return out

def cut_fake_transparency(im):
    """RGB 假透明棋盘 -> 真 RGBA：中性灰棋盘全透，有色偏/深色主体保留"""
    px = im.load(); w, h = im.size
    alpha = Image.new("L", (w, h), 0); ap = alpha.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            _, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
            chroma = max(r, g, b) - min(r, g, b)
            if chroma <= 9 and v > 0.45:   # 中性灰棋盘/水印底 -> 全透
                a = 0
            elif v < 0.40:                 # 深色轮廓/门洞阴影 -> 不透明
                a = 255
            else:
                a = int(max(0.0, min(1.0, (s - 0.04) / 0.12)) * 255)
                a = max(a, 170)
            ap[x, y] = a
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.5))
    alpha = alpha.point(lambda v: 0 if v < 30 else v)
    rgba = im.convert("RGBA"); rgba.putalpha(alpha)
    return rgba

# 01 远景底图（不透明）
save(load("BG-CAVE-01.png"), "distant", "bg_cave_01_warm_sky_peaks.png")
# 02 带瀑布远景（不透明，完整保留）
save(load("BG-CAVE-02.jpeg"), "distant", "bg_cave_02_waterfall_vista.png")
# 04 券顶菱格本生饰带（不透明整幅；拱形外为墙顶，按提示词本层透明，需另抠——先保留完整版）
save(load("BG-CAVE-04.png"), "midground", "bg_cave_04_vault_diamonds.png")
# 05 石壁层理与侧室拱门（抠真透明）
save(cut_fake_transparency(load("BG-CAVE-05.png")), "midground", "bg_cave_05_wall_arches.png")
# 06 千佛小龛壁面（抠真透明）
save(cut_fake_transparency(load("BG-CAVE-06.png")), "midground", "bg_cave_06_thousand_buddha_niches.png")

# 预览 05/06 抠图效果（铺暖灰底）
for src_name, prev_name in [("bg_cave_05_wall_arches.png", "bg_cave_05_cutout_preview.png"),
                            ("bg_cave_06_thousand_buddha_niches.png", "bg_cave_06_cutout_preview.png")]:
    rgba = Image.open(os.path.join(DST, "midground", src_name)).convert("RGBA")
    prev = Image.new("RGB", (W, H), (200, 190, 172))
    prev.paste(rgba, (0, 0), rgba)
    prev.save(os.path.join(SRC, prev_name))
    print("preview:", prev_name)
