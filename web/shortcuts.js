/* =============================================================
   Global keyboard shortcuts:
     `/`           open palette
     Ctrl/Cmd + K  open palette
     b             bookmark the currently visible "thing"
                   (page-provided resolver via window.OOP_BOOKMARK_FOCUSED)

   Each page may define `window.OOP_BOOKMARK_FOCUSED = () => ({
      target, label, kind, anchor
   })` to hand back the element + target the user is currently
   focused on (scrolled-to section, hovered block, focused card…).
   If unset, `b` does nothing.
   ============================================================= */
(function () {
  "use strict";

  function isTextField(el) {
    if (!el) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  }

  window.addEventListener("keydown", e => {
    const isMod = e.ctrlKey || e.metaKey;
    const inText = isTextField(document.activeElement);

    // Ctrl/Cmd + K always opens palette, even from text fields.
    if (isMod && e.key.toLowerCase() === "k") {
      e.preventDefault();
      window.OOPPalette?.toggle();
      return;
    }

    // Plain-letter shortcuts are skipped while typing in a text field.
    if (inText) return;

    if (e.key === "/" && !e.shiftKey && !isMod) {
      e.preventDefault();
      window.OOPPalette?.open();
      return;
    }

    if (e.key.toLowerCase() === "b" && !isMod && !e.altKey) {
      const resolver = window.OOP_BOOKMARK_FOCUSED;
      if (typeof resolver !== "function") return;
      const info = resolver();
      if (info && info.target && info.anchor && window.OOPBookmarksUI) {
        e.preventDefault();
        window.OOPBookmarksUI.openPopoverFor(info);
      }
      return;
    }

    if (e.key === "]" && !isMod && !e.altKey && window.OOPBookmarkNav) {
      e.preventDefault();
      window.OOPBookmarkNav.next();
      return;
    }
    if (e.key === "[" && !isMod && !e.altKey && window.OOPBookmarkNav) {
      e.preventDefault();
      window.OOPBookmarkNav.prev();
      return;
    }
  });
})();
