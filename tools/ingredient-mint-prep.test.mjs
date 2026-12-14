import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import {
  evaluateIngredientPage,
  namedAnalytes,
  coveredAnalytes,
  placeholderHits,
  landingUrl,
  CSV_HEADER,
  toCsvRow,
  summarize,
  runMintPrep,
  withOccurrenceRows,
  splitSentences,
} from "./ingredient-mint-prep.mjs"

const liveOk = { status: 200, finalUrl: "https://heavymetalindex.com/ingredients/fixture-oil" }

const explorerPage = `---
title: Fixture Oil
type: ingredient
commodity: fixture-oil
evidence_coverage: complete
---
# Fixture Oil

<div class="hmi-analyte-explorer" data-analyte-explorer>
<label><select data-filter-analyte>
<option value="">All analytes</option>
<option value="Pb">Lead (Pb)</option>
<option value="Cd">Cadmium (Cd)</option>
</select></label>
<table>
<tbody data-analyte-group="Pb" data-analyte-name="Lead">
<tr><td>Retail oil mean 12.4 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr>
</tbody>
<tbody data-analyte-group="Cd" data-analyte-name="Cadmium">
<tr><td>Retail oil mean 3.1 µg/kg</td><td>[[sources/fda2022-tds-elements-fy2018-fy2020]]</td></tr>
</tbody>
</table>
</div>
`

const citedPage = `---
title: Fixture Tea
type: ingredient
commodity: fixture-tea
evidence_coverage: complete
contamination_profile:
  Pb:
    status: pending
    typical_ppb: [null, null]
  Cd:
    status: pending
    typical_ppb: [null, null]
---
<!-- BEGIN: hmi-cited-measurements -->
Lead was 0.0258 mg/kg and cadmium 0.0089 mg/kg in the commercial sample. Arsenic, mercury, nickel, aluminum, and chromium were not measured in this table. [[sources/begday2026-plant-milk-heavy-metal-safety]]
<!-- END: hmi-cited-measurements -->
`

test("landing URL uses the commodity on heavymetalindex.com", () => {
  assert.equal(landingUrl({ commodity: "olive-oil" }, "ingredients/olive-oil"), "https://heavymetalindex.com/ingredients/olive-oil")
})

test("a compiled explorer page passes when every named analyte has a cited numeric value, coverage is complete, and the landing is 200", () => {
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", type: "ingredient", commodity: "fixture-oil", evidence_coverage: "complete" },
    markdown: explorerPage,
    slug: "ingredients/fixture-oil",
    live: liveOk,
  })
  assert.equal(row.pass, true, row.reasons.join("|"))
  assert.deepEqual(row.named_analytes, ["Cd", "Pb"])
  assert.deepEqual(row.missing_analytes, [])
  assert.equal(row.doi_suffix, "hmi.ingredient.fixture-oil")
})

test("the page fails when evidence_coverage is not complete", () => {
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "partial" },
    markdown: explorerPage,
    slug: "ingredients/fixture-oil",
    live: liveOk,
  })
  assert.equal(row.pass, false)
  assert.ok(row.reasons.some((r) => r.startsWith("evidence_coverage_not_complete:partial")))
})

test("every named analyte needs at least one cited numeric source; unmeasured metals do not count", () => {
  const fm = {
    title: "Fixture Tea",
    commodity: "fixture-tea",
    evidence_coverage: "complete",
    contamination_profile: {
      Pb: { status: "pending", typical_ppb: [null, null] },
      Cd: { status: "pending", typical_ppb: [null, null] },
      iAs: { status: "pending", typical_ppb: [null, null] },
    },
  }
  assert.deepEqual(namedAnalytes(fm, citedPage), ["Cd", "Pb", "iAs"])
  const covered = coveredAnalytes(fm, citedPage)
  assert.ok(covered.includes("Pb"))
  assert.ok(covered.includes("Cd"))
  assert.ok(!covered.includes("iAs"))
  const row = evaluateIngredientPage({ fm, markdown: citedPage, slug: "ingredients/fixture-tea", live: liveOk })
  assert.equal(row.pass, false)
  assert.ok(row.reasons.some((r) => r.includes("missing_cited_numeric") && r.includes("iAs")))
})

test("placeholder or unverified numbers fail the page", () => {
  const markdown = explorerPage.replace("12.4 µg/kg", "TKTK µg/kg")
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "complete" },
    markdown,
    slug: "ingredients/fixture-oil",
    live: liveOk,
  })
  assert.equal(row.pass, false)
  assert.ok(row.reasons.some((r) => r.startsWith("placeholder_or_unverified:")))
  assert.deepEqual(
    placeholderHits({ contamination_profile: { Pb: { status: "populated", typical_ppb: [null, null] } } }, ""),
    ["unverified-profile:Pb"],
  )
})

test("a landing URL that is not 200 fails even when the corpus is otherwise complete", () => {
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "complete" },
    markdown: explorerPage,
    slug: "ingredients/fixture-oil",
    live: { status: 404, finalUrl: "https://heavymetalindex.com/ingredients/fixture-oil" },
  })
  assert.equal(row.pass, false)
  assert.deepEqual(row.reasons, ["landing_not_200:404"])
})

test("CSV rows carry reasons and a suffix, and the summary counts fail families", () => {
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "partial" },
    markdown: explorerPage,
    slug: "ingredients/fixture-oil",
    live: liveOk,
  })
  const csv = toCsvRow(row)
  assert.ok(csv.startsWith("ingredients/fixture-oil,FAIL,"))
  assert.ok(csv.includes("hmi.ingredient.fixture-oil"))
  assert.ok(CSV_HEADER.includes("reasons"))
  const summary = summarize([row])
  assert.equal(summary.fail, 1)
  assert.equal(summary.top_fail_reasons[0][0], "evidence_coverage_not_complete")
})

test("compiled explorer rows that use HTML entities and href source links still count as cited numerics", () => {
  const markdown = `---
title: Fixture Oil
type: ingredient
commodity: fixture-oil
evidence_coverage: complete
---
<div class="hmi-analyte-explorer">
<select data-filter-analyte><option value="Pb">Lead (Pb)</option></select>
<tbody data-analyte-group="Pb" data-analyte-name="Lead">
<tr><td data-label="Food form"><a href="../sources/who-gemsfood-heavy-metal-contaminants">WHO GEMS/Food</a></td><td>&lt;20 µg/kg (below reporting limits)</td></tr>
</tbody>
</div>
`
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "complete" },
    markdown,
    slug: "ingredients/fixture-oil",
    live: liveOk,
  })
  assert.equal(row.pass, true, row.reasons.join("|"))
  assert.deepEqual(row.covered_analytes, ["Pb"])
})

test("honest editorial use of 'not a placeholder' does not fail the page", () => {
  const markdown = explorerPage.replace(
    "</div>",
    "<p>No usable occurrence data was found (a finding, not a placeholder).</p></div>",
  )
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "complete" },
    markdown,
    slug: "ingredients/fixture-oil",
    live: liveOk,
  })
  assert.equal(row.pass, true, row.reasons.join("|"))
})

test("a printed number the page itself calls a placeholder fails", () => {
  const markdown = explorerPage.replace(
    "</div>",
    "<p>The printed 3.0 ppb average is a placeholder: the report lists 3 ppb when every result is below the detection limit.</p></div>",
  )
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "complete" },
    markdown,
    slug: "ingredients/fixture-oil",
    live: liveOk,
  })
  assert.equal(row.pass, false)
  assert.ok(row.reasons.some((r) => r.startsWith("placeholder_or_unverified:")))
})

test("analytes outside the HMTc panel do not block a pass when every panel analyte has a cited numeric", () => {
  const mapping = { panel: ["Pb", "Cd"], standard_slugs: ["fixture-oil"], mapping: "curated" }
  const markdown = explorerPage.replace(
    "</div>",
    `<select data-filter-analyte><option value="Pb">Lead</option><option value="Cd">Cadmium</option><option value="Sb">Antimony</option></select></div>`,
  )
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "complete" },
    markdown,
    slug: "ingredients/fixture-oil",
    live: liveOk,
    mapping,
  })
  assert.equal(row.pass, true, row.reasons.join("|"))
  assert.deepEqual(row.panel_analytes, ["Pb", "Cd"])
  assert.deepEqual(row.missing_analytes, [])
})

test("a retired page fails even when the panel is complete", () => {
  const mapping = { panel: ["Pb", "Cd"], standard_slugs: ["fixture-oil"], mapping: "exact-slug" }
  const row = evaluateIngredientPage({
    fm: { title: "Fixture Oil", commodity: "fixture-oil", evidence_coverage: "complete", retired: true },
    markdown: explorerPage,
    slug: "ingredients/fixture-oil",
    live: liveOk,
    mapping,
  })
  assert.equal(row.pass, false)
  assert.ok(row.reasons.includes("retired_page"))
})

test("occurrence rows moved to quartz/static/data/occurrence/<slug>.rows.json count like in-page rows", async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "hmi-mint-prep-sidecar-"))
  try {
    const shrunkPage = explorerPage
      .replace(/<tbody data-analyte-group="Cd"[\s\S]*?<\/tbody>\n/, "")
      .replace('data-analyte-explorer>', 'data-analyte-explorer data-rows-src="/static/data/occurrence/fixture-oil.rows.json">')
    fs.mkdirSync(path.join(root, "wiki/ingredients"), { recursive: true })
    fs.writeFileSync(path.join(root, "wiki/ingredients/fixture-oil.md"), shrunkPage)
    fs.mkdirSync(path.join(root, "data/mint"), { recursive: true })
    fs.copyFileSync(new URL("../data/mint/hmtc-standard-panels.json", import.meta.url), path.join(root, "data/mint/hmtc-standard-panels.json"))

    const before = await runMintPrep(root, { live: false })
    assert.equal(before.summary.total, 1)
    assert.ok(before.pages[0].missing_analytes.includes("Cd"), before.pages[0].missing_analytes.join("+"))
    assert.ok(!before.pages[0].covered_analytes.includes("Cd"))

    fs.mkdirSync(path.join(root, "quartz/static/data/occurrence"), { recursive: true })
    fs.writeFileSync(
      path.join(root, "quartz/static/data/occurrence/fixture-oil.rows.json"),
      JSON.stringify({
        version: 1,
        groups: [{
          analyte: "Cd",
          forms: [{
            form: "fixture-oil: Retail oil",
            rows_html: '<tr data-occurrence-row data-source="fda2022-tds-elements-fy2018-fy2020"><td>Retail oil mean 3.1 µg/kg</td><td><a href="../sources/fda2022-tds-elements-fy2018-fy2020">FDA TDS</a></td></tr>',
          }],
        }],
      }),
    )

    const after = await runMintPrep(root, { live: false })
    assert.ok(!after.pages[0].missing_analytes.includes("Cd"), after.pages[0].missing_analytes.join("+"))
    assert.ok(after.pages[0].covered_analytes.includes("Cd"))

    const inline = coveredAnalytes({}, explorerPage)
    const rehydrated = coveredAnalytes({}, withOccurrenceRows(shrunkPage, root, "ingredients/fixture-oil"))
    assert.deepEqual(rehydrated, inline)
    assert.equal(withOccurrenceRows("no sidecar", root, "ingredients/other"), "no sidecar")
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test("splitSentences keeps et al., e.g. and i.e. inside one sentence", () => {
  const s = splitSentences("Tin in spices (Islam et al. 2022, Table 2): turmeric 0.17 mg/kg. Next sentence e.g. cumin 1.94 mg/kg and i.e. dry weight. Last one.")
  assert.equal(s.length, 3)
  assert.match(s[0], /Islam et al\. 2022/)
  assert.match(s[1], /e\.g\. cumin/)
})

test("a cited measurement written with 'et al.' still covers the analyte", () => {
  const page = `---
title: Fixture Spice
type: ingredient
commodity: fixture-spice
evidence_coverage: complete
contamination_profile:
  Sn: {status: cited}
---
# Fixture Spice

${"<!-- BEGIN: hmi-cited-measurements -->"}

## Reported measurements

Tin (Sn) in turmeric (Islam et al. 2022, Table 2): mean 0.17 mg/kg dry weight. [[sources/islam2022-bangladesh-northern-spices-nutritional]]

${"<!-- END: hmi-cited-measurements -->"}
`
  const fm = { title: "Fixture Spice", type: "ingredient", evidence_coverage: "complete" }
  assert.ok(coveredAnalytes(fm, page).includes("Sn"))
})
