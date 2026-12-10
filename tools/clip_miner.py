"""Clip miner: YouTube json3 auto-captions + top comments -> word list + ranked candidate windows.

usage: python tools/clip_miner.py <src_dir> <video_id> [--win 40] [--top 40]
writes <id>.words.json and prints the top windows with their text so a human/agent can pick clips.
"""
import argparse, json, pathlib, re, sys

HYPE = {
    "oh my god": 3, "what the": 3, "no way": 3, "bro": 1, "dude": 1, "what": 1, "no no": 3, "wait": 1.5,
    "yo": 1, "holy": 3, "insane": 2, "crazy": 2, "run": 1.5, "go go": 2, "police": 1.5, "cops": 1.5,
    "crash": 2, "dead": 1.5, "died": 2, "help": 1.5, "oh no": 3, "why": 1, "stop": 1.5, "shoot": 1.5,
    "explode": 2, "boom": 2, "jump": 1, "stars": 1.5, "wanted": 1.5, "funny": 1, "[laughter]": 4,
    "[applause]": 2, "laughs": 3, "scream": 3, "chase": 2, "money": 1, "million": 1.5, "oh": 0.5,
}


def load_words(src, vid):
    f = next(iter(sorted(pathlib.Path(src).glob(f"{vid}.en*.json3"))), None)
    if not f:
        wj = pathlib.Path(src) / f"{vid}.words.json"
        return json.loads(wj.read_text(encoding="utf-8")) if wj.exists() else []
    data = json.loads(f.read_text(encoding="utf-8"))
    words = []
    for ev in data.get("events", []):
        if "segs" not in ev:
            continue
        t0 = ev.get("tStartMs", 0)
        segs = [s for s in ev["segs"] if s.get("utf8", "").strip()]
        for i, s in enumerate(segs):
            st = (t0 + s.get("tOffsetMs", 0)) / 1000
            words.append({"s": round(st, 2), "w": s["utf8"].strip()})
    words.sort(key=lambda w: w["s"])
    for i, w in enumerate(words):  # end = next word start, capped
        nxt = words[i + 1]["s"] if i + 1 < len(words) else w["s"] + 0.5
        w["e"] = round(min(nxt, w["s"] + 0.8), 2)
    return words


TS = re.compile(r"(?<!\d)(?:(\d{1,2}):)?(\d{1,2}):(\d{2})(?!\d)")


def comment_hits(src, vid):
    info = pathlib.Path(src) / f"{vid}.info.json"
    if not info.exists():
        return [], {}
    d = json.loads(info.read_text(encoding="utf-8"))
    hits = []
    for c in d.get("comments") or []:
        for m in TS.finditer(c.get("text", "")):
            h, mi, s = m.groups()
            t = int(h or 0) * 3600 + int(mi) * 60 + int(s)
            if t < (d.get("duration") or 1e9):
                hits.append((t, (c.get("like_count") or 0) + 1, c.get("text", "")[:120]))
    return hits, d


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src"); ap.add_argument("vid")
    ap.add_argument("--win", type=float, default=40); ap.add_argument("--top", type=int, default=40)
    ap.add_argument("--max-dialog", type=int, default=999); ap.add_argument("--chars", type=int, default=420)
    a = ap.parse_args()
    words = load_words(a.src, a.vid)
    hits, info = comment_hits(a.src, a.vid)
    out = pathlib.Path(a.src) / f"{a.vid}.words.json"
    if words and not out.exists() or next(iter(pathlib.Path(a.src).glob(f"{a.vid}.en*.json3")), None):
        out.write_text(json.dumps(words), encoding="utf-8")
    dur = info.get("duration") or (words[-1]["e"] if words else 0)
    step = 10
    wins = []
    t = 0.0
    while t < dur - 10:
        ws = [w for w in words if t <= w["s"] < t + a.win]
        text = " ".join(w["w"] for w in ws).lower()
        score = sum(v * text.count(k) for k, v in HYPE.items())
        score += 0.04 * len(ws)  # speech density
        if text.count(">>") > a.max_dialog:
            score -= 100
        cs = [h for h in hits if t - 5 <= h[0] < t + a.win]
        score += sum(min(l, 2000) ** 0.5 for _, l, _ in cs)
        wins.append((score, t, text, cs))
        t += step
    wins.sort(key=lambda x: -x[0])
    chosen = []
    for w in wins:
        if all(abs(w[1] - c[1]) >= a.win for c in chosen):
            chosen.append(w)
        if len(chosen) >= a.top:
            break
    print(f"# {a.vid} | {info.get('title')} | dur {dur:.0f}s | words {len(words)} | ts-comments {len(hits)}")
    for sc, st, text, cs in sorted(chosen, key=lambda x: x[1]):
        c = f" | C:{cs[0][2]!r}" if cs else ""
        print(f"[{int(st)//60}:{int(st)%60:02d} @{st:.0f}] s={sc:.1f} :: {text[:a.chars]}{c}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
