# 修正叠层可见性：04 券顶下缘渐隐（只留顶部拱带，透出 01 天光峰柱）；02 瀑布适度增强
from PIL import Image

ROOT = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave"

# 04：下缘从 42% 高度起渐隐到 0，保留拱顶菱格、露出下方峰柱天光
p4 = ROOT + r"\midground\bg_cave_04_vault_diamonds.png"
im4 = Image.open(p4).convert("RGBA")
w, h = im4.size; a = im4.getchannel("A"); ap = a.load()
for y in range(h):
    t = y / h
    if t < 0.42: f = 1.0
    elif t > 0.74: f = 0.0
    else: f = 1.0 - (t - 0.42) / 0.32
    f = f * f * (3 - 2 * f)  # smoothstep
    for x in range(w):
        ap[x, y] = int(ap[x, y] * f)
im4.putalpha(a); im4.save(p4)
print("04 top-band fade done")

# 02：瀑布与山雾适度增强 alpha（原图偏淡），保留柔化不出现硬边
p2 = ROOT + r"\distant\bg_cave_02_waterfall_mist.png"
im2 = Image.open(p2).convert("RGBA")
a2 = im2.getchannel("A"); ap2 = a2.load()
for y in range(h):
    for x in range(w):
        v = ap2[x, y]
        if v > 0:
            ap2[x, y] = min(255, int(v * 1.45 + 12))
im2.putalpha(a2); im2.save(p2)
print("02 waterfall boost done")

# 预览合成（按当前层序与透明度）
ORDER = [
    ("distant/bg_cave_01_warm_sky_peaks.png", 1.0),
    ("distant/bg_cave_02_waterfall_mist.png", 0.95),
    ("midground/bg_cave_05_wall_arches.png", 0.92),
    ("midground/bg_cave_06_thousand_buddha_niches.png", 0.45),
    ("midground/bg_cave_04_vault_diamonds.png", 0.62),
    ("midground/bg_cave_03_apsara.png", 0.65),
]
comp = Image.open(ROOT + "\\" + ORDER[0][0]).convert("RGBA")
for rel, al in ORDER[1:]:
    lay = Image.open(ROOT + "\\" + rel).convert("RGBA")
    if al < 1.0:
        aa = lay.getchannel("A").point(lambda v, al=al: int(v * al))
        lay.putalpha(aa)
    comp = Image.alpha_composite(comp, lay)
out = ROOT + r"\source\bg_cave_stack_preview.png"
comp.convert("RGB").save(out)
print("stack preview:", out)
