# Store image (docker compose --profile full): static build served by nginx, which also
# forwards /api and /uploads to the API, so store and API share one origin.
# Build context: the repo root (pnpm workspace).

FROM node:26-alpine AS build
RUN npm install --global pnpm@12.18.0
ENV HUSKY=0
WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/package.json client/
RUN pnpm install --frozen-lockfile --filter @silverhand/web
COPY client client
# The sitemap lists the seeded instruments (scripts/generate-seo-files.ts).
COPY server/src/data/seed/data.ts server/src/data/seed/
ARG VITE_API_URL=/api/v1
ARG VITE_SITE_URL
ENV VITE_API_URL=$VITE_API_URL VITE_SITE_URL=$VITE_SITE_URL
RUN pnpm --filter @silverhand/web exec tsc -b \
  && pnpm --filter @silverhand/web exec vite build \
  && pnpm --filter @silverhand/web seo-files

# Unprivileged nginx (listens on 8080).
FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY client/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/client/dist /usr/share/nginx/html
EXPOSE 8080
