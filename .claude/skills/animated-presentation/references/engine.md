# Engine reference

The template (`assets/template.html`) is a single file: CSS tokens and component styles, a stage, then one
script with five parts: helpers, state engine, content (actors, wires, scenes), render loop, navigation.
You normally edit only the **content** section and the component CSS.

## Contents
1. Mental model
2. Variables and tweens
3. Actors
4. Wires
5. Scenes and timelines
6. Recipes
7. Custom drawing with onRender
8. Navigation, chrome and boot
9. Pitfalls found in practice

## 1. Mental model

Every animated property is a **named variable** in `cur` (e.g. `hub.o`, `w3.d`). A scene's `build(T)` schedules
steps; each step moves variables with `to()` / `set()`. A render loop reads the variables every frame and writes
the DOM/SVG (through cached setters, so nothing is touched unless it changed).

Because state is only variables, the engine can compute any scene's **resting state** by running every timeline up
to it instantly (`stateAt(n)`). That is what makes back, jump (1–9, Home/End), replay (R) and reload (#hash) all
work for free and always agree with the forward animation. The cost: **every visual change must go through a
variable**. Never toggle classes or styles directly from a timeline step; it will not survive a jump.

## 2. Variables and tweens

| call | effect |
|---|---|
| `def(k, v)` | declare a variable and its default (before scenes). Actors and wires declare theirs. |
| `to(k, v, dur=700, ease=E.io)` | tween a number. Strings (states, colour tokens) switch instantly. |
| `set(k, v)` | instant change (`to(k, v, 0)`). |

`to` on an undeclared name logs `deck: unknown variable …` and does nothing. Check the console when something
does not move.

Easings: `E.out` (cubic, for arrivals), `E.out5` (quintic, scale settling in), `E.io` (moves, draws),
`E.lin` (continuous sweeps, counters you want even).

## 3. Actors

```js
actor(id, cls, html, x, y, { o: 0, s: .92, count: false, fmt })
```
Creates an element centred on `(x, y)` in stage pixels, styled by `.c.<cls>`. Variables:

| var | meaning | default |
|---|---|---|
| `id.x`, `id.y` | centre position | as given |
| `id.s` | scale | .92 (so `enter` can settle to 1) |
| `id.o` | opacity (also hides via `visibility` at 0) | 0 |
| `id.hl` | highlight 0..1, exposed to CSS as `--hl` | 0 |
| `id.b` | burst 0..1 (1 = at rest), CSS `--b` drives `.burst` ring | 1 |
| `id.st` | state string; adds class `st-<value>` to the element | '' |
| `id.v` | (with `count`) number rendered into `.n` via `fmt(v)` (may return HTML) | 0 |

CSS hooks: use `calc(... * var(--hl))` in box-shadow/border for highlight; style `.<cls>.st-ok` / `.st-warn` /
`.st-fail` (or any state name you invent) for state looks. Give each class an explicit `width` (and `min-height`
for rows of cards, since actors are centre-anchored and unequal heights misalign tops).

Selector caution: every actor contains a `<span class="burst">`. Never style bare `span` descendants
(`.hub span {}`) or you will style the burst ring too. Give inner elements classes.

## 4. Wires

```js
wire(id, fromActorId, toActorId, colorToken = 'accent')
```
A straight SVG line between two actors, clipped to their boxes and re-computed every frame, so it stays attached
while actors move or scale. Variables:

| var | meaning | default |
|---|---|---|
| `id.d` | draw progress 0..1 (a tip dot rides the end while drawing) | 0 |
| `id.o` | opacity (also multiplied by the source actor's opacity) | 1 |
| `id.f` | flowing dots 0..1 (two dots travel once fully drawn) | 0 |
| `id.c` | CSS colour token name: 'accent', 'ok', 'warn', 'fail', 'soft', … | given |
| `id.dash` | 1 = dashed, slow, one-way stuttering flow (a failing link) | 0 |

For curves, multi-segment routes or arcs, draw them yourself in an `onRender` hook (section 7).

## 5. Scenes and timelines

```js
const SC = [
  { name: 'Discovery',                       // progress label, notes title, eyebrow
    head: 'We <b>map every connection.</b>',  // headline HTML; '' hides headline + eyebrow
    notes: ['…', '…'],                        // speaker notes, 2–4 bullets
    build: T => { T(ms, () => { to(...); }); } }
];
```
`T(ms, fn)` schedules `fn` at `ms` after the scene starts. A scene starts from the previous scene's **resting
state**, so each build only describes what changes. Leaving something from the previous scene: fade it here.

Helpers (call inside build):
- `enter(T, id, at, dy = 0)` – fade in, scale .92→1, optionally rise from `y + dy`.
- `leave(T, id, at, dur = 450)` – fade out.
- `draw(T, wireId, at, dur = 700)` – draw a wire.
- `burst(id)` – inside a step: fire the ring pulse.

## 6. Recipes

**Stagger a row**: `items.forEach((_, i) => enter(T, 'p' + i, 300 + i * 200, 30));`

**Hub and spokes** (the strongest single visual in this style):
```js
SYS.forEach((_, i) => { draw(T, 'w' + i, 850 + i * 130); enter(T, 'n' + i, 1200 + i * 130); });
T(2400, () => SYS.forEach((_, i) => to('w' + i + '.f', 1, 900)));   // traffic starts once everything is there
```

**Discovery sweep** (one at a time, with a counter): for each item, at `t0 + i*480` draw/highlight it, `burst` it,
and `set('count.v', i + 1)`; finish by clearing highlights.

**Healthy → slow → failing → recovered**: set `st` on the node and `c` on its wire to `ok`, then `warn`, then
`fail` + `dash: 1` + `burst`, then mark the hub `ok` with a burst. Pair it with a status chip actor whose label is
chosen by CSS from its `st` (see the template's `.chip .lb`).

**Count-up stats**: `actor(id, 'stat', '<div class="n">0</div><small>label</small>', x, y, { count: true, fmt: v => Math.round(v) + '<em>%</em>' })`,
then `T(at, () => to(id + '.v', 100, 1400, E.out))`.

**Re-staging (camera move)**: tween the `x`/`y`/`s` of the persistent actors to a new layout. Wires follow
automatically. Prefer moving the existing picture over clearing it and drawing a new one; continuity is what
makes the deck feel like one story.

**Recede then reveal**: fade the diagram to ~.3 (or 0) over 500 ms, then bring the new content in 300–600 ms later.

## 7. Custom drawing with onRender

```js
const arc = svg.appendChild(sv('path', { class: 'w', style: 'stroke:var(--accent)', 'stroke-width': 2, opacity: 0 }));
def('arc.o', 0); def('arc.p', 0);
onRender(dt => {
  attr(arc, 'opacity', f3(cur['arc.o']));
  attr(arc, 'd', `M${f(cur['hub.x'])} ${f(cur['hub.y'])} …`);
});
```
Use `def` for every value the hook reads, and drive them from timelines with `to`, so jumps still work. Helpers
available: `put`, `vset`, `attr` (cached writes), `place`, `sv`, `h`, `ico`, `lerp`, `clamp`, `fract`, `f`, `f3`.
For looping motion (pulses, orbit dots) accumulate a phase with `dt` inside the hook.

## 8. Navigation, chrome and boot

- Keys: → / Space / Enter / PageDown next (plays), ← / PageUp / Backspace back (eases to rest), 1–9 jump,
  Home / End, R replay, N notes, F fullscreen. Click advances; horizontal swipe on touch.
- Notes panel slides in from the right and the stage re-fits beside it.
- The URL hash tracks the scene; opening `deck.html#4` boots straight into scene 4 at rest.
- `prefers-reduced-motion` turns every move into a short cross-fade to the resting state.
- `window.deck` exposes `show(n, mode)`, `next`, `prev`, `scene`, `cur` for rehearsal from the console.
- Cursor hides after 2.6 s idle.

## 9. Pitfalls found in practice

- Bare element selectors inside actor classes style the burst ring (see section 3).
- `:where(.actor>.c){width:max-content}` is deliberately zero-specificity; a component class must set its own width.
- Headless Chrome does not advance CSS transitions. `scripts/snapshot.sh` disables transitions in the copy it shoots;
  do not "fix" colours that only look wrong in a raw headless screenshot.
- Keep content in the band y = 260–980. The headline owns the top, the progress bar the bottom.
- Fonts: system stack by default so the file works offline. If you add a web font, actor sizes are re-measured when
  fonts load, so wires stay clipped correctly.
- Logos and images: embed as `data:` URIs so the deck stays a single file that works from email or a USB stick.
