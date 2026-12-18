# 85_PRESENTATION - animated pitch decks and keynotes

> Skills from the user's Video Editing Studio. Use them to plan slide flow, motion and visuals; the user builds the deck in the studio (HTML keynote / PPTX).


==================================================
# SKILL: animated-presentation
==================================================

---
name: animated-presentation
description: Build cinematic, interactive presentations as a single self-contained HTML file. Each scene animates a diagram that persists and evolves (hub-and-spoke systems, flowing connections, state changes, count-ups), driven by a scene timeline engine with keyboard navigation, speaker notes, replay, deep links and fullscreen. Use this whenever the user wants a presentation, pitch, keynote, product walkthrough, explainer, demo story or "slides" they will present from a browser, especially when they mention animation, smooth transitions, motion, interactivity, or want something more impressive than PowerPoint, even if they just say "make a presentation about X" or "turn this into a deck" and no file format is named. Not for .pptx/Google Slides files or static documents.
---

# Animated presentation

Builds decks in the style of a polished product keynote: a fixed 1920×1080 stage scaled to any screen, one
headline per scene, and a central picture that **keeps evolving** from scene to scene instead of being replaced.
The motion carries the argument: connections draw out, traffic flows, a node fails and recovers, numbers count up.

Everything ships as one `.html` file with no dependencies, so it opens from email, a USB stick or a projector laptop.

## Files

- `assets/template.html`: the working engine plus a 6-scene sample deck (title, three cards, hub and spokes,
  stress test, count-up stats, close). **Always start by copying it.** Do not rewrite the engine from scratch: it
  handles back/jump/replay/reload consistency, which is easy to get subtly wrong.
- `references/engine.md`: the API (actors, wires, variables, scenes), recipes for common moves, and pitfalls.
  Read it before writing scenes.
- `scripts/snapshot.sh <deck.html> <out-dir>`: screenshots every scene at rest with headless Chrome/Edge and
  reports console errors. Run it with bash (Git Bash on Windows).

## Workflow

### 1. Storyboard before code

Write the storyboard in your reply (or a scratch note) first; it is cheaper to fix there.

- **5 to 9 scenes.** One idea each. Fewer, richer scenes beat many thin ones.
- **One headline per scene**: a single sentence, with the key phrase in `<b>`. The headline is the takeaway;
  the visual proves it.
- **Pick one persistent visual metaphor** and reuse it across scenes: e.g. "the client's system on the left,
  our copy on the right", a pipeline, a hub with spokes, a stack of layers. Later scenes transform it (move,
  recolour, zoom out, add parts) rather than clearing the stage. This continuity is the main reason these decks
  feel smooth and coherent rather than like slides.
- **2–4 speaker-note bullets per scene**: what to say while the animation plays, in the order it plays.
- Bookend with a title scene and a single-ask close (both use `head: ''` and a big centred `title` actor).

If the user gave you content (a doc, a landing page, an existing deck), extract the story from it; do not invent
claims or numbers. Use placeholders such as `00%` where a figure is missing, and say so.

### 2. Build from the template

1. Copy `assets/template.html` to the target path (ask where if it is unclear; default next to the user's
   other files) and set `<title>`.
2. Re-brand: change `--accent` (and `--accent2`) in `:root`. Replace `#brand` text with the company name, or an
   `<img>` with a `data:` URI logo so the file stays self-contained.
3. Replace the **content** section: actors, wires, and the `SC` scenes array. Keep the helpers, engine, render
   loop and navigation as they are. Remove sample actors and CSS components you do not use.
4. Add component CSS for new actor types next to the existing ones, following their conventions
   (`--hl` for highlight, `st-*` classes for state, explicit widths).
5. For anything the actor/wire model cannot express (curved routes, dials, progress arcs), use an
   `onRender` hook driven by `def`'d variables, as described in `references/engine.md` §7.

### 3. Choreograph

These timings are what make the motion read as calm and deliberate rather than busy:

- Arrivals 500–800 ms with `E.out` / `E.out5`; moves 900–1200 ms with `E.io`; exits 300–500 ms.
- Stagger siblings by 100–220 ms. A whole scene should finish in 2–7 s; the presenter is talking over it.
- **One focus at a time.** Highlight or burst a single element, then release it. Dim (opacity ~.3) what is not
  being discussed instead of removing it.
- Causality order: draw the line, *then* pop the thing it connects to; set things up, *then* start the flow.
- Exits overlap entrances slightly (start the next thing ~300 ms into the fade) so the stage is never empty.
- Colour carries meaning: accent = ours / active, `ok` / `warn` / `fail` only for status. Do not decorate with them.
- Ambient loops (flowing dots) are fine; anything else that loops forever pulls attention away from the speaker.

### 4. Verify

1. Run `bash <skill-dir>/scripts/snapshot.sh <deck.html> <out-dir>` and **look at every screenshot**. Check:
   nothing overlaps the headline band (y < 260) or the progress bar (y > 980), text does not wrap awkwardly,
   wires attach to the right boxes, the resting state of each scene tells its story on its own.
2. Fix any `deck: unknown variable` or uncaught errors it reports.
3. Mentally play the timeline of each scene forward once. Screenshots only show resting states, so check the
   order of events in the `build` functions against the speaker notes.

If no Chrome/Edge is available, say that verification was skipped.

### 5. Hand over

Tell the user the file path and the controls: → / Space / click next, ← back, 1–9 jump, R replay scene,
N speaker notes, F fullscreen; `deck.html#4` opens scene 4. Offer to publish it as a page if the session has an
artifact or hosting tool and they want to share it.

## When a simpler deck fits better

If the content is mostly text and lists with no system or process to show, the full scene engine is overkill.
Still use the template (stage, chrome and navigation are worth keeping), but build scenes from `title`, `card`
and `stat` actors with staggered `enter`/`leave` and skip wires. Do not produce a wall of bullet points; split
dense content across scenes, one claim per scene.


==================================================
# SKILL: presentation
==================================================

---
name: presentation
description: Creates polished single-file HTML/CSS/JS slide deck presentations with animations, keyboard/click/swipe navigation, and progressive bullet reveal. Use when the user wants to create a presentation, slide deck, pitch deck, or wants to present content as slides.
argument-hint: "[topic]"
---

# Presentation Skill

Creates standalone HTML slide deck presentations with CSS animations, keyboard/click/swipe navigation, bullet reveal, mouse parallax, and polished visual design. Single file, no dependencies, works anywhere.

---

## Step 1: Choose a Mode

Ask the user how they want to work:

- **Full generation**: User provides content/outline upfront → Claude generates the entire presentation in one shot. Best when the user already knows what they want to say.
- **Interactive step-by-step**: Claude scaffolds the framework first, then builds slides one at a time — user reviews each slide before moving to the next. Best when the user is still figuring out the story or wants tight control.

---

## Step 2: Content & Structure (THE MOST IMPORTANT STEP)

Before writing any code, deeply understand what the presentation is actually saying.

Ask the user to provide source material — any of:
- A document, outline, or notes about the topic
- A rough slide-by-slide outline
- Key talking points, stats, or quotes
- An existing presentation to redesign
- A brain dump of everything they want to cover

Then collaboratively build the slide outline:
- For each slide: choose a type, headline, body content, and special elements
- Suggest a narrative arc: **hook → context → key content → details → closing**
- Flag where bullet-reveal slides help (dense content needing progressive disclosure)
- Identify which slides need images/assets vs. pure text
- Confirm final slide count and order before proceeding

**This step makes or breaks the presentation.** Spend the most time here.

### Available slide types

| Type | Class | Use Case |
|---|---|---|
| Title | `.slide-title` | Opening — large heading, subtitle, decorative shapes |
| Speaker/Bio | `.slide-speaker` | Introduce presenter — avatar, name, role, glass card |
| Question | `.slide-familiar` | Audience engagement — large centered question |
| Bullet Reveal | `.slide-learn` | Key points, agendas — progressive reveal with `data-bullets` |
| Tool/Badge Grid | `.slide-setup` | Tools, tech, logos — grid of badge cards |
| Workflow/Flow | `.slide-flow` | Processes, steps — connected boxes with arrows |
| Two-Column | `.slide-llm` | Text + image — split layout |
| Team/Grid | `.slide-speakers` | Meet the team — photo grid with names/roles |
| Glossary | `.slide-gloss` | Definitions — large term + definition |
| Closing/CTA | `.slide-closing` | Final slide — large text, call to action |

For detailed HTML templates of each type, see [slide-types.md](slide-types.md).

---

## Step 3: Design Brief

Gather style direction from the user:
- **Colors**: brand colors, or suggest a palette (5-6 hex values with roles: primary, secondary, accent, background-light, background-dark, text)
- **Fonts**: heading + body font families (Google Fonts or system fonts)
- **Vibe**: minimal / editorial / glassmorphism / bold / corporate
- **Assets**: logos, images, photos to embed

Produce a brief with:
- Color palette with CSS variable names and hex values
- Typography scale (heading-xl, heading-lg, heading-md, subtitle, body-text)
- Font families and weights
- Spacing rhythm (slide padding, element gaps)
- Animation style (subtle vs. dramatic)
- One-sentence visual direction
- Slide-to-theme mapping (which slides get which background color)

For CSS/typography/animation defaults and templates, see [framework-reference.md](framework-reference.md).

---

## Step 4: Generate the Framework

Create a single standalone HTML file with embedded `<style>` and `<script>`.

The file structure is:
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[Presentation Title]</title>
  [Google Fonts link]
  <style>
    /* Reset, design tokens, slide system, themes, shapes,
       animations, typography, UI chrome, slide-specific styles,
       responsive breakpoint */
  </style>
</head>
<body>
  <div class="presentation">
    <!-- Slides go here -->
  </div>
  <!-- Progress bar, slide counter, nav hint -->
  <script>
    /* IIFE-based navigation engine */
  </script>
</body>
</html>
```

For the complete CSS architecture and JS navigation engine templates, see [framework-reference.md](framework-reference.md).

---

## Step 5: Build Slides

Using the templates from [slide-types.md](slide-types.md):

- **Full generation mode:** Create all slides at once based on the outline from Step 2
- **Interactive mode:** One slide at a time — write the HTML, let the user review, adjust, then move to the next

For every slide:
1. Use the appropriate `section.slide` with theme class (`.slide--primary`, `.slide--secondary`, `.slide--light`)
2. Set `data-theme="dark"` or `data-theme="light"` for nav UI color adaptation
3. Add `.anim` classes to all content elements for entrance animations
4. Apply stagger delays (`.anim-d1` through `.anim-d8`) in visual reading order
5. Add decorative shapes with entrance directions (`.shape-enter-left`, etc.)
6. Include `.slide-footer` with consistent content on every slide
7. For bullet-reveal slides: set `data-bullets="N"` and use `<li data-bullet="N">` elements

---

## Step 6: Polish & Review

Checklist before delivery:
- [ ] All `.anim` classes present on content elements
- [ ] Stagger delays follow visual reading order
- [ ] Decorative shapes don't overlap content (use `z-index` layering)
- [ ] Color contrast is correct on all slide themes
- [ ] Bullet reveal count matches `data-bullets` attribute
- [ ] Responsive layout works at 768px breakpoint
- [ ] Navigation works: keyboard (arrows, Space, PgUp/Dn, Home, End), click (left 30% = back, right 70% = forward), and touch/swipe (>50px threshold)
- [ ] Progress bar and slide counter update correctly
- [ ] Header/footer chrome consistent across slides
- [ ] All fonts load correctly (Google Fonts or fallbacks)

---

## Step 7: Export

**Default: standalone HTML** — single file with base64-embedded images and assets. Works anywhere, no server needed.

To embed images as base64:
```html
<img src="data:image/png;base64,[base64-data]" alt="...">
```

Optionally offer:
- **Dev version**: external image references for easier editing
- **Individual slides**: separate HTML files per slide for modular use

---

## Key Patterns

For design patterns, animation tips, and hard-won insights from building presentations with this framework, see [learnings.md](learnings.md).

### Quick reference

- **Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) for all transitions
- **Stagger**: `.anim-d1` (0.1s) through `.anim-d8` (1.1s)
- **Shapes**: absolute positioned, `mix-blend-mode: overlay`, floating keyframe animations
- **Glass**: `backdrop-filter: blur(28px)` + semi-transparent white + subtle border
- **Typography**: `clamp()` for fluid sizing across projector/laptop/tablet
- **Parallax**: `--mx`/`--my` CSS variables tracked on mousemove
- **Transitions**: 700ms lockout via `isTransitioning` flag


==================================================
# SKILL: present
==================================================

---
name: present
description: Generate interactive HTML presentations with professional ElevenLabs voiceover narration synced to slides. Supports dual article/slides mode, scroll-reveal animations, GPT Image 2 illustrations, and configurable detail levels. Use this skill when the user wants to create a presentation, slide deck, narrated briefing, research report with voiceover, or any content that should be presentable as both a readable article and a navigable slide deck. Also triggers on "make a presentation", "create slides", "present this", "narrated deck", "voiceover slides", "briefing with audio", or requests to turn research/notes into a shareable presentation. Works with any content — research findings, meeting summaries, proposals, educational material.
---

# Present — Narrated Interactive Presentations

Generate a self-contained HTML presentation with dual article/slides mode, ElevenLabs narration, optional GPT Image 2 illustrations, and scroll-reveal animations.

## What This Skill Produces

A single `index.html` file (plus audio and optional image assets) that can be:
- Opened locally in a browser
- Deployed to Vercel, Netlify, or any static host
- Shared as a folder

The output has two modes the viewer can toggle between:
1. **Article mode** — long-form scrollable report with Tufte-inspired typography
2. **Slides mode** — navigable presentation with keyboard/click navigation and narrated audio playback

## Quick Start

```
/present "AI adoption research for Arseny" --slides 12 --voice daniel --images risograph
```

Or with a file:
```
/present path/to/research.md --detail detailed --voice alice
```

## Parameters

| Parameter | Values | Default | Description |
|-----------|--------|---------|-------------|
| `--slides` | 5-20 | 12 | Number of slides |
| `--detail` | `executive`, `standard`, `detailed` | `standard` | Content depth |
| `--voice` | ElevenLabs voice name | `daniel` | Narrator voice |
| `--images` | style name or `none` | `none` | Image generation style |
| `--image-prompt` | custom string | auto | Override image prompt prefix |
| `--output` | path | `./presentation/` | Output directory |
| `--deploy` | vercel project or `none` | `none` | Auto-deploy target |
| `--title` | string | auto | Presentation title |
| `--no-audio` | flag | false | Skip audio generation |

### Detail Levels

- **`executive`** (5-7 slides): Key findings only. One stat slide, one recommendation slide, sources. Best for busy stakeholders who need the bottom line.
- **`standard`** (10-14 slides): Full narrative arc. Problem, evidence, analysis, recommendations, sources. The default for most presentations.
- **`detailed`** (15-20 slides): Deep dive. Includes methodology, multiple evidence sections, case studies, detailed recommendations with implementation steps.

### Voice Options

Uses ElevenLabs API. The key must be available in `~/claude-skills/elevenlabs-tts/.env` as `ELEVENLABS_API_KEY`.

Recommended voices for presentations:
- **daniel** — Steady Broadcaster, British, formal (default)
- **alice** — Clear Educator, British, professional
- **matilda** — Knowledgeable, American, upbeat
- **brian** — Deep Resonant, American, comforting
- **george** — Warm Storyteller, British, mature

### Image Styles

When `--images` is set, the skill generates illustrations for key slides using GPT Image 2 (`~/.claude/skills/gpt-image-2/scripts/gpt_image_2.py`). Available styles:

- `risograph` — Gerd Arntz isotype style, muted colors, sand texture
- `editorial` — Magazine photography style, dramatic lighting
- `blueprint` — Technical drawing aesthetic, white on blue
- `ink` — Black ink illustration, hand-drawn feel
- `constellation` — Data visualization aesthetic, dots and lines
- Custom: pass `--image-prompt "your style description"` to override

Images are generated in `--draft` mode first (~$0.006/image). The skill decides which slides benefit from illustration (typically 3-5 out of 12).

## Workflow

### Step 1: Content Analysis

Read the input content (a topic description, a markdown file, vault notes, meeting transcript, or research). Identify:
- The core argument or narrative
- Key data points and statistics
- Natural section breaks
- Quotable findings with sources

### Step 2: Slide Planning

Based on `--detail` and `--slides`, create a slide plan. Each slide needs:

```
Slide N: [Type] — [Title]
Content: [what appears on screen]
Narration: [what the voice says — always more than what's on screen]
Read time: [seconds for an average reader to absorb the visual content]
Image: [yes/no, with prompt if yes]
```

Slide types: `title`, `summary`, `stat`, `evidence`, `comparison`, `quote`, `framework`, `recommendation`, `case-study`, `sources`

The narration script should be conversational and add context beyond what's displayed. It should NOT just read the slide text aloud — it should explain, connect, and elaborate. Target 15-30 seconds of narration per slide.

### Step 3: Generate Audio

For each slide, generate narration using ElevenLabs:

```bash
python3 ~/.claude/skills/elevenlabs-tts/scripts/elevenlabs_tts.py \
  --voice <voice_name> \
  --text "<narration>" \
  --output <output_dir>/audio/slide-<N>.mp3
```

Or use the direct API via the script at `scripts/generate_audio.py` in this skill.

Also generate a transition sound (Rhodes chord) for slide-to-slide transitions.

After generation, get durations with ffprobe to calculate slide timing.

### Step 4: Generate Images (if enabled)

For slides that benefit from illustration, generate images using GPT Image 2:

```bash
python3 ~/.claude/skills/gpt-image-2/scripts/gpt_image_2.py --draft --size 1536x1024 \
  "<style prefix> <slide-specific prompt>" \
  <output_dir>/images/<name>.png
```

Typically generate 3-5 images for a 12-slide deck. Choose slides where a visual metaphor strengthens the point — stat slides, concept slides, and the title slide are good candidates. Don't illustrate every slide.

### Step 5: Build HTML

Use the template at `assets/template.html` as the base. The template includes:

- **Typography**: EB Garamond (body) + DM Sans (labels/numbers)
- **Color palette**: Configurable via CSS variables in `:root`
- **Article mode**: Tufte-inspired layout with executive summary box, stat cards, two-column sections, data tables
- **Slides mode**: Full-viewport slides with fade transitions, keyboard navigation (arrows, space), dot indicators
- **Audio engine**: Single reusable `<audio>` element, slide-synced playback with progress bar, transition sounds between slides
- **Auto-hide controls**: Top bar (mode switcher + audio) appears when cursor enters top 20% of viewport. Bottom nav appears in bottom 20%. Shift+. toggles always-show/always-hide/zone mode.
- **Scroll-reveal animations**: Intersection Observer-based fade-up for sections, staggered stat cards, animated counters, h2 rule-draw effect
- **`prefers-reduced-motion`**: All animations disabled when user prefers reduced motion

Populate the template by replacing placeholder sections with the actual slide and article content.

### Step 6: Test

Open in browser using `/real-browser` or `open <path>`. Verify:
- [ ] Article mode renders correctly, images load
- [ ] Slides mode: all slides navigable, text fits within viewport
- [ ] Audio plays when play button is clicked
- [ ] Audio syncs to slide advancement (each slide waits for narration + read time)
- [ ] Transition sounds play between slides
- [ ] Auto-hide works for top and bottom bars
- [ ] Keyboard navigation (arrows, space) works in slide mode

### Step 7: Deploy (if requested)

If `--deploy` is set, copy output to the target project's `public/` folder and deploy:

```bash
cp -r <output_dir>/* <project_path>/public/<slug>/
cd <project_path> && vercel deploy --prod --yes
```

## HTML Architecture

### Audio Sync Model

Each slide has three timing properties:
- `data-audio="slide-name"` — maps to audio file
- `data-read-time="N"` — seconds for reading the visual content

The audio engine calculates: `slide_duration = max(audio_duration, read_time) + 2s`. After narration ends, it waits for any remaining read time plus a 2-second buffer, plays a transition sound (1.8s), then advances to the next slide.

### Avoiding AI-Looking Formatting

The following patterns read as AI-generated and should be avoided:
- Colored left-bar + bold heading + description blocks (finding cards)
- Large italic pull quotes with colored left border
- Uniform card grids with icon + heading + description
- Gradient text on metrics

Instead use:
- Natural prose paragraphs with inline emphasis
- Definition lists (`<dl>`) for structured points
- Tables for comparisons
- Direct statements woven into flowing text

### Image Paths

Use absolute paths from the deployment root: `/slug/images/name.png`, not relative paths. Relative paths break when URLs load without trailing slashes.

## Files

- `SKILL.md` — This file
- `scripts/generate_audio.py` — ElevenLabs TTS batch generator
- `assets/template.html` — Base HTML template with all CSS/JS
- `references/slide-types.md` — Detailed slide type specifications and examples


==================================================
# SKILL: slidev
==================================================

---
name: slidev
description: Create and present web-based slidedecks for developers using Slidev with Markdown, Vue components, code highlighting, animations, and interactive features. Use when building technical presentations, conference talks, code walkthroughs, teaching materials, or developer decks.
---

# Slidev - Presentation Slides for Developers

Web-based slides maker built on Vite, Vue, and Markdown.

## When to Use

- Technical presentations or slidedecks with live code examples
- Syntax-highlighted code snippets with animations
- Interactive demos (Monaco editor, runnable code)
- Mathematical equations (LaTeX) or diagrams (Mermaid, PlantUML)
- Record presentations with presenter notes
- Export to PDF, PPTX, or host as SPA
- Code walkthroughs for developer talks or workshops

## Prerequisites

Slidev is a Node.js project. Before creating or running a deck, check that the machine has:

- **Node.js >= 22.22.0**: `node -v`. If it is missing or older, install the LTS release from https://nodejs.org or use a version manager such as `nvm` or `fnm`.
- **pnpm** (recommended package manager): `pnpm -v`. If it is missing, run `npm i -g pnpm` or `corepack enable`. npm, yarn, and bun also work; replace `pnpm` in the commands below.

Do not assume a development setup exists. If either check fails, walk the user through the installation before running any Slidev command.

## Quick Start

```bash
pnpm create slidev    # Create project
pnpm run dev          # Start dev server (opens http://localhost:3030)
pnpm run build        # Build static SPA
pnpm run export       # Export to PDF (requires playwright-chromium)
```

Use the existing project's scripts and package manager. Read the dev server's reported URL; port 3030 is the default, but another port may be selected.

## Authoring and Preview

Preserve an existing deck's theme and conventions when making focused edits. Choose the composition and tools that serve the material; built-in layouts are starting points, and custom Vue components, layouts, and CSS can extend them.

Load references for the features you need:

- Visual composition: [image layouts](references/core-layouts.md#image-layouts), [custom layouts](references/core-layouts.md#custom-layouts), [fonts](references/core-headmatter.md#fonts), [theme configuration](references/core-headmatter.md#theme--appearance), [scoped CSS](references/style-scoped.md), and [custom Vue components](references/core-components.md#custom-components). Put custom Vue components in `components/` and local images in `public/`, referenced as `/image.png`.
- Explanations and interaction: [click reveals](references/core-animations.md), [Magic Move](references/code-magic-move.md), [Mermaid](references/diagram-mermaid.md), or [runnable code](references/editor-monaco-run.md), as appropriate.
- Delivery: [exporting](references/core-exporting.md) for PDF/PPTX/images; [hosting](references/core-hosting.md) when publishing a web presentation is requested.

Use available browser tools, including an agent's built-in browser when available, to review the rendered slides and relevant click states. After editing, inspect the hot-reloaded result and refine the affected slides. [MCP navigation](references/tool-mcp.md) can select a slide and click state, but does not capture its appearance. Without browser tools, inspect exported slide images with available image tools and state any checks that remain unavailable.

When export is requested, inspect the exported artifact too; see [exporting](references/core-exporting.md) for format-specific checks and limitations.

## Reference Loading Guidance

This file is an index. For non-trivial decks, load the relevant files from `references/` before writing or editing slides. In particular:

- Dense generated slides, large diagrams, wide tables, or long code: [layout-content-fit](references/layout-content-fit.md), [layout-transform](references/layout-transform.md), [layout-zoom](references/layout-zoom.md), and [code-max-height](references/code-max-height.md)
- Mermaid diagrams: [diagram-mermaid](references/diagram-mermaid.md) plus [layout-content-fit](references/layout-content-fit.md)
- Export behavior: [core-exporting](references/core-exporting.md), [build-pdf](references/build-pdf.md), and [core-hosting](references/core-hosting.md)
- Advanced Markdown syntax: [core-syntax](references/core-syntax.md), [syntax-comark](references/syntax-comark.md), and [syntax-block-frontmatter](references/syntax-block-frontmatter.md)

When creating slides for export, treat a successful build as necessary but not sufficient. Check that visible content fits the slide canvas and remains readable in the browser or exported artifact.

## Basic Syntax

```md
---
theme: default
title: My Presentation
---

# First Slide

Content here

---

# Second Slide

More content

<!--
Presenter notes go here
-->
```

- `---` separates slides
- First frontmatter = headmatter (deck config)
- HTML comments = presenter notes

## Core References

| Topic | Description | Reference |
|-------|-------------|-----------|
| Markdown Syntax | Slide separators, frontmatter, notes, code blocks | [core-syntax](references/core-syntax.md) |
| Animations | v-click, v-clicks, motion, transitions | [core-animations](references/core-animations.md) |
| Headmatter | Deck-wide configuration options | [core-headmatter](references/core-headmatter.md) |
| Frontmatter | Per-slide configuration options | [core-frontmatter](references/core-frontmatter.md) |
| CLI Commands | Dev, build, export, theme commands | [core-cli](references/core-cli.md) |
| Components | Built-in Vue components | [core-components](references/core-components.md) |
| Layouts | Built-in slide layouts | [core-layouts](references/core-layouts.md) |
| Exporting | PDF, PPTX, PNG export options | [core-exporting](references/core-exporting.md) |
| Hosting | Build and deploy to various platforms | [core-hosting](references/core-hosting.md) |
| Global Context | $nav, $slidev, composables API | [core-global-context](references/core-global-context.md) |

## Feature Reference

### Code & Editor

| Feature | Usage | Reference |
|---------|-------|-----------|
| Line highlighting | `` ```ts {2,3} `` | [code-line-highlighting](references/code-line-highlighting.md) |
| Click-based highlighting | `` ```ts {1\|2-3\|all} `` | [code-line-highlighting](references/code-line-highlighting.md) |
| Line numbers | `lineNumbers: true` or `{lines:true}` | [code-line-numbers](references/code-line-numbers.md) |
| Scrollable code | `{maxHeight:'100px'}` | [code-max-height](references/code-max-height.md) |
| Code tabs | `::code-group` (requires `comark: true`) | [code-groups](references/code-groups.md) |
| Monaco editor | `` ```ts {monaco} `` | [editor-monaco](references/editor-monaco.md) |
| Run code | `` ```ts {monaco-run} `` | [editor-monaco-run](references/editor-monaco-run.md) |
| Edit files | `<<< ./file.ts {monaco-write}` | [editor-monaco-write](references/editor-monaco-write.md) |
| Code animations | `` ````md magic-move `` | [code-magic-move](references/code-magic-move.md) |
| TypeScript types | `` ```ts twoslash `` | [code-twoslash](references/code-twoslash.md) |
| Import code | `<<< @/snippets/file.js` | [code-import-snippet](references/code-import-snippet.md) |

### Diagrams & Math

| Feature | Usage | Reference |
|---------|-------|-----------|
| Mermaid diagrams | `` ```mermaid `` | [diagram-mermaid](references/diagram-mermaid.md) |
| PlantUML diagrams | `` ```plantuml `` | [diagram-plantuml](references/diagram-plantuml.md) |
| LaTeX math | `$inline$` or `$$block$$` | [diagram-latex](references/diagram-latex.md) |

### Layout & Styling

| Feature | Usage | Reference |
|---------|-------|-----------|
| Canvas size | `canvasWidth`, `aspectRatio` | [layout-canvas-size](references/layout-canvas-size.md) |
| Content fit | Split dense slides, constrain overflow, verify exports | [layout-content-fit](references/layout-content-fit.md) |
| Zoom slide | `zoom: 0.8` | [layout-zoom](references/layout-zoom.md) |
| Scale elements | `<Transform :scale="0.5">` | [layout-transform](references/layout-transform.md) |
| Layout slots | `::right::`, `::default::` | [layout-slots](references/layout-slots.md) |
| Scoped CSS | `<style>` in slide | [style-scoped](references/style-scoped.md) |
| Global layers | `global-top.vue`, `global-bottom.vue` | [layout-global-layers](references/layout-global-layers.md) |
| Draggable elements | `v-drag`, `<v-drag>` | [layout-draggable](references/layout-draggable.md) |
| Icons | `<mdi-icon-name />` | [style-icons](references/style-icons.md) |

### Animation & Interaction

| Feature | Usage | Reference |
|---------|-------|-----------|
| Click animations | `v-click`, `<v-clicks>` | [core-animations](references/core-animations.md) |
| Rough markers | `v-mark.underline`, `v-mark.circle` | [animation-rough-marker](references/animation-rough-marker.md) |
| Drawing mode | Press `C` or config `drawings:` | [animation-drawing](references/animation-drawing.md) |
| Direction styles | `forward:delay-300` | [style-direction](references/style-direction.md) |
| Note highlighting | `[click]` in notes | [animation-click-marker](references/animation-click-marker.md) |

### Syntax Extensions

| Feature | Usage | Reference |
|---------|-------|-----------|
| Comark syntax | `comark: true` + `{style="color:red"}` | [syntax-comark](references/syntax-comark.md) |
| Block frontmatter | `` ```yaml `` instead of `---` | [syntax-block-frontmatter](references/syntax-block-frontmatter.md) |
| Import slides | `src: ./other.md` | [syntax-importing-slides](references/syntax-importing-slides.md) |
| Merge frontmatter | Main entry wins | [syntax-frontmatter-merging](references/syntax-frontmatter-merging.md) |

### Presenter & Recording

| Feature | Usage | Reference |
|---------|-------|-----------|
| Recording | Press `G` for camera | [presenter-recording](references/presenter-recording.md) |
| Timer | `duration: 30min`, `timer: countdown` | [presenter-timer](references/presenter-timer.md) |
| Remote control | `slidev --remote` | [presenter-remote](references/presenter-remote.md) |
| Ruby text | `notesAutoRuby:` | [presenter-notes-ruby](references/presenter-notes-ruby.md) |

### Export & Build

| Feature | Usage | Reference |
|---------|-------|-----------|
| Export options | `slidev export` | [core-exporting](references/core-exporting.md) |
| Build & deploy | `slidev build` | [core-hosting](references/core-hosting.md) |
| Build with PDF | `download: true` | [build-pdf](references/build-pdf.md) |
| Cache images | Automatic for remote URLs | [build-remote-assets](references/build-remote-assets.md) |
| OG image | `seoMeta.ogImage` or `og-image.png` | [build-og-image](references/build-og-image.md) |
| SEO tags | `seoMeta:` | [build-seo-meta](references/build-seo-meta.md) |

**Export prerequisite**: CLI export uses `playwright-chromium`. If it is missing, add it using the project's package manager. For browser launch, timeout, or rendering errors, diagnose the reported cause; see [export troubleshooting](references/core-exporting.md#troubleshooting).

### Editor & Tools

| Feature | Usage | Reference |
|---------|-------|-----------|
| Side editor | Click edit icon | [editor-side](references/editor-side.md) |
| VS Code extension | Install `antfu.slidev` | [editor-vscode](references/editor-vscode.md) |
| Prettier | `prettier-plugin-slidev` | [editor-prettier](references/editor-prettier.md) |
| Eject theme | `slidev theme eject` | [tool-eject-theme](references/tool-eject-theme.md) |
| MCP server (AI agents) | `http://localhost:<port>/__mcp` or `slidev mcp` | [tool-mcp](references/tool-mcp.md) |

### Lifecycle & API

| Feature | Usage | Reference |
|---------|-------|-----------|
| Slide hooks | `onSlideEnter()`, `onSlideLeave()` | [api-slide-hooks](references/api-slide-hooks.md) |
| Navigation API | `$nav`, `useNav()` | [core-global-context](references/core-global-context.md) |

## Common Layouts

| Layout | Purpose |
|--------|---------|
| `cover` | Title/cover slide |
| `center` | Centered content |
| `default` | Standard slide |
| `two-cols` | Two columns (use `::right::`) |
| `two-cols-header` | Header + two columns |
| `image` / `image-left` / `image-right` | Image layouts |
| `iframe` / `iframe-left` / `iframe-right` | Embed URLs |
| `quote` | Quotation |
| `section` | Section divider |
| `fact` / `statement` | Data/statement display |
| `intro` / `end` | Intro/end slides |

## Resources

- Documentation: https://sli.dev
- Theme Gallery: https://sli.dev/resources/theme-gallery
- Showcases: https://sli.dev/resources/showcases

