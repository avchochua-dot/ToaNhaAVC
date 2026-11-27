"""Create complete and incremental V17 offline distributions after QA passes."""
from pathlib import Path
import json,hashlib,zipfile
ROOT=Path(__file__).resolve().parents[1];BASE=ROOT.parent/'project_v16';OUT=ROOT.parent/'output';OUT.mkdir(exist_ok=True)
def files(root):
 for p in root.rglob('*'):
  rel=p.relative_to(root)
  if any(x in {'.openai','site','__pycache__','.git'} for x in rel.parts) or p.is_symlink() or not p.is_file():continue
  if p.suffix=='.log' or p.name in {'fire-first.json','fire-test-result-before.json'}:continue
  yield rel,p
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
result=json.loads((ROOT/'checks/fire-test-result.json').read_text());assert result['passed']
manifest=[]
for rel,p in files(ROOT):
 if rel.name=='CAP_NHAT_V17_MANIFEST.json':continue
 old=BASE/rel
 if not old.exists() or sha(old)!=sha(p):manifest.append({'path':str(rel),'bytes':p.stat().st_size,'sha256':sha(p),'action':'replace' if old.exists() else 'add'})
manifest.sort(key=lambda r:r['path'])
(ROOT/'CAP_NHAT_V17_MANIFEST.json').write_text(json.dumps({'from':'V16','to':'V17','files':manifest,'delete':[],'apply':'Copy all incremental ZIP files over an extracted V16, preserving directories.'},ensure_ascii=False,indent=2))
all_files=list(files(ROOT));oversize=[str(rel) for rel,p in all_files if p.stat().st_size>=25*1024*1024];assert not oversize,oversize
def write(name,items):
 dest=OUT/name
 with zipfile.ZipFile(dest,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=7,allowZip64=True) as z:
  for rel,p in items:z.write(p,str(rel),compress_type=zipfile.ZIP_STORED if p.suffix.lower() in {'.jpg','.png','.pdf'} else zipfile.ZIP_DEFLATED)
 with zipfile.ZipFile(dest) as z:assert z.testzip() is None
 return {'file':str(dest),'bytes':dest.stat().st_size,'sha256':sha(dest),'entries':len(items)}
changed={r['path'] for r in manifest}|{'CAP_NHAT_V17_MANIFEST.json'}
outputs=[write('Tru_so_A_Vuong_3D_V17_GitHub.zip',all_files),write('Cap_nhat_V16_len_V17.zip',[(rel,p) for rel,p in all_files if str(rel) in changed])]
# Verify applying a patch yields the same current file tree, without copying
# hundreds of megabytes or relying on timestamps.
for rel,p in all_files:
 if str(rel) not in changed:assert (BASE/rel).exists() and sha(BASE/rel)==sha(p),str(rel)
(OUT/'AVuong_V17_packages.json').write_text(json.dumps({'files':outputs,'individualFilesUnder25MiB':True,'incrementalFileSetVerified':True},ensure_ascii=False,indent=2))
print(json.dumps(outputs,ensure_ascii=False,indent=2))
