/* V26.1: SketchUp-style presentation layer.
   Chỉ thay đổi cách hiển thị (nét viền, bảng màu, bầu trời/mặt đất, trục RGB, cảnh lưu sẵn).
   Không sửa hình học, mã cấu kiện, số liệu, va chạm hay khối lượng. Tắt là trả lại nguyên trạng. */
(function(){'use strict';
if(typeof THREE==='undefined'||typeof scene==='undefined')return;
const KEY='AVC_sketchup26';
const STYLES={
 arch:{name:'Kiến trúc',note:'Mặt trắng ngà, nét đen, trời và đất kiểu SketchUp mặc định.'},
 sketch:{name:'Phác thảo tay',note:'Nét kéo dài, nét đúp như vẽ tay trên giấy – hợp trình bày phương án.'},
 mono:{name:'Đơn sắc',note:'Toàn bộ mặt trắng, nét đen – giống bản in đen trắng của SketchUp.'},
 color:{name:'Màu gốc + nét',note:'Giữ màu vật liệu của mô hình hiện tại, thêm nét viền và ánh sáng phẳng.'}
};
let cfg={on:false,style:'arch',edges:true,shadows:false,axes:true,sky:true,facade:true};
try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
if(!STYLES[cfg.style])cfg.style='arch';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch(e){}};

/* ---------- Bảng màu kiểu SketchUp theo loại cấu kiện ---------- */
const PAL={wall:0xf3f0e9,rcwall:0xdcd8cf,slab:0xe2ded6,column:0xe9e5dd,beam:0xe4e0d8,stair:0xd9d5cc,ceiling:0xf6f5f1,foundation:0xb9b4aa,door:0xb48c62,doorTrim:0x5b5248,glass:0x9cc4de};
const ARCH_CATS=new Set(['wall','rcwall','slab','column','beam','stair','ceiling','foundation','door','doorTrim','glass']);
const orig=new Map();      // material -> trạng thái gốc
function remember(m){if(!orig.has(m))orig.set(m,{color:m.color?m.color.getHex():null,map:m.map||null,roughness:m.roughness,metalness:m.metalness,envMapIntensity:m.envMapIntensity});}
function restoreMaterials(){for(const [m,o] of orig){if(o.color!==null&&m.color)m.color.setHex(o.color);m.map=o.map;if(o.roughness!==undefined)m.roughness=o.roughness;if(o.metalness!==undefined)m.metalness=o.metalness;m.needsUpdate=true;}orig.clear();}
const soften=(hex,amt)=>{const c=new THREE.Color(hex),h={};c.getHSL(h);c.setHSL(h.h,h.s*(1-amt),Math.min(.92,h.l+(1-h.l)*amt*.35));return c.getHex();};
function paintMaterial(m,cat,style){
 if(!m||!m.isMeshStandardMaterial&&!m.isMeshLambertMaterial&&!m.isMeshPhongMaterial)return;remember(m);const o=orig.get(m);
 if('roughness' in m)m.roughness=1;if('metalness' in m)m.metalness=0;
 if(style==='mono'){if(cat==='glass')m.color.setHex(0xc9dbe6);else m.color.setHex(cat==='doorTrim'?0x9a9a9a:0xfbfbf9);m.map=null;}
 else if(style==='color'){if(o.color!==null)m.color.setHex(o.color);}
 else if(ARCH_CATS.has(cat)){m.color.setHex(PAL[cat]);if(cat==='slab'&&o.map){m.color.setHex(0xf1efea);}else if(cat!=='door')m.map=null;}
 else if(o.color!==null)m.color.setHex(soften(o.color,style==='sketch'?.45:.18));
 m.needsUpdate=true;}

/* ---------- Nét viền (edges) ---------- */
const edgeCache=new Map(); // geometry.uuid -> {plain, ext}
const lineMat={plain:new THREE.LineBasicMaterial({color:0x1b1b1b,clippingPlanes:[cutPlane]}),sketch:new THREE.LineBasicMaterial({color:0x2b2b2b,transparent:true,opacity:.85,clippingPlanes:[cutPlane]}),sketch2:new THREE.LineBasicMaterial({color:0x3a3a3a,transparent:true,opacity:.45,clippingPlanes:[cutPlane]}),glass:new THREE.LineBasicMaterial({color:0x3f6178,clippingPlanes:[cutPlane]})};
function edgesFor(geom){let e=edgeCache.get(geom.uuid);if(e)return e;
 const plain=new THREE.EdgesGeometry(geom,28),p=plain.attributes.position.array,ext=new Float32Array(p.length),jit=new Float32Array(p.length);
 let seed=geom.uuid.charCodeAt(0)+geom.uuid.charCodeAt(5);const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280-.5;};
 for(let i=0;i<p.length;i+=6){const dx=p[i+3]-p[i],dy=p[i+4]-p[i+1],dz=p[i+5]-p[i+2],L=Math.hypot(dx,dy,dz)||1,k=.045;
  ext[i]=p[i]-dx*k;ext[i+1]=p[i+1]-dy*k;ext[i+2]=p[i+2]-dz*k;ext[i+3]=p[i+3]+dx*k;ext[i+4]=p[i+4]+dy*k;ext[i+5]=p[i+5]+dz*k;
  for(let j=0;j<6;j++)jit[i+j]=p[i+j]+rnd()*.012;}
 const eg=new THREE.BufferGeometry();eg.setAttribute('position',new THREE.BufferAttribute(ext,3));
 const jg=new THREE.BufferGeometry();jg.setAttribute('position',new THREE.BufferAttribute(jit,3));
 e={plain,ext:eg,jit:jg};edgeCache.set(geom.uuid,e);return e;}
const noRay=()=>{};
const skipCat=new Set(['labels','roomLabel','axes','roomSign']);
function wantsEdges(m){const d=m.userData||{};if(!m.isMesh||m.isInstancedMesh||d.render24Decal||d.roomSignFace||d.su26||skipCat.has(d.cat))return false;
 if(!m.geometry||!m.geometry.attributes||!m.geometry.attributes.position)return false;if(m.material&&(m.material.opacity<.15||m.material.isSpriteMaterial))return false;
 if(m.geometry.attributes.position.count>1400)return false;return true;}
function visibleChain(o){while(o){if(!o.visible)return false;o=o.parent;}return true;}
const edgeOwners=[];
function ensureEdges(){if(!cfg.edges)return;let made=0;
 model.traverse(m=>{if(made>6000||!m.isMesh||m.userData._su26Edges!==undefined||!visibleChain(m))return;if(!wantsEdges(m)){m.userData._su26Edges=null;return;}
  const e=edgesFor(m.geometry),glass=m.userData.cat==='glass',g=new THREE.Group();g.userData={su26:true};
  const a=new THREE.LineSegments(e.plain,glass?lineMat.glass:lineMat.plain);a.userData={su26:'plain'};
  const b=new THREE.LineSegments(e.ext,lineMat.sketch);b.userData={su26:'ext'};
  const c=new THREE.LineSegments(e.jit,lineMat.sketch2);c.userData={su26:'jit'};
  for(const l of [a,b,c]){l.raycast=noRay;l.matrixAutoUpdate=true;g.add(l);}g.raycast=noRay;m.add(g);m.userData._su26Edges=g;edgeOwners.push(m);made++;});
 if(made>6000)setTimeout(()=>{if(cfg.on){ensureEdges();refreshEdges();needsRender=true;}},60);}
function refreshEdges(){const sketch=cfg.style==='sketch',show=cfg.on&&cfg.edges;
 for(const m of edgeOwners){const g=m.userData._su26Edges;if(!g)continue;g.visible=show;g.children[0].visible=!sketch;g.children[1].visible=sketch;g.children[2].visible=sketch;}}


/* ---------- V26.2 · Mặt dựng theo bản vẽ KT 082–085 (A-2001…2004) ----------
   Tường sơn trắng EP/C1, cửa kính đứng VK chạy suốt nhóm tầng; theo chi tiết VK2 (A-5004) dải đặc 450 nằm tại cao độ sàn
   (che mép sàn/dầm): đai trắng ở đỉnh mỗi nhóm, panel trong khung kính tại sàn giữa nhóm; khung nhôm RAL7021, cặp ô kính rộng + hẹp (khe tường 250) đảo chiều theo từng dải.
   Nhịp ngang mặt 1–5 lấy theo kích thước ghi trên A-2001; mặt bên lấy theo nhịp A-2004 (sơ bộ, co giãn vừa 23,8 m). */
const FAC={built:false,groups:[],orig:[]};
const BANDS=[[5.7,9.0],[9.0,15.6],[15.6,22.5],[22.5,29.1],[29.1,35.7],[35.7,44.45]],PARAPET=44.9,SLABS=[9.0,12.3,15.6,18.9,22.5,25.8,29.1,32.4,35.7,39.0,43.2];
const pair=(w,n)=>[['W',w],['P',.25],['N',n]];
const SPEC_FRONT=[['P',1.02],...pair(.8,.45),['P',.7],...pair(.8,.45),['P',1.0],...pair(1.6,.45),['P',1.2],...pair(1.15,.45),['P',2.85],...pair(1.05,.45),['P',.7],...pair(1.05,.45),['P',.7],...pair(1.05,.45),['P',.7],...pair(1.05,.45),['P',.82]];
const sideSpec=stair=>[['P',2.0],...pair(1.56,.45),['P',.71],...pair(1.56,.45),['P',.71],...pair(1.56,.45),['P',.71],...pair(1.4,.45),[stair?'S':'P',1.2],...pair(1.4,.45),['P',.7],...pair(1.4,.45),['P',.7],...pair(1.4,.45),['P',1.87]];
function flipPairs(spec){const out=[];for(let i=0;i<spec.length;i++){const a=spec[i];if(a[0]==='W'&&spec[i+2]&&spec[i+2][0]==='N'){out.push(spec[i+2],spec[i+1],a);i+=2;}else out.push(a);}return out;}
function levelOf(y){let lv=1;for(let i=1;i<LEVELS.length;i++)if(y>=LEVELS[i].z-.001)lv=i;return lv;}
function buildFacade(){if(FAC.built)return;FAC.built=true;
 const buckets={};const B=(lv,k)=>{const key=lv+'_'+k;return buckets[key]||(buckets[key]={lv,k,pos:[],nrm:[],edge:[]});};
 // face: o = gốc theo trục u, du = hướng u (x/z), n = pháp tuyến ra ngoài, w = vị trí mặt ngoài
 const FACES=[{axis:'x',u0:-.2,len:24.0,plane:22.45,out:1,spec:SPEC_FRONT},{axis:'x',u0:-.2,len:24.0,plane:-1.75,out:-1,spec:SPEC_FRONT},{axis:'z',u0:-1.75,len:24.2,plane:-.15,out:-1,spec:sideSpec(false)},{axis:'z',u0:-1.75,len:24.2,plane:23.75,out:1,spec:sideSpec(true)}];
 function put(f,k,u0,u1,y0,y1,d0,d1){if(u1-u0<1e-3||y1-y0<1e-3)return;const lv=levelOf((y0+y1)/2),b=B(lv,k);
  const w0=f.plane+f.out*d0,w1=f.plane+f.out*d1,a=Math.min(w0,w1),c=Math.max(w0,w1);
  const [x0,x1,z0,z1]=f.axis==='x'?[u0,u1,a,c]:[a,c,u0,u1];
  const v=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
  const F=[[0,3,2,1,[0,0,-1]],[4,5,6,7,[0,0,1]],[0,4,7,3,[-1,0,0]],[1,2,6,5,[1,0,0]],[3,7,6,2,[0,1,0]],[0,1,5,4,[0,-1,0]]];
  for(const q of F){for(const t of [0,1,2,0,2,3]){b.pos.push(...v[q[t]]);b.nrm.push(...q[4]);}}
  for(const [i,j] of [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])b.edge.push(...v[i],...v[j]);}
 for(const f of FACES){const tot=f.spec.reduce((s,a)=>s+a[1],0),sc=f.len/tot;
  BANDS.forEach(([b0,b1],bi)=>{const spec=bi%2?flipPairs(f.spec):f.spec;const cuts=[b0,...SLABS.filter(s=>s>b0+.01&&s<b1-.01),b1];
   const panels=SLABS.filter(s=>s>b0+.01&&s<b1-.01).map(s=>[s-.425,s-.025]);
   for(let k=0;k<cuts.length-1;k++){const y0=cuts[k],y1=cuts[k+1];let u=f.u0;
    for(const [t,w] of spec){const u0=u,u1=u+w*sc;u=u1;
     if(t==='P'){put(f,'wall',u0,u1,y0,y1,-.12,.2);continue;}
     if(t==='S'){put(f,'wall',u0,u1,y0,y1,-.12,.2);const m=(u0+u1)/2;const g0=y0+1.05,g1=Math.min(y1-.35,y0+2.25);put(f,'wall',m-.5,m+.5,g0,g1,-.12,.26);put(f,'glass',m-.42,m+.42,g0+.08,g1-.08,.2,.23);put(f,'frame',m-.5,m+.5,g0,g0+.06,.2,.29);continue;}
     const last=k===cuts.length-2;let g0=y0,yt=y1;if(last){put(f,'wall',u0,u1,y1-.45,y1,-.12,.2);yt=y1-.45;}
     const solids=panels.map(p=>[Math.max(p[0],g0),Math.min(p[1],yt)]).filter(p=>p[1]-p[0]>.01);
     let cur=g0;const seg=[];for(const p of solids){seg.push([cur,p[0]]);put(f,'panel',u0,u1,p[0],p[1],-.02,.06);cur=p[1];}seg.push([cur,yt]);
     for(const [s0,s1] of seg){if(s1-s0<.02)continue;put(f,'glass',u0+.03,u1-.03,s0,s1,.0,.03);
      put(f,'frame',u0,u0+.05,s0,s1,.0,.12);put(f,'frame',u1-.05,u1,s0,s1,.0,.12);if(s0!==y0||k===0)put(f,'frame',u0,u1,s0,s0+.05,.0,.12);if(s1!==y1||last)put(f,'frame',u0,u1,s1-.05,s1,.0,.12);}
     }}
  });
  put(f,'wall',f.u0,f.u0+f.len,44.45,PARAPET,-.12,.2);}
 const mats={wall:new THREE.MeshStandardMaterial({color:0xf2f0ea,roughness:.9,metalness:0,clippingPlanes:[cutPlane]}),
  glass:new THREE.MeshStandardMaterial({color:0x8fb6cf,roughness:.15,metalness:.2,transparent:true,opacity:.42,depthWrite:false,clippingPlanes:[cutPlane]}),
  panel:new THREE.MeshStandardMaterial({color:0x5d7183,roughness:.5,metalness:.15,clippingPlanes:[cutPlane]}),
  frame:new THREE.MeshStandardMaterial({color:0x34383b,roughness:.6,metalness:.2,clippingPlanes:[cutPlane]})};
 FAC.mats=mats;
 for(let lv=0;lv<LEVELS.length;lv++){const g=new THREE.Group();g.userData={level:lv,su26:'facade'};g.visible=false;floorGroups[lv].add(g);FAC.groups[lv]=g;}
 for(const b of Object.values(buckets)){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(b.pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(b.nrm,3));
  const m=new THREE.Mesh(geo,mats[b.k]);m.userData={cat:b.k==='glass'?'glass':'facade26',level:b.lv,su26Facade:b.k,name:'Mặt dựng theo bản vẽ KT 082–085',_su26Edges:null};m.raycast=noRay;m.castShadow=b.k!=='glass';m.receiveShadow=true;
  if(b.k==='glass')m.renderOrder=2;
  const eg=new THREE.BufferGeometry();eg.setAttribute('position',new THREE.Float32BufferAttribute(b.edge,3));const l=new THREE.LineSegments(eg,b.k==='glass'?lineMat.glass:lineMat.plain);l.raycast=noRay;l.userData={su26:'facadeEdge'};m.add(l);
  FAC.groups[b.lv].add(m);}
 for(const m of objects)if(m.userData.v4facade&&m.userData.level>=2)FAC.orig.push(m);}
function applyFacade(){const on=cfg.on&&cfg.facade&&state.mode==='architecture'&&!(typeof MEP!=='undefined'&&MEP.active);
 if(on)buildFacade();if(!FAC.built)return;
 const isAll=state.floor<0,glassOn=state.categories.glass!==false,wallOn=state.categories.wall!==false&&!state.plan;
 for(let lv=0;lv<FAC.groups.length;lv++){const g=FAC.groups[lv];if(!g)continue;g.visible=on&&(isAll||lv===state.floor||(state.below&&lv<=state.floor));
  for(const m of g.children){m.visible=m.userData.su26Facade==='glass'?glassOn:wallOn;const l=m.children[0];if(l)l.visible=cfg.edges;}}
 for(const m of FAC.orig)if(on)m.visible=false;
 const sk=cfg.style==='sketch',mono=cfg.style==='mono';FAC.mats.wall.color.setHex(mono?0xfbfbf9:0xf2f0ea);FAC.mats.panel.color.setHex(mono?0xd8d8d6:0x5d7183);FAC.mats.frame.color.setHex(mono?0x9a9a9a:0x34383b);FAC.mats.glass.color.setHex(mono?0xc9dbe6:0x8fb6cf);
 for(const g of FAC.groups)for(const m of g.children){const l=m.children[0];if(l)l.material=m.userData.su26Facade==='glass'?lineMat.glass:(sk?lineMat.sketch:lineMat.plain);}}

/* ---------- Bầu trời + mặt đất (nền màn hình có đường chân trời theo góc nghiêng) ---------- */
let dome=null;const _p=new THREE.Vector3();
function buildDome(){const mat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{h:{value:-.3},skyTop:{value:new THREE.Color(0x86b0d6)},skyLow:{value:new THREE.Color(0xe4eef5)},gNear:{value:new THREE.Color(0xc4c0aa)},gFar:{value:new THREE.Color(0xdcd8c6)}},
 vertexShader:'varying float vy;void main(){vy=position.y;gl_Position=vec4(position.xy,.99999,1.);}',
 fragmentShader:'uniform float h;uniform vec3 skyTop,skyLow,gNear,gFar;varying float vy;void main(){vec3 c;if(vy>=h){float k=clamp((vy-h)/max(.05,1.-h),0.,1.);c=mix(skyLow,skyTop,pow(k,.7));}else{float k=clamp((h-vy)/max(.05,h+1.),0.,1.);c=mix(gFar,gNear,pow(k,.8));}gl_FragColor=vec4(c,1.);}'});
 dome=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);dome.renderOrder=-1000;dome.frustumCulled=false;dome.raycast=noRay;dome.userData={su26:'dome'};
 dome.onBeforeRender=(r,s,cam)=>{_p.set(target.x,0,target.z).project(cam);const k=Math.min(1,Math.max(0,pitch/1.1));mat.uniforms.h.value=Math.min(1.4,_p.y+(1.35-_p.y)*k);};
 dome.visible=false;scene.add(dome);}

/* ---------- Trục đỏ / xanh lá / xanh dương ---------- */
let axesGroup=null;
function buildAxes(){axesGroup=new THREE.Group();axesGroup.userData={su26:'axes'};const L=60;
 const mk=(a,b,color,dashed)=>{const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a),new THREE.Vector3(...b)]);const m=dashed?new THREE.LineDashedMaterial({color,dashSize:.6,gapSize:.45,depthTest:true}):new THREE.LineBasicMaterial({color});const l=new THREE.Line(g,m);if(dashed)l.computeLineDistances();l.raycast=noRay;axesGroup.add(l);};
 mk([0,.03,0],[L,.03,0],0xd8262a,false);mk([0,.03,0],[-L*.4,.03,0],0xd8262a,true);
 mk([0,.03,0],[0,.03,L],0x1f9a3a,false);mk([0,.03,0],[0,.03,-L*.4],0x1f9a3a,true);
 mk([0,0,0],[0,L,0],0x2546d6,false);mk([0,0,0],[0,-8,0],0x2546d6,true);
 axesGroup.visible=false;scene.add(axesGroup);}

/* ---------- Cảnh lưu sẵn (Scenes) có chuyển cảnh mượt ---------- */
const C0={x:11.8,z:10.3};
const SCENES=[
 {id:'persp',name:'Phối cảnh',v:{yaw:.72,pitch:.32,span:82,t:[7,20,9]},f:{span:40}},
 {id:'e15',name:'Mặt đứng 1–5',v:{yaw:0,pitch:0,span:74,t:[C0.x,19.5,C0.z]},f:{span:34,pitch:.06}},
 {id:'e51',name:'Mặt đứng 5–1',v:{yaw:Math.PI,pitch:0,span:74,t:[C0.x,19.5,C0.z]},f:{span:34,pitch:.06}},
 {id:'eac',name:'Mặt đứng A–C',v:{yaw:-Math.PI/2,pitch:0,span:74,t:[C0.x,19.5,C0.z]},f:{span:34,pitch:.06}},
 {id:'eca',name:'Mặt đứng C–A',v:{yaw:Math.PI/2,pitch:0,span:74,t:[C0.x,19.5,C0.z]},f:{span:34,pitch:.06}},
 {id:'top',name:'Mặt bằng',v:{yaw:0,pitch:1.5607,span:44,t:[C0.x,22,C0.z]},f:{span:36}},
 {id:'bird',name:'Toàn khu',v:{yaw:-.62,pitch:.55,span:105,t:[4,6,14]},f:{span:62}}
];
let anim=null;
function goScene(s){const fl=state.floor>=0,v=fl?{...s.v,...s.f,t:[s.id==='persp'?C0.x:s.v.t[0],LEVELS[state.floor].z+1.4,s.id==='persp'?C0.z:s.v.t[2]]}:s.v,ty=v.t[1];
 const from={yaw,pitch,span,t:target.clone()},to={yaw:v.yaw,pitch:v.pitch,span:v.span,t:new THREE.Vector3(v.t[0],ty,v.t[2])};
 let dy=to.yaw-from.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));to.yaw=from.yaw+dy;
 if(state.auto){state.auto=false;const a=$('autorotate');if(a)a.checked=false;}
 const t0=performance.now(),D=750;cancelAnimationFrame(anim);
 const step=now=>{let k=Math.min(1,(now-t0)/D);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  yaw=from.yaw+(to.yaw-from.yaw)*k;pitch=from.pitch+(to.pitch-from.pitch)*k;span=from.span+(to.span-from.span)*k;target.lerpVectors(from.t,to.t,k);
  resize();updateCamera();if(k<1)anim=requestAnimationFrame(step);};anim=requestAnimationFrame(step);
 tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.scene===s.id));}

/* ---------- Ánh sáng ---------- */
const hemis=()=>scene.children.filter(l=>l.isHemisphereLight);
function lightFor(){const e=state.floor>=0?LEVELS[state.floor].z:23;sun.position.set(-38,e+55,46);sun.target.position.set(12,e,10);if(!sun.target.parent)scene.add(sun.target);
 sun.intensity=cfg.style==='mono'?1.15:1.35;fill.intensity=.55;hemis().forEach(h=>{h.intensity=cfg.style==='mono'?2.1:1.85;h.color.setHex(0xffffff);h.groundColor.setHex(0xb4b3ab);});}
let hemiOrig=null;
function rememberLights(){if(hemiOrig)return;hemiOrig=hemis().map(h=>({h,c:h.color.getHex(),g:h.groundColor.getHex()}));}
function restoreLights(){if(!hemiOrig)return;hemiOrig.forEach(o=>{o.h.color.setHex(o.c);o.h.groundColor.setHex(o.g);});hemiOrig=null;}

/* ---------- Áp dụng ---------- */
let wasOn=false;
function paintAll(){const style=cfg.style,seen=new Set();model.traverse(m=>{if(!m.isMesh||m.userData.su26||m.userData.su26Facade||m.userData.render24Decal||m.userData.roomSignFace)return;const mats=Array.isArray(m.material)?m.material:[m.material];for(const mt of mats){if(!mt||seen.has(mt))continue;seen.add(mt);paintMaterial(mt,m.userData.cat,style);}});}
function apply(){
 const night=typeof MEP!=='undefined'&&MEP.active&&MEP.night;
 if(!cfg.on){if(FAC.built)applyFacade();if(wasOn){restoreMaterials();restoreLights();refreshEdges();if(dome)dome.visible=false;if(axesGroup)axesGroup.visible=false;container.classList.remove('su26');tabs.hidden=true;wasOn=false;if(window.AVC.render24)window.AVC.render24.apply();}syncUi();needsRender=true;return;}
 if(!dome&&!renderer.isFallback)buildDome();if(!axesGroup)buildAxes();
 rememberLights();restoreMaterials();paintAll();applyFacade();ensureEdges();refreshEdges();
 renderer.toneMapping=THREE.NoToneMapping;renderer.toneMappingExposure=1;
 if(renderer.shadowMap){renderer.shadowMap.enabled=!!cfg.shadows;renderer.shadowMap.type=THREE.PCFSoftShadowMap;}sun.castShadow=!!cfg.shadows;
 if(!night){lightFor();const paper=cfg.style==='sketch'||cfg.style==='mono';scene.background.setHex(paper?0xfbfaf6:0xdde9f2);if(dome)dome.visible=cfg.sky&&!paper;}
 else if(dome)dome.visible=false;
 if(axesGroup)axesGroup.visible=!!cfg.axes;
 container.classList.add('su26');container.classList.toggle('su26Paper',cfg.style==='sketch'||cfg.style==='mono');container.classList.remove('renderRealistic');
 tabs.hidden=false;wasOn=true;syncUi();needsRender=true;}
function set(p){Object.assign(cfg,p);save();sync();if(p.shadows!==undefined&&renderer.shadowMap){scene.traverse(o=>{if(o.material&&o.isMesh)o.material.needsUpdate=true;});}resize();}

/* ---------- Giao diện ---------- */
const ui=document.createElement('div');ui.className='su26Controls';
ui.innerHTML='<div class="sectionLabel">PHONG CÁCH SKETCHUP</div>'+
 '<label class="su26Switch"><input type="checkbox" id="su26On"><span>Bật hiển thị kiểu SketchUp</span></label>'+
 '<div class="su26Styles">'+Object.entries(STYLES).map(([k,s])=>'<button data-su26style="'+k+'"><i class="su26Sw su26Sw-'+k+'"></i>'+s.name+'</button>').join('')+'</div>'+
 '<p id="su26Note"></p>'+
 '<div class="su26Opts"><label><input type="checkbox" data-su26opt="edges">Nét viền</label><label><input type="checkbox" data-su26opt="shadows">Bóng đổ</label><label><input type="checkbox" data-su26opt="axes">Trục RGB</label><label><input type="checkbox" data-su26opt="sky">Trời &amp; đất</label></div>'+
 '<label class="su26Facade"><input type="checkbox" data-su26opt="facade"><span><b>Mặt dựng theo bản vẽ</b><small>Tường trắng, cửa kính đứng, đai ngang, lam theo mặt đứng KT 082–085</small></span></label>';
const host=$('modelLayersPanel')&&$('modelLayersPanel').querySelector('.content');if(host)host.prepend(ui);
const tabs=document.createElement('div');tabs.className='su26Tabs';tabs.hidden=true;tabs.setAttribute('role','toolbar');tabs.setAttribute('aria-label','Cảnh SketchUp');
tabs.innerHTML=SCENES.map(s=>'<button data-scene="'+s.id+'">'+s.name+'</button>').join('');container.appendChild(tabs);
tabs.addEventListener('click',e=>{const b=e.target.closest('[data-scene]');if(!b)return;goScene(SCENES.find(s=>s.id===b.dataset.scene));});
const quick=document.querySelector('.sceneQuickTools');let quickBtn=null;
if(quick){quickBtn=document.createElement('button');quickBtn.id='toggleSketchup26';quickBtn.title='Bật / tắt phong cách SketchUp (phím S)';quickBtn.innerHTML='<span aria-hidden="true">✎</span> SketchUp';quick.appendChild(quickBtn);quickBtn.onclick=()=>set({on:!cfg.on});}
$('su26On').onchange=e=>set({on:e.target.checked});
ui.querySelectorAll('[data-su26style]').forEach(b=>b.onclick=()=>set({on:true,style:b.dataset.su26style}));
ui.querySelectorAll('[data-su26opt]').forEach(c=>c.onchange=()=>set({[c.dataset.su26opt]:c.checked}));
document.querySelectorAll('[data-render24]').forEach(b=>b.addEventListener('click',()=>{if(cfg.on)set({on:false});}));
addEventListener('keydown',e=>{if(e.key!=='s'&&e.key!=='S'||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))return;if(window.AVC_DESKTOP&&window.AVC_DESKTOP.workspace&&window.AVC_DESKTOP.workspace!=='model')return;set({on:!cfg.on});});
function syncUi(){$('su26On').checked=cfg.on;ui.classList.toggle('on',cfg.on);
 ui.querySelectorAll('[data-su26style]').forEach(b=>{const a=cfg.on&&b.dataset.su26style===cfg.style;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a));});
 ui.querySelectorAll('[data-su26opt]').forEach(c=>{c.checked=!!cfg[c.dataset.su26opt];c.disabled=!cfg.on;});
 $('su26Note').textContent=cfg.on?STYLES[cfg.style].note:'Nét viền đen, mặt sáng phẳng, trời/đất và các cảnh mặt đứng như khi trình bày trong SketchUp. Phím tắt: S.';
 if(quickBtn){quickBtn.setAttribute('aria-pressed',String(cfg.on));quickBtn.classList.toggle('active',cfg.on);}
 document.querySelectorAll('[data-render24]').forEach(b=>{if(cfg.on){b.classList.remove('active');b.setAttribute('aria-pressed','false');}});}

const previous=sync;sync=function(){previous();apply();};
window.AVC=window.AVC||{};window.AVC.sketchup26={get config(){return {...cfg};},set,apply,goScene:id=>{const s=SCENES.find(x=>x.id===id);if(s){if(!cfg.on)set({on:true});goScene(s);}},scenes:SCENES.map(s=>({id:s.id,name:s.name})),get edgeCount(){return edgeOwners.length;},get facadeMeshes(){return FAC.groups.reduce((n,g)=>n+(g?g.children.length:0),0);}};
apply();
})();
