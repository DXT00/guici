# 精确局部改色：仅替换鹿身内「彩色斑块」像素为米白，保留原有米白与深色轮廓，叠加细点斑；多边形外 100% 不动
import colorsys, random, math
from PIL import Image, ImageDraw, ImageFilter

W, H = 1536, 864
BASE = (214, 198, 166)   # 米白/浅黄矿物底
SPOT = (120, 86, 66)     # 深褐点斑

def clean_watermark(im):
    w, h = im.size
    box = (int(w*0.905), int(h*0.895), w, h)
    bw, bh = box[2]-box[0], box[3]-box[1]
    donor = im.crop((box[0]-bw-4, box[1], box[0]-4, box[3])).filter(ImageFilter.GaussianBlur(0.6))
    mask = Image.new("L", (bw, bh), 0); mp = mask.load()
    for y in range(bh):
        for x in range(bw):
            mp[x, y] = int(255*min(1.0, x/(bw*0.35), y/(bh*0.35)))
    im.paste(donor, (box[0], box[1]), mask)
    return im

def calibrate(im):
    px = im.load()
    for y in range(H):
        for x in range(W):
            r, g, b = px[x, y]
            hh, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
            if s > 0.42:
                s = 0.42 + (s-0.42)*0.28
                v *= 0.985
                r, g, b = colorsys.hsv_to_rgb(hh, s, v)
                px[x, y] = (int(r*255), int(g*255), int(b*255))
    return im

# 贴合鹿身真实背腹线的多边形（略含轮廓内沿），圈定「允许改色」范围
POLYS = [
    # 中央站立鹿：颈下 + 躯干
    [(778,388),(800,370),(840,358),(890,356),(935,366),(964,390),(972,420),
     (968,448),(945,468),(900,478),(848,476),(810,458),(788,428),(776,406)],
    # 左侧低头鹿：躯干
    [(270,352),(295,322),(345,308),(405,306),(455,314),(486,332),(498,360),
     (496,392),(472,414),(420,420),(360,412),(310,400),(278,380)],
]

def recolor(im):
    mask = Image.new("L", (W, H), 0)
    md = ImageDraw.Draw(mask)
    for poly in POLYS:
        md.polygon(poly, fill=255)
    mpx = mask.load(); px = im.load()
    changed = 0
    for y in range(H):
        for x in range(W):
            if mpx[x, y] < 128: continue
            r, g, b = px[x, y]
            hh, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
            L = (0.299*r + 0.587*g + 0.114*b)/255.0
            if L < 0.30: continue          # 深色轮廓线保留
            if s <= 0.24: continue         # 已是米白/低饱和，保持不动
            # 彩色斑块 -> 米白/浅黄，按原明暗调制、保留灰泥颗粒
            k = 0.76 + 0.24*min(1.0, L/0.82)
            nr = BASE[0]*k*0.90 + r*0.10
            ng = BASE[1]*k*0.90 + g*0.10
            nb = BASE[2]*k*0.90 + b*0.10
            px[x, y] = (int(nr), int(ng), int(nb))
            changed += 1

    # 细密点斑（贴合多边形内缩区，仅落在浅色鹿身上）
    inner = Image.new("L", (W, H), 0)
    ImageDraw.Draw(inner).polygon
    idraw = ImageDraw.Draw(inner)
    for poly in POLYS:
        cx = sum(p[0] for p in poly)/len(poly); cy = sum(p[1] for p in poly)/len(poly)
        shrunk = [(int(cx+(px0-cx)*0.84), int(cy+(py0-cy)*0.84)) for px0, py0 in poly]
        idraw.polygon(shrunk, fill=255)
    ipx = inner.load()
    random.seed(20261229)
    sd = ImageDraw.Draw(im, "RGBA")
    cnt = 0
    for poly in POLYS:
        xs=[p[0] for p in poly]; ys=[p[1] for p in poly]
        for yy in range(int(min(ys)), int(max(ys)), 15):
            for xx in range(int(min(xs)), int(max(xs)), 15):
                jx, jy = xx+random.randint(-3,3), yy+random.randint(-3,3)
                if 0<=jx<W and 0<=jy<H and ipx[jx,jy]>200:
                    rad = random.uniform(1.3, 2.0)
                    sd.ellipse((jx-rad, jy-rad, jx+rad, jy+rad), fill=(SPOT[0],SPOT[1],SPOT[2],115))
                    cnt += 1
    return changed, cnt

def load_1536(p):
    im = Image.open(p).convert("RGB")
    return im if im.size==(W,H) else im.resize((W,H), Image.LANCZOS)

res = load_1536(r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\source\ml_ch1_state3_restored_raw.png")
res = clean_watermark(res); res = calibrate(res)
ch, sp = recolor(res)
res.save(r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state3_restored.png")
print("state3: recolored_px=%d spots=%d" % (ch, sp))

dam = load_1536(r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\source\ml_ch1_reference_damaged.jpg")
ch, sp = recolor(dam)
dam.save(r"E:\龟兹小游戏\guici\assets\chapter01\props\mural\ml_ch1_state1_damaged.png")
print("state1: recolored_px=%d spots=%d" % (ch, sp))
