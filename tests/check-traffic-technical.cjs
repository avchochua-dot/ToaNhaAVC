/* Regression tests for the actual driver; render geometry is unchanged. */
const path=require('path'),fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const source=fs.readFileSync(path.join(root,'js/traffic.js'),'utf8');
const start=source.indexOf('const animate4Traffic=animate;'),end=source.indexOf("$('trafficPlay').onclick=",start);
assert(start>=0&&end>start);const driver=source.slice(start,end),checks=[];
function boot(code=driver,fallback=false,desktop=true){
 const ticks=[],ctx={document:{visibilityState:'visible'},window:desktop?{AVC_DESKTOP:{workspace:'model'}}:{},MEP:{active:false},renderer:{isFallback:fallback},V5:{frame:0,time:0},paint:0};
 ctx.animate=()=>ctx.paint++;ctx.tickTraffic5=dt=>{ticks.push(dt);ctx.V5.time+=Math.min(dt,.5);};vm.createContext(ctx);vm.runInContext(code,ctx);
 let clock=1000;return {ctx,ticks,frame:(dt=100)=>{clock+=dt;ctx.animate(clock);},frames:(n,dt=100)=>{for(let i=0;i<n;i++){clock+=dt;ctx.animate(clock);}}};
}
function test(name,fn){fn();checks.push(name);console.log('PASS',name);}
test('Original V19 reproduces the technical-view freeze',()=>{
 const old=fs.readFileSync(path.join(root,'tests/fixtures/traffic-driver-v19.js'),'utf8'),app=boot(old);app.frames(10);const time=app.ctx.V5.time;assert(time>0);app.ctx.MEP.active=true;app.frames(10);assert.equal(app.ctx.V5.time,time);
});
test('Architecture and technical modes both advance vehicle updates',()=>{
 const a=boot();a.frames(10);assert(a.ctx.V5.time>0);a.ctx.MEP.active=true;const before=a.ctx.V5.time;a.frames(10);assert(a.ctx.V5.time>before);assert(a.ticks.length>0);
});
test('Elapsed-time speed is retained with fewer technical redraws',()=>{
 const a=boot();a.ctx.MEP.active=true;a.frames(61,16);assert(a.ctx.V5.time>.85&&a.ctx.V5.time<1.05);assert(a.ticks.length<15);
});
test('Progress workspace suspends updates without a resume jump',()=>{
 const a=boot();a.frames(10);a.ctx.window.AVC_DESKTOP.workspace='schedule';const t=a.ctx.V5.time,n=a.ticks.length;a.frame(30000);a.frames(10);assert.equal(a.ctx.V5.time,t);assert.equal(a.ticks.length,n);a.ctx.window.AVC_DESKTOP.workspace='model';a.frames(5);assert(a.ctx.V5.time>t&&a.ctx.V5.time-t<.7);
});
test('Hidden tabs suspend updates without a resume jump',()=>{
 const a=boot();a.ctx.MEP.active=true;a.frames(10);const t=a.ctx.V5.time;a.ctx.document.visibilityState='hidden';a.frame(60000);a.frames(5);assert.equal(a.ctx.V5.time,t);a.ctx.document.visibilityState='visible';a.frames(5);assert(a.ctx.V5.time>t&&a.ctx.V5.time-t<.7);
});
test('CPU fallback runs in coordination at a bounded redraw rate',()=>{
 const a=boot(undefined,true);a.ctx.MEP.active=true;a.frames(61,16);assert(a.ctx.V5.time>.7&&a.ctx.V5.time<=1.05);assert(a.ticks.length<=5);
});
test('Initialization before desktop and MEP extensions is supported',()=>{
 const a=boot(undefined,false,false);delete a.ctx.MEP;a.frames(5);assert(a.ctx.V5.time>0);assert(a.ctx.paint===5);
});
test('Parent renderer remains callable while traffic is suspended',()=>{
 const a=boot();a.ctx.window.AVC_DESKTOP.workspace='schedule';a.frames(5);assert.equal(a.ticks.length,0);assert.equal(a.ctx.paint,5);
});
const result={passed:true,checks,method:'Actual animation driver extracted from traffic.js; instrumented physics callback and renderer. Original V19 regression reproduced. Unchanged geometry and route code verified separately by packaging.',reason:'V19 animation driver suspended traffic whenever MEP.active was true.',fix:'Allow technical-view animation; retain inactive-tab and progress suspension; throttle dense-view redraws.'};
fs.mkdirSync(path.join(root,'checks'),{recursive:true});fs.writeFileSync(path.join(root,'checks/traffic-technical.json'),JSON.stringify(result,null,2));console.log('PASS animation driver',checks.length);

