---
title: "Banana"
dek: "A tropical fruit with edible pulp enclosed by a thick peel. Explore the evidence on measured metals, geographic differences, processing and the interpretation of reporting limits."
rail_highlights:
  - label: Exposure
    text: Nickel was detected in some FDA banana samples
    source: sources/fda2022-tds-elements-fy2018-fy2020
    source_label: FDA survey
  - label: Key distinction
    text: Banana non detections are not measured zeros
    source: sources/fda2022-tds-elements-fy2018-fy2020
    source_label: FDA survey
type: ingredient
commodity: banana
label: "Banana"
aliases: [bananas, banana-peel]
category: fruit
contamination_profile:
  Pb:
    status: populated
    typical_ppb: [0, 4]
    p95_ppb: 4
    confidence: medium
    n_studies: 3
    last_reviewed: 2026-08-09
  Cd:
    status: populated
    typical_ppb: [0, 1]
    p95_ppb: 2
    confidence: low
    n_studies: 3
    last_reviewed: 2026-08-09
  iAs:
    status: "in_progress"
    typical_ppb: [null,null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: "2026-09-10"
    value_kind: "unquantified"
    evidence: [{"source_id":"who-gemsfood-heavy-metal-contaminants","evidence_path":"data/evidence/who_gemsfood_heavy_metals_summary_by_food_contaminant.csv","row_key":"[\"who-gemsfood-heavy-metal-contaminants\",\"FI 0327\",\"Banana\",\"iAs\",\"EURO\",\"\",\"as_consumed\",\"2017\",\"2020\"]","role":"context","food_id":"FI 0327","food_name":"Banana","metal_species":"iAs","basis":"as_consumed","food_state":"","geography":"EURO","year_min":2017,"year_max":2020,"period_scope":"record_collection_period","statistic_type":"source_lower_bound_summary","n":3,"p10_ppb":0,"p90_ppb":0,"p95_ppb":0,"censoring":"Recovered WHO lower-bound summary; zero does not establish absence; raw rows require reconciliation"},{"source_id":"who-gemsfood-heavy-metal-contaminants","evidence_path":"data/evidence/who_gemsfood_heavy_metals_summary_by_food_contaminant.csv","row_key":"[\"who-gemsfood-heavy-metal-contaminants\",\"FI 0327\",\"Banana\",\"iAs\",\"PAHO\",\"\",\"as_consumed\",\"2011\",\"2011\"]","role":"context","food_id":"FI 0327","food_name":"Banana","metal_species":"iAs","basis":"as_consumed","food_state":"","geography":"PAHO","year_min":2011,"year_max":2011,"period_scope":"record_collection_period","statistic_type":"source_lower_bound_summary","n":2,"p10_ppb":0,"p90_ppb":0,"p95_ppb":0,"censoring":"Recovered WHO lower-bound summary; zero does not establish absence; raw rows require reconciliation"},{"source_id":"who-gemsfood-heavy-metal-contaminants","evidence_path":"data/evidence/who_gemsfood_heavy_metals_summary_by_food_contaminant.csv","row_key":"[\"who-gemsfood-heavy-metal-contaminants\",\"FI 0327\",\"Banana\",\"iAs\",\"WPRO\",\"Raw\",\"as_consumed\",\"2010\",\"2011\"]","role":"context","food_id":"FI 0327","food_name":"Banana","metal_species":"iAs","basis":"as_consumed","food_state":"Raw","geography":"WPRO","year_min":2010,"year_max":2011,"period_scope":"record_collection_period","statistic_type":"source_lower_bound_summary","n":4,"p10_ppb":0,"p90_ppb":3.5,"p95_ppb":4.25,"censoring":"Recovered WHO lower-bound summary; zero does not establish absence; raw rows require reconciliation"},{"source_id":"who-gemsfood-heavy-metal-contaminants","evidence_path":"data/evidence/who_gemsfood_heavy_metals_summary_by_food_contaminant.csv","row_key":"[\"who-gemsfood-heavy-metal-contaminants\",\"FI 0327\",\"Banana\",\"iAs\",\"WPRO\",\"Raw\",\"as_is\",\"2020\",\"2022\"]","role":"context","food_id":"FI 0327","food_name":"Banana","metal_species":"iAs","basis":"as_is","food_state":"Raw","geography":"WPRO","year_min":2020,"year_max":2022,"period_scope":"record_collection_period","statistic_type":"source_lower_bound_summary","n":2,"p10_ppb":0,"p90_ppb":0,"p95_ppb":0,"censoring":"Recovered WHO lower-bound summary; zero does not establish absence; raw rows require reconciliation"}]
    evidence_note: "The FDA dataset does not measure this food/species pair. The former generic concentration is withdrawn; available evidence is retained by its actual source, matrix and basis."
  tAs:
    status: populated
    typical_ppb: [0, 3.2]
    p95_ppb: 3.2
    confidence: low
    n_studies: 2
    last_reviewed: 2026-08-09
  tHg:
    status: populated
    typical_ppb: [0, 1]
    p95_ppb: 2
    confidence: low
    n_studies: 2
    last_reviewed: 2026-08-09
  Ni:
    status: populated
    typical_ppb: [0, 57]
    p95_ppb: 109.9
    confidence: medium
    n_studies: 3
    last_reviewed: 2026-05-13
  Al:
    status: "in_progress"
    typical_ppb: [null,null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: "2026-09-10"
    value_kind: "unquantified"
    evidence: []
    evidence_note: "The former exact-zero concentration had no supported measured-zero interpretation. Source observations are retained separately; a population concentration is not quantified."
  Cr:
    status: populated
    typical_ppb: [0, 40]
    p95_ppb: 50
    confidence: low
    n_studies: 2
    last_reviewed: 2026-08-09
  Sn:
    status: populated
    typical_ppb: [1.5, 13.4]
    p95_ppb: 14.2
    confidence: low
    n_studies: 1
    last_reviewed: 2026-05-13
  U:
    status: "populated"
    typical_ppb: [null,null]
    p95_ppb: null
    confidence: "low"
    n_studies: 1
    last_reviewed: "2026-09-10"
    value_kind: "source_non_detect"
    evidence: [{"source_id":"fda2022-tds-elements-fy2018-fy2020","evidence_path":"data/evidence/fda_tds_fy2018_2020_summary_by_food_analyte.csv","row_key":"fda2022-tds-elements-fy2018-fy2020::80::uranium","role":"value","food_id":"80","food_name":"Banana, raw","metal_species":"U","basis":"FDA TDS prepared-food composite in the stated food form; original preparation retained; no basis conversion","geography":"US","year_min":2017,"year_max":2020,"period_scope":"dataset_collection_window","statistic_type":"source_observation","n":27,"non_detect_n":27,"reporting_limit_min_ppb":1,"reporting_limit_max_ppb":1,"min_lower_bound_ppb":0,"max_lower_bound_ppb":0,"censoring":"FDA non-detects are zero-coded; reporting limits are retained separately"}]
    evidence_note: "FDA source observations are non-detects at the reporting limits below. They do not estimate a zero population concentration; other literature remains separate context."
drivers: []
lower_risk_variants: []
higher_risk_variants: []
used_in_products: [fruit-purees]
audience: [regulator, educator, consumer, app]
wiki_doi: null
evidence_coverage: partial
hmtc_standard: []
hmtc_standard_source: category-default:4
hmtc_panel: [Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr]
evidence_coverage_missing: [Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr]
updated: 2026-05-13
sources: 30
hero_image: /static/heroes/tropical-fruit-banana-mango-pineapple.webp
quick_read:
  summary: "Banana pulp is separated from surface contamination by its peel, while drying concentrates metals already present in the edible portion."
  points:
    - label: Metals of concern
      text: "[[metals/nickel|nickel]], cadmium, total chromium, lead, and total arsenic are reported or tested"
    - label: Main drivers
      text: "root uptake supplies pulp metals, while the thick peel limits direct atmospheric deposition on the flesh"
    - label: Practical framing
      text: "keep pulp and peel separate, distinguish fresh from dried products, and read non-detects as reporting-limit bounds"
hero_image_alt: "Bananas, mango, pineapple, guava and coconut illustrating banana ingredient context."
---

# Banana

<!-- BEGIN: hmi-opening -->
<div class="hmi-quick-read">
  <div class="hmi-quick-read-label">Quick read</div>
  <p>Banana pulp is separated from surface contamination by its peel, while drying concentrates metals already present in the edible portion.</p>
  <ul>
    <li><strong>Metals of concern:</strong> <a href="/metals/nickel">nickel</a>, cadmium, total chromium, lead, and total arsenic are reported or tested</li>
    <li><strong>Main drivers:</strong> root uptake supplies pulp metals, while the thick peel limits direct atmospheric deposition on the flesh</li>
    <li><strong>Practical framing:</strong> keep pulp and peel separate, distinguish fresh from dried products, and read non-detects as reporting-limit bounds</li>
  </ul>
</div>

This page draws on evidence from [[sources/fsa2016-infant-food-formula-metals-survey|UK Food Standards Agency]] and [[sources/fda2022-tds-elements-fy2018-fy2020|FDA]], together with 5 peer-reviewed studies and 1 other cited source. The complete citation list is at the bottom of the page.
<!-- END: hmi-opening -->

## Overview

FSA/Fera measured this ingredient or non-infant-specific food composite in Table 6 of the FS102048 survey. Exact concentration values remain in progress until Table 6 is parsed into structured ingredient rows with less-than and semi-quantitative flags preserved. [[sources/fsa2016-infant-food-formula-metals-survey]]

## Why this commodity accumulates heavy metals

Bananas are tropical monocarpic fruits grown in perennial rhizome-based plants across equatorial regions including Central and South America, the Caribbean, West Africa, Southeast Asia, and the Philippines. The banana fruit is enclosed in a thick peel that provides a significant physical barrier between the edible pulp and the external environment, substantially limiting direct surface deposition of atmospheric metals on the flesh. The primary metal exposure route for the pulp is root uptake through the corm and rhizome from surrounding soil, which delivers metals via the vascular system into the developing fruit.

The FDA FY2018-FY2020 TDS data for raw banana (TDS Food 80, n=27) show that bananas are a low-metal-burden commodity by most measures: Pb, Cd, Cr, U, and tHg were all reported at zero across all or nearly all samples; tAs reached a maximum of 3.2 ppb but had a median of zero; Ni was the only analyte with a meaningful distribution, reaching a maximum of 140 ppb ([[sources/fda2022-tds-elements-fy2018-fy2020|FDA 2022]]). This is consistent with the general understanding that thick-skinned tropical fruits present low metal risk to consumers, and is corroborated by [[sources/mekonnen2024-ethiopia-fruit-metals|Mekonnen et al. 2024]] (open-market banana, Bahir Dar, Northwest Ethiopia), which reported Pb non-detect, Cd 0.130 ± 0.001 mg/kg dry weight (below the FAO/WHO 0.2 mg/kg limit), and Cr 0.773 ± 0.010 mg/kg dry weight in the edible portion — yielding the lowest hazard index (0.02) of the three fruits surveyed at those markets, against mango at 3.69.

## Heavy metal contamination profile

Per-analyte snapshot derived from the machine-readable `contamination_profile` in the frontmatter above. `data gap` indicates the literature has been reviewed for this commodity-analyte combination and no usable occurrence data was found (a finding, not a placeholder). The Key sources column shows the top 2-3 contributing sources by year and sample size, with numbered wikilink aliases.

| Analyte | Coverage | Typical (ppb) | Confidence | Key sources |
|---------|----------|---------------|------------|-------------|
| Pb | n=3 | 0–4 | medium | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/lee2023-south-korea-fresh-fruits-seven-metals\|2]], [[sources/mekonnen2024-ethiopia-fruit-metals\|3]] |
| Cd | n=3 | 0–1 | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/lee2023-south-korea-fresh-fruits-seven-metals\|2]], [[sources/mekonnen2024-ethiopia-fruit-metals\|3]] |
| iAs | Source context | Not quantified | — | — |
| tAs | n=2 | 0–3.2 | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/lee2023-south-korea-fresh-fruits-seven-metals\|2]] |
| tHg | n=2 | 0–1 | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/mania2021-lead-cadmium-arsenic-mercury-tin-fruit-poland\|2]] |
| Ni | n=3 | 0–57 | medium | [[sources/islam2024-heavy-metals-bangladeshi-fruits-review\|1]], [[sources/fda2022-tds-elements-fy2018-fy2020\|2]], [[sources/rahim2020-toxic-heavy-metals-fruits-pakistan\|3]] |
| Al | Source context | Not quantified | — | — |
| Cr | n=2 | 0–40 | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/lee2023-south-korea-fresh-fruits-seven-metals\|2]] |
| Sn | n=1 | 1.5–13.4 | low | — |
| U | n=1 dataset; composites=27 | ND (<1; source reporting limit) | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]] |

## Synthesis basis and censoring treatment

The earlier profile recorded lead, cadmium, total arsenic, total mercury, and chromium at [0, 0] with a p95 of 0. Those zeros were an artifact of the FDA Total Diet Study reporting below-limit results as literal zeros. In the FY2018 to FY2020 dataset banana lead sat below the 4 ppb reporting limit in all 27 samples, cadmium below 1 ppb, total mercury below 1 ppb, chromium below 50 ppb, and total arsenic below the 3 ppb limit in 26 of 27 samples with a single 3.2 ppb detect ([[sources/fda2022-tds-elements-fy2018-fy2020|FDA 2022]]). Each cell is now treated as left-censored at its reporting limit, and dry-weight sources are converted to fresh weight by multiplying by the banana edible fraction of 0.26.

Independent fresh-weight surveys confirm banana is a low-burden commodity without being empty. [[sources/lee2023-south-korea-fresh-fruits-seven-metals|Lee et al. 2023]] detected total chromium in every Korean fresh-fruit sample at an overall mean near 31 ppb fresh weight, and [[sources/mania2021-lead-cadmium-arsenic-mercury-tin-fruit-poland|Mania et al. 2021]] placed non-berry fresh-fruit mercury at a middle-bound mean of 0.3 to 1.7 ppb. Higher values from [[sources/mekonnen2024-ethiopia-fruit-metals|Mekonnen et al. 2024]], whose Ethiopian open-market banana reported 0.130 mg/kg cadmium and 0.773 mg/kg chromium on a dry-weight basis (about 34 and 201 ppb fresh weight after conversion), and the above-limit values in the [[sources/islam2024-heavy-metals-bangladeshi-fruits-review|Islam et al. 2024]] Bangladeshi review, are carried as elevated developing-market context rather than as the central tendency. Chromium values are total chromium, not Cr-VI.

## Routing

This node is linked from [[products/fruit-purees]].

## Contamination Profile State

Per-analyte state — populated, in progress, or declared data gap — is carried authoritatively in the machine-readable `contamination_profile` frontmatter and the contamination-profile table above. Ingredient-level values belong here; finished-product values belong on the relevant product-category page.

## FDA TDS FY2018-FY2020 Evidence

FDA's FY2018-FY2020 Total Diet Study dataset includes this page's routed matrix as TDS Food 80, "Banana, raw." The normalized row-level data is stored in `data/evidence/fda_tds_fy2018_2020_element_results_samples.csv`, with per-food/per-analyte summaries in `data/evidence/fda_tds_fy2018_2020_summary_by_food_analyte.csv`. Concentrations are retained as FDA reported them, with reporting limits preserved separately; reported zeroes are not rewritten as `<LOD` without a source-specific rule. [[sources/fda2022-tds-elements-fy2018-fy2020]]

<!-- BEGIN: hmi-fda-tds-occurrence -->
## FDA TDS FY2018–FY2020 source observations

FDA measured the prepared foods named below. Each row describes that food and preparation, not every form of this ingredient. Values are µg/kg (ppb) on the FDA sample basis. ND means not detected; it is not a measured zero. Reporting limits can vary between composites. [[sources/fda2022-tds-elements-fy2018-fy2020]]

| FDA food and preparation | Analyte | Composites | Detected | Detected concentrations (ppb) | Reporting limits (ppb) |
| --- | --- | ---: | ---: | --- | --- |
| 80: Banana, raw | tAs | 27 | 1 | 3.2 | 3 |
| 80: Banana, raw | Cd | 27 | 0 | ND in all composites | 1 |
| 80: Banana, raw | Cr | 27 | 0 | ND in all composites | 50 |
| 80: Banana, raw | Pb | 27 | 0 | ND in all composites | 4 |
| 80: Banana, raw | tHg | 27 | 0 | ND in all composites | 1 |
| 80: Banana, raw | Ni | 27 | 6 | 43–140 | 40 |
| 80: Banana, raw | U | 27 | 0 | ND in all composites | 1 |
<!-- END: hmi-fda-tds-occurrence -->

The First Hong Kong Total Diet Study metallic contaminants report [[sources/cfs2013-hktds-metallic-contaminants]] tabulates tin in banana. Some tabulated cells are not detected; those non-detects are still a reported tin result for this food and should be read from the original table rather than assumed to be a numeric value.


## Ranges by source, region, and variety

The FDA FY2018-FY2020 TDS data (TDS Food 80, n=27) provide a US retail distribution, representing composite samples purchased across multiple US cities and reflecting the blended origin of retail bananas, predominantly from Ecuador, Guatemala, Costa Rica, Colombia, and Honduras ([[sources/fda2022-tds-elements-fy2018-fy2020|FDA 2022]]). No geographic separation by source country is available in TDS data. The [[sources/mekonnen2024-ethiopia-fruit-metals|Mekonnen et al. 2024]] study from Bahir Dar, Ethiopia, provides an African open-market context (banana n=9 composite from 40 individual samples) reporting Pb non-detect, Cd 0.130 ± 0.001 mg/kg dw, and Cr 0.773 ± 0.010 mg/kg dw on a dry-weight basis — confirming the low-Pb, low-Cd banana profile under different soil and agricultural-input conditions, though the dry-weight basis means direct comparison to FDA wet-weight values requires a moisture-content adjustment that the source does not provide. Variety variation (Cavendish versus plantain versus red banana) may produce different metal distributions, but no varietal comparison appears in the current corpus. The FSA UK survey ([[sources/fsa2016-infant-food-formula-metals-survey]]) includes banana among measured ingredients with values pending extraction.

## Processing effects

The thick peel is discarded before consumption, removing any metals deposited on the outer surface. This is an effective natural separation step for atmospheric Pb deposition. Processing banana into purée (for baby food) or freeze-dried powder concentrates the pulp fraction; cooking (for banana bread, baked products) does not remove metals. Banana purée for infant food retains the full pulp metal load without the peel's surface fraction. Freeze-drying concentrates metals proportionally to the water removed. Dried banana chips are produced from sliced, sometimes peel-off banana; if the peel is removed before drying, the chip carries only pulp-level metals, but if skin is partially retained in certain products, surface metals carry over.

## Ingredient-derivative risk

The primary derivative forms are baby food purée, banana powder (for sports nutrition and baking), banana chips, and banana in blended fruit pouches. Baby food purées are the highest-priority concern from an infant exposure standpoint, given frequent consumption and the higher metal sensitivity of infants. The low overall metal burden of banana flesh (particularly Pb and Cd near zero in TDS data) makes banana a generally lower-risk ingredient in blended formulations. Banana purée has been examined as part of weaning food arsenate exposure studies ([[sources/signes-pastor2018-infants-dietary-arsenic-solid-food|Signes-Pastor et al. 2018]] examined weaning foods including fruit-category foods); banana's tAs maximum of 3.2 ppb in TDS data indicates negligible arsenic contribution relative to grain-based ingredients.

## Mitigation options

### Sourcing levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

### Agronomic levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

### Processing levers

Peel removal before processing eliminates surface-deposited metals and is standard for all banana purée and derivative production. No additional processing-lever data appear in the current corpus.

### Formulation levers

Banana's low metal burden makes it a favorable ingredient for blending with higher-metal ingredients to dilute the formulation's overall metal concentration; this lever is most relevant for fruit pouch products where banana is combined with cereals, root vegetables, or other higher-burden ingredients.

### Testing and QC levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

### Packaging and storage levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

## Regulatory limits that apply

In the European Union, Regulation (EU) 2023/915 applies the general fresh fruit maximum level to banana: Pb 0.10 mg/kg (100 ppb) and Cd 0.050 mg/kg (50 ppb), wet weight as placed on the market ([[regulations/eu2023-contaminants-maximum-levels]]). The TDS data showing Pb and Cd at or near detection limits suggest that bananas in US retail would be well within these limits. No US FDA action level for Pb or Cd in fresh banana exists under the current Closer to Zero framework ([[regulations/fda-closer-to-zero]]). For processed banana purée in baby food, applicable action levels would derive from the processed product category. No Codex Alimentarius ML for heavy metals in banana appears in the current corpus.

<!-- BEGIN: hmi-profile-evidence-correction -->
## Interpretation of source evidence

Source observations and population estimates are different. A non-detect supplies a reporting-limit bound for the tested composites. It does not show that this ingredient contains zero metal. Where a previous profile lacked matching source, species or basis support, its generic concentration has been withdrawn; the available source evidence is kept below.

**iAs.** The FDA dataset does not measure this food/species pair. The former generic concentration is withdrawn; available evidence is retained by its actual source, matrix and basis.

WHO GEMS/Food retains the following distinct records. The ranges are source-scope lower-bound P10–P90 summaries; they are not a pooled typical value for this ingredient. Food-group records remain broader context. Differences in basis, period and geography are preserved. [[sources/who-gemsfood-heavy-metal-contaminants]]

| Food / state | Region | Years | Basis | Records | Source LB P10–P90 (ppb) |
| --- | --- | --- | --- | ---: | --- |
| Banana / not specified | EURO | 2017–2020 | as_consumed | 3 | 0–0 |
| Banana / not specified | PAHO | 2011–2011 | as_consumed | 2 | 0–0 |
| Banana / Raw | WPRO | 2010–2011 | as_consumed | 4 | 0–3.5 |
| Banana / Raw | WPRO | 2020–2022 | as_is | 2 | 0–0 |

Recovered WHO summaries alone do not resolve incompatible basis labels or establish that zero-coded results were measured zeros.

**Al.** The former exact-zero concentration had no supported measured-zero interpretation. Source observations are retained separately; a population concentration is not quantified.

Other previously cited literature is retained as context; it does not establish the withdrawn numerical profile: [[sources/garuba2024-heavy-metals-commercial-baby-foods]].

**U.** FDA source observations are non-detects at the reporting limits below. They do not estimate a zero population concentration; other literature remains separate context.
<!-- END: hmi-profile-evidence-correction -->

<!-- BEGIN: hmi-page-references -->
## References

Works cited in this page's text, in first-appearance order. See [Sources](#sources) for this page's source inventory. Each title links to its source record.

1. [[sources/fsa2016-infant-food-formula-metals-survey|Survey of metals in commercial infant foods, infant formula and non-infant specific foods]]<span class="hmi-ref-meta">Food Standards Agency / Fera Science Ltd · UK Food Standards Agency report FS102048 · 2016 · [www.food.gov.uk](https://www.food.gov.uk/research/chemical-hazards-in-food-and-feed/infant-metals-survey)</span><span class="hmi-ref-tag">Government</span>
2. [[sources/fda2022-tds-elements-fy2018-fy2020|FY2018-FY2020 TDS Elements Analytical Results]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA Total Diet Study · 2022 · [www.fda.gov](https://www.fda.gov/food/fda-total-diet-study-tds/fda-total-diet-study-tds-results)</span><span class="hmi-ref-tag">Dataset</span>
3. [[sources/mekonnen2024-ethiopia-fruit-metals|Health Risk Assessment of Potentially Toxic Elements Contamination of Commonly Consumed Fruits in Bahir Dar Town, Northwest Ethiopia]]<span class="hmi-ref-meta">Mekonnen BA, Yizengaw MG, Kassahun H, and Ketema G · International Journal of Food Science · 2024 · [doi.org/10.1155/2024/6677324](https://doi.org/10.1155/2024/6677324)</span><span class="hmi-ref-tag">Peer-reviewed</span>
4. [[sources/lee2023-south-korea-fresh-fruits-seven-metals|Occurrence and health risk assessment of antimony, arsenic, barium, cadmium, chromium, nickel, and lead in fresh fruits consumed in South Korea]]<span class="hmi-ref-meta">Lee J, Hwang I, Park YS, and Lee DY · Applied Biological Chemistry · 2023 · [doi.org/10.1186/s13765-023-00799-x](https://doi.org/10.1186/s13765-023-00799-x)</span><span class="hmi-ref-tag">Peer-reviewed</span>
5. [[sources/mania2021-lead-cadmium-arsenic-mercury-tin-fruit-poland|The content of lead, cadmium, arsenic, mercury and tin in fruit and their products based on monitoring studies – exposure assessment]]<span class="hmi-ref-meta">Mania M, Rebeniak M, Chabros E, Orshulyak O, and Postupolski J · Roczniki Państwowego Zakładu Higieny (Annals of the National Institute of Hygiene) · 2021 · [doi.org/10.32394/rpzh.2021.0188](https://doi.org/10.32394/rpzh.2021.0188)</span><span class="hmi-ref-tag">Peer-reviewed</span>
6. [[sources/islam2024-heavy-metals-bangladeshi-fruits-review|A Systematic Review on Heavy Metals Contamination in Bangladeshi Fruits and Their Associated Health Risks]]<span class="hmi-ref-meta">Islam MH, Nowar A, Islam S, Nayan MM, and Jubayer A · Environmental Health Insights · 2024 · [doi.org/10.1177/11786302241309280](https://doi.org/10.1177/11786302241309280)</span><span class="hmi-ref-tag">Review</span>
7. [[sources/signes-pastor2018-infants-dietary-arsenic-solid-food|Infants' dietary arsenic exposure during transition to solid food]]<span class="hmi-ref-meta">Signes-Pastor AJ, Cottingham KL, Carey M, Sayarath V, Palys T, Meharg AA, et al. · Scientific Reports 8(1):7114 · 2018 · [doi.org/10.1038/s41598-018-25372-1](https://doi.org/10.1038/s41598-018-25372-1)</span><span class="hmi-ref-tag">Peer-reviewed</span>
8. [[sources/who-gemsfood-heavy-metal-contaminants|GEMS/Food Contaminants database heavy-metal exports]]<span class="hmi-ref-meta">World Health Organization · GEMS/Food Contamination Monitoring and Assessment Programme · 2026 · [extranet.who.int](https://extranet.who.int/gemsfood/?DisplayFormat=1)</span><span class="hmi-ref-tag">Dataset</span>
9. [[sources/garuba2024-heavy-metals-commercial-baby-foods|Evaluation of Heavy Metals in Commercial Baby Foods]]<span class="hmi-ref-meta">Garuba OD, Anglin JC, Good S, Olufemi SE, Oyawoye OM, and Sodipe A · Archives of Food and Nutritional Science · 2024 · [doi.org/10.29328/journal.afns.1001056](https://doi.org/10.29328/journal.afns.1001056)</span><span class="hmi-ref-tag">Peer-reviewed</span>
<!-- END: hmi-page-references -->

<!-- BEGIN: hmi-source-legend -->
## Sources

<p class="hmi-table-note">Source records associated with this topic. Inclusion does not establish that every finding applies to this product or ingredient. References above identify works cited in the text.</p>

| # | Citation | Year | Type | Used on this page for |
| --- | --- | ---: | --- | --- |
| 1 | [[sources/mode2026-calcium-carbide-ripening-climacteric-fruits\|Mode et al. 2026]]. *Effects of Chemical Ripening With Calcium Carbide on Nutritional Composition, Antioxidant Capacity and Heavy Metal Accumulation in Climacteric Fruits*, International Journal of Food Science 2026:7226409 | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 2 | [[sources/okeke2026-calcium-carbide-ripened-fruits-metals\|Okeke et al. 2026]]. *Accumulation of Chromium, Lead and Arsenic in Calcium Carbide Induced Ripened Fruits and Their Possible Human Health Risks in Bauchi, Nigeria*, International Journal of Research and Scientific Innovation | 2026 | Peer-reviewed | NG Cr, Pb, tAs occurrence in Naturally ripened and calcium-carbide-ripened banana, pineapple, and orange purchased from local markets in Bauchi Metropolis, Nigeria; pulverized fruit... (n=6) |
| 3 | [[sources/tsegay2025-fruit-byproduct-toxicology-detoxification-review\|Tsegay et al. 2025]]. *Toxicological qualities and detoxification trends of fruit by-products for valorization: A review*, Open Life Sciences 20:20251105 | 2025 | Peer-reviewed | tAs, Pb, Cd, Cr, Ni, Co, tHg occurrence in Narrative review of secondary literature on by-products (peels, pomace, seeds, kernels, rinds) from the globally highest-produced fruits in... |
| 4 | [[sources/garuba2024-heavy-metals-commercial-baby-foods\|Garuba et al. 2024]]. *Evaluation of Heavy Metals in Commercial Baby Foods*, Archives of Food and Nutritional Science | 2024 | Peer-reviewed | Pb and Al in commercial banana-containing US baby food purees with Al exceeding the maximum residue limit |
| 5 | [[sources/islam2024-heavy-metals-bangladeshi-fruits-review\|Islam et al. 2024]]. *A Systematic Review on Heavy Metals Contamination in Bangladeshi Fruits and Their Associated Health Risks*, Environmental Health Insights | 2024 | Review | Bangladeshi banana tAs, Cd, Pb, Cr, Ni, and tHg occurrence within a multi-fruit systematic review, with Pb and Cd above WHO/FAO limits for banana |
| 6 | [[sources/mekonnen2024-ethiopia-fruit-metals\|Mekonnen et al. 2024]]. *Health Risk Assessment of Potentially Toxic Elements Contamination of Commonly Consumed Fruits in Bahir Dar Town, Northwest Ethiopia*, International Journal of Food Science | 2024 | Peer-reviewed | ET Pb, Cd, Cr occurrence in Commonly consumed fruits (mango, banana, orange) from open markets in Bahir Dar, Northwest Ethiopia (n=120) |
| 7 | [[sources/lee2023-south-korea-fresh-fruits-seven-metals\|Lee et al. 2023]]. *Occurrence and health risk assessment of antimony, arsenic, barium, cadmium, chromium, nickel, and lead in fresh fruits consumed in South Korea*, Applied Biological Chemistry | 2023 | Peer-reviewed | KR tAs, Sb, Ba, Cd, Cr, Ni, Pb occurrence in Fresh fruits collected from supermarkets in six South Korean regions (Seoul, Gyeonggi-do, Chungcheong-do, Jeolla-do, Kyungsang-do, Gangwon-do), 14 fruit... (n=207) |
| 8 | [[sources/mostafa2023-mymensingh-market-vegetables-lead-cadmium\|Mostafa et al. 2023]]. *Assessment of lead (Pb) and cadmium (Cd) contamination in locally available vegetables in Mymensingh*, Journal of Agriculture, Food and Environment 4(4):20-23 | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 9 | [[sources/sofyan2023-banana-steamed-cake-metals-indonesia\|Sofyan 2023]]. *Uji Cemaran Mikroba Dan Cemaran Logam Bolu Kukus Berbasis Pisang Ambon (Musa acuminta Colla) Sebagai Camilan Alternatif Pada Pasien Hipertensi*, JP: Jurnal Pharmacopoeia, 2(1): 23-32 | 2023 | Peer-reviewed | ID Pb, Cu, Zn, tAs occurrence in Three laboratory-prepared formulations of banana-based steamed sponge cake (bolu kukus pisang ambon) varying the pisang ambon (Musa acuminata... (n=3) |
| 10 | [[sources/uchenna2023-ihiala-fruits-heavy-metals\|Uchenna et al. 2023]]. *Assessment of Heavy Metals in Edible Fruits Sold in Selected Markets in Ihiala Local Government Area, Anambra State*, Journal of Sustainability and Environmental Management | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 11 | [[sources/fda2022-tds-elements-fy2018-fy2020\|FDA 2022]]. *FY2018-FY2020 TDS Elements Analytical Results*, FDA Total Diet Study | 2022 | Government dataset | FDA TDS FY2018–FY2020 multi-element occurrence distributions for Banana, raw (n=27); detectable concentrations for Ni, tAs |
| 12 | [[sources/kumar2022-bangladesh-agricultural-products-lead\|Kumar et al. 2022]]. *Lead (Pb) Contamination in Agricultural Products and Human Health Risk Assessment in Bangladesh*, Water, Air, & Soil Pollution 233:257 | 2022 | Peer-reviewed | BD Pb occurrence in Published Pb concentration data for commonly consumed agricultural foods and food products in Bangladesh. (n=Literature survey covering three cereals, five pulses, ten fruits, and 34 vegetables/other agricultural food items) |
| 13 | [[sources/onakpa2022-gwagwalada-market-vegetables-metals\|Onakpa et al. 2022]]. *A Health Risk Assessment of Heavy Metal Levels in Some Vegetables sold in Gwagwalada Central Market, Abuja, Nigeria*, Journal of Veterinary and Biomedical Sciences 4(2):36-47 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 14 | [[sources/zhang2021-shandong-vegetables-fruits-metals\|Zhang et al. 2021]]. *Occurrence and dietary exposure of heavy metals in marketed vegetables and fruits of Shandong Province, China*, Food Science & Nutrition 2021;9:5166-5173 | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 15 | [[sources/afrin2020-heavy-metals-fruits-dhaka\|Afrin 2020]]. *Determination and Risk Analysis of Heavy Metals in Different Fruits Collected from Different Shops of Dhaka City*, M.S. Thesis, Sher-e-Bangla Agricultural University, Dhaka | 2020 | Peer-reviewed | BD Pb, Cd, Cr, Ni, Co occurrence in Grape, apple, orange, banana, and pomegranate purchased from 5 retail shops/markets in Dhaka city, Bangladesh, 2018–2019; 25 treatment-shop... (n=75) |
| 16 | [[sources/nisa2020-quetta-market-fruits-vegetables-metals\|Nisa et al. 2020]]. *Detection of Heavy metals in Fruits and Vegetables available in the Market of Quetta city*, Al-Nahrain Journal of Science 23(1):47-56 | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 17 | [[sources/rahim2020-toxic-heavy-metals-fruits-pakistan\|Rahim et al. 2020]]. *Analysis of Toxic Heavy Metal Content of the Most Widely Consumed Fruits*, Journal of Physical Science | 2020 | Peer-reviewed | Cr, Ni, Cd, and Pb in banana sampled across 28 Khyber Pakhtunkhwa markets, providing a low-contamination dry-weight baseline |
| 18 | [[sources/shivakumar2020-bangalore-vegetables-fruits-metals\|Shivakumar et al. 2020]]. *Heavy Metal Contaminations and Health Risk Assessment from Fruits and Vegetables in Bangalore Rural Markets, Karnataka, India*, Rasayan Journal of Chemistry, Vol. 13, No. 4, 2498-2507 | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 19 | [[sources/romeroestevez2019-ecuador-bananas-cd-pb-ni\|Romero-Estévez et al. 2019]]. *Distribution, Contents, and Health Risk Assessment of Cadmium, Lead, and Nickel in Bananas Produced in Ecuador*, Foods 2019, 8, 330 | 2019 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 20 | [[sources/sultana2019-dhaka-kawran-bazar-vegetables-metals\|Sultana et al. 2019]]. *Heavy metal concentration and health risk assessment in commonly sold vegetables in Dhaka city market*, Bangladesh Journal of Scientific and Industrial Research 54(4):357-366 | 2019 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 21 | [[sources/marin2018-valencia-foodstuffs-metals\|Marín et al. 2018]]. *Assessment of metal levels in foodstuffs from the Region of Valencia (Spain)*, Toxicology Reports 5 (2018) 654-670 | 2018 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 22 | [[sources/antoine2017-jamaica-fruits-vegetables-metals\|Antoine et al. 2017]]. *Assessment of the potential health risks associated with the aluminium, arsenic, cadmium and lead content in selected fruits and vegetables grown in Jamaica*, Toxicology Reports 4 (2017) 181-187 | 2017 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 23 | [[sources/unaegbu2016-fruit-heavy-metals-enugu\|Unaegbu et al. 2016]]. *Heavy metal, nutrient and antioxidant status of selected fruit samples sold in Enugu, Nigeria*, International Journal of Food Contamination | 2016 | Peer-reviewed | NG/US/ZA Ni, Cd, Pb occurrence in Ten fruit samples representing apple, pineapple, orange, watermelon, and banana sold in Ogbete market, Enugu, Nigeria; source table... (n=10) |
| 24 | [[sources/garcia2015-mexico-banana-iron-absorption-isotopes\|Garcia et al. 2015]]. *Iron absorption in raw and cooked bananas: a field study using stable isotopes in women*, Food & Nutrition Research 59: 25976 | 2015 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 25 | [[sources/ali2014-bangladesh-foods-molybdenum-lead-xrf\|Ali et al. 2014]]. *Determination of traces of molybdenum and lead in foods by x-ray fluorescence spectrometry*, SpringerPlus 3: 341 | 2014 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 26 | [[sources/basha2014-tummalapalle-mine-vegetables-fruits-metals\|Basha et al. 2014]]. *Trace metals in vegetables and fruits cultivated around the surroundings of Tummalapalle uranium mining site, Andhra Pradesh, India*, Toxicology Reports 1: 505-512 | 2014 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 27 | [[sources/guerra2012-sao-paulo-vegetables-fruits-metals\|Guerra et al. 2012]]. *Heavy metals in vegetables and potential risk for human health*, Scientia Agricola 69(1):54-60 | 2012 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 28 | [[sources/loutfy2012-ismailia-foodstuffs-metals\|Loutfy et al. 2012]]. *Analysis and exposure assessment of some heavy metals in foodstuffs from Ismailia city, Egypt*, Toxicological & Environmental Chemistry | 2012 | Peer-reviewed | EG Cd, Pb, Cr, Zn, Cu occurrence in About 350 locally produced individual food samples purchased in 2007 from four local markets around Ismailia city, Egypt,... (n=117) |
| 29 | [[sources/lee2011-korea-retail-fruits-heavy-metals\|Lee et al. 2011]]. *Monitoring of Heavy Metals in Fruits in Korea*, Korean Journal of Food Science and Technology 43(2): 230-234 (2011) | 2011 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 30 | [[sources/othman2010-riyadh-market-foods-lead\|Al 2010]]. *Lead Contamination in Selected Foods from Riyadh City Market and Estimation of the Daily Intake*, Molecules 2010, 15, 7482-7497 | 2010 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
<!-- END: hmi-source-legend -->

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex).

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| [7f68f8c2c1](https://github.com/paleofoundation/heavymetalindex/commit/7f68f8c2c1) | 2026-08-27 | correction | 4 sources removed; narrative text revised |
| [4aa8d04074](https://github.com/paleofoundation/heavymetalindex/commit/4aa8d04074) | 2026-08-11 | major | 3 sources added; narrative text revised |
| [10bb2e5ecb](https://github.com/paleofoundation/heavymetalindex/commit/10bb2e5ecb) | 2026-08-09 | correction | 5 sources added; contamination-profile values revised; 1 section added |
| [b01ec52c31](https://github.com/paleofoundation/heavymetalindex/commit/b01ec52c31) | 2026-08-04 | major | 2 sources added; 1 section added and 1 removed; narrative text revised |
| [a0eb4e0e29](https://github.com/paleofoundation/heavymetalindex/commit/a0eb4e0e29) | 2026-08-02 | major | 1 section removed; narrative text revised |
<!-- END: hmi-page-history -->
