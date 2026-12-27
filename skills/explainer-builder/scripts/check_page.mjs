#!/usr/bin/env node
// Opens an explainer page at several sizes and reports what a reader would trip over.
//
//   node check_page.mjs <page.html> [--out <folder for screenshots>] [--playwright <folder with node_modules>]
//
// Problems (exit 1): script errors, sideways scroll, text outside the screen, words broken in the middle, labels on top of
// each other, choices cut off in a dropdown, text blocks over 25 words (40 in closed parts). It looks at the page as it opens, after pressing each
// example (any button with aria-pressed), and with every closed part open. It also counts the words seen before opening anything,
// and the controls; a page with none is a problem, because an explainer lets the reader try things.
// It can't tell whether the pictures explain the subject: look at the screenshots for that.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const option = name => { const i = args.indexOf(name); return i < 0 ? null : args.splice(i, 2)[1]; };
const out = option('--out'), from = option('--playwright') || process.cwd(), page = args[0];
if (!page) { console.error('usage: node check_page.mjs <page.html> [--out folder] [--playwright folder]'); process.exit(2); }

const require = createRequire(resolve(from, 'x.js'));
let chromium;
for (const name of ['playwright', '@playwright/test', 'playwright-core']) {
  try { ({ chromium } = require(name)); break; } catch { /* try the next */ }
}
if (!chromium) { console.error(`Playwright not found from ${from}. Install it there, or name a folder that has it with --playwright.`); process.exit(2); }

const MOST_WORDS = 25, MOST_WORDS_CLOSED_PART = 40;
const SIZES = [[1280, 800, 'light'], [768, 1024, 'dark'], [375, 812, 'light'], [360, 640, 'dark']];

function inspect([most, mostClosed]) {
  const found = [], shown = e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('details:not([open]) > :not(summary), select, script, style');
  const scrolls = e => { for (let p = e; p && p !== document.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX)) return true; return false; };
  const say = s => s.trim().replace(/\s+/g, ' ').slice(0, 60);
  if (document.documentElement.scrollWidth > innerWidth + 1) found.push(`sideways scroll: ${document.documentElement.scrollWidth} px wide`);
  const texts = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let words = 0;
  for (let n; (n = walk.nextNode());) {
    if (!n.data.trim() || !shown(n.parentElement)) continue;
    words += n.data.trim().split(/\s+/).length;
    const r = document.createRange();
    for (const m of n.data.matchAll(/[\p{L}\p{N}]{4,}/gu)) {
      r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      if (new Set([...r.getClientRects()].filter(b => b.width).map(b => Math.round(b.top))).size > 1) found.push(`word broken in the middle: "${m[0]}"`);
    }
    r.selectNodeContents(n);
    for (const b of r.getClientRects()) {
      if (scrolls(n.parentElement) || b.width < 2) continue;
      if (b.right > innerWidth + 1 || b.left < -1) found.push(`outside the screen: "${say(n.data)}"`);
      texts.push([n, b]);
    }
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const [a, p] = texts[i], [b, q] = texts[j];
    if (a === b) continue;
    const w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
    if (w > 3 && h > Math.min(p.height, q.height) * 0.4) found.push(`labels on top of each other: "${say(a.data)}" and "${say(b.data)}"`);
  }
  const pen = document.createElement('canvas').getContext('2d');
  for (const e of document.querySelectorAll('select')) {
    if (!e.checkVisibility()) continue;
    const c = getComputedStyle(e), room = e.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - (c.appearance === 'none' ? 0 : 16);
    pen.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;
    for (const o of e.options) if (pen.measureText(o.text).width > room) found.push(`choice cut off in a dropdown: "${o.text}"`);
  }
  for (const e of document.querySelectorAll('p, li, dd, td, figcaption, blockquote')) {
    const n = shown(e) && !e.querySelector('p, li') ? e.innerText.trim().split(/\s+/).length : 0;
    if (n > (e.closest('details') ? mostClosed : most)) found.push(`text block of ${n} words: "${say(e.innerText)}"`);
  }
  const controls = [...document.querySelectorAll('button, select, input, textarea, [role=slider], [role=button]')].filter(e => e.checkVisibility() && !e.closest('details')).length;
  if (!controls) found.push('nothing to press or change');
  return { words, controls, found: [...new Set(found)] };
}

if (out) mkdirSync(out, { recursive: true });
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
let bad = 0;
const reports = await Promise.all(SIZES.map(async ([width, height, colorScheme]) => {
  const tab = await (await browser.newContext({ viewport: { width, height }, colorScheme })).newPage(), errors = [];
  tab.on('pageerror', e => errors.push(`script error: ${e.message}`));
  await tab.goto(pathToFileURL(resolve(page)).href);
  await tab.waitForTimeout(300);
  const r = await tab.evaluate(inspect, [MOST_WORDS, MOST_WORDS_CLOSED_PART]), found = new Set(r.found);
  if (out) {
    await tab.screenshot({ path: resolve(out, `${width}-first-screen.png`) });
    await tab.screenshot({ path: resolve(out, `${width}-whole-page.png`), fullPage: true });
  }
  const again = async when => { for (const f of (await tab.evaluate(inspect, [MOST_WORDS, MOST_WORDS_CLOSED_PART])).found) if (!found.has(f)) { found.add(f); notes.push(`${f} (${when})`); } };
  const notes = [...r.found], examples = tab.locator('button[aria-pressed]');
  for (let i = 0; i < await examples.count(); i++) {
    const name = (await examples.nth(i).innerText()).trim();
    await examples.nth(i).click();
    await tab.waitForTimeout(150);
    await again(`after pressing "${name}"`);
  }
  await tab.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
  await again('with everything open');
  return { name: `${width}x${height} ${colorScheme}`, words: r.words, controls: r.controls, found: [...errors, ...notes] };
}));
await browser.close();
for (const r of reports) { bad += r.found.length; console.log(`${r.found.length ? 'PROBLEMS' : 'ok      '} ${r.name}`); r.found.forEach(f => console.log(`           ${f}`)); }
console.log(`Words seen before opening anything: ${reports[0].words}. Things to press or change: ${reports[0].controls}`);
process.exit(bad ? 1 : 0);
