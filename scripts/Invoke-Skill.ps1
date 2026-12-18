<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-help-center-self-service-docs.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-help-center-self-service-docs'
)

$ErrorActionPreference = 'Stop'
$SkillId = '371'
$SkillSlug = 'sal-help-center-self-service-docs'
$RepoUrl = 'https://github.com/vbc-official/sal-help-center-self-service-docs.git'

$RequiredInputs = @(
    @{ Field = 'Top Ticket & Search Logs'; Detail = 'Top 30 repetitive support questions and failed Help Center search queries (zero-result searches).' },
    @{ Field = 'User Roles & Workflows'; Detail = 'Primary personas (Admins, End Users, Developers) and their core tasks.' },
    @{ Field = 'Product UI & Release Schedule'; Detail = 'Current screenshots/flows and upcoming UI changes requiring doc updates.' },
    @{ Field = 'Help Center Platform'; Detail = 'CMS capabilities (categories, tags, SEO slugs, feedback widgets, in-app widget).' }
)
$Checklist = @(
    'Help Center information architecture (5-7 categories, <= 3 levels deep).',
    'Standardized How-To and Troubleshooting article templates.',
    'Top 30 high-volume ticket-to-article backlog prioritized by deflection ROI.',
    'Monthly Help Center analytics review (Zero-result searches, helpfulness %, deflection rate).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structuring Searchable Help Centers That Deflect Repetitive Tickets'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
