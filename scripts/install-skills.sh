#!/usr/bin/env bash
# Installs raktim-ranjit-design-skill plus the upstream design skills it is built on.
# Usage: bash install-skills.sh [--project] [--update] [--with-impeccable]
#   default target: ~/.claude/skills   --project: ./.claude/skills
# Upstream skills are third-party code (MIT / Apache-2.0). Read before enabling hooks.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="$HOME/.claude/skills"; UPDATE=0; IMP=0
for a in "$@"; do case "$a" in
  --project) DEST="$PWD/.claude/skills";; --update) UPDATE=1;; --with-impeccable) IMP=1;; esac; done
mkdir -p "$DEST"; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT

echo "-> raktim-ranjit-design-skill"; rm -rf "$DEST/raktim-ranjit-design-skill"; cp -r "$HERE" "$DEST/raktim-ranjit-design-skill"

clone() { git clone --depth 1 "$1" "$TMP/$2" >/dev/null 2>&1 || { echo "!! could not clone $1"; return 1; }; }

if [ ! -d "$DEST/hallmark" ] || [ $UPDATE = 1 ]; then
  echo "-> hallmark (MIT, Nutlope/hallmark)"
  clone https://github.com/Nutlope/hallmark.git hallmark && { rm -rf "$DEST/hallmark"; cp -r "$TMP/hallmark/skills/hallmark" "$DEST/hallmark"; cp "$TMP/hallmark/LICENSE" "$DEST/hallmark/LICENSE" 2>/dev/null || true; }
fi

if [ ! -d "$DEST/emil-design-eng" ] || [ $UPDATE = 1 ]; then
  echo "-> emil kowalski skills (MIT, emilkowalski/skills)"
  clone https://github.com/emilkowalski/skills.git emil && for d in "$TMP"/emil/skills/*/; do n="$(basename "$d")"; case "$n" in emil-*) t="$n";; *) t="emil-$n";; esac; rm -rf "$DEST/$t"; cp -r "$d" "$DEST/$t"; done
  [ -d "$DEST/emil-emil-design-eng" ] && mv "$DEST/emil-emil-design-eng" "$DEST/emil-design-eng" || true
  cp "$TMP/emil/LICENSE" "$DEST/emil-design-eng/LICENSE" 2>/dev/null || true
fi

if [ $IMP = 1 ]; then
  echo "-> impeccable (Apache-2.0, pbakaus/impeccable) - its launcher downloads a binary on first run"
  clone https://github.com/pbakaus/impeccable.git impeccable && { rm -rf "$DEST/impeccable"; cp -r "$TMP/impeccable/.claude/skills/impeccable" "$DEST/impeccable"; cp "$TMP/impeccable/LICENSE" "$DEST/impeccable/LICENSE" 2>/dev/null || true; }
fi

echo "Installed into $DEST:"; ls "$DEST" | grep -E '^(raktim-ranjit-design-skill|hallmark|emil-|impeccable)' | sed 's/^/  /'
echo "Next: node $DEST/raktim-ranjit-design-skill/scripts/slop-scan.mjs <site-folder>"
