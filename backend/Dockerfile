# ─── Stage 1: Install dependencies ───────────────────────────────────────────
FROM docker.io/oven/bun:1-alpine AS deps
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ─── Stage 2: Build ───────────────────────────────────────────────────────────
FROM docker.io/oven/bun:1-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma client, then compile NestJS.
# NestJS sourceRoot="src" → output lands in dist/ (not dist/src/).
# The compiled import "../generated/prisma/client" from dist/prisma/* therefore
# resolves to dist/generated/prisma — copy the generated JS client there.
RUN bunx prisma generate && \
  bun run build && \
  cp -r src/generated dist/generated

# ─── Stage 3: Migrator ────────────────────────────────────────────────────────
# One-shot image that owns `prisma migrate deploy` and nothing else.
#
# The Prisma CLI is why the old single image was 698MB: prisma/build/index.js
# eagerly requires @prisma/studio-core and @prisma/dev, which drag in effect,
# @electric-sql/pglite, react-dom and chart.js — ~212MB that the running API
# never touches. Splitting it out lets the runtime image drop all of it.
#
# Only the CLI is installed here, not the app's dependencies. Versions are read
# out of the app's package.json so the two can't drift.
FROM docker.io/oven/bun:1-alpine AS migrate
WORKDIR /app
ENV NODE_ENV=production

COPY package.json ./app-package.json
RUN PRISMA_V=$(bun -e 'console.log(require("./app-package.json").dependencies.prisma)') && \
  DOTENV_V=$(bun -e 'console.log(require("./app-package.json").dependencies.dotenv)') && \
  rm app-package.json && \
  echo '{"name":"taskflow-migrate","private":true}' > package.json && \
  bun add "prisma@$PRISMA_V" "dotenv@$DOTENV_V" && \
  rm -rf ~/.bun/install/cache

# migrate deploy only reads the schema and the migration SQL — it does not need
# dist/ or the generated client.
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.ts ./

CMD ["bunx", "prisma", "migrate", "deploy"]

# ─── Stage 4: Production ──────────────────────────────────────────────────────
FROM docker.io/oven/bun:1-alpine AS production
WORKDIR /app
ENV NODE_ENV=production

# Install production deps, then strip what only the CLI and the tooling need.
# The prune has to happen in THIS layer — deleting files in a later RUN leaves
# them in the lower layer and saves nothing.
#
# `bun install` also fills a ~275MB global cache under ~/.bun that is dead
# weight in a shipped image — it has to go in this same layer too.
#
# @prisma/client/runtime ships base64-encoded WASM query compilers for every
# provider Prisma supports (sqlserver, cockroachdb, mysql, sqlite, postgresql),
# in .js and .mjs, in "fast" and "small" flavours — ~75MB to run one postgres
# database. Everything but postgresql goes.
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production && \
  rm -rf \
    node_modules/prisma \
    node_modules/@prisma/studio-core \
    node_modules/@prisma/dev \
    node_modules/@prisma/engines \
    node_modules/@prisma/fetch-engine \
    node_modules/@prisma/get-platform \
    node_modules/effect \
    node_modules/@electric-sql \
    node_modules/react-dom \
    node_modules/react \
    node_modules/chart.js \
    node_modules/@radix-ui \
    node_modules/typescript && \
  find node_modules/@prisma/client/runtime -name 'query_compiler_*' \
    ! -name '*postgresql*' -delete && \
  rm -rf ~/.bun/install/cache

# Compiled application + generated Prisma client
COPY --from=builder /app/dist ./dist

# Generated Prisma client at the source path too — the seed script imports it
# from "../src/generated/prisma/client". Cheap (~few hundred KB) and avoids
# maintaining a parallel JS-only seed path.
COPY --from=builder /app/src/generated ./src/generated

EXPOSE 8000
# Migrations are applied by the `migrate` service before this starts; see the
# compose files. This image has no Prisma CLI to run them with.
CMD ["bun", "dist/src/main.js"]
