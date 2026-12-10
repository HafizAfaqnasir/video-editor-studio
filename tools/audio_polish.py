"""Audio polish: high-pass, denoise, compress, loudness-normalise, hard limiter.

Usage: python tools/audio_polish.py --job NAME [--preset default] [--input FILE]
Reads work/NAME/cut.mov (default), writes work/NAME/voice.wav
Optional: "use_clearervoice": true in the preset runs ClearerVoice-Studio
(pip install clearvoice; heavy, CPU-slow) before the FFmpeg chain.
"""
import argparse

from common import ffmpeg, job_dir, load_preset


def clearervoice(src_wav, out_wav):
    from clearvoice import ClearVoice
    cv = ClearVoice(task="speech_enhancement", model_names=["MossFormer2_SE_48K"])
    out = cv(input_path=str(src_wav), online_write=False)
    cv.write(out, output_path=str(out_wav))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--job", required=True)
    ap.add_argument("--preset", default="default")
    ap.add_argument("--input")
    a = ap.parse_args()
    cfg = load_preset(a.preset)["audio"]
    d = job_dir(a.job)
    src = a.input or d / "cut.mov"

    raw = d / "voice_raw.wav"
    ffmpeg(["-i", src, "-vn", "-ac", "1", "-ar", "48000", raw])
    if cfg.get("use_clearervoice"):
        print("[audio-polish] ClearerVoice enhancement...")
        enhanced = d / "voice_enhanced.wav"
        clearervoice(raw, enhanced)
        raw = enhanced

    limit = 10 ** (cfg["limiter_db"] / 20)
    chain = ",".join([
        f"highpass=f={cfg['highpass_hz']}",
        f"afftdn=nr={cfg['denoise_nr']}:nf={cfg['denoise_nf']}",
        "acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2",
        f"loudnorm=I={cfg['target_lufs']}:TP={cfg['limiter_db']}:LRA=9",
        f"alimiter=limit={limit:.3f}:level=disabled",
        "aresample=48000",
    ])
    ffmpeg(["-i", raw, "-af", chain, "-ac", "2", d / "voice.wav"])
    print(f"[audio-polish] done -> {d / 'voice.wav'}")


if __name__ == "__main__":
    main()
