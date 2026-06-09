/* =============================================================
   Per-lecture page — router, renderer, interactivity
   URL:  lecture.html?n=1   (loads content/ch01.js)
   ============================================================= */

/* ---------- Theme list (shared from catalog.js) ---------- */
const THEMES = window.OOP_CATALOG.THEMES;

const STORAGE_KEY_THEME   = "oop-hub.theme";
const STORAGE_KEY_MODE    = "oop-hub.mode";
const STORAGE_KEY_PROGRESS = "oop-hub.progress";
const STORAGE_KEY_KNOWN    = "oop-hub.flashcards";
const DEFAULT_THEME = "arctic-frost";
const DEFAULT_MODE  = "light";

/* ---------- Theme wiring ---------- */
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

/* ---------- Progress persistence ---------- */
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS)) || {}; }
  catch { return {}; }
}
function saveProgress(p) {
  localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(p));
}
function loadKnown() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY_KNOWN)) || {}; }
  catch { return {}; }
}
function saveKnown(k) {
  localStorage.setItem(STORAGE_KEY_KNOWN, JSON.stringify(k));
}

/* ---------- URL routing ---------- */
function getLectureNumber() {
  const n = parseInt(new URLSearchParams(location.search).get("n") || "1", 10);
  return Number.isFinite(n) && n >= 1 && n <= 20 ? n : 1;
}

/* ---------- Content loader ---------- */
function loadLectureContent(n) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `content/ch${String(n).padStart(2, "0")}.js`;
    s.onload  = () => resolve(window.LECTURE_CONTENT && window.LECTURE_CONTENT[n]);
    s.onerror = () => reject(new Error(`no content for chapter ${n}`));
    document.body.appendChild(s);
  });
}

/* ---------- Rendering helpers ---------- */
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function sectionShell(id, kicker, title, inner) {
  return `
    <section class="lec-section" id="${id}">
      <header class="lec-section-head">
        <div>
          <p class="lec-kicker">${kicker}</p>
          <h3 class="lec-section-title">${title}</h3>
        </div>
        <label class="section-done">
          <input type="checkbox" data-section="${id}" />
          <span>Mark done</span>
        </label>
      </header>
      <div class="lec-section-body">${inner}</div>
    </section>
  `;
}

function renderObjectives(list) {
  return sectionShell(
    "objectives",
    "01 · Start here",
    "What you'll learn",
    `<ul class="objectives">${list.map(o => `<li>${o}</li>`).join("")}</ul>
     <p class="section-hint">Read these first. If any line makes no sense, that's the part to read hardest below.</p>`
  );
}

function renderPreQuiz(qs) {
  const items = qs.map((q, i) => `
    <div class="quiz-item" data-answer="${q.answer}">
      <p class="quiz-q"><span class="quiz-n">${i + 1}</span> ${q.q}</p>
      <div class="quiz-options">
        ${q.options.map((o, j) => `
          <button type="button" class="quiz-opt" data-idx="${j}">
            <span class="quiz-letter">${String.fromCharCode(65 + j)}</span>
            <span>${o}</span>
          </button>
        `).join("")}
      </div>
      <div class="quiz-why" hidden>${q.why || ""}</div>
    </div>
  `).join("");

  return sectionShell(
    "prequiz",
    "02 · Before you read",
    "Pre-quiz — test yourself first",
    `<p class="section-hint">Answering these <i>before</i> studying surfaces your gaps and doubles retention. Don't peek.</p>
     <div class="quiz-list" data-quiz-kind="pre">${items}</div>
     <div class="quiz-score" id="prequiz-score" hidden></div>`
  );
}

function renderTheory(blocks) {
  const body = blocks.map(b => `
    <article class="theory-block" id="${b.id}">
      <h4 class="theory-title">${b.title}</h4>
      <div class="theory-body">${b.body}</div>
      ${b.why ? `<aside class="theory-why"><b>Why it matters:</b> ${b.why}</aside>` : ""}
    </article>
  `).join("");

  return sectionShell(
    "theory",
    "03 · Core",
    "Theory",
    body
  );
}

function renderTables(tables) {
  const body = tables.map(t => {
    const head = t.headers.map(h => `<th>${h}</th>`).join("");
    const rows = t.rows.map(r =>
      `<tr>${r.map((cell, i) => `<${i === 0 ? "th" : "td"} scope="${i === 0 ? "row" : ""}">${cell}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`
    ).join("");
    return `
      <figure class="compare-table" id="${t.id}">
        <figcaption>${t.title}</figcaption>
        <div class="compare-wrap">
          <table>
            <thead><tr>${head}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </figure>
    `;
  }).join("");

  return sectionShell(
    "tables",
    "04 · At a glance",
    "Compare tables",
    body
  );
}

function renderEdgeCases(items) {
  const body = items.map(e => `
    <article class="edge-card">
      <p class="edge-fact">${e.fact}</p>
      <p class="edge-explain">${e.explain}</p>
      ${e.link ? `<a class="edge-link" href="#${e.link}">Back to theory →</a>` : ""}
    </article>
  `).join("");

  return sectionShell(
    "edge-cases",
    "05 · Surprises",
    "Edge cases",
    `<div class="edge-grid">${body}</div>`
  );
}

function renderCommonMistakes(items) {
  const body = items.map(m => `
    <article class="mistake-row">
      <div class="mistake-wrong">
        <span class="mistake-tag">✗ Students write</span>
        <p>${m.wrong}</p>
      </div>
      <div class="mistake-right">
        <span class="mistake-tag mistake-tag-ok">✓ Correct</span>
        <p>${m.correct}</p>
      </div>
      <p class="mistake-why"><b>Why:</b> ${m.why}</p>
    </article>
  `).join("");

  return sectionShell(
    "common-mistakes",
    "06 · Traps",
    "Common mistakes",
    body
  );
}

function renderFlashcards(cards) {
  const body = cards.map((c, i) => `
    <div class="flashcard" data-idx="${i}" tabindex="0" role="button" aria-label="Flip flashcard">
      <div class="flash-inner">
        <div class="flash-face flash-front">
          <p class="flash-label">Term</p>
          <p class="flash-text">${c.front}</p>
        </div>
        <div class="flash-face flash-back">
          <p class="flash-label">Definition</p>
          <p class="flash-text">${c.back}</p>
        </div>
      </div>
      <div class="flash-actions">
        <button type="button" class="flash-mark" data-mark="unknown" data-idx="${i}">Still learning</button>
        <button type="button" class="flash-mark flash-mark-ok" data-mark="known" data-idx="${i}">Got it</button>
      </div>
    </div>
  `).join("");

  return sectionShell(
    "flashcards",
    "07 · Drill",
    "Flashcards",
    `<p class="section-hint">Click a card to flip. Mark each one <i>Got it</i> or <i>Still learning</i> — it saves.</p>
     <div class="flash-summary" id="flash-summary"></div>
     <div class="flash-grid">${body}</div>`
  );
}

function renderExamQuestions(ex) {
  const mcq = ex.mcq.map((q, i) => `
    <div class="quiz-item" data-answer="${q.answer}">
      <p class="quiz-q"><span class="quiz-n">${i + 1}</span> ${q.q}</p>
      <div class="quiz-options">
        ${q.options.map((o, j) => `
          <button type="button" class="quiz-opt" data-idx="${j}">
            <span class="quiz-letter">${String.fromCharCode(65 + j)}</span>
            <span>${o}</span>
          </button>
        `).join("")}
      </div>
      ${q.why ? `<div class="quiz-why" hidden>${q.why}</div>` : `<div class="quiz-why" hidden></div>`}
    </div>
  `).join("");

  const shortItems = ex.short.map((s, i) => `
    <details class="short-q">
      <summary><b>Q${i + 1}.</b> ${s.q}</summary>
      <div class="short-answer"><b>Model answer.</b> ${s.model}</div>
    </details>
  `).join("");

  const past = (ex.past || []).map(p => `
    <details class="short-q past-q">
      <summary><span class="past-source">${p.source}</span> ${p.q}</summary>
      <div class="short-answer"><b>Hint.</b> ${p.hint}</div>
    </details>
  `).join("");

  const pastBlock = ex.past?.length ? `
      <div class="exam-sub">
        <h4>Past term-test questions</h4>
        <p class="section-hint">From <code>PB/TT</code>. Check the originals and <code>TT2_Theory_Answers.pdf</code> / <code>All_Solutions.pdf</code> to verify wording.</p>
        <div class="short-list">${past}</div>
      </div>
    ` : "";

  return sectionShell(
    "exam-questions",
    "08 · Prove it",
    "Exam questions",
    `
      <div class="exam-sub">
        <h4>Multiple choice</h4>
        <p class="section-hint">Answer, then click again to reveal the reasoning.</p>
        <div class="quiz-list" data-quiz-kind="exam">${mcq}</div>
        <div class="quiz-score" id="exam-score" hidden></div>
      </div>
      <div class="exam-sub">
        <h4>Short answer</h4>
        <p class="section-hint">Try to answer out loud or on paper <i>before</i> opening the model.</p>
        <div class="short-list">${shortItems}</div>
      </div>
      ${pastBlock}
    `
  );
}

function renderCheatSheet(groups) {
  const body = groups.map(g => `
    <article class="cheat-card">
      <h4>${g.title}</h4>
      <ul>${g.items.map(i => `<li>${i}</li>`).join("")}</ul>
    </article>
  `).join("");

  return sectionShell(
    "cheat-sheet",
    "09 · One-page cram",
    "Cheat sheet",
    `<div class="cheat-grid">${body}</div>`
  );
}

/* ---------- Side nav ---------- */
const NAV_ORDER = [
  { id: "objectives",       label: "Objectives" },
  { id: "prequiz",          label: "Pre-quiz" },
  { id: "theory",           label: "Theory" },
  { id: "tables",           label: "Compare tables" },
  { id: "edge-cases",       label: "Edge cases" },
  { id: "common-mistakes",  label: "Common mistakes" },
  { id: "flashcards",       label: "Flashcards" },
  { id: "exam-questions",   label: "Exam questions" },
  { id: "cheat-sheet",      label: "Cheat sheet" },
];

function activeNavOrder() {
  return NAV_ORDER.filter(s => document.getElementById(s.id));
}
function buildSideNav(progress) {
  const ol = document.getElementById("nav-sections");
  ol.innerHTML = activeNavOrder().map(s => `
    <li class="${progress[s.id] ? "is-done" : ""}" data-target="${s.id}">
      <a href="#${s.id}"><span class="nav-dot"></span>${s.label}</a>
    </li>
  `).join("");
}
function updateProgressUI(progress) {
  const active = activeNavOrder();
  const total = active.length;
  const done  = active.filter(s => progress[s.id]).length;
  const pct   = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("nav-progress-bar").style.width = pct + "%";
  document.getElementById("nav-progress-text").textContent = `${done}/${total} sections`;
  active.forEach(s => {
    const li = document.querySelector(`.nav-sections li[data-target="${s.id}"]`);
    if (li) li.classList.toggle("is-done", !!progress[s.id]);
  });
  document.querySelectorAll("input[data-section]").forEach(cb => {
    cb.checked = !!progress[cb.dataset.section];
  });
}

/* ---------- Scroll spy ---------- */
function setupScrollSpy() {
  const links = document.querySelectorAll(".nav-sections a");
  const byId = {};
  links.forEach(a => {
    const id = a.getAttribute("href").slice(1);
    byId[id] = a.parentElement;
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll(".nav-sections li.is-current")
          .forEach(li => li.classList.remove("is-current"));
        const li = byId[e.target.id];
        if (li) li.classList.add("is-current");
      }
    });
  }, { rootMargin: "-35% 0px -60% 0px", threshold: 0 });

  NAV_ORDER.forEach(s => {
    const el = document.getElementById(s.id);
    if (el) io.observe(el);
  });
}

/* ---------- Quiz interactivity ---------- */
function setupQuizzes() {
  document.querySelectorAll(".quiz-list").forEach(list => {
    const kind = list.dataset.quizKind;
    let answered = 0;
    let correct  = 0;
    const total  = list.querySelectorAll(".quiz-item").length;
    const scoreBox = document.getElementById(kind === "pre" ? "prequiz-score" : "exam-score");

    list.querySelectorAll(".quiz-item").forEach(item => {
      const truth = parseInt(item.dataset.answer, 10);
      const opts  = item.querySelectorAll(".quiz-opt");
      const why   = item.querySelector(".quiz-why");

      opts.forEach(btn => {
        btn.addEventListener("click", () => {
          if (item.classList.contains("quiz-done")) return;
          const picked = parseInt(btn.dataset.idx, 10);
          opts.forEach((b, i) => {
            b.disabled = true;
            if (i === truth) b.classList.add("quiz-opt-correct");
            if (i === picked && picked !== truth) b.classList.add("quiz-opt-wrong");
          });
          if (why) why.hidden = false;
          item.classList.add("quiz-done");
          answered += 1;
          if (picked === truth) correct += 1;
          if (answered === total && scoreBox) {
            scoreBox.hidden = false;
            scoreBox.textContent = `Score: ${correct} / ${total}`;
            scoreBox.classList.toggle("is-good", correct / total >= 0.7);
          }
        });
      });
    });
  });
}

/* ---------- Flashcards ---------- */
function setupFlashcards(allKnown, chKey) {
  const known = allKnown[chKey];
  const cards = document.querySelectorAll(".flashcard");
  const summary = document.getElementById("flash-summary");

  function refresh() {
    const total   = cards.length;
    const gotten  = Object.values(known).filter(v => v === "known").length;
    const pending = total - gotten;
    summary.innerHTML = `
      <div><b>${gotten}</b><span>Known</span></div>
      <div><b>${pending}</b><span>To drill</span></div>
      <div><b>${total}</b><span>Total</span></div>
    `;
    cards.forEach(card => {
      const idx = card.dataset.idx;
      card.classList.toggle("is-known",   known[idx] === "known");
      card.classList.toggle("is-unknown", known[idx] === "unknown");
    });
  }

  cards.forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest(".flash-mark")) return;
      card.classList.toggle("is-flipped");
    });
    card.addEventListener("keydown", e => {
      if (e.key === " " || e.key === "Enter" || e.key.toLowerCase() === "f") {
        e.preventDefault();
        card.classList.toggle("is-flipped");
      }
    });
    card.querySelectorAll(".flash-mark").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const idx  = btn.dataset.idx;
        const mark = btn.dataset.mark;
        known[idx] = mark;
        saveKnown(allKnown);
        refresh();
      });
    });
  });

  refresh();
}

/* ---------- Section done checkboxes ---------- */
function setupSectionDone(allProgress, chKey) {
  document.querySelectorAll("input[data-section]").forEach(cb => {
    cb.addEventListener("change", () => {
      allProgress[chKey][cb.dataset.section] = cb.checked;
      saveProgress(allProgress);
      updateProgressUI(allProgress[chKey]);
    });
  });
}

/* ---------- Bookmarks wiring (section stars + block sweep) ---------- */

function bookmarkFlashTarget(el) {
  if (!el) return;
  if (window.OOPBookmarksUI) window.OOPBookmarksUI.flash(el);
  try { el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch {}
}

function mountSectionStars(chapter, data) {
  // Section-level stars — heading + (for theory blocks) per-block star.
  // Theory blocks already have id attributes, so they're a great bookmark target.
  const theoryBlocks = document.querySelectorAll(".theory-block[id]");
  theoryBlocks.forEach(block => {
    const sectionId = block.id;
    // Find matching entry in data.theory to get title for label.
    const entry = (data.theory || []).find(t => t.id === sectionId) || {};
    const title = entry.title || sectionId;

    const heading = block.querySelector(".theory-title");
    if (!heading) return;

    const slot = document.createElement("span");
    slot.className = "bm-star-slot";
    heading.appendChild(slot);

    window.OOPBookmarksUI.mountStar(slot, {
      target: { kind: "section", chapter, sectionId },
      labelFn: () => `Ch.${chapter} · ${title}`,
      position: "inline",
    });
  });

  // Compare-table figures also have ids.
  const tableFigs = document.querySelectorAll(".compare-table[id]");
  tableFigs.forEach(fig => {
    const sectionId = fig.id;
    const cap = fig.querySelector("figcaption");
    const title = cap?.textContent?.trim() || sectionId;
    const slot = document.createElement("span");
    slot.className = "bm-star-slot";
    if (cap) cap.appendChild(slot);
    else fig.prepend(slot);

    window.OOPBookmarksUI.mountStar(slot, {
      target: { kind: "section", chapter, sectionId },
      labelFn: () => `Ch.${chapter} · ${title}`,
      position: "inline",
    });
  });
}

function mountBlockStars(chapter) {
  // Sweep for bookmarkable sub-blocks: tables inside theory, code blocks,
  // and anything tagged `data-bookmark` by the author.
  const roots = document.querySelectorAll(".theory-block, .edge-card, .mistake-row, .cheat-card");
  roots.forEach(block => {
    const sectionId = block.id || block.closest("[id]")?.id || "";
    const targets = block.querySelectorAll("table, pre, [data-bookmark]");
    targets.forEach((el, i) => {
      // Avoid re-mounting if already wrapped.
      if (el.closest(".bm-block-host")) return;

      const bmId = el.dataset.bookmark || `${sectionId}-${el.tagName.toLowerCase()}-${i}`;
      const text = (el.textContent || "").trim().replace(/\s+/g, " ");
      const label = text.length > 80 ? text.slice(0, 77) + "…" : text || `Block in ${sectionId}`;

      // Wrap the element so we can position the star in its corner.
      const host = document.createElement("div");
      host.className = "bm-block-host";
      host.id = `bm-${bmId}`;
      el.parentNode.insertBefore(host, el);
      host.appendChild(el);

      window.OOPBookmarksUI.mountStar(host, {
        target: {
          kind: "block",
          page: "lecture",
          locator: { chapter, sectionId },
          bmId,
        },
        labelFn: () => `Ch.${chapter} · ${label}`,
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
    if (el) bookmarkFlashTarget(el);
  }, 120);
}

function registerFocusedResolver(chapter) {
  // For the `b` keyboard shortcut — report the element the user is
  // currently reading (nearest bookmarkable ancestor under pointer, or
  // the top-visible theory section).
  window.OOP_BOOKMARK_FOCUSED = function () {
    // Priority 1: hovered/focused block.
    const hovered = document.querySelector(".bm-block-host:hover") ||
                    document.querySelector(".theory-block:hover") ||
                    document.querySelector(".compare-table:hover");
    if (hovered) {
      const isBlock = hovered.classList.contains("bm-block-host");
      const star = hovered.querySelector(":scope > .bm-star") || hovered.querySelector(".bm-star");
      if (star) {
        const info = extractStarInfo(star, chapter);
        if (info) return info;
      }
    }
    // Priority 2: the theory-block nearest the top of the viewport.
    const blocks = Array.from(document.querySelectorAll(".theory-block[id]"));
    const pick = blocks
      .map(b => ({ b, top: b.getBoundingClientRect().top }))
      .filter(x => x.top < window.innerHeight * 0.4)
      .pop();
    if (pick) {
      const heading = pick.b.querySelector(".theory-title");
      const star = heading?.querySelector(".bm-star");
      if (star) {
        const info = extractStarInfo(star, chapter);
        if (info) return info;
      }
    }
    return null;
  };
}

function extractStarInfo(starEl, chapter) {
  // Stars don't store their target on the DOM — we retrieve from their
  // parent element structure. Since stars were mounted with closure over
  // target+label, we re-derive from DOM context here for keyboard use.
  const slot = starEl.parentElement;
  // Theory-block section star
  const theoryBlock = starEl.closest(".theory-block[id]");
  if (theoryBlock && slot?.classList.contains("bm-star-slot")) {
    const sectionId = theoryBlock.id;
    const title = theoryBlock.querySelector(".theory-title")?.firstChild?.textContent?.trim() || sectionId;
    return {
      target: { kind: "section", chapter, sectionId },
      label: `Ch.${chapter} · ${title}`,
      kind: "section",
      anchor: starEl,
    };
  }
  // Block host
  const host = starEl.closest(".bm-block-host");
  if (host) {
    const bmId = host.id.replace(/^bm-/, "");
    const text = (host.textContent || "").trim().replace(/\s+/g, " ");
    const label = text.length > 80 ? text.slice(0, 77) + "…" : text;
    const sectionId = host.closest(".theory-block, .compare-table")?.id || "";
    return {
      target: {
        kind: "block",
        page: "lecture",
        locator: { chapter, sectionId },
        bmId,
      },
      label: `Ch.${chapter} · ${label}`,
      kind: "block",
      anchor: starEl,
    };
  }
  return null;
}

/* ---------- Keyboard navigation ---------- */
function setupKeyboard() {
  window.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea, select, [contenteditable]")) return;
    const ids = activeNavOrder().map(s => s.id);
    const visible = ids
      .map(id => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top ?? 0 }))
      .filter(x => x.top < window.innerHeight * 0.4)
      .pop();
    const curIdx = visible ? ids.indexOf(visible.id) : 0;

    const key = e.key.toLowerCase();
    if (key === "j") {
      const next = document.getElementById(ids[Math.min(curIdx + 1, ids.length - 1)]);
      if (next) { e.preventDefault(); next.scrollIntoView({ behavior: "smooth", block: "start" }); }
    } else if (key === "k") {
      const prev = document.getElementById(ids[Math.max(curIdx - 1, 0)]);
      if (prev) { e.preventDefault(); prev.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  });
}

/* ---------- Main ---------- */
async function init() {
  renderThemeOptions();
  applyTheme(localStorage.getItem(STORAGE_KEY_THEME) || DEFAULT_THEME);
  applyMode(localStorage.getItem(STORAGE_KEY_MODE)  || DEFAULT_MODE);

  document.getElementById("theme-select")
    .addEventListener("change", e => applyTheme(e.target.value));
  document.getElementById("mode-toggle")
    .addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-mode");
      applyMode(cur === "dark" ? "light" : "dark");
    });

  const n = getLectureNumber();
  let data;
  try {
    data = await loadLectureContent(n);
  } catch {
    document.getElementById("lecture-main").innerHTML =
      `<div class="lec-missing">
        <h2>Chapter ${n} not ready yet</h2>
        <p>Content for this lecture hasn't been authored. Try
        <a href="../index.html">returning to the hub</a>.</p>
      </div>`;
    document.getElementById("nav-title").textContent = `Chapter ${n}`;
    return;
  }

  if (!data) {
    document.getElementById("lecture-main").innerHTML =
      `<div class="lec-missing"><h2>Chapter ${n} data missing</h2></div>`;
    return;
  }

  document.title = `${data.title} · Java OOP Study Hub`;
  document.getElementById("crumb-lecture").textContent = `L${String(n).padStart(2, "0")} · ${data.title}`;
  document.getElementById("nav-chapter").textContent = data.subtitle;
  document.getElementById("nav-title").textContent   = data.title;
  const pdf = document.getElementById("pdf-link");
  if (data.pdfPath) {
    pdf.href = data.pdfPath;
  } else {
    pdf.style.display = "none";
  }

  const chKey = `ch${n}`;
  const allProgress = loadProgress();
  if (!allProgress[chKey]) allProgress[chKey] = {};
  const ch = allProgress[chKey];

  const allKnown = loadKnown();
  if (!allKnown[chKey]) allKnown[chKey] = {};

  const main = document.getElementById("lecture-main");
  main.innerHTML = `
    <div class="lec-header">
      <p class="lec-kicker">${data.subtitle}</p>
      <h2 class="lec-title">${data.title}</h2>
    </div>
    ${renderObjectives(data.objectives)}
    ${data.preQuiz?.length ? renderPreQuiz(data.preQuiz) : ""}
    ${renderTheory(data.theory)}
    ${renderTables(data.tables)}
    ${renderEdgeCases(data.edgeCases)}
    ${renderCommonMistakes(data.commonMistakes)}
    ${renderFlashcards(data.flashcards)}
    ${renderExamQuestions(data.examQuestions)}
    ${renderCheatSheet(data.cheatSheet)}
  `;

  buildSideNav(ch);
  updateProgressUI(ch);
  setupSectionDone(allProgress, chKey);
  setupQuizzes();
  setupFlashcards(allKnown, chKey);
  setupScrollSpy();
  setupKeyboard();

  // Bookmark wiring — sections, block sweep, hash flash, keyboard resolver.
  mountSectionStars(n, data);
  mountBlockStars(n);
  registerFocusedResolver(n);
  handleBookmarkHash();

  // Top bar companions.
  if (window.OOPJumpTo)      window.OOPJumpTo.mount();
  if (window.OOPBookmarkNav) window.OOPBookmarkNav.mount("lecture", { chapter: n });
}

document.addEventListener("DOMContentLoaded", init);
