/* V26.7 · Thang máy L01–L04 chạy lên xuống, cửa mở/đóng (A-6007 / 6008 / 6009 / 6010).
   - 4 giếng hai bên sảnh thang (giữa trục 2–3). Cửa tầng 1100 × 2300, mở trung tâm, quay ra sảnh thang
     (mô hình cũ đặt cửa ở mặt giếng phía trục C, cửa L01/L04 mở vào giếng L02/L03 → đã sửa).
   - Cả 4 thang dừng từ Hầm B1 (−3,30) đến Tầng 12 (+39,00) theo mặt đứng 6009/6010.
   - Cabin, cửa, bảng số tầng là phần minh họa chuyển động: không vào danh sách cấu kiện, không quét va chạm. */
(function(){'use strict';
if(typeof THREE==='undefined'||typeof LEVELS==='undefined'||!floorGroups)return;
const KEY='AVC_lifts26';let enabled=true;try{const v=localStorage.getItem(KEY);if(v!==null)enabled=v==='1';}catch(e){}
const STOPS=[];for(let lv=0;lv<=12;lv++)if(floorGroups[lv])STOPS.push(lv);
const DOOR_W=1.1,DOOR_H=2.3;
// x0..x1 = mép ngoài giếng; face = mặt tường phía sảnh thang; dir = hướng từ giếng ra sảnh
const SHAFTS=[
 {id:'L01',x0:2.9,x1:5.3,z0:11.9,z1:14.45,face:5.3,dir:1},
 {id:'L02',x0:2.9,x1:5.3,z0:14.65,z1:17.2,face:5.3,dir:1},
 {id:'L04',x0:8.3,x1:10.7,z0:11.9,z1:14.45,face:8.3,dir:-1},
 {id:'L03',x0:8.3,x1:10.7,z0:14.65,z1:17.2,face:8.3,dir:-1}];
SHAFTS.forEach(s=>s.zc=(s.z0+s.z1)/2);
const clip={clippingPlanes:[cutPlane],clipShadows:true};
const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.45,metalness:.1,...clip,...o});
const steel=M(0xc3c9ce,{metalness:.75,roughness:.28}),steelDark=M(0x8d959b,{metalness:.7,roughness:.35}),
 granite=M(0x23262a,{roughness:.3,metalness:.15}),cabWall=M(0xd6d8d6,{metalness:.35,roughness:.35}),
 mirror=M(0x9fb1bd,{metalness:.85,roughness:.12}),cabFloor=M(0x3d3a36,{roughness:.4}),
 lightMat=M(0xffffff,{emissive:0xfff4dc,emissiveIntensity:.9}),btn=M(0x1d2226,{metalness:.5}),
 btnLit=M(0x99c4ff,{emissive:0x5aa0ff,emissiveIntensity:.8});
const unit=new THREE.BoxGeometry(1,1,1);
function blk(parent,mat,cx,cy,cz,w,h,d,name){const m=new THREE.Mesh(unit,mat);m.position.set(cx,cy,cz);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=true;m.raycast=()=>{};m.userData={lifts26:true,name:name||''};parent.add(m);return m;}

/* ---------- 1. Sửa tường giếng: cửa quay ra sảnh thang ---------- */
const removed=[];
for(const lv of STOPS){const g=floorGroups[lv],e=LEVELS[lv].z,h=LEVELS[lv].h-.2;
 for(const m of [...objects]){if(m.userData.level!==lv)continue;const n=m.userData.name||'';
  if(n==='Cửa thang máy'||n==='Cửa · Cửa thang máy'){removeV4(m);removed.push(n);continue;}
  if(n==='Vách giếng thang máy'){m.updateWorldMatrix(true,false);const b=new THREE.Box3().setFromObject(m);const cx=(b.min.x+b.max.x)/2;
   if(b.max.x-b.min.x<.3&&(Math.abs(cx-5.3)<.06||Math.abs(cx-8.3)<.06)){removeV4(m);removed.push(n);}}}
 const src={source:'A-6007 / 6008 · cửa thang quay ra sảnh thang',v267:true};
 // Mặt giếng phía trục C (chỗ cửa cũ) thành tường kín
 for(const s of SHAFTS)if(s.z1===14.45||s.z1===17.2)box(g,s.x0,s.z1-.1,e,2.4,.2,h,'rcwall','Vách giếng thang máy',0xf0eade,src);
 // Tường phía sảnh thang, chừa 2 ô cửa 1100 × 2300 mỗi bên
 for(const fx of [5.3,8.3]){const ss=SHAFTS.filter(s=>s.face===fx).sort((a,b)=>a.zc-b.zc);let z=11.9;
  for(const s of ss){const a=s.zc-DOOR_W/2,b=s.zc+DOOR_W/2;box(g,fx-.1,z,e,.2,a-z,h,'rcwall','Vách giếng thang máy · mặt sảnh thang',0xf0eade,src);
   box(g,fx-.1,a,e+DOOR_H,.2,DOOR_W,h-DOOR_H,'rcwall','Lanh tô cửa thang máy '+s.id,0xf0eade,src);z=b;}
  box(g,fx-.1,z,e,.2,17.2-z,h,'rcwall','Vách giếng thang máy · mặt sảnh thang',0xf0eade,src);}}

/* ---------- 2. Bảng số tầng (dùng chung cho mọi tầng của một thang) ---------- */
function floorName(lv){return lv===0?'B1':String(lv);}
function makeDisplay(){const c=document.createElement('canvas');c.width=128;c.height=48;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return {c,t,last:''};}
function drawDisplay(D,lv,dir){const k=lv+'|'+dir;if(D.last===k)return;D.last=k;const x=D.c.getContext('2d');x.fillStyle='#0c0f12';x.fillRect(0,0,128,48);
 x.fillStyle='#ff9a3c';x.font='bold 34px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(floorName(lv),78,26);
 if(dir){x.beginPath();const y=dir>0?10:38;x.moveTo(26,y);x.lineTo(14,dir>0?34:14);x.lineTo(38,dir>0?34:14);x.closePath();x.fill();}D.t.needsUpdate=true;needsRender=true;}

/* ---------- 3. Cửa tầng, khung inox, nút gọi ---------- */
const lifts=[];
const root=new THREE.Group();root.name='Thang máy L01–L04 (chuyển động minh họa)';root.userData={lifts26:true};scene.add(root);
for(const s of SHAFTS){const D=makeDisplay(),dispMat=new THREE.MeshBasicMaterial({map:D.t,...clip});
 const L={s,D,landings:{},y:LEVELS[0].z,v:0,level:0,target:0,state:'idle',t:1+Math.random()*4,open:0,dir:0,trips:0};
 for(const lv of STOPS){const g=floorGroups[lv],e=LEVELS[lv].z,fx=s.face+s.dir*.11,grp=new THREE.Group();grp.userData={level:lv,lifts26:true};g.add(grp);
  // Khung ốp đá granite đen + viền inox (OT/C2 theo 6007)
  blk(grp,granite,fx,e+DOOR_H/2+.15,s.zc-DOOR_W/2-.15,.03,DOOR_H+.3,.25);blk(grp,granite,fx,e+DOOR_H/2+.15,s.zc+DOOR_W/2+.15,.03,DOOR_H+.3,.25);
  blk(grp,granite,fx,e+DOOR_H+.2,s.zc,.03,.2,DOOR_W+.55);
  blk(grp,steel,fx+s.dir*.01,e+DOOR_H/2,s.zc-DOOR_W/2-.025,.03,DOOR_H,.05);blk(grp,steel,fx+s.dir*.01,e+DOOR_H/2,s.zc+DOOR_W/2+.025,.03,DOOR_H,.05);
  blk(grp,steel,fx+s.dir*.01,e+DOOR_H+.025,s.zc,.03,.05,DOOR_W+.1);
  const disp=new THREE.Mesh(new THREE.PlaneGeometry(.34,.13),dispMat);disp.position.set(fx+s.dir*.03,e+DOOR_H+.2,s.zc);disp.rotation.y=s.dir>0?Math.PI/2:-Math.PI/2;disp.raycast=()=>{};grp.add(disp);
  // Hộp nút gọi tầng
  blk(grp,steel,fx+s.dir*.01,e+1.1,s.zc+DOOR_W/2+.42,.02,.24,.1);const b1=blk(grp,btn,fx+s.dir*.025,e+1.15,s.zc+DOOR_W/2+.42,.01,.04,.04),b2=blk(grp,btn,fx+s.dir*.025,e+1.05,s.zc+DOOR_W/2+.42,.01,.04,.04);
  // Hai cánh cửa tầng mở trung tâm
  const leaves=[-1,1].map(k=>blk(grp,steel,s.face-s.dir*.02,e+DOOR_H/2,s.zc+k*DOOR_W/4,.03,DOOR_H,DOOR_W/2,'Cánh cửa tầng '+s.id));
  L.landings[lv]={grp,leaves,b1,b2,e};}
 // Cabin
 const cab=new THREE.Group();cab.userData={lifts26:true,name:'Cabin '+s.id};root.add(cab);
 const cx=(s.x0+s.x1)/2-s.dir*.02,W=1.95,Dz=2.0,H=2.45,front=s.dir*W/2;
 blk(cab,cabFloor,0,.05,0,W,.1,Dz);blk(cab,cabWall,0,H+.06,0,W,.12,Dz);
 blk(cab,mirror,-front,H/2+.1,0,.04,H-.1,Dz);for(const k of [-1,1])blk(cab,cabWall,0,H/2+.1,k*Dz/2,W,H-.1,.04);
 for(const k of [-1,1]){blk(cab,cabWall,front,H/2+.1,k*(Dz/2-.22),.04,H-.1,.44);}
 blk(cab,cabWall,front,(DOOR_H+.1+H+.1)/2,0,.04,H-DOOR_H,Dz-.88);
 blk(cab,lightMat,0,H-.01,0,W*.7,.02,Dz*.7);for(const k of [-1,1])blk(cab,steelDark,0,.95,k*(Dz/2-.06),W*.8,.04,.04);
 blk(cab,steel,front-s.dir*.03,1.15,Dz/2-.32,.02,.34,.12);
 const carLeaves=[-1,1].map(k=>blk(cab,steel,front-s.dir*.06,DOOR_H/2+.1,k*DOOR_W/4,.03,DOOR_H,DOOR_W/2,'Cánh cửa cabin '+s.id));
 const rope=blk(root,steelDark,cx,0,s.zc,.03,1,.03,'Cáp tải '+s.id);
 cab.position.set(cx,L.y,s.zc);L.cab=cab;L.carLeaves=carLeaves;L.rope=rope;L.cx=cx;
 drawDisplay(D,0,0);lifts.push(L);}
// Khởi tạo mỗi thang ở một tầng khác nhau để có ngay chuyển động
[1,1,6,10].forEach((lv,i)=>{const L=lifts[i];L.level=L.target=lv;L.y=LEVELS[lv].z;});

/* ---------- 4. Điều khiển chạy ---------- */
const VMAX=1.75,ACC=.9,TOP=LEVELS[12].z+LEVELS[12].h+.6;
function pickTarget(L){const r=Math.random();let lv;if(L.level!==1&&r<.45)lv=1;else if(r<.55)lv=0;else lv=STOPS[1+Math.floor(Math.random()*(STOPS.length-1))];if(lv===L.level)lv=lv===1?2+Math.floor(Math.random()*11):1;return lv;}
function setDoors(L,f){L.open=f;const land=L.landings[L.level];const off=f*DOOR_W/2*.96;
 for(const [arr,fx] of [[land?.leaves,null],[L.carLeaves,null]]){if(!arr)continue;arr.forEach((m,i)=>{m.position.z=(arr===L.carLeaves?0:L.s.zc)+(i?1:-1)*(DOOR_W/4+off);});}}
function step(L,dt){switch(L.state){
 case 'idle':L.t-=dt;if(L.t<=0){L.target=L.forced??pickTarget(L);L.forced=null;L.dir=Math.sign(LEVELS[L.target].z-L.y);const ld=L.landings[L.target];if(ld)ld.b1.material=btnLit;L.state='move';}break;
 case 'move':{const ty=LEVELS[L.target].z,d=ty-L.y,dist=Math.abs(d);const vStop=Math.sqrt(2*ACC*dist);L.v=Math.min(VMAX,L.v+ACC*dt,vStop);const mv=Math.min(dist,Math.max(.02,L.v)*dt);L.y+=Math.sign(d)*mv;
  let lv=0;for(const s of STOPS)if(LEVELS[s].z<=L.y+.01)lv=s;L.level=lv;
  if(dist-mv<.002){L.y=ty;L.level=L.target;L.v=0;L.dir=0;L.state='opening';L.t=0;const ld=L.landings[L.target];if(ld)ld.b1.material=btn;L.trips++;}break;}
 case 'opening':L.t+=dt;setDoors(L,Math.min(1,L.t/1.3));if(L.t>=1.3){L.state='open';L.t=2.5+Math.random()*3;}break;
 case 'open':L.t-=dt;if(L.t<=0){L.state='closing';L.t=0;}break;
 case 'closing':L.t+=dt;setDoors(L,Math.max(0,1-L.t/1.3));if(L.t>=1.3){setDoors(L,0);L.state='idle';L.t=1+Math.random()*5;}break;}
 L.cab.position.y=L.y;L.rope.position.y=(L.y+2.6+TOP)/2;L.rope.scale.y=Math.max(.1,TOP-L.y-2.6);drawDisplay(L.D,L.level,L.dir);}
function visibleChain(o){while(o){if(!o.visible)return false;o=o.parent;}return true;}
const lvVis=lv=>state.floor<0||lv===state.floor||(state.below&&lv<=state.floor);
function applyVis(){const mep=typeof MEP!=='undefined'&&MEP.active,show=enabled&&!mep&&state.mode==='architecture';root.visible=show;
 for(const L of lifts){for(const [lv,ld] of Object.entries(L.landings))ld.grp.visible=show&&lvVis(+lv);const ok=show&&lvVis(L.level);L.cab.visible=ok;L.cab.position.y=L.y+(state.explode||0)*L.level;
  L.rope.visible=ok&&state.floor===-1;}
 needsRender=true;}
let last=performance.now(),acc=0;
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.1,(now-last)/1000);last=now;
 if(!enabled||document.visibilityState==='hidden'||(window.AVC_DESKTOP&&window.AVC_DESKTOP.workspace!=='model')||document.querySelector('dialog[open]'))return;
 lifts.forEach(L=>step(L,dt));acc+=dt;if(acc<1/24)return;acc=0;applyVis();
 if(root.visible&&lifts.some(L=>L.state!=='idle'&&L.state!=='open'))needsRender=true;}
requestAnimationFrame(tick);
const previous=sync;sync=function(){previous();applyVis();};
window.AVC_LIFTS26={lifts,get enabled(){return enabled;},removed,
 toggle(){enabled=!enabled;try{localStorage.setItem(KEY,enabled?'1':'0');}catch(e){}applyVis();toast(enabled?'Thang máy đang chạy.':'Đã dừng mô phỏng thang máy.');},
 status:()=>lifts.map(L=>({id:L.s.id,floor:floorName(L.level),state:L.state,y:+L.y.toFixed(2),trips:L.trips})),
 call(id,lv){const L=lifts.find(l=>l.s.id===id);if(L){L.forced=lv;if(L.state==='idle')L.t=0;}}};
for(const L of lifts){L.cab.position.y=L.y;}
// Nút bật / tắt cạnh nút Người trên thanh ngày – đêm
function addBtn(){const p=document.getElementById('env26People');if(!p){setTimeout(addBtn,500);return;}if(document.getElementById('lifts26Btn'))return;
 const b=document.createElement('button');b.id='lifts26Btn';b.title='Bật / tắt thang máy chạy';b.textContent='🛗 Thang máy';b.classList.toggle('active',enabled);
 b.onclick=()=>{window.AVC_LIFTS26.toggle();b.classList.toggle('active',enabled);};p.after(b);}
addBtn();
applyVis();
})();
