// Bridge from the public Ask the Index chat to IndexPro (the brand workspace).
// Pure helpers: no DOM access here, so node:test can cover them.

export const INDEX_PRO_ORIGIN = "https://indexpro.heavymetalindex.com"
export const bridgeCopy = "Want to go deeper? IndexPro is built for brands. Check your own product against 10 markets."
export const quietCopy = "For brands: check your own product with IndexPro"

const BRAND_PATTERNS: RegExp[] = [
  /\b(my|our)\s+(product|products|brand|supplier|suppliers|ingredient|ingredients|formula|formulas|lot|lots|batch|batches|label|labels|range|line|supplement|supplements|powder|powders)\b/i,
  /\bcoa\b/i,
  /certificate of analysis/i,
  /\blab (report|reports|result|results|data)\b/i,
  /\bwe (sell|make|source|test|manufacture|produce|import|export|ship|market)\b/i,
  /\bour (cocoa|cacao|rice|protein|powder|formula|supplement|chocolate|infant|baby|snack|beverage|tea|coffee)\b/i,
  /\b(retailer|retailers|buyer|buyers|private label|co-?packer|contract manufacturer)\b/i,
  /\bprop(osition)? 65 (warning|label)/i,
  /\bcan (we|i) (sell|ship|export|import|label|market)\b/i,
  /\b(compliance|compliant|recall|spec(ification)?s? sheet|supplier qualification)\b/i,
]

export function isBrandIntent(question: string): boolean {
  const q = question.trim()
  return q.length > 0 && BRAND_PATTERNS.some((pattern) => pattern.test(q))
}

/** Keep the carried-over question short enough for a URL, cut on a word boundary. */
export function clipQuestion(question: string, max = 400): string {
  const q = question.replace(/\s+/g, " ").trim()
  if (q.length <= max) return q
  const cut = q.slice(0, max)
  const space = cut.lastIndexOf(" ")
  return (space > max * 0.6 ? cut.slice(0, space) : cut).trim()
}

/** IndexPro sign in, then the workspace Ask with the question prefilled. */
export function bridgeHref(question: string): string {
  const target = `/workspace/ask?q=${encodeURIComponent(clipQuestion(question))}`
  return `${INDEX_PRO_ORIGIN}/login?returnTo=${encodeURIComponent(target)}`
}

/** IndexPro sign in from the nav, returning to the page the reader was on. */
export function navHref(currentUrl: string): string {
  return `${INDEX_PRO_ORIGIN}/login?returnTo=${encodeURIComponent(currentUrl)}`
}

type Cite = { title: string; slug?: string }

const clean = (text: string) => text.replace(/[\u2013\u2014]/g, ",").replace(/\s+/g, " ").trim()

/**
 * Two or three follow-up questions built from what the answer already cited. No extra model call.
 * Deduped against questions already asked, each under 60 characters, no dashes.
 */
export function followUps(opts: { question: string; citations: Cite[]; asked: string[]; brand: boolean }): string[] {
  const seen = new Set([opts.question, ...opts.asked].map((q) => clean(q).toLowerCase()))
  const out: string[] = []
  const add = (text: string) => {
    const t = clean(text)
    if (!t || t.length > 60 || seen.has(t.toLowerCase())) return
    seen.add(t.toLowerCase())
    out.push(t)
  }
  const pages = opts.citations.filter((c) => c.title && !/^(sources?|about|methods?)\b/i.test(c.title))
  const unique = [...new Map(pages.map((c) => [c.title.toLowerCase(), c])).values()]
  const byKind = (prefix: string) => unique.find((c) => (c.slug || "").startsWith(prefix))
  const metal = byKind("metals/")
  const food = byKind("ingredients/") || byKind("products/")
  if (opts.brand) add("What limits apply in the EU and US?")
  if (food) add(`What does the evidence say about ${food.title.toLowerCase()}?`)
  if (metal) add(`Which foods carry the most ${metal.title.toLowerCase()}?`)
  if (food && metal) add(`How can ${food.title.toLowerCase()} be lower in ${metal.title.toLowerCase()}?`)
  for (const page of unique) add(`More on ${page.title}`)
  if (!opts.brand) add("How much is too much?")
  return out.slice(0, 3)
}

export function bridgeHtml(question: string, brand: boolean, esc: (s: string) => string): string {
  const href = esc(bridgeHref(question))
  if (!brand) {
    return `<p class="hmi-ask-bridge hmi-ask-bridge-quiet"><a href="${href}" rel="noopener">${esc(quietCopy)}</a></p>`
  }
  return `<aside class="hmi-ask-bridge hmi-ask-bridge-card" aria-label="IndexPro for brands">`
    + `<p>${esc(bridgeCopy)}</p>`
    + `<a class="hmi-ask-bridge-button" href="${href}" rel="noopener">Open IndexPro</a></aside>`
}
