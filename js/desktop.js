/* V18 workspace navigation. UI state stays separate from model/source data. */
(function(){'use strict';
const UI_KEY='AVC_V18_interface';
let preferences={};try{preferences=JSON.parse(localStorage.getItem(UI_KEY)||'{}')||{};}catch(e){}
const D={version:'V25',workspace:'model',inspector:'display',legend:preferences.legend===true,labels:preferences.labels===true,scheduleLoaded:false};
window.AVC_DESKTOP=D;
function savePreferences(){try{localStorage.setItem(UI_KEY,JSON.stringify({legend:D.legend,labels:D.labels}));}catch(e){/* Model and progress exports remain available without local preferences. */}}
function buildModeSelector(){
 const original=document.querySelector('.journey'),electrical=document.querySelector('.mepJourney');
 const buttons=[{id:'overviewBtn',icon:'◈',name:'Kiến trúc',sub:'Không gian công trình'},{id:'structureBtn',icon:'▦',name:'Kết cấu',sub:'Khung bê tông'},{id:'steelBtn',icon:'≋',name:'Cốt thép',sub:'Lớp thép khái quát'},{node:electrical?.querySelector('[data-mep-mode="electric"]'),icon:'ϟ',name:'Điện',sub:'Nguồn · chiếu sáng'},{node:electrical?.querySelector('[data-mep-mode="elv"]'),icon:'⌁',name:'Điện nhẹ',sub:'Mạng · an ninh'},{node:electrical?.querySelector('[data-mep-mode="bms"]'),icon:'⊞',name:'BMS',sub:'Quản lý tòa nhà'},{id:'waterLaunch',icon:'◉',name:'Cấp thoát nước',sub:'Cấp · thoát · xử lý'},{id:'hvacLaunch',icon:'❄',name:'Điều hòa & gió',sub:'Thiết bị · đường ống'},{id:'fireLaunch',icon:'♧',name:'PCCC',sub:'Báo cháy · chữa cháy'}];
 const section=document.createElement('div');section.className='modeSelector';section.setAttribute('aria-label','Chọn bộ môn mô hình');
 function group(title,list){const label=document.createElement('div');label.className='modeGroupTitle';label.textContent=title;const grid=document.createElement('div');grid.className='modeGrid';for(const item of list){const b=item.node||$(item.id);if(!b)continue;b.classList.add('modeChoice');b.innerHTML='<span class="modeIcon" aria-hidden="true">'+item.icon+'</span><span class="modeWords"><b>'+item.name+'</b><small>'+item.sub+'</small></span>';b.setAttribute('title',item.name+' · '+item.sub);b.dataset.discipline=item.name;grid.append(b);}section.append(label,grid);}
 group('CÔNG TRÌNH',buttons.slice(0,3));group('HỆ KỸ THUẬT',buttons.slice(3));
 const combined=$('coLaunch');combined.className='modeCombined';combined.innerHTML='<span aria-hidden="true">⧉</span><span><b>Phối hợp tất cả hệ</b><small>Đồng thời nhiều bộ môn</small></span>';combined.dataset.discipline='Phối hợp tất cả hệ';section.append(combined);
 original.before(section);original.hidden=true;if(electrical)electrical.hidden=true;
 const title=document.querySelector('.left .panelTitle');title.innerHTML='BỘ MÔN MÔ HÌNH <span>3D</span>';
 const bottom=document.querySelector('.left .bottomNote');if(bottom)bottom.textContent='Chọn bộ môn → chọn tầng → lọc lớp. Đơn vị mô hình: m · thanh thép: mm.';
}
buildModeSelector();
const right=document.querySelector('.panel.right');
const inspectorBar=document.createElement('div');inspectorBar.className='inspectorTabs';inspectorBar.setAttribute('role','tablist');inspectorBar.setAttribute('aria-label','Công cụ mô hình');
const inspectorNames={display:'Hiển thị',lookup:'Tra cứu',review:'Kiểm tra',documents:'Hồ sơ'};
for(const [key,name]of Object.entries(inspectorNames)){const b=document.createElement('button');b.type='button';b.id='inspectorTab-'+key;b.dataset.inspectorTab=key;b.setAttribute('role','tab');b.setAttribute('aria-selected',key===D.inspector?'true':'false');b.tabIndex=key===D.inspector?0:-1;b.textContent=name;b.onclick=()=>activateInspector(key,true);inspectorBar.append(b);}
right.querySelector('.panelTitle').after(inspectorBar);
const groupById={coPanel:'display',mepPanel:'display',waterPanel:'display',hvacPanel:'display',firePanel:'display',erLighting:'display',modelLayersPanel:'display',membersPanel:'lookup',inspectorPanel:'lookup',assemblyPanel:'lookup',mepLibrary:'lookup',mepInspect:'lookup',clashPanel:'review',erReview:'review',ceilingReview:'review',architectureReview:'review',referencePanel:'documents',detailCatalog:'documents'};
const rightPanels=Array.from(right.children).filter(e=>e.tagName==='DETAILS');
rightPanels.forEach((p,i)=>{if(!p.id)p.id='referenceExtra-'+i;p.dataset.inspectorGroup=groupById[p.id]||'documents';p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','inspectorTab-'+p.dataset.inspectorGroup);const s=p.querySelector('summary');if(s)s.textContent=s.textContent.replace(/^\d+\.\s*/,'').replace(/\s*[·|]?\s*V\d+\b/g,'').trim();});
// Remove duplicate annotation switches from the long panels; their original
// controls remain in the DOM so inherited model handlers retain their state.
for(const id of ['cat-labels','mepLabels','detailLabels','accessShowLabels']){const el=$(id);if(el?.closest('label'))el.closest('label').classList.add('annotationLegacy');}
function relevantPanel(p){
 const id=p.id,active=MEP.active&&!V2.detail,mode=MEP.mode;
 if(['waterPanel','hvacPanel','firePanel','mepPanel'].includes(id))return active&&(mode==='all'||({water:'waterPanel',hvac:'hvacPanel',fire:'firePanel',electric:'mepPanel',elv:'mepPanel',bms:'mepPanel'}[mode]===id));
 if(['coPanel','mepLibrary','mepInspect'].includes(id))return active;
 if(['erLighting','erReview','ceilingReview'].includes(id))return active&&['all','electric','elv','bms'].includes(mode);
 if(id==='assemblyPanel')return !!V2.detail;
 return true;
}
function updateInspector(){
 const selected=[];
 for(const panel of rightPanels){const show=panel.dataset.inspectorGroup===D.inspector&&relevantPanel(panel);panel.classList.toggle('inspectorDormant',!show);if(show&&!panel.hidden)selected.push(panel);}
 inspectorBar.querySelectorAll('button').forEach(b=>{const on=b.dataset.inspectorTab===D.inspector;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
 right.querySelector('.panelTitle').textContent=inspectorNames[D.inspector].toUpperCase()+' · MÔ HÌNH';
 return selected;
}
function activateInspector(key,openFirst=false){
 if(!(key in inspectorNames))return;D.inspector=key;const panels=updateInspector();if(openFirst&&panels.length){const primary=key==='display'?(MEP.active?({all:'coPanel',water:'waterPanel',hvac:'hvacPanel',fire:'firePanel',electric:'mepPanel',elv:'mepPanel',bms:'mepPanel'}[MEP.mode]):'modelLayersPanel'):key==='lookup'?(MEP.active?'mepLibrary':'membersPanel'):key==='review'?'clashPanel':'referencePanel';const p=panels.find(p=>p.open)||panels.find(p=>p.id===primary)||panels[0];openGroup(p);}
}
const previousOpenGroup=openGroup;openGroup=function(el){if(el&&el.closest('.right')===right){if(el.dataset.inspectorGroup)activateInspector(el.dataset.inspectorGroup);else el.classList.remove('inspectorDormant');}previousOpenGroup(el);};
function keyboardTabs(el,selector){el.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const buttons=Array.from(el.querySelectorAll(selector)),i=buttons.indexOf(e.target);if(i<0)return;const j=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;e.preventDefault();buttons[j].click();buttons[j].focus();});}
keyboardTabs(inspectorBar,'[role="tab"]');keyboardTabs(document.querySelector('.workspaceTabs'),'[role="tab"],#tabDocuments');
function switchWorkspace(name){
 if(!['model','schedule','mymaps'].includes(name))return;
 if(name!=='model'&&state.measure)clearMeasure();
 if(name!=='model'&&window.AVC.walkTour?.active)window.AVC.walkTour.pause(name==='mymaps'?'Đang xem tiến độ My Maps':'Đang xem tiến độ thi công');
 D.workspace=name;const schedule=name==='schedule',map=name==='mymaps';$('modelWorkspace').hidden=name!=='model';$('scheduleWorkspace').hidden=!schedule;$('mymapsWorkspace').hidden=!map;document.body.classList.toggle('scheduleOpen',schedule);document.body.classList.toggle('mymapsOpen',map);
 for(const[id,key]of [['tabModel','model'],['tabSchedule','schedule'],['tabMyMaps','mymaps']]){const selected=key===name;$(id).setAttribute('aria-selected',String(selected));$(id).classList.toggle('active',selected);$(id).tabIndex=selected?0:-1;}
 $('workspaceContext').textContent=map?'Theo dõi tiến độ · Google My Maps':schedule?'XL01 · Kế hoạch gốc 495 ngày':'14 cao độ · Mô hình đa hệ';
 if(schedule){if(!D.scheduleLoaded){$('scheduleFrame').setAttribute('src',$('scheduleFrame').getAttribute('data-src'));D.scheduleLoaded=true;}}
 else if(map)window.AVC.myMaps.open();
 else{needsRender=true;requestAnimationFrame(()=>{resize();updateCamera();});}
}
$('tabModel').onclick=()=>switchWorkspace('model');$('tabSchedule').onclick=()=>switchWorkspace('schedule');$('tabMyMaps').onclick=()=>switchWorkspace('mymaps');$('backTo3D').onclick=()=>switchWorkspace('model');$('tabDocuments').onclick=()=>{$('source').click();};

function updateSceneTools(){
 for(const[id,on]of [['toggleLegend',D.legend],['toggleLabels',D.labels],['toggleAutoRotate',state.auto]]){$(id).classList.toggle('active',on);$(id).setAttribute('aria-pressed',String(on));}
 $('autoRotateText').textContent=state.auto?'Dừng xoay':'Tự xoay';$('autorotate').checked=state.auto;document.body.classList.toggle('sceneLegendHidden',!D.legend);
}
function setAutoRotate(on){state.auto=!!on;needsRender=true;updateSceneTools();}
function setLabels(on){D.labels=!!on;state.categories.labels=D.labels;MEP.labels=D.labels;V4.showLabels=D.labels;for(const id of ['cat-labels','mepLabels','detailLabels','accessShowLabels'])if($(id))$(id).checked=D.labels;savePreferences();if(D.labels)sync();else{applyAnnotationVisibility();updateSceneTools();needsRender=true;}}
function applyAnnotationVisibility(){if(!D.labels){labels.forEach(s=>s.visible=false);if(MEP.labelGroup)MEP.labelGroup.visible=false;if(typeof detailLabels!=='undefined')detailLabels.forEach(s=>s.visible=false);}if(CO.marker)CO.marker.children.forEach(s=>{if(s.isSprite)s.visible=D.labels;});}
$('toggleLegend').onclick=()=>{D.legend=!D.legend;updateSceneTools();savePreferences();};$('toggleLabels').onclick=()=>setLabels(!D.labels);$('toggleAutoRotate').onclick=()=>setAutoRotate(!state.auto);
$('autorotate').addEventListener('change',()=>updateSceneTools());
// Starting a review from architecture may enable MEP first. Keep its results tab visible.
$('coRun').addEventListener('click',()=>activateInspector('review',true));
renderer.domElement.addEventListener('pointerdown',()=>{if(state.auto)setAutoRotate(false);},{capture:true});renderer.domElement.addEventListener('wheel',()=>{if(state.auto)setAutoRotate(false);},{passive:true});
for(const id of ['measure','measureSide'])$(id).addEventListener('click',()=>setAutoRotate(false));
const displayVersion=t=>String(t||'').replace(/\bV(?:0?[1-9]|1[0-9]|2[0-4])\b/g,'V25');
const previousShowInfo=showInfo;showInfo=function(title,body,tag){previousShowInfo(displayVersion(title),body,tag);};
const previousUpdateCamera=updateCamera;updateCamera=function(){previousUpdateCamera();updateSceneTools();};
const previousView=view;view=function(name){setAutoRotate(false);previousView(name);};
const previousSync=sync;sync=function(){previousSync();applyAnnotationVisibility();updateSceneTools();updateInspector();$('statusText').textContent=displayVersion($('statusText').textContent);$('infoTitle').textContent=displayVersion($('infoTitle').textContent);const names={electric:'Điện',elv:'Điện nhẹ',bms:'BMS',water:'Cấp thoát nước',hvac:'Điều hòa & thông gió',fire:'PCCC',all:'Phối hợp đa hệ'};const activeName=MEP.active&&!V2.detail?names[MEP.mode]:state.mode==='structure'?'Kết cấu':state.mode==='rebar'?'Cốt thép':'Kiến trúc';document.querySelectorAll('.modeChoice,.modeCombined').forEach(b=>{const active=b=== $('coLaunch')?MEP.active&&MEP.mode==='all':b.dataset.mepMode?MEP.active&&MEP.mode===b.dataset.mepMode:b.id==='waterLaunch'?MEP.active&&MEP.mode==='water':b.id==='hvacLaunch'?MEP.active&&MEP.mode==='hvac':b.id==='fireLaunch'?MEP.active&&MEP.mode==='fire':!MEP.active&&b.id==={architecture:'overviewBtn',structure:'structureBtn',rebar:'steelBtn'}[state.mode];b.classList.toggle('active',!!active);b.setAttribute('aria-pressed',String(!!active));});$('viewport').setAttribute('aria-label','Mô hình 3D · '+(activeName||'Công trình'));};
const previousReset=reset;reset=function(){if(D.workspace!=='model')switchWorkspace('model');setAutoRotate(false);previousReset();setLabels(D.labels);activateInspector('display',true);};$('reset').onclick=reset;
$('scope').querySelector('.scopeBody').insertAdjacentHTML('afterbegin','<h3>V18 · Mô hình 3D và quản lý tiến độ</h3><p>Thanh chính chuyển giữa mô hình và bảng tiến độ XL01 (495 ngày). Trên 3D có Chú giải, Nhãn 3D, Tự xoay. Các bộ môn được nhóm ở bảng trái; bảng phải tách Hiển thị, Tra cứu, Kiểm tra và Hồ sơ. Chuyển sang tiến độ giữ góc nhìn, tầng và bộ lọc 3D. Dữ liệu tiến độ cập nhật và xuất ngay trong tab; nếu đã nhập ở bản riêng, mở JSON sao lưu để dùng tiếp.</p>');
Object.assign(window.AVC,{version:'V25',desktop:D,switchWorkspace,setSceneLabels:setLabels,setSceneLegend:on=>{D.legend=!!on;updateSceneTools();savePreferences();},setAutoRotate,activateInspector,sync:()=>sync(),reset:()=>reset()});
setLabels(D.labels);activateInspector('display',true);switchWorkspace('model');sync();
})();
