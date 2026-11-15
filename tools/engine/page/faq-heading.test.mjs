import test from "node:test"
import assert from "node:assert/strict"
import { titleCaseProductName, heavyMetalFaqHeading } from "./prose.mjs"

test("title-cases hyphenated short product names", () => {
  assert.equal(titleCaseProductName("non-soy infant formula"), "Non-Soy Infant Formula")
  assert.equal(titleCaseProductName("Non-Soy Infant Formula"), "Non-Soy Infant Formula")
})

test("FAQ body heading uses the <Product> Heavy Metal FAQs pattern", () => {
  const F = { title: "Infant formula, non-soy (cow's milk and goat's milk powders; ready-to-feed limited)", t: "non-soy powdered infant formula" }
  assert.equal(
    heavyMetalFaqHeading(F, { wiki: { fm: { faq_product_title: "Non-Soy Infant Formula" } } }),
    "Non-Soy Infant Formula Heavy Metal FAQs",
  )
  // Without an explicit short name, use the mid-sentence product label, never the long scoped title.
  assert.equal(heavyMetalFaqHeading(F, {}), "Non-Soy Powdered Infant Formula Heavy Metal FAQs")
})
