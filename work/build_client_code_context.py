"""Make the claude.ai client projects work inside Claude Code too.

For each client folder in work/ it writes:
  - work/<folder>/CLAUDE.md      (loaded when Claude Code works in that folder)
  - .claude/skills/client-<slug>/SKILL.md  (auto-triggers on the client's name anywhere)
Source of truth stays: <BRAND_BIBLE>.md, 00_CREATIVE_OS.md, CLAUDE_PROJECT_SETUP.md.
Rerun after changing a setup file:  .venv\\Scripts\\python.exe -I work\\build_client_code_context.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "work"

CLIENTS = [
    dict(slug="optimum-vision", folder="optimum_vision", name="Optimum Vision",
         bible="OPTIMUM_VISION_BRAND_BIBLE.md", extra=["BRIEF.md (25 Dec Quaid Day concept)"],
         claude_ai="https://claude.ai/project/01a28452-5653-7617-b65f-7fb382f7951c",
         triggers="Optimum Vision, optimum.com.pk, Optimum (digital signage, LED walls, kiosks, podiums)"),
    dict(slug="skyia", folder="skyia_project", name="Skyia",
         bible="SKYIA_BRAND_BIBLE.md", extra=[],
         claude_ai="https://claude.ai/project/01a28472-e5af-71ee-9f78-ec659d1a34f0",
         triggers="Skyia, skyia.com, Skyia lighting decks (Arkoslight, Neko, Aero, Alphaluce), home automation"),
    dict(slug="nhis", folder="nhis_project", name="NHIS (New Horizon Integration Systems)",
         bible="NHIS_BRAND_BIBLE.md", extra=[],
         claude_ai="https://claude.ai/project/01a2851f-1861-7270-80e2-fb8d09d7ff0d",
         triggers="NHIS, New Horizon Integration Systems, nhisglobal.com, BMS/ELV smart buildings"),
]

ROUTER = """## Skills in this studio (call them with the Skill tool)
Same frameworks as the claude.ai project files, but here they are real skills:
| Step | Skill |
|---|---|
| Strategy | `unified-marketing-intelligence`, `marketing-strategy`, `marketing-council` |
| Audience research | `customer-research` |
| Out-of-box ideas | `out-of-box-concept-engine` |
| Hooks | `cs-viral-hooks` |
| Script / story | `world-class-scriptwriting`; edit and pacing `video-editing` |
| Anti-slop gate | `copy-deslop` |
| Psychology / copy | `marketing-psychology`, `world-class-brand-copywriter`, `copywriting`, `copy-editing` |
| Ads / social / offers | `ad-creative`, `social`, `offers` |
| Client messages / outreach | `universal-communication-writer`, `cold-email` |
| Creative direction, prompts | `creative-production-intelligence`, `ai-cinematic-prompt-director` |
| Sound, light, scenes, AI film | `sound-design`, `cinematic-lighting`, `cinematic-scene-director`, `ai-filmmaking-workflow` |
| Client AI reel A-Z, Google Flow | `ai-brand-reel-a2z`, `flow-shorts-film-director`, `mkt-video` |
| Static posts / carousels | `master-creative-director`, `linkedin-carousel` |
| Presentations | `animated-presentation`, `presentation`, `slidev`, or our PPTX route (pptxgenjs) |

## Making the video here (the claude.ai "Studio handoff" is done directly)
In Claude Code the studio really runs. Edit footage with `make-video` / `edit-video`; reel animation styles via `animate`
(map-route, stat-chart, hologram, split-screen...); HTML video `hyperframes`; Remotion/3D/code-film `r3f-3d`, `lemo-opuscar`,
`video-shotcraft`, `manim`; explainers `orbit-space-videos`, `engineering-failures-video`, `vox-collage-explainer`;
themed reels `cs-make-video`; B-roll/storyboard `mp-b-roll`, `mp-storyboard`; demos `openscreen-demo`.
Render rules from the root CLAUDE.md apply (Remotion concurrency 1, F: drive caches, stop for review).
Ask before anything that spends credits (Flow, Higgsfield, HeyGen, ElevenLabs) or uploads media.
"""


def instructions_block(setup: str) -> str:
    m = re.search(r"## 3\..*?```\n(.*?)```", setup, re.S)
    block = m.group(1).strip() if m else ""
    # drop the claude.ai-only router/studio parts; links are kept
    links = ""
    lm = re.search(r"\nPROJECT LINKS\n(.*)$", block, re.S)
    if lm:
        links = lm.group(1).strip()
    block = re.split(r"\n(?:FILE ROUTER|STUDIO FILES)", block)[0].strip()
    if not links:
        sm = re.search(r"## 5\. Links.*?\n(.*?)(?:\n## |\Z)", setup, re.S)
        links = sm.group(1).strip() if sm else ""
    return block, links


for c in CLIENTS:
    d = WORK / c["folder"]
    setup = (d / "CLAUDE_PROJECT_SETUP.md").read_text(encoding="utf-8")
    block, links = instructions_block(setup)
    block = block.replace("01_BRAND_", "the brand bible ").replace("project file \"", "file \"")
    files = [f"- `{c['bible']}`: brand bible, every fact comes from here",
             "- `00_CREATIVE_OS.md`: the pipeline and anti-slop gates for every piece of work",
             "- `CLAUDE_PROJECT_SETUP.md`: claude.ai project setup (name, description, instructions)"]
    files += [f"- `{x.split(' ')[0]}`{x[len(x.split(' ')[0]):]}" for x in c["extra"]]
    body = f"""# {c['name']}: client studio (Vertex Vision)

Same context as the claude.ai project ({c['claude_ai']}), for Claude Code.
Read `{c['bible']}` and `00_CREATIVE_OS.md` in this folder before any work for this client.
Put new work for this client in `work/{c['folder']}/<job>/`.

## Files in this folder
{chr(10).join(files)}

## Instructions (same as the claude.ai project)
{block}

{ROUTER}
## Links
{links}

Generated by `work/build_client_code_context.py` from `CLAUDE_PROJECT_SETUP.md`; edit that file and rerun, not this one.
"""
    (d / "CLAUDE.md").write_text(body, encoding="utf-8")

    sk = ROOT / ".claude" / "skills" / f"client-{c['slug']}"
    sk.mkdir(parents=True, exist_ok=True)
    (sk / "SKILL.md").write_text(f"""---
name: client-{c['slug']}
description: Client context for {c['name']}, a Vertex Vision client. Use for ANY video, reel, post, deck, script, caption, ad, idea or message for {c['triggers']}. Loads the brand bible, creative pipeline, links and skill router.
---

# {c['name']} client studio

1. Read `work/{c['folder']}/CLAUDE.md` (instructions, skill router, links).
2. Read `work/{c['folder']}/{c['bible']}` and `work/{c['folder']}/00_CREATIVE_OS.md`.
3. Follow the Creative OS pipeline; call the skills named in the router with the Skill tool.
4. Never mix this client's facts with another client's (Optimum Vision, Skyia and NHIS are separate; Skyia and NHIS are sister companies).
5. New work goes in `work/{c['folder']}/<job>/`. Reply in Roman Urdu when the user writes in Roman Urdu.
""", encoding="utf-8")
    print(c["slug"], len(body), "chars")
