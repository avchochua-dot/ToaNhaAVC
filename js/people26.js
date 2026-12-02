/* V26.5 · Người trong tòa nhà (minh họa sinh động):
   - Nhân viên ngồi làm việc tại cụm bàn / bàn làm việc theo bố trí nội thất KT 7001–7005.
   - Lãnh đạo ngồi tại phòng riêng, thỉnh thoảng đứng dậy đi lại trong phòng rồi quay về chỗ.
   - Khách, nhân viên ra vào sảnh T1: chỉ đi trong sân AVC, theo lối giữa hai hàng xe, lên bậc sảnh, qua lễ tân tới cửa thang máy.
   Không thuộc mô hình kỹ thuật: không vào danh sách cấu kiện, không quét va chạm, không chọn được. */
(function(){'use strict';
const B=window.AVC_INTERIOR24;if(!B||!B.assets||typeof THREE==='undefined')return;
const KEY='AVC_people26';
let enabled=true;try{const v=localStorage.getItem(KEY);if(v!==null)enabled=v==='1';}catch(e){}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
const pick=a=>a[Math.floor(rnd()*a.length)];
const SKIN=[0xe2b48e,0xd6a27a,0xc89068,0xb98159],HAIR=[0x1b1715,0x2a201b,0x3b2c22,0x121010];
const SHIRT=[0xf2f2ee,0xcfe0ee,0x9fbad3,0x4d6f91,0xe8d9c4,0xd7c6dc,0xb9d3c2,0x6f7f8c,0xf0e6c8],PANTS=[0x23293a,0x1d1f24,0x4a4f57,0x6b5b47,0x2f3c52];
const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0});

/* ---------- Ghép hình người thành một khối (ít lệnh vẽ) ---------- */
function part(geo,x,y,z,color,rx=0){const g=geo.clone();if(rx)g.rotateX(rx);g.translate(x,y,z);const n=g.index?g.toNonIndexed():g;const c=new THREE.Color(color),col=new Float32Array(n.attributes.position.count*3);for(let i=0;i<col.length;i+=3){col[i]=c.r;col[i+1]=c.g;col[i+2]=c.b;}n.setAttribute('color',new THREE.BufferAttribute(col,3));if(n.attributes.uv)n.deleteAttribute('uv');return n;}
function merge(parts){let len=0;parts.forEach(p=>len+=p.attributes.position.count);const pos=new Float32Array(len*3),nor=new Float32Array(len*3),col=new Float32Array(len*3);let o=0;
 for(const p of parts){pos.set(p.attributes.position.array,o*3);nor.set(p.attributes.normal.array,o*3);col.set(p.attributes.color.array,o*3);o+=p.attributes.position.count;p.dispose();}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeBoundingSphere();return g;}
const BX=(w,h,d)=>new THREE.BoxGeometry(w,h,d),HEAD=new THREE.SphereGeometry(.105,12,9),LIMB=(r,h)=>new THREE.CylinderGeometry(r,r*.9,h,8);
function look(kind){const skin=pick(SKIN),hair=pick(HAIR);
 if(kind==='boss')return {skin,hair,shirt:0x2a2f3a,pants:0x252830,inner:0xf4f4f2,tie:pick([0x8a2230,0x2a3f7a,0x5a2a4a])};
 if(kind==='guard')return {skin,hair,shirt:0x2c3d5c,pants:0x1f2a3e,inner:0x2c3d5c,tie:0x1f2a3e};
 if(kind==='reception')return {skin,hair,shirt:0xffffff,pants:0x22324a,inner:0xffffff,tie:0x2a6f9a};
 const shirt=pick(SHIRT);return {skin,hair,shirt,pants:pick(PANTS),inner:shirt,tie:null};}
function headParts(L,y,z){return [part(HEAD,0,y,z,L.skin),part(BX(.2,.07,.21),0,y+.08,z-.01,L.hair),part(BX(.2,.12,.05),0,y+.02,z-.1,L.hair)];}
function torsoParts(L,y,z){const p=[part(BX(.36,.5,.21),0,y,z,L.shirt),part(LIMB(.05,.08),0,y+.29,z,L.skin)];
 if(L.tie){p.push(part(BX(.1,.3,.012),0,y+.08,z+.106,L.inner),part(BX(.035,.26,.014),0,y+.07,z+.113,L.tie));}return p;}
function seatedGeo(L){const p=[];
 for(const s of [-1,1]){p.push(part(BX(.14,.14,.44),s*.095,.56,.13,L.pants),part(LIMB(.055,.44),s*.095,.29,.35,L.pants),part(BX(.11,.07,.22),s*.095,.04,.41,0x1a1a1a));
  p.push(part(LIMB(.045,.3),s*.235,.98,-.04,L.shirt),part(LIMB(.04,.3),s*.22,.86,.12,L.shirt,Math.PI/2),part(BX(.07,.05,.08),s*.21,.86,.3,L.skin));}
 p.push(...torsoParts(L,.92,-.05),...headParts(L,1.33,-.04));return merge(p);}
function standGeo(L){return merge([...torsoParts(L,1.12,0),...headParts(L,1.52,0)]);}
function limbGeo(r,h,color,shoe){const p=[part(LIMB(r,h),0,-h/2,0,color)];if(shoe)p.push(part(BX(.11,.07,.24),0,-h-.01,.05,0x1a1a1a));else p.push(part(BX(.07,.08,.07),0,-h-.03,0,shoe===false?0:color));return merge(p);}
function walker(L){const g=new THREE.Group(),body=new THREE.Mesh(standGeo(L),mat);g.add(body);const parts={};
 for(const s of [-1,1]){const hip=new THREE.Group();hip.position.set(s*.095,.86,0);hip.add(new THREE.Mesh(limbGeo(.06,.82,L.pants,true),mat));g.add(hip);parts[s<0?'lh':'rh']=hip;
  const sh=new THREE.Group();sh.position.set(s*.235,1.33,0);const arm=new THREE.Mesh(merge([part(LIMB(.045,.6),0,-.3,0,L.shirt),part(BX(.07,.09,.07),0,-.64,0,L.skin)]),mat);sh.add(arm);g.add(sh);parts[s<0?'la':'ra']=sh;}
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.raycast=()=>{};}});g.userData={people26:true,parts,phase:rnd()*6};return g;}
function setPose(w,phase,amp){const P=w.userData.parts,a=Math.sin(phase)*amp;P.lh.rotation.x=a;P.rh.rotation.x=-a;P.la.rotation.x=-a*.8;P.ra.rotation.x=a*.8;w.children[0].position.y=Math.abs(Math.cos(phase))*amp*.05;}
function seated(L){const m=new THREE.Mesh(seatedGeo(L),mat);m.castShadow=true;m.raycast=()=>{};m.userData={people26:true};return m;}

/* ---------- Chỗ ngồi từ bố trí nội thất ---------- */
function seats(a){const out=[];switch(a.kind){
 case 'desk':out.push({x:0,z:-.75,yaw:0,main:true});for(let n=0;n<(a.visitors||0);n++)out.push({x:(n-(a.visitors-1)/2)*.7,z:1.05,yaw:Math.PI,visitor:true});break;
 case 'meeting':case 'workBench':{const w=a.w||1.5,d=a.d||3,each=Math.floor((a.seats||0)/2),alongX=w>d;for(let i=0;i<each;i++){const t=(i+.5)/each-.5;for(const side of [-1,1])out.push({x:alongX?t*(w-.35):side*(w/2+.42),z:alongX?side*(d/2+.42):t*(d-.35),yaw:alongX?(side<0?0:Math.PI):(side<0?Math.PI/2:-Math.PI/2)});}break;}
 case 'trainingBench':for(let n=0;n<a.seats;n++)out.push({x:(n-(a.seats-1)/2)*.9,z:-.65,yaw:0});break;
 case 'chair':if(a.office)out.push({x:0,z:0,yaw:0});break;}
 return out;}
const BOSS=/^(DG1|DG2|DG|CHAIR|BOARD1|BOARD2|BOARD3|BKS-CHIEF|ACCOUNTANT)$/;
const roomKey=r=>r.id.split('-').slice(2).join('-');
function fillRate(a){const r=a.room,k=roomKey(r);
 if(a.kind==='workBench')return .85;if(a.kind==='trainingBench')return .45;
 if(a.kind==='meeting'){if(r.level===7&&k==='MEETING')return .6;if(k==='DINING')return .38;if(/^LIVING/.test(k))return .3;return 0;}
 if(a.kind==='chair')return r.type==='lobby'?.67:0;return 1;}

const groupsByLevel=[],seatedList=[],bosses=[],walkers=[];
function container(lv){if(!groupsByLevel[lv]){const g=new THREE.Group();g.name='Người · '+LEVELS[lv].name;g.userData={level:lv,people26:true};floorGroups[lv].add(g);groupsByLevel[lv]=g;}return groupsByLevel[lv];}
const toFloor=(a,lx,lz)=>{const c=Math.cos(a.yaw||0),s=Math.sin(a.yaw||0);return {x:a.x+lx*c+lz*s,z:a.z-lx*s+lz*c};};
for(const a of B.assets){if(!a.group||!a.room)continue;const k=roomKey(a.room),boss=a.kind==='desk'&&BOSS.test(k);
 for(const s of seats(a)){
  if(boss&&s.main){const L=look('boss'),m=seated(L);m.position.set(s.x,0,s.z);m.rotation.y=s.yaw;a.group.add(m);
   const w=walker(L);w.visible=false;container(a.level).add(w);
   const st=toFloor(a,s.x,s.z-.55),sp=toFloor(a,s.x,s.z);
   bosses.push({asset:a,seatMesh:m,w,room:a.room,stand:st,seatPos:sp,facing:(a.yaw||0)+s.yaw,state:'sit',t:15+rnd()*30,path:[],speed:.75+rnd()*.25});continue;}
  if(s.visitor){if(rnd()<.25&&/CHIEF|BKS|ACCOUNT/.test(k)){const m=seated(look('staff'));m.position.set(s.x,0,s.z);m.rotation.y=s.yaw;a.group.add(m);seatedList.push(m);}continue;}
  const rate=a.kind==='desk'?(a.room.type==='technical'?0:.9):fillRate(a);if(rnd()>=rate)continue;
  const m=seated(look(a.room.type==='lobby'?'reception':'staff'));m.position.set(s.x,0,s.z);m.rotation.y=s.yaw;a.group.add(m);seatedList.push(m);}}

/* ---------- Lãnh đạo đi lại trong phòng ---------- */
function roomPoints(b){const r=b.room,[x0,z0,x1,z1]=r.bounds,lv=r.level,inner=B.data.rooms.filter(o=>o.level===lv&&o!==r&&o.bounds[0]>=x0-.01&&o.bounds[2]<=x1+.01&&o.bounds[1]>=z0-.01&&o.bounds[3]<=z1+.01);
 const furn=B.assets.filter(a=>a.room===r&&a.group),pts=[];
 for(let x=x0+.8;x<=x1-.8;x+=.5)for(let z=z0+.8;z<=z1-.8;z+=.5){if(inner.some(o=>x>o.bounds[0]-.3&&x<o.bounds[2]+.3&&z>o.bounds[1]-.3&&z<o.bounds[3]+.3))continue;
  if(furn.some(a=>Math.hypot(a.x-x,a.z-z)<(a.kind==='desk'||a.kind==='meeting'?1.35:a.kind==='sofa'?1.2:.95)))continue;pts.push({x,z});}
 return pts;}
bosses.forEach(b=>b.pts=roomPoints(b));
function bossPlan(b){const n=2+Math.floor(rnd()*3),path=[{...b.stand,pause:.6}];for(let i=0;i<n&&b.pts.length;i++)path.push({...pick(b.pts),pause:1.5+rnd()*3.5});path.push({...b.stand,pause:.3});b.path=path;}

/* ---------- Người ra vào sảnh T1 ---------- */
const Y0=.05,YL=1.45,YF=1.5;
/* V26.7: chỉ đi trong sân kẻ ô của AVC (x −23,05…−1,51; z 0…15,5), không đi sang đất lân cận,
   đi giữa lối xe giữa hai hàng ô đỗ (z 5,4…9,6) nên không xuyên qua ô tô; vào sảnh rồi tới cửa thang máy. */
const GX=-22.3,LANE1=7.0,LANE2=8.1;
const IN_LOBBY=[[-.5,YL,5.4],[.7,YF,4.8],[4.2,YF,4.1],[6.0,YF,3.25,3],[6.9,YF,8.5],[6.85,YF,11.6]];
const toLift=z=>[[6.85,YF,z],[z<14.5?5.95:7.7,YF,z,2]];
const viaStair=l=>[[-6,Y0,l],[-4.5,Y0,l],[-1.5,YL,l]];
const ARRIVE=[[GX,Y0,.35],[GX,Y0,LANE1],...viaStair(LANE1),...IN_LOBBY,...toLift(13.2)];
const ARRIVE2=[[-15.75,Y0,10.0],[-15.75,Y0,LANE2],...viaStair(LANE2),[-.5,YL,5.6],[.7,YF,5.0],[3.6,YF,6.2],[6.4,YF,9.6],[6.85,YF,11.6],...toLift(15.9)];
const DRIVER=[[-16.72,Y0,4.7],[-16.72,Y0,LANE1],...viaStair(LANE1),...IN_LOBBY,...toLift(15.9)];
const LEAVE=[[5.95,YF,13.2],[6.85,YF,13.2],[6.85,YF,11.6],[6.9,YF,8.5],[4.2,YF,4.4],[.7,YF,5.0],[-.5,YL,5.8],[-1.5,YL,LANE2],[-4.5,Y0,LANE2],[-6,Y0,LANE2],[GX,Y0,LANE2],[GX,Y0,.35]];
const LEAVE2=[[7.7,YF,15.9],[6.85,YF,15.9],[6.85,YF,11.6],[6.4,YF,9.6],[3.6,YF,6.2],[.7,YF,5.0],[-.5,YL,5.6],[-1.5,YL,LANE1],[-4.5,Y0,LANE1],[-6,Y0,LANE1],[-14.07,Y0,LANE1],[-14.07,Y0,4.7]];
const VISIT=[[GX,Y0,.35],[GX,Y0,LANE1],...viaStair(LANE1),[-.5,YL,5.0],[.7,YF,4.7],[5.0,YF,3.3,5],[10.5,YF,4.6],[13.2,YF,4.6,1],[15.5,YF,4.4]];
const ROUTES=[ARRIVE,LEAVE,ARRIVE2,LEAVE2,DRIVER,VISIT,LEAVE];
const lobby=container(1);
for(let i=0;i<16;i++){const w=walker(look(rnd()<.15?'boss':'staff'));lobby.add(w);const route=ROUTES[i%ROUTES.length],seg=Math.floor(rnd()*(route.length-1));walkers.push({w,route,seg,u:rnd(),wait:i%4===3?rnd()*4:0,speed:1.05+rnd()*.35,hold:0});w.visible=false;}
// Đặt sẵn vị trí ban đầu để sảnh có người ngay khi mở
walkers.forEach(o=>{if(o.wait>0)return;const a=o.route[o.seg],b=o.route[o.seg+1];o.w.position.set(a[0]+(b[0]-a[0])*o.u,a[1]+(b[1]-a[1])*o.u,a[2]+(b[2]-a[2])*o.u);o.w.rotation.y=Math.atan2(b[0]-a[0],b[2]-a[2]);o.w.visible=true;setPose(o.w,o.w.userData.phase,.42);});
// Bảo vệ đứng cạnh cửa, hai người trò chuyện trong sảnh, hai người chơi bóng bàn T6
function stander(L,lv,x,y,z,yaw){const w=walker(L);w.position.set(x,y,z);w.rotation.y=yaw;setPose(w,0,0);container(lv).add(w);w.userData.idle=true;return w;}
const idle=[stander(look('guard'),1,1.1,YF,6.4,Math.PI*.5),stander(look('staff'),1,9.6,YF,6.8,-Math.PI*.5),stander(look('staff'),1,8.9,YF,6.8,Math.PI*.5)];
const pp=B.assets.filter(a=>a.kind==='pingpong');pp.slice(0,2).forEach(a=>{const p1=toFloor(a,0,-1.75),p2=toFloor(a,0,1.75),y=LEVELS[a.level].z+.04;idle.push(stander(look('staff'),a.level,p1.x,y,p1.z,a.yaw||0),stander(look('staff'),a.level,p2.x,y,p2.z,(a.yaw||0)+Math.PI));});

/* ---------- Cập nhật ---------- */
function moveAlong(o,dt){const r=o.route;if(o.wait>0){o.wait-=dt;o.w.visible=false;return;}
 if(o.hold>0){o.hold-=dt;setPose(o.w,o.w.userData.phase,0);return;}
 o.w.visible=true;const a=r[o.seg],b=r[o.seg+1];if(!b){o.seg=0;o.u=0;o.wait=1.5+rnd()*4;o.w.visible=false;return;}
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dz)||.01;o.u+=o.speed*dt/L;
 if(o.u>=1){o.seg++;o.u=0;if(b[3])o.hold=b[3];return;}
 o.w.position.set(a[0]+dx*o.u,a[1]+dy*o.u,a[2]+dz*o.u);o.w.rotation.y=Math.atan2(dx,dz);o.w.userData.phase+=o.speed*dt*5.2;setPose(o.w,o.w.userData.phase,.42);}
function updateBoss(b,dt){b.t-=dt;const y=LEVELS[b.room.level].z+.04;
 if(b.state==='sit'){if(b.t<=0&&b.pts.length){b.state='walk';bossPlan(b);b.i=0;b.hold=0;b.seatMesh.visible=false;b.w.visible=true;b.w.position.set(b.seatPos.x,y,b.seatPos.z);}return;}
 if(b.hold>0){b.hold-=dt;setPose(b.w,b.w.userData.phase,0);return;}
 const tgt=b.path[b.i];if(!tgt){b.state='sit';b.t=25+rnd()*45;b.seatMesh.visible=true;b.w.visible=false;return;}
 const dx=tgt.x-b.w.position.x,dz=tgt.z-b.w.position.z,d=Math.hypot(dx,dz);
 if(d<.05){b.i++;b.hold=tgt.pause||0;return;}
 const s=Math.min(d,b.speed*dt);b.w.position.x+=dx/d*s;b.w.position.z+=dz/d*s;b.w.position.y=y;b.w.rotation.y=Math.atan2(dx,dz);b.w.userData.phase+=s*5.6;setPose(b.w,b.w.userData.phase,.35);}
function visibleChain(o){while(o){if(!o.visible)return false;o=o.parent;}return true;}
let last=performance.now(),acc=0;
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.1,(now-last)/1000);last=now;
 const active=enabled&&document.visibilityState!=='hidden'&&(!window.AVC_DESKTOP||window.AVC_DESKTOP.workspace==='model')&&!document.querySelector('dialog[open]');if(!active)return;
 walkers.forEach(o=>moveAlong(o,dt));bosses.forEach(b=>updateBoss(b,dt));
 acc+=dt;const fps=span<55?30:15;if(acc<1/fps)return;acc=0;
 if(walkers.some(o=>o.w.visible&&visibleChain(o.w.parent))||bosses.some(b=>b.state==='walk'&&visibleChain(b.w.parent)))needsRender=true;}
requestAnimationFrame(tick);

function applyVis(){const mep=typeof MEP!=='undefined'&&MEP.active,show=enabled&&!mep&&state.mode==='architecture';const lvVis=lv=>state.floor<0||lv===state.floor||(state.below&&lv<=state.floor);groupsByLevel.forEach((g,lv)=>{if(g)g.visible=show&&lvVis(lv);});seatedList.forEach(m=>m.visible=show);bosses.forEach(b=>{b.seatMesh.visible=show&&b.state==='sit';});needsRender=true;}
const previous=sync;sync=function(){previous();applyVis();};
window.AVC_PEOPLE26={get enabled(){return enabled;},toggle(){enabled=!enabled;try{localStorage.setItem(KEY,enabled?'1':'0');}catch(e){}applyVis();toast(enabled?'Đã bật người trong tòa nhà.':'Đã tắt người trong tòa nhà.');},
 counts:()=>({seated:seatedList.length,bosses:bosses.length,lobbyWalkers:walkers.length,idle:idle.length})};
applyVis();
})();
