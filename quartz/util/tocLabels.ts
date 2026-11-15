const maxLabelLength = 48

/** Strip a trailing Markdown heading attribute such as "{#faqs}". */
export function headingTextWithoutAttr(text: string): string {
  return text.replace(/\s*\{#[^}]+\}\s*$/, "").replace(/\s+/g, " ").trim()
}

/** True for FAQ section headings, including "<Product> Heavy Metal FAQs". */
export function isFaqHeading(text: string): boolean {
  const compact = headingTextWithoutAttr(text)
  return /(?:heavy metal\s+)?faqs$/i.test(compact) || /^frequently asked questions$/i.test(compact)
}

/** Canonical in-page anchor for a product or ingredient FAQ section. */
export const FAQ_ANCHOR = "faqs"

export function faqAnchorIfNeeded(text: string): string | undefined {
  return isFaqHeading(text) ? FAQ_ANCHOR : undefined
}

/** Compact navigation text only; callers retain the original heading and anchor. */
export function getTocLabel(
  heading: string,
  slug: string,
  overrides?: unknown,
  preferredLabel = heading,
): string {
  if (overrides && typeof overrides === "object" && !Array.isArray(overrides)) {
    const labels = overrides as Record<string, unknown>
    // Exact headings are convenient to edit; slugs distinguish duplicate headings.
    for (const key of [slug, heading]) {
      const value = Object.hasOwn(labels, key) ? labels[key] : undefined
      if (typeof value === "string" && value.trim()) return value.trim()
    }
  }

  // Canonical style: the left sidebar always says "FAQs", even when the body
  // heading is the long "<Product> Heavy Metal FAQs" title.
  if (isFaqHeading(heading) || isFaqHeading(preferredLabel)) return "FAQs"

  const label = preferredLabel
    .replace(/^(?:\d+[.)]|\d+(?:\.\d+)+\.?)\s+/, "")
    .replace(/\s+/g, " ")
    .trim()
  if (label.length <= maxLabelLength) return label

  // A heading's lead phrase often already names the section ("Introduction: …").
  const lead = label.split(/:\s+|\s+[—–]\s+/)[0].trim()
  if (lead.length >= 8 && lead.length <= maxLabelLength) return lead

  // Unstructured headings remain recognizable; signal omitted words explicitly.
  const prefix = label.slice(0, maxLabelLength - 1)
  const lastSpace = prefix.lastIndexOf(" ")
  const shortened = lastSpace > 0 ? prefix.slice(0, lastSpace) : prefix
  return `${shortened.replace(/[\s,;:—–-]+$/, "")}…`
}
