# Video Editor Studio - setup on a new computer

This folder is a complete AI video-editing workspace for Claude Code: `CLAUDE.md` (the editor's instructions),
`.claude/skills/` (all skills), `.claude/agents/` (SEO sub-agents), `tools/` (FFmpeg + WhisperX pipeline), `presets/` (your style and learned feedback),
`studio/` (Remotion / HyperFrames / Puppeteer workspace) and `assets/`.
Heavy folders (`.venv`, `cache`, `studio/node_modules`, `work`, `input`, `output`) are not included: setup rebuilds them.

## Quick start (for the person)
1. Unzip **every** `video-editor-studio_part*.zip` into the same place on a drive with at least 15 GB free, e.g. `D:\`.
   The parts merge into one `D:\video-editor` folder.
2. Open the Claude desktop app -> **Code** tab -> open that folder. Click **Trust** if asked.
3. Type: **Follow SETUP.md**
4. Then drop a raw video into `input\a-roll\` and type: `/make-video input\a-roll\<file>.mp4`

## What Claude does when told "Follow SETUP.md"
Ask once before installing anything system-wide. Then:

1. **Check / install system tools** (skip what is already there):
   - Node.js 22 LTS or newer: `winget install OpenJS.NodeJS.LTS`
   - FFmpeg (full build): `winget install Gyan.FFmpeg`
   - Python 3.12: `winget install Python.Python.3.12`
   - uv: `winget install astral-sh.uv`
   - Git: `winget install Git.Git`
   Open a new terminal afterwards so PATH updates.
2. **Run the setup script** from this folder:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\setup.ps1
   ```
   It creates `.venv` (WhisperX, yt-dlp, Pillow, optional ClearerVoice), installs the `studio/` npm packages
   (Remotion, HyperFrames, Puppeteer + its Chrome), keeps every cache inside `.\cache`, creates the input/output folders,
   and runs quick checks. Add `-WithClearerVoice` to also install ClearerVoice (~1-2 GB).
3. **Update `CLAUDE.md` "Machine facts"** for the new computer: drive letter/path, GPU (NVIDIA -> WhisperX can use CUDA
   and the `medium` model), free disk space, and fix any `F:\video-editor` paths in `CLAUDE.md` and the skills
   (`grep -r "F:\\video-editor"`) to the new folder.
4. **Account items (the person does these, not Claude):**
   - Claude settings -> Connectors: Higgsfield (AI B-roll), ElevenLabs (voiceover) if wanted.
   - API keys (Apify, Auphonic, Groq/OpenAI, Figma) go in a `.env` file in this folder, typed by the person. Never paste keys into chat.
   - The account plugins (watch, world-class-scriptwriting, sound-design, gta-clipper-skill, ...) also have local copies
     in `.claude/skills/`, so they work even if the plugin is not installed on the new account.
5. **Smoke test:** `.venv\Scripts\python.exe tools\brand_style.py <any short mp4> --name test`, and
   `cd studio; npx remotion still src/index.ts TextCard ..\work\test.png --frame=30`. Report what passed.

## Claude account skills
`skill-uploads/` holds zips of this project's own pipeline skills (rough-cut, audio-polish, color-grade, graphics, sfx,
background-music, edit-video, learn-preset, davinci-resolve, pinokio, gepeto). Upload them in claude.ai -> Settings ->
Skills if you want them on a Claude account too. They already work inside this folder without uploading.

## Known limits
- Kinetograph (Kinetic Typography skill) needs a GPU with good Vulkan or DX12 support. It did not run on an
  Intel UHD 620 laptop (details in CLAUDE.md). Try `npx kinetograph doctor` on the new machine; if it fails, use Remotion / HyperFrames.
- Vox-collage skill: only its SKILL.md was shared (no engine).

## Eye-contact correction and extra catalog skills (added by Claude)
- `tools/gaze_correct.py` — offline eye-contact (gaze) correction for a video file.
  Run with a TensorFlow venv: `python tools/gaze_correct.py in.mp4 out.mp4`.
  Weights (WangWilly/gaze-correction-cam v0.1.1) land in `repos/gaze-correction-cam/`.
- `tools/install_extra_skills.sh` — clones 23 public skill repos and copies their
  skills into `~/.claude/skills` (skipping names already present), then installs
  gstack, the chrome-devtools MCP server and the agent-browser CLI. Run in Git Bash
  on Windows, or bash on Linux/Mac: `bash tools/install_extra_skills.sh`.
