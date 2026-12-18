"""Find Chrome 'tiled' frames (the top strip repeated down the frame) in a PNG folder or a video."""
import glob, subprocess, sys
import numpy as np
from PIL import Image

def tiled(a):
    a = a[:, ::4]
    for s in range(200, 700, 2):
        if np.abs(a[0:s] - a[s:2 * s]).mean() < 1.5 and a[0:s].std() + 1 > 0:
            # a real image rarely repeats exactly; require the repeat to hold twice
            if np.abs(a[s:2 * s] - a[2 * s:3 * s]).mean() < 1.5:
                return s
    return 0

src = sys.argv[1]
if src.endswith('.mp4'):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', 'format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, 1920, 1080).astype(float)
    it = ((i, f) for i, f in enumerate(frames))
else:
    it = ((f, np.asarray(Image.open(f).convert('L'), float)) for f in sorted(glob.glob(src + '/*.png')))
bad = [(k, s) for k, a in it if (s := tiled(a))]
print('tiled frames:', len(bad), bad[:30])
