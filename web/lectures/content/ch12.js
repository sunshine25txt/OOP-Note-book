/* =============================================================
   Chapter 12 — Enumerations, Autoboxing, and Annotations
   Source: L12_CH12 slides + Schildt Ch.12.
   Three distinct topics bundled in one chapter because Java added
   them together (JDK 5). Exam questions often mix them.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[12] = {
  n: 12,
  title: "Enumerations, Autoboxing, and Annotations",
  subtitle: "Chapter 12 · Lecture 12",
  pdfPath: "../assets/pdfs/L12_CH12_Enumerations_Autoboxing_and_Annotations.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Define an <code>enum</code> and explain why it is type-safer than <code>public static final int</code>.",
    "Use the built-in methods <code>values()</code>, <code>valueOf()</code>, <code>ordinal()</code>, and <code>name()</code>.",
    "Give an enum a constructor, fields, and methods — and explain why every constant is a <i>separate instance</i>.",
    "State why every enum implicitly <code>extends java.lang.Enum</code> and what that means for inheritance.",
    "List the eight primitive types and their matching wrapper classes.",
    "Define <b>autoboxing</b> and <b>auto-unboxing</b> and give the three places they fire automatically.",
    "Explain the Integer cache (<code>-128..127</code>) and why <code>==</code> fails outside it.",
    "Catch the NPE caused by unboxing a <code>null</code> reference.",
    "Define an <b>annotation</b>, contrast it with a comment, and list the three retention policies.",
    "Use <code>@Override</code>, <code>@Deprecated</code>, <code>@SuppressWarnings</code>, <code>@FunctionalInterface</code>, <code>@SafeVarargs</code> correctly.",
    "Write a custom annotation with <code>@Retention</code> and <code>@Target</code>, and read it back via reflection.",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [
    {
      q: "What does <code>ordinal()</code> return for an enum constant?",
      options: ["Its declared name", "Its zero-based position in the declaration", "Its hash code", "Its memory address"],
      answer: 1,
      why: "<code>ordinal()</code> = zero-based index in the order the constants were declared. <code>name()</code> returns the text.",
    },
    {
      q: "Which pair is auto-unboxed to <code>true</code>?<br><code>Integer a = 1000; Integer b = 1000;</code>",
      options: ["a == b", "a.equals(b)", "Both", "Neither"],
      answer: 1,
      why: "Outside the cache (-128..127), <code>==</code> compares references and returns <code>false</code>. <code>equals()</code> compares values.",
    },
    {
      q: "<code>@Override</code> has retention:",
      options: ["SOURCE", "CLASS", "RUNTIME", "None — it's a keyword"],
      answer: 0,
      why: "<code>@Override</code> is discarded after the compiler's check — <code>SOURCE</code> retention.",
    },
    {
      q: "Enums can:",
      options: ["extend another class", "implement interfaces", "both", "neither"],
      answer: 1,
      why: "Enums implicitly extend <code>java.lang.Enum</code>, so they cannot extend anything else. They <i>can</i> implement any number of interfaces.",
    },
    {
      q: "<code>Integer x = null; int y = x;</code> — result:",
      options: ["y = 0", "y = -1", "Compile error", "NullPointerException at runtime"],
      answer: 3,
      why: "Unboxing <code>null</code> calls <code>null.intValue()</code> → NPE. Compiles fine.",
    },
    {
      q: "Which annotation is a marker annotation?",
      options: ["<code>@SuppressWarnings(\"unchecked\")</code>", "<code>@Override</code>", "<code>@Target(ElementType.FIELD)</code>", "<code>@Retention(RetentionPolicy.RUNTIME)</code>"],
      answer: 1,
      why: "A marker annotation has <b>no members</b>. <code>@Override</code>, <code>@Deprecated</code>, <code>@SafeVarargs</code> are markers.",
    },
  ],

  /* ---------- 3. Theory ---------- */
  theory: [
    /* ===== Enumerations ===== */
    {
      id: "enum-basics",
      title: "Enumerations — what they are",
      body: `
        <p>An <b>enumeration</b> is a list of named constants that together form a new
        type. Before JDK 5 you faked this with <code>public static final int</code>:</p>

<pre><code>public static final int APPLE  = 0;
public static final int ORANGE = 1;
public static final int MANGO  = 2;</code></pre>

        <p>Problem: the compiler treats them as plain <code>int</code>s. You can pass
        <code>9999</code> to a method expecting a "fruit" and nothing complains.
        Enums fix this by giving you a <b>real type</b>:</p>

<pre><code>enum Apple {
    Jonathan, GoldenDel, RedDel, Winesap, Cortland
}

Apple ap;
ap = Apple.RedDel;    // OK — compiles
ap = 3;               // ERROR — not assignable
</code></pre>

        <p><b>Key facts to memorize:</b></p>
        <ul>
          <li>Declared with keyword <code>enum</code>.</li>
          <li>Each listed name is an <b>enum constant</b> — implicitly
            <code>public static final</code> and of the enum's own type.</li>
          <li>You never use <code>new</code> with an enum.</li>
          <li>Enum constants can appear in <code>switch</code> — and you write the bare
            name (<code>case Jonathan:</code>), not <code>Apple.Jonathan</code>.</li>
          <li><code>System.out.println(ap)</code> prints the constant name.</li>
        </ul>
      `,
      why: "Termtest favorite: spot the difference between 'int constant' and 'enum constant' and why enums are type-safe.",
    },

    {
      id: "enum-values-valueof",
      title: "values(), valueOf(), ordinal(), name()",
      body: `
        <p>Every enum inherits four methods you must know by name:</p>

        <table class="mini-table">
          <thead><tr><th>Method</th><th>Returns</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><code>values()</code></td><td>array of all constants</td><td>iterate over every member</td></tr>
            <tr><td><code>valueOf(String)</code></td><td>the constant with that name</td><td>convert text → enum</td></tr>
            <tr><td><code>ordinal()</code></td><td><code>int</code></td><td>zero-based declaration position</td></tr>
            <tr><td><code>name()</code></td><td><code>String</code></td><td>exact declared name</td></tr>
          </tbody>
        </table>

<pre><code>for (Apple a : Apple.values()) {
    System.out.println(a + " is at " + a.ordinal());
}
// Jonathan is at 0
// GoldenDel is at 1
// ...

Apple ap = Apple.valueOf("Winesap");   // case-sensitive
</code></pre>

        <p><code>valueOf("nope")</code> throws <code>IllegalArgumentException</code>.
        <code>valueOf(null)</code> throws <code>NullPointerException</code>.</p>

        <p><code>values()</code> and <code>valueOf(String)</code> are <b>not</b> inherited
        from <code>java.lang.Enum</code> — the compiler synthesizes them per enum.
        <code>ordinal()</code>, <code>name()</code>, <code>compareTo()</code>,
        <code>equals()</code> <i>are</i> inherited from <code>Enum</code>.</p>
      `,
      why: "MCQ trap: distinguishing compiler-synthesized methods from inherited ones.",
    },

    {
      id: "enum-constructors",
      title: "Enums as classes — constructors, fields, methods",
      body: `
        <p>An enum is a real class. It can have instance fields, constructors, and
        methods. Each constant is a separate object built via the constructor.</p>

<pre><code>enum Apple {
    Jonathan(10), GoldenDel(9), RedDel(12), Winesap(15), Cortland(8);

    private int price;              // instance field
    Apple(int p) { price = p; }     // constructor — implicitly private
    int getPrice() { return price; }
}

Apple a = Apple.Winesap;
System.out.println(a + " costs " + a.getPrice());  // Winesap costs 15
</code></pre>

        <p><b>Things that trip students up:</b></p>
        <ul>
          <li>The <code>;</code> after the last constant is <b>required</b> when the
            enum has anything else — fields, methods, constructors.</li>
          <li>Enum constructors are implicitly <code>private</code> (can be explicit
            <code>private</code> but <b>never</b> <code>public</code> or
            <code>protected</code>).</li>
          <li>The constructor runs <b>once per constant</b>, when the enum class loads.</li>
          <li>You can overload the constructor and have some constants use no args.</li>
          <li>Each constant can <i>override</i> a method by giving a body in braces:
            <code>RedDel { int getPrice() { return 99; } }</code>.</li>
        </ul>
      `,
      why: "Past termtest gave an enum with overridden per-constant methods and asked what printed.",
    },

    {
      id: "enum-inheritance",
      title: "Enums and inheritance",
      body: `
        <p>Every enum implicitly <code>extends java.lang.Enum&lt;YourEnum&gt;</code>.
        Consequences:</p>
        <ul>
          <li>An enum <b>cannot</b> extend another class — the slot is taken.</li>
          <li>An enum <b>cannot</b> be extended (it's effectively <code>final</code>).</li>
          <li>An enum <b>can</b> implement any number of interfaces.</li>
          <li>Enums inherit: <code>name()</code>, <code>ordinal()</code>,
            <code>compareTo()</code> (by ordinal), <code>equals()</code> (by identity,
            which is safe because constants are unique), and a final
            <code>hashCode()</code>.</li>
        </ul>

<pre><code>interface Priced { int getPrice(); }

enum Apple implements Priced {
    Jonathan(10), GoldenDel(9);
    private final int price;
    Apple(int p) { price = p; }
    public int getPrice() { return price; }
}</code></pre>
      `,
      why: "Classic exam: 'Can an enum extend Object?' — yes, via Enum. 'Can it extend ArrayList?' — no.",
    },

    /* ===== Type wrappers & autoboxing ===== */
    {
      id: "wrappers",
      title: "Type wrappers — the eight primitive escorts",
      body: `
        <p>Java primitives are fast but are <i>not</i> objects. They cannot be stored in
        a <code>Collection</code>, passed where <code>Object</code> is expected, or
        compared with <code>.equals()</code>. Every primitive has a <b>wrapper class</b>
        for that purpose.</p>

        <table class="mini-table">
          <thead><tr><th>Primitive</th><th>Wrapper</th></tr></thead>
          <tbody>
            <tr><td><code>byte</code></td><td><code>Byte</code></td></tr>
            <tr><td><code>short</code></td><td><code>Short</code></td></tr>
            <tr><td><code>int</code></td><td><code>Integer</code></td></tr>
            <tr><td><code>long</code></td><td><code>Long</code></td></tr>
            <tr><td><code>float</code></td><td><code>Float</code></td></tr>
            <tr><td><code>double</code></td><td><code>Double</code></td></tr>
            <tr><td><code>char</code></td><td><code>Character</code></td></tr>
            <tr><td><code>boolean</code></td><td><code>Boolean</code></td></tr>
          </tbody>
        </table>

        <p>Note the two odd spellings: <b>Integer</b> (not Int) and <b>Character</b>
        (not Char). The rest are the primitive with a capital first letter.</p>

        <p>Wrappers are <b>immutable</b> — once built, the wrapped value never changes.
        They also inherit from <code>Number</code> (except <code>Boolean</code> and
        <code>Character</code>), giving <code>intValue()</code>,
        <code>doubleValue()</code>, etc.</p>
      `,
      why: "Spelling the wrapper names correctly is a free MCQ mark.",
    },

    {
      id: "autoboxing",
      title: "Autoboxing and auto-unboxing",
      body: `
        <p><b>Autoboxing</b> = compiler automatically converts a primitive to its
        wrapper when an object is expected.
        <b>Auto-unboxing</b> = the reverse, wrapper → primitive.</p>

<pre><code>Integer boxed = 50;          // autoboxing:    int → Integer
int raw       = boxed;       // auto-unboxing: Integer → int

Integer n = 100;
n++;                         // unbox → increment → rebox
</code></pre>

        <p><b>The three places boxing fires automatically:</b></p>
        <ol>
          <li>Assignment: <code>Integer x = 5;</code></li>
          <li>Method-argument passing: <code>list.add(5);</code> into <code>List&lt;Integer&gt;</code>.</li>
          <li>Return statement: method declares <code>Integer</code> but you
            <code>return 42;</code>.</li>
        </ol>

        <p>Autoboxing lets primitives live inside generics and collections, which
        otherwise refuse primitives (<code>List&lt;int&gt;</code> is illegal).</p>

        <p><b>Cost:</b> every box allocates. A tight loop that keeps boxing and
        unboxing is slower than using <code>int</code> directly.</p>
      `,
      why: "Exam loves 'what fires autoboxing' and 'where does it cost you'.",
    },

    {
      id: "integer-cache",
      title: "The Integer cache — why == is dangerous",
      body: `
        <p>To save allocation, the JVM pre-builds <code>Integer</code> objects for the
        range <b>−128 … 127</b>. Autoboxing in that range returns the cached instance.
        Outside, it <code>new</code>s a fresh one.</p>

<pre><code>Integer a = 100,  b = 100;     // both reuse cached object
System.out.println(a == b);    // true

Integer c = 1000, d = 1000;    // two new objects
System.out.println(c == d);    // false

System.out.println(c.equals(d)); // true — compares values
</code></pre>

        <p><b>Rule of thumb:</b> never use <code>==</code> on wrappers. Use
        <code>.equals()</code> or unbox to primitives first.</p>

        <p>Same cache exists for <code>Byte</code>, <code>Short</code>, <code>Long</code>
        (all −128..127), <code>Character</code> (0..127), and <code>Boolean</code>
        (both values).</p>
      `,
      why: "The single most common trick question on autoboxing.",
    },

    /* ===== Annotations ===== */
    {
      id: "annotations-what",
      title: "Annotations — metadata, not code",
      body: `
        <p>An <b>annotation</b> is metadata you attach to program elements (classes,
        methods, fields, parameters, locals, packages). It does not change what the
        code does at runtime by itself — it is a label for tools, compilers, and
        frameworks to read.</p>

        <p>Declared with <code>@interface</code> (note the <code>@</code>) — a special
        kind of interface that the compiler treats as an annotation type.</p>

<pre><code>@interface MyAnno {
    String   str()  default "hello";
    int      val()  default 0;
}

@MyAnno(str = "Example", val = 100)
public static void myMethod() { ... }</code></pre>

        <p>Annotation members look like methods but have no body and can declare a
        <code>default</code> value. Allowed member types: primitives,
        <code>String</code>, <code>Class</code>, <code>enum</code>, another annotation,
        or an array of any of those.</p>

        <p>Comments (<code>// …</code>) are stripped by the compiler. Annotations can
        survive compilation and even be read at runtime — see retention below.</p>
      `,
      why: "Every exam asks what makes an annotation different from a comment.",
    },

    {
      id: "retention",
      title: "Retention — where the annotation lives",
      body: `
        <p>Apply <code>@Retention(RetentionPolicy.X)</code> to a custom annotation to
        say <b>how long it survives</b>. Three policies:</p>

        <table class="mini-table">
          <thead><tr><th>Policy</th><th>Kept in .java?</th><th>Kept in .class?</th><th>Visible via reflection?</th></tr></thead>
          <tbody>
            <tr><td><code>SOURCE</code></td><td>yes</td><td>no</td><td>no</td></tr>
            <tr><td><code>CLASS</code> <i>(default)</i></td><td>yes</td><td>yes</td><td>no</td></tr>
            <tr><td><code>RUNTIME</code></td><td>yes</td><td>yes</td><td><b>yes</b></td></tr>
          </tbody>
        </table>

<pre><code>@Retention(RetentionPolicy.RUNTIME)
@interface MyAnno { String str(); int val(); }

// Read it back via reflection:
Method m = obj.getClass().getMethod("myMethod");
MyAnno a = m.getAnnotation(MyAnno.class);
System.out.println(a.str() + " " + a.val());
</code></pre>

        <p><b>Rules of thumb:</b></p>
        <ul>
          <li><code>SOURCE</code> for compiler-only checks (<code>@Override</code>).</li>
          <li><code>CLASS</code> if bytecode tools need it but you don't at runtime.</li>
          <li><code>RUNTIME</code> for anything read via reflection — Spring, JUnit,
            Jackson annotations are all <code>RUNTIME</code>.</li>
        </ul>
      `,
      why: "Retention is the #1 short-answer question on annotations.",
    },

    {
      id: "target",
      title: "@Target — where the annotation can be applied",
      body: `
        <p><code>@Target</code> restricts which program elements accept the annotation.
        Without it, the annotation can go on almost anything.</p>

        <table class="mini-table">
          <thead><tr><th>ElementType</th><th>Applies to</th></tr></thead>
          <tbody>
            <tr><td><code>TYPE</code></td><td>class, interface, enum, annotation</td></tr>
            <tr><td><code>FIELD</code></td><td>instance/static field (incl. enum constants)</td></tr>
            <tr><td><code>METHOD</code></td><td>method (not constructor)</td></tr>
            <tr><td><code>CONSTRUCTOR</code></td><td>constructor</td></tr>
            <tr><td><code>PARAMETER</code></td><td>method/constructor parameter</td></tr>
            <tr><td><code>LOCAL_VARIABLE</code></td><td>local var inside a method</td></tr>
            <tr><td><code>ANNOTATION_TYPE</code></td><td>another annotation (meta-annotation)</td></tr>
            <tr><td><code>PACKAGE</code></td><td>package declaration (<code>package-info.java</code>)</td></tr>
            <tr><td><code>TYPE_PARAMETER</code> (Java 8)</td><td>generic type parameter, e.g. <code>&lt;T&gt;</code></td></tr>
            <tr><td><code>TYPE_USE</code> (Java 8)</td><td>any use of a type, e.g. <code>List&lt;@NonNull String&gt;</code></td></tr>
          </tbody>
        </table>

<pre><code>@Target({ ElementType.FIELD, ElementType.METHOD })
@Retention(RetentionPolicy.RUNTIME)
@interface Tweakable { }</code></pre>
      `,
      why: "Multiple choice regularly lists ElementTypes and asks which are real.",
    },

    {
      id: "builtin-annotations",
      title: "Built-in annotations you must know",
      body: `
        <p>These come with Java and the compiler treats them specially.</p>

        <dl class="def-list">
          <dt><code>@Override</code></dt>
          <dd>Assertion that the method overrides a superclass/interface method.
            Compile error if it does not. Retention: <code>SOURCE</code>.</dd>

          <dt><code>@Deprecated</code></dt>
          <dd>Marks an element as discouraged. Compiler emits warning at use sites.
            Since Java 9: <code>since</code> and <code>forRemoval</code> members.
            Retention: <code>RUNTIME</code>.</dd>

          <dt><code>@SuppressWarnings("…")</code></dt>
          <dd>Tells the compiler to shut up about specific warning categories
            (<code>"unchecked"</code>, <code>"deprecation"</code>,
            <code>"rawtypes"</code>, <code>"serial"</code>). Retention:
            <code>SOURCE</code>.</dd>

          <dt><code>@FunctionalInterface</code></dt>
          <dd>Asserts that an interface has exactly one abstract method.
            Compile error otherwise. Not required to be usable as a lambda — just
            turns on the check. Retention: <code>RUNTIME</code>.</dd>

          <dt><code>@SafeVarargs</code></dt>
          <dd>Suppresses the "unchecked" warning on a varargs method whose vararg
            type involves generics. Legal only on methods that cannot be overridden:
            <code>static</code>, <code>final</code>, or <code>private</code> (also
            constructors). Retention: <code>RUNTIME</code>.</dd>

          <dt><code>@SuppressWarnings</code> and <code>@SafeVarargs</code> differ —
            pay attention.</dt>
          <dd><code>@SuppressWarnings</code> is general-purpose. <code>@SafeVarargs</code>
            is the <i>specific</i> suppressor for heap-pollution warnings on generic
            varargs methods.</dd>
        </dl>

        <p><b>Meta-annotations</b> (annotations for annotations):
        <code>@Retention</code>, <code>@Target</code>, <code>@Documented</code>,
        <code>@Inherited</code>, <code>@Repeatable</code>.</p>
      `,
      why: "A named-annotation identification question appears on almost every paper.",
    },

    {
      id: "annotation-shapes",
      title: "Three shapes of annotation",
      body: `
        <ol>
          <li><b>Marker annotation</b> — no members. Its presence is the signal.
            Example: <code>@Override</code>. Written as <code>@MyMarker</code>.</li>

          <li><b>Single-member annotation</b> — one member. If that member is named
            <code>value</code> you may omit the name:
<pre><code>@interface MySingle { int value(); }
@MySingle(100) void foo() { }
</code></pre>
          </li>

          <li><b>Full (normal) annotation</b> — multiple named members:
<pre><code>@MyAnno(str = "hi", val = 42)</code></pre>
          </li>
        </ol>

        <p><b>Repeatable annotations</b> (Java 8): apply the same annotation more than
        once to a single element. Declare the annotation <code>@Repeatable</code>
        and provide a container:</p>

<pre><code>@Repeatable(MyRepeatedAnnos.class)
@interface MyAnno { String str(); }

@interface MyRepeatedAnnos {
    MyAnno[] value();
}

@MyAnno(str = "first")
@MyAnno(str = "second")
class Target { }</code></pre>

        <p><b>Type annotations</b> (Java 8): with <code>@Target(ElementType.TYPE_USE)</code>
        you can annotate anywhere a type appears:
        <code>@NonNull String s</code>, <code>List&lt;@NonNull String&gt;</code>,
        <code>void foo() throws @Critical IOException</code>.</p>
      `,
      why: "Termtest favorite: 'Which of these is a marker / single-member / full annotation?'.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "int-vs-enum",
      title: "Pre-JDK 5 int constants vs enums",
      headers: ["Aspect", "<code>public static final int</code>", "<code>enum</code>"],
      rows: [
        ["Type safety",
          "None — any int slips in",
          "Full — only the listed constants compile"],
        ["Printing",
          "Prints the raw int",
          "Prints the constant name"],
        ["In switch",
          "Allowed",
          "Allowed — and the case uses the bare name"],
        ["Can carry data",
          "No — just an int",
          "Yes — fields, constructors, methods"],
        ["Can implement interfaces",
          "N/A",
          "Yes"],
        ["Namespace",
          "Global in the declaring class",
          "Qualified by the enum name"],
      ],
    },
    {
      id: "primitive-wrapper",
      title: "Primitives and their wrappers",
      headers: ["Primitive", "Wrapper", "Extends <code>Number</code>?", "Default cache range"],
      rows: [
        ["<code>byte</code>",    "<code>Byte</code>",      "Yes", "−128..127 (all)"],
        ["<code>short</code>",   "<code>Short</code>",     "Yes", "−128..127"],
        ["<code>int</code>",     "<code>Integer</code>",   "Yes", "−128..127"],
        ["<code>long</code>",    "<code>Long</code>",      "Yes", "−128..127"],
        ["<code>float</code>",   "<code>Float</code>",     "Yes", "none"],
        ["<code>double</code>",  "<code>Double</code>",    "Yes", "none"],
        ["<code>char</code>",    "<code>Character</code>", "No",  "0..127"],
        ["<code>boolean</code>", "<code>Boolean</code>",   "No",  "both values"],
      ],
    },
    {
      id: "retention-compare",
      title: "Retention policies side by side",
      headers: ["Policy", "In .java", "In .class", "Reflection", "Typical use"],
      rows: [
        ["<code>SOURCE</code>",
          "yes", "no", "no",
          "Compile-time checks (<code>@Override</code>, <code>@SuppressWarnings</code>)"],
        ["<code>CLASS</code> (default)",
          "yes", "yes", "no",
          "Bytecode-processing tools"],
        ["<code>RUNTIME</code>",
          "yes", "yes", "<b>yes</b>",
          "Spring / JUnit / Jackson / DI — read at runtime"],
      ],
    },
    {
      id: "annotation-shapes-table",
      title: "Marker vs single-member vs full",
      headers: ["Shape", "Members", "Usage", "Example"],
      rows: [
        ["Marker",        "0",        "<code>@MyMarker</code>",               "<code>@Override</code>, <code>@Deprecated</code>"],
        ["Single-member", "1 named <code>value</code>", "<code>@MySingle(42)</code>", "<code>@SuppressWarnings(\"unchecked\")</code>"],
        ["Full / normal", "≥ 1",      "<code>@MyAnno(a=…, b=…)</code>",        "<code>@RequestMapping(path=\"/x\", method=GET)</code>"],
      ],
    },
  ],

  /* ---------- 5. Edge cases ---------- */
  edgeCases: [
    {
      fact: "<code>==</code> on boxed <code>Integer</code> flips past 127.",
      explain: "<code>Integer a=127, b=127; a==b</code> is <b>true</b> (cache). <code>a=128, b=128; a==b</code> is <b>false</b>. Same for all <code>Number</code> wrappers.",
      link: "integer-cache",
    },
    {
      fact: "Unboxing <code>null</code> throws NPE, not a compile error.",
      explain: "<code>Integer x = null; int y = x;</code> compiles. At runtime it calls <code>x.intValue()</code> → NPE. Also fires inside <code>if (Boolean b)</code> when <code>b</code> is null.",
      link: "autoboxing",
    },
    {
      fact: "Enum constant can override its enum's method.",
      explain: "Each constant can supply its own method body in braces after its name — effectively each constant is an anonymous subclass. Great for per-constant behavior without a <code>switch</code>.",
      link: "enum-constructors",
    },
    {
      fact: "Enum constructor runs once per constant, at class-load.",
      explain: "You never call it. The JVM builds every constant when the enum class loads, then no more instances can ever exist.",
      link: "enum-constructors",
    },
    {
      fact: "Enums can implement interfaces but cannot extend classes.",
      explain: "Implicitly <code>extends Enum</code>, and Java forbids multiple inheritance. Interfaces are fine — there's no limit.",
      link: "enum-inheritance",
    },
    {
      fact: "<code>valueOf()</code> is case-sensitive and strict.",
      explain: "<code>Apple.valueOf(\"jonathan\")</code> → <code>IllegalArgumentException</code>. The spelling must match the declaration exactly. Use a <code>for (Apple a : values())</code> loop for case-insensitive lookup.",
      link: "enum-values-valueof",
    },
    {
      fact: "<code>values()</code> returns a <b>new array</b> each call.",
      explain: "Safe to mutate but wasteful in hot loops. Cache it once: <code>static final Apple[] ALL = Apple.values();</code>.",
      link: "enum-values-valueof",
    },
    {
      fact: "Default retention is <code>CLASS</code>, not <code>RUNTIME</code>.",
      explain: "Forget <code>@Retention(RUNTIME)</code> on a custom annotation and reflection finds nothing — your framework silently does nothing. Common headache.",
      link: "retention",
    },
    {
      fact: "Annotation with no <code>@Target</code> can go almost anywhere.",
      explain: "Absence of <code>@Target</code> means 'valid on any declaration except <code>TYPE_PARAMETER</code> and <code>TYPE_USE</code>'. Usually you want to restrict.",
      link: "target",
    },
    {
      fact: "<code>@Override</code> on an interface default-method implementation is legal.",
      explain: "Since Java 6, <code>@Override</code> also covers interface-method implementations. Before Java 5 it only covered class overrides.",
      link: "builtin-annotations",
    },
    {
      fact: "Annotation members can default to annotations or arrays.",
      explain: "<code>String[] tags() default {}</code> is valid. You pass <code>tags = {\"a\",\"b\"}</code>. One-element arrays may drop the braces: <code>tags = \"a\"</code>.",
      link: "annotation-shapes",
    },
    {
      fact: "Repeatable annotations read back in two ways.",
      explain: "<code>getAnnotation(MyAnno.class)</code> returns <b>null</b> when repeated (the container holds them). Use <code>getAnnotationsByType(MyAnno.class)</code> for the unwrapped array.",
      link: "annotation-shapes",
    },
  ],

  /* ---------- 6. Common mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<code>if (ap == Apple.RedDel) ...</code> — writing <code>case Apple.RedDel:</code> inside <code>switch</code>.",
      correct: "Inside <code>switch (ap)</code>, write the bare constant: <code>case RedDel:</code>.",
      why: "The switch already knows the enum type. Qualifying the case label is a compile error.",
    },
    {
      wrong: "<code>Apple a = new Apple();</code>",
      correct: "<code>Apple a = Apple.Jonathan;</code>",
      why: "You never <code>new</code> an enum. Constants are constructed once by the JVM at class-load; the constructor is implicitly private.",
    },
    {
      wrong: "<code>enum Apple extends Fruit { ... }</code>",
      correct: "<code>enum Apple implements Fruit { ... }</code> — and make <code>Fruit</code> an interface.",
      why: "Enums already extend <code>java.lang.Enum</code>, so extending another class is impossible. Interfaces are unlimited.",
    },
    {
      wrong: "<code>if (wrapperA == wrapperB) ...</code>",
      correct: "<code>if (wrapperA.equals(wrapperB))</code> — or unbox first: <code>a.intValue() == b.intValue()</code>.",
      why: "<code>==</code> on wrappers compares references. Works inside the Integer cache (−128..127), silently breaks outside.",
    },
    {
      wrong: "<code>Integer i = null; int x = i + 1;</code>",
      correct: "Null-check first, or use a primitive default: <code>int x = (i == null ? 0 : i) + 1;</code>.",
      why: "Unboxing calls <code>i.intValue()</code> on null → NPE. Compiles without warning.",
    },
    {
      wrong: "Using <code>Integer</code> as a counter in a hot loop.",
      correct: "Use <code>int</code>.",
      why: "Every <code>++</code> on <code>Integer</code> unboxes, increments, reboxes — allocates a new object each iteration. Primitives are orders of magnitude faster.",
    },
    {
      wrong: "Defining a custom annotation and expecting Spring/JUnit to see it — but forgetting <code>@Retention(RetentionPolicy.RUNTIME)</code>.",
      correct: "Always add <code>@Retention(RetentionPolicy.RUNTIME)</code> when the annotation must be read via reflection.",
      why: "Default retention is <code>CLASS</code> — stored in the .class file but invisible to reflection.",
    },
    {
      wrong: "Writing <code>@Override</code> on a method that does not override anything — e.g. a typo in the name.",
      correct: "Either fix the name to match the superclass method, or remove <code>@Override</code>.",
      why: "That's exactly what <code>@Override</code> is for — the compiler flags the typo as a compile error instead of letting you create a silent new method.",
    },
    {
      wrong: "Declaring an annotation member as <code>List&lt;String&gt; tags()</code>.",
      correct: "Use an array: <code>String[] tags()</code>.",
      why: "Annotation member types are restricted: primitives, <code>String</code>, <code>Class</code>, enum, annotation, or array of these. Collections are not allowed.",
    },
    {
      wrong: "<code>enum Size { SMALL, MEDIUM, LARGE int volume; Size(int v){...} }</code>",
      correct: "Separate the constant list from the body with a <b>semicolon</b>: <code>SMALL(1), MEDIUM(2), LARGE(3); int volume; Size(int v){...}</code>",
      why: "A semicolon after the last constant is mandatory whenever the enum has fields, methods, or constructors. Syntax error otherwise.",
    },
    {
      wrong: "Comparing enum constants with <code>.equals()</code> 'to be safe'.",
      correct: "<code>a == b</code> is fine and preferred for enums.",
      why: "Enum constants are guaranteed unique — one instance per constant. Reference equality is identity equality. <code>==</code> also null-safe: <code>null == Apple.RedDel</code> is <code>false</code> without NPE.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Keyword for a list of named constants of a new type",
      back:  "<code>enum</code> — e.g. <code>enum Color { RED, GREEN, BLUE }</code>" },
    { front: "Enum method that returns all constants as an array",
      back:  "<code>values()</code> — compiler-synthesized, not inherited from <code>Enum</code>." },
    { front: "Enum method that maps a String to its constant",
      back:  "<code>valueOf(String)</code> — case-sensitive; throws <code>IllegalArgumentException</code> if no match." },
    { front: "Enum method returning zero-based declaration position",
      back:  "<code>ordinal()</code>" },
    { front: "Superclass that every enum implicitly extends",
      back:  "<code>java.lang.Enum</code> — which is why an enum cannot extend any other class." },
    { front: "Can an enum implement interfaces?",
      back:  "Yes — as many as you want. It just cannot <code>extend</code> a class." },
    { front: "Default access of an enum constructor",
      back:  "Private (implicitly). May be written <code>private</code> explicitly. Never <code>public</code> or <code>protected</code>." },
    { front: "Wrapper for <code>int</code>",
      back:  "<code>Integer</code>" },
    { front: "Wrapper for <code>char</code>",
      back:  "<code>Character</code>" },
    { front: "Two wrapper classes that do NOT extend <code>Number</code>",
      back:  "<code>Boolean</code> and <code>Character</code>." },
    { front: "Autoboxing definition",
      back:  "Compiler auto-converts a primitive to its matching wrapper when an object is expected (assignment, arg, return)." },
    { front: "Integer cache range",
      back:  "<code>-128 … 127</code> — boxing in that range reuses cached <code>Integer</code> instances; <code>==</code> accidentally works there but fails outside." },
    { front: "Result of unboxing <code>null</code>",
      back:  "<code>NullPointerException</code> at runtime — compiles silently." },
    { front: "Annotation keyword",
      back:  "<code>@interface</code>" },
    { front: "Default retention policy of an annotation",
      back:  "<code>CLASS</code> — stored in .class but invisible to reflection." },
    { front: "Retention policy required to read an annotation with reflection",
      back:  "<code>RUNTIME</code> — via <code>@Retention(RetentionPolicy.RUNTIME)</code>." },
    { front: "Meta-annotation that restricts where an annotation may be applied",
      back:  "<code>@Target</code>, with <code>ElementType</code> values like <code>METHOD</code>, <code>FIELD</code>, <code>TYPE</code>." },
    { front: "Marker annotation",
      back:  "An annotation with zero members — its presence is the signal. e.g. <code>@Override</code>." },
    { front: "Single-member annotation",
      back:  "An annotation with exactly one member named <code>value</code>. The name can be omitted at the call site: <code>@MyAnno(42)</code>." },
    { front: "What <code>@Override</code> does",
      back:  "Compile-time assertion that the method overrides a superclass/interface method. Compile error if it does not." },
    { front: "What <code>@FunctionalInterface</code> does",
      back:  "Compile-time assertion that the interface has exactly one abstract method. Required for nothing — the interface is still usable as a lambda without it." },
    { front: "Allowed types of annotation members",
      back:  "Primitives, <code>String</code>, <code>Class</code>, <code>enum</code>, another annotation, or arrays of those." },
    { front: "How to make an annotation repeatable",
      back:  "Declare <code>@Repeatable(Container.class)</code>; provide a container annotation whose <code>value()</code> is an array of the original type." },
  ],

  /* ---------- 8. Exam questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Given <code>enum Rank { ONE, TWO, THREE }</code>, what does <code>Rank.TWO.ordinal()</code> return?",
        options: ["0", "1", "2", "\"TWO\""],
        answer: 1,
        why: "Ordinals are zero-based by declaration order. <code>ONE</code>=0, <code>TWO</code>=1.",
      },
      {
        q: "Which is true about enum constructors?",
        options: [
          "They are implicitly <code>public</code>.",
          "They run once per call to <code>valueOf()</code>.",
          "They are implicitly <code>private</code> and run once per constant at class-load.",
          "They cannot take arguments.",
        ],
        answer: 2,
        why: "Enums forbid external construction; the constructor fires at class-load to build each constant.",
      },
      {
        q: "An enum with constants that carry data <b>must</b>:",
        options: [
          "Declare every constant on its own line.",
          "End the constant list with a semicolon.",
          "Override <code>toString()</code>.",
          "Declare <code>implements Cloneable</code>.",
        ],
        answer: 1,
        why: "The semicolon separates constants from the rest of the body (fields/methods/constructors). Required whenever anything follows.",
      },
      {
        q: "Given <code>Integer a = 200, b = 200;</code>, what is <code>a == b</code>?",
        options: ["true", "false", "Compile error", "NullPointerException"],
        answer: 1,
        why: "200 is outside the Integer cache (−128..127). Two distinct <code>Integer</code> objects → <code>==</code> compares references → <code>false</code>.",
      },
      {
        q: "Which of the following is <b>not</b> a Java wrapper class?",
        options: ["<code>Integer</code>", "<code>Float</code>", "<code>Char</code>", "<code>Boolean</code>"],
        answer: 2,
        why: "The wrapper for <code>char</code> is <code>Character</code>, not <code>Char</code>.",
      },
      {
        q: "Autoboxing fires in which of these?<br>1. <code>Integer i = 5;</code><br>2. <code>list.add(5)</code> where <code>list</code> is <code>List&lt;Integer&gt;</code><br>3. A method declared to return <code>Integer</code> uses <code>return 7;</code>",
        options: ["Only 1", "Only 1 and 2", "Only 2 and 3", "All three"],
        answer: 3,
        why: "Autoboxing fires in assignments, method arguments, and return statements.",
      },
      {
        q: "What does <code>@Retention(RetentionPolicy.SOURCE)</code> mean?",
        options: [
          "The annotation is kept at runtime and visible to reflection.",
          "The annotation is stored in the .class file but not readable by reflection.",
          "The annotation is discarded after compilation and not present in the .class file.",
          "The annotation is visible only to IDEs, never to javac.",
        ],
        answer: 2,
        why: "<code>SOURCE</code> retention is for compiler-only checks like <code>@Override</code>.",
      },
      {
        q: "Which is a marker annotation?",
        options: [
          "<code>@SuppressWarnings(\"unchecked\")</code>",
          "<code>@Retention(RetentionPolicy.RUNTIME)</code>",
          "<code>@Override</code>",
          "<code>@Target({FIELD, METHOD})</code>",
        ],
        answer: 2,
        why: "Marker = zero members. Only <code>@Override</code> fits.",
      },
      {
        q: "Which member type is <b>not</b> allowed in an annotation?",
        options: ["<code>int</code>", "<code>String</code>", "<code>List&lt;String&gt;</code>", "<code>Class&lt;?&gt;</code>"],
        answer: 2,
        why: "Allowed: primitives, <code>String</code>, <code>Class</code>, enum, annotation, or array of these. Collections are not allowed.",
      },
      {
        q: "What prints?<pre><code>Integer i = null;\nSystem.out.println(i + 1);</code></pre>",
        options: ["<code>null1</code>", "<code>1</code>", "Compile error", "Runtime NullPointerException"],
        answer: 3,
        why: "<code>+</code> with <code>Integer</code> and <code>int</code> triggers unboxing of <code>null</code> → NPE.",
      },
      {
        q: "Which statement about enums is <b>false</b>?",
        options: [
          "An enum can have static methods.",
          "An enum can be declared inside another class.",
          "An enum can extend another class.",
          "An enum can implement an interface.",
        ],
        answer: 2,
        why: "Enums implicitly extend <code>java.lang.Enum</code>; no other extension allowed.",
      },
      {
        q: "Purpose of <code>@FunctionalInterface</code>:",
        options: [
          "Makes the interface usable with lambdas.",
          "Compile-time check that the interface has exactly one abstract method.",
          "Marks a class as a functional interface.",
          "Tells the JVM to JIT-compile lambdas faster.",
        ],
        answer: 1,
        why: "It's a compile-time assertion only. An interface with one abstract method is already usable with a lambda — the annotation just locks that property in.",
      },
    ],
    short: [
      {
        q: "Explain the difference between <code>ordinal()</code> and <code>name()</code> on an enum.",
        model: "<code>ordinal()</code> returns the zero-based position of the constant in the order it was declared — an <code>int</code>. <code>name()</code> returns the exact declared identifier as a <code>String</code>. <code>name()</code> is also what <code>toString()</code> returns by default.",
      },
      {
        q: "Why is <code>==</code> unsafe for comparing <code>Integer</code> references, and when does it still happen to work?",
        model: "<code>==</code> compares object references. The JVM caches <code>Integer</code> objects for −128..127, so two boxed ints in that range may be the same reference and <code>==</code> returns <code>true</code>. Outside the cache, each autobox creates a new object, so <code>==</code> returns <code>false</code> even when the values are equal. Always use <code>.equals()</code> or unbox.",
      },
      {
        q: "Give the three places where autoboxing fires automatically.",
        model: "(1) Assignment where the target is a wrapper and the source is a primitive. (2) Method-argument passing where the parameter is a wrapper and the argument is a primitive — commonly when adding primitives to a generic collection. (3) Returning a primitive from a method whose return type is the wrapper.",
      },
      {
        q: "What is the difference between <code>@Override</code> and <code>@FunctionalInterface</code>?",
        model: "Both are compile-time assertions. <code>@Override</code> asserts the annotated method overrides a method from a supertype (error if it doesn't). <code>@FunctionalInterface</code> asserts that the annotated interface has exactly one abstract method (error if it has zero or more than one). Neither has runtime behavior.",
      },
      {
        q: "You added a custom annotation and your framework can't see it. What's the most likely cause?",
        model: "Missing <code>@Retention(RetentionPolicy.RUNTIME)</code>. Default retention is <code>CLASS</code>: the annotation is in the .class file but not exposed through reflection, so <code>getAnnotation()</code> returns <code>null</code>.",
      },
      {
        q: "Describe the three shapes of annotation (marker, single-member, full) and give an example of each.",
        model: "Marker — no members; its presence is the signal (<code>@Override</code>). Single-member — exactly one member named <code>value</code>; you may omit the name at the call site (<code>@SuppressWarnings(\"unchecked\")</code>). Full — two or more named members; every member named (<code>@RequestMapping(path=\"/x\", method=GET)</code>).",
      },
      {
        q: "Why must enum constructors be private (implicitly)?",
        model: "Because every enum constant must be one of a fixed, finite set of instances created at class-load. Allowing public construction would let callers create additional instances, breaking identity-based equality and the ordinal contract.",
      },
    ],
    past: [
      {
        source: "Schildt Ch.12 — check slide set",
        q: "What is the output of the following?<pre><code>enum Apple { Jonathan, GoldenDel, RedDel }\nfor (Apple a : Apple.values())\n    System.out.println(a + \" \" + a.ordinal());</code></pre>",
        hint: "<code>values()</code> returns the constants in declared order; <code>ordinal()</code> is zero-based. Expect <code>Jonathan 0</code>, <code>GoldenDel 1</code>, <code>RedDel 2</code>.",
      },
      {
        source: "Schildt Ch.12 — check slide set",
        q: "Write an enum <code>Apple</code> whose constants each have a <code>price</code> (int). Add a <code>getPrice()</code> method and a <code>main</code> that prints each constant's price.",
        hint: "Declare <code>enum Apple { Jonathan(10), GoldenDel(9), RedDel(12); private final int price; Apple(int p){price=p;} int getPrice(){return price;} }</code>. Iterate with <code>for (Apple a : Apple.values())</code>.",
      },
      {
        source: "Schildt Ch.12 — check slide set",
        q: "Show how autoboxing allows a primitive <code>int</code> to be stored in an <code>Integer</code> and later retrieved and used in arithmetic.",
        hint: "<code>Integer iOb = 100; int i = iOb; ++iOb;</code> — the assignment into <code>Integer</code> boxes, the assignment into <code>int</code> unboxes, and <code>++iOb</code> unboxes, increments, and re-boxes.",
      },
      {
        source: "Schildt Ch.12 — check slide set",
        q: "Define an annotation <code>MyAnno</code> with members <code>str()</code> and <code>val()</code>, retained at runtime, and show how to read it back from a method using reflection.",
        hint: "<code>@Retention(RetentionPolicy.RUNTIME) @interface MyAnno { String str(); int val(); }</code>. Apply to a method, then <code>Method m = obj.getClass().getMethod(\"myMeth\"); MyAnno a = m.getAnnotation(MyAnno.class); a.str(); a.val();</code>",
      },
    ],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Enum rules",
      items: [
        "Declared with <code>enum</code>; each name is <code>public static final</code> and unique.",
        "Never <code>new</code> an enum — constants are built at class-load.",
        "Constructor implicitly <code>private</code>.",
        "Semicolon after last constant is required when body has fields/methods.",
        "Extends <code>java.lang.Enum</code> (can't extend anything else); can implement interfaces.",
        "<code>values()</code>, <code>valueOf(String)</code> synthesized; <code>ordinal()</code>, <code>name()</code>, <code>compareTo()</code> inherited.",
        "<code>case RedDel:</code> inside <code>switch</code> — bare name, no qualifier.",
      ],
    },
    {
      title: "Autoboxing rules",
      items: [
        "Wrappers: <code>Byte Short Integer Long Float Double Character Boolean</code>.",
        "Autobox fires on assignment, method argument, and return.",
        "Unboxing <code>null</code> → NPE at runtime.",
        "Never <code>==</code> on wrappers; use <code>.equals()</code> or unbox.",
        "Integer cache: −128..127 (also Short, Long, Byte); Character: 0..127.",
        "Boxed math in hot loops is slow — use primitives.",
      ],
    },
    {
      title: "Annotation rules",
      items: [
        "Declared with <code>@interface</code>.",
        "Member types: primitive, <code>String</code>, <code>Class</code>, enum, annotation, or array thereof.",
        "Retention: <code>SOURCE</code> / <code>CLASS</code> (default) / <code>RUNTIME</code>.",
        "<code>@Target</code> restricts placement (METHOD, FIELD, TYPE, PARAMETER…).",
        "Marker = 0 members. Single-member = one member named <code>value</code>. Full = ≥1 named.",
        "Reflection needs <code>RUNTIME</code> retention — forget this and the framework sees nothing.",
        "Meta-annotations: <code>@Retention @Target @Documented @Inherited @Repeatable</code>.",
      ],
    },
    {
      title: "Built-in annotations",
      items: [
        "<code>@Override</code> — override-check (SOURCE).",
        "<code>@Deprecated</code> — warn at use sites; <code>since</code>, <code>forRemoval</code> since 9.",
        "<code>@SuppressWarnings(\"unchecked\"|\"rawtypes\"|\"deprecation\"|…)</code>.",
        "<code>@FunctionalInterface</code> — exactly-one-abstract-method check.",
        "<code>@SafeVarargs</code> — suppress heap-pollution warning on generic varargs (static/final/private only).",
      ],
    },
  ],
};
