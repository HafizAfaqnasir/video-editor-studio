"""Generate a music bed with ACE-Step 1.5 (CPU, DiT-only, instrumental).

Run with ACE-Step's own env (not the main .venv):
    repos\\ACE-Step-1.5\\.venv\\Scripts\\python.exe tools\\music_gen.py "lofi chill beat, soft piano" out_dir [--duration 30] [--bpm 90]

First run downloads the turbo model into repos/ACE-Step-1.5/checkpoints (several GB, F:).
CPU is slow (minutes per track). Output: <out_dir>/*.flac, then use the `background-music` skill to loop/duck it.
"""
import argparse
import os
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ACE = ROOT / "repos" / "ACE-Step-1.5"
CACHE = ROOT / "cache"
for var, sub in {"HF_HOME": "hf", "TORCH_HOME": "torch", "XDG_CACHE_HOME": "xdg", "TEMP": "tmp", "TMP": "tmp",
                 "MODELSCOPE_CACHE": "modelscope"}.items():
    os.environ[var] = str(CACHE / sub)
os.environ.setdefault("ACESTEP_INIT_LLM", "false")
sys.path.insert(0, str(ACE))
# resolve user paths against the caller's folder before switching into the ACE-Step repo
sys.argv = [sys.argv[0]] + [str(Path(x).resolve()) if i == 1 else x for i, x in enumerate(sys.argv[1:])]
os.chdir(ACE)

from acestep.handler import AceStepHandler  # noqa: E402
from acestep.llm_inference import LLMHandler  # noqa: E402
from acestep.inference import GenerationParams, GenerationConfig, generate_music  # noqa: E402


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("caption")
    ap.add_argument("out_dir")
    ap.add_argument("--duration", type=float, default=30)
    ap.add_argument("--bpm", type=int, default=None)
    ap.add_argument("--seed", type=int, default=-1)
    a = ap.parse_args()
    out = Path(a.out_dir).resolve()
    out.mkdir(parents=True, exist_ok=True)
    t0 = time.time()
    dit = AceStepHandler()
    msg, ok = dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="cpu")
    print("init:", ok, msg[:300] if msg else "")
    if not ok:
        sys.exit(1)
    print(f"model ready in {time.time() - t0:.0f}s")
    params = GenerationParams(caption=a.caption, lyrics="[Instrumental]", instrumental=True,
                              duration=a.duration, bpm=a.bpm, thinking=False, seed=a.seed)
    config = GenerationConfig(batch_size=1, audio_format="flac")
    t1 = time.time()
    res = generate_music(dit, LLMHandler(), params, config, save_dir=str(out))
    if not res.success:
        sys.exit(f"failed: {res.error}")
    for au in res.audios:
        print("wrote", au["path"])
    print(f"generated in {time.time() - t1:.0f}s")


if __name__ == "__main__":
    main()
