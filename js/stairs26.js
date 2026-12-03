/* V26.9.4 · khối BTCT trục 1 (C6 tại 1/A, C9 tại 1/B) áp sát tường ngoài ở mọi tầng.
   V26.9.3 · hiện đủ 2 vế khi xem từng tầng (lan can cắt ở đỉnh tường); khối C9 áp sát tường trục 1; cửa DC1 x 0,57–1,64.
   V26.9 · Dựng lại cầu thang bộ 1 và 2 tầng điển hình (T2–T12) theo A-6001 và A-6004 (chi tiết cầu thang 1, 2).
   Mô hình cũ dùng một hàm cầu thang chung: vế thang bắt đầu sát tường, không có chiếu tới, không có tường bao,
   cửa thoát nạn, hộp kỹ thuật; cầu thang 2 lệch gần 2 m về phía trục B và chồng lên phòng đệm.
   CT1 (A-6001): lòng 1000 + giếng 750 + 1000; chiếu tới 1,78 m sau tường trục B, cửa DC1 1100 trên tường trục B;
        2 vế × 8 bậc 250 = 2000; vế lên trước nằm phía lõi thang máy, đi về phía trục C; chiếu nghỉ sát WC nam.
   CT2 (A-6004): lòng 1000 + giếng 250 + 1000; chiếu tới 3,3 m sau phòng đệm N3, cửa DC1 1100; hộp tạo áp góc trên trái;
        2 vế × 10 bậc 250 = 2500; vế lên trước nằm phía WC nữ, đi về phía trục C; chiếu nghỉ 1000 sát mặt đứng trục C.
   Tầng 1 và tầng hầm có mặt bằng cầu thang riêng nên giữ nguyên. */
(function(){'use strict';
function run(){
if(typeof objects==='undefined'||typeof box!=='function'||!floorGroups)return;
const log=[];const SRC={source:'A-6001 / A-6004 · chi tiết cầu thang bộ 1, 2',v269:true};
const bb=m=>{m.updateWorldMatrix(true,false);return new THREE.Box3().setFromObject(m);};
const kill=(m,why)=>{log.push(m.userData.level+' · '+(m.userData.name||'')+' · '+why);removeV4(m);};
function line(lv,axis,fixed,a,b,openings,name,th=.2){const g=floorGroups[lv],e=LEVELS[lv].z,h=LEVELS[lv].h-.2;let p=a;
 const seg=(s,t,base,hh,cat,title)=>{if(t-s<.02||hh<.02)return;const m=axis==='x'?box(g,s,fixed-th/2,base,t-s,th,hh,cat,title,undefined,SRC):box(g,fixed-th/2,s,base,th,t-s,hh,cat,title,undefined,SRC);
  if(cat==='door'){if(axis==='x')m.scale.z=.055;else m.scale.x=.055;m.userData.status='DC1 2200 × 1100 · cửa chống cháy thoát nạn';}return m;};
 for(const [s,t,dn] of openings||[]){seg(p,s,e,h,'wall',name);seg(s,t,e+2.25,h-2.25,'wall',name);seg(s,t,e,2.2,'door','Cửa · '+dn);p=t;}seg(p,b,e,h,'wall',name);}
// Lan can: mỗi tầng một mặt phẳng cắt riêng ở cao độ đỉnh tường khi xem riêng tầng đó (không còn lòi lên)
const levelClip={},railMats={};
function railMatFor(lv){if(!railMats[lv]){levelClip[lv]=new THREE.Plane(new THREE.Vector3(0,-1,0),1e5);railMats[lv]=new THREE.MeshStandardMaterial({color:0x3a3f44,metalness:.6,roughness:.35,clippingPlanes:[cutPlane,levelClip[lv]]});}return railMats[lv];}
const railGroups={};let PART='lower';function railG(g){const lv=g.userData.level??floorGroups.indexOf(g),k=lv+'|'+PART;if(!railGroups[k]){const r=new THREE.Group();r.userData={level:lv,part:PART,stairs26:true};g.add(r);railGroups[k]=r;}return railGroups[k];}
function rod(g,a,b,r=.025){g=railG(g);const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),len=A.distanceTo(B);const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,6),railMatFor(g.userData.level));
 m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());m.raycast=()=>{};m.userData={stairs26:true};g.add(m);}
// Một vế thang: chạy dọc z từ zStart theo hướng dir (+1 về C, −1 về B); bậc là khối đặc
// Một vế thang theo mặt cắt A-6002: bản thang BTCT đổ chéo dày 120, bậc xây gạch đặc ốp đá granite trên bản thang.
// upper = vế đi từ chiếu nghỉ lên tầng trên: ẩn khi xem riêng 1 tầng (mặt bằng cắt ở cao độ ~1,2 m như bản vẽ).
const upperParts=[];
function flight(lv,name,x0,x1,zStart,dir,n,run,y0,r,railX,upper){const g=floorGroups[lv];PART=upper?'upper':'lower';const made=[];
 for(let i=0;i<n;i++){const top=y0+(i+1)*r,za=zStart+dir*i*run,zb=za+dir*run;const z0=Math.min(za,zb);
  made.push(box(g,x0,z0,top-r-.03,x1-x0,run+.01,r+.03,'stair','Bậc xây · '+name,undefined,SRC));}
 const zA=zStart,zB=zStart+dir*n*run,yA=y0,yB=y0+n*r,L=Math.hypot(zB-zA,yB-yA),t=.12,ang=Math.atan2(yB-yA,Math.abs(zB-zA));
 let nz=-(yB-yA)/L,ny=(zB-zA)/L;if(ny>0){nz=-nz;ny=-ny;}
 const slab=box(g,x0,0,0,x1-x0,L+.25,t,'stair','Bản thang BTCT đổ chéo · '+name,0xb7b3aa,SRC);
 slab.position.set((x0+x1)/2,(yA+yB)/2+ny*t/2-.02,(zA+zB)/2+nz*t/2);slab.rotation.x=dir>0?-ang:ang;slab.updateMatrixWorld(true);made.push(slab);
 const yR=y0+r+.9,yR2=y0+(n+1)*r+.9;rod(g,[railX,yR,zA],[railX,yR2,zB]);
 for(let i=0;i<=n;i+=2){const z=zStart+dir*(i+.5)*run,yb=y0+(i+1)*r;rod(g,[railX,yb,z],[railX,yb+.9,z],.012);}
 if(upper)made.forEach(m=>{m.userData.upperFlight=lv;upperParts.push(m);});PART='lower';}
function landing(lv,name,x0,x1,z0,z1,top){box(floorGroups[lv],x0,z0,top-.15,x1-x0,z1-z0,.15,'stair',name,undefined,SRC);}

 // Khối BTCT (ô đen trên mặt bằng A-1047…1053) dọc trục 1: áp sát tường ngoài như bản vẽ.
 // Mô hình cũ đặt C6 (1/A) cách tường ~0,38 m, C9 (1/B) cách ~0,5 m và lệch 0,2 m về phía trục A.
 function fit(m,x0,x1,z0,z1){const b=bb(m);const sx=(x1-x0)/(b.max.x-b.min.x),sz=(z1-z0)/(b.max.z-b.min.z);m.scale.x*=sx;m.scale.z*=sz;m.updateMatrixWorld(true);
  const c=bb(m);m.position.x+=x0-c.min.x;m.position.z+=z0-c.min.z;m.updateMatrixWorld(true);m.userData.status='Áp tường trục 1 theo mặt bằng kiến trúc (V26.9.4)';}
 for(const m of objects){if(m.userData.cat!=='column')continue;const n=m.userData.name||'',b=bb(m);
  if(/^C9 · /.test(n)&&b.min.x<.6&&b.min.z>11.3&&b.min.z<11.9){fit(m,-.08,.25,11.7,12.7);log.push(m.userData.level+' · C9 áp tường');}
  else if(/^C6 · /.test(n)&&b.min.x>.1&&b.min.x<.5&&b.min.z<.2&&b.max.z<1.4){fit(m,-.08,.54,0,1.2);log.push(m.userData.level+' · C6 (1/A) áp tường');}}
for(let lv=2;lv<=12;lv++){if(!floorGroups[lv])continue;const e=LEVELS[lv].z,H=(LEVELS[lv+1]?LEVELS[lv+1].z:e+LEVELS[lv].h)-e;
 const mine=objects.filter(m=>m.userData.level===lv);const has={1:false,2:false};
 for(const m of mine){const n=m.userData.name||'';const k=/Cầu thang bộ (1|2)$/.exec(n);if(k&&m.userData.cat==='stair'){has[k[1]]=true;kill(m,'vế/chiếu/lan can cũ');}}
 for(const m of mine){const n=m.userData.name||'';if(!m.parent)continue;const b=bb(m);
  // Phòng đệm N3: cửa cũ mở vào lưng giếng thang L03/L04 → bỏ, cửa ra sảnh tầng đặt ở tường trục B
  if(/^(Cửa · )?Phòng đệm$/.test(n)&&b.max.x<11.1)kill(m,'phòng đệm vẽ lại');
  // Cửa phòng đệm sang phòng bên cạnh bị tường cầu thang 2 cắt qua → dời lên trong phạm vi phòng đệm (T12 là cửa vào hội trường)
  else if(/^(Cửa · )?Lõi kỹ thuật$/.test(n)&&b.min.x>13.1&&b.max.x<13.6&&b.min.z>11.7&&b.max.z<16)kill(m,'vách lõi đoạn phòng đệm vẽ lại');}
 if(has[1]){const n='Cầu thang bộ 1',r=H/18;
  // tường trục B + cửa DC1 1100; hộp kỹ thuật góc trên phải
  line(lv,'x',11.82,.2,2.8,[[.57,1.64,'Cầu thang bộ 1 · DC1 1100']],'Tường cầu thang bộ 1');
  line(lv,'z',1.9,11.92,12.75,[],'Hộp kỹ thuật cầu thang 1',.12);line(lv,'x',12.75,1.84,2.8,[],'Hộp kỹ thuật cầu thang 1',.12);
  landing(lv,'Chiếu tới · '+n,.2,2.8,11.92,13.73,e);
  flight(lv,n,1.85,2.8,13.73,1,8,.25,e,r,1.87);
  landing(lv,'Chiếu nghỉ · '+n,.2,2.8,15.73,17.28,e+9*r);
  // hộp kỹ thuật chạy giữa giếng thang (ô gạch chéo X trên A-6001)
  line(lv,'z',1.22,13.73,15.73,[],'Hộp kỹ thuật giếng thang 1',.1);line(lv,'z',1.78,13.73,15.73,[],'Hộp kỹ thuật giếng thang 1',.1);line(lv,'x',13.78,1.17,1.83,[],'Hộp kỹ thuật giếng thang 1',.1);line(lv,'x',15.68,1.17,1.83,[],'Hộp kỹ thuật giếng thang 1',.1);
  flight(lv,n,.2,1.15,15.73,-1,8,.25,e+9*r,r,1.13,true);
  rod(floorGroups[lv],[1.13,e+H/2+.9,15.73],[1.87,e+H/2+.9,15.73]);}
 if(has[2]){const n='Cầu thang bộ 2',r=H/22;
  line(lv,'x',15.25,10.8,13.35,[[12.05,13.15,'Cầu thang bộ 2 · DC1 1100']],'Tường cầu thang bộ 2 · phòng đệm N3');
  line(lv,'z',10.86,15.35,17.55,[],'Tường cầu thang bộ 2',.12);
  line(lv,'z',11.7,15.35,16.3,[],'Hộp tạo áp cầu thang 2',.12);line(lv,'x',16.3,10.9,11.76,[],'Hộp tạo áp cầu thang 2',.12);
  landing(lv,'Chiếu tới · '+n,10.92,13.25,15.35,18.6,e);
  flight(lv,n,10.92,11.93,18.6,1,10,.25,e,r,11.95);
  landing(lv,'Chiếu nghỉ · '+n,10.92,13.25,21.1,22.02,e+11*r);
  flight(lv,n,12.2,13.25,21.1,-1,10,.25,e+11*r,r,12.18,true);
  rod(floorGroups[lv],[11.95,e+H/2+.9,21.1],[12.18,e+H/2+.9,21.1]);}
 // Phòng đệm N3: tường phía giếng thang kín, tường trục B có cửa DC1 1100 ra sảnh tầng; tường lõi phía phòng bên cạnh
 line(lv,'z',10.9,11.8,15.25,[],'Phòng đệm',.15);
 line(lv,'x',11.78,10.9,13.35,[[12.2,13.2,'Phòng đệm N3 · DC1 1100']],'Phòng đệm',.15);
 line(lv,'z',13.35,11.8,15.85,lv===12?[[13.9,14.85,'Hội trường · từ phòng đệm']]:[],'Lõi kỹ thuật',.2);}
// Khuôn cửa + tay nắm cho các cửa mới (V26.8–26.9) giống cửa cũ
const doorDetail=[];const frameMat=new THREE.MeshStandardMaterial({color:0x2b2b2b,roughness:.5,clippingPlanes:[cutPlane]}),metalMat=new THREE.MeshStandardMaterial({color:0xc8ccd0,metalness:.8,roughness:.25,clippingPlanes:[cutPlane]});
for(const d of objects.filter(m=>m.userData.cat==='door'&&(m.userData.v268||m.userData.v269))){const b=bb(d),lv=d.userData.level,g=new THREE.Group();g.userData={level:lv,stairs26:true};floorGroups[lv].add(g);doorDetail.push(g);
 const alongX=(b.max.x-b.min.x)>(b.max.z-b.min.z),w=alongX?b.max.x-b.min.x:b.max.z-b.min.z,h=b.max.y-b.min.y,cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,y0=b.min.y;
 const add=(mat,sx,sy,sz,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(alongX?sx:sz,sy,alongX?sz:sx),mat);m.position.set(alongX?cx+px:cx+pz,y0+py,alongX?cz+pz:cz+px);m.raycast=()=>{};m.castShadow=true;g.add(m);};
 for(const k of [-1,1])add(frameMat,.04,h+.06,.16,k*(w/2+.02),(h+.06)/2,0);add(frameMat,w+.1,.045,.16,0,h+.03,0);
 for(const k of [-1,1]){add(metalMat,.035,.16,.02,w*.34,1.02,k*.045);add(metalMat,.13,.025,.025,w*.29,1.02,k*.075);}}
const lvVis=lv=>state.floor<0||lv===state.floor||(state.below&&lv<=state.floor);
function railVis(){const show=!(typeof MEP!=='undefined'&&MEP.active)&&state.mode==='architecture';const cutAt=lv=>state.floor>=0&&lv===state.floor;
 for(const g of Object.values(railGroups)){const lv=g.userData.level;g.visible=show&&lvVis(lv);}
 for(const [lv,pl] of Object.entries(levelClip))pl.constant=cutAt(+lv)?LEVELS[lv].z+LEVELS[lv].h-.2:1e5;
 for(const d of doorDetail)d.visible=show&&lvVis(d.userData.level);}
const prev=sync;sync=function(){prev();railVis();};railVis();
window.AVC_STAIRS26={log,railGroups,upperParts};
if(typeof needsRender!=='undefined')needsRender=true;if(typeof sync==='function')sync();}
if(document.readyState==='complete')run();else window.addEventListener('load',run,{once:true});
})();
