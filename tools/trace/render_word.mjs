// Trace a Cairo-rendered word into per-letter SVG region paths, matching the page's existing boxes.
import puppeteer from '/home/sandbox/pptr/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
import fs from 'node:fs';

const WORD = process.argv[2] || 'وردة';
const OUT = process.argv[3] || '/downloads/word-glyph.png';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const p = await b.newPage();
await p.setViewport({ width: 2000, height: 900, deviceScaleFactor: 1 });
await p.setContent(`<!doctype html><html dir="rtl"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://selim306306.github.io/mols/coloring/fonts/cairo.css">
<style>body{margin:0;background:#fff}span{font-family:Cairo,sans-serif;font-weight:700;font-size:600px;color:#000;display:inline-block;padding:30px}</style>
</head><body><span id="g">${WORD}</span></body></html>`);
await new Promise(r => setTimeout(r, 1800));
const el = await p.$('#g');
await el.screenshot({ path: OUT });
await b.close();
console.log('rendered', WORD, '->', OUT);
