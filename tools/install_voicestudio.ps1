# Silent per-user install of VoiceStudio on F: (run from a normal PowerShell). C: is almost full, so data, models and engines go to F: too.
$exe = "F:\video-editor\cache\installers\VoiceStudio-0.6.0-win-x64.exe"
$want = "72051699ef31298fcd46ec36555875c4612c3c8fd86c410234231374c9bb86ec"
if ((Get-FileHash $exe -Algorithm SHA256).Hash -ne $want) { Write-Error "Checksum does not match, not installing"; exit 1 }
$v = @{ OMNIVOICE_DATA_DIR = "F:\VoiceStudio\data"; OMNIVOICE_CACHE_DIR = "F:\VoiceStudio\models"; OMNIVOICE_ENGINES_DIR = "F:\VoiceStudio\engines"; OMNIVOICE_TORCH_VARIANT = "cpu" }  # cpu: a leftover nvcuda.dll makes the app think there is an NVIDIA GPU
foreach ($k in $v.Keys) { if ($k -like "*_DIR") { New-Item -ItemType Directory -Force $v[$k] | Out-Null }; [Environment]::SetEnvironmentVariable($k, $v[$k], "User") }
$p = Start-Process $exe -ArgumentList "/S", "/currentuser", "/D=F:\VoiceStudio\app" -Wait -PassThru
"installer exit code: $($p.ExitCode)"
Get-ChildItem "F:\VoiceStudio\app" -Filter *.exe | Select-Object Name, Length
"VOICESTUDIO-INSTALL-DONE"
