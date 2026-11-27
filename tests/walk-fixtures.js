/* Narrow test adapters. The real architecture, doors and tour runtime are loaded unchanged. */
const MEP={active:false,mode:'all',context:'ghost',systems:{water:true},groups:{fixture:true},labels:false,records:[],byId:new Map(),root:new THREE.Group()};scene.add(MEP.root);
const CO={preset:'equipment',opacity:.13,isolate:null,region:null,selectedClash:null};
const WP={showSymbols:false,family:'test',showConcealed:false},HVAC={selectedSystem:'test',filter:'test',showConcealed:false},FIRE={family:'test'};
const MEP_LAYERS={fixture:['Thiết bị kiểm tra','#fff','water']};
const AVC_DESKTOP={version:'V19',workspace:'model',labels:false,legend:false,inspector:'display'};window.AVC_DESKTOP=AVC_DESKTOP;
function mepSelect(r,focus=false){MEP.selected=r;if(focus)mepFocus(r);}
function mepFocus(r){target.set(...r.pos);span=5;updateCamera();}
const toolsFixture=document.createElement('div');toolsFixture.className='sceneQuickTools';container.append(toolsFixture);
for(const id of ['toggleAutoRotate','toggleLabels','toggleLegend','mepInspect','deviceSearchDialog'])if(!$(id)){const el=document.createElement(id==='deviceSearchDialog'?'dialog':id==='mepInspect'?'details':'button');el.id=id;(id==='mepInspect'?document.querySelector('.right'):document.body).append(el);}
window.AVC.setSceneLabels=on=>AVC_DESKTOP.labels=on;window.AVC.setSceneLegend=on=>AVC_DESKTOP.legend=on;window.AVC.activateInspector=k=>AVC_DESKTOP.inspector=k;window.AVC.setAutoRotate=on=>state.auto=on;window.AVC.switchWorkspace=k=>AVC_DESKTOP.workspace=k;
