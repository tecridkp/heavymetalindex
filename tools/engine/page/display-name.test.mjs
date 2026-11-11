import test from "node:test"
import assert from "node:assert/strict"
import {
  composeFoodLabel,
  sentenceFoodName,
  normalizeFoodEchoes,
  sentenceCaseTitleMentions,
  americanizeGenerated,
  hyphenateDashes,
  americanizeDates,
  rewriteGeneratedProse,
} from "./display-name.mjs"

test("composeFoodLabel drops a redundant form word and sentence-cases the name", () => {
  assert.equal(composeFoodLabel("Olive Oil", "oil"), "olive oil")
  assert.equal(composeFoodLabel("Olive Oil", "oil from refined"), "refined olive oil")
  assert.equal(composeFoodLabel("grape Juice", "juice"), "grape juice")
  assert.equal(composeFoodLabel("wheat flour", "flour or meal"), "wheat flour")
  assert.equal(composeFoodLabel("infant Formula Powder", "powder or ground"), "infant formula powder")
  assert.equal(composeFoodLabel("Olive Oil", "as sold"), "olive oil as sold")
  assert.equal(composeFoodLabel("Broccoli", "cooked"), "cooked broccoli")
  assert.equal(composeFoodLabel("tea", "dried"), "dried tea")
  assert.equal(composeFoodLabel("almond", "flour or meal"), "almond flour or meal")
})

test("normalizeFoodEchoes rewrites source-label echoes in a sentence", () => {
  const s = normalizeFoodEchoes("In the US Total Diet Study, olive Oil, oil had a median lead result below 5 µg/kg.")
  assert.equal(s, "In the US Total Diet Study, olive oil had a median lead result below 5 µg/kg.")
  assert.match(normalizeFoodEchoes("This page covers olive Oil, oil (600 results) and olive Oil, as sold (10 results)."), /olive oil \(600 results\) and olive oil as sold \(10 results\)/)
  assert.equal(
    normalizeFoodEchoes("The HMI reference for lead in olive Oil, oil pools 55 subgroup units."),
    "The HMI reference for lead in olive oil pools 55 subgroup units.",
  )
  assert.equal(composeFoodLabel("Vegetable Oils", "oil"), "vegetable oils")
})

test("sentenceCaseTitleMentions uses olive oil mid-sentence and Olive oil at the start", () => {
  const t = "Olive Oil"
  assert.equal(sentenceFoodName(t), "olive oil")
  assert.equal(sentenceFoodName(t, { start: true }), "Olive oil")
  const s = sentenceCaseTitleMentions("Olive Oil in the HMI library. Ask for lot results with the olive Oil came from.", [t])
  assert.equal(s, "Olive oil in the HMI library. Ask for lot results with the olive oil came from.")
})

test("americanizeGenerated converts British spellings but keeps official Centre and Programme names", () => {
  const s = americanizeGenerated("chromium, aluminium, tin. Monitoring programmes report medians. Centre for Food Safety (Hong Kong) 2013. GEMS Contamination Monitoring and Assessment Programme.")
  assert.match(s, /aluminum/)
  assert.doesNotMatch(s, /aluminium/)
  assert.match(s, /Monitoring programs report/)
  assert.match(s, /Centre for Food Safety \(Hong Kong\)/)
  assert.match(s, /Assessment Programme/)
})

test("ranges and em dashes become hyphens, and British dates become American", () => {
  assert.equal(hyphenateDashes("from 2018–2020. Rebuilt — from every record."), "from 2018-2020. Rebuilt - from every record.")
  assert.equal(americanizeDates("22 October 2026: Rebuilt."), "October 22, 2026: Rebuilt.")
})

test("rewriteGeneratedProse applies the full house style", () => {
  const s = rewriteGeneratedProse(
    "Olive Oil, oil from refined had lead higher at 3.34 µg/kg, against 1.52 µg/kg for unrefined. The olive Oil had aluminium from 2018–2020.",
    ["Olive Oil"],
  )
  assert.match(s, /Refined olive oil had lead/)
  assert.match(s, /The olive oil had aluminum from 2018-2020/)
  assert.doesNotMatch(s, /olive Oil/)
  assert.doesNotMatch(s, /aluminium/)
  assert.doesNotMatch(s, /[—–]/)
})

test("sentenceCaseTitleMentions leaves the page H1 in authored casing", () => {
  const page = "# Olive Oil\n\nOlive Oil in the HMI library uses the olive Oil form.\n"
  const s = sentenceCaseTitleMentions(page, ["Olive Oil"])
  assert.match(s, /^# Olive Oil\n/)
  assert.match(s, /\n\nOlive oil in the HMI library uses the olive oil form\./)
  const rice = sentenceCaseTitleMentions(
    "# Heavy metal contamination in rice\n\nRice is a staple. This rice page.\n",
    ["Rice"],
  )
  assert.match(rice, /^# Heavy metal contamination in rice\n/)
  assert.match(rice, /\n\nRice is a staple\. This rice page\./)
})

test("rewriteGeneratedProse capitalizes a paragraph that starts after a blank line", () => {
  const s = rewriteGeneratedProse(
    "# Olive Oil\n\n<div>Quick read</div>\n\nolive oil in the HMI library has 610 results.\n\nrefined olive oil had lead higher.\n",
    ["Olive Oil"],
  )
  assert.match(s, /^# Olive Oil\n/)
  assert.match(s, /\n\nOlive oil in the HMI library has 610 results\.\n/)
  assert.match(s, /\n\nRefined olive oil had lead higher\.\n/)
})
