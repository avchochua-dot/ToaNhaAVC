/* V22: one lightweight employee per level, floor walks and stable perspective cameras. */
(function(){'use strict';
const Motion=window.AVCWalkMotion;
const N=window.AVCWalkNavigation,F=window.AVCWalkFloor,cache=new Map(),workers=[],progress=new Map(),doorState=new Map();
const T={active:false,playing:false,level:1,mode:'eye',display:'room',ghost:false,speed:.6,loop:false,routeVisible:false,route:[],leg:0,index:-1,dwell:0,heading:Math.PI,cameraHeading:Math.PI,velocity:0,focusHeading:null,lookYaw:0,lookPitch:0,done:false,override:null,last:0,lastDraw:0,pausedBy:'',floor:null,snapshot:null,building:false,controlsCollapsed:false};
try{T.controlsCollapsed=localStorage.getItem('AVC_V21_walk_controls')==='collapsed';}catch(e){}
const tourRoot=new THREE.Group();tourRoot.name='Nhân viên quan sát · V22';scene.add(tourRoot);
const perspective=new THREE.PerspectiveCamera(67,1,.06,180),cameraRay=new THREE.Raycaster(),cameraAim=new THREE.Vector3(),routeGroup=new THREE.Group();scene.add(routeGroup);routeGroup.visible=false;
const oldCamera=camera,oldUpdate=updateCamera,oldResize=resize,oldSync=sync,oldFloor=focusFloor,oldReset=reset,oldSelect=select,oldView=view;
const radians=v=>Math.atan2(Math.sin(v),Math.cos(v)),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clonePrimitives=o=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>v===null||['string','number','boolean'].includes(typeof v)));
function employee(level){const w=window.AVCEVNWorker.create(level,LEVELS[level].name);tourRoot.add(w.group);w.group.position.set(6.7,LEVELS[level].z+.04,10.5);w.group.visible=false;workers.push(w);return w;}
LEVELS.forEach((_,i)=>employee(i));
const panel=document.createElement('details');panel.id='walkPanel';panel.innerHTML=`<summary>Đi quan sát từng tầng <span class="walkVersion">V25</span></summary><div class="content"><p class="walkIntro">Theo nhân viên qua hành lang và các phòng có lối đi trong mô hình.</p><label class="walkLabel" for="walkFloor">Tầng cần quan sát</label><select id="walkFloor">${LEVELS.map((l,i)=>`<option value="${i}">${esc(l.name)} · ${fmt(l.z)} m</option>`).join('')}</select><button id="walkStart" class="wide primary">Theo nhân viên</button><p id="walkSummary" class="walkSummary" role="status"></p><div class="walkSection">KHU VỰC QUAN SÁT</div><div id="walkZones"></div><p class="walkNote">“Đã đi qua” ghi nhận tuyến đã tới khu vực, không thay kết quả kiểm tra kỹ thuật. Phòng thiếu cửa hoặc lối đi được ghi riêng.</p></div>`;
$('scopePanel').before(panel);$('walkFloor').value='1';
const launch=document.createElement('button');launch.id='walkLaunch';launch.type='button';launch.innerHTML='<span aria-hidden="true">♟</span><span>Quan sát tầng</span>';launch.title='Theo nhân viên quan sát tầng đang chọn';document.querySelector('.sceneQuickTools').prepend(launch);
const bar=document.createElement('section');bar.id='walkControls';bar.hidden=true;bar.setAttribute('aria-label','Điều khiển nhân viên quan sát');bar.innerHTML=`<div class="walkBarTop"><div><span class="walkEyebrow" id="walkLocation"></span><strong id="walkDestination">Chuẩn bị tuyến đi</strong><small id="walkStatus" role="status" aria-live="polite"></small></div><div class="walkBarActions"><button id="walkCompactPlay" type="button" hidden>Tạm dừng</button><button id="walkCollapse" type="button" aria-expanded="true" aria-controls="walkSettings">Thu gọn</button><button id="walkExit" title="Trả lại góc nhìn và bộ lọc trước khi theo nhân viên">Thoát ×</button></div></div><div id="walkSettings"><div class="walkTransport"><button id="walkPrev" aria-label="Đi tới điểm trước">◀</button><button id="walkPlay" class="primary">Tạm dừng</button><button id="walkNext" aria-label="Đi tới điểm tiếp theo">▶</button><label>Góc nhìn<select id="walkCamera"><option value="eye">BIM · Mắt nhân viên</option><option value="follow">Theo sau êm</option></select></label><label>Tốc độ<select id="walkSpeed"><option value=".35">Chậm · 0,35 m/s</option><option value=".6" selected>Vừa · 0,6 m/s</option><option value="1">Nhanh · 1 m/s</option></select></label></div><div class="walkOptions"><label>Quan sát<select id="walkDisplay"><option value="room">Không gian phòng</option><option value="mep">Thiết bị, đường ống</option></select></label><label class="walkCheck"><input type="checkbox" id="walkGhost"> Tường mờ</label><label class="walkCheck"><input type="checkbox" id="walkLoop"> Lặp tuyến</label><label class="walkCheck"><input type="checkbox" id="walkRoute"> Hiện tuyến</label><label class="walkCheck"><input type="checkbox" id="walkMap" checked> Bản đồ</label><button id="walkLookReset">Nhìn thẳng</button></div><p class="walkHelp">Kéo để nhìn quanh · Cuộn để chỉnh khoảng cách / góc rộng · Chạm thiết bị để dừng và xem thông số.</p></div>`;
container.append(bar);
const busy=document.createElement('div');busy.id='walkBusy';busy.hidden=true;busy.setAttribute('role','status');busy.textContent='Đang kiểm tra mặt sàn, cửa và lối đi…';container.append(busy);
const miniMap=window.AVCWalkMiniMap.create(container);
function setControlsCollapsed(on,persist=true){T.controlsCollapsed=!!on;bar.classList.toggle('walkCollapsed',T.controlsCollapsed);$('walkSettings').hidden=T.controlsCollapsed;$('walkCollapse').setAttribute('aria-expanded',String(!T.controlsCollapsed));$('walkCollapse').textContent=T.controlsCollapsed?'Hiện điều khiển':'Thu gọn';$('walkCompactPlay').hidden=!T.controlsCollapsed;if(persist)try{localStorage.setItem('AVC_V21_walk_controls',T.controlsCollapsed?'collapsed':'expanded');}catch(e){}}
function updateMiniMap(){if(!T.active)return;miniMap.draw({active:T.active,level:T.level,position:currentPoint(),heading:T.heading,lookYaw:T.lookYaw,route:T.route,leg:T.leg,visited:visited()});}

function visited(){if(!progress.has(T.level))progress.set(T.level,new Set());return progress.get(T.level);}
function getFloor(level){if(!cache.has(level))cache.set(level,F.extract(level));return cache.get(level);}
function updateWorkers(){const available=!V2.detail&&state.floor>=0&&state.mode==='architecture';workers.forEach((w,i)=>{w.group.visible=available&&i===state.floor&&(!T.active||T.mode!=='eye');});if(T.active)workers[T.level].group.visible=T.mode!=='eye';}
function pendingReason(z){return z.reason||'Chưa có lối đi liên tục đủ rộng qua cửa và vật cản trong mô hình.';}
function renderZones(f){
 const done=progress.get(f.level)||new Set(),reachable=f.zones.filter(z=>z.reachable),passed=reachable.filter(z=>z.stops.every(s=>done.has(s.id))),pending=f.zones.filter(z=>!z.reachable);
 $('walkSummary').textContent=`${passed.length}/${reachable.length} khu vực đã đi qua · ${pending.length} khu vực chưa có tuyến tiếp cận.`;
 $('walkZones').innerHTML=f.zones.map(z=>{const complete=z.reachable&&z.stops.every(s=>done.has(s.id)),partial=z.stops.some(s=>done.has(s.id));return `<button type="button" data-walk-zone="${esc(z.id)}" class="walkZone ${z.reachable?'':'pending'}" ${z.reachable?'':'disabled'} title="${esc(z.reachable?'Đi theo lối hợp lệ tới khu vực này':pendingReason(z))}"><span>${esc(z.name)}</span><small>${!z.reachable?'Chưa có tuyến tiếp cận':complete?'Đã đi qua':partial?'Đã tới một phần':'Chưa đi qua'}</small></button>`;}).join('');
 $('walkZones').querySelectorAll('[data-walk-zone]').forEach(b=>b.onclick=()=>{const z=f.zones.find(z=>z.id===b.dataset.walkZone);if(!T.active||T.level!==f.level){enter(f.level,{zone:z.id});return;}chooseZone(z.id);});
}
function status(message){T.pausedBy=message||'';if(T.active)renderHUD();}
function renderHUD(){if(!T.active)return;const stop=T.override||T.floor.stops[T.index],count=visited().size,total=T.floor.stops.filter(s=>!s.home).length;
 $('walkLocation').textContent=LEVELS[T.level].name+' · NHÂN VIÊN QUAN SÁT';$('walkDestination').textContent=stop?.name||'Sảnh xuất phát';
 $('walkStatus').textContent=(T.done?'Đã kết thúc tuyến':T.playing?(T.dwell>0?'Dừng quan sát':'Đang đi'):'Đã tạm dừng')+` · ${count}/${total} điểm đã tới`+(T.pausedBy?' · '+T.pausedBy:'');
 $('walkPlay').textContent=T.playing?'Tạm dừng':T.done?'Đi lại tuyến':'Tiếp tục';$('walkCamera').value=T.mode;$('walkDisplay').value=T.display;launch.classList.toggle('active',T.active);$('walkCompactPlay').textContent=$('walkPlay').textContent;updateMiniMap();
}
function snapshot(){return {state:{...state,categories:{...state.categories}},camera,target:target.clone(),yaw,pitch,span,me:{active:MEP.active,mode:MEP.mode,context:MEP.context,systems:{...MEP.systems},groups:{...MEP.groups},labels:MEP.labels,selected:MEP.selected},co:{preset:CO.preset,opacity:CO.opacity,isolate:CO.isolate,region:CO.region,selectedClash:CO.selectedClash},v3:{zone:V3.zone,style:V3.style},v5:{follow:V5.follow,openRoof:V5.openRoof,playing:V5.playing},wp:typeof WP!=='undefined'?clonePrimitives(WP):{},hvac:typeof HVAC!=='undefined'?clonePrimitives(HVAC):{},fire:typeof FIRE!=='undefined'?clonePrimitives(FIRE):{},detail:V2.detail?.id,desktop:{labels:AVC_DESKTOP.labels,legend:AVC_DESKTOP.legend,inspector:AVC_DESKTOP.inspector,leftClosed:document.body.classList.contains('leftClosed'),rightClosed:document.body.classList.contains('rightClosed')},inputs:Array.from(document.querySelectorAll('input')).filter(el=>el.type!=='file'&&!el.closest('#walkPanel,#walkControls,#scheduleWorkspace')).map(el=>({el,value:el.value,checked:el.checked})),info:[$('infoTitle').textContent,$('infoBody').textContent,$('infoTag').textContent]};}
function prepareDisplay(){
 state.mode='architecture';state.floor=T.level;state.explode=0;state.cut='none';state.below=false;state.plan=false;state.auto=false;state.ghost=T.ghost;V3.zone='all';V5.follow=null;V5.openRoof=false;V5.playing=false;
 state.categories={...state.categories,slab:true,column:true,beam:true,wall:true,glass:true,door:true,stair:true,furniture:true,foundation:false,site:false,ceiling:T.display==='room',labels:false};
 MEP.active=T.display==='mep';if(MEP.active){MEP.mode='all';MEP.context=T.ghost?'ghost':'solid';MEP.systems={electric:true,elv:true,bms:true,water:true,hvac:true,fire:true};for(const k of Object.keys(MEP.groups))MEP.groups[k]=true;CO.preset='all';CO.opacity=.23;CO.isolate=null;CO.region=null;CO.selectedClash=null;if(typeof WP!=='undefined'){WP.showSymbols=true;WP.family='all';if('showConcealed' in WP)WP.showConcealed=true;}if(typeof HVAC!=='undefined'){HVAC.selectedSystem='all';HVAC.filter='all';HVAC.showConcealed=true;}if(typeof FIRE!=='undefined')FIRE.family='all';}
 for(const [key,on]of Object.entries(state.categories))if($('cat-'+key))$('cat-'+key).checked=on;
 $('explodeRange').value=0;$('below').checked=false;$('ghost').checked=T.ghost;window.AVC.setAutoRotate(false);sync();
}
function ensureFloorGeometry(){floorGroups.forEach(g=>g.position.y=0);if(typeof MEP!=='undefined')MEP.records.forEach(r=>r.group.position.y=0);model.updateMatrixWorld(true);}
function enter(level=state.floor>=0?state.floor:+$('walkFloor').value,options={}){
 level=Number(level);if(!Number.isInteger(level)||level<0||level>=LEVELS.length||T.building)return false;
 if(T.active){if(T.level===level){resume();return true;}exit();}
 T.building=true;busy.hidden=false;$('walkStart').disabled=true;
 window.AVC.switchWorkspace('model');
 // Yield one paint so the user sees preparation before a floor is rasterized.
 setTimeout(()=>{let saved=null;try{
  saved=snapshot();if(V2.detail)closeAssembly();state.explode=0;ensureFloorGeometry();cache.delete(level);T.floor=getFloor(level);T.snapshot=saved;T.level=level;T.active=true;T.playing=true;T.done=false;T.override=null;T.index=-1;T.route=[];T.leg=0;T.heading=Math.PI;T.cameraHeading=Math.PI;T.velocity=0;T.focusHeading=null;T.lookYaw=0;T.lookPitch=0;T.last=0;T.frameElapsed=0;T.dwell=0;T.pausedBy='';
  clearMeasure();prepareDisplay();document.body.classList.add('walkActive');bar.hidden=false;setControlsCollapsed(T.controlsCollapsed,false);miniMap.setFloor(T.floor);panel.open=true;$('walkFloor').value=String(level);
  const w=workers[level];w.group.position.set(T.floor.nav.point(T.floor.nav.start).x,LEVELS[level].z+.04,T.floor.nav.point(T.floor.nav.start).z);w.group.rotation.y=T.heading;
  if(innerWidth<801){document.body.classList.add('leftClosed','rightClosed');$('collapseLeft').textContent='»';$('collapseRight').textContent='«';}camera=perspective;resize();updateWorkers();renderZones(T.floor);setDestination(0);if(options.zone)chooseZone(options.zone);const first=T.route.find(p=>N.distance(p,currentPoint())>.05);if(first)T.heading=Math.atan2(first.x-currentPoint().x,first.z-currentPoint().z);T.cameraHeading=T.heading;updateFollowCamera(1,true);renderHUD();needsRender=true;
 }catch(e){console.error('Walk preparation',e);if(T.active)exit();else if(saved)restore(saved);toast('Chưa tạo được tuyến đi: '+e.message);}finally{T.building=false;busy.hidden=true;$('walkStart').disabled=false;}},40);return true;
}
function restore(s){
 Object.assign(state,s.state);state.categories={...s.state.categories};Object.assign(MEP,s.me);MEP.systems={...s.me.systems};MEP.groups={...s.me.groups};Object.assign(CO,s.co);Object.assign(V3,s.v3);Object.assign(V5,s.v5);
 if(typeof WP!=='undefined')Object.assign(WP,s.wp);if(typeof HVAC!=='undefined')Object.assign(HVAC,s.hvac);if(typeof FIRE!=='undefined')Object.assign(FIRE,s.fire);
 if(s.detail)openAssembly(s.detail);Object.assign(state,s.state);state.categories={...s.state.categories};camera=s.camera||oldCamera;target.copy(s.target);yaw=s.yaw;pitch=s.pitch;span=s.span;
 for(const row of s.inputs){row.el.value=row.value;row.el.checked=row.checked;}
 document.body.classList.toggle('leftClosed',s.desktop.leftClosed);document.body.classList.toggle('rightClosed',s.desktop.rightClosed);$('collapseLeft').textContent=s.desktop.leftClosed?'»':'«';$('collapseRight').textContent=s.desktop.rightClosed?'«':'»';window.AVC.setSceneLabels(s.desktop.labels);window.AVC.setSceneLegend(s.desktop.legend);window.AVC.activateInspector(s.desktop.inspector);sync();if(s.me.selected)mepSelect(s.me.selected,false);else if(MEP.highlight)MEP.highlight.visible=false;resize();updateCamera();showInfo(...s.info);window.AVC.setAutoRotate(s.state.auto);
}
function restoreDoors(){for(const [door,s]of doorState){door.position.copy(s.position);door.quaternion.copy(s.quaternion);}doorState.clear();}
function exit(){if(!T.active)return;const s=T.snapshot;T.active=false;T.playing=false;T.route=[];T.override=null;T.snapshot=null;T.last=0;restoreDoors();routeGroup.visible=false;bar.hidden=true;miniMap.hide();launch.classList.remove('active');document.body.classList.remove('walkActive');camera=oldCamera;if(s)restore(s);updateWorkers();needsRender=true;}
function pause(reason=''){if(!T.active)return;T.playing=false;T.last=0;T.velocity=0;T.pausedBy=reason;renderHUD();needsRender=true;}
function resume(){if(!T.active)return;if(document.visibilityState==='hidden'||AVC_DESKTOP.workspace!=='model')return;if(T.done){T.done=false;T.override=null;progress.set(T.level,new Set());setDestination(0);renderZones(T.floor);}else if(T.overrideArrived){T.overrideArrived=false;setDestination(T.index);}T.playing=true;T.last=0;T.pausedBy='';T.lookYaw=0;T.lookPitch=0;renderHUD();needsRender=true;}
function currentPoint(){const p=workers[T.level].group.position;return {x:p.x,z:p.z};}
function drawRoute(){for(const m of routeGroup.children){m.geometry?.dispose();m.material?.dispose();}routeGroup.clear();const pts=[currentPoint(),...T.route.slice(T.leg)].map(p=>new THREE.Vector3(p.x,LEVELS[T.level].z+.07,p.z));if(pts.length>1){const m=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x7ee6bf,transparent:true,opacity:.8}));routeGroup.add(m);}routeGroup.visible=T.active&&T.routeVisible;}
function setDestination(index,override=null){
 const f=T.floor;T.index=Math.max(0,Math.min(f.stops.length-1,index));const s=override||f.stops[T.index],nav=f.nav;T.override=override;T.overrideArrived=false;
 const start=nav.nearest(currentPoint(),{main:true,maxDistance:.4}),path=nav.path(start,s.cell);
 if(!path){pause('Chưa có tuyến tiếp cận điểm này');return false;}
 const from=currentPoint();if(!nav.lineSafe(from,path[0])){pause('Vị trí hiện tại chưa nối được vào tuyến');return false;}
 T.route=Motion.round([from,...path],nav);T.leg=1;T.focusHeading=null;T.done=false;T.dwell=0;T.pausedBy='';drawRoute();renderHUD();return true;
}
function chooseZone(id){const z=T.floor.zones.find(z=>z.id===id);if(!z?.reachable){toast('Khu vực chưa có lối tiếp cận trong mô hình.');return false;}const done=visited(),s=z.stops.find(s=>!done.has(s.id))||z.stops[0],index=T.floor.stops.findIndex(p=>p.id===s.id);if(setDestination(index)){T.playing=true;renderHUD();return true;}return false;}
function arrive(){
 const s=T.override||T.floor.stops[T.index];if(!s)return;
 if(T.override){T.overrideArrived=true;T.dwell=0;pause('Đã tới điểm quan sát thiết bị');if(s.record){const c=new THREE.Box3().setFromObject(s.record.group).getCenter(new THREE.Vector3());T.focusHeading=Math.atan2(c.x-currentPoint().x,c.z-currentPoint().z);T.lookPitch=Math.max(-.55,Math.min(.65,Math.atan2(c.y-(LEVELS[T.level].z+1.55),Math.hypot(c.x-currentPoint().x,c.z-currentPoint().z))));}return;}
 if(!s.home)visited().add(s.id);renderZones(T.floor);
 if(s.home){if(T.loop){progress.set(T.level,new Set());setDestination(0);renderZones(T.floor);}else{T.done=true;pause('Tuyến kết thúc tại sảnh');}return;}
 T.dwell=4;renderHUD();
}
function animateDoors(dt){
 const pos=currentPoint();for(const door of T.floor.doors){if(!doorState.has(door))doorState.set(door,{position:door.position.clone(),quaternion:door.quaternion.clone(),angle:0});const s=doorState.get(door),d=Math.hypot(s.position.x-pos.x,s.position.z-pos.z),goal=d<1.8?Math.PI/2:0;
  s.angle+=(goal-s.angle)*Math.min(1,dt*9);const along=new THREE.Vector3(1,0,0).applyQuaternion(s.quaternion),hinge=s.position.clone().addScaledVector(along,-door.scale.x/2),q=s.quaternion.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),s.angle));door.quaternion.copy(q);door.position.copy(hinge.add(new THREE.Vector3(door.scale.x/2,0,0).applyQuaternion(q)));
 }
}
let followDistance=2.05,fov=62;
function updateFollowCamera(dt,snap=false){
 if(!T.active)return;const w=workers[T.level],p=w.group.position;T.cameraHeading=snap?T.heading+T.lookYaw:Motion.turn(T.cameraHeading,(T.focusHeading??T.heading)+T.lookYaw,.75,Math.min(dt,.12));const heading=T.cameraHeading,tilt=T.lookPitch,forward=new THREE.Vector3(Math.sin(heading),0,Math.cos(heading)),eye=p.clone().add(new THREE.Vector3(0,1.54,0));
 let desired=eye.clone(),aim=eye.clone().addScaledVector(forward,3);aim.y+=Math.tan(tilt)*3;
 if(T.mode==='follow'){
  desired.addScaledVector(forward,-followDistance);desired.y+=.08;
  const ray=desired.clone().sub(eye),length=ray.length();cameraRay.set(eye,ray.normalize());cameraRay.near=0;cameraRay.far=length+.1;const h=cameraRay.intersectObjects(T.floor.occluders,true)[0];if(h)desired.copy(eye).addScaledVector(ray,Math.max(.08,h.distance-.2));
  workers[T.level].group.visible=desired.distanceTo(eye)>.6;
 }else workers[T.level].group.visible=false;
 const alpha=snap?1:1-Math.exp(-Math.min(dt,.1)*3.2);perspective.position.lerp(desired,alpha);cameraAim.lerp(aim,alpha);
 // Smoothing must not leave the camera behind a wall at turns.
 const corridor=perspective.position.clone().sub(eye),length=corridor.length();if(length>.08){cameraRay.set(eye,corridor.clone().normalize());cameraRay.far=length;const h=cameraRay.intersectObjects(T.floor.occluders,true)[0];if(h)perspective.position.copy(eye).addScaledVector(corridor.normalize(),Math.max(.06,h.distance-.18));}
 perspective.up.set(0,1,0);perspective.lookAt(cameraAim);perspective.updateMatrixWorld(true);yaw=heading+Math.PI;needsRender=true;updateMiniMap();
}
function tick(dt){if(!T.active)return;
 if(document.visibilityState==='hidden'||AVC_DESKTOP.workspace!=='model'||document.querySelector('dialog[open]')){if(T.playing)pause(document.visibilityState==='hidden'?'Đã ẩn trang':AVC_DESKTOP.workspace!=='model'?'Đang xem tiến độ':'Đang mở hộp thoại');return;}
 if(state.floor!==T.level||state.mode!=='architecture'||state.explode||state.cut!=='none'||V2.detail){exit();return;}
 state.auto=false;dt=Math.max(0,Math.min(dt,.5));const w=workers[T.level];let moving=false;
 if(T.playing&&T.dwell>0){T.dwell-=dt;if(T.dwell<=0)setDestination(T.index+1);}
 else if(T.playing&&T.route.length){while(T.leg<T.route.length&&N.distance(currentPoint(),T.route[T.leg])<.009)T.leg++;if(T.leg>=T.route.length){T.route=[];T.velocity=0;arrive();}else{const p=currentPoint(),goal=Motion.ahead(p,T.route,T.leg,.5),desiredHeading=Math.atan2(goal.x-p.x,goal.z-p.z);T.heading=Motion.turn(T.heading,desiredHeading,1.05,dt);const error=Math.abs(Motion.delta(T.heading,desiredHeading)),left=Motion.remaining(p,T.route,T.leg),brake=Math.sqrt(Math.max(0,2*.55*left)),targetSpeed=Math.min(T.speed,brake)*(error>1.05?0:error>.55?.42:1);T.velocity=Motion.speed(T.velocity,targetSpeed,dt,.55);let budget=T.velocity*dt;while(budget>0&&T.leg<T.route.length){const next=T.route[T.leg],p=currentPoint(),d=N.distance(p,next);if(d<.009){T.leg++;continue;}const amount=Math.min(d,budget);w.group.position.x+=(next.x-p.x)/d*amount;w.group.position.z+=(next.z-p.z)/d*amount;budget-=amount;moving=true;if(amount===d)T.leg++;}if(T.leg>=T.route.length){T.route=[];T.velocity=0;arrive();}}}
 else T.velocity=Motion.speed(T.velocity,0,dt);

 w.group.rotation.y=T.heading;w.phase+=moving?T.velocity*dt*7:0;for(let i=0;i<2;i++){w.legs[i].rotation.x=moving?Math.sin(w.phase+i*Math.PI)*.123:0;w.arms[i].rotation.x=moving?-Math.sin(w.phase+i*Math.PI)*.12:0;}animateDoors(dt);updateFollowCamera(dt);
}
function walkToRecord(r){
 if(!T.active||!r)return false;pause('Thiết bị được chọn');const dialog=$('deviceSearchDialog');if(dialog?.open)dialog.close();
 if(r.level!==T.level){toast('Thiết bị thuộc '+(LEVELS[r.level]?.name||'tuyến liên tầng')+'. Hãy chọn tầng đó và theo nhân viên tại tầng.');return false;}
 if(r.logicalOnly||r.physical===false){toast('Thiết bị là ký hiệu chờ xác nhận; chưa có điểm tiếp cận vật lý.');return false;}
 const box=new THREE.Box3().setFromObject(r.group),center=box.getCenter(new THREE.Vector3()),nav=T.floor.nav,candidates=[];
 for(let id=0;id<nav.count;id++)if(nav.component[id]===nav.mainComponent){const p=nav.point(id),distance=Math.hypot(p.x-center.x,p.z-center.z);if(distance<.65||distance>3)continue;const eye=new THREE.Vector3(p.x,LEVELS[T.level].z+1.55,p.z),v=center.clone().sub(eye);cameraRay.set(eye,v.clone().normalize());cameraRay.far=Math.max(0,v.length()-.2);const hit=cameraRay.intersectObjects(T.floor.occluders.filter(o=>o!==r.group),true)[0];if(hit)continue;candidates.push({p,id,cost:N.distance(currentPoint(),p)+distance*.35});}
 candidates.sort((a,b)=>a.cost-b.cost);let dest=null;for(const c of candidates.slice(0,8))if(nav.path(nav.nearest(currentPoint(),{main:true}),c.id)){dest=c;break;}
 if(!dest){toast('Chưa có điểm đứng quan sát thiết bị qua lối đi hiện có.');return false;}
 MEP.active=true;T.display='mep';MEP.mode='all';MEP.systems[MEP_LAYERS[r.layer][2]]=true;MEP.groups[r.layer]=true;MEP.context=T.ghost?'ghost':'solid';CO.isolate=null;CO.region=null;CO.preset='all';sync();
 mepSelect(r,false);window.AVC.activateInspector('lookup');openGroup($('mepInspect'));
 const stop={...dest.p,cell:dest.id,name:'Điểm quan sát · '+r.name,record:r};if(!setDestination(T.index,stop))return false;T.playing=true;renderHUD();toast('Nhân viên đi tới điểm quan sát thiết bị.');return true;
}
// Final wrappers see all inherited model, MEP and desktop behaviour.
updateCamera=function(){if(T.active){updateFollowCamera(.04);return;}oldUpdate();};
resize=function(){if(!T.active){oldResize();return;}const r=container.getBoundingClientRect();if(r.width<2||r.height<2)return;renderer.setSize(r.width,r.height);perspective.aspect=r.width/r.height;perspective.fov=fov;perspective.updateProjectionMatrix();needsRender=true;};
new ResizeObserver(()=>{if(T.active)resize();}).observe(container);window.addEventListener('resize',()=>{if(T.active)resize();});
sync=function(){oldSync();updateWorkers();if(T.active){model.visible=true;for(const m of objects)if(m.userData.cat==='furniture'&&m.userData.level===T.level)m.visible=state.categories.furniture!==false;labels.forEach(s=>s.visible=false);if(MEP.labelGroup)MEP.labelGroup.visible=false;$('floorDesc').textContent='Theo nhân viên · '+(T.display==='room'?'Không gian phòng':'Thiết bị, đường ống');}else if(state.floor>=0&&cache.has(state.floor))renderZones(cache.get(state.floor));};
focusFloor=function(i,keep=false){if(T.active)exit();oldFloor(i,keep);$('walkFloor').value=String(i>=0?i:T.level);if(i>=0)previewFloor(i);};
reset=function(){if(T.active)exit();oldReset();};$('reset').onclick=reset;
view=function(name){if(T.active)exit();oldView(name);};
select=function(e){if(!T.active&&state.floor>=0&&!V2.detail){const r=renderer.domElement.getBoundingClientRect(),m=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),ray=new THREE.Raycaster();ray.setFromCamera(m,camera);if(ray.intersectObject(workers[state.floor].group,true).length){enter(state.floor);return;}}if(T.active)pause('Đang xem cấu kiện / thiết bị');oldSelect(e);};
if(typeof mepSelect==='function'){const prior=mepSelect;mepSelect=function(r,focus=false){if(T.active){pause('Đang xem thông số thiết bị');focus=false;}return prior(r,focus);};const priorFocus=mepFocus;mepFocus=function(r){if(T.active){pause();walkToRecord(r);return;}priorFocus(r);};}
const priorAnimate=animate;animate=function(t){if(T.active){const elapsed=T.last?(t-T.last)/1000:0;T.last=t;const interval=renderer.isFallback?100:30;if(t-T.lastDraw>=interval){T.lastDraw=t;tick(elapsed+T.frameElapsed);T.frameElapsed=0;}else T.frameElapsed+=elapsed;}else{T.last=0;T.frameElapsed=0;}priorAnimate(t);};T.frameElapsed=0;
function previewFloor(i){if(T.active||T.building)return;$('walkSummary').textContent='Đang rà lối đi của '+LEVELS[i].name+'…';setTimeout(()=>{if(T.active||T.building)return;try{const f=getFloor(i),p=f.nav.point(f.nav.start);workers[i].group.position.set(p.x,LEVELS[i].z+.04,p.z);if(+$('walkFloor').value===i)renderZones(f);updateWorkers();needsRender=true;}catch(e){$('walkSummary').textContent=e.message;}},50);}
// Capture follow gestures so the old orbit/pan controls cannot move the perspective camera.
let gesture=null;
for(const type of ['pointerdown','pointermove','pointerup','pointercancel','wheel'])renderer.domElement.addEventListener(type,e=>{
 if(!T.active)return;e.stopImmediatePropagation();if(type==='wheel'){e.preventDefault();if(T.mode==='follow')followDistance=Math.max(.7,Math.min(3.5,followDistance*Math.exp(e.deltaY*.001)));else{fov=Math.max(45,Math.min(88,fov+e.deltaY*.015));resize();}updateFollowCamera(.1);return;}
 if(type==='pointerdown'){renderer.domElement.setPointerCapture(e.pointerId);gesture={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};return;}
 if(type==='pointermove'&&gesture&&gesture.id===e.pointerId){const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(Math.abs(dx)+Math.abs(dy)>2){gesture.moved=true;pause('Đang nhìn quanh');T.lookYaw-=dx*.006;T.lookPitch=Math.max(-.7,Math.min(.75,T.lookPitch-dy*.005));}gesture.x=e.clientX;gesture.y=e.clientY;updateFollowCamera(.1);}
 if(type==='pointerup'){if(gesture&&!gesture.moved)select(e);gesture=null;}if(type==='pointercancel')gesture=null;
},{capture:true,passive:false});
document.addEventListener('visibilitychange',()=>{if(T.active&&document.visibilityState==='hidden')pause('Đã ẩn trang');});
$('tabSchedule').addEventListener('click',()=>{if(T.active)pause('Đang xem tiến độ');});
window.addEventListener('keydown',e=>{if(!T.active||e.target?.closest('input,textarea,select,button')||document.querySelector('dialog[open]'))return;if(e.code==='Space'){e.preventDefault();e.stopImmediatePropagation();T.playing?pause():resume();}if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();exit();}if(e.key==='Home'){e.preventDefault();e.stopImmediatePropagation();T.lookYaw=0;T.lookPitch=0;updateFollowCamera(1,true);}},{capture:true});
for(const id of ['measure','measureSide'])$(id)?.addEventListener('click',()=>{if(T.active)pause('Đang đo khoảng cách');});
$('walkFloor').onchange=()=>{const i=+$('walkFloor').value;if(T.active&&i!==T.level)exit();oldFloor(i);previewFloor(i);};
launch.onclick=()=>T.active?panel.open=true:enter(state.floor>=0?state.floor:+$('walkFloor').value);$('walkStart').onclick=()=>enter(+$('walkFloor').value);$('walkExit').onclick=exit;$('walkPlay').onclick=()=>T.playing?pause():resume();
$('walkCollapse').onclick=()=>setControlsCollapsed(!T.controlsCollapsed);$('walkCompactPlay').onclick=()=>T.playing?pause():resume();$('walkMap').onchange=e=>{miniMap.setEnabled(e.target.checked);updateMiniMap();};
$('walkPrev').onclick=()=>{if(setDestination(T.index-1)){T.playing=true;renderHUD();}};$('walkNext').onclick=()=>{if(setDestination(T.index+1)){T.playing=true;renderHUD();}};
$('walkCamera').onchange=e=>{T.mode=e.target.value;updateWorkers();updateFollowCamera(1,true);renderHUD();};$('walkSpeed').onchange=e=>T.speed=+e.target.value;
$('walkDisplay').onchange=e=>{T.display=e.target.value;prepareDisplay();renderHUD();};$('walkGhost').onchange=e=>{T.ghost=e.target.checked;prepareDisplay();};$('walkLoop').onchange=e=>T.loop=e.target.checked;$('walkRoute').onchange=e=>{T.routeVisible=e.target.checked;drawRoute();};$('walkLookReset').onclick=()=>{T.lookYaw=0;T.lookPitch=0;updateFollowCamera(1,true);};
for(const id of ['toggleAutoRotate','autorotate'])$(id)?.addEventListener('click',e=>{if(T.active){e.preventDefault();e.stopImmediatePropagation();state.auto=false;$('autorotate').checked=false;toast('Tự xoay dùng ở góc nhìn tổng thể. Bấm Thoát để trở lại.');}},{capture:true});
// A stale orbit callback or discipline shortcut exits cleanly at the next animation frame.
Object.assign(window.AVC,{version:'V25',walkTour:{get active(){return T.active;},state:T,workers,enter,exit,pause,resume,chooseZone,walkToRecord,tick,getFloor,setControlsCollapsed,miniMap,report:()=>[...cache.values()].map(f=>({level:f.level,name:LEVELS[f.level].name,points:f.stops.length-1,zones:f.zones.map(z=>({name:z.name,reachable:z.reachable,points:z.stops.length,reason:z.reachable?'':pendingReason(z)}))}))}});
AVC_DESKTOP.version='V25';updateWorkers();$('walkSummary').textContent='Chọn tầng rồi bấm “Theo nhân viên”.';
})();
