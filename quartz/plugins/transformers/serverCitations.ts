import type { Element, ElementContent, Root, RootContent, Text } from "hast"
import type { QuartzTransformerPlugin } from "../types"

// Server-side numbered citations for ingredient pages.
//
// quartz/components/scripts/citeSuperscript.inline.ts already turns prose
// source links into numbered superscripts with a hover card, but only after
// the page's script runs. Crawlers, AI readers, the IndexPro ingest and anyone
// without script saw every full paper title pasted inline, so a one-line
// Quick read sentence ran to four lines. This pass produces the same markup at
// build time, with the same rules, so the published HTML already reads
// "...grain form and preparation.[1][2][3]". The client script then finds no
// unconverted links on these pages and does nothing.
//
// Rules mirrored from the client script:
//   - only source links (data-slug="sources/...") before the first apparatus
//     heading (References, Sources, Update history, ...) are converted;
//   - links in headings, nav, code, sup and ordinary tables are left alone;
//   - a parenthesis holding only citations after prose collapses to the
//     superscripts ("claim (cite)." becomes "claim.[1]");
//   - a source named as part of a sentence keeps its words, with the number
//     added after it;
//   - a compiled citation ledger fixes the numbering when present.

const APPARATUS_IDS = new Set([
  "works-cited",
  "bibliography",
  "references",
  "sources",
  "source-inventory",
  "source-evidence-inventory",
  "update-history",
  "page-history",
])
const SKIP_TAGS = new Set(["sup", "h1", "h2", "h3", "h4", "h5", "h6", "nav", "pre", "code", "hmi-raw"])
const BLOCK_TAGS = new Set(["p", "li", "dd", "dt", "blockquote", "td", "th"])

type Parent = Root | Element
const isEl = (n: unknown, tag?: string): n is Element =>
  (n as Element)?.type === "element" && (tag === undefined || (n as Element).tagName === tag)
const isText = (n: unknown): n is Text => (n as Text)?.type === "text"

function prop(el: Element, ...names: string[]): string {
  for (const n of names) {
    const v = el.properties?.[n]
    if (typeof v === "string") return v
    if (Array.isArray(v)) return v.join(" ")
  }
  return ""
}
const classes = (el: Element) => {
  const c = el.properties?.className
  return Array.isArray(c) ? c.map(String) : typeof c === "string" ? c.split(/\s+/) : []
}
const sourceSlug = (el: Element) => {
  if (!isEl(el, "a")) return ""
  const s = prop(el, "data-slug", "dataSlug")
  return s.startsWith("sources/") ? s : ""
}
function textOf(node: RootContent | ElementContent | Root): string {
  if (isText(node)) return node.value
  if ("children" in node) return (node.children as (RootContent | ElementContent)[]).map(textOf).join("")
  return ""
}

function isApparatus(el: Element) {
  if (!isEl(el, "h2")) return false
  const id = prop(el, "id")
  return APPARATUS_IDS.has(id) || id.startsWith("anchor-sources")
}

type Hit = { link: Element; parent: Parent; block: Element | null }

function collect(root: Root): Hit[] {
  const hits: Hit[] = []
  let stop = false
  const walk = (node: Parent, block: Element | null, inRefTable: boolean) => {
    for (const child of node.children as (RootContent | ElementContent)[]) {
      if (stop) return
      if (!isEl(child)) continue
      if (node === root && isApparatus(child)) {
        stop = true
        return
      }
      if (sourceSlug(child)) {
        hits.push({ link: child, parent: node, block })
        continue
      }
      if (SKIP_TAGS.has(child.tagName)) continue
      const cls = classes(child)
      if (child.tagName === "table" && !inRefTable) continue
      walk(child, BLOCK_TAGS.has(child.tagName) ? child : block, inRefTable || cls.includes("hmi-reference-table"))
    }
  }
  walk(root, null, false)
  return hits
}

function ledgerNumbers(root: Root): Map<string, number> {
  const map = new Map<string, number>()
  const visitEl = (node: Parent) => {
    for (const child of node.children as (RootContent | ElementContent)[]) {
      if (!isEl(child)) continue
      if (child.properties && ("dataHmiCitationLedger" in child.properties || "data-hmi-citation-ledger" in child.properties)) {
        for (const ol of child.children.filter((c) => isEl(c, "ol")) as Element[]) {
          let i = 0
          for (const li of ol.children.filter((c) => isEl(c, "li")) as Element[]) {
            i++
            const find = (n: Element): string => {
              for (const c of n.children) {
                if (!isEl(c)) continue
                const s = sourceSlug(c) || find(c)
                if (s) return s
              }
              return ""
            }
            const s = find(li)
            if (s && !map.has(s)) map.set(s, i)
          }
        }
      }
      visitEl(child)
    }
  }
  visitEl(root)
  return map
}

function textBefore(block: Element | null, target: Element): string {
  if (!block) return ""
  let out = ""
  let done = false
  const walk = (n: Element) => {
    for (const c of n.children) {
      if (done) return
      if (c === target) {
        done = true
        return
      }
      if (isText(c)) out += c.value
      else if (isEl(c)) walk(c)
    }
  }
  walk(block)
  return out
}

function card(link: Element, num: number): Element {
  const href = prop(link, "href") || "#"
  const authors = prop(link, "data-authors", "dataAuthors").trim()
  const title = prop(link, "data-title", "dataTitle").trim()
  const journal = prop(link, "data-journal", "dataJournal").trim()
  const review = prop(link, "data-review-link", "dataReviewLink").trim()
  const orig = textOf(link).trim()
  const span = (cls: string, children: ElementContent[]): Element => ({
    type: "element",
    tagName: "span",
    properties: { className: [cls] },
    children,
  })
  const a = (cls: string | null, h: string, text: string, extra: Record<string, string> = {}): Element => ({
    type: "element",
    tagName: "a",
    properties: { ...(cls ? { className: [cls] } : {}), href: h, ...extra },
    children: [{ type: "text", value: text }],
  })
  let body: Element
  if (title || authors) {
    const head: ElementContent[] = []
    if (authors) head.push(span("cite-card-authors", [{ type: "text", value: authors }]))
    head.push(a("cite-card-title", href, title || orig))
    const tail: ElementContent[] = []
    if (journal) tail.push(span("cite-card-journal", [{ type: "text", value: journal }]))
    tail.push(a("cite-card-review", review || href, "Read source →", review ? { target: "_blank", rel: "noopener" } : {}))
    body = span("cite-card", [span("cite-card-head", head), span("cite-card-body", tail)])
  } else {
    body = span("cite-card", [span("au", [{ type: "text", value: orig }]), a("go", href, "View source →")])
  }
  return {
    type: "element",
    tagName: "sup",
    properties: { className: ["cite"] },
    children: [a(null, href, String(num)), body],
  }
}

export function serverCitations(root: Root): number {
  const hits = collect(root)
  if (!hits.length) return 0
  const linkSet = new Set(hits.map((h) => h.link))

  // 1) Decide which links compact (whole citation-only parenthesis after prose).
  const compact = new Set<Element>()
  for (const h of hits) {
    if (compact.has(h.link)) continue
    const kids = h.parent.children as (RootContent | ElementContent)[]
    let i = kids.indexOf(h.link as RootContent)
    const before = kids[i - 1]
    if (!isText(before) || !/\(\s*$/.test(before.value)) continue
    const group = [h.link]
    while (isText(kids[i + 1]) && /^[\s,;]+$/.test((kids[i + 1] as Text).value) && isEl(kids[i + 2]) && linkSet.has(kids[i + 2] as Element)) {
      group.push(kids[i + 2] as Element)
      i += 2
    }
    const after = kids[i + 1]
    if (!isText(after) || !/^\s*\)/.test(after.value)) continue
    if (!h.block) continue
    const preceding = textBefore(h.block, h.link).replace(/\(\s*$/, "").trim()
    if (!/[\p{L}\p{N}]/u.test(preceding) || /[.!?][\s"'”’]*$/.test(preceding)) continue
    group.forEach((g) => compact.add(g))
  }

  // 2) Number in document order, honouring a compiled ledger.
  const nums = ledgerNumbers(root)
  let n = Math.max(0, ...nums.values())
  const compactSups: Element[] = []
  for (const h of hits) {
    const slug = sourceSlug(h.link)
    let num = nums.get(slug)
    if (num === undefined) {
      num = ++n
      nums.set(slug, num)
    }
    const sup = card(h.link, num)
    const kids = h.parent.children as (RootContent | ElementContent)[]
    const idx = kids.indexOf(h.link as RootContent)
    const orig = textOf(h.link).trim()
    if (compact.has(h.link)) {
      kids.splice(idx, 1, sup as RootContent)
      compactSups.push(sup)
    } else if (/^\d{1,3}$/.test(orig)) {
      const prev = kids[idx - 1]
      if (isText(prev)) prev.value = prev.value.replace(/\s+$/, "")
      kids.splice(idx, 1, sup as RootContent)
    } else {
      kids.splice(idx, 1, ...(h.link.children as RootContent[]), sup as RootContent)
    }
  }

  // 3) Strip parentheses that wrapped only citations, gluing punctuation.
  const seen = new Set<Element>()
  const parentOf = new Map<Element, Parent>()
  for (const h of hits) for (const s of compactSups) if ((h.parent.children as unknown[]).includes(s)) parentOf.set(s, h.parent)
  for (const sup of compactSups) {
    if (seen.has(sup)) continue
    const parent = parentOf.get(sup)
    if (!parent) continue
    const kids = parent.children as (RootContent | ElementContent)[]
    const start = kids.indexOf(sup as RootContent)
    let end = start
    while (
      isText(kids[end + 1]) &&
      /^[\s,;]+$/.test((kids[end + 1] as Text).value) &&
      isEl(kids[end + 2], "sup") &&
      compactSups.includes(kids[end + 2] as Element)
    ) {
      ;(kids[end + 1] as Text).value = (kids[end + 1] as Text).value.replace(/\s+/g, "")
      seen.add(kids[end + 2] as Element)
      end += 2
    }
    const before = kids[start - 1]
    const after = kids[end + 1]
    if (isText(before) && isText(after) && /\(\s*$/.test(before.value) && /^\s*\)/.test(after.value)) {
      before.value = before.value.replace(/\s*\(\s*$/, "")
      let rest = after.value.replace(/^\s*\)/, "")
      const punct = rest.match(/^\s*([.,;:!?])/)
      if (punct) {
        before.value += punct[1]
        rest = rest.slice(punct[0].length)
      }
      after.value = rest
    }
  }
  return hits.length
}

export const ServerCitations: QuartzTransformerPlugin = () => ({
  name: "ServerCitations",
  htmlPlugins() {
    return [
      () => (tree: Root, file) => {
        const slug = String(file.data.slug ?? "")
        if (!slug.startsWith("ingredients/")) return
        serverCitations(tree)
      },
    ]
  },
})
