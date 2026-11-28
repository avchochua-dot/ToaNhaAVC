/* V20 pedestrian navigation: metres in the horizontal X/Z plane. No rendering dependencies. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AVCWalkNavigation=api;})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function contains(r,x,z){return x>=r.minX&&x<=r.maxX&&z>=r.minZ&&z<=r.maxZ;}
function build({surfaces,obstacles=[],step=.2,radius=.23,seed={x:6.7,z:10.5}}){
 if(!surfaces.length)throw Error('Không có mặt sàn hỗ trợ tuyến đi.');
 const minX=Math.min(...surfaces.map(r=>r.minX)),minZ=Math.min(...surfaces.map(r=>r.minZ)),maxX=Math.max(...surfaces.map(r=>r.maxX)),maxZ=Math.max(...surfaces.map(r=>r.maxZ));
 const width=Math.ceil((maxX-minX)/step)+1,height=Math.ceil((maxZ-minZ)/step)+1,count=width*height;
 if(count>350000)throw Error('Phạm vi tuyến đi vượt giới hạn.');
 const walkable=new Uint8Array(count),component=new Int32Array(count).fill(-1),offsets=[[0,0]];
 function bins(rects,padding=0){const map=new Map();for(const r of rects)for(let x=Math.floor(r.minX-padding);x<=Math.floor(r.maxX+padding);x++)for(let z=Math.floor(r.minZ-padding);z<=Math.floor(r.maxZ+padding);z++){const k=x+','+z;if(!map.has(k))map.set(k,[]);map.get(k).push(r);}return map;}
 const surfaceBins=bins(surfaces),obstacleBins=bins(obstacles,radius),at=(map,x,z)=>map.get(Math.floor(x)+','+Math.floor(z))||[];
 for(let a=0;a<16;a++)offsets.push([Math.cos(a*Math.PI/8)*radius,Math.sin(a*Math.PI/8)*radius]);
 const point=id=>({x:minX+(id%width)*step,z:minZ+Math.floor(id/width)*step});
 function safe(x,z){
  if(!offsets.every(([dx,dz])=>at(surfaceBins,x+dx,z+dz).some(r=>contains(r,x+dx,z+dz))))return false;
  return !at(obstacleBins,x,z).some(r=>{const dx=Math.max(r.minX-x,0,x-r.maxX),dz=Math.max(r.minZ-z,0,z-r.maxZ);return dx*dx+dz*dz<radius*radius+1e-8;});
 }
 for(let id=0;id<count;id++){const p=point(id);walkable[id]=safe(p.x,p.z)?1:0;}
 function neighbors(id){const x=id%width,z=Math.floor(id/width),out=[];for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz||x+dx<0||x+dx>=width||z+dz<0||z+dz>=height)continue;const k=id+dz*width+dx;if(!walkable[k])continue;if(dx&&dz&&(!walkable[id+dx]||!walkable[id+dz*width]))continue;out.push(k);}return out;}
 const sizes=[];for(let id=0;id<count;id++)if(walkable[id]&&component[id]<0){const n=sizes.length,queue=[id];component[id]=n;for(let i=0;i<queue.length;i++)for(const k of neighbors(queue[i]))if(component[k]<0){component[k]=n;queue.push(k);}sizes.push(queue.length);}
 function nearest(p,{main=false,within=null,maxDistance=Infinity,accept=null}={}){let best=-1,dist=maxDistance;for(let id=0;id<count;id++)if(walkable[id]&&(!main||component[id]===mainComponent)){const q=point(id);if(within&&!contains(within,q.x,q.z)||accept&&!accept(q))continue;const d=distance(p,q);if(d<dist){best=id;dist=d;}}return best;}
 // The requested landing must be within 2 m; otherwise choose the largest safe component.
 let mainComponent=-1;const anchor=nearest(seed,{maxDistance:2});mainComponent=anchor>=0?component[anchor]:sizes.indexOf(Math.max(...sizes));
 const start=nearest(seed,{main:true});
 function lineSafe(a,b){const n=Math.max(1,Math.ceil(distance(a,b)/(.08)));for(let i=0;i<=n;i++)if(!safe(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n))return false;return true;}
 function path(from,to){
  const a=typeof from==='number'?from:nearest(from,{main:true,maxDistance:.5}),b=typeof to==='number'?to:nearest(to,{main:true,maxDistance:.5});
  if(a<0||b<0||!walkable[a]||!walkable[b]||component[a]!==component[b])return null;
  const g=new Float64Array(count).fill(Infinity),prev=new Int32Array(count).fill(-1),closed=new Uint8Array(count),heap=[],goal=point(b);
  function push(id,score){heap.push({id,score});let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p].score<=score)break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p;}}
  function pop(){const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){let k=i,l=i*2+1,r=l+1;if(l<heap.length&&heap[l].score<heap[k].score)k=l;if(r<heap.length&&heap[r].score<heap[k].score)k=r;if(k===i)break;[heap[k],heap[i]]=[heap[i],heap[k]];i=k;}}return top.id;}
  g[a]=0;push(a,distance(point(a),goal));let found=false;
  while(heap.length){const id=pop();if(closed[id])continue;closed[id]=1;if(id===b){found=true;break;}for(const k of neighbors(id)){if(closed[k]||!lineSafe(point(id),point(k)))continue;const cost=g[id]+distance(point(id),point(k));if(cost<g[k]){g[k]=cost;prev[k]=id;push(k,cost+distance(point(k),goal));}}}
  if(!found)return null;const raw=[];for(let id=b;id>=0;id=prev[id]){raw.push(point(id));if(id===a)break;}raw.reverse();const out=[raw[0]];let i=0;while(i<raw.length-1){let j=i+1;while(j+1<raw.length&&lineSafe(raw[i],raw[j+1]))j++;out.push(raw[j]);i=j;}return out;
 }
 function length(points){return points?points.slice(1).reduce((v,p,i)=>v+distance(p,points[i]),0):0;}
 return {step,radius,width,height,count,walkable,component,sizes,mainComponent,start,point,nearest,path,lineSafe,safe,length,obstacles,surfaces};
}
return {build,distance,contains};
});
