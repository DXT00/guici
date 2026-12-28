import os
from PIL import Image
R = r"E:\龟兹小游戏\guici"
files = [
 "forest_entry_background_preview.html",
 "assets/chapter01/backgrounds/forest_entry/manifest.json",
 "assets/chapter01/backgrounds/forest_entry/distant/forest_entry_distant.png",
 "assets/chapter01/backgrounds/forest_entry/midground/forest_entry_midground.png",
 "assets/chapter01/backgrounds/forest_entry/near/forest_entry_near.png",
 "assets/chapter01/backgrounds/forest_entry/foreground/forest_entry_foreground.png",
 "assets/chapter01/backgrounds/forest_entry/atmosphere/forest_entry_mist.png",
 "assets/amo/idle/amo_idle.png",
]
with open(r"C:\Users\Administrator\layer_report.txt","w",encoding="utf-8") as f:
    for rel in files:
        p = os.path.join(R, rel)
        ok = os.path.exists(p)
        line = f"{'OK ' if ok else 'MISS'} {rel}"
        if ok and rel.endswith(".png"):
            im = Image.open(p)
            line += f" | {im.size} | {im.mode}"
        f.write(line + "\n")
