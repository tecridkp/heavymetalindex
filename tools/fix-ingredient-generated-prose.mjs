#!/usr/bin/env node
// Rewrite generated prose on mint-eligible ingredient pages: clean food-name
// echoes, American spelling, and hyphens in place of em/en dashes. Citation
// cards, reference lists, and YAML frontmatter are left untouched so quoted
// titles and official names stay as published.

import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import {
  rewriteGeneratedProse,
  normalizeFoodEchoes,
  americanizeGenerated,
  hyphenateDashes,
  sentenceCaseTitleMentions,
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

function titleOf(raw) {
  const fm = raw.startsWith("---") ? raw.split("---", 3)[1] : ""
  const m = String(fm).match(/^title:\s*(.+)$/m)
  return m ? m[1].trim().replace(/^['"]|['"]$/g, "") : ""
}

// Split a page into frontmatter, protected citation/reference/comment spans,
// and rewriteable generated prose (including the occurrence explorer).
function rewriteFrontmatter(fm, titles) {
  const held = []
  const hold = (m) => {
    held.push(m)
    return `\u0000F${held.length - 1}\u0000`
  }
  // Official display title stays in authored casing (H1 and label).
  let out = String(fm || "").replace(/^(title|label):\s*.+$/gm, hold)
  out = out.replace(/^[ \t]+title:\s*.+$/gm, hold)
  out = rewriteGeneratedProse(out, titles)
  return out.replace(/\u0000F(\d+)\u0000/g, (_, i) => held[Number(i)])
}

function splitProtected(raw) {

  const parts = []
  const patterns = [
    /^---\n[\s\S]*?\n---\n?/,
    /<!-- BEGIN: hmi-page-references -->[\s\S]*?<!-- END: hmi-page-references -->/,
    /<sup class="cite">[\s\S]*?<\/sup>/gi,
    /<span class="cite-card[\s\S]*?<\/span><\/span><\/sup>/gi,
    /<span class="hmi-ref-meta">[\s\S]*?<\/span>/gi,
    /<span class="cite-card-title"[\s\S]*?<\/span>/gi,
    /<span class="cite-card-journal"[\s\S]*?<\/span>/gi,
    /<span class="cite-card-authors"[\s\S]*?<\/span>/gi,
    /<a class="cite-card-title"[\s\S]*?<\/a>/gi,
    /\[\[[^\]|#]+\|[^]+?\]\]/g,
  ]
  // Walk once with a combined regex of the long protected blocks.
  const re = /---\n[\s\S]*?\n---\n?|<!-- BEGIN: hmi-page-references -->[\s\S]*?<!-- END: hmi-page-references -->|<sup class="cite">[\s\S]*?<\/sup>/g
  let last = 0
  let m
  while ((m = re.exec(raw))) {
    if (m.index > last) parts.push({ protect: false, text: raw.slice(last, m.index) })
    parts.push({ protect: true, text: m[0] })
    last = m.index + m[0].length
  }
  if (last < raw.length) parts.push({ protect: false, text: raw.slice(last) })
  return parts
}

function main() {
  const slugs = loadSlugs()
  const titles = []
  const files = slugs.map((slug) => {
    const file = path.join(repoRoot, "wiki/ingredients", `${slug}.md`)
    const raw = fs.readFileSync(file, "utf8")
    const title = titleOf(raw)
    if (title) titles.push(title)
    return { slug, file, raw, title }
  })
  const summary = {
    pages: slugs.length,
    pages_fixed: 0,
    echo_pages: 0,
    spelling_pages: 0,
    dash_pages: 0,
    date_pages: 0,
  }
  const occRe = /<!-- BEGIN: hmi-fda-tds-occurrence -->[\s\S]*?<!-- END: hmi-fda-tds-occurrence -->/g
  for (const rec of files) {
    // Keep the compiled occurrence explorer out of the title-mention walk
    // (those files can be tens of megabytes). Still clean food-name echoes,
    // American spelling, and dashes inside it.
    const occChunks = []
    const withoutOcc = rec.raw.replace(occRe, (m) => {
      occChunks.push(
        hyphenateDashes(americanizeGenerated(normalizeFoodEchoes(m))).replace(
          /^#{1,6} .+$/gm,
          (line) => sentenceCaseTitleMentions(line, titles),
        ),
      )
      return `<!--HMI_OCC_${occChunks.length - 1}-->`
    })
    const parts = splitProtected(withoutOcc)
    let next = ""
    let changed = occChunks.some((c, i) => c !== [...rec.raw.matchAll(occRe)][i]?.[0])
    for (const part of parts) {
      if (part.protect) {
        if (part.text.startsWith("---\n")) {
          const rewritten = rewriteFrontmatter(part.text, titles)
          if (rewritten !== part.text) changed = true
          next += rewritten
        } else {
          next += part.text
        }
        continue
      }
      const rewritten = rewriteGeneratedProse(part.text, titles)
      if (rewritten !== part.text) changed = true
      next += rewritten
    }
    next = next.replace(/<!--HMI_OCC_(\d+)-->/g, (_, i) => occChunks[Number(i)])
    if (!changed) continue
    // counts by rough before/after on unprotected text
    const prevOpen = parts.filter((p) => !p.protect).map((p) => p.text).join("")
    const nextOpen = splitProtected(next).filter((p) => !p.protect).map((p) => p.text).join("")
    if (/, (?:oil|juice|as sold|flour or meal|powder or ground|cooked|dried|canned)\b/i.test(prevOpen)
      && !/, (?:oil|juice|as sold|flour or meal|powder or ground|cooked|dried|canned)\b/i.test(nextOpen)
      || prevOpen !== nextOpen) {
      // classify
    }
    if (/aluminium|\bprogramme\b|\blabelled\b|\bfertiliser\b|\banalysed\b/i.test(prevOpen)
      && (prevOpen.match(/aluminium|\bprogramme\b|\blabelled\b|\bfertiliser\b|\banalysed\b/gi) || []).length
        > (nextOpen.match(/aluminium|\bprogramme\b|\blabelled\b|\bfertiliser\b|\banalysed\b/gi) || []).length) {
      summary.spelling_pages++
    }
    if (/[—–]/.test(prevOpen) && !/[—–]/.test(nextOpen)) summary.dash_pages++
    if (/\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}/.test(prevOpen)
      && !/\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}/.test(nextOpen)) {
      summary.date_pages++
    }
    if (/, (?:oil|juice|as sold|flour or meal|powder or ground|cooked|dried)\b/i.test(prevOpen)) summary.echo_pages++
    fs.writeFileSync(rec.file, next)
    summary.pages_fixed++
  }
  console.log(JSON.stringify(summary, null, 2))
}

const isCli = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url
if (isCli) main()
