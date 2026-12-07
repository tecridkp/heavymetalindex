// Single source of truth for the left-sidebar (Snav) information architecture —
// the "rules about where things belong" borrowed from microbiomemedicine.
//
// Keyed by frontmatter `type:`. Each type declares an ordered list of PARENT
// sidebar sections; each parent's children are matched against the page's H2
// heading text by ROLE (regex), so heading drift ("What is lead?" vs "Overview",
// "Microbiome context", "Microbiome effects", and "Gut microbiome and …") still maps to the same parent.
// This mirrors the proven role-matcher pattern in
// tools/evidence/lib/ingredient-sections.mjs, and the parent taxonomy is derived
// from the mandatory-sections system + the empirical section-frequency analysis
// (ingredient 8 sections ~89-100%, product 10 sections ~74-81%, regulator 6 at
// 100%). Snav.tsx consumes this; esbuild bundles it into the SSR worker.

export type SectionRule = { id: string; patterns: RegExp[] }

export type ParentRule = {
  id: string
  label: string
  children: SectionRule[]
  // A single promoted section rendered as its own top-level header (no sub-list),
  // e.g. the metal "Vulnerable Populations" or every flat regulator section.
  direct?: boolean
  // Expanded on load (only "Overview"), giving the parents-only "simplified" view.
  defaultOpen?: boolean
}

export type LabelOverride = { pattern: RegExp; label: (ctx: { pageTitle: string }) => string }

export type TypeModel = {
  type: string
  slugPrefix?: string
  parents: ParentRule[]
  hide: RegExp[]
  compactOverflow?: boolean
  labelOverrides?: LabelOverride[]
}

// Apparatus reached via the icon utility footer — hidden from every rail.
const HIDE_BASE: RegExp[] = [/^sources$/i, /^page history$/i, /^status$/i, /further detail/i]

// Regulation rails use a fixed vocabulary. The first match links from the main
// rail, with additional sections available under Details.
function regulationSection(id: string, label: string, ...patterns: RegExp[]): ParentRule {
  return { id, label, direct: true, children: [{ id, patterns }] }
}

const regulationNav = {
  overview: regulationSection("overview", "Overview", /^(overview|decision read)$/i),
  scope: regulationSection("scope", "Scope", /^(scope|coverage|covered products|status and scope|edition and applicability)\b/i),
  rules: regulationSection("rules", "Rules", /^(rules established|action levels|guidance and rules)\b/i),
  limits: regulationSection("limits", "Limits", /^(exact limits?|selected limits?|numerical limits|action levels?|maximum levels?|safe-harbor levels|twi value|madl value|value|rule)\b/i, /^(?:[a-z -]+(?: \([^)]*\))? )?(?:maximum|migration) levels?\b/i),
  testing: regulationSection("testing", "Testing", /^(how tested|testing|sampling|analytical methods?)\b/i),
  enforcement: regulationSection("enforcement", "Enforcement", /^(enforcement|legal status|nonbinding recommendations|statutory meaning)\b/i),
  achievability: regulationSection("achievability", "Achievability", /\bachievability\b/i),
  exposure: regulationSection("exposure", "Exposure", /^(exposure|dietary exposure|risk assessment)\b/i),
  references: regulationSection("reference-values", "Reference Values", /^(reference values?|minimal risk levels|critical endpoints?)\b/i),
  history: regulationSection("history", "History", /^(history|amendment history|effective date and transition)\b/i),
  comparisons: regulationSection("comparisons", "Comparisons", /^(comparisons?|how it compares|relationship to)\b/i),
  program: regulationSection("program", "Parent Program", /^parent program$/i),
  faq: regulationSection("faq", "FAQs", /^(faqs?|frequently asked questions)$/i),
}

export const CONTENT_MODEL: { types: TypeModel[] } = {
  types: [
    // ---------------------------------------------------------------- METAL
    {
      type: "metal",
      slugPrefix: "metals/",
      hide: [...HIDE_BASE, /app-?\s?layer/i, /^planned sections$/i, /^metal pages$/i],
      labelOverrides: [
        // A bare "Overview" H2 reads as the lede question.
        { pattern: /^overview$/i, label: ({ pageTitle }) => `What is ${pageTitle}?` },
      ],
      parents: [
        {
          id: "overview",
          label: "Overview",
          defaultOpen: true,
          children: [
            { id: "whatis", patterns: [/^what is .+$/i, /^overview$/i] },
            { id: "ataglance", patterns: [/^at a glance$/i] },
            { id: "tox", patterns: [/^toxicology$/i] },
            { id: "routes", patterns: [/exposure routes$/i] },
            { id: "food", patterns: [/^food sources$/i] },
            { id: "reglimits", patterns: [/^regulatory limits$/i] },
            { id: "testing", patterns: [/^testing$/i] },
            { id: "microbiome", patterns: [/^microbiome(?: (?:context|effects))?$|^gut microbiome and /i] },
            { id: "history", patterns: [/^historical context/i] },
          ],
        },
        { id: "vuln", label: "Populations", direct: true, children: [{ id: "vuln", patterns: [/^vulnerable populations$/i] }] },
        { id: "open", label: "Questions", direct: true, children: [{ id: "open", patterns: [/^open questions$/i] }] },
        { id: "faq", label: "FAQs", direct: true, children: [{ id: "faq", patterns: [/^(frequently asked questions|faqs?)$/i, /\bheavy metal faqs$/i, /\bfaqs$/i] }] },
      ],
    },
    // ----------------------------------------------------------- INGREDIENT
    {
      type: "ingredient",
      slugPrefix: "ingredients/",
      hide: [...HIDE_BASE, /^completeness scorecard$/i, /^routing$/i, /fda tds/i, /contamination profile state/i, /^page completeness$/i],
      parents: [
        {
          id: "overview",
          label: "Overview",
          defaultOpen: true,
          children: [
            { id: "why", patterns: [/why .*accumulat/i] },
            { id: "profile", patterns: [/contamination profile/i, /heavy metal contamination/i] },
          ],
        },
        {
          id: "contamination",
          label: "Contamination",
          children: [
            { id: "ranges", patterns: [/^ranges by/i] },
            { id: "processing", patterns: [/processing effects/i] },
            { id: "derivative", patterns: [/derivative risk/i] },
          ],
        },
        {
          id: "mitigation",
          label: "Mitigation",
          children: [
            { id: "options", patterns: [/^mitigation/i] },
            { id: "reglimits", patterns: [/regulatory limits/i] },
          ],
        },
      ],
    },
    // ------------------------------------------------------ PRODUCT-CATEGORY
    {
      type: "product-category",
      slugPrefix: "products/",
      hide: [...HIDE_BASE, /scaffold status/i, /evidence governance/i],
      parents: [
        {
          id: "overview",
          label: "Overview",
          defaultOpen: true,
          children: [
            { id: "audience", patterns: [/who this page is for/i] },
            { id: "scope", patterns: [/literature scope/i] },
            { id: "method", patterns: [/^methodology$/i] },
          ],
        },
        {
          id: "evidence",
          label: "Evidence",
          children: [
            // v3 subcategory screen leads Evidence with the ingredient-driver
            // cards (artifact 1462); the source-backed detail nests under it.
            { id: "drivers", patterns: [/^ingredient drivers$/i] },
            { id: "litsummary", patterns: [/literature evidence summary/i] },
            { id: "inventory", patterns: [/source evidence inventory/i] },
            { id: "broad", patterns: [/broad product context/i] },
          ],
        },
        {
          id: "limits",
          label: "Limits",
          children: [
            // v3 "Limits applicable to this category" (artifact 1478) + its
            // "Testing and verification posture" sub (artifact 1501), then the
            // legacy field-findings crosswalk and standards-math detail.
            { id: "applicable", patterns: [/^limits applicable to this category$/i] },
            { id: "testing", patterns: [/testing and verification posture/i] },
            { id: "crosswalk", patterns: [/limits vs field findings/i] },
            { id: "levers", patterns: [/levers to reduce/i] },
            { id: "math", patterns: [/how standards math/i] },
          ],
        },
        { id: "enforcement", label: "Enforcement", children: [{ id: "recalls", patterns: [/recall/i, /enforcement/i] }] },
        { id: "faq", label: "FAQs", direct: true, children: [{ id: "faq", patterns: [/\bheavy metal faqs$/i, /^(frequently asked questions|faqs?)$/i, /\bfaqs$/i] }] },
      ],
    },
    {
      type: "regulation",
      slugPrefix: "regulations/",
      hide: [],
      compactOverflow: true,
      parents: [
        regulationNav.overview, regulationNav.scope, regulationNav.limits, regulationNav.testing, regulationNav.enforcement, regulationNav.achievability, regulationNav.exposure,
        regulationNav.references, regulationNav.history, regulationNav.comparisons, regulationNav.program, regulationNav.faq,
      ],
    },
    {
      type: "regulation-program",
      slugPrefix: "regulations/",
      hide: [],
      compactOverflow: true,
      parents: [
        regulationNav.overview, regulationNav.scope, regulationNav.rules, regulationNav.history, regulationNav.references, regulationNav.comparisons, regulationNav.faq,
      ],
    },
    // ----------------------------------------------- REGULATOR (flat, no nesting)
    {
      type: "regulator",
      slugPrefix: "regulators/",
      hide: [...HIDE_BASE, /^references$/i],
      parents: [
        { id: "quickread", label: "Summary", direct: true, children: [{ id: "quickread", patterns: [/quick read/i] }] },
        { id: "mandate", label: "Mandate", direct: true, children: [{ id: "mandate", patterns: [/mandate/i] }] },
        { id: "positions", label: "Positions", direct: true, children: [{ id: "positions", patterns: [/positions across metals/i] }] },
        { id: "diverges", label: "Differences", direct: true, children: [{ id: "diverges", patterns: [/where it diverges/i, /diverge/i] }] },
        { id: "updatelog", label: "Updates", direct: true, children: [{ id: "updatelog", patterns: [/update log/i] }] },
        { id: "keydocs", label: "Documents", direct: true, children: [{ id: "keydocs", patterns: [/key documents/i] }] },
      ],
    },
    // ------------------------------------------------ MITIGATION (index)
    // One "Overview" parent: the intro is the parent target, and the directory's
    // orientation sections collapse underneath it (hidden until the toggle opens).
    {
      type: "mitigation-index",
      slugPrefix: "mitigation/",
      hide: [...HIDE_BASE],
      parents: [
        {
          id: "overview",
          label: "Overview",
          children: [
            { id: "overview", patterns: [/^overview$/i] },
            { id: "taxonomy", patterns: [/^taxonomy$/i] },
            { id: "why", patterns: [/why .*matter/i] },
            { id: "current", patterns: [/current state/i] },
            { id: "xref", patterns: [/^cross-?references$/i] },
          ],
        },
      ],
    },
    // ------------------------------------------------ SYNTHESIS (index)
    // Same shape: Overview parent, with the index's own orientation sections
    // (findings table, promotion criteria, cadmium note) collapsed underneath.
    {
      type: "synthesis-index",
      slugPrefix: "synthesis",
      hide: [...HIDE_BASE],
      parents: [
        {
          id: "overview",
          label: "Overview",
          children: [
            { id: "overview", patterns: [/^overview$/i] },
            { id: "findings", patterns: [/synthesis findings pages/i] },
            { id: "promote", patterns: [/when to promote/i] },
            { id: "cadmium", patterns: [/cadmium synthesis/i] },
          ],
        },
      ],
    },
  ],
}

// Resolve the model for a page. Returns undefined when the type is unknown or the
// slug guard fails — Snav then falls back to its generic heading-derived rail.
export function modelForType(type: string | undefined, slug: string, contract?: string): TypeModel | undefined {
  if (!type) return undefined
  const m = CONTENT_MODEL.types.find((t) => t.type === type)
  if (!m) return undefined
  if (m.slugPrefix && !slug.startsWith(m.slugPrefix)) return undefined
  if (type === "ingredient" && contract) {
    return { ...m, parents: [
      { id: "overview", label: "Overview", defaultOpen: true, children: [
        { id: "scope", patterns: [/^(?:ingredient|rice) identity and scope$/i] },
        { id: "summary", patterns: [/^(?:decision summary|rice overview)$/i] },
      ] },
      { id: "contamination", label: "Contamination", children: [
        { id: "profile", patterns: [/^heavy metal contamination profile(?: of rice)?$/i] },
        { id: "pathways", patterns: [/^sources and contamination pathways$/i] },
        { id: "variation", patterns: [/^ranges by source/i, /^variation by origin/i] },
        { id: "processing", patterns: [/^processing effects/i] },
      ] },
      { id: "mitigation", label: "Mitigation", children: [
        { id: "controls", patterns: [/^(?:mitigation options|heavy metal mitigation and remediation for rice)$/i] },
        { id: "tradeoffs", patterns: [/^trade-offs/i] },
      ] },
      { id: "decisions", label: "Details", children: [
        { id: "testing", patterns: [/^sampling and testing(?: rice for heavy metals)?$/i] },
        { id: "procurement", patterns: [/^procurement/i] },
        { id: "product", patterns: [/^finished-product/i] },
      ] },
      { id: "assessment", label: "Review", direct: true, children: [
        { id: "assessment", patterns: [/^(?:requirements, evidence assessment|evidence review, methods and research gaps)/i] },
      ] },
      { id: "universal-faqs", label: "FAQs", direct: true, children: [
        { id: "universal-faqs", patterns: [/^(?:universal|rice(?: and heavy metals?)?) faqs$/i, /\bheavy metal faqs$/i, /\bfaqs$/i] },
      ] },
    ] }
  }
  return m
}
