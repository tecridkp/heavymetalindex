// Display names and American prose for generated ingredient (and product) text.
// Mid-sentence food names are sentence-case ("olive oil"). Source-label echoes
// like "Olive Oil, oil" or "grape Juice, juice" are collapsed to the clean name,
// keeping a real form qualifier when it adds information ("almond as sold",
// "refined olive oil"). Official titles and citation text are left alone by
// the page rewriter, which applies these helpers only to generated regions.

export const FORM_SUB_PATTERN =
  "(?:raw or as sold|as sold|as eaten|as consumed|oil from [A-Za-z]+|flour or meal|powder or ground|peeled or flesh|peel or outer layer|processed product|oil|juice|canned|dried|cooked|frozen|raw)"

const FORM_SUB_RE = new RegExp(`^(${FORM_SUB_PATTERN})$`, "i")
const PRE_QUALIFIERS = new Set(["cooked", "dried", "canned", "frozen", "peeled", "refined", "unrefined"])

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

export function sentenceFoodName(name, { start = false } = {}) {
  const s = String(name || "").trim().replace(/\s+/g, " ")
  if (!s) return s
  const lower = s.toLowerCase()
  return start ? lower.charAt(0).toUpperCase() + lower.slice(1) : lower
}

export function composeFoodLabel(name, sub) {
  const base = sentenceFoodName(name)
  if (!base) return String(sub || "").trim().toLowerCase()
  let rest = String(sub || "").trim().toLowerCase().replace(/\s+/g, " ")
  if (!rest) return base
  const nameWords = new Set(base.split(/\s+/))
  if (rest === "flour or meal" && nameWords.has("flour")) return base
  if (rest === "powder or ground" && (nameWords.has("powder") || nameWords.has("ground"))) return base
  if (rest === "oil" && (nameWords.has("oil") || nameWords.has("oils"))) return base
  if (rest === "juice" && (nameWords.has("juice") || nameWords.has("juices"))) return base
  const tokens = rest.split(/\s+/)
  while (tokens.length && nameWords.has(tokens[0])) tokens.shift()
  rest = tokens.join(" ")
  if (!rest) return base
  if (rest.startsWith("from refined")) return `refined ${base}`
  if (rest.startsWith("from unrefined")) return `unrefined ${base}`
  const first = rest.split(/\s+/)[0]
  if (PRE_QUALIFIERS.has(first) && !nameWords.has(first)) return `${rest} ${base}`
  return `${base} ${rest}`
}

export function normalizeFoodEchoes(text) {
  // Cap the name at six words so a sentence like "The HMI reference for lead
  // in olive Oil, oil" only rewrites the food-label echo, not the clause.
  const re = new RegExp(String.raw`\b([A-Za-z][A-Za-z0-9/'’\-]*(?:[ ][A-Za-z][A-Za-z0-9/'’\-]*){0,5}),\s+(${FORM_SUB_PATTERN})\b`, "gi")
  return String(text || "").replace(re, (all, name, sub) => {
    if (/^\d/.test(name) || !FORM_SUB_RE.test(sub)) return all
    return composeFoodLabel(name, sub)
  })
}

// Replace title-cased or half-lowercased mentions of known food titles with
// sentence-case mid-sentence ("olive oil") and true sentence case at the start
// of a sentence ("Olive oil").
function holdH1(text) {
  const held = []
  const out = String(text || "").replace(/^# .+$/m, (m) => {
    held.push(m)
    return `\u0000H1${held.length - 1}\u0000`
  })
  return { out, held }
}

function releaseH1(text, held) {
  return String(text || "").replace(/\u0000H1(\d+)\u0000/g, (_, i) => held[Number(i)])
}

export function sentenceCaseTitleMentions(text, titles) {
  // Keep the page H1 in its authored casing (often Title Case, or a longer
  // paper title). Mid-sentence mentions still become sentence case.
  const held = holdH1(text)
  let out = held.out
  const list = [...new Set((titles || []).map((t) => String(t || "").trim()).filter(Boolean))]
    .sort((a, b) => b.length - a.length)
  for (const title of list) {
    if (title.length < 2) continue
    const variants = [...new Set([
      title,
      title.toLowerCase(),
      title[0].toLowerCase() + title.slice(1),
      title.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()),
    ])].filter(Boolean).sort((a, b) => b.length - a.length)
    const alt = variants.map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")
    const re = new RegExp(String.raw`(^|[.!?]\s+|\n\n|\n#{2,}\s+)(${alt})\b`, "g")
    out = out.replace(re, (all, lead, _name) => `${lead}${sentenceFoodName(title, { start: true })}`)
    const mid = new RegExp(String.raw`\b(${alt})\b`, "g")
    out = out.replace(mid, (all, _name, offset, src) => {
      const before = src.slice(0, offset)
      if (/(?:^|[.!?]\s+|\n\n|\n#{2,}\s+)$/.test(before)) return sentenceFoodName(title, { start: true })
      return sentenceFoodName(title)
    })
  }
  return releaseH1(out, held.held)
}

const PROTECTED_PHRASES = [
  "Centre for Food Safety FEHD HKSAR",
  "Centre for Food Safety (Hong Kong)",
  "Centre for Food Safety",
  "Contamination Monitoring and Assessment Programme",
  "Monitoring and Assessment Programme",
]

// Word list is longest-first so "programmes" wins over "programme".
const AMERICAN = [
  ["aluminums", "aluminums"], // placeholder no-op to keep pair shape; real map below
]

const AMERICAN_WORDS = [
  ["programmes", "programs"],
  ["programme", "program"],
  ["aluminium", "aluminum"],
  ["centres", "centers"],
  ["centre", "center"],
  ["labelled", "labeled"],
  ["labelling", "labeling"],
  ["fertilisers", "fertilizers"],
  ["fertiliser", "fertilizer"],
  ["analysed", "analyzed"],
  ["authorised", "authorized"],
  ["characterised", "characterized"],
  ["organised", "organized"],
  ["organisation", "organization"],
  ["colours", "colors"],
  ["colour", "color"],
  ["favours", "favors"],
  ["favour", "favor"],
  ["behaviours", "behaviors"],
  ["behaviour", "behavior"],
  ["litres", "liters"],
  ["litre", "liter"],
  ["metres", "meters"],
  ["metre", "meter"],
  ["grey", "gray"],
]

function matchCase(sample, replacement) {
  if (sample === sample.toUpperCase()) return replacement.toUpperCase()
  if (sample[0] === sample[0].toUpperCase()) return replacement[0].toUpperCase() + replacement.slice(1)
  return replacement
}

export function americanizeGenerated(text) {
  let out = String(text || "")
  const held = []
  for (const phrase of PROTECTED_PHRASES) {
    const re = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")
    out = out.replace(re, (m) => {
      held.push(m)
      return `\u0000PH${held.length - 1}\u0000`
    })
  }
  for (const [brit, amer] of AMERICAN_WORDS) {
    const re = new RegExp(`\\b(${brit})\\b`, "gi")
    out = out.replace(re, (m) => matchCase(m, amer))
  }
  out = out.replace(/\u0000PH(\d+)\u0000/g, (_, i) => held[Number(i)])
  return out
}

export function hyphenateDashes(text) {
  return String(text || "").replace(/[—–]/g, "-")
}

export function americanizeDates(text) {
  const months = MONTHS.join("|")
  const re = new RegExp(String.raw`\b(\d{1,2}) (${months}) (\d{4})\b`, "g")
  return String(text || "").replace(re, (_, d, month, y) => `${month} ${Number(d)}, ${y}`)
}

export function capitalizeSentences(text) {
  return String(text || "").replace(/(^|[.!?]\s+|\n\n)([a-z])/g, (all, lead, ch, offset, src) => {
    if (lead.trim().startsWith(".") && offset > 0 && /\d/.test(src[offset - 1] || "")) return all
    const before = src.slice(Math.max(0, offset - 8), offset + lead.length)
    if (/(?:U\.S|e\.g|i\.e|vs|etc)\.\s+$/i.test(before)) return all
    return lead + ch.toUpperCase()
  })
}

export function rewriteGeneratedProse(text, titles = []) {
  let out = String(text || "")
  out = normalizeFoodEchoes(out)
  out = sentenceCaseTitleMentions(out, titles)
  out = americanizeGenerated(out)
  out = hyphenateDashes(out)
  out = americanizeDates(out)
  out = capitalizeSentences(out)
  return out
}
