import test from "node:test"
import assert from "node:assert/strict"
import { controlHeadline, foldMitigationExplorer } from "./mitigationCards"

const BAND =
  "HMI editorial magnitude bands: Low is a change greater than 0% and below 25%; Moderate is 25% to below 50%; High is 50% or more. A range spanning bands retains both labels; a qualitative label has no implied percentage."
const btn = (label: string) => `<button type="button" class="hmi-level-button hmi-level-x" data-open-effect aria-label="${label}"><span>x</span></button>`

test("headline names the reduction, size band and trade-off", () => {
  const row = btn("Moderate: Inorganic arsenic: Decreased: open effect details") + btn("High: Cadmium: Increased: open effect details")
  assert.equal(controlHeadline(row), "Lowers inorganic arsenic by 25% to under 50%. Trade-off: raises cadmium by 50% or more.")
})

test("guidance-only rows say no measured change", () => {
  assert.equal(controlHeadline(btn("Not quantified: Lead: Context: open effect details")), "Guidance only for lead, no measured change.")
})

test("same analyte both lower and higher is reported as mixed", () => {
  const row = btn("High: Total mercury: Decreased: x") + btn("High: Total mercury: Increased: x")
  assert.equal(controlHeadline(row), "Mixed results for total mercury: lower in some comparisons, higher in others.")
})

test("fold writes one drawer, strips repeats, keeps evidence", () => {
  const html =
    `<div class="hmi-analyte-explorer hmi-mitigation-explorer"><details class="hmi-mobile-column-help"><summary>About this table</summary><div>` +
    `<span>Effects<button data-info-content="${BAND} All measured analytes stay together."></button></span></div></details>` +
    `<table class="hmi-analyte-table hmi-mitigation-table"><tbody><tr id="r1" data-mitigation-row><td data-label="Control"><strong>Flood</strong></td>` +
    `<td>${btn("High: Lead: Decreased: x")}<button class="hmi-info-button" data-info-content="High decreased. (1-2)/2. ${BAND} Lower lead."></button></td>` +
    `<td><p class="hmi-drawer-section-title" role="heading" aria-level="3">How magnitude is classified</p><p>${BAND}</p><p>Study detail</p></td></tr></tbody></table></div>`
  const out = foldMitigationExplorer(html)
  assert.equal(out.match(/hmi-methods-drawer/g)?.length, 1)
  assert.equal(out.match(/HMI editorial magnitude bands/g)?.length, 1)
  assert.match(out, /<strong>Flood<\/strong><span class="hmi-control-headline">Lowers lead by 50% or more\.<\/span>/)
  assert.match(out, /High decreased\. \(1-2\)\/2\. Lower lead\./)
  assert.match(out, /Study detail/)
  assert.equal(foldMitigationExplorer(out), out)
})
