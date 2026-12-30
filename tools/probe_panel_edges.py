from PIL import Image

im = Image.open("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png").convert("RGB")
px = im.load()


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


print("panel left edge (y460-560):")
for x in range(985, 1020):
    print(x, round(col_mean(460, 560, x), 1))
print("panel right edge (y460-560):")
for x in range(1280, 1320):
    print(x, round(col_mean(460, 560, x), 1))
print("panel top edge (x1050-1250):")
for y in range(390, 425):
    print(y, round(row_mean(1050, 1250, y), 1))
print("panel bottom edge (x1050-1250):")
for y in range(580, 620):
    print(y, round(row_mean(1050, 1250, y), 1))
