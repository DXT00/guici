from PIL import Image

im = Image.open("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png").convert("RGB")
px = im.load()
w, h = im.size


def lum(x, y):
    r, g, b = px[x, y]
    return (r + g + b) / 3.0


# 找上层三座拱门的水平范围（门洞内偏暗），取 y=250 一行平滑后阈值
row = [sum(lum(min(w - 1, max(0, x + dx)), 240) for dx in range(-2, 3)) / 5 for x in range(w)]
runs = []
inrun = False
for x in range(w):
    dark = row[x] < 120
    if dark and not inrun:
        s = x; inrun = True
    if not dark and inrun:
        if x - s > 20:
            runs.append((s, x - 1))
        inrun = False
print("dark runs @y240:", runs)

# 门洞顶底：对中心门 x=720 扫描
for cx in [468, 722, 1125]:
    top = None; bot = None
    for y in range(120, 420):
        if lum(cx, y) < 110 and top is None:
            top = y
            break
    for y in range(419, 120, -1):
        if lum(cx, y) < 130 and bot is None:
            bot = y
            break
    print("arch cx", cx, "top", top, "bot", bot)
