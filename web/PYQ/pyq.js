/* =============================================================
   PYQ page — router, renderer, theme wiring
   URL:  pyq.html?y=22   → loads content/y22.js (window.PYQ)
   ============================================================= */

const THEMES = window.OOP_CATALOG.THEMES;

const STORAGE_KEY_THEME = "oop-hub.theme";
const STORAGE_KEY_MODE  = "oop-hub.mode";
const DEFAULT_THEME = "arctic-frost";
const DEFAULT_MODE  = "light";

/* ---------- Theme wiring (mirrors lecture.js) ---------- */
function renderThemeOptions() {
  const select = document.getElementById("theme-select");
  select.innerHTML = THEMES
    .map(t => `<option value="${t.slug}">${t.label}</option>`)
    .join("");
}
function applyTheme(slug) {
  const valid = THEMES.some(t => t.slug === slug) ? slug : DEFAULT_THEME;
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

/* ---------- Renderers ---------- */
function renderSource(src) {
  if (src.kind === "pdf") {
    return `
      <div class="pyq-source-frame">
        <iframe src="${src.src}#view=FitH" title="${src.label || 'Original paper'}" loading="lazy"></iframe>
      </div>`;
  }
  if (src.kind === "image") {
    return `
      <div class="pyq-source-frame">
        <img src="${src.src}" alt="${src.label || 'Original page'}" loading="lazy" />
      </div>`;
  }
  return "";
}

function renderQuestion(q) {
  const quote = q.questionHtml
    ? `<blockquote class="pyq-quote">${q.questionHtml}</blockquote>` : "";
  const sol = q.solutionHtml
    ? `<details class="pyq-panel">
         <summary class="pyq-panel-title">Answer</summary>
         ${q.solutionHtml}
       </details>` : "";
  const exp = q.explanationHtml
    ? `<details class="pyq-panel">
         <summary class="pyq-panel-title is-explain">Why</summary>
         ${q.explanationHtml}
       </details>` : "";

  return `
    <section class="pyq-question" id="q${cssId(q.n)}">
      <div class="pyq-q-head">
        <span class="pyq-q-num">Q${q.n}</span>
        <h3 class="pyq-q-topic">${q.topic || ""}</h3>
        ${q.marks != null ? `<span class="pyq-q-marks">${q.marks} marks</span>` : ""}
      </div>
      ${quote}
      ${sol}
      ${exp}
    </section>`;
}

function cssId(n) {
  return String(n).replace(/[^a-zA-Z0-9]/g, "_");
}

function renderPaper(paper) {
  const isTT = (paper.id || "").startsWith("tt");
  const kind = isTT ? "TT" : "PYQ";
  document.getElementById("pyq-title").textContent = paper.label;
  document.getElementById("pyq-eyebrow").textContent = `${kind} ${paper.year}`;
  const meta = document.getElementById("pyq-meta");
  if (paper.course) meta.textContent = paper.course;
  document.getElementById("crumb-pyq").textContent = `${paper.year} · ${paper.label}`;
  document.title = `Java OOP Study Hub · ${kind} ${paper.year}`;

  const main = document.getElementById("pyq-main");

  const sourcesHtml = (paper.sources || []).map((s, i) => `
    <div class="pyq-source-block">
      <div class="pyq-source-head">
        <h3>${s.label || (i === 0 ? "Original paper" : `Page ${i + 1}`)}</h3>
        <a href="${s.src}" target="_blank" rel="noopener">Open in new tab ↗</a>
      </div>
      ${renderSource(s)}
    </div>`).join("");

  const headerPills = [
    paper.marks != null ? `<span>${paper.marks} marks</span>` : null,
    paper.durationHours != null ? `<span>${paper.durationHours}h duration</span>` : null,
    paper.questions ? `<span>${paper.questions.length} questions</span>` : null,
  ].filter(Boolean).join("");

  const questionsHtml = (paper.questions || []).map(renderQuestion).join("");

  const kicker = isTT
    ? `${paper.year} Term Test`
    : `${paper.year} Final Exam`;

  main.innerHTML = `
    <header class="pyq-header">
      <p class="pyq-kicker">${kicker}</p>
      <h2 class="pyq-h1">${paper.label}</h2>
      ${paper.course ? `<p class="pyq-meta-line">${paper.course}</p>` : ""}
      ${headerPills ? `<div class="pyq-meta-pills">${headerPills}</div>` : ""}
    </header>
    ${sourcesHtml}
    ${questionsHtml || `<p class="loading">Solutions coming soon — original paper above for reference.</p>`}
  `;

  /* Side-nav links */
  const nav = document.getElementById("pyq-question-nav");
  nav.innerHTML = (paper.questions || []).map(q => `
    <li><a href="#q${cssId(q.n)}">
      <span class="nav-dot" aria-hidden="true"></span>
      <span>Q${q.n}${q.topic ? ` — ${q.topic}` : ""}</span>
    </a></li>`).join("");

  setupScrollSpy();

  /* Bookmark wiring — per-question stars + block sweep. */
  mountQuestionStars(paper);
  mountBlockStarsForPaper(paper);
  registerFocusedResolver(paper);
  handleBookmarkHash();
}

/* ---------- Bookmarks wiring ---------- */

function mountQuestionStars(paper) {
  const isTT = (paper.id || "").startsWith("tt");
  const kind = isTT ? "tt" : "pyq";

  document.querySelectorAll(".pyq-question").forEach(section => {
    const qKey = section.id;                 // e.g. "q3" or "qA_1"
    const head = section.querySelector(".pyq-q-head");
    if (!head) return;
    const topic = section.querySelector(".pyq-q-topic")?.textContent?.trim() || "";
    const qNum  = section.querySelector(".pyq-q-num")?.textContent?.trim() || qKey;

    const slot = document.createElement("span");
    slot.className = "bm-star-slot";
    head.appendChild(slot);

    const label = `${kind === "tt" ? "TT" : "PYQ"} '${paper.id.replace("tt","")} · ${qNum}${topic ? " — " + topic : ""}`;

    window.OOPBookmarksUI.mountStar(slot, {
      target: { kind: "question", paperId: paper.id, qKey },
      labelFn: () => label,
      position: "inline",
    });
  });
}

function mountBlockStarsForPaper(paper) {
  document.querySelectorAll(".pyq-question").forEach(section => {
    const qKey = section.id;
    const candidates = section.querySelectorAll(
      ".pyq-panel table, .pyq-panel pre, [data-bookmark]"
    );
    candidates.forEach((el, i) => {
      if (el.closest(".bm-block-host")) return;

      const bmId = el.dataset.bookmark || `${qKey}-${el.tagName.toLowerCase()}-${i}`;
      const text = (el.textContent || "").trim().replace(/\s+/g, " ");
      const label = text.length > 80 ? text.slice(0, 77) + "…" : text || `Block in ${qKey}`;

      const host = document.createElement("div");
      host.className = "bm-block-host";
      host.id = `bm-${bmId}`;
      el.parentNode.insertBefore(host, el);
      host.appendChild(el);

      window.OOPBookmarksUI.mountStar(host, {
        target: {
          kind: "block",
          page: "pyq",
          locator: { paperId: paper.id, sectionId: qKey },
          bmId,
        },
        labelFn: () => `'${paper.id} · ${label}`,
        position: "corner",
      });
    });
  });
}

function handleBookmarkHash() {
  const hash = decodeURIComponent(location.hash.slice(1));
  if (!hash) return;
  setTimeout(() => {
    const el = document.getElementById(hash) || document.getElementById(`bm-${hash}`);
    if (el && window.OOPBookmarksUI) {
      window.OOPBookmarksUI.flash(el);
      try { el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch {}
    }
  }, 120);
}

function registerFocusedResolver(paper) {
  window.OOP_BOOKMARK_FOCUSED = function () {
    const host = document.querySelector(".bm-block-host:hover");
    if (host) {
      const bmId = host.id.replace(/^bm-/, "");
      const text = (host.textContent || "").trim().replace(/\s+/g, " ");
      const label = text.length > 80 ? text.slice(0, 77) + "…" : text;
      const qSection = host.closest(".pyq-question");
      return {
        target: {
          kind: "block",
          page: "pyq",
          locator: { paperId: paper.id, sectionId: qSection?.id || "" },
          bmId,
        },
        label: `'${paper.id} · ${label}`,
        kind: "block",
        anchor: host.querySelector(".bm-star") || host,
      };
    }

    // Nearest question section to the top of viewport.
    const sections = Array.from(document.querySelectorAll(".pyq-question"));
    const pick = sections
      .map(s => ({ s, top: s.getBoundingClientRect().top }))
      .filter(x => x.top < window.innerHeight * 0.4)
      .pop();
    if (pick) {
      const qKey = pick.s.id;
      const qNum = pick.s.querySelector(".pyq-q-num")?.textContent?.trim() || qKey;
      const topic = pick.s.querySelector(".pyq-q-topic")?.textContent?.trim() || "";
      const star = pick.s.querySelector(".pyq-q-head .bm-star");
      return {
        target: { kind: "question", paperId: paper.id, qKey },
        label: `${paper.id.startsWith("tt") ? "TT" : "PYQ"} '${paper.id.replace("tt","")} · ${qNum}${topic ? " — " + topic : ""}`,
        kind: "question",
        anchor: star || pick.s,
      };
    }
    return null;
  };
}

/* ---------- Scroll-spy for side nav ---------- */
function setupScrollSpy() {
  const links = Array.from(document.querySelectorAll("#pyq-question-nav a"));
  const sections = links
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length) return;

  const map = new Map();
  sections.forEach((s, i) => map.set(s, links[i].parentElement));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const li = map.get(entry.target);
      if (!li) return;
      if (entry.isIntersecting) {
        document.querySelectorAll("#pyq-question-nav li.is-current")
          .forEach(el => el.classList.remove("is-current"));
        li.classList.add("is-current");
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });

  sections.forEach(s => observer.observe(s));
}

/* ---------- Loader ---------- */
function contentPath(id) {
  return (id.startsWith("tt") || id.startsWith("practice")) ? `content/${id}.js` : `content/y${id}.js`;
}
function loadPaper(id) {
  const script = document.createElement("script");
  script.src = contentPath(id);
  script.onload = () => {
    if (window.PYQ) renderPaper(window.PYQ);
    else showMissing(id);
  };
  script.onerror = () => showMissing(id);
  document.head.appendChild(script);
}
function showMissing(id) {
  document.getElementById("pyq-main").innerHTML = `
    <div class="lec-missing">
      <h2>Paper not found</h2>
      <p>No content file at <code>pyq/${contentPath(id)}</code>.</p>
      <p><a href="../index.html">← Back to home</a></p>
    </div>`;
}

/* ---------- Init ---------- */
function init() {
  renderThemeOptions();
  const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || DEFAULT_THEME;
  const savedMode  = localStorage.getItem(STORAGE_KEY_MODE)  || DEFAULT_MODE;
  applyTheme(savedTheme);
  applyMode(savedMode);

  document.getElementById("theme-select")
    .addEventListener("change", e => applyTheme(e.target.value));
  document.getElementById("mode-toggle")
    .addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-mode");
      applyMode(cur === "dark" ? "light" : "dark");
    });

  if (window.OOPJumpTo) window.OOPJumpTo.mount();

  const params = new URLSearchParams(location.search);
  const id = params.get("y");
  if (!id) {
    showMissing("?");
    return;
  }
  loadPaper(id);

  if (window.OOPBookmarkNav) window.OOPBookmarkNav.mount("pyq", { paperId: id });
}

document.addEventListener("DOMContentLoaded", init);
