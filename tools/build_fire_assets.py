"""Offline Q2.8 source catalogue. Build only; Python is not needed by the viewer.
Usage: python tools/build_fire_assets.py --sources ../upload --notes docs/pccc
"""
from pathlib import Path
import argparse,json,re,hashlib,fitz
ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--sources',type=Path,required=True);p.add_argument('--force',action='store_true');p.add_argument('--notes',type=Path,default=ROOT/'docs/pccc');a=p.parse_args()
names={};codes={};issues={}
for note in sorted(a.notes.glob('*.md')):
 for line in note.read_text().splitlines():
  c=[x.strip().replace('**','') for x in line.split('|')[1:-1]]
  if len(c)>=4 and c[0].isdigit() and re.fullmatch(r'\d{3}',c[1]) and re.match(r'(TN|BC|CC|CCK|EX|HK|SĐTN|KL)-',c[2]):
   n=int(c[1]);codes[n]=c[2];names[n]=c[3]
  if c and re.fullmatch(r'F-RFI-\d{3}',c[0]) and len(c)>1:
   key=c[0];issues[key]={'id':key,'text':' · '.join(c[1:]),'noteFile':note.name,'status':'Cần đối chiếu theo hồ sơ; xem ghi nhận cập nhật'}
for n in range(6,11):codes[n]=f'MBTT-{n-5:02}';names[n]='Tổng thể / ngăn cháy / tiếp cận cứu hỏa'
codes[12]='TN-01';names[12]='Khoảng cách thoát nạn tầng hầm'
out=ROOT/'images/fire';out.mkdir(parents=True,exist_ok=True);refs=[];manifest=[]
for part,(start,end) in enumerate([(1,12),(13,25),(26,39),(40,52),(53,68),(69,91),(92,115),(116,135)],1):
 files=list(a.sources.glob(f'*PCCC_phan{part:02}_*.pdf'));assert len(files)==1,files
 doc=fitz.open(files[0]);assert len(doc)==end-start+1
 manifest.append({'part':part,'filename':files[0].name,'start':start,'end':end,'sha256':hashlib.sha256(files[0].read_bytes()).hexdigest()})
 for j,page in enumerate(doc):
  n=start+j
  for suffix,width,quality in [('',1400,74),('-hd',3000 if n!=135 else 5600,80)]:
   dest=out/f'F-{n:03}{suffix}.jpg'
   if a.force or not dest.exists():
    pix=page.get_pixmap(matrix=fitz.Matrix(width/page.rect.width,width/page.rect.width))
    if n==75:
     from PIL import Image
     Image.frombytes('RGB',[pix.width,pix.height],pix.samples).rotate(180).save(dest,quality=quality)
    else:pix.save(str(dest),jpg_quality=quality)
  refs.append({'name':names.get(n,'Trang bìa / phân chương PCCC'),'pages':f'Q2.8 · {n:03}/135'+(' · '+codes[n] if n in codes else ''),'kind':'PCCC','mepRef':f'F{n}','fireRef':n,'code':codes.get(n),'img':f'./images/fire/F-{n:03}.jpg','hi':f'./images/fire/F-{n:03}-hd.jpg','sourcePart':part})
 print('Part',part,'done',flush=True)
(ROOT/'js/fire-refs.js').write_text('// Complete offline Q2.8: 135 source pages.\nREFS.push(...'+json.dumps(refs,ensure_ascii=False,separators=(',',':'))+');\n')
(ROOT/'docs/pccc/source-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
(ROOT/'docs/pccc/issues.json').write_text(json.dumps(list(issues.values()),ensure_ascii=False,indent=2))
(ROOT/'js/fire-source-notes.js').write_text('const FIRE_SOURCE_NOTES='+json.dumps({'issues':list(issues.values()),'parts':manifest},ensure_ascii=False,separators=(',',':'))+';\n')
