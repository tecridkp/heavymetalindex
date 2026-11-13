---
type: product-category-index
category: beverages
hmtc_category: 5
label: "Category 5: Beverages"
dek: "A beverage category index covering juices, plant milks, tea, coffee and fermented drinks, with boundaries separating drinking water and supplements."
raw_path: raw/reports/category5-step-0-output-locked-20260428.md
audience: [regulator, educator, consumer, app]
wiki_doi: null
updated: 2026-05-01
sources: 13
hero_image: /static/heroes/beverages-beer-tea-juice-water.webp
hero_image_alt: "An unmarked bottle, a glass of amber beer, a tea cup, orange juice, water and barley grains illustrating category 5 beverages product-format context."
---

# Category 5: Beverages

## Overview

This page is the wiki hub for the locked Category 5 Step 0 beverage row architecture. It preserves the sixteen locked rows and links each row to its product page, ingredient nodes, and affected metal pages. Downstream ingest may append future amendment rows, but these row numbers and names should not be renumbered or silently collapsed.

## Locked Rows

| # | Subcategory | Split From | Variant Type |
| --- | --- | --- | --- |
| 1 | [[products/fruit-juices-non-apple|Fruit juices, non-apple]] | fruit-juices | clean benchmark |
| 2 | [[products/fruit-juices-apple-containing|Fruit juices, apple-containing]] | fruit-juices | higher-contamination row |
| 3 | [[products/vegetable-juices-non-root|Vegetable juices, non-root]] | vegetable-juices | clean benchmark |
| 4 | [[products/vegetable-juices-root-vegetable-containing|Vegetable juices, root-vegetable-containing]] | vegetable-juices | higher-contamination row |
| 5 | [[products/plant-milks-non-soy-non-rice|Plant milks (almond, oat, coconut, other non-soy/non-rice)]] | plant-milks | clean benchmark |
| 6 | [[products/plant-milks-soy-based|Plant milks, soy-based]] | plant-milks | higher-contamination row |
| 7 | [[products/plant-milks-rice-based\|Plant milks, rice-based — RETIRED]] | plant-milks | retired → Category 3 row 10 (Rice beverages); Amendment 1, 2026-04-28 |
| 8 | [[products/flavored-waters|Flavored waters]] | flavored-waters | independent no split |
| 9 | [[products/sports-energy-drinks|Sports/energy drinks]] | sports-energy-drinks | independent no split |
| 10 | [[products/herbal-botanical-infusions|Herbal/botanical infusions]] | tea-taxonomy | clean benchmark |
| 11 | [[products/true-tea-camellia-sinensis|True tea (Camellia sinensis)]] | tea-taxonomy | higher-contamination row |
| 12 | [[products/matcha|Matcha (whole-leaf Camellia sinensis)]] | tea-taxonomy | distinct exposure pathway |
| 13 | [[products/coffee|Coffee (ground, brewed, instant, single-serve)]] | coffee | independent no split |
| 14 | [[products/soft-drinks-carbonated-beverages|Soft drinks/carbonated beverages]] | soft-drinks-carbonated-beverages | independent no split |
| 15 | [[products/fermented-beverages-non-tea-based|Fermented beverages, non-tea-based]] | kombucha-and-fermented-beverages | clean benchmark |
| 16 | [[products/kombucha-tea-based|Kombucha (tea-based fermented beverage)]] | kombucha-and-fermented-beverages | higher-contamination row |

## Platform Links

Apple-containing fruit juice routes through [[ingredients/apple]] and [[metals/lead|Pb]]. Root-vegetable-containing juice routes through [[ingredients/root-vegetables]], [[metals/cadmium|Cd]], and [[metals/lead|Pb]]. Soy plant milk routes through [[ingredients/soy]], [[metals/aluminum|Al]], [[metals/nickel|Ni]], and [[metals/cadmium|Cd]]. Rice plant milk routes through [[ingredients/rice]], [[metals/arsenic-inorganic|iAs]], [[metals/cadmium|Cd]], and [[metals/lead|Pb]]. Tea, matcha, and tea-based kombucha route through [[ingredients/camellia-sinensis]], [[metals/aluminum|Al]], and [[metals/lead|Pb]].

## Boundary Rules

Drinking water and mineral water route to the water category, not this beverage category. Tea or coffee with a Supplement Facts panel routes to dietary supplements. Plant-based infant formula routes to Category 1. Sparkling water without flavoring routes to water; sparkling water with flavoring routes to [[products/flavored-waters]].

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex). When DOI minting comes online (see [[../docs/schemas/index.md|schema docs]]), each entry below will also link to a version-pinned DataCite DOI.

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| [b01ec52c3](https://github.com/paleofoundation/heavymetalindex/commit/b01ec52c3) | 2026-08-04 | major | 1 section added |
| [90a2f9a38](https://github.com/paleofoundation/heavymetalindex/commit/90a2f9a38) | 2026-07-30 | major | 1 section added and 1 removed |
| [bff8abb72](https://github.com/paleofoundation/heavymetalindex/commit/bff8abb72) | 2026-07-27 | correction | 1 section added and 1 removed |
| [324868f70](https://github.com/paleofoundation/heavymetalindex/commit/324868f70) | 2026-05-31 | major | 12 sections removed; narrative text revised |
| [22b1fecd0](https://github.com/paleofoundation/heavymetalindex/commit/22b1fecd0) | 2026-05-31 | major | 1 section added |
<!-- END: hmi-page-history -->

<!-- BEGIN: hmi-source-legend -->
## Sources

<p class="hmi-table-note">Source records associated with this topic. Inclusion does not establish that every finding applies to this product or ingredient. References above identify works cited in the text.</p>

| # | Citation | Year | Type | Used on this page for |
| --- | --- | ---: | --- | --- |
| 1 | [[sources/chen2020-milk-types-elements-china\|Chen et al. 2020]]. *Analysis of 17 elements in cow, goat, buffalo, yak, and camel milk by inductively coupled plasma mass spectrometry (ICP-MS)*, RSC Advances | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 2 | [[sources/massoud2020-mercury-biosorption-milk-lacidophilus\|Massoud et al. 2020]]. *Mercury Biodecontamination from Milk by using L. acidophilus ATCC 4356*, Journal of Pure and Applied Microbiology | 2020 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 3 | [[sources/davidov2019-cow-milk-heavy-metals\|Davidov et al. 2019]]. *Contamination of Cow Milk by Heavy Metals in Serbia*, Acta Scientiae Veterinariae | 2019 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 4 | [[sources/parsaei2019-milk-cadmium-lead-mercury\|Parsaei et al. 2019]]. *Concentrations of Cadmium, Lead and Mercury in Raw Bovine, Ovine, Caprine, Buffalo and Camel Milk*, Polish Journal of Environmental Studies | 2019 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 5 | [[sources/stahl2017-aluminum-food-contact-part1\|Stahl et al. 2017]]. *Migration of aluminum from food contact materials to food - a health risk for consumers? Part I of III: exposure to aluminum, release of aluminum, tolerable weekly intake (TWI), toxicological effects of aluminum, study design, and methods*, Environmental Sciences Europe | 2017 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 6 | [[sources/adegbola2015-nigeria-snacks-drinks-metals\|Adegbola et al. 2015]]. *Evaluation of some heavy metal contaminants in biscuits, fruit drinks, concentrates, candy, milk products and carbonated drinks sold in Ibadan, Nigeria*, International Journal of Biological and Chemical Sciences | 2015 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 7 | [[sources/godwill2015-soft-drinks-metals-nigeria\|Godwill et al. 2015]]. *Determination of some soft drink constituents and contamination by some heavy metals in Nigeria*, Toxicology Reports | 2015 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 8 | [[sources/akhmetsadykova2013-camel-milk-lab-lead\|Akhmetsadykova et al. 2013]]. *Protection against lead contamination by strains of lactic acid bacteria from fermented camel milk*, Emirates Journal of Food and Agriculture | 2013 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 9 | [[sources/konuspayeva2010-camel-milk-kazakhstan\|Konuspayeva et al. 2009]]. *Pollution of Camel Milk by Heavy Metals in Kazakhstan*, The Open Environmental Pollution & Toxicology Journal | 2009 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 10 | [[sources/cot2008-uk-tds-metals\|Committee on Toxicity of 2008]]. *COT Statement on the 2006 UK Total Diet Study of Metals and Other Elements*, Committee on Toxicity statement | 2008 | Government report | Contribution to this topic remains under review; see the source record for its reported scope. |
| 11 | [[sources/maduabuchi2007-nigeria-beverages-arsenic-chromium\|Maduabuchi et al. 2007]]. *Arsenic and Chromium in Canned and Non-Canned Beverages in Nigeria: A Potential Public Health Concern*, International Journal of Environmental Research and Public Health | 2007 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
| 12 | [[sources/efsa2005-tin-food-upper-intake\|EFSA 2005]]. *Opinion of the Scientific Panel on Dietetic Products, Nutrition and Allergies on a request from the Commission related to the tolerable upper intake level of tin*, EFSA Journal | 2005 | Regulatory opinion | Contribution to this topic remains under review; see the source record for its reported scope. |
| 13 | [[sources/dabeka1995-canadian-food-composites-metals\|Dabeka et al. 1995]]. *Survey of Lead, Cadmium, Fluoride, Nickel, and Cobalt in Food Composites and Estimation of Dietary Intakes of These Elements by Canadians in 1986-1988*, Journal of AOAC International | 1995 | Peer-reviewed | Contribution to this topic remains under review; see the source record for its reported scope. |
<!-- END: hmi-source-legend -->
