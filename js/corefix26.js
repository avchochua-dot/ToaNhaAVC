/* V26.8 · Sửa lõi theo bản vẽ định vị cửa A-1049…1053 và hoàn thiện sàn A-1038.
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
for(const lv of LV){
 const mine=objects.filter(m=>m.userData.level===lv);
 for(const m of mine){const n=m.userData.name||'';const b=bb(m);
  const inZone=b.min.x>2.3&&b.max.x<5.8&&b.min.z>17.3&&b.max.z<22.1;
  if(/^(Cửa · )?Khu WC nam$/.test(n)&&b.max.x>2.95)kill(m,'vách/cửa cũ mở vào giếng thang');
  else if(/^(Cửa · )?Sảnh thang$/.test(n)&&b.min.x>5.4&&b.max.x<5.8&&b.min.z>=17.75)kill(m,'vách sảnh thang đoạn phòng kỹ thuật điện');
  else if(/WC-NAM-T\d+-E$/.test(n))kill(m,'cửa WC nam dời ra hành lang cuối lõi');
  else if(m.userData.cat==='slab'&&n==='Phòng kỹ thuật điện'&&inZone)kill(m,'sàn phòng vẽ lại');
  else if(m.userData.cat==='roomSign'&&/Phòng kỹ thuật điện|WC nam/.test(n)&&b.min.x>3.3&&b.max.x<4.4&&b.min.z>17&&b.max.z<17.7)kill(m,'biển cửa cũ');}
 // Vách khu WC nam / lõi phía giếng thang (kín)
 line(lv,'x',17.5,0,5.52,[],'Khu WC nam');
 // Vách sảnh tầng phía tây: DKT 700 (hộp kỹ thuật) + DC14 1200 (phòng kỹ thuật điện), hành lang cuối lõi để thông
 line(lv,'z',5.6,17.8,20.88,[[17.85,18.55,'Hộp kỹ thuật điện · DKT 700'],[19.55,20.75,'Phòng kỹ thuật điện · DC14 1200×1800',1.8]],'Sảnh thang');
 // Hộp kỹ thuật điện
 line(lv,'z',3.95,17.57,18.62,[],'Hộp kỹ thuật điện');line(lv,'x',18.62,3.95,5.52,[],'Hộp kỹ thuật điện');
 // Phòng kỹ thuật điện: vách tây (giáp WC nam) + vách nam có cửa DC3 900 ra hành lang cuối lõi
 line(lv,'z',2.95,18.2,20.88,[],'Phòng kỹ thuật điện');
 line(lv,'x',20.88,2.88,5.6,[[3.5,4.4,'Phòng kỹ thuật điện · DC3 900']],'Phòng kỹ thuật điện');
 // WC nam: vách đông, cửa DC3 900 từ hành lang cuối lõi
 line(lv,'z',2.95,20.88,22.02,[[20.98,21.88,'WC nam · DC3 900']],'Tường khu vệ sinh · WC-NAM-T'+lv+'-E');
 slab(lv,3.02,18.69,5.52,20.81,'Phòng kỹ thuật điện');slab(lv,3.02,20.95,5.52,22.0,'Hành lang cuối lõi');}

/* Tầng 12 */
if(floorGroups[12])for(const m of objects.filter(m=>m.userData.level===12)){const n=m.userData.name||'';
 if(/PV-T12|Chậu rửa phòng phục vụ · Tầng 12/.test(n))kill(m,'phòng phục vụ T11 sao lên, T12 là hội trường');
 else if(/^(Cửa · )?(Vách nội thất · )?Phòng hội nghị · 168 chỗ$/.test(n)&&/wall|door/.test(m.userData.cat)){const b=bb(m);if(b.min.z>11.6&&b.max.x<13.6)kill(m,'trùng vách lõi kỹ thuật');}}

window.AVC_COREFIX26={log};
if(typeof needsRender!=='undefined')needsRender=true;
if(typeof sync==='function')sync();}
if(document.readyState==='complete')run();else window.addEventListener('load',run,{once:true});
})();
