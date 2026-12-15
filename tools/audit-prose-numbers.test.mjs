import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import {
  extractUnitNumbers, parseRows, analytesIn, matchesLive, auditPage, runAudit, loadAllowlist, scopedProse,
} from './audit-prose-numbers.mjs'

const SCRIPT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'audit-prose-numbers.mjs')

const row = (analyte, n, form, value, text = value + ' µg/kg (median)') =>
  '<tr id="hmi-occurrence-x-' + analyte + '-' + n + '" data-occurrence-row data-source="who-gemsfood-heavy-metal-contaminants" data-form="x: ' + form + '" data-level="direct" data-value="' + value + '">' +
  '<td>' + form + '</td><td>EURO 2016</td><td>' + text + '</td><td>1</td></tr>'

function makeRoot(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'prose-numbers-'))
  for (const [rel, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true })
    fs.writeFileSync(path.join(root, rel), content)
  }
  return root
}

const FRONT = [
  '---', 'title: X', 'section_headings:', '  summary: X overview', '  occurrence: X profile', '  variation: Which forms and regions measured lower',
  '  processing: Processing', '  testing: Testing X', 'ingredient_chrome:', '  key_evidence:', '  - label: Key', '    text: KEYTEXT', '---', '',
].join('\n')

function page({ rows, variation = '', processing = '', summary = '', testing = '', key = 'No number here.', extra = '' }) {
  return FRONT.replace('KEYTEXT', key) + '# X\n\n' +
    '<section class="hmi-quick-read" data-hmi-quick-read><p>' + summary + '</p></section>\n\n' +
    '## X overview\n\n' + summary + '\n\n## X profile\n\n<!-- BEGIN: hmi-fda-tds-occurrence -->\n<table><tbody>' + rows.join('') + '</tbody></table>\n<!-- END: hmi-fda-tds-occurrence -->\n\n' +
    '## Which forms and regions measured lower\n\n' + variation + '\n\n## Processing\n\n' + processing + '\n\n## Testing X\n\n' + testing + '\n' + extra
}

test('extracts only unit-bearing numbers, reads ranges and thousands, ignores years, percentages, counts and intake units', () => {
  const t = 'In 2019, 45% of 12 samples were over; lead was 9 µg/kg, against 16 µg/kg; between 0.85 and 5.15 µg/kg; 3,000 ug/kg; 0.5 mg/kg; 11 to 12 ppb; EDI 0.0122 ug/kg-bw/day; 2 mg/kg bw.'
  const got = extractUnitNumbers(t).map((n) => n.token + ' ' + n.unit)
  assert.deepEqual(got, ['9 µg/kg', '16 µg/kg', '0.85 µg/kg', '5.15 µg/kg', '3,000 ug/kg', '0.5 mg/kg', '11 ppb', '12 ppb'])
  assert.equal(extractUnitNumbers('3,000 µg/kg')[0].value, 3000)
})

test('reads live rows with printed values, bounds and data-value attributes', () => {
  const rows = parseRows(row('Cd', 0, 'X, as sold', '16') + row('Pb', 0, 'X, as sold', '', 'median 2–10 µg/kg (bounds)'))
  assert.equal(rows.length, 2)
  assert.equal(rows[0].analyte, 'Cd')
  assert.deepEqual(rows[0].values, [16, 16])
  assert.deepEqual(rows[1].values, [2, 10])
})

test('a sentence whose value left the page is an orphan (salsa Cd-3 case)', () => {
  const root = makeRoot({
    'wiki/ingredients/x.md': page({
      rows: [row('Cd', 0, 'X, as sold', '16')],
      processing: 'X, cooked had cadmium lower at 9 µg/kg, against 16 µg/kg for the unprocessed form in the same group.',
    }),
  })
  const res = auditPage(root, 'wiki/ingredients/x.md')
  assert.equal(res.orphans.length, 1)
  assert.equal(res.orphans[0].number, '9 µg/kg')
  assert.match(res.orphans[0].scope, /^processing/)
})

test('the same sentence passes while the row is on the page', () => {
  const root = makeRoot({
    'wiki/ingredients/x.md': page({
      rows: [row('Cd', 0, 'X, as sold', '16'), row('Cd', 1, 'X, cooked', '9')],
      processing: 'X, cooked had cadmium lower at 9 µg/kg, against 16 µg/kg for the unprocessed form in the same group.',
    }),
  })
  assert.deepEqual(auditPage(root, 'wiki/ingredients/x.md').orphans, [])
})

test('matching follows the stated rounding of the prose', () => {
  const live = [{ analyte: 'Cd', value: 15.64 }]
  const num = (t) => extractUnitNumbers(t)[0]
  assert.equal(matchesLive(num('16 µg/kg'), live), true)
  assert.equal(matchesLive(num('15.6 µg/kg'), live), true)
  assert.equal(matchesLive(num('15.64 µg/kg'), live), true)
  assert.equal(matchesLive(num('15.7 µg/kg'), live), false)
  assert.equal(matchesLive(num('16.0 µg/kg'), live), false)
})

test('an analyte named in the sentence only matches live values of that analyte', () => {
  assert.deepEqual([...analytesIn('For cadmium, the median was 9 µg/kg')], ['Cd'])
  assert.deepEqual([...analytesIn('Pb and total arsenic')].sort(), ['Pb', 'tAs'])
  const root = makeRoot({
    'wiki/ingredients/x.md': page({
      rows: [row('Pb', 0, 'X, as sold', '9'), row('Cd', 0, 'X, as sold', '16')],
      variation: 'The cadmium median was 9 µg/kg. The lead median was 9 µg/kg. A value with no analyte named is 9 µg/kg.',
    }),
  })
  const res = auditPage(root, 'wiki/ingredients/x.md')
  assert.equal(res.orphans.length, 1)
  assert.match(res.orphans[0].context, /cadmium median was 9/)
})

test('mg/kg and µg/kg compare after a factor of 1000, ppb equals µg/kg; nothing is rewritten', () => {
  const root = makeRoot({
    'wiki/ingredients/x.md': page({
      rows: [row('Pb', 0, 'X, as sold', '20')],
      variation: 'Lead was 0.02 mg/kg in one report and 20 ppb in another, but 0.2 mg/kg in a third.',
    }),
  })
  const res = auditPage(root, 'wiki/ingredients/x.md')
  assert.deepEqual(res.orphans.map((o) => o.number), ['0.2 mg/kg'])
})

test('only the scoped prose is read: synopsis, summary, occurrence, variation, processing, key evidence', () => {
  const raw = page({
    rows: [row('Pb', 0, 'X, as sold', '20')],
    summary: 'Summary 111 µg/kg.', variation: 'Variation 222 µg/kg.', processing: 'Processing 333 µg/kg.',
    testing: 'Testing 999 µg/kg is out of scope.', key: 'Key 444 µg/kg.',
    extra: '\n## References\n\n888 µg/kg\n',
  })
  const nums = scopedProse(raw).flatMap((p) => extractUnitNumbers(p.text).map((n) => n.token))
  assert.deepEqual([...new Set(nums)].sort(), ['111', '222', '333', '444'])
})

test('tables, drawers, generated blocks and citation cards are not prose', () => {
  const root = makeRoot({
    'wiki/ingredients/x.md': page({
      rows: [row('Pb', 0, 'X, as sold', '20')],
      variation: 'Lead was 20 µg/kg.<sup class="cite">[[sources/a|1]]<span class="cite-card">Cited 777 µg/kg</span></sup>\n\n<details><summary>d</summary>666 µg/kg</details>\n\n<table><tr><td>555 µg/kg</td></tr></table>',
    }),
  })
  assert.deepEqual(auditPage(root, 'wiki/ingredients/x.md').orphans, [])
})

test('a pooled reference block counts only while its analyte and form still have a live row', () => {
  const block = (analyte, form, q1, med, q3) => '<details data-baseline-fallback><summary>HMI x ' + analyte + ' reference · ' + form + '</summary><div><p>Reference and scope</p><table><tbody><tr><td>Primary HMI reference</td><td>' + q1 + '</td><td>' + med + '</td><td>' + q3 + '</td></tr></tbody></table></div></details>\n'
  const root = makeRoot({
    'wiki/ingredients/x.md': page({
      rows: [row('Cd', 0, 'X, as sold', '16')],
      variation: 'For cadmium in x, as sold, the reference median was 12.5 µg/kg. For cadmium in x, cooked, the reference median was 9 µg/kg.',
      extra: '\n' + block('Cd', 'X, as sold', '10', '12.5', '16') + block('Cd', 'X, cooked', '7', '9', '11'),
    }),
  })
  const res = auditPage(root, 'wiki/ingredients/x.md')
  assert.deepEqual(res.orphans.map((o) => o.number), ['9 µg/kg'])
})

test('pages without occurrence rows are not audited', () => {
  const root = makeRoot({ 'wiki/ingredients/y.md': FRONT + '# Y\n\n## Which forms and regions measured lower\n\n99 µg/kg\n' })
  assert.equal(auditPage(root, 'wiki/ingredients/y.md'), null)
})

test('the allowlist takes only a cited regulatory limit, with a real source the page cites', () => {
  const body = page({
    rows: [row('Pb', 0, 'X, as sold', '20')],
    variation: 'Lead was 20 µg/kg. The Codex maximum level is 0.3 mg/kg.[[sources/codex-x|1]]',
  })
  const entry = { page: 'wiki/ingredients/x.md', value: '0.3', unit: 'mg/kg', kind: 'regulatory-limit', source_id: 'codex-x', reason: 'Codex ML for lead, cited' }
  const root = makeRoot({
    'wiki/ingredients/x.md': body,
    'wiki/sources/codex-x.md': '---\ntype: source\n---\n',
    'data/evidence/prose-number-allowlist.json': JSON.stringify({ entries: [entry] }),
  })
  assert.deepEqual(loadAllowlist(root).errors, [])
  assert.equal(runAudit(root).failing.length, 0)

  const bad = (e) => makeRoot({ 'wiki/ingredients/x.md': body, 'wiki/sources/codex-x.md': '---\n---\n', 'data/evidence/prose-number-allowlist.json': JSON.stringify({ entries: [e] }) })
  assert.match(loadAllowlist(bad({ ...entry, kind: 'study-result' })).errors[0], /regulatory-limit/)
  assert.match(loadAllowlist(bad({ ...entry, source_id: 'missing' })).errors[0], /does not exist/)
  assert.match(loadAllowlist(bad({ ...entry, reason: '' })).errors[0], /reason and source_id/)
  const uncited = makeRoot({ 'wiki/ingredients/x.md': body.replace('[[sources/codex-x|1]]', ''), 'wiki/sources/codex-x.md': '---\n---\n', 'data/evidence/prose-number-allowlist.json': JSON.stringify({ entries: [entry] }) })
  assert.match(loadAllowlist(uncited).errors[0], /does not cite/)
  // a value that is not allowlisted still fails
  const other = makeRoot({ 'wiki/ingredients/x.md': body, 'wiki/sources/codex-x.md': '---\n---\n', 'data/evidence/prose-number-allowlist.json': JSON.stringify({ entries: [{ ...entry, value: '0.5' }] }) })
  assert.equal(runAudit(other).failing.length, 1)
})

test('CLI exits 1 on an orphan, 0 with --warn-only, 0 on a clean tree', () => {
  const orphan = makeRoot({ 'wiki/ingredients/x.md': page({ rows: [row('Cd', 0, 'X, as sold', '16')], processing: 'Cadmium was 9 µg/kg here.' }) })
  const clean = makeRoot({ 'wiki/ingredients/x.md': page({ rows: [row('Cd', 0, 'X, as sold', '16')], processing: 'Cadmium was 16 µg/kg here.' }) })
  const run = (root, ...args) => spawnSync(process.execPath, [SCRIPT, '--root', root, ...args], { encoding: 'utf8' })
  const failed = run(orphan)
  assert.equal(failed.status, 1)
  assert.match(failed.stdout, /FAIL wiki\/ingredients\/x\.md \(1 orphan number, 0 stale counts\)/)
  assert.equal(run(orphan, '--warn-only').status, 0)
  assert.match(run(orphan, '--warn-only').stdout, /warn-only/)
  assert.equal(run(clean).status, 0)
  assert.equal(JSON.parse(run(orphan, '--json').stdout).failing[0].orphans[0].number, '9 µg/kg')
})

test('a stale aggregate count in the prose fails the page even when every unit number matches', () => {
  const root = makeRoot({
    'wiki/ingredients/x.md': page({ rows: [row('Pb', 0, 'X as sold', 4)], summary: 'X in the HMI library has 9 reported results for lead from 4 sources.' }),
    'wiki/ingredients/y.md': page({ rows: [row('Pb', 0, 'X as sold', 4)], summary: 'X in the HMI library has 1 reported result for lead from 1 source.' }),
  })
  const res = runAudit(root)
  assert.deepEqual(res.failing.map((f) => f.page), ['wiki/ingredients/x.md'])
  assert.equal(res.failing[0].orphans.length, 0)
  assert.equal(res.failing[0].staleCounts[0].kind, 'results-and-sources')
  assert.match(res.failing[0].staleCounts[0].expected, /has 1 reported result for lead from 1 source\./)
})
