---
type: source
cite_key: yang2025-rice-cerium-oxide-salt-tolerance
title: "An Analysis of the Different Salt-Tolerance Mechanisms in Rice Cultivars Induced by Cerium Oxide Nanoparticles"
authors: [Yang C, Bu Q, Su T, Wang T, Khan Z, Li M, Wu J, Di X, Chen Y, An J]
year: 2025
publication: "Antioxidants 14(8): 994"
doi: 10.3390/antiox14080994
access_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC12383031/
retrieval_date: "2026-11-03"
source_type: peer-reviewed
evidence_tier: A
license: "CC BY"
raw_path: raw/pdf/yang2025-rice-cerium-oxide-salt-tolerance/10.3390_antiox14080994.pdf
raw_sha256: "bcb3713660ed1b66fe20d8a161f8a9676731c96870f41eb8a9364a17cdd426c4"
metals: [Ce]
ingredients: []
products: []
matrices: [rice seedlings, plant tissue]
jurisdictions: [CN]
near_duplicates: []
sample_n: null
sample_population: "Salt-sensitive (Huanghuazhan) and salt-tolerant (Xiangliangyou900) rice cultivars primed with 100 mg/L poly(acrylic acid)-coated cerium oxide nanoparticles (PNC), two-leaf seedling stage under 50 mM NaCl stress, South China Agricultural University, Guangzhou, China"
wiki_doi: null
sampling_locations: []
sampling_year_range: null
updated: 2026-11-08
ingest: HMI-METAL-INGEST-1
---

# Yang et al. 2025 -- Cerium oxide nanoparticle seed priming and salt tolerance in rice cultivars

## Overview

This controlled greenhouse experiment investigates how poly(acrylic acid)-coated cerium oxide nanoparticles (PNC), applied as a seed-priming treatment, differentially improve salt tolerance in a salt-sensitive rice cultivar (Huanghuazhan, abbreviated H) and a salt-tolerant cultivar (Xiangliangyou900, abbreviated X). Seeds were primed at 100 mg/L PNC for 48 hours, then grown under 50 mM NaCl salt stress to the two-leaf seedling stage. The study applies transcriptomics, metabolomics, and physiological measurements to seedling roots to characterize the cultivar-dependent mechanisms. No cerium concentration was measured in plant tissues or in harvested grain at any point.

The principal findings are that PNC priming improved salt tolerance in both cultivars, but through different physiological routes. The salt-sensitive H cultivar relied primarily on enhanced photosynthesis and abscisic acid (ABA) signaling; the salt-tolerant X cultivar relied more on reactive oxygen species (ROS) scavenging through higher catalase (CAT) and peroxidase (POD) activities, and on elevated indole-3-acetic acid (IAA) and gibberellic acid (GA3) levels.

This paper is relevant to the wiki as evidence that cerium oxide nanoparticles are actively studied as agrochemical seed treatments for rice, but it provides no data on cerium residues in rice grain or on dietary exposure, and it does not constitute evidence for a food safety determination.

## Study design

Cultivars: Huanghuazhan (H, salt-sensitive) and Xiangliangyou900 (X, salt-tolerant), two widely cultivated southern China varieties.

Priming treatments: (1) water priming control; (2) 100 mg/L cerium nitrate (Ce(NO3)3); (3) 100 mg/L PNC (poly(acrylic acid)-coated nanoceria, synthesized in-lab). Seeds were primed at 28 degrees C for 48 hours in darkness.

Germination and growth: seeds germinated at 30/25 degrees C (14 h light / 10 h dark) for 48 hours, then transferred to 1/4 Kimura nutrient solution (pH 5.5 to 6.0, renewed every 3 days). At the two-leaf stage, 50 mM NaCl was applied for 7 days. Three biological replicates; five plants per replicate for agronomic measurements, four leaves per treatment for photosynthesis.

Measurements: plant height, root length, and fresh weight (ruler and balance); photosynthesis parameters (LI-6400XT, LI-COR); ROS visualization by NBT (superoxide anion) and DAB (H2O2) staining with ImageJ quantification; malondialdehyde (MDA) by thiobarbituric acid colorimetry; antioxidant enzyme activities (SOD, POD, CAT); phytohormone content (IAA, ABA, GA3, jasmonic acid) by ELISA; transcriptomics by RNA-Seq (Illumina) of root tissue; non-targeted metabolomics by LC-MS of root tissue.

Transcriptomics threshold: |log2 fold change| >= 1 and FDR < 0.05. Metabolomics threshold: |log2 FC| >= 1, p < 0.05, and VIP >= 1 from OPLS-DA.

## Results

### Growth

Under salt stress, PNC-primed cultivar H showed 23.74%, 8.65%, and 11.78% higher plant height, root length, and fresh weight, respectively, compared to PNC-primed cultivar X (Figure 1). Both cultivars primed with PNC had higher growth measures than the water- or cerium nitrate-primed controls under salt stress.

### Photosynthesis

Under salt stress, PNC priming increased net photosynthetic rate, transpiration rate, and stomatal conductance in both cultivars by 82.94 to 164.70%, 41.05 to 96.22%, and 35.57 to 113.59% respectively (p < 0.05, n = 4), while reducing intercellular CO2 by 5.40 to 6.15%. Cultivar H showed significantly higher net photosynthetic rate, transpiration rate, and stomatal conductance than cultivar X under both normal and salt-stress conditions after PNC priming (Figure 2).

### Reactive oxygen species and oxidative stress

PNC priming reduced superoxide anion (O2.-) and H2O2 staining intensity in roots by 41.97 to 42.40% and 24.63 to 36.00%, respectively (n = 3). MDA content under salt stress was 1.65 times normal in H and 1.26 times normal in X; after PNC priming, MDA in H remained 1.95 times that of X. Antioxidant enzyme activities (SOD, POD, CAT) increased in both cultivars with PNC priming. Under salt stress after PNC priming, POD and CAT activities in X were higher than in H by 5.29% and 36.07%, respectively (Figure 3, n = 3).

### Phytohormones

Under salt stress, PNC priming increased IAA and GA3 levels, with the increase greater in X than H. ABA and jasmonic acid (JA) levels, which rose under salt stress, were reduced by PNC priming. ABA content after PNC priming was 15.82% lower in X than in H (Figure 4, n = 3).

### Transcriptomics

Under salt stress, PNC priming versus water priming yielded 3,653 differentially expressed genes (DEGs) in H (2,504 up-regulated, 1,149 down-regulated) and 1,083 DEGs in X (245 up-regulated, 838 down-regulated). Gene ontology enrichment in H was concentrated in superoxide metabolism, tissue growth and development, and cellular response to steroid hormone stimulus; in X it concentrated in cellular defense, superoxide metabolism, and hormone transport (IAA, GA). Genes for IAA and GA signaling (OsARGOS, OsGASR2), CAT (OsCatA), and POD (OsPRX2, OsTMF, OsPOX1, OsAPX1) were more highly expressed in X than H. ABA receptor and signaling genes (OsPYL7, OsPYL6, OsHBP1b, OsRK1, OsSAPK1) and glutathione S-transferase genes (OsGSTZ2, OsGSTU30, OsGST2, OsGPX2) were more highly expressed in H than X (Figure 6).

### Metabolomics

A total of 842 metabolites were detected. PNC priming under salt stress yielded 77 differential metabolites in H (42 up-regulated, 35 down-regulated) and 105 in X (68 up-regulated, 37 down-regulated). KEGG enrichment in H was concentrated in aminoacyl-tRNA biosynthesis, ascorbate and aldarate metabolism, and alanine, aspartate, and glutamate metabolism. In X, enrichment was concentrated in pantothenate and CoA biosynthesis, amino sugar and nucleotide sugar metabolism, glutathione metabolism, and arginine and proline metabolism. Glutathione oxidized, anserine, and proline were elevated in X compared to H; adversity-response metabolites (O-phospho-L-serine, dimethylglycine, homoserine, phosphoserine) were elevated in H compared to X (Figure 7).

## Methods summary

| Parameter | Detail |
|---|---|
| Study type | Controlled greenhouse experiment |
| Matrix | Rice seedling roots (two-leaf stage) |
| Cultivars | Huanghuazhan (salt-sensitive); Xiangliangyou900 (salt-tolerant) |
| PNC dose | 100 mg/L, seed priming for 48 h |
| Salt stress | 50 mM NaCl for 7 days |
| Replicates | 3 biological replicates |
| Photosynthesis instrument | LI-6400XT (LI-COR, Lincoln, NE, USA) |
| Hormone method | ELISA (Jiangsu Enzyme Immunity Industry Co.) |
| Transcriptomics | RNA-Seq; threshold: |log2FC| >= 1, FDR < 0.05 |
| Metabolomics | LC-MS (non-targeted); threshold: |log2FC| >= 1, p < 0.05, VIP >= 1 |
| Statistics | ANOVA with Duncan's multiple range test (p < 0.05, SPSS 20) |

## Instrument and analytical quality

LOD/LOQ: not reported. No instrument detection limits are stated for any measurement.

CRM and recovery: not reported for any measurement.

Cerium measurement: no cerium concentration in plant tissue, root, shoot, or grain is reported at any point. The PNC priming dose (100 mg/L in solution) is stated, but no tissue or grain residue was analyzed.

## Regulatory context

No food regulatory limits, tolerable intakes, or guidance values for cerium are cited or applicable in this study. This paper is an agronomic physiology study; it generates no data relevant to any food maximum level.

## Evidence fitness

This paper supports statements that:
- Cerium oxide nanoparticles (specifically PNC, a poly(acrylic acid)-coated form) are under investigation as seed-priming agrochemicals to improve rice salt tolerance.
- Seed-priming with 100 mg/L PNC for 48 hours improves seedling growth, photosynthesis, antioxidant enzyme activity, and phytohormone balance in both salt-sensitive and salt-tolerant rice cultivars under 50 mM NaCl stress.
- The two rice cultivars respond through distinct molecular and metabolic routes.

This paper does not support statements about:
- Cerium concentrations in rice grain, shoots, or roots after priming.
- Dietary cerium exposure from rice treated with PNC.
- Human health effects of cerium from food.
- Safety or risk of cerium residues in market rice.

## Limitations

The study was conducted at the seedling stage only; no grain was produced or analyzed. No cerium measurement was performed on any plant tissue. The 50 mM NaCl stress level and the 100 mg/L PNC concentration are experimentally optimized conditions, not field measurements. Three biological replicates is a minimal design for omics data interpretation, though it is consistent with greenhouse physiology studies. Results are not transferable to field-grown rice without residue and grain studies. No LOD, LOQ, or recovery data are reported for any measurement.

## Implications

Certification: No contribution to any certification threshold or standard. This paper documents an agrochemical application of cerium, not a contamination source or a food safety endpoint.

Courses: Demonstrates that rare earth oxide nanoparticles are actively studied as crop inputs in China. The absence of residue data is itself instructive for courses covering supply-chain risk assessment.

App: Does not contribute a contamination_profile value for rice. No cerium concentration in rice tissue is reported.

## Related evidence

- [[metals/rare-earths]]
- [[ingredients/rice]]

<!-- BEGIN: hmi-page-history -->
## Update history

The five most recent substantive edits to this page, classified major (evidence or structure moved), correction (a published value or statement was wrong and has been fixed), or minor (narrative rewritten without changing the underlying evidence). Each description is derived from what the edit did to this page; the linked commit is the authoritative record, routine regeneration passes are excluded, and the full version history lives in [git](https://github.com/paleofoundation/heavymetalindex).

| Commit | Date | Change | Description |
| --- | --- | --- | --- |
| initial | 2026-11-08 | major | Full rebuild from PDF; all missing sections populated |
<!-- END: hmi-page-history -->
