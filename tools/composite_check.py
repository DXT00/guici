import os
from PIL import Image
B = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\forest_entry"
order = ["distant/forest_entry_distant.png", "midground/forest_entry_midground.png",
         "near/forest_entry_near.png", "atmosphere/forest_entry_mist.png",
         "foreground/forest_entry_foreground.png"]
base = Image.open(os.path.join(B, order[0])).convert("RGBA")
for s in order[1:]:
    base = Image.alpha_composite(base, Image.open(os.path.join(B, s)).convert("RGBA"))
base.convert("RGB").save(os.path.join(B, "preview", "composite_check.png"))
