# 分析 BG-CAVE-03 的棋盘格参数与飞天主体范围
from PIL import Image
import colorsys

im = Image.open(r"C:\Users\Administrator\Downloads\BG-CAVE-03.png").convert("RGB")
w, h = im.size
px = im.load()

# 采样若干点看颜色
for (x, y) in [(2,2),(18,2),(34,2),(2,18),(300,700),(900,900),(500,80),(700,300)]:
    print((x,y), px[x,y])

# 检测水平周期：取第 2 行的亮度序列
row = [sum(px[x,2])/3 for x in range(0, 200)]
print("row2 lum[0:40]:", [round(v) for v in row[:40]])

# 全图颜色聚类粗略统计（降采样）
small = im.resize((128,128))
sats = []
for r,g,b in small.get_flattened_data():
    _,s,v = colorsys.rgb_to_hsv(r/255,g/255,b/255)
    sats.append((s,v))
hi = sum(1 for s,v in sats if s>0.25)
print("high-sat ratio:", round(hi/len(sats),3))
