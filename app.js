{
const $ = id => document.getElementById(id);
const view = $('view');
const KEY = 'rust-bn-site-done';
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { done = new Set(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {} };
const LV = ['', L('শুরু', 'Beginner'), L('মাঝারি', 'Intermediate'), L('অ্যাডভান্সড', 'Advanced')];
let lvFilter = 0;

/* ---------- code files + real outputs ---------- */
const codeCache = new Map();
let outputs = null;
const EXB = window.EXB || null;                          // bundle.js থাকলে fetch লাগে না (file:// সহ)
const outP = (EXB ? Promise.resolve(EXB.out) : fetch('ex/out.json').then(r => r.ok ? r.json() : {})).catch(() => ({})).then(o => outputs = o);
const EXDIR = LANG === 'en' ? 'ex_en/' : 'ex/';           // ইংরেজিতে কমেন্টও ইংরেজি
window.getCode = function (f) {
  if (!codeCache.has(f)) codeCache.set(f, EXB && EXB.code[f] != null ? Promise.resolve(EXB.code[f]) : fetch(EXDIR + f).then(r => { if (!r.ok) throw 0; return r.text(); }));
  return codeCache.get(f);
};
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)');
const typed = new Set();            // যে ফাইল একবার টাইপ হয়ে গেছে
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { seen.unobserve(e.target); e.target._type && e.target._type(); }
}), { threshold: 0.3 });

function mountCode(el) {
  const f = el.dataset.f, title = el.dataset.t || f, norun = el.hasAttribute('data-norun');
  const fname = f.endsWith('.txt') ? (/^cargo/.test(f) ? 'Cargo.toml' : 'terminal') : 'main.rs';
  el.innerHTML = '<div class="bar"><div class="ttl"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="tab">' + fname + '</span><span class="what">' + esc(title) + '</span></div><div class="act"></div></div>' +
    '<div class="ed"><div class="lbar" aria-hidden="true"></div><div class="gut" aria-hidden="true"></div><pre><code>' + L('লোড হচ্ছে…', 'Loading…') + '</code></pre></div>';
  Promise.all([getCode(f), outP]).then(([src]) => {
    src = src.replace(/\s+$/, '');
    const code = el.querySelector('code'), act = el.querySelector('.act'), gut = el.querySelector('.gut'), lbar = el.querySelector('.lbar'), edBox = el.querySelector('.ed');
    code.innerHTML = hl(src);
    const nLines = src.split('\n').length;
    gut.innerHTML = Array.from({ length: nLines }, (_, i) => '<b>' + (i + 1) + '</b>').join('');
    const gutB = gut.children;
    const runnable = !norun && /\.rs$/.test(f);

    const mk = (txt, cls, title) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; if (cls) b.className = cls; if (title) b.title = title; act.appendChild(b); return b; };
    const editB = runnable ? mk('✎ ' + L('এডিট ও চালান', 'Edit & run'), 'run edit', L('এই কোডেই বদলে চালিয়ে দেখুন', 'Change this code and run it right here')) : null;
    const replay = mk('↻ ' + L('আবার টাইপ', 'Retype'));
    const copy = mk(L('কপি', 'Copy'));
    if (runnable) {
      const a = document.createElement('a');
      a.href = '#playground?f=' + encodeURIComponent(f); a.textContent = '⤢ ' + L('প্লেগ্রাউন্ড', 'Playground'); a.title = L('বড় প্লেগ্রাউন্ডে খুলুন', 'Open in the full playground');
      act.appendChild(a);
    }
    if (/\.rs$/.test(f)) {
      // অফিসিয়াল Rust Playground: কোডসহ নতুন ট্যাবে খোলে
      const ext = document.createElement('a');
      ext.className = 'ext'; ext.target = '_blank'; ext.rel = 'noopener';
      ext.textContent = L('Playground-এ চালান ↗', 'Run on Playground ↗');
      ext.title = L('play.rust-lang.org-এ এই কোডটি খুলুন — সেখানে চালান, বদলান, শেয়ার করুন', 'Open this code on play.rust-lang.org: run it, change it, share it');
      const setHref = () => { ext.href = PG.extUrl(editor ? editor.value : src, /\/\/ RELEASE/.test(src) ? 'release' : 'debug'); };
      ext.addEventListener('pointerdown', setHref); ext.addEventListener('focus', setHref); ext.addEventListener('click', setHref);
      ext.href = PG.extUrl(src, /\/\/ RELEASE/.test(src) ? 'release' : 'debug');
      act.appendChild(ext);
    }

    /* টার্মিনাল প্যানেল */
    const o = outputs && outputs[f];
    let outp = null, res = null, small = null, cmdI = null;
    const ensureOut = () => {
      if (outp) return;
      outp = document.createElement('div'); outp.className = 'outp';
      const isTest = PG.isTests(src) || (o && /^test |^running \d+ test/m.test(o) && !/fn main/.test(src));
      outp.innerHTML = '<div class="th"><span>TERMINAL</span><span>OUTPUT</span><small></small></div><div class="cmd">$ <i>' + (isTest ? 'cargo test' : 'cargo run') + '</i></div>';
      res = document.createElement('div'); res.className = 'res';
      outp.appendChild(res); el.appendChild(outp);
      small = outp.querySelector('small'); cmdI = outp.querySelector('.cmd i');
    };
    if (o) { ensureOut(); res.textContent = o; small.textContent = L('আসল রান থেকে', 'from a real run'); }

    copy.onclick = async () => {
      const txt = editor ? editor.value : src;
      try { await navigator.clipboard.writeText(txt); copy.textContent = L('কপি হয়েছে ✓', 'Copied ✓'); }
      catch { copy.textContent = L('কপি হয়নি', 'Copy failed'); }
      setTimeout(() => copy.textContent = L('কপি', 'Copy'), 1600);
    };

    /* ---- মসৃণ টাইপিং ---- */
    const units = unitize(code);
    const caret = document.createElement('span'); caret.className = 'caret'; caret.setAttribute('aria-hidden', 'true');
    const lh = () => parseFloat(getComputedStyle(el).getPropertyValue('--lh')) || 24;
    let raf = 0, activeLine = -1;
    const FADE = 4;                                   // নতুন অক্ষর কত একক জুড়ে ফুটে ওঠে
    const setLine = l => {
      if (l === activeLine) return;
      if (gutB[activeLine]) gutB[activeLine].classList.remove('on');
      activeLine = l;
      if (gutB[l]) gutB[l].classList.add('on');
      lbar.style.transform = 'translate3d(0,' + (l * lh()) + 'px,0)';
    };
    const showAll = () => {
      cancelAnimationFrame(raf);
      for (const u of units) if (u.el) u.el.style.opacity = '';
      el.classList.remove('typing'); caret.remove();
      if (gutB[activeLine]) gutB[activeLine].classList.remove('on');
      activeLine = -1;
      if (outp) outp.classList.remove('wait');
      typed.add(f);
    };
    const type = () => {
      cancelAnimationFrame(raf);
      if (REDUCE.matches) { showAll(); return; }
      const N = units.length;
      const cps = Math.max(55, N / 4.5);              // লম্বা কোডও ~৪.৫ সেকেন্ডে শেষ
      for (const u of units) if (u.el) u.el.style.opacity = '0';
      if (outp) outp.classList.add('wait');
      el.classList.add('typing');
      let shown = 0;
      const t0 = performance.now();
      const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
      const frame = now => {
        const pos = (now - t0) / 1000 * cps;          // ভগ্নাংশসহ অবস্থান — তাই মসৃণ
        const hi = Math.min(N, Math.ceil(pos) + 1);
        for (let i = shown; i < hi; i++) { const u = units[i]; if (u.el) u.el.style.opacity = ease((pos - i) / FADE + 0.35).toFixed(3); }
        while (shown < N && pos - shown >= FADE) { if (units[shown].el) units[shown].el.style.opacity = ''; shown++; }
        const cur = units[Math.min(N - 1, Math.max(0, Math.floor(pos)))];
        if (cur) {
          setLine(cur.el ? cur.line : cur.line + 1);
          if (cur.el) cur.el.after(caret); else { const nx = units[Math.floor(pos) + 1]; nx && nx.el && nx.el.before(caret); }
        }
        if (pos >= N + FADE) { showAll(); return; }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };
    el._type = () => { if (typed.has(f)) showAll(); else type(); };
    replay.onclick = () => { if (editor) { editor.typeIn(editor.value); return; } typed.delete(f); type(); };
    edBox.addEventListener('click', () => { if (el.classList.contains('typing')) showAll(); });
    if (REDUCE.matches || typed.has(f)) showAll();
    else {                                              // দেখা পর্যন্ত লুকানো থাকে, তাই ঝলক নেই
      for (const u of units) if (u.el) u.el.style.opacity = '0';
      if (outp) outp.classList.add('wait');
      seen.observe(el);
    }

    /* ---- এখানেই প্লেগ্রাউন্ড: কোড বদলে এই বক্সেই চালানো ---- */
    let editor = null, busy = false;
    const runHere = async () => {
      if (busy || !editor) return; busy = true;
      ensureOut(); outp.classList.remove('wait');
      const codeNow = editor.value;
      editB.classList.add('busy'); editB.textContent = '… ' + L('চলছে', 'Running');
      cmdI.textContent = PG.isTests(codeNow) ? 'cargo test' : 'cargo run';
      small.textContent = L('কম্পাইল হচ্ছে…', 'compiling…'); res.className = 'res';
      try {
        const r = await PG.exec(codeNow);
        if (r.success) { res.textContent = r.stdout || L('(কোনো আউটপুট নেই)', '(no output)'); small.textContent = '✓ ' + L('এইমাত্র চালানো', 'just ran'); }
        else {
          const n = PG.colorErr(res, r.stderr || '');
          if (r.stdout) res.insertAdjacentText('afterbegin', r.stdout + '\n');
          small.textContent = n ? '✗ ' + L('কম্পাইল এরর', 'compile error') : '✗ ' + L('চলার সময় থেমে গেছে', 'stopped while running');
        }
      } catch (err) { res.innerHTML = PG.offlineMsg(err, codeNow); small.textContent = L('সার্ভারে পৌঁছানো যায়নি', 'server unreachable'); }
      res.classList.add('fresh');
      busy = false; editB.classList.remove('busy'); editB.textContent = '▶ ' + L('চালান', 'Run') + '  Ctrl↵';
    };
    if (editB) editB.onclick = () => {
      if (editor) { runHere(); return; }
      showAll();
      el.classList.add('editing');
      edBox.hidden = true;
      const host = document.createElement('div'); host.className = 'cbEd';
      edBox.after(host);
      editor = PG.editor(host, { onRun: runHere, tabExits: true });
      editor.set(src);
      const tip = document.createElement('div'); tip.className = 'cbTip';
      tip.innerHTML = L('✎ এখন কোডটা বদলান, তারপর <b>▶ চালান</b> (বা Ctrl + Enter)। আসল রাস্ট কম্পাইলারে চলবে।', '✎ Change the code now, then press <b>▶ Run</b> (or Ctrl + Enter). It runs on the real Rust compiler.') +
        ' <button type="button" class="cbReset">↺ ' + L('মূল কোড', 'Original code') + '</button>';
      host.after(tip);
      tip.querySelector('.cbReset').onclick = () => editor.typeIn(src);
      editB.textContent = '▶ ' + L('চালান', 'Run') + '  Ctrl↵';
      editor.focus();
    };
    // ইংরেজি/বাংলা কোড ফাইলের পরিবর্তে বড় প্লেগ্রাউন্ডে বদলানো কোড নিতে
    act.addEventListener('click', e => { const a = e.target.closest('a[href^="#playground"]'); if (a && editor) { e.preventDefault(); location.hash = 'playground?c=' + btoa(String.fromCharCode(...new TextEncoder().encode(editor.value))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } });
  }).catch(() => { el.querySelector('code').textContent = L('কোড লোড করা যায়নি।', 'Could not load the code.'); });
}

/* ---------- blocks ---------- */
function blocks(list) {
  return (list || []).map(b => {
    if (b.h2) return '<h2 id="' + esc(b.id || '') + '">' + b.h2 + '</h2>';
    if (b.h3) return '<h3>' + b.h3 + '</h3>';
    if (b.p) return '<p>' + b.p + '</p>';
    if (b.ul) return '<ul>' + b.ul.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    if (b.ol) return '<ol class="steps">' + b.ol.map(x => '<li>' + x + '</li>').join('') + '</ol>';
    if (b.tip) return '<div class="tip"><b>' + (b.tt || L('টিপস', 'Tip')) + '</b>' + b.tip + '</div>';
    if (b.warn) return '<div class="warn"><b>' + (b.tt || L('সাধারণ ভুল', 'Common mistakes')) + '</b>' + b.warn + '</div>';
    if (b.deep) return '<div class="deep"><b>' + (b.tt || L('গভীরে যাই — অ্যাডভান্সড পাঠকের জন্য', 'Going deeper: for advanced readers')) + '</b>' + b.deep + '</div>';
    if (b.code) return '<div class="cb" data-f="' + esc(b.code) + '" data-t="' + esc(b.t || b.code) + '"' + (b.norun ? ' data-norun' : '') + '></div>';
    if (b.term) return '<div class="term">' + b.term.split('\n').map(l => l.startsWith('$ ') || l.startsWith('> ') || l.startsWith('PS> ') ? '<span class="pr">' + esc(l) + '</span>' : l.startsWith('#') ? '<span class="cm">' + esc(l) + '</span>' : esc(l)).join('\n') + '</div>';
    if (b.scene) { const i = sceneList.push(b.scene) - 1; return '<div class="scn" data-s="' + i + '"></div>'; }
    if (b.lab) return '<div class="lab" data-lab="' + esc(b.lab) + '"></div>';
    if (b.table) return '<div class="scroll"><table class="t"><thead><tr>' + b.table[0].map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' +
      b.table.slice(1).map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    if (b.cmp) return '<div class="cmp">' + b.cmp.map(([t, h]) => '<div><b>' + t + '</b>' + h + '</div>').join('') + '</div>';
    if (b.tabs) { const id = 'tb' + (tabN++); return '<div class="tabs" data-tabs="' + id + '"><div class="tb" role="tablist">' + b.tabs.map((t, i) => '<button type="button" role="tab" data-i="' + i + '"' + (i ? '' : ' class="on"') + '>' + t[0] + '</button>').join('') + '</div>' +
      b.tabs.map((t, i) => '<div class="tp" role="tabpanel"' + (i ? ' hidden' : '') + '>' + blocks(t[1]) + '</div>').join('') + '</div>'; }
    if (b.html) return b.html;
    return '';
  }).join('');
}
let sceneList = [], tabN = 0;
/* ---------- "নিজে করুন"-এর ভেতরেই প্র্যাকটিস এডিটর ---------- */
function mountPractice(el) {
  const id = el.dataset.pp, KEYP = 'rust-bn-prac-' + id + '-' + LANG;
  const STARTER = L('// নিজে করুন: ওপরের কাজটির সমাধান এখানে লিখুন।\n// তারপর ▶ চালান চাপুন (বা Ctrl + Enter)। আপনার লেখা এই ব্রাউজারে সংরক্ষিত থাকে।\n',
    '// Try it yourself: write your solution to the task above here.\n// Then press ▶ Run (or Ctrl + Enter). Your work is saved in this browser.\n') +
    '\nfn main() {\n    println!("Hello, Rustacean!");\n}';
  const get = () => { try { return localStorage.getItem(KEYP); } catch { return null; } };
  const put = v => { try { if (v === STARTER) localStorage.removeItem(KEYP); else localStorage.setItem(KEYP, v); } catch {} };
  el.innerHTML = '<div class="bar"><div class="ttl"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="tab">main.rs</span><span class="what">' + L('আপনার প্র্যাকটিস', 'Your practice') + '</span></div><div class="act"></div></div><div class="cbEd"></div>' +
    '<div class="outp"><div class="th"><span>TERMINAL</span><span>OUTPUT</span><small>' + L('প্রস্তুত', 'ready') + '</small></div><div class="cmd">$ <i>cargo run</i></div><div class="res">' + L('কোড লিখে ▶ চালান চাপুন — আউটপুট এখানে আসবে।', 'Write your code and press ▶ Run: the output appears here.') + '</div></div>';
  const act = el.querySelector('.act'), res = el.querySelector('.res'), small = el.querySelector('small'), cmdI = el.querySelector('.cmd i');
  let busy = false;
  const runB = document.createElement('button'); runB.type = 'button'; runB.className = 'run edit';
  const runLabel = () => { runB.textContent = '▶ ' + L('চালান', 'Run') + '  Ctrl↵'; };
  runLabel();
  const resetB = document.createElement('button'); resetB.type = 'button'; resetB.textContent = '↺ ' + L('রিসেট', 'Reset'); resetB.title = L('শুরুর কোডে ফিরে যান', 'Go back to the starting code');
  const full = document.createElement('a'); full.textContent = '⤢ ' + L('প্লেগ্রাউন্ড', 'Playground'); full.title = L('বড় প্লেগ্রাউন্ডে খুলুন', 'Open in the full playground');
  const ext = document.createElement('a'); ext.className = 'ext'; ext.target = '_blank'; ext.rel = 'noopener'; ext.textContent = L('Playground-এ চালান ↗', 'Run on Playground ↗');
  act.append(runB, resetB, full, ext);
  const ed = PG.editor(el.querySelector('.cbEd'), { onRun: () => run(), tabExits: true, onChange: v => put(v) });
  ed.set(get() || STARTER);
  const links = () => {
    full.href = '#playground?c=' + btoa(String.fromCharCode(...new TextEncoder().encode(ed.value))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    ext.href = PG.extUrl(ed.value);
  };
  links();
  [full, ext].forEach(a => { a.addEventListener('pointerdown', links); a.addEventListener('focus', links); a.addEventListener('click', links); });
  resetB.onclick = () => { if (ed.value !== STARTER && !confirmReset()) return; put(STARTER); ed.typeIn(STARTER); };
  function confirmReset() {                     // ব্রাউজারের confirm() নয়, বোতামেই দুই ধাপে নিশ্চিত
    if (resetB.dataset.sure) { delete resetB.dataset.sure; resetB.textContent = '↺ ' + L('রিসেট', 'Reset'); return true; }
    resetB.dataset.sure = 1; resetB.textContent = L('নিশ্চিত? আবার চাপুন', 'Sure? Press again');
    setTimeout(() => { delete resetB.dataset.sure; resetB.textContent = '↺ ' + L('রিসেট', 'Reset'); }, 3000);
    return false;
  }
  async function run() {
    if (busy) return; busy = true;
    const code = ed.value; put(code);
    runB.classList.add('busy'); runB.textContent = '… ' + L('চলছে', 'Running');
    cmdI.textContent = PG.isTests(code) ? 'cargo test' : 'cargo run';
    small.textContent = L('কম্পাইল হচ্ছে…', 'compiling…'); res.className = 'res';
    try {
      const r = await PG.exec(code);
      if (r.success) { res.textContent = r.stdout || L('(কোনো আউটপুট নেই)', '(no output)'); small.textContent = '✓ ' + L('এইমাত্র চালানো', 'just ran'); }
      else {
        const n = PG.colorErr(res, r.stderr || '');
        if (r.stdout) res.insertAdjacentText('afterbegin', r.stdout + '\n');
        small.textContent = n ? '✗ ' + L('কম্পাইল এরর', 'compile error') : '✗ ' + L('চলার সময় থেমে গেছে', 'stopped while running');
      }
    } catch (err) { res.innerHTML = PG.offlineMsg(err, code); small.textContent = L('সার্ভারে পৌঁছানো যায়নি', 'server unreachable'); }
    res.classList.add('fresh');
    busy = false; runB.classList.remove('busy'); runLabel();
  }
  runB.onclick = run;
}
function hydrate(root) {
  root.querySelectorAll('.cb[data-f]').forEach(mountCode);
  root.querySelectorAll('.cb[data-pp]').forEach(mountPractice);
  root.querySelectorAll('.scn[data-s]').forEach(el => mountScene(el, sceneList[+el.dataset.s]));
  root.querySelectorAll('.lab[data-lab]').forEach(el => { const f = window.LABS && LABS[el.dataset.lab]; if (f) f(el); });
  root.querySelectorAll('.tabs').forEach(tb => tb.querySelector('.tb').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    tb.querySelectorAll('.tb button').forEach(x => x.classList.toggle('on', x === b));
    tb.querySelectorAll('.tp').forEach((p, i) => p.hidden = i !== +b.dataset.i);
  }));
}

/* ---------- quiz ---------- */
function quiz(qs) {
  if (!qs || !qs.length) return '';
  return '<div class="quiz"><h3>' + L('কুইজ: নিজেকে যাচাই করুন', 'Quiz: check yourself') + '</h3><p class="qscore" aria-live="polite">' + bn(qs.length) + L('টি প্রশ্ন। উত্তরে ক্লিক করুন।', ' questions. Click an answer.') + '</p>' + qs.map((x, i) =>
    '<div class="qq" data-i="' + i + '"><p>' + bn(i + 1) + '. ' + x.q + '</p><div class="op">' +
    x.o.map((o, j) => '<button type="button" data-j="' + j + '">' + o + '</button>').join('') + '</div><p class="ex" hidden></p></div>').join('') + '</div>';
}
function quizWire(root, qs) {
  const box = root.querySelector('.quiz'); if (!box) return;
  const got = new Map();
  box.addEventListener('click', e => {
    const b = e.target.closest('.qq button'); if (!b) return;
    const qq = b.closest('.qq'), i = +qq.dataset.i, x = qs[i], j = +b.dataset.j;
    if (!got.has(i)) got.set(i, j === x.a);
    qq.querySelectorAll('button').forEach((bt, k) => { bt.classList.remove('y', 'n'); if (k === x.a) bt.classList.add('y'); });
    if (j !== x.a) b.classList.add('n');
    const ex = qq.querySelector('.ex'); ex.hidden = false;
    ex.innerHTML = (j === x.a ? '<span class="yes">' + L('সঠিক!', 'Correct!') + '</span> ' : '<span class="no">' + L('হয়নি।', 'Not quite.') + '</span> ') + x.e;
    const right = [...got.values()].filter(Boolean).length;
    box.querySelector('.qscore').textContent = L('প্রথম চেষ্টায় সঠিক: ', 'Right on the first try: ') + bn(right) + ' / ' + bn(qs.length) + (got.size === qs.length ? (right === qs.length ? L(' — দারুণ! পুরো নম্বর।', ' — excellent! Full marks.') : L(' — ভুলগুলোর ব্যাখ্যা পড়ে নিন।', ' — read the explanations for the misses.')) : '');
  });
}

/* ---------- sidebar ---------- */
function toc() {
  const q = $('q').value.trim().toLowerCase();
  let h = '';
  const pgHit = !q || ('playground প্লেগ্রাউন্ড run code চালান').includes(q);
  if (pgHit && !lvFilter) h += '<h5>' + L('হাতে-কলমে', 'Hands-on') + '</h5><a href="#playground" data-id="playground" class="pgItem"><span class="ck pgk">▶</span><span>' + L('রাস্ট প্লেগ্রাউন্ড: কোড লিখুন ও চালান', 'Rust Playground: write & run code') + '</span><span class="lb">' + L('সবার', 'All') + '</span></a>';
  PARTS.forEach((p, pi) => {
    const list = CH.filter(c => c.p === pi && (!lvFilter || c.lv === lvFilter) && (!q || (c.t + ' ' + (c.en || '') + ' ' + c.id).toLowerCase().includes(q)));
    if (!list.length) return;
    h += '<h5>' + bn(pi) + '. ' + p + '</h5>' + list.map(c => '<a href="#' + c.id + '" data-id="' + c.id + '" class="' + (done.has(c.id) ? 'dn' : '') + '"><span class="ck">' + (done.has(c.id) ? '✓' : '') + '</span><span>' + c.t + '</span><span class="lb">' + LV[c.lv] + '</span></a>').join('');
  });
  $('toc').innerHTML = h || '<p style="padding:8px">' + L('কিছু পাওয়া যায়নি।', 'Nothing found.') + '</p>';
  markCur();
  const n = CH.filter(c => done.has(c.id)).length;
  $('spTxt').textContent = L('অগ্রগতি: ', 'Progress: ') + bn(n) + ' / ' + bn(CH.length) + L(' অধ্যায়', ' chapters');
  $('spBar').style.width = (100 * n / CH.length) + '%';
}
function markCur() {
  const id = location.hash.slice(1).replace(/\?.*$/, '');
  $('toc').querySelectorAll('a').forEach(a => a.classList.toggle('cur', a.dataset.id === id));
}
$('q').addEventListener('input', toc);
$('lvF').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  lvFilter = +b.dataset.l;
  $('lvF').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  toc();
});
$('mBtn').onclick = () => document.body.classList.add('nav');
$('shade').onclick = () => document.body.classList.remove('nav');
$('toc').addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('nav'); });

/* ---------- home ---------- */
function home() {
  const parts = PARTS.map((p, pi) => {
    const list = CH.filter(c => c.p === pi);
    if (!list.length) return '';
    const d = list.filter(c => done.has(c.id)).length;
    return '<a href="#' + list[0].id + '"><em>' + L('অংশ ', 'Part ') + bn(pi) + ' · ' + bn(list.length) + L(' অধ্যায়', ' chapters') + '</em><b>' + p + '</b><span>' + list.slice(0, 4).map(c => c.t).join(' · ') + (list.length > 4 ? ' …' : '') + '</span><div class="pb"><i style="width:' + (100 * d / list.length) + '%"></i></div></a>';
  }).join('');
  const next = CH.find(c => !done.has(c.id)) || CH[0];
  view.innerHTML =
  '<section class="hero"><div class="in"><div>' +
   '<p style="margin:0 0 6px;font-weight:700;color:#ffd9cc">' + L('বাংলায় সম্পূর্ণ রাস্ট কোর্স · শুরু থেকে অ্যাডভান্সড', 'A complete Rust course · beginner to advanced') + '</p>' +
   '<h1>' + L('রাস্ট শিখি: গল্প, অ্যানিমেশন আর হাতে-কলমে', 'Learn Rust: stories, animations and hands-on code') + '</h1>' +
   '<p>' + L('রাস্ট (Rust) একটি দ্রুতগতির, নিরাপদ প্রোগ্রামিং ভাষা। এই কোর্সে প্রতিটি বিষয় তিন ধাপে শেখানো হয়েছে: প্রথমে এমন সহজ গল্প যা একটি শিশুও বুঝবে, তারপর বিস্তারিত ব্যাখ্যা, আর শেষে গভীরে গিয়ে ভেতরের রহস্য। ডানদিকের অ্যানিমেশন চালিয়ে দেখুন রাস্টের সবচেয়ে বিখ্যাত ধারণা কীভাবে কাজ করে।',
     'Rust is a fast, safe programming language. Every topic in this course is taught in three steps: first a simple story even a child can follow, then a detailed explanation, and finally a deep dive into how it really works. Play the animation on the right to see Rust\'s most famous idea in action.') + '</p>' +
   '<a class="go" href="#' + next.id + '">' + (done.size ? L('যেখানে ছিলাম সেখান থেকে শুরু →', 'Continue where I left off →') : L('প্রথম অধ্যায় শুরু করুন →', 'Start the first chapter →')) + '</a><a class="go alt" href="#install">' + L('ইনস্টলেশন', 'Installation') + '</a><a class="go alt" href="#playground">▶ ' + L('প্লেগ্রাউন্ড', 'Playground') + '</a>' +
   '<div class="stats"><div><b>' + bn(CH.length) + '</b><span>' + L('অধ্যায়', 'chapters') + '</span></div><div><b>' + bn(CH.reduce((n, c) => n + (c.quiz ? c.quiz.length : 0), 0)) + '</b><span>' + L('কুইজ প্রশ্ন', 'quiz questions') + '</span></div><div><b>' + bn(CH.reduce((n, c) => n + (c.b || []).filter(b => b.scene).length, 0)) + '</b><span>' + L('অ্যানিমেশন', 'animations') + '</span></div><div><b>' + bn(done.size) + '</b><span>' + L('আপনি শেষ করেছেন', 'you have finished') + '</span></div></div>' +
  '</div><div class="heroCard"><div class="scn" data-s="h"></div></div></div></section>' +
  '<section class="wrap"><h2 style="font-size:clamp(26px,3.4vw,36px)">' + L('কীভাবে শিখবেন', 'How to learn') + '</h2>' +
   '<div class="how3">' + L('<div><b>১. সহজ গল্প</b>প্রতিটি অধ্যায় শুরু হয় রোবট বন্ধু "রাস্টি"-র ছোট গল্প দিয়ে — খেলনা, টিফিন বক্স, লাইব্রেরির বই দিয়ে ধারণাটা বোঝানো।</div><div><b>২. বিস্তারিত ও অ্যানিমেশন</b>তারপর আসল ব্যাখ্যা, ধাপে ধাপে চলা অ্যানিমেশন (কোডের কোন লাইন চলছে আর মেমরিতে কী হচ্ছে), আর আসল আউটপুটসহ কোড।</div><div><b>৩. গভীরে যাই</b>কালো বাক্সগুলো অ্যাডভান্সড পাঠকের জন্য: ভেতরে কম্পাইলার কী করে, মেমরি লেআউট, পারফরম্যান্স। প্রথমবার পড়ার সময় বাদ দিলেও চলবে।</div>',
     '<div><b>1. A simple story</b>Every chapter opens with a short story from our robot friend "Rusty", explaining the idea with toys, lunch boxes and library books.</div><div><b>2. Details and animation</b>Then the real explanation, step-by-step animations (which line runs and what happens in memory), and code with its real output.</div><div><b>3. Going deeper</b>The dark boxes are for advanced readers: what the compiler does inside, memory layout, performance. Fine to skip on a first read.</div>') + '</div>' +
   '<p style="margin-top:16px">' + L('প্রতি অধ্যায়ের শেষে আছে অনুশীলন ("নিজে করুন") আর কুইজ। শেষ করলে "শেষ করেছি" টিক দিন — বাঁদিকের তালিকায় সবুজ চিহ্ন আর অগ্রগতি দেখাবে (এই ব্রাউজারে সেভ থাকে)। যেকোনো কোডে "✎ এডিট ও চালান" চাপলে সেখানেই কোড বদলে চালাতে পারবেন, আর পুরো <a href="#playground">রাস্ট প্লেগ্রাউন্ডে</a> নিজের প্রোগ্রাম লিখতে পারবেন।',
     'Each chapter ends with a practice task ("Try it yourself") and a quiz. Tick "I finished this chapter" when done: the list on the left shows a green mark and your progress (saved in this browser). Press "✎ Edit & run" on any code to change and run it right there, or write your own programs in the full <a href="#playground">Rust Playground</a>.') + '</p>' +
   '<h2 style="font-size:clamp(26px,3.4vw,36px);margin-top:28px">' + L('শেখার পথ', 'The learning path') + '</h2><div class="map">' + parts + '</div></section>';
  sceneList = []; tabN = 0;
  mountScene(view.querySelector('[data-s="h"]'), window.HERO_SCENE);
  $('mTitle').textContent = L('রাস্ট শিখি', 'Learn Rust');
  document.title = L('রাস্ট শেখার গাইড', 'Learn Rust');
}

/* ---------- chapter ---------- */
function chapter(c) {
  sceneList = []; tabN = 0;
  const i = CH.indexOf(c), prev = CH[i - 1], next = CH[i + 1];
  view.innerHTML = '<article class="ch">' +
    '<div class="crumb">' + L('অংশ ', 'Part ') + bn(c.p) + ': ' + PARTS[c.p] + ' · ' + L('অধ্যায় ', 'Chapter ') + bn(i + 1) + ' / ' + bn(CH.length) + '</div>' +
    '<h1>' + c.t + '</h1>' +
    '<div class="meta"><span class="l' + c.lv + '">' + LV[c.lv] + '</span>' + (c.en && LANG !== 'en' ? '<span>' + esc(c.en) + '</span>' : '') + '<span>' + L('প্রায় ', 'about ') + bn(c.min || 15) + L(' মিনিট', ' min') + '</span></div>' +
    (c.kid ? '<div class="kid"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><use href="#bot"/></svg><div><h4>' + L('রাস্টির সহজ গল্প', 'Rusty\'s simple story') + '</h4>' + c.kid + '</div></div>' : '') +
    (c.goals ? '<div class="goals"><b>' + L('এই অধ্যায়ে যা শিখবেন', 'In this chapter you will learn') + '</b><ul>' + c.goals.map(g => '<li>' + g + '</li>').join('') + '</ul></div>' : '') +
    blocks(c.b) +
    (c.prac ? '<div class="prac"><b>' + L('নিজে করুন', 'Try it yourself') + '</b><div>' + c.prac.q + '</div>' +
      (c.prac.sol && /\.rs$/.test(c.prac.sol) ? '<div class="cb pp editing" data-pp="' + esc(c.id) + '"></div>' : '') + (c.prac.hint ? '<details><summary>' + L('ইঙ্গিত দেখুন', 'Show a hint') + '</summary><p>' + c.prac.hint + '</p></details>' : '') +
      (c.prac.sol ? '<details><summary>' + L('একটি সমাধান দেখুন', 'Show a solution') + '</summary><div class="cb" data-f="' + esc(c.prac.sol) + '" data-t="' + L('সমাধান', 'Solution') + '"></div></details>' : '') + '</div>' : '') +
    quiz(c.quiz) +
    '<div class="fin"><label><input type="checkbox" id="dn"' + (done.has(c.id) ? ' checked' : '') + '> ' + L('এই অধ্যায় শেষ করেছি', 'I finished this chapter') + '</label><span style="display:flex;gap:8px;flex-wrap:wrap">' +
    (prev ? '<a href="#' + prev.id + '">← ' + prev.t + '</a>' : '<a href="#home">← ' + L('শুরুর পাতা', 'Home') + '</a>') +
    (next ? '<a class="nx" href="#' + next.id + '">' + next.t + ' →</a>' : '<a class="nx" href="#home">' + L('শুরুর পাতা', 'Home') + ' →</a>') + '</span></div></article>';
  hydrate(view);
  quizWire(view, c.quiz);
  $('dn').onchange = e => { e.target.checked ? done.add(c.id) : done.delete(c.id); save(); toc(); };
  $('mTitle').textContent = c.t;
  document.title = (new DOMParser().parseFromString(c.t, 'text/html').body.textContent) + ' · ' + L('রাস্ট শেখার গাইড', 'Learn Rust');
}

function route() {
  const id = location.hash.slice(1);
  const c = CH.find(x => x.id === id);
  $('pgLink').classList.toggle('cur', id.startsWith('playground'));
  if (id.startsWith('playground')) { sceneList = []; window.openPlayground(id.slice(10)); }
  else if (c) chapter(c); else home();
  markCur();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
addEventListener('claude:export', e => e.detail.setRows && e.detail.setRows('#toc', CH.map(c => ({ [L('অংশ', 'Part')]: PARTS[c.p], [L('অধ্যায়', 'Chapter')]: c.t, [L('স্তর', 'Level')]: LV[c.lv], [L('শেষ', 'Done')]: done.has(c.id) ? L('হ্যাঁ', 'yes') : L('না', 'no') }))));
toc();
route();
}
