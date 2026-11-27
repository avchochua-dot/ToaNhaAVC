/* Run with the actual base V14 directory, then compare canonical record metadata in V15. */
const path=require('path'),fs=require('fs'),crypto=require('crypto');
const {boot}=require('./dom-harness.cjs');
const app=boot(path.resolve(process.argv[2])),data=app.ctx.AVC.mepExportData().records.filter(r=>!r.hvac);
function canonical(v){if(Array.isArray(v))return v.map(canonical);if(v&&typeof v==='object')return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));return v;}
const serialized=JSON.stringify(canonical(data));const result={records:data.length,water:data.filter(r=>r.water).length,sha256:crypto.createHash('sha256').update(serialized).digest('hex'),recordsData:JSON.parse(serialized)};
fs.writeFileSync(path.resolve(process.argv[3]),JSON.stringify(result));console.log(JSON.stringify({records:result.records,water:result.water,sha256:result.sha256}));
