#!/usr/bin/env bash
# Install or update optional third-party agent skills locally (Matt Pocock's engineering skills via skills.sh).
# They're gitignored: this repo is public, so we don't redistribute other people's skills.
# Everyone's own skills (.claude/skills/everyone-*) are committed and don't need this.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

npx skills@latest add mattpocock/skills --agent cursor claude-code -s '*' -y --copy

echo "Done. Config these skills read lives in docs/agents/."
