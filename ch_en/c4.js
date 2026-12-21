/* Part 4: The standard library */
CH.push({
 id: 'vec', p: 4, t: 'Vec: a list that can grow and shrink', en: 'Vec<T>', lv: 1, min: 25,
 kid: '<p>An array was like an egg tray: a fixed number of slots. A <b>Vec</b> is a magic bag: keep putting things in and the bag grows by itself! What really happens inside is that when the bag is full it fetches a bag twice as big, moves everything into the new bag and gives the old one back.</p>',
 goals: ['Ways to create a Vec', 'push, pop, insert, remove, get, len', 'len and capacity: how it grows inside (animation and lab)', 'Looping, sort, dedup, retain, contains', 'Why you can\'t push while looping'],
 b: [
  {code: 'vec1.rs', t: 'Everything you need to do with a Vec'},
  {lab: 'vec'},
  {scene: {t: 'What happens when a Vec is full, and why you can\'t push while holding &v[0]', w: 600, h: 250, code: `let mut v = vec![1, 2];  // cap 2
let first = &v[0];
v.push(3);  // would be an error!
println!("{}", first);`, frames: [
   F(0, 'v: len 2, capacity 2. Both slots are full.', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 2 · cap 2'), B('h0', 300, 40, 60, 44, '1', 's'), B('h1', 362, 40, 60, 44, '2', 's'), A('av', 190, 120, 300, 66, 's')]),
   F(1, '<code>first = &amp;v[0]</code>: first points straight at the first slot on the heap.', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 2 · cap 2'), B('h0', 300, 40, 60, 44, '1', 'g'), B('h1', 362, 40, 60, 44, '2', 's'), A('av', 190, 120, 300, 66, 's'), B('f', 20, 190, 170, 44, 'first: &i32', 'g'), A('af', 190, 205, 330, 84, 'g', .15)]),
   F(2, 'Suppose push(3) were allowed to run: there is no room! The Vec takes a new 4-slot block somewhere else, copies 1 and 2, puts 3 in...', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 3 · cap 4'), B('h0', 300, 40, 60, 44, '1', 's'), B('h1', 362, 40, 60, 44, '2', 's'), B('n0', 300, 150, 60, 44, '1', 'y'), B('n1', 362, 150, 60, 44, '2', 'y'), B('n2', 424, 150, 60, 44, '3', 'y'), B('n3', 486, 150, 60, 44, '', 'm'), A('av', 190, 128, 300, 170, 'y'), B('f', 20, 190, 170, 44, 'first: &i32', 'g'), A('af', 190, 205, 330, 84, 'g', .15)]),
   F(3, '...then gives the old block back (free). But <b>first still points at the old address</b>: dead memory! In C++ this is the famous "iterator invalidation" bug. So Rust stops the push itself: <code>E0502: cannot borrow `v` as mutable because it is also borrowed as immutable</code>.', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 3 · cap 4'), B('h0', 300, 40, 60, 44, '?', 'x', '', .5), B('h1', 362, 40, 60, 44, '?', 'x', '', .5), B('n0', 300, 150, 60, 44, '1', 's'), B('n1', 362, 150, 60, 44, '2', 's'), B('n2', 424, 150, 60, 44, '3', 's'), B('n3', 486, 150, 60, 44, '', 'm'), A('av', 190, 128, 300, 170, 's'), B('f', 20, 190, 170, 44, 'first: &i32', 'x'), A('af', 190, 205, 330, 84, 'x', .15), T('e', 470, 70, 'dangling!', 'x', 18, 'middle')]),
   F(3, 'The fix: finish using first before the push, or copy the value instead of keeping a reference (<code>let first = v[0];</code>, since i32 is Copy).', [B('v', 20, 100, 170, 54, 'v', 'g', 'ptr · len 3 · cap 4'), B('n0', 300, 150, 60, 44, '1', 's'), B('n1', 362, 150, 60, 44, '2', 's'), B('n2', 424, 150, 60, 44, '3', 's'), B('n3', 486, 150, 60, 44, '', 'm'), A('av', 190, 128, 300, 170, 's'), B('f', 20, 190, 170, 44, 'first = 1 (copy)', 'g')])
  ]}},
  {table: [['Task', 'Method', 'Cost'], ['Add to / take from the end', '<code>push</code> / <code>pop</code>', 'Very fast (O(1) on average)'], ['Insert / remove in the middle', '<code>insert(i, x)</code> / <code>remove(i)</code>', 'Slow (everything after must shift, O(n))'], ['Fast removal without keeping order', '<code>swap_remove(i)</code>', 'Fast (moves the last one into the gap)'], ['Read safely', '<code>get(i)</code> → Option', 'Fast'], ['Search', '<code>contains</code>, <code>iter().position</code>', 'O(n); if sorted, <code>binary_search</code> is O(log n)'], ['Sort', '<code>sort</code>, <code>sort_unstable</code>, <code>sort_by_key</code>', 'O(n log n)'], ['Filter', '<code>retain(|x| ...)</code>, <code>dedup</code>', 'O(n)']]},
  {tip: 'If you know in advance how many elements are coming, start with <code>Vec::with_capacity(n)</code>: it saves the cost of growing and copying again and again. To join two Vecs use <code>extend</code>; to take just part of one use a slice <code>&amp;v[a..b]</code>.'},
  {deep: '<p>Inside, a Vec is a <code>RawVec</code> (ptr + capacity) plus len: 24 bytes on the stack in total. The growth rule: on the first push into an empty Vec of small elements the capacity becomes 4, then it doubles each time. That means n pushes copy fewer than 2n elements in total, so the average cost is O(1) (amortized). Capacity never shrinks by itself; <code>shrink_to_fit</code> shrinks it.</p><p><code>v[i]</code> indexing checks the bounds every time, but with an iterator (<code>for x in &amp;v</code>) the optimizer usually removes the checks and can also vectorize with SIMD. A Vec of a zero-sized type never allocates. For small lists on the stack, the <code>smallvec</code>/<code>arrayvec</code> crates are popular.</p>'}
 ],
 prac: {q: '<p>Take a <code>Vec&lt;i32&gt;</code> and: (1) remove all negative numbers (<code>retain</code>), (2) sort from largest to smallest, (3) remove duplicates, (4) take the first 3, (5) find the total and the average.</p>', sol: 'vec_prac.rs'},
 quiz: [
  {q: 'What if v[10] is out of bounds?', o: ['None', 'panic', '0', 'Compile error'], a: 1, e: 'get(10) gives None.'},
  {q: 'The difference between len and capacity?', o: ['The same', 'len = how many now; capacity = how many fit without new memory', 'capacity is always smaller', 'len is in bytes'], a: 1, e: 'See the lab.'},
  {q: 'Why can\'t you call v.push() while holding &v[0]?', o: ['Style', 'If push moves the Vec, the reference would read dead memory', 'push is slow', 'You can'], a: 1, e: 'Iterator invalidation.'},
  {q: 'To remove a middle element quickly without keeping order?', o: ['remove', 'swap_remove', 'pop', 'clear'], a: 1, e: 'It moves the last element into the gap.'}
 ]
});

CH.push({
 id: 'strings', p: 4, t: 'String, &str and UTF-8 (with non-English text)', en: 'Strings & UTF-8', lv: 2, min: 25,
 kid: '<p>English letters are like small toys: each fits in one small slot. But a Bengali letter is a bit bigger and needs three slots! And an emoji is bigger still: four slots. So Rust says: "you can\'t get a character by slot number", because slot 1 might be right in the middle of a Bengali letter!</p>',
 goals: ['Creating and changing Strings: push, push_str, insert, +, format!', 'UTF-8: bytes, chars and graphemes', 'Why you can\'t write <code>s[0]</code>', 'Walking through text: chars, bytes, char_indices, split, lines', 'Useful methods: trim, replace, to_uppercase, contains, find, parse'],
 b: [
  {code: 'strings1.rs', t: 'Creating and changing a String'},
  {lab: 'utf8'},
  {h2: 'Three levels of "character"'},
  {table: [['Level', 'How to get it', 'Count in "নমস্কার" (Bengali for "hello")'], ['Bytes (UTF-8)', '<code>s.len()</code>, <code>s.bytes()</code>', '21'], ['char (Unicode scalar)', '<code>s.chars()</code>', '7 (ন ম স ্ ক া র)'], ['Grapheme (what a person sees)', 'the <code>unicode-segmentation</code> crate', '4 (ন, ম, স্কা, র)']]},
  {p: 'In scripts like Bengali or Hindi, conjuncts and vowel signs (া, ি, ্) are separate chars but look like one letter. So for jobs like "reverse the text" or "the first letter", <code>chars()</code> can give wrong results for such text; you need a grapheme crate for the correct result. The same goes for emoji made of several code points, like 👍🏽.'},
  {code: 'strings2.rs', t: 'Working safely with non-English text'},
  {code: 'strings3.rs', t: 'What people see: graphemes (cargo add unicode-segmentation)'},
  {warn: '1. <code>s[0]</code> doesn\'t compile: <code>the type `str` cannot be indexed by `{integer}`</code>.<br>2. <code>&amp;s[0..1]</code> panics on multi-byte text: <code>byte index 1 is not a char boundary</code>. Safe: <code>s.get(0..3)</code> (an Option) or <code>s.chars().next()</code>.<br>3. In <code>s1 + &amp;s2</code>, s1 is <b>moved</b> (so its space can be reused); when joining several pieces, <code>format!</code> is clearer and safer.'},
  {deep: '<p>Inside, a <code>String</code> is really a <code>Vec&lt;u8&gt;</code>, with the guarantee that the bytes are always valid UTF-8. That is why <code>String::from_utf8(bytes)</code> returns a Result (Err if invalid), and <code>from_utf8_lossy</code> replaces bad bytes with <code>�</code>. In UTF-8 an ASCII character is 1 byte (0xxxxxxx), Bengali (U+0980–U+09FF) is 3 bytes (1110xxxx 10xxxxxx 10xxxxxx), and emoji are 4 bytes. Thanks to this design you can tell from any single byte whether it starts a character.</p><p>Other string types: <code>OsString</code>/<code>OsStr</code> (operating system names, UTF-16 on Windows), <code>PathBuf</code>/<code>Path</code> (file paths), <code>CString</code>/<code>CStr</code> (C\'s zero-terminated strings, for FFI) and <code>Cow&lt;str&gt;</code> (copy only when needed: "clone on write"). Before comparing text you may need Unicode normalization (NFC): text that looks the same can be stored as different bytes.</p>'}
 ],
 prac: {q: '<p>Write a function that says how many words, chars and bytes a sentence has; another that capitalizes the first letter of every word ("hello rust world" → "Hello Rust World"); and one that says whether a word is a palindrome.</p>', sol: 'strings_prac.rs'},
 quiz: [
  {q: '"বাংলা".len() = ?', o: ['5', '15', '3', '10'], a: 1, e: '5 chars × 3 bytes.'},
  {q: 'How do you safely get the first char of a String?', o: ['s[0]', 's.chars().next()', '&s[0..1]', 's.first()'], a: 1, e: 'It returns an Option<char>.'},
  {q: 'let s3 = s1 + &s2; what is s1 after this?', o: ['Valid', 'Moved', 'Empty', 'Equal to s2'], a: 1, e: '+ consumes the String on the left.'},
  {q: '"  hi \\n".trim() = ?', o: ['"hi"', '"  hi"', '"hi \\n"', 'error'], a: 0, e: 'It trims whitespace from both ends.'}
 ]
});

CH.push({
 id: 'maps', p: 4, t: 'HashMap, HashSet and other collections', en: 'HashMap & collections', lv: 2, min: 25,
 kid: '<p>In a dictionary you look up a word and find its meaning next to it. The word is the <b>key</b>, the meaning is the <b>value</b>. A <b>HashMap</b> is a magic dictionary: even with millions of words it finds one in the blink of an eye, because from each key it has already worked out which shelf to keep it on.</p>',
 goals: ['HashMap: insert, get, entry, remove, looping', 'How hashing really works (animation)', 'Ownership: inserting into a map moves the key/value', 'HashSet, BTreeMap, BTreeSet, VecDeque, BinaryHeap: which one when'],
 b: [
  {scene: {t: 'Inside a HashMap: hash it, then shelve it', w: 600, h: 260, frames: [
   F(-1, 'Inside a HashMap there are a number of shelves (buckets). Each key goes through a hash function that turns it into a number, and that number decides which shelf it goes on.', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, '', 'm', 'shelf ' + i)).concat([B('hf', 180, 110, 130, 50, 'hash()', 'y')])),
   F(-1, '<code>insert("mango", 50)</code>: the hash of "mango" gives shelf 3. The pair goes there.', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango → 50' : '', i === 3 ? 'g' : 'm', 'shelf ' + i)).concat([B('k', 20, 110, 120, 50, '"mango"', 's'), A('a1', 140, 135, 180, 135, 's'), B('hf', 180, 110, 130, 50, 'hash() = 3', 'y'), A('a2', 310, 135, 380, 148, 'g')])),
   F(-1, '<code>insert("berry", 30)</code> → shelf 1. <code>insert("banana", 20)</code> → shelf 5.', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango → 50' : i === 1 ? 'berry → 30' : i === 5 ? 'banana → 20' : '', i === 3 || i === 1 || i === 5 ? 'g' : 'm', 'shelf ' + i)).concat([B('hf', 180, 110, 130, 50, 'hash()', 'y')])),
   F(-1, '<code>get("mango")</code>: hash it again → 3 → go straight to shelf 3 and find 50. No need to walk the whole list, so it takes about the same time with a million elements (O(1) on average).', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango → 50' : i === 1 ? 'berry → 30' : i === 5 ? 'banana → 20' : '', i === 3 ? 'r' : i === 1 || i === 5 ? 's' : 'm', 'shelf ' + i)).concat([B('k', 20, 110, 120, 50, '"mango"?', 's'), A('a1', 140, 135, 180, 135, 's'), B('hf', 180, 110, 130, 50, 'hash() = 3', 'y'), A('a2', 310, 135, 380, 148, 'r'), T('o', 100, 220, 'Some(&50)', 'g', 18, 'middle')])),
   F(-1, 'When two keys land on the same shelf (a collision), they are kept side by side and found by comparing. When the shelves get too full, the HashMap grows and rearranges everything, just like a Vec.', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango, lychee' : i === 1 ? 'berry → 30' : i === 5 ? 'banana → 20' : '', i === 3 ? 'y' : i === 1 || i === 5 ? 's' : 'm', 'shelf ' + i)).concat([B('k', 20, 110, 120, 50, '"lychee"', 's'), A('a1', 140, 135, 180, 135, 's'), B('hf', 180, 110, 130, 50, 'hash() = 3', 'y'), A('a2', 310, 135, 380, 148, 'y')]))
  ]}},
  {code: 'maps1.rs', t: 'Everything about using HashMap'},
  {tip: 'Remember the <code>entry</code> API: "insert it if missing, then give me a reference to it" in one line: <code>*counts.entry(word).or_insert(0) += 1;</code>. Counting words, grouping, caching: it is useful everywhere.', tt: 'The most useful pattern'},
  {h2: 'Which collection when'},
  {table: [['Collection', 'What', 'When to use'], ['<code>Vec&lt;T&gt;</code>', 'An ordered list', 'Almost always the first choice'], ['<code>VecDeque&lt;T&gt;</code>', 'Fast add/remove at both ends', 'Queues, BFS'], ['<code>HashMap&lt;K,V&gt;</code>', 'key → value, unordered', 'Fast lookup, counting, caching'], ['<code>BTreeMap&lt;K,V&gt;</code>', 'key → value, sorted by key', 'Looping in sorted order, range queries'], ['<code>HashSet&lt;T&gt;</code>', 'A set of unique values', 'Removing duplicates, "is it there?"'], ['<code>BTreeSet&lt;T&gt;</code>', 'A sorted set of unique values', 'A sorted unique list'], ['<code>BinaryHeap&lt;T&gt;</code>', 'The largest is always on top', 'Priority queues, top-k']]},
  {code: 'maps2.rs', t: 'HashSet, BTreeMap, VecDeque, BinaryHeap'},
  {warn: '1. A HashMap\'s iteration order is random and changes from run to run. If you need an order, use a BTreeMap, or collect into a Vec and sort.<br>2. <code>map.insert(key, value)</code> moves a String key/value. To use it afterwards, clone it or use a reference.<br>3. <code>map["key"]</code> panics if the key is missing; <code>map.get("key")</code> is safe.'},
  {deep: '<p>Rust\'s HashMap is built on Google\'s <b>SwissTable</b> algorithm (the hashbrown crate), which checks 16 slots at once with SIMD. The default hasher is <b>SipHash-1-3</b>, which protects against HashDoS attacks (deliberately sending millions of keys that land on one shelf to slow a server down), with a random seed for each HashMap. When you don\'t need that protection (compilers, games), <code>FxHashMap</code> or <code>ahash</code> are much faster.</p><p>To be a key, a type must implement <code>Eq + Hash</code> (f64 can\'t, because of NaN). One essential contract: if <code>a == b</code>, then <code>hash(a) == hash(b)</code> must hold. BTreeMap is a B-tree (up to 11 keys per node): cache-friendly, and <code>range(a..b)</code> gives range queries.</p>'}
 ],
 prac: {q: '<p>Count how many times each word appears in a paragraph (<code>HashMap&lt;&amp;str, usize&gt;</code>), then show the 3 most frequent words in order. Then do the same with a BTreeMap and see what changes in the order.</p>', hint: 'Turn the HashMap into a <code>Vec&lt;(&amp;str, usize)&gt;</code> and use <code>sort_by(|a, b| b.1.cmp(&amp;a.1))</code>.', sol: 'maps_prac.rs'},
 quiz: [
  {q: 'How fast is a HashMap lookup on average?', o: ['O(n)', 'O(1)', 'O(n²)', 'O(log n)'], a: 1, e: 'The hash goes straight to the shelf.'},
  {q: 'To loop in order sorted by key?', o: ['HashMap', 'BTreeMap', 'HashSet', 'VecDeque'], a: 1, e: 'A B-tree keeps things sorted.'},
  {q: 'What does map.get(&k) return?', o: ['V', 'Option<&V>', 'Result', 'bool'], a: 1, e: 'None if missing.'},
  {q: 'Which is natural for removing duplicates?', o: ['HashSet', 'BinaryHeap', 'VecDeque', 'String'], a: 0, e: 'A set holds each value once.'}
 ]
});

CH.push({
 id: 'errors', p: 4, t: 'Error handling: panic, Result and ?', en: 'Error handling', lv: 2, min: 35,
 kid: '<p>You start cooking and find the salt has run out. What do you do? Two options: (1) drop everything, scream and run away. That is a <b>panic</b>. (2) Go and tell Mum "there is no salt, what should I do?", and Mum decides whether to go to the shop or cook something else. That is a <b>Result</b>: reporting the problem so that whoever knows best can decide. Rust prefers the second way!</p>',
 goals: ['When to use panic!, and when not to', 'Result&lt;T, E&gt;: Ok and Err', 'The ? operator: sending errors upwards (animation)', 'Your own error type: enum + Display + Error + From', 'Box&lt;dyn Error&gt;, Result from main, anyhow/thiserror'],
 b: [
  {h2: 'Two kinds of error'},
  {cmp: [['Recoverable: Result', 'A missing file, the network being down, bad input: these are normal events. The function returns a <code>Result&lt;T, E&gt;</code> and the caller decides what to do.'], ['Unrecoverable: panic!', 'A programmer\'s bug: something that should never happen (an out-of-bounds index, an impossible state). The program stops and unwinds the stack, cleaning up memory.']]},
  {code: 'option_result_def.txt', t: 'Result in the standard library', norun: true},
  {code: 'errors1.rs', t: 'Working with Result'},
  {h2: 'The ? operator: send the error upwards'},
  {scene: {t: 'How ? carries an error from one function to another', w: 600, h: 260, code: `fn read_num(path: &str) -> Result<i32, AppError> {
    let text = fs::read_to_string(path)?;
    let n = text.trim().parse::<i32>()?;
    Ok(n * 2)
}
fn main() {
    match read_num("num.txt") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("problem: {}", e),
    }
}`, frames: [
   F(6, 'main calls read_num. Two frames on the stack.', [B('m', 20, 190, 260, 50, 'main', 'm'), B('r', 20, 120, 260, 50, 'read_num("num.txt")', 's')]),
   F(1, '<b>Case A:</b> the file exists and contains "21". <code>read_to_string</code> gives <code>Ok("21\\n")</code>. <b>?</b> sees Ok, takes the value out and puts it in text, and the code carries on.', [B('m', 20, 190, 260, 50, 'main', 'm'), B('r', 20, 120, 260, 50, 'read_num', 's'), B('ok', 330, 120, 250, 50, 'Ok("21\\n") → text', 'g')]),
   F(3, 'parse gives <code>Ok(21)</code> → n = 21 → returns <code>Ok(42)</code>. main\'s match takes the Ok branch and prints <b>42</b>.', [B('m', 20, 190, 260, 50, 'main', 'g'), A('up', 150, 170, 150, 190, 'g'), B('ok', 330, 120, 250, 50, 'Ok(42)', 'g'), T('o', 455, 230, 'output: 42', 'g', 16, 'middle')]),
   F(1, '<b>Case B:</b> the file doesn\'t exist! <code>read_to_string</code> gives <code>Err(NotFound)</code>. <b>?</b> sees Err and <b>immediately</b> leaves read_num: the following lines never run.', [B('m', 20, 190, 260, 50, 'main', 'm'), B('r', 20, 120, 260, 50, 'read_num', 'x'), B('er', 330, 120, 250, 50, 'Err(NotFound)', 'x')]),
   F(0, '? doesn\'t just return: it also uses the <code>From</code> trait to convert the io::Error into our function\'s error type (AppError). The error travels up to main.', [B('m', 20, 190, 260, 50, 'main', 'y'), A('up', 150, 120, 150, 190, 'x'), B('er', 330, 190, 250, 50, 'Err(AppError::Io)', 'x')]),
   F(8, 'main\'s match takes the Err branch and shows a friendly message. The program didn\'t crash, no try/catch was needed, and the types alone tell you which functions can fail.', [B('m', 20, 190, 260, 50, 'main: Err branch', 'g'), T('o', 430, 160, 'problem: could not read the file', 'g', 16, 'middle')])
  ]}},
  {code: 'errors2.rs', t: 'Your own error type + From + ?'},
  {p: 'In small programs and prototypes, making an error type for everything is a hassle. Then use <code>Box&lt;dyn std::error::Error&gt;</code>: "any error". And main itself can return a Result, so ? works in main too.'},
  {code: 'errors3.rs', t: 'Box<dyn Error> and Result from main'},
  {table: [['Situation', 'What to use'], ['Learning, prototypes, tests', '<code>unwrap()</code> / <code>expect("why it failed")</code>'], ['Applications, CLIs, servers', '<code>anyhow::Result&lt;T&gt;</code> + <code>.context("...")</code>'], ['Libraries (others will use them)', 'Your own error enum, with <code>thiserror</code>'], ['Truly impossible states / bugs', '<code>panic!</code>, <code>unreachable!</code>, <code>assert!</code>']]},
  {warn: '1. <code>?</code> only works in a function whose return type is <code>Result</code> or <code>Option</code>. In a plain main you get: <code>the `?` operator can only be used in a function that returns `Result` or `Option`</code>. The fix is to make main <code>-&gt; Result&lt;(), Box&lt;dyn Error&gt;&gt;</code>.<br>2. Don\'t crash your users\' programs with <code>unwrap()</code>/<code>panic!</code> in library code.<br>3. Don\'t silently swallow errors with <code>Err(e) =&gt; {}</code>: at least log them.'},
  {deep: '<p><code>expr?</code> is roughly <code>match expr { Ok(v) =&gt; v, Err(e) =&gt; return Err(From::from(e)) }</code>, actually done through the <code>Try</code> trait, which also works for Option. Result is marked <code>#[must_use]</code>: the compiler warns if you ignore it.</p><p>A panic can happen in two ways: <b>unwind</b> (the default: unwinds the stack and runs every value\'s drop; <code>std::panic::catch_unwind</code> can catch it at a thread boundary) and <b>abort</b> (<code>panic = "abort"</code> in Cargo.toml: stop immediately, smaller binary). A panic in one thread doesn\'t stop the others; <code>join()</code> returns an Err. <code>RUST_BACKTRACE=1</code> shows the panic\'s full call chain. The Error trait\'s <code>source()</code> method builds an error chain (the chain of causes), which anyhow displays nicely.</p>'}
 ],
 prac: {q: '<p>Write <code>fn parse_config(text: &amp;str) -&gt; Result&lt;(String, u16), ConfigError&gt;</code>, where the input looks like <code>"host=localhost;port=8080"</code>. ConfigError is an enum: MissingHost, MissingPort, BadPort(String). Implement Display, and test three kinds of input in main: correct, without a port, and with a bad port.</p>', hint: '<code>text.split(\';\')</code>, then <code>split_once(\'=\')</code> on each part; to parse the port, <code>.parse::&lt;u16&gt;().map_err(|_| ConfigError::BadPort(v.to_string()))?</code>.', sol: 'errors_prac.rs'},
 quiz: [
  {q: 'For a normal failure like a missing file?', o: ['panic!', 'Result', 'unwrap', 'exit'], a: 1, e: 'Let the caller decide.'},
  {q: 'What does ? do when it gets an Err?', o: ['panic', 'Converts it with From and returns the Err immediately', 'Ignores it', 'Tries again'], a: 1, e: 'An early return.'},
  {q: 'The popular crate for a library\'s own error types?', o: ['anyhow', 'thiserror', 'serde', 'tokio'], a: 1, e: 'Applications use anyhow.'},
  {q: 'To use ? in main?', o: ['Impossible', 'main -> Result<(), Box<dyn Error>>', 'unsafe', '#[main]'], a: 1, e: 'main can return a Result too.'},
  {q: 'What does RUST_BACKTRACE=1 do?', o: ['Hides errors', 'Shows the panic\'s call chain', 'Makes it faster', 'Nothing'], a: 1, e: 'Useful for debugging.'}
 ]
});

CH.push({
 id: 'modules', p: 4, t: 'Modules, crates, packages and workspaces', en: 'Modules & crates', lv: 2, min: 25,
 kid: '<p>In a big school, not every student sits in one room: there are separate classes and sections. Each room keeps its own things to itself (private), and some things are open to everyone (public), like the library. Rust\'s <b>modules</b> are those rooms: they keep a big program neatly divided.</p>',
 goals: ['The package → crate → module → item hierarchy', '<code>mod</code>, <code>pub</code>, <code>use</code>, paths (<code>crate::</code>, <code>super::</code>, <code>self::</code>)', 'Putting modules in separate files', 'Visibility: pub, pub(crate), struct fields', 'lib + bin together, workspaces'],
 b: [
  {h2: 'Four levels'},
  {table: [['Level', 'What', 'Example'], ['Package', 'A project with a <code>Cargo.toml</code>', '<code>shop/</code>'], ['Crate', 'The unit of compilation: one binary or library', '<code>src/main.rs</code> (bin), <code>src/lib.rs</code> (lib)'], ['Module', 'A named room inside a crate', '<code>mod cart;</code>, <code>mod payment { … }</code>'], ['Item', 'Functions, structs, enums, traits, consts…', '<code>pub fn total()</code>']]},
  {code: 'modules1.rs', t: 'Modules, pub and use in one file'},
  {h2: 'Modules in separate files'},
  {term: 'shop/\n├── Cargo.toml\n└── src/\n    ├── main.rs          // mod cart; mod payment;  ← declarations\n    ├── cart.rs          // inside the cart module\n    └── payment/\n        ├── mod.rs       // or src/payment.rs: the payment module\n        └── card.rs      // inside payment: pub mod card;'},
  {p: 'Write <code>mod cart;</code> in <code>main.rs</code> and the compiler looks for <code>src/cart.rs</code>. For nested modules there are two equivalent styles: <code>src/payment/mod.rs</code> (the older one), or <code>src/payment.rs</code> + <code>src/payment/card.rs</code> (newer, now more common). Creating the file isn\'t enough: you must declare it with <code>mod</code>.'},
  {h2: 'Visibility'},
  {table: [['Written', 'Who can see it'], ['(nothing)', 'Only the same module and its child modules'], ['<code>pub</code>', 'Everyone (if every step of the path is pub too)'], ['<code>pub(crate)</code>', 'Everyone inside this crate, nobody outside'], ['<code>pub(super)</code>', 'Only the parent module'], ['<code>pub</code> on a struct', 'The type is visible, but each field must be made pub separately'], ['<code>pub</code> on an enum', 'All variants are automatically pub']]},
  {tip: 'Keeping a library and a binary together is best practice: the real logic goes in <code>src/lib.rs</code> (easy to test), and <code>src/main.rs</code> is just a thin wrapper that calls the library with <code>use my_crate::…;</code>. Big projects keep several crates in a <b>workspace</b>: <code>[workspace] members = ["core", "cli", "server"]</code> in the root Cargo.toml.', tt: 'Organizing a project'},
  {deep: '<p>Rust\'s privacy is module-based, not type-based: any code in the same module can see a struct\'s private fields, and a child module can see all its parent\'s private items (that is how a test module tests private functions). <code>pub use</code> re-exports, hiding the internal structure behind a tidy public API (<code>pub use self::payment::card::Card;</code>). Every crate automatically imports the <b>prelude</b> at the start (<code>Vec</code>, <code>String</code>, <code>Option</code>, <code>Some</code>, <code>Box</code>, <code>Clone</code> and so on), which is why these need no use.</p><p>Each crate compiles separately (incrementally, in parallel), so splitting a big project into several crates speeds up compilation. Inside a crate, the compiler further splits the work into "codegen units" that run in parallel.</p>'}
 ],
 prac: {q: '<p>Make a <code>library</code> module containing <code>books</code> (pub struct Book, with one private field) and <code>members</code> submodules. Use <code>pub use</code> so Book is available directly as <code>library::Book</code>, and add a helper function with <code>pub(crate) fn</code>.</p>', sol: 'modules_prac.rs'},
 quiz: [
  {q: 'The default visibility in Rust?', o: ['public', 'private', 'crate', 'protected'], a: 1, e: 'Only what is needed is made pub.'},
  {q: 'To use the file src/cart.rs, in main.rs you write?', o: ['import cart;', 'mod cart;', 'use cart;', 'nothing'], a: 1, e: 'Declare it with mod.'},
  {q: 'What does pub(crate) mean?', o: ['For everyone', 'For everyone inside this crate', 'Only the parent', 'For nobody'], a: 1, e: 'Other crates can\'t see it.'},
  {q: 'Where does a super:: path start from?', o: ['The crate root', 'The parent module', 'This module', 'std'], a: 1, e: 'One level up.'}
 ]
});

CH.push({
 id: 'testing', p: 4, t: 'Testing and documentation', en: 'Testing & docs', lv: 2, min: 25,
 kid: '<p>Before an exam you quiz yourself and check your answers, so mistakes get caught right away. Programmers "examine" their code too: they write small programs that check "does the add function really give 2 + 3 = 5?" That is a <b>test</b>. Write it once, and after every change one command checks everything!</p>',
 goals: ['<code>#[test]</code>, <code>assert!</code>, <code>assert_eq!</code>, <code>assert_ne!</code>', '<code>#[should_panic]</code>, tests returning Result, <code>#[ignore]</code>', 'Unit tests, integration tests (<code>tests/</code>), doc tests', 'Useful cargo test flags', 'Doc comments and cargo doc'],
 b: [
  {code: 'testing1.rs', t: 'src/lib.rs: code and its tests side by side'},
  {p: 'Below the code block above is this file\'s <b>real</b> <code>cargo test</code> output. Each <code>#[test]</code> function is a separate test; it passes if it doesn\'t panic.'},
  {table: [['Command', 'What it does'], ['<code>cargo test</code>', 'Everything: unit, integration and doc tests'], ['<code>cargo test area</code>', 'Tests with "area" in their name'], ['<code>cargo test -- --nocapture</code>', 'Show the tests\' println! output'], ['<code>cargo test -- --ignored</code>', 'Only the (slow) tests marked #[ignore]'], ['<code>cargo test --test api</code>', 'Only tests/api.rs'], ['<code>cargo test --doc</code>', 'Only doc tests']]},
  {h2: 'Three kinds of test'},
  {cmp: [['Unit tests', 'In the code file itself, inside <code>#[cfg(test)] mod tests</code>. Private functions can be tested too.'], ['Integration tests', 'Separate files in the <code>tests/</code> folder: they use the library like an outside user, through the pub API only.']]},
  {term: '# tests/integration.rs\nuse my_crate::{add, Rectangle};\n\n#[test]\nfn full_flow() {\n    let r = Rectangle::new(2, 3);\n    assert_eq!(add(r.area() as i32, 1), 7);\n}'},
  {p: '<b>Doc tests:</b> <code>cargo test</code> runs the <code>```</code> code blocks inside <code>///</code> comments. So the examples in your documentation can never go stale or wrong: if one is wrong, the test fails!'},
  {tip: 'Rules for good tests: one test checks one thing; the name tells you what is checked (<code>withdraw_more_than_balance_fails</code>); always include edge cases (0, empty, maximum, negative). When you find a bug, first write a test that catches it, then fix it, and that bug will never come back.', tt: 'Writing good tests'},
  {deep: '<p><code>cargo test</code> runs every test in parallel on separate threads, so tests shouldn\'t depend on each other (writing the same file, global state); if they must, use <code>-- --test-threads=1</code>. The test binary is really a separate program built with <code>rustc --test</code>, whose main is the test runner.</p><p>Advanced testing: <b>proptest</b>/<b>quickcheck</b> (property-based: check a rule against thousands of random inputs), <b>insta</b> (snapshots), <b>cargo-nextest</b> (a faster runner), <b>cargo-fuzz</b> (fuzzing: hunting for crashes with random bytes), <b>Miri</b> (<code>cargo +nightly miri test</code>: catches undefined behaviour in unsafe code), and <code>cargo llvm-cov</code> (code coverage). For benchmarks, <b>criterion</b> (Part 8).</p>'}
 ],
 prac: {q: '<p>Write tests for the <code>BankAccount</code> from the earlier chapter: depositing increases the balance, withdrawing too much returns false and leaves the balance unchanged, depositing zero changes nothing. Also write a doc comment with a doc test.</p>', sol: 'testing_prac.rs'},
 quiz: [
  {q: 'When is a #[cfg(test)] module compiled?', o: ['Always', 'Only for cargo test', 'In release', 'Never'], a: 1, e: 'It doesn\'t go into the production binary.'},
  {q: 'Where do integration tests live?', o: ['src/', 'tests/', 'target/', 'docs/'], a: 1, e: 'They only use the pub API.'},
  {q: 'Code examples in doc comments?', o: ['Just text', 'Checked by running cargo test', 'Not compiled', 'HTML only'], a: 1, e: 'Doc tests.'},
  {q: 'When a panic is the expected outcome?', o: ['#[ignore]', '#[should_panic]', '#[panic]', 'assert!'], a: 1, e: 'You can match the message too with expected = "...".'}
 ]
});
