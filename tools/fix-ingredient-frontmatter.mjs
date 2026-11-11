#!/usr/bin/env node
// Restore each mint-eligible ingredient page's frontmatter from git, then
// clean generated food-name echoes / American spelling in VALUES only.
// YAML keys and official title/label fields stay in authored form.

import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import {
  rewriteGeneratedProse,
  normalizeFoodEchoes,
  sentenceCaseTitleMentions,
  americanizeGenerated,
  hyphenateDashes,
  americanizeDates,
  capitalizeSentences,
} from "./engine/page/display-name.mjs"

const repoRoot = process.cwd()
const slugsPath = path.join(repoRoot, "data/mint/ingredient-mint-prep.passing-slugs.txt")

function loadSlugs() {
  return fs
    .readFileSync(slugsPath, "utf8")
    .split("\n")
    .map((s) => s.trim().split("/").pop())
    .filter((s) => s && !s.startsWith("#"))
}

function titleOfFm(fm) {
  const m = String(fm).match(/^title:\s*(.+)$/m)
  return m ? m[1].trim().replace(/^['"]|['"]$/g, "") : ""
}

function gitFrontmatter(slug) {
  const rel = `wiki/ingredients/${slug}.md`
  const ref = slug === "olive-oil" ? `:${rel}` : `HEAD:${rel}`
  const proc = spawnSync("git", ["show", ref], {
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
    cwd: repoRoot,
  })
  if (proc.status !== 0) {
    throw new Error(`git show ${ref} failed: ${proc.stderr}`)
  }
  // Only the frontmatter is needed; stop after the closing fence even if
  // git keeps writing (SIGPIPE). We already have the full buffer though,
  // so just split. For large files this is wasteful; use a streaming cut.
  const raw = proc.stdout
  if (!raw.startsWith("---")) throw new Error(`no FM in ${rel}`)
  const end = raw.indexOf("\n---", 3)
  if (end < 0) throw new Error(`unclosed FM in ${rel}`)
  return raw.slice(0, end + 4) + (raw[end + 4] === "\n" ? "" : "")
}

function gitFrontmatterStream(slug) {
  const rel = `wiki/ingredients/${slug}.md`
  const ref = slug === "olive-oil" ? `:${rel}` : `HEAD:${rel}`
  const proc = spawnSync(
    "bash",
    ["-lc", `git show ${JSON.stringify(ref)} | python3 -c "import sys
c=0
out=[]
for line in sys.stdin:
    out.append(line)
    if line.startswith('---'):
        c+=1
        if c==2:
            break
sys.stdout.write(''.join(out))
"`],
    { encoding: "utf8", maxBuffer: 2 * 1024 * 1024, cwd: repoRoot },
  )
  if (proc.status !== 0) throw new Error(`fm stream ${ref}: ${proc.stderr}`)
  return proc.stdout
}

function cleanInline(text, titles) {
  let out = normalizeFoodEchoes(text)
  out = sentenceCaseTitleMentions(out, titles)
  out = americanizeGenerated(out)
  out = hyphenateDashes(out)
  out = americanizeDates(out)
  return out
}

function capFirst(text) {
  return String(text).replace(/^(\s*)([a-z])/, (_, sp, ch) => sp + ch.toUpperCase())
}

const KEEP_KEYS = new Set([
  "title",
  "label",
  "slug",
  "commodity",
  "type",
  "category",
  "hero_image",
  "updated",
  "sources",
  "page_contract_version",
  "question_record",
  "synthesis_record",
  "evidence_coverage",
  "hmtc_standard",
  "hmtc_standard_source",
  "hmtc_panel",
  "evidence_coverage_missing",
  "evidence_coverage_documented_gap",
  "ingredient_presentation",
  "wiki_doi",
  "href",
  "link_label",
  "count",
  "reference_count",
])

function rewriteFrontmatter(fmDoc, titles) {
  const m = fmDoc.match(/^---\n([\s\S]*?)\n---\n?$/)
  if (!m) throw new Error("cannot parse frontmatter document")
  let fm = m[1]

  // Hold official display titles so they stay in authored casing.
  const held = []
  const hold = (s) => {
    held.push(s)
    return `\u0000F${held.length - 1}\u0000`
  }
  fm = fm.replace(/^(title|label):\s*.+$/gm, hold)
  fm = fm.replace(/^[ \t]+title:\s*.+$/gm, hold)

  // Value-safe transforms only. Do not run capitalizeSentences on YAML:
  // it capitalizes keys like href: and updated: after a folded block.
  fm = normalizeFoodEchoes(fm)
  fm = sentenceCaseTitleMentions(fm, titles)
  fm = americanizeGenerated(fm)
  fm = hyphenateDashes(fm)
  fm = americanizeDates(fm)

  fm = fm.replace(/\u0000F(\d+)\u0000/g, (_, i) => held[Number(i)])

  // Section / FAQ / TOC heading values should start with a capital.
  const headingKeys = "summary|identity|occurrence|pathways|variation|processing|controls|tradeoffs|testing|procurement|product|assessment"
  fm = fm.replace(new RegExp(`^([ \\t]+)(${headingKeys}):\\s*(.+)$`, "gm"), (all, indent, key, val) => {
    return `${indent}${key}: ${capFirst(val)}`
  })
  fm = fm.replace(/^(ingredient_faq_heading):\s*(.+)$/m, (all, key, val) => `${key}: ${capFirst(val)}`)
  fm = fm.replace(/^([ \t]+)([a-z][^:\n]* [^:\n]*): (Summary|Scope|Profile|Pathways|Variation|Processing|Mitigation|Trade-offs|Testing|Procurement|Exposure|Review|FAQs)$/gm, (all, indent, key, val) => {
    return `${indent}${capFirst(key)}: ${val}`
  })

  // Folded YAML can split "olive Oil" across lines ("olive\n  Oil:").
  for (const title of titles) {
    const words = String(title || "").trim().split(/\s+/).filter(Boolean)
    if (words.length < 2) continue
    const last = words[words.length - 1]
    const head = words.slice(0, -1).join(" ")
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    const re = new RegExp(`(${esc(head)})\\n([ \\t]+)(${esc(last)})\\b`, "gi")
    fm = fm.replace(re, (_, h, ind) => `${h}\n${ind}${last.toLowerCase()}`)
  }

  return `---\n${fm}\n---\n`
}

function currentBody(raw) {
  if (!raw.startsWith("---")) return raw
  const end = raw.indexOf("\n---", 3)
  if (end < 0) throw new Error("unclosed FM in working tree")
  let rest = raw.slice(end + 4)
  if (rest.startsWith("\n")) rest = rest.slice(1)
  return rest
}

function main() {
  const slugs = loadSlugs()
  const titles = []
  for (const slug of slugs) {
    const raw = fs.readFileSync(path.join(repoRoot, "wiki/ingredients", `${slug}.md`), "utf8")
    const fm = raw.startsWith("---") ? raw.split("---", 3)[1] : ""
    const title = titleOfFm(fm)
    if (title) titles.push(title)
  }
  let fixed = 0
  for (const slug of slugs) {
    const file = path.join(repoRoot, "wiki/ingredients", `${slug}.md`)
    const raw = fs.readFileSync(file, "utf8")
    const origFm = gitFrontmatterStream(slug)
    const nextFm = rewriteFrontmatter(origFm.endsWith("\n") ? origFm : origFm + "\n", titles)
    const body = currentBody(raw)
    const next = nextFm + (nextFm.endsWith("\n") ? "" : "\n") + body
    // nextFm already ends with ---\n
    const out = nextFm.endsWith("\n") ? nextFm + body : nextFm + "\n" + body
    if (out !== raw) {
      fs.writeFileSync(file, out)
      fixed++
    }
  }
  console.log(JSON.stringify({ pages: slugs.length, pages_fixed: fixed }))
}

main()
