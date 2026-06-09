window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[15] = {
  n: 15,
  title: "Threads, Sync & Enums",
  subtitle: "Lab 15 · pairs with Chapter 11",
  pairsWith: 11,
  topicSummary: "<p>Lab 15 packs three independent topics: <strong>Threads</strong> (Runnable vs <code>extends Thread</code>, anonymous Thread, <code>start()</code> vs <code>run()</code>, <code>join()</code>, <code>InterruptedException</code>); <strong>Synchronization</strong> (synchronized methods/blocks, race conditions); <strong>Enums</strong> (constants with constructors, <code>values()</code>, <code>ordinal()</code>, switch).</p>",

  files: [
    {
      id: "file-Lab15",
      filename: "Lab15.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab15/Lab15.java",
      language: "java",
      source: `package Lab15;
class A { class B{} }
class C extends A.B { C(A a){ a.super();}}
public class Lab15 {
    static void m() {
        try { IO.println("Try"); System.exit(0);
        return;
    }
        finally {IO.println("Finally");}
    }
    public static void main(String[] args) {
        // m();
        A.B b = new A().new B();
        A a = new A();
        C c = new C(a);
    }
}`,
      whatItDoes: "Subclassing an inner class via <code>a.super()</code> in the subclass constructor; <code>System.exit(0)</code> bypasses finally.",
      whyItMatters: "Qualified super invocation is the only way to chain to an inner-class superclass from outside. <code>System.exit</code> is the one finally-bypass.",
      walkthrough: "<p><code>class C extends A.B</code> needs an <code>A</code> instance to construct because B is non-static inner. <code>C(A a) { a.super(); }</code> chains to <code>A.B</code>'s constructor through <code>a</code>. If <code>m()</code> were called: prints 'Try', then <code>System.exit(0)</code> kills JVM; 'Finally' would NOT print.</p>",
      expectedOutput: "(no output — main only constructs objects)"
    },
    {
      id: "file-Lab15-part2",
      filename: "Lab15_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab15/Lab15_part2.java",
      language: "java",
      source: `package Lab15;
class A implements Runnable { public void run() {
    IO.println("ChildThrd");
    Thread t = Thread.currentThread();
    IO.println(t);
    IO.println(t.threadId());
    IO.println(t.getName());
    IO.println(t.getPriority());
    IO.println("ChildThrd Ended");
}}
class B extends Thread {
    public void run() {
    IO.println("ChildThrdExt");
    Thread t = Thread.currentThread();
    IO.println(t);
    IO.println(t.threadId());
    IO.println(t.getName());
    IO.println(t.getPriority());
    IO.println("ChildThrdExt Ended");
}
}
public class Lab15_part2 {
    public static void main(String[] args) throws InterruptedException {
        Thread t = Thread.currentThread();
        IO.println(t);
        IO.println(t.threadId());
        IO.println(t.getName());
        IO.println(t.getPriority());
        Thread ct = new Thread() {
            public void run() {
            IO.println("ChildThrdAnno");
            Thread t = Thread.currentThread();
            IO.println(t);
            IO.println(t.threadId());
            IO.println(t.getName());
            IO.println(t.getPriority());
            IO.println("ChildThrdAnno Ended");
        }
        }; ct.start();
        ct.join();
        IO.println("MainThrd Ended");
    }
}`,
      whatItDoes: "Three thread-creation patterns: implement Runnable, extend Thread, anonymous Thread. <code>start()</code> spawns; <code>join()</code> waits.",
      whyItMatters: "Calling <code>run()</code> directly is a classic exam trap (executes synchronously in same thread; no concurrency).",
      walkthrough: "<p>Anonymous <code>Thread</code> overrides <code>run()</code>. Main starts it, then <code>join()</code> blocks until child completes. Output order interleaves: main prints info first, then child prints inside run, then 'MainThrd Ended' after join.</p>",
      expectedOutput: "(non-deterministic interleaving; main info first, child info, then 'MainThrd Ended')"
    },
    {
      id: "file-Lab15-part3",
      filename: "Lab15_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab15/Lab15_part3.java",
      language: "java",
      source: `package Lab15;
class Counter {
    int count = 0;
    public synchronized void increment() {
        count++;
    }
}
class CounterThread extends Thread {
    Counter counter;
    public CounterThread(Counter counter) {
        this.counter = counter;
    }
    public void run() {
        for(int i = 0; i < 1000; i++) {
            counter.increment();
        }
    }
    static CounterThread createAndRunCounterThread(Counter c) {
        CounterThread ct = new CounterThread(c); ct.start();
        return ct;
    }
}
public class Lab15_part3 {
    public static void main(String[] args) throws InterruptedException {
        Counter demo = new Counter();
        CounterThread t1 = CounterThread.createAndRunCounterThread(demo);
        CounterThread t2 = CounterThread.createAndRunCounterThread(demo);
        t1.join();   t2.join();
        IO.println("Final count: " + demo.count);
    }
}`,
      whatItDoes: "Race-condition demo: two threads each increment the shared counter 1000 times. <code>synchronized increment()</code> serializes access — final count is 2000. Without sync, count is unpredictable (typically &lt; 2000).",
      whyItMatters: "<code>count++</code> is read-modify-write — three steps. Two threads reading the same value before either writes loses an update.",
      walkthrough: "<p><code>synchronized</code> instance method locks <code>this</code>. Only one thread inside <code>increment()</code> at a time → atomic. <code>join()</code> ensures all increments complete before reading <code>count</code>.</p>",
      expectedOutput: "Final count: 2000"
    },
    {
      id: "file-Lab15-part4",
      filename: "Lab15_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab15/Lab15_part4.java",
      language: "java",
      source: `package Lab15;
enum A { B(4), C(2), D(5), E(9);
    int i;
    A(int j){IO.println("enumA"); i = j;}
    int m(int j) {return i*j;}
}
public class Lab15_part4 {
    public static void main(String[] args) {
        A a = A.B;
        IO.println(a);
        for(A a2 : A.values()) IO.println(a2+":"+a2.ordinal()+":"+a2.i+":"+a2.m(5));
    }
}`,
      whatItDoes: "Enum with constructor, instance field, and instance method. Constants are instantiated once at class load, each calling the constructor.",
      whyItMatters: "Enum constructor is implicitly private; <code>values()</code> returns all constants in declaration order; <code>ordinal()</code> returns the index.",
      walkthrough: "<p>On class load: B(4), C(2), D(5), E(9) all call the constructor — prints 'enumA' four times. Main prints <code>A.B</code> via default <code>toString</code> = 'B'. Loop iterates <code>values()</code> printing name:ordinal:i:m(5).</p>",
      expectedOutput: "enumA\nenumA\nenumA\nenumA\nB\nB:0:4:20\nC:1:2:10\nD:2:5:25\nE:3:9:45"
    }
  ],

  edgeCases: [
    { fact: "<code>start()</code> spawns a new thread; <code>run()</code> runs synchronously.", explain: "<p>Calling <code>thread.run()</code> doesn't create a new thread — it just calls the method in the current thread. Use <code>start()</code>.</p>", link: "file-Lab15-part2" },
    { fact: "Cannot <code>start()</code> twice — IllegalThreadStateException.", explain: "<p>Once a thread reaches TERMINATED, it can't restart. Build a new Thread.</p>", link: "file-Lab15-part2" },
    { fact: "<code>sleep</code> and <code>join</code> throw checked <code>InterruptedException</code>.", explain: "<p>Must declare <code>throws</code> or wrap in try/catch.</p>", link: "file-Lab15-part2" },
    { fact: "Qualified super: <code>a.super()</code> for inner-class subclass.", explain: "<p>Only valid syntax to chain into a non-static inner-class superclass.</p>", link: "file-Lab15" },
    { fact: "<code>System.exit(0)</code> bypasses finally.", explain: "<p>JVM kill — only construct that skips finally.</p>", link: "file-Lab15" },
    { fact: "<code>synchronized</code> method locks <code>this</code> (instance) or Class (static).", explain: "<p>Different lock objects = different protections. Locking the wrong object defeats sync.</p>", link: "file-Lab15-part3" },
    { fact: "Race conditions appear without sync; <code>count++</code> is not atomic.", explain: "<p>Read-modify-write triplet; two threads can lose updates.</p>", link: "file-Lab15-part3" },
    { fact: "<code>join()</code> waits for the called thread to finish.", explain: "<p>Without it, main may read shared state before child completes.</p>", link: "file-Lab15-part3" },
    { fact: "Enum constants are <code>public static final</code> singletons.", explain: "<p>Created once at class load. <code>==</code> is idiomatic comparison.</p>", link: "file-Lab15-part4" },
    { fact: "Enum constructor is implicitly <code>private</code>.", explain: "<p>Cannot make it public/protected. <code>new MyEnum()</code> from outside is forbidden.</p>", link: "file-Lab15-part4" },
    { fact: "<code>values()</code> returns array in declaration order; <code>ordinal()</code> gives index.", explain: "<p>Don't persist <code>ordinal()</code> — reordering breaks data.</p>", link: "file-Lab15-part4" },
    { fact: "Switch on enum uses unqualified constant names.", explain: "<p><code>case RED:</code>, not <code>case Color.RED:</code>.</p>", link: "file-Lab15-part4" },
    { fact: "Reentrant locks: same thread can re-enter same lock.", explain: "<p>Synchronized method calling another synchronized method on same instance doesn't deadlock itself.</p>", link: "file-Lab15-part3" }
  ],

  commonMistakes: [
    { wrong: "<code>t.run()</code> instead of <code>t.start()</code>", correct: "<code>t.start()</code>", why: "<p><code>run</code> is just a method call — no concurrency.</p>" },
    { wrong: "Calling <code>start()</code> on a finished thread", correct: "Build a new Thread", why: "<p>Threads are single-use.</p>" },
    { wrong: "Forgetting <code>throws InterruptedException</code> for sleep/join", correct: "Declare or try-catch", why: "<p>Checked exception.</p>" },
    { wrong: "Synchronized block locking a freshly-created object", correct: "Lock the shared instance", why: "<p>If each thread creates its own lock target, no actual mutual exclusion.</p>" },
    { wrong: "Reading shared state without <code>join()</code>", correct: "<code>t.join()</code> before access", why: "<p>Without join, you may see partial/stale values.</p>" },
    { wrong: "<code>color.equals(Color.RED)</code> for enum compare", correct: "<code>color == Color.RED</code>", why: "<p>Enums are singletons; <code>==</code> is idiomatic.</p>" },
    { wrong: "Persisting <code>ordinal()</code> as data key", correct: "Persist <code>name()</code> and use <code>valueOf</code>", why: "<p>Reordering enum constants invalidates ordinal-based data.</p>" },
    { wrong: "<code>new MyEnum()</code>", correct: "<code>MyEnum.CONSTANT</code>", why: "<p>Enum constructor is private.</p>" },
    { wrong: "Assuming deterministic thread ordering", correct: "Use join/sync for coordination", why: "<p>Scheduler is OS-dependent; ordering is not guaranteed.</p>" }
  ]
};
