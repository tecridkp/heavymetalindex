import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  slugFromFile,
  countOccurrenceRows,
  extractAndRemoveBaselines,
  stripAriaControlsFromButtons,
  extractAndRemoveDots,
  extractAndRemoveRiceChunks,
  processFile,
} from './shrink-occurrence-tables.mjs';

// ─── helpers ──────────────────────────────────────────────────────────────────

function minimalPage(slug, inner = '', marker = '') {
  return `---
title: ${slug}
ingredient_presentation: rice-shared-v1
---
<div class="hmi-analyte-explorer"${marker}>${inner}</div>
<!-- BEGIN: hmi-source-legend -->
`;
}

// ─── slugFromFile ─────────────────────────────────────────────────────────────

test('slugFromFile strips directory and .md extension', () => {
  assert.equal(slugFromFile('/wiki/ingredients/mushrooms.md'), 'mushrooms');
  assert.equal(slugFromFile('rice.md'), 'rice');
});

// ─── countOccurrenceRows ──────────────────────────────────────────────────────

test('countOccurrenceRows counts data-occurrence-row occurrences', () => {
  const html = '<tr data-occurrence-row><td>a</td></tr><tr data-occurrence-row><td>b</td></tr>';
  assert.equal(countOccurrenceRows(html), 2);
  assert.equal(countOccurrenceRows('<tr><td>no match</td></tr>'), 0);
});

// ─── extractAndRemoveBaselines ────────────────────────────────────────────────

const BASELINE_BLOCK = `<details class="hmi-drawer-disclosure" data-baseline-fallback id="hmi-reference-lead"><summary>Lead</summary><div data-baseline-reference-template="lead"><p>Q1 0.5.</p></div></details>`;

test('extractAndRemoveBaselines removes blocks and captures by id', () => {
  const content = `before\n${BASELINE_BLOCK}\nafter`;
  const { modifiedContent, baselines } = extractAndRemoveBaselines(content);
  assert.equal(baselines.size, 1);
  assert.ok(baselines.has('hmi-reference-lead'));
  assert.match(baselines.get('hmi-reference-lead'), /data-baseline-fallback/);
  assert.match(baselines.get('hmi-reference-lead'), /Q1 0\.5/);
  assert.ok(!modifiedContent.includes('data-baseline-fallback'));
  assert.ok(!modifiedContent.includes('Q1 0.5'));
  assert.match(modifiedContent, /before/);
  assert.match(modifiedContent, /after/);
});

test('extractAndRemoveBaselines handles multiple blocks', () => {
  const block2 = `<details class="hmi-drawer-disclosure" data-baseline-fallback id="hmi-reference-cd"><summary>Cd</summary><div data-baseline-reference-template="cd"><p>Q1 0.1.</p></div></details>`;
  const content = `${BASELINE_BLOCK}${block2}`;
  const { modifiedContent, baselines } = extractAndRemoveBaselines(content);
  assert.equal(baselines.size, 2);
  assert.ok(baselines.has('hmi-reference-lead'));
  assert.ok(baselines.has('hmi-reference-cd'));
  assert.ok(!modifiedContent.includes('data-baseline-fallback'));
});

test('extractAndRemoveBaselines handles nested details inside baseline block', () => {
  const nestedBlock = `<details class="hmi-drawer-disclosure" data-baseline-fallback id="hmi-reference-nested"><summary>Nested</summary><details><summary>Inner</summary></details></details>`;
  const { modifiedContent, baselines } = extractAndRemoveBaselines(nestedBlock);
  assert.equal(baselines.size, 1);
  assert.ok(!modifiedContent.includes('<details'));
});

test('extractAndRemoveBaselines is idempotent on content with no baseline blocks', () => {
  const content = '<div>no baselines here</div>';
  const { modifiedContent, baselines } = extractAndRemoveBaselines(content);
  assert.equal(modifiedContent, content);
  assert.equal(baselines.size, 0);
});

// ─── stripAriaControlsFromButtons ────────────────────────────────────────────

test('stripAriaControlsFromButtons removes aria-controls from hmi-form-toggle', () => {
  const content = `<button type="button" class="hmi-form-toggle" aria-expanded="true" aria-controls="row-1 row-2 row-3">Toggle</button>`;
  const result = stripAriaControlsFromButtons(content);
  assert.ok(!result.includes('aria-controls="row-1'));
  assert.match(result, /data-aria-controls-stripped/);
  assert.match(result, /aria-expanded="true"/);
  assert.match(result, /hmi-form-toggle/);
});

test('stripAriaControlsFromButtons removes aria-controls from data-toggle-analyte', () => {
  const content = `<button type="button" data-toggle-analyte aria-expanded="true" aria-controls="row-a row-b">Analyte</button>`;
  const result = stripAriaControlsFromButtons(content);
  assert.ok(!result.includes('aria-controls="row-a'));
  assert.match(result, /data-aria-controls-stripped/);
});

test('stripAriaControlsFromButtons leaves other buttons unchanged', () => {
  const content = `<button type="button" aria-controls="dialog-1">Other</button>`;
  const result = stripAriaControlsFromButtons(content);
  assert.equal(result, content);
});

test('stripAriaControlsFromButtons is idempotent when no aria-controls present', () => {
  const content = `<button type="button" class="hmi-form-toggle" aria-expanded="true" data-aria-controls-stripped>Toggle</button>`;
  const result = stripAriaControlsFromButtons(content);
  assert.equal(result, content);
});

// ─── extractAndRemoveDots ─────────────────────────────────────────────────────

const DOT_CONTENT = `<tbody data-analyte-group="Lead (Pb)"><tr class="hmi-form-group" data-form-group="Mushroom powder"><td><div class="hmi-form-strip"><span class="hmi-form-rule"></span><span class="hmi-form-band" style="left:10%"></span><span class="hmi-form-dot hmi-form-dot-low" style="left:5%"></span><span class="hmi-form-dot hmi-form-dot-moderate" style="left:15%"></span></div><div class="hmi-form-ticks"><span>0</span></div></td></tr></tbody>`;

test('extractAndRemoveDots extracts dot spans by analyte+form key', () => {
  const { modifiedContent, dots } = extractAndRemoveDots(DOT_CONTENT);
  assert.equal(dots.size, 1);
  const key = 'Lead (Pb)||Mushroom powder';
  assert.ok(dots.has(key), `expected key "${key}"`);
  const dotsHtml = dots.get(key);
  assert.match(dotsHtml, /hmi-form-dot-low/);
  assert.match(dotsHtml, /hmi-form-dot-moderate/);
  assert.ok(!modifiedContent.includes('hmi-form-dot-low'));
  assert.ok(!modifiedContent.includes('hmi-form-dot-moderate'));
});

test('extractAndRemoveDots preserves rule, band, and ticks', () => {
  const { modifiedContent } = extractAndRemoveDots(DOT_CONTENT);
  assert.match(modifiedContent, /hmi-form-rule/);
  assert.match(modifiedContent, /hmi-form-band/);
  assert.match(modifiedContent, /hmi-form-ticks/);
});

test('extractAndRemoveDots is idempotent on content with no dots', () => {
  const content = '<div>no dots here</div>';
  const { modifiedContent, dots } = extractAndRemoveDots(content);
  assert.equal(modifiedContent, content);
  assert.equal(dots.size, 0);
});

// ─── extractAndRemoveRiceChunks ───────────────────────────────────────────────

// Valid base64 encoding of {"version":1,"parts":["a"],"fragments":[],"rows":[]}
const VALID_PAYLOAD_B64 = Buffer.from(
  JSON.stringify({ version: 1, parts: ['a'], fragments: [], rows: [] }),
  'utf8'
).toString('base64');

const RICE_CHUNK_DIV = `<div hidden data-explorer-chunk="0">\n<script type="application/octet-stream" data-encoding="base64">${VALID_PAYLOAD_B64}</script>\n<div data-evidence-content><p>Evidence row 1.</p></div>\n</div>`;

test('extractAndRemoveRiceChunks removes inline script and adds data-src (dry-run)', () => {
  const content = RICE_CHUNK_DIV;
  const { modifiedContent, chunkCount } = extractAndRemoveRiceChunks(content, true, 'rice');
  assert.equal(chunkCount, 1);
  assert.ok(!modifiedContent.includes('<script'));
  assert.match(modifiedContent, /data-src="\/static\/data\/occurrence\/rice\.chunk-0\.json"/);
  // Evidence stays inline
  assert.match(modifiedContent, /data-evidence-content/);
  assert.match(modifiedContent, /Evidence row 1/);
});

test('extractAndRemoveRiceChunks handles multiple chunks (dry-run)', () => {
  const chunk1 = `<div hidden data-explorer-chunk="1">\n<script type="application/octet-stream" data-encoding="base64">${VALID_PAYLOAD_B64}</script>\n<div data-evidence-content><p>Row 2.</p></div>\n</div>`;
  const content = RICE_CHUNK_DIV + '\n' + chunk1;
  const { chunkCount } = extractAndRemoveRiceChunks(content, true, 'rice');
  assert.equal(chunkCount, 2);
});

test('extractAndRemoveRiceChunks skips already-externalized chunks', () => {
  const already = `<div hidden data-explorer-chunk="0" data-src="/static/data/occurrence/rice.chunk-0.json"><div data-evidence-content></div></div>`;
  const { modifiedContent, chunkCount } = extractAndRemoveRiceChunks(already, true, 'rice');
  assert.equal(chunkCount, 0);
  assert.equal(modifiedContent, already);
});

// ─── processFile idempotency (uses tmp dir) ───────────────────────────────────

test('processFile is idempotent: v2-marked pages return skipped on second call', (t) => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hmi-shrink-test-'));
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));
  // Create a minimal page with enough rows to trigger externalization,
  // but use dry-run so no sidecar files are written.
  const rows = Array.from({ length: 160 }, (_, i) =>
    `<tr data-occurrence-row data-form="Powder" id="row-${i}"><td>${i}</td></tr>`
  ).join('');
  const pageContent =
    `---\ntitle: test\ningredient_presentation: rice-shared-v1\n---\n` +
    `<div class="hmi-analyte-explorer"><table><tbody data-analyte-group="Lead">${rows}</tbody></table></div>\n` +
    `<!-- BEGIN: hmi-source-legend -->\n`;
  const tmpFile = path.join(tmpDir, 'test-ingredient.md');
  fs.writeFileSync(tmpFile, pageContent, 'utf8');

  // First run (dry-run to avoid needing a real static dir)
  const r1 = processFile(tmpFile, true);
  assert.equal(r1.applicable, true);
  assert.equal(r1.skipped, false);
  assert.equal(r1.changed, true);

  // Inject the v2 marker manually (simulating what a live run would write)
  const withMarker = pageContent.replace(
    '<div class="hmi-analyte-explorer">',
    '<div class="hmi-analyte-explorer" data-shrunk-occurrence="2">'
  );
  fs.writeFileSync(tmpFile, withMarker, 'utf8');

  const r2 = processFile(tmpFile, true);
  assert.equal(r2.applicable, true);
  assert.equal(r2.skipped, true);
  assert.equal(r2.changed, false);
});

test('processFile upgrades v1 marker to v2 and applies new passes', (t) => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hmi-shrink-v1-'));
  t.after(() => fs.rmSync(tmpDir, { recursive: true, force: true }));
  // A v1 page: has data-shrunk-occurrence="1" and a baseline block
  const pageContent =
    `---\ntitle: test\ningredient_presentation: rice-shared-v1\n---\n` +
    `<div class="hmi-analyte-explorer" data-shrunk-occurrence="1" data-rows-src="/static/data/occurrence/test-ingredient.rows.json" data-rows-count="0">` +
    `${BASELINE_BLOCK}</div>\n` +
    `<p class="hmi-occurrence-downloads">Full occurrence data: <a href="/static/data/occurrence/test-ingredient.rows.json">JSON</a> \xb7 <a href="/static/data/occurrence/test-ingredient.csv">CSV</a></p>\n` +
    `<!-- BEGIN: hmi-source-legend -->\n`;
  const tmpFile = path.join(tmpDir, 'test-ingredient.md');
  fs.writeFileSync(tmpFile, pageContent, 'utf8');

  const r = processFile(tmpFile, true);
  assert.equal(r.applicable, true);
  assert.equal(r.skipped, false);
  assert.equal(r.changed, true);
  assert.ok(r.baselineCount > 0, 'should have extracted at least one baseline');
  // dry-run does not write the file, so check content by running the transforms on the original
  // Verify the v2 marker would be applied by checking changed flag
  assert.ok(r.changed);
});
