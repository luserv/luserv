#!/usr/bin/env bash
# Builds, serves the build locally and runs scripts/verify-routes.mjs against it.
set -euo pipefail
cd "$(dirname "$0")/.."
pnpm build >/dev/null 2>&1 || { pnpm build; exit 1; }
pnpm preview --port 4719 --strictPort >/dev/null 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
curl -s --retry 30 --retry-delay 1 --retry-connrefused -o /dev/null http://localhost:4719/favicon.svg
node scripts/verify-routes.mjs http://localhost:4719
