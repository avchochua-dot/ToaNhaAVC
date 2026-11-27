/* Bounding-envelope review only. No claim of exact solid clashes or code compliance. */
(function(root){
 'use strict';
 function valid(b){return b&&b.min.length===3&&b.max.length===3&&b.min.every((v,i)=>Number.isFinite(v)&&Number.isFinite(b.max[i])&&v<=b.max[i]);}
 function overlap(a,b){return a.min.map((v,i)=>Math.min(a.max[i],b.max[i])-Math.max(v,b.min[i]));}
 function gap(a,b){return Math.hypot(...a.min.map((v,i)=>Math.max(0,b.min[i]-a.max[i],v-b.max[i])));}
 function review(items,options={}){
  const tolerance=options.tolerance??.02,clearance=options.clearance??0,cell=options.cell??3;
  const contactEpsilon=options.includeContacts?1e-5:0,padding=Math.max(clearance,contactEpsilon);
  if(!Number.isFinite(tolerance)||tolerance<0||!Number.isFinite(clearance)||clearance<0||cell<=0)throw Error('Invalid clash review settings');
  items.forEach(a=>{if(!valid(a.box))throw Error('Invalid bounds: '+a.id);});
  const buckets=new Map(),seen=new Set(),results=new Map();let candidates=0;
  items.forEach((a,i)=>{const lo=a.box.min.map(v=>Math.floor((v-padding)/cell)),hi=a.box.max.map(v=>Math.floor((v+padding)/cell));
   if(hi.reduce((n,v,k)=>n*(v-lo[k]+1),1)>100000)throw Error('Element exceeds spatial grid budget: '+a.id);
   for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){const key=x+','+y+','+z;const bucket=buckets.get(key)||[];
    for(const j of bucket){const b=items[j];if(a.owner===b.owner||a.domain==='structure'&&b.domain==='structure')continue;
     if(options.crossSystemOnly&&a.domain==='mep'&&b.domain==='mep'&&a.system===b.system)continue;
     if(options.accept&&!options.accept(a,b))continue;
     const pk=j+':'+i;if(seen.has(pk))continue;seen.add(pk);candidates++;
     const dims=overlap(a.box,b.box),intersects=dims.every(v=>v>tolerance);let kind='';
     const isContact=options.includeContacts&&a.domain!==b.domain&&dims.every(v=>v>=-contactEpsilon)&&dims.some(v=>Math.abs(v)<=contactEpsilon)&&dims.filter(v=>v>contactEpsilon).length===2;
     if(intersects)kind='overlap';else if(isContact)kind='contact';else if(clearance>0&&dims.some(v=>v<0)&&gap(a.box,b.box)<clearance)kind='near';else continue;
     if(intersects&&((a.verticalRoute&&b.category==='slab')||(b.verticalRoute&&a.category==='slab')))kind='penetration';
     const pairKey=[a.owner,b.owner].sort().join('|'),existing=results.get(pairKey),volume=intersects?dims.reduce((n,v)=>n*v,1):0;
     const center=a.box.min.map((v,k)=>(Math.max(v,b.box.min[k])+Math.min(a.box.max[k],b.box.max[k]))/2);
     const candidate={key:pairKey,a:a.owner,b:b.owner,kind,depth:dims.map(v=>Math.max(0,v)),distance:gap(a.box,b.box),volume,center,box:{min:center.map((v,k)=>v-Math.max(dims[k],.05)/2),max:center.map((v,k)=>v+Math.max(dims[k],.05)/2)}};
     const priority={overlap:4,penetration:3,contact:2,near:1};if(!existing||priority[kind]>priority[existing.kind]||kind===existing.kind&&volume>existing.volume)results.set(pairKey,candidate);
    }bucket.push(i);buckets.set(key,bucket);
   }
  });
  return {results:[...results.values()].sort((a,b)=>a.kind.localeCompare(b.kind)||b.volume-a.volume||a.key.localeCompare(b.key)),primitiveCount:items.length,candidateCount:candidates};
 }
 const api={valid,overlap,gap,review};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ClashKernel=api;
})(typeof window!=='undefined'?window:this);
