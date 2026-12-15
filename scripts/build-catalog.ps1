# Build surveys/site/catalog.json from satellites + hub survey-by-site.json
$ErrorActionPreference = 'Stop'
$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
if (-not (Test-Path (Join-Path $root 'surveys'))) {
  throw "Cannot locate vault root above surveys (expected sibling folder)."
}
$surveys = Join-Path $root 'surveys'
$forms = Get-Content (Join-Path $surveys 'builder-network\satellites\forms.json') -Raw | ConvertFrom-Json
$spec = Get-Content (Join-Path $surveys 'builder-network\satellites\specialty-forms.json') -Raw | ConvertFrom-Json
$unblock = Get-Content (Join-Path $surveys 'builder-network\satellites\unblock-form.json') -Raw | ConvertFrom-Json
$facePath = Join-Path $root 'ihelpmaybe.github.io\survey-by-site.json'
$face = Get-Content $facePath -Raw | ConvertFrom-Json

$byId = @{}
foreach ($f in @($forms) + @($spec) + @($unblock)) {
  $byId[$f.id] = $f
}

function New-ItemRow {
  param(
    [string]$Id,
    [string]$Name,
    [string]$Desc,
    [Nullable[int]]$Rank = $null,
    [string]$Group = 'network'
  )
  if (-not $byId.ContainsKey($Id)) { throw "Missing form id: $Id" }
  $f = $byId[$Id]
  $row = [ordered]@{
    id    = $Id
    name  = $Name
    desc  = $Desc
    href  = [string]$f.published
    group = $Group
  }
  if ($null -ne $Rank) { $row.rank = [int]$Rank }
  return [pscustomobject]$row
}

$start = @(
  (New-ItemRow 'demand' 'Demand' 'Ideas worth building · the one tool you want · what you would look forward to paying for.' 1),
  (New-ItemRow 'talent' 'Talent' 'What you can prove · hours · deal shapes · who you would introduce.' 2)
)

$ordered = @(
  (New-ItemRow 'projects' 'Projects' 'Last user · pay · ONE unblock · triage' 3),
  (New-ItemRow 'content_media' 'Content / Media' 'ONE explainer · finish / rage-quit · film slate' 4),
  (New-ItemRow 'education' 'Education' 'ONE class outcome · show-up · take or teach' 5),
  (New-ItemRow 'onboarding_rails' 'Onboarding / Rails' 'First 24h · broken step · pay for guided fix' 6),
  (New-ItemRow 'safety_scams' 'Safety / Scams' 'Near-miss · ONE tool · pay · inverse' 7),
  (New-ItemRow 'defi_yield' 'DeFi / Yield' 'Last capital action · ONE pain · pay' 8),
  (New-ItemRow 'pulse_products' 'Pulse Products' 'Weekly open · abandon · pay for gap' 9),
  (New-ItemRow 'pump_tires' 'Pump.tires' 'Last open · ONE pain · pay for fix' 10),
  (New-ItemRow 'nfts_art' 'NFTs / Art' 'Last Pulse NFT action · ONE drop · intros' 11)
)

$lanes = @(
  (New-ItemRow 'unblock' 'Unblock' 'Stuck now — acute help door'),
  (New-ItemRow 'referral' 'Referral' 'Last share · ONE offer · ready to push'),
  (New-ItemRow 'data' 'Data' 'Last open · ONE gap · pay for the view'),
  (New-ItemRow 'creators_cam' 'Creators / Cam' '18+ tip rails · last tip · ONE rail change'),
  (New-ItemRow 'permission' 'Reach' 'Cohort / contact (feeds Demand)'),
  (New-ItemRow 'heartbeat' 'Heartbeat' 'Motion (feeds Demand)'),
  (New-ItemRow 'collab' 'Collaboration' 'People and skills you want to connect'),
  (New-ItemRow 'incentives' 'Incentives' 'Deal shapes · what you would build with resources'),
  (New-ItemRow 'problems' 'Problems' 'Recurring problem that could be a product'),
  (New-ItemRow 'skills_detail' 'Skills detail' 'Tools · languages · stacks'),
  (New-ItemRow 'balance_sheet' 'Balance sheet' 'Capital conditions (no amounts)'),
  (New-ItemRow 'hardware' 'Hardware' 'Devices — deposit vs pallet fantasy'),
  (New-ItemRow 'pulse_color' 'Pulse color' 'Lore / color preferences'),
  (New-ItemRow 'open' 'Open dump' 'Anything else that did not fit')
)

$faces = New-Object System.Collections.Generic.List[object]
foreach ($p in $face.sites.PSObject.Properties) {
  $slug = $p.Name
  $s = $p.Value
  $faces.Add([pscustomobject]@{
      id    = "face-$slug"
      slug  = $slug
      name  = [string]$s.label
      desc  = 'Feedback for this product face'
      href  = [string]$s.href
      group = 'face'
    })
}
$faceItems = $faces | Sort-Object name

$count = $start.Count + $ordered.Count + $lanes.Count + @($faceItems).Count
$catalog = [ordered]@{
  v         = 1
  updated   = (Get-Date).ToUniversalTime().ToString('yyyy-MM-dd')
  title     = 'All surveys'
  count     = $count
  sections  = @(
    [ordered]@{ id = 'start'; title = 'Start here'; note = 'Do these first.'; items = $start }
    [ordered]@{ id = 'ordered'; title = 'Keep going (in order)'; note = 'After Demand and Talent.'; items = $ordered }
    [ordered]@{ id = 'lanes'; title = 'More network lanes'; note = 'Optional — pick the lane that matches you.'; items = $lanes }
    [ordered]@{ id = 'faces'; title = 'Product face surveys'; note = 'Short feedback for each public tool.'; items = @($faceItems) }
  )
}

$out = Join-Path $surveys 'site\catalog.json'
$json = $catalog | ConvertTo-Json -Depth 8
[System.IO.File]::WriteAllText($out, $json + "`n", [System.Text.UTF8Encoding]::new($false))
Write-Host "Wrote $out ($count surveys)"
