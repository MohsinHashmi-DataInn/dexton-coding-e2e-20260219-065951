#!/usr/bin/env bash
set -euo pipefail

required_files=(
  "hello-web/index.html"
  "hello-web/styles.css"
  "hello-web/app.js"
)

for file in "${required_files[@]}"; do
  if [[ ! -f "$file" ]]; then
    echo "Missing required file: $file" >&2
    exit 1
  fi
done

if ! rg -q "Hello World" hello-web/index.html hello-web/app.js; then
  echo "Hello World text not found in expected files" >&2
  exit 1
fi

echo "Verification passed: required files exist and Hello World text is present."
