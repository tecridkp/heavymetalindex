// HMTc test-panel lookup for HMI ingredient pages.
//
// Coverage is complete only when every analyte in the HMTc test panel that
// applies to that ingredient has at least one cited source with a numeric
// value on the HMI page. Analytes outside the panel do not block completeness.
//
// The panel is taken from the committed snapshot of HMTc compiled standards
// (data/mint/hmtc-standard-panels.json), using the same required-claim-surface
// rule as heavymetalcertified/tools/lib/claim-surface.mjs: the eight totals
// always, plus iAs on rice / infant-cereal rows, plus a species that already
// carries a firm numeric maximum level.
//
// Never invent numbers. This module only names the panel and the mapping.

import fs from "node:fs"
import path from "node:path"

export const CLAIM_TOTALS = Object.freeze(["Pb", "tAs", "Cd", "tHg", "Ni", "Sn", "Al", "Cr"])
export const SPECIES = Object.freeze(["iAs", "MeHg", "Cr-VI"])

export const CURATED_STANDARD_MAP = Object.freeze({
  rice: ["rice-bulk-grain"],
  cocoa: ["chocolate", "cocoa-beverage-mixes"],
  tea: ["true-tea-camellia-sinensis"],
  "true-tea": ["true-tea-camellia-sinensis"],
  wheat: ["flour-non-rice"],
  flour: ["flour-non-rice"],
  sugar: ["refined-sugar"],
  chicken: ["poultry-product"],
  poultry: ["poultry-product"],
  turkey: ["poultry-product"],
  "camel-milk": ["dairy-milk-camel"],
  beef: ["beef-product"],
  pork: ["pork-product"],
  eggs: ["eggs-product"],
  egg: ["eggs-product"],
  milk: ["dairy-milk-cow"],
  "cow-milk": ["dairy-milk-cow"],
  cheese: ["dairy-cheese"],
  yogurt: ["dairy-yogurt-cultured"],
  "leafy-greens": ["leafy-vegetables-other"],
  "leafy-vegetables": ["leafy-vegetables-other"],
  "baby-cereals-dry": ["baby-cereals-dry-rice-based", "baby-cereals-dry-non-rice"],
  "fruit-purees": ["fruit-purees-general"],
  "mixed-meals": ["mixed-meals-rice-containing", "mixed-meals-non-rice"],
  "root-vegetable-purees": ["root-vegetable-purees-single-ingredient"],
  "teething-and-snacks": ["teething-and-snacks-rice-based", "teething-and-snacks-non-rice"],
  "infant-formula": ["infant-formula-powder", "infant-formula-rtf-liquid"],
})

// HMI frontmatter category -> HMTc category number. Used only when no
// standard slug maps, so the page still has a default eight-total panel.
export const CATEGORY_CROSSWALK = Object.freeze({
  oil: 30,
  fruit: 4,
  "fruit-product": 4,
  "vegetable-fruit": 4,
  vegetable: 4,
  "root-vegetable": 4,
  "starchy-root": 4,
  "leafy-green": 4,
  "leafy-vegetable": 4,
  leaf: 4,
  "pickled-vegetable": 4,
  "vegetable-preparation": 4,
  "dried-fruit": 4,
  "fruit-seed": 4,
  seafood: 6,
  "fish-seafood": 6,
  shellfish: 6,
  "shellfish-mollusc": 6,
  "aquatic-protein": 6,
  "aquatic-animal": 6,
  "sea-vegetable": 6,
  meat: 11,
  "meat-poultry": 11,
  "meat-composite": 11,
  "organ-meat": 11,
  "terrestrial-animal": 11,
  "animal-food": 11,
  dairy: 24,
  "dairy-dessert": 24,
  "dairy-protein": 24,
  "dairy-fat": 24,
  nut: 28,
  "tree-nut": 28,
  "nut-seed": 28,
  oilseed: 28,
  "tree-crop": 28,
  legume: 27,
  "legume-composite": 27,
  grain: 3,
  "grain-product": 3,
  "cereal-ingredient": 3,
  "breakfast-cereal": 3,
  pseudocereal: 3,
  "vegetable-grain": 3,
  "herb-spice": 34,
  spice: 34,
  herb: 34,
  botanical: 34,
  condiment: 32,
  vinegar: 32,
  sweetener: 31,
  beverage: 5,
  "beverage-ingredient": 5,
  "beverage-composite": 5,
  juice: 5,
  "fruit-juice": 5,
  "juice-composite": 5,
  "plant-milk": 5,
  water: 8,
  fungi: 29,
  "prepared-food": 35,
  "mixed-food": 35,
  dessert: 35,
  "baked-good": 35,
  snack: 35,
  "formula-input-profile": 1,
  "supplement-ingredient": 16,
})

export function defaultClaimPanel(slug = "") {
  const panel = [...CLAIM_TOTALS]
  const s = String(slug || "").toLowerCase()
  if (/baby-cereals/.test(s) || /rice-based|rice-containing|rice-milk|rice-grain|rice-bulk|rice-snack|rice-noodle/.test(s) || /(^|-)rice(-|$)/.test(s)) {
    if (!/non-rice/.test(s)) panel.push("iAs")
  }
  return panel
}

export function loadStandardPanels(repoRoot) {
  const file = path.join(repoRoot, "data/mint/hmtc-standard-panels.json")
  const raw = JSON.parse(fs.readFileSync(file, "utf8"))
  const bySlug = new Map()
  for (const rec of raw.standards || []) {
    bySlug.set(rec.slug, rec)
  }
  return { meta: raw, bySlug }
}

function unique(list) {
  const out = []
  const seen = new Set()
  for (const item of list) {
    if (!item || seen.has(item)) continue
    seen.add(item)
    out.push(item)
  }
  return out
}

function unionPanels(records, fallbackSlug) {
  const panel = []
  const seen = new Set()
  for (const rec of records) {
    for (const a of rec.required_panel || defaultClaimPanel(rec.slug)) {
      if (!seen.has(a)) {
        seen.add(a)
        panel.push(a)
      }
    }
  }
  if (!panel.length) return defaultClaimPanel(fallbackSlug)
  return panel
}

export function mapIngredientToStandards({ slug, category, aliases = [] }, { bySlug }) {
  const base = String(slug || "").split("/").pop().toLowerCase()
  const tried = []
  const candidates = []

  const consider = (name, source) => {
    if (!name) return
    tried.push(name)
    const rec = bySlug.get(name)
    if (rec) candidates.push({ rec, source })
  }

  consider(base, "exact-slug")
  const curated = CURATED_STANDARD_MAP[base]
  if (curated) {
    for (const name of curated) consider(name, "curated")
  }
  consider(`${base}-product`, "product-suffix")
  consider(`${base}s-product`, "product-suffix")
  if (base.endsWith("s")) consider(`${base.slice(0, -1)}-product`, "product-suffix")
  if (!base.endsWith("s")) consider(`${base}s`, "plural")
  if (base.endsWith("s")) consider(base.slice(0, -1), "singular")

  for (const alias of aliases) {
    const a = String(alias || "").toLowerCase().replace(/\s+/g, "-")
    if (a && a !== base) consider(a, "alias")
  }

  if (candidates.length) {
    const records = unique(candidates.map((c) => c.rec.slug)).map((s) => bySlug.get(s))
    const source = candidates[0].source
    return {
      standards: records,
      standard_slugs: records.map((r) => r.slug),
      standard_names: records.map((r) => r.name),
      mapping: source,
      panel: unionPanels(records, base),
      category: records[0].category ?? null,
      category_name: records[0].category_name ?? null,
    }
  }

  const cat = CATEGORY_CROSSWALK[String(category || "").toLowerCase()]
  if (cat != null) {
    const inCat = [...bySlug.values()].filter((r) => Number(r.category) === Number(cat))
    // Category default: eight totals (plus rice iAs if the ingredient itself is rice-like).
    // Do not union every species from every row in the category; that would
    // require iAs of a rice-containing row on an unrelated produce page.
    return {
      standards: [],
      standard_slugs: [],
      standard_names: [],
      mapping: `category-default:${cat}`,
      panel: defaultClaimPanel(base),
      category: cat,
      category_name: inCat[0]?.category_name ?? null,
    }
  }

  return {
    standards: [],
    standard_slugs: [],
    standard_names: [],
    mapping: "default-claim-panel",
    panel: defaultClaimPanel(base),
    category: null,
    category_name: null,
  }
}

export function panelForIngredient(page, repoRoot) {
  const { bySlug } = loadStandardPanels(repoRoot)
  return mapIngredientToStandards(page, { bySlug })
}

// Panel keys are HMTc claim-surface symbols. A cited "arsenic" result counts
// toward total arsenic only when the key tAs or As is present. Species
// (iAs, MeHg, Cr-VI) must be cited as that species.
export const PANEL_SYNONYMS = Object.freeze({
  tAs: ["tAs", "As"],
  tHg: ["tHg", "Hg"],
  Cr: ["Cr"],
  "Cr-VI": ["Cr-VI"],
  iAs: ["iAs"],
  MeHg: ["MeHg"],
  Pb: ["Pb"],
  Cd: ["Cd"],
  Ni: ["Ni"],
  Sn: ["Sn"],
  Al: ["Al"],
})

export function analyteCovered(panelKey, coveredSet) {
  const keys = PANEL_SYNONYMS[panelKey] || [panelKey]
  return keys.some((k) => coveredSet.has(k))
}
