/* Cross-service regression: displayed roof bodies, bases and individual pipe pieces. */
const path=require('path'),fs=require('fs'),assert=require('assert/strict'),crypto=require('crypto');
const {boot}=require('./dom-harness.cjs');const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),app=boot(root),A=app.ctx.AVC;
const report=A.r16Audit();fs.mkdirSync(path.join(root,'checks'),{recursive:true});fs.writeFileSync(path.join(root,'checks/roof-v16.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({overlaps:report.overlaps,pipeHits:report.pipeHits,nearestWaterHVACGap:report.nearestWaterHVACGap}));
assert.equal(report.overlaps.length,0,'Equipment or bases overlap');assert.equal(report.pipeHits.length,0,'Cross-service route crosses equipment');assert(report.waterTanksUnmoved);assert.equal(report.reroutedWaterBranches.length,2);for(const c of report.waterBranchConnections)assert(c.gapMetres<1e-7,c.route+' water branch gap');
A.r16View();assert.equal(A.state.floor,13);assert.equal(A.MEP.mode,'all');assert.equal(A.HVAC.selectedSystem,'all');for(const id of ['W-ROOF-1','W-ROOF-2','H-ODU-T1_2','H-ODU-T5_6'])assert(A.MEP.byId.get(id).group.visible,id+' not in combined roof view');
app.run(`view('top')`);assert.equal(app.run('target.x'),6.65);assert.equal(app.run('target.z'),17.8);
const ids=app.run(`coPrimitives().map(p=>p.owner)`);for(const id of A.ROOF16.waterIds)assert(ids.includes(id),id+' excluded from general review');
A.MEP.groups.waterPlant=false;A.MEP.systems.water=false;A.sync();const hiddenReport=A.r16Audit();assert.equal(hiddenReport.rooftopEquipment.length,report.rooftopEquipment.length);assert.equal(hiddenReport.overlaps.length,report.overlaps.length);assert.equal(hiddenReport.pipeHits.length,report.pipeHits.length);
// Display offsets cannot erase or manufacture canonical roof collisions.
app.run('state.explode=1;sync()');const exploded=A.r16Audit();assert.deepEqual(JSON.parse(JSON.stringify(exploded.overlaps)),JSON.parse(JSON.stringify(report.overlaps)));assert.equal(exploded.pipeHits.length,report.pipeHits.length);app.run('state.explode=0;sync()');
A.r16View();app.doc.getElementById('roof16Audit').click();assert.equal(app.doc.getElementById('hvDialog').open,true);app.doc.getElementById('hvCloseDialog').click();assert.equal(A.hAudit().invalid.length,0);
// No change to existing non-HVAC geometry, ports or routes. Only five eligibility flags are added.
if(process.env.ROOF_BASELINE){
 const baseJSON=JSON.parse(fs.readFileSync(process.env.ROOF_BASELINE)),previous=(Array.isArray(baseJSON)?baseJSON:baseJSON.recordsData).filter(r=>!r.hvac),allCurrent=A.mepExportData().records.filter(r=>!r.hvac);
 for(const change of A.ROOF16.waterRoutes){const old=previous.find(r=>r.id===change.id),now=allCurrent.find(r=>r.id===change.id);assert.equal(JSON.stringify(now.points[0]),JSON.stringify(old.points[0]));assert.equal(JSON.stringify(now.points[now.points.length-1]),JSON.stringify(old.points[old.points.length-1]));for(const field of ['from','to','diameterOuter','level','layer'])assert.equal(JSON.stringify(now[field]),JSON.stringify(old[field]));}
 const changed=new Set(A.ROOF16.waterRoutes.map(r=>r.id)),current=allCurrent.filter(r=>!changed.has(r.id)),untouched=previous.filter(r=>!changed.has(r.id));
 for(const r of current)if(A.ROOF16.waterIds.includes(r.id)){r.clashEligible=false;delete r.envelopeReviewStatus;}
 const norm=v=>Array.isArray(v)?v.map(norm):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,norm(v[k])])):v;
 assert.equal(JSON.stringify(norm(current)),JSON.stringify(norm(untouched)),'Inherited water / electrical metadata or geometry changed');
 fs.writeFileSync(path.join(root,'checks/roof-legacy-preserved.json'),JSON.stringify({records:current.length,geometryAndPortsUnchanged:true,reviewFlagsChanged:A.ROOF16.waterIds,sha256:crypto.createHash('sha256').update(JSON.stringify(norm(current))).digest('hex')},null,2));
}
if(process.env.HVAC_CPU_RENDER){
 const out=path.resolve(process.env.HVAC_CPU_RENDER);fs.mkdirSync(out,{recursive:true});
 for(const[name,yaw,pitch]of [['roof-combined',.7,.9],['roof-top',0,1.5]]){A.r16View();app.run(`MEP.context='none';target.set(6.65,45.7,17.3);span=18;yaw=${yaw};pitch=${pitch};resize();updateCamera();sync();renderer.render(scene,camera);`);fs.writeFileSync(path.join(out,name+'.png'),A.renderer.domElement._canvas.toBuffer('image/png'));}
}
console.log('PASS roof coordination: both services visible, hidden and exploded; ports retained.');
