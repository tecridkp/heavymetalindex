import type { ComponentChildren } from "preact"
import type { Element, Node, Root } from "hast"
import type { QuartzPluginData } from "../plugins/vfile"
import { FullSlug, resolveRelative } from "../util/path"
import { metalLabel } from "../../tools/lib/metal-names.mjs"
import { relatedByCategory } from "./relatedGraph"
import type { QuartzComponent, QuartzComponentConstructor } from "./types"
import style from "./styles/regulationBrief.scss"

type Metadata = NonNullable<QuartzPluginData["frontmatter"]>

const text = (value: unknown) => typeof value === "string" ? value.trim() : ""
const strings = (value: unknown) => (Array.isArray(value) ? value : [value]).map(text).filter(Boolean)
const unique = (values: string[]) => [...new Set(values)]
const readable = (value: string) => /^[a-z][a-z0-9-]*$/.test(value) ? value.replaceAll("-", " ") : value
const sentenceCase = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)
const metals = (fm: Metadata) => unique([...strings(fm.metals), ...strings(fm.metal)])
  .map((metal) => metalLabel(metal).replace(/ \([^)]+\)$/, "")).join(", ")
const date = (value: unknown) => /^\d{4}(?:-\d{2}-\d{2})?$/.test(text(value)) ? text(value) : ""

function regulationMetadata(file: QuartzPluginData) {
  const fm = file.frontmatter
  if (!file.slug?.startsWith("regulations/") || fm?.retired === true || fm?.retired === "true") return
  if (fm?.type === "regulation" || fm?.type === "regulation-program") return fm
}

function indexedValue(fm: Metadata) {
  const unit = text(fm.limit_unit)
  const raw = fm.limit_value
  const value = typeof raw === "number" && Number.isFinite(raw) ? String(raw) : text(raw)
  return unit && /^\d+(?:\.\d+)?(?:\s*[–−-]\s*\d+(?:\.\d+)?)?$/.test(value)
    ? { value, unit }
    : undefined
}

function targetSlug(ref: string) {
  return (ref.match(/^\[\[([^|#\]]+)/)?.[1] ?? ref).trim().replace(/^\//, "")
}

function firstTableSection(tree: Node) {
  if (tree.type !== "root") return
  let section = ""
  for (const node of (tree as Root).children) {
    if (node.type !== "element") continue
    const { tagName, properties, children } = node as Element
    if (/^h[1-3]$/.test(tagName)) section = text(properties.id)
    const hasTable = tagName === "table" || children.some((child) => child.type === "element" && child.tagName === "table")
    if (hasTable && section && !/^(update-history|references|sources)$/.test(section)) {
      return section
    }
  }
}

function publishedUrl(value: unknown) {
  const url = text(value)
  return /^https?:\/\/[^\s]+$/i.test(url) ? url : ""
}

function Link({ from, to, children }: { from: FullSlug; to: FullSlug; children: ComponentChildren }) {
  return <a class="internal" href={resolveRelative(from, to)}>{children}</a>
}

const Brief: QuartzComponent = ({ fileData, allFiles, tree }) => {
  const fm = regulationMetadata(fileData)
  if (!fm || !fileData.slug) return null
  const from = fileData.slug
  const program = fm.type === "regulation-program"
  const value = indexedValue(fm)
  const sourceUrl = publishedUrl(fm.source_url)
  const targets = new Map(allFiles.map((file) => [String(file.slug), file]))
  const source = strings(fm.source_refs)
    .map((ref) => targets.get(targetSlug(ref)))
    .find((file) => file?.slug?.startsWith("sources/"))
  const sourceHref = sourceUrl || (source?.slug && resolveRelative(from, source.slug))
  const successor = targets.get(targetSlug(text(fm.superseded_by)))
  const scopes = text(fm.indexed_scope_label) || unique([...strings(fm.matrices), ...strings(fm.matrix)])
    .map((scope) => sentenceCase(readable(scope))).join("; ")
  const shortcuts = (fileData.toc ?? []).filter((section) =>
    /^(scope\b|rules established\b|comparison\b|sources$)/i.test(section.text),
  ).slice(0, 4)
  const multiple = Array.isArray(fm.limit_value) || text(fm.limit_value) === "multiple"
  const limitHeading = fileData.toc?.find((section) =>
    /\b(exact limit|selected limits?|maximum levels|thresholds?|action levels|limit table)\b/i.test(section.text),
  )
  const limitAnchor = (multiple ? firstTableSection(tree) : undefined) || limitHeading?.slug
  const actions = strings(fm.indexed_actions).flatMap((ref) => {
    const file = targets.get(targetSlug(ref))
    const entry = file && regulationMetadata(file)
    const amount = entry && indexedValue(entry)
    return file?.slug && entry && amount ? [{ slug: file.slug, entry, amount }] : []
  })
  const jurisdiction = unique([...strings(fm.jurisdictions), ...strings(fm.jurisdiction)]).join(", ")
  const status = sentenceCase(readable(text(fm.status)))
  const binding = sentenceCase(readable(text(fm.binding_status)))
  const effective = date(fm.effective_date)
  const sunset = date(fm.sunset_date)
  const facets = [
    { label: "Authority", lines: unique([text(fm.agency) || text(fm.authority), jurisdiction]).filter(Boolean) },
    { label: "Metals", lines: [metals(fm)].filter(Boolean) },
    { label: "Status and dates", lines: [
      status, binding,
      effective && `${program ? "Launched" : "Effective"} ${effective}`,
      sunset && `Sunset ${sunset}`,
    ].filter(Boolean) },
  ].filter(({ lines }) => lines.length)

  return (
    <section class="hmi-quick-read regulation-brief" aria-labelledby="regulation-brief-title">
      <div class="regulation-brief-head">
        <h2 class="hmi-quick-read-label" id="regulation-brief-title">At a glance</h2>
        {sourceHref && (
          <a class={sourceUrl ? "regulation-source" : "internal regulation-source"} href={sourceHref}>
            {sourceUrl ? "Source document" : "Source record"} <span aria-hidden="true">{sourceUrl ? "↗" : "→"}</span>
          </a>
        )}
      </div>
      {scopes && <p>{scopes}</p>}
      {facets.length > 0 && (
        <ul class="regulation-facts">
          {facets.map(({ label, lines }) => (
            <li key={label}><strong>{label}</strong>{lines.map((line) => <div key={line}>{line}</div>)}</li>
          ))}
        </ul>
      )}
      {(value || (multiple && limitAnchor)) && (
        <div class="regulation-value">
          <div>
            <span class="hmi-quick-read-label">{text(fm.indexed_value_label) || "Indexed value"}</span>
            <strong>{value ? <>{value.value} <small>{value.unit}</small></> : "Multiple values by scope"}</strong>
          </div>
          {limitAnchor && <a href={`#${limitAnchor}`}>Read the threshold details <span aria-hidden="true">↓</span></a>}
        </div>
      )}
      {successor?.slug && (
        <p class="regulation-successor">Successor instrument <Link from={from} to={successor.slug}>{successor.frontmatter?.title}</Link></p>
      )}
      {actions.length > 0 && (
        <div class="regulation-actions">
          <h3>Indexed action levels</h3>
          <ol>
            {actions.map(({ slug, entry, amount }) => (
              <li key={slug}>
                <Link from={from} to={slug}>
                  <span>{text(entry.indexed_scope_label) || entry.title}<small>{[metals(entry), sentenceCase(readable(text(entry.status)))].filter(Boolean).join(" · ")}</small></span>
                  <strong>{amount.value} <small>{amount.unit}</small></strong>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
      {shortcuts.length > 0 && (
        <nav class="regulation-shortcuts" aria-label="Regulation sections">
          {shortcuts.map(({ slug, text: label }) => <a key={slug} href={`#${slug}`}>{label} <span aria-hidden="true">↓</span></a>)}
        </nav>
      )}
    </section>
  )
}
Brief.css = style

const Context: QuartzComponent = ({ fileData, allFiles }) => {
  const fm = regulationMetadata(fileData)
  if (!fm || !fileData.slug) return null
  const from = fileData.slug
  const related = relatedByCategory({ fileData, allFiles })
  const selected = strings(fm.index_context).flatMap((ref) => {
    const file = allFiles.find((candidate) => candidate.slug === targetSlug(ref))
    return file?.slug && file.frontmatter
      ? [{ href: resolveRelative(from, file.slug), label: file.frontmatter.title, cat: file.slug.split("/")[0] }]
      : []
  })
  const numericActions = new Set<string>(strings(fm.indexed_actions).map((ref) => resolveRelative(from, targetSlug(ref) as FullSlug)))
  const groups = [
    ["regulations", "Related instruments"],
    ["products", "Product evidence"],
    ["ingredients", "Ingredient evidence"],
    ["metals", "Metal profiles"],
  ].flatMap(([key, label]) => {
    const links = [
      ...selected.filter((link) => link.cat === key),
      ...(related.get(key) ?? [])
        .filter((link) => link.topical && !numericActions.has(link.href))
        .sort((a, b) => Number(b.outbound) - Number(a.outbound) || a.order - b.order),
    ].filter((link, i, links) => links.findIndex((other) => other.href === link.href) === i).slice(0, 4)
    return links.length ? [{ label, links }] : []
  })
  if (!groups.length) return null

  return (
    <section class="regulation-context popover-hint" aria-labelledby="regulation-context-title">
      <h2 id="regulation-context-title">Explore the Index</h2>
      <div class="regulation-context-grid">
        {groups.map(({ label, links }) => (
          <div key={label}>
            <h3>{label}</h3>
            <ul>{links.map(({ href, label }) => (
              <li key={href}><a class="internal" href={href}>{label} <span aria-hidden="true">→</span></a></li>
            ))}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export const RegulationBrief = (() => Brief) satisfies QuartzComponentConstructor
export const RegulationContext = (() => Context) satisfies QuartzComponentConstructor
