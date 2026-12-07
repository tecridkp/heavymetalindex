import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import { controlHeadline, foldMitigationExplorer, MITIGATION_ROW, rowEffects } from "./mitigationCards"
import { MITIGATION_ORIENTATION } from "./mitigationOrientation"

const BAND =
  "HMI editorial magnitude bands: Low is a change greater than 0% and below 25%; Moderate is 25% to below 50%; High is 50% or more. A range spanning bands retains both labels; a qualitative label has no implied percentage."
const btn = (label: string) => `<button type="button" class="hmi-level-button hmi-level-x" data-open-effect aria-label="${label}"><span>x</span></button>`

/** A row shaped like the generated tables: effect buttons, drawer labels, converted values. */
function row(id: string, effects: { band: string; analyte: string; dir: string; label: string; start?: number; end?: number }[]) {
  const buttons = effects.map((e) => btn(`${e.band}: ${e.analyte}: ${e.dir}: open effect details`)).join("")
  const results = effects
    .map((e) =>
      e.dir === "Context"
        ? `<p><strong>${e.analyte}</strong><strong>${e.label}</strong></p>`
        : `<p><strong>${e.analyte}</strong><span class="hmi-direction-badge"><span><strong class="hmi-direction-label">${e.dir}</strong><span class="hmi-comparison-value">${e.label}</span></span></span></p>`,
    )
    .join("")
  const grid = effects
    .map((e) => `<tr><td>${e.analyte} (x)</td><td>p</td><td>${e.label}</td><td>${e.start === undefined ? "Numerical baseline not extracted" : `${e.start} \u2192 ${e.end} \u00b5g/kg`}</td><td>o</td></tr>`)
    .join("")
  return (
    `<tr id="mitigation-ingredient-${id}" data-mitigation-row><td data-label="Control"><strong>C</strong></td><td>${buttons}</td>` +
    `<td><details><div data-evidence-content><div class="hmi-selected-result">${results}</div><p>comparator</p>` +
    `<p class="hmi-drawer-section-title" role="heading" aria-level="3">Source measurements and linked outcomes</p>` +
    `<div class="hmi-drawer-table"><table><thead><tr><th>a</th></tr></thead><tbody>${grid}</tbody></table></div></div></details></td></tr>`
  )
}

// ---------------------------------------------------------------- orientation

test("treatment orientation: the Spinach arsenic-free water rows describe clean water, not contaminated water", () => {
  // Recorded effect: contaminated water RAISED arsenic (0.01 to 0.75 and 1.05 to 6.57). Following the advice lowers it.
  const cook = row("t-1", [{ band: "High", analyte: "Total arsenic", dir: "Increased", label: "Higher arsenic with contaminated cooking water", start: 10, end: 750 }])
  const irrigate = row("t-2", [{ band: "High", analyte: "Total arsenic", dir: "Increased", label: "Higher arsenic with contaminated irrigation water", start: 1050, end: 6570 }])
  assert.equal(controlHeadline(cook, ["F1"]), "Lowers total arsenic by 50% or more.")
  assert.equal(controlHeadline(irrigate, ["F1"]), "Lowers total arsenic by 50% or more.")
  assert.doesNotMatch(controlHeadline(cook, ["F1"]), /Raises/)
})

test("the real Spinach rows are tagged and no longer read as raising arsenic", () => {
  assert.deepEqual(MITIGATION_ORIENTATION["spinach-control-3-0"], ["F1"])
  assert.deepEqual(MITIGATION_ORIENTATION["spinach-control-8-0"], ["F1"])
  const t = fs.readFileSync("wiki/ingredients/spinach.md", "utf8")
  const rows = t.match(MITIGATION_ROW) ?? []
  for (const id of ["spinach-control-3-0", "spinach-control-8-0"]) {
    const r = rows.find((x) => x.includes(`id="mitigation-ingredient-${id}"`))!
    assert.equal(controlHeadline(r), "Lowers total arsenic by 50% or more.")
  }
})

test("a flipped effect is resized against the new baseline, not the recorded one", () => {
  // 100 to 130 recorded as Increased by 30% (Moderate). The advice arm is the 100, a 23% reduction (Low).
  const r = row("t-3", [{ band: "Moderate", analyte: "Lead", dir: "Increased", label: "Higher lead with the other arm", start: 100, end: 130 }])
  assert.equal(controlHeadline(r, ["F1"]), "Lowers lead by under 25%.")
  // 100 to 300 recorded as Increased by 200% (High). The reduction is 67% (High). 100 to 160: 60% up, 37.5% down (Moderate).
  const r2 = row("t-4", [{ band: "High", analyte: "Lead", dir: "Increased", label: "Higher", start: 100, end: 160 }])
  assert.equal(controlHeadline(r2, ["F1"]), "Lowers lead by 25% to under 50%.")
})

test("a flipped effect without extracted values claims no size", () => {
  const r = row("t-5", [{ band: "High", analyte: "Lead", dir: "Increased", label: "Higher", start: undefined }])
  assert.equal(controlHeadline(r, ["F1"]), "Lowers lead (size not quantified).")
})

test("a treatment-oriented decrease keeps its recorded size and a recorded increase stays a trade-off", () => {
  const r = row("t-6", [
    { band: "Moderate", analyte: "Inorganic arsenic", dir: "Decreased", label: "Lower", start: 100, end: 60 },
    { band: "High", analyte: "Cadmium", dir: "Increased", label: "Higher", start: 5, end: 80 },
  ])
  assert.equal(controlHeadline(r, ["T1", "T1"]), "Lowers inorganic arsenic by 25% to under 50%. Trade-off: raises cadmium by 50% or more.")
})

test("untagged directional effects make no claim", () => {
  const r = row("unknown-row", [{ band: "High", analyte: "Lead", dir: "Increased", label: "Higher" }])
  assert.equal(controlHeadline(r), "")
  assert.equal(rowEffects(r)[0].kind, "-")
})

test("guidance-only rows say no measured change", () => {
  assert.equal(controlHeadline(btn("Not quantified: Lead: Context: open effect details"), ["-"]), "Guidance only for lead, no measured change.")
})

// ---------------------------------------------------------------- single pair

test("one treatment/comparator pair per headline: manure and vermicompost are never blended", () => {
  // Spinach "Check manures and composts for lead": the advice was not tested; three effects, two treatments.
  const r = row("t-7", [
    { band: "High", analyte: "Lead", dir: "Increased", label: "Higher lead with chicken manure" },
    { band: "Low", analyte: "Cadmium", dir: "Decreased", label: "Slightly lower cadmium with vermicompost" },
    { band: "Low", analyte: "Total arsenic", dir: "Decreased", label: "Lower arsenic with chicken manure" },
  ])
  const h = controlHeadline(r, ["N1", "N2", "N1"])
  assert.equal(h, "Not tested as a control. Measured: higher lead with chicken manure; lower arsenic with chicken manure. Other comparisons are listed in the evidence drawer.")
  assert.doesNotMatch(h, /vermicompost|cadmium/i)
  assert.doesNotMatch(h, /^Lowers|Trade-off/)
})

test("the real Spinach manure row is built from the chicken manure pair only", () => {
  const t = fs.readFileSync("wiki/ingredients/spinach.md", "utf8")
  const r = (t.match(MITIGATION_ROW) ?? []).find((x) => x.includes('id="mitigation-ingredient-spinach-control-4-0"'))!
  const h = controlHeadline(r)
  assert.match(h, /^Not tested as a control\. Measured: higher lead with chicken manure; lower arsenic with chicken manure\./)
  assert.doesNotMatch(h, /vermicompost|cadmium/i)
})

test("a headline uses the lowest-numbered pair and points to the rest", () => {
  const r = row("t-8", [
    { band: "Low", analyte: "Total mercury", dir: "Decreased", label: "Lower with the mixture", start: 100, end: 90 },
    { band: "High", analyte: "Total mercury", dir: "Increased", label: "Higher with selenate", start: 100, end: 300 },
  ])
  assert.equal(controlHeadline(r, ["T1", "T2"]), "Lowers total mercury by under 25%. Some other comparisons show no benefit or a rise (see the evidence drawer).")
  const r2 = row("t-9", [
    { band: "High", analyte: "Lead", dir: "Decreased", label: "Lower, mechanical", start: 100, end: 10 },
    { band: "High", analyte: "Lead", dir: "Decreased", label: "Lower, washed", start: 100, end: 20 },
  ])
  assert.equal(controlHeadline(r2, ["T1", "T2"]), "Lowers lead by 50% or more. Other comparisons are listed in the evidence drawer.")
})

test("source-flat effects are reported as no clear change, never as a trade-off", () => {
  const r = row("t-10", [
    { band: "Low", analyte: "Cadmium", dir: "Decreased", label: "Lower cadmium with manure", start: 100, end: 90 },
    { band: "Low", analyte: "Lead", dir: "Increased", label: "Slightly higher, not significant", start: 100, end: 105 },
  ])
  assert.equal(controlHeadline(r, ["T1", "S1"]), "Lowers cadmium by under 25%. No clear change in lead.")
})

test("headlines never contain em or en dashes", () => {
  const r = row("t-11", [{ band: "Not quantified", analyte: "Lead", dir: "Increased", label: "Estimated 40\u201360% higher \u2014 observational" }])
  assert.doesNotMatch(controlHeadline(r, ["N1"]), /[\u2013\u2014]/)
})

// ---------------------------------------------------------------- published content

test("every published mitigation row with a measured direction is tagged, one code per effect", () => {
  const missing: string[] = []
  for (const f of fs.readdirSync("wiki/ingredients").filter((x) => x.endsWith(".md"))) {
    const text = fs.readFileSync(`wiki/ingredients/${f}`, "utf8")
    if (!text.includes("data-mitigation-row")) continue
    for (const r of text.match(MITIGATION_ROW) ?? []) {
      const id = (r.match(/<tr\b[^>]*\bid="mitigation-ingredient-([^"]+)"/) ?? [])[1]
      const buttons = (r.match(/class="hmi-level-button[^"]*"[^>]*aria-label="[^"]+"/g) ?? []).map((b) => b.match(/aria-label="([^"]+)"/)![1])
      const directional = buttons.some((b) => /: (Increased|Decreased): /.test(b))
      if (!directional) continue
      const codes = MITIGATION_ORIENTATION[id]
      if (!codes || codes.length !== buttons.length) missing.push(`${f}:${id}`)
      else buttons.forEach((b, i) => assert.equal(/: Context: /.test(b), codes[i] === "-", `${id} effect ${i}`))
    }
  }
  assert.deepEqual(missing, [])
})

test("no published headline reverses a treatment into a raise for clean-water or avoid advice", () => {
  const bad: string[] = []
  for (const f of ["spinach", "leafy-greens", "tomato", "plantain", "fish", "apple"]) {
    const text = fs.readFileSync(`wiki/ingredients/${f}.md`, "utf8")
    for (const r of text.match(MITIGATION_ROW) ?? []) {
      const control = (r.match(/<td data-label="Control"><strong>([\s\S]*?)<\/strong>/) ?? [])[1] ?? ""
      if (/^(Irrigate with|Cook in|Boil leaves in|Avoid|Ripen plantain without|Use irrigation water low)/.test(control) && /^Raises/.test(controlHeadline(r))) bad.push(`${f}: ${control}`)
    }
  }
  assert.deepEqual(bad, [])
})

// ---------------------------------------------------------------- fold

test("fold writes one drawer, strips repeats, keeps evidence", () => {
  const html =
    `<div class="hmi-analyte-explorer hmi-mitigation-explorer"><details class="hmi-mobile-column-help"><summary>About this table</summary><div>` +
    `<span>Effects<button data-info-content="${BAND} All measured analytes stay together."></button></span></div></details>` +
    `<table class="hmi-analyte-table hmi-mitigation-table"><tbody><tr id="mitigation-ingredient-flood-0" data-mitigation-row><td data-label="Control"><strong>Flood</strong></td>` +
    `<td>${btn("High: Lead: Decreased: x")}<button class="hmi-info-button" data-info-content="High decreased. (1-2)/2. ${BAND} Lower lead."></button></td>` +
    `<td><p class="hmi-drawer-section-title" role="heading" aria-level="3">How magnitude is classified</p><p>${BAND}</p><p>Study detail</p></td></tr></tbody></table></div>`
  // Without a tag for this row the fold adds no effect claim, but still folds the methods.
  const out = foldMitigationExplorer(html)
  assert.equal(out.match(/hmi-methods-drawer/g)?.length, 1)
  assert.equal(out.match(/HMI editorial magnitude bands/g)?.length, 1)
  assert.doesNotMatch(out, /hmi-control-headline/)
  assert.match(out, /High decreased\. \(1-2\)\/2\. Lower lead\./)
  assert.match(out, /Study detail/)
  assert.equal(foldMitigationExplorer(out), out)
})

test("fold adds the oriented headline to a tagged row and keeps the nested drawer intact", () => {
  const full = row("spinach-control-3-0", [{ band: "High", analyte: "Total arsenic", dir: "Increased", label: "Higher arsenic with contaminated irrigation water", start: 1050, end: 6570 }])
  const html =
    `<div class="hmi-analyte-explorer hmi-mitigation-explorer"><details class="hmi-mobile-column-help"><summary>x</summary><div>` +
    `<span>Effects<button data-info-content="${BAND}"></button></span></div></details>` +
    `<table class="hmi-analyte-table hmi-mitigation-table"><tbody>${full}</tbody></table><p>${BAND}</p></div>`
  const out = foldMitigationExplorer(html)
  assert.match(out, /<strong>C<\/strong><span class="hmi-control-headline">Lowers total arsenic by 50% or more\.<\/span>/)
  assert.match(out, /<tbody><tr><td>Total arsenic \(x\)/)
  assert.equal(foldMitigationExplorer(out), out)
})
