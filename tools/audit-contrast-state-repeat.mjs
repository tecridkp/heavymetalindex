#!/usr/bin/env node
/**
 * tools/audit-contrast-state-repeat.mjs
 *
 * Flags contrast prose that repeats a processing state the form label already names,
 * e.g. "Raspberries, frozen from frozen product, ..." or "frozen shrimp from frozen product (...)".
 * The generator (tools/engine/page/prose.mjs, contrastPlace) drops the repeated
 * " from <state> product" when the form label names that state.
 *
 * Scans all wiki markdown and html files (markdown and rendered HTML text). Exit 1 when any hit is found,
 * unless --warn is given (report only).
 *
 *   node tools/audit-contrast-state-repeat.mjs [--warn] [--json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTRAST_STATE_WORDS } from './engine/page/prose.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const states = CONTRAST_STATE_WORDS.join('|');
// "<label words> from <state> product": the label is the text before " from", back to a sentence boundary.
const re = new RegExp(String.raw`\bfrom\s+(${states})\s+products?\b`, 'gi');

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.isFile() && /\.(md|html)$/.test(e.name)) yield p;
  }
}

export function findRepeats(text) {
  const plain = text.replace(/<[^>]+>/g, '');
  const hits = [];
  for (const m of plain.matchAll(re)) {
    const state = m[1].toLowerCase();
    const before = plain.slice(Math.max(0, m.index - 80), m.index);
    // label = tail of the clause before " from"
    const label = before.split(/[.!?;:]\s|\]\]|→|\n/).pop().trim();
    if (new RegExp(String.raw`\b${state}\b`, 'i').test(label)) {
      hits.push({ state, text: `${label} ${plain.slice(m.index, m.index + 60).split(/(?<=\.)\s/)[0]}`.replace(/\s+/g, ' ') });
    }
  }
  return hits;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const results = [];
  for (const f of walk(path.join(root, 'wiki'))) {
    const hits = findRepeats(fs.readFileSync(f, 'utf8'));
    if (hits.length) results.push({ file: path.relative(root, f), hits });
  }
  const total = results.reduce((n, r) => n + r.hits.length, 0);
  if (args.has('--json')) console.log(JSON.stringify({ total, results }, null, 2));
  else {
    for (const r of results) for (const h of r.hits) console.log(`${r.file}: [${h.state}] ${h.text}`);
    console.log(`contrast-state-repeat: ${total} hit(s) on ${results.length} file(s)`);
  }
  process.exit(total && !args.has('--warn') ? 1 : 0);
}
