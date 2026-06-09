/* =============================================================
   Bookmarks storage module.

   Shape in localStorage (key "oop-hub.bookmarks"):
     { items: [
         { id, kind, target, label, note, revisitAt, createdAt }
       ] }

   kind:   "lecture" | "pyq" | "tt" | "section" | "question" | "block"
   target: see catalog.js `hrefFor` doc-comment for the shape per kind.

   Exposes: window.OOPBookmarks
   ============================================================= */
(function () {
  "use strict";

  const KEY = "oop-hub.bookmarks";
  const CHANNEL_NAME = "oop-hub";

  let channel = null;
  try { channel = new BroadcastChannel(CHANNEL_NAME); } catch { channel = null; }

  const listeners = new Set();

  function read() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && Array.isArray(raw.items)) return raw;
    } catch {}
    return { items: [] };
  }

  function write(state) {
    localStorage.setItem(KEY, JSON.stringify(state));
    notify();
    if (channel) { try { channel.postMessage({ type: "change" }); } catch {} }
  }

  function notify() {
    const snapshot = list();
    listeners.forEach(fn => { try { fn(snapshot); } catch {} });
  }

  if (channel) {
    channel.onmessage = e => {
      if (e.data && e.data.type === "change") notify();
    };
  }
  window.addEventListener("storage", e => {
    if (e.key === KEY) notify();
  });

  /* ---------- target key (for equality across reads) ---------- */

  function targetKey(t) {
    if (!t) return "";
    switch (t.kind) {
      case "lecture":  return `lecture:${t.chapter}`;
      case "section":  return `section:${t.chapter}:${t.sectionId}`;
      case "pyq":      return `pyq:${t.paperId}`;
      case "tt":       return `tt:${t.paperId}`;
      case "question": return `question:${t.paperId}:${t.qKey}`;
      case "block": {
        const L = t.locator || {};
        const key = L.chapter != null ? `ch${L.chapter}` :
                    L.paperId != null ? `p${L.paperId}`  : "-";
        return `block:${t.page}:${key}:${L.sectionId || ""}:${t.bmId || ""}`;
      }
      default: return JSON.stringify(t);
    }
  }

  function uuid() {
    if (crypto && crypto.randomUUID) return crypto.randomUUID();
    return "b-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }

  /* ---------- public API ---------- */

  function list() {
    return read().items.slice();
  }

  function findByTarget(target) {
    const key = targetKey(target);
    return read().items.find(it => targetKey(it.target) === key) || null;
  }

  function isStarred(target) {
    return !!findByTarget(target);
  }

  function add(entry) {
    const existing = findByTarget(entry.target);
    if (existing) return existing;
    const now = Date.now();
    const item = {
      id:        entry.id        || uuid(),
      kind:      entry.kind      || entry.target?.kind || "block",
      target:    entry.target,
      label:     entry.label     || "Bookmark",
      note:      entry.note      || "",
      revisitAt: entry.revisitAt ?? null,
      createdAt: entry.createdAt || now,
    };
    const state = read();
    state.items.push(item);
    write(state);
    return item;
  }

  function remove(id) {
    const state = read();
    const before = state.items.length;
    state.items = state.items.filter(it => it.id !== id);
    if (state.items.length !== before) write(state);
  }

  function removeByTarget(target) {
    const existing = findByTarget(target);
    if (existing) remove(existing.id);
  }

  function update(id, patch) {
    const state = read();
    const it = state.items.find(x => x.id === id);
    if (!it) return null;
    Object.assign(it, patch);
    write(state);
    return it;
  }

  function toggle(entry) {
    const existing = findByTarget(entry.target);
    if (existing) { remove(existing.id); return null; }
    return add(entry);
  }

  function overdue(now) {
    const t = now || Date.now();
    return read().items.filter(it => it.revisitAt != null && it.revisitAt <= t);
  }

  function onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function groupForKind(kind) {
    switch (kind) {
      case "lecture":  return "Lectures";
      case "section":  return "Sections";
      case "pyq":      return "PYQ papers";
      case "tt":       return "Term tests";
      case "question": return "Questions";
      case "labpyq":          return "Lab finals";
      case "labpyq-question": return "Lab final Qs";
      case "block":    return "Blocks";
      default:         return "Other";
    }
  }

  function msFromDelta(delta) {
    const DAY = 24 * 60 * 60 * 1000;
    if (delta === "1d") return 1 * DAY;
    if (delta === "3d") return 3 * DAY;
    if (delta === "7d") return 7 * DAY;
    return 0;
  }

  window.OOPBookmarks = {
    list, add, remove, removeByTarget, update, toggle,
    findByTarget, isStarred, overdue, onChange,
    targetKey, uuid, groupForKind, msFromDelta,
  };
})();
