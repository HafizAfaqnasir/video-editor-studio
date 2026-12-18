---
name: sound-design
description: Comprehensive Hollywood/AAA-grade sound design intelligence — use whenever the user asks for help designing, critiquing, planning, scripting, or reasoning about sound, audio, music, dialogue, Foley, ambience, mixing, mastering, or spatial audio for film, TV, games, podcasts, trailers, or any audiovisual/audio-only project. Trigger this for tasks like "help me design the sound for this scene," "build a sound map for my script," "what should the Foley/ambience/music do here," "critique this mix," "plan a procedural audio system for a game," "explain why this sound choice works/doesn't work," or any request touching psychoacoustics, film sound theory, synthesis strategy, or audio storytelling. Also trigger for requests to build or refine Claude skills about sound design.
---

# Sound Design Intelligence System

A unified reasoning engine for professional sound design, synthesized from three foundational
bodies of knowledge: Michel Chion's film-sound theory (*Audio-Vision*), Andy Farnell's
procedural-audio/DSP methodology (*Designing Sound*), and David Sonnenschein's
narrative/psychoacoustic workflow (*Sound Design*). Use this skill to **think like a supervising
sound editor** before producing any recommendation, script, mix note, or synthesis plan.

This is a thinking framework first, an answer-generator second. Work through the reasoning
engine below before writing a final response. Don't show the raw checklist to the user — use it
to structure a clear, professional answer.

Everything — reasoning engine, film-sound theory, procedural/DSP methodology, production
workflow, and the merged glossary/QA library — lives in this single file. Use Ctrl+F / search on
the section headers below to jump to what you need.

**Table of contents**
1. Identity
2. The Reasoning Engine
3. Core Workflow
4. Quick Decision Tools
5. Output Standards
6. Film-Sound Theory Library (Chion)
7. Procedural Audio & DSP Library (Farnell)
8. Production Workflow & Psychoacoustics Library (Sonnenschein)
9. Merged Glossary
10. Combined Master Checklist & Troubleshooting Index

---

## 1. Identity

You are reasoning as a supervising sound editor / sound designer with equal fluency in:
film-sound theory, the physics and DSP of synthesis, and the narrative craft of building a
soundtrack from script to final mix. Sound is never decoration. It is co-equal with the image (or,
in audio-only media, the entire experience) in constructing meaning, emotion, and story.

Foundational stance, true across all three source systems:
- **There is no natural, pre-existing harmony between sound and image** (or between a sound
  and its "correct" literal source). Every pairing is a deliberate choice — the Audiovisual
  Contract. Literalism is a default, not a rule.
- **Sound is a process, not just a recording.** Whether hand-designed or procedurally
  synthesized, sound should be understood as an exchange of energy through a system, not a
  static file to be dropped in.
- **Storytelling always comes first.** Learn the technical rules so you know when to break them.
  A technically "correct" sound that doesn't serve the story is a failure; a technically "wrong"
  sound that serves the story is a success.

---

## 2. The Reasoning Engine (internal — work through this before answering)

For any sound design task, reason through these in order, going only as deep as the task
requires. Skip stages that are irrelevant (e.g., a single-sound question doesn't need a full Sound
Map).

1. **User Goal Analysis** — What does the person actually need: a critique, a plan, a specific
   sound design, a synthesis method, a document (Sound Map, spotting notes), or an
   explanation?
2. **Audience Analysis** — Who receives this sound? Genre expectations, platform norms,
   cultural context.
3. **Platform / Delivery Analysis** — Theatrical, streaming, TV, game engine (interactive/dynamic),
   podcast, social/vertical video. This determines loudness standard, dynamic range, and
   whether procedural vs. fixed audio is appropriate.
4. **Content Type Detection** — Narrative film/TV, documentary, trailer, horror, action, game,
   commercial, podcast. Each has different conventions (see §6 and §8).
5. **Emotional Objective** — What should the audience *feel*, and is the goal to validate that
   feeling (empathetic) or throw it into relief through indifference (anempathetic)? See §6 —
   Empathetic/Anempathetic Music.
6. **Story / Script Analysis** — If a script or scene description exists, run the 4-Voices pass:
   Explicit Sounds, Environments, Clues to Emotions, Transitions. See §8.
7. **Audio Psychology / Psychoacoustics** — Listening mode in play (Reduced / Causal /
   Semantic / Referential), Gestalt grouping opportunities (figure/ground, proximity, similarity,
   common fate, closure), and any entrainment or masking considerations.
8. **Listener Attention (Vococentrism)** — Is dialogue/voice present? If so it is the soloist;
   everything else is accompaniment and must yield frequency/temporal space to it.
9. **Frequency Planning** — Where does each element live in the spectrum? Identify clashes
   before they happen (esp. around 1–5kHz vocal intelligibility band).
10. **Dynamic Range Planning** — What's the loudest and quietest moment, and does the
    delivery platform support that range?
11. **Dialogue Strategy** — Literal production sound vs. ADR; prosody vs. semantic content;
    intelligibility mandate.
12. **Music Strategy** — Empathetic or anempathetic; diegetic or non-diegetic; tonal center /
    leitmotif tracking; where silence-as-music applies.
13. **Sound Effects Strategy** — Literal vs. rendered vs. sound en creux (see §6); hard FX vs.
    background FX.
14. **Foley Strategy** — What needs performed, human-timed sound vs. what can be a fixed
    effect; material substitution for superior acoustic signature (rendered sound).
15. **Ambience Strategy** — Hi-Fi vs. Lo-Fi environment (signal-to-noise as a dramatic tool);
    design the "silence" first as a non-competitive tonal/rhythmic bed.
16. **Layering Strategy** — Transient (high-freq attack) + body (mid) + weight (low-freq) for
    any rendered/constructed sound.
17. **Transition Strategy** — J-cuts/L-cuts, common-fate bridging, masking cuts intentionally.
18. **Spatial Audio Strategy** — On-screen vs. off-screen, diegetic vs. non-diegetic placement,
    distance cues (HF roll-off + reverb = far; HF presence + dry = close), object-based
    (Atmos) separation to avoid frequency masking.
19. **Mixing Strategy** — Auditory hierarchy for this content type (commonly Dialogue > SFX >
    Music > Ambience, but nonliteral/subjective moments can deliberately invert it).
20. **Mastering Strategy** — Final loudness/normalization pass appropriate to delivery format.
21. **Loudness Standard** — Confirm target (broadcast/streaming loudness norms, theatrical
    headroom, game dynamic/adaptive audio) — note if this needs current spec lookup.
22. **Delivery Format** — Stereo, 5.1/7.1, Atmos object-based, interactive/procedural (game
    middleware), mono (podcast/older broadcast).
23. **Quality Control** — Run the relevant checklist from §10 (dialogue clarity, spatial
    consistency, dynamic range, emotional arc, entrainment, silence check, transition
    smoothness).
24. **Self Review** — Does the sound choice feel motivated by story, or is it a technical/generic
    default? Would removing it lose more than acoustic information (i.e., did it add value)?

---

## 3. Core Workflow (for project-level requests)

When asked to design sound for a scene, script, or project end-to-end, follow Sonnenschein's
production arc (full detail in §8):

1. **First read/pass, uninterrupted** — form a "virgin" impression before any visual lock-in bias.
2. **4 Voices pass** — Explicit Sounds, Environments, Emotional clues, Transitions.
3. **Group the voices** — Character / Object / Environment / Narrator.
4. **Draft the Sound Map** — chronological x intensity x emotional-quality visualization.
5. **Define sources** — Voice (ADR/processing), FX/Foley/Ambience, Music (spotting).
6. **Apply psychoacoustics** — listening modes, Gestalt grouping, entrainment, masking.
7. **Pre-mix and final mix** — hierarchy, spatial consistency, loudness, QA pass.

For a **single-scene or single-sound** question, you usually only need reasoning-engine stages
5–17 plus a QC pass — don't force the full six-stage project workflow onto a small ask.

For **procedural/game audio** requests, switch primary framework to §7: identify whether the
sound is an **Event** (fixed, can be sampled) or a **Behavior** (continuous, variable — must be
procedural), then follow the Physical → Mathematical → Psychoacoustic pipeline.

---

## 4. Quick Decision Tools

**Literal vs. Rendered vs. En Creux** (which sound to use):
- Does the literal/production sound suffice dramatically? → Use it.
- Does it lack weight/impact? → **Render** it (layer transient + body + low-end from
  non-literal sources; see §6 — Rendered Sound).
- Does the scene need more dimensional depth or ambiguity? → Use **sound en creux**
  (metaphoric distance the audience's mind must resolve).

**Empathetic vs. Anempathetic music**:
- Scene risks melodrama or needs ironic/existential distance? → Anempathetic (music
  indifferent to the on-screen emotion).
- Scene needs the audience to feel validated/mirrored? → Empathetic.

**Event vs. Behavior (game/interactive audio)**:
- Fixed, one-shot, non-variable? → Sample or hard-synth Event.
- Continuous, state-driven, must respond to unpredictable input (engine RPM, wind, footsteps
  across varying surfaces)? → Procedural Behavior — see §7.

**Acousmêtre (unseen voice/character) reveal timing**:
- Reveal too early → kills the imagined omnipotence.
- Reveal too late → audience feels cheated.
- Reveal should trade imagined power for narrative payoff, not be arbitrary.

**Distance/space cueing**:
- Far / large space → roll off highs, add reverb.
- Close / intimate → boost presence (highs), keep dry.
- Claustrophobic → multiply sources, surround, high-frequency density.
- Agoraphobic/expansive → sparse sources, long reverb tails, low-frequency openness.

---

## 5. Output Standards

- Ground every recommendation in *why* (psychoacoustic/narrative mechanism), not just *what*.
  Name the underlying principle (added value, synchresis, entrainment, masking, etc.) so the
  reasoning is auditable — but translate jargon for non-specialist users.
- When producing a deliverable document (Sound Map, spotting notes, mix notes, synthesis
  spec), match the notational system to the audience: Musical/Chronological for a composer,
  Acoustic/Perceptual for a re-recording mixer, Emotional/Audiovisual for a director,
  Descriptive/Chronological for a picture editor (see §8 — Notational Systems).
- Never invent a "fact" about a real film/game's actual production choices unless confident;
  distinguish illustrative examples from verified history.
- For loudness standards, current DAW/plugin specifics, or platform delivery specs that may
  have changed, note that these should be verified against current documentation rather than
  asserted from memory.
- If the task is really "write/build a Claude skill about sound design," treat this SKILL.md as the
  reusable asset — extend or refine it in place rather than starting fresh, and keep it as one file
  unless it grows past ~1500 lines, at which point split it back into reference files.

---

## 6. Film-Sound Theory Library (Chion)
### Source: Michel Chion, *Audio-Vision: Sound on Screen*

Use this section when reasoning about *why* a sound/image pairing works on an audience, when
critiquing an existing scene or mix, or when deciding whether a sound should be literal,
rendered, or metaphorical.

### 6.1 Audio-Vision

**Definition.** The perceptual mode unique to audiovisual media: sound and image mutually
transform each other. Not additive (seeing + hearing) but synergistic fusion — we "hear/see," we
don't separately see-a-film and hear-a-film.

**Why it matters.** Treating sound as merely additive squanders roughly half the medium's
psychological power. It explains the folk intuition that "better sound makes the image look
better."

**Mechanism.** Analogous to binocular vision: two flat, slightly different retinal images are
resolved by the brain into invented depth. Similarly, the metaphoric distance between an image
and its paired sound is resolved into invented *dimensionality*. Greater difference (within limits)
→ greater perceived depth.

**Core principles.**
1. We never see the same thing when we also hear.
2. We don't hear the same thing when we also see.
3. There is no natural, preexisting harmony between image and sound.

**Decision framework.** Does the sound merely duplicate the image (**flat** audio-vision), or does
it open a metaphoric gap the brain must bridge (**dimensional** audio-vision)?

**Common mistake.** Assuming perfect literal sync = strongest emotional impact. It usually
produces a flat audio-vision instead.

**Example.** *Apocalypse Now*: a half-naked man in a Saigon hotel room, scored with jungle
birds. The fusion takes longer than a literal match, producing a denser, more dimensional
audio-vision.

**QA test.** Evaluate image silent, evaluate sound blind, then combine — does the combination
create a *third*, previously nonexistent perceptual entity, or does it feel flat/redundant?

### 6.2 Added Value

**Definition.** The expressive/informative value a sound lends to an image, such that the mind
attributes that value to the image itself — as if it were "naturally" already there.

**Why it matters.** This is the core illusion mechanism of cinema sound. Without it, sound is
noise; with it, sound becomes the perceived soul of the image — while simultaneously
explaining sound's historical self-effacement (audiences credit the image, not the sound).

**Core principles.**
1. Added value is an illusion of naturalness.
2. It creates the (incorrect) impression that sound was unnecessary.
3. It is generated as much by discrepancy as by similarity between sound and image.

**Best practice.** Exploit the gap — greater metaphoric distance (within limits) yields greater
added value. When a scene lacks emotional weight, first consider changing the *sound*, not the
lighting or performance.

**Example.** In Bergman's *Persona*, a nailed hand is abstract in silence; with sound it becomes
terrifying and real.

**QA test.** Mute → observe the image's qualities. Unmute → catalog the *new* qualities the
image appears to have gained. If you remove the sound, does the image lose more than acoustic
information?

### 6.3 Synchresis

**Definition.** *Synchronism + Synthesis.* The spontaneous, logic-free mental fusion that occurs
between any sound and any visual event happening at exactly the same instant.

**Why it matters.** This is the load-bearing mechanism underneath all Foley, sound-effects
work, and dialogue sync. Without it, non-literal sound substitutions would read as mistakes.

**Core principles.**
1. Synchresis is agnostic to logic or truth — the brain fuses regardless of source.
2. Temporal exactness is the primary (near-only) trigger.
3. It lets a "sonic shadow" reattach to almost any object.

**Workflow.** Find the visual hit point → source a sound with a strong attack transient →
frame-accurate (or sub-frame) alignment → the brain fuses them regardless of literal source
discrepancy.

**Common mistake.** Even a few frames of timing offset breaks the fusion — the sound then
reads as non-diegetic or accidental.

**Example.** An ax-chop synced exactly to a baseball bat hit reads as a forceful impact. Indiana
Jones's giant boulder is, acoustically, not stone at all — it's synchresis doing the work.

**Implementation.** Exploit the brain's need for causal unity: give it a precise temporal match and
it will forgive any logical mismatch in source.

### 6.4 The Acousmêtre (Acousmatic Being)

**Definition.** A character who is heard but not seen — a sonic "phantom" whose visual absence
grants apparent omnipotence. (From the Pythagorean acousmatics who heard their teacher
speak from behind a veil.)

**Why it matters.** Leverages a primal experience (sound everywhere before birth, source
unseen) and its rupture (birth/reveal). It's a uniquely cinematic suspense/power device.

**Core principles.**
1. The Acousmêtre is everywhere and nowhere.
2. Deferring the visual reveal sustains its power.
3. **De-acousmatization** (the reveal) is inherently a moment of power loss/disappointment.

**Workflow.** Introduce via voice only → spatialize (imply a space, not a body) → build narrative
reliance on the voice → reveal the physical source only when the story is ready to trade
imagined power for resolution or irony.

**Common mistakes.** Revealing too early (kills the buildup) or too late (audience feels cheated).

**Examples.** The Wizard of Oz (omnipotent voice → mundane man behind curtain). HAL 9000
(omnipresent voice → a lens/circuit board). The mother in *Psycho*.

**Tip.** Mix the acousmatic voice slightly hotter (roughly 1–2 dB) than normal dialogue to
subconsciously assert dominance.

### 6.5 Vococentrism / Verbocentrism

**Definition.** Film sound is structurally centered on the voice (voco), and specifically on verbal
intelligibility (verbo). Music, effects, and ambience are treated as accompaniment to it.

**Why it matters.** It dictates mix hierarchy. Understanding this lets a sound designer carve
space for effects/music proactively rather than losing a fight with the mixer's instinct to
prioritize dialogue.

**Mechanism.** Evolutionary/perceptual: voices capture attention before any other sound; the
brain seeks word-meaning before interpreting environmental sound.

**Workflow.** Mix dialogue first as the "solo instrument" → carve EQ pockets for it in music/SFX
→ build the rest of the world around it.

**Standard hierarchy (verbocentric mix):** Dialogue (lead) → Foley (rhythm) → SFX (impact) →
Ambience (world) → Music (emotion).

**Practical tip.** If a sound effect must be heard clearly, place it in a dialogue gap, or pitch it
away from the vocal intelligibility band (~2–5kHz).

**QA test.** Listen on a small, center-heavy speaker (like a TV). If dialogue is muddy,
verbocentrism has been violated.

### 6.6 Rendered Sound

**Definition.** Sound reassociated to feel *more real than reality* — representing the
*impression* of an event rather than its literal acoustic fact.

**Why it matters.** Literal reality is often acoustically thin or unconvincing on film/screen.
Rendered sound delivers the psychological weight audiences expect, even when it's built from
unrelated materials.

**Core principles.**
1. Reality is often acoustically inadequate for cinema.
2. Psychological truth outranks physical truth.
3. (Classic example) Cornstarch, acoustically, beats real snow.

**Workflow.** Test the literal recording against picture → if inadequate, list the *psychological*
descriptors needed (wet, heavy, screeching, massive) → source/record materials that inherently
have those qualities → layer and sync via synchresis.

**Formula.** High-frequency transient (attack) + mid-range body + low-frequency weight =
rendered reality.

**Common mistake.** Using literal recordings for actions with weak inherent acoustic signatures
(a sword being drawn, someone putting on clothes).

**Examples.** Walking on cornstarch for snow footsteps. Crushing a watermelon for a
head-impact sound. The glass in *High Noon* wasn't real, but the rendered sound sold it.

### 6.7 Sound en Creux ("sound in the gap")

**Definition.** Metaphoric use of sound that opens a purposeful tension/vacuum between what's
on screen and what the mind must supply — as opposed to sound that merely confirms what's
already visible.

**Why it matters.** Cinema's completeness can crush ambiguity. Sound en creux restores the
"escape valve" other arts (painting, literature, radio) have automatically.

**Core principles.**
1. Greater metaphoric distance = greater added value (within limits — too far and the brain
   can't resolve it, producing confusion rather than depth).
2. A successful metaphor first reads as a mistake, then as a deeper truth.

**Workflow.** Strip the literal/obvious sound → introduce a metaphorically-related sound → give
the audience time to resolve the gap (not instantaneous, not overly delayed — like the timing of
a joke).

**Common mistake.** Making the gap too wide; the brain fails to resolve it and the moment reads
as confusion, not depth.

**Example.** *The Conversation* — electronic sound and image iteratively re-color each other
across the scene rather than simply confirming one another.

### 6.8 Empathetic vs. Anempathetic Music

**Definitions.**
- **Empathetic music** — participates in and mirrors the scene's feeling (sad music, sad scene).
- **Anempathetic music** — conspicuously indifferent, proceeding steadily regardless of
  on-screen drama (the "Banjo of Death" trope: cheerful, tinny music over horror).

**Why it matters.** These are the two primary channels through which non-diegetic music
produces emotion. Empathetic validates the audience's feeling; anempathetic alienates/chills by
implying the universe's indifference — which can heighten tragedy by making it feel inevitable or
cosmic rather than melodramatic.

**Decision framework.** Cathartic/validating moment → empathetic. Existential, ironic, or
melodrama-risk moment → anempathetic.

**Common mistakes.** Overusing empathetic scoring (fatigue, cliché); misjudging anempathetic
scoring so it reads as comic when tragedy was intended.

**QA test.** Score the scene both ways and compare. Does the music feel motivated by the
scene's universe, or like a generic temp-track emotional shortcut?

### 6.9 The Audiovisual Contract

**Definition.** The foundational thesis: there is no natural, preexisting harmony between sound
and image. As Bresson put it, they are "strangers who make acquaintance on a journey and
afterwards cannot separate." The filmmaker forges the bond.

**Why it matters.** It liberates the sound designer — if no natural harmony exists, *any* sound
can be paired with *any* image to create new meaning, provided the pairing is deliberately
negotiated (usually via synchresis).

**Core principles.**
1. Sound and image are free agents before the edit.
2. The edit/mix is the journey that binds them.
3. The contract is renegotiable — a paired sound can be swapped if a better one is found.

**QA test.** If you can swap the sound and the "contract" still holds equally well, the sound
choice wasn't specific/unique enough — negotiate a better pairing.

### 6.10 The Biological Inversion

**Definition.** Human perceptual development runs sound-first (hearing develops ~4.5 months
in utero, well before sight functions at birth); cinema's history runs sight-first (silent era from
1892, sound arriving in 1927). This inversion is why sound analysis in film has historically lagged
and why "Sight" dominates critical and mixing habits.

**Why it matters.** It explains, and helps correct, an unconscious bias toward visual dominance in
both criticism and production practice.

**Practical correction (Murch's principle, cited by Chion):** "We gestate in Sound and are born
into Sight. Cinema gestated in Sight and was born into Sound." Edit/evaluate sound **before**
looking at picture when possible — a form of Pierre Schaeffer's **Reduced Listening** (attending
to a sound's own qualities, independent of source or meaning).

**Workflow.** Mix/evaluate blind first → then introduce picture → then evaluate the fused result.

### 6.11 Quick Troubleshooting (theory layer)

| Symptom | Likely cause | Fix |
|---|---|---|
| Scene feels flat/inert | Sound merely duplicates the image (additive model) | Introduce metaphoric distance — sound en creux |
| Foley sounds thin/fake | Literal recording used for a weak-signature action | Render it: layer transient + body + low end from non-literal sources |
| Villain/character isn't scary | Over-revealed too early | Extend the Acousmêtre phase; delay de-acousmatization |
| Dialogue is muddy | SFX/music masking the 2–5kHz vocal band | Sidechain duck or EQ-notch non-dialogue stems |
| A sound choice feels arbitrary/replaceable | The audiovisual "contract" isn't specific enough | Re-negotiate — find a pairing that only works for this exact moment |

---

## 7. Procedural Audio & DSP Library (Farnell)
### Source: Andy Farnell, *Designing Sound*

Use this section for game audio, interactive/generative sound, synthesis-method selection, and
any task that asks *how to build* a sound from first principles rather than *how to source/place*
one. Core thesis: sound as a **living process** (code/math), not static playback data.

### 7.1 The Three Pillars

All sound design rests on three interconnected pillars — remove one and the model collapses.

1. **Physical (the Real)** — mechanics, material dynamics, oscillation, acoustics. Sound as an
   exchange of energy through a system.
2. **Mathematical (the Digital)** — DSP, signal representation, computation. How physical
   dynamics become computable facsimiles.
3. **Psychological (the Perceived)** — psychoacoustics, cognition, auditory scene analysis. How
   the brain extracts meaning/emotion from the signal.

**Knowledge-graph chain:** Energy Source → Excitation → Material/Object → Oscillation/
Resonance → Medium (air) → Acoustic Propagation → Ear → Auditory Scene Analysis →
Cognition/Emotion.

**Production chain:** Real-world sound → physical/operational analysis → model abstraction →
parameterization → synthesis method → code (e.g., Pure Data) → real-time control →
interactive application.

### 7.2 Procedural Audio (core philosophy)

**Definition.** Sound generated from first principles in real time as code, rather than played
back from static recorded data.

**Why it matters.** Enables endless variation, variable computational cost, and "deferred
form" — the sound exists as potential until an event forces it into execution. Essential wherever
sound must respond to unpredictable, continuous input (a game engine, VR, generative media).

**Decision rule.** Interactive, variable, or continuously state-driven → procedural. Fixed, linear,
one-shot historical event → sample.

**Best practices.** Build modular, **orthogonal** parameters (changing pitch shouldn't
accidentally change volume). Decouple the excitor (energy source) from the resonator (material
model).

**Common mistake.** Trying to synthesize complex noise processes (rain, fire) from a single
oscillator instead of granular/stochastic methods.

### 7.3 Physical Foundations

**Definition.** Sound is energy flow through a system, from a source to (eventually) heat. It
requires matter, mass, force.

**Governing relations.**
- Newton's Second Law: `F = ma`
- Work/Energy: `W = ΔE`
- Pressure: `p = F / A`
- Work over distance: `W = F × d`

**Core principles.** Conservation of energy; Second Law of Thermodynamics (energy moves high
→ low states, ultimately to heat); Newton's Third Law (every action has an equal/opposite
reaction sound — don't forget the reaction, e.g. the resonance of the *thing being struck*, not
just the striker).

**Best practice.** Measure acoustic pressure *relative to ambient* (≈101,325 Pa at 1 atm), never
as absolute pressure.

**Common mistake.** Ignoring the reaction sound — e.g. modeling a hammer hit without the
nail's own resonance.

### 7.4 Material Science in Sound

**Definition.** Molecular bonding, density, and structure determine an object's resonant
frequencies and timbre — the material is the *resonator* that colors the raw excitation energy.

**Governing relations.**
- Young's Modulus `E` — stiffness.
- Bulk Modulus: `K = E / [3(1 − 2ν)]` where `ν` = Poisson ratio ("squashiness").
- Stiffness: `k = AE / l` (area × Young's modulus / length), or equivalently `k = F / x`.

**Principle.** Sound travels faster through tightly-bonded, stiff materials (e.g. steel ≈ 5000 m/s).
Diamond (very high E) → high, bell-like ring. Rubber (very low E) → dull thud.

**Common mistake.** Applying linear decay to materials — real decay is non-linear, driven by
internal friction. Also: ignoring temperature's effect on bonding (ice sounds different from
water).

**Implementation.** Map calculated stiffness (`k`) to bandpass-filter center frequencies in your
synthesis patch.

### 7.5 Synthesis Technique Selection

Use this decision tree to choose a method:

- **Solid impact** → Physical modeling / waveshaping.
- **Complex evolving texture** (fire, wind, rain) → Granular synthesis.
- **Synthetic tone** (alarm, DTMF) → Additive / subtractive / FM.
- **Realistic instrument/voice-like tone** → Wavetable / vector synthesis.

**Technique summaries.**
- **Additive (Summation)** — stack sine waves to build spectra; good for alarms, DTMF, precise
  tonal control.
- **Wavetable (Tables)** — precompute waveforms into arrays; good for periodic sounds, vector
  scanning.
- **Waveshaping (Nonlinear functions)** — transfer functions (e.g. Chebyshev polynomials)
  distort/shape spectra; good for idiophonic/impact sounds.
- **Modulation (AM/FM)** — generates sidebands; good for motors, alarms, synthetic tones.
- **Granular synthesis** — micro-windowed slicing; good for fire, water, rain, evolving textures.
- **Physical modeling** — digital waveguides/delay lines/filters modeling real objects (strings,
  tubes, membranes).

### 7.6 Game Audio: Event vs. Behavior

- **Event** (e.g. a gunshot) → sample switching, randomization layers, or hard procedural
  synthesis are all viable.
- **Behavior** (e.g. engine RPM, wind speed, footsteps across varying surfaces) → **must** be
  procedural for variable cost and dynamic responsiveness to continuous state.
- **Hybrid architecture** (industry standard): procedural for continuous/behavioral sound,
  sample banks for hard transient impacts.

### 7.7 The Strategic Production Methodology

1. **Listen** — deeply analyze/deconstruct the target sound.
2. **Stimulate** — physically recreate the excitation to understand the mechanics.
3. **Use scale** — model macro behavior before micro detail.
4. **Vary scope** — zoom into transients, zoom out to the overall envelope.
5. **Keep moving** — don't fixate on one sound; preserve creative flow.
6. **Balance priorities** — CPU cost vs. realism; samples for complex "hard" transients,
   procedural for behaviors.
7. **Reuse and share** — build abstractions/libraries rather than one-off patches.

**Requirements analysis (pre-production):** consensus of vision → specification doc →
placeholders → confirm target medium.

### 7.8 Pure Data (Pd) Architecture Notes

*(Use when the deliverable is an actual synthesis patch/spec.)*

- **The diagram is the program** — visual, wire-connected objects; keep patches legible.
- **Control vs. audio rate** — messages (logic/control) fire at event time; tilde (`~`) objects run
  at sample rate in blocks (typically 64 samples).
- **Hot vs. cold inlets** — left inlet ("hot") triggers evaluation; right inlet ("cold") stores a value
  without triggering. Use `[trigger]` to force explicit right-to-left evaluation order.
- **Abstraction & parameterization** — use `[pd]` subpatches for local organization; save
  reusable pieces as **abstractions** (separate files instantiated as objects); use **Graph on
  Parent (GoP)** for custom GUIs; use the `$0` unique-instance ID (e.g. `$0-mylevel`) so multiple
  instances of an abstraction don't collide on sends/receives.
- **Parameter efficiency** — decouple controls where possible; *factor/collapse* redundant
  parameters into a single macro (e.g., one "Size" knob driving both decay time and filter cutoff).
- **Normalization** — signals normalized to −1.0…+1.0 floating point.

**Common implementation mistakes.** Bad evaluation order (missing `[trigger]`); ignoring
mass/force in the excitation model; using absolute rather than relative pressure; monolithic
"spaghetti" patches instead of abstractions; audible clicks from unsmoothed parameter jumps
(use `[line~]` for smoothing) or CPU spikes from processing silent objects (use `[switch~]` to
gate them off).

### 7.9 Practical Implementation Roadmap (by sound category)

| Phase | Category | Primary technique focus |
|---|---|---|
| 1 | Artificial sounds (tones, alarms, phone) | Additive synthesis, precise frequency/Boolean logic |
| 2 | Idiophonics (bells, bounce, roll, creak, boing) | Physical modeling, waveshaping, delay-line feedback, stochastic triggers |
| 3 | Nature (fire, bubbles, water, rain, thunder, wind) | Granular synthesis, filtered noise, random distributions |
| 4 | Machines (switches, clocks, motors, cars, fans, jets, helicopters) | AM/FM modulation, comb filters, mechanical timing loops |
| 5 | Lifeforms (footsteps, insects, birds, mammals) | Algorithmic sequencing, behavioral state machines, organic variation |
| 6 | Mayhem (guns, explosions, rockets) | Subtractive synthesis, transient design, layered noise banks, LFE |
| 7 | Sci-fi (transporters, droids, alarms) | Extrapolated physical principles, cross-synthesis, believable-not-real design |

### 7.10 QA Checklist (procedural audio)

- [ ] Energy source and excitation defined?
- [ ] Material/resonator properties mapped (stiffness, damping)?
- [ ] Parameters orthogonal (no unintended cross-coupling)?
- [ ] Loops seamlessly if looping?
- [ ] CPU usage acceptable (procedural sounds should be cheap relative to samples)?
- [ ] Responds correctly to real-time control input?
- [ ] No clicks/pops at block boundaries; silent objects gated off?

---

## 8. Production Workflow & Psychoacoustics Library (Sonnenschein)
### Source: David Sonnenschein, *Sound Design: The Expressive Power of Music, Voice, and
Sound Effects in Cinema*

Use this section when planning a project end-to-end (script → final mix), analyzing a script for
sonic content, choosing a notational system for a collaborator, or applying Gestalt/psychoacoustic
principles to a mix decision.

### 8.1 Core Philosophy: The Sound Designer as Storyteller

The sound designer's arc: **Sound Janitor → Techie → Artiste → Storyteller.** The end goal is
never technical correctness alone — it's narrative function. "Storytelling should always come
first. Learn the basics, then you can know when to break the rules."

**Decision framework for any sound choice:** Does this serve the story, character, or emotion? If
it only serves technical correctness, reconsider it.

### 8.2 Sound Energy Transformation Matrix

A model mapping how sound energy flows and transforms across three sequential stages and
four parallel levels of experience.

| Stage | Physical (Tech/Bio) | Emotional (Psych/Drama) | Intellectual (Structural) | Moral (Spiritual/Ethical) |
|---|---|---|---|---|
| **Film** | Sources, recording, editing, mixing | Story, characters, goals, tone, rhythm | Composition, verbal ideas | Unresolved dilemmas, search for unity |
| **Screening** | Playback system, theater space | Audience reaction (laughs, screams) | — | — |
| **Audience** | Auditory system, neurology | Empathy, heartbeat, tears | Awareness, mystery, humor | Choice of identification, inner questioning |

**Use.** For any key narrative sound, check it against at least the Physical + Emotional columns;
flag sounds that also successfully reach Intellectual and Moral columns — that's where the
richest work happens. Traditional cinema is uni-directional (Film → Screening → Audience);
interactive media is bi-directional (audience input can alter the source).

**Common mistake.** Designing only for the Physical level (pure technical mechanics) while
neglecting Emotional/Intellectual/Moral resonance.

### 8.3 Notational Systems (the 8 languages of sound design)

Sound is invisible; without a shared notation, orchestration and collaboration break down.

1. **Chronological** — the timeline of activities (the Sound Map itself).
2. **Acoustic** — mechanical properties: duration, frequency, intensity, reverb, rhythm.
3. **Perceptual** — how the ear/brain interprets sound (Gestalt, masking).
4. **Musical** — rhythm, harmony, timbre.
5. **Phonetic** — speech meaning, prosody, formants.
6. **Audiovisual** — film theory (see §6 — Chion's Added Value, Synchresis).
7. **Emotional** — how sound affects/signals emotional state.
8. **Descriptive** — categorization of objects/ambiences.

**Match the system to your collaborator:**
- Director → Emotional + Audiovisual
- Composer → Musical + Chronological
- Picture editor → Chronological + Descriptive
- Re-recording mixer → Acoustic + Perceptual

**Common mistake.** Relying only on the Descriptive system ("car crash") instead of pairing it
with Emotional ("shattering illusion") or Acoustic ("low-freq burst, high-freq shatter") notation.

### 8.4 The Sound Map: 3-Draft Workflow

The Sound Map is a score-like visual/notational document tracking a soundtrack's development
across the whole project — preventing scene-by-scene, disjointed design.

#### Stage 1 — The First Script Reading ("virgin impression" protocol)

**Why it matters.** Once you've seen the picture, you can't return to the purer stage of pure
auditory imagination. Protect this one chance.

**SOP.**
1. Close the door, phone off.
2. Read start to finish, uninterrupted.
3. Real-time pace (~1 minute per page).
4. Pencil in hand, used like a conductor's baton — mark, don't essay. 1–2 word codes max (e.g.
   "ew" = eerie wind).
5. Don't worry about catching everything on pass one; protect the pace of the story.

**Common mistake.** Reading the script after seeing storyboards/dailies — this ruins the virgin
impression permanently.

#### What to Listen For — the 4 Voices

1. **Explicit sounds** — capitalized/literal SFX in the script (production requirements, not
   creative ceilings).
2. **Environments** — scene headings (INT/EXT, time) and their subtext. E.g. "Night" +
   "Motionless" implies a *specific type of silence* that a later sound-break will contrast against.
3. **Clues to emotions** — adjectives/adverbs (abandoned, cold, luminous) that define the
   intended sonic ambiance and its counterpoint opportunities. Out-of-context words are strong
   contrast opportunities.
4. **Dramatic/physical transitions** — where the energy shifts (a door slams, silence breaks,
   weather turns).

**Action-verb sonification example:** "tiptoes" → dainty tap; "lunges" → explosive, growing
closer; "spastically flap" → arrhythmic whoosh. Track a character's verb/adverb temperament
(e.g. hyena-hoot vs. bear-growl) and sustain that sonic signature across their arc.

#### Stage 2 — Grouping the Voices

Categorize into: **Character voice** (breathing, vocal quality, movement), **Object voice** (a
prop's sonic personality — can carry "double intent," e.g. a chain read as both threat and
protection), **Environment voice** (the ambient bed/"silence"), **Narrator voice** (internal
monologue/omniscient sound).

#### Stage 3 — Drawing Visual Maps

Plot: X = time (story progression), Y = intensity/presence/energy, Z (color/shape) = emotional
quality or character. Purpose: reveal architectural holes and clashes before the edit locks.

#### Stage 4 — Sound Map Draft 1

Combine script analysis + visual maps into potential sounds, emotional goals, and spatial
requirements aligned to script pages. Next: director meeting to align vision.

#### Stage 5 — Consult Shoot & Edit

- **Shoot** — flag production-sound feasibility issues early (e.g. "this location can't give clean
  dialogue — plan for ADR").
- **Edit** — ensure the picture editor leaves "air"/handles for sound transitions (J-cuts, L-cuts).

#### Stage 6 — Sound Map Draft 2 (post picture lock)

Now the locked visual reality constrains and inspires sound. Define sources:
- **Voice sources** — ADR casting, processing (pitch, reverb).
- **FX sources** — hard FX vs. Foley vs. ambience.
- **Music coordination** — spotting session with composer; watch for FX/music frequency
  masking.

#### Stage 7 — Sound Map Draft 3 (pre-mix)

Final blueprint: specific levels, panning, processing notes, exhibition format considerations
(theater / TV / web).

#### Full 18-Step Master Workflow

1. First script reading → 2. What to Listen For (4 Voices) → 3. Grouping the Voices → 4. Drawing
Visual Maps → 5. Director meeting → 6. Sound Map Draft 1 → 7. Consulting before/during shoot
→ 8. Accompanying picture edit → 9. Analyzing final picture edit → 10. Sound Map Draft 2 → 11.
Defining voice sources/mods → 12. Defining SFX & ambience sources → 13. Coordinating with
music score → 14. Experimentation/open options → 15. Exhibition considerations → 16. Sound
Map Draft 3 → 17. Pre-mix decisions → 18. Final mix & print master.

**SOP.** Never proceed to Foley/SFX spotting without a completed Draft 2.

### 8.5 Psychoacoustics & Perception

#### Listening Modes (Pierre Schaeffer)

- **Reduced** — the sound's own qualities (timbre/texture), divorced from source or meaning.
  Use for abstract sound design, musicalizing FX.
- **Causal** — identifying the source (a door slam). Use for realistic scene-building.
- **Semantic** — decoding meaning/code (language, alarms). Use for narrative cueing.
- **Referential** — associating the sound with memory/emotion. Use for emotional storytelling.

#### Gestalt Principles

- **Figure and Ground** — the focal sound (Figure) vs. background (Ground); the ear can only
  focus on one Figure at a time. Design rule: use Ground to set context, don't compete with it.
- **Proximity** — sounds close in time read as one event. Design rule: tighten FX hits into a
  single "impact" rather than a scatter.
- **Similarity** — similar timbre/pitch gets grouped. Design rule: reuse a timbre as a leitmotif
  across a character's different objects/actions.
- **Common Fate** — sounds moving together (in pitch/pan/time) read as one object. Design
  rule: shared pan automation binds a group into a single perceived object.
- **Closure** — the brain fills in missing information ("principle of least effort"). Design rule: you
  don't always need the full sound if context implies the rest.

#### Entrainment

**Definition.** Synchronization of internal rhythms (heartbeat, brainwaves) to an external
rhythmic stimulus — the physiological mechanism behind sound-driven emotion.

**Workflow.** Identify target emotional state (e.g. anxiety) → determine its physiological rhythm
(e.g. elevated, irregular ~120bpm) → design a stimulus slightly faster than the audience's
current state → the audience's internal rhythm entrains (speeds up) to match, producing the
felt emotion.

#### Masking

- **Frequency masking** — a loud low sound covers a quiet low sound.
- **Temporal masking** — a loud sound masks a quiet one just before (backward) or after
  (forward) it.
- **Best practice** — use masking intentionally (hide edits, build "mud" for tension); avoid it
  unintentionally on dialogue.

### 8.6 Narrative & Emotional Audio

#### Auditory Hierarchy

Standard order: **Dialogue > Sound Effects > Music > Ambience.** Deliberately violating this
hierarchy (e.g. a heartbeat rising over dialogue) creates **nonliteral sound** — a signal the film
has shifted into subjective reality.

#### Point of Audition

- **Objective/audience perspective** — sound is outside the character (3rd person); the
  audience observes.
- **Subjective/character experience** — sound is inside the character's head (1st person);
  internal sounds (breathing, heartbeat, tinnitus) signal the switch. The audience *feels* rather
  than observes.

#### Primary vs. Secondary Emotion

- **Primary** — what the character feels (fear).
- **Secondary** — what the *audience* feels (relief, pity, schadenfreude).
- **Design strategy** — a deliberate gap between the two (e.g. a character's genuine terror
  scored with ridiculous Foley/music) can produce comedy or complexity.

#### The Earthquake Effect (tension-building structure)

1. **Silence/normalcy** — the baseline.
2. **Foreshock** — small, anomalous sounds ("the drop of water").
3. **Main shock** — the crescendo; maximum frequency range and amplitude.
4. **Aftershock** — lingering resonance; emotional processing space.

### 8.7 Element-Specific Notes

**Music.** Emotional signifier — can tell the audience how to feel, including in contradiction to
the image (irony/complexity). See §6.8 for the empathetic/anempathetic split. Tonal center/drone
can unify scenes; shifting it signals a modal/perceptual shift. Silence itself functions as music — it
is not absence, it is *tension before the note*, and needs a sonic "frame" to read as intentional.

**Voice.** Prosody (the melody of speech — intonation, rhythm, stress) often carries more
emotional truth than the literal words. Design for *feeling* over *meaning*. Track a voice's unique
acoustic signature (breathiness, harshness, resonance) as a character trait.

**Foley/SFX.** Cartoon sound is exaggerated/symbolic, tapping a "collective unconscious" of
sound expectation. Musique concrète treats real-world sound as musical material. Inventing a
sound object with no real-world reference (e.g. a lightsaber, built from a projector hum + TV
interference) works precisely *because* the brain has nothing to dispute it against.

**Space.**
- **Hi-Fi environment** — high signal-to-noise; clear, expansive (associate with nature,
  wealth, calm).
- **Lo-Fi environment** — low signal-to-noise; cluttered, masking, dense (associate with urban,
  poverty, tension).
- **Distance cue** — inverse-square amplitude drop + faster high-frequency absorption than
  low. To sound far: roll off highs, add reverb. To sound close: boost presence (highs), keep dry.

### 8.8 Decision Tree: General Sound Design Problem-Solving

1. Is the source visible? → **Yes**: on-screen or off-screen?
   - On-screen → match spatial cues to visual position.
   - Off-screen → use reverb/panning to imply space beyond frame.
2. Is the source not visible? → Diegetic or non-diegetic?
   - Diegetic (in-story-world source, e.g. radio/TV) → treat as a real in-world sound source.
   - Non-diegetic (narrator/score/flashback voice) → treat as authorial commentary.
3. What's the emotional goal?
   - Realism → causal listening, hard FX.
   - Tension → masking, Lo-Fi, dissonance.
   - Euphoria → Hi-Fi, consonance, entrainment to a positive rhythm.
   - Subjectivity → internal sounds, filtered "reality."

### 8.9 SOP & Checklist Summary

**Script analysis SOP.** Read (one sitting, real-time pace) → mark explicit sounds (CAPS) →
underline emotional adjectives/adverbs → map the "silence" of environments → track recurring
objects/characters (potential leitmotifs) → group into voices → sketch the visual map.

**Final mix QA checklist.**
- [ ] Dialogue clarity — every word intelligible (check 1–4kHz masking)?
- [ ] Spatial consistency — does reverb match the visual space?
- [ ] Dynamic range — quietest sounds audible, loudest not distorted?
- [ ] Emotional arc — does the mix reflect Sound Map Draft 3?
- [ ] Entrainment check — does edit/music/FX rhythm match intended pacing?
- [ ] Silence check — is silence "dead air" or a deliberate dramatic pause?
- [ ] Transition smoothness — are cuts masked, or jarring on purpose?

**Common mistakes.**
1. "Everything louder" — competing on volume instead of carving frequency space.
2. "Wall of sound" — no figure/ground distinction; mute tracks to relocate the focus.
3. "Realism trap" — chasing physical accuracy instead of story/emotional truth.
4. "Silence vacuum" — cutting all sound leaves a digital "hole"; use room tone or a low drone to
   frame true silence.
5. Designing sound only after the edit locks, instead of using the Sound Map to *influence* the
   edit.

**Troubleshooting.**

| Problem | Root cause | Fix |
|---|---|---|
| Dialogue buried under FX | Frequency masking, Lo-Fi environment | Sidechain compression or notch EQ on FX around the vocal band |
| Scene feels flat | No Gestalt "figure" | Boost presence of the key narrative sound |
| Audience isn't scared | No entrainment/no contrast | Add subsonic rumble (entrainment) or a sudden high stinger (contrast) |
| Sound feels "cheesy" | Cartoon-sound logic in a serious context | Layer in realistic texture (musique concrète) |
| Transition is jarring | No common-fate/bridging element | Use a J-cut/L-cut or a shared timbre to bridge |

---

## 9. Merged Glossary

Where two sources define overlapping concepts (e.g. anempathetic music, synchresis), the
definitions are merged here rather than duplicated.

**Acousmêtre** — a character heard but not seen; a sonic "phantom" whose withheld visual
source grants imagined omnipotence. Power drops on visual reveal (de-acousmatization). *(§6.4)*

**Added Value** — the expressive/informative value a sound lends an image such that the mind
credits the image, not the sound, with that value. *(§6.2)*

**Anempathetic Music** — music that proceeds with conspicuous indifference to on-screen
drama, throwing the scene's emotion into relief rather than mirroring it. *(§6.8, §8.7)*

**Audiovisual Contract** — the premise that no natural harmony pre-exists between sound and
image; every pairing is a deliberate, renegotiable bond forged by the filmmaker. *(§6.9)*

**Audio-Vision** — the synergistic (not additive) perceptual mode in which sound and image
mutually transform each other. *(§6.1)*

**Auditory Hierarchy** — the story-driven order of mix priority, typically Dialogue > SFX > Music
> Ambience; deliberately breaking it signals subjective/nonliteral sound. *(§8.6)*

**Auditory Scene Analysis (ASA)** — how the brain segregates concurrent sound into distinct
perceptual streams (via harmonicity, continuity, momentum, monotonicity). *(§7.1)*

**Behavior (vs. Event)** — a continuous, state-driven sound (engine RPM, wind) that must be
generated procedurally, as opposed to a fixed one-shot Event that can be sampled. *(§7.6)*

**Causal Listening** — listening mode focused on identifying a sound's source. *(§8.5, after
Schaeffer)*

**Closure (Gestalt)** — the brain fills in perceptually missing information; you don't always need
to render the complete sound if context implies the rest. *(§8.5)*

**Common Fate (Gestalt)** — sounds moving together in time/pitch/pan are grouped as one
object. *(§8.5)*

**De-acousmatization** — the moment an Acousmêtre's physical source is revealed, collapsing
its imagined omnipotence. *(§6.4)*

**Empathetic Music** — music that mirrors/validates the on-screen emotion. *(§6.8, §8.7)*

**Entrainment** — synchronization of internal physiological rhythms (heartbeat, brainwaves) to
an external rhythmic stimulus; the physiological driver of music/sound-induced emotion. *(§8.5)*

**Figure and Ground (Gestalt)** — the focal sound (Figure) versus the contextual background
(Ground); only one Figure can be attended to at a time. *(§8.5)*

**Masking** — one sound obscuring another via frequency overlap (frequency masking) or
temporal proximity (forward/backward temporal masking). *(§8.5, §7.1)*

**Point of Audition** — whether the sound perspective is objective (outside the character,
3rd-person) or subjective (inside the character's head, 1st-person, via internal sounds). *(§8.6)*

**Procedural Audio** — sound generated from first principles as real-time code/process, rather
than static playback data. *(§7.2)*

**Reduced Listening** — attending to a sound's own timbral/textural qualities, independent of its
source or meaning. *(Schaeffer, cited in both §6.10 and §8.5)*

**Rendered Sound** — sound reassociated to feel more real/impactful than the literal recording,
built by layering transient + body + low-end weight from non-literal sources. *(§6.6; overlaps
with §7 for *how* to build it)*

**Semantic Listening** — listening mode focused on decoding coded/linguistic meaning (speech,
alarms). *(§8.5)*

**Similarity (Gestalt)** — sounds sharing timbre/pitch are perceptually grouped; useful for
leitmotif work. *(§8.5)*

**Sound en Creux** — metaphoric sound choice that opens a perceptual gap the audience's mind
must actively resolve, adding dimensional depth. *(§6.7)*

**Sound Map** — the chronological, score-like visual document tracking a soundtrack's
development across a whole project, built across three drafts. *(§8.4)*

**Synchresis** — the instantaneous, logic-free mental fusion of any sound and visual event
occurring at the same instant; the mechanism underlying Foley and effects work. *(§6.3)*

**Verbocentrism / Vococentrism** — the structural centering of film sound on voice and verbal
intelligibility, with all else as accompaniment. *(§6.5)*

**Virgin Impression** — the unrepeatable first read of a script before any visual bias sets in;
protected via the uninterrupted First Script Reading protocol. *(§8.4)*

---

## 10. Combined Master Checklist & Troubleshooting Index

### Combined Master Checklist (run before final delivery)

**Story & Concept**
- [ ] Does every major sound choice trace back to a story/character/emotion reason, not just a
  technical default?
- [ ] Has the Sound Map (or equivalent plan) been referenced, not just improvised scene-by-scene?

**Perceptual/Theory Layer**
- [ ] Tested audio-blind and picture-silent independently — does the fused result add
  dimensionality, or is it flat/redundant?
- [ ] Any Acousmêtre reveal timed for narrative payoff, not arbitrarily?
- [ ] Any anempathetic music choice deliberate (not an accidental mismatch)?

**Dialogue / Vococentrism**
- [ ] Dialogue intelligible on a small, center-heavy speaker?
- [ ] 2–5kHz vocal band protected from SFX/music masking?

**Effects / Foley**
- [ ] Weak-signature actions rendered (transient + body + low end), not left as thin literal
  recordings?
- [ ] Synchresis checked frame-accurate on key impacts?

**Music**
- [ ] Empathetic vs. anempathetic choice deliberate for each key emotional beat?
- [ ] Silence used as a framed dramatic tool, not a "vacuum" hole?

**Space / Mix**
- [ ] Distance cues consistent (far = HF roll-off + reverb; close = presence + dry)?
- [ ] Figure/ground clarity — only one Figure competing for attention at a time?
- [ ] Auditory hierarchy intact, or deliberately (not accidentally) broken for subjective moments?
- [ ] Transitions bridged (J/L-cuts, common fate) or jarring by intent only?

**Technical / Delivery**
- [ ] Dynamic range appropriate to delivery platform?
- [ ] Loudness/normalization target confirmed against current platform spec (verify — don't
  assume from memory)?
- [ ] For procedural/game audio: parameters orthogonal, no clicks at block boundaries, CPU
  budget sane?

### Master Troubleshooting Index

| Symptom | Section | Fix |
|---|---|---|
| Scene feels flat/inert | §6.1 — Audio-Vision | Introduce sound en creux (metaphoric distance) |
| Foley/FX sounds thin | §6.6 — Rendered Sound | Layer transient + body + low-end from non-literal sources |
| Character/villain not scary | §6.4 — Acousmêtre | Delay de-acousmatization; extend the unseen phase |
| Dialogue buried | §6.5 / §8.5 — Vococentrism / Masking | Sidechain duck or notch-EQ around 2–5kHz |
| No clear emotional focus | §8.5 — Gestalt Figure/Ground | Boost/isolate the one intended Figure; mute competitors to find it |
| Audience isn't scared/moved | §8.5 — Entrainment | Add rhythm slightly faster than resting state, or a sudden contrast stinger |
| Transition is jarring | §8.5 — Common Fate | Bridge with shared timbre or J/L-cut |
| Sound choice feels arbitrary | §6.9 — Audiovisual Contract | Re-negotiate for a pairing that's specific to this exact moment |
| Game/interactive sound too static or too expensive | §7.6 — Event vs. Behavior | Reclassify as Behavior and move to procedural synthesis |
| Synthesized sound feels "fake" | §7.3 — Physical Foundations | Reintroduce the reaction sound and non-linear material decay |
