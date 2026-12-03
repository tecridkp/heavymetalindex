import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const state=JSON.parse(fs.readFileSync('data/design/pp-image-gaps-1/queue.json','utf8'));
const registry=JSON.parse(fs.readFileSync('data/design/page-hero-images.json','utf8'));
const base=JSON.parse(execFileSync('git',['show','origin/main:data/design/page-hero-images.json'],{encoding:'utf8',maxBuffer:8e6}));
const superseded=new Set(fs.existsSync('data/design/pp-image-gaps-2/wiring.json')?JSON.parse(fs.readFileSync('data/design/pp-image-gaps-2/wiring.json','utf8')).wired.map(w=>w.slug):[]);
const done=state.queue.filter(x=>x.status==='done'&&!superseded.has('products/'+x.slug));
const allowed=new Set(state.queue.filter(x=>x.status==='done').map(x=>'products/'+x.slug));
const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const hashes=new Set();
for(const [page,rec] of Object.entries(base.pages)) if(!allowed.has(page)&&!superseded.has(page)) assert.deepEqual(registry.pages[page],rec,`Unrelated assignment changed: ${page}`);
for(const [url,h] of Object.entries(base.assets)) assert.equal(registry.assets[url],h,`Original asset hash changed: ${url}`);
for(const x of done){
 assert(!state.retired_exclusions.includes(x.slug));assert(!state.held_exclusions.includes(x.slug));
 const rec=registry.pages['products/'+x.slug];assert.equal(rec.hero_image,'/'+x.path.replace(/^quartz\//,''));assert.equal(rec.hero_image_alt,x.alt);
 const h=hash(x.path);assert.equal(registry.assets[rec.hero_image],h);assert(!hashes.has(h),'Duplicate image bytes');hashes.add(h);
 const info=execFileSync('webpinfo',[x.path],{encoding:'utf8'});assert.match(info,/Canvas size 2164 x 721/);assert.match(info,/No error detected/);assert.match(info,/Alpha: 0/);assert.match(info,/XMP: 1/);
 const metadata=execFileSync('webpmux',['-get','xmp',x.path,'-o','-'],{encoding:'utf8',stdio:['ignore','pipe','pipe']});assert.match(metadata,/Heavy Metal Index/);assert.match(metadata,/trainedAlgorithmicMedia/);
 const manifest=JSON.parse(fs.readFileSync(`data/design/image-batch-${x.batch}.json`,'utf8'));const a=manifest.assets.find(a=>a.slug===x.slug);assert.equal(a.sha256,h);assert.equal(a.quality,85);assert.equal(a.prompt.startsWith(manifest.commonPrompt+' '),true);assert.equal(a.originalSha256,hash(a.originalArchive));assert(a.originalWidth>=2164&&a.originalHeight>=721);
 assert(fs.statSync(x.path).size<256000,`Large asset requires review: ${x.slug}`);
}
const originalAssetChanges=execFileSync('git',['diff','origin/main','--name-only','--diff-filter=MDR','--','quartz/static/heroes'],{encoding:'utf8'});assert.equal(originalAssetChanges,'','Original hero asset bytes/paths must remain untouched');
const prose=execFileSync('git',['diff','origin/main','--name-only','--','wiki'],{encoding:'utf8'});assert.equal(prose,'','Wiki files must remain untouched');
const result={date:new Date().toISOString(),checked:done.length,uniqueAssets:hashes.size,untouchedAssignments:Object.keys(base.pages).length-allowed.size,checks:'Registry/hash/format/dimensions/opaque/XMP/source resolution/prompt prefix/provenance/exclusions/unique bytes/file size/no wiki edits',visualReviewRequired:done.filter(x=>!x.visual_review?.startsWith('pass')).map(x=>x.slug),status:'PASS'};
fs.writeFileSync('data/design/pp-image-gaps-1/verification.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
