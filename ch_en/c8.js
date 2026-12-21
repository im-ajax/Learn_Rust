/* Part 8: Advanced Rust */
CH.push({
 id: 'advtraits', p: 8, t: 'Advanced traits', en: 'Advanced traits', lv: 3, min: 30,
 kid: '<p>Two students with the same name, both called "Rahul"! Call the name and both turn round. So you have to say "Rahul from <b>class 7</b>". In Rust too, when two traits have a method with the same name, you call it by its full address. This chapter is full of tricks that big library authors use every day.</p>',
 goals: ['Associated types vs generic parameters', 'Default type parameters and operators (Add&lt;Rhs=Self&gt;)', 'Fully qualified syntax: <code>&lt;T as Trait&gt;::f()</code>', 'Supertraits', 'The newtype pattern (getting round the orphan rule, type safety)', 'Extension traits, sealed traits, marker traits'],
 b: [
  {code: 'advtraits1.rs', t: 'Associated types, default type params, methods with the same name'},
  {code: 'advtraits2.rs', t: 'Newtypes, extension traits, sealed traits, generic associated consts'},
  {table: [['Technique', 'Problem', 'Solution'], ['Associated type', 'Writing an Iterator\'s Item every time?', '<code>type Item;</code>: once per impl'], ['Default type param', 'Add is almost always Self + Self', '<code>trait Add&lt;Rhs = Self&gt;</code>'], ['Fully qualified', 'The same method/function in several traits', '<code>&lt;Dog as Animal&gt;::name()</code>'], ['Newtype', 'A foreign trait on a foreign type; or mixing up units', '<code>struct Meters(f64);</code>'], ['Extension trait', 'New methods on std types', 'Your own trait + <code>impl … for str</code>'], ['Sealed trait', 'Nobody outside should be able to implement it', 'A supertrait in a private module']]},
  {deep: '<p>A newtype costs nothing (with <code>#[repr(transparent)]</code> even the layout is guaranteed identical). A famous example: NASA\'s Mars Climate Orbiter was lost because pound-seconds and newton-seconds got mixed up. If <code>struct Newtons(f64)</code> and <code>struct PoundForce(f64)</code> had been separate types, the compiler would have caught it.</p><p><b>Marker traits</b>: traits without methods that only declare a property: <code>Copy</code>, <code>Send</code>, <code>Sync</code>, <code>Sized</code>, <code>Unpin</code>. <b>GATs</b> (generic associated types, 1.65+): <code>type Item&lt;\'a&gt; where Self: \'a;</code> make designs like a "lending iterator" possible. <b>Trait upcasting</b> (1.86+): converting directly from <code>&amp;dyn Sub</code> to <code>&amp;dyn Super</code>.</p>'}
 ],
 prac: {q: '<p>(1) Make <code>struct Kilometers(f64)</code> and <code>struct Miles(f64)</code> newtypes, with <code>From</code> conversions between them, and <code>Add</code> only within the same type. (2) Write an extension trait <code>Vowels</code> for <code>&amp;str</code> whose <code>count_vowels()</code> counts the vowels.</p>', sol: 'advtraits_prac.rs'},
 quiz: [
  {q: 'Dog has its own name() and also Animal::name(). To call the trait\'s one?', o: ['Dog::name()', '<Dog as Animal>::name()', 'Animal.name()', 'super::name()'], a: 1, e: 'Fully qualified syntax.'},
  {q: 'The run-time cost of a newtype?', o: ['One pointer', 'Zero', 'A heap allocation', 'A vtable'], a: 1, e: 'It disappears at compile time.'},
  {q: 'trait Add<Rhs = Self>: what is Rhs = Self?', o: ['Required', 'A default type parameter', 'A lifetime', 'A const'], a: 1, e: 'Self if you don\'t give one.'}
 ]
});

CH.push({
 id: 'advtypes', p: 8, t: 'Advanced types and const', en: 'Advanced types, const', lv: 3, min: 25,
 kid: '<p>Some functions never come back, like "keep going round forever" or "shut the program down". In Rust their return type has a funny name: <code>!</code>, meaning "never". And some calculations are so certain that they can be done before the program even runs, at compile time: <code>const fn</code>!</p>',
 goals: ['Type aliases', 'The never type <code>!</code>', 'DSTs: <code>str</code>, <code>[T]</code>, <code>dyn Trait</code> and <code>?Sized</code>', 'const, static, const fn, const blocks', 'Function pointers vs closures', 'The typestate pattern'],
 b: [
  {code: 'advtypes1.rs', t: 'Aliases, !, ?Sized, const fn'},
  {code: 'advtypes2.rs', t: 'Typestate: calling a method in the wrong state doesn\'t even compile'},
  {cmp: [['<code>const</code>', 'A compile-time value; it is pasted in (inlined) wherever it is used, with no fixed address. <code>const MAX: u32 = 100;</code>'], ['<code>static</code>', 'A single copy in the program, at a fixed address, alive the whole time. Reading/writing a <code>static mut</code> is unsafe (and in the 2024 edition taking a reference to one is an error); use an Atomic, Mutex or OnceLock instead.']]},
  {deep: '<p><b>DSTs</b> (dynamically sized types): <code>str</code>, <code>[T]</code>, <code>dyn Trait</code>. Their size isn\'t known at compile time, so they always sit behind some pointer (<code>&amp;str</code>, <code>Box&lt;[T]&gt;</code>), and that pointer is "fat" (it carries a length or a vtable). Generic parameters have a silent <code>T: Sized</code> bound; write <code>T: ?Sized</code> to lift it and you can take str/slices too through <code>&amp;T</code>.</p><p><code>!</code> coerces to any type, which is why <code>let x: u32 = match o { Some(v) =&gt; v, None =&gt; panic!() };</code> works; <code>continue</code>, <code>break</code>, <code>return</code>, <code>loop {}</code> and <code>std::process::exit</code> all have type <code>!</code>. A const fn can now use loops, if, match, and even some heap-free work; a <code>const { … }</code> block (1.79+) can run asserts at compile time.</p>'}
 ],
 prac: {q: '<p>Build a traffic light with typestate: <code>Light&lt;Red&gt;</code>, <code>Light&lt;Green&gt;</code>, <code>Light&lt;Yellow&gt;</code>. Only valid transitions (red→green→yellow→red) exist as methods. Also use a <code>const fn</code> to build, at compile time, an array of the first 10 triangular numbers.</p>', sol: 'advtypes_prac.rs'},
 quiz: [
  {q: 'What does fn f() -> ! mean?', o: ['Returns nothing (())', 'Never returns', 'Boolean not', 'An error'], a: 1, e: 'The never type.'},
  {q: 'The difference between const and static?', o: ['None', 'const is inlined, static has one address', 'static is faster', 'const can be changed'], a: 1, e: 'A static is one place in memory; a const is copied wherever it is used.'},
  {q: 'What can fn f<T: ?Sized>(x: &T) accept?', o: ['Only Sized types', 'str, [T] and dyn Trait too', 'Only Box', 'Nothing'], a: 1, e: 'The Sized bound is lifted.'},
  {q: 'The advantage of typestate?', o: ['Speed', 'Calls in the wrong state are caught at compile time', 'Less code', 'Less heap'], a: 1, e: 'The state lives in the type.'}
 ]
});

CH.push({
 id: 'macros', p: 8, t: 'Macros: code that writes code', en: 'Macros', lv: 3, min: 35,
 kid: '<p>Think of a rubber stamp at school: "present ✓". Press it once and the whole text appears on the paper, no handwriting needed. A macro is a stamp for code: you write <code>vec![1, 2, 3]</code>, and the compiler "stamps" it into several lines of real code. You can make your own stamps too!</p>',
 goals: ['The difference between functions and macros (why the <code>!</code>)', 'macro_rules!: patterns, fragment specifiers', 'Repetition: <code>$( … ),*</code> (animation)', 'Hygiene, recursion, exporting', 'Procedural macros: derive, attribute, function-like', 'Looking at the result with cargo expand'],
 b: [
  {p: 'A function must take a fixed number of parameters, with fixed types. <code>println!</code> takes any number of arguments of any type, and checks the format string at compile time: a function can\'t do that. A macro is turned into new code (expanded) <b>at the start of compilation</b>, before anything runs.'},
  {scene: {t: 'How my_vec![1, 2, 3] expands', w: 600, h: 260, code: `macro_rules! my_vec {
    ( $( $x:expr ),* ) => {{
        let mut v = Vec::new();
        $( v.push($x); )*
        v
    }};
}`, frames: [
   F(-1, 'You write <code>my_vec![1, 2, 3]</code>. The compiler matches the tokens against the macro\'s rules.', [B('in', 40, 30, 520, 50, 'my_vec![ 1 , 2 , 3 ]', 'y', 'input tokens')]),
   F(1, 'The pattern <code>$( $x:expr ),*</code> means: "zero or more <b>expr</b>s separated by commas, each called $x". It matches: $x = 1, 2, 3.', [B('in', 40, 30, 520, 50, 'my_vec![ 1 , 2 , 3 ]', 'y'), B('x1', 110, 120, 90, 44, '$x = 1', 'g'), B('x2', 255, 120, 90, 44, '$x = 2', 'g'), B('x3', 400, 120, 90, 44, '$x = 3', 'g'), A('a1', 175, 80, 155, 120, 'g'), A('a2', 300, 80, 300, 120, 'g'), A('a3', 425, 80, 445, 120, 'g')]),
   F(3, 'On the right-hand side, <code>$( v.push($x); )*</code>: the line is <b>repeated</b> once for each $x.', [B('x1', 30, 40, 90, 40, '1', 'g'), B('x2', 30, 100, 90, 40, '2', 'g'), B('x3', 30, 160, 90, 40, '3', 'g'), A('a1', 120, 60, 260, 60, 'g'), A('a2', 120, 120, 260, 120, 'g'), A('a3', 120, 180, 260, 180, 'g'), B('l1', 260, 40, 300, 40, 'v.push(1);', 's'), B('l2', 260, 100, 300, 40, 'v.push(2);', 's'), B('l3', 260, 160, 300, 40, 'v.push(3);', 's')]),
   F(-1, 'The final code, which is what actually gets compiled. At run time the macro doesn\'t exist at all! (To see it: <code>cargo install cargo-expand</code>, then <code>cargo expand</code>.)', [B('out', 100, 20, 400, 210, '', 'g', 'after expansion'), T('o1', 130, 70, '{', 'i', 15), T('o2', 150, 100, 'let mut v = Vec::new();', 'i', 15), T('o3', 150, 130, 'v.push(1); v.push(2); v.push(3);', 'i', 15), T('o4', 150, 160, 'v', 'i', 15), T('o5', 130, 190, '}', 'i', 15)])
  ]}},
  {code: 'macros1.rs', t: 'macro_rules!: lots of examples'},
  {table: [['Fragment', 'Matches', 'Example'], ['<code>expr</code>', 'Any expression', '<code>1 + 2</code>, <code>f(x)</code>'], ['<code>ident</code>', 'A name', '<code>foo</code>, <code>MyStruct</code>'], ['<code>ty</code>', 'A type', '<code>Vec&lt;i32&gt;</code>'], ['<code>pat</code>', 'A pattern', '<code>Some(x)</code>'], ['<code>stmt</code>, <code>block</code>', 'A statement, <code>{ … }</code>', ''], ['<code>literal</code>', 'A literal value', '<code>"hi"</code>, <code>42</code>'], ['<code>tt</code>', 'Any single token tree', 'The most flexible'], ['<code>path</code>, <code>vis</code>, <code>lifetime</code>, <code>meta</code>, <code>item</code>', '', '']]},
  {p: 'Repetition: <code>*</code> = zero or more, <code>+</code> = one or more, <code>?</code> = zero or one. The separator (<code>,</code> <code>;</code>) goes right before the repetition operator: <code>$( … ),*</code>.'},
  {h2: 'Procedural macros'},
  {p: 'More powerful macros are actually Rust functions that run at compile time: they take tokens (a <code>TokenStream</code>) and return tokens. There are three kinds: <b>derive</b> (<code>#[derive(Serialize)]</code>), <b>attribute</b> (like <code>#[tokio::main]</code> and <code>#[test]</code>) and <b>function-like</b> (<code>sqlx::query!(…)</code>). They must live in a separate crate (<code>proc-macro = true</code>), usually written with <code>syn</code> (a parser) and <code>quote</code> (code generation).'},
  {code: 'proc_macro_example.txt', t: 'The skeleton of a derive macro (in its own crate)', norun: true},
  {warn: '1. A macro must be used <b>after</b> it is declared (order in the file matters); to use it from other modules, use <code>#[macro_export]</code> or <code>pub(crate) use my_macro;</code>.<br>2. Macro error messages can be hard to read. Where a function or generics will do, don\'t use a macro.<br>3. Using <code>$x</code> twice runs the expression twice (in <code>max!(a(), b())</code>, a() runs twice!): bind it once with <code>let</code>.'},
  {deep: '<p><b>Hygiene</b>: variables created inside a macro_rules macro don\'t clash with outside variables of the same name: every expansion gets its own "syntax context". Items (fn, struct) aren\'t hygienic, though. <code>$crate</code> always refers to the macro\'s own crate, which is essential for writing paths in exported macros.</p><p>Macros can be recursive (the default limit is 128, see <code>#![recursion_limit]</code>). Advanced techniques: the "TT muncher" (eating tokens one at a time), "internal rules" (<code>(@inner …)</code>), "push-down accumulation". <i>The Little Book of Rust Macros</i> is the classic guide. Since 2024 the <code>expr</code> fragment also matches <code>const {}</code> and <code>_</code>; the old behaviour is <code>expr_2021</code>.</p>'}
 ],
 prac: {q: '<p>Write three macros: (1) <code>hashmap!{"a" =&gt; 1, "b" =&gt; 2}</code>, which builds a HashMap (with an optional trailing comma); (2) <code>max!(a, b, c, …)</code>, the maximum of any number of values (recursive); (3) <code>newtype!(Meters, f64)</code>, which creates a newtype struct and its Display.</p>', sol: 'macros_prac.rs'},
 quiz: [
  {q: 'When are macros expanded?', o: ['At run time', 'At compile time', 'At link time', 'On the first call'], a: 1, e: 'They don\'t exist at run time.'},
  {q: 'What does $( $x:expr ),* mean?', o: ['Exactly one expr', 'Zero or more exprs separated by commas', 'A type', 'A block'], a: 1, e: '* = zero or more.'},
  {q: 'What kind of macro is #[derive(Debug)]?', o: ['macro_rules', 'A procedural derive macro', 'An attribute macro', 'A const fn'], a: 1, e: 'derive macros are procedural macros that generate impls.'},
  {q: 'What does hygiene mean?', o: ['Clean code', 'Variables inside a macro don\'t mix with outside ones', 'Speed', 'Documentation'], a: 1, e: 'Each expansion has its own syntax context.'}
 ]
});

CH.push({
 id: 'unsafe', p: 8, t: 'Unsafe Rust and FFI', en: 'Unsafe & FFI', lv: 3, min: 35,
 kid: '<p>At the zoo, one door of the tiger cage says "trained keepers only". Ordinary visitors can\'t go in: that is the safety. But someone has to go in to feed the tiger! <code>unsafe</code> is that door: once inside, the compiler no longer stands guard, and the responsibility is all yours. Keepers go in carefully, do the job, lock the door and leave a safe window outside.</p>',
 goals: ['What unsafe does and doesn\'t do', 'The 5 "superpowers"', 'Raw pointers *const T / *mut T', 'Safe abstractions: writing split_at_mut yourself', 'FFI: calling C functions, extern "C"', 'static mut, unions, unsafe traits', 'Finding UB with Miri'],
 b: [
  {p: '<code>unsafe</code> doesn\'t turn off the borrow checker! It only allows five extra operations whose safety the compiler can\'t prove:'},
  {ol: ['Dereferencing a raw pointer', 'Calling an unsafe function or method (including FFI)', 'Reading or writing a <code>static mut</code>', 'Implementing an unsafe trait (like <code>Send</code>, <code>Sync</code>)', 'Reading a field of a <code>union</code>']},
  {code: 'unsafe1.rs', t: 'Raw pointers, unsafe fn, a safe wrapper'},
  {scene: {t: 'split_at_mut: why it needs unsafe, and why it is actually safe', w: 600, h: 230, frames: [
   F(-1, 'We want to split a slice into two <code>&amp;mut</code> parts: [0..mid] and [mid..]. The two parts never touch each other.', [B('s', 40, 40, 520, 50, '1   2   3 | 4   5   6', 'y', 'slice (len 6, mid 3)')]),
   F(-1, 'In safe Rust, writing <code>(&amp;mut s[..mid], &amp;mut s[mid..])</code> gives an error: "two mutable borrows at once". The borrow checker sees the whole slice as one thing and can\'t tell the two parts are separate.', [B('s', 40, 40, 520, 50, '1   2   3 | 4   5   6', 'r', '&mut s twice? ✗')]),
   F(-1, 'With unsafe: take the raw pointer and length and build two slices with <code>from_raw_parts_mut</code>. <b>We</b> make sure that mid ≤ len (with an assert), so the two parts are separate and valid.', [B('a', 40, 40, 255, 50, '1   2   3', 'g', 'first &mut'), B('b', 305, 40, 255, 50, '4   5   6', 's', 'second &mut'), T('n', 300, 140, 'assert!(mid <= len) → the safety condition holds', 'y', 14, 'middle')]),
   F(-1, 'From the outside the function is completely safe: UB is impossible for any input. That is Rust\'s philosophy: a tiny unsafe core with a safe API around it. Vec, String, Mutex: all are built this way.', [B('w', 100, 30, 400, 150, '', 'g', 'pub fn split_at_mut (safe)'), B('u', 180, 80, 240, 60, 'unsafe { … }', 'r', 'small, checked')])
  ]}},
  {code: 'unsafe2.rs', t: 'FFI: functions from a C library (libc), and Rust functions for C'},
  {warn: '<b>Undefined Behavior (UB)</b> lets the compiler do anything at all: the program may seem to "work fine" and break with the next version. Common UB in unsafe code: dereferencing a null/dangling pointer, two <code>&amp;mut</code> (or a <code>&amp;mut</code> + <code>&amp;</code>) to the same place at once, invalid values (3 in a bool, an invalid char), unaligned reads, reading uninitialized memory, data races. Make a habit of writing a <code>// SAFETY:</code> comment above every <code>unsafe</code> block explaining why it is safe (Clippy can require it).'},
  {deep: '<p><b>Miri</b> is Rust\'s MIR interpreter, which can catch UB: <code>rustup +nightly component add miri</code>, then <code>cargo +nightly miri test</code>. It catches broken aliasing rules using the stacked/tree borrows model. Every library with unsafe code should be tested under Miri.</p><p>Changes in the 2024 edition: <code>extern "C" { }</code> blocks must now be written <code>unsafe extern "C" { }</code> (individual items inside can be marked <code>safe fn</code>); inside an <code>unsafe fn</code>, unsafe operations need their own <code>unsafe {}</code> block (a lint); <code>#[no_mangle]</code> and <code>#[export_name]</code> are now <code>#[unsafe(no_mangle)]</code>; and taking a reference to a <code>static mut</code> is a hard error (use <code>&amp;raw const</code>/<code>&amp;raw mut</code> for raw pointers). To generate bindings from C, use <code>bindgen</code>; to generate Rust headers for C/C++, <code>cbindgen</code>; for a safe bridge to C++, <code>cxx</code>. To go deeper: <i>The Rustonomicon</i>.</p>'}
 ],
 prac: {q: '<p>Write a <code>fn swap_halves(v: &amp;mut [i32])</code> that swaps the two halves using <code>split_at_mut</code> (assume an even length), in safe code! Then do the same with your own <code>unsafe fn my_split_at_mut</code>, and write a <code>// SAFETY:</code> comment.</p>', sol: 'unsafe_prac.rs'},
 quiz: [
  {q: 'Does unsafe turn off the borrow checker?', o: ['Yes', 'No, it only allows 5 extra operations'], a: 1, e: 'The rules still apply to ordinary references.'},
  {q: 'Is creating a raw pointer unsafe?', o: ['Yes', 'No, only dereferencing it is'], a: 1, e: 'Creating one is safe.'},
  {q: 'What do you need to call a C function?', o: ['use c;', 'An extern "C" block + an unsafe call', 'A macro', 'Box'], a: 1, e: 'FFI.'},
  {q: 'Which tool finds UB?', o: ['rustfmt', 'Miri', 'cargo doc', 'clippy fix'], a: 1, e: 'Miri interprets your code and reports undefined behaviour.'}
 ]
});

CH.push({
 id: 'perf', p: 8, t: 'Performance and tooling', en: 'Performance & tooling', lv: 3, min: 30,
 kid: '<p>Before a race, the coach uses a stopwatch to find where time is being lost: at the start, on the bends, or at the finish. Practising on guesswork means working hard in the wrong place. Programs follow the same first rule: <b>measure first, then make it faster.</b></p>',
 goals: ['Debug vs release', 'Cargo profiles (opt-level, lto, codegen-units, panic)', 'Benchmarks: criterion, std::hint::black_box', 'Profiling: flamegraph, perf', 'Common speed techniques (allocation, clone, iterators)', 'Clippy, rustfmt, cargo doc, cargo-audit, MSRV'],
 b: [
  {code: 'perf1.rs', t: 'The same job, four ways: measured in release'},
  {code: 'cargo_profile.txt', t: 'Cargo.toml: profile settings', norun: true},
  {table: [['Technique', 'Why it is faster'], ['<code>Vec::with_capacity(n)</code>', 'No repeated reallocation'], ['<code>&amp;str</code>/<code>&amp;[T]</code> parameters', 'No unnecessary clones/allocations'], ['Iterator chains', 'No bounds checks, auto-vectorization'], ['Reusing a buffer (<code>clear()</code>) instead of building new Strings', 'Fewer allocations'], ['A Vec/array instead of a <code>HashMap</code> for small lookups', 'Cache-friendly'], ['<code>BufReader</code>/<code>BufWriter</code>', 'Fewer syscalls; println! in a loop is very slow (it locks stdout every time)'], ['A faster hasher (<code>rustc-hash</code>, <code>ahash</code>)', 'The default SipHash is safe but slow'], ['<code>rayon</code>', 'Uses every core']]},
  {code: 'tools_cmds.txt', t: 'Everyday tools', norun: true},
  {warn: '1. Measuring speed with <code>cargo run</code> (debug) is meaningless: debug can be 10–100 times slower. Always use <code>--release</code>.<br>2. If a benchmark doesn\'t use its result, the optimizer may delete the whole calculation ("0 ns!"). Prevent this with <code>std::hint::black_box</code>.<br>3. No premature optimization: clean code first, and after measuring, only the hot paths.'},
  {deep: '<p><b>Profile settings:</b> <code>opt-level</code> (0–3, "s"/"z" to reduce size), <code>lto = "fat"</code> (inlining across the whole program: slower compile, faster binary), <code>codegen-units = 1</code> (more optimization), <code>panic = "abort"</code> (no unwinding code, smaller binary), <code>strip = true</code>. For your own machine\'s CPU: <code>RUSTFLAGS="-C target-cpu=native"</code>. PGO (profile-guided optimization) and BOLT can give another 10–20%.</p><p><b>Profiling:</b> <code>cargo install flamegraph</code> → <code>cargo flamegraph</code> produces an SVG where wider boxes = more time. <code>perf</code> on Linux, Instruments on macOS, cross-platform <code>samply</code>. To find allocations, <code>dhat</code>. To speed up compile times: <code>cargo build --timings</code>, the mold/lld linker, and running <code>cargo check</code> often. To look at assembly: <code>cargo asm</code> or godbolt.org.</p>'}
 ],
 prac: {q: '<p>Like <code>perf1.rs</code>, write two word-count functions: (a) <code>to_string()</code> each word into a <code>HashMap&lt;String, usize&gt;</code>, (b) a <code>HashMap&lt;&amp;str, usize&gt;</code> without copying. Time them with <code>Instant</code> on a large text (the same sentence 100,000 times) and check the results are the same.</p>', sol: 'perf_prac.rs'},
 quiz: [
  {q: 'Which build do you measure speed with?', o: ['debug', 'release'], a: 1, e: 'debug doesn\'t optimize.'},
  {q: 'Why black_box?', o: ['Encryption', 'So the optimizer doesn\'t delete the calculation', 'Debugging', 'Threads'], a: 1, e: 'It hides the value from the optimizer.'},
  {q: 'What does lto = true do?', o: ['Logging', 'Optimization across crates', 'Testing', 'Security'], a: 1, e: 'Link-time optimization.'},
  {q: 'To see where time is going?', o: ['A flamegraph/profiler', 'rustfmt', 'cargo doc', 'Guessing'], a: 0, e: 'Measure first.'}
 ]
});
