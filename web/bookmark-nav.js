/* =============================================================
   Floating prev/next bookmark navigator.

   Renders a small pill at the bottom-right of a lecture or PYQ page
   listing bookmarks in a global reading order (chapters 1-15,
   then PYQs newest-first, then term tests). Click or `[` / `]` to
   step through without returning home.

   Ordering tuple used for sort:
     (groupOrder, chapterKey, paperKey, kindOrder, sectionIndex, createdAt)

   Cursor state persists in sessionStorage (per tab).

   Usage:
     window.OOPBookmarkNav.mount("lecture", { chapter: 8 });
     window.OOPBookmarkNav.mount("pyq", { paperId: "22" });

   Exposes: window.OOPBookmarkNav = { mount, next, prev, refresh }
   ============================================================= */
(function () {
  "use strict";

  const B = window.OOPBookmarks;
  const C = window.OOP_CATALOG;

  const CURSOR_KEY = "oop-hub.bm-cursor";

  const GROUP_ORDER = {
    lecture:  0,
    section:  0,
    block:    0,
    pyq:      1,
    question: 1,
    tt:       2,
    labpyq:            3,
    "labpyq-question": 3,
  };

  const KIND_ORDER = {
    lecture:  0,
    section:  1,
    block:    2,
    pyq:      0,
    tt:       0,
    question: 1,
    labpyq:            0,
    "labpyq-question": 1,
  };

  let pill = null;
  let ctx = null;
  let orderedItems = [];
  let cursorKey = null;
  let detachChange = null;

  /* ---------- ordering ---------- */

  function chapterKey(item) {
    const t = item.target || {};
    if (t.chapter != null) return t.chapter;
    if (t.locator && t.locator.chapter != null) return t.locator.chapter;
    return 999;
  }

  function paperSortKey(item) {
    const t = item.target || {};
    const id = t.paperId || (t.locator && t.locator.paperId) || "";
    // Year-like PYQ ids ("22", "21") sort newest-first (desc).
    // Term-test ids ("tt22-1") handled separately via groupOrder = 2.
    if (!id) return 0;
    const match = /(\d+)/.exec(id);
    if (!match) return 0;
    return -parseInt(match[1], 10);
  }

  function sectionIndexWithinChapter(item) {
    const t = item.target || {};
    if (ctx && ctx.page === "lecture" && chapterKey(item) === ctx.chapter) {
      const sectionId =
        t.kind === "section" ? t.sectionId :
        (t.locator && t.locator.sectionId) || null;
      if (sectionId) {
        const idx = Array.from(document.querySelectorAll(".lec-section[id]"))
          .findIndex(el => el.id === sectionId);
        if (idx >= 0) return idx;
      }
    }
    return 0;
  }

  function orderItems(items) {
    return items.slice().sort((a, b) => {
      const ga = GROUP_ORDER[a.target?.kind] ?? 9;
      const gb = GROUP_ORDER[b.target?.kind] ?? 9;
      if (ga !== gb) return ga - gb;

      if (ga === 0) {
        const ca = chapterKey(a), cb = chapterKey(b);
        if (ca !== cb) return ca - cb;
        const ka = KIND_ORDER[a.target?.kind] ?? 9;
        const kb = KIND_ORDER[b.target?.kind] ?? 9;
        if (ka !== kb) return ka - kb;
        const sa = sectionIndexWithinChapter(a);
        const sb = sectionIndexWithinChapter(b);
        if (sa !== sb) return sa - sb;
        return (a.createdAt || 0) - (b.createdAt || 0);
      }

      const pa = paperSortKey(a), pb = paperSortKey(b);
      if (pa !== pb) return pa - pb;
      const ka = KIND_ORDER[a.target?.kind] ?? 9;
      const kb = KIND_ORDER[b.target?.kind] ?? 9;
      if (ka !== kb) return ka - kb;
      return (a.createdAt || 0) - (b.createdAt || 0);
    });
  }

  /* ---------- cursor + current-page detection ---------- */

  function itemOnCurrentPage(item) {
    if (!ctx) return false;
    const t = item.target || {};
    if (ctx.page === "lecture") {
      if (t.kind === "lecture" || t.kind === "section") return t.chapter === ctx.chapter;
      if (t.kind === "block") return t.locator?.chapter === ctx.chapter;
      return false;
    }
    if (ctx.page === "pyq") {
      if (t.kind === "pyq" || t.kind === "tt") return t.paperId === ctx.paperId;
      if (t.kind === "question") return t.paperId === ctx.paperId;
      if (t.kind === "block") return t.locator?.paperId === ctx.paperId;
      return false;
    }
    if (ctx.page === "labpyq") {
      if (t.kind === "labpyq" || t.kind === "labpyq-question") return t.paperId === ctx.paperId;
      if (t.kind === "block") return t.locator?.paperId === ctx.paperId;
      return false;
    }
    return false;
  }

  function nearestOnPageIndex() {
    const idx = orderedItems.findIndex(itemOnCurrentPage);
    return idx >= 0 ? idx : -1;
  }

  function resolveCursorIndex() {
    if (cursorKey) {
      const idx = orderedItems.findIndex(it => B.targetKey(it.target) === cursorKey);
      if (idx >= 0) return idx;
    }
    const onPage = nearestOnPageIndex();
    if (onPage >= 0) return onPage;
    return -1;
  }

  function setCursorByIndex(idx) {
    if (idx < 0 || idx >= orderedItems.length) return;
    cursorKey = B.targetKey(orderedItems[idx].target);
    try { sessionStorage.setItem(CURSOR_KEY, cursorKey); } catch {}
    renderPill();
  }

  /* ---------- navigation ---------- */

  function step(delta) {
    if (!orderedItems.length) return;
    let idx = resolveCursorIndex();
    let wrapped = false;

    if (idx < 0) {
      idx = delta > 0 ? 0 : orderedItems.length - 1;
    } else {
      idx += delta;
      if (idx < 0) { idx = orderedItems.length - 1; wrapped = true; }
      else if (idx >= orderedItems.length) { idx = 0; wrapped = true; }
    }

    cursorKey = B.targetKey(orderedItems[idx].target);
    try { sessionStorage.setItem(CURSOR_KEY, cursorKey); } catch {}

    const item = orderedItems[idx];
    if (wrapped && pill && window.OOPBookmarksUI?.flash) {
      window.OOPBookmarksUI.flash(pill);
    }
    if (itemOnCurrentPage(item)) {
      scrollToBookmarkOnPage(item);
      renderPill();
      return;
    }
    location.href = C.hrefFor(item.target);
  }

  function next() { step(+1); }
  function prev() { step(-1); }

  /* ---------- rendering ---------- */

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function labelFor(item) {
    const t = item.target || {};
    if (t.kind === "lecture")  return `L${String(t.chapter).padStart(2, "0")}`;
    if (t.kind === "section")  return `L${String(t.chapter).padStart(2, "0")} · §${t.sectionId}`;
    if (t.kind === "pyq")      return `'${t.paperId}`;
    if (t.kind === "tt")       return t.paperId.replace("tt", "TT");
    if (t.kind === "question") {
      const p = t.paperId.startsWith("tt")
        ? t.paperId.replace("tt", "TT")
        : `'${t.paperId}`;
      return `${p} ${t.qKey}`;
    }
    if (t.kind === "labpyq" || t.kind === "labpyq-question") {
      const id = String(t.paperId);
      const prefix = id.startsWith("labexam") ? `LE${id.includes("labexam02") ? "2" : "1"}` : "LF";
      const set = id.slice(-1).toUpperCase();
      return t.kind === "labpyq-question" ? `${prefix} ${set} ${t.qKey}` : `${prefix} ${set}`;
    }
    if (t.kind === "block") {
      const L = t.locator || {};
      return L.chapter != null ? `L${String(L.chapter).padStart(2, "0")} · block`
           : L.paperId != null ? `'${L.paperId} · block`
           : "block";
    }
    return item.label || "Bookmark";
  }

  function ensurePill() {
    if (pill) return pill;
    pill = document.createElement("div");
    pill.className = "bm-nav-pill";
    pill.setAttribute("role", "group");
    pill.setAttribute("aria-label", "Bookmark navigator");
    pill.innerHTML = `
      <button type="button" class="bm-nav-btn" data-act="prev"
              aria-label="Previous bookmark" title="Previous bookmark ([)">
        <span class="bm-nav-arrow" aria-hidden="true">◀</span>
        <span class="bm-nav-peek" data-peek="prev">—</span>
      </button>
      <a class="bm-nav-label" href="#" title="Jump to this bookmark">
        <span class="bm-nav-text">—</span>
        <span class="bm-nav-count">0 / 0</span>
      </a>
      <button type="button" class="bm-nav-btn" data-act="next"
              aria-label="Next bookmark" title="Next bookmark (])">
        <span class="bm-nav-peek" data-peek="next">—</span>
        <span class="bm-nav-arrow" aria-hidden="true">▶</span>
      </button>
    `;
    document.body.appendChild(pill);

    pill.querySelector('[data-act="prev"]').addEventListener("click", e => {
      e.preventDefault(); prev();
    });
    pill.querySelector('[data-act="next"]').addEventListener("click", e => {
      e.preventDefault(); next();
    });
    pill.querySelector(".bm-nav-label").addEventListener("click", e => {
      e.preventDefault();
      const idx = resolveCursorIndex();
      if (idx < 0) return;
      const item = orderedItems[idx];
      if (itemOnCurrentPage(item)) {
        // Re-scroll to anchor in case it drifted.
        scrollToBookmarkOnPage(item);
      } else {
        location.href = C.hrefFor(item.target);
      }
    });

    return pill;
  }

  function scrollToBookmarkOnPage(item) {
    const t = item.target || {};
    let el = null;
    if (t.kind === "section") el = document.getElementById(t.sectionId);
    else if (t.kind === "question" || t.kind === "labpyq-question") el = document.getElementById(t.qKey);
    else if (t.kind === "block") el = document.getElementById(`bm-${t.bmId}`);
    else if (t.kind === "lecture" || t.kind === "pyq" || t.kind === "tt" || t.kind === "labpyq") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.OOPBookmarksUI?.flash) window.OOPBookmarksUI.flash(el);
    }
  }

  function renderPill() {
    if (!orderedItems.length) {
      if (pill) pill.hidden = true;
      return;
    }
    ensurePill();
    pill.hidden = false;

    const idx = resolveCursorIndex();
    const total = orderedItems.length;
    const displayIdx = idx >= 0 ? idx + 1 : "—";
    const current = idx >= 0 ? orderedItems[idx] : null;

    pill.querySelector(".bm-nav-text").textContent =
      current ? labelFor(current) : "— not on page —";
    pill.querySelector(".bm-nav-count").textContent = `${displayIdx} / ${total}`;

    const linkEl = pill.querySelector(".bm-nav-label");
    linkEl.href = current ? C.hrefFor(current.target) : "#";

    const prevIdx = idx >= 0 ? (idx - 1 + total) % total : -1;
    const nextIdx = idx >= 0 ? (idx + 1) % total : -1;
    const prevItem = prevIdx >= 0 ? orderedItems[prevIdx] : null;
    const nextItem = nextIdx >= 0 ? orderedItems[nextIdx] : null;
    pill.querySelector('[data-peek="prev"]').textContent =
      prevItem ? labelFor(prevItem) : "—";
    pill.querySelector('[data-peek="next"]').textContent =
      nextItem ? labelFor(nextItem) : "—";

    pill.classList.toggle("is-on-page", current && itemOnCurrentPage(current));
    pill.classList.toggle("is-single", total <= 1);
  }

  function rebuild() {
    orderedItems = orderItems(B.list());
    if (!cursorKey) {
      try { cursorKey = sessionStorage.getItem(CURSOR_KEY); } catch {}
    }
    renderPill();
  }

  /* ---------- scroll-spy (lecture sections) ---------- */

  let sectionObserver = null;

  function setupScrollSpy() {
    if (sectionObserver) { sectionObserver.disconnect(); sectionObserver = null; }
    if (!ctx || ctx.page !== "lecture") return;

    const bookmarkedSectionIds = new Set(
      orderedItems
        .filter(it => it.target?.kind === "section" && it.target.chapter === ctx.chapter)
        .map(it => it.target.sectionId)
    );
    if (!bookmarkedSectionIds.size) return;

    const els = Array.from(document.querySelectorAll(".lec-section[id]"))
      .filter(el => bookmarkedSectionIds.has(el.id));
    if (!els.length) return;

    sectionObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting);
      if (!visible.length) return;
      visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const topId = visible[0].target.id;
      const match = orderedItems.findIndex(it =>
        it.target?.kind === "section" &&
        it.target.chapter === ctx.chapter &&
        it.target.sectionId === topId);
      if (match >= 0) setCursorByIndex(match);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.2, 0.6, 1] });

    els.forEach(el => sectionObserver.observe(el));
  }

  /* ---------- mount ---------- */

  function mount(page, pageCtx) {
    ctx = { page, ...(pageCtx || {}) };
    if (detachChange) { detachChange(); detachChange = null; }

    rebuild();
    setupScrollSpy();

    detachChange = B.onChange(() => {
      rebuild();
      setupScrollSpy();
    });
  }

  function refresh() {
    rebuild();
    setupScrollSpy();
  }

  window.OOPBookmarkNav = { mount, next, prev, refresh };
})();
