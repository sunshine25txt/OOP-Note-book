/* =============================================================
   Java OOP Study Hub — front-page logic
   - renders lecture / PYQ / TT cards from catalog.js
   - drives theme switcher + dark mode toggle
   - mounts bookmark stars on each card
   - delegates starred-dashboard rendering to dashboard.js
   ============================================================= */

(function () {
  "use strict";

  const C  = window.OOP_CATALOG;
  const B  = window.OOPBookmarks;
  const UI = window.OOPBookmarksUI;

  const STUDY_ACTION = {
    label: "Study chapter",
    tipReady: "Open the full lecture page — theory, edge cases, common mistakes, exam questions.",
    tipSoon: "Coming soon — opens the full lecture page with theory, edge cases, and common mistakes as stacked sections.",
  };

  const STORAGE_KEY_THEME = "oop-hub.theme";
  const STORAGE_KEY_MODE  = "oop-hub.mode";
  const DEFAULT_THEME = "arctic-frost";
  const DEFAULT_MODE  = "light";

  /* ---------- rendering ---------- */

  function renderThemeOptions() {
    const select = document.getElementById("theme-select");
    select.innerHTML = C.THEMES
      .map(t => `<option value="${t.slug}">${t.label}</option>`)
      .join("");
  }

  function renderLectureCards() {
    const grid = document.getElementById("lecture-grid");
    grid.innerHTML = C.LECTURES.map(lec => {
      const num   = String(lec.n).padStart(2, "0");
      const ready = C.READY_CHAPTERS.has(lec.n);
      const href  = C.hrefFor({ kind: "lecture", chapter: lec.n });
      const tip   = ready ? STUDY_ACTION.tipReady : STUDY_ACTION.tipSoon;

      const cta = ready
        ? `<a class="study-btn" href="${href}" title="${tip}">
             <span>${STUDY_ACTION.label}</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </a>`
        : `<button type="button" class="study-btn" title="${tip}" disabled>
             <span>${STUDY_ACTION.label}</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </button>`;

      return `
        <article class="lecture-card${ready ? " lecture-card-ready" : ""}"
                 data-card-kind="lecture" data-card-n="${lec.n}">
          <div class="card-head">
            <span class="card-badge">L${num}</span>
            <div>
              <p class="card-chapter">Chapter ${lec.n}${ready ? ' · <span class="card-ready">Ready</span>' : ""}</p>
              <h4 class="card-title">${lec.title}</h4>
            </div>
          </div>
          <p class="card-desc">${lec.desc}</p>
          <div class="card-actions">
            ${cta}
          </div>
        </article>
      `;
    }).join("");

    // Mount stars on each card.
    grid.querySelectorAll(".lecture-card").forEach(card => {
      const n = parseInt(card.dataset.cardN, 10);
      const lec = C.LECTURES.find(l => l.n === n);
      if (!lec) return;
      UI.mountStar(card, {
        target: { kind: "lecture", chapter: n },
        labelFn: () => `L${String(n).padStart(2, "0")} · ${lec.title}`,
        position: "corner",
      });
    });
  }

  function renderLabCards() {
    const grid = document.getElementById("lab-grid");
    if (!grid) return;
    grid.innerHTML = (C.LABS || []).map(lab => {
      const num   = String(lab.n).padStart(2, "0");
      const ready = C.READY_LABS.has(lab.n);
      const href  = C.hrefFor({ kind: "lab", n: lab.n });
      const tip   = ready
        ? "Open this lab — source, walkthrough, expected output, edge cases, mistakes."
        : "Coming soon.";
      const cta = ready
        ? `<a class="study-btn" href="${href}" title="${tip}">
             <span>Open lab</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </a>`
        : `<button type="button" class="study-btn" title="${tip}" disabled>
             <span>Open lab</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </button>`;
      const pairs = lab.pairsWith
        ? `<span class="lab-pair-badge">pairs w/ Ch.${lab.pairsWith}</span>`
        : "";
      return `
        <article class="lecture-card${ready ? " lecture-card-ready" : ""}"
                 data-card-kind="lab" data-card-n="${lab.n}">
          <div class="card-head">
            <span class="card-badge">LAB${num}</span>
            <div>
              <p class="card-chapter">Lab ${lab.n}${ready ? ' · <span class="card-ready">Ready</span>' : ""}${pairs}</p>
              <h4 class="card-title">${lab.title}</h4>
            </div>
          </div>
          <p class="card-desc">${lab.desc}</p>
          <div class="card-actions">${cta}</div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".lecture-card").forEach(card => {
      const n = parseInt(card.dataset.cardN, 10);
      const lab = (C.LABS || []).find(l => l.n === n);
      if (!lab) return;
      UI.mountStar(card, {
        target: { kind: "lab", n },
        labelFn: () => `Lab${String(n).padStart(2, "0")} · ${lab.title}`,
        position: "corner",
      });
    });
  }

  function renderLabPyqCards() {
    const grid = document.getElementById("labpyq-grid");
    if (!grid) return;
    grid.innerHTML = (C.LAB_PYQS || []).map(p => {
      const ready = (C.READY_LAB_PYQS || new Set()).has(p.id);
      const href  = C.hrefFor({ kind: "labpyq", paperId: p.id });
      const tip   = ready
        ? "Open the worked solutions for this lab final set."
        : "Coming soon — solutions in progress.";

      const cta = ready
        ? `<a class="study-btn" href="${href}" title="${tip}">
             <span>Open set</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </a>`
        : `<button type="button" class="study-btn" title="${tip}" disabled>
             <span>Open set</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </button>`;

      return `
        <article class="lecture-card${ready ? " lecture-card-ready" : ""}"
                 data-card-kind="labpyq" data-card-id="${p.id}">
          <div class="card-head">
            <span class="card-badge">LF</span>
            <div>
              <p class="card-chapter">Lab Final ${p.year}${ready ? ' · <span class="card-ready">Solved</span>' : ""}</p>
              <h4 class="card-title">${p.label}</h4>
            </div>
          </div>
          <p class="card-desc">${p.desc}</p>
          <div class="card-actions">
            ${cta}
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".lecture-card").forEach(card => {
      const id = card.dataset.cardId;
      const p = (C.LAB_PYQS || []).find(x => x.id === id);
      if (!p) return;
      UI.mountStar(card, {
        target: { kind: "labpyq", paperId: id },
        labelFn: () => `Lab Final · ${p.label}`,
        position: "corner",
      });
    });
  }

  function renderPyqCards() {
    const grid = document.getElementById("pyq-grid");
    grid.innerHTML = C.PYQ_PAPERS.map(p => {
      const ready = C.READY_PYQS.has(p.id);
      const href  = C.hrefFor({ kind: "pyq", paperId: p.id });
      const tip   = ready
        ? "Open the worked solutions for this paper."
        : "Coming soon — solutions in progress.";

      const cta = ready
        ? `<a class="study-btn" href="${href}" title="${tip}">
             <span>Open paper</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </a>`
        : `<button type="button" class="study-btn" title="${tip}" disabled>
             <span>Open paper</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </button>`;

      return `
        <article class="lecture-card${ready ? " lecture-card-ready" : ""}"
                 data-card-kind="pyq" data-card-id="${p.id}">
          <div class="card-head">
            <span class="card-badge">'${p.id}</span>
            <div>
              <p class="card-chapter">PYQ ${p.year}${ready ? ' · <span class="card-ready">Solved</span>' : ""}</p>
              <h4 class="card-title">${p.label}</h4>
            </div>
          </div>
          <p class="card-desc">${p.desc}</p>
          <div class="card-actions">
            ${cta}
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".lecture-card").forEach(card => {
      const id = card.dataset.cardId;
      const p = C.PYQ_PAPERS.find(x => x.id === id);
      if (!p) return;
      UI.mountStar(card, {
        target: { kind: "pyq", paperId: id },
        labelFn: () => `PYQ '${id} · ${p.label}`,
        position: "corner",
      });
    });
  }

  function renderTtCards() {
    const grid = document.getElementById("tt-grid");
    grid.innerHTML = C.TT_PAPERS.map(p => {
      const ready = C.READY_TTS.has(p.id);
      const href  = C.hrefFor({ kind: "tt", paperId: p.id });
      const tip   = ready
        ? "Open the worked solutions for this term test."
        : "Coming soon — solutions in progress.";

      const cta = ready
        ? `<a class="study-btn" href="${href}" title="${tip}">
             <span>Open test</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </a>`
        : `<button type="button" class="study-btn" title="${tip}" disabled>
             <span>Open test</span>
             <span class="study-btn-arrow" aria-hidden="true">→</span>
           </button>`;

      const badge = p.id.replace("tt", "TT");

      return `
        <article class="lecture-card${ready ? " lecture-card-ready" : ""}"
                 data-card-kind="tt" data-card-id="${p.id}">
          <div class="card-head">
            <span class="card-badge">${badge}</span>
            <div>
              <p class="card-chapter">Term Test · ${p.year}${ready ? ' · <span class="card-ready">Solved</span>' : ""}</p>
              <h4 class="card-title">${p.label}</h4>
            </div>
          </div>
          <p class="card-desc">${p.desc}</p>
          <div class="card-actions">
            ${cta}
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".lecture-card").forEach(card => {
      const id = card.dataset.cardId;
      const p = C.TT_PAPERS.find(x => x.id === id);
      if (!p) return;
      UI.mountStar(card, {
        target: { kind: "tt", paperId: id },
        labelFn: () => `${p.id.replace("tt", "TT")} · ${p.label}`,
        position: "corner",
      });
    });
  }

  /* ---------- theme & mode state ---------- */

  function applyTheme(slug) {
    const valid = C.THEMES.some(t => t.slug === slug) ? slug : DEFAULT_THEME;
    document.documentElement.setAttribute("data-theme", valid);
    document.getElementById("theme-select").value = valid;
    localStorage.setItem(STORAGE_KEY_THEME, valid);
  }

  function applyMode(mode) {
    const valid = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-mode", valid);
    const btn = document.getElementById("mode-toggle");
    btn.setAttribute("aria-label",
      valid === "dark" ? "Switch to light mode" : "Switch to dark mode");
    localStorage.setItem(STORAGE_KEY_MODE, valid);
  }

  /* ---------- hero stats ---------- */

  function updateHeroStats() {
    const l = document.getElementById("stat-lectures");
    const p = document.getElementById("stat-papers");
    const b = document.getElementById("stat-bookmarks");
    if (l) l.textContent = C.LECTURES.length;
    if (p) p.textContent = C.PYQ_PAPERS.length + C.TT_PAPERS.length + (C.LAB_PYQS?.length || 0);
    if (b) b.textContent = B.list().length;
  }

  /* ---------- wiring ---------- */

  function init() {
    renderThemeOptions();
    renderLectureCards();
    renderLabCards();
    renderLabPyqCards();
    renderPyqCards();
    renderTtCards();

    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || DEFAULT_THEME;
    const savedMode  = localStorage.getItem(STORAGE_KEY_MODE)  || DEFAULT_MODE;
    applyTheme(savedTheme);
    applyMode(savedMode);

    document.getElementById("theme-select")
      .addEventListener("change", e => applyTheme(e.target.value));

    document.getElementById("mode-toggle")
      .addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-mode");
        applyMode(current === "dark" ? "light" : "dark");
      });

    updateHeroStats();
    B.onChange(updateHeroStats);

    if (window.OOPDashboard)   window.OOPDashboard.mount();
    if (window.OOPJumpTo)      window.OOPJumpTo.mount();
    if (window.OOPBookmarkNav) window.OOPBookmarkNav.mount("home");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
