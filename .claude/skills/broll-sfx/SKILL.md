---
name: broll-sfx
description: B-roll and sound effects for beats in the beat map - web screen recordings and screenshots of real sites/tools/GitHub repos (Puppeteer), AI B-roll and background swaps (Higgsfield connector or prompts), and soft SFX on every graphic entry. Use when the storyboard calls for web_capture / ai_broll beats or the user asks for B-roll.
---

Project folder: F:\video-editor. Node workspace: `F:\video-editor\studio`.

# B-roll & SFX

## Web captures (real sites, tools, GitHub repos, logos)
```powershell
cd F:\video-editor\studio
node web_capture.mjs shot   https://example.com ..\work\<job>\broll\site.png --w 1920 --h 1080 [--full]
node web_capture.mjs record https://example.com ..\work\<job>\broll\site.mp4 --sec 6 --scroll
```
Only open URLs the user gave or the script clearly names. No logins, no personal data. For a quick look use the built-in browser pane.
Logos: prefer the brand's official press kit; keep them small and factual (no implied endorsement).

## AI B-roll / background replacement
- If a Higgsfield connector/plugin is enabled in the session, use it for B-roll clips and studio/office background swaps.
  It is **not connected yet**: the user adds it in Claude settings -> Connectors (higgsfield.ai). Generation costs credits: confirm before generating.
- Without it, write prompts with `ai-cinematic-prompt-director` + `cinematic-lighting`; the user generates them and the clips go in `work/<job>/broll/`.
- Match the grade: run B-roll through the job's `color_filter.txt` from `color-grade`.

## Placing B-roll
Trim each clip to its beat (`ffmpeg -ss 0 -t <len> -i clip -vf scale=1920:1080,fps=24000/1001 ...`) and replace/overlay the A-roll picture for that beat; the voice track stays.

## SFX
- Soft pop/click on graphic entries, whoosh on full-screen transitions, nothing on plain captions. Use `assets/sfx/` (synth pack from `sfx`) or royalty-free files the user owns.
- Ask `sound-design:sound-design` for levels/choices when unsure; store them in the preset `sfx` block.
