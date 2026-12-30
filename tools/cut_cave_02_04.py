# 02 抠瀑布与山雾透明层；04 抠拱形券顶菱格透明层（真实像素 + 平滑蒙版）
import math, colorsys
from PIL import Image, ImageFilter

SRC = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave\source"
DST = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\cave"
W, H = 1536, 864
SX, SY = W / 1360.0, H / 768.0

def load16(name):
    im = Image.open(name).convert("RGB")
    return im if im.size == (W, H) else im.resize((W, H), Image.LANCZOS)

def preview(rgba, name):
    p = Image.new("RGB", (W, H), (200, 190, 172))
    p.paste(rgba, (0, 0), rgba)
    p.save(SRC + "\\" + name)
    print("preview:", name)

# ============ 02：瀑布与山雾 ============
im2 = load16(SRC + "\\BG-CAVE-02.jpeg")
px2 = im2.load()
mask = Image.new("L", (W, H), 0)
mp = mask.load()
# 瀑布竖条（1360x768 坐标 -> 缩放）
fx, fy0, fy1 = 1075 * SX, 340 * SY, 495 * SY
fw = 56 * SX
# 底部水雾团
mx, my, mrx, mry = 1075 * SX, 505 * SY, 110 * SX, 62 * SY
# 山腰横向薄雾带
mist_y0, mist_y1 = 285 * SY, 360 * SY
for y in range(H):
    for x in range(W):
        a = 0.0
        # 瀑布竖条：横向高斯 + 纵向窗口（上淡入、下渐隐入雾）
        if abs(x - fx) < fw * 2.0 and fy0 - 20 < y < fy1 + 30:
            gx = math.exp(-((x - fx) / (fw * 0.85)) ** 2)
            gy = min(1.0, max(0.0, (y - (fy0 - 10)) / 28)) * min(1.0, max(0.0, (fy1 + 30 - y) / 70))
            a = max(a, gx * gy)
        # 底部水雾：径向柔和
        dx = (x - mx) / mrx; dy = (y - my) / mry
        d = math.sqrt(dx*dx + dy*dy)
        if d < 1.0:
            a = max(a, (1.0 - d) ** 1.6 * 0.85)
        # 山腰薄雾：横向极低透明带（全幅，只在山腰 y 区间）
        if mist_y0 < y < mist_y1:
            band = math.sin((y - mist_y0) / (mist_y1 - mist_y0) * math.pi)
            a = max(a, band * 0.16)
        mp[x, y] = int(max(0.0, min(1.0, a)) * 255)
# 白度加权：瀑布/雾是亮白低饱和，抑制灰青山体残留
m2 = mask.load(); p2 = im2.load()
for y in range(H):
    for x in range(W):
        a = m2[x, y]
        if a == 0: continue
        r, g, b = p2[x, y]
        _, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
        # 亮白度：明度高且饱和度低
        white = max(0.0, min(1.0, (v - 0.58) / 0.28)) * (1.0 - min(1.0, s / 0.35))
        m2[x, y] = int(a * (0.35 + 0.65 * white))
mask = mask.filter(ImageFilter.GaussianBlur(3))
rgba2 = im2.convert("RGBA"); rgba2.putalpha(mask)
out2 = DST + "\\distant\\bg_cave_02_waterfall_mist.png"
rgba2.save(out2); print("saved:", out2)
preview(rgba2, "bg_cave_02_cutout_preview.png")

# ============ 04：拱形券顶菱格饰带 ============
im4 = load16(SRC + "\\BG-CAVE-04.png")
mask4 = Image.new("L", (W, H), 0)
m4 = mask4.load()
# 上边界：拱弧，从左上 (0, 150*SY) 拱到中央顶点 (W/2, 0) 再向右上 (W, 150*SY)
# 保留拱弧以下、底部联珠带(约 y=660*SY)以上；拱弧上方两角透明
arc_edge = 150 * SY
bottom = 712 * SY   # 保留完整联珠纹带，裁掉最下方不完整的边饰
for y in range(H):
    for x in range(W):
        t = (x - W/2) / (W/2)
        arc_y = arc_edge * (t * t)            # 中央 0，两端 arc_edge
        if arc_y - 8 <= y <= bottom:
            # 顶部沿拱弧柔化 12px
            top_a = min(1.0, max(0.0, (y - arc_y + 8) / 14))
            bot_a = min(1.0, max(0.0, (bottom - y) / 26))
            m4[x, y] = int(min(top_a, bot_a) * 255)
mask4 = mask4.filter(ImageFilter.GaussianBlur(2))
rgba4 = im4.convert("RGBA"); rgba4.putalpha(mask4)
out4 = DST + "\\midground\\bg_cave_04_vault_diamonds.png"
rgba4.save(out4); print("saved:", out4)
preview(rgba4, "bg_cave_04_cutout_preview.png")
