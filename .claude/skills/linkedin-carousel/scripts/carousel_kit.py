"""PIL helpers for Hafiz Afaq Nasir's LinkedIn carousels (1080x1350, black / white / red highlight)."""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1080, 1350
BG, PANEL, WHITE, RED, DRED, GREY = (10, 10, 10), (21, 21, 21), (255, 255, 255), (227, 6, 19), (120, 0, 8), (150, 150, 150)
FD = 'C:/Windows/Fonts/'


def _font(names, size):
    for n in names:
        for p in (n, FD + n, os.path.expanduser('~/AppData/Local/Microsoft/Windows/Fonts/') + n):
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    raise FileNotFoundError(names)


def head(s): return _font(['Poppins-Bold.ttf', 'GOTHICB.TTF', 'arialbd.ttf'], s)
def body(s): return _font(['Poppins-Regular.ttf', 'GOTHIC.TTF', 'arial.ttf'], s)
def punch(s): return _font(['ArchivoBlack-Regular.ttf', 'ariblk.ttf'], s)


def canvas():
    return Image.new('RGB', (W, H), BG)


def text(im, xy, t, f, fill=WHITE, anchor='la', spacing=8):
    ImageDraw.Draw(im).multiline_text(xy, t, font=f, fill=fill, anchor=anchor, spacing=spacing, align='center' if anchor[0] == 'm' else 'left')


def width(t, f):
    return f.getlength(t)


def highlight(im, xy, t, size=86, anchor='la', pad=(22, 12)):
    """White box, red Archivo-style text with a dark-red offset shadow (the banner look). Returns the box."""
    f = punch(size)
    w = width(t, f)
    asc, desc = f.getmetrics()
    bw, bh = w + 2 * pad[0], asc + desc * .35 + 2 * pad[1]
    x, y = xy
    if anchor[0] == 'm':
        x -= bw / 2
    if anchor[1] == 'm':
        y -= bh / 2
    d = ImageDraw.Draw(im)
    d.rectangle((x, y, x + bw, y + bh), fill=WHITE)
    d.text((x + pad[0] + 3, y + pad[1] + 3), t, font=f, fill=DRED)
    d.text((x + pad[0], y + pad[1]), t, font=f, fill=RED)
    return (x, y, x + bw, y + bh)


def headline_line(im, y, parts, size=78):
    """One centred line mixing plain words and one highlight: parts = [('plain', 'I make'), ('hl', 'AI ads')]"""
    fh, fp = head(size), punch(size)
    ws = [width(t, fh) if k == 'plain' else width(t, fp) + 44 for k, t in parts]
    gap = size * .28
    x = (W - sum(ws) - gap * (len(parts) - 1)) / 2
    for (k, t), w in zip(parts, ws):
        if k == 'plain':
            text(im, (x, y + 10), t, fh)
        else:
            highlight(im, (x, y - 2), t, size)
        x += w + gap


def rounded(img, size, r=28, cover=True):
    img = img.convert('RGB')
    tw, th = size
    if cover:
        s = max(tw / img.width, th / img.height)
        img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
        l, t = (img.width - tw) // 2, (img.height - th) // 2
        img = img.crop((l, t, l + tw, t + th))
    else:
        img = img.resize(size, Image.LANCZOS)
    m = Image.new('L', size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, tw - 1, th - 1), r, fill=255)
    out = Image.new('RGBA', size)
    out.paste(img, (0, 0), m)
    return out


def paste(im, sprite, xy, shadow=True):
    if shadow:
        sh = Image.new('RGBA', (sprite.width + 80, sprite.height + 80))
        a = sprite.split()[3].point(lambda v: v * .55)
        sh.paste((0, 0, 0, 255), (40, 52), a)
        sh = sh.filter(ImageFilter.GaussianBlur(18))
        im.paste(sh, (xy[0] - 40, xy[1] - 40), sh)
    im.paste(sprite, xy, sprite)


def frame_card(im, path, box, r=28, border=None, crop=None):
    x0, y0, x1, y1 = box
    src = Image.open(path)
    if crop:
        src = src.crop(crop)
    s = rounded(src, (x1 - x0, y1 - y0), r)
    paste(im, s, (x0, y0))
    if border:
        ImageDraw.Draw(im).rounded_rectangle(box, r, outline=border, width=5)


def x_stamp(im, c, r=58):
    d = ImageDraw.Draw(im)
    x, y = c
    d.ellipse((x - r, y - r, x + r, y + r), fill=RED, outline=WHITE, width=6)
    k = r * .45
    d.line((x - k, y - k, x + k, y + k), fill=WHITE, width=13)
    d.line((x - k, y + k, x + k, y - k), fill=WHITE, width=13)


def tick(im, c, r=46):
    d = ImageDraw.Draw(im)
    x, y = c
    d.ellipse((x - r, y - r, x + r, y + r), fill=WHITE)
    d.line((x - r * .45, y + r * .02, x - r * .1, y + r * .36, x + r * .5, y - r * .36), fill=(20, 140, 60), width=12, joint='curve')


def arrow(im, p0, p1, w=10, fill=RED, head_len=34):
    import math
    d = ImageDraw.Draw(im)
    d.line((p0, p1), fill=fill, width=w)
    a = math.atan2(p1[1] - p0[1], p1[0] - p0[0])
    l, s = head_len, .5
    d.polygon([p1, (p1[0] - l * math.cos(a - s), p1[1] - l * math.sin(a - s)), (p1[0] - l * math.cos(a + s), p1[1] - l * math.sin(a + s))], fill=fill)


def label(im, xy, t, size=30, fill=PANEL, fg=WHITE, anchor='mm', pad=(20, 10)):
    f = head(size)
    w = width(t, f)
    asc, desc = f.getmetrics()
    bw, bh = w + 2 * pad[0], asc + desc * .3 + 2 * pad[1]
    x, y = xy[0] - (bw / 2 if anchor[0] == 'm' else 0), xy[1] - (bh / 2 if anchor[1] == 'm' else 0)
    ImageDraw.Draw(im).rounded_rectangle((x, y, x + bw, y + bh), bh / 2, fill=fill)
    text(im, (x + pad[0], y + pad[1]), t, f, fg)


def footer(im, n, total, photo, name='Hafiz Afaq Nasir'):
    d = ImageDraw.Draw(im)
    y = H - 74
    if photo and os.path.exists(photo):
        p = Image.open(photo).convert('RGB').resize((56, 56), Image.LANCZOS)
        m = Image.new('L', (56, 56), 0)
        ImageDraw.Draw(m).ellipse((0, 0, 55, 55), fill=255)
        im.paste(p, (40, y - 28), m)
        d.ellipse((39, y - 29, 96, y + 28), outline=WHITE, width=2)
    text(im, (110, y), name, head(26), WHITE, 'lm')
    text(im, (W - 40, y), f'{n:02d} / {total:02d}', head(26), GREY, 'rm')
    d.rectangle((40, H - 26, W - 40, H - 22), fill=(45, 45, 45))
    d.rectangle((40, H - 26, 40 + (W - 80) * n / total, H - 22), fill=RED)


def swipe(im, y=None):
    y = y or H - 150
    text(im, (W - 50, y), 'swipe', body(28), GREY, 'rm')
    arrow(im, (W - 150 - 120, y + 2), (W - 160, y + 2), 5, GREY, 18)


def phone(im, path, box):
    x0, y0, x1, y1 = box
    d = ImageDraw.Draw(im)
    sh = Image.new('RGBA', (x1 - x0 + 120, y1 - y0 + 120))
    ImageDraw.Draw(sh).rounded_rectangle((60, 70, x1 - x0 + 60, y1 - y0 + 70), 70, fill=(0, 0, 0, 200))
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    im.paste(sh, (x0 - 60, y0 - 60), sh)
    d.rounded_rectangle(box, 70, fill=(28, 28, 30), outline=(70, 70, 74), width=4)
    s = rounded(Image.open(path), (x1 - x0 - 36, y1 - y0 - 36), 54)
    im.paste(s, (x0 + 18, y0 + 18), s)
    d.rounded_rectangle(((x0 + x1) / 2 - 70, y0 + 34, (x0 + x1) / 2 + 70, y0 + 62), 14, fill=(10, 10, 10))


def save_pdf(pages, path, title, author='Hafiz Afaq Nasir', keywords=''):
    pages[0].save(path, save_all=True, append_images=pages[1:], resolution=150, title=title, author=author, subject=title, keywords=keywords)
