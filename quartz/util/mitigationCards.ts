// Mitigation card readability fold (ingredient pages, build time).
//
// The generated mitigation explorer repeats the same method paragraph (the HMI
// magnitude-band definition) in the Effects header, in every effect's info
// popover and in every evidence drawer, and opens with a mobile-only "About
// this table" strip. This pass, run on the lifted explorer HTML before it is
// published, does three things without touching any evidence:
//   1. puts ONE "How to read these cards" drawer above the mitigation table,
//      holding the column definitions and the magnitude bands once;
//   2. removes the repeated band paragraph from the per-effect popovers and the
//      per-row evidence drawers (each keeps its own numbers and comparators);
//   3. gives every control a one-line headline: what it does, by how much (only
//      the band HMI already derived from extracted numbers), and the main
//      trade-off when an increase was measured.

const BAND_PARAGRAPH = /HMI editorial magnitude bands:[\s\S]*?a qualitative label has no implied percentage\./
const BAND_GLOBAL = new RegExp(BAND_PARAGRAPH.source, "g")

const BAND_WORDS: Record<string, string> = {
  high: "by 50% or more",
  moderate: "by 25% to under 50%",
  low: "by under 25%",
  "moderate-high": "by 25% or more",
  "low-moderate": "by under 50%",
}

type Effect = { analyte: string; direction: string; band: string }

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

function lowerAnalyte(name: string) {
  // "Inorganic arsenic" -> "inorganic arsenic"; keep chemical symbols as written.
  return /^[A-Z][a-z]/.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name
}

function list(items: string[]) {
  if (items.length <= 1) return items.join("")
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`
}

function rowEffects(row: string): Effect[] {
  const out: Effect[] = []
  const re = /<button\b[^>]*class="hmi-level-button[^"]*"[^>]*aria-label="([^"]+)"/g
  let m: RegExpExecArray | null
  while ((m = re.exec(row))) {
    const parts = decode(m[1]).split(":").map((p) => p.trim())
    if (parts.length < 3) continue
    const [band, analyte, direction] = parts
    out.push({ analyte, direction, band: band.toLowerCase() })
  }
  return out
}

const BAND_ORDER = ["low", "low-moderate", "moderate", "moderate-high", "high"]
const BAND_LABEL: Record<string, string> = {
  low: "Low",
  "low-moderate": "Low to Moderate",
  moderate: "Moderate",
  "moderate-high": "Moderate to High",
  high: "High",
}

function bandsByAnalyte(effects: Effect[]) {
  const map = new Map<string, string[]>()
  for (const e of effects) {
    const name = lowerAnalyte(e.analyte)
    const bands = map.get(name) ?? []
    if (!bands.includes(e.band)) bands.push(e.band)
    map.set(name, bands)
  }
  return map
}

function sizeWords(bands: string[]): string {
  const known = bands.filter((b) => BAND_ORDER.includes(b)).sort((a, b) => BAND_ORDER.indexOf(a) - BAND_ORDER.indexOf(b))
  if (!known.length) return "(size not quantified)"
  if (known.length === 1) return BAND_WORDS[known[0]]
  const lo = BAND_LABEL[known[0]].split(" to ")[0]
  const hi = BAND_LABEL[known[known.length - 1]].split(" to ").pop()
  return `(${lo} to ${hi}, depending on the comparison)`
}

function clause(verb: string, effects: Effect[]) {
  // Group analytes that share the same size wording so the line stays short.
  const bySize = new Map<string, string[]>()
  for (const [name, bands] of bandsByAnalyte(effects)) {
    const words = sizeWords(bands)
    bySize.set(words, [...(bySize.get(words) ?? []), name])
  }
  const pieces = [...bySize].map(([words, names]) => `${list(names)} ${words}`)
  return `${verb} ${pieces.join("; ")}`
}

export function controlHeadline(row: string): string {
  const effects = rowEffects(row)
  if (!effects.length) return ""
  const name = (e: Effect) => lowerAnalyte(e.analyte)
  const lowered = new Set(effects.filter((e) => /^decreased$/i.test(e.direction)).map(name))
  const raised = new Set(effects.filter((e) => /^increased$/i.test(e.direction)).map(name))
  const mixed = [...lowered].filter((a) => raised.has(a))
  const lowers = effects.filter((e) => /^decreased$/i.test(e.direction) && !mixed.includes(name(e)))
  const raises = effects.filter((e) => /^increased$/i.test(e.direction) && !mixed.includes(name(e)))
  const flat = effects.filter((e) => /minimal|no change|unchanged/i.test(e.direction))
  const context = effects.filter((e) => /^context$/i.test(e.direction))
  const parts: string[] = []
  if (lowers.length) parts.push(clause("Lowers", lowers))
  if (mixed.length) parts.push(`Mixed results for ${list(mixed)}: lower in some comparisons, higher in others`)
  if (!lowers.length && !mixed.length) {
    if (flat.length) parts.push(`Little or no measured change in ${list([...new Set(flat.map(name))])}`)
    else if (context.length && !raises.length) parts.push(`Guidance only for ${list([...new Set(context.map(name))])}, no measured change`)
  }
  if (raises.length) parts.push(lowers.length || flat.length || mixed.length ? `Trade-off: ${clause("raises", raises)}` : clause("Raises", raises))
  return parts.join(". ") + "."
}

const METHODS_ID = "how-to-read-these-cards"

function columnDefinitions(explorer: string): string {
  const help = explorer.match(/<details class="hmi-mobile-column-help">([\s\S]*?)<\/details>/)
  if (!help) return ""
  const items: string[] = []
  const re = /<span>([^<]+)<button[^>]*data-info-content="([^"]*)"/g
  let m: RegExpExecArray | null
  while ((m = re.exec(help[1]))) {
    const label = m[1].trim()
    let text = decode(m[2])
    if (BAND_PARAGRAPH.test(text)) text = text.replace(BAND_PARAGRAPH, "").trim()
    items.push(`<dt>${esc(label)}</dt><dd>${esc(text)}</dd>`)
  }
  return items.length ? `<dl class="hmi-methods-columns">${items.join("")}</dl>` : ""
}

function methodsDrawer(explorer: string, band: string): string {
  return (
    `<details class="hmi-methods-drawer" id="${METHODS_ID}">` +
    `<summary>How to read these cards</summary>` +
    `<div class="hmi-methods-body">` +
    `<p>Each row is one control, tested against its own comparison. The line under the control name says what it changed, by how much, and any measured trade-off. Select an effect for its numbers, or the evidence count for the full study record.</p>` +
    columnDefinitions(explorer) +
    `<p class="hmi-methods-title">How magnitude is classified</p><p>${esc(decode(band))}</p>` +
    `</div></details>`
  )
}

/** Fold one mitigation explorer's repeated method text and add headlines. */
export function foldMitigationExplorer(html: string): string {
  if (!html.includes("hmi-mitigation-explorer") || !html.includes("data-mitigation-row")) return html
  if (html.includes(`id="${METHODS_ID}"`)) return html
  const band = html.match(BAND_PARAGRAPH)?.[0]
  if (!band) return html

  let out = html
  // 1. One methods drawer replaces the mobile-only column strip.
  const drawer = methodsDrawer(out, band)
  if (/<details class="hmi-mobile-column-help">[\s\S]*?<\/details>/.test(out)) {
    out = out.replace(/<details class="hmi-mobile-column-help">[\s\S]*?<\/details>/, drawer)
  } else {
    out = out.replace(/<table class="hmi-analyte-table hmi-mitigation-table"/, (t) => drawer + t)
  }

  // 2. Strip the repeated paragraph from the per-row drawers and popovers.
  out = out.replace(
    /<p class="hmi-drawer-section-title" role="heading" aria-level="3">How magnitude is classified<\/p><p>HMI editorial magnitude bands:[\s\S]*?a qualitative label has no implied percentage\.<\/p>/g,
    "",
  )
  out = out.replace(/(data-info-content=")([^"]*)"/g, (m, open: string, text: string) => {
    if (!BAND_PARAGRAPH.test(text)) return m
    const trimmed = text.replace(BAND_GLOBAL, "").replace(/\s{2,}/g, " ").trim()
    const pointer = /^All measured analytes/.test(trimmed) || trimmed === ""
      ? "Magnitude bands are explained under How to read these cards. "
      : ""
    return `${open}${pointer}${trimmed}"`
  })

  // 3. One headline per control row.
  out = out.replace(/<tr\b[^>]*data-mitigation-row[\s\S]*?<\/tr>/g, (row) => {
    if (row.includes("hmi-control-headline")) return row
    const line = controlHeadline(row)
    if (!line) return row
    return row.replace(
      /(<td data-label="Control"><strong>[\s\S]*?<\/strong>)/,
      `$1<span class="hmi-control-headline">${esc(line)}</span>`,
    )
  })
  return out
}
