// Fails when a language is missing a key that Arabic has. Run before every deploy:
//   node scripts/i18n-check.mjs
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../assets/i18n.js', import.meta.url), 'utf8');
const m = src.match(/var D = (\{[\s\S]*?\n  \});/);
if (!m) { console.error('could not find the D dictionary in assets/i18n.js'); process.exit(2); }
const D = new Function('return ' + m[1])();
const m2 = src.match(/var EXTRA2 = (\{[\s\S]*?\n  \});/);
if (m2) { const X2 = new Function('return ' + m2[1])(); for (const k of Object.keys(X2)) for (const l of Object.keys(X2[k])) if (D[l]) D[l][k] = X2[k][l]; }
const m3 = src.match(/var EXTRA3 = (\{[\s\S]*?\n  \});/);
if (m3) { const X3 = new Function('return ' + m3[1])(); for (const k of Object.keys(X3)) for (const l of Object.keys(X3[k])) if (D[l]) D[l][k] = X3[k][l]; }
const me = src.match(/var EXTRA = (\{[\s\S]*?\n  \});/);
if (me) { const X = new Function('return ' + me[1])(); for (const k of Object.keys(X)) for (const l of Object.keys(X[k])) if (D[l]) D[l][k] = X[k][l]; }
const base = Object.keys(D.ar);
let bad = 0;
for (const lang of Object.keys(D)) {
  const missing = base.filter((k) => !D[lang][k]);
  const extra = Object.keys(D[lang]).filter((k) => !base.includes(k));
  if (missing.length || extra.length) {
    bad++;
    console.log(lang + ': missing [' + missing.join(', ') + '] extra [' + extra.join(', ') + ']');
  }
}
console.log(bad ? 'i18n: ' + bad + ' language(s) need work' : 'i18n: all ' + Object.keys(D).length + ' languages complete (' + base.length + ' keys)');
process.exit(bad ? 1 : 0);
