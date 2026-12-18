# Bundles the Video Editing Studio's repo-based skills (.claude/skills) into a few category files (90-99)
# for the Optimum Vision Claude Project. Re-run after updating skills, then re-upload the changed bundle.
# Usage: powershell -ExecutionPolicy Bypass -File F:\video-editor\work\optimum_vision\build_studio_bundles.ps1

$root   = 'F:\video-editor'
$skills = Join-Path $root '.claude\skills'
$out    = Join-Path $root 'work\optimum_vision\project_skills'
New-Item -ItemType Directory -Force $out | Out-Null
Get-ChildItem $out -Filter '9*_STUDIO_*.md' | Remove-Item -Force

$note = @"
> **How to use this file in claude.ai:** these skills come from the user's local Video Editing Studio (F:\video-editor, run with Claude Code on their laptop:
> FFmpeg, WhisperX, Remotion, HyperFrames, Manim, Three.js, ComfyUI, Google Flow...). Claude in this project cannot run them.
> Use them to choose a style, plan the edit, write the storyboard/spec, the on-screen text, the prompts and the exact brief the user will run in the studio.
> Paths, npm/python commands and install notes inside are for that laptop only.

"@

$bundles = [ordered]@{
  '90_STUDIO_pipeline-edit-video.md' = @{
    title = 'Our edit pipeline: rough cut, audio, colour, captions, SFX, music, storyboard, motion graphics, export'
    skills = 'make-video','edit-video','rough-cut','audio-polish','brand-style','storyboard-plan','color-grade','graphics','motion-graphics','broll-sfx','sfx','background-music','export-master','learn-preset','beat-sync','davinci-resolve'
    extra = @( (Join-Path $root 'presets\styleguide.md') ) }
  '91_STUDIO_reel-animation-styles.md' = @{
    title = '20 five-second 9:16 reel animation styles (Remotion) - pick by name, e.g. map-route, paper-desk, stat-chart'
    skills = 'animate','map-route','headline','paper-desk','stat-chart','teardown','ink-wash','app-mockup','screen-zoom','timeline','kinetic-type','hologram','chat-thread','deep-time','ink-doodle','globe-arcs','terminal','pov-doodle','blue-grid','ui-cursor','split-screen' }
  '92_STUDIO_hyperframes-html-video.md' = @{
    title = 'HyperFrames (HTML -> video): launch films, explainers, captions, overlays, reverse any video, style sampling'
    skills = 'hyperframes','hyperframes-cli','hyperframes-registry','media-use','style-sampling','reverse-any-video','remotion-to-hyperframes','slideshow','brag','brag-slim' }
  '93_STUDIO_remotion-3d-code-film.md' = @{
    title = 'Remotion, React Three Fiber 3D, code-film styles (99 film looks), shot cards, pixel FX, Manim, kinetic typography'
    skills = 'remotion-video-agent','r3f-3d','lemo-opuscar','video-shotcraft','pixelfx','clawd-animation','manim','cth-animate','kinetograph','motion-director','motion-design','generative-media-director' }
  '94_STUDIO_explainer-styles-2d-3d.md' = @{
    title = 'Explainer formats: 2D space explainer, 3D low-poly cutaways, motion-graphics documentary, Vox collage, UI redline, anatomy, cinemagraph'
    skills = 'orbit-space-videos','3d-editing-style','engineering-failures-video','vox-collage-explainer','ui-redline-walkthrough','anatomy','cinemagraph','bp110-style-video-production','video-editing-skill' }
  '95_STUDIO_contentskills-reels.md' = @{
    title = 'ContentSkills vertical reels engine: themed reels, collage, AI generation, QC, repurpose, brand brief, post writing/grading'
    skills = 'cs-make-video','cs-collage','cs-generate','cs-quality-check','cs-repurpose','cs-brand-brief','cs-content-coach','cs-post-writer','cs-post-grader' }
  '96_STUDIO_broll-storyboard-screen-demo.md' = @{
    title = 'Free B-roll search, storyboard, motion-graphics picker, rough cut (mp-*), screen-recorded product demos (OpenScreen)'
    skills = 'mp-rough-cut','mp-b-roll','mp-motion-graphics','mp-storyboard','openscreen-demo','openscreen-capture','openscreen-motion','openscreen-effects','openscreen-sound','openscreen-review','openscreen-deliver' }
  '97_STUDIO_ai-characters-shorts-prompts.md' = @{
    title = 'AI characters and influencers, face-consistent character bank, shorts/clipping, OpenMontage, video prompt libraries, LinkedIn carousel'
    skills = 'one-face-character-bank','ai-influencer-director','ai-influencer-production-pipeline','opus-video-prompts','gta-clipper-skill','ai-clipping-operator','openmontage','linkedin-carousel','dlh-kids-rhymes-production','dlh-classroom-series' }
}

foreach ($name in $bundles.Keys) {
  $b = $bundles[$name]
  $sb = New-Object System.Text.StringBuilder
  [void]$sb.AppendLine("# $($name -replace '\.md$','') - $($b.title)`n")
  [void]$sb.AppendLine($note)
  [void]$sb.AppendLine('Contents: ' + ($b.skills -join ', ') + "`n")
  foreach ($s in $b.skills) {
    $f = Join-Path $skills "$s\SKILL.md"
    if (-not (Test-Path $f)) { Write-Warning "missing skill: $s"; continue }
    $text = Get-Content $f -Raw -Encoding UTF8
    [void]$sb.AppendLine("`n`n==================================================`n# SKILL: $s`n==================================================`n")
    [void]$sb.AppendLine($text)
  }
  foreach ($x in $b.extra) {
    if ($x -and (Test-Path $x)) {
      [void]$sb.AppendLine("`n`n==================================================`n# FILE: $(Split-Path $x -Leaf)`n==================================================`n")
      [void]$sb.AppendLine((Get-Content $x -Raw -Encoding UTF8))
    }
  }
  [IO.File]::WriteAllText((Join-Path $out $name), $sb.ToString(), (New-Object Text.UTF8Encoding $false))
}

Get-ChildItem $out -Filter '9*_STUDIO_*.md' | Select-Object Name, @{n='KB';e={[math]::Round($_.Length/1KB)}} | Format-Table -AutoSize
