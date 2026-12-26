/* Runs a page (html + css + js + files) in a sandboxed iframe, and tests it there. The iframe has its own origin, so code in it
   cannot touch this site; storage, fetch("file.json") and form submits are simulated by the prelude below. */
window.WebRun = (() => {
'use strict';
function prelude(cfg) {
  const send = m => parent.postMessage(Object.assign({ wr: cfg.id }, m), '*');
  const show = (v, d = 0, q = true) => {
    if (typeof v === 'string') return d || !q ? (d ? "'" + v.replace(/\n/g, '\\n') + "'" : v) : v;
    if (v === null || typeof v !== 'object' && typeof v !== 'function') return Object.is(v, -0) ? '-0' : typeof v === 'bigint' ? v + 'n' : String(v);
    if (typeof v === 'function') return /^class\b/.test(Function.prototype.toString.call(v)) ? `[class ${v.name}]` : `[Function: ${v.name || '(anonymous)'}]`;
    if (v instanceof Error) return `${v.name}: ${v.message}`;
    if (v instanceof Date) return isNaN(v) ? 'Invalid Date' : v.toISOString();
    if (v instanceof Element) return `<${v.tagName.toLowerCase()}${v.id ? ` id="${v.id}"` : ''}${v.className && typeof v.className === 'string' ? ` class="${v.className}"` : ''}>`;
    if (v instanceof Node) return v.nodeName; if (v instanceof Promise) return 'Promise'; if (v instanceof RegExp) return String(v);
    if (d > 3) return Array.isArray(v) ? '[Array]' : '[Object]';
    const list = (a, o, c) => a.length ? `${o}${a.join(', ')}${c}` : (o + c).replace(/ /g, '');
    if (Array.isArray(v)) return list(Array.from(v, (x, i) => i in v ? show(x, d + 1) : '<empty>'), '[', ']').replace(/^\[$/, '[]');
    if (v instanceof NodeList || v instanceof HTMLCollection) return `${v.constructor.name}(${v.length}) ` + list(Array.from(v, x => show(x, d + 1)), '[', ']');
    if (v instanceof Set) return `Set(${v.size}) ` + list([...v].map(x => show(x, d + 1)), '{ ', ' }');
    if (v instanceof Map) return `Map(${v.size}) ` + list([...v].map(([a, b]) => show(a, d + 1) + ' => ' + show(b, d + 1)), '{ ', ' }');
    if (v instanceof Event) return `${v.constructor.name} { type: '${v.type}' }`;
    const n = v.constructor && v.constructor !== Object ? v.constructor.name + ' ' : '';
    return n + list(Object.keys(v).map(k => (/^[\w$]+$/.test(k) ? k : `'${k}'`) + ': ' + show(v[k], d + 1)), '{ ', ' }');
  };
  const logs = [], alerts = [], errors = [];
  ['log', 'info', 'warn', 'error', 'debug'].forEach(k => { console[k] = (...a) => { const t = a.map(x => show(x)).join(' '); logs.push(t); send({ t: 'log', text: t }); }; });
  addEventListener('error', e => { if (e.target !== window) return; const t = e.error ? `${e.error.name}: ${e.error.message}` : e.message; errors.push(t); send({ t: 'err', text: t }); });
  addEventListener('unhandledrejection', e => { const t = 'Uncaught (in promise) ' + show(e.reason); errors.push(t); send({ t: 'err', text: t }); });
  const makeStore = (name, init) => {
    const m = new Map(Object.entries(init || {})), up = () => send({ t: 'store', name, data: Object.fromEntries(m) });
    const api = { getItem: k => m.has(String(k)) ? m.get(String(k)) : null, setItem: (k, v) => { m.set(String(k), String(v)); up(); }, removeItem: k => { m.delete(String(k)); up(); }, clear: () => { m.clear(); up(); }, key: i => [...m.keys()][i] ?? null };
    return new Proxy({}, { get: (_, k) => k in api ? api[k] : k === 'length' ? m.size : typeof k === 'string' && m.has(k) ? m.get(k) : undefined, set: (_, k, v) => { api.setItem(k, v); return true; }, deleteProperty: (_, k) => { api.removeItem(k); return true; }, has: (_, k) => m.has(k), ownKeys: () => [...m.keys()], getOwnPropertyDescriptor: (_, k) => m.has(k) ? { value: m.get(k), enumerable: true, configurable: true, writable: true } : undefined });
  };
  const stores = { localStorage: makeStore('localStorage', cfg.local), sessionStorage: makeStore('sessionStorage', cfg.session) };
  Object.keys(stores).forEach(k => Object.defineProperty(window, k, { value: stores[k], configurable: true }));
  const files = cfg.files || {}, key = u => String(u && u.url || u).replace(/^about:srcdoc\/?/, '').replace(/^\.?\//, '').split(/[?#]/)[0], abs = u => /^(https?|data|blob):/.test(String(u && u.url || u));
  const mime = n => /\.json$/.test(n) ? 'application/json' : /\.xml$/.test(n) ? 'application/xml' : /\.html?$/.test(n) ? 'text/html' : 'text/plain';
  const realFetch = window.fetch;
  window.fetch = (u, o) => abs(u) && !cfg.test ? realFetch(u, o) : new Promise(ok => setTimeout(() => { const n = key(u); send({ t: 'net', text: `${(o && o.method || 'GET').toUpperCase()} ${n}${n in files ? '' : ' (404)'}` }); ok(n in files ? new Response(files[n], { status: 200, statusText: 'OK', headers: { 'Content-Type': mime(n) } }) : new Response('Not Found', { status: 404, statusText: 'Not Found' })); }, 15));
  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u, a = true) { const n = key(u); return open.call(this, n in files ? 'GET' : m, n in files ? `data:${mime(n)};charset=utf-8,${encodeURIComponent(files[n])}` : u, a); };
  if (cfg.test) { window.alert = t => { alerts.push(String(t)); }; window.confirm = t => { alerts.push(String(t)); return cfg.confirm !== false; }; window.prompt = (t, d) => { alerts.push(String(t)); return cfg.prompt !== undefined ? cfg.prompt : d === undefined ? null : d; }; }
  addEventListener('submit', e => { if (!e.defaultPrevented) { const q = new URLSearchParams(new FormData(e.target, e.submitter || undefined)).toString(); submitted.push(q); send({ t: 'log', text: `Form sent (${(e.target.method || 'get').toUpperCase()} ${e.target.getAttribute('action') || 'this page'}): ${q || '(no named fields)'}` }); e.preventDefault(); } });
  const submitted = [];
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; const h = a.getAttribute('href'); if (/^(#|javascript:)/.test(h)) return; e.preventDefault(); send({ t: 'log', text: 'Link followed: ' + h }); });
  // helpers for tests
  const el = s => { const x = typeof s === 'string' ? document.querySelector(s) : s; if (!x) throw new Error(`Nothing on the page matches ${show(s, 1)}.`); return x; };
  const T = {
    $: s => document.querySelector(s), $$: s => Array.from(document.querySelectorAll(s)), logs, alerts, errors, submitted, show: v => show(v, 1),
    css: (s, p, ps) => { const c = getComputedStyle(el(s), ps); return c.getPropertyValue(p) || c[p]; }, box: s => el(s).getBoundingClientRect(),
    text: s => el(s).textContent.trim().replace(/\s+/g, ' '), wait: ms => new Promise(r => setTimeout(r, ms)),
    click: (s, o) => el(s).dispatchEvent(new MouseEvent('click', Object.assign({ bubbles: true, cancelable: true, view: window }, o))),
    fire: (s, type, o = {}) => el(s).dispatchEvent(new (/^mouse|click|contextmenu/.test(type) ? MouseEvent : /^key/.test(type) ? KeyboardEvent : Event)(type, Object.assign({ bubbles: !/enter|leave/.test(type), cancelable: true }, o))),
    key: (k, type = 'keydown', s = document.body) => { const o = { key: k, code: /^[a-z]$/i.test(k) ? 'Key' + k.toUpperCase() : /^\d$/.test(k) ? 'Digit' + k : k, bubbles: true, cancelable: true, keyCode: k.length === 1 ? k.toUpperCase().charCodeAt(0) : 0 }; return el(s).dispatchEvent(new KeyboardEvent(type, o)); },
    type: (s, v) => { const x = el(s); x.focus(); x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); },
    check: (s, on = true) => { const x = el(s); if (x.checked !== on) x.click(); },
    submit: s => { const f = el(s); return f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); },
    // the value a rule sets: rule('.box:hover', 'background-color'), rule('.box', 'display', '(max-width: 600px)')
    rule: (sel, prop, media) => { const n = t => t.replace(/\s+/g, ' ').replace(/\s*([>+~,:()])\s*/g, '$1').replace(/::/g, ':').toLowerCase().trim(); let got = null;
      const walk = (rules, m) => { for (const r of rules) { if (r.media && r.cssRules) walk(r.cssRules, r.media.mediaText); else if (r.selectorText && (media ? m && n(m).includes(n(media)) : !m) && n(r.selectorText).split(',').includes(n(sel))) { const v = r.style.getPropertyValue(prop); if (v) got = v; } } };
      for (const s of document.styleSheets) { try { walk(s.cssRules, ''); } catch (e) { /* other origin */ } } return got; },
    rgb: c => { const d = document.createElement('i'); d.style.color = c; document.body.append(d); const v = getComputedStyle(d).color; d.remove(); return v; },
    assert: (c, m) => { if (!c) throw new Error(m || 'This check failed.'); },
    eq: (a, b, m) => { const x = show(a, 1), y = show(b, 1); if (x !== y) throw new Error(`${m ? m + ': ' : ''}expected ${y}, got ${x}`); },
    near: (a, b, t = 2, m) => { if (!(Math.abs(a - b) <= t)) throw new Error(`${m ? m + ': ' : ''}expected about ${b}, got ${Math.round(a * 100) / 100}`); },
  };
  addEventListener('message', async e => {
    if (!e.data || e.data.run == null) return;
    try { const F = Object.getPrototypeOf(async function () {}).constructor; await new F(...Object.keys(T), e.data.run)(...Object.values(T)); send({ t: 'done', ok: true, logs }); }
    catch (x) { send({ t: 'done', ok: false, msg: x.message || String(x), name: x.name, logs, errors }); }
  });
  addEventListener('load', () => setTimeout(() => send({ t: 'ready' }), 0));
}
let seq = 0; const live = new Map();
addEventListener('message', e => { const h = e.data && live.get(e.data.wr); if (h && h.frame.contentWindow === e.source) h.on(e.data); });
const safe = s => String(s || '').replace(/<\/(script)/gi, '<\\/$1'), cssSafe = s => String(s || '').replace(/<\/(style)/gi, '<\\/$1');
// Safari hides the text of errors thrown by inline scripts in a sandboxed page ("Script error."). The same script loaded from
// a data: address still runs in order and keeps its messages.
const SAFARI = /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);
const unhide = h => !SAFARI ? h : h.replace(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi, (m, a = '', code) => /\b(src|type)\s*=/i.test(a) || !code.trim() ? m : `<script${a} crossorigin="anonymous" src="data:text/javascript;charset=utf-8,${encodeURIComponent(code).replace(/'/g, '%27')}"><\/script>`);
function doc(x, cfg) {
  const pre = PRE(cfg), page = build(x, pre);
  return unhide(page).replace(pre.mark, () => pre.html);
}
const PRE = cfg => ({ mark: '<!--webrun-->', html: `<script>(${prelude})(${JSON.stringify(cfg).replace(/</g, '\\u003c')});document.currentScript.remove()<\/script>` });
function build(x, { mark: pre }) {
  const st = x.css ? `<style>\n${cssSafe(x.css)}\n</style>` : '', sc = x.js ? `<script>\n${safe(x.js)}\n<\/script>` : '';
  let h = x.html || '';
  if (!/<html[\s>]|<!doctype|<body[\s>]|<head[\s>]/i.test(h)) return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">${x.base ? `<base href="${x.base}">` : ''}${pre}${st}</head><body>${h}${sc}</body></html>`;
  let usedCss = !st, usedJs = !sc;
  if (!x.base) {
    h = h.replace(/<link\b[^>]*href=["']?(?!https?:)[^"'\s>]+\.css["']?[^>]*>/i, m => { if (usedCss) return m; usedCss = true; return st; });
    h = h.replace(/<script\b([^>]*)src=["']?(?!https?:)[^"'\s>]+["']?([^>]*)>\s*<\/script>/i, (m, a, b) => { if (usedJs || /\b(defer|async)\b|module/.test(a + b)) return usedJs ? m : ''; usedJs = true; return sc.replace('<script>', '<script data-inlined>'); });
  }
  const head = (x.base ? `<base href="${x.base}">` : '') + pre + (usedCss ? '' : st);
  h = /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, m => m + head) : /<html[^>]*>/i.test(h) ? h.replace(/<html[^>]*>/i, m => `${m}<head>${head}</head>`) : /<!doctype[^>]*>/i.test(h) ? h.replace(/<!doctype[^>]*>/i, m => m + head) : head + h;
  if (!usedJs) h = /<\/body>/i.test(h) ? h.replace(/<\/body>/i, () => sc + '</body>') : h + sc;
  return h;
}
function frame(x, cfg, on) {
  const f = document.createElement('iframe'), id = 'w' + (++seq); f.setAttribute('sandbox', 'allow-scripts allow-modals allow-forms allow-pointer-lock'); f.title = 'Page preview';
  live.set(id, { frame: f, on }); f._id = id; f.srcdoc = doc(x, Object.assign({ id, files: x.files }, cfg)); return f;
}
function drop(f) { if (f) { live.delete(f._id); f.remove(); } }
function show(box, x, o = {}) {
  drop(box._f); const st = box._st = box._st || { localStorage: o.local || {}, sessionStorage: o.session || {} };
  const f = box._f = frame(x, { local: st.localStorage, session: st.sessionStorage }, m => {
    if (m.t === 'log') (o.onLog || (() => {}))(m.text); else if (m.t === 'err') (o.onErr || (() => {}))(m.text); else if (m.t === 'net') (o.onNet || (() => {}))(m.text); else if (m.t === 'store') { st[m.name] = m.data; (o.onStore || (() => {}))(st); }
  });
  // slide examples write in white (their own style or the course's demo.css), because the slides are dark
  f.classList.toggle('dark', !!x.base && /<link\b[^>]*\bdemo\.css|[\s{;"]color\s*:\s*(white|cyan|pink)\b/i.test(x.html || ''));
  if (o.height) f.style.height = o.height + 'px'; box.append(f); return f;
}
/* one test = { name, code, width?, height?, local?, session?, prompt?, confirm?, files? }: a fresh page each time */
function test1(x, t, ms = 6000) {
  return new Promise(res => {
    let timer, over = false; const end = r => { if (over) return; over = true; clearTimeout(timer); drop(f); res(Object.assign({ name: t.name }, r)); };
    const errs = [], f = frame(Object.assign({}, x, t.files ? { files: Object.assign({}, x.files, t.files) } : {}), { test: true, local: t.local, session: t.session, prompt: t.prompt, confirm: t.confirm }, m => {
      if (m.t === 'err') errs.push(m.text);
      else if (m.t === 'ready') f.contentWindow.postMessage({ run: Array.isArray(t.code) ? t.code.join('\n') : t.code }, '*');
      else if (m.t === 'done') end({ ok: m.ok, msg: m.msg, logs: m.logs, errs });
    });
    f.style.cssText = `position:fixed;left:0;top:0;border:0;opacity:.01;pointer-events:none;z-index:-1;width:${t.width || 900}px;height:${t.height || 600}px`;
    f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; document.body.append(f);
    timer = setTimeout(() => end({ ok: false, msg: 'The page did not finish in time. Is there an endless loop?', errs }), ms);
  });
}
async function test(x, tests) { const out = []; for (let i = 0; i < tests.length; i += 4) out.push(...await Promise.all(tests.slice(i, i + 4).map(t => test1(x, t)))); return out; }
return { show, test, test1, drop, doc };
})();
