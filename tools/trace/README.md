# Tracing the colouring letter art from Cairo

`render_word.mjs` renders a word (or a single letter) in the site's Cairo font to a PNG.
`trace_word.py` turns that PNG into one SVG region path per letter, fitted to the page's
existing box, and writes the paths into the page's `data-region` paths.
`trace_letter.py` does the same for a single letter.

Usage (from the repo root):
    node tools/trace/render_word.mjs "وردة" /downloads/word-glyph.png
    python3 tools/trace/trace_word.py /downloads/word-glyph.png

Paths inside the scripts point at coloring/color-waw.html and at the word box measured for
that page; change TX0/TY0/TX1/TY1 and HTML for another page.

## What remains (step two: every letter page)

Every colouring page has the same shape: `svg.coloring-art`, one
`path[data-region="letter"]` for the isolated letter, and a `g.word` holding
`word-1 … word-N` regions. The word itself is only in the art, not in the HTML,
so each page needs its word read off the page first (screenshot the `g.word`
box, read the word), then:

1. `node tools/trace/render_word.mjs "<word>" /downloads/<page>-word.png`
2. set TX0/TY0/TX1/TY1 in `trace_word.py` to that page's current `g.word` bbox
   (measure it in the browser with getBoundingClientRect on `svg g.word`, then
   convert with the group's translate/scale) and point HTML at the page
3. run the tracer, then the same for the isolated letter with `trace_letter.py`
4. check in the browser: every region fills, the counter reaches that page's
   region count, no console errors, no overflow at 390

Sweep afterwards over all `coloring/color-*.html` at 390: loads, no console
errors, no overflow, every region fills, counter equals the region count.
Do not push a partial set: one page in Cairo next to hand-drawn ones is the
inconsistency the librarian already rejected.
