/* =============================================================
   Shared catalog — lectures, PYQ papers, term tests, themes.
   Consumed by every page (index, lecture, pyq) via window.OOP_CATALOG.

   window.OOP_BASE must be set before this script — "./" for pages at
   project root, "../" for pages in lectures/ or PYQ/.
   ============================================================= */
(function () {
  "use strict";

  const BASE = (typeof window.OOP_BASE === "string") ? window.OOP_BASE : "./";

  const THEMES = [
    { slug: "arctic-frost",       label: "Arctic Frost" },
    { slug: "botanical-garden",   label: "Botanical Garden" },
    { slug: "desert-rose",        label: "Desert Rose" },
    { slug: "forest-canopy",      label: "Forest Canopy" },
    { slug: "golden-hour",        label: "Golden Hour" },
    { slug: "midnight-galaxy",    label: "Midnight Galaxy" },
    { slug: "modern-minimalist",  label: "Modern Minimalist" },
    { slug: "ocean-depths",       label: "Ocean Depths" },
    { slug: "sunset-boulevard",   label: "Sunset Boulevard" },
    { slug: "tech-innovation",    label: "Tech Innovation" },
  ];

  const LECTURES = [
    { n:  1, title: "The History and Evolution of Java",
      desc: "Origins, the road from Oak to Java, and why it reshaped programming." },
    { n:  2, title: "An Overview of Java",
      desc: "OOP fundamentals — encapsulation, inheritance, polymorphism — through a Java lens." },
    { n:  3, title: "Data Types, Variables, and Arrays",
      desc: "Primitives, literals, scope, type conversion, and array internals." },
    { n:  4, title: "Operators",
      desc: "Arithmetic, bitwise, relational, logical — and the precedence gotchas." },
    { n:  5, title: "Control Statements",
      desc: "if/switch, loops, break/continue, labeled statements." },
    { n:  6, title: "Introducing Classes",
      desc: "Fields, methods, constructors, `this`, and the new keyword." },
    { n:  7, title: "A Closer Look at Methods and Classes",
      desc: "Overloading, recursion, access control, static, nested & inner classes." },
    { n:  8, title: "Inheritance",
      desc: "extends, super, method overriding, dynamic dispatch, the Object class." },
    { n:  9, title: "Packages and Interfaces",
      desc: "Namespacing, access modifiers across packages, interface design." },
    { n: 10, title: "Exception Handling",
      desc: "try/catch/finally, checked vs unchecked, custom exceptions, chaining." },
    { n: 11, title: "Multithreaded Programming",
      desc: "Thread lifecycle, synchronization, inter-thread communication." },
    { n: 12, title: "Enumerations, Autoboxing, and Annotations",
      desc: "Type-safe enums, primitive↔wrapper conversion, and metadata via annotations." },
    { n: 14, title: "Generics",
      desc: "Parameterized types, bounded type params, wildcards, and type erasure." },
    { n: 15, title: "Lambda Expressions",
      desc: "Functional interfaces, lambda syntax, method references, and target typing." },
  ];

  const READY_CHAPTERS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15]);

  const PYQ_PAPERS = [
    { id: "22", year: "2024",
      label: "Final Exam · Session 2022-23",
      desc: "9 questions across literals, exception flow, inheritance, annotations, interfaces." },
    { id: "21", year: "2023",
      label: "Final Exam · Session 2021-22",
      desc: "Two groups, 7 questions — operators, generics, threads, producer/consumer, interfaces, lambdas." },
    { id: "20", year: "2022",
      label: "Final Exam · Session 2020-21",
      desc: "Two groups, 10+ sub-questions — shifts, autoboxing, labeled loops, enums, annotations, inheritance traps, threads." },
    { id: "19", year: "2022",
      label: "Final Exam · Session 2019-20",
      desc: "Two groups, 25+ sub-questions — platform independence, constructors, 2-D arrays, abstract classes, multithreading, generics, overloading traps." },
    { id: "18", year: "2019",
      label: "Final Exam · Session 2017-18",
      desc: "Two groups, 30+ sub-questions — T/F grids, access modifiers, static-through-null, Point/Shape/Circle design, deadlock, goalkeeper threads, generics restrictions." },
    { id: "17", year: "2019",
      label: "Mid-Term · 2nd Year 2nd Semester, 2019",
      desc: "20-mark / 30-min class test — T/F on interfaces & final, short answers on finalize/super/final/overriding/private constructor/call-by-value/access specifiers, and a final+abstract code-correction trap." },
    { id: "practice-1", year: "2025",
      label: "Practice Set 1 · Style of 22.pdf",
      desc: "Mock 60-mark paper (NOT a real past paper) — 11 entries mirroring 22.pdf layout (Q1a/Q1b/Q2/Q3+OR/Q4a/Q4b/Q5a/Q5b/Q6+OR). Q2, Q3, Q6 include worked solutions; others are question-only for you to solve." },
    { id: "practice-2", year: "2025",
      label: "Practice Set 2 · Style of 22.pdf",
      desc: "Mock 60-mark paper (NOT a real past paper) — 11 entries mirroring 22.pdf layout. Covers overload-by-reference-type, constructor delegation, enum abstract methods, covariant returns, array/enum annotation elements, diamond default conflict." },
    { id: "practice-3", year: "2025",
      label: "Practice Set 3 · Style of 22.pdf",
      desc: "Mock 60-mark paper (NOT a real past paper) — 11 entries mirroring 22.pdf layout. Covers field hiding, multi-catch, final-hiding compile errors, chained static init, Interface.super, repeatable annotations, string+char concat, generic Box<T>." },
    { id: "practice-4", year: "2025",
      label: "Practice Set 4 · Style of 18-21 PYQs",
      desc: "Mock 60-mark paper (NOT a real past paper) — themes sourced from 18/19/20/21 PYQs. Covers Integer cache/autoboxing, try-with-resources suppressed exceptions, throws-narrowing + abstract instantiation, final-method override, static nested vs inner class, interface-constant shadowing, @Inherited, shift/overflow traps, Comparable<Vec2>, functional interface Transformer<T,R>." },
    { id: "practice-5", year: "2025",
      label: "Practice Set 5 · Style of 18-21 PYQs",
      desc: "Mock 60-mark paper (NOT a real past paper) — themes sourced from 18/19/20/21 PYQs. Covers switch fall-through + labeled break, exception chaining via getCause, null-argument overload ambiguity, try-finally return override, method references (static/bound/unbound), effectively-final capture, parameter annotations, numeric promotion + compound assignment, generic Stack<T>, synchronized Counter." },
  ];

  const READY_PYQS = new Set(["22", "21", "20", "19", "18", "17", "practice-1", "practice-2", "practice-3", "practice-4", "practice-5"]);

  const TT_PAPERS = [
    { id: "tt22-2", year: "2022",
      label: "Term Test 02 · 2022 batch",
      desc: "10 marks / 30 min · private-method dispatch trap + reverse-engineer class A from required output (inner class, interface, static/instance field clash)." },
    { id: "tt22-1", year: "2022",
      label: "Term Test 01 · 2022 batch",
      desc: "10 marks / 30 min · valid Java literals & identifiers, 8-line compile-error hunt (byte arithmetic, hex/binary/boolean literal traps), labeled-loop output trace." },
    { id: "tt19-2", year: "2019",
      label: "Term Test 02 · 2019 batch",
      desc: "20 marks / 30 min · dynamic method dispatch, access specifiers differences, class vs abstract class vs interface, error/exception/finally/throws." },
    { id: "tt19-1", year: "2019",
      label: "Term Test 01 · 2019 batch",
      desc: "20 marks / 35 min · OOP vs structured, for-each loop, >> vs >>>, labeled break, class principles, constructors, static main, private classes." },
  ];

  const READY_TTS = new Set(["tt22-2", "tt22-1", "tt19-2", "tt19-1"]);

  const LABS = [
    { n:  8, title: "Constructors & Overloading",         pairsWith: 7,
      desc: "Instance initializer blocks, this()/super() chaining, overload resolution rules." },
    { n:  9, title: "Static, Nested Classes & Varargs",   pairsWith: 7,
      desc: "Static blocks, varargs ambiguity, inner vs static-nested instantiation." },
    { n: 10, title: "Inheritance & Polymorphism",         pairsWith: 8,
      desc: "Up/downcasting, field hiding, override vs hide, constructor chain." },
    { n: 11, title: "Abstract, Final & Object Contract",  pairsWith: 8,
      desc: "Abstract methods, final classes, toString/equals/hashCode, package visibility." },
    { n: 12, title: "Interfaces & Default Methods",       pairsWith: 9,
      desc: "Nested interfaces, multi-interface impl, default-method conflict resolution." },
    { n: 13, title: "Exception Basics",                   pairsWith: 10,
      desc: "Multi-catch ordering, nested try/catch, exception propagation." },
    { n: 14, title: "Finally & Custom Exceptions",        pairsWith: 10,
      desc: "Finally semantics, throws clause, exception chaining via initCause." },
    { n: 15, title: "Threads, Sync & Enums",              pairsWith: 11,
      desc: "Runnable vs Thread, synchronized methods, enum constructors." },
    { n: 16, title: "Reflection & Generics",              pairsWith: 14,
      desc: "Class<?> introspection, generic types, bounded params, multiple bounds." },
    { n: 17, title: "Lambdas & Method References",        pairsWith: 15,
      desc: "Lambda capture, effectively-final, method refs, java.util.function." },
  ];

  const READY_LABS = new Set([8, 9, 10, 11, 12, 13, 14, 15, 16, 17]);

  /* Lab-final previous-year papers (live in labs/, not PYQ/). */
  const LAB_PYQS = [
    { id: "labfinal-2021-a", year: "2021",
      label: "Lab Final · Set A",
      desc: "2021 CSE 234 lab final, Set A — reverse-engineer class C (static/instance init, overriding), packages & nested interfaces (PA/PB/PC), custom checked exception + chaining (Exc/NewExc)." },
    { id: "labfinal-2021-b", year: "2021",
      label: "Lab Final · Set B",
      desc: "2021 CSE 234 lab final, Set B — same three tasks as Set A with different drivers, formulas, and a reversed exception loop." },
    { id: "labfinal-2021-c", year: "2021",
      label: "Lab Final · Set C",
      desc: "2021 CSE 234 lab final, Set C — same three tasks with a messaged ArithmeticException and an IllegalAccessException cause in Q3." },
    { id: "labfinal-practice-1", year: "Practice",
      label: "Practice Set 1",
      desc: "Mock lab final (not a real past paper) — same three archetypes with new twists: reverse-engineer C (initializers + mutating m4), packages with a template default method, custom UNCHECKED exception + finally." },
    { id: "labfinal-practice-2", year: "Practice",
      label: "Practice Set 2",
      desc: "Mock lab final (not a real past paper) — reverse-engineer C (overload vs override + super.m), packages with an interface constant + inherited defaults, custom checked exception rethrown with a cause." },
    { id: "labfinal-practice-3", year: "Practice",
      label: "Practice Set 3",
      desc: "Mock lab final (not a real past paper) — reverse-engineer C (interleaved builds, two overrides, aliasing), interface-extends-interface with an overridden default, nested try/finally ordering + two-level cause chain." },
    { id: "labfinal-syllabus-1", year: "Practice",
      label: "Syllabus Set 1",
      desc: "Mock lab final on the exam syllabus — Q1 class/object/static & instance/constructors (10), Q2 inheritance/abstract/nested/interface/overload/override/super (20), Q3 exception/generics/enum/lambda/method-ref (20). Write-to-output, JDK-verified." },
    { id: "labfinal-syllabus-2", year: "Practice",
      label: "Syllabus Set 2",
      desc: "Mock lab final on the exam syllabus — same 3-question map (10/20/20) with different domains and twists (BankAccount / Employee hierarchy / Planet enum + bounded generics + exception cause). Write-to-output, JDK-verified." },
  ];

  const READY_LAB_PYQS = new Set([
    "labfinal-2021-a", "labfinal-2021-b", "labfinal-2021-c",
    "labfinal-practice-1", "labfinal-practice-2", "labfinal-practice-3",
    "labfinal-syllabus-1", "labfinal-syllabus-2",
  ]);

  /* Lab Exam papers (2022 · CSE 06132134). Rendered by the same labs/pyq.html
     engine as LAB_PYQS (kind "labpyq"); content lives in labs/content/<id>.js. */
  const LAB_EXAMS = [
    { id: "labexam01-2022-a", year: "2022",
      label: "Lab Exam 01 · Set A",
      desc: "Lab Final Exam 01 (Session 2022-23) — pattern printer: right-aligned numbered triangle, input via command-line parameter. Authored + JDK-verified." },
    { id: "labexam01-2022-b", year: "2022",
      label: "Lab Exam 01 · Set B",
      desc: "Lab Final Exam 01 — pattern printer: hollow letter diamond (A,C,E,…), input via the console. Authored + JDK-verified." },
    { id: "labexam01-2022-c", year: "2022",
      label: "Lab Exam 01 · Set C",
      desc: "Lab Final Exam 01 — pattern printer: rotating alphabet square, input via a GUI dialog. Authored + JDK-verified." },
    { id: "labexam01-2022-d", year: "2022",
      label: "Lab Exam 01 · Set D",
      desc: "Lab Final Exam 01 — pattern printer: digit/# hourglass, input via command-line parameter. Authored + JDK-verified." },
    { id: "labexam02-2022-a", year: "2022",
      label: "Lab Exam 02 · Set A",
      desc: "Lab Final Exam 02 (Session 2021-22) — reverse-engineer class A to pass TestA: interfaces + nested interface, constant vs field, overriding a default. Verified all 10 tests pass." },
    { id: "labexam02-2022-b", year: "2022",
      label: "Lab Exam 02 · Set B",
      desc: "Lab Final Exam 02 — reverse-engineer class B to pass TestB: same archetype as Set A with an overload +10 twist. Verified all 10 tests pass." },
    { id: "labexam02-2022-c", year: "2022",
      label: "Lab Exam 02 · Set C",
      desc: "Lab Final Exam 02 — reverse-engineer class C: abstract base, inner-class return, varargs average. Fixes the repo solution's inner-class ClassCastException. Verified all 10 pass." },
    { id: "labexam02-2022-d", year: "2022",
      label: "Lab Exam 02 · Set D",
      desc: "Lab Final Exam 02 — reverse-engineer class D: like Set C; fixes both the wrong m1 formula and the inner-class cast bug in the repo solution. Verified all 10 pass." },
  ];

  const READY_LAB_EXAMS = new Set([
    "labexam01-2022-a", "labexam01-2022-b", "labexam01-2022-c", "labexam01-2022-d",
    "labexam02-2022-a", "labexam02-2022-b", "labexam02-2022-c", "labexam02-2022-d",
  ]);

  /* ---------- URL resolution ---------- */
  /*
     `target` shape:
       { kind: "lecture", chapter: 8 }
       { kind: "pyq",     paperId: "22" }
       { kind: "tt",      paperId: "tt22-1" }
       { kind: "section", chapter: 8, sectionId: "inheritance-basics" }
       { kind: "question",paperId: "22", qKey: "q3" }
       { kind: "labpyq",          paperId: "labfinal-2021-a" }
       { kind: "labpyq-question", paperId: "labfinal-2021-a", qKey: "q1" }
       { kind: "block",   page: "lecture"|"pyq"|"lab"|"labpyq", locator: {...}, bmId: "..." }
  */
  function hrefFor(target) {
    if (!target) return BASE + "index.html";
    switch (target.kind) {
      case "lecture":
        return `${BASE}lectures/lecture.html?n=${target.chapter}`;
      case "section":
        return `${BASE}lectures/lecture.html?n=${target.chapter}#${target.sectionId}`;
      case "pyq":
        return `${BASE}PYQ/pyq.html?y=${target.paperId}`;
      case "tt":
        return `${BASE}PYQ/pyq.html?y=${target.paperId}`;
      case "lab":
        return `${BASE}labs/lab.html?n=${target.n}`;
      case "labpyq":
        return `${BASE}labs/pyq.html?y=${target.paperId}`;
      case "labpyq-question":
        return `${BASE}labs/pyq.html?y=${target.paperId}#${target.qKey}`;
      case "question": {
        const isTT = String(target.paperId).startsWith("tt");
        return `${BASE}PYQ/pyq.html?y=${target.paperId}#${target.qKey}`;
      }
      case "block": {
        const locator = target.locator || {};
        if (target.page === "lecture") {
          const base = `${BASE}lectures/lecture.html?n=${locator.chapter}`;
          return `${base}#bm-${encodeURIComponent(target.bmId || "")}`;
        }
        if (target.page === "pyq") {
          const base = `${BASE}PYQ/pyq.html?y=${locator.paperId}`;
          return `${base}#bm-${encodeURIComponent(target.bmId || "")}`;
        }
        if (target.page === "lab") {
          const base = `${BASE}labs/lab.html?n=${locator.n}`;
          return `${base}#${encodeURIComponent(target.bmId || "")}`;
        }
        if (target.page === "labpyq") {
          const base = `${BASE}labs/pyq.html?y=${locator.paperId}`;
          return `${base}#bm-${encodeURIComponent(target.bmId || "")}`;
        }
        return BASE + "index.html";
      }
      default:
        return BASE + "index.html";
    }
  }

  function isReady(target) {
    if (!target) return false;
    if (target.kind === "lecture" || target.kind === "section")
      return READY_CHAPTERS.has(target.chapter);
    if (target.kind === "pyq") return READY_PYQS.has(target.paperId);
    if (target.kind === "tt")  return READY_TTS.has(target.paperId);
    if (target.kind === "lab") return READY_LABS.has(target.n);
    if (target.kind === "labpyq" || target.kind === "labpyq-question")
      return READY_LAB_PYQS.has(target.paperId) || READY_LAB_EXAMS.has(target.paperId);
    if (target.kind === "question") {
      const id = target.paperId;
      return id && id.startsWith("tt") ? READY_TTS.has(id) : READY_PYQS.has(id);
    }
    return true;
  }

  window.OOP_CATALOG = {
    BASE,
    THEMES,
    LECTURES, READY_CHAPTERS,
    PYQ_PAPERS, READY_PYQS,
    TT_PAPERS,  READY_TTS,
    LABS,       READY_LABS,
    LAB_PYQS,   READY_LAB_PYQS,
    LAB_EXAMS,  READY_LAB_EXAMS,
    hrefFor,
    isReady,
  };
})();
