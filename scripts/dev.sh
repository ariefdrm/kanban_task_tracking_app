#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# scripts/dev.sh — one-command dev stack for Linux/WSL/macOS.
#
# Auto-detects docker or podman, ensures .env.development exists (copies from
# .env.dev on first run and generates a random JWT_SECRET), then dispatches
# to `<engine> compose --env-file .env.development -f compose.dev.yml <cmd>`.
#
# Usage:
#   scripts/dev.sh [command] [extra args...]
#
# Commands:
#   up            Start the stack (foreground). Extra args pass through:
#                   scripts/dev.sh up -d           # detached
#                   scripts/dev.sh up --build      # force rebuild
#   down          Stop the stack.
#                   scripts/dev.sh down --volumes  # nuke DB volume too
#   logs [svc]    Tail logs (all services, or one).
#   ps            Show container status.
#   reset         down --volumes + up -d (fresh database).
#   shell [svc]   Open a shell inside a running container (default: backend).
#   migrate       Run `prisma migrate dev` inside the backend container.
#   seed          Run `bun run db:seed` inside the backend container.
#   build         Rebuild images without starting.
#   setup         Only run first-run bootstrap (create .env.development).
#   help          Show this help.
#
# Environment overrides:
#   DEV_ENGINE=docker|podman   Force a specific engine.
#   DEV_ENV_FILE=path          Use a different env file (default .env.development).
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root"

env_file="${DEV_ENV_FILE:-.env.development}"
template=".env.dev"
compose_file="compose.dev.yml"

# ── Engine detection ────────────────────────────────────────────────────────
detect_engine() {
  if [ -n "${DEV_ENGINE:-}" ]; then
    echo "$DEV_ENGINE"
    return
  fi
  if command -v docker >/dev/null 2>&1 && docker compose version >/dev/null 2>&1; then
    echo "docker"
    return
  fi
  if command -v podman >/dev/null 2>&1 && podman compose version >/dev/null 2>&1; then
    echo "podman"
    return
  fi
  echo ""
}

engine="$(detect_engine)"
if [ -z "$engine" ]; then
  echo "[dev] Neither 'docker compose' nor 'podman compose' is available on PATH." >&2
  echo "[dev] Install docker or podman, or set DEV_ENGINE=<engine>." >&2
  exit 1
fi

# ── First-run env bootstrap ────────────────────────────────────────────────
random_hex() {
  # $1 = number of bytes
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -hex "$1"
  else
    head -c "$1" /dev/urandom | od -An -tx1 | tr -d ' \n'
  fi
}

ensure_env() {
  if [ -f "$env_file" ]; then
    return
  fi
  if [ ! -f "$template" ]; then
    echo "[dev] Template $template not found. Cannot bootstrap $env_file." >&2
    exit 1
  fi
  cp "$template" "$env_file"
  echo "[dev] Created $env_file from $template"

  # Replace the dev JWT placeholder with a random value so tokens issued
  # locally aren't trivially forgeable if someone else runs the same repo.
  if grep -q "^JWT_SECRET=dev_only_do_not_use_in_prod$" "$env_file"; then
    local new
    new="$(random_hex 64)"
    sed -i.bak "s|^JWT_SECRET=.*|JWT_SECRET=${new}|" "$env_file"
    rm -f "${env_file}.bak"
    echo "[dev] Generated random JWT_SECRET in $env_file"
  fi
}

# ── Compose helper ─────────────────────────────────────────────────────────
compose() {
  "$engine" compose --env-file "$env_file" -f "$compose_file" "$@"
}

usage() {
  sed -n '2,/^# ────*$/p' "$0" | sed 's/^# \{0,1\}//'
}

# ── Dispatch ───────────────────────────────────────────────────────────────
cmd="${1:-up}"
[ $# -gt 0 ] && shift

case "$cmd" in
  up)
    ensure_env
    echo "[dev] Using $engine"
    compose up "$@"
    ;;
  down)
    ensure_env
    compose down "$@"
    ;;
  logs)
    ensure_env
    compose logs -f "$@"
    ;;
  ps)
    ensure_env
    compose ps "$@"
    ;;
  reset)
    ensure_env
    echo "[dev] Removing stack and volumes..."
    compose down --volumes
    echo "[dev] Starting fresh..."
    compose up -d
    echo "[dev] Fresh stack running. Tail logs with: scripts/dev.sh logs"
    ;;
  shell)
    ensure_env
    svc="${1:-backend}"
    compose exec "$svc" sh
    ;;
  migrate)
    ensure_env
    compose exec backend bunx prisma migrate dev "$@"
    ;;
  seed)
    ensure_env
    compose exec backend bun run db:seed
    ;;
  build)
    ensure_env
    compose build "$@"
    ;;
  setup)
    ensure_env
    ;;
  help|-h|--help)
    usage
    ;;
  *)
    echo "[dev] Unknown command: $cmd" >&2
    echo "" >&2
    usage >&2
    exit 1
    ;;
esac
