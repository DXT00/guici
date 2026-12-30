from PIL import Image

im = Image.open("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png").convert("RGB")
px = im.load()
w, h = im.size


def lum(x, y):
    r, g, b = px[x, y]
    return (r + g + b) / 3.0


print("upper deck band y=342, x 1180..1360:")
print([(x, round(lum(x, 342), 0)) for x in range(1180, 1360, 10)])
print("lower band y=640, x 1180..1360:")
print([(x, round(lum(x, 640), 0)) for x in range(1180, 1360, 10)])
print("upper deck left y=342, x 0..200:")
print([(x, round(lum(x, 342), 0)) for x in range(0, 200, 10)])
print("lower band left y=640, x 0..200:")
print([(x, round(lum(x, 640), 0)) for x in range(0, 200, 10)])
# 面板平均色与周边石壁平均色
def box_mean(x0, y0, x1, y1):
    rs = gs = bs = n = 0
    for y in range(y0, y1, 3):
        for x in range(x0, x1, 3):
            r, g, b = px[x, y]
            rs += r; gs += g; bs += b; n += 1
    return (round(rs / n), round(gs / n), round(bs / n))

print("panel mean:", box_mean(1010, 415, 1295, 595))
print("wall left of panel:", box_mean(940, 440, 995, 580))
print("wall right of panel:", box_mean(1320, 440, 1350, 580))
print("floor band mean:", box_mean(500, 634, 900, 648))
print("upper wall mean:", box_mean(300, 100, 430, 250))
