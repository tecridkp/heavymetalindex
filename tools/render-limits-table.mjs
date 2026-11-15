#!/usr/bin/env node
// Reusable, server-rendered limits table. Changes only its delimited page section.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const readable = s => s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2').replace(/<[^>]+>/g,'');
const rich = s => s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_,target,label) => `<a href="../${escape(target)}">${escape(label)}</a>`);
export function renderLimits(data) {
 const COLS = {
  metal: 'Metal and species',
  form: 'Form',
  limit: 'Limit (µg/kg)',
  provision: 'Provision',
  notes: 'Scope and notes',
};

 const groups=data.groups;
 const rowMap=new Map(data.rows.map(r=>[r.id,r]));
 const header=g=>{
  const instruments=g.instruments.map(x=>`<a href="../${escape(x.target)}">${escape(x.label)}</a>`).join(' · ');
  return `<tr data-limits-group="${escape(g.id)}"><th colspan="5" scope="colgroup">${rich(g.jurisdiction)}${instruments?' · '+instruments:''}${g.status?' · '+escape(g.status):''} ${g.citations.map(rich).join('')}</th></tr>`;
 };
 const row=(r,g)=>{
  const inst=readable(r.instrument);
  const provision=g.instruments.length?inst.slice(inst.indexOf(', ')+2):rich(r.instrument);
  const numeric=r.unit!=='n/a';
  const value=numeric?Number(r.value)*(r.unit==='mg/kg'?1000:1):r.value;
  const native=r.unit==='mg/kg'?` <details class="limits-original-note"><summary aria-label="Original value and unit for ${escape(r.metal)} ${escape(r.form)}">ⓘ</summary><span class="limits-original">${escape(r.value)} mg/kg</span></details>`:'';
  const note=(!g.status?escape(r.status)+'. ':'')+escape(r.basis);
  return `<tr data-limit-id="${r.id}"><th scope="row" data-label="${COLS.metal}">${escape(r.metal)}</th><td data-label="${COLS.form}">${escape(r.form)}</td><td class="limits-value" data-label="${COLS.limit}">${escape(value)}${native}</td><td data-label="${COLS.provision}">${provision}${g.row_citations?' '+rich(r.citation):''}</td><td data-label="${COLS.notes}">${note}</td></tr>`;
 };
 let html='<div class="hmi-table-scroll hmi-limits-table" role="region" aria-label="Limits by jurisdiction" tabindex="0"><table class="hmi-evidence-table"><caption>Limits by jurisdiction. Numeric limits are in µg/kg; ⓘ retains each converted original value. Non-numeric entries have no concentration unit (n/a). Product basis and exclusions are specific to each row.</caption><colgroup><col style="width:15%"><col style="width:14%"><col style="width:13%"><col style="width:16%"><col style="width:42%"></colgroup><thead><tr><th scope="col">'+COLS.metal+'</th><th scope="col">'+COLS.form+'</th><th scope="col">'+COLS.limit+'</th><th scope="col">'+COLS.provision+'</th><th scope="col">'+COLS.notes+'</th></tr></thead><tbody>';
 groups.forEach(g=>{
  html+=header(g);
  const contrast=new Set(g.contrast_row_ids??[]);
  const records=g.row_ids.map(id=>{if(!rowMap.has(id))throw Error(`Unknown row ${id}`);return rowMap.get(id);});
  html+=records.filter(r=>!contrast.has(r.id)).map(r=>row(r,g)).join('');
  if(contrast.size){html+=`<tr data-limits-contrast="true"><th colspan="5" scope="colgroup">${escape(g.contrast_label)}</th></tr>`;html+=records.filter(r=>contrast.has(r.id)).map(r=>row(r,g)).join('');}
 });
 const mobile = html+'</tbody></table></div>';
 // Both presentations share the same records and grouping. Keep the approved
 // five-field mobile table intact; only the desktop table folds fields.
 const desktopRow=(r,g)=>{
  const inst=readable(r.instrument);
  const provision=g.instruments.length?inst.slice(inst.indexOf(', ')+2):rich(r.instrument);
  const numeric=r.unit!=='n/a';
  const value=numeric?Number(r.value)*(r.unit==='mg/kg'?1000:1):r.value;
  const original=r.unit==='mg/kg'?`<span class="limits-native">${escape(r.value)} mg/kg</span>`:'';
  const note=(!g.status?escape(r.status)+'. ':'')+escape(r.basis);
  return `<tr data-limit-id="${escape(r.id)}"><th scope="row"><strong>${escape(r.metal)}</strong><span class="limits-form">${escape(r.form)}</span></th><td class="limits-amount"><strong>${escape(value)}</strong><span class="limits-unit">${numeric?'µg/kg':'n/a'}</span>${original}</td><td>${note}<span class="limits-provision">${provision}${g.row_citations?' '+rich(r.citation):''}</span></td></tr>`;
 };
 const desktopGroups=groups.map(g=>{
  const contrast=new Set(g.contrast_row_ids??[]);
  const records=g.row_ids.map(id=>rowMap.get(id));
  return header(g).replace('colspan="5"','colspan="3"')
   +records.filter(r=>!contrast.has(r.id)).map(r=>desktopRow(r,g)).join('')
   +(contrast.size?`<tr data-limits-contrast="true"><th colspan="3" scope="colgroup">${escape(g.contrast_label)}</th></tr>`+records.filter(r=>contrast.has(r.id)).map(r=>desktopRow(r,g)).join(''):'');
 }).join('');
 const caption=mobile.match(/<caption>(.*?)<\/caption>/s)[1];
 const desktop=`<div class="hmi-limits-desktop"><table class="hmi-evidence-table"><caption>${caption}</caption><colgroup><col style="width:25%"><col style="width:22%"><col style="width:53%"></colgroup><thead><tr><th scope="col">Metal and form</th><th scope="col">Limit</th><th scope="col">Scope and provision</th></tr></thead><tbody>${desktopGroups}</tbody></table></div>`;
 return `<div class="limits-mobile">${mobile}</div>${desktop}`;
}
export function updateLimits(dataPath,pagePath,check=false) {
 const data=JSON.parse(fs.readFileSync(dataPath,'utf8'));
 const page=fs.readFileSync(pagePath,'utf8');
 const start=page.indexOf('The binding limits',page.indexOf('## Limits by market'));
 const end=page.indexOf('<!-- END: hmi-product-crosswalk -->',start);
 if(start<0||end<0) throw Error('Limits boundaries not found');
 const next=page.slice(0,start)+data.intro+'\n\n'+renderLimits(data)+'\n\n'+data.follow_up+'\n\n'+page.slice(end);
 if(check && next!==page) throw Error('Generated Limits section is stale');
 if(!check)fs.writeFileSync(pagePath,next);
 return next;
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2).filter(a=>a!=='--check');
 updateLimits(args[0]??'data/evidence/limits/infant-formula-powder-non-soy.json',args[1]??'wiki/products/infant-formula-powder-non-soy.md',process.argv.includes('--check'));
}
