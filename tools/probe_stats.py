from PIL import Image

def stats(p):
    im = Image.open(p).convert("RGB")
    im2 = im.resize((64, 64))
    px = im2.load()
    r = g = b = n = 0
    for y in range(64):
        for x in range(64):
            a, c, d = px[x, y]
            r += a; g += c; b += d; n += 1
    return im.size, (round(r / n), round(g / n), round(b / n))

for p in [
    "assets/chapter01/props/mural/ml_ch1_state1_damaged.png",
    "assets/chapter01/props/mural/ml_ch1_state2_emerging.png",
    "assets/chapter01/props/mural/ml_ch1_state3_restored.png",
    "assets/chapter01/props/mural/ml_ch1_state4_echo.png",
    "assets/chapter01/backgrounds/cave/near/ml_ch1_gallery_s3.png",
    "assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png",
]:
    print(p.split("/")[-1], stats(p))
