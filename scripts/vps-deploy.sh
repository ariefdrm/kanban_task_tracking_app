#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# Deploy / redeploy TaskFlow on the VPS.
#
#   bash scripts/vps-deploy.sh              # deploy IMAGE_TAG from .env (latest)
#   bash scripts/vps-deploy.sh sha-a1b2c3d  # deploy/roll back to a specific build
#
# Pulls the prebuilt GHCR images, restarts the stack, waits for the backend
# health check, then reclaims disk from the superseded images.
#
# Prisma migrations are applied automatically by backend/entrypoint.sh
# (`bunx prisma migrate deploy`) when the backend container starts.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

repo_root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$repo_root"

COMPOSE_FILE=compose.prod.yml
ENV_FILE=.env

log()  { printf '\n\033[1;32m[deploy]\033[0m %s\n' "$*"; }
fail() { printf '\033[1;31m[deploy]\033[0m %s\n' "$*" >&2; exit 1; }

[ -f "$ENV_FILE" ]     || fail "$ENV_FILE not found. Run: cp .env.vps .env && nano .env"
[ -f "$COMPOSE_FILE" ] || fail "$COMPOSE_FILE not found (are you in the repo root?)"

# `if`, not `&&` — a bare AND-list whose grep finds nothing exits non-zero and
# would trip `set -e` on a perfectly valid .env.
if grep -q '<VPS_IP>' "$ENV_FILE"; then
  fail "$ENV_FILE still contains the <VPS_IP> placeholder — edit it first."
fi
if grep -q 'change_me' "$ENV_FILE"; then
  fail "$ENV_FILE still contains a change_me placeholder — set real secrets first."
fi

# An explicit tag argument wins over IMAGE_TAG in .env.
if [ $# -ge 1 ]; then
  export IMAGE_TAG="$1"
  log "Deploying pinned tag: $IMAGE_TAG"
fi

compose() { docker compose -f "$COMPOSE_FILE" --env-file "$ENV_FILE" "$@"; }

log "Pulling images from GHCR"
compose pull

log "Starting stack"
compose up -d --remove-orphans

log "Waiting for the backend to report healthy (up to 120s)"
deadline=$(( $(date +%s) + 120 ))
while :; do
  state="$(docker inspect -f '{{.State.Health.Status}}' taskflow_backend 2>/dev/null || echo missing)"
  case "$state" in
    healthy) log "Backend healthy"; break ;;
    unhealthy) compose logs --tail=60 backend; fail "Backend is unhealthy — see logs above." ;;
  esac
  if [ "$(date +%s)" -ge "$deadline" ]; then
    compose logs --tail=60 backend
    fail "Timed out waiting for the backend (last state: $state)."
  fi
  sleep 3
done

log "Reclaiming disk from superseded images"
docker image prune -f >/dev/null

log "Stack status"
compose ps

log "Smoke test through host nginx"
if curl -fsS --max-time 10 http://127.0.0.1/api/health; then
  printf '\n'
  log "Deploy complete."
else
  printf '\n'
  fail "nginx did not serve /api/health. Check: sudo nginx -t && sudo systemctl status nginx"
fi
