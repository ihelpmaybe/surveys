# Mint starters/open/*.md from BACKLOG.md or TODO.md.
# Supports: `- [ ]` checkboxes and `N. **Title** — body` numbered lines.
# Idempotent. Skips KILL / PAUSED / [x] done.
param(
  [string]$RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path,
  [string]$SourceRel = "",
  [int]$MaxNew = 0
)

$RepoRoot = (Resolve-Path $RepoRoot).Path
if (-not $SourceRel) {
  foreach ($cand in @("BACKLOG.md", "TODO.md")) {
    if (Test-Path (Join-Path $RepoRoot $cand)) { $SourceRel = $cand; break }
  }
}
if (-not $SourceRel) { throw "no BACKLOG.md or TODO.md under $RepoRoot" }

$source = Join-Path $RepoRoot $SourceRel
$outDir = Join-Path $RepoRoot "starters\open"
$doneDir = Join-Path $RepoRoot "starters\_done"
New-Item -ItemType Directory -Force -Path $outDir, $doneDir | Out-Null

$existing = [System.Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
Get-ChildItem $outDir, $doneDir -Filter "ST-*.md" -File -EA SilentlyContinue | ForEach-Object {
  if ($_.BaseName -match '^(ST-[a-f0-9]+)') { [void]$existing.Add($matches[1]) }
}

function Get-Sev([string]$title, [string]$section) {
  if ($title -match '\*\*P0\*\*' -or $title -match '\bP0\b' -or $section -match 'P0') { return "P0" }
  if ($title -match '\*\*P1\*\*' -or $title -match '\bP1\b' -or $section -match 'P1') { return "P1" }
  if ($title -match '\*\*P2\*\*' -or $title -match '\bP2\b' -or $section -match 'P2') { return "P2" }
  if ($title -match '\*\*P3\*\*' -or $title -match '\bP3\b' -or $section -match 'P3') { return "P3" }
  if ($title -match '\*\*P4\*\*' -or $title -match '\bP4\b' -or $section -match 'P4') { return "P4" }
  return "P2"
}

function New-Starter([string]$title, [string]$sev, [string]$doneWhen) {
  $skipKeys = @('KILL', 'PAUSED', 'HANDED OFF', 'ASK FIRST', 'BLOCKED')
  foreach ($k in $skipKeys) {
    if ($title -match [regex]::Escape($k)) { return $false }
  }
  if ($title.Length -lt 8) { return $false }

  $hash = [BitConverter]::ToString(
    [Security.Cryptography.SHA256]::Create().ComputeHash(
      [Text.Encoding]::UTF8.GetBytes($title.ToLowerInvariant())
    )
  ).Replace("-", "").Substring(0, 10).ToLowerInvariant()
  $fid = "ST-$hash"
  if ($existing.Contains($fid)) { return $false }
  if (Get-ChildItem $doneDir -Filter "$fid-*.md" -EA SilentlyContinue) { return $false }

  $safe = ($title -replace '[^\w\-]+', '-').Trim('-')
  if ($safe.Length -gt 48) { $safe = $safe.Substring(0, 48).TrimEnd('-') }
  $path = Join-Path $outDir "$fid-$safe.md"
  if (Test-Path $path) { return $false }

  if (-not $doneWhen) { $doneWhen = "Ship an observable artifact named by the job line." }

  $body = @"
---
id: $fid
sev: $sev
lane: backlog
hours: 2-8
source: $SourceRel
---

# JOB
$title

# DONE WHEN
- $doneWhen
- Verifiable in this repo — not an essay-only finish.

# TOUCH
- Infer from the job line. Prefer existing paths named there.

# BANS
- No Cursor Origin
- No secrets / seeds / keys in commits
- No mainnet try-it nag
- No inventing a parallel app when a sibling already owns the surface
- One starter per turn — then move this file to ``starters/_done/``
"@
  Set-Content -LiteralPath $path -Value $body -Encoding UTF8
  [void]$existing.Add($fid)
  return $true
}

$n = 0
$section = ""
$em = [char]0x2014
$en = [char]0x2013
$numRx = "^\d+\.\s+\*\*(.+?)\*\*\s+[$em$en\-]\s*(.+)$"
Get-Content $source -Encoding UTF8 | ForEach-Object {
  $line = $_
  if ($line -match '^##\s+(.+)$') { $section = $matches[1]; return }
  if ($line -match '^- \[x\]') { return }

  $title = $null
  $doneWhen = $null

  if ($line -match '^- \[ \] (.+)$') {
    $title = $matches[1].Trim()
    if ($title -match 'done\s*=\s*(.+)$') { $doneWhen = $matches[1].Trim() }
  }
  elseif ($line -match $numRx) {
    $title = "$($matches[1].Trim()) $em $($matches[2].Trim())"
    $doneWhen = $matches[2].Trim()
  }
  elseif ($line -match '^\d+\.\s+\*\*(.+?)\*\*\s*$') {
    $title = $matches[1].Trim()
  }
  else { return }

  $sev = Get-Sev $title $section
  if (New-Starter $title $sev $doneWhen) {
    $n++
    if ($MaxNew -gt 0 -and $n -ge $MaxNew) { break }
  }
}

$open = (Get-ChildItem $outDir -Filter "*.md" -File).Count
$done = @(Get-ChildItem $doneDir -Filter "*.md" -File -EA SilentlyContinue).Count
Write-Output "repo=$(Split-Path $RepoRoot -Leaf) source=$SourceRel minted=$n open=$open done=$done"

