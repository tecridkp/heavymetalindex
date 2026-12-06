// Shared counting rules for the public homepage corpus counter.
//
// The homepage numbers are unique works, not wiki page counts. A work is
// identified by a normalized DOI, then a PMID, then a normalized title plus
// year. Pages that share one of those keys count once.
//
// "Peer-reviewed sources" is limited to source types that mean a journal
// article or review, after dropping preprints, theses, conference abstracts,
// posters, and retracted items. Peer review is taken from source_type plus
// identifier prefixes, not a live Crossref lookup.
//
// "Government sources" includes government reports, regulations, guidance,
// and agency datasets, including common spelling variants of those types.
// Voluntary NGO standards (Green Seal) and ISO standards are not counted
// as government. Mixed types such as "regulatory" are included only when
// the publication or author names a government or intergovernmental body.

export const PEER_REVIEWED_TYPES = new Set([
  "peer-reviewed",
  "peer-reviewed-review",
  "peer-reviewed review",
  "study",
  "systematic-review",
  "review-chapter",
  "review-article",
  "review",
  "meta-analysis",
  "narrative-review",
  "journal-article",
  "primary-research",
])

// Types that are government documents by name, including spelling drift
// accumulated in source frontmatter.
export const GOVERNMENT_TYPES = new Set([
  "gov-report",
  "government_report",
  "government-report",
  "government report",
  "government_dataset",
  "gov-data",
  "gov-guidance",
  "government_documentation",
  "regulation",
  "government-regulation",
  "government-regulatory",
  "gov-regulation",
  "government-guidance",
  "government guidance",
  "government-standard",
  "government-database",
  "government-policy",
  "agency_database",
])

// Types that are often government documents but sometimes NGO standards,
// ISO norms, or journal articles mis-tagged as regulatory.
export const GOVERNMENT_CANDIDATE_TYPES = new Set([
  "regulatory",
  "regulatory-agency-report",
  "agency-report",
  "regulatory_report",
  "regulatory-report",
  "regulatory-opinion",
  "regulatory_opinion",
  "guidance",
  "regulatory-guideline",
  "regulatory_guideline",
  "regulatory-user-manual",
  "regulatory-factsheet",
  "regulatory-consultation-deck",
  "international-guideline",
  "legal-filing",
  "dataset",
])

const THESIS_TYPES = new Set(["thesis", "academic-thesis", "dissertation"])
const ABSTRACT_TYPES = new Set(["conference-abstract", "conference-poster"])

// DOI prefixes that identify a preprint server, a repository deposit, or an
// open-review platform whose version status is not confirmed here.
const PREPRINT_DOI_PREFIXES = [
  "10.21203", // Research Square
  "10.1101", // bioRxiv or medRxiv
  "10.26434", // ChemRxiv
  "10.48550", // arXiv
  "10.2139", // SSRN
  "10.22541", // Authorea
  "10.20944", // Preprints.org
  "10.32942", // EcoEvoRxiv
  "10.17605/osf", // OSF project or registration
  "10.31219", // OSF preprints
  "10.31234",
  "10.31235",
  "10.5281/zenodo",
  "10.12688", // F1000Research, AAS Open Research, and related platforms
]

const GOVERNMENT_AUTHORITY =
  /\b(?:U\.?S\.?\s+)?Food and Drug Administration\b|\bFDA\b|\bImport Alert\b|\bCloser to Zero\b|\bEnvironmental Protection Agency\b|\bU\.?S\.?\s+EPA\b|\b\w+ EPA\b|\bEPA [A-Z0-9]|\bNational Primary Drinking Water\b|\bUSDA\b|\bU\.?S\.?\s+Department of Agriculture\b|\bCenters for Disease Control\b|\b\bCDC\b|\bATSDR\b|\bAgency for Toxic Substances\b|\bConsumer Product Safety Commission\b|\bCPSC\b|\bNational Toxicology Program\b|\b\bNTP\b|\bNIOSH\b|\bCode of Federal Regulations\b|\b\bCFR\b|\bFederal Register\b|\bEuropean Food Safety Authority\b|\bEFSA\b|\bEuropean Medicines Agency\b|\b\bEMA\b|\bEuropean Chemicals Agency\b|\bECHA\b|\bOfficial Journal of the European Union\b|\bEuropean Commission\b|\bJoint Research Centre\b|\b\bJRC\b|\bDirective \(EU\)\b|\bDirective 20\d{2}\/\d+\b|\bRegulation \(EU\)\b|\bDecision \(EU\)\b|\bDecision 20\d{2}\/\d+\b|\bCommission Decision\b|\bCommission Regulation\b|\bANSES\b|\bFrench Agency for Food\b|\bBfR\b|\bBundesinstitut f|\bFederal Institute for Risk Assessment\b|\bHealth Canada\b|\bFood Standards Australia\b|\bFSANZ\b|\bTherapeutic Goods Administration\b|\bFood Standards Scotland\b|\bFood Standards Agency\b|\bMinistry of Food and Drug Safety\b|\bMFDS\b|\bKATS\b|\bMOTIE Notice\b|\bMinistry of Health\b|\bHealth New Zealand\b|\bDepartment of Ecology\b|\bDepartment of Health\b|\bAttorney General\b|\bPeople of the State of\b|\bIARC Monographs\b|\bInternational Agency for Research on Cancer\b|\bWorld Health Organization\b|\bWHO Guidelines\b|\bWHO\/SDE\b|\bGEMS\/Food\b|\bCodex Alimentarius\b|\b\bFAO\b|\b\bOECD\b|\bJECFA\b|\bJMPR\b|\bCabinet Order\b|\be-Gov\b|\bSurvey of chemical substances in consumer products\b|\bICH Q3D\b|\bICH Harmonised\b|\bNational Toxicology Program\b|\bReport on Carcinogens\b|\bRoC Monograph\b|\bNTP Technical Report\b|\bDanish Veterinary and Food Administration\b|\bDTU National Food Institute\b|\bCouncil of Europe\b|\bEuropean Directorate for the Quality of Medicines\b|\bEDQM\b/i

const GOVERNMENT_CITE_KEY = /^(fda|epa|efsa|who|fao|codex|atsdr|cpsc|ntp|cdc|usda|anses|bfr|fsanz|cfr|eu-|ec[0-9]|jrc|ich|mfds|kats|danishepa|oecd)/i

export function normalizeDoi(value) {
  if (value == null || value === "") return null
  let s = String(value).trim()
  if (!s || /^(null|undefined|none|n\/a|-)$/i.test(s)) return null
  s = s.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
  s = s.replace(/^doi:\s*/i, "")
  s = s.replace(/\s+/g, "")
  s = s.toLowerCase()
  s = s.replace(/[\.,;]+$/, "")
  if (!s || s === "unknown") return null
  return s
}

export function doiIsComplete(doi) {
  if (!doi) return false
  if (doi.length < 10) return false
  if (/[-/]$/.test(doi)) return false
  // A prefix with no suffix, e.g. "10.1016/j"
  if (/^10\.\d{4,}\/j$/i.test(doi)) return false
  return true
}

export function normalizePmid(value) {
  if (value == null || value === "") return null
  const s = String(value).trim()
  const m = s.match(/(\d{4,})/)
  return m ? m[1] : null
}

export function normalizeTitle(value) {
  if (value == null) return null
  let s = String(value).toLowerCase()
  s = s.replace(/["'“”‘’]/g, "")
  s = s.replace(/[\u2013\u2014]/g, " ")
  s = s.replace(/[^a-z0-9]+/g, " ")
  s = s.replace(/\s+/g, " ").trim()
  return s || null
}

export function isPreprintDoi(doi) {
  if (!doi) return false
  return PREPRINT_DOI_PREFIXES.some((prefix) => doi.startsWith(prefix) || doi.includes("zenodo"))
}

export function isPreprintSource(record) {
  const sourceType = String(record.sourceType || "").trim().toLowerCase()
  if (sourceType === "preprint") return true
  if (isPreprintDoi(record.doi)) return true
  return false
}

export function isThesisSource(record) {
  const sourceType = String(record.sourceType || "").trim().toLowerCase()
  if (THESIS_TYPES.has(sourceType)) return true
  const publication = String(record.publication || "")
  if (/\b(ph\.?d\.? thesis|doctoral dissertation|master'?s thesis|\bM\.S\. Thesis\b|\bB\.Sc\b.{0,40}\bproject\b|\bthesis\b|\bdissertation\b)/i.test(publication)) {
    return true
  }
  return false
}

export function isRetracted(record) {
  return record.retracted === true || String(record.retracted || "").toLowerCase() === "true"
}

export function isMisTaggedJournalArticle(record) {
  // A few records carry a government source_type but are ordinary journal
  // articles with a journal DOI and no agency as the issuing body.
  if (isRetracted(record) || isPreprintSource(record) || isThesisSource(record)) return false
  if (!doiIsComplete(record.doi) || isPreprintDoi(record.doi)) return false
  const pub = String(record.publication || "")
  if (!/\b(British Journal|American Journal|European Journal|International Journal|Journal of Nutrition)\b/i.test(pub)) {
    return false
  }
  if (/\bOfficial Journal\b|\bEFSA Journal\b/i.test(pub)) return false
  if (hasGovernmentAuthority(record)) return false
  return true
}

export function isPeerReviewedCandidate(record) {
  if (isRetracted(record)) return false
  if (isPreprintSource(record)) return false
  if (isThesisSource(record)) return false
  const sourceType = String(record.sourceType || "").trim().toLowerCase()
  if (ABSTRACT_TYPES.has(sourceType)) return false
  if (PEER_REVIEWED_TYPES.has(sourceType)) return true
  if (isMisTaggedJournalArticle(record)) return true
  return false
}

export function hasGovernmentAuthority(record) {
  // Use the publication, authors, and title only. A cite_key or filename
  // that mentions an agency (a journal article about a CPSC recall, for
  // example) is not enough to call the work a government source.
  const blob = [
    record.publication,
    Array.isArray(record.authors) ? record.authors.join(" ") : record.authors,
    record.title,
  ]
    .filter(Boolean)
    .join(" \n ")
  if (GOVERNMENT_AUTHORITY.test(blob)) return true
  if (record.citeKey && GOVERNMENT_CITE_KEY.test(String(record.citeKey))) return true
  return false
}

export function isGovernmentSource(record) {
  if (isMisTaggedJournalArticle(record)) return false
  const sourceType = String(record.sourceType || "").trim().toLowerCase()
  if (GOVERNMENT_TYPES.has(sourceType)) return true
  if (GOVERNMENT_CANDIDATE_TYPES.has(sourceType) && hasGovernmentAuthority(record)) return true
  return false
}

export function workKey(record) {
  if (record.doi && doiIsComplete(record.doi)) return { via: "doi", key: record.doi }
  if (record.pmid) return { via: "pmid", key: "pmid:" + record.pmid }
  const title = record.titleNormalized
  if (title && title.length >= 24) {
    const year = record.year != null && String(record.year).trim() ? String(record.year).trim() : ""
    return { via: "title", key: "title:" + title + "|" + year }
  }
  return { via: "page", key: "page:" + (record.citeKey || record.file) }
}

export function uniqueWorks(records) {
  const seen = new Map()
  const unique = []
  const duplicates = []
  for (const record of records) {
    const { via, key } = workKey(record)
    if (via !== "page" && seen.has(key)) {
      duplicates.push({ via, key, keep: seen.get(key), duplicate: record })
      continue
    }
    if (via !== "page") seen.set(key, record)
    unique.push(record)
  }
  return { unique, duplicates }
}

export function recordFromFrontmatter(file, fm) {
  const doi = normalizeDoi(fm.doi) || normalizeDoi(fm.wiki_doi) || normalizeDoi(fm.doi_latest)
  const titleRaw = String(fm.title || "")
  return {
    file,
    citeKey: String(fm.cite_key || file.replace(/\.md$/, "")),
    title: titleRaw,
    titleNormalized: normalizeTitle(titleRaw),
    doi,
    pmid: normalizePmid(fm.pmid),
    sourceType: String(fm.source_type || "").trim().toLowerCase(),
    publication: String(fm.publication || ""),
    year: fm.year,
    authors: Array.isArray(fm.authors) ? fm.authors.map(String) : fm.authors ? [String(fm.authors)] : [],
    evidenceTier: String(fm.evidence_tier || ""),
    retracted: fm.retracted,
    jurisdictions: fm.jurisdictions,
  }
}

export function countCorpusSources(records) {
  const peerRecords = records.filter(isPeerReviewedCandidate)
  const governmentRecords = records.filter(isGovernmentSource)
  const peer = uniqueWorks(peerRecords)
  const government = uniqueWorks(governmentRecords)
  return {
    source_pages_total: records.length,
    source_peer_reviewed_pages: peerRecords.length,
    source_peer_reviewed: peer.unique.length,
    source_peer_reviewed_duplicates: peer.duplicates.length,
    source_government_pages: governmentRecords.length,
    source_government: government.unique.length,
    source_government_duplicates: government.duplicates.length,
    peerDuplicates: peer.duplicates,
    governmentDuplicates: government.duplicates,
    peerUnique: peer.unique,
    governmentUnique: government.unique,
  }
}
