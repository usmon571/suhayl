# Installs the site on an always-on Windows PC and opens it to the internet (Tailscale).
# 1) Git, Node.js and Tailscale if missing  2) the site in %USERPROFILE%\suhayl  3) a task that starts it with Windows, without sign-in
# 4) an internet address through Tailscale Funnel on its own port, so an address already used on 443 (the bots) stays as it is.
# Safe to run again. Messages are plain ASCII: Windows PowerShell 5.1 misreads other letters in a file without BOM.
param([switch]$Admin, [string]$TaskUser = '', [string]$Node = '', [string]$Root = (Join-Path $env:USERPROFILE 'suhayl'))
$ErrorActionPreference = 'Continue'
$Repo = 'https://github.com/usmon571/suhayl.git'; $TaskName = 'Suhayl sayti'; $Port = 4180

function Ok($m)   { Write-Host "[ok] $m" -ForegroundColor Green }
function Warn($m) { Write-Host "[!] $m" -ForegroundColor Yellow }
function Stop-Setup($m) { Warn $m; Read-Host 'Enter - yopish' | Out-Null; exit 1 }
function Find-Exe($name, $paths) {
    foreach ($p in @((Get-Command $name -ErrorAction SilentlyContinue).Source) + $paths) { if ($p -and (Test-Path $p)) { return $p } }
}
function Test-Site {
    try { return (Invoke-WebRequest "http://127.0.0.1:$Port/articles.js" -UseBasicParsing -TimeoutSec 3).StatusCode -eq 200 } catch { return $false }
}

# ---- the part that needs administrator rights: only the scheduled task ----
if ($Admin) {
    try {
        $action = New-ScheduledTaskAction -Execute $Node -Argument 'server.js' -WorkingDirectory $Root
        $trigger = New-ScheduledTaskTrigger -AtStartup; $trigger.Delay = 'PT30S'
        # S4U: runs as the user before anyone signs in, no password is stored
        $who = New-ScheduledTaskPrincipal -UserId $TaskUser -LogonType S4U -RunLevel Limited
        $set = New-ScheduledTaskSettingsSet -ExecutionTimeLimit ([TimeSpan]::Zero) -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
            -StartWhenAvailable -MultipleInstances IgnoreNew -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1)
        Stop-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
        Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Principal $who -Settings $set -Force -ErrorAction Stop | Out-Null
        Start-ScheduledTask -TaskName $TaskName -ErrorAction Stop
        exit 0
    } catch { Warn $_.Exception.Message; Start-Sleep 8; exit 2 }
}

$gitPaths = @("$env:ProgramFiles\Git\cmd\git.exe"); $nodePaths = @("$env:ProgramFiles\nodejs\node.exe")
foreach ($x in @(@('git', 'Git.Git', $gitPaths), @('node', 'OpenJS.NodeJS.LTS', $nodePaths))) {
    if (Find-Exe $x[0] $x[2]) { continue }
    if ((Read-Host "$($x[0]) topilmadi. O'rnataymi? (y/n)") -notmatch '^[yYhH]') { Stop-Setup "$($x[0]) kerak." }
    winget install --id $x[1] -e --source winget
    if (-not (Find-Exe $x[0] $x[2])) { Stop-Setup "$($x[0]) o'rnatilmadi. Qo'lda o'rnatib, qayta ishga tushiring." }
}
$git = Find-Exe 'git' $gitPaths; $nodeExe = Find-Exe 'node' $nodePaths

if (Test-Path (Join-Path $Root '.git')) { & $git -C $Root pull --ff-only }
elseif (Test-Path $Root) { Stop-Setup "$Root papkasi bor, lekin sayt emas. Unga tegmadim." }
else { & $git clone $Repo $Root }
if ($LASTEXITCODE -ne 0 -or -not (Test-Path (Join-Path $Root 'server.js'))) { Stop-Setup 'Sayt fayllari yuklanmadi. Internetni tekshiring.' }
Ok "Sayt fayllari: $Root"

Write-Host 'Windows ruxsat so''raydi: sayt kompyuter yonganda o''zi ishga tushishi uchun.'
$file = Join-Path $Root 'setup-server.ps1'
$list = "-NoProfile -ExecutionPolicy Bypass -File `"$file`" -Admin -TaskUser `"$env:USERDOMAIN\$env:USERNAME`" -Node `"$nodeExe`" -Root `"$Root`""
try { $p = Start-Process powershell.exe -Verb RunAs -ArgumentList $list -Wait -PassThru -ErrorAction Stop } catch { Stop-Setup 'Ruxsat berilmadi.' }
if ($p.ExitCode -ne 0) { Stop-Setup 'Vazifa yaratilmadi.' }
for ($i = 0; $i -lt 20 -and -not (Test-Site); $i++) { Start-Sleep 1 }
if (-not (Test-Site)) { Stop-Setup "Sayt javob bermayapti (port $Port)." }
Ok "Sayt ishlayapti: http://localhost:$Port"

$tsPaths = @("$env:ProgramFiles\Tailscale\tailscale.exe")
if (-not (Find-Exe 'tailscale' $tsPaths)) {
    if ((Read-Host "Tailscale topilmadi (internet manzili uchun kerak). O'rnataymi? (y/n)") -notmatch '^[yYhH]') { Stop-Setup 'Sayt faqat shu kompyuterda ochiladi.' }
    winget install --id Tailscale.Tailscale -e --source winget
}
$ts = Find-Exe 'tailscale' $tsPaths
if (-not $ts) { Stop-Setup "Tailscale o'rnatilmadi. https://tailscale.com/download dan o'rnatib, qayta ishga tushiring." }
function Get-TsState { try { return ((& $ts status --json | Out-String) | ConvertFrom-Json).BackendState } catch { return '' } }
# The service needs a few seconds after installation or a restart
for ($i = 0; $i -lt 30 -and (Get-TsState) -notin 'Running', 'NeedsLogin', 'Stopped'; $i++) { Start-Sleep 1 }
if ((Get-TsState) -ne 'Running') {
    Write-Host 'Tailscale ga kiring: brauzer ochilmasa, pastdagi havolani oching.'
    & $ts up
    if ((Get-TsState) -ne 'Running') { Stop-Setup 'Tailscale ulanmadi. Kirib, qayta ishga tushiring.' }
}
# Stay connected when nobody is signed in to Windows
& $ts set --unattended=true
if ($LASTEXITCODE -ne 0) { Warn 'Tailscale: "Run unattended" yoqilmadi. Uni Tailscale menyusidan yoqing.' }
Ok 'Tailscale ulangan'
if ((Read-Host 'Kompyuter tokda turganda uxlamasinmi? Uxlasa, sayt ochilmaydi. (y/n)') -match '^[yYhH]') {
    powercfg /change standby-timeout-ac 0
    if ($LASTEXITCODE -eq 0) { Ok 'Uyqu rejimi ochirildi (tokda)' } else { Warn 'Uyqu rejimini Windows sozlamalaridan ochiring.' }
}
$used = (& $ts funnel status --json | Out-String)
# Funnel allows only 443, 8443 and 10000; 443 is never taken because the bots use it
$out = @(8443, 10000) | Where-Object { $used -match ":$_`"[\s\S]{0,160}127\.0\.0\.1:$Port\b" } | Select-Object -First 1
if (-not $out) { $out = @(8443, 10000) | Where-Object { $used -notmatch "`"$_`"|:$_`"" } | Select-Object -First 1 }
if (-not $out) { Stop-Setup 'Funnel portlari band (8443, 10000). Ularga tegmadim.' }
Write-Host 'Funnel yoqilmagan bo''lsa, havola chiqadi: uni ochib, ruxsat bering.'
Write-Host 'Sayt internetda hammaga ko''rinadi. Boshqa manzillar o''zgarmaydi.'
if ((Read-Host 'Internetga ochaymi? (y/n)') -match '^[yYhH]') {
    & $ts funnel --bg --yes "--https=$out" $Port
    if ($LASTEXITCODE -ne 0) { Stop-Setup 'Funnel yoqilmadi. Yuqoridagi xabarni o''qing.' }
    $name = ((& $ts status --json | Out-String) | ConvertFrom-Json).Self.DNSName.TrimEnd('.')
    Ok "Manzil: https://${name}:$out"
    Write-Host "Yopish uchun: tailscale funnel --https=$out off"
}
Read-Host 'Enter - yopish' | Out-Null
