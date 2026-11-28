/* V22: shared sanitary reservations. Bounds and mount points moved unchanged from plumbing V14. */
(function(){'use strict';
const privateBays=[
 {key:'10-1',bounds:[1.05,-1.5,2.65,1.4],wc:['W',.35],la:['W',.98],sh:['N',1.95],heat:['S',2.08]},
 {key:'10-2A',bounds:[11.15,-1.5,12.35,1.45],wc:['W',-.65],la:['W',.98],sh:['N',12.2],heat:['E',-.85]},
 {key:'10-2B',bounds:[13.85,-1.5,17.65,1.65],wc:['W',.55],la:['S',17.18],sh:['S',16.6],heat:['S',17.18]},
 {key:'11-1',bounds:[1.05,-1.5,2.65,1.4],wc:['W',.35],la:['W',.98],sh:['N',1.95],heat:['S',2.08]},
 {key:'11-2A',bounds:[11.15,-1.5,12.35,1.45],wc:['E',.55],la:['S',11.8],sh:['N',12.2],heat:['E',-.85]},
 {key:'11-2B',bounds:[13.85,-1.5,15.2,3.1],wc:['N',14.5],la:['S',14.5],sh:['W',1.9],heat:['W',2.6]},
 {key:'11-3',bounds:[21.3,-1.5,22.85,1.1],wc:['W',-.2],la:['N',22.35],sh:['W',.55],heat:['S',22.2]}
];
const overlap=(a,b,margin=0)=>a[0]<b[2]+margin&&a[2]>b[0]-margin&&a[1]<b[3]+margin&&a[3]>b[1]-margin;
function reserved(level){const rows=privateBays.filter(r=>Number(r.key.split('-')[0])===level).map(r=>({...r,level,private:true}));if(level>=1&&level<=12)rows.push({key:'WC-NAM-T'+level,level,bounds:[.1,17.5,2.95,21.95]},{key:'WC-NU-T'+level,level,bounds:[8.1,17.6,10.8,21.95]});return rows;}
window.AVC_SANITARY_LAYOUT={privateBays,reserved,overlap,workstationAllowed:(level,bounds)=>!reserved(level).some(r=>overlap(bounds,r.bounds,.12))};
})();
