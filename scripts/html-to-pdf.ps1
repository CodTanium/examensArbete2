<#
  html-to-pdf.ps1 - print an HTML file to PDF with headless Microsoft Edge (no extra packages).
  Usage: .\scripts\html-to-pdf.ps1 work\teacher\projektbeskrivning.html   -> same name, .pdf, same folder
#>
param([Parameter(Mandatory)][string]$Html)
$edge = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") |
    Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { Write-Output "FAIL Edge not found"; exit 1 }
$src = (Resolve-Path $Html -ErrorAction Stop).Path
$out = [IO.Path]::ChangeExtension($src, '.pdf')
& $edge --headless=new --disable-gpu --no-pdf-header-footer "--print-to-pdf=$out" ("file:///" + ($src -replace '\\', '/')) 2>$null | Out-Null
Start-Sleep -Seconds 2
if (Test-Path $out) { Write-Output "PASS $out ($((Get-Item $out).Length) bytes)" } else { Write-Output "FAIL no PDF written"; exit 1 }
