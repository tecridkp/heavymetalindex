import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { withOccurrenceRows, occurrenceRowsSidecarPath } from "./occurrence-rows.mjs"
import { deriveIngredientCoverage } from "./ingredient-coverage.mjs"
import { applyCoverage } from "../derive-ingredient-evidence-coverage.mjs"
import { runMintPrep } from "../ingredient-mint-prep.mjs"

const explorerPage = `---
title: Fixture Oil
type: ingredient
commodity: fixture-oil
evidence_coverage: complete
---
# Fixture Oil

<div class="hmi-analyte-explorer" data-analyte-explorer>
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

function makeRoot({ withSidecar }) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "hmi-occurrence-rows-"))
  const shrunk = explorerPage
    .replace(/<tbody data-analyte-group="Cd"[\s\S]*?<\/tbody>\n/, "")
    .replace("data-analyte-explorer>", 'data-analyte-explorer data-rows-src="/static/data/occurrence/fixture-oil.rows.json">')
  fs.mkdirSync(path.join(root, "wiki/ingredients"), { recursive: true })
  fs.writeFileSync(path.join(root, "wiki/ingredients/fixture-oil.md"), shrunk)
  fs.mkdirSync(path.join(root, "data/mint"), { recursive: true })
  fs.copyFileSync(new URL("../../data/mint/hmtc-standard-panels.json", import.meta.url), path.join(root, "data/mint/hmtc-standard-panels.json"))
  if (withSidecar) {
    fs.mkdirSync(path.join(root, "quartz/static/data/occurrence"), { recursive: true })
    fs.writeFileSync(occurrenceRowsSidecarPath(root, "ingredients/fixture-oil"), JSON.stringify({
      version: 1,
      groups: [{
        analyte: "Cd",
        forms: [{
          form: "fixture-oil: Retail oil",
          rows_html: '<tr data-occurrence-row data-source="fda2022-tds-elements-fy2018-fy2020"><td>Retail oil mean 3.1 µg/kg</td><td><a href="../sources/fda2022-tds-elements-fy2018-fy2020">FDA TDS</a></td></tr>',
        }],
      }],
    }))
  }
  return { root, shrunk }
}

const mapping = { panel: ["Pb", "Cd"], standard_slugs: ["fixture-oil"], mapping: "curated" }

test("withOccurrenceRows appends sidecar rows once and is a no-op without a sidecar", () => {
  const { root, shrunk } = makeRoot({ withSidecar: true })
  const bare = makeRoot({ withSidecar: false })
  try {
    const once = withOccurrenceRows(shrunk, root, "ingredients/fixture-oil")
    assert.notEqual(once, shrunk)
    assert.match(once, /<tbody data-analyte-group="Cd">/)
    assert.equal(withOccurrenceRows(once, root, "ingredients/fixture-oil"), once)
    assert.equal(withOccurrenceRows(shrunk, bare.root, "ingredients/fixture-oil"), shrunk)
    // Markdown that reuses a real slug without pointing at its sidecar is untouched.
    assert.equal(withOccurrenceRows("fixture text", process.cwd(), "olive-oil"), "fixture text")
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
    fs.rmSync(bare.root, { recursive: true, force: true })
  }
})

test("deriveIngredientCoverage counts occurrence rows moved to sidecars", () => {
  const { root, shrunk } = makeRoot({ withSidecar: true })
  const bare = makeRoot({ withSidecar: false })
  try {
    const fm = { title: "Fixture Oil", commodity: "fixture-oil" }
    const without = deriveIngredientCoverage({ fm, markdown: shrunk, slug: "ingredients/fixture-oil", repoRoot: bare.root, mapping })
    assert.deepEqual(without.missing_analytes, ["Cd"])
    assert.equal(without.evidence_coverage, "partial")
    const withRows = deriveIngredientCoverage({ fm, markdown: shrunk, slug: "ingredients/fixture-oil", repoRoot: root, mapping })
    assert.deepEqual(withRows.missing_analytes, [])
    assert.equal(withRows.evidence_coverage, "complete")
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
    fs.rmSync(bare.root, { recursive: true, force: true })
  }
})

test("applyCoverage (dry run) counts sidecar rows and writes no frontmatter", () => {
  const { root } = makeRoot({ withSidecar: true })
  try {
    const pagePath = path.join(root, "wiki/ingredients/fixture-oil.md")
    const beforeText = fs.readFileSync(pagePath, "utf8")
    const result = applyCoverage(root, { dryRun: true })
    assert.equal(result.total, 1)
    assert.ok(result.rows[0].covered_analytes.includes("Cd"), result.rows[0].missing_analytes.join("+"))
    assert.equal(fs.readFileSync(pagePath, "utf8"), beforeText)
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})

test("mint-prep and coverage derivation agree on sidecar rows", async () => {
  const { root } = makeRoot({ withSidecar: true })
  try {
    const mint = await runMintPrep(root, { live: false })
    const cov = applyCoverage(root, { dryRun: true })
    assert.ok(mint.pages[0].covered_analytes.includes("Cd"))
    assert.deepEqual([...cov.rows[0].covered_analytes].sort(), [...mint.pages[0].covered_analytes].sort())
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})
