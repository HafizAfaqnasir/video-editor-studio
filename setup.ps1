# Video Editor Studio - setup script (Windows PowerShell)
# Run from the project folder:  powershell -ExecutionPolicy Bypass -File .\setup.ps1 [-WithClearerVoice]
param([switch]$WithClearerVoice)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root
Write-Host "Video Editor Studio setup in $Root" -ForegroundColor Cyan

# Keep every cache inside the project (not on C:)
$Cache = Join-Path $Root "cache"
foreach ($d in "npm","puppeteer","uv","hf","torch","tmp","xdg") { New-Item -ItemType Directory -Force (Join-Path $Cache $d) | Out-Null }
$env:npm_config_cache   = Join-Path $Cache "npm"
$env:PUPPETEER_CACHE_DIR = Join-Path $Cache "puppeteer"
$env:UV_CACHE_DIR       = Join-Path $Cache "uv"
$env:HF_HOME            = Join-Path $Cache "hf"
$env:TORCH_HOME         = Join-Path $Cache "torch"
$env:TEMP               = Join-Path $Cache "tmp"
$env:TMP                = $env:TEMP

# Folders
foreach ($d in "input\a-roll","input\reference","input\voiceover","work","output","assets\sfx","assets\music","assets\logos","assets\luts","assets\fonts") {
  New-Item -ItemType Directory -Force (Join-Path $Root $d) | Out-Null
}

# 1. Check system tools
$missing = @()
foreach ($t in "node","npm","ffmpeg","ffprobe","uv","git") {
  if (Get-Command $t -ErrorAction SilentlyContinue) { Write-Host "  ok  $t" } else { Write-Host "  MISSING $t" -ForegroundColor Yellow; $missing += $t }
}
if ($missing.Count -gt 0) {
  Write-Host "Install the missing tools (see SETUP.md step 1), open a new terminal and run this script again." -ForegroundColor Yellow
  exit 1
}

# 2. Python env (.venv) with WhisperX + yt-dlp + Pillow
if (-not (Test-Path ".venv\Scripts\python.exe")) {
  Write-Host "Creating .venv (Python 3.12)..."
  uv venv .venv --python 3.12
}
Write-Host "Installing Python packages (WhisperX is large, this takes a while)..."
uv pip install --python .venv\Scripts\python.exe whisperx faster-whisper yt-dlp pillow numpy soundfile scipy
if ($WithClearerVoice) { uv pip install --python .venv\Scripts\python.exe clearvoice }

# 3. Node workspace (Remotion, HyperFrames, Puppeteer, Kinetograph)
Write-Host "Installing studio npm packages..."
Push-Location studio
npm install --no-fund --no-audit
# Newer npm skips Puppeteer's postinstall, so fetch its Chrome explicitly (into cache\puppeteer)
npx puppeteer browsers install chrome
npx puppeteer browsers install chrome-headless-shell
Pop-Location

# 4. Checks
Write-Host "`nChecks:" -ForegroundColor Cyan
& .venv\Scripts\python.exe -c "import whisperx, PIL; print('  ok  whisperx + pillow')"
Push-Location studio
npx hyperframes doctor
Pop-Location
Write-Host "`nSetup done. Next: update CLAUDE.md 'Machine facts' for this computer, then /make-video input\a-roll\<file>.mp4" -ForegroundColor Green
