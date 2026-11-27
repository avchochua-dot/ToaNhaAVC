"""Package the V18 application and the V17 incremental update, without preview files."""
from pathlib import Path
import json,hashlib,zipfile
ROOT=Path(__file__).resolve().parents[1];BASE=ROOT.parent/'project_v17';OUT=ROOT.parent/'output';OUT.mkdir(exist_ok=True)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def files(root):
 for p in root.rglob('*'):
  rel=p.relative_to(root)
  if any(x in {'.openai','site','__pycache__','.git'} for x in rel.parts) or p.is_symlink() or not p.is_file():continue
  if p.suffix=='.log':continue
  yield rel,p
assert json.loads((ROOT/'checks/desktop-v18.json').read_text())['passed']
assert json.loads((ROOT/'checks/fire-test-result.json').read_text())['passed']
manifest=[]
for rel,p in files(ROOT):
 if rel.name=='CAP_NHAT_V18_MANIFEST.json':continue
 old=BASE/rel
 if not old.exists() or sha(old)!=sha(p):manifest.append({'path':str(rel),'bytes':p.stat().st_size,'sha256':sha(p),'action':'replace' if old.exists() else 'add'})
manifest.sort(key=lambda x:x['path'])
(ROOT/'CAP_NHAT_V18_MANIFEST.json').write_text(json.dumps({'from':'V17','to':'V18','files':manifest,'delete':[],'apply':'Giải nén và chép toàn bộ nội dung lên thư mục V17, giữ đúng các thư mục con.'},ensure_ascii=False,indent=2))
all_files=list(files(ROOT));assert all(p.stat().st_size<25*1024*1024 for _,p in all_files)
changed={x['path'] for x in manifest}|{'CAP_NHAT_V18_MANIFEST.json'}
def archive(name,items):
 dest=OUT/name
 with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED,compresslevel=7,allowZip64=True) as z:
  for rel,p in items:z.write(p,str(rel),compress_type=zipfile.ZIP_STORED if p.suffix.lower() in {'.jpg','.png','.pdf'} else zipfile.ZIP_DEFLATED)
 with zipfile.ZipFile(dest) as z:assert z.testzip() is None
 return {'path':str(dest),'bytes':dest.stat().st_size,'files':len(items),'sha256':sha(dest)}
# Every release file is either supplied by the patch or identical to its V17 file.
for rel,p in all_files:
 if str(rel) not in changed:assert (BASE/rel).exists() and sha(BASE/rel)==sha(p),rel
outputs=[archive('Cap_nhat_V17_len_V18.zip',[(r,p) for r,p in all_files if str(r) in changed]),archive('Tru_so_A_Vuong_3D_V18_GitHub.zip',all_files)]
(OUT/'AVuong_V18_packages.json').write_text(json.dumps({'artifacts':outputs,'allFilesUnder25MiB':True,'patchEquivalent':True},ensure_ascii=False,indent=2))
print(json.dumps(outputs,ensure_ascii=False,indent=2))
