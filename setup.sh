#!/usr/bin/env bash
# Video Editor Studio - setup for Linux / claude.ai/code cloud sessions.
# Windows uses setup.ps1. Run from the project folder: bash setup.sh
set -euo pipefail
cd "$(dirname "$0")"
ROOT=$PWD
echo "Video Editor Studio setup in $ROOT"

# Keep every cache inside the project
mkdir -p cache/{npm,puppeteer,uv,hf,torch,tmp,xdg}
export UV_CACHE_DIR=$ROOT/cache/uv npm_config_cache=$ROOT/cache/npm
export PUPPETEER_CACHE_DIR=$ROOT/cache/puppeteer PUPPETEER_SKIP_DOWNLOAD=1
mkdir -p input/{a-roll,reference,voiceover} work output assets/{sfx,music,logos,luts,fonts}

for t in node npm ffmpeg ffprobe uv git; do
  command -v "$t" >/dev/null || { echo "MISSING $t"; exit 1; }
done

# Cloned third-party repos (shallow)
git submodule update --init --depth 1 --jobs 8 || echo "some submodules failed (network?)"

# Python env: WhisperX + pipeline deps. torch/torchaudio 2.8 because WhisperX 3.3
# (pyannote) still uses torchaudio.AudioMetaData, removed in torchaudio 2.9.
# numpy 1.26.4 is required by WhisperX.
[ -x .venv/bin/python ] || uv venv .venv --python 3.12
uv pip install --python .venv/bin/python whisperx faster-whisper yt-dlp pillow \
  soundfile scipy librosa "numpy==1.26.4" "torch==2.8.0" "torchaudio==2.8.0"

# Node workspaces (Remotion, HyperFrames, reel styles). Chrome: use the system /
# Playwright Chromium via --browser-executable instead of Puppeteer's download.
(cd studio && npm install --no-fund --no-audit)
(cd studio/reel-studio && npm install --no-fund --no-audit)

# Owner's public GitHub repos into my-github/ (git-ignored)
bash tools/sync_my_github.sh || echo "my-github sync had failures"

.venv/bin/python -c "import whisperx, PIL; print('ok  whisperx + pillow')"
echo "Setup done."
