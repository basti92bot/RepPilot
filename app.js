const WORKOUTS=[
{id:"push",day:1,dayName:"Montag",title:"Push + Beine",exercises:[
["Schrägbankdrücken",3,60],
["Beinpresse",3,120],
["Schulterpresse",3,35],
["Brustpresse",3,50],
["Seitheben Kabel",3,7.5],
["Kabel-Flys",2,20],
["Overhead Cable Extension",2,20],
["Seil-Pushdown",2,25],
["Crunch-Maschine",3,30]
]},
{id:"pull-legs",day:3,dayName:"Mittwoch",title:"Pull + Beine",exercises:[
["Beinpresse",3,120],
["Brustgestütztes Rudern",3,50],
["Beinstrecker",3,40],
["Latzug neutral",3,55],
["Beinbeuger",3,40],
["Reverse Butterfly am Kabel",2,10],
["Incline Curls",2,12],
["Wadenheben",3,60],
["Hanging Leg Raises",2,0]
]},
{id:"upper-hypertrophy",day:5,dayName:"Freitag",title:"Oberkörper + Beine",exercises:[
["Beinbeuger",3,40],
["Schrägbankdrücken leicht",3,50],
["Latzug breit",3,50],
["Seitheben",2,8],
["Brustgestütztes Rudern",3,45],
["Hammercurls",2,12],
["Cross Body Cable Extension",2,10],
["Wadenheben",2,60],
["Liegestütze bis Maximum",2,0],
["Crunch-Maschine",2,30]
]}
];
const WEEK=[
{day:1,dayName:"Montag",title:"Push + Beine",type:"strength",workoutId:"push",meta:"Brust, Schulter, Trizeps, Quadrizeps · ca. 55–65 Min."},
{day:2,dayName:"Dienstag",title:"Intervalltraining Laufband",type:"run",runId:"interval",meta:"37 Minuten · 1 % Steigung"},
{day:3,dayName:"Mittwoch",title:"Pull + Beine",type:"strength",workoutId:"pull-legs",meta:"Rücken, Beine, Bizeps · ca. 55–65 Min."},
{day:4,dayName:"Donnerstag",title:"Lockerer Dauerlauf",type:"run",meta:"Ruhiges Gesprächstempo"},
{day:5,dayName:"Freitag",title:"Oberkörper + Beine",type:"strength",workoutId:"upper-hypertrophy",meta:"Oberkörper, Beinbeuger, Waden · ca. 55–65 Min."},
{day:6,dayName:"Samstag",title:"Rest Day",type:"rest",meta:"Spaziergang oder Mobility"},
{day:0,dayName:"Sonntag",title:"Rest Day",type:"rest",meta:"Erholung und Vorbereitung"}];
const RUN_PLANS={interval:{title:"Intervalltraining Laufband",meta:"37 Minuten · 1 % Steigung",intro:"Die schnellen Abschnitte liegen knapp über dem Zieltempo für 6 km unter 35 Minuten.",steps:[
["Einlaufen","8 Minuten","7,0–7,5 km/h"],["Schnelles Intervall","6 × 2 Minuten","10,5 km/h"],["Lockere Pause","nach jedem Intervall 2 Minuten","7,0–7,5 km/h"],["Auslaufen","5 Minuten","6,0–6,5 km/h"]],note:"Wenn alle sechs Intervalle sauber gehen, beim nächsten Mal auf 10,7 km/h erhöhen."}};
const TIPS={"Schrägbankdrücken leicht":"Kontrolliert absenken und mit 1–2 Wiederholungen Reserve trainieren.",
"Schrägbankdrücken":"Schulterblätter hinten lassen und Brust stolz halten.","Brustgestütztes Rudern":"Mit den Ellenbogen ziehen, nicht mit den Händen.","Brustpresse":"Nicht komplett durchdrücken, Spannung halten.","Latzug neutral":"Zur oberen Brust ziehen.","Schulterpresse":"Bauch fest und kein Hohlkreuz.","Seitheben Kabel":"Ellenbogen führen und Schulter unten lassen.","Face Pulls":"Zum Gesicht ziehen und Hände nach außen führen.","Shrugs":"Schultern gerade hochziehen, nicht kreisen.","Seil-Pushdown":"Oberarme ruhig am Körper lassen und das Seil unten auseinanderziehen.","Overhead Cable Extension":"Ellenbogen eng neben dem Kopf halten und vollständig strecken.","Cross Body Cable Extension":"Oberarm fest halten und den Unterarm diagonal am Körper vorbei strecken.","Incline Curls":"Oberarme hinter dem Körper lassen und ohne Schwung curlen.","Preacher Curls":"Oberarme fest auflegen und kontrolliert fast vollständig absenken.","Hanging Leg Raises":"Langsam absenken und nicht schwingen.","Beinpresse":"Knie folgen den Fußspitzen.","Beinbeuger":"Hüfte ruhig halten und die Fersen kontrolliert zum Gesäß ziehen.","Rumänisches Kreuzheben":"Rücken neutral, Hüfte nach hinten.","Beinstrecker":"Kontrolliert bewegen, oben nicht einrasten.","Wadenheben":"Oben halten, unten vollständig dehnen.","Adduktoren":"Langsam schließen und kontrolliert öffnen.","Abduktoren":"Ohne Schwung nach außen drücken.","Crunch-Maschine":"Aus dem Bauch einrollen.","Kabel-Flys":"Ellenbogen leicht gebeugt, kontrolliert schließen.","Latzug breit":"Zur oberen Brust ziehen.","Kabelrudern":"Brust raus, Schulterblätter zusammen.","Reverse Butterfly am Kabel":"Kabel über Kreuz greifen und aus der hinteren Schulter öffnen.","Seitheben":"Ellenbogen führen, nicht über Schulterhöhe.","Hammercurls":"Handgelenke gerade, nicht schwingen.","Liegestütze bis Maximum":"Saubere Technik vor Wiederholungszahl."};

const STRETCHES=[
{id:"calf",name:"Wade an der Wand",seconds:60,bilateral:true,sideA:"Linke Wade",sideB:"Rechte Wade",instruction:"Hinteres Bein strecken, Ferse fest am Boden lassen und den Oberkörper langsam nach vorne bewegen.",art:"calf"},
{id:"quad",name:"Oberschenkel vorne",seconds:60,bilateral:true,sideA:"Linkes Bein",sideB:"Rechtes Bein",instruction:"Fuß zum Gesäß ziehen, Knie nebeneinander halten und das Becken leicht nach vorne kippen.",art:"quad"},
{id:"hamstring",name:"Oberschenkel hinten",seconds:60,bilateral:true,sideA:"Linkes Bein",sideB:"Rechtes Bein",instruction:"Ein Bein nach vorne stellen, Hüfte nach hinten schieben und den Rücken lang halten.",art:"hamstring"},
{id:"hip",name:"Hüftbeuger",seconds:60,bilateral:true,sideA:"Linke Hüfte",sideB:"Rechte Hüfte",instruction:"Im Ausfallschritt das hintere Knie ablegen, Gesäß anspannen und das Becken leicht nach vorne schieben.",art:"hip"},
{id:"glute",name:"Gesäß",seconds:60,bilateral:true,sideA:"Linke Seite",sideB:"Rechte Seite",instruction:"Knöchel auf das andere Knie legen und mit geradem Rücken langsam nach vorne lehnen.",art:"glute"},
{id:"chest",name:"Brust und Schulter",seconds:60,bilateral:true,sideA:"Linke Seite",sideB:"Rechte Seite",instruction:"Arm an einer Wand ablegen und den Oberkörper langsam von der Wand wegdrehen.",art:"chest"},
{id:"plantar",name:"Plantarfaszie und Zehen",seconds:60,bilateral:true,sideA:"Linker Fuß",sideB:"Rechter Fuß",instruction:"Zehen an einer Wand aufstellen, Ferse am Boden lassen und das Knie langsam nach vorne schieben.",art:"plantar"},
{id:"ankle",name:"Sprunggelenk",seconds:60,bilateral:true,sideA:"Linkes Sprunggelenk",sideB:"Rechtes Sprunggelenk",instruction:"Fuß flach aufstellen und das Knie kontrolliert über die Zehen nach vorne führen. Ferse bleibt unten.",art:"ankle"}
];

const STRETCH_WORK_SECONDS=60;
const STRETCH_TRANSITION_SECONDS=30;
let stretchIndex=0;
let stretchMode="idle";
let stretchRemaining=0;
let stretchTimer=null;
let stretchPaused=false;
let stretchSideSwitched=false;

function stretchArt(type){
  const labels={calf:"Wade an der Wand",quad:"Oberschenkel vorne",hamstring:"Oberschenkel hinten",hip:"Hüftbeuger",glute:"Gesäß",chest:"Brust und Schulter",plantar:"Plantarfaszie und Zehen",ankle:"Sprunggelenk"};
  return `<span class="stretch-sprite stretch-sprite-${type}" role="img" aria-label="${labels[type]||"Dehnübung"}"></span>`;
  const commonStart = `<svg viewBox="0 0 360 240" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="skin" x1="0" x2="1"><stop offset="0" stop-color="#f2c7a5"/><stop offset="1" stop-color="#d99d78"/></linearGradient>
      <linearGradient id="shirt" x1="0" x2="1"><stop offset="0" stop-color="#1f2937"/><stop offset="1" stop-color="#374151"/></linearGradient>
      <linearGradient id="shorts" x1="0" x2="1"><stop offset="0" stop-color="#94a3b8"/><stop offset="1" stop-color="#64748b"/></linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-opacity=".16"/></filter>
    </defs>`;
  const commonEnd = `</svg>`;
  const scenes = {
    calf:`${commonStart}
      <rect x="292" y="24" width="10" height="190" rx="5" fill="#cbd5e1"/>
      <ellipse cx="178" cy="216" rx="118" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="164" cy="45" r="19" fill="url(#skin)"/>
        <path d="M151 65 Q165 57 179 67 L187 128 Q170 140 145 128 Z" fill="url(#shirt)"/>
        <path d="M156 80 L116 110" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M178 82 L236 102" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M236 102 L286 100" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M149 127 L117 196" stroke="url(#shorts)" stroke-width="19" stroke-linecap="round"/>
        <path d="M182 128 L244 195" stroke="url(#shorts)" stroke-width="19" stroke-linecap="round"/>
        <path d="M112 199 L92 211" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M244 197 L269 210" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M222 170 L248 198" stroke="#f59e0b" stroke-width="18" stroke-linecap="round" opacity=".75"/>
      </g>
      <path d="M225 148 C241 158 250 172 254 187" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Ferse bleibt unten</text>
    ${commonEnd}`,
    quad:`${commonStart}
      <ellipse cx="180" cy="216" rx="105" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="180" cy="42" r="19" fill="url(#skin)"/>
        <path d="M163 62 Q180 55 197 63 L203 126 Q180 139 158 126 Z" fill="url(#shirt)"/>
        <path d="M165 82 L128 105" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M195 82 L218 116" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M165 126 L151 202" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M195 126 L220 164" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M220 164 L244 118" stroke="url(#skin)" stroke-width="16" stroke-linecap="round"/>
        <path d="M242 118 L225 108" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M150 202 L132 211" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M194 137 L218 165" stroke="#f59e0b" stroke-width="19" stroke-linecap="round" opacity=".75"/>
      </g>
      <path d="M256 125 C247 145 232 161 219 169" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Knie nebeneinander</text>
    ${commonEnd}`,
    hamstring:`${commonStart}
      <ellipse cx="182" cy="216" rx="122" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="151" cy="48" r="19" fill="url(#skin)"/>
        <path d="M142 65 Q164 61 183 76 L209 122 Q192 140 168 135 L136 92 Z" fill="url(#shirt)"/>
        <path d="M156 82 L111 119" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M180 90 L232 110" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M173 135 L106 201" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M196 132 L284 200" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M103 202 L83 212" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M283 201 L307 211" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M203 146 L267 194" stroke="#f59e0b" stroke-width="18" stroke-linecap="round" opacity=".75"/>
      </g>
      <path d="M226 128 C242 140 255 151 266 170" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Rücken bleibt lang</text>
    ${commonEnd}`,
    hip:`${commonStart}
      <ellipse cx="182" cy="216" rx="122" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="177" cy="42" r="19" fill="url(#skin)"/>
        <path d="M160 62 Q178 56 195 64 L204 126 Q183 139 158 127 Z" fill="url(#shirt)"/>
        <path d="M166 83 L132 110" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M194 84 L223 109" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M166 126 L105 176" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M195 128 L252 178" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M104 176 L77 205" stroke="url(#skin)" stroke-width="16" stroke-linecap="round"/>
        <path d="M251 178 L278 205" stroke="url(#skin)" stroke-width="16" stroke-linecap="round"/>
        <path d="M72 208 L95 214" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M276 207 L301 213" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <ellipse cx="183" cy="132" rx="22" ry="18" fill="#f59e0b" opacity=".65"/>
      </g>
      <path d="M219 145 C205 151 192 154 180 154" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Becken nach vorn</text>
    ${commonEnd}`,
    glute:`${commonStart}
      <rect x="76" y="162" width="215" height="16" rx="8" fill="#cbd5e1"/>
      <ellipse cx="181" cy="216" rx="115" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="171" cy="43" r="19" fill="url(#skin)"/>
        <path d="M155 63 Q171 56 190 64 L201 129 Q179 142 155 128 Z" fill="url(#shirt)"/>
        <path d="M161 83 L132 119" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M193 83 L225 119" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M163 130 L113 163" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M195 130 L254 163" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M119 155 L176 164" stroke="url(#skin)" stroke-width="16" stroke-linecap="round"/>
        <path d="M176 164 L223 145" stroke="url(#skin)" stroke-width="16" stroke-linecap="round"/>
        <ellipse cx="173" cy="137" rx="24" ry="18" fill="#f59e0b" opacity=".65"/>
      </g>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Knöchel aufs Knie</text>
    ${commonEnd}`,
    chest:`${commonStart}
      <rect x="290" y="24" width="10" height="190" rx="5" fill="#cbd5e1"/>
      <ellipse cx="180" cy="216" rx="108" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="170" cy="42" r="19" fill="url(#skin)"/>
        <path d="M151 63 Q171 56 194 65 L202 129 Q178 142 151 127 Z" fill="url(#shirt)"/>
        <path d="M159 81 L112 110" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M193 81 L246 82" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M246 82 L286 82" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M162 128 L136 202" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M193 128 L224 202" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M133 202 L113 211" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M223 202 L244 211" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M188 72 L233 82" stroke="#f59e0b" stroke-width="18" stroke-linecap="round" opacity=".7"/>
      </g>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Oberkörper wegdrehen</text>
    ${commonEnd}`,
    plantar:`${commonStart}
      <rect x="290" y="24" width="10" height="190" rx="5" fill="#cbd5e1"/>
      <ellipse cx="180" cy="216" rx="112" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="166" cy="42" r="19" fill="url(#skin)"/>
        <path d="M149 62 Q167 56 187 64 L197 128 Q175 141 150 127 Z" fill="url(#shirt)"/>
        <path d="M157 82 L125 111" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M190 82 L223 111" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M160 128 L129 199" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M189 128 L252 192" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M127 200 L107 211" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M251 193 L284 169" stroke="#111827" stroke-width="14" stroke-linecap="round"/>
        <path d="M267 180 L286 169" stroke="#f59e0b" stroke-width="14" stroke-linecap="round" opacity=".75"/>
      </g>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Zehen an die Wand</text>
    ${commonEnd}`,
    ankle:`${commonStart}
      <rect x="290" y="24" width="10" height="190" rx="5" fill="#cbd5e1"/>
      <ellipse cx="180" cy="216" rx="112" ry="10" fill="#dbe3ea"/>
      <g filter="url(#shadow)">
        <circle cx="163" cy="42" r="19" fill="url(#skin)"/>
        <path d="M147 62 Q165 56 184 64 L197 128 Q175 142 149 127 Z" fill="url(#shirt)"/>
        <path d="M156 82 L124 110" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M187 82 L222 108" stroke="url(#skin)" stroke-width="14" stroke-linecap="round"/>
        <path d="M160 128 L122 199" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M190 128 L246 185" stroke="url(#shorts)" stroke-width="20" stroke-linecap="round"/>
        <path d="M120 200 L100 211" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <path d="M246 185 L275 207" stroke="#111827" stroke-width="12" stroke-linecap="round"/>
        <ellipse cx="249" cy="182" rx="18" ry="14" fill="#f59e0b" opacity=".7"/>
      </g>
      <path d="M252 153 C270 159 281 170 286 184" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <text x="32" y="32" font-size="18" font-weight="800" fill="#475569">Knie Richtung Wand</text>
    ${commonEnd}`
  };
  return scenes[type] || scenes.calf;
}

function renderStretchPreview(){
  $("stretchPreview").innerHTML=STRETCHES.map((x,i)=>`<article class="card stretch-preview-card"><div class="stretch-preview-number">${i+1}</div><div class="stretch-preview-art">${stretchArt(x.art)}</div><div><h3>${x.name}</h3><p>${x.instruction}</p><small>30 Sek. je Seite</small></div></article>`).join("");
}

function showStretchScreen(screen){
  $("stretchOverview").hidden=screen!=="overview";
  $("stretchRoutine").hidden=screen!=="routine";
  $("stretchComplete").hidden=screen!=="complete";
}

function startStretchRoutine(){
  stopStretchTimer();
  stretchIndex=0;
  stretchPaused=false;
  showStretchScreen("routine");
  startStretchExercise();
}

function startStretchExercise(){
  stretchMode="work";
  stretchRemaining=STRETCHES[stretchIndex].seconds;
  stretchSideSwitched=false;
  $("stretchNextBox").hidden=true;
  $("startStretchNowBtn").hidden=true;
  $("pauseStretchBtn").hidden=false;
  $("skipStretchBtn").hidden=false;
  renderStretchSession();
  runStretchTimer();
}

function startStretchTransition(){
  if(stretchIndex>=STRETCHES.length-1){completeStretchRoutine();return}
  stretchMode="transition";
  stretchRemaining=STRETCH_TRANSITION_SECONDS;
  $("stretchNextBox").hidden=false;
  $("stretchNextName").textContent=STRETCHES[stretchIndex+1].name;
  $("startStretchNowBtn").hidden=false;
  $("pauseStretchBtn").hidden=false;
  $("skipStretchBtn").hidden=true;
  renderStretchSession();
  runStretchTimer();
}

function renderStretchSession(){
  const item=STRETCHES[stretchIndex];
  $("stretchProgressLabel").textContent=`Übung ${stretchIndex+1} von ${STRETCHES.length}`;
  $("stretchProgressBar").style.width=`${((stretchIndex+(stretchMode==="transition"?1:0))/STRETCHES.length)*100}%`;
  $("stretchArt").innerHTML=stretchArt(item.art);
  $("stretchName").textContent=stretchMode==="transition"?"Umpositionieren":item.name;
  $("stretchInstruction").textContent=stretchMode==="transition"?`Bereite dich auf „${STRETCHES[stretchIndex+1]?.name||""}“ vor.`:item.instruction;
  $("stretchPhaseTitle").textContent=stretchMode==="transition"?"Wechselzeit":"Dehnen";
  $("stretchPhaseLabel").textContent=stretchMode==="transition"?"NÄCHSTE ÜBUNG VORBEREITEN":"DEHNEN";
  $("stretchClockLabel").textContent=stretchMode==="transition"?"Wechselzeit":"Sekunden";
  updateStretchSide();
  updateStretchClock();
}

function updateStretchSide(){
  if(stretchMode==="transition"){$("stretchSide").textContent="";return}
  const item=STRETCHES[stretchIndex];
  const secondHalf=stretchRemaining<=item.seconds/2;
  $("stretchSide").textContent=secondHalf?item.sideB:item.sideA;
  if(secondHalf&&!stretchSideSwitched){
    stretchSideSwitched=true;
    signalStretch();
  }
}

function updateStretchClock(){
  const m=Math.floor(stretchRemaining/60);
  const s=stretchRemaining%60;
  $("stretchTime").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  const total=stretchMode==="work"?STRETCHES[stretchIndex].seconds:STRETCH_TRANSITION_SECONDS;
  $("stretchClock").style.setProperty("--progress",`${Math.min(1,1-stretchRemaining/total)*360}deg`);
}

function runStretchTimer(){
  stopStretchTimer();
  stretchTimer=setInterval(()=>{
    if(stretchPaused)return;
    stretchRemaining--;
    updateStretchSide();
    updateStretchClock();
    if(stretchRemaining<=0){
      signalStretch();
      stopStretchTimer();
      if(stretchMode==="work")startStretchTransition();
      else{stretchIndex++;startStretchExercise()}
    }
  },1000);
}

function toggleStretchPause(){
  stretchPaused=!stretchPaused;
  $("pauseStretchBtn").textContent=stretchPaused?"Fortsetzen":"Pause";
}

function skipStretchPhase(){
  stopStretchTimer();
  if(stretchMode==="work")startStretchTransition();
  else{stretchIndex++;startStretchExercise()}
}

function startNextStretchNow(){
  stopStretchTimer();
  stretchIndex++;
  startStretchExercise();
}

function completeStretchRoutine(){
  stopStretchTimer();
  stretchMode="complete";
  showStretchScreen("complete");
  signalStretch();
}

function endStretchRoutine(){
  stopStretchTimer();
  stretchMode="idle";
  stretchPaused=false;
  $("pauseStretchBtn").textContent="Pause";
  showStretchScreen("overview");
}

function stopStretchTimer(){
  if(stretchTimer!==null)clearInterval(stretchTimer);
  stretchTimer=null;
}

function signalStretch(){
  if("vibrate" in navigator)navigator.vibrate([180,80,180]);
  try{
    const C=window.AudioContext||window.webkitAudioContext;
    if(!C)return;
    const ctx=new C(),osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.frequency.value=740;gain.gain.value=.08;osc.connect(gain);gain.connect(ctx.destination);
    osc.start();osc.stop(ctx.currentTime+.16);
  }catch{}
}

const KEY="reppilot-history-v11",WORKING_WEIGHT_KEY="reppilot-working-weights-v1",REST=90,REPS=10,$=id=>document.getElementById(id);
let active=null,ei=0,si=0,phase="set",timer=null,restEnd=0,restTotal=REST,afterRest=null,lastSet=null;
const history=()=>{try{return JSON.parse(rpStore.getItem(KEY)||"[]")}catch{return[]}};
const save=v=>rpStore.setItem(KEY,JSON.stringify(v));
const n=v=>{const x=Number(String(v).replace(",","."));return Number.isFinite(x)?x:0};
const kg=v=>new Intl.NumberFormat("de-DE",{maximumFractionDigits:1}).format(v);
const d=v=>new Date(v).toLocaleDateString("de-DE");
const workingWeights=()=>{try{const x=JSON.parse(rpStore.getItem(WORKING_WEIGHT_KEY)||"{}");return x&&typeof x==="object"&&!Array.isArray(x)?x:{}}catch{return{}}};
function rememberWorkingWeight(name,weight){const value=n(weight);if(!name||value<=0)return;const values=workingWeights();values[name]={weight:value,at:new Date().toISOString()};rpStore.setItem(WORKING_WEIGHT_KEY,JSON.stringify(values))}
function preferredWorkingWeight(name,previous){const saved=workingWeights()[name],savedWeight=n(saved?.weight);if(!savedWeight)return previous.weight;const savedAt=Date.parse(saved?.at||"")||0,historyAt=Date.parse(previous.date||"")||0;return savedAt>historyAt?savedWeight:previous.weight}
function updateCurrentWorkingWeight(){if(!active||phase!=="set"||active.id?.startsWith("home-"))return;const input=$("weightInput"),value=n(input?.value);if(!input||input.value.trim()===""||value<=0)return;const e=current();for(let i=si;i<e.sets.length;i++)if(!e.sets[i].done)e.sets[i].weight=value;checkpoint();rememberWorkingWeight(e.name,value)}
window.RepPilotWorkingWeights={key:WORKING_WEIGHT_KEY,remember:rememberWorkingWeight,preferred:preferredWorkingWeight};
function emo(name=""){name=name.toLowerCase();if(name.includes("bein")||name.includes("waden"))return"🦵";if(name.includes("rudern")||name.includes("lat")||name.includes("reverse")||name.includes("shrug"))return"🔙";if(name.includes("curl"))return"💪";if(name.includes("trizeps"))return"🔱";if(name.includes("hanging")||name.includes("crunch"))return"🔥";return"🏋️"}
function vol(e){return e.sets.reduce((s,x)=>x.done?s+n(x.weight)*(x.reps||REPS):s,0)}
function total(w){return (w?.exercises||[]).reduce((s,e)=>s+vol(e),0)}
function last(name,fallback){for(const w of history().slice().reverse()){const e=w.exercises?.find(x=>x.name===name),s=e?.sets?.slice().reverse().find(x=>x.done);if(s)return{weight:n(s.weight),date:w.finishedAt||w.startedAt}}return{weight:fallback,date:null}}
function best(name){let b=0;for(const w of history())for(const e of w.exercises||[])if(e.name===name)for(const s of e.sets||[])if(s.done)b=Math.max(b,n(s.weight));return b}
function today(){return WEEK.find(x=>x.day===new Date().getDay())||WEEK[0]}
function nextStrength(){const x=new Date().getDay();return WORKOUTS.map(w=>({...w,delta:(w.day-x+7)%7||7})).sort((a,b)=>a.delta-b.delta)[0]}
function show(id){document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$(id).classList.add("active");document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.view===id));requestAnimationFrame(()=>scrollTo({top:0,left:0,behavior:"auto"}))}
function renderHome(){const t=today();$("todayIcon").textContent=t.type==="run"?"🏃":t.type==="rest"?"😴":"🏋️";$("todayLabel").textContent=`Heute ist ${t.dayName}`;$("nextTitle").textContent=t.title;$("nextMeta").textContent=t.meta;const b=$("startBtn");
if(t.workoutId){b.hidden=false;b.textContent="Training starten";b.onclick=()=>start(t.workoutId);$("todayHint").textContent=""}else if(t.runId){b.hidden=false;b.textContent="Laufplan anzeigen";b.onclick=()=>openRun(t.runId);$("todayHint").textContent="Geschwindigkeiten direkt fürs Laufband."}else{b.hidden=true;$("todayHint").textContent=t.type==="run"?"Locker laufen, sodass du dich noch unterhalten könntest.":`Nächstes Krafttraining: ${nextStrength().dayName}`}
$("plan").innerHTML=WEEK.slice().sort((a,b)=>((a.day+6)%7)-((b.day+6)%7)).map(x=>`<article class="plan-item ${x.day===new Date().getDay()?"today":""}"><div class="plan-icon">${x.type==="run"?"🏃":x.type==="rest"?"😴":"🏋️"}</div><div class="plan-copy"><div class="day">${x.dayName}</div><h3>${x.title}</h3><p>${x.meta}</p></div>${x.workoutId?`<button data-workout="${x.workoutId}">Starten</button>`:x.runId?`<button data-run="${x.runId}">Plan</button>`:`<span class="badge">${x.type==="run"?"Laufen":"Erholung"}</span>`}</article>`).join("");
document.querySelectorAll("[data-workout]").forEach(b=>b.onclick=()=>start(b.dataset.workout));document.querySelectorAll("[data-run]").forEach(b=>b.onclick=()=>openRun(b.dataset.run))}
let undoPoint=null;
function snapshotWorkout(){
  return {active,ei,si,phase,restTotal,restEnd,afterRest,lastSet};
}
function checkpoint(){
  if(!active)return;
  try{
    rpStore.setItem("draft",JSON.stringify({...snapshotWorkout(),undoPoint}));
    $("draftError").hidden=true;
  }catch{
    $("draftError").hidden=false;
  }
}
function discardWorkout(){
  cancelRest();
  active=null;
  undoPoint=null;
  rpStore.removeItem("draft");
}
function restoreWorkout(state){
  cancelRest();
  ({active,ei,si,phase,restTotal,restEnd,afterRest,lastSet,undoPoint=null}=state);
  renderWorkout();
  if(phase==="rest")timer=setInterval(updateRest,250);
  if(active)show("workout");
}
function recoverWorkout(){
  if(active)return;
  let state;
  try{state=JSON.parse(rpStore.getItem("draft"))}catch{return}
  if(!state?.active?.exercises?.[state.ei]?.sets?.[state.si])return;
  if(history().some(item=>item.uploadId===state.active.uploadId)){
    rpStore.removeItem("draft");
    return;
  }
  restoreWorkout(state);
}
function start(id){
  const w=WORKOUTS.find(x=>x.id===id);
  if(!w)return false;
  if(active&&!confirm("Laufendes Training verwerfen und neu starten?"))return false;
  cancelRest();
  undoPoint=null;
  active={id:w.id,title:w.title,uploadId:crypto.randomUUID(),startedAt:new Date().toISOString(),
    exercises:w.exercises.map(([name,count,def],position)=>{
      const details=w.details?.[position],previous=last(name,def);
      const weight=preferredWorkingWeight(name,previous),targetReps=details?.reps??REPS;
      return {name,lastTraining:previous.date?previous:null,
        restSeconds:details?.restSeconds??(id.startsWith("home-")?30:REST),
        sets:Array.from({length:count},(_,i)=>({index:i+1,weight,targetReps,reps:targetReps,done:false}))};
    })};
  ei=si=0;
  phase="set";
  renderWorkout();
  show("workout");
  return true;
}
function current(){return active?.exercises[ei]}
function renderWorkout(){
  if(!active)return;
  $("workoutTitle").textContent=active.title;
  const remaining=active.exercises.length-ei-1;
  $("counter").textContent=`Übung ${ei+1} von ${active.exercises.length}${remaining?` · Noch ${remaining} ${remaining===1?"Übung":"Übungen"}`:" · Letzte Übung"}`;
  const sets=active.exercises.flatMap(e=>e.sets);
  $("bar").style.width=(100*sets.filter(s=>s.done).length/sets.length)+"%";
  $("setPanel").hidden=phase!=="set";
  $("restPanel").hidden=phase!=="rest";
  $("completePanel").hidden=phase!=="complete";
  $("saveWorkout").hidden=phase!=="complete"||remaining>0;
  $("undoSet").hidden=!undoPoint;
  if(phase==="set"){
    renderSet();
    const exercise=current();
    $("actualRepsBox").hidden=isTimedSet()||isMaxSet();
    $("actualReps").value=exercise.sets[si].reps;
    $("restSeconds").value=exercise.restSeconds;
    $("deferExerciseBtn").disabled=!remaining;
  }else if(phase==="rest")renderRest();
  else renderComplete();
  checkpoint();
}
function isTimedSet(){return active.id.startsWith("home-")&&/plank|unterarmstütz|seitstütz/i.test(current().name)}
function isMaxSet(){return /liegestütze/i.test(current().name)&&/maximum/i.test(current().name)}
function readNumber(id,min,max,integer=false){
  const input=$(id),value=Number(input.value.replace(",","."));
  if(!input.value.trim()||!Number.isFinite(value)||value<min||value>max||(integer&&!Number.isInteger(value))){
    input.setCustomValidity("Bitte einen gültigen Wert eingeben.");
    input.reportValidity();
    input.oninput=()=>input.setCustomValidity("");
    return null;
  }
  input.setCustomValidity("");
  return value;
}
function rememberSetInputs(){
  if(!active||phase!=="set")return;
  const e=current(),set=e.sets[si];
  const reps=Number($(isMaxSet()?"rpPushupRepsInput":"actualReps")?.value);
  if(!isTimedSet()&&Number.isInteger(reps)&&reps>0&&reps<=1000){set.reps=reps;set.entered=true}
  const seconds=Number($("restSeconds").value);
  if($("restSeconds").value!==""&&Number.isInteger(seconds)&&seconds>=0&&seconds<=600)e.restSeconds=seconds;
  checkpoint();
}
document.addEventListener("input",event=>{
  if(["actualReps","rpPushupRepsInput","restSeconds"].includes(event.target.id))rememberSetInputs();
});
function completeSet(){
  if(!active||phase!=="set")return;
  const e=current(),s=e.sets[si];
  if(s.done)return;
  const home=active.id.startsWith("home-");
  const weight=home?0:readNumber("weightInput",0,Infinity);
  if(weight===null)return;
  const reps=isTimedSet()?30:readNumber(isMaxSet()?"rpPushupRepsInput":"actualReps",1,1000,true);
  if(reps===null)return;
  const seconds=readNumber("restSeconds",0,600,true);
  if(seconds===null)return;
  e.restSeconds=seconds;
  Object.assign(s,{weight,reps,entered:true});
  undoPoint=structuredClone(snapshotWorkout());
  s.done=true;
  if(!home)try{rememberWorkingWeight(e.name,s.weight)}catch{ $("draftError").hidden=false }
  lastSet={name:e.name,no:si+1,weight,reps,timed:isTimedSet()};
  const next=e.sets.findIndex(set=>!set.done);
  if(next>=0){
    e.sets[next].weight=weight;
    beginRest({type:"set",index:next});
  }else if(ei===active.exercises.length-1){
    phase="complete";
    renderWorkout();
  }else beginRest({type:"complete"});
}
function beginRest(next){
  cancelRest();
  afterRest=next;
  restTotal=current().restSeconds;
  restEnd=Date.now()+restTotal*1000;
  phase="rest";
  if(!restTotal)return finishRest();
  renderWorkout();
  if(phase==="rest")timer=setInterval(updateRest,250);
}
function renderRest(){
  const {name,no,weight,reps,timed}=lastSet;
  const result=timed?"30 Sekunden":weight?kg(weight)+" kg × "+reps:reps+" Wdh.";
  $("restSetSummary").textContent=`${name}: Satz ${no} erledigt · ${result}`;
  $("restNext").textContent=afterRest.type==="set"?`Danach: Satz ${afterRest.index+1}`:`Danach: ${active.exercises[ei+1]?.name||"Trainingsabschluss"}`;
  updateRest();
}
function renderSet(){const e=current(),s=e.sets[si];$("exerciseName").textContent=e.name;$("exerciseTip").textContent=TIPS[e.name]||"Ruhig und kontrolliert ausführen.";$("setCounter").textContent=`Satz ${si+1} von ${e.sets.length}`;$("fixedReps").textContent=e.name.includes("Maximum")?"Saubere Wiederholungen":`Ziel: ${s.targetReps} Wdh.`;$("lastTraining").hidden=!e.lastTraining;if(e.lastTraining){$("lastWeightValue").textContent=`${kg(e.lastTraining.weight)} kg`;$("lastWeightDate").textContent=`vom ${d(e.lastTraining.date)}`}$("weightInput").value=s.weight;$("previousSet").hidden=si===0;if(si>0){const p=e.sets[si-1];$("previousSet").textContent=`Letzter Satz: ${kg(p.weight)} kg × ${p.reps}`}$("completeSetBtn").textContent=si===e.sets.length-1?"Letzten Satz abschließen":"Satz abschließen"}
function updateRest(){if(phase!=="rest")return;const r=Math.max(0,Math.ceil((restEnd-Date.now())/1000));$("restTime").textContent=`${String(Math.floor(r/60)).padStart(2,"0")}:${String(r%60).padStart(2,"0")}`;$("restClock").style.setProperty("--progress",`${Math.min(1,1-r/restTotal)*360}deg`);$("restClock").classList.toggle("ending",r>0&&r<=30);if(r===0){signalStretch();finishRest()}}
function addRest(){restEnd+=30000;restTotal+=30;checkpoint();updateRest()}function cancelRest(){if(timer)clearInterval(timer);timer=null}function finishRest(){if(!active||phase!=="rest")return;const x=afterRest;cancelRest();if(x?.type==="set"){si=x.index;phase="set"}else phase="complete";renderWorkout();scrollTo({top:0,behavior:"smooth"})}
function renderComplete(){const e=current(),before=best(e.name),session=Math.max(...e.sets.filter(x=>x.done).map(x=>n(x.weight)),0),record=session>before;$("completedExerciseIcon").textContent=emo(e.name);$("completedExercise").innerHTML=`${e.name}${record?' <span class="record">🏆 NEUER REKORD</span>':""}`;$("exerciseSummary").textContent=`${e.sets.filter(x=>x.done).length} Sätze · ${kg(vol(e))} kg bewegt${record?` · ${kg(session)} kg Bestleistung`:""}`;const has=ei<active.exercises.length-1;if(!has){$("nextExerciseBlock").hidden=true;return}$("nextExerciseBlock").hidden=false;const x=active.exercises[ei+1];$("nextExerciseName").textContent=x.name;$("nextExerciseMeta").textContent=`${x.sets.length} Sätze · jeweils ${x.sets[0]?.targetReps??REPS} Wiederholungen`;$("nextExerciseTip").textContent=TIPS[x.name]||"Ruhig und kontrolliert.";$("skipNextBtn").disabled=ei+2>=active.exercises.length}
function nextExercise(){if(!active||phase!=="complete"||ei+1>=active.exercises.length)return;ei++;si=current().sets.findIndex(s=>!s.done);phase="set";renderWorkout();scrollTo({top:0,behavior:"smooth"})}function skipExercise(){if(!active||phase!=="complete")return;const i=ei+1;if(i+1>=active.exercises.length)return;[active.exercises[i],active.exercises[i+1]]=[active.exercises[i+1],active.exercises[i]];renderWorkout()}
function deferCurrentExercise(){if(!active||phase!=="set"||active.exercises.length-ei<=1)return;const [exercise]=active.exercises.splice(ei,1);active.exercises.push(exercise);si=current().sets.findIndex(s=>!s.done);phase="set";renderWorkout();scrollTo({top:0,behavior:"smooth"})}
function finish(){
  if(!active||active.exercises.some(e=>e.sets.some(s=>!s.done)))return;
  active.finishedAt=new Date().toISOString();
  if(!RepPilotSync.commit(active))return;
  discardWorkout();
  renderHistory();
  renderHome();
  show("history");
}
$("saveWorkout").onclick=()=>finish();
$("undoSet").onclick=()=>{if(undoPoint)restoreWorkout(undoPoint)};
window.addEventListener("load",recoverWorkout);
function renderHistory(){const h=history().filter(w=>w?.type!=="run"&&Array.isArray(w?.exercises)),items=h.slice().reverse(),bests={};for(const w of h)for(const e of w.exercises||[])for(const s of e.sets||[])if(s.done)bests[e.name]=Math.max(bests[e.name]||0,n(s.weight));const setCount=h.reduce((a,w)=>a+(w.exercises||[]).reduce((b,e)=>b+(e.sets||[]).filter(s=>s.done).length,0),0),volume=h.reduce((a,w)=>a+total(w),0);$("stats").innerHTML=`<div class="stat"><strong>${h.length}</strong><small>Trainings</small></div><div class="stat"><strong>${setCount}</strong><small>Sätze</small></div><div class="stat"><strong>${kg(volume)}</strong><small>kg bewegt</small></div>`;$("historyList").innerHTML=items.length?items.map((w,i)=>`<details class="history-item" ${i===0?"open":""}><summary><div><h3>${w.title}</h3><p>${d(w.finishedAt||w.startedAt)}</p></div><strong>${kg(total(w))} kg</strong></summary><ul>${w.exercises.map(e=>{const done=e.sets.filter(s=>s.done);if(!done.length)return"";const m=Math.max(...done.map(s=>n(s.weight)));return`<li><span>${emo(e.name)} ${e.name}${m===bests[e.name]&&m>0?' <span class="record">🏆</span>':""}</span><strong>${kg(vol(e))} kg</strong></li>`}).join("")}</ul></details>`).join(""):`<div class="card center muted">Noch keine Trainings gespeichert.</div>`}
function openRun(id){const p=RUN_PLANS[id];$("runTitle").textContent=p.title;$("runMeta").textContent=p.meta;$("runIntro").textContent=p.intro;$("runSteps").innerHTML=p.steps.map((s,i)=>`<article class="run-step"><span class="step-no">${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div><div class="speed">${s[2]}</div></article>`).join("");$("runNote").textContent=p.note;show("run")}
$("completeSetBtn").onclick=completeSet;$("deferExerciseBtn").onclick=deferCurrentExercise;$("weightInput").addEventListener("change",updateCurrentWorkingWeight);$("weightInput").addEventListener("keydown",e=>{if(e.key==="Enter")completeSet()});$("addRestBtn").onclick=addRest;$("skipRestBtn").onclick=finishRest;$("startNextBtn").onclick=nextExercise;$("skipNextBtn").onclick=skipExercise;$("closeRunBtn").onclick=()=>{renderHome();show("home")};$("cancelBtn").onclick=()=>{if(confirm("Training wirklich abbrechen?")){discardWorkout();show("home")}};document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{if(active&&b.dataset.view!=="workout"&&!confirm("Das laufende Training wird abgebrochen. Fortfahren?"))return;if(active&&b.dataset.view!=="workout"){discardWorkout()}if(b.dataset.view==="home")renderHome();if(b.dataset.view==="history")renderHistory();if(b.dataset.view==="stretching"){renderStretchPreview();showStretchScreen("overview")}show(b.dataset.view)});
$("startStretchRoutineBtn").onclick=startStretchRoutine;
$("pauseStretchBtn").onclick=toggleStretchPause;
$("skipStretchBtn").onclick=skipStretchPhase;
$("startStretchNowBtn").onclick=startNextStretchNow;
$("endStretchBtn").onclick=()=>{if(confirm("Dehnroutine wirklich beenden?"))endStretchRoutine()};
$("restartStretchBtn").onclick=startStretchRoutine;
renderHome();renderHistory();renderStretchPreview();showStretchScreen("overview");
