(() => {
  "use strict";
  // Save the outbox flag and the result in one local write. A timeout never creates a new UUID.
  let running=null, retry=null, delay=5000, paused=false;
  const pending=()=>history().filter(row=>row.uploadId && row.pendingUpload);
  function status(message){
    document.getElementById("syncStatus").textContent=message;
  }
  function commit(row){
    try{
      save([{...row,pendingUpload:true}]);
    }catch(error){
      if(!history().some(r=>r.uploadId===row.uploadId)){
        alert("Speichern fehlgeschlagen. Bitte Speicherplatz freigeben und erneut speichern.");
        return false;
      }
    }
    flush();
    return true;
  }
  async function send(){
    const client=window.repPilotSupabase;
    const owner=rpStore.owner;
    if(!owner||!client||!navigator.onLine){
      status("Nur lokal · "+pending().length+" ausstehend");
      return;
    }
    let failed=false;
    const recent=history().some(row=>row.uploadId);
    if(!recent){status("Keine offenen Uploads");return}
    for(const entry of pending()){
      if(paused)return;
      try{
        status("Synchronisiere …");
        const {data,error}=await client.rpc("save_training_v12",{owner_id:owner,entry})
          .abortSignal(AbortSignal.timeout(20000));
        if(error||data!==entry.uploadId)throw error||new Error("Fehlende Bestätigung");
        const current=history().find(r=>r.uploadId===entry.uploadId);
        if(current&&!paused)save([{...current,pendingUpload:false}]);
      }catch(error){
        console.warn("Training bleibt vorgemerkt",error?.code||error?.name);
        failed=true;
      }
    }
    if(paused)return;
    const count=pending().length;
    status(count?count+" ausstehend · erneut versuchen":"Keine offenen Uploads");
    if(count){
      retry=setTimeout(flush,failed?delay:0);
      if(failed)delay=Math.min(300000,delay*2);
    }else delay=5000;
  }
  function flush(){
    if(paused||running)return running;
    clearTimeout(retry);
    running=send().finally(()=>{running=null});
    return running;
  }
  window.RepPilotSync={commit,flush,async pause(){paused=true;clearTimeout(retry);await running},
    resume(){paused=false;flush()}};
  document.getElementById("syncStatus").onclick=flush;
  window.addEventListener("online",flush);
  window.addEventListener("offline",flush);
  window.addEventListener("load",flush);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)flush()});
})();
