import test from "node:test"
import assert from "node:assert/strict"
import {
  normalizeDoi,
  normalizePmid,
  normalizeTitle,
  doiIsComplete,
  isPreprintDoi,
  isPreprintSource,
  isThesisSource,
  isPeerReviewedCandidate,
  isGovernmentSource,
  isMisTaggedJournalArticle,
  uniqueWorks,
  countCorpusSources,
  recordFromFrontmatter,
} from "./lib/count-corpus-sources.mjs"

test("normalizeDoi strips URLs, prefixes, case, and trailing punctuation", () => {
  assert.equal(normalizeDoi("https://doi.org/10.1038/s41598-025-31386-3"), "10.1038/s41598-025-31386-3")
  assert.equal(normalizeDoi("DOI: 10.1038/ABC"), "10.1038/abc")
  assert.equal(normalizeDoi("10.1038/abc."), "10.1038/abc")
  assert.equal(normalizeDoi("null"), null)
  assert.equal(normalizeDoi(""), null)
})

test("incomplete DOIs are not used as identity keys", () => {
  assert.equal(doiIsComplete("10.1007/s11356-024-"), false)
  assert.equal(doiIsComplete("10.1016/j"), false)
  assert.equal(doiIsComplete("10.1038/s41598-025-31386-3"), true)
})

test("preprint DOI prefixes are detected, journal DOIs are not", () => {
  assert.equal(isPreprintDoi("10.21203/rs.3.rs-1190413/v1"), true)
  assert.equal(isPreprintDoi("10.1101/2024.02.13.580087"), true)
  assert.equal(isPreprintDoi("10.5281/zenodo.8136836"), true)
  assert.equal(isPreprintDoi("10.17605/osf.io/fqzta"), true)
  assert.equal(isPreprintDoi("10.12688/f1000research.74484.1"), true)
  assert.equal(isPreprintDoi("10.1007/s11356-022-19362-0"), false)
})

test("a journal DOI stays peer-reviewed even if the local file note mentions a preprint", () => {
  const record = recordFromFrontmatter("gul2022.md", {
    cite_key: "gul2022-karachi-plastic-toys-metals",
    title: "Contamination by Hazardous Elements in Low-Priced Children's Plastic Toys",
    doi: "10.1007/s11356-022-19362-0",
    source_type: "peer-reviewed",
    publication: "Environmental Science and Pollution Research; local raw file is the Research Square version 1 preprint",
    year: 2022,
    authors: ["Gul"],
  })
  assert.equal(isPreprintSource(record), false)
  assert.equal(isPeerReviewedCandidate(record), true)
})

test("Research Square, Zenodo, bioRxiv, and thesis records are not peer-reviewed", () => {
  const rs = recordFromFrontmatter("rs.md", {
    title: "A preprint title that is long enough",
    doi: "10.21203/rs.3.rs-1/v1",
    source_type: "peer-reviewed",
    publication: "Peer-reviewed article",
    year: 2024,
  })
  const thesis = recordFromFrontmatter("thesis.md", {
    title: "Determination and Risk Analysis of Heavy Metals in Different Fruits",
    source_type: "peer-reviewed",
    publication: "M.S. Thesis, Sher-e-Bangla Agricultural University, Dhaka",
    year: 2020,
  })
  const retracted = recordFromFrontmatter("retracted.md", {
    title: "Trace metal contents of children cosmetics",
    doi: "10.1007/s11082-023-06166-w",
    source_type: "peer-reviewed",
    publication: "Optical and Quantum Electronics",
    year: 2024,
    retracted: true,
  })
  assert.equal(isPeerReviewedCandidate(rs), false)
  assert.equal(isThesisSource(thesis), true)
  assert.equal(isPeerReviewedCandidate(thesis), false)
  assert.equal(isPeerReviewedCandidate(retracted), false)
})

test("uniqueWorks dedupes by DOI, then PMID, then title and year", () => {
  const a = recordFromFrontmatter("a.md", {
    title: "Occurrence of Heavy Metal in Green Coconut Water",
    doi: "10.33846/hd10102",
    source_type: "peer-reviewed",
    year: 2024,
  })
  const b = recordFromFrontmatter("b.md", {
    title: "Occurrence of Heavy Metal in Green Coconut Water",
    doi: "10.33846/HD10102",
    source_type: "peer-reviewed",
    year: 2024,
  })
  const c = recordFromFrontmatter("c.md", {
    title: "A completely different paper about corn metals in Nigeria",
    pmid: "12345678",
    source_type: "peer-reviewed",
    year: 2020,
  })
  const d = recordFromFrontmatter("d.md", {
    title: "A completely different paper about corn metals in Nigeria",
    pmid: "12345678",
    source_type: "peer-reviewed",
    year: 2020,
  })
  const { unique, duplicates } = uniqueWorks([a, b, c, d].filter(isPeerReviewedCandidate))
  assert.equal(unique.length, 2)
  assert.equal(duplicates.length, 2)
  assert.equal(duplicates[0].via, "doi")
  assert.equal(duplicates[1].via, "pmid")
})

test("FDA guidance counts as government; Green Seal and ISO do not", () => {
  const fda = recordFromFrontmatter("fda.md", {
    title: "Action Levels for Lead in Processed Food Intended for Babies and Young Children: Guidance for Industry",
    source_type: "guidance",
    publication: "FDA guidance document",
    year: 2025,
    authors: ["U.S. Food and Drug Administration"],
    cite_key: "fda2025-lead-action-levels-baby-food",
  })
  const greenseal = recordFromFrontmatter("gs.md", {
    title: "GS-8: Green Seal Standard for Cleaning Products for Household Use, Edition 5.7, June 23, 2022",
    source_type: "regulatory-standard",
    publication: "Green Seal, Inc. voluntary environmental certification standard",
    year: 2022,
    cite_key: "greenseal2022-gs8-household-cleaners",
  })
  const iso = recordFromFrontmatter("iso.md", {
    title: "ISO 8124-3:2020 Safety of toys Part 3: Migration of certain elements",
    source_type: "regulatory",
    publication: "International Organization for Standardization, Geneva, Switzerland; ISO 8124-3:2020(E)",
    year: 2020,
    cite_key: "iso2020-8124-3-toy-migration-elements",
  })
  const pediatrics = recordFromFrontmatter("ped.md", {
    title: "Recently Recalled Children's Products Due to Lead Hazards",
    source_type: "regulatory",
    publication: "Pediatrics",
    year: 2024,
    cite_key: "allwood2024-cpsc-childrens-product-lead-recalls",
  })
  // The cite_key mentions CPSC because the paper is about a recall, not
  // because the work is a CPSC document.
  const hbbf = recordFromFrontmatter("hbbf.md", {
    title: "Effects of Inorganic Arsenic in Infant Rice Cereal on Children's Neurodevelopment",
    source_type: "agency-report",
    publication: "Abt Associates report prepared for Healthy Babies Bright Futures",
    year: 2017,
    cite_key: "chiger2017-iAs-rice-cereal-neurodevelopment-hbbf",
  })
  const regulation = recordFromFrontmatter("govreg.md", {
    title: "A government regulation page",
    source_type: "government-regulation",
    publication: "Official Journal",
    year: 2024,
    cite_key: "eu-2020-2184-drinking-water-directive",
  })
  assert.equal(isGovernmentSource(fda), true)
  assert.equal(isGovernmentSource(greenseal), false)
  assert.equal(isGovernmentSource(iso), false)
  assert.equal(isGovernmentSource(pediatrics), false)
  assert.equal(isGovernmentSource(hbbf), false)
  assert.equal(isGovernmentSource(regulation), true)
})

test("WHO GEMS dataset and typo government aliases count as government", () => {
  const gems = recordFromFrontmatter("gems.md", {
    title: "GEMS/Food Contaminants database heavy-metal exports",
    source_type: "dataset",
    publication: "GEMS/Food Contamination Monitoring and Assessment Programme",
    year: 2024,
    cite_key: "who-gemsfood-heavy-metal-contaminants",
  })
  const spaced = recordFromFrontmatter("spaced.md", {
    title: "A government report with a spaced type",
    source_type: "government report",
    publication: "U.S. Food and Drug Administration",
    year: 2020,
    cite_key: "fda2020-example-report",
  })
  assert.equal(isGovernmentSource(gems), true)
  assert.equal(isGovernmentSource(spaced), true)
})

test("countCorpusSources reports unique works, not page counts", () => {
  const records = [
    recordFromFrontmatter("a.md", { title: "Paper A about cadmium in rice from China", doi: "10.1000/aaa", source_type: "peer-reviewed", year: 2021 }),
    recordFromFrontmatter("a-dupe.md", { title: "Paper A about cadmium in rice from China", doi: "10.1000/AAA", source_type: "peer-reviewed", year: 2021 }),
    recordFromFrontmatter("pre.md", { title: "A Research Square preprint about metals", doi: "10.21203/rs.3.rs-9/v1", source_type: "peer-reviewed", year: 2024 }),
    recordFromFrontmatter("gov.md", { title: "FDA guidance on lead", source_type: "gov-guidance", publication: "FDA", year: 2023, cite_key: "fda2023-lead" }),
  ]
  const counts = countCorpusSources(records)
  assert.equal(counts.source_pages_total, 4)
  assert.equal(counts.source_peer_reviewed_pages, 2)
  assert.equal(counts.source_peer_reviewed, 1)
  assert.equal(counts.source_government, 1)
})

test("Danish and Council of Europe technical reports count as government", () => {
  const dtu = recordFromFrontmatter("dtu.md", {
    title: "Suggestive maximum limits for lead and cadmium in food contact materials",
    source_type: "regulatory_report",
    publication: "DTU National Food Institute memo no. 24/1014518 for the Danish Veterinary and Food Administration",
    year: 2024,
    authors: ["DTU National Food Institute"],
    cite_key: "dtu2024-food-contact-pb-cd-limits",
  })
  const edqm = recordFromFrontmatter("edqm.md", {
    title: "Metals and alloys used in food contact materials and articles: a technical guide for manufacturers and regulators, 2nd edition",
    source_type: "regulatory_report",
    publication: "Council of Europe / EDQM, European Committee for Food Contact Materials and Articles (CD-P-MCA)",
    year: 2024,
    authors: ["European Directorate for the Quality of Medicines & HealthCare"],
    cite_key: "edqm2024-metals-alloys-food-contact-guide",
  })
  assert.equal(isGovernmentSource(dtu), true)
  assert.equal(isGovernmentSource(edqm), true)
})

test("a journal article mis-tagged as a government report counts as peer-reviewed, not government", () => {
  const thorn = recordFromFrontmatter("thorn.md", {
    title: "Trace nutrients. Selenium in British food",
    doi: "10.1079/bjn19780049",
    source_type: "government-report",
    publication: "British Journal of Nutrition 39: 391-396",
    year: 1978,
    authors: ["Thorn J", "Robertson J", "Buss DH", "Bunton NG"],
    cite_key: "thorn1978-british-food-selenium",
  })
  assert.equal(isMisTaggedJournalArticle(thorn), true)
  assert.equal(isPeerReviewedCandidate(thorn), true)
  assert.equal(isGovernmentSource(thorn), false)
})
