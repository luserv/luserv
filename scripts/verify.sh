#!/usr/bin/env bash
# Builds, serves the build locally and runs a check script against it
# (default: scripts/verify-routes.mjs). Extra arguments are passed to the script.
set -euo pipefail
cd "$(dirname "$0")/.."
check=${1:-scripts/verify-routes.mjs}
shift || true
pnpm build >/dev/null 2>&1 || { pnpm build; exit 1; }
pnpm preview --port 4719 --strictPort >/dev/null 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
curl -s --retry 30 --retry-delay 1 --retry-connrefused -o /dev/null http://localhost:4719/favicon.svg
node "$check" http://localhost:4719 "$@"
