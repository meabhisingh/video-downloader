# -------- Base --------
FROM oven/bun:1.3-slim AS base
WORKDIR /app

# -------- Dependencies --------
FROM base AS deps
COPY package.json bun.lockb* ./
RUN bun install --frozen-lockfile

# -------- Build --------
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN bun run build

# -------- Production (Standalone) --------
FROM oven/bun:1.3-slim AS runner
WORKDIR /app

ENV NODE_ENV=production

# Copy only standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000

# Run the standalone server
CMD ["bun", "server.js"]