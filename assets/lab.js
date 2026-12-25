/* Web lab (web.html): lessons, exercises that check themselves in a real page, "what does it print?" drills, playground, slide examples. */
(() => {
'use strict';
const { $, $$, store, esc, inline, plural, highlight, rich, codeHtml, BLOCKS, NAMES } = W;
const LESSONS = (window.WEB_LESSONS || []).slice().sort((a, b) => a.id < b.id ? -1 : 1), EXS = (window.WEB_EX || []).slice(), DRILLS = window.WEB_DRILLS || [], TRY = window.WEB_TRY || {};
const DOCS = Object.fromEntries((window.WEB_DOCNAMES || []).map(d => [d[0], d]));
const lesIx = Object.fromEntries(LESSONS.map((l, i) => [l.id, i]));
EXS.forEach((e, i) => { e._i = i; }); EXS.sort((a, b) => (lesIx[a.lesson] ?? 99) - (lesIx[b.lesson] ?? 99) || a.lvl - b.lvl || a._i - b._i);
const app = $('#app'), LEVEL = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
const dots = n => `<span class="lvl" title="${LEVEL[n]}">${'●'.repeat(n)}${'○'.repeat(3 - n)}</span>`;

/* ---------- editor with tabs + live page ---------- */
function Lab(root, o) {
  const init = () => Object.assign({}, o.code), keys = Object.keys(o.code), files = Object.assign({}, o.files);
  let code = Object.assign(init(), store.get('code.' + o.key, {})), tab = keys.includes(o.tab) ? o.tab : keys.includes('js') && !o.preferHtml ? 'js' : keys[keys.length - 1], timer = 0;
  root.innerHTML = `<div class="sim web">
    <div class="sim-left"><div class="sim-bar">${keys.map(k => `<button type="button" class="ftab" data-f="${k}">${NAMES[k]}${(o.lock || []).includes(k) ? ' (given)' : ''}</button>`).join('')}<span class="spacer"></span><button class="btn small" type="button" data-a="run">Run</button></div>
      <div class="editor"><div class="gutter" aria-hidden="true"></div><div class="ed-main"><pre class="ed-hl" aria-hidden="true"></pre><textarea class="ed-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Code"></textarea></div></div>
      <p class="ed-hint">Ctrl or ⌘ + Enter runs. HTML and CSS changes show as you type; JavaScript starts again when you press Run. Esc, then Tab, leaves the editor.</p></div>
    <div class="sim-right">
      <div class="panel"><h4>Page <small class="vw"></small><span class="spacer"></span>${[['Phone', 375], ['Tablet', 700], ['Full', 0]].map(w => `<button class="linkish wbtn" type="button" data-w="${w[1]}">${w[0]}</button>`).join('')}</h4><div class="stage-wrap"><div class="stage"></div></div></div>
      <div class="panel"><h4>Console <button class="linkish" type="button" data-a="clear">clear</button></h4><pre class="out" aria-live="polite"><span class="o-dim">console.log and errors appear here.</span></pre></div>
      <div class="panel store" hidden><h4>Storage <button class="linkish" type="button" data-a="wipe">empty it</button></h4><pre class="kv"></pre></div>
      ${Object.keys(files).length ? `<div class="panel"><h4>Files on the server</h4>${Object.entries(files).map(([n, t]) => `<details><summary>${esc(n)}</summary><pre class="kv">${esc(t)}</pre></details>`).join('')}</div>` : ''}
    </div></div>`;
  const ta = $('.ed-ta', root), hl = $('.ed-hl', root), gut = $('.gutter', root), out = $('.out', root), stage = $('.stage', root);
  const scroll = () => { hl.style.transform = `translate(${-ta.scrollLeft}px, ${-ta.scrollTop}px)`; gut.scrollTop = ta.scrollTop; };
  const draw = () => { hl.innerHTML = highlight(ta.value, tab) + '\n'; const n = ta.value.split('\n').length; if (gut.childElementCount !== n) gut.innerHTML = Array.from({ length: n }, (_, i) => `<span class="ln">${i + 1}</span>`).join(''); scroll(); };
  const pick = k => { tab = k; ta.value = code[k] || ''; ta.readOnly = (o.lock || []).includes(k); $$('.ftab', root).forEach(b => { b.classList.toggle('on', b.dataset.f === k); b.setAttribute('aria-pressed', b.dataset.f === k); }); ta.scrollTop = 0; draw(); };
  const line = (t, c) => { if ($('.o-dim', out)) out.textContent = ''; out.insertAdjacentHTML('beforeend', `<span${c ? ` class="${c}"` : ''}>${esc(t)}\n</span>`); out.scrollTop = out.scrollHeight; };
  const drawStore = st => { const rows = ['localStorage', 'sessionStorage'].flatMap(k => Object.entries(st[k] || {}).map(([a, b]) => `${k}["${a}"] = "${b}"`)); $('.store', root).hidden = !rows.length; $('.store .kv', root).textContent = rows.join('\n'); };
  const render = js => { out.innerHTML = '<span class="o-dim">console.log and errors appear here.</span>'; WebRun.show(stage, Object.assign({}, code, { files, js: js ? code.js : '', base: o.base }), { onLog: t => line(t), onErr: t => line(t, 'o-err'), onNet: t => line('→ ' + t, 'o-dim2'), onStore: drawStore }); if (!js && (code.js || '').trim()) out.innerHTML = '<span class="o-dim">Press Run to start the JavaScript.</span>'; };
  const run = () => { render(true); if (matchMedia('(max-width: 900px)').matches) stage.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const width = w => { stage.style.width = w ? w + 'px' : '100%'; $$('.wbtn', root).forEach(b => b.classList.toggle('on', +b.dataset.w === w)); $('.vw', root).textContent = `${Math.round(stage.getBoundingClientRect().width)} px wide`; };
  const save = () => { code[tab] = ta.value; store.set('code.' + o.key, code); };
  const edit = (s, e, t) => { ta.setSelectionRange(s, e); if (!document.execCommand('insertText', false, t)) { ta.setRangeText(t, s, e, 'end'); ta.dispatchEvent(new Event('input')); } };
  let escaped = false;
  ta.oninput = () => { save(); draw(); if (tab !== 'js' && !(code.js || '').trim()) { clearTimeout(timer); timer = setTimeout(() => render(false), 350); } };
  ta.onscroll = scroll;
  ta.onkeydown = e => {
    if (ta.readOnly && e.key !== 'Enter') return; const s = ta.selectionStart, en = ta.selectionEnd, v = ta.value, ls = v.lastIndexOf('\n', s - 1) + 1;
    if (e.key === 'Escape') { escaped = true; return; }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); return run(); }
    if (e.key === 'Tab' && !escaped) { e.preventDefault(); if (s !== en || e.shiftKey) { const le = (v.indexOf('\n', en) + 1 || v.length + 1) - 1, t = v.slice(ls, le).split('\n').map(x => e.shiftKey ? x.replace(/^ {1,2}/, '') : x ? '  ' + x : x).join('\n'); edit(ls, le, t); ta.setSelectionRange(ls, ls + t.length); } else edit(s, en, '  '); }
    else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const b = v.slice(ls, s), ind = /^\s*/.exec(b)[0], op = /[{([]\s*$/.test(b); if (op && /^[})\]]/.test(v.slice(en))) { edit(s, en, `\n${ind}  \n${ind}`); const p = s + ind.length + 3; ta.setSelectionRange(p, p); } else edit(s, en, '\n' + ind + (op ? '  ' : '')); }
    if (e.key !== 'Tab') escaped = false;
  };
  root.onclick = e => {
    const f = e.target.closest('.ftab'), w = e.target.closest('.wbtn'), a = e.target.closest('[data-a]'); if (f) return pick(f.dataset.f); if (w) return width(+w.dataset.w); if (!a) return;
    if (a.dataset.a === 'run') run(); else if (a.dataset.a === 'clear') out.textContent = ''; else if (a.dataset.a === 'wipe') { stage._st.localStorage = {}; stage._st.sessionStorage = {}; drawStore(stage._st); run(); }
  };
  pick(tab); width(0); render(!!o.auto);
  return { get code() { return Object.assign({}, code); }, set code(c) { Object.assign(code, c); store.set('code.' + o.key, code); pick(tab); render(true); }, reset() { store.del('code.' + o.key); code = init(); pick(tab); render(false); } };
}

function resultsHtml(res) {
  return `<div class="tests">${res.map(r => r.ok ? `<div class="t-row"><b>✓</b><span>${inline(r.name)}</span></div>` : `<div class="t-row bad"><b>✗</b><span>${inline(r.name)}</span><em>${esc(r.msg)}</em>${r.errs && r.errs.length ? `<em>Error in your code: ${esc(r.errs[0])}</em>` : ''}</div>`).join('')}</div>`;
}

/* ---------- routes ---------- */
function route() {
  const p = location.hash.replace(/^#\/?/, '').split('/'); window.scrollTo(0, 0); BLOCKS.length = 0; document.title = 'Web Lab';
  ({ lesson, ex: exercise, play, drill, exercises, slide }[p[0]] || hub)(p[1], p[2]);
}
const doneOf = l => { const d = store.get('done', {}), e = EXS.filter(x => x.lesson === l); return [e.filter(x => d[x.id]).length, e.length]; };
const exRow = (e, d) => `<a class="exrow${d[e.id] ? ' done' : ''}" href="#/ex/${e.id}">${dots(e.lvl)}<b>${esc(e.title)}${e.src ? `<br><small class="muted">${esc(e.src)}</small>` : ''}</b>${d[e.id] ? '<i aria-label="solved">✓</i>' : ''}</a>`;

function hub() {
  const read = store.get('read', {}), d = store.get('done', {}), ds = store.get('drills', {}), parts = [];
  LESSONS.forEach(l => { let p = parts.find(x => x[0] === l.part); if (!p) parts.push(p = [l.part, []]); p[1].push(l); });
  const next = LESSONS.find(l => { const [a, b] = doneOf(l.id); return !read[l.id] || a < Math.min(2, b); }) || LESSONS[0];
  app.innerHTML = `<section class="page"><header class="page-head"><h1>Web lab</h1><p>Build pages and see them change as you type: ${LESSONS.length} lessons from the first tag to fetch and canvas. Every exercise is checked in a real page.</p>
    <div class="hero-row" style="margin-top:16px">${next ? `<a class="btn big" href="#/lesson/${next.id}">${Object.keys(read).length ? 'Continue' : 'Start'}: ${esc(next.title)}</a>` : ''}<a class="btn ghost big" href="#/play">Playground</a><a class="btn ghost big" href="#/drill">What does it print?</a><a class="btn ghost big" href="#/exercises">All exercises</a></div></header>
    <div class="stats"><div class="stat"><b>${LESSONS.filter(l => read[l.id]).length}<small> / ${LESSONS.length}</small></b><span>lessons read</span></div><div class="stat"><b>${EXS.filter(e => d[e.id]).length}<small> / ${EXS.length}</small></b><span>exercises solved</span></div><div class="stat"><b>${Object.values(ds).filter(v => v === 1).length}<small> / ${DRILLS.length}</small></b><span>drills right</span></div><a class="stat link" href="mcq.html"><b>${Object.keys(store.get('mocks', {})).length}</b><span>multiple-choice exams taken</span></a></div>
    ${parts.map(([p, ls]) => `<h2 class="sec">${esc(p)}</h2><ol class="lessons">${ls.map(l => { const [a, b] = doneOf(l.id); return `<li><a href="#/lesson/${l.id}" class="${read[l.id] && b && a === b ? 'done' : ''}"><span class="lec-n">${lesIx[l.id] + 1}</span><span><b>${esc(l.title)}</b><small>${esc(l.blurb)}</small><span class="prog">${read[l.id] ? 'read · ' : ''}${a} / ${b} exercises</span></span></a></li>`; }).join('')}</ol>`).join('')}
    <p class="muted foot">Your code and progress stay in this browser.</p></section>`;
}
function lesson(id) {
  const i = lesIx[id], l = LESSONS[i]; if (!l) return hub(); document.title = `${l.title} · Web Lab`;
  const d = store.get('done', {}), mine = EXS.filter(e => e.lesson === id), dr = DRILLS.filter(x => x.lesson === id).length;
  app.innerHTML = `<section class="page narrow lesson"><a class="back" href="#/">← Web lab</a><header class="page-head"><p class="eyebrow">${esc(l.part)} · lesson ${i + 1} of ${LESSONS.length}</p><h1>${esc(l.title)}</h1><p>${inline(l.blurb)}</p></header>
    <div class="rich">${rich(l.body)}</div>
    ${(l.docs || []).length ? `<p class="muted ref">In the course: ${l.docs.map(x => `<a href="index.html#/doc/${x[0]}/${x[1]}">${esc((DOCS[x[0]] || [0, x[0]])[1])}, slide ${x[1]}</a>`).join(' · ')}</p>` : ''}
    ${mine.length ? `<h2 class="sec">Now practise</h2><div class="exlist">${mine.map(e => exRow(e, d)).join('')}</div>` : ''}${dr ? `<p style="margin-top:16px"><a class="btn ghost" href="#/drill/${id}">What does it print? · ${plural(dr, 'drill')}</a></p>` : ''}
    <nav class="pager">${LESSONS[i - 1] ? `<a class="btn ghost" href="#/lesson/${LESSONS[i - 1].id}">← ${esc(LESSONS[i - 1].title)}</a>` : '<span></span>'}${LESSONS[i + 1] ? `<a class="btn" href="#/lesson/${LESSONS[i + 1].id}">${esc(LESSONS[i + 1].title)} →</a>` : ''}</nav></section>`;
  const read = store.get('read', {}); read[id] = 1; store.set('read', read);
}
function exercises() {
  let lvl = store.get('f.lvl', 0), todo = store.get('f.todo', false), src = store.get('f.src', false);
  app.innerHTML = `<section class="page"><a class="back" href="#/">← Web lab</a><header class="page-head"><h1>All exercises</h1><p>The tasks from the labs, plus new ones for each lesson.</p></header><div class="chips-row" id="fl">${[0, 1, 2, 3].map(n => `<button type="button" data-l="${n}">${n ? LEVEL[n] : 'All levels'}</button>`).join('')}<button type="button" data-t="todo">Not solved yet</button><button type="button" data-t="src">From labs and past exams</button></div><div id="el"></div></section>`;
  const draw = () => { const d = store.get('done', {}), ok = e => (!lvl || e.lvl === lvl) && (!todo || !d[e.id]) && (!src || e.src);
    $$('#fl button').forEach(b => { const on = b.dataset.l != null ? +b.dataset.l === lvl : b.dataset.t === 'todo' ? todo : src; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#el').innerHTML = LESSONS.map(l => { const es = EXS.filter(e => e.lesson === l.id && ok(e)); return es.length ? `<h3 class="topic">${esc(l.title)}</h3><div class="exlist">${es.map(e => exRow(e, d)).join('')}</div>` : ''; }).join('') || '<div class="empty"><h2>Nothing left here</h2><p>No exercises match these filters.</p></div>'; };
  $('#fl').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.l != null) store.set('f.lvl', lvl = +b.dataset.l); else if (b.dataset.t === 'todo') store.set('f.todo', todo = !todo); else store.set('f.src', src = !src); draw(); }; draw();
}
function play() {
  app.innerHTML = '<section class="page wide"><a class="back" href="#/">← Web lab</a><header class="page-head"><h1>Playground</h1><p>Write anything: HTML, CSS and JavaScript side by side. Nothing leaves this browser.</p></header><div id="lab"></div></section>';
  Lab($('#lab'), { key: 'play', tab: 'html', auto: true, files: store.get('files.play', {}), code: { html: '<h1>Hello</h1>\n<button id="b">Click me</button>\n<p>Clicks: <span id="n">0</span></p>', css: 'body { font-family: sans-serif; }\nbutton { padding: 8px 14px; }', js: 'let n = 0;\ndocument.querySelector("#b").addEventListener("click", () => {\n  n++;\n  document.querySelector("#n").textContent = n;\n  console.log("clicked", n);\n});' } });
}
function slide(doc, n) {
  const t = TRY[doc] && TRY[doc][n]; if (!t) return hub(); const name = (DOCS[doc] || [0, doc])[1];
  app.innerHTML = `<section class="page wide"><a class="back" href="index.html#/doc/${doc}/${n}">← ${esc(name)}, slide ${n}</a><header class="page-head"><h1>Try it: ${esc(name)}, slide ${n}</h1><p>The example from the slide, running. Change it and press Run. Pictures come from the course site, so they need a connection.</p></header><div id="lab"></div></section>`;
  Lab($('#lab'), { key: `s.${doc}.${n}`, auto: true, code: { html: t }, base: `https://cs.unibuc.ro/~cechirita/twe/${doc}/` });
}
function exercise(id) {
  const i = EXS.findIndex(e => e.id === id), x = EXS[i]; if (!x) return hub(); document.title = `${x.title} · Web Lab`; let hint = 0; const l = LESSONS[lesIx[x.lesson]];
  app.innerHTML = `<section class="page wide"><a class="back" href="#/lesson/${x.lesson}">← ${esc(l ? l.title : 'Web lab')}</a><header class="page-head"><p class="eyebrow">${LEVEL[x.lvl]}${x.src ? ` · ${esc(x.src)}` : ''}<span id="sv">${store.get('done', {})[id] ? ' · <b class="good">solved</b>' : ''}</span></p><h1>${esc(x.title)}</h1></header>
    <div class="ex-task rich">${rich(x.task, { run: false })}</div><div id="lab"></div>
    <div class="ex-actions"><button class="btn" id="check" type="button">Check · ${plural(x.tests.length, 'test')}</button><button class="btn ghost" id="hint" type="button">Hint 1 of ${x.hints.length}</button><button class="btn ghost" id="sol" type="button">Show the solution</button><button class="btn ghost" id="reset" type="button">Start over</button><span class="spacer"></span>${EXS[i - 1] ? `<a class="btn ghost" href="#/ex/${EXS[i - 1].id}" aria-label="Previous exercise">←</a>` : ''}${EXS[i + 1] ? `<a class="btn ghost" href="#/ex/${EXS[i + 1].id}">Next →</a>` : ''}</div><div id="hints"></div><div id="result" aria-live="polite"></div><div id="solution"></div></section>`;
  const lab = Lab($('#lab'), { key: 'ex.' + id, code: x.starter, files: x.files, lock: x.lock, tab: x.tab });
  const solution = () => { $('#solution').innerHTML = `<h2 class="sec">Solution</h2><div class="code-block">${codeHtml(x.solution)}<div class="cb-act"><button class="btn ghost small" id="load" type="button">Load it into the editor</button></div></div><div class="rich">${rich(x.explain)}</div>`; $('#load').onclick = () => { if (confirm('Replace your code with the solution?')) lab.code = x.solution; }; };
  $('#check').onclick = async e => {
    e.target.disabled = true; $('#result').innerHTML = '<div class="callout">Checking your page…</div>';
    const r = await WebRun.test(Object.assign(lab.code, { files: x.files }), x.tests), n = r.filter(t => t.ok).length, ok = n === x.tests.length; if (!$('#result')) return;
    if (ok) { const d = store.get('done', {}); d[id] = 1; store.set('done', d); $('#sv').innerHTML = ' · <b class="good">solved</b>'; }
    $('#result').innerHTML = `<div class="callout ${ok ? 'good' : 'bad'}"><div><strong>${ok ? 'All checks pass.' : `${n} of ${x.tests.length} checks pass.`}</strong>${ok ? ' Compare with the solution below.' : ''}</div>${ok && EXS[i + 1] ? `<a class="btn" href="#/ex/${EXS[i + 1].id}">Next exercise →</a>` : ''}</div>${resultsHtml(r)}`;
    if (ok) solution(); e.target.disabled = false;
  };
  $('#hint').onclick = e => { $('#hints').insertAdjacentHTML('beforeend', `<div class="callout"><div><strong>Hint ${hint + 1}.</strong> ${inline(x.hints[hint])}</div></div>`); if (++hint >= x.hints.length) e.target.remove(); else e.target.textContent = `Hint ${hint + 1} of ${x.hints.length}`; };
  $('#sol').onclick = solution; $('#reset').onclick = () => { if (confirm('Throw away your code and start again?')) lab.reset(); };
}
function drill(only) {
  const st = () => store.get('drills', {}); let x = null; if (only && !LESSONS[lesIx[only]]) only = ''; const pool = DRILLS.filter(d => !only || d.lesson === only);
  app.innerHTML = `<section class="page narrow"><a class="back" href="${only ? '#/lesson/' + only : '#/'}">← ${only ? esc(LESSONS[lesIx[only]].title) : 'Web lab'}</a><header class="page-head"><h1>What does it print?</h1><p>Run the code in your head and type what appears in the console, one line per <code>console.log</code>. If it stops with an error, write the error's name on the last line, for example <code>TypeError</code>.</p></header><p class="muted" id="dc"></p><div id="d"></div></section>`;
  const next = () => {
    const s = st(), un = pool.filter(d => s[d.id] == null && d !== x), wrong = pool.filter(d => s[d.id] === 0 && d !== x), from = un.length ? un : wrong.length ? wrong : pool.filter(d => d !== x);
    x = un.length ? from[0] : from[Math.floor(Math.random() * from.length)] || pool[0]; $('#dc').textContent = `${pool.filter(d => s[d.id] === 1).length} of ${pool.length} right${wrong.length ? ` · ${wrong.length} to repeat` : ''}`;
    if (!x) { $('#d').innerHTML = '<div class="empty"><h2>No drills here</h2></div>'; return; }
    $('#d').innerHTML = `<article class="tq drill"><div class="tq-h"><b>${esc((LESSONS[lesIx[x.lesson]] || {}).title || '')}</b><span>${dots(x.lvl)}</span></div><div class="code-block">${codeHtml(x.html ? { html: x.html, js: x.js } : { js: x.js })}</div><label class="sr" for="da">Output</label><textarea class="dans" id="da" spellcheck="false" autocapitalize="off" placeholder="The console output"></textarea><div class="ex-actions"><button class="btn" id="dok" type="button">Check</button><button class="btn ghost" id="dskip" type="button">Skip</button></div><div id="dr" class="tq-r" aria-live="polite"></div></article>`;
    $('#dok').onclick = check; $('#dskip').onclick = next; $('#da').onkeydown = e => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') check(); };
  };
  const norm = t => t.replace(/[ \t]+$/gm, '').replace(/^\n+|\n+$/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
  const check = () => { const ok = norm($('#da').value) === norm(x.out), s = st(); s[x.id] = ok ? 1 : 0; store.set('drills', s);
    $('#dr').innerHTML = `<p class="${ok ? 'good' : 'bad'}"><b>${ok ? 'Right.' : 'Not quite. It prints:'}</b></p>${ok ? '' : `<pre class="block-out" style="border:0;border-radius:8px">${esc(x.out)}</pre>`}<div class="rich" style="margin-top:10px">${rich(x.why)}</div><div class="ex-actions"><button class="btn" id="dn" type="button">Next</button><button class="btn ghost" id="dt" type="button">Try it in the playground</button></div>`;
    $('#dok').remove(); $('#dskip').remove(); $('#dn').onclick = next; $('#dn').focus(); $('#dt').onclick = () => { W.toPlay(x); location.hash = '#/play'; }; };
  next();
}
W.theme(); window.addEventListener('hashchange', route); route();
})();
