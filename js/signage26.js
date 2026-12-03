/* V26.10.2 · mái đón: bán kính kính cong 3.550 + đoạn thẳng 455 trên mũi; 7 sườn + 2 sườn biên theo mặt bằng mái đón.
   V26.6 · Biển hiệu – logo mặt đứng trục 1 (mặt sảnh chính) và mái đón kính.
   Căn cứ: KT A-2003 Mặt đứng A–C (KT·084) chi tiết 2 Logo lớn 7070×7400, 3 Logo nhỏ 7070×3360 + bảng đèn chữ chạy LED,
   4 Bảng hiệu trên mái đón kính 8518×300, 5 Bản hiệu tầng 11 18050×600;
   KT A-6017 Chi tiết mái đón thép (KT·152): kính cong cường lực 17,52 mm, mũi mái +9,000 vươn 4.005, ốp alu mặt dưới, rộng 8.820.
   Mặt dưới: thanh chống cong ốp alu theo MC 2-2 tại các sườn (mặt cắt đầu mái).
   Logo dựng khối 3D (vòng tròn + ngôi sao 4 cánh nổi mica), chữ dựng nổi; ban đêm chữ và dải LED sáng. Định vị theo scan. */
(function(){'use strict';
if(typeof THREE==='undefined'||typeof floorGroups==='undefined')return;
const BLUE=0x1d3f94,RED=0xdf2a24,WALL=-.26; // mặt ngoài tường trục 1
const GROUP=[];const glowMats=[];
const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.42,metalness:.15,clippingPlanes:[cutPlane],...o});
const matWhite=M(0xf6f7f5,{roughness:.35,metalness:.35}),matBlue=M(BLUE,{roughness:.3}),matRed=M(RED,{roughness:.3}),matSide=M(0xcfd6dc,{metalness:.5,roughness:.3});
const noRay=()=>{};
function holder(lv,name){const g=new THREE.Group();g.name=name;g.userData={level:lv,signage26:true,name};floorGroups[lv].add(g);GROUP.push(g);return g;}
// Nhóm gắn lên mặt trục 1: local X → +Z thế giới (đọc trái → phải nhìn từ phía Tây), local +Z → hướng ra ngoài (–X)
function onFacade(lv,name,zLeft,yBottom,out){const g=holder(lv,name);g.position.set(WALL-out,yBottom,zLeft);g.rotation.y=-Math.PI/2;return g;}
function add(g,mesh,name){mesh.castShadow=true;mesh.receiveShadow=true;mesh.raycast=noRay;mesh.userData={cat:'signage',name,source:'KT A-2003 / A-6017',status:'Biển hiệu dựng theo mặt đứng A-2003; kiểu chữ, màu theo ghi chú bản vẽ (mica dựng nổi); định vị theo scan.'};g.add(mesh);return mesh;}

/* ---------- Logo EVN dạng khối 3D ---------- */
function logo3D(g,cx,cy,R,depth,withDisc){
 const L=new THREE.Group();L.position.set(cx,cy,0);g.add(L);
 if(withDisc){const d=new THREE.Mesh(new THREE.CylinderGeometry(R*1.04,R*1.04,.04,48),matWhite);d.rotation.x=Math.PI/2;d.position.z=.02;add(L,d,'Nền logo');}
 const ring=new THREE.Shape();ring.absarc(0,0,R,0,Math.PI*2,false);const hole=new THREE.Path();hole.absarc(0,0,R*.9,0,Math.PI*2,true);ring.holes.push(hole);
 add(L,new THREE.Mesh(new THREE.ExtrudeGeometry(ring,{depth,bevelEnabled:true,bevelSize:R*.01,bevelThickness:R*.01,curveSegments:48}),[matBlue,matSide]),'Logo EVN · vòng tròn');
 const tip=R*.84,inner=R*.17;
 for(let k=0;k<4;k++){const th=k*Math.PI/2,T=[Math.cos(th)*tip,Math.sin(th)*tip];
  for(const s of [-1,1]){const a=th+s*Math.PI/4,S=[Math.cos(a)*inner,Math.sin(a)*inner],sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(T[0],T[1]);sh.lineTo(S[0],S[1]);sh.lineTo(0,0);
   add(L,new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:depth*1.25,bevelEnabled:false}),[s>0?matRed:matBlue,matSide]),'Logo EVN · cánh sao');}}
 const dot=new THREE.Mesh(new THREE.CylinderGeometry(R*.07,R*.07,depth*1.4,24),matWhite);dot.rotation.x=Math.PI/2;dot.position.z=depth*.7;add(L,dot,'Logo EVN · tâm');
 return L;}

/* ---------- Chữ dựng nổi (nhiều lớp mặt cắt chữ) ---------- */
function textTex(text,font,color,w,h,glowColor){const cv=document.createElement('canvas'),k=Math.min(8192,Math.ceil(w*200))/w;cv.width=Math.ceil(w*k);cv.height=Math.max(32,Math.ceil(h*k));const x=cv.getContext('2d');
 x.clearRect(0,0,cv.width,cv.height);let size=cv.height*.92;x.font=font.replace('{s}',size);let tw=x.measureText(text).width;if(tw>cv.width*.99){size*=cv.width*.99/tw;x.font=font.replace('{s}',size);tw=x.measureText(text).width;}
 x.fillStyle=color;x.textBaseline='middle';x.textAlign='center';x.fillText(text,cv.width/2,cv.height*.54);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
function letters(g,text,x0,y0,w,h,depth,color,opt={}){const font=(opt.weight||'700')+' {s}px '+(opt.family||'"Arial", "Helvetica Neue", sans-serif');
 const face=textTex(text,font,color,w,h),side=textTex(text,font,opt.side||'#8d99a3',w,h);const geo=new THREE.PlaneGeometry(w,h);const n=Math.max(2,Math.round(depth/.012));
 for(let i=0;i<=n;i++){const front=i===n,m=new THREE.MeshStandardMaterial({map:front?face:side,transparent:true,alphaTest:.45,roughness:.35,metalness:front?.1:.4,clippingPlanes:[cutPlane],emissive:front&&opt.glow?new THREE.Color(opt.glow):new THREE.Color(0),emissiveMap:front&&opt.glow?face:null,emissiveIntensity:0});
  const p=new THREE.Mesh(geo,m);p.position.set(x0+w/2,y0+h/2,.002+i*depth/n);add(g,p,'Chữ "'+text+'"');if(front&&opt.glow)glowMats.push({m,max:opt.glowMax||1.2});}
}

/* ---------- 1. Logo lớn tầng 11–12 (chi tiết 2) ---------- */
{const W=7.07,H=7.4,zL=1.6,y0=36.95,g=onFacade(12,'Logo lớn mặt đứng trục 1 · 7070×7400',zL,y0,.12);
 add(g,new THREE.Mesh(new THREE.BoxGeometry(W,H,.1),[matSide,matSide,matSide,matSide,matWhite,matSide]),'Tấm alu trắng logo lớn 7070×7400').position.set(W/2,H/2,-.05);
 for(const y of [H-1.516+.2,1.907+.35])add(g,new THREE.Mesh(new THREE.BoxGeometry(W-.4,.012,.012),matSide),'Ron chia tấm').position.set(W/2,y,.006);
 logo3D(g,W/2,H-1.516-1.705,1.7,.09,false);
 letters(g,'EVN GENCO 2',1.006,1.349,5.028,.62,.06,'#1d3f94',{side:'#13295e',glow:'#cfe0ff',glowMax:.7});
 letters(g,'HPC A VUONG',1.855,.72,3.817,.46,.05,'#1d3f94',{side:'#13295e',glow:'#cfe0ff',glowMax:.7});}

/* ---------- 2. Bản hiệu tầng 11 (chi tiết 5): chữ rời 18050×600 ---------- */
{const g=onFacade(11,'Bản hiệu tầng 11 · 18050×600',-1.7,35.82,.06);
 letters(g,'CÔNG TY CỔ PHẦN THỦY ĐIỆN A VƯƠNG',0,0,18.05,.62,.08,'#1d3f94',{side:'#0f2350',glow:'#ffffff',glowMax:1.6});}

/* ---------- 3. Logo nhỏ trên kính sảnh tầng 2 (chi tiết 3) + bảng đèn chữ chạy LED ---------- */
{const W=7.07,zL=1.6,g=onFacade(2,'Logo nhỏ sảnh tầng 2 · 7070×3360',zL,5.64,.1);
 logo3D(g,2.724+.75,3.36-.493-.75,.75,.06,true);
 letters(g,'EVN GENCO 2',2.4,1.02,2.15,.26,.04,'#1d3f94',{side:'#13295e',glow:'#cfe0ff',glowMax:.6});
 letters(g,'HPC A VUONG',2.85,.78,1.25,.16,.03,'#1d3f94',{side:'#13295e'});
 add(g,new THREE.Mesh(new THREE.BoxGeometry(W,.45,.08),M(0x1d2530,{roughness:.5})),'Bảng đèn chữ chạy LED').position.set(W/2,.225,-.04);
 letters(g,'CÔNG TY CỔ PHẦN THỦY ĐIỆN A VƯƠNG',.25,.08,W-.5,.3,.012,'#ffe9b8',{side:'#594a2a',glow:'#ffd27a',glowMax:2.2});}

/* ---------- 4. Mái đón kính cong theo A-6017 + chữ trên mái đón (chi tiết 4) ---------- */
{for(const m of [...objects])if(/^Mái đón Đại sảnh · phía trục 1|^Thanh treo mái đón trục 1/.test(m.userData.name||'')&&typeof removeV4==='function')removeV4(m);
 const g=holder(2,'Mái đón kính cong · A-6017'),z0=.72,z1=9.54,N=18,PROJ=4.005;
 // MC 2-2: kính cong bán kính ngang 3.550 / đứng 3.300 từ +12,300 xuống +9,000, rồi chạy thẳng 455 trên mũi mái (tổng vươn 4.005)
 const R=3.55,upper=[],lower=[];for(let i=0;i<=N;i++){const t=i/N*Math.PI/2;upper.push([WALL-R*(1-Math.cos(t)),12.3-3.3*Math.sin(t)]);lower.push([WALL-R*Math.sin(t),9.0-3.3*Math.cos(t)]);}
 upper.push([WALL-PROJ,9.0]);
 function ribbon(pts,material,name){const pos=[],idx=[];pts.forEach(([x,y])=>{pos.push(x,y,z0,x,y,z1);});for(let i=0;i<pts.length-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();const m=new THREE.Mesh(geo,material);return add(g,m,name);}
 const glass=new THREE.MeshStandardMaterial({color:0x9fc2d2,transparent:true,opacity:.42,roughness:.06,metalness:.2,side:THREE.DoubleSide,depthWrite:false,clippingPlanes:[cutPlane]});
 const alu=new THREE.MeshStandardMaterial({color:0xe9ecef,roughness:.35,metalness:.45,side:THREE.DoubleSide,clippingPlanes:[cutPlane]});
 const gm=ribbon(upper,glass,'Kính cong cường lực 17,52 mm · mái đón');gm.castShadow=false;gm.renderOrder=3;
 // Sườn thép cong theo nhịp 1655 / 925 (A-6017 MC 3-3)
 const ribMat=M(0x3b4148,{metalness:.6,roughness:.35});
 // Sườn theo mặt bằng mái đón (A-6017 · 1): 530 | 1655 | 925 | 1665 | 950 | 1640 | 950 | 505 → 7 sườn trong + 2 sườn biên
 const RIBS=[.03,.53,2.185,3.11,4.775,5.725,7.365,8.315,8.79].map(d=>z0+d);
 for(const z of RIBS){const curve=new THREE.CatmullRomCurve3(upper.map(([x,y])=>new THREE.Vector3(x,y+.02,z)));add(g,new THREE.Mesh(new THREE.TubeGeometry(curve,24,.035,6,false),ribMat),'Sườn thép hộp mái đón');
  // Thanh chống cong ốp alu 4 mm phía dưới (MC 2-2): từ chân tường +5,700 lên mũi mái +9,000
  if(z===RIBS[0]||z===RIBS[RIBS.length-1])continue;
  const c2=new THREE.CatmullRomCurve3(lower.map(([x,y])=>new THREE.Vector3(x,y,z)));add(g,new THREE.Mesh(new THREE.TubeGeometry(c2,24,.06,8,false),alu),'Thanh chống cong ốp alu · mái đón');}
 // Mũi mái: ốp alu 454×200 và chữ dựng nổi
 const tipX=WALL-PROJ;add(g,new THREE.Mesh(new THREE.BoxGeometry(.454,.2,z1-z0),alu),'Mũi mái đón · ốp alu 454×200').position.set(tipX+.227,8.9,(z0+z1)/2);
 const sg=holder(2,'Bảng hiệu trên mái đón kính · 8518×300');sg.position.set(tipX-.03,9.07,(z0+z1)/2-4.259);sg.rotation.y=-Math.PI/2;
 letters(sg,'CÔNG TY CỔ PHẦN THỦY ĐIỆN A VƯƠNG',0,0,8.518,.3,.05,'#f4f6f8',{side:'#7f8b95',glow:'#ffffff',glowMax:1.8});}

/* ---------- Sáng đèn ban đêm theo giờ (đồng bộ thanh ngày – đêm) ---------- */
let lastH=null;
function glow(){const E=window.AVC&&window.AVC.env26,h=E?E.config.hour:15;if(h===lastH)return;lastH=h;const n=Math.max(0,Math.min(1,(Math.abs(h-13)-4.6)/1.4));glowMats.forEach(o=>{o.m.emissiveIntensity=n*o.max;});needsRender=true;}
setInterval(glow,500);glow();
/* V26.7: ẩn biển hiệu khi đang xem tầng khác (trước đây vẫn nổi lơ lửng ở chế độ xem 1 tầng) */
function signVis(){const all=state.floor<0;GROUP.forEach(g=>{const lv=g.userData.level;g.visible=all||lv===state.floor||(state.below&&lv<=state.floor);});needsRender=true;}
const prevSync=sync;sync=function(){prevSync();signVis();};signVis();
window.AVC_SIGNAGE26={groups:GROUP.map(g=>g.name),source:'KT A-2003 (KT·084), A-6017 (KT·152)'};
if(typeof needsRender!=='undefined')needsRender=true;
})();
