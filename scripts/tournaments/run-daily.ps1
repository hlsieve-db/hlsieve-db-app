$ErrorActionPreference = 'Stop'
$repo = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$logDirectory = Join-Path $repo '.cache\tournaments\daily\logs'
New-Item -ItemType Directory -Force -Path $logDirectory | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$log = Join-Path $logDirectory "$stamp.log"
Push-Location $repo
try {
  # Windows PowerShell treats redirected native stderr as a terminating error under Stop.
  $ErrorActionPreference = 'Continue'
  & npm run tournaments:daily -- --yesterday 2>&1 | ForEach-Object { $_.ToString() } | Tee-Object -FilePath $log -ErrorAction Stop
  exit $LASTEXITCODE
} finally { Pop-Location }
