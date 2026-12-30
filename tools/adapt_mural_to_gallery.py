# -*- coding: utf-8 -*-
"""把定稿鹿王壁画四状态适配进新建筑图的右下壁画框（1360x768，框内区 x1008~1300 / y411~600）。

做法：取建筑图框内原生石灰墙面作底，把鹿王壁画做暖金低饱和/降对比后按状态以不同透明度
叠回石灰墙上（残缺态露出更多旧泥墙、回响态更完整），四周羽化到纯灰墙像素 -> 贴回时无缝。
"""
import os, random
from PIL import Image, ImageEnhance

SRC_DIR = "assets/chapter01/props/mural"
BG = "assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png"
OUT_DIR = "assets/chapter01/backgrounds/cave/near"
os.makedirs(OUT_DIR, exist_ok=True)

# 框内区（取 2px 内缩，避开磨损框线）
PANEL = (1008, 411, 1300, 600)      # 292 x 189
TW, TH = 584, 378                    # 2x
TARGET_RATIO = TW / TH               # 1.545

STATES = [
    ("ml_ch1_state1_damaged.png",  "ml_ch1_gallery_s1.png", 0.62),
    ("ml_ch1_state2_emerging.png", "ml_ch1_gallery_s2.png", 0.80),
    ("ml_ch1_state3_restored.png", "ml_ch1_gallery_s3.png", 0.93),
    ("ml_ch1_state4_echo.png",     "ml_ch1_gallery_s4.png", 0.97),
]

random.seed(42)


def grade(im):
    im = ImageEnhance.Color(im).enhance(0.86)
    im = ImageEnhance.Contrast(im).enhance(0.92)
    warm = Image.new("RGB", (TW, TH), (228, 194, 150))
    im = Image.blend(im, warm, 0.18)
    return im


def main():
    bg = Image.open(BG).convert("RGB")
    plaster = bg.crop(PANEL).resize((TW, TH), Image.LANCZOS)
    for src, dst, op in STATES:
        im = Image.open(os.path.join(SRC_DIR, src)).convert("RGB")
        w, h = im.size
        cw = min(w, int(h * TARGET_RATIO))
        ch = min(h, int(w / TARGET_RATIO))
        x0 = (w - cw) // 2
        y0 = (h - ch) // 2
        im = im.crop((x0, y0, x0 + cw, y0 + ch)).resize((TW, TH), Image.LANCZOS)
        im = grade(im)
        mp = im.load()
        pp = plaster.load()
        out = Image.new("RGB", (TW, TH))
        opx = out.load()
        feather = 14
        for y in range(TH):
            for x in range(TW):
                d = min(x, y, TW - 1 - x, TH - 1 - y)
                fade = min(1.0, d / feather)
                a = op * fade
                mr, mg, mb = mp[x, y]
                pr, pg, pb = pp[x, y]
                n = random.randint(-4, 4)
                r = pr + (mr - pr) * a + n
                g = pg + (mg - pg) * a + n
                b = pb + (mb - pb) * a + n
                opx[x, y] = (max(0, min(255, int(r))), max(0, min(255, int(g))), max(0, min(255, int(b))))
        out.save(os.path.join(OUT_DIR, dst))
        print("adapted", dst, out.size)


if __name__ == "__main__":
    main()
