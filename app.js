{
const $ = id => document.getElementById(id);
const view = $('view');
const KEY = 'rust-bn-site-done';
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { done = new Set(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {} };
const LV = ['', 'শুরু', 'মাঝারি', 'অ্যাডভান্সড'];
let lvFilter = 0;

/* ---------- code files + real outputs ---------- */
const codeCache = new Map();
let outputs = null;
const outP = fetch('ex/out.json').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(o => outputs = o);
function getCode(f) {
  if (!codeCache.has(f)) codeCache.set(f, fetch('ex/' + f).then(r => { if (!r.ok) throw 0; return r.text(); }));
  return codeCache.get(f);
}
function mountCode(el) {
  const f = el.dataset.f, title = el.dataset.t || f, norun = el.hasAttribute('data-norun');
  el.innerHTML = '<div class="bar"><span>' + esc(title) + '</span><div><button type="button">কপি</button></div></div><pre><code>লোড হচ্ছে…</code></pre>';
  Promise.all([getCode(f), outP]).then(([src]) => {
    src = src.replace(/\s+$/, '');
    el.querySelector('code').innerHTML = hl(src);
    if (!norun) {
      const a = document.createElement('a');
      a.href = 'https://play.rust-lang.org/?version=stable&mode=debug&edition=2024&code=' + encodeURIComponent(src);
      a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Playground-এ চালান ↗';
      el.querySelector('.bar div').appendChild(a);
    }
    const o = outputs && outputs[f];
    if (o) {
      const d = document.createElement('div'); d.className = 'outp';
      d.innerHTML = '<b>আউটপুট (আসল রান থেকে):</b>'; d.appendChild(document.createTextNode(o));
      el.appendChild(d);
    }
    el.querySelector('button').onclick = async e => {
      try { await navigator.clipboard.writeText(src); e.target.textContent = 'কপি হয়েছে ✓'; }
      catch { e.target.textContent = 'কপি হয়নি'; }
      setTimeout(() => e.target.textContent = 'কপি', 1600);
    };
  }).catch(() => { el.querySelector('code').textContent = 'কোড লোড করা যায়নি।'; });
}

/* ---------- blocks ---------- */
function blocks(list) {
  return (list || []).map(b => {
    if (b.h2) return '<h2 id="' + esc(b.id || '') + '">' + b.h2 + '</h2>';
    if (b.h3) return '<h3>' + b.h3 + '</h3>';
    if (b.p) return '<p>' + b.p + '</p>';
    if (b.ul) return '<ul>' + b.ul.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    if (b.ol) return '<ol class="steps">' + b.ol.map(x => '<li>' + x + '</li>').join('') + '</ol>';
    if (b.tip) return '<div class="tip"><b>' + (b.tt || 'টিপস') + '</b>' + b.tip + '</div>';
    if (b.warn) return '<div class="warn"><b>' + (b.tt || 'সাধারণ ভুল') + '</b>' + b.warn + '</div>';
    if (b.deep) return '<div class="deep"><b>' + (b.tt || 'গভীরে যাই — অ্যাডভান্সড পাঠকের জন্য') + '</b>' + b.deep + '</div>';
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
function hydrate(root) {
  root.querySelectorAll('.cb[data-f]').forEach(mountCode);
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
  return '<div class="quiz"><h3>কুইজ: নিজেকে যাচাই করুন</h3><p class="qscore" aria-live="polite">' + bn(qs.length) + 'টি প্রশ্ন। উত্তরে ক্লিক করুন।</p>' + qs.map((x, i) =>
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
    ex.innerHTML = (j === x.a ? '<span class="yes">সঠিক!</span> ' : '<span class="no">হয়নি।</span> ') + x.e;
    const right = [...got.values()].filter(Boolean).length;
    box.querySelector('.qscore').textContent = 'প্রথম চেষ্টায় সঠিক: ' + bn(right) + ' / ' + bn(qs.length) + (got.size === qs.length ? (right === qs.length ? ' — দারুণ! পুরো নম্বর।' : ' — ভুলগুলোর ব্যাখ্যা পড়ে নিন।') : '');
  });
}

/* ---------- sidebar ---------- */
function toc() {
  const q = $('q').value.trim().toLowerCase();
  let h = '';
  PARTS.forEach((p, pi) => {
    const list = CH.filter(c => c.p === pi && (!lvFilter || c.lv === lvFilter) && (!q || (c.t + ' ' + (c.en || '') + ' ' + c.id).toLowerCase().includes(q)));
    if (!list.length) return;
    h += '<h5>' + bn(pi) + '. ' + p + '</h5>' + list.map(c => '<a href="#' + c.id + '" data-id="' + c.id + '" class="' + (done.has(c.id) ? 'dn' : '') + '"><span class="ck">' + (done.has(c.id) ? '✓' : '') + '</span><span>' + c.t + '</span><span class="lb">' + LV[c.lv] + '</span></a>').join('');
  });
  $('toc').innerHTML = h || '<p style="padding:8px">কিছু পাওয়া যায়নি।</p>';
  markCur();
  const n = CH.filter(c => done.has(c.id)).length;
  $('spTxt').textContent = 'অগ্রগতি: ' + bn(n) + ' / ' + bn(CH.length) + ' অধ্যায়';
  $('spBar').style.width = (100 * n / CH.length) + '%';
}
function markCur() {
  const id = location.hash.slice(1);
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
    return '<a href="#' + list[0].id + '"><em>অংশ ' + bn(pi) + ' · ' + bn(list.length) + ' অধ্যায়</em><b>' + p + '</b><span>' + list.slice(0, 4).map(c => c.t).join(' · ') + (list.length > 4 ? ' …' : '') + '</span><div class="pb"><i style="width:' + (100 * d / list.length) + '%"></i></div></a>';
  }).join('');
  const next = CH.find(c => !done.has(c.id)) || CH[0];
  view.innerHTML =
  '<section class="hero"><div class="in"><div>' +
   '<p style="margin:0 0 6px;font-weight:700;color:#ffd9cc">বাংলায় সম্পূর্ণ রাস্ট কোর্স · শুরু থেকে অ্যাডভান্সড</p>' +
   '<h1>রাস্ট শিখি: গল্প, অ্যানিমেশন আর হাতে-কলমে</h1>' +
   '<p>রাস্ট (Rust) একটি দ্রুতগতির, নিরাপদ প্রোগ্রামিং ভাষা। এই কোর্সে প্রতিটি বিষয় তিন ধাপে শেখানো হয়েছে: প্রথমে এমন সহজ গল্প যা একটি শিশুও বুঝবে, তারপর বিস্তারিত ব্যাখ্যা, আর শেষে গভীরে গিয়ে ভেতরের রহস্য। ডানদিকের অ্যানিমেশন চালিয়ে দেখুন রাস্টের সবচেয়ে বিখ্যাত ধারণা কীভাবে কাজ করে।</p>' +
   '<a class="go" href="#' + next.id + '">' + (done.size ? 'যেখানে ছিলাম সেখান থেকে শুরু →' : 'প্রথম অধ্যায় শুরু করুন →') + '</a><a class="go alt" href="#install">ইনস্টলেশন</a>' +
   '<div class="stats"><div><b>' + bn(CH.length) + '</b><span>অধ্যায়</span></div><div><b>' + bn(CH.reduce((n, c) => n + (c.quiz ? c.quiz.length : 0), 0)) + '</b><span>কুইজ প্রশ্ন</span></div><div><b>' + bn(CH.reduce((n, c) => n + (c.b || []).filter(b => b.scene).length, 0)) + '</b><span>অ্যানিমেশন</span></div><div><b>' + bn(done.size) + '</b><span>আপনি শেষ করেছেন</span></div></div>' +
  '</div><div class="heroCard"><div class="scn" data-s="h"></div></div></div></section>' +
  '<section class="wrap"><h2 style="font-size:clamp(26px,3.4vw,36px)">কীভাবে শিখবেন</h2>' +
   '<div class="how3"><div><b>১. সহজ গল্প</b>প্রতিটি অধ্যায় শুরু হয় রোবট বন্ধু "রাস্টি"-র ছোট গল্প দিয়ে — খেলনা, টিফিন বক্স, লাইব্রেরির বই দিয়ে ধারণাটা বোঝানো।</div><div><b>২. বিস্তারিত ও অ্যানিমেশন</b>তারপর আসল ব্যাখ্যা, ধাপে ধাপে চলা অ্যানিমেশন (কোডের কোন লাইন চলছে আর মেমরিতে কী হচ্ছে), আর আসল আউটপুটসহ কোড।</div><div><b>৩. গভীরে যাই</b>কালো বাক্সগুলো অ্যাডভান্সড পাঠকের জন্য: ভেতরে কম্পাইলার কী করে, মেমরি লেআউট, পারফরম্যান্স। প্রথমবার পড়ার সময় বাদ দিলেও চলবে।</div></div>' +
   '<p style="margin-top:16px">প্রতি অধ্যায়ের শেষে আছে অনুশীলন ("নিজে করুন") আর কুইজ। শেষ করলে "শেষ করেছি" টিক দিন — বাঁদিকের তালিকায় সবুজ চিহ্ন আর অগ্রগতি দেখাবে (এই ব্রাউজারে সেভ থাকে)। কোডগুলো "Playground-এ চালান" চেপে ব্রাউজারেই চালাতে পারবেন।</p>' +
   '<h2 style="font-size:clamp(26px,3.4vw,36px);margin-top:28px">শেখার পথ</h2><div class="map">' + parts + '</div></section>';
  sceneList = []; tabN = 0;
  const el = view.querySelector('[data-s="h"]');
  mountScene(el, window.HERO_SCENE);
  $('mTitle').textContent = 'রাস্ট শিখি';
  document.title = 'রাস্ট শেখার গাইড';
}

/* ---------- chapter ---------- */
function chapter(c) {
  sceneList = []; tabN = 0;
  const i = CH.indexOf(c), prev = CH[i - 1], next = CH[i + 1];
  view.innerHTML = '<article class="ch">' +
    '<div class="crumb">অংশ ' + bn(c.p) + ': ' + PARTS[c.p] + ' · অধ্যায় ' + bn(i + 1) + ' / ' + bn(CH.length) + '</div>' +
    '<h1>' + c.t + '</h1>' +
    '<div class="meta"><span class="l' + c.lv + '">' + LV[c.lv] + '</span>' + (c.en ? '<span>' + esc(c.en) + '</span>' : '') + '<span>প্রায় ' + bn(c.min || 15) + ' মিনিট</span></div>' +
    (c.kid ? '<div class="kid"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><use href="#bot"/></svg><div><h4>রাস্টির সহজ গল্প</h4>' + c.kid + '</div></div>' : '') +
    (c.goals ? '<div class="goals"><b>এই অধ্যায়ে যা শিখবেন</b><ul>' + c.goals.map(g => '<li>' + g + '</li>').join('') + '</ul></div>' : '') +
    blocks(c.b) +
    (c.prac ? '<div class="prac"><b>নিজে করুন</b><div>' + c.prac.q + '</div>' + (c.prac.hint ? '<details><summary>ইঙ্গিত দেখুন</summary><p>' + c.prac.hint + '</p></details>' : '') +
      (c.prac.sol ? '<details><summary>একটি সমাধান দেখুন</summary><div class="cb" data-f="' + esc(c.prac.sol) + '" data-t="সমাধান"></div></details>' : '') + '</div>' : '') +
    quiz(c.quiz) +
    '<div class="fin"><label><input type="checkbox" id="dn"' + (done.has(c.id) ? ' checked' : '') + '> এই অধ্যায় শেষ করেছি</label><span style="display:flex;gap:8px;flex-wrap:wrap">' +
    (prev ? '<a href="#' + prev.id + '">← ' + prev.t + '</a>' : '<a href="#home">← শুরুর পাতা</a>') +
    (next ? '<a class="nx" href="#' + next.id + '">' + next.t + ' →</a>' : '<a class="nx" href="#home">শুরুর পাতা →</a>') + '</span></div></article>';
  hydrate(view);
  quizWire(view, c.quiz);
  $('dn').onchange = e => { e.target.checked ? done.add(c.id) : done.delete(c.id); save(); toc(); };
  $('mTitle').textContent = c.t;
  document.title = c.t + ' · রাস্ট শেখার গাইড';
}

function route() {
  const id = location.hash.slice(1);
  const c = CH.find(x => x.id === id);
  if (c) chapter(c); else home();
  markCur();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
addEventListener('claude:export', e => e.detail.setRows && e.detail.setRows('#toc', CH.map(c => ({ 'অংশ': PARTS[c.p], 'অধ্যায়': c.t, 'স্তর': LV[c.lv], 'শেষ': done.has(c.id) ? 'হ্যাঁ' : 'না' }))));
toc();
route();
}
