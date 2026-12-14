// Derive evidence_coverage for an HMI ingredient page from cited numerics
// against the HMTc test panel that applies to that ingredient.
//
// complete: every panel analyte has at least one cited source with a numeric
// value on the page, or (narrow exception) a cited agency opinion that
// documents the absence of occurrence data for that analyte. partial: at least
// one panel analyte is still missing that backing. Never marks complete
// without those citations. Never invents numbers. Analytes outside the panel
// are recorded but do not block completeness.

import { coveredAnalytes } from "../ingredient-mint-prep.mjs"
import { withOccurrenceRows } from "./occurrence-rows.mjs"
import { panelForIngredient, analyteCovered } from "./hmtc-ingredient-panel.mjs"
import { acceptedDocumentedGaps } from "./documented-gap.mjs"

export { DOCUMENTED_GAP_ALLOWLIST, acceptedDocumentedGaps, normalizeDocumentedGaps, ingredientSlug } from "./documented-gap.mjs"

export function deriveIngredientCoverage({ fm, markdown, slug, repoRoot, mapping }) {
  const mapped = mapping || panelForIngredient({
    slug,
    category: fm?.category,
    aliases: Array.isArray(fm?.aliases) ? fm.aliases : [],
  }, repoRoot)
  // Count rows moved into quartz/static/data/occurrence/<slug>.rows.json too.
  markdown = withOccurrenceRows(markdown, repoRoot, slug)
  const covered = coveredAnalytes(fm, markdown)
  const coveredSet = new Set(covered)
  const documentedGaps = acceptedDocumentedGaps({ fm, markdown, slug, repoRoot })
  const gapSet = new Set(documentedGaps.map((g) => g.analyte))
  const missing = (mapped.panel || []).filter((key) => !analyteCovered(key, coveredSet) && !gapSet.has(key))
  const coverage = missing.length === 0 && mapped.panel.length > 0 ? "complete" : "partial"
  return {
    slug,
    evidence_coverage: coverage,
    panel: mapped.panel,
    covered_analytes: covered,
    missing_analytes: missing,
    documented_gaps: documentedGaps,
    mapping: mapped.mapping,
    standard_slugs: mapped.standard_slugs,
    standard_names: mapped.standard_names,
    hmtc_category: mapped.category,
    hmtc_category_name: mapped.category_name,
    retired: fm?.retired === true,
  }
}
