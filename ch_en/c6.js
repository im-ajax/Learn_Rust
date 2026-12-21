/* Part 6: Smart pointers and memory */
CH.push({
 id: 'box', p: 6, t: 'Box&lt;T&gt;: a box on the heap', en: 'Box, Deref, Drop', lv: 2, min: 25,
 kid: '<p>Your desk (the stack) is small: a big dolls\' house won\'t fit on it. So you keep the house in the storeroom (the heap) and leave just a <b>note</b> on the desk: "the dolls\' house is on shelf 7 in the storeroom". <code>Box</code> is that note: tiny, but it knows where the big thing is. And when you throw the note away, the thing in the storeroom gets cleared away too!</p>',
 goals: ['What Box is, and when you need it (3 reasons)', 'Recursive types: linked lists, trees', 'Deref: <code>*</code> and auto-deref', 'Deref coercion: <code>&amp;Box&lt;String&gt;</code> → <code>&amp;str</code>', 'Drop order and mem::drop'],
 b: [
  {scene: {t: 'Box::new(5): the pointer on the stack, the value on the heap', w: 600, h: 230, code: `let a = 5;
let b = Box::new(5);
let c = *b + a;
} // b is dropped`, frames: [
   F(0, '<code>a</code> is a plain i32: straight on the stack, 4 bytes.', [T('sh', 120, 24, 'STACK', 'm', 14, 'middle'), T('hh', 450, 24, 'HEAP', 'm', 14, 'middle'), B('a', 40, 40, 160, 50, 'a = 5', 's', 'i32')]),
   F(1, '<code>Box::new(5)</code> takes 4 bytes on the heap and puts 5 there; the stack holds only an 8-byte address.', [T('sh', 120, 24, 'STACK', 'm', 14, 'middle'), T('hh', 450, 24, 'HEAP', 'm', 14, 'middle'), B('a', 40, 40, 160, 50, 'a = 5', 's', 'i32'), B('b', 40, 110, 160, 50, 'b = 0x7f…', 'y', 'Box<i32>'), A('p', 200, 135, 380, 135, 'y'), B('h', 380, 110, 140, 50, '5', 'r')]),
   F(2, '<code>*b</code> (dereference) follows the note to the storeroom and fetches the value. A Box can be used almost like a plain value.', [B('a', 40, 40, 160, 50, 'a = 5', 's'), B('b', 40, 110, 160, 50, 'b = 0x7f…', 'y'), A('p', 200, 135, 380, 135, 'g'), B('h', 380, 110, 140, 50, '5', 'g'), B('c', 40, 175, 160, 44, 'c = 10', 's')]),
   F(3, 'At the end of the scope, <code>b</code>\'s Drop runs: first the heap space is given back, then the pointer is removed from the stack. No free() to write, no leak.', [B('a', 40, 40, 160, 50, 'a', 'm', '', .3), B('b', 40, 110, 160, 50, 'b', 'm', 'dropped', .3), B('h', 380, 110, 140, 50, 'freed', 'm', '', .3)])
  ]}},
  {h2: 'When you need a Box'},
  {ol: ['<b>The size isn\'t known at compile time</b>, as with recursive types (a type containing itself).', '<b>Moving big data</b> without copying: only an 8-byte pointer moves.', '<b>Trait objects</b>: <code>Box&lt;dyn Trait&gt;</code>, "any type that can do this trait".']},
  {code: 'box1.rs', t: 'Recursive enums: a cons list and a binary tree'},
  {warn: 'Writing <code>enum List { Cons(i32, List), Nil }</code> gives <code>E0072: recursive type `List` has infinite size</code>: working out the size sends the compiler into an infinite loop. With <code>Box&lt;List&gt;</code> the inner part is just a pointer (8 bytes), so the size is fixed.'},
  {h2: 'Deref: the magic of smart pointers'},
  {code: 'box2.rs', t: 'Your own MyBox, Deref, deref coercion, Drop'},
  {deep: '<p><b>Deref coercion</b>: when a <code>&amp;T</code> is needed but you pass a <code>&amp;U</code> and <code>U: Deref&lt;Target = T&gt;</code>, the compiler calls <code>.deref()</code> as many times as needed by itself, at compile time, with no run-time cost. That is why <code>&amp;Box&lt;String&gt;</code> → <code>&amp;String</code> → <code>&amp;str</code> happens automatically. <code>DerefMut</code> does the same for <code>&amp;mut</code>; you can go from <code>&amp;mut T</code> to <code>&amp;U</code>, but not the other way round.</p><p>A <code>Box&lt;T&gt;</code> is one pointer in size and can never be null, so <code>Option&lt;Box&lt;T&gt;&gt;</code> is also 8 bytes (niche optimization, see the last chapter of this part). You can move the value out of a Box with <code>*b</code> (a special power of Box). <code>Box::leak</code> keeps the memory forever and gives a <code>&amp;\'static mut T</code>; <code>Box&lt;[T]&gt;</code> and <code>Box&lt;str&gt;</code> are a Vec/String without capacity: 16 bytes, for big read-only data.</p>'}
 ],
 prac: {q: '<p>Build a binary search tree: <code>enum Tree { Leaf, Node(Box&lt;Tree&gt;, i32, Box&lt;Tree&gt;) }</code>. Methods: <code>insert</code> (smaller to the left, bigger to the right), <code>contains</code>, <code>inorder</code> (returns a sorted Vec), <code>depth</code>.</p>', sol: 'box_prac.rs'},
 quiz: [
  {q: 'How many bytes does a Box<i32> take on the stack (64-bit)?', o: ['4', '8', '16', '0'], a: 1, e: 'Just a pointer.'},
  {q: 'Why does a recursive enum need a Box?', o: ['For speed', 'So the size isn\'t infinite', 'For threads', 'It doesn\'t'], a: 1, e: 'A pointer has a fixed size.'},
  {q: 'Can you pass a &Box<String> to a function wanting &str?', o: ['No', 'Yes, deref coercion', 'Only by cloning', 'With unsafe'], a: 1, e: 'An automatic deref chain.'},
  {q: 'To run Drop early?', o: ['x.drop()', 'std::mem::drop(x)', 'free(x)', 'Impossible'], a: 1, e: 'Calling x.drop() directly is forbidden.'}
 ]
});

CH.push({
 id: 'rc', p: 6, t: 'Rc, RefCell, Weak: shared ownership', en: 'Rc, RefCell, Weak, Cell', lv: 3, min: 40,
 kid: '<p>There is a TV in the classroom and everyone is watching. The last student to leave the room turns the TV off, not before! <b>Rc</b> counts how many are watching in exactly this way. And <b>RefCell</b> is a notebook with the rule "one person writes at a time", except that the rule is enforced by a monitor while class is going on, not by the teacher in advance.</p>',
 goals: ['Rc&lt;T&gt;: several owners, reference counting (animation)', 'Interior mutability: Cell and RefCell', 'The Rc&lt;RefCell&lt;T&gt;&gt; pattern', 'Reference cycles and memory leaks', 'Breaking cycles with Weak&lt;T&gt; (a parent-child tree)', 'The pointer lab'],
 b: [
  {p: 'The ownership rule says every value has <b>one</b> owner. But some things naturally have several owners: a graph node belongs to many edges, a shared config to many parts. For those there is <code>Rc</code> (Reference Counted).'},
  {scene: {t: 'Rc: the count goes up and down, Drop at zero', w: 600, h: 260, code: `let a = Rc::new(String::from("TV"));
let b = Rc::clone(&a);
{ let c = Rc::clone(&a); }
drop(a);
drop(b);`, frames: [
   F(0, '<code>Rc::new</code> makes a box on the heap: the value plus two counters (strong, weak). strong = 1.', [B('a', 30, 40, 130, 46, 'a', 's', 'Rc'), A('pa', 160, 63, 340, 100, 's'), B('h', 340, 60, 230, 110, '"TV"', 'r', 'Heap: strong=1'), T('n', 455, 200, 'strong_count = 1', 'y', 16, 'middle')]),
   F(1, '<code>Rc::clone</code> copies no data! It only increases the count and hands out a new pointer. Very cheap.', [B('a', 30, 40, 130, 46, 'a', 's'), B('b', 30, 110, 130, 46, 'b', 's'), A('pa', 160, 63, 340, 100, 's'), A('pb', 160, 133, 340, 120, 's'), B('h', 340, 60, 230, 110, '"TV"', 'r', 'Heap: strong=2'), T('n', 455, 200, 'strong_count = 2', 'y', 16, 'middle')]),
   F(2, 'In the inner scope c arrives (3); at the end of the scope c\'s Drop decreases the count (2). The value is untouched.', [B('a', 30, 40, 130, 46, 'a', 's'), B('b', 30, 110, 130, 46, 'b', 's'), B('c', 30, 180, 130, 46, 'c (gone)', 'm', '', .35), A('pa', 160, 63, 340, 100, 's'), A('pb', 160, 133, 340, 120, 's'), B('h', 340, 60, 230, 110, '"TV"', 'r', 'Heap: strong=2'), T('n', 455, 200, '3 → 2', 'y', 16, 'middle')]),
   F(3, 'a is dropped: count 1. b is still watching, so the TV stays on.', [B('a', 30, 40, 130, 46, 'a (gone)', 'm', '', .35), B('b', 30, 110, 130, 46, 'b', 's'), A('pb', 160, 133, 340, 120, 's'), B('h', 340, 60, 230, 110, '"TV"', 'r', 'Heap: strong=1'), T('n', 455, 200, 'strong_count = 1', 'y', 16, 'middle')]),
   F(4, 'The last owner b is gone: count 0 → now the String really is dropped and the heap freed. "The last one out turns off the lights."', [B('b', 30, 110, 130, 46, 'b (gone)', 'm', '', .35), B('h', 340, 60, 230, 110, 'freed', 'm', 'strong=0', .35), T('n', 455, 200, 'Drop! ✓', 'g', 18, 'middle')])
  ]}},
  {code: 'rc1.rs', t: 'A shared list with Rc'},
  {h2: 'Interior mutability: changing things through &self'},
  {p: 'Rc only gives shared (<code>&amp;</code>) access: you can\'t change the value. But sometimes shared things need to change too. The solution: types that check the borrowing rules <b>at run time</b>.'},
  {table: [['Type', 'Holds', 'How it changes', 'If you get it wrong'], ['<code>Cell&lt;T&gt;</code>', 'Copy types (usually)', '<code>get()</code> / <code>set()</code>: copies values, never hands out references', 'No way to get it wrong'], ['<code>RefCell&lt;T&gt;</code>', 'Any T', '<code>borrow()</code> / <code>borrow_mut()</code>: counted at run time', '<b>panic</b>: already borrowed'], ['<code>Mutex&lt;T&gt;</code>', 'Any T, thread-safe', '<code>lock()</code>', 'It waits (Part 7)'], ['<code>OnceCell&lt;T&gt;</code>', 'Set once', '<code>get_or_init()</code>', 'A second set fails']]},
  {code: 'rc2.rs', t: 'Cell, RefCell, Rc<RefCell<T>>, and a run-time panic'},
  {lab: 'pointer'},
  {h2: 'Cycles and Weak'},
  {scene: {t: 'A reference cycle: the count never reaches zero', w: 600, h: 240, frames: [
   F(-1, 'a and b are two Rc nodes. a points at b.', [B('a', 60, 80, 160, 60, 'a', 's', 'strong=1'), B('b', 380, 80, 160, 60, 'b', 's', 'strong=2'), A('ab', 220, 100, 380, 100, 's')]),
   F(-1, 'Now b → a is added too (through a RefCell). Both have strong=2.', [B('a', 60, 80, 160, 60, 'a', 's', 'strong=2'), B('b', 380, 80, 160, 60, 'b', 's', 'strong=2'), A('ab', 220, 100, 380, 100, 's'), A('ba', 380, 125, 220, 125, 'r')]),
   F(-1, 'main ends: the variables a and b are dropped, and each count goes 2 → 1. But it never reaches zero! They hold on to each other, so the memory will never be freed. This is a <b>memory leak</b> (considered "safe" in Rust, but bad).', [B('a', 60, 80, 160, 60, 'node A', 'r', 'strong=1 😱'), B('b', 380, 80, 160, 60, 'node B', 'r', 'strong=1 😱'), A('ab', 220, 100, 380, 100, 'r'), A('ba', 380, 125, 220, 125, 'r')]),
   F(-1, 'The fix: make one of the arrows <b>Weak</b>. A Weak doesn\'t increase the strong count, so it claims no ownership. To use it, call <code>upgrade()</code> → <code>Option&lt;Rc&gt;</code> (None if the value has died). The rule: parent → child = Rc, child → parent = Weak.', [B('a', 60, 80, 160, 60, 'parent', 's', 'strong=1'), B('b', 380, 80, 160, 60, 'child', 's', 'strong=1'), A('ab', 220, 100, 380, 100, 's'), A('ba', 380, 125, 220, 125, 'm'), T('w', 300, 170, 'Weak (doesn\'t raise the count)', 'm', 14, 'middle'), T('ok', 300, 215, 'everything will be dropped properly ✓', 'g', 16, 'middle')])
  ]}},
  {code: 'rc3.rs', t: 'A parent-child tree with Weak'},
  {warn: '1. <code>Rc</code> isn\'t thread-safe (its counter is an ordinary number). Try sending it to a thread and you get: <code>Rc&lt;…&gt; cannot be sent between threads safely</code>. Use <code>Arc</code> instead (Part 7).<br>2. Calling <code>borrow()</code> while holding a <code>borrow_mut()</code> on a <code>RefCell</code> compiles, but panics at run time. Keep guards in scopes as small as possible; to try safely, use <code>try_borrow_mut()</code>.<br>3. <code>Rc&lt;RefCell&lt;T&gt;&gt;</code> shouldn\'t be your first choice: it mostly shows up when copying designs from other languages. An index-based design (<code>Vec&lt;Node&gt;</code> + <code>usize</code> ids) is often simpler and faster.'},
  {deep: '<p>Rc\'s heap box (<code>RcBox</code>) = strong count + weak count + the value. <code>Rc::clone</code> just does strong += 1 (not atomic, so it is faster than Arc). When strong reaches zero the value is dropped, but the box\'s memory stays while weak > 0 (so that a Weak can safely report "it has died"). <code>Rc::try_unwrap</code> returns the value if you are the last owner; <code>Rc::make_mut</code> is clone-on-write: if you are the only owner it changes the value directly, otherwise it copies.</p><p>At the root of all interior mutability is <code>UnsafeCell&lt;T&gt;</code>: the only legal way to get a <code>*mut T</code> from a <code>&amp;T</code>. When the compiler sees an UnsafeCell it drops the assumption "&amp; means immutable". A <code>RefCell</code> keeps an isize inside: positive = how many are reading, -1 = one is writing; the Drop of the <code>Ref</code>/<code>RefMut</code> guards restores the count. Cell and RefCell are <code>!Sync</code>: they can\'t be shared between threads.</p>'}
 ],
 prac: {q: '<p>Model a small social network: <code>struct User { name: String, friends: RefCell&lt;Vec&lt;Weak&lt;User&gt;&gt;&gt; }</code>, with users in <code>Rc&lt;User&gt;</code>. <code>befriend(a, b)</code> makes the two friends of each other (with Weak, so there is no cycle). When a user is dropped, they should show up as "deleted" in the other\'s friend list.</p>', sol: 'rc_prac.rs'},
 quiz: [
  {q: 'What does Rc::clone do?', o: ['A deep copy of the data', 'Only increases the count', 'Moves the value', 'Creates a thread'], a: 1, e: 'Very cheap.'},
  {q: 'Two borrow_mut on a RefCell at once?', o: ['Compile error', 'Run-time panic', 'It works', 'Deadlock'], a: 1, e: 'The rules are checked at run time.'},
  {q: 'To break a reference cycle?', o: ['Box', 'Weak', 'Cell', 'clone'], a: 1, e: 'Weak doesn\'t raise the count.'},
  {q: 'To get the value from a Weak?', o: ['*w', 'w.upgrade() → Option<Rc>', 'w.get()', 'w.borrow()'], a: 1, e: 'None if the value has died.'},
  {q: 'Can an Rc be sent to a thread?', o: ['Yes', 'No, you need Arc'], a: 1, e: 'Rc is !Send.'}
 ]
});

CH.push({
 id: 'layout', p: 6, t: 'Memory layout: counting the bytes', en: 'Memory layout', lv: 3, min: 25,
 kid: '<p>You are packing clothes into a suitcase. Put the big things in first and it takes less room; pack it any old way and gaps are left here and there. Computer memory works the same way! Every type has a "regular size" (alignment), and Rust cleverly arranges the fields to save space.</p>',
 goals: ['size_of and align_of', 'Why padding happens, and how Rust arranges fields', 'The size of enums and niche optimization', 'Fat pointers: &[T], &str, &dyn Trait', 'ZSTs: zero-byte types', 'When to use #[repr(C)]'],
 b: [
  {lab: 'sizes'},
  {code: 'layout1.rs', t: 'Measuring everything with size_of (real results on a 64-bit machine)'},
  {scene: {t: 'Padding: field order changes the size (with repr(C))', w: 600, h: 250, frames: [
   F(-1, '<code>#[repr(C)] struct A { a: u8, b: u32, c: u8 }</code> must keep the written order, like C. A u32 must sit at an address that is a multiple of 4 (alignment 4).', [T('l', 20, 30, 'byte: 0 1 2 3 4 5 6 7 8 9 10 11', 'm', 13), B('a', 20, 50, 40, 46, 'a', 's'), B('p1', 60, 50, 120, 46, 'gap ×3', 'm', '', .5), B('b', 180, 50, 160, 46, 'b: u32', 'g'), B('c', 340, 50, 40, 46, 'c', 's'), B('p2', 380, 50, 120, 46, 'gap ×3', 'm', '', .5), T('t', 20, 140, '12 bytes in total, and 6 of them wasted!', 'r', 16)]),
   F(-1, 'Why padding at the end too? Because a struct\'s size must be a multiple of its alignment (4); otherwise in an array the next element\'s b would land at the wrong address.', [B('a', 20, 50, 40, 46, 'a', 's'), B('p1', 60, 50, 120, 46, 'gap', 'm', '', .5), B('b', 180, 50, 160, 46, 'b', 'g'), B('c', 340, 50, 40, 46, 'c', 's'), B('p2', 380, 50, 120, 46, 'gap', 'y', 'for arrays'), T('t', 20, 140, '[A; 2] → the second starts at address 12 (a multiple of 4) ✓', 'y', 14)]),
   F(-1, 'An ordinary Rust struct (<code>repr(Rust)</code>): the compiler may arrange the fields itself, biggest first: b, a, c. Now it is only 8 bytes!', [B('b', 20, 50, 160, 46, 'b: u32', 'g'), B('a', 180, 50, 40, 46, 'a', 's'), B('c', 220, 50, 40, 46, 'c', 's'), B('p2', 260, 50, 80, 46, 'gap ×2', 'm', '', .5), T('t', 20, 140, '8 bytes in total: 33% smaller ✓', 'g', 16), T('t2', 20, 175, 'so in Rust the memory order of fields isn\'t guaranteed', 'm', 13)])
  ]}},
  {h2: 'Niche optimization'},
  {p: 'Some types have bit patterns that are never valid: a reference is never null (0), a <code>bool</code> is only 0 or 1, a <code>char</code> is never above 0x10FFFF, a <code>NonZeroU32</code> is never 0. Enums use this "invalid space" (the niche) to mark their variant, so no separate tag byte is needed. That is why <code>Option&lt;&amp;T&gt;</code> = 8 bytes, <code>Option&lt;Box&lt;T&gt;&gt;</code> = 8, <code>Option&lt;bool&gt;</code> = 1. As efficient as C\'s null pointer, but safe!'},
  {code: 'layout2.rs', t: 'Niches, fat pointers, ZSTs, repr'},
  {table: [['Type', 'Size (64-bit)', 'Why'], ['<code>&amp;T</code>, <code>Box&lt;T&gt;</code>', '8', 'One address'], ['<code>&amp;[T]</code>, <code>&amp;str</code>', '16', 'Address + length (fat)'], ['<code>&amp;dyn Trait</code>', '16', 'Address + vtable (fat)'], ['<code>String</code>, <code>Vec&lt;T&gt;</code>', '24', 'Address + capacity + length'], ['<code>Option&lt;Box&lt;T&gt;&gt;</code>', '8', 'Niche: null = None'], ['<code>Option&lt;u64&gt;</code>', '16', 'No niche → tag + padding'], ['<code>()</code>, empty struct', '0', 'ZST'], ['<code>Result&lt;u32, ()&gt;</code>', '8', 'Tag 4 + value 4']]},
  {tip: 'If one variant of a big enum is much larger than the others, every variant takes that size. When you see Clippy\'s <code>large_enum_variant</code> warning, put the big variant\'s data in a <code>Box</code>.', tt: 'Performance tip'},
  {deep: '<p><code>#[repr(C)]</code> guarantees a C-like layout, which is required for FFI. <code>#[repr(u8)]</code> sets the type of an enum\'s tag. <code>#[repr(transparent)]</code> gives a one-field wrapper the same layout as the inner type (for newtypes in FFI). <code>#[repr(packed)]</code> removes padding, but taking references to unaligned fields is forbidden. <code>#[repr(align(64))]</code> gives cache-line alignment, to avoid false sharing between threads.</p><p>ZSTs (zero-sized types) like <code>()</code>, <code>PhantomData</code> and unit structs get no memory at all: a <code>HashMap&lt;K, ()&gt;</code> is effectively a HashSet, and a <code>Vec&lt;()&gt;</code> is just a counter. To debug layouts, use <code>-Zprint-type-sizes</code> on nightly, or <code>std::mem::offset_of!(Struct, field)</code> (stable).</p>'}
 ],
 prac: {q: '<p>Guess, then check with <code>size_of</code>: (1) <code>(u8, u64, u8)</code> (2) <code>Option&lt;char&gt;</code> (3) <code>Option&lt;Option&lt;bool&gt;&gt;</code> (4) <code>[u16; 3]</code> (5) <code>enum E { A(u8), B(u64) }</code> (6) <code>Option&lt;String&gt;</code>. Where did a niche come into play?</p>', sol: 'layout_prac.rs'},
 quiz: [
  {q: 'The size of &str?', o: ['8', '16', '24', '4'], a: 1, e: 'Address + length.'},
  {q: 'How many bytes is Option<&T>?', o: ['9', '16', '8', '1'], a: 2, e: 'Niche: null = None.'},
  {q: 'Why does Rust arrange struct fields itself?', o: ['To look nice', 'To reduce padding', 'Safety', 'It doesn\'t'], a: 1, e: 'Not with repr(C).'},
  {q: 'What does a struct need for FFI?', o: ['#[derive(C)]', '#[repr(C)]', 'unsafe', 'Box'], a: 1, e: 'It guarantees C\'s layout.'}
 ]
});
