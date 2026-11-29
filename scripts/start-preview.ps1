$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$previewUrl = 'http://127.0.0.1:4173/'
$previewLogDir = Join-Path $projectRoot '.preview'

try {
  $existing = Invoke-WebRequest -Uri $previewUrl -UseBasicParsing -TimeoutSec 2
  if ($existing.StatusCode -eq 200 -and $existing.Content -match '<title>Bao Noodle House') {
    Write-Output "Preview already running: $previewUrl"
    exit 0
  }
} catch {}

if (Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue) {
  throw 'Port 4173 is in use by another service.'
}
if (-not (Test-Path -LiteralPath (Join-Path $projectRoot 'dist\index.html'))) {
  throw 'Run npm run build before starting the preview.'
}
New-Item -ItemType Directory -Force -Path $previewLogDir | Out-Null
$nodeExe = (Get-Command node -ErrorAction Stop).Source
$previewProcess = Start-Process -FilePath $nodeExe -ArgumentList @('scripts/serve.mjs') -WorkingDirectory $projectRoot -WindowStyle Hidden -RedirectStandardOutput (Join-Path $previewLogDir 'server.log') -RedirectStandardError (Join-Path $previewLogDir 'server-error.log') -PassThru
Set-Content -LiteralPath (Join-Path $previewLogDir 'server.pid') -Value $previewProcess.Id
for ($attempt = 0; $attempt -lt 20; $attempt++) {
  Start-Sleep -Milliseconds 250
  try {
    $response = Invoke-WebRequest -Uri $previewUrl -UseBasicParsing -TimeoutSec 2
    if ($response.StatusCode -eq 200 -and $response.Content -match '<title>Bao Noodle House') {
      Write-Output "Preview running: $previewUrl (PID $($previewProcess.Id))"
      exit 0
    }
  } catch {}
  if ($previewProcess.HasExited) { break }
}
throw "Preview failed to start. See $previewLogDir\server-error.log"
