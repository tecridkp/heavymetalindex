import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { readLiveRows, refreshProseCounts } from './lib/prose-counts.mjs'
import { refreshPages } from './build-prose-counts.mjs'

const GEMS = 'who-gemsfood-heavy-metal-contaminants'
// One occurrence row and its evidence drawer, in the shape the page generator writes.
function row(slug, sym, i, { value, bound, region, n, source = GEMS, form = 'Salsa as sold' }) {
  const finding = value !== undefined ? value + ' µg/kg (median)' : '< ' + bound + ' µg/kg'
  const tr = '<tr id="hmi-occurrence-' + slug + '-' + sym + '-' + i + '" data-occurrence-row data-source="' + source + '" data-form="' + slug + ': ' + form + '" data-level="low"' +
    (value !== undefined ? ' data-value="' + value + '"' : '') + '><td data-row-scope><strong>' + region + '</strong> 2010</td><td data-row-finding>' + finding + '</td></tr>'
  const drawer = '<div data-evidence-content><p>' + Math.max(1, n - 1) + ' of ' + n + ' detected</p></div>'
  return { tr, drawer }
}
function page(rows, prose) {
  return '---\ntitle: Salsa\n---\n' + prose + '\n<table><tbody>' + rows.map((r) => r.tr).join('') + '</tbody></table>\n' + rows.map((r) => r.drawer).join('\n') + '\n'
}
const SYM = { Pb: 'lead', Cd: 'cadmium' }
const three = [
  row('salsa', 'Pb', 0, { value: 4, region: 'EURO', n: 10 }),
  row('salsa', 'Pb', 1, { value: 9, region: 'PAHO', n: 20 }),
  row('salsa', 'Cd', 2, { value: 3, region: 'EURO', n: 5, source: 'other-source' }),
]

test('readLiveRows reads analyte, source, form, region, value and the drawer result count', () => {
  const rows = readLiveRows(page(three, ''))
  assert.equal(rows.length, 3)
  assert.deepEqual([rows[0].analyte, rows[0].region, rows[0].value, rows[0].n, rows[0].form], ['Pb', 'EURO', 4, 10, 'Salsa as sold'])
  assert.equal(rows[2].source, 'other-source')
})

test('a stale result and source count is replaced by the live row and source counts', () => {
  const prose = 'Salsa in the HMI library has 15 reported results for lead and cadmium from 5 sources.\nQuick read, in 15 results from 5 sources.'
  const r = refreshProseCounts(page(three, prose))
  assert.match(r.body, /has 3 reported results for lead and cadmium from 2 sources\./)
  assert.match(r.body, /, in 3 results from 2 sources\./)
  assert.equal(r.changes.length, 2)
})

test('singular wording and thousands separators follow the live counts', () => {
  const one = [row('salsa', 'Pb', 0, { value: 4, region: 'EURO', n: 10 })]
  assert.match(refreshProseCounts(page(one, 'x has 1,500 reported results for lead from 4 sources.')).body, /has 1 reported result for lead from 1 source\./)
})

test('the GEMS monitoring sentence takes results, regions and the from-to range from live rows', () => {
  const prose = 'WHO GEMS/Food submissions reported lead in Salsa as sold from 99 results in 7 reporting regions, with subgroup medians from 1 to 500 µg/kg.'
  const r = refreshProseCounts(page(three, prose))
  assert.match(r.body, /from 30 results in 2 reporting regions, with subgroup medians from 4 to 9 µg\/kg\./)
  assert.equal(r.changes[0].kind, 'gems-monitoring')
})

test('pulling the high row moves the range to one median and the counts follow', () => {
  const prose = 'WHO GEMS/Food submissions reported lead in Salsa as sold from 30 results in 2 reporting regions, with subgroup medians from 4 to 9 µg/kg.'
  const pulled = page([three[0], three[2]], prose)
  assert.match(refreshProseCounts(pulled).body, /from 10 results in 1 reporting region, with a subgroup median of 4 µg\/kg\./)
})

test('the follow-on metal sentence is rewritten with the live range and count', () => {
  const prose = 'For lead, GEMS/Food gave subgroup medians from 1 to 500 µg/kg from 12 results.'
  assert.match(refreshProseCounts(page(three, prose)).body, /For lead, GEMS\/Food gave subgroup medians from 4 to 9 µg\/kg from 30 results\./)
})

test('non-detect rows give a "below" range from the bounds on the page', () => {
  const rows = [row('salsa', 'Pb', 0, { bound: 2, region: 'EURO', n: 10 }), row('salsa', 'Pb', 1, { bound: 5, region: 'PAHO', n: 10 })]
  const prose = 'WHO GEMS/Food submissions reported lead in Salsa as sold from 1 results in 1 reporting regions, with a subgroup median of 3 µg/kg.'
  assert.match(refreshProseCounts(page(rows, prose)).body, /from 20 results in 2 reporting regions, with subgroup medians below 5 µg\/kg, mostly non-detects\./)
})

test('a sentence whose metal has no live GEMS row is unfixable and left untouched', () => {
  const prose = 'WHO GEMS/Food submissions reported mercury in Salsa as sold from 9 results in 2 reporting regions, with subgroup medians from 1 to 2 µg/kg.'
  const r = refreshProseCounts(page(three, prose))
  assert.equal(r.body, page(three, prose))
  assert.equal(r.unfixable.length, 1)
})

test('drawers that do not line up with the rows leave result counts underivable, never guessed', () => {
  const broken = page(three, 'WHO GEMS/Food submissions reported lead in Salsa as sold from 9 results in 2 reporting regions, with subgroup medians from 4 to 9 µg/kg.').replace(three[2].drawer, '')
  const r = refreshProseCounts(broken)
  assert.equal(r.unfixable.length, 1)
  assert.match(r.unfixable[0].reason, /not on the page rows/)
})

test('regional medians are verified against live rows: a cited pulled row is unfixable', () => {
  const ok = 'Among GEMS/Food reporting regions, Salsa as sold had the lowest lead subgroup median in EURO (4 µg/kg) and the highest in PAHO (9 µg/kg); x.'
  assert.equal(refreshProseCounts(page(three, ok)).unfixable.length, 0)
  const stale = ok.replace('PAHO (9 µg/kg)', 'WPRO (2,890 µg/kg)')
  const r = refreshProseCounts(page(three, stale))
  assert.equal(r.unfixable.length, 1)
  assert.match(r.unfixable[0].reason, /WPRO/)
  assert.equal(r.body, page(three, stale))
})

test('an up-to-date page is returned unchanged and a page without rows is skipped', () => {
  const prose = 'Salsa in the HMI library has 3 reported results for lead and cadmium from 2 sources.'
  const r = refreshProseCounts(page(three, prose))
  assert.equal(r.changes.length, 0)
  assert.equal(r.body, page(three, prose))
  assert.equal(refreshProseCounts('no rows here, has 9 reported results for lead from 4 sources.').changes.length, 0)
})

test('the writer refreshes pages with --apply semantics and a dry run writes nothing', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'prose-counts-'))
  fs.mkdirSync(path.join(root, 'wiki/ingredients'), { recursive: true })
  const file = path.join(root, 'wiki/ingredients/salsa.md')
  const stale = page(three, 'Salsa in the HMI library has 15 reported results for lead and cadmium from 5 sources.')
  fs.writeFileSync(file, stale)
  const dry = refreshPages(root, ['wiki/ingredients/salsa.md'])
  assert.equal(dry.length, 1)
  assert.equal(fs.readFileSync(file, 'utf8'), stale)
  refreshPages(root, ['wiki/ingredients/salsa.md'], { apply: true })
  assert.match(fs.readFileSync(file, 'utf8'), /has 3 reported results/)
  assert.equal(refreshPages(root, ['wiki/ingredients/salsa.md']).length, 0)
})
