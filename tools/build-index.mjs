// Builds assets/site-index.json from the site's own HTML.
// Run from the repo root: node tools/build-index.mjs
// Every page contributes: url, title, headings, readable text, section.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'assets', 'site-index.json');
const BASE = 'https://selim306306.github.io/mols/';

const SKIP_DIRS = new Set(['node_modules', '.git', 'site-index']);
const SKIP_FILES = new Set(['admin.html', 'import.html']);

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith('.html') && !SKIP_FILES.has(e.name)) acc.push(p);
  }
  return acc;
}

const ENT = { '&amp': '&', '&lt': '<', '&gt': '>', '&quot': '"', '&#39': "'", '&nbsp': ' ' };
function text(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, m => ENT[m.toLowerCase()] || ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function body(html) {
  // drop chrome that repeats on every page so search matches real content
  let h = html;
  h = h.replace(/<header[\s\S]*?<\/header>/gi, ' ');
  h = h.replace(/<nav[\s\S]*?<\/nav>/gi, ' ');
  h = h.replace(/<footer[\s\S]*?<\/footer>/gi, ' ');
  return h;
}

const pages = [];
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  const html = fs.readFileSync(file, 'utf8');
  const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? text(titleM[1]) : rel;
  const heads = [];
  for (const m of html.matchAll(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const t = text(m[2]);
    if (t) heads.push(t);
  }
  const bodyText = text(body(html));
  const dir = rel.includes('/') ? rel.split('/')[0] : 'root';
  pages.push({
    url: BASE + rel,
    path: rel,
    section: dir,
    title,
    headings: heads.slice(0, 12),
    text: bodyText.slice(0, 2600)
  });
}

// Arabic normalisation used by the search at runtime; exported so both sides agree.
const NORM = {
  strip: '[\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640]',
  map: { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ئ': 'ي', 'ؤ': 'و', 'ة': 'ه', 'ﻻ': 'لا' }
};

const index = {
  built: new Date().toISOString(),
  count: pages.length,
  norm: NORM,
  pages
};
fs.writeFileSync(OUT, JSON.stringify(index));
console.log('wrote', OUT, 'pages', pages.length, 'bytes', fs.statSync(OUT).size);
