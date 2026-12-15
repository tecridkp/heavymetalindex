import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { formMatchesRaw, parseGemsRows, parseCsv, runCheck, rowKey } from './audit-gems-form-match.mjs';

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
  fs.writeFileSync(path.join(root, 'data', 'evidence', 'gems-form-match.baseline.json'), JSON.stringify({ known_open: {}, suspect: {}, unmapped: extra.unmapped || [] }));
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
