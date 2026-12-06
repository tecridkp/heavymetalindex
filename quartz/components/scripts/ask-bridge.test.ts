import assert from "node:assert/strict"
import { test } from "node:test"
import { bridgeCopy, bridgeHref, bridgeHtml, clipQuestion, followUps, isBrandIntent, navHref } from "./ask-bridge"

test("brand questions are detected, consumer questions are not", () => {
  for (const q of [
    "Is our cocoa powder COA over the EU cadmium limit?",
    "Can we sell this rice protein in California?",
    "My brand's lab results show 80 ppb lead, what now?",
    "What does a retailer expect on a certificate of analysis?",
  ]) assert.equal(isBrandIntent(q), true, q)
  for (const q of [
    "Is rice safe for my toddler?",
    "How much arsenic is in apple juice?",
    "Which fish are lowest in mercury?",
    "",
  ]) assert.equal(isBrandIntent(q), false, q)
})

test("the bridge link signs in to IndexPro and carries the question to the workspace Ask", () => {
  const href = bridgeHref("Is our cocoa over the EU cadmium limit? & more")
  const url = new URL(href)
  assert.equal(url.origin, "https://indexpro.heavymetalindex.com")
  assert.equal(url.pathname, "/login")
  const target = url.searchParams.get("returnTo")!
  assert.ok(target.startsWith("/workspace/ask?q="))
  assert.equal(new URL(target, "https://x.test").searchParams.get("q"), "Is our cocoa over the EU cadmium limit? & more")
})

test("long questions are clipped on a word boundary under 400 characters", () => {
  const long = Array.from({ length: 200 }, (_, i) => `word${i}`).join(" ")
  const clipped = clipQuestion(long)
  assert.ok(clipped.length <= 400 && !clipped.endsWith("wor") && long.startsWith(clipped))
})

test("nav link returns to the page the reader was on", () => {
  const href = navHref("https://heavymetalindex.com/ingredients/cocoa?x=1#a")
  assert.equal(new URL(href).searchParams.get("returnTo"), "https://heavymetalindex.com/ingredients/cocoa?x=1#a")
})

test("follow-ups: 2 or 3, short, deduped, no dashes, brand chip for brands", () => {
  const citations = [
    { title: "Cocoa", slug: "ingredients/cocoa" },
    { title: "Cadmium", slug: "metals/cadmium" },
    { title: "EU 2023/915", slug: "regulations/eu-2023-915" },
  ]
  const brand = followUps({ question: "Is our cocoa over the limit?", citations, asked: [], brand: true })
  assert.ok(brand.length >= 2 && brand.length <= 3, brand.join("|"))
  assert.equal(brand[0], "What limits apply in the EU and US?")
  const consumer = followUps({ question: "Is cocoa safe?", citations, asked: ["What does the evidence say about cocoa?"], brand: false })
  assert.ok(consumer.length >= 2 && consumer.length <= 3)
  assert.ok(!consumer.includes("What does the evidence say about cocoa?"))
  for (const c of [...brand, ...consumer]) assert.ok(c.length <= 60 && !/[\u2013\u2014]/.test(c))
})

test("bridge html: prominent card for brands, quiet link for consumers, exact copy, no dashes", () => {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
  const card = bridgeHtml("Is our cocoa over the limit?", true, esc)
  assert.ok(card.includes("hmi-ask-bridge-card") && card.includes(bridgeCopy) && card.includes("Open IndexPro"))
  const quiet = bridgeHtml("Is rice safe?", false, esc)
  assert.ok(quiet.includes("hmi-ask-bridge-quiet") && !quiet.includes("hmi-ask-bridge-card") && !quiet.includes(bridgeCopy))
  assert.ok(!/[\u2013\u2014]/.test(card + quiet + bridgeCopy))
})
