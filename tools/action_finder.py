"""Find action windows (chases, shootouts, wanted stars, crashes) in a words.json, skipping used ranges.
usage: python tools/action_finder.py words.json --exclude 100,200;300,400 --win 25 --top 15
"""
import argparse, bisect, json, sys

ACT = {"cops": 3, "police": 3, "shoot": 2, "shooting": 3, "chase": 3, "stars": 3, "star": 2, "helicopter": 4,
       "chopper": 4, "crash": 3, "exploded": 4, "explode": 4, "run": 1, "gun": 1, "dead": 1, "wasted": 4,
       "heist": 4, "rob": 2, "bank": 2, "jump": 2, "flying": 2, "boat": 1, "plane": 2, "go go": 2, "air support": 4}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("words"); ap.add_argument("--exclude", default="")
    ap.add_argument("--win", type=float, default=25); ap.add_argument("--top", type=int, default=15)
    a = ap.parse_args()
    words = json.load(open(a.words, encoding="utf-8"))
    ex = [tuple(map(float, r.split(","))) for r in a.exclude.split(";") if r]
    dur = words[-1]["e"]
    starts = [w["s"] for w in words]
    wins = []
    t = 0.0
    while t < dur - a.win:
        if not any(t < e + 30 and t + a.win > s - 30 for s, e in ex):
            i0, i1 = bisect.bisect_left(starts, t), bisect.bisect_left(starts, t + a.win)
            text = " ".join(w["w"] for w in words[i0:i1]).lower()
            sc = sum(v * text.count(k) for k, v in ACT.items()) - 3 * text.count(">>")
            wins.append((sc, t, text))
        t += 5
    wins.sort(key=lambda x: -x[0])
    pick = []
    for w in wins:
        if all(abs(w[1] - p[1]) >= 60 for p in pick):
            pick.append(w)
        if len(pick) >= a.top:
            break
    for sc, t, text in sorted(pick, key=lambda x: x[1]):
        print(f"@{t:.0f} s={sc} :: {text[:170]}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
