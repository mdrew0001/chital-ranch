#!/bin/bash
set -euo pipefail

# Only bootstrap in Claude Code on the web; local sessions manage their own deps.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

# CLAUDE_PROJECT_DIR is set by the hook runtime; fall back to the repo root
# relative to this script so the hook is also runnable by hand.
cd "${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"

# Idempotent: a no-op when node_modules is already current. npm install (not ci)
# so the cached container image can be reused across sessions.
npm install --no-audit --no-fund
