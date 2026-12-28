import os, glob
from PIL import Image

d = r"E:\龟兹小游戏\guici\assets\chapter01\backgrounds\forest_entry\preview"
out = open(r"C:\Users\Administrator\layer_report.txt", "w", encoding="utf-8")
for p in sorted(glob.glob(os.path.join(d, "*.png"))):
    im = Image.open(p).convert("RGB")
    name = os.path.basename(p)
    pts = [(2,2),(100,100),(700,100),(750,150),(768,432),(1400,100),(700,700),(1500,840)]
    vals = [im.getpixel(pt) for pt in pts]
    print(name, file=out)
    print("  " + " ".join(f"{pt}:{v}" for pt,v in zip(pts,vals)), file=out)
out.close()
