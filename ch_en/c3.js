/* Part 3: Your own types */
CH.push({
 id: 'structs', p: 3, t: 'Structs: your own data types', en: 'Structs', lv: 1, min: 22,
 kid: '<p>Think of a school ID card. One card holds a name, a roll number, a class and a blood group: all about one person, together. A <b>struct</b> is the design (the mould) for such a card. Once you have the mould you can make cards for as many students as you like, each with different details but the same boxes.</p>',
 goals: ['Defining a struct and creating instances', 'Reading and changing fields', 'Field init shorthand and struct update syntax <code>..</code>', 'Tuple structs, unit structs, newtypes', 'Printing with <code>#[derive(Debug)]</code>'],
 b: [
  {h2: 'Designing and using a struct'},
  {code: 'structs1.rs', t: 'Everything about structs'},
  {scene: {t: 'A struct in memory, and the hidden move in ..update syntax', w: 600, h: 260, code: `let u1 = User {
    name: String::from("Riya"),
    age: 12,
    active: true,
};
let u2 = User { age: 13, ..u1 };
println!("{}", u1.age);   // works
// println!("{}", u1.name); // error!`, frames: [
   F([0, 1, 2, 3, 4], '<b>u1</b>, a User. Its three fields sit side by side on the stack; the actual letters of name are on the heap.', [B('u1', 20, 30, 250, 170, '', 'r', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name → Heap', 'r'), B('a1', 34, 104, 222, 40, 'age = 12', 'r'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('h', 400, 58, 180, 40, 'Riya', 's'), A('ah', 256, 78, 400, 78, 's')]),
   F(5, '<code>User { age: 13, ..u1 }</code> means "a new age, take the rest from u1". age and active (Copy) are copied, but name (a String) is <b>moved</b> into u2!', [B('u1', 20, 30, 250, 170, '', 'r', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name (moved)', 'm', '', .4), B('a1', 34, 104, 222, 40, 'age = 12', 'r'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('u2', 300, 110, 270, 140, '', 'g', 'u2: User', .9), B('n2', 312, 136, 246, 32, 'name → Heap', 'g'), B('a2', 312, 172, 120, 32, 'age=13', 'g'), B('c2', 438, 172, 120, 32, 'active', 'g'), B('h', 400, 58, 180, 40, 'Riya', 's'), A('ah2', 435, 136, 470, 98, 'g')]),
   F(6, '<code>u1.age</code> can still be read: age was copied and u1 still has it.', [B('u1', 20, 30, 250, 170, '', 'r', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name (moved)', 'm', '', .4), B('a1', 34, 104, 222, 40, 'age = 12', 'g'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('u2', 300, 110, 270, 140, '', 'g', 'u2: User', .9), B('n2', 312, 136, 246, 32, 'name → Heap', 'g'), B('a2', 312, 172, 120, 32, 'age=13', 'g'), B('c2', 438, 172, 120, 32, 'active', 'g'), B('h', 400, 58, 180, 40, 'Riya', 's'), A('ah2', 435, 136, 470, 98, 'g'), T('o', 140, 240, 'output: 12', 'g', 16, 'middle')]),
   F(7, 'But <code>u1.name</code> is gone: this is called a <b>partial move</b>. u1\'s other fields can be used, just not name, and u1 as a whole can\'t be used any more. To keep all of u1, write <code>name: u1.name.clone()</code>.', [B('u1', 20, 30, 250, 170, '', 'm', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name (moved)', 'x', '', .9), B('a1', 34, 104, 222, 40, 'age = 12', 'r'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('u2', 300, 110, 270, 140, '', 'g', 'u2: User', .9), B('n2', 312, 136, 246, 32, 'name → Heap', 'g'), B('a2', 312, 172, 120, 32, 'age=13', 'g'), B('c2', 438, 172, 120, 32, 'active', 'g'), B('h', 400, 58, 180, 40, 'Riya', 's'), A('ah2', 435, 136, 470, 98, 'g'), T('o', 140, 240, 'E0382: borrow of moved value', 'x', 14, 'middle')])
  ]}},
  {h2: 'Three more kinds of struct'},
  {code: 'structs2.rs', t: 'Tuple structs, unit structs, newtypes'},
  {tip: 'The <b>newtype pattern</b>: <code>struct Meters(f64);</code> and <code>struct Feet(f64);</code> are both f64 inside but different types. Pass feet where meters are expected by mistake and it simply won\'t compile. One of NASA\'s Mars missions (Mars Climate Orbiter, 1999) was lost because of exactly this kind of unit mix-up!', tt: 'A small trick, big safety'},
  {warn: '1. To change one field of a struct, the whole instance must be <code>mut</code>: you can\'t make just one field mut.<br>2. Without <code>#[derive(Debug)]</code>, <code>{:?}</code> gives an error: <code>`User` doesn\'t implement `Debug`</code>.<br>3. Keeping references (<code>&amp;str</code>) in a struct needs lifetimes; at first it is easier to store an owned <code>String</code>.'},
  {deep: '<p>Rust <b>may reorder a struct\'s fields</b> in memory as it likes (big fields first, to reduce padding). To match C\'s layout (for FFI), <code>#[repr(C)]</code> keeps the written order. <code>std::mem::size_of::&lt;User&gt;()</code> shows the size; the memory layout chapter in Part 6 has the details.</p><p>A unit struct (<code>struct Marker;</code>) is zero bytes in size (a ZST): it takes no memory but carries information at the type level (for implementing traits, in the typestate pattern). Even a <code>Vec&lt;()&gt;</code> with a million elements needs no heap memory!</p>'}
 ],
 prac: {q: '<p>Make a <code>struct Book { title: String, author: String, pages: u32, available: bool }</code>. Create three books, set one book\'s <code>available</code> to false, and use update syntax to make another book by the same author. Print them all with <code>{:#?}</code>.</p>', sol: 'structs_prac.rs'},
 quiz: [
  {q: 'What do you need to change one field of a struct?', o: ['The field must be mut', 'The whole variable must be mut', 'pub', 'clone'], a: 1, e: 'Mutability belongs to the whole instance.'},
  {q: 'What is User { name, age }?', o: ['An error', 'Field init shorthand', 'A tuple', 'A macro'], a: 1, e: 'When the variable has the same name as the field.'},
  {q: 'What happens to u1 if ..u1 takes a String field?', o: ['Nothing', 'That field is moved (partial move)', 'Everything is copied', 'u1 is deleted'], a: 1, e: 'String isn\'t Copy.'},
  {q: 'What is struct Point(i32, i32);?', o: ['A tuple struct', 'A unit struct', 'An enum', 'An error'], a: 0, e: 'Unnamed fields, accessed with .0 and .1.'}
 ]
});

CH.push({
 id: 'methods', p: 3, t: 'Methods and impl blocks', en: 'Methods', lv: 1, min: 20,
 kid: '<p>Think of a toy robot. The robot has <b>data</b> (its colour, how much battery is left) and can also <b>do things</b> (walk, talk). The struct is the data, and the <b>methods</b> written in an <code>impl</code> block are the things it can do. <code>robot.walk()</code> means "robot, walk!"</p>',
 goals: ['Writing methods in an <code>impl</code> block', '<code>&amp;self</code>, <code>&amp;mut self</code>, <code>self</code>: three kinds of self', 'Associated functions and the <code>new()</code> constructor', 'What a method call really is (animation)'],
 b: [
  {code: 'methods1.rs', t: 'Every kind of method on Rectangle'},
  {scene: {t: 'rect.area() is really Rectangle::area(&rect)', w: 600, h: 220, code: `let mut rect = Rectangle::new(3, 4);
let a = rect.area();
rect.scale(2);
let t = rect.into_tuple();`, frames: [
   F(0, '<code>Rectangle::new(3, 4)</code> is an associated function (no self), called on the type name with <code>::</code>. It returns a new Rectangle.', [B('r', 30, 70, 200, 70, '3 × 4', 'r', 'rect')]),
   F(1, '<code>rect.area()</code>: the compiler turns this into <code>Rectangle::area(&amp;rect)</code>. area\'s <code>&amp;self</code> is a reading reference, so rect is untouched.', [B('r', 30, 70, 200, 70, '3 × 4', 'r', 'rect'), B('f', 340, 60, 220, 50, 'area(&self)', 'g', 'only reads'), A('a', 340, 95, 230, 105, 'g'), T('o', 450, 150, '→ 12', 'g', 18, 'middle')]),
   F(2, '<code>rect.scale(2)</code> = <code>Rectangle::scale(&amp;mut rect, 2)</code>. With <code>&amp;mut self</code> it changes its own fields. (That is why rect had to be <code>let mut</code>.)', [B('r', 30, 70, 200, 70, '6 × 8', 'y', 'rect (changed)'), B('f', 340, 60, 220, 50, 'scale(&mut self)', 'y', 'reads + changes'), A('a', 340, 95, 230, 105, 'y')]),
   F(3, '<code>rect.into_tuple()</code> takes <code>self</code> (no reference), which means it takes ownership! After the call, rect can\'t be used any more. Methods whose names start with <code>into_</code> usually work like this.', [B('r', 30, 70, 200, 70, 'moved', 'm', 'rect', .4), B('f', 340, 60, 220, 50, 'into_tuple(self)', 'x', 'takes ownership'), A('a', 230, 105, 340, 95, 'x'), T('o', 450, 150, 't = (6, 8)', 'g', 18, 'middle')])
  ]}},
  {table: [['First parameter', 'Really', 'Meaning', 'After the call'], ['<code>&amp;self</code>', '<code>self: &amp;Self</code>', 'I only read', 'The object is unchanged'], ['<code>&amp;mut self</code>', '<code>self: &amp;mut Self</code>', 'I change myself', 'It has changed'], ['<code>self</code>', '<code>self: Self</code>', 'I consume myself / convert', 'No longer usable'], ['none', '—', 'An associated function', 'Called as <code>Type::func()</code>']]},
  {tip: 'Common naming conventions: <code>new</code> to create, <code>into_*</code> to convert by consuming, <code>as_*</code> to convert by borrowing, <code>to_*</code> for an expensive copy, <code>is_*</code>/<code>has_*</code> when returning a bool. Getters are usually named after the field (<code>fn width(&amp;self)</code>, not <code>get_width</code>).', tt: 'Naming conventions'},
  {deep: '<p>In method calls Rust adds <code>&amp;</code>, <code>&amp;mut</code> or <code>*</code> automatically (auto-ref/auto-deref), so <code>rect.area()</code>, <code>(&amp;rect).area()</code> and <code>(&amp;&amp;rect).area()</code> are all the same. You can write several <code>impl</code> blocks for one type (common with trait impls). <code>Self</code> is an alias for the impl\'s type. self comes in more forms too: <code>self: Box&lt;Self&gt;</code>, <code>self: Rc&lt;Self&gt;</code>, <code>self: Pin&lt;&amp;mut Self&gt;</code> (in async).</p>'}
 ],
 prac: {q: '<p>Make a <code>struct BankAccount { owner: String, balance: u64 }</code> with the methods <code>new(owner)</code>, <code>deposit(&amp;mut self, amount)</code>, <code>withdraw(&amp;mut self, amount) -&gt; bool</code> (false if there isn\'t enough money), <code>balance(&amp;self) -&gt; u64</code>, and <code>close(self) -&gt; u64</code> (closes the account and returns what is left).</p>', sol: 'methods_prac.rs'},
 quiz: [
  {q: 'What does the compiler turn rect.area() into?', o: ['area(rect)', 'Rectangle::area(&rect)', 'rect::area()', 'area::rect()'], a: 1, e: 'Auto-ref.'},
  {q: 'What kind of thing is Rectangle::new(3, 4)?', o: ['A method', 'An associated function', 'A macro', 'A trait'], a: 1, e: 'It has no self.'},
  {q: 'After calling fn consume(self)?', o: ['The object is unchanged', 'The object is moved', 'The object becomes mut', 'It is copied'], a: 1, e: 'It takes ownership.'},
  {q: 'What does Self mean?', o: ['The type of self: the type the impl is for', 'The struct\'s first field', 'A trait', 'main'], a: 0, e: 'An alias for the impl\'s type.'}
 ]
});

CH.push({
 id: 'enums', p: 3, t: 'Enums and Option: a list of possibilities', en: 'Enums & Option', lv: 1, min: 25,
 kid: '<p>A traffic light is always exactly one of three: <b>red, yellow or green</b>. Never two at once, and never a fourth colour. For things that are "exactly one of these", Rust has <b>enums</b>.</p><p>And there is a fun box called <b>Option</b>. It is like a gift box: open it and either there is something inside (<code>Some(gift)</code>) or it is empty (<code>None</code>). Rust won\'t let you use the gift without opening the box, so "reaching into an empty box and getting hurt" (the null bug) is impossible!</p>',
 goals: ['Defining enums and variants', 'Storing data inside variants', 'Methods on enums', '<code>Option&lt;T&gt;</code>: a safe life without null', 'Useful Option methods'],
 b: [
  {h2: 'enum: exactly one of these'},
  {code: 'enums1.rs', t: 'From simple enums to enums with data'},
  {p: 'A struct says "<b>all of these together</b>" (a name <b>and</b> an age <b>and</b> an address); an enum says "<b>exactly one of these</b>" (a Circle <b>or</b> a Rectangle <b>or</b> a Triangle). The special power of Rust\'s enums: each variant can carry different data. In many other languages an enum is just a list of names.'},
  {h2: 'Option: the safe alternative to null'},
  {p: 'Tony Hoare, who invented the null pointer in 1965, later called it his "billion-dollar mistake", because forgetting to check for null means a crash. Rust has no null. Instead it has a plain enum in the standard library:'},
  {code: 'option_def.txt', t: 'The definition of Option in the standard library (that\'s all!)', norun: true},
  {scene: {t: 'The gift box: opening an Option<i32>', w: 600, h: 230, code: `let a: Option<i32> = Some(5);
let b: Option<i32> = None;
// let x = a + 1;  // error! no using it without opening
let x = a.unwrap_or(0) + 1;
let y = b.unwrap_or(0) + 1;`, frames: [
   F(0, '<b>a = Some(5)</b>: there is a 5 inside the box.', [B('a', 40, 60, 200, 90, 'Some', 'g', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'g')]),
   F(1, '<b>b = None</b>: the box is empty. But the type is the same: <code>Option&lt;i32&gt;</code>. Just from the type, everyone knows "there might be no value here".', [B('a', 40, 60, 200, 90, 'Some', 'g', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'g'), B('b', 340, 60, 200, 90, 'None', 'm', 'b: Option<i32>')]),
   F(2, 'You can\'t write <code>a + 1</code>: <code>cannot add `{integer}` to `Option&lt;i32&gt;`</code>. The box and what is inside are different types. That is Rust\'s safety: using it without opening is impossible.', [B('a', 40, 60, 200, 90, 'Some', 'x', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'x'), B('b', 340, 60, 200, 90, 'None', 'm', 'b: Option<i32>'), T('e', 300, 200, 'Option<i32> + 1 = compile error', 'x', 16, 'middle')]),
   F(3, '<code>a.unwrap_or(0)</code> means "open it; if something is there give it to me, if it is empty give me 0". a has 5 → 5 + 1 = <b>6</b>.', [B('a', 40, 60, 200, 90, 'Some', 'g', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'g'), A('ao', 240, 120, 300, 180, 'g'), B('x', 290, 165, 120, 44, 'x = 6', 'g'), B('b', 420, 30, 160, 70, 'None', 'm', 'b')]),
   F(4, 'b is empty, so unwrap_or gives 0 → 0 + 1 = <b>1</b>. No crash, no surprise: we decided ourselves what happens when it is empty.', [B('a', 40, 30, 160, 70, 'Some(5)', 'm', 'a'), B('b', 340, 60, 200, 90, 'None', 'm', 'b: Option<i32>'), A('bo', 440, 150, 440, 180, 'g'), B('y', 380, 175, 120, 44, 'y = 1', 'g'), B('x', 60, 175, 120, 44, 'x = 6', 'g')])
  ]}},
  {code: 'enums2.rs', t: 'Many ways to use Option'},
  {table: [['Method', 'If Some(v)', 'If None'], ['<code>unwrap()</code>', 'v', 'panic! (avoid in production)'], ['<code>expect("msg")</code>', 'v', 'panic with msg'], ['<code>unwrap_or(d)</code>', 'v', 'd'], ['<code>unwrap_or_default()</code>', 'v', 'the type\'s default (0, "", false)'], ['<code>map(|v| ...)</code>', 'Some(new value)', 'None'], ['<code>and_then(|v| ...)</code>', 'whatever the closure returns (an Option)', 'None'], ['<code>is_some()</code> / <code>is_none()</code>', 'true / false', 'false / true'], ['<code>ok_or(err)</code>', 'Ok(v)', 'Err(err)'], ['<code>?</code> (in a function returning Option)', 'v', 'returns None immediately']]},
  {warn: '<code>.unwrap()</code> is fine for learning and quick tests, but in a real program a None makes the whole program panic. <code>match</code>, <code>if let</code>, <code>unwrap_or</code> or <code>?</code> are almost always better.'},
  {deep: '<p>In memory, an enum is a <b>tag</b> (which variant: the discriminant) plus room for the largest variant (a tagged union). But thanks to a trick called <b>niche optimization</b>, the tag often needs no extra space at all: <code>Option&lt;&amp;T&gt;</code>, <code>Option&lt;Box&lt;T&gt;&gt;</code> and <code>Option&lt;NonZeroU32&gt;</code> are the same size as the inner type, because a reference can never be null, so the "null address" can mean None. So Option\'s safety is free! <code>size_of::&lt;Option&lt;&amp;u8&gt;&gt;() == 8</code>.</p><p>Variants without data can be given specific numbers (<code>enum Code { Ok = 200, NotFound = 404 }</code>) and read with <code>as i32</code>. <code>#[non_exhaustive]</code> gives a library the freedom to add new variants later.</p>'}
 ],
 prac: {q: '<p>Make an <code>enum Shape { Circle(f64), Rectangle(f64, f64), Triangle { a: f64, b: f64, c: f64 } }</code> with a method <code>area(&amp;self) -&gt; f64</code> (use Heron\'s formula for the triangle). Then write <code>fn find_shape(shapes: &amp;[Shape], min_area: f64) -&gt; Option&lt;&amp;Shape&gt;</code>, which finds the first shape whose area is more than min_area.</p>', hint: 'Heron: s = (a+b+c)/2, area = √(s(s−a)(s−b)(s−c)). To search, use <code>shapes.iter().find(|s| s.area() &gt; min_area)</code>.', sol: 'enums_prac.rs'},
 quiz: [
  {q: 'The main difference between an enum and a struct?', o: ['enum = exactly one, struct = all together', 'No difference', 'enums are faster', 'structs have no methods'], a: 0, e: '"or" versus "and".'},
  {q: 'What does Rust use instead of null?', o: ['nil', 'Option<T>', '0', 'undefined'], a: 1, e: 'Some(T) / None.'},
  {q: 'None.unwrap_or(7) = ?', o: ['None', '7', 'panic', '0'], a: 1, e: 'The default when empty.'},
  {q: 'Some(3).map(|x| x * 2) = ?', o: ['6', 'Some(6)', 'Some(3)', 'None'], a: 1, e: 'map works inside the box.'},
  {q: 'Why is Option<&T> the same size as &T?', o: ['Coincidence', 'Niche optimization: the null address = None', 'A compiler bug', 'It isn\'t'], a: 1, e: 'A reference is never null.'}
 ]
});

CH.push({
 id: 'patterns', p: 3, t: 'Pattern matching: all the magic of match', en: 'Pattern matching', lv: 2, min: 30,
 kid: '<p>A post office has a letter-sorting machine. Each letter goes in, and the machine looks at the envelope to decide which box it goes to: letters for one city in one box, another city in another, abroad in a third. <code>match</code> is that sorting machine. And its rule is: <b>no letter may be left out</b>. There must be a box for every possible envelope!</p>',
 goals: ['The shape of match, and exhaustiveness', 'Literals, ranges, <code>|</code>, <code>_</code>', 'Destructuring: structs, tuples, enums, nested data, slices', 'Guards (<code>if</code>) and bindings (<code>@</code>)', '<code>if let</code>, <code>let else</code>, <code>while let</code>, <code>matches!</code>'],
 b: [
  {lab: 'match'},
  {h2: 'match: every kind of pattern'},
  {code: 'patterns1.rs', t: 'Literals, ranges, |, guards, @'},
  {p: 'match tries each arm from top to bottom, and the <b>first</b> one that matches runs. And match itself is an expression: if every arm gives a value of the same type, you can put the result straight into a variable.'},
  {h2: 'Destructuring: breaking things open'},
  {code: 'patterns2.rs', t: 'Breaking apart structs, tuples, nested enums, slices'},
  {h2: 'match\'s little siblings'},
  {table: [['Form', 'When', 'Example'], ['<code>if let</code>', 'You only care about one pattern', '<code>if let Some(v) = map.get(k) { … }</code>'], ['<code>let … else</code>', 'If it doesn\'t match, you must leave early', '<code>let Some(v) = x else { return; };</code>'], ['<code>while let</code>', 'Loop as long as it matches', '<code>while let Some(top) = stack.pop() { … }</code>'], ['<code>matches!</code>', 'You just want yes/no', '<code>matches!(c, \'a\'..=\'z\')</code>'], ['In function parameters', 'Break apart a tuple/struct directly', '<code>fn dist(&amp;(x, y): &amp;(f64, f64))</code>']]},
  {code: 'patterns3.rs', t: 'if let, let else, while let, matches!'},
  {warn: '1. The order of arms matters: put <code>_ =&gt;</code> or a general pattern first and the specific ones after it will never run (the compiler warns: <code>unreachable pattern</code>).<br>2. If you catch everything else with <code>_ =&gt;</code> all the time, you lose the benefit of exhaustiveness: when a new variant is added to the enum later, the compiler won\'t remind you.<br>3. Writing a variable name in a match is not a comparison but a new binding! <code>match x { y =&gt; … }</code> matches everything. To compare with a constant, use a <code>const</code> or a guard.'},
  {deep: '<p>Patterns come in two kinds: <b>refutable</b> (may or may not match, like <code>Some(x)</code>) and <b>irrefutable</b> (always match, like <code>(a, b)</code> or <code>x</code>). <code>let</code> and function parameters only accept irrefutable patterns; <code>if let</code>/<code>let else</code>/<code>match</code> take refutable ones.</p><p>When you match on a reference, Rust\'s "default binding modes" (match ergonomics) automatically make the inner bindings references: in <code>match &amp;opt { Some(s) =&gt; … }</code>, s is a <code>&amp;String</code> and nothing is moved. In older code you will see the <code>ref</code>/<code>ref mut</code> keywords, which do the same thing explicitly. The compiler often turns a match into a jump table or binary search, so it stays fast even with many arms.</p>'}
 ],
 prac: {q: '<p>A small calculator: <code>enum Token { Num(f64), Op(char) }</code>. Write <code>fn apply(a: f64, op: char, b: f64) -&gt; Option&lt;f64&gt;</code> (+ − × ÷, None when dividing by zero, None for an unknown operator). Then break apart a slice like <code>[Num(8.0), Op(\'/\'), Num(2.0)]</code> with a slice pattern and calculate it.</p>', hint: '<code>match tokens { [Token::Num(a), Token::Op(o), Token::Num(b)] =&gt; apply(*a, *o, *b), _ =&gt; None }</code>', sol: 'patterns_prac.rs'},
 quiz: [
  {q: 'What happens if a match leaves out a variant?', o: ['It runs quietly', 'Compile error (non-exhaustive)', 'panic', 'A warning'], a: 1, e: 'It must be exhaustive.'},
  {q: 'What does 1 | 2 => mean?', o: ['1 or 2', '1 and 2', 'Bitwise OR', '3'], a: 0, e: 'Several patterns.'},
  {q: 'What does n @ 1..=9 => do?', o: ['Sets n to 1..9', 'If the range matches, binds the value to the name n', 'Error', 'Ignores n'], a: 1, e: 'An @ binding.'},
  {q: 'let Some(x) = opt else { return; }; If it is None?', o: ['panic', 'The else block runs (here, return)', 'x = 0', 'Compile error'], a: 1, e: 'let-else.'},
  {q: 'If _ => comes first in a match, what about the arms after it?', o: ['They run', 'They never run (unreachable)', 'Error', 'Both run'], a: 1, e: 'Only the first match runs.'}
 ]
});
