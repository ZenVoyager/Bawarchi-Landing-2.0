#!/usr/bin/env bash
set -euo pipefail

: "${SERVICE:?SERVICE is required}"
: "${GHCR_TOKEN:?GHCR_TOKEN is required}"
: "${GHCR_USER:?GHCR_USER is required}"

printf '%s' "$GHCR_TOKEN" | docker login ghcr.io -u "$GHCR_USER" --password-stdin
cd /opt/bawarchi
docker compose pull "$SERVICE"
docker compose up -d "$SERVICE"
docker image prune -f
