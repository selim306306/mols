#!/usr/bin/env bash
# Run from repo root. For every PNG in the folders below, writes <folder>/thumbs/<name>.webp at 300px wide.
# Needs ImageMagick (magick or convert). PDFs sit next to the PNG with the same base name.
set -e
cmd=$(command -v magick || command -v convert)
for d in assets/coloring/{ar,en,num,word,sentence,school} assets/inclusion/{worksheets,cards,stories,signs,sensory,guide}; do
  mkdir -p "$d/thumbs"
  for f in "$d"/*.png; do
    [ -e "$f" ] || continue
    n=$(basename "$f" .png)
    "$cmd" "$f" -resize 300x -strip -quality 82 "$d/thumbs/$n.webp"
    echo "$f -> $d/thumbs/$n.webp"
  done
done
