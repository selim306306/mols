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
