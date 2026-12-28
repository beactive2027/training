
/* =========================================================
   ACTIVE 2027 — TRAINING APPLICATION
   ========================================================= */

const STORAGE_KEYS = {
  logs: "dtb_logs",
  plan: "dtb_training_plan"
};

const exercises = [
  {
    id: "stationary-bike-warmup",
    name: "Rower stacjonarny – rozgrzewka",
    category: "Całe ciało",
    description: "Spokojna jazda na rowerze stacjonarnym przez około 3 minuty.",
    sets: 1, reps: "3 min", duration: "3 min",
    equipment: "Rower stacjonarny", mediaUrl: "rower-stacjonarny.png", mediaType: "image",
    steps: [
      "Usiądź wygodnie na rowerze stacjonarnym.",
      "Ustaw niski poziom oporu.",
      "Rozpocznij spokojną jazdę w komfortowym tempie.",
      "Utrzymuj swobodny oddech przez około 3 minuty."
    ]
  },
  {
    id: "dynamic-band-warmup",
    name: "Dynamiczna rozgrzewka z gumą",
    category: "Całe ciało",
    description: "Około 3 minuty lekkich, kontrolowanych ruchów z gumą oporową.",
    sets: 1, reps: "3 min", duration: "3 min",
    equipment: "Guma oporowa", mediaUrl: "guma-warmup.png", mediaType: "image",
    steps: [
      "Przygotuj lekką gumę oporową.",
      "Wykonuj spokojne, kontrolowane ruchy ramion z gumą.",
      "Włącz delikatne ruchy barków i rąk w komfortowym zakresie.",
      "Nie wykonuj gwałtownych ruchów ani nie rozciągaj gumy z dużą siłą.",
      "Kontynuuj przez około 3 minuty."
    ]
  },
  {
    id: "incline-pushup",
    name: "Pompki na podwyższeniu",
    category: "Klatka piersiowa",
    description: "Pompki wykonywane z dłońmi opartymi na stabilnym podwyższeniu.",
    sets: 2, reps: "8–12",
    equipment: "Stabilne podwyższenie", mediaUrl: "pushup.png", mediaType: "image",
    steps: [
      "Oprzyj dłonie na stabilnym podwyższeniu, mniej więcej na szerokość barków.",
      "Odsuń stopy do tyłu i utrzymuj ciało w jednej linii.",
      "Powoli uginaj łokcie i opuszczaj klatkę piersiową.",
      "Zatrzymaj ruch, zanim stracisz prawidłową pozycję.",
      "Spokojnie wyprostuj ramiona i wróć do pozycji początkowej."
    ]
  },
  {
    id: "chair-squat",
    name: "Przysiady do krzesła",
    category: "Nogi",
    description: "Kontrolowane siadanie na krześle i powrót do pozycji stojącej.",
    sets: 2, reps: "8–12",
    equipment: "Stabilne krzesło", mediaUrl: "squat.png", mediaType: "image",
    steps: [
      "Stań przed stabilnym krzesłem.",
      "Ustaw stopy mniej więcej na szerokość bioder.",
      "Powoli cofnij biodra i ugnij kolana.",
      "Lekko dotknij siedziska, nie opadając gwałtownie.",
      "Spokojnie wróć do pozycji stojącej."
    ]
  },
  {
    id: "seated-band-row",
    name: "Wiosłowanie gumą w siadzie",
    category: "Plecy",
    description: "Przyciąganie gumy oporowej w kierunku tułowia w pozycji siedzącej.",
    sets: 2, reps: "10–12",
    equipment: "Guma oporowa", mediaUrl: "row.png", mediaType: "image",
    steps: [
      "Usiądź wygodnie z wyprostowanymi plecami.",
      "Umieść gumę wokół stóp, upewniając się, że jest stabilna.",
      "Chwyć oba końce gumy.",
      "Powoli przyciągaj dłonie w kierunku tułowia.",
      "Kontroluj ruch podczas powrotu do pozycji początkowej."
    ]
  },
  {
    id: "arnold-press",
    name: "Lekki Arnold press",
    category: "Barki i ramiona",
    description: "Lekkie wyciskanie hantli w pozycji siedzącej.",
    sets: 2, reps: "8–10",
    equipment: "Lekkie hantle", mediaUrl: "arnold.png", mediaType: "image",
    steps: [
      "Usiądź wygodnie z plecami w stabilnej pozycji.",
      "Trzymaj lekkie hantle na wysokości klatki piersiowej.",
      "Ustaw dłonie skierowane w stronę siebie.",
      "Wykonuj spokojny ruch wyciskania, obracając dłonie w komfortowym zakresie.",
      "Powoli wróć do pozycji początkowej."
    ]
  },
   
  {
    id: "bicep-curls",
    name: "Uginanie ramion z hantlami",
    category: "Barki i ramiona",
    description: "Kontrolowane uginanie ramion z lekkimi hantlami.",
    sets: 2,
    reps: "8–12",
    equipment: "Lekkie hantle",
    mediaUrl: "bicepcurls.png",
    mediaType: "image",
    steps: [
      "Stań lub usiądź w wygodnej, stabilnej pozycji.",
      "Trzymaj lekkie hantle w dłoniach, ramiona blisko tułowia.",
      "Powoli ugnij łokcie, unosząc hantle w kierunku barków.",
      "Nie wykonuj gwałtownych ruchów ani nie kołysz tułowiem.",
      "Powoli opuść hantle do pozycji początkowej."
    ]
  },

  {
    id: "general-cooldown",
    name: "Schłodzenie i kontrolowany oddech",
    category: "Całe ciało",
    description: "Spokojne zakończenie treningu: 2–3 minuty lekkiej jazdy na rowerze i 1–2 minuty naturalnego oddychania.",
    sets: 1, reps: "3–5 min", duration: "3–5 min",
    equipment: "Rower stacjonarny", mediaUrl: "cooldown.png", mediaType: "image",
    steps: [
      "Przez 2–3 minuty pedałuj bardzo lekko na rowerze stacjonarnym.",
      "Następnie zatrzymaj się i przyjmij wygodną pozycję.",
      "Przez 1–2 minuty oddychaj spokojnie i naturalnie.",
      "Nie wstrzymuj oddechu ani nie wymuszaj głębokich wdechów.",
      "Pozwól organizmowi stopniowo się wyciszyć."
    ]
  }
];

/* ===================== STORAGE ===================== */

function readStorage(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    updateStorageStatus(true);
  } catch (error) {
    console.error(error);
    updateStorageStatus(false);
  }
}

let trainingPlan = readStorage(STORAGE_KEYS.plan);
let logs = readStorage(STORAGE_KEYS.logs);

if (!Array.isArray(trainingPlan)) trainingPlan = [];
if (!Array.isArray(logs)) logs = [];

function savePlan() {
  saveStorage(STORAGE_KEYS.plan, trainingPlan);
}

/* ===================== HELPERS ===================== */

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function todayString() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(`${value}T12:00:00`));
}

function formatMonth(value) {
  return new Intl.DateTimeFormat("pl-PL", {
    month: "long",
    year: "numeric"
  }).format(new Date(`${value}-01T12:00:00`));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function defaultSetDetails(entry) {
  if (Array.isArray(entry.setDetails) && entry.setDetails.length) {
    return entry.setDetails;
  }

  const count = Math.max(1, Number(entry.sets) || 1);
  const reps = entry.duration || entry.reps || 10;

  return Array.from({ length: count }, () => ({
    reps,
    weight: entry.weight || ""
  }));
}

function completedEntries() {
  return trainingPlan.filter(entry => entry.completed === true);
}

function completedDates() {
  return [...new Set(completedEntries().map(entry => entry.date))]
    .sort((a, b) => b.localeCompare(a));
}

function plannedDates() {
  return [...new Set(trainingPlan.map(entry => entry.date))];
}

/* ===================== STATUS ===================== */

function updateStorageStatus(success) {
  const dot = document.getElementById("syncDot");
  const title = document.getElementById("syncTitle");
  const description = document.getElementById("syncText");

  if (dot) dot.classList.toggle("online", success);

  if (title) {
    title.textContent = success
      ? "Zapis wyników aktywny"
      : "Problem z zapisem";
  }

  if (description) {
    description.textContent = success
      ? "Wyniki zapisują się automatycznie"
      : "Sprawdź pamięć przeglądarki";
  }
}

/* ===================== NAVIGATION ===================== */

function showView(view) {
  document.querySelectorAll(".view").forEach(section => {
    section.classList.remove("active");
  });

  document.getElementById(`${view}View`)?.classList.add("active");

  document.querySelectorAll("[data-view]").forEach(button => {
    button.classList.toggle("active", button.dataset.view === view);
  });

  if (view === "dashboard") renderDashboard();
  if (view === "list") renderPlan();
  if (view === "trainingPlan") renderTrainingPlan();
  if (view === "progress") renderProgress();
}

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-view]");
  const go = event.target.closest("[data-go]");

  if (nav) showView(nav.dataset.view);
  if (go) showView(go.dataset.go);
});

/* ===================== TRAINING GUIDANCE ===================== */

function renderTrainingGuidance() {
  const heading = document.querySelector("#listView .page-heading");
  if (!heading) return;

  let guidance = document.getElementById("exerciseGuidance");

  if (!guidance) {
    guidance = document.createElement("div");
    guidance.id = "exerciseGuidance";
    guidance.className = "exercise-guidance";
    heading.insertAdjacentElement("afterend", guidance);
  }

  guidance.innerHTML = `
    <h3>Jak zaplanować trening?</h3>
    <p>
      <strong>Trening całego ciała (Full Body):</strong>
      Dobry plan obejmuje ćwiczenia angażujące wszystkie główne partie
      mięśniowe. Po takim treningu warto przeznaczyć 1–2 dni na regenerację.
    </p>
    <p>
      <strong>Trening dzielony (Push–Pull–Legs):</strong>
      Możesz również podzielić treningi na krótsze sesje:
    </p>
    <ul>
      <li><strong>Push:</strong> klatka piersiowa, barki i triceps.</li>
      <li><strong>Pull:</strong> plecy i biceps.</li>
      <li><strong>Legs:</strong> nogi.</li>
    </ul>
    <p>
      Wybierz sposób treningu, który najlepiej odpowiada Twojemu
      poziomowi energii, dostępnemu czasowi i możliwościom regeneracji.
    </p>
  `;
}

/* ===================== EXERCISE LIBRARY ===================== */

function renderPlan() {
  const container = document.getElementById("exerciseList");
  if (!container) return;

  const search = (
    document.getElementById("exerciseSearch")?.value || ""
  ).toLowerCase();

  const category =
    document.getElementById("categoryFilter")?.value || "all";

  const filtered = exercises.filter(exercise => {
    const matchesSearch =
      exercise.name.toLowerCase().includes(search) ||
      exercise.category.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || category === exercise.category;

    return matchesSearch && matchesCategory;
  });

  if (!filtered.length) {
    container.innerHTML = `<div class="empty-state">Nie znaleziono ćwiczeń.</div>`;
  } else {
    container.innerHTML = filtered.map((exercise, index) => `
      <article
        class="exercise-row"
        data-open-exercise="${escapeHTML(exercise.id)}"
        tabindex="0"
        role="button"
        aria-label="Otwórz ćwiczenie ${escapeHTML(exercise.name)}"
      >
        <div class="exercise-thumb">
          ${exercise.duration ? "◷" : "↗"}
        </div>
        <div class="exercise-row-info">
          <h3>${escapeHTML(exercise.name)}</h3>
          <p>
            ${escapeHTML(exercise.category)}
            ·
            ${exercise.duration
              ? escapeHTML(exercise.duration)
              : `${exercise.sets} serie · ${escapeHTML(exercise.reps)} powtórzeń`
            }
          </p>
        </div>
        <span class="arrow">→</span>
      </article>
    `).join("");
  }

  renderTrainingGuidance();
}

document.getElementById("exerciseSearch")?.addEventListener("input", renderPlan);
document.getElementById("categoryFilter")?.addEventListener("change", renderPlan);

/* ===================== MODAL ===================== */

function openModal() {
  const backdrop = document.getElementById("exerciseModal");
  if (!backdrop) return;

  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeExerciseModal() {
  const backdrop = document.getElementById("exerciseModal");
  if (!backdrop) return;

  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("closeModal")?.addEventListener("click", closeExerciseModal);

document.getElementById("exerciseModal")?.addEventListener("click", event => {
  if (event.target.id === "exerciseModal") closeExerciseModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeExerciseModal();

  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches("[data-open-exercise]")
  ) {
    event.preventDefault();
    openExerciseModal(event.target.dataset.openExercise);
  }
});

/* ===================== EXERCISE DETAILS ===================== */

function openExerciseModal(exerciseId) {
  const exercise = exercises.find(item => item.id === exerciseId);
  if (!exercise) return;

  const content = document.getElementById("modalContent");
  if (!content) return;

  let media = `
    <div class="video-placeholder">
      <div class="media-empty">
        <span>▧</span>
        <strong>Miejsce na ilustrację lub film</strong>
        <p>Materiał instruktażowy będzie dostępny tutaj.</p>
      </div>
    </div>
  `;

  if (exercise.mediaUrl) {
    if (exercise.mediaType === "video") {
      media = `
        <div class="video-placeholder">
          <video controls playsinline>
            <source src="${escapeHTML(exercise.mediaUrl)}">
          </video>
        </div>
      `;
    } else {
      media = `
        <div class="video-placeholder image-media">
          <img src="${escapeHTML(exercise.mediaUrl)}"
               alt="${escapeHTML(exercise.name)}">
        </div>
      `;
    }
  }

  content.innerHTML = `
    <p class="eyebrow">${escapeHTML(exercise.category)}</p>
    <h2 id="modalTitle">${escapeHTML(exercise.name)}</h2>
    <p class="description">${escapeHTML(exercise.description)}</p>

    ${media}

    <h3>Jak wykonać ćwiczenie?</h3>
    <ol class="instruction-list">
      ${exercise.steps.map(step => `<li>${escapeHTML(step)}</li>`).join("")}
    </ol>

    <h3>Plan ćwiczenia</h3>
    <div class="prescription">
      ${
        exercise.duration
          ? `<span>Czas: ${escapeHTML(exercise.duration)}</span>`
          : `
            <span>${exercise.sets} serie</span>
            <span>${escapeHTML(exercise.reps)} powtórzeń</span>
          `
      }
      <span>${escapeHTML(exercise.equipment)}</span>
    </div>

    <button class="primary-button modal-add-button"
      data-add-exercise="${escapeHTML(exercise.id)}">
      + Dodaj do planu
    </button>
  `;

  openModal();
}

/* ===================== ADD EXERCISES ===================== */

let selectedDateForNewExercise = null;

function addExerciseToDate(exerciseId, date) {
  const exercise = exercises.find(item => item.id === exerciseId);
  if (!exercise) return;

  const repetitions = exercise.duration || (parseInt(exercise.reps, 10) || 10);

  trainingPlan.push({
    id: createId(),
    exerciseId: exercise.id,
    name: exercise.name,
    category: exercise.category,
    sets: exercise.sets,
    reps: exercise.reps,
    duration: exercise.duration || "",
    setDetails: Array.from(
      { length: exercise.sets || 1 },
      () => ({ reps: repetitions, weight: "" })
    ),
    weight: "",
    notes: "",
    completed: false,
    date
  });

  savePlan();
  renderTrainingPlan();
  renderDashboard();
  renderProgress();
  showToast(`${exercise.name} dodano do planu.`);
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-exercise]");
  const card = event.target.closest("[data-open-exercise]");

  if (addButton) {
    event.preventDefault();

    const id = addButton.dataset.addExercise;
    const date = selectedDateForNewExercise || todayString();

    selectedDateForNewExercise = null;
    closeExerciseModal();
    addExerciseToDate(id, date);
    return;
  }

  if (card) {
    openExerciseModal(card.dataset.openExercise);
  }
});

/* ===================== DASHBOARD CARDS ===================== */

function renderDashboardExercises() {
  const container = document.getElementById("dashboardExercises");
  if (!container) return;

  container.innerHTML = exercises.slice(0, 3).map((exercise, index) => `
    <article
      class="exercise-card"
      data-open-exercise="${escapeHTML(exercise.id)}"
      tabindex="0"
      role="button"
    >
      <div class="card-top">
        <span class="category-tag">${escapeHTML(exercise.category)}</span>
        <span class="card-number">0${index + 1}</span>
      </div>
      <h3>${escapeHTML(exercise.name)}</h3>
      <p>${escapeHTML(exercise.description)}</p>
      <div class="card-bottom">
        <span>${exercise.duration
          ? escapeHTML(exercise.duration)
          : `${exercise.sets} serie · ${escapeHTML(exercise.reps)}`
        }</span>
        <b>Zobacz szczegóły →</b>
      </div>
    </article>
  `).join("");
}

/* ===================== TRAINING PLAN ===================== */

function renderTrainingPlan() {
  const container = document.getElementById("trainingPlanList");
  if (!container) return;

  if (!trainingPlan.length) {
    container.innerHTML = `
      <div class="empty-state plan-empty">
        <h3>Twój plan jest jeszcze pusty</h3>
        <p>Dodaj ćwiczenia z listy, aby zaplanować trening.</p>
        <button class="primary-button" data-go="list">
          Zobacz ćwiczenia
        </button>
      </div>
    `;
    return;
  }

  const byDate = {};

  trainingPlan.forEach(entry => {
    if (!byDate[entry.date]) byDate[entry.date] = [];
    byDate[entry.date].push(entry);
  });

  const dates = Object.keys(byDate).sort((a, b) => b.localeCompare(a));
  const byMonth = {};

  dates.forEach(date => {
    const month = date.slice(0, 7);
    if (!byMonth[month]) byMonth[month] = [];
    byMonth[month].push(date);
  });

  container.innerHTML = Object.entries(byMonth).map(([month, monthDates]) => `
    <section class="training-month">
      <div class="training-month-heading">
        <div>
          <p class="eyebrow">HISTORIA TRENINGÓW</p>
          <h2>${escapeHTML(formatMonth(month))}</h2>
        </div>
        <span class="month-count">${monthDates.length} ${
          monthDates.length === 1 ? "trening" : "dni treningowych"
        }</span>
      </div>

      <div class="training-month-days">
        ${monthDates.map(date => {
          const dayEntries = byDate[date];
          const done = dayEntries.filter(entry => entry.completed === true).length;
          const allDone = done === dayEntries.length;

          return `
            <details class="training-day" ${date === dates[0] ? "open" : ""}>
              <summary class="training-day-summary">
                <div class="training-day-info">
                  <span class="training-day-date">${escapeHTML(formatDate(date))}</span>
                  <span class="training-day-count">
                    ${done} z ${dayEntries.length} ćwiczeń wykonanych
                  </span>
                </div>

                <div class="training-day-actions">
                  ${allDone
                    ? `<span class="day-complete-label">✓ Wykonano</span>`
                    : `<span class="day-pending-label">W trakcie</span>`
                  }
                  <button type="button" class="plan-button pdf-button"
                    data-export-date="${date}">
                    Pobierz PDF
                  </button>
                  <span class="training-chevron">⌄</span>
                </div>
              </summary>

              <div class="training-day-content">
                ${dayEntries.map(entry => {
                  const sets = defaultSetDetails(entry);
                  const isDone = entry.completed === true;

                  return `
                    <article class="planned-exercise ${isDone ? "exercise-completed" : ""}">
                      <div class="planned-exercise-main">
                        <span class="exercise-category">${escapeHTML(entry.category || "")}</span>
                        <h3>${escapeHTML(entry.name)}</h3>

                        <div class="planned-sets">
                          ${sets.map((set, index) => `
                            <span>
                              Seria ${index + 1}: ${escapeHTML(set.reps)}
                              ${set.weight ? ` · ${escapeHTML(set.weight)} kg` : ""}
                            </span>
                          `).join("")}
                        </div>

                        ${entry.notes ? `
                          <p class="planned-exercise-notes">
                            ${escapeHTML(entry.notes)}
                          </p>
                        ` : ""}

                        <div class="completion-area">
                          <button
                            type="button"
                            class="completion-button ${isDone ? "completed" : ""}"
                            data-toggle-completion="${escapeHTML(entry.id)}"
                          >
                            ${isDone ? "✓ Wykonane — cofnij" : "○ Oznacz jako wykonane"}
                          </button>
                        </div>
                      </div>

                      <div class="planned-exercise-actions">
                        <button class="plan-button"
                          data-edit-entry="${escapeHTML(entry.id)}">
                          Edytuj
                        </button>
                        <button class="plan-button delete-button"
                          data-delete-entry="${escapeHTML(entry.id)}">
                          Usuń
                        </button>
                      </div>
                    </article>
                  `;
                }).join("")}

                <button class="add-more-button" data-add-to-date="${date}">
                  + Dodaj kolejne ćwiczenie
                </button>
              </div>
            </details>
          `;
        }).join("")}
      </div>
    </section>
  `).join("");
}

/* ===================== COMPLETION TRACKING ===================== */

function toggleExerciseCompletion(id) {
  const entry = trainingPlan.find(item => item.id === id);
  if (!entry) return;

  entry.completed = entry.completed !== true;

  savePlan();
  renderTrainingPlan();
  renderDashboard();
  renderProgress();

  showToast(
    entry.completed
      ? "Ćwiczenie oznaczone jako wykonane."
      : "Cofnięto oznaczenie wykonania."
  );
}

/* ===================== SET EDITOR ===================== */

function createSetRow(set, index) {
  return `
    <div class="set-editor-row">
      <strong class="set-number">${index + 1}</strong>

      <input class="set-reps" type="number" min="1" max="100"
        value="${escapeHTML(set.reps)}" placeholder="Powtórzenia" required>

      <input class="set-weight" type="number" min="0" step="0.5"
        value="${escapeHTML(set.weight || "")}" placeholder="kg">

      <button type="button" class="remove-set-button" data-remove-set
        aria-label="Usuń serię">×</button>
    </div>
  `;
}

function updateSetNumbers() {
  document.querySelectorAll(".set-editor-row").forEach((row, index) => {
    row.querySelector(".set-number").textContent = index + 1;
  });
}

function editEntry(id) {
  const entry = trainingPlan.find(item => item.id === id);
  if (!entry) return;

  entry.setDetails = defaultSetDetails(entry);

  const content = document.getElementById("modalContent");
  if (!content) return;

  const isDuration = Boolean(entry.duration);

  content.innerHTML = `
    <p class="eyebrow">TWÓJ PLAN TRENINGOWY</p>
    <h2 id="modalTitle">Edytuj ćwiczenie</h2>
    <p class="description">${escapeHTML(entry.name)}</p>

    <form id="editWorkoutForm">
      <div class="set-editor-heading">
        <span>Seria</span>
        <span>${isDuration ? "Czas" : "Powtórzenia"}</span>
        <span>Ciężar (kg)</span>
        <span></span>
      </div>

      <div id="setEditorRows">
        ${entry.setDetails.map(createSetRow).join("")}
      </div>

      <button type="button" class="add-set-button" id="addSetButton">
        + Dodaj serię
      </button>

      <div class="field full workout-notes-field">
        <label for="workoutNotes">Notatki</label>
        <textarea id="workoutNotes"
          placeholder="Dodaj notatki do ćwiczenia...">${escapeHTML(entry.notes || "")}</textarea>
      </div>

      <button type="submit" class="primary-button save-workout-button">
        Zapisz zmiany
      </button>
    </form>
  `;

  openModal();

  document.getElementById("addSetButton").addEventListener("click", () => {
    const rows = document.getElementById("setEditorRows");
    const defaultValue = isDuration
      ? entry.duration
      : (parseInt(entry.reps, 10) || 10);

    rows.insertAdjacentHTML("beforeend", createSetRow({
      reps: defaultValue,
      weight: ""
    }, rows.children.length));

    updateSetNumbers();
  });

  document.getElementById("setEditorRows").addEventListener("click", event => {
    const button = event.target.closest("[data-remove-set]");
    if (!button) return;

    button.closest(".set-editor-row").remove();
    updateSetNumbers();
  });

  document.getElementById("editWorkoutForm").addEventListener("submit", event => {
    event.preventDefault();

    const rows = [...document.querySelectorAll(".set-editor-row")];

    if (!rows.length) {
      showToast("Dodaj przynajmniej jedną serię.");
      return;
    }

    entry.setDetails = rows.map(row => ({
      reps: row.querySelector(".set-reps").value,
      weight: row.querySelector(".set-weight").value
    }));

    entry.sets = entry.setDetails.length;
    entry.reps = entry.setDetails.map(set => set.reps).join(", ");
    entry.weight = "";
    entry.notes = document.getElementById("workoutNotes").value;

    savePlan();
    closeExerciseModal();
    renderTrainingPlan();
    renderDashboard();
    renderProgress();

    showToast("Zmiany zapisane.");
  });
}

/* ===================== DELETE / ADD TO DAY / EXPORT ===================== */

function deleteEntry(id) {
  if (!confirm("Czy na pewno chcesz usunąć to ćwiczenie?")) return;

  trainingPlan = trainingPlan.filter(item => item.id !== id);

  savePlan();
  renderTrainingPlan();
  renderDashboard();
  renderProgress();

  showToast("Ćwiczenie usunięte.");
}

document.addEventListener("click", event => {
  const edit = event.target.closest("[data-edit-entry]");
  const remove = event.target.closest("[data-delete-entry]");
  const addToDate = event.target.closest("[data-add-to-date]");
  const exportButton = event.target.closest("[data-export-date]");
  const completion = event.target.closest("[data-toggle-completion]");

  if (completion) {
    event.preventDefault();
    event.stopPropagation();
    toggleExerciseCompletion(completion.dataset.toggleCompletion);
    return;
  }

  if (edit) {
    event.preventDefault();
    editEntry(edit.dataset.editEntry);
    return;
  }

  if (remove) {
    event.preventDefault();
    deleteEntry(remove.dataset.deleteEntry);
    return;
  }

  if (addToDate) {
    event.preventDefault();
    selectedDateForNewExercise = addToDate.dataset.addToDate;
    showView("list");
    showToast("Wybierz ćwiczenie, aby dodać je do wybranego dnia.");
    return;
  }

  if (exportButton) {
    event.preventDefault();
    event.stopPropagation();
    exportWorkoutPDF(exportButton.dataset.exportDate);
  }
});

function exportWorkoutPDF(date) {
  const entries = trainingPlan.filter(item => item.date === date);

  if (!entries.length) {
    showToast("Brak ćwiczeń do eksportu.");
    return;
  }

  const rows = entries.map((entry, index) => {
    const sets = defaultSetDetails(entry);

    return `
      <article class="exercise">
        <h2>${index + 1}. ${escapeHTML(entry.name)}</h2>
        <p><strong>Status:</strong> ${entry.completed ? "Wykonane" : "Zaplanowane"}</p>
        ${sets.map((set, i) => `
          <p>
            <strong>Seria ${i + 1}:</strong>
            ${escapeHTML(set.reps)}
            ${entry.duration ? "" : "powtórzeń"}
            ${set.weight ? ` · ${escapeHTML(set.weight)} kg` : ""}
          </p>
        `).join("")}
        ${entry.notes ? `<p><strong>Notatki:</strong> ${escapeHTML(entry.notes)}</p>` : ""}
      </article>
    `;
  }).join("");

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    showToast("Zezwól przeglądarce na otwieranie nowych okien.");
    return;
  }

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="pl">
    <head>
      <meta charset="UTF-8">
      <title>Active 2027 - ${escapeHTML(date)}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 760px;
          margin: 40px auto;
          padding: 0 24px;
          color: #222;
          line-height: 1.5;
        }
        header {
          border-bottom: 3px solid #244d3b;
          padding-bottom: 18px;
          margin-bottom: 28px;
        }
        .brand {
          color: #244d3b;
          font-size: 13px;
          font-weight: bold;
          letter-spacing: 3px;
        }
        h1 { font-size: 28px; margin-bottom: 5px; }
        .date { color: #666; }
        .exercise {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 16px 20px;
          margin-bottom: 16px;
          break-inside: avoid;
        }
        .exercise h2 { font-size: 18px; color: #244d3b; }
        footer {
          margin-top: 36px;
          border-top: 1px solid #ddd;
          padding-top: 12px;
          font-size: 12px;
          color: #777;
        }
      </style>
    </head>
    <body>
      <header>
        <div class="brand">ACTIVE 2027</div>
        <h1>Plan treningowy</h1>
        <p class="date">${escapeHTML(formatDate(date))}</p>
      </header>
      ${rows}
      <footer>Active 2027 — Twój plan aktywności</footer>
      <script>
        window.onload = function() { window.print(); };
      <\/script>
    </body>
    </html>
  `);

  printWindow.document.close();
}

/* ===================== DASHBOARD ===================== */

function renderDashboard() {
  const exerciseCount = document.getElementById("exerciseCount");
  const workoutCount = document.getElementById("workoutCount");
  const lastWorkout = document.getElementById("lastWorkout");

  const dates = plannedDates().sort((a, b) => b.localeCompare(a));

  if (exerciseCount) exerciseCount.textContent = exercises.length;
  if (workoutCount) workoutCount.textContent = completedDates().length;

  if (lastWorkout) {
    lastWorkout.textContent = completedDates().length
      ? formatDate(completedDates()[0])
      : "Brak treningów";
  }

  renderDashboardExercises();
}

/* ===================== PROGRESS DASHBOARD ===================== */

function renderProgress() {
  const container = document.getElementById("historyList");
  if (!container) return;

  const done = completedEntries();
  const dates = completedDates();
  const totalSets = done.reduce(
    (total, entry) => total + defaultSetDetails(entry).length, 0
  );

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const thisMonthEntries = done.filter(entry => entry.date.startsWith(currentMonth));
  const thisMonthDates = [...new Set(thisMonthEntries.map(entry => entry.date))];

  const lastDate = dates[0];
  const recentDates = [];

  for (let i = 7; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i * 7);
    recentDates.push(d.toISOString().slice(0, 10));
  }

  const weeklyCounts = recentDates.map(date => {
    const start = new Date(`${date}T12:00:00`);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);

    return dates.filter(value => {
      const current = new Date(`${value}T12:00:00`);
      return current >= start && current < end;
    }).length;
  });

  const maxWeekly = Math.max(1, ...weeklyCounts);

  const history = [...done].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  container.innerHTML = `
    <div class="progress-dashboard">

      <div class="progress-intro">
        <p class="eyebrow">TWOJA AKTYWNOŚĆ</p>
        <h2>Każdy krok ma znaczenie.</h2>
        <p>Śledź wykonane ćwiczenia i obserwuj swoją regularność.</p>
      </div>

      <div class="progress-stats">
        <div class="progress-stat-card">
          <span>Wykonane ćwiczenia</span>
          <strong>${done.length}</strong>
          <small>łącznie</small>
        </div>

        <div class="progress-stat-card">
          <span>Dni treningowe</span>
          <strong>${dates.length}</strong>
          <small>zakończone dni z aktywnością</small>
        </div>

        <div class="progress-stat-card">
          <span>Wykonane serie</span>
          <strong>${totalSets}</strong>
          <small>łącznie</small>
        </div>

        <div class="progress-stat-card">
          <span>W tym miesiącu</span>
          <strong>${thisMonthDates.length}</strong>
          <small>dni z wykonanymi ćwiczeniami</small>
        </div>
      </div>

      <section class="progress-panel">
        <div class="progress-panel-heading">
          <div>
            <p class="eyebrow">REGULARNOŚĆ</p>
            <h3>Aktywność w ostatnich tygodniach</h3>
          </div>
          <span class="progress-period">8 tygodni</span>
        </div>

        <div class="weekly-chart">
          ${weeklyCounts.map((count, index) => `
            <div class="weekly-chart-column">
              <strong>${count}</strong>
              <div class="weekly-chart-track">
                <div class="weekly-chart-bar"
                  style="height:${Math.max(5, count / maxWeekly * 100)}%">
                </div>
              </div>
              <small>${index === 7 ? "Teraz" : `T-${7 - index}`}</small>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="progress-panel">
        <div class="progress-panel-heading">
          <div>
            <p class="eyebrow">OSTATNIA AKTYWNOŚĆ</p>
            <h3>Wykonane ćwiczenia</h3>
          </div>
          <span class="progress-period">${done.length} łącznie</span>
        </div>

        ${history.length ? `
          <div class="progress-history">
            ${history.map(entry => `
              <div class="progress-history-item">
                <div class="progress-history-icon">✓</div>
                <div class="progress-history-info">
                  <strong>${escapeHTML(entry.name)}</strong>
                  <small>
                    ${escapeHTML(formatDate(entry.date))}
                    · ${defaultSetDetails(entry).length} serie
                  </small>
                </div>
                <span class="progress-done-label">Wykonane</span>
              </div>
            `).join("")}
          </div>
        ` : `
          <div class="progress-empty">
            <div class="progress-empty-icon">↗</div>
            <h3>Twoja historia dopiero się zaczyna</h3>
            <p>
              Gdy wykonasz ćwiczenie, kliknij przycisk
              „Oznacz jako wykonane” w zakładce Plan treningowy.
              Tutaj automatycznie pojawi się Twoja aktywność.
            </p>
          </div>
        `}
      </section>

      <section class="progress-panel progress-last-panel">
        <p class="eyebrow">OSTATNI TRENING</p>
        <h3>${lastDate ? escapeHTML(formatDate(lastDate)) : "Jeszcze brak ukończonych ćwiczeń"}</h3>
        <p>
          ${lastDate
            ? "Świetnie! Twoja ostatnia aktywność została zapisana."
            : "Dodaj ćwiczenia do planu i oznacz je jako wykonane, aby rozpocząć śledzenie postępów."
          }
        </p>
      </section>

    </div>
  `;
}

/* ===================== TOAST ===================== */

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);

  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/* ===================== INITIALIZE ===================== */

function initializeApp() {
  const todayLabel = document.getElementById("todayLabel");
  const year = document.getElementById("year");

  if (todayLabel) {
    todayLabel.textContent = new Intl.DateTimeFormat("pl-PL", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date());
  }

  if (year) year.textContent = new Date().getFullYear();

  updateStorageStatus(true);
  renderDashboard();
  renderPlan();
  renderTrainingPlan();
  renderProgress();
}

document.addEventListener("DOMContentLoaded", initializeApp);
