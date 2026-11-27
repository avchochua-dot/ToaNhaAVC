"""Package V19 and a verified incremental V18 update."""
from pathlib import Path
import hashlib,json,zipfile
ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT.parent/'project_v18'
OUT=ROOT.parent/'output';OUT.mkdir(exist_ok=True)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def files(root):
 for p in root.rglob('*'):
  rel=p.relative_to(root)
  if any(x in {'.openai','site','__pycache__','.git'} for x in rel.parts) or p.is_symlink() or not p.is_file() or p.suffix=='.log':continue
  yield rel,p
assert json.loads((ROOT/'checks/device-search-v19.json').read_text())['passed']
# Every inherited technical, geometry, drawing and progress asset is identical.
for directory in ['js','css','images','docs','schedule']:
 for rel,old in files(BASE/directory):
  if str(Path(directory)/rel) in {'js/desktop.js'}:continue
  assert sha(ROOT/directory/rel)==sha(old),(directory,rel)
changed=[]
for rel,p in files(ROOT):
 if rel.name=='CAP_NHAT_V19_MANIFEST.json':continue
 old=BASE/rel
 if not old.exists() or sha(p)!=sha(old):changed.append({'path':str(rel),'bytes':p.stat().st_size,'sha256':sha(p),'action':'replace' if old.exists() else 'add'})
changed.sort(key=lambda x:x['path'])
manifest={'from':'V18','to':'V19','files':changed,'delete':[],'apply':'Giải nén và chép toàn bộ nội dung vào thư mục V18, giữ đúng các thư mục con.'}
(ROOT/'CAP_NHAT_V19_MANIFEST.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
items=list(files(ROOT));assert all(p.stat().st_size<25*1024*1024 for _,p in items)
names={x['path'] for x in changed}|{'CAP_NHAT_V19_MANIFEST.json'}
for rel,p in items:
 if str(rel) not in names:assert (BASE/rel).exists() and sha(BASE/rel)==sha(p),rel
def archive(name,selection):
 dest=OUT/name
 with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED,compresslevel=7,allowZip64=True) as z:
  for rel,p in selection:z.write(p,str(rel),compress_type=zipfile.ZIP_STORED if p.suffix.lower() in {'.jpg','.png','.pdf'} else zipfile.ZIP_DEFLATED)
 with zipfile.ZipFile(dest) as z:assert z.testzip() is None
 return {'path':str(dest),'bytes':dest.stat().st_size,'files':len(selection),'sha256':sha(dest)}
artifacts=[archive('Cap_nhat_V18_len_V19.zip',[(r,p) for r,p in items if str(r) in names]),archive('Tru_so_A_Vuong_3D_V19_GitHub.zip',items)]
result={'artifacts':artifacts,'patchEquivalent':True,'inheritedSourceUnchanged':True,'allFilesUnder25MiB':True}
(OUT/'AVuong_V19_packages.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print(json.dumps(result,ensure_ascii=False,indent=2))
