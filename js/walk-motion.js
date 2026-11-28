/* V24: bounded angular motion and collision-checked corner rounding. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AVCWalkMotion=api;})(typeof window!=='undefined'?window:globalThis,function(){'use strict';
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),turn=(a,b,rate,dt)=>a+Math.max(-rate*dt,Math.min(rate*dt,delta(a,b)));
function round(path,nav,r=.45){if(!path||path.length<3)return path;const out=[path[0]];for(let i=1;i<path.length-1;i++){const a=path[i-1],b=path[i],c=path[i+1],d=Math.min(r,distance(a,b)*.25,distance(b,c)*.25);if(d<.06){out.push(b);continue;}const u={x:b.x+(a.x-b.x)*d/distance(a,b),z:b.z+(a.z-b.z)*d/distance(a,b)},v={x:b.x+(c.x-b.x)*d/distance(b,c),z:b.z+(c.z-b.z)*d/distance(b,c)},curve=[u];for(let j=1;j<=8;j++){const t=j/8;curve.push({x:(1-t)**2*u.x+2*(1-t)*t*b.x+t*t*v.x,z:(1-t)**2*u.z+2*(1-t)*t*b.z+t*t*v.z});}const sequence=[out[out.length-1],...curve,c];if(sequence.every(p=>nav.safe(p.x,p.z))&&sequence.slice(1).every((p,j)=>nav.lineSafe(sequence[j],p)))out.push(...curve);else out.push(b);}out.push(path[path.length-1]);return out;}
function remaining(p,path,leg){let d=0,a=p;for(let i=leg;i<path.length;i++){d+=distance(a,path[i]);a=path[i];}return d;}
function ahead(p,path,leg,d=.6){let a=p;for(let i=leg;i<path.length;i++){const b=path[i],l=distance(a,b);if(l>=d)return {x:a.x+(b.x-a.x)*d/l,z:a.z+(b.z-a.z)*d/l};d-=l;a=b;}return a;}
function speed(v,target,dt,accel=.5){return v+Math.max(-accel*dt,Math.min(accel*dt,target-v));}
return {distance,delta,turn,round,remaining,ahead,speed};
});
