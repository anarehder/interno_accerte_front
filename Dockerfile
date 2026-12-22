# syntax=docker/dockerfile:1
# ============================================================
# Intranet Accerte (front-intranet): SPA React + Vite servida por nginx.
#
# Deploy: OKE, nodes arm64 (Ampere A1), via Argo CD (gitops-apps/apps/intranet/front-intranet).
#
# Cross-build sem QEMU, mesmo padrao do app-accerte: o estagio de build roda
# NATIVO na arquitetura do runner ($BUILDPLATFORM) -- o resultado (HTML/JS/CSS)
# nao depende de arquitetura -- e o estagio final (arm64) so tem COPY, nenhum RUN.
#
#   DOCKER_BUILDKIT=1 docker build --platform linux/arm64 \
#     --build-arg VITE_APP_CLIENT=... --build-arg VITE_API_URL=... \
#     --build-arg VITE_BACKEND_URL=... --build-arg VITE_OCI_BUCKET=... \
#     -t <registry>/front-intranet:<tag> .
#
# ATENCAO: variaveis VITE_* sao embutidas no JavaScript entregue ao navegador.
# Qualquer usuario da intranet consegue le-las. Nao passe segredo por aqui.
# ============================================================

# ---- build -------------------------------------------------------------------
FROM --platform=$BUILDPLATFORM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Lidas pelo Vite em tempo de build (import.meta.env.VITE_*).
ARG VITE_APP_CLIENT
ARG VITE_API_URL
ARG VITE_BACKEND_URL
ARG VITE_OCI_BUCKET
ARG VITE_API_FACEBOOK_PAGE_ID
ARG VITE_API_FACEBOOK_ACCESS_TOKEN

RUN npm run build

# ---- runtime -----------------------------------------------------------------
# nginx-unprivileged: roda como UID 101 e escuta na 8080 (sem root, sem porta < 1024).
# Imagem multi-arch; este estagio nao pode ter RUN (ver cabecalho).
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
