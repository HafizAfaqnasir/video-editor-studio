---
name: davinci-resolve
description: Optional route - hand the pipeline's cut and assets to DaVinci Resolve via its Python scripting API (import media, build a timeline from edl.json, render). Use only when the user explicitly wants Resolve instead of the FFmpeg pipeline.
---

Project folder: F:\video-editor (scripts, presets, work/, assets/ all live there).

# DaVinci Resolve (optional)

Status on this PC: **not installed**. Blockers: C: has ~1.6 GB free (Resolve needs ~4 GB+ on C:), and Intel UHD 620 is below Resolve's GPU requirement - expect slowness or crashes.

User steps (Claude can't do these - the download needs a registration form):
1. Free 10+ GB on C:.
2. Download DaVinci Resolve (free) from blackmagicdesign.com/products/davinciresolve and install.
3. In Resolve: Preferences -> System -> General -> "External scripting using" = Local.

Then Claude can script it:
```powershell
$env:RESOLVE_SCRIPT_API = "C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\Developer\Scripting"
$env:RESOLVE_SCRIPT_LIB = "C:\Program Files\Blackmagic Design\DaVinci Resolve\fusionscript.dll"
$env:PYTHONPATH = "$env:RESOLVE_SCRIPT_API\Modules"
```
```python
import DaVinciResolveScript as dvr
resolve = dvr.scriptapp("Resolve")   # Resolve must be open
pm = resolve.GetProjectManager(); proj = pm.CreateProject("job")
mp = proj.GetMediaPool(); clips = mp.ImportMedia([r"F:\video-editor\work\job\cut.mov"])
mp.CreateTimelineFromClips("job", clips)
```
Note: in the free version, external scripting may be limited to Resolve's own console (Workspace -> Console); full external control may need Resolve Studio. Test `scriptapp` returns non-None before promising control.
