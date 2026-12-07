import type { Root } from "hast"
import type { QuartzTransformerPlugin } from "../types"
import { presentArticle } from "../../util/publicPresentation"

export const PublicPresentation: QuartzTransformerPlugin = () => ({
  name: "PublicPresentation",
  htmlPlugins() {
    return [() => (tree: Root, file) => {
      const { headings, demoted } = presentArticle(tree, file.data.frontmatter ?? {}, String(file.data.slug ?? ""))
      if (file.data.toc) {
        const existing = new Map(file.data.toc.map((entry) => [entry.slug, entry]))
        file.data.toc = headings.flatMap((heading) => {
          const entry = existing.get(heading.id)
          if (!entry) return []
          // Product template: merged sections demoted to h3 nest one level down.
          const depth = demoted?.has(heading.id) ? entry.depth + 1 : entry.depth
          return [{ ...entry, text: heading.text, depth }]
        })
      }
    }]
  },
})
