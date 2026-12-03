import assert from "node:assert/strict"
import { fileURLToPath } from "node:url"
import { runInNewContext } from "node:vm"
import test from "node:test"
import { buildSync } from "esbuild"

const { text: script } = buildSync({
  entryPoints: [fileURLToPath(new URL("../quartz/components/scripts/askindex.inline.ts", import.meta.url))],
  bundle: true,
  format: "iife",
  write: false,
}).outputFiles[0]

for (const draft of ["", "What does the literature say about cadmium in cocoa?"]) {
  test(`homepage Ask example opens with the rice question when the draft is ${draft ? "already filled" : "empty"}`, () => {
    let activeElement
    class Element extends EventTarget {
      dataset = {}
      attributes = new Map()
      setAttribute(name, value) { this.attributes.set(name, value) }
      focus() { activeElement = this }
      click() { this.dispatchEvent(new Event("click")) }
    }
    const [document, launcher, button, panel, close, input, example, suggestion] =
      Array.from({ length: 8 }, () => new Element())
    const question = "How does cooking affect inorganic arsenic in rice?"
    const cocoa = "What does the literature say about cadmium in cocoa?"
    example.dataset.askIndexQuestion = question
    suggestion.dataset.hmiAskExample = suggestion.textContent = cocoa
    input.value = draft
    input.maxLength = 800
    panel.hidden = true
    document.querySelector = (selector) => selector === ".ask-index" ? launcher : example
    document.querySelectorAll = () => []
    launcher.querySelector = (selector) => ({ ".ask-index-button": button, ".ask-index-panel": panel, ".ask-index-close": close })[selector]
    panel.querySelector = (selector) => selector === "textarea" ? input : suggestion
    runInNewContext(script, { document, window: {}, AbortController, matchMedia: () => ({ matches: false }), queueMicrotask: (fn) => fn() })

    example.click()
    assert.equal(panel.hidden, false)
    assert.equal(example.attributes.get("aria-expanded"), "true")
    assert.equal(input.value, question)
    assert.equal(suggestion.dataset.hmiAskExample, question)
    assert.equal(suggestion.textContent, question)
    assert.equal(activeElement, input)

    close.click()
    assert.equal(panel.hidden, true)
    assert.equal(example.attributes.get("aria-expanded"), "false")
    assert.equal(activeElement, example)
  })
}
