# Run this ONCE as Administrator:
#   Start menu -> type "PowerShell" -> right-click -> "Run as administrator", then paste:
#   powershell -ExecutionPolicy Bypass -File F:\video-editor\CLEANUP_run_as_admin.ps1
#
# Removes: Bright Data / Luminati proxyware (PixelSee) service + files,
#          the fake "Windows Service Task" (unsigned AppData\Local\Updates\WindowsService.exe),
#          and McAfee WebAdvisor (broken install, uninstaller missing).
# The fake task's files are already in F:\QUARANTINE_do_not_run.

$ErrorActionPreference = 'Continue'
Start-Transcript -Path 'F:\video-editor\cleanup_log.txt' -Force | Out-Null
$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
Write-Host "Running as Administrator: $admin"
if (-not $admin) { Write-Host "NOT ADMIN - right-click PowerShell -> Run as administrator" -ForegroundColor Red; Stop-Transcript; exit 1 }
$user = 'C:\Users\USER'

Write-Host "1) Stopping Luminati / Bright Data proxyware..." -ForegroundColor Cyan
Get-Process net_updater32, luminati-m-controller -ErrorAction SilentlyContinue | Stop-Process -Force
$svc = 'luminati_net_updater_win_pixelsee_app'
if (Get-Service $svc -ErrorAction SilentlyContinue) {
    Stop-Service $svc -Force -ErrorAction SilentlyContinue
    sc.exe delete $svc | Out-Null
    Write-Host "   service deleted"
}
Start-Sleep 2
Remove-Item "$user\PixelSee" -Recurse -Force -ErrorAction SilentlyContinue
Write-Host ("   PixelSee folder gone: " + -not (Test-Path "$user\PixelSee"))

Write-Host "2) Removing fake 'Windows Service Task'..." -ForegroundColor Cyan
Unregister-ScheduledTask -TaskName 'Windows Service Task' -Confirm:$false -ErrorAction SilentlyContinue
Write-Host ("   task gone: " + -not (Get-ScheduledTask -TaskName 'Windows Service Task' -ErrorAction SilentlyContinue))

Write-Host "3) Removing McAfee WebAdvisor (its uninstaller is missing)..." -ForegroundColor Cyan
Stop-Service 'McAfee WebAdvisor' -Force -ErrorAction SilentlyContinue
Get-Process servicehost, uihost -ErrorAction SilentlyContinue | Where-Object { $_.Path -like 'C:\Program Files\McAfee\*' } | Stop-Process -Force
sc.exe delete 'McAfee WebAdvisor' | Out-Null
Start-Sleep 2
Remove-Item 'C:\Program Files\McAfee\WebAdvisor' -Recurse -Force -ErrorAction SilentlyContinue
Get-ChildItem HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall, HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall -ErrorAction SilentlyContinue |
    Where-Object { (Get-ItemProperty $_.PSPath).DisplayName -eq 'WebAdvisor by McAfee' } | Remove-Item -Recurse -Force
Write-Host ("   McAfee folder gone: " + -not (Test-Path 'C:\Program Files\McAfee\WebAdvisor'))

Write-Host "4) Windows Defender full scan (takes a while, you can keep working)..." -ForegroundColor Cyan
Update-MpSignature -ErrorAction SilentlyContinue
Write-Host "CLEANUP STEPS DONE - full scan starting"
Stop-Transcript | Out-Null
Start-MpScan -ScanType FullScan
Get-MpThreatDetection | Select-Object InitialDetectionTime, ThreatID, Resources | Format-List | Out-File F:\video-editor\scan_result.txt
Write-Host "Done. Restart the laptop." -ForegroundColor Green
