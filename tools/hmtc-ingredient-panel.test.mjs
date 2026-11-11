import test from "node:test"
import assert from "node:assert/strict"
import path from "node:path"
import { fileURLToPath } from "node:url"
import {
  mapIngredientToStandards,
  loadStandardPanels,
  defaultClaimPanel,
  analyteCovered,
  CURATED_STANDARD_MAP,
} from "./lib/hmtc-ingredient-panel.mjs"
import { deriveIngredientCoverage } from "./lib/ingredient-coverage.mjs"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const { bySlug } = loadStandardPanels(repoRoot)

test("rice maps to the rice-bulk-grain standard and requires iAs on the panel", () => {
  const mapped = mapIngredientToStandards({ slug: "rice", category: "grain" }, { bySlug })
  assert.deepEqual(mapped.standard_slugs, ["rice-bulk-grain"])
  assert.equal(mapped.mapping, "curated")
  assert.ok(mapped.panel.includes("iAs"))
  for (const key of ["Pb", "tAs", "Cd", "tHg", "Ni", "Sn", "Al", "Cr"]) {
    assert.ok(mapped.panel.includes(key), key)
  }
})

test("olive-oil maps exactly and includes firm Cr-VI but not subsumed iAs or MeHg", () => {
  const mapped = mapIngredientToStandards({ slug: "olive-oil", category: "oil" }, { bySlug })
  assert.deepEqual(mapped.standard_slugs, ["olive-oil"])
  assert.equal(mapped.mapping, "exact-slug")
  assert.ok(mapped.panel.includes("Cr-VI"))
  assert.ok(!mapped.panel.includes("iAs"))
  assert.ok(!mapped.panel.includes("MeHg"))
})

test("baby-cereals-dry unions the rice and non-rice compiled rows, so iAs stays required", () => {
  const mapped = mapIngredientToStandards({ slug: "baby-cereals-dry" }, { bySlug })
  assert.deepEqual(mapped.standard_slugs, CURATED_STANDARD_MAP["baby-cereals-dry"])
  assert.ok(mapped.panel.includes("iAs"))
})

test("an unmapped fruit uses the category default eight-total panel, not a juice standard", () => {
  const mapped = mapIngredientToStandards({ slug: "banana", category: "fruit" }, { bySlug })
  assert.equal(mapped.mapping, "category-default:4")
  assert.deepEqual(mapped.standard_slugs, [])
  assert.deepEqual(mapped.panel, defaultClaimPanel("banana"))
  assert.ok(!mapped.panel.includes("iAs"))
})

test("turkey and camel-milk use curated maps onto existing compiled standards", () => {
  const turkey = mapIngredientToStandards({ slug: "turkey", category: "meat" }, { bySlug })
  assert.deepEqual(turkey.standard_slugs, ["poultry-product"])
  const camel = mapIngredientToStandards({ slug: "camel-milk" }, { bySlug })
  assert.deepEqual(camel.standard_slugs, ["dairy-milk-camel"])
})

test("beef maps to the beef-product standard", () => {
  const mapped = mapIngredientToStandards({ slug: "beef", category: "meat" }, { bySlug })
  assert.deepEqual(mapped.standard_slugs, ["beef-product"])
  assert.ok(["curated", "product-suffix"].includes(mapped.mapping))
})

test("tAs is covered by a cited As result; iAs and Cr-VI are not inferred from the parent total", () => {
  const covered = new Set(["As", "Cr", "Hg"])
  assert.equal(analyteCovered("tAs", covered), true)
  assert.equal(analyteCovered("iAs", covered), false)
  assert.equal(analyteCovered("Cr", covered), true)
  assert.equal(analyteCovered("Cr-VI", covered), false)
  assert.equal(analyteCovered("tHg", covered), true)
  assert.equal(analyteCovered("MeHg", covered), false)
})

test("deriveIngredientCoverage is complete only when every panel analyte has a cited numeric", () => {
  const markdown = `---
title: Fixture Oil
type: ingredient
commodity: fixture-oil
evidence_coverage: partial
---
<div class="hmi-analyte-explorer">
<select data-filter-analyte>
<option value="Pb">Lead</option>
<option value="Cd">Cadmium</option>
<option value="Sb">Antimony</option>
</select>
<tbody data-analyte-group="Pb"><tr><td>12 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="Cd"><tr><td>3 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
</div>
`
  const mapping = { panel: ["Pb", "Cd"], standard_slugs: ["fixture-oil"], standard_names: ["Fixture oil"], mapping: "curated", category: 30, category_name: "Oils" }
  const complete = deriveIngredientCoverage({
    fm: { title: "Fixture Oil", category: "oil" },
    markdown,
    slug: "ingredients/fixture-oil",
    repoRoot,
    mapping,
  })
  assert.equal(complete.evidence_coverage, "complete")
  assert.deepEqual(complete.missing_analytes, [])

  const partial = deriveIngredientCoverage({
    fm: { title: "Fixture Oil", category: "oil" },
    markdown,
    slug: "ingredients/fixture-oil",
    repoRoot,
    mapping: { ...mapping, panel: ["Pb", "Cd", "tAs"] },
  })
  assert.equal(partial.evidence_coverage, "partial")
  assert.deepEqual(partial.missing_analytes, ["tAs"])
})


test("olive-oil Cr-VI documented gap is complete only with a cited agency opinion", () => {
  const fm = {
    title: "Olive Oil",
    category: "oil",
    evidence_coverage_documented_gap: [{ analyte: "Cr-VI", source: "efsa-chromium-contam-2014" }],
  }
  const mapping = {
    panel: ["Pb", "tAs", "Cd", "tHg", "Ni", "Sn", "Al", "Cr", "Cr-VI"],
    standard_slugs: ["olive-oil"],
    standard_names: ["Olive oil"],
    mapping: "exact-slug",
    category: 30,
    category_name: "Oils",
  }
  const numerics = `<!-- BEGIN: hmi-cited-measurements -->
<select data-filter-analyte>
<option value="Pb">Lead</option>
</select>
<tbody data-analyte-group="Pb"><tr><td>12 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="tAs"><tr><td>4 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="Cd"><tr><td>3 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="tHg"><tr><td>1 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="Ni"><tr><td>8 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="Sn"><tr><td>2 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="Al"><tr><td>20 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
<tbody data-analyte-group="Cr"><tr><td>5 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr></tbody>
`
  const withCite = numerics + `The Panel found no occurrence data on Cr(VI) in food. [[sources/efsa-chromium-contam-2014|26]]\n`
  const complete = deriveIngredientCoverage({
    fm,
    markdown: withCite,
    slug: "olive-oil",
    repoRoot,
    mapping,
  })
  assert.equal(complete.evidence_coverage, "complete")
  assert.deepEqual(complete.missing_analytes, [])
  assert.deepEqual(complete.documented_gaps, [{ analyte: "Cr-VI", source: "efsa-chromium-contam-2014" }])

  const noCite = deriveIngredientCoverage({
    fm,
    markdown: numerics,
    slug: "olive-oil",
    repoRoot,
    mapping,
  })
  assert.equal(noCite.evidence_coverage, "partial")
  assert.deepEqual(noCite.missing_analytes, ["Cr-VI"])

  const otherFood = deriveIngredientCoverage({
    fm,
    markdown: withCite,
    slug: "sunflower-oil",
    repoRoot,
    mapping,
  })
  assert.equal(otherFood.evidence_coverage, "partial")
  assert.deepEqual(otherFood.missing_analytes, ["Cr-VI"])
})
