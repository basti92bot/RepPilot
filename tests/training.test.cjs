const vm=require("node:vm");
const fs=require("node:fs");
const test=require("node:test");
const assert=require("node:assert/strict");
const crypto=require("node:crypto");
const html=fs.readFileSync("index.html","utf8");
const source=f=>fs.readFileSync(f,"utf8");
function element(){
  return new Proxy({textContent:"",value:"",classList:{contains:()=>false,add(){},remove(){},toggle(){}},
    style:{setProperty(){}},dataset:{},querySelector:()=>null,querySelectorAll:()=>[],children:[]},{
    set(o,k,v){o[k]=k==="value"?String(v):v;return true},
    get:(o,k)=>k in o?o[k]:()=>{}
  });
}
function boot(data={},owner="alice",extra=[]){
  const els={};
  const storage=new Proxy(data,{get(o,k){
    if(k==="getItem")return key=>o[key]??null;
    if(k==="setItem")return (key,value)=>{o[key]=String(value)};
    if(k==="removeItem")return key=>delete o[key];
    return o[k];
  }});
  storage.setItem("sb-tpuufwcywwhrggfptzpi-auth-token",JSON.stringify({user:{id:owner}}));
  const ctx=vm.createContext({localStorage:storage,crypto,structuredClone,AbortSignal,
    document:{body:element(),head:element(),createElement:element,getElementById:k=>els[k]??=element(),
      querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){}},
    console,requestAnimationFrame(){},addEventListener(){},scrollTo(){},confirm:()=>true,
    setInterval:()=>1,clearInterval(){},clearTimeout(){},setTimeout(){},navigator:{onLine:false},location:{search:""}});
  ctx.window=ctx;
  const run=s=>vm.runInContext(s,ctx);
  for(const f of ["storage-bridge.js","app.js","training-sync.js","workout-fix.js",
    "home-workout-feature.js","pushup-feature.js",...extra])vm.runInContext(source(f),ctx,{filename:f});
  run('WORKOUTS.push({id:"custom-test",title:"Test",exercises:[["Brustpresse",3,50],["Beinpresse",2,100]],details:[{reps:8,restSeconds:90},{reps:12,restSeconds:90}]})');
  return run;
}
test("custom reps, actual reps, pause and correction",()=>{
  const r=boot();
  r('start("custom-test");$("actualReps").value=7; completeSet()');
  assert.match(r('$("restSetSummary").textContent'),/50 kg × 7/);
  assert.equal(r("vol(current())"),350);
  assert.equal(r("restTotal"),90);
  r('$("undoSet").onclick()');
  assert.equal(r("vol(current())"),0);
  assert.equal(r('$("actualReps").value'),"7");
  r('$("actualReps").value=8;completeSet();completeSet()');
  assert.equal(r("vol(current())"),400);
});
test("defer and return at first open set",()=>{
  const r=boot();
  r('start("custom-test");completeSet();finishRest();deferCurrentExercise();completeSet();finishRest();completeSet();finishRest();nextExercise()');
  assert.equal(r("current().name"),"Brustpresse");
  assert.equal(r("si"),1);
});
test("reload during rest, expired pause and account isolation",()=>{
  const data={"reppilot-history":'[{"title":"legacy"}]'};
  let r=boot(data);
  r('start("custom-test");completeSet();addRest()');
  const end=r("restEnd");
  assert.equal(boot(data,"bob")("recoverWorkout();active"),null);
  r=boot(data);
  assert.equal(r("recoverWorkout();restEnd"),end);
  assert.equal(r("history().length"),0);
  r("restEnd=Date.now()-1;checkpoint()");
  r=boot(data);
  assert.equal(r("recoverWorkout();si"),1);
  r("discardWorkout()");
  assert.equal(boot(data)("recoverWorkout();active"),null);
  assert.equal(data["reppilot-history"],'[{"title":"legacy"}]');
});
test("invalid inputs rejected, no timer for zero rest",()=>{
  const r=boot();
  r('start("custom-test")');
  for(const [id,value] of [["weightInput",-2],["actualReps",2.5],["actualReps",0],["restSeconds",601]]){
    assert.equal(r('renderWorkout();$("'+id+'").value='+value+';completeSet();current().sets[0].done'),false);
  }
  assert.equal(r('renderWorkout();$("restSeconds").value=0;completeSet();si'),1);
  assert.equal(r("timer"),null);
});
test("last set editable before saving, offline retry persists exact ID",async()=>{
  const data={};
  let r=boot(data);
  r('start("custom-test");$("restSeconds").value=0;completeSet();completeSet();completeSet();nextExercise();$("restSeconds").value=0;completeSet();completeSet()');
  assert.equal(r("phase"),"complete");
  r('$("undoSet").onclick();completeSet();finish();finish()');
  assert.equal(r("history().length"),1);
  const id=r("history()[0].uploadId");
  assert.equal(r("history()[0].pendingUpload"),true);
  assert.equal(boot(data,"bob")("history().length"),0);
  r=boot(data);
  await r('navigator.onLine=true;window.repPilotSupabase={rpc:()=>({abortSignal:async()=>({error:{code:"offline"}})})};RepPilotSync.flush()');
  assert.equal(r("history()[0].pendingUpload"),true);
  await r('window.repPilotSupabase={rpc:(name,args)=>({abortSignal:async()=>({data:args.entry.uploadId})})};RepPilotSync.flush()');
  assert.equal(r("history()[0].pendingUpload"),false);
  assert.equal(r("history()[0].uploadId"),id);
  assert.equal(boot(data)("history().length"),1);
});
test("special exercises keep their units",()=>{
  const r=boot();
  r('WORKOUTS.push({id:"home-test",title:"Home",exercises:[["Unterarmstütz",2,0],["Liegestütze bis Maximum",1,0]]});start("home-test");completeSet()');
  assert.equal(r("restTotal"),30);
  assert.match(r('$("restSetSummary").textContent'),/30 Sekunden/);
  r('finishRest();completeSet();finishRest();nextExercise();$("rpPushupRepsInput").value=17;completeSet()');
  assert.equal(r("current().sets[0].reps"),17);
});
test("all referenced local scripts exist and parse together",()=>{
  const scripts=[...html.matchAll(/src="([a-z0-9-]+\.js)\?[^"]+"/g)].map(m=>m[1]);
  assert.ok(scripts.length>30);
  for(const f of scripts)new vm.Script(source(f),{filename:f});
  for(const id of ["actualReps","restSeconds","undoSet","saveWorkout","syncStatus"])assert.ok(html.includes('id="'+id+'"'));
});
test("legacy data requires opt-in and cannot be adopted twice",()=>{
  const data={"reppilot-history":JSON.stringify([{title:"Alt",startedAt:"2026-01-01",exercises:[{sets:[{weight:10,reps:5,done:true}]}]}])};
  const r=boot(data,"alice",["cloud-history-feature.js"]);
  r('location.reload=()=>{};rpStore.offerImport({user:{id:"alice",email:"a@example.org"}})');
  assert.equal(r("history().length"),0);
  r('$("rpImport").onclick()');
  assert.equal(r("history().length"),1);
  assert.equal(data["rp12-import-owner"],"alice");
  assert.equal(boot(data,"bob")("history().length"),0);
});
test("service worker preloads active bundle and ignores unrelated caches and private APIs",async()=>{
  const events={},removed=[];
  const ctx=vm.createContext({URL,self:{registration:{scope:"https://site.test/RepPilot/"},clients:{claim(){}},addEventListener:(name,fn)=>events[name]=fn},
    caches:{keys:async()=>["other-app","reppilot-v11-8-138","reppilot-v"+JSON.parse(source("version.json")).version.replaceAll(".","-")],delete:k=>removed.push(k)}});
  vm.runInContext(source("sw.js"),ctx);
  const assets=vm.runInContext("ASSETS",ctx);
  for(const [,asset] of html.matchAll(/src="([a-z0-9-]+\.js\?[^"]+)"/g))assert.ok(assets.includes("./"+asset),asset);
  let done;
  events.activate({waitUntil:p=>{done=p}});
  await done;
  assert.deepEqual(removed,["reppilot-v11-8-138"]);
  events.fetch({request:{method:"GET",url:"https://example.supabase.co/rest/v1/workouts"},respondWith(){assert.fail()}});
});
test("weekly training volume uses the current Monday and actual reps",()=>{
  const r=boot({},'alice',['exercise-catalog.js']);
  r(source('history-simple-feature.js').replace('  function renderDetail() {','  window.volumeTest=weeklyVolume; function renderDetail() {'));
  const markup=r('volumeTest(["2026-12-20","2026-12-21"].map(day=>({finishedAt:day+"T10:00:00",exercises:[{name:"Brustpresse",sets:[{weight:50,reps:7,done:true}]}]})),new Date("2026-12-21T11:00:00"))');
  assert.match(markup,/Brust · 1 Satz/);
  assert.match(markup,/350 kg/);
});
test("progression requires two sessions meeting all rep targets",()=>{
  const r=boot();
  r(source("progression-feature.js").replace("  const renderProgression =","  window.testRec=recommendationFor; const renderProgression ="));
  r('start("custom-test");function logTraining(day,reps){save([{startedAt:"2026-12-"+day,title:"Test",exercises:[{name:"Brustpresse",sets:[8,8,reps].map(n=>({weight:50,reps:n,done:true}))}]}])}');
  assert.equal(r("logTraining(11,7);logTraining(12,7);testRec(current()).type"),"down");
  assert.equal(r("logTraining(13,8);testRec(current()).type"),"hold");
  assert.equal(r("logTraining(14,8);testRec(current()).target"),52.5);
});
test("run resumes from start time and stopped duration survives reload",()=>{
  const data={};
  function withRun(){
    const r=boot(data);
    r('window.callbacks=[];window.addEventListener=(n,f)=>{if(n==="load")callbacks.push(f)}');
    r(source("run-feature.js").replace("  function ensureRunControls()","  window.track={startRunTracking,stopRunTracking,saveRunTracking};function ensureRunControls()"));
    r("callbacks.forEach(f=>f())");
    return r;
  }
  let r=withRun();
  r('openRun("easy");track.startRunTracking()');
  const first=r('JSON.parse(rpStore.getItem("run-draft")).uploadId');
  r=withRun();
  r("track.stopRunTracking()");
  assert.equal(r('JSON.parse(rpStore.getItem("run-draft")).stopped'),true);
  r=withRun();
  r('$("runDistance").value=6;track.saveRunTracking()');
  assert.equal(r("history()[0].uploadId"),first);
  assert.equal(r("history()[0].distanceKm"),6);
  assert.equal(r('rpStore.getItem("run-draft")'),null);
});
test("cloud results do not replace local target reps or duplicate pending rows",()=>{
  const r=boot({},'alice',['cloud-history-feature.js']);
  r('const row={uploadId:"same",pendingUpload:true,exercises:[{sets:[{done:true,weight:55,reps:7,targetReps:8}]}]};const result=RepPilotCloudHistory.mergeHistory([row],[{cloudId:"same"}])');
  assert.equal(r("result.length"),1);
  assert.equal(r("result[0].exercises[0].sets[0].targetReps"),8);
});
test("weight change survives cancellation before completing a set",()=>{
  const data={};
  const r=boot(data);
  r('start("custom-test");$("weightInput").value=61;updateCurrentWorkingWeight();discardWorkout()');
  assert.equal(boot(data)('start("custom-test");current().sets[0].weight'),61);
  assert.equal(boot(data,"bob")('start("custom-test");current().sets[0].weight'),50);
});
