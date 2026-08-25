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

# Read a value out of the env file without sourcing it (avoids executing
# anything and avoids leaking every var into this shell).
env_value() { grep -E "^$1=" "$ENV_FILE" | tail -1 | cut -d= -f2- | tr -d "\"'"; }

backend_port="$(env_value BACKEND_PORT)"; backend_port="${backend_port:-3001}"
app_origin="$(env_value FRONTEND_URL)"; app_origin="${app_origin:-http://127.0.0.1}"
# Strip scheme and any path to get the bare hostname for the Host header.
app_host="${app_origin#*://}"; app_host="${app_host%%/*}"

log "Smoke test: backend on loopback"
if ! curl -fsS --max-time 10 "http://127.0.0.1:${backend_port}/health"; then
  printf '\n'
  fail "Backend did not answer on 127.0.0.1:${backend_port}."
fi
printf '\n'

log "Smoke test: through host nginx (Host: ${app_host})"
# Once certbot is installed it answers :80 with a 301 to https, so a redirect
# is a pass too — curl is not followed here because the cert is only valid for
# the public name, which may not resolve back to the VPS from the VPS itself.
code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 \
  -H "Host: ${app_host}" http://127.0.0.1/api/health || echo 000)"
case "$code" in
  200)     log "nginx OK (200)" ;;
  301|302) log "nginx OK (${code} → https, certbot active)" ;;
  *)       fail "nginx returned ${code} for /api/health. Check: sudo nginx -t && sudo systemctl status nginx" ;;
esac

log "Deploy complete."
