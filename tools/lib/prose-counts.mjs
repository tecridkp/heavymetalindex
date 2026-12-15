// prose-counts.mjs
// Derives the aggregate counts in an occurrence page's generated prose from the page's live data rows, so a
// pulled or relabeled row cannot leave a stale count behind. Shared by tools/build-prose-counts.mjs (writer, runs
// on every build) and tools/audit-prose-numbers.mjs (read-only check).
//
// The sentence shapes are the ones tools/engine/page/prose.mjs writes. Numbers are formatted with the same
// helpers (fmt: three significant digits; plural: thousands separators), so a page the generator wrote and
// nothing pulled comes back unchanged.
//
// Live rows are the <tr id="hmi-occurrence-..." data-occurrence-row> rows in the Markdown. A GEMS/Food row's
// result count (the N in "k of N detected") sits in that row's evidence drawer, the k-th
// <div data-evidence-content> block, in row order. When the drawer count does not equal the row count the
// result counts are not derived and are reported as underivable, never guessed.
//
// Derived, per sentence template:
//   1. "<Food> in the HMI library has N reported results for <metals> from S sources."
//   2. Quick Read facet "..., in N results from S sources."
//   3. "WHO GEMS/Food submissions reported <metal> in <form> from N results in R reporting regions, with
//       subgroup medians from A to B µg/kg." (also "a subgroup median of A", "subgroup medians below U ... mostly non-detects")
//   4. "For <metal>, GEMS/Food gave subgroup medians from A to B µg/kg from N results."
//   5. Lowest and highest regional medians (verified, not rewritten: the generator filters on a sampling type the page
//      does not print). A cited region and value that is no longer a live row is returned as unfixable.
// A sentence whose metal and form have no live GEMS row left cannot be repaired by a count: it is returned as
// unfixable so the audit can fail it.
import { fmt, plural, ANALYTE_WORDS } from '../engine/page/common.mjs'

const GEMS = 'who-gemsfood-heavy-metal-contaminants'
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
const text = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const SYMBOL_OF = Object.fromEntries(Object.entries(ANALYTE_WORDS).map(([sym, word]) => [word, sym]))
const num = (s) => Number(String(s).replace(/,/g, ''))
const v = (x) => fmt(x) + ' µg/kg'

/** Live occurrence rows of a page body, with the result count n from the row's evidence drawer. */
export function readLiveRows(body) {
  const trs = [...body.matchAll(/<tr id="(hmi-occurrence-[^"]+)" data-occurrence-row([^>]*)>(.*?)<\/tr>/gs)]
  const starts = [...body.matchAll(/<div data-evidence-content>/g)].map((m) => m.index)
  const aligned = starts.length === trs.length
  return trs.map((m, k) => {
    const attrs = m[2]
    const analyte = (m[1].match(/^hmi-occurrence-.+-([A-Za-z_()-]+)-\d+$/) || [])[1] || ''
    const form = decode((attrs.match(/data-form="([^"]*)"/) || [])[1] || '').split(': ').slice(1).join(': ').trim()
    const scope = (m[3].match(/data-row-scope>(.*?)<\/td>/s) || [])[1] || ''
    const region = text((scope.match(/<strong>(.*?)<\/strong>/s) || [])[1] || '')
    const finding = text((m[3].match(/data-row-finding>(.*?)<\/td>/s) || [])[1] || '')
    const dv = (attrs.match(/data-value="([^"]*)"/) || [])[1]
    let n = null
    if (aligned) {
      const seg = body.slice(starts[k], starts[k + 1] ?? starts[k] + 12000)
      const d = seg.match(/(\d[\d,]*) of (\d[\d,]*) detected/)
      if (d) n = num(d[2])
    }
    // A row has a position target when it prints a point value or a bound; it is exact only for a point value.
    const exact = dv !== undefined && dv !== '' && Number.isFinite(Number(dv))
    let upper = null
    if (!exact) {
      const b = finding.match(/<\s*([\d.,]+)/) || finding.match(/[\d.,]+\s*[-–]\s*([\d.,]+)/)
      if (b) upper = num(b[1])
    }
    return {
      id: m[1], analyte, source: (attrs.match(/data-source="([^"]*)"/) || [])[1] || '', form, region,
      value: exact ? Number(dv) : null, upper, n, hasTarget: exact || upper !== null,
      targeted: /targeted/i.test(scope), hidden: /\bhidden\b/.test(attrs),
    }
  })
}

const sameForm = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase()
const gemsRows = (rows, sym, form) => rows.filter((r) => r.source === GEMS && r.analyte === sym && sameForm(r.form, form) && r.hasTarget)

function monitoringParts(main) {
  const exact = main.filter((r) => r.value !== null).map((r) => r.value)
  const uppers = main.map((r) => r.value ?? r.upper)
  const range = exact.length >= 2 ? 'subgroup medians from ' + fmt(Math.min(...exact)) + ' to ' + v(Math.max(...exact))
    : exact.length === 1 ? 'a subgroup median of ' + v(exact[0])
      : 'subgroup medians below ' + v(Math.max(...uppers)) + ', mostly non-detects'
  return { range, regions: new Set(main.map((r) => r.region)).size, n: main.every((r) => r.n !== null) ? main.reduce((s, r) => s + r.n, 0) : null }
}

const RANGE = 'subgroup medians from [\\d.,]+ to [\\d.,]+ µg\\/kg|a subgroup median of [\\d.,]+ µg\\/kg|subgroup medians below [\\d.,]+ µg\\/kg, mostly non-detects'
const T = {
  library: /(has )([\d,]+) (reported results?)( for [^.<]*? from )([\d,]+) (sources?)(\.)/g,
  facet: /(, in )([\d,]+) (results?)( from )([\d,]+) (sources?)(\.)/g,
  gemsFirst: new RegExp('(WHO GEMS\\/Food submissions reported )([^<.]+?) in ([^<]+?) from (?:[\\d,]+ results?|its submissions) in [\\d,]+ reporting regions?, with (' + RANGE + ')\\.', 'g'),
  gemsNext: new RegExp('(For )([^<.,]+?)(, GEMS\\/Food gave )(' + RANGE + ') from (?:[\\d,]+ results?|its submissions)\\.', 'g'),
  regionFirst: /(Among GEMS\/Food reporting regions, )([^<]+?) had the lowest ([^<]+?) subgroup median in (\S+) \(([\d.,]+) µg\/kg\) and the highest in (\S+) \(([\d.,]+) µg\/kg\)/g,
  regionNext: /(For )([^<.,]+?)(, the lowest regional median was in )(\S+) \(([\d.,]+) µg\/kg\) and the highest in (\S+) \(([\d.,]+) µg\/kg\)(\.)/g,
}

/**
 * Recompute every derived count in body from its live rows.
 * Returns { body, changes: [{ kind, before, after }], unfixable: [{ kind, sentence, reason }] }.
 */
export function refreshProseCounts(body) {
  const rows = readLiveRows(body)
  const changes = [], unfixable = []
  if (!rows.length) return { body, changes, unfixable }
  const log = (kind, before, after) => { if (before !== after) changes.push({ kind, before, after }) }
  const bad = (kind, sentence, reason) => unfixable.push({ kind, sentence, reason })
  const sources = new Set(rows.map((r) => r.source)).size
  let out = body

  out = out.replace(T.library, (all, a, n, w, mid, s, sw, dot) => {
    const res = a + plural(rows.length, 'reported result') + mid + plural(sources, 'source') + dot
    log('results-and-sources', all, res); return res
  })
  out = out.replace(T.facet, (all, a, n, w, mid, s, sw, dot) => {
    const res = a + plural(rows.length, 'result') + mid + plural(sources, 'source') + dot
    log('results-and-sources', all, res); return res
  })
  out = out.replace(T.gemsFirst, (all, lead, metal, form) => {
    const sym = SYMBOL_OF[metal]
    const main = sym ? gemsRows(rows, sym, form) : []
    if (!main.length) { bad('gems-monitoring', all, 'no live GEMS/Food row for ' + metal + ' in ' + form); return all }
    const p = monitoringParts(main)
    if (p.n === null) { bad('gems-monitoring', all, 'result counts are not on the page rows'); return all }
    const res = lead + metal + ' in ' + form + ' from ' + plural(p.n, 'result') + ' in ' + plural(p.regions, 'reporting region') + ', with ' + p.range + '.'
    log('gems-monitoring', all, res); return res
  })
  out = out.replace(T.gemsNext, (all, f, metal, mid) => {
    const sym = SYMBOL_OF[metal]
    // The form is not in this sentence; it is the form of the page's first GEMS row for the metal.
    const first = sym ? rows.find((r) => r.source === GEMS && r.analyte === sym && r.hasTarget) : null
    const main = first ? gemsRows(rows, sym, first.form) : []
    if (!main.length) { bad('gems-monitoring', all, 'no live GEMS/Food row for ' + metal); return all }
    const p = monitoringParts(main)
    if (p.n === null) { bad('gems-monitoring', all, 'result counts are not on the page rows'); return all }
    const res = f + metal + mid + p.range + ' from ' + plural(p.n, 'result') + '.'
    log('gems-monitoring', all, res); return res
  })
  // Lowest and highest regional medians. The generator picks these among random-sampling rows only, and the
  // sampling type is not printed on the page, so the pair cannot be re-derived here. It is verified instead: each
  // cited region and value must still be a live GEMS/Food row of that metal (and form, when the sentence names it).
  // A pair that cites a pulled or relabeled row is returned as unfixable; the page generator has to be rerun for it.
  const cited = (kind, all, metal, form, pairs) => {
    const sym = SYMBOL_OF[metal]
    if (!sym) return all
    for (const [region, value] of pairs) {
      const live = rows.some((r) => r.source === GEMS && r.analyte === sym && (!form || sameForm(r.form, form)) && r.region === region && r.value !== null && fmt(r.value) === fmt(num(value)))
      if (!live) { bad(kind, all, 'cites ' + region + ' ' + value + ' µg/kg for ' + metal + (form ? ' in ' + form : '') + ', which is not a live row'); break }
    }
    return all
  }
  out.replace(T.regionFirst, (all, lead, form, metal, r1, a, r2, b) => cited('regional-median', all, metal, form, [[r1, a], [r2, b]]))
  out.replace(T.regionNext, (all, f, metal, mid, r1, a, r2, b) => cited('regional-median', all, metal, null, [[r1, a], [r2, b]]))
  return { body: out, changes, unfixable }
}
