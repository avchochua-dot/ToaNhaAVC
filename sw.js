/* V21 PWA; scope is this repository directory, never other sites on the same GitHub origin. */
'use strict';
importScripts('./pwa-assets.js?v=26.0');
const ROOT=new URL('./',self.location.href),PREFIX='AVC-BIM-'+encodeURIComponent(ROOT.pathname)+'-',SHELL=PREFIX+'shell-'+self.AVC_PWA_VERSION,DOCS=PREFIX+'documents-'+self.AVC_PWA_VERSION;
const core=new Set(self.AVC_PWA_ASSETS.map(p=>new URL(p,ROOT).href));
let repairing=null;
async function shellStatus(){const cache=await caches.open(SHELL);let keys=await cache.keys();if(keys.length<core.size){if(!repairing)repairing=cache.addAll([...core].map(url=>new Request(url,{cache:'reload'}))).catch(()=>{}).finally(()=>repairing=null);await repairing;keys=await cache.keys();}return {type:'PWA_STATUS',version:self.AVC_PWA_VERSION,ready:keys.length===core.size,assets:keys.length};}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const existed=(await caches.keys()).includes(SHELL),cache=await caches.open(SHELL);
 try{await cache.addAll([...core].map(url=>new Request(url,{cache:'reload'})));}catch(error){if(!existed)await caches.delete(SHELL);throw error;}
 // Updating workers wait for an explicit click; the first install has no older client to replace.
 if(!self.registration.active)await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys();await Promise.all(names.filter(k=>k.startsWith(PREFIX)&&![SHELL,DOCS].includes(k)).map(k=>caches.delete(k)));await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting();
 if(event.data?.type==='PWA_STATUS')event.waitUntil((async()=>{const reply=await shellStatus();if(event.ports?.[0])event.ports[0].postMessage(reply);else event.source?.postMessage(reply);})());
});
async function navigation(request,url){
 try{const response=await fetch(request);if(response.ok)return response;}catch(error){/* Use the complete installed shell when the network is absent. */}
 const cache=await caches.open(SHELL),isSchedule=url.pathname.startsWith(new URL('./schedule/',ROOT).pathname),target=new URL(isSchedule?'./schedule/index.html':'./index.html',ROOT).href;
 return await cache.match(target)||new Response('Chưa có bản ngoại tuyến. Hãy mở ứng dụng khi có mạng để tải lần đầu.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
async function documentAsset(request){
 let response;
 try{response=await fetch(request);}catch(error){try{const cache=await caches.open(DOCS),hit=await cache.match(request);if(hit)return hit;}catch(storageError){}return new Response('Tài liệu này chưa được lưu trên thiết bị. Mở lại khi có mạng.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
 // Cache/quota failures must never prevent normal online viewing.
 if(response.ok&&response.type!=='opaque'&&Number(response.headers.get('content-length')||0)<6*1024*1024)try{const cache=await caches.open(DOCS);await cache.put(request,response.clone());const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-24)))await cache.delete(key);}catch(storageError){}
 return response;
}
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);if(request.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 if(request.mode==='navigate'){event.respondWith(navigation(request,url));return;}
 if(core.has(url.href)){event.respondWith((async()=>{try{const cache=await caches.open(SHELL),hit=await cache.match(request);if(hit)return hit;}catch(storageError){}return fetch(request);})());return;}
 const path=url.pathname.slice(ROOT.pathname.length);if(/^(images|docs)\/.+\.(png|jpe?g|webp|svg)$/i.test(path))event.respondWith(documentAsset(request));
});
