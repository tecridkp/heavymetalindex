#!/usr/bin/env node
// audit-gems-form-match.mjs
// Build/PR check: every WHO GEMS/Food row on a wiki/ingredients page must sit under the food
// form that the raw GEMS export prints for that row (FoodName and LocalFoodName).
//
// Tiers:
//   MAPPED      Rows listed in data/evidence/gems-form-raw-map.csv carry the raw FoodName,
//               LocalFoodName, serial numbers and the raw export file hashes. The row is checked
//               against the page form. With --raw-dir <dir> (or GEMS_RAW_DIR) the raw export
//               files are re-read, the serials are re-found and the median is recomputed.
//               A mismatch FAILS the check. A mapped row on the baseline known_open list is
//               reported but does not fail (a mismatch that is recorded and left for a later PR).
//   SUSPECT     GEMS rows with no mapping that a screen marked as possibly sitting under the
//               wrong form: no tracked summary row for the same food, region, metal, basis and
//               years (list read from the GEMS summary gap review), or a dry weight basis under an
//               "as sold" form. The raw export has not been read for them. Listed, not verified.
//   UNMAPPED    All other GEMS rows with no mapping. Listed in the baseline by row key (page,
//               analyte, region, years, basis, form, value), so the key survives renumbering.
//   A GEMS row whose key is in neither the mapping nor the baseline is NEW and FAILS the check:
//   map it from the raw export first (data/evidence/gems-form-raw-map.csv).
// Exit code 1 on any failure, otherwise 0. Output is plain text, or JSON with --json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const GEMS_SOURCE = 'who-gemsfood-heavy-metal-contaminants';

export function parseCsv(text) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f.length || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift().map(h => h.replace(/^\uFEFF/, ''));
  return rows.filter(r => r.length > 1).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const strip = s => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

export function parseGemsRows(md, slug) {
  const out = [];
  const re = /<tr id="(hmi-occurrence-[^"]+)" data-occurrence-row([^>]*)>(.*?)<\/tr>/gs;
  for (const m of md.matchAll(re)) {
    const attrs = m[2];
    if (!attrs.includes('data-source="' + GEMS_SOURCE + '"')) continue;
    const form = (attrs.match(/data-form="([^"]*)"/) || [])[1] || '';
    const label = decode(form.split(': ').slice(1).join(': '));
    const value = Number((attrs.match(/data-value="([^"]*)"/) || [])[1]);
    const scope = (m[3].match(/data-row-scope>(.*?)<\/td>/s) || [])[1] || '';
    const region = strip((scope.match(/<strong>(.*?)<\/strong>/s) || [])[1] || '');
    const yrs = strip((scope.match(/<\/strong><span>(.*?)<\/span>/s) || [])[1] || '');
    const yearNums = (yrs.match(/\d{4}/g) || []).map(Number);
    const note = strip((scope.match(/<span class="hmi-row-note">(.*?)<\/span>/s) || [])[1] || '');
    const idm = m[1].match(/^hmi-occurrence-(.+)-([A-Za-z]+)-(\d+)$/);
    out.push({ page: slug, id: m[1], analyte: idm ? idm[2] : '', label, value, region, years: yrs,
      y0: yearNums[0] ?? null, y1: yearNums[yearNums.length - 1] ?? null, basisTag: note });
  }
  return out;
}

const STOP = new Set(['and', 'the', 'nes', 'see', 'with', 'from', 'for', 'products', 'product', 'solid', 'sold', 'as', 'of', 'in']);
export const tokens = s => decode(String(s)).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(t => t.length >= 3 && !STOP.has(t)).map(t => t.replace(/(ies|es|s)$/, m => (m === 'ies' ? 'y' : '')));
const FORM_WORDS = ['canned', 'frozen', 'cooked', 'dried', 'juice', 'jam', 'powder', 'oil', 'paste', 'sauce', 'puree', 'pickled', 'smoked'];

// Decide whether a page form label is consistent with what the raw export prints.
// opts.pageForms: every form label on the page. The dried rule only binds where the page has a dried form
// (a whole dried spice such as cumin seed has no dried form to move to). A label that says powder or ground
// also satisfies the dried rule, because a ground product is a dried one.
export function formMatchesRaw(pageLabel, rawFoodNames, rawLocalNames, commodityStems = [], opts = {}) {
  const label = String(pageLabel).toLowerCase();
  const labelTok = new Set(tokens(label));
  const stems = new Set(commodityStems.flatMap(tokens));
  const isCommodity = t => stems.has(t) || [...stems].some(s => s.length >= 5 && t.length >= 5 && t.startsWith(s.slice(0, 5)));
  const nonCommodity = t => !isCommodity(t);
  const reasons = [];
  // 1. When every LocalFoodName carries a processing word, the page form must carry it too.
  const pageHasDriedForm = !Array.isArray(opts.pageForms) || opts.pageForms.some(f => /dried/i.test(f));
  for (const w of FORM_WORDS) {
    if (w === 'dried' && !pageHasDriedForm) continue;
    const labelHas = w === 'dried' ? /dried|powder|ground/.test(label) : label.includes(w);
    if (rawLocalNames.length && rawLocalNames.every(n => n.toLowerCase().includes(w)) && !labelHas) {
      reasons.push('raw LocalFoodName prints "' + w + '" for every row but the page form "' + pageLabel + '" does not');
    }
  }
  // 2. When the raw FoodName is not the commodity itself, the page form may not be the plain commodity form.
  const foodTok = rawFoodNames.flatMap(tokens).filter(nonCommodity);
  const foodIsCommodity = rawFoodNames.some(n => tokens(n).some(t => !nonCommodity(t)));
  // A LocalFoodName that is a cross-reference ("courgette, see squash, summer") names the commodity entry itself.
  const crossRef = rawLocalNames.length > 0 && rawLocalNames.every(n => /\bsee\b/i.test(n) && tokens(n).some(isCommodity));
  if (!foodIsCommodity && !crossRef) {
    const viaFood = foodTok.some(t => labelTok.has(t) || [...labelTok].some(l => l.length >= 5 && t.length >= 5 && l.slice(0, 5) === t.slice(0, 5)));
    const viaLocal = rawLocalNames.length > 0 && rawLocalNames.every(n => tokens(n).filter(nonCommodity).some(t => labelTok.has(t) || [...labelTok].some(l => l.length >= 5 && t.length >= 5 && l.slice(0, 5) === t.slice(0, 5))));
    if (!viaFood && !viaLocal) reasons.push('raw FoodName "' + rawFoodNames.join('; ') + '" and LocalFoodName "' + rawLocalNames.join('; ') + '" are not reflected in page form "' + pageLabel + '"');
  }
  return { ok: reasons.length === 0, reasons };
}

// Contained-class rule (Elon, 15 Dec 2026, owner Reed Holloway; mission/hmi-tooling-rules.md). A local name alone never
// ships. A broad class FoodName (one that does not name the food, e.g. Bread & other cooked cereal products for
// cornbread) is acceptable only when all 3 tests hold:
//   T1  the class logically contains the food: a reviewed entry baseline.class_contains["<page>|<FoodName>"]
//       with a reason (a person confirms containment; the tool cannot);
//   T2  the LocalFoodName names one specific food, not a mix or a plural group: exactly one distinct local name
//       with no and/or/mixed/assorted/various/slash, or a reviewed entry baseline.class_one_food["<row id>"];
//   T3  no other raw field contradicts the page form: raw FoodStateName Raw under a cooked form (or Cooked under a
//       raw form), and raw ResultBasisName Dry weight against a non dry page basis (or the reverse). Needs --raw-dir.
// The class FoodName stays in the map row (raw_food_names), which is the source trace. A row that fails a test is a
// FOODNAME_MISMATCH and is pulled or relabeled, or sits on known_open with a reason.
// Words that name a product form or kind, not the food, are ignored when deciding whether the FoodName names the food
// (FoodName "Fruit juice" does not name cranberry).
const KIND_WORDS = new Set(['juice', 'cocktail', 'oil', 'oils', 'sauce', 'jam', 'jelly', 'bread', 'cake', 'cakes', 'pie', 'powder', 'flour', 'candy', 'crackers', 'cracker', 'nuts', 'noodles', 'dried', 'canned', 'frozen', 'cooked', 'raw', 'fresh', 'milk', 'cheese', 'cereal', 'cereals', 'snack', 'food', 'products', 'product', 'roll', 'cookies', 'cookie']);
export function isClassFoodName(rawFoodNames, rawLocalNames, commodityStems = []) {
  const stems = new Set(commodityStems.flatMap(tokens).filter(t => !KIND_WORDS.has(t)));
  const isCommodity = t => stems.has(t) || [...stems].some(s => s.length >= 5 && t.length >= 5 && t.startsWith(s.slice(0, 5)));
  const foodIsCommodity = rawFoodNames.some(n => tokens(n).some(t => isCommodity(t)));
  const crossRef = rawLocalNames.length > 0 && rawLocalNames.every(n => /\bsee\b/i.test(n) && tokens(n).some(isCommodity));
  return !foodIsCommodity && !crossRef;
}
const MIX_WORDS = /\b(and|or|mixed|mix|assorted|various|other)\b|&|\//i;
export function containedClassTests({ slug, rowId, label, basis, rawFoodNames, rawLocalNames, baseline = {}, rawRows = null }) {
  const reasons = [];
  const cc = baseline.class_contains || {}, one = baseline.class_one_food || {};
  for (const fn of rawFoodNames) if (!cc[slug + '|' + fn]) reasons.push('T1 class FoodName "' + fn + '" is not confirmed to contain the food (add baseline.class_contains["' + slug + '|' + fn + '"] with a reason after review)');
  // Package and process metadata that the export appends to a local name (",process=...", ",packMat=...") is not part of the food name.
  const cleanLocal = n => String(n).split(',').filter(seg => !seg.includes('=')).join(',').replace(/\s+/g, ' ').trim();
  const locals = rawLocalNames.map(cleanLocal).filter(Boolean);
  const distinct = [...new Set(locals.map(n => n.toLowerCase()))];
  if ((distinct.length !== 1 || locals.some(n => MIX_WORDS.test(n))) && !one[rowId]) reasons.push('T2 LocalFoodName is not one specific food (' + distinct.length + ' distinct name(s): ' + rawLocalNames.join(' | ') + ') (add baseline.class_one_food["' + rowId + '"] with a reason after review)');
  if (rawRows && rawRows.length) {
    const lab = String(label).toLowerCase();
    const states = new Set(rawRows.map(r => String(r.FoodStateName || '').trim().toLowerCase()));
    const bases = new Set(rawRows.map(r => String(r.ResultBasisName || '').trim().toLowerCase()));
    const cookedLabel = /\b(cooked|boiled|baked|fried|roasted|toasted|grilled|steamed)\b/.test(lab), rawLabel = /\b(raw|fresh)\b/.test(lab);
    if (cookedLabel && states.size === 1 && states.has('raw')) reasons.push('T3 raw FoodStateName is Raw but the page form "' + label + '" is cooked');
    if (rawLabel && states.size === 1 && states.has('cooked')) reasons.push('T3 raw FoodStateName is Cooked but the page form "' + label + '" is raw');
    const pageDry = /dry/i.test(String(basis || ''));
    if (pageDry && ![...bases].some(b => b.includes('dry'))) reasons.push('T3 page basis is Dry weight but raw ResultBasisName is ' + [...bases].join(' | '));
    if (!pageDry && bases.size === 1 && [...bases][0].includes('dry')) reasons.push('T3 raw ResultBasisName is Dry weight but the page basis is not');
  }
  return reasons;
}

function median(a) { const s = [...a].sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
const rawNum = x => { const t = String(x.ResultText ?? '').trim(); if (t === '' || /^nd/i.test(t)) return 0; const v = Number(t); return x.UnitName === 'mg/kg' ? v * 1000 : v; };

function verifyRaw(mapRow, rawDir, outRows = null) {
  const problems = [];
  const files = mapRow.raw_export_files.split('; ').filter(Boolean).map(s => s.split(':')[0]);
  const serials = new Set(mapRow.raw_serials.split('; ').filter(Boolean));
  const foods = new Set(mapRow.raw_food_names.split('; ')), locals = new Set(mapRow.raw_local_food_names.split('; '));
  // Serial numbers repeat across exports, so a row is accepted only when serial, region, FoodName and LocalFoodName all agree.
  const found = new Map();
  for (const f of files) {
    const p = path.join(rawDir, f);
    if (!fs.existsSync(p)) { problems.push('raw export file missing: ' + f); continue; }
    for (const r of parseCsv(fs.readFileSync(p, 'utf8'))) {
      if (serials.has(r.SerialNumber) && r.RegionCode === mapRow.region && foods.has(r.FoodName) && locals.has(String(r.LocalFoodName).trim()) && !found.has(r.SerialNumber)) found.set(r.SerialNumber, r);
    }
  }
  if (outRows) outRows.push(...found.values());
  if (found.size !== serials.size) problems.push('serials matched in raw export ' + found.size + ' of ' + serials.size);
  if (found.size) {
    const med = median([...found.values()].map(rawNum));
    const pv = Number(mapRow.page_value_ug_kg);
    if (Math.abs(med - pv) > Math.max(0.005 * Math.abs(pv), 0.0005)) problems.push('recomputed median ' + med + ' differs from page value ' + pv);
  }
  return problems;
}

export function pageFormLabels(md, slug) {
  const out = new Set();
  for (const m of md.matchAll(/<tr id="hmi-occurrence-[^"]+" data-occurrence-row[^>]*? data-form="([^"]*)"/g)) {
    const f = decode(m[1]);
    out.add(f.startsWith(slug + ': ') ? f.slice(slug.length + 2) : f);
  }
  return [...out];
}

// extra_stems (optional map column, "; " separated): FoodName class words that name the commodity's own
// class on this page (for example SPICES on a spice page, Potato on french fries).
export const stemsFor = (slug, label) => {
  const base = String(label).split(',')[0];
  const set = new Set([...slug.split('-'), ...base.split(/[\s\/]+/)].map(w => w.toLowerCase().replace(/[^a-z]/g, '')).filter(w => w.length >= 4));
  return [...set];
};

export const rowKey = r => [r.page, r.analyte, r.region, String(r.years).replace(/[\u2013\u2014]/g, '-'), r.basisTag, r.label, r.value].join('|');
export const dryUnderAsSold = r => /dry/i.test(r.basisTag) && /, as sold$/i.test(r.label);

export function runCheck({ root = ROOT, rawDir = process.env.GEMS_RAW_DIR || '', writeBaseline = false, suspectCsv = '' } = {}) {
  const wikiDir = path.join(root, 'wiki', 'ingredients');
  const mapPath = path.join(root, 'data', 'evidence', 'gems-form-raw-map.csv');
  const basePath = path.join(root, 'data', 'evidence', 'gems-form-match.baseline.json');
  const mapRows = fs.existsSync(mapPath) ? parseCsv(fs.readFileSync(mapPath, 'utf8')) : [];
  const baseline = fs.existsSync(basePath) ? JSON.parse(fs.readFileSync(basePath, 'utf8')) : { suspect: {}, unmapped: [], known_open: {} };
  const mapById = new Map(mapRows.map(r => [r.row_id, r]));
  const baseUnmapped = new Set(baseline.unmapped || []);
  const failures = [], knownOpen = [], notes = [];
  const suspectIds = new Map();
  if (suspectCsv) for (const r of parseCsv(fs.readFileSync(suspectCsv, 'utf8'))) suspectIds.set(r.page_row_id, r.gap_type);
  const unmapped = [], suspect = {};
  let total = 0, mapped = 0, classRows = 0; const classFail = [];
  const seenMapped = new Set();
  for (const f of fs.readdirSync(wikiDir).filter(n => n.endsWith('.md')).sort()) {
    const slug = f.replace(/\.md$/, '');
    const md = fs.readFileSync(path.join(wikiDir, f), 'utf8');
    if (!md.includes(GEMS_SOURCE)) continue;
    const pageForms = pageFormLabels(md, slug);
    for (const row of parseGemsRows(md, slug)) {
      total++;
      const mr = mapById.get(row.id);
      if (mr) {
        mapped++; seenMapped.add(row.id);
        const reasons = [];
        const pv = Number(mr.page_value_ug_kg);
        if (Math.abs(row.value - pv) > Math.max(0.005 * Math.abs(pv), 0.0005)) reasons.push('page value ' + row.value + ' differs from mapped value ' + pv);
        const extra = String(mr.extra_stems || '').split('; ').map(x => x.trim().toLowerCase()).filter(Boolean);
        const m = formMatchesRaw(row.label, mr.raw_food_names.split('; '), mr.raw_local_food_names.split('; '), [...stemsFor(slug, row.label), ...extra], { pageForms });
        reasons.push(...m.reasons);
        const rawRows = [];
        if (rawDir) reasons.push(...verifyRaw(mr, rawDir, rawRows));
        const foodNames = mr.raw_food_names.split('; '), localNames = mr.raw_local_food_names.split('; ');
        if (isClassFoodName(foodNames, localNames, [...stemsFor(slug, row.label), ...extra])) {
          const t = containedClassTests({ slug, rowId: row.id, label: row.label, basis: mr.basis, rawFoodNames: foodNames, rawLocalNames: localNames, baseline, rawRows });
          classRows++; if (t.length) classFail.push(row.id + ' :: ' + t.join(' | '));
          reasons.push(...t);
        }
        if (reasons.length) {
          const rec = { page: slug, id: row.id, form: row.label, reasons };
          if (baseline.known_open[row.id]) knownOpen.push({ ...rec, note: baseline.known_open[row.id] }); else failures.push({ ...rec, kind: 'MISMATCH' });
        }
        continue;
      }
      const key = rowKey(row);
      const gap = suspectIds.get(row.id) || (dryUnderAsSold(row) ? 'dry_weight_under_as_sold' : (baseline.suspect || {})[key]);
      unmapped.push(key);
      if (gap) suspect[key] = gap;
      if (!baseUnmapped.has(key) && !writeBaseline) failures.push({ page: slug, id: row.id, form: row.label, kind: 'NEW_UNMAPPED', reasons: ['GEMS row is in neither the raw-export mapping nor the baseline; read the raw export and map it in data/evidence/gems-form-raw-map.csv'] });
    }
  }
  { const pre = Object.values(baseline.class_contains || {}).filter(v => /^PRE-RULE/.test(v)).length; if (pre) notes.push('contained-class T1: ' + pre + ' class FoodName entries are PRE-RULE (earlier waves, containment not re-judged by a person); see the 15 Dec 2026 retro report'); }
  for (const id of mapById.keys()) if (!seenMapped.has(id)) notes.push('mapped row not found on any page: ' + id);
  if (writeBaseline) {
    fs.writeFileSync(basePath, JSON.stringify({
      note: 'GEMS rows with no raw-export mapping, by row key page|analyte|region|years|basis|form|value. suspect = rows a screen marked as possibly under the wrong form (raw export not yet read). known_open = mapped rows known to mismatch and left for a later PR. Do not add rows here to silence the check; map them from the raw export instead.',
      known_open: baseline.known_open, class_contains: baseline.class_contains || {}, class_one_food: baseline.class_one_food || {}, suspect, unmapped: [...new Set(unmapped)].sort() }, null, 0).replace(/,"unmapped"/, ',\n"unmapped"') + '\n');
  }
  if (process.env.CLASS_DEBUG) { console.log('class rows', classRows, 'fail', classFail.length); for (const c of classFail) console.log(c.slice(0, 400)); }
  return { total, mapped, unmapped: unmapped.length, suspect, knownOpen, failures, notes, rawChecked: Boolean(rawDir) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const get = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : ''; };
  const res = runCheck({ rawDir: get('--raw-dir') || process.env.GEMS_RAW_DIR || '', writeBaseline: args.includes('--write-baseline'), suspectCsv: get('--suspect-csv'), root: get('--root') || ROOT });
  if (args.includes('--json')) console.log(JSON.stringify(res, null, 1));
  else {
    console.log('GEMS form-match: ' + res.total + ' GEMS rows; ' + res.mapped + ' mapped to raw export (' + (res.rawChecked ? 'raw files re-read' : 'raw files not re-read') + '); ' + res.unmapped + ' unmapped, of which ' + Object.keys(res.suspect).length + ' suspect (raw export not yet read)');
    const byPage = {}; for (const k of Object.keys(res.suspect)) { const p = k.split('|')[0]; byPage[p] = (byPage[p] || 0) + 1; }
    console.log('Suspect rows by page (' + Object.keys(byPage).length + ' pages): ' + Object.entries(byPage).sort((a, b) => b[1] - a[1]).map(([p, n]) => p + ':' + n).join(', '));
    for (const k of res.knownOpen) console.log('KNOWN-OPEN ' + k.id + ' [' + k.form + '] ' + k.note + ' :: ' + k.reasons.join(' | '));
    for (const n of res.notes) console.log('NOTE ' + n);
    for (const f of res.failures) console.log('FAIL ' + f.kind + ' ' + f.id + ' [' + f.form + '] ' + f.reasons.join(' | '));
    console.log(res.failures.length ? 'RESULT FAIL (' + res.failures.length + ')' : 'RESULT PASS');
  }
  process.exit(res.failures.length ? 1 : 0);
}
