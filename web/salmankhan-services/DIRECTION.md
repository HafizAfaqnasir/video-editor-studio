# salmankhan.services — art & motion direction (v2, Dec 2026)

## Brief, framed
- **Who visits:** founders, CMOs and agency owners in the US, UK, UAE, KSA and Pakistan who spend $1K–$50K+/month on ads and suspect their numbers are wrong.
- **What they must leave believing:** this person measures before he spends, has a real record (with the method and the losses shown), and is easy to start with (free 30-min audit, WhatsApp, brief form).
- **Next action on every page:** book the free call / send the brief / WhatsApp.
- **Hard rules kept from the handoff:** client names and account-level spend stay private; all numbers exactly as in the handoff (Oct 2026); colour is reserved for measured figures; works fully without JS; respects reduced motion.

## Concept: "The Signal"
Salman's whole pitch is *every dollar, traceable to revenue*. So the site is built like a **measurement instrument**: one luminous green trace (the path of a dollar: spend → impression → click → lead → purchase → revenue) runs through the site, and everything that is *measured* glows on that signal; everything else is quiet ink on paper.

Two supporting motifs, both drawn from his own copy:
1. **Noise → signal.** In the hero, a field of faint, scrambled numbers (untracked, duplicated data) sits behind the headline. Where the pointer passes, the numbers *resolve* into clean green figures — measurement as a lens. (Touch / reduced motion: a fixed, already-resolved band.)
2. **Redaction.** "I won't show you a client's account. That's the point." Client identities appear as black redaction bars (`██████`) on every case — discretion as a visible design element, not a footnote. In the Discretion section the bars slide away from the *method*, never from the client.

## Visual system
- **Type:** Instrument Serif (display, editorial italics for the "after" half of a sentence) · Instrument Sans (reading) · JetBrains Mono (labels, data, axes). All Google Fonts, OFL.
- **Palette:** ink `#0B0E0D`, paper `#F2F0E8`, rule `#CFCBBF`, signal green `#2EE59B` on dark / `#0A8F5F` on light, amber `#FFB224` only for a *before* value (1.4×), redaction black `#111`.
- **Surfaces:** dark "instrument" chapters (hero, ROAS chart, discretion, footer) alternate with paper editorial chapters. Fine 1px grids, crosshair ticks, mono axis labels.
- **Portrait:** the cutout in grayscale with a green rim light (CSS), inside a measurement frame with crop ticks and a small spec label.

## Motion direction
- **Emotional objective:** calm confidence; "this person sees what I can't".
- **Personality:** precise, deliberate, quiet. Excluded: bounce, wobble, confetti, autoplay sound, scroll-jacking.
- **Narrative (home):** noise resolves → the headline states the promise → the readout counts the record → one case is *plotted* as you scroll (spend climbs, ROAS climbs with it) → four results as specimens → the method (three stages on the trace) → discretion (redaction) → the brief.
- **Primary motion:** the ROAS chart drawing itself with scroll (sticky on desktop; on mobile it simply draws once when it enters).
- **Secondary:** headline line-rise on load; counters on enter; trace line drawing between sections; redaction bars sliding.
- **Ambient:** the noise field drifts very slowly; the brand marquee. Both pause when off-screen / tab hidden.
- **Timing:** micro 160–240 ms; reveals 700–900 ms; counters 1.4 s; chart = scroll-linked.
- **Easing:** one family — `cubic-bezier(.2,.7,.1,1)` (out) and `cubic-bezier(.7,0,.2,1)` (in-out).
- **Scroll:** native scroll everywhere. IntersectionObserver for reveals; one rAF-throttled scroll reader drives the chart; no smooth-scroll library.
- **Transitions:** cross-document View Transitions (CSS `@view-transition`) where the browser supports it; plain navigation otherwise.
- **Performance budget:** zero JS libraries; one canvas (hero) at ≤ 1.5 devicePixelRatio, paused off-screen; images WebP (portrait 41 KB); total JS < 20 KB.
- **Reduced motion:** everything visible and final from the start: numbers show final values, chart drawn complete, noise field static and pre-resolved, marquee becomes a wrapped list, no view transitions.

## Stack
Plain HTML + one CSS + one JS (no build step, deployable as-is like the original). Owner of each loop: `Noise` (canvas rAF, hero only), `Chart` (scroll reader), `Reveal` (IntersectionObserver), `Count` (per-element rAF, finishes and stops).
