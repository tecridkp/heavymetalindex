import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { formMatchesRaw, parseGemsRows, parseCsv, runCheck, rowKey, containedClassTests, isClassFoodName } from './audit-gems-form-match.mjs';

const row = (id, form, value, region = 'EURO', years = '2003', note = '') =>
  '<tr id="hmi-occurrence-' + id + '" data-occurrence-row data-source="who-gemsfood-heavy-metal-contaminants" data-form="' + form + '" data-level="low" data-value="' + value + '"><td data-label="Food form"><strong>x</strong></td><td data-label="Collection scope" data-row-scope><strong>' + region + '</strong><span>' + years + '</span>' + (note ? '<span class="hmi-row-note">' + note + '</span>' : '') + '</td></tr>';

function fixture(formLabel, extra = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gems-form-'));
  fs.mkdirSync(path.join(root, 'wiki', 'ingredients'), { recursive: true });
  fs.mkdirSync(path.join(root, 'data', 'evidence'), { recursive: true });
  fs.writeFileSync(path.join(root, 'wiki', 'ingredients', 'raspberries.md'), '<table>' + row('raspberries-Pb-1', 'raspberries: ' + formLabel, 37.5) + (extra.more || '') + '</table> who-gemsfood-heavy-metal-contaminants');
  fs.writeFileSync(path.join(root, 'data', 'evidence', 'gems-form-raw-map.csv'),
    'page,row_id,analyte,region,years,basis,page_value_ug_kg,raw_food_names,raw_local_food_names,n_raw_rows,raw_serials,raw_export_files,recomputed_median_ug_kg,method\n' +
    'raspberries,hmi-occurrence-raspberries-Pb-1,Pb,EURO,2003,As is,37.5,Fruit and fruit products NES,"Jam, Raspberries (Rubus idaeus)",2,A; B,f.csv:00,37.5,m\n');
  fs.writeFileSync(path.join(root, 'data', 'evidence', 'gems-form-match.baseline.json'), JSON.stringify({ known_open: {}, class_contains: { 'raspberries|Fruit and fruit products NES': 'test: fruit class contains jam' }, suspect: {}, unmapped: extra.unmapped || [] }));
  return root;
}

test('jam rows under the plain as-sold form fail', () => {
  const r = runCheck({ root: fixture('Raspberries, as sold') });
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].kind, 'MISMATCH');
});

test('jam rows under a jam form pass', () => {
  const r = runCheck({ root: fixture('Raspberry jam') });
  assert.equal(r.failures.length, 0);
  assert.equal(r.mapped, 1);
});

test('canned rows must carry the canned form', () => {
  assert.equal(formMatchesRaw('Asparagus, as sold', ['Asparagus'], ['ASPARAGUS, CANNED', 'CANNED ASPARAGUS CUTS'], ['asparag']).ok, false);
  assert.equal(formMatchesRaw('Asparagus, canned', ['Asparagus'], ['ASPARAGUS, CANNED', 'CANNED ASPARAGUS CUTS'], ['asparag']).ok, true);
});

test('herbal tea solids may not sit under the as-sold form', () => {
  assert.equal(formMatchesRaw('Raspberries, as sold', ['TEAS AND HERBAL TEAS (SOLID)'], ['Raspberry, leaves'], ['raspberr']).ok, false);
  assert.equal(formMatchesRaw('Raspberry, leaves, teas and herbal teas (solid)', ['TEAS AND HERBAL TEAS (SOLID)'], ['Raspberry, leaves'], ['raspberr']).ok, true);
});

test('a plain commodity FoodName keeps the commodity form', () => {
  assert.equal(formMatchesRaw('Squash, as sold', ['FRUITING VEGETABLES'], ['courgette, see squash, summer'], ['squash']).ok, true);
});

test('a new GEMS row that is neither mapped nor baselined fails', () => {
  const more = row('raspberries-Pb-2', 'raspberries: Raspberry jam', 5);
  const r = runCheck({ root: fixture('Raspberry jam', { more }) });
  assert.equal(r.failures.length, 1);
  assert.equal(r.failures[0].kind, 'NEW_UNMAPPED');
  const key = rowKey(parseGemsRows(row('raspberries-Pb-2', 'raspberries: Raspberry jam', 5), 'raspberries')[0]);
  const ok = runCheck({ root: fixture('Raspberry jam', { more, unmapped: [key] }) });
  assert.equal(ok.failures.length, 0);
});

test('parseCsv handles quoted commas', () => {
  assert.deepEqual(parseCsv('a,b\n"x, y",z\n'), [{ a: 'x, y', b: 'z' }]);
});

test('the dried rule only binds where the page has a dried form', () => {
  // cumin Cd-4: whole seed printed DRIED, the cumin page has no dried form -> MATCH-OK
  const cuminForms = ['cumin as sold', 'cumin powder or ground'];
  const cumin = formMatchesRaw('cumin as sold', ['SPICES'], ['DRIED CUMIN SEEDS', 'DRIED WHOLE CUMIN'], ['cumin', 'spices'], { pageForms: cuminForms });
  assert.equal(cumin.ok, true, cumin.reasons.join(' | '));
  // sage has a dried form: the same raw wording under as sold fails, under the dried form passes
  const sageForms = ['Sage, as sold', 'Sage, dried'];
  assert.equal(formMatchesRaw('Sage, as sold', ['Sage and related salvia species'], ['Sage Leaves (dried)'], ['sage'], { pageForms: sageForms }).ok, false);
  assert.equal(formMatchesRaw('Sage, dried', ['Sage and related salvia species'], ['Sage Leaves (dried)'], ['sage'], { pageForms: sageForms }).ok, true);
  // ground and dried together: a powder or ground form satisfies the dried rule
  assert.equal(formMatchesRaw('Sage, powder or ground', ['Sage and related salvia species'], ['Sage Leaves Ground (dried)'], ['sage'], { pageForms: sageForms }).ok, true);
  // without page forms the rule keeps its old behaviour
  assert.equal(formMatchesRaw('cumin as sold', ['SPICES'], ['DRIED CUMIN SEEDS'], ['cumin', 'spices']).ok, false);
});

test('cumin Cd-4 end to end: dried whole seed under as sold passes when the page has no dried form', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'gems-cumin-'));
  fs.mkdirSync(path.join(root, 'wiki', 'ingredients'), { recursive: true });
  fs.mkdirSync(path.join(root, 'data', 'evidence'), { recursive: true });
  fs.writeFileSync(path.join(root, 'wiki', 'ingredients', 'cumin.md'), '<table>' + row('cumin-Cd-4', 'cumin: cumin as sold', 60, 'PAHO', '2017') + row('cumin-Cd-5', 'cumin: cumin powder or ground', 80, 'PAHO', '2017') + '</table> who-gemsfood-heavy-metal-contaminants');
  fs.writeFileSync(path.join(root, 'data', 'evidence', 'gems-form-raw-map.csv'),
    'page,row_id,analyte,region,years,basis,page_value_ug_kg,raw_food_names,raw_local_food_names,n_raw_rows,raw_serials,raw_export_files,recomputed_median_ug_kg,method,extra_stems\n' +
    'cumin,hmi-occurrence-cumin-Cd-4,Cd,PAHO,2017,Dry weight,60,SPICES,DRIED CUMIN SEEDS; DRIED WHOLE CUMIN,3,A; B; C,f.csv:00,60,m,spices\n' +
    'cumin,hmi-occurrence-cumin-Cd-5,Cd,PAHO,2017,Dry weight,80,SPICES,CUMIN POWDER,1,D,f.csv:00,80,m,spices\n');
  fs.writeFileSync(path.join(root, 'data', 'evidence', 'gems-form-match.baseline.json'), JSON.stringify({ known_open: {}, suspect: {}, unmapped: [] }));
  const r = runCheck({ root });
  assert.equal(r.failures.length, 0, JSON.stringify(r.failures));
  assert.equal(r.mapped, 2);
});

// Contained-class rule (Elon, 15 Dec 2026): a broad class FoodName ships only when T1 class contains the food,
// T2 the local name is one specific food, and T3 no other raw field contradicts.
const base = { slug: 'cornbread', rowId: 'hmi-occurrence-cornbread-Cd-2', label: 'Cornbread, cooked', basis: 'As sold, as eaten or fresh weight', rawFoodNames: ['Bread & other cooked cereal products'], rawLocalNames: ['Cornbread, homemade'] };
const cc = { class_contains: { 'cornbread|Bread & other cooked cereal products': 'test: class contains cornbread' } };
test('contained-class: a class FoodName is detected, a FoodName that names the food is not', () => {
  assert.equal(isClassFoodName(['Bread & other cooked cereal products'], ['Cornbread, homemade'], ['cornbread']), true);
  assert.equal(isClassFoodName(['Fruit juice'], ['Cranberry juice cocktail'], ['cranberry', 'juice', 'cocktail']), true);
  assert.equal(isClassFoodName(['Tomato'], ['Tomatoes, Canned'], ['canned', 'tomatoes']), false);
});
test('contained-class T1: an unreviewed class FoodName fails, a reviewed one passes', () => {
  assert.match(containedClassTests({ ...base, baseline: {} }).join(' '), /T1/);
  assert.deepEqual(containedClassTests({ ...base, baseline: cc }), []);
});
test('contained-class T2: a mix or a second local name fails unless reviewed', () => {
  assert.match(containedClassTests({ ...base, rawLocalNames: ['GUAVA JAM', 'GUAVA JELLY'], baseline: cc }).join(' '), /T2/);
  assert.match(containedClassTests({ ...base, rawLocalNames: ['Bread and rolls'], baseline: cc }).join(' '), /T2/);
  assert.deepEqual(containedClassTests({ ...base, rawLocalNames: ['GUAVA JAM', 'GUAVA JELLY'], baseline: { ...cc, class_one_food: { [base.rowId]: 'test' } } }), []);
  assert.deepEqual(containedClassTests({ ...base, rawLocalNames: ['Salsa,process=Preservation with substances / ingredients'], baseline: cc }), []);
});
test('contained-class T3: raw state or basis that contradicts the page form fails', () => {
  assert.match(containedClassTests({ ...base, baseline: cc, rawRows: [{ FoodStateName: 'Raw', ResultBasisName: 'As is' }] }).join(' '), /T3.*Raw/);
  assert.match(containedClassTests({ ...base, baseline: cc, rawRows: [{ FoodStateName: 'Unknown', ResultBasisName: 'Dry weight' }] }).join(' '), /T3.*Dry weight/);
  assert.deepEqual(containedClassTests({ ...base, baseline: cc, rawRows: [{ FoodStateName: 'Unknown', ResultBasisName: 'As consumed' }] }), []);
});
