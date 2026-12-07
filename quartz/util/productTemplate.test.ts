import test from "node:test"
import assert from "node:assert/strict"
import type { Element, Root, RootContent } from "hast"
import { toString } from "hast-util-to-string"
import { applyProductTemplate, classifyProductSection } from "./productTemplate"

const h2 = (t: string, id = t.toLowerCase().replace(/[^a-z0-9]+/g, "-")): Element => ({
  type: "element",
  tagName: "h2",
  properties: { id },
  children: [{ type: "text", value: t }],
})
const p = (t: string): Element => ({ type: "element", tagName: "p", properties: {}, children: [{ type: "text", value: t }] })

test("classifies the common product headings", () => {
  assert.equal(classifyProductSection("Scaffold Status"), "internal")
  assert.equal(classifyProductSection("How The App Would Estimate Risk From An Ingredient List"), "internal")
  assert.equal(classifyProductSection("Historical Recalls/Enforcement"), "recalls")
  assert.equal(classifyProductSection("Historical recalls and enforcement"), "recalls")
  assert.equal(classifyProductSection("Federal/Regulatory Limits vs Field Findings"), "limits")
  assert.equal(classifyProductSection("What Drives Variance Across Brands"), "variance")
  assert.equal(classifyProductSection("Testing and verification posture"), "testing")
  assert.equal(classifyProductSection("How standards math uses this page"), "methods")
  assert.equal(classifyProductSection("Measurements filed from the retired ingredient page"), "retired-sources")
})

test("reorders into the canonical template, merges recalls, hides scaffold notes", () => {
  const long = "Recall text that is repeated in both generated recall sections of this page."
  const tree: Root = {
    type: "root",
    children: [
      h2("Overview"), p("Overview text."),
      h2("Historical recalls and enforcement"), p(long),
      h2("Scaffold Status"), p("Page state: scaffold."),
      h2("Levers to reduce contamination"), p("Levers."),
      h2("Direct answer"), p("Answer."),
      h2("Limits applicable to this category"), p("Limits."),
      h2("Historical Recalls/Enforcement"), p(long), p("Second recall fact, kept once with the first section."),
      h2("Sources"), p("Source legend."),
      h2("Update history"), p("History."),
    ] as RootContent[],
  }
  applyProductTemplate(tree, "products/zz-test", "Test")
  const heads = tree.children.filter((n): n is Element => n.type === "element" && n.tagName === "h2").map((n) => toString(n))
  assert.deepEqual(heads, [
    "Direct answer",
    "Overview",
    "Applicable limits",
    "Levers to reduce contamination",
    "Recalls and enforcement",
    "Sources",
    "Update history",
  ])
  const text = toString(tree)
  assert.doesNotMatch(text, /Page state: scaffold/)
  assert.equal(text.split(long).length - 1, 1)
  assert.match(text, /Second recall fact/)
  // At a glance slot follows the overview.
  const idx = tree.children.findIndex((n) => n.type === "element" && n.tagName === "hmi-raw")
  const overview = tree.children.findIndex((n) => n.type === "element" && toString(n) === "Overview")
  assert.ok(idx > overview)
  assert.match(String((tree.children[idx] as Element).properties.html), /No pooled category chart yet/)
})
