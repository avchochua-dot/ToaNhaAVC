/* V25: load the supplied Google My Maps only when its workspace is opened. */
(function(){'use strict';
const panel=document.getElementById('mymapsWorkspace'),frame=document.getElementById('myMapsFrame'),status=document.getElementById('myMapsStatus'),offline=document.getElementById('myMapsOffline'),loading=document.getElementById('myMapsLoading'),reload=document.getElementById('myMapsRefresh');
const editURL=panel.getAttribute('data-map-edit-url'),embedURL=panel.getAttribute('data-map-embed-url');let requested=false;
function isOnline(){return navigator.onLine!==false;}
function connection(){const online=isOnline();offline.hidden=online;reload.disabled=!online;status.textContent=online?'Bản đồ trực tuyến · Google My Maps':'Đang ngoại tuyến · bản đồ cần kết nối Internet';if(!online)loading.hidden=true;return online;}
function load(force=false){if(!connection())return false;if(requested&&!force)return true;loading.hidden=false;frame.setAttribute('src',embedURL);requested=true;return true;}
frame.addEventListener('load',()=>{loading.hidden=true;});
frame.addEventListener('error',()=>{loading.hidden=true;status.textContent='Chưa mở được khung bản đồ. Hãy thử tải lại hoặc mở Google My Maps.';});
reload.onclick=()=>load(true);
document.getElementById('myMapsOpen').setAttribute('href',editURL);
document.getElementById('myMapsBack').onclick=()=>window.AVC.switchWorkspace('model');
window.addEventListener('offline',connection);
window.addEventListener('online',()=>{connection();if(!panel.hidden)load(true);});
connection();window.AVC=window.AVC||{};window.AVC.myMaps={open:()=>load(false),refresh:()=>load(true),get requested(){return requested;},urls:{edit:editURL,embed:embedURL}};
})();
