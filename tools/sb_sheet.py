"""Contact sheet of storyboard tiles at given times.
usage: python tools/sb_sheet.py <video.mhtml> <info.json> <out.jpg> t1 t2 ...
"""
import email, io, json, pathlib, sys
from PIL import Image, ImageDraw

mh, inf, out, *ts = sys.argv[1:]
info = json.loads(pathlib.Path(inf).read_text(encoding="utf-8"))
fmt = next(f for f in info["formats"] if f["format_id"] == "sb1")
rows, cols, frags = fmt["rows"], fmt["columns"], fmt["fragments"]
msg = email.message_from_bytes(pathlib.Path(mh).read_bytes())
imgs = [p.get_payload(decode=True) for p in msg.walk() if p.get_content_type().startswith("image/")]
step = frags[0]["duration"] / (rows * cols)
tiles = []
for t in map(float, ts):
    k = int(t // step)
    fi, ki = divmod(k, rows * cols)
    im = Image.open(io.BytesIO(imgs[fi])).convert("RGB")
    w, h = im.width // cols, im.height // rows
    r, c = divmod(ki, cols)
    tile = im.crop((c * w, r * h, c * w + w, r * h + h)).resize((w * 2, h * 2))
    ImageDraw.Draw(tile).text((4, 4), f"{int(t)}", fill=(255, 255, 0))
    tiles.append(tile)
W, H = tiles[0].size
n = 6
sheet = Image.new("RGB", (W * n, H * ((len(tiles) + n - 1) // n)))
for i, t in enumerate(tiles):
    sheet.paste(t, ((i % n) * W, (i // n) * H))
sheet.save(out, quality=85)
print(out, len(tiles))
