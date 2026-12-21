/* Part 2: Ownership */
CH.push({
 id: 'stackheap', p: 2, t: 'Two rooms of memory: the stack and the heap', en: 'Stack vs Heap', lv: 1, min: 20,
 kid: '<p>On your desk there is a <b>pile</b> of books. A new book goes on top, and when you take one you also take it from the top. Very quick! That is the <b>stack</b>.</p><p>But a huge globe or a big toy box won\'t fit on the desk, so you keep it in the <b>storeroom</b>. In the storeroom you have to find a free spot, and you leave a note on your desk: "the globe is on shelf 3 in the storeroom". The storeroom is the <b>heap</b>, and the note is a <b>pointer</b>.</p>',
 goals: ['What the stack is, and why it is so fast', 'What the heap is, and when you need it', 'Pointers: the address on the stack, the data on the heap', 'Which types live where', 'What happens when a scope ends'],
 b: [
  {h2: 'Two places, two sets of rules'},
  {cmp: [['The stack', '<ul><li>Like a pile of books: last in, first out (LIFO).</li><li>Very fast: only one marker (the stack pointer) moves up and down.</li><li>Only for data whose size is <b>known at compile time</b>: <code>i32</code>, <code>f64</code>, <code>bool</code>, <code>char</code>, arrays, tuples.</li><li>When a function ends, its whole part is removed automatically.</li></ul>'], ['The heap', '<ul><li>Like a big storeroom: things of any size, at any time.</li><li>A bit slower: a free spot must be found (allocation) and the address remembered.</li><li>For data whose size <b>can change at run time</b>: <code>String</code>, <code>Vec</code>, <code>HashMap</code>, <code>Box</code>.</li><li>Someone must give it back when done; in Rust that job is done by <b>ownership</b>.</li></ul>']]},
  {scene: {t: 'The memory life of a function', w: 600, h: 290, code: `fn main() {
    let n = 5;
    let flag = true;
    let name = String::from("Rina");
    let nums = vec![10, 20, 30];
    println!("{} {:?}", name, nums);
}`, frames: [
   F(0, 'main starts. A space (a frame) for main is created on the stack. The heap is still empty.', [T('ls', 20, 24, 'Stack', 'r', 16), T('lh', 330, 24, 'Heap', 's', 16), B('fr', 14, 36, 290, 244, '', 'm', 'main\'s frame', .35)]),
   F(1, '<code>n = 5</code>: an i32, exactly 4 bytes, known at compile time. So it goes straight on the stack.', [T('ls', 20, 24, 'Stack', 'r', 16), T('lh', 330, 24, 'Heap', 's', 16), B('fr', 14, 36, 290, 244, '', 'm', 'main\'s frame', .35), B('n', 30, 220, 250, 44, 'n = 5', 'r', 'i32 · 4 bytes')]),
   F(2, '<code>flag = true</code>: a bool, 1 byte. Also on the stack, above n.', [T('ls', 20, 24, 'Stack', 'r', 16), T('lh', 330, 24, 'Heap', 's', 16), B('fr', 14, 36, 290, 244, '', 'm', 'main\'s frame', .35), B('n', 30, 220, 250, 44, 'n = 5', 'r', 'i32 · 4 bytes'), B('f', 30, 168, 250, 44, 'flag = true', 'r', 'bool · 1 byte')]),
   F(3, '<code>String::from("Rina")</code>: this text may grow or shrink later, so its letters go on the <b>heap</b>. Only a small card stays on the stack: the address (ptr), the length (len) and the capacity (cap), 24 bytes in total.', [T('ls', 20, 24, 'Stack', 'r', 16), T('lh', 330, 24, 'Heap', 's', 16), B('fr', 14, 36, 290, 244, '', 'm', 'main\'s frame', .35), B('n', 30, 220, 250, 44, 'n = 5', 'r', 'i32 · 4 bytes'), B('f', 30, 168, 250, 44, 'flag = true', 'r', 'bool · 1 byte'), B('s', 30, 108, 250, 52, 'name', 'r', 'ptr · len 4 · cap 4'), B('hs', 340, 108, 230, 48, 'R i n a', 's'), A('as', 280, 134, 340, 132, 's')]),
   F(4, '<code>vec![10, 20, 30]</code>: a Vec also lives on the heap. The same kind of card (ptr, len, cap) on the stack; the real numbers on the heap.', [T('ls', 20, 24, 'Stack', 'r', 16), T('lh', 330, 24, 'Heap', 's', 16), B('fr', 14, 36, 290, 244, '', 'm', 'main\'s frame', .35), B('n', 30, 220, 250, 44, 'n = 5', 'r', 'i32 · 4 bytes'), B('f', 30, 168, 250, 44, 'flag = true', 'r', 'bool · 1 byte'), B('s', 30, 108, 250, 52, 'name', 'r', 'ptr · len 4 · cap 4'), B('v', 30, 48, 250, 52, 'nums', 'r', 'ptr · len 3 · cap 3'), B('hs', 340, 108, 230, 48, 'R i n a', 's'), B('hv', 340, 48, 230, 48, '10 20 30', 's'), A('as', 280, 134, 340, 132, 's'), A('av', 280, 74, 340, 72, 's')]),
   F(5, 'Prints <code>Rina [10, 20, 30]</code>. println! looks at the card on the stack and goes to the heap to read the real data.', [T('ls', 20, 24, 'Stack', 'r', 16), T('lh', 330, 24, 'Heap', 's', 16), B('fr', 14, 36, 290, 244, '', 'm', 'main\'s frame', .35), B('n', 30, 220, 250, 44, 'n = 5', 'r', 'i32 · 4 bytes'), B('f', 30, 168, 250, 44, 'flag = true', 'r', 'bool · 1 byte'), B('s', 30, 108, 250, 52, 'name', 'r', 'ptr · len 4 · cap 4'), B('v', 30, 48, 250, 52, 'nums', 'r', 'ptr · len 3 · cap 3'), B('hs', 340, 108, 230, 48, 'R i n a', 'g'), B('hv', 340, 48, 230, 48, '10 20 30', 'g'), A('as', 280, 134, 340, 132, 's'), A('av', 280, 74, 340, 72, 's'), T('o', 455, 220, 'Rina [10, 20, 30]', 'g', 16, 'middle')]),
   F(6, '<code>}</code>: main ends. Rust calls <code>drop</code> for nums and name in reverse order (last created, first dropped): the heap memory is given back. Then the whole stack frame disappears in one go. No leaks, nothing freed twice.', [T('ls', 20, 24, 'Stack', 'r', 16), T('lh', 330, 24, 'Heap', 's', 16), T('d', 300, 160, 'all memory given back ✓', 'g', 19, 'middle')])
  ]}},
  {h2: 'Which types live where'},
  {table: [['Type', 'On the stack', 'On the heap'], ['<code>i32</code>, <code>f64</code>, <code>bool</code>, <code>char</code>', 'The whole value', 'Nothing'], ['<code>[i32; 4]</code>, <code>(i32, f64)</code>', 'The whole value', 'Nothing'], ['A <code>&amp;str</code> literal <code>"hi"</code>', 'Address + length', 'Nothing: the text lives inside the program file'], ['<code>String</code>', 'ptr + len + cap (24 bytes)', 'The characters'], ['<code>Vec&lt;T&gt;</code>', 'ptr + len + cap (24 bytes)', 'The elements'], ['<code>Box&lt;T&gt;</code>', 'One address (8 bytes)', 'The T']]},
  {tip: '"The heap is slow" doesn\'t mean you should avoid it. Allocate once and use it many times and the cost is negligible. The trouble comes from making new Strings/Vecs over and over inside a loop: then make one, <code>clear()</code> it and reuse it.', tt: 'Performance tip'},
  {deep: '<p>Every thread has its own stack (usually 8 MB for the main thread, 2 MB for new threads). Going past the stack\'s limit is a <b>stack overflow</b>: Rust then shuts the program down safely using a guard page. A huge array on the stack (like <code>[0u8; 10_000_000]</code>) can cause this; use <code>vec![0u8; 10_000_000]</code> or a <code>Box</code> instead.</p><p>Heap allocation is done by an <b>allocator</b> (the system\'s malloc by default). With <code>#[global_allocator]</code> you can plug in mimalloc/jemalloc, which noticeably speeds up allocation-heavy programs. Because of the CPU cache, data that sits side by side (a Vec\'s elements) is much faster to read, which is why a Vec is almost always faster than a linked list.</p>'}
 ],
 quiz: [
  {q: 'Which one keeps data on the heap?', o: ['i32', 'bool', 'String', '[u8; 4]'], a: 2, e: 'A String\'s characters are on the heap.'},
  {q: 'Why is the stack fast?', o: ['It is bigger', 'Only one pointer moves up and down', 'It is newer than the heap', 'It has a GC'], a: 1, e: 'No need to search for space.'},
  {q: 'What is in the stack part of a String?', o: ['The whole text', 'ptr, len, cap', 'Only the length', 'Nothing'], a: 1, e: 'A 24-byte card.'},
  {q: 'What happens to heap memory when the scope ends?', o: ['It stays', 'Rust drops it and gives it back automatically', 'A GC frees it later', 'The program crashes'], a: 1, e: 'By the ownership rules.'}
 ]
});

CH.push({
 id: 'ownership', p: 2, t: 'Ownership: move, copy, clone', en: 'Ownership', lv: 1, min: 30,
 kid: '<p>You have a red ball. The ball is yours: you are its <b>owner</b>. Now you <b>give</b> the ball to Rony. Rony owns it now, and you no longer have it! Even if you say "let me play with my ball", you can\'t. That is a <b>move</b>.</p><p>But if you buy another identical ball (which costs money), you both have a ball. That is a <b>clone</b>. And a picture of a chocolate can be photocopied as many times as you like: small, cheap things get <b>copied</b> like that.</p><p>When the game is over, whoever has the ball puts it away (drop). A ball can\'t be put away twice, so there can never be two owners at once!</p>',
 goals: ['The three rules of ownership', 'Move: why s1 becomes invalid', 'Copy types and Clone', 'Passing to and returning from functions', 'Drop: automatic clean-up at the end of a scope'],
 b: [
  {h2: 'Three rules: the foundation of all of Rust'},
  {ol: ['Every value in Rust has <b>one owner</b>: a variable.', 'There can only be <b>one</b> owner at a time.', 'When the owner goes out of its scope (<code>{ }</code>), the value is <b>dropped</b> (its memory is given back).']},
  {h2: 'Move, clone and copy, animated'},
  {scene: window.HERO_SCENE},
  {p: 'Why does Rust move instead of keeping two references like other languages? Because of rule 3: the owner drops the value at the end of its scope. If s1 and s2 were both owners, both would try to give back the same heap memory: a <b>double free</b>, one of C/C++\'s notorious security bugs. So Rust invalidates s1, and it knows this at compile time.'},
  {code: 'own1.rs', t: 'Move, clone, copy'},
  {h2: 'What happens when you pass it to a function'},
  {scene: {t: 'Ownership goes into a function, and comes out of one', w: 600, h: 260, code: `fn take(s: String) {
    println!("{}", s);
}
fn give() -> String {
    String::from("new")
}
fn main() {
    let a = String::from("hello");
    take(a);
    let b = give();
}`, frames: [
   F(7, 'In main, <b>a</b> is the owner of "hello" on the heap.', [T('ls', 20, 22, 'Stack', 'r', 15), T('lh', 360, 22, 'Heap', 's', 15), B('a', 20, 190, 220, 50, 'a (main)', 'r', 'ptr · len · cap'), B('h1', 360, 190, 210, 46, 'hello', 's'), A('x1', 240, 215, 360, 213, 's')]),
   F(8, '<code>take(a)</code>: passing a to a function means giving away ownership (a move). take\'s parameter <b>s</b> is now the owner; main\'s a is invalid.', [T('ls', 20, 22, 'Stack', 'r', 15), T('lh', 360, 22, 'Heap', 's', 15), B('a', 20, 190, 220, 50, 'a (main)', 'm', 'moved', .4), B('s', 20, 120, 220, 50, 's (take)', 'y', 'ptr · len · cap'), B('h1', 360, 190, 210, 46, 'hello', 's'), A('x2', 240, 145, 360, 205, 's')]),
   F(1, 'take prints "hello" and ends. <b>s goes out of scope → drop!</b> The "hello" memory is freed. Now main has nothing.', [T('ls', 20, 22, 'Stack', 'r', 15), T('lh', 360, 22, 'Heap', 's', 15), B('a', 20, 190, 220, 50, 'a (main)', 'm', 'moved', .4), T('dr', 465, 215, 'drop ✓', 'g', 16, 'middle')]),
   F(9, '<code>give()</code> makes "new" on the heap and returns it: ownership leaves the function and arrives in main\'s <b>b</b>. Returning is a move too.', [T('ls', 20, 22, 'Stack', 'r', 15), T('lh', 360, 22, 'Heap', 's', 15), B('a', 20, 190, 220, 50, 'a (main)', 'm', 'moved', .4), B('b', 20, 60, 220, 50, 'b (main)', 'g', 'ptr · len · cap'), B('h2', 360, 60, 210, 46, 'new', 'g'), A('x3', 240, 85, 360, 83, 'g')]),
   F(10, 'main ends: b is dropped. a was already moved, so there is nothing to do for it. Every piece of memory was given back exactly once.', [T('d', 300, 140, 'all clean ✓', 'g', 20, 'middle')])
  ]}},
  {code: 'own2.rs', t: 'Functions and ownership'},
  {p: 'Passing ownership in and getting it back every time is a hassle: look at <code>calculate_length</code> above, which needs a tuple just to hand the String back. The solution to this is the next chapter: <b>borrowing</b>.'},
  {h2: 'Copy types'},
  {p: 'Types that live entirely on the stack and are cheap to copy get the <b>Copy</b> trait: all integers and floats, <code>bool</code>, <code>char</code>, tuples and arrays made only of these, and shared references <code>&amp;T</code>. For these, <code>let b = a;</code> makes a bit-for-bit copy and a stays valid.'},
  {warn: '<b>error[E0382]: borrow of moved value</b> is the error beginners see most. There are three ways to fix it: (1) if you only want to read, pass a reference <code>&amp;a</code>; (2) if you really need two copies, use <code>a.clone()</code>; (3) reorder the code so a isn\'t used after the move. Sprinkling <code>.clone()</code> everywhere to silence the error is a bad habit: it makes the program slower.'},
  {deep: '<p>A move is really a <b>shallow memcpy</b>: the 24 bytes on the stack are copied, and the compiler marks the old variable as "moved". There is no run-time cost, and the optimizer often removes the copy too. When a move is conditional (as in <code>if x { drop(a) }</code>), the compiler keeps a hidden "drop flag" so the value is dropped at the end of the scope only when needed.</p><p>A type can be Copy only if all its parts are Copy and it doesn\'t implement <code>Drop</code>, because if it is responsible for dropping something, copying it means a double free. You can write <code>#[derive(Clone, Copy)]</code> on your own struct if it meets those conditions. <code>Clone</code> is explicit and possibly expensive, <code>Copy</code> is implicit and cheap: Rust deliberately keeps expensive operations visible in the code.</p><p>You can drop something early with <code>std::mem::drop(x)</code> (it just takes ownership and does nothing!). <code>std::mem::take</code>, <code>replace</code> and <code>swap</code> let you take a value out through a mutable reference without a move.</p>'}
 ],
 prac: {q: '<p>The code below doesn\'t compile. Fix it in three different ways (with clone, with a reference, and by changing the order):</p><div class="term">fn shout(s: String) { println!("{}!!!", s.to_uppercase()); }\nfn main() {\n    let word = String::from("rust");\n    shout(word);\n    println!("{}", word);\n}</div>', hint: 'For the reference version, shout\'s parameter must become &str.', sol: 'own_prac.rs'},
 quiz: [
  {q: 'let s2 = s1; (s1: String). What is s1 after this?', o: ['Valid, same text', 'Invalid (moved)', 'An empty String', 'A reference to s2'], a: 1, e: 'Ownership moved to s2.'},
  {q: 'Which type is Copy?', o: ['String', 'Vec<i32>', '(i32, bool)', 'Box<i32>'], a: 2, e: 'A tuple is Copy if all its parts are.'},
  {q: 'Why is a move needed?', o: ['For speed', 'To prevent a double free', 'For style', 'For the GC'], a: 1, e: 'Two owners would mean two drops.'},
  {q: 'Where does ownership go when a function returns a String?', o: ['It is deleted', 'To the caller', 'It is copied', 'It becomes global'], a: 1, e: 'Returning is a move too.'},
  {q: 'Which is true about clone()?', o: ['It is free', 'It copies everything including heap data, at a cost', 'It only copies the stack part', 'It moves ownership'], a: 1, e: 'A deep copy.'}
 ]
});

CH.push({
 id: 'borrowing', p: 2, t: 'Borrowing and references: &T and &mut T', en: 'References & Borrowing', lv: 1, min: 30,
 kid: '<p>Think of a library. Many people can <b>read</b> a book at once (if a copy is on the table) and nobody bothers anyone. But if someone wants to <b>write</b> in the book (underline it, change a page), it has to be in their hands alone: the others can\'t read it meanwhile, or the text would change while they read!</p><p>Rust\'s rule is exactly this: <b>many people read at once, or one person writes, never both at the same time.</b> And when you borrow a book it still belongs to the library (ownership doesn\'t change).</p>',
 goals: ['References <code>&amp;</code> and dereferencing <code>*</code>', 'Immutable <code>&amp;T</code> and mutable <code>&amp;mut T</code>', 'The borrow checker\'s golden rule, and why', 'Non-Lexical Lifetimes (NLL)', 'Why dangling references are impossible'],
 b: [
  {h2: 'Lending: using something without owning it'},
  {code: 'borrow1.rs', t: 'Read with &T, change with &mut T'},
  {scene: {t: 'References in memory, drawn as arrows', w: 600, h: 260, code: `let mut s = String::from("hi");
let r1 = &s;
let r2 = &s;
println!("{} {}", r1, r2);
let m = &mut s;
m.push_str("!");
println!("{}", s);`, frames: [
   F(0, '<b>s</b> is the owner of "hi" on the heap.', [B('s', 20, 110, 200, 54, 's (owner)', 'r', 'ptr · len 2'), B('h', 400, 110, 180, 48, 'h i', 's'), A('hs', 220, 137, 400, 134, 's')]),
   F(1, '<b>r1 = &amp;s</b>: r1 is a reference, just an arrow pointing at s (an 8-byte address). Nothing was copied and ownership didn\'t change. r1 can only <b>read</b>.', [B('s', 20, 110, 200, 54, 's (owner)', 'r', 'ptr · len 2'), B('h', 400, 110, 180, 48, 'h i', 's'), A('hs', 220, 137, 400, 134, 's'), B('r1', 20, 20, 140, 44, 'r1: &s', 'g', 'read only'), A('a1', 90, 64, 90, 110, 'g')]),
   F(2, '<b>r2 = &amp;s</b>: another reading reference. You can have as many &amp;T as you like at once, because nobody is changing anything.', [B('s', 20, 110, 200, 54, 's (owner)', 'r', 'ptr · len 2'), B('h', 400, 110, 180, 48, 'h i', 's'), A('hs', 220, 137, 400, 134, 's'), B('r1', 20, 20, 140, 44, 'r1: &s', 'g', 'read only'), A('a1', 90, 64, 90, 110, 'g'), B('r2', 190, 20, 140, 44, 'r2: &s', 'g', 'read only'), A('a2', 250, 64, 170, 110, 'g')]),
   F(3, 'Both read it: <code>hi hi</code>. This is <b>the last use of r1 and r2</b>, so their borrow ends here (Non-Lexical Lifetimes).', [B('s', 20, 110, 200, 54, 's (owner)', 'r', 'ptr · len 2'), B('h', 400, 110, 180, 48, 'h i', 's'), A('hs', 220, 137, 400, 134, 's'), B('r1', 20, 20, 140, 44, 'r1: &s', 'm', 'done', .4), B('r2', 190, 20, 140, 44, 'r2: &s', 'm', 'done', .4), T('o', 490, 210, 'hi hi', 'g', 18, 'middle')]),
   F(4, '<b>m = &amp;mut s</b>: a writing reference. No &amp;s is alive any more, so this is valid. While m is alive, nobody else can even read s: m has exclusive access.', [B('s', 20, 110, 200, 54, 's (owner)', 'r', 'ptr · len 2'), B('h', 400, 110, 180, 48, 'h i', 's'), A('hs', 220, 137, 400, 134, 's'), B('m', 20, 20, 160, 44, 'm: &mut s', 'y', 'read + write'), A('am', 100, 64, 100, 110, 'y'), T('lk', 400, 40, 'locked for everyone else', 'x', 15)]),
   F(5, '<code>m.push_str("!")</code> changes the real data through m: the heap now holds "hi!". (If there hadn\'t been room, the String would have moved somewhere new, and any &amp;s holding the old address would point at dead memory. That is exactly why reading is forbidden while writing!)', [B('s', 20, 110, 200, 54, 's (owner)', 'r', 'ptr · len 3'), B('h', 400, 110, 180, 48, 'h i !', 'g'), A('hs', 220, 137, 400, 134, 's'), B('m', 20, 20, 160, 44, 'm: &mut s', 'y', 'read + write'), A('am', 100, 64, 100, 110, 'y')]),
   F(6, 'm is finished and the lock is released. Now s itself can read: <code>hi!</code>. s was the owner the whole time.', [B('s', 20, 110, 200, 54, 's (owner)', 'g', 'ptr · len 3'), B('h', 400, 110, 180, 48, 'h i !', 's'), A('hs', 220, 137, 400, 134, 's'), T('o', 490, 210, 'hi!', 'g', 18, 'middle')])
  ]}},
  {h2: 'The golden rule'},
  {cmp: [['At any one time, for one piece of data:', '<b>Either</b> any number of <code>&amp;T</code> (reading),<br><b>or</b> exactly one <code>&amp;mut T</code> (writing),<br>never both at once.'], ['And:', 'A reference can never outlive its owner (no dangling).<br>These two rules make <b>data races</b> and <b>use-after-free</b> impossible at compile time.']]},
  {lab: 'borrow'},
  {h2: 'Dereferencing: reaching the real value with *'},
  {code: 'borrow2.rs', t: 'The * operator and auto-deref'},
  {tip: 'In method calls (<code>r.len()</code>) and comparisons Rust dereferences for you, so most of the time you don\'t write <code>*</code>. You mainly need it to change a value through <code>&amp;mut</code>: <code>*count += 1</code>.'},
  {warn: 'The three most common errors and what they mean:<br><b>E0499</b> cannot borrow as mutable more than once: two &amp;mut at once.<br><b>E0502</b> cannot borrow as mutable because it is also borrowed as immutable: writing while someone is reading.<br><b>E0506/E0505</b> cannot assign/move out because it is borrowed: the owner itself wants to change or move the value during a borrow.<br>The fix is almost always to move the last use of the earlier reference before this point, or to split the work into a smaller scope.', tt: 'Learn the error codes'},
  {deep: '<p>At run time a reference is just a pointer: all the rules are checked at compile time, so the cost is zero. The borrow checker works on <b>MIR</b> (Mid-level IR, a control-flow graph): for each reference it records a "loan" and the points where it must be alive, then checks whether conflicting loans are alive at the same point. That is NLL. The next-generation checker <b>Polonius</b> will accept some safe patterns that are rejected today.</p><p><code>&amp;mut T</code> is a "unique reference": the compiler knows no other pointer refers to the same memory (no aliasing), so it can optimize aggressively, like C\'s <code>restrict</code>. The "shared XOR mutable" principle is the core of Rust\'s whole safety model; <code>RefCell</code> and <code>Mutex</code> (Parts 6–7) enforce the same rule at run time.</p><p>If you need two <code>&amp;mut</code> at once, split the data into separate parts: different fields of a struct can be borrowed separately (disjoint borrows), and for slices there is <code>split_at_mut</code>.</p>'}
 ],
 prac: {q: '<p>Write a function <code>add_exclamation(s: &amp;mut String)</code> and another <code>count_vowels(s: &amp;str) -&gt; usize</code> (counting a e i o u). Use both on the same String in main, then write a function <code>double_all(v: &amp;mut Vec&lt;i32&gt;)</code> that doubles every element of a <code>Vec&lt;i32&gt;</code>.</p>', hint: '<code>for x in v.iter_mut() { *x *= 2; }</code>', sol: 'borrow_prac.rs'},
 quiz: [
  {q: 'Which is valid at the same time?', o: ['Two &mut', 'One &T and one &mut', 'Five &T', 'Three &mut'], a: 2, e: 'Many readers or one writer.'},
  {q: 'Does a reference take ownership?', o: ['Yes', 'No, it only borrows', 'Only &mut does', 'Only when cloned'], a: 1, e: 'The owner doesn\'t change.'},
  {q: 'How do you add 1 through r: &mut i32?', o: ['r += 1', '*r += 1', '&r += 1', 'r.add(1)'], a: 1, e: 'You need to dereference.'},
  {q: 'Under NLL, when does a borrow end?', o: ['At the end of the scope', 'At its last use', 'At the end of the function', 'At drop'], a: 1, e: 'After the last use.'},
  {q: 'Why is reading forbidden while writing?', o: ['Speed', 'If writing moves the data, a reader would read dead memory', 'Style', 'No reason'], a: 1, e: 'For example when a String grows and moves somewhere new.'}
 ]
});

CH.push({
 id: 'slices', p: 2, t: 'Slices, and String vs &str', en: 'Slices', lv: 1, min: 20,
 kid: '<p>There is a long loaf of bread (a whole <code>String</code>). Instead of taking all of it, you point at two slices in the middle and say "this part". That is a <b>slice</b>. The loaf wasn\'t cut or copied; you only pointed with a finger at where it starts and where it ends.</p>',
 goals: ['What a slice is: a start address + a length', 'String slices <code>&amp;str</code> and array slices <code>&amp;[T]</code>', 'String vs &str: when to use which', 'Why function parameters should take &str/&[T]'],
 b: [
  {scene: {t: 'What &s[6..11] really is', w: 600, h: 230, code: `let s = String::from("hello world");
let hello = &s[0..5];
let world = &s[6..11];`, frames: [
   F(0, 's is the owner of 11 bytes on the heap: h e l l o, a space, w o r l d.', [B('s', 20, 150, 190, 56, 's: String', 'r', 'ptr · len 11 · cap 11')].concat('hello world'.split('').map((c, i) => B('c' + i, 230 + i * 33, 40, 31, 40, c === ' ' ? '␣' : c, 's', String(i)))).concat([A('as', 115, 150, 245, 82, 's', .1)])),
   F(1, '<code>&amp;s[0..5]</code> is a slice: just two numbers, the start address (byte 0) and the length 5. Nothing was copied!', [B('s', 20, 150, 190, 56, 's: String', 'r', 'ptr · len 11 · cap 11')].concat('hello world'.split('').map((c, i) => B('c' + i, 230 + i * 33, 40, 31, 40, c === ' ' ? '␣' : c, i < 5 ? 'g' : 's', String(i)))).concat([A('as', 115, 150, 245, 82, 's', .1), B('h', 250, 150, 150, 56, 'hello: &str', 'g', 'ptr · len 5'), A('ah', 325, 150, 246, 84, 'g')])),
   F(2, '<code>&amp;s[6..11]</code>: starting at byte 6, length 5 (11 − 6). Both slices borrow from s, so while they are alive s can\'t be changed (for example with <code>s.clear()</code>).', [B('s', 20, 150, 190, 56, 's: String', 'r', 'ptr · len 11 · cap 11')].concat('hello world'.split('').map((c, i) => B('c' + i, 230 + i * 33, 40, 31, 40, c === ' ' ? '␣' : c, i < 5 ? 'g' : i > 5 ? 'y' : 's', String(i)))).concat([A('as', 115, 150, 245, 82, 's', .1), B('h', 250, 150, 150, 56, 'hello: &str', 'g', 'ptr · len 5'), A('ah', 325, 150, 246, 84, 'g'), B('w', 420, 150, 160, 56, 'world: &str', 'y', 'ptr · len 5'), A('aw', 500, 150, 445, 84, 'y')]))
  ]}},
  {code: 'slices1.rs', t: 'String slices and array slices'},
  {h2: 'String vs &str'},
  {table: [['', '<code>String</code>', '<code>&amp;str</code>'], ['Ownership', 'Owns its data', 'Borrowed, only looks'], ['Can it change?', 'Yes (if mut): push, insert…', 'No'], ['Where it lives', 'On the heap', 'Anywhere: inside a String, inside the program (literals)'], ['Size (on the stack)', '24 bytes (ptr, len, cap)', '16 bytes (ptr, len)'], ['When', 'To store, return or build data', 'To read, and to take as a parameter']]},
  {tip: 'In function parameters, take <code>&amp;str</code> instead of <code>&amp;String</code>, and <code>&amp;[T]</code> instead of <code>&amp;Vec&lt;T&gt;</code>. Then you can pass Strings, literals and slices alike (a <code>&amp;String</code> converts to <code>&amp;str</code> automatically; this is called deref coercion).', tt: 'Best practice'},
  {warn: 'Be careful slicing non-English text! <code>&amp;"বাংলা"[0..1]</code> panics: <code>byte index 1 is not a char boundary</code>, because "ব" is 3 bytes. To work character by character use <code>.chars()</code>; for safe slicing use <code>.get(0..3)</code> (which returns an Option) or <code>char_indices()</code>. More in the Strings chapter.'},
  {deep: '<p>A slice is a <b>fat pointer</b>: it carries the length along with the pointer (16 bytes). <code>str</code> and <code>[T]</code> themselves are <b>dynamically sized types (DSTs)</b>: their size isn\'t known at compile time, so they always sit behind some pointer: <code>&amp;str</code>, <code>Box&lt;str&gt;</code>, <code>Rc&lt;[T]&gt;</code>. A string literal has type <code>&amp;\'static str</code>: the text lives in the read-only part of the binary.</p><p>All the forms of range: <code>[..]</code> the whole thing, <code>[2..]</code> from 2 to the end, <code>[..3]</code> from the start up to (not including) 3, <code>[1..=3]</code> from 1 to 3 inclusive. Useful slice methods: <code>split_at</code>, <code>chunks</code>, <code>windows</code>, <code>contains</code>, <code>starts_with</code>, <code>iter().position</code>, <code>binary_search</code>, <code>sort_unstable</code>.</p>'}
 ],
 prac: {q: '<p>Write <code>fn first_word(s: &amp;str) -&gt; &amp;str</code>, which returns the part up to the first space, and <code>fn middle(v: &amp;[i32]) -&gt; &amp;[i32]</code>, which returns the middle part without the first and last elements (an empty slice if there are fewer than 2).</p>', sol: 'slices_prac.rs'},
 quiz: [
  {q: 'How many bytes are in &s[2..5]?', o: ['2', '3', '5', '4'], a: 1, e: '5 − 2 = 3.'},
  {q: 'The type of the string literal "hi"?', o: ['String', "&'static str", 'char', '&String'], a: 1, e: 'Text stored inside the program.'},
  {q: 'Does a slice copy the data?', o: ['Yes', 'No, only an address and a length', 'Only for Strings', 'Only for arrays'], a: 1, e: 'A fat pointer.'},
  {q: 'Which is the most flexible parameter type?', o: ['String', '&String', '&str', 'Box<str>'], a: 2, e: 'It accepts every kind of text.'}
 ]
});

CH.push({
 id: 'lifetimes1', p: 2, t: 'Lifetimes: how long a reference lives', en: 'Lifetimes (intro)', lv: 2, min: 25,
 kid: '<p>You borrow a story book from a friend. But your friend goes home at 5 pm and takes the book along. If you want to read it at 6, can you? No! Something you borrowed can only be used while its real owner is still around.</p><p>In Rust, this "how long" of each reference is called its <b>lifetime</b>. The compiler keeps watch so nobody uses a borrowed thing after its owner has gone.</p>',
 goals: ['What a dangling reference is, and how Rust prevents it', 'Reading and writing lifetime annotations <code>\'a</code>', 'When annotations are needed and when they aren\'t (elision)', 'Keeping references in structs'],
 b: [
  {h2: 'The problem: pointing at dead data'},
  {scene: {t: 'Why this code doesn\'t compile', w: 600, h: 230, code: `let r;
{
    let x = 5;
    r = &x;
}
println!("{}", r);`, frames: [
   F(0, '<b>r</b> is declared, with no value yet. The bar at the top is r\'s lifetime.', [T('t1', 20, 30, "r's life ('a)", 's', 14), B('lr', 20, 40, 560, 22, '', 's', '', .9)]),
   F(2, 'In the inner block, <b>x = 5</b> is born. The bar below is x\'s life: only inside this block.', [T('t1', 20, 30, "r's life ('a)", 's', 14), B('lr', 20, 40, 560, 22, '', 's', '', .9), T('t2', 120, 110, "x's life ('b)", 'r', 14), B('lx', 120, 120, 240, 22, '', 'r', '', .9)]),
   F(3, '<b>r = &amp;x</b>: r now points at x.', [T('t1', 20, 30, "r's life ('a)", 's', 14), B('lr', 20, 40, 560, 22, '', 's', '', .9), T('t2', 120, 110, "x's life ('b)", 'r', 14), B('lx', 120, 120, 240, 22, '', 'r', '', .9), A('ax', 240, 62, 240, 120, 'g')]),
   F(4, 'The block ends: <b>x dies</b> (it is removed from the stack). But r still holds x\'s old address!', [T('t1', 20, 30, "r's life ('a)", 's', 14), B('lr', 20, 40, 560, 22, '', 's', '', .9), T('t2', 120, 110, 'x is dead', 'm', 14), B('lx', 120, 120, 240, 22, '', 'm', '', .3), A('ax', 240, 62, 240, 120, 'x'), T('q', 450, 140, 'r → ??? (dangling)', 'x', 16, 'middle')]),
   F(5, 'Using r would read dead memory. In C this happens silently (bugs/hacks). Rust\'s compiler sees that r\'s life (\'a) is longer than x\'s life (\'b) and stops it: <code>error[E0597]: `x` does not live long enough</code>.', [T('t1', 20, 30, "r's life ('a)", 's', 14), B('lr', 20, 40, 560, 22, '', 's', '', .9), T('t2', 120, 110, "x's life ('b): too short!", 'x', 14), B('lx', 120, 120, 240, 22, '', 'x', '', .9), T('er', 300, 200, 'E0597: x does not live long enough', 'x', 16, 'middle')])
  ]}},
  {h2: "When you have to write 'a"},
  {p: 'Most of the time the compiler works out lifetimes by itself. The trouble comes when a function <b>takes several references and returns one</b>: the compiler doesn\'t know which input the returned one came from, so it can\'t tell how long to keep it valid.'},
  {code: 'life1.rs', t: "longest<'a> and references in a struct"},
  {p: 'Read <code>fn longest&lt;\'a&gt;(x: &amp;\'a str, y: &amp;\'a str) -&gt; &amp;\'a str</code> as: "there is some span of time \'a during which both x and y are alive; the returned reference is valid for exactly that long." In practice \'a equals the <b>shorter</b> of the two lifetimes.'},
  {h3: 'Elision: when you don\'t need to write it'},
  {ol: ['Every reference parameter gets its own lifetime.', 'If there is exactly one reference input, output references get its lifetime, as in <code>fn first_word(s: &amp;str) -&gt; &amp;str</code>.', 'In a method with <code>&amp;self</code> or <code>&amp;mut self</code>, output references get self\'s lifetime.']},
  {warn: 'The biggest misconception: "writing <code>\'a</code> makes the variable live longer." No! A lifetime annotation doesn\'t change anyone\'s lifetime. It only tells the compiler how the lifetimes of different references <b>relate</b>, so it can check them. And don\'t put <code>\'static</code> everywhere when you see an error: the real fix is often to return an owned <code>String</code>.'},
  {deep: '<p>A lifetime is a special kind of generic parameter: a "region" instead of a type. For every reference, the compiler works out the points in the program where it must be alive, and checks constraints like <code>\'a: \'b</code> ("\'a is at least as long as \'b"). The advanced lifetimes chapter in Part 5 covers variance, the <code>T: \'static</code> bound and higher-ranked lifetimes (<code>for&lt;\'a&gt;</code>).</p>'}
 ],
 prac: {q: '<p>Write <code>fn shorter&lt;\'a&gt;(a: &amp;\'a str, b: &amp;\'a str) -&gt; &amp;\'a str</code>. Then make a <code>struct Book&lt;\'a&gt; { title: &amp;\'a str, author: &amp;\'a str }</code> with a method <code>fn summary(&amp;self) -&gt; String</code>.</p>', sol: 'life_prac.rs'},
 quiz: [
  {q: 'What is a dangling reference?', o: ['An empty String', 'A reference pointing at data that has been freed', '&mut', 'Box'], a: 1, e: 'It doesn\'t compile in Rust.'},
  {q: "What does writing 'a do?", o: ['Makes things live longer', 'Tells the compiler how lifetimes relate', 'Moves data to the heap', 'Nothing'], a: 1, e: 'It doesn\'t change any lifetime.'},
  {q: 'fn f(s: &str) -> &str: is an annotation needed?', o: ['Yes', 'No, elision rule 2', 'Only if pub', "'static is needed"], a: 1, e: 'There is only one input reference.'},
  {q: 'How long is the reference returned by longest(x, y) valid?', o: ['As long as x', 'As long as y', 'As long as the shorter-lived of the two', 'Forever'], a: 2, e: "'a covers both."}
 ]
});
