#!/usr/bin/env bash
# Build one school's site from the shared code.
#   ./build-site.sh <site-id> <out-dir>      e.g. ./build-site.sh alamin /home/sandbox/alamin-next
# Shared code (everything except site/, sites/, data/, build scripts) is copied into <out-dir>.
# The school's own files come from sites/<site-id>/site/ (config + logo/icons) and are placed in <out-dir>/site/.
# data/ is seeded from sites/<site-id>/data/ only if <out-dir>/data does not exist (live data is never overwritten).
# For the first site (mols) the repo root already is the deployed output: its site/ folder is its own config.
set -e
id="$1"; out="$2"
[ -n "$id" ] && [ -n "$out" ] || { echo "usage: $0 <site-id> <out-dir>"; exit 1; }
src="$(cd "$(dirname "$0")" && pwd)"
[ -d "$src/sites/$id/site" ] || { echo "no sites/$id/site"; exit 1; }
mkdir -p "$out"
(cd "$src" && tar --exclude=./.git --exclude=./site --exclude=./sites --exclude=./data --exclude=./README.md \
  --exclude=./build-site.sh --exclude=./tools-make-thumbs.sh --exclude=./node_modules --exclude=./firebase --exclude=./worksheets -cf - .) | (cd "$out" && tar -xf -)
rm -rf "$out/site"; mkdir -p "$out/site"; cp -r "$src/sites/$id/site/." "$out/site/"
if [ ! -d "$out/data" ] && [ -d "$src/sites/$id/data" ]; then cp -r "$src/sites/$id/data" "$out/data"; fi
echo "built $id -> $out"
