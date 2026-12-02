/* V26.5 · Ánh sáng ngày – đêm và kiểu render (Revit / SketchUp / BIM), chụp ảnh render độ phân giải cao.
   Chỉ đổi cách hiển thị: hướng nắng, màu trời, cửa sổ sáng đèn ban đêm, phản chiếu môi trường. */
(function(){'use strict';
if(typeof THREE==='undefined'||typeof sun==='undefined')return;
const KEY='AVC_env26';
const PRESETS={
 current:{name:'Giữ kiểu hiện tại'},
 revitReal:{name:'Revit · Realistic (chân thực)'},
 revitShaded:{name:'Revit · Shaded (tô màu + nét)'},
 revitHidden:{name:'Revit · Hidden line (nét ẩn)'},
 suArch:{name:'SketchUp · Kiến trúc'},
 suSketch:{name:'SketchUp · Phác thảo tay'},
 bim:{name:'BIM kỹ thuật'}
};
let cfg={hour:15.5,preset:'current',lamps:true};
try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
if(!PRESETS[cfg.preset])cfg.preset='current';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch(e){}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const C=h=>new THREE.Color(h);

/* ---------- Bầu trời theo giờ ---------- */
function skyAt(h){
 // hệ số ngày (0 đêm → 1 trưa), độ cao mặt trời
 const t=(h-6)/12,el=Math.sin(Math.PI*clamp(t,-.08,1.08)),day=clamp(el*1.6+.08,0,1);
 const dusk=clamp(1-Math.abs(h-17.6)/1.4,0,1)+clamp(1-Math.abs(h-6.2)/1.1,0,1)*.8;
 const night=clamp(1-day*1.25,0,1);
 const top=C(0x2f6fb4).lerp(C(0x37466e),dusk*.6).lerp(C(0x08111f),night);
 const low=C(0xd9e8f3).lerp(C(0xf2a66b),dusk*.85).lerp(C(0x1a2740),night);
 const ground=C(0xc4bfa8).lerp(C(0x9a8576),dusk*.5).lerp(C(0x202428),night);
 const sunCol=C(0xfff3e2).lerp(C(0xff9a52),clamp(dusk*1.1+(1-el)*.25,0,1));
 return {t,el,day,dusk,night,top,low,ground,sunCol};
}
const label=h=>{const hh=Math.floor(h),mm=Math.round((h-hh)*60);return String(hh).padStart(2,'0')+':'+String(mm===60?0:mm).padStart(2,'0');};

/* ---------- Kính sáng đèn ban đêm + đèn sân ---------- */
const glassMats=new Set();
function collectGlass(){glassMats.clear();scene.traverse(m=>{if(!m.isMesh||!m.material)return;const d=m.userData||{};if(d.cat==='glass'||d.su26Facade==='glass'||/kính/i.test(d.name||'')){const ms=Array.isArray(m.material)?m.material:[m.material];ms.forEach(x=>{if(x&&x.emissive)glassMats.add(x);});}});}
let lamps=null;
function buildLamps(){if(lamps||typeof access==='undefined')return;lamps=new THREE.Group();lamps.userData={level:-3,name:'Đèn sân (minh họa)'};
 const pole=new THREE.MeshStandardMaterial({color:0x3a4248,roughness:.6,metalness:.4}),head=new THREE.MeshStandardMaterial({color:0xfff2d0,emissive:0xffd890,emissiveIntensity:0});
 const pg=new THREE.CylinderGeometry(.05,.07,4,8),hg=new THREE.SphereGeometry(.22,12,8);
 for(const [x,z] of [[-22.85,3.2],[-22.85,15.2],[-14.2,15.25],[-5.6,15.2],[-5.6,.5],[-14.2,.3]]){const p=new THREE.Mesh(pg,pole);p.position.set(x,2.05,z);const q=new THREE.Mesh(hg,head);q.position.set(x,4.1,z);p.raycast=q.raycast=()=>{};lamps.add(p,q);}
 lamps.userData.head=head;access.add(lamps);
 const pv=sync;sync=function(){pv();if(lamps)lamps.visible=state.floor<0;};lamps.visible=state.floor<0;
 const pl=new THREE.PointLight(0xffd8a0,0,26,1.6);pl.position.set(-14,4,11);lamps.add(pl);lamps.userData.pl=pl;
 const lobby=new THREE.PointLight(0xffe2b8,0,30,1.4);lobby.position.set(6.5,4.5,5.5);scene.add(lobby);lamps.userData.lobby=lobby;}

/* ---------- Nền trời gradient (khi không bật SketchUp) ---------- */
let sky=null;const _p=new THREE.Vector3();
function buildSky(){if(sky||renderer.isFallback)return;const mat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{h:{value:-.2},top:{value:new THREE.Color()},low:{value:new THREE.Color()},gNear:{value:new THREE.Color()},gFar:{value:new THREE.Color()}},
 vertexShader:'varying float vy;void main(){vy=position.y;gl_Position=vec4(position.xy,.99999,1.);}',
 fragmentShader:'uniform float h;uniform vec3 top,low,gNear,gFar;varying float vy;void main(){vec3 c;if(vy>=h){float k=clamp((vy-h)/max(.05,1.-h),0.,1.);c=mix(low,top,pow(k,.65));}else{float k=clamp((h-vy)/max(.05,h+1.),0.,1.);c=mix(gFar,gNear,pow(k,.8));}gl_FragColor=vec4(c,1.);}'});
 sky=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);sky.renderOrder=-1001;sky.frustumCulled=false;sky.raycast=()=>{};sky.userData={env26:'sky'};
 sky.onBeforeRender=(r,s,cam)=>{_p.set(target.x,0,target.z).project(cam);const k=Math.min(1,Math.max(0,pitch/1.1));mat.uniforms.h.value=Math.min(1.4,_p.y+(1.35-_p.y)*k);};scene.add(sky);}

/* ---------- Môi trường phản chiếu (Revit Realistic) ---------- */
let envTex=null;
function envMap(){if(envTex||renderer.isFallback||!THREE.PMREMGenerator)return envTex;try{const s=new THREE.Scene(),g=new THREE.SphereGeometry(50,32,16),pos=g.attributes.position,col=new Float32Array(pos.count*3),c=new THREE.Color();
 for(let i=0;i<pos.count;i++){const y=pos.getY(i)/50;if(y>0)c.set(0xbcd3e6).lerp(C(0x5d8fc4),Math.pow(y,.6));else c.set(0x8c8a80).lerp(C(0x45443e),Math.min(1,-y*2));c.lerp(new THREE.Color(0x9a9a96),.45).multiplyScalar(.38);col.set([c.r,c.g,c.b],i*3);}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));s.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
 const pm=new THREE.PMREMGenerator(renderer);envTex=pm.fromScene(s,.03).texture;pm.dispose();}catch(e){console.warn('env26 pmrem',e);}return envTex;}

/* ---------- Kiểu render ---------- */
function presetApply(p){const SU=window.AVC&&window.AVC.sketchup26,click=v=>{const b=document.querySelector('[data-render24="'+v+'"]');if(b)b.click();};
 applyingPreset=true;
 try{if(p==='revitReal'){click('realistic');}
  else if(p==='bim'){click('bim');}
  else if(p==='revitShaded'&&SU){SU.set({on:true,style:'color',sky:false,edges:true});}
  else if(p==='revitHidden'&&SU){SU.set({on:true,style:'mono',sky:false,edges:true});}
  else if(p==='suArch'&&SU){SU.set({on:true,style:'arch',sky:true,edges:true});}
  else if(p==='suSketch'&&SU){SU.set({on:true,style:'sketch',edges:true});}}
 finally{applyingPreset=false;}
 captureBase();apply();}
let applyingPreset=false,baseSun=1.8;
function captureBase(){baseSun=sun.intensity||1.8;scene.children.forEach(l=>{if(l.isHemisphereLight){l.userData.env26Base=l.intensity;l.userData.env26Col=l.color.getHex();}});}

/* ---------- Áp dụng ---------- */
function apply(){if(renderer.isFallback)return;
 const s=skyAt(cfg.hour),SU=window.AVC&&window.AVC.sketchup26,suOn=SU&&SU.config.on,suStyle=suOn&&SU.config.style,flat=cfg.preset==='revitShaded'||cfg.preset==='revitHidden'||suStyle==='mono'||suStyle==='sketch';
 const mep=typeof MEP!=='undefined'&&MEP.active;
 // Mặt trời: mọc hướng Đông (+X), lặn hướng Tây, nghiêng về phía Nam (–Z)
 const th=Math.PI*clamp(s.t,0,1),elA=Math.max(.06,Math.asin(clamp(s.el,0,1))*.95),R=90;
 const base=state.floor>=0?LEVELS[state.floor].z:20,cx=11.8,cz=10.3;
 const moon=s.night>.6;
 if(moon){sun.position.set(cx-30,base+80,cz+40);sun.color.set(0x9fb4ff);sun.intensity=.35;}
 else{sun.position.set(cx+R*Math.cos(elA)*Math.cos(th),base+R*Math.sin(elA),cz-R*Math.cos(elA)*Math.sin(th)*.6-12);sun.color.copy(s.sunCol);sun.intensity=lerp(.25,suOn?1.35:baseSun*1.1,clamp(s.el*1.3,0,1))*(cfg.preset==='revitReal'?1.1:1);}
 if(sun.target){sun.target.position.set(cx,base,cz);sun.target.updateMatrixWorld();}
 if(typeof fill!=='undefined'&&fill)fill.intensity=lerp(.08,suOn?.55:.45,s.day);
 scene.children.forEach(l=>{if(!l.isHemisphereLight)return;if(l.userData.env26Base===undefined)l.userData.env26Base=l.intensity;if(l.userData.env26Col===undefined)l.userData.env26Col=l.color.getHex();
  l.intensity=lerp(.18,suOn?(suStyle==='mono'?2.1:1.85):Math.max(.6,l.userData.env26Base),s.day)+(flat?.6*(1-s.day):0);
  if(!flat){l.color.copy(C(l.userData.env26Col).lerp(s.low,.2).lerp(C(0x3b4f7a),s.night*.8));}});
 // Nền / bầu trời
 buildSky();
 if(sky){sky.visible=!mep&&!flat&&!suOn;const u=sky.material.uniforms;u.top.value.copy(s.top);u.low.value.copy(s.low);u.gNear.value.copy(s.ground);u.gFar.value.copy(s.ground).lerp(s.low,.3);}
 if(!mep){if(flat){scene.background.set(suStyle==='sketch'?0xfbfaf6:0xffffff);}
  else{scene.background.copy(s.low).lerp(s.top,.35);}
  const dome=scene.children.find(o=>o.userData&&o.userData.su26==='dome');
  if(dome&&dome.material.uniforms){const u=dome.material.uniforms;u.skyTop.value.copy(s.top);u.skyLow.value.copy(s.low);u.gNear.value.copy(s.ground);u.gFar.value.copy(s.ground).lerp(s.low,.25);}}
 // Đèn ban đêm
 collectGlass();const glow=clamp((s.night-.2)/.6,0,1);
 glassMats.forEach(m=>{m.emissive.set(0xffc677);m.emissiveIntensity=glow*.42;});
 if(cfg.lamps)buildLamps();
 if(lamps){lamps.visible=!!cfg.lamps;lamps.userData.head.emissiveIntensity=glow*2.2;lamps.userData.pl.intensity=glow*18;lamps.userData.lobby.intensity=glow*22;}
 // Phơi sáng, môi trường
 renderer.toneMappingExposure=(suOn?1:1.12)*lerp(1.25,1,s.day);
 scene.environment=cfg.preset==='revitReal'&&!suOn?envMap():null;
 if(cfg.preset==='revitReal'&&!suOn&&renderer.shadowMap&&!mep){renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;sun.castShadow=true;}
 container.classList.toggle('env26Night',s.night>.6);
 syncUi();needsRender=true;}

/* ---------- Giao diện ---------- */
const bar=document.createElement('div');bar.className='env26Bar';bar.setAttribute('aria-label','Ánh sáng và render');
bar.innerHTML='<div class="env26Grp"><span class="sunIco" aria-hidden="true">☀</span><input type="range" id="env26Hour" min="5" max="22" step=".25" aria-label="Giờ trong ngày"><span class="env26Time" id="env26Time"></span>'+
 '<button data-hour="8">Sáng</button><button data-hour="12">Trưa</button><button data-hour="15.5">Chiều</button><button data-hour="17.7">Hoàng hôn</button><button data-hour="20.5">Đêm</button></div>'+
 '<div class="env26Grp"><select id="env26Preset" aria-label="Kiểu render">'+Object.entries(PRESETS).map(([k,v])=>'<option value="'+k+'">'+v.name+'</option>').join('')+'</select>'+
 '<button id="env26Shot" title="Chụp ảnh render độ phân giải gấp đôi">📷 Render ảnh</button><button id="env26People" title="Bật / tắt người trong nhà">👥 Người</button></div>';
container.appendChild(bar);
const hourEl=$('env26Hour');
hourEl.oninput=()=>{cfg.hour=+hourEl.value;save();apply();};
bar.querySelectorAll('[data-hour]').forEach(b=>b.onclick=()=>{animateTo(+b.dataset.hour);});
$('env26Preset').onchange=e=>{cfg.preset=e.target.value;save();presetApply(cfg.preset);};
let anim=0;function animateTo(h){cancelAnimationFrame(anim);const h0=cfg.hour,t0=performance.now();const step=n=>{const k=Math.min(1,(n-t0)/900),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;cfg.hour=h0+(h-h0)*e;apply();if(k<1)anim=requestAnimationFrame(step);else save();};anim=requestAnimationFrame(step);}
function syncUi(){hourEl.value=cfg.hour;$('env26Time').textContent=label(cfg.hour);$('env26Preset').value=cfg.preset;
 bar.querySelectorAll('[data-hour]').forEach(b=>b.classList.toggle('active',Math.abs(+b.dataset.hour-cfg.hour)<.3));
 const P=window.AVC_PEOPLE26;$('env26People').classList.toggle('active',!!(P&&P.enabled));}
$('env26People').onclick=()=>{const P=window.AVC_PEOPLE26;if(P){P.toggle();syncUi();}};
// Khi người dùng bấm trực tiếp các nút chất lượng cũ → chuyển về "Giữ kiểu hiện tại"
document.querySelectorAll('[data-render24]').forEach(b=>b.addEventListener('click',()=>{if(applyingPreset)return;cfg.preset='current';save();setTimeout(()=>{captureBase();apply();},0);}));
const su=document.getElementById('toggleSketchup26');if(su)su.addEventListener('click',()=>{if(!applyingPreset){cfg.preset='current';save();}setTimeout(()=>{captureBase();apply();},0);});

/* ---------- Ảnh render độ phân giải cao ---------- */
$('env26Shot').onclick=async()=>{const b=$('env26Shot');b.disabled=true;const pr=renderer.getPixelRatio(),ms=sun.shadow?sun.shadow.mapSize.x:0;
 try{renderer.setPixelRatio(Math.min(3,Math.max(2,pr*2)));if(sun.shadow&&renderer.shadowMap.enabled){sun.shadow.mapSize.set(4096,4096);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}
  resize();renderer.render(scene,camera);const cv=renderer.domElement;const blob=await new Promise(ok=>cv.toBlob(ok,'image/png'));
  const d=new Date(),p=n=>String(n).padStart(2,'0'),a=document.createElement('a');a.download='AVuong_Render_'+(PRESETS[cfg.preset].name.split(' ')[0])+'_'+label(cfg.hour).replace(':','h')+'_'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'_'+p(d.getHours())+p(d.getMinutes())+'.png';
  a.href=URL.createObjectURL(blob);document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);toast('Đã xuất ảnh render '+cv.width+'×'+cv.height+' px.');}
 catch(e){console.error(e);toast('Chưa xuất được ảnh render.');}
 finally{renderer.setPixelRatio(pr);if(sun.shadow&&ms){sun.shadow.mapSize.set(ms,ms);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}resize();needsRender=true;b.disabled=false;}};

const previous=sync;sync=function(){previous();captureBase();apply();};
window.AVC=window.AVC||{};window.AVC.env26={get config(){return {...cfg};},set:(p)=>{Object.assign(cfg,p);save();if(p.preset)presetApply(p.preset);else apply();},apply,presets:Object.keys(PRESETS)};
captureBase();if(cfg.preset!=='current')presetApply(cfg.preset);else apply();
})();
