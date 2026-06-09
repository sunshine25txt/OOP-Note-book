/* =============================================================
   Top-bar companion:
     · Jump-to dropdown (mouse-only navigation fallback)

   Mounts into existing top-bar markup — page must include
   <details id="jump-to"> in its header.

   Exposes: window.OOPJumpTo
   ============================================================= */
(function () {
  "use strict";

  const C = window.OOP_CATALOG;
  const B = window.OOPBookmarks;

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderJumpTo() {
    const det = document.getElementById("jump-to");
    if (!det) return;

    const bookmarks = B.list();
    const bmHtml = bookmarks.length ? `
      <div class="jump-group">
        <p class="jump-group-head">Bookmarks</p>
        <ul>
          ${bookmarks.slice(0, 8).map(bm => `
            <li><a href="${C.hrefFor(bm.target)}">
              <span class="jump-item-label">${esc(bm.label || "Bookmark")}</span>
            </a></li>
          `).join("")}
        </ul>
      </div>` : "";

    const lecHtml = `
      <div class="jump-group">
        <p class="jump-group-head">Lectures</p>
        <ul>
          ${C.LECTURES.map(l => {
            const ready = C.READY_CHAPTERS.has(l.n);
            const href = C.hrefFor({ kind: "lecture", chapter: l.n });
            return `<li class="${ready ? "" : "is-dim"}">
              <a href="${ready ? href : "#"}" ${ready ? "" : 'aria-disabled="true"'}>
                <span class="jump-item-num">L${String(l.n).padStart(2, "0")}</span>
                <span class="jump-item-label">${esc(l.title)}</span>
              </a>
            </li>`;
          }).join("")}
        </ul>
      </div>`;

    const labHtml = (C.LABS && C.LABS.length) ? `
      <div class="jump-group">
        <p class="jump-group-head">Labs</p>
        <ul>
          ${C.LABS.map(lab => {
            const ready = C.READY_LABS.has(lab.n);
            const href = C.hrefFor({ kind: "lab", n: lab.n });
            return `<li class="${ready ? "" : "is-dim"}">
              <a href="${ready ? href : "#"}" ${ready ? "" : 'aria-disabled="true"'}>
                <span class="jump-item-num">LAB${String(lab.n).padStart(2, "0")}</span>
                <span class="jump-item-label">${esc(lab.title)}</span>
              </a>
            </li>`;
          }).join("")}
        </ul>
      </div>` : "";

    const labPyqHtml = (C.LAB_PYQS && C.LAB_PYQS.length) ? `
      <div class="jump-group">
        <p class="jump-group-head">Lab Final PYQ</p>
        <ul>
          ${C.LAB_PYQS.map(p => {
            const ready = (C.READY_LAB_PYQS || new Set()).has(p.id);
            const href = C.hrefFor({ kind: "labpyq", paperId: p.id });
            return `<li class="${ready ? "" : "is-dim"}">
              <a href="${ready ? href : "#"}" ${ready ? "" : 'aria-disabled="true"'}>
                <span class="jump-item-num">LF</span>
                <span class="jump-item-label">${esc(p.label)}</span>
              </a>
            </li>`;
          }).join("")}
        </ul>
      </div>` : "";

    const labExamHtml = (C.LAB_EXAMS && C.LAB_EXAMS.length) ? `
      <div class="jump-group">
        <p class="jump-group-head">Lab Exam 2022</p>
        <ul>
          ${C.LAB_EXAMS.map(p => {
            const ready = (C.READY_LAB_EXAMS || new Set()).has(p.id);
            const href = C.hrefFor({ kind: "labpyq", paperId: p.id });
            const badge = p.id.startsWith("labexam01") ? "L1" : "L2";
            return `<li class="${ready ? "" : "is-dim"}">
              <a href="${ready ? href : "#"}" ${ready ? "" : 'aria-disabled="true"'}>
                <span class="jump-item-num">${badge}</span>
                <span class="jump-item-label">${esc(p.label)}</span>
              </a>
            </li>`;
          }).join("")}
        </ul>
      </div>` : "";

    const pyqHtml = `
      <div class="jump-group">
        <p class="jump-group-head">PYQ</p>
        <ul>
          ${C.PYQ_PAPERS.map(p => {
            const ready = C.READY_PYQS.has(p.id);
            const href = C.hrefFor({ kind: "pyq", paperId: p.id });
            return `<li class="${ready ? "" : "is-dim"}">
              <a href="${ready ? href : "#"}" ${ready ? "" : 'aria-disabled="true"'}>
                <span class="jump-item-num">'${p.id}</span>
                <span class="jump-item-label">${esc(p.label)}</span>
              </a>
            </li>`;
          }).join("")}
        </ul>
      </div>`;

    const ttHtml = `
      <div class="jump-group">
        <p class="jump-group-head">Term Tests</p>
        <ul>
          ${C.TT_PAPERS.map(p => {
            const ready = C.READY_TTS.has(p.id);
            const href = C.hrefFor({ kind: "tt", paperId: p.id });
            const badge = p.id.replace("tt", "TT");
            return `<li class="${ready ? "" : "is-dim"}">
              <a href="${ready ? href : "#"}" ${ready ? "" : 'aria-disabled="true"'}>
                <span class="jump-item-num">${esc(badge)}</span>
                <span class="jump-item-label">${esc(p.label)}</span>
              </a>
            </li>`;
          }).join("")}
        </ul>
      </div>`;

    const panel = det.querySelector(".jump-panel");
    if (!panel) return;
    panel.innerHTML = bmHtml + lecHtml + labHtml + labPyqHtml + labExamHtml + pyqHtml + ttHtml;
  }

  function wireJumpToClose() {
    const det = document.getElementById("jump-to");
    if (!det) return;

    document.addEventListener("click", e => {
      if (!det.open) return;
      if (!det.contains(e.target)) det.open = false;
    });

    det.addEventListener("keydown", e => {
      if (e.key === "Escape" && det.open) {
        det.open = false;
        det.querySelector("summary")?.focus();
      }
    });
  }

  function mountJumpTo() {
    renderJumpTo();
    B.onChange(renderJumpTo);
    wireJumpToClose();
  }

  window.OOPJumpTo = { mount: mountJumpTo, render: renderJumpTo };
})();
