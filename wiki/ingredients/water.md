---
title: "Water"
dek: "Drinking water includes tap and bottled supplies and serves as a food ingredient and reconstitution medium. Explore the evidence on measured metals, source geology, plumbing and treatment."
rail_highlights:
  - label: Exposure
    text: Lead concentrations vary among drinking water surveys
    source: sources/hc2019-lead-drinking-water
    source_label: Health Canada
  - label: Limits
    text: Canada sets a lead guideline for drinking water
    source: sources/hc2019-lead-drinking-water
    source_label: Health Canada
  - label: Key distinction
    text: Bottled water non detects are not measured zeroes
    source: sources/fda2022-tds-elements-fy2018-fy2020
    source_label: FDA survey
type: ingredient
commodity: water
label: "Water"
aliases: [bottled water, still water, carbonated water]
category: water
contamination_profile:
  Pb:
    status: populated
    typical_ppb: [0, 9]
    p95_ppb: 21.6
    confidence: medium
    n_studies: 6
    last_reviewed: 2026-05-16
  Cd:
    status: populated
    typical_ppb: [0, 0.3]
    p95_ppb: 0.5
    confidence: medium
    n_studies: 6
    last_reviewed: 2026-05-16
  iAs:
    status: populated
    typical_ppb: [0, 5]
    p95_ppb: 6
    confidence: medium
    n_studies: 7
    last_reviewed: 2026-05-16
  tHg:
    status: populated
    typical_ppb: [0, 1]
    p95_ppb: 6
    confidence: low
    n_studies: 3
    last_reviewed: 2026-08-09
  Ni:
    status: populated
    typical_ppb: [0, 20]
    p95_ppb: 70
    confidence: medium
    n_studies: 4
    last_reviewed: 2026-05-16
  Al:
    status: populated
    typical_ppb: [0, 0]
    p95_ppb: 176.3
    confidence: medium
    n_studies: 4
    last_reviewed: 2026-05-16
  Cr:
    status: populated
    typical_ppb: [0, 50]
    p95_ppb: 100
    confidence: medium
    n_studies: 3
    last_reviewed: 2026-05-16
  Sn:
    status: populated
    typical_ppb: [0, 0]
    p95_ppb: 3.1
    confidence: low
    n_studies: 2
    last_reviewed: 2026-05-16
  tAs:
    status: populated
    typical_ppb: [0, 10]
    p95_ppb: 50
    confidence: medium
    n_studies: 8
    last_reviewed: 2026-05-16
  U:
    status: populated
    typical_ppb: [0, 5]
    p95_ppb: 30
    confidence: low
    n_studies: 2
    last_reviewed: 2026-05-16
drivers: []
lower_risk_variants: []
higher_risk_variants: []
used_in_products: [flavored-waters]
audience: [regulator, educator, consumer, app]
wiki_doi: null
evidence_coverage: complete
hmtc_standard: []
hmtc_standard_source: category-default:8
hmtc_panel: [Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr]
evidence_coverage_missing: []
updated: 2026-10-15
sources: 99
hero_image: /static/heroes/antimony-water-polyester.webp
quick_read:
  summary: "Drinking-water metals arise from source geology and plumbing, so sampling and treatment need to match the contamination pathway."
  points:
    - label: Metals of concern
      text: "[[metals/lead|lead]], inorganic arsenic, and uranium are key pathway concerns; other metals are also measured in drinking water."
    - label: Main drivers
      text: "aquifer geology drives inorganic arsenic and uranium, while service lines, solder, and fittings can release [[metals/lead|lead]]."
    - label: Practical framing
      text: "distinguish first-draw from running-water samples and match [[products/water-filters|treatment]] to the metal and where it enters the supply."
hero_image_alt: "A plain transparent water bottle, a clear drinking glass and folded white fabric illustrating drinking water ingredient context."
---

# Water

<!-- BEGIN: hmi-opening -->
<div class="hmi-quick-read">
  <div class="hmi-quick-read-label">Quick read</div>
  <p>Drinking-water metals arise from source geology and plumbing, so sampling and treatment need to match the contamination pathway.</p>
  <ul>
    <li><strong>Metals of concern:</strong> <a href="/metals/lead">lead</a>, inorganic arsenic, and uranium are key pathway concerns; other metals are also measured in drinking water.</li>
    <li><strong>Main drivers:</strong> aquifer geology drives inorganic arsenic and uranium, while service lines, solder, and fittings can release <a href="/metals/lead">lead</a>.</li>
    <li><strong>Practical framing:</strong> distinguish first-draw from running-water samples and match <a href="/products/water-filters">treatment</a> to the metal and where it enters the supply.</li>
  </ul>
</div>

This page draws on evidence from [[sources/fsa2016-infant-food-formula-metals-survey|UK Food Standards Agency]], [[sources/epa-arsenic-drinking-water-mcl|EPA]], [[sources/epa-iris-inorganic-arsenic-2025|EPA IRIS]], [[sources/jecfa-82nd-arsenic|JECFA]], [[sources/efsa-nickel-contam-2020|EFSA]], [[sources/atsdr-aluminum-toxprofile-2008|ATSDR]], [[sources/codex-cxs-193-1995|Codex Alimentarius]], and [[sources/hc2019-lead-drinking-water|Health Canada]], together with 7 peer-reviewed studies and 2 other cited sources. The complete citation list is at the bottom of the page.
<!-- END: hmi-opening -->

## Overview

FSA/Fera measured this ingredient or non-infant-specific food composite in Table 6 of the FS102048 survey. Exact concentration values remain in progress until Table 6 is parsed into structured ingredient rows with less-than and semi-quantitative flags preserved. [[sources/fsa2016-infant-food-formula-metals-survey]]

## Why this commodity accumulates heavy metals

Drinking water does not accumulate heavy metals through the biological mechanisms that apply to plant or animal food matrices. Instead, metals in potable water arise from two distinct source pathways. The first is source-water geochemistry: groundwater in aquifers underlain by arsenic-bearing minerals (sedimentary basins, volcanic tuffs, sulfide ore deposits) can carry naturally elevated iAs concentrations, with some regions of South Asia, South America, and the western United States documented as having groundwater As exceeding 10 ppb ([[sources/epa-arsenic-drinking-water-mcl]]). Uranium in groundwater similarly reflects geological uranium mineralisation. The second pathway, and the dominant one for Pb specifically, is distribution-system infrastructure: lead service lines, lead solder used in older copper plumbing, and lead-bearing brass fittings can release Pb into tap water at points of use, particularly in building with pre-1986 plumbing when water is corrosive or sits stagnant. This is not a property of the water source but of the infrastructure through which treated water travels. The US Lead and Copper Rule targets this pathway through corrosion-control treatment requirements. Cadmium, mercury, and most organic metal species are not major concerns in treated municipal drinking water under normal operating conditions.

## Heavy metal contamination profile

Per-analyte snapshot derived from the machine-readable `contamination_profile` in the frontmatter above. `data gap` indicates the literature has been reviewed for this commodity-analyte combination and no usable occurrence data was found (a finding, not a placeholder). The Key sources column shows the top 2-3 contributing sources by year and sample size, with numbered wikilink aliases.

| Analyte | Coverage | Typical (ppb) | Confidence | Key sources |
|---------|----------|---------------|------------|-------------|
| Pb | n=6 | 0–9 | medium | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|1]], [[sources/dorevitch2024-drinking-water-lead-spikes\|2]], [[sources/levin2024-us-drinking-water-contaminants\|3]] |
| Cd | n=6 | 0–0.3 | medium | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|1]], [[sources/levin2024-us-drinking-water-contaminants\|2]], [[sources/decharat2023-lead-cadmium-drinking-water-thailand\|3]] |
| iAs | n=7 | 0–5 | medium | [[sources/epa-iris-inorganic-arsenic-2025\|1]], [[sources/zecchin2021-arsenic-groundwater-italy\|2]], [[sources/jecfa-82nd-arsenic\|3]] |
| tAs | n=8 | 0–10 | medium | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|1]], [[sources/levin2024-us-drinking-water-contaminants\|2]], [[sources/zecchin2021-arsenic-groundwater-italy\|3]] |
| tHg | n=3 | 0–1 | low | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|1]], [[sources/abou-abbass2023-drinking-water-lebanon-metals\|2]], [[sources/brima2026-drinking-water-elements\|3]] |
| Ni | n=4 | 0–20 | medium | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|1]], [[sources/ufelle2021-metals-chapter\|2]], [[sources/efsa-nickel-contam-2020\|3]] |
| Al | n=4 | 0 | medium | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|1]], [[sources/ufelle2021-metals-chapter\|2]], [[sources/atsdr-aluminum-toxprofile-2008\|3]] |
| Cr | n=3 | 0–50 | medium | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|1]], [[sources/levin2024-us-drinking-water-contaminants\|2]], [[sources/ufelle2021-metals-chapter\|3]] |
| Sn | n=2 | 0 | low | [[sources/ufelle2021-metals-chapter\|1]], [[sources/codex-cxs-193-1995\|2]] |
| U | n=2 | 0–5 | low | [[sources/levin2024-us-drinking-water-contaminants\|1]], [[sources/ufelle2021-metals-chapter\|2]] |

## Synthesis basis and censoring treatment

The drinking-water profile previously reported total mercury as zero at both the typical and 95th-percentile levels. Unlike the food matrices there is no FDA Total Diet Study row for drinking water, which is assessed on a per-litre basis, so the zero reflected pooling of non-detects and very-low detections as literal zeros rather than a measured absence. Mercury in treated drinking water is therefore treated here as left-censored at the low end rather than set to zero, with the World Health Organization guideline value of 6 micrograms per litre used as the anchor for the upper tail.

Total mercury is detectable but low in treated supplies. Lebanese drinking water reports a mean of 0.9 and a maximum of 2 micrograms per litre, with 23 percent of sites above 1 [[sources/abou-abbass2023-drinking-water-lebanon-metals|Abou Abbass 2023]]; United Kingdom tap and bottled water detect mercury in 96 to 100 percent of samples but at concentrations the authors report within World Health Organization limits [[sources/brima2026-drinking-water-elements|Brima 2026]]; and a global review places most tap and bottled water at or below about 1 microgram per litre while documenting elevated tap and sachet systems reaching 13 to 78 [[sources/olowoyo2026-heavy-metals-drinking-water-global-review|Olowoyo 2026]]. The typical range is set at 0 to 1, with the upper tail bounded by the World Health Organization guideline of 6, and mining-affected surface and ground waters, reaching 191 to 259 micrograms per litre in Ghana, are excluded as raw-source hotspots rather than treated drinking water.

## Routing

This node is linked from [[products/flavored-waters]].

## Contamination Profile State

Per-analyte state — populated, in progress, or declared data gap — is carried authoritatively in the machine-readable `contamination_profile` frontmatter and the contamination-profile table above. Ingredient-level values belong here; finished-product values belong on the relevant product-category page.

## Ranges by source, region, and variety

Drinking water arsenic concentrations vary by orders of magnitude depending on geological setting. In regions with naturally elevated groundwater As (parts of Bangladesh, West Bengal, Inner Mongolia, northern Chile, and southwestern United States including parts of Arizona and Nevada), well water can exceed 50 to several hundred ppb iAs ([[sources/efsa-arsenic-contam-2009]]). Treated municipal tap water in most high-income countries is maintained well below the 10 ppb regulatory limit by treatment processes including coagulation, filtration, and adsorption on iron-based media. Lead in tap water shows high within-building variance driven by plumbing age and corrosion-control status; homes with lead service lines can exceed 15 ppb (the US EPA action level) at first-draw samples, while the same source water delivered through modern plastic or copper piping may register below 1 ppb. Bottled water is typically derived from protected springs or purified municipal water and is subject to FDA quality standards comparable to EPA tap-water standards.

In 146 school samples, tap-water lead ranged from ND to 0.0250 mg/L and filtered tap-water lead from ND to 0.005 mg/L; the filter was unnamed ([[sources/decharat2020-school-drinking-water-pb-cd|8]]). A global review reported tap-water lead from ND to 260.0 µg/L ([[sources/olowoyo2026-heavy-metals-drinking-water-global-review|5]]).

A Canadian national survey at 65 sites reported mean lead of 0.9 µg/L in winter (range less than 0.5 to 8.2 µg/L) and 1.27 µg/L in summer (range less than 0.5 to 24 µg/L). The source states that these results are not statistically representative of national exposure. An Ontario treated-and-distributed survey reported less than 0.01 to 359 µg/L (n=5,947); the site reporting 359 µg/L was resampled three times, each at less than 1.68 µg/L ([[sources/hc2019-lead-drinking-water|9]]).

A study of 45 bottled and 48 Leicester tap samples detected lead only in tap drinking water, with a detection percentage of 60.4%, but did not print a tap-lead concentration ([[sources/brima2026-drinking-water-elements|4]]). The FDA Total Diet Study summary file reports lead not detected in all 27 bottled mineral or spring water composites (food 380), with a reporting limit of 0.4 ppb. This result is printed in the table below and in `data/evidence/fda_tds_fy2018_2020_summary_by_food_analyte.csv`, rather than on the source page ([[sources/fda2022-tds-elements-fy2018-fy2020|7]]).

## Processing effects

Municipal water treatment is the operative processing step for drinking water. Conventional surface-water treatment (coagulation, flocculation, sedimentation, filtration, chlorination) effectively removes particulate metals and co-precipitates dissolved metals such as As with iron flocs. Advanced treatment technologies including reverse osmosis, activated alumina, and ion exchange reduce dissolved iAs below 2 to 5 ppb when applied. Coagulation-enhanced filtration using ferric salts is the primary technology for achieving the 10 ppb As MCL at scale. These treatments do not address Pb added downstream at the distribution system or building plumbing level; point-of-use filtration (NSF-certified pitcher or tap filters using activated alumina or reverse osmosis) is the most effective intervention for Pb at the household level.

No finished-filter lead-removal percentage is reported on this page. Named treatment classes and filter studies are covered on [[products/water-filters|water filters]], while bottled-water measurements are also covered on [[products/bottled-drinking-water|bottled drinking water]].

## Ingredient-derivative risk

Drinking water is used as an ingredient or reconstitution medium in a wide range of processed foods: soups, sauces, beverages, infant formula, baby food purees, and bakery products. When water with elevated Pb is used to reconstitute powdered infant formula, the Pb contributed by the water adds to the Pb already present in the formula powder, with the combined level determining infant exposure. This reconstitution pathway is a recognized concern in areas with lead service lines. The infant formula pages ([[products/infant-formula-non-soy-powder]] and related) address the reconstitution calculation. Bottled water and filtered tap water used in food manufacturing typically contribute negligible metal loads to finished products.

## Mitigation options

### Sourcing levers

For community water systems, source-water selection (surface water with low As versus groundwater from As-bearing aquifers) and blending across sources to dilute As concentrations are the primary upstream levers. Bottled-water processors selecting spring sources must characterise source-water As and other metals as part of source approval.

### Agronomic levers

Not applicable to drinking water. Groundwater-fed agriculture in high-As regions constitutes a separate pathway (irrigation water As transferring to irrigated crops) addressed under specific ingredient pages.

### Processing levers

Point-of-use activated alumina, anion exchange, or reverse osmosis filtration is the most effective household-level intervention for iAs in drinking water. At the treatment plant level, coagulation with ferric salts followed by filtration is the standard method for achieving As reduction below 10 ppb. For Pb specifically, corrosion-control treatment (phosphate dosing or pH and alkalinity adjustment) is the primary distribution-system intervention to reduce Pb release from lead service lines and solder.

### Formulation levers

Food manufacturers using municipal tap water in high-As geological regions should characterise source-water As and consider point-of-entry or point-of-use treatment. For infant formula reconstitution, the recommendation to use low-As, low-Pb water (bottled water certified to meet NSF standard 53 for Pb) is the effective formulation lever at the consumer level.

### Testing and QC levers

Food manufacturers using water as an ingredient should test incoming municipal water for Pb, As, and Cd on a periodic basis, with frequency calibrated to the regulatory status and geological context of the supply. First-draw sampling (after stagnation) provides the worst-case Pb estimate in building plumbing; running-water samples provide the distribution-system estimate. EPA Method 200.8 (ICP-MS) is the reference method for Pb and As in drinking water.

### Packaging and storage levers

Lead service line replacement is the most impactful infrastructure-level intervention for Pb in tap water. Where replacement is not yet complete, phosphate-based corrosion inhibitors added at the water treatment plant reduce Pb release from existing lead service lines and solder. The US EPA Lead and Copper Rule Revisions (2021) mandate accelerated lead service line replacement on a regulated timeline.

## Regulatory limits that apply

In the United States, the EPA Maximum Contaminant Level for arsenic in public drinking water is 10 µg/L (10 ppb) as iAs, established by the 2001 Arsenic Rule ([[sources/epa-arsenic-drinking-water-mcl]]). For lead, the EPA action level is 15 µg/L (15 ppb); any public water system with more than 10 percent of samples exceeding this level must take remedial action under the Lead and Copper Rule. FDA applies equivalent standards to bottled water sold in interstate commerce. The EU Drinking Water Directive (2020/2184) sets a Pb limit of 5 µg/L (5 ppb) for tap water, a standard tighter than the US action level, and an As limit of 10 µg/L. The EU Cd limit in drinking water is 5 µg/L. [[regulations/codex-cadmium-mls]] covers maximum levels for Cd in natural mineral waters.

The cited guidance figures for lead in water differ, and these comparisons do not select among them. Health Canada's maximum acceptable concentration is 0.005 mg/L (5 µg/L). The same source reports a US EPA Lead and Copper Rule action level of 15 µg/L with an MCLG of 0, a WHO provisional guideline of 10 µg/L, an EU transitional value of 10 µg/L and revised value of 5 µg/L, an Australian NHMRC value of 10 µg/L, and a California OEHHA public health goal of 0.2 µg/L ([[sources/hc2019-lead-drinking-water|9]]). Another review prints an EPA action level of 15 µg/L and a proposed revision to 10 µg/L ([[sources/levin2024-us-drinking-water-contaminants|10]]). The global review prints a WHO lead guideline of 10 µg/L (0.01 mg/L) ([[sources/olowoyo2026-heavy-metals-drinking-water-global-review|5]]).

The [[regulations/us-fda-21cfr165-110-bottled-water-2024|FDA bottled-water regulation page]] prints a lead allowable level of 0.005 mg/L; the associated source page does not print that number ([[sources/usfda2024-21cfr165110-bottled-water|11]]). As printed on the regulation page, [[regulations/eu-2020-2184-drinking-water|Directive (EU) 2020/2184]] sets lead at 5 µg/l to be met by 12 January 2036, with a transitional value of 10 µg/l until then.

<!-- BEGIN: hmi-fda-tds-occurrence -->
## FDA TDS FY2018–FY2020 source observations

FDA measured the prepared foods named below. Each row describes that food and preparation, not every form of this ingredient. Values are µg/kg (ppb) on the FDA sample basis. ND means not detected; it is not a measured zero. Reporting limits can vary between composites. [[sources/fda2022-tds-elements-fy2018-fy2020]]

| FDA food and preparation | Analyte | Composites | Detected | Detected concentrations (ppb) | Reporting limits (ppb) |
| --- | --- | ---: | ---: | --- | --- |
| 380: Water, bottled, mineral/spring | Sb | 27 | 26 | 0.074–0.57 | 0.04 |
| 380: Water, bottled, mineral/spring | tAs | 27 | 23 | 0.051–1.8 | 0.05 |
| 380: Water, bottled, mineral/spring | Cd | 27 | 3 | 0.048–0.083 | 0.03 |
| 380: Water, bottled, mineral/spring | Cr | 27 | 0 | ND in all composites | 4 |
| 380: Water, bottled, mineral/spring | Pb | 27 | 0 | ND in all composites | 0.4 |
| 380: Water, bottled, mineral/spring | tHg | 27 | 0 | ND in all composites | 0.03 |
| 380: Water, bottled, mineral/spring | Ni | 27 | 2 | 2–7.4 | 2 |
| 380: Water, bottled, mineral/spring | U | 27 | 18 | 0.051–11 | 0.05 |
| 738: BF, water, baby, bottled | Sb | 8 | 0 | ND in all composites | 0.04 |
| 738: BF, water, baby, bottled | tAs | 8 | 0 | ND in all composites | 0.05 |
| 738: BF, water, baby, bottled | Cd | 8 | 0 | ND in all composites | 0.03 |
| 738: BF, water, baby, bottled | Cr | 8 | 0 | ND in all composites | 4 |
| 738: BF, water, baby, bottled | Pb | 8 | 0 | ND in all composites | 0.4 |
| 738: BF, water, baby, bottled | tHg | 8 | 0 | ND in all composites | 0.03 |
| 738: BF, water, baby, bottled | Ni | 8 | 0 | ND in all composites | 2 |
| 738: BF, water, baby, bottled | U | 8 | 0 | ND in all composites | 0.05 |
<!-- END: hmi-fda-tds-occurrence -->

<!-- BEGIN: hmi-cited-measurements -->

## Reported measurements

The figures below are reported by the cited sources, as printed, with the source's own unit and basis. No conversion is made, a non-detect keeps its detection limit, and no figure is combined across water types or surveys. Bottled water, tap water, kitchen tap water and natural spring water are reported separately.

Lead (Pb) in Water, bottled (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 0 of 8 composites above the reporting limit; lower-bound mean 0, medium-bound mean 0.0001, upper-bound mean 0.0001 mg/kg; minimum <0.0001, maximum <0.0001 mg/kg. The reporting limit is printed as the minimum column value, <0.0001 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Total arsenic (tAs) in Water, bottled (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 2 of 8 composites above the reporting limit; lower-bound mean 0.002, medium-bound mean 0.003, upper-bound mean 0.003 mg/kg; minimum <0.001, maximum 0.009 mg/kg. The reporting limit is printed as the minimum column value, <0.001 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Cadmium (Cd) in Water, bottled (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 0 of 8 composites above the reporting limit; lower-bound mean 0, medium-bound mean 0.0001, upper-bound mean 0.0001 mg/kg; minimum <0.00005, maximum <0.00005 mg/kg. The reporting limit is printed as the minimum column value, <0.00005 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Total mercury (tHg) in Water, bottled (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 0 of 8 composites above the reporting limit; lower-bound mean 0, medium-bound mean 0.001, upper-bound mean 0.002 mg/kg; minimum <0.002, maximum <0.002 mg/kg. The reporting limit is printed as the minimum column value, <0.002 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Tin (Sn) in Water, bottled (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 0 of 8 composites above the reporting limit; lower-bound mean 0, medium-bound mean 0.001, upper-bound mean 0.001 mg/kg; minimum <0.001, maximum <0.001 mg/kg. The reporting limit is printed as the minimum column value, <0.001 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Aluminum (Al) in Water, bottled (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 4 of 8 composites above the reporting limit; lower-bound mean 0.003, medium-bound mean 0.003, upper-bound mean 0.004 mg/kg; minimum <0.003, maximum 0.009 mg/kg. The reporting limit is printed as the minimum column value, <0.003 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Lead (Pb) in Water, tap (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 7 of 8 composites above the reporting limit; lower-bound mean 0.0002, medium-bound mean 0.0002, upper-bound mean 0.0002 mg/kg; minimum <0.0001, maximum 0.0003 mg/kg. The reporting limit is printed as the minimum column value, <0.0001 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Total arsenic (tAs) in Water, tap (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 2 of 8 composites above the reporting limit; lower-bound mean 0.001, medium-bound mean 0.001, upper-bound mean 0.001 mg/kg; minimum <0.001, maximum 0.003 mg/kg. The reporting limit is printed as the minimum column value, <0.001 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Cadmium (Cd) in Water, tap (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 0 of 8 composites above the reporting limit; lower-bound mean 0, medium-bound mean 0.0001, upper-bound mean 0.0001 mg/kg; minimum <0.00005, maximum <0.00005 mg/kg. The reporting limit is printed as the minimum column value, <0.00005 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Total mercury (tHg) in Water, tap (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 0 of 8 composites above the reporting limit; lower-bound mean 0, medium-bound mean 0.001, upper-bound mean 0.001 mg/kg; minimum <0.0001, maximum <0.002 mg/kg. The reporting limit is printed as the minimum column value, <0.0001 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Tin (Sn) in Water, tap (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 0 of 8 composites above the reporting limit; lower-bound mean 0, medium-bound mean 0.001, upper-bound mean 0.001 mg/kg; minimum <0.001, maximum <0.001 mg/kg. The reporting limit is printed as the minimum column value, <0.001 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Aluminum (Al) in Water, tap (New Zealand 2016 Total Diet Study, eight composites prepared as consumed): 5 of 8 composites above the reporting limit; lower-bound mean 0.010, medium-bound mean 0.010, upper-bound mean 0.011 mg/kg; minimum <0.003, maximum 0.023 mg/kg. The reporting limit is printed as the minimum column value, <0.003 mg/kg. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Nickel (Ni) in Tap Water, Kitchen (Health Canada Total Diet Study trace element open data, as consumed): 17 year-level composite results, 13 detected; detected results ranged from 0.438565113 to 345 ng/g; 4 results were non-detects. The dataset records the LOD as 0 where it varied by year, so per-year detection limits are not recoverable from it. [[sources/health-canada-tds-trace-elements-1993-2018]]

Chromium (Cr) in Tap Water, Kitchen (Health Canada Total Diet Study trace element open data, as consumed): 8 year-level composite results, 4 detected; detected results ranged from 0.065314794 to 0.922531696 ng/g; 4 results were non-detects. The dataset records the LOD as 0 where it varied by year, so per-year detection limits are not recoverable from it. [[sources/health-canada-tds-trace-elements-1993-2018]]

Nickel (Ni) in Water, Natural Spring (Health Canada Total Diet Study trace element open data, as consumed): 11 year-level composite results, 10 detected; detected results ranged from 0.147893717 to 8.43 ng/g; 1 results were non-detects. The dataset records the LOD as 0 where it varied by year, so per-year detection limits are not recoverable from it. [[sources/health-canada-tds-trace-elements-1993-2018]]

Chromium (Cr) in Water, Natural Spring (Health Canada Total Diet Study trace element open data, as consumed): 7 year-level composite results, 4 detected; detected results ranged from 0.162018436 to 0.76702039 ng/g; 3 results were non-detects. The dataset records the LOD as 0 where it varied by year, so per-year detection limits are not recoverable from it. [[sources/health-canada-tds-trace-elements-1993-2018]]

Nickel (Ni) in Water, bottled, mineral/spring (US FDA Total Diet Study FY2018 to FY2020, prepared as consumed): 27 results, 2 above the reporting limit; detected results ranged from 2 to 7.4 ppb. The reporting limit is printed as 2 ppb. [[sources/fda2022-tds-elements-fy2018-fy2020]]

Chromium (Cr) in Water, bottled, mineral/spring (US FDA Total Diet Study FY2018 to FY2020, prepared as consumed): 27 results, none above the reporting limit, which is printed as 4 ppb (non-detect, not a measured zero). [[sources/fda2022-tds-elements-fy2018-fy2020]]

Evidence fitness for the New Zealand figures: one national survey year (2016), eight composites per food, prepared as consumed, kept separate for bottled water and tap water. A lower-bound mean of 0 means no composite exceeded the reporting limit and is not a measured zero. They support an occurrence figure for the named water type in that market and do not identify brands, sources or treatment. [[sources/mpi2018-2016-new-zealand-total-diet-study]]

Evidence fitness for the Health Canada figures: each result is one sampling-year composite from the open dataset, kept separate for kitchen tap water and natural spring water. The dataset records the LOD as 0 where it varied by year, so non-detect limits are not recoverable. They support an occurrence range for the named water type in Canada. [[sources/health-canada-tds-trace-elements-1993-2018]]

Evidence fitness for the FDA figures: bottled mineral or spring water only, 27 results across collections and regions, with the reporting limit printed as an administrative limit. A result below that limit is a non-detect and not evidence of absence. [[sources/fda2022-tds-elements-fy2018-fy2020]]

<!-- END: hmi-cited-measurements -->

Martinez-Morata et al. (2022) [[sources/martinezmorata2022-drinking-water-arsenic-uranium-us]] report arsenic and uranium in U.S. drinking water. The uranium results are the analyte cited on this water page.


<!-- BEGIN: hmi-page-references -->
## References

Works cited in this page's text, in first-appearance order. See [Sources](#sources) for this page's source inventory. Each title links to its source record.

1. [[sources/fsa2016-infant-food-formula-metals-survey|Survey of metals in commercial infant foods, infant formula and non-infant specific foods]]<span class="hmi-ref-meta">Food Standards Agency / Fera Science Ltd · UK Food Standards Agency report FS102048 · 2016 · [www.food.gov.uk](https://www.food.gov.uk/research/chemical-hazards-in-food-and-feed/infant-metals-survey)</span><span class="hmi-ref-tag">Government</span>
2. [[sources/epa-arsenic-drinking-water-mcl|EPA Drinking Water Arsenic MCL Rule (10 ppb)]]<span class="hmi-ref-meta">U.S. Environmental Protection Agency, Office of Water · 2001 · [www.epa.gov](https://www.epa.gov/dwreginfo/drinking-water-arsenic-rule-history)</span><span class="hmi-ref-tag">Government</span>
3. [[sources/abou-abbass2023-drinking-water-lebanon-metals|Assessment of Chemical and Microbiological Drinking Water of Beirut and Mount Lebanon]]<span class="hmi-ref-meta">Abou Abbass Fatima, Nehme Nada, Koubaissy Bachar, Ibrahim Zeinab, Diab Walaa, and Tarawneh Khaled · Journal of Environment and Earth Science · 2023 · [doi.org/10.7176/JEES/13-6-01](https://doi.org/10.7176/JEES/13-6-01)</span><span class="hmi-ref-tag">Peer-reviewed</span>
4. [[sources/brima2026-drinking-water-elements|Analysis of essential and toxic elements in tap and bottled water from the UK and its comparison with literature data for drinking water from African countries: implications for human health]]<span class="hmi-ref-meta">Brima EI and Haris PI · African Journal of Agriculture and Food Science · 2026 · [doi.org/10.52589/AJAFS-BZVXOVPL](https://doi.org/10.52589/AJAFS-BZVXOVPL)</span><span class="hmi-ref-tag">Peer-reviewed</span>
5. [[sources/olowoyo2026-heavy-metals-drinking-water-global-review|Heavy Metals Burden in Drinking Water: Global Patterns, Sources, and Public Health Implications]]<span class="hmi-ref-meta">Olowoyo JO, Olaiya OO, Oharisi OL, Olusola JA, Tshoni UA, and Oladeji OM · Water 18(8): 886 · 2026 · [doi.org/10.3390/w18080886](https://doi.org/10.3390/w18080886)</span><span class="hmi-ref-tag">Review</span>
6. [[sources/efsa-arsenic-contam-2009|Scientific Opinion on Arsenic in Food]]<span class="hmi-ref-meta">EFSA Panel on Contaminants in the Food Chain (CONTAM) · EFSA Journal 2009;7(10):1351 · 2009 · [doi.org/10.2903/j.efsa.2009.1351](https://doi.org/10.2903/j.efsa.2009.1351)</span><span class="hmi-ref-tag">Government</span>
7. [[sources/fda2022-tds-elements-fy2018-fy2020|FY2018-FY2020 TDS Elements Analytical Results]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA Total Diet Study · 2022 · [www.fda.gov](https://www.fda.gov/food/fda-total-diet-study-tds/fda-total-diet-study-tds-results)</span><span class="hmi-ref-tag">Dataset</span>
<!-- END: hmi-page-references -->

<!-- BEGIN: hmi-source-legend -->
## Sources

<p class="hmi-table-note">Source records associated with this topic. Inclusion does not establish that every finding applies to this product or ingredient. References above identify works cited in the text.</p>

| # | Citation | Year | Type | Used on this page for |
| --- | --- | ---: | --- | --- |
| 1 | [[sources/anses2026-tds3-metals-france\|ANSES 2026]]. *Opinion of the French Agency for Food, Environmental and Occupational Health & Safety on the results of the Third French Total Diet Study (TDS3) - Acrylamide, aluminium, silver, cadmium, mercury and lead*, ANSES Opinion, Request No 2019-SA-0010 | 2026 | Government report | FR Al, Ag, Cd, Pb, tHg, iHg, MeHg occurrence in French TDS3 foods selected from 276 foods across 44 groups, with 718 samples collected in Loiret, Puy-de-Dome, and... (n=718) |
| 2 | [[sources/brima2026-drinking-water-elements\|Brima et al. 2026]]. *Analysis of essential and toxic elements in tap and bottled water from the UK and its comparison with literature data for drinking water from African countries: implications for human health*, African Journal of Agriculture and Food Science | 2026 | Peer-reviewed | GB Cd, Pb, tAs, tHg occurrence in 45 bottled drinking water and 48 tap drinking water samples from Leicester, UK (n=93) |
| 3 | [[sources/cheng2026-heals-urinary-arsenic-speciation\|Cheng et al. 2026]]. *Speciation of Arsenic in Urine from the Health Effects of Arsenic Longitudinal Study (HEALS) Revealing New Arsenic Species and Individual Variability*, Environment and Health | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 4 | [[sources/feric2026-maternal-arsenic-birth-outcomes-cohorts\|Feric et al. 2026]]. *Effects of maternal arsenic exposure on birth outcomes using harmonized data across three birth cohorts*, Toxicology and Environmental Health Sciences | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 5 | [[sources/hernandez-montoya2026-heavy-metals-foods-review\|Hernández-Montoya et al. 2026]]. *Heavy Metal Contamination in Foods: Advances in Detection Technologies, Regulatory Challenges, Health Risks, and Implications for Sustainable Food Safety*, Sustainability | 2026 | Peer-reviewed | international/EU/US Pb, Cd, tAs, tHg, MeHg, Ni occurrence in Scoping review of 121 peer-reviewed studies (Scopus, Web of Science, ScienceDirect, SpringerLink, Wiley Online Library, Google Scholar; published... |
| 6 | [[sources/hood2026-granular-activated-carbon-lead\|Hood et al. 2026]]. *Granular Activated Carbon Filtration as a Lead Control Strategy*, ACS ES&T Water | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 7 | [[sources/olowoyo2026-heavy-metals-drinking-water-global-review\|Olowoyo et al. 2026]]. *Heavy Metals Burden in Drinking Water: Global Patterns, Sources, and Public Health Implications*, Water 18(8): 886 | 2026 | Review | global Pb, Cd, tAs, tHg, Ni, Cr, Al occurrence in Systematic review of peer-reviewed studies published 2015–2024 on heavy metals in four water source types globally |
| 8 | [[sources/perez2026-taal-volcano-arsenic-risk-philippines\|Perez et al. 2026]]. *Probabilistic Human Health Risk Assessment of Inorganic Arsenic Exposure Following the 2020 Taal Volcano Eruption, Batangas, Philippines*, Toxics | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 9 | [[sources/sule2026-gombe-drinking-water-metals\|Sule et al. 2026]]. *Assessment of Carcinogenic and Non-carcinogenic Health Risks of Metals in the Drinking Water of Gombe Local Government Area, Nigeria*, Bima Journal of Science and Technology | 2026 | Peer-reviewed | NG Pb, Cd, Cr, Mn, Fe, Cu occurrence in Drinking-water samples from Gombe LGA, Nigeria: tap water (n=10), wells (n=5), water vendors (n=11), harvested rainwater (n=7), sachet-water... (n=87) |
| 10 | [[sources/bozkurt2025-massachusetts-lead-monitoring-sensors\|Bozkurt et al. 2025]]. *Community-Wide Monitoring of Lead in Drinking Water Distribution Systems Using Hand-Held Voltammetric Sensors and Geographic Information Systems*, ACS Omega | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 11 | [[sources/epa-iris-inorganic-arsenic-2025\|EPA 2025]]. *IRIS Toxicological Review of Inorganic Arsenic*, EPA/635/R-25/005Fa, U.S. Environmental Protection Agency, Integrated Risk Information System | 2025 | Government report | iAs dose-response reference values and updated cancer slope factors, with drinking water as the primary quantitative exposure route anchoring the 2025 IRIS reassessment |
| 12 | [[sources/farruggia2025-arsenic-water-food-toxicity-review\|Farruggia et al. 2025]]. *Arsenic in Water and Food: Toxicity and Human Exposure*, Foods | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 13 | [[sources/hood2025-orthophosphate-silicate-lead-corrosion\|Hood et al. 2025]]. *Evaluating Orthophosphate-Silicate Blend as an Alternative to Blended Phosphates for Corrosion Control and Sequestration*, ACS ES&T Water | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 14 | [[sources/masri2025-toxicant-foods-california\|Masri et al. 2025]]. *Assessing Dietary Consumption of Toxicant-Laden Foods and Beverages by Age and Ethnicity in California: Implications for Proposition 65*, Nutrients | 2025 | Peer-reviewed | US Pb, Cd, tAs, MeHg occurrence in Cross-sectional online dietary survey (Qualtrics) administered between 1 March and 15 June 2023 to Southern California residents (adults... (n=186) |
| 15 | [[sources/ranjbar2025-mineral-water-metals\|Ranjbar et al. 2025]]. *Machine learning models for water safety enhancement*, Scientific Reports | 2025 | Peer-reviewed | IR Pb, Cr occurrence in mineral water consumable at Arak City, Iran (n=not reported in abstract) |
| 16 | [[sources/uthayarajan2025-cdku-food-water-sri-lanka-review\|Uthayarajan et al. 2025]]. *Quality and sources of food and water consumed by people with chronic kidney disease of unknown etiology in Sri Lanka: a systematic review*, Journal of Nephrology | 2025 | Peer-reviewed | LK Cd, Pb, tAs, Al, Cr, Ni, Sn, tHg, Mn, Zn, Cu, Fe, Co, V, Se occurrence in 57 studies (of 1,067 identified) reporting food and water quality in Sri Lanka CKDu-endemic areas, primarily North Central... (n=57) |
| 17 | [[sources/dorevitch2024-drinking-water-lead-spikes\|Dorevitch et al. 2024]]. *Lead in drinking water from particulate spike simulation: implications for exposure assessment*, Journal of Exposure Science and Environmental Epidemiology | 2024 | Peer-reviewed | US Pb occurrence in Simulated drinking water samples with controlled particulate lead spikes; US residential plumbing study |
| 18 | [[sources/epa-iris-chromium-hexavalent-2024\|EPA 2024]]. *IRIS Toxicological Review of Hexavalent Chromium [Cr(VI)] (CASRN 18540-29-9)*, EPA/635/R-24/164Fa, Integrated Risk Information System, Center for Public Health and Environmental Assessment, Office of Research and Development, U.S. Environmental Protection Agency, Washington, DC | 2024 | Government report | US Cr-VI, Cr concentrations |
| 19 | [[sources/hinkle2024-shenandoah-well-spring-manganese\|Hinkle et al. 2024]]. *Manganese exposure from spring and well waters in the Shenandoah Valley: interplay of aquifer lithology, soil composition, and redox conditions*, Environmental Geochemistry and Health 46: 203 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 20 | [[sources/levin2024-us-drinking-water-contaminants\|Levin et al. 2024]]. *Drinking water quality in the United States: a review of contaminants, regulations, and health implications*, Journal of Exposure Science and Environmental Epidemiology | 2024 | Peer-reviewed | US Pb, tAs, U, Cd, tHg, Cr occurrence in Review of US public water system monitoring data and epidemiological studies |
| 21 | [[sources/mazzola2024-chlorine-lead-solder-corrosion\|Mazzola et al. 2024]]. *Free Chlorine Can Inhibit Lead Solder Corrosion via Electrochemical Reversal*, Environmental Science and Technology | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 22 | [[sources/ra2024-buildings-stagnation-water-lead\|Ra et al. 2024]]. *Four buildings and a flush: Lessons from degraded water quality and recommendations on building water management*, Environmental Science and Ecotechnology | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 23 | [[sources/si2024-nanomaterial-detection-heavy-metals-food\|Si et al. 2024]]. *Research progress in the detection of trace heavy metal ions in food samples*, Frontiers in Chemistry | 2024 | Review | CN Pb, Cd, tHg, Cr-VI, Cu, Zn, Fe occurrence in Mini-review of nanomaterial-based analytical methods for trace heavy-metal detection in food samples; covers electrochemical, colorimetric, and fluorescence sensing... |
| 24 | [[sources/swrcb-hexavalent-chromium-mcl-2024\|California State Water Resources Control Board 2024]]. *California Hexavalent Chromium Drinking-Water Maximum Contaminant Level Regulation (SWRCB-DDW-21-003)*, California State Water Resources Control Board | 2024 | Regulation | US-CA Cr-VI occurrence in Regulatory instrument. California Code of Regulations Title 22 maximum contaminant level for hexavalent chromium, applicable to all community... |
| 25 | [[sources/zhuzhassarova2024-fish-seafood-central-asia-review\|Zhuzhassarova et al. 2024]]. *Fish and Seafood Safety: Human Exposure to Toxic Metals from the Aquatic Environment and Fish in Central Asia*, International Journal of Molecular Sciences | 2024 | Peer-reviewed | KZ/KG/TJ tAs, tHg, Cd, Pb occurrence in Narrative review of As, Hg, Cd, Pb in water bodies, fish, and human biomonitoring across five Central Asian... |
| 26 | [[sources/abou-abbass2023-drinking-water-lebanon-metals\|Fatima et al. 2023]]. *Assessment of Chemical and Microbiological Drinking Water of Beirut and Mount Lebanon*, Journal of Environment and Earth Science | 2023 | Peer-reviewed | LB tAs, tHg occurrence in Drinking-water samples from Beirut and Mount Lebanon (n=79) |
| 27 | [[sources/decharat2023-lead-cadmium-drinking-water-thailand\|Decharat et al. 2023]]. *Quality and risk assessment of lead and cadmium in drinking water for child development centres use in Phatthalung province, Thailand* | 2023 | Peer-reviewed | TH Pb, Cd occurrence in Drinking water samples (bottled, tap, filtered, raw) from child development centres, Phatthalung province, southern Thailand (n=210) |
| 28 | [[sources/dong2023-china-island-desalinated-water-boron\|Dong et al. 2023]]. *Boron Exposure Assessment of Desalinated Seawater on an Island in China*, International Journal of Environmental Research and Public Health 20(3): 2451 | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 29 | [[sources/meng2023-electrochemical-sensors-food-heavy-metals\|Meng et al. 2023]]. *The innovative and accurate detection of heavy metals in foods: A critical review on electrochemical sensors*, Food Control | 2023 | Review | CN/WHO Pb, Cd, iAs, tHg, Cr, Cr-VI, Cu, Zn, Ag occurrence in Critical review of the electrochemical-sensor literature (through ~2022) for heavy-metal detection in food matrices. |
| 30 | [[sources/sawadogo2023-burkina-faso-packaged-water-metals\|Sawadogo et al. 2023]]. *Transfer of bisphenol A and trace metals from plastic packaging to mineral water in Ouagadougou, Burkina Faso*, International Journal of Environmental Research and Public Health | 2023 | Peer-reviewed | BF Cd, Fe occurrence in Ten brands of packaged sachet water commercialized in Ouagadougou, Burkina Faso, with corresponding borehole-source water and storage-condition follow-up. (n=10) |
| 31 | [[sources/shrivatsa2023-schools-lead-water-prediction\|Shrivatsa et al. 2023]]. *Data-Sparse Prediction of High-Risk Schools for Lead Contamination in Drinking Water: Examples from Four U.S. States*, International Journal of Environmental Research and Public Health | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 32 | [[sources/stratton2023-newark-lead-copper-rule\|Stratton et al. 2023]]. *The lead and copper rule: Limitations and lessons learned from Newark, New Jersey*, WIREs Water | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 33 | [[sources/usda-fas2023-china-gb-2762-2022-translation\|USDA 2023]]. *China Releases the Standard for Maximum Levels of Contaminants in Foods (USDA FAS GAIN Report CH2023-0040, unofficial translation of GB 2762-2022)*, USDA Foreign Agricultural Service, Global Agricultural Information Network (GAIN), Report Number CH2023-0040 | 2023 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 34 | [[sources/vijayashanthar2023-pittsburgh-lead-sampling-programs\|Vijayashanthar et al. 2023]]. *Assessment of Lead in Drinking Water from Multiple Drinking Water Sampling Programs for a Midsize City*, Environmental Science and Technology | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 35 | [[sources/fda2022-tds-elements-fy2018-fy2020\|FDA 2022]]. *FY2018-FY2020 TDS Elements Analytical Results*, FDA Total Diet Study | 2022 | Government dataset | US-FDA Pb, Cd, tAs, iAs, tHg, Ni, Cr, U, Sb occurrence in 3276 prepared food, beverage and water composites across 307 TDS foods, FY2018-FY2020 US collections (n=3276) |
| 36 | [[sources/hadj-sadok2022-uk-tap-water-minerals-kidney-stone\|Hadj-Sadok et al. 2022]]. *Variation in Tap Water Mineral Content in the United Kingdom: Is It Relevant for Kidney Stone Disease?*, Journal of Clinical Medicine | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 37 | [[sources/pandit2022-rajasthan-gujarat-groundwater-uranium\|Pandit et al. 2022]]. *Tracing geochemical sources and health risk assessment of uranium in groundwater of arid zone of India*, Scientific Reports 12: 2286 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 38 | [[sources/rukin2022-australian-tap-bottled-water-minerals\|Rukin et al. 2022]]. *Mineral content variations between Australian tap and bottled water in the context of urolithiasis*, BJUI Compass | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 39 | [[sources/ungureanu2022-bottled-water-toxic-elements\|Ungureanu et al. 2022]]. *Occurrence of Potentially Toxic Elements in Bottled Drinking Water-Carcinogenic and Non-Carcinogenic Risks Assessment in Adults via Ingestion*, Foods | 2022 | Peer-reviewed | RO/EU Ba, Co, Cu, Zn, Mn, Ni, Li, Fe, Pb, Cd, Cr, Sb occurrence in Bottled drinking water samples available on the Romanian market, purchased between 2019 and 2021 (n=50) |
| 40 | [[sources/geiger2021-illinois-private-wells-lead\|Geiger et al. 2021]]. *Predictors of Water Lead Levels in Drinking Water of Homes With Domestic Wells in 3 Illinois Counties*, Journal of Public Health Management and Practice | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 41 | [[sources/kithure2021-bottled-water-nairobi\|Kithure et al. 2021]]. *How Safe is the Water Consumed in Different Parts of Nairobi, Kenya?*, International Journal of Research and Innovation in Applied Science (IJRIAS) | 2021 | Peer-reviewed | KE Pb, Cd, Sb, Cu, Cr, Mn, Zn occurrence in Seven commercial PET-bottled drinking water brands purchased from supermarkets in Nairobi County, Kenya; sampling carried out 2019–2020; brands... (n=7) |
| 42 | [[sources/kousa2021-finland-groundwater-manganese-variation\|Kousa et al. 2021]]. *Variation in groundwater manganese in Finland*, Environmental Geochemistry and Health 43: 1193-1211 | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 43 | [[sources/lawsonwood2021-argentina-groundwater-cress-molybdenum\|Lawson-Wood et al. 2021]]. *Investigation of the uptake of molybdenum by plants from Argentinean groundwater*, Environmental Science and Pollution Research 28: 48929-48941 | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 44 | [[sources/schwartz2021-first-nations-canada-drinking-water\|Schwartz et al. 2021]]. *Metals in the drinking water of First Nations across Canada*, Canadian Journal of Public Health | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 45 | [[sources/ufelle2021-metals-chapter\|Ufelle et al. 2021]]. *Toxic Effects of Metals (Chapter 23), in Casarett & Doull's Essentials of Toxicology, Fourth Edition*, Casarett & Doull's Essentials of Toxicology, Fourth Edition. McGraw Hill Education | 2021 | Textbook chapter | Comprehensive multi-metal toxicology reference covering routes of exposure including water for As, Cd, Pb, Hg, Al, Ni, and other HMI-tracked metals |
| 46 | [[sources/zecchin2021-arsenic-groundwater-italy\|Zecchin et al. 2021]]. *Arsenic-Oxidizing Bacteria in Arsenic-Contaminated Groundwaters of Po Plain (Northern Italy): Community Diversity and Potential Role in As Mobilization*, Frontiers in Microbiology | 2021 | Peer-reviewed | IT/EU tAs, iAs occurrence in Six public supply wells in Po Plain, Lombardia, Northern Italy (provinces of Varese, Lodi, Cremona, Brescia, Mantova) (n=6) |
| 47 | [[sources/decharat2020-school-drinking-water-pb-cd\|Decharat et al. 2020]]. *Risk assessment of lead and cadmium in drinking water for school use in Nakhon Si Thammarat Province, Thailand*, Environmental Analysis Health and Toxicology | 2020 | Peer-reviewed | TH Pb, Cd occurrence in drinking water used by 44 primary schools in Nakhon Si Thammarat Province, Thailand (n=146) |
| 48 | [[sources/decharat2020-thailand-school-water-lead\|Decharat et al. 2020]]. *Risk Assessment of Lead and Cadmium in Drinking Water for School use in Nakhon Si Thammarat Province, Thailand*, Environmental Analysis Health and Toxicology | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 49 | [[sources/efsa-nickel-contam-2020\|EFSA 2020]]. *Update of the Risk Assessment of Nickel in Food and Drinking Water*, EFSA Journal 2020;18(11):6268 | 2020 | Government report | Ni TDI of 13 µg/kg b.w./day and European Ni occurrence data across food and drinking water, with drinking water identified as a contributing Ni exposure pathway |
| 50 | [[sources/el-hassanin2020-egypt-maize-pb-cd\|El-Hassanin et al. 2020]]. *Risk assessment of human exposure to lead and cadmium in maize grains cultivated in soils irrigated either with low-quality water or freshwater*, Toxicology Reports 7:10-15 | 2020 | Peer-reviewed | EG Pb, Cd occurrence in Soil (0–30 cm), irrigation water, and maize grain composites collected in August 2017 from nine cultivated sites across... (n=27) |
| 51 | [[sources/ghosh2020-jashore-groundwater-iron-manganese-risk\|Ghosh et al. 2020]]. *Human health risk assessment of elevated and variable iron and manganese intake with arsenic-safe groundwater in Jashore, Bangladesh*, Scientific Reports 10: 5206 | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 52 | [[sources/hc2020-cadmium-drinking-water\|Health Canada, Water and 2020]]. *Guidelines for Canadian Drinking Water Quality: Guideline Technical Document — Cadmium*, Health Canada, Ottawa, Ontario (Catalogue No. H144-13/17-2020E-PDF; ISBN 978-0-660-34296-2) | 2020 | Regulation | CA Cd occurrence in Canadian provincial and territorial monitoring datasets, 2000–2019, supplemented by national Environment and Climate Change Canada raw-water dataset (n=18,998) |
| 53 | [[sources/li2020-china-rural-groundwater-omps-metals\|Li et al. 2020]]. *Occurrence and Health Risks of Organic Micro-Pollutants and Metals in Groundwater of Chinese Rural Areas*, Environmental Health Perspectives 128(10): 107010 | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 54 | [[sources/mantha2020-flint-water-lead-reduction\|Mantha et al. 2020]]. *Tracking reduction of water lead levels in two homes during the Flint Federal Emergency*, Water Research X | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 55 | [[sources/obasi2020-abakaliki-drinking-water-metals\|Obasi et al. 2020]]. *Potential health risk and levels of heavy metals in water resources of lead-zinc mining communities of Abakaliki, southeast Nigeria*, Applied Water Science | 2020 | Peer-reviewed | NG Pb, Cd, tAs, tHg, Ni, Cr, Cu, Mn occurrence in Water resources used by lead-zinc mining communities in Abakaliki, southeast Nigeria (n=106) |
| 56 | [[sources/wang2020-jilin-total-diet-metals\|Wang et al. 2020]]. *Contamination and health risk assessment of lead, arsenic, cadmium, and aluminum from a total diet study of Jilin Province, China*, Food Science & Nutrition | 2020 | Peer-reviewed | CN Pb, tAs, Cd, Al occurrence in Jilin Province total-diet-study composites across 12 food groups and 48 product groups, with consumption inputs for 7700 residents... |
| 57 | [[sources/weber2020-rodent-feeding-strontium-uptake\|Weber et al. 2020]]. *Strontium Uptake and Intra-Population 87Sr/86Sr Variability of Bones and Teeth: Controlled Feeding Experiments With Rodents (Rattus norvegicus, Cavia porcellus)*, Frontiers in Ecology and Evolution 8: 569940 | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 58 | [[sources/fscj2019-hexavalent-chromium-drinking-water-tdi\|Food Safety Commission of 2019]]. *Hexavalent chromium (Contaminants)*, Food Safety 7(2): 56-57 | 2019 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 59 | [[sources/hc2019-lead-drinking-water\|Health Canada, Water and 2019]]. *Guidelines for Canadian Drinking Water Quality: Guideline Technical Document — Lead*, Health Canada, Ottawa, Ontario (Catalogue No. H144-13/11-2018E-PDF; ISBN 978-0-660-27191-0; Pub. 180137) | 2019 | Regulation | CA Pb occurrence in Canadian provincial/territorial and municipal monitoring datasets and corrosion studies, predominantly 2005–2014, supplemented by the National Survey of Disinfection... |
| 60 | [[sources/jabar2019-heavy-elements-water-diyala-iraq\|Abdul et al. 2019]]. *Determination of Heavy Elements (Pb, Cd, Cu and Cr) Concentration in Some Water Sources*, Chemistry & Chemical Technology | 2019 | Peer-reviewed | IQ Pb, Cd, Cu, Cr occurrence in Water samples from Diyala Governorate, Iraq, collected between August 2016 and February 2017. Sites include the Diyala River... |
| 61 | [[sources/ghasemidehkordi2018-markazi-vegetables-pb-hg\|Ghasemidehkordi et al. 2018]]. *Concentration of lead and mercury in collected vegetables and herbs from Markazi province, Iran: a non-carcinogenic risk assessment*, Food and Chemical Toxicology 113:204-210 | 2018 | Peer-reviewed | IR Pb, tHg occurrence in Ten species of green leafy vegetables and herbs (Allium ampeloprasum L. [leek], A. wakegi L. [Welsh/Japanese bunching onion],... (n=160) |
| 62 | [[sources/katner2018-flush-guidelines-lead-tap-water\|Katner et al. 2018]]. *Effectiveness of Prevailing Flush Guidelines to Prevent Exposure to Lead in Tap Water*, International Journal of Environmental Research and Public Health | 2018 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 63 | [[sources/oehha-nickel-dart-evidence-2018\|OEHHA 2018]]. *Evidence on the Developmental and Reproductive Toxicity of Nickel and Nickel Compounds (Proposition 65 hazard-identification document)*, OEHHA, California Environmental Protection Agency; hazard-identification document prepared for the Developmental and Reproductive Toxicant Identification Committee (DARTIC), July 2018. | 2018 | Government report | US-CA Ni occurrence in Systematic review. Human evidence: cohort and case–control studies of ambient-air nickel-particle exposure and birth outcomes / autism spectrum... |
| 64 | [[sources/hardisson2017-aluminium-dietary-exposure-review\|Hardisson et al. 2017]]. *Aluminium Exposure Through the Diet*, HSOA Journal of Food Science and Nutrition | 2017 | Review | ES/DE/AU Al occurrence in Compiled literature review of Al concentrations across food groups and drinks; intake estimated against Spanish population consumption data... |
| 65 | [[sources/jecfa-82nd-arsenic\|JECFA 2017]]. *Safety Evaluation of Certain Food Additives (Arsenic), 82nd Meeting of JECFA*, WHO Food Additives Series 73 | 2017 | Government report | JECFA arsenic monograph confirming the BMDL01 framework for iAs risk characterization, with drinking water the canonical human exposure route for dose-response anchoring |
| 66 | [[sources/stahl2017-aluminum-food-contact-part1\|Stahl et al. 2017]]. *Migration of aluminum from food contact materials to food - a health risk for consumers? Part I of III: exposure to aluminum, release of aluminum, tolerable weekly intake (TWI), toxicological effects of aluminum, study design, and methods*, Environmental Sciences Europe | 2017 | Peer-reviewed | DE/EU Al occurrence in Hessian State Laboratory aluminum results for 1,825 foodstuff samples across 30 product groups, plus Part I study-design context... (n=1825) |
| 67 | [[sources/oehha2016-antimony-drinking-water-phg\|Qiao 2016]]. *Public Health Goal for Antimony in Drinking Water*, Office of Environmental Health Hazard Assessment, California Environmental Protection Agency, September 2016 | 2016 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 68 | [[sources/efsa2015-nickel-food-water\|EFSA 2015]]. *Scientific Opinion on the risks to public health related to the presence of nickel in food and drinking water*, EFSA Journal 2015;13(2):4002, 202 pp. | 2015 | Government report | EU Ni occurrence in 18,885 food samples and 25,700 drinking water samples from 15 European countries (2003–2012) (n=18885) |
| 69 | [[sources/maraver2015-magnesium-tap-bottled-water-spain\|Maraver et al. 2015]]. *Magnesium in tap and bottled mineral water in Spain and its contribution to nutritional recommendations*, Nutricion Hospitalaria | 2015 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 70 | [[sources/efsa-chromium-contam-2014\|EFSA 2014]]. *Scientific Opinion on the risks to public health related to the presence of chromium in food and drinking water*, EFSA Journal 2014;12(3):3595 | 2014 | Government report | EU Cr, Cr-VI occurrence in Analytical results submitted to EFSA on chromium in food (27,074) and drinking water (52,735) reported by EU Member... (n=79809) |
| 71 | [[sources/efsa2014-dietary-exposure-iAs\|EFSA 2014]]. *Dietary exposure to inorganic arsenic in the European population*, EFSA Journal 2014;12(3):3597 | 2014 | Government report | EU iAs, tAs concentrations (n=103773) |
| 72 | [[sources/mora2014-costa-rica-pregnant-blood-hair-manganese\|Mora et al. 2014]]. *Blood and Hair Manganese Concentrations in Pregnant Women from the Infants' Environmental Health Study (ISA) in Costa Rica*, Environmental Science & Technology 48: 3467-3476 | 2014 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 73 | [[sources/smedley2014-england-wales-drinking-water-molybdenum\|Smedley et al. 2014]]. *Molybdenum distributions and variability in drinking water from England and Wales*, Environmental Monitoring and Assessment 186: 6403-6416 | 2014 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 74 | [[sources/zhang2014-huaian-drinking-water-manganese-cancer\|Zhang et al. 2014]]. *Study on the Relationship between Manganese Concentrations in Rural Drinking Water and Incidence and Mortality Caused by Cancer in Huai'an City*, BioMed Research International 2014: 645056 | 2014 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 75 | [[sources/cot2013-uk-aluminium-infant-diet\|UK Committee on Toxicity 2013]]. *Statement on the potential risks from aluminium in the infant diet*, Committee on Toxicity (COT), Statement 2013/01, June 2013 | 2013 | Government report | UK Al occurrence in Synthesis of UK Drinking Water Inspectorate 2011 tap-water survey (n=42,400 England/Wales, n=1,730 Northern Ireland, n=5,020 Scotland); FSA 2006... |
| 76 | [[sources/efsa2012-cadmium-dietary-exposure-europe\|EFSA 2012]]. *Cadmium dietary exposure in the European population*, EFSA Journal 2012;10(1):2551 | 2012 | Government report | EU Cd occurrence in Cadmium occurrence results in food submitted to EFSA from 22 EU Member States, 3 European Economic Area or... (n=178541) |
| 77 | [[sources/iarc2012-nickel-compounds-monograph-100c\|IARC 2012]]. *Nickel and Nickel Compounds (IARC Monographs Volume 100C — A Review of Human Carcinogens: Arsenic, Metals, Fibres, and Dusts)*, IARC Monographs on the Evaluation of Carcinogenic Risks to Humans, Vol. 100C, pp. 169–218. International Agency for Research on Cancer, Lyon. | 2012 | Government report | INTL Ni occurrence in Human carcinogenicity evidence drawn from occupational cohort and nested case–control studies of nickel-producing and nickel-using workers (smelting, refining,... |
| 78 | [[sources/alrmalli2011-betel-quid-manganese-intake\|Al-Rmalli et al. 2011]]. *Betel quid chewing as a source of manganese exposure: total daily intake of manganese in a Bangladeshi population*, BMC Public Health 11: 85 | 2011 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 79 | [[sources/efsa-lead-contam-2010\|EFSA 2010]]. *Scientific Opinion on Lead in Food*, EFSA Journal 2010;8(4):1570 | 2010 | Government report | EU Pb occurrence in Aggregated EU occurrence data: 94,126 quantified analytical results across 14 Member States, Norway and three commercial operators (2003–2009),... (n=94126) |
| 80 | [[sources/yamamoto2010-semipalatinsk-well-water-uranium\|Yamamoto et al. 2010]]. *Uranium isotopes in well water samples as drinking sources in some settlements around the Semipalatinsk Nuclear Test Site, Kazakhstan*, Journal of Radioanalytical and Nuclear Chemistry 284: 309-314 | 2010 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 81 | [[sources/efsa-arsenic-contam-2009\|EFSA 2009]]. *Scientific Opinion on Arsenic in Food*, EFSA Journal 2009;7(10):1351 | 2009 | Government report | European iAs occurrence across 100,000+ data points with water as a significant exposure pathway; European dietary iAs ranges 0.13–0.56 µg/kg b.w./day with children exposed at 2–3× adult per-kg rates |
| 82 | [[sources/keresztes2009-pet-mineral-water-antimony\|Keresztes et al. 2009]]. *Leaching of antimony from polyethylene terephthalate (PET) bottles into mineral water*, Science of the Total Environment | 2009 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 83 | [[sources/atsdr-aluminum-toxprofile-2008\|ATSDR 2008]]. *Toxicological Profile for Aluminum*, U.S. Department of Health and Human Services, Public Health Service, Agency for Toxic Substances and Disease Registry | 2008 | Government report | ATSDR MRL of 1 mg Al/kg/day for chronic oral Al exposure, with water identified as a background Al exposure route alongside infant formula and food |
| 84 | [[sources/efsa-aluminium-afc-2008\|EFSA 2008]]. *Safety of Aluminium from Dietary Intake*, The EFSA Journal 2008;754:1-34 | 2008 | Government report | EFSA TWI of 1 mg Al/kg b.w./week, noting water as a contributing Al exposure pathway in addition to food additives and infant formula |
| 85 | [[sources/hc2008-review-dietary-exposure-aluminum\|Health Canada Bureau of 2008]]. *ARCHIVED — Health Canada Review of Dietary Exposure to Aluminum*, Health Canada, Food Directorate, Bureau of Chemical Safety | 2008 | Regulation | Contribution to this topic remains under review; see the source record for its reported scope. |
| 86 | [[sources/atsdr-arsenic-toxprofile-2007\|ATSDR 2007]]. *Toxicological Profile for Arsenic*, U.S. Department of Health and Human Services, Public Health Service, Agency for Toxic Substances and Disease Registry | 2007 | Government report | Comprehensive iAs toxicology synthesis with MRL derivation, using drinking water as the primary human exposure route for dose-response anchoring |
| 87 | [[sources/jecfa-67th-aluminium-methylmercury-2007\|JECFA 2007]]. *Evaluation of certain food additives and contaminants — Sixty-seventh report of the Joint FAO/WHO Expert Committee on Food Additives*, WHO Technical Report Series 940 (Sixty-seventh meeting of JECFA, Rome, 20-29 June 2006) | 2007 | Government report | international Al, MeHg, tHg occurrence in Aluminium: total dietary exposure derived from market-basket and duplicate-diet surveys in adults (France, Germany, UK, USA, China), Total... |
| 88 | [[sources/ljung2007-manganese-drinking-water-guideline\|Ljung et al. 2007]]. *Time to Re-evaluate the Guideline Value for Manganese in Drinking Water?*, Environmental Health Perspectives 115(11):1533-1538 | 2007 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 89 | [[sources/shotyk2007-pet-antimony-storage\|Shotyk et al. 2007]]. *Contamination of Bottled Waters with Antimony Leaching from Polyethylene Terephthalate (PET) Increases upon Storage*, Environmental Science & Technology | 2007 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 90 | [[sources/healthcanada2006-arsenic-drinking-water-guideline\|Canada 2006]]. *Guidelines for Canadian Drinking Water Quality — Guideline Technical Document: Arsenic*, Health Canada — Federal-Provincial-Territorial Committee on Drinking Water | 2006 | Regulatory guideline | CA iAs, tAs occurrence in Federal-Provincial-Territorial review; Canadian provincial monitoring data 1976–2002 from Prince Edward Island, Quebec, Ontario, Saskatchewan, Alberta, Nova Scotia, Newfoundland,... |
| 91 | [[sources/kurttio2005-finland-well-water-uranium-bone\|Kurttio et al. 2005]]. *Bone as a Possible Target of Chemical Toxicity of Natural Uranium in Drinking Water*, Environmental Health Perspectives 113(1): 68-72 | 2005 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 92 | [[sources/ec2004-scoop-heavy-metals-dietary-exposure\|EC 2004]]. *Assessment of the dietary exposure to arsenic, cadmium, lead and mercury of the population of the EU Member States*, Reports on tasks for scientific cooperation, SCOOP Task 3.2.11 | 2004 | Government report | EU/BE/DK tAs, Cd, Pb, tHg occurrence in Occurrence, consumption, and intake submissions for arsenic, cadmium, lead, and mercury from EU Member States and Norway under... |
| 93 | [[sources/cot2003-arsenic-food-tds\|Committee on Toxicity of 2003]]. *Statement on arsenic in food: results of the 1999 Total Diet Study*, Committee on Toxicity statement | 2003 | Government report | GB tAs, iAs occurrence in 1999 UK Total Diet Study arsenic analysis: 119 food categories collected from 24 towns and combined into 20... (n=480) |
| 94 | [[sources/kurttio2002-finland-well-water-uranium-kidney\|Kurttio et al. 2002]]. *Renal Effects of Uranium in Drinking Water*, Environmental Health Perspectives 110(4): 337-342 | 2002 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 95 | [[sources/epa-arsenic-drinking-water-mcl\|EPA 2001]]. *EPA Drinking Water Arsenic MCL Rule (10 ppb)*, U.S. Environmental Protection Agency | 2001 | Government report | The US EPA MCL of 10 ppb for iAs in drinking water, the operational regulatory limit directly applicable to municipal and bottled water |
| 96 | [[sources/codex-cxs-193-1995\|Codex 1995]]. *General Standard for Contaminants and Toxins in Food and Feed (CXS 193-1995)*, Codex Alimentarius (Joint FAO/WHO Food Standards Programme) | 1995 | Government report | International Codex MLs for Cd, Pb, Hg, and iAs across food and feed matrices, including limits applicable to natural mineral waters |
| 97 | [[sources/murphy1993-school-drinking-water-flushing-lead\|Murphy 1993]]. *Effectiveness of flushing on reducing lead and copper levels in school drinking water*, Environmental Health Perspectives | 1993 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 98 | [[sources/iarc1990-chromium-nickel-welding\|IARC 1990]]. *Chromium, Nickel and Welding*, IARC Monographs on the Evaluation of Carcinogenic Risks to Humans, Volume 49 | 1990 | Government report | INTL Cr, Cr-VI, Ni occurrence in International scientific working group; review of global occupational, environmental, dietary, and experimental data for Cr, Ni, and welding... |
| 99 | [[sources/epa-iris-cadmium-1989\|EPA 1989]]. *Cadmium (CASRN 7440-43-9) — IRIS Chemical Assessment Summary*, U.S. Environmental Protection Agency, Integrated Risk Information System | 1989 | Government report | EPA IRIS RfD for Cd from drinking water (5×10⁻⁴ mg/kg/day), a route-specific value reflecting higher Cd absorption from water than from food |
<!-- END: hmi-source-legend -->

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex).

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| [7f68f8c2c1](https://github.com/paleofoundation/heavymetalindex/commit/7f68f8c2c1) | 2026-08-27 | correction | 2 sources removed; narrative text revised |
| [4aa8d04074](https://github.com/paleofoundation/heavymetalindex/commit/4aa8d04074) | 2026-08-11 | major | 3 sources added; narrative text revised |
| [0a907f56a4](https://github.com/paleofoundation/heavymetalindex/commit/0a907f56a4) | 2026-08-09 | correction | Narrative text revised |
| [1b9dc36c81](https://github.com/paleofoundation/heavymetalindex/commit/1b9dc36c81) | 2026-08-09 | correction | 3 sources added; contamination-profile values revised; 1 section added |
| [b01ec52c31](https://github.com/paleofoundation/heavymetalindex/commit/b01ec52c31) | 2026-08-04 | major | 1 section added and 1 removed; narrative text revised |
<!-- END: hmi-page-history -->
