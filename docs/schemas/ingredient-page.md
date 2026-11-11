---
schema_version: 1.3.1
last_updated: 2026-11-11
applies_to: wiki/ingredients/*.md
---

# Ingredient page schema

Ingredient pages document one commodity each (rice, cocoa, fish, etc.) with population-level contamination data, regional and varietal variance, processing effects, and mitigation. See [[../page-templates.md]] § Ingredient page for prose-body conventions.

## Frontmatter fields

### Identity

| Field | Type | Required | Description |
| --- | --- | :---: | --- |
| `type` | `"ingredient"` | yes | Discriminator |
| `title` | string | yes | Display name (e.g. "Rice") |
| `commodity` | slug | yes | URL-safe slug, matches the filename |
| `aliases` | array of string | optional | Alternative names that should route to this page (e.g. `rice flour`, `rice syrup`) |
| `category` | enum | yes | `grain`, `vegetable`, `fruit`, `seafood`, `dairy`, `meat`, `nuts-seeds`, `legumes`, `spices`, `beverage`, `oil`, `processed`, etc. |
| `wiki_doi` | string \| null | yes (slot) | DataCite DOI for this page; reserved field path |

### Contamination profile (the load-bearing structured block)

A YAML object `contamination_profile:` with one sub-block per HMTc-10 metal. Each metal sub-block carries:

| Field | Type | Required | Description |
| --- | --- | :---: | --- |
| `status` | enum | yes | `populated`, `in_progress`, `pending` |
| `typical_ppb` | `[min, max]` array | sometimes | Per-analyte typical range in ppb (µg/kg). Required when `status: populated`. `[0, 0]` means below LOQ across the corpus |
| `p95_ppb` | number \| null | sometimes | 95th percentile of the pooled distribution. Null when the corpus is too sparse or too heterogeneous to support a P95 |
| `confidence` | enum | yes | `low`, `medium`, `high` |
| `n_studies` | integer | yes | Number of contributing source pages |
| `last_reviewed` | ISO date | yes | Date the synthesis pass last re-read the contributing sources for this cell |

The block is the machine-readable profile, the API surface, and the source of truth for the body table on each ingredient page. It is not a reader audience. See [[../page-templates.md]] for the rendering contract and [[../page-structure.md]] for body order.

### Variance + routing

| Field | Type | Required | Description |
| --- | --- | :---: | --- |
| `drivers` | array of string | optional | Free-text driver tags (`soil-uptake`, `irrigation-water-management`, `cultivar`, etc.) |
| `lower_risk_variants` | array of wikilink | optional | Sub-variant ingredient pages with structurally lower exposure |
| `higher_risk_variants` | array of wikilink | optional | Sub-variant ingredient pages with structurally higher exposure |
| `used_in_products` | array of wikilink | optional | Product-category pages this ingredient appears in |
| `sources` | integer | yes | Auto-maintained by `tools/sync-source-counts.mjs` — count of source pages referencing this ingredient |

### Evidence coverage (HMTc test-panel backing)

`evidence_coverage` is derived from the citations already on the page. It is never inferred from an uncited number, and it is never marked complete without a cited source and a numeric value for every analyte in the applicable HMTc test panel. Analytes outside that panel may appear on the page and do not block completeness. The compiler historically stamped `partial` on every rebuilt page; the derivation tool (`tools/derive-ingredient-evidence-coverage.mjs`) is the source of the published value.

The applicable panel is the required claim surface of the matching HMTc standard or, if no standard maps, the default eight totals (Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr), plus inorganic arsenic on rice and infant-cereal rows. The mapping and the missing-analyte list are stored next to the field so a later mint-prep gate can check them.

| Field | Type | Required | Description |
| --- | --- | :---: | --- |
| `evidence_coverage` | `"complete"` \| `"partial"` | yes (derived) | `complete` only when every analyte in `hmtc_panel` has at least one cited source with a numeric value on this page, or (narrow exception) a cited agency opinion listed in `evidence_coverage_documented_gap` |
| `hmtc_standard` | array of slug | yes (derived) | HMTc compiled standard slug(s) this ingredient page backs. Empty when only a category default or the eight-total fallback applies |
| `hmtc_standard_source` | string | yes (derived) | How the mapping was chosen (`exact-slug`, `curated`, `product-suffix`, `category-default:<n>`, `default-claim-panel`) |
| `hmtc_panel` | array of analyte key | yes (derived) | The HMTc test-panel analytes that must be cited for completeness |
| `evidence_coverage_missing` | array of analyte key | yes (derived) | Panel analytes that still lack a cited numeric value or an accepted documented gap. Empty when coverage is complete |
| `evidence_coverage_documented_gap` | array of `{analyte, source}` | no (authored, then re-checked) | Narrow exception. A listed panel analyte may be treated as substantiated without a cited numeric only when this field names it, the page cites the named agency source, and that source documents the absence of occurrence data. Currently allowed only for olive-oil Cr-VI citing `efsa-chromium-contam-2014`. The derivation tool drops the field if the checks fail. |

### Editorial

| Field | Type | Required | Description |
| --- | --- | :---: | --- |
| `audience` | array of enum | yes | `regulator`, `brand-qa`, `food-safety`, `procurement`, `brand-legal`. Does not include `consumer` or `app`. See [[../page-structure.md]]. |
| `updated` | ISO date | yes | Last substantive content edit |

## Mandatory body sections

The ordered list is the ingredient list in [[../page-structure.md]]. This schema does not keep a second list.

## Version history

- **1.3.1 (2026-11-11)** — added `evidence_coverage_documented_gap`, a narrow exception so an agency opinion that documents the absence of occurrence data can substantiate one listed panel analyte (currently only olive-oil Cr-VI via EFSA CONTAM 2014). Completeness still never invents numbers.
- **1.3.0 (2026-11-11)** — documented `evidence_coverage` as a derived HMTc-panel backing field, with the mapping and missing-analyte list. Completeness requires a cited numeric source for every panel analyte and never invents numbers.
- **1.2.0 (2026-10-16)** — audience drops `consumer` and `app`. Body order moved to [[../page-structure.md]] so this file cannot disagree with the template.
- **1.1.0 (2026-05-28)** — added `wiki_doi` (additive).
- **1.0.0 (2026-04-25)** — initial schema.
