#!/usr/bin/env node
// Product adapter: infant-formula-powder-non-soy
// Creates findings-store data from the existing page tables, then invokes the
// shared engine so that renderAnalyteTable and renderControlsFromRecords produce
// the explorer HTML.  This is the "small product adapter" path when the findings
// store has no pre-extracted product data.
//
// Usage:  node tools/contracts/pilot/build-product-if-nonsoy.mjs
//         Then:  node tools/engine/page/build.mjs product/infant-formula-powder-non-soy

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../../..');
const SLUG = 'infant-formula-powder-non-soy';
const BY_PAGE = `${ROOT}/data/evidence/findings/by-page/products/${SLUG}.json`;
const SOURCES_DIR = `${ROOT}/data/evidence/findings/sources`;

// ── Source cite-keys for the 20 numbered references ──
const SRC = {
  fda_fy2325: 'fda2026-infant-formula-toxic-elements-special-survey',
  eu2023:     'eu2023-915-lead-infant-young-child-foods',
  fda_fy26:   'fda2026-infant-formula-mini-market-basket',
  fsa2016:    'fsa2016-infant-food-formula-metals-survey',
  ab899:      'cdph2023-california-ab-899-baby-food-metals',
  codex:      'codex-cxs-193-1995',
  china:      'chinanhc2025-gb-2762-contaminants',
  ctz:        'fda-closer-to-zero',
  fda_lead:   'fda2025-lead-action-levels-baby-food',
  carignan:   'carignan2015-arsenic-exposure-breastfed-formula-fed-infants',
  jackson:    'jackson2012-arsenic-speciation-infant-formulas-first-foods',
  su2020:     'su2020-infant-formula-china-toxic-elements',
  almeida:    'almeida2022-brazil-infant-formula-toxic-metals',
  dabeka:     'dabeka1987-canada-infant-formula-lead-cadmium',
  soares:     'soares2000-chromium-vi-powdered-milk-formulas',
  chuchu:     'chuchu2013-aluminium-in-infant-formulas',
  parsaei:    'parsaei2019-milk-cadmium-lead-mercury',
  efsa_ni:    'efsa2015-nickel-food-water',
  gardener:   'gardener2019-pb-cd-us-infant-formula-baby-foods',
};

// ── Helper ──
let seq = 0;
function finding(source_id, analyte, opts) {
  const id = `ifns:${source_id}:${analyte}:${++seq}`;
  return {
    id,
    source_id,
    analyte,
    group: opts.group || 'All samples',
    group_kind: opts.group_kind || 'all_samples',
    n: opts.n ?? null,
    statistic: opts.statistic || 'median',
    reported: opts.reported || '',
    value_ugkg: opts.value ?? null,
    min_ugkg: opts.min ?? null,
    max_ugkg: opts.max ?? null,
    sd_ugkg: opts.sd ?? null,
    unit_original: opts.unit_original || 'µg/kg',
    basis: opts.basis || 'as_sold',
    censoring: opts.censoring || 'none',
    lod_ugkg: opts.lod ?? null,
    locator: opts.locator || '',
    integrity_flag: null,
    notes: opts.notes || '',
    site_context: 'market',
    scope_material: opts.scope_material || null,
    material: {
      label_as_printed: opts.material || 'Infant formula, powder, non-soy',
      page: `products/${SLUG}`,
      form: opts.form || 'powder',
      state: opts.state || 'as_sold',
      pages_also: [],
    },
  };
}

// ── Table 1: FDA FY2023-FY2025 (prepared for feeding) ──
// Material labels must contain "infant formula" to match the exact rule in product-match.mjs.
// Do NOT use state: 'reconstituted' or form: 'liquid' -- those trigger the 'related' rule.
const fda1 = SRC.fda_fy2325;
const fda1Loc = 'FDA analytical results table, FY2023-FY2025, sample-level data';

const findings = [
  // Cow's milk powder infant formula, prepared for feeding, FY2023-FY2025 (n=230)
  finding(fda1, 'tAs', { n: 230, statistic: 'median', value: 0.4, max: 4.7, reported: '0.4 µg/kg median; 4.7 max', basis: 'fresh', material: "Infant formula, cow's milk powder, prepared for feeding, FY2023-FY2025", form: 'powder', state: 'prepared', locator: fda1Loc, notes: 'Derived from FDA published sample tables; results prepared for feeding using label instructions; 212 of 230 detected' }),
  finding(fda1, 'Pb', { n: 230, statistic: 'median', value: 0.2, max: 0.6, reported: '0.2 µg/kg median; 0.6 max', basis: 'fresh', material: "Infant formula, cow's milk powder, prepared for feeding, FY2023-FY2025", form: 'powder', state: 'prepared', locator: fda1Loc, notes: 'Derived; 169 of 230 detected' }),
  finding(fda1, 'Cd', { n: 230, statistic: 'median', value: 0.2, max: 1.3, reported: '0.2 µg/kg median; 1.3 max', basis: 'fresh', material: "Infant formula, cow's milk powder, prepared for feeding, FY2023-FY2025", form: 'powder', state: 'prepared', locator: fda1Loc, notes: 'Derived; 145 of 230 detected' }),
  finding(fda1, 'tHg', { n: 230, statistic: 'not_detected', lod: 0.3, reported: 'Median below detection; 3 of 230 detected; max 0.3 µg/kg', basis: 'fresh', material: "Infant formula, cow's milk powder, prepared for feeding, FY2023-FY2025", form: 'powder', state: 'prepared', locator: fda1Loc, notes: 'Derived; 3 of 230 detected; median below LOD', censoring: 'nd' }),
  // P95 rows (spread figures, fold into the median rows)
  finding(fda1, 'tAs', { n: 230, statistic: 'percentile_95', value: 2.0, reported: 'P95 2.0 µg/kg', basis: 'fresh', material: "Infant formula, cow's milk powder, prepared for feeding, FY2023-FY2025", form: 'powder', state: 'prepared', locator: fda1Loc }),
  finding(fda1, 'Pb', { n: 230, statistic: 'percentile_95', value: 0.5, reported: 'P95 0.5 µg/kg', basis: 'fresh', material: "Infant formula, cow's milk powder, prepared for feeding, FY2023-FY2025", form: 'powder', state: 'prepared', locator: fda1Loc }),
  finding(fda1, 'Cd', { n: 230, statistic: 'percentile_95', value: 0.5, reported: 'P95 0.5 µg/kg', basis: 'fresh', material: "Infant formula, cow's milk powder, prepared for feeding, FY2023-FY2025", form: 'powder', state: 'prepared', locator: fda1Loc }),

  // Cow's milk infant formula, originally ready-to-feed format (n=20)
  finding(fda1, 'tAs', { n: 20, statistic: 'median', value: 0.7, max: 3.0, reported: '0.7 µg/kg median; 3.0 max', basis: 'fresh', material: "Infant formula, cow's milk, prepared for feeding (cow's milk liquid format, n=20)", form: 'powder', state: 'prepared', locator: fda1Loc, notes: '20 of 20 detected; ready-to-feed format' }),
  finding(fda1, 'Pb', { n: 20, statistic: 'median', value: 0.3, max: 0.5, reported: '0.3 µg/kg median; 0.5 max', basis: 'fresh', material: "Infant formula, cow's milk, prepared for feeding (cow's milk liquid format, n=20)", form: 'powder', state: 'prepared', locator: fda1Loc, notes: '20 of 20 detected' }),
  finding(fda1, 'Cd', { n: 20, statistic: 'median', value: 0.145, max: 0.7, reported: '0.145 µg/kg median; 0.7 max', basis: 'fresh', material: "Infant formula, cow's milk, prepared for feeding (cow's milk liquid format, n=20)", form: 'powder', state: 'prepared', locator: fda1Loc, notes: '11 of 20 detected' }),
  finding(fda1, 'tHg', { n: 20, statistic: 'not_detected', reported: 'Not detected in any of 20 samples', basis: 'fresh', material: "Infant formula, cow's milk, prepared for feeding (cow's milk liquid format, n=20)", form: 'powder', state: 'prepared', locator: fda1Loc, censoring: 'nd' }),
  // RTF P95
  finding(fda1, 'tAs', { n: 20, statistic: 'percentile_95', value: 1.3, reported: 'P95 1.3 µg/kg', basis: 'fresh', material: "Infant formula, cow's milk, prepared for feeding (cow's milk liquid format, n=20)", form: 'powder', state: 'prepared', locator: fda1Loc }),
  finding(fda1, 'Pb', { n: 20, statistic: 'percentile_95', value: 0.5, reported: 'P95 0.5 µg/kg', basis: 'fresh', material: "Infant formula, cow's milk, prepared for feeding (cow's milk liquid format, n=20)", form: 'powder', state: 'prepared', locator: fda1Loc }),
  finding(fda1, 'Cd', { n: 20, statistic: 'percentile_95', value: 0.6, reported: 'P95 0.6 µg/kg', basis: 'fresh', material: "Infant formula, cow's milk, prepared for feeding (cow's milk liquid format, n=20)", form: 'powder', state: 'prepared', locator: fda1Loc }),

  // ── Table 1: FDA FY2026 mini market basket (as sold) ──
  // Cow's milk powder, as sold (n=110)
  finding(SRC.fda_fy26, 'tAs', { n: 110, statistic: 'median', value: 3.75, max: 20.5, reported: '3.75 µg/kg median; 20.5 max', basis: 'as_sold', material: "Infant formula, cow's milk powder, as sold, FY2026 mini market basket", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results, 134 powder samples analyzed as sold', notes: '94 of 110 detected; LOD 1.9 µg/kg, LOQ 5.5 µg/kg' }),
  finding(SRC.fda_fy26, 'Pb', { n: 110, statistic: 'median', value: 1.8, max: 6.4, reported: '1.8 µg/kg median; 6.4 max', basis: 'as_sold', material: "Infant formula, cow's milk powder, as sold, FY2026 mini market basket", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results', notes: '88 of 110 detected; LOD 1.2, LOQ 3.4' }),
  finding(SRC.fda_fy26, 'Cd', { n: 110, statistic: 'not_detected', lod: 2.2, reported: 'Median below LOD; 65 of 110 not detected; max 6.1', basis: 'as_sold', material: "Infant formula, cow's milk powder, as sold, FY2026 mini market basket", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results', notes: 'LOD 2.2 µg/kg, LOQ 6.6 µg/kg', censoring: 'nd', max: 6.1 }),
  finding(SRC.fda_fy26, 'tHg', { n: 110, statistic: 'not_detected', lod: 1.2, reported: 'Not detected in any of 110 samples', basis: 'as_sold', material: "Infant formula, cow's milk powder, as sold, FY2026 mini market basket", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results', censoring: 'nd' }),
  // FY2026 P95
  finding(SRC.fda_fy26, 'tAs', { n: 110, statistic: 'percentile_95', value: 10.5, reported: 'P95 10.5 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, as sold, FY2026 mini market basket", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results' }),
  finding(SRC.fda_fy26, 'Pb', { n: 110, statistic: 'percentile_95', value: 5.0, reported: 'P95 5.0 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, as sold, FY2026 mini market basket", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results' }),
  finding(SRC.fda_fy26, 'Cd', { n: 110, statistic: 'percentile_95', value: 4.3, reported: 'P95 4.3 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, as sold, FY2026 mini market basket", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results' }),

  // Goat's milk powder infant formula, as sold, FY2026 (n=7)
  // scope_material distinguishes goat's milk from cow's milk rows in the explorer.
  finding(SRC.fda_fy26, 'tAs', { n: 7, statistic: 'median', value: 3.8, min: 2.8, max: 4.6, reported: '3.8 µg/kg median; range 2.8-4.6', basis: 'as_sold', material: "Infant formula, goat's milk powder, as sold, FY2026", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results', notes: '7 of 7 detected', scope_material: "infant-formula-powder-non-soy: Non-soy goat's milk infant formula, as sold" }),
  finding(SRC.fda_fy26, 'Pb', { n: 7, statistic: 'median', value: 1.5, max: 2.5, reported: '1.5 µg/kg median; max 2.5', basis: 'as_sold', material: "Infant formula, goat's milk powder, as sold, FY2026", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results', notes: '6 of 7 detected', scope_material: "infant-formula-powder-non-soy: Non-soy goat's milk infant formula, as sold" }),
  finding(SRC.fda_fy26, 'Cd', { n: 7, statistic: 'not_detected', lod: 2.2, reported: 'Below LOD (2.2) in all 7', basis: 'as_sold', material: "Infant formula, goat's milk powder, as sold, FY2026", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results', censoring: 'nd', scope_material: "infant-formula-powder-non-soy: Non-soy goat's milk infant formula, as sold" }),
  finding(SRC.fda_fy26, 'tHg', { n: 7, statistic: 'not_detected', lod: 1.2, reported: 'Below LOD (1.2) in all 7', basis: 'as_sold', material: "Infant formula, goat's milk powder, as sold, FY2026", form: 'powder', state: 'as_sold', locator: 'FDA FY2026 analytical results', censoring: 'nd', scope_material: "infant-formula-powder-non-soy: Non-soy goat's milk infant formula, as sold" }),

  // ── Table 2: Su 2020, Beijing cow's milk infant formulas (n=93) ──
  finding(SRC.su2020, 'Pb', { n: 93, statistic: 'mean', value: 2.03, min: 0.36, max: 5.75, reported: 'Mean 2.03, range 0.36-5.75 µg/kg', basis: 'unknown', material: "Infant formula, cow's milk-based, Beijing, 2019-2020", form: 'powder', locator: 'Su 2020 Table / abstract', notes: 'Abstract and text print 5.57 for maximum; source internal conflict' }),
  finding(SRC.su2020, 'Cd', { n: 93, statistic: 'mean', value: 0.98, min: 0.13, max: 3.58, reported: 'Mean 0.98, range 0.13-3.58 µg/kg', basis: 'unknown', material: "Infant formula, cow's milk-based, Beijing, 2019-2020", form: 'powder', locator: 'Su 2020 Table / abstract' }),
  finding(SRC.su2020, 'tAs', { n: 93, statistic: 'mean', value: 3.32, min: 0.89, max: 7.87, reported: 'Mean 3.32, range 0.89-7.87 µg/kg', basis: 'unknown', material: "Infant formula, cow's milk-based, Beijing, 2019-2020", form: 'powder', locator: 'Su 2020 Table / abstract' }),
  finding(SRC.su2020, 'Cr', { n: 93, statistic: 'mean', value: 27.38, min: 2.51, max: 83.80, reported: 'Mean 27.38, range 2.51-83.80 µg/kg', basis: 'unknown', material: "Infant formula, cow's milk-based, Beijing, 2019-2020", form: 'powder', locator: 'Su 2020 Table / abstract' }),

  // ── Table 2: Almeida 2022, Brazil cow's milk infant formula powders (10 brands) ──
  finding(SRC.almeida, 'tAs', { n: 10, statistic: 'range', min: 12, max: 34, reported: 'Brand means 12-34 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, Brazil, brand means of 3 batches each", form: 'powder', locator: 'Almeida 2022', group: '10 brands, 3 batches each', group_kind: 'brand_category' }),
  finding(SRC.almeida, 'Cd', { n: 10, statistic: 'range', min: 0, max: 8, reported: 'Below LOQ to 8 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, Brazil, brand means of 3 batches each", form: 'powder', locator: 'Almeida 2022', group: '10 brands', group_kind: 'brand_category', notes: 'Some brands below LOQ' }),
  finding(SRC.almeida, 'Pb', { n: 10, statistic: 'range', min: 11, max: 36, reported: '4 of 10 brands detected: 11, 16, 23, 36 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, Brazil, brand means of 3 batches each", form: 'powder', locator: 'Almeida 2022', group: '4 of 10 brands detected', group_kind: 'brand_category', notes: '6 brands not detected' }),
  finding(SRC.almeida, 'Al', { n: 10, statistic: 'range', min: 432, max: 1241, reported: 'Brand means 432-1241 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, Brazil, brand means of 3 batches each", form: 'powder', locator: 'Almeida 2022', group: '10 brands', group_kind: 'brand_category' }),
  finding(SRC.almeida, 'Sn', { n: 10, statistic: 'range', min: 7, max: 95, reported: 'Brand means 7-95 µg/kg', basis: 'as_sold', material: "Infant formula, cow's milk powder, Brazil, brand means of 3 batches each", form: 'powder', locator: 'Almeida 2022', group: '10 brands', group_kind: 'brand_category' }),
  finding(SRC.almeida, 'tHg', { n: 10, statistic: 'not_detected', reported: 'Below LOQ or LOD in all brands', basis: 'as_sold', material: "Infant formula, cow's milk powder, Brazil, brand means of 3 batches each", form: 'powder', locator: 'Almeida 2022', group: '10 brands', group_kind: 'brand_category', censoring: 'nd' }),

  // ── Table 2: FSA 2016 UK survey, dry infant formula as sold ──
  finding(SRC.fsa2016, 'Pb', { statistic: 'range', min: 1, max: 4, reported: 'Mean, lower to upper bound 1-4 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry first and hungrier milk, as sold, 2013-2014", form: 'powder', locator: 'FSA FS102048, Annex 1 Table 2', group: 'First and hungrier milk', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'Cd', { statistic: 'range', min: 3, max: 4, reported: 'Lower to upper bound 3-4 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry first and hungrier milk, as sold, 2013-2014", form: 'powder', locator: 'FSA FS102048', group: 'First and hungrier milk', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'tAs', { statistic: 'range', min: 1, max: 3, reported: 'Lower to upper bound 1-3 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry first and hungrier milk, as sold, 2013-2014", form: 'powder', locator: 'FSA FS102048', group: 'First and hungrier milk', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'iAs', { statistic: 'range', min: 0.7, max: 1.8, reported: 'Lower to upper bound 0.7-1.8 µg/kg (partly estimated at 70% of total)', basis: 'as_sold', material: "Infant formula, UK dry first and hungrier milk, as sold, 2013-2014", form: 'powder', locator: 'FSA FS102048', group: 'First and hungrier milk', group_kind: 'brand_category', notes: 'Inorganic arsenic measured only where total > 10; otherwise estimated at 70% of total' }),
  finding(SRC.fsa2016, 'Al', { statistic: 'range', min: 388, max: 488, reported: 'Lower to upper bound 388-488 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry first and hungrier milk, as sold, 2013-2014", form: 'powder', locator: 'FSA FS102048', group: 'First and hungrier milk', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'Ni', { statistic: 'range', min: 18, max: 54, reported: 'Lower to upper bound 18-54 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry first and hungrier milk, as sold, 2013-2014", form: 'powder', locator: 'FSA FS102048', group: 'First and hungrier milk', group_kind: 'brand_category' }),
  // UK follow-on infant formula
  finding(SRC.fsa2016, 'Pb', { statistic: 'range', min: 0, max: 3, reported: 'Lower to upper bound 0-3 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry follow-on milk, from 6 months", form: 'powder', locator: 'FSA FS102048', group: 'Follow-on milk', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'Cd', { statistic: 'mean', value: 3, reported: 'Mean 3 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry follow-on milk, from 6 months", form: 'powder', locator: 'FSA FS102048', group: 'Follow-on milk', group_kind: 'brand_category' }),
  // UK goat-based infant formula
  finding(SRC.fsa2016, 'Pb', { statistic: 'mean', value: 6.5, reported: 'Mean 6.5 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry goat-based, from birth", form: 'powder', locator: 'FSA FS102048', group: 'Goat-based formula', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'Cd', { statistic: 'range', min: 0, max: 2, reported: 'Lower to upper bound 0-2 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry goat-based, from birth", form: 'powder', locator: 'FSA FS102048', group: 'Goat-based formula', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'tAs', { statistic: 'mean', value: 9, reported: 'Single value 9 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry goat-based, from birth", form: 'powder', locator: 'FSA FS102048', group: 'Goat-based formula', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'iAs', { statistic: 'range', min: 6, max: 6.3, reported: 'Lower to upper bound 6-6.3 µg/kg (partly estimated)', basis: 'as_sold', material: "Infant formula, UK dry goat-based, from birth", form: 'powder', locator: 'FSA FS102048', group: 'Goat-based formula', group_kind: 'brand_category', notes: 'Partly estimated at 70% of total arsenic' }),
  finding(SRC.fsa2016, 'Al', { statistic: 'mean', value: 950, reported: 'Single value 950 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry goat-based, from birth", form: 'powder', locator: 'FSA FS102048', group: 'Goat-based formula', group_kind: 'brand_category' }),
  finding(SRC.fsa2016, 'Ni', { statistic: 'range', min: 0, max: 45, reported: 'Lower to upper bound 0-45 µg/kg', basis: 'as_sold', material: "Infant formula, UK dry goat-based, from birth", form: 'powder', locator: 'FSA FS102048', group: 'Goat-based formula', group_kind: 'brand_category' }),

  // ── Table 2: Jackson 2012, Dartmouth dairy-based infant formulas (n=9 of 15) ──
  finding(SRC.jackson, 'tAs', { n: 9, statistic: 'mean', value: 5.75, min: 2.6, max: 9.38, reported: 'Mean 5.75, range 2.6-9.38 ng/g', basis: 'unknown', material: "Infant formula, dairy-based, US, Dartmouth", form: 'powder', locator: 'Jackson 2012', group: '9 of 15 dairy-based', group_kind: 'brand_category', notes: 'ng/g equals µg/kg' }),

  // ── Table 2: Dabeka 1987, Canada milk-base infant formula powders (historical) ──
  finding(SRC.dabeka, 'Cd', { n: 17, statistic: 'median', value: 0.6, min: 0.07, max: 4.3, reported: 'Median 0.6, range <0.07-4.3 ng/g', basis: 'as_sold', material: "Infant formula, milk-base powders, Canada, 1980 and 1985", form: 'powder', locator: 'Dabeka 1987 Table 3', notes: 'Historical samples from 1980 and 1985' }),

  // ── Table 2: Soares 2000, hexavalent chromium in infant formula, Portugal ──
  finding(SRC.soares, 'Cr-VI', { n: 20, statistic: 'range', min: 10, max: 75, reported: 'Range below 10-75 µg/kg; follow-up mean 12, dietetic mean 33', basis: 'as_sold', material: "Infant formula, powdered milk formulas, Portugal, 2000", form: 'powder', locator: 'Soares 2000; p.4 confirmed via HELD40 source check PR #762', group: '20 brands (7 infant, 5 follow-up, 8 dietetic)', group_kind: 'brand_category', notes: 'Infant formula mean unverified and omitted; follow-up and dietetic means confirmed' }),
];

// ── Source records ──
const sourceRecords = {
  [SRC.fda_fy2325]: {
    source_id: SRC.fda_fy2325,
    disposition: 'occurrence_extracted',
    disposition_reason: 'FDA analytical results table with sample-level data for 312 infant formula samples',
    disposition_locator: 'Full sample tables',
    extraction_scope: 'partial',
    study: { design: 'Government surveillance', method: 'ICP-MS', period: { from: 2023, to: 2025 }, basis: 'fresh', sampling_unit: 'samples', site_context: 'market' },
  },
  [SRC.fda_fy26]: {
    source_id: SRC.fda_fy26,
    disposition: 'occurrence_extracted',
    disposition_reason: 'FDA FY2026 mini market basket, 134 powder samples analyzed as sold',
    disposition_locator: 'Analytical results PDF',
    extraction_scope: 'partial',
    study: { design: 'Government surveillance', method: 'ICP-MS', period: { from: 2026, to: 2026 }, basis: 'as_sold', sampling_unit: 'samples', site_context: 'market' },
  },
  [SRC.su2020]: {
    source_id: SRC.su2020,
    disposition: 'occurrence_extracted',
    study: { design: 'Retail survey', method: 'ICP-MS', period: { from: 2019, to: 2020 }, basis: 'unknown', sampling_unit: 'samples', site_context: 'market' },
  },
  [SRC.almeida]: {
    source_id: SRC.almeida,
    disposition: 'occurrence_extracted',
    study: { design: 'Retail survey', method: 'ICP-MS', period: { from: 2022, to: 2022 }, basis: 'as_sold', sampling_unit: 'brands', site_context: 'market' },
  },
  [SRC.fsa2016]: {
    source_id: SRC.fsa2016,
    disposition: 'occurrence_extracted',
    study: { design: 'Government surveillance', method: 'ICP-MS', period: { from: 2013, to: 2014, as_reported: '2013-2014' }, basis: 'as_sold', sampling_unit: 'samples', site_context: 'market' },
  },
  [SRC.jackson]: {
    source_id: SRC.jackson,
    disposition: 'occurrence_extracted',
    study: { design: 'University study', method: 'ICP-MS with speciation', period: { from: 2012, to: 2012 }, basis: 'unknown', sampling_unit: 'samples', site_context: 'market' },
  },
  [SRC.dabeka]: {
    source_id: SRC.dabeka,
    disposition: 'occurrence_extracted',
    study: { design: 'Government surveillance', method: 'AAS', period: { from: 1980, to: 1985, as_reported: '1980 and 1985' }, basis: 'as_sold', sampling_unit: 'samples', site_context: 'market' },
  },
  [SRC.soares]: {
    source_id: SRC.soares,
    disposition: 'occurrence_extracted',
    study: { design: 'University study', method: 'ETAAS after ion exchange', period: { from: 2000, to: 2000 }, basis: 'as_sold', sampling_unit: 'brands', site_context: 'market' },
  },
};

// ── Mitigation control records (embedded in source records) ──
function control(source_id, opts) {
  return {
    id: `ifns-ctrl-${source_id}-${++seq}`,
    source_id,
    source_label: opts.source_label || '',
    primary_url: opts.primary_url || '',
    control: opts.control,
    stage: opts.stage,
    action_summary: opts.action_summary,
    dataset_family: source_id,
    evidence_kind: opts.evidence_kind || 'dataset',
    material: opts.material || 'Infant formula powder',
    material_filter: opts.material_filter || 'Infant formula',
    tested_scale: opts.tested_scale || 'Market observation',
    audiences: opts.audiences || ['brand'],
    comparator: opts.comparator || '',
    conditions_summary: opts.conditions_summary || '',
    conditions: opts.conditions || '',
    design: opts.design || '',
    replication: opts.replication || '',
    duration: opts.duration || '',
    mechanism: opts.mechanism || '',
    uncertainty: opts.uncertainty || '',
    calculation: opts.calculation || '',
    basis_yield_mass_balance: opts.basis_yield_mass_balance || '',
    other_contaminants: opts.other_contaminants || '',
    nutrition_quality_yield: opts.nutrition_quality_yield || '',
    waste_destination: '',
    cost_status: '',
    commercial_feasibility: '',
    applicability: opts.applicability || '',
    verification: '',
    verification_summary: '',
    method: opts.method || '',
    funding_coi: '',
    unit_summary: '',
    tradeoff_summary: opts.tradeoff_summary || '',
    chain_order: opts.chain_order || 1,
    outcomes: opts.outcomes,
    extraction_gaps: opts.extraction_gaps || [],
    review: { record_ref: 'data/evidence/findings/sources/' + source_id + '.json' },
  };
}

// Add controls to the FDA FY2023-25 source record
sourceRecords[SRC.fda_fy2325].controls = [
  control(SRC.fda_fy2325, {
    control: 'Use cow\'s milk or goat\'s milk protein instead of soy protein isolate',
    stage: 'product formulation',
    action_summary: 'Observed difference in cadmium between cow\'s milk and soy protein bases; not a measured intervention',
    source_label: 'FDA FY2023-FY2025',
    primary_url: 'https://www.fda.gov/media/192124/download',
    audiences: ['brand'],
    evidence_kind: 'dataset',
    tested_scale: 'Market observation',
    comparator: 'Soy-based powder: cadmium median 0.8 µg/kg prepared for feeding',
    conditions_summary: 'FDA data by protein base; EU cadmium limit 20 for soy vs 10 for cow\'s milk powder',
    applicability: 'Relevant for formulation decisions; not a measured intervention',
    tradeoff_summary: 'Soy protein has higher cadmium but may be needed for allergy management',
    chain_order: 1,
    outcomes: [{
      analyte: 'Cd', period: 'FY2023-FY2025', direction: 'lower', effect_label: 'Observed difference: 0.2 vs 0.8 µg/kg median',
      endpoint: 'Cadmium in finished powder', comparison: 'Cow\'s milk vs soy protein base',
      basis: 'Prepared for feeding', start: 0.8, end: 0.2, unit: 'µg/kg', locator: 'FDA FY2023-FY2025 table',
    }],
    extraction_gaps: [],
  }),
];

sourceRecords[SRC.almeida].controls = [
  control(SRC.almeida, {
    control: 'Test lots of finished product and inputs for lead, cadmium, arsenic',
    stage: 'lot acceptance and release',
    action_summary: 'Batch differences exist for aluminum and tin; not quantified for Pb, Cd, tAs',
    source_label: 'Almeida 2022',
    primary_url: 'https://doi.org/10.3390/ijerph191811178',
    audiences: ['brand', 'supplier'],
    evidence_kind: 'dataset',
    tested_scale: 'Market observation',
    applicability: 'Batch variation documented but no intervention measured',
    chain_order: 2,
    outcomes: [{
      analyte: 'Al', period: '2022', direction: 'same', effect_label: 'Not quantified; batch differences observed',
      endpoint: 'Aluminum in finished powder', comparison: 'Between batches of same brand',
      basis: 'As sold', start: null, end: null, unit: 'µg/kg', locator: 'Almeida 2022',
    }],
    extraction_gaps: [{ field: 'magnitude', next_action: 'No source quantifies the reduction from lot testing in finished powder' }],
  }),
];

// ── Write files ──
fs.mkdirSync(path.dirname(BY_PAGE), { recursive: true });
fs.writeFileSync(BY_PAGE, JSON.stringify({ findings }, null, 2));
console.log(`Wrote ${findings.length} findings to ${path.relative(ROOT, BY_PAGE)}`);

for (const [sid, rec] of Object.entries(sourceRecords)) {
  const f = `${SOURCES_DIR}/${sid}.json`;
  // Always write (controls may have been added to existing records)
  fs.writeFileSync(f, JSON.stringify(rec, null, 2));
  console.log(`Wrote source record: ${sid}.json`);
}

console.log('\nDone. Now run:');
console.log('  node tools/engine/page/build.mjs product/infant-formula-powder-non-soy');
