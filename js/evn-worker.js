/* V21: a shared, articulated EVN PPE character. Metres, +Z faces forward. */
(function(){'use strict';
const mat=(color,roughness=.68)=>new THREE.MeshStandardMaterial({color,roughness});
const M={orange:mat(0xf37816),seam:mat(0xd75a0b),skin:mat(0xf1c3a1),hair:mat(0x292426),white:mat(0xf6f7fa),reflect:mat(0xe8edf0,.35),blue:mat(0x143e89),red:mat(0xe94226),gold:mat(0xffb12f),black:mat(0x26323c),sole:mat(0x17232a),eye:mat(0x382920),shine:mat(0xffffff),tablet:mat(0x263643,.38),screen:mat(0x6cb8cd,.3)};
const G={box:new THREE.BoxGeometry(1,1,1),sphere:new THREE.SphereGeometry(1,18,12),cylinder:new THREE.CylinderGeometry(1,1,1,14),helmet:new THREE.SphereGeometry(1,22,14,0,Math.PI*2,0,Math.PI/2),ring:new THREE.TorusGeometry(1,.055,5,24)};
function part(g,shape,m,x,y,z,sx,sy,sz){const q=new THREE.Mesh(G[shape],M[m]);q.position.set(x,y,z);q.scale.set(sx,sy,sz);g.add(q);return q;}
function stroke(g,x1,y1,x2,y2,z,width,color){const length=Math.hypot(x2-x1,y2-y1),q=part(g,'box',color,(x1+x2)/2,(y1+y2)/2,z,width,length,.002);q.rotation.z=-Math.atan2(x2-x1,y2-y1);return q;}
function emblem(g,x,y,z,scale=1,back=false){
 const e=new THREE.Group();e.name='EVN · dấu hiệu đồng phục';e.position.set(x,y,z);e.scale.setScalar(scale);if(back)e.rotation.y=Math.PI;g.add(e);
 part(e,'box','white',0,0,0,.19,.064,.005);
 const ring=part(e,'ring','blue',-.066,0,.004,.021,.021,.021);
 stroke(e,-.085,-.004,-.047,.004,.006,.004,'blue');stroke(e,-.068,-.019,-.061,.018,.007,.004,'red');stroke(e,-.082,.013,-.052,-.012,.008,.003,'gold');
 // Mesh lettering remains visible in the existing CPU renderer as well as WebGL.
 const y0=-.018,y1=.018,z0=.007,w=.004;
 for(const [a,b,c,d]of [[-.028,y0,-.028,y1],[-.028,y1,-.006,y1],[-.028,0,-.008,0],[-.028,y0,-.006,y0],[.003,y1,.014,y0],[.014,y0,.025,y1],[.037,y0,.037,y1],[.037,y1,.059,y0],[.059,y0,.059,y1]])stroke(e,a,b,c,d,z0,w,'blue');
 return e;
}
function create(level,name){
 const g=new THREE.Group();g.name='Nhân viên EVN · '+name;g.userData={walkEmployee:true,level,name:g.name,uniform:'EVN',ppe:['Đồng phục cam','Phản quang','Mũ trắng EVN','Giày bảo hộ'],style:'Nhân viên nữ hoạt hình 3D theo hình tham khảo'};
 // Fitted shirt, collar, pockets and continuous reflective chest band.
 part(g,'sphere','orange',0,1.10,0,.178,.255,.12);
 part(g,'cylinder','orange',0,.98,0,.15,.24,.11);
 part(g,'box','orange',0,1.24,0,.32,.15,.20);
 for(const x of [-.08,.08]){const c=part(g,'box','orange',x,1.32,.09,.11,.09,.022);c.rotation.z=x<0?-.35:.35;part(g,'box','seam',x,1.12,.117,.09,.11,.008);part(g,'box','orange',x,1.13,.124,.087,.10,.009);}
 part(g,'box','reflect',0,1.21,.119,.325,.043,.012);part(g,'box','reflect',0,1.21,-.12,.325,.043,.012);
 part(g,'box','seam',0,1.13,.13,.009,.30,.008);
 for(const y of [1.07,1.16,1.28])part(g,'sphere','gold',.015,y,.137,.009,.009,.006);
 part(g,'box','black',0,.9,0,.30,.055,.23);part(g,'box','reflect',.02,.9,.121,.047,.044,.008);
 emblem(g,.085,1.285,.115,.52);emblem(g,0,1.13,-.128,1.0,true);
 // Face and large eyes; all parts are geometry, no remote character downloads.
 part(g,'cylinder','skin',0,1.365,0,.058,.10,.058);
 part(g,'sphere','hair',0,1.485,-.025,.141,.166,.131);
 part(g,'sphere','skin',0,1.47,.025,.129,.145,.115);
 for(const x of [-.128,.128])part(g,'sphere','skin',x,1.47,.008,.023,.035,.018);
 for(const x of [-.047,.047]){part(g,'sphere','white',x,1.492,.127,.036,.04,.012);part(g,'sphere','eye',x,1.49,.139,.023,.028,.008);part(g,'sphere','shine',x-.007,1.501,.146,.007,.009,.003);const brow=part(g,'box','hair',x,1.545,.121,.055,.009,.008);brow.rotation.z=x<0?.15:-.15;part(g,'sphere','skin',x*1.6,1.451,.109,.028,.013,.009);}
 part(g,'sphere','skin',0,1.466,.14,.014,.021,.02);
 const smile=part(g,'sphere','red',0,1.416,.123,.038,.014,.008);part(g,'sphere','white',0,1.423,.13,.029,.005,.003);
 // Fringe and ponytail are recognisable from the follow camera behind her.
 for(const [x,y,z,sx,sy,sz]of [[-.074,1.58,.075,.066,.043,.045],[.06,1.58,.075,.075,.038,.04],[0,1.37,-.132,.06,.09,.048],[.018,1.24,-.16,.065,.12,.052]])part(g,'sphere','hair',x,y,z,sx,sy,sz);
 part(g,'cylinder','orange',0,1.37,-.137,.039,.022,.039);
 part(g,'helmet','white',0,1.56,0,.15,.15,.145);
 part(g,'cylinder','white',0,1.566,.01,.161,.023,.168);
 for(const x of [-.075,.075])part(g,'box','reflect',x,1.639,-.02,.011,.105,.13).rotation.z=x<0?-.25:.25;
 emblem(g,0,1.622,.145,.68);emblem(g,0,1.62,-.145,.55,true);
 const legs=[],arms=[];
 for(const x of [-.092,.092]){
  const joint=new THREE.Group();joint.position.set(x,.87,0);g.add(joint);legs.push(joint);
  part(joint,'cylinder','orange',0,-.20,0,.079,.39,.073);part(joint,'cylinder','orange',0,-.58,.007,.069,.39,.063);
  part(joint,'box','seam',Math.sign(x)*.071,-.22,0,.018,.14,.10);
  part(joint,'cylinder','reflect',0,-.55,.007,.071,.047,.065);
  part(joint,'sphere','black',0,-.785,.045,.079,.085,.133);part(joint,'box','sole',0,-.825,.049,.16,.045,.25);
  for(const y of [-.75,-.77,-.79])part(joint,'box','gold',0,y,.135,.065,.007,.008);
  const arm=new THREE.Group();arm.position.set(Math.sign(x)*.205,1.27,0);g.add(arm);arms.push(arm);
  part(arm,'cylinder','orange',0,-.14,0,.055,.27,.055);const forearm=part(arm,'cylinder','orange',0,-.34,.047,.048,.18,.047);forearm.rotation.x=-.45;
  part(arm,'cylinder','reflect',0,-.22,.005,.056,.035,.056);
  part(arm,'sphere','skin',0,-.45,.083,.043,.055,.034);
  if(x<0){part(arm,'box','tablet',-.005,-.35,.12,.13,.21,.018);part(arm,'box','screen',-.005,-.35,.132,.103,.175,.006);part(arm,'box','reflect',-.005,-.42,.137,.065,.008,.003);}
 }
 const ring=part(g,'ring','gold',0,.025,0,.28,.28,.28);ring.rotation.x=Math.PI/2;
 return {group:g,legs,arms,phase:0};
}
window.AVCEVNWorker={create};
})();
