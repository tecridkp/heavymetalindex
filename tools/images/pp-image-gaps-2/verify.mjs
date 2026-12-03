// Verifies the HMI-HEROES-FULL set (image-batch-110): registry wiring, hashes, dimensions, metadata, prompt prefix, no wiki edits, held pages untouched.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const batch = JSON.parse(fs.readFileSync('data/design/image-batch-110.json', 'utf8'));
const wiring = JSON.parse(fs.readFileSync('data/design/pp-image-gaps-2/wiring.json', 'utf8'));
const registry = JSON.parse(fs.readFileSync('data/design/page-hero-images.json', 'utf8'));
const hash = p => createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const seen = new Set();
for (const a of batch.assets) {
  const slug = a.slug; assert(fs.existsSync(a.path), `missing ${a.path}`);
  assert(/^\/static\/heroes\/[a-z0-9-]+\.webp$/.test(a.url), `bad url ${a.url}`);
  const rec = registry.pages[slug];
  assert.equal(rec.hero_image, a.url); assert(rec.hero_image_alt && rec.hero_image_alt.length > 20);
  if (slug.startsWith('products/')) assert.equal(rec.override_frontmatter, true);
  const h = hash(a.path); assert.equal(h, a.sha256); assert.equal(registry.assets[a.url], h); assert(!seen.has(h), 'duplicate bytes'); seen.add(h);
  const info = execFileSync('webpinfo', [a.path], { encoding: 'utf8' });
  assert.match(info, /Canvas size 2164 x 721/); assert.match(info, /No error detected/); assert.match(info, /Alpha: 0/); assert.match(info, /XMP: 1/);
  const xmp = execFileSync('webpmux', ['-get', 'xmp', a.path, '-o', '-'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  assert.match(xmp, /Heavy Metal Index/); assert.match(xmp, /trainedAlgorithmicMedia/);
  assert(a.prompt.startsWith(batch.commonPrompt + ' '), 'prompt prefix');
  assert(fs.statSync(a.path).size < 256000, `large asset ${slug}`);
}
for (const hld of wiring.hold) assert.notEqual(registry.pages[hld.slug]?.hero_image, hld.hero_image, `held page wired: ${hld.slug}`);
const wikiEdits = execFileSync('git', ['diff', 'origin/main', '--name-only', '--', 'wiki'], { encoding: 'utf8' }); assert.equal(wikiEdits, '', 'wiki must stay untouched');
console.log(JSON.stringify({ checked: batch.assets.length, uniqueAssets: seen.size, held: wiring.hold.length, status: 'PASS' }, null, 2));
