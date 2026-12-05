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
  --exclude=./build-site.sh --exclude=./tools-make-thumbs.sh --exclude=./node_modules --exclude=./firebase -cf - .) | (cd "$out" && tar -xf -)
# worksheets: school name file + only this school's PDFs
# school files live in sites/<id>/worksheets/ (fallback: worksheets/school-<id>.js at the root)
wsjs="$src/sites/$id/worksheets/school-$id.js"; [ -f "$wsjs" ] || wsjs="$src/worksheets/school-$id.js"
if [ -f "$wsjs" ]; then
  cp "$wsjs" "$out/worksheets/school.js"
  # this school's PDFs (root copy first, then the per-school source folder)
  if [ ! -d "$out/worksheets/pdf/$id" ] && [ -d "$src/sites/$id/worksheets/pdf/$id" ]; then
    mkdir -p "$out/worksheets/pdf"; cp -r "$src/sites/$id/worksheets/pdf/$id" "$out/worksheets/pdf/$id"
  fi
  for d in "$out"/worksheets/pdf/*/; do [ "$(basename "$d")" = "$id" ] || rm -rf "$d"; done
  # static PDF hrefs must point at this school's folder even before ws.js runs
  sed -i "s|href=\"pdf/[a-z-]*/|href=\"pdf/$id/|g" "$out"/worksheets/*.html
fi
# اسم المدرسة داخل الهيدر المشترك (كل موقع باسمه)
nm=$(sed -n "s/.*name: '\([^']*\)'.*/\1/p" "$src/sites/$id/site/school.config.js" | head -1)
if [ -n "$nm" ]; then
  for f in $(grep -rl 'hdr-c__name' "$out" --include='*.html'); do
    sed -i "s|<h1 class=\"hdr-c__name\" id=\"hdr-school\">[^<]*</h1>|<h1 class=\"hdr-c__name\" id=\"hdr-school\">مكتبة ${nm}</h1>|" "$f"
  done
fi
# Open Graph / Twitter: كل موقع بعنوانه ورابطه وصورته (القالب مكتوب بقيم mols، يُستبدل هنا)
if [ -n "$nm" ]; then
  for f in "$out"/index.html "$out"/kids.html "$out"/about.html; do
    [ -f "$f" ] || continue
    sed -i -e "/property=\"og:\|name=\"twitter:/ s|مدرسة مكة المكرمة الرسمية للغات|${nm}|g" -e "/property=\"og:\|name=\"twitter:/ s|github.io/mols/|github.io/${id}/|g" "$f"
  done
fi
rm -rf "$out/site"; mkdir -p "$out/site"; cp -r "$src/sites/$id/site/." "$out/site/"
if [ ! -d "$out/data" ] && [ -d "$src/sites/$id/data" ]; then cp -r "$src/sites/$id/data" "$out/data"; fi
echo "built $id -> $out"
