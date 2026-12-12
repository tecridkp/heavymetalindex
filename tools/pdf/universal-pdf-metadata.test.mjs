// Universal PDF + DOI publishing guard for the Heavy Metal Index (12 Dec 2026, second brain
// standards/UNIVERSAL-PDF-DOI-PUBLISHING-STANDARD.md, O1). Fails the moment ANY HMI scholarly PDF
// loses its XMP/PRISM DOI metadata, its descriptive download filename, or its cite-as header.
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { execFileSync } from "node:child_process"
import { hmiIdentity, hmiDownloadFilename, hmiDocTitle, subjectName, BRAND } from "../lib/pdf-identity.mjs"
import { buildXmp, normalizeMeta } from "./pdf-metadata.mjs"
import { buildRules, isGenerated, diffRules } from "../build-pdf-headers.mjs"
import { eligiblePdfPages } from "./pdf-catalog.mjs"
import { parse, renderScholarlyPdf, stripCompiledOccurrence } from "./scholarly-pdf.mjs"

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const ORCID = "https://orcid.org/0000-0002-2348-7259"

test("descriptive download filenames are strict ASCII and match the house pattern", () => {
  assert.equal(hmiDownloadFilename({ title: "Olive Oil", established: "2026-10-01" }, "ingredients", "olive-oil"), "Heavy-Metal-Index-Olive-Oil-Evidence-Review-2026.pdf")
  assert.equal(hmiDownloadFilename({ title: "Arsenic, Inorganic", updated: "2026-11-02" }, "metals", "arsenic-inorganic"), "Heavy-Metal-Index-Arsenic-Inorganic-Reference-Review-2026.pdf")
  assert.equal(hmiDownloadFilename({ title: "x", established: "2026-01-01" }, "synthesis", "us-chocolate-lead-temporal-decline"), "Heavy-Metal-Index-US-Chocolate-Lead-Temporal-Decline-Synthesis-Report-2026.pdf")
  assert.equal(subjectName({ title: "Caf\u00e9 au lait \u2014 notes" }, "ingredients", "x"), "Caf\u00e9 Au Lait Notes")
  assert.match(hmiDownloadFilename({ title: "Caf\u00e9 au lait \u2014 notes" }, "ingredients", "x"), /^[A-Za-z0-9._-]+$/)
  assert.equal(hmiDocTitle({ title: "Olive Oil", established: "2026-10-01" }, "ingredients", "olive-oil"), BRAND + " Olive Oil Evidence Review 2026")
  const id = hmiIdentity({ title: "Olive Oil" }, "ingredients", "olive-oil")
  assert.equal(id.doi, "10.83376/hmi.ingredient.olive-oil")
  assert.deepEqual(id.creators, ["Institute of Contaminant Standards", "Karen Pendergrass"])
})

test("XMP packet carries Dublin Core + PRISM DOI and no em or en dashes", () => {
  const m = normalizeMeta({ title: "A \u2014 B", author: "Institute of Contaminant Standards; Karen Pendergrass", creators: ["Institute of Contaminant Standards", "Karen Pendergrass"], publisher: "Institute of Contaminant Standards", subject: "S", rights: "R", keywords: ["k"], doi: "10.83376/x", url: "https://heavymetalindex.com/ingredients/x" })
  const x = buildXmp(m)
  for (const tag of ["dc:title", "dc:creator", "dc:publisher", "dc:rights", "dc:identifier", "prism:doi", "pdfx:doi"]) assert.ok(x.includes("<" + tag + ">"), tag)
  assert.ok(x.includes("<dc:identifier>doi:10.83376/x</dc:identifier>"))
  assert.ok(x.startsWith("<?xpacket begin=") && x.trim().endsWith('<?xpacket end="w"?>'))
  assert.ok(!/[\u2013\u2014]/.test(x))
})

test("a rendered HMI ingredient PDF carries PDF Info, XMP prism:doi and the linked ORCID iD", async () => {
  const md = fs.readFileSync(path.join(REPO, "wiki/ingredients/olive-oil.md"), "utf8")
  const { fm, body } = parse(md)
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "hmi-pdf-")), "olive-oil.pdf")
  await renderScholarlyPdf({ fm, body: stripCompiledOccurrence(body), outPath: out, cfg: { pathSeg: "ingredients", masthead: "Heavy Metal Index  ·  Ingredient profile", slug: "olive-oil" } })
  const bytes = fs.readFileSync(out).toString("latin1")
  assert.ok(bytes.includes("<x:xmpmeta"), "XMP packet")
  assert.ok(bytes.includes("<prism:doi>10.83376/hmi.ingredient.olive-oil</prism:doi>"), "prism:doi")
  assert.ok(bytes.includes("<dc:identifier>doi:10.83376/hmi.ingredient.olive-oil</dc:identifier>"), "dc:identifier")
  assert.ok(bytes.includes('<dc:title><rdf:Alt><rdf:li xml:lang="x-default">Heavy Metal Index Olive Oil Evidence Review'), "branded dc:title")
  assert.ok(bytes.includes("/URI (" + ORCID + ")"), "ORCID iD link")
  assert.ok(bytes.includes("<pdf:Producer>react-pdf</pdf:Producer>"), "react-pdf Producer kept")
  let info = ""
  try { info = execFileSync("pdfinfo", [out], { encoding: "utf8" }) } catch { return } // poppler optional
  assert.match(info, /Title:\s+Heavy Metal Index Olive Oil Evidence Review/)
  assert.match(info, /Author:\s+Institute of Contaminant Standards; Karen Pendergrass/)
  assert.match(info, /Subject:\s+.*DOI 10\.83376\/hmi\.ingredient\.olive-oil/)
})

test("vercel.json serves EVERY HMI PDF with a descriptive filename and RFC 8574 cite-as", () => {
  const v = JSON.parse(fs.readFileSync(path.join(REPO, "vercel.json"), "utf8"))
  const committed = v.headers.filter(isGenerated)
  const want = buildRules(REPO)
  assert.equal(diffRules(committed, want), -1, "run node tools/build-pdf-headers.mjs and commit vercel.json")
  const pages = [...eligiblePdfPages(REPO)]
  assert.equal(committed.length, pages.length)
  assert.ok(pages.filter((p) => p.cfg.pathSeg === "ingredients").length >= 100, "expected the full ingredient PDF set")
  const routes = (v.headers || []).length + (v.redirects || []).length + (v.rewrites || []).length
  assert.ok(routes < 1800, "Vercel route budget: " + routes)
  for (const r of committed) {
    const cd = r.headers.find((h) => h.key === "Content-Disposition")
    assert.match(cd.value, /^inline; filename="Heavy-Metal-Index-[A-Za-z0-9._-]+\.pdf"$/)
    assert.ok(!/[\u2013\u2014]/.test(JSON.stringify(r)))
  }
  const olive = committed.find((r) => r.source === "/ingredients/olive-oil.pdf")
  assert.deepEqual(olive.headers.find((h) => h.key === "Link"), { key: "Link", value: '<https://doi.org/10.83376/hmi.ingredient.olive-oil>; rel="cite-as"' })
  for (const p of pages) {
    const id = hmiIdentity(p.fm, p.cfg.pathSeg, p.slug)
    const r = committed.find((x) => x.source === id.pdfPath)
    const link = r.headers.find((h) => h.key === "Link")
    if (id.doi) assert.equal(link.value, "<https://doi.org/" + id.doi + '>; rel="cite-as"')
    else assert.equal(link, undefined)
  }
})
