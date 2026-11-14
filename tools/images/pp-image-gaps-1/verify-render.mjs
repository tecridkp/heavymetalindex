import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { renderToString } from 'preact-render-to-string';
import yaml from 'js-yaml';
import { compileString } from 'sass';
const root=process.cwd(), dir=path.join(root,'data/design/pp-image-gaps-1/preview');fs.mkdirSync(dir,{recursive:true});
const bundle=path.join(dir,'hero-component.mjs');
await build({entryPoints:['quartz/components/HeroBand.tsx'],outfile:bundle,bundle:true,platform:'node',format:'esm',packages:'external',loader:{'.scss':'text'},plugins:[{name:'keep-registry-reader-location',setup(b){b.onResolve({filter:/hero-images\.mjs$/},()=>({path:path.join(root,'tools/lib/hero-images.mjs'),external:true}));}}]});
const Hero=(await import(pathToFileURL(bundle))).default();
const registry=JSON.parse(fs.readFileSync('data/design/page-hero-images.json','utf8'));
const done=JSON.parse(fs.readFileSync('data/design/pp-image-gaps-1/queue.json','utf8')).queue.filter(x=>x.status==='done');
const css=compileString(fs.readFileSync('quartz/components/styles/heroBand.scss','utf8')+'\n'+fs.readFileSync('quartz/styles/article-layout.scss','utf8')).css;
fs.writeFileSync(path.join(dir,'hero.css'),css);
const make=(slug,fm)=>renderToString(Hero({fileData:{slug,frontmatter:fm},allFiles:[],tree:{type:'root',children:[]}}));
for(const x of done){
 const text=fs.readFileSync(`wiki/products/${x.slug}.md`,'utf8');const fm=yaml.load(text.split(/^---\s*$/m)[1]);
 const html=make('products/'+x.slug,fm);const assignment=registry.pages['products/'+x.slug];
 assert(html.includes(`src="${assignment.hero_image}"`),`Registry not used: ${x.slug}`);
 const escaped=assignment.hero_image_alt.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');assert(html.includes(`alt="${escaped}"`),`Wrong alt: ${x.slug}`);
 fs.writeFileSync(path.join(dir,x.slug+'.html'),`<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><title>${x.slug} hero preview</title><link rel="stylesheet" href="hero.css"><style>body{margin:0;font-family:Arial,sans-serif}*{box-sizing:border-box}a{color:inherit}h1{font-family:Georgia,serif;font-weight:400}</style>${html}`);
}
const original='\/static/heroes/rice-grain-flour-noodles-cakes.webp';
const rice=make('ingredients/rice',{title:'Rice',presentation_lock:'rice-2026-10-19',hero_image:'/static/heroes/never-use.webp'});assert(rice.includes(original));assert(!rice.includes('never-use'));
const metal=make('metals/lead',{title:'Lead',hero_image:'/static/heroes/lead-food-soil-water.webp',hero_image_alt:'Original lead alt'});assert(metal.includes('alt="Original lead alt"'));
fs.writeFileSync('data/design/pp-image-gaps-1/render-verification.json',JSON.stringify({status:'PASS',checked:done.length,checks:['actual HeroBand SSR uses registered product src and alt despite old frontmatter','locked Rice hero unchanged','non-product hero frontmatter remains authoritative'],previewDirectory:dir},null,2)+'\n');
console.log(`PASS: ${done.length} product heroes rendered with registry assignments; Rice lock and non-product assignment retained.`);
