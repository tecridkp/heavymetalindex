// Narrow documented-gap exception for ingredient evidence_coverage.
// A panel analyte may be substantiated without a cited numeric only when this
// allowlist, the page citation, and the agency source all agree that no
// occurrence data exists. Do not widen this without an agency opinion.

import fs from "node:fs"
import path from "node:path"

export const DOCUMENTED_GAP_ALLOWLIST = {
  "olive-oil": {
    "Cr-VI": new Set(["efsa-chromium-contam-2014"]),
  },
}

const GAP_PHRASE = {
  "Cr-VI": /no occurrence data on Cr\(VI\) in food/i,
}

export function ingredientSlug(slug) {
  return String(slug || "").split("/").pop()
}

export function normalizeDocumentedGaps(value) {
  if (value == null) return []
  const rows = Array.isArray(value) ? value : [value]
  const out = []
  for (const row of rows) {
    if (!row || typeof row !== "object") continue
    const analyte = String(row.analyte || row.analyte_key || "").trim()
    const source = String(row.source || row.cite_key || "").trim()
    if (analyte && source) out.push({ analyte, source })
  }
  return out
}

function sourceIsCited(markdown, source) {
  const body = String(markdown || "")
  const key = source.replace(/^sources\//, "")
  return body.includes(`[[sources/${key}`) || body.includes(`/sources/${key}`)
}

function agencySourceDocumentsGap(repoRoot, source, analyte) {
  if (!repoRoot) return false
  const file = path.join(repoRoot, "wiki/sources", `${source.replace(/^sources\//, "")}.md`)
  if (!fs.existsSync(file)) return false
  const raw = fs.readFileSync(file, "utf8")
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/)
  const fm = fmMatch ? fmMatch[1] : ""
  const isAgency = /source_type:\s*gov(-report)?\b/i.test(fm) || /source_type:\s*government\b/i.test(fm)
  if (!isAgency) return false
  const phrase = GAP_PHRASE[analyte]
  if (phrase && !phrase.test(raw)) return false
  return true
}

// Returns gap entries that are both declared on the page and valid under the
// allowlist, citation, and agency-source checks.
export function acceptedDocumentedGaps({ fm, markdown, slug, repoRoot }) {
  const base = ingredientSlug(slug)
  const allowed = DOCUMENTED_GAP_ALLOWLIST[base]
  if (!allowed) return []
  const accepted = []
  for (const entry of normalizeDocumentedGaps(fm?.evidence_coverage_documented_gap)) {
    if (!allowed[entry.analyte]?.has(entry.source)) continue
    if (!sourceIsCited(markdown, entry.source)) continue
    if (!agencySourceDocumentsGap(repoRoot, entry.source, entry.analyte)) continue
    accepted.push(entry)
  }
  return accepted
}

