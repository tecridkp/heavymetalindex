// Pure link helpers for NextStep.tsx (no styles, so node:test can cover them).
import { INDEX_PRO_ORIGIN, clipQuestion } from "./scripts/ask-bridge"

export const NOTIFY_EMAIL = "karen@paleofoundation.com"
const SITE = "https://heavymetalindex.com"

export const plainTitle = (title: string) =>
  title
    .replace(/^Heavy metals in\s+/i, "")
    .replace(/\s*[\u2013\u2014]\s*/g, ", ")
    .trim()

export function pageUrl(slug: string) {
  return `${SITE}/${slug.replace(/\/index$/, "")}`
}

/** IndexPro sign in, then the workspace Ask with a question about this page. */
export function askHref(name: string, url: string) {
  const q = clipQuestion(`About ${name} (${url}): what should a brand check and test for heavy metals?`)
  const target = `/workspace/ask?q=${encodeURIComponent(q)}`
  return `${INDEX_PRO_ORIGIN}/login?returnTo=${encodeURIComponent(target)}`
}

export function notifyHref(name: string, url: string) {
  const subject = `Notify me when limits change: ${name}`
  const body = `Please email me when heavy metal limits change for ${name}.\n\nPage: ${url}\n\nThank you.`
  return `mailto:${NOTIFY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function isNextStepPage(slug: string, fm: Record<string, unknown> | undefined) {
  if (!fm || fm.redirect_target) return false
  if (slug.startsWith("ingredients/") && fm.type === "ingredient") return true
  if (slug.startsWith("products/") && fm.type === "product-category") return true
  return false
}

