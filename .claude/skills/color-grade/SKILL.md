---
name: color-grade
description: Auto color grade the cut - generated 3D LUT look (autumn, teal_orange, moody, bw, clean) blended at LUT intensity, plus saturation/contrast. Use for color correction, LUTs or a "cinematic look".
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# Color grade

```powershell
F:\video-editor\.venv\Scripts\python.exe F:\video-editor\tools\color_grade.py --job <job>
```
- Writes `look.cube`, `color_filter.txt` (applied at render), `preview_before.png`, `preview_after.png`. Show the user both PNGs.
- Preset `color`: `look`, `lut_intensity` (0.8 = 80%), `saturation` (1.2 = 120), `contrast`, `brightness`.
- Custom LUT: copy any `.cube` file over `work/<job>/look.cube` after running (or add a new look function in `tools/color_grade.py`).
- This replaces the Premiere "adjustment layer + Lumetri" step: the grade is applied to the whole sequence in one pass.
