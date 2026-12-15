# Animated Presentation: a Claude Code skill

A [Claude Code](https://claude.com/claude-code) skill for building cinematic, interactive presentations as **one
self-contained HTML file**. There are no dependencies and no build step. The file opens in any browser, from email,
a USB stick or a projector laptop.

![Stress-test scene: a hub with six connected systems, one failing and recovering](docs/preview.png)

Each scene has one headline and a central diagram that **keeps evolving** from scene to scene: connections draw out,
traffic flows along them, a system slows down, fails and recovers, and numbers count up. The motion carries the
argument; the presenter talks over it.

## What you get

- **Scene timeline engine.** Every animated value is a named variable, so going back, jumping to a scene, replaying
  a scene and reloading all land on exactly the same state as playing forward.
- **Building blocks.** Actors (cards, hubs, nodes, chips, count-up stats) and wires (clipped connectors with draw-on,
  flowing dots, ok/warn/fail states) cover most diagrams without hand-written render code.
- **Presenter controls.** → / Space / click for next, ← for back, `1`–`9` to jump, `R` to replay, `N` for speaker
  notes, `F` for fullscreen. `deck.html#4` deep-links to scene 4. Swipe works on touch screens.
- **Fixed 1920×1080 stage** scaled to fit any screen, so layouts look identical everywhere.
- **Re-brand with one value** (`--accent`); honours `prefers-reduced-motion`.
- **Verification script** that screenshots every scene with headless Chrome/Edge and reports console errors.

![Problem scene: three cards staggered in under a headline](docs/preview-cards.png)

## Install

Clone into your personal skills folder:

```bash
git clone https://github.com/janith-official/claude-skill-animated-presentation.git ~/.claude/skills/animated-presentation
```

On Windows (PowerShell):

```powershell
git clone https://github.com/janith-official/claude-skill-animated-presentation.git "$env:USERPROFILE\.claude\skills\animated-presentation"
```

To use it in one project only, clone it into `<project>/.claude/skills/animated-presentation` instead.

## Use

Ask Claude Code for a presentation. The skill triggers on its own:

> Make an animated presentation about how our deployment pipeline works, 6 scenes, with speaker notes.

> Turn this landing page copy into a pitch deck I can present from the browser.

Claude storyboards the scenes, copies the template, writes the scenes, screenshots each one to check the layout, and
hands you a single `.html` file.

To try the engine directly, open [`assets/template.html`](assets/template.html) in a browser and press →.

## Layout

| Path | Purpose |
|---|---|
| `SKILL.md` | Skill instructions: storyboard, build, choreography rules, verification, hand-over |
| `assets/template.html` | Working engine plus a 6-scene sample deck to copy from |
| `references/engine.md` | API reference (actors, wires, variables, scenes), animation recipes, pitfalls |
| `scripts/snapshot.sh` | `bash scripts/snapshot.sh deck.html out/`: screenshots each scene at rest |

The snapshot script needs bash (Git Bash on Windows) and Chrome, Edge or Chromium. Set `CHROME=/path/to/browser`
if it isn't found automatically.

## License

[MIT](LICENSE)
