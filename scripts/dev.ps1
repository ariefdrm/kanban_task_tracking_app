#requires -Version 7.0
<#
.SYNOPSIS
  One-command dev stack for Windows. Mirrors scripts/dev.sh.

.DESCRIPTION
  Auto-detects docker or podman, ensures .env.development exists (copies
  from .env.dev on first run and generates a random JWT_SECRET), then
  dispatches to `<engine> compose --env-file .env.development -f compose.dev.yml <cmd>`.

.PARAMETER Command
  Subcommand to run. One of:
    up | down | logs | ps | reset | shell | migrate | seed | build | setup | help

.PARAMETER Rest
  Extra args passed straight through to the underlying compose subcommand.
  Examples:
    scripts\dev.ps1 up -d
    scripts\dev.ps1 up --build
    scripts\dev.ps1 down --volumes
    scripts\dev.ps1 logs backend
    scripts\dev.ps1 shell postgres

.EXAMPLE
  scripts\dev.ps1                    # foreground `up`
  scripts\dev.ps1 up -d              # detached
  scripts\dev.ps1 reset              # nuke DB volume + fresh start
  scripts\dev.ps1 migrate --name add_field   # prisma migrate dev inside backend

.NOTES
  Environment overrides:
    $env:DEV_ENGINE   = 'docker' | 'podman'   (force a specific engine)
    $env:DEV_ENV_FILE = path                  (default .env.development)
#>

[CmdletBinding()]
param(
  [Parameter(Position = 0)]
  [string]$Command = 'up',

  [Parameter(Position = 1, ValueFromRemainingArguments = $true)]
  [string[]]$Rest = @()
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

$EnvFile     = if ($env:DEV_ENV_FILE) { $env:DEV_ENV_FILE } else { '.env.development' }
$Template    = '.env.dev'
$ComposeFile = 'compose.dev.yml'

# ── Engine detection ─────────────────────────────────────────────────────────
function Get-DevEngine {
  if ($env:DEV_ENGINE) { return $env:DEV_ENGINE }

  if (Get-Command docker -ErrorAction SilentlyContinue) {
    try {
      $null = & docker compose version 2>&1
      if ($LASTEXITCODE -eq 0) { return 'docker' }
    } catch {}
  }
  if (Get-Command podman -ErrorAction SilentlyContinue) {
    try {
      $null = & podman compose version 2>&1
      if ($LASTEXITCODE -eq 0) { return 'podman' }
    } catch {}
  }
  return $null
}

$Engine = Get-DevEngine
if (-not $Engine) {
  Write-Error "[dev] Neither 'docker compose' nor 'podman compose' is available on PATH. Install one, or set `$env:DEV_ENGINE."
}

# ── First-run env bootstrap ──────────────────────────────────────────────────
function New-RandomHex([int]$bytes) {
  $buf = New-Object byte[] $bytes
  [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($buf)
  ($buf | ForEach-Object { $_.ToString('x2') }) -join ''
}

function Initialize-DevEnv {
  if (Test-Path $EnvFile) { return }
  if (-not (Test-Path $Template)) {
    Write-Error "[dev] Template $Template not found. Cannot bootstrap $EnvFile."
  }
  Copy-Item $Template $EnvFile
  Write-Host "[dev] Created $EnvFile from $Template" -ForegroundColor Green

  $content = Get-Content $EnvFile -Raw
  if ($content -match '(?m)^JWT_SECRET=dev_only_do_not_use_in_prod\s*$') {
    $newSecret = New-RandomHex 64
    $content = $content -replace '(?m)^JWT_SECRET=.*$', "JWT_SECRET=$newSecret"
    Set-Content -Path $EnvFile -Value $content -NoNewline -Encoding utf8NoBOM
    Write-Host "[dev] Generated random JWT_SECRET in $EnvFile" -ForegroundColor Green
  }
}

# ── Compose helper ───────────────────────────────────────────────────────────
function Invoke-Compose {
  param([string[]]$ComposeArgs)
  $full = @('compose', '--env-file', $EnvFile, '-f', $ComposeFile) + $ComposeArgs
  & $Engine @full
}

function Show-Usage {
  Get-Help $PSCommandPath -Detailed
}

# ── Dispatch ─────────────────────────────────────────────────────────────────
switch ($Command) {
  'up' {
    Initialize-DevEnv
    Write-Host "[dev] Using $Engine" -ForegroundColor Cyan
    Invoke-Compose (@('up') + $Rest)
  }
  'down' {
    Initialize-DevEnv
    Invoke-Compose (@('down') + $Rest)
  }
  'logs' {
    Initialize-DevEnv
    Invoke-Compose (@('logs', '-f') + $Rest)
  }
  'ps' {
    Initialize-DevEnv
    Invoke-Compose (@('ps') + $Rest)
  }
  'reset' {
    Initialize-DevEnv
    Write-Host "[dev] Removing stack and volumes..." -ForegroundColor Yellow
    Invoke-Compose @('down', '--volumes')
    Write-Host "[dev] Starting fresh..." -ForegroundColor Cyan
    Invoke-Compose @('up', '-d')
    Write-Host "[dev] Fresh stack running. Tail logs with: scripts\dev.ps1 logs" -ForegroundColor Green
  }
  'shell' {
    Initialize-DevEnv
    $svc = if ($Rest.Count -gt 0) { $Rest[0] } else { 'backend' }
    Invoke-Compose @('exec', $svc, 'sh')
  }
  'migrate' {
    Initialize-DevEnv
    Invoke-Compose (@('exec', 'backend', 'bunx', 'prisma', 'migrate', 'dev') + $Rest)
  }
  'seed' {
    Initialize-DevEnv
    Invoke-Compose @('exec', 'backend', 'bun', 'run', 'db:seed')
  }
  'build' {
    Initialize-DevEnv
    Invoke-Compose (@('build') + $Rest)
  }
  'setup' {
    Initialize-DevEnv
  }
  { $_ -in 'help', '-h', '--help' } {
    Show-Usage
  }
  default {
    Write-Host "[dev] Unknown command: $Command" -ForegroundColor Red
    Show-Usage
    exit 1
  }
}
