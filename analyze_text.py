from PIL import Image
import numpy as np
import os

src = r'F:\OpenCode\WEB_Portfolio\public\images\brand-text-black.png'
img = Image.open(src).convert('RGBA')
arr = np.array(img)
h, w, _ = arr.shape
print(f"File: {os.path.basename(src)}")
print(f"Size: {w}x{h}, mode: {img.mode}")

alpha = arr[:, :, 3]
print(f"\nAlpha min: {alpha.min()}, max: {alpha.max()}, unique: {len(np.unique(alpha))}")
nz = alpha > 0
print(f"Non-transparent pixels: {nz.sum()} / {h*w} ({100*nz.sum()/(h*w):.1f}%)")

rows = np.any(nz, axis=1)
cols = np.any(nz, axis=0)
top, bottom = np.where(rows)[0][[0, -1]]
left, right = np.where(cols)[0][[0, -1]]
print(f"\nNon-transparent bbox: [{left},{top}]-[{right},{bottom}], w={right-left+1}, h={bottom-top+1}")

# Background analysis
zero_alpha = (alpha == 0).sum()
full_alpha = (alpha == 255).sum()
partial = ((alpha > 0) & (alpha < 255)).sum()
print(f"alpha==0: {zero_alpha} ({100*zero_alpha/(h*w):.1f}%)")
print(f"alpha==255: {full_alpha} ({100*full_alpha/(h*w):.1f}%)")
print(f"0<alpha<255: {partial} ({100*partial/(h*w):.1f}%)")

# Saturation
rgb = arr[:, :, :3].astype(int)
maxc = rgb.max(axis=2); minc = rgb.min(axis=2)
sat = maxc - minc
print(f"\nSaturation: min={sat.min()}, max={sat.max()}, mean={sat.mean():.1f}")

# X-profile of high saturation to find gap between mark and text
m = sat > 40
x_profile = np.any(m, axis=0)
runs = []
in_run = False
start = 0
for i, v in enumerate(x_profile):
    if v and not in_run:
        start = i; in_run = True
    elif not v and in_run:
        runs.append((start, i - 1)); in_run = False
if in_run:
    runs.append((start, len(x_profile) - 1))
print("\nHorizontal runs of high-saturation pixels (sat>40):")
for g in runs:
    print(f"  x={g[0]}..{g[1]}  width={g[1]-g[0]+1}")

# Vertical profile
y_profile = np.any(m, axis=1)
yruns = []
in_run = False
start = 0
for i, v in enumerate(y_profile):
    if v and not in_run:
        start = i; in_run = True
    elif not v and in_run:
        yruns.append((start, i - 1)); in_run = False
if in_run:
    yruns.append((start, len(y_profile) - 1))
print("\nVertical runs of high-saturation pixels (sat>40):")
for g in yruns:
    print(f"  y={g[0]}..{g[1]}  height={g[1]-g[0]+1}")

EOF
