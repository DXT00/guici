import os, glob, math, random
from collections import deque
from PIL import Image, ImageDraw, ImageFilter

BASE = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\forest_entry"
PREV = os.path.join(BASE, "preview")

def find(prefix):
    for p in sorted(glob.glob(os.path.join(PREV, "*.png"))):
        if os.path.basename(p).startswith(prefix):
            return p
    raise FileNotFoundError(prefix)

def save(im, sub, filename):
    d = os.path.join(BASE, sub)
    os.makedirs(d, exist_ok=True)
    path = os.path.join(d, filename)
    im.save(path, optimize=True)
    return path

def strict_bg(r, g, b):
    mn = min(r, g, b); mx = max(r, g, b)
    return mn >= 225 and (mx - mn) <= 15

def loose_bg(r, g, b):
    mn = min(r, g, b); mx = max(r, g, b)
    return mn >= 210 and (mx - mn) <= 20

def remove_background(im):
    """Global white/checkerboard key + border-connected feather, then defringe edges."""
    src = clean_watermark(im.convert("RGB"))
    w, h = src.size
    px = src.load()
    visited = bytearray(w * h)
    for y in range(h):
        row = y * w
        for x in range(w):
            if strict_bg(*px[x, y]):
                visited[row + x] = 1
    dq = deque()
    def push(x, y):
        i = y * w + x
        if not visited[i]:
            visited[i] = 1
            dq.append((x, y))
    for x in range(w):
        if loose_bg(*px[x, 0]): push(x, 0)
        if loose_bg(*px[x, h-1]): push(x, h-1)
    for y in range(h):
        if loose_bg(*px[0, y]): push(0, y)
        if loose_bg(*px[w-1, y]): push(w-1, y)
    while dq:
        x, y = dq.popleft()
        for nx, ny in ((x-1,y),(x+1,y),(x,y-1),(x,y+1)):
            if 0 <= nx < w and 0 <= ny < h:
                i = ny * w + nx
                if not visited[i] and loose_bg(*px[nx, ny]):
                    visited[i] = 1
                    dq.append((nx, ny))

    out = Image.new("RGBA", (w, h))
    op = out.load()
    for y in range(h):
        row = y * w
        for x in range(w):
            i = row + x
            r, g, b = px[x, y]
            if visited[i]:
                op[x, y] = (r, g, b, 0)
                continue
            alpha = 255
            k = 0
            for nx, ny in ((x-1,y),(x+1,y),(x,y-1),(x,y+1),
                           (x-1,y-1),(x+1,y-1),(x-1,y+1),(x+1,y+1)):
                if 0 <= nx < w and 0 <= ny < h and visited[ny*w+nx]:
                    k += 1
            if k:
                mn = min(r, g, b); mx = max(r, g, b)
                chroma = mx - mn
                if mn >= 165 and chroma <= 32:
                    alpha = max(0, min(255, int(255 * (1 - k/8.0) * min(1, (238-mn)/30.0))))
                    if 0 < alpha < 255:
                        a = alpha / 255.0
                        r = max(0, min(255, int((r - (1-a)*248) / a)))
                        g = max(0, min(255, int((g - (1-a)*248) / a)))
                        b = max(0, min(255, int((b - (1-a)*248) / a)))
            op[x, y] = (r, g, b, alpha)
    return out

def clean_watermark(im):
    """Remove the small generator watermark in the bottom-right corner."""
    src = im.convert("RGB")
    w, h = src.size
    box = (int(w*0.905), int(h*0.915), w, h)
    bw, bh = box[2] - box[0], box[3] - box[1]
    patch = src.crop((box[0]-bw, box[1], box[0], box[3])).filter(ImageFilter.GaussianBlur(1.0))
    mask = Image.new("L", (bw, bh), 255)
    md = ImageDraw.Draw(mask)
    for k in range(12):
        md.line([(k, 0), (k, bh)], fill=int(255*k/12))
    src.paste(patch, (box[0], box[1]), mask)
    return src

def clean_distant(im):
    return clean_watermark(im)

def make_mist(size=(1536, 864)):
    """Procedural 8.5 atmosphere: faint grey-cyan watercolor mist + a few drifting leaves."""
    w, h = size
    rng = random.Random(20261228)
    # low-frequency watercolor noise
    small = Image.new("L", (96, 54))
    small.putdata([rng.randint(90, 210) for _ in range(96*54)])
    noise = small.resize((w, h), Image.Resampling.BICUBIC).filter(ImageFilter.GaussianBlur(18))
    npx = noise.load()
    mist = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    mpx = mist.load()
    for y in range(h):
        # mist concentrated along distant mountain junction & valley lowlands
        band = math.exp(-((y - h*0.50) / (h*0.20)) ** 2) * 0.85 + \
               math.exp(-((y - h*0.74) / (h*0.12)) ** 2) * 0.55
        # keep central character zone (lower middle) clear
        for x in range(w):
            cx = abs(x - w*0.5) / (w*0.5)
            center_clear = 1.0 - (0.55 * math.exp(-(cx/0.38)**2) if y > h*0.55 else 0.0)
            edge_boost = 0.75 + 0.35 * cx
            v = npx[x, y] / 255.0
            a = int(max(0, min(1, band * center_clear * edge_boost * (0.35 + 0.65*v))) * 78)
            # grey-cyan / mural-white blend
            t = 0.35 + 0.4 * v
            r = int(100*(1-t) + 196*t)
            g = int(123*(1-t) + 187*t)
            b = int(121*(1-t) + 165*t)
            mpx[x, y] = (r, g, b, a)
    drift = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dd = ImageDraw.Draw(drift)
    for _ in range(13):
        x = rng.uniform(w*0.12, w*0.88)
        y = rng.uniform(h*0.16, h*0.56)
        s = rng.uniform(4.5, 9.0)
        ang = rng.uniform(0, 360)
        col = rng.choice([(152, 93, 76), (161, 138, 103), (119, 107, 91)])
        leaf = Image.new("RGBA", (int(s*3), int(s*3)), (0,0,0,0))
        ImageDraw.Draw(leaf).ellipse((s, s*0.4, s*2.4, s*1.9), fill=col + (rng.randint(95, 150),))
        leaf = leaf.rotate(ang, resample=Image.Resampling.BICUBIC)
        drift.paste(leaf, (int(x), int(y)), leaf)
    return Image.alpha_composite(mist, drift)

results = []
results.append(save(clean_distant(Image.open(find("生成一张横版"))), "distant", "forest_entry_distant.png"))
results.append(save(remove_background(Image.open(find("制作一张与森林入口远景完全同镜头_同构图_同尺寸的横版_16_2026-12-28T15-17-00"))), "midground", "forest_entry_midground.png"))
results.append(save(remove_background(Image.open(find("制作一张与森林入口远景完全同镜头_同构图_同尺寸的横版_16_2026-12-28T15-17-25"))), "near", "forest_entry_near.png"))
results.append(save(remove_background(Image.open(find("制作一张与森林入口其他图层完全同镜头"))), "foreground", "forest_entry_foreground.png"))
results.append(save(make_mist(), "atmosphere", "forest_entry_mist.png"))
with open(r"C:\Users\Administrator\layer_report.txt", "w", encoding="utf-8") as f:
    for p in results:
        im = Image.open(p)
        f.write(f"{p} | {im.mode} | {im.size} | alpha={im.getchannel('A').getextrema() if im.mode=='RGBA' else 'none'}\n")
