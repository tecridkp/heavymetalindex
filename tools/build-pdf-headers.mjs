#!/usr/bin/env node
// build-pdf-headers.mjs: write per-PDF HTTP headers for EVERY Heavy Metal Index scholarly PDF
// (ingredients, metals, synthesis; the set in tools/pdf/pdf-catalog.mjs) into vercel.json, so
// each PDF downloads under a descriptive, citable filename and points machines at its DOI.
// Universal rule from 12 Dec 2026 (second brain: standards/UNIVERSAL-PDF-DOI-PUBLISHING-STANDARD.md, O1).
//   Content-Disposition: inline; filename="Heavy-Metal-Index-<Subject>-<Kind>-<Year>.pdf"
//   Link: <https://doi.org/<doi>>; rel="cite-as"   (FAIR Signposting, RFC 8574; only with a DOI)
// The canonical short URLs (/ingredients/<slug>.pdf, /metals/<slug>.pdf, /synthesis/<slug>.pdf)
// never change. Vercel reads headers from the committed vercel.json, so the rules are generated
// here and committed; the PDFs themselves are rendered at deploy time by postbuild.
// Usage: node tools/build-pdf-headers.mjs          (rewrite vercel.json)
//        node tools/build-pdf-headers.mjs --check  (prebuild gate: fail on drift, semantic compare)
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { hmiIdentity } from "./lib/pdf-identity.mjs"
import { eligiblePdfPages } from "./pdf/pdf-catalog.mjs"

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const VERCEL = path.join(REPO, "vercel.json")
// Generated rules are exactly the literal per-PDF sources under these three families.
export const GENERATED_SOURCE = /^\/(ingredients|metals|synthesis)\/[a-z0-9][a-z0-9-]*\.pdf$/
// Vercel caps a project at 2048 routes (headers + redirects + rewrites); stay well inside it.
export const MAX_PDF_RULES = 1200

export function headerRuleFor(id) {
  if (!/^[A-Za-z0-9._-]+\.pdf$/.test(id.filename)) throw new Error("unsafe filename for " + id.pdfPath + ": " + id.filename)
  const headers = [{ key: "Content-Disposition", value: 'inline; filename="' + id.filename + '"' }]
  if (id.doi) headers.push({ key: "Link", value: "<https://doi.org/" + id.doi + '>; rel="cite-as"' })
  return { source: id.pdfPath, headers }
}

export function buildRules(root = REPO) {
  const rules = []
  for (const { cfg, slug, fm } of eligiblePdfPages(root)) rules.push(headerRuleFor(hmiIdentity(fm, cfg.pathSeg, slug)))
  if (rules.length > MAX_PDF_RULES) throw new Error("build-pdf-headers: " + rules.length + " PDF rules exceeds the " + MAX_PDF_RULES + " budget; switch to pattern rules")
  return rules
}

export const isGenerated = (r) => GENERATED_SOURCE.test(String(r && r.source))

// Semantic compare: the build host may reformat or augment vercel.json, so only the generated
// PDF rules are compared (parsed, in order), never the raw bytes.
export function diffRules(current, want) {
  const norm = (r) => JSON.stringify({ source: r && r.source, headers: ((r && r.headers) || []).map((h) => ({ key: h.key, value: h.value })) })
  const n = Math.max(current.length, want.length)
  for (let i = 0; i < n; i++) if (norm(current[i]) !== norm(want[i])) return i
  return -1
}

function main() {
  const cfg = JSON.parse(fs.readFileSync(VERCEL, "utf8"))
  const keep = (cfg.headers || []).filter((r) => !isGenerated(r))
  const want = buildRules()
  if (process.argv.includes("--check")) {
    const current = (cfg.headers || []).filter(isGenerated)
    const bad = diffRules(current, want)
    if (bad !== -1) {
      console.error("build-pdf-headers: first drift at rule " + bad + ": want " + JSON.stringify(want[bad]) + " have " + JSON.stringify(current[bad]) + " (have " + current.length + ", want " + want.length + ")")
      console.error("build-pdf-headers: vercel.json PDF headers are stale. Run node tools/build-pdf-headers.mjs and commit.")
      process.exit(1)
    }
    console.log("build-pdf-headers: OK, " + want.length + " HMI PDFs carry descriptive filenames (" + want.filter((r) => r.headers.length > 1).length + " with cite-as).")
    return
  }
  // Generated rules go BEFORE the site-wide catch-all so they read naturally; header keys do not overlap.
  const catchAll = keep.findIndex((r) => r.source === "/(.*)")
  const headers = catchAll === -1 ? [...keep, ...want] : [...keep.slice(0, catchAll), ...want, ...keep.slice(catchAll)]
  fs.writeFileSync(VERCEL, JSON.stringify({ ...cfg, headers }, null, 2) + "\n")
  console.log("build-pdf-headers: wrote " + want.length + " PDF header rules to vercel.json")
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) main()
