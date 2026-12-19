#!/usr/bin/env bash
# Build the standalone static site in docs/ from src/ (the Instinct Files library is not public,
# so web/shim.tsx provides the same component API, plus hash routing and browser storage).
set -euo pipefail
cd "$(dirname "$0")"
npm install --silent react react-dom esbuild
mkdir -p /tmp/zk-build
NODE_PATH="$PWD/node_modules" npx esbuild src/main.tsx \
  --bundle --minify --jsx=automatic \
  --alias:@instinct/files=./web/shim.tsx \
  --define:process.env.NODE_ENV='"production"' \
  --outfile=/tmp/zk-build/app.js
node web/assemble.mjs
