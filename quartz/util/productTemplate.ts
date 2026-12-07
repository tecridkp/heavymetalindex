// Canonical public template for product-category pages (render time).
//
// Product pages were written by several generators over time, so the same
// page could carry two Sources sections, two recall sections, scaffold notes
// for the app model, and limits in three differently named places. This pass
// gives every product-category page one reading order without editing or
// deleting any source file content:
//
//   Direct answer, Overview
//   At a glance (category measurements; honest empty state)
//   Applicable limits
//   Ingredient drivers
//   Variance drivers
//   Levers to reduce contamination
//   Testing and verification
//   Evidence and methods (literature summary, inventories, methodology ...)
//   Recalls and enforcement (one section)
//   What remains uncertain
//   References, Sources, Update history
//
// Internal scaffold notes (Scaffold Status, the app-model placeholder, row
// routing notes) stay in the markdown and the evidence data, but are not
// published; generated evidence blocks inside them are kept and moved into the
// evidence group. Duplicate sections are merged, and identical repeated
// paragraphs inside a merged group are shown once. Anchors are preserved.
import type { Element, Root, RootContent, Text } from "hast"
import { toString } from "hast-util-to-string"
import { toHtml } from "hast-util-to-html"
import { renderToString } from "preact-render-to-string"
import { h } from "preact"
import { GlanceBlock, loadGlance, type Page } from "../components/GlanceBlock"

type Bucket =
  | "intro"
  | "direct"
  | "overview"
  | "limits"
  | "ingredients"
  | "variance"
  | "levers"
  | "testing"
  | "evidence"
  | "methods"
  | "recalls"
  | "uncertain"
  | "references"
  | "sources"
  | "history"
  | "internal"
  | "retired-sources"

const ORDER: Bucket[] = [
  "intro",
  "direct",
  "overview",
  "limits",
  "ingredients",
  "variance",
  "levers",
  "testing",
  "evidence",
  "methods",
  "recalls",
  "uncertain",
  "references",
  "sources",
  "history",
]

/** Canonical heading for a merged group; null keeps the section's own title. */
const CANONICAL: Partial<Record<Bucket, string>> = {
  direct: "Direct answer",
  limits: "Applicable limits",
  ingredients: "Ingredient drivers",
  variance: "Variance drivers",
  levers: "Levers to reduce contamination",
  testing: "Testing and verification",
  recalls: "Recalls and enforcement",
  references: "References",
  sources: "Sources",
  history: "Update history",
}
/** Groups whose sections merge under one heading (later ones lose theirs). */
const MERGE_FLAT = new Set<Bucket>(["recalls", "sources", "history", "references", "direct"])

export function classifyProductSection(title: string): Bucket {
  const t = title.trim()
  if (!t) return "intro"
  if (/^scaffold status$|how the app would estimate|^row relationship$|^routing$|contamination profile state|^evidence handling$/i.test(t))
    return "internal"
  if (/measurements filed from the retired ingredient page/i.test(t)) return "retired-sources"
  if (/^direct answer$/i.test(t)) return "direct"
  if (/^overview$|^decision snapshot$|^who this page is for$/i.test(t)) return "overview"
  if (/^what remains uncertain$/i.test(t)) return "uncertain"
  if (/^references$|^works cited$/i.test(t)) return "references"
  if (/^sources$|^current source links$/i.test(t)) return "sources"
  if (/^update history$|^page history$/i.test(t)) return "history"
  if (/recalls?|enforcement/i.test(t)) return "recalls"
  if (/^testing and verification/i.test(t)) return "testing"
  if (/^levers to reduce|^mitigation options$|^controls and mitigation$/i.test(t)) return "levers"
  if (/^ingredient drivers$|ingredient-derivative|^ingredient handling$|^pair relationship|^whole-row platform$/i.test(t))
    return "ingredients"
  if (/variance|high-risk|accumulates heavy metals|^ranges by source|^processing effects$|^why this category/i.test(t))
    return "variance"
  if (/how standards math|^methodology$|^evidence governance$|^literature scope$/i.test(t)) return "methods"
  if (/limits?\b|benchmark context|^regulatory context$|prepared-for-feeding/i.test(t)) return "limits"
  return "evidence"
}

const el = (tagName: string, children: RootContent[], properties: Element["properties"] = {}): Element =>
  ({ type: "element", tagName, properties, children: children as Element["children"] })
const txt = (value: string): Text => ({ type: "text", value })
const isEl = (n: RootContent | undefined, tag?: string): n is Element =>
  n?.type === "element" && (tag === undefined || n.tagName === tag)
const headingText = (node: RootContent) => toString(node).replace(/\s*#\s*$/, "").trim()

function retitle(heading: Element, title: string) {
  const anchors = heading.children.filter((c) => isEl(c as RootContent, "a") && (c as Element).properties.role === "anchor")
  heading.children = [txt(title), ...anchors] as Element["children"]
}

function anchorSpan(heading: Element): Element {
  return el("span", [], heading.properties.id ? { id: heading.properties.id } : {})
}

type Section = { title: string; bucket: Bucket; nodes: RootContent[]; order: number }

function glanceHtml(slug: string, title: string): string {
  const key = slug.replace(/^products\//, "")
  let page: Page | undefined
  try {
    page = loadGlance("ingredients.json").pages[key]
  } catch {
    page = undefined
  }
  if (page && page.status === "chart") {
    return renderToString(
      h(GlanceBlock, {
        page,
        slug: `product-${key}`,
        findingsHref: `/ingredients/${key}#hmi-occurrence-${key}`,
        note: `Each bar is the HMI pooled reference for ${page.name.toLowerCase()} as measured on its food record, the same food as this category.`,
      }),
    )
  }
  return renderToString(
    h(GlanceBlock, {
      page: { name: title, status: "no-data" },
      slug: `product-${key}`,
      emptyVerdict: "No pooled category chart yet.",
      emptyNote:
        "Measurements for this category have not yet been pooled into an HMI reference, so no typical-level chart is drawn. We do not fill the gap with values from other foods. Reported values below are shown source by source, with their own basis and units.",
    }),
  )
}

/**
 * Reorder a product-category article into the canonical template.
 * Returns the ids of headings demoted from h2 to h3 (for the table of contents).
 */
export function applyProductTemplate(tree: Root, slug: string, title: string): { demoted: Set<string> } {
  const demoted = new Set<string>()
  const sections: Section[] = []
  let current: Section = { title: "", bucket: "intro", nodes: [], order: 0 }
  sections.push(current)
  for (const node of tree.children) {
    if (isEl(node, "h2")) {
      const t = headingText(node)
      current = { title: t, bucket: classifyProductSection(t), nodes: [], order: sections.length }
      sections.push(current)
    }
    current.nodes.push(node)
  }
  if (sections.length < 3) return { demoted }

  const groups = new Map<Bucket, RootContent[]>()
  const push = (b: Bucket, nodes: RootContent[]) => groups.set(b, [...(groups.get(b) ?? []), ...nodes])
  const firstHeading = new Map<Bucket, Element>()
  const seenTitles = new Set<string>()

  for (const section of sections) {
    const [head, ...body] = section.nodes
    const heading = isEl(head, "h2") ? head : null
    if (section.bucket === "intro") {
      push("intro", section.nodes)
      continue
    }
    if (section.bucket === "internal") {
      // Not published. Generated evidence blocks (after a BEGIN marker) move to
      // the evidence group so nothing measured disappears from the page.
      const marker = body.findIndex((n) => n.type === "comment" && /BEGIN:/.test((n as { value: string }).value))
      const kept = marker >= 0 ? body.slice(marker) : []
      const keep: RootContent[] = heading ? [anchorSpan(heading)] : []
      push("evidence", [...keep, ...kept])
      continue
    }
    if (section.bucket === "retired-sources") {
      // Source links filed from a retired ingredient record join Sources.
      push("sources", [...(heading ? [anchorSpan(heading)] : []), ...body.filter((n) => !isEl(n, "p"))])
      continue
    }
    const bucket = section.bucket
    if (!heading) {
      push(bucket, section.nodes)
      continue
    }
    if (!firstHeading.has(bucket)) {
      firstHeading.set(bucket, heading)
      seenTitles.add(`${bucket}:${section.title.toLowerCase()}`)
      const canonical = CANONICAL[bucket]
      if (canonical) retitle(heading, canonical)
      push(bucket, [heading, ...body])
    } else if (MERGE_FLAT.has(bucket)) {
      push(bucket, [anchorSpan(heading), ...body])
    } else if (!CANONICAL[bucket]) {
      // Same-titled duplicates (two "Literature Evidence Summary" sections)
      // merge into the first; distinct titles keep their own heading.
      const key = `${bucket}:${section.title.toLowerCase()}`
      if (seenTitles.has(key)) push(bucket, [anchorSpan(heading), ...body])
      else {
        seenTitles.add(key)
        push(bucket, [heading, ...body])
      }
    } else {
      heading.tagName = "h3"
      if (heading.properties.id) demoted.add(String(heading.properties.id))
      push(bucket, [heading, ...body])
    }
  }

  // Merged groups show identical repeated blocks once.
  for (const [bucket, nodes] of groups) {
    if (bucket === "intro") continue
    const seen = new Set<string>()
    groups.set(
      bucket,
      nodes.filter((n) => {
        if (!isEl(n) || !["p", "ul", "ol", "table", "blockquote", "div"].includes(n.tagName)) return true
        const key = toHtml(n)
        if (key.length < 40) return true
        if (seen.has(key)) return false
        seen.add(key)
        return true
      }),
    )
  }
  // Sources lists merged from several places: drop repeated list items.
  const src = groups.get("sources")
  if (src) {
    const hrefs = new Set<string>()
    for (const n of src) {
      if (!isEl(n, "ul") && !isEl(n, "ol")) continue
      n.children = n.children.filter((li) => {
        if (!isEl(li as RootContent, "li")) return true
        const key = toString(li as Element).trim()
        if (hrefs.has(key)) return false
        hrefs.add(key)
        return true
      }) as Element["children"]
    }
  }

  // Generated blocks rescued from internal sections get their own heading
  // rather than trailing an unrelated section.
  const ev = groups.get("evidence")
  if (ev?.length) {
    const firstReal = ev.findIndex((n) => !(isEl(n, "span") && n.children.length === 0) && n.type !== "comment" && !(n.type === "text" && !n.value.trim()))
    if (firstReal >= 0 && !isEl(ev[firstReal], "h2")) {
      ev.splice(firstReal, 0, el("h2", [txt("Additional evidence")], { id: "additional-evidence" }))
    }
  }

  const glance: Element = el("hmi-raw", [], { html: glanceHtml(slug, title) })
  const out: RootContent[] = []
  for (const bucket of ORDER) {
    const nodes = groups.get(bucket) ?? []
    out.push(...nodes)
    if (bucket === "overview") out.push(glance)
  }
  tree.children = out
  return { demoted }
}
