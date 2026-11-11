#!/usr/bin/env node
// Build wiki/publications.md: a plain, no-JS listing of every DOI-registered
// Heavy Metal Index work (minted synthesis reports) plus the mint-eligible
// ingredient profiles, newest first by publication date. Google Scholar's
// inclusion guidelines ask for a browsable publications list with title,
// author, date, a DOI link, and a direct PDF link, and with no login or
// script-only rendering.
//
// Ingredient DOI links appear only when wiki_doi is already on the page, so a
// failed mint cannot leave dead doi.org links on this listing. PDF links are
// always included for the mint-eligible set.

import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { parse } from "./pdf/scholarly-pdf.mjs"

const repoRoot = process.cwd()
const outPath = path.join(repoRoot, "wiki/publications.md")
const slugsPath = path.join(repoRoot, "data/mint/ingredient-mint-prep.passing-slugs.txt")

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

function loadSlugs(file) {
  if (!fs.existsSync(file)) return []
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .map((s) => s.trim().split("/").pop())
    .filter((s) => s && !s.startsWith("#"))
}

function authoredDoi(fm) {
  const raw = String(fm?.wiki_doi ?? "").trim()
  if (!raw || /^(?:null|none|undefined|~)$/i.test(raw)) return ""
  const match = raw.match(/10\.\d{4,9}\/\S+/)
  return match ? match[0].replace(/[.,;]+$/g, "") : ""
}

function isoDate(fm) {
  for (const key of ["established", "updated", "created"]) {
    const raw = String(fm?.[key] ?? "").trim().replace(/^['"]|['"]$/g, "")
    const m = raw.match(/^(\d{4}-\d{2}-\d{2})/)
    if (m) return m[1]
  }
  return ""
}

function prettyDate(iso) {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return iso || ""
  return `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function collectSynthesis() {
  const dir = path.join(repoRoot, "wiki/synthesis")
  const out = []
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".md") || name === "index.md") continue
    const slug = name.replace(/\.md$/, "")
    const { fm } = parse(fs.readFileSync(path.join(dir, name), "utf8"))
    const doi = authoredDoi(fm)
    if (!doi) continue
    out.push({
      kind: "synthesis",
      slug,
      title: String(fm.title || slug).trim(),
      author: "Karen Pendergrass",
      date: isoDate(fm),
      doi,
      url: `/synthesis/${slug}`,
      pdf: `/synthesis/${slug}.pdf`,
    })
  }
  return out
}

function collectIngredients() {
  const out = []
  for (const slug of loadSlugs(slugsPath)) {
    const file = path.join(repoRoot, "wiki/ingredients", `${slug}.md`)
    if (!fs.existsSync(file)) continue
    const { fm } = parse(fs.readFileSync(file, "utf8"))
    out.push({
      kind: "ingredient",
      slug,
      title: String(fm.title || slug).trim(),
      author: "Karen Pendergrass",
      date: isoDate(fm),
      doi: authoredDoi(fm),
      url: `/ingredients/${slug}`,
      pdf: `/ingredients/${slug}.pdf`,
    })
  }
  return out
}

function render(works) {
  const items = [...works].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1
    return a.title.localeCompare(b.title)
  })
  const nSyn = items.filter((w) => w.kind === "synthesis").length
  const nIng = items.filter((w) => w.kind === "ingredient").length
  const nDoi = items.filter((w) => w.doi).length
  const latest = items.reduce((d, w) => (w.date && w.date > d ? w.date : d), "2026-11-11")

  const lis = items
    .map((w) => {
      const doiLink = w.doi
        ? `<a href="https://doi.org/${escapeHtml(w.doi)}">https://doi.org/${escapeHtml(w.doi)}</a>`
        : `<span>DOI pending registration</span>`
      return `  <li>
    <a href="${escapeHtml(w.url)}">${escapeHtml(w.title)}</a>
    <div>${escapeHtml(w.author)}. ${escapeHtml(prettyDate(w.date) || "Date not recorded")}.</div>
    <div>${doiLink} · <a href="${escapeHtml(w.pdf)}">Download PDF</a></div>
  </li>`
    })
    .join("\n")

  return `---
title: Publications
dek: "A plain listing of every DOI-registered Heavy Metal Index work, with a direct PDF link. No login is required."
description: Browse every Heavy Metal Index scholarly publication and mint-eligible ingredient profile, newest first, with title, author, date, DOI, and a direct PDF link.
audience: [researcher, educator, regulator, journalist]
updated: '${latest}'
hero_image: /static/heroes/research-glassware-notebook-sampling-spoon.webp
hero_image_alt: "Unmarked glass laboratory vessels, a closed notebook, sampling spoon and empty specimen dish illustrating publications research context."
---

# Publications

This page lists every scholarly work the Heavy Metal Index has registered with a DOI, plus the mint-eligible ingredient profiles that carry a canonical PDF. Entries are newest first by publication date. Each entry names the title, the author, the date, a DOI link when one has been minted, and a direct link to the PDF. The list is ordinary HTML. It does not require a login, a popup, or JavaScript.

The current list has ${items.length} works: ${nSyn} synthesis reports and ${nIng} ingredient profiles. ${nDoi} of them already carry a minted DOI.

<ol>
${lis}
</ol>
`
}

function main() {
  const works = [...collectSynthesis(), ...collectIngredients()]
  fs.writeFileSync(outPath, render(works))
  const nDoi = works.filter((w) => w.doi).length
  console.log(
    `publications: ${works.length} works (${works.filter((w) => w.kind === "synthesis").length} synthesis, ${works.filter((w) => w.kind === "ingredient").length} ingredients, ${nDoi} with DOI) -> wiki/publications.md`,
  )
}

const isCli = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url
if (isCli) main()
export { collectSynthesis, collectIngredients, render, main }
