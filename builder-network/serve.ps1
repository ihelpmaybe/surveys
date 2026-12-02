# Local preview for Builder Network form. Does not touch Google Forms.
param([int]$Port = 8777)
$root = $PSScriptRoot
Set-Location $root
Write-Host "Builder Network local draft: http://127.0.0.1:$Port/"
Write-Host "Edit questions.json, refresh the page. Ctrl+C to stop."
python -m http.server $Port
