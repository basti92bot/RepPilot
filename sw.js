const CACHE="reppilot-v12-0-2";
const VERSION="12.0.2";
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
  "dumbbell-lateral-raise.webp",
  "forearm-plank.webp",
  "glute-bridge.webp",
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
  "single-arm-cross-body-triceps-extension.webp",
  "single-leg-glute-bridge.webp",
  "split-squat.webp",
  "supine-leg-raise.webp",
  "wide-lat-pulldown.webp"
];
const EXERCISE_ASSET_OVERRIDES=[
  "./assets/exercises/v11.8.124/rope-triceps-pushdown.webp",
  "./assets/exercises/v11.8.122/bulgarian-split-squat.webp",
  "./assets/exercises/v12.0.2/hack-squat.webp",
  "./assets/exercises/v12.0.2/hip-abductor-machine.webp",
  "./assets/exercises/v12.0.2/hip-adductor-machine.webp",
  "./assets/exercises/v12.0.2/dead-bug.webp",
  "./assets/exercises/v12.0.2/glute-bridge-march.webp",
  "./assets/exercises/v12.0.2/single-arm-cable-lateral-raise.webp"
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
const TRAINING_ASSETS=TRAINING_ASSET_FILES.map(file=>file==="slow-step-down.webp"?"./assets/exercises/v12.0.2/slow-step-down.webp":"./assets/exercises/v11.8.122/"+file);
const STRETCH_ASSETS=["./assets/exercises/v12.0.2/stretch-glute.webp","./assets/exercises/v12.0.2/stretch-lower-back.webp","./assets/exercises/v12.0.2/stretch-upper-back.webp"];
const ALL_EXERCISE_ASSETS=[...new Set([...EXERCISE_ASSETS,...TRAINING_ASSETS,...STRETCH_ASSETS])];
const ASSETS=[
  "./training-images-feature.js?v=12.0.2",
  "./training-image-manifest.json",
  "./stretch-anatomy-v11.7.2.png?v=11.8.30",
  "./install.html",
  "./index.html",
  "./styles.css?v=12.0.2",
  "./header-fix.css?v=12.0.2",
  "./manifest.json?v=12.0.2",
  "./icon-192.png?v=12.0.2",
  "./icon-512.png?v=12.0.2",
  "./reppilot-muscleman-logo-v11.8.26.png?v=12.0.2",
  "./reppilot-logo-old-stable.png?v=11.8.27",
  "./auth.js?v=12.0.2",
  "./storage-bridge.js?v=12.0.2",
  "./training-sync.js?v=12.0.2",
  "./app.js?v=12.0.2",
  "./cloud-history-feature.js?v=12.0.2",
  "./workout-fix.js?v=12.0.2",
  "./run-feature.js?v=12.0.2",
  "./run-dashboard-feature.js?v=12.0.2",
  "./history-simple-feature.js?v=12.0.2",
  "./profile-feature.js?v=12.0.2",
  "./app-tour-feature.js?v=12.0.2",
  "./apple-health-feature.js?v=12.0.2",
  "./shortcut-health-feature.js?v=12.0.2",
  "./bodyweight-auto.js?v=12.0.2",
  "./training-plan-feature.js?v=12.0.2",
  "./home-plan-card-hide.js?v=12.0.2",
  "./home-workout-feature.js?v=12.0.2",
  "./training-hub-feature.js?v=12.0.2",
  "./onboarding-feature.js?v=12.0.2",
  "./progression-feature.js?v=12.0.2",
  "./stretch-routine-feature.js?v=12.0.2",
  "./timer-sound-feature.js?v=12.0.2",
  "./navigation-fix.js?v=12.0.2",
  "./workout-sticky-actions.js?v=12.0.2",
  "./viewport-layout-fix.js?v=12.0.2",
  "./day-exercise-overview.js?v=12.0.2",
  "./pushup-feature.js?v=12.0.2",
  "./plan-title-fix.js?v=12.0.2",
  "./strength-test-feature.js?v=12.0.2",
  "./battle-feature.js?v=12.0.2",
  "./reset-feature.js?v=12.0.2",
  "./training-plan-quality-feature.js?v=12.0.2",
  "./exercise-images-feature.js?v=12.0.2",
  "./exercise-catalog.js?v=12.0.2",
  "./custom-plan-store.js?v=12.0.2",
  "./plan-editor-feature.js?v=12.0.2",
  "./update-feature.js?v=12.0.2"
];

self.addEventListener("install",event=>{
  self.skipWaiting();
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    const required=ASSETS.filter(asset=>/\.(?:js|css|html)(?:\?|$)/.test(asset)&&asset!=="./install.html");
    await cache.addAll(required);
    await Promise.allSettled(ASSETS.filter(asset=>!required.includes(asset)).map(asset=>cache.add(asset)));
    await Promise.allSettled(["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"].map(asset=>cache.add(asset)));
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