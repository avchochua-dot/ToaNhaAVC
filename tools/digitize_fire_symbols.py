"""Repeatable scan-symbol extraction with explicit registration and review overlays.
Candidates are visual digitisation, not a certified device/address schedule.
Requires OpenCV, numpy, Pillow. Input: existing page renders under --renders.
"""
from pathlib import Path
import cv2,numpy as np,json,argparse
p=argparse.ArgumentParser();p.add_argument('--renders',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args()
root=Path(__file__).resolve().parents[1];a.out.mkdir(parents=True,exist_ok=True)
def load(n):return cv2.imread(str(next(a.renders.glob(f'pccc*/p{n:03}.png'))))
# Pixel anchors: grid 1, grid 5, grid A, grid C, individually registered per plan.
cc={45:[1175,1873,427,1087],46:[738,1618,312,1144],47:[745,1626,312,1144],48:[767,1646,318,1148],49:[752,1627,318,1149],50:[728,1601,311,1141],51:[712,1592,315,1147],52:[619,1501,331,1165],53:[765,1650,314,1145],54:[755,1637,317,1148],55:[747,1627,337,1167],56:[759,1641,319,1151],57:[690,1574,311,1145],58:[742,1621,319,1150]}
bc={26:[1354,2160,494,1254],27:[850,1866,386,1341],28:[853,1875,368,1335],29:[882,1897,360,1315],30:[879,1894,361,1320],31:[832,1847,362,1321],32:[820,1835,358,1316],33:[712,1727,351,1310],34:[887,1902,360,1319],35:[870,1883,367,1325],36:[857,1875,426,1384],37:[864,1879,360,1318],38:[799,1813,359,1318],39:[864,1879,360,1318]}
base=load(46); bbase=load(27)
templates={'conventionalHeat':[load(26)[352:376,431:455]],'pendant':[base[332:345,803:816]],'upright':[base[332:345,816:830]],'smoke':[bbase[453:474,953:974]],'heat':[bbase[1198:1220,1002:1023]]}
data={'method':'Template candidates from scan; registered to grid; XY ±0.15–0.35 m, verify source. Heights/branch routing coordinated illustration.','registration':{'CC':cc,'BC':bc},'sprinklers':{},'detectors':{}}
for family,calibs,kinds in [('sprinklers',cc,['pendant','upright']),('detectors',bc,['smoke','heat'])]:
 for page,cal in calibs.items():
  im=load(page);gray=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);x1,x5,ya,yc=cal;sx=(x5-x1)/23.6;sy=(yc-ya)/22.3
  xlo=max(0,round(x1-(29.5*sx if page in [26,45] else 0)));xhi=round(x5+(4*sx if page in [26,45] else 0));ylo=max(0,round(ya-(4.6*sy if page in [26,45] else 2*sy)));yhi=round(yc+(3*sy if page in [26,45] else 0))
  candidates=[]
  for kind in kinds+(['conventionalHeat'] if page==26 else []):
   for t0 in (templates[kind] if family=='detectors' or page==45 else [np.rot90(t,k).copy() for t in templates[kind] for k in range(4)]):
    t0=cv2.cvtColor(t0,cv2.COLOR_BGR2GRAY);baseScale=sx/({'conventionalHeat':34.15}.get(kind,37.3 if family=='sprinklers' else 43))
    for factor in [.94,1,1.06]:
     t=cv2.resize(t0,None,fx=baseScale*factor,fy=baseScale*factor);h,w=t.shape
     crop=gray[ylo:yhi,xlo:xhi];m=cv2.matchTemplate(crop,t,cv2.TM_CCOEFF_NORMED)
     ys,xs=np.where(m>(.68 if family=='sprinklers' else .63))
     for x,y in zip(xs,ys):candidates.append((float(m[y,x]),x+xlo+w/2,y+ylo+h/2,kind))
  kept=[]
  for score,x,y,kind in sorted(candidates,reverse=True):
   if any(np.hypot(x-v[1],y-v[2])<sx*.22 for v in kept):continue
   kept.append((score,x,y,kind))
  rows=[]
  for score,x,y,kind in sorted(kept,key=lambda t:(t[2],t[1])):
   px=(x-x1)/sx;pz=(y-ya)/sy
   if page in [39,58] and not (0<=px<=13.4 and 11.6<=pz<=22.4):continue
   rows.append({'x':round(px,3),'z':round(pz,3),'type':kind,'score':round(score,3),'pixel':[round(x,1),round(y,1)],'page':page})
  if page==45:
   # Reviewed against CC01 legend and individual scan crops: square outline
   # means an upright installed under a duct. Reject a pump and ramp arrow.
   squares=set(range(27,39))|{40,52,56,67,73,86,88,94,103,104}
   rows=[dict(r,type='underDuct' if i in squares else 'upright',review='CC01 symbol crop review') for i,r in enumerate(rows,1) if i not in {5,6}]
  if family=='detectors':
   # Two partially overprinted S-TR glyphs reviewed on BC01 / BC07.
   for pg,x,y in [(26,1606.5,964.5),(32,1135.5,958.5),(36,1389,876)]:
    if page==pg and not any(np.hypot(x-r['pixel'][0],y-r['pixel'][1])<sx*.2 for r in rows):rows.append({'x':round((x-x1)/sx,3),'z':round((y-ya)/sy,3),'type':'smoke','score':None,'pixel':[x,y],'page':page,'review':'Overprinted S-TR visually checked'})
   for r in rows:
    if r['type']=='smoke' and any(q['type']=='smoke' and .20<r['x']-q['x']<.75 and abs(r['z']-q['z'])<.22 for q in rows):r['type']='smokeAbove'
  data[family][page]=rows
  for i,r in enumerate(rows):
   x,y=map(round,r['pixel']);cv2.circle(im,(x,y),10,(0,0,255) if r['type'] in ['pendant','heat'] else (255,60,0),2)
   cv2.putText(im,str(i+1),(x+7,y-7),cv2.FONT_HERSHEY_SIMPLEX,.35,(0,0,220),1)
  cv2.imwrite(str(a.out/f'{page}-overlay.jpg'),im)
  print(page,{k:sum(r['type']==k for r in rows) for k in kinds+(['smokeAbove'] if family=='detectors' else [])},flush=True)
(root/'js/fire-digitized.js').write_text('const FIRE_DIGITIZED='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
(root/'docs/pccc/digitized-symbols.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
