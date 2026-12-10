"""Find dark (night) stretches in a YouTube storyboard .mhtml (yt-dlp -f sb1).
usage: python tools/night_finder.py <video.mhtml> <info.json> [--max-luma 55] [--min-secs 20]
Prints night windows [start-end] in seconds, using the sb1 fragment timing from info.json.
"""
import argparse, email, io, json, pathlib
from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mhtml")
    ap.add_argument("info")
    ap.add_argument("--max-luma", type=float, default=55)
    ap.add_argument("--min-secs", type=float, default=20)
    a = ap.parse_args()
    info = json.loads(pathlib.Path(a.info).read_text(encoding="utf-8"))
    fmt = next(f for f in info["formats"] if f["format_id"] == "sb1")
    rows, cols = fmt["rows"], fmt["columns"]
    frags = fmt["fragments"]
    msg = email.message_from_bytes(pathlib.Path(a.mhtml).read_bytes())
    imgs = [p.get_payload(decode=True) for p in msg.walk() if p.get_content_type().startswith("image/")]
    tiles = []  # (t, luma, sat)
    t0 = 0.0
    for frag, data in zip(frags, imgs):
        im = Image.open(io.BytesIO(data)).convert("RGB")
        w, h = im.width // cols, im.height // rows
        n = rows * cols
        step = frag["duration"] / n
        for k in range(n):
            r, c = divmod(k, cols)
            tile = im.crop((c * w, r * h, c * w + w, r * h + h))
            hsv = tile.convert("HSV")
            px = list(hsv.getdata())
            if not px:
                continue
            v = sum(p[2] for p in px) / len(px)
            s = sum(p[1] for p in px) / len(px)
            tiles.append((t0 + k * step, v * 100 / 255 * 2.55 / 2.55, s))
        t0 += frag["duration"]
    dur = info.get("duration") or t0
    tiles = [x for x in tiles if x[0] < dur]
    step = tiles[1][0] - tiles[0][0] if len(tiles) > 1 else 10
    runs, cur = [], None
    for t, v, s in tiles:
        dark = v <= a.max_luma
        if dark and cur is None:
            cur = [t, t + step, []]
        if dark:
            cur[1] = t + step
            cur[2].append(v)
        elif cur:
            runs.append(cur)
            cur = None
    if cur:
        runs.append(cur)
    for s, e, vs in runs:
        if e - s >= a.min_secs:
            print(f"{s:7.0f}-{e:7.0f}  ({e - s:4.0f}s)  luma~{sum(vs) / len(vs):.0f}")
    print(f"# step {step:.1f}s, tiles {len(tiles)}, dur {dur:.0f}s")


if __name__ == "__main__":
    main()
