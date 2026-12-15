#!/usr/bin/env node
// audit-prose-numbers.mjs
// Prebuild/CI audit: every number with a concentration unit (µg/kg, mg/kg, ppb) in the generated prose of
// an occurrence page must match a live data row on that same page. Pulling a row (for example when a GEMS
// row is moved to the gap list) leaves orphan sentences that still cite the pulled value ("9 vs 16 µg/kg"
// after Cd-3 left the page). This audit finds them.
//
// Scope (prose built from data rows):
//   - the quick-read synopsis block (<section class="hmi-quick-read">)
//   - the sections named by section_headings.summary, .occurrence, .variation and .processing
//     (synopsis, regional medians, processing and form comparisons)
//   - ingredient_chrome.key_evidence[].text in the front matter
// Pages audited: those with at least one occurrence row. Pages whose numbers come from another row format
// (no hmi-occurrence rows in the Markdown) are out of scope; a page that loses every occurrence row also drops out.
// Not scanned: HTML tables, <details> drawers, BEGIN/END generated blocks (explorer, references, history),
// citation cards, and every other section.
//
// A number is extracted only when it carries a unit. Years, percentages, source counts and sample counts
// have no concentration unit and are therefore never extracted (excluded by construction, not by loose
// matching). A range with one trailing unit ("between 0.85 and 5.15 µg/kg") is read as two numbers.
//
// Live values on a page (all compared in µg/kg; mg/kg is multiplied by 1000 and ppb equals µg/kg for
// comparison only, nothing is rewritten):
//   - every unit-bearing number printed in an occurrence row (<tr id="hmi-occurrence-..." data-occurrence-row>)
//     and the numeric data-value/data-lower/data-upper attributes of that row
//   - every number in the page's pooled reference tables (inline data-baseline-fallback drawers and
//     quartz/static/data/occurrence/<slug>.baselines.json),
//     but only for a reference block whose analyte and food form still have a live row on the page
//     (a reference block left behind by a pulled row is stale, not live)
//   - the min, median and max of the numeric row values per analyte and per analyte plus food form
// A prose number matches when a live value rounds to it at the number of decimals the prose prints. When the
// sentence names an analyte (lead, cadmium, total or inorganic arsenic, mercury, nickel, chromium, uranium,
// aluminum, tin, antimony, or the symbol), only live values of that analyte can match.
//
// Allowlist (explicit, never loose): data/evidence/prose-number-allowlist.json. Only a regulatory limit that
// the page cites with a source may be listed. Each entry names the page, value, unit, source_id (a file in
// wiki/sources/ that the page cites) and a reason. Anything else that does not match is an orphan.
//
// Exit code: 1 when any orphan or invalid allowlist entry is found, unless --warn-only (pipeline default
// while the corpus has known orphans). Plain text, or JSON with --json.
//   node tools/audit-prose-numbers.mjs [--warn-only] [--json] [--page wiki/ingredients/salsa.md ...] [--root <dir>]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'
import { refreshProseCounts } from './lib/prose-counts.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const DEFAULT_ROOT = path.resolve(HERE, '..')
const ALLOWLIST_FILE = 'data/evidence/prose-number-allowlist.json'
const SCOPED_SECTION_KEYS = ['summary', 'occurrence', 'variation', 'processing']

const NUM = '(?:\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?)'
// A unit followed by -bw, /day or another /... denominator (µg/kg-bw/day, mg/kg bw) is an intake or dose, not a concentration.
const UNIT = '(?:(?:µg|μg|ug|mg)\\s*\\/\\s*kg|ppb)(?![-\\w]|\\s*(?:bw|body)\\b|\\s*\\/)'
const BOUND = '(?:[<≤≥>]\\s*)?'
const JOIN = '(?:\\s*(?:,\\s*(?:and\\s+|or\\s+)?|and|or|to|–|—|-|vs\\.?|versus|against)\\s*)'
const UNIT_NUMBERS_RE = new RegExp('(' + BOUND + NUM + '(?:' + JOIN + BOUND + NUM + ')*)\\s*(' + UNIT + ')', 'giu')
const ONE_NUM_RE = new RegExp(NUM, 'g')
const num = (token) => Number(token.replace(/,/g, ''))

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&micro;/g, 'µ').replace(/&amp;/g, '&')
const textOf = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

export function unitFactor(unit) {
  const u = unit.toLowerCase().replace(/\s+/g, '')
  return u === 'mg/kg' ? 1000 : 1 // µg/kg, μg/kg, ug/kg and ppb compare as µg/kg
}

export function decimalsOf(token) {
  const i = token.indexOf('.')
  return i < 0 ? 0 : token.length - i - 1
}

/** Unit-bearing numbers in a text: [{ token, value, decimals, unit, factor, index }]. */
export function extractUnitNumbers(text) {
  const out = []
  for (const m of text.matchAll(UNIT_NUMBERS_RE)) {
    for (const n of m[1].matchAll(ONE_NUM_RE)) {
      out.push({ token: n[0], value: num(n[0]), decimals: decimalsOf(n[0]), unit: m[2], factor: unitFactor(m[2]), index: m.index })
    }
  }
  return out
}

/** Live values printed in the occurrence rows of a page body. */
export function parseRows(body) {
  const rows = []
  const re = /<tr id="(hmi-occurrence-[^"]+)" data-occurrence-row([^>]*)>(.*?)<\/tr>/gs
  for (const m of body.matchAll(re)) {
    const attrs = m[2]
    const form = decode((attrs.match(/data-form="([^"]*)"/) || [])[1] || '')
    const analyte = (m[1].match(/^hmi-occurrence-.+-([A-Za-z]+)-\d+$/) || [])[1] || ''
    const printed = extractUnitNumbers(textOf(m[3]))
    const factor = printed[0] ? printed[0].factor : 1
    const values = printed.map((p) => p.value * p.factor)
    for (const a of attrs.matchAll(/data-(?:value|lower|upper|min|max|bound)[a-z-]*="([^"]*)"/g)) {
      const v = Number(a[1])
      if (a[1] !== '' && Number.isFinite(v)) values.push(v * factor)
    }
    const dv = (attrs.match(/data-value="([^"]*)"/) || [])[1]
    rows.push({ id: m[1], form, analyte, values, direct: dv === undefined || dv === '' ? NaN : Number(dv) * factor })
  }
  return rows
}

function median(xs) {
  const s = [...xs].sort((a, b) => a - b)
  const k = s.length >> 1
  return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2
}

const ANALYTE_WORDS = [
  [/\binorganic arsenic\b|\biAs\b/i, 'iAs'],
  [/\btotal arsenic\b|\btAs\b/i, 'tAs'],
  [/\barsenic\b/i, 'tAs|iAs'],
  [/\bmethylmercury\b|\bMeHg\b/i, 'MeHg'],
  [/\btotal mercury\b|\btHg\b|\bmercury\b/i, 'tHg|MeHg'],
  [/\blead\b|\bPb\b/, 'Pb'],
  [/\bcadmium\b|\bCd\b/i, 'Cd'],
  [/\bnickel\b|\bNi\b/, 'Ni'],
  [/\bchromium\b|\bCr\b/, 'Cr'],
  [/\buranium\b/i, 'U'],
  [/\balumin(?:um|ium)\b|\bAl\b/, 'Al'],
  [/\btin\b|\bSn\b/, 'Sn'],
  [/\bantimony\b|\bSb\b/i, 'Sb'],
]

/** Analyte symbols named in a text (empty when none is named). */
export function analytesIn(text) {
  const found = new Set()
  for (const [re, syms] of ANALYTE_WORDS) {
    if (syms === 'tAs|iAs' && (found.has('tAs') || found.has('iAs'))) continue // bare "arsenic" only when no species is named
    if (re.test(text)) syms.split('|').forEach((x) => found.add(x))
  }
  return found
}

function sentenceAt(text, index) {
  const start = Math.max(text.lastIndexOf('. ', index) + 2, text.lastIndexOf('? ', index) + 2, text.lastIndexOf('! ', index) + 2, 0)
  const ends = ['. ', '? ', '! '].map((t) => text.indexOf(t, index)).filter((i) => i >= 0)
  return text.slice(start, ends.length ? Math.min(...ends) + 1 : text.length)
}

const formLabel = (form) => form.split(': ').slice(1).join(': ').trim().toLowerCase()

/** Numbers in the page's pooled reference blocks (inline drawers and the .baselines.json sidecar) whose analyte and food form still have a live row. */
export function baselineEntries(root, slug, rows, body = '') {
  const blocks = [...body.matchAll(/<details[^>]*data-baseline-fallback[\s\S]*?<\/details>/g)].map((m) => m[0])
  const file = path.join(root, 'quartz/static/data/occurrence', slug + '.baselines.json')
  if (fs.existsSync(file)) {
    try { blocks.push(...Object.values(JSON.parse(fs.readFileSync(file, 'utf8')).baselines || {})) } catch { /* unreadable sidecar: no blocks */ }
  }
  const out = []
  for (const html of blocks) {
    const head = textOf(String(html)).match(/^HMI .+? ([A-Za-z]+) reference · (.+?) Reference and scope/)
    const analyte = head ? head[1] : ''
    if (head && !rows.some((r) => r.analyte === analyte && formLabel(r.form) === head[2].trim().toLowerCase())) continue
    const mg = /\(mg\/kg\)/i.test(String(html))
    for (const td of String(html).matchAll(/<td[^>]*>(.*?)<\/td>/gs)) {
      for (const n of textOf(td[1]).matchAll(ONE_NUM_RE)) out.push({ analyte, value: num(n[0]) * (mg ? 1000 : 1) })
    }
  }
  return out
}

/** Live values of a page as [{ analyte, value }]. */
export function liveValueSet(body, root, slug) {
  const rows = parseRows(body)
  const live = []
  for (const r of rows) for (const v of r.values) live.push({ analyte: r.analyte, value: v })
  live.push(...baselineEntries(root, slug, rows, body))
  const groups = new Map()
  const add = (key, analyte, v) => { if (!groups.has(key)) groups.set(key, { analyte, vs: [] }); groups.get(key).vs.push(v) }
  for (const r of rows) if (Number.isFinite(r.direct)) { add('a:' + r.analyte, r.analyte, r.direct); add('f:' + r.analyte + '|' + r.form, r.analyte, r.direct) }
  for (const { analyte, vs } of groups.values()) for (const v of [Math.min(...vs), Math.max(...vs), median(vs)]) live.push({ analyte, value: v })
  return { live, rowCount: rows.length }
}

/** A prose number matches a live value of the sentence's analyte (any analyte when the sentence names none). */
export function matchesLive(item, live, analytes = new Set()) {
  const want = item.value * item.factor
  const tol = 0.5 * Math.pow(10, -item.decimals) * item.factor + 1e-9
  return live.some((l) => (!analytes.size || !l.analyte || analytes.has(l.analyte)) && Math.abs(l.value - want) <= tol)
}

function stripBlocks(body) {
  let s = body
  s = s.replace(/<!--\s*BEGIN:\s*([\w-]+)\s*-->[\s\S]*?<!--\s*END:\s*\1\s*-->/g, '\n')
  s = s.replace(/<!--[\s\S]*?-->/g, '')
  s = s.replace(/<table[\s\S]*?<\/table>/gi, ' ')
  s = s.replace(/<details[\s\S]*?<\/details>/gi, ' ')
  s = s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
  s = s.replace(/<sup class="cite">[\s\S]*?<\/sup>/g, '')
  s = s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1')
  return s
}

/** The scoped prose of a page: [{ scope, text }]. */
export function scopedProse(raw) {
  const { data, content } = matter(raw)
  const out = []
  const cleaned = stripBlocks(content)
  const quick = cleaned.match(/<section class="hmi-quick-read"[\s\S]*?<\/section>/)
  if (quick) out.push({ scope: 'quick-read', text: textOf(quick[0]) })
  const headings = data.section_headings || {}
  const wanted = new Map(SCOPED_SECTION_KEYS.filter((k) => headings[k]).map((k) => [String(headings[k]).trim(), k]))
  const parts = cleaned.split(/^## +(.+?)\s*$/m)
  for (let i = 1; i < parts.length; i += 2) {
    const key = wanted.get(parts[i].trim())
    if (key) out.push({ scope: key + ': ' + parts[i].trim(), text: textOf(parts[i + 1] || '') })
  }
  for (const [i, k] of (data.ingredient_chrome?.key_evidence || []).entries()) {
    if (k?.text) out.push({ scope: 'key_evidence[' + i + ']', text: String(k.text).replace(/\s+/g, ' ').trim() })
  }
  return out
}

export function loadAllowlist(root) {
  const file = path.join(root, ALLOWLIST_FILE)
  if (!fs.existsSync(file)) return { entries: [], errors: [] }
  const data = JSON.parse(fs.readFileSync(file, 'utf8'))
  const errors = []
  const entries = Array.isArray(data.entries) ? data.entries : []
  entries.forEach((e, i) => {
    const where = ALLOWLIST_FILE + ' entry ' + i
    if (!e.page || !e.value || !e.unit) errors.push(where + ': page, value and unit are required')
    if (e.kind !== 'regulatory-limit') errors.push(where + ': kind must be "regulatory-limit" (only cited regulatory limits may be allowlisted)')
    if (!e.reason || !e.source_id) errors.push(where + ': reason and source_id are required')
    else if (!fs.existsSync(path.join(root, 'wiki/sources', e.source_id + '.md'))) errors.push(where + ': wiki/sources/' + e.source_id + '.md does not exist')
    else if (e.page && fs.existsSync(path.join(root, e.page)) && !fs.readFileSync(path.join(root, e.page), 'utf8').includes('sources/' + e.source_id)) {
      errors.push(where + ': ' + e.page + ' does not cite ' + e.source_id)
    }
  })
  return { entries, errors }
}

const allowed = (entries, rel, item) => entries.some((e) => e.page === rel && Number(e.value) === item.value && unitFactor(e.unit) === item.factor)

export function auditPage(root, rel, allowEntries = []) {
  const raw = fs.readFileSync(path.join(root, rel), 'utf8')
  const slug = path.basename(rel, '.md')
  const content = matter(raw).content
  const { live, rowCount } = liveValueSet(content, root, slug)
  const orphans = []
  let checked = 0
  for (const { scope, text } of scopedProse(raw)) {
    for (const item of extractUnitNumbers(text)) {
      checked += 1
      const analytes = analytesIn(sentenceAt(text, item.index))
      if (matchesLive(item, live, analytes) || allowed(allowEntries, rel, item)) continue
      const from = Math.max(0, item.index - 90)
      orphans.push({ scope, number: item.token + ' ' + item.unit, context: text.slice(from, item.index + 120).trim() })
    }
  }
  if (!rowCount) return null // no live occurrence rows on this page: its numbers come from another row format
  // Aggregate counts (results, sources, regions, from-to median ranges) must equal what the live rows give.
  const seen = new Set()
  const staleCounts = []
  const derived = refreshProseCounts(raw)
  for (const c of derived.changes) if (!seen.has(c.before)) { seen.add(c.before); staleCounts.push({ kind: c.kind, sentence: c.before, expected: c.after }) }
  for (const u of derived.unfixable) if (!seen.has(u.sentence)) { seen.add(u.sentence); staleCounts.push({ kind: u.kind, sentence: u.sentence, reason: u.reason }) }
  return { page: rel, rows: rowCount, checked, orphans, staleCounts }
}

export function listPages(root) {
  const out = []
  for (const dir of ['wiki/ingredients', 'wiki/products']) {
    const abs = path.join(root, dir)
    if (!fs.existsSync(abs)) continue
    for (const f of fs.readdirSync(abs).sort()) if (f.endsWith('.md')) out.push(dir + '/' + f)
  }
  return out
}

export function runAudit(root, pages) {
  const { entries, errors } = loadAllowlist(root)
  const results = []
  for (const rel of pages || listPages(root)) {
    const r = auditPage(root, rel, entries)
    if (r) results.push(r)
  }
  const failing = results.filter((r) => r.orphans.length || r.staleCounts.length)
  return { pagesAudited: results.length, checked: results.reduce((n, r) => n + r.checked, 0), failing, allowlistErrors: errors }
}

function main() {
  const args = process.argv.slice(2)
  const flag = (n) => args.includes(n)
  const val = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined }
  const root = path.resolve(val('--root') || DEFAULT_ROOT)
  const pages = args.filter((a, i) => args[i - 1] === '--page')
  const res = runAudit(root, pages.length ? pages : undefined)
  const warnOnly = flag('--warn-only')
  if (flag('--json')) console.log(JSON.stringify(res, null, 2))
  else {
    for (const e of res.allowlistErrors) console.log('ALLOWLIST ' + e)
    for (const r of res.failing) {
      console.log('FAIL ' + r.page + ' (' + r.orphans.length + ' orphan number' + (r.orphans.length === 1 ? '' : 's') + ', ' + r.staleCounts.length + ' stale count' + (r.staleCounts.length === 1 ? '' : 's') + ')')
      for (const o of r.orphans) console.log('  ' + o.number + ' [' + o.scope + '] ...' + o.context + '...')
      for (const c of r.staleCounts) console.log('  [' + c.kind + '] ' + c.sentence + (c.expected ? '\n    live rows give: ' + c.expected : '\n    ' + c.reason))
    }
    console.log('prose numbers: ' + res.pagesAudited + ' pages with occurrence rows audited, ' + res.checked + ' unit-bearing numbers checked, ' +
      res.failing.length + ' page(s) with orphan numbers or stale counts' + (res.allowlistErrors.length ? ', ' + res.allowlistErrors.length + ' allowlist error(s)' : '') +
      (warnOnly ? ' (warn-only)' : ''))
  }
  const bad = res.failing.length > 0 || res.allowlistErrors.length > 0
  process.exit(bad && !warnOnly ? 1 : 0)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
