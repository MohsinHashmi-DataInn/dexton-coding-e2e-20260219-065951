#!/usr/bin/env bash
set -euo pipefail

required_files=(
  "task-board/index.html"
  "task-board/styles.css"
  "task-board/app.js"
  "task-board/README.md"
)

for file in "${required_files[@]}"; do
  if [[ ! -f "$file" ]]; then
    echo "FAIL: Missing required file: $file"
    exit 1
  fi
done

required_tokens=(
  "addTask"
  "toggleTaskComplete"
  "deleteTask"
  "setFilter"
  "localStorage"
)

for token in "${required_tokens[@]}"; do
  if ! rg -q "$token" task-board/app.js; then
    echo "FAIL: task-board/app.js missing token: $token"
    exit 1
  fi
done

echo "PASS: task-board verification succeeded"
