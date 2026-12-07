"""Usage: python3 cook/compare.py r01  -> cook/compare/r01/S01.jpg ... (reference left, render right, full page)
Also prints a color check per page (mean saturation/brightness delta on a 4x8 grid, render minus reference)."""
import sys, numpy as np
from pathlib import Path
from PIL import Image
r = sys.argv[1]
out = Path(f'cook/compare/{r}'); out.mkdir(parents=True, exist_ok=True)
def cells(im, gx=4, gy=8):
    hsv = np.asarray(im.convert('RGB').resize((256, 512)).convert('HSV')).astype(float) / 255
    return np.array([[hsv[y*512//gy:(y+1)*512//gy, x*256//gx:(x+1)*256//gx, c].mean() for c in (1, 2)] for y in range(gy) for x in range(gx)])
for i in range(1, 12):
    n = f'S{i:02d}'
    ref = Image.open(f'cook/refs/R{i:02d}.png').convert('RGB'); ren = Image.open(f'cook/stills/{r}/{n}.png').convert('RGB')
    H = max(ref.height, ren.height)
    S = Image.new('RGB', (2 * 1440 + 20, H), (255, 0, 255))
    S.paste(ref, (0, 0)); S.paste(ren, (1460, 0))
    S = S.resize((S.width // 2, S.height // 2), Image.LANCZOS)
    S.save(out / f'{n}.jpg', quality=85)
    d = cells(ren) - cells(ref)
    print(f'{n} height ref {ref.height} render {ren.height} ({ren.height-ref.height:+d}) | sat {d[:,0].mean():+.3f} (worst {d[np.abs(d[:,0]).argmax(),0]:+.3f}) | bright {d[:,1].mean():+.3f} (worst {d[np.abs(d[:,1]).argmax(),1]:+.3f})')
