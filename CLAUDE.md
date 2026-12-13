# Video Editor Agent

You are this project's video editor. You edit raw talking-head / YouTube footage into finished videos
using the FFmpeg + WhisperX pipeline in `tools/`, driven by the skills in `.claude/skills/`.

## Machine facts (important)
- Windows 11, Intel UHD 620 (no NVIDIA GPU) -> WhisperX runs on CPU (int8). Use `small` model by default; `medium` only if asked.
- **C: drive is almost full.** Keep everything on F:. `tools/common.py` already points HF/torch/uv/TEMP caches to `F:\video-editor\cache`. Never pip-install into the global Python.
- Python env: `F:\video-editor\.venv` (run scripts with `.venv\Scripts\python.exe tools\<script>.py`).
- No Premiere Pro / DaVinci Resolve installed. Editing is done directly with FFmpeg; see the `davinci-resolve` skill for the optional Resolve route.

## Layout
- `input/` raw footage · `work/<job>/` all stage files · `assets/sfx`, `assets/music` · `presets/*.json` style presets · `output/`
- Final exports go to `F:\video-editor\output` (preset `export.dest`; switch to `~/Downloads` once C: has space).

## Pipeline (skill per stage)
1. `rough-cut` — WhisperX transcript, drop silences/fillers/retakes -> `cut.mov`, `cut_words.json`
2. `audio-polish` — high-pass, denoise, compress, loudnorm, hard limiter -6 dB -> `voice.wav`
3. `color-grade` — generated LUT look (autumn default) at 80% + saturation 1.2 -> `color_filter.txt`
4. `graphics` — word-highlight pop captions (ASS) + film grain / scanlines / glow / lens / chromatic aberration
5. `sfx` — synthesised pop/click/whoosh on caption pops -> `sfx.wav`
6. `background-music` — licensed track, looped, faded, ducked under voice -> `music.wav`
7. Human review (`review.mp4`, 720p) -> 8. Export (YouTube 4K 2160p 23.976)
- `edit-video` runs all of it; `learn-preset` turns review feedback into preset changes.

## Studio workflow: `/make-video` (added 2026-12-02)
`/make-video input\a-roll\<file>` = the pipeline above plus a director loop and graphics/B-roll:
Intake -> `rough-cut` -> `audio-polish` -> `brand-style` (if a reference is in `input/reference/`) -> `storyboard-plan` (**stop for approval**)
-> `color-grade` + `graphics` + `motion-graphics` + `broll-sfx` + `sfx` + `background-music` -> review.mp4 (**stop**) -> `export-master`.
- Extra folders: `input/a-roll`, `input/reference`, `input/voiceover`, `assets/logos`, `assets/luts`; style rules in `presets/styleguide.md`.
- `tools/brand_style.py`: reference video -> a frame every 0.5 s, contact sheets, cuts/min, palette (`work/style_<name>/`).
- Node workspace `studio/` (Remotion Studio `npm run remotion`, HyperFrames `npx hyperframes`, Kinetograph, Puppeteer `web_capture.mjs`).
  Before any npm/npx: `$env:npm_config_cache="F:\video-editor\cache\npm"`; `$env:PUPPETEER_CACHE_DIR="F:\video-editor\cache\puppeteer"`.
- Installed and tested 2026-12-02: Remotion 4.0.548 (test still OK), HyperFrames 0.10.6, Puppeteer (screenshot + recording OK, Chrome in `cache/puppeteer`),
  ClearerVoice in `.venv` (`use_clearervoice: true` in the preset; first run downloads models to `cache/`). Already present before: Node 26, FFmpeg 9.1, WhisperX, uv, Python 3.12.
- Not installable from here (user connects them in Claude settings -> Connectors, or adds keys to `.env` themselves): Higgsfield (AI B-roll),
  ElevenLabs (AI voiceover), Apify (competitor reel scraping), Auphonic (cloud audio). Ask before anything that spends credits or uploads media.
- Feedback is saved into presets/styleguide/skills via `learn-preset`, never as one-off script hacks.

## User's own installed skills - use them inside the pipeline
These come from the user's Claude account and a copy of each is also saved in `.claude/skills/` (copied 2026-11-29), so they work in this project even if the account plugin is turned off. The plugin name (`watch:watch`) and the local copy (`watch`) are the same skill; prefer the plugin version when both are listed, since it gets updates. Invoke them with the Skill tool at these points:

| When | Skill | Use it for |
|---|---|---|
| Before shooting / script needed | `world-class-scriptwriting:world-class-scriptwriting` | Write or tighten the video script and hook |
| Reference video given (graphics stage) | `watch:watch` | Watch the reference, extract pacing, caption style, grade, SFX -> new `presets/<name>.json` |
| SFX + music stage | `sound-design:sound-design` | Decide which hits, where, music mood/level; then set `sfx` / `music` preset values |
| Human review (before showing review.mp4) | `watch:watch` on `work/<job>/review.mp4` | Self-QC: check cuts, captions, audio before the user sees it |
| After export | `gta-clipper-skill:gta-clipper-skill` | Turn the finished video into 9:16 shorts with captions |
| Shorts strategy / hooks / posting | `ai-clipping-operator:ai-clipping-operator` | Pick viral moments, write hooks, score clips |
| Title, description, thumbnail text | `world-class-brand-copywriter:world-class-brand-copywriter` | YouTube title/description copy |
| AI-generated B-roll / shots | `ai-cinematic-prompt-director:ai-cinematic-prompt-director`, `cinematic-lighting:cinematic-lighting` | Prompts for B-roll to insert into the edit |
| Full AI film / ad projects | `ai-filmmaking-workflow:ai-filmmaking-workflow` | Asset sheets, shot list, QC before using this pipeline for post |
| AI influencer videos | `ai-influencer-production-pipeline:ai-influencer-production-pipeline` | Generate the footage, then edit it here |
| New AI influencer (character, face consistency, scenes) | `ai-influencer-director:ai-influencer-director` | Build the character + shots, then edit the footage here |
| Channel/brand strategy, positioning, offers | `unified-marketing-intelligence:unified-marketing-intelligence` | What the video/series should say and to whom |
| Messages to clients/creators (email, WhatsApp, DMs) | `universal-communication-writer:universal-communication-writer` | Outreach, delivery notes, follow-ups |
| One-click local AI apps (e.g. ClearerVoice, voice/video models) | `pinokio`, `gepeto` | Find/launch local AI tools via Pinokio |

If a skill is missing in a session, tell the user it may be disabled in Claude settings -> Skills/Plugins.

## Style skills from "Master Video Editing on Claude" (added 2026-12-02)
These are third-party skills from a course PDF (Drive files, read and installed into `.claude/skills/`; originals kept in `cache/skill_downloads/`).
Each brings its own setup script that installs Node/ffmpeg/Chromium/Python packages: **ask the user before running any setup or install**,
and do installs on F: only (point npm/pip caches at `F:\video-editor\cache`), never into the global Python.
Use `python` / `py` on Windows where a skill writes `python3`, and our `.venv` where it fits.

| Course name | Skill | Use it for |
|---|---|---|
| Founder's Content | `video-editing-skill` | Alternative talking-head editor (faster-whisper, punch-ins, SRT + chapters). Our `edit-video` pipeline stays the default; use this only when asked. Never post via WoopSocial without a clear yes. |
| 3D Animation | `3d-editing-style` | Vertical talking-head -> word-by-word low-poly 3D cutaways (HyperFrames + Three.js). Uses the HyperFrames skills below. |
| (engine) HyperFrames by HeyGen | `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `style-sampling`, `reverse-any-video`, `remotion-to-hyperframes`, `figma`, `slideshow` | HTML -> video engine (v0.10.6, `studio/node_modules`). Skills copied from the repo tag v0.10.6 on 2026-12-02. `hyperframes doctor`: FFmpeg + Chrome OK; Docker/Kokoro/MusicGen optional and not installed. |
| Motion Graphics | `engineering-failures-video` | ~10-min faceless documentary (navy grid, evidence boxes, neon diagrams). Original studio notes: `reference/studio-claude.md`, `reference/studio-setup.md`. |
| 2D Explainer | `orbit-space-videos` | "What would kill you first on ___" 2D space explainers, NASA images, Kokoro free voice. |
| UI Animation | `ui-redline-walkthrough` | Before/after UI screenshots -> red-ink redline walkthrough MP4 (Playwright). |
| Vox-Style Animation | `vox-collage-explainer` | Vox-style paper collage explainer. Only SKILL.md was shared: its `scripts/vox.py` engine is missing, so it is a style/workflow guide until the engine is added. |
| Anatomy | `anatomy` | Interactive isometric SVG figures/explainers (Node 20+, Chrome). Publishing to its community gallery only when the user asks. |
| Kinetic Typography | `kinetograph` (+ `kinetograph-create/-markup/-render/-studio/-migrate/-docs/-upgrade`) | Browser-free programmatic video engine (Remotion API / HTML / HyperFrames, Rust GPU compositor). npm `kinetograph@0.3.0` is in `studio/`, but **it has not run on this laptop yet** (2026-12-02, Intel UHD 620 driver 31.0.101.2140): default/Vulkan segfaults at GPU device creation, also on Node 22 (`tools/node22`) and with `KINETOGRAPH_SKIA_CPU=1`. With `WGPU_BACKEND=dx12` the device opens, but `new Renderer()` had not finished after a full 20 minutes (with `KINETOGRAPH_SKIA_CPU=1`, Node 26). Root cause unconfirmed. Use Remotion or HyperFrames instead. |
| Split-Screen Edit / Skill Builder | none | The PDF links a claude.ai "Style Studio Plus" app, not a skill file. |
| Claude x Higgsfield | none | Website https://higgsfield.ai/skills (Higgsfield's own skills). |

## Marketing + Flow skills (added 2026-12-02, from the user's zips)
- `flow-shorts-film-director`: AI brand shorts in Google Flow (concept -> Storyboard Studio -> one Omni video batch -> edit). Workflow as written,
  but the user names the browser each time (ask if they haven't; no default account). Get a yes in chat before any credit charge.
- marketing-skills (51, MIT): `seo` + `seo-*`, `internal-linking`, `content-strategy`, `content-audit`, `cro`, `customer-research`, `competitor-intel`,
  `lead-magnets`, `linkedin-ads`, `marketing-council`, `product-launch`, `campaign-report`, `marketing-monthly`, `pipeline-analysis`,
  `writing-assistant`, `copy-deslop`, `copy-longform`, `cinemagraph`, `beautify-github-readme`, `frontend-design-anti-slop`.
  18 SEO sub-agents are in `.claude/agents/`. Nothing was installed or run: the SEO runtime setup, API keys and MCP connectors are only added when the user asks.
- The same 52 skills are in the Afaq desktop app (`F:\afaq\skills`, read-only lookup).

## Open-source repos (added 2026-12-04, clones in `repos/`)
All shallow clones; every cache via `. tools\f-drive-env.ps1` (dot-source it before any npm/uv/pip/model download).
| Repo | Where / how | Status |
|---|---|---|
| blotato/contentskills | Engine in `repos/contentskills`; its 12 skills are installed **here** as `cs-*` (`cs-make-video`, `cs-collage`, `cs-quality-check`, `cs-generate`, `cs-content-coach`, `cs-post-writer`, `cs-post-grader`, `cs-viral-hooks`, `cs-repurpose`, `cs-brand-brief`, `cs-personal-brand-os`, `cs-post-scheduler`). Work from this folder; run its `npm run …` commands with cwd `repos/contentskills`. Dashboard: `npm run link` (port 4600). Review-page feedback: run `npm run watch` there in the background (Monitor) while the user reviews. | npm install + `npm run setup` (models in its `.tools/`) |
| matt-j-penny rough-cut, free-b-roll, motion-graphics, storyboard | skills `mp-rough-cut`, `mp-b-roll`, `mp-motion-graphics`, `mp-storyboard` (prefixed so our own skills keep their names) | Standalone mode. Keys the user adds to `.env`: `DEEPGRAM_API_KEY` (rough-cut, storyboard), `PEXELS_API_KEY` / `PIXABAY_API_KEY` / `UNSPLASH_ACCESS_KEY` (b-roll). Our pipeline skills stay the default. |
| heygen-com/hyperframes (Reverse Any Video) | already installed 2026-12-02 (`reverse-any-video` skill, `studio/`) | not re-cloned |
| getopenscreen/openscreen | skills `openscreen-*` (demo, capture, motion, effects, sound, review, deliver) | Needs the OpenScreen app: the user installs it from the Microsoft Store themselves, then its MCP server is connected. |
| PeterL1n/RobustVideoMatting (rotoscoping) | `tools/rotoscope.py in out_dir [--downsample 0.4]` -> `alpha.mp4`, `fgr.mp4`, `com.mov` (ProRes 4444 alpha), `com_green.mp4` | Works on CPU in main `.venv` (tested 2026-12-04: 1080p ~2 s/frame, so 1 min of video ~ 50 min). GPL-3.0. |
| hkchengrex/MMAudio (video -> SFX) | `repos/MMAudio/.venv` (Python 3.11, CPU torch); `python demo.py --duration=8 --video=<clip> --prompt "..."` | CPU only = very slow; weights download on first run to `repos/MMAudio/weights`. |
| ACE-Music/ACE-Step-1.5 (music generation) | `repos/ACE-Step-1.5` (`uv sync` env); CPU: DiT-only, `ACESTEP_INIT_LLM=false`, 2B turbo | Slow on CPU; for real use a cloud GPU. Use only output the user is happy to own (model is MIT). |
| WangWilly/gaze-correction (eye contact) | cloned only | **Not set up**: 2019 TensorFlow-1 live-webcam demo (socket + dlib, per-screen calibration), not a file-based video tool. |
- Routing: long-form YouTube / talking-head master -> our `/make-video` + `edit-video`. Vertical reel/short/TikTok in a ContentSkills theme (editorial, tech, glass, collage, comic...), faceless reel from a topic, or "edit like this reel" -> `cs-make-video`. Social post writing/hooks -> `cs-*` writing skills. Screen-recorded demo -> `openscreen-demo`. Remove background / rotoscope -> `tools/rotoscope.py`.
- Never `uv pip install` into the main `.venv` without checking what it upgrades: WhisperX needs `numpy==1.26.4` (pims tried to pull numpy 2 on 2026-12-04; reverted).

## Reel animation styles (added 2026-12-05)
5-second 9:16 Remotion motion graphics as slash commands; each can also cut its clip into a user video (`scripts/edit_video.py`: insert / pip / prepend / append).
`/animate` shows the menu of all 20. Studio folder: `studio/reel-studio` (installed 2026-12-05: remotion 4.0.548, react 18, three 0.169; the 9 tested styles are in `src/styles` and registered in `src/Root.tsx`).
Render with `--gl=angle --browser-executable=<chrome.exe in cache/puppeteer>`; test stills of PaperDesk (2D) and MapRoute (3D) rendered OK.
- From github.com/rajshaikh-ai/claude-animation-styles (MIT, clone in `repos/claude-animation-styles`, recipes by Shaan Johari @viashaan), each with a tested `.tsx`:
  `map-route`, `headline`, `paper-desk`, `stat-chart`, `teardown`, `ink-wash`, `app-mockup`, `screen-zoom`, `timeline`, `animate`.
- Written here in the same format (recipe card only, no public source found for these names; the first good render saves its `.tsx` into the skill's `references/`):
  `kinetic-type`, `hologram`, `chat-thread`, `deep-time`, `ink-doodle`, `globe-arcs`, `terminal`, `pov-doodle`, `blue-grid`, `ui-cursor`, `split-screen`.

## Code-film, 3D and FX repos (added 2026-12-07, shallow clones in `repos/`)
| Repo | Skill / tool | Status |
|---|---|---|
| lemomo-ai/lemo-opuscar (99 film styles) | `lemo-opuscar` (uses the F: clone in place; never the upstream `~/lemo-opuscar` installer) | Cloned without files >1 MB. Installed 2026-12-07: npm + own `.venv` (core tier). Renders with our Chrome via `PLAYWRIGHT_CHROME` (set in `f-drive-env.ps1`). |
| patch-gg/pixelfx (244 pixel FX, MIT) | `pixelfx` | Works, no install (`node tools/render.mjs fire/torch` tested). |
| Vincentwei1021/video-shotcraft (124 shot cards, Apache-2.0) | `video-shotcraft` | `template/` + `workbench/` npm installed, test still OK. Freesound needs a key in `.env`. |
| JohnHeibel/ClaudeAnimationBase (hand-painted Clawd, MIT) | `clawd-animation` | npm installed, test sheet OK; avoid watercolour fills on the UHD 620. |
| ahujasid/mcp-for-blender (GPL-3.0) | `blender-mcp` | Blender 5.3 portable in `F:\Blender\blender-5.3.0-windows-x64` (prefs on F:), addon enabled, MCP in project `.mcp.json` (telemetry off). Socket test OK. |
| yihui-dev/awesome-opus5-5-videos + joeseesun/opus-video-prompts | `opus-video-prompts` | Prompt libraries (703 + 18), read only. |
| mrdoob/three.js, pmndrs/react-three-rapier, pmndrs/react-postprocessing (MIT) | `r3f-3d` (through Remotion in `studio/reel-studio`) | Clones for docs/examples (three.js without files >300 KB). Installed in `studio/reel-studio`: drei 9, rapier 1.5, postprocessing 2. Test `src/r3f-test` (baked physics + bloom) rendered OK. |
| librosa/librosa (beat sync) | `beat-sync` + `tools/beat_sync.py` (beats/downbeats/onsets -> seconds + frames) | librosa 0.10.2 already in `.venv`; tested. |

## Creative website skills (added 2026-12-07)
Website design/animation skills (38). Source zip kept in `cache/skill_downloads/world-class-creative-web/`, repos in `repos/web-motion/`.
- **Start with `world-class-creative-web`** (user's own package): brief -> art + motion direction -> still-frame gate -> lightest stack -> build -> browser QA -> evidence report. Its 3 demo sites (`examples/`) are dependency-free; tested 2026-12-07 in the in-app browser (no console errors, finish/bag interactions OK). `scripts/test_demos.py` needs Python Playwright, which is not installed.
- `brief2motion` (MIT): brief -> site with motion, measured in a real browser. `motion-design` (LottieFiles, MIT): timing/easing/choreography principles.
- Official GSAP skills (MIT; the GSAP runtime itself is under GreenSock's Standard license, not MIT): `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-react`, `gsap-frameworks`, `gsap-plugins`, `gsap-performance`, `gsap-utils`.
- frankxai (CC0): `motion-director`, `web-motion-auditor`, `site-motion-excellence-director`, `generative-media-director`, `remotion-video-agent`.
- Motionstack (MIT, July 2026 refresh of zurelc/claudeskills): `threejs-webgl`, `react-three-fiber`, `web3d-integration-patterns`, `motion-framer`, `animejs`, `react-spring-physics`, `lottie-animations`, `rive-interactive`, `spline-interactive`, `barba-js`, `locomotive-scroll`, `scroll-reveal-libraries`, `lightweight-3d-effects`, `animated-component-libraries`, `modern-web-design`, `pixijs-2d`, `babylonjs-engine`, `playcanvas-engine`, `aframe-webxr`, `blender-web-pipeline`, `substance-3d-texturing`, and `motionstack-gsap-scrolltrigger` (renamed so the official `gsap-scrolltrigger` keeps its name).
- Not installed: animation-forge and awwwards-motion have no license file (rights unclear).
- **3D / WebGL / Spline set (added 2026-12-07, all MIT, repos in `repos/web-motion/`):**
  - `spline` (official splinetool/spline-skills): builds 3D scenes and 2D pages live in the Spline editor through the **Spline MCP server** (`https://mcp.spline.design/mcp`, added to the project `.mcp.json`). The user signs in to their own Spline account in the browser the first time; restart the session to load the tools. Without the tools, say so; don't hand-write Three.js instead. Spline scenes in our own code: `repos/web-motion/react-spline` (`@splinetool/react-spline`) and `repos/web-motion/r3f-spline` (load into R3F); the older `spline-interactive` skill covers both. Not cloned: `spline-ios` (iOS-only, 500 MB, no license).
  - iart-ai/webgl-animation-skills: `threejs-animation`, `shader-glsl`, `particle-system`.
  - Flaeren: `immersive-3d-web` (3D hero scenes, scroll camera, retrofitting 3D into an existing site; with `docs/`, `reference/`, `mock-up/`).
  - Impertio-Studio Three.js package (24): `threejs-core-*` (renderer, scene-graph, math, raycaster), `threejs-syntax-*` (geometries, materials, loaders, controls, shaders), `threejs-impl-*` (animation, lighting, shadows, post-processing, physics, drei, react-three-fiber, audio, webgpu, xr, ifc-viewer), `threejs-errors-*` (rendering, performance), `threejs-agents-*` (scene-builder, model-optimizer).
  - Emmraan/agent-skills (only its `animation-webgl` picks that were new): `emmraan-react-three-fiber` (renamed; we already had `react-three-fiber`), `motion`, `microinteractions`, `game-developer`, `steve-jobs-design-review`. Its GSAP/anime/Babylon/etc. copies were skipped as duplicates.
  - Which to use: website brief -> `world-class-creative-web`; 3D hero -> `immersive-3d-web` + `threejs-animation`; Three.js bugs -> `threejs-errors-*`; visual 3D design the user wants to keep editing -> `spline`.
- Websites go in their own folder (e.g. `F:\video-editor\web\<name>\` or a new project), not inside the video pipeline folders. npm packages per site, with `tools\f-drive-env.ps1` dot-sourced first.

## ComfyUI (added 2026-12-07)
- Comfy Desktop v0.42.1 (update skipped: GitHub stalls on this network), build in `F:\ComfyUI\ComfyUI (1)\ComfyUI`, runs `--cpu` at http://127.0.0.1:8188. Models in `...\ComfyUI\models\<folder>`.
- MCP server `comfyui` = `tools/comfy_mcp_server.py` (stdlib only, in `.mcp.json`): status, models, nodes, run any API workflow, `comfy_generate_image` (flux2_klein | z_image_turbo), `comfy_edit_image` (Flux 2 Klein reference edit / face lock), `comfy_remove_background`, `comfy_upscale_image`. Outputs copied to `work/comfy`.
- Local free models chosen from the "ComfyUI Master Guide" PDF for CPU + 16 GB RAM: Flux 2 Klein 4B fp8 + qwen_3_4b_fp8_mixed + flux2-vae; Z-Image Turbo int8 + ae.safetensors (same text encoder); BiRefNet; RealESRGAN x4plus.
  Not local (GPU/RAM too small): MiniMax H3/FastH3 video, Krea 2, Qwen Image 2.1, Lens, Ming, Stable Audio 3, SeedVR2, Trellis 2. Flux 3 Klein needs a Hugging Face licence/login. Video/voice -> HeyGen, Flow or paid API nodes (ask before spending credits).
- Influencer characters: `influencers/<slug>/character.json` (first: Coach Marcus). Workflows: `tools/comfy_influencer.py build|run <slug> ...` (UI copies in the ComfyUI sidebar "Influencer - <name>"); guide `influencers/<slug>/WORKFLOW.md`.
- Free voice: Kokoro-82M v1.0 (Apache-2.0), `tools/kokoro_tts.py`, run with `repos\contentskills\.tools\venv-voice\Scripts\python.exe` (kokoro-onnx 0.6.1 already there; nothing installed in `.venv`).
  Model + 28 English voices in `assets/voice-models/kokoro-v1.0` (from HF onnx-community, since GitHub stalls). Character voice = `bible.kokoro_voice` / `kokoro_speed`; wavs go to `work/influencer_<slug>/voice/`. No lip-sync locally.

## Cloud session (claude.ai/code, Linux) - added 2026-12-13
The machine facts above are for the Windows laptop. In a cloud session the project is at `/home/user/video-editor-studio`:
- Setup: `bash setup.sh` (Linux twin of `setup.ps1`): shallow submodules in `repos/`, `.venv` (WhisperX 3.3.1, torch/torchaudio 2.8 pinned, numpy 1.26.4), `studio/` + `studio/reel-studio` npm.
- Run scripts with `.venv/bin/python tools/<script>.py`. FFmpeg is `/usr/bin/ffmpeg` (6.1). 4 CPU, 16 GB RAM, no GPU.
- Chrome for Remotion: `--browser-executable=$(ls /opt/pw-browsers/chromium-*/chrome-linux*/chrome | head -1)` (tested: `npx remotion still src/index.ts TextCard`).
- Whisper models need `huggingface.co` in the environment's allowed hosts. Not available in the cloud: ComfyUI, Blender, Pinokio, the Windows `F:\` paths in `.mcp.json`.

## Owner's other GitHub repos: `my-github/` (added 2026-12-13)
- `my-github/` (git-ignored, never pushed: some repos are private) holds clones of all the owner's other GitHub repos, every branch
  (default in `my-github/<repo>`, others in `my-github/_branches/<repo>/<branch>`). Index with what each is: `my-github/INDEX.md`.
- Public ones are re-cloned by `bash tools/sync_my_github.sh` (also run from `setup.sh`). Private ones: attach them in the session
  (add_repo; `list_repos` shows them) and clone into `my-github/<repo>`.
- Skills found in them: `neon`, `neon-postgres` (Neon's Apache-2.0 agent-skills, now in `.claude/skills/`); the portfolio's `seo` skill
  is the same as our `universal-seo`. `awesome-ai-video-agents` is a catalog of ~930 external video skills/MCP servers (read `AGENTS.md`/`catalog.json` to pick one).

## Rules
- Always stop at the human review step unless the user says to skip it.
- Only use music/SFX the user has rights to (royalty-free / YouTube Audio Library / own files).
- After the user gives feedback, change the preset (via `learn-preset`) rather than hard-coding fixes in scripts.
- Reply to the user in Roman Urdu if they write in Roman Urdu.
