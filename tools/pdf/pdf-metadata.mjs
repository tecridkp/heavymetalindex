// pdf-metadata.mjs: stamp DataCite-aligned machine metadata into a finished HMI PDF.
//   PDF Info dictionary: Title, Author, Subject, Keywords, Creator (Producer is kept, so the
//   house react-pdf signature survives).
//   XMP packet (ISO 16684-1) on the document catalog: Dublin Core (dc:title, dc:creator,
//   dc:publisher, dc:rights, dc:identifier, dc:description, dc:subject, dc:language),
//   PRISM (prism:doi, prism:url) and pdfx:doi, the fields Zotero, Mendeley, Google Scholar
//   and LLM crawlers read from a downloaded PDF.
// Runs inside renderScholarlyPdf on the deploy builder, so pdf-lib is a real dependency.
// Saved without object streams so the Info dictionary stays byte-visible.
// Second-brain rule: standards/UNIVERSAL-PDF-DOI-PUBLISHING-STANDARD.md (12 Dec 2026, O1).
import fs from "node:fs"
import { PDFDocument, PDFName } from "pdf-lib"
import { dedashMeta } from "../lib/pdf-identity.mjs"

export const CREATOR_TOOL = "Heavy Metal Index scholarly-pdf"

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
const alt = (v) => '<rdf:Alt><rdf:li xml:lang="x-default">' + esc(v) + "</rdf:li></rdf:Alt>"
const seq = (a) => "<rdf:Seq>" + a.map((v) => "<rdf:li>" + esc(v) + "</rdf:li>").join("") + "</rdf:Seq>"
const bag = (a) => "<rdf:Bag>" + a.map((v) => "<rdf:li>" + esc(v) + "</rdf:li>").join("") + "</rdf:Bag>"

export function buildXmp(m) {
  const doi = m.doi || null
  const lines = [
    '<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>',
    '<x:xmpmeta xmlns:x="adobe:ns:meta/">',
    '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">',
    '<rdf:Description rdf:about=""',
    ' xmlns:dc="http://purl.org/dc/elements/1.1/"',
    ' xmlns:prism="http://prismstandard.org/namespaces/basic/3.0/"',
    ' xmlns:pdfx="http://ns.adobe.com/pdfx/1.3/"',
    ' xmlns:pdf="http://ns.adobe.com/pdf/1.3/"',
    ' xmlns:xmp="http://ns.adobe.com/xap/1.0/"',
    ' xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/">',
    "<dc:format>application/pdf</dc:format>",
    "<dc:title>" + alt(m.title) + "</dc:title>",
    "<dc:creator>" + seq(m.creators) + "</dc:creator>",
    "<dc:publisher>" + bag([m.publisher]) + "</dc:publisher>",
    "<dc:rights>" + alt(m.rights) + "</dc:rights>",
    "<dc:identifier>" + esc(doi ? "doi:" + doi : m.url) + "</dc:identifier>",
    m.description ? "<dc:description>" + alt(m.description) + "</dc:description>" : "",
    m.keywords && m.keywords.length ? "<dc:subject>" + bag(m.keywords) + "</dc:subject>" : "",
    "<dc:language>" + bag([m.language || "en-US"]) + "</dc:language>",
    m.date ? "<dc:date>" + seq([m.date]) + "</dc:date>" : "",
    doi ? "<prism:doi>" + esc(doi) + "</prism:doi>" : "",
    "<prism:url>" + esc(doi ? "https://doi.org/" + doi : m.url) + "</prism:url>",
    doi ? "<pdfx:doi>" + esc(doi) + "</pdfx:doi>" : "",
    m.keywords && m.keywords.length ? "<pdf:Keywords>" + esc(m.keywords.join(", ")) + "</pdf:Keywords>" : "",
    m.producer ? "<pdf:Producer>" + esc(m.producer) + "</pdf:Producer>" : "",
    "<xmp:CreatorTool>" + esc(m.creatorTool || CREATOR_TOOL) + "</xmp:CreatorTool>",
    m.licenseUrl ? "<xmpRights:WebStatement>" + esc(m.licenseUrl) + "</xmpRights:WebStatement>" : "",
    "<xmpRights:Marked>True</xmpRights:Marked>",
    "</rdf:Description>",
    "</rdf:RDF>",
    "</x:xmpmeta>",
    '<?xpacket end="w"?>',
  ]
  return lines.filter(Boolean).join("\n")
}

export function normalizeMeta(m) {
  return {
    ...m,
    title: dedashMeta(m.title),
    author: dedashMeta(m.author),
    subject: dedashMeta(m.subject),
    description: m.description ? dedashMeta(m.description) : null,
    rights: dedashMeta(m.rights),
    creators: (m.creators || []).map(dedashMeta),
    keywords: [...new Set((m.keywords || []).map(dedashMeta).filter(Boolean))],
  }
}

export async function embedPdfMetadata(pdfPath, raw) {
  const m = normalizeMeta(raw)
  const doc = await PDFDocument.load(fs.readFileSync(pdfPath), { updateMetadata: false })
  const producer = doc.getProducer() || "react-pdf"
  doc.setTitle(m.title, { showInWindowTitleBar: true })
  doc.setAuthor(m.author)
  doc.setSubject(m.subject)
  doc.setKeywords([m.keywords.join(", ")])
  doc.setCreator(m.creatorTool || CREATOR_TOOL)
  doc.setProducer(producer)
  doc.setLanguage(m.language || "en-US")
  const xml = buildXmp({ ...m, producer })
  const stream = doc.context.stream(new TextEncoder().encode(xml), { Type: "Metadata", Subtype: "XML" })
  doc.catalog.set(PDFName.of("Metadata"), doc.context.register(stream))
  fs.writeFileSync(pdfPath, await doc.save({ useObjectStreams: false, updateFieldAppearances: false }))
  return m
}

// Build the metadata record for one rendered HMI PDF from its identity and render model.
export function hmiPdfMeta(id, model) {
  const licence = String((model && model.footerLicence) || "CC BY 4.0")
  const ccby = /CC BY 4\.0/i.test(licence)
  const subjectBits = [
    "Heavy Metal Index " + id.kind.toLowerCase(),
    id.pathSeg === "synthesis" ? null : id.title.replace(/^Heavy Metal Index /, "").replace(new RegExp(" " + id.kind + ".*$"), ""),
    id.doi ? "DOI " + id.doi : null,
    "Publisher: " + id.publisher,
  ].filter(Boolean)
  const desc = String((model && model.abstract) || "").replace(/\s+/g, " ").trim()
  return {
    title: id.title,
    author: id.author,
    creators: id.creators,
    publisher: id.publisher,
    subject: subjectBits.join(". ") + ".",
    description: desc ? (desc.length > 600 ? desc.slice(0, 597).replace(/\s+\S*$/, "") + "..." : desc) : null,
    keywords: [...new Set(["Heavy Metal Index", "Institute of Contaminant Standards", ...(id.pathSeg === "synthesis" ? [] : [subjectBits[1]]), id.kind.toLowerCase(), ...((model && model.keywords) || [])].filter(Boolean))],
    rights: (model && model.licenceStatement) || licence,
    licenseUrl: ccby ? "https://creativecommons.org/licenses/by/4.0/" : null,
    doi: id.doi,
    url: id.url,
    date: (model && (model.revision || model.firstPublished)) || null,
    language: "en-US",
    creatorTool: CREATOR_TOOL,
  }
}
