/* Interactive labs + the home-page scene. Each LAB(el) fills its element. */
{
const q = (el, s) => el.querySelector(s);

/* ---------- home scene: ownership in 6 steps ---------- */
const STK = T('lS', 20, 28, 'Stack', 'r', 16), HP = T('lH', 330, 28, 'Heap', 's', 16);
window.HERO_SCENE = {
  t: 'ওনারশিপ এক নজরে: Move, Clone আর Drop',
  w: 600, h: 300,
  code: `fn main() {
    let s1 = String::from("Rust");
    let s2 = s1;          // Move
    println!("{}", s2);
    let s3 = s2.clone();  // Clone
}   // drop`,
  frames: [
    F(0, 'প্রোগ্রাম শুরু। এখনো মেমরি খালি। নিচের <b>▶ চালান</b> চাপুন অথবা <b>▶|</b> দিয়ে এক ধাপ করে এগোন।', [STK, HP]),
    F(1, '<b>s1</b> তৈরি হলো। Stack-এ থাকে একটা ছোট কার্ড (ঠিকানা, দৈর্ঘ্য, ধারণক্ষমতা), আর আসল অক্ষরগুলো "Rust" থাকে Heap-এ। s1 হলো এই ডেটার <b>মালিক</b>।', [STK, HP,
      B('s1', 20, 50, 210, 54, 's1', 'r', 'ptr · len 4 · cap 4'), B('h1', 330, 54, 250, 48, 'R u s t', 's'), A('a1', 230, 77, 330, 78, 'r')]),
    F(2, '<b>Move!</b> s1-এর কার্ডটা s2-তে কপি হলো, কিন্তু Heap-এর ডেটা নয়। মালিকানা এখন <b>s2</b>-এর, আর s1 বাতিল (ধূসর)। দুজনেই মালিক হলে শেষে একই মেমরি দুবার মুছত।', [STK, HP,
      B('s1', 20, 50, 210, 54, 's1', 'm', 'moved — আর ব্যবহার করা যাবে না', .45), B('s2', 20, 140, 210, 54, 's2', 'r', 'ptr · len 4 · cap 4'), B('h1', 330, 54, 250, 48, 'R u s t', 's'), A('a2', 230, 167, 330, 82, 'r', .15)]),
    F(3, 's2 দিয়ে প্রিন্ট করা যায়, আউটপুট: <code>Rust</code>। কিন্তু এখানে <code>println!("{}", s1)</code> লিখলে কম্পাইলার এরর দিত: <code>borrow of moved value: s1</code>।', [STK, HP,
      B('s1', 20, 50, 210, 54, 's1', 'm', 'moved', .45), B('s2', 20, 140, 210, 54, 's2', 'g', 'ptr · len 4 · cap 4'), B('h1', 330, 54, 250, 48, 'R u s t', 's'), A('a2', 230, 167, 330, 82, 'r', .15), T('out', 330, 140, 'আউটপুট: Rust', 'g', 16)]),
    F(4, '<b>Clone!</b> এবার Heap-এ সম্পূর্ণ নতুন একটি কপি তৈরি হলো, তার মালিক <b>s3</b>। এখন দুটি আলাদা মালিক, দুটি আলাদা মেমরি — কপি করতে বাড়তি সময় আর মেমরি লেগেছে।', [STK, HP,
      B('s1', 20, 50, 210, 54, 's1', 'm', 'moved', .45), B('s2', 20, 140, 210, 54, 's2', 'r', 'ptr · len 4 · cap 4'), B('s3', 20, 230, 210, 54, 's3', 'g', 'ptr · len 4 · cap 4'),
      B('h1', 330, 54, 250, 48, 'R u s t', 's'), B('h2', 330, 226, 250, 48, 'R u s t', 'g', 'নতুন কপি'), A('a2', 230, 167, 330, 82, 'r', .15), A('a3', 230, 257, 330, 252, 'g')]),
    F(5, '<b>}</b> — স্কোপ শেষ! রাস্ট নিজে থেকেই s3 আর s2-এর জন্য <code>drop()</code> ডাকে, Heap মেমরি ফেরত যায়। s1 তো আগেই moved, তাই তার জন্য কিছু করার নেই। কোনো গার্বেজ কালেক্টর নেই, হাতে <code>free()</code> লেখারও দরকার নেই।', [STK, HP,
      T('d1', 300, 150, 'drop() — সব মেমরি ফেরত দেওয়া হলো ✓', 'g', 19, 'middle')])
  ]
};

window.LABS = {};

/* ---------- format! playground ---------- */
LABS.fmt = el => {
  el.innerHTML = '<h4>হাতে-কলমে: println! ফরম্যাট খেলাঘর</h4><p style="margin:0">একটি ফরম্যাট বাছুন আর মান বদলান — দেখুন রাস্ট কী প্রিন্ট করবে।</p>' +
    '<div class="ctl2"><select id="fS" aria-label="ফরম্যাট">' + ['{}', '{:?}', '{:5}', '{:<8}', '{:>8}', '{:^8}', '{:*^9}', '{:08.2}', '{:.3}', '{:+}', '{:b}', '{:x}', '{:#x}', '{:e}'].map(x => '<option>' + x + '</option>').join('') + '</select>' +
    '<input id="fV" value="42.5" aria-label="মান" style="width:140px"></div><div class="term" id="fO"></div>';
  const run = () => {
    const f = q(el, '#fS').value, raw = q(el, '#fV').value.trim(), n = Number(raw), isN = raw !== '' && !isNaN(n);
    const isInt = isN && Number.isInteger(n) && !raw.includes('.');
    const lit = isN ? raw : '"' + raw + '"';
    let s, note = '';
    const pad = (t, w, al, fill = ' ') => { t = String(t); const k = Math.max(0, w - [...t].length); return al === '<' ? t + fill.repeat(k) : al === '^' ? fill.repeat(k >> 1) + t + fill.repeat(k - (k >> 1)) : fill.repeat(k) + t; };
    const base = isN ? (isInt ? String(n) : String(n)) : raw;
    switch (f) {
      case '{}': s = base; break;
      case '{:?}': s = isN ? (isInt ? String(n) : (Number.isInteger(n) ? n + '.0' : String(n))) : JSON.stringify(raw); note = 'Debug: String কোটসহ দেখায়, দশমিক সংখ্যা সবসময় দশমিকসহ (42.0)।'; break;
      case '{:5}': s = isN ? pad(base, 5, '>') : pad(base, 5, '<'); note = 'প্রস্থ ৫। সংখ্যা ডানে, টেক্সট বাঁয়ে বসে।'; break;
      case '{:<8}': s = pad(base, 8, '<') + '|'; note = '< বাঁয়ে সাজানো (| দেখানো হলো যাতে ফাঁকা জায়গা বোঝা যায়)।'; break;
      case '{:>8}': s = pad(base, 8, '>'); note = '> ডানে সাজানো।'; break;
      case '{:^8}': s = pad(base, 8, '^') + '|'; note = '^ মাঝখানে।'; break;
      case '{:*^9}': s = pad(base, 9, '^', '*'); note = 'ফাঁকা জায়গায় * দিয়ে ভরাট।'; break;
      case '{:08.2}': { const body = isN ? (isInt ? String(Math.abs(n)) : Math.abs(n).toFixed(2)) : null; s = isN ? (n < 0 ? '-' + pad(body, 7, '>', '0') : pad(body, 8, '>', '0')) : pad([...raw].slice(0, 2).join(''), 8, '<') + '|'; note = isN ? (isInt ? 'পূর্ণসংখ্যায় .2 উপেক্ষিত; প্রস্থ ৮, শূন্য দিয়ে ভরাট।' : 'মোট প্রস্থ ৮, শূন্য দিয়ে ভরাট, দশমিকের পর ২ ঘর।') : 'টেক্সটে .2 মানে ২ অক্ষর, আর 0-ভরাট টেক্সটে কাজ করে না।'; break; }
      case '{:.3}': s = isN ? (isInt ? String(n) : n.toFixed(3)) : [...raw].slice(0, 3).join(''); note = isN ? (isInt ? 'পূর্ণসংখ্যায় precision উপেক্ষিত হয়।' : 'দশমিকের পর ৩ ঘর।') : 'টেক্সটে .3 মানে প্রথম ৩টি অক্ষর।'; break;
      case '{:+}': s = isN ? (n >= 0 ? '+' : '') + base : raw; note = isN ? 'সবসময় চিহ্ন দেখায়।' : 'টেক্সটে + এর কোনো প্রভাব নেই।'; break;
      case '{:b}': s = isInt ? (n >>> 0).toString(2) : null; note = 'বাইনারি (শুধু পূর্ণসংখ্যা)।'; break;
      case '{:x}': s = isInt ? (n >>> 0).toString(16) : null; note = 'হেক্সাডেসিমাল (শুধু পূর্ণসংখ্যা)।'; break;
      case '{:#x}': s = isInt ? '0x' + (n >>> 0).toString(16) : null; note = '# দিলে 0x প্রিফিক্স।'; break;
      case '{:e}': s = isN ? n.toExponential().replace('e+', 'e') : null; note = 'বৈজ্ঞানিক নোটেশন।'; break;
    }
    q(el, '#fO').textContent = s === null ? '// কম্পাইল এরর: এই ফরম্যাট ' + (isN ? 'দশমিক সংখ্যায়' : 'টেক্সটে') + ' চলে না\n' : 'println!("' + f + '", ' + lit + ');\n→ ' + s + '\n// ' + note;
  };
  q(el, '#fS').oninput = run; q(el, '#fV').oninput = run; run();
};

/* ---------- integer overflow ---------- */
const RANGES = { u8: [0n, 255n], i8: [-128n, 127n], u16: [0n, 65535n], i16: [-32768n, 32767n], i32: [-2147483648n, 2147483647n], u32: [0n, 4294967295n] };
LABS.overflow = el => {
  el.innerHTML = '<h4>হাতে-কলমে: Integer Overflow ল্যাব</h4><p style="margin:0">টাইপ বাছুন, দুটি সংখ্যা যোগ করুন, আর দেখুন প্রতিটি পদ্ধতি সীমা পার হলে কী করে।</p>' +
    '<div class="ctl2"><select id="oT" aria-label="টাইপ">' + Object.keys(RANGES).map(t => '<option>' + t + '</option>').join('') + '</select><input id="oA" type="number" value="250" aria-label="প্রথম সংখ্যা" style="width:130px"><b>+</b><input id="oB" type="number" value="10" aria-label="দ্বিতীয় সংখ্যা" style="width:130px"></div><div id="oO"></div>';
  const run = () => {
    const t = q(el, '#oT').value, [lo, hi] = RANGES[t];
    let a, b; try { a = BigInt(q(el, '#oA').value || 0); b = BigInt(q(el, '#oB').value || 0); } catch { q(el, '#oO').textContent = 'পূর্ণসংখ্যা লিখুন।'; return; }
    if (a < lo || a > hi || b < lo || b > hi) { q(el, '#oO').innerHTML = '<p class="no">দুটি সংখ্যাই ' + t + '-এর সীমায় (' + lo + ' থেকে ' + hi + ') হতে হবে।</p>'; return; }
    const sum = a + b, span = hi - lo + 1n, inR = sum >= lo && sum <= hi, wrap = ((sum - lo) % span + span) % span + lo, sat = sum > hi ? hi : sum < lo ? lo : sum;
    const pos = Number((wrap - lo) * 1000n / span) / 10;
    const rows = [['গাণিতিক উত্তর', String(sum), ''], ['cargo run (debug)', inR ? String(sum) : "panic: 'attempt to add with overflow'", inR ? 'yes' : 'no'], ['cargo run --release', String(wrap) + (inR ? '' : '  ← চুপচাপ ঘুরে গেছে!'), inR ? 'yes' : 'no'],
      ['a.checked_add(b)', inR ? 'Some(' + sum + ')' : 'None', 'yes'], ['a.wrapping_add(b)', String(wrap), ''], ['a.saturating_add(b)', String(sat), ''], ['a.overflowing_add(b)', '(' + wrap + ', ' + !inR + ')', '']];
    q(el, '#oO').innerHTML = '<div style="position:relative;height:34px;margin:10px 0;background:linear-gradient(90deg,var(--sky2),var(--rust2));border-radius:8px"><span style="position:absolute;left:6px;top:6px;font-size:13px">' + lo + '</span><span style="position:absolute;right:6px;top:6px;font-size:13px">' + hi + '</span><i style="position:absolute;top:-4px;bottom:-4px;width:4px;background:var(--ink);border-radius:2px;left:calc(' + pos + '% - 2px);transition:left .4s"></i></div>' +
      '<div class="scroll"><table class="t"><thead><tr><th>পদ্ধতি</th><th>ফলাফল</th></tr></thead><tbody>' + rows.map(r => '<tr><td><code>' + esc(r[0]) + '</code></td><td class="mono ' + r[2] + '">' + esc(r[1]) + '</td></tr>').join('') + '</tbody></table></div>';
  };
  ['#oT', '#oA', '#oB'].forEach(s => q(el, s).oninput = run); run();
};

/* ---------- type sizes ---------- */
LABS.sizes = el => {
  const T = [['bool', 1, 'true/false'], ['u8 / i8', 1, '0..255 / -128..127'], ['char', 4, 'যেকোনো ইউনিকোড অক্ষর'], ['u16 / i16', 2, '0..65,535'], ['u32 / i32', 4, '±২১০ কোটি (i32)'], ['f32', 4, '৬–৭ অঙ্ক নির্ভুল'], ['u64 / i64', 8, 'বিশাল সংখ্যা'], ['f64', 8, '১৫–১৬ অঙ্ক নির্ভুল'], ['usize', 8, '৬৪-বিট মেশিনে'], ['&T (রেফারেন্স)', 8, 'একটি ঠিকানা'], ['&str / &[T]', 16, 'ঠিকানা + দৈর্ঘ্য'], ['String / Vec<T>', 24, 'ptr + len + cap'], ['Box<T>', 8, 'একটি ঠিকানা'], ['Option<Box<T>>', 8, 'None = null ঠিকানা (niche)'], ['u128 / i128', 16, 'অতি বিশাল']];
  el.innerHTML = '<h4>কোন টাইপ কত বাইট নেয়? (৬৪-বিট কম্পিউটারে, <code>std::mem::size_of</code>)</h4>' +
    T.map(([n, b, d]) => '<div style="display:grid;grid-template-columns:9.5em minmax(0,1fr) 7em;gap:8px;align-items:center;margin:5px 0;font-size:15px"><code>' + esc(n) + '</code><div style="background:var(--bg);border-radius:6px;height:22px"><i style="display:block;height:100%;width:' + (b / 24 * 100) + '%;background:var(--rust);border-radius:6px;opacity:.85"></i></div><span class="mono" style="font-size:13.5px">' + b + ' বাইট</span></div><div style="margin:-4px 0 6px 10.2em;font-size:13px;color:var(--mute)">' + d + '</div>').join('');
};

/* ---------- borrow checker ---------- */
const BC = [
  { n: 'অনেক &T', ok: 1, code: 'let s = String::from("hi");\nlet r1 = &s;\nlet r2 = &s;\nprintln!("{} {}", r1, r2);', out: 'hi hi', ex: 'একসাথে যত খুশি Immutable রেফারেন্স রাখা যায় — সবাই শুধু পড়ছে, কেউ বদলাচ্ছে না।' },
  { n: 'দুটি &mut', ok: 0, code: 'let mut s = String::from("hi");\nlet r1 = &mut s;\nlet r2 = &mut s;\nprintln!("{} {}", r1, r2);', out: 'error[E0499]: cannot borrow `s` as mutable more than once at a time', ex: 'r1 পরেও ব্যবহার হবে, তার মধ্যেই r2 আরেকটা &mut নিচ্ছে। দুজন একসাথে লিখলে Data Race হতো।' },
  { n: '&T + &mut', ok: 0, code: 'let mut s = String::from("hi");\nlet r1 = &s;\nlet r2 = &mut s;\nr2.push(\'!\');\nprintln!("{}", r1);', out: 'error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable', ex: 'r1 পড়ছে, তার মাঝেই r2 বদলাতে চাইছে — পাঠকের পায়ের নিচের মাটি সরে যেত।' },
  { n: 'NLL: আগে শেষ', ok: 1, code: 'let mut s = String::from("hi");\nlet r1 = &s;\nprintln!("{}", r1); // r1-এর শেষ ব্যবহার\nlet r2 = &mut s;\nr2.push(\'!\');\nprintln!("{}", s);', out: 'hi\nhi!', ex: 'Non-Lexical Lifetimes: r1-এর ধার শেষ তার শেষ ব্যবহারে, তাই পরে &mut নেওয়া বৈধ।' },
  { n: 'Move-এর পরে', ok: 0, code: 'let s1 = String::from("hi");\nlet s2 = s1;\nprintln!("{}", s1);', out: 'error[E0382]: borrow of moved value: `s1`', ex: 'মালিকানা s2-তে চলে গেছে। সমাধান: s1.clone() অথবা &s1।' },
  { n: 'Dangling', ok: 0, code: 'fn dangle() -> &String {\n    let s = String::from("hi");\n    &s\n}', out: 'error[E0106]: missing lifetime specifier', ex: 's ফাংশন শেষে মুছে যায়, তার রেফারেন্স ফেরত দেওয়া যায় না। সমাধান: String-টাই ফেরত দিন।' },
  { n: 'লুপে push', ok: 0, code: 'let mut v = vec![1, 2, 3];\nfor x in &v {\n    v.push(*x);\n}', out: 'error[E0502]: cannot borrow `v` as mutable because it is also borrowed as immutable', ex: 'v-এর ওপর ঘোরার সময় (ধার চলছে) v-তে push করলে Vec সরে যেতে পারে — ইটারেটর তখন মৃত মেমরি পড়ত। C++-এ এটাই বিখ্যাত "iterator invalidation" বাগ।' }
];
LABS.borrow = el => {
  el.innerHTML = '<h4>Borrow Checker ল্যাব — এই কোড কি কম্পাইল হবে?</h4><div class="cmp" style="margin:6px 0 0"><div style="background:none;padding:0"><div class="ctl2 bt"></div><pre class="cd mono" style="background:#161b22;color:#e6edf3;border-radius:12px;padding:12px 14px;margin:0;font-size:14px;line-height:1.6"></pre></div><div class="res" style="background:var(--bg)" aria-live="polite"></div></div>';
  const show = i => {
    const c = BC[i];
    q(el, 'pre').innerHTML = hl(c.code);
    q(el, '.res').innerHTML = '<b class="' + (c.ok ? 'yes' : 'no') + '">' + (c.ok ? '✓ কম্পাইল হয়েছে' : '✗ কম্পাইল এরর') + '</b><pre class="mono" style="white-space:pre-wrap;font-size:13.5px;margin:6px 0">' + esc(c.ok ? 'আউটপুট:\n' + c.out : c.out) + '</pre><p style="margin:0">' + esc(c.ex) + '</p>';
    el.querySelectorAll('.bt button').forEach((b, j) => b.classList.toggle('pri', j === i));
  };
  q(el, '.bt').innerHTML = BC.map((c, i) => '<button type="button" data-i="' + i + '">' + esc(c.n) + '</button>').join('');
  q(el, '.bt').onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); };
  show(0);
};

/* ---------- UTF-8 bytes ---------- */
LABS.utf8 = el => {
  el.innerHTML = '<h4>হাতে-কলমে: UTF-8 বাইট দেখুন</h4><div class="ctl2"><input id="uI" value="Rust বাংলা 🦀" aria-label="টেক্সট" style="flex:1;min-width:180px"></div><div id="uV" style="display:flex;flex-wrap:wrap;gap:8px"></div><p id="uT" style="margin:8px 0 0"></p>';
  const enc = new TextEncoder();
  const run = () => {
    const s = q(el, '#uI').value, ch = [...s]; let tot = 0;
    q(el, '#uV').innerHTML = ch.map(c => { const b = enc.encode(c); tot += b.length;
      return '<div style="border:1.5px solid var(--line);border-radius:10px;padding:6px 8px;text-align:center;background:var(--bg)"><b style="display:block;font-size:22px">' + esc(c === ' ' ? '␣' : c) + '</b><span style="display:flex;gap:3px;justify-content:center">' + Array.from(b, () => '<i style="width:13px;height:13px;border-radius:3px;background:var(--rust)"></i>').join('') + '</span><small class="mono" style="font-size:12px;color:var(--mute)">' + Array.from(b, x => x.toString(16).padStart(2, '0')).join(' ') + '</small></div>'; }).join('');
    q(el, '#uT').innerHTML = '<code>s.len()</code> = <b>' + tot + '</b> বাইট · <code>s.chars().count()</code> = <b>' + ch.length + '</b>টি char। ইংরেজি অক্ষর ১ বাইট, বাংলা ৩ বাইট, ইমোজি ৪ বাইট। "বা" দেখতে একটি হলেও আসলে দুটি char (ব + া)।';
  };
  q(el, '#uI').oninput = run; run();
};

/* ---------- Vec growth ---------- */
LABS.vec = el => {
  el.innerHTML = '<h4>হাতে-কলমে: push করলে Vec কীভাবে বড় হয়</h4><div class="ctl2"><button class="pri" id="vP">v.push(x)</button><button id="vO">v.pop()</button><button id="vN">Vec::new()</button><button id="vW">Vec::with_capacity(10)</button></div><div id="vV" style="display:flex;flex-wrap:wrap;gap:4px;margin:8px 0"></div><p id="vT" class="mono" style="margin:0;font-size:14.5px"></p>';
  let v = [10, 20, 30], cap = 3, msg = 'vec![10, 20, 30] — capacity ঠিক ৩। push করে দেখুন কী হয়।', moves = 0;
  const draw = () => {
    let h = ''; for (let i = 0; i < cap; i++) h += '<span style="width:44px;height:44px;display:grid;place-items:center;border-radius:8px;font:600 14px JetBrains Mono,monospace;border:2px ' + (i < v.length ? 'solid var(--sky);background:var(--sky2)' : 'dashed var(--line)') + '">' + (i < v.length ? v[i] : '') + '</span>';
    q(el, '#vV').innerHTML = h; q(el, '#vT').textContent = 'len = ' + v.length + ', capacity = ' + cap + ', মোট কপি = ' + moves + ' — ' + msg;
  };
  q(el, '#vP').onclick = () => { const x = (v.length + 1) * 10; if (v.length === cap) { const o = cap; cap = cap ? cap * 2 : 4; moves += o; msg = 'জায়গা শেষ! নতুন ' + cap + ' ঘরের মেমরি নেওয়া হলো, পুরনো ' + o + 'টি উপাদান কপি হলো।'; } else msg = x + ' খালি ঘরে বসল — নতুন মেমরি লাগেনি।'; v.push(x); draw(); };
  q(el, '#vO').onclick = () => { msg = v.length ? 'pop() দিল Some(' + v.pop() + ')। capacity কমেনি!' : 'খালি Vec-এ pop() দেয় None।'; draw(); };
  q(el, '#vN').onclick = () => { v = []; cap = 0; moves = 0; msg = 'Vec::new() — capacity 0, Heap মেমরি এখনো নেওয়াই হয়নি।'; draw(); };
  q(el, '#vW').onclick = () => { v = []; cap = 10; moves = 0; msg = 'আগে থেকেই ১০ ঘর নেওয়া — ১০টা push পর্যন্ত কোনো কপি লাগবে না।'; draw(); };
  draw();
};

/* ---------- match machine ---------- */
LABS.match = el => {
  const V = [['Cash(500.0)', 1, 'নগদ পরিশোধ: 500 টাকা'], ['Card { number: "4242", amount: 1200.0 }', 2, 'কার্ড 4242 দিয়ে 1200 টাকা'], ['Pending', 3, 'পেমেন্ট পেন্ডিং আছে।']];
  const L = ['match p {', '    Payment::Cash(amt) => println!("নগদ পরিশোধ: {} টাকা", amt),', '    Payment::Card { number, amount } => println!("কার্ড {} দিয়ে {} টাকা", number, amount),', '    Payment::Pending => println!("পেমেন্ট পেন্ডিং আছে।"),', '}'];
  el.innerHTML = '<h4>হাতে-কলমে: match মেশিন — কোন দরজা খুলবে?</h4><div class="ctl2 pb"></div><pre class="mono" style="background:#161b22;color:#c9d1d9;border-radius:12px;padding:10px 0;margin:6px 0;font-size:13.5px;line-height:1.9;overflow-x:auto"></pre><p class="po" style="margin:0"></p>';
  const show = i => {
    q(el, 'pre').innerHTML = L.map((l, j) => '<div style="padding:0 12px;white-space:pre;' + (j === V[i][1] ? 'background:#5a2a17;color:#fff' : '') + '">' + esc(l) + '</div>').join('');
    q(el, '.po').innerHTML = 'ভেতরে ঢুকল <code>Payment::' + esc(V[i][0]) + '</code> → আউটপুট: <b>' + esc(V[i][2]) + '</b>';
    el.querySelectorAll('.pb button').forEach((b, j) => b.classList.toggle('pri', i === j));
  };
  q(el, '.pb').innerHTML = V.map((v, i) => '<button type="button" data-i="' + i + '">Payment::' + esc(v[0].split(/[ (]/)[0]) + '</button>').join('');
  q(el, '.pb').onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); };
  show(1);
};

/* ---------- iterator pipeline ---------- */
LABS.iter = el => {
  el.innerHTML = '<h4>হাতে-কলমে: ইটারেটর পাইপলাইন</h4><p class="mono" style="margin:0;font-size:13.5px">v.iter().filter(|&&x| x % 2 == 0).map(|&x| x * x).collect()</p><div class="ctl2"><button class="pri" id="iS">পরের ধাপ</button><button id="iA">সব একবারে</button><button id="iR">রিসেট</button><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="iL" style="width:20px;height:20px;min-height:0"> .collect() বাদ দিন</label></div><div id="iP" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px"></div><p id="iT" style="margin:8px 0 0"></p>';
  const N = [1, 2, 3, 4, 5, 6]; let k = 0;
  const it = (n, cls) => '<span style="display:inline-grid;place-items:center;width:34px;height:34px;margin:2px;border-radius:8px;font:600 14px JetBrains Mono,monospace;border:2px solid ' + (cls === 'x' ? 'var(--bad);opacity:.4;text-decoration:line-through' : cls === 'u' ? 'var(--line);opacity:.4' : 'var(--sky);background:var(--sky2)') + '">' + n + '</span>';
  const col = (h, b) => '<div style="background:var(--bg);border-radius:12px;padding:10px;min-height:110px"><b class="mono" style="color:var(--rust);font-size:14px">' + h + '</b><div>' + b + '</div></div>';
  const draw = m => {
    const d = N.slice(0, k), lazy = q(el, '#iL').checked;
    q(el, '#iP').innerHTML = col('.iter()', N.map((n, i) => it(n, i < k ? 'u' : '')).join('')) + col('.filter(জোড়?)', d.map(n => it(n, n % 2 ? 'x' : '')).join('')) + col('.map(x*x)', d.filter(n => n % 2 === 0).map(n => it(n * n)).join('')) + col(lazy ? '(consumer নেই)' : '.collect()', lazy ? '' : '<span class="mono">[' + d.filter(n => n % 2 === 0).map(n => n * n).join(', ') + ']</span>');
    q(el, '#iT').textContent = m;
  };
  const step = () => {
    if (q(el, '#iL').checked) { draw('কোনো consumer নেই, তাই কেউ next() ডাকছে না — iter, filter, map সবাই অলসভাবে বসে আছে। কিছুই ঘটল না!'); return false; }
    if (k >= N.length) { draw('iter() এখন None দিল — শেষ। ফলাফল [4, 16, 36]'); return false; }
    const n = N[k++]; draw('collect() চাইল → map চাইল → filter চাইল → iter দিল ' + n + ' → ' + (n % 2 ? 'বিজোড়, filter ফেলে দিল।' : 'জোড়! map বানাল ' + n * n + ' → collect রাখল।')); return true;
  };
  q(el, '#iS').onclick = step; q(el, '#iA').onclick = () => { while (step()); };
  q(el, '#iR').onclick = () => { k = 0; draw('রিসেট। "পরের ধাপ" চাপুন — প্রতিটি সংখ্যা একে একে পুরো লাইন পার হয়।'); };
  q(el, '#iL').onchange = () => { k = 0; draw(q(el, '#iL').checked ? 'collect() বাদ। এবার ধাপ চাপুন।' : 'collect() ফিরল।'); };
  k = 2; draw('দুটি সংখ্যা ইতিমধ্যে পার হয়েছে: 1 বাদ, 2 থেকে 4। "পরের ধাপ" চাপুন।');
};

/* ---------- smart pointer chooser ---------- */
LABS.pointer = el => {
  el.innerHTML = '<h4>হাতে-কলমে: আমার কোন পয়েন্টার দরকার?</h4><div class="cmp" style="margin:6px 0 0"><div style="background:none;padding:0;display:grid;gap:8px">' +
    [['pS', 'একই ডেটার একাধিক মালিক দরকার'], ['pT', 'একাধিক থ্রেড ডেটাটি ব্যবহার করবে'], ['pM', 'শেয়ার করা অবস্থায় ডেটা বদলাতে হবে'], ['pR', 'রিকার্সিভ টাইপ / dyn Trait / বড় ডেটা Heap-এ']].map(([i, t]) => '<label style="display:flex;gap:10px;align-items:center;min-height:44px;background:var(--bg);border-radius:10px;padding:6px 12px;cursor:pointer"><input type="checkbox" id="' + i + '" style="width:20px;height:20px;accent-color:var(--rust)"> ' + t + '</label>').join('') +
    '</div><div class="ans" style="background:var(--steel);color:#fff;border-radius:14px;padding:16px" aria-live="polite"></div></div>';
  const run = () => {
    const sh = q(el, '#pS').checked, th = q(el, '#pT').checked, mu = q(el, '#pM').checked, rc = q(el, '#pR').checked; let t, w, x;
    if (th && sh) { t = mu ? 'Arc<Mutex<T>>' : 'Arc<T>'; w = mu ? 'Arc দেয় থ্রেড-নিরাপদ একাধিক মালিক, Mutex নিশ্চিত করে একসাথে একজনই বদলাবে। বেশিরভাগ সময় শুধু পড়া হলে RwLock।' : 'থ্রেডগুলো শুধু পড়বে, তাই লক লাগবে না।'; x = mu ? 'let c = Arc::new(Mutex::new(0));' : 'let cfg = Arc::new(config);'; }
    else if (th) { t = 'move || { ... }'; w = 'একটি থ্রেডেরই দরকার হলে পয়েন্টার লাগে না — move দিয়ে মালিকানাই পাঠিয়ে দিন।'; x = 'thread::spawn(move || use_it(data));'; }
    else if (sh) { t = mu ? 'Rc<RefCell<T>>' : 'Rc<T>'; w = mu ? 'Rc দেয় একাধিক মালিক, RefCell দেয় শেয়ার অবস্থায় বদলানোর সুযোগ (রানটাইমে চেক)।' : 'সিঙ্গেল থ্রেডে একাধিক মালিক, শুধু পড়া।'; x = mu ? 'let s = Rc::new(RefCell::new(vec![]));' : 'let a = Rc::new(node);'; }
    else if (rc) { t = 'Box<T>'; w = 'একজন মালিক, ডেটা Heap-এ। রিকার্সিভ টাইপ, Box<dyn Trait> বা বড় ডেটা সরাতে।'; x = 'enum List { Cons(i32, Box<List>), Nil }'; }
    else if (mu) { t = '&mut T'; w = 'একজন মালিক আর বদলানো — let mut বা &mut রেফারেন্সই যথেষ্ট।'; x = 'fn add(v: &mut Vec<i32>) { v.push(1); }'; }
    else { t = 'T বা &T'; w = 'কোনো বিশেষ চাহিদা নেই — সাধারণ মালিকানা আর ধার নেওয়াই সেরা।'; x = 'fn show(v: &[i32]) { ... }'; }
    q(el, '.ans').innerHTML = '<b style="display:block;font:600 24px JetBrains Mono,monospace;color:#ffb59e;margin-bottom:6px">' + esc(t) + '</b><p style="margin:0 0 8px">' + esc(w) + '</p><code style="background:rgba(255,255,255,.1);color:#fff;padding:4px 8px;border-radius:6px">' + esc(x) + '</code>';
  };
  ['#pS', '#pT', '#pM', '#pR'].forEach(s => q(el, s).onchange = run);
  q(el, '#pS').checked = true; q(el, '#pM').checked = true; run();
};

/* ---------- async timeline ---------- */
LABS.async = el => {
  el.innerHTML = '<h4>একটার পর একটা .await বনাম tokio::join!</h4><div class="ctl2"><button class="pri">▶ চালিয়ে দেখুন</button></div>' +
    [['একটার পর একটা', ['a1', 'var(--sky)', 0], ['a2', 'var(--rust)', 50], '২০০ms'], ['tokio::join!', ['b1', 'var(--sky)', 0], ['b2', 'var(--rust)', 0], '১০০ms']].map(([n, x, y, t], r) =>
      '<div style="display:grid;grid-template-columns:8.5em minmax(0,1fr) 4.5em;gap:8px;align-items:center;margin:8px 0;font-size:15px"><span>' + n + '</span><div style="position:relative;height:34px;background:var(--bg);border-radius:8px">' +
      [x, y].map(([id, c, l], j) => '<i data-k="' + id + '" style="position:absolute;left:' + l + '%;top:' + (r ? (j ? 18 : 4) : 5) + 'px;height:' + (r ? 12 : 24) + 'px;width:50%;background:' + c + ';border-radius:6px;transition:width .7s linear"></i>').join('') + '</div><b class="mono" style="text-align:right">' + t + '</b></div>').join('') +
    '<p style="margin:4px 0 0">দুটি কাজই ১০০ms অপেক্ষা করে। join! দুটোকে একসাথে অপেক্ষা করায়, তাই সময় অর্ধেক — অথচ নতুন কোনো থ্রেড লাগেনি।</p>';
  const W = k => el.querySelector('[data-k="' + k + '"]');
  q(el, 'button').onclick = () => {
    ['a1', 'a2', 'b1', 'b2'].forEach(k => W(k).style.width = '0');
    setTimeout(() => ['a1', 'b1', 'b2'].forEach(k => W(k).style.width = '50%'), 50);
    setTimeout(() => W('a2').style.width = '50%', 800);
  };
};

/* ---------- guessing game (simulated terminal) ---------- */
LABS.guess = el => {
  el.innerHTML = '<h4>খেলে দেখুন: আমরা যে প্রোগ্রাম লিখব সেটা চললে এমন দেখাবে</h4><div class="term" style="min-height:150px;max-height:280px;overflow-y:auto" aria-live="polite"></div><form class="ctl2"><input id="gI" inputmode="numeric" placeholder="১ থেকে ১০০ এর মধ্যে সংখ্যা" aria-label="আপনার অনুমান" style="flex:1;min-width:160px"><button class="pri">Enter</button><button type="button" id="gR">নতুন খেলা</button></form>';
  const term = q(el, '.term'); let secret, tries;
  const out = t => { term.textContent += t + '\n'; term.scrollTop = term.scrollHeight; };
  const start = () => { secret = 1 + Math.floor(Math.random() * 100); tries = 0; term.textContent = '$ cargo run\n   Compiling guessing_game v0.1.0\n    Finished dev profile\n     Running target/debug/guessing_game\nসংখ্যাটি অনুমান করো!\nতোমার অনুমান লেখো:\n'; };
  q(el, 'form').onsubmit = e => {
    e.preventDefault(); const raw = q(el, '#gI').value.trim(); q(el, '#gI').value = '';
    const v = Number(raw.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)));
    out(raw);
    if (!raw || !Number.isInteger(v) || v < 0) { out('(সংখ্যা নয় — continue দিয়ে আবার জিজ্ঞেস করছি)\nতোমার অনুমান লেখো:'); return; }
    tries++; out('তুমি অনুমান করেছ: ' + v);
    if (v < secret) out('খুব ছোট!\nতোমার অনুমান লেখো:'); else if (v > secret) out('খুব বড়!\nতোমার অনুমান লেখো:'); else out('তুমি জিতেছ! মোট চেষ্টা: ' + tries + '\n(এখানে break দিয়ে লুপ থেকে বের হয়ে প্রোগ্রাম শেষ)');
  };
  q(el, '#gR').onclick = start; start();
};
}
