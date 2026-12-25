/* Shared by web.html, mcq.html and tools/check.html: text formatting, highlighting, runnable blocks. Format: tools/CONTENT-GUIDE.md */
window.W = (() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('web.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('web.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  del(k) { try { localStorage.removeItem('web.' + k); } catch (e) { /* private mode */ } },
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const emph = s => s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
const inline = s => String(s).split('`').map((p, i) => i % 2 ? `<code>${esc(p)}</code>` : emph(esc(p))).join('');
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

const KW = new Set('break case catch class const continue default delete do else extends finally for function if in instanceof let new of return static super switch this throw try typeof var void while yield async await true false null undefined NaN Infinity'.split(' '));
const BI = new Set('console document window Math JSON Array Object String Number Boolean Date Promise Map Set localStorage sessionStorage fetch setTimeout setInterval clearTimeout clearInterval parseInt parseFloat isNaN alert prompt confirm Error Response XMLHttpRequest requestAnimationFrame'.split(' '));
const span = (c, t) => c ? `<span class="h-${c}">${esc(t)}</span>` : esc(t);
function scan(re, code, cls) { let out = '', last = 0, m; re.lastIndex = 0; while ((m = re.exec(code))) { if (!m[0]) { re.lastIndex++; continue; } out += esc(code.slice(last, m.index)) + cls(m, code); last = re.lastIndex; } return out + esc(code.slice(last)); }
const js = c => scan(/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?)|(\b(?:0[xXbB][\da-fA-F]+|\d[\d_]*\.?\d*(?:[eE][-+]?\d+)?)\b)|([A-Za-z_$][\w$]*)/g, c, (m, all) => span(m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'num' : KW.has(m[4]) ? 'kw' : BI.has(m[4]) && all[m.index - 1] !== '.' ? 'bi' : '', m[0]));
const css = c => scan(/(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"?|'[^'\n]*'?)|(@[\w-]+)|([\w-]+)(?=\s*:[^{}]*[;}])|(#[\da-fA-F]{3,8}\b(?=[^{]*[;}])|-?\b\d*\.?\d+(?:%|[a-z]+)?)|([.#][A-Za-z_][\w-]*)/g, c, m => span(m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'kw' : m[4] ? 'bi' : m[5] ? 'num' : 'sel', m[0]));
const tag = t => scan(/^(<\/?[\w!-]+)|("[^"]*"?|'[^']*'?)|([\w:-]+)(?==)|(\/?>)$/g, t, m => span(m[1] || m[4] ? 'kw' : m[2] ? 'str' : 'bi', m[0]));
function html(c) {
  let out = '', i = 0; const re = /<!--[\s\S]*?(?:-->|$)|<(script|style)\b[^>]*>[\s\S]*?(?:<\/\1>|$)|<\/?[A-Za-z!][^<>]*>?/g; let m;
  while ((m = re.exec(c))) { out += esc(c.slice(i, m.index)); i = re.lastIndex; const t = m[0];
    if (t.startsWith('<!--')) out += span('com', t);
    else if (m[1]) { const a = t.indexOf('>') + 1, z = t.lastIndexOf('</' + m[1]), e = z < a ? t.length : z; out += tag(t.slice(0, a)) + (m[1] === 'style' ? css : js)(t.slice(a, e)) + tag(t.slice(e)); }
    else out += tag(t); }
  return out + esc(c.slice(i));
}
const HL = { html, css, js }, highlight = (code, lang = 'js') => (HL[lang] || esc)(code);
const NAMES = { html: 'HTML', css: 'CSS', js: 'JavaScript' };

/* lines -> blocks. A code block is a run of lines indented by 4 spaces. Its first line, or a line in the middle, can be a
   directive: #html #css #js (start that part), #norun (a fragment: no Run button), #height 220. "> " lines after it = console output. */
function parse(body) {
  const out = []; let b = null;
  (body || []).forEach(l => {
    if (l.startsWith('    ')) {
      if (!b || b.out.length) out.push(b = { code: true, parts: {}, order: [], cur: null, out: [] });
      const c = l.slice(4); let m;
      if ((m = /^#(html|css|js)\s*$/.exec(c))) { b.cur = m[1]; if (!b.parts[b.cur]) { b.parts[b.cur] = []; b.order.push(b.cur); } }
      else if (/^#norun\s*$/.test(c)) b.norun = true; else if ((m = /^#height (\d+)\s*$/.exec(c))) b.height = +m[1];
      else { if (!b.cur) { b.cur = 'js'; b.parts.js = []; b.order.push('js'); } b.parts[b.cur].push(c); }
      return;
    }
    if (l === '' && b && !b.out.length && b.cur) { b.parts[b.cur].push(''); return; }
    if (/^>( |$)/.test(l) && b) { b.out.push(l.replace(/^> ?/, '')); return; }
    b = null; out.push({ line: l });
  });
  out.forEach(x => { if (x.code) x.order.forEach(k => { x.parts[k] = x.parts[k].join('\n').replace(/\s+$/, ''); }); });
  return out;
}
const BLOCKS = [];
const codeHtml = (parts, order = Object.keys(parts)) => order.map(k => `${order.length > 1 || k !== 'js' ? `<span class="lang">${NAMES[k] || k}</span>` : ''}<pre>${highlight(parts[k], k)}</pre>`).join('');
function rich(body, { run = true } = {}) {
  let h = '', list = false; const end = () => { if (list) { h += '</ul>'; list = false; } };
  parse(body).forEach(x => {
    if (x.code) { end(); const n = BLOCKS.push(x) - 1;
      h += `<div class="code-block">${codeHtml(x.parts, x.order)}${x.out.length ? `<pre class="block-out" aria-label="Console">${esc(x.out.join('\n'))}</pre>` : ''}${run && !x.norun ? `<div class="cb-act"><button class="btn ghost small" type="button" data-run="${n}">Run</button><button class="btn ghost small" type="button" data-open="${n}">Edit in the playground</button></div><div class="live"></div>` : ''}</div>`; return; }
    const l = x.line;
    if (l.startsWith('- ')) { if (!list) { h += '<ul>'; list = true; } h += `<li>${inline(l.slice(2))}</li>`; return; }
    end();
    if (l.startsWith('## ')) h += `<h3 class="rich-h">${inline(l.slice(3))}</h3>`;
    else if (l.startsWith('! ')) h += `<p class="keep"><b>Remember</b>${inline(l.slice(2))}</p>`;
    else if (l.trim()) h += `<p>${inline(l)}</p>`;
  });
  end(); return h;
}
const toPlay = x => { store.set('code.play', { html: x.html || '', css: x.css || '', js: x.js || '' }); store.set('files.play', x.files || {}); };
document.addEventListener('click', e => {
  const r = e.target.closest('[data-run]'), o = e.target.closest('[data-open]');
  if (o) { toPlay(BLOCKS[+o.dataset.open].parts); if (/web\.html$/.test(location.pathname)) location.hash = '#/play'; else window.open('web.html#/play', '_blank', 'noopener'); return; }
  if (!r) return;
  const x = BLOCKS[+r.dataset.run], live = $('.live', r.closest('.code-block')); r.textContent = 'Run again';
  const page = x.parts.html != null || x.parts.css != null;
  live.innerHTML = `<div class="stage"${page ? '' : ' hidden'}></div><pre class="out"></pre>`;
  WebRun.show($('.stage', live), x.parts, { height: x.height || 180, onLog: t => { $('.out', live).append(t + '\n'); }, onErr: t => { $('.out', live).insertAdjacentHTML('beforeend', `<span class="o-err">${esc(t)}\n</span>`); } });
});
const theme = () => { const b = $('#theme'); if (b) b.onclick = () => { const r = document.documentElement, c = r.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), n = c === 'dark' ? 'light' : 'dark'; r.dataset.theme = n; store.set('theme', n); }; };
return { $, $$, store, esc, inline, plural, highlight, parse, rich, codeHtml, BLOCKS, NAMES, toPlay, theme };
})();
