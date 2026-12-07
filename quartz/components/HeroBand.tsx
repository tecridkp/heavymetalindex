import { ApprovedRiceHero } from "./approvedRiceChrome"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { FullSlug, SimpleSlug, resolveRelative, simplifySlug } from "../util/path"
import style from "./styles/heroBand.scss"
import { hasScholarlyPdf } from "./scholarlyPdf"
import { KAREN, AuthorPortrait, AuthorProfileHero, OrcidIdIcon } from "./authorIdentity"
import { foodHeading } from "../util/foodSearchTitle"
import { citedEvidenceSnapshot } from "../util/citedEvidenceSnapshot"
import { plainMetalText } from "../../tools/lib/metal-names.mjs"
import { heroImageObject, heroImageRecord, pageHeroImage } from "../../tools/lib/hero-images.mjs"
import { sectionHero } from "../util/sectionHero"

// Three-panel masthead adapted from Microbiome Medicine's ArticleView.tsx
// and research-hero styles. HMI keeps its own typography, metadata and actions.
// renderPage.tsx lifts this outside #quartz-root to span the viewport.

// CHROME-SPEC §3, the screen map. TWO defects live on the site come from this
// table not existing:
//
//   1. `/metals` renders `Index / Metals / Metals`. The breadcrumb is
//      `Index / <section> / <leaf>` where the LEAF IS THE PAGE, not the section.
//      On an index page the leaf is the collection's own name for itself —
//      `All metals` — never a repeat of the crumb.
//
//   2. `/metals` wears `METAL PROFILE`, which is the badge for a page about ONE
//      metal. The badge is a function of SCREEN TYPE, not page kind: it says
//      what kind of DOCUMENT you are reading. A registry of metal pages is not
//      a metal. `/metals` is `REFERENCE LAYER`.
//
// The general rule, which is what prevents the four siblings of defect 2:
// **an index or directory page never wears the badge of the thing it indexes.**
//
// Labels are rendered as written; heroBand.scss uppercases them.
type Screen = { crumb: string; leaf?: string; badge: string }

// Detail screens — one page about one thing. §3 rows 7-14.
const DETAIL: Record<string, Screen> = {
  metals: { crumb: "Metals", badge: "Metal" },
  ingredients: { crumb: "Ingredients", badge: "Ingredient" },
  products: { crumb: "Products", badge: "Product-category" },
  regulations: { crumb: "Regulations", badge: "Regulation" },
  sources: { crumb: "Sources", badge: "Source" },
  // §3 puts findings under Evidence, not under their own directory name: a
  // reader arriving at a finding came through Evidence.
  synthesis: { crumb: "Evidence", badge: "Synthesis" },
  // Sections the repo has and v3's fifteen screens do not cover. Same rule
  // applied rather than left to fall through to a section label.
  regulators: { crumb: "Regulators", badge: "Regulatory body" },
  testing: { crumb: "Testing", badge: "Testing method" },
  mitigation: { crumb: "Mitigation", badge: "Mitigation" },
  "supply-chain": { crumb: "Supply chain", badge: "Supply chain" },
  microbiome: { crumb: "Microbiome", badge: "Microbiome" },
  corpus: { crumb: "Corpus", badge: "Corpus view" },
  audits: { crumb: "Evidence", badge: "Audit" },
  methodology: { crumb: "Evidence", badge: "Method" },
}

// Index screens — a page ABOUT a collection. §3 rows 3, 4, 5, 13.
const INDEX: Record<string, Screen> = {
  metals: { crumb: "Metals", leaf: "All metals", badge: "Reference layer" },
  products: { crumb: "Products", leaf: "All categories", badge: "Catalogue" },
  regulations: {
    crumb: "Regulations",
    leaf: "All instruments",
    badge: "Register",
  },
  synthesis: { crumb: "Evidence", leaf: "All findings", badge: "Directory" },
  // Not among v3's fifteen, but they are indexes, so the rule applies.
  ingredients: {
    crumb: "Ingredients",
    leaf: "All ingredients",
    badge: "Directory",
  },
  sources: { crumb: "Sources", leaf: "All sources", badge: "Directory" },
  regulators: { crumb: "Regulators", leaf: "All bodies", badge: "Directory" },
  testing: { crumb: "Testing", leaf: "All methods", badge: "Directory" },
  mitigation: {
    crumb: "Mitigation",
    leaf: "All strategies",
    badge: "Directory",
  },
  "supply-chain": {
    crumb: "Supply chain",
    leaf: "All pathways",
    badge: "Directory",
  },
  microbiome: { crumb: "Microbiome", leaf: "All pages", badge: "Directory" },
  corpus: { crumb: "Corpus", leaf: "All views", badge: "Directory" },
  audits: { crumb: "Evidence", leaf: "All audits", badge: "Directory" },
  methodology: { crumb: "Evidence", leaf: "All methods", badge: "Directory" },
}

// §3 row 7. `<section>/categories/<x>` is a level ABOVE the individual pages and
// below the section index, in products, ingredients and sources alike.
const CATEGORY_BADGE = "Category"

function screenFor(parts: string[]): Screen {
  const section = parts[0]
  const isIndex = parts[parts.length - 1] === "index"
  const inCategories = parts.length >= 3 && parts[1] === "categories"

  if (inCategories && !isIndex) {
    return { crumb: DETAIL[section]?.crumb ?? section, badge: CATEGORY_BADGE }
  }
  if (inCategories && isIndex) {
    return {
      crumb: DETAIL[section]?.crumb ?? section,
      leaf: "All categories",
      badge: "Directory",
    }
  }
  if (isIndex) {
    return (
      INDEX[section] ?? {
        crumb: DETAIL[section]?.crumb ?? section,
        leaf: "All pages",
        badge: "Directory",
      }
    )
  }
  return DETAIL[section] ?? { crumb: section, badge: "" }
}

type Row = { k: string; v: string; href?: string }

// Only statuses that describe the instrument belong in the hero. Other status
// values in the corpus describe the record, coverage, or a mix of instruments.
const regulatoryStatuses = new Map([
  ["active", "Active"],
  ["adopted-not-effective", "Adopted, pending effect"],
  ["consultation", "Consultation"],
  ["draft-guidance", "Draft guidance"],
  ["draft-not-for-implementation", "Draft, not for implementation"],
  ["enforced", "Enforced"],
  ["final guidance action level", "Final guidance"],
  ["finalized", "Finalized"],
  ["finalized-2025", "Finalized in 2025"],
  ["historical-as-described-in-source", "Historical"],
  // The register also uses these codes for scientific reference values.
  ["in-force", "Current"],
  ["in-force-no-threshold", "Current"],
  ["superseded", "Superseded"],
  ["withdrawn", "Withdrawn"],
])

function regulatorySnapshotRows(fm: Record<string, unknown>): Row[] {
  const text = (value: unknown) => typeof value === "string" ? value.trim() : ""
  const labels = (value: unknown) => (Array.isArray(value) ? value : [value]).map(text).filter(Boolean)
  const jurisdictions = labels(fm.jurisdictions)
  const status = text(fm.status_label) || regulatoryStatuses.get(text(fm.status).toLowerCase())
  return [
    { k: "Jurisdiction", v: [...new Set(jurisdictions.length ? jurisdictions : labels(fm.jurisdiction))].join(", ") },
    { k: "Authority", v: labels(fm.agency).join(", ") || labels(fm.authority).join(", ") },
    { k: "Status", v: status ?? "" },
  ].filter((row) => row.v)
}

// Other snapshots can use frontmatter rows, source metadata, or corpus counts.
function snapshotRows(
  fm: Record<string, unknown>,
  section: string,
  citedBy: number,
  isIndex: boolean,
): Row[] {
  const declared = fm.snapshot
  if (Array.isArray(declared)) {
    return declared
      .map((r) => {
        const row = r as Record<string, unknown>
        const k = typeof row.k === "string" ? row.k : typeof row.label === "string" ? row.label : ""
        const v = row.v ?? row.value
        return k && v !== undefined && v !== null ? { k, v: String(v) } : null
      })
      .filter((r): r is Row => r !== null)
  }

  const rows: Row[] = []
  const num = (x: unknown) =>
    typeof x === "number" || typeof x === "string" ? String(x) : undefined
  const str = (x: unknown) => (typeof x === "string" && x.trim() ? x.trim() : undefined)
  const cited = (label: string): Row | null =>
    citedBy > 0 ? { k: label, v: `${citedBy} page${citedBy === 1 ? "" : "s"}` } : null

  // A SOURCE record: its footprint (cited-by), what it measured, its grade, its
  // year. All real frontmatter or the link graph; none invented.
  if (!isIndex && section === "sources") {
    const metals = Array.isArray(fm.metals) ? fm.metals.filter(Boolean).length : 0
    return [
      cited("Cited by"),
      metals ? { k: "Metals measured", v: String(metals) } : null,
      str(fm.evidence_tier)
        ? { k: "Evidence tier", v: String(fm.evidence_tier).toUpperCase() }
        : null,
      num(fm.year) ? { k: "Year", v: String(fm.year) } : null,
    ].filter((r): r is Row => r !== null)
  }

  const sources = num(fm.sources) ?? num(fm.n_sources)
  if (sources) {
    rows.push({
      k: "Related source records",
      v: sources,
    })
  }
  const pairs: Array<[unknown, string]> = [
    [fm.n_ingredients, "Ingredient profiles"],
    [fm.n_products, "Product categories"],
    [fm.n_regulations, "Regulations citing this"],
    [fm.n_claims, "Registered claims"],
  ]
  for (const [value, label] of pairs) {
    const v = num(value)
    if (v) rows.push({ k: label, v })
  }
  return rows
}

export default (() => {
  const HeroBand: QuartzComponent = ({ fileData, allFiles, tree }: QuartzComponentProps) => {
    const slug = (fileData.slug ?? "") as FullSlug
    const fm = (fileData.frontmatter ?? {}) as Record<string, unknown>
    if (String(slug) === "ingredients/rice" && fm.presentation_lock === "rice-2026-10-19") return <ApprovedRiceHero />
    if (String(slug) === KAREN.slug) return <AuthorProfileHero
      slug={slug}
      heroImage={typeof fm.hero_image === "string" ? fm.hero_image : sectionHero("authors")?.image}
      heroAlt={typeof fm.hero_image_alt === "string" ? fm.hero_image_alt : undefined}
    />
    const parts = slug.split("/")
    const section = parts.length > 1 ? parts[0] : ""
    const isIndex = parts[parts.length - 1] === "index"

    // Cited-by count from the live link graph — the same read as Backlinks.tsx:
    // every page whose resolved links include this page's SIMPLIFIED slug (that
    // is what `file.links` holds). renderPage spreads all of componentData into
    // HeroBand, so allFiles is already here; this adds no frontmatter and no
    // generator.
    const simpleSlug = simplifySlug(slug)
    const citedBy = Array.isArray(allFiles)
      ? allFiles.filter((f) => f.links?.includes(simpleSlug)).length
      : 0

    const rawTitle = (typeof fm.title === "string" && fm.title) || parts[parts.length - 1] || ""
    if (!rawTitle) return null

    const heroTitle = section === "regulations" && !isIndex && typeof fm.hero_title === "string"
      ? fm.hero_title.trim() || rawTitle
      : rawTitle

    // v3 renders "Lead (Pb)" — the symbol belongs in the title, not in a glyph.
    const symbol = typeof fm.symbol === "string" ? fm.symbol : undefined
    const title =
      foodHeading(fm) ||
      plainMetalText(symbol && /^[A-Z][a-z]?$/.test(symbol) && !heroTitle.includes("(") ? `${heroTitle} (${symbol})` : heroTitle)

    const screen = section ? screenFor(parts) : { crumb: "", badge: "" }
    // Frontmatter still overrides, per the component's contract — but it now
    // overrides a screen-type badge rather than a section label.
    const kind = (typeof fm.kind === "string" && fm.kind) || screen.badge || ""
    const crumb =
      screen.crumb || (section ? section.charAt(0).toUpperCase() + section.slice(1) : "")
    // The leaf is the PAGE. On an index it is the collection's name for itself;
    // everywhere else it is the page's own title. Deliberately NOT guarded with
    // a "if leaf === crumb then …" fallback: that would mask the duplication
    // the gate asserts against, and a section this map has not learned yet
    // should fail loudly rather than render a repaired-looking crumb.
    const leaf = screen.leaf ?? heroTitle

    let dek =
      (typeof fm.dek === "string" && fm.dek) ||
      (typeof fm.description === "string" ? fm.description : "")
    const escaped = rawTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    dek = dek
      .replace(new RegExp(`^\\s*${escaped}\\s+`, "i"), "")
      .replace(/^\s*(quick read|overview|at a glance)[\s:—-]*/i, "")
      .trim()
    if (dek.length > 320) dek = dek.slice(0, 317).replace(/\s+\S*$/, "") + "…"

    const updated = fm.updated ? String(fm.updated).slice(0, 10) : undefined
    const rev = fm.rev !== undefined && fm.rev !== null ? String(fm.rev) : undefined
    // Minted page-level DOI, shown in the masthead the way a journal article
    // carries its DOI under the byline. Guarded against the YAML `null`
    // placeholder that un-minted pages still carry, so the stamp appears only
    // where a resolvable DOI exists.
    const doiRaw = typeof fm.wiki_doi === "string" ? fm.wiki_doi.trim() : ""
    const wikiDoi = doiRaw && doiRaw.toLowerCase() !== "null" ? doiRaw : undefined
    const layout = sectionHero(section)
    const regulationDetail = section === "regulations" && !isIndex
      && (fm.type === "regulation" || fm.type === "regulation-program")
    const evidenceCounts = !regulationDetail && (layout || fm.hero_snapshot === "cited-evidence")
      ? citedEvidenceSnapshot(tree, allFiles)
      : undefined
    const referenceHref = ("children" in tree && (tree.children as import("hast").Element[]).some(node => node.type === "element" && node.properties?.id === "references")) ? "#references" : undefined
    const recordRows: Row[] = layout && section === "sources" && !isIndex ? [
      ["Source type", fm.source_type], ["Record year", fm.year], ["Evidence tier", fm.evidence_tier], ["Record status", fm.status],
    ].flatMap(([k, v]) => (typeof v === "string" || typeof v === "number") && String(v).trim() ? [{ k: String(k), v: String(v) }] : []) : []
    const rows: Row[] = regulationDetail ? regulatorySnapshotRows(fm) : evidenceCounts ? [
      ...recordRows,
      { k: "Research papers referenced", v: String(evidenceCounts.research), href: referenceHref },
      { k: "Government reports", v: String(evidenceCounts.government), href: referenceHref },
      { k: "Government guidance", v: String(evidenceCounts.guidance), href: referenceHref },
      { k: "Other references", v: String(evidenceCounts.other), href: referenceHref },
    ] : snapshotRows(fm, section, citedBy, isIndex)
    // Product image assignments live outside prose so parallel article updates
    // cannot overwrite the category's registered artwork or descriptive alt.
    const productAssignment = section === "products" && !isIndex ? pageHeroImage(String(slug)) : null
    const registeredHero = productAssignment?.override_frontmatter ? productAssignment : null
    const assignedImage = registeredHero?.hero_image ?? fm.hero_image
    const heroImage = typeof assignedImage === "string" &&
      /^\/static\/heroes\/[a-z0-9-]+\.webp$/.test(assignedImage) ? assignedImage : layout?.image
    const imageRecord = heroImageRecord(heroImage)
    const imageObject = heroImageObject(heroImage)
    const assignedAlt = registeredHero?.hero_image_alt ?? fm.hero_image_alt
    const imageAlt = typeof assignedAlt === "string" ? assignedAlt : imageRecord?.caption ?? ""


    const homeHref = resolveRelative(slug, "index" as SimpleSlug)
    const sectionHref = section ? resolveRelative(slug, `${section}/` as SimpleSlug) : undefined
    // Key facts are intentionally not rendered in the hero: every page matches
    // the /metals/lead hero (title, dek, actions, sidebar). Page text is unchanged.

    return (
      <div
        class={["hero-band", section === "synthesis" && !isIndex ? "hero-band--synthesis" : "", heroImage ? "hero-band--illustrated" : ""].filter(Boolean).join(" ")}
      >
        <div class="hero-grid">
          <div class="hero-main">
            {heroImage ? <img class="hero-background" src={heroImage} alt={imageAlt} width={imageRecord?.width ?? 2164} height={imageRecord?.height ?? 721} fetchpriority="high" decoding="async" /> : null}
            {imageObject ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObject).replace(/</g, "\\u003c") }} /> : null}
            <nav class="hero-crumb" aria-label="Breadcrumb">
              <a href={homeHref}>Index</a>
              {sectionHref ? (
                <>
                  <span aria-hidden="true">/</span>
                  <a href={sectionHref}>{crumb}</a>
                </>
              ) : null}
              <span aria-hidden="true">/</span>
              <span class="cur">{leaf}</span>
              {kind ? <span class="hero-kind">{kind}</span> : null}
            </nav>

            <div class="hero-titlerow">
              <h1 class="hero-title">{title}</h1>
            </div>

            {dek ? <p class="hero-dek">{dek}</p> : null}


            <div class="hero-meta">
              <span class="hero-acts">
                <a class="hero-act" href="#cite-this-page">
                  Cite this page
                </a>
                <a class="hero-act" href="#update-history">
                  Version history
                </a>
                {/* Download PDF points at the STATIC scholarly PDF that
                    postbuild-synthesis-pdf.mjs emits to public/<slug>.pdf — the
                    same document Head.tsx sets as citation_pdf_url. It previously
                    pointed at /api/evidence-packet, which returns a JSON manifest,
                    not a PDF, so the button delivered JSON. hasScholarlyPdf is the
                    generator's own eligibility rule, so the button shows only
                    where the PDF exists (never a 404). */}
                {hasScholarlyPdf(fileData) && (
                  <a class="hero-act hero-act--solid" href={`/${slug}.pdf`}>
                    Download PDF
                  </a>
                )}
              </span>
            </div>
          </div>

          <aside class="hero-sidebar" aria-label="Page author and snapshot">
            <div class="hero-author-panel">
              <AuthorPortrait slug={slug} />
              <p class="hero-author-label">Author</p>
              <div class="hero-author-name">
                <a class="hero-author" href={resolveRelative(slug, KAREN.slug)}>
                  Karen Pendergrass
                </a>{" "}
                <a
                  class="hero-orcid"
                  href={`https://orcid.org/${KAREN.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ORCID iD ${KAREN.orcid}`}
                  title={`ORCID iD ${KAREN.orcid}`}
                >
                  <OrcidIdIcon />
                </a>
              </div>
              {updated ? (
                <p class="hero-stamp">
                  Last updated: <time dateTime={updated}>{updated}</time>
                </p>
              ) : null}
              {rev ? <p class="hero-stamp">Revision {rev}</p> : null}
            </div>
            {rows.length || wikiDoi ? (
              <section class="hero-snapshot" aria-label="Page snapshot">
                <div class="hero-snapshot-head">Page snapshot</div>
                <div class="hero-snapshot-body">
                  {rows.map((r) => (
                    <div class="hero-snapshot-row" key={r.k}>
                      <span class="hero-snapshot-k">{r.href ? <a href={r.href}>{r.k}</a> : r.k}</span>
                      <span class="hero-snapshot-v">{r.v}</span>
                    </div>
                  ))}
                </div>
                {evidenceCounts ? (
                  <>
                    <a class="hero-snapshot-total" href={referenceHref}>{evidenceCounts.total} cited {evidenceCounts.total === 1 ? "reference" : "references"} · View bibliography</a>
                    {evidenceCounts.total === 0 ? <p class="hero-snapshot-limit">No eligible source records were found in this page’s References section. Counts do not include the broader source inventory.</p> : null}
                    <details class="hero-snapshot-method">
                      <summary>How this is counted</summary>
                      <p>Unique eligible source records in this page’s References section. Research papers include studies and reviews. Government reports and guidance are counted separately; other references include textbooks, editorials and preprints. Repeated citations and canonical duplicate records count once. The broader Sources inventory is excluded. These are document counts, not independent study populations or a measure of evidence certainty.</p>
                    </details>
                  </>
                ) : null}
            {wikiDoi ? (
              <a
                class="hero-doi"
                href={`https://doi.org/${wikiDoi}`}
                target="_blank"
                rel="noopener noreferrer"
                title={`Digital Object Identifier ${wikiDoi}`}
                aria-label={`DOI ${wikiDoi}`}
              >
                <span class="hero-doi-label">DOI</span>
                <span>{wikiDoi}</span>
              </a>
            ) : null}
              </section>
            ) : null}
          </aside>
        </div>
      </div>
    )
  }

  HeroBand.css = [style]
  return HeroBand
}) satisfies QuartzComponentConstructor
