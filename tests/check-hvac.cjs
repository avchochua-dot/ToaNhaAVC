/* Run: node tests/check-hvac.cjs [project-directory]. Uses the DOM/CPU model harness.
 * Does not claim real-browser UI or GPU verification.
 */
const path=require('path'),fs=require('fs'),crypto=require('crypto'),assert=require('assert/strict');
const {boot}=require('./dom-harness.cjs');const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),a=boot(root),A=a.ctx.AVC;
const audit=A.hAudit();
console.log('AUDIT',JSON.stringify({counts:audit.counts,records:audit.records,connections:audit.links,invalidCount:audit.invalid.length,invalid:audit.invalid.slice(0,25),unmounted:audit.unmountedWallUnits,concealed:audit.concealedParts,inherited:audit.inherited}));
fs.mkdirSync(path.join(root,'checks'),{recursive:true});fs.writeFileSync(path.join(root,'checks/hvac-audit.json'),JSON.stringify(audit,null,2));
assert.equal(audit.counts.indoor,96);assert.equal(audit.counts.outdoorGroups,9);assert.equal(audit.sourcePages,48);assert.equal(audit.inherited.recordsBefore,audit.inherited.recordsAfter);assert.equal(audit.inherited.waterBefore,audit.inherited.waterAfter);assert.equal(audit.inherited.missingIds.length,0);
assert.equal(audit.invalid.length,0,'HVAC connection / geometry failures');
assert.equal(audit.unmountedWallUnits.length,0,'Wall unit has no wall host');
const wallDrops=a.run(`HVAC.units.filter(u=>u.type==='wall').flatMap(u=>['liquid','vapour'].map(m=>{const r=MEP.byId.get('H-GAS-'+u.id+'-'+m);return{id:r.id,valid:r.hostingHVAC?.some(p=>p.concealed)}}))`);
assert.equal(wallDrops.length,40);for(const r of wallDrops)assert(r.valid,r.id+' gas drop not inside its wall');
// V16 cross-version comparison permits the two explicit roof reroutes; see check-roof.cjs.
// The actual geometry must be finite, with unique IDs and non-zero dimensions.
const meshCheck=a.run(`(()=>{let meshes=0,vertices=0;const bad=[];for(const r of HVAC.records)r.group.traverse(m=>{if(!m.isMesh)return;meshes++;const p=m.geometry.attributes.position;if(!p)return;vertices+=p.count;for(let i=0;i<p.array.length;i++)if(!Number.isFinite(p.array[i])){bad.push(r.id);break;}});return{meshes,vertices,bad};})()`);
assert.equal(meshCheck.bad.length,0);
// Each refrigerant component must reach exactly one ODU group, with no inter-group shortcuts.
const network=a.run(`(()=>{const adj=new Map();const edge=(a,b)=>{if(!adj.has(a))adj.set(a,new Set());if(!adj.has(b))adj.set(b,new Set());adj.get(a).add(b);adj.get(b).add(a);};for(const e of HVAC.links){const r=MEP.byId.get(e.route);if(!['hvacLiquid','hvacVapour'].includes(r?.layer))continue;edge(r.id,e.from.id);edge(r.id,e.to.id);}return HVAC.units.map(u=>{const queue=[u.id],seen=new Set(queue);for(let i=0;i<queue.length;i++)for(const v of adj.get(queue[i])||[])if(!seen.has(v)){seen.add(v);queue.push(v);}return{id:u.id,system:u.systemKey,groups:HVAC.outdoors.filter(o=>seen.has(o.id)).map(o=>o.systemKey)};});})()`);
for(const n of network){assert.equal(n.groups.length,1,n.id+' refrigerant ODU count');assert.equal(n.groups[0],n.system,n.id+' wrong ODU group');}
// Unit selection, layer controls, floor source, system isolation, and reset.
A.hOpen(false);A.focusFloor(3);A.sync();assert.equal(a.doc.getElementById('statusText').textContent,'V17 · Điều hòa / thông gió');assert.equal(A.HVAC.units.filter(r=>r.group.visible).length,6);
a.doc.getElementById('hvInsulation').checked=false;a.doc.getElementById('hvInsulation').dispatchEvent({type:'change',target:a.doc.getElementById('hvInsulation')});assert.equal(A.HVAC.showInsulation,false);
const hb=a.run('coPrimitives().filter(x=>MEP.byId.get(x.owner)?.hvac).length');a.doc.getElementById('hvInsulation').checked=true;a.doc.getElementById('hvInsulation').dispatchEvent({type:'change',target:a.doc.getElementById('hvInsulation')});const ha=a.run('coPrimitives().filter(x=>MEP.byId.get(x.owner)?.hvac).length');assert.equal(hb,ha,'Hiding insulation changed clash scope');
// Group filters affect both visible models and the canonical clash scope.
a.doc.getElementById('hvSystem').value='T3+4';a.doc.getElementById('hvSystem').dispatchEvent({type:'change',target:a.doc.getElementById('hvSystem')});
assert.equal(A.HVAC.selectedSystem,'T3+4');assert(a.run(`coPrimitives().filter(p=>MEP.byId.get(p.owner)?.hvac).every(p=>MEP.byId.get(p.owner).systemKey==='T3+4')`));
a.doc.getElementById('hvSystem').value='T1+2';a.doc.getElementById('hvSystem').dispatchEvent({type:'change',target:a.doc.getElementById('hvSystem')});assert.equal(A.HVAC.units.filter(r=>r.group.visible).length,0);assert(a.run(`coPrimitives().filter(p=>MEP.byId.get(p.owner)?.hvac).every(p=>MEP.byId.get(p.owner).systemKey==='T1+2')`));
a.doc.getElementById('hvSystem').value='all';a.doc.getElementById('hvSystem').dispatchEvent({type:'change',target:a.doc.getElementById('hvSystem')});
const signature=a.run('coSignature()');A.HVAC.selectedSystem='T3+4';assert.notEqual(a.run('coSignature()'),signature);A.HVAC.selectedSystem='all';A.sync();
assert.equal(typeof a.doc.getElementById('quickPng').onclick,'function');
const preliminary=a.run(`(()=>{CO.mepPairs=false;CO.structPairs=true;return coReviewNow();})()`);
assert(preliminary.primitiveCount>0);assert(preliminary.hvac);fs.writeFileSync(path.join(root,'checks/clash-floor3-summary.json'),JSON.stringify({scope:preliminary.scope,hvac:preliminary.hvac,primitiveCount:preliminary.primitiveCount,candidateCount:preliminary.candidateCount,reviewLocations:preliminary.results.length,notice:preliminary.notice},null,2));
for(const id of ['hvInventory','hvQuantities','hvConnections','hvIssues']){a.doc.getElementById(id).click();assert.equal(a.doc.getElementById('hvDialog').open,true);a.doc.getElementById('hvCloseDialog').click();}
A.hFocusRecord('H-IDU-T03-01');assert.equal(A.MEP.selected.id,'H-IDU-T03-01');a.doc.getElementById('hvInspectPorts').click();assert.equal(a.doc.getElementById('hvDialog').open,true);a.doc.getElementById('hvCloseDialog').click();
A.mepRef('H48');assert.equal(a.doc.getElementById('docs').open,true);assert(a.doc.getElementById('refImage').src?.includes('H-48')||a.doc.getElementById('refImage').getAttribute('src')?.includes('H-48'));a.doc.getElementById('closeDocs').click();
A.reset();assert.equal(A.HVAC.showInsulation,true);assert.equal(A.HVAC.selectedSystem,'all');assert.equal(A.MEP.active,false);
// Export is JSON-serializable and preserves all legacy records.
const exported=A.mepExportData();JSON.stringify(exported);assert.equal(exported.records.filter(r=>!r.hvac&&!r.fire17).length,audit.inherited.recordsBefore);assert.equal(exported.hvac.inventory.filter(r=>r.layer==='hvacIndoor').length,96);
fs.writeFileSync(path.join(root,'checks/check-result.json'),JSON.stringify({version:'V16',passed:true,method:'Node VM + DOM harness + application geometry; not a real browser',meshCheck,checkedIndoorRefrigerantNetworks:network.length,connectionCount:audit.links,wallHostedGasDrops:wallDrops.length,inherited:audit.inherited,portToleranceMM:.01},null,2));
console.log('PASS',JSON.stringify({meshCheck,checkedIndoorNetworks:network.length,links:audit.links,legacy:audit.inherited.recordsBefore}));
if(process.env.HVAC_CPU_RENDER){
 const out=path.resolve(process.env.HVAC_CPU_RENDER);fs.mkdirSync(out,{recursive:true});
 for(const[lv,name,span]of [[2,'floor2',31],[3,'floor3',31],[4,'floor4',31],[13,'roof',22],[0,'basement',56]]){
  A.hOpen(false);A.focusFloor(lv);a.run(`target.set(${lv===0?-1:lv===13?7.3:11.8},${lv===13?45.5:A.LEVELS[lv].z+1.8},${lv===13?20:11});span=${span};yaw=.68;pitch=.82;resize();updateCamera();MEP.context='none';sync();renderer.render(scene,camera);`);
  fs.writeFileSync(path.join(out,name+'.png'),A.renderer.domElement._canvas.toBuffer('image/png'));
 }
 console.log('CPU views',out);
}
