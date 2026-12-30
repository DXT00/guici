from PIL import Image, ImageDraw

im = Image.open("assets/chapter01/backgrounds/cave/distant/bg_cave_gallery_two_tiers.png").convert("RGB")


def crop_grid(box, name, step=10, scale=3):
    x0, y0, x1, y1 = box
    c = im.crop(box)
    cw, ch = c.size
    c = c.resize((cw * scale, ch * scale), Image.LANCZOS)
    d = ImageDraw.Draw(c)
    for x in range(x0 - x0 % step + step, x1, step):
        X = (x - x0) * scale
        d.line([(X, 0), (X, ch * scale)], fill=(0, 200, 255), width=1)
        if x % 50 == 0:
            d.text((X + 2, 2), str(x), fill=(0, 0, 120))
    for y in range(y0 - y0 % step + step, y1, step):
        Y = (y - y0) * scale
        d.line([(0, Y), (cw * scale, Y)], fill=(0, 200, 255), width=1)
        if y % 50 == 0:
            d.text((2, Y + 2), str(y), fill=(0, 0, 120))
    c.save("assets/chapter01/backgrounds/cave/source/" + name)
    print(name, c.size)


crop_grid((450, 300, 750, 380), "probe_upper_floor.png")
crop_grid((450, 600, 750, 680), "probe_lower_floor.png")
crop_grid((960, 390, 1360, 620), "probe_panel.png", step=10, scale=2)
crop_grid((40, 330, 420, 640), "probe_stair.png", step=10, scale=2)
