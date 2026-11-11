// Derive evidence_coverage for an HMI ingredient page from cited numerics
// against the HMTc test panel that applies to that ingredient.
//
// complete: every panel analyte has at least one cited source with a numeric
// value on the page. partial: at least one panel analyte is missing a cited
// numeric. Never marks complete without those citations. Never invents numbers.
// Analytes outside the panel are recorded but do not block completeness.

import { coveredAnalytes } from "../ingredient-mint-prep.mjs"
import { panelForIngredient, analyteCovered } from "./hmtc-ingredient-panel.mjs"

export function deriveIngredientCoverage({ fm, markdown, slug, repoRoot, mapping }) {
  const mapped = mapping || panelForIngredient({
    slug,
    category: fm?.category,
    aliases: Array.isArray(fm?.aliases) ? fm.aliases : [],
  }, repoRoot)
  const covered = coveredAnalytes(fm, markdown)
  const coveredSet = new Set(covered)
  const missing = (mapped.panel || []).filter((key) => !analyteCovered(key, coveredSet))
  const coverage = missing.length === 0 && mapped.panel.length > 0 ? "complete" : "partial"
  return {
    slug,
    evidence_coverage: coverage,
    panel: mapped.panel,
    covered_analytes: covered,
    missing_analytes: missing,
    mapping: mapped.mapping,
    standard_slugs: mapped.standard_slugs,
    standard_names: mapped.standard_names,
    hmtc_category: mapped.category,
    hmtc_category_name: mapped.category_name,
    retired: fm?.retired === true,
  }
}
