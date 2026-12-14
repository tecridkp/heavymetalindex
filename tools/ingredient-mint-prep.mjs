#!/usr/bin/env node
// HMI ingredient mint-prep gate.
//
// Equivalent, for ingredient pages, to HMTc's claim-surface plus PREP-PASS:
// a page may proceed toward a DOI mint only when every analyte in the
// applicable HMTc test panel has at least one cited source with a numeric
// value, evidence_coverage is complete, the page is not retired, there are
// no placeholder or unverified numbers, and the live landing URL returns
// HTTP 200. Analytes outside the panel do not block a pass.
//
// This tool never mints. It writes a pass/fail CSV with machine-readable
// reasons. Default output: data/mint/ingredient-mint-prep.csv

import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import matter from "gray-matter"
import { generateSuffix, wikiSlug } from "./lib/doi-suffix.mjs"
import { panelForIngredient, analyteCovered } from "./lib/hmtc-ingredient-panel.mjs"
import { acceptedDocumentedGaps } from "./lib/documented-gap.mjs"

export const CITED_BEGIN = "<!-- BEGIN: hmi-cited-measurements -->"
export const CITED_END = "<!-- END: hmi-cited-measurements -->"

export const CONCENTRATION =
  /(?:(?:<|≤)\s*)?\d(?:[\d,]|\.\d)*(?:\s*[×x*]\s*10\^?-?\d+)?\s*(?:±\s*\d(?:[\d,]|\.\d)*)?\s*(?:(?:<|≤)\s*)?(?:ppb|ppm|µg\/kg|ug\/kg|μg\/kg|mg\/kg|µg\/g|ug\/g|μg\/g|ng\/g|mg\/g|mg\/L|µg\/L|ug\/L|μg\/L|ng\/L|mg\/l|µg\/l|ug\/l|mg per \d+ gram serving)\b/i

export const SOURCE_LINK = /\[\[sources\/[A-Za-z0-9][A-Za-z0-9._-]*\]\]/
export const SOURCE_CITE = /\[\[sources\/[A-Za-z0-9][A-Za-z0-9._-]*\]\]|href=["'][^"']*\/sources\/[A-Za-z0-9][A-Za-z0-9._-]*["']|class=["']cite["']/i
const NOT_MEASURED = /\bnot measured\b|\bnot assayed\b|\bnot in that table\b/i

export function decodeEntities(s) {
  return String(s || "")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&le;/gi, "≤")
    .replace(/&ge;/gi, "≥")
    .replace(/&micro;/gi, "µ")
    .replace(/&#181;/g, "µ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
}

function haystack(s) {
  return decodeEntities(s)
}

// Placeholder or unverified-number vocabulary. The bare word "placeholder"
// appears in honest editorial prose ("a finding, not a placeholder") and
// must not fail a page. Flag scaffolding tokens and phrases that admit a
// printed number is a placeholder or unverified.
export const PLACEHOLDER_PATTERN =
  /\b(?:TKTK|FIXME|TODO|TBD|REPLACE[_-]?ME|lorem ipsum|coming soon|dummy (?:value|number|data)|placeholder (?:number|value|figure))\b|\?\?\?|XX\.XX|<insert\b|(?<!not a )(?:is a placeholder|as a placeholder|substitution placeholder)|\bunverified(?:\s+\w+){0,3}\s+(?:number|value|figure|concentration|result|ppb|ppm)\b|\b(?:number|value|figure|concentration|result)s?\s+unverified\b/i

export const CONTAMINANT_METALS = [
  { key: "Pb", name: "lead", pattern: /\blead\b|\bPb\b/i },
  { key: "Cd", name: "cadmium", pattern: /\bcadmium\b|\bCd\b/i },
  { key: "iAs", name: "inorganic arsenic", pattern: /\binorganic arsenic\b|\biAs\b/i },
  { key: "tAs", name: "total arsenic", pattern: /\btotal arsenic\b|\btAs\b/i },
  { key: "As", name: "arsenic", pattern: /\barsenic\b|\bAs\b/i },
  { key: "tHg", name: "total mercury", pattern: /\btotal mercury\b|\btHg\b/i },
  { key: "MeHg", name: "methylmercury", pattern: /\bmethylmercury\b|\bMeHg\b/i },
  { key: "Hg", name: "mercury", pattern: /\bmercury\b|\bHg\b/i },
  { key: "Ni", name: "nickel", pattern: /\bnickel\b|\bNi\b/i },
  { key: "Al", name: "aluminum", pattern: /\balumin(?:um|ium)\b|\bAl\b/i },
  { key: "Cr", name: "chromium", pattern: /\bchromium\b|\bCr\b/i },
  { key: "Sn", name: "tin", pattern: /\btin\b|\bSn\b/i },
  { key: "Sb", name: "antimony", pattern: /\bantimony\b|\bSb\b/i },
  { key: "U", name: "uranium", pattern: /\buranium\b|\bU\b/i },
  { key: "Co", name: "cobalt", pattern: /\bcobalt\b|\bCo\b/i },
  { key: "Cu", name: "copper", pattern: /\bcopper\b|\bCu\b/i },
  { key: "Fe", name: "iron", pattern: /\biron\b|\bFe\b/i },
  { key: "Mn", name: "manganese", pattern: /\bmanganese\b|\bMn\b/i },
  { key: "Zn", name: "zinc", pattern: /\bzinc\b|\bZn\b/i },
  { key: "V", name: "vanadium", pattern: /\bvanadium\b|\bV\b/i },
  { key: "Se", name: "selenium", pattern: /\bselenium\b|\bSe\b/i },
  { key: "Ba", name: "barium", pattern: /\bbarium\b|\bBa\b/i },
]

const METAL_BY_KEY = new Map(CONTAMINANT_METALS.map((m) => [m.key.toLowerCase(), m.key]))

export function landingUrl(fm, slug) {
  const commodity = typeof fm?.commodity === "string" && fm.commodity.trim()
    ? fm.commodity.trim()
    : String(slug).split("/").pop()
  return `https://heavymetalindex.com/ingredients/${commodity}`
}

export function citedMeasurementsBlock(markdown) {
  const start = String(markdown).indexOf(CITED_BEGIN)
  const end = String(markdown).indexOf(CITED_END)
  if (start < 0 || end < start) return ""
  return String(markdown).slice(start + CITED_BEGIN.length, end)
}

function collectKeys(set, raw) {
  const key = METAL_BY_KEY.get(String(raw || "").trim().toLowerCase())
  if (key) set.add(key)
  else if (raw && /^[A-Za-z][A-Za-z0-9()+-]*$/.test(String(raw).trim())) {
    set.add(String(raw).trim())
  }
}

export function namedAnalytes(fm, markdown) {
  const named = new Set()
  const profile = fm?.contamination_profile
  if (profile && typeof profile === "object") {
    for (const key of Object.keys(profile)) collectKeys(named, key)
  }

  const text = String(markdown || "")
  for (const match of text.matchAll(/data-analyte-group="([^"]+)"/g)) {
    collectKeys(named, match[1])
  }
  const filter = text.match(/data-filter-analyte[\s\S]*?<\/select>/i)
  if (filter) {
    for (const match of filter[0].matchAll(/<option value="([^"]+)"/g)) {
      if (match[1]) collectKeys(named, match[1])
    }
  }

  if (named.size === 0) {
    const probe = [fm?.description, fm?.dek, fm?.title, citedMeasurementsBlock(text)]
      .filter(Boolean)
      .join("\n")
    for (const metal of CONTAMINANT_METALS) {
      if (metal.pattern.test(probe)) named.add(metal.key)
    }
  }
  return [...named].sort()
}

function citedAnalytesFromBlock(markdown) {
  const block = haystack(citedMeasurementsBlock(markdown))
  if (!block) return new Set()
  const covered = new Set()
  const hasSource = SOURCE_CITE.test(block)
  const sentences = block.split(/(?<=[.!?])\s+/)
  for (const metal of CONTAMINANT_METALS) {
    const hit = sentences.some((sentence) => {
      if (!metal.pattern.test(sentence)) return false
      if (NOT_MEASURED.test(sentence)) return false
      return CONCENTRATION.test(sentence) && (hasSource || SOURCE_CITE.test(sentence))
    })
    if (hit) covered.add(metal.key)
  }
  return covered
}

function citedAnalytesFromExplorer(markdown) {
  const covered = new Set()
  const text = haystack(markdown || "")
  const explorerHasCite = SOURCE_CITE.test(text)
  const tbodyRe = /<tbody\b([^>]*)>([\s\S]*?)<\/tbody>/gi
  let match
  while ((match = tbodyRe.exec(text))) {
    const attrs = match[1] || ""
    const body = match[2] || ""
    const group = attrs.match(/data-analyte-group="([^"]+)"/)
    if (!group) continue
    const keyRaw = group[1]
    const hasNumeric = CONCENTRATION.test(body) || CONCENTRATION.test(attrs) || /data-ref-range="[^"]*\d/.test(body)
    const hasSource = SOURCE_CITE.test(body) || SOURCE_CITE.test(attrs)
    if (hasNumeric && (hasSource || explorerHasCite)) collectKeys(covered, keyRaw)
  }
  return covered
}

export function coveredAnalytes(fm, markdown) {
  const covered = new Set([
    ...citedAnalytesFromBlock(markdown),
    ...citedAnalytesFromExplorer(markdown),
  ])
  const extras = []
  if (Array.isArray(fm?.rail_highlights)) extras.push(...fm.rail_highlights)
  if (Array.isArray(fm?.key_evidence)) extras.push(...fm.key_evidence)
  for (const item of extras) {
    const blob = haystack([item?.text, item?.source, item?.source_label, item?.label].filter(Boolean).join(" "))
    if (!CONCENTRATION.test(blob) || !item?.source) continue
    for (const metal of CONTAMINANT_METALS) {
      if (metal.pattern.test(blob)) covered.add(metal.key)
    }
  }
  return [...covered].sort()
}

export function placeholderHits(fm, markdown) {
  const hits = new Set()
  const raw = haystack(markdown || "")
  const fromText = raw.match(PLACEHOLDER_PATTERN)
  if (fromText) hits.add(fromText[0].replace(/\s+/g, " ").trim())

  const profile = fm?.contamination_profile
  if (profile && typeof profile === "object") {
    for (const [key, cell] of Object.entries(profile)) {
      if (!cell || typeof cell !== "object") continue
      const status = String(cell.status || "").toLowerCase()
      if (status === "populated" || status === "complete") {
        const typical = cell.typical_ppb
        const hasNumeric = Array.isArray(typical)
          ? typical.some((n) => typeof n === "number" && Number.isFinite(n))
          : typeof typical === "number" && Number.isFinite(typical)
        if (!hasNumeric) hits.add(`unverified-profile:${key}`)
      }
      const blob = JSON.stringify(cell)
      if (PLACEHOLDER_PATTERN.test(blob)) hits.add(`placeholder-profile:${key}`)
    }
  }
  return [...hits]
}

// Occurrence rows moved out of the page by tools/shrink-occurrence-tables.mjs
// live in quartz/static/data/occurrence/<slug>.rows.json, grouped by analyte.
// Rebuild them as <tbody data-analyte-group="..."> blocks, the same markup the
// page carried before the shrink, so every reader below counts them exactly as
// it counts in-page rows. Returns "" when the page has no sidecar.
export const OCCURRENCE_ROWS_DIR = "quartz/static/data/occurrence"

export function occurrenceRowsSidecarPath(repoRoot, slug) {
  const base = String(slug || "").split("/").pop()
  return path.join(repoRoot, OCCURRENCE_ROWS_DIR, `${base}.rows.json`)
}

export function occurrenceRowsHtml(repoRoot, slug) {
  if (!repoRoot || !slug) return ""
  const file = occurrenceRowsSidecarPath(repoRoot, slug)
  if (!fs.existsSync(file)) return ""
  let data
  try {
    data = JSON.parse(fs.readFileSync(file, "utf8"))
  } catch {
    return ""
  }
  const blocks = []
  for (const group of Array.isArray(data?.groups) ? data.groups : []) {
    const rows = (Array.isArray(group?.forms) ? group.forms : [])
      .map((f) => String(f?.rows_html || ""))
      .join("")
    if (!rows) continue
    blocks.push(`<tbody data-analyte-group="${String(group?.analyte ?? "")}">${rows}</tbody>`)
  }
  if (!blocks.length) return ""
  return `\n\n<table>${blocks.join("")}</table>\n`
}

export function withOccurrenceRows(markdown, repoRoot, slug) {
  const extra = occurrenceRowsHtml(repoRoot, slug)
  if (!extra) return markdown
  return String(markdown || "").replace(/\n?$/, "\n") + extra
}

export function evaluateIngredientPage({ fm, markdown, slug, live, mapping, repoRoot }) {
  const reasons = []
  const coverage = fm?.evidence_coverage == null || fm?.evidence_coverage === ""
    ? "missing"
    : String(fm.evidence_coverage).trim().toLowerCase()
  if (coverage !== "complete") {
    reasons.push(`evidence_coverage_not_complete:${coverage}`)
  }

  const mapped = mapping || (repoRoot
    ? panelForIngredient({
      slug: String(slug || "").split("/").pop(),
      category: fm?.category,
      aliases: Array.isArray(fm?.aliases) ? fm.aliases : [],
    }, repoRoot)
    : { panel: namedAnalytes(fm, markdown), standard_slugs: [], mapping: "named-analytes-fallback" })
  const panel = Array.isArray(mapped.panel) ? mapped.panel : []
  const covered = coveredAnalytes(fm, markdown)
  const coveredSet = new Set(covered)
  const documentedGaps = acceptedDocumentedGaps({ fm, markdown, slug, repoRoot })
  const gapSet = new Set(documentedGaps.map((g) => g.analyte))
  const named = namedAnalytes(fm, markdown)
  const missing = panel.filter((key) => !analyteCovered(key, coveredSet) && !gapSet.has(key))
  if (panel.length === 0) {
    reasons.push("no_panel_analytes")
  } else if (missing.length) {
    reasons.push(`missing_cited_numeric:${missing.join("+")}`)
  }

  const placeholders = placeholderHits(fm, markdown)
  if (placeholders.length) {
    reasons.push(`placeholder_or_unverified:${placeholders.join("+")}`)
  }

  if (fm?.retired === true) {
    reasons.push("retired_page")
  }

  const url = landingUrl(fm, slug)
  let landingStatus = live?.status ?? null
  let landingFinalUrl = live?.finalUrl ?? null
  if (live) {
    if (live.error) {
      reasons.push(`landing_error:${live.error}`)
    } else if (Number(live.status) !== 200) {
      reasons.push(`landing_not_200:${live.status ?? "unknown"}`)
    }
  } else {
    reasons.push("landing_not_checked")
  }

  const pass = reasons.length === 0
  return {
    slug,
    title: String(fm?.title || slug),
    pass,
    reasons,
    evidence_coverage: coverage,
    named_analytes: named,
    panel_analytes: panel,
    hmtc_standard: mapped.standard_slugs || [],
    hmtc_standard_source: mapped.mapping || "",
    covered_analytes: covered,
    missing_analytes: missing,
    documented_gaps: documentedGaps,
    landing_url: url,
    landing_status: landingStatus,
    landing_final_url: landingFinalUrl,
    doi_suffix: generateSuffix(slug),
    retired: fm?.retired === true,
  }
}

function walkIngredientPages(repoRoot) {
  const dir = path.join(repoRoot, "wiki/ingredients")
  const out = []
  const stack = [dir]
  while (stack.length) {
    const current = stack.pop()
    if (!fs.existsSync(current)) continue
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const abs = path.join(current, entry.name)
      if (entry.isDirectory()) {
        if (!entry.name.startsWith(".")) stack.push(abs)
        continue
      }
      if (!entry.name.endsWith(".md") || entry.name === "index.md" || entry.name.startsWith("_")) continue
      out.push(abs)
    }
  }
  return out.sort()
}

export function loadIngredientPages(repoRoot) {
  const pages = []
  for (const abs of walkIngredientPages(repoRoot)) {
    const raw = fs.readFileSync(abs, "utf8")
    let fm = {}
    try {
      fm = matter(raw).data ?? {}
    } catch {
      fm = {}
    }
    if (String(fm.type || "") !== "ingredient") continue
    const slug = wikiSlug(abs, repoRoot)
    pages.push({ abs, slug, fm, markdown: raw })
  }
  return pages
}

export function toCsvRow(row) {
  const fields = [
    row.slug,
    row.pass ? "PASS" : "FAIL",
    row.reasons.join("|"),
    row.evidence_coverage,
    (row.hmtc_standard || []).join("+"),
    (row.panel_analytes || []).join("+"),
    row.named_analytes.join("+"),
    row.covered_analytes.join("+"),
    row.missing_analytes.join("+"),
    row.landing_url,
    row.landing_status == null ? "" : String(row.landing_status),
    row.doi_suffix,
    row.title,
  ]
  return fields.map((value) => {
    const s = String(value ?? "")
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`
    return s
  }).join(",")
}

export const CSV_HEADER = [
  "slug",
  "result",
  "reasons",
  "evidence_coverage",
  "hmtc_standard",
  "panel_analytes",
  "named_analytes",
  "covered_analytes",
  "missing_analytes",
  "landing_url",
  "landing_status",
  "doi_suffix",
  "title",
].join(",")

export function summarize(rows) {
  const pass = rows.filter((r) => r.pass).length
  const fail = rows.length - pass
  const reasonCounts = new Map()
  for (const row of rows) {
    if (row.pass) continue
    for (const reason of row.reasons) {
      const family = reason.split(":")[0]
      reasonCounts.set(family, (reasonCounts.get(family) || 0) + 1)
    }
  }
  const top_fail_reasons = [...reasonCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  return { total: rows.length, pass, fail, top_fail_reasons }
}

async function checkLive(url, { timeoutMs = 15000 } = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "HMI-ingredient-mint-prep/1.0" },
    })
    return { status: res.status, finalUrl: res.url }
  } catch (err) {
    const name = err?.name === "AbortError" ? "timeout" : (err?.cause?.code || err?.message || "fetch_failed")
    return { error: String(name).replace(/[,:\n]/g, " ").slice(0, 80) }
  } finally {
    clearTimeout(timer)
  }
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length)
  let next = 0
  async function worker() {
    while (true) {
      const i = next++
      if (i >= items.length) return
      out[i] = await fn(items[i], i)
    }
  }
  const n = Math.min(limit, items.length)
  await Promise.all(Array.from({ length: n }, () => worker()))
  return out
}

export async function runMintPrep(repoRoot, { live = true, concurrency = 8, liveMap = null } = {}) {
  const pages = loadIngredientPages(repoRoot)
  let statuses = liveMap
  if (live && !liveMap) {
    const urls = pages.map((p) => landingUrl(p.fm, p.slug))
    const unique = [...new Set(urls)]
    const fetched = await mapLimit(unique, concurrency, (url) => checkLive(url))
    statuses = new Map(unique.map((url, i) => [url, fetched[i]]))
  }
  const rows = pages.map((p) => {
    const url = landingUrl(p.fm, p.slug)
    const liveResult = live ? (statuses?.get(url) ?? { error: "missing_live_status" }) : { status: 200, finalUrl: url }
    const evaluated = evaluateIngredientPage({
      fm: p.fm,
      markdown: withOccurrenceRows(p.markdown, repoRoot, p.slug),
      slug: p.slug,
      live: live || liveMap ? liveResult : null,
      repoRoot,
    })
    if (live === false && !liveMap) {
      evaluated.reasons = evaluated.reasons.filter((r) => r !== "landing_not_checked")
      evaluated.landing_status = "skipped"
      evaluated.pass = evaluated.reasons.length === 0
    }
    return evaluated
  })
  return { pages: rows, summary: summarize(rows) }
}

function parseArgs(argv) {
  const args = { live: true, out: "data/mint/ingredient-mint-prep.csv", concurrency: 8, repoRoot: process.cwd() }
  for (const a of argv) {
    if (a === "--no-live") args.live = false
    else if (a.startsWith("--out=")) args.out = a.slice(6)
    else if (a.startsWith("--concurrency=")) args.concurrency = Number(a.slice(14))
    else if (a.startsWith("--root=")) args.repoRoot = path.resolve(a.slice(7))
  }
  return args
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const result = await runMintPrep(args.repoRoot, { live: args.live, concurrency: args.concurrency })
  const lines = [CSV_HEADER, ...result.pages.map(toCsvRow)]
  const outPath = path.isAbsolute(args.out) ? args.out : path.join(args.repoRoot, args.out)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, lines.join("\n") + "\n")
  const slugsPath = outPath.replace(/\.csv$/i, ".passing-slugs.txt")
  const passing = result.pages.filter((r) => r.pass).map((r) => r.slug)
  const pdfSlugs = passing.map((s) => String(s).split("/").pop())
  fs.writeFileSync(slugsPath, passing.join("\n") + (passing.length ? "\n" : ""))
  const slugsTsPath = path.join(args.repoRoot, "quartz/components/ingredientScholarlyPdfSlugs.ts")
  const slugsTs = [
    "// Generated by tools/ingredient-mint-prep.mjs from the mint-prep PASS set.",
    "// Do not edit by hand. Download PDF chrome and postbuild both read this list.",
    "export const INGREDIENT_SCHOLARLY_PDF_SLUGS: ReadonlySet<string> = new Set([",
    ...pdfSlugs.map((s) => `  ${JSON.stringify(s)},`),
    "])",
    "",
  ].join("\n")
  fs.writeFileSync(slugsTsPath, slugsTs)
  const slugsJsonPath = path.join(args.repoRoot, "data/mint/ingredient-scholarly-pdf-slugs.json")
  fs.writeFileSync(slugsJsonPath, JSON.stringify(pdfSlugs, null, 2) + "\n")
  const summaryPath = outPath.replace(/\.csv$/i, ".summary.json")
  fs.writeFileSync(summaryPath, JSON.stringify({ ...result.summary, out: outPath, slugs: slugsPath, live: args.live }, null, 2) + "\n")
  const { total, pass, fail, top_fail_reasons } = result.summary
  console.log(`ingredient mint-prep: ${total} pages, ${pass} PASS, ${fail} FAIL`)
  for (const [reason, n] of top_fail_reasons) console.log(`  ${reason}: ${n}`)
  console.log(`wrote ${path.relative(args.repoRoot, outPath)}`)
}

const isCli = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url
if (isCli) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
