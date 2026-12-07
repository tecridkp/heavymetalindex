import test from "node:test"
import assert from "node:assert/strict"
import { askHref, isNextStepPage, notifyHref, pageUrl } from "./nextStepLinks"

test("ask link signs in to IndexPro and carries a question naming the page", () => {
  const url = new URL(askHref("Rice", pageUrl("ingredients/rice")))
  assert.equal(url.origin, "https://indexpro.heavymetalindex.com")
  assert.equal(url.pathname, "/login")
  const target = new URL(url.searchParams.get("returnTo")!, "https://x.test")
  assert.equal(target.pathname, "/workspace/ask")
  assert.match(target.searchParams.get("q")!, /About Rice \(https:\/\/heavymetalindex\.com\/ingredients\/rice\)/)
})

test("notify link is a prefilled email with the category and page", () => {
  const href = notifyHref("Baby cereals", pageUrl("products/baby-cereals-dry-rice-based"))
  assert.ok(href.startsWith("mailto:karen@paleofoundation.com?"))
  const params = new URLSearchParams(href.split("?")[1])
  assert.equal(params.get("subject"), "Notify me when limits change: Baby cereals")
  assert.match(params.get("body")!, /products\/baby-cereals-dry-rice-based/)
})

test("only ingredient and product-category pages get the block", () => {
  assert.equal(isNextStepPage("ingredients/rice", { type: "ingredient" }), true)
  assert.equal(isNextStepPage("products/x", { type: "product-category" }), true)
  assert.equal(isNextStepPage("ingredients/old", { type: "ingredient", redirect_target: "ingredients/new" }), false)
  assert.equal(isNextStepPage("metals/lead", { type: "metal" }), false)
})
