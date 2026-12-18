# Procedural Audio & DSP Library (Farnell)

Andy Farnell's procedural-audio methodology: sound as process rather than recording, the
Physical to Mathematical to Psychoacoustic pipeline, synthesis strategy, and event vs.
behavior classification.

Load this for game and interactive audio, any request to synthesize rather than source a
sound, or when audio must respond to unpredictable runtime input.

---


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

