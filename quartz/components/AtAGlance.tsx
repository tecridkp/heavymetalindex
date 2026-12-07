// "At a glance" component for ingredient pages. Rendering lives in
// GlanceBlock.tsx so build-time transformers (the product template) can reuse
// it without importing styles.
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/atAGlance.scss"
import { GlanceBlock, loadGlance } from "./GlanceBlock"
export { GlanceBlock, loadGlance, groupScale } from "./GlanceBlock"
export type { GlanceOptions, Page } from "./GlanceBlock"

export default (() => {
  const AtAGlance: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const slug = String(fileData.slug ?? "")
    if (!slug.startsWith("ingredients/")) return null
    const fm = fileData.frontmatter as Record<string, unknown> | undefined
    if (fm?.type !== "ingredient" || fm?.redirect_target) return null
    const key = slug.slice("ingredients/".length)
    const page = loadGlance("ingredients.json").pages[key]
    if (!page) return null
    return <GlanceBlock page={page} slug={key} occurrenceAnchor={`hmi-occurrence-${key}`} />
  }
  AtAGlance.css = style
  return AtAGlance
}) satisfies QuartzComponentConstructor
