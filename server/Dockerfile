FROM node:26-alpine AS base
RUN npm install --global pnpm@12.18.0
ENV HUSKY=0
WORKDIR /repo

FROM base AS build
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY server/package.json server/
RUN pnpm install --frozen-lockfile --filter @silverhand/api
COPY server server
RUN POSTGRES_URL=postgresql://build@localhost/build pnpm --filter @silverhand/api build \
  && pnpm --filter @silverhand/api deploy --prod /prod/api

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
