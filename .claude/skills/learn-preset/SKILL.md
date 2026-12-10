---
name: learn-preset
description: Self-learning step - turn the user's review feedback and manual edits from this conversation into preset/skill changes so the next video comes out right on the first try. Use after a review, or when the user says "build everything into the preset" / "remember this style".
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Learn preset

1. Collect every change the user asked for in this conversation (tighter cuts, bigger captions, warmer grade, quieter music, ...) and what was actually changed in `work/<job>/` (compare `work/<job>/preset_used.json` with the current preset; check hand-edited `cut_words.json`, `look.cube`, `edl.json`).
2. Map each to a preset key (e.g. "cuts too jumpy" -> raise `rough_cut.max_gap_sec`; "captions small" -> `graphics.font_size_ratio`; "music loud" -> lower `music.volume_db`).
3. Show the user the list of preset changes (old -> new) and apply them to `presets/<preset>.json`. Append a dated line to its `notes` explaining why.
4. If a fix can't be expressed as a preset value, update the relevant script in `tools/` and the matching SKILL.md, and say so.
5. Never delete a preset; to try a new style, copy it to `presets/<new>.json`.
