/* Part 1: Foundations */
CH.push({
 id: 'vars', p: 1, t: 'Variables, mut, const and shadowing', en: 'Variables & Mutability', lv: 1, min: 20,
 kid: '<p>A variable is a <b>box with a name on it</b>. If you put 10 into a box called "age", then whenever you say "age" the computer opens the box and takes out 10.</p><p>In Rust, boxes are <b>locked</b> by default: once you put something in, you can\'t change it. If you want to change it, you have to write "<b>mut</b>" (mutable, changeable) on the box first. That way everyone can see which boxes will change and which won\'t.</p>',
 goals: ['Create variables with <code>let</code>', 'Why variables are immutable by default, and when to use <code>mut</code>', '<code>const</code> and <code>static</code>', 'Shadowing: a new variable with the same name', 'Naming rules (snake_case)'],
 b: [
  {h2: 'let: making a box'},
  {code: 'vars1.rs', t: 'let and mut'},
  {p: 'Read <code>let x = 5;</code> as: "make a box called <b>x</b> and put <b>5</b> in it." Here <code>=</code> doesn\'t mean "equals" as in maths; it means "store" (assign).'},
  {p: 'Why doesn\'t Rust let you change things by default? In a big program, if a value suddenly changes somewhere, that bug is very hard to find. If everything that doesn\'t need to change stays locked, you can tell what is safe just by reading the code. And when several threads read a value at once, there is no problem at all if the value never changes.'},
  {warn: 'If you write <code>let x = 5; x = 6;</code> the compiler says: <code>error[E0384]: cannot assign twice to immutable variable `x`</code>, along with help: <code>consider making this binding mutable: `mut x`</code>. Read the error and you have the fix!'},
  {h2: 'Shadowing: a new box with the same name'},
  {p: 'In Rust, writing <code>let</code> again with the same name creates a <b>new</b> variable that covers up (shadows) the old one. The big difference from <code>mut</code>: with shadowing <b>you can change the type too</b>. The animation below shows what really happens in memory.'},
  {scene: {t: 'mut vs shadowing: what happens in memory', w: 560, h: 240, code: `let mut score = 10;
score += 5;
let input = "42";
let input: i32 = input.parse().unwrap();
{
    let input = input * 2;
}
println!("{}", input);`, frames: [
   F(0, 'A box called <code>score</code> with 10 inside. It is labelled <b>mut</b>, so it can change later.', [B('sc', 20, 40, 150, 60, '10', 'r', 'score (mut)')]),
   F(1, '<code>score += 5</code> means score = score + 5. The value inside <b>the same box</b> changes to 15; no new box is made.', [B('sc', 20, 40, 150, 60, '15', 'r', 'score (mut)')]),
   F(2, 'A box called <code>input</code> holding the text "42" (type <code>&amp;str</code>). This is not a number, just two characters, 4 and 2.', [B('sc', 20, 40, 150, 60, '15', 'r', 'score (mut)'), B('i1', 200, 40, 150, 60, '"42"', 's', 'input: &str')]),
   F(3, '<code>let input</code> again! A <b>new box</b> is created with type <code>i32</code> (a number). The old "42" box is covered up (grey): from now on, input means the new one.', [B('sc', 20, 40, 150, 60, '15', 'r', 'score (mut)'), B('i1', 200, 40, 150, 60, '"42"', 'm', 'shadowed', .4), B('i2', 380, 40, 150, 60, '42', 'g', 'input: i32')]),
   F(5, 'An inner block <code>{ }</code> starts. Inside it, more shadowing: input = 84, only for this block.', [B('sc', 20, 40, 150, 60, '15', 'r', 'score (mut)'), B('i1', 200, 40, 150, 60, '"42"', 'm', 'shadowed', .4), B('i2', 380, 40, 150, 60, '42', 'm', 'input: i32', .5), B('i3', 380, 140, 150, 60, '84', 'y', 'block\'s input')]),
   F(6, 'The block ends with <code>}</code>: the inner input is gone, and the outer input (42) is visible again.', [B('sc', 20, 40, 150, 60, '15', 'r', 'score (mut)'), B('i1', 200, 40, 150, 60, '"42"', 'm', 'shadowed', .4), B('i2', 380, 40, 150, 60, '42', 'g', 'input: i32')]),
   F(7, 'It prints <b>42</b>. Remember: <b>mut</b> = a new value in the same box (same type); <b>shadowing</b> = a new box (the type can change).', [B('sc', 20, 40, 150, 60, '15', 'r', 'score (mut)'), B('i2', 380, 40, 150, 60, '42', 'g', 'input: i32'), T('o', 280, 170, 'output: 42', 'g', 20, 'middle')])
  ]}},
  {code: 'vars2.rs', t: 'What shadowing is really for'},
  {h2: 'const and static'},
  {table: [['', '<code>let</code>', '<code>let mut</code>', '<code>const</code>', '<code>static</code>'],
   ['Can the value change?', 'No', 'Yes', 'Never', 'No (<code>static mut</code> is unsafe)'],
   ['Type annotation required?', 'No', 'No', 'Yes', 'Yes'],
   ['When the value is known', 'Run time', 'Run time', 'Compile time', 'Compile time'],
   ['Where it can be written', 'Inside functions', 'Inside functions', 'Anywhere, including globally', 'Anywhere'],
   ['Naming style', '<code>snake_case</code>', '<code>snake_case</code>', '<code>SCREAMING_SNAKE</code>', '<code>SCREAMING_SNAKE</code>']]},
  {code: 'vars3.rs', t: 'const and static'},
  {tip: 'Naming rules: variables and functions are <code>snake_case</code> (lower case, <code>_</code> between words), types are <code>CamelCase</code>, constants are <code>SCREAMING_SNAKE_CASE</code>. The compiler warns if you use the wrong style. And if a variable\'s name starts with <code>_</code>, you won\'t get the "unused variable" warning.', tt: 'Naming rules'},
  {deep: '<p>A <b>const</b> doesn\'t really live at any memory address: wherever it is used, the compiler copies the value in (inlines it). A <b>static</b> has one fixed address for the whole run of the program (the <code>\'static</code> lifetime). Use static for big tables or when you need one fixed address; use const everywhere else.</p><p>With shadowing, the old value isn\'t dropped right away: it is dropped when its scope ends. Rust also lets you declare a variable without a value (<code>let x: i32;</code>), but reading it before giving it a value is a compile error, so "uninitialized memory" bugs are impossible.</p><p>In edition 2024, taking a reference to a <code>static mut</code> is an error by default. For global mutable state use <code>AtomicUsize</code>, <code>Mutex</code> or <code>OnceLock</code>.</p>'}
 ],
 prac: {q: '<p>Write a program that starts with <code>let price = "250";</code> (text), turns it into a number with shadowing, then uses <code>const VAT_PERCENT: u32 = 15;</code> to print the price including VAT. Also add up three prices with a <code>let mut total</code>.</p>', sol: 'vars_prac.rs'},
 quiz: [
  {q: 'What happens if you write x = 6; after let x = 5;?', o: ['x becomes 6', 'Compile error E0384', 'Run-time panic', 'x = 11'], a: 1, e: 'let is immutable by default.'},
  {q: 'The main difference between mut and shadowing?', o: ['No difference', 'Shadowing can change the type, mut can\'t', 'mut is faster', 'Shadowing only works with const'], a: 1, e: 'Shadowing creates a new variable.'},
  {q: 'Which statement about const is wrong?', o: ['You must write the type', 'The value is known at compile time', 'You can write const mut', 'It can be declared globally'], a: 2, e: 'A const is never mut.'},
  {q: 'Which style do Rust variable names use?', o: ['camelCase', 'snake_case', 'PascalCase', 'UPPER'], a: 1, e: 'For example user_name.'}
 ]
});

CH.push({
 id: 'types', p: 1, t: 'Data types: integers, floats, bool, char', en: 'Scalar types', lv: 1, min: 25,
 kid: '<p>In the kitchen, sugar goes in a small jar and rice in a big sack: the container depends on what you are storing. Programs work the same way: a small box for small numbers (<code>u8</code>, which only holds up to 255) and a big box for big numbers (<code>u64</code>). Put too much in the wrong box and it spills over. That is called <b>overflow</b>!</p>',
 goals: ['All the integer types and their limits', 'Floating-point numbers f32/f64 and their limits', 'bool and char (a 4-byte Unicode character)', 'Type inference and when you must write types', 'Converting types with <code>as</code>, overflow and safe arithmetic'],
 b: [
  {h2: 'Integers'},
  {p: 'The type name says it all: <b>i</b> = signed (can hold negative numbers), <b>u</b> = unsigned (only 0 and positive). The number after it is how many <b>bits</b> it takes. With n bits you can hold 2<sup>n</sup> different values: u8 = 256 values (0–255), i8 = −128 to 127 (half of them negative).'},
  {table: [['Bits', 'Signed', 'Range', 'Unsigned', 'Range'], ['8', '<code>i8</code>', '−128 … 127', '<code>u8</code>', '0 … 255'], ['16', '<code>i16</code>', '−32,768 … 32,767', '<code>u16</code>', '0 … 65,535'], ['32', '<code>i32</code> (default)', '±2.14 × 10⁹', '<code>u32</code>', '0 … 4.29 × 10⁹'], ['64', '<code>i64</code>', '±9.22 × 10¹⁸', '<code>u64</code>', '0 … 1.84 × 10¹⁹'], ['128', '<code>i128</code>', '±1.7 × 10³⁸', '<code>u128</code>', '0 … 3.4 × 10³⁸'], ['machine', '<code>isize</code>', 'like i64 on 64-bit', '<code>usize</code>', 'the type for indexes and lengths']]},
  {p: 'Ways to write numbers: <code>1_000_000</code> (the underscores are just for readability), <code>0xff</code> (hex), <code>0o77</code> (octal), <code>0b1010</code> (binary), <code>b\'A\'</code> (a byte, u8 only), and with a type suffix, <code>57u8</code>.'},
  {lab: 'overflow'},
  {warn: 'In debug mode, overflow makes the program panic (stop), but in release mode it silently wraps around (255 + 1 = 0)! For money, scores or other important sums, be explicit: use <code>checked_add</code> (None on failure), <code>saturating_add</code> (sticks at the limit) or <code>wrapping_add</code> (wraps on purpose).', tt: 'The overflow trap'},
  {h2: 'Floating-point numbers'},
  {p: '<code>f64</code> (the default, about 15–16 accurate digits) and <code>f32</code> (about 7 digits). On modern CPUs both are about as fast, so f64 is the usual choice. But remember, the computer stores decimals in binary: just as 1/3 can\'t be written exactly in decimal (0.333…), 0.1 can\'t be written exactly in binary.'},
  {code: 'types1.rs', t: 'Integers, floats and their traps'},
  {warn: '<code>0.1 + 0.2 == 0.3</code> is <b>false</b>! To compare floats use <code>(a - b).abs() &lt; 1e-9</code>. And never keep money in floats: convert to cents and keep it in an integer ($12.50 = 1250 cents).', tt: 'The float trap'},
  {h2: 'bool and char'},
  {p: '<code>bool</code>: only <code>true</code> or <code>false</code>, 1 byte. <code>char</code>: one Unicode character, written in single quotes: <code>\'a\'</code>, <code>\'অ\'</code>, <code>\'🦀\'</code>. A char is always <b>4 bytes</b>, because it has to hold any character from any language in the world. (Text, or String, is different: there an English letter is 1 byte and a Bengali one 3 bytes. More in Part 4.)'},
  {lab: 'sizes'},
  {h2: 'Converting types: as'},
  {p: 'Rust never changes a type on its own: even adding an <code>i32</code> and an <code>i64</code> needs an explicit conversion. It may feel annoying, but it prevents a lot of hidden bugs.'},
  {code: 'types2.rs', t: 'Casting with as, and safe conversions'},
  {table: [['Conversion', 'Result', 'Note'], ['<code>3.99_f64 as i32</code>', '3', 'Cuts off the decimals (doesn\'t round)'], ['<code>300_i32 as u8</code>', '44', 'The upper bits are cut off (300 − 256): silent data loss!'], ['<code>-1_i32 as u32</code>', '4294967295', 'The bits stay the same, the meaning changes'], ['<code>u8::try_from(300)</code>', '<code>Err(..)</code>', 'Safe: gives an error if it doesn\'t fit'], ['<code>i64::from(5_i32)</code>', '5', 'Always-safe conversion, nothing lost']]},
  {deep: '<p>Signed numbers are stored in <b>two\'s complement</b>: −1 means all bits set to 1. That is why <code>-1i8 as u8</code> = 255: the bits are the same, only the way they are read differs. Floats follow the <b>IEEE-754</b> standard: a sign bit + exponent + mantissa. There are special values too: <code>f64::INFINITY</code> and <code>f64::NAN</code> (0.0/0.0). NaN isn\'t even equal to itself (<code>NAN != NAN</code>), which is why f64 doesn\'t get the <code>Eq</code>/<code>Ord</code> traits and a <code>Vec&lt;f64&gt;</code> can\'t be <code>.sort()</code>ed directly (you need <code>sort_by(|a, b| a.total_cmp(b))</code>).</p><p>To keep overflow checks on in release builds too, add <code>[profile.release] overflow-checks = true</code> to Cargo.toml. Float→int conversion with <code>as</code> saturates: <code>1e20 as i32</code> = <code>i32::MAX</code>, NaN → 0.</p>'}
 ],
 prac: {q: '<p>A student\'s marks in 5 subjects are given as u8: 85, 90, 78, 92, 88. Find the total and the average. Careful: what happens if you add them all up in u8? The fix: keep the total in u32 (<code>as u32</code>) and the average in f64.</p>', hint: '85+90+78 = 253; the next one goes past u8.', sol: 'types_prac.rs'},
 quiz: [
  {q: 'The largest value of a u8?', o: ['127', '255', '256', '1000'], a: 1, e: '2⁸ − 1 = 255.'},
  {q: 'The default integer type?', o: ['i64', 'u32', 'i32', 'usize'], a: 2, e: 'let x = 5; → i32.'},
  {q: '3.99 as i32 = ?', o: ['4', '3', '3.99', 'error'], a: 1, e: 'as cuts off the decimals.'},
  {q: 'How many bytes is a char?', o: ['1', '2', '4', 'Depends on the character'], a: 2, e: '4 bytes so it can hold any Unicode character.'},
  {q: 'What is 0.1 + 0.2 == 0.3?', o: ['true', 'false', 'Compile error', 'panic'], a: 1, e: 'A tiny binary rounding error.'}
 ]
});

CH.push({
 id: 'compound', p: 1, t: 'Tuples and arrays', en: 'Compound types', lv: 1, min: 15,
 kid: '<p>A <b>tuple</b> is like a lunch box: bread in one compartment, an egg in another, a banana in the third. Different things, but a fixed number of compartments. An <b>array</b> is like an egg tray: every slot holds the same thing (an egg), and the number of slots is fixed.</p>',
 goals: ['Create, access and break apart (destructure) tuples', 'Create arrays, index them, get their length', 'What Rust does with an out-of-bounds index', 'The unit type <code>()</code>'],
 b: [
  {h2: 'Tuples'},
  {code: 'compound1.rs', t: 'Tuples'},
  {p: 'The empty tuple <code>()</code> is called <b>unit</b>, meaning "nothing". A function that returns nothing really returns <code>()</code>.'},
  {h2: 'Arrays'},
  {scene: {t: 'An array in memory: slots side by side', w: 560, h: 200, code: `let marks = [85, 90, 78, 92];
let first = marks[0];
let third = marks[2];
let n = marks.len();
let bad = marks[10]; // panic!`, frames: [
   F(0, 'Four i32s sit side by side in memory: 4 bytes each, 16 bytes in total, all on the stack. Slot numbers (indexes) start at <b>0</b>.', [0, 1, 2, 3].map(i => B('m' + i, 30 + i * 125, 60, 110, 60, String([85, 90, 78, 92][i]), 's', 'marks[' + i + ']'))),
   F(1, '<code>marks[0]</code>: the first slot, value 85.', [0, 1, 2, 3].map(i => B('m' + i, 30 + i * 125, 60, 110, 60, String([85, 90, 78, 92][i]), i === 0 ? 'g' : 's', 'marks[' + i + ']')).concat([A('p', 85, 170, 85, 125, 'g'), T('l', 85, 190, 'first = 85', 'g', 15, 'middle')])),
   F(2, '<code>marks[2]</code>: the third slot (0, 1, <b>2</b>), value 78. The computer calculates it directly: start address + 2 × 4 bytes, so reaching any slot in an array is very fast.', [0, 1, 2, 3].map(i => B('m' + i, 30 + i * 125, 60, 110, 60, String([85, 90, 78, 92][i]), i === 2 ? 'g' : 's', 'marks[' + i + ']')).concat([A('p', 335, 170, 335, 125, 'g'), T('l', 335, 190, 'third = 78', 'g', 15, 'middle')])),
   F(3, '<code>marks.len()</code> = 4. The length is part of the type: its type is <code>[i32; 4]</code>.', [0, 1, 2, 3].map(i => B('m' + i, 30 + i * 125, 60, 110, 60, String([85, 90, 78, 92][i]), 's', 'marks[' + i + ']')).concat([T('l', 280, 170, 'len = 4,  type [i32; 4]', 'i', 16, 'middle')])),
   F(4, '<code>marks[10]</code>: there is no such slot! In C, this would silently read the unknown memory next door (a security hole). Rust stops immediately: <code>index out of bounds: the len is 4 but the index is 10</code>.', [0, 1, 2, 3].map(i => B('m' + i, 30 + i * 125, 60, 110, 60, String([85, 90, 78, 92][i]), 'm', 'marks[' + i + ']')).concat([T('l', 280, 175, 'panic! index 10 out of bounds', 'x', 18, 'middle')]))
  ]}},
  {code: 'compound2.rs', t: 'Arrays'},
  {tip: 'For an index that might be out of bounds, use <code>marks.get(i)</code> instead of <code>marks[i]</code>: it doesn\'t panic, it returns <code>Some(value)</code> or <code>None</code>. And if the length needs to change, use a <code>Vec</code> (Part 4), not an array.'},
  {deep: '<p>An array\'s length is part of its type, so <code>[i32; 3]</code> and <code>[i32; 4]</code> are completely different types. To accept arrays of any length in a function, take a slice <code>&amp;[i32]</code> (Part 2), or use <b>const generics</b>: <code>fn sum&lt;const N: usize&gt;(a: [i32; N])</code>. If an index is proven out of bounds at compile time, the compiler reports an error; the optimizer often removes run-time checks when it can prove an index is safe (for example when you use iterators).</p><p>Tuple fields may not be laid out in memory in the order you wrote them: the compiler reorders them to reduce padding (memory layout is covered in Part 6).</p>'}
 ],
 prac: {q: '<p>Store the temperatures of the 7 days of the week in an array (f64). Find the highest, the lowest and the average. Then return them from a function as a tuple <code>(lowest, highest, average)</code> and print them using destructuring.</p>', sol: 'compound_prac.rs'},
 quiz: [
  {q: 'let t = (1, "a", true); what is t.1?', o: ['1', '"a"', 'true', 'error'], a: 1, e: 'Indexes start at 0.'},
  {q: 'What does [0; 5] mean?', o: ['[5]', '[0, 0, 0, 0, 0]', '[0,1,2,3,4]', 'error'], a: 1, e: '[value; count]'},
  {q: 'What does Rust do with an out-of-bounds index?', o: ['Reads unknown memory', 'Panics', 'Returns 0', 'Nothing'], a: 1, e: 'It stops, for memory safety.'},
  {q: 'What does a function that returns nothing actually return?', o: ['null', '0', '() (unit)', 'None'], a: 2, e: 'The unit type.'}
 ]
});

CH.push({
 id: 'ops', p: 1, t: 'Operators, expressions and statements', en: 'Operators & expressions', lv: 1, min: 15,
 kid: '<p>Press <b>2 + 3 × 4</b> on a calculator and you get 14, not 20, because multiplication goes first. Rust follows the same rule. And here is a fun thing about Rust: almost everything gives back an "answer", even an <code>if</code> or a <code>{ }</code> block!</p>',
 goals: ['Arithmetic, comparison and logical operators', 'Precedence', 'The difference between expressions and statements: a core Rust idea', 'Returning a value from a block'],
 b: [
  {h2: 'The operators'},
  {table: [['Kind', 'Operators', 'Example', 'Result'], ['Arithmetic', '<code>+ - * / %</code>', '<code>17 / 5</code>, <code>17 % 5</code>', '3, 2 (integer division drops the fraction)'], ['Compound', '<code>+= -= *= /= %=</code>', '<code>x += 2</code>', 'x = x + 2'], ['Comparison', '<code>== != &lt; &gt; &lt;= &gt;=</code>', '<code>5 &gt;= 3</code>', 'true'], ['Logical', '<code>&amp;&amp; || !</code>', '<code>true &amp;&amp; !false</code>', 'true'], ['Bitwise', '<code>&amp; | ^ &lt;&lt; &gt;&gt;</code>', '<code>1 &lt;&lt; 3</code>', '8'], ['Range', '<code>.. ..=</code>', '<code>1..4</code>', '1, 2, 3']]},
  {tip: 'Rust has no <code>++</code> or <code>--</code>: write <code>x += 1</code>. And <code>&amp;&amp;</code> and <code>||</code> "short-circuit": if the left side already decides the answer, the right side isn\'t run at all.'},
  {scene: {t: 'How 2 + 3 * 4 is calculated', w: 560, h: 220, frames: [
   F(-1, 'The compiler arranges the expression as a tree. <b>*</b> has higher precedence than <b>+</b>, so * sits lower down (it is calculated first).', [B('p', 220, 20, 120, 50, '+', 'r'), B('n2', 90, 120, 90, 50, '2', 's'), B('m', 340, 100, 120, 50, '*', 'y'), B('n3', 290, 170, 80, 44, '3', 's'), B('n4', 410, 170, 80, 44, '4', 's'), A('e1', 250, 70, 150, 120, 'm'), A('e2', 310, 70, 380, 100, 'm'), A('e3', 380, 150, 335, 170, 'm'), A('e4', 420, 150, 445, 170, 'm')]),
   F(-1, 'First the lower part: <b>3 * 4 = 12</b>.', [B('p', 220, 20, 120, 50, '+', 'r'), B('n2', 90, 120, 90, 50, '2', 's'), B('m', 340, 100, 120, 50, '12', 'g'), A('e1', 250, 70, 150, 120, 'm'), A('e2', 310, 70, 380, 100, 'm')]),
   F(-1, 'Then the top: <b>2 + 12 = 14</b>. To change the order use brackets: <code>(2 + 3) * 4 = 20</code>.', [B('p', 220, 60, 120, 60, '14', 'g'), T('o', 280, 170, 'result: 14', 'g', 20, 'middle')])
  ]}},
  {h2: 'Expressions vs statements: the heart of Rust'},
  {cmp: [['Statement', 'Does something but gives no value. Usually ends with <code>;</code>.<br><code>let x = 5;</code><br><code>println!("hi");</code>'], ['Expression', 'Calculates and gives a <b>value</b>. No <code>;</code> at the end.<br><code>5 + 3</code> → 8<br><code>x &gt; 0</code> → true<br><code>{ let a = 2; a * a }</code> → 4']]},
  {p: 'The most important rule: put a <code>;</code> after an expression and it becomes a statement, losing its value and turning into <code>()</code>. That is the secret of returning values from functions (next chapter).'},
  {code: 'ops.rs', t: 'Operators and block expressions'},
  {deep: '<p>Rust is an "expression-oriented" language: <code>if</code>, <code>match</code>, <code>loop</code> and <code>{}</code> blocks are all expressions. In fact almost everything except <code>let</code> is. The type of <code>return</code>, <code>break</code>, <code>continue</code> and <code>panic!()</code> is the <b>never type</b> <code>!</code>: they never produce a value, so they can stand in for any type (as in <code>let x: i32 = if ok { 5 } else { panic!() };</code>).</p><p>The arithmetic operators are really traits (<code>std::ops::Add</code> and friends), so you can define <code>+</code> for your own types (Part 5). Integer <code>/</code> rounds towards zero (−7 / 2 = −3), and the sign of <code>%</code> follows the left operand; for mathematical modulo use <code>rem_euclid</code>.</p>'}
 ],
 quiz: [
  {q: '17 / 5 (both i32) = ?', o: ['3.4', '3', '4', '2'], a: 1, e: 'Integer division drops the fraction.'},
  {q: '17 % 5 = ?', o: ['3', '2', '3.4', '0'], a: 1, e: 'The remainder.'},
  {q: 'let y = { let a = 3; a * 2 }; what is y?', o: ['3', '6', '()', 'error'], a: 1, e: 'The block\'s last expression is its value.'},
  {q: 'Can you write x++ in Rust?', o: ['Yes', 'No, you write x += 1', 'Only if mut', 'Only in loops'], a: 1, e: 'There is no ++ operator.'}
 ]
});

CH.push({
 id: 'funcs', p: 1, t: 'Functions and the call stack', en: 'Functions', lv: 1, min: 20,
 kid: '<p>A function is a <b>juice machine</b>: put fruit in the top (input), the machine does its job, and juice comes out the bottom (output). Once you have built the machine you can use it as many times as you like, without building it again each time.</p>',
 goals: ['Function definitions, parameters, return types', 'Returning with the last expression vs <code>return</code>', 'The call stack: what happens in memory when you call a function (animation)', 'Recursion'],
 b: [
  {h2: 'The shape of a function'},
  {code: 'funcs1.rs', t: 'Parameters and return values'},
  {ul: ['<code>fn</code> + name (<code>snake_case</code>) + <code>(parameter: Type)</code> + <code>-&gt; ReturnType</code>.', 'Parameter types are <b>required</b>: the compiler doesn\'t guess them, because a function\'s types are a contract.', 'A final expression without <code>;</code> is the return value. To return early, use <code>return x;</code>.', 'Functions can be written in any order: main can call a function written after it.']},
  {h2: 'The call stack: what happens when you call a function'},
  {p: 'Each time a function is called, a new "frame" (a plate) is placed on top of the stack memory. It holds that function\'s parameters and local variables. When the function finishes, the plate is taken away and the return value goes back to where it was called.'},
  {scene: {t: 'main → area → square: stack frames going up and down', w: 560, h: 280, code: `fn square(n: i32) -> i32 {
    n * n
}
fn area(w: i32, h: i32) -> i32 {
    let a = w * h;
    a + square(2)
}
fn main() {
    let r = area(3, 5);
    println!("{}", r);
}`, frames: [
   F(7, 'The program starts in <code>main</code>. main\'s frame goes onto the stack (r has no value yet).', [T('st', 20, 20, 'Stack (grows from the bottom up)', 'r', 14), B('main', 20, 210, 300, 56, 'main  |  r = ?', 'r', 'frame 1')]),
   F(8, 'main calls <code>area(3, 5)</code>. A new frame for area goes on top of main, with w = 3, h = 5. main waits.', [T('st', 20, 20, 'Stack (grows from the bottom up)', 'r', 14), B('main', 20, 210, 300, 56, 'main  |  r = ?', 'm', 'frame 1 (waiting)'), B('area', 20, 140, 300, 56, 'area | w=3 h=5', 's', 'frame 2')]),
   F(4, 'Inside area, <code>a = 3 * 5 = 15</code>. a lives in area\'s frame.', [T('st', 20, 20, 'Stack (grows from the bottom up)', 'r', 14), B('main', 20, 210, 300, 56, 'main  |  r = ?', 'm', 'frame 1 (waiting)'), B('area', 20, 140, 300, 56, 'area | w=3 h=5 a=15', 's', 'frame 2')]),
   F(5, 'area calls <code>square(2)</code>. Another frame on top: n = 2. Now there are three plates on the stack.', [T('st', 20, 20, 'Stack (grows from the bottom up)', 'r', 14), B('main', 20, 210, 300, 56, 'main  |  r = ?', 'm', 'frame 1'), B('area', 20, 140, 300, 56, 'area | w=3 h=5 a=15', 'm', 'frame 2 (waiting)'), B('sq', 20, 70, 300, 56, 'square | n = 2', 'y', 'frame 3')]),
   F(1, 'square calculates <code>n * n = 4</code> (no ; on the last line, so this is the return value). Its frame is removed and 4 goes back to area.', [T('st', 20, 20, 'Stack (grows from the bottom up)', 'r', 14), B('main', 20, 210, 300, 56, 'main  |  r = ?', 'm', 'frame 1'), B('area', 20, 140, 300, 56, 'area | w=3 h=5 a=15', 's', 'frame 2'), T('rv', 360, 110, '← returns 4', 'g', 18)]),
   F(5, 'area calculates <code>a + 4 = 19</code> and returns it. area\'s frame is gone too: its a, w and h no longer exist.', [T('st', 20, 20, 'Stack (grows from the bottom up)', 'r', 14), B('main', 20, 210, 300, 56, 'main  |  r = 19', 'r', 'frame 1'), T('rv', 360, 200, '← returns 19', 'g', 18)]),
   F(9, 'main prints <b>19</b>. Then main ends, the stack is empty and the program is done. All this up and down is very fast: only one pointer moves.', [T('st', 20, 20, 'Stack (grows from the bottom up)', 'r', 14), B('main', 20, 210, 300, 56, 'main  |  r = 19', 'g', 'frame 1'), T('o', 440, 150, 'output: 19', 'g', 20, 'middle')])
  ]}},
  {h2: 'Recursion: a function calling itself'},
  {p: 'A function can call itself; this is called recursion. Factorial is an example: 5! = 5 × 4!. Every call adds a new frame to the stack, so there must be a stopping condition (a base case), or the stack fills up and you get a <b>stack overflow</b>.'},
  {code: 'funcs2.rs', t: 'Recursion and early return'},
  {warn: 'If you accidentally write <code>a * b;</code> on the return line, you get: <code>mismatched types: expected `i32`, found `()`</code>, with help: <code>remove this semicolon to return this value</code>. The semicolon turns the expression into a statement and throws the value away.'},
  {deep: '<p>Rust functions have no default arguments and no overloading (several functions with one name): people use different names, <code>Option</code> parameters or the builder pattern instead. A function is itself a value: <code>let f: fn(i32) -&gt; i32 = square;</code> is called a function pointer. The compiler often <b>inlines</b> small functions (puts the body right where the call was), so splitting code into small functions costs no speed.</p><p>Rust doesn\'t guarantee tail-call optimization, so avoid very deep recursion (hundreds of thousands of levels) and use a loop instead. The main thread\'s stack is usually 8 MB (Linux); new threads get 2 MB.</p>'}
 ],
 prac: {q: '<p>Write three functions: <code>celsius_to_fahrenheit(c: f64) -&gt; f64</code>, <code>is_even(n: i32) -&gt; bool</code>, and a recursive <code>fibonacci(n: u32) -&gt; u64</code>. Test each one from main.</p>', hint: 'F = C × 9/5 + 32. fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2).', sol: 'funcs_prac.rs'},
 quiz: [
  {q: 'Must you write the types of function parameters?', o: ['No', 'Yes, it is required', 'Only if pub', 'Only in main'], a: 1, e: 'A function signature is a contract.'},
  {q: 'fn f() -> i32 { 5; } What happens?', o: ['Returns 5', 'Compile error', 'Returns 0', 'panic'], a: 1, e: '5; is a statement, so () is returned and the types don\'t match.'},
  {q: 'What happens to a function\'s local variables when it ends?', o: ['They stay', 'They are removed with the stack frame', 'They move to the heap', 'They become global'], a: 1, e: 'The frame is removed.'},
  {q: 'What happens with recursion that has no base case?', o: ['Nothing', 'Stack overflow', 'It runs faster', 'Compile error'], a: 1, e: 'Frames keep piling up.'}
 ]
});

CH.push({
 id: 'print', p: 1, t: 'Printing, formatting and comments', en: 'Formatting & comments', lv: 1, min: 15,
 kid: '<p>Teachers are happy when your maths homework is neat: numbers lined up in columns, two places after the decimal point. Rust\'s <code>println!</code> can lay out your text neatly too: push it left or right, fix the decimals, even show it in binary!</p>',
 goals: ['<code>println!</code>, <code>print!</code>, <code>eprintln!</code>, <code>format!</code>', '<code>{}</code> vs <code>{:?}</code>', 'Width, alignment, decimals, bases (binary/hex)', 'Named arguments and inline variables', 'Comments and doc comments'],
 b: [
  {h2: 'Ways to print'},
  {table: [['Macro', 'What it does'], ['<code>println!</code>', 'Writes to the screen and moves to a new line'], ['<code>print!</code>', 'Writes, but doesn\'t move to a new line'], ['<code>eprintln!</code>', 'Writes to the error output (stderr), for logs or error messages'], ['<code>format!</code>', 'Doesn\'t print; builds and returns a <code>String</code>'], ['<code>dbg!</code>', 'Debugging: shows the value and the expression with the file and line number, and also returns the value']]},
  {lab: 'fmt'},
  {code: 'print.rs', t: 'Every formatting trick'},
  {p: '<code>{}</code> uses <b>Display</b> (the nice form, for humans), and <code>{:?}</code> uses <b>Debug</b> (the inner form, for programmers). Numbers and Strings can do both, but a Vec or tuple only prints with <code>{:?}</code>. <code>{:#?}</code> breaks big data over several lines and prints it nicely.'},
  {h2: 'Comments'},
  {table: [['Form', 'Use'], ['<code>// text</code>', 'A one-line comment'], ['<code>/* text */</code>', 'A multi-line comment (rarely used)'], ['<code>/// text</code>', 'A doc comment: documentation for the function/type right below it; <code>cargo doc</code> turns it into HTML'], ['<code>//! text</code>', 'Documentation for the whole file/module']]},
  {tip: 'A good comment says <b>why</b>, not what. <code>x += 1; // add one to x</code> is pointless; <code>x += 1; // the last line counts too</code> is useful.'},
  {deep: '<p>The full grammar of a format spec: <code>{[argument][:[fill][align][sign][#][0][width][.precision][type]]}</code>. Width and precision can come from variables too: <code>{:width$.prec$}</code> or <code>{:&gt;1$}</code>. Inline variables <code>{name}</code> (since 2021) only accept plain names, not expressions: <code>{x + 1}</code> won\'t work.</p><p>To print your own type with <code>{}</code> you implement the <code>std::fmt::Display</code> trait (Part 5). <code>println!</code> locks stdout every time; if you write millions of lines, taking <code>let mut out = std::io::stdout().lock();</code> and using <code>writeln!(out, ...)</code> is much faster, and a <code>BufWriter</code> faster still.</p>'}
 ],
 prac: {q: '<p>Print a shop receipt: the product name left-aligned in 12 spaces, the quantity right-aligned in 4, and the price right-aligned in 8 with two decimals. Then the total. For example <code>Rice           2   120.00</code>.</p>', sol: 'print_prac.rs'},
 quiz: [
  {q: 'Which format prints a Vec?', o: ['{}', '{:?}', '{:x}', '{:b}'], a: 1, e: 'Vec implements Debug, not Display.'},
  {q: 'format!("{:.2}", 3.14159) = ?', o: ['"3.14159"', '"3.14"', '"3.1"', '"3"'], a: 1, e: '.2 means 2 places after the decimal point.'},
  {q: 'format!("{:>5}", 42) = ?', o: ['"42   "', '"   42"', '" 42  "', '"00042"'], a: 1, e: '> aligns right.'},
  {q: 'Which one is a doc comment?', o: ['//', '///', '/*', '#'], a: 1, e: '/// ends up in cargo doc.'}
 ]
});

CH.push({
 id: 'control', p: 1, t: 'Decisions: if, else if, else', en: 'if / else', lv: 1, min: 12,
 kid: '<p>When you get up in the morning you think: "<b>If</b> it is raining, I\'ll take an umbrella, <b>otherwise</b> I\'ll take a cap." Programs make decisions the same way: <code>if</code> and <code>else</code>.</p>',
 goals: ['if / else if / else', 'The condition must be a bool', 'if is an expression: it gives a value', 'When match is better than if'],
 b: [
  {scene: {t: 'Marks to a grade: which way does it go?', w: 560, h: 250, code: `let marks = 72;
let grade = if marks >= 80 {
    "A+"
} else if marks >= 60 {
    "A"
} else {
    "B"
};`, frames: [
   F(0, 'marks = 72. Time to decide.', [B('in', 200, 20, 160, 46, 'marks = 72', 's')]),
   F(1, 'First question: <code>72 &gt;= 80</code>? <b>No</b> (false). So the "A+" door is closed; on to the next question.', [B('in', 200, 20, 160, 46, 'marks = 72', 's'), B('q1', 40, 100, 160, 50, '>= 80 ?', 'x', 'no'), A('a1', 250, 66, 130, 100, 'm')]),
   F(3, 'Second question: <code>72 &gt;= 60</code>? <b>Yes</b>! So the value of this block is <b>"A"</b>. The remaining else isn\'t even looked at.', [B('in', 200, 20, 160, 46, 'marks = 72', 's'), B('q1', 40, 100, 160, 50, '>= 80 ?', 'x', 'no'), B('q2', 220, 100, 160, 50, '>= 60 ?', 'g', 'yes'), A('a2', 280, 66, 300, 100, 'g'), B('r', 220, 185, 160, 50, '"A"', 'g')]),
   F(6, 'The whole if produced a value, which goes straight into <code>grade</code>: <b>grade = "A"</b>. Notice the <code>;</code> at the end: the whole thing is one let statement.', [B('g', 180, 90, 200, 60, 'grade = "A"', 'g')])
  ]}},
  {code: 'control.rs', t: 'The many forms of if'},
  {warn: '1. You can\'t write <code>if n { }</code>: Rust never turns a number into a bool for you: <code>expected `bool`, found integer</code>. Write <code>if n != 0</code>.<br>2. If you use if as a value, every branch must have the same type: <code>if x { 5 } else { "five" }</code> is an error.<br>3. If you use it as a value, <code>else</code> is required; otherwise what would the value be when the condition is false?'},
  {tip: 'The condition doesn\'t need brackets <code>( )</code>: <code>if x &gt; 5 { }</code>. But the curly braces <code>{ }</code> are always required, even for one line.'},
  {deep: '<p>When you see lots of <code>else if</code>s, a <code>match</code> is usually clearer (Part 3). <code>if let</code> and <code>let ... else</code> are pattern-matching ifs, used a lot with Option/Result. The compiler often turns a simple if-else into branchless code (cmov), so there is no speed worry for small conditions.</p>'}
 ],
 prac: {q: '<p>Write a function that checks whether a year is a leap year: divisible by 4 means leap year, but divisible by 100 means not, unless it is also divisible by 400, which makes it a leap year again. Test 2000, 1900, 2024 and 2026.</p>', sol: 'control_prac.rs'},
 quiz: [
  {q: 'let x = if true { 1 } else { 2 }; x?', o: ['1', '2', 'true', 'error'], a: 0, e: 'if is an expression.'},
  {q: 'let n = 3; if n { } What happens?', o: ['It runs', 'Compile error', 'Always true', 'A warning'], a: 1, e: 'The condition must be a bool.'},
  {q: 'Why is if x { 5 } else { "five" } wrong?', o: ['No brackets', 'The two branches have different types', 'else is not allowed', 'It isn\'t wrong'], a: 1, e: 'i32 and &str don\'t match.'}
 ]
});

CH.push({
 id: 'loops', p: 1, t: 'Loops: loop, while, for', en: 'Loops', lv: 1, min: 18,
 kid: '<p>Mum says "jump 10 times". You count as you jump: that is a <b>for</b> loop. "Play inside as long as it is raining": that is <b>while</b>. And "keep dancing until I say stop": that is <b>loop</b>, which never stops by itself; you stop it with <code>break</code>!</p>',
 goals: ['The three kinds of loop and when to use each', '<code>break</code>, <code>continue</code>, returning a value from a loop', 'Ranges <code>..</code> and <code>..=</code>, <code>.rev()</code>, <code>.step_by()</code>', 'Labels for nested loops', 'Looping over collections'],
 b: [
  {scene: {t: 'loop and break with a value, step by step', w: 560, h: 200, code: `let mut counter = 0;
let result = loop {
    counter += 1;
    if counter == 3 {
        break counter * 10;
    }
};`, frames: [
   F(0, 'Start with counter = 0.', [B('c', 40, 60, 150, 60, '0', 's', 'counter')]),
   F(2, 'First time round: counter = 1. That isn\'t 3, so back to the top.', [B('c', 40, 60, 150, 60, '1', 's', 'counter'), T('r', 300, 95, 'round 1', 'm', 18)]),
   F(2, 'Second time round: counter = 2. Still not 3.', [B('c', 40, 60, 150, 60, '2', 's', 'counter'), T('r', 300, 95, 'round 2', 'm', 18)]),
   F(3, 'Third time round: counter = 3. The condition is true!', [B('c', 40, 60, 150, 60, '3', 'g', 'counter'), T('r', 300, 95, 'round 3: condition true', 'g', 18)]),
   F(4, '<code>break counter * 10</code>: break out of the loop and take 30 with you. That value goes straight into <b>result</b>. (You can\'t return a value like this from while or for, only from loop.)', [B('c', 40, 60, 150, 60, '3', 'm', 'counter'), A('a', 190, 90, 320, 90, 'g'), B('res', 320, 60, 180, 60, '30', 'g', 'result')])
  ]}},
  {code: 'loops.rs', t: 'The three loops and their tricks'},
  {table: [['Loop', 'When', 'Special feature'], ['<code>loop</code>', 'An unknown number of times, and you stop it yourself (servers, games, retrying)', 'Returns a value with <code>break value;</code>'], ['<code>while cond</code>', 'As long as a condition is true', 'Checks the condition at the start of every round'], ['<code>for x in ...</code>', 'Each element of a range or collection', 'The safest and fastest: no chance of index mistakes']]},
  {tip: 'To loop over a collection, don\'t count an index with <code>while i &lt; v.len()</code>; write <code>for x in &amp;v</code>. That makes going out of bounds impossible, and the compiler can skip the bounds check each time.'},
  {warn: '<code>for i in 0..v.len()</code> works, but <code>for (i, x) in v.iter().enumerate()</code> is usually better, and clippy will say so too. And you can\'t push to a collection while looping over it (the borrow checker stops you; see Part 2).'},
  {deep: '<p><code>for x in v</code> is really syntactic sugar for: <code>let mut it = IntoIterator::into_iter(v); while let Some(x) = it.next() { ... }</code>. So <code>for x in v</code> consumes v (moves it), <code>for x in &amp;v</code> borrows it (giving <code>&amp;T</code>), and <code>for x in &amp;mut v</code> lets you change it. The range <code>1..4</code> is itself a struct (<code>Range&lt;i32&gt;</code>) that implements Iterator. The iterators chapter in Part 5 covers all of it.</p>'}
 ],
 prac: {q: '<p>Write FizzBuzz from 1 to 30: print "Fizz" if divisible by 3, "Buzz" if by 5, "FizzBuzz" if by both, and the number otherwise. Then print the multiplication tables from 1 to 5, neatly laid out.</p>', sol: 'loops_prac.rs'},
 quiz: [
  {q: 'Which numbers are in 1..4?', o: ['1,2,3,4', '1,2,3', '0..3', '2,3,4'], a: 1, e: '.. leaves out the end.'},
  {q: 'Which loop can return a value with break?', o: ['for', 'while', 'loop', 'all of them'], a: 2, e: 'Only loop.'},
  {q: 'What does continue do?', o: ['Stops the loop', 'Skips the rest and goes to the next round', 'Stops the program', 'Nothing'], a: 1, e: 'This round is skipped.'},
  {q: 'How do you break out of the outer one of two nested loops?', o: ['break 2', "A label: 'outer and break 'outer", 'return', 'You can\'t'], a: 1, e: 'With a label.'}
 ]
});

CH.push({
 id: 'guess', p: 1, t: 'Project: a number guessing game', en: 'Project: guessing game', lv: 1, min: 30,
 kid: '<p>Now we will build a real game! The computer secretly thinks of a number between 1 and 100. You guess, and the computer says "too small!" or "too big!" until you get it right. Play it below first, then we will build it together.</p>',
 goals: ['Read user input (<code>std::io::stdin</code>)', 'Use an outside crate (rand)', 'Turn text into a number (<code>parse</code>) and handle bad input', 'Compare with <code>match</code> and <code>Ordering</code>', 'loop, continue and break, all together'],
 b: [
  {lab: 'guess'},
  {h2: 'Step 1: create the project'},
  {term: '$ cargo new guessing_game\n$ cd guessing_game\n$ cargo add rand@0.8'},
  {h2: 'Step 2: the full code'},
  {code: 'guess.rs', t: 'src/main.rs', norun: true},
  {h2: 'Step 3: understand each part'},
  {ol: ['<code>use std::io;</code> brings in the standard library\'s input/output module. <code>use rand::Rng;</code> brings in a trait from the rand crate that provides the <code>gen_range</code> method.',
    '<code>rand::thread_rng().gen_range(1..=100)</code>: a random number from 1 to 100 (both included).',
    '<code>loop { ... }</code>: the game repeats, and <code>break</code> ends it when you win.',
    '<code>let mut guess = String::new();</code>: an empty, changeable text box. It is made fresh every time round the loop.',
    '<code>io::stdin().read_line(&amp;mut guess)</code> reads one line from the keyboard and appends it to guess. <code>&amp;mut</code> means "I am lending you this box, and you may write in it" (Part 2). It returns a <code>Result</code>; <code>.expect(...)</code> says "if this fails, stop with this message".',
    '<code>guess.trim().parse()</code> trims the trailing Enter (<code>\\n</code>) and tries to turn the text into a number. If the user types "apple" it fails, so it returns a <code>Result</code>, and <code>match</code> handles both cases: <code>Ok(num) =&gt; num</code>, <code>Err(_) =&gt; continue</code> (ask again). The type in <code>let guess: u32</code> tells it which kind of number to produce, and this is shadowing!',
    '<code>guess.cmp(&amp;secret)</code> compares and gives <code>Ordering::Less</code>, <code>Greater</code> or <code>Equal</code>. The match must handle all three, or it won\'t compile.']},
  {tip: 'In this one small project you used: variables, mut, shadowing, an outside crate, input, String, Result, match, an enum (Ordering), loop, continue and break. The coming chapters look at each one in more depth.', tt: 'What you just learned'},
  {deep: '<p><code>read_line</code> <b>appends</b> to guess and doesn\'t clear it, so you must make a new String every time round the loop (or call <code>guess.clear()</code>). <code>parse::&lt;u32&gt;()</code> is a generic method that works for any type implementing the <code>FromStr</code> trait. The "turbofish" syntax <code>::&lt;&gt;</code> lets you give the type without writing it on the left.</p><p>rand 0.9 renamed things (<code>rand::rng().random_range(1..=100)</code>), which is why we pinned <code>rand@0.8</code> here. That is SemVer: before 1.0, a MINOR change may change the API.</p>'}
 ],
 prac: {q: '<p>Improve the game: (1) count the tries and show the count at the end, (2) after more than 10 tries, end with "You lost, the number was X", (3) warn when the number is outside 1–100.</p>', hint: 'Keep <code>let mut tries = 0;</code> outside the loop. To check the range, use <code>if !(1..=100).contains(&amp;guess)</code>.', sol: 'guess_prac.rs'},
 quiz: [
  {q: 'Why is guess mut before read_line?', o: ['Style', 'read_line writes into it', 'It is faster', 'It doesn\'t need to be'], a: 1, e: '&mut guess is lent out.'},
  {q: 'Why is trim() needed?', o: ['To remove spaces and the Enter (\\n)', 'To make it upper case', 'It isn\'t', 'To make a number'], a: 0, e: '"42\\n" doesn\'t parse.'},
  {q: 'What does continue do when parse() fails?', o: ['Stops the program', 'Goes back to the top of the loop and asks again', 'Makes you win', 'Nothing'], a: 1, e: 'Skips the rest and starts the next round.'},
  {q: 'What does cmp() return?', o: ['bool', 'Ordering (Less/Greater/Equal)', 'i32', 'String'], a: 1, e: 'The std::cmp::Ordering enum.'}
 ]
});
