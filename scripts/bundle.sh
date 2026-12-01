#!/usr/bin/env bash
# Build a shareable ZIP: source, docs, config, tests and scan reports.
# Excludes credentials/secrets (.env*), node_modules, the local SQLite cache (data/) and .git.
set -euo pipefail
cd "$(dirname "$0")/.."
stamp=$(date -u +%Y%m%d-%H%M)
out="${1:-dist/flight-optimizer-${stamp}.zip}"
mkdir -p "$(dirname "$out")"
list=$(mktemp)
# Tracked + untracked-but-not-ignored files, plus scan exports (JSON is gitignored but belongs in the bundle).
{ git ls-files --cached --others --exclude-standard; ls output/*.json 2>/dev/null || true; } \
  | grep -v -E '(^|/)\.env($|\.)|^\.env|(^|/)node_modules/|^data/|^dist/|\.sqlite|\.lock$|\.pem$|\.key$|credentials' \
  | grep -v -E '^\.env\.example$' > "$list" || true
echo ".env.example" >> "$list"
sort -u "$list" -o "$list"
# Last line of defence: refuse to bundle anything that looks like a live key.
if xargs -a "$list" grep -l -I -E '(api_key=|SERPAPI_API_KEY=)[A-Za-z0-9]{20,}' 2>/dev/null; then
  echo "Refusing to bundle: a file above appears to contain an API key." >&2; exit 1
fi
rm -f "$out"
zip -q -X "$out" -@ < "$list"
rm -f "$list"
echo "$out ($(du -h "$out" | cut -f1), $(unzip -l "$out" | tail -1 | awk '{print $2}') files)"
