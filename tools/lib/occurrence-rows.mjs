// Shared loader for occurrence rows that tools/shrink-occurrence-tables.mjs
// moved out of ingredient pages into
// quartz/static/data/occurrence/<slug>.rows.json, grouped by analyte.
//
// Rule: any HMI tool that reads occurrence rows must load these sidecars
// through this helper, so sidecar rows are counted exactly like in-page rows.
// Rebuilds the rows as <tbody data-analyte-group="..."> blocks, the same
// markup the page carried before the shrink. Returns "" when the page has no
// sidecar.

import fs from "node:fs"
import path from "node:path"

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

// Idempotent: if the markdown already carries this sidecar's rows (for
// example a caller rehydrated it earlier), it is returned unchanged.
// Only pages that point at their sidecar (data-rows-src=".../<slug>.rows.json")
// had rows moved out. Synthetic or partial markdown that reuses a real slug
// without that pointer is left unchanged.
export function pageReferencesSidecar(markdown, slug) {
  const base = String(slug || "").split("/").pop()
  if (!base) return false
  const escaped = base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`data-rows-src=["'][^"']*/${escaped}\.rows\.json["']`).test(String(markdown || ""))
}

export function withOccurrenceRows(markdown, repoRoot, slug) {
  if (!pageReferencesSidecar(markdown, slug)) return markdown
  const extra = occurrenceRowsHtml(repoRoot, slug)
  if (!extra) return markdown
  const text = String(markdown || "")
  if (text.includes(extra)) return markdown
  return text.replace(/\n?$/, "\n") + extra
}
