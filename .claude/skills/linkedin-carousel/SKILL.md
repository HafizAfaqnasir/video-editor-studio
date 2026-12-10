---
name: linkedin-carousel
description: Turn a finished AI video project (UGC ad, mascot ad, AI film) into a thumb-stopping, visual-first LinkedIn carousel (PDF, 1080x1350) for Hafiz Afaq Nasir's personal brand "I make tailored AI content for brands" - positioning, out-of-box concept, hook, story arc, slides built from real project frames and cutouts, HTML render, QC, caption and posting kit. Use when the user asks for a LinkedIn carousel, a case-study post, or "is video ka carousel banao".
---

# LinkedIn carousel (personal brand)

Owner: Hafiz Afaq Nasir, linkedin.com/in/hafizafaqnasir. Banner line: **"I make tailored AI content for brands."**
Reply in Roman Urdu; slide text and caption in English.

## 1. Positioning (lock before any slide)
- **Who:** an AI content director who turns a brand's *real* product into ads, mascots, UGC and films without a shoot.
- **Promise:** your real product, your exact label, cinema-level craft, made from photos.
- **Proof style:** show the work and the problem solved. Never claim numbers that were not measured (views, sales, hours, cost) unless the user gives them.
- **Enemy:** "AI slop": melted labels, drifting faces, plastic look. Every carousel shows one real failure and how it was beaten. That is the trust engine.
- **Audience:** founders, brand and marketing managers, agencies, reading on a phone, about 2 seconds per slide.
- Pillars: case study, the fix for one AI failure, before/after, my workflow, tool battle, one shot behind the scenes.

## 2. Concept first (the out-of-box pass)
Before slides, write 3 concepts and pick one. Kill the default ("Here's my workflow, 10 steps").
Lenses that work: **the product narrates its own story** (first person, speech bubbles), a **police lineup** of failed AI versions, a **film strip** of the clips, **exploded layers** in 3D perspective, **breaking the frame** (a cutout bursting out of a phone or past the slide edge), a **tool battle scorecard**, a **"wanted" poster** for the bug.
The concept must be ownable by this project and readable without the caption.

## 3. Visual brand system
| Token | Value |
|---|---|
| Canvas | 1080 x 1350 (4:5); keep text 60 px from the edges; nothing but the swipe cue in the bottom 110 px |
| Background | `#0b0b0b` near-black with 4-5% film grain |
| Type | Poppins 600-800 headlines (Century Gothic Bold fallback), Poppins 400 body; 3-9 word headlines, one subline max |
| Highlight | ONE per slide: white box, red `#e3120b` Archivo Black (Arial Black fallback), 3 px dark-red hard shadow, exactly like the banner |
| Accent | red `#e3120b` only: stamps, arrows, dashed guides, step numbers; grey `#8a8a8a` labels |
| Images | real frames, real failures, transparent cutouts of the hero; at least 60-70% of the slide is visual |
| Counter | `03/09` top right; swipe cue bottom right on all but the last slide |
| Never | stock photos, emoji, invented results, more than one red box, paragraphs |

## 4. Hook library (cover)
1. Pattern break with the hero: "This bottle talks." / "None of these people exist."
2. Impossible input -> output: "1 product photo. A 30-sec ad."
3. The failure: "AI kept rewriting this label."
4. Contrarian rule: "I never let AI draw the product."
5. First person from the product: "Hi. I'm a bottle. I just got my first ad."
Cover = one huge real visual + hook + highlight + swipe cue; it must work as a feed thumbnail.

## 5. Story arc (8-10 slides)
Hook -> the brief / raw input -> the failure (most saved slide) -> the turn (one rule) -> 2-4 process slides, one visual idea each -> the detail nobody sees (before/after) -> result (phones) -> CTA (profile photo, banner line, one action like `DM me "BOTTLE"`).
Every slide ends with a reason to swipe; slide 3 or 4 is a cliffhanger.

## 6. Workflow
1. **Proof:** pull real frames with ffmpeg into `work/carousel_<job>/assets/`; keep failed generations (they are content); make transparent cutouts of the hero when a matte exists (`work/super_albumin/matte/cut.py` style).
2. **Facts sheet:** only verified facts (length, clip count, tools). No invented metrics.
3. **Rights:** the client's brand on LinkedIn needs the client's OK; tell the user before posting.
4. **Plan table:** slide, concept device, visual, headline, highlight word.
5. **Build:** one `carousel.html` (each slide a `section.slide` 1080x1350, Google Fonts Poppins + Archivo Black, wait for `document.fonts.ready`) and `render.mjs` (Puppeteer from `studio/node_modules`, caches on F:) -> `slides/NN.png`; join PNGs into the PDF with PIL. Optional PIL helpers: `scripts/carousel_kit.py`.
6. **QC:** contact sheet at 360 px wide (phone feed size): headline readable, one focal point, one red box, nothing in the outer 60 px, no spelling errors, every claim true, AI disclosed.
7. **Posting kit** `post.md`: PDF name with keywords, document title, caption, first comment. Never post for the user.

## 7. Caption pattern
```
<hook, 1 line, matches the cover>

<the brief, 1 line>
<the failure, 1 line>
<the turn, 1 line>

<the lesson>

<CTA: DM me "BOTTLE" / comment "workflow">
#AIvideo #AIads #ProductMarketing #GoogleFlow #PersonalBranding
```
Unicode bold on at most 2 lines, never on search keywords.

## 8. Failure map
| Problem | Fix |
|---|---|
| Looks like a blog post | cut text to the headline, image 60%+ |
| Thumbnail unreadable | headline >= 74 px, max 2 lines |
| Every slide looks the same | alternate devices: full-bleed, lineup, layers, strip, split, phones |
| Fake-looking proof | only real frames and real failures |
| Fonts fell back | check `render.mjs` log "fonts loaded"; needs internet for Google Fonts |
