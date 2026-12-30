from PIL import Image, ImageDraw

SRC = r"C:\Users\Administrator\Downloads\2b61ce42-3e52-438f-a1d5-67c21e1bfd62_1013863.jpg"
im = Image.open(SRC).convert("RGB")
im.save("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png")
im.save("assets/chapter01/backgrounds/cave/source/bg_cave_gallery_two_tiers_v2.png")
w, h = im.size
g = Image.new("RGBA", (w, h), (0, 0, 0, 0))
d = ImageDraw.Draw(g)
for x in range(0, w, 50):
    d.line([(x, 0), (x, h)], fill=(0, 200, 255, 90))
    d.text((x + 2, 3), str(x), fill=(0, 40, 90, 255))
for y in range(0, h, 50):
    d.line([(0, y), (w, y)], fill=(0, 200, 255, 90))
    d.text((3, y + 2), str(y), fill=(0, 40, 90, 255))
Image.alpha_composite(im.convert("RGBA"), g).convert("RGB").save(
    "assets/chapter01/backgrounds/cave/source/bg_gallery_grid2.png")
print("ok", w, h)
