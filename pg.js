/* ======================= রাস্ট প্লেগ্রাউন্ড / Rust Playground =======================
   কোড চলে অফিসিয়াল Rust Playground সার্ভারে (play.rust-lang.org) — আসল rustc, আসল আউটপুট।
   PG.editor()  : যেকোনো জায়গায় বসানো যায় এমন কোড এডিটর (পুরো পেজ আর প্রতিটি উদাহরণ দুটোতেই)
   PG.exec()    : কোড চালানো;  PG.format(): rustfmt;  PG.show(): ফলাফল দেখানো */
{
const API = 'https://play.rust-lang.org';
const DRAFT = 'rust-bn-pg-draft-' + (window.LANG === 'en' ? 'en' : 'bn'); // ভাষা অনুযায়ী আলাদা খসড়া
try { localStorage.removeItem('rust-bn-pg-draft'); } catch (e) {} // পুরনো মিশ্র খসড়া মুছে ফেলা
const WELCOME = L(`// রাস্ট প্লেগ্রাউন্ডে স্বাগতম!
// কোড বদলান, তারপর ▶ চালান চাপুন (বা Ctrl + Enter)।
`, `// Welcome to the Rust Playground!
// Change the code, then press ▶ Run (or Ctrl + Enter).
`) + `
fn main() {
    let name = "Rustacean";
    let langs = vec!["Rust", "C", "Python"];

    println!("Hello, {}!", name);

${L('    // ইটারেটর দিয়ে প্রতিটি ভাষার দৈর্ঘ্য', '    // the length of each language, with an iterator')}
    for (i, lang) in langs.iter().enumerate() {
        println!("{}. {} ({} letters)", i + 1, lang, lang.len());
    }

    let total: usize = langs.iter().map(|l| l.len()).sum();
    println!("Total letters: {}", total);
}`;

const st = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const b64e = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = s => { try { s = s.replace(/-/g, '+').replace(/_/g, '/'); return new TextDecoder().decode(Uint8Array.from(atob(s + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0))); } catch { return null; } };
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------------- এডিটর ---------------- */
function editor(host, opts = {}) {
  host.classList.add('pgEdBox');
  host.innerHTML = '<div class="pgScroll"><div class="pgGut" aria-hidden="true"></div><div class="pgCode"><div class="pgLine" aria-hidden="true"></div><pre class="pgHl" aria-hidden="true"></pre>' +
    '<textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="' + L('রাস্ট কোড এডিটর', 'Rust code editor') + '"></textarea></div></div>';
  const sc = host.querySelector('.pgScroll'), ta = host.querySelector('textarea'), hlEl = host.querySelector('.pgHl'), gut = host.querySelector('.pgGut'), lineEl = host.querySelector('.pgLine');
  let nLines = 0, raf = 0, typing = false;
  const lh = () => parseFloat(getComputedStyle(ta).lineHeight) || 24;
  function paint() {
    hlEl.innerHTML = hl(ta.value) + '\n';
    const n = ta.value.split('\n').length;
    if (n !== nLines) { nLines = n; gut.innerHTML = Array.from({ length: n }, (_, i) => '<b>' + (i + 1) + '</b>').join(''); }
    caret();
  }
  function setLine(ln) {
    lineEl.style.transform = 'translate3d(0,' + (ln * lh()) + 'px,0)';
    const on = gut.querySelector('b.on'); if (on) on.classList.remove('on');
    if (gut.children[ln]) gut.children[ln].classList.add('on');
  }
  function caret() {
    if (typing) return;
    const before = ta.value.slice(0, ta.selectionStart).split('\n');
    const ln = before.length - 1, col = before[before.length - 1].length;
    setLine(ln);
    opts.onPos && opts.onPos(ln + 1, col + 1);
  }
  function insert(text, from = ta.selectionStart, to = ta.selectionEnd) {
    ta.focus(); ta.setSelectionRange(from, to);
    if (!document.execCommand || !document.execCommand('insertText', false, text)) ta.setRangeText(text, from, to, 'end');
    paint();
  }
  function stopTyping() {
    if (!typing) return;
    cancelAnimationFrame(raf); typing = false; ta.readOnly = false;
    host.classList.remove('typing'); paint();
  }
  /* মসৃণ টাইপিং: পুরো লেখা আগেই বসানো থাকে (তাই কিছু নড়ে না), শুধু প্রতিটি অক্ষরের opacity বদলায়।
     requestAnimationFrame স্ক্রিনের রিফ্রেশ রেটেই চলে — ৯০/১২০ Hz স্ক্রিনে ৯০/১২০ fps। */
  function typeIn(src) {
    stopTyping();
    ta.value = src.replace(/\s+$/, '') + '\n'; paint();
    sc.scrollTop = 0; sc.scrollLeft = 0;
    if (REDUCE.matches) return;
    const units = unitize(hlEl);
    const N = units.length; if (!N) return;
    const cps = Math.max(70, N / 3.2), FADE = 5;      // লম্বা কোডও ~৩ সেকেন্ডে
    for (const u of units) if (u.el) u.el.style.opacity = '0';
    const car = document.createElement('span'); car.className = 'pgCar';
    typing = true; ta.readOnly = true; host.classList.add('typing');
    let shown = 0, lastLine = -1; const t0 = performance.now();
    const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
    const frame = now => {
      const pos = (now - t0) / 1000 * cps;
      const hi = Math.min(N, Math.ceil(pos) + 1);
      for (let i = shown; i < hi; i++) { const u = units[i]; if (u.el) u.el.style.opacity = ease((pos - i) / FADE + .3).toFixed(3); }
      while (shown < N && pos - shown >= FADE) { if (units[shown].el) units[shown].el.style.opacity = ''; shown++; }
      const k = Math.min(N - 1, Math.max(0, Math.floor(pos))), cur = units[k];
      const ln = cur.el ? cur.line : cur.line + 1;
      if (ln !== lastLine) {
        lastLine = ln; setLine(ln);
        const y = ln * lh(), view = sc.clientHeight;            // কার্সর দৃশ্যমান রাখো
        if (y > sc.scrollTop + view - 60) sc.scrollTop = y - view + 90;
      }
      if (cur.el) cur.el.after(car); else { const nx = units[k + 1]; nx && nx.el && nx.el.before(car); }
      if (pos >= N + FADE) { car.remove(); stopTyping(); opts.onTyped && opts.onTyped(); return; }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }
  ta.addEventListener('input', () => { paint(); opts.onChange && opts.onChange(ta.value); });
  ['keyup', 'click', 'focus'].forEach(e => ta.addEventListener(e, caret));
  host.addEventListener('pointerdown', stopTyping);
  ta.addEventListener('keydown', e => {
    if (typing) { stopTyping(); }
    const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
    const ls = v.lastIndexOf('\n', s - 1) + 1;
    const lineEnd = () => { const le = v.indexOf('\n', en - (en > s && v[en - 1] === '\n' ? 1 : 0)); return le < 0 ? v.length : le; };
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); opts.onRun && opts.onRun(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); opts.onSave && opts.onSave(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
      e.preventDefault(); const end = lineEnd();
      const lines = v.slice(ls, end).split('\n');
      const all = lines.every(l => /^\s*\/\//.test(l) || !l.trim());
      const nw = lines.map(l => !l.trim() ? l : all ? l.replace(/^(\s*)\/\/ ?/, '$1') : l.replace(/^(\s*)/, '$1// ')).join('\n');
      insert(nw, ls, end); ta.setSelectionRange(ls, ls + nw.length); return;
    }
    if (e.key === 'Tab') {
      if (opts.tabExits && !e.shiftKey && e.altKey) return;
      e.preventDefault();
      if (s === en && !e.shiftKey) { insert('    '); return; }
      const end = lineEnd();
      const nw = v.slice(ls, end).split('\n').map(l => e.shiftKey ? l.replace(/^ {1,4}/, '') : '    ' + l).join('\n');
      insert(nw, ls, end); ta.setSelectionRange(ls, ls + nw.length); return;
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const ind = v.slice(ls, s).match(/^\s*/)[0];
      const prev = v.slice(ls, s).trimEnd().slice(-1), next = v[en];
      if (prev && '{[('.includes(prev) && next && '}])'.includes(next)) { insert('\n' + ind + '    \n' + ind); ta.setSelectionRange(s + ind.length + 5, s + ind.length + 5); caret(); }
      else insert('\n' + ind + (prev && '{[('.includes(prev) ? '    ' : ''));
      return;
    }
    if (e.key === '}' && s === en && /^\s+$/.test(v.slice(ls, s)) && v.slice(ls, s).length >= 4) { e.preventDefault(); insert(v.slice(ls, s - 4) + '}', ls, s); return; }
    const pairs = { '(': ')', '[': ']', '{': '}', '"': '"' };
    if (pairs[e.key] && s !== en) { e.preventDefault(); insert(e.key + v.slice(s, en) + pairs[e.key]); return; }
    if (')]}'.includes(e.key) && e.key && s === en && v[s] === e.key) { e.preventDefault(); ta.setSelectionRange(s + 1, s + 1); caret(); return; }
    if (pairs[e.key] && s === en && e.key !== '"' && (!v[s] || /[\s)\]};,]/.test(v[s]))) { e.preventDefault(); insert(e.key + pairs[e.key]); ta.setSelectionRange(s + 1, s + 1); caret(); }
  });
  return {
    ta, scroll: sc,
    get value() { return ta.value; },
    set(src) { stopTyping(); ta.value = src.replace(/\s+$/, '') + '\n'; paint(); sc.scrollTop = 0; },
    typeIn, insert, paint, focus: () => ta.focus({ preventScroll: true }),
    jump(l, c) { const lines = ta.value.split('\n'); l = Math.min(l, lines.length) - 1; const at = lines.slice(0, l).reduce((n, x) => n + x.length + 1, 0) + Math.max(0, c - 1); ta.focus(); ta.setSelectionRange(at, at); caret(); sc.scrollTop = Math.max(0, l * lh() - 80); }
  };
}

/* ---------------- সার্ভার ---------------- */
async function call(path, body) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 45000);
  try {
    const r = await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
const isTests = code => /#\[test\]/.test(code) && !/fn\s+main\s*\(/.test(code);
const exec = (code, mode = 'debug') => call('/execute', { channel: 'stable', mode, edition: '2024', crateType: isTests(code) ? 'lib' : 'bin', tests: isTests(code), code, backtrace: false });
const format = code => call('/format', { channel: 'stable', edition: '2024', code });
const extUrl = (code, mode = 'debug') => API + '/?version=stable&mode=' + mode + '&edition=2024&code=' + encodeURIComponent(code);

/* কম্পাইলারের বার্তা রঙিন করা; ফেরত দেয় এররের সংখ্যা */
function colorErr(el, txt) {
  let errs = 0;
  el.innerHTML = txt.split('\n').map(l => {
    let h = esc(l).replace(/(src\/(?:main|lib)\.rs):(\d+):(\d+)/g, '<button type="button" class="pgJump" data-l="$2" data-c="$3">$1:$2:$3</button>');
    if (/^error(\[E\d+\])?:/.test(l)) { if (!/could not compile|aborting due/.test(l)) errs++; return '<span class="e">' + h + '</span>'; }
    if (/^warning/.test(l)) return '<span class="w">' + h + '</span>';
    if (/^\s*(Compiling|Finished|Running)/.test(l)) return '<span class="ok">' + h + '</span>';
    if (/^(help|note)/.test(l.trim())) return '<span class="n">' + h + '</span>';
    if (/^\s*\|.*\^/.test(l) || /^\s*\d+ \|/.test(l)) return '<span class="g">' + h + '</span>';
    return h;
  }).join('\n');
  return errs;
}
function offlineMsg(err, code, mode) {
  return '<span class="e">' + L('প্লেগ্রাউন্ড সার্ভারে পৌঁছানো গেল না', 'Could not reach the playground server') + '</span> (' + esc(err && err.name === 'AbortError' ? L('সময় শেষ', 'timed out') : (err && err.message) || L('নেটওয়ার্ক', 'network')) + ').\n\n' +
    L('ইন্টারনেট সংযোগ দেখুন, অথবা এই পেজ যেখানে খোলা আছে সেখান থেকে বাইরের সার্ভারে যাওয়া বন্ধ থাকতে পারে।\n', 'Check your internet connection, or the place this page is open in may block outside servers.\n') +
    '<a class="pgExt" target="_blank" rel="noopener" href="' + extUrl(code, mode) + '">' + L('একই কোড play.rust-lang.org-এ খুলুন ↗', 'Open the same code on play.rust-lang.org ↗') + '</a>';
}

window.PG = { editor, exec, format, colorErr, offlineMsg, extUrl, isTests };

/* ---------------- পুরো পেজ ---------------- */
function examples() {
  const out = [];
  CH.forEach(c => {
    const list = [];
    const walk = bs => (bs || []).forEach(b => { if (b.code && /\.rs$/.test(b.code)) list.push([b.code, b.t || b.code]); if (b.tabs) b.tabs.forEach(t => walk(t[1])); });
    walk(c.b);
    if (c.prac && c.prac.sol && /\.rs$/.test(c.prac.sol)) list.push([c.prac.sol, L('সমাধান: নিজে করুন', 'Solution: try it yourself')]);
    if (list.length) out.push([c.t, list]);
  });
  return out;
}

window.openPlayground = function (param) {
  const view = document.getElementById('view');
  const ex = examples();
  view.innerHTML =
  '<section class="pg">' +
   '<div class="pgHead"><p class="pgKick">' + L('হাতে-কলমে', 'Hands-on') + '</p><h1>' + L('রাস্ট প্লেগ্রাউন্ড', 'Rust Playground') + '</h1><p class="pgSub">' +
     L('এখানেই কোড লিখুন আর চালান — কোড কম্পাইল হয় আসল রাস্ট কম্পাইলারে (অফিসিয়াল Rust Playground সার্ভার), আউটপুটও আসল। কিছু ইনস্টল করতে হবে না।', 'Write and run code right here. It compiles with the real Rust compiler (the official Rust Playground server), so the output is real. Nothing to install.') + '</p></div>' +
   '<div class="pgBar">' +
    '<label class="pgSel"><span>' + L('উদাহরণ', 'Example') + '</span><select id="pgEx" aria-label="' + L('উদাহরণ বেছে নিন', 'Choose an example') + '"><option value="">' + L('স্বাগতম প্রোগ্রাম', 'Welcome program') + '</option>' +
      ex.map(([t, l]) => '<optgroup label="' + esc(t) + '">' + l.map(([f, n]) => '<option value="' + esc(f) + '">' + esc(n) + '</option>').join('') + '</optgroup>').join('') + '</select></label>' +
    '<div class="pgSeg" role="group" aria-label="' + L('বিল্ড মোড', 'Build mode') + '"><button type="button" data-m="debug" class="on">Debug</button><button type="button" data-m="release">Release</button></div>' +
    '<div class="pgActs"><button type="button" id="pgFmt">✨ ' + L('সাজাও', 'Format') + '</button><button type="button" id="pgShare">🔗 ' + L('শেয়ার', 'Share') + '</button><button type="button" id="pgReset">↺ ' + L('রিসেট', 'Reset') + '</button>' +
    '<button type="button" id="pgRun" class="pgRun"><span class="pgPlay" aria-hidden="true"></span><span id="pgRunT">' + L('চালান', 'Run') + '</span><kbd>Ctrl ↵</kbd></button></div>' +
   '</div>' +
   '<div class="pgWork">' +
    '<div class="pgWin pgEd">' +
     '<div class="pgTop"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="tab">main.rs</span><span class="pgEdn">edition 2024 · stable</span><span class="pgPos" id="pgPos"></span></div>' +
     '<div id="pgEdHost" class="pgBig"></div>' +
    '</div>' +
    '<div class="pgWin pgOut">' +
     '<div class="pgTop"><div class="pgTabs" role="tablist"><button type="button" role="tab" data-t="out" class="on">' + L('আউটপুট', 'Output') + '</button><button type="button" role="tab" data-t="err">' + L('কম্পাইলার', 'Compiler') + ' <b id="pgErrN"></b></button></div><span class="pgStat" id="pgStat" aria-live="polite"><i></i><span>' + L('প্রস্তুত', 'Ready') + '</span></span></div>' +
     '<div class="pgOutBody"><pre id="pgOutP" class="pgPane"></pre><pre id="pgErrP" class="pgPane" hidden></pre></div>' +
    '</div>' +
   '</div>' +
   '<div class="pgTips"><span><kbd>Ctrl</kbd>+<kbd>Enter</kbd> ' + L('চালান', 'run') + '</span><span><kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> ' + L('ইন্ডেন্ট', 'indent') + '</span><span><kbd>Ctrl</kbd>+<kbd>/</kbd> ' + L('কমেন্ট', 'comment') + '</span><span>' +
     L('জনপ্রিয় ১০০টি crate (rand, serde, tokio, regex…) সরাসরি <code>use</code> করা যায়', 'The top 100 crates (rand, serde, tokio, regex…) can be <code>use</code>d directly') + '</span><span>' + L('কিবোর্ড ইনপুট (stdin) চলে না', 'Keyboard input (stdin) is not supported') + '</span></div>' +
  '</section>';

  const $ = id => document.getElementById(id);
  const outP = $('pgOutP'), errP = $('pgErrP'), stat = $('pgStat'), errN = $('pgErrN');
  let mode = 'debug', base = WELCOME, busy = false;
  const ed = editor($('pgEdHost'), {
    onPos: (l, c) => $('pgPos').textContent = L('লাইন ', 'Ln ') + bn(l) + L(', কলাম ', ', Col ') + bn(c),
    onChange: v => st(DRAFT, v), onRun: () => run(), onSave: () => { st(DRAFT, ed.value); toast(L('সংরক্ষিত ✓', 'Saved ✓')); }
  });

  let toastT;
  function toast(t) { const sp = stat.querySelector('span'); const old = sp.dataset.k || sp.textContent; sp.dataset.k = old; sp.textContent = t; clearTimeout(toastT); toastT = setTimeout(() => { sp.textContent = sp.dataset.k; delete sp.dataset.k; }, 1500); }
  function status(kind, text) { stat.className = 'pgStat ' + kind; const sp = stat.querySelector('span'); sp.textContent = text; delete sp.dataset.k; }
  function tab(t) { document.querySelectorAll('.pgTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); outP.hidden = t !== 'out'; errP.hidden = t !== 'err'; }
  document.querySelector('.pgTabs').onclick = e => { const b = e.target.closest('button'); if (b) tab(b.dataset.t); };
  errP.addEventListener('click', e => { const b = e.target.closest('.pgJump'); if (b) ed.jump(+b.dataset.l, +b.dataset.c); });

  async function run() {
    if (busy) return; busy = true;
    const code = ed.value, tests = PG.isTests(code), cmd = '$ cargo ' + (tests ? 'test' : 'run') + (mode === 'release' ? ' --release' : '');
    $('pgRun').classList.add('busy'); $('pgRunT').textContent = L('চলছে…', 'Running…');
    status('run', tests ? L('টেস্ট চলছে…', 'Running tests…') : L('কম্পাইল ও রান হচ্ছে…', 'Compiling and running…'));
    outP.innerHTML = '<span class="dim">' + cmd + '</span>\n'; errP.textContent = ''; errN.textContent = '';
    const t0 = performance.now();
    try {
      const r = await exec(code, mode);
      const sec = ((performance.now() - t0) / 1000).toFixed(1);
      const n = colorErr(errP, r.stderr || '');
      const warns = (r.stderr.match(/^warning/gm) || []).length;
      errN.textContent = n ? bn(n) : warns ? bn(warns) : ''; errN.className = n ? 'e' : warns ? 'w' : '';
      outP.innerHTML = '<span class="dim">' + cmd + '</span>\n' + (r.stdout ? esc(r.stdout) : (r.success ? '<span class="dim">' + L('(কোনো আউটপুট নেই)', '(no output)') + '</span>' : '')) +
        (!r.success && !n && r.stderr ? '\n<span class="e">' + esc((r.stderr.split('\n').filter(l => /panicked|error/.test(l))[0]) || L('প্রোগ্রাম ব্যর্থ হয়েছে', 'the program failed')) + '</span>' : '');
      outP.classList.remove('fresh'); void outP.offsetWidth; outP.classList.add('fresh');
      if (r.success) status('ok', '✓ ' + L('সফল', 'Success') + ' · ' + bn(sec) + L(' সেকেন্ড', 's'));
      else if (n) { status('bad', '✗ ' + L('কম্পাইল এরর', 'Compile error') + ' (' + bn(n) + ')'); tab('err'); }
      else status('bad', '✗ ' + L('চলার সময় থেমে গেছে (panic/exit)', 'Stopped while running (panic/exit)'));
      if (r.success || !n) tab('out');
    } catch (err) { status('bad', L('সার্ভারে পৌঁছানো যায়নি', 'Server unreachable')); outP.innerHTML = offlineMsg(err, code, mode); tab('out'); }
    finally {
      busy = false; $('pgRun').classList.remove('busy'); $('pgRunT').textContent = L('চালান', 'Run');
      const ow = document.querySelector('.pgOut'), rc = ow.getBoundingClientRect();
      if (rc.top > innerHeight - 120) ow.scrollIntoView({ behavior: REDUCE.matches ? 'auto' : 'smooth', block: 'nearest' });
    }
  }
  $('pgRun').onclick = run;
  $('pgFmt').onclick = async () => {
    status('run', L('সাজানো হচ্ছে…', 'Formatting…'));
    try {
      const r = await format(ed.value);
      if (r.success) { ed.insert(r.code, 0, ed.value.length); st(DRAFT, ed.value); status('ok', '✓ ' + L('rustfmt দিয়ে সাজানো হলো', 'Formatted with rustfmt')); }
      else { colorErr(errP, r.stderr); tab('err'); status('bad', L('সাজানো যায়নি — সিনট্যাক্স এরর আছে', 'Could not format: there is a syntax error')); }
    } catch (err) { outP.innerHTML = offlineMsg(err, ed.value, mode); status('bad', L('সার্ভারে পৌঁছানো যায়নি', 'Server unreachable')); tab('out'); }
  };
  $('pgShare').onclick = async () => {
    const url = location.href.split('#')[0] + '#playground?c=' + b64e(ed.value);
    try { await navigator.clipboard.writeText(url); toast(L('লিংক কপি হয়েছে ✓', 'Link copied ✓')); } catch { history.replaceState(null, '', url); toast(L('ঠিকানা বারে লিংক আছে', 'The link is in the address bar')); }
  };
  $('pgReset').onclick = () => { ed.typeIn(base); st(DRAFT, base); toast(L('শুরুর অবস্থায় ফিরল', 'Back to the start')); };
  document.querySelector('.pgSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; document.querySelectorAll('.pgSeg button').forEach(x => x.classList.toggle('on', x === b)); };
  const load = (f, label) => getCode(f).then(src => {
    base = src; ed.typeIn(src); st(DRAFT, src);
    outP.innerHTML = '<span class="dim">' + esc(label) + L(' লোড হলো। ▶ চালান চাপুন।', ' loaded. Press ▶ Run.') + '</span>'; errP.textContent = ''; errN.textContent = ''; status('', L('প্রস্তুত', 'Ready')); tab('out');
  });
  $('pgEx').onchange = e => { const f = e.target.value; if (!f) { base = WELCOME; ed.typeIn(WELCOME); st(DRAFT, WELCOME); return; } load(f, e.target.selectedOptions[0].textContent); };

  const q = new URLSearchParams((param || '').replace(/^\?/, ''));
  outP.innerHTML = '<span class="dim">' + L('▶ চালান চাপলে আউটপুট এখানে আসবে।', 'Press ▶ Run and the output appears here.') + '</span>';
  if (q.get('c') && b64d(q.get('c')) !== null) ed.typeIn(b64d(q.get('c')));
  else if (q.get('f')) { const o = [...$('pgEx').options].find(x => x.value === q.get('f')); if (o) o.selected = true; load(q.get('f'), o ? o.textContent : q.get('f')).catch(() => ed.typeIn(WELCOME)); }
  else { const d = st(DRAFT); if (d) ed.set(d); else ed.typeIn(WELCOME); }

  document.getElementById('mTitle').textContent = L('প্লেগ্রাউন্ড', 'Playground');
  document.title = L('রাস্ট প্লেগ্রাউন্ড · রাস্ট শেখার গাইড', 'Rust Playground · Learn Rust');
};
}
