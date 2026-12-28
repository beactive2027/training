
// Dad's Training Book — local-only training log.
// Exercise plan is a draft and should be confirmed by his cardiologist/cardiac rehab team.

const exercises = [
  {
    id: "incline-pushup",
    name: "Pompki na podwyższeniu",
    category: "Klatka piersiowa",
    level: "Wersja do zatwierdzenia",
    sets: "Do ustalenia",
    reps: "Według zaleceń",
    rest: "Według zaleceń",
    description: "Proponowany wariant pompki z rękami opartymi na stabilnym podwyższeniu. Łatwiej kontrolować zakres ruchu niż przy pompce klasycznej.",
    steps: [
      "Oprzyj dłonie na stabilnym podwyższeniu, mniej więcej na szerokość barków.",
      "Ustaw ciało w wygodnej, stabilnej pozycji.",
      "Powoli uginaj łokcie, zbliżając klatkę piersiową do podwyższenia.",
      "Odepchnij się spokojnie do pozycji wyjściowej.",
      "Oddychaj swobodnie — nie wstrzymuj oddechu i nie ćwicz do wyczerpania."
    ],
    video: ""
  },
  {
    id: "chair-squat",
    name: "Przysiady do krzesła",
    category: "Nogi",
    level: "Wersja do zatwierdzenia",
    sets: "Do ustalenia",
    reps: "Według zaleceń",
    rest: "Według zaleceń",
    description: "Proponowane ćwiczenie nóg z krzesłem jako punktem odniesienia. Ruch powinien być spokojny i wykonywany w komfortowym zakresie.",
    steps: [
      "Ustaw stabilne krzesło za sobą.",
      "Stań wygodnie, ze stopami mniej więcej na szerokość bioder.",
      "Powoli ugnij kolana i biodra, cofając biodra w kierunku krzesła.",
      "Lekko dotknij siedziska lub usiądź, zgodnie z zaleceniami i możliwościami.",
      "Wróć do stania bez pośpiechu, nie wstrzymując oddechu."
    ],
    video: ""
  },
  {
    id: "seated-band-row",
    name: "Wiosłowanie gumą w siadzie",
    category: "Plecy",
    level: "Wersja do zatwierdzenia",
    sets: "Do ustalenia",
    reps: "Według zaleceń",
    rest: "Według zaleceń",
    description: "Proponowane ćwiczenie pleców z gumą oporową. Guma powinna być bezpiecznie umocowana, a ruch płynny i bez szarpania.",
    steps: [
      "Usiądź stabilnie z nogami wygodnie ustawionymi przed sobą.",
      "Umieść gumę w bezpiecznym miejscu zgodnie z instrukcją producenta.",
      "Chwyć gumę i przyciągaj dłonie w kierunku tułowia.",
      "Prowadź łokcie blisko ciała, bez odchylania tułowia.",
      "Powoli wróć do pozycji wyjściowej i oddychaj swobodnie."
    ],
    video: ""
  },
  {
    id: "arnold-press",
    name: "Lekki Arnold press",
    category: "Barki i ramiona",
    level: "Wersja do zatwierdzenia",
    sets: "Do ustalenia",
    reps: "Według zaleceń",
    rest: "Według zaleceń",
    description: "Proponowane ćwiczenie z hantlami łączące ruch barków i ramion. Ze względu na ruch nad głowę wymaga wyraźnego zatwierdzenia przez kardiologa lub fizjoterapeutę kardiologicznego.",
    steps: [
      "Usiądź stabilnie z plecami w wygodnej pozycji.",
      "Rozpocznij z dłońmi przed barkami, jeśli ten zakres ruchu został zatwierdzony.",
      "Prowadź ruch powoli i płynnie, bez szarpania.",
      "Nie unoś hantli z wysiłkiem i nie wstrzymuj oddechu.",
      "Przerwij, jeśli pojawi się dyskomfort, zawroty głowy lub nietypowa duszność."
    ],
    video: ""
  }
];

let logs = JSON.parse(localStorage.getItem("dtb_logs") || "[]");
let currentExercise = null;

const $ = (s) => document.querySelector(s);

const escapeHtml = (s) =>
  String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

function datePL(date = new Date()) {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function saveLocal() {
  localStorage.setItem("dtb_logs", JSON.stringify(logs));
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}

function setLocalStatus() {
  $("#syncDot").classList.add("online");
  $("#syncTitle").textContent = "Zapis wyników aktywny";
  $("#syncText").textContent = "Wyniki zapisują się automatycznie";
}

function renderExerciseCard(ex) {
  return `<article class="exercise-card" data-exercise="${ex.id}">
    <div class="card-top">
      <span class="category-tag">${escapeHtml(ex.category)}</span>
      <span class="card-number">#${String(exercises.indexOf(ex) + 1).padStart(2, "0")}</span>
    </div>
    <h3>${escapeHtml(ex.name)}</h3>
    <p>${escapeHtml(ex.description)}</p>
    <div class="card-bottom">
      <span>Plan do ustalenia z lekarzem</span>
      <b>Szczegóły →</b>
    </div>
  </article>`;
}

function renderDashboard() {
  $("#exerciseCount").textContent = exercises.length;
  $("#workoutCount").textContent = logs.length;
  $("#lastWorkout").textContent = logs.length
    ? new Intl.DateTimeFormat("pl-PL", {
        day: "2-digit",
        month: "short"
      }).format(new Date(logs[0].date))
    : "—";

  $("#dashboardExercises").innerHTML =
    exercises.slice(0, 3).map(renderExerciseCard).join("");
}

function renderPlan() {
  const q = $("#exerciseSearch").value.toLocaleLowerCase("pl");
  const cat = $("#categoryFilter").value;

  const filtered = exercises.filter(e =>
    (cat === "all" || e.category === cat) &&
    (e.name + " " + e.description).toLocaleLowerCase("pl").includes(q)
  );

  $("#exerciseList").innerHTML = filtered.length
    ? filtered.map(e => `
      <article class="exercise-row" data-exercise="${e.id}">
        <div class="exercise-thumb">✳</div>
        <div>
          <h3>${escapeHtml(e.name)}</h3>
          <p>${escapeHtml(e.category)} · szczegóły i demonstracja</p>
        </div>
        <span class="arrow">→</span>
      </article>
    `).join("")
    : '<p class="empty-state">Nie znaleziono ćwiczeń.</p>';
}

function renderHistory() {
  $("#historyList").innerHTML = logs.length
    ? logs.slice(0, 30).map(l => `
      <div class="history-item">
        <div class="history-details">
          <strong>${escapeHtml(l.exerciseName)}</strong>
          <small>
            ${datePL(new Date(l.date))} · ${escapeHtml(l.sets)} serie ×
            ${escapeHtml(l.reps)} powt.
            ${l.notes ? "· " + escapeHtml(l.notes) : ""}
          </small>
        </div>
        <div class="history-actions">
          <div class="history-value">
            ${l.weight !== null && l.weight !== undefined && l.weight !== ""
              ? escapeHtml(l.weight) + " kg"
              : "Zapis"}
          </div>
          <button type="button" class="history-edit"
            data-edit-log="${escapeHtml(l.id)}">
            Edytuj
          </button>
          <button type="button" class="history-delete"
            data-delete-log="${escapeHtml(l.id)}">
            Usuń
          </button>
        </div>
      </div>
    `).join("")
    : '<p class="empty-state">Nie ma jeszcze zapisanych wyników.</p>';
}

// EDIT A SAVED RESULT
function editLog(id) {
  const log = logs.find(item => String(item.id) === String(id));
  if (!log) return;

  const weight = prompt(
    "Ciężar (kg), zostaw puste jeśli nie dotyczy:",
    log.weight ?? ""
  );
  if (weight === null) return;

  const sets = prompt("Liczba serii:", log.sets ?? "");
  if (sets === null) return;

  const reps = prompt("Powtórzenia / czas:", log.reps ?? "");
  if (reps === null) return;

  const notes = prompt("Notatki:", log.notes ?? "");
  if (notes === null) return;

  const parsedWeight = weight.trim() === "" ? null : Number(weight);

  if (parsedWeight !== null &&
      (!Number.isFinite(parsedWeight) || parsedWeight < 0)) {
    toast("Podaj prawidłowy ciężar.");
    return;
  }

  log.weight = parsedWeight;
  log.sets = sets.trim() || "—";
  log.reps = reps.trim() || "—";
  log.notes = notes.trim();

  saveLocal();
  renderAll();
  toast("Wynik został zaktualizowany.");
}

// DELETE A SAVED RESULT
function deleteLog(id) {
  const log = logs.find(item => String(item.id) === String(id));
  if (!log) return;

  if (!confirm(`Czy na pewno usunąć zapis: ${log.exerciseName}?`)) {
    return;
  }

  logs = logs.filter(item => String(item.id) !== String(id));

  saveLocal();
  renderAll();
  toast("Wynik został usunięty.");
}

function renderAll() {
  renderDashboard();
  renderPlan();
  renderHistory();
}

function openExercise(id) {
  const ex = exercises.find(e => e.id === id);
  if (!ex) return;

  currentExercise = ex;

  const video = ex.video
    ? `<video controls playsinline src="${escapeHtml(ex.video)}"></video>`
    : `<div class="play-symbol">▶</div>
       <span>Film demonstracyjny zostanie dodany</span>`;

  $("#modalContent").innerHTML = `
    <p class="eyebrow">
      ${escapeHtml(ex.category)} · ${escapeHtml(ex.level)}
    </p>

    <h2 id="modalTitle">${escapeHtml(ex.name)}</h2>

    <p class="description">${escapeHtml(ex.description)}</p>

    <div class="video-placeholder">${video}</div>

    <h3>Jak wykonać ćwiczenie?</h3>

    <ol class="instruction-list">
      ${ex.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
    </ol>

    <h3>Plan ćwiczenia</h3>

    <div class="prescription">
      <span><b>Serie:</b> do ustalenia</span>
      <span><b>Powtórzenia:</b> według zaleceń medycznych</span>
    </div>

    <p class="description" style="margin-top:12px">
      Nie rozpoczynaj tego ćwiczenia bez potwierdzenia, że jest odpowiednie
      po przebytym zawale i założeniu stentu.
    </p>

    <h3>Zapisz swój wynik</h3>

    <form id="resultForm" class="result-form">
      <div class="field">
        <label for="weight">Ciężar (kg), jeśli dotyczy</label>
        <input id="weight" type="number" min="0" step="0.5"
          placeholder="opcjonalnie">
      </div>

      <div class="field">
        <label for="sets">Serie</label>
        <input id="sets" type="number" min="1" placeholder="—">
      </div>

      <div class="field">
        <label for="reps">Powtórzenia / czas</label>
        <input id="reps" type="text" placeholder="np. zgodnie z planem">
      </div>

      <div class="field full">
        <label for="notes">Notatki (opcjonalnie)</label>
        <textarea id="notes" placeholder="Jak się czułeś?"></textarea>
      </div>

      <div class="field full">
        <button class="primary-button" type="submit">
          Zapisz wynik
        </button>
      </div>
    </form>
  `;

  $("#exerciseModal").classList.add("open");
  $("#exerciseModal").setAttribute("aria-hidden", "false");

  $("#resultForm").addEventListener("submit", e => {
    e.preventDefault();

    const weight = $("#weight").value;
    const sets = $("#sets").value;
    const reps = $("#reps").value.trim();

    logs.unshift({
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now()),
      exerciseId: ex.id,
      exerciseName: ex.name,
      weight: weight === "" ? null : Number(weight),
      sets: sets === "" ? "—" : Number(sets),
      reps: reps || "—",
      notes: $("#notes").value.trim(),
      date: new Date().toISOString()
    });

    saveLocal();
    renderAll();
    closeModal();
    toast("Wynik zapisany na tym urządzeniu.");
  });
}

function closeModal() {
  $("#exerciseModal").classList.remove("open");
  $("#exerciseModal").setAttribute("aria-hidden", "true");
}

function showView(view) {
  document.querySelectorAll(".view").forEach(v =>
    v.classList.remove("active")
  );

  $("#" + view + "View").classList.add("active");

  document.querySelectorAll(".nav-link").forEach(b =>
    b.classList.toggle("active", b.dataset.view === view)
  );

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// HANDLE EDIT, DELETE, EXERCISE AND NAVIGATION BUTTONS
document.addEventListener("click", e => {
  const editButton = e.target.closest("[data-edit-log]");
  if (editButton) {
    editLog(editButton.dataset.editLog);
    return;
  }

  const deleteButton = e.target.closest("[data-delete-log]");
  if (deleteButton) {
    deleteLog(deleteButton.dataset.deleteLog);
    return;
  }

  const card = e.target.closest("[data-exercise]");
  if (card) openExercise(card.dataset.exercise);

  const nav = e.target.closest("[data-view]");
  if (nav) showView(nav.dataset.view);

  const go = e.target.closest("[data-go]");
  if (go) showView(go.dataset.go);
});

$("#closeModal").addEventListener("click", closeModal);

$("#exerciseModal").addEventListener("click", e => {
  if (e.target.id === "exerciseModal") closeModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

$("#exerciseSearch").addEventListener("input", renderPlan);
$("#categoryFilter").addEventListener("change", renderPlan);

$("#todayLabel").textContent = datePL();
$("#year").textContent = new Date().getFullYear();

setLocalStatus();
renderAll();
