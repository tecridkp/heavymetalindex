import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { generateSuffix, wikiSlug } from "./lib/doi-suffix.mjs"

const MINTED_SYNTHESIS = [
  ["synthesis/antimony-in-baby-products", "hmi.antimony-in-baby-products"],
  ["synthesis/aquaculture-vs-wild-contamination-differential", "hmi.aquaculture-vs-wild-contamination-differential"],
  ["synthesis/bivalve-cadmium-amplification", "hmi.bivalve-cadmium-amplification"],
  ["synthesis/breastmilk-heavy-metal-exposure-pathway", "hmi.breastmilk-heavy-metal-exposure-pathway"],
  ["synthesis/climate-fish-mehg-projections", "hmi.climate-fish-mehg-projections"],
  ["synthesis/climate-metals-tradeoffs", "hmi.climate-metals-tradeoffs"],
  ["synthesis/combined-exposure-underprotection", "hmi.combined-exposure-underprotection"],
  ["synthesis/cooking-does-not-reduce-mehg", "hmi.cooking-does-not-reduce-mehg"],
  ["synthesis/cookware-utensil-metal-leaching-pathway", "hmi.cookware-utensil-metal-leaching-pathway"],
  ["synthesis/dietary-nickel-plant-staple-accumulation", "hmi.dietary-nickel-plant-staple-accumulation"],
  ["synthesis/eu-regulatory-framework-timeline", "hmi.eu-regulatory-framework-timeline"],
  ["synthesis/heavy-metals-in-baby-lotions-oils-and-powders", "hmi.heavy-metals-in-baby-lotions-oils-and-powders"],
  ["synthesis/heavy-metals-in-baby-wipes", "hmi.heavy-metals-in-baby-wipes"],
  ["synthesis/heavy-metals-in-diaper-creams", "hmi.heavy-metals-in-diaper-creams"],
  ["synthesis/heavy-metals-in-mineral-baby-sunscreens", "hmi.heavy-metals-in-mineral-baby-sunscreens"],
  ["synthesis/infant-formula-metal-amplification", "hmi.infant-formula-metal-amplification"],
  ["synthesis/metals-microbiome-disease-pathogenesis", "hmi.metals-microbiome-disease-pathogenesis"],
  ["synthesis/mining-impacted-freshwater-fish", "hmi.mining-impacted-freshwater-fish"],
  ["synthesis/organ-meat-cadmium-lead-accumulation", "hmi.organ-meat-cadmium-lead-accumulation"],
  ["synthesis/organic-certification-not-protective", "hmi.organic-certification-not-protective"],
  ["synthesis/organoarsenical-inertness-assumption", "hmi.organoarsenical-inertness-assumption"],
  ["synthesis/proof-before-the-floor", "hmi.proof-before-the-floor"],
  ["synthesis/se-hg-molar-ratio-certification-debate", "hmi.se-hg-molar-ratio-certification-debate"],
  ["synthesis/seaweed-cd-as-contamination", "hmi.seaweed-cd-as-contamination"],
  ["synthesis/spice-adulteration-lead-infants", "hmi.spice-adulteration-lead-infants"],
  ["synthesis/subsistence-fishing-mehg-disparity", "hmi.subsistence-fishing-mehg-disparity"],
  ["synthesis/supplement-botanical-lead-pathway", "hmi.supplement-botanical-lead-pathway"],
  ["synthesis/tea-multi-metal-bioaccumulation", "hmi.tea-multi-metal-bioaccumulation"],
  ["synthesis/tin-canned-food-acidic-matrix-migration", "hmi.tin-canned-food-acidic-matrix-migration"],
  ["synthesis/us-chocolate-lead-temporal-decline", "hmi.us-chocolate-lead-temporal-decline"],
  ["synthesis/wastewater-irrigation-multimetal-crop-pathway", "hmi.wastewater-irrigation-multimetal-crop-pathway"]
]

test("ingredient suffixes use the unambiguous hmi.ingredient.<slug> scheme", () => {
  assert.equal(generateSuffix("ingredients/olive-oil"), "hmi.ingredient.olive-oil")
  assert.equal(generateSuffix("ingredients/baby-food"), "hmi.ingredient.baby-food")
  assert.equal(generateSuffix("wiki/ingredients/cashews.md"), "hmi.ingredient.cashews")
})

test("product and synthesis suffixes stay basename-only so existing synthesis DOIs do not change", () => {
  assert.equal(generateSuffix("products/olive-oil"), "hmi.olive-oil")
  assert.equal(generateSuffix("synthesis/aquaculture-vs-wild-contamination-differential"), "hmi.aquaculture-vs-wild-contamination-differential")
  assert.equal(generateSuffix("metals/lead"), "hmi.lead")
})

test("the same basename no longer collides across ingredients and products", () => {
  const ingredient = generateSuffix("ingredients/olive-oil")
  const product = generateSuffix("products/olive-oil")
  assert.notEqual(ingredient, product)
  assert.equal(ingredient, "hmi.ingredient.olive-oil")
  assert.equal(product, "hmi.olive-oil")
})

test("wikiSlug strips the repo root, wiki/ prefix, and .md suffix", () => {
  assert.equal(wikiSlug("/repo/wiki/ingredients/olive-oil.md", "/repo"), "ingredients/olive-oil")
  assert.equal(wikiSlug("wiki/synthesis/foo.md", "."), "synthesis/foo")
})

test("all 31 existing synthesis DOIs keep their minted suffixes", () => {
  for (const [slug, suffix] of MINTED_SYNTHESIS) {
    assert.equal(generateSuffix(slug), suffix, slug)
  }
})

test("suffixes are unique across current wiki ingredient, product, and synthesis pages", () => {
  const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
  const families = ["ingredients", "products", "synthesis"]
  const bySuffix = new Map()
  const collisions = []
  for (const family of families) {
    const dir = path.join(repoRoot, "wiki", family)
    if (!fs.existsSync(dir)) continue
    const stack = [dir]
    while (stack.length) {
      const current = stack.pop()
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const abs = path.join(current, entry.name)
        if (entry.isDirectory()) {
          if (!entry.name.startsWith(".")) stack.push(abs)
          continue
        }
        if (!entry.name.endsWith(".md") || entry.name === "index.md" || entry.name.startsWith("_")) continue
        const slug = wikiSlug(abs, repoRoot)
        if (slug.includes("/categories/")) continue
        const suffix = generateSuffix(slug)
        if (bySuffix.has(suffix)) collisions.push([suffix, bySuffix.get(suffix), slug])
        else bySuffix.set(suffix, slug)
      }
    }
  }
  assert.equal(collisions.length, 0, JSON.stringify(collisions.slice(0, 10)))
})
