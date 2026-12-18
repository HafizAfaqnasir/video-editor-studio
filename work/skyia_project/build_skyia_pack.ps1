# Builds the Claude Project upload pack for Skyia.
# Reuses the shared skill files from the Optimum Vision pack (rebuild those first if skills changed),
# then adds Skyia's own 00 / 01 files and the presentation bundle (85).
# Usage: powershell -ExecutionPolicy Bypass -File F:\video-editor\work\skyia_project\build_skyia_pack.ps1

$root   = 'F:\video-editor'
$skills = Join-Path $root '.claude\skills'
$here   = Join-Path $root 'work\skyia_project'
$shared = Join-Path $root 'work\optimum_vision\project_skills'
$out    = Join-Path $here 'project_files'

if (Test-Path $out) { Remove-Item $out -Recurse -Force }
New-Item -ItemType Directory -Force $out | Out-Null

# shared skill files (everything except Optimum's own 00 and 01)
Get-ChildItem $shared -Filter *.md | Where-Object { $_.Name -notmatch '^0[01]_' } | ForEach-Object { Copy-Item $_.FullName (Join-Path $out $_.Name) }

Copy-Item (Join-Path $here '00_CREATIVE_OS.md') (Join-Path $out '00_CREATIVE_OS.md')
Copy-Item (Join-Path $here 'SKYIA_BRAND_BIBLE.md') (Join-Path $out '01_BRAND_skyia-brand-bible.md')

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
