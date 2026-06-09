/* =============================================================
   Command palette — Ctrl+K / Cmd+K / `/` to open.
   Modal overlay, live substring filter across:
     · Bookmarks (top group when present)
     · Lectures · PYQ · Term Tests
   Keyboard: ↑↓ cycle, Enter navigate, Esc close.

   Exposes: window.OOPPalette = { open, close, toggle }
   ============================================================= */
(function () {
  "use strict";

  const C = window.OOP_CATALOG;
  const B = window.OOPBookmarks;

  let root = null;
  let input = null;
  let listEl = null;
  let items = [];   // current filtered flat list of { kind, label, sub, href, disabled }
  let selectedIdx = 0;

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function buildSource() {
    const src = [];

    // Bookmarks first
    B.list()
      .slice()
      .sort((a, b) => (b.revisitAt ? 1 : 0) - (a.revisitAt ? 1 : 0) || b.createdAt - a.createdAt)
      .forEach(bm => {
        const href = C.hrefFor(bm.target);
        src.push({
          group: "Bookmarks",
          label: bm.label || "Bookmark",
          sub: bm.note || (bm.revisitAt ? "revisit scheduled" : ""),
          href,
          disabled: !C.isReady(bm.target),
        });
      });

    C.LECTURES.forEach(l => {
      const ready = C.READY_CHAPTERS.has(l.n);
      src.push({
        group: "Lectures",
        label: `L${String(l.n).padStart(2, "0")} · ${l.title}`,
        sub: l.desc,
        href: C.hrefFor({ kind: "lecture", chapter: l.n }),
        disabled: !ready,
      });
    });

    C.PYQ_PAPERS.forEach(p => {
      const ready = C.READY_PYQS.has(p.id);
      src.push({
        group: "PYQ",
        label: `PYQ '${p.id} · ${p.label}`,
        sub: p.desc,
        href: C.hrefFor({ kind: "pyq", paperId: p.id }),
        disabled: !ready,
      });
    });

    C.TT_PAPERS.forEach(p => {
      const ready = C.READY_TTS.has(p.id);
      src.push({
        group: "Term Tests",
        label: `${p.id.replace("tt", "TT")} · ${p.label}`,
        sub: p.desc,
        href: C.hrefFor({ kind: "tt", paperId: p.id }),
        disabled: !ready,
      });
    });

    (C.LABS || []).forEach(lab => {
      const ready = C.READY_LABS.has(lab.n);
      src.push({
        group: "Labs",
        label: `Lab${String(lab.n).padStart(2, "0")} · ${lab.title}`,
        sub: lab.desc,
        href: C.hrefFor({ kind: "lab", n: lab.n }),
        disabled: !ready,
      });
    });

    (C.LAB_PYQS || []).forEach(p => {
      const ready = (C.READY_LAB_PYQS || new Set()).has(p.id);
      src.push({
        group: "Lab Final PYQ",
        label: `Lab Final · ${p.label}`,
        sub: p.desc,
        href: C.hrefFor({ kind: "labpyq", paperId: p.id }),
        disabled: !ready,
      });
    });

    (C.LAB_EXAMS || []).forEach(p => {
      const ready = (C.READY_LAB_EXAMS || new Set()).has(p.id);
      src.push({
        group: "Lab Exam 2022",
        label: `Lab Exam · ${p.label}`,
        sub: p.desc,
        href: C.hrefFor({ kind: "labpyq", paperId: p.id }),
        disabled: !ready,
      });
    });

    return src;
  }

  function filter(src, q) {
    if (!q) return src;
    const needle = q.toLowerCase();
    return src.filter(x =>
      x.label.toLowerCase().includes(needle) ||
      (x.sub || "").toLowerCase().includes(needle) ||
      x.group.toLowerCase().includes(needle)
    );
  }

  function renderList() {
    const grouped = {};
    items.forEach(it => { (grouped[it.group] = grouped[it.group] || []).push(it); });
    const order = ["Bookmarks", "Lectures", "Labs", "Lab Final PYQ", "PYQ", "Term Tests"];

    const parts = [];
    let flatIdx = 0;
    order.forEach(g => {
      const rows = grouped[g];
      if (!rows || rows.length === 0) return;
      parts.push(`<li class="palette-group">${esc(g)}</li>`);
      rows.forEach(r => {
        const selected = flatIdx === selectedIdx ? " is-selected" : "";
        const dim = r.disabled ? " is-disabled" : "";
        parts.push(`
          <li class="palette-item${selected}${dim}" data-idx="${flatIdx}">
            <span class="palette-item-body">
              <span class="palette-item-label">${esc(r.label)}</span>
              ${r.sub ? `<span class="palette-item-sub">${esc(r.sub)}</span>` : ""}
            </span>
            ${r.disabled ? `<span class="palette-item-tag">coming soon</span>` : `<span class="palette-item-go" aria-hidden="true">↵</span>`}
          </li>
        `);
        flatIdx++;
      });
    });

    listEl.innerHTML = parts.length ? parts.join("")
      : `<li class="palette-empty">No matches.</li>`;

    const sel = listEl.querySelector(".palette-item.is-selected");
    if (sel) sel.scrollIntoView({ block: "nearest" });
  }

  function flattenForNav(source) {
    // Re-order items to match the grouped render so index math matches.
    const grouped = {};
    source.forEach(it => { (grouped[it.group] = grouped[it.group] || []).push(it); });
    const order = ["Bookmarks", "Lectures", "Labs", "Lab Final PYQ", "PYQ", "Term Tests"];
    const flat = [];
    order.forEach(g => { if (grouped[g]) flat.push(...grouped[g]); });
    return flat;
  }

  function updateResults() {
    const src = buildSource();
    const filtered = filter(src, input.value.trim());
    items = flattenForNav(filtered);
    selectedIdx = Math.min(selectedIdx, Math.max(items.length - 1, 0));
    renderList();
  }

  function ensureRoot() {
    if (root) return root;
    root = document.createElement("div");
    root.className = "palette-root";
    root.hidden = true;
    root.innerHTML = `
      <div class="palette-backdrop"></div>
      <div class="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="palette-input-wrap">
          <span class="palette-input-ico" aria-hidden="true">⌘</span>
          <input type="text" class="palette-input"
                 placeholder="Search lectures, papers, bookmarks…"
                 autocomplete="off" autocapitalize="off" spellcheck="false" />
          <kbd class="palette-input-kbd">Esc</kbd>
        </div>
        <ul class="palette-list" role="listbox"></ul>
        <div class="palette-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    input = root.querySelector(".palette-input");
    listEl = root.querySelector(".palette-list");

    input.addEventListener("input", () => {
      selectedIdx = 0;
      updateResults();
    });

    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIdx = Math.min(selectedIdx + 1, items.length - 1);
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIdx = Math.max(selectedIdx - 1, 0);
        renderList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const it = items[selectedIdx];
        if (it && !it.disabled) {
          close();
          location.href = it.href;
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });

    listEl.addEventListener("click", e => {
      const li = e.target.closest(".palette-item");
      if (!li) return;
      const idx = parseInt(li.dataset.idx, 10);
      const it = items[idx];
      if (it && !it.disabled) {
        close();
        location.href = it.href;
      }
    });

    root.querySelector(".palette-backdrop")
      .addEventListener("click", close);

    return root;
  }

  function open() {
    ensureRoot();
    root.hidden = false;
    document.documentElement.classList.add("palette-open");
    input.value = "";
    selectedIdx = 0;
    updateResults();
    setTimeout(() => input.focus(), 0);
  }

  function close() {
    if (!root) return;
    root.hidden = true;
    document.documentElement.classList.remove("palette-open");
  }

  function toggle() {
    if (root && !root.hidden) close();
    else open();
  }

  window.OOPPalette = { open, close, toggle };
})();
