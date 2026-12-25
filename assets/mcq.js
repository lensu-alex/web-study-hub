/* Multiple-choice exams (mcq.html). Questions: data/mcq-*.js; the fixed papers: data/mocks.js (tools/mocks.js deals them). */
(() => {
'use strict';
const { $, $$, store, esc, inline, plural, rich, codeHtml } = W, app = $('#app');
const Q = window.WEB_MCQ || [], MOCKS = window.WEB_MOCKS || [], T = window.WEB_TOPICS || [], byId = Object.fromEntries(Q.map(q => [q.id, q])), topic = Object.fromEntries(T.map(t => [t.id, t]));
const PTS = 2, MIN = 60; let stop = null;
// the same order of options every time a paper is opened, different between papers
const rng = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const order = (q, seed) => q.fixed ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i), rng(seed + q.id));
const right = (q, a) => !!a && a.length === q.a.length && q.a.every(i => a.includes(i));
const letters = 'ABCDEF';
const known = () => store.get('mcq', {}), note = (q, ok) => { const k = known(); k[q.id] = ok ? 1 : 0; store.set('mcq', k); };
const opt = t => /\n/.test(t) ? `<pre>${esc(t)}</pre>` : inline(t);
function card(q, n, ans, seed, { reveal = false, name = 'q' } = {}) {
  const multi = q.a.length > 1, ok = right(q, ans);
  return `<article class="mq${reveal ? ok ? ' right' : ' wrong' : ''}" id="q${n}" data-id="${esc(q.id)}"><div class="mq-h"><span class="q-num">${n}</span><b>${esc((topic[q.ch] || {}).t || '')}</b>${multi ? '<em>Choose all that apply</em>' : ''}${reveal ? `<strong>${ok ? 'Right' : ans && ans.length ? 'Wrong' : 'Not answered'}</strong>` : ''}</div>
    <div class="rich mq-q">${rich(q.q, { run: false })}</div>
    <div class="mq-o" role="group">${order(q, seed).map((i, k) => `<label class="${reveal ? q.a.includes(i) ? 'yes' : ans && ans.includes(i) ? 'no' : '' : ''}"><input type="${multi ? 'checkbox' : 'radio'}" name="${name}${n}" value="${i}"${ans && ans.includes(i) ? ' checked' : ''}${reveal ? ' disabled' : ''}><b>${letters[k]}</b><span>${opt(q.o[i])}</span></label>`).join('')}</div>
    ${reveal ? why(q) : ''}</article>`;
}
const why = q => `<div class="mq-why rich">${rich(q.e, { run: false })}${q.run ? '<button class="btn ghost small" type="button" data-try>Try the code ↗</button> ' : ''}${q.doc ? `<a href="index.html#/doc/${q.doc}/${q.p}">Lecture ${q.doc.slice(1)}, slide ${q.p} →</a>` : ''}${q.like ? ` <span class="muted">Built from: ${esc(q.like)}</span>` : ''}</div>`;
app.addEventListener('click', e => { const b = e.target.closest('[data-try]'); if (!b) return; W.toPlay(byId[b.closest('.mq').dataset.id].run); window.open('web.html#/play', '_blank', 'noopener'); });
const answers = root => { const a = {}; $$('.mq', root).forEach(m => { const v = $$('input:checked', m).map(i => +i.value); if (v.length) a[m.dataset.id] = v; }); return a; };

function home() {
  const done = store.get('mocks', {}), run = store.get('mrun', {}), k = known(), miss = Q.filter(q => k[q.id] === 0).length;
  app.innerHTML = `<section class="page"><header class="page-head"><h1>Multiple-choice exam</h1><p>This year's exam will be multiple choice. No such paper exists for this course yet, so these are our best prediction: the topics and proportions come from the lecturer's real 2023 to 2025 papers, turned into questions about the same HTML, CSS and JavaScript.</p>
    <p class="hint" style="margin-top:8px">The number of questions, the time and whether several answers can be right have not been announced. We use ${MOCKS[0] ? MOCKS[0].q.length : 30} questions, ${MIN} minutes and 60 marks, because the exam is worth 60 of the final 100 and you need 30 to pass.</p>
    <div class="hero-row" style="margin-top:16px"><a class="btn big" href="#/exam/${(MOCKS.find(m => !done[m.id]) || MOCKS[0] || {}).id}">Take ${done[(MOCKS[0] || {}).id] ? 'the next' : 'the first'} exam</a><a class="btn ghost big" href="#/exam/r${Date.now() % 1e6}">Random exam</a>${miss ? `<a class="btn ghost big" href="#/practice/missed">Repeat my mistakes · ${miss}</a>` : ''}<a class="btn ghost big" href="exams.html">Past papers (coding)</a></div></header>
    <h2 class="sec">Practice exams <small>no question repeats between them</small></h2><div class="tlist">${MOCKS.map(m => `<a class="trow" href="#/exam/${m.id}"><span class="tkind">${m.q.length} q</span><span><b>${esc(m.title)}</b><small>${MIN} min · 60 marks</small></span>${done[m.id] != null ? `<em>best ${done[m.id]} / 60</em>` : `<em class="none">${run[m.id] ? 'started' : 'not taken'}</em>`}</a>`).join('')}</div>
    <h2 class="sec">Practise by topic <small>the answer and the reason after each question</small></h2><div class="exlist">${T.map(t => { const all = Q.filter(q => q.ch === t.id), g = all.filter(q => k[q.id] === 1).length; return `<a class="exrow${all.length && g === all.length ? ' done' : ''}" href="#/practice/${t.id}"><b>${esc(t.t)}<br><small class="muted">${esc(t.sub)}</small></b><span class="muted">${g} / ${all.length}</span></a>`; }).join('')}</div></section>`;
}
const deal = seed => { const r = rng(seed), out = []; T.forEach(t => out.push(...shuffle(Q.filter(q => q.ch === t.id), r).slice(0, t.n))); return out.map(q => q.id); };
function exam(id) {
  const m = MOCKS.find(x => x.id === id) || (/^r\d+$/.test(id || '') ? { id, title: 'Random exam', q: deal(id) } : null); if (!m) return home();
  const run = store.get('mrun', {}), qs = m.q.map(x => byId[x]).filter(Boolean); document.title = `${m.title} · Web Technologies`;
  if (!run[id]) {
    app.innerHTML = `<section class="page narrow"><a class="back" href="#/">← All exams</a><header class="page-head"><h1>${esc(m.title)}</h1><p>${qs.length} questions · ${MIN} minutes · 60 marks · 30 to pass</p></header><div class="ex-task rich"><ul><li>Each question is worth ${PTS} marks. Most have one right answer; where it says "Choose all that apply", you need exactly the right set.</li><li>No points are taken off for wrong answers, so answer everything.</li><li>Do it without the playground or notes. Explanations come at the end.</li></ul></div><button class="btn big" id="go" type="button">Start the clock</button></section>`;
    $('#go').onclick = () => { run[id] = { at: Date.now(), a: {} }; store.set('mrun', run); route(); }; return;
  }
  const st = run[id];
  app.innerHTML = `<section class="page narrow"><a class="back" href="#/">← All exams</a><header class="page-head"><h1>${esc(m.title)}</h1></header><div class="mbar"><span class="timer" id="tm" role="timer"></span><span class="muted" id="cnt"></span><span class="spacer"></span><button class="btn" type="button" data-fin>Finish</button></div>${qs.map((q, i) => card(q, i + 1, st.a[q.id], id)).join('')}<p style="margin-top:24px"><button class="btn big" type="button" data-fin>Finish and see the results</button></p></section>`;
  const count = () => { $('#cnt').textContent = `${Object.keys(st.a).length} of ${qs.length} answered`; }; count();
  $('.page').onchange = () => { st.a = answers(app); store.set('mrun', run); count(); };
  $$('[data-fin]').forEach(b => { b.onclick = () => { const n = qs.length - Object.keys(st.a).length; if (confirm(n ? `${plural(n, 'question')} without an answer. Finish anyway?` : 'Finish and see the results?')) finish(); }; });
  const tick = () => { const s = Math.round(MIN * 60 - (Date.now() - st.at) / 1000), a = Math.abs(s), e = $('#tm'); if (!e) return; e.textContent = (s < 0 ? 'over by ' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0'); e.classList.toggle('late', s < 300); };
  tick(); const iv = setInterval(tick, 1000); stop = () => clearInterval(iv);
  function finish() {
    stop(); stop = null; const good = qs.filter(q => right(q, st.a[q.id])).length, score = Math.round(good / qs.length * 60), used = Math.max(1, Math.round((Date.now() - st.at) / 60000));
    qs.forEach(q => note(q, right(q, st.a[q.id]))); if (!/^r/.test(id)) { const d = store.get('mocks', {}); if (d[id] == null || score > d[id]) d[id] = score; store.set('mocks', d); } delete run[id]; store.set('mrun', run);
    const per = T.map(t => { const a = qs.filter(q => q.ch === t.id); return [t, a.filter(q => right(q, st.a[q.id])).length, a.length]; }).filter(x => x[2]);
    app.innerHTML = `<section class="page narrow"><a class="back" href="#/">← All exams</a><header class="page-head"><h1>${score} of 60</h1><p>${good} of ${qs.length} right in ${plural(used, 'minute')}. ${score >= 30 ? 'That is a pass.' : 'You need 30 to pass.'}</p></header>
      <h2 class="sec">By topic</h2><div class="pertopic">${per.map(([t, a, b]) => `<a href="#/practice/${t.id}"><span>${esc(t.t)}</span><span class="meter"><span style="width:${a / b * 100}%"></span></span><b>${a} / ${b}</b></a>`).join('')}</div>
      <div class="chips-row" style="margin-top:28px"><button type="button" class="on" data-v="bad">Only my mistakes</button><button type="button" data-v="all">All questions</button></div><div id="rev"></div></section>`;
    const draw = all => { const l = qs.map((q, i) => [q, i + 1]).filter(x => all || !right(x[0], st.a[x[0].id])); $('#rev').innerHTML = l.map(([q, n]) => card(q, n, st.a[q.id], id, { reveal: true })).join('') || '<div class="empty"><h2>No mistakes</h2><p>Every answer was right.</p></div>'; };
    $('.chips-row').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('.chips-row button').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.v === 'all'); }; draw(false); window.scrollTo(0, 0);
  }
}
function practice(ch) {
  const miss = ch === 'missed', t = topic[ch]; if (!miss && !t) return home(); const k0 = known(), pool = miss ? Q.filter(q => k0[q.id] === 0) : Q.filter(q => q.ch === ch); let q = null, n = 0; const seen = new Set();
  app.innerHTML = `<section class="page narrow"><a class="back" href="#/">← Multiple-choice exam</a><header class="page-head"><h1>${miss ? 'My mistakes' : esc(t.t)}</h1><p>${miss ? 'Questions you got wrong. Answer one right and it leaves the list.' : esc(t.sub)}</p></header><p class="muted" id="pc"></p><div id="pq"></div></section>`;
  const next = () => {
    const k = known(), left = pool.filter(x => !seen.has(x.id)), fresh = left.filter(x => k[x.id] == null), bad = left.filter(x => k[x.id] === 0); $('#pc').textContent = miss ? `${pool.filter(x => k[x.id] === 0).length} left` : `${pool.filter(x => k[x.id] === 1).length} of ${pool.length} right`;
    q = fresh[0] || bad[0] || left[0]; if (!q) { $('#pq').innerHTML = `<div class="empty"><h2>${pool.length ? 'You went through all of them' : 'No mistakes to repeat'}</h2><p><a class="btn" href="#/">Back to the exams</a></p></div>`; return; }
    seen.add(q.id); n++; const seed = 'p' + n; $('#pq').innerHTML = card(q, n, null, seed) + '<div class="ex-actions"><button class="btn" id="ok" type="button">Check</button><button class="btn ghost" id="sk" type="button">Skip</button></div>'; $('#sk').onclick = next;
    $('#ok').onclick = () => { const a = answers(app)[q.id]; if (!a) return; note(q, right(q, a)); $('#pq').innerHTML = card(q, n, a, seed, { reveal: true }) + '<div class="ex-actions"><button class="btn" id="nx" type="button">Next question</button></div>'; $('#nx').onclick = next; $('#nx').focus(); };
  }; next();
}
function route() { if (stop) { stop(); stop = null; } const p = location.hash.replace(/^#\/?/, '').split('/'); window.scrollTo(0, 0); document.title = 'Multiple-choice exam · Web Technologies'; ({ exam, practice }[p[0]] || home)(p[1]); }
W.theme(); window.addEventListener('hashchange', route); route();
})();
