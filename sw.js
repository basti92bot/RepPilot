const CACHE="reppilot-v12-0-1";
const VERSION="12.0.1";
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
  "./training-images-feature.js?v=12.0.1",
  "./training-image-manifest.json",
  "./install.html",
  "./index.html",
  "./styles.css?v=12.0.1",
  "./header-fix.css?v=12.0.1",
  "./manifest.json?v=12.0.1",
  "./icon-192.png?v=12.0.1",
  "./icon-512.png?v=12.0.1",
  "./reppilot-muscleman-logo-v11.8.26.png?v=12.0.1",
  "./reppilot-logo-old-stable.png?v=11.8.27",
  "./auth.js?v=12.0.1",
  "./storage-bridge.js?v=12.0.1",
  "./training-sync.js?v=12.0.1",
  "./app.js?v=12.0.1",
  "./cloud-history-feature.js?v=12.0.1",
  "./workout-fix.js?v=12.0.1",
  "./run-feature.js?v=12.0.1",
  "./run-dashboard-feature.js?v=12.0.1",
  "./history-simple-feature.js?v=12.0.1",
  "./profile-feature.js?v=12.0.1",
  "./app-tour-feature.js?v=12.0.1",
  "./apple-health-feature.js?v=12.0.1",
  "./shortcut-health-feature.js?v=12.0.1",
  "./bodyweight-auto.js?v=12.0.1",
  "./training-plan-feature.js?v=12.0.1",
  "./home-plan-card-hide.js?v=12.0.1",
  "./home-workout-feature.js?v=12.0.1",
  "./training-hub-feature.js?v=12.0.1",
  "./onboarding-feature.js?v=12.0.1",
  "./progression-feature.js?v=12.0.1",
  "./stretch-routine-feature.js?v=12.0.1",
  "./timer-sound-feature.js?v=12.0.1",
  "./navigation-fix.js?v=12.0.1",
  "./workout-sticky-actions.js?v=12.0.1",
  "./viewport-layout-fix.js?v=12.0.1",
  "./day-exercise-overview.js?v=12.0.1",
  "./pushup-feature.js?v=12.0.1",
  "./plan-title-fix.js?v=12.0.1",
  "./strength-test-feature.js?v=12.0.1",
  "./battle-feature.js?v=12.0.1",
  "./reset-feature.js?v=12.0.1",
  "./training-plan-quality-feature.js?v=12.0.1",
  "./exercise-images-feature.js?v=12.0.1",
  "./exercise-catalog.js?v=12.0.1",
  "./custom-plan-store.js?v=12.0.1",
  "./plan-editor-feature.js?v=12.0.1",
  "./update-feature.js?v=12.0.1"
];

self.addEventListener("install",event=>{
  self.skipWaiting();
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    const required=ASSETS.filter(asset=>/\.(?:js|css|html)(?:\?|$)/.test(asset)&&asset!=="./install.html");
    await cache.addAll(required);
    await Promise.allSettled(ASSETS.filter(asset=>!required.includes(asset)).map(asset=>cache.add(asset)));
    await Promise.allSettled(["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2","./stretch-images-v11.8.30.js?v=11.8.30"].map(asset=>cache.add(asset)));
    for(let start=0;start<ALL_EXERCISE_ASSETS.length;start+=4){
      await Promise.allSettled(ALL_EXERCISE_ASSETS.slice(start,start+4).map(asset=>cache.add(asset)));
    }
  })());
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>/^reppilot-v[0-9-]+$/.test(key)&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  const sdk=url.href==="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  if(!sdk && (!url.href.startsWith(self.registration.scope)||event.request.headers.has("authorization")))return;
  if(url.pathname.endsWith("/version.json"))return;
  if(event.request.url.startsWith(new URL("./assets/exercises/",self.registration.scope).href)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const cached=await cache.match(event.request,{ignoreSearch:true});
      if(cached)return cached;
      const fresh=await fetch(event.request);
      if(fresh.ok)await cache.put(event.request,fresh.clone());
      return fresh;
    })());
    return;
  }
  if(event.request.mode==="navigate"){
    event.respondWith((async()=>{
      try{
        const fresh=await fetch(event.request,{cache:"no-store"});
        if(fresh.ok){const cache=await caches.open(CACHE);await cache.put("./index.html",fresh.clone());}
        return fresh;
      }catch{return(await (await caches.open(CACHE)).match("./index.html"))||Response.error();}
    })());
    return;
  }
  event.respondWith((async()=>{
    try{
      const fresh=await fetch(event.request,{cache:"no-store"});
      if(fresh.ok){const cache=await caches.open(CACHE);await cache.put(event.request,fresh.clone());}
      return fresh;
    }catch{return(await (await caches.open(CACHE)).match(event.request))||Response.error();}
  })());
});