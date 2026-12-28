// Dad's Training Book — personal exercise library and training log.
// To enable cross-device sync, add your Supabase project URL and anon key below.
const SUPABASE_URL = ""; // e.g. https://your-project.supabase.co
const SUPABASE_ANON_KEY = ""; // Supabase publishable/anon key (never use service_role here)

const exercises = [
  {id:"goblet-squat",name:"Przysiad z hantlem",category:"Nogi",level:"Początkujący",sets:3,reps:"10–12",rest:"60–90 sek.",description:"Ćwiczenie wzmacniające mięśnie nóg i pośladków. Trzymaj ciężar blisko klatki piersiowej i wykonuj ruch w kontrolowanym tempie.",steps:["Ustaw stopy mniej więcej na szerokość barków.","Trzymaj hantel oburącz blisko klatki piersiowej.","Zegnij kolana i biodra, schodząc w dół w komfortowym zakresie.","Odepchnij się stopami od podłoża i wróć do pozycji stojącej."],video:""},
  {id:"wall-pushup",name:"Pompki przy ścianie",category:"Klatka piersiowa",level:"Początkujący",sets:3,reps:"8–12",rest:"60 sek.",description:"Łagodniejsza wersja pompki, która wzmacnia klatkę piersiową, barki i ramiona.",steps:["Stań przodem do ściany, dłonie oprzyj nieco szerzej niż barki.","Utrzymuj ciało w jednej linii.","Uginaj łokcie i zbliżaj klatkę piersiową do ściany.","Odepchnij się i wróć do pozycji wyjściowej."],video:""},
  {id:"band-row",name:"Wiosłowanie gumą",category:"Plecy",level:"Początkujący",sets:3,reps:"12–15",rest:"60 sek.",description:"Ćwiczenie wzmacniające mięśnie pleców i poprawiające kontrolę łopatek.",steps:["Usiądź lub stań stabilnie, zaczep gumę w bezpiecznym miejscu.","Chwyć końce gumy i wyprostuj ramiona.","Przyciągnij dłonie w kierunku tułowia, ściągając łopatki.","Powoli wróć do pozycji wyjściowej."],video:""},
  {id:"glute-bridge",name:"Most biodrowy",category:"Nogi",level:"Początkujący",sets:3,reps:"12–15",rest:"60 sek.",description:"Proste ćwiczenie aktywujące pośladki i mięśnie stabilizujące biodra.",steps:["Połóż się na plecach, ugnij kolana i oprzyj stopy o podłoże.","Napnij brzuch i pośladki.","Unieś biodra, aż tułów i uda utworzą zbliżoną linię.","Zatrzymaj ruch na chwilę i powoli opuść biodra."],video:""},
  {id:"shoulder-press",name:"Wyciskanie hantli nad głowę",category:"Barki",level:"Średniozaawansowany",sets:3,reps:"8–10",rest:"90 sek.",description:"Ćwiczenie wzmacniające barki i tricepsy. Dobierz lekki ciężar, który pozwala zachować stabilną pozycję.",steps:["Usiądź lub stań stabilnie, hantle trzymaj na wysokości barków.","Napnij brzuch i nie wyginaj nadmiernie pleców.","Wyciskaj hantle nad głowę bez gwałtownego blokowania łokci.","Powoli opuść hantle do pozycji startowej."],video:""},
  {id:"bird-dog",name:"Bird dog",category:"Core",level:"Początkujący",sets:3,reps:"8 na stronę",rest:"45–60 sek.",description:"Ćwiczenie stabilizujące tułów i uczące kontroli ruchu kończyn.",steps:["Przyjmij pozycję na czworakach, dłonie pod barkami.","Napnij delikatnie brzuch i utrzymuj neutralne plecy.","Wyprostuj jednocześnie przeciwną rękę i nogę.","Wróć powoli i zmień stronę."],video:""}
];

let logs = JSON.parse(localStorage.getItem("dtb_logs") || "[]");
let supabase = null;
let currentExercise = null;
const $ = (s)=>document.querySelector(s);
const escapeHtml = (s)=>String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function datePL(date=new Date()){return new Intl.DateTimeFormat("pl-PL",{day:"numeric",month:"long",year:"numeric"}).format(date)}
function saveLocal(){localStorage.setItem("dtb_logs",JSON.stringify(logs))}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function setSyncStatus(online){$("#syncDot").classList.toggle("online",online);$("#syncTitle").textContent=online?"Synchronizacja aktywna":"Tryb lokalny";$("#syncText").textContent=online?"Dane zapisują się w chmurze":"Wyniki zapisują się na tym urządzeniu"}
function initSupabase(){
  if(SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase){supabase=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);setSyncStatus(true);loadCloudLogs().catch(()=>{setSyncStatus(false);toast("Nie udało się połączyć z chmurą. Używam zapisu lokalnego.");});}
  else setSyncStatus(false);
}
async function loadCloudLogs(){
  const {data,error}=await supabase.from("training_logs").select("*").order("created_at",{ascending:false});
  if(error)throw error;
  logs=data.map(r=>({id:r.id,exerciseId:r.exercise_id,exerciseName:r.exercise_name,weight:r.weight,sets:r.sets,reps:r.reps,notes:r.notes,date:r.created_at}));
  saveLocal();renderAll();
}
async function addLog(entry){
  logs.unshift(entry);saveLocal();renderAll();
  if(supabase){
    const {error}=await supabase.from("training_logs").insert({exercise_id:entry.exerciseId,exercise_name:entry.exerciseName,weight:entry.weight,sets:entry.sets,reps:entry.reps,notes:entry.notes});
    if(error){toast("Zapis lokalny działa, ale synchronizacja się nie powiodła.");return;}
    await loadCloudLogs();toast("Wynik zapisany i zsynchronizowany.");
  }else toast("Wynik zapisany na tym urządzeniu.");
}
function renderExerciseCard(ex){return `<article class="exercise-card" data-exercise="${ex.id}"><div class="card-top"><span class="category-tag">${escapeHtml(ex.category)}</span><span class="card-number">#${String(exercises.indexOf(ex)+1).padStart(2,"0")}</span></div><h3>${escapeHtml(ex.name)}</h3><p>${escapeHtml(ex.description)}</p><div class="card-bottom"><span>${ex.sets} serie · ${escapeHtml(ex.reps)} powt.</span><b>Szczegóły →</b></div></article>`}
function renderDashboard(){$("#exerciseCount").textContent=exercises.length;$("#workoutCount").textContent=logs.length;$("#lastWorkout").textContent=logs.length?new Intl.DateTimeFormat("pl-PL",{day:"2-digit",month:"short"}).format(new Date(logs[0].date)):"—";$("#dashboardExercises").innerHTML=exercises.slice(0,3).map(renderExerciseCard).join("");}
function renderPlan(){
 const q=$("#exerciseSearch").value.toLocaleLowerCase("pl");const cat=$("#categoryFilter").value;
 const filtered=exercises.filter(e=>(cat==="all"||e.category===cat)&&(e.name+" "+e.description).toLocaleLowerCase("pl").includes(q));
 $("#exerciseList").innerHTML=filtered.length?filtered.map((e)=>`<article class="exercise-row" data-exercise="${e.id}"><div class="exercise-thumb">✳</div><div><h3>${escapeHtml(e.name)}</h3><p>${escapeHtml(e.category)} · ${e.sets} serie · ${escapeHtml(e.reps)} powtórzeń</p></div><span class="arrow">→</span></article>`).join(""):'<p class="empty-state">Nie znaleziono ćwiczeń.</p>';
}
function renderHistory(){
 $("#historyList").innerHTML=logs.length?logs.slice(0,30).map(l=>`<div class="history-item"><div><strong>${escapeHtml(l.exerciseName)}</strong><small>${datePL(new Date(l.date))} · ${l.sets} serie × ${escapeHtml(l.reps)} powt. ${l.notes?"· "+escapeHtml(l.notes):""}</small></div><div class="history-value">${l.weight?escapeHtml(l.weight)+" kg":"Masa ciała"}</div></div>`).join(""):'<p class="empty-state">Nie ma jeszcze zapisanych wyników. Dodaj pierwszy wpis przy wybranym ćwiczeniu.</p>';
}
function renderAll(){renderDashboard();renderPlan();renderHistory()}
function openExercise(id){
 const ex=exercises.find(e=>e.id===id);if(!ex)return;currentExercise=ex;
 const video=ex.video?`<video controls playsinline src="${escapeHtml(ex.video)}"></video>`:`<div class="play-symbol">▶</div>`;
 $("#modalContent").innerHTML=`<p class="eyebrow">${escapeHtml(ex.category)} · ${escapeHtml(ex.level)}</p><h2 id="modalTitle">${escapeHtml(ex.name)}</h2><p class="description">${escapeHtml(ex.description)}</p><div class="video-placeholder">${video}</div><h3>Jak wykonać ćwiczenie?</h3><ol class="instruction-list">${ex.steps.map(s=>`<li>${escapeHtml(s)}</li>`).join("")}</ol><h3>Proponowany plan</h3><div class="prescription"><span><b>${ex.sets}</b> serie</span><span><b>${escapeHtml(ex.reps)}</b> powtórzeń</span><span>Przerwa: <b>${escapeHtml(ex.rest)}</b></span></div><h3>Zapisz swój wynik</h3><form id="resultForm" class="result-form"><div class="field"><label for="weight">Ciężar (kg)</label><input id="weight" type="number" min="0" step="0.5" placeholder="np. 8"></div><div class="field"><label for="sets">Serie</label><input id="sets" type="number" min="1" value="${ex.sets}" required></div><div class="field"><label for="reps">Powtórzenia</label><input id="reps" type="text" value="${escapeHtml(ex.reps)}" required></div><div class="field full"><label for="notes">Notatki (opcjonalnie)</label><textarea id="notes" placeholder="Jak się czułeś? Czy ćwiczenie było łatwe?"></textarea></div><div class="field full"><button class="primary-button" type="submit">Zapisz wynik</button></div></form>`;
 $("#exerciseModal").classList.add("open");$("#exerciseModal").setAttribute("aria-hidden","false");
 $("#resultForm").addEventListener("submit",async e=>{e.preventDefault();const weight=$("#weight").value;await addLog({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),exerciseId:ex.id,exerciseName:ex.name,weight:weight===""?null:Number(weight),sets:Number($("#sets").value),reps:$("#reps").value,notes:$("#notes").value.trim(),date:new Date().toISOString()});closeModal();});
}
function closeModal(){$("#exerciseModal").classList.remove("open");$("#exerciseModal").setAttribute("aria-hidden","true")}
function showView(view){document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$("#"+view+"View").classList.add("active");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));window.scrollTo({top:0,behavior:"smooth"});}
document.addEventListener("click",e=>{const card=e.target.closest("[data-exercise]");if(card)openExercise(card.dataset.exercise);const nav=e.target.closest("[data-view]");if(nav)showView(nav.dataset.view);const go=e.target.closest("[data-go]");if(go)showView(go.dataset.go);});
$("#closeModal").addEventListener("click",closeModal);$("#exerciseModal").addEventListener("click",e=>{if(e.target.id==="exerciseModal")closeModal()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#exerciseSearch").addEventListener("input",renderPlan);$("#categoryFilter").addEventListener("change",renderPlan);
$("#todayLabel").textContent=datePL();$("#year").textContent=new Date().getFullYear();
initSupabase();renderAll();
