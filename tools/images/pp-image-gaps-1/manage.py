#!/usr/bin/env python3
"""Export built-in ImageGen masters, register assets, and update the brief result."""
import argparse, datetime, hashlib, json, pathlib, struct, subprocess, tempfile
from xml.sax.saxutils import escape
ROOT = pathlib.Path(__file__).resolve().parents[3]
STATE = ROOT / 'data/design/pp-image-gaps-1/queue.json'
RESULT = pathlib.Path('/Users/kmfp/AgentBridge/logs/pp-image-gaps-codex-1.result')
COMMON = 'Use case: photorealistic-natural. Decorative Heavy Metal Index website hero, editorial photographic still life. Panoramic 3:1, objects in center-right, dark soft-focus left half for white title copy. Charcoal work surface, restrained natural side light, muted earth colors with burgundy undertones, premium scientific publication style. No people, text, labels, brands, diagrams, warning signs or watermark. Conceptual context only, no visible contamination or analytical results. Scene:'
def sha(p): return hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
def read(): return json.loads(STATE.read_text())
def save(s): STATE.write_text(json.dumps(s, indent=2)+'\n')
def report(s, final=None):
 done=[x for x in s['queue'] if x['status']=='done']; failed=[x for x in s['queue'] if x['status']=='failed']
 lines=['PP-IMAGE-GAPS-CODEX-1', 'Updated: '+datetime.datetime.now().astimezone().isoformat(), 'Worktree: '+str(ROOT), 'Branch: hmi/pp-images-1', 'Base: 0fb8d5b5b', f'Counts: done {len(done)}, skipped {len(s["skipped"])}, failed {len(failed)}, remaining {len(s["queue"])-len(done)-len(failed)}', 'Batch commits:']
 lines += [f'  Batch {c["batch"]}: {c["sha"]} ({c["count"]} images)' for c in s['commits']] or ['  none yet']
 lines += ['Slugs done:']+[x['slug'] for x in done]+['Sample image paths (up to 5):']+[str(ROOT/x['path']) for slug in ['infant-formula-powder-non-soy','baby-cereals-dry-rice-based','baby-wipes','dairy-condensed-evaporated','all-purpose-cleaners'] for x in done if x['slug']==slug][:5]
 lines += ['Scope/provenance: data/design/pp-image-gaps-1/queue.json; data/design/image-batch-95.json onward.', 'No page prose, ingredient files, existing image bytes, credentials, pushes, PRs, merges or deployments changed.']
 lines += [final or s.get('blocker') or 'IN PROGRESS']
 RESULT.write_text('\n'.join(lines)+'\n')
def export(s, slug, master, scene, alt, prompt=None):
 x=next(x for x in s['queue'] if x['slug']==slug)
 assert x['status']=='pending',x['status']
 master=pathlib.Path(master); b=master.read_bytes(); assert b[:8]==b'\x89PNG\r\n\x1a\n'
 w,h=struct.unpack('>II',b[16:24]); assert w>=2164 and h>=721, f'Insufficient master resolution: {w}x{h}'
 cw=min(w,int(h*2164/721)); ch=int(cw*721/2164)
 assert cw>=2164 and ch>=721
 url='/static/heroes/product-'+slug+'-editorial.webp'; out=ROOT/('quartz'+url); assert not out.exists(),out
 desc=escape(alt); title=escape(slug.replace('-', ' ')+' product category')
 xmp=f'''<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"><dc:description><rdf:Alt><rdf:li xml:lang="x-default">{desc}</rdf:li></rdf:Alt></dc:description><dc:creator><rdf:Seq><rdf:li>Heavy Metal Index</rdf:li></rdf:Seq></dc:creator><dc:subject><rdf:Bag><rdf:li>{title}</rdf:li><rdf:li>Editorial still life</rdf:li></rdf:Bag></dc:subject><Iptc4xmpExt:DigitalSourceType rdf:resource="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"/></rdf:Description></rdf:RDF></x:xmpmeta>'''
 with tempfile.TemporaryDirectory(dir=ROOT/'data/design/pp-image-gaps-1') as d:
  d=pathlib.Path(d); (d/'metadata.xmp').write_text(xmp)
  subprocess.run(['cwebp','-quiet','-q','85','-crop',str((w-cw)//2),str((h-ch)//2),str(cw),str(ch),'-resize','2164','721',str(master),'-o',str(d/'image.webp')],check=True)
  subprocess.run(['webpmux','-set','xmp',str(d/'metadata.xmp'),str(d/'image.webp'),'-o',str(out)],check=True,capture_output=True)
 batch=95+sum(y['status']=='done' for y in s['queue'])//25
 rec={'slug':slug,'path':str(out.relative_to(ROOT)),'url':url,'original':master.name,'originalArchive':str(master),'originalSha256':sha(master),'originalWidth':w,'originalHeight':h,'prompt':prompt or COMMON+' '+scene,'scene':scene,'width':2164,'height':721,'format':'webp','quality':85,'sha256':sha(out),'bytes':out.stat().st_size,'creditText':'Heavy Metal Index','digitalSourceType':'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia','pages':{'products/'+slug:{'hero_image':url,'hero_image_alt':alt,'override_frontmatter':True}}}
 manifest=ROOT/f'data/design/image-batch-{batch:02d}.json'
 m=json.loads(manifest.read_text()) if manifest.exists() else {'order':'PP-IMAGE-GAPS-CODEX-1','batch':batch,'generationDate':str(datetime.date.today()),'generator':'Codex built-in image_gen tool','styleDocument':'docs/IMAGE-STYLE.md','commonPrompt':COMMON,'interpretation':'Conceptual editorial still lifes; not photographs of tested samples or analytical evidence.','assets':[]}
 m['assets'].append(rec); m['pageCount']=len(m['assets']); m['uniqueNewAssetCount']=len(m['assets']); manifest.write_text(json.dumps(m,indent=2)+'\n')
 rp=ROOT/'data/design/page-hero-images.json'; registry=json.loads(rp.read_text()); registry['assets'][url]=rec['sha256']; registry['pages']['products/'+slug]=rec['pages']['products/'+slug]; rp.write_text(json.dumps(registry,indent=2)+'\n')
 x.update(status='done',path=rec['path'],master=str(master),batch=batch,alt=alt,visual_review='pending'); save(s); report(s)
 print(json.dumps({'slug':slug,'path':str(out),'bytes':rec['bytes'],'batch':batch}))
p=argparse.ArgumentParser();p.add_argument('action',choices=['export','report','blocked','commit','review']);p.add_argument('--slug');p.add_argument('--master');p.add_argument('--scene');p.add_argument('--alt');p.add_argument('--prompt');p.add_argument('--reason');p.add_argument('--sha');a=p.parse_args();s=read()
if a.action=='export': export(s,a.slug,a.master,a.scene,a.alt,a.prompt)
elif a.action=='blocked': s['blocker']='BLOCKED: '+a.reason;save(s);report(s)
elif a.action=='commit':
 done=[x for x in s['queue'] if x['status']=='done']; n=len(s['commits']); count=len(done)-sum(c['count'] for c in s['commits']); s['commits'].append({'batch':n+1,'sha':a.sha,'count':count});save(s);report(s)
elif a.action=='review':
 next(x for x in s['queue'] if x['slug']==a.slug)['visual_review']=a.reason;save(s);report(s)
else: report(s)
