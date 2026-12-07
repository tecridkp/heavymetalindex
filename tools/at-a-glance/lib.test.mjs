import test from "node:test"
import assert from "node:assert/strict"
import { analyteClause, basisOf, medianText, parseStat, position, relation, rowLimits, selectRows, singleFamilyKind, singleFamilyQualifier } from "./lib.mjs"

const stat = (t) => parseStat(t)
const row = (over = {}) => ({
  analyte: "iAs",
  material: "uncooked grain",
  basis: "as-sold",
  unit: "µg/kg",
  q1: stat("82.5-84 (bounded)"),
  median: stat("110"),
  q3: stat("150"),
  units: 87,
  families: 10,
  key: "rice-native-iAs",
  ...over,
})
const lim = (value, label, over = {}) => ({ id: label, analyte: "iAs", value, jurisdiction: "EU", label, appliesTo: "as-sold", ...over })

test("parseStat reads plain, censored and bounded statistics", () => {
  assert.deepEqual(stat("41.5"), { text: "41.5", lo: 41.5, hi: 41.5 })
  assert.equal(stat("≤5").censored, true)
  assert.equal(stat("≤5").hi, 5)
  const b = stat("139-140 (bounded)")
  assert.equal(b.lo, 139)
  assert.equal(b.hi, 140)
  assert.equal(stat("n/a"), null)
})

test("basis keeps dry weight and cooked material apart from as-sold", () => {
  assert.equal(basisOf("Dry-weight grain, µg/kg dry weight", "dry-grain"), "dry")
  assert.equal(basisOf("Cooked rice as prepared, µg/kg as eaten", "cooked-rice"), "prepared")
  assert.equal(basisOf("Spinach (cooked); Fresh weight, µg/kg", "spinach (cooked)"), "prepared")
  assert.equal(basisOf("Uncooked grain as analyzed (native or unstated moisture), µg/kg", "uncooked-grain"), "as-sold")
})

test("limits are drawn only on the same analyte, basis and named material", () => {
  const limits = [
    lim(150, "white"),
    lim(150, "cd", { analyte: "Cd" }),
    lim(100, "infant", { material: "uncooked grain" }),
    lim(100, "other", { material: "rice flour" }),
  ]
  assert.deepEqual(rowLimits(row(), limits).map((l) => l.id), ["infant", "white"])
  assert.deepEqual(rowLimits(row({ basis: "dry" }), limits), [])
  assert.deepEqual(rowLimits(row({ analyte: "tAs" }), limits), [], "total arsenic never meets an inorganic arsenic limit")
})

test("position wording follows the quartiles", () => {
  assert.equal(position(row(), lim(250, "x")), "below")
  assert.equal(position(row(), lim(150, "x")), "upper-reaches")
  assert.equal(position(row(), lim(100, "x")), "median-above")
  assert.equal(position(row(), lim(80, "x")), "most-above")
  assert.equal(position(row(), lim(1000, "x")), "well-below")
})

test("verdict names the strictest limit and the next one the median is under", () => {
  const c = analyteClause({ rows: [row()] }, [lim(150, "white rice"), lim(250, "husked rice"), lim(100, "rice for infant food")])
  assert.match(c.text, /at or above the EU limit for rice for infant food \(100 µg\/kg\), but under the EU limit for white rice \(150 µg\/kg\) at the median/)
  assert.doesNotMatch(c.text, /[\u2013\u2014]/, "no em or en dashes in copy")
})

test("selectRows needs four reference units and prefers inorganic arsenic", () => {
  const refs = [
    row({ analyte: "tAs", key: "a" }),
    row({ key: "b" }),
    row({ analyte: "Cd", key: "c", units: 3 }),
  ]
  const g = selectRows(refs)
  assert.equal(g.length, 1)
  assert.equal(g[0].analyte, "iAs")
})

// Interval rule: "below" only when the whole interval is under the limit,
// "above" only when the whole interval is at or over it, otherwise undetermined.
test("relation compares intervals, not points", () => {
  assert.equal(relation(stat("10"), 20), "below")
  assert.equal(relation(stat("20"), 20), "above")
  assert.equal(relation(stat("≤5"), 20), "below")
  assert.equal(relation(stat("≤47"), 20), "undetermined")
  assert.equal(relation(stat("≤20"), 20), "undetermined")
  assert.equal(relation(stat("12-18 (bounded)"), 20), "below")
  assert.equal(relation(stat("22-28.5 (bounded)"), 20), "above")
  assert.equal(relation(stat("15-25 (bounded)"), 20), "undetermined")
})

test("censored median above the limit is never called below (soy formula lead)", () => {
  const r = row({ analyte: "Pb", material: "soy based infant formula", median: stat("≤47"), q1: stat("≤10"), q3: stat("60"), families: 3 })
  const L = lim(20, "formula sold as powder", { analyte: "Pb" })
  assert.equal(position(r, L), "undetermined")
  const c = analyteClause({ rows: [r] }, [L])
  assert.match(c.text, /The available data don't establish whether the median is below 20 µg\/kg\./)
  assert.doesNotMatch(c.text, /under|below the EU/)
})

test("bounded median straddling the limit is undetermined; next limit can still be named", () => {
  const r = row({ median: stat("90-120 (bounded)"), q3: stat("150") })
  const c = analyteClause({ rows: [r] }, [lim(100, "infant food"), lim(150, "white rice"), lim(250, "parboiled rice")])
  assert.match(c.text, /don't establish whether the median is below 100 µg\/kg\. It is under the EU limit for white rice/)
})

test("bounded and censored medians wholly on one side are placed", () => {
  assert.equal(position(row({ median: stat("≤40"), q1: stat("≤10"), q3: stat("≤45") }), lim(100, "x")), "well-below")
  assert.equal(position(row({ median: stat("120-130 (bounded)"), q1: stat("≤50") }), lim(100, "x")), "median-above")
  assert.equal(position(row({ median: stat("120-130 (bounded)"), q1: stat("105-110 (bounded)") }), lim(100, "x")), "most-above")
  assert.equal(position(row({ median: stat("80"), q3: stat("≤140") }), lim(100, "x")), "below")
})

test("single-family wording follows the source type, not just the family count", () => {
  // A published study is "one study".
  const study = analyteClause({ rows: [row({ families: 1, sourceTypes: ["peer-reviewed"] })] }, [lim(150, "white rice")])
  assert.match(study.text, /from one study/)
  // A monitoring programme (WHO GEMS/Food, FDA Total Diet Study) is one family but not a study.
  for (const type of ["dataset", "gov-data", "government_dataset"]) {
    const c = analyteClause({ rows: [row({ families: 1, sourceTypes: [type] })] }, [lim(150, "white rice")])
    assert.match(c.text, /from one sampling programme/, type)
    assert.doesNotMatch(c.text, /from one study/, type)
  }
  // Anything else, including a missing or unknown source type, is the neutral "source group".
  assert.match(analyteClause({ rows: [row({ families: 1, sourceTypes: ["gov-report"] })] }, [lim(150, "x")]).text, /from one source group/)
  assert.match(analyteClause({ rows: [row({ families: 1 })] }, [lim(150, "x")]).text, /from one source group/)
  assert.match(analyteClause({ rows: [row({ families: 1, sourceTypes: [null] })] }, [lim(150, "x")]).text, /from one source group/)
})

test("one family backed by several sources is never called one study", () => {
  assert.equal(singleFamilyKind(["peer-reviewed", "peer-reviewed"]), "group")
  assert.equal(singleFamilyKind(["peer-reviewed", "dataset"]), "group")
  assert.equal(singleFamilyKind(["dataset", "gov-data"]), "programme")
  assert.equal(singleFamilyKind([]), "group")
})

test("rows resting on several families carry no one-family qualifier", () => {
  const r = row({ families: 3, sourceTypes: ["dataset"] })
  assert.equal(singleFamilyQualifier(r), "")
  assert.doesNotMatch(medianText(r), /from one/)
  assert.match(medianText(row({ families: 1, sourceTypes: ["dataset"] })), /^median 110 µg\/kg, from one sampling programme$/)
})
