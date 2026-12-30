from PIL import Image


def mean(p):
    im = Image.open(p).convert("RGB").resize((64, 64))
    px = im.load()
    r = g = b = 0
    for y in range(64):
        for x in range(64):
            a, c, d = px[x, y]
            r += a; g += c; b += d
    return (r // 4096, g // 4096, b // 4096)


for k in [1, 2, 3, 4]:
    print("s%d" % k, mean("assets/chapter01/backgrounds/cave/near/ml_ch1_gallery_s%d.png" % k))

bg = Image.open("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png").convert("RGB")
print("bg", mean("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png"))
p = bg.crop((1008, 411, 1300, 600))
p.save("C:/Users/Administrator/pp.png")
print("panel crop", mean("C:/Users/Administrator/pp.png"))

for k in [3, 4]:
    m = Image.open("assets/chapter01/backgrounds/cave/near/ml_ch1_gallery_s%d.png" % k).convert("RGB")
    b2 = bg.copy()
    b2.paste(m, (1008, 411))
    b2.crop((930, 350, 1360, 660)).resize((860, 620), Image.LANCZOS).save(
        "assets/chapter01/backgrounds/cave/source/probe_mural_bake_s%d.png" % k)
print("ok")
