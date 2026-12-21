(() => {
  const VERSION = "11.8.69";
  const STABLE_HISTORY_KEY = "reppilot-history";
  const HISTORY_PREFIX = "reppilot-history";
  const STRENGTH_KEY = "reppilot-strength-tests-v1";
  const STRENGTH_STATE_KEY = "reppilot-strength-test-state-v2";
  const BACKUP_KEY = "reppilot-training-data-backup-v1";
  const RESET_AT_KEY = "reppilot-training-reset-at";
  const SYNC_META_KEYS = [
    "reppilot-last-cloud-sync",
    "reppilot-cloud-history-sync-v1",
    "reppilot-apple-health-sync"
  ];

  // Keep the namespace fixed for the lifetime of the page, including async callbacks.
  let owner = "";
  try {
    owner = JSON.parse(localStorage.getItem("sb-tpuufwcywwhrggfptzpi-auth-token"))?.user?.id || "";
  } catch {}
  const prefix = "rp12:" + (owner || "guest") + ":";
  const keys = () => Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>k.slice(prefix.length));
  const store = window.rpStore = {owner, key:i=>keys()[i], get length(){return keys().length}};
  function nativeGet(key){return localStorage.getItem(prefix+key)}
  function nativeSet(key,value){localStorage.setItem(prefix+key,value)}
  function nativeRemove(key){localStorage.removeItem(prefix+key)}
  let destructiveWriteAllowed = false;

  const parseArray = raw => {
    if (!raw) return [];
    try {
      const value = JSON.parse(raw);
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };

  const parseObject = raw => {
    if (!raw) return {};
    try {
      const value = JSON.parse(raw);
      return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch {
      return {};
    }
  };

  const normalizeExerciseName = name => {
    const map = {
      "Cross Body Cable Extension":"Einarmiger Trizeps am Kabelzug",
      "Overhead Cable Extension":"Überkopf-Trizepsstrecken am Kabelzug",
      "Seil-Pushdown":"Trizepsdrücken am Seilzug",
      "Trizepsdrücken Seil":"Trizepsdrücken am Seilzug",
      "Incline Curls":"Schrägbank-Curls",
      "Reverse Butterfly am Kabel":"Reverse Butterfly am Kabelzug",
      "Preacher Curls":"Scott-Curls",
      "Hanging Leg Raises":"Hängendes Beinheben",
      "Seitheben Kabel":"Seitheben am Kabelzug",
      "Fliegende am Kabelzug":"Kabel-Flys",
      "Bauchpresse an der Maschine":"Crunch-Maschine"
    };
    return map[String(name || "")] || String(name || "");
  };

  const historyIdentity = entry => {
    if (entry?.healthkitUuid) return `health:${entry.healthkitUuid}`;
    if (entry?.uploadId) return `upload:${entry.uploadId}`;
    if (entry?.cloudId) return `cloud:${entry.cloudId}`;
    const type = entry?.type === "run" ? "run" : "strength";
    const started = entry?.startedAt || entry?.finishedAt || "";
    if (type === "run") {
      return `run:${started}:${Number(entry?.distanceKm || 0).toFixed(3)}:${Math.round(Number(entry?.durationSeconds || 0))}`;
    }
    return `strength:${started}:${String(entry?.title || entry?.id || "")}`;
  };

  const mergeHistory = (older, newer) => {
    const map = new Map();
    for (const entry of Array.isArray(older) ? older : []) {
      map.set(historyIdentity(entry), entry);
    }
    for (const entry of Array.isArray(newer) ? newer : []) {
      const id = historyIdentity(entry);
      const previous = map.get(id);
      map.set(id, previous && entry && typeof previous === "object" && typeof entry === "object"
        ? { ...previous, ...entry }
        : entry);
    }
    return [...map.values()].sort((a,b) => {
      const ta = Date.parse(a?.finishedAt || a?.startedAt || "") || 0;
      const tb = Date.parse(b?.finishedAt || b?.startedAt || "") || 0;
      return ta - tb;
    });
  };

  const strengthIdentity = row => {
    const exercise = normalizeExerciseName(row?.exercise);
    return `${row?.date || ""}|${exercise}|${row?.mode || ""}`;
  };

  const mergeStrength = (older, newer) => {
    const map = new Map();
    for (const row of Array.isArray(older) ? older : []) map.set(strengthIdentity(row), row);
    for (const row of Array.isArray(newer) ? newer : []) {
      const normalized = row && typeof row === "object" && row.exercise
        ? { ...row, exercise: normalizeExerciseName(row.exercise) }
        : row;
      map.set(strengthIdentity(normalized), normalized);
    }
    return [...map.values()].sort((a,b) => {
      const ta = Date.parse(a?.date || "") || 0;
      const tb = Date.parse(b?.date || "") || 0;
      return ta - tb;
    });
  };

  const normalizeHistoryKey = key =>
    typeof key === "string" && key.startsWith(HISTORY_PREFIX)
      ? STABLE_HISTORY_KEY
      : key;

  const rawHistoryKeys = () => {
    const keys = [];
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (key && key.startsWith(HISTORY_PREFIX)) keys.push(key);
    }
    if (!keys.includes(STABLE_HISTORY_KEY)) keys.unshift(STABLE_HISTORY_KEY);
    return keys;
  };

  const readBackup = () => {
    try {
      const value = JSON.parse(nativeGet(BACKUP_KEY) || "{}");
      return value && typeof value === "object" ? value : {};
    } catch {
      return {};
    }
  };

  const writeBackup = () => {
    try{persistBackup()}catch(error){console.warn("Lokales Zweitbackup fehlgeschlagen",error?.name)}
  };
  const persistBackup = () => {
    if (destructiveWriteAllowed) return;
    const historyRows = parseArray(nativeGet(STABLE_HISTORY_KEY));
    const strengthRows = parseArray(nativeGet(STRENGTH_KEY));
    const strengthState = parseObject(nativeGet(STRENGTH_STATE_KEY));
    const existing = readBackup();
    const mergedHistory = mergeHistory(existing.history || [], historyRows);
    const mergedStrength = mergeStrength(existing.strengthTests || [], strengthRows);
    const mergedStrengthState = { ...(existing.strengthState || {}), ...strengthState };
    if (!mergedHistory.length && !mergedStrength.length && !existing.updatedAt) return;
    nativeSet(BACKUP_KEY, JSON.stringify({
      schema: 1,
      version: VERSION,
      updatedAt: new Date().toISOString(),
      history: mergedHistory,
      strengthTests: mergedStrength,
      strengthState: mergedStrengthState
    }));
  };

  const restoreAndMigrate = () => {
    try {
      const backup = readBackup();
      let mergedHistory = Array.isArray(backup.history) ? backup.history : [];
      for (const key of rawHistoryKeys()) {
        mergedHistory = mergeHistory(mergedHistory, parseArray(nativeGet(key)));
      }
      if (mergedHistory.length) {
        nativeSet(STABLE_HISTORY_KEY, JSON.stringify(mergedHistory));
      }

      const currentStrength = parseArray(nativeGet(STRENGTH_KEY));
      const mergedStrength = mergeStrength(backup.strengthTests || [], currentStrength);
      if (mergedStrength.length) {
        nativeSet(STRENGTH_KEY, JSON.stringify(mergedStrength));
      }
      const currentStrengthState = parseObject(nativeGet(STRENGTH_STATE_KEY));
      const mergedStrengthState = { ...(backup.strengthState || {}), ...currentStrengthState };
      if (Object.keys(mergedStrengthState).length) {
        nativeSet(STRENGTH_STATE_KEY, JSON.stringify(mergedStrengthState));
      }
      writeBackup();
    } catch (error) {
      console.warn("RepPilot Trainingsdaten-Migration fehlgeschlagen", error);
    }
  };

  // Old installations stored records without an owner. Never upload them implicitly.
  const legacyKeys = () => Object.keys(localStorage).filter(k=>k.startsWith(HISTORY_PREFIX) ||
    [BACKUP_KEY,STRENGTH_KEY,STRENGTH_STATE_KEY,"reppilot-working-weights-v1","reppilot-weight-history","reppilot-user-profile","reppilot-selected-training-plan"].includes(k));
  store.offerImport = session => {
    const button=document.getElementById("rpImport");
    if(!button || !owner || session?.user?.id!==owner || session.user.user_metadata?.reppilot_test ||
       localStorage.getItem("rp12-import-owner") || !legacyKeys().length)return;
    button.hidden=false;
    button.onclick=()=>{
      if(!confirm("Gehören ALLE alten Trainingsdaten auf diesem Gerät zu "+session.user.email+"? Kraftmessungen werden mit diesem Konto synchronisiert. Bei gemeinsam genutzten Geräten nur eindeutig eigene Daten übernehmen."))return;
      if(localStorage.getItem("rp12-import-owner"))return;
      try{
        const backup=parseObject(localStorage.getItem(BACKUP_KEY));
        let rows=backup.history||[];
        for(const key of legacyKeys()){
          if(key.startsWith(HISTORY_PREFIX))rows=mergeHistory(rows,parseArray(localStorage.getItem(key)));
          else if(![BACKUP_KEY,STRENGTH_KEY,STRENGTH_STATE_KEY].includes(key)&&!nativeGet(key))nativeSet(key,localStorage.getItem(key));
        }
        const combined=window.RepPilotCloudHistory.mergeHistory(rows,parseArray(nativeGet(STABLE_HISTORY_KEY)));
        nativeSet(STABLE_HISTORY_KEY,JSON.stringify(combined));
        store.setItem(STRENGTH_KEY,JSON.stringify(mergeStrength(backup.strengthTests,parseArray(localStorage.getItem(STRENGTH_KEY)))));
        store.setItem(STRENGTH_STATE_KEY,JSON.stringify({...backup.strengthState,...parseObject(localStorage.getItem(STRENGTH_STATE_KEY)),...parseObject(nativeGet(STRENGTH_STATE_KEY))}));
        writeBackup();
        localStorage.setItem("rp12-import-owner",owner);
        location.reload();
      }catch{alert("Übernahme unvollständig. Die ursprünglichen Daten bleiben erhalten. Bitte Speicherplatz prüfen.")}
    };
  };
  restoreAndMigrate();

  store.getItem = function(key) {
    return nativeGet(normalizeHistoryKey(key));
  };

  store.setItem = function(key, value) {
    const normalizedKey = normalizeHistoryKey(key);
    if (destructiveWriteAllowed) {
      return nativeSet(normalizedKey, value);
    }

    if (normalizedKey === STABLE_HISTORY_KEY) {
      const existing = parseArray(nativeGet(STABLE_HISTORY_KEY));
      const incoming = parseArray(value);
      if (existing.length || incoming.length) {
        const merged = mergeHistory(existing, incoming);
        const result = nativeSet(STABLE_HISTORY_KEY, JSON.stringify(merged));
        writeBackup();
        return result;
      }
    }

    if (normalizedKey === STRENGTH_KEY) {
      const existing = parseArray(nativeGet(STRENGTH_KEY));
      const incoming = parseArray(value);
      if (existing.length || incoming.length) {
        const merged = mergeStrength(existing, incoming);
        const result = nativeSet(STRENGTH_KEY, JSON.stringify(merged));
        writeBackup();
        return result;
      }
    }

    if (normalizedKey === STRENGTH_STATE_KEY) {
      const existing = parseObject(nativeGet(STRENGTH_STATE_KEY));
      const incoming = parseObject(value);
      const result = nativeSet(STRENGTH_STATE_KEY, JSON.stringify({ ...existing, ...incoming }));
      writeBackup();
      return result;
    }

    return nativeSet(normalizedKey, value);
  };

  store.removeItem = function(key) {
    const normalizedKey = normalizeHistoryKey(key);
    if (!destructiveWriteAllowed &&
        (normalizedKey === STABLE_HISTORY_KEY || normalizedKey === STRENGTH_KEY || normalizedKey === STRENGTH_STATE_KEY || normalizedKey === BACKUP_KEY)) {
      console.warn(`RepPilot schützt Trainingsdaten vor automatischem Löschen: ${normalizedKey}`);
      return;
    }
    return nativeRemove(normalizedKey);
  };

  function resetLocalTrainingData() {
    destructiveWriteAllowed = true;
    for(const key of ["draft","run-draft","reppilot-working-weights-v1","reppilot-battle-test-exercises-v1"]) nativeRemove(key);
    try {
      for (const key of rawHistoryKeys()) nativeRemove(key);
      nativeRemove(STABLE_HISTORY_KEY);
      nativeRemove(STRENGTH_KEY);
      nativeRemove(STRENGTH_STATE_KEY);
      nativeRemove(BACKUP_KEY);
      SYNC_META_KEYS.forEach(key => nativeRemove(key));
      nativeSet(RESET_AT_KEY, new Date().toISOString());
    } finally {
      destructiveWriteAllowed = false;
    }
    return true;
  }

  function snapshot() {
    return {
      history: parseArray(nativeGet(STABLE_HISTORY_KEY)),
      strengthTests: parseArray(nativeGet(STRENGTH_KEY)),
      strengthState: parseObject(nativeGet(STRENGTH_STATE_KEY)),
      backup: readBackup()
    };
  }

  window.RepPilotTrainingDataPersistence = {
    version: VERSION,
    historyKey: STABLE_HISTORY_KEY,
    strengthKey: STRENGTH_KEY,
    strengthStateKey: STRENGTH_STATE_KEY,
    backupKey: BACKUP_KEY,
    resetLocalTrainingData,
    snapshot,
    refreshBackup: writeBackup
  };
})();