
/* =========================================================
   ACTIVE 2027
   Local workout planner
   ========================================================= */

const STORAGE_KEYS = {
  logs: "dtb_logs",
  plan: "dtb_training_plan"
};

/* -------------------------
   EXERCISE LIBRARY
------------------------- */

const exercises = [
  {
    id: "incline-pushup",
    name: "Pompki na podwyższeniu",
    category: "Górna część ciała",
    description:
      "Oprzyj dłonie na stabilnym podwyższeniu. Utrzymuj ciało w jednej linii i powoli opuszczaj klatkę piersiową w kierunku podwyższenia.",
    sets: 2,
    reps: "8–12",
    equipment: "Stabilne podwyższenie"
  },
  {
    id: "chair-squat",
    name: "Przysiady do krzesła",
    category: "Dolna część ciała",
    description:
      "Stań przed stabilnym krzesłem. Cofnij biodra i powoli ugnij kolana, aż lekko dotkniesz siedziska. Następnie spokojnie wróć do pozycji stojącej.",
    sets: 2,
    reps: "8–12",
    equipment: "Krzesło"
  },
  {
    id: "seated-band-row",
    name: "Wiosłowanie gumą w siadzie",
    category: "Plecy",
    description:
      "Usiądź z wyprostowanymi plecami. Umieść gumę wokół stóp i przyciągaj dłonie w kierunku tułowia, kontrolując ruch.",
    sets: 2,
    reps: "10–12",
    equipment: "Guma oporowa"
  },
  {
    id: "arnold-press",
    name: "Lekki Arnold press",
    category: "Barki",
    description:
      "W pozycji siedzącej trzymaj lekkie hantle na wysokości klatki piersiowej. Wykonuj spokojny ruch wyciskania, bez blokowania łokci.",
    sets: 2,
    reps: "8–10",
    equipment: "Lekkie hantle"
  }
];

/* -------------------------
   STORAGE
------------------------- */

function readStorage(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch (error) {
    console.error(`Nie można odczytać danych: ${key}`, error);
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let trainingPlan = readStorage(STORAGE_KEYS.plan);
let logs = readStorage(STORAGE_KEYS.logs);

if (!Array.isArray(trainingPlan)) trainingPlan = [];
if (!Array.isArray(logs)) logs = [];

/* -------------------------
   HELPERS
------------------------- */

function todayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  return new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function formatMonth(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  return new Intl.DateTimeFormat("pl-PL", {
    month: "long",
    year: "numeric"
  }).format(date);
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

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function savePlan() {
  saveStorage(STORAGE_KEYS.plan, trainingPlan);
}

/* -------------------------
   NAVIGATION
------------------------- */

function showView(view) {
  document.querySelectorAll(".view").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(`${view}View`);

  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll("[data-view]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.view === view
    );
  });

  if (view === "dashboard") renderDashboard();
  if (view === "list") renderPlan();
  if (view === "trainingPlan") renderTrainingPlan();
  if (view === "progress") renderProgress();
}

document.addEventListener("click", event => {
  const navigationButton = event.target.closest("[data-view]");

  if (navigationButton) {
    showView(navigationButton.dataset.view);
  }

  const goButton = event.target.closest("[data-go]");

  if (goButton) {
    showView(goButton.dataset.go);
  }
});

/* -------------------------
   EXERCISE LIBRARY
------------------------- */


function renderPlan() {
  const container = document.getElementById("exerciseList");
  if (!container) return;

  const searchInput = document.getElementById("exerciseSearch");
  const categoryFilter = document.getElementById("categoryFilter");

  const search = searchInput?.value.toLowerCase() || "";
  const category = categoryFilter?.value || "all";

  const filtered = exercises.filter(exercise => {
    const matchesSearch =
      exercise.name.toLowerCase().includes(search) ||
      exercise.category.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || exercise.category === category;

    return matchesSearch && matchesCategory;
  });

  if (!filtered.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p>Nie znaleziono ćwiczeń.</p>
      </div>
    `;
  } else {
    container.innerHTML = filtered.map(exercise => `
      <article class="exercise-card">
        <div class="exercise-card-content">
          <span class="exercise-category">
            ${escapeHTML(exercise.category)}
          </span>
          <h3>${escapeHTML(exercise.name)}</h3>
          <p>${escapeHTML(exercise.description)}</p>
          <div class="exercise-meta">
            <span>${exercise.sets} serie</span>
            <span>${escapeHTML(exercise.reps)} powtórzeń</span>
          </div>
        </div>
        <button
          class="btn btn-primary"
          data-add-exercise="${escapeHTML(exercise.id)}"
        >
          Dodaj do planu
        </button>
      </article>
    `).join("");
  }

  // Training guidance below the exercise list
  let guidance = document.getElementById("exerciseGuidance");

  if (!guidance) {
    guidance = document.createElement("div");
    guidance.id = "exerciseGuidance";
    guidance.className = "exercise-guidance";
    container.insertAdjacentElement("afterend", guidance);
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


/* -------------------------
   ADD EXERCISE TO TODAY
------------------------- */

function addExerciseToToday(exerciseId) {
  const exercise = exercises.find(item => item.id === exerciseId);
  if (!exercise) return;

  const entry = {
    id: createId(),
    exerciseId: exercise.id,
    name: exercise.name,
    category: exercise.category,
    sets: exercise.sets,
    reps: exercise.reps,
    weight: "",
    notes: "",
    date: todayString()
  };

  trainingPlan.push(entry);
  savePlan();

  renderTrainingPlan();
  renderDashboard();

  showToast(`${exercise.name} dodano do dzisiejszego planu.`);
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-exercise]");

  if (addButton) {
    addExerciseToToday(addButton.dataset.addExercise);
  }
});

/* -------------------------
   TRAINING PLAN
   Grouped by month and day
------------------------- */

function renderTrainingPlan() {
  const container = document.getElementById("trainingPlanList");
  if (!container) return;

  if (!trainingPlan.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Twój plan jest jeszcze pusty</h3>
        <p>Przejdź do listy ćwiczeń i dodaj pierwsze ćwiczenia.</p>
        <button class="btn btn-primary" data-go="list">
          Zobacz ćwiczenia
        </button>
      </div>
    `;
    return;
  }

  const groupedByDate = {};

  trainingPlan.forEach(entry => {
    if (!groupedByDate[entry.date]) {
      groupedByDate[entry.date] = [];
    }

    groupedByDate[entry.date].push(entry);
  });

  const dates = Object.keys(groupedByDate).sort(
    (a, b) => b.localeCompare(a)
  );

  const groupedByMonth = {};

  dates.forEach(date => {
    const monthKey = date.slice(0, 7);

    if (!groupedByMonth[monthKey]) {
      groupedByMonth[monthKey] = [];
    }

    groupedByMonth[monthKey].push(date);
  });

  container.innerHTML = Object.entries(groupedByMonth)
    .map(([month, monthDates]) => `
      <section class="training-month">
        <h2 class="training-month-title">
          ${escapeHTML(formatMonth(`${month}-01`))}
        </h2>

        <div class="training-month-days">
          ${monthDates.map((date, index) => {
            const entries = groupedByDate[date];
            const isLatest = dates[0] === date;

            return `
              <details
                class="training-day"
                ${isLatest ? "open" : ""}
              >
                <summary class="training-day-summary">
                  <div class="training-day-info">
                    <span class="training-day-date">
                      ${escapeHTML(formatDate(date))}
                    </span>
                    <span class="training-day-count">
                      ${entries.length}
                      ${entries.length === 1 ? "ćwiczenie" : "ćwiczenia"}
                    </span>
                  </div>

                  <div class="training-day-actions">
                    <button
                      type="button"
                      class="btn btn-secondary btn-small"
                      data-export-date="${date}"
                    >
                      Pobierz PDF
                    </button>
                    <span class="training-chevron">⌄</span>
                  </div>
                </summary>

                <div class="training-day-content">
                  ${entries.map(entry => `
                    <article class="planned-exercise">
                      <div class="planned-exercise-main">
                        <h3>${escapeHTML(entry.name)}</h3>
                        <span class="exercise-category">
                          ${escapeHTML(entry.category || "")}
                        </span>

                        <div class="planned-exercise-details">
                          <span>${escapeHTML(entry.sets)} serie</span>
                          <span>${escapeHTML(entry.reps)} powtórzeń</span>
                          ${entry.weight ? `
                            <span>Ciężar: ${escapeHTML(entry.weight)}</span>
                          ` : ""}
                        </div>

                        ${entry.notes ? `
                          <p class="planned-exercise-notes">
                            ${escapeHTML(entry.notes)}
                          </p>
                        ` : ""}
                      </div>

                      <div class="planned-exercise-actions">
                        <button
                          class="btn btn-secondary btn-small"
                          data-edit-entry="${escapeHTML(entry.id)}"
                        >
                          Edytuj
                        </button>
                        <button
                          class="btn btn-danger btn-small"
                          data-delete-entry="${escapeHTML(entry.id)}"
                        >
                          Usuń
                        </button>
                      </div>
                    </article>
                  `).join("")}

                  <button
                    class="btn btn-secondary add-more-button"
                    data-add-to-date="${date}"
                  >
                    + Dodaj kolejne ćwiczenie
                  </button>
                </div>
              </details>
            `;
          }).join("")}
        </div>
      </section>
    `).join("")
    .join("");
}

/* -------------------------
   EDIT AND DELETE ENTRIES
------------------------- */

function editEntry(entryId) {
  const entry = trainingPlan.find(item => item.id === entryId);
  if (!entry) return;

  const sets = prompt("Liczba serii:", entry.sets);
  if (sets === null) return;

  const reps = prompt("Liczba powtórzeń:", entry.reps);
  if (reps === null) return;

  const weight = prompt("Ciężar (opcjonalnie):", entry.weight || "");
  if (weight === null) return;

  const notes = prompt("Notatki (opcjonalnie):", entry.notes || "");
  if (notes === null) return;

  entry.sets = sets;
  entry.reps = reps;
  entry.weight = weight;
  entry.notes = notes;

  savePlan();
  renderTrainingPlan();
  renderDashboard();

  showToast("Ćwiczenie zaktualizowane.");
}

function deleteEntry(entryId) {
  const confirmed = confirm("Czy na pewno chcesz usunąć to ćwiczenie?");

  if (!confirmed) return;

  trainingPlan = trainingPlan.filter(item => item.id !== entryId);

  savePlan();
  renderTrainingPlan();
  renderDashboard();

  showToast("Ćwiczenie usunięte.");
}

document.addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit-entry]");
  const deleteButton = event.target.closest("[data-delete-entry]");

  if (editButton) {
    editEntry(editButton.dataset.editEntry);
  }

  if (deleteButton) {
    deleteEntry(deleteButton.dataset.deleteEntry);
  }
});

/* -------------------------
   ADD TO A SPECIFIC DAY
------------------------- */

let selectedDateForNewExercise = null;

document.addEventListener("click", event => {
  const button = event.target.closest("[data-add-to-date]");

  if (!button) return;

  selectedDateForNewExercise = button.dataset.addToDate;

  showView("list");

  showToast("Wybierz ćwiczenie, aby dodać je do wybranego dnia.");
});

function addExerciseToDate(exerciseId, date) {
  const exercise = exercises.find(item => item.id === exerciseId);
  if (!exercise) return;

  trainingPlan.push({
    id: createId(),
    exerciseId: exercise.id,
    name: exercise.name,
    category: exercise.category,
    sets: exercise.sets,
    reps: exercise.reps,
    weight: "",
    notes: "",
    date
  });

  savePlan();
  renderTrainingPlan();
  renderDashboard();
}

/* Override the library add handler when a specific date was selected. */
document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-exercise]");
  if (!addButton || !selectedDateForNewExercise) return;

  const date = selectedDateForNewExercise;
  selectedDateForNewExercise = null;

  event.stopImmediatePropagation();

  addExerciseToDate(addButton.dataset.addExercise, date);
});

/* -------------------------
   PDF EXPORT
------------------------- */

function exportWorkoutPDF(date) {
  const entries = trainingPlan.filter(item => item.date === date);

  if (!entries.length) {
    showToast("Brak ćwiczeń do eksportu.");
    return;
  }

  const workoutRows = entries.map((entry, index) => `
    <article class="exercise">
      <h2>${index + 1}. ${escapeHTML(entry.name)}</h2>
      <p><strong>Serie:</strong> ${escapeHTML(entry.sets)}</p>
      <p><strong>Powtórzenia:</strong> ${escapeHTML(entry.reps)}</p>
      ${entry.weight ? `
        <p><strong>Ciężar:</strong> ${escapeHTML(entry.weight)}</p>
      ` : ""}
      ${entry.notes ? `
        <p><strong>Notatki:</strong> ${escapeHTML(entry.notes)}</p>
      ` : ""}
    </article>
  `).join("");

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    showToast("Przeglądarka zablokowała nowe okno. Zezwól na wyskakujące okna.");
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
          border-bottom: 3px solid #244c3c;
          padding-bottom: 18px;
          margin-bottom: 28px;
        }
        .brand {
          color: #244c3c;
          font-size: 13px;
          font-weight: bold;
          letter-spacing: 3px;
          text-transform: uppercase;
        }
        h1 {
          margin-bottom: 5px;
          font-size: 28px;
        }
        .date {
          color: #666;
          margin-top: 0;
        }
        .exercise {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 16px 20px;
          margin-bottom: 16px;
          page-break-inside: avoid;
        }
        .exercise h2 {
          font-size: 18px;
          margin-top: 0;
          color: #244c3c;
        }
        .exercise p {
          margin: 5px 0;
        }
        footer {
          margin-top: 36px;
          border-top: 1px solid #ddd;
          padding-top: 12px;
          font-size: 12px;
          color: #777;
        }
        @media print {
          body {
            margin: 15mm auto;
            padding: 0;
          }
          .exercise {
            break-inside: avoid;
          }
        }
      </style>
    </head>
    <body>
      <header>
        <div class="brand">Active 2027</div>
        <h1>Plan treningowy</h1>
        <p class="date">${escapeHTML(formatDate(date))}</p>
      </header>

      ${workoutRows}

      <footer>
        Active 2027 — Twój plan aktywności
      </footer>

      <script>
        window.onload = function() {
          window.print();
        };
      <\/script>
    </body>
    </html>
  `);

  printWindow.document.close();
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-export-date]");
  if (!button) return;

  event.preventDefault();
  event.stopPropagation();

  exportWorkoutPDF(button.dataset.exportDate);
});

/* -------------------------
   DASHBOARD
------------------------- */

function renderDashboard() {
  const exerciseCount = document.getElementById("exerciseCount");
  const workoutCount = document.getElementById("workoutCount");
  const lastWorkout = document.getElementById("lastWorkout");

  const uniqueDates = [...new Set(
    trainingPlan.map(item => item.date)
  )].sort((a, b) => b.localeCompare(a));

  if (exerciseCount) {
    exerciseCount.textContent = exercises.length;
  }

  if (workoutCount) {
    workoutCount.textContent = uniqueDates.length;
  }

  if (lastWorkout) {
    lastWorkout.textContent = uniqueDates.length
      ? formatDate(uniqueDates[0])
      : "Brak treningów";
  }

  const recentContainer = document.getElementById("recentActivity");

  if (recentContainer) {
    if (!uniqueDates.length) {
      recentContainer.innerHTML = `
        <p>Nie masz jeszcze zaplanowanych treningów.</p>
      `;
    } else {
      recentContainer.innerHTML = uniqueDates.slice(0, 3).map(date => {
        const count = trainingPlan.filter(item => item.date === date).length;

        return `
          <div class="recent-activity-item">
            <strong>${escapeHTML(formatDate(date))}</strong>
            <span>${count} ćwiczeń</span>
          </div>
        `;
      }).join("");
    }
  }
}

/* -------------------------
   PROGRESS
------------------------- */

function renderProgress() {
  const container = document.getElementById("progressContent");
  if (!container) return;

  const uniqueDates = [...new Set(
    trainingPlan.map(item => item.date)
  )].sort((a, b) => b.localeCompare(a));

  container.innerHTML = `
    <div class="progress-summary">
      <div class="progress-stat">
        <span class="progress-number">${uniqueDates.length}</span>
        <span class="progress-label">Dni z treningiem</span>
      </div>
      <div class="progress-stat">
        <span class="progress-number">${trainingPlan.length}</span>
        <span class="progress-label">Zaplanowane ćwiczenia</span>
      </div>
    </div>

    ${
      uniqueDates.length
        ? `
          <h3>Historia aktywności</h3>
          <div class="progress-history">
            ${uniqueDates.map(date => `
              <div class="progress-history-item">
                <strong>${escapeHTML(formatDate(date))}</strong>
                <span>
                  ${trainingPlan.filter(item => item.date === date).length}
                  ćwiczeń
                </span>
              </div>
            `).join("")}
          </div>
        `
        : `
          <div class="empty-state">
            <p>Twoja historia treningów pojawi się tutaj.</p>
          </div>
        `
    }
  `;
}

/* -------------------------
   TOAST NOTIFICATIONS
------------------------- */

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) {
    console.log(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);

  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

/* -------------------------
   INITIALIZE APP
------------------------- */

function initializeApp() {
  renderDashboard();
  renderPlan();
  renderTrainingPlan();
  renderProgress();

  const status = document.getElementById("storageStatus");

  if (status) {
    status.textContent = "Wyniki zapisują się automatycznie";
  }
}

document.addEventListener("DOMContentLoaded", initializeApp);
