---
name: openmontage
description: Run OpenMontage, the open-source agentic video production system (pipelines for explainers, product ads, talking-head, shorts, cinematic, reference-video remakes). Use only when the user names OpenMontage or asks for one of its pipelines; normal edits go to edit-video / make-video.
---
# OpenMontage (runs from the clone)
Engine: `F:\video-editor\repos\pdf-skills\OpenMontageInc_OpenMontage` (AGPL-3.0: fine for making videos; don't ship or host its code as your own product).
1. Dot-source `F:\video-editor\tools\f-drive-env.ps1`, then work with that folder as cwd.
2. Read its `AGENT_GUIDE.md`, pick the pipeline in `pipeline_defs/`, and follow its stage skills (`skills/`, `.agents/skills/`).
3. Python: `F:\video-editor\repos\pdf-skills\.venv\Scripts\python.exe` wherever it says `python`. Never install into the main `.venv`.
4. This laptop has no NVIDIA GPU: use stock, Remotion, HyperFrames and cloud tools, not the local GPU models.
5. Ask in chat before any paid API call, upload or publish. The user adds API keys to `.env` themselves.
6. Keep the project's human review stop; copy finals to `F:\video-editor\output`.
