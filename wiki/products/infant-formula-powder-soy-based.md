---
title: 'Infant Formula, Powder (Soy-Based)'
type: product-category
category: infant-formula-powder-soy-based
hmtc_row: 2
hmtc_category: 1
category_label: Infant and Child Foods
age_range: 0-5
evidence_fitness: EF-3
public_evidence_label: Modeled or limited evidence
review_state: published
evidence_register: data/evidence/category1_register.csv
label: 'Infant formula, powder (soy-based)'
base_taxonomy: infant-formula-powder
variant_type: higher-contamination-sibling
platform_metals:
  - Al
  - Ni
  - Cd
provenance: split_from_base
ingredient_targets:
  - infant-formula-powder
  - soy-protein-isolate
  - vitamin-mineral-premix
primary_metals_of_concern:
  - Al
  - Ni
  - Cd
vulnerable_population: infants-0-12mo
applicable_regulations: []
cc_relationship:
  role: contamination_platform
  scope: within_row
  partners:
    - slug: infant-formula-powder-non-soy
      partner_type: row
      role_of_partner: clean_benchmark
      metals:
        - Al
        - Ni
        - Cd
audience:
  - regulator
  - educator
  - consumer
  - app
wiki_doi: null
updated: 2026-05-03T00:00:00.000Z
sources: 35
kind: Subcategory
dek: "Soy based powdered formula is examined through published measurements of metals. Explore the evidence on aluminum, nickel, cadmium and arsenic, with dry powder and prepared formula kept distinct."
rail_highlights:
  - label: Exposure
    text: Lead and cadmium detected in formula prepared for feeding
    source: sources/fda2026-infant-formula-toxic-elements-special-survey
    source_label: FDA survey
  - label: Key distinction
    text: FDA measured total arsenic rather than inorganic arsenic
    source: sources/fda2026-infant-formula-toxic-elements-special-survey
    source_label: FDA survey
snapshot:
  - k: Corpus sources
    v: '34'
  - k: Ingredient inputs
    v: '3'
  - k: Applicable limits
    v: '3'
  - k: Jurisdictions
    v: '1'
hero_image: /static/heroes/soy-formula-powder-liquid-context.webp
hero_image_alt: "Unmarked powdered and liquid formula containers with a separate dish of soybeans illustrating infant Formula, Powder (Soy-Based) product-format context."
---

# Infant Formula, Powder (Soy-Based)

<!-- BEGIN: hmi-subcategory-v3 -->
## Overview

<div class="hmi-variant-group"><div class="hmi-variant-head"><span class="hmi-variant-kicker">Variant group · infant formula powder</span><span class="hmi-variant-tabs"><span class="hmi-variant-tab hmi-variant-tab--active">soy-based</span><a class="hmi-variant-tab" href="/products/infant-formula-powder-non-soy">non-soy</a></span><span class="hmi-variant-note">Same category framing, different contamination profile. Both pages are separately citable.</span></div><div class="hmi-variant-grid"><div class="hmi-variant-k">Diverges on</div><div class="hmi-variant-a">Aluminium · Nickel · Cadmium</div><div class="hmi-variant-b">Aluminium · Nickel · Cadmium</div><div class="hmi-variant-k">Corpus depth</div><div class="hmi-variant-a">34 sources</div><div class="hmi-variant-b">58 sources</div></div></div>

<div class="hmi-category-framing"><div class="hmi-category-framing-kicker">Category framing</div><p>This is a category risk profile assembled from the ingredients that drive it. It does not test products, name brands, or publish brand-by-brand tables. The metals that govern it, in the routed corpus, are Aluminium, Nickel and Cadmium.</p></div>

## Ingredient drivers

The inputs below are ordered by their share of the routed occurrence evidence for the metal each drives; the bar shows relative position within this category, not a comparison against any limit.

<div class="hmi-driver"><div class="hmi-driver-head"><a class="hmi-driver-name" href="/ingredients/infant-formula-powder">Infant Formula Powder</a><span class="hmi-driver-metal">Lead</span></div><div class="hmi-driver-track"><div class="hmi-driver-bar hmi-driver-bar--1" style="width: 92%"></div></div><p class="hmi-driver-desc">Leading lead driver among this category's routed inputs — p95 50 ppb, 3 sources, medium confidence.</p></div>

## Limits applicable to this category

The category inherits the maximum levels and action levels that apply to it. These are regulatory limits, not certification thresholds.

| Instrument | Metal | Value | Status |
| --- | --- | --- | --- |
| [[regulations/eu2023-contaminants-maximum-levels\|EU Regulation 2023/915 maximum levels for contaminants in food]] | Lead | 20 µg/kg | <span class="hmi-status hmi-status--binding">Binding</span> |
| [[regulations/eu-2023-915-cadmium\|Commission Regulation (EU) 2023/915 cadmium maximum levels]] | Cadmium | 20 µg/kg | <span class="hmi-status hmi-status--binding">Binding</span> |
| [[regulations/eu2023-contaminants-maximum-levels\|EU Regulation 2023/915 maximum levels for contaminants in food]] | Inorganic arsenic | 20 µg/kg | <span class="hmi-status hmi-status--binding">Binding</span> |

## Testing and verification posture

Occurrence values in this category are measured by ICP-MS in the source literature, the same method the FDA Toxic Elements Program uses for the survey data behind its action levels.

<div class="hmi-posture-note"><p>Where third-party testing programs are cited as sources, the category-level signal is summarized and the reader is pointed at the original document for anything brand-specific. The Index does not reproduce brand-by-brand tables.</p></div>
<!-- END: hmi-subcategory-v3 -->

## Methodology

This page reports what the cited sources say about heavy-metal concentrations in soy-based powdered infant formula. The summary tables and inventories below are governed by a fixed set of methodology rules so the evidence is interpretable and auditable.

**Speciation is treated as non-substitutable.** Inorganic arsenic (iAs) and total arsenic (tAs) are reported separately; the toxicology and regulatory ceilings differ. Methylmercury (MeHg) and total mercury (tHg) are reported separately for the same reason. Total chromium (Cr) is not interpreted as hexavalent chromium (Cr-VI) unless the source explicitly speciates Cr-VI.

**Basis is preserved and labeled, never silently converted.** Concentrations in formula can be reported on at least three bases: powder as placed on the market, powder prepared for feeding (reconstituted with water at the manufacturer-specified dilution), or formula as consumed by an infant. Values on different bases are not directly comparable. Each table below labels the source basis explicitly. Where a basis conversion is provided, the conversion factor and assumptions are stated alongside the converted value, and the converted value is marked as indicative.

**Non-detect handling.** Where a source reports a value below its LOD or LOQ, this page preserves the source's reported handling convention.

**Source pooling is avoided.** Aggregate statistics are not computed by pooling across sources with different LOQs, sampling periods, geographies, and analytical bases.

**Row-fit.** Sources are classified by how cleanly their reported scope matches this product row on two axes: matrix (cow milk-based vs soy-based vs hydrolyzed) and format (powder vs ready-to-feed vs concentrated liquid). Each axis is classified independently as exact, partial, or unknown.

**Evidence tiers.** A-tier: peer-reviewed primary studies and government reports. B-tier: NGO reports and trade publications. Synthesis leans on A-tier.

**Confidence rating.** Low: 1–2 sources. Medium: 3–10 sources. High: more than 10 sources.

**HMT&C threshold-setting is separate.** Certification thresholds are developed under the program at heavymetalcertified.com, not on this page. See the [methodology](/methodology) for the wiki/HMT&C separation.

<!-- BEGIN: hmi-product-crosswalk -->
## Federal / Regulatory Limits vs Field Findings

<!-- audience: regulator, educator, consumer, app -->

This is the fast comparison view for standards developers, regulators, retailers, brands, and legal teams. It shows the applicable federal or regulatory limit next to the current field-evidence state. It is not an HMTc pass/fail table; technical distributions remain in the evidence sections below.

| Metal | Federal / regulatory limit | Actual field finding | Decision read | Evidence |
| --- | --- | --- | --- | --- |
| [[metals/lead]] (Pb) | [[regulations/eu2023-contaminants-maximum-levels]]: EU European Commission maximum level: 20 ug/kg Pb. Scope: infant formulae, follow-on formulae, and young-child formulae placed on the market as powder. Basis: product as placed on market. | FDA 2026 prepared-for-feeding soy powder subset: N=38; Pb detected 0.1-1.1 ug/kg; values are not powder-as-placed. | Indicative comparison. Cited range 0.1 to 1.1 ppb prepared-for-feeding converts to approximately 0.8 to 8.8 ppb powder-as-placed at the conservative 1:7 reconstitution (1 g powder per 7 g water), within 20 ppb cap (infant formula powder placed on the market) on the converted basis. See the page [Methodology](#methodology) section for basis-conversion assumptions. | [[regulations/eu2023-contaminants-maximum-levels]]; [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/cadmium]] (Cd) | [[regulations/eu-2023-915-cadmium]]: EU European Commission maximum level: 20 ug/kg Cd. Scope: infant formulae, follow-on formulae, food for special medical purposes intended for infants and young children, and young-child formulae placed on the market as powder and manufactured from soy protein isolates alone or mixed with cow's milk proteins. Basis: product as placed on market. | FDA 2026 prepared-for-feeding soy powder subset: N=38; Cd detected 0.4-1.4 ug/kg; values are not powder-as-placed. | Indicative comparison. Cited range 0.4 to 1.4 ppb prepared-for-feeding converts to approximately 3.2 to 11.2 ppb powder-as-placed at the conservative 1:7 reconstitution (1 g powder per 7 g water), within 20 ppb cap (infant formula powder manufactured from soy protein isolates alone or mixed with cow's milk proteins) on the converted basis. See the page [Methodology](#methodology) section for basis-conversion assumptions. | [[regulations/eu-2023-915-cadmium]]; [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/arsenic-inorganic]] (iAs) | [[regulations/eu2023-contaminants-maximum-levels]]: EU European Commission maximum level: 20 ug/kg iAs. Scope: infant formulae, follow-on formulae, food for special medical purposes intended for infants and young children, and young-child formulae placed on the market as powder. Basis: product as placed on market. | FDA 2026 reports total arsenic for this formula subset; no comparable inorganic arsenic field row is loaded. | No conversion offered. Regulatory ceiling is on inorganic arsenic; cited occurrence row reports total arsenic. The two are toxicologically and regulatorily distinct. See the page [Methodology](#methodology) section for the non-substitutability rule on speciation. | [[regulations/eu2023-contaminants-maximum-levels]]; [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |

<!-- END: hmi-product-crosswalk -->

## Evidence Governance

Public evidence label: **Modeled or limited evidence**.

This page is part of the Category 1 Evidence Fitness pilot. It summarizes source-backed occurrence evidence, partial distributions, and data gaps for this product row. Existing cited tables remain public page-level synthesis.

This page does not publish or justify HMT&C certification limits. Public Index pages show what the cited sources say, what is still uncertain, and where readers can verify the evidence trail.

<!-- BEGIN: hmi-hmtc-evidence-summary -->
## Literature Evidence Summary

<!-- audience: regulator, educator, consumer, app -->

The table below summarizes what the peer-reviewed and government literature cited on this page reports for heavy-metal concentrations in soy-based, powder infant formula. Values are pulled directly from cited sources without re-aggregation. This page publishes literature evidence only, not certification thresholds.

Methodology rules for speciation, basis preservation, non-detect handling, and source pooling are stated in the [Methodology](#methodology) section above and apply to every row below.

| Analyte | Subcategory | Reported concentration range | Detection rate | Applicable regulatory cap | Sources | Confidence | Basis |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [[metals/aluminum\|Al]] | soy-based, powder (summary-only / supporting context) | mean 733 to 2550 ppb (3 sources); highest reported 2720 ppb | 100% detected (15/15, Dabeka 2011, as-consumed) | No applicable cap loaded | 5 cited | medium (5 sources) | as-consumed; as-sold-or-source-reported; as-sold |
| [[metals/nickel\|Ni]] | soy-based, powder (summary-only / supporting context) | mean 200 to 1300 ppb (2 sources); highest reported 1300 ppb | Sample-level detection rate not reported | No applicable cap loaded | 2 cited | low (1-2 sources) | as-sold |
| [[metals/cadmium\|Cd]] | soy-based, powder (direct row-fit) | mean/median 0.8 to 18.3 ppb (6 sources); highest reported 35 ppb | 100% detected (38/38, FDA 2026, prepared-for-feeding) | [[regulations/eu-2023-915-cadmium]]: 20 ppb (product as placed on market) | 6 cited | medium (6 sources) | prepared-for-feeding; as-consumed; as-sold-or-source-reported; as-sold |
<!-- END: hmi-hmtc-evidence-summary -->

## Lead Benchmark Context

<!-- audience: regulator, educator, consumer, app -->
<!-- lead-benchmark-context:start -->

HMI normalizes this row's lead benchmarks to ppb so regulatory ceilings, exposure screens, and occurrence values can be compared on one concentration scale. The values below do not all mean the same thing: FDA and EU entries are regulatory context, Prop 65 is a serving-based exposure screen, and source tables on this page remain occurrence evidence.

| Reference point | Lead ppb view | Basis | How to use it |
| --- | --- | --- | --- |
| Current [[regulations/fda-closer-to-zero|FDA Closer to Zero]] | Not established | No current formula-specific FDA lead action level | FDA 2025 processed-baby-food lead guidance excludes infant formula |
| [[regulations/eu-2023-915|EU 2023/915]] | 20 ppb | as placed on market as powder | EU maximum level. |
| [[regulations/california-prop65|Prop 65]] MADL screen | 5 ppb | Illustrative 100 g/day powder-intake screen; formula-specific exposure model required | Derived from the 0.5 ug/day lead MADL using `500 ÷ grams/day`; not a product-specific food limit. |
| HMTc standards use | ppb-normalized context | All values are shown in ppb, but the FDA entry is a not-established status and the Prop 65 value is an exposure conversion, not a commodity limit. | Do not borrow FDA processed-baby-food action levels for formula; use basis-matched occurrence data and the EU powder ceiling as external legal context. |

No U.S. FDA formula-specific lead action level is currently established; soy formula needs its own occurrence review because soy/mineral inputs can shift the metal profile.

Full crosswalk: [[products/lead-benchmark-context]].

<!-- lead-benchmark-context:end -->

## Scaffold Status

- Page state: evidence-backed scaffold with first soy-specific distribution entries; row-specific synthesis remains incomplete.
- Source coverage: measured-values and distribution tables populated from promoted sources; row-fit caveats remain in the tables.
- Next ingest target: current soy-based powdered infant formula datasets that distinguish protein source while measuring [[metals/aluminum|Al]], [[metals/nickel|Ni]], [[metals/cadmium|Cd]], and the full testing panel.
- Ingredient targets are unresolved app-taxonomy placeholders, not source-backed typical-ingredient findings.

## Distribution Context

<!-- audience: regulator, educator, app -->

The current source set still does not support a modern soy-powder product-level concentration distribution. Dabeka 1987 provides N, mean, median, and range for milk-free or soy-base formula powders, but it is historical Canadian evidence and should be treated as formulation/packaging variance evidence rather than a current-market benchmark. [[sources/dabeka1987-canada-infant-formula-lead-cadmium]]

| Evidence type | Analyte | Product or row fit | N | Statistic available | Values | Distribution use | Caveat |
| --- | --- | --- | ---: | --- | --- | --- | --- |
| Historical formula powder distribution | [[metals/cadmium|Cadmium]] | Milk-free or soy-base infant formula powders | 15 | mean, median, range | mean 13.3 ppb; median 12.0 ppb; range 1.1-35 ppb | Supports median/max only | Historical Canadian formula data; milk-free and soy-base grouped. [[sources/dabeka1987-canada-infant-formula-lead-cadmium]] |
| UK category average | [[metals/aluminum|Aluminum]] | UK dry soy-based formula, as sold | 47 formula total; category n not reported | category average | 2550 ppb | Summary context only | Direct soy dry-formula category average; UK market. [[sources/fsa2016-infant-food-formula-metals-survey]] |
| UK category average | [[metals/cadmium|Cadmium]] | UK dry soy-based formula, as sold | 47 formula total; category n not reported | category average | 11 ppb | Summary context only | Direct soy dry-formula category average; UK market. [[sources/fsa2016-infant-food-formula-metals-survey]] |
| UK category average | [[metals/nickel|Nickel]] | UK dry soy-based formula, as sold | 47 formula total; category n not reported | category average | 200 ppb | Summary context only | Direct soy dry-formula category average; UK market. [[sources/fsa2016-infant-food-formula-metals-survey]] |
| EU pooled market-basket concentration | [[metals/cadmium|Cadmium]] | EU starting and follow-on soy formula baskets | 42 total formula products pooled into baskets | basket values | 15.8 to 18.3 ppb | Summary context only | Pooled baskets, not individual products; unit normalization still needs source-table QA. [[sources/pandelova2012-eu-baby-food-formula-elements]] |
| EU pooled market-basket concentration | [[metals/lead|Lead]] | EU starting and follow-on soy formula baskets | 42 total formula products pooled into baskets | basket values | 20.1 to 30.5 ppb | Summary context only | Pooled baskets, not individual products; unit normalization still needs source-table QA. [[sources/pandelova2012-eu-baby-food-formula-elements]] |

## Extracted Formula Concentration Rows

<!-- audience: regulator, educator, app -->

The FDA 2026 special survey provides a product-label subset for soy-based powdered formula, expressed as prepared for feeding. These rows are useful for structured evidence review, but they still require review for row fit, non-detect policy, basis matching, jurisdiction composition, and confidence before standards use. [[sources/fda2026-infant-formula-toxic-elements-special-survey]]

| Metal | N | Detected | <LOD | Basis | Highest value in this extraction | Citation |
| --- | ---: | ---: | ---: | --- | ---: | --- |
| [[metals/arsenic-total|tAs]] | 38 | 38 | 0 | prepared for feeding; <LOD=0 lower-bound | 2.2 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/lead|Pb]] | 38 | 38 | 0 | prepared for feeding; <LOD=0 lower-bound | 1.1 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/cadmium|Cd]] | 38 | 38 | 0 | prepared for feeding; <LOD=0 lower-bound | 1.4 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/mercury-total|tHg]] | 38 | 4 | 34 | prepared for feeding; <LOD=0 lower-bound | 0.3 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |

Digest formula papers add soy-specific aluminum and cadmium context, mostly as source-reported means, medians, ranges, or maxima.

| Source | Metal | N | Basis | Mean | Median | Maximum | Use note |
| --- | --- | ---: | --- | ---: | ---: | ---: | --- |
| [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | [[metals/aluminum|Al]] | 15 | as consumed | 733 | 713 | 1461 | Source reports summary statistics only. |
| [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | [[metals/cadmium|Cd]] | 15 | as consumed | 1.56 | 1.39 | 3.47 | Source reports summary statistics only. |
| [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | [[metals/lead|Pb]] | 15 | as consumed | | 1.27 | 1.9 | Pb mean in the OCR table is ambiguous; median/range retained only. |
| [[sources/kazi2009-toxic-elements-in-infant-formulae]] | [[metals/aluminum|Al]] | 4 soy-based rows in pasted Table 3 | dried powder | 2270 | | 2720 | Direct soy-based powder context; source text has subgroup-count conflict. |
| [[sources/kazi2009-toxic-elements-in-infant-formulae]] | [[metals/cadmium|Cd]] | 4 soy-based rows in pasted Table 3 | dried powder | 11.7 | | 14.5 | Direct soy-based powder context; source text has subgroup-count conflict. |
| [[sources/kazi2009-toxic-elements-in-infant-formulae]] | [[metals/lead|Pb]] | 4 soy-based rows in pasted Table 3 | dried powder | 109.4 | | 119 | Direct soy-based powder context; source text has subgroup-count conflict. |
| [[sources/burrell2010-aluminium-in-infant-formulas]] | [[metals/aluminum|Al]] | 1 | source-reported prepared estimate | 629 | | 629 | Direct soy-powder row; N=1, source reports prepared estimate and range only. |
| [[sources/chuchu2013-aluminium-in-infant-formulas]] | [[metals/aluminum|Al]] | 2 | source-reported prepared estimate | 706 | | 756 | Direct soy-powder row; N=2, source reports prepared estimates and range only. |

## Source Evidence Inventory

<!-- audience: regulator, educator, consumer, app -->

Soy-specific formula evidence is thinner than broad formula evidence, but the UK survey provides a direct dry soy-formula row and Jackson 2012 provides an ingredient-specific soy toddler-formula arsenic contrast.

| Analyte | Evidence scope | Reported value | Approximate ppb equivalent | Source | Row-fit caveat |
| --- | --- | --- | --- | --- | --- |
| [[metals/aluminum|Aluminum]] | UK dry soy-based formula, as sold | 2550 ug/kg | 2550 ppb | [[sources/fsa2016-infant-food-formula-metals-survey]] | Direct soy dry-formula category average; UK market. |
| [[metals/aluminum|Aluminum]] | UK soy-based formula powder, prepared estimate | 4.3 ug/g powder; 629 ug/L prepared estimate | 629 ppb prepared estimate | [[sources/burrell2010-aluminium-in-infant-formulas]] | Direct soy powder but N=1; useful source-scope maximum. |
| [[metals/aluminum|Aluminum]] | UK soy-based formula powders, prepared estimates | 3.92 to 5.27 ug/g powder; 656 to 756 ug/L prepared estimates | 656 to 756 ppb prepared estimate | [[sources/chuchu2013-aluminium-in-infant-formulas]] | Direct soy powder but N=2; useful source-scope range. |
| [[metals/arsenic-total|Total arsenic]] | UK dry soy-based formula, as sold | 7 ug/kg | 7 ppb | [[sources/fsa2016-infant-food-formula-metals-survey]] | Total arsenic; UK category average. |
| [[metals/arsenic-inorganic|Inorganic arsenic]] | UK dry soy-based formula, as sold | 4.6 ug/kg | 4.6 ppb | [[sources/fsa2016-infant-food-formula-metals-survey]] | iAs estimated/reported per survey method. |
| [[metals/cadmium|Cadmium]] | UK dry soy-based formula, as sold | 11 ug/kg | 11 ppb | [[sources/fsa2016-infant-food-formula-metals-survey]] | Direct soy dry-formula category average. |
| [[metals/cadmium|Cadmium]] | Historical Canadian milk-free or soy-base formula powders | mean 13.3 ppb; median 12.0 ppb; range 1.1-35 ppb | mean 13.3 ppb; median 12.0 ppb; range 1.1-35 ppb | [[sources/dabeka1987-canada-infant-formula-lead-cadmium]] | Historical data; milk-free and soy-base grouped. |
| [[metals/cadmium|Cadmium]] | EU soy formula pooled baskets | 15.8 to 18.3 ppb | 15.8 to 18.3 ppb | [[sources/pandelova2012-eu-baby-food-formula-elements]] | Pooled market baskets, not individual products. |
| [[metals/lead|Lead]] | EU soy formula pooled baskets | 20.1 to 30.5 ppb | 20.1 to 30.5 ppb | [[sources/pandelova2012-eu-baby-food-formula-elements]] | Pooled market baskets, not individual products. |
| [[metals/lead|Lead]] | UK dry soy-based formula, as sold | 0 to 5 ug/kg | 0 to 5 ppb | [[sources/fsa2016-infant-food-formula-metals-survey]] | Lower-bound/upper-bound non-detect treatment. |
| [[metals/nickel|Nickel]] | UK dry soy-based formula, as sold | 200 ug/kg | 200 ppb | [[sources/fsa2016-infant-food-formula-metals-survey]] | Direct soy dry-formula category average. |
| [[metals/arsenic-inorganic|Inorganic arsenic]] | Reconstituted organic brown-rice-syrup soy toddler formula | 1.5 to 2.5 times the 10 ug/L drinking-water standard | approximately 15 to 25 ppb in liquid formula | [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup]] | Toddler formula with organic brown rice syrup, not standard infant soy powder. |

## Row Relationship

This row is the sibling row in the same category to [[products/infant-formula-powder-non-soy]] for the row architecture relationship covering [[metals/aluminum|Al]], [[metals/nickel|Ni]], and [[metals/cadmium|Cd]].

## Why This Category Is High-Risk

<!-- audience: regulator, educator, consumer, app -->

A 2025 global scoping review of baby foods and infant formulas reported heavy-metal detections in 63% of evaluated infant-formula determinations, with [[metals/lead|Pb]], [[metals/cadmium|Cd]], [[metals/arsenic-total|As]], and [[metals/mercury-total|Hg]] each detected in formula items; in the review's primary-protein-source subgrouping, Pb was detected in 84% of soy-based formula items and Cd in 91% of soy-based formula items. [[sources/collado-lopez2025-heavy-metals-baby-food-formula]]

A 2018 infant biomarker study cited prior work reporting total arsenic in formula powder up to 12.6 ug/kg, but the study does not separate soy-based from non-soy powdered formula. [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food]]

Dabeka 1987 and Pandelova 2012 both support a soy-formula cadmium signal relative to milk-based formula comparators, but both need careful handling because one is historical and the other is pooled market-basket evidence. [[sources/dabeka1987-canada-infant-formula-lead-cadmium]] [[sources/pandelova2012-eu-baby-food-formula-elements]]

Soy-powder-specific risk characterization remains pending. <!-- UNCITED: Need current soy-based powdered infant formula sources that measure Al, Ni, Cd, Pb, tAs/iAs, tHg/MeHg, Cr-VI, and Sn while distinguishing soy-based powder from non-soy powder and ready-to-feed liquid formula. -->

## What Drives Variance Across Brands

<!-- audience: regulator, educator, app -->

The promoted formula scoping review separates soy-based formulas from cow-based and nonspecified formulas, but it does not resolve powder-versus-ready-to-feed differences for this row. [[sources/collado-lopez2025-heavy-metals-baby-food-formula]]

Potential variance drivers for soy-based powdered formula should be documented only after sources distinguish soy inputs, mineral premix, processing equipment, packaging, and analytical method. <!-- UNCITED: Need comparative infant-formula sources that separate soy-based powder from non-soy powder and report methods such as [[testing/icp-ms]]. -->

## How The App Would Estimate Risk From An Ingredient List

<!-- audience: app, consumer -->

The app model placeholder for this row should treat [[ingredients/infant-formula-powder]], [[ingredients/soy-based-infant-formula]], and [[ingredients/soy-protein-isolate]] as unresolved ingredient targets until source-backed contamination profiles exist. <!-- UNCITED: Need source-backed ingredient mapping and concentration distributions before app risk inference is populated. -->

## Levers to reduce contamination

Infant formula is a manufactured product whose heavy-metal burden is determined by its ingredient inputs (dairy or soy protein base, vitamin and mineral premix, processing water, and processing equipment contact surfaces) rather than by whole-food agricultural contamination alone. The contamination profile of the finished product reflects the aggregate of all these inputs. Levers are ordered by approximate impact magnitude based on what the cited literature supports.

| # | Category | Specific lever | Magnitude | Source |
|---|---|---|---|---|
| 1 | Sourcing | Specify low-metal mineral premix and protein ingredient inputs. Vitamin-mineral premixes are a documented pathway for aluminum and other trace metal contamination in formula; premix supplier specification and batch testing are the primary control. | Premix origin and specification can drive substantial variation in Al and other metal concentrations; quantified magnitude data not yet ingested from cited sources for this specific lever at the formula level. | — |
| 2 | Sourcing | Specify soy protein concentrate or isolate from suppliers with documented low Cd, Al, and Ni in raw ingredient testing. Soy-based formulas consistently show higher Al and Ni relative to milk-based formulas (documented in multiple cited sources including [[sources/fsa2016-infant-food-formula-metals-survey]] and [[sources/kazi2009-toxic-elements-in-infant-formulae]]). | The cited evidence documents soy vs non-soy systematic differences for Al, Ni, and Cd; quantified lever magnitude at the ingredient-specification level not yet ingested from cited sources. | [[sources/fsa2016-infant-food-formula-metals-survey]]; [[sources/kazi2009-toxic-elements-in-infant-formulae]] |
| 3 | Processing | Specify process water quality: water used for reconstitution of formula concentrate and for processing carries its own metal burden, particularly Pb from older plumbing and Al from water treatment. Processing water testing and specification is a well-established lever. | _Quantified magnitude data not yet ingested from cited sources for water-source contribution to finished formula metal burden._ | — |
| 4 | Processing | Equipment contact surface audit: stainless steel alloys and aluminium processing equipment can contribute Al to the product stream under certain cleaning conditions. Processing equipment audit is a GMP control. | _Quantified magnitude data not yet ingested from cited sources for equipment-contact contribution._ | — |
| 5 | Formulation | Review the soy protein concentrate ingredient specification and consider lower-Al soy protein sources where the cited evidence shows systematic soy > non-soy Al elevation. The UK survey documents soy-formula Al of 2,550 ppb versus 388–488 ppb in non-soy dry formula. | [[sources/fsa2016-infant-food-formula-metals-survey]] reports a roughly 5-fold soy-to-non-soy Al elevation in UK market formulas; quantified magnitude for specification-driven reduction at the soy protein source level not yet ingested. | [[sources/fsa2016-infant-food-formula-metals-survey]] |
| 6 | Testing and QC | Lot-level ICP-MS on incoming soy protein, mineral premix, and finished product. Cadmium in soy-formula is the highest-evidence gap metric (EU soy basket Cd 15.8–18.3 ppb in [[sources/pandelova2012-eu-baby-food-formula-elements]]); lot testing detects outlier batches. | Lot-level testing detects outlier batches before distribution; no quantified detection-power data yet ingested from cited sources for sample-size optimization on the soy Cd pathway. | [[sources/pandelova2012-eu-baby-food-formula-elements]] |
| 7 | Packaging and storage | Not a primary lever for sealed powdered formula under normal storage conditions. Sn migration from non-lacquered cans is a concern for RTF and concentrated liquid formats but not for powdered formula. Specify lacquered or non-metallic can lining for liquid format siblings. | Sn migration is format-specific (liquid > powder); quantified magnitude data not yet ingested from cited sources for formula-specific Sn migration rates. | — |

Agronomic levers: not applicable to this product category as a direct lever. Agronomic interventions on soy crops live upstream on the relevant ingredient pages (see [[ingredients/soy-protein-concentrate]] if that page exists).

Cross-links: [[ingredients/infant-formula-powder]] if it exists; [[ingredients/soy-protein-concentrate]] if it exists; relevant mitigation pages where they exist.

## How standards math uses this page

This page documents what the cited sources report. The row-standard is an aggregate across all contributing sources after basis adjustment and row-fit review — not a decoration on any individual source row — and is set separately under the certification program, not published on this public page.

Citing this page at a single source's maximum value as if it were a threshold justification misreads the evidence architecture: the maximum observed in one study is not the same as a representative value across the full source pool. HMT&C certification threshold decisions are made separately under the certification program and are not published on this public page.

## Historical Recalls/Enforcement

<!-- audience: regulator, educator -->

See the page-level crosswalk above and [[products/regulatory-crosswalk-field-findings]] for current regulatory context; row-specific enforcement events remain pending.

No row-specific regulatory event has been added for this scaffold. <!-- UNCITED: Need agency records or enforcement notices before adding historical recalls or enforcement events; frame any future entries as regulatory events, not brand rankings. -->

<!-- BEGIN: hmi-broad-context-sources -->
## Broad Product Context: Author-Scope Index

<!-- audience: regulator, educator, app -->

The sources below are catalogued as product-context candidates for this row. The "Author-scope row-fit" column states what the authors actually resolved on each axis: matrix (cow milk-based, soy-based, rice-based, non-rice, or unresolved) and format (powder, ready-to-feed liquid, concentrated liquid, dry, or unresolved). A source counts toward this row's evidence pool only once; rows marked "Cross-reference" already appear as direct evidence elsewhere on this page and are not counted again here.

| Source | Title | Source scope | Metals | Author-scope row-fit | Canonical appearance |
| --- | --- | --- | --- | --- | --- |
| [[sources/alfaraji2023-infant-formula-baghdad-minerals]] | The detection of some minerals in infant formula available in... | infant-formula-powder | Pb; Cu | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/alharbi2023-baby-foods-saudi-arabia-heavy-metals]] | Occurrence and dietary exposure assessment of heavy metals in... | infant-formula-powder; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; teething-and-snacks-rice-based | tAs; Cd; Pb | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/alyasiri2024-infant-formula-heavy-metals]] | Detection of Aflatoxin M1 and Several Heavy Metals in Medical... | infant-formula-powder | Pb; Cd; tAs | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/arellano2023-dairy-products-arsenic-argentina]] | Arsenic risk assessment through dairy products ingestion | infant-formula; infant-formula-powder-dairy; dairy-milk-cow; dairy-milk-goat-sheep | tAs | Matrix axis: unresolved (declares infant formula broadly). Format axis: exact (powder). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/astolfi2021-italy-powdered-infant-formula-elements]] | Determination of 40 Elements in Powdered Infant Formulas and... | infant-formula-powder | Al; tAs; Cd; Cr; Mn; Ni; Pb; Sn; Zn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/bair2022-infant-toddler-food-heavy-metals-policy]] | A Narrative Review of Toxic Heavy Metal Content of Infant and... | baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; infant-and-child-foods-master; fruit-purees | tAs; iAs; Pb; Cd; tHg | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/barber2025-baby-food-elements-us]] | Toxic elements in baby and young children's foods in the US a... | infant-and-child-foods-master; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; teething-and-snacks-rice-based | tAs; iAs; Cd; tHg; MeHg; Pb; Tl | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/bfr2020-aluminium-faq-consumer-products]] | FAQs about aluminium in food and products intended for consumers | deodorants; lipstick; toothpaste; sun-suntan-products | Al | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/bfr2022-nickel-dietary-intake-germany-meal]] | Nickel: estimate of long-term intake via food based on the Bf... | snacks-crackers-biscuits; cashews; chocolate | Ni | Matrix axis: unresolved. Format axis: unresolved. Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/cfia2020-toxic-metals-selected-foods-2018-19]] | Toxic Metals in Selected Foods – April 1, 2018 to March 31, 2... | infant-formula-powder; infant-formula-rtf-liquid-non-soy; supplements-protein-collagen-powders; rice-bulk-grain | tAs; Cd; Pb; tHg | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/chekri2019-french-infant-toddler-tds-trace-elements]] | Trace element contents in foods from the first French Total D... | infant-formula; baby-cereals; fruit-purees; fruit-juice-not-canned | Al; Sb; tAs; Cd; Cr; Co; Ni; Sn; V | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/su2020-infant-formula-china-toxic-elements]] | Content and Dietary Exposure Assessment of Toxic Elements in... | infant-formula | Cr; tAs; Cd; Pb | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/collado-lopez2025-heavy-metals-baby-food-formula]] | Concentrations of Heavy Metals in Processed Baby Foods and In... | infant-formula; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; fruit-purees | Pb; Cd; tAs; tHg | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | Cross-reference - section: Why This Category Is High-Risk |
| [[sources/dehghani2020-food-lead-cadmium-mspe]] | Magnetic Multi-Walled Carbon Nanotubes Modified with Polythio... | tea-infusions; rice-bulk-grain; infant-formula-powder; tea | Pb; Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/demir2023-infant-formulas-turkey-toxic-elements]] | Estimated daily intake and health risk assessment of toxic el... | infant-formula-powder; infant-formula-powder-non-soy; infant-formula-dairy | Al; Mn; Co; Cu; Zn; tAs; Se; Cd; Sn; Pb; tHg | Matrix axis: exact (declares non-soy specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/depa2019-baby-food-lead-cadmium]] | Heavy Metals in Baby Foods and Cereal Products | infant-food-general; infant-cereal; infant-formula-powder; infant-formula | Pb; Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/dokhtkkhatibi2024-infant-formula-baby-food-zahedan]] | Investigation of heavy metal concentrations and determination... | infant-formula-powder; infant-cereal; baby-cereals | Pb; Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/durovic2017-human-milk-infant-formula-microelements]] | Determination of Microelements in Human Milk and Infant Formu... | infant-formula-powder; infant-formula-powder-non-soy; infant-formula-dairy | Zn; Fe; Cu | Matrix axis: exact (declares non-soy specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/editor2019-manganese-levels-infant-formula]] | Manganese Levels in Infant Formula and Young Child Nutritiona... | infant-formula-powder-dairy; infant-formula-powder-soy; infant-formula-rtf-dairy; infant-formula-rtf-soy | Mn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa-cadmium-contam-2009]] | Scientific Opinion of the Panel on Contaminants in the Food C... | infant-formula; sunflower-seeds | Cd | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/efsa-lead-contam-2010]] | Scientific Opinion on Lead in Food | infant-formula-powder; infant-and-child-foods-master; bottled-drinking-water; mineral-water | Pb | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa2012-cadmium-dietary-exposure-europe]] | Cadmium dietary exposure in the European population | bread-and-baked-goods; breakfast-cereals; rice-bulk-grain; root-tuber-vegetables | Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa2015-nickel-food-water]] | Scientific Opinion on the risks to public health related to t... | chocolate; coffee; tea; tea-infusions | Ni | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa2024-organoarsenic-species]] | Risk assessment of small organoarsenic species in food | baby-cereals-dry-rice-based; rice-bulk-grain; other-grain-products; rice-snacks-crackers | tAs | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/floresaguilar2022-infant-formula-lead-spe-ce]] | Selective Pb(II)-Imprinted Polymer for Solid Phase Extraction... | infant-formula-powder; infant-formula-powder-non-soy | Pb | Matrix axis: exact (declares non-soy specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/fsanz2011-23rd-australian-total-diet-study]] | The 23rd Australian Total Diet Study | seafood; fresh-fish; canned-fish; shellfish | Al; tAs; iAs; Cd; Pb; tHg; iHg; MeHg | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/garuba2024-heavy-metals-commercial-baby-foods]] | Evaluation of Heavy Metals in Commercial Baby Foods | baby-cereals-dry-rice-based; meat-and-poultry-purees; root-vegetable-purees; fruit-purees | Pb; Cd; tAs; Al; Zn; Cr; Ni | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/gredilla2022-powdered-milk-hazardous-elements]] | A Rapid Routine Methodology Based on Chemometrics to Evaluate... | infant-formula-powder; infant-formula-powder-non-soy; infant-formula-dairy | Li; Al; Mg; Ti; V; Cr; Mn; Fe; Co; Ni; Cu; Zn; tAs; Se; Cd; Sn; Sb; Ba; tHg; Tl; Pb; Mo | Matrix axis: exact (declares non-soy specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/zmudzinska2022-rte-baby-foods-poland]] | Health Safety Assessment of Ready-to-Eat Products Consumed by... | infant-food-ready-to-eat; infant-food-powder; infant-formula | Pb; Cd; As; Hg | Matrix axis: unresolved (declares infant formula broadly). Format axis: exact (powder). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/hopfner2025-infant-formula-dietary-exposure-germany]] | The contribution of infant formula to the food survey-based d... | infant-formula-powder; infant-formula | iAs; Cd; Pb; Cr; Ni; tHg; iHg; Mn; Se; Zn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/houlihan2019-hbbf-whats-in-baby-food]] | What's in My Baby's Food? A National Investigation Finds 95 P... | baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; root-vegetable-purees; non-root-vegetable-purees | tAs; iAs; Pb; Cd; tHg | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | Cross-reference - section: Historical recalls and enforcement |
| [[sources/collado-lopez2025-heavy-metals-baby-food-formula]] | Concentrations of Heavy Metals in Processed Baby Foods and In... | infant-formula; baby-food; mixed-meals-non-rice | As; Cd; Pb; tHg | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup]] | Arsenic, Organic Foods, and Brown Rice Syrup | infant-formula; toddler-formula; rice-containing-products | tAs; iAs | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | Cross-reference - section: Source Evidence Inventory |
| [[sources/igweze2019-trace-metals-infant-formula-nigeria]] | Appropriateness of Essentials Trace Metals in Commonly Consum... | infant-formula | Cr | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/lodico2015-infant-formula-metals]] | Simultaneous Determination of As, Cu, Cr, Se, Sn, Cd, Sb and... | infant-formula | tAs; Cr; Sn; Cd; Pb; Sb | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/lutfullah2014-peshawar-dried-fluid-milk-metals]] | Comparative study of heavy metals in dried and fluid milk in... | infant-formula-powder; infant-formula | Pb; Cd; Cr; Ni; Ca; Mg; Cu; Zn; Fe; Mn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/marques2021-trace-elements-milks-plant-based-drinks]] | Essential and Non-essential Trace Elements in Milks and Plant... | plant-milks-soy-based; plant-milks-rice-based; plant-milks-non-soy-non-rice; infant-formula-powder | Pb; tHg; Ni; U; V | Matrix axis: partial (covers both non-soy and soy without splitting). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/martincarrasco2023-breast-milk-infant-formula-review]] | Comparison between pollutants found in breast milk and infant... | infant-formula-powder; infant-formula-rtf-liquid-non-soy | Pb; Cd; tHg; MeHg; tAs; Al; Cr; Cu; Ni; Zn; Fe; Mn; Co; Sn; Se; Sb | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/meli2024-chemical-characterization-baby-food-italy]] | Chemical characterization of baby food consumed in Italy | infant-formula-powder; fruit-purees; meat-and-poultry-purees; fish-containing-baby-foods | Al; tAs; Cd; tHg; Ni; Pb; Sn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/meyer2018-hydrolysed-rice-formula-arsenic]] | Low inorganic arsenic in hydrolysed-rice formula used for cow... | infant-formula-dairy-free; infant-formula-powder-non-soy | iAs | Matrix axis: exact (declares non-soy specifically). Format axis: exact (powder). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/mielech2021-contamination-food-infants-toddlers]] | Assessment of the Risk of Contamination of Food for Infants a... | infant-formula-powder; infant-food-general; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice | Pb; Cd; tAs; iAs; tHg | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/mumtaz2025-infant-nutrition-trace-metals]] | Occurrence and Risk Evaluation of Trace Metals in Infant Nutr... | infant-formula | Pb; Cd; Ni; Zn; Fe | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/odhiambo2015-infant-formula-nairobi-trace-elements]] | Toxic trace elements in different brands of milk infant formu... | infant-formula-powder; infant-formula-powder-non-soy; infant-formula-dairy; infant-formula-rtf-liquid-non-soy | Al; Cd; Pb; Ni | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/ouyang2022-early-life-microbiota-delivery-feeding]] | Early Life Microbiota - Impact of Delivery Mode and Infant Fe... | infant-formula | not declared | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/rahati2026-infant-formula-baby-food-iran-health-risk]] | Monte Carlo simulation approach for health risk analysis of h... | infant-formula-powder; infant-and-child-foods-master | Pb; Cd; tHg; Al; Cr; Co; Cu; Fe; Mn; Zn; Ba; Sr; Se | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/scheer2017-aluminium-tolerable-intake-toys]] | Final Opinion on tolerable intake of aluminium with regards t... | infant-formula | Al | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food]] | Infants' dietary arsenic exposure during transition to solid... | infant-formula-powder; rice-cereal; fruit-purees; vegetable-purees | iAs; tAs | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | Cross-reference - section: Why This Category Is High-Risk |
| [[sources/soni2024-additives-contaminants-infant-foods-review]] | Food additives and contaminants in infant foods: a critical r... | infant-formula-powder; infant-formula-rtf-liquid-non-soy; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice | Al | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/spungen2024-fda-tds-infant-lead-cadmium]] | Infants' and young children's dietary exposures to lead and c... | infant-formula; root-vegetable-purees; teething-biscuits | Pb; Cd | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/tatsuta2024-mehg-duplicate-diet-children-japan]] | Dietary intake of methylmercury by 0–5 years children using t... | infant-formula-powder; fish-containing-baby-foods; infant-formula; fruit-purees | tHg; MeHg | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/tatsuta2024-mehg-duplicate-diet-children-japan]] | Dietary intake of methylmercury by 0-5 years children using t... | fish-containing-baby-foods; infant-formula-powder; infant-formula-rtf-liquid-non-soy | tHg; MeHg | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/shibata2016-arsenic-rice-cereal-risk-assessment-us]] | Risk Assessment of Arsenic in Rice Cereal and Other Dietary S... | infant-rice-cereal; infant-formula; infant-solid-foods-mixed | iAs | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/unuvar2017-commercial-infant-formula-elements-turkey]] | Determination of Element Concentrations in Commercial Infant... | infant-formula-powder; infant-formula-powder-non-soy; infant-formula-dairy | Al; Pb; Fe; Mg; Zn | Matrix axis: exact (declares non-soy specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/usda-fas2023-china-gb-2762-2022-translation]] | China Releases the Standard for Maximum Levels of Contaminant... | infant-formula-powder; infant-cereal; bottled-drinking-water; mineral-water | Pb; Cd; tHg; MeHg; tAs; iAs; Sn; Ni; Cr | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |

<!-- END: hmi-broad-context-sources -->

<!-- BEGIN: hmi-page-references -->
## References

Works cited in this page's text, in first-appearance order. This is not the full corpus for this page; it is only what the prose above draws on. The complete set of sources is listed under [Sources](#sources) below. Each title links to its source record.

1. [[sources/dabeka1987-canada-infant-formula-lead-cadmium|Lead, cadmium, and fluoride levels in market milk and infant formulas in Canada]]<span class="hmi-ref-meta">Dabeka and McKenzie · Journal of Association of Official Analytical Chemists 70(4):754-757 · 1987 · [doi.org/10.1093/jaoac/70.4.754](https://doi.org/10.1093/jaoac/70.4.754)</span><span class="hmi-ref-tag">Peer-reviewed</span>
2. [[sources/fda2026-infant-formula-toxic-elements-special-survey|Analytical Results for Toxic Elements in Infant Formula, FY2023-FY2025 Special Survey]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA analytical results table · 2026 · [www.fda.gov](https://www.fda.gov/media/192124/download?attachment=)</span><span class="hmi-ref-tag">Dataset</span>
3. [[sources/collado-lopez2025-heavy-metals-baby-food-formula|Concentrations of Heavy Metals in Processed Baby Foods and Infant Formulas Worldwide: A Scoping Review]]<span class="hmi-ref-meta">Sonia Collado-Lopez, Maria Fernanda Rodriguez Hernandez, Rosa Maria Mariscal-Moreno, Martha Maria Tellez-Rojo, Larissa Betanzos-Robledo, Moises Reyes Luna, et al. · Nutrition Reviews · 2025 · [doi.org/10.1093/nutrit/nuaf138](https://doi.org/10.1093/nutrit/nuaf138)</span><span class="hmi-ref-tag">Peer-reviewed</span>
4. [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food|Infants' dietary arsenic exposure during transition to solid food]]<span class="hmi-ref-meta">Signes-Pastor AJ, Cottingham KL, Carey M, Sayarath V, Palys T, Meharg AA, et al. · Scientific Reports 8(1):7114 · 2018 · [doi.org/10.1038/s41598-018-25372-1](https://doi.org/10.1038/s41598-018-25372-1)</span><span class="hmi-ref-tag">Peer-reviewed</span>
5. [[sources/pandelova2012-eu-baby-food-formula-elements|Ca, Cd, Cu, Fe, Hg, Mn, Ni, Pb, Se, and Zn contents in baby foods from the EU market: Comparison of assessed infant intakes with the present safety limits for minerals and trace elements]]<span class="hmi-ref-meta">Pandelova M, Levy Lopez W, Michalke B, and Schramm KW · Journal of Food Composition and Analysis · 2012 · [doi.org/10.1016/j.jfca.2012.04.011](https://doi.org/10.1016/j.jfca.2012.04.011)</span><span class="hmi-ref-tag">Peer-reviewed</span>
6. [[sources/napier2024-wanabana-lead-apple-cinnamon|Childhood Lead Exposure Linked to Apple Cinnamon Fruit Puree Pouches — North Carolina, June 2023–January 2024]]<span class="hmi-ref-meta">Napier MD and et al. · MMWR Morbidity and Mortality Weekly Report · 2024 · [doi.org/10.15585/mmwr.mm7328a2](https://doi.org/10.15585/mmwr.mm7328a2)</span><span class="hmi-ref-tag">Government</span>
7. [[sources/troeschel2024-cinnamon-applesauce-lead|Investigation of Lead and Chromium Exposure After Consumption of Contaminated Cinnamon-Containing Applesauce — United States, November 2023–April 2024]]<span class="hmi-ref-meta">Troeschel AN, Buser MC, Winquist A, Ruckart P, Yeh M, Kuai D, et al. · Morbidity and Mortality Weekly Report (MMWR) · 2024 · [doi.org/10.15585/mmwr.mm7414a2](https://doi.org/10.15585/mmwr.mm7414a2)</span><span class="hmi-ref-tag">Government</span>
8. [[sources/fda-import-alert-99-42-spice-lead|FDA Import Alert 99-42: Detention Without Physical Examination of Spices Due to Lead Contamination]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA Import Alerts · 2024 · [www.accessdata.fda.gov](https://www.accessdata.fda.gov/cms_ia/importalert_1167.html)</span><span class="hmi-ref-tag">Regulation</span>
9. [[sources/houlihan2019-hbbf-whats-in-baby-food|What's in My Baby's Food? A National Investigation Finds 95 Percent of Baby Foods Tested Contain Toxic Chemicals That Lower Babies' IQ, Including Arsenic and Lead]]<span class="hmi-ref-meta">Jane Houlihan and Charlotte Brody · Healthy Babies Bright Futures · 2019 · [www.hbbf.org](https://www.hbbf.org/research/whats-my-babys-food)</span><span class="hmi-ref-tag">NGO</span>
10. [[sources/fda-ctz-Pb-babyfood-2025|Action Levels for Lead in Processed Food Intended for Babies and Young Children: Guidance for Industry]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · U.S. Department of Health and Human Services, Food and Drug Administration, Human Foods Program · 2025 · [www.fda.gov](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-action-levels-lead-processed-food-intended-babies-and-young-children)</span><span class="hmi-ref-tag">Guidance</span>
11. [[sources/fda2020-ias-infant-rice-cereal-guidance|Inorganic Arsenic in Rice Cereals for Infants: Action Level, Guidance for Industry]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · 2020 · [www.fda.gov](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-action-level-inorganic-arsenic-rice-cereals-infants)</span><span class="hmi-ref-tag">Guidance</span>
<!-- END: hmi-page-references -->

<!-- BEGIN: hmi-source-legend -->
## Sources

<p class="hmi-table-note">Source records associated with this topic. Inclusion does not establish that every finding applies to this product or ingredient. References above identify works cited in the text. Additional records await source or bibliographic review and are excluded from this list.</p>

| # | Citation | Year | Type | Used on this page for |
| --- | --- | ---: | --- | --- |
| 1 | [[sources/article2026-packaging-for-whole-milk-powder-and-infant\|Article 2026]]. *Packaging for Whole Milk Powder and Infant*, Peer-reviewed article | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 2 | [[sources/dobrzynska2026-selenium-speciation-infant-formulae\|Dobrzynska et al. 2026]]. *Selenium Concentration and Speciation in Formulae for Infants: Implications for Infant Health*, Foods | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 3 | [[sources/fda2026-infant-formula-toxic-elements-special-survey\|FDA 2026]]. *Analytical Results for Toxic Elements in Infant Formula, FY2023-FY2025 Special Survey*, FDA analytical results table | 2026 | Government dataset | Sample-level prepared-for-feeding concentrations (N=38 soy powder subset) for Pb, Cd, tAs, and tHg |
| 4 | [[sources/largueza2026-milk-formulas-toxic-elements-review\|Largueza et al. 2026]]. *Essential and Potentially Toxic Elements in Commercial Milk Formulas: Health Risk Assessment Through a Systematic Review and Meta-analysis*, Biological Trace Element Research | 2026 | Peer-reviewed | BR/EU/US Al, iAs, tAs, Cd, Co, Cr, Cu, Fe, MeHg, Mn, Ni, Pb, U, Zn occurrence in Systematic review with meta-analysis of 30 observational studies (PRISMA, OSF.IO/2YNKB registered), 18 with pooled meta-analysis data, covering three... (n=30) |
| 5 | [[sources/latif2026-preterm-breastmilk-formula-mineral-profiling\|Latif et al. 2026]]. *Mineral Profiling of Preterm, Term Breast Milk, and Commercial Infant Formula: Evaluating Nutritional Adequacy for Premature Neonates*, Preventive Nutrition and Food Science | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 6 | [[sources/mgbemena2026-nigeria-baby-milk-infant-formula-heavy-metals\|Mgbemena et al. 2026]]. *Nutrient exploration and heavy metal risk assessment of baby milk and infant formulae sold within Umuahia metropolis, Nigeria*, Scientific Reports | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 7 | [[sources/occurrence2026-heavy-metals-in-infant-formula\|Occurrence et al. 2026]]. *Heavy Metals in Infant Formula:*, Peer-reviewed article | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 8 | [[sources/oconnor2026-bioavailability-of-and-us-infant-exposure-to-arsenic\|O’Connor et al. 2026]]. *Bioavailability of and US Infant Exposure to Arsenic, Cadmium, Lead, Mercury, and Per- and Polyfluoroalkyls from Human Milk and Infant Formula: Results from a Series of Systematic Reviews*, Advances in Nutrition 17(2026):100628 | 2026 | Review | Contribution to this topic remains under review; see the source record for its reported scope. |
| 9 | [[sources/oconnor2026-us-infant-exposure-hm-hm-if-systematic-reviews\|O'Connor et al. 2026]]. *Bioavailability of and US Infant Exposure to Arsenic, Cadmium, Lead, Mercury, and Per- and Polyfluoroalkyls from Human Milk and Infant Formula: Results from a Series of Systematic Reviews*, Advances in Nutrition | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 10 | [[sources/rahati2026-infant-formula-baby-food-iran-health-risk\|Rahati et al. 2026]]. *Monte Carlo simulation approach for health risk analysis of heavy metals' contamination in infant formula and food on the Iranian market*, Journal of Health, Population and Nutrition 45:13 | 2026 | Peer-reviewed | IR Pb, Cd, tHg, Al, Cr, Co, Cu, Fe, Mn, Zn, Ba, Sr, Se occurrence in 80 powdered infant formula samples from 8 commercial brands (age strata 0–6 months, 6–12 months, above 1 year)... (n=107) |
| 11 | [[sources/barber2025-baby-food-elements-us\|Barber et al. 2025]]. *Toxic elements in baby and young children's foods in the US and correlation to ingredients*, Food Additives & Contaminants: Part B | 2025 | Peer-reviewed | US tAs, iAs, Cd, tHg, MeHg, Pb, Tl occurrence in Non-targeted 2023 FDA convenience survey of 566 foods intended for babies, young children, pregnant women, and nursing mothers:... (n=566) |
| 12 | [[sources/collado-lopez2025-heavy-metals-baby-food-formula\|Collado-Lopez et al. 2025]]. *Concentrations of Heavy Metals in Processed Baby Foods and Infant Formulas Worldwide: A Scoping Review*, Nutrition Reviews | 2025 | Peer-reviewed | Global scoping review reporting Pb detected in 84% and Cd in 91% of soy-based formula items; primary-protein-source subgroup data |
| 13 | [[sources/dobrzynska2025-milk-formulae-elemental-composition\|Dobrzyńska et al. 2025]]. *Analysis of the Elemental Composition of Milk Formulae: Impact on the Nutritional Status of Infants From Birth to 1 Year of Age*, Biological Trace Element Research | 2025 | Peer-reviewed | PL/EU tAs, Cd, tHg, Ni, Sn, Cr, Co, Cu, Mn occurrence in All powdered milk formulae available on the Polish market 2019-2023 for infants up to 12 months of age:... (n=149) |
| 14 | [[sources/hopfner2025-infant-formula-dietary-exposure-germany\|Höpfner et al. 2025]]. *The contribution of infant formula to the food survey-based dietary exposure of nine selected elements*, Journal of Environmental Exposure Assessment | 2025 | Peer-reviewed | DE/EU iAs, Cd, Pb, Cr, Ni, tHg, iHg, Mn, Se, Zn occurrence in German infants (0.5 to <1 year, n=51) and toddlers (1 to <3 years, n=63) consuming infant formula, from... (n=114) |
| 15 | [[sources/mumtaz2025-infant-nutrition-trace-metals\|Mumtaz et al. 2025]]. *Occurrence and Risk Evaluation of Trace Metals in Infant Nutrition Sources in Rural and Urban Multan, Pakistan*, Food and Nutrition Insights | 2025 | Peer-reviewed | PK Pb, Cd, Ni, Zn, Fe occurrence in infant nutrition sources from rural and urban Multan, Pakistan |
| 16 | [[sources/salem2025-bani-waleed-infant-formula-metals\|Salem et al. 2025]]. *Assessment of Heavy Metal Contamination in Baby Formulas in Bani Waleed City/Libya*, Libyan Journal of Medical and Applied Sciences 2025, 3(2): 121-124 | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 17 | [[sources/thoerig2025-arsenic-cadmium-lead-mercury-hm-if-us-systematic-review\|Thoerig et al. 2025]]. *Assessment of arsenic, cadmium, lead, mercury, and per- and polyfluoroalkyl substances concentrations in human milk and infant formula in the United States: a systematic review*, The American Journal of Clinical Nutrition | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 18 | [[sources/thoerig2025-toxic-elements-pfas-human-milk-formula-systematic-review\|Thoerig et al. 2025]]. *Assessment of arsenic, cadmium, lead, mercury, and per- and polyfluoroalkyl substances concentrations in human milk and infant formula in the United States: a systematic review*, The American Journal of Clinical Nutrition 122 (2025) 1006-1026 | 2025 | Peer-reviewed | US systematic review of As, Cd, Pb, Hg in human milk and infant formula through 2024–2025; includes soy-formula evidence |
| 19 | [[sources/alyasiri2024-infant-formula-heavy-metals\|Alyasiri 2024]]. *Detection of Aflatoxin M1 and Several Heavy Metals in Medical Infant Milk Formula Sold in Iraqi Markets*, International Journal of Pharmaceutical and Bio-Medical Science | 2024 | Peer-reviewed | IQ Pb, Cd occurrence in medical infant milk formula sold in Iraqi markets |
| 20 | [[sources/authors2015-toxic-trace-elements-in-meat-and-meat-products\|Chen et al. 2024]]. *Toxic Trace Elements in Meat and Meat Products Across Asia:*, Foods | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 21 | [[sources/cantoral2024-lead-levels-mexican-foods\|Cantoral et al. 2024]]. *Lead Levels in the Most Consumed Mexican Foods: First Monitoring Effort*, Toxics | 2024 | Peer-reviewed | Mexico City market Pb monitoring; soy infant formula exceeded FAO/WHO ML for Pb, directly relevant to this row |
| 22 | [[sources/dokhtkkhatibi2024-infant-formula-baby-food-zahedan\|Khatibi et al. 2024]]. *Investigation of heavy metal concentrations and determination of estimated daily intake and health risk index infant formula and baby foods in Zahedan in 2020*, Sigma Journal of Engineering and Natural Sciences 42(2): 614-620 | 2024 | Peer-reviewed | IR Pb, Cd occurrence in 18 brands of powdered infant milk formula and 7 brands of baby cereals available in Zahedan, Sistan and... (n=25) |
| 23 | [[sources/efsa2024-organoarsenic-species\|EFSA 2024]]. *Risk assessment of small organoarsenic species in food*, EFSA Journal | 2024 | Government report | EU tAs occurrence in 1,260 analytical results on DMA(V) and 988 on MMA(V) submitted to the EFSA Data Warehouse covering sampling years... (n=2248) |
| 24 | [[sources/garuba2024-heavy-metals-commercial-baby-foods\|Garuba et al. 2024]]. *Evaluation of Heavy Metals in Commercial Baby Foods*, Archives of Food and Nutritional Science | 2024 | Peer-reviewed | US Pb, Cd, tAs, Al, Zn, Cr, Ni occurrence in 10 commercial baby and toddler food products across 7 anonymized brands, purchased from a local retail store in... (n=10) |
| 25 | [[sources/meli2024-chemical-characterization-baby-food-italy\|Meli et al. 2024]]. *Chemical characterization of baby food consumed in Italy*, PLOS ONE | 2024 | Peer-reviewed | European baby-food and powdered-milk Al, tAs, Cd, tHg, Ni, Pb, Sn analytical context (powder format exact; soy/non-soy not split) |
| 26 | [[sources/rabiu2024-gusau-infant-formulas-children-foods-metals\|Rabiu et al. 2024]]. *Assessment of the Risk of Heavy Metals Contamination in Infant Formulas and Children Food Products Available in Gusau, Zamfara State, Nigeria*, International Journal of Science for Global Sustainability (IJSGS) 10(2), 2024 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 27 | [[sources/soni2024-additives-contaminants-infant-foods-review\|Soni et al. 2024]]. *Food additives and contaminants in infant foods: a critical review of their health risk, trends and recent developments*, Food Production, Processing and Nutrition | 2024 | Peer-reviewed | US/EU/IN Al occurrence in Narrative review of food additives and contaminants in infant foods; no original measurements. Synthesizes EFSA opinions, US FDA... |
| 28 | [[sources/soto-ocana2024-metal-availability-early-life-microbiome\|Ocaña et al. 2024]]. *Metal availability shapes early life microbial ecology and community succession*, mBio 15(7):e00854-24 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 29 | [[sources/spungen2024-fda-tds-infant-lead-cadmium\|Spungen et al. 2024]]. *Infants' and young children's dietary exposures to lead and cadmium: FDA total diet study 2018-2020*, Food Additives & Contaminants: Part A | 2024 | Peer-reviewed | FDA Total Diet Study 2018–2020 infant Pb and Cd dietary exposure estimates including infant formula as a dietary contributor |
| 30 | [[sources/tatsuta2024-mehg-duplicate-diet-children-japan\|Tatsuta et al. 2024]]. *Dietary intake of methylmercury by 0–5 years children using the duplicate diet method in Japan*, Environmental Health and Preventive Medicine | 2024 | Peer-reviewed | Japanese duplicate-diet MeHg and tHg intake in children 0–5 years; formula-milk stage MeHg baseline context |
| 31 | [[sources/alfaraji2023-infant-formula-baghdad-minerals\|ASAR 2023]]. *The detection of some minerals in infant formula available in local markets*, Iraqi Journal of Market Research and Consumer Protection | 2023 | Peer-reviewed | IQ Pb, Cu occurrence in Powdered infant formula samples collected from local markets in Baghdad Governorate, Iraq, July-August 2021 (n=10) |
| 32 | [[sources/alharbi2023-baby-foods-saudi-arabia-heavy-metals\|Alharbi et al. 2023]]. *Occurrence and dietary exposure assessment of heavy metals in baby foods in the Kingdom of Saudi Arabia*, Food Science & Nutrition | 2023 | Peer-reviewed | SA tAs, Cd, Pb occurrence in 111 commercially available baby food products collected from pharmacies and main markets in Riyadh, Jeddah, and Dammam (Kingdom... (n=111) |
| 33 | [[sources/arellano2023-dairy-products-arsenic-argentina\|Arellano et al. 2023]]. *Arsenic risk assessment through dairy products ingestion*, Arsenic in the Environment: Bridging Science to Practice for Sustainable Development | 2023 | Conference proceedings | AR tAs occurrence in Raw bovine, caprine, and ovine milk from 37 farms in Cordoba and Buenos Aires provinces, plus market commercial... (n=157) |
| 34 | [[sources/barca2023-a-comprehensive-review-on-infant\|Barca et al. 2023]]. *A comprehensive review on infant*, Peer-reviewed article | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 35 | [[sources/demir2023-infant-formulas-turkey-toxic-elements\|Demir et al. 2023]]. *Estimated daily intake and health risk assessment of toxic elements in infant formulas*, British Journal of Nutrition | 2023 | Peer-reviewed | TR/EU Al, Mn, Co, Cu, Zn, tAs, Se, Cd, Sn, Pb, tHg occurrence in 72 powdered cow-milk-based infant formula products from 16 anonymized brands in Turkiye, covering 0-6 month infant formula, follow-on... (n=72) |
| 36 | [[sources/eu2023-915-lead-infant-young-child-foods\|EU 2023]]. *Commission Regulation (EU) 2023/915 — Lead Maximum Levels for Infant and Young-Child Foods*, Official Journal of the European Union / EUR-Lex consolidated regulation | 2023 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 37 | [[sources/july2023-arsenic-contamination-in-rice-radiation-and-chemical-methods\|/ 2023]]. *Arsenic contamination in rice, radiation and chemical methods*, Peer-reviewed article | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 38 | [[sources/martincarrasco2023-breast-milk-infant-formula-review\|Martín-Carrasco et al. 2023]]. *Comparison between pollutants found in breast milk and infant formula in the last decade: A review*, Science of the Total Environment | 2023 | Peer reviewed review | EU/MA/NG Pb, Cd, tHg, MeHg, tAs, Al, Cr, Cu, Ni, Zn, Fe, Mn, Co, Sn, Se, Sb occurrence in Narrative review of 65 breast-milk studies and 73 infant-formula studies published 2012–2022, covering metals, heat-treatment products, pharmaceuticals, mycotoxins,... |
| 39 | [[sources/ozturk2023-kirsehir-infant-formula-elements\|Ozturk et al. 2023]]. *Assessment of some element content and potential health risks in infant formulas available in Turkish markets*, Turkish Journal of Analytical Chemistry 5(1):17-24 | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 40 | [[sources/shawahna2023-breastmilk-cadmium-levels-and-estimated\|Shawahna et al. 2023]]. *Breastmilk cadmium levels and estimated*, Peer-reviewed article | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 41 | [[sources/usda-fas2023-china-gb-2762-2022-translation\|USDA 2023]]. *China Releases the Standard for Maximum Levels of Contaminants in Foods (USDA FAS GAIN Report CH2023-0040, unofficial translation of GB 2762-2022)*, USDA Foreign Agricultural Service, Global Agricultural Information Network (GAIN), Report Number CH2023-0040 | 2023 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 42 | [[sources/bair2022-infant-toddler-food-heavy-metals-policy\|Bair 2022]]. *A Narrative Review of Toxic Heavy Metal Content of Infant and Toddler Foods and Evaluation of United States Policy*, Frontiers in Nutrition | 2022 | Peer-reviewed | US/EU tAs, iAs, Pb, Cd, tHg occurrence in Narrative review; no original measurements. Synthesizes US Congressional Subcommittee on Economic and Consumer Policy findings (Feb 2021 and... |
| 43 | [[sources/bfr2022-nickel-dietary-intake-germany-meal\|BfR 2022]]. *Nickel: estimate of long-term intake via food based on the BfR MEAL Study*, BfR Communication No. 033/2022 | 2022 | Government report | DE/EU Ni occurrence in 840 food pools from 356 foods representing 90%+ of German food consumption; adults and adolescents N=13,926 (NVS II,... (n=840) |
| 44 | [[sources/floresaguilar2022-infant-formula-lead-spe-ce\|Flores-Aguilar et al. 2022]]. *Selective Pb(II)-Imprinted Polymer for Solid Phase Extraction in the Trace Determination of Lead in Infant Formula by Capillary Electrophoresis*, Journal of the Mexican Chemical Society | 2022 | Peer-reviewed | MX Pb occurrence in Twenty commercial infant formula samples analyzed for Pb after reconstitution according to manufacturer instructions; positive samples are reported... (n=20) |
| 45 | [[sources/gredilla2022-powdered-milk-hazardous-elements\|Gredilla et al. 2022]]. *A Rapid Routine Methodology Based on Chemometrics to Evaluate the Toxicity of Commercial Infant Milks Due to Hazardous Elements*, Food Analytical Methods | 2022 | Peer-reviewed | BR/CO Li, Al, Mg, Ti, V, Cr, Mn, Fe, Co, Ni, Cu, Zn, tAs, Se, Cd, Sn, Sb, Ba, tHg, Tl, Pb, Mo occurrence in Twelve commercial powdered milk formulas purchased in representative cities of Brazil and Colombia: nine child/infant milks and three... (n=12) |
| 46 | [[sources/ouyang2022-early-life-microbiota-delivery-feeding\|Ouyang et al. 2022]]. *Early Life Microbiota — Impact of Delivery Mode and Infant Feeding*, Comprehensive Gut Microbiota, Volume 2 (Elsevier), Chapter 2.03, pp. 25-38 | 2022 | Review | This **B-tier review chapter** from Elsevier's *Comprehensive Gut Microbiota* Volume 2 synthesizes ~75 cited primary studies on infant gut microbiome... |
| 47 | [[sources/astolfi2021-italy-powdered-infant-formula-elements\|Astolfi et al. 2021]]. *Determination of 40 Elements in Powdered Infant Formulas and Related Risk Assessment*, International Journal of Environmental Research and Public Health | 2021 | Peer-reviewed | Italian powdered infant formula occurrence for Al, tAs, Cd, Cr, Ni, Pb, Sn (n=22; powder format exact; soy/non-soy not split) |
| 48 | [[sources/eu-2021-1323-cadmium-foodstuffs-amendment\|EU 2021]]. *Commission Regulation (EU) 2021/1323 of 10 August 2021 amending Regulation (EC) No 1881/2006 as regards maximum levels of cadmium in certain foodstuffs*, Official Journal of the European Union (OJ L 288, 11.8.2021, p. 13–18) | 2021 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 49 | [[sources/karimidehcheshmeh2021-iran-infant-formula-lead-cadmium\|Karimi et al. 2021]]. *Evaluation of Aflatoxin M1 and Heavy Metal in Raw Materials and Infant Formula Produced in Pegah Dairy Plants, IRAN*, Journal of Chemical Health Risks (2021) 11(1), 55-62 | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 50 | [[sources/marques2021-trace-elements-milks-plant-based-drinks\|Marques et al. 2021]]. *Essential and Non-essential Trace Elements in Milks and Plant-Based Drinks*, Biological Trace Element Research | 2021 | Peer-reviewed | Spain cow milk, follow-on formula, and plant-based drinks Pb, tHg, Ni, U occurrence; broad infant-formula context only |
| 51 | [[sources/may2021-journal-of-animal-science-2021-vol-99-no\|May 2021]]. *Journal of Animal Science, 2021, Vol. 99, No. 6, 1–10*, Peer-reviewed article | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 52 | [[sources/mielech2021-contamination-food-infants-toddlers\|Mielech et al. 2021]]. *Assessment of the Risk of Contamination of Food for Infants and Toddlers*, Nutrients | 2021 | Review | PL/NO/US Pb, Cd, tAs, iAs, tHg occurrence in Narrative literature review of 83 publications (2004–2021, mainly October 2020–March 2021 search window) on contaminants in foods for... |
| 53 | [[sources/rothstein2021-vulnerable-families-and-costly-formula-a\|Rothstein et al. 2021]]. *Vulnerable families and costly formula: a*, Peer-reviewed article | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 54 | [[sources/state2021-health-risk-evaluation-of-selected-heavy-metals-in\|State et al. 2021]]. *Health Risk Evaluation of Selected Heavy Metals in Infant Nutrition Formula in Cross*, Peer-reviewed article | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 55 | [[sources/bfr2020-aluminium-faq-consumer-products\|BfR 2020]]. *FAQs about aluminium in food and products intended for consumers*, BfR FAQ of 20 July 2020 | 2020 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 56 | [[sources/cfia2020-toxic-metals-selected-foods-2018-19\|CFIA 2020]]. *Toxic Metals in Selected Foods – April 1, 2018 to March 31, 2019: Food chemistry – Targeted surveys – Final report*, Canadian Food Inspection Agency | 2020 | Government report | CA tAs, Cd, Pb, tHg occurrence in Retail food samples (bran products, infant formula, meal replacement beverages, protein powders, rice products) collected from 6 Canadian... (n=985) |
| 57 | [[sources/dehghani2020-food-lead-cadmium-mspe\|Zahra et al. 2020]]. *Magnetic Multi-Walled Carbon Nanotubes Modified with Polythiophene as a Sorbent for Simultaneous Solid Phase Microextraction of Lead and Cadmium from Water and Food Samples*, Analytical and Bioanalytical Chemistry Research | 2020 | Peer-reviewed | IR Pb, Cd occurrence in Black tea, rice, infant dry formula milk, and cow milk samples purchased in Yazd, Iran (n=5) |
| 58 | [[sources/igweze2020-al-as-hg-infant-formula-nigeria\|Igweze et al. 2020]]. *Public Health and Paediatric Risk Assessment of Aluminium, Arsenic and Mercury in Infant Formulas Marketed in Nigeria*, Sultan Qaboos University Medical Journal 20(1):e63-e70 | 2020 | Peer-reviewed | Nigeria market infant formula Al, tAs, tHg concentrations; milk-based and cereal-based subsets (soy not resolved) |
| 59 | [[sources/chekri2019-french-infant-toddler-tds-trace-elements\|Chekri et al. 2019]]. *Trace element contents in foods from the first French Total Diet Study on infants and toddlers*, Journal of Food Composition and Analysis | 2019 | Peer-reviewed | French TDS Al, tAs, Cd, Cr, Ni, Sn mean and max in infant formula as consumed; broad formula context (soy/non-soy not split) |
| 60 | [[sources/depa2019-baby-food-lead-cadmium\|Depa 2019]]. *Heavy Metals in Baby Foods and Cereal Products*, Turkish Journal of Computer and Mathematics Education | 2019 | Peer-reviewed | Pb, Cd occurrence in Baby foods and cereal products, including milk powder and cereal-based products (n=63) |
| 61 | [[sources/depaiva2019-baby-food-infant-formula-inorganic-contaminants\|Paiva et al. 2019]]. *Occurrence and determination of inorganic contaminants in baby food and infant formula*, Current Opinion in Food Science | 2019 | Peer reviewed review | global/BR/CN tAs, iAs, Cd, Pb, Al, Cu, tHg, MeHg, Zn, Ni occurrence in Baby foods and infant formulas, including infant formula, follow-on formula, cereals, purees, teething biscuits, rice-based baby foods, and... (n=Review article; multiple cited studies) |
| 62 | [[sources/editor2019-manganese-levels-infant-formula\|Editor 2019]]. *Manganese Levels in Infant Formula and Young Child Nutritional Beverages in the United States and France*, Unknown | 2019 | Journal article | US/FR Mn occurrence in Commercial infant formulas and nutritional beverages marketed in the United States and France (n=Unknown) |
| 63 | [[sources/frisbie2019-manganese-infant-formula-beverages\|Frisbie et al. 2019]]. *Manganese levels in infant formula and young child nutritional beverages in the United States and France: Comparison to breast milk and regulations*, PLOS ONE | 2019 | Peer-reviewed | US/FR/EU Mn occurrence in 44 infant formulas and young-child nutritional beverage products purchased in the United States (n=25) and France (n=19), selected... (n=44) |
| 64 | [[sources/gardener2019-pb-cd-us-infant-formula-baby-foods\|Gardener et al. 2019]]. *Lead and cadmium contamination in a large sample of United States infant formulas and baby foods*, Science of the Total Environment | 2019 | Peer-reviewed | US Pb, Cd occurrence in 564 US baby food and infant formula products purchased from Denver CO area retail, online, and direct-to-consumer channels;... (n=564) |
| 65 | [[sources/houlihan2019-hbbf-whats-in-baby-food\|Houlihan et al. 2019]]. *What's in My Baby's Food? A National Investigation Finds 95 Percent of Baby Foods Tested Contain Toxic Chemicals That Lower Babies' IQ, Including Arsenic and Lead*, Healthy Babies Bright Futures | 2019 | Nonprofit | US tAs, iAs, Pb, Cd, tHg occurrence in 168 commercial baby food containers, 61 brands, 13 food types; purchased from 14 US metropolitan areas and 15... (n=168) |
| 66 | [[sources/kuznetsova2019-milk-infant-formulas-heavy-metals\|Kuznetsova et al. 2019]]. *Heavy metals in milk infant formulas*, Food Science and Technology | 2019 | Peer-reviewed | UA/BY/PL Pb, Cu, Zn occurrence in Seven dry milk formula products labeled for infants from 6 months to 1 year, developed/manufactured in Ukraine, Belarus,... (n=7) |
| 67 | [[sources/vella2019-malta-infant-foods-formulae-metals\|Vella et al. 2019]]. *Consumption of Minerals, Toxic Metals and Hydroxymethylfurfural: Analysis of Infant Foods and Formulae*, Toxics 2019, 7, 33 | 2019 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 68 | [[sources/bfr2018-infant-food-cadmium-lead\|BfR 2018]]. *EU maximum levels for cadmium in food for infants and young children sufficient - Exposure to lead should fundamentally be reduced to the achievable minimum*, BfR Opinion No. 026/2018 | 2018 | Government report | DE/EU Cd, Pb occurrence in BfR assessment of German Federal Control Plan 2015 and Monitoring 2015 occurrence data for foods for infants and... (n=522) |
| 69 | [[sources/meyer2018-hydrolysed-rice-formula-arsenic\|Meyer et al. 2018]]. *Low inorganic arsenic in hydrolysed-rice formula used for cow's milk protein allergy*, Pediatric Allergy and Immunology | 2018 | Peer-reviewed | iAs in EU hydrolysed rice formulas for cow-milk-allergic infants; provides iAs contrast vs conventional (soy) formula baselines |
| 70 | [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food\|Signes-Pastor et al. 2018]]. *Infants' dietary arsenic exposure during transition to solid food*, Scientific Reports 8(1):7114 | 2018 | Peer-reviewed | US infant iAs and tAs biomarker increase at weaning; formula arsenic as pre-weaning baseline; powder format but soy/non-soy not split |
| 71 | [[sources/dominguez2017-tenerife-infant-formula-metals\|Domínguez et al. 2017]]. *Essential and Toxic Metals in Infant Formula from the European Community*, Open Access Journal of Toxicology 2(2):555585 | 2017 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 72 | [[sources/durovic2017-human-milk-infant-formula-microelements\|Durovic et al. 2017]]. *Determination of Microelements in Human Milk and Infant Formula Without Digestion by ICP-OES*, Acta Chimica Slovenica | 2017 | Peer-reviewed | ME/RS Zn, Fe, Cu occurrence in 28 mature human milk samples from lactating mothers and 15 powdered infant formula units representing five formula products... (n=43) |
| 73 | [[sources/scheer2017-aluminium-tolerable-intake-toys\|SCHEER 2017]]. *Final Opinion on tolerable intake of aluminium with regards to adapting the migration limits for aluminium in toys*, Scientific Committee on Health, Environmental and Emerging Risks (SCHEER), European Commission | 2017 | Government report | EU Al occurrence in Review of regulatory opinions and dietary exposure data for children and adults |
| 74 | [[sources/unuvar2017-commercial-infant-formula-elements-turkey\|Unuvar et al. 2017]]. *Determination of Element Concentrations in Commercial Infant Formulas Using Atomic Absorption Spectrometry*, Atomic Spectroscopy | 2017 | Peer-reviewed | TR Al, Pb, Fe, Mg, Zn occurrence in Twenty commercial infant formula samples from five manufacturers, purchased from pharmacies and supermarkets in Malatya, Turkey and grouped... (n=20) |
| 75 | [[sources/anses2016-eati-infant-tds-inorganic-compounds\|Agence nationale de securite sanitaire de l'alimentation 2016]]. *Etude de l'alimentation totale infantile (EATi), Tome 2, Partie 2: Composes inorganiques*, ANSES | 2016 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 76 | [[sources/fsa2016-infant-food-formula-metals-survey\|FSA 2016]]. *Survey of metals in commercial infant foods, infant formula and non-infant specific foods*, UK Food Standards Agency report FS102048 | 2016 | Government report | UK dry soy-based formula category values for Al (2550 ppb), Cd (11 ppb), iAs (4.6 ppb), tAs (7 ppb), Ni (200 ppb), and Pb |
| 77 | [[sources/pacquette2016-icp-ms-as-cd-hg-pb-infant-formula-validation\|Pacquette et al. 2016]]. *Simultaneous Determination of Arsenic, Cadmium, Mercury, and Lead in Raw Ingredients, Nutritional Products, and Infant Formula by Inductively Coupled Plasma Mass Spectrometry: Single-Laboratory Validation*, Journal of AOAC International, Vol. 99, No. 3, pp. 766-779 | 2016 | Peer-reviewed | ICP-MS method validation for As, Cd, Hg, Pb in soy and non-soy infant formula; analytical basis document for occurrence surveys |
| 78 | [[sources/abdelkhalek2015-mansoura-milk-powder-infant-formula-metals\|Abdelkhalek et al. 2015]]. *Assessment of Heavy Metals Residues in Milk Powder and Infant Milk Formula Sold in Mansoura City, Egypt*, Alexandria Journal of Veterinary Sciences 2015, 47: 71-77 | 2015 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 79 | [[sources/carignan2015-arsenic-exposure-breastfed-formula-fed-infants\|Carignan et al. 2015]]. *Estimated Exposure to Arsenic in Breastfed and Formula-Fed Infants in a United States Cohort*, Environmental Health Perspectives, Vol. 123, No. 5, pp. 500-506 | 2015 | Peer-reviewed | US NHBCS infant iAs and tAs biomarkers by feeding mode; soy formula included in the formula-fed cohort |
| 80 | [[sources/efsa2015-nickel-food-water\|EFSA 2015]]. *Scientific Opinion on the risks to public health related to the presence of nickel in food and drinking water*, EFSA Journal 2015;13(2):4002, 202 pp. | 2015 | Government report | EU Ni occurrence in 18,885 food samples and 25,700 drinking water samples (final dataset after exclusions) submitted to EFSA from 15 European... (n=18885) |
| 81 | [[sources/lodico2015-infant-formula-metals\|Lo et al. 2015]]. *Simultaneous Determination of As, Cu, Cr, Se, Sn, Cd, Sb and Pb Levels in Infant Formulas by ICP-MS after Microwave-Assisted Digestion: Method Validation*, Journal of Environmental & Analytical Toxicology | 2015 | Peer-reviewed | IT tAs, Cr, Sn, Cd, Pb, Sb occurrence in infant formula samples analyzed during ICP-MS method validation |
| 82 | [[sources/mania2015-toxic-elements-infant-food-poland\|Mania et al. 2015]]. *Toxic Elements in Commercial Infant Food, Estimated Dietary Intake, and Risk Assessment in Poland*, Polish Journal of Environmental Studies | 2015 | Peer-reviewed | PL/EU Pb, Cd, tAs, tHg occurrence in Approximately 1,000 commercial infant-food samples collected from retail markets in all Polish provinces during the 2009-2013 sanitary-epidemiological monitoring... (n=1000) |
| 83 | [[sources/odhiambo2015-infant-formula-nairobi-trace-elements\|Odhiambo et al. 2015]]. *Toxic trace elements in different brands of milk infant formulae in Nairobi market, Kenya*, African Journal of Food Science | 2015 | Peer-reviewed | KE Al, Cd, Pb, Ni occurrence in Seven imported cow-milk infant formula powder products for infants aged 0-6 months, purchased from stores in Nairobi County,... (n=7) |
| 84 | [[sources/efsa2014-dietary-exposure-iAs\|EFSA 2014]]. *Dietary exposure to inorganic arsenic in the European population*, EFSA Journal 2014;12(3):3597 | 2014 | Government report | EU iAs, tAs concentrations (n=103773) |
| 85 | [[sources/fsa2014-infant-foods-metals\|FSA 2014]]. *Survey of metals and other elements in commercial infant foods, infant formula and non-infant specific foods*, Food Standards Agency report | 2014 | Government report | GB Al, Sb, tAs, iAs, Cd, Cr, Cu, Pb, Mn, tHg, Ni, Se, Sn, Zn occurrence in Forty-seven infant formula samples, 200 commercial infant foods, and 50 composite 'other foods' samples purchased from UK retail... (n=297) |
| 86 | [[sources/lutfullah2014-peshawar-dried-fluid-milk-metals\|Lutfullah et al. 2014]]. *Comparative study of heavy metals in dried and fluid milk in Peshawar by atomic absorption spectrophotometry*, The Scientific World Journal | 2014 | Peer-reviewed | Pakistan dried infant formula Pb, Cd, Cr, Ni occurrence by AAS; powder format exact, soy/non-soy not split; broad powder context |
| 87 | [[sources/chuchu2013-aluminium-in-infant-formulas\|Chuchu et al. 2013]]. *The aluminium content of infant formulas remains too high*, BMC Pediatrics | 2013 | Peer-reviewed | Al in UK powdered infant formulas including 2 soy-powder products; 656–756 ppb prepared estimate from powder for the soy subset |
| 88 | [[sources/cot2013-uk-aluminium-infant-diet\|UK Committee on Toxicity 2013]]. *Statement on the potential risks from aluminium in the infant diet*, Committee on Toxicity (COT), Statement 2013/01, June 2013 | 2013 | Government report | UK Al occurrence in Synthesis of UK Drinking Water Inspectorate 2011 tap-water survey (n=42,400 England/Wales, n=1,730 Northern Ireland, n=5,020 Scotland); FSA 2006... |
| 89 | [[sources/efsa2012-cadmium-dietary-exposure-europe\|EFSA 2012]]. *Cadmium dietary exposure in the European population*, EFSA Journal 2012;10(1):2551 | 2012 | Government report | EU Cd occurrence in Cadmium occurrence results in food submitted to EFSA from 22 EU Member States, 3 European Economic Area or... (n=178541) |
| 90 | [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup\|Jackson et al. 2012]]. *Arsenic, Organic Foods, and Brown Rice Syrup*, Environmental Health Perspectives | 2012 | Peer-reviewed | tAs in soy toddler formula with organic brown rice syrup (1.5–2.5× the 10 µg/L drinking-water standard); highlights rice-syrup arsenic pathway in soy formula |
| 91 | [[sources/jackson2012-arsenic-speciation-infant-formulas-first-foods\|Jackson et al. 2012]]. *Arsenic concentration and speciation in infant formulas and first foods*, Pure and Applied Chemistry, Vol. 84, No. 2, pp. 215-223 | 2012 | Peer-reviewed | US iAs and tAs speciation in soy and non-soy infant formulas by HPLC-ICP-MS; one of few primary sources with sample-level speciation data for soy formula |
| 92 | [[sources/pandelova2012-eu-baby-food-formula-elements\|Pandelova et al. 2012]]. *Ca, Cd, Cu, Fe, Hg, Mn, Ni, Pb, Se, and Zn contents in baby foods from the EU market: Comparison of assessed infant intakes with the present safety limits for minerals and trace elements*, Journal of Food Composition and Analysis | 2012 | Peer-reviewed | EU pooled soy formula baskets Cd (15.8–18.3 ppb) and Pb (20.1–30.5 ppb); soy basket higher than milk-formula basket for both analytes |
| 93 | [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum\|Dabeka et al. 2011]]. *Lead, cadmium and aluminum in Canadian infant formulae, oral electrolytes and glucose solutions*, Food Additives & Contaminants: Part A | 2011 | Peer-reviewed | Canadian soy-based formula as-consumed summary statistics for Al (n=15: mean 733, median 713, max 1461 ppb), Cd, and Pb |
| 94 | [[sources/fsanz2011-23rd-australian-total-diet-study\|Zealand 2011]]. *The 23rd Australian Total Diet Study*, Food Standards Australia New Zealand | 2011 | Government report | AU/NZ Al, tAs, iAs, Cd, Pb, tHg, iHg, MeHg occurrence in Ninety-two Australian foods and beverages, including tap and bottled water, represented by 570 composite samples; each composite used... (n=570) |
| 95 | [[sources/burrell2010-aluminium-in-infant-formulas\|Burrell et al. 2010]]. *There is (still) too much aluminium in infant formulas*, BMC Pediatrics | 2010 | Peer-reviewed | Al in UK infant formulas including 1 soy powder; 629 ppb prepared estimate for the soy powder product |
| 96 | [[sources/efsa-lead-contam-2010\|EFSA 2010]]. *Scientific Opinion on Lead in Food*, EFSA Journal 2010;8(4):1570 | 2010 | Government report | EU Pb occurrence in Aggregated EU occurrence data: 94,126 quantified analytical results across 14 Member States, Norway and three commercial operators (2003–2009),... (n=94126) |
| 97 | [[sources/efsa-cadmium-contam-2009\|EFSA 2009]]. *Scientific Opinion of the Panel on Contaminants in the Food Chain on a request from the European Commission on cadmium in food*, The EFSA Journal | 2009 | Government report | Cadmium toxicology and EU TWI regulatory context; soy formula cadmium exposure within EFSA infant exposure scenarios |
| 98 | [[sources/kazi2009-toxic-elements-in-infant-formulae\|Kazi et al. 2009]]. *Determination of toxic elements in infant formulae by using electrothermal atomic absorption spectrometer*, Food and Chemical Toxicology | 2009 | Peer-reviewed | Pakistan soy-based infant formula dried-powder Al, Cd, and Pb concentrations (n=4 soy rows; mean Al 2270 ppb, max 2720 ppb) |
| 99 | [[sources/jecfa-67th-aluminium-methylmercury-2007\|JECFA 2007]]. *Evaluation of certain food additives and contaminants — Sixty-seventh report of the Joint FAO/WHO Expert Committee on Food Additives*, WHO Technical Report Series 940 (Sixty-seventh meeting of JECFA, Rome, 20-29 June 2006) | 2007 | Government report | international Al, MeHg, tHg occurrence in Aluminium: total dietary exposure derived from market-basket and duplicate-diet surveys in adults (France, Germany, UK, USA, China), Total... |
| 100 | [[sources/cot2003-infant-food-metals\|Committee on Toxicity of 2003]]. *COT statement on a survey of metals in infant food*, Committee on Toxicity statement | 2003 | Government report | GB Al, Sb, tAs, Cd, Cr, Cu, Pb, tHg, Ni, Se, Sn, Zn occurrence in Commercial UK baby foods and formulae, including infant formulae, manufactured baby foods, desserts, rusks, and infant drinks, surveyed... (n=189) |
| 101 | [[sources/scelfo2000-lead-calcium-supplements\|Scelfo et al. 2000]]. *Lead in Calcium Supplements*, Environmental Health Perspectives 108(4): 309–313 | 2000 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 102 | [[sources/dabeka1987-canada-infant-formula-lead-cadmium\|Dabeka et al. 1987]]. *Lead, cadmium, and fluoride levels in market milk and infant formulas in Canada*, Journal of Association of Official Analytical Chemists 70(4):754-757 | 1987 | Study | Historical Canadian milk-free or soy-base infant formula Cd distribution (n=15: mean 13.3, median 12.0, range 1.1–35 ppb) |
<!-- END: hmi-source-legend -->
## Historical recalls and enforcement

FDA Closer to Zero infant-and-young-child food enforcement actions are the dominant Cat 1 regulatory-event context: the 2023 WanaBana cinnamon-applesauce Pb-chromate adulteration outbreak (detailed in [[ingredients/herbal-botanicals]] and the [[sources/napier2024-wanabana-lead-apple-cinnamon|Napier 2024 MMWR]] / [[sources/troeschel2024-cinnamon-applesauce-lead|Troeschel 2024]] reports) prompted FDA Import Alert 99-42 ([[sources/fda-import-alert-99-42-spice-lead|FDA 2024]]). Other Cat 1 regulatory events of note: the longstanding HBBF "Baby Food Heavy Metals" reports ([[sources/houlihan2019-hbbf-whats-in-baby-food|Houlihan 2019]]) and 2021 US House Subcommittee report drove FDA's Closer to Zero action-level rulemaking ([[sources/fda-ctz-Pb-babyfood-2025|FDA 2025]], [[sources/fda2020-ias-infant-rice-cereal-guidance|FDA 2020]]). Individual brand recall actions are not enumerated here; the recalls are framed as regulatory events that established the action-level framework currently in effect.

<!-- BEGIN: hmi-contradiction-watch -->
## Contradiction watch

The living-review detector has flagged **8** contributing source value(s) that disagree with the current synthesis by more than 2× the tolerance band. A re-synthesis pass for the affected (ingredient, metal) cell(s) is warranted; the synthesis claim is not retracted by this flag.

| Metal | Source | Reported value | Synthesis band | Spread | Direction |
| --- | --- | --- | --- | --- | --- |
| Pb | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] | 0.5 ppb | 20.1 (typical) / 119 (P95) | 40.2× | below-cohort-median |
| tHg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] | 0.08 ppb | 1 (typical) / 29.3 (P95) | 12.5× | below-cohort-median |
| Cd | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] | 1.2 ppb | 14.5 (typical) / 35 (P95) | 12.08× | below-cohort-median |
| Pb | [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | 1.9 ppb | 20.1 (typical) / 119 (P95) | 10.58× | below-cohort-median |
| Cd | [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | 3.47 ppb | 14.5 (typical) / 35 (P95) | 4.18× | below-cohort-median |
| Pb | [[sources/fsa2016-infant-food-formula-metals-survey]] | 5 ppb | 20.1 (typical) / 119 (P95) | 4.02× | below-cohort-median |
| Ni | [[sources/fsa2016-infant-food-formula-metals-survey]] | 200 ppb | 500 (typical) / 1300 (P95) | 2.5× | below-cohort-median |
| Al | [[sources/burrell2010-aluminium-in-infant-formulas]] | 629 ppb | 1461 (typical) / 2720 (P95) | 2.32× | below-cohort-median |

Full per-flag audit at `data/evidence/synthesis-contradictions.csv`. Trigger is documented in.
<!-- END: hmi-contradiction-watch -->

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex). When DOI minting comes online (see [[../docs/schemas/index.md|schema docs]]), each entry below will also link to a version-pinned DataCite DOI.

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| [ad172bca7](https://github.com/paleofoundation/heavymetalindex/commit/ad172bca7) | 2026-08-09 | correction | Narrative text revised |
| [b01ec52c3](https://github.com/paleofoundation/heavymetalindex/commit/b01ec52c3) | 2026-08-04 | major | 3 sources added and 1 removed; 1 section added; narrative text revised |
| [3a67e1307](https://github.com/paleofoundation/heavymetalindex/commit/3a67e1307) | 2026-08-02 | minor | Narrative text revised |
| [91c7d5591](https://github.com/paleofoundation/heavymetalindex/commit/91c7d5591) | 2026-08-02 | minor | Narrative text revised |
| [33273ad69](https://github.com/paleofoundation/heavymetalindex/commit/33273ad69) | 2026-08-02 | major | 3 sources added and 1 removed; narrative text revised |
<!-- END: hmi-page-history -->

## Measurements filed from the retired ingredient page

These sources were cited on the ingredient record before that record was retired.

- [[sources/atsdr-aluminum-toxprofile-2008\]]
- [[sources/carignan2015-arsenic-exposure-breastfed-formula-fed-infants]]
- [[sources/fda2022-tds-elements-fy2018-fy2020]]
- [[sources/fda2022-tds-elements-fy2018-fy2020\]]
- [[sources/jackson2012-arsenic-speciation-infant-formulas-first-foods]]
- [[sources/pacquette2016-icp-ms-as-cd-hg-pb-infant-formula-validation]]
- [[sources/thoerig2025-toxic-elements-pfas-human-milk-formula-systematic-review]]
