/* =============================================================
   Bookmarks UI — star button + popover (star + note only).
   mountStar(element, options) places a star affordance associated
   with `element` and wires the popover interactions.

   options:
     target:   required — bookmark target object (see bookmarks.js)
     labelFn:  () => string — computes label at bookmark-creation time
     kind:     optional override for the entry's kind
     position: "corner" (default — absolute, top-right of element)
               "inline" (inline-block, for inside headings)

   Global popover: only one at a time. Anchored to a triggering star.
   Listens to bookmarks.onChange to keep star visuals fresh.

   Exposes: window.OOPBookmarksUI = { mountStar, openPopoverFor, flash }
   ============================================================= */
(function () {
  "use strict";

  const B = window.OOPBookmarks;

  /* ---------- shared popover ---------- */

  let popover = null;
  let popoverState = null; // { target, label, kind, anchor }

  function ensurePopover() {
    if (popover) return popover;
    popover = document.createElement("div");
    popover.className = "bm-popover";
    popover.hidden = true;
    popover.innerHTML = `
      <div class="bm-pop-head">
        <span class="bm-pop-title" id="bm-pop-title">Bookmark</span>
        <button class="bm-pop-close" type="button" aria-label="Close">✕</button>
      </div>
      <label class="bm-pop-field">
        <span>Note</span>
        <textarea class="bm-pop-note" rows="3" placeholder="Anything to remember about this…"></textarea>
      </label>
      <div class="bm-pop-actions">
        <button type="button" class="bm-pop-delete">Remove</button>
        <button type="button" class="bm-pop-save">Save</button>
      </div>
    `;
    document.body.appendChild(popover);

    popover.querySelector(".bm-pop-close")
      .addEventListener("click", closePopover);

    popover.querySelector(".bm-pop-delete")
      .addEventListener("click", () => {
        if (!popoverState) return;
        B.removeByTarget(popoverState.target);
        closePopover();
      });

    popover.querySelector(".bm-pop-save")
      .addEventListener("click", savePopover);

    document.addEventListener("click", e => {
      if (popover.hidden) return;
      if (popover.contains(e.target)) return;
      if (e.target.closest(".bm-star")) return;
      closePopover();
    }, true);

    document.addEventListener("keydown", e => {
      if (!popover.hidden && e.key === "Escape") {
        e.preventDefault();
        closePopover();
      }
    });

    window.addEventListener("scroll", () => {
      if (!popover.hidden && popoverState?.anchor) positionPopover(popoverState.anchor);
    }, true);
    window.addEventListener("resize", () => {
      if (!popover.hidden && popoverState?.anchor) positionPopover(popoverState.anchor);
    });

    return popover;
  }

  function positionPopover(anchor) {
    const rect = anchor.getBoundingClientRect();
    const pw = popover.offsetWidth || 300;
    const ph = popover.offsetHeight || 160;
    const margin = 8;
    let left = rect.left + rect.width + margin;
    let top  = rect.top;
    if (left + pw > window.innerWidth - 8) {
      left = rect.left - pw - margin;
    }
    if (left < 8) left = Math.max(8, rect.left);
    if (top + ph > window.innerHeight - 8) {
      top = Math.max(8, window.innerHeight - ph - 8);
    }
    popover.style.left = `${left + window.scrollX}px`;
    popover.style.top  = `${top  + window.scrollY}px`;
  }

  function openPopoverFor({ target, label, kind, anchor }) {
    ensurePopover();
    popoverState = { target, label, kind, anchor };
    const existing = B.findByTarget(target);

    popover.querySelector("#bm-pop-title").textContent =
      existing ? "Edit bookmark" : "New bookmark";
    popover.querySelector(".bm-pop-note").value = existing?.note || "";
    popover.querySelector(".bm-pop-delete").hidden = !existing;

    popover.hidden = false;
    positionPopover(anchor);
    popover.querySelector(".bm-pop-note").focus();
  }

  function closePopover() {
    if (!popover) return;
    popover.hidden = true;
    popoverState = null;
  }

  function savePopover() {
    if (!popoverState) return;
    const { target, label, kind } = popoverState;
    const note  = popover.querySelector(".bm-pop-note").value.trim();
    const existing = B.findByTarget(target);

    if (existing) {
      B.update(existing.id, { note, label, kind: kind || existing.kind });
    } else {
      B.add({ target, label, kind: kind || target.kind, note });
    }
    closePopover();
  }

  /* ---------- star button ---------- */

  function starSvg() {
    return `<svg class="bm-star-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path class="bm-star-stroke"
        d="M12 2.8l2.76 6.2 6.74.62-5.07 4.63 1.5 6.6L12 17.4 6.07 20.85l1.5-6.6L2.5 9.62l6.74-.62L12 2.8z"
        fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
      <path class="bm-star-fill"
        d="M12 2.8l2.76 6.2 6.74.62-5.07 4.63 1.5 6.6L12 17.4 6.07 20.85l1.5-6.6L2.5 9.62l6.74-.62L12 2.8z"
        fill="currentColor" />
    </svg>`;
  }

  /**
   * Mount a star affordance that toggles / edits the bookmark for `target`.
   * Returns the created button element.
   */
  function mountStar(element, opts) {
    const {
      target,
      labelFn = () => "Bookmark",
      kind,
      position = "corner",
    } = opts;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `bm-star bm-star--${position}`;
    btn.setAttribute("aria-label", "Bookmark");
    btn.innerHTML = starSvg();
    btn.dataset.kind = kind || target.kind;

    if (position === "corner") {
      const cs = getComputedStyle(element);
      if (cs.position === "static") element.style.position = "relative";
      element.appendChild(btn);
    } else {
      element.appendChild(btn);
    }

    function refresh() {
      const item = B.findByTarget(target);
      btn.classList.toggle("is-on", !!item);
    }
    refresh();
    const off = B.onChange(refresh);

    btn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      if (popover && !popover.hidden && popoverState?.anchor === btn) {
        closePopover();
        return;
      }
      const label = typeof labelFn === "function" ? labelFn() : String(labelFn || "");
      openPopoverFor({ target, label, kind, anchor: btn });
    });

    btn.__bmDestroy = () => { off(); btn.remove(); };
    return btn;
  }

  /* ---------- scroll-to + flash ---------- */

  function flash(element) {
    if (!element) return;
    element.classList.remove("bookmark-flash");
    void element.offsetWidth;
    element.classList.add("bookmark-flash");
    setTimeout(() => element.classList.remove("bookmark-flash"), 1800);
  }

  window.OOPBookmarksUI = {
    mountStar,
    openPopoverFor,
    flash,
  };
})();
