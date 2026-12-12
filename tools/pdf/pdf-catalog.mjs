// pdf-catalog.mjs: the ONE list of which Heavy Metal Index pages get a scholarly PDF.
// Shared by tools/postbuild-synthesis-pdf.mjs (renders them on the deploy builder) and
// tools/build-pdf-headers.mjs (writes their per-PDF HTTP headers into vercel.json), so a page
// can never get a PDF without a descriptive filename and cite-as header, or vice versa.
//
//   wiki/synthesis/*   article-length original analytical work (all pages)
//   wiki/ingredients/* mint-eligible profiles in data/mint/ingredient-mint-prep.passing-slugs.txt
//   wiki/metals/*      the comprehensive metal reviews (developed pages only; thin stubs and
//                      scaffolds are excluded, the same rule quartz/components/scholarlyPdf.ts
//                      applies to decide where the Download PDF affordance appears)
import { readFileSync, readdirSync, existsSync } from "node:fs"
import { join } from "node:path"
import { parse, stripCompiledOccurrence, substantiveSectionCount, THIN_STATUS, MIN_BODY_SECTIONS } from "./scholarly-pdf.mjs"

const cache = new Map()
export function loadIngredientPdfSlugs(root = process.cwd()) {
  if (cache.has(root)) return cache.get(root)
  const file = join(root, "data/mint/ingredient-mint-prep.passing-slugs.txt")
  const set = existsSync(file)
    ? new Set(
        readFileSync(file, "utf8")
          .split("\n")
          .map((s) => s.trim().split("/").pop())
          .filter((s) => s && !s.startsWith("#")),
      )
    : new Set()
  cache.set(root, set)
  return set
}

export const CONFIGS = [
  {
    pathSeg: "synthesis",
    src: "wiki/synthesis",
    out: "public/synthesis",
    masthead: "Heavy Metal Index  ·  Synthesis report",
    include: () => true,
  },
  {
    pathSeg: "metals",
    src: "wiki/metals",
    out: "public/metals",
    masthead: "Heavy Metal Index  ·  Reference",
    include: (fm, body) =>
      fm.type === "metal" &&
      !THIN_STATUS.has(String(fm.status ?? "").trim().toLowerCase()) &&
      substantiveSectionCount(body) >= MIN_BODY_SECTIONS,
  },
  {
    pathSeg: "ingredients",
    src: "wiki/ingredients",
    out: "public/ingredients",
    masthead: "Heavy Metal Index  ·  Ingredient profile",
    include: (fm, body, slug, root) => loadIngredientPdfSlugs(root).has(slug),
  },
]

// Yields { cfg, slug, fm, body } for every page that gets a PDF, in a stable order.
export function* eligiblePdfPages(root = process.cwd()) {
  for (const cfg of CONFIGS) {
    const dir = join(root, cfg.src)
    if (!existsSync(dir)) continue
    const files = readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "index.md").sort()
    for (const f of files) {
      const parsed = parse(readFileSync(join(dir, f), "utf8"))
      const body = cfg.pathSeg === "ingredients" ? stripCompiledOccurrence(parsed.body) : parsed.body
      const slug = f.replace(/\.md$/, "")
      if (!cfg.include(parsed.fm, body, slug, root)) continue
      yield { cfg, slug, fm: parsed.fm, body }
    }
  }
}
