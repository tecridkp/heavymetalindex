#!/usr/bin/env node
// Derive and apply evidence_coverage on HMI ingredient pages from cited
// numeric sources against the applicable HMTc test panel.
//
// Default: write frontmatter on all type:ingredient pages (including retired
// pages, which the mint-prep gate still excludes from PASS). --dry-run reports
// without writing. This tool never mints and never invents numbers.

import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { loadIngredientPages } from "./ingredient-mint-prep.mjs"
import { loadStandardPanels, mapIngredientToStandards } from "./lib/hmtc-ingredient-panel.mjs"
import { deriveIngredientCoverage } from "./lib/ingredient-coverage.mjs"
import { withOccurrenceRows } from "./lib/occurrence-rows.mjs"

const FIELD_BLOCK = [
  "evidence_coverage",
  "hmtc_standard",
  "hmtc_standard_source",
  "hmtc_panel",
  "evidence_coverage_missing",
  "evidence_coverage_documented_gap",
]

function yamlScalar(value) {
  if (value == null || value === "") return '""'
  const s = String(value)
  if (/^[\w./:+-]+$/.test(s) && !["true", "false", "null", "yes", "no"].includes(s.toLowerCase())) return s
  return JSON.stringify(s)
}

function yamlFlowList(items) {
  if (!items.length) return "[]"
  return `[${items.map((i) => yamlScalar(i)).join(", ")}]`
}

function fieldBlock(derived) {
  const lines = []
  lines.push(`evidence_coverage: ${derived.evidence_coverage}`)
  lines.push(`hmtc_standard: ${yamlFlowList(derived.standard_slugs)}`)
  lines.push(`hmtc_standard_source: ${yamlScalar(derived.mapping)}`)
  lines.push(`hmtc_panel: ${yamlFlowList(derived.panel)}`)
  lines.push(`evidence_coverage_missing: ${yamlFlowList(derived.missing_analytes)}`)
  const gaps = Array.isArray(derived.documented_gaps) ? derived.documented_gaps : []
  if (gaps.length) {
    const items = gaps.map((g) => `{analyte: ${yamlScalar(g.analyte)}, source: ${yamlScalar(g.source)}}`)
    lines.push(`evidence_coverage_documented_gap: [${items.join(", ")}]`)
  }
  return lines.join("\n")
}

export function replaceFrontmatter(raw, derived) {
  if (!raw.startsWith("---")) throw new Error(`missing frontmatter`)
  const end = raw.indexOf("\n---", 3)
  if (end < 0) throw new Error(`unterminated frontmatter`)
  const fm = raw.slice(4, end + 1) // leading newline-inclusive mid
  const body = raw.slice(end + 1) // starts with \n---
  const lines = fm.split("\n")
  const startKey = new RegExp(`^(${FIELD_BLOCK.join("|")}):`)
  let first = -1
  const kept = []
  for (let i = 0; i < lines.length; i++) {
    if (startKey.test(lines[i])) {
      if (first < 0) first = kept.length
      continue
    }
    kept.push(lines[i])
  }
  const block = fieldBlock(derived)
  let insertAt = first
  if (insertAt < 0) {
    const wiki = kept.findIndex((l) => /^wiki_doi:/.test(l))
    const typ = kept.findIndex((l) => /^type:/.test(l))
    insertAt = wiki >= 0 ? wiki + 1 : typ >= 0 ? typ + 1 : Math.min(2, kept.length)
  }
  kept.splice(insertAt, 0, block)
  const newFm = kept.join("\n")
  // fm originally started after the first ---\n
  const prefix = raw.startsWith("---\n") ? "---\n" : "---"
  return prefix + newFm.replace(/^\n/, "") + body
}

function parseArgs(argv) {
  const args = { dryRun: false, repoRoot: process.cwd(), out: "data/mint/ingredient-coverage-derivation.csv" }
  for (const a of argv) {
    if (a === "--dry-run") args.dryRun = true
    else if (a.startsWith("--root=")) args.repoRoot = path.resolve(a.slice(7))
    else if (a.startsWith("--out=")) args.out = a.slice(6)
  }
  return args
}

function csvEscape(s) {
  const v = String(s ?? "")
  if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`
  return v
}

export function applyCoverage(repoRoot, { dryRun = false } = {}) {
  const { bySlug } = loadStandardPanels(repoRoot)
  const pages = loadIngredientPages(repoRoot)
  const rows = []
  const writes = []
  for (const page of pages) {
    const mapping = mapIngredientToStandards({
      slug: page.slug.split("/").pop(),
      category: page.fm?.category,
      aliases: Array.isArray(page.fm?.aliases) ? page.fm.aliases : [],
    }, { bySlug })
    const derived = deriveIngredientCoverage({
      fm: page.fm,
      markdown: withOccurrenceRows(page.markdown, repoRoot, page.slug),
      slug: page.slug,
      repoRoot,
      mapping,
    })
    rows.push(derived)
    if (!dryRun) {
      const next = replaceFrontmatter(page.markdown, derived)
      if (next !== page.markdown) writes.push({ abs: page.abs, next, slug: page.slug })
    }
  }
  if (!dryRun) {
    for (const w of writes) fs.writeFileSync(w.abs, w.next)
  }
  const complete = rows.filter((r) => r.evidence_coverage === "complete" && !r.retired).length
  const completeRetired = rows.filter((r) => r.evidence_coverage === "complete" && r.retired).length
  const partial = rows.filter((r) => r.evidence_coverage === "partial").length
  return { rows, writes: writes.length, complete, completeRetired, partial, total: rows.length }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const result = applyCoverage(args.repoRoot, { dryRun: args.dryRun })
  const outPath = path.isAbsolute(args.out) ? args.out : path.join(args.repoRoot, args.out)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  const header = [
    "slug",
    "retired",
    "evidence_coverage",
    "hmtc_standard",
    "hmtc_standard_source",
    "hmtc_category",
    "panel",
    "covered",
    "missing",
  ]
  const lines = [header.join(",")]
  for (const r of result.rows) {
    lines.push([
      r.slug,
      r.retired ? "true" : "false",
      r.evidence_coverage,
      r.standard_slugs.join("+"),
      r.mapping,
      r.hmtc_category ?? "",
      r.panel.join("+"),
      r.covered_analytes.join("+"),
      r.missing_analytes.join("+"),
    ].map(csvEscape).join(","))
  }
  fs.writeFileSync(outPath, lines.join("\n") + "\n")
  console.log(`ingredient evidence_coverage: ${result.total} pages, ${result.complete} complete (active), ${result.completeRetired} complete (retired), ${result.partial} partial`)
  console.log(args.dryRun ? `dry-run; no frontmatter written` : `wrote frontmatter on ${result.writes} pages`)
  console.log(`wrote ${path.relative(args.repoRoot, outPath)}`)
}

const isCli = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url
if (isCli) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
