const CACHE="reppilot-v11-8-139";
const VERSION="11.8.139";
const EXERCISE_ASSET_FILES=[
  "abdominal-crunch-machine.webp",
  "bird-dog.webp",
  "bodyweight-calf-raise.webp",
  "bodyweight-squat.webp",
  "cable-chest-fly.webp",
  "cable-reverse-fly.webp",
  "chest-press.webp",
  "chest-supported-dumbbell-row.webp",
  "close-grip-pushup.webp",
  "dead-bug.webp",
  "dumbbell-lateral-raise.webp",
  "forearm-plank.webp",
  "glute-bridge.webp",
  "glute-bridge-march.webp",
  "hammer-curl.webp",
  "hanging-leg-raise.webp",
  "incline-dumbbell-curl.webp",
  "incline-dumbbell-press.webp",
  "kneeling-torso-rotation-machine.webp",
  "lateral-raise-machine.webp",
  "leg-curl.webp",
  "leg-extension.webp",
  "leg-press.webp",
  "machine-calf-raise.webp",
  "mountain-climber.webp",
  "neutral-grip-lat-pulldown.webp",
  "overhead-cable-triceps-extension.webp",
  "pike-pushup.webp",
  "preacher-curl.webp",
  "prone-back-extension.webp",
  "prone-snow-angel.webp",
  "prone-y-t-raise.webp",
  "pushup.webp",
  "reverse-lunge.webp",
  "shoulder-press-machine.webp",
  "side-plank.webp",
  "single-arm-cable-lateral-raise.webp",
  "single-arm-cross-body-triceps-extension.webp",
  "single-leg-glute-bridge.webp",
  "split-squat.webp",
  "supine-leg-raise.webp",
  "wide-lat-pulldown.webp"
];
const EXERCISE_ASSET_OVERRIDES=["./assets/exercises/v11.8.124/rope-triceps-pushdown.webp",
  "./assets/exercises/v11.8.122/bulgarian-split-squat.webp",
  "./assets/exercises/v11.8.134/hack-squat.svg",
  "./assets/exercises/v11.8.134/hip-abductor-machine.svg",
  "./assets/exercises/v11.8.134/hip-adductor-machine.svg"
];
const EXERCISE_ASSETS=[...EXERCISE_ASSET_FILES.map(file=>"./assets/exercises/v11.8.120/"+file),...EXERCISE_ASSET_OVERRIDES];
const TRAINING_ASSET_FILES=[
  "short-foot.webp",
  "knee-to-wall.webp",
  "wall-tibialis-raise.webp",
  "single-leg-calf-raise.webp",
  "single-leg-knee-drive.webp",
  "reverse-lunge-knee-drive.webp",
  "single-leg-deadlift.webp",
  "suitcase-march.webp",
  "wall-sit.webp",
  "goblet-squat.webp",
  "slow-step-down.webp",
  "lateral-lunge.webp",
  "skater-jump.webp",
  "bulgarian-split-squat.webp",
  "feet-elevated-side-plank.webp"
];
const TRAINING_ASSETS=TRAINING_ASSET_FILES.map(file=>"./assets/exercises/v11.8.122/"+file);
const ALL_EXERCISE_ASSETS=[...EXERCISE_ASSETS,...TRAINING_ASSETS];
const ASSETS=[
  "./training-images-feature.js?v=11.8.139",
  "./training-image-manifest.json",
  "./install.html",
  "./index.html",
  "./styles.css?v=11.8.139",
  "./header-fix.css?v=11.8.139",
  "./manifest.json?v=11.8.139",
  "./icon-192.png?v=11.8.139",
  "./icon-512.png?v=11.8.139",
  "./reppilot-muscleman-logo-v11.8.26.png?v=11.8.139",
  "./reppilot-logo-old-stable.png?v=11.8.27",
  "./auth.js?v=11.8.139",
  "./storage-bridge.js?v=11.8.69",
  "./app.js?v=11.8.139",
  "./cloud-history-feature.js?v=11.8.139",
  "./workout-fix.js?v=11.8.70",
  "./run-feature.js?v=11.8.139",
  "./run-dashboard-feature.js?v=11.8.34",
  "./history-simple-feature.js?v=11.8.139",
  "./profile-feature.js?v=11.8.139",
  "./app-tour-feature.js?v=11.8.139",
  "./apple-health-feature.js?v=11.8.139",
  "./shortcut-health-feature.js?v=11.8.139",
  "./bodyweight-auto.js?v=11.8.58",
  "./training-plan-feature.js?v=11.8.139",
  "./home-plan-card-hide.js?v=11.8.139",
  "./personal-records-feature.js?v=11.8.71",
  "./home-workout-feature.js?v=11.8.58",
  "./training-hub-feature.js?v=11.8.139",
  "./onboarding-feature.js?v=11.8.58",
  "./progression-feature.js?v=11.8.139",
  "./stretch-routine-feature.js?v=11.8.139",
  "./timer-sound-feature.js?v=11.8.58",
  "./navigation-fix.js?v=11.8.58",
  "./workout-sticky-actions.js?v=11.8.139",
  "./viewport-layout-fix.js?v=11.8.139",
  "./day-exercise-overview.js?v=11.8.58",
  "./pushup-feature.js?v=11.8.58",
  "./plan-title-fix.js?v=11.8.58",
  "./strength-test-feature.js?v=11.8.139",
  "./battle-feature.js?v=11.8.139",
  "./reset-feature.js?v=11.8.139",
  "./training-plan-quality-feature.js?v=11.8.139",
  "./exercise-images-feature.js?v=11.8.139",
  "./exercise-catalog.js?v=11.8.139",
  "./custom-plan-store.js?v=11.8.139",
  "./plan-editor-feature.js?v=11.8.139",
  "./update-feature.js?v=11.8.139"
];

self.addEventListener("install",event=>{
  self.skipWaiting();
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await Promise.all(ASSETS.map(asset=>cache.add(asset)));
    for(let start=0;start<ALL_EXERCISE_ASSETS.length;start+=4){
      await Promise.all(ALL_EXERCISE_ASSETS.slice(start,start+4).map(asset=>cache.add(asset)));
    }
  })());
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith("reppilot-v")&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

// Cache public static resources only, never authenticated API responses.
const SDK_URL="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET")return;
  const url=new URL(request.url),scope=new URL(self.registration.scope);
  const local=url.origin===scope.origin&&url.pathname.startsWith(scope.pathname);
  const sdk=url.href===SDK_URL;
  if((!local&&!sdk)||request.headers.has("authorization")||request.headers.has("apikey"))return;
  if(sdk){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{
        const fresh=await fetch(request);
        if(fresh.ok||fresh.type==="opaque")await cache.put(request,fresh.clone()).catch(()=>{});
        return fresh;
      }catch{return(await cache.match(request))||Response.error();}
    })());
    return;
  }
  const relative=url.pathname.slice(scope.pathname.length);
  if(relative==="version.json")return;
  if(request.mode==="navigate"){
    const fallback=relative===""||relative==="index.html"?"./index.html":relative==="install.html"?"./install.html":null;
    if(!fallback)return;
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try{
        const fresh=await fetch(request,{cache:"no-store"});
        if(fresh.ok)await cache.put(fallback,fresh.clone()).catch(()=>{});
        return fresh;
      }catch{return(await cache.match(fallback))||Response.error();}
    })());
    return;
  }
  const exercise=url.pathname.startsWith(new URL("./assets/exercises/",scope).pathname);
  const publicAsset=ASSETS.some(asset=>new URL(asset,scope).pathname===url.pathname)||
    /\.(?:png|webp|svg|jpg|jpeg|gif|woff2|css|js|json)$/i.test(relative);
  if(!publicAsset)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(exercise){
      const cached=await cache.match(request,{ignoreSearch:true});
      if(cached)return cached;
    }
    try{
      const fresh=await fetch(request,{cache:"no-store"});
      if(fresh.ok)await cache.put(request,fresh.clone()).catch(()=>{});
      return fresh;
    }catch{return(await cache.match(request))||Response.error();}
  })());
});
