#!/bin/sh
# Dev entrypoint — see backend/entrypoint.dev.sh for rationale.
set -e

need_install=0
if [ ! -d node_modules ] || [ ! -f node_modules/.install-marker ]; then
  need_install=1
elif [ bun.lock -nt node_modules/.install-marker ]; then
  need_install=1
fi

if [ "$need_install" = "1" ]; then
  echo "[entrypoint-dev] Installing frontend dependencies (bun install)..."
  bun install --frozen-lockfile
  touch node_modules/.install-marker
fi

echo "[entrypoint-dev] Starting Nuxt dev server..."
exec bun run dev -- --host 0.0.0.0