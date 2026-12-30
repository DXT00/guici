from PIL import Image

im = Image.open("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png").convert("RGB")
px = im.load()
w, h = im.size


def row_mean(x0, x1, y):
    s = 0.0
    for x in range(x0, x1):
        r, g, b = px[x, y]
        s += (r + g + b) / 3.0
    return s / (x1 - x0)


def col_mean(y0, y1, x):
    s = 0.0
    for y in range(y0, y1):
        r, g, b = px[x, y]
        s += (r + g + b) / 3.0
    return s / (y1 - y0)


print("== upper deck rows (x500-950)")
for y in range(300, 362):
    print(y, round(row_mean(500, 950, y), 1))
print("== lower platform rows (x500-950)")
for y in range(585, 665):
    print(y, round(row_mean(500, 950, y), 1))
print("== panel cols (y440-570)")
for x in range(960, 1330, 6):
    print(x, round(col_mean(440, 570, x), 1))
print("== panel rows (x1030-1260)")
for y in range(400, 610, 4):
    print(y, round(row_mean(1030, 1260, y), 1))
