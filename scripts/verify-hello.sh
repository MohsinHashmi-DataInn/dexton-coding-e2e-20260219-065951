#!/usr/bin/env bash
set -euo pipefail

test -f hello-web/index.html || { echo "Missing: hello-web/index.html"; exit 1; }
test -f hello-web/app.js || { echo "Missing: hello-web/app.js"; exit 1; }
test -f hello-web/styles.css || { echo "Missing: hello-web/styles.css"; exit 1; }

grep -q "Hello World" hello-web/app.js || { echo "Expected 'Hello World' in hello-web/app.js"; exit 1; }
grep -q "Hello Dexton" hello-web/app.js || { echo "Expected 'Hello Dexton' in hello-web/app.js"; exit 1; }
grep -q "toggle-btn" hello-web/index.html || { echo "Expected toggle button in hello-web/index.html"; exit 1; }

echo "verify-hello: PASS"
