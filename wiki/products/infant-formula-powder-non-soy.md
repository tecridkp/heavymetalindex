---
title: 'Infant Formula, Powder (Non-Soy)'
type: product-category
category: infant-formula-powder-non-soy
hmtc_row: 1
hmtc_category: 1
category_label: Infant and Child Foods
age_range: 0-5
evidence_fitness: EF-3
public_evidence_label: Modeled or limited evidence
review_state: published
evidence_register: data/evidence/category1_register.csv
label: 'Infant formula, powder (non-soy)'
base_taxonomy: infant-formula-powder
variant_type: clean_benchmark
provenance: split_from_base
ingredient_targets:
  - infant-formula-powder
  - non-soy-protein-source
  - vitamin-mineral-premix
primary_metals_of_concern:
  - Pb
  - Cd
  - tAs
  - iAs
  - MeHg
  - tHg
  - Ni
  - Al
  - Cr-VI
  - Sn
hmtc_tested_metals:
  - Pb
  - Cd
  - tAs
  - tHg
vulnerable_population: infants-0-12mo
applicable_regulations: []
cc_relationship:
  role: clean_benchmark
  scope: within_row
  partners:
    - slug: infant-formula-powder-soy-based
      partner_type: row
      role_of_partner: contamination_platform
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
sources: 69
kind: Subcategory
dek: "Powdered formula without a soy base is examined through published metal measurements and exposure studies. Explore the evidence on preparation basis, metal species and applicable regulatory limits."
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
    v: '58'
  - k: Ingredient inputs
    v: '3'
  - k: Applicable limits
    v: '3'
  - k: Jurisdictions
    v: '1'
hero_image: /static/heroes/infant-formula-powder-unmarked-container.webp
hero_image_alt: "An unmarked formula powder container, scoop and closed bottle of prepared formula illustrating infant Formula, Powder (Non-Soy) product-format context."
---

# Infant Formula, Powder (Non-Soy)

<!-- BEGIN: hmi-subcategory-v3 -->
## Overview

<div class="hmi-variant-group"><div class="hmi-variant-head"><span class="hmi-variant-kicker">Variant group · infant formula powder</span><span class="hmi-variant-tabs"><span class="hmi-variant-tab hmi-variant-tab--active">non-soy</span><a class="hmi-variant-tab" href="/products/infant-formula-powder-soy-based">soy-based</a></span><span class="hmi-variant-note">Same category framing, different contamination profile. Both pages are separately citable.</span></div><div class="hmi-variant-grid"><div class="hmi-variant-k">Diverges on</div><div class="hmi-variant-a">Aluminium · Nickel · Cadmium</div><div class="hmi-variant-b">Aluminium · Nickel · Cadmium</div><div class="hmi-variant-k">Corpus depth</div><div class="hmi-variant-a">58 sources</div><div class="hmi-variant-b">34 sources</div></div></div>

<div class="hmi-variant-group"><div class="hmi-variant-head"><span class="hmi-variant-kicker">Variant group · infant formula powder</span><span class="hmi-variant-tabs"><span class="hmi-variant-tab hmi-variant-tab--active">non-soy</span><a class="hmi-variant-tab" href="/products/infant-formula-powder-soy-based">soy-based</a></span><span class="hmi-variant-note">Same category framing, different contamination profile. Both pages are separately citable.</span></div><div class="hmi-variant-grid"><div class="hmi-variant-k">Diverges on</div><div class="hmi-variant-a">Aluminium · Nickel · Cadmium</div><div class="hmi-variant-b">Aluminium · Nickel · Cadmium</div><div class="hmi-variant-k">Corpus depth</div><div class="hmi-variant-a">58 sources</div><div class="hmi-variant-b">34 sources</div></div></div>

<div class="hmi-quick-read">
 <div class="hmi-quick-read-label">Quick read</div>
 <p>Powdered non-soy infant formula has usable but incomplete heavy-metal occurrence evidence. Structured rows summarize published concentration data; they do not establish certification limits.</p>
 <ul>
 <li><strong>Evidence status:</strong> modeled or limited evidence, with one reconstructable FDA prepared-for-feeding dataset for total arsenic, lead, cadmium, and total mercury.</li>
 <li><strong>Main concern:</strong> infants are the exposed population, so row-fit, basis matching, and non-detect handling matter before any standards interpretation.</li>
 <li><strong>Best use:</strong> read the summaries first, then use the source tables below only when you need the underlying evidence.</li>
 </ul>
</div>

This page is the public evidence page for powdered non-soy infant formula. It is organized around source-backed product concentration evidence, with exposure estimates and broad formula studies separated so they do not get mistaken for direct ppb product measurements.

## Ingredient drivers

The inputs below are ordered by their share of the routed occurrence evidence for the metal each drives; the bar shows relative position within this category, not a comparison against any limit.

<div class="hmi-driver"><div class="hmi-driver-head"><a class="hmi-driver-name" href="/ingredients/infant-formula-powder">Infant Formula Powder</a><span class="hmi-driver-metal">Lead</span></div><div class="hmi-driver-track"><div class="hmi-driver-bar hmi-driver-bar--1" style="width: 92%"></div></div><p class="hmi-driver-desc">Leading lead driver among this category's routed inputs — p95 50 ppb, 3 sources, medium confidence.</p></div>

## Limits applicable to this category

The category inherits the maximum levels and action levels that apply to it. These are regulatory limits, not certification thresholds.

| Instrument | Metal | Value | Status |
| --- | --- | --- | --- |
| [[regulations/eu2023-contaminants-maximum-levels\|EU Regulation 2023/915 maximum levels for contaminants in food]] | Lead | 20 µg/kg | <span class="hmi-status hmi-status--binding">Binding</span> |
| [[regulations/eu-2023-915-cadmium\|Commission Regulation (EU) 2023/915 cadmium maximum levels]] | Cadmium | 10 µg/kg | <span class="hmi-status hmi-status--binding">Binding</span> |
| [[regulations/eu2023-contaminants-maximum-levels\|EU Regulation 2023/915 maximum levels for contaminants in food]] | Inorganic arsenic | 20 µg/kg | <span class="hmi-status hmi-status--binding">Binding</span> |

## Testing and verification posture

Occurrence values in this category are measured by ICP-MS in the source literature, the same method the FDA Toxic Elements Program uses for the survey data behind its action levels.

<div class="hmi-posture-note"><p>Where third-party testing programs are cited as sources, the category-level signal is summarized and the reader is pointed at the original document for anything brand-specific. The Index does not reproduce brand-by-brand tables.</p></div>
<!-- END: hmi-subcategory-v3 -->

## Methodology

This page reports what the cited sources say about heavy-metal concentrations in non-soy powdered infant formula. The summary tables and inventories below are governed by a fixed set of methodology rules so the evidence is interpretable and auditable. The rules are stated here once and referenced from every section that depends on them.

**Speciation is treated as non-substitutable.** Inorganic arsenic (iAs) and total arsenic (tAs) are reported separately, because the toxicology and the regulatory ceilings for each are different. Methylmercury (MeHg) and total mercury (tHg) are reported separately for the same reason; tHg is not used as a proxy for MeHg, and a tHg measurement does not close a MeHg evidence gap. Total chromium (Cr) is not interpreted as hexavalent chromium (Cr-VI) unless the source explicitly speciates Cr-VI.

**Basis is preserved and labeled, never silently converted.** Concentrations in formula can be reported on at least three bases: powder as placed on the market, powder prepared for feeding (reconstituted with water at the manufacturer-specified dilution), or formula as consumed by an infant. Values on different bases are not directly comparable. Each table below labels the source basis explicitly. Where a basis conversion is needed for context, the conversion factor and assumptions are stated alongside the converted value, and the converted value is marked as indicative rather than direct.

**Non-detect handling.** Where a source reports a value below its limit of detection (LOD) or limit of quantification (LOQ), this page preserves the source's reported handling. The 2026 FDA special survey is summarized below using the lower-bound convention `<LOD = 0`, which is conservative for upper-tail statistics. Other sources are summarized as the source itself reported (mean, median, range, or category statistics).

**Source pooling is avoided.** Aggregate statistics are not computed by pooling sample values across sources whose LOQs, sampling periods, geographies, and analytical bases differ. When the page reports source-level summary statistics, those summaries are the source's own, not a re-aggregation across the cited literature. Cross-source pooling, when needed for standards work, is performed in staff tooling with documented basis adjustments and is not published on this page.

**Row-fit and matrix-axis labeling.** Sources are classified by how cleanly their reported scope matches non-soy powdered infant formula. Matrix-axis labels are exact when the source explicitly identifies the protein basis (cow milk based, milk based, or non-soy) and partial or unknown when the source uses a broad term ("infant formula") or does not split soy from non-soy. Format-axis labels are exact when the source identifies powder, partial when the source mixes powder with ready-to-feed liquid, and unknown when the source does not state. Row-fit determines whether a source contributes direct evidence or supporting context.

**Evidence tiers.** A-tier sources are peer-reviewed primary studies, government reports, and authoritative meta-analyses. B-tier sources are industry white papers, NGO reports, and trade publications. C-tier sources are news, blog, and press material. Synthesis on this page leans on A-tier. Every cited source on this page is A-tier as of the last update.

**Confidence rating.** Source-count confidence is reported as low (1 to 2 contributing sources), medium (3 to 10), or high (more than 10), per the wiki's standing convention. Confidence reflects volume and agreement of evidence, not regulatory pass-fail status.

**HMT&C threshold-setting is separate.** HMT&C certification thresholds for products in this row are developed under the certification program at heavymetalcertified.com, not on this page. The values on this page are literature evidence, not certification thresholds.

<!-- BEGIN: hmi-hmtc-evidence-summary -->
## Literature Evidence Summary

<!-- audience: regulator, educator, consumer, app -->

The table below summarizes what the peer-reviewed and government literature cited on this page reports for heavy-metal concentrations in non-soy (cow milk-based), powder infant formula. Values are pulled directly from cited sources without re-aggregation. This page publishes literature evidence only, not certification thresholds.

Methodology rules for speciation, basis preservation, non-detect handling, and source pooling are stated in the [Methodology](#methodology) section above and apply to every row below.

| Analyte | Subcategory | Reported concentration range | Detection rate | Applicable regulatory cap | Sources | Confidence | Basis |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [[metals/lead\|Pb]] | non-soy (cow milk-based), powder (direct row-fit) | mean/median 0.2 to 64.2 ppb (6 sources); highest reported 97 ppb | 73% detected (169/230, FDA 2026, prepared-for-feeding) | [[regulations/eu2023-contaminants-maximum-levels]]: 20 ppb (product as placed on market) | 6 cited | medium (6 sources) | prepared-for-feeding; as-consumed; as-sold-or-source-reported; as-sold |
| [[metals/cadmium\|Cd]] | non-soy (cow milk-based), powder (direct row-fit) | mean/median 0.17 to 8 ppb (7 sources); highest reported 12.3 ppb | 63% detected (145/230, FDA 2026, prepared-for-feeding) | [[regulations/eu-2023-915-cadmium]]: 10 ppb (product as placed on market) | 7 cited | medium (7 sources) | prepared-for-feeding; as-consumed; as-sold-or-source-reported; as-sold |
| [[metals/arsenic-total\|tAs]] | non-soy (cow milk-based), powder (direct row-fit) | mean/median 0.4 to 34 ppb (3 sources); highest reported 34 ppb | 92% detected (212/230, FDA 2026, prepared-for-feeding) | No applicable cap loaded | 3 cited | medium (3 sources) | prepared-for-feeding; as-sold-or-source-reported; as-sold |
| [[metals/arsenic-inorganic\|iAs]] | non-soy (cow milk-based), powder (summary-only / supporting context) | mean 7 ppb (1 source); highest reported 7 ppb | Sample-level detection rate not reported | [[regulations/eu2023-contaminants-maximum-levels]]: 20 ppb (product as placed on market) | 1 cited | low (1-2 sources) | as-sold |
| [[metals/mercury-methyl\|MeHg]] | non-soy (cow milk-based), powder (no contributing evidence loaded) | No concentration data loaded for this analyte | Sample-level detection rate not reported | No applicable cap loaded | 0 | data gap | Basis not reported |
| [[metals/mercury-total\|tHg]] | non-soy (cow milk-based), powder (direct row-fit) | mean/median 0 to 113 ppb (2 sources); highest reported 113 ppb | 1% detected (3/230, FDA 2026, prepared-for-feeding) | No applicable cap loaded | 4 cited | medium (4 sources) | prepared-for-feeding; as-sold-or-source-reported; as-sold |
| [[metals/nickel\|Ni]] | non-soy (cow milk-based), powder (summary-only / supporting context) | mean 100 ppb (1 source); highest reported 100 ppb | Sample-level detection rate not reported | No applicable cap loaded | 2 cited | low (1-2 sources) | as-sold |
| [[metals/aluminum\|Al]] | non-soy (cow milk-based), powder (direct row-fit) | mean 177 to 1241 ppb (4 sources); highest reported 1520 ppb | 100% detected (57/57, Dabeka 2011, as-consumed) | No applicable cap loaded | 6 cited | medium (6 sources) | as-consumed; as-sold-or-source-reported; as-sold; prepared-for-feeding |
| [[metals/chromium-hexavalent\|Cr-VI]] | non-soy (cow milk-based), powder (summary-only / supporting context) | highest reported 75 ppb | Sample-level detection rate not reported | No applicable cap loaded | 1 cited | low (1-2 sources) | as-sold |
| [[metals/tin\|Sn]] | non-soy (cow milk-based), powder (summary-only / supporting context) | mean 7 to 95 ppb (2 sources); highest reported 95 ppb | Sample-level detection rate not reported | No applicable cap loaded | 2 cited | low (1-2 sources) | as-sold-or-source-reported; as-sold |
<!-- END: hmi-hmtc-evidence-summary -->

<!-- BEGIN: hmi-product-crosswalk -->
## Federal / Regulatory Limits vs Field Findings

<!-- audience: regulator, educator, consumer, app -->

This is the fast comparison view for standards developers, regulators, retailers, brands, and legal teams. It shows the applicable federal or regulatory limit next to the current field-evidence state. It is not an HMTc pass/fail table; technical distributions remain in the evidence sections below.

| Metal | Federal / regulatory limit | Actual field finding | Decision read | Evidence |
| --- | --- | --- | --- | --- |
| [[metals/lead]] (Pb) | [[regulations/eu2023-contaminants-maximum-levels]]: EU European Commission maximum level: 20 ug/kg Pb. Scope: infant formulae, follow-on formulae, and young-child formulae placed on the market as powder. Basis: product as placed on market. | FDA 2026 prepared-for-feeding cow-milk powder subset: N=230; Pb detected 0.1-0.6 ug/kg; values are not powder-as-placed. | Indicative comparison. Cited range 0.1 to 0.6 ppb prepared-for-feeding converts to approximately 0.8 to 4.8 ppb powder-as-placed at the conservative 1:7 reconstitution (1 g powder per 7 g water), within 20 ppb cap (infant formula powder placed on the market) on the converted basis. See the page [Methodology](#methodology) section for basis-conversion assumptions. | [[regulations/eu2023-contaminants-maximum-levels]]; [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/cadmium]] (Cd) | [[regulations/eu-2023-915-cadmium]]: EU European Commission maximum level: 10 ug/kg Cd. Scope: infant formulae, follow-on formulae, food for special medical purposes intended for infants and young children, and young-child formulae placed on the market as powder and manufactured from cow's milk proteins or cow's milk protein hydrolysates. Basis: product as placed on market. | FDA 2026 prepared-for-feeding cow-milk powder subset: N=230; Cd detected 0.1-1.3 ug/kg; values are not powder-as-placed. | Indicative comparison. Cited range 0.1 to 1.3 ppb prepared-for-feeding converts to approximately 0.8 to 10.4 ppb powder-as-placed at the conservative 1:7 reconstitution (1 g powder per 7 g water), compared against 10 ppb cap (infant formula powder manufactured from cow's milk proteins or hydrolysates) on the converted basis. See the page [Methodology](#methodology) section for basis-conversion assumptions. | [[regulations/eu-2023-915-cadmium]]; [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/arsenic-inorganic]] (iAs) | [[regulations/eu2023-contaminants-maximum-levels]]: EU European Commission maximum level: 20 ug/kg iAs. Scope: infant formulae, follow-on formulae, food for special medical purposes intended for infants and young children, and young-child formulae placed on the market as powder. Basis: product as placed on market. | FDA 2026 reports total arsenic for this formula subset; no comparable inorganic arsenic field row is loaded. | No conversion offered. Regulatory ceiling is on inorganic arsenic; cited occurrence row reports total arsenic. The two are toxicologically and regulatorily distinct. See the page [Methodology](#methodology) section for the non-substitutability rule on speciation. | [[regulations/eu2023-contaminants-maximum-levels]]; [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |

<!-- END: hmi-product-crosswalk -->

## Evidence Governance

Public evidence label: **Modeled or limited evidence**.

This page is part of the Category 1 Evidence Fitness pilot. It summarizes source-backed occurrence evidence, partial distributions, and data gaps for this product row. Existing cited tables remain public page-level synthesis; value-level extraction and standards review are tracked separately in staff tooling.

This page does not publish or justify HMT&C certification limits. Public Index pages show what the cited sources say, what is still uncertain, and where readers can verify the evidence trail.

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

No U.S. FDA formula-specific lead action level is currently established; the EU powder ceiling is a legal backstop, not a clean-product target.

Full crosswalk: [[products/lead-benchmark-context]].

<!-- lead-benchmark-context:end -->

## Page Completeness

The strongest row-fit evidence on this page is cow-milk formula concentration data from China, Brazil, the United Kingdom, Canada, and pooled European market baskets, plus a 2026 FDA prepared-for-feeding sample-level dataset of 230 cow-milk powder formulas covering lead, cadmium, total arsenic, and total mercury. The peer-reviewed literature and government datasets cited below give consistent direct evidence for those four analytes on this matrix.

Remaining gaps in the cited literature are concentrated in three places. First, nickel, aluminum, hexavalent chromium, tin, and inorganic arsenic in non-soy powdered formula are documented mostly by summary statistics (means, medians, or ranges) rather than by sample-level distributions, which limits how confidently the literature can characterize the upper end of each analyte. Second, methylmercury in formula is a documented data gap; total mercury values cannot substitute because the toxicology of methylmercury and inorganic mercury differs. Third, several cited sources do not separate powder from ready-to-feed liquid, do not separate non-soy from soy-based formula, or report exposure estimates rather than product concentrations; those sources can support context but cannot anchor a non-soy powder distribution on their own.

Last updated 2026-05-08. Sixteen sources cited, all A-tier (peer-reviewed studies or government reports).

## Source Evidence Inventory

<!-- audience: regulator, educator, app -->

This table lists what each source actually reports. Highest values are source-scope observations, not public certification limits or cross-source standards.

Citations in this table use short numeric labels. Each number is a clickable link to that source's page, and the full citation list with titles, years, and source types is in the [Sources](#sources) section at the bottom of this page. Quick legend for the numbers used here and in the prose sections below: 1 Chung 2021 (China cow-milk formulas), 2 Almeida 2022 (Brazil cow-milk formulas), 3 FSA 2016 (UK formula and infant foods survey), 4 Dabeka 1987 (Canada milk-base historical), 5 Pandelova 2012 (EU pooled market baskets), 6 Jackson 2012 (formulas without brown rice syrup), 7 Gardener 2019 (U.S. exposure estimates), 8 Collado-López 2025 (global scoping review), 9 Signes-Pastor 2018 (infant arsenic biomarkers), 10 Meli 2024 (Italy baby-food analytical), 13 Soares 2000 (Portugal Cr-VI powdered milk).

| Metal | Evidence scope | N | Statistic type | Reported values | Highest value in source scope | Evidence note | Citation |
| --- | --- | ---: | --- | --- | ---: | --- | --- |
| [[metals/lead|Pb]] | China cow milk-based formulas | 93 | mean and range | mean 2.03 ppb; range 0.36 to 5.75 ppb | 5.75 ppb | Row-fit: matrix axis exact (cow milk-based / non-soy per source TL;DR); format axis unknown (powder vs RTF not split per author). Counts toward non-soy matrix CC pool, not the format-narrowed non-soy-powder pool. Direct cow-milk formula evidence. | [[sources/su2020-infant-formula-china-toxic-elements|1]] |
| [[metals/cadmium|Cd]] | China cow milk-based formulas | 93 | mean and range | mean 0.98 ppb; range 0.13 to 3.58 ppb | 3.58 ppb | Row-fit: matrix axis exact (cow milk-based / non-soy); format axis unknown. Counts toward non-soy matrix CC pool only. | [[sources/su2020-infant-formula-china-toxic-elements|1]] |
| [[metals/arsenic-total|tAs]] | China cow milk-based formulas | 93 | mean and range | mean 3.32 ppb; range 0.89 to 7.87 ppb | 7.87 ppb | Row-fit: matrix axis exact (cow milk-based / non-soy); format axis unknown. Counts toward non-soy matrix CC pool only. Total arsenic, not iAs. | [[sources/su2020-infant-formula-china-toxic-elements|1]] |
| [[metals/chromium|Cr]] | China cow milk-based formulas | 93 | mean and range | mean 27.38 ppb; range 2.51 to 83.80 ppb | 83.80 ppb | Row-fit: matrix axis exact (cow milk-based / non-soy); format axis unknown. Total chromium only; do not interpret as Cr-VI unless speciation present. | [[sources/su2020-infant-formula-china-toxic-elements|1]] |
| [[metals/chromium-hexavalent|Cr(VI)]] | Portugal powdered milk infant, follow-up, and dietetic formulas | 20 grouped as 7 / 5 / 8 | mean and range | infant formulas mean 24 ppb, range <10 to 75; follow-up milks mean 12 ppb, range <10 to 26; dietetic milks mean 33 ppb, range <10 to 75 | 75 ppb | Direct dairy/powdered-milk formula Cr(VI) context; source reports group means/ranges rather than sample-level values for benchmark-pool math. | [[sources/soares2000-chromium-vi-powdered-milk-formulas|13]] |
| [[metals/aluminum|Al]] | Brazil cow-milk phase 1/2 formulas | not extracted | range | 432 to 1241 ppb | 1241 ppb | Direct cow-milk powder evidence; supports occurrence review but does not establish a full distribution by itself. | [[sources/almeida2022-brazil-infant-formula-toxic-metals|2]] |
| [[metals/arsenic-total|tAs]] | Brazil cow-milk phase 1/2 formulas | not extracted | range | 12 to 34 ppb | 34 ppb | Direct cow-milk powder evidence; total arsenic only. | [[sources/almeida2022-brazil-infant-formula-toxic-metals|2]] |
| [[metals/tin|Sn]] | Brazil cow-milk phase 1/2 formulas | not extracted | range | 7 to 95 ppb | 95 ppb | Direct cow-milk powder evidence; supports occurrence review but does not establish a full distribution by itself. | [[sources/almeida2022-brazil-infant-formula-toxic-metals|2]] |
| [[metals/mercury-total|tHg]] | Brazil cow-milk phase 1/2 formulas | not extracted | non-detect / below LOQ | not detected or below LOQ | below LOQ | Total mercury only; MeHg not measured. | [[sources/almeida2022-brazil-infant-formula-toxic-metals|2]] |
| [[metals/arsenic-inorganic|iAs]] | UK dry first/hungrier milk, as sold | 47 formula total; category n not reported | category average/range | 0.7 to 1.8 ppb | 1.8 ppb | UK category value; supports context but not an individual-product distribution. | [[sources/fsa2016-infant-food-formula-metals-survey|3]] |
| [[metals/cadmium|Cd]] | UK dry first/hungrier milk, as sold | 47 formula total; category n not reported | category average/range | 3 to 4 ppb | 4 ppb | UK category value; supports context but not an individual-product distribution. | [[sources/fsa2016-infant-food-formula-metals-survey|3]] |
| [[metals/lead|Pb]] | UK dry first/hungrier milk, as sold | 47 formula total; category n not reported | category average/range | 1 to 4 ppb | 4 ppb | UK category value; supports context but not an individual-product distribution. | [[sources/fsa2016-infant-food-formula-metals-survey|3]] |
| [[metals/nickel|Ni]] | UK dry first/hungrier milk, as sold | 47 formula total; category n not reported | category average/range | 18 to 54 ppb | 54 ppb | UK category value; supports nickel context but not an individual-product distribution. | [[sources/fsa2016-infant-food-formula-metals-survey|3]] |
| [[metals/cadmium|Cd]] | Canada milk-base infant formula powder, historical | 17 | median and range | median 0.6 ppb; range not detected to 4.3 ppb | 4.3 ppb | Direct milk-base powder evidence, but historical Canadian data. | [[sources/dabeka1987-canada-infant-formula-lead-cadmium|4]] |
| [[metals/cadmium|Cd]] | EU milk-formula pooled baskets | 42 formula products pooled into baskets | pooled basket values | milk formula baskets 3.3 to 4.5 ppb | 4.5 ppb | Pooled baskets are contextual; they cannot produce individual-product percentiles. | [[sources/pandelova2012-eu-baby-food-formula-elements|5]] |
| [[metals/lead|Pb]] | EU milk-formula pooled baskets | 42 formula products pooled into baskets | pooled basket values | milk formula baskets 8.2 to 43.9 ppb | 43.9 ppb | Pooled baskets are contextual; they cannot produce individual-product percentiles. | [[sources/pandelova2012-eu-baby-food-formula-elements|5]] |
| [[metals/arsenic-total|tAs]] | Infant formulas without organic brown rice syrup | 15 | range | 2 to 12 ppb | 12 ppb | Broad infant-formula evidence; powder/non-soy/soy not split. | [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup|6]] |

## Structured Concentration Rows

<!-- audience: regulator, educator, app -->

The FDA 2026 special survey is the first source in this row that gives a reconstructable product-label subset for several metals. These values are expressed as prepared for feeding, so they should not be silently pooled with dry-powder-as-sold ppb values. The extraction below is included as a traceability appendix, not as a public standard. [[sources/fda2026-infant-formula-toxic-elements-special-survey]]

| Metal | N | Detected | <LOD | Basis | Highest value in this extraction | Citation |
| --- | ---: | ---: | ---: | --- | ---: | --- |
| [[metals/arsenic-total|tAs]] | 230 | 212 | 18 | prepared for feeding; <LOD=0 lower-bound | 4.7 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/lead|Pb]] | 230 | 169 | 61 | prepared for feeding; <LOD=0 lower-bound | 0.6 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/cadmium|Cd]] | 230 | 145 | 85 | prepared for feeding; <LOD=0 lower-bound | 1.3 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| [[metals/mercury-total|tHg]] | 230 | 3 | 227 | prepared for feeding; <LOD=0 lower-bound | 0.3 ug/kg | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |

The Digest formula papers add useful source-scope rows, but they mostly report means, medians, ranges, or maxima rather than full product-level distributions. These rows support the evidence pool and show high-end source context; they do not by themselves set public limits.

| Source | Metal | N | Basis | Mean | Median | Highest value | Use note |
| --- | --- | ---: | --- | ---: | ---: | ---: | --- |
| [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | [[metals/aluminum|Al]] | 57 | as consumed | 177 | 44 | 1004 | Source reports summary statistics, not a full distribution. |
| [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | [[metals/cadmium|Cd]] | 57 | as consumed | 0.17 | 0.06 | 1.21 | Source reports summary statistics, not a full distribution. |
| [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum]] | [[metals/lead|Pb]] | 57 | as consumed | 0.65 | 0.34 | 3.46 | Source reports summary statistics, not a full distribution. |
| [[sources/kazi2009-toxic-elements-in-infant-formulae]] | [[metals/aluminum|Al]] | 13 milk-based rows in pasted Table 3 | dried powder | 1018.5 | | 1520 | Direct milk-based formula context; source text has subgroup-count conflict. |
| [[sources/kazi2009-toxic-elements-in-infant-formulae]] | [[metals/cadmium|Cd]] | 13 milk-based rows in pasted Table 3 | dried powder | 7.86 | | 12.3 | Direct milk-based formula context; source text has subgroup-count conflict. |
| [[sources/kazi2009-toxic-elements-in-infant-formulae]] | [[metals/lead|Pb]] | 13 milk-based rows in pasted Table 3 | dried powder | 64.2 | | 97 | Direct milk-based formula context; source text has subgroup-count conflict. |
| [[sources/burrell2010-aluminium-in-infant-formulas]] | [[metals/aluminum|Al]] | 7 | prepared estimate from powder | 446.8 | | 592.4 | Source reports product means/ranges and prepared estimates; non-soy powder products are grouped. |
| [[sources/chuchu2013-aluminium-in-infant-formulas]] | [[metals/aluminum|Al]] | 18 | prepared estimate from powder | 194.8 | | 411 | Source reports product means and prepared estimates; non-soy powder products are grouped. |

<!-- BEGIN: hmi-broad-context-sources -->
## Broad Product Context: Author-Scope Index

<!-- audience: regulator, educator, app -->

The sources below are catalogued as product-context candidates for this row. The "Author-scope row-fit" column states what the authors actually resolved on each axis: matrix (cow milk-based, soy-based, rice-based, non-rice, or unresolved) and format (powder, ready-to-feed liquid, concentrated liquid, dry, or unresolved). A source counts toward this row's evidence pool only once; rows marked "Cross-reference" already appear as direct evidence elsewhere on this page and are not counted again here.

| Source | Title | Source scope | Metals | Author-scope row-fit | Canonical appearance |
| --- | --- | --- | --- | --- | --- |
| [[sources/alfaraji2023-infant-formula-baghdad-minerals]] | The detection of some minerals in infant formula available in... | infant-formula-powder | Pb; Cu | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/alyasiri2024-infant-formula-heavy-metals]] | Detection of Aflatoxin M1 and Several Heavy Metals in Medical... | infant-formula-powder | Pb; Cd; tAs | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/arellano2023-dairy-products-arsenic-argentina]] | Arsenic risk assessment through dairy products ingestion | infant-formula; infant-formula-powder-dairy; dairy-milk-cow; dairy-milk-goat-sheep | tAs | Matrix axis: unresolved (declares infant formula broadly). Format axis: exact (powder). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/astolfi2021-italy-powdered-infant-formula-elements]] | Determination of 40 Elements in Powdered Infant Formulas and... | infant-formula-powder | Al; tAs; Cd; Cr; Mn; Ni; Pb; Sn; Zn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/bair2022-infant-toddler-food-heavy-metals-policy]] | A Narrative Review of Toxic Heavy Metal Content of Infant and... | baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; infant-and-child-foods-master; fruit-purees | tAs; iAs; Pb; Cd; tHg | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/barber2025-baby-food-elements-us]] | Toxic elements in baby and young children's foods in the US a... | infant-and-child-foods-master; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; teething-and-snacks-rice-based | tAs; iAs; Cd; tHg; MeHg; Pb; Tl | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/bfr2020-aluminium-faq-consumer-products]] | FAQs about aluminium in food and products intended for consumers | deodorants; lipstick; toothpaste; sun-suntan-products | Al | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/bfr2022-nickel-dietary-intake-germany-meal]] | Nickel: estimate of long-term intake via food based on the Bf... | snacks-crackers-biscuits; cashews; chocolate | Ni | Matrix axis: unresolved. Format axis: unresolved. Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/cfia2020-toxic-metals-selected-foods-2018-19]] | Toxic Metals in Selected Foods – April 1, 2018 to March 31, 2... | infant-formula-powder; infant-formula-rtf-liquid-non-soy; supplements-protein-collagen-powders; rice-bulk-grain | tAs; Cd; Pb; tHg | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/chekri2019-french-infant-toddler-tds-trace-elements]] | Trace element contents in foods from the first French Total D... | infant-formula; baby-cereals; fruit-purees; fruit-juice-not-canned | Al; Sb; tAs; Cd; Cr; Co; Ni; Sn; V | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | Cross-reference - section: French TDS Category Rows |
| [[sources/su2020-infant-formula-china-toxic-elements]] | Content and Dietary Exposure Assessment of Toxic Elements in... | infant-formula | Cr; tAs; Cd; Pb | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | Cross-reference - section: Source Evidence Inventory |
| [[sources/collado-lopez2025-heavy-metals-baby-food-formula]] | Concentrations of Heavy Metals in Processed Baby Foods and In... | infant-formula; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; fruit-purees | Pb; Cd; tAs; tHg | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | Cross-reference - section: Why This Category Is High-Risk |
| [[sources/cot2003-infant-food-metals]] | COT statement on a survey of metals in infant food | baby-food; infant-food-general; infant-formula-powder; infant-formula-powder-soy-based | Al; Sb; tAs; Cd; Cr; Cu; Pb; tHg; Ni; Se; Sn; Zn | Matrix axis: exact (declares soy-based specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/dehghani2020-food-lead-cadmium-mspe]] | Magnetic Multi-Walled Carbon Nanotubes Modified with Polythio... | tea-infusions; rice-bulk-grain; infant-formula-powder; tea | Pb; Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/depa2019-baby-food-lead-cadmium]] | Heavy Metals in Baby Foods and Cereal Products | infant-food-general; infant-cereal; infant-formula-powder; infant-formula | Pb; Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/dokhtkkhatibi2024-infant-formula-baby-food-zahedan]] | Investigation of heavy metal concentrations and determination... | infant-formula-powder; infant-cereal; baby-cereals | Pb; Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/editor2019-manganese-levels-infant-formula]] | Manganese Levels in Infant Formula and Young Child Nutritiona... | infant-formula-powder-dairy; infant-formula-powder-soy; infant-formula-rtf-dairy; infant-formula-rtf-soy | Mn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa-cadmium-contam-2009]] | Scientific Opinion of the Panel on Contaminants in the Food C... | infant-formula; sunflower-seeds | Cd | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/efsa-lead-contam-2010]] | Scientific Opinion on Lead in Food | infant-formula-powder; infant-and-child-foods-master; bottled-drinking-water; mineral-water | Pb | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa2012-cadmium-dietary-exposure-europe]] | Cadmium dietary exposure in the European population | bread-and-baked-goods; breakfast-cereals; rice-bulk-grain; root-tuber-vegetables | Cd | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa2014-dietary-exposure-iAs]] | Dietary exposure to inorganic arsenic in the European population | baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; rice-bulk-grain; bread-and-baked-goods | iAs; tAs | Matrix axis: exact (declares soy-based specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa2015-nickel-food-water]] | Scientific Opinion on the risks to public health related to t... | chocolate; coffee; tea; tea-infusions | Ni | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/efsa2024-organoarsenic-species]] | Risk assessment of small organoarsenic species in food | baby-cereals-dry-rice-based; rice-bulk-grain; other-grain-products; rice-snacks-crackers | tAs | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/fsa2014-infant-foods-metals]] | Survey of metals and other elements in commercial infant food... | baby-food; infant-food-general; infant-formula-powder; infant-formula-powder-soy-based | Al; Sb; tAs; iAs; Cd; Cr; Cu; Pb; Mn; tHg; Ni; Se; Sn; Zn | Matrix axis: partial (covers both non-soy and soy without splitting). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/fsanz2011-23rd-australian-total-diet-study]] | The 23rd Australian Total Diet Study | seafood; fresh-fish; canned-fish; shellfish | Al; tAs; iAs; Cd; Pb; tHg; iHg; MeHg | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/garuba2024-heavy-metals-commercial-baby-foods]] | Evaluation of Heavy Metals in Commercial Baby Foods | baby-cereals-dry-rice-based; meat-and-poultry-purees; root-vegetable-purees; fruit-purees | Pb; Cd; tAs; Al; Zn; Cr; Ni | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/zmudzinska2022-rte-baby-foods-poland]] | Health Safety Assessment of Ready-to-Eat Products Consumed by... | infant-food-ready-to-eat; infant-food-powder; infant-formula | Pb; Cd; As; Hg | Matrix axis: unresolved (declares infant formula broadly). Format axis: exact (powder). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/hopfner2025-infant-formula-dietary-exposure-germany]] | The contribution of infant formula to the food survey-based d... | infant-formula-powder; infant-formula | iAs; Cd; Pb; Cr; Ni; tHg; iHg; Mn; Se; Zn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/houlihan2019-hbbf-whats-in-baby-food]] | What's in My Baby's Food? A National Investigation Finds 95 P... | baby-cereals-dry-rice-based; baby-cereals-dry-non-rice; root-vegetable-purees; non-root-vegetable-purees | tAs; iAs; Pb; Cd; tHg | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | Cross-reference - section: Historical recalls and enforcement |
| [[sources/collado-lopez2025-heavy-metals-baby-food-formula]] | Concentrations of Heavy Metals in Processed Baby Foods and In... | infant-formula; baby-food; mixed-meals-non-rice | As; Cd; Pb; tHg | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup]] | Arsenic, Organic Foods, and Brown Rice Syrup | infant-formula; toddler-formula; rice-containing-products | tAs; iAs | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | Cross-reference - section: Source Evidence Inventory |
| [[sources/igweze2019-trace-metals-infant-formula-nigeria]] | Appropriateness of Essentials Trace Metals in Commonly Consum... | infant-formula | Cr | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/lodico2015-infant-formula-metals]] | Simultaneous Determination of As, Cu, Cr, Se, Sn, Cd, Sb and... | infant-formula | tAs; Cr; Sn; Cd; Pb; Sb | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/lutfullah2014-peshawar-dried-fluid-milk-metals]] | Comparative study of heavy metals in dried and fluid milk in... | infant-formula-powder; infant-formula | Pb; Cd; Cr; Ni; Ca; Mg; Cu; Zn; Fe; Mn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/mania2015-toxic-elements-infant-food-poland]] | Toxic Elements in Commercial Infant Food, Estimated Dietary I... | infant-formula-powder; infant-formula-powder-soy-based; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice | Pb; Cd; tAs; tHg | Matrix axis: exact (declares soy-based specifically). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/marques2021-trace-elements-milks-plant-based-drinks]] | Essential and Non-essential Trace Elements in Milks and Plant... | plant-milks-soy-based; plant-milks-rice-based; plant-milks-non-soy-non-rice; infant-formula-powder | Pb; tHg; Ni; U; V | Matrix axis: partial (covers both non-soy and soy without splitting). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/martincarrasco2023-breast-milk-infant-formula-review]] | Comparison between pollutants found in breast milk and infant... | infant-formula-powder; infant-formula-rtf-liquid-non-soy | Pb; Cd; tHg; MeHg; tAs; Al; Cr; Cu; Ni; Zn; Fe; Mn; Co; Sn; Se; Sb | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/meli2024-chemical-characterization-baby-food-italy]] | Chemical characterization of baby food consumed in Italy | infant-formula-powder; fruit-purees; meat-and-poultry-purees; fish-containing-baby-foods | Al; tAs; Cd; tHg; Ni; Pb; Sn | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | Cross-reference - section: Why This Category Is High-Risk |
| [[sources/mielech2021-contamination-food-infants-toddlers]] | Assessment of the Risk of Contamination of Food for Infants a... | infant-formula-powder; infant-food-general; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice | Pb; Cd; tAs; iAs; tHg | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/mumtaz2025-infant-nutrition-trace-metals]] | Occurrence and Risk Evaluation of Trace Metals in Infant Nutr... | infant-formula | Pb; Cd; Ni; Zn; Fe | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/ouyang2022-early-life-microbiota-delivery-feeding]] | Early Life Microbiota - Impact of Delivery Mode and Infant Fe... | infant-formula | not declared | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/scheer2017-aluminium-tolerable-intake-toys]] | Final Opinion on tolerable intake of aluminium with regards t... | infant-formula | Al | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food]] | Infants' dietary arsenic exposure during transition to solid... | infant-formula-powder; rice-cereal; fruit-purees; vegetable-purees | iAs; tAs | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | Cross-reference - section: Why This Category Is High-Risk |
| [[sources/soni2024-additives-contaminants-infant-foods-review]] | Food additives and contaminants in infant foods: a critical r... | infant-formula-powder; infant-formula-rtf-liquid-non-soy; baby-cereals-dry-rice-based; baby-cereals-dry-non-rice | Al | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/spungen2024-fda-tds-infant-lead-cadmium]] | Infants' and young children's dietary exposures to lead and c... | infant-formula; root-vegetable-purees; teething-biscuits | Pb; Cd | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/tatsuta2024-mehg-duplicate-diet-children-japan]] | Dietary intake of methylmercury by 0–5 years children using t... | infant-formula-powder; fish-containing-baby-foods; infant-formula; fruit-purees | tHg; MeHg | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/tatsuta2024-mehg-duplicate-diet-children-japan]] | Dietary intake of methylmercury by 0-5 years children using t... | fish-containing-baby-foods; infant-formula-powder; infant-formula-rtf-liquid-non-soy | tHg; MeHg | Matrix axis: exact (declares non-soy specifically). Format axis: partial (covers multiple formats without splitting). Source resolves powder format but does not split soy from non-soy. | (context only) |
| [[sources/shibata2016-arsenic-rice-cereal-risk-assessment-us]] | Risk Assessment of Arsenic in Rice Cereal and Other Dietary S... | infant-rice-cereal; infant-formula; infant-solid-foods-mixed | iAs | Matrix axis: unresolved (declares infant formula broadly). Format axis: unresolved (powder vs RTF not split). Source addresses infant formula broadly without splitting powder from RTF or soy from non-soy. | (context only) |
| [[sources/usda-fas2023-china-gb-2762-2022-translation]] | China Releases the Standard for Maximum Levels of Contaminant... | infant-formula-powder; infant-cereal; bottled-drinking-water; mineral-water | Pb; Cd; tHg; MeHg; tAs; iAs; Sn; Ni; Cr | Matrix axis: unresolved (declares powder generally; soy/non-soy not split). Format axis: exact (powder). Source resolves powder format but does not split soy from non-soy. | (context only) |

<!-- END: hmi-broad-context-sources -->

## Evidence Used For This Row

<!-- audience: regulator, educator, app -->

The direct row-fit evidence is strongest when a study measures cow-milk, milk-base, or powdered milk formula as a product concentration. Chung 2021, Almeida 2022, FSA 2016, Dabeka 1987, Pandelova 2012, and Soares 2000 are therefore more useful for this row than broad baby-food papers, but each still has limitations that require AI adjudication before standards use.

The largest interpretive issue is scope. China-market, Brazil-market, UK-market, Canada-historical, EU-pooled-basket, and U.S. prepared-for-feeding values should not be silently merged without basis matching, AI row-fit adjudication, and jurisdiction metadata. They can show what has been observed in formula, and they may contribute to an aggregate evidence pool when the standards workflow can document comparability and 95% confidence.

## Exposure Estimates From Formula Consumption

<!-- audience: regulator, educator, consumer, app -->

Gardener 2019 is useful because it reports infant exposure estimates from formula consumption. It is not a product concentration table and should not be used as ppb product-limit evidence.

| Metal | Product or exposure scope | N | Highest exposure estimate | Unit | Interpretation use | Citation |
| --- | --- | ---: | ---: | --- | --- | --- |
| [[metals/lead|Pb]] | Formula exposure estimate for 4-month-old infant consuming 31 oz/day | 91 | 2.68 | ug/day | Exposure context only, not ppb product concentration. | [[sources/gardener2019-lead-cadmium-infant-formula-baby-food|7]] |
| [[metals/cadmium|Cd]] | Formula exposure estimate for 4-month-old infant consuming 31 oz/day | 91 | 23.33 | ug/day | Exposure context only, not ppb product concentration. | [[sources/gardener2019-lead-cadmium-infant-formula-baby-food|7]] |

## French TDS Category Rows

<!-- audience: regulator, educator, app -->

Chekri 2019 reports French infant formula, follow-on formula, and growing-up milk values as consumed after preparation; it does not separate powder from ready-to-feed, soy from non-soy, or cow-milk from other formulas, so these rows support broad formula occurrence context rather than a row-specific product distribution. [[sources/chekri2019-french-infant-toddler-tds-trace-elements|Chekri 2019]]

| French TDS row | N | Basis | Al mean / max | tAs mean / max | Cd mean / max | Cr-total mean / max | Ni mean / max | Sn mean / max |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Infant formulae | 28 | as consumed | 196 / 585 ppb | 1.61 / 4 ppb | 0.39 / 1 ppb | 20.8 / 38 ppb | 25.9 / 50 ppb | 42 / 42 ppb |
| Follow-on formulae | 34 | as consumed | 276 / 1140 ppb | 1.68 / 3 ppb | 0.43 / 2 ppb | 22.1 / 78 ppb | 26.5 / 50 ppb | 42 / 42 ppb |
| Growing-up milks | 9 | as consumed | 189 / 724 ppb | 2.11 / 4 ppb | 0.71 / 4 ppb | 27.7 / 61 ppb | 25 / 25 ppb | 42 / 42 ppb |

## Row Relationship

This row is the clean-benchmark counterpart to [[products/infant-formula-powder-soy-based]] for the row architecture relationship covering [[metals/aluminum|Al]], [[metals/nickel|Ni]], and [[metals/cadmium|Cd]].

## Why This Category Is High-Risk

<!-- audience: regulator, educator, consumer, app -->

A 2025 global scoping review of baby foods and infant formulas reported heavy-metal detections in 63 percent of evaluated infant-formula determinations, with [[metals/lead|Pb]], [[metals/cadmium|Cd]], [[metals/arsenic-total|As]], and [[metals/mercury-total|Hg]] each detected in formula items; in the review's primary-protein-source subgrouping, Pb was detected in 73 percent of cow-based formula items and Cd in 44 percent of cow-based formula items. [[sources/collado-lopez2025-heavy-metals-baby-food-formula|8]]

A 2012 arsenic speciation study reported total arsenic concentrations of 2 to 12 ng/g in 15 infant formulas without organic brown rice syrup; because 1 ng/g equals 1 ug/kg, this corresponds to 2 to 12 ppb total arsenic in formula powder, though the study does not isolate non-soy formula powder as a row-specific category. [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup|6]]

A 2018 infant biomarker study cited prior work reporting total arsenic in formula powder up to 12.6 ug/kg, but the study does not separate soy-based from non-soy powdered formula. [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food|9]]

A 2024 analytical study of European baby foods included powdered milk and reported that cadmium and lead were below the study LOD in all samples, while mercury was detectable in all samples and one powdered-milk sample had the highest estimated nickel intake in the study at 9.43 ug/kg body weight per day. [[sources/meli2024-chemical-characterization-baby-food-italy|10]]

Non-soy-specific risk characterization remains incomplete. <!-- UNCITED: Need additional non-soy powdered infant formula sources that measure Al, Ni, Cd, Pb, tAs/iAs, tHg/MeHg, Cr-VI, and Sn while distinguishing non-soy powder from soy-based powder and ready-to-feed liquid formula. Soares 2000 supplies summary-only Cr(VI) context but not a distribution. -->

## What Drives Variance Across Brands

<!-- audience: regulator, educator, app -->

The promoted formula scoping review separates cow-based, soy-based, specialty, and nonspecified formulas, but it does not resolve powder-versus-ready-to-feed differences for this row. [[sources/collado-lopez2025-heavy-metals-baby-food-formula|8]]

The promoted powdered-milk analytical study resolves powder format but does not resolve soy versus non-soy formula. [[sources/meli2024-chemical-characterization-baby-food-italy|10]]

Pandelova 2012 reported higher cadmium values in pooled soy-formula baskets than in pooled milk-formula and hypoallergenic-formula baskets, but pooled market baskets cannot be used as an individual-product percentile distribution. [[sources/pandelova2012-eu-baby-food-formula-elements|5]]

Potential variance drivers for non-soy powdered formula should be documented only after sources distinguish formulation, ingredient inputs, processing equipment, packaging, and analytical method. <!-- UNCITED: Need comparative infant-formula sources that separate non-soy powder from soy-based powder and report methods such as [[testing/icp-ms]]. -->

## How The App Would Estimate Risk From An Ingredient List

<!-- audience: app, consumer -->

The app model placeholder for this row should treat [[ingredients/infant-formula-powder]] and [[ingredients/non-soy-infant-formula]] as unresolved ingredient targets until source-backed contamination profiles exist. <!-- UNCITED: Need source-backed ingredient mapping and concentration distributions before app risk inference is populated. -->

## Levers to reduce contamination

Infant formula is a manufactured product whose heavy-metal burden is determined by its ingredient inputs (dairy or soy protein base, vitamin and mineral premix, processing water, and processing equipment contact surfaces) rather than by whole-food agricultural contamination alone. The contamination profile of the finished product reflects the aggregate of all these inputs. Levers are ordered by approximate impact magnitude based on what the cited literature supports.

| # | Category | Specific lever | Magnitude | Source |
|---|---|---|---|---|
| 1 | Sourcing | Specify low-metal mineral premix and protein ingredient inputs. Vitamin-mineral premixes are a documented pathway for aluminum and other trace metal contamination in formula; premix supplier specification and batch testing are the primary control. | Redgrove 2019 measured a roughly 40-fold Al range across 24 UK prescription infant formulas prepared per manufacturer instructions (low end 41.4 µg/L; high end >1900 µg/L); two amino-acid powders at 41.4 and 44.4 µg/L bound the achievable floor, indicating low-Al formulations are technically achievable and that ingredient-input choices drive most inter-product variation. Source does not isolate premix from other ingredient inputs. | [[sources/redgrove2019-prescription-infant-formulas-aluminium]] |
| 2 | Sourcing | Specify dairy protein (cow milk protein or whey) from suppliers with documented low Cd, Al, and Pb in raw ingredient testing. Non-soy formulas consistently show lower Al and Ni relative to soy-based formulas (documented in multiple cited sources). | No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested. | — |
| 3 | Processing | Specify process water quality: water used for reconstitution of formula concentrate and for processing carries its own metal burden, particularly Pb from older plumbing and Al from water treatment. Processing water testing and specification is a well-established lever. | Carignan 2015 estimated formula-fed infants in a New Hampshire private-well-water region (n=72) had a median iAs daily intake of 0.22 µg/kg bw/day versus 0.04 µg/kg bw/day for breastfed infants, a 5.5-fold difference; the authors concluded that in well-water households "formula preparation with arsenic-contaminated well water is the dominant route of infant As exposure in early infancy, not the formula powder itself." Sampled wells reached 189 µg/L versus the EPA MCL of 10 µg/L. | [[sources/carignan2015-arsenic-exposure-breastfed-formula-fed-infants]] |
| 4 | Processing | Equipment contact surface audit: stainless steel alloys and aluminium processing equipment can contribute Al to the product stream under certain cleaning conditions. Processing equipment audit is a GMP control. | No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested. | — |
| 5 | Formulation | Non-soy formula is already on the lower-Al, lower-Ni side of the formula matrix. Continued supplier specification of dairy protein and premix inputs is the primary formulation lever to maintain this profile. | Chuchu 2013 reported prepared-milk Al concentrations of approximately 106 to 411 µg/L across 18 non-soy powdered formulas versus 656 and 756 µg/L for two soy-based powders, with estimated daily Al intake reaching up to 725 µg/day from soy formula versus up to about 350 µg/day from non-soy formula. | [[sources/chuchu2013-aluminium-in-infant-formulas]] |
| 6 | Testing and QC | Lot-level ICP-MS on incoming protein ingredients, mineral premix, and finished product. The cited FDA 2026 survey documents that the prepared-for-feeding approach (230 cow-milk powder samples) is achievable and supports the regulatory basis for lot-level testing. | Lot-level testing detects outlier batches before distribution; no quantified detection-power data yet ingested from cited sources for sample-size optimization. | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] |
| 7 | Packaging and storage | Not a primary lever for sealed powdered formula under normal storage conditions. Sn migration from non-lacquered cans is a concern for RTF and concentrated liquid formulas but not for powdered formula. Specify lacquered or non-metallic can lining for liquid format siblings. | No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested. | — |

Agronomic levers: not applicable to this product category as a direct lever. Agronomic interventions on dairy herds live upstream on the relevant ingredient pages.

Cross-links: [[ingredients/infant-formula-powder]] if it exists; relevant mitigation pages where they exist.

## How standards math uses this page

This page documents what the cited sources report. The row-standard is an aggregate across all contributing sources after basis adjustment and row-fit review — not a decoration on any individual source row — and is set separately under the certification program, not published on this public page.

Citing this page at a single source's maximum value as if it were a threshold justification misreads the evidence architecture: the maximum observed in one study is not the same as a representative value across the full source pool. HMT&C certification threshold decisions are made separately under the certification program and are not published on this public page.

## Historical Recalls/Enforcement

<!-- audience: regulator, educator -->

See the page-level crosswalk above and [[products/regulatory-crosswalk-field-findings]] for current regulatory context; row-specific enforcement events remain pending.

No row-specific regulatory event has been added for this scaffold. <!-- UNCITED: Need agency records or enforcement notices before adding historical recalls or enforcement events; frame any future entries as regulatory events, not brand rankings. -->

<!-- BEGIN: hmi-page-references -->
## References

Works cited in this page's text, in first-appearance order. This is not the full corpus for this page; it is only what the prose above draws on. The complete set of sources is listed under [Sources](#sources) below. Each title links to its source record.

1. [[sources/fda2026-infant-formula-toxic-elements-special-survey|Analytical Results for Toxic Elements in Infant Formula, FY2023-FY2025 Special Survey]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA analytical results table · 2026 · [www.fda.gov](https://www.fda.gov/media/192124/download?attachment=)</span><span class="hmi-ref-tag">Dataset</span>
2. [[sources/chekri2019-french-infant-toddler-tds-trace-elements|Trace element contents in foods from the first French Total Diet Study on infants and toddlers]]<span class="hmi-ref-meta">Rachida Chekri, Emilie Le Calvez, Julie Zinck, Jean-Charles Leblanc, Veronique Sirot, Marion Hulin, et al. · Journal of Food Composition and Analysis · 2019 · [doi.org/10.1016/j.jfca.2019.02.002](https://doi.org/10.1016/j.jfca.2019.02.002)</span><span class="hmi-ref-tag">Peer-reviewed</span>
3. [[sources/collado-lopez2025-heavy-metals-baby-food-formula|Concentrations of Heavy Metals in Processed Baby Foods and Infant Formulas Worldwide: A Scoping Review]]<span class="hmi-ref-meta">Sonia Collado-Lopez, Maria Fernanda Rodriguez Hernandez, Rosa Maria Mariscal-Moreno, Martha Maria Tellez-Rojo, Larissa Betanzos-Robledo, Moises Reyes Luna, et al. · Nutrition Reviews · 2025 · [doi.org/10.1093/nutrit/nuaf138](https://doi.org/10.1093/nutrit/nuaf138)</span><span class="hmi-ref-tag">Peer-reviewed</span>
4. [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup|Arsenic, Organic Foods, and Brown Rice Syrup]]<span class="hmi-ref-meta">Jackson BP, Taylor VF, Karagas MR, Punshon T, and Cottingham KL · Environmental Health Perspectives · 2012 · [doi.org/10.1289/ehp.1104619](https://doi.org/10.1289/ehp.1104619)</span><span class="hmi-ref-tag">Peer-reviewed</span>
5. [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food|Infants' dietary arsenic exposure during transition to solid food]]<span class="hmi-ref-meta">Signes-Pastor AJ, Cottingham KL, Carey M, Sayarath V, Palys T, Meharg AA, et al. · Scientific Reports 8(1):7114 · 2018 · [doi.org/10.1038/s41598-018-25372-1](https://doi.org/10.1038/s41598-018-25372-1)</span><span class="hmi-ref-tag">Peer-reviewed</span>
6. [[sources/meli2024-chemical-characterization-baby-food-italy|Chemical characterization of baby food consumed in Italy]]<span class="hmi-ref-meta">Meli MA, Desideri D, Sisti D, Fagiolino I, and Roselli C · PLOS ONE · 2024 · [doi.org/10.1371/journal.pone.0297158](https://doi.org/10.1371/journal.pone.0297158)</span><span class="hmi-ref-tag">Peer-reviewed</span>
7. [[sources/pandelova2012-eu-baby-food-formula-elements|Ca, Cd, Cu, Fe, Hg, Mn, Ni, Pb, Se, and Zn contents in baby foods from the EU market: Comparison of assessed infant intakes with the present safety limits for minerals and trace elements]]<span class="hmi-ref-meta">Pandelova M, Levy Lopez W, Michalke B, and Schramm KW · Journal of Food Composition and Analysis · 2012 · [doi.org/10.1016/j.jfca.2012.04.011](https://doi.org/10.1016/j.jfca.2012.04.011)</span><span class="hmi-ref-tag">Peer-reviewed</span>
8. [[sources/napier2024-wanabana-lead-apple-cinnamon|Childhood Lead Exposure Linked to Apple Cinnamon Fruit Puree Pouches — North Carolina, June 2023–January 2024]]<span class="hmi-ref-meta">Napier MD and et al. · MMWR Morbidity and Mortality Weekly Report · 2024 · [doi.org/10.15585/mmwr.mm7328a2](https://doi.org/10.15585/mmwr.mm7328a2)</span><span class="hmi-ref-tag">Government</span>
9. [[sources/troeschel2024-cinnamon-applesauce-lead|Investigation of Lead and Chromium Exposure After Consumption of Contaminated Cinnamon-Containing Applesauce — United States, November 2023–April 2024]]<span class="hmi-ref-meta">Troeschel AN, Buser MC, Winquist A, Ruckart P, Yeh M, Kuai D, et al. · Morbidity and Mortality Weekly Report (MMWR) · 2024 · [doi.org/10.15585/mmwr.mm7414a2](https://doi.org/10.15585/mmwr.mm7414a2)</span><span class="hmi-ref-tag">Government</span>
10. [[sources/fda-import-alert-99-42-spice-lead|FDA Import Alert 99-42: Detention Without Physical Examination of Spices Due to Lead Contamination]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA Import Alerts · 2024 · [www.accessdata.fda.gov](https://www.accessdata.fda.gov/cms_ia/importalert_1167.html)</span><span class="hmi-ref-tag">Regulation</span>
11. [[sources/houlihan2019-hbbf-whats-in-baby-food|What's in My Baby's Food? A National Investigation Finds 95 Percent of Baby Foods Tested Contain Toxic Chemicals That Lower Babies' IQ, Including Arsenic and Lead]]<span class="hmi-ref-meta">Jane Houlihan and Charlotte Brody · Healthy Babies Bright Futures · 2019 · [www.hbbf.org](https://www.hbbf.org/research/whats-my-babys-food)</span><span class="hmi-ref-tag">NGO</span>
12. [[sources/fda-ctz-Pb-babyfood-2025|Action Levels for Lead in Processed Food Intended for Babies and Young Children: Guidance for Industry]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · U.S. Department of Health and Human Services, Food and Drug Administration, Human Foods Program · 2025 · [www.fda.gov](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-action-levels-lead-processed-food-intended-babies-and-young-children)</span><span class="hmi-ref-tag">Guidance</span>
13. [[sources/fda2020-ias-infant-rice-cereal-guidance|Inorganic Arsenic in Rice Cereals for Infants: Action Level, Guidance for Industry]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · 2020 · [www.fda.gov](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-action-level-inorganic-arsenic-rice-cereals-infants)</span><span class="hmi-ref-tag">Guidance</span>
<!-- END: hmi-page-references -->

<!-- BEGIN: hmi-source-legend -->
## Sources

<p class="hmi-table-note">Source records associated with this topic. Inclusion does not establish that every finding applies to this product or ingredient. References above identify works cited in the text. Additional records await source or bibliographic review and are excluded from this list.</p>

| # | Citation | Year | Type | Used on this page for |
| --- | --- | ---: | --- | --- |
| 1 | [[sources/abrams2026-fda-operation-stork-speed-infant-formula-safety\|Abrams et al. 2026]]. *Food and Drug Administration Expert Panel on Infant Formula "Operation Stork Speed" June 2025: Part 2, Regulatory and Safety Considerations*, Advances in Nutrition 17(2026):100584 | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 2 | [[sources/article2026-packaging-for-whole-milk-powder-and-infant\|Article 2026]]. *Packaging for Whole Milk Powder and Infant*, Peer-reviewed article | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 3 | [[sources/dobrzynska2026-selenium-speciation-infant-formulae\|Dobrzynska et al. 2026]]. *Selenium Concentration and Speciation in Formulae for Infants: Implications for Infant Health*, Foods | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 4 | [[sources/fda2026-infant-formula-toxic-elements-special-survey\|FDA 2026]]. *Analytical Results for Toxic Elements in Infant Formula, FY2023-FY2025 Special Survey*, FDA analytical results table | 2026 | Government dataset | Sample-level prepared-for-feeding concentrations (N=230 non-soy cow milk powder) for Pb, Cd, tAs, and tHg |
| 5 | [[sources/largueza2026-milk-formulas-toxic-elements-review\|Largueza et al. 2026]]. *Essential and Potentially Toxic Elements in Commercial Milk Formulas: Health Risk Assessment Through a Systematic Review and Meta-analysis*, Biological Trace Element Research | 2026 | Peer-reviewed | BR/EU/US Al, iAs, tAs, Cd, Co, Cr, Cu, Fe, MeHg, Mn, Ni, Pb, U, Zn occurrence in Systematic review with meta-analysis of 30 observational studies (PRISMA, OSF.IO/2YNKB registered), 18 with pooled meta-analysis data, covering three... (n=30) |
| 6 | [[sources/latif2026-preterm-breastmilk-formula-mineral-profiling\|Latif et al. 2026]]. *Mineral Profiling of Preterm, Term Breast Milk, and Commercial Infant Formula: Evaluating Nutritional Adequacy for Premature Neonates*, Preventive Nutrition and Food Science | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 7 | [[sources/mgbemena2026-baby-milk-infant-formula-nigeria\|Mgbemena et al. 2026]]. *Nutrient exploration and heavy metal risk assessment of baby milk and infant formulae sold within Umuahia metropolis, Nigeria*, Scientific Reports (2026) | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 8 | [[sources/mgbemena2026-baby-milk-infant-formula-nigeria-nutrients-heavy-metals\|Mgbemena et al. 2026]]. *Nutrient exploration and heavy metal risk assessment of baby milk and infant formulae sold within Umuahia metropolis, Nigeria*, Scientific Reports 16: 13751 | 2026 | Peer-reviewed | NG Pb, Cd, Ni, Cr occurrence in 8 Baby Milk (milk-based) and 12 Infant Formulae (cereal-based) purchased from Shopright and local groceries in Umuahia, Abia... (n=20) |
| 9 | [[sources/mgbemena2026-nigeria-baby-milk-infant-formula-heavy-metals\|Mgbemena et al. 2026]]. *Nutrient exploration and heavy metal risk assessment of baby milk and infant formulae sold within Umuahia metropolis, Nigeria*, Scientific Reports | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 10 | [[sources/occurrence2026-heavy-metals-in-infant-formula\|Occurrence et al. 2026]]. *Heavy Metals in Infant Formula:*, Peer-reviewed article | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 11 | [[sources/oconnor2026-bioavailability-of-and-us-infant-exposure-to-arsenic\|O’Connor et al. 2026]]. *Bioavailability of and US Infant Exposure to Arsenic, Cadmium, Lead, Mercury, and Per- and Polyfluoroalkyls from Human Milk and Infant Formula: Results from a Series of Systematic Reviews*, Advances in Nutrition 17(2026):100628 | 2026 | Review | Contribution to this topic remains under review; see the source record for its reported scope. |
| 12 | [[sources/oconnor2026-us-infant-exposure-hm-hm-if-systematic-reviews\|O'Connor et al. 2026]]. *Bioavailability of and US Infant Exposure to Arsenic, Cadmium, Lead, Mercury, and Per- and Polyfluoroalkyls from Human Milk and Infant Formula: Results from a Series of Systematic Reviews*, Advances in Nutrition | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 13 | [[sources/rahati2026-infant-formula-baby-food-iran-health-risk\|Rahati et al. 2026]]. *Monte Carlo simulation approach for health risk analysis of heavy metals' contamination in infant formula and food on the Iranian market*, Journal of Health, Population and Nutrition 45:13 | 2026 | Peer-reviewed | IR Pb, Cd, tHg, Al, Cr occurrence in 80 infant formula samples (0–6 months, 6–12 months, above 1 year) from 8 commercial brands, and 27 baby... (n=107) |
| 14 | [[sources/barber2025-baby-food-elements-us\|Barber et al. 2025]]. *Toxic elements in baby and young children's foods in the US and correlation to ingredients*, Food Additives & Contaminants: Part B | 2025 | Peer-reviewed | US tAs, iAs, Cd, tHg, MeHg, Pb, Tl occurrence in Non-targeted 2023 FDA convenience survey of 566 foods intended for babies, young children, pregnant women, and nursing mothers:... (n=566) |
| 15 | [[sources/collado-lopez2025-heavy-metals-baby-food-formula\|Collado-Lopez et al. 2025]]. *Concentrations of Heavy Metals in Processed Baby Foods and Infant Formulas Worldwide: A Scoping Review*, Nutrition Reviews | 2025 | Peer-reviewed | Global scoping review of baby foods and infant formulas |
| 16 | [[sources/dobrzynska2025-milk-formulae-elemental-composition\|Dobrzyńska et al. 2025]]. *Analysis of the Elemental Composition of Milk Formulae: Impact on the Nutritional Status of Infants From Birth to 1 Year of Age*, Biological Trace Element Research | 2025 | Peer-reviewed | PL/EU tAs, Cd, tHg, Ni, Sn, Cr, Co, Cu, Mn occurrence in All powdered milk formulae available on the Polish market 2019-2023 for infants up to 12 months of age:... (n=149) |
| 17 | [[sources/farruggia2025-arsenic-water-food-toxicity-review\|Farruggia et al. 2025]]. *Arsenic in Water and Food: Toxicity and Human Exposure*, Foods | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 18 | [[sources/hopfner2025-infant-formula-dietary-exposure-germany\|Höpfner et al. 2025]]. *The contribution of infant formula to the food survey-based dietary exposure of nine selected elements*, Journal of Environmental Exposure Assessment | 2025 | Peer-reviewed | DE/EU iAs, Cd, Pb, Cr, Ni, tHg occurrence in German infants (0.5 to <1 year, n=51) and toddlers (1 to <3 years, n=63) consuming infant formula, from... (n=114) |
| 19 | [[sources/mumtaz2025-infant-nutrition-trace-metals\|Mumtaz et al. 2025]]. *Occurrence and Risk Evaluation of Trace Metals in Infant Nutrition Sources in Rural and Urban Multan, Pakistan*, Food and Nutrition Insights | 2025 | Peer-reviewed | PK Pb, Cd, Ni, Zn, Fe occurrence in infant nutrition sources from rural and urban Multan, Pakistan |
| 20 | [[sources/salem2025-bani-waleed-infant-formula-metals\|Salem et al. 2025]]. *Assessment of Heavy Metal Contamination in Baby Formulas in Bani Waleed City/Libya*, Libyan Journal of Medical and Applied Sciences 2025, 3(2): 121-124 | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 21 | [[sources/thoerig2025-arsenic-cadmium-lead-mercury-hm-if-us-systematic-review\|Thoerig et al. 2025]]. *Assessment of arsenic, cadmium, lead, mercury, and per- and polyfluoroalkyl substances concentrations in human milk and infant formula in the United States: a systematic review*, The American Journal of Clinical Nutrition | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 22 | [[sources/thoerig2025-toxic-elements-pfas-human-milk-formula-systematic-review\|Thoerig et al. 2025]]. *Assessment of arsenic, cadmium, lead, mercury, and per- and polyfluoroalkyl substances concentrations in human milk and infant formula in the United States: a systematic review*, The American Journal of Clinical Nutrition 122 (2025) 1006-1026 | 2025 | Peer-reviewed | US systematic review of As, Cd, Pb, Hg in human milk and infant formula through 2024–2025; most current comprehensive US evidence synthesis |
| 23 | [[sources/alyasiri2024-infant-formula-heavy-metals\|Alyasiri 2024]]. *Detection of Aflatoxin M1 and Several Heavy Metals in Medical Infant Milk Formula Sold in Iraqi Markets*, International Journal of Pharmaceutical and Bio-Medical Science | 2024 | Peer-reviewed | IQ Pb, Cd occurrence in medical infant milk formula sold in Iraqi markets |
| 24 | [[sources/authors2015-toxic-trace-elements-in-meat-and-meat-products\|Chen et al. 2024]]. *Toxic Trace Elements in Meat and Meat Products Across Asia:*, Foods | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 25 | [[sources/cantoral2024-lead-levels-mexican-foods\|Cantoral et al. 2024]]. *Lead Levels in the Most Consumed Mexican Foods: First Monitoring Effort*, Toxics | 2024 | Peer-reviewed | Mexico City market Pb monitoring across 103 foods including infant formula; soy and non-soy formula Pb context with FAO/WHO ML exceedance noted |
| 26 | [[sources/dokhtkkhatibi2024-infant-formula-baby-food-zahedan\|Khatibi et al. 2024]]. *Investigation of heavy metal concentrations and determination of estimated daily intake and health risk index infant formula and baby foods in Zahedan in 2020*, Sigma Journal of Engineering and Natural Sciences 42(2): 614-620 | 2024 | Peer-reviewed | IR Pb, Cd occurrence in 18 brands of powdered infant milk formula and 7 brands of baby cereals available in Zahedan, Sistan and... (n=25) |
| 27 | [[sources/efsa2024-organoarsenic-species\|EFSA 2024]]. *Risk assessment of small organoarsenic species in food*, EFSA Journal | 2024 | Government report | EU tAs occurrence in 1,260 analytical results on DMA(V) and 988 on MMA(V) submitted to the EFSA Data Warehouse covering sampling years... (n=2248) |
| 28 | [[sources/garuba2024-heavy-metals-commercial-baby-foods\|Garuba et al. 2024]]. *Evaluation of Heavy Metals in Commercial Baby Foods*, Archives of Food and Nutritional Science | 2024 | Peer-reviewed | US Pb, Cd, tAs, Al, Zn, Cr, Ni occurrence in 10 commercial baby and toddler food products across 7 anonymized brands, purchased from a local retail store in... (n=10) |
| 29 | [[sources/gatti2024-heavy-metal-nanoparticles-formula-breast-milk\|Gatti et al. 2024]]. *Heavy Metal Nanoparticle Detection in Human and Formula Milk*, Foods 13(19):3178 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 30 | [[sources/meli2024-chemical-characterization-baby-food-italy\|Meli et al. 2024]]. *Chemical characterization of baby food consumed in Italy*, PLOS ONE | 2024 | Peer-reviewed | European baby-food and powdered-milk analytical context |
| 31 | [[sources/pikounis-urinary-biomarkers-infant-formula-vs-human-milk\|Pikounis et al. 2024]]. *Urinary biomarkers of exposure to toxic and essential elements: A comparison of infants fed with human milk or formula*, Environmental Epidemiology | 2024 | Peer-reviewed | Urinary biomarker comparison of US formula-fed vs breastfed infants for As, Pb, Cd, Hg, and Mn; supports formula as dominant infant metal exposure driver |
| 32 | [[sources/rabiu2024-gusau-infant-formulas-children-foods-metals\|Rabiu et al. 2024]]. *Assessment of the Risk of Heavy Metals Contamination in Infant Formulas and Children Food Products Available in Gusau, Zamfara State, Nigeria*, International Journal of Science for Global Sustainability (IJSGS) 10(2), 2024 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 33 | [[sources/soni2024-additives-contaminants-infant-foods-review\|Soni et al. 2024]]. *Food additives and contaminants in infant foods: a critical review of their health risk, trends and recent developments*, Food Production, Processing and Nutrition | 2024 | Peer-reviewed | US/EU/IN Al occurrence in Narrative review of food additives and contaminants in infant foods; no original measurements. Synthesizes EFSA opinions, US FDA... |
| 34 | [[sources/soto-ocana2024-metal-availability-early-life-microbiome\|Ocaña et al. 2024]]. *Metal availability shapes early life microbial ecology and community succession*, mBio 15(7):e00854-24 | 2024 | Peer-reviewed | Microbiome mechanism context: formula-fed infant gut metal levels (Zn, Mn, Fe, Cu) exceed breastfed levels and shape early microbial community succession |
| 35 | [[sources/spungen2024-fda-tds-infant-lead-cadmium\|Spungen et al. 2024]]. *Infants' and young children's dietary exposures to lead and cadmium: FDA total diet study 2018-2020*, Food Additives & Contaminants: Part A | 2024 | Peer-reviewed | FDA Total Diet Study infant Pb and Cd context |
| 36 | [[sources/tatsuta2024-mehg-duplicate-diet-children-japan\|Tatsuta et al. 2024]]. *Dietary intake of methylmercury by 0–5 years children using the duplicate diet method in Japan*, Environmental Health and Preventive Medicine | 2024 | Peer-reviewed | Japanese duplicate-diet MeHg and tHg intake in children 0–5 years across formula-milk, baby-food, and toddler-meal stages |
| 37 | [[sources/alfaraji2023-infant-formula-baghdad-minerals\|ASAR 2023]]. *The detection of some minerals in infant formula available in local markets*, Iraqi Journal of Market Research and Consumer Protection | 2023 | Peer-reviewed | IQ Pb, Cu occurrence in Powdered infant formula samples collected from local markets in Baghdad Governorate, Iraq, July-August 2021 (n=10) |
| 38 | [[sources/alharbi2023-baby-foods-saudi-arabia-heavy-metals\|Alharbi et al. 2023]]. *Occurrence and dietary exposure assessment of heavy metals in baby foods in the Kingdom of Saudi Arabia*, Food Science & Nutrition | 2023 | Peer-reviewed | Saudi Arabia 2020 NFMP infant formula stages 1 and 2 Pb, Cd, and tAs concentrations by ICP-MS (n=61 formula products) |
| 39 | [[sources/arellano2023-dairy-products-arsenic-argentina\|Arellano et al. 2023]]. *Arsenic risk assessment through dairy products ingestion*, Arsenic in the Environment: Bridging Science to Practice for Sustainable Development | 2023 | Conference proceedings | AR tAs occurrence in Raw bovine, caprine, and ovine milk from 37 farms in Cordoba and Buenos Aires provinces, plus market commercial... (n=157) |
| 40 | [[sources/barca2023-a-comprehensive-review-on-infant\|Barca et al. 2023]]. *A comprehensive review on infant*, Peer-reviewed article | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 41 | [[sources/demir2023-infant-formulas-turkey-toxic-elements\|Demir et al. 2023]]. *Estimated daily intake and health risk assessment of toxic elements in infant formulas*, British Journal of Nutrition | 2023 | Peer-reviewed | TR/EU Al, Mn, Co, Cu, Zn, tAs, Se, Cd, Sn, Pb, tHg occurrence in 72 powdered cow-milk-based infant formula products from 16 anonymized brands in Turkiye, covering 0-6 month infant formula, follow-on... (n=72) |
| 42 | [[sources/eu2023-915-lead-infant-young-child-foods\|EU 2023]]. *Commission Regulation (EU) 2023/915 — Lead Maximum Levels for Infant and Young-Child Foods*, Official Journal of the European Union / EUR-Lex consolidated regulation | 2023 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 43 | [[sources/july2023-arsenic-contamination-in-rice-radiation-and-chemical-methods\|/ 2023]]. *Arsenic contamination in rice, radiation and chemical methods*, Peer-reviewed article | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 44 | [[sources/martincarrasco2023-breast-milk-infant-formula-review\|Martín-Carrasco et al. 2023]]. *Comparison between pollutants found in breast milk and infant formula in the last decade: A review*, Science of the Total Environment | 2023 | Peer reviewed review | EU/MA/NG Pb, Cd, tHg, MeHg, tAs, Al, Cr, Cu, Ni, Zn, Fe, Mn, Co, Sn, Se, Sb occurrence in Narrative review of 65 breast-milk studies and 73 infant-formula studies published 2012–2022, covering metals, heat-treatment products, pharmaceuticals, mycotoxins,... |
| 45 | [[sources/ozturk2023-kirsehir-infant-formula-elements\|Ozturk et al. 2023]]. *Assessment of some element content and potential health risks in infant formulas available in Turkish markets*, Turkish Journal of Analytical Chemistry 5(1):17-24 | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 46 | [[sources/shawahna2023-breastmilk-cadmium-levels-and-estimated\|Shawahna et al. 2023]]. *Breastmilk cadmium levels and estimated*, Peer-reviewed article | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 47 | [[sources/usda-fas2023-china-gb-2762-2022-translation\|USDA 2023]]. *China Releases the Standard for Maximum Levels of Contaminants in Foods (USDA FAS GAIN Report CH2023-0040, unofficial translation of GB 2762-2022)*, USDA Foreign Agricultural Service, Global Agricultural Information Network (GAIN), Report Number CH2023-0040 | 2023 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 48 | [[sources/almeida2022-brazil-infant-formula-toxic-metals\|Almeida et al. 2022]]. *Toxic Metals and Metalloids in Infant Formulas Marketed in Brazil, and Child Health Risks According to the Target Hazard Quotients and Target Cancer Risk*, International Journal of Environmental Research and Public Health 19(18):11178 | 2022 | Peer-reviewed | Brazil cow-milk infant formula powder ranges for Al, tAs, Sn, and tHg |
| 49 | [[sources/bair2022-infant-toddler-food-heavy-metals-policy\|Bair 2022]]. *A Narrative Review of Toxic Heavy Metal Content of Infant and Toddler Foods and Evaluation of United States Policy*, Frontiers in Nutrition | 2022 | Peer-reviewed | US/EU tAs, iAs, Pb, Cd, tHg occurrence in Narrative review; no original measurements. Synthesizes US Congressional Subcommittee on Economic and Consumer Policy findings (Feb 2021 and... |
| 50 | [[sources/bfr2022-nickel-dietary-intake-germany-meal\|BfR 2022]]. *Nickel: estimate of long-term intake via food based on the BfR MEAL Study*, BfR Communication No. 033/2022 | 2022 | Government report | DE/EU Ni occurrence in 840 food pools from 356 foods representing 90%+ of German food consumption; adults and adolescents N=13,926 (NVS II,... (n=840) |
| 51 | [[sources/floresaguilar2022-infant-formula-lead-spe-ce\|Flores-Aguilar et al. 2022]]. *Selective Pb(II)-Imprinted Polymer for Solid Phase Extraction in the Trace Determination of Lead in Infant Formula by Capillary Electrophoresis*, Journal of the Mexican Chemical Society | 2022 | Peer-reviewed | MX Pb occurrence in Twenty commercial infant formula samples analyzed for Pb after reconstitution according to manufacturer instructions; positive samples are reported... (n=20) |
| 52 | [[sources/gredilla2022-powdered-milk-hazardous-elements\|Gredilla et al. 2022]]. *A Rapid Routine Methodology Based on Chemometrics to Evaluate the Toxicity of Commercial Infant Milks Due to Hazardous Elements*, Food Analytical Methods | 2022 | Peer-reviewed | BR/CO Li, Al, Mg, Ti, V, Cr, Mn, Fe, Co, Ni, Cu, Zn, tAs, Se, Cd, Sn, Sb, Ba, tHg, Tl, Pb, Mo occurrence in Twelve commercial powdered milk formulas purchased in representative cities of Brazil and Colombia: nine child/infant milks and three... (n=12) |
| 53 | [[sources/marques2022-milks-plant-based-drinks-trace-elements\|Marques et al. 2022]]. *Essential and Non-essential Trace Elements in Milks and Plant-Based Drinks*, Biological Trace Element Research 200(10):4674-4685 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 54 | [[sources/ouyang2022-early-life-microbiota-delivery-feeding\|Ouyang et al. 2022]]. *Early Life Microbiota — Impact of Delivery Mode and Infant Feeding*, Comprehensive Gut Microbiota, Volume 2 (Elsevier), Chapter 2.03, pp. 25-38 | 2022 | Review | This **B-tier review chapter** from Elsevier's *Comprehensive Gut Microbiota* Volume 2 synthesizes ~75 cited primary studies on infant gut microbiome... |
| 55 | [[sources/astolfi2021-italy-powdered-infant-formula-elements\|Astolfi et al. 2021]]. *Determination of 40 Elements in Powdered Infant Formulas and Related Risk Assessment*, International Journal of Environmental Research and Public Health | 2021 | Peer-reviewed | Italian powdered infant formula occurrence for Al, tAs, Cd, Cr, Ni, Pb, Sn across 22 samples (soy/non-soy not split) |
| 56 | [[sources/eu-2021-1323-cadmium-foodstuffs-amendment\|EU 2021]]. *Commission Regulation (EU) 2021/1323 of 10 August 2021 amending Regulation (EC) No 1881/2006 as regards maximum levels of cadmium in certain foodstuffs*, Official Journal of the European Union (OJ L 288, 11.8.2021, p. 13–18) | 2021 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 57 | [[sources/karimidehcheshmeh2021-iran-infant-formula-lead-cadmium\|Karimi et al. 2021]]. *Evaluation of Aflatoxin M1 and Heavy Metal in Raw Materials and Infant Formula Produced in Pegah Dairy Plants, IRAN*, Journal of Chemical Health Risks (2021) 11(1), 55-62 | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 58 | [[sources/lodhi2021-methyl-inorganic-mercury-infant-formula\|Lodhi et al. 2021]]. *Evaluation of the Methyl and Inorganic Mercury in Infant Formula Milk and Cereals Samples: Estimated Risk Assessment in Children under 2.0 Years*, ACS Food Science & Technology | 2021 | Peer-reviewed | PK tHg, MeHg occurrence in 20 infant formula milk samples (starting, follow-on, grown-up) and 10 baby cereal samples purchased in Hyderabad, Pakistan (n=30) |
| 59 | [[sources/marques2021-trace-elements-milks-plant-based-drinks\|Marques et al. 2021]]. *Essential and Non-essential Trace Elements in Milks and Plant-Based Drinks*, Biological Trace Element Research | 2021 | Peer-reviewed | Spain cow milk, follow-on formula, and plant-based drinks Pb, tHg, Ni, U occurrence; follow-on formula included as broad infant-formula context |
| 60 | [[sources/may2021-journal-of-animal-science-2021-vol-99-no\|May 2021]]. *Journal of Animal Science, 2021, Vol. 99, No. 6, 1–10*, Peer-reviewed article | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 61 | [[sources/mielech2021-contamination-food-infants-toddlers\|Mielech et al. 2021]]. *Assessment of the Risk of Contamination of Food for Infants and Toddlers*, Nutrients | 2021 | Review | PL/NO/US Pb, Cd, tAs, iAs, tHg occurrence in Narrative literature review of 83 publications (2004–2021, mainly October 2020–March 2021 search window) on contaminants in foods for... |
| 62 | [[sources/rothstein2021-vulnerable-families-and-costly-formula-a\|Rothstein et al. 2021]]. *Vulnerable families and costly formula: a*, Peer-reviewed article | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 63 | [[sources/saraiva2021-chromium-speciation-milk-meat-cooking-france\|Saraiva et al. 2021]]. *Chromium speciation analysis in raw and cooked milk and meat samples by species-specific isotope dilution and HPLC-ICP-MS*, Food Additives & Contaminants Part A 38(2):304-314 | 2021 | Peer-reviewed | Cr(VI) not detected in any of 10 infant formula milk samples by SS-ID-HPLC-ICP-MS; supersedes older studies reporting Cr(VI) in formula matrices |
| 64 | [[sources/state2021-health-risk-evaluation-of-selected-heavy-metals-in\|State et al. 2021]]. *Health Risk Evaluation of Selected Heavy Metals in Infant Nutrition Formula in Cross*, Peer-reviewed article | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 65 | [[sources/bfr2020-aluminium-faq-consumer-products\|BfR 2020]]. *FAQs about aluminium in food and products intended for consumers*, BfR FAQ of 20 July 2020 | 2020 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 66 | [[sources/cfia2020-toxic-metals-selected-foods-2018-19\|CFIA 2020]]. *Toxic Metals in Selected Foods – April 1, 2018 to March 31, 2019: Food chemistry – Targeted surveys – Final report*, Canadian Food Inspection Agency | 2020 | Government report | CA tAs, Cd, Pb, tHg occurrence in Retail food samples (bran products, infant formula, meal replacement beverages, protein powders, rice products) collected from 6 Canadian... (n=985) |
| 67 | [[sources/dehghani2020-food-lead-cadmium-mspe\|Zahra et al. 2020]]. *Magnetic Multi-Walled Carbon Nanotubes Modified with Polythiophene as a Sorbent for Simultaneous Solid Phase Microextraction of Lead and Cadmium from Water and Food Samples*, Analytical and Bioanalytical Chemistry Research | 2020 | Peer-reviewed | IR Pb, Cd occurrence in Black tea, rice, infant dry formula milk, and cow milk samples purchased in Yazd, Iran (n=5) |
| 68 | [[sources/elsheikh2020-toxic-trace-elements-children-foods-infant-formulae-saudi\|Elsheikh et al. 2020]]. *Evaluation of Some Toxic and Essential Trace Elements in Children Foods and Infant Formulae by Using ICP-OES*, Asian Journal of Chemistry 32(6):1273-1278 | 2020 | Peer-reviewed | Saudi Arabia infant formula and children's foods Al, Pb, Cd, tAs occurrence by ICP-OES; elevated Al in infant formula subset (n=3 brands) |
| 69 | [[sources/igweze2020-al-as-hg-infant-formula-nigeria\|Igweze et al. 2020]]. *Public Health and Paediatric Risk Assessment of Aluminium, Arsenic and Mercury in Infant Formulas Marketed in Nigeria*, Sultan Qaboos University Medical Journal 20(1):e63-e70 | 2020 | Peer-reviewed | Nigeria market milk-based infant formula Al, tAs, and tHg concentrations by AAS (milk-based subset n=9) |
| 70 | [[sources/su2020-infant-formula-china-toxic-elements\|Su et al. 2020]]. *Content and Dietary Exposure Assessment of Toxic Elements in Infant Formulas from the Chinese Market*, Foods 9(12):1839 | 2020 | Peer-reviewed | China Beijing market cow milk-based infant formula Cr, tAs, Cd, Pb across stages 1–4 (n=93; ICP-MS, wet weight) |
| 71 | [[sources/chekri2019-french-infant-toddler-tds-trace-elements\|Chekri et al. 2019]]. *Trace element contents in foods from the first French Total Diet Study on infants and toddlers*, Journal of Food Composition and Analysis | 2019 | Peer-reviewed | French TDS Al, tAs, Cd, Cr, Ni, Sn mean and max in infant formula, follow-on formula, and growing-up milk as consumed (soy/non-soy not split) |
| 72 | [[sources/depa2019-baby-food-lead-cadmium\|Depa 2019]]. *Heavy Metals in Baby Foods and Cereal Products*, Turkish Journal of Computer and Mathematics Education | 2019 | Peer-reviewed | Pb, Cd occurrence in Baby foods and cereal products, including milk powder and cereal-based products (n=63) |
| 73 | [[sources/depaiva2019-baby-food-infant-formula-inorganic-contaminants\|Paiva et al. 2019]]. *Occurrence and determination of inorganic contaminants in baby food and infant formula*, Current Opinion in Food Science | 2019 | Peer reviewed review | global/BR/CN tAs, iAs, Cd, Pb, Al, Cu, tHg, MeHg, Zn, Ni occurrence in Baby foods and infant formulas, including infant formula, follow-on formula, cereals, purees, teething biscuits, rice-based baby foods, and... (n=Review article; multiple cited studies) |
| 74 | [[sources/editor2019-manganese-levels-infant-formula\|Editor 2019]]. *Manganese Levels in Infant Formula and Young Child Nutritional Beverages in the United States and France*, Unknown | 2019 | Journal article | US/FR Mn occurrence in Commercial infant formulas and nutritional beverages marketed in the United States and France (n=Unknown) |
| 75 | [[sources/frisbie2019-manganese-infant-formula-beverages\|Frisbie et al. 2019]]. *Manganese levels in infant formula and young child nutritional beverages in the United States and France: Comparison to breast milk and regulations*, PLOS ONE | 2019 | Peer-reviewed | US/FR/EU Mn occurrence in 44 infant formulas and young-child nutritional beverage products purchased in the United States (n=25) and France (n=19), selected... (n=44) |
| 76 | [[sources/gardener2019-pb-cd-us-infant-formula-baby-foods\|Gardener et al. 2019]]. *Lead and cadmium contamination in a large sample of United States infant formulas and baby foods*, Science of the Total Environment | 2019 | Peer-reviewed | US Pb, Cd occurrence in 564 US baby food and infant formula products purchased from Denver CO area retail, online, and direct-to-consumer channels;... (n=564) |
| 77 | [[sources/hernandez2019-cr-vi-cr-iii-milk-dairy-cereal-france\|Hernandez et al. 2019]]. *Cr(VI) and Cr(III) in milk, dairy and cereal products and dietary exposure assessment*, Food Additives & Contaminants Part B: Surveillance | 2019 | Peer-reviewed | Cr(VI) not detected in 68 French dairy and cereal products by LC-ICP-MS; supports Cr(VI) absence in milk-based formula matrices |
| 78 | [[sources/houlihan2019-hbbf-whats-in-baby-food\|Houlihan et al. 2019]]. *What's in My Baby's Food? A National Investigation Finds 95 Percent of Baby Foods Tested Contain Toxic Chemicals That Lower Babies' IQ, Including Arsenic and Lead*, Healthy Babies Bright Futures | 2019 | Nonprofit | US tAs, iAs, Pb, Cd, tHg occurrence in 168 commercial baby food containers, 61 brands, 13 food types; purchased from 14 US metropolitan areas and 15... (n=168) |
| 79 | [[sources/igweze2019-trace-metals-infant-formula-nigeria\|Igweze et al. 2019]]. *Appropriateness of Essentials Trace Metals in Commonly Consumed Infant Formulae in Nigeria*, Open Access Macedonian Journal of Medical Sciences 7(23):4168–4175 | 2019 | Peer-reviewed | Cited reference from Open Access Macedonian Journal of Medical Sciences |
| 80 | [[sources/kuznetsova2019-milk-infant-formulas-heavy-metals\|Kuznetsova et al. 2019]]. *Heavy metals in milk infant formulas*, Food Science and Technology | 2019 | Peer-reviewed | UA/BY/PL Pb, Cu, Zn occurrence in Seven dry milk formula products labeled for infants from 6 months to 1 year, developed/manufactured in Ukraine, Belarus,... (n=7) |
| 81 | [[sources/redgrove2019-prescription-infant-formulas-aluminium\|Redgrove et al. 2019]]. *Prescription Infant Formulas Are Contaminated with Aluminium*, International Journal of Environmental Research and Public Health 16(5):899 | 2019 | Peer-reviewed | Al contamination levels in UK prescription infant formulas (RTF and powdered; n=24), including preterm, hydrolysed, and amino-acid-based types |
| 82 | [[sources/vella2019-malta-infant-foods-formulae-metals\|Vella et al. 2019]]. *Consumption of Minerals, Toxic Metals and Hydroxymethylfurfural: Analysis of Infant Foods and Formulae*, Toxics 2019, 7, 33 | 2019 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 83 | [[sources/bfr2018-infant-food-cadmium-lead\|BfR 2018]]. *EU maximum levels for cadmium in food for infants and young children sufficient - Exposure to lead should fundamentally be reduced to the achievable minimum*, BfR Opinion No. 026/2018 | 2018 | Government report | DE/EU Cd, Pb occurrence in BfR assessment of German Federal Control Plan 2015 and Monitoring 2015 occurrence data for foods for infants and... (n=522) |
| 84 | [[sources/eticha2018-infant-formula-metals-mekelle-ethiopia\|Eticha et al. 2018]]. *Infant Exposure to Metals through Consumption of Formula Feeding in Mekelle, Ethiopia*, International Journal of Analytical Chemistry, Vol. 2018, Article 2985698 | 2018 | Peer-reviewed | Ethiopia market infant formula Pb, Cd, As, and Cr concentrations by AAS; sub-Saharan African market context |
| 85 | [[sources/meyer2018-hydrolysed-rice-formula-arsenic\|Meyer et al. 2018]]. *Low inorganic arsenic in hydrolysed-rice formula used for cow's milk protein allergy*, Pediatric Allergy and Immunology | 2018 | Peer-reviewed | iAs in 5 EU hydrolysed rice formulas for cow-milk-allergic infants; concentrations substantially above conventional dairy-based formula iAs levels |
| 86 | [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food\|Signes-Pastor et al. 2018]]. *Infants' dietary arsenic exposure during transition to solid food*, Scientific Reports 8(1):7114 | 2018 | Peer-reviewed | Infant dietary arsenic and biomarker context |
| 87 | [[sources/akhtar2017-pakistan-infant-formula-nickel-aflatoxin\|Akhtar et al. 2017]]. *Determination of aflatoxin M1 and heavy metals in infant formula milk brands available in Pakistani markets*, Korean Journal for Food Science of Animal Resources | 2017 | Peer-reviewed | Pakistan market milk-based infant formula Ni, Pb, and Cd concentrations (n=13 brands; matrix-axis exact for non-soy) |
| 88 | [[sources/dominguez2017-tenerife-infant-formula-metals\|Domínguez et al. 2017]]. *Essential and Toxic Metals in Infant Formula from the European Community*, Open Access Journal of Toxicology 2(2):555585 | 2017 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 89 | [[sources/durovic2017-human-milk-infant-formula-microelements\|Durovic et al. 2017]]. *Determination of Microelements in Human Milk and Infant Formula Without Digestion by ICP-OES*, Acta Chimica Slovenica | 2017 | Peer-reviewed | ME/RS Zn, Fe, Cu occurrence in 28 mature human milk samples from lactating mothers and 15 powdered infant formula units representing five formula products... (n=43) |
| 90 | [[sources/scheer2017-aluminium-tolerable-intake-toys\|SCHEER 2017]]. *Final Opinion on tolerable intake of aluminium with regards to adapting the migration limits for aluminium in toys*, Scientific Committee on Health, Environmental and Emerging Risks (SCHEER), European Commission | 2017 | Government report | EU Al occurrence in Review of regulatory opinions and dietary exposure data for children and adults |
| 91 | [[sources/unuvar2017-commercial-infant-formula-elements-turkey\|Unuvar et al. 2017]]. *Determination of Element Concentrations in Commercial Infant Formulas Using Atomic Absorption Spectrometry*, Atomic Spectroscopy | 2017 | Peer-reviewed | TR Al, Pb, Fe, Mg, Zn occurrence in Twenty commercial infant formula samples from five manufacturers, purchased from pharmacies and supermarkets in Malatya, Turkey and grouped... (n=20) |
| 92 | [[sources/anses2016-eati-infant-tds-inorganic-compounds\|Agence nationale de securite sanitaire de l'alimentation 2016]]. *Etude de l'alimentation totale infantile (EATi), Tome 2, Partie 2: Composes inorganiques*, ANSES | 2016 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 93 | [[sources/carignan2016-breast-milk-formula-arsenic-first-year-cohort\|Carignan et al. 2016]]. *Contribution of breast milk and formula to arsenic exposure during the first year of life in a U.S. prospective cohort*, Journal of Exposure Science and Environmental Epidemiology, Vol. 26, No. 5, pp. 452-457 | 2016 | Peer-reviewed | US NHBCS prospective first-year iAs and tAs exposure trajectory by feeding mode; longitudinal arsenic accumulation in formula-fed infants |
| 94 | [[sources/fsa2016-infant-food-formula-metals-survey\|FSA 2016]]. *Survey of metals in commercial infant foods, infant formula and non-infant specific foods*, UK Food Standards Agency report FS102048 | 2016 | Government report | UK dry first/hungrier milk category values for iAs, Cd, Pb, and Ni |
| 95 | [[sources/pacquette2016-icp-ms-as-cd-hg-pb-infant-formula-validation\|Pacquette et al. 2016]]. *Simultaneous Determination of Arsenic, Cadmium, Mercury, and Lead in Raw Ingredients, Nutritional Products, and Infant Formula by Inductively Coupled Plasma Mass Spectrometry: Single-Laboratory Validation*, Journal of AOAC International, Vol. 99, No. 3, pp. 766-779 | 2016 | Peer-reviewed | ICP-MS method validation for simultaneous As, Cd, Hg, Pb in raw ingredients and infant formula; analytical method basis for occurrence surveys |
| 96 | [[sources/shibata2016-arsenic-rice-cereal-risk-assessment-us\|Shibata et al. 2016]]. *Risk Assessment of Arsenic in Rice Cereal and Other Dietary Sources for Infants and Toddlers in the U.S.*, International Journal of Environmental Research and Public Health 13(4):361 | 2016 | Peer-reviewed | US probabilistic iAs exposure modeling for infant rice cereal and formula (B-tier); exposure estimates derived from FDA survey data, not independent measurements |
| 97 | [[sources/abdelkhalek2015-mansoura-milk-powder-infant-formula-metals\|Abdelkhalek et al. 2015]]. *Assessment of Heavy Metals Residues in Milk Powder and Infant Milk Formula Sold in Mansoura City, Egypt*, Alexandria Journal of Veterinary Sciences 2015, 47: 71-77 | 2015 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 98 | [[sources/carignan2015-arsenic-exposure-breastfed-formula-fed-infants\|Carignan et al. 2015]]. *Estimated Exposure to Arsenic in Breastfed and Formula-Fed Infants in a United States Cohort*, Environmental Health Perspectives, Vol. 123, No. 5, pp. 500-506 | 2015 | Peer-reviewed | Cited reference from Environmental Health Perspectives |
| 99 | [[sources/efsa2015-nickel-food-water\|EFSA 2015]]. *Scientific Opinion on the risks to public health related to the presence of nickel in food and drinking water*, EFSA Journal 2015;13(2):4002, 202 pp. | 2015 | Government report | EU Ni occurrence in 18,885 food samples and 25,700 drinking water samples (final dataset after exclusions) submitted to EFSA from 15 European... (n=18885) |
| 100 | [[sources/eu2015-consolidated-1881-2006-contaminants\|EU 2015]]. *Commission Regulation (EC) No 1881/2006, consolidated text of 21 May 2015*, EUR-Lex consolidated text, CELEX 02006R1881-20150521 | 2015 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 101 | [[sources/lodico2015-infant-formula-metals\|Lo et al. 2015]]. *Simultaneous Determination of As, Cu, Cr, Se, Sn, Cd, Sb and Pb Levels in Infant Formulas by ICP-MS after Microwave-Assisted Digestion: Method Validation*, Journal of Environmental & Analytical Toxicology | 2015 | Peer-reviewed | IT tAs, Cr, Sn, Cd, Pb, Sb occurrence in infant formula samples analyzed during ICP-MS method validation |
| 102 | [[sources/mania2015-toxic-elements-infant-food-poland\|Mania et al. 2015]]. *Toxic Elements in Commercial Infant Food, Estimated Dietary Intake, and Risk Assessment in Poland*, Polish Journal of Environmental Studies | 2015 | Peer-reviewed | PL/EU Pb, Cd, tAs, tHg occurrence in Approximately 1,000 commercial infant-food samples collected from retail markets in all Polish provinces during the 2009-2013 sanitary-epidemiological monitoring... (n=1000) |
| 103 | [[sources/odhiambo2015-infant-formula-nairobi-trace-elements\|Odhiambo et al. 2015]]. *Toxic trace elements in different brands of milk infant formulae in Nairobi market, Kenya*, African Journal of Food Science | 2015 | Peer-reviewed | KE Al, Cd, Pb, Ni occurrence in Seven imported cow-milk infant formula powder products for infants aged 0-6 months, purchased from stores in Nairobi County,... (n=7) |
| 104 | [[sources/schmidt2015-arsenic-infancy-commentary\|Schmidt 2015]]. *Arsenic Exposure in Infancy: Estimating the Contributions of Well Water and Human Milk*, Environmental Health Perspectives 123(5):A137 | 2015 | News | C-tier EHP news commentary summarizing Carignan 2015 infant arsenic findings; no primary data, included as corpus document only |
| 105 | [[sources/efsa2014-dietary-exposure-iAs\|EFSA 2014]]. *Dietary exposure to inorganic arsenic in the European population*, EFSA Journal 2014;12(3):3597 | 2014 | Government report | EU iAs, tAs concentrations (n=103773) |
| 106 | [[sources/fsa2014-infant-foods-metals\|FSA 2014]]. *Survey of metals and other elements in commercial infant foods, infant formula and non-infant specific foods*, Food Standards Agency report | 2014 | Government report | GB Al, Sb, tAs, iAs, Cd, Cr, Cu, Pb, Mn, tHg, Ni, Se, Sn, Zn occurrence in Forty-seven infant formula samples, 200 commercial infant foods, and 50 composite 'other foods' samples purchased from UK retail... (n=297) |
| 107 | [[sources/lutfullah2014-peshawar-dried-fluid-milk-metals\|Lutfullah et al. 2014]]. *Comparative study of heavy metals in dried and fluid milk in Peshawar by atomic absorption spectrophotometry*, The Scientific World Journal | 2014 | Peer-reviewed | Pakistan dried infant formula Pb, Cd, Cr, Ni occurrence by AAS; soy/non-soy not split; Ni in infant formula group is primary contribution |
| 108 | [[sources/sipahi2014-toxic-metals-infant-formulas-turkey\|Sipahi et al. 2014]]. *Safety assessment of essential and toxic metals in infant formulas*, The Turkish Journal of Pediatrics 56(4):385-391 | 2014 | Peer-reviewed | Turkey milk-based infant formula Pb, Cd, Al, Mn, Cr, Co by GFAAS (milk-based n=28; soy/non-soy not split) |
| 109 | [[sources/chuchu2013-aluminium-in-infant-formulas\|Chuchu et al. 2013]]. *The aluminium content of infant formulas remains too high*, BMC Pediatrics | 2013 | Peer-reviewed | Al product means and prepared estimates from powder |
| 110 | [[sources/cot2013-uk-aluminium-infant-diet\|UK Committee on Toxicity 2013]]. *Statement on the potential risks from aluminium in the infant diet*, Committee on Toxicity (COT), Statement 2013/01, June 2013 | 2013 | Government report | UK Al occurrence in Synthesis of UK Drinking Water Inspectorate 2011 tap-water survey (n=42,400 England/Wales, n=1,730 Northern Ireland, n=5,020 Scotland); FSA 2006... |
| 111 | [[sources/efsa2012-cadmium-dietary-exposure-europe\|EFSA 2012]]. *Cadmium dietary exposure in the European population*, EFSA Journal 2012;10(1):2551 | 2012 | Government report | EU Cd occurrence in Cadmium occurrence results in food submitted to EFSA from 22 EU Member States, 3 European Economic Area or... (n=178541) |
| 112 | [[sources/jackson2012-arsenic-organic-foods-brown-rice-syrup\|Jackson et al. 2012]]. *Arsenic, Organic Foods, and Brown Rice Syrup*, Environmental Health Perspectives | 2012 | Peer-reviewed | Infant formula tAs values in products without organic brown rice syrup |
| 113 | [[sources/jackson2012-arsenic-speciation-infant-formulas-first-foods\|Jackson et al. 2012]]. *Arsenic concentration and speciation in infant formulas and first foods*, Pure and Applied Chemistry, Vol. 84, No. 2, pp. 215-223 | 2012 | Peer-reviewed | U.S. infant formula iAs speciation by HPLC-ICP-MS |
| 114 | [[sources/pandelova2012-eu-baby-food-formula-elements\|Pandelova et al. 2012]]. *Ca, Cd, Cu, Fe, Hg, Mn, Ni, Pb, Se, and Zn contents in baby foods from the EU market: Comparison of assessed infant intakes with the present safety limits for minerals and trace elements*, Journal of Food Composition and Analysis | 2012 | Peer-reviewed | EU pooled market-basket formula values, including milk-formula and soy-formula baskets |
| 115 | [[sources/dabeka2011-canada-infant-formula-lead-cadmium-aluminum\|Dabeka et al. 2011]]. *Lead, cadmium and aluminum in Canadian infant formulae, oral electrolytes and glucose solutions*, Food Additives & Contaminants: Part A | 2011 | Peer-reviewed | Canadian as-consumed summary statistics for Pb, Cd, and Al |
| 116 | [[sources/fsanz2011-23rd-australian-total-diet-study\|Zealand 2011]]. *The 23rd Australian Total Diet Study*, Food Standards Australia New Zealand | 2011 | Government report | AU/NZ Al, tAs, iAs, Cd, Pb, tHg, iHg, MeHg occurrence in Ninety-two Australian foods and beverages, including tap and bottled water, represented by 570 composite samples; each composite used... (n=570) |
| 117 | [[sources/burrell2010-aluminium-in-infant-formulas\|Burrell et al. 2010]]. *There is (still) too much aluminium in infant formulas*, BMC Pediatrics | 2010 | Peer-reviewed | Al product means and prepared estimates from powder |
| 118 | [[sources/castro2010-brasilia-infant-formula-milk-pb-cd\|De et al. 2010]]. *Toxic Metals (Pb and Cd) and Their Respective Antagonists (Ca and Zn) in Infant Formulas and Milk Marketed in Brasilia, Brazil*, International Journal of Environmental Research and Public Health 2010, 7: 4062-4077 | 2010 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 119 | [[sources/efsa-lead-contam-2010\|EFSA 2010]]. *Scientific Opinion on Lead in Food*, EFSA Journal 2010;8(4):1570 | 2010 | Government report | EU Pb occurrence in Aggregated EU occurrence data: 94,126 quantified analytical results across 14 Member States, Norway and three commercial operators (2003–2009),... (n=94126) |
| 120 | [[sources/efsa-cadmium-contam-2009\|EFSA 2009]]. *Scientific Opinion of the Panel on Contaminants in the Food Chain on a request from the European Commission on cadmium in food*, The EFSA Journal | 2009 | Government report | Cadmium toxicology and regulatory context |
| 121 | [[sources/kazi2009-toxic-elements-in-infant-formulae\|Kazi et al. 2009]]. *Determination of toxic elements in infant formulae by using electrothermal atomic absorption spectrometer*, Food and Chemical Toxicology | 2009 | Peer-reviewed | Pakistani milk-based dried-powder summary statistics for Pb, Cd, and Al |
| 122 | [[sources/ljung2007-manganese-drinking-water-guideline\|Ljung et al. 2007]]. *Time to Re-evaluate the Guideline Value for Manganese in Drinking Water?*, Environmental Health Perspectives 115(11):1533-1538 | 2007 | Peer-reviewed | Mn neurotoxicity review for drinking water and reconstituted infant formula; supports the case that WHO Mn guideline is insufficiently protective for formula-fed infants |
| 123 | [[sources/cot2003-infant-food-metals\|Committee on Toxicity of 2003]]. *COT statement on a survey of metals in infant food*, Committee on Toxicity statement | 2003 | Government report | GB Al, Sb, tAs, Cd, Cr, Cu, Pb, tHg, Ni, Se, Sn, Zn occurrence in Commercial UK baby foods and formulae, including infant formulae, manufactured baby foods, desserts, rusks, and infant drinks, surveyed... (n=189) |
| 124 | [[sources/scelfo2000-lead-calcium-supplements\|Scelfo et al. 2000]]. *Lead in Calcium Supplements*, Environmental Health Perspectives 108(4): 309–313 | 2000 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 125 | [[sources/soares2000-chromium-vi-powdered-milk-formulas\|Soares et al. 2000]]. *Selective Determination of Chromium (VI) in Powdered Milk Infant Formulas by Electrothermal Atomization Atomic Absorption Spectrometry after Ion Exchange*, Journal of AOAC International 83(1):220-223 | 2000 | Peer-reviewed | Portugal powdered milk formula Cr(VI) method and application |
| 126 | [[sources/dabeka1987-canada-infant-formula-lead-cadmium\|Dabeka et al. 1987]]. *Lead, cadmium, and fluoride levels in market milk and infant formulas in Canada*, Journal of Association of Official Analytical Chemists 70(4):754-757 | 1987 | Study | Historical Canadian milk-base infant formula powder data for Cd and Pb |
| 127 | [[sources/kirkpatrick1980-trace-elements-canadian-baby-foods\|Kirkpatrick et al. 1980]]. *The Trace Element Content of Canadian Baby Foods and Estimation of Trace Element Intake by Infants*, Canadian Institute of Food Science and Technology Journal 13(4):154-161 | 1980 | Peer-reviewed | 1975 Canadian national survey of Pb, Cd, Cr, Ni in prepared and powdered infant formula (n=330 total; historical baseline; AAS method with 10 ppb LOD floor) |
<!-- END: hmi-source-legend -->
## Historical recalls and enforcement

FDA Closer to Zero infant-and-young-child food enforcement actions are the dominant Cat 1 regulatory-event context: the 2023 WanaBana cinnamon-applesauce Pb-chromate adulteration outbreak (detailed in [[ingredients/herbal-botanicals]] and the [[sources/napier2024-wanabana-lead-apple-cinnamon|Napier 2024 MMWR]] / [[sources/troeschel2024-cinnamon-applesauce-lead|Troeschel 2024]] reports) prompted FDA Import Alert 99-42 ([[sources/fda-import-alert-99-42-spice-lead|FDA 2024]]). Other Cat 1 regulatory events of note: the longstanding HBBF "Baby Food Heavy Metals" reports ([[sources/houlihan2019-hbbf-whats-in-baby-food|Houlihan 2019]]) and 2021 US House Subcommittee report drove FDA's Closer to Zero action-level rulemaking ([[sources/fda-ctz-Pb-babyfood-2025|FDA 2025]], [[sources/fda2020-ias-infant-rice-cereal-guidance|FDA 2020]]). Individual brand recall actions are not enumerated here; the recalls are framed as regulatory events that established the action-level framework currently in effect.

<!-- BEGIN: hmi-contradiction-watch -->
## Contradiction watch

The living-review detector has flagged **24** contributing source value(s) that disagree with the current synthesis by more than 2× the tolerance band. A re-synthesis pass for the affected (ingredient, metal) cell(s) is warranted; the synthesis claim is not retracted by this flag.

| Metal | Source | Reported value | Synthesis band | Spread | Direction |
| --- | --- | --- | --- | --- | --- |
| U | [[sources/almeida2022-brazil-infant-formula-toxic-metals]] | 0.4 ppb | 7 (typical) / 16 (P95) | 17.5× | below-cohort-median |
| U | [[sources/almeida2022-brazil-infant-formula-toxic-metals]] | 0.4 ppb | 7 (typical) / 16 (P95) | 17.5× | below-cohort-median |
| Pb | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] | 0.4 ppb | 4 (typical) / 97 (P95) | 10× | below-cohort-median |
| Cd | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] | 0.4 ppb | 4 (typical) / 12.3 (P95) | 10× | below-cohort-median |
| tAs | [[sources/fda2026-infant-formula-toxic-elements-special-survey]] | 1.3 ppb | 11 (typical) / 34 (P95) | 8.46× | below-cohort-median |
| tHg | [[sources/pandelova2012-eu-baby-food-formula-elements]] | 0.5 ppb | 3 (typical) / 113 (P95) | 6× | below-cohort-median |
| Sn | [[sources/almeida2022-brazil-infant-formula-toxic-metals]] | 7 ppb | 35 (typical) / 95 (P95) | 5× | below-cohort-median |
| Cd | [[sources/alharbi2023-baby-foods-saudi-arabia-heavy-metals]] | 60 ppb | 4 (typical) / 12.3 (P95) | 4.88× | above-cohort-p95 |

Full per-flag audit at `data/evidence/synthesis-contradictions.csv`. Trigger is documented in.
<!-- END: hmi-contradiction-watch -->

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex). When DOI minting comes online (see [[../docs/schemas/index.md|schema docs]]), each entry below will also link to a version-pinned DataCite DOI.

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| [ad172bca7](https://github.com/paleofoundation/heavymetalindex/commit/ad172bca7) | 2026-08-09 | correction | Narrative text revised |
| [b01ec52c3](https://github.com/paleofoundation/heavymetalindex/commit/b01ec52c3) | 2026-08-04 | major | 6 sources added; 1 section added; narrative text revised |
| [3a67e1307](https://github.com/paleofoundation/heavymetalindex/commit/3a67e1307) | 2026-08-02 | minor | Narrative text revised |
| [91c7d5591](https://github.com/paleofoundation/heavymetalindex/commit/91c7d5591) | 2026-08-02 | minor | Narrative text revised |
| [0f0b1cd7c](https://github.com/paleofoundation/heavymetalindex/commit/0f0b1cd7c) | 2026-08-01 | correction | Narrative text revised |
<!-- END: hmi-page-history -->

## Measurements filed from the retired ingredient page

These sources were cited on the ingredient record before that record was retired.

- [[sources/atsdr-aluminum-toxprofile-2008]]
- [[sources/atsdr-aluminum-toxprofile-2008\]]
- [[sources/bao2024-iron-homeostasis-intestinal-immunity-gut-microbiota]]
- [[sources/chen2021-imbalanced-zinc-gut-microbiota-markers]]
- [[sources/coryell2018-gut-microbiome-arsenic-toxicity-protection]]
- [[sources/efsa-arsenic-contam-2009]]
- [[sources/feng2022-pediococcus-gr1-heavy-metals-gut-microbiota-metabolome]]
- [[sources/hoen2018-infant-arsenic-gut-microbiome]]
- [[sources/igweze2020-al-as-hg-infant-formula-nigeria]]
- [[sources/odhiambo2015-infant-formula-nairobi-trace-elements]]
- [[sources/sipahi2014-toxic-metals-infant-formulas-turkey]]
- [[sources/soto-ocana2024-metal-availability-early-life-microbiome]]
