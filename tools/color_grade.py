"""Color grade: generate a 3D LUT look, blend at LUT intensity, then saturation/contrast.

Usage: python tools/color_grade.py --job NAME [--preset default]
Writes work/NAME/look.cube, color_filter.txt (used by render.py) and before/after preview PNGs.
Looks: autumn, teal_orange, clean, moody, bw
"""
import argparse

import numpy as np

from common import ffmpeg, job_dir, load_preset

N = 33


def look_fn(name):
    def autumn(r, g, b):
        lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
        r2 = r + 0.06 * (1 - r) + 0.04 * lum
        g2 = g * 0.98 + 0.02 * lum
        b2 = b * 0.86 + 0.02
        # push greens toward yellow/orange
        green = np.clip(g - np.maximum(r, b), 0, 1)
        r2 += 0.35 * green
        return r2, g2, b2

    def teal_orange(r, g, b):
        lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
        t = np.clip(lum, 0, 1)
        return (r + 0.08 * t - 0.03 * (1 - t), g + 0.01, b - 0.08 * t + 0.07 * (1 - t))

    def moody(r, g, b):
        lift = 0.04
        return (r * 0.92 + lift, g * 0.95 + lift, b * 0.97 + lift * 1.5)

    def bw(r, g, b):
        l = 0.2126 * r + 0.7152 * g + 0.0722 * b
        return l, l, l

    looks = {"autumn": autumn, "teal_orange": teal_orange, "moody": moody, "bw": bw,
             "clean": lambda r, g, b: (r, g, b)}
    return looks[name]


def write_cube(path, look):
    x = np.linspace(0, 1, N)
    b, g, r = np.meshgrid(x, x, x, indexing="ij")  # .cube: red changes fastest
    r2, g2, b2 = look_fn(look)(r, g, b)
    rgb = np.clip(np.stack([r2, g2, b2], -1).reshape(-1, 3), 0, 1)
    lines = [f"TITLE \"{look}\"", f"LUT_3D_SIZE {N}"] + [f"{a:.6f} {c:.6f} {e:.6f}" for a, c, e in rgb]
    path.write_text("\n".join(lines) + "\n", encoding="ascii")


def filter_string(cfg):
    i = cfg["lut_intensity"]
    return (f"split[cg_a][cg_b];[cg_b]lut3d=file=look.cube[cg_g];"
            f"[cg_g][cg_a]blend=all_mode=normal:all_opacity={i:.3f},"
            f"eq=saturation={cfg['saturation']}:contrast={cfg['contrast']}:brightness={cfg['brightness']}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--job", required=True)
    ap.add_argument("--preset", default="default")
    a = ap.parse_args()
    cfg = load_preset(a.preset)["color"]
    d = job_dir(a.job)
    write_cube(d / "look.cube", cfg["look"])
    f = filter_string(cfg)
    (d / "color_filter.txt").write_text(f, encoding="utf-8")
    src = "cut.mov"
    ffmpeg(["-ss", "1", "-i", src, "-frames:v", "1", "preview_before.png"], cwd=d)
    ffmpeg(["-ss", "1", "-i", src, "-vf", f, "-frames:v", "1", "preview_after.png"], cwd=d)
    print(f"[color-grade] look={cfg['look']} -> {d / 'preview_after.png'}")


if __name__ == "__main__":
    main()
