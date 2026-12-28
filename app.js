
/* =========================================================
   ACTIVE 2027 — Complete application
   Local storage, exercise library, instructions and planner
   ========================================================= */

const STORAGE_KEYS = {
  logs: "dtb_logs",
  plan: "dtb_training_plan"
};

/* =========================================================
   EXERCISE LIBRARY
   Add an image or video URL to mediaUrl whenever available.
   ========================================================= */

const exercises = [
  {
    id: "stationary-bike-warmup",
    name: "Rower stacjonarny – rozgrzewka",
    category: "Całe ciało",
    description: "Spokojna jazda na rowerze stacjonarnym przez około 3 minuty.",
    sets: 1,
    reps: "3 min",
    duration: "3 min",
    equipment: "Rower stacjonarny",
    mediaUrl: "",
    mediaType: "image",
    steps: [
      "Usiądź wygodnie na rowerze stacjonarnym.",
      "Ustaw niski poziom oporu.",
      "Rozpocznij spokojną jazdę w komfortowym tempie.",
      "Utrzymuj równy, swobodny oddech przez około 3 minuty."
    ]
  },
  {
    id: "dynamic-band-warmup",
    name: "Dynamiczna rozgrzewka z gumą",
    category: "Całe ciało",
    description: "Około 3 minuty lekkich, kontrolowanych ruchów z gumą oporową.",
    sets: 1,
    reps: "3 min",
    duration: "3 min",
    equipment: "Guma oporowa",
    mediaUrl: "",
    mediaType: "image",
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
    sets: 2,
    reps: "8–12",
    equipment: "Stabilne podwyższenie",
    mediaUrl: "",
    mediaType: "image",
    steps: [
      "Oprzyj dłonie na stabilnym podwyższeniu, mniej więcej na szerokość barków.",
      "Odsuń stopy do tyłu i utrzymuj ciało w jednej linii.",
      "Powoli uginaj łokcie i opuszczaj klatkę piersiową w kierunku podwyższenia.",
      "Zatrzymaj ruch, zanim stracisz prawidłową pozycję.",
      "Spokojnie wyprostuj ramiona i wróć do pozycji początkowej."
    ]
  },
  {
    id: "chair-squat",
    name: "Przysiady do krzesła",
    category: "Nogi",
    description: "Kontrolowane siadanie na krześle i powrót do pozycji stojącej.",
    sets: 2,
    reps: "8–12",
    equipment: "Stabilne krzesło",
    mediaUrl: "",
    mediaType: "image",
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
    sets: 2,
    reps: "10–12",
    equipment: "Guma oporowa",
    mediaUrl: "",
    mediaType: "image",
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
    sets: 2,
    reps: "8–10",
    equipment: "Lekkie hantle",
    mediaUrl: "",
    mediaType: "image",
    steps: [
      "Usiądź wygodnie z plecami w stabilnej pozycji.",
      "Trzymaj lekkie hantle na wysokości klatki piersiowej.",
      "Ustaw dłonie skierowane w stronę siebie.",
      "Wykonuj spokojny ruch wyciskania, obracając dłonie w komfortowym zakresie.",
      "Powoli wróć do pozycji początkowej."
    ]
  },
  {
    id: "general-cooldown",
    name: "Schłodzenie i kontrolowany oddech",
    category: "Całe ciało",
    description: "Spokojne zakończenie treningu poprzez lekką jazdę na rowerze i naturalne oddychanie.",
    sets: 1,
    reps: "3–5 min",
    duration: "3–5 min",
    equipment: "Rower stacjonarny",
    mediaUrl: "",
    mediaType: "image",
    steps: [
      "Przez 2–3 minuty pedałuj bardzo lekko na rowerze stacjonarnym.",
      "Następnie zatrzymaj się i przyjmij wygodną pozycję.",
      "Przez 1–2 minuty oddychaj spokojnie i naturalnie.",
      "Nie wstrzymuj oddechu ani nie wymuszaj głębokich wdechów.",
      "Pozwól organizmowi stopniowo się wyciszyć."
    ]
  }
];

/* =========================================================
   STORAGE
   ========================================================= */

function readStorage(key, fallback = []) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch (error) {
    console.error("Błąd odczytu danych:", error);
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    updateStorageStatus(true);
  } catch (error) {
    console.error("Błąd zapisu danych:", error);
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

function saveLogs() {
  saveStorage(STORAGE_KEYS.logs, logs);
}

/* =========================================================
   HELPERS
   ========================================================= */

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function todayString() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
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

/* =========================================================
   STATUS INDICATOR
   ========================================================= */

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

/* =========================================================
   NAVIGATION
   ========================================================= */

function showView(view) {
  document.querySelectorAll(".view").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(`${view}View`);

  if (target) target.classList.add("active");

  document.querySelectorAll("[data-view]").forEach(button => {
    button.classList.toggle("active", button.dataset.view === view);
  });

  if (view === "dashboard") renderDashboard();
  if (view === "list") renderPlan();
  if (view === "trainingPlan") renderTrainingPlan();
  if (view === "progress") renderProgress();
}

document.addEventListener("click", event => {
  const navigation = event.target.closest("[data-view]");
  const goButton = event.target.closest("[data-go]");

  if (navigation) showView(navigation.dataset.view);
  if (goButton) showView(goButton.dataset.go);
});

/* =========================================================
   TRAINING GUIDANCE
   Inserted directly below the exercise page heading.
   ========================================================= */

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

/* =========================================================
   EXERCISE LIBRARY
   Original CSS classes restored: exercise-row
   ========================================================= */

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
      category === "all" || exercise.category === category;

    return matchesSearch && matchesCategory;
  });

  if (!filtered.length) {
    container.innerHTML = `
      <div class="empty-state">
        Nie znaleziono ćwiczeń.
      </div>
    `;
    return;
  }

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

      <div>
        <h3>${escapeHTML(exercise.name)}</h3>
        <p>
          ${escapeHTML(exercise.category)}
          ·
          ${
            exercise.duration
              ? escapeHTML(exercise.duration)
              : `${exercise.sets} serie · ${escapeHTML(exercise.reps)} powtórzeń`
          }
        </p>
      </div>

      <span class="arrow">→</span>
    </article>
  `).join("");

  renderTrainingGuidance();
}

document.getElementById("exerciseSearch")?.addEventListener(
  "input",
  renderPlan
);

document.getElementById("categoryFilter")?.addEventListener(
  "change",
  renderPlan
);

/* =========================================================
   EXERCISE MODAL
   Space for a future image or video.
   ========================================================= */

function openExerciseModal(exerciseId) {
  const exercise = exercises.find(item => item.id === exerciseId);
  if (!exercise) return;

  const backdrop = document.getElementById("exerciseModal");
  const content = document.getElementById("modalContent");

  if (!backdrop || !content) return;

  let mediaContent = `
    <div class="video-placeholder">
      <div style="text-align:center;padding:20px">
        <div style="font-size:38px;margin-bottom:12px">▧</div>
        <strong>Miejsce na ilustrację lub film</strong>
        <p style="font-size:11px;color:#b8cfc0;margin-top:8px">
          Materiał instruktażowy będzie dostępny tutaj.
        </p>
      </div>
    </div>
  `;

  if (exercise.mediaUrl) {
    if (exercise.mediaType === "video") {
      mediaContent = `
        <div class="video-placeholder">
          <video controls playsinline>
            <source src="${escapeHTML(exercise.mediaUrl)}">
            Twoja przeglądarka nie obsługuje tego filmu.
          </video>
        </div>
      `;
    } else {
      mediaContent = `
        <div class="video-placeholder" style="background:#f1f5f2">
          <img
            src="${escapeHTML(exercise.mediaUrl)}"
            alt="${escapeHTML(exercise.name)}"
            style="width:100%;height:100%;object-fit:contain"
          >
        </div>
      `;
    }
  }

  content.innerHTML = `
    <p class="eyebrow">${escapeHTML(exercise.category)}</p>

    <h2 id="modalTitle">${escapeHTML(exercise.name)}</h2>

    <p class="description">
      ${escapeHTML(exercise.description)}
    </p>

    ${mediaContent}

    <h3>Jak wykonać ćwiczenie?</h3>

    <ol class="instruction-list">
      ${exercise.steps.map(step => `
        <li>${escapeHTML(step)}</li>
      `).join("")}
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

    <button
      class="primary-button"
      data-add-exercise="${escapeHTML(exercise.id)}"
    >
      + Dodaj do planu
    </button>
  `;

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

document.getElementById("closeModal")?.addEventListener(
  "click",
  closeExerciseModal
);

document.getElementById("exerciseModal")?.addEventListener(
  "click",
  event => {
    if (event.target.id === "exerciseModal") {
      closeExerciseModal();
    }
  }
);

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

/* =========================================================
   ADD EXERCISES TO THE PLAN
   ========================================================= */

let selectedDateForNewExercise = null;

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
    duration: exercise.duration || "",
    weight: "",
    notes: "",
    date
  });

  savePlan();
  renderTrainingPlan();
  renderDashboard();
  renderProgress();

  showToast(`${exercise.name} dodano do planu.`);
}

function addExerciseToToday(exerciseId) {
  addExerciseToDate(exerciseId, todayString());
}

document.addEventListener("click", event => {
  const card = event.target.closest("[data-open-exercise]");
  const addButton = event.target.closest("[data-add-exercise]");

  if (addButton) {
    event.preventDefault();

    const exerciseId = addButton.dataset.addExercise;
    const date = selectedDateForNewExercise || todayString();

    selectedDateForNewExercise = null;
    closeExerciseModal();
    addExerciseToDate(exerciseId, date);
    return;
  }

  if (card) {
    openExerciseModal(card.dataset.openExercise);
  }
});

/* =========================================================
   DASHBOARD EXERCISE CARDS
   ========================================================= */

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
        <span>
          ${exercise.duration
            ? escapeHTML(exercise.duration)
            : `${exercise.sets} serie · ${escapeHTML(exercise.reps)}`
          }
        </span>
        <b>Zobacz szczegóły →</b>
      </div>
    </article>
  `).join("");
}

/* =========================================================
   TRAINING PLAN — MONTHS AND EXPANDABLE DAYS
   ========================================================= */

function renderTrainingPlan() {
  const container = document.getElementById("trainingPlanList");
  if (!container) return;

  if (!trainingPlan.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Twój plan jest jeszcze pusty</h3>
        <p>Przejdź do listy ćwiczeń i dodaj pierwsze ćwiczenia.</p>
        <button class="primary-button" data-go="list">
          Zobacz ćwiczenia
        </button>
      </div>
    `;
    return;
  }

  const groupedByDate = {};

  trainingPlan.forEach(entry => {
    if (!groupedByDate[entry.date]) groupedByDate[entry.date] = [];
    groupedByDate[entry.date].push(entry);
  });

  const dates = Object.keys(groupedByDate).sort(
    (a, b) => b.localeCompare(a)
  );

  const groupedByMonth = {};

  dates.forEach(date => {
    const month = date.slice(0, 7);
    if (!groupedByMonth[month]) groupedByMonth[month] = [];
    groupedByMonth[month].push(date);
  });

  container.innerHTML = Object.entries(groupedByMonth)
    .map(([month, monthDates]) => `
      <section class="training-month">
        <h2 class="training-month-title">
          ${escapeHTML(formatMonth(month))}
        </h2>

        <div class="training-month-days">
          ${monthDates.map(date => {
            const entries = groupedByDate[date];

            return `
              <details
                class="training-day"
                ${date === dates[0] ? "open" : ""}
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
                          ${
                            entry.duration
                              ? `<span>${escapeHTML(entry.duration)}</span>`
                              : `
                                <span>${escapeHTML(entry.sets)} serie</span>
                                <span>${escapeHTML(entry.reps)} powtórzeń</span>
                              `
                          }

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
    `).join("");
}

/* =========================================================
   EDIT AND DELETE PLAN ENTRIES
   ========================================================= */

function editEntry(id) {
  const entry = trainingPlan.find(item => item.id === id);
  if (!entry) return;

  const sets = prompt("Liczba serii:", entry.sets);
  if (sets === null) return;

  const reps = prompt("Liczba powtórzeń lub czas:", entry.reps);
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

  if (edit) {
    event.preventDefault();
    editEntry(edit.dataset.editEntry);
  }

  if (remove) {
    event.preventDefault();
    deleteEntry(remove.dataset.deleteEntry);
  }

  if (addToDate) {
    event.preventDefault();
    selectedDateForNewExercise = addToDate.dataset.addToDate;
    showView("list");
    showToast("Wybierz ćwiczenie, aby dodać je do wybranego dnia.");
  }
});

/* =========================================================
   PDF EXPORT
   ========================================================= */

function exportWorkoutPDF(date) {
  const entries = trainingPlan.filter(item => item.date === date);

  if (!entries.length) {
    showToast("Brak ćwiczeń do eksportu.");
    return;
  }

  const rows = entries.map((entry, index) => `
    <article class="exercise">
      <h2>${index + 1}. ${escapeHTML(entry.name)}</h2>
      <p><strong>Serie:</strong> ${escapeHTML(entry.sets)}</p>
      <p><strong>Powtórzenia / czas:</strong> ${escapeHTML(entry.reps)}</p>
      ${entry.weight ? `<p><strong>Ciężar:</strong> ${escapeHTML(entry.weight)}</p>` : ""}
      ${entry.notes ? `<p><strong>Notatki:</strong> ${escapeHTML(entry.notes)}</p>` : ""}
    </article>
  `).join("");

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

document.addEventListener("click", event => {
  const button = event.target.closest("[data-export-date]");
  if (!button) return;

  event.preventDefault();
  event.stopPropagation();

  exportWorkoutPDF(button.dataset.exportDate);
});

/* =========================================================
   DASHBOARD
   ========================================================= */

function renderDashboard() {
  const exerciseCount = document.getElementById("exerciseCount");
  const workoutCount = document.getElementById("workoutCount");
  const lastWorkout = document.getElementById("lastWorkout");

  const dates = [...new Set(
    trainingPlan.map(item => item.date)
  )].sort((a, b) => b.localeCompare(a));

  if (exerciseCount) exerciseCount.textContent = exercises.length;
  if (workoutCount) workoutCount.textContent = dates.length;

  if (lastWorkout) {
    lastWorkout.textContent = dates.length
      ? formatDate(dates[0])
      : "Brak treningów";
  }

  renderDashboardExercises();
}

/* =========================================================
   PROGRESS AND HISTORY
   ========================================================= */

function renderProgress() {
  const container = document.getElementById("historyList");
  if (!container) return;

  if (!logs.length) {
    container.innerHTML = `
      <p class="empty-state">
        Nie ma jeszcze zapisanych wyników.
      </p>
    `;
    return;
  }

  const sortedLogs = [...logs].sort(
    (a, b) => (b.date || "").localeCompare(a.date || "")
  );

  container.innerHTML = sortedLogs.map(log => `
    <div class="history-item">
      <div>
        <strong>${escapeHTML(log.name || "Ćwiczenie")}</strong>
        <small>
          ${escapeHTML(log.date || "")}
          ${log.sets ? ` · ${escapeHTML(log.sets)} serie` : ""}
          ${log.reps ? ` · ${escapeHTML(log.reps)} powtórzeń` : ""}
          ${log.notes ? ` · ${escapeHTML(log.notes)}` : ""}
        </small>
      </div>
      <span class="history-value">
        ${log.weight ? escapeHTML(log.weight) : ""}
      </span>
    </div>
  `).join("");
}

/* =========================================================
   TOAST
   ========================================================= */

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

/* =========================================================
   INITIALIZE
   ========================================================= */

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
