import test from 'node:test'
import assert from 'node:assert/strict'
import { contrastPlace, CONTRAST_STATE_WORDS } from './engine/page/prose.mjs'
import { findRepeats } from './audit-contrast-state-repeat.mjs'

test('contrastPlace drops the repeated state when the form label names it', () => {
  assert.equal(contrastPlace('Raspberries, frozen', 'frozen product, Poland retail/official control'), 'raspberries, frozen, Poland retail/official control')
  assert.equal(contrastPlace('frozen strawberries', 'frozen product, Poland retail/official control'), 'frozen strawberries, Poland retail/official control')
  assert.equal(contrastPlace('frozen celery', 'frozen products, Poland retail/official control'), 'frozen celery, Poland retail/official control')
  assert.equal(contrastPlace('frozen shrimp', 'frozen product (moisture 82%)'), 'frozen shrimp (moisture 82%)')
  assert.equal(contrastPlace('Carrot, dried', 'dried product'), 'carrot, dried')
})

test('contrastPlace keeps the descriptor when the label does not name that state', () => {
  assert.equal(contrastPlace('celery as sold', 'frozen product, Poland retail/official control'), 'celery as sold from frozen product, Poland retail/official control')
  assert.equal(contrastPlace('canned carrot', 'frozen product, Poland retail/official control'), 'canned carrot from frozen product, Poland retail/official control')
  assert.equal(contrastPlace('Raspberries, frozen', 'fresh product, Poland retail/official control'), 'raspberries, frozen from fresh product, Poland retail/official control')
})

test('contrastPlace handles every listed state word', () => {
  for (const s of CONTRAST_STATE_WORDS) {
    assert.equal(contrastPlace(`Food, ${s}`, `${s} product, Region`), `food, ${s}, Region`, s)
    assert.equal(contrastPlace('Food as sold', `${s} product, Region`), `food as sold from ${s} product, Region`, s)
  }
})

test('audit catches frozen from frozen product and other repeated states', () => {
  assert.equal(findRepeats('Raspberries, frozen from frozen product, Poland retail/official control had lead higher').length, 1)
  assert.equal(findRepeats('In another study, frozen shrimp from frozen product (moisture 82%) had inorganic arsenic higher').length, 1)
  for (const s of ['dried', 'processed', 'cooked', 'canned']) {
    assert.equal(findRepeats(`Food, ${s} from ${s} product, Region had lead higher`).length, 1, s)
  }
  assert.equal(findRepeats('<p>Frozen <em>celery</em> from frozen product, Poland</p>').length, 1)
})

test('audit does not flag corrected prose or a different state', () => {
  assert.equal(findRepeats('Raspberries, frozen, Poland retail/official control had lead higher').length, 0)
  assert.equal(findRepeats('Celery as sold from frozen product, Poland retail/official control had lead higher').length, 0)
  assert.equal(findRepeats('Raspberries, frozen from fresh product, Poland retail/official control had lead higher').length, 0)
})
