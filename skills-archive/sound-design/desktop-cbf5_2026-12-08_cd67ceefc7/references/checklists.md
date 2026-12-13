# Master Checklists & Troubleshooting Index

Quality-control checklists and a symptom-to-cause troubleshooting index. Load before
finalizing a mix recommendation, or when diagnosing a specific complaint about a mix.

---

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
