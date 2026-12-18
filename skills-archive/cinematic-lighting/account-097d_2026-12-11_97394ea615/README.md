# cinematic-lighting — Skill Architecture

A Claude Skill that turns scene or story intent into lighting analysis → design → physical validation → AI-video prompt → continuity → QC.

## Folder map

```
cinematic-lighting/
├── SKILL.md                         instruction layer: activation, modes, 16-level engine, LIGHT_SPEC, rules, QC
├── README.md                        this file (architecture; not loaded at runtime)
├── references/                      loaded on demand (progressive disclosure)
│   ├── source_matrix.md             D1 sources, evidence grades, reconciliation, disputes, outdated, AI extensions
│   ├── lighting_fundamentals.md     D2 ontology · physics core · D3 decision tree · D4 rule engine
│   ├── failure_modes.md             D5 detection → cause → correction, severity order
│   ├── ai_prompt_translation.md     D6 pipeline, slot order, gear→evidence table, video rules, style match
│   ├── light_quality.md             hard ↔ soft
│   ├── light_direction.md           geometry, upstage/downstage, catchlights
│   ├── contrast.md                  ratios in stops, surface map, dynamic range, exposure
│   ├── color_temperature.md         Kelvin + green/magenta, WB anchor, correct vs mix
│   ├── motivated_lighting.md        motivation audit, carrying, realism levels
│   ├── light_control.md             tools by the problem they solve
│   ├── natural_light.md             sun→shadow→color chain, day windows
│   ├── interior_lighting.md         9-step interior analysis, space presets
│   ├── exterior_lighting.md         environments, weather interaction
│   ├── night_lighting.md            night source library, construction
│   ├── practical_lighting.md        practical jobs and rules
│   ├── atmospheric_lighting.md      three-condition beam rule
│   ├── material_response.md         specular / diffuse / subsurface table
│   ├── cinematic_patterns.md        face patterns + scene techniques (Def→Purpose→Vars→Use→Fail→AI)
│   ├── genre_frameworks.md          genre priors, when to break them
│   └── continuity.md                lighting bible, deltas, screen vs world space
├── examples/
│   ├── scene_analysis_examples.md   ANALYSIS & PLAN outputs
│   ├── prompt_examples.md           PROMPT & SEQUENCE outputs, variants, anti-examples
│   └── lighting_rebuild_examples.md CRITIQUE & REBUILD outputs
└── tests/
    └── test_suite.md                D10: 24 hard cases (input → reasoning → output → failure)
```

## Design decisions

1. **Thin instruction layer, deep modules.** `SKILL.md` holds only what must be in context on every trigger: the engine, the spec format, the rules, and the routing table. Domain knowledge lives in references that load per task, so a golden-hour prompt never loads the night library.
2. **The LIGHT_SPEC is the backbone.** Every mode produces or consumes the same working object. Analysis, plans, prompts, critique, and continuity stay consistent, and another agent can hand off mid-task.
3. **Two languages, one decision.** Plans use crew language (gear, stops). Prompts use evidence language (where light lands, what is dark). `ai_prompt_translation.md §4` is the bridge.
4. **Provenance is explicit.** Tags ([L], [BB], [R], [M], [A], [AVB], [ASC], [S], [X]) keep book-derived principles, physics conventions, and AI heuristics separate. Summaries are marked as summaries.
5. **Disagreements become context rules.** Nothing is averaged away (`source_matrix.md §6`).
6. **Failure-first validation.** The same catalogue powers the self-check, CRITIQUE mode, and the tests.

## Runtime flow

1. Trigger.
2. Pick the mode.
3. Load `ai_prompt_translation.md` plus the scene-type module(s).
4. Run the engine L1–L16.
5. Validate with `failure_modes.md`.
6. Produce the mode's deliverable format.
7. Run the QC checklist.

## Extending

Add a new environment or genre as its own reference file and add one line to the routing list in `SKILL.md`. Add new model quirks to `ai_prompt_translation.md §9`, marked as heuristics.

## Known limits

- Landau (preview), Malkiewicz and Alton (Bookey summaries), and the ASC Manual (TOC only) were partial.
- *Reflections* was recovered by OCR.
- Mascelli was not supplied.

See `references/source_matrix.md §9`.

## Final quality audit (performed before release)

**Technical**
- Physics core (inverse square, apparent size, reflection law, filtration, stops, sun geometry, scattering) is stated once and reused.
- Sun chain, shadow/catchlight agreement, color-by-source, and exposure feasibility are enforced by engine L13 and the failure checklist.
- **Pass.**

**Cinematic**
- Every level ties back to L1 intent.
- Contrast is specified by purpose (ratio table, Burum's dark-proportion rule).
- Separation follows a hierarchy that puts motivated edge light last.
- Atmosphere requires justification (the three-condition beam rule).
- **Pass.**

**AI**
- `SKILL.md` is ~145 lines of operational instructions.
- Modules load on demand.
- Prompt rules forbid adjective stacks and gear jargon.
- Video stability and motivated change are required.
- Multi-shot constants are repeated verbatim.
- 24 test cases with explicit failure conditions.
- **Pass.** Recommend a live run on the tests against your target model (Veo/Flow) to tune §9 heuristics.

**Research**
- All claims carry provenance tags.
- Summaries are marked as summaries.
- Disagreements are preserved as nine contextual rules (D1–D9).
- Outdated techniques are listed.
- AI extensions are separated ([X]).
- No page numbers or quotations are fabricated. Short phrases attributed to *Reflections* speakers come from OCR of legible passages.
- **Pass, with stated gaps.**

**Skill engineering**
- Valid frontmatter.
- Activation conditions and modes are explicit.
- Routing table in place.
- A handoff object (LIGHT_SPEC) is defined.
- **Pass.**
