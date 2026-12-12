// HMI to HMTc handoff lint (EEML-96, T6). Keeps the olive oil page and the ingredient
// template consistent with the HMTc standard: HMI compiles evidence and never states HMTc
// policy, references are attributed, no em or en dashes, and a page DOI reaches the head tags.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { citationDoi } from './lib/search-snippet.mjs';
import { hmtcStandardDoi } from './engine/page/prose.mjs';

const root = path.resolve(import.meta.dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const ingredientFiles = fs.readdirSync(path.join(root, 'wiki/ingredients')).filter(f => f.endsWith('.md') && f !== 'index.md');
const OLIVE = 'wiki/ingredients/olive-oil.md';

test('HMI ingredient prose never states HMTc policy', () => {
  const hits = [];
  for (const f of ingredientFiles) {
    const body = matter(read(`wiki/ingredients/${f}`)).content;
    if (/\bHMTc\s+(requires|sets)\b/i.test(body) || /\bHMTc\s+olive-oil\s+standard\s+requires\b/i.test(body)) hits.push(f);
  }
  assert.deepEqual(hits, []);
});

test('olive oil references have named authors and no duplicate source reference', () => {
  const text = read(OLIVE);
  assert.ok(!/Unknown authors/.test(text), 'Unknown authors');
  const refs = text.split('<!-- BEGIN: hmi-page-references -->')[1]?.split('<!-- END: hmi-page-references -->')[0] ?? '';
  const keys = [...refs.matchAll(/^\d+\. \[\[sources\/([^|\]]+)\|/gm)].map(m => m[1]);
  assert.ok(keys.length > 20, 'reference list found');
  assert.equal(new Set(keys).size, keys.length, 'duplicate reference ' + keys.filter((k, i) => keys.indexOf(k) !== i).join(', '));
  assert.ok(!/Spungen JH and et al|S-T et al/.test(text));
});

test('olive oil page text has no em or en dashes and no dropped apostrophes or lowercase sentence starts', () => {
  const text = read(OLIVE);
  assert.ok(!/[\u2013\u2014]/.test(text), 'em or en dash');
  assert.ok(!/\b(laboratory|study|studies|author|authors) s\b/.test(text), 'dropped apostrophe');
  assert.ok(!/<\/sup> [a-z]/.test(text.replace(/<\/sup> (and|or|but|to|in|of|from|for the)\b/g, '</sup>')), 'lowercase sentence start after a citation');
});

test('olive oil limits wording is scoped and links the HMTc standard DOI', () => {
  const text = read(OLIVE);
  assert.ok(!/was verified from primary text for this page/.test(text));
  assert.ok(text.includes('The Heavy Metal Index compiles evidence and does not set or certify limits.'));
  assert.ok(text.includes('https://doi.org/10.83138/hmtc.std.30.olive-oil'));
  assert.ok(!/requires Cr-VI testing/.test(text));
  assert.ok(/Chromium results on this page are total chromium/.test(text));
});

test('the template resolves the HMTc DOI only when a standard is registered', () => {
  assert.equal(hmtcStandardDoi('olive-oil', { hmtc_standard: ['olive-oil'] }), '10.83138/hmtc.std.30.olive-oil');
  assert.equal(hmtcStandardDoi('honey', { hmtc_standard: [] }), null);
  assert.equal(hmtcStandardDoi('honey', {}), null);
  assert.equal(hmtcStandardDoi('x', { hmtc_standard_doi: '10.83138/hmtc.std.1.x' }), '10.83138/hmtc.std.1.x');
  const prose = read('tools/engine/page/prose.mjs');
  assert.ok(!/was verified from primary text for this page/.test(prose));
});

test('citation_doi and DC.identifier are emitted whenever wiki_doi is set', () => {
  const head = read('quartz/components/Head.tsx');
  assert.match(head, /wikiDoi && <meta name="citation_doi"/);
  assert.match(head, /wikiDoi && <meta name="DC\.identifier"/);
  assert.match(head, /ingredientScholarly \? "Institute of Contaminant Standards"/);
  const fm = matter(read(OLIVE)).data;
  assert.equal(citationDoi({ wiki_doi: fm.wiki_doi }), '10.83376/hmi.ingredient.olive-oil');
  for (const f of ingredientFiles) {
    const d = matter(read(`wiki/ingredients/${f}`)).data;
    if (d.wiki_doi != null && String(d.wiki_doi).toLowerCase() !== 'null') assert.ok(citationDoi({ wiki_doi: d.wiki_doi }), f + ' has a wiki_doi that citation_doi cannot read');
  }
});

test('the legacy products olive oil page redirects to the ingredient page', () => {
  const redirects = JSON.parse(read('vercel.json')).redirects;
  const r = redirects.find(x => x.source === '/products/olive-oil');
  assert.equal(r?.destination, '/ingredients/olive-oil');
  assert.equal(r?.statusCode, 301);
});

test('the PDF generator uses American spelling and the institutional creator for ingredients', () => {
  const pdf = read('tools/pdf/scholarly-pdf.mjs');
  assert.ok(!/Status and licence/.test(pdf));
  assert.ok(!/operated separately/.test(pdf));
  assert.match(pdf, /Institute of Contaminant Standards\. \(/);
});
