/* Search-to-model integration checks using the complete delivered data. */
const path=require('path'),fs=require('fs'),assert=require('assert/strict');
const {boot}=require('./dom-harness.cjs');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),app=boot(root),A=app.ctx.AVC,doc=app.doc,Q=A.deviceSearch;
const checks=[];function test(name,fn){fn();checks.push(name);console.log('PASS',name);}
const metadata=()=>JSON.stringify(A.MEP.records.map(r=>[r.id,r.name,r.spec,r.pos,r.size,r.refs,r.status,r.sourceTag,r.capacityKW,r.flowM3H]));
const original=metadata();
// The lightweight harness does not initialize native select values from options.
for(const [id,value]of [['deviceSearchSystem','all'],['deviceSearchLevel','all'],['deviceSearchKind','equipment']])doc.getElementById(id).value=value;
test('Find by Vietnamese name, unaccented name, code and compact storey name',()=>{
 const a=Q.find('đầu báo'),b=Q.find('dau bao');assert(a.length>0);assert.deepEqual(a.map(r=>r.id),b.map(r=>r.id));assert.equal(Q.find('MDB')[0].id,'MDB');
 const cameras=Q.find('camera tang3');assert(cameras.length>0);assert(cameras.every(r=>r.level===3&&r.shape==='camera'));assert.equal(cameras.length,Q.find('camera tầng 3').length);
 const tanks=Q.find('bon nuoc');assert(tanks.length>0);assert(tanks.slice(0,2).every(r=>r.shape==='horizontalTank12'));
});
test('Search covers other floors and disabled systems without changing the view',()=>{
 A.fView(3,[11.8,10.8,11],35);A.MEP.systems.elv=false;A.MEP.groups.camera=false;A.sync();
 const before=app.run('JSON.stringify({floor:state.floor,mode:MEP.mode,target:target.toArray(),layers:MEP.groups})');assert(Q.find('CAM-H-1').some(r=>r.id==='CAM-H-1'));
 assert.equal(app.run('JSON.stringify({floor:state.floor,mode:MEP.mode,target:target.toArray(),layers:MEP.groups})'),before);
});
test('Floor and system filters combine, including empty and invalid queries',()=>{
 assert(Q.find('camera',{level:7,system:'elv'}).every(r=>r.level===7));assert(Q.find('camera',{level:7,system:'elv'}).length>0);
 assert.equal(Q.find('camera',{level:7,system:'fire'}).length,0);assert.equal(Q.find('camera tang 3',{level:4}).length,0);
 assert.equal(Q.find('zzzz-khong-co-thiet-bi-987654').length,0);assert.equal(Q.find('<script>alert(1)</script>').length,0);
});
test('Equipment is the default; routes and connectors can be included explicitly',()=>{
 assert(Q.find('').every(r=>r.shape!=='route'));const route=A.MEP.records.find(r=>r.shape==='route');assert.equal(Q.find(route.id).length,0);assert.equal(Q.find(route.id,{kind:'all'})[0].id,route.id);
});
test('Search dialog paginates, retains its query, and Enter locates the first match',()=>{
 Q.open();assert(doc.getElementById('deviceSearchDialog').open);assert.equal(doc.querySelectorAll('.deviceSearchResult').length,40);doc.getElementById('deviceSearchMore').click();assert.equal(doc.querySelectorAll('.deviceSearchResult').length,80);
 const input=doc.getElementById('deviceSearchInput');input.value='MDB';input.dispatchEvent({type:'input'});assert.equal(doc.querySelectorAll('.deviceSearchResult')[0].dataset.deviceId,'MDB');
 input.dispatchEvent({type:'keydown',key:'Enter'});assert.equal(A.MEP.selected.id,'MDB');assert(!doc.getElementById('deviceSearchDialog').open);Q.open();assert.equal(input.value,'MDB');doc.getElementById('deviceSearchClose').click();
});
test('Selecting a hidden result exits progress, clears restrictions, reveals its floor and stops rotation',()=>{
 A.switchWorkspace('schedule');A.setAutoRotate(true);A.CO.isolate=new Set(['MDB']);A.CO.preset='routes';A.MEP.groups.camera=false;
 app.run('state.cut="x";state.cutPos=-100;state.explode=3;state.below=true;state.plan=true;');doc.body.classList.add('rightClosed');
 assert(Q.locate('CAM-7-1'));assert.equal(A.desktop.workspace,'model');assert.equal(A.MEP.mode,'elv');assert.equal(A.MEP.selected.id,'CAM-7-1');assert(A.MEP.selected.group.visible);assert.equal(app.run('state.floor'),7);assert.equal(app.run('state.cut'),'none');assert.equal(app.run('state.explode'),0);assert.equal(app.run('state.auto'),false);assert.equal(A.CO.isolate,null);assert(!doc.body.classList.contains('rightClosed'));
 assert.equal(A.desktop.inspector,'lookup');assert(doc.getElementById('mepInspect').open);assert(doc.getElementById('mepInspector').textContent.includes('CAM-7-1'));assert(doc.getElementById('mepInspector').querySelectorAll('[data-source]').length>0);
 const distance=app.run('target.distanceTo(new THREE.Box3().setFromObject(MEP.selected.group).getCenter(new THREE.Vector3()))');assert(distance<1e-6);assert.equal(A.MEP.highlight.material.depthTest,false);
});
test('Roof tank lookup preserves its specifications and exposes the full inspector',()=>{
 const tank=Q.find('bon nuoc').find(r=>r.shape==='horizontalTank12');assert(tank);A.WP.showSymbols=false;assert(Q.locate(tank.id));assert.equal(app.run('state.floor'),tank.level);assert(tank.group.visible);const text=doc.getElementById('mepInspector').textContent;assert(text.includes(tank.id));assert(text.includes(tank.spec));
});
test('HVAC equipment search clears group restrictions and shows capacity data',()=>{
 const unit=A.HVAC.units.find(r=>r.capacityKW);assert(unit);A.HVAC.selectedSystem='nonexistent';A.MEP.groups[unit.layer]=false;assert(Q.locate(unit.id));assert(unit.group.visible);assert.equal(A.MEP.mode,'hvac');assert.equal(A.HVAC.selectedSystem,'all');assert(doc.getElementById('mepInspector').textContent.includes('kW'));assert(doc.getElementById('mepInspector').textContent.includes(unit.id));
});
test('Batched fire equipment can be located individually with its design/source details',()=>{
 const r=A.FIRE.records.find(r=>r.shape==='sprinkler'&&r.level===4);assert(r);A.FIRE.family='alarm';A.MEP.groups[r.layer]=false;assert(Q.locate(r.id));assert(r.group.visible);assert.equal(A.FIRE.family,'all');assert.equal(A.MEP.mode,'fire');assert.equal(app.run('state.floor'),4);assert(A.MEP.highlight.visible);assert(doc.getElementById('mepInspector').textContent.includes('Mã thiết kế'));assert(doc.getElementById('mepInspector').querySelectorAll('[data-source]').length>0);
});
test('Concealed supply routes can be found and revealed without moving geometry',()=>{
 const r=A.MEP.records.find(r=>r.hasConcealed14);assert(r);A.WP.showConcealed=false;assert(Q.find(r.id,{kind:'all'}).some(x=>x.id===r.id));assert(Q.locate(r.id));assert.equal(A.WP.showConcealed,true);assert(r.group.visible);assert(r.group.children.some(m=>m.visible));
});
test('Missing code leaves the selected device intact; source metadata is unchanged',()=>{const r=A.MEP.selected;assert.equal(Q.locate('MISSING-ID'),false);assert.equal(A.MEP.selected,r);assert.equal(metadata(),original);assert.equal(Q.indexSize,A.MEP.records.length);});
const result={version:'V19',passed:true,checks,indexedRecords:Q.indexSize,sourceMetadataUnchanged:true,note:'Full-data Node integration; native Chrome interaction checked separately.'};
fs.mkdirSync(path.join(root,'checks'),{recursive:true});fs.writeFileSync(path.join(root,'checks/device-search-v19.json'),JSON.stringify(result,null,2));console.log('PASS V19 search',JSON.stringify({checks:checks.length,indexedRecords:Q.indexSize}));
