# Rebuilds the Claude Project upload pack for Optimum Vision from the master skills in .claude/skills.
# Run again after you update any skill or the brand bible, then re-upload only the changed files to the Claude Project.
# Usage: powershell -ExecutionPolicy Bypass -File F:\video-editor\work\optimum_vision\build_project_pack.ps1

$root   = 'F:\video-editor'
$skills = Join-Path $root '.claude\skills'
$here   = Join-Path $root 'work\optimum_vision'
$out    = Join-Path $here 'project_skills'

if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory -Force $out | Out-Null

# order = the pipeline in 00_CREATIVE_OS.md ; refs: '*' all reference .md files, '' none, or a list of file names
$map = [ordered]@{
  '00_CREATIVE_OS.md'                                  = @{ file = (Join-Path $here '00_CREATIVE_OS.md') }
  '01_BRAND_optimum-vision-brand-bible.md'             = @{ file = (Join-Path $here 'OPTIMUM_VISION_BRAND_BIBLE.md') }
  # strategy and research
  '10_STRATEGY_unified-marketing-intelligence.md'      = @{ skill = 'unified-marketing-intelligence'; refs = '' }
  '11_STRATEGY_marketing-strategy.md'                  = @{ skill = 'marketing-strategy'; refs = '*' }
  '12_STRATEGY_marketing-council.md'                   = @{ skill = 'marketing-council'; refs = '*' }
  '13_RESEARCH_customer-research.md'                   = @{ skill = 'customer-research'; refs = '*' }
  # ideas, hooks, story
  '20_IDEAS_out-of-box-concept-engine.md'              = @{ skill = 'out-of-box-concept-engine'; refs = '' }
  '30_HOOKS_viral-hooks.md'                            = @{ skill = 'cs-viral-hooks'; refs = '' }
  '40_STORY_world-class-scriptwriting.md'              = @{ skill = 'world-class-scriptwriting'; refs = '' }
  '41_STORY_video-editing-story-pacing.md'             = @{ skill = 'video-editing'; refs = '' }
  # anti-slop, psychology, copy, marketing channels
  '50_ANTI-SLOP_copy-deslop.md'                        = @{ skill = 'copy-deslop'; refs = '' }
  '60_PSYCHOLOGY_marketing-psychology.md'              = @{ skill = 'marketing-psychology'; refs = '' }
  '61_COPY_world-class-brand-copywriter.md'            = @{ skill = 'world-class-brand-copywriter'; refs = '' }
  '62_COPY_copywriting-web-pages.md'                   = @{ skill = 'copywriting'; refs = '*' }
  '63_COPY_copy-editing.md'                            = @{ skill = 'copy-editing'; refs = '*' }
  '64_ADS_ad-creative.md'                              = @{ skill = 'ad-creative'; refs = @('hook-system.md','awareness-headlines.md','motion-video-ads.md') }
  '65_SOCIAL_social.md'                                = @{ skill = 'social'; refs = '' }
  '66_OFFERS_offers.md'                                = @{ skill = 'offers'; refs = '' }
  '67_MESSAGES_universal-communication-writer.md'      = @{ skill = 'universal-communication-writer'; refs = '' }
  '68_OUTREACH_cold-email.md'                          = @{ skill = 'cold-email'; refs = '' }
  # video production and editing
  '70_PRODUCTION_creative-production-intelligence.md'  = @{ skill = 'creative-production-intelligence'; refs = '' }
  '71_PRODUCTION_ai-cinematic-prompt-director.md'      = @{ skill = 'ai-cinematic-prompt-director'; refs = '' }
  '72_VIDEO_sound-design.md'                           = @{ skill = 'sound-design'; refs = '' }
  '73_VIDEO_cinematic-lighting.md'                     = @{ skill = 'cinematic-lighting'; refs = '*' }
  '74_VIDEO_cinematic-scene-director.md'               = @{ skill = 'cinematic-scene-director'; refs = '*' }
  '75_VIDEO_ai-filmmaking-workflow.md'                 = @{ skill = 'ai-filmmaking-workflow'; refs = '' }
  '76_VIDEO_ai-brand-reel-a2z-playbook.md'             = @{ skill = 'ai-brand-reel-a2z'; refs = '*' }
  '77_VIDEO_flow-shorts-film-director.md'              = @{ skill = 'flow-shorts-film-director'; refs = '' }
  '78_VIDEO_mkt-video-which-video-to-make.md'          = @{ skill = 'mkt-video'; refs = '*' }
  '80_DESIGN_master-creative-director.md'              = @{ skill = 'master-creative-director'; refs = '' }
}

foreach ($name in $map.Keys) {
  $e = $map[$name]
  $dest = Join-Path $out $name
  if ($e.file) { Copy-Item $e.file $dest; continue }
  $dir = Join-Path $skills $e.skill
  $text = Get-Content (Join-Path $dir 'SKILL.md') -Raw -Encoding UTF8
  $text = ($text -split "`n" | Where-Object { $_ -notmatch '^> \*\*Local install \(F:' }) -join "`n"
  $refDir = Join-Path $dir 'references'
  if ($e.refs -and (Test-Path $refDir)) {
    $files = if ($e.refs -eq '*') { Get-ChildItem $refDir -Filter *.md | Sort-Object Name } else { $e.refs | ForEach-Object { Get-Item (Join-Path $refDir $_) } }
    foreach ($f in $files) { $text += "`n`n---`n# Reference: $($f.Name)`n`n" + (Get-Content $f.FullName -Raw -Encoding UTF8) }
  }
  [IO.File]::WriteAllText($dest, $text, (New-Object Text.UTF8Encoding $false))
}


# 85: presentation skills bundle
$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("# 85_PRESENTATION - animated pitch decks and keynotes`n")
[void]$sb.AppendLine("> Skills from the user's Video Editing Studio. Use them to plan slide flow, motion and visuals; the user builds the deck in the studio (HTML keynote / PPTX).`n")
foreach ($s in 'animated-presentation','presentation','present','slidev') {
  $f = Join-Path $skills "$s\SKILL.md"
  if (-not (Test-Path $f)) { continue }
  [void]$sb.AppendLine("`n==================================================`n# SKILL: $s`n==================================================`n")
  [void]$sb.AppendLine((Get-Content $f -Raw -Encoding UTF8))
}
[IO.File]::WriteAllText((Join-Path $out '85_PRESENTATION_animated-decks.md'), $sb.ToString(), (New-Object Text.UTF8Encoding $false))

Get-ChildItem $out | Select-Object Name, @{n='KB';e={[math]::Round($_.Length/1KB)}} | Format-Table -AutoSize
