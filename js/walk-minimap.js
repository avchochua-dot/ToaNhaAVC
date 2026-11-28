/* V21 floor map. Plan coordinates use the same X/Z as the actual walking route. */
(function(){'use strict';
function fit(surfaces,width,height,pad=12){const minX=Math.min(...surfaces.map(s=>s.minX)),maxX=Math.max(...surfaces.map(s=>s.maxX)),minZ=Math.min(...surfaces.map(s=>s.minZ)),maxZ=Math.max(...surfaces.map(s=>s.maxZ)),scale=Math.min((width-pad*2)/Math.max(.1,maxX-minX),(height-pad*2)/Math.max(.1,maxZ-minZ)),left=(width-(maxX-minX)*scale)/2,top=(height-(maxZ-minZ)*scale)/2;return {minX,minZ,scale,project:p=>({x:left+(p.x-minX)*scale,y:top+(p.z-minZ)*scale})};}
function create(container){
 const card=document.createElement('section');card.id='walkMiniMap';card.hidden=true;card.setAttribute('aria-label','Bản đồ vị trí nhân viên trong tầng');card.innerHTML='<div class="walkMapHeader"><div><span>BẢN ĐỒ TẦNG</span><b id="walkMapFloor"></b></div><button id="walkMapToggle" type="button" aria-expanded="true" title="Thu gọn bản đồ">Thu gọn</button></div><div id="walkMapBody"><canvas id="walkMapCanvas" width="232" height="172" role="img" aria-label="Mặt bằng và vị trí nhân viên"></canvas><div class="walkMapFoot"><span><i></i>Nhân viên</span><span id="walkMapPosition"></span></div></div>';
 container.append(card);const canvas=card.querySelector('canvas'),ctx=canvas.getContext('2d'),base=document.createElement('canvas');base.width=232;base.height=172;const bg=base.getContext('2d');let floor=null,map=null,collapsed=false,enabled=true,marker=null;
 const drawRect=(c,r,color)=>{const a=map.project({x:r.minX,z:r.minZ}),b=map.project({x:r.maxX,z:r.maxZ});c.fillStyle=color;c.fillRect(a.x,a.y,Math.max(.6,b.x-a.x),Math.max(.6,b.y-a.y));};
 function setFloor(f){floor=f;map=fit(f.surfaces,232,172);bg.clearRect(0,0,232,172);bg.fillStyle='#0b2335';bg.fillRect(0,0,232,172);for(const s of f.surfaces)drawRect(bg,s,'#6b859055');for(const o of f.obstacles)drawRect(bg,o,/Tường|Vách|Cột|glass/i.test(o.name||'')?'#d6e4e6a8':'#8ba2a348');card.querySelector('#walkMapFloor').textContent=LEVELS[f.level].name;}
 function draw({active,level,position,heading=0,lookYaw=0,route=[],leg=0,visited=new Set()}){
  card.hidden=!active||!enabled;if(!active||!floor||floor.level!==level||!position||collapsed)return;ctx.clearRect(0,0,232,172);ctx.drawImage(base,0,0);
  for(const z of floor.zones)if(z.rect&&z.stops.length&&z.stops.every(s=>visited.has(s.id)))drawRect(ctx,z.rect,'#71e1b525');
  const p=map.project(position);marker={x:p.x,y:p.y,world:{x:position.x,z:position.z},level};
  ctx.beginPath();ctx.moveTo(p.x,p.y);for(const q of route.slice(leg)){const c=map.project(q);ctx.lineTo(c.x,c.y);}ctx.setLineDash([3,3]);ctx.strokeStyle='#8ef0cd';ctx.lineWidth=1.4;ctx.stroke();ctx.setLineDash([]);
  const angle=heading+lookYaw;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.arc(p.x,p.y,23,Math.PI/2-angle-.43,Math.PI/2-angle+.43);ctx.closePath();ctx.fillStyle='#83c8f04d';ctx.fill();
  ctx.beginPath();ctx.arc(p.x,p.y,7,0,Math.PI*2);ctx.fillStyle='#f7c46c40';ctx.fill();ctx.beginPath();ctx.arc(p.x,p.y,3.6,0,Math.PI*2);ctx.fillStyle='#ffbd65';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#ffffff';ctx.stroke();
  ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+Math.sin(heading)*10,p.y+Math.cos(heading)*10);ctx.strokeStyle='#fff7d3';ctx.stroke();
  ctx.font='9px Arial';ctx.fillStyle='#a2bdca';ctx.fillText('A',6,11);ctx.fillText('C',6,166);
  canvas.setAttribute('aria-label',LEVELS[level].name+' · Nhân viên X '+position.x.toFixed(1)+' m, Y '+position.z.toFixed(1)+' m');card.querySelector('#walkMapPosition').textContent=position.x.toFixed(1)+' / '+position.z.toFixed(1)+' m';
 }
 card.querySelector('#walkMapToggle').onclick=()=>{collapsed=!collapsed;card.querySelector('#walkMapBody').hidden=collapsed;card.querySelector('#walkMapToggle').textContent=collapsed?'Mở bản đồ':'Thu gọn';card.querySelector('#walkMapToggle').setAttribute('aria-expanded',String(!collapsed));};
 return {setFloor,draw,hide:()=>card.hidden=true,setEnabled:on=>{enabled=!!on;if(!enabled)card.hidden=true;},get marker(){return marker;},get enabled(){return enabled;},element:card};
}
window.AVCWalkMiniMap={create,fit};
})();
