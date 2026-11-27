/* Batch static PCCC triangles by floor/layer/family; retain editable records,
 * individual canonical bounds and face -> record picking. Mixed isolation uses
 * the original meshes so a batch can never reveal hidden records. */
'use strict';
function fBuildBatches(){
 FIRE.batches=[];FIRE.batchesRoot=new THREE.Group();FIRE.batchesRoot.name='PCCC · geometry batches';MEP.root.add(FIRE.batchesRoot);
 const groups=new Map();for(const r of FIRE.records){if(r.logicalOnly)continue;const meshes=[];r.group.updateWorldMatrix(true,true);r.group.traverse(m=>{if(m.isMesh&&!Array.isArray(m.material)&&m.material.color&&!m.material.map&&m.material.opacity>=.99)meshes.push(m);});if(!meshes.length)continue;const key=[r.level,r.layer,r.family,r.shape==='route'?'route':'device'].join('/');if(!groups.has(key))groups.set(key,[]);groups.get(key).push({r,meshes});}
 for(const[key,entries]of groups){const pos=[],normal=[],color=[],faceOwners=[],proxies=[];
  for(const {r,meshes}of entries){const proxy=new THREE.Object3D();proxy.userData.mepId=r.id;proxies.push(proxy);for(const m of meshes){const geometry=m.geometry.index?m.geometry.toNonIndexed():m.geometry,ps=geometry.attributes.position,ns=geometry.attributes.normal,norm=new THREE.Matrix3().getNormalMatrix(m.matrixWorld),col=m.material.color;
    for(let i=0;i<ps.count;i++){const p=new THREE.Vector3().fromBufferAttribute(ps,i).applyMatrix4(m.matrixWorld),n=ns?new THREE.Vector3().fromBufferAttribute(ns,i).applyMatrix3(norm).normalize():new THREE.Vector3(0,1,0);pos.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);color.push(col.r,col.g,col.b);if(i%3===0)faceOwners.push(proxies.length-1);}if(geometry!==m.geometry)geometry.dispose();}
  }
  if(!pos.length)continue;const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normal,3));geometry.setAttribute('color',new THREE.Float32BufferAttribute(color,3));geometry.computeBoundingSphere();const material=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.58,metalness:.14,clippingPlanes:[cutPlane]});const mesh=new THREE.Mesh(geometry,material);FIRE.batchesRoot.add(mesh);for(const p of proxies)p.parent=mesh;
  const baseRaycast=mesh.raycast.bind(mesh);mesh.raycast=function(raycaster,intersections){const hits=[];baseRaycast(raycaster,hits);for(const hit of hits){hit.object=proxies[faceOwners[hit.faceIndex]];intersections.push(hit);}};
  // CPU fallback uses per-part boxes only for the whole-building view. This
  // keeps navigation responsive without changing the editable geometry,
  // canonical clash bounds, selection IDs or detailed single-storey view.
  let lodMesh=null;
  if(renderer.isFallback){
   const lp=[],ln=[],lc=[],lo=[],faces=[[0,3,2,0,2,1],[4,5,6,4,6,7],[0,4,7,0,7,3],[1,2,6,1,6,5],[3,7,6,3,6,2],[0,1,5,0,5,4]],normals=[[0,0,-1],[0,0,1],[-1,0,0],[1,0,0],[0,1,0],[0,-1,0]];
   for(let ri=0;ri<entries.length;ri++){
    const r=entries[ri].r,col=new THREE.Color(MEP_LAYERS[r.layer][1]),box=coRecordBox(r),boxes=r.coordinationBoxes?.length?r.coordinationBoxes:[{min:H_P(box.min),max:H_P(box.max)}];
    for(const b of boxes){const [x,y,z]=b.min,[X,Y,Z]=b.max,verts=[[x,y,z],[X,y,z],[X,Y,z],[x,Y,z],[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]];for(let side=0;side<faces.length;side++)for(let j=0;j<6;j++){lp.push(...verts[faces[side][j]]);ln.push(...normals[side]);lc.push(col.r,col.g,col.b);if(j%3===0)lo.push(ri);}}
   }
   const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));lg.setAttribute('normal',new THREE.Float32BufferAttribute(ln,3));lg.setAttribute('color',new THREE.Float32BufferAttribute(lc,3));lg.computeBoundingSphere();lodMesh=new THREE.Mesh(lg,material);FIRE.batchesRoot.add(lodMesh);const lodProxies=entries.map(e=>{const p=new THREE.Object3D();p.userData.mepId=e.r.id;p.parent=lodMesh;return p;});const raycast=lodMesh.raycast.bind(lodMesh);lodMesh.raycast=(ray,hits)=>{const out=[];raycast(ray,out);for(const h of out){h.object=lodProxies[lo[h.faceIndex]];hits.push(h);}};
  }
  FIRE.batches.push({key,mesh,lodMesh,entries,level:entries[0].r.level,faceCount:faceOwners.length});
 }
}
function fSyncBatches(){if(!FIRE.batches)return;FIRE.batchesRoot.visible=MEP.active&&!V2.detail;
 for(const b of FIRE.batches){const count=b.entries.filter(e=>e.r.group.visible).length,use=count===b.entries.length,coarse=!!b.lodMesh&&state.floor<0;b.mesh.visible=use&&count>0&&!coarse;b.mesh.position.y=b.level>=0?state.explode*b.level:0;if(b.lodMesh){b.lodMesh.visible=use&&count>0&&coarse;b.lodMesh.position.y=b.mesh.position.y;}for(const e of b.entries)for(const m of e.meshes)m.visible=!use;}
}
fBuildBatches();
const fBatchSync=sync;sync=function(){fBatchSync();fSyncBatches();};
Object.assign(window.AVC,{sync:()=>sync(),fBatchStats:()=>({batches:FIRE.batches.length,triangles:FIRE.batches.reduce((n,b)=>n+b.faceCount,0),batchedRecords:FIRE.batches.reduce((n,b)=>n+b.entries.length,0)})});
sync();
