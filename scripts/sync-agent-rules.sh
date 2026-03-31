#!/usr/bin/env bash
# sync-agent-rules.sh
# Regenerates platform-specific agent instruction files from AGENTS.md (single source of truth).
# Run after editing AGENTS.md.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCE="$ROOT/AGENTS.md"

if [ ! -f "$SOURCE" ]; then
  echo "Error: AGENTS.md not found at $SOURCE"
  exit 1
fi

# Platforms that import AGENTS.md directly
declare -A PLATFORM_FILES=(
  ["CLAUDE.md"]="# React Website Cloner\n\n@AGENTS.md\n\n## Skills\n\n@.claude/skills/clone-website/SKILL.md"
  ["GEMINI.md"]="# React Website Cloner\n\n@AGENTS.md"
)

for file in "${!PLATFORM_FILES[@]}"; do
  TARGET="$ROOT/$file"
  printf "${PLATFORM_FILES[$file]}\n" > "$TARGET"
  echo "Updated $file"
done

# Platforms that get a full copy (Cursor, Windsurf, etc.)
CURSOR_DIR="$ROOT/.cursor"
mkdir -p "$CURSOR_DIR"
cp "$SOURCE" "$CURSOR_DIR/rules.md"
echo "Updated .cursor/rules.md"

WINDSURF_DIR="$ROOT/.windsurf"
mkdir -p "$WINDSURF_DIR"
cp "$SOURCE" "$WINDSURF_DIR/rules.md"
echo "Updated .windsurf/rules.md"

echo "Done. All agent instruction files synced from AGENTS.md."
