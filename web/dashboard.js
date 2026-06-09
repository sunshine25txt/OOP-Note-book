/* =============================================================
   Home starred dashboard.
   Renders above the Lectures section on index.html.
   Shows bookmarks grouped by kind.

   Exposes: window.OOPDashboard.mount()
   ============================================================= */
(function () {
  "use strict";

  const B = window.OOPBookmarks;
  const C = window.OOP_CATALOG;

  const GROUP_ORDER = ["lecture", "section", "pyq", "tt", "labpyq", "labpyq-question", "question", "block"];

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function badgeFor(item) {
    const t = item.target;
    switch (t.kind) {
      case "lecture":
      case "section":  return `L${String(t.chapter).padStart(2, "0")}`;
      case "pyq":      return `'${t.paperId}`;
      case "tt":       return t.paperId.replace("tt", "TT").toUpperCase();
      case "question": return t.paperId.startsWith("tt")
                        ? `${t.paperId.replace("tt", "TT")} ${t.qKey}`
                        : `'${t.paperId} ${t.qKey}`;
      case "labpyq":
      case "labpyq-question": {
        const id = String(t.paperId);
        const prefix = id.startsWith("labexam") ? `LE${id.includes("labexam02") ? "2" : "1"}` : "LF";
        const set = id.slice(-1).toUpperCase();
        return t.kind === "labpyq-question" ? `${prefix} ${set} ${t.qKey}` : `${prefix} ${set}`;
      }
      case "block": {
        const L = t.locator || {};
        return L.chapter != null ? `L${String(L.chapter).padStart(2, "0")}`
             : L.paperId != null ? `'${L.paperId}`
             : "•";
      }
      default: return "•";
    }
  }

  function renderItem(item) {
    const href = C.hrefFor({ ...item.target });
    const noteLine = item.note
      ? `<span class="bm-row-note">${esc(item.note)}</span>`
      : "";

    return `
      <li class="bm-row" data-id="${item.id}">
        <a class="bm-row-link" href="${href}">
          <span class="bm-row-badge">${esc(badgeFor(item))}</span>
          <span class="bm-row-body">
            <span class="bm-row-label">${esc(item.label || "Bookmark")}</span>
            ${noteLine}
          </span>
          <span class="bm-row-arrow" aria-hidden="true">→</span>
        </a>
        <div class="bm-row-controls">
          <button type="button" class="bm-row-remove" data-action="remove" title="Remove bookmark">Remove</button>
        </div>
      </li>
    `;
  }

  function render() {
    const host = document.getElementById("starred-dashboard");
    if (!host) return;

    const items = B.list();
    if (items.length === 0) {
      host.hidden = true;
      host.innerHTML = "";
      return;
    }
    host.hidden = false;

    const groups = {};
    items.forEach(it => {
      const k = it.target?.kind || "block";
      (groups[k] = groups[k] || []).push(it);
    });

    const groupBlocks = GROUP_ORDER
      .filter(k => groups[k] && groups[k].length)
      .map(k => {
        const label = B.groupForKind(k);
        const sorted = groups[k].slice().sort((a, b) => b.createdAt - a.createdAt);
        return `
          <div class="bm-group" data-group="${k}">
            <h4 class="bm-group-head">${esc(label)} <span class="bm-group-count">${sorted.length}</span></h4>
            <ul class="bm-group-list">${sorted.map(renderItem).join("")}</ul>
          </div>
        `;
      }).join("");

    host.innerHTML = `
      <div class="section-head">
        <h3>Your bookmarks</h3>
        <p class="section-sub">Starred items and notes — saved locally to this browser.</p>
      </div>
      <div class="bm-groups">${groupBlocks}</div>
    `;

    host.querySelectorAll(".bm-row-controls").forEach(ctrls => {
      ctrls.addEventListener("click", e => {
        const btn = e.target.closest("button");
        if (!btn) return;
        const row = btn.closest(".bm-row");
        const id = row?.dataset.id;
        if (!id) return;
        if (btn.dataset.action === "remove") B.remove(id);
      });
    });
  }

  function mount() {
    render();
    B.onChange(render);
  }

  window.OOPDashboard = { mount, render };
})();
