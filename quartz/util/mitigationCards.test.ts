import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import { controlHeadline, foldMitigationExplorer, isObservational, MITIGATION_ROW, orientEffectChips, rowEffects, signedPercent } from "./mitigationCards"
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


// ---------------------------------------------------------------- chips and observational tag

const DESIGN = (text: string) =>
  `<p class="hmi-drawer-section-title" role="heading" aria-level="3">Design, applicability and operating conditions</p><p>${text}</p>`

function effectChip(e: { band: string; analyte: string; dir: string; abbrev: string; label: string; start?: number; end?: number; info?: string }) {
  const level = e.band.toLowerCase().replace(/ /g, "-")
  const info =
    e.info ??
    `${e.band} ${e.dir.toLowerCase()}. HMI calculates the relative change from the retained source means: (${e.end} \u2212 ${e.start}) / ${e.start} \u00d7 100 = 0.0%. This is a descriptive contrast of means; no confidence interval or significance test is inferred. ${e.label}. Open for all linked outcomes and uncertainty.`
  return (
    `<div class="hmi-control-effect"><span class="hmi-row-note">${e.abbrev} \u00b7 ${e.dir}</span>` +
    `<span class="hmi-comparison-controls"><button type="button" class="hmi-level-button hmi-level-${level}" data-open-effect aria-haspopup="dialog" aria-label="${e.band}: ${e.analyte}: ${e.dir}: open effect details">` +
    `<svg class="hmi-level-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false"><rect x="1" y="14" width="4" height="5" opacity="1"/><rect x="8" y="9" width="4" height="10" opacity="1"/><rect x="15" y="4" width="4" height="15" opacity="1"/></svg>` +
    `<span>${e.band}</span></button>` +
    `<button type="button" class="hmi-info-button" data-info-content="${info.replace(/"/g, "&quot;")}" aria-label="About this effect"></button></span></div>`
  )
}

function chipRow(
  id: string,
  effects: { band: string; analyte: string; dir: string; abbrev: string; label: string; start?: number; end?: number; info?: string }[],
  design = "Measured paired comparison or trial. Test conditions.",
) {
  
  const chips = effects.map(effectChip).join("")
  const results = effects
    .map((e) =>
      `<p><strong>${e.analyte}</strong><span class="hmi-direction-badge"><span><strong class="hmi-direction-label">${e.dir}</strong><span class="hmi-comparison-value">${e.label}</span></span></span></p>`,
    )
    .join("")
  const grid = effects
    .map((e) => `<tr><td>${e.analyte} (x)</td><td>p</td><td>${e.label}</td><td>${e.start === undefined ? "Numerical baseline not extracted" : `${e.start} \u2192 ${e.end} \u00b5g/kg`}</td><td>o</td></tr>`)
    .join("")
  return (
    `<tr id="mitigation-ingredient-${id}" data-mitigation-row><td data-label="Control"><strong>C</strong></td>` +
    `<td data-label="Effects">${chips}</td>` +
    `<td><details><div data-evidence-content><div class="hmi-selected-result">${results}</div><p>comparator</p>` +
    `<p class="hmi-drawer-section-title" role="heading" aria-level="3">Source measurements and linked outcomes</p>` +
    `<div class="hmi-drawer-table"><table><thead><tr><th>a</th></tr></thead><tbody>${grid}</tbody></table></div>${DESIGN(design)}</div></details></td></tr>`
  )
}

function wrapExplorer(rows: string) {
  return (
    `<div class="hmi-analyte-explorer hmi-mitigation-explorer"><details class="hmi-mobile-column-help"><summary>x</summary><div>` +
    `<span>Effects<button data-info-content="${BAND}"></button></span></div></details>` +
    `<table class="hmi-analyte-table hmi-mitigation-table"><tbody>${rows}</tbody></table><p>${BAND}</p></div>`
  )
}

function chipNotes(html: string): string[] {
  return [...html.matchAll(/<div class="hmi-control-effect"[^>]*>\s*<span class="hmi-row-note">([^<]*)<\/span>/g)].map((m) => m[1])
}

function effectAria(html: string): string[] {
  return [...html.matchAll(/class="hmi-level-button[^"]*"[^>]*aria-label="([^"]+)"/g)].map((m) => m[1])
}

function decodeAttr(s: string) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
}

function popoverInfo(html: string): string[] {
  return [...html.matchAll(/<div class="hmi-control-effect"[^>]*>[\s\S]*?class="hmi-info-button" data-info-content="([^"]+)"/g)].map((m) => decodeAttr(m[1]))
}

/** Leftover digits from a percent whose decimal point ended the old replacement too early. */
const POPOVER_STRAY = /%\s*lower\.\d|lower\.\d+%|%\s*higher\.\d|higher\.\d+%/

test("signedPercent formats the recorded contrast, including thousands", () => {
  assert.equal(signedPercent(10, 750), "+7,400%")
  assert.equal(signedPercent(110, 750), "+581.8%")
  assert.equal(signedPercent(430, 400), "-7%")
  assert.equal(signedPercent(410, 350), "-14.6%")
})

test("flipped chips describe following the advice, not the contaminated arm", () => {
  const r = chipRow("spinach-control-8-0", [
    { band: "High", analyte: "Total arsenic", dir: "Increased", abbrev: "tAs", label: "Higher arsenic with contaminated cooking water", start: 10, end: 750 },
  ])
  const out = foldMitigationExplorer(wrapExplorer(r))
  assert.match(out, /<span class="hmi-control-headline">Lowers total arsenic by 50% or more\.<\/span>/)
  assert.deepEqual(chipNotes(out), ["tAs · Decreased"])
  assert.equal(effectAria(out).filter((a) => a.includes("open effect details"))[0], "High: Total arsenic: Decreased: open effect details")
  const info = (out.match(/class="hmi-info-button" data-info-content="([^"]+)"/) ?? [])[1] ?? ""
  assert.match(info, /High decreased, following the recommended arm\./)
  assert.match(info, /from the non-recommended arm to the recommended arm: \(10 - 750\) \/ 750 × 100 = 98\.7% lower\./)
  assert.doesNotMatch(info, /High increased/)
  assert.doesNotMatch(out, /tAs · Increased/)
  assert.doesNotMatch(out, /[\u2013\u2014]/)
})

test("a flipped chip is resized against the new baseline", () => {
  // 100 to 130 recorded as Increased / Moderate (30%). Following the advice is a 23% drop (Low).
  const r = chipRow("t-flip-size", [
    { band: "Moderate", analyte: "Lead", dir: "Increased", abbrev: "Pb", label: "Higher lead with the other arm", start: 100, end: 130 },
  ])
  const out = foldMitigationExplorer(wrapExplorer(r))
  // fold uses MITIGATION_ORIENTATION for unknown ids, so pass through orientEffectChips with codes
  const oriented = orientEffectChips(r, ["F1"])
  assert.deepEqual(chipNotes(oriented), ["Pb · Decreased"])
  assert.match(oriented, /aria-label="Low: Lead: Decreased: open effect details"/)
  assert.match(oriented, /hmi-level-low/)
  assert.match(oriented, /<span>Low<\/span>/)
})

test("untreated advice chips name the compared arm and the recorded percent", () => {
  const r = chipRow("spinach-control-4-0", [
    { band: "High", analyte: "Lead", dir: "Increased", abbrev: "Pb", label: "Higher lead with chicken manure", start: 110, end: 750 },
    { band: "Low", analyte: "Cadmium", dir: "Decreased", abbrev: "Cd", label: "Slightly lower cadmium with vermicompost", start: 430, end: 400 },
    { band: "Low", analyte: "Total arsenic", dir: "Decreased", abbrev: "tAs", label: "Lower arsenic with chicken manure", start: 410, end: 350 },
  ])
  const out = foldMitigationExplorer(wrapExplorer(r))
  assert.deepEqual(chipNotes(out), [
    "Pb · Higher lead with chicken manure: +581.8%",
    "Cd · Slightly lower cadmium with vermicompost: -7%",
    "tAs · Lower arsenic with chicken manure: -14.6%",
  ])
  assert.doesNotMatch(chipNotes(out).join("\n"), / · (Increased|Decreased)$/)
})

test("source-flat chips read as no clear change, not as a rise", () => {
  const r = chipRow("t-flat-chip", [
    { band: "Low", analyte: "Cadmium", dir: "Decreased", abbrev: "Cd", label: "Lower cadmium with manure", start: 100, end: 90 },
    { band: "Low", analyte: "Lead", dir: "Increased", abbrev: "Pb", label: "Slightly higher, not significant", start: 100, end: 105 },
  ])
  const oriented = orientEffectChips(r, ["T1", "S1"])
  assert.deepEqual(chipNotes(oriented), ["Cd · Decreased", "Pb · No clear change"])
  assert.match(oriented, /Lead: No clear change: open effect details/)
})

test("observational rows get a short Observational tag; intervention rows do not", () => {
  const obs = chipRow(
    "spinach-control-1-0",
    [
      { band: "High", analyte: "Cadmium", dir: "Decreased", abbrev: "Cd", label: "Lower cadmium away from effluent", start: 100, end: 20 },
      { band: "High", analyte: "Lead", dir: "Decreased", abbrev: "Pb", label: "Lower lead away from effluent", start: 100, end: 20 },
      { band: "High", analyte: "Nickel", dir: "Decreased", abbrev: "Ni", label: "Lower nickel away from effluent", start: 100, end: 20 },
    ],
    "Observational field or market comparison. Areas with industrial effluent in irrigation water.",
  )
  assert.equal(isObservational(obs), true)
  assert.match(controlHeadline(obs), /Observational\.$/)
  const trial = chipRow("spinach-control-3-0", [
    { band: "High", analyte: "Total arsenic", dir: "Increased", abbrev: "tAs", label: "Higher arsenic with contaminated irrigation water", start: 1050, end: 6570 },
  ])
  assert.equal(isObservational(trial), false)
  assert.equal(controlHeadline(trial), "Lowers total arsenic by 50% or more.")
})

test("the real Spinach irrigation and cooking chips no longer say Increased", () => {
  const t = fs.readFileSync("wiki/ingredients/spinach.md", "utf8")
  const rows = t.match(MITIGATION_ROW) ?? []
  for (const id of ["spinach-control-3-0", "spinach-control-8-0"]) {
    const r = rows.find((x) => x.includes(`id="mitigation-ingredient-${id}"`))!
    const out = foldMitigationExplorer(wrapExplorer(r))
    assert.equal(controlHeadline(r), "Lowers total arsenic by 50% or more.")
    assert.deepEqual(chipNotes(out), ["tAs · Decreased"])
    assert.match(out, /Total arsenic: Decreased: open effect details/)
    assert.doesNotMatch(out, /tAs · Increased/)
    const info = (out.match(/class="hmi-info-button" data-info-content="([^"]+)"/) ?? [])[1] ?? ""
    assert.match(info, /following the recommended arm/)
    assert.doesNotMatch(info, /High increased/)
  }
})

test("popover replacement keeps a decimal recorded percent intact, leaving no leftover digits", () => {
  // 525.7% is the recorded contrast (1050 to 6570). The old regex stopped at the decimal and left ".7%.".
  const infoIn =
    "High increased. HMI calculates the relative change from the retained source means: (6570 − 1050) / 1050 × 100 = 525.7%. This is a descriptive contrast of means; no confidence interval or significance test is inferred. Higher arsenic with contaminated irrigation water."
  const r = chipRow("spinach-control-3-0", [
    { band: "High", analyte: "Total arsenic", dir: "Increased", abbrev: "tAs", label: "Higher arsenic with contaminated irrigation water", start: 1050, end: 6570, info: infoIn },
  ])
  const info = popoverInfo(orientEffectChips(r, ["F1"]))[0]
  assert.match(info, /\(1050 - 6570\) \/ 6570 × 100 = 84% lower\. This is a descriptive contrast of means/)
  assert.doesNotMatch(info, POPOVER_STRAY)
  assert.doesNotMatch(info, /525\.7|lower\.7/)
})

test("popover replacement keeps a trailing-zero percent intact, leaving no leftover .0%", () => {
  // 7400.0% is written with a trailing decimal, same as the generator's toFixed(1).
  const infoIn =
    "High increased. HMI calculates the relative change from the retained source means: (750 − 10) / 10 × 100 = 7400.0%. This is a descriptive contrast of means; no confidence interval or significance test is inferred. Higher arsenic with contaminated cooking water."
  const r = chipRow("spinach-control-8-0", [
    { band: "High", analyte: "Total arsenic", dir: "Increased", abbrev: "tAs", label: "Higher arsenic with contaminated cooking water", start: 10, end: 750, info: infoIn },
  ])
  const info = popoverInfo(orientEffectChips(r, ["F1"]))[0]
  assert.match(info, /\(10 - 750\) \/ 750 × 100 = 98\.7% lower\. This is a descriptive contrast of means/)
  assert.doesNotMatch(info, POPOVER_STRAY)
  assert.doesNotMatch(info, /7400|lower\.0/)
})

test("popover replacement also swallows an integer percent with no decimal point", () => {
  // 30% up (100 to 130) flips to a 23.1% drop. An integer original must be replaced in full too.
  const infoIn =
    "Moderate increased. HMI calculates the relative change from the retained source means: (130 − 100) / 100 × 100 = 30%. This is a descriptive contrast of means; no confidence interval or significance test is inferred. Higher lead with the other arm."
  const r = chipRow("t-int-pct", [
    { band: "Moderate", analyte: "Lead", dir: "Increased", abbrev: "Pb", label: "Higher lead with the other arm", start: 100, end: 130, info: infoIn },
  ])
  const info = popoverInfo(orientEffectChips(r, ["F1"]))[0]
  assert.match(info, /\(100 - 130\) \/ 130 × 100 = 23\.1% lower\. This is a descriptive contrast of means/)
  assert.doesNotMatch(info, POPOVER_STRAY)
  assert.doesNotMatch(info, / = 30%/)
})

test("the real Spinach irrigation and cooking popovers are complete sentences with no leftover percent fragments", () => {
  const t = fs.readFileSync("wiki/ingredients/spinach.md", "utf8")
  const rows = t.match(MITIGATION_ROW) ?? []
  const irrigation = rows.find((x) => x.includes('id="mitigation-ingredient-spinach-control-3-0"'))!
  const cooking = rows.find((x) => x.includes('id="mitigation-ingredient-spinach-control-8-0"'))!
  const irrigationInfo = popoverInfo(foldMitigationExplorer(wrapExplorer(irrigation)))[0]
  const cookingInfo = popoverInfo(foldMitigationExplorer(wrapExplorer(cooking)))[0]
  assert.equal(
    irrigationInfo,
    "High decreased, following the recommended arm. HMI calculates the relative change from the retained source means, from the non-recommended arm to the recommended arm: (1050 - 6570) / 6570 × 100 = 84% lower. This is a descriptive contrast of means; no confidence interval or significance test is inferred. Higher arsenic with contaminated irrigation water. Spinach leaf total arsenic. 0 versus 500 µg/L irrigation arsenic. Dry weight. Open for all linked outcomes and uncertainty.",
  )
  assert.equal(
    cookingInfo,
    "High decreased, following the recommended arm. HMI calculates the relative change from the retained source means, from the non-recommended arm to the recommended arm: (10 - 750) / 750 × 100 = 98.7% lower. This is a descriptive contrast of means; no confidence interval or significance test is inferred. Higher arsenic with contaminated cooking water. Market spinach total arsenic. Clean versus 1,000 µg/L cooking water. Fresh weight. Open for all linked outcomes and uncertainty.",
  )
})

test("after fold, no published effect popover contains a leftover percent fragment", () => {
  const bad: string[] = []
  for (const f of fs.readdirSync("wiki/ingredients").filter((x) => x.endsWith(".md"))) {
    const text = fs.readFileSync(`wiki/ingredients/${f}`, "utf8")
    if (!text.includes("data-mitigation-row")) continue
    for (const original of text.match(new RegExp(MITIGATION_ROW.source, "g")) ?? []) {
      const id = (original.match(/<tr\b[^>]*\bid="mitigation-ingredient-([^"]+)"/) ?? [])[1]
      const out = foldMitigationExplorer(wrapExplorer(original))
      for (const [i, info] of popoverInfo(out).entries()) {
        if (POPOVER_STRAY.test(info)) bad.push(`${f}:${id}#${i}: ${info}`)
      }
    }
  }
  assert.deepEqual(bad, [])
})

test("the real Spinach sourcing headlines are tagged Observational and the water rows are not", () => {
  const t = fs.readFileSync("wiki/ingredients/spinach.md", "utf8")
  const rows = t.match(MITIGATION_ROW) ?? []
  const source = rows.find((x) => x.includes("id=\"mitigation-ingredient-spinach-control-1-0\""))!
  const water = rows.find((x) => x.includes("id=\"mitigation-ingredient-spinach-control-3-0\""))!
  assert.match(controlHeadline(source), /Observational\.$/)
  assert.doesNotMatch(controlHeadline(water), /Observational/)
})

test("after fold, no published T or F chip contradicts its oriented direction, and no new em or en dashes appear", () => {
  const bad: string[] = []
  const dashes: string[] = []
  for (const f of fs.readdirSync("wiki/ingredients").filter((x) => x.endsWith(".md"))) {
    const text = fs.readFileSync(`wiki/ingredients/${f}`, "utf8")
    if (!text.includes("data-mitigation-row")) continue
    for (const original of text.match(new RegExp(MITIGATION_ROW.source, "g")) ?? []) {
      const id = (original.match(/<tr\b[^>]*\bid="mitigation-ingredient-([^"]+)"/) ?? [])[1]
      const effects = rowEffects(original)
      const r = foldMitigationExplorer(wrapExplorer(original))
      const notes = chipNotes(r)
      const headline = (r.match(/hmi-control-headline">([^<]+)/) ?? [])[1] ?? ""
      if (/[\u2013\u2014]/.test(headline) || notes.some((n) => /[\u2013\u2014]/.test(n))) dashes.push(`${f}:${id}`)
      effects.forEach((e, i) => {
        const note = notes[i] ?? ""
        if (e.kind === "F") {
          if (/increased/i.test(e.direction) && !/ · Decreased/.test(note)) bad.push(`${f}:${id}:F still ${note}`)
          if (/decreased/i.test(e.direction) && !/ · Increased/.test(note)) bad.push(`${f}:${id}:F still ${note}`)
        }
        if (e.kind === "N" && / · (Increased|Decreased)( \(qualitative\))?$/.test(note)) bad.push(`${f}:${id}:N bare ${note}`)
        if (e.kind === "S" && !/No clear change/.test(note)) bad.push(`${f}:${id}:S ${note}`)
      })
      if (/^Lowers /.test(headline) && !/Trade-off: raises/.test(headline) && !/Raises /.test(headline)) {
        effects.forEach((e, i) => {
          if (e.kind === "F" && / · Increased/.test(notes[i] ?? "")) bad.push(`${f}:${id}: headline Lowers, chip ${notes[i]}`)
        })
      }
    }
  }
  assert.deepEqual(dashes, [])
  assert.deepEqual(bad, [])
})

test("fold remains idempotent after chip orientation", () => {
  const t = fs.readFileSync("wiki/ingredients/spinach.md", "utf8")
  const r = (t.match(MITIGATION_ROW) ?? []).find((x) => x.includes("id=\"mitigation-ingredient-spinach-control-8-0\""))!
  const once = foldMitigationExplorer(wrapExplorer(r))
  assert.equal(foldMitigationExplorer(once), once)
})
