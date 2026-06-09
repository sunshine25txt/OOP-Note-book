/* =============================================================
   Per-lab page — router, renderer, syntax highlighting, copy buttons
   URL:  lab.html?n=8   (loads content/lab08.js)
   ============================================================= */

const THEMES = window.OOP_CATALOG.THEMES;
const C = window.OOP_CATALOG;

const STORAGE_KEY_THEME    = "oop-hub.theme";
const STORAGE_KEY_MODE     = "oop-hub.mode";
const STORAGE_KEY_PROGRESS = "oop-hub.lab-progress";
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
  // Toggle Prism stylesheet
  const lightSS = document.getElementById("prism-light");
  const darkSS  = document.getElementById("prism-dark");
  if (lightSS && darkSS) {
    lightSS.disabled = (valid === "dark");
    darkSS.disabled  = (valid !== "dark");
  }
}

/* ---------- Progress persistence ---------- */
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY_PROGRESS)) || {}; }
  catch { return {}; }
}
function saveProgress(p) {
  localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(p));
}

/* ---------- URL routing ---------- */
function getLabNumber() {
  const n = parseInt(new URLSearchParams(location.search).get("n") || "8", 10);
  return Number.isFinite(n) && n >= 1 && n <= 30 ? n : 8;
}

/* ---------- Content loader ---------- */
function loadLabContent(n) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = `content/lab${String(n).padStart(2, "0")}.js`;
    s.onload  = () => resolve(window.LAB_CONTENT && window.LAB_CONTENT[n]);
    s.onerror = () => reject(new Error(`no content for lab ${n}`));
    document.body.appendChild(s);
  });
}

/* ---------- Helpers ---------- */
function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeAttr(s) {
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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

/* ---------- Rendering ---------- */
function renderOverview(data) {
  return sectionShell(
    "overview",
    "00 · Topic summary",
    "Overview",
    `<div class="lab-overview">${data.topicSummary || ""}</div>
     ${data.pairsWith ? `<p class="section-hint">Pairs with <a href="../lectures/lecture.html?n=${data.pairsWith}">Chapter ${data.pairsWith}</a> theory page.</p>` : ""}`
  );
}

function renderFile(file, idx) {
  const vsLink = file.diskPath ? `vscode://file/${encodeURI(file.diskPath)}` : null;
  const fid = file.id;
  return sectionShell(
    file.id,
    `${String(idx + 1).padStart(2, "0")} · File`,
    escapeHtml(file.filename),
    `
      <div class="lab-file" data-file-id="${fid}">
        ${file.whatItDoes ? `<p class="lab-what"><b>What it does.</b> ${file.whatItDoes}</p>` : ""}
        ${file.whyItMatters ? `<p class="lab-why"><b>Why it matters.</b> ${file.whyItMatters}</p>` : ""}

        <div class="code-block" data-file-id="${fid}">
          <div class="code-toolbar">
            <span class="code-filename">${escapeHtml(file.filename)}</span>
            <div class="code-toolbar-actions">
              ${vsLink ? `<a class="code-action" href="${escapeAttr(vsLink)}" title="Open in VS Code">Open in editor ↗</a>` : ""}
              <button type="button" class="code-action code-edit" data-edit-target="${fid}">Edit</button>
              <button type="button" class="code-action code-run" data-run-target="${fid}">▶ Run</button>
              <button type="button" class="code-action code-reset" data-reset-target="${fid}" hidden>Reset</button>
              <button type="button" class="code-action code-copy" data-copy-target="src-${fid}">Copy</button>
            </div>
          </div>
          <pre class="code-view"><code id="src-${fid}" class="language-${file.language || "java"}">${escapeHtml(file.source || "")}</code></pre>
          <textarea class="code-edit-area" id="edit-${fid}" spellcheck="false" hidden>${escapeHtml(file.source || "")}</textarea>
        </div>

        <div class="run-output" id="run-${fid}" hidden>
          <div class="run-output-head">
            <h5>Run result</h5>
            <span class="run-output-status" id="run-status-${fid}"></span>
          </div>
          <pre class="output-pre"><code id="run-out-${fid}"></code></pre>
        </div>

        ${file.walkthrough ? `<div class="lab-walkthrough"><h5>Walkthrough</h5>${file.walkthrough}</div>` : ""}

        ${file.expectedOutput != null ? `
          <div class="lab-output">
            <h5>Expected output</h5>
            <pre class="output-pre"><code>${escapeHtml(file.expectedOutput)}</code></pre>
          </div>
        ` : `<p class="lab-no-output"><em>No deterministic output (stub or non-runnable file).</em></p>`}
      </div>
    `
  );
}

/* ---------- Edit + Run ---------- */
const ORIGINAL_SOURCE = {};

const WANDBOX_COMPILER = "openjdk-jdk-22+36";

function preprocessJavaForWandbox(src) {
  let s = src;
  // Strip package declarations
  s = s.replace(/^\s*package\s+[\w.]+\s*;\s*$/gm, "");
  // Strip illegal/instructional `import A;` (single-letter unqualified)
  s = s.replace(/^\s*import\s+[A-Z]\w*\s*;\s*$/gm, "");
  // Replace lab-only IO helper with System.out
  s = s.replace(/\bIO\.println\b/g, "System.out.println");
  s = s.replace(/\bIO\.print\b/g, "System.out.print");
  // Wandbox always names file prog.java; remove `public` from any
  // top-level `public class X` so the compiler accepts the file.
  s = s.replace(/\bpublic\s+(class|interface|enum|abstract\s+class|final\s+class|record)\b/g,
                (_m, k) => k);
  return s;
}

async function runJava(fileId, sourceText) {
  const outBox   = document.getElementById(`run-${fileId}`);
  const outCode  = document.getElementById(`run-out-${fileId}`);
  const statusEl = document.getElementById(`run-status-${fileId}`);
  outBox.hidden = false;
  outBox.classList.remove("is-error", "is-ok");
  outCode.textContent = "";
  statusEl.textContent = "Running…";

  const processed = preprocessJavaForWandbox(sourceText);

  try {
    const resp = await fetch("https://wandbox.org/api/compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: processed,
        compiler: WANDBOX_COMPILER,
        stdin: "",
        save: false
      })
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();

    let out = "";
    let errored = false;

    if (data.compiler_error) {
      out += `[compile error]\n${data.compiler_error}`;
      errored = true;
    }
    if (data.program_output) {
      out += (out ? "\n" : "") + data.program_output;
    }
    if (data.program_error) {
      out += (out ? "\n" : "") + `[stderr]\n${data.program_error}`;
      if (data.status !== "0") errored = true;
    }
    if (data.signal) {
      out += `\n[signal: ${data.signal}]`;
      errored = true;
    }
    if (data.status && data.status !== "0" && !errored) {
      errored = true;
    }

    outCode.textContent = out || "(no output)";
    outBox.classList.add(errored ? "is-error" : "is-ok");
    statusEl.textContent = errored ? "Error" : `Exit ${data.status ?? 0}`;
  } catch (err) {
    outCode.textContent = `[network error] ${err.message}\n\nIf opened via file:// some browsers block fetch — serve via http (e.g., 'python -m http.server' in d:/Versity/OOP/web).`;
    outBox.classList.add("is-error");
    statusEl.textContent = "Failed";
  }
}

function setupEditAndRun() {
  document.querySelectorAll(".code-block").forEach(block => {
    const fid = block.dataset.fileId;
    if (!fid) return;
    const view  = block.querySelector(".code-view");
    const edit  = block.querySelector(".code-edit-area");
    if (!ORIGINAL_SOURCE[fid] && edit) ORIGINAL_SOURCE[fid] = edit.value;

    const btnEdit  = block.querySelector(`[data-edit-target="${fid}"]`);
    const btnRun   = block.querySelector(`[data-run-target="${fid}"]`);
    const btnReset = block.querySelector(`[data-reset-target="${fid}"]`);

    function enterEditMode() {
      if (view)  view.hidden = true;
      if (edit)  edit.hidden = false;
      btnEdit.textContent = "View";
      btnEdit.dataset.mode = "edit";
      btnReset.hidden = false;
    }
    function leaveEditMode() {
      if (view) {
        // Update view with current edit content + re-highlight
        const code = view.querySelector("code");
        if (code && edit) {
          code.textContent = edit.value;
          code.className = code.className.replace(/\blanguage-\S+/, "language-java");
          if (window.Prism) Prism.highlightElement(code);
        }
        view.hidden = false;
      }
      if (edit) edit.hidden = true;
      btnEdit.textContent = "Edit";
      btnEdit.dataset.mode = "view";
      btnReset.hidden = true;
    }

    if (btnEdit) btnEdit.addEventListener("click", () => {
      if (btnEdit.dataset.mode === "edit") leaveEditMode();
      else enterEditMode();
    });

    if (btnReset) btnReset.addEventListener("click", () => {
      if (edit) edit.value = ORIGINAL_SOURCE[fid] || "";
    });

    if (btnRun) btnRun.addEventListener("click", () => {
      // If currently editing, use textarea content, else use code element
      let src;
      if (edit && !edit.hidden) src = edit.value;
      else src = (block.querySelector(".code-view code")?.textContent) || edit?.value || "";
      btnRun.disabled = true;
      const orig = btnRun.textContent;
      btnRun.textContent = "Running…";
      runJava(fid, src).finally(() => {
        btnRun.disabled = false;
        btnRun.textContent = orig;
      });
    });

    // Tab key inserts indent in textarea instead of changing focus
    if (edit) {
      edit.addEventListener("keydown", e => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = edit.selectionStart;
          const end   = edit.selectionEnd;
          edit.value = edit.value.slice(0, start) + "    " + edit.value.slice(end);
          edit.selectionStart = edit.selectionEnd = start + 4;
        }
      });
    }
  });
}

function renderEdgeCases(items) {
  if (!items?.length) return "";
  const body = items.map(e => `
    <article class="edge-card">
      <p class="edge-fact">${e.fact}</p>
      <p class="edge-explain">${e.explain}</p>
      ${e.link ? `<a class="edge-link" href="#${e.link}">Back to file →</a>` : ""}
    </article>
  `).join("");
  return sectionShell(
    "edge-cases",
    "98 · Surprises",
    "Edge cases",
    `<div class="edge-grid">${body}</div>`
  );
}

function renderCommonMistakes(items) {
  if (!items?.length) return "";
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
    "99 · Traps",
    "Common mistakes",
    body
  );
}

/* ---------- Side nav (dynamic per lab) ---------- */
function buildNavOrder(data) {
  const order = [{ id: "overview", label: "Overview" }];
  (data.files || []).forEach(f => {
    order.push({ id: f.id, label: f.filename });
  });
  if (data.edgeCases?.length)      order.push({ id: "edge-cases",      label: "Edge cases" });
  if (data.commonMistakes?.length) order.push({ id: "common-mistakes", label: "Common mistakes" });
  return order;
}

let NAV_ORDER = [];
function activeNavOrder() {
  return NAV_ORDER.filter(s => document.getElementById(s.id));
}
function buildSideNav(progress) {
  const ol = document.getElementById("nav-sections");
  ol.innerHTML = activeNavOrder().map(s => `
    <li class="${progress[s.id] ? "is-done" : ""}" data-target="${s.id}">
      <a href="#${s.id}"><span class="nav-dot"></span>${escapeHtml(s.label)}</a>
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

/* ---------- Section done ---------- */
function setupSectionDone(allProgress, labKey) {
  document.querySelectorAll("input[data-section]").forEach(cb => {
    cb.addEventListener("change", () => {
      allProgress[labKey][cb.dataset.section] = cb.checked;
      saveProgress(allProgress);
      updateProgressUI(allProgress[labKey]);
    });
  });
}

/* ---------- Copy buttons ---------- */
function setupCopyButtons() {
  document.querySelectorAll(".code-copy").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.copyTarget;
      const el = document.getElementById(id);
      if (!el) return;
      const text = el.textContent || "";
      navigator.clipboard.writeText(text).then(() => {
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("is-copied");
        }, 1500);
      }).catch(() => {
        btn.textContent = "Failed";
        setTimeout(() => { btn.textContent = "Copy"; }, 1500);
      });
    });
  });
}

/* ---------- Bookmarks ---------- */
function mountFileStars(labN, data) {
  (data.files || []).forEach(file => {
    const sec = document.getElementById(file.id);
    if (!sec) return;
    const heading = sec.querySelector(".lec-section-title");
    if (!heading) return;
    const slot = document.createElement("span");
    slot.className = "bm-star-slot";
    heading.appendChild(slot);
    window.OOPBookmarksUI.mountStar(slot, {
      target: { kind: "block", page: "lab", locator: { n: labN, sectionId: file.id }, bmId: file.id },
      labelFn: () => `Lab${String(labN).padStart(2, "0")} · ${file.filename}`,
      position: "inline",
    });
  });
}

function handleBookmarkHash() {
  const hash = decodeURIComponent(location.hash.slice(1));
  if (!hash) return;
  setTimeout(() => {
    const el = document.getElementById(hash) || document.getElementById(`bm-${hash}`);
    if (el && window.OOPBookmarksUI?.flash) {
      window.OOPBookmarksUI.flash(el);
      try { el.scrollIntoView({ behavior: "smooth", block: "start" }); } catch {}
    }
  }, 120);
}

/* ---------- Keyboard ---------- */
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

  const n = getLabNumber();
  let data;
  try {
    data = await loadLabContent(n);
  } catch {
    document.getElementById("lecture-main").innerHTML =
      `<div class="lec-missing">
        <h2>Lab ${n} not ready yet</h2>
        <p>Content for this lab hasn't been authored. Try
        <a href="index.html">returning to the labs index</a>.</p>
      </div>`;
    document.getElementById("nav-title").textContent = `Lab ${n}`;
    return;
  }
  if (!data) {
    document.getElementById("lecture-main").innerHTML =
      `<div class="lec-missing"><h2>Lab ${n} data missing</h2></div>`;
    return;
  }

  document.title = `${data.title} · Java OOP Study Hub`;
  document.getElementById("crumb-lab").textContent = `Lab${String(n).padStart(2, "0")} · ${data.title}`;
  document.getElementById("nav-chapter").textContent = data.subtitle || `Lab ${n}`;
  document.getElementById("nav-title").textContent   = data.title;

  const folderLink = document.getElementById("folder-link");
  if (folderLink) {
    const labFolder = `d:/Versity/OOP/LAB codes/Lab${String(n).padStart(2, "0")}/`;
    folderLink.href = `vscode://file/${encodeURI(labFolder)}`;
  }

  const labKey = `lab${n}`;
  const allProgress = loadProgress();
  if (!allProgress[labKey]) allProgress[labKey] = {};
  const lp = allProgress[labKey];

  NAV_ORDER = buildNavOrder(data);

  const main = document.getElementById("lecture-main");
  const filesHtml = (data.files || []).map((f, i) => renderFile(f, i)).join("");
  main.innerHTML = `
    <div class="lec-header">
      <p class="lec-kicker">${data.subtitle || ""}</p>
      <h2 class="lec-title">${escapeHtml(data.title)}</h2>
    </div>
    ${renderOverview(data)}
    ${filesHtml}
    ${renderEdgeCases(data.edgeCases)}
    ${renderCommonMistakes(data.commonMistakes)}
  `;

  buildSideNav(lp);
  updateProgressUI(lp);
  setupSectionDone(allProgress, labKey);
  setupScrollSpy();
  setupKeyboard();
  setupCopyButtons();
  setupEditAndRun();

  // Syntax highlight all Java code blocks
  if (window.Prism) Prism.highlightAllUnder(main);

  mountFileStars(n, data);
  handleBookmarkHash();

  if (window.OOPJumpTo)      window.OOPJumpTo.mount();
  if (window.OOPBookmarkNav) window.OOPBookmarkNav.mount("lab", { n });
}

document.addEventListener("DOMContentLoaded", init);
