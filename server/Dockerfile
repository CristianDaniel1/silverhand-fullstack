# API image (docker compose --profile full). Build context: the repo root (pnpm workspace).

FROM node:26-alpine AS base
# Node 25+ no longer ships corepack; pin the pnpm of package.json.
RUN npm install --global pnpm@12.18.0
# The root "prepare" script installs git hooks; there is no git in the image.
ENV HUSKY=0
WORKDIR /repo

# Dependencies first, so code changes do not reinstall them.
FROM base AS build
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY server/package.json server/
RUN pnpm install --frozen-lockfile --filter @silverhand/api
COPY server server
# prisma.config.ts asks for the database URL even to generate the client; no connection is made.
RUN POSTGRES_URL=postgresql://build@localhost/build pnpm --filter @silverhand/api build \
  && pnpm --filter @silverhand/api deploy --prod /prod/api

# Only the compiled API and its production dependencies, run as the unprivileged node user.
# Migrations and the seed run in the build stage (compose service api-migrate), which has the
# Prisma CLI.
FROM node:26-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build --chown=node:node /prod/api ./
COPY --from=build --chown=node:node /repo/server/dist ./dist
RUN mkdir uploads && chown node:node uploads
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s --retries=5 \
  CMD wget -qO- http://127.0.0.1:3000/health > /dev/null || exit 1
CMD ["node", "dist/app.js"]
