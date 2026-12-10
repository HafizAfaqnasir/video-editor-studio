"""Rotoscope (background removal) with RobustVideoMatting, CPU.

    .venv\\Scripts\\python.exe tools\\rotoscope.py <in.mp4> <out_dir> [--downsample 0.4]

Writes <out_dir>/alpha.mp4 (matte), <out_dir>/fgr.mp4 (foreground) and
<out_dir>/com.mov (ProRes 4444 with alpha, ready to overlay in FFmpeg).
Repo: repos/RobustVideoMatting (GPL-3.0), weights: checkpoints/rvm_mobilenetv3.pth.
downsample: 0.25 for 4K, 0.4 for 1080p, 0.6 for 720p (lower = faster, softer edges).
"""
import argparse
import sys
from pathlib import Path

import common  # noqa: F401  (keeps caches on F:)

RVM = Path(__file__).resolve().parent.parent / "repos" / "RobustVideoMatting"
sys.path.insert(0, str(RVM))

import torch  # noqa: E402
from model import MattingNetwork  # noqa: E402
import inference  # noqa: E402
import inference_utils  # noqa: E402
from fractions import Fraction  # noqa: E402
import av  # noqa: E402


def _writer_init(self, path, frame_rate, bit_rate=1000000):
    # newer PyAV wants a Fraction, not the repo's '%.4f' string
    self.container = av.open(path, mode="w")
    self.stream = self.container.add_stream("h264", rate=Fraction(frame_rate).limit_denominator(100000))
    self.stream.pix_fmt = "yuv420p"
    self.stream.bit_rate = bit_rate


def _writer_write(self, frames):
    # frames: [T, C, H, W]; set the size once, before the codec opens
    if not getattr(self, "_sized", False):
        self.stream.width, self.stream.height = frames.size(3), frames.size(2)
        self._sized = True
    if frames.size(1) == 1:
        frames = frames.repeat(1, 3, 1, 1)
    frames = frames.mul(255).byte().cpu().permute(0, 2, 3, 1).numpy()
    for t in range(frames.shape[0]):
        self.container.mux(self.stream.encode(av.VideoFrame.from_ndarray(frames[t], format="rgb24")))


inference_utils.VideoWriter.__init__ = _writer_init
inference_utils.VideoWriter.write = _writer_write
convert_video = inference.convert_video


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("out_dir")
    ap.add_argument("--downsample", type=float, default=0.4)
    a = ap.parse_args()
    out = Path(a.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    torch.set_num_threads(max(1, torch.get_num_threads()))
    model = MattingNetwork("mobilenetv3").eval()
    model.load_state_dict(torch.load(RVM / "checkpoints" / "rvm_mobilenetv3.pth", map_location="cpu"))
    convert_video(model, input_source=a.src, downsample_ratio=a.downsample, device="cpu",
                  output_type="video", output_composition=str(out / "com_green.mp4"),
                  output_alpha=str(out / "alpha.mp4"), output_foreground=str(out / "fgr.mp4"),
                  output_video_mbps=8, seq_chunk=4)
    # foreground + alpha -> ProRes 4444 with real transparency
    import subprocess
    subprocess.run([common.ffmpeg_bin(), "-y", "-loglevel", "error", "-i", str(out / "fgr.mp4"),
                    "-i", str(out / "alpha.mp4"), "-filter_complex",
                    "[1:v]format=gray[a];[0:v][a]alphamerge,format=yuva444p10le",
                    "-c:v", "prores_ks", "-profile:v", "4444", str(out / "com.mov")], check=True)
    print("done:", out)


if __name__ == "__main__":
    main()
