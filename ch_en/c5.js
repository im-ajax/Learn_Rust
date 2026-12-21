/* Part 5: Abstraction */
CH.push({
 id: 'generics', p: 5, t: 'Generics: one piece of code, many types', en: 'Generics', lv: 2, min: 25,
 kid: '<p>With one cookie cutter (a mould) you can make chocolate cookies, vanilla cookies, even clay toys: one mould, different ingredients. A <b>generic</b> is a mould for code: write "find the biggest one" once and it works for integers, floats, characters, everything.</p>',
 goals: ['Generic functions, structs, enums and impls', 'Trait bounds: <code>T: PartialOrd</code>', 'Monomorphization: what the compiler does (animation)', 'Separate impls for specific types', 'Const generics'],
 b: [
  {p: 'Without generics, "find the biggest" would have to be written as <code>largest_i32</code>, <code>largest_f64</code>, <code>largest_char</code>: the same code three times. <code>&lt;T&gt;</code> is a "placeholder name for a type": whatever type you call it with, T becomes that type.'},
  {code: 'generics1.rs', t: 'Generic functions, structs and enums'},
  {p: 'But if you write <code>fn largest&lt;T&gt;</code> and use <code>&gt;</code> inside, the compiler objects: not every type can be compared! So you have to say "T must be something that can be compared": <code>T: PartialOrd</code>. That is called a <b>trait bound</b>, the subject of the next chapter.'},
  {scene: {t: 'Monomorphization: what the compiler really builds', w: 600, h: 250, frames: [
   F(-1, 'You wrote a single generic function, <code>largest&lt;T&gt;</code>.', [B('g', 180, 20, 240, 56, 'largest<T>', 'y', 'your code')]),
   F(-1, 'main calls it three ways: <code>largest(&amp;[1, 5, 3])</code>, <code>largest(&amp;[1.5, 0.2])</code>, <code>largest(&amp;[\'x\', \'b\'])</code>. The compiler looks at which types are actually used.', [B('g', 180, 20, 240, 56, 'largest<T>', 'y', 'your code'), T('u1', 70, 120, 'with i32', 's', 14, 'middle'), T('u2', 300, 120, 'with f64', 's', 14, 'middle'), T('u3', 530, 120, 'with char', 's', 14, 'middle')]),
   F(-1, 'The compiler makes a <b>separate copy</b> for each type, as if you had written three functions by hand. This is called monomorphization. At run time there is no question of "what is T?", so there is no cost.', [B('g', 180, 20, 240, 56, 'largest<T>', 'm', 'your code', .5), A('a1', 260, 76, 80, 160, 's'), A('a2', 300, 76, 300, 160, 's'), A('a3', 340, 76, 520, 160, 's'), B('c1', 10, 160, 170, 56, 'largest_i32', 'g', 'in the binary'), B('c2', 215, 160, 170, 56, 'largest_f64', 'g', 'in the binary'), B('c3', 420, 160, 170, 56, 'largest_char', 'g', 'in the binary')]),
   F(-1, 'The trade-off: the binary is a little bigger and compiling takes a little longer. No copy is made for a type it is never called with (like u8). This is Rust\'s "zero-cost abstraction".', [B('c1', 10, 160, 170, 56, 'largest_i32', 'g'), B('c2', 215, 160, 170, 56, 'largest_f64', 'g'), B('c3', 420, 160, 170, 56, 'largest_char', 'g'), T('z', 300, 80, 'run-time cost: zero ✓', 'g', 20, 'middle')])
  ]}},
  {code: 'generics2.rs', t: 'Generics in impls, impls for specific types, const generics'},
  {warn: 'If you write <code>fn largest&lt;T&gt;(list: &amp;[T]) -&gt; T</code> and return <code>list[0]</code>, you get: <code>cannot move out of type `[T]`, a non-copy slice</code>. T might be a String, which can\'t be taken out of a slice. The fix: return a reference (<code>-&gt; &amp;T</code>), or add a <code>T: Copy</code>/<code>T: Clone</code> bound.'},
  {deep: '<p>The opposite approach to monomorphization is <b>dynamic dispatch</b> (<code>dyn Trait</code>, next chapter): a single copy that finds the right function at run time through a vtable. Heavy use of generics bloats the binary ("code bloat"); you can reduce this by moving the non-generic part of a big generic function into a separate function (the standard library does exactly that).</p><p>With <b>const generics</b>, values can be parameters too: <code>struct Matrix&lt;const R: usize, const C: usize&gt;</code>, so multiplying matrices of the wrong size won\'t even compile. Generics can have default types: <code>struct Wrapper&lt;T = i32&gt;</code>. With <code>PhantomData&lt;T&gt;</code> you can keep a type parameter that isn\'t actually in any field, useful for carrying type-level information (units, states).</p>'}
 ],
 prac: {q: '<p>Make a generic <code>struct Stack&lt;T&gt;</code> (with a <code>Vec&lt;T&gt;</code> inside) with the methods <code>new</code>, <code>push</code>, <code>pop -&gt; Option&lt;T&gt;</code>, <code>peek -&gt; Option&lt;&amp;T&gt;</code>, <code>len</code> and <code>is_empty</code>. Use it with both i32 and String.</p>', sol: 'generics_prac.rs'},
 quiz: [
  {q: 'What does monomorphization mean?', o: ['Looking up types at run time', 'Separate code for every type used', 'Removing generics', 'One shared copy'], a: 1, e: 'That is why the cost is zero.'},
  {q: 'To use > in a generic function?', o: ['T: Clone', 'T: PartialOrd', 'T: Debug', 'nothing'], a: 1, e: 'The comparison trait.'},
  {q: 'What does impl Point<f64> { … } mean?', o: ['For every Point', 'Methods only for f64 Points', 'Error', 'Turns f64 into a Point'], a: 1, e: 'An impl for a specific type.'},
  {q: 'An example of const generics?', o: ['fn f<T>()', 'struct A<const N: usize>', 'const X: i32', 'static Y'], a: 1, e: 'When a value is the parameter.'}
 ]
});

CH.push({
 id: 'traits', p: 5, t: 'Traits: a contract for behaviour', en: 'Traits', lv: 2, min: 35,
 kid: '<p>To enter the school race there is only one condition: you must <b>be able to run</b>. It doesn\'t matter whether you are a person, a dog or a robot! A <b>trait</b> is that kind of condition or contract: "anyone who can do these things may join." A trait says <b>what</b> must be done, and each type decides <b>how</b> to do it in its own way.</p>',
 goals: ['Defining and implementing traits', 'Default methods', 'Trait bounds: impl Trait, &lt;T: Trait&gt;, where', 'Trait objects: <code>dyn Trait</code>, static vs dynamic dispatch (animation)', 'Supertraits, associated types, blanket impls, the orphan rule'],
 b: [
  {code: 'traits1.rs', t: 'Traits, impls, default methods, bounds'},
  {h2: 'Three ways to write a trait bound'},
  {table: [['Form', 'Written', 'When'], ['impl Trait', '<code>fn notify(x: &amp;impl Summary)</code>', 'Simple, small cases'], ['Generic', '<code>fn notify&lt;T: Summary&gt;(x: &amp;T)</code>', 'When the same T is needed in several places'], ['where', '<code>fn f&lt;T, U&gt;(t: T, u: U) where T: Display + Clone, U: Debug</code>', 'Easier to read with many bounds']]},
  {h2: 'Static vs dynamic dispatch'},
  {scene: {t: 'impl Trait vs dyn Trait: who decides which method runs?', w: 600, h: 260, frames: [
   F(-1, '<b>Static dispatch</b> (<code>impl Trait</code> / <code>&lt;T: Trait&gt;</code>): the compiler knows the real type, so it generates code that calls that type\'s function directly (a separate copy, like generics). The fastest, and it can be inlined.', [B('c', 20, 40, 230, 50, 'notify(&article)', 's'), A('a', 250, 65, 340, 65, 'g'), B('f', 340, 40, 240, 50, 'Article::summarize', 'g', 'direct call')]),
   F(-1, 'But what if you want Articles and Tweets <b>together</b> in one Vec? All of a Vec\'s elements must have the same type. The solution: <code>Vec&lt;Box&lt;dyn Summary&gt;&gt;</code>, "anything that can do Summary".', [B('v', 20, 30, 560, 50, 'Vec<Box<dyn Summary>>', 'y'), B('i1', 40, 110, 160, 46, 'Article', 's'), B('i2', 220, 110, 160, 46, 'Tweet', 'r'), B('i3', 400, 110, 160, 46, 'Article', 's')]),
   F(-1, 'Each <code>Box&lt;dyn Summary&gt;</code> is really a <b>fat pointer</b>: the data\'s address + the address of a <b>vtable</b>. The vtable is a list of the addresses of that type\'s methods.', [B('p', 20, 60, 220, 70, 'data ptr | vtable ptr', 'y', 'Box<dyn Summary> (16 bytes)'), A('a1', 90, 130, 90, 190, 's'), B('d', 20, 190, 160, 50, 'Tweet data', 'r'), A('a2', 200, 95, 330, 95, 'y'), B('vt', 330, 40, 250, 130, '', 'y', 'Tweet\'s vtable'), T('m1', 345, 95, 'summarize → Tweet::summarize', 'i', 13), T('m2', 345, 125, 'title → Tweet::title', 'i', 13), T('m3', 345, 155, 'drop, size, align', 'm', 13)]),
   F(-1, 'Calling <code>item.summarize()</code> at run time: open the vtable → take summarize\'s address → jump there. One extra step (no inlining), but a lot of flexibility: great for plugins, GUI widgets and mixed lists.', [B('p', 20, 60, 220, 70, 'data ptr | vtable ptr', 'y', 'Box<dyn Summary>'), A('a2', 200, 95, 330, 95, 'y'), B('vt', 330, 40, 250, 130, '', 'y', 'Tweet\'s vtable'), T('m1', 345, 95, 'summarize → Tweet::summarize', 'g', 13), T('m2', 345, 125, 'title → Tweet::title', 'i', 13), A('a3', 455, 170, 455, 205, 'g'), B('run', 340, 205, 230, 44, 'Tweet::summarize runs', 'g')])
  ]}},
  {code: 'traits2.rs', t: 'dyn Trait, supertraits, associated types, blanket impls'},
  {warn: '1. To use a trait\'s methods, the trait must be in scope: for a trait from another module, write <code>use crate::Summary;</code>, or you get <code>no method named `summarize` found</code> (with help: trait is implemented but not in scope).<br>2. <b>The orphan rule:</b> at least one of the trait or the type must belong to your own crate. <code>impl Display for Vec&lt;i32&gt;</code> is forbidden (both belong to std); the fix is a newtype: <code>struct MyList(Vec&lt;i32&gt;)</code>.<br>3. Not every trait can be used as <code>dyn</code> (it must be "dyn compatible"): it can\'t have generic methods or methods returning <code>Self</code>.'},
  {deep: '<p><b>Associated types</b> (<code>type Item;</code>) vs generic traits (<code>trait From&lt;T&gt;</code>): with an associated type only one impl per type is possible (an Iterator has exactly one Item type); a generic trait allows several impls (both <code>From&lt;i32&gt;</code> and <code>From&lt;String&gt;</code>).</p><p><b>Blanket impls</b>: <code>impl&lt;T: Display&gt; ToString for T</code> is how std gives <code>.to_string()</code> to every type with Display, for free. <b>Coherence</b> (including the orphan rule) guarantees there will never be two conflicting impls for one type-trait pair, even across many crates. <code>impl Trait</code> in return position (<code>fn make() -&gt; impl Iterator&lt;Item = u32&gt;</code>) hides the type but keeps static dispatch, which is essential for returning closures and iterators. Since 2024 you can also write <code>async fn</code> and <code>-&gt; impl Trait</code> inside traits.</p>'}
 ],
 prac: {q: '<p>Make a <code>trait Animal { fn name(&amp;self) -&gt; String; fn sound(&amp;self) -&gt; String; fn speak(&amp;self) -&gt; String { … default … } }</code>. Implement it for Dog, Cat and Cow. (1) Make a <code>Vec&lt;Box&lt;dyn Animal&gt;&gt;</code> and have them all speak; (2) write a generic <code>fn loudest&lt;A: Animal&gt;(a: &amp;A)</code>.</p>', sol: 'traits_prac.rs'},
 quiz: [
  {q: 'Which idea in other languages is a trait closest to?', o: ['Class', 'Interface', 'Variable', 'Module'], a: 1, e: 'A contract for behaviour.'},
  {q: 'To keep mixed types in one Vec?', o: ['Vec<impl Trait>', 'Vec<Box<dyn Trait>>', 'Vec<T>', 'Impossible'], a: 1, e: 'A trait object.'},
  {q: 'What is inside a Box<dyn Trait>?', o: ['Only the data\'s address', 'The data\'s address + the vtable\'s address', 'All the data', 'The type\'s name'], a: 1, e: 'A fat pointer.'},
  {q: 'Why is impl Display for Vec<i32> forbidden?', o: ['Vec already has Display', 'The orphan rule: both belong to someone else', 'Display doesn\'t exist', 'It isn\'t'], a: 1, e: 'Solved with a newtype.'},
  {q: 'The advantage of static dispatch?', o: ['Flexible', 'Fast, and can be inlined', 'Smaller binary', 'The type changes at run time'], a: 1, e: 'It is decided at compile time.'}
 ]
});

CH.push({
 id: 'stdtraits', p: 5, t: 'Useful std traits: from Debug to Drop', en: 'Common std traits', lv: 2, min: 30,
 kid: '<p>A player can have lots of "badges": a swimming badge, a running badge, a chess badge. Rust\'s types have badges too: "I can be printed" (<code>Debug</code>), "copies of me can be made" (<code>Clone</code>), "I can be compared" (<code>PartialEq</code>). Some badges take just one line: <code>#[derive(...)]</code>!</p>',
 goals: ['Traits you can derive: Debug, Clone, Copy, PartialEq, Eq, Hash, PartialOrd, Ord, Default', 'Implementing Display by hand', 'From / Into / TryFrom', 'Operator overloading: Add, Mul, Neg, Index', 'Drop: clean-up code', 'AsRef, Deref, Iterator, FromStr at a glance'],
 b: [
  {table: [['Trait', 'What it gives', 'derive?', 'Conditions/notes'], ['<code>Debug</code>', '<code>{:?}</code> printing', 'Yes', 'Put it on almost every type'], ['<code>Display</code>', '<code>{}</code> printing, <code>.to_string()</code>', 'No', 'The human-friendly form, written by hand'], ['<code>Clone</code>', '<code>.clone()</code>', 'Yes', 'If every field is Clone'], ['<code>Copy</code>', 'Implicit copying', 'Yes', 'Also needs Clone; not with heap data'], ['<code>PartialEq</code> / <code>Eq</code>', '<code>==</code>, <code>!=</code>', 'Yes', 'Eq means every value equals itself (not true for f64)'], ['<code>PartialOrd</code> / <code>Ord</code>', '<code>&lt; &gt;</code>, sort', 'Yes', 'Compares field by field, in order'], ['<code>Hash</code>', 'Usable as a HashMap key', 'Yes', 'Must agree with Eq'], ['<code>Default</code>', '<code>T::default()</code>', 'Yes', 'Fill the remaining fields with <code>..Default::default()</code>'], ['<code>From</code> / <code>Into</code>', 'Conversion', 'No', 'Write From and you get Into free; ? uses it'], ['<code>Drop</code>', 'Run code at the end of the scope', 'No', 'Closing files, releasing locks, etc.']]},
  {code: 'stdtraits1.rs', t: 'derive, Display, Default, sorting with Ord'},
  {code: 'stdtraits2.rs', t: 'From/Into, operator overloading, Drop'},
  {tip: 'Make a habit of putting at least <code>#[derive(Debug, Clone, PartialEq)]</code> on every public type of yours: debugging and testing get easier (<code>assert_eq!</code> needs PartialEq + Debug). Outside users can\'t add these traits to your types themselves (the orphan rule).', tt: 'Best practice'},
  {deep: '<p>derive is really a procedural macro that writes the impl code for you (Part 8). <code>#[derive(PartialOrd)]</code> compares fields lexicographically in the order they are written, and enums in variant order, so the order of fields changes the behaviour! For a custom order, implement <code>Ord</code> by hand or use <code>sort_by_key</code>.</p><p><code>Drop</code> order: variables in reverse order of declaration, struct fields in declaration order. You can\'t call <code>Drop::drop</code> directly; to drop early use <code>std::mem::drop(x)</code>. This "guaranteed clean-up at the end of the scope" pattern is called <b>RAII</b>: <code>MutexGuard</code>, <code>File</code> and <code>JoinHandle</code> all work this way. And <code>Deref</code> lets you build "smart pointers" (Part 6), but using Deref on ordinary types to imitate inheritance is an anti-pattern.</p>'}
 ],
 prac: {q: '<p>Make a <code>struct Money { taka: i64, paisa: i64 }</code> (taka and paisa are like dollars and cents) with: Display (in the form <code>12.50 taka</code>), Add (when paisa passes 100, carry into taka), derived PartialEq/PartialOrd, and <code>From&lt;f64&gt;</code>. Add up three Money values and find the largest.</p>', sol: 'stdtraits_prac.rs'},
 quiz: [
  {q: 'What else do you need to derive Copy?', o: ['Debug', 'Clone', 'Display', 'Default'], a: 1, e: 'Copy: Clone is a supertrait.'},
  {q: 'What do you get for free by implementing From<A> for B?', o: ['Into<B> for A', 'Display', 'Clone', 'Nothing'], a: 0, e: 'A blanket impl.'},
  {q: 'To get the + operator on your own type?', o: ['impl Plus', 'impl std::ops::Add', 'A macro', 'Impossible'], a: 1, e: 'Operators are traits.'},
  {q: 'Why isn\'t f64 Eq?', o: ['Slow', 'NaN isn\'t equal to itself', 'Too big', 'It is Eq'], a: 1, e: 'It breaks Eq\'s requirement.'},
  {q: 'When does Drop run?', o: ['When you call it', 'Automatically when the value leaves its scope', 'Never', 'When the GC runs'], a: 1, e: 'RAII.'}
 ]
});

CH.push({
 id: 'lifetimes2', p: 5, t: 'Lifetimes in depth', en: 'Lifetimes in depth', lv: 3, min: 30,
 kid: '<p>Remember that a borrowed book can only be read while its owner is around? Now a trickier case: you write in a notebook "see page 5 of the red book". Then the notebook is only useful for as long as the red book exists! When a Rust struct keeps a reference to something else, this rule is written with <code>\'a</code>.</p>',
 goals: ['The three elision rules in full', 'Lifetimes in structs, impls and methods', 'When you need several lifetime parameters', 'A <code>\'static</code> reference vs a <code>T: \'static</code> bound', 'Lifetime bounds <code>T: \'a</code>, and HRTBs at a glance'],
 b: [
  {h2: 'The three elision rules (how the compiler thinks)'},
  {ol: ['Every reference parameter gets its own lifetime: <code>fn f(x: &amp;str, y: &amp;str)</code> → <code>fn f&lt;\'a, \'b&gt;(x: &amp;\'a str, y: &amp;\'b str)</code>.', 'If there is exactly one input lifetime, every output gets it.', 'In a method with <code>&amp;self</code>/<code>&amp;mut self</code>, every output gets self\'s lifetime.']},
  {p: 'If after applying the three rules an output reference\'s lifetime is still unknown, the compiler gives an error (<code>E0106: missing lifetime specifier</code>) and asks you to write it.'},
  {code: 'life2.rs', t: 'Several lifetimes, references in a struct, a parser example'},
  {h2: "Two kinds of 'static: the biggest confusion"},
  {cmp: [["<code>&'static T</code> (a reference)", 'The reference is valid for the whole run of the program: for example string literals, <code>static</code> variables, or memory from <code>Box::leak</code>.'], ["<code>T: 'static</code> (a bound)", 'Type T contains <b>no</b> temporary (non-static) references. <code>String</code>, <code>i32</code> and <code>Vec&lt;u8&gt;</code> are all <code>\'static</code>! It means "this could be kept forever if you wanted", not "this will live forever". <code>thread::spawn</code> requires exactly this.']]},
  {code: 'life3.rs', t: "The 'static bound and thread::spawn"},
  {warn: '1. If keeping references in a struct feels hard at first, store owned types (<code>String</code>, <code>Vec</code>): most of the time that is the right design. Structs holding references make good "short-lived views" (parsers, iterators).<br>2. A self-referential struct (one field referring to another) can\'t be written in ordinary Rust: store an index instead, or use <code>Pin</code>/special crates (Part 8).'},
  {deep: '<p><b>Subtyping and variance:</b> a longer lifetime is a subtype of a shorter one: a <code>&amp;\'static str</code> works where a <code>&amp;\'a str</code> is expected. <code>&amp;\'a T</code> is covariant in \'a, but <code>&amp;\'a mut T</code> is invariant in T; otherwise you could put a short-lived reference into a <code>&amp;mut &amp;\'static str</code> and create a dangling one. <code>Cell&lt;T&gt;</code> and <code>fn(T)</code> have special variance too.</p><p><b>Lifetime bounds:</b> <code>struct Wrapper&lt;\'a, T: \'a&gt;(&amp;\'a T);</code> means "every reference inside T lives at least as long as \'a" (nowadays the compiler infers this in most cases). <b>HRTBs</b> (higher-ranked trait bounds): <code>where F: for&lt;\'a&gt; Fn(&amp;\'a str) -&gt; &amp;\'a str</code> means "a closure that works for any lifetime"; usually you just write <code>Fn(&amp;str) -&gt; &amp;str</code> and the compiler builds this itself. If you don\'t want to name one, use <code>\'_</code> (the anonymous lifetime), as in <code>impl fmt::Display for Excerpt&lt;\'_&gt;</code>.</p>'}
 ],
 prac: {q: '<p>Make a <code>struct Tokenizer&lt;\'a&gt; { input: &amp;\'a str, pos: usize }</code> with a method <code>next_word(&amp;mut self) -&gt; Option&lt;&amp;\'a str&gt;</code> that returns the next space-separated word (without copying: a slice of the input). Notice: the returned lifetime is <code>\'a</code>, not self\'s. Why?</p>', hint: 'The returned slice comes from the input, not from the Tokenizer. So the words stay valid even after the Tokenizer is gone.', sol: 'life2_prac.rs'},
 quiz: [
  {q: 'fn f(&self, x: &str) -> &str. The output\'s lifetime?', o: ["x's", "self's (rule 3)", "'static", 'error'], a: 1, e: 'With self, it is self\'s.'},
  {q: "Does String satisfy T: 'static?", o: ['No', 'Yes, it holds no temporary references', 'Only literals', 'Only in a Box'], a: 1, e: "A 'static bound ≠ living forever."},
  {q: 'Why does thread::spawn\'s closure need \'static?', o: ['Speed', 'Nobody knows how long the thread will run, so borrowed data could die', 'Style', 'It doesn\'t'], a: 1, e: 'Send ownership with move.'},
  {q: "What is '_?", o: ['A mistake', 'An anonymous lifetime', "'static", 'A generic type'], a: 1, e: 'It lets the compiler infer it.'}
 ]
});

CH.push({
 id: 'closures', p: 5, t: 'Closures: functions that remember their surroundings', en: 'Closures', lv: 2, min: 30,
 kid: '<p>Imagine you write a note and give it to a friend: "make juice with the apple in my bag." The note isn\'t just an instruction: it remembers <b>the apple in your bag</b>! A <b>closure</b> is a little function that remembers things (variables) from the place where it was written.</p>',
 goals: ['Closure syntax <code>|x| x + 1</code>', 'Three ways to capture: borrow, mutable borrow, ownership', 'Fn, FnMut, FnOnce: which one when (animation)', '<code>move</code> closures', 'Taking closures as parameters and returning them'],
 b: [
  {code: 'closures1.rs', t: 'Syntax and capturing'},
  {scene: {t: 'A closure is really a hidden struct', w: 600, h: 250, code: `let name = String::from("Riya");
let mut count = 0;
let greet = || println!("hi {}", name);
let mut inc = || count += 1;
let take = move || drop(name);`, frames: [
   F([0, 1], 'Two variables: name (a String) and count (an i32).', [B('n', 20, 40, 180, 50, 'name', 'r', 'String'), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32')]),
   F(2, '<code>greet</code> only <b>reads</b> name. The compiler builds a hidden struct containing <code>&amp;name</code>: an ordinary borrow. This closure can be called as often as you like → trait <b>Fn</b>.', [B('n', 20, 40, 180, 50, 'name', 'r', 'String'), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32'), B('g', 330, 30, 250, 70, 'greet { &name }', 'g', 'Fn: only reads'), A('a1', 330, 65, 200, 65, 'g')]),
   F(3, '<code>inc</code> <b>changes</b> count, so it holds <code>&amp;mut count</code>. It can be called as often as you like, but the closure itself must be <code>mut</code>, and while it lives nobody else can touch count → <b>FnMut</b>.', [B('n', 20, 40, 180, 50, 'name', 'r', 'String'), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32'), B('g', 330, 30, 250, 70, 'greet { &name }', 'g', 'Fn: only reads'), A('a1', 330, 65, 200, 65, 'g'), B('i', 330, 140, 250, 70, 'inc { &mut count }', 'y', 'FnMut: changes'), A('a2', 330, 175, 200, 175, 'y')]),
   F(4, 'With <code>move</code>, the closure takes <b>ownership</b> instead of borrowing: name is now inside the closure. And this closure uses name up by calling <code>drop</code>, so it can only be called <b>once</b> → <b>FnOnce</b>.', [B('n', 20, 40, 180, 50, 'name (moved)', 'm', '', .4), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32'), B('t', 330, 30, 250, 70, 'take { name }', 'x', 'FnOnce: only once'), B('i', 330, 140, 250, 70, 'inc { &mut count }', 'y', 'FnMut: changes'), A('a2', 330, 175, 200, 175, 'y')]),
   F(-1, 'Remember the levels: <b>Fn ⊂ FnMut ⊂ FnOnce</b>. A function that wants FnOnce accepts any closure; one that wants Fn only accepts "read-only" closures. In parameters, ask for the loosest one that works.', [B('o', 40, 40, 520, 190, '', 'x', 'FnOnce: can be called once', .9), B('m', 80, 80, 440, 130, '', 'y', 'FnMut: many times, may change things', .9), B('f', 130, 120, 340, 70, 'Fn: many times, only reads', 'g')])
  ]}},
  {code: 'closures2.rs', t: 'Taking closures, returning them, storing them in structs'},
  {table: [['Write', 'Meaning', 'When'], ['<code>F: Fn(i32) -&gt; i32</code>', 'I will call it many times; the closure won\'t change anything', 'Callbacks, filters, maps'], ['<code>F: FnMut(i32)</code>', 'I will call it many times; it may change its inner state', 'for_each, counters'], ['<code>F: FnOnce() -&gt; T</code>', 'I will call it only once', 'thread::spawn, unwrap_or_else'], ['<code>-&gt; impl Fn(i32) -&gt; i32</code>', 'Return one specific closure', 'Factory functions'], ['<code>Box&lt;dyn Fn(i32) -&gt; i32&gt;</code>', 'Different closures in the same list', 'Command tables, event handlers']]},
  {warn: 'Returning a closure from a function almost always needs <code>move</code>: <code>fn adder(n: i32) -&gt; impl Fn(i32) -&gt; i32 { move |x| x + n }</code>. Without move the closure would borrow n, but n dies as soon as the function ends. The error: <code>closure may outlive the current function, but it borrows `n`</code>.'},
  {deep: '<p>Every closure has its own unique, unnamed type, so even two identical-looking closures have different types, and to keep them in a Vec you need <code>Box&lt;dyn Fn&gt;</code>. A closure that captures nothing converts to a plain function pointer <code>fn(i32) -&gt; i32</code>.</p><p>Since the 2021 edition, closures capture only the <b>fields</b> they use, not the whole variable (disjoint capture): <code>|| println!("{}", user.name)</code> only borrows <code>&amp;user.name</code>, so you can change <code>user.age</code> at the same time. A closure\'s size = the total size of what it captures; with no captures it is zero bytes. Closures taken as generic parameters are monomorphized and almost always inlined, which is why closures in iterator chains are as fast as hand-written loops.</p>'}
 ],
 prac: {q: '<p>(1) Write <code>fn make_counter() -&gt; impl FnMut() -&gt; u32</code>, which returns 1, 2, 3… each time it is called. (2) <code>fn apply_n&lt;F: Fn(i32) -&gt; i32&gt;(f: F, n: usize, x: i32) -&gt; i32</code>, which applies f n times. (3) Build a calculator\'s operation table with a <code>Vec&lt;(&amp;str, Box&lt;dyn Fn(f64, f64) -&gt; f64&gt;)&gt;</code>.</p>', sol: 'closures_prac.rs'},
 quiz: [
  {q: 'Which trait does a read-only closure get?', o: ['Fn', 'FnMut', 'FnOnce', 'Copy'], a: 0, e: 'It captures with &T.'},
  {q: 'What does move do?', o: ['Makes the closure faster', 'Takes ownership of what it captures', 'Makes a copy', 'Nothing'], a: 1, e: 'Needed for threads and returning closures.'},
  {q: 'Can you pass an Fn closure where FnOnce is wanted?', o: ['Yes', 'No'], a: 0, e: 'Fn ⊂ FnMut ⊂ FnOnce.'},
  {q: 'To keep different closures in one Vec?', o: ['Vec<impl Fn()>', 'Vec<Box<dyn Fn()>>', 'Vec<fn>', 'Impossible'], a: 1, e: 'Each one has a different type.'}
 ]
});

CH.push({
 id: 'iterators', p: 5, t: 'Iterators: Rust\'s superpower', en: 'Iterators', lv: 2, min: 35,
 kid: '<p>Picture a conveyor belt in a factory: mangoes go in at one end, someone in the middle throws out the rotten ones (<b>filter</b>), someone else cuts them into pieces (<b>map</b>), and at the end someone packs them into a box (<b>collect</b>). The fun part: until the packer comes and says "give me a mango", the belt doesn\'t move at all! Rust\'s <b>iterators</b> are lazy conveyor belts just like that.</p>',
 goals: ['The Iterator trait and <code>next()</code>', 'iter / iter_mut / into_iter', 'Adapters (map, filter, enumerate, zip, take, skip, chain, flat_map, rev…)', 'Consumers (collect, sum, count, fold, find, any, all, min/max…)', 'Laziness: why nothing happens without a consumer (lab)', 'Writing your own iterator, and performance'],
 b: [
  {lab: 'iter'},
  {h2: 'The Iterator trait: just one method'},
  {code: 'iter_def.txt', t: 'In the standard library (simplified)', norun: true},
  {p: 'Write just <code>next()</code> and you get more than 70 methods for free, including map, filter, sum and collect: they all have default implementations.'},
  {table: [['Start', 'Yields', 'What happens to the collection'], ['<code>v.iter()</code>', '<code>&amp;T</code>', 'Borrowed: usable afterwards'], ['<code>v.iter_mut()</code>', '<code>&amp;mut T</code>', 'Mutably borrowed: can be changed'], ['<code>v.into_iter()</code> / <code>for x in v</code>', '<code>T</code>', 'Consumed (moved)']]},
  {code: 'iters1.rs', t: 'Adapters and consumers: the most useful ones'},
  {h2: 'Your own iterator'},
  {code: 'iters2.rs', t: 'A Fibonacci iterator and a countdown'},
  {table: [['Adapters (lazy, return a new iterator)', 'Consumers (run it, give a result)'], ['<code>map</code>, <code>filter</code>, <code>filter_map</code>, <code>flat_map</code>, <code>flatten</code>', '<code>collect</code>, <code>sum</code>, <code>product</code>, <code>count</code>'], ['<code>enumerate</code>, <code>zip</code>, <code>chain</code>, <code>rev</code>', '<code>fold</code>, <code>reduce</code>, <code>for_each</code>'], ['<code>take</code>, <code>skip</code>, <code>take_while</code>, <code>skip_while</code>, <code>step_by</code>', '<code>find</code>, <code>position</code>, <code>any</code>, <code>all</code>'], ['<code>peekable</code>, <code>windows</code>*, <code>chunks</code>*, <code>cloned</code>, <code>copied</code>', '<code>min</code>, <code>max</code>, <code>min_by_key</code>, <code>last</code>, <code>nth</code>, <code>partition</code>']]},
  {p: '* <code>windows</code>/<code>chunks</code> are slice methods.'},
  {warn: '1. <code>v.iter().map(|x| x * 2);</code> on its own does nothing, and the compiler warns: <code>iterators are lazy and do nothing unless consumed</code>.<br>2. You must tell <code>collect()</code> the type: <code>let v: Vec&lt;_&gt; = …collect();</code> or the turbofish <code>.collect::&lt;Vec&lt;_&gt;&gt;()</code>. The same collect can build a String, HashMap, HashSet, even a <code>Result&lt;Vec&lt;_&gt;, E&gt;</code>.<br>3. With <code>iter()</code> the closure gets <code>&amp;x</code>, and in <code>filter</code> it gets <code>&amp;&amp;x</code>, so use the pattern <code>|&amp;&amp;x|</code> or put <code>.copied()</code> first.'},
  {deep: '<p>Iterator chains are <b>zero-cost</b>: the compiler fuses the whole chain into one loop, inlines the closures and often uses SIMD too. In a benchmark in the Rust book, the iterator version was even slightly faster than a hand-written loop. Why: no bounds checks, and with <code>size_hint</code>, <code>collect</code> reserves the right capacity up front.</p><p><code>collect::&lt;Result&lt;Vec&lt;i32&gt;, _&gt;&gt;()</code> stops at the first Err and returns it: a neat way to parse many inputs. <code>DoubleEndedIterator</code> (<code>rev</code> possible), <code>ExactSizeIterator</code> (<code>len</code> known) and <code>FusedIterator</code> are more advanced traits. To run in parallel use <b>rayon</b>: write <code>.par_iter()</code> instead of <code>.iter()</code> and every CPU core gets used (Part 9).</p>'}
 ],
 prac: {q: '<p>Given a <code>Vec&lt;(&amp;str, u32)&gt;</code> of student names and marks, using only iterators (no for loops): (1) the names of those who passed (≥40), (2) the average mark, (3) the top scorer, (4) the list sorted by name, (5) split into "pass" and "fail" groups (<code>partition</code>). Finally, implement Iterator for <code>struct Countdown(u32)</code>.</p>', sol: 'iters_prac.rs'},
 quiz: [
  {q: 'Which method must you write to implement Iterator?', o: ['map', 'next', 'iter', 'collect'], a: 1, e: 'The rest come free.'},
  {q: 'v.iter().map(|x| x + 1); What happens?', o: ['Everything increases', 'Nothing (lazy)', 'Error', 'panic'], a: 1, e: 'It needs a consumer.'},
  {q: 'for x in v (v: Vec): what happens to v?', o: ['Borrowed', 'Moved (consumed)', 'Copied', 'Nothing'], a: 1, e: 'into_iter.'},
  {q: 'To find the first match?', o: ['filter', 'find', 'map', 'all'], a: 1, e: 'It returns an Option.'},
  {q: 'Is an iterator chain slower than a loop?', o: ['Yes, much', 'No, usually the same or faster', 'Only slower in release', 'Always 2× slower'], a: 1, e: 'A zero-cost abstraction.'}
 ]
});
