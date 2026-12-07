import test from "node:test"
import assert from "node:assert/strict"
import type { Element, Root } from "hast"
import { toHtml } from "hast-util-to-html"
import { serverCitations } from "./serverCitations"

const link = (slug: string, text: string): Element => ({
  type: "element",
  tagName: "a",
  properties: { href: `/${slug}`, "data-slug": slug, "data-authors": "Doe et al. 2024", "data-title": "A study", "data-journal": "J Food" },
  children: [{ type: "text", value: text }],
})

test("citation-only parenthesis collapses to numbered superscripts", () => {
  const tree: Root = {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "p",
        properties: {},
        children: [
          { type: "text", value: "Rice varies by preparation (" },
          link("sources/a", "A very long paper title"),
          { type: "text", value: "; " },
          link("sources/b", "Another long title"),
          { type: "text", value: ")." },
        ],
      },
      { type: "element", tagName: "h2", properties: { id: "references" }, children: [{ type: "text", value: "References" }] },
      { type: "element", tagName: "p", properties: {}, children: [link("sources/a", "Kept in references")] },
    ],
  }
  assert.equal(serverCitations(tree), 2)
  const html = toHtml(tree)
  assert.match(html, /<p>Rice varies by preparation\.<sup class="cite"><a href="\/sources\/a">1<\/a>/)
  assert.match(html, /<sup class="cite"><a href="\/sources\/b">2<\/a>/)
  assert.doesNotMatch(html.split("References")[0], /A very long paper title<\/a>;/)
  assert.match(html, />Kept in references<\/a><\/p>$/)
})

test("a source named in the sentence keeps its words", () => {
  const tree: Root = {
    type: "root",
    children: [{ type: "element", tagName: "p", properties: {}, children: [{ type: "text", value: "As " }, link("sources/a", "Doe et al."), { type: "text", value: " found." }] }],
  }
  serverCitations(tree)
  assert.match(toHtml(tree), /^<p>As Doe et al\.<sup class="cite"><a href="\/sources\/a">1<\/a>/)
})
