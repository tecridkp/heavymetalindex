// pdf-identity.mjs: ONE source of truth for how every Heavy Metal Index PDF names itself
// to machines (PDF Info, XMP, HTTP Content-Disposition, FAIR Signposting cite-as). Shared by
// tools/pdf/scholarly-pdf.mjs (embeds metadata in every rendered PDF) and
// tools/build-pdf-headers.mjs (writes the per-PDF headers into vercel.json), so the downloaded
// filename, the PDF Title and the DataCite record never drift apart.
// Second-brain rule: standards/UNIVERSAL-PDF-DOI-PUBLISHING-STANDARD.md (12 Dec 2026, O1).
import { generateSuffix } from "./doi-suffix.mjs"

export const BRAND = "Heavy Metal Index"
export const PUBLISHER = "Institute of Contaminant Standards"
export const PUBLISHER_ROR = "https://ror.org/01cprbe67"
export const EDITOR = "Karen Pendergrass"
export const EDITOR_ORCID = "https://orcid.org/0000-0002-2348-7259"
export const DOI_PREFIX = "10.83376"
export const BASE = "https://heavymetalindex.com"

// Document kind per PDF family (the word that follows the subject in titles and filenames).
export const KIND = {
  ingredients: "Evidence Review",
  metals: "Reference Review",
  synthesis: "Synthesis Report",
}
const WORKING_PAPER = "Working Paper"

// House style: no em or en dashes in any machine-readable field.
export function dedashMeta(t) {
  return String(t ?? "")
    .replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, "$1 to $2")
    .replace(/\s*[\u2013\u2014]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim()
}

const nn = (v) => {
  const s = String(v ?? "").replace(/^["']|["']$/g, "").trim()
  return s && s.toLowerCase() !== "null" ? s : null
}

// The DOI the PDF prints: an authored wiki_doi wins; ingredient profiles otherwise use the
// collision-free minted suffix hmi.ingredient.<slug>. Other families carry no DOI unless authored.
export function hmiDoiFor(fm, pathSeg, slug) {
  const authored = nn(fm && fm.wiki_doi)
  if (authored) return authored
  return pathSeg === "ingredients" ? DOI_PREFIX + "/" + generateSuffix("ingredients/" + slug) : null
}

// Same year the "Cite as" line prints (first published, else last updated).
export function hmiYear(fm) {
  const y = String((fm && (fm.established || fm.updated)) || "").slice(0, 4)
  return /^\d{4}$/.test(y) ? y : null
}

export function kindOf(pathSeg, fm) {
  if (fm && fm.article_type === "systems-architecture-working-paper") return WORKING_PAPER
  return KIND[pathSeg] || "Report"
}

const ACRONYM = { us: "US", eu: "EU", uk: "UK", mehg: "MeHg", cd: "Cd", as: "As", hg: "Hg", se: "Se", pb: "Pb", ni: "Ni" }
const SMALL = /^(and|or|of|for|the|in|on|with|to|a|an|vs|at|by)$/

function titleCase(words) {
  return words
    .map((w, i) => {
      const lw = w.toLowerCase()
      if (ACRONYM[lw]) return ACRONYM[lw]
      if (i > 0 && SMALL.test(lw)) return lw
      return /^[a-z]/.test(w) ? w[0].toUpperCase() + w.slice(1) : w
    })
    .join(" ")
}

// Short subject name: "Olive Oil", "Arsenic Inorganic", "Bivalve Cadmium Amplification".
// Synthesis titles are full-sentence claims, so their short name comes from the slug.
export function subjectName(fm, pathSeg, slug) {
  if (pathSeg === "synthesis") return titleCase(String(slug).split("-").filter(Boolean))
  let t = dedashMeta(String((fm && fm.title) || slug).replace(/&amp;/g, "&"))
  t = t.replace(/\s*\([^)]*\)/g, "").replace(/,/g, " ").replace(/\s+/g, " ").trim()
  return titleCase(t.split(" ").filter(Boolean))
}

// Human title for PDF Info /Title and dc:title.
//   ingredients/metals: "Heavy Metal Index Olive Oil Evidence Review 2026"
//   synthesis:          "Heavy Metal Index Synthesis Report 2026: <full article title>"
export function hmiDocTitle(fm, pathSeg, slug) {
  const year = hmiYear(fm)
  const kind = kindOf(pathSeg, fm)
  if (pathSeg === "synthesis") {
    return dedashMeta(BRAND + " " + kind + (year ? " " + year : "") + ": " + String((fm && fm.title) || slug))
  }
  return dedashMeta(BRAND + " " + subjectName(fm, pathSeg, slug) + " " + kind + (year ? " " + year : ""))
}

// Strict ASCII [A-Za-z0-9._-] download filename, capped so no browser truncates it.
export function asciiFilename(parts, max = 160) {
  let s = parts
    .filter(Boolean)
    .join(" ")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
  if (s.length > max) s = s.slice(0, max).replace(/-[^-]*$/, "")
  return s + ".pdf"
}

// Heavy-Metal-Index-Olive-Oil-Evidence-Review-2026.pdf
export function hmiDownloadFilename(fm, pathSeg, slug) {
  return asciiFilename([BRAND, subjectName(fm, pathSeg, slug), kindOf(pathSeg, fm), hmiYear(fm)])
}

// DataCite alignment: ingredient profiles are institutional compilations (Creator = ICS,
// Editor = Karen Pendergrass); authored synthesis, metal reviews and working papers lead
// with Karen Pendergrass and carry the Institute as affiliation.
export function hmiCreators(pathSeg) {
  return pathSeg === "ingredients" ? [PUBLISHER, EDITOR] : [EDITOR, PUBLISHER]
}

export function hmiIdentity(fm, pathSeg, slug) {
  const doi = hmiDoiFor(fm, pathSeg, slug)
  const creators = hmiCreators(pathSeg)
  return {
    slug,
    pathSeg,
    doi,
    year: hmiYear(fm),
    kind: kindOf(pathSeg, fm),
    title: hmiDocTitle(fm, pathSeg, slug),
    filename: hmiDownloadFilename(fm, pathSeg, slug),
    url: BASE + "/" + pathSeg + "/" + slug,
    pdfPath: "/" + pathSeg + "/" + slug + ".pdf",
    creators,
    author: creators.join("; "),
    publisher: PUBLISHER,
  }
}
