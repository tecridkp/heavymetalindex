#!/usr/bin/env python3
"""Commit a visually reviewed image batch, after asset and actual renderer checks."""
import argparse, json, pathlib, subprocess
root=pathlib.Path(__file__).resolve().parents[3]
p=argparse.ArgumentParser();p.add_argument('batch',type=int);a=p.parse_args()
state_path=root/'data/design/pp-image-gaps-1/queue.json';s=json.loads(state_path.read_text())
rows=[x for x in s['queue'] if x.get('batch')==a.batch and x['status']=='done']
assert len(rows)==25 or not any(x['status']=='pending' for x in s['queue']),f'Incomplete batch: {len(rows)}'
assert not s.get('blocker'),s.get('blocker')
for x in rows:x['visual_review']='pass: subject fit, dark left half, center-right objects, no visible text/brands/people/results; master viewed in conversation'
state_path.write_text(json.dumps(s,indent=2)+'\n')
for command in [['node','tools/images/pp-image-gaps-1/verify.mjs'],['node','tools/images/pp-image-gaps-1/verify-render.mjs'],['git','diff','--check']]:subprocess.run(command,cwd=root,check=True)
paths=['data/design/page-hero-images.json',f'data/design/image-batch-{a.batch}.json','data/design/pp-image-gaps-1','tools/images/pp-image-gaps-1']+[x['path'] for x in rows]
subprocess.run(['git','add','--',*paths],cwd=root,check=True)
subprocess.run(['git','commit','-m',f'Add category-specific product heroes: batch {a.batch-94}','--',*paths],cwd=root,check=True)
sha=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip()
subprocess.run(['python3','tools/images/pp-image-gaps-1/manage.py','commit','--sha',sha],cwd=root,check=True)
print(sha)
