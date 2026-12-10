"""List out_drive files that are finished (<limit, not being written) and not yet uploaded.
Usage: python drive_ready.py <out_drive> <uploaded.txt> [--mark name1,name2]
Prints sha256|abs_path|folder per ready file. --mark appends names to uploaded.txt."""
import hashlib, subprocess, sys
from pathlib import Path

root, done_f = Path(sys.argv[1]).resolve(), Path(sys.argv[2])
if "--mark" in sys.argv:
    with done_f.open("a", encoding="utf-8") as fh:
        for n in sys.argv[sys.argv.index("--mark") + 1].split(","):
            fh.write(n.strip() + "\n")
    sys.exit()
done = set({l.strip() for l in done_f.read_text(encoding="utf-8-sig").splitlines()}) if done_f.exists() else set()
busy = subprocess.run(["powershell", "-NoProfile", "-Command",
    "Get-CimInstance Win32_Process -Filter \"Name='ffmpeg.exe'\" | % CommandLine"], capture_output=True, text=True).stdout
for f in sorted(root.rglob("*")):
    if not f.is_file() or f.suffix not in (".mp4", ".txt"):
        continue
    key = f"{f.parent.name}/{f.name}"
    if key in done or f.name in busy or f.stat().st_size > 7_300_000:
        continue
    h = hashlib.sha256(f.read_bytes()).hexdigest()
    print(f"{h}|{f.as_posix()}|{f.parent.name}")

