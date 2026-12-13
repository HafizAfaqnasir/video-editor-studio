#!/usr/bin/env python3
"""Rank timestamp windows mentioned in YouTube comments by likes + mentions."""
import collections
import json
import re
import sys

TS = re.compile(r"\b(?:(\d{1,2}):)?(\d{1,2}):(\d{2})\b")
BUCKET = 30  # seconds per window


def fmt(t):
    h, rem = divmod(t, 3600)
    m, s = divmod(rem, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def main(path, top=15):
    info = json.load(open(path, encoding="utf-8"))
    duration = info.get("duration") or 10**9
    hits = collections.defaultdict(lambda: {"likes": 0, "mentions": 0, "samples": []})
    for c in info.get("comments", []):
        text = c.get("text", "")
        seen = set()
        for m in TS.finditer(text):
            h, mi, s = m.groups()
            t = int(h or 0) * 3600 + int(mi) * 60 + int(s)
            if t > duration:
                continue
            b = t // BUCKET * BUCKET
            if b in seen:
                continue
            seen.add(b)
            hits[b]["likes"] += c.get("like_count") or 0
            hits[b]["mentions"] += 1
            if len(hits[b]["samples"]) < 2:
                hits[b]["samples"].append(text.replace("\n", " ")[:120])
    ranked = sorted(hits.items(), key=lambda kv: kv[1]["likes"] + 10 * kv[1]["mentions"], reverse=True)
    print(f"{'window':<18}{'likes':>8}{'mentions':>10}  sample")
    for b, d in ranked[:top]:
        print(f"{fmt(b) + '–' + fmt(b + BUCKET):<18}{d['likes']:>8}{d['mentions']:>10}  {d['samples'][0]}")


if __name__ == "__main__":
    main(sys.argv[1])
