#!/usr/bin/env node
// Builds data/at-a-glance/ingredients.json, the data behind the "At a glance"
// block rendered by quartz/components/AtAGlance.tsx at the top of every
// ingredient page.
//
// Reads only small inputs (page frontmatter, the occurrence baselines sidecar
// and the regulatory limit register), never the full page bodies, so it stays
// fast even though wiki/ingredients/rice.md is about 17 MB.
//
//   node tools/at-a-glance/build-at-a-glance.mjs          # write
//   node tools/at-a-glance/build-at-a-glance.mjs --check  # fail if stale

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  ANALYTE_NAMES,
  BASIS_LABEL,
  loadLimitMap,
  loadLimits,
  parseBaselines,
  position,
  resolveLimits,
  rowLimits,
  selectRows,
  verdict,
} from "./lib.mjs"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const OCC = path.join(ROOT, "quartz/static/data/occurrence")
const OUT = path.join(ROOT, "data/at-a-glance/ingredients.json")

/** Read only the YAML frontmatter block of a markdown file. */
export function readFrontmatter(file) {
  const fd = fs.openSync(file, "r")
  try {
    let text = ""
    const buf = Buffer.alloc(65536)
    let pos = 0
    for (;;) {
      const n = fs.readSync(fd, buf, 0, buf.length, pos)
      if (n <= 0) break
      text += buf.toString("utf8", 0, n)
      pos += n
      const end = text.indexOf("\n---", 4)
      if (text.startsWith("---") && end > 0) return text.slice(4, end)
      if (!text.startsWith("---")) return ""
      if (pos > 2_000_000) break
    }
    return ""
  } finally {
    fs.closeSync(fd)
  }
}

export const fmValue = (fm, key) => {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, "m"))
  if (!m) return null
  return m[1].trim().replace(/^['"]|['"]$/g, "") || null
}

const sourceTitleCache = new Map()
function sourceMeta(slug) {
  if (sourceTitleCache.has(slug)) return sourceTitleCache.get(slug)
  const file = path.join(ROOT, "wiki/sources", `${slug}.md`)
  let meta = null
  if (fs.existsSync(file)) {
    const fm = readFrontmatter(file)
    const authors = fm.match(/^authors?:([\s\S]*?)^\w/m)?.[1] ?? ""
    // House rule: never cite the owner's own papers.
    if (/karen\s+(m\.?\s+)?pendergrass|pendergrass,?\s+k\b/i.test(authors + fmValue(fm, "author"))) meta = null
    else meta = { slug, title: fmValue(fm, "title") ?? slug }
  }
  sourceTitleCache.set(slug, meta)
  return meta
}

const sourceTypeCache = new Map()
/** The source_type recorded on a source page ("peer-reviewed", "dataset", ...), or null. */
function sourceType(slug) {
  if (sourceTypeCache.has(slug)) return sourceTypeCache.get(slug)
  const file = path.join(ROOT, "wiki/sources", `${slug}.md`)
  const type = fs.existsSync(file) ? fmValue(readFrontmatter(file), "source_type") : null
  sourceTypeCache.set(slug, type)
  return type
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export function buildPage(slug, fm, limits, limitMap) {
  const name = fmValue(fm, "title") ?? slug
  const refs = parseBaselines(path.join(OCC, `${slug}.baselines.json`))
  const groups = selectRows(refs)
  // The verdict words a one-family row by what the family is (study, sampling
  // programme or another source group), so attach each row's source types.
  for (const g of groups) for (const r of g.rows) r.sourceTypes = r.sourceSlugs.map(sourceType)
  if (!groups.length) {
    return {
      name,
      status: "no-data",
      reason: refs.length
        ? "Measured references exist for this food, but none yet rests on four or more reference units."
        : "No food-specific occurrence references have been extracted for this page yet.",
    }
  }
  const pageLimits = resolveLimits(limitMap.pages?.[slug], limits)
  const analytes = groups.map((g) => ({
    analyte: g.analyte,
    name: ANALYTE_NAMES[g.analyte] ?? g.analyte,
    rows: g.rows.map((r) => {
      const ls = rowLimits(r, pageLimits)
      return {
        label: cap(r.material || name),
        basis: r.basis,
        basisLabel: BASIS_LABEL[r.basis],
        scope: r.scope,
        unit: r.unit,
        q1: r.q1,
        median: r.median,
        q3: r.q3,
        units: r.units,
        families: r.families,
        sources: r.sourceSlugs.map(sourceMeta).filter(Boolean),
        limits: ls.map((l) => ({
          id: l.id,
          value: l.value,
          jurisdiction: l.jurisdiction,
          label: l.label,
          status: l.status,
          page: l.page,
          url: l.url,
          position: position(r, l),
        })),
        // Limits mapped for this analyte but not drawn because the row is a
        // different basis (dry weight or cooked) from the legal scope.
        offBasisLimits: pageLimits
          .filter((l) => l.analyte === r.analyte && l.appliesTo !== r.basis && (!l.material || l.material === r.material))
          .map((l) => ({ jurisdiction: l.jurisdiction, label: l.label, value: l.value })),
      }
    }),
  }))
  return {
    name,
    status: "chart",
    verdict: verdict(groups, pageLimits, name),
    anyLimit: analytes.some((a) => a.rows.some((r) => r.limits.length)),
    analytes,
  }
}

export function buildAll() {
  const limits = loadLimits(ROOT)
  const limitMap = loadLimitMap(ROOT)
  const dir = path.join(ROOT, "wiki/ingredients")
  const pages = {}
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "index.md").sort()) {
    const fm = readFrontmatter(path.join(dir, f))
    const type = fmValue(fm, "type")
    if (type !== "ingredient") continue
    if (fmValue(fm, "redirect_target")) continue
    const slug = f.replace(/\.md$/, "")
    pages[slug] = buildPage(slug, fm, limits, limitMap)
  }
  for (const slug of Object.keys(limitMap.pages ?? {})) {
    if (!pages[slug]) throw new Error(`limit-map: ${slug} is not a published ingredient page`)
  }
  const counts = Object.values(pages).reduce((acc, p) => ((acc[p.status] = (acc[p.status] ?? 0) + 1), acc), {})
  return { schema: 1, generator: "tools/at-a-glance/build-at-a-glance.mjs", counts, pages }
}

function main() {
  const data = buildAll()
  const json = JSON.stringify(data, null, 1) + "\n"
  if (process.argv.includes("--check")) {
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : ""
    if (cur !== json) {
      console.error("at-a-glance: data/at-a-glance/ingredients.json is stale; run node tools/at-a-glance/build-at-a-glance.mjs")
      process.exit(1)
    }
    console.log("at-a-glance: up to date", data.counts)
    return
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, json)
  console.log("at-a-glance: wrote", path.relative(ROOT, OUT), data.counts)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
