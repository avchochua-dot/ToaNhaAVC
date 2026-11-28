/* Lightweight DOM harness for deterministic model/data tests. Not a browser or layout engine.
 * Optional @napi-rs/canvas is used only to render the app's existing CPU fallback.
 */
const fs=require('fs'),path=require('path'),vm=require('vm');
const runtime=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {createCanvas}=require(require.resolve('@napi-rs/canvas',{paths:runtime?[runtime]:[__dirname]}));
function decode(s){return String(s).replace(/&(amp|lt|gt|quot|apos|#39);/g,(_,x)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'"}[x]));}
class Elem{
 constructor(tag,doc){this.tagName=tag.toUpperCase();this.ownerDocument=doc;this.children=[];this.parentNode=null;this.attributes={};this.style={};this.listeners={};this.value='';this.checked=false;this.open=false;this.disabled=false;this._text='';this.hidden=false;
 this.classList={add:(...cs)=>this.setAttribute('class',[...new Set([...this.className.split(/\s+/),...cs])].filter(Boolean).join(' ')),remove:(...cs)=>this.setAttribute('class',this.className.split(/\s+/).filter(x=>!cs.includes(x)).join(' ')),contains:c=>this.className.split(/\s+/).includes(c),toggle:(c,b)=>{const yes=b??!this.classList.contains(c);yes?this.classList.add(c):this.classList.remove(c);return yes;}};
 this.dataset=new Proxy({}, {get:(_,k)=>this.getAttribute('data-'+String(k).replace(/[A-Z]/g,m=>'-'+m.toLowerCase())),set:(_,k,v)=>{this.setAttribute('data-'+String(k).replace(/[A-Z]/g,m=>'-'+m.toLowerCase()),v);return true;}});
 if(tag==='canvas'){this._canvas=createCanvas(300,150);Object.defineProperty(this,'width',{get:()=>this._canvas.width,set:v=>this._canvas.width=v});Object.defineProperty(this,'height',{get:()=>this._canvas.height,set:v=>this._canvas.height=v});}
 }
 get id(){return this.attributes.id||'';}set id(v){this.attributes.id=v;}
 get className(){return this.attributes.class||'';}set className(v){this.attributes.class=v;}
 get parentElement(){return this.parentNode;}get nextElementSibling(){const a=this.parentNode?.children||[],i=a.indexOf(this);return a.slice(i+1).find(e=>e.tagName!=='#TEXT')||null;}get previousElementSibling(){const a=this.parentNode?.children||[],i=a.indexOf(this);return a.slice(0,i).reverse().find(e=>e.tagName!=='#TEXT')||null;}get firstChild(){return this.children[0]||null;}get childNodes(){return this.children;}get lastChild(){return this.children[this.children.length-1]||null;}get lastElementChild(){return [...this.children].reverse().find(e=>e.tagName!=='#TEXT')||null;}get firstElementChild(){return this.children.find(e=>e.tagName!=='#TEXT')||null;}
 get options(){return this.querySelectorAll('option');}
 setAttribute(k,v){this.attributes[k]=String(v);if(k==='value')this.value=String(v);if(k==='checked')this.checked=true;if(k==='hidden')this.hidden=true;if(k==='open')this.open=true;if(k==='disabled')this.disabled=true;}
 getAttribute(k){return this.attributes[k]??null;}hasAttribute(k){return k in this.attributes;}removeAttribute(k){delete this.attributes[k];if(k==='hidden')this.hidden=false;if(k==='disabled')this.disabled=false;}
 append(...els){for(let e of els){if(typeof e==='string'){const t=new Elem('#text',this.ownerDocument);t._text=e;e=t;}e.remove();e.parentNode=this;this.children.push(e);}}
 appendChild(e){this.append(e);return e;}prepend(...els){for(const e of els.reverse()){e.remove();e.parentNode=this;this.children.unshift(e);}}
 remove(){if(this.parentNode){const a=this.parentNode.children,i=a.indexOf(this);if(i>=0)a.splice(i,1);this.parentNode=null;}}
 before(...els){const p=this.parentNode;if(!p)return;let i=p.children.indexOf(this);for(const e of els){e.remove();e.parentNode=p;p.children.splice(i++,0,e);}}
 after(...els){const p=this.parentNode;if(!p)return;let i=p.children.indexOf(this)+1;for(const e of els){e.remove();e.parentNode=p;p.children.splice(i++,0,e);}}
 replaceChildren(...els){this.children.forEach(e=>e.parentNode=null);this.children=[];this.append(...els);}
 set innerHTML(v){this._html=String(v);this.replaceChildren(...parse(this._html,this.ownerDocument));}get innerHTML(){return this._html||this.children.map(e=>e.textContent).join('');}
 set textContent(v){this.replaceChildren();this._text=String(v);}get textContent(){return this._text+this.children.map(e=>e.textContent).join('');}
 insertAdjacentHTML(where,html){const es=parse(html,this.ownerDocument);if(where==='beforeend')this.append(...es);else if(where==='afterbegin')this.prepend(...es);else if(where==='beforebegin')this.before(...es);else this.after(...es);}
 matches(selector){return matches(this,selector);}querySelectorAll(sel){const all=[];function walk(e){for(const c of e.children){if(matches(c,sel))all.push(c);walk(c);}}walk(this);return all;}querySelector(s){return this.querySelectorAll(s)[0]||null;}
 closest(sel){let p=this;while(p){if(p.matches(sel))return p;p=p.parentNode;}return null;}
 addEventListener(k,fn){(this.listeners[k]??=[]).push(fn);}removeEventListener(){}
 dispatchEvent(e){e.target??=this;e.currentTarget=this;e.preventDefault??=()=>{};if(this['on'+e.type])this['on'+e.type](e);for(const f of this.listeners[e.type]||[])f(e);return true;}
 click(){if(!this.disabled)this.dispatchEvent({type:'click',target:this,preventDefault(){}});}showModal(){this.open=true;}close(){this.open=false;}focus(){}scrollIntoView(){}setPointerCapture(){}releasePointerCapture(){}
 getBoundingClientRect(){const w=this.id==='viewport'||this.tagName==='CANVAS'?1100:300,h=this.id==='viewport'||this.tagName==='CANVAS'?760:600;return {left:0,top:0,right:w,bottom:h,width:w,height:h};}
 getContext(k){if(!this._canvas||k!=='2d')return null;if(!this._ctx){const c=this._canvas.getContext('2d');this._ctx=new Proxy(c,{get:(t,p)=>typeof t[p]==='function'?p==='drawImage'?((...a)=>{a[0]=a[0]?._canvas||a[0];return t.drawImage(...a);}):t[p].bind(t):t[p],set:(t,p,v)=>{t[p]=v;return true;}});}return this._ctx;}
 toDataURL(){return this._canvas.toDataURL('image/png');}toBlob(fn){fn(new Blob([this._canvas.toBuffer('image/png')],{type:'image/png'}));}
}
function simple(e,s){
 if(e.tagName==='#TEXT')return false;s=s.trim();if(!s)return false;
 let not=[];s=s.replace(/:not\(([^)]+)\)/g,(_,x)=>{not.push(x);return '';});if(not.some(n=>simple(e,n)))return false;
 if(s.includes(':checked')){if(!e.checked)return false;s=s.replace(':checked','');}
 const tag=s.match(/^[a-zA-Z][\w-]*/);if(tag&&e.tagName!==tag[0].toUpperCase())return false;
 for(const x of s.matchAll(/#([\w-]+)/g))if(e.id!==x[1])return false;
 for(const x of s.matchAll(/\.([\w-]+)/g))if(!e.classList.contains(x[1]))return false;
 for(const a of s.matchAll(/\[([^\]=~^$*|\s]+)(?:\s*(=|\^=|\$=|\*=)\s*['"]?([^\]'"]*)['"]?)?\]/g)){const v=e.getAttribute(a[1]);if(v===null)return false;if(a[2]&&!(a[2]==='='?v===a[3]:a[2]==='^='?v.startsWith(a[3]):a[2]==='$='?v.endsWith(a[3]):v.includes(a[3])))return false;}
 return true;
}
function matches(e,sel){return sel.split(/,(?![^\[]*\])/).some(s=>{const tokens=s.trim().replace(/\s*>\s*/g,' > ').split(/\s+(?![^\[]*\])/);let p=e,ix=tokens.length-1;if(!simple(p,tokens[ix--]))return false;while(ix>=0){if(tokens[ix]==='>'){p=p.parentNode;if(!p||!simple(p,tokens[--ix]))return false;ix--;continue;}const t=tokens[ix--];p=p.parentNode;while(p&&!simple(p,t))p=p.parentNode;if(!p)return false;}return true;});}
function parse(html,doc){
 const root=new Elem('fragment',doc),stack=[root],tokens=String(html).match(/<!--[\s\S]*?-->|<![^>]*>|<[^>]*>|[^<]+/g)||[];
 const voids=new Set(['meta','link','input','img','br','hr','source','wbr','area','base','col','embed','param','track']);
 for(const tok of tokens){if(tok.startsWith('<!'))continue;if(tok.startsWith('</')){const tag=tok.slice(2).match(/^\s*([\w-]+)/)?.[1]?.toUpperCase();let i=stack.length-1;while(i>0&&stack[i].tagName!==tag)i--;if(i>0)stack.length=i;continue;}
  if(tok[0]==='<'){const tag=tok.slice(1).match(/^\s*([\w-]+)/)?.[1];if(!tag)continue;const e=new Elem(tag,doc),attr=tok.slice(tok.indexOf(tag)+tag.length,-1);for(const a of attr.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))e.setAttribute(a[1],decode(a[2]??a[3]??a[4]??''));stack[stack.length-1].append(e);if(!voids.has(tag)&&!tok.endsWith('/>'))stack.push(e);
  }else{const e=new Elem('#text',doc);e._text=decode(tok);stack[stack.length-1].append(e);}
 }return root.children.slice();
}
function boot(root,options={}){
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),doc={};doc.baseURI='https://avchochua-dot.github.io/ToaNhaAVC/';doc.createElement=tag=>new Elem(tag,doc);doc.createElementNS=(_,tag)=>new Elem(tag,doc);doc.documentElement=new Elem('root',doc);doc.documentElement.append(...parse(html,doc));doc.body=doc.documentElement.querySelector('body');doc.getElementById=id=>doc.documentElement.querySelector('#'+id);doc.querySelectorAll=s=>doc.documentElement.querySelectorAll(s);doc.querySelector=s=>doc.documentElement.querySelector(s);doc.addEventListener=()=>{};
 const ls=new Map(),ctx={document:doc,console:{...console,warn:()=>{},error:()=>{}},devicePixelRatio:1,innerWidth:1740,innerHeight:960,requestAnimationFrame:()=>0,cancelAnimationFrame:()=>{},ResizeObserver:class{observe(){}},localStorage:{getItem:k=>ls.get(k)||null,setItem:(k,v)=>ls.set(k,String(v))},performance,Blob,URL,Image:class{},setTimeout:()=>0,clearTimeout(){},Event:class{constructor(type){this.type=type;}},addEventListener(){},removeEventListener(){},getComputedStyle:()=>({getPropertyValue:()=>''}),navigator:{userAgent:'Node CPU model checks'},atob:s=>Buffer.from(s,'base64').toString('binary')};ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
 const scripts=options.scripts?options.scripts.map(s=>[null,s]):html.matchAll(/<script[^>]*src="([^"]+)"[^>]*>/g);
 for(const m of scripts){
  const file=path.join(root,m[1].split(/[?#]/)[0]);try{vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file,timeout:180000});}catch(e){e.message='Loading '+m[1]+': '+e.message;throw e;}
 }
 return {ctx,doc,run:s=>vm.runInContext(s,ctx,{timeout:180000})};
}
module.exports={boot,Elem};
if(require.main===module){const app=boot(path.resolve(process.argv[2]||path.join(__dirname,'..')));console.log(JSON.stringify(app.ctx.AVC.getStats(),(k,v)=>k==='connections'||k==='invalid'||k==='unresolved'||k==='issues'?undefined:v).slice(0,4000));}
