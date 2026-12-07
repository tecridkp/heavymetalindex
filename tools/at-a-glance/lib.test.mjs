import test from "node:test"
import assert from "node:assert/strict"
import { analyteClause, basisOf, parseStat, position, rowLimits, selectRows } from "./lib.mjs"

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
