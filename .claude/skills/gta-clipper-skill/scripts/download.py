#!/usr/bin/env python3
"""Download a stream/VOD (<=1080p) to <out>/source.mp4 plus info.json and chat.json.

Usage:
  python3 download.py URL --out work/<id> [--section 01:00:00-02:30:00]
                         [--cookies-from-browser chrome]
"""
import argparse
import glob
import json
import os
import sys


def to_sec(t):
    parts = [float(p) for p in t.strip().split(":")]
    s = 0.0
    for p in parts:
        s = s * 60 + p
    return s


def parse_chat(path, offset):
    """yt-dlp writes YouTube live chat as JSON lines. Keep just timestamps + text."""
    out = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            try:
                obj = json.loads(line)
            except Exception:
                continue
            act = obj.get("replayChatItemAction", {})
            ms = act.get("videoOffsetTimeMsec")
            if ms is None:
                continue
            text = ""
            try:
                for a in act.get("actions", []):
                    item = a.get("addChatItemAction", {}).get("item", {})
                    r = item.get("liveChatTextMessageRenderer") or item.get("liveChatPaidMessageRenderer")
                    if r:
                        text = "".join(run.get("text", "") for run in r.get("message", {}).get("runs", []))
            except Exception:
                pass
            t = int(ms) / 1000.0 - offset
            if t >= 0:
                out.append({"t": round(t, 2), "text": text})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url")
    ap.add_argument("--out", required=True)
    ap.add_argument("--section", help="HH:MM:SS-HH:MM:SS")
    ap.add_argument("--cookies-from-browser", dest="cookies")
    ap.add_argument("--no-chat", action="store_true")
    a = ap.parse_args()

    try:
        import yt_dlp
        from yt_dlp.utils import download_range_func
    except ImportError:
        sys.exit("yt-dlp missing: pip install -r requirements.txt")

    os.makedirs(a.out, exist_ok=True)
    opts = {
        "format": "bv*[height<=1080]+ba/b[height<=1080]/b",
        "merge_output_format": "mp4",
        "outtmpl": os.path.join(a.out, "source.%(ext)s"),
        "writeinfojson": False,
        "noplaylist": True,
        "quiet": False,
        "retries": 10,
        "fragment_retries": 10,
        "concurrent_fragment_downloads": 4,
    }
    offset = 0.0
    if a.section:
        start, end = a.section.split("-")
        offset = to_sec(start)
        opts["download_ranges"] = download_range_func(None, [(to_sec(start), to_sec(end))])
        opts["force_keyframes_at_cuts"] = True
    if a.cookies:
        opts["cookiesfrombrowser"] = (a.cookies,)
    if not a.no_chat:
        opts["writesubtitles"] = True
        opts["subtitleslangs"] = ["live_chat"]

    print("✓ Stream download ho raha hai…")
    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(a.url, download=True)
    except Exception as e:
        msg = str(e)
        print(f"✗ Download failed: {msg}")
        if any(k in msg.lower() for k in ["sign in", "login", "age", "bot", "private", "members", "403", "region"]):
            print("  Hint: re-run with --cookies-from-browser chrome (or the browser you're signed into).")
        sys.exit(1)

    info_small = {k: info.get(k) for k in
                  ["id", "title", "uploader", "channel", "channel_url", "webpage_url",
                   "duration", "upload_date", "extractor"]}
    info_small["section_offset"] = offset
    with open(os.path.join(a.out, "info.json"), "w", encoding="utf-8") as f:
        json.dump(info_small, f, ensure_ascii=False, indent=2)

    # normalise output name to source.mp4
    target = os.path.join(a.out, "source.mp4")
    if not os.path.exists(target):
        vids = [p for p in glob.glob(os.path.join(a.out, "source.*"))
                if p.rsplit(".", 1)[-1] in ("mkv", "webm", "mov")]
        if not vids:
            sys.exit("✗ Download finished but no video file was found.")
        import subprocess
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", vids[0], "-c", "copy",
                        target], check=True)
        os.remove(vids[0])

    chats = glob.glob(os.path.join(a.out, "*live_chat*.json"))
    if chats:
        msgs = parse_chat(chats[0], offset)
        with open(os.path.join(a.out, "chat.json"), "w", encoding="utf-8") as f:
            json.dump(msgs, f, ensure_ascii=False)
        os.remove(chats[0])
        print(f"✓ Chat replay: {len(msgs)} messages")
    else:
        print("  (no chat replay available — hype detection will use audio + speech only)")

    print(f"✓ Saved {os.path.join(a.out, 'source.mp4')}  —  {info_small.get('title')}")


if __name__ == "__main__":
    main()
