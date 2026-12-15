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
