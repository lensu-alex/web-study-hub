#!/usr/bin/env node
// Validate content (format: tools/CONTENT-GUIDE.md) by running it in a real browser.
//   node tools/web-check.js                       everything in data/ and exams/bank/
//   node tools/web-check.js data/ex-1.js ...      only these files
// Needs Playwright: npm i playwright && npx playwright install chromium  (or NODE_PATH to an existing copy). BROWSER=webkit to use Safari's engine.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'); global.window = {};
require(path.join(R, 'data/slides.js')); require(path.join(R, 'data/topics.js'));
const docs = Object.fromEntries(window.WEB_DOCS.map(d => [d.id, d])), topics = new Set(window.WEB_TOPICS.map(t => t.id)), args = process.argv.slice(2), FULL = !args.length;
const files = (FULL ? fs.readdirSync(path.join(R, 'data')).filter(f => /^(notes|quiz|theory|gloss|cheats|lessons|ex|drills|mcq)-.*\.js$/.test(f)).map(f => path.join(R, 'data', f)).concat(fs.readdirSync(path.join(R, 'exams/bank')).filter(f => f.endsWith('.json') && f !== 'index.json').map(f => path.join(R, 'exams/bank', f))) : args.map(a => path.resolve(a)));
const problems = [], jobs = [], count = {}, ids = {}, bad = (w, m) => problems.push(`${w}: ${m}`);
const uniq = (k, id, w) => { if (!id) return bad(w, 'missing id'); if (ids[k + id]) bad(w, `duplicate id ${id}`); ids[k + id] = 1; };
const page = (w, d, p) => { if (!docs[d]) bad(w, `unknown doc ${d}`); else if (!(Number.isInteger(p) && p >= 1 && p <= docs[d].pages.length)) bad(w, `slide ${p} is not in ${d} (1..${docs[d].pages.length})`); };
const need = (w, x, ks) => ks.forEach(k => { if (x[k] == null || x[k] === '' || (Array.isArray(x[k]) && !x[k].length)) bad(w, `missing ${k}`); });
const text = (w, v) => { if (!Array.isArray(v) || v.some(l => typeof l !== 'string')) return bad(w, 'must be an array of strings'); v.forEach(l => { if (l.includes('\n')) bad(w, `a line contains a newline: ${JSON.stringify(l.slice(0, 50))}`); if (/ — /.test(l)) bad(w, 'uses " — "'); }); };
const lvl = (w, x) => { if (![1, 2, 3].includes(x.lvl)) bad(w, 'lvl must be 1, 2 or 3'); };
const parse = (() => { const s = fs.readFileSync(path.join(R, 'assets/common.js'), 'utf8'), a = s.indexOf('function parse('), z = s.indexOf('const BLOCKS'); return new Function(s.slice(a, z) + ';return parse;')(); })();
const code = (w, x, tests, minus) => jobs.push({ w, x, tests, minus });
const blocks = (w, body) => parse(body).forEach((b, i) => { if (!b.code || b.norun) return; const want = b.out.join('\n'); code(`${w} block ${i + 1}`, b.parts, [{ name: 'console', code: `await wait(${b.out.length && /setTimeout|setInterval|fetch|await/.test(b.parts.js || '') ? 700 : 30});` }], null); jobs[jobs.length - 1].want = b.out.length ? want : null; });
const tests = (w, l, n = 2) => { if (!Array.isArray(l) || l.length < n) return bad(w, `needs at least ${n} tests`); l.forEach((t, i) => { if (!t.name || !t.code) bad(`${w} test ${i + 1}`, 'needs name and code'); }); };
const K = {
  notes() { for (const d in window.WEB_NOTES || {}) { const t = (window.WEB_TITLES || {})[d] || {}; if (!docs[d]) { bad('notes', `unknown doc ${d}`); continue; } for (let p = 1; p <= docs[d].pages.length; p++) { const n = window.WEB_NOTES[d][p]; if (!n || !n.length) bad(`notes ${d}`, `slide ${p} has no note`); else text(`notes ${d} ${p}`, n); if (!t[p]) bad(`titles ${d}`, `slide ${p} has no title`); count.notes = (count.notes || 0) + 1; } } },
  quiz() { for (const d in window.WEB_QUIZ || {}) window.WEB_QUIZ[d].forEach((q, i) => { const w = `quiz ${d} #${i + 1}`; need(w, q, ['q', 'o', 'e', 'p']); page(w, d, q.p); if (new Set(q.o).size !== 4) bad(w, 'needs 4 different options'); count.quiz = (count.quiz || 0) + 1; }); },
  theory() { (window.WEB_THEORY || []).forEach((t, i) => { page(`theory #${i + 1}`, 'c' + t[2], t[3]); count.theory = (count.theory || 0) + 1; }); },
  gloss() { (window.WEB_GLOSS || []).forEach((g, i) => { if (g.length < 3 || !g[0] || !g[2]) bad(`gloss #${i + 1}`, 'needs [term, short, meaning, "n"]'); count.gloss = (count.gloss || 0) + 1; }); },
  cheats() { (window.WEB_CMDS || []).forEach((c, i) => { page(`cheat ${c[0]}`, c[2], c[3]); if (!c[1]) bad(`cheat #${i + 1}`, 'no description'); count.cheats = (count.cheats || 0) + 1; }); },
  lessons() { (window.WEB_LESSONS || []).forEach(l => { const w = `lesson ${l.id}`; uniq('l', l.id, w); need(w, l, ['part', 'title', 'blurb', 'body']); text(w, l.body || []); (l.docs || []).forEach(d => page(w, d[0], d[1])); blocks(w, l.body || []); count.lessons = (count.lessons || 0) + 1; }); },
  ex() { (window.WEB_EX || []).forEach(x => { const w = `ex ${x.id}`; uniq('e', x.id, w); need(w, x, ['title', 'lesson', 'task', 'starter', 'solution', 'hints', 'explain']); lvl(w, x); ['task', 'explain', 'hints'].forEach(k => text(`${w} ${k}`, x[k] || [])); tests(w, x.tests); if (Object.keys(x.starter || {}).join() !== Object.keys(x.solution || {}).join()) bad(w, 'starter and solution must have the same parts (html, css, js)'); (x.lock || []).forEach(k => { if (x.starter[k] !== x.solution[k]) bad(w, `locked ${k} differs in the solution`); }); blocks(w + ' explain', x.explain || []);
    if (x.tests) { code(w, { ...x.solution, files: x.files }, x.tests); code(w, { ...x.starter, files: x.files }, x.tests, true); } count.ex = (count.ex || 0) + 1; }); },
  drills() { (window.WEB_DRILLS || []).forEach(d => { const w = `drill ${d.id}`; uniq('d', d.id, w); need(w, d, ['lesson', 'js', 'out', 'why']); lvl(w, d); text(w, d.why || []); code(w, { html: d.html, js: d.js }, [{ name: 'console', code: `await wait(${/setTimeout|setInterval|fetch|await|then/.test(d.js) ? 700 : 30});` }]); jobs[jobs.length - 1].want = d.out; count.drills = (count.drills || 0) + 1; }); },
  mcq() { (window.WEB_MCQ || []).forEach(q => { const w = `mcq ${q.id}`; uniq('q', q.id, w); need(w, q, ['ch', 'q', 'o', 'a', 'e', 'doc', 'p']); lvl(w, q); if (!topics.has(q.ch)) bad(w, `unknown topic ${q.ch}`); page(w, q.doc, q.p); text(w, q.q || []); text(w + ' e', q.e || []);
    if (!Array.isArray(q.o) || q.o.length < 4 || q.o.length > 5 || new Set(q.o).size !== q.o.length) bad(w, 'needs 4 or 5 different options'); if (!Array.isArray(q.a) || q.a.some(i => !(i in q.o)) || new Set(q.a).size !== q.a.length || q.a.length >= q.o.length) bad(w, 'a must list the indexes of the right options (not all of them)');
    const L = (q.o || []).map(o => o.length), r = (q.a || []).length === 1 ? L[q.a[0]] : 0; if (r && r > 40 && r > 1.6 * Math.max(...L.filter((_, i) => i !== q.a[0]))) bad(w, 'the right option is much longer than the others, which gives it away');
    if (q.test && !q.run) bad(w, 'test without run'); if (q.run && !q.test) bad(w, 'run without test'); if (q.run) code(w, q.run, [{ name: 'answer', ...(typeof q.test === 'string' ? { code: q.test } : q.test) }]); count.mcq = (count.mcq || 0) + 1; }); },
};
(async () => {
  const kinds = new Set();
  for (const f of files) { if (f.endsWith('.json')) { const e = JSON.parse(fs.readFileSync(f)), w = e.id; need(w, e, ['id', 'title', 'kind', 'focus', 'minutes', 'total', 'subjects']); let sum = e.bonus || 0; (e.subjects || []).forEach(s => { let t = 0; s.parts.forEach(p => { const v = `${w} ${p.id}`; uniq('x' + w, p.id, v); need(v, p, ['points', 'q', 'answer', 'rubric', 'refs']); t += p.points; const rs = (p.rubric || []).reduce((a, r) => a + (parseFloat(r) || 0), 0); if (Math.abs(rs - p.points) > .01) bad(v, `rubric adds up to ${rs}, not ${p.points}`); (p.refs || []).forEach(r => { const m = /^(c\d+) p(\d+)$/.exec(r); if (!m) bad(v, `bad ref ${r}`); else page(v, m[1], +m[2]); }); if (p.img && !fs.existsSync(path.join(R, p.img))) bad(v, `no image ${p.img}`); if (p.run) { if (!p.tests) bad(v, 'run without tests'); else code(v, p.run, p.tests); } }); if (Math.abs(t - s.points) > .01) bad(`${w} subject ${s.n}`, `parts add up to ${t}, not ${s.points}`); sum += s.points; }); if (Math.abs(sum - e.total) > .01) bad(w, `subjects add up to ${sum}, not ${e.total}`); count.papers = (count.papers || 0) + 1; }
    else { try { require(f); } catch (e) { bad(path.basename(f), e.message); } kinds.add(path.basename(f).split('-')[0]); } }
  kinds.forEach(k => K[k] && K[k]());
  if (jobs.length) {
    let pw; try { pw = require('playwright'); } catch (e) { console.log('Playwright is missing, so no code was run. See the top of this file.'); process.exit(2); }
    const b = await pw[process.env.BROWSER || 'chromium'].launch(), url = 'file://' + path.join(R, 'tools/check.html'); let k = 0;
    await Promise.all(Array.from({ length: Math.min(6, jobs.length) }, async () => { const p = await b.newPage({ viewport: { width: 1000, height: 700 } }); await p.goto(url);
      while (k < jobs.length) { const j = jobs[k++]; let r; try { r = await p.evaluate(([x, t]) => WebRun.test(x, t), [j.x, j.tests]); } catch (e) { bad(j.w, e.message.split('\n')[0]); await p.goto(url); continue; }
        if (j.minus) { if (r.every(t => t.ok)) bad(j.w, 'the starter code already passes every test'); continue; }
        if (j.want !== undefined) { const t = r[0], err = (t.errs || []).map(e => e.replace(/^Uncaught (\(in promise\) )?/, '').split(':')[0]), got = (t.logs || []).concat(err).join('\n'); if (j.want === null ? err.length : got.trim() !== j.want.trim()) bad(j.w, `prints\n      ${JSON.stringify(got)}\n      want ${JSON.stringify(j.want)}${t.errs && t.errs[0] ? '\n      ' + t.errs[0] : ''}`); continue; }
        r.forEach((t, i) => { if (!t.ok) bad(`${j.w} test ${i + 1} (${t.name})`, t.msg + (t.errs && t.errs[0] ? ` [${t.errs[0]}]` : '')); }); } }));
    await b.close();
  }
  if (FULL) { const L = new Set((window.WEB_LESSONS || []).map(l => l.id)); [...(window.WEB_EX || []), ...(window.WEB_DRILLS || [])].forEach(e => { if (!L.has(e.lesson)) bad(e.id, `unknown lesson ${e.lesson}`); }); }
  console.log(Object.entries(count).map(([a, n]) => `${n} ${a}`).join(', ') + `; ${jobs.length} pieces of code run`);
  if (problems.length) { console.log(problems.slice(0, 80).join('\n') + `\n${problems.length} problems`); process.exit(1); } console.log('all good');
})();
