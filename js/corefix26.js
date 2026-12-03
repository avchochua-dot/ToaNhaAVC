/* V26.9.2 · chỉnh kích thước theo A-1014 (mặt bằng tầng 8): vách đứng chân giếng thang, WC nam rộng 2,6 m, P.Van PCCC, hộp KT điện, tủ KT điện, dãy IT · HK · TA.
   V26.8.1 · đối chiếu lại theo A-1015 (mặt bằng kiến trúc tầng 9) do anh Phong gửi.
   V26.8 · Sửa lõi theo bản vẽ định vị cửa A-1049…1053 và hoàn thiện sàn A-1038.
   1) Phòng kỹ thuật điện T1–T12 (góc trục 2–3 / C, cạnh WC nam):
      - Mô hình cũ: "phòng" chiếm cả dải x 3,0–5,5 · z 17,5–22, cửa mở thẳng vào giếng thang L02, WC nam phải đi xuyên phòng điện.
      - Bản vẽ: P.KỸ THUẬT ĐIỆN 6,6 m² mở ra sảnh tầng bằng cửa DC14 (1200 × 1800, 2 cánh) và cửa DC3 900 phía hành lang cuối lõi;
        phía trên là hộp kỹ thuật, cửa DKT 700 ra sảnh tầng; WC nam vào từ hành lang cuối lõi.
      - Tủ DDC (BMS) đặt trong phòng kỹ thuật điện, không đứng giữa sảnh thang.
   2) Tầng 12: bỏ phòng phục vụ (PV-T12, chậu rửa) bị sao từ tầng 11 nằm lọt trong hội trường; bỏ vách hội trường trùng với vách lõi. */
(function(){'use strict';
function run(){
if(typeof objects==='undefined'||typeof box!=='function'||!floorGroups)return;
const log=[];const SRC={source:'A-1049…1053 · định vị cửa; A-1038 · hoàn thiện sàn',v268:true};
function bb(m){m.updateWorldMatrix(true,false);return new THREE.Box3().setFromObject(m);}
function kill(m,why){log.push((m.userData.level)+' · '+(m.userData.name||'')+' · '+why);
 // khung cửa / tay nắm đi theo cửa (không nằm trong objects)
 if(m.userData.cat==='door'){const b=bb(m).expandByScalar(.08);const dead=[];scene.traverse(o=>{if(o.isMesh&&o!==m&&/door/i.test(o.userData?.cat||'')&&!objects.includes(o)){const c=bb(o);if(b.containsBox(c))dead.push(o);}});dead.forEach(o=>o.parent?.remove(o));}
 removeV4(m);}
// Tường thẳng song song trục, có thể có nhiều ô cửa: openings=[[từ,đến,'tên cửa',cao]]
function line(lv,axis,fixed,a,b,openings,name,th=.15){const g=floorGroups[lv],e=LEVELS[lv].z,h=LEVELS[lv].h-.2;let p=a;
 const seg=(s,t,base,hh,cat,title)=>{if(t-s<.02||hh<.02)return;const m=axis==='x'
   ?box(g,s,fixed-th/2,base,t-s,th,hh,cat,title,undefined,SRC):box(g,fixed-th/2,s,base,th,t-s,hh,cat,title,undefined,SRC);
  if(cat==='door'){if(axis==='x')m.scale.z=.055;else m.scale.x=.055;m.userData.status='Theo bảng thống kê cửa A-1049…1053';}return m;};
 for(const [s,t,dn,dh=2.2] of (openings||[]).sort((x,y)=>x[0]-y[0])){seg(p,s,e,h,'wall',name);seg(s,t,e+dh+.05,h-dh-.05,'wall',name);seg(s,t,e,dh,'door','Cửa · '+dn);p=t;}
 seg(p,b,e,h,'wall',name);}
function slab(lv,x0,z0,x1,z1,name){const m=box(floorGroups[lv],x0,z0,LEVELS[lv].z+.01,x1-x0,z1-z0,.02,'slab',name,0xb9bcc0,SRC);return m;}

const LV=[];for(let lv=1;lv<=12;lv++)if(floorGroups[lv])LV.push(lv);
const mv=(m,dx,dz)=>{m.position.x+=dx;m.position.z+=dz;m.updateMatrixWorld(true);};
for(const lv of LV){
 const mine=objects.filter(m=>m.userData.level===lv);
 for(const m of mine){const n=m.userData.name||'';const b=bb(m);const cx=(b.min.x+b.max.x)/2;
  if(/^(Cửa · )?Khu WC nam$/.test(n)&&b.max.x>2.6)kill(m,'vách/cửa cũ mở vào giếng thang');
  else if(/^(Cửa · )?Sảnh thang$/.test(n)&&(Math.abs(cx-5.6)<.12||Math.abs(cx-8.1)<.12))kill(m,'vách sảnh tầng vẽ lại theo cửa A-1015');
  else if(/WC-NAM-T\d+-(E|HKT-S|HKT-W)$/.test(n))kill(m,'WC nam vẽ lại');
  else if(/WC-NU-T\d+-N$/.test(n))kill(m,'WC nữ lùi xuống dưới dãy hộp IT · HK · TA');
  else if(m.userData.cat==='slab'&&(n==='Phòng kỹ thuật điện'||n==='WC nam')&&b.min.z>17.3&&b.max.x<5.8)kill(m,'sàn phòng vẽ lại');
  else if(m.userData.cat==='roomSign'&&/Phòng kỹ thuật điện|WC nam/.test(n)&&b.min.x>3.3&&b.max.x<4.4&&b.min.z>17&&b.max.z<17.7)kill(m,'biển cửa cũ');
  else if(m.userData.cat==='roomSign'&&n==='WC nữ'&&b.max.x-b.min.x<.1)kill(m,'biển cửa WC nữ cũ');
  // Thiết bị: tiểu nam theo vách WC mới, xí bệt WC nữ lùi theo vách mới, biển trần
  else if(/^Tiểu nam · /.test(n)&&b.min.x>2.4)mv(m,-.24,0);
  else if(/^Xí bệt · Tầng \d+ · B[12]$/.test(n)&&b.max.z<18.6)mv(m,0,.42);
  else if(m.userData.cat==='roomSign'&&n==='Phòng kỹ thuật điện'&&b.min.z>19)mv(m,-.55,-.2);
  else if(m.userData.cat==='roomSign'&&n==='WC nam'&&b.min.z>19)mv(m,-.25,0);}
 /* Lõi trái (A-1015 · mặt bằng tầng 9, điển hình T2–T12) */
 line(lv,'x',17.35,0,5.6,[],'Khu WC nam');
 // Vách sảnh tầng: cửa P.Van PCCC (DKT 700) và tủ KT điện (DC14 1200×1800, 2 cánh); hành lang cuối lõi để thông ra sảnh
 line(lv,'z',5.6,17.3,20.88,[[17.95,18.6,'P.Van PCCC · DKT 700'],[19.6,20.75,'Tủ KT điện · DC14 1200×1800',1.8]],'Sảnh thang');
 line(lv,'z',4.0,17.42,18.8,[],'P.Van PCCC');line(lv,'x',18.8,4.0,5.52,[],'P.Van PCCC');line(lv,'x',19.45,5.04,5.52,[],'Hộp kỹ thuật điện',.1);
 line(lv,'z',5.04,18.87,20.81,[],'Tủ KT điện',.12);
 // P. kỹ thuật điện 6,6 m²: một cửa DC3 900 ra hành lang cuối lõi
 line(lv,'x',20.85,2.62,5.6,[[3.6,4.45,'P.Kỹ thuật điện · DC3 900']],'P.Kỹ thuật điện');
 // WC nam 11,5 m²: vách đông x 2,52, cửa DC3 900 ra hành lang cuối lõi; hộp kỹ thuật góc trên
 line(lv,'z',2.7,17.42,22.02,[[21.1,21.95,'WC nam · DC3 900']],'Tường khu vệ sinh · WC nam');
 line(lv,'z',2.28,17.42,18.75,[],'Hộp kỹ thuật WC nam',.1);line(lv,'x',18.75,2.23,2.63,[],'Hộp kỹ thuật WC nam',.1);
 slab(lv,.18,17.45,2.62,21.95,'WC nam');slab(lv,2.78,17.45,4.97,20.78,'Phòng kỹ thuật điện');slab(lv,2.78,20.93,5.52,21.98,'Hành lang cuối lõi');
 /* Lõi phải: dãy hộp IT · HK · TA rồi WC nữ 10,3 m² (cửa D2 900 ra sảnh) */
 line(lv,'z',8.1,17.3,22.0,[[17.4,17.92,'Hộp IT · DKT 450'],[19.9,20.75,'WC nữ · D2 900']],'Sảnh thang');
 line(lv,'x',17.35,8.1,10.86,[],'Hộp kỹ thuật IT · HK · TA');line(lv,'x',18.0,8.1,10.86,[],'Tường khu vệ sinh · WC nữ');
 line(lv,'z',9.13,17.42,17.93,[],'Hộp kỹ thuật IT · HK',.1);line(lv,'z',10.0,17.42,17.93,[],'Hộp kỹ thuật HK · TA',.1);}

/* Tầng 12 */
if(floorGroups[12])for(const m of objects.filter(m=>m.userData.level===12)){const n=m.userData.name||'';
 if(/PV-T12|Chậu rửa phòng phục vụ · Tầng 12/.test(n))kill(m,'phòng phục vụ T11 sao lên, T12 là hội trường');
 else if(/^(Cửa · )?(Vách nội thất · )?Phòng hội nghị · 168 chỗ$/.test(n)&&/wall|door/.test(m.userData.cat)){const b=bb(m);if(b.min.z>11.6&&b.max.x<13.6)kill(m,'trùng vách lõi kỹ thuật');}}

window.AVC_COREFIX26={log};
if(typeof needsRender!=='undefined')needsRender=true;
if(typeof sync==='function')sync();}
if(document.readyState==='complete')run();else window.addEventListener('load',run,{once:true});
})();
