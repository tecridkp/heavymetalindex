#!/usr/bin/env python3
"""Retain rejected candidate provenance and move only this order's export out of release assets."""
import argparse,json,pathlib
p=argparse.ArgumentParser();p.add_argument('slug');p.add_argument('reason');a=p.parse_args()
root=pathlib.Path(__file__).resolve().parents[3]
state=root/'data/design/pp-image-gaps-1/queue.json';s=json.loads(state.read_text());x=next(x for x in s['queue'] if x['slug']==a.slug)
assert x['status']=='done' and x.get('visual_review')=='pending'
mfile=root/f'data/design/image-batch-{x["batch"]}.json';m=json.loads(mfile.read_text());r=next(v for v in m['assets'] if v['slug']==a.slug)
f=root/r['path'];assert f.name==f'product-{a.slug}-editorial.webp'
dest=root/'data/design/pp-image-gaps-1/preview/discarded'/f.name;dest.parent.mkdir(parents=True,exist_ok=True);assert not dest.exists()
audit=root/'data/design/pp-image-gaps-1/rejected-generations.json';v=json.loads(audit.read_text()) if audit.exists() else [];v.append(dict(r,rejection=a.reason));audit.write_text(json.dumps(v,indent=2)+'\n')
f.rename(dest);m['assets'].remove(r);m['pageCount']=m['uniqueNewAssetCount']=len(m['assets']);mfile.write_text(json.dumps(m,indent=2)+'\n')
x['status']='pending';x['visual_review']='rejected';state.write_text(json.dumps(s,indent=2)+'\n')
print(a.slug+': rejected; original master retained')
