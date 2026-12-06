// Arabic-tolerant search over assets/site-index.json.
// Shared shape: normalise() and search() are what the worker will run too.
// CLI: node tools/search-index.mjs "سؤال" [more questions...]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const IDX = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'site-index.json'), 'utf8'));

export function normalise(s) {
  return String(s || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')   // diacritics, tatweel
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')           // alef forms -> alef
    .replace(/\u0649/g, '\u064A')                                // alef maqsura -> yaa
    .replace(/\u0626/g, '\u064A')                                // yaa hamza -> yaa
    .replace(/\u0624/g, '\u0648')                                // waw hamza -> waw
    .replace(/\u0629/g, '\u0647')                                // taa marbuta -> haa
    .replace(/[\u061F?!.,،؛;:"'«»()\[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

const STOP = new Set(['في', 'من', 'علي', 'على', 'عن', 'الي', 'إلى', 'هل', 'ما', 'هو', 'هي', 'انا', 'أنا', 'عايز', 'عاوز',
  'اريد', 'أريد', 'ابحث', 'ابغي', 'فين', 'وين', 'ازاي', 'إزاي', 'كيف', 'the', 'a', 'an', 'is', 'are', 'do', 'i', 'want',
  'where', 'what', 'about', 'for', 'to', 'of', 'و', 'او', 'أو', 'يا', 'ممكن', 'لو', 'سمحت']);

function tokens(q) {
  return normalise(q).split(' ').filter(t => t.length > 1 && !STOP.has(t)).map(t => t.replace(/^ال(?=.{2,})/, ''));
}

export function search(q, limit = 4) {
  const ts = tokens(q);
  if (!ts.length) return [];
  const scored = [];
  for (const p of IDX.pages) {
    const title = normalise(p.title);
    const heads = normalise(p.headings.join(' '));
    const body = normalise(p.text);
    let score = 0, hits = 0;
    for (const t of ts) {
      let s = 0;
      if (title.includes(t)) s += 6;
      if (heads.includes(t)) s += 3;
      if (body.includes(t)) s += 1;
      if (s) hits++;
      score += s;
    }
    if (!hits) continue;
    // require most of the query to land, so one common word cannot drag in a wrong page
    const cover = hits / ts.length;
    if (cover < (ts.length > 1 ? 0.5 : 1)) continue;
    scored.push({ score: score * (0.5 + cover), cover, page: p });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(r => ({ score: Math.round(r.score * 10) / 10, cover: r.cover, ...r.page }));
}

if (process.argv[2]) {
  for (const q of process.argv.slice(2)) {
    console.log('\n=== ' + q);
    const r = search(q, 3);
    if (!r.length) { console.log('  (no match)'); continue; }
    for (const p of r) console.log('  %s  %s  %s  [%s]', p.score, p.cover, p.path, p.title.slice(0, 40));
  }
}
