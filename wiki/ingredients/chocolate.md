---
title: Chocolate
dek: "This cocoa based confection is covered through measured metals, cocoa content, ingredient origins and processing. Explore the evidence on cadmium, lead, nickel and regulatory limits."
rail_highlights:
  - label: Exposure
    text: Dark chocolate had more cadmium than milk chocolate
    source: sources/abt2018-cadmium-lead-cocoa-chocolate-us-market
    source_label: FDA study
  - label: Limits
    text: Codex cadmium limits vary with chocolate cocoa solids
    source: sources/codex-cxs-193-1995
    source_label: Codex standard
  - label: Key distinction
    text: Chocolate lead concentrations correlate with cocoa solids
    source: sources/abt2018-cadmium-lead-cocoa-chocolate-us-market
    source_label: FDA study
type: ingredient
commodity: chocolate
aliases: [dark chocolate, milk chocolate, chocolate liquor, chocolate bar, chocolate confection, couverture]
category: processed-confectionery
contamination_profile:
  Pb:
    status: populated
    typical_ppb: [10, 100]
    p95_ppb: 380
    confidence: medium
    n_studies: 6
    last_reviewed: 2026-05-16
  Cd:
    status: populated
    typical_ppb: [60, 500]
    p95_ppb: 2200
    confidence: high
    n_studies: 15
    last_reviewed: 2026-05-16
  iAs:
    status: populated
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-12
  tHg:
    status: populated
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-12
  Ni:
    status: populated
    typical_ppb: [700, 1900]
    p95_ppb: null
    confidence: low
    n_studies: 2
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
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-16
  Sn:
    status: populated
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-12
  tAs:
    status: populated
    typical_ppb: [30, 150]
    p95_ppb: 200
    confidence: medium
    n_studies: 4
    last_reviewed: 2026-05-16
  U:
    status: populated
    typical_ppb: [null, null]
    p95_ppb: null
    confidence: null
    n_studies: 0
    last_reviewed: 2026-05-12
drivers: [cocoa-solid-fraction, cocoa-origin, formulation]
lower_risk_variants: ["[[ingredients/milk-chocolate]]", "[[ingredients/white-chocolate]]"]
higher_risk_variants: ["[[ingredients/high-cocoa-dark-chocolate]]", "[[ingredients/baking-chocolate]]", "[[ingredients/cocoa-powder-heavy-confections]]"]
used_in_products: ["[[products/chocolate-bars]]", "[[products/chocolate-confections]]", "[[products/baked-goods]]", "[[products/ice-cream]]", "[[products/chocolate-beverages]]", "[[products/nutritional-supplements]]", "[[products/chocolate-coated-snacks]]"]
audience: [regulator, educator, consumer, app]
sources: 61
wiki_doi: null
evidence_coverage: partial
hmtc_standard: [chocolate]
hmtc_standard_source: exact-slug
hmtc_panel: [Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr]
evidence_coverage_missing: [Pb, tAs, Cd, tHg, Ni, Sn, Al, Cr]
updated: 2026-10-14
hero_image: /static/heroes/cadmium-cocoa-grains-crops.webp
quick_read:
  summary: "Chocolate cadmium depends on cocoa origin and cocoa-solid content, with dark chocolate generally carrying more than milk chocolate."
  points:
    - label: Metals of concern
      text: "[[metals/cadmium|Cadmium]] and lead are measured; nickel, aluminum and total chromium are also discussed."
    - label: Main drivers
      text: "cocoa solids carry soil-derived [[metals/cadmium|cadmium]] and handling-related lead; cocoa percentage changes their contribution to the finished product."
    - label: Practical framing
      text: "compare like cocoa-solid fractions and serving sizes; formulation matters more for [[metals/cadmium|cadmium]] than conching or tempering."
hero_image_alt: "Cocoa, wheat and spinach beside soil illustrating chocolate ingredient context."
---

# Chocolate

<!-- BEGIN: hmi-opening -->
<div class="hmi-quick-read">
  <div class="hmi-quick-read-label">Quick read</div>
  <p>Chocolate cadmium depends on cocoa origin and cocoa-solid content, with dark chocolate generally carrying more than milk chocolate.</p>
  <ul>
    <li><strong>Metals of concern:</strong> <a href="/metals/cadmium">Cadmium</a> and lead are measured; nickel, aluminum and total chromium are also discussed.</li>
    <li><strong>Main drivers:</strong> cocoa solids carry soil-derived <a href="/metals/cadmium">cadmium</a> and handling-related lead; cocoa percentage changes their contribution to the finished product.</li>
    <li><strong>Practical framing:</strong> compare like cocoa-solid fractions and serving sizes; formulation matters more for <a href="/metals/cadmium">cadmium</a> than conching or tempering.</li>
  </ul>
</div>

This page draws on evidence from [[sources/efsa-nickel-contam-2020|EFSA]] and [[sources/codex-cxs-193-1995|Codex Alimentarius]], together with 10 peer-reviewed studies. The complete citation list is at the bottom of the page.
<!-- END: hmi-opening -->

## Overview

Chocolate is a processed derivative of [[ingredients/cocoa]] and inherits cadmium from its cocoa-solid fraction; cadmium content scales approximately with cocoa-solid percentage and with cocoa origin.

## Heavy metal contamination profile

Per-analyte snapshot derived from the machine-readable `contamination_profile` in the frontmatter above. `data gap` indicates the literature has been reviewed for this commodity-analyte combination and no usable occurrence data was found (a finding, not a placeholder). The Key sources column shows the top 2-3 contributing sources by year and sample size, with numbered wikilink aliases.

| Analyte | Coverage | Typical (ppb) | Confidence | Key sources |
|---------|----------|---------------|------------|-------------|
| Pb | n=6 | 10–100 | medium | [[sources/hands2024-multiyear-dark-chocolate-cocoa-usa\|1]], [[sources/hands2024-multiyear-dark-chocolate-cocoa-usa\|2]], [[sources/abt2020-perspective-cadmium-lead-cocoa-chocolate\|3]] |
| Cd | n=15 | 60–500 | high | [[sources/hands2024-multiyear-dark-chocolate-cocoa-usa\|1]], [[sources/hands2024-multiyear-dark-chocolate-cocoa-usa\|2]], [[sources/bravo2024-cadmium-cacao-arauca\|3]] |
| iAs | data gap | — | — | — |
| tAs | n=4 | 30–150 | medium | [[sources/hands2024-multiyear-dark-chocolate-cocoa-usa\|1]], [[sources/hands2024-multiyear-dark-chocolate-cocoa-usa\|2]], [[sources/chekri2019-french-infant-toddler-tds-trace-elements\|3]] |
| tHg | data gap | — | — | — |
| Ni | n=2 | 700–1900 | low | [[sources/chekri2019-french-infant-toddler-tds-trace-elements\|1]], [[sources/flyvholm1984-nickel-content-food-dietary-intake\|2]] |
| Al | data gap | — | — | — |
| Cr | data gap | — | — | — |
| Sn | data gap | — | — | — |
| U | data gap | — | — | — |

## Why this commodity accumulates cadmium

Chocolate carries cadmium primarily through its cocoa solids, which concentrate cadmium from the cocoa beans during processing (see [[ingredients/cocoa]] for the upstream story). Cocoa butter, the other principal cocoa-derived ingredient in chocolate, carries relatively little cadmium. As a consequence, dark chocolate (higher cocoa-solid percentage) carries more cadmium per serving than milk chocolate (lower cocoa-solid percentage, higher milk and sugar fractions), and baking or confectionery chocolate made from cocoa powder can be particularly cadmium-heavy. White chocolate, which contains cocoa butter but not cocoa solids, carries minimal cadmium from the cocoa pathway.

## Ranges by source, region, and variety

EFSA 2009 Table 1 of approximately 140,000 European samples reported a mean cadmium concentration in chocolate of 0.090 mg/kg, which is one-half the mean reported for cocoa (0.178 mg/kg), consistent with the dilution from milk, sugar, and cocoa butter in typical chocolate formulations. Dark-chocolate-specific values are higher; brand and origin variation is substantial and is the subject of Consumer Reports and HBBF published testing that is outside this wiki's brand-level firewall scope. The Belgian FASFC Scientific Committee Advice 21-2020 ([[sources/favv2020-scicom-advies-21-metals|44]]) reports a significant increasing trend in cadmium in chocolate products between 2010 and 2018 based on FASFC control results, and recommends targeting chocolate products with high cocoa content for sampling because of their higher cadmium probability. The EU maximum levels for cadmium in chocolate cited in that advice are set by Regulation (EC) No. 1881/2006 and its amendments, now consolidated in [[regulations/eu-2023-915-cadmium]].

A survey measured 72 US dark chocolate and cocoa products as sold and reported lead at a mean of 0.062 mcg/g (62 µg/kg) and a median of 0.05 mcg/g (50 µg/kg), with a range of 0.009 to 0.269 mcg/g, and cadmium at a mean of 0.396 mcg/g (396 µg/kg) and a median of 0.239 mcg/g (239 µg/kg), with a range of 0.016 to 2.2 mcg/g ([[sources/hands2024-multiyear-dark-chocolate-cocoa-usa|11]]). The 2009-2010 Canadian Children's Food Project ([[sources/cfia2009-2010-childrens-food-project|43]]) tested 26 confectionery samples, of which 18 were chocolate items. For the confectionery product type, cadmium was detected in 19 of 26 samples at 0.006 to 0.435 ppm (mean 0.074 ppm); nickel in 22 of 26 at 0.018 to 5.805 ppm (mean 1.671 ppm); lead in 21 of 26 at 0.003 to 0.074 ppm (mean 0.024 ppm); total arsenic in 25 of 26 at 0.005 to 0.316 ppm (mean 0.058 ppm); aluminum in 23 of 26 at 0.234 to 71.690 ppm (mean 13.942 ppm); chromium in 24 of 26 at 0.010 to 1.212 ppm (mean 0.267 ppm); tin in 6 of 26 at 0.022 to 0.182 ppm (mean 0.094 ppm); mercury was not detected. These are confectionery-composite values; the chocolate subset (n=18) is not separately tabulated in the published report. The compliance rate against applicable Canadian metal tolerances was 100 percent across all 821 CFP samples. An FDA convenience sample of 144 US retail products from 67 manufacturers reported a dark chocolate mean of 0.27 ± 0.25 mg/kg cadmium (270 ± 250 µg/kg) and 0.03 ± 0.02 mg/kg lead (30 ± 20 µg/kg), and a milk chocolate mean of 0.06 ± 0.07 mg/kg cadmium (60 ± 70 µg/kg) and 0.01 ± 0.01 mg/kg lead (10 ± 10 µg/kg), without a brand ranking ([[sources/abt2018-cadmium-lead-cocoa-chocolate-us-market|1]]).

## Processing effects

_Pending. Formulation (percent cocoa solids, presence of milk, use of cocoa powder versus chocolate liquor) is the dominant processing-level driver of finished-product cadmium. Conching and tempering do not meaningfully alter cadmium content._

## Ingredient-derivative risk

A chocolate-containing ingredient list translates to cadmium exposure primarily through the cocoa-solid fraction. Apps estimating cadmium from ingredient lists should weight the chocolate contribution by approximate percent cocoa solids when that information is available on the label, and default to a representative mid-range cocoa-solid percentage (approximately 35 to 50 percent for most mass-market chocolates) when it is not.

## Mitigation options

_Pending. Upstream cocoa-sourcing decisions are the meaningful mitigation lever for chocolate manufacturers; see [[ingredients/cocoa]]._

## Abt 2018 sample-level occurrence values

[[sources/abt2018-cadmium-lead-cocoa-chocolate-us-market|Abt et al. 2018]] is the primary FDA U.S.-market occurrence dataset for finished chocolate products. Per-matrix means below; full ranges and stratification by percent cocoa and by Latin America versus Africa origin are in the source page. The 2020 perspective [[sources/abt2020-perspective-cadmium-lead-cocoa-chocolate|Abt and Robin 2020]] contextualizes these values within the JECFA-and-Codex regulatory landscape and the JECFA finding that cocoa-and-chocolate consumption can drive 30-69 percent of total Cd intake in high-consumer children.

| Matrix | Mean Cd ± SD (mg/kg) | Mean Pb ± SD (mg/kg) |
| --- | ---: | ---: |
| Dark chocolate | 0.27 ± 0.25 | 0.03 ± 0.02 |
| Milk chocolate | 0.06 ± 0.07 | 0.01 ± 0.01 |

The four-fold higher Cd in dark chocolate versus milk chocolate reflects the higher percent cocoa content in dark chocolate; Cd and Pb were both significantly correlated with percent cocoa across the dataset. These values count as one literature evidence primary source under [[methodology/persistent-wiki-ingest-rule]] synthesis discipline; Abt 2020 is a secondary citation that does not add new primary data.

## Lead in chocolate

Chocolate inherits Pb from its cocoa-solid fraction with the four-fold dark-versus-milk gradient documented in [[sources/abt2018-cadmium-lead-cocoa-chocolate-us-market|Abt et al. 2018]]: dark chocolate mean 0.03 ± 0.02 mg/kg, milk chocolate mean 0.01 ± 0.01 mg/kg, across the 144-sample U.S. retail convenience-sample survey. Pb correlated significantly with percent cocoa solids, mirroring the Cd pattern. The 2020 FDA perspective ([[sources/abt2020-perspective-cadmium-lead-cocoa-chocolate|Abt and Robin 2020]]) frames chocolate Pb as principally anthropogenic-deposition-driven via the cocoa bean rather than added during chocolate manufacture. The U.S. FDA Pb-in-candy guidance recommends a maximum level of 0.1 mg/kg in candy including chocolate candy; finished chocolate products in the Abt 2018 dataset fall comfortably below the guidance, though high-percent-cocoa dark chocolate has been documented at or above this level in some independent third-party testing not yet in the loaded corpus.

## Nickel in chocolate

Chocolate carries Ni proportional to its cocoa-solid fraction. [[sources/flyvholm1984-nickel-content-food-dietary-intake|Flyvholm et al. 1984]] reports bitter (dark) chocolate at 1.9 µg/g (range 1.3 to 2.7 µg/g, n=7) and milk chocolate at 0.7 µg/g (range 0.4 to 1.2 µg/g, n=11) from the post-1969 AAS/PIXE literature. The roughly 3x gap between bitter and milk chocolate maps cleanly onto the cocoa-solid percentage difference, which is consistent with the >9 µg/g concentration in cocoa itself (Flyvholm 1984). [[sources/efsa-nickel-contam-2020|EFSA Nickel 2020]] subsequently confirmed cocoa among the principal dietary Ni sources and dark chocolate inherits that load. Nickel-sensitized individuals (systemic contact dermatitis-prone, approximately 10 to 15 percent of the European adult population per EFSA) can experience flare-ups from high-cocoa dark chocolate consumption; the EFSA acute LOAEL of 4.3 µg Ni/kg b.w. for eczematous flare-up identifies chocolate-heavy consumers as one of the dietary subgroups at risk. [[sources/pacor2003-nickel-recurrent-aphthous-stomatitis-dbpc|Pacor et al. 2003]] documents cocoa-and-chocolate as the most consistently symptom-aggravating food category in nickel-reactive recurrent aphthous stomatitis (92.6 percent of patients).

## Aluminum in chocolate

Chocolate carries Al from a combination of cocoa-solid uptake (cacao tree root Al accumulation from tropical soils) and any processing-equipment or alkalization-step contribution. [[sources/elsheikh2020-toxic-trace-elements-children-foods-infant-formulae-saudi|Elsheikh et al. 2020]] reports Al in cocoa sweets in Saudi Arabia (B-tier journal; matrix-specific Al concentrations in cocoa sweets), and biscuit brand 6 in that survey reached a remarkable 291,900 ppb total Al (outlier value that the source page flags for follow-up). Direct U.S. or EU-market chocolate Al concentration distributions are not yet loaded on the wiki. Phase 3b ingest of primary cocoa-and-chocolate Al occurrence work would firm this cell.

## Chromium in chocolate

[[sources/hernandez2019-cr-vi-cr-iii-milk-dairy-cereal-france|Hernandez et al. 2019]] documents that cocoa-containing finished products consistently show the highest Cr concentrations among the French food categories surveyed: chocolate-containing breakfast cereals 360 to 483 ppb total Cr; a dry chocolate biscuit averaged 103 ppb. The paper measures both total Cr and Cr-VI by speciation; whether the Cr-VI fraction in finished chocolate products is significant requires the underlying Hernandez 2019 speciation tables and additional cross-source confirmation. The total-Cr signal supports flagging chocolate as a Cr-bearing finished-product category; Cr-VI-specific speciation data for chocolate matrices is a documented data gap. The 2006 UK Total Diet Study ([[sources/fsa2009-uk-tds-metals-2006|45]]) is consistent with this: the Sugars and Preserves composite group, which includes chocolate confectionery, had the highest chromium concentration of all 20 TDS food groups at 0.08 mg/kg. This is a TDS composite and the chromium cannot be attributed to chocolate alone within that food group, but the signal confirms that chocolate-containing composites consistently register elevated total chromium relative to other food categories.

## Other metals of concern

The remaining HMI-tracked metals on chocolate (iAs, tAs, tHg, MeHg, Sn, U) do not have strong chocolate-specific occurrence evidence in the loaded corpus. Chocolate is not a primary arsenic matrix, is not canned in tin, and does not carry meaningful Hg or U at population level. These metals remain at status: pending on the contamination_profile.

## Regulatory limits that apply

- [[regulations/jecfa-cadmium-ptmi]] — JECFA 91st meeting 2022: cocoa powder alone drives a 97.5th-percentile cadmium exposure of 12 µg/kg b.w./month in European children aged 7 to 11, indicating that chocolate products heavy in cocoa powder warrant particular attention for child consumers.
- [[regulations/codex-cadmium-mls]] / [[sources/codex-cxs-193-1995|Codex CXS 193-1995]] — International Cd MLs scaled by cocoa-solid percentage: chocolate less than 30 percent cocoa solids (including milk chocolate) 0.3 mg/kg; 30 to less than 50 percent 0.7 mg/kg; 50 to less than 70 percent 0.8 mg/kg; 70 percent or greater 0.9 mg/kg; cocoa powder (100 percent cocoa solids dry-matter basis) 2.0 mg/kg.
- [[regulations/eu-2023-915-cadmium]] — EU Cd maximum levels for chocolate products: 0.10 mg/kg (100 ug/kg) for milk chocolate with less than 30 percent total dry cocoa solids; 0.30 mg/kg (300 ug/kg) for chocolate with less than 50 percent total dry cocoa solids and milk chocolate with at least 30 percent total dry cocoa solids; 0.80 mg/kg (800 ug/kg) for chocolate with at least 50 percent total dry cocoa solids.
- FDA Pb in candy: recommended maximum level 0.1 mg/kg for candy including chocolate candy ([[sources/abt2020-perspective-cadmium-lead-cocoa-chocolate|Abt and Robin 2020]]).
- [[sources/efsa-nickel-contam-2020|EFSA Nickel 2020]] — Chronic TDI 13 µg Ni/kg b.w./day; acute LOAEL 4.3 µg Ni/kg b.w. for eczematous flare-up in sensitized individuals.
- [[regulations/eu-2024-1987-nickel-maximum-levels]] — EU binding nickel maximum levels for chocolate (Reg (EU) 2024/1987, from 1 July 2025): milk chocolate with < 30 % total dry cocoa solids 2.5 mg/kg; milk chocolate with ≥ 30 % solids and other chocolate 7.0 mg/kg (Annex I points 3.6.12.1–3.6.12.2). Codex has not set an international chocolate nickel ML.

<!-- BEGIN: hmi-fda-tds-occurrence -->
## FDA TDS FY2018–FY2020 source observations

FDA measured the prepared foods named below. Each row describes that food and preparation, not every form of this ingredient. Values are µg/kg (ppb) on the FDA sample basis. ND means not detected; it is not a measured zero. Reporting limits can vary between composites. [[sources/fda2022-tds-elements-fy2018-fy2020]]

| FDA food and preparation | Analyte | Composites | Detected | Detected concentrations (ppb) | Reporting limits (ppb) |
| --- | --- | ---: | ---: | --- | --- |
| 187: Candy bar, milk chocolate, plain | tAs | 3 | 2 | 3.1–3.3 | 3 |
| 187: Candy bar, milk chocolate, plain | Cd | 3 | 3 | 15–26 | 1 |
| 187: Candy bar, milk chocolate, plain | Cr | 3 | 3 | 300–500 | 50 |
| 187: Candy bar, milk chocolate, plain | Pb | 3 | 3 | 7.4–8.3 | 4 |
| 187: Candy bar, milk chocolate, plain | tHg | 3 | 1 | 1.7 | 1 |
| 187: Candy bar, milk chocolate, plain | Ni | 3 | 3 | 910–1000 | 40 |
| 187: Candy bar, milk chocolate, plain | U | 3 | 0 | ND in all composites | 1 |
<!-- END: hmi-fda-tds-occurrence -->

The First Hong Kong Total Diet Study metallic contaminants report [[sources/cfs2013-hktds-metallic-contaminants]] tabulates tin in chocolate. Some tabulated cells are not detected; those non-detects are still a reported tin result for this food and should be read from the original table rather than assumed to be a numeric value.


<!-- BEGIN: hmi-page-references -->
## References

Works cited in this page's text, in first-appearance order. See [Sources](#sources) for this page's source inventory. Each title links to its source record.

1. [[sources/abt2018-cadmium-lead-cocoa-chocolate-us-market|Cadmium and Lead in Cocoa Powder and Chocolate Products in the U.S. Market]]<span class="hmi-ref-meta">Eileen Abt, Jennifer Fong Sam, Patrick Gray, and Lauren Posnick Robin · Food Additives & Contaminants: Part B Surveillance · 2018 · [doi.org/10.1080/19393210.2017.1420700](https://doi.org/10.1080/19393210.2017.1420700)</span><span class="hmi-ref-tag">Peer-reviewed</span>
2. [[sources/abt2020-perspective-cadmium-lead-cocoa-chocolate|Perspective on Cadmium and Lead in Cocoa and Chocolate]]<span class="hmi-ref-meta">Eileen Abt and Lauren Posnick Robin · Journal of Agricultural and Food Chemistry · 2020 · [doi.org/10.1021/acs.jafc.9b08295](https://doi.org/10.1021/acs.jafc.9b08295)</span><span class="hmi-ref-tag">Peer-reviewed</span>
3. [[sources/flyvholm1984-nickel-content-food-dietary-intake|Nickel Content of Food and Estimation of Dietary Intake]]<span class="hmi-ref-meta">Mari-Ann Flyvholm, Gitte Dalsgaard Nielsen, and Allan Andersen · Zeitschrift für Lebensmittel-Untersuchung und -Forschung 179(6):427-431 · 1984 · [doi.org/10.1007/BF01043419](https://doi.org/10.1007/BF01043419)</span><span class="hmi-ref-tag">Peer-reviewed</span>
4. [[sources/efsa-nickel-contam-2020|Update of the Risk Assessment of Nickel in Food and Drinking Water]]<span class="hmi-ref-meta">EFSA Panel on Contaminants in the Food Chain (CONTAM) · EFSA Journal 2020;18(11):6268 · 2020 · [doi.org/10.2903/j.efsa.2020.6268](https://doi.org/10.2903/j.efsa.2020.6268)</span><span class="hmi-ref-tag">Government</span>
5. [[sources/pacor2003-nickel-recurrent-aphthous-stomatitis-dbpc|Results of Double-Blind Placebo-Controlled Challenge with Nickel Salts in Patients Affected by Recurrent Aphthous Stomatitis]]<span class="hmi-ref-meta">M. L. Pacor, G. Di Lorenzo, N. Martinelli, G. Lombardo, A. Di Gregoli, P. Mansueto, et al. · International Archives of Allergy and Immunology 131(4):296-300 · 2003 · [doi.org/10.1159/000072142](https://doi.org/10.1159/000072142)</span><span class="hmi-ref-tag">Peer-reviewed</span>
6. [[sources/elsheikh2020-toxic-trace-elements-children-foods-infant-formulae-saudi|Evaluation of Some Toxic and Essential Trace Elements in Children Foods and Infant Formulae by Using ICP-OES]]<span class="hmi-ref-meta">Elsheikh MA, Ali DMH, and Alotaibi SH · Asian Journal of Chemistry 32(6):1273-1278 · 2020 · [doi.org/10.14233/ajchem.2020.22499](https://doi.org/10.14233/ajchem.2020.22499)</span><span class="hmi-ref-tag">Peer-reviewed</span>
7. [[sources/hernandez2019-cr-vi-cr-iii-milk-dairy-cereal-france|Cr(VI) and Cr(III) in milk, dairy and cereal products and dietary exposure assessment]]<span class="hmi-ref-meta">Hernandez F, Bemrah N, Séby F, Noël L, and Guérin T · Food Additives & Contaminants Part B: Surveillance · 2019 · [doi.org/10.1080/19393210.2019.1598506](https://doi.org/10.1080/19393210.2019.1598506)</span><span class="hmi-ref-tag">Peer-reviewed</span>
8. [[sources/codex-cxs-193-1995|General Standard for Contaminants and Toxins in Food and Feed (CXS 193-1995)]]<span class="hmi-ref-meta">Codex Alimentarius Commission · Codex Alimentarius (Joint FAO/WHO Food Standards Programme) · 1995 · [www.fao.org](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/en/?lnk=1&url=https://workspace.fao.org/sites/codex/Standards/CXS+193-1995/CXS_193e.pdf)</span><span class="hmi-ref-tag">Government</span>
9. [[sources/fda2022-tds-elements-fy2018-fy2020|FY2018-FY2020 TDS Elements Analytical Results]]<span class="hmi-ref-meta">U.S. Food and Drug Administration · FDA Total Diet Study · 2022 · [www.fda.gov](https://www.fda.gov/food/fda-total-diet-study-tds/fda-total-diet-study-tds-results)</span><span class="hmi-ref-tag">Dataset</span>
10. [[sources/enogbe2025-bwari-chocolate-metals|Levels of heavy metals concentrations in chocolates from Bwari market Abuja FCT, Nigeria]]<span class="hmi-ref-meta">Emmanuel Joy Enogbe and Agbaghare Daniel Enajeme · International Journal of Adulteration9:e2ijad3057 · 2025 · [doi.org/10.54905/disssi.v9i10.e2ijad3057](https://doi.org/10.54905/disssi.v9i10.e2ijad3057)</span><span class="hmi-ref-tag">Peer-reviewed</span>
43. [[sources/cfia2009-2010-childrens-food-project|Children's Food Project 2009-2010 Report on Sampling]]<span class="hmi-ref-meta">Canadian Food Inspection Agency · Canadian Food Inspection Agency · 2011 · [open-science.canada.ca](https://open-science.canada.ca/handle/123456789/3734)</span><span class="hmi-ref-tag">Government</span>
44. [[sources/favv2020-scicom-advies-21-metals|Evaluatie van het FAVV analyseprogramma voor exogene contaminanten: A. (Zware) Metalen en Metalloiden (Advies 21-2020, SciCom 2017/07)]]<span class="hmi-ref-meta">Wetenschappelijk Comite, Federaal Agentschap voor de Veiligheid van de Voedselketen · FAVV / FASFC Scientific Committee · 2020 · [favv-afsca.be](https://favv-afsca.be/sites/default/files/scicom/adviezen/2020/Advies21-2020_SciCom2017-07_exogenecontaminanten-metalen_000.pdf)</span><span class="hmi-ref-tag">Government</span>
45. [[sources/fsa2009-uk-tds-metals-2006|Measurement of the concentrations of metals and other elements from the 2006 UK Total Diet Study]]<span class="hmi-ref-meta">Food Standards Agency · Food Standards Agency, Food Survey Information Sheet 01/09 · 2009 · [web.archive.org](https://web.archive.org/web/2010/http://www.food.gov.uk/multimedia/pdfs/fsis0109metals.pdf)</span><span class="hmi-ref-tag">Government</span>
<!-- END: hmi-page-references -->

<!-- BEGIN: hmi-source-legend -->
## Sources

<p class="hmi-table-note">Source records associated with this topic. Inclusion does not establish that every finding applies to this product or ingredient. References above identify works cited in the text.</p>

| # | Citation | Year | Type | Used on this page for |
| --- | --- | ---: | --- | --- |
| 1 | [[sources/anses2026-tds3-metals-france\|ANSES 2026]]. *Opinion of the French Agency for Food, Environmental and Occupational Health & Safety on the results of the Third French Total Diet Study (TDS3) - Acrylamide, aluminium, silver, cadmium, mercury and lead*, ANSES Opinion, Request No 2019-SA-0010 | 2026 | Government report | FR Al, Ag, Cd, Pb, tHg, iHg, MeHg occurrence in French TDS3 foods selected from 276 foods across 44 groups, with 718 samples collected in Loiret, Puy-de-Dome, and... (n=718) |
| 2 | [[sources/fabien2026-west-java-artisanal-chocolate-lead-cadmium\|Fabien et al. 2026]]. *Microbiological and chemical safety of artisanal dark and white chocolate bars from small-scale industries in West Java, Indonesia*, Food Safety and Risk 2026, 13: 42 | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 3 | [[sources/hernandez-montoya2026-heavy-metals-foods-review\|Hernández-Montoya et al. 2026]]. *Heavy Metal Contamination in Foods: Advances in Detection Technologies, Regulatory Challenges, Health Risks, and Implications for Sustainable Food Safety*, Sustainability | 2026 | Peer-reviewed | international/EU/US Pb, Cd, tAs, tHg, MeHg, Ni occurrence in Scoping review of 121 peer-reviewed studies (Scopus, Web of Science, ScienceDirect, SpringerLink, Wiley Online Library, Google Scholar; published... |
| 4 | [[sources/oliveira2026-brazil-chocolate-bars-total-arsenic\|Oliveira et al. 2026]]. *Total Arsenic Quantification in Commercial Chocolate Bars*, BIOFARM - Journal of Biology & Pharmacy and Agricultural Management 21(1) | 2026 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 5 | [[sources/enogbe2025-bwari-chocolate-metals\|Enogbe et al. 2025]]. *Levels of heavy metals concentrations in chocolates from Bwari market Abuja FCT, Nigeria*, International Journal of Adulteration9:e2ijad3057 | 2025 | Peer-reviewed | NG Ni, Fe, Cu, Cr, Pb occurrence in Two anonymous chocolate products purchased in Bwari market,Abuja; collection date, formulation and cocoa percentage not stated. (n=2) |
| 6 | [[sources/masri2025-toxicant-foods-california\|Masri et al. 2025]]. *Assessing Dietary Consumption of Toxicant-Laden Foods and Beverages by Age and Ethnicity in California: Implications for Proposition 65*, Nutrients | 2025 | Peer-reviewed | US Pb, Cd, tAs, MeHg occurrence in Cross-sectional online dietary survey (Qualtrics) administered between 1 March and 15 June 2023 to Southern California residents (adults... (n=186) |
| 7 | [[sources/nesic2025-serbia-chocolate-cadmium-risk\|Nešić et al. 2025]]. *Impact of Chocolate Cadmium on Vulnerable Populations in Serbia*, Foods 2025, 14(1): 18 (published online 25 December 2024) | 2025 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 8 | [[sources/bravo2024-cadmium-cacao-arauca\|Bravo et al. 2024]]. *Cadmium in cacao crops and artisanal chocolates in the Arauca Department, Colombia*, Environmental Monitoring and Assessment | 2024 | Peer-reviewed | CO Cd occurrence in 180 cacao farms surveyed across four municipalities in Arauca Department, Colombia (Arauquita, Fortul, Saravena, Tame); seed subsamples from... (n=20) |
| 9 | [[sources/eu-2024-1987-nickel-maximum-levels\|EU 2024]]. *Commission Regulation (EU) 2024/1987 of 30 July 2024 amending Regulation (EU) 2023/915 as regards maximum levels of nickel in certain foodstuffs*, Official Journal of the European Union, L series, 2024/1987 (31.7.2024) | 2024 | Regulation | EU Ni concentrations |
| 10 | [[sources/eu-2024-907-nickel-monitoring-recommendation\|EU 2024]]. *Commission Recommendation (EU) 2024/907 of 22 March 2024 on the monitoring of nickel in food*, Official Journal of the European Union, L series, 2024/907 (26.3.2024) | 2024 | Regulation | EU Ni concentrations |
| 11 | [[sources/fsanz2024-schedule-19-contaminants\|Zealand 2024]]. *Australia New Zealand Food Standards Code - Schedule 19 - Maximum levels of contaminants and natural toxicants*, Federal Register of Legislation, Authorised Version F2024C00908 | 2024 | Government report | AU/NZ Al, tAs, iAs, Cd, Pb, tHg, Sn concentrations |
| 12 | [[sources/hands2024-multiyear-dark-chocolate-cocoa-usa\|Hands et al. 2024]]. *A multi-year heavy metal analysis of 72 dark chocolate and cocoa products in the USA*, Frontiers in Nutrition | 2024 | Peer-reviewed | Pb, Cd, As in 72 US dark chocolate and cocoa products across four cohorts (2014–2022), with mean Cd and Pb per serving both exceeding Prop 65 MADLs; organic products showed significantly higher Cd and Pb concentrations |
| 13 | [[sources/maharjan2024-kathmandu-chocolates-cd-ni-pb\|Maharjan et al. 2024]]. *Evaluation of heavy metals in different brands of chocolates marketed in Kathmandu, Nepal, and their associated health risks*, Journal of Nepal Chemical Society 44(1):47-61 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 14 | [[sources/prattay2024-dhaka-candies-chocolates-wrappers-metals\|Prattay et al. 2024]]. *Microbiological Analysis and Content of Heavy Metals in Different Candies, Chocolates, and Their Wrappers in Bangladesh*, International Journal of Food Science 2024, Article ID 4536475, 13 pages | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 15 | [[sources/sani2024-hadejia-nigeria-chocolates-metals\|Sani et al. 2024]]. *Heavy Metal Determinations in Some Selected Chocolates Marketed in Nigeria*, International Journal of Innovative Science and Research Technology 2024, 9(11): 1542-1544 | 2024 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 16 | [[sources/burgon2023-cocoa-bean-to-bar-brazil-metals-ota\|Burgon 2023]]. *Cacau e Chocolates "Bean to Bar": Contaminantes Inorgânicos e Ocratoxina A (Cocoa beans and "Bean to Bar" chocolates: Inorganic contaminants and Ochratoxin A)*, Master's thesis, Instituto de Tecnologia de Alimentos (ITAL), Centro de Ciência e Qualidade de Alimentos, Campinas-SP, Brazil | 2023 | Thesis | BR Pb, Cd, tAs, tHg, Cu, Co, Se concentrations |
| 17 | [[sources/eu-2023-915-contaminants-maximum-levels\|EU 2023]]. *Commission Regulation (EU) 2023/915 of 25 April 2023 on maximum levels for certain contaminants in food and repealing Regulation (EC) No 1881/2006*, Official Journal of the European Union | 2023 | Regulation | EU Pb, Cd, tHg, iAs, tAs, Sn concentrations |
| 18 | [[sources/marincich2023-cadmium-chocolate-poland\|Marincich et al. 2023]]. *Threat or treat: Exposure assessment and risk characterisation of chemical contaminants in soft drinks and chocolate bars in various Polish population age groups*, EFSA Journal | 2023 | Peer-reviewed | PL/EU Cd occurrence in Multiple chocolate bars from different brands purchased in Warsaw supermarkets, 2022–2023; two matrices: milk chocolate and bitter chocolate |
| 19 | [[sources/asyousow2022-expert-investigation-cocoa-chocolate-products\|Ahn et al. 2022]]. *Expert Investigation Related to Cocoa and Chocolate Products: Final Report*, Expert Committee report submitted to As You Sow and the Settling Defendants under a California Proposition 65 Consent Judgment; Project Manager: Eastern Research Group, Inc. (ERG). Final Report dated March 28, 2022 (381 pp., including three technical attachments). | 2022 | Industry | US-CA/US/EC Pb, Cd concentrations |
| 20 | [[sources/bfr2022-nickel-dietary-intake-germany-meal\|BfR 2022]]. *Nickel: estimate of long-term intake via food based on the BfR MEAL Study*, BfR Communication No. 033/2022 | 2022 | Government report | DE/EU Ni occurrence in 840 food pools from 356 foods representing 90%+ of German food consumption; adults and adolescents N=13,926 (NVS II,... (n=840) |
| 21 | [[sources/blommaert2022-cd-cacao-translocation\|Blommaert et al. 2022]]. *Cadmium translocation from soil to cacao bean: Isotope fractionation as a tool to assess plant compartmentalization and uptake mechanisms*, Frontiers in Plant Science | 2022 | Peer-reviewed | BE Cd occurrence in Greenhouse pot experiment using Theobroma cacao plants; isotope fractionation and XAS analysis of plant compartments |
| 22 | [[sources/codex-cxc-81-2022\|Codex 2022]]. *Code of Practice for the Prevention and Reduction of Cadmium Contamination in Cocoa Beans (CXC 81-2022)*, FAO and WHO, 2023. Codex Alimentarius Code of Practice No. CXC 81-2022. Joint FAO/WHO Food Standards Programme. Rome. | 2022 | Government report | International Codex supply-chain Code of Practice for preventing and reducing Cd in cocoa beans, the upstream guidance underpinning mitigation efforts for chocolate Cd |
| 23 | [[sources/fda2022-tds-elements-fy2018-fy2020\|FDA 2022]]. *FY2018-FY2020 TDS Elements Analytical Results*, FDA Total Diet Study | 2022 | Government dataset | US-FDA Pb, Cd, tAs, iAs, tHg, Ni, Cr, U, Sb occurrence in 3276 prepared food, beverage and water composites across 307 TDS foods, FY2018-FY2020 US collections (n=3276) |
| 24 | [[sources/fechner2022-bfr-meal-hg-cd-pb-ni-germany\|Fechner et al. 2022]]. *Results of the BfR MEAL Study: In Germany, mercury is mostly contained in fish and seafood while cadmium, lead, and nickel are present in a broad spectrum of foods*, Food Chemistry: X | 2022 | Peer-reviewed | DE/EU tHg, Cd, Pb, Ni occurrence in 869 pooled samples from 356 foods representing 90%+ of German food consumption; adults and adolescents N=13,926 (NVS II... (n=869) |
| 25 | [[sources/gutierrez2022-ecuador-cacao-cadmium-compost\|Gutiérrez et al. 2022]]. *Cadmium fractionation in soils affected by organic matter application: Transfer of cadmium to cacao (Theobroma cacao L.) tissues*, Frontiers in Environmental Science | 2022 | Peer-reviewed | EC Cd occurrence in Four Ecuadorian cacao farms, three in Manabi and one in Guayas, with cacao pods and leaves sampled under... (n=4) |
| 26 | [[sources/jacimovic2022-serbia-dark-chocolate-elements\|Jaćimović et al. 2022]]. *Antioxidant Activity and Multi-Elemental Analysis of Dark Chocolate*, Foods 2022, 11(10): 1445 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 27 | [[sources/jecfa-91st-cadmium-2022\|JECFA 2022]]. *Cadmium: dietary exposure assessment*, WHO Food Additives Series, No. 82 (Safety evaluation of certain contaminants in food, prepared by the 91st meeting of JECFA) | 2022 | Government report | JECFA 91st meeting finding that cocoa powder alone can drive 97.5th-percentile Cd exposure in European children to 12 µg/kg b.w./month, with chocolate intake scaling with cocoa-solid percentage |
| 28 | [[sources/jia2022-china-market-chocolate-cadmium\|Jia et al. 2022]]. *Fast Detection of Cadmium in Chocolate by Solid Sampling Electrothermal Vaporization Atomic Absorption Spectrometry and Its Application on Dietary Exposure Risk Assessment*, Molecules 2022, 27, 6197 | 2022 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 29 | [[sources/wade2022-cacao-cadmium-drivers\|Wade et al. 2022]]. *Drivers of cadmium accumulation in Theobroma cacao L. beans: A quantitative synthesis of soil-plant relationships across the Cacao Belt*, PLOS ONE | 2022 | Peer-reviewed | EC/PE/CO Cd occurrence in 489 site-years from 31 studies across 10 cacao-producing countries; 2,127 observations compiled from systematic literature search (n=2127) |
| 30 | [[sources/amjad2021-lahore-chocolates-metals\|Amjad et al. 2021]]. *Determination of Heavy Metals in Locally Available Chocolates in Lahore Region*, Turkish Journal of Agriculture - Food Science and Technology | 2021 | Peer-reviewed | PK Pb, Ni, Cr, Cd occurrence in Thirty locally available chocolate samples collected from shops and markets in Lahore, Pakistan (n=30) |
| 31 | [[sources/beyhan2021-turkey-bitter-milk-white-chocolate-metals\|Beyhan et al. 2021]]. *Determination Essential and Toxic Metals in Bitter, Milk and White Chocolate Samples from Eight Different Manufacturers*, Süleyman Demirel Üniversitesi Fen Bilimleri Enstitüsü Dergisi 2021, 25(2): 459-465 | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 32 | [[sources/eu-2021-1323-cadmium-foodstuffs-amendment\|EU 2021]]. *Commission Regulation (EU) 2021/1323 of 10 August 2021 amending Regulation (EC) No 1881/2006 as regards maximum levels of cadmium in certain foodstuffs*, Official Journal of the European Union (OJ L 288, 11.8.2021, p. 13–18) | 2021 | Regulation | EU Cd concentrations |
| 33 | [[sources/vanderschueren2021-cacao-cadmium-soil-to-chocolate-review\|Vanderschueren et al. 2021]]. *Mitigating the level of cadmium in cacao products: reviewing the transfer of cadmium from soil to chocolate bar*, Science of the Total Environment 2021, article 146779 (Journal Pre-proof) | 2021 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 34 | [[sources/abt2020-perspective-cadmium-lead-cocoa-chocolate\|Abt et al. 2020]]. *Perspective on Cadmium and Lead in Cocoa and Chocolate*, Journal of Agricultural and Food Chemistry | 2020 | Peer-reviewed | FDA perspective synthesizing Cd and Pb occurrence in cocoa and chocolate, documenting geographic origin variation (Latin America vs Africa) and confirming that Cd scales with cocoa-solid percentage and cocoa-product use in chocolate manufacture |
| 35 | [[sources/el-daouk2020-aluminum-food-lebanon\|EL et al. 2020]]. *Aluminum exposure from food in the population of Lebanon*, Toxicology Reports | 2020 | Peer-reviewed | LB Al occurrence in Ninety-seven food items collected May–September 2018 from the Beirut retail market (105 sampled; 8 discarded for turbidity), comprising... (n=97) |
| 36 | [[sources/elsheikh2020-toxic-trace-elements-children-foods-infant-formulae-saudi\|Elsheikh et al. 2020]]. *Evaluation of Some Toxic and Essential Trace Elements in Children Foods and Infant Formulae by Using ICP-OES*, Asian Journal of Chemistry 32(6):1273-1278 | 2020 | Peer-reviewed | SA Al, Pb, Cd, tAs, Mn, Ni, V, Si, Ba occurrence in Fifty-seven samples covering 19 different brands purchased in Turabah province, Saudi Arabia: 3 brands of infant formula (including... (n=57) |
| 37 | [[sources/favv2020-scicom-advies-21-metals\|Wetenschappelijk Comite 2020]]. *Evaluatie van het FAVV analyseprogramma voor exogene contaminanten: A. (Zware) Metalen en Metalloiden (Advies 21-2020, SciCom 2017/07)*, FAVV / FASFC Scientific Committee | 2020 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 38 | [[sources/chekri2019-french-infant-toddler-tds-trace-elements\|Chekri et al. 2019]]. *Trace element contents in foods from the first French Total Diet Study on infants and toddlers*, Journal of Food Composition and Analysis | 2019 | Peer-reviewed | Al, Sb, As, Cd, Cr, Co, Ni, Sn, V in 291 French infant and toddler foods, with cocoa-containing breakfast cereals and chocolate-based products among the highest-Cr categories in the survey |
| 39 | [[sources/ec2019-cadmium-chocolate-leaflet\|EC 2019]]. *Cadmium in Chocolate (European Commission consumer information leaflet)*, European Commission, Directorate-General for Health and Food Safety (consumer information leaflet) | 2019 | Government guidance | EU Cd concentrations |
| 40 | [[sources/meter2019-cadmium-cacao-lac-review\|Meter et al. 2019]]. *Cadmium in Cacao from Latin America and the Caribbean: A Review of Research and Potential Mitigation Solutions*, Bioversity International / CAF Development Bank of Latin America | 2019 | Government report | Comprehensive review of Cd in LAC cacao, identifying Ecuador, Peru, Honduras, and Trinidad as consistently high-Cd origins whose beans frequently exceed EU MLs, directly affecting chocolate Cd by cocoa-origin |
| 41 | [[sources/vanderschueren2019-single-origin-chocolates-elements\|Vanderschueren et al. 2019]]. *The elemental composition of chocolates is related to cacao content and origin: a multi-element fingerprinting analysis of single origin chocolates*, Journal of Food Composition and Analysis 2019, article 103277 (author accepted manuscript; volume and pages not printed in the file) | 2019 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 42 | [[sources/abt2018-cadmium-lead-cocoa-chocolate-us-market\|Abt et al. 2018]]. *Cadmium and Lead in Cocoa Powder and Chocolate Products in the U.S. Market*, Food Additives & Contaminants: Part B Surveillance | 2018 | Peer-reviewed | FDA 144-sample ICP-MS survey of Cd and Pb in US cocoa powder, cocoa nibs, dark chocolate, and milk chocolate; primary occurrence data for this page, including dark chocolate mean Cd 0.27 mg/kg and Pb 0.03 mg/kg |
| 43 | [[sources/kataoka2018-japan-chocolate-cocoa-cadmium\|Kataoka et al. 2018]]. *Surveillance of Cadmium Concentration in Chocolate and Cocoa Powder Products Distributed in Japan*, Food Hygiene and Safety Science | 2018 | Peer-reviewed | JP Cd occurrence in Retail chocolate and cocoa powder products purchased online or at supermarkets in Tokyo and surrounding areas, April 2015... (n=320) |
| 44 | [[sources/marin2018-valencia-foodstuffs-metals\|Marín et al. 2018]]. *Assessment of metal levels in foodstuffs from the Region of Valencia (Spain)*, Toxicology Reports 5 (2018) 654-670 | 2018 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 45 | [[sources/grimaldi2017-prop65-chocolate-settlement-news\|Grimaldi 2017]]. *Proposition 65 Settlement May Establish New Industry Standard for Lead and Cadmium in Chocolate*, Grimaldi Law Offices (San Francisco) — attorney commentary article | 2017 | News | Contribution to this topic remains under review; see the source record for its reported scope. |
| 46 | [[sources/shkhaier2017-baghdad-chocolates-candies-cd-ni-pb\|Shkhaier 2017]]. *Cadmium , nickel and lead in chocolates and candies from Baghdad markets in Iraq.*, Al Mustansiriyah Journal of Pharmaceutical Sciences (AJPS) 2017, 17(1): 204-211 | 2017 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 47 | [[sources/stahl2017-aluminum-food-contact-part1\|Stahl et al. 2017]]. *Migration of aluminum from food contact materials to food - a health risk for consumers? Part I of III: exposure to aluminum, release of aluminum, tolerable weekly intake (TWI), toxicological effects of aluminum, study design, and methods*, Environmental Sciences Europe | 2017 | Peer-reviewed | DE/EU Al occurrence in Hessian State Laboratory aluminum results for 1,825 foodstuff samples across 30 product groups, plus Part I study-design context... (n=1825) |
| 48 | [[sources/fsai2016-total-diet-study-ireland-2012-2014\|Food Safety Authority of 2016]]. *Report on a Total Diet Study Carried out by the Food Safety Authority of Ireland in the Period 2012–2014*, FSAI Chemical Monitoring and Surveillance Series | 2016 | Government report | IE/EU Al, tAs, iAs, Cd, Cr, Pb, tHg, Sn occurrence in 141 food samples (1,043 sub-samples) representing the Irish diet; adults n=1,500 (NANS, age 18+, 2008–2010) and children n=594... (n=141) |
| 49 | [[sources/efsa2015-nickel-food-water\|EFSA 2015]]. *Scientific Opinion on the risks to public health related to the presence of nickel in food and drinking water*, EFSA Journal 2015;13(2):4002, 202 pp. | 2015 | Government report | EU Ni occurrence in 18,885 food samples and 25,700 drinking water samples (final dataset after exclusions) submitted to EFSA from 15 European... (n=18885) |
| 50 | [[sources/eu2015-consolidated-1881-2006-contaminants\|EU 2015]]. *Commission Regulation (EC) No 1881/2006, consolidated text of 21 May 2015*, EUR-Lex consolidated text, CELEX 02006R1881-20150521 | 2015 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 51 | [[sources/efsa-chromium-contam-2014\|EFSA 2014]]. *Scientific Opinion on the risks to public health related to the presence of chromium in food and drinking water*, EFSA Journal 2014;12(3):3595 | 2014 | Government report | EU Cr, Cr-VI occurrence in Analytical results submitted to EFSA on chromium in food (27,074) and drinking water (52,735) reported by EU Member... (n=79809) |
| 52 | [[sources/efsa2012-cadmium-dietary-exposure-europe\|EFSA 2012]]. *Cadmium dietary exposure in the European population*, EFSA Journal 2012;10(1):2551 | 2012 | Government report | EU Cd occurrence in Cadmium occurrence results in food submitted to EFSA from 22 EU Member States, 3 European Economic Area or... (n=178541) |
| 53 | [[sources/grembecka2012-poland-confectionery-sugar-cocoa-chocolate-minerals\|Grembecka et al. 2012]]. *Differentiation of Confectionery Products Based on Mineral Composition*, Food Analytical Methods 2012, 5: 250-259 | 2012 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 54 | [[sources/cfia2009-2010-childrens-food-project\|CFIA 2011]]. *Children's Food Project 2009-2010 Report on Sampling*, Canadian Food Inspection Agency | 2011 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 55 | [[sources/fsanz2011-23rd-australian-total-diet-study\|Zealand 2011]]. *The 23rd Australian Total Diet Study*, Food Standards Australia New Zealand | 2011 | Government report | AU/NZ Al, tAs, iAs, Cd, Pb, tHg, iHg, MeHg occurrence in Ninety-two Australian foods and beverages, including tap and bottled water, represented by 570 composite samples; each composite used... (n=570) |
| 56 | [[sources/efsa-cadmium-contam-2009\|EFSA 2009]]. *Scientific Opinion of the Panel on Contaminants in the Food Chain on a request from the European Commission on cadmium in food*, The EFSA Journal | 2009 | Government report | EFSA Cd scientific opinion reporting European mean chocolate Cd of 0.090 mg/kg (vs 0.178 mg/kg for cocoa), establishing the dilution ratio between cocoa and chocolate concentrations used to relate upstream and downstream Cd levels |
| 57 | [[sources/fsa2009-uk-tds-metals-2006\|FSA 2009]]. *Measurement of the concentrations of metals and other elements from the 2006 UK Total Diet Study*, Food Standards Agency, Food Survey Information Sheet 01/09 | 2009 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 58 | [[sources/manton2006-cocoa-chocolate-lead-sources-letter\|Manton 2006]]. *Sources of Lead in Cocoa and Chocolate (correspondence, with reply: Lead in Cocoa and Chocolate: Rankin and Flegal Respond)*, Environmental Health Perspectives 114(5): A274–A275 (Correspondence) | 2006 | Letter | Contribution to this topic remains under review; see the source record for its reported scope. |
| 59 | [[sources/codex-cxs-193-1995\|Codex 1995]]. *General Standard for Contaminants and Toxins in Food and Feed (CXS 193-1995)*, Codex Alimentarius (Joint FAO/WHO Food Standards Programme) | 1995 | Government report | International Codex MLs for Cd in chocolate tiered by cocoa-solid percentage (0.3 to 0.9 mg/kg) and for Cd in cocoa powder at 2.0 mg/kg, the international benchmark for finished chocolate regulation |
| 60 | [[sources/flyvholm1984-nickel-content-food-dietary-intake\|Flyvholm et al. 1984]]. *Nickel Content of Food and Estimation of Dietary Intake*, Zeitschrift für Lebensmittel-Untersuchung und -Forschung 179(6):427-431 | 1984 | Peer-reviewed | Foundational Ni concentration data reporting dark (bitter) chocolate at 1.9 µg/g and milk chocolate at 0.7 µg/g, the primary Ni occurrence reference underpinning the chocolate Ni section |
<!-- END: hmi-source-legend -->

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex).

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| [5552206e60](https://github.com/paleofoundation/heavymetalindex/commit/5552206e60) | 2026-09-10 | major | 1 source added; 1 section added; narrative text revised |
| [7f68f8c2c1](https://github.com/paleofoundation/heavymetalindex/commit/7f68f8c2c1) | 2026-08-27 | correction | 6 sources removed; narrative text revised |
| [4aa8d04074](https://github.com/paleofoundation/heavymetalindex/commit/4aa8d04074) | 2026-08-11 | minor | Narrative text revised |
| [b01ec52c31](https://github.com/paleofoundation/heavymetalindex/commit/b01ec52c31) | 2026-08-04 | major | 6 sources added; 1 section added and 1 removed; narrative text revised |
| [a0eb4e0e29](https://github.com/paleofoundation/heavymetalindex/commit/a0eb4e0e29) | 2026-08-02 | major | 1 section removed; narrative text revised |
<!-- END: hmi-page-history -->

## Additional geographic and remediation evidence

**[[sources/enogbe2025-bwari-chocolate-metals|Emmanuel Joy Enogbe, 2025]].** Two anonymous chocolate products from Bwari market contained measurable nickel, iron, copper, chromium and lead. Their reported sample concentrations are preserved independently of inconsistent dispersion, intake means and safety comparisons in the paper. Provides a small local occurrence observation with anonymous products. It cannot establish market prevalence, source attribution, or a no-risk conclusion. Total Cr is not Cr(VI).
