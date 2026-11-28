const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{boot}=require('./dom-harness.cjs');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),checks=[];
function test(name,fn){fn();checks.push(name);console.log('PASS',name);}
const scripts=['js/three.min.js','js/drawings.js','js/sanitary-layout.js','js/model.js','js/structure.js','js/reinforcement.js','js/access.js','js/traffic.js','js/review.js','tests/walk-fixtures.js','js/plumbing13.js','js/plumbing14.js','tests/sanitary-fixtures.js'];
const app=boot(root,{scripts}),run=app.run;
const before=run('JSON.stringify(MEP.records.map(r=>[r.id,r.pos,r.ports,r.refs,r.group.position.toArray()]))');
// Load the actual presentation module after fixture construction as in the real entry point.
require('vm').runInContext(fs.readFileSync(path.join(root,'js/sanitary-context.js'),'utf8'),app.ctx,{filename:'js/sanitary-context.js'});
test('Automatic workstations exclude private sanitary zones on both reported levels',()=>{
 const excluded=JSON.parse(run('JSON.stringify(AVC_FURNITURE_AUDIT.excluded)'));assert(excluded.some(r=>r.level===10));assert(excluded.some(r=>r.level===11));assert(excluded.every(r=>r.zones.length));
});
test('No inherited desk, chair or screen overlaps any sanitary reservation on floors 1–12',()=>{
 const overlaps=run(`(()=>{model.updateMatrixWorld(true);const out=[];for(const m of objects){if(m.userData.cat!=='furniture'||m.userData.level<1||m.userData.level>12)continue;const b=new THREE.Box3().setFromObject(m);if(b.max.y<=LEVELS[m.userData.level].z+.08)continue;for(const z of AVC_SANITARY_LAYOUT.reserved(m.userData.level)){const a=z.bounds,inside=[a[0]+.075,a[1]+.075,a[2]-.075,a[3]-.075];if(AVC_SANITARY_LAYOUT.overlap([b.min.x,b.min.z,b.max.x,b.max.z],inside))out.push([m.userData.level,m.userData.name,z.key]);}}return out;})()`);assert.equal(overlaps.length,0,JSON.stringify(overlaps));assert(run('objects.some(m=>m.userData.level===10&&m.userData.workstationId)'));assert(run('objects.some(m=>m.userData.level===11&&m.userData.workstationId)'));
});
test('Sanitary presentation reuses actual canonical fixture shapes without changing positions or ports',()=>{
 assert.equal(run('AVC_SANITARY_CONTEXT.proxies.length'),28);assert.equal(run('AVC_SANITARY_CONTEXT.finishes.length'),7);assert.equal(run('JSON.stringify(MEP.records.map(r=>[r.id,r.pos,r.ports,r.refs,r.group.position.toArray()]))'),before);assert(run('AVC_SANITARY_CONTEXT.proxies.every(p=>p.group.children.length===p.record.group.children.length&&p.group!==p.record.group)'));
});
test('Architecture shows toilets and basins; MEP hides architecture copies to avoid duplicates',()=>{
 run('focusFloor(10);MEP.active=false;sync()');assert(run('AVC_SANITARY_CONTEXT.proxies.filter(p=>p.level===10).every(p=>p.group.parent.visible)'));run('MEP.active=true;sync()');assert(run('AVC_SANITARY_CONTEXT.proxies.every(p=>!p.group.parent.visible)'));run('MEP.active=false;state.categories.furniture=false;sync()');assert(run('AVC_SANITARY_CONTEXT.proxies.every(p=>!p.group.parent.visible)'));run('state.categories.furniture=true;sync()');
});
test('Seven private sanitary floor zones are named separately from their parent offices',()=>{
 assert(run('AVC_SANITARY_CONTEXT.finishes.every(m=>m.userData.roomType==="wc"&&m.userData.sanitaryZone)'));assert.equal(run('AVC_SANITARY_CONTEXT.conflicts.length'),0);
});
// Actual navigation extraction sees the sanitary walls, fixtures and dedicated floor zones.
for(const file of ['js/walk-navigation.js','js/walk-floor.js'])require('vm').runInContext(fs.readFileSync(path.join(root,file),'utf8'),app.ctx,{filename:file});
test('Office inspection stops remain outside private WC footprints after regenerating routes',()=>{
 for(const level of [10,11])assert(run(`(()=>{const f=AVCWalkFloor.extract(${level});for(const z of f.zones.filter(z=>!z.name.startsWith('WC')))for(const p of z.stops)if(AVC_SANITARY_LAYOUT.reserved(${level}).some(r=>r.private&&p.x>=r.bounds[0]&&p.x<=r.bounds[2]&&p.z>=r.bounds[1]&&p.z<=r.bounds[3]))return false;return f.zones.some(z=>z.name.startsWith('WC riêng'));})()`));
});
const report={passed:true,checks,excluded:JSON.parse(run('JSON.stringify(AVC_FURNITURE_AUDIT.excluded)')),method:'Actual architecture generator, shared V14 bay dimensions, actual V13 sanitary fixture geometry and V14 wall/placement functions. Minimal MEP test adapters; full model checked separately in browser.'};
fs.mkdirSync(path.join(root,'checks'),{recursive:true});fs.writeFileSync(path.join(root,'checks/sanitary-v22.json'),JSON.stringify(report,null,2));console.log('PASS',checks.length,'sanitary checks;',report.excluded.length,'automatic workstations rejected before creation');
