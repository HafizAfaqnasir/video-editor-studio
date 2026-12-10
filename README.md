# Video Editor Studio

An AI video-editing workspace for Claude Code on Windows: an FFmpeg + WhisperX pipeline
(rough cut, audio polish, color grade, captions, SFX, music, export), Remotion / HyperFrames
motion graphics, 20 reel animation styles, and a large set of open-license skills.

- `CLAUDE.md` - the editor's instructions (pipeline, machine notes, routing rules)
- `.claude/skills/` - skills (own pipeline skills + open-license third-party skills)
- `.claude/agents/` - SEO sub-agents (MIT)
- `tools/` - Python pipeline scripts (`rough_cut.py`, `audio_polish.py`, `color_grade.py`, `graphics.py`, `sfx.py`, `music.py`, `render.py`, ...)
- `presets/` - style presets and `styleguide.md`
- `studio/` - Remotion / HyperFrames / Puppeteer workspace, `studio/reel-studio` for the reel styles
- `setup.ps1`, `SETUP.md` - rebuild everything on a new machine

## Setup
See [SETUP.md](SETUP.md). In short: install Node, FFmpeg, Python 3.12, uv and Git, then
`powershell -ExecutionPolicy Bypass -File .\setup.ps1`, copy `.env.example` to `.env` if you need the optional API keys,
and fix the `F:\video-editor` paths in `CLAUDE.md` / `.mcp.json` to your folder.

## Not in this repo
- Heavy or generated: `.venv`, `cache/` (models), `node_modules`, `input/`, `work/`, `output/`, music, voice models.
- Secrets: `.env` (use `.env.example`).
- Client and personal work.
- Skills without an open license (course and paid skills, account plugins, Kinetograph (PolyForm), Lemo-Opuscar,
  matt-j-penny `mp-*`, `opus-video-prompts`). `CLAUDE.md` still mentions them; they are simply absent here.

## Third-party repos used (clone into `repos/` yourself)
| Repo | License |
|---|---|
| github.com/blotato/contentskills | MIT |
| github.com/rajshaikh-ai/claude-animation-styles | MIT |
| github.com/patch-gg/pixelfx | MIT |
| github.com/Vincentwei1021/video-shotcraft | Apache-2.0 |
| github.com/JohnHeibel/ClaudeAnimationBase | MIT |
| github.com/ahujasid/mcp-for-blender | GPL-3.0 |
| github.com/getopenscreen/openscreen | MIT |
| github.com/PeterL1n/RobustVideoMatting | GPL-3.0 |
| github.com/hkchengrex/MMAudio | MIT |
| github.com/ACE-Music/ACE-Step-1.5 | MIT |
| github.com/librosa/librosa | ISC |
| github.com/mrdoob/three.js, pmndrs/react-three-rapier, pmndrs/react-postprocessing | MIT |
| github.com/heygen-com/hyperframes | Apache-2.0 |
| GSAP skills, Motionstack, LottieFiles motion-design, brief2motion, Spline skills, iart-ai webgl skills, immersive-3d-web, OpenAEC Three.js package, Emmraan agent-skills | MIT |
| frankxai awesome-motion-design-agent-skills | CC0 |

Third-party skills keep their original authors' copyright and licenses; see `THIRD_PARTY_LICENSES/`.
