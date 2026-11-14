---
title: "Onions"
dek: "Bulb vegetables whose edible tissue differs from storage roots. Explore the evidence on measured metals, growing conditions, outer scale removal and dried derivatives."
rail_highlights:
  - label: Exposure
    text: FDA measured cadmium in raw onion composites
    source: sources/fda2022-tds-elements-fy2018-fy2020
    source_label: FDA survey
  - label: Key distinction
    text: FDA onion lead results include detections and non detects
    source: sources/fda2022-tds-elements-fy2018-fy2020
    source_label: FDA survey
type: ingredient
commodity: onions
label: "Onions"
aliases: [onion, garlic, allium-vegetables]
category: vegetable
contamination_profile:
  Pb:
    status: populated
    typical_ppb: [0, 12]
    p95_ppb: 20
    confidence: medium
    n_studies: 4
    last_reviewed: 2026-08-09
  Cd:
    status: populated
    typical_ppb: [2.9, 13.8]
    p95_ppb: 20.6
    confidence: medium
    n_studies: 7
    last_reviewed: 2026-05-16
  iAs:
    status: populated
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-16
  tAs:
    status: populated
    typical_ppb: [0, 8.6]
    p95_ppb: 10.3
    confidence: medium
    n_studies: 4
    last_reviewed: 2026-05-16
  tHg:
    status: populated
    typical_ppb: [0, 1]
    p95_ppb: 2
    confidence: low
    n_studies: 3
    last_reviewed: 2026-08-09
  Ni:
    status: populated
    typical_ppb: [0, 58.6]
    p95_ppb: 85
    confidence: medium
    n_studies: 6
    last_reviewed: 2026-05-16
  Al:
    status: populated
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-16
  Cr:
    status: populated
    typical_ppb: [0, 25]
    p95_ppb: 50
    confidence: low
    n_studies: 3
    last_reviewed: 2026-08-09
  Sn:
    status: populated
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-16
  U:
    status: "populated"
    typical_ppb: [null,null]
    p95_ppb: null
    confidence: "low"
    n_studies: 1
    last_reviewed: "2026-09-10"
    value_kind: "source_non_detect"
    evidence: [{"source_id":"fda2022-tds-elements-fy2018-fy2020","evidence_path":"data/evidence/fda_tds_fy2018_2020_summary_by_food_analyte.csv","row_key":"fda2022-tds-elements-fy2018-fy2020::128::uranium","role":"value","food_id":"128","food_name":"Onion, mature, raw","metal_species":"U","basis":"FDA TDS prepared-food composite in the stated food form; original preparation retained; no basis conversion","geography":"US","year_min":2017,"year_max":2020,"period_scope":"dataset_collection_window","statistic_type":"source_observation","n":27,"non_detect_n":27,"reporting_limit_min_ppb":1,"reporting_limit_max_ppb":1,"min_lower_bound_ppb":0,"max_lower_bound_ppb":0,"censoring":"FDA non-detects are zero-coded; reporting limits are retained separately"}]
    evidence_note: "FDA source observations are non-detects at the reporting limits below. They do not estimate a zero population concentration; other literature remains separate context."
drivers: []
lower_risk_variants: []
higher_risk_variants: []
used_in_products: []
audience: [regulator, educator, consumer, app]
wiki_doi: null
evidence_coverage: partial
hmtc_standard: []
hmtc_standard_source: category-default:4
hmtc_panel: [Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr]
evidence_coverage_missing: [Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr]
updated: 2026-05-16
sources: 51
hero_image: /static/heroes/alliums-garlic-onion.webp
quick_read:
  summary: "Onion measurements include detections and non-detects, while outer scale removal and drying affect how the metal results should be interpreted."
  points:
    - label: Metals of concern
      text: "lead, [[metals/cadmium|cadmium]], nickel, arsenic, total chromium and total mercury are addressed"
    - label: Main drivers
      text: "[[supply-chain/soil-to-plant-transfer|soil uptake]], soil acidity, fertilizer history and deposition on outer scales"
    - label: Practical framing
      text: "remove outer scales to reduce surface [[metals/lead|lead]] and compare dried derivatives on a documented moisture-adjusted basis"
hero_image_alt: "A whole garlic bulb, separated cloves, a brown onion and a cut onion half illustrating onions ingredient context."
---

# Onions

<!-- BEGIN: hmi-opening -->
<div class="hmi-quick-read">
  <div class="hmi-quick-read-label">Quick read</div>
  <p>Onion measurements include detections and non-detects, while outer scale removal and drying affect how the metal results should be interpreted.</p>
  <ul>
    <li><strong>Metals of concern:</strong> lead, <a href="/metals/cadmium">cadmium</a>, nickel, arsenic, total chromium and total mercury are addressed</li>
    <li><strong>Main drivers:</strong> <a href="/supply-chain/soil-to-plant-transfer">soil uptake</a>, soil acidity, fertilizer history and deposition on outer scales</li>
    <li><strong>Practical framing:</strong> remove outer scales to reduce surface <a href="/metals/lead">lead</a> and compare dried derivatives on a documented moisture-adjusted basis</li>
  </ul>
</div>

This page draws on evidence from [[sources/fsa2016-infant-food-formula-metals-survey|UK Food Standards Agency]], [[sources/fda2022-tds-elements-fy2018-fy2020|FDA]], and [[sources/codex-cxs-193-1995|Codex Alimentarius]], together with 10 peer-reviewed studies. The complete citation list is at the bottom of the page.
<!-- END: hmi-opening -->

## Overview

FSA/Fera measured this ingredient or non-infant-specific food composite in Table 6 of the FS102048 survey. Exact concentration values remain in progress until Table 6 is parsed into structured ingredient rows with less-than and semi-quantitative flags preserved. [[sources/fsa2016-infant-food-formula-metals-survey]]

## Why this commodity accumulates heavy metals

Onions (Allium cepa) are bulb vegetables grown underground, but their metal accumulation pattern differs substantially from root vegetables such as carrots and potatoes. Onion bulbs are modified leaf bases rather than storage roots, and they lack some of the active metal-sequestration mechanisms that concentrate Cd and Pb in root tissues of other vegetables. Cadmium uptake in onions follows the general soil-to-plant pathway via root absorption, but the transfer factor from soil to bulb is lower than in dedicated root vegetables; onion bulbs do not appear to be hyperaccumulators of Cd under typical agricultural conditions. Lead accumulates in onion bulb tissue at low concentrations because Pb transfer from soil to above-ground plant parts is inefficient, and the bulb's protected position within the soil and outer scales provides some barrier from surface Pb deposition. Nickel is detectable in onion tissue; the FDA TDS FY2018-FY2020 data [[sources/fda2022-tds-elements-fy2018-fy2020]] show Ni in the 0 to 100 ppb range (max 100 ppb) in raw mature onion (n=27). Sulfur compounds distinctive to Allium vegetables may influence metal speciation and binding in tissue, though specific mechanistic data on this interaction are limited in the current corpus. Total arsenic is detectable at low concentrations (median approximately 4 ppb in FDA TDS data), with inorganic speciation expected to represent a portion of that total; the level is substantially below arsenic concentrations in rice or seafood.

## Heavy metal contamination profile

Per-analyte snapshot derived from the machine-readable `contamination_profile` in the frontmatter above. `data gap` indicates the literature has been reviewed for this commodity-analyte combination and no usable occurrence data was found (a finding, not a placeholder). The Key sources column shows the top 2-3 contributing sources by year and sample size, with numbered wikilink aliases.

| Analyte | Coverage | Typical (ppb) | Confidence | Key sources |
|---------|----------|---------------|------------|-------------|
| Pb | n=4 | 0–12 | medium | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/rempelos2023-vegetable-organic-conventional-metals\|2]], [[sources/fechner2022-bfr-meal-hg-cd-pb-ni-germany\|3]], [[sources/dearing2025-nz-organic-nonorganic-vegetables-cyclone\|4]] |
| Cd | n=7 | 2.9–13.8 | medium | [[sources/rossini-oliva2024-urban-garden-vegetables-spain\|1]], [[sources/adhikari2024-leafy-vegetables-johannesburg\|2]], [[sources/abdolahpour2023-heavy-metals-babol-vegetables\|3]] |
| iAs | data gap | — | — | — |
| tAs | n=4 | 0–8.6 | medium | [[sources/rossini-oliva2024-urban-garden-vegetables-spain\|1]], [[sources/adhikari2024-leafy-vegetables-johannesburg\|2]], [[sources/fda2022-tds-elements-fy2018-fy2020\|3]] |
| tHg | n=3 | 0–1 | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/dearing2025-nz-organic-nonorganic-vegetables-cyclone\|2]], [[sources/wu2024-heavy-metals-cereals-vegetables-legumes-jiaozuo\|3]] |
| Ni | n=6 | 0–58.6 | medium | [[sources/rossini-oliva2024-urban-garden-vegetables-spain\|1]], [[sources/owusuadoma2024-ghana-lettuce-metals\|2]], [[sources/adhikari2024-leafy-vegetables-johannesburg\|3]] |
| Al | data gap | — | — | — |
| Cr | n=3 | 0–25 | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]], [[sources/wu2024-heavy-metals-cereals-vegetables-legumes-jiaozuo\|2]], [[sources/dearing2025-nz-organic-nonorganic-vegetables-cyclone\|3]] |
| Sn | data gap | — | — | — |
| U | n=1 dataset; composites=27 | ND (<1; source reporting limit) | low | [[sources/fda2022-tds-elements-fy2018-fy2020\|1]] |

## Synthesis basis and censoring treatment

The FDA Total Diet Study reported lead below its 4 ppb reporting limit in 26 of 27 raw-onion composites with a single detection at 7.4 ppb, and total mercury and total chromium below their 1 ppb and 50 ppb reporting limits in all 27 composites ([[sources/fda2022-tds-elements-fy2018-fy2020|FDA 2022]]). The former [0,0] lead value was a left-censored non-detect. Cleaner low-limit datasets do detect onion lead: the long-term UK Nafferton field trials reported onion-bulb lead of 13.4 to 14.5 ppb fresh weight ([[sources/rempelos2023-vegetable-organic-conventional-metals|Rempelos et al. 2023]]), and the German BfR MEAL total diet study reported a vegetable-group lead mean near 14 ppb against a 2 ppb quantification limit ([[sources/fechner2022-bfr-meal-hg-cd-pb-ni-germany|Fechner et al. 2022]]). The New Zealand survey found allium lead below the detection limit ([[sources/dearing2025-nz-organic-nonorganic-vegetables-cyclone|Dearing et al. 2025]]).

The synthesized central ranges are lead 0 to 12 ppb, total mercury 0 to 1 ppb, and total chromium 0 to 25 ppb, all fresh weight. Lead is set at medium confidence because four consistent commercial fresh-weight datasets bracket a low but non-zero value. Total mercury is a fully censored bound. Total chromium reflects the sub-limit detections in the Jiaozuo survey ([[sources/wu2024-heavy-metals-cereals-vegetables-legumes-jiaozuo|Wu 2024]]) that the 50 ppb FDA reporting limit cannot resolve. Elevated hotspot values are excluded from the central estimate.

## Routing

This ingredient is listed in the ingredient index.

## Contamination Profile State

Per-analyte state — populated, in progress, or declared data gap — is carried authoritatively in the machine-readable `contamination_profile` frontmatter and the contamination-profile table above. Ingredient-level values belong here; finished-product values belong on the relevant product-category page.

## FDA TDS FY2018-FY2020 Evidence

FDA's FY2018-FY2020 Total Diet Study dataset includes this page's routed matrix as TDS Food 128, "Onion, mature, raw." The normalized row-level data is stored in `data/evidence/fda_tds_fy2018_2020_element_results_samples.csv`, with per-food/per-analyte summaries in `data/evidence/fda_tds_fy2018_2020_summary_by_food_analyte.csv`. Concentrations are retained as FDA reported them, with reporting limits preserved separately; reported zeroes are not rewritten as `<LOD` without a source-specific rule. [[sources/fda2022-tds-elements-fy2018-fy2020]]

<!-- BEGIN: hmi-fda-tds-occurrence -->
## FDA TDS FY2018–FY2020 source observations

FDA measured the prepared foods named below. Each row describes that food and preparation, not every form of this ingredient. Values are µg/kg (ppb) on the FDA sample basis. ND means not detected; it is not a measured zero. Reporting limits can vary between composites. [[sources/fda2022-tds-elements-fy2018-fy2020]]

| FDA food and preparation | Analyte | Composites | Detected | Detected concentrations (ppb) | Reporting limits (ppb) |
| --- | --- | ---: | ---: | --- | --- |
| 128: Onion, mature, raw | tAs | 27 | 17 | 3.2–15 | 3 |
| 128: Onion, mature, raw | Cd | 27 | 27 | 2.3–26 | 1 |
| 128: Onion, mature, raw | Cr | 27 | 0 | ND in all composites | 50 |
| 128: Onion, mature, raw | Pb | 27 | 1 | 7.4 | 4 |
| 128: Onion, mature, raw | tHg | 27 | 0 | ND in all composites | 1 |
| 128: Onion, mature, raw | Ni | 27 | 6 | 52–100 | 40 |
| 128: Onion, mature, raw | U | 27 | 0 | ND in all composites | 1 |
<!-- END: hmi-fda-tds-occurrence -->

The First Hong Kong Total Diet Study metallic contaminants report [[sources/cfs2013-hktds-metallic-contaminants]] tabulates tin in onions. Some tabulated cells are not detected; those non-detects are still a reported tin result for this food and should be read from the original table rather than assumed to be a numeric value.


## Ranges by source, region, and variety

The FDA TDS FY2018-FY2020 dataset [[sources/fda2022-tds-elements-fy2018-fy2020]] for raw mature onion (n=27) shows Cd ranging from 2.3 to 26 ppb and Ni from 0 to 100 ppb, providing a US retail baseline. The [[sources/ametepey2018-ghana-vegetables-heavy-metals]] survey measured Cd, Pb, Cr, and Ni in spring onion from three markets in Tamale, Ghana (n=15 samples), offering a West African occurrence context that may reflect higher soil contamination than managed European or North American growing regions. Geographic variation in Cd is primarily driven by soil Cd levels and pH; regions with history of phosphate fertilizer application on onion-growing soils may show elevated Cd relative to low-contamination baseline soils. Onion variety (yellow, white, red, spring onion, shallot) may show modest differences in metal concentrations, but cross-variety comparison data are not yet available in the current corpus to quantify this dimension.

## Processing effects

Removal of dry outer scales during commercial processing and home preparation eliminates the outer tissue that may carry surface Pb deposition from atmospheric particulates. Cooking onions by boiling, sautéing, or roasting does not materially reduce total Cd or Pb concentrations on a dry weight basis; moisture loss during cooking concentrates analytes per unit of wet weight. Dehydrated or powdered onion (produced by hot-air drying or spray-drying) will show higher ppb values than fresh onion on a wet weight basis in proportion to the degree of moisture removal. Pickling in acidic brine may leach some metals into the brine, but quantitative data on this effect for onions are not available in the current corpus.

## Ingredient-derivative risk

Dehydrated onion flakes, onion powder, and granulated onion are the main derivatives with materially different metal profiles relative to fresh onion, due to moisture removal concentrating all analytes. Onion oil and oleoresin (flavoring extracts) carry negligible metals because the extraction process is selective for volatile and lipophilic compounds rather than metal-containing hydrophilic fractions. These derivatives appear in ingredient lists of many processed foods and seasoning blends; their Cd and Pb concentrations on a wet-weight-equivalent basis should be compared on a moisture-adjusted rather than per-gram basis against regulatory limits for the fresh commodity.

## Mitigation options

### Sourcing levers

Preferring onions from growing regions with documented low soil Cd and appropriate soil pH management (higher pH reduces Cd bioavailability) is the primary upstream control. For dehydrated onion applications, requesting occurrence data from suppliers on a dry-weight basis with moisture content specified enables proper comparison against regulatory limits.

### Agronomic levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

### Processing levers

Removal of outer dry scales before processing eliminates the highest-exposure tissue layer. For dehydrated products, expressing analytical results on a fresh-equivalent basis with moisture content documented prevents overestimation of risk relative to the fresh commodity.

### Formulation levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

### Testing and QC levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

### Packaging and storage levers

_No quantified data on this lever in the current corpus; section will be expanded when relevant evidence is ingested._

## Regulatory limits that apply

European Union Regulation (EU) 2023/915 [[regulations/eu2023-contaminants-maximum-levels]] sets maximum levels of 0.10 mg/kg for Pb and 0.050 mg/kg for Cd in fresh vegetables on a wet weight basis, applicable to onions. The Codex General Standard for Contaminants and Toxins in Food and Feed (CXS 193-1995) [[sources/codex-cxs-193-1995]] sets Cd and Pb maximum levels for vegetables that include onion. No specific iAs or tHg regulatory limit applies to fresh onion under EU or Codex frameworks. See [[regulations/eu2023-contaminants-maximum-levels]] and [[regulations/codex-cadmium-mls]] for applicable regulatory reference pages.

<!-- BEGIN: hmi-profile-evidence-correction -->
## Interpretation of source evidence

Source observations and population estimates are different. A non-detect supplies a reporting-limit bound for the tested composites. It does not show that this ingredient contains zero metal. Where a previous profile lacked matching source, species or basis support, its generic concentration has been withdrawn; the available source evidence is kept below.

**U.** FDA source observations are non-detects at the reporting limits below. They do not estimate a zero population concentration; other literature remains separate context.
<!-- END: hmi-profile-evidence-correction -->

<!-- BEGIN: hmi-page-references -->
## References

Works cited in this page's text, in first-appearance order. See [Sources](#sources) for this page's source inventory. Each title links to its source record.

1. [[sources/fsa2016-infant-food-formula-metals-survey|Survey of metals in commercial infant foods, infant formula and non-infant specific foods]]<span class="hmi-ref-meta">Food Standards Agency / Fera Science Ltd · UK Food Standards Agency report FS102048 · 2016 · [www.food.gov.uk](https://www.food.gov.uk/research/chemical-hazards-in-food-and-feed/infant-metals-survey)</span><span class="hmi-ref-tag">Government</span>
2. [[sources/fda2022-tds-elements-fy2018-fy2020|FY2018-FY2020 TDS Elements Analytical Results]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA Total Diet Study · 2022 · [www.fda.gov](https://www.fda.gov/food/fda-total-diet-study-tds/fda-total-diet-study-tds-results)</span><span class="hmi-ref-tag">Dataset</span>
3. [[sources/rempelos2023-vegetable-organic-conventional-metals|Effect of Climatic Conditions, and Agronomic Practices Used in Organic and Conventional Crop Production on Yield and Nutritional Composition Parameters in Potato, Cabbage, Lettuce and Onion; Results from the Long-Term NFSC-Trials]]<span class="hmi-ref-meta">Leonidas Rempelos, Marcin Baranski, Enas Khalid Sufar, Jenny Gilroy, Peter Shotton, Halima Leifert, et al. · Agronomy · 2023 · [doi.org/10.3390/agronomy13051225](https://doi.org/10.3390/agronomy13051225)</span><span class="hmi-ref-tag">Peer-reviewed</span>
4. [[sources/fechner2022-bfr-meal-hg-cd-pb-ni-germany|Results of the BfR MEAL Study: In Germany, mercury is mostly contained in fish and seafood while cadmium, lead, and nickel are present in a broad spectrum of foods]]<span class="hmi-ref-meta">Fechner C, Hackethal C, Höpfner T, Dietrich J, Bloch D, Lindtner O, et al. · Food Chemistry: X · 2022 · [doi.org/10.1016/j.fochx.2022.100326](https://doi.org/10.1016/j.fochx.2022.100326)</span><span class="hmi-ref-tag">Peer-reviewed</span>
5. [[sources/dearing2025-nz-organic-nonorganic-vegetables-cyclone|Assessment of Heavy Metals in Organic and Non-Organic Vegetables Post Severe Tropical Cyclone Gabrielle: A cross-sectional comparative analysis]]<span class="hmi-ref-meta">Dearing C, Ye Z, and Robertshaw G · F1000Research · 2025 · [doi.org/10.12688/f1000research.175538.1](https://doi.org/10.12688/f1000research.175538.1)</span><span class="hmi-ref-tag">Peer-reviewed</span>
6. [[sources/wu2024-heavy-metals-cereals-vegetables-legumes-jiaozuo|Contamination of Heavy Metal(Loid)S in Cereals, Vegetables, and Legumes Purchased from Local Markets of Jiaozuo, China and The Associated Health Risk Assessment]]<span class="hmi-ref-meta">Wu Z · International Journal of Natural Resources and Environmental Studies, 2(1): 180-200 · 2024 · [doi.org/10.62051/10.62051/ijnres.v2n1.21](https://doi.org/10.62051/10.62051/ijnres.v2n1.21)</span><span class="hmi-ref-tag">Peer-reviewed</span>
7. [[sources/ametepey2018-ghana-vegetables-heavy-metals|Determination of heavy metals in selected vegetables from markets in Tamale Metropolis, Ghana]]<span class="hmi-ref-meta">Ametepey ST, Cobbina SJ, Akpabey FJ, Duwiejua AB, and Atule AA · International Journal of Food Contamination · 2018 · [doi.org/10.1186/s40550-018-0067-0](https://doi.org/10.1186/s40550-018-0067-0)</span><span class="hmi-ref-tag">Peer-reviewed</span>
8. [[sources/codex-cxs-193-1995|General Standard for Contaminants and Toxins in Food and Feed (CXS 193-1995)]]<span class="hmi-ref-meta">Codex Alimentarius Commission · Codex Alimentarius (Joint FAO/WHO Food Standards Programme) · 1995 · [www.fao.org](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https://workspace.fao.org/sites/codex/Standards/CXS+193-1995/CXS_193e.pdf)</span><span class="hmi-ref-tag">Government</span>
9. [[sources/gergen2012-banat-mining-vegetable-pca|Application of principal component analysis in the pollution assessment with heavy metals of vegetable food chain in the old mining areas]]<span class="hmi-ref-meta">Iosif Gergen and Monica Harmanescu · Chemistry Central Journal6:156 · 2012 · [doi.org/10.1186/1752-153x-6-156](https://doi.org/10.1186/1752-153x-6-156)</span><span class="hmi-ref-tag">Peer-reviewed</span>
<!-- END: hmi-page-references -->

<!-- BEGIN: hmi-source-legend -->
## Sources

<p class="hmi-table-note">Source records associated with this topic. Inclusion does not establish that every finding applies to this product or ingredient. References above identify works cited in the text.</p>

| # | Citation | Year | Type | Used on this page for |
| --- | --- | ---: | --- | --- |
| 1 | [[sources/lucic2026-serbia-root-tuber-bulb-vegetables-icpms\|Lučić et al. 2026]]. *ICP-MS Profiling and Probabilistic Dietary Risk Assessment of Potentially Toxic Elements in Root, Tuber, and Bulb Vegetables*, Journal of Xenobiotics 16: 209 | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 2 | [[sources/rantasa2026-slovenia-vegetables-ice-cream-wine-metals\|Rantaša et al. 2026]]. *ICP-MS-based determination of heavy metals and associated health risks in vegetables, ice creams, and wines in Slovenia*, International Journal of Environmental Analytical Chemistry 2026, 106(5), 1095-1114 | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 3 | [[sources/silva2026-sri-lanka-vegetables-bioaccumulation-soil\|Silva et al. 2026]]. *Bio-accumulation of Potentially Toxic Trace Elements in Vegetables in Sri Lanka*, Tropical Agricultural Research (2026) 37(2):128-150 | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 4 | [[sources/altikulac2025-kastamonu-vegetables-toxic-elements\|Altıkulaç et al. 2025]]. *Evaluation of Health Risks Associated with Potential Toxic Elements in Selected Vegetables Consumed in the Western Black Sea Region of Turkey*, ACS Omega 2025, 10, 8843-8858 | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 5 | [[sources/emmanuel2025-kano-urban-vegetables-metals\|Emmanuel 2025]]. *Assessment of Heavy Metal Contamination and Health Risks from Urban-Grown Vegetables in Kano State, Nigeria*, ChemClass Journal | 2025 | Peer-reviewed | NG Cd, Ni, Pb, Mn, Cr occurrence in Vegetable and soil samples from urban agriculture sites in Wudil, Nomans-Land, and Sharada, Kano State, Nigeria, collected January-March... (n=64) |
| 6 | [[sources/naghibi2025-babol-leafy-bulb-vegetables-lead-cadmium\|Falahati et al. 2025]]. *Health risk assessment of Pb, Cd, and Zn in leafy and bulb vegetables from northern Iran using Monte Carlo simulation*, Environmental Research Communications 7 (2025) 065030 | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 7 | [[sources/rani2025-haryana-industrial-vegetables-metals\|Rani et al. 2025]]. *Assessment of Heavy Metal Contamination in Vegetables from Industrial Areas of Haryana*, Current World Environment 2025, 20 (2): 620-634 | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 8 | [[sources/shuaibu2025-kaura-namoda-seasonal-produce-metals\|Shuaibu et al. 2025]]. *Seasonal Monitoring of Heavy Metals Contamination of Selected Fruits and Vegetables from Kaura Namoda, Central Market, Zamfara, Nigeria*, Asian Journal of Science and Applied Technology 14(2):23-28 | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 9 | [[sources/silva2025-sri-lanka-vegetables-trace-elements-intake\|Silva et al. 2025]]. *Accumulation of potentially toxic trace elements in vegetables collected from selected vegetable-based cropping systems in Sri Lanka, and estimation of their dietary intakes*, Journal of Dry Zone Agriculture 2025, 11(1):1-16 | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 10 | [[sources/adhikari2024-leafy-vegetables-johannesburg\|Adhikari et al. 2024]]. *Concentrations and health risks of selected elements in leafy vegetables: a comparison between roadside open-air markets and large stores in Johannesburg, South Africa* | 2024 | Peer-reviewed | ZA Al, As, Cd, Co, Cr, Cu, Hg, Ni, Pb, Zn occurrence in Composite leafy vegetable samples from roadside open-air markets (unwashed and washed) and large stores (supermarkets, vegetable markets), Johannesburg,... (n=20) |
| 11 | [[sources/ewubare2024-academic-review-heavy-metals-environment\|Ewubare et al. 2024]]. *An Academic Review on Heavy Metals in the Environment: Effects on Soil, Plants Human Health, and Possible Solutions*, American Journal of Environmental Economics 3(1) 70-81 | 2024 | Review | NG Pb, Cd, tHg, MeHg, Cr, Cr-VI, tAs, Ni, Cu, Zn, Mn, Co, Sb, Tl, Mo occurrence in Narrative review article; no primary samples. Synthesizes literature retrieved from Google Scholar, Frontier in Microbiology, AJOL, Scopus, Web... |
| 12 | [[sources/iessa2024-sebha-market-vegetables-metals\|Iessa et al. 2024]]. *Assessment of the Concentrations of some Heavy Metals in some Vegetables Traded in the Local Market in Sebha City - Libya*, JATAED: Journal of Appropriate Technology for Agriculture, Environment, and Development, Volume 1, Number 2 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 13 | [[sources/malone2024-community-garden-soils-us\|Malone et al. 2024]]. *Trace Metal Contamination in Community Garden Soils across the United States*, Sustainability | 2024 | Review | US Pb, tAs, Cd, Zn occurrence in Integrative literature review of 52 peer-reviewed articles on trace metal (Pb, As, Cd, Zn) contamination in US urban... |
| 14 | [[sources/owusuadoma2024-ghana-lettuce-metals\|Owusu et al. 2024]]. *Assessment of Heavy Metal Contamination in Lettuce and Spring Onion Cultivated at Anthropogenic Activity Sites in the Kumasi Metropolis, Ghana*, Environmental Health Insights | 2024 | Peer-reviewed | GH Pb, Cr, Ni, Cu, Zn, Fe occurrence in Lettuce and spring onion from 6 anthropogenic activity sites in Kumasi Metropolis, Ghana (BSGS = Buokrom Second Grade... (n=90) |
| 15 | [[sources/rossini-oliva2024-urban-garden-vegetables-spain\|Rossini-Oliva et al. 2024]]. *Is it healthy urban agriculture? Human exposure to potentially toxic elements in urban gardens from Andalusia, Spain*, Environmental Science and Pollution Research | 2024 | Peer-reviewed | ES As, Cd, Pb, Ni, Cr, Cu, Co, Ba, B, Mo, Zn occurrence in Edible vegetables and topsoils from urban gardens in Seville, Cordoba, Huelva, and Riotinto mining area, Andalusia, Spain; 2021–2023 (n=282) |
| 16 | [[sources/abdolahpour2023-heavy-metals-babol-vegetables\|Abdolahpour et al. 2023]]. *The health risk assessment of heavy metals in vegetables grown in Babol city, Iran*, International Archives of Health Sciences | 2023 | Peer-reviewed | IR Pb, Cd occurrence in Eight vegetable types (parsley, spinach, basil, tomatoes, cucumbers, potatoes, onions, beans) from Babol, Mazandaran Province, northern Iran; 4... (n=32) |
| 17 | [[sources/bambara2023-loumbila-vegetables-heavy-metals\|Luc et al. 2023]]. *Evaluation of the Metallic Contamination of Market Garden Products around the Loumbila Dam*, Open Journal of Applied Sciences | 2023 | Peer-reviewed | BF Cu, Ni, Zn, Cr, Pb occurrence in Market-garden vegetables around Loumbila Dam, Burkina Faso |
| 18 | [[sources/rempelos2023-vegetable-organic-conventional-metals\|Rempelos et al. 2023]]. *Effect of Climatic Conditions, and Agronomic Practices Used in Organic and Conventional Crop Production on Yield and Nutritional Composition Parameters in Potato, Cabbage, Lettuce and Onion; Results from the Long-Term NFSC-Trials*, Agronomy | 2023 | Peer-reviewed | GB Cd, Ni, Pb occurrence in Long-term Nafferton Factorial Systems Comparison field trials in Northumberland, UK; toxic-metal main-effect means for harvested potato tubers, cabbage... |
| 19 | [[sources/sun2023-pb-leek-speciation-xanes\|Sun et al. 2023]]. *Pb speciation and elemental distribution in leeks by micro X-ray fluorescence and X-ray absorption near-edge structure*, Journal of Synchrotron Radiation | 2023 | Peer-reviewed | CN Pb occurrence in Leeks (Allium tenuissimum L.) collected from a vegetable garden near the Qixiashan Pb-Zn mine, Nanjing, Jiangsu Province, China;... |
| 20 | [[sources/todorovska2023-macedonia-vegetables-canned-metals\|Todorovska 2023]]. *DETERMINATION OF Cd, Pb, As, Zn, Cu IN VEGETABLES AND VEGETABLE PRODUCTS AND HERBS*, Journal of Agricultural, Food and Environmental Sciences 77(2):33-38 (2023) | 2023 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 21 | [[sources/bora2022-heavy-metals-fruits-vegetables-romania-vinegar-washing\|Bora et al. 2022]]. *Quantification and Reduction in Heavy Metal Residues in Some Fruits and Vegetables: A Case Study Galați County, Romania*, Horticulturae | 2022 | Peer-reviewed | RO/EU tAs, Cd, Pb, Zn occurrence in 80 fruit and vegetable samples from Galați County, Romania (45 from vegetable/fruit market, 35 from amateur farmers), collected... (n=80) |
| 22 | [[sources/diyarov2022-food-processing-heavy-metals\|Diyarov et al. 2022]]. *The effect of food processing on the content of heavy metals in vegetables*, Chemical Bulletin of Kazakh National University | 2022 | Peer-reviewed | KZ Zn, Pb, Mn, Cd, Cu occurrence in Carrot, potato, and onion samples subjected to different food-processing treatments |
| 23 | [[sources/fda2022-tds-elements-fy2018-fy2020\|FDA 2022]]. *FY2018-FY2020 TDS Elements Analytical Results*, FDA Total Diet Study | 2022 | Government dataset | Primary occurrence data for Pb, Cd, Ni, Cr, U, tAs, and tHg in raw onion (TDS food item; n varies by analyte) |
| 24 | [[sources/grandez2022-chachapoyas-market-vegetables-metals\|Grández et al. 2022]]. *Evaluation of Heavy Metals in Vegetables from Two Origins Marketed in Northern Peru*, Nature Environment and Pollution Technology 21(5 Suppl):2269-2274 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 25 | [[sources/gupta2022-jhansi-highway-field-vegetables-metals\|Gupta et al. 2022]]. *Investigation of Heavy Metal Accumulation in Vegetables and Health Risk to Humans From Their Consumption*, Frontiers in Environmental Science 10:791052 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 26 | [[sources/onakpa2022-gwagwalada-market-vegetables-metals\|Onakpa et al. 2022]]. *A Health Risk Assessment of Heavy Metal Levels in Some Vegetables sold in Gwagwalada Central Market, Abuja, Nigeria*, Journal of Veterinary and Biomedical Sciences 4(2):36-47 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 27 | [[sources/sharma2022-bareilly-india-market-fruits-vegetables-metals\|Sharma et al. 2022]]. *Assessment of Heavy Metals in Fruits and Vegetables Collected from Bareilly Local Market, Uttar Pradesh State, India*, International Journal for Research in Applied Science & Engineering Technology 10(II):501-507 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 28 | [[sources/sultana2021-dhaka-stem-vegetables-metals\|Sultana et al. 2021]]. *Heavy metal concentration in commonly sold stem vegetables in Dhaka city market and probable health risk*, Dhaka University Journal of Biological Sciences 2021, 30(2): 221-232 | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 29 | [[sources/wadood2021-multan-rawalpindi-vegetables-heavy-metals\|Wadood et al. 2021]]. *Estimation of Heavy Metals and Associated Health Risk in Selected Vegetables Grown in Peri-Urban Areas of Multan and Rawalpindi, Pakistan*, Pakistan Journal of Scientific and Industrial Research Series B: Biological Sciences 64B(1): 55-63 (2021) | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 30 | [[sources/affum2020-sekondi-takoradi-urban-farm-vegetables-metals\|Affum et al. 2020]]. *Quality assessment and potential health risk of heavy metals in leafy and non-leafy vegetables irrigated with groundwater and municipal-waste-dominated stream in the Western Region, Ghana*, Heliyon 6 (2020) e05829 | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 31 | [[sources/assaad2020-lebanon-tabbouli-vegetables-metals\|Assaad et al. 2020]]. *Heavy Metals Accumulation in the Edible Vegetables of Lebanese Tabbouli Salad*, Journal of Agricultural Science 12(7):155-162 | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 32 | [[sources/heshmati2020-iran-vegetables-cereals-pb-cd\|Heshmati et al. 2020]]. *Concentration and Risk Assessment of Potentially Toxic Elements, Lead and Cadmium, in Vegetables and Cereals Consumed in Western Iran*, Journal of Food Protection 83(1):101-107 | 2020 | Peer-reviewed | IR/EU Pb, Cd occurrence in Four hundred composite food samples — 50 each of eight commodities (potato Solanum tuberosum, onion Allium cepa, tomato... (n=400) |
| 33 | [[sources/ametepey2018-ghana-vegetables-heavy-metals\|Ametepey et al. 2018]]. *Determination of heavy metals in selected vegetables from markets in Tamale Metropolis, Ghana*, International Journal of Food Contamination | 2018 | Peer-reviewed | Measured Cd, Pb, Cr, and Ni in spring onion from three markets in Tamale, Ghana (n=15 onion samples); West African occurrence context |
| 34 | [[sources/hassoon2018-baghdad-imported-local-vegetables-xrf\|Hassoon 2018]]. *HEAVY METALS CONTAMINATIONASSESSMENT FOR SOME IMPORTED AND LOCAL VEGETABLES*, Iraqi Journal of Agricultural Sciences 49(5):794-802 | 2018 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 35 | [[sources/marin2018-valencia-foodstuffs-metals\|Marín et al. 2018]]. *Assessment of metal levels in foodstuffs from the Region of Valencia (Spain)*, Toxicology Reports 5 (2018) 654-670 | 2018 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 36 | [[sources/stancic2016-varazdin-market-vegetables-metals\|Stančić et al. 2016]]. *Detection of heavy metals in common vegetables at Varaždin City Market, Croatia*, Arhiv za higijenu rada i toksikologiju (Archives of Industrial Hygiene and Toxicology) 2016;67:340-350 | 2016 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 37 | [[sources/moradi2015-iran-isfahan-soil-crops-metals\|Moradi et al. 2015]]. *A Human Health Risk Assessment of Soil and Crops Contaminated by Heavy Metals in Industrial Regions, Central Iran*, Human and Ecological Risk Assessment: An International Journal (accepted manuscript, 29 Sep 2015) | 2015 | Peer-reviewed | IR/EU/US Cd, Pb, Ni, Fe occurrence in Twenty-seven edible-crop samples and 27 paired topsoil (0–20 cm) samples drawn from three regions of Isfahan province, central... (n=27) |
| 38 | [[sources/norton2015-britain-vegetables-fruit-cadmium-lead\|Norton et al. 2015]]. *Cadmium and lead in vegetable and fruit produce selected from specific regional areas of the UK*, The Science of the Total Environment 533, 520-527 (2015); accepted author manuscript | 2015 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 39 | [[sources/salehipour2015-iran-isfahan-cereals-vegetables-metals\|Salehipour et al. 2015]]. *Health Risks from Heavy Metals via Consumption of Cereals and Vegetables in Isfahan Province, Iran*, Human and Ecological Risk Assessment: An International Journal | 2015 | Peer-reviewed | IR Pb, tAs, Ni, Zn, Cu occurrence in Seventy edible-part samples of nine commodities — onion (Allium cepa), leek (Allium pp.; species not stated by authors),... (n=70) |
| 40 | [[sources/naser2014-gazipur-onion-garlic-chilli-metals\|Naser et al. 2014]]. *Lead, Cadmium and Nickel Accumulation in Some Common Spices Grown in Industrial Areas of Bangladesh*, The Agriculturists 2014, 12(1): 122-130 | 2014 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 41 | [[sources/stasinos2014-heavy-metals-tubers-review\|Stasinos et al. 2014]]. *The Bioaccumulation and Physiological Effects of Heavy Metals in Carrots, Onions, and Potatoes and Dietary Implications for Cr and Ni: A Review*, Journal of Food Science | 2014 | Review | GR/LV/US Pb, Cd, tAs, Cr, Ni, Al occurrence in Review of global studies on carrots, onions, and potatoes from polluted irrigation water contexts |
| 42 | [[sources/gergen2012-banat-mining-vegetable-pca\|Gergen et al. 2012]]. *Application of principal component analysis in the pollution assessment with heavy metals of vegetable food chain in the old mining areas*, Chemistry Central Journal6:156 | 2012 | Peer-reviewed | RO Fe, Mn, Zn, Cu, Ni, Cd, Pb occurrence in Three Banat areas: Ruschita,MoldovaNoua and Borlova reference;27soil composites from10grabs each;27vegetable/tissue-region summaries reused from Harmanescu2011. |
| 43 | [[sources/guerra2012-sao-paulo-vegetables-fruits-metals\|Guerra et al. 2012]]. *Heavy metals in vegetables and potential risk for human health*, Scientia Agricola 69(1):54-60 | 2012 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 44 | [[sources/loutfy2012-ismailia-foodstuffs-metals\|Loutfy et al. 2012]]. *Analysis and exposure assessment of some heavy metals in foodstuffs from Ismailia city, Egypt*, Toxicological & Environmental Chemistry | 2012 | Peer-reviewed | EG Cd, Pb, Cr, Zn, Cu occurrence in About 350 locally produced individual food samples purchased in 2007 from four local markets around Ismailia city, Egypt,... (n=117) |
| 45 | [[sources/harmanescu2011-banat-mining-vegetables-metals\|Harmanescu et al. 2011]]. *Heavy metals health risk assessment for population via consumption of vegetables grown in old mining area; a case study: Banat County, Romania*, Chemistry Central Journal 2011, 5:64 | 2011 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 46 | [[sources/vincevica-gaile2011-latvia-onion-carrot-elements\|Vincevica-Gaile et al. 2011]]. *Trace and Major Elements in Food Articles in Latvia: Root Vegetables*, Scientific Journal of Riga Technical University, Environmental and Climate Technologies, Volume 7, 2011, pp. 119-124 | 2011 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 47 | [[sources/abbas2010-sindh-vegetables-toxic-metals\|Abbas et al. 2010]]. *Monitoring of toxic metals (cadmium, lead, arsenic and mercury) in vegetables of Sindh, Pakistan*, Kathmandu University Journal of Science, Engineering and Technology 6 (II): 60-65 | 2010 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 48 | [[sources/othman2010-riyadh-market-foods-lead\|Al 2010]]. *Lead Contamination in Selected Foods from Riyadh City Market and Estimation of the Daily Intake*, Molecules 2010, 15, 7482-7497 | 2010 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 49 | [[sources/ishikawa2009-japan-soil-to-crop-strontium-transfer\|Ishikawa et al. 2009]]. *A Statistical Approach to Estimating Soil-to-Plant Transfer Factor of Strontium in Agricultural Fields*, Transactions of the Atomic Energy Society of Japan 8(4): 313-319 | 2009 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
<!-- END: hmi-source-legend -->

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex).

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| [5552206e60](https://github.com/paleofoundation/heavymetalindex/commit/5552206e60) | 2026-09-10 | major | Contamination-profile values revised; 2 sections added and 1 removed; narrative text revised |
| [7f68f8c2c1](https://github.com/paleofoundation/heavymetalindex/commit/7f68f8c2c1) | 2026-08-27 | correction | 5 sources removed; narrative text revised |
| [4aa8d04074](https://github.com/paleofoundation/heavymetalindex/commit/4aa8d04074) | 2026-08-11 | major | 4 sources added; narrative text revised |
| [0a907f56a4](https://github.com/paleofoundation/heavymetalindex/commit/0a907f56a4) | 2026-08-09 | correction | Narrative text revised |
| [942bc6b1bb](https://github.com/paleofoundation/heavymetalindex/commit/942bc6b1bb) | 2026-08-09 | correction | 5 sources added; contamination-profile values revised; 1 section added |
<!-- END: hmi-page-history -->

## Additional geographic and remediation evidence

**[[sources/gergen2012-banat-mining-vegetable-pca|Iosif Gergen, 2012]].** Gergen and Harmanescu analyze metal contamination patterns across two historic Romanian mining areas and a reference area. Their PCA study reproduces vegetable concentrations and male hazard quotients from the earlier Harmanescu 2011 study; these remain linked secondary observations rather than additional independent samples. Supports legacy mining and tissue/region differences. Parsley root and leaf remain distinct, as do carrot root and leaf. The fresh-matter food table is retained with cohort linkage so that a reanalysis cannot inflate the evidence pool. Source THQ rankings are model results, not clinical outcomes.
