#!/usr/bin/env node
// build-prose-counts.mjs
// Rewrites the aggregate counts in generated occurrence-page prose from the page's live data rows (result
// counts, source counts, region counts, from-to subgroup median ranges, lowest and highest regional medians), so a
// pulled row never leaves a carried-over number. The derivation lives in tools/lib/prose-counts.mjs.
//
//   node tools/build-prose-counts.mjs            report what would change (dry run, writes nothing)
//   node tools/build-prose-counts.mjs --apply    write the refreshed counts (pipeline writer step, every build)
//   node tools/build-prose-counts.mjs --check    exit 1 when any count is stale or cannot be derived
//   options: --json, --page wiki/ingredients/x.md (repeatable), --root <dir>
// A sentence whose metal and form have no live row left is not rewritten; it is listed as "unfixable" and the
// prose-number audit fails it.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { refreshProseCounts } from './lib/prose-counts.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))

export function listOccurrencePages(root) {
  const out = []
  for (const dir of ['wiki/ingredients', 'wiki/products']) {
    const abs = path.join(root, dir)
    if (!fs.existsSync(abs)) continue
    for (const f of fs.readdirSync(abs).sort()) if (f.endsWith('.md')) out.push(dir + '/' + f)
  }
  return out
}

export function refreshPages(root, pages, { apply = false } = {}) {
  const results = []
  for (const rel of pages) {
    const file = path.join(root, rel)
    const raw = fs.readFileSync(file, 'utf8')
    if (!raw.includes('data-occurrence-row')) continue
    const r = refreshProseCounts(raw)
    if (!r.changes.length && !r.unfixable.length) continue
    if (apply && r.changes.length) fs.writeFileSync(file, r.body)
    results.push({ page: rel, changes: r.changes, unfixable: r.unfixable })
  }
  return results
}

function main() {
  const args = process.argv.slice(2)
  if (args.includes('--apply') && process.env.HMI_SKIP_PROSE_COUNTS === '1') { console.log('prose counts: skipped (HMI_SKIP_PROSE_COUNTS=1)'); return }
  const flag = (n) => args.includes(n)
  const rootArg = args.indexOf('--root')
  const root = path.resolve(rootArg >= 0 ? args[rootArg + 1] : path.join(HERE, '..'))
  const pages = args.filter((a, i) => args[i - 1] === '--page')
  const results = refreshPages(root, pages.length ? pages : listOccurrencePages(root), { apply: flag('--apply') })
  const changed = results.filter((r) => r.changes.length), unfixable = results.filter((r) => r.unfixable.length)
  if (flag('--json')) console.log(JSON.stringify({ pagesChanged: changed.length, pagesUnfixable: unfixable.length, results }, null, 2))
  else {
    for (const r of results) {
      for (const c of r.changes) console.log((flag('--apply') ? 'REFRESHED ' : 'STALE ') + r.page + ' [' + c.kind + ']\n  - ' + c.before + '\n  + ' + c.after)
      for (const u of r.unfixable) console.log('UNFIXABLE ' + r.page + ' [' + u.kind + '] ' + u.reason + '\n  ' + u.sentence)
    }
    console.log('prose counts: ' + changed.length + ' page(s) ' + (flag('--apply') ? 'refreshed' : 'with stale counts') + ', ' + unfixable.length + ' page(s) with a sentence that has no live rows')
  }
  process.exit(flag('--check') && results.length ? 1 : 0)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
