#!/bin/sh
# Dev entrypoint — assumes /app is a pure bind mount from the host.
# Installs dependencies inside the container when node_modules is missing or
# stale, so the host's editor sees them via the bind mount and nobody on the
# team needs a local bun / node install.
set -e

need_install=0
if [ ! -d node_modules ] || [ ! -f node_modules/.install-marker ]; then
  need_install=1
elif [ bun.lock -nt node_modules/.install-marker ]; then
  need_install=1
fi

if [ "$need_install" = "1" ]; then
  echo "[entrypoint-dev] Installing backend dependencies (bun install)..."
  bun install --frozen-lockfile
  touch node_modules/.install-marker
fi

echo "[entrypoint-dev] Generating Prisma client..."
bunx prisma generate

echo "[entrypoint-dev] Applying migrations..."
bunx prisma migrate deploy

echo "[entrypoint-dev] Starting NestJS in watch mode..."
exec bun run start:dev