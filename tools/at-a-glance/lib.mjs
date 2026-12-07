// Shared logic for the "At a glance" block on ingredient and product pages.
//
// Inputs are ONLY measurements already published on the page:
//   - the HMI pooled references (Q1, median, Q3) in the page's occurrence
//     sidecar, quartz/static/data/occurrence/<slug>.baselines.json, which the
//     occurrence explorer already shows in its comparison drawer;
//   - verified limit rows in data/evidence/regulatory_limits.csv, joined
//     through the curated map in data/at-a-glance/limit-map.json.
// Nothing is borrowed from another food, nothing is imputed, and a page with
// no eligible reference gets an honest "not enough measured data" state.

import fs from "node:fs"
import path from "node:path"

export const ANALYTE_GROUPS = [
  // [group label, preferred analyte codes in order]
  ["arsenic", ["iAs", "tAs"]],
  ["cadmium", ["Cd"]],
  ["lead", ["Pb"]],
  ["mercury", ["tHg", "MeHg"]],
  ["nickel", ["Ni"]],
  ["chromium", ["Cr"]],
  ["aluminum", ["Al"]],
]

export const ANALYTE_NAMES = {
  iAs: "Inorganic arsenic",
  tAs: "Total arsenic",
  Cd: "Cadmium",
  Pb: "Lead",
  tHg: "Total mercury",
  MeHg: "Methylmercury",
  Ni: "Nickel",
  Cr: "Chromium",
  Al: "Aluminum",
}

const ANALYTE_CODES = ["iAs", "tAs", "Cd", "Pb", "tHg", "MeHg", "Ni", "Cr", "Al", "Sn", "U", "Sb", "DMA", "MMA", "CrVI", "Se", "Cu", "Zn", "Co", "Ba", "Tl", "Mn", "Fe"]

// Minimum evidence for a row: the HMI reference must rest on at least this
// many reference units. This mirrors the reference's own display rule
// ("at least four reference units"); smaller references stay in the drawer.
export const MIN_REFERENCE_UNITS = 4
export const MAX_ANALYTES = 5
export const MAX_ROWS_PER_ANALYTE = 2

const decode = (s) =>
  String(s)
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim()

/** Parse a displayed reference statistic such as "41.5", "≤5", "139-140 (bounded)". */
export function parseStat(raw) {
  const text = decode(raw)
  const num = (x) => Number(String(x).replace(/,/g, ""))
  let m = text.match(/^≤\s*([\d.,]+)$/)
  if (m) return { text, lo: 0, hi: num(m[1]), censored: true }
  m = text.match(/^([\d.,]+)\s*[-–]\s*([\d.,]+)\s*\(bounded\)$/)
  if (m) return { text: `${m[1]} to ${m[2]}`, lo: num(m[1]), hi: num(m[2]), bounded: true }
  m = text.match(/^([\d.,]+)$/)
  if (m) return { text, lo: num(m[1]), hi: num(m[1]) }
  return null
}

/** Classify the measurement basis from the reference scope sentence. */
export function basisOf(scope, material) {
  const s = `${scope} ${material}`.toLowerCase()
  const m = String(material).toLowerCase()
  if (/dry weight|dry-weight|dry-grain|dw\b/.test(s)) return "dry"
  if (/\b(cooked|boiled|fried|baked|roasted|steamed|prepared|reconstituted)\b/.test(m) && !/\buncooked\b/.test(m)) return "prepared"
  if (/cooked|as eaten|prepared/.test(s) && !/as sold|fresh weight|uncooked|as analyzed|collected/.test(s)) return "prepared"
  return "as-sold"
}

export const BASIS_LABEL = {
  "as-sold": "as sold or as analyzed",
  dry: "dry weight",
  prepared: "as prepared or cooked",
}

function analyteFrom(summary, key) {
  for (const code of ANALYTE_CODES) {
    if (new RegExp(`\\s${code}\\s+reference`).test(summary)) return code
    if (new RegExp(`,\\s+${code}\\s+·`).test(summary)) return code
  }
  const tail = key.split("-").pop()
  return ANALYTE_CODES.find((c) => c.toLowerCase() === String(tail).toLowerCase()) ?? null
}

/** Parse every HMI reference in a baselines sidecar. */
export function parseBaselines(sidecarPath) {
  if (!fs.existsSync(sidecarPath)) return []
  const data = JSON.parse(fs.readFileSync(sidecarPath, "utf8"))
  const out = []
  for (const [id, html] of Object.entries(data.baselines ?? {})) {
    const summary = decode((html.match(/<summary>([\s\S]*?)<\/summary>/) || [])[1] || "")
    const key = id.split(":")[1] || id
    const analyte = analyteFrom(summary, key)
    if (!analyte) continue
    const unit = ((html.match(/Reference \(([^)]+)\)/) || [])[1] || "µg/kg").trim()
    const prim = html.match(
      /Primary HMI reference<\/td><td>([^<]*)<\/td><td>([^<]*)<\/td><td>([^<]*)<\/td>/,
    )
    if (!prim) continue
    const q1 = parseStat(prim[1])
    const median = parseStat(prim[2])
    const q3 = parseStat(prim[3])
    if (!q1 || !median || !q3) continue
    const scopePara = decode((html.match(/Reference and scope<\/p><p>([\s\S]*?)<\/p>/) || [])[1] || "")
    // "HMI <material> <analyte> reference (basis) · N families. <scope>. Distribution ..."
    const scope = scopePara.replace(/^HMI[^·]*·[^.]*\.\s*/, "").replace(/\s*Distribution of[\s\S]*$/, "").replace(/\.$/, "")
    let mat = (summary.match(new RegExp(`^HMI\\s+(.*?)\\s+${analyte}\\s+reference`)) || [])[1] || ""
    const alt = summary.match(new RegExp(`^HMI\\s+.*?reference:\\s+(.*?),\\s+${analyte}\\s+·`))
    if (!mat && alt) mat = alt[1].replace(/,?\s+(as sold, fresh or basis not stated|dry weight|fresh weight)$/i, "").replace(/,\s*$/, "")
    const parenBasis = (summary.match(/reference\s+\(([^)]+)\)/) || [])[1] || ""
    const units = Number((scopePara.match(/(\d[\d,]*)\s+reference units?/) || html.match(/(\d[\d,]*)\s+reference units?/) || [])[1]?.replace(/,/g, "") || 0)
    const familyNames = [...html.matchAll(/<tr><td>([^<]+)<\/td><td>\d+<\/td><td>\d+%<\/td><\/tr>/g)].map((m) => decode(m[1]))
    const families = Number((summary.match(/·\s*(\d+)\s+sampling famil/) || [])[1] || 0) || familyNames.length
    const sourceSlugs = [...new Set([...html.matchAll(/href="(?:\.\.\/|\/)sources\/([^"#?]+)"/g)].map((m) => m[1]))]
    out.push({
      id,
      key,
      analyte,
      material: mat.replace(/-/g, " ").trim(),
      parenBasis,
      scope,
      basis: basisOf(`${scope} ${parenBasis}`, mat),
      unit,
      q1,
      median,
      q3,
      units,
      families,
      familyNames,
      sourceSlugs,
    })
  }
  return out
}

const BASIS_RANK = { "as-sold": 0, prepared: 1, dry: 2 }

/** Pick at most MAX_ROWS_PER_ANALYTE references per analyte group. */
export function selectRows(refs) {
  const eligible = refs.filter((r) => r.units >= MIN_REFERENCE_UNITS && r.q3.hi > 0 || (r.units >= MIN_REFERENCE_UNITS && r.median.censored))
  const groups = []
  for (const [group, codes] of ANALYTE_GROUPS) {
    let picked = null
    for (const code of codes) {
      const rs = eligible.filter((r) => r.analyte === code)
      if (rs.length) {
        picked = rs
        break
      }
    }
    if (!picked) continue
    const sorted = [...picked].sort(
      (a, b) =>
        BASIS_RANK[a.basis] - BASIS_RANK[b.basis] ||
        b.families - a.families ||
        b.units - a.units ||
        a.key.localeCompare(b.key),
    )
    const rows = []
    const seen = new Set()
    for (const r of sorted) {
      const label = `${r.material}|${r.basis}`
      if (seen.has(label)) continue
      seen.add(label)
      rows.push(r)
      if (rows.length >= MAX_ROWS_PER_ANALYTE) break
    }
    groups.push({ group, analyte: rows[0].analyte, rows })
    if (groups.length >= MAX_ANALYTES) break
  }
  return groups
}

// ---------------------------------------------------------------- limits

function parseCsv(text) {
  const rows = []
  let row = [], field = "", q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++ }
      else if (c === '"') q = false
      else field += c
    } else if (c === '"') q = true
    else if (c === ",") { row.push(field); field = "" }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = "" }
    else if (c !== "\r") field += c
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  const [head, ...body] = rows
  return body.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])))
}

export function loadLimits(root) {
  const csv = fs.readFileSync(path.join(root, "data/evidence/regulatory_limits.csv"), "utf8")
  return new Map(parseCsv(csv).map((r) => [r.regulatory_limit_id, r]))
}

export function loadLimitMap(root) {
  const p = path.join(root, "data/at-a-glance/limit-map.json")
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : { pages: {} }
}

const JURISDICTION = { EU: "EU", US: "FDA", CODEX: "Codex" }

/** Resolve the curated limit entries for one page into displayable markers. */
export function resolveLimits(entries, limits) {
  const out = []
  for (const e of entries ?? []) {
    const row = limits.get(e.id)
    if (!row) throw new Error(`limit-map: unknown regulatory_limit_id ${e.id}`)
    const value = Number(row.value_ug_kg)
    if (!Number.isFinite(value) || value <= 0) throw new Error(`limit-map: ${e.id} has no numeric value`)
    out.push({
      id: e.id,
      analyte: row.metal_species,
      value,
      jurisdiction: JURISDICTION[row.jurisdiction] ?? row.jurisdiction,
      label: e.label,
      scope: row.product_scope,
      status: row.status,
      page: row.regulation_page ? `/${row.regulation_page}` : null,
      url: row.url || null,
      // A legal limit applies to the food as placed on the market. It is drawn
      // only on rows measured on that basis, never on dry-weight or cooked rows.
      appliesTo: e.appliesTo ?? "as-sold",
      material: e.material ?? null,
    })
  }
  return out
}

// ---------------------------------------------------------------- wording

const fmt = (n) => {
  if (n >= 1000) return Math.round(n).toLocaleString("en-US")
  if (n >= 100) return String(Math.round(n))
  if (n >= 10) return String(Math.round(n * 10) / 10)
  return String(Math.round(n * 100) / 100)
}
export const formatNumber = fmt

/**
 * Where a statistic sits relative to a limit, by interval comparison.
 * A plain value is the interval [v, v]; "≤X" is [0, X]; "a-b (bounded)" is
 * [a, b]. "below" needs the whole interval under the limit, "above" needs the
 * whole interval at or over it. Anything else is "undetermined": an upper
 * bound over the limit does not say which side the true value is on.
 */
export function relation(stat, L) {
  const lo = stat.censored ? 0 : stat.lo
  const hi = stat.hi
  if (hi < L) return "below"
  if (lo >= L) return "above"
  return "undetermined"
}

/** Position of one reference row against one limit (median first). */
export function position(row, limit) {
  const L = limit.value
  const rel = relation(row.median, L)
  if (rel === "undetermined") return "undetermined"
  if (rel === "above") return relation(row.q1, L) === "above" ? "most-above" : "median-above"
  if (relation(row.q3, L) === "above") return "upper-reaches"
  if (row.q3.hi < L * 0.5) return "well-below"
  return "below"
}

export function rowLimits(row, limits) {
  return limits
    .filter((l) => l.analyte === row.analyte && l.appliesTo === row.basis && (!l.material || l.material === row.material))
    .sort((a, b) => a.value - b.value)
}

// A "sampling family" is whatever the pooled reference treats as one
// independent source of results. It is a single study only when the underlying
// source is a published study. A monitoring programme (WHO GEMS/Food, the FDA
// Total Diet Study) is also one family but is not a study, so the wording must
// follow the source type recorded on the source page.
const STUDY_SOURCE_TYPES = new Set(["peer-reviewed", "peer_reviewed", "preprint", "thesis"])
const PROGRAMME_SOURCE_TYPES = new Set(["dataset", "gov-data", "government_dataset", "government-dataset"])

/** "study", "programme" or "group" for a set of source_type values. */
export function singleFamilyKind(sourceTypes) {
  const types = (sourceTypes ?? []).map((t) => String(t ?? "").trim().toLowerCase())
  if (!types.length) return "group"
  if (types.length === 1 && STUDY_SOURCE_TYPES.has(types[0])) return "study"
  if (types.every((t) => PROGRAMME_SOURCE_TYPES.has(t))) return "programme"
  return "group"
}

const ONE_FAMILY_WORDS = {
  study: "from one study",
  programme: "from one sampling programme",
  group: "from one source group",
}

/** The qualifier for a row resting on one family, or "" when it rests on several. */
export function singleFamilyQualifier(row) {
  if (row.families !== 1) return ""
  return `, ${ONE_FAMILY_WORDS[singleFamilyKind(row.sourceTypes)]}`
}

export function medianText(row) {
  return `median ${row.median.text} ${row.unit}${singleFamilyQualifier(row)}`
}

/** The required plain sentence when the data cannot place the median. */
export function undeterminedSentence(limit, unit) {
  return `The available data don't establish whether the median is below ${fmt(limit.value)} ${unit}.`
}

const limitName = (l, unit) => `the ${l.jurisdiction} limit ${l.label ? `for ${l.label} ` : ""}(${fmt(l.value)} ${unit})`
const andList = (xs) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`)

const BELOWISH = new Set(["well-below", "below", "upper-reaches"])
const PHRASE = {
  "well-below": (n) => `well under ${n}`,
  below: (n) => `under ${n}`,
  "upper-reaches": (n) => `under ${n} at the median, though the top quarter of results reach it`,
  "median-above": (n) => `at or above ${n}`,
  "most-above": (n) => `above ${n} in most results`,
}

/**
 * One short plain-English sentence for an analyte group, judged against the
 * strictest drawn limit. When the typical level is above that limit but under
 * a less strict one (rice for infant food versus white rice), both are named.
 */
export function analyteClause(group, limits, opts = {}) {
  const row = group.rows[0]
  const name = ANALYTE_NAMES[row.analyte] ?? row.analyte
  const ls = rowLimits(row, limits)
  if (!ls.length) return { text: null, short: `${lowerFirst(name)} ${medianText(row)}`, hasLimit: false, material: row.material }
  const material = String(row.material || "this food").replace(/\s*\([^)]*\)\s*$/, "")
  const where = opts.sameMaterial ? "" : ` in ${lowerFirst(material)}`
  const subject = `${opts.sameMaterial ? name : name}${where} (${medianText(row)})`
  const strict = ls[0]
  const p1 = position(row, strict)
  if (p1 === "undetermined") {
    let text = `${subject} is compared with ${limitName(strict, row.unit)}. ${undeterminedSentence(strict, row.unit)}`
    const next = ls.slice(1).find((l) => BELOWISH.has(position(row, l)))
    if (next) text += ` It is ${PHRASE[position(row, next)](limitName(next, row.unit))}.`
    return { text, hasLimit: true, material: row.material }
  }
  let text = `${subject} is ${PHRASE[p1](limitName(strict, row.unit))}`
  if (!BELOWISH.has(p1)) {
    const next = ls.slice(1).find((l) => BELOWISH.has(position(row, l)))
    if (next) text += `, but ${PHRASE[position(row, next)](limitName(next, row.unit))}`
  }
  return { text: `${text}.`, hasLimit: true, material: row.material }
}

function lowerFirst(s) {
  // Keep proper nouns and acronyms ("Herring", "FDA") as written when the
  // second letter is also uppercase; otherwise lower-case the first letter.
  if (/^[A-Z]{2}/.test(s)) return s
  return s.charAt(0).toLowerCase() + s.slice(1)
}

export function verdict(groups, limits, foodName) {
  const out = []
  let lastMaterial = null
  for (const g of groups) {
    const c = analyteClause(g, limits, { sameMaterial: lastMaterial !== null && g.rows[0].material === lastMaterial })
    if (!c.hasLimit) continue
    out.push(c.text)
    lastMaterial = c.material
    if (out.length >= 3) break
  }
  if (out.length) return out.join(" ")
  const clauses = groups.map((g) => analyteClause(g, limits))
  return `Typical measured levels: ${clauses.slice(0, 3).map((c) => c.short).join("; ")}. No matching EU or FDA limit for this food has been verified into our register yet, so no limit marker is drawn.`
}
