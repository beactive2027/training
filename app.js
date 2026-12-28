
// Dad's Training Book — exercise library and daily training planner.
// Data is stored locally in the browser.

const exercises = [
  {
    id: "incline-pushup",
    name: "Pompki na podwyższeniu",
    category: "Klatka piersiowa",
    level: "Początkujący",
    description: "Proponowany wariant pompki z rękami opartymi na stabilnym podwyższeniu. Łatwiej kontrolować zakres ruchu niż przy pompce klasycznej.",
    steps: [
      "Oprzyj dłonie na stabilnym podwyższeniu, mniej więcej na szerokość barków.",
      "Ustaw ciało w wygodnej, stabilnej pozycji.",
      "Powoli uginaj łokcie, zbliżając klatkę piersiową do podwyższenia.",
      "Odepchnij się spokojnie do pozycji wyjściowej.",
      "Oddychaj swobodnie."
    ],
    video: ""
  },
  {
    id: "chair-squat",
    name: "Przysiady do krzesła",
    category: "Nogi",
    level: "Początkujący",
    description: "Proponowane ćwiczenie nóg z krzesłem jako punktem odniesienia. Ruch powinien być spokojny i wykonywany w komfortowym zakresie.",
    steps: [
      "Ustaw stabilne krzesło za sobą.",
      "Stań wygodnie, ze stopami mniej więcej na szerokość bioder.",
      "Powoli ugnij kolana i biodra, cofając biodra w kierunku krzesła.",
      "Lekko dotknij siedziska lub usiądź.",
      "Wróć do stania bez pośpiechu, nie wstrzymując oddechu."
    ],
    video: ""
  },
  {
    id: "seated-band-row",
    name: "Wiosłowanie gumą w siadzie",
    category: "Plecy",
    level: "Początkujący",
    description: "Proponowane ćwiczenie pleców z gumą oporową. Guma powinna być bezpiecznie umocowana, a ruch płynny i bez szarpania.",
    steps: [
      "Usiądź stabilnie z nogami wygodnie ustawionymi przed sobą.",
      "Umieść gumę w bezpiecznym miejscu.",
      "Chwyć gumę i przyciągaj dłonie w kierunku tułowia.",
      "Prowadź łokcie blisko ciała, bez odchylania tułowia.",
      "Powoli wróć do pozycji wyjściowej."
    ],
    video: ""
  },
  {
    id: "arnold-press",
    name: "Lekki Arnold press",
    category: "Barki i ramiona",
    level: "Początkujący",
    description: "Proponowane ćwiczenie z hantlami łączące ruch barków i ramion.",
    steps: [
      "Usiądź stabilnie z plecami w wygodnej pozycji.",
      "Rozpocznij z dłońmi przed barkami.",
      "Prowadź ruch powoli i płynnie, bez szarpania.",
      "Nie wstrzymuj oddechu.",
      "Przerwij, jeśli pojawi się dyskomfort."
    ],
    video: ""
  }
];

// Existing saved results are retained.
let logs = JSON.parse(localStorage.getItem("dtb_logs") || "[]");

// New daily training plan.
let trainingPlan = JSON.parse(
  localStorage.getItem("dtb_training_plan") || "[]"
);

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

function todayKey() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function datePL(date = new Date()) {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function dateFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dateLabel(key) {
  return datePL(dateFromKey(key));
}

function saveLocal() {
  localStorage.setItem("dtb_logs", JSON.stringify(logs));
  localStorage.setItem(
    "dtb_training_plan",
    JSON.stringify(trainingPlan)
  );
}

function toast(message) {
  const el = $("#toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}

function setLocalStatus() {
  if ($("#syncDot")) $("#syncDot").classList.add("online");
  if ($("#syncTitle")) {
    $("#syncTitle").textContent = "Zapis wyników aktywny";
  }
  if ($("#syncText")) {
    $("#syncText").textContent =
      "Wyniki zapisują się automatycznie";
  }
}

// EXERCISE LIBRARY

function renderExerciseCard(ex) {
  return `
    <article class="exercise-card" data-exercise="${ex.id}">
      <div class="card-top">
        <span class="category-tag">${escapeHtml(ex.category)}</span>
        <span class="card-number">
          #${String(exercises.indexOf(ex) + 1).padStart(2, "0")}
        </span>
      </div>
      <h3>${escapeHtml(ex.name)}</h3>
      <p>${escapeHtml(ex.description)}</p>
      <div class="card-bottom">
        <span></span>
        <b>Szczegóły →</b>
      </div>
    </article>
  `;
}

function renderDashboard() {
  if ($("#exerciseCount")) {
    $("#exerciseCount").textContent = exercises.length;
  }

  const plannedDates = [
    ...new Set(trainingPlan.map(item => item.date))
  ];

  if ($("#workoutCount")) {
    $("#workoutCount").textContent = plannedDates.length;
  }

  const latestDate = plannedDates.sort().reverse()[0];

  if ($("#lastWorkout")) {
    $("#lastWorkout").textContent = latestDate
      ? new Intl.DateTimeFormat("pl-PL", {
          day: "2-digit",
          month: "short"
        }).format(dateFromKey(latestDate))
      : "—";
  }

  if ($("#dashboardExercises")) {
    $("#dashboardExercises").innerHTML =
      exercises.slice(0, 3).map(renderExerciseCard).join("");
  }
}

function renderPlan() {
  if (!$("#exerciseList")) return;

  const q = $("#exerciseSearch")
    ? $("#exerciseSearch").value.toLocaleLowerCase("pl")
    : "";

  const cat = $("#categoryFilter")
    ? $("#categoryFilter").value
    : "all";

  const filtered = exercises.filter(e =>
    (cat === "all" || e.category === cat) &&
    (e.name + " " + e.description)
      .toLocaleLowerCase("pl")
      .includes(q)
  );

  $("#exerciseList").innerHTML = filtered.length
    ? filtered.map(e => `
      <article class="exercise-row" data-exercise="${e.id}">
        <div class="exercise-thumb">✳</div>
        <div>
          <h3>${escapeHtml(e.name)}</h3>
          <p>${escapeHtml(e.category)}</p>
        </div>
        <span class="arrow">→</span>
      </article>
    `).join("")
    : '<p class="empty-state">Nie znaleziono ćwiczeń.</p>';
}

// DAILY TRAINING PLAN

function renderTrainingPlan() {
  const container = $("#trainingPlanList");
  if (!container) return;

  if (!trainingPlan.length) {
    container.innerHTML = `
      <p class="empty-state">
        Nie dodano jeszcze żadnych ćwiczeń do planu.
        Przejdź do Listy ćwiczeń i wybierz ćwiczenia,
        które chcesz dodać do dzisiejszego treningu.
      </p>
    `;
    return;
  }

  const grouped = {};

  trainingPlan.forEach(item => {
    if (!grouped[item.date]) grouped[item.date] = [];
    grouped[item.date].push(item);
  });

  const dates = Object.keys(grouped).sort().reverse();

  container.innerHTML = dates.map(date => `
    <article class="panel daily-workout">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">TRENING</p>
          <h2>${escapeHtml(dateLabel(date))}</h2>
        </div>
        <span class="pill">
          ${grouped[date].length}
          ${grouped[date].length === 1 ? "ćwiczenie" : "ćwiczenia"}
        </span>
      </div>

      <div class="history-list">
        ${grouped[date].map(item => `
          <div class="history-item">
            <div class="history-details">
              <strong>${escapeHtml(item.exerciseName)}</strong>
              <small>
                ${escapeHtml(item.sets)} serie ×
                ${escapeHtml(item.reps)} powt.
                ${item.weight !== null && item.weight !== ""
                  ? " · " + escapeHtml(item.weight) + " kg"
                  : ""}
                ${item.notes
                  ? " · " + escapeHtml(item.notes)
                  : ""}
              </small>
            </div>

            <div class="history-actions">
              <button type="button"
                class="history-edit"
                data-edit-plan="${escapeHtml(item.id)}">
                Edytuj
              </button>
              <button type="button"
                class="history-delete"
                data-delete-plan="${escapeHtml(item.id)}">
                Usuń
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("");
}

// EXISTING PROGRESS HISTORY

function renderHistory() {
  const container = $("#historyList");
  if (!container) return;

  container.innerHTML = logs.length
    ? logs.slice(0, 30).map(l => `
      <div class="history-item">
        <div class="history-details">
          <strong>${escapeHtml(l.exerciseName)}</strong>
          <small>
            ${datePL(new Date(l.date))} ·
            ${escapeHtml(l.sets)} serie ×
            ${escapeHtml(l.reps)} powt.
            ${l.notes ? " · " + escapeHtml(l.notes) : ""}
          </small>
        </div>
        <div class="history-value">
          ${l.weight !== null && l.weight !== undefined && l.weight !== ""
            ? escapeHtml(l.weight) + " kg"
            : "Zapis"}
        </div>
      </div>
    `).join("")
    : '<p class="empty-state">Nie ma jeszcze zapisanych wyników.</p>';
}

function renderAll() {
  renderDashboard();
  renderPlan();
  renderTrainingPlan();
  renderHistory();
}

// ADD EXERCISE TO TODAY'S PLAN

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

    <p class="description">
      ${escapeHtml(ex.description)}
    </p>

    <div class="video-placeholder">${video}</div>

    <h3>Jak wykonać ćwiczenie?</h3>

    <ol class="instruction-list">
      ${ex.steps.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
    </ol>

    <h3>Dodaj do planu</h3>

    <form id="resultForm" class="result-form">

      <div class="field">
        <label for="weight">Ciężar (kg), jeśli dotyczy</label>
        <input id="weight" type="number" min="0"
          step="0.5" placeholder="Opcjonalnie">
      </div>

      <div class="field">
        <label for="sets">Serie</label>
        <input id="sets" type="number" min="1"
          placeholder="Liczba serii" required>
      </div>

      <div class="field">
        <label for="reps">Powtórzenia</label>
        <input id="reps" type="text"
          placeholder="Liczba powtórzeń" required>
      </div>

      <div class="field full">
        <label for="notes">Notatki (opcjonalnie)</label>
        <textarea id="notes"
          placeholder="Dodatkowe informacje"></textarea>
      </div>

      <div class="field full">
        <button class="primary-button" type="submit">
          Dodaj do planu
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

    if (!sets || !reps) {
      toast("Uzupełnij serie i powtórzenia.");
      return;
    }

    const parsedWeight =
      weight.trim() === "" ? null : Number(weight);

    if (parsedWeight !== null &&
        (!Number.isFinite(parsedWeight) || parsedWeight < 0)) {
      toast("Podaj prawidłowy ciężar.");
      return;
    }

    trainingPlan.push({
      id: window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : String(Date.now()) + Math.random().toString(16).slice(2),
      exerciseId: ex.id,
      exerciseName: ex.name,
      category: ex.category,
      weight: parsedWeight,
      sets: Number(sets),
      reps: reps,
      notes: $("#notes").value.trim(),
      date: todayKey()
    });

    saveLocal();
    renderAll();
    closeModal();

    toast("Ćwiczenie dodano do dzisiejszego planu.");
  });
}

// EDIT AN EXERCISE IN THE PLAN

function editPlanItem(id) {
  const item = trainingPlan.find(
    entry => String(entry.id) === String(id)
  );
  if (!item) return;

  const sets = prompt("Liczba serii:", item.sets);
  if (sets === null) return;

  const reps = prompt("Powtórzenia:", item.reps);
  if (reps === null) return;

  const weight = prompt(
    "Ciężar (kg), zostaw puste jeśli nie dotyczy:",
    item.weight ?? ""
  );
  if (weight === null) return;

  const notes = prompt("Notatki:", item.notes || "");
  if (notes === null) return;

  const parsedWeight =
    weight.trim() === "" ? null : Number(weight);

  if (parsedWeight !== null &&
      (!Number.isFinite(parsedWeight) || parsedWeight < 0)) {
    toast("Podaj prawidłowy ciężar.");
    return;
  }

  if (!sets.trim() || !Number.isFinite(Number(sets)) ||
      Number(sets) < 1 || !reps.trim()) {
    toast("Podaj prawidłową liczbę serii i powtórzenia.");
    return;
  }

  item.sets = Number(sets);
  item.reps = reps.trim();
  item.weight = parsedWeight;
  item.notes = notes.trim();

  saveLocal();
  renderAll();
  toast("Ćwiczenie zaktualizowano.");
}

// DELETE AN EXERCISE FROM THE PLAN

function deletePlanItem(id) {
  const item = trainingPlan.find(
    entry => String(entry.id) === String(id)
  );
  if (!item) return;

  if (!confirm(
    `Czy usunąć "${item.exerciseName}" z planu treningowego?`
  )) return;

  trainingPlan = trainingPlan.filter(
    entry => String(entry.id) !== String(id)
  );

  saveLocal();
  renderAll();
  toast("Ćwiczenie usunięto z planu.");
}

// MODAL AND NAVIGATION

function closeModal() {
  $("#exerciseModal").classList.remove("open");
  $("#exerciseModal").setAttribute("aria-hidden", "true");
}

function showView(view) {
  document.querySelectorAll(".view").forEach(v =>
    v.classList.remove("active")
  );

  const target = $("#" + view + "View");
  if (!target) return;

  target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(b =>
    b.classList.toggle("active", b.dataset.view === view)
  );

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// EVENT HANDLERS

document.addEventListener("click", e => {
  const editButton = e.target.closest("[data-edit-plan]");
  if (editButton) {
    editPlanItem(editButton.dataset.editPlan);
    return;
  }

  const deleteButton = e.target.closest("[data-delete-plan]");
  if (deleteButton) {
    deletePlanItem(deleteButton.dataset.deletePlan);
    return;
  }

  const card = e.target.closest("[data-exercise]");
  if (card) {
    openExercise(card.dataset.exercise);
    return;
  }

  const nav = e.target.closest("[data-view]");
  if (nav) {
    showView(nav.dataset.view);
    return;
  }

  const go = e.target.closest("[data-go]");
  if (go) showView(go.dataset.go);
});

if ($("#closeModal")) {
  $("#closeModal").addEventListener("click", closeModal);
}

if ($("#exerciseModal")) {
  $("#exerciseModal").addEventListener("click", e => {
    if (e.target.id === "exerciseModal") closeModal();
  });
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#exerciseModal")) closeModal();
});

if ($("#exerciseSearch")) {
  $("#exerciseSearch").addEventListener("input", renderPlan);
}

if ($("#categoryFilter")) {
  $("#categoryFilter").addEventListener("change", renderPlan);
}

if ($("#todayLabel")) {
  $("#todayLabel").textContent = datePL();
}

if ($("#year")) {
  $("#year").textContent = new Date().getFullYear();
}

setLocalStatus();
renderAll();
