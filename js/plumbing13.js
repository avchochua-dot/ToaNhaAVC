/* V13 · connected port models and tangent elbows. Units: metres.
   Source centrelines / inverts remain separate from the rounded display geometry.
   Local equipment ports are illustrative until manufacturer models are specified. */
'use strict';
const PLUMBING13={version:'V13',connections:[],ports:[],elbows:[],pending:[],audit:[],sourcePages:['W16','W17','W18','W19','W25','W26','W32','W38','W39','W40','W41','W42','W43','W44','W47','W48','W49','W50']};
const wp13V=p=>new THREE.Vector3(...p),wp13P=v=>v.toArray(),wp13Dist=(a,b)=>wp13V(a).distanceTo(wp13V(b));
function wp13Clear(g){for(const o of [...g.children]){g.remove(o);o.traverse(m=>{if(m.isMesh){if(m.geometry!==unitBox)m.geometry.dispose();if(Array.isArray(m.material))m.material.forEach(x=>x.dispose());else m.material?.dispose();}});}}
let wp13Env;
function wp13Steel(){
 if(!wp13Env){const faces=[];for(let i=0;i<6;i++){const cv=document.createElement('canvas');cv.width=cv.height=64;const cx=cv.getContext('2d'),gr=cx.createLinearGradient(0,0,64,64);gr.addColorStop(0,'#ecf3f5');gr.addColorStop(.3,'#7f939e');gr.addColorStop(.48,'#ffffff');gr.addColorStop(.58,'#b4c3cb');gr.addColorStop(1,'#e4ecef');cx.fillStyle=gr;cx.fillRect(0,0,64,64);faces.push(cv);}wp13Env=new THREE.CubeTexture(faces);wp13Env.colorSpace=THREE.SRGBColorSpace;wp13Env.needsUpdate=true;}
 return new THREE.MeshStandardMaterial({color:0xe7ebed,metalness:.82,roughness:.25,envMap:wp13Env,envMapIntensity:.9,emissive:0x7d8b93,emissiveIntensity:.12,side:THREE.DoubleSide,clippingPlanes:[cutPlane]});
}
function wp13Mesh(g,geometry,pos,color=0xe7eeee,steel=false){const m=new THREE.Mesh(geometry,steel?wp13Steel():mepMat(color));m.position.set(...pos);g.add(m);return m;}
function wp13Rod(g,a,b,d,color=0xbfcdd2,steel=false){const v=wp13V(b).sub(wp13V(a)),len=v.length();if(len<1e-8)return;const m=wp13Mesh(g,new THREE.CylinderGeometry(d/2,d/2,len,16),wp13V(a).lerp(wp13V(b),.5).toArray(),color,steel);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return m;}
function wp13Ring(g,p,axis,r,t=.012,steel=true,color=0xc5d3d7){const m=wp13Mesh(g,new THREE.TorusGeometry(r,t,6,28),p,color,steel);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),wp13V(axis).normalize());return m;}
function wp13Ellipsoid(g,p,s,color=0xf0f3f1,steel=false){const m=wp13Mesh(g,new THREE.SphereGeometry(1,24,12),p,color,steel);m.scale.set(...s);return m;}
function wp13Port(r,key,p,axis,d,kind){r.ports=r.ports||{};r.ports[key]={point:p,axis,diameter:d,kind,illustrative:true};PLUMBING13.ports.push({equipment:r.id,key,point:p,kind});wp13Rod(r.group,p,wp13V(p).addScaledVector(wp13V(axis),-.12).toArray(),d,0xc8d4d9,true);wp13Ring(r.group,p,axis,d*.62,.007);return p;}
function wp13Tag(r){r.detailVersion='V13';r.geometrySource='Vị trí / thông số theo bản vẽ; thân, đầu nối và kích thước phụ kiện biểu diễn quy ước';r.group.traverse(m=>{if(m.isMesh)m.userData.mepId=r.id;});}
function wp13Device(r){
 const g=r.group,[x,y,z]=r.pos;wp13Clear(g);r.ports={};
 if(r.shape==='horizontalTank12'){
  const m=wp13Rod(g,[x-1.62,y+1.19,z],[x+1.62,y+1.19,z],1.8,0xe7ebed,true);
  for(const side of [-1,1])wp13Ellipsoid(g,[x+side*1.62,y+1.19,z],[.28,.9,.9],0xe7ebed,true);
  for(let k=-6;k<=6;k++)wp13Ring(g,[x+k*.235,y+1.19,z],[1,0,0],.905,.012);
  for(const dx of [-1.15,1.15]){mepBox(g,x+dx,y+.15,z,.22,.3,1.5,0x6f858e);wp13Rod(g,[x+dx,y+.28,z-.65],[x+dx,y+.46,z-.65],.08,0xc3d0d4,true);wp13Rod(g,[x+dx,y+.28,z+.65],[x+dx,y+.46,z+.65],.08,0xc3d0d4,true);}
  wp13Rod(g,[x,y+2.04,z],[x,y+2.16,z],.43,0xe7ebed,true);wp13Ring(g,[x,y+2.16,z],[0,1,0],.24,.018);
  wp13Port(r,'in',[x-1.93,y+1.45,z],[-1,0,0],.075,'CP');wp13Port(r,'out',[x+1.93,y+.73,z],[1,0,0],.05,'CW');
  wp13Port(r,'overflow',[x+1.93,y+1.65,z],[1,0,0],.06,'overflow');wp13Port(r,'drain',[x,y+.25,z],[0,-1,0],.05,'drain');
  r.material='Inox sáng · vật liệu biểu diễn';r.spec+=' V13: vỏ inox sáng, hai đáy chỏm, gân thân, nắp thăm, chân đỡ và 4 đầu nối.';
 }else if(r.shape==='verticalPump12'){
  mepBox(g,x,y+.1,z,.65,.2,.55,0x74888f);wp13Rod(g,[x,y+.23,z],[x,y+1.02,z],.28,0xdce3e6,true);
  for(let k=0;k<6;k++)wp13Ring(g,[x,y+.35+k*.1,z],[0,1,0],.145,.01);
  for(const dx of [-.12,.12])wp13Rod(g,[x+dx,y+.27,z-.12],[x+dx,y+1.02,z-.12],.016,0xcad5da,true);
  wp13Rod(g,[x,y+1.02,z],[x,y+1.44,z],.38,0x233d4b);mepBox(g,x+.22,y+1.2,z,.13,.18,.2,0x2f5163);
  for(let k=0;k<10;k++)wp13Ring(g,[x,y+1.05+k*.033,z],[0,1,0],.193,.005,false,0x63838f);
  const domestic=r.id.startsWith('W-PUMP-');wp13Port(r,'in',[x+.31,y+.32,z],[1,0,0],domestic?.114:.05,'suction');wp13Port(r,'out',[x-.31,y+.32,z],[-1,0,0],domestic?.075:.05,'discharge');
  wp13Rod(g,[x-.31,y+.32,z],[x+.31,y+.32,z],domestic?.114:.05,0xbfcdd3,true);
 }else if(r.shape==='submersible12'){
  wp13Rod(g,[x,y+.12,z],[x,y+.55,z],.28,0x467588);wp13Ellipsoid(g,[x,y+.35,z],[.19,.19,.19],0x608c9c);wp13Ring(g,[x,y+.61,z],[0,1,0],.105,.016);
  for(const dx of [-.13,.13])mepBox(g,x+dx,y+.05,z,.065,.1,.3,0x345460);
  wp13Port(r,'out',[x+.24,y+.23,z],[1,0,0],.05,'discharge');
  wp13Rod(g,[x-.17,y+.1,z-.16],[x-.17,y+.9,z-.16],.018,0xc7d3d6,true);wp13Rod(g,[x-.1,y+.55,z],[x-.1,y+.82,z],.008,0x384b55);
 }else if(r.shape==='basinSymbol'||r.shape==='sink13'){
  const sink=r.shape==='sink13',w=sink?.7:.55,depth=sink?.5:.42;
  mepBox(g,x,y+.76,z,w,.07,depth,0xdce6e5);mepBox(g,x,y+.8,z,w*.74,.025,depth*.6,0xa6bec4);
  for(const dx of [-w/2+.025,w/2-.025])mepBox(g,x+dx,y+.83,z,.045,.09,depth,0xf0f4f2);
  for(const dz of [-depth/2+.025,depth/2-.025])mepBox(g,x,y+.83,z+dz,w,.09,.045,0xf0f4f2);
  if(sink)g.children.forEach(m=>{if(m.isMesh)m.material=wp13Steel();});
  wp13Rod(g,[x,y+.76,z-.14],[x,y+.98,z-.14],.027,0xdce7e8,true);wp13Rod(g,[x,y+.98,z-.14],[x,y+.98,z+.01],.027,0xdce7e8,true);wp13Rod(g,[x,y+.98,z+.01],[x,y+.94,z+.01],.027,0xdce7e8,true);
  wp13Rod(g,[x,y+.77,z],[x,y+.6,z],.042,0xc4d2d6,true);wp13Rod(g,[x,y+.6,z],[x+.12,y+.6,z],.042,0xc4d2d6,true);wp13Rod(g,[x+.12,y+.6,z],[x+.12,y+.47,z],.042,0xc4d2d6,true);
  wp13Port(r,'cold',[x-.08,y+.6,z-.14],[0,-1,0],.02,'CW');wp13Port(r,'waste',[x+.12,y+.47,z],[0,-1,0],.042,'WP');
  wp13Rod(g,[x-.08,y+.6,z-.14],[x-.08,y+.76,z-.14],.02,0xc6d4d8,true);wp13Rod(g,[x-.08,y+.76,z-.14],[x,y+.76,z-.14],.02,0xc6d4d8,true);
  if(r.id.startsWith('W-PRIVATE-LA-')){wp13Port(r,'hot',[x+.08,y+.6,z-.14],[0,-1,0],.02,'HW');wp13Rod(g,[x+.08,y+.6,z-.14],[x+.08,y+.76,z-.14],.02,0xc6d4d8,true);wp13Rod(g,[x+.08,y+.76,z-.14],[x,y+.76,z-.14],.02,0xc6d4d8,true);}
 }else if(r.shape==='toiletSymbol'){
  wp13Ellipsoid(g,[x,y+.2,z+.04],[.16,.2,.22]);wp13Ellipsoid(g,[x,y+.39,z+.08],[.23,.14,.31]);
  const rim=wp13Ring(g,[x,y+.44,z+.08],[0,1,0],.21,.034,false,0xf5f7f3);rim.scale.y=1.25;
  mepBox(g,x,y+.5,z-.21,.4,.54,.17,0xeaf0ed);mepBox(g,x,y+.78,z-.21,.42,.025,.19,0xf2f5f1);wp13Rod(g,[x,y+.798,z-.21],[x,y+.809,z-.21],.045,0xc6d5d9,true);
  wp13Port(r,'cold',[x-.23,y+.2,z-.21],[-1,0,0],.02,'CW');wp13Port(r,'waste',[x,y+.06,z+.04],[0,-1,0],.11,'SP');
 }else if(r.shape==='urinal12'){
  wp13Ellipsoid(g,[x,y+.77,z],[.19,.32,.16]);mepBox(g,x,y+.8,z-.12,.34,.62,.08,0xf0f4f1);wp13Ellipsoid(g,[x,y+.79,z+.09],[.12,.22,.04],0xacc2c4);
  wp13Port(r,'cold',[x,y+1.2,z],[0,1,0],.02,'CW');wp13Rod(g,[x,y+1.2,z],[x,y+1.03,z],.025,0xc8d5d8,true);wp13Port(r,'waste',[x,y+.475,z],[0,-1,0],.042,'SP');
 }else if(r.shape==='heaterSymbol'){
  mepBox(g,x,y,z,.45,.34,.28,0xe4edec);mepBox(g,x,y-.08,z+.15,.17,.07,.025,0x365b68);wp13Rod(g,[x+.13,y-.09,z+.15],[x+.13,y-.09,z+.18],.04,0xe1ae6d);
  wp13Port(r,'cold',[x-.12,y-.23,z],[0,-1,0],.02,'CW');wp13Port(r,'hot',[x+.12,y-.23,z],[0,-1,0],.02,'HW');
 }else if(r.shape==='shower12'){
  wp13Rod(g,[x-.09,y+.9,z],[x+.09,y+.9,z],.04,0xc5d3d8,true);wp13Rod(g,[x,y+.9,z],[x,y+2.05,z],.021,0xc5d3d8,true);wp13Rod(g,[x,y+2.05,z],[x,y+2.05,z+.2],.021,0xc5d3d8,true);wp13Rod(g,[x,y+2.035,z+.2],[x,y+2.06,z+.2],.15,0xc5d3d8,true);
  wp13Port(r,'cold',[x-.1,y+.9,z],[-1,0,0],.02,'CW');if(r.hot)wp13Port(r,'hot',[x+.1,y+.9,z],[1,0,0],.02,'HW');
 }else if(r.shape==='tap13'){
  wp13Rod(g,[x-.08,y,z],[x+.08,y,z],.032,0xcbd7da,true);wp13Rod(g,[x+.08,y,z],[x+.08,y-.07,z],.025,0xcbd7da,true);wp13Rod(g,[x,y,z],[x,y+.08,z],.015,0xcbd7da,true);wp13Rod(g,[x-.05,y+.08,z],[x+.05,y+.08,z],.018,0xcbd7da,true);wp13Port(r,'cold',[x-.08,y,z],[-1,0,0],.02,'CW');r.terminal='tap-spout';
 }else if(r.shape==='pressureSymbol'){
  wp13Ellipsoid(g,[x,y+.53,z],[.24,.44,.24],0xe2e9eb,true);for(const dx of [-.15,.15])mepBox(g,x+dx,y+.07,z,.05,.14,.34,0x6d838d);wp13Port(r,'in',[x,y+.05,z],[0,-1,0],.025,'CWP');
 }else if(r.shape==='valveSymbol'){
  const prv=r.id.startsWith('W-PRV-'),d=prv?.05:.025;wp13Rod(g,[x,y-.08,z],[x,y+.08,z],d*1.5,0xc5ab70);wp13Ring(g,[x,y-.07,z],[0,1,0],d,.008);wp13Ring(g,[x,y+.07,z],[0,1,0],d,.008);wp13Rod(g,[x,y,z],[x+.13,y,z],.018,0xd2dadd,true);wp13Ring(g,[x+.13,y,z],[1,0,0],.055,.009,false,0xe4b96b);
  if(prv){wp13Rod(g,[x,y,z],[x,y,z+.14],.02,0xd5dedf,true);wp13Rod(g,[x,y,z+.14],[x,y,z+.17],.12,0xe4eeee);}
 }else if(r.shape==='drainHead12'){
  const roof=r.id.startsWith('D-HEAD-');wp13Rod(g,[x,y-.06,z],[x,y+.01,z],roof?.11:.09,0xcbd8db,true);
  for(let k=-2;k<=2;k++)mepBox(g,x+k*.027,y+.025,z,.012,.015,.14,0xdde5e6);
  if(roof){for(let k=0;k<8;k++){const a=k*Math.PI/4;wp13Rod(g,[x+Math.cos(a)*.1,y+.02,z+Math.sin(a)*.1],[x+Math.cos(a)*.035,y+.17,z+Math.sin(a)*.035],.008,0xb4c8cf,true);}}
  wp13Port(r,'waste',[x,y-.06,z],[0,-1,0],roof?.09:.06,roof?'RP':'WP');
 }else if(r.shape==='blower12'){
  mepBox(g,x,y+.1,z,.9,.2,.58,0x6c858e);wp13Rod(g,[x-.3,y+.42,z],[x+.3,y+.42,z],.37,0x8fa8b2,true);wp13Rod(g,[x-.27,y+.43,z+.24],[x+.1,y+.43,z+.24],.25,0x325161);
  wp13Rod(g,[x+.2,y+.5,z],[x+.2,y+1.1,z],.16,0xc1d0d5,true);wp13Port(r,'out',[x-.48,y+.42,z],[-1,0,0],.05,'air');
 }else return;
 wp13Tag(r);
}
function wp13Near(r,p,plan=false){let best={distance:Infinity};for(let i=1;i<r.points.length;i++){const a=wp13V(r.points[i-1]),b=wp13V(r.points[i]),v=b.clone().sub(a),w=wp13V(p).sub(a);const len2=plan?v.x*v.x+v.z*v.z:v.lengthSq();if(len2<1e-12)continue;const t=Math.max(0,Math.min(1,(plan?w.x*v.x+w.z*v.z:w.dot(v))/len2)),q=a.clone().addScaledVector(v,t),d=plan?Math.hypot(q.x-p[0],q.z-p[2]):q.distanceTo(wp13V(p));if(d<best.distance)best={point:q.toArray(),distance:d,segment:i-1,t};}return best;}
function wp13Link(id,layer,level,diameter,points,refs,from,to,extra={}){
 const r=wpRoute12({id,name:extra.name||'Đấu nối '+id,layer,level,diameter,points,refs,connection13:true,from,to,clashEligible:extra.clashEligible!==false,drainage:layer.startsWith('drain'),status:'Đã nối hình học · điểm đấu quy ước',note:'Tuyến bổ sung theo vùng bản vẽ để liên tục với đầu nối thiết bị. Thân / bán kính phụ kiện và định vị ngang còn biểu diễn; không phải kích thước sản phẩm.',...extra});
 if(from)PLUMBING13.connections.push({route:id,end:0,target:from});if(to)PLUMBING13.connections.push({route:id,end:-1,target:to});return r;
}
function wp13At(id,port){return {id,port};}
function wp13MoveRoute(r,points){r.points=points.map(p=>p.slice());r.pos=r.points[0].slice();if(r.invertPoints)r.invertPoints=r.points.map(p=>[p[0],p[1]-r.diameterOuter/2,p[2]]);}
class WP13Arc extends THREE.Curve{constructor(center,radial,normal,angle){super();this.center=center;this.radial=radial;this.normal=normal;this.angle=angle;}getPoint(t,target=new THREE.Vector3()){return target.copy(this.radial).applyAxisAngle(this.normal,this.angle*t).add(this.center);}}
function wp13Render(r,group=r.group,radiusOverride=null,metadata=true){
 const pts=r.points.map(wp13V).filter((p,i,a)=>!i||p.distanceTo(a[i-1])>1e-7),D=radiusOverride?radiusOverride*2:r.diameterOuter,col=MEP_LAYERS[r.layer][1],parts=[];let cursor=pts[0];
 const line=(a,b)=>{if(a.distanceTo(b)<1e-7)return;const m=wp13Rod(group,a.toArray(),b.toArray(),D,col);m.userData.mepId=r.id;parts.push({kind:'line',a:a.toArray(),b:b.toArray()});};
 for(let i=1;i<pts.length-1;i++){
  const p=pts[i],u=p.clone().sub(pts[i-1]).normalize(),v=pts[i+1].clone().sub(p).normalize(),angle=Math.acos(THREE.MathUtils.clamp(u.dot(v),-1,1));
  if(angle<.01||angle>Math.PI-.01||r.junctionVertices13?.includes(i)){line(cursor,p);cursor=p;continue;}
  const trim=Math.min(r.diameterOuter*1.8*Math.tan(angle/2),p.distanceTo(pts[i-1])*.4,p.distanceTo(pts[i+1])*.4),R=trim/Math.tan(angle/2),a=p.clone().addScaledVector(u,-trim),b=p.clone().addScaledVector(v,trim),normal=u.clone().cross(v).normalize(),radial=u.clone().cross(normal).multiplyScalar(R),center=a.clone().sub(radial),curve=new WP13Arc(center,radial,normal,angle);
  line(cursor,a);const m=wp13Mesh(group,new THREE.TubeGeometry(curve,12,D/2,12,false),[0,0,0],col);m.userData.mepId=r.id;m.userData.elbow13=true;
  parts.push({kind:'arc',a:a.toArray(),b:b.toArray(),center:center.toArray(),normal:normal.toArray(),radial:radial.toArray(),angle,radius:R});
  if(metadata)PLUMBING13.elbows.push({route:r.id,vertex:i,angleDegrees:angle*180/Math.PI,radius:R});cursor=b;
 }
 line(cursor,pts[pts.length-1]);if(metadata){r.renderParts13=parts;r.elbowConvention=r.drainage?'Co chuyển hướng bo; đấu nhánh thoát xem chạc Y / 2 co 45° W44':'Co 90° bo tiếp tuyến; bán kính biểu diễn';}return parts;
}
function wp13Orth(a,b,order=[0,2,1]){const p=a.slice(),out=[p.slice()];for(const k of order)if(Math.abs(p[k]-b[k])>1e-8){p[k]=b[k];out.push(p.slice());}return out;}
function wp13Cold(r,main,id,wallPoint=null){
 const p=r.ports.cold.point,q=wp13Near(main,p,true).point,wall=wallPoint||[p[0],p[1]-.08,p[2]-.09];
 const pts=[...wp13Orth(q,[wall[0],q[1],wall[2]]),[...wall],...wp13Orth(wall,p).slice(1)];
 if(MEP.byId.has(id))wpRemove12(id);
 const rr=wp13Link(id,'waterCW',r.level,.02,pts,[...r.refs,'W25'],wp13At(main.id),wp13At(r.id,'cold'),{upstream:main.id,clashEligible:main.clashEligible!==false,name:'CW · van góc / đầu nối '+r.name});
 const valve=wp13Ellipsoid(rr.group,wall,[.034,.034,.034],0xc3d0d4,true);valve.userData.mepId=rr.id;
 return rr;
}
function wp13Waste(r,main,id,d=.06,slope=.01){
 const p=r.ports.waste.point,q=wp13Near(main,p,true).point,xy=[[p[0],p[2]]];
 // A 45-degree entry into the final horizontal run is preferable for gravity drainage.
 const q0=main.points[Math.min(main.points.length-2,wp13Near(main,p,true).segment)],q1=main.points[wp13Near(main,p,true).segment+1],dx=q1[0]-q0[0],dz=q1[2]-q0[2];
 const lead=Math.min(.18,Math.hypot(q[0]-p[0],q[2]-p[2])*.25),len=Math.hypot(dx,dz)||1;
 const side=dx?Math.sign(p[2]-q[2]):Math.sign(p[0]-q[0]),before=[q[0]-dx/len*lead+(dz?side*lead:0),q[2]-dz/len*lead+(dx?side*lead:0)];
 if(Math.abs(before[0]-p[0])>1e-7)xy.push([before[0],p[2]]);if(Math.abs(before[1]-p[2])>1e-7)xy.push(before);xy.push([q[0],q[2]]);
 const inv=[...xy].map(v=>[v[0],0,v[1]]);inv[inv.length-1][1]=q[1]-d/2;
 for(let i=inv.length-2;i>=0;i--)inv[i][1]=inv[i+1][1]+Math.hypot(inv[i][0]-inv[i+1][0],inv[i][2]-inv[i+1][2])*slope;
 const first=[p[0],p[1]-d/2,p[2]];if(first[1]<inv[0][1])throw Error('Drain connector rises above fixture '+id);inv.unshift(first);
 const rr=wpRoute12({id,name:'Thoát từ đầu nối · '+r.name,layer:main.layer,level:r.level,diameter:d,invertPoints:inv,drainage:true,connection13:true,from:wp13At(r.id,'waste'),to:wp13At(main.id),downstream:main.id,refs:[...r.refs,'W44'],clashEligible:main.clashEligible!==false,status:'Đã nối đầu xả / xi phông với nhánh dưới sàn',note:'Cốt cuối khớp tim nhánh; phần ngang có độ dốc '+slope*100+'%. Thân / đầu chờ thiết bị quy ước. Đấu nhánh kiểm tra chạc Y45 theo W44, không suy ra co vuông gấp thủy lực.'});
 PLUMBING13.connections.push({route:id,end:0,target:wp13At(r.id,'waste')},{route:id,end:-1,target:wp13At(main.id)});return rr;
}
function wp13Accessory(id,name,route,point,type='gate',D=null){
 const diameter=D||route.diameterOuter,r=mepRecord({id,name,water:true,layer:route.layer,shape:'fitting13',level:route.level,pos:point.slice(),refs:route.refs,upstream:route.id,clashEligible:false,schematic:true,status:'Chi tiết phụ kiện biểu diễn',note:'Hình bao phụ kiện / kích thước chế tạo chưa có model sản phẩm; van không có lệnh điều khiển thật.'}),g=r.group;
 const n=wp13Near(route,point).segment,a=route.points[n],b=route.points[n+1],axis=wp13V(b).sub(wp13V(a)).normalize(),u=wp13V(point),body=diameter*1.6;
 wp13Rod(g,u.clone().addScaledVector(axis,-body).toArray(),u.clone().addScaledVector(axis,body).toArray(),diameter*1.35,0xa8bcc4,true);
 for(const t of [-body,body])wp13Ring(g,u.clone().addScaledVector(axis,t).toArray(),axis.toArray(),diameter*.9,.01);
 if(type==='gate'){wp13Rod(g,point,[point[0],point[1]+.2,point[2]],.025,0xd0dadc,true);wp13Ring(g,[point[0],point[1]+.2,point[2]],[0,1,0],.085,.012,false,0xe2bb6b);}
 else if(type==='strainer')wp13Rod(g,point,[point[0]+.15,point[1]-.18,point[2]],diameter*.75,0xb4c5cc,true);
 else if(type==='gauge'){wp13Rod(g,point,[point[0],point[1]+.16,point[2]],.018,0xcbd7da,true);const dial=wp13Rod(g,[point[0],point[1]+.2,point[2]],[point[0],point[1]+.2,point[2]+.025],.12,0xe5eeee);wp13Rod(g,[point[0],point[1]+.2,point[2]+.015],[point[0]+.025,point[1]+.23,point[2]+.015],.008,0x263e4c);}
 else if(type==='flex')for(let k=-2;k<=2;k++)wp13Ring(g,u.clone().addScaledVector(axis,k*diameter*.28).toArray(),axis.toArray(),diameter*.78,.009,false,0x354955);
 else if(type==='foot')for(let k=0;k<6;k++)wp13Ring(g,[point[0],point[1]-.05-k*.018,point[2]],[0,1,0],diameter*.7,.007,false,0x899fa9);
 wp13Tag(r);return r;
}
function buildPlumbing13(){
 WATER_DATA.version='V13';PLUMBING12.version='V13';
 // T1 is not the typical WC: W10/W32 show one toilet and one basin in the female room.
 for(const id of ['W-WC-1-B-1','W-LA-1-B-1'])wpRemove12(id);
 for(const r of MEP.records.filter(r=>/^W-DROP-|^D-LOCAL-/.test(r.id)))wpRemove12(r.id);
 PLUMBING13.pending.push({id:'W-WC-1-B-0',reason:'WC nữ T1 theo W10/W32 có 1 xí, 1 lavabo. Sau sửa còn 54 xí / 54 lavabo trong mô hình; W45 ghi 55 xí, cần đối chiếu vị trí chiếc còn lại. Không thêm thiết bị chỉ để đủ số.',refs:['W10','W32','W45']});
 // Detailed bodies share the very same port coordinates used by connector routes.
 for(const r of MEP.records.filter(r=>r.water&&!['route','waterCell','pending12','treatment12','sump12','channel12','manhole12'].includes(r.shape)))wp13Device(r);
 // Core WC: connect every inherited drop to the main and the fixture, then add actual wastes.
 for(let lv=1;lv<=12;lv++){
  const y=LEVELS[lv].z;
  for(const side of ['A','B']){
   const main=MEP.byId.get('W-BR-'+lv+'-'+side),supply=MEP.byId.get(main.upstream);
   if(supply){main.sourcePoints12=main.points.map(p=>p.slice());const q=wp13Near(supply,main.points[0]).point;if(side==='A')wp13MoveRoute(main,[q,[q[0],q[1],main.points[1][2]],...main.points.slice(2)]);else wp13MoveRoute(main,[q,...main.points.slice(1)]);if(wp13Dist(q,main.points[0])>1e-7){const rr=wp13Link('W13-TEE-'+lv+'-'+side,main.layer,lv,.025,wp13Orth(q,main.points[0]),main.refs,wp13At(supply.id),wp13At(main.id),{upstream:supply.id,clashEligible:false});main.upstream=rr.id;}}
   const fixtures=[...MEP.records.filter(r=>r.id.startsWith('W-WC-'+lv+'-'+side+'-')),...MEP.records.filter(r=>r.id.startsWith('W-LA-'+lv+'-'+side+'-'))];if(side==='A')fixtures.push(...MEP.records.filter(r=>r.id.startsWith('W-UR-'+lv+'-')));
   fixtures.forEach((r,k)=>{
    const wall=[r.pos[0],y+(r.shape==='toiletSymbol'?.2:r.shape==='urinal12'?1.2:.6),r.pos[2]];
    wp13Cold(r,main,'W-DROP-'+lv+'-'+side+'-'+(k+1),wall);r.status='V13 · thân chi tiết / đã nối ống';r.note='Thân và đầu nối thiết bị biểu diễn theo vùng chi tiết W17 / W39; kích thước sản phẩm cần xác nhận.';
    const waste=MEP.byId.get('D-BR-'+lv+'-'+(r.shape==='basinSymbol'?'WP':'SP')+'-'+side);wp13Waste(r,waste,'D13-FIX-'+r.id,r.shape==='toiletSymbol'?.11:.06,r.shape==='basinSymbol'?.01:.02);
   });
   const trap=MEP.byId.get('D-TRAP-'+lv+'-'+side);trap.pos=[side==='A'?.35:8.6,y,side==='A'?17.85:18.15];wp13Device(trap);wp13Waste(trap,MEP.byId.get('D-BR-'+lv+'-WP-'+side),'D13-FIX-'+trap.id,.06,.01);
   const more=side==='A'?[[1.5,17.85],[2.55,18.9]]:lv===1?[]:[[9.65,18.15],[10.45,18.65]];
   more.forEach(([x,z],i)=>{const r=wpSymbol12({id:'D13-FLOOR-TRAP-'+lv+'-'+side+'-'+i,name:'Phễu sàn WC '+side+' · '+LEVELS[lv].name+' / '+(i+2),layer:'waterFixtures',shape:'drainHead12',level:lv,pos:[x,y,z],refs:[PLUMBING12.drainRefs[lv],'W39','W44'],spec:'Vị trí theo vùng phễu trên chi tiết; không phải mã thiết bị hoàn công.'});wp13Device(r);wp13Waste(r,MEP.byId.get('D-BR-'+lv+'-WP-'+side),'D13-FIX-'+r.id,.06,.01);});
   const end=main.points[main.points.length-1],tap=wpSymbol12({id:'W13-TAP-'+lv+'-'+side,name:'Vòi nước vệ sinh WC '+side+' · '+LEVELS[lv].name,layer:'waterFixtures',shape:'tap13',level:lv,pos:[end[0],y+.5,end[2]],refs:[WATER_DATA.floorRefs[lv],'W17','W25'],spec:'Vòi rửa / vệ sinh; chân chờ biểu diễn +500 mm, đối chiếu chi tiết từng WC.'});wp13Device(tap);wp13Link('W13-TAP-LINK-'+lv+'-'+side,'waterCW',lv,.02,wp13Orth(end,tap.ports.cold.point,[1,0,2]),tap.refs,wp13At(main.id),wp13At(tap.id,'cold'),{upstream:main.id,clashEligible:lv!==1});
  }
  if(lv>=2){const sh=wpSymbol12({id:'W13-SHOWER-'+lv,name:'Sen WC nữ · '+LEVELS[lv].name,layer:'waterFixtures',shape:'shower12',level:lv,pos:[10.45,y,19.1],refs:['W17','W39','W45'],spec:'Sen lạnh khu WC điển hình; đầu chờ / thân quy ước.'});wp13Device(sh);wp13Cold(sh,MEP.byId.get('W-BR-'+lv+'-B'),'W13-SHOWER-CW-'+lv);}
 }
 // Private WCs have separate cold/hot services; seven heaters stay local.
 for(const heater of MEP.records.filter(r=>/^W-HEATER-(10|11)-/.test(r.id))){
  const key=heater.id.slice('W-HEATER-'.length),main=MEP.byId.get('W-PRIVATE-CW-'+key),wc=MEP.byId.get('W-PRIVATE-WC-'+key),la=MEP.byId.get('W-PRIVATE-LA-'+key);
  wp13Cold(wc,main,'W13-WC-CW-'+key);wp13Cold(la,main,'W13-LA-CW-'+key);wp13Cold(heater,main,'W13-HEATER-IN-'+key);
  const hw=MEP.byId.get('W-HW-'+key),p=heater.ports.hot.point,q=la.ports.hot.point;wp13MoveRoute(hw,[p,...wp13Orth(p,[p[0],heater.pos[1]-.35,p[2]]).slice(1),...wp13Orth([p[0],heater.pos[1]-.35,p[2]],q,[2,0,1]).slice(1)]);
  hw.from=wp13At(heater.id,'hot');hw.to=wp13At(la.id,'hot');PLUMBING13.connections.push({route:hw.id,end:0,target:hw.from},{route:hw.id,end:-1,target:hw.to});
  wp13Waste(wc,MEP.byId.get('D-PRIVATE-SP-'+key),'D13-PRIVATE-WC-'+key,.11,.02);const wp=MEP.byId.get('D-PRIVATE-WP-'+key);wp.points[wp.points.length-1][0]-=.01;wp.invertPoints[wp.invertPoints.length-1][0]-=.01;wp13Waste(la,wp,'D13-PRIVATE-LA-'+key,.06,.01);
  const sh=wpSymbol12({id:'W13-PRIVATE-SHOWER-'+key,name:'Sen nóng lạnh · WC riêng '+key,layer:'waterFixtures',shape:'shower12',hot:true,level:heater.level,pos:[wc.pos[0]+.95,wc.pos[1],wc.pos[2]-.05],refs:[...heater.refs,'W40','W41'],spec:'Bộ sen nóng lạnh nối bình 20 L cục bộ.'});wp13Device(sh);wp13Cold(sh,main,'W13-PRIVATE-SH-CW-'+key);
  const hp=sh.ports.hot.point,hq=wp13Near(hw,hp).point;wp13Link('W13-PRIVATE-SH-HW-'+key,'waterHW',heater.level,.02,wp13Orth(hq,hp),heater.refs,wp13At(hw.id),wp13At(sh.id,'hot'),{upstream:hw.id,clashEligible:false});
  const trap=wpSymbol12({id:'D13-PRIVATE-TRAP-'+key,name:'Phễu sàn · WC riêng '+key,layer:'waterFixtures',shape:'drainHead12',level:heater.level,pos:[sh.pos[0],sh.pos[1],sh.pos[2]+.25],refs:[heater.level===10?'W40':'W41','W44'],downstream:wp.id});wp13Device(trap);wp13Waste(trap,wp,'D13-PRIVATE-TRAP-LINK-'+key,.06,.01);
  const wcTrap=wpSymbol12({id:'D13-PRIVATE-WC-TRAP-'+key,name:'Phễu vùng xí · WC riêng '+key,layer:'waterFixtures',shape:'drainHead12',level:heater.level,pos:[wc.pos[0]-.25,wc.pos[1],wc.pos[2]+.25],refs:[heater.level===10?'W40':'W41','W44'],downstream:wp.id});wp13Device(wcTrap);wp13Waste(wcTrap,wp,'D13-PRIVATE-WC-TRAP-LINK-'+key,.06,.01);
 }
 // Sinks are added only for explicit source service branches (no extra kitchen invented at T6).
 for(const main of MEP.records.filter(r=>/^W-SERVICE-\d+$/.test(r.id))){
  const lv=main.level,p=main.points[main.points.length-1],r=wpEquipment({id:'W13-SINK-'+lv,name:'Chậu rửa phòng phục vụ · '+LEVELS[lv].name,layer:'waterFixtures',shape:'sink13',level:lv,pos:[p[0],LEVELS[lv].z,p[2]],refs:main.refs,spec:'Chậu rửa inox; vùng nhánh đọc rõ, chưa có mã sản phẩm.'});wp13Device(r);wp13Cold(r,main,'W13-SINK-CW-'+lv);const dr=MEP.byId.get('D-KP-BR-'+lv);if(dr)wp13Waste(r,dr,'D13-SINK-'+lv,.06,.01);
 }
 wp13Plant();wp13DrainNetworks();wp13Treatment();
 PLUMBING13.pending.push({id:'W13-SHOWER-2',reason:'18 bộ sen được biểu diễn theo WC điển hình T2–12 và 7 WC riêng. W45 ghi 19 bộ; vị trí bộ còn lại cần đối chiếu, không lặp sen điển hình vào WC nữ T1 khác mặt bằng.',refs:['W10','W17','W18','W19','W45']});
 PLUMBING13.pending.push({id:'D-TRAP-1-A',reason:'84 phễu sàn biểu diễn khi áp vùng chi tiết W39 / W40–41, khác 82 trong W45. Cần rà riêng bố trí từng tầng / tờ thống kê trước khi chốt số lượng; không dùng số ký hiệu 3D làm khối lượng.',refs:['W32','W39','W40','W41','W45']});
 for(const r of MEP.records.filter(r=>/^W-LA-|^W-WC-/.test(r.id))){r.name=r.name.replace(' minh họa','');r.spec='Thiết bị theo vùng mặt bằng / chi tiết. Thân và đầu chờ là hình biểu diễn, chưa có mã sản phẩm.';}

 // Only real water geometry is redrawn. Wire/tray records and source elevations are untouched.
 const routes=MEP.records.filter(r=>r.water&&r.shape==='route');
 for(const r of routes){r.junctionVertices13=[];for(let i=1;i<r.points.length-1;i++)if(routes.some(o=>o!==r&&(wp13Dist(o.points[0],r.points[i])<1e-6||wp13Dist(o.points[o.points.length-1],r.points[i])<1e-6)))r.junctionVertices13.push(i);}
 for(const r of routes){if(r.referenceOnly13)continue;wp13Clear(r.group);wp13Render(r);r.segmentSlopes=[];for(let i=1;i<r.points.length;i++){const a=r.points[i-1],b=r.points[i],h=Math.hypot(b[0]-a[0],b[2]-a[2]);if(h>1e-7)r.segmentSlopes.push({segment:i-1,horizontalLength:h,fall:a[1]-b[1],slope:(a[1]-b[1])/h});}}
 // Add visible inline details after route redraw (not lost with a replaced pipe mesh).
 for(const r of MEP.records.filter(r=>/^W-DROP-/.test(r.id))){const p=r.points[r.points.length-2];wp13Accessory('W13-ANGLE-'+r.id,'Van góc / đầu nối D20',r,p,'gate',.02);}
 for(const r of MEP.records.filter(r=>r.ports)){r.note=(r.note||'')+' V13: đầu nối thân được dùng chung với đường ống, không chỉ là liên kết trong danh sách.';wp13Tag(r);}
 PLUMBING13.ports=MEP.records.flatMap(r=>Object.entries(r.ports||{}).map(([key,p])=>({equipment:r.id,key,point:p.point,kind:p.kind})));
 PLUMBING13.audit=wp13Audit();
}
function wp13Plant(){
 // Domestic pump room: in-line suction / delivery, strainer, checks and flexible joints W26.
 for(let k=1;k<=2;k++){
  const pump=MEP.byId.get('W-PUMP-'+k),suction=MEP.byId.get('W-PUMP-SUCTION-'+k),p=pump.ports.in.point,z=p[2];
  wp13MoveRoute(suction,[[20.5,-4.65,z],[20.5,p[1],z],p]);suction.to=wp13At(pump.id,'in');PLUMBING13.connections.push({route:suction.id,end:-1,target:suction.to});
  wp13Accessory('W13-SUCTION-FOOT-'+k,'Luppe / van đáy DN100',suction,suction.points[0],'foot',.114);
  for(const [type,x]of [['gate',19.8],['strainer',19.2],['flex',18.55]])wp13Accessory('W13-SUCTION-'+type+'-'+k,({gate:'Van cổng',strainer:'Y lọc',flex:'Khớp nối mềm'}[type])+' DN100 · bơm '+k,suction,[x,p[1],z],type,.114);
  const out=pump.ports.out.point,join=[16.5,-1.935,z],rr=wp13Link('W13-PUMP-OUT-'+k,'waterCP',0,.075,[out,[16.5,out[1],z],join],pump.refs,wp13At(pump.id,'out'),wp13At('W-PUMP-CP-LOCAL'),{clashEligible:false,upstream:pump.id,name:'Đẩy bơm '+k+' · DN65 / PPR D75'});
  for(const [type,x]of [['flex',17.3],['check',17.05],['gate',16.8]])wp13Accessory('W13-PUMP-'+type+'-'+k,({flex:'Khớp mềm',check:'Van một chiều',gate:'Van cổng'}[type])+' đẩy bơm '+k,rr,[x,out[1],z],type,.075);
 }
 const local=MEP.byId.get('W-PUMP-CP-LOCAL');wp13MoveRoute(local,[[16.5,-1.935,-4.1],[16.5,-1.935,-.3]]);
 wp13Link('W13-PUMP-TO-CEILING','waterCP',0,.075,[[16.5,-1.935,-.3],[16.5,.46,-.3],[16.2,.46,-.3]],['W26','W9'],wp13At(local.id),wp13At('W-CP-H-MAIN'),{clashEligible:false,upstream:local.id,name:'Chuyển đứng phòng bơm → CP trần hầm',note:'Nối vuông góc giữa hai cốt nguồn +1.365 / +3.760; vị trí co chuyển là biểu diễn, cần xác nhận khi phối hợp.'});
 wp13Link('W13-CP-OFFSET-T1','waterCP',1,.075,[[3.3,1.5,17.4],[3.3,1.5,17.8],[2.75,1.5,17.8]],['W9','W10','W26'],wp13At('W-CP-0'),wp13At('W-CP-1'),{clashEligible:false,upstream:'W-CP-0',name:'CP chuyển trục hầm → HKT1',note:'Hai điểm đầu đúng với trục kế thừa. Co chuyển ngang số hóa, chưa chốt vị trí ống lồng.'});
 // Roof nozzles: both tanks are fed and have a common gravity outlet, isolated from CP.
 const tank1=MEP.byId.get('W-ROOF-1'),tank2=MEP.byId.get('W-ROOF-2'),cp=MEP.byId.get('W-ROOF-LINK-CP');cp.sourcePoints12=cp.points;
 wp13MoveRoute(cp,[[2.75,44.9,17.8],[2.75,46.35,17.8],[3,46.35,17.8],[3,46.35,14.7],tank1.ports.in.point]);cp.from=wp13At('W-CP-13');cp.to=wp13At(tank1.id,'in');PLUMBING13.connections.push({route:cp.id,end:0,target:cp.from},{route:cp.id,end:-1,target:cp.to});
 wp13Link('W13-TANK2-FILL','waterCP',13,.075,[[3,46.35,16.7],tank2.ports.in.point],['W16','W7'],wp13At(cp.id),wp13At(tank2.id,'in'),{clashEligible:false,upstream:cp.id});
 const cw=MEP.byId.get('W-ROOF-LINK-CW');cw.sourcePoints12=cw.points;wp13MoveRoute(cw,[tank2.ports.out.point,[7.65,45.63,16.7],[7.65,45.11,16.7],[7.65,45.11,17.8],[2.75,45.11,17.8]]);cw.from=wp13At(tank2.id,'out');PLUMBING13.connections.push({route:cw.id,end:0,target:cw.from});
 wp13Link('W13-TANK-OUT-COMMON','waterCW',13,.05,[tank1.ports.out.point,[7.65,45.63,14.7],[7.65,45.63,16.7]],['W16'],wp13At(tank1.id,'out'),wp13At(cw.id),{clashEligible:false,upstream:tank1.id});
 for(const side of ['A','B'])for(const zone of ['LOW','HIGH']){
  const riser=MEP.byId.get('W-CW-'+side+'-'+zone+'-13'),p=riser.points[1],q=wp13Near(cw,p,true).point;
  wp13Link('W13-ROOF-CW-'+side+'-'+zone,'waterCW',13,.05,wp13Orth(q,p,[0,2,1]),['W16','W7'],wp13At(cw.id),wp13At(riser.id),{clashEligible:false,upstream:cw.id});
 }
 for(let k=1;k<=2;k++){
  const pump=MEP.byId.get('W-BOOST-'+k),p=pump.ports.in.point,q=tank1.ports.out.point;
  const rr=wp13Link('W13-BOOST-IN-'+k,'waterCW',13,.05,[q,[8,45.63,14.7],[8,45.63,p[2]],[p[0],45.63,p[2]],p],['W16','W45'],wp13At(tank1.id,'out'),wp13At(pump.id,'in'),{clashEligible:false,upstream:tank1.id});
  wp13Accessory('W13-BOOST-IN-VALVE-'+k,'Van khóa hút tăng áp '+k,rr,[8.4,45.63,p[2]],'gate',.05);
  wp13Link('W13-BOOST-OUT-'+k,'waterCWP',13,.05,[pump.ports.out.point,[8.5,45.22,p[2]],[8.5,45.22,15.2]],['W16','W45'],wp13At(pump.id,'out'),wp13At('W-ROOF-LINK-CWP'),{clashEligible:false,upstream:pump.id});
 }
 const boost=MEP.byId.get('W-ROOF-LINK-CWP');boost.sourcePoints12=boost.points;wp13MoveRoute(boost,[[8.5,45.22,15.2],[8.5,44.97,15.2],[8.5,44.97,17.2],[4.1,44.97,17.2],[4.1,44.97,17.8]]);
 for(const side of ['A','B']){const riser=MEP.byId.get('W-CWP-'+side+'-13'),p=riser.points[1],q=wp13Near(boost,p,true).point;wp13Link('W13-ROOF-CWP-'+side,'waterCWP',13,.032,wp13Orth(q,p),['W16','W7'],wp13At(boost.id),wp13At(riser.id),{clashEligible:false,upstream:boost.id});}
 const pressure=MEP.byId.get('W-PRESSURE-100'),pp=pressure.ports.in.point;wp13Link('W13-PRESSURE-LINK','waterCWP',13,.025,wp13Orth(boost.points[0],pp,[0,2,1]),['W16'],wp13At(boost.id),wp13At(pressure.id,'in'),{clashEligible:false,upstream:boost.id});
 for(const r of MEP.records.filter(r=>/^W-PRIVATE-FEED-N\d-13$/.test(r.id))){const p=r.points[0],q=wp13Near(boost,p,true).point;wp13Link('W13-ROOF-'+r.id,'waterCWP',13,.032,wp13Orth(q,p),['W16','W7'],wp13At(boost.id),wp13At(r.id),{clashEligible:false,upstream:boost.id});}
 const service=MEP.byId.get('W-SERVICE-RISER-13');wp13Link('W13-ROOF-SERVICE','waterCW',13,.032,wp13Orth(wp13Near(cw,service.points[0],true).point,service.points[0]),['W16','W7'],wp13At(cw.id),wp13At(service.id),{clashEligible:false,upstream:cw.id});
 for(const t of [tank1,tank2]){
  const of=t.ports.overflow.point,end=[3.95,44.6,17.6];wp13Link('D13-'+t.id+'-OVERFLOW','drainRP',13,.06,[of,[7.8,of[1],of[2]],[7.8,44.6,of[2]],[7.8,44.6,17.6],end],['W16','W38'],wp13At(t.id,'overflow'),wp13At('D-RP-R1-13'),{clashEligible:false,name:'Ống tràn bồn mái · '+t.name,note:'Đầu tràn / tuyến về vùng thu mưa biểu diễn; chưa có kích thước nozzle sản phẩm / chi tiết xả tràn để chốt.'});
  const drain=t.ports.drain.point;wp13Link('D13-'+t.id+'-DRAIN','drainRP',13,.05,[drain,[drain[0],44.6,drain[2]],[7.8,44.6,drain[2]]],['W16','W38'],wp13At(t.id,'drain'),wp13At('D13-'+t.id+'-OVERFLOW'),{clashEligible:false,name:'Xả đáy bồn mái · '+t.name});
 }
 // Sumps: each pump has its own branch, check and gate before the common header.
 for(const s of PLUMBING12.sumps){
  const main=MEP.byId.get('D-SUMP-DISCHARGE-'+s.id),headerY=Math.min(s.top-.35,s.bottom+.95);wp13MoveRoute(main,[[s.x,headerY,s.z],[s.x,-3.65,s.z],[s.x+.8,-3.65,s.z]]);
  for(let k=1;k<=2;k++){
   const r=MEP.byId.get('D-SUMP-PUMP-'+s.id+'-'+k),p=r.ports.out.point,rr=wp13Link('D13-SUMP-BR-'+s.id+'-'+k,'drainRP',0,.05,[p,[p[0],headerY,s.z],[s.x,headerY,s.z]],r.refs,wp13At(r.id,'out'),wp13At(main.id),{clashEligible:false,downstream:main.id});
   wp13Accessory('D13-SUMP-CHECK-'+s.id+'-'+k,'Van một chiều · hố '+s.id+' / '+k,rr,[p[0],headerY-.2,s.z],'check',.05);
   wp13Accessory('D13-SUMP-GATE-'+s.id+'-'+k,'Van khóa · hố '+s.id+' / '+k,rr,[p[0],headerY-.06,s.z],'gate',.05);
  }
  const float=mepRecord({id:'D13-SUMP-FLOAT-'+s.id,name:'Phao mức 1/3 và 2/3 · hố '+s.id,layer:'drainPlant',water:true,shape:'float13',level:0,pos:[s.x-.33,s.bottom+.6,s.z+.3],refs:[s.ref,'W29'],clashEligible:false,schematic:true,note:'Hai mức theo sơ đồ. Hình phao không phải tín hiệu vận hành thật.'});for(const f of [1/3,2/3]){const yy=s.bottom+(s.top-s.bottom)*f;wp13Rod(float.group,[s.x-.33,s.top-.1,s.z+.3],[s.x-.33,yy,s.z+.3],.008,0x394c58);wp13Ellipsoid(float.group,[s.x-.33,yy,s.z+.3],[.06,.09,.06],0xf2b55c);}wp13Tag(float);
  PLUMBING13.pending.push({id:main.id,reason:'Ống đẩy đã nối đến hai bơm; đoạn ngoài hố đến HTC1 còn chờ chốt DN / datum.',refs:main.refs});
 }
}
function wp13DrainNetworks(){
 // Repair roof branch direction first; head and riser must be opposite ends.
 const runData=[['N1',43.2,[[5.2,-1.25],[.65,-1.25]],.55,.01,'R3'],['N2',43.2,[[18,-1.25],[13.45,-1.25]],.55,.01,'R4'],['N3',43.2,[[23.5,8],[23.5,-1.25]],.665,.01,'R5'],['CORE',44.85,[[1.1,12.5],[1.1,17.6],[3.95,17.6]],.52,.005,'R1'],['EAST',43.2,[[23.4,11.85],[13.35,11.85]],.675,.01,'R2'],['SOUTH',44.85,[[13.2,21.1],[8.8,21.1],[3.95,21.1],[3.95,17.6]],.565,.01,'R1']];
 for(const[id,datum,xy,depth,slope,stack]of runData){
  const old=MEP.byId.get('D-ROOF-'+id),prior=old.points.map(p=>p.slice());wpRemove12(old.id);const r=wpDrain12({id:old.id,name:old.name,layer:old.layer,level:13,diameter:.09,xy,endInvert:datum-depth,slope,refs:old.refs,clashEligible:false,downstream:'D-RP-'+stack+'-'+(stack==='R1'?13:12),sourcePoints12:prior,note:'V13 sửa chiều nhánh để phễu → trục. Giữ cốt đáy cuối / i của nguồn; vị trí và dấu BOD mái vẫn cần chốt. Đoạn bổ sung nối trục là biểu diễn.'});
  PLUMBING13.connections.push({route:r.id,end:-1,target:wp13At(r.downstream)});
  const head=MEP.byId.get('D-HEAD-'+id);head.pos=[xy[0][0],datum,xy[0][1]];wp13Device(head);wp13Link('D13-HEAD-LINK-'+id,'drainRP',13,.09,wp13Orth(head.ports.waste.point,r.points[0]),head.refs,wp13At(head.id,'waste'),wp13At(r.id),{clashEligible:false,downstream:r.id});
 }
 // Local connectors keep collector / nozzle assumptions explicit; city datum remains unresolved.
 for(const s of PLUMBING12.stacks)for(const type of ['SP','WP']){
  const r=MEP.byId.get('D-'+type+'-'+s.id+'-1');if(!r)continue;const p=r.points[r.points.length-1],tk=MEP.byId.get(type==='SP'?'D-TK01A':'D-TK03'),q=[tk.pos[0],p[1],tk.pos[2]],xy=[[p[0],p[2]],[p[0],q[2]],[q[0],q[2]]];
  const length=xy.slice(1).reduce((v,p,i)=>v+Math.hypot(p[0]-xy[i][0],p[1]-xy[i][1]),0),d=.11,inv=p[1]-d/2-length*.01;
  const rr=wpDrain12({id:'D13-COLLECT-'+type+'-'+s.id,name:type+' gom T1 → '+tk.name,layer:r.layer,level:1,diameter:d,xy,endInvert:inv,slope:.01,refs:['W32','W46'],clashEligible:false,drainage:true,connection13:true,downstream:tk.id,status:'Nối biểu diễn · cốt tuyến gom cần đối chiếu',note:'Đã nối từ chân trục vào vùng bể. Cốt nối suy từ chân trục và i=1% để thể hiện liên tục; chưa dùng xác nhận cốt / lỗ xuyên do datum W32 còn cần đối chiếu.'});
  const port='in-'+type+'-'+s.id;wp13Port(tk,port,rr.points[rr.points.length-1],[1,0,0],d,type);PLUMBING13.connections.push({route:rr.id,end:0,target:wp13At(r.id)},{route:rr.id,end:-1,target:wp13At(tk.id,port)});PLUMBING13.pending.push({id:rr.id,reason:rr.note,refs:rr.refs});
 }
 const kp=MEP.byId.get('D-KP-1'),p=kp.points[kp.points.length-1],tk=MEP.byId.get('D-TK02'),q=[tk.pos[0],p[1]-.15,tk.pos[2]];wp13Port(tk,'kitchenIn',q,[1,0,0],.09,'KP');wp13Link('D13-KP-TK02','drainKP',1,.09,[p,[p[0],p[1],q[2]],[q[0],p[1],q[2]],q],['W32','W46'],wp13At(kp.id),wp13At(tk.id,'kitchenIn'),{clashEligible:false,downstream:tk.id});
 // Vent caps remain intentionally open to air. Each crown has a visible return bend / mesh.
 for(const r of MEP.records.filter(r=>/^D-VENT-/.test(r.id))){const p=r.points[r.points.length-1];wp13Link('D13-COWL-'+r.id,r.layer,r.level,r.diameterOuter,[p,[p[0],p[1]+.14,p[2]],[p[0]+.22,p[1]+.14,p[2]],[p[0]+.22,p[1]-.02,p[2]]],['W44'],wp13At(r.id),null,{clashEligible:false,flow:'forward',name:'Co thông hơi / lưới chống côn trùng · '+r.name,terminal:'vent-to-atmosphere'});}
 // Aux vent branches serve SP; VPDT remains a separate tank-vent network.
 for(let lv=1;lv<=12;lv++)for(const side of ['A','B']){
  const sp=MEP.byId.get('D-BR-'+lv+'-SP-'+side),vp=MEP.byId.get('D-VP-'+side+'-'+lv),p=sp.points[sp.points.length-2],q=wp13Near(vp,[p[0],p[1]+.22,p[2]]).point;
  wp13Link('D13-AUX-VENT-'+lv+'-'+side,'drainVP',lv,.06,[p,[p[0],q[1],p[2]],...wp13Orth([p[0],q[1],p[2]],q).slice(1)],['W39','W44'],wp13At(sp.id),wp13At(vp.id),{clashEligible:lv!==1,flow:'forward',name:'Nhánh thông hơi phụ · '+LEVELS[lv].name+' / '+side});
 }
 // Separate offsets in V12 were not connected to their risers. Keep them as source guides,
 // rather than draw parallel dead-end pipes that look like a completed installation.
 for(const r of MEP.records.filter(r=>/^D-OFFSET-T2-/.test(r.id))){r.physical=false;r.referenceOnly13=true;wp13Clear(r.group);PLUMBING13.pending.push({id:r.id,reason:'Chuyển trục quanh cột T2 chưa chốt đầu đứng; xem W33. Không dựng một tuyến phụ cụt bên cạnh trục.',refs:r.refs});}
}
function wp13Treatment(){
 // Blowers are below T1 beside the treatment cells per W47 section C-C, not above its slab.
 for(let k=1;k<=2;k++){const r=MEP.byId.get('D-STP-BLOWER-'+k);r.pos=[4.1+(k-1)*1.15,-2.9,17.3];wp13Device(r);r.spec+=' Cao độ bệ theo mặt cắt W47: đáy vùng thiết bị -2,900 m. XY trong vùng máy số hóa.';}
 const air=mepRecord({id:'D13-AIR-GRID',name:'Dàn phân phối khí · 10 đĩa D273',water:true,layer:'drainTreatment',shape:'airGrid13',level:1,pos:[1.3,-2.5,20.15],refs:['W47','W48','W50'],clashEligible:false,schematic:true,spec:'10 đĩa D273 theo W48 / W50; ống nhánh D27, header biểu diễn DN50 / D60 cần đối chiếu.',note:'Bố trí 2 × 5 theo chi tiết. Khoảng cách ngang quy về ô bể số hóa; chưa có model sản phẩm.'});
 const discs=[];for(let k=0;k<5;k++)for(const side of [-1,1]){const p=[1.3+side*.29,-2.44,18.95+k*.6];discs.push(p);wp13Rod(air.group,[p[0],p[1]-.035,p[2]],[p[0],p[1],p[2]],.273,0x627d87);wp13Ring(air.group,p,[0,1,0],.132,.006,false,0xb9ccd2);}
 wp13Port(air,'in',[1.3,-2.5,18.65],[0,0,-1],.06,'air');wp13Tag(air);
 const header=wp13Link('D13-AIR-HEADER','drainTreatment',1,.06,[[3.4,-2.48,17.3],[3.4,.9,17.3],[1.3,.9,17.3],[1.3,.9,18.65],air.ports.in.point],['W47','W48','W50'],null,wp13At(air.id,'in'),{clashEligible:false,coordinationSystem:'water:air',name:'Header cấp khí từ hai máy thổi xuống dàn khí'});
 for(let k=1;k<=2;k++){const r=MEP.byId.get('D-STP-BLOWER-'+k),p=r.ports.out.point;wp13Link('D13-BLOWER-OUT-'+k,'drainTreatment',1,.05,wp13Orth(p,header.points[0]),r.refs,wp13At(r.id,'out'),wp13At(header.id),{clashEligible:false,coordinationSystem:'water:air'});}
 const grid=wp13Link('D13-AIR-GRID-MAIN','drainTreatment',1,.06,[[1.3,-2.5,18.65],[1.3,-2.5,21.65]],air.refs,wp13At(air.id,'in'),null,{clashEligible:false,coordinationSystem:'water:air',terminal:'capped-header'});
 for(let i=0;i<discs.length;i++){const p=discs[i],q=[1.3,-2.5,p[2]],end=[p[0],p[1]-.035,p[2]],key='disc-'+i;wp13Port(air,key,end,[0,-1,0],.027,'air');wp13Link('D13-AIR-DISC-'+i,'drainTreatment',1,.027,[q,[p[0],q[1],p[2]],end],air.refs,wp13At(grid.id),wp13At(air.id,key),{clashEligible:false,coordinationSystem:'water:air'});}
 // Intermediate effluent pump branches, guide rails and common discharge from TK08.
 const outlet=MEP.byId.get('D-STP-OUTLET');wp13Port(outlet,'in',outlet.pos.slice(),[0,0,1],.06,'treated-water');
 const stpHeader=wp13Link('D13-STP-OUT-MAIN','drainTreatment',1,.06,[[1.5,.9,14.5],[1.5,.9,13.1],[.8,.9,13.1],outlet.pos],['W47','W48','W50'],null,wp13At(outlet.id,'in'),{clashEligible:false,downstream:outlet.id});
 for(let k=1;k<=2;k++){const r=MEP.byId.get('D-STP-PUMP-'+k),p=r.ports.out.point,rr=wp13Link('D13-STP-PUMP-BR-'+k,'drainTreatment',1,.06,[p,[p[0],.9,p[2]],[1.5,.9,14.5]],r.refs,wp13At(r.id,'out'),wp13At(stpHeader.id),{clashEligible:false,downstream:stpHeader.id});wp13Accessory('D13-STP-CHECK-'+k,'Van một chiều bơm xử lý '+k,rr,[p[0],.55,p[2]],'check',.06);wp13Rod(r.group,[r.pos[0]-.17,-2.7,r.pos[2]-.16],[r.pos[0]-.17,1.1,r.pos[2]-.16],.018,0xc4d1d4,true);}
 // Three airlift representations: two recirculation lifts and one sludge return, W49.
 const lifts=[['1',[1.65,-2.5,21.35],[3.05,.8,21.05]],['2',[1.65,-2.5,19.15],[3.05,.8,19.25]],['SLUDGE',[1.6,-2.5,17.05],[9.45,.8,20.15]]];
 for(const[key,p,q]of lifts){const r=mepRecord({id:'D13-AIRLIFT-'+key,name:'Airlift '+key+' · DN80 / D90 đối chiếu',water:true,layer:'drainTreatment',shape:'airlift13',level:1,pos:p,refs:['W47','W49','W50'],clashEligible:false,schematic:true,spec:'Q15 m³/h, H0,8 m theo W49. DN80 chi tiết / D90 thống kê chưa thống nhất.',note:'Vùng đặt và tuyến số hóa. Miệng thu / trả về ngăn bể là đầu hở chức năng.'});wp13Rod(r.group,p,[p[0],p[1]+.2,p[2]],.14,0x718d98);wp13Port(r,'out',[p[0],p[1]+.2,p[2]],[0,1,0],.09,'airlift');wp13Link('D13-AIRLIFT-PIPE-'+key,'drainTreatment',1,.09,[r.ports.out.point,[p[0],q[1],p[2]],...wp13Orth([p[0],q[1],p[2]],q).slice(1)],r.refs,wp13At(r.id,'out'),null,{clashEligible:false,terminal:'open-return-to-tank',coordinationSystem:'water:airlift'});wp13Link('D13-AIRLIFT-AIR-'+key,'drainTreatment',1,.02,[wp13Near(header,p).point,...wp13Orth(wp13Near(header,p).point,[p[0],p[1]+.15,p[2]]).slice(1)],r.refs,wp13At(header.id),null,{clashEligible:false,coordinationSystem:'water:air'});wp13Tag(r);}
 for(const side of ['A','B']){const vent=MEP.byId.get('D-VPDT-'+side+'-1'),tank=MEP.byId.get('D-TK03'),p=[tank.pos[0],1.1,tank.pos[2]],q=wp13Near(vent,p).point,key='vent-'+side;wp13Port(tank,key,p,[0,1,0],.11,'VPDT');wp13Link('D13-TANK-VENT-'+side,'drainVPDT',1,.11,wp13Orth(p,q),['W32','W46'],wp13At(tank.id,key),wp13At(vent.id),{clashEligible:false,flow:'forward'});}
 PLUMBING13.pending.push({id:outlet.id,reason:'Sau bơm xử lý đã khớp điểm đầu ra cục bộ. Tuyến ngoài nhà đến HTC1 còn chờ quy đổi hệ cao độ.',refs:outlet.refs});
}
function wp13TargetPoint(t,p){const r=MEP.byId.get(t.id);if(!r)throw Error('Missing connection target '+t.id);if(t.port){if(!r.ports?.[t.port])throw Error('Missing port '+t.id+'/'+t.port);return r.ports[t.port].point;}return r.shape==='route'?wp13Near(r,p).point:r.pos;}
function wp13Audit(){
 return PLUMBING13.connections.map(c=>{const r=MEP.byId.get(c.route),p=r.points[c.end===0?0:r.points.length-1],q=wp13TargetPoint(c.target,p);return {...c,gapMetres:wp13Dist(p,q)};});
}
function wp13Inventory(){
 const count=f=>MEP.records.filter(f).length,shape=s=>count(r=>r.shape===s);
 return [
  ['Xí bệt',55,shape('toiletSymbol'),'W10 / W32 khác tầng điển hình; còn lệch 1 so với W45'],
  ['Lavabo lạnh',47,count(r=>r.shape==='basinSymbol'&&!r.id.startsWith('W-PRIVATE-LA-')),'Đã tách WC nữ T1'],
  ['Lavabo nóng lạnh',7,count(r=>r.id.startsWith('W-PRIVATE-LA-')),'7 WC riêng'],
  ['Tiểu nam',24,shape('urinal12'),'12 tầng × 2'],
  ['Sen',19,shape('shower12'),'Còn lệch 1 so với W45'],
  ['Vòi nước / vệ sinh',27,shape('tap13'),'24 vòi vùng WC; các vòi ngoài WC chưa bóc đủ'],
  ['Phễu sàn',82,count(r=>r.shape==='drainHead12'&&!r.id.startsWith('D-HEAD-')),'84 ký hiệu khi áp vùng chi tiết; phải rà riêng trước chốt số lượng'],
  ['Phễu mái / cầu chắn rác',12,count(r=>r.id.startsWith('D-HEAD-')),'6 vùng đầu thu; chưa dựng đủ từng bộ trong thống kê'],
  ['Chậu rửa phục vụ / bếp',10,shape('sink13'),'5 chậu ở nhánh đọc rõ; T6 vẫn là tuyến chờ theo nguồn'],
  ['Bình nóng 20 L',7,shape('heaterSymbol'),'Theo W18–19 / W45'],
  ['Bồn inox 10 m³',2,shape('horizontalTank12'),'Thân / nozzle / chân đỡ biểu diễn'],
  ['Bơm sinh hoạt Q20 / H70',2,count(r=>/^W-PUMP-[12]$/.test(r.id)),'Theo W26'],
  ['Bơm tăng áp Q10 / H20',2,count(r=>/^W-BOOST-[12]$/.test(r.id)),'Theo W16'],
  ['Bơm chìm hầm Q10 / H15',8,count(r=>/^D-SUMP-PUMP-/.test(r.id)),'4 hố × 2 bơm'],
  ['Bơm xử lý 0,75 kW',2,count(r=>/^D-STP-PUMP-/.test(r.id)),'Theo W47–50'],
  ['Máy thổi khí 1,5 kW',2,shape('blower12'),'Cao độ -2,900 theo W47'],
  ['Airlift',3,shape('airlift13'),'DN80 / D90 còn khác giữa chi tiết và thống kê']
 ];
}
