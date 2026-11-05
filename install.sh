#!/usr/bin/env bash
# Installs the Raktim Ranjit Design Skill for Claude Code (user scope).
# Usage: curl -fsSL https://raw.githubusercontent.com/Raktim94/raktim-ranjit-design-skill/main/install.sh | bash
set -euo pipefail
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}/raktim-ranjit-design-skill"
REPO="https://github.com/Raktim94/raktim-ranjit-design-skill.git"
command -v git >/dev/null || { echo "git is required" >&2; exit 1; }
mkdir -p "$(dirname "$DEST")"
if [ -d "$DEST/.git" ]; then git -C "$DEST" pull --ff-only -q; echo "Updated $DEST"
else git clone -q --depth 1 "$REPO" "$DEST"; echo "Installed to $DEST"; fi
echo "Restart Claude Code, then ask it to design or redesign a page."
