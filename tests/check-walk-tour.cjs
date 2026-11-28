/* Actual architecture + actual tour runtime. Full MEP rendering is covered separately in browser QA. */
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {boot}=require('./dom-harness.cjs'),N=require('../js/walk-navigation.js'),root=path.resolve(process.argv[2]||path.join(__dirname,'..')),checks=[];
function test(name,fn){fn();checks.push(name);console.log('PASS',name);}
const rect=(x,z,w,d)=>({minX:x,minZ:z,maxX:x+w,maxZ:z+d});
test('A wall is impassable; an open doorway admits the pedestrian with clearance',()=>{
 const closed=N.build({surfaces:[rect(0,0,10,10)],obstacles:[rect(4.9,0,.2,10)],seed:{x:2,z:5}});assert.equal(closed.path(closed.start,closed.nearest({x:8,z:5})),null);
 const open=N.build({surfaces:[rect(0,0,10,10)],obstacles:[rect(4.9,0,.2,4.4),rect(4.9,5.6,.2,4.4)],seed:{x:2,z:5}}),p=open.path(open.start,open.nearest({x:8,z:5}));assert(p);p.slice(1).forEach((v,i)=>assert(open.lineSafe(p[i],v)));
});
test('Slab holes and narrow gaps are excluded; diagonal corner cutting is prevented',()=>{
 const nav=N.build({surfaces:[rect(0,0,10,3),rect(0,3,3,4),rect(7,3,3,4),rect(0,7,10,3)],seed:{x:1,z:5}}),p=nav.path(nav.start,nav.nearest({x:9,z:5}));assert(p);assert(nav.length(p)>10);p.slice(1).forEach((v,i)=>assert(nav.lineSafe(p[i],v)));assert(!nav.safe(5,5));
 const blocked=N.build({surfaces:[rect(0,0,4,4)],obstacles:[rect(1.8,0,.4,1.8),rect(1.8,2.2,.4,1.8)],radius:.24,seed:{x:1,z:2}});assert.equal(blocked.path(blocked.start,blocked.nearest({x:3,z:2})),null);
});
const app=require('./interior24-harness.cjs')(['js/room-names.js','js/room-signs.js','js/walk-navigation.js','js/walk-floor.js','js/evn-worker.js','js/walk-minimap.js','js/walk-motion.js','js/walk-tour.js']);
// Timers run immediately only in this deterministic harness; browser uses the actual async paint yield.
app.ctx.setTimeout=f=>{f();return 1;};const run=app.run;
test('Exactly 14 worker avatars; only the selected floor is visible',()=>{
 assert.equal(run('AVC.walkTour.workers.length'),14);run('focusFloor(3)');assert.deepEqual(Array.from(run('AVC.walkTour.workers.map(w=>w.group.visible)')),Array.from({length:14},(_,i)=>i===3));
});
const audit=[];
test('All 14 levels have supported starts, valid floor routes and explicit inaccessible zones',()=>{
 for(let i=0;i<14;i++){
  const r=run(`(()=>{const f=AVC.walkTour.getFloor(${i});let from=f.nav.start,total=0;for(const s of f.stops){const p=f.nav.path(from,s.cell);if(!p)throw Error('Unreachable stop '+s.name);for(let j=1;j<p.length;j++)if(!f.nav.lineSafe(p[j-1],p[j]))throw Error('Unsafe leg');total+=f.nav.length(p);from=s.cell;}return {level:${i},name:LEVELS[${i}].name,routeLengthM:Math.round(total*10)/10,points:f.stops.length-1,zones:f.zones.map(z=>({name:z.name,reachable:z.reachable,points:z.stops.length,reason:z.reachable?'':z.reason||'Chưa có lối đi liên tục đủ rộng trong mô hình.'}))};})()`);audit.push(JSON.parse(JSON.stringify(r)));
 }
 assert(audit.every(a=>a.points>0));assert(audit[13].zones.some(z=>z.name.includes('44,90')&&!z.reachable));assert(audit[12].zones.some(z=>z.name.includes('hội nghị')&&z.reachable));
});
test('Following uses a perspective camera and makes progress without crossing obstacles',()=>{
 run('view("top");AVC.walkTour.enter(3)');assert(run('AVC.walkTour.active'));assert(run('camera.isPerspectiveCamera'));assert(run('AVC.roomSigns.entries.filter(r=>r.level===3).every(r=>r.physical.visible&&!r.plan.visible)'));run('AVC.walkTour.chooseZone(AVC.walkTour.state.floor.zones.find(z=>z.name.toLocaleLowerCase("vi-VN").includes("thí nghiệm")).id)');
 for(let t=0;t<150;t++)run('AVC.walkTour.tick(.1)');assert(run('AVC.walkTour.state.floor.nav.safe(AVC.walkTour.workers[3].group.position.x,AVC.walkTour.workers[3].group.position.z)'));assert(run('Number.isFinite(camera.position.x+camera.position.y+camera.position.z)'));
});
test('Pause freezes travel; progress workspace and hidden page pause without a return jump',()=>{
 run('AVC.walkTour.pause()');const a=run('AVC.walkTour.workers[3].group.position.toArray().join()');run('AVC.walkTour.tick(10)');assert.equal(run('AVC.walkTour.workers[3].group.position.toArray().join()'),a);
 run('AVC.walkTour.resume();AVC_DESKTOP.workspace="schedule";AVC.walkTour.tick(30)');assert(!run('AVC.walkTour.state.playing'));run('AVC_DESKTOP.workspace="model";AVC.walkTour.tick(.1)');assert.equal(run('AVC.walkTour.workers[3].group.position.toArray().join()'),a);
 run('AVC.walkTour.resume();document.visibilityState="hidden";AVC.walkTour.tick(60)');assert(!run('AVC.walkTour.state.playing'));run('document.visibilityState="visible"');
});
test('Exit restores camera, floor, layers, MEP filters, explode/cut, labels and auto rotate',()=>{
 run('AVC.walkTour.exit();state.cut="x";state.cutPos=9;state.explode=.25;state.auto=true;MEP.mode="water";MEP.active=true;MEP.groups.fixture=false;CO.preset="routes";sync()');const before=run('JSON.stringify([state,target.toArray(),yaw,pitch,span,MEP.active,MEP.mode,MEP.groups,CO.preset,WP.family,HVAC.filter])');
 run('AVC.walkTour.enter(2);AVC.walkTour.exit()');assert.equal(run('JSON.stringify([state,target.toArray(),yaw,pitch,span,MEP.active,MEP.mode,MEP.groups,CO.preset,WP.family,HVAC.filter])'),before);assert(run('camera.isOrthographicCamera'));
});
test('Doors restore exact transforms after automatic opening',()=>{
 run('state.explode=0;state.cut="none";state.auto=false;AVC.walkTour.enter(3)');const before=run('AVC.walkTour.state.floor.doors.map(d=>d.position.toArray().concat(d.quaternion.toArray()).join()).join("|")');run('AVC.walkTour.tick(.1);AVC.walkTour.exit()');assert.equal(run('AVC.walkTour.getFloor(3).doors.map(d=>d.position.toArray().concat(d.quaternion.toArray()).join()).join("|")'),before);
});
test('Selecting a device pauses and suppresses an inherited fly-to camera',()=>{
 run('AVC.walkTour.enter(3);mepSelect({id:"fixture",pos:[1,10,1]},true)');assert(!run('AVC.walkTour.state.playing'));assert(run('camera.isPerspectiveCamera'));run('AVC.walkTour.exit()');
});
test('Device navigation finds a reachable viewing point, pauses on arrival, resumes the floor tour',()=>{
 run(`(()=>{const g=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(.3,.6,.2),new THREE.MeshBasicMaterial());m.position.set(9.5,10,10.5);g.add(m);MEP.root.add(g);const r={id:'WALK-FIXTURE',level:3,shape:'cabinet',layer:'fixture',pos:[9.5,10,10.5],group:g,name:'Tủ kiểm tra'};MEP.records.push(r);MEP.byId.set(r.id,r);AVC.walkTour.enter(3);})()`);
 assert(run('AVC.walkTour.walkToRecord(MEP.byId.get("WALK-FIXTURE"))'));assert(run('AVC.walkTour.state.override!==null'));
 for(let t=0;t<1800&&run('AVC.walkTour.state.playing');t++)run('AVC.walkTour.tick(.1)');assert(run('AVC.walkTour.state.overrideArrived'),run('JSON.stringify({p:AVC.walkTour.workers[3].group.position,route:AVC.walkTour.state.route,leg:AVC.walkTour.state.leg,heading:AVC.walkTour.state.heading,velocity:AVC.walkTour.state.velocity,playing:AVC.walkTour.state.playing,pausedBy:AVC.walkTour.state.pausedBy})'));assert(!run('AVC.walkTour.state.playing'));run('AVC.walkTour.resume()');assert.equal(run('AVC.walkTour.state.override'),null);assert(run('AVC.walkTour.state.playing'));
 assert(!run('AVC.walkTour.walkToRecord({level:4,group:MEP.root})'));assert(!run('AVC.walkTour.state.playing'));run('AVC.walkTour.exit()');
});
test('Changing floors exits follow cleanly and removes stale perspective state',()=>{
 run('AVC.walkTour.enter(3);focusFloor(4)');assert(!run('AVC.walkTour.active'));assert.equal(run('state.floor'),4);assert(run('camera.isOrthographicCamera'));
});
test('EVN character uses articulated PPE geometry on each floor',()=>{
 assert(run('AVC.walkTour.workers.every(w=>w.group.userData.uniform==="EVN"&&w.legs.length===2&&w.arms.length===2)'));
 assert(run('AVC.walkTour.workers[3].group.userData.ppe.includes("Mũ trắng EVN")'));
});
test('Collapsed controls preserve walking and camera settings; minimap tracks world X/Z',()=>{
 run('AVC.walkTour.enter(3);AVC.walkTour.state.mode="eye";AVC.walkTour.setControlsCollapsed(true)');
 assert(run('$("walkSettings").hidden'));assert(run('AVC.walkTour.state.playing'));assert.equal(run('AVC.walkTour.state.mode'),'eye');
 run('AVC.walkTour.tick(.1)');const a=run('AVC.walkTour.miniMap.marker.world'),b=run('AVC.walkTour.workers[3].group.position');assert(Math.abs(a.x-b.x)<1e-9&&Math.abs(a.z-b.z)<1e-9);
 run('AVC.walkTour.setControlsCollapsed(false)');assert(!run('$("walkSettings").hidden'));run('AVC.walkTour.exit()');assert(run('AVC.walkTour.miniMap.element.hidden'));
});
test('Phone follow closes side panels and restores them on exit',()=>{
 app.ctx.innerWidth=390;run('document.body.classList.remove("leftClosed","rightClosed");AVC.walkTour.enter(3)');assert(run('document.body.classList.contains("leftClosed")&&document.body.classList.contains("rightClosed")'));run('AVC.walkTour.exit()');assert(!run('document.body.classList.contains("leftClosed")'));assert(!run('document.body.classList.contains("rightClosed")'));app.ctx.innerWidth=1740;
});
test('BIM eye view has no automatic yaw/tilt scan while standing',()=>{
 run('AVC.walkTour.enter(10);AVC.walkTour.state.playing=true;AVC.walkTour.state.dwell=4;AVC.walkTour.state.route=[]');assert.equal(run('AVC.walkTour.state.mode'),'eye');const before=run('JSON.stringify([AVC.walkTour.state.heading,AVC.walkTour.state.lookYaw,AVC.walkTour.state.lookPitch])');for(let i=0;i<30;i++)run('AVC.walkTour.tick(.1)');assert.equal(run('JSON.stringify([AVC.walkTour.state.heading,AVC.walkTour.state.lookYaw,AVC.walkTour.state.lookPitch])'),before);run('AVC.walkTour.exit()');
});
test('Camera angular speed and walking acceleration are bounded on a real route',()=>{
 run('AVC.walkTour.enter(6)');for(let i=0;i<200;i++){const old=run('[AVC.walkTour.state.cameraHeading,AVC.walkTour.state.heading,AVC.walkTour.state.velocity]');run('AVC.walkTour.tick(.05)');const next=run('[AVC.walkTour.state.cameraHeading,AVC.walkTour.state.heading,AVC.walkTour.state.velocity]');const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));assert(Math.abs(delta(old[0],next[0]))<=.75*.05+1e-8);assert(Math.abs(delta(old[1],next[1]))<=1.05*.05+1e-8);assert(next[2]-old[2]<=.55*.05+1e-8);assert(run('AVC.walkTour.state.floor.nav.safe(AVC.walkTour.workers[6].group.position.x,AVC.walkTour.workers[6].group.position.z)'));}run('AVC.walkTour.exit()');
});
fs.mkdirSync(path.join(root,'checks'),{recursive:true});fs.writeFileSync(path.join(root,'checks/walk-tour-v24.json'),JSON.stringify({passed:true,checks,method:'Actual navigation kernel, live V24 authored architecture with V04/V05/V16 corrections and sanitary exclusions, actual V24 tour runtime and V13/V14 sanitary geometry with minimal MEP/desktop adapters. Full MEP browser checks recorded separately.',floors:audit},null,2));
console.log('PASS',checks.length,'checks;',audit.reduce((a,f)=>a+f.points,0),'observation points across 14 levels');
