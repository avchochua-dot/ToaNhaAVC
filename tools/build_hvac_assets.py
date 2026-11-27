"""Build offline HVAC reference images from the three supplied PDFs. Requires PyMuPDF.
Usage: python tools/build_hvac_assets.py --sources /path/to/PDFs
Runtime is buildless and does not require this generator or Python.
"""
from pathlib import Path
import argparse,json,fitz
ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--sources',type=Path,required=True);a=p.parse_args()
parts=[('phan01_trang01-19.pdf',1),('phan02_trang20-35.pdf',20),('phan03_trang36-48.pdf',36)]
names={1:'Bìa Quyển 2.9',2:'Tổng hợp hồ sơ dự án',3:'Thông tin chung',4:'Danh mục 41 bản vẽ',5:'Sơ đồ nguyên lý',6:'Sơ đồ nguyên lý ống gas',7:'Sơ đồ nguyên lý điều khiển',8:'Sơ đồ nguyên lý nước ngưng',9:'Điều khiển trung tâm VRF',10:'Tủ điện hầm, tầng 1 và tầng 2',11:'Tủ điện tầng 3–4',12:'Tủ điện tầng 5–6 và tum',13:'Tủ điện tầng 7–8',14:'Tủ điện tầng 9–10',15:'Tủ điện tầng 11–12',16:'Ghi chú chung',17:'Ký hiệu',18:'Điều hòa và thông gió',19:'Thông gió tầng hầm',20:'Thông gió tầng 1',21:'Thông gió tầng 2–3',22:'Thông gió tầng 4–5 và tầng 6',23:'Thông gió tầng 7–8',24:'Thông gió tầng 9–10',25:'Thông gió tầng 11–12',26:'Thông gió tum và mái',27:'Cấp điện HVAC tầng hầm',28:'Cấp điện HVAC tầng 1',29:'Cấp điện HVAC tầng 2–3',30:'Cấp điện HVAC tầng 4–5 và tầng 6',31:'Cấp điện HVAC tầng 7–8',32:'Cấp điện HVAC tầng 9–10',33:'Cấp điện HVAC tầng 11–12',34:'Cấp điện HVAC tum và mái',35:'Mặt cắt trục đứng gas',36:'Mặt cắt nước ngưng và gió thải',37:'Mặt đứng louver',38:'Gas và nước ngưng tầng 1',39:'Gas và nước ngưng tầng 2–3',40:'Gas và nước ngưng tầng 4–5 và tầng 6',41:'Gas và nước ngưng tầng 7–8',42:'Gas và nước ngưng tầng 9–10',43:'Gas và nước ngưng tầng 11–12',44:'Gas và nước ngưng tum, mái',45:'Chi tiết lắp đặt và thống kê',46:'Chi tiết lắp đặt điển hình 1',47:'Chi tiết lắp đặt điển hình 2',48:'Thống kê khối lượng'}
codes={**{i:f'H-{i-5:04}' for i in range(6,18)},19:'H-1001',**{i:f'H-{i-20+1002:04}A' for i in range(20,27)},**{i:f'H-{i-27+1009:04}' for i in range(27,38)},**{i:f'H-{i-38+1002:04}B' for i in range(38,45)},46:'H-2001',47:'H-2002',48:'H-2003'}
out=ROOT/'images/hvac';out.mkdir(parents=True,exist_ok=True);refs=[]
for suffix,start in parts:
 files=list(a.sources.glob('*'+suffix));assert len(files)==1,(suffix,files)
 d=fitz.open(files[0])
 for j,page in enumerate(d):
  n=start+j
  for label,width,quality in [('','2200',85),('-hd','4300' if n!=48 else '5800',90)]:
   width=int(width);pix=page.get_pixmap(matrix=fitz.Matrix(width/page.rect.width,width/page.rect.width))
   pix.save(str(out/f'H-{n:02}{label}.jpg'),jpg_quality=quality)
  refs.append({'name':names[n],'pages':f'Q2.9 · {n:02}/48'+(' · '+codes[n] if n in codes else ''),'kind':'Điều hòa','mepRef':f'H{n}','hvacRef':n,'code':codes.get(n),'img':f'./images/hvac/H-{n:02}.jpg','hi':f'./images/hvac/H-{n:02}-hd.jpg'})
 print(suffix,'done',flush=True)
(ROOT/'js/hvac-refs.js').write_text('// Q2.9: all 48 source pages, including 41 drawings. Offline references.\nREFS.push(...'+json.dumps(refs,ensure_ascii=False,separators=(',',':'))+');\n')
