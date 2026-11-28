/* Real V13 fixture renderer and V14 wall/placement functions, without the full MEP network. */
function mepMat(color){return new THREE.MeshStandardMaterial({color,roughness:.7,side:THREE.DoubleSide,clippingPlanes:[cutPlane]});}
function mepBox(g,x,y,z,w,h,d,col){const m=new THREE.Mesh(unitBox,mepMat(col));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m;}
for(const bay of AVC_SANITARY_LAYOUT.privateBays){
 const level=Number(bay.key.split('-')[0]),y=LEVELS[level].z,room=wp14Room('WC-RIENG-'+bay.key,level,...bay.bounds,{private:true,doorSide:bay.key==='11-2A'?'W':'E',doorAt:1.9});
 for(const [prefix,shape,target,offset]of [['W-PRIVATE-WC-','toiletSymbol',bay.wc,.295],['W-PRIVATE-LA-','basinSymbol',bay.la,.21],['W13-PRIVATE-SHOWER-','shower12',bay.sh,.04],['W-HEATER-','heaterSymbol',bay.heat,.14]]){
  const [side,along]=target,w=room.walls[side],height=shape==='heaterSymbol'?y+2:y,pos=(side==='N'||side==='S'?[along,height,w.a[1]]:[w.a[0],height,along]);pos[0]+=w.normal[0]*(room.th/2+offset+.01);pos[2]+=w.normal[2]*(room.th/2+offset+.01);
  const record={id:prefix+bay.key,shape,level,name:shape,layer:'fixture',group:new THREE.Group(),pos:pos.slice(),refs:[level===10?'W18':'W19'],spec:'Fixture test adapter',note:''};MEP.root.add(record.group);MEP.records.push(record);MEP.byId.set(record.id,record);wp14Place(record,pos,({N:0,S:Math.PI,W:Math.PI/2,E:-Math.PI/2})[side],room,side);
 }
}
const sanitaryFixtureSync=sync;sync=function(){sanitaryFixtureSync();MEP.root.visible=MEP.active;};
