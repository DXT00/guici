# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw
im = Image.open("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.jpg").convert("RGB")
c = im.crop((1150, 440, 1650, 800)); w, h = c.size
g = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(g)
for x in range(0, w, 50):
    d.line([(x, 0), (x, h)], fill=(0, 200, 255, 120))
    d.text((x + 2, 2), str(1150 + x), fill=(0, 40, 90, 255))
for y in range(0, h, 50):
    d.line([(0, y), (w, y)], fill=(0, 200, 255, 120))
    d.text((2, y + 2), str(440 + y), fill=(0, 40, 90, 255))
Image.alpha_composite(c.convert("RGBA"), g).convert("RGB").resize((750, 540)).save(
    "assets/chapter01/backgrounds/cave/source/bg_gallery_right_grid.png")
print("ok")
