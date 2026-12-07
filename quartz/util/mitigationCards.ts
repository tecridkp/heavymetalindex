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
//   3. gives every control a one-line headline: what following the advice does,
//      by how much (only the band HMI already derived from extracted numbers),
//      and the main trade-off when an increase was measured.
//
// Headline rules (see mitigationOrientation.ts for the per-effect tags):
//   - the headline describes following the recommendation, not the direction
//     the table recorded for the compared arm. Where the recorded arm was the
//     contaminated or non-recommended one, the direction is inverted and the
//     size band is recomputed from the extracted start and end values;
//   - the headline and its trade-off come from ONE treatment/comparator pair;
//   - advice that was not itself tested ("check", "do not rely on", "ask for")
//     gets no effect claim: the line names the measured contrast instead.

import { MITIGATION_ORIENTATION } from "./mitigationOrientation"

const BAND_PARAGRAPH = /HMI editorial magnitude bands:[\s\S]*?a qualitative label has no implied percentage\./
const BAND_GLOBAL = new RegExp(BAND_PARAGRAPH.source, "g")

const BAND_WORDS: Record<string, string> = {
  high: "by 50% or more",
  moderate: "by 25% to under 50%",
  low: "by under 25%",
  "moderate-high": "by 25% or more",
  "low-moderate": "by under 50%",
}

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

type Kind = "T" | "F" | "N" | "S" | "-"
type Effect = {
  analyte: string
  direction: string
  band: string
  label: string
  start?: number
  end?: number
  kind: Kind
  group: number
}

function parseCode(code: string | undefined): { kind: Kind; group: number } {
  const m = /^([TFNS])(\d+)$/.exec(code ?? "")
  return m ? { kind: m[1] as Kind, group: Number(m[2]) } : { kind: "-", group: 0 }
}

function rowId(row: string) {
  return (row.match(/<tr\b[^>]*\bid="mitigation-ingredient-([^"]+)"/) ?? [])[1] ?? ""
}

/** Effect labels in table order, from the evidence drawer's selected results. */
function drawerLabels(row: string): string[] {
  const sel = row.match(/<div class="hmi-selected-result">([\s\S]*?)<\/div><p>/)
  if (!sel) return []
  return [...sel[1].matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => {
    const value = m[1].match(/hmi-comparison-value">([^<]*)</)
    if (value) return decode(value[1]).trim()
    const strongs = [...m[1].matchAll(/<strong>([^<]*)<\/strong>/g)].map((x) => decode(x[1]).trim())
    return strongs[1] ?? ""
  })
}

/** Converted start and end values per linked outcome, keyed by effect label. */
function outcomeValues(row: string): { label: string; start: number; end: number }[] {
  const at = row.indexOf("Source measurements and linked outcomes")
  if (at < 0) return []
  const table = row.slice(at).match(/<tbody>([\s\S]*?)<\/tbody>/)
  if (!table) return []
  const out: { label: string; start: number; end: number }[] = []
  for (const tr of table[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const cells = [...tr[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map((c) => decode(c[1]).trim())
    const v = cells[3]?.match(/^([\d.,]+)\s*\u2192\s*([\d.,]+)/)
    if (v) out.push({ label: cells[2], start: Number(v[1].replace(/,/g, "")), end: Number(v[2].replace(/,/g, "")) })
  }
  return out
}

export function rowEffects(row: string, codes: string[] | undefined = MITIGATION_ORIENTATION[rowId(row)]): Effect[] {
  const out: Effect[] = []
  const re = /<button\b[^>]*class="hmi-level-button[^"]*"[^>]*aria-label="([^"]+)"/g
  const labels = drawerLabels(row)
  const values = outcomeValues(row)
  const used = new Set<number>()
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(row))) {
    const parts = decode(m[1]).split(":").map((p) => p.trim())
    if (parts.length < 3) continue
    const [band, analyte, direction] = parts
    const label = labels[i] ?? ""
    let { kind, group } = parseCode(codes?.[i])
    // Source-labelled "minimal effect" needs no orientation: it claims no change.
    if (kind === "-" && /minimal|no change|unchanged/i.test(direction)) {
      kind = "S"
      group = 1
    }
    const effect: Effect = { analyte, direction, band: band.toLowerCase(), label, kind, group }
    const at = values.findIndex((v, k) => !used.has(k) && v.label === label)
    if (at >= 0) {
      used.add(at)
      effect.start = values[at].start
      effect.end = values[at].end
    }
    out.push(effect)
    i++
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

const LOWER = /^decreased$/i
const RAISE = /^increased$/i

type Resolved = Effect & { result: "lower" | "raise" | "flat" }

/** What following the advice does to this analyte, versus its comparator. */
function resolve(e: Effect): Resolved | null {
  if (e.kind === "S") return { ...e, result: "flat" }
  if (e.kind !== "T" && e.kind !== "F") return null
  const recorded = LOWER.test(e.direction) ? "lower" : RAISE.test(e.direction) ? "raise" : null
  if (!recorded) return null
  if (e.kind === "T") return { ...e, result: recorded }
  // The recorded arm was the non-recommended one. Invert the direction and
  // recompute the size against the new baseline (the larger of the two values).
  const result = recorded === "lower" ? "raise" : "lower"
  let band = "not quantified"
  if (e.start !== undefined && e.end !== undefined && e.start > 0 && e.end > 0) {
    const pct = (Math.abs(e.end - e.start) / Math.max(e.start, e.end)) * 100
    band = pct >= 50 ? "high" : pct >= 25 ? "moderate" : "low"
  }
  return { ...e, result, band }
}

const asEffect = (r: Resolved): Effect => r

function plainDashes(text: string) {
  return text.replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, "$1-$2").replace(/\s*[\u2013\u2014]\s*/g, ", ")
}

const COMMON_FIRST_WORDS = /^(Higher|Lower|Smaller|Small|Slightly|No|Imported|Outer|Inner|Unwashed)\b/

/** A source label as a clause: common opening words lower-cased, names and symbols kept. */
function labelText(label: string) {
  const t = plainDashes(label.trim())
  return COMMON_FIRST_WORDS.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t
}

const OTHERS = "Other comparisons are listed in the evidence drawer."
const OTHERS_ADVERSE = "Some other comparisons show no benefit or a rise (see the evidence drawer)."


/** True when the row's design sentence starts with Observational. */
export function isObservational(row: string): boolean {
  const m = row.match(/Design, applicability and operating conditions<\/p><p>([\s\S]*?)<\/p>/)
  if (!m) return false
  return /^observational\b/i.test(decode(m[1]).trim())
}

function withDesignTag(row: string, line: string) {
  if (!line || !isObservational(row)) return line
  return /\bObservational\.$/.test(line) ? line : `${line} Observational.`
}

export function controlHeadline(row: string, codes?: string[]): string {
  const effects = rowEffects(row, codes ?? MITIGATION_ORIENTATION[rowId(row)])
  if (!effects.length) return ""
  const name = (e: Effect) => lowerAnalyte(e.analyte)
  const context = effects.filter((e) => e.kind === "-" && /^context$/i.test(e.direction))
  const directional = effects.filter((e) => e.kind !== "-")

  // Nothing measured: guidance only.
  if (!directional.length) {
    return withDesignTag(
      row,
      context.length ? `Guidance only for ${list([...new Set(context.map(name))])}, no measured change.` : "",
    )
  }

  // Advice not tested: name the one measured contrast, claim no effect.
  const tested = directional.filter((e) => e.kind === "T" || e.kind === "F")
  if (!tested.length && directional.every((e) => e.kind === "N")) {
    const g = Math.min(...directional.map((e) => e.group))
    const labels = [...new Set(directional.filter((e) => e.group === g).map((e) => labelText(e.label)).filter(Boolean))]
    const more = directional.some((e) => e.group !== g)
    const head = labels.length
      ? `Not tested as a control. Measured: ${labels.slice(0, 3).join("; ")}.`
      : "Not tested as a control."
    return withDesignTag(row, more ? `${head} ${OTHERS}` : head)
  }

  // One treatment/comparator pair: the lowest-numbered pair that has a measured direction.
  const g = Math.min(...(tested.length ? tested : directional).map((e) => e.group))
  const inPair = directional.map(resolve).filter((r): r is Resolved => !!r && r.group === g)
  const elsewhere = directional.map(resolve).filter((r): r is Resolved => !!r && r.group !== g)
  const lowered = new Set(inPair.filter((r) => r.result === "lower").map((r) => name(r)))
  const raised = new Set(inPair.filter((r) => r.result === "raise").map((r) => name(r)))
  const mixed = [...lowered].filter((a) => raised.has(a))
  const lowers = inPair.filter((r) => r.result === "lower" && !mixed.includes(name(r))).map(asEffect)
  const raises = inPair.filter((r) => r.result === "raise" && !mixed.includes(name(r))).map(asEffect)
  const flat = [...new Set(inPair.filter((r) => r.result === "flat").map((r) => name(r)))].filter(
    (a) => !lowered.has(a) && !raised.has(a),
  )
  const flatToo = [...new Set(inPair.filter((r) => r.result === "flat").map((r) => name(r)))].filter(
    (a) => lowered.has(a) || raised.has(a),
  )
  const parts: string[] = []
  if (lowers.length) parts.push(clause("Lowers", lowers))
  if (mixed.length) parts.push(`Mixed results for ${list(mixed)}: lower in some comparisons, higher in others`)
  if (raises.length) parts.push(lowers.length || mixed.length ? `Trade-off: ${clause("raises", raises)}` : clause("Raises", raises))
  if (flat.length) {
    parts.push(lowers.length || mixed.length || raises.length ? `No clear change in ${list(flat)}` : `Little or no measured change in ${list(flat)}`)
  }
  if (!parts.length) return ""
  if (flatToo.length) parts.push(`Some comparisons for ${list(flatToo)} showed no clear change`)
  let line = parts.join(". ") + "."
  if (elsewhere.length) {
    line += " " + (elsewhere.some((r) => r.result !== "lower") ? OTHERS_ADVERSE : OTHERS)
  }
  return withDesignTag(row, line)
}

function formatPercentPoints(abs: number): string {
  if (abs >= 1000) return Math.round(abs).toLocaleString("en-US")
  const rounded = Math.round(abs * 10) / 10
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}

/** Signed percent of end versus start, e.g. +7,400% or -7%. */
export function signedPercent(start: number | undefined, end: number | undefined): string {
  if (start === undefined || end === undefined || !(start > 0) || !Number.isFinite(end)) return ""
  const signed = (100 * (end - start)) / start
  if (!Number.isFinite(signed) || signed === 0) return ""
  const sign = signed > 0 ? "+" : "-"
  return `${sign}${formatPercentPoints(Math.abs(signed))}%`
}

function flippedPercentWords(start: number, end: number): string {
  // From the non-recommended arm (end) to the recommended arm (start).
  if (!(start > 0) || !(end > 0)) return ""
  const signed = (100 * (start - end)) / end
  if (!Number.isFinite(signed) || signed === 0) return ""
  const word = signed < 0 ? "lower" : "higher"
  return `${formatPercentPoints(Math.abs(signed))}% ${word}`
}

function directionWord(result: "lower" | "raise" | "flat"): string {
  return result === "lower" ? "Decreased" : result === "raise" ? "Increased" : "No clear change"
}

function chipBand(band: string): { css: string; label: string; bars: number } {
  if (band === "low") return { css: "low", label: "Low", bars: 1 }
  if (band === "moderate") return { css: "moderate", label: "Moderate", bars: 2 }
  if (band === "high") return { css: "high", label: "High", bars: 3 }
  if (band === "low-moderate") return { css: "unknown", label: "Low to Moderate", bars: 0 }
  if (band === "moderate-high") return { css: "unknown", label: "Moderate to High", bars: 0 }
  return { css: "unknown", label: "Not quantified", bars: 0 }
}

function levelIconSvg(bars: number): string {
  return [0, 1, 2]
    .map((i) => {
      const opacity = i < bars ? 1 : 0.2
      return `<rect x="${1 + i * 7}" y="${14 - i * 5}" width="4" height="${5 + i * 5}" opacity="${opacity}"/>`
    })
    .join("")
}

function attrEsc(s: string) {
  return esc(s).replace(/"/g, "&quot;")
}

function setNote(div: string, text: string) {
  return div.replace(/<span class="hmi-row-note">[\s\S]*?<\/span>/, `<span class="hmi-row-note">${esc(text)}</span>`)
}

function setAria(div: string, label: string) {
  return div.replace(
    /(<button\b[^>]*class="hmi-level-button[^"]*"[^>]*aria-label=")[^"]*(")/,
    `$1${attrEsc(label)}$2`,
  )
}

function setBandButton(div: string, css: string, label: string, bars: number) {
  let out = div.replace(
    /(<button\b[^>]*class="hmi-level-button )hmi-level-[^"\s]+/,
    `$1hmi-level-${css}`,
  )
  out = out.replace(
    /(<button\b[^>]*class="hmi-level-button[\s\S]*?<svg class="hmi-level-icon"[^>]*>)[\s\S]*?(<\/svg><span>)[^<]*/,
    `$1${levelIconSvg(bars)}$2${esc(label)}`,
  )
  return out
}

function setInfo(div: string, update: (text: string) => string) {
  return div.replace(/(data-info-content=")([^"]*)"/, (_m, open: string, text: string) => {
    const next = update(decode(text))
    return `${open}${attrEsc(next)}"`
  })
}

function analyteAbbrev(note: string, fallback: string) {
  const left = note.split(" · ")[0]?.trim()
  return left || fallback
}

function flipInfo(text: string, e: Effect, resolved: Resolved): string {
  const band = chipBand(resolved.band)
  const word = directionWord(resolved.result).toLowerCase()
  const qualitative = / \(qualitative\)/.test(text) ? " (qualitative)" : ""
  const opening = `${band.label} ${word}, following the recommended arm${qualitative}.`
  // The recorded percent may contain a decimal point (525.7%, 7400.0%).
  // Do not stop the match at that point, or the leftover digits glue onto the new sentence.
  const calc = /HMI calculates the relative change from the retained source means: [\s\S]*? × 100 = [+\-]?[\d,]+(?:\.\d+)?%\./
  let rest = text.replace(
    /^(High|Moderate|Low|Low to Moderate|Moderate to High|Not quantified|No change|Uncertain) [^.]*\.\s*/,
    "",
  )
  const flipped =
    e.start !== undefined && e.end !== undefined ? flippedPercentWords(e.start, e.end) : ""
  if (flipped && e.start !== undefined && e.end !== undefined) {
    const sentence = `HMI calculates the relative change from the retained source means, from the non-recommended arm to the recommended arm: (${e.start} - ${e.end}) / ${e.end} × 100 = ${flipped}.`
    rest = calc.test(rest) ? rest.replace(calc, sentence) : `${sentence} ${rest}`
  } else if (calc.test(rest)) {
    rest = rest.replace(
      calc,
      (m) => `The recorded contrast of the non-recommended arm was: ${m.slice("HMI calculates the relative change from the retained source means: ".length)}`,
    )
  }
  return `${opening} ${rest}`.replace(/\s{2,}/g, " ").trim()
}

/**
 * Rewrite visible effect chips so they never contradict the headline:
 *   T  already describes following the advice, left as is
 *   F  direction and size are inverted to the recommended arm
 *   N  the advice was not tested, so the chip names the compared arm
 *   S  shown as no clear change, not as a rise or drop
 */
export function orientEffectChips(row: string, codes?: string[]): string {
  if (!row.includes("hmi-control-effect") || row.includes("data-chip-oriented")) return row
  const effects = rowEffects(row, codes ?? MITIGATION_ORIENTATION[rowId(row)])
  let i = 0
  return row.replace(/<div class="hmi-control-effect">[\s\S]*?<\/div>/g, (div) => {
    const e = effects[i++]
    if (!e) return div
    const noteMatch = div.match(/<span class="hmi-row-note">([^<]*)<\/span>/)
    const note = decode(noteMatch?.[1] ?? "")
    const abbrev = analyteAbbrev(note, e.analyte)
    const qualitative = / \(qualitative\)/.test(note) ? " (qualitative)" : ""
    let out = div.replace(/<div class="hmi-control-effect">/, `<div class="hmi-control-effect" data-chip-oriented="1">`)

    if (e.kind === "F") {
      const resolved = resolve(e)
      if (!resolved || resolved.result === "flat") return out
      const dir = directionWord(resolved.result)
      const band = chipBand(resolved.band)
      out = setNote(out, `${abbrev} · ${dir}${qualitative}`)
      out = setAria(out, `${band.label}: ${e.analyte}: ${dir}: open effect details`)
      out = setBandButton(out, band.css, band.label, band.bars)
      out = setInfo(out, (text) => flipInfo(text, e, resolved))
      return out
    }

    if (e.kind === "N") {
      const label = plainDashes(e.label || "measured comparison")
      const pct = signedPercent(e.start, e.end)
      const shown = pct ? `${label}: ${pct}` : label
      out = setNote(out, `${abbrev} · ${shown}`)
      const band = chipBand(e.band)
      out = setAria(out, `${band.label}: ${e.analyte}: ${shown}: open effect details`)
      return out
    }

    if (e.kind === "S") {
      out = setNote(out, `${abbrev} · No clear change${qualitative}`)
      const band = chipBand(e.band)
      out = setAria(out, `${band.label}: ${e.analyte}: No clear change: open effect details`)
      return out
    }

    return out
  })
}


/**
 * One mitigation row, from its opening tag to the next row (or the end of the
 * markup). The evidence drawer inside a row holds nested tables, so a plain
 * "up to the first </tr>" would cut the row short.
 */
export const MITIGATION_ROW = /<tr\b[^>]*data-mitigation-row[\s\S]*?(?=<tr\b[^>]*data-mitigation-row|$)/g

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

  // 3. One headline per control row, then orient the effect chips to match it.
  out = out.replace(MITIGATION_ROW, (row) => {
    let next = row
    if (!next.includes("hmi-control-headline")) {
      const line = controlHeadline(next)
      if (line) {
        next = next.replace(
          /(<td data-label="Control"><strong>[\s\S]*?<\/strong>)/,
          `$1<span class="hmi-control-headline">${esc(line)}</span>`,
        )
      }
    }
    return orientEffectChips(next)
  })
  return out
}
