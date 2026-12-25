// Exercises for lessons l11 to l16. Format: tools/CONTENT-GUIDE.md
(() => {
// Helpers used inside several tests.
// press('.circle', ':active'): shows the element as if the pseudo-class were true (every ":active" in the CSS becomes a class, with the same specificity), without transitions.
const PRESS = `const press = (sel, ps) => { const c = 'is-' + ps.slice(1);
  document.head.insertAdjacentHTML('beforeend', '<style>*,*::before,*::after{transition:none!important}</style>');
  const walk = rules => { for (const r of rules) { if (r.selectorText && r.selectorText.includes(ps)) r.selectorText = r.selectorText.split(ps).join('.' + c); if (r.cssRules) walk(r.cssRules); } };
  for (const s of document.styleSheets) walk(s.cssRules);
  for (let e = $(sel); e; e = e.parentElement) e.classList.add(c); };
`;
// trans('.circle', ['transform']): duration in seconds of the transition that covers one of these properties, or 0
const TRANS = `const trans = (sel, props) => { const s = getComputedStyle($(sel)), p = s.transitionProperty.split(', '), d = s.transitionDuration.split(', ').map(parseFloat); let out = 0;
  p.forEach((x, i) => { if (x === 'all' || props.some(q => x.startsWith(q))) out = d[i % d.length]; }); return out; };
`;
// at('.eye', '::before', 2000): freezes the animations of this element 2000 ms after the start (delay included), returns how many there are
const AT = `const at = (sel, ps, ms) => { const a = document.getAnimations().filter(x => x.effect.target === $(sel) && (x.effect.pseudoElement || null) === ps); a.forEach(x => { x.pause(); x.currentTime = ms; }); return a.length; };
const matrix = (sel, ps) => { const t = css(sel, 'transform', ps); return new DOMMatrix(t === 'none' ? '' : t); };
`;

const robotHtml = `<div class="robot">
  <div class="robot_eyes">
    <div class="robot_socket">
      <div class="robot_eye"><div class="robot_pupil"></div></div>
      <div class="robot_eye"><div class="robot_pupil"></div></div>
    </div>
  </div>
  <div class="robot_mouth">
    <div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div>
    <div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div>
    <div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div>
    <div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div><div class="robot_tooth"></div>
  </div>
</div>`;
const pageHtml = `<header>header</header>
<main>
  <nav>nav</nav>
  <article>article</article>
  <aside>aside</aside>
</main>
<footer>footer</footer>`;
const birdHtml = `<div class="container">
  <div class="beak">1</div>
  <div class="head"><div class="circle">O</div></div>
  <div class="neck1">2</div>
  <div class="neck2">3</div>
  <div class="body">4</div>
  <div class="leg">6</div>
</div>`;
const chessHtml = `<div class="box">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
  <div>7</div><div>8</div><div>9</div>
</div>`;
const catHtml = `<div class="cat">
  <div class="ear ear-left"></div>
  <div class="ear ear-right"></div>
  <div class="face">
    <div class="eye eye-left"><div class="eye-pupil"></div></div>
    <div class="eye eye-right"><div class="eye-pupil"></div></div>
    <div class="muzzle"></div>
  </div>
</div>`;
const catCss = (ears, muzzle, lid, pupil, frames) => `:root { --color-black: #161616; --color-white: #fff; --size: 200px; }
html { height: 100%; display: flex; align-items: center; justify-content: center; background: var(--color-black); }

.cat { position: relative; height: var(--size); width: calc(var(--size) * 1.13); }

.ear { position: absolute; top: -30%; height: 60%; width: 25%; background: var(--color-white); }
.ear-left {
  left: -7%;
  border-radius: 70% 30% 0% 0% / 100% 100% 0% 0%;
${ears[0]}
}
.ear-right {
  right: -7%;
  border-radius: 30% 70% 0% 0% / 100% 100% 0% 0%;
${ears[1]}
}

.face { position: absolute; height: 100%; width: 100%; background: var(--color-black); border-radius: 50%; }

.eye { position: absolute; top: 35%; height: 30%; width: 31%; background: var(--color-white); border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; }
.eye-left { left: 0; }
.eye-right { right: 0; }

/* eyelid */
.eye::after {
  content: ''; position: absolute; top: 0; left: 0; height: 0; width: 100%;
  border-radius: 0 0 50% 50% / 0 0 40% 40%;
  background: var(--color-black);${lid}
}

.eye-pupil {
  position: absolute; top: 25%; height: 50%; width: 20%;
  background: var(--color-black); border-radius: 50%;${pupil}
}
.eye-left .eye-pupil { right: 30%; }
.eye-right .eye-pupil { left: 30%; }

.muzzle {
  position: absolute; top: 60%; left: 50%; height: 6%; width: 10%;
  background: pink; border-radius: 50% 50% 50% 50% / 30% 30% 70% 70%;
${muzzle}
}${frames}`;

window.WEB_EX = (window.WEB_EX || []).concat([
  // ---------------------------------------------------------------- l11 position
  {
    id: "e11-1", title: "A badge in the corner", lvl: 1, lesson: "l11",
    task: ["The number of new messages should sit in the top right corner of the card, whatever the place of the card on the page.",
      "- The `.badge` is `10px` from the top edge and `10px` from the right edge of `.card`.",
      "- The card itself does not move."],
    starter: { html: `<div class="card">Inbox <span class="badge">3</span></div>`, css: `body { margin: 40px; }\n.card { width: 240px; height: 120px; background: lightblue; }\n.badge { background: crimson; color: white; padding: 2px 8px; }\n` },
    solution: { html: `<div class="card">Inbox <span class="badge">3</span></div>`, css: `body { margin: 40px; }\n.card { width: 240px; height: 120px; background: lightblue; position: relative; }\n.badge { background: crimson; color: white; padding: 2px 8px; position: absolute; top: 10px; right: 10px; }\n` },
    lock: ["html"], tab: "css",
    hints: ["The badge needs `position: absolute` and two offsets.", "If it lands in the corner of the page, the card is not yet the reference. What makes a parent the reference?"],
    explain: ["`position: absolute` measures from the nearest ancestor that is not `static`. `position: relative` on the card, without offsets, makes the card that ancestor and leaves it where it was."],
    tests: [
      { name: "The badge is 10px from the top and right edges of the card", code: "const c = box('.card'), b = box('.badge'); near(b.top - c.top, 10, 1, 'Distance from the top edge'); near(c.right - b.right, 10, 1, 'Distance from the right edge');" },
      { name: "The badge follows the card when the card is elsewhere", code: "document.body.style.margin = '150px'; const c = box('.card'), b = box('.badge'); near(b.top - c.top, 10, 1, 'Distance from the top edge'); near(c.right - b.right, 10, 1, 'Distance from the right edge');" },
      { name: "The card is still in its place", code: "const c = box('.card'); near(c.left, 40, 1, 'Left edge of the card'); near(c.top, 40, 1, 'Top edge of the card'); near(c.width, 240, 1, 'Width of the card');" }
    ]
  },
  {
    id: "e11-2", title: "A counter that stays on the screen", lvl: 1, lesson: "l11", src: "Exam 28 January 2025, 8 (the CSS part)",
    task: ["The exam game shows the number of rabbits \"in white, in the top right corner of the screen\". The page is long, so the counter must stay there while the page scrolls.",
      "- `#counter` is `15px` from the top and `15px` from the right edge of the window.",
      "- Its text is `white`."],
    starter: { html: `<div id="counter">Rabbits: 4</div>\n<div class="long">Scroll down</div>`, css: `body { background: darkslateblue; }\n.long { height: 2000px; color: silver; }\n\n#counter {\n\n}\n` },
    solution: { html: `<div id="counter">Rabbits: 4</div>\n<div class="long">Scroll down</div>`, css: `body { background: darkslateblue; }\n.long { height: 2000px; color: silver; }\n\n#counter {\n  position: fixed;\n  top: 15px;\n  right: 15px;\n  color: white;\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["Which value of `position` is measured from the window and not from the page?"],
    explain: ["`position: absolute` would look right at first, but the counter would scroll away with the page. `fixed` is measured from the window."],
    tests: [
      { name: "The counter is in the top right corner", code: "const b = box('#counter'); near(b.top, 15, 1, 'Distance from the top'); near(document.documentElement.clientWidth - b.right, 15, 1, 'Distance from the right');" },
      { name: "It stays there after scrolling", code: "window.scrollTo(0, 500); await wait(50); near(window.scrollY, 500, 2, 'The page should scroll'); near(box('#counter').top, 15, 1, 'Distance from the top after scrolling');" },
      { name: "The text is white", code: "eq(css('#counter', 'color'), rgb('white'), 'Text colour');" }
    ]
  },
  {
    id: "e11-3", title: "Three cards in a fan", lvl: 2, lesson: "l11",
    task: ["Three playing cards overlap. Now the last one is on top. Change the order in depth **without changing the HTML**:",
      "- `.ace` is on top of the other two.",
      "- `.king` is above `.queen`.",
      "- The cards stay where they are.",
      "Somebody has already tried `z-index`, but nothing happened. Find out why."],
    starter: { html: `<div class="ace">A</div>\n<div class="king">K</div>\n<div class="queen">Q</div>`, css: `body { margin: 20px; }\ndiv { width: 100px; height: 140px; font-size: 30px; border: 1px solid black; }\n.ace { background: gold; z-index: 3; }\n.king { background: tomato; margin: -110px 0 0 40px; z-index: 2; }\n.queen { background: plum; margin: -110px 0 0 80px; z-index: 1; }\n` },
    solution: { html: `<div class="ace">A</div>\n<div class="king">K</div>\n<div class="queen">Q</div>`, css: `body { margin: 20px; }\ndiv { width: 100px; height: 140px; font-size: 30px; border: 1px solid black; position: relative; }\n.ace { background: gold; z-index: 3; }\n.king { background: tomato; margin: -110px 0 0 40px; z-index: 2; }\n.queen { background: plum; margin: -110px 0 0 80px; z-index: 1; }\n` },
    lock: ["html"], tab: "css",
    hints: ["On which elements does `z-index` have an effect?", "One declaration in the rule for `div` is enough."],
    explain: ["The cards were `static`, and there `z-index` is ignored. `position: relative` without offsets moves nothing, but makes `z-index` work."],
    tests: [
      { name: "The ace covers the king", code: "eq(document.elementFromPoint(100, 100).className, 'ace', 'Card on top where the ace and the king overlap');" },
      { name: "The king covers the queen", code: "eq(document.elementFromPoint(130, 140).className, 'king', 'Card on top where the king and the queen overlap');" },
      { name: "The cards have not moved", code: "near(box('.ace').top, 20, 1, 'Top of the ace'); near(box('.king').left, 60, 1, 'Left edge of the king'); near(box('.queen').left, 100, 1, 'Left edge of the queen'); near(box('.queen').top - box('.ace').top, 64, 2, 'Queen below the ace');" }
    ]
  },
  {
    id: "e11-4", title: "Five dots on a dice", lvl: 2, lesson: "l11",
    task: ["Place the five dots on the face of the dice with `position`.",
      "- `.tl`, `.tr`, `.bl` and `.br` are in the four corners (top left, top right, bottom left, bottom right), each `20px` from both edges.",
      "- `.mid` is exactly in the middle.",
      "The dice is `200px` wide and high, a dot `40px`."],
    starter: { html: `<div class="dice">\n  <i class="tl"></i><i class="tr"></i><i class="mid"></i><i class="bl"></i><i class="br"></i>\n</div>`, css: `body { background: seagreen; }\n.dice { width: 200px; height: 200px; background: white; border-radius: 20px; margin: 30px; }\n.dice i { width: 40px; height: 40px; border-radius: 50%; background: black; }\n` },
    solution: { html: `<div class="dice">\n  <i class="tl"></i><i class="tr"></i><i class="mid"></i><i class="bl"></i><i class="br"></i>\n</div>`, css: `body { background: seagreen; }\n.dice { width: 200px; height: 200px; background: white; border-radius: 20px; margin: 30px; position: relative; }\n.dice i { width: 40px; height: 40px; border-radius: 50%; background: black; position: absolute; }\n.tl { top: 20px; left: 20px; }\n.tr { top: 20px; right: 20px; }\n.bl { bottom: 20px; left: 20px; }\n.br { bottom: 20px; right: 20px; }\n.mid { top: 80px; left: 80px; }\n` },
    lock: ["html"], tab: "css",
    hints: ["Put what all dots share into the rule `.dice i`.", "For the middle: the dot has 200 - 40 = 160px of free space in each direction. How much goes to the left?"],
    explain: ["Each corner uses the two edges it touches: `bottom` and `right` save you from computing 140px. An `i` is inline, so its width counted for nothing before. `position: absolute` also turns it into a block."],
    tests: [
      { name: "The dots are in the four corners", code: "const d = box('.dice'), n = (a, b, m) => near(a, b, 1, m); n(box('.tl').left - d.left, 20, '.tl from the left'); n(box('.tl').top - d.top, 20, '.tl from the top'); n(d.right - box('.tr').right, 20, '.tr from the right'); n(box('.tr').top - d.top, 20, '.tr from the top'); n(box('.bl').left - d.left, 20, '.bl from the left'); n(d.bottom - box('.bl').bottom, 20, '.bl from the bottom'); n(d.right - box('.br').right, 20, '.br from the right'); n(d.bottom - box('.br').bottom, 20, '.br from the bottom');" },
      { name: "The fifth dot is in the middle", code: "const d = box('.dice'), m = box('.mid'); near(m.left + m.width / 2, d.left + d.width / 2, 1, 'Horizontal middle'); near(m.top + m.height / 2, d.top + d.height / 2, 1, 'Vertical middle');" },
      { name: "The dots are 40px and the dice 200px", code: "near(box('.dice').width, 200, 1, 'Width of the dice'); $$('.dice i').forEach(i => { near(i.getBoundingClientRect().width, 40, 1, 'Width of a dot'); near(i.getBoundingClientRect().height, 40, 1, 'Height of a dot'); });" }
    ]
  },
  {
    id: "e11-5", title: "A page plan with position only", lvl: 3, lesson: "l11", src: "Lab 4, 5",
    task: ["Build the page from Lab 4 **without flexbox and without grid**. The page fills the window exactly.",
      "- `header` is at the top, `footer` at the bottom, both `60px` high and as wide as the window.",
      "- `nav` is on the left and `aside` on the right, both `120px` wide, from the header down to the footer.",
      "- `article` takes everything in the middle."],
    starter: { html: pageHtml, css: `body { margin: 0; }\nheader { background: #CDF0EA; }\nnav, aside { background: #FAF4B7; }\narticle { background: #F9F9F9; }\nfooter { background: #F6C6EA; }\n` },
    solution: { html: pageHtml, css: `body { margin: 0; }\nheader { background: #CDF0EA; }\nnav, aside { background: #FAF4B7; }\narticle { background: #F9F9F9; }\nfooter { background: #F6C6EA; }\n\nheader, footer, nav, aside, article { position: absolute; }\nheader { top: 0; left: 0; right: 0; height: 60px; }\nfooter { bottom: 0; left: 0; right: 0; height: 60px; }\nnav { top: 60px; bottom: 60px; left: 0; width: 120px; }\naside { top: 60px; bottom: 60px; right: 0; width: 120px; }\narticle { top: 60px; bottom: 60px; left: 120px; right: 120px; }\n` },
    lock: ["html"], tab: "css",
    hints: ["An absolute box with both `left` and `right` gets its width from them. The same goes for `top` and `bottom` and the height.", "The article: 60px from the top and bottom, 120px from the left and right."],
    explain: ["Every box is attached to the edges it should touch, so the plan also works when the window is resized.", "Compare this with the grid version of Lab 4: there, two lines describe the same plan. And here a long article would stick out over the footer, because absolute boxes do not push each other."],
    tests: [
      { name: "Header and footer are at the top and bottom", code: "const h = box('header'), f = box('footer'); near(h.top, 0, 1, 'Top of the header'); near(h.height, 60, 1, 'Height of the header'); near(h.width, 900, 1, 'Width of the header'); near(f.bottom, 600, 1, 'Bottom of the footer'); near(f.height, 60, 1, 'Height of the footer'); near(f.width, 900, 1, 'Width of the footer');" },
      { name: "nav and aside are at the sides", code: "const n = box('nav'), a = box('aside'); near(n.left, 0, 1, 'Left edge of nav'); near(n.width, 120, 1, 'Width of nav'); near(a.right, 900, 1, 'Right edge of aside'); near(a.width, 120, 1, 'Width of aside'); [n, a].forEach(b => { near(b.top, 60, 1, 'Top of a side column'); near(b.bottom, 540, 1, 'Bottom of a side column'); });" },
      { name: "The article fills the middle, also in a smaller window", width: 700, height: 500, code: "const a = box('article'); near(a.left, 120, 1, 'Left edge of the article'); near(a.right, 580, 1, 'Right edge of the article'); near(a.top, 60, 1, 'Top of the article'); near(a.bottom, 440, 1, 'Bottom of the article');" },
      { name: "No flexbox and no grid", code: "['body', 'main'].forEach(s => assert(!/flex|grid/.test(css(s, 'display')), 'Do not use flexbox or grid on ' + s + '.'));" }
    ]
  },
  // ---------------------------------------------------------------- l12 flexbox
  {
    id: "e12-1", title: "The moon in the middle", lvl: 1, lesson: "l12",
    task: ["Centre the `.moon` horizontally and vertically in `.sky`, using flexbox.", "The sky stays `300px` high."],
    starter: { html: `<div class="sky"><div class="moon"></div></div>`, css: `.sky { height: 300px; background: midnightblue; }\n.moon { width: 80px; height: 80px; border-radius: 50%; background: lemonchiffon; }\n` },
    solution: { html: `<div class="sky"><div class="moon"></div></div>`, css: `.sky { height: 300px; background: midnightblue; display: flex; justify-content: center; align-items: center; }\n.moon { width: 80px; height: 80px; border-radius: 50%; background: lemonchiffon; }\n` },
    lock: ["html"], tab: "css",
    hints: ["All three declarations go on the parent.", "One property for the main axis, one for the cross axis."],
    explain: ["In a row, `justify-content` is horizontal and `align-items` vertical. The vertical part works because the sky has more height than the moon."],
    tests: [
      { name: "The sky is a flex container", code: "eq(css('.sky', 'display'), 'flex', 'display of .sky');" },
      { name: "The moon is in the middle", code: "const s = box('.sky'), m = box('.moon'); near(m.left + m.width / 2, s.left + s.width / 2, 1, 'Horizontal middle'); near(m.top + m.height / 2, s.top + s.height / 2, 1, 'Vertical middle');" },
      { name: "The sizes are unchanged", code: "near(box('.sky').height, 300, 1, 'Height of the sky'); near(box('.moon').width, 80, 1, 'Width of the moon'); near(box('.moon').height, 80, 1, 'Height of the moon');" }
    ]
  },
  {
    id: "e12-2", title: "Menu bar", lvl: 1, lesson: "l12",
    task: ["Turn the header into a menu bar:",
      "- `.logo` is at the left end and `nav` at the right end of `header`.",
      "- Both are centred vertically.",
      "- The three links stand in one row with exactly `20px` between them."],
    starter: { html: `<header>\n  <div class="logo">The Ministry of Bees</div>\n  <nav><a href="#a">Birth</a><a href="#b">Hives</a><a href="#c">History</a></nav>\n</header>`, css: `body { margin: 0; }\nheader { background: #fff00f; }\n.logo { font-size: 30px; }\n` },
    solution: { html: `<header>\n  <div class="logo">The Ministry of Bees</div>\n  <nav><a href="#a">Birth</a><a href="#b">Hives</a><a href="#c">History</a></nav>\n</header>`, css: `body { margin: 0; }\nheader { background: #fff00f; display: flex; justify-content: space-between; align-items: center; }\n.logo { font-size: 30px; }\nnav { display: flex; gap: 20px; }\n` },
    lock: ["html"], tab: "css",
    hints: ["Which value of `justify-content` puts all the free space between two items?", "The links are not children of the header but of `nav`, so `nav` needs its own flexbox."],
    explain: ["Two containers, one inside the other. In the header, `space-between` pushes the two children to the ends. In `nav`, `gap` makes the distances between the links, with nothing at the outer edges."],
    tests: [
      { name: "Logo on the left, menu on the right", code: "const h = box('header'), l = box('.logo'), n = box('nav'); near(l.left, h.left, 2, 'Left edge of the logo'); near(n.right, h.right, 2, 'Right edge of the menu'); assert(n.left > l.right, 'The menu should stand beside the logo.');" },
      { name: "Both are centred vertically", code: "const m = s => box(s).top + box(s).height / 2; near(m('.logo'), m('header'), 2, 'Vertical middle of the logo'); near(m('nav'), m('header'), 2, 'Vertical middle of the menu');" },
      { name: "20px between the links", code: "const a = $$('nav a').map(x => x.getBoundingClientRect()); near(a[1].left - a[0].right, 20, 1, 'Between link 1 and 2'); near(a[2].left - a[1].right, 20, 1, 'Between link 2 and 3'); near(a[0].top, a[2].top, 1, 'The links should be in one row');" }
    ]
  },
  {
    id: "e12-3", title: "The page plan with flexbox", lvl: 2, lesson: "l12", src: "Lab 4, 4",
    task: ["Complete the CSS of the lab page with flexbox. In this version the `article` comes **first** in the HTML.",
      "- `header`, `main` and `footer` are one under another and fill the height of the window. Header and footer are `80px` high, `main` takes the rest.",
      "- In `main`, from left to right: `nav`, `article`, `aside`.",
      "- `nav` and `aside` are `150px` wide, `article` takes the rest."],
    starter: { html: `<header>header</header>\n<main>\n  <article>article</article>\n  <nav>nav</nav>\n  <aside>aside</aside>\n</main>\n<footer>footer</footer>`, css: `* { box-sizing: border-box; }\nbody { margin: 0; min-height: 100vh; display: flex; }\nmain { display: flex; }\nheader, footer { height: 80px; }\n\nheader { background: #CDF0EA; }\nnav, aside { background: #FAF4B7; }\narticle { background: #F9F9F9; }\nfooter { background: #F6C6EA; }\n` },
    solution: { html: `<header>header</header>\n<main>\n  <article>article</article>\n  <nav>nav</nav>\n  <aside>aside</aside>\n</main>\n<footer>footer</footer>`, css: `* { box-sizing: border-box; }\nbody { margin: 0; min-height: 100vh; display: flex; flex-direction: column; }\nmain { display: flex; flex: 1; }\nheader, footer { height: 80px; }\narticle { flex: 1; }\nnav, aside { flex: 0 0 150px; }\nnav { order: -1; }\n\nheader { background: #CDF0EA; }\nnav, aside { background: #FAF4B7; }\narticle { background: #F9F9F9; }\nfooter { background: #F6C6EA; }\n` },
    lock: ["html"], tab: "css",
    hints: ["The body is a flex container too. In which direction?", "`flex: 1` means: take everything that is left.", "`order` is 0 for everybody. What number puts `nav` in front?"],
    explain: ["The body is a column and `main` is its flexible item. Inside, `main` is a row and `article` is the flexible item. `order: -1` puts `nav` first, because the other two have 0.", "The question of the lab, flexbox or grid: this plan has rows and columns, so grid describes it more directly (exercise 2 of the next lesson)."],
    tests: [
      { name: "Header, main and footer fill the window", code: "const h = box('header'), m = box('main'), f = box('footer'); near(h.height, 80, 1, 'Height of the header'); near(h.width, 900, 1, 'Width of the header'); near(m.top, 80, 1, 'Top of main'); near(m.height, 440, 1, 'Height of main'); near(f.bottom, 600, 1, 'Bottom of the footer');" },
      { name: "nav, article, aside from left to right", code: "const n = box('nav'), a = box('article'), s = box('aside'); near(n.left, 0, 1, 'Left edge of nav'); near(n.width, 150, 1, 'Width of nav'); near(a.left, 150, 1, 'Left edge of article'); near(a.width, 600, 1, 'Width of article'); near(s.left, 750, 1, 'Left edge of aside'); near(s.width, 150, 1, 'Width of aside');" },
      { name: "The three columns have the height of main", code: "['nav', 'article', 'aside'].forEach(s => near(box(s).height, box('main').height, 1, 'Height of ' + s));" },
      { name: "Only the article changes in a smaller window", width: 600, code: "near(box('nav').width, 150, 1, 'Width of nav'); near(box('article').width, 300, 1, 'Width of article');" }
    ]
  },
  {
    id: "e12-4", title: "Assemble the robot", lvl: 2, lesson: "l12", src: "Lab 4, 7",
    task: ["The parts of the robot are finished, but they are not in their places. Only flexbox properties and one `overflow` are missing. Look for the comments in the CSS.",
      "- The eyes stand above the mouth, and the two together are in the middle of the window.",
      "- The socket is in the middle of `.robot_eyes`.",
      "- The two eyes are in the middle of the socket, and each pupil is in the middle of its eye.",
      "- The 16 teeth make two rows of 8. What sticks out of the mouth is hidden."],
    starter: { html: robotHtml, css: `body { overflow: hidden; margin: 0; }
.robot {
  height: 100vh; width: 100vw; background: radial-gradient(#a6b4c4, #59798e);
  display: flex;
  /* 1: direction, both alignments */
}
.robot_eyes {
  width: 400px; height: 150px; border: 3px solid black; border-radius: 200px;
  display: flex;
  /* 2: both alignments */
}
.robot_socket {
  width: 375px; height: 125px; border: 3px solid black; border-radius: 200px; background: black; overflow: hidden;
  display: flex;
  /* 3: horizontal alignment */
}
.robot_eye {
  height: 145px; width: 145px; background-color: #fefbb8; border-radius: 100%; margin: -10px 10px 0 10px;
  display: flex; align-items: center;
  /* 4: horizontal alignment */
}
.robot_pupil { width: 20px; height: 20px; background-color: black; }
.robot_mouth {
  width: 275px; height: 100px; background-color: black; margin-top: 80px; border-radius: 50px; border: 4px solid black;
  display: flex; align-items: center;
  /* 5: several rows, hide what sticks out, space around the teeth */
}
.robot_tooth { height: 46px; width: 30px; background-color: #fefbb8; border-left: 2px solid black; border-right: 2px solid black; }
` },
    solution: { html: robotHtml, css: `body { overflow: hidden; margin: 0; }
.robot {
  height: 100vh; width: 100vw; background: radial-gradient(#a6b4c4, #59798e);
  display: flex;
  flex-direction: column; justify-content: center; align-items: center;
}
.robot_eyes {
  width: 400px; height: 150px; border: 3px solid black; border-radius: 200px;
  display: flex;
  justify-content: center; align-items: center;
}
.robot_socket {
  width: 375px; height: 125px; border: 3px solid black; border-radius: 200px; background: black; overflow: hidden;
  display: flex;
  justify-content: center;
}
.robot_eye {
  height: 145px; width: 145px; background-color: #fefbb8; border-radius: 100%; margin: -10px 10px 0 10px;
  display: flex; align-items: center;
  justify-content: center;
}
.robot_pupil { width: 20px; height: 20px; background-color: black; }
.robot_mouth {
  width: 275px; height: 100px; background-color: black; margin-top: 80px; border-radius: 50px; border: 4px solid black;
  display: flex; align-items: center;
  flex-wrap: wrap; overflow: hidden; justify-content: space-around;
}
.robot_tooth { height: 46px; width: 30px; background-color: #fefbb8; border-left: 2px solid black; border-right: 2px solid black; }
` },
    lock: ["html"], tab: "css",
    hints: ["Start with 1. In a column, which property centres horizontally?", "The teeth stay on one line until you allow several lines.", "`overflow: hidden` cuts the corners of the teeth along the rounded border."],
    explain: ["Five nested containers, each with a simple job. In `.robot` the axes are swapped because of `column`: `justify-content` centres vertically and `align-items` horizontally.", "A tooth is 34px wide with its borders, so 8 of them need 272 of the 275px, and the ninth goes to the next line."],
    tests: [
      { name: "Eyes above the mouth, both centred", code: "const mid = s => box(s).left + box(s).width / 2; near(mid('.robot_eyes'), 450, 2, 'Middle of the eyes'); near(mid('.robot_mouth'), 450, 2, 'Middle of the mouth'); near(box('.robot_mouth').top - box('.robot_eyes').bottom, 80, 2, 'Distance from the eyes to the mouth'); near(box('.robot_eyes').top, 600 - box('.robot_mouth').bottom, 2, 'Equal space above and below the robot');" },
      { name: "The socket is in the middle of the eyes", code: "const a = box('.robot_eyes'), b = box('.robot_socket'); near(b.left - a.left, a.right - b.right, 2, 'Space left and right of the socket'); near(b.top - a.top, a.bottom - b.bottom, 2, 'Space above and below the socket');" },
      { name: "Eyes centred in the socket, pupils centred in the eyes", code: "const s = box('.robot_socket'), e = $$('.robot_eye').map(x => x.getBoundingClientRect()), p = $$('.robot_pupil').map(x => x.getBoundingClientRect()); near(e[0].left - s.left, s.right - e[1].right, 2, 'Space beside the two eyes'); p.forEach((q, i) => { near(q.left + 10, e[i].left + e[i].width / 2, 2, 'Horizontal middle of a pupil'); near(q.top + 10, e[i].top + e[i].height / 2, 2, 'Vertical middle of a pupil'); });" },
      { name: "Two rows of 8 teeth, and nothing sticks out", code: "const t = $$('.robot_tooth').map(x => Math.round(x.getBoundingClientRect().top)); eq(new Set(t).size, 2, 'Rows of teeth'); eq(t.filter(y => y === t[0]).length, 8, 'Teeth in the first row'); assert(css('.robot_mouth', 'overflow-x') !== 'visible', 'What sticks out of the mouth should be hidden.');" }
    ]
  },
  {
    id: "e12-5", title: "A gallery that wraps", lvl: 2, lesson: "l12",
    task: ["The seven posters must be readable on every screen.",
      "- Each `.poster` keeps its size of `150px` x `100px`.",
      "- There are `12px` between posters, in both directions.",
      "- What does not fit goes to the next line.",
      "- Every line is centred in `.gallery`, the last one too."],
    starter: { html: `<div class="gallery">\n  <div class="poster">1</div><div class="poster">2</div><div class="poster">3</div><div class="poster">4</div>\n  <div class="poster">5</div><div class="poster">6</div><div class="poster">7</div>\n</div>`, css: `body { margin: 0; }\n.gallery { display: flex; background: lightgray; }\n.poster { width: 150px; height: 100px; background: teal; color: white; }\n` },
    solution: { html: `<div class="gallery">\n  <div class="poster">1</div><div class="poster">2</div><div class="poster">3</div><div class="poster">4</div>\n  <div class="poster">5</div><div class="poster">6</div><div class="poster">7</div>\n</div>`, css: `body { margin: 0; }\n.gallery { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; background: lightgray; }\n.poster { width: 150px; height: 100px; background: teal; color: white; }\n` },
    lock: ["html"], tab: "css",
    hints: ["Without wrapping, items shrink. Which property allows several lines?", "Margins would also add space at the outer edges. Which property makes space only between items?"],
    explain: ["With `wrap`, the items keep their 150px. In a window of 900px, 5 fit: 5 x 150 + 4 x 12 = 798. The sixth would need 960.", "`justify-content` works on each line separately, so the last line is centred as well."],
    tests: [
      { name: "The posters keep their size", code: "$$('.poster').forEach(p => { near(p.getBoundingClientRect().width, 150, 1, 'Width of a poster'); near(p.getBoundingClientRect().height, 100, 1, 'Height of a poster'); });" },
      { name: "Large window: 5 posters, then 2", code: "const t = $$('.poster').map(p => Math.round(p.getBoundingClientRect().top)); eq([...new Set(t)].map(y => t.filter(z => z === y).length), [5, 2], 'Posters per line');" },
      { name: "Small window: 2 per line", width: 400, code: "const t = $$('.poster').map(p => Math.round(p.getBoundingClientRect().top)); eq([...new Set(t)].map(y => t.filter(z => z === y).length), [2, 2, 2, 1], 'Posters per line');" },
      { name: "12px between posters", code: "const p = $$('.poster').map(x => x.getBoundingClientRect()); near(p[1].left - p[0].right, 12, 1, 'Between two posters in a line'); near(p[5].top - p[0].bottom, 12, 1, 'Between two lines');" },
      { name: "Both lines are centred", code: "const g = box('.gallery'), p = $$('.poster').map(x => x.getBoundingClientRect()); near(p[0].left - g.left, g.right - p[4].right, 2, 'Space beside the first line'); near(p[5].left - g.left, g.right - p[6].right, 2, 'Space beside the last line');" }
    ]
  },
  // ---------------------------------------------------------------- l13 grid
  {
    id: "e13-1", title: "First grid: a title and a side column", lvl: 1, lesson: "l13",
    task: ["Make a grid of **3 columns of 100px** with `10px` between rows and columns.",
      "- `.title` covers all three columns of the first row.",
      "- `.side` is in column 1 and covers rows 2 and 3.",
      "- The boxes A, B, C, D fill the remaining cells in this order."],
    starter: { html: `<div class="grid">\n  <div class="title">title</div>\n  <div class="side">side</div>\n  <div>A</div><div>B</div><div>C</div><div>D</div>\n</div>`, css: `.grid div { background: khaki; padding: 10px; }\n` },
    solution: { html: `<div class="grid">\n  <div class="title">title</div>\n  <div class="side">side</div>\n  <div>A</div><div>B</div><div>C</div><div>D</div>\n</div>`, css: `.grid { display: grid; grid-template-columns: repeat(3, 100px); gap: 10px; }\n.grid div { background: khaki; padding: 10px; }\n.title { grid-column: 1 / 4; }\n.side { grid-column: 1; grid-row: 2 / 4; }\n` },
    lock: ["html"], tab: "css",
    hints: ["The columns and the gap go on `.grid`, the places on the children.", "Three columns have four lines. From which line to which line does the title go?"],
    explain: ["`1 / 4` runs from the first to the fourth line. `1 / -1` is the same here. The boxes without a place fill the free cells row by row, around the side column."],
    tests: [
      { name: "3 columns of 100px, gaps of 10px", code: "eq(css('.grid', 'grid-template-columns'), '100px 100px 100px', 'Columns'); eq(css('.grid', 'column-gap'), '10px', 'Space between columns'); eq(css('.grid', 'row-gap'), '10px', 'Space between rows');" },
      { name: "The title covers the full width", code: "near(box('.title').width, 320, 1, 'Width of the title');" },
      { name: "The side column covers two rows", code: "const s = box('.side'), k = $$('.grid div').map(x => x.getBoundingClientRect()); near(s.width, 100, 1, 'Width of .side'); near(s.top, k[2].top, 1, 'Top of .side and of A'); near(s.bottom, k[5].bottom, 1, 'Bottom of .side and of D');" },
      { name: "A, B, C, D are in the right cells", code: "const g = box('.grid'), k = $$('.grid div').slice(2).map(x => Math.round(x.getBoundingClientRect().left - g.left)); eq(k, [110, 220, 110, 220], 'Left edges of A, B, C, D');" }
    ]
  },
  {
    id: "e13-2", title: "The page plan with grid", lvl: 2, lesson: "l13", src: "Lab 4, 3",
    task: ["Complete the lab page with grid.",
      "- The body has three rows: `header`, `main`, `footer`. `main` is **5 times** as high as each of the other two, and together they fill the window.",
      "- `main` is a grid too, with three columns: `nav`, `article`, `aside`. `article` is **4 times** as wide as each of the other two.",
      "- There are no gaps."],
    starter: { html: pageHtml, css: `body { display: grid; min-height: 100vh; margin: 0; }\nmain { display: grid; }\n\nheader { background: #CDF0EA; }\nnav, aside { background: #FAF4B7; }\narticle { background: #F9F9F9; }\nfooter { background: #F6C6EA; }\n` },
    solution: { html: pageHtml, css: `body { display: grid; min-height: 100vh; margin: 0; grid-template-rows: 1fr 5fr 1fr; }\nmain { display: grid; grid-template-columns: 1fr 4fr 1fr; }\n\nheader { background: #CDF0EA; }\nnav, aside { background: #FAF4B7; }\narticle { background: #F9F9F9; }\nfooter { background: #F6C6EA; }\n` },
    lock: ["html"], tab: "css",
    hints: ["\"5 times as high\" calls for the unit `fr`.", "Two lines are enough. You do not have to use `grid-template-areas`, because the HTML is already in the right order."],
    explain: ["The lab file uses `grid-template-areas` as well. It is only needed when the order differs from the HTML or a box covers several cells:",
      "    #norun", "    #css", "    body { grid-template-rows: 1fr 5fr 1fr; grid-template-areas: \"header\" \"main\" \"footer\"; }", "    header { grid-area: header; }",
      "The rows can share the free height because `min-height: 100vh` gives the body some."],
    tests: [
      { name: "Three rows in the proportion 1 : 5 : 1", code: "const h = box('header'), m = box('main'), f = box('footer'); near(h.height, 600 / 7, 2, 'Height of the header'); near(m.height, 3000 / 7, 2, 'Height of main'); near(f.height, 600 / 7, 2, 'Height of the footer'); near(f.bottom, 600, 2, 'Bottom of the footer');" },
      { name: "Three columns in the proportion 1 : 4 : 1", code: "near(box('nav').width, 150, 2, 'Width of nav'); near(box('article').width, 600, 2, 'Width of article'); near(box('aside').width, 150, 2, 'Width of aside'); near(box('aside').left, 750, 2, 'Left edge of aside'); near(box('nav').top, box('article').top, 1, 'nav and article should be side by side');" },
      { name: "The proportions stay in a smaller window", width: 600, height: 420, code: "near(box('article').width, 400, 2, 'Width of article'); near(box('main').height, 300, 2, 'Height of main');" }
    ]
  },
  {
    id: "e13-3", title: "Nine squares, numbered downwards", lvl: 2, lesson: "l13", src: "Older exam, series 14, variant B, P1",
    task: ["An older paper of the faculty: a `div` with the class `box` contains nine divs with the numbers 1 to 9.",
      "- `.box` is half as high as the window and a third as wide, with a border of `2px solid black`.",
      "- The numbers run **down** the columns: 1, 2, 3 in the first column, 4, 5, 6 in the second, 7, 8, 9 in the third. All nine cells are equally large and fill the box.",
      "- Even divs: background `black`, text `white`. Odd divs: background `yellow`, text `blue`."],
    starter: { html: chessHtml, css: `body { margin: 0; }\n` },
    solution: { html: chessHtml, css: `body { margin: 0; }\n.box {\n  height: 50vh;\n  width: 33.33vw;\n  border: 2px solid black;\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  grid-template-rows: 1fr 1fr 1fr;\n  grid-auto-flow: column;\n}\n.box div:nth-child(even) { background: black; color: white; }\n.box div:nth-child(odd) { background: yellow; color: blue; }\n` },
    lock: ["html"], tab: "css",
    hints: ["Which unit measures the height of the window?", "`grid-auto-flow: column` fills the grid column by column. It needs to know how many rows there are.", "`:nth-child(even)` and `:nth-child(odd)`."],
    explain: ["Without `grid-template-rows`, the column flow would put all nine divs in a single row, because nothing says where a column ends.",
      "`grid-auto-flow` is not on the slides. With slide material only, you can place the divs one by one, for example `grid-column: 2; grid-row: 1` for number 4.",
      "A multicolumn text (`column-count: 3`) with divs a third of the height would also run downwards."],
    tests: [
      { name: "The box: half the height, a third of the width, black border", code: "const b = box('.box'); near(b.height, 300, 5, 'Height of the box'); near(b.width, 300, 5, 'Width of the box'); eq(css('.box', 'border-top-style'), 'solid', 'Border style'); eq(css('.box', 'border-top-width'), '2px', 'Border width'); eq(css('.box', 'border-top-color'), rgb('black'), 'Border colour');" },
      { name: "The numbers run down the columns", code: "const d = $$('.box div').map(x => x.getBoundingClientRect()); [[0, 1, 2], [3, 4, 5], [6, 7, 8]].forEach((c, i) => { near(d[c[0]].left, d[c[2]].left, 1, 'Numbers ' + (i * 3 + 1) + ' and ' + (i * 3 + 3) + ' should be in one column'); assert(d[c[0]].top < d[c[1]].top && d[c[1]].top < d[c[2]].top, 'Column ' + (i + 1) + ' should run downwards.'); }); near(d[0].top, d[6].top, 1, '1 and 7 should be in one row'); assert(d[0].left < d[3].left && d[3].left < d[6].left, 'The columns should go from left to right.');" },
      { name: "Nine equal cells", code: "$$('.box div').forEach(x => { const r = x.getBoundingClientRect(); near(r.width, 99, 3, 'Width of a cell'); near(r.height, 99, 3, 'Height of a cell'); });" },
      { name: "The colours alternate", code: "$$('.box div').forEach((x, i) => { const even = i % 2; eq(css(x, 'background-color'), rgb(even ? 'black' : 'yellow'), 'Background of ' + (i + 1)); eq(css(x, 'color'), rgb(even ? 'white' : 'blue'), 'Text colour of ' + (i + 1)); });" }
    ]
  },
  {
    id: "e13-4", title: "A grid inside a grid", lvl: 2, lesson: "l13", src: "Model paper 2023, 1",
    task: ["The first question of the official model paper. The HTML is given here, you write the CSS:",
      "- `#wrapper`: two columns of `150px`, `10px` between rows and columns.",
      "- The four outer divs (`#A`, `#B`, `#C`, `#D`): background `black`, text `white`, padding `20px`, border `2px dashed white`.",
      "- `#D` contains a second grid with two equally wide columns, also with `10px` between rows and columns. `#E` covers both of its columns, `#F` and `#G` are under it, side by side.",
      "- `#E`, `#F`, `#G`: background `pink`, text `black`, padding `10px`, **no border**.",
      "The columns must measure `150px` including padding and border."],
    starter: { html: `<div id="wrapper">\n  <div id="A">A</div>\n  <div id="B">B</div>\n  <div id="C">C</div>\n  <div id="D">\n    <div id="E">E</div>\n    <div id="F">F</div>\n    <div id="G">G</div>\n  </div>\n</div>`, css: `#wrapper {\n\n}\n` },
    solution: { html: `<div id="wrapper">\n  <div id="A">A</div>\n  <div id="B">B</div>\n  <div id="C">C</div>\n  <div id="D">\n    <div id="E">E</div>\n    <div id="F">F</div>\n    <div id="G">G</div>\n  </div>\n</div>`, css: `#wrapper {\n  display: grid;\n  grid-template-columns: 150px 150px;\n  gap: 10px;\n}\n#wrapper > div {\n  background: black;\n  color: white;\n  padding: 20px;\n  border: 2px dashed white;\n}\n#D {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n#D > div {\n  background: pink;\n  color: black;\n  padding: 10px;\n}\n#E { grid-column: 1 / 3; }\n` },
    lock: ["html"], tab: "css",
    hints: ["`#wrapper div` would also hit E, F and G. `#wrapper > div` takes only the direct children.", "`#D` is an item of the outer grid and at the same time the container of the inner one."],
    explain: ["The key is the child selector `>`. With `#wrapper div`, the inner boxes would get the border and the black background too, and you would have to undo all of it.", "A stretched grid item fits its column together with its padding and border, so no `box-sizing` is needed here."],
    tests: [
      { name: "Outer grid: two columns of 150px, gaps of 10px", code: "eq(css('#wrapper', 'grid-template-columns'), '150px 150px', 'Columns'); const a = box('#A'), b = box('#B'), c = box('#C'), d = box('#D'); near(a.width, 150, 1, 'Width of A'); near(b.left - a.right, 10, 1, 'Space between A and B'); near(c.top - a.bottom, 10, 1, 'Space between A and C'); near(d.left, b.left, 1, 'D should be under B'); near(d.top, c.top, 1, 'D should be beside C');" },
      { name: "Style of the outer divs", code: "['#A', '#B', '#C', '#D'].forEach(s => { eq(css(s, 'background-color'), rgb('black'), 'Background of ' + s); eq(css(s, 'color'), rgb('white'), 'Text colour of ' + s); eq(css(s, 'padding-left'), '20px', 'Padding of ' + s); eq(css(s, 'border-top-style'), 'dashed', 'Border style of ' + s); eq(css(s, 'border-top-width'), '2px', 'Border width of ' + s); eq(css(s, 'border-top-color'), rgb('white'), 'Border colour of ' + s); });" },
      { name: "Inner grid: E above, F and G side by side", code: "const e = box('#E'), f = box('#F'), g = box('#G'); near(e.width, g.right - f.left, 1, 'E should be as wide as F and G together'); near(f.top, g.top, 1, 'F and G should be in one row'); near(f.width, g.width, 1, 'F and G should be equally wide'); near(g.left - f.right, 10, 1, 'Space between F and G'); near(f.top - e.bottom, 10, 1, 'Space between E and F');" },
      { name: "Style of the inner divs", code: "['#E', '#F', '#G'].forEach(s => { eq(css(s, 'background-color'), rgb('pink'), 'Background of ' + s); eq(css(s, 'color'), rgb('black'), 'Text colour of ' + s); eq(css(s, 'padding-left'), '10px', 'Padding of ' + s); eq(parseFloat(css(s, 'border-top-width')), 0, 'Border width of ' + s); });" }
    ]
  },
  {
    id: "e13-5", title: "The bird", lvl: 3, lesson: "l13", src: "Exam 27 January 2025, 1",
    task: ["Question 1 of the paper, with the classes already in the HTML. Try it without looking at the lesson.",
      "- Five columns of `80px`, `4px` between rows and columns.",
      "- `.beak`: column 1, row 2. `.head`: columns 2 and 3, rows 1 and 2.",
      "- `.neck1`: column 3, row 3. `.neck2`: column 3, row 4.",
      "- `.body`: columns 3 to 5, rows 5 and 6. `.leg`: column 4, row 7.",
      "- All divs inside the container: padding `26px`, text centred horizontally, black text, border `3px dotted Indigo`, background `#fbec5d`.",
      "- `.beak` and `.leg` have the background `DarkOrange`.",
      "- `.circle` has the background `Ivory`, no border, and is round (`border-radius: 50%`)."],
    starter: { html: birdHtml, css: `body { background: lightsteelblue; }\n` },
    solution: { html: birdHtml, css: `body { background: lightsteelblue; }
.container {
  display: grid;
  grid-template-columns: repeat(5, 80px);
  gap: 4px;
}
.container div {
  padding: 26px;
  text-align: center;
  color: black;
  border: 3px dotted indigo;
  background: #fbec5d;
}
.beak { grid-column: 1; grid-row: 2; }
.head { grid-column: 2 / 4; grid-row: 1 / 3; }
.neck1 { grid-column: 3; grid-row: 3; }
.neck2 { grid-column: 3; grid-row: 4; }
.body { grid-column: 3 / 6; grid-row: 5 / 7; }
.leg { grid-column: 4; grid-row: 7; }

.container .beak, .container .leg { background: darkorange; }
.container .circle { background: ivory; border: none; border-radius: 50%; }
` },
    lock: ["html"], tab: "css",
    hints: ["Columns 3 to 5 end at line 6.", "The common style goes in `.container div`. For the exceptions you need a selector that is at least as strong, for example `.container .beak`."],
    explain: ["Many solutions lose points at one place: `.beak { background: darkorange; }` has the specificity (0,1,0) and loses against `.container div` with (0,1,1). `.container .beak` has (0,2,0) and wins. The order of the rules does not help here.",
      "The grid properties in `.beak` are not affected, because `.container div` does not set them."],
    tests: [
      { name: "Five columns of 80px, gaps of 4px", code: "eq(css('.container', 'grid-template-columns'), '80px 80px 80px 80px 80px', 'Columns'); eq(css('.container', 'column-gap'), '4px', 'Space between columns'); eq(css('.container', 'row-gap'), '4px', 'Space between rows');" },
      { name: "Every box covers the right columns", code: "const x = box('.container').left, want = { beak: [0, 80], head: [84, 248], neck1: [168, 248], neck2: [168, 248], body: [168, 416], leg: [252, 332] }; for (const k in want) { near(box('.' + k).left - x, want[k][0], 1, 'Left edge of .' + k); near(box('.' + k).right - x, want[k][1], 1, 'Right edge of .' + k); }" },
      { name: "Every box covers the right rows", code: "const b = k => box('.' + k); assert(b('head').top < b('beak').top - 5, 'The head should start one row above the beak.'); near(b('head').bottom, b('beak').bottom, 1, 'Head and beak should end on the same line'); near(b('neck1').top - b('head').bottom, 4, 1, 'Space between the head and .neck1'); near(b('neck2').top - b('neck1').bottom, 4, 1, 'Space between .neck1 and .neck2'); near(b('body').top - b('neck2').bottom, 4, 1, 'Space between .neck2 and .body'); near(b('leg').top - b('body').bottom, 4, 1, 'Space between .body and .leg');" },
      { name: "Padding, border and centred text", code: "['.beak', '.head', '.neck1', '.neck2', '.body', '.leg'].forEach(s => { eq(css(s, 'padding-left'), '26px', 'Padding of ' + s); eq(css(s, 'border-top-style'), 'dotted', 'Border style of ' + s); eq(css(s, 'border-top-width'), '3px', 'Border width of ' + s); eq(css(s, 'border-top-color'), rgb('indigo'), 'Border colour of ' + s); }); ['.beak', '.neck1', '.neck2', '.body', '.leg'].forEach(s => { const r = document.createRange(); r.selectNodeContents($(s)); const t = r.getBoundingClientRect(), b = box(s); near(t.left + t.width / 2, b.left + b.width / 2, 2, 'Middle of the text in ' + s); });" },
      { name: "The colours", code: "['.head', '.neck1', '.neck2', '.body'].forEach(s => eq(css(s, 'background-color'), rgb('#fbec5d'), 'Background of ' + s)); ['.beak', '.leg'].forEach(s => eq(css(s, 'background-color'), rgb('darkorange'), 'Background of ' + s));" },
      { name: "The circle", code: "eq(css('.circle', 'background-color'), rgb('ivory'), 'Background of the circle'); eq(parseFloat(css('.circle', 'border-top-width')), 0, 'Border width of the circle'); eq(css('.circle', 'border-top-left-radius'), '50%', 'border-radius of the circle');" }
    ]
  },
  {
    id: "e13-6", title: "The helmet, HTML and CSS", lvl: 3, lesson: "l13", src: "Exam 28 January 2025, 1",
    task: ["Now you write the HTML as well, as in the real exam. Inside `<div class=\"container\">` there are five divs with the classes `top`, `face`, `left`, `mid` and `right`. Inside `.face` there are two divs with the class `circle`. That makes the 7 divs of the paper.",
      "- Texts: `.top` contains `@`, `.mid` and both circles contain `O`, `.left` and `.right` are empty.",
      "- Five columns of `55px`, `5px` between rows and columns. The fourth row is `25px` high, the first three fit their content.",
      "- `.top`: row 1, all columns. `.face`: row 2, all columns.",
      "- Row 3: `.left` in column 1, `.mid` in columns 2 to 4, `.right` in column 5. `.left` and `.right` also cover row 4.",
      "- All divs: padding `25px`, text centred, black text. The five boxes have a border `8px dotted DarkGoldenrod` and the background `Gold`, only `.mid` has the background `DarkGoldenrod`.",
      "- The circles stand side by side, have no border, the background `AntiqueWhite` and `border-radius: 50%`."],
    starter: { html: `<div class="container">\n\n</div>`, css: `body { background: mediumorchid; }\n` },
    solution: { html: `<div class="container">
  <div class="top">@</div>
  <div class="face">
    <div class="circle">O</div>
    <div class="circle">O</div>
  </div>
  <div class="left"></div>
  <div class="mid">O</div>
  <div class="right"></div>
</div>`, css: `body { background: mediumorchid; }
.container {
  display: grid;
  grid-template-columns: repeat(5, 55px);
  grid-template-rows: auto auto auto 25px;
  gap: 5px;
}
.container div {
  padding: 25px;
  text-align: center;
  color: black;
  background: gold;
  border: 8px dotted darkgoldenrod;
}
.top { grid-column: 1 / 6; grid-row: 1; }
.face { grid-column: 1 / 6; grid-row: 2; display: flex; justify-content: center; gap: 25px; }
.left { grid-column: 1; grid-row: 3 / 5; }
.mid { grid-column: 2 / 5; grid-row: 3; }
.right { grid-column: 5; grid-row: 3 / 5; }

.container .mid { background: darkgoldenrod; }
.container .circle { border: none; border-radius: 50%; background: antiquewhite; }
` },
    tab: "html",
    hints: ["Sketch the five column lines: 1 to 6. The top goes from 1 to 6.", "The circles are not grid items of the container. To put them side by side, make `.face` a flex container.", "Two rows for `.left` means `grid-row: 3 / 5`."],
    explain: ["A detail you can see in the official picture: `.left` and `.right` are wider than their column. Padding and border alone need 2 x 25 + 2 x 8 = 66px, and the column has 55. A box cannot be narrower than its padding and border, so it sticks out by 11px. That is what the paper's own numbers give, so do not \"repair\" it in the exam."],
    tests: [
      { name: "The HTML has the 7 divs with the right texts", code: "['top', 'face', 'left', 'mid', 'right'].forEach(k => assert($('.container > .' + k), 'There is no .' + k + ' directly in the container.')); eq($$('.container div').length, 7, 'Number of divs in the container'); eq($$('.face > .circle').length, 2, 'Circles in .face'); eq([text('.top'), text('.mid'), text('.left'), text('.right')], ['@', 'O', '', ''], 'Texts of .top, .mid, .left, .right'); $$('.circle').forEach(c => eq(text(c), 'O', 'Text of a circle'));" },
      { name: "Five columns of 55px, gaps of 5px", code: "eq(css('.container', 'grid-template-columns'), '55px 55px 55px 55px 55px', 'Columns'); eq(css('.container', 'column-gap'), '5px', 'Space between columns'); eq(css('.container', 'row-gap'), '5px', 'Space between rows');" },
      { name: "Every box starts in the right column", code: "const x = box('.container').left, L = { top: 0, face: 0, left: 0, mid: 60, right: 240 }; for (const k in L) near(box('.' + k).left - x, L[k], 1, 'Left edge of .' + k); near(box('.top').width, 295, 1, 'Width of .top'); near(box('.face').width, 295, 1, 'Width of .face'); near(box('.mid').width, 175, 1, 'Width of .mid');" },
      { name: "Every box is in the right rows", code: "const b = k => box('.' + k); near(b('face').top - b('top').bottom, 5, 1, 'Space between .top and .face'); ['left', 'mid', 'right'].forEach(k => near(b(k).top - b('face').bottom, 5, 1, 'Space between .face and .' + k)); near(b('left').bottom - b('mid').bottom, 30, 1, '.left should end 30px below .mid (gap and fourth row)'); near(b('right').bottom, b('left').bottom, 1, '.left and .right should end on the same line');" },
      { name: "Padding, borders and colours", code: "['.top', '.face', '.left', '.mid', '.right'].forEach(s => { eq(css(s, 'padding-left'), '25px', 'Padding of ' + s); eq(css(s, 'border-top-style'), 'dotted', 'Border style of ' + s); eq(css(s, 'border-top-width'), '8px', 'Border width of ' + s); eq(css(s, 'border-top-color'), rgb('darkgoldenrod'), 'Border colour of ' + s); eq(css(s, 'background-color'), rgb(s === '.mid' ? 'darkgoldenrod' : 'gold'), 'Background of ' + s); });" },
      { name: "Two circles side by side", code: "const c = $$('.circle'), r = c.map(x => x.getBoundingClientRect()); near(r[0].top, r[1].top, 1, 'The circles should be at the same height'); assert(r[1].left >= r[0].right, 'The second circle should be to the right of the first.'); c.forEach(x => { eq(css(x, 'background-color'), rgb('antiquewhite'), 'Background of a circle'); eq(parseFloat(css(x, 'border-top-width')), 0, 'Border width of a circle'); eq(css(x, 'border-top-left-radius'), '50%', 'border-radius of a circle'); });" }
    ]
  },
  // ---------------------------------------------------------------- l14 media queries
  {
    id: "e14-1", title: "Three widths, three colours", lvl: 1, lesson: "l14",
    task: ["Change the background of the `body` with the width of the window:",
      "- below `500px`: `khaki`",
      "- from `500px` to `800px`, both included: `lightblue`",
      "- above `800px` (from `801px`): `tomato`"],
    starter: { html: `<p>Resize me.</p>`, css: `body { background-color: khaki; }\n` },
    solution: { html: `<p>Resize me.</p>`, css: `body { background-color: khaki; }\n@media (min-width: 500px) and (max-width: 800px) {\n  body { background-color: lightblue; }\n}\n@media (min-width: 801px) {\n  body { background-color: tomato; }\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["`min-width: 500px` means 500 or more.", "The two conditions of the middle range are joined with `and`."],
    explain: ["The normal rule covers everything that no media query changes, so khaki needs no condition. The limits themselves are included in `min-width` and `max-width`, therefore the last query starts at 801."],
    tests: [
      { name: "499px: khaki", width: 499, code: "eq(css('body', 'background-color'), rgb('khaki'), 'Background at 499px');" },
      { name: "500px: lightblue", width: 500, code: "eq(css('body', 'background-color'), rgb('lightblue'), 'Background at 500px');" },
      { name: "800px: lightblue", width: 800, code: "eq(css('body', 'background-color'), rgb('lightblue'), 'Background at 800px');" },
      { name: "801px: tomato", width: 801, code: "eq(css('body', 'background-color'), rgb('tomato'), 'Background at 801px');" }
    ]
  },
  {
    id: "e14-2", title: "An image that stays in its frame", lvl: 1, lesson: "l14",
    task: ["Both images are in frames that take half of the window. The large one sticks out.",
      "- An image is never wider than its frame.",
      "- An image that fits is **not** enlarged.",
      "- The proportions stay right: the large image is twice as wide as high.",
      "One rule for `img` is enough."],
    starter: { html: `<div class="frame"><img id="large" alt="blue" width="800" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='steelblue'/%3E%3C/svg%3E"></div>\n<div class="frame"><img id="small" alt="orange" width="100" height="50" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='50'%3E%3Crect width='100' height='50' fill='orange'/%3E%3C/svg%3E"></div>`, css: `body { margin: 0; }\n.frame { width: 50vw; background: lightgray; margin-bottom: 10px; }\n` },
    solution: { html: `<div class="frame"><img id="large" alt="blue" width="800" height="400" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='steelblue'/%3E%3C/svg%3E"></div>\n<div class="frame"><img id="small" alt="orange" width="100" height="50" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='50'%3E%3Crect width='100' height='50' fill='orange'/%3E%3C/svg%3E"></div>`, css: `body { margin: 0; }\n.frame { width: 50vw; background: lightgray; margin-bottom: 10px; }\nimg { max-width: 100%; height: auto; }\n` },
    lock: ["html"], tab: "css",
    hints: ["You need an upper limit for the width, not a width.", "The HTML gives a fixed height of 400. Which value lets the browser compute it?"],
    explain: ["`width: 100%` would also pull the small image up to the width of the frame. Without `height: auto`, the height attribute would stay at 400px and the image would look squeezed."],
    tests: [
      { name: "The large image fits its frame", code: "near(box('#large').width, 450, 1, 'Width of the large image');" },
      { name: "The proportions are right", code: "near(box('#large').height, 225, 1, 'Height of the large image');" },
      { name: "The small image is not enlarged", code: "near(box('#small').width, 100, 1, 'Width of the small image'); near(box('#small').height, 50, 1, 'Height of the small image');" },
      { name: "It works in a small window", width: 300, code: "near(box('#large').width, 150, 1, 'Width of the large image'); near(box('#large').height, 75, 1, 'Height of the large image');" }
    ]
  },
  {
    id: "e14-3", title: "A media query that does nothing", lvl: 2, lesson: "l14",
    task: ["In windows of at most `600px` the menu should be a column (`flex-direction: column`) and the links should have the background `gold`. In larger windows it should be a row with `lightgray` links. The author wrote a media query, but it does not work. There are **two** mistakes. Repair the CSS."],
    starter: { html: `<nav><a href="#a">Home</a><a href="#b">Labs</a><a href="#c">Exams</a></nav>`, css: `@media (min-width: 600px) {\n  nav { flex-direction: column; }\n  nav a { background: gold; }\n}\n\nnav { display: flex; flex-direction: row; gap: 8px; }\nnav a { background: lightgray; padding: 8px; }\n` },
    solution: { html: `<nav><a href="#a">Home</a><a href="#b">Labs</a><a href="#c">Exams</a></nav>`, css: `nav { display: flex; flex-direction: row; gap: 8px; }\nnav a { background: lightgray; padding: 8px; }\n\n@media (max-width: 600px) {\n  nav { flex-direction: column; }\n  nav a { background: gold; }\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["Read the condition aloud: \"at least\" or \"at most\"?", "When the condition is right, the rules still lose. Which of two equally strong rules wins?"],
    explain: ["`min-width: 600px` is true for the **large** windows. And a media query adds no specificity: `nav a` inside and outside are equally strong, so the later one wins. That is why media queries go at the end."],
    tests: [
      { name: "400px: a column with gold links", width: 400, code: "eq(css('nav', 'flex-direction'), 'column', 'Direction of the menu'); eq(css('nav a', 'background-color'), rgb('gold'), 'Background of a link');" },
      { name: "600px still counts as small", width: 600, code: "eq(css('nav', 'flex-direction'), 'column', 'Direction of the menu'); eq(css('nav a', 'background-color'), rgb('gold'), 'Background of a link');" },
      { name: "900px: a row with grey links", code: "eq(css('nav', 'flex-direction'), 'row', 'Direction of the menu'); eq(css('nav a', 'background-color'), rgb('lightgray'), 'Background of a link');" }
    ]
  },
  {
    id: "e14-4", title: "The bird on a small screen", lvl: 2, lesson: "l14", src: "Exam 27 January 2025, 3",
    task: ["The bird is finished. Add the media query of question 3. For windows between `330px` and `620px` (both included):",
      "- the divs are no longer in the grid, but in the default format: one under another, each as wide as the container",
      "- the circle is half as wide as before, its height stays (use `transform`)",
      "In all other windows nothing changes."],
    starter: { html: birdHtml, css: `body { background: lightsteelblue; }
.container { display: grid; grid-template-columns: repeat(5, 80px); gap: 4px; }
.container div { padding: 26px; text-align: center; color: black; border: 3px dotted indigo; background: #fbec5d; }
.beak { grid-column: 1; grid-row: 2; }
.head { grid-column: 2 / 4; grid-row: 1 / 3; }
.neck1 { grid-column: 3; grid-row: 3; }
.neck2 { grid-column: 3; grid-row: 4; }
.body { grid-column: 3 / 6; grid-row: 5 / 7; }
.leg { grid-column: 4; grid-row: 7; }
.container .beak, .container .leg { background: darkorange; }
.container .circle { background: ivory; border: none; border-radius: 50%; }
` },
    solution: { html: birdHtml, css: `body { background: lightsteelblue; }
.container { display: grid; grid-template-columns: repeat(5, 80px); gap: 4px; }
.container div { padding: 26px; text-align: center; color: black; border: 3px dotted indigo; background: #fbec5d; }
.beak { grid-column: 1; grid-row: 2; }
.head { grid-column: 2 / 4; grid-row: 1 / 3; }
.neck1 { grid-column: 3; grid-row: 3; }
.neck2 { grid-column: 3; grid-row: 4; }
.body { grid-column: 3 / 6; grid-row: 5 / 7; }
.leg { grid-column: 4; grid-row: 7; }
.container .beak, .container .leg { background: darkorange; }
.container .circle { background: ivory; border: none; border-radius: 50%; }

@media (min-width: 330px) and (max-width: 620px) {
  .container { display: block; }
  .circle { transform: scaleX(0.5); }
}
` },
    lock: ["html"], tab: "css",
    hints: ["You do not have to undo every `grid-column`. What happens to them when the parent is no longer a grid?", "Only the width: `scaleX`."],
    explain: ["`display: block` on the container is enough. The children are blocks again and take the full width, and `grid-column`, `grid-row` and `gap` lose their meaning.", "`scaleX(0.5)` changes only the drawing. `width: 50%` would be a different thing: it would change the layout and move the circle to the left."],
    tests: [
      { name: "500px: one under another, full width", width: 500, code: "const c = box('.container'), k = [...$('.container').children].map(x => x.getBoundingClientRect()); k.forEach((r, i) => { near(r.width, c.width, 1, 'Width of div ' + (i + 1)); if (i) assert(r.top >= k[i - 1].bottom - 1, 'Div ' + (i + 1) + ' should be below the one before it.'); });" },
      { name: "500px: the circle is half as wide", width: 500, code: "const c = $('.circle'), r = c.getBoundingClientRect(); near(r.width, c.offsetWidth / 2, 1, 'Width of the circle'); near(r.height, c.offsetHeight, 1, 'Height of the circle');" },
      { name: "330px and 620px belong to the range (330)", width: 330, code: "near(box('.beak').width, box('.container').width, 1, 'Width of the beak at 330px');" },
      { name: "330px and 620px belong to the range (620)", width: 620, code: "near(box('.beak').width, box('.container').width, 1, 'Width of the beak at 620px');" },
      { name: "329px and 621px: still the bird (621)", width: 621, code: "eq(css('.container', 'display'), 'grid', 'display at 621px'); near(box('.beak').width, 80, 1, 'Width of the beak at 621px'); near(box('.circle').width, $('.circle').offsetWidth, 1, 'Width of the circle at 621px');" },
      { name: "329px and 621px: still the bird (329)", width: 329, code: "eq(css('.container', 'display'), 'grid', 'display at 329px');" }
    ]
  },
  {
    id: "e14-5", title: "Nine squares on a small screen", lvl: 2, lesson: "l14", src: "Older exam, series 14, variant B, P1",
    task: ["Continue the nine squares. For windows between `500px` and `800px`:",
      "- the nine divs are one under another, in the order 1 to 9, each as wide as the box inside its border",
      "- when the mouse is over an **even** div, it gets a border `3px dotted red` and its text becomes bold",
      "- this change is gradual and takes `3` seconds",
      "Outside this range nothing changes, also not with the mouse."],
    starter: { html: chessHtml, css: `body { margin: 0; }
.box {
  height: 50vh; width: 33.33vw; border: 2px solid black;
  display: grid; grid-template-columns: 1fr 1fr 1fr; grid-template-rows: 1fr 1fr 1fr; grid-auto-flow: column;
}
.box div:nth-child(even) { background: black; color: white; }
.box div:nth-child(odd) { background: yellow; color: blue; }
` },
    solution: { html: chessHtml, css: `body { margin: 0; }
.box {
  height: 50vh; width: 33.33vw; border: 2px solid black;
  display: grid; grid-template-columns: 1fr 1fr 1fr; grid-template-rows: 1fr 1fr 1fr; grid-auto-flow: column;
}
.box div:nth-child(even) { background: black; color: white; }
.box div:nth-child(odd) { background: yellow; color: blue; }

@media (min-width: 500px) and (max-width: 800px) {
  .box { display: block; }
  .box div:nth-child(even) { transition: 3s; }
  .box div:nth-child(even):hover { border: 3px dotted red; font-weight: bold; }
}
` },
    lock: ["html"], tab: "css",
    hints: ["A `:hover` rule can stand inside a media query like any other rule.", "Two pseudo-classes can follow each other: `:nth-child(even):hover`.", "Where does the `transition` go, so that it also works when the mouse leaves?"],
    explain: ["The colour and the width of the border and the weight of the font are numbers, so they can change gradually. The border **style** (from `none` to `dotted`) has no values in between and switches at once.", "The text becomes gradually bolder only if the font has several weights. The declaration is right in any case."],
    tests: [
      { name: "600px: nine full-width rows in order", width: 600, code: "const b = $('.box').clientWidth, d = $$('.box div').map(x => x.getBoundingClientRect()); d.forEach((r, i) => { near(r.width, b, 1, 'Width of div ' + (i + 1)); if (i) assert(r.top >= d[i - 1].bottom - 1, 'Div ' + (i + 1) + ' should be below div ' + i + '.'); });" },
      { name: "600px: border and bold text on an even div", width: 600, code: PRESS + "const s = '.box div:nth-child(4)'; press(s, ':hover'); eq(css(s, 'border-top-style'), 'dotted', 'Border style'); eq(css(s, 'border-top-width'), '3px', 'Border width'); eq(css(s, 'border-top-color'), rgb('red'), 'Border colour'); assert(+css(s, 'font-weight') >= 700, 'The text should become bold.');" },
      { name: "600px: nothing happens on an odd div", width: 600, code: PRESS + "const s = '.box div:nth-child(3)'; press(s, ':hover'); eq(parseFloat(css(s, 'border-top-width')), 0, 'Border width of an odd div'); assert(+css(s, 'font-weight') < 700, 'The text of an odd div should stay normal.');" },
      { name: "The change takes 3 seconds", width: 600, code: TRANS + "eq(trans('.box div:nth-child(2)', ['border']), 3, 'Duration of the transition for the border, in seconds'); eq(trans('.box div:nth-child(2)', ['font']), 3, 'Duration of the transition for the font weight, in seconds');" },
      { name: "900px: the old layout, no effect of the mouse", code: PRESS + "const s = '.box div:nth-child(4)'; near(box(s).top, box('.box div').top, 1, '4 should be beside 1'); press(s, ':hover'); eq(parseFloat(css(s, 'border-top-width')), 0, 'Border width at 900px');" }
    ]
  },
  {
    id: "e14-6", title: "The Ministry of Bees", lvl: 3, lesson: "l14", src: "Lab 5, 6",
    task: ["The page is made for phones. Add the versions for larger screens.",
      "- At **every** width, `.cards` is a grid with a gap of `1em` and as many equal columns as fit, each at least `16em` wide.",
      "- From `40em`: `.title` and `nav` are side by side in the `header`, the title at the left and the menu at the right end, centred vertically. The three menu entries are in one row.",
      "- From `80em`: `main` is a grid with `.sidebar` to the right of `article`. The article is **3 times** as wide as the sidebar, with a gap of `1em`."],
    starter: { html: `<header>
  <div class="title">The Ministry of Bees</div>
  <nav><ul><li><a href="#1">Birth of a Bee</a></li><li><a href="#2">Inside the Beehive</a></li><li><a href="#3">History of Hives</a></li></ul></nav>
</header>
<main>
  <article>
    <h1>Beehives</h1>
    <p>A beehive is a structure in which honey bees live and raise their young.</p>
    <ul class="cards">
      <li><h2>Ancient hives</h2><p>Bees were kept in hives in Egypt.</p></li>
      <li><h2>Mud hives</h2><p>Long cylinders of mud and straw.</p></li>
      <li><h2>Clay hives</h2><p>Common around the Mediterranean.</p></li>
      <li><h2>Skeps</h2><p>Baskets placed with the open end down.</p></li>
      <li><h2>Bee gums</h2><p>Sections of hollow trees.</p></li>
    </ul>
  </article>
  <aside class="sidebar"><p>Do you know why bees love hexagons?</p></aside>
</main>`, css: `* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, sans-serif; }
header { background: #fff00f; }
header ul { list-style: none; margin: 0; padding: 0; }
header a { display: block; padding: 0.5em 1em; color: black; text-decoration: none; }
.title { font-size: 150%; font-weight: bold; padding: 1em; }
main { padding: 0 1em; }
.cards { list-style: none; margin: 0; padding: 0; }
.cards li { border: 5px solid #fff00f; }
.sidebar { background: black; color: white; padding: 0.5em 1em; }

/* your code */
` },
    solution: { html: `<header>
  <div class="title">The Ministry of Bees</div>
  <nav><ul><li><a href="#1">Birth of a Bee</a></li><li><a href="#2">Inside the Beehive</a></li><li><a href="#3">History of Hives</a></li></ul></nav>
</header>
<main>
  <article>
    <h1>Beehives</h1>
    <p>A beehive is a structure in which honey bees live and raise their young.</p>
    <ul class="cards">
      <li><h2>Ancient hives</h2><p>Bees were kept in hives in Egypt.</p></li>
      <li><h2>Mud hives</h2><p>Long cylinders of mud and straw.</p></li>
      <li><h2>Clay hives</h2><p>Common around the Mediterranean.</p></li>
      <li><h2>Skeps</h2><p>Baskets placed with the open end down.</p></li>
      <li><h2>Bee gums</h2><p>Sections of hollow trees.</p></li>
    </ul>
  </article>
  <aside class="sidebar"><p>Do you know why bees love hexagons?</p></aside>
</main>`, css: `* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, sans-serif; }
header { background: #fff00f; }
header ul { list-style: none; margin: 0; padding: 0; }
header a { display: block; padding: 0.5em 1em; color: black; text-decoration: none; }
.title { font-size: 150%; font-weight: bold; padding: 1em; }
main { padding: 0 1em; }
.cards { list-style: none; margin: 0; padding: 0; }
.cards li { border: 5px solid #fff00f; }
.sidebar { background: black; color: white; padding: 0.5em 1em; }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16em, 1fr));
  gap: 1em;
}
@media (min-width: 40em) {
  header { display: flex; justify-content: space-between; align-items: center; }
  header ul { display: flex; }
}
@media (min-width: 80em) {
  main { display: grid; grid-template-columns: 3fr 1fr; gap: 1em; }
}
` },
    lock: ["html"], tab: "css",
    hints: ["\"As many as fit, at least 16em\": `repeat(auto-fill, minmax(16em, 1fr))`.", "In a media query, `40em` is 40 x 16 = 640px.", "The 80em rules are added to the 40em rules, both conditions are true on a large screen."],
    explain: ["The normal rules are for the phone, and each `min-width` query only adds something. This is called mobile first.", "The cards need no media query at all: at 1em = 16px a column is at least 256px, so a window of 400px has one column and one of 900px has three."],
    tests: [
      { name: "400px: everything in one column", width: 400, code: "const c = $$('.cards li').map(x => x.getBoundingClientRect()); near(c[1].left, c[0].left, 1, 'The cards should be one under another'); near(c[1].top - c[0].bottom, 16, 1, 'Space between two cards'); assert(box('nav').top >= box('.title').bottom - 1, 'The menu should be below the title.');" },
      { name: "900px: three cards in a row", code: "const c = $$('.cards li').map(x => x.getBoundingClientRect()); near(c[2].top, c[0].top, 1, 'The first three cards should be in one row'); assert(c[3].top > c[0].top + 5, 'The fourth card should be in the next row.'); near(c[1].left - c[0].right, 16, 1, 'Space between two cards'); near(c[0].width, c[2].width, 1, 'The cards should be equally wide');" },
      { name: "900px: title and menu side by side", code: "const h = box('header'), t = box('.title'), n = box('nav'); near(t.left, h.left, 2, 'Left edge of the title'); near(n.right, h.right, 2, 'Right edge of the menu'); near(t.top + t.height / 2, n.top + n.height / 2, 2, 'Title and menu should be centred on one line'); const l = $$('nav li').map(x => x.getBoundingClientRect()); near(l[0].top, l[2].top, 1, 'The menu entries should be in one row'); assert(box('.sidebar').top >= box('article').bottom - 1, 'The sidebar should still be below the article.');" },
      { name: "The first change comes exactly at 640px", width: 639, code: "assert(box('nav').top >= box('.title').bottom - 1, 'At 639px the menu should still be below the title.');" },
      { name: "1400px: sidebar beside the article, 3 : 1", width: 1400, code: "const a = box('article'), s = box('.sidebar'); near(s.top, a.top, 1, 'Article and sidebar should start at the same height'); near(s.left - a.right, 16, 1, 'Space between article and sidebar'); near(a.width / s.width, 3, 0.05, 'Article width divided by sidebar width');" }
    ]
  },
  // ---------------------------------------------------------------- l15 transforms and transitions
  {
    id: "e15-1", title: "The circle that shrinks", lvl: 1, lesson: "l15", src: "Exam 28 January 2025, 2",
    task: ["While the mouse button is held down on a `.circle`:",
      "- background and text become `red`",
      "- the circle shrinks to **a third** of its size (use `transform`)",
      "- the shrinking is gradual and takes `0.45` seconds, both when the button goes down and when it is released"],
    starter: { html: `<div class="face"><div class="circle">O</div><div class="circle">O</div></div>`, css: `.face { display: flex; justify-content: center; gap: 25px; padding: 40px; background: gold; }\n.circle { padding: 25px; border-radius: 50%; background: antiquewhite; }\n` },
    solution: { html: `<div class="face"><div class="circle">O</div><div class="circle">O</div></div>`, css: `.face { display: flex; justify-content: center; gap: 25px; padding: 40px; background: gold; }\n.circle { padding: 25px; border-radius: 50%; background: antiquewhite; transition: transform 0.45s; }\n.circle:active { background: red; color: red; transform: scale(0.33); }\n` },
    lock: ["html"], tab: "css",
    hints: ["\"While the mouse button is held down\" is the pseudo-class `:active`.", "A third is about 0.33.", "In which rule does the `transition` work in both directions?"],
    explain: ["`transition` stands in the normal rule, so it also applies on release. `transition: 0.45s` is right too: then the colours change gradually as well."],
    tests: [
      { name: "The circle becomes red, with red text", code: PRESS + "press('.circle', ':active'); eq(css('.circle', 'background-color'), rgb('red'), 'Background while pressed'); eq(css('.circle', 'color'), rgb('red'), 'Text colour while pressed');" },
      { name: "It shrinks to a third", code: PRESS + "const w = box('.circle').width, h = box('.circle').height; press('.circle', ':active'); near(box('.circle').width / w, 1 / 3, 0.02, 'Width compared with before'); near(box('.circle').height / h, 1 / 3, 0.02, 'Height compared with before');" },
      { name: "The transition takes 0.45s and also works on release", code: TRANS + "eq(trans('.circle', ['transform', 'scale']), 0.45, 'Duration of the transition in the normal rule, in seconds');" },
      { name: "Without the mouse nothing changes, and the other circle stays", code: PRESS + "eq(css('.circle', 'background-color'), rgb('antiquewhite'), 'Normal background'); const o = $$('.circle')[1], w = o.getBoundingClientRect().width; press('.circle', ':active'); near(o.getBoundingClientRect().width, w, 0.5, 'Width of the other circle');" }
    ]
  },
  {
    id: "e15-2", title: "A photo that lifts", lvl: 1, lesson: "l15",
    task: ["When the mouse is over `.photo`:",
      "- it turns by `5` degrees **counter-clockwise**",
      "- and at the same time becomes `1.2` times larger",
      "- gradually, in `0.5` seconds, in both directions"],
    starter: { html: `<div class="photo">sea</div>`, css: `.photo { width: 160px; height: 120px; margin: 60px; background: linear-gradient(skyblue, navy); color: white; }\n` },
    solution: { html: `<div class="photo">sea</div>`, css: `.photo { width: 160px; height: 120px; margin: 60px; background: linear-gradient(skyblue, navy); color: white; transition: transform 0.5s; }\n.photo:hover { transform: rotate(-5deg) scale(1.2); }\n` },
    lock: ["html"], tab: "css",
    hints: ["Positive angles turn clockwise.", "Two `transform` lines would replace each other. Put both functions in one."],
    explain: ["Both functions stand in one `transform`, separated by a space. For these two, the order makes no difference, because the scaling is the same in all directions."],
    tests: [
      { name: "It turns by -5 degrees and grows to 1.2", code: PRESS + "press('.photo', ':hover'); const c = $('.photo'), s = getComputedStyle(c), m = new DOMMatrix(s.transform === 'none' ? '' : s.transform); let angle = Math.atan2(m.b, m.a) * 180 / Math.PI, size = Math.hypot(m.a, m.b); if (s.rotate !== 'none') angle += parseFloat(s.rotate); if (s.scale !== 'none') size *= parseFloat(s.scale); near(angle, -5, 0.1, 'Angle in degrees'); near(size, 1.2, 0.01, 'Scale');" },
      { name: "The transition takes 0.5s in both directions", code: TRANS + "eq(trans('.photo', ['transform', 'rotate', 'scale']), 0.5, 'Duration of the transition in the normal rule, in seconds');" },
      { name: "Without the mouse it is straight", code: "near(box('.photo').width, 160, 1, 'Normal width'); near(box('.photo').height, 120, 1, 'Normal height');" }
    ]
  },
  {
    id: "e15-3", title: "Repair the button", lvl: 2, lesson: "l15",
    task: ["When the mouse is over the button, it should move `10px` up and turn by `3` degrees clockwise, and its background should become `seagreen`. **All** of this should take `0.3` seconds, in both directions.",
      "The CSS has three mistakes. Find them."],
    starter: { html: `<button class="go">Go</button>`, css: `.go { margin: 40px; padding: 15px 40px; border: 0; background: gold; }\n.go:hover {\n  background: seagreen;\n  transform: translateY(-10px);\n  transform: rotate(3deg);\n  transition: all 0.3;\n}\n` },
    solution: { html: `<button class="go">Go</button>`, css: `.go { margin: 40px; padding: 15px 40px; border: 0; background: gold; transition: all 0.3s; }\n.go:hover {\n  background: seagreen;\n  transform: translateY(-10px) rotate(3deg);\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["One: what happens to the first `transform`?", "Two: look at the unit of the time.", "Three: what happens when the mouse leaves?"],
    explain: ["The second `transform` replaced the first. `0.3` without a unit is invalid, so the whole line was ignored. And in `:hover`, the transition would be missing on the way back."],
    tests: [
      { name: "It moves 10px up and turns by 3 degrees", code: PRESS + "const a = box('.go'), y = a.top + a.height / 2; press('.go', ':hover'); const b = box('.go'), s = getComputedStyle($('.go')), m = new DOMMatrix(s.transform === 'none' ? '' : s.transform); near(b.top + b.height / 2 - y, -10, 0.6, 'Vertical movement'); let angle = Math.atan2(m.b, m.a) * 180 / Math.PI; if (s.rotate !== 'none') angle += parseFloat(s.rotate); near(angle, 3, 0.1, 'Angle in degrees');" },
      { name: "The background becomes seagreen", code: PRESS + "eq(css('.go', 'background-color'), rgb('gold'), 'Normal background'); press('.go', ':hover'); eq(css('.go', 'background-color'), rgb('seagreen'), 'Background with the mouse over it');" },
      { name: "Everything takes 0.3s, in both directions", code: TRANS + "eq(trans('.go', ['transform', 'translate', 'rotate']), 0.3, 'Duration for the movement in the normal rule, in seconds'); eq(trans('.go', ['background']), 0.3, 'Duration for the background in the normal rule, in seconds');" }
    ]
  },
  {
    id: "e15-4", title: "A box of unknown size in the middle", lvl: 2, lesson: "l15",
    task: ["The message must be exactly in the middle of the window. Its text changes, so you do not know its width or height. Do it **without flexbox and grid**: with `position` and `transform`.",
      "The message must stay in the middle when the page scrolls."],
    starter: { html: `<div class="message">Saved!</div>\n<div class="long"></div>`, css: `body { margin: 0; }\n.long { height: 1500px; background: linear-gradient(white, plum); }\n.message { background: black; color: white; padding: 20px; }\n` },
    solution: { html: `<div class="message">Saved!</div>\n<div class="long"></div>`, css: `body { margin: 0; }\n.long { height: 1500px; background: linear-gradient(white, plum); }\n.message { background: black; color: white; padding: 20px; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); }\n` },
    lock: ["html"], tab: "css",
    hints: ["`top: 50%; left: 50%` puts the top left **corner** in the middle.", "A percentage in `translate` counts from the size of the box itself."],
    explain: ["`left: 50%` is half of the window, `translate(-50%)` half of the box. Together, the middle of the box lands on the middle of the window, whatever the text is."],
    tests: [
      { name: "The message is in the middle of the window", code: "const b = box('.message'), w = document.documentElement.clientWidth; near(b.left + b.width / 2, w / 2, 1.5, 'Horizontal middle'); near(b.top + b.height / 2, 300, 1.5, 'Vertical middle');" },
      { name: "Also with a longer text", code: "$('.message').innerHTML = 'The file has been saved<br>on the server.<br>You can close the window.'; const b = box('.message'), w = document.documentElement.clientWidth; near(b.left + b.width / 2, w / 2, 1.5, 'Horizontal middle'); near(b.top + b.height / 2, 300, 1.5, 'Vertical middle');" },
      { name: "Also after scrolling", code: "window.scrollTo(0, 400); await wait(50); near(box('.message').top + box('.message').height / 2, 300, 1.5, 'Vertical middle after scrolling');" },
      { name: "No flexbox and no grid", code: "assert(!/flex|grid/.test(css('body', 'display') + css('html', 'display')), 'Do not use flexbox or grid here.');" }
    ]
  },
  {
    id: "e15-5", title: "Ears for Tigger", lvl: 2, lesson: "l15", src: "Lab 5, 4",
    task: ["The cat of the lab is almost ready. Three transforms are missing:",
      "- `.ear-left` is turned `15` degrees counter-clockwise, `.ear-right` `15` degrees clockwise.",
      "- `.muzzle` has `left: 50%`, so its left edge is in the middle of the face. Move it to the left by **half of its own width** with `transform`, so that the nose is centred."],
    starter: { html: catHtml, css: catCss(["  /* turn */", "  /* turn */"], "  /* centre */", "", "", "\n") },
    solution: { html: catHtml, css: catCss(["  transform: rotate(-15deg);", "  transform: rotate(15deg);"], "  transform: translateX(-50%);", "", "", "\n") },
    lock: ["html"], tab: "css",
    hints: ["Clockwise is positive.", "In `translateX(...)`, a percentage is a share of the element itself."],
    explain: ["The ears turn around their middle, the default `transform-origin`. The face is drawn after the ears and covers their lower ends.", "`left: 50%` counts from the width of the parent, `translateX(-50%)` from the width of the nose."],
    tests: [
      { name: "The ears are turned", code: "const angle = s => { const c = getComputedStyle($(s)), m = new DOMMatrix(c.transform === 'none' ? '' : c.transform); return Math.atan2(m.b, m.a) * 180 / Math.PI + (c.rotate === 'none' ? 0 : parseFloat(c.rotate)); }; near(angle('.ear-left'), -15, 0.1, 'Angle of the left ear'); near(angle('.ear-right'), 15, 0.1, 'Angle of the right ear');" },
      { name: "The nose is centred", code: "const f = box('.face'), m = box('.muzzle'); near(m.left + m.width / 2, f.left + f.width / 2, 1, 'Middle of the nose');" },
      { name: "The nose is moved by a transform", code: "eq(css('.muzzle', 'left'), Math.round(box('.face').width / 2) + 'px', 'left of .muzzle should stay 50%');" }
    ]
  },
  {
    id: "e15-6", title: "A complete question A", lvl: 3, lesson: "l15", src: "Exam 7 June 2024, 1 to 4",
    task: ["The whole first question of June 2024, worth a quarter of that exam. Write the CSS from an empty file. Aim for 20 minutes.",
      "**Layout.** Five columns of `75px`, `4px` between rows and columns. `.beak`: column 1, row 2. `.head`: columns 2 and 3, rows 1 and 2. `.neck1` and `.neck2`: column 3, rows 3 and 4. `.body`: columns 3 to 5, rows 5 and 6. `.leg`: column 4, row 7.",
      "- All divs in the container have a padding of `22px`, centred black text, a border `4px dotted black` and the background `FloralWhite`. `.beak` and `.leg` have the background `Coral`.",
      "- `.circle` has no border, the background `LightGray` and `border-radius: 50%`.",
      "**Mouse.** When the mouse passes over the circle, its background and text become `Crimson`, and it shrinks to a third of its size in a transition of `0.3` seconds (both directions).",
      "**Small windows.** Between `350px` and `600px`, the divs are in the default format, one under another, as wide as the container. The circle is half as wide."],
    starter: { html: birdHtml, css: `body { background: lightblue; }\n` },
    solution: { html: birdHtml, css: `body { background: lightblue; }
.container {
  display: grid;
  grid-template-columns: repeat(5, 75px);
  gap: 4px;
}
.container div {
  padding: 22px;
  text-align: center;
  color: black;
  border: 4px dotted black;
  background: floralwhite;
}
.beak { grid-column: 1; grid-row: 2; }
.head { grid-column: 2 / 4; grid-row: 1 / 3; }
.neck1 { grid-column: 3; grid-row: 3; }
.neck2 { grid-column: 3; grid-row: 4; }
.body { grid-column: 3 / 6; grid-row: 5 / 7; }
.leg { grid-column: 4; grid-row: 7; }
.container .beak, .container .leg { background: coral; }
.container .circle { border: none; border-radius: 50%; background: lightgray; transition: 0.3s; }

@media (min-width: 350px) and (max-width: 600px) {
  .container { display: block; }
  .circle { transform: scaleX(0.5); }
}

.container .circle:hover { background: crimson; color: crimson; transform: scale(0.33); }
` },
    lock: ["html"], tab: "css",
    hints: ["Work in the order of the task and look at the page after each step.", "If the circle does not become crimson: how strong is `.circle:hover` compared with `.container .circle`?"],
    explain: ["The trap is again specificity. `.container .circle` has (0,2,0). `.circle:hover` has (0,2,0) as well, because a pseudo-class counts like a class. So with the shorter selector it depends on the order. `.container .circle:hover` with (0,3,0) is always safe.",
      "In a small window both transforms want to act on the hovered circle. Only one can win: `scale(0.33)` replaces `scaleX(0.5)`, they are not multiplied."],
    tests: [
      { name: "Columns and gaps", code: "eq(css('.container', 'grid-template-columns'), '75px 75px 75px 75px 75px', 'Columns'); eq(css('.container', 'column-gap'), '4px', 'Space between columns'); eq(css('.container', 'row-gap'), '4px', 'Space between rows');" },
      { name: "Every box is in its place", code: "const b = k => box('.' + k), x = box('.container').left, want = { beak: [0, 75], head: [79, 233], neck1: [158, 233], neck2: [158, 233], body: [158, 391], leg: [237, 312] }; for (const k in want) { near(b(k).left - x, want[k][0], 1, 'Left edge of .' + k); near(b(k).right - x, want[k][1], 1, 'Right edge of .' + k); } assert(b('head').top < b('beak').top - 5, 'The head should start one row above the beak.'); near(b('head').bottom, b('beak').bottom, 1, 'Head and beak should end on the same line'); near(b('neck1').top - b('head').bottom, 4, 1, 'Space below the head'); near(b('neck2').top - b('neck1').bottom, 4, 1, 'Space below .neck1'); near(b('body').top - b('neck2').bottom, 4, 1, 'Space below .neck2'); near(b('leg').top - b('body').bottom, 4, 1, 'Space below .body');" },
      { name: "Padding, borders and colours", code: "['.beak', '.head', '.neck1', '.neck2', '.body', '.leg'].forEach(s => { eq(css(s, 'padding-left'), '22px', 'Padding of ' + s); eq(css(s, 'border-top-style'), 'dotted', 'Border style of ' + s); eq(css(s, 'border-top-width'), '4px', 'Border width of ' + s); eq(css(s, 'background-color'), rgb(s === '.beak' || s === '.leg' ? 'coral' : 'floralwhite'), 'Background of ' + s); }); eq(css('.circle', 'background-color'), rgb('lightgray'), 'Background of the circle'); eq(parseFloat(css('.circle', 'border-top-width')), 0, 'Border width of the circle'); eq(css('.circle', 'border-top-left-radius'), '50%', 'border-radius of the circle');" },
      { name: "With the mouse over it, the circle is crimson and a third as large", code: PRESS + "const w = box('.circle').width; press('.circle', ':hover'); eq(css('.circle', 'background-color'), rgb('crimson'), 'Background of the circle'); eq(css('.circle', 'color'), rgb('crimson'), 'Text colour of the circle'); near(box('.circle').width / w, 1 / 3, 0.02, 'Width compared with before');" },
      { name: "The transition takes 0.3s in both directions", code: TRANS + "eq(trans('.circle', ['transform', 'scale']), 0.3, 'Duration of the transition in the normal rule, in seconds');" },
      { name: "480px: one under another, circle half as wide", width: 480, code: "const c = box('.container'), k = [...$('.container').children].map(x => x.getBoundingClientRect()); k.forEach((r, i) => { near(r.width, c.width, 1, 'Width of div ' + (i + 1)); if (i) assert(r.top >= k[i - 1].bottom - 1, 'Div ' + (i + 1) + ' should be below the one before it.'); }); near(box('.circle').width, $('.circle').offsetWidth / 2, 1, 'Width of the circle'); near(box('.circle').height, $('.circle').offsetHeight, 1, 'Height of the circle');" },
      { name: "The range is right (601px)", width: 601, code: "eq(css('.container', 'display'), 'grid', 'display at 601px');" },
      { name: "The range is right (350px)", width: 350, code: "near(box('.beak').width, box('.container').width, 1, 'Width of the beak at 350px');" }
    ]
  },
  // ---------------------------------------------------------------- l16 animations
  {
    id: "e16-1", title: "A beating heart", lvl: 1, lesson: "l16",
    task: ["Make the heart beat for ever.",
      "- Write keyframes with the name `beat`: normal size at the start and at the end, `1.3` times larger in the middle (use `transform`).",
      "- `.heart` plays them in `1` second per round, without end."],
    starter: { html: `<div class="heart">❤️</div>`, css: `.heart { width: 80px; margin: 40px; font-size: 60px; text-align: center; }\n` },
    solution: { html: `<div class="heart">❤️</div>`, css: `.heart { width: 80px; margin: 40px; font-size: 60px; text-align: center; animation: beat 1s infinite; }\n@keyframes beat {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.3); }\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["The middle of the round is `50%`.", "The word for \"without end\" is `infinite`."],
    explain: ["If you write only the `50%` step, it works too: at 0% and 100% the browser then uses the normal style of the element."],
    tests: [
      { name: "The heart plays beat, 1 second, for ever", code: "eq(css('.heart', 'animation-name'), 'beat', 'Name of the animation'); eq(css('.heart', 'animation-duration'), '1s', 'Duration'); eq(css('.heart', 'animation-iteration-count'), 'infinite', 'Number of rounds');" },
      { name: "It is 1.3 times larger in the middle of the round", code: AT + "const w = $('.heart').offsetWidth; assert(at('.heart', null, 500), 'No animation is running. Is there a @keyframes beat?'); near(box('.heart').width / w, 1.3, 0.01, 'Size in the middle'); at('.heart', null, 0); near(box('.heart').width / w, 1, 0.01, 'Size at the start');" }
    ]
  },
  {
    id: "e16-2", title: "There and back", lvl: 1, lesson: "l16",
    task: ["The ghost floats `300px` to the right and back again, for ever.",
      "- The way there takes `2` seconds, and so does the way back. The speed is constant (`linear`).",
      "- Use keyframes named `float` with only **two** moments, the start and the end, and `transform` for the movement."],
    starter: { html: `<div class="ghost">👻</div>`, css: `.ghost { width: 60px; font-size: 50px; }\n` },
    solution: { html: `<div class="ghost">👻</div>`, css: `.ghost { width: 60px; font-size: 50px; animation: float 2s linear infinite alternate; }\n@keyframes float {\n  from { transform: translateX(0); }\n  to { transform: translateX(300px); }\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["Which property plays every second round backwards?"],
    explain: ["`alternate` turns the direction around after each round. Without it the ghost would jump back to the left every 2 seconds."],
    tests: [
      { name: "The settings of the animation", code: "eq(css('.ghost', 'animation-name'), 'float', 'Name of the animation'); eq(css('.ghost', 'animation-duration'), '2s', 'Duration of one way'); eq(css('.ghost', 'animation-timing-function'), 'linear', 'Timing function'); eq(css('.ghost', 'animation-iteration-count'), 'infinite', 'Number of rounds');" },
      { name: "It moves 300px to the right", code: AT + "assert(at('.ghost', null, 0), 'No animation is running. Is there a @keyframes float?'); const x = box('.ghost').left; at('.ghost', null, 1000); near(box('.ghost').left - x, 150, 2, 'Movement after 1 second'); at('.ghost', null, 1999); near(box('.ghost').left - x, 300, 2, 'Movement after 2 seconds');" },
      { name: "It comes back at the same speed", code: AT + "assert(at('.ghost', null, 0), 'No animation is running. Is there a @keyframes float?'); const x = box('.ghost').left; at('.ghost', null, 3000); near(box('.ghost').left - x, 150, 2, 'Place after 3 seconds'); at('.ghost', null, 3999); near(box('.ghost').left - x, 0, 2, 'Place after 4 seconds');" }
    ]
  },
  {
    id: "e16-3", title: "A message that stays", lvl: 2, lesson: "l16",
    task: ["The message should appear gradually and then stay.",
      "- The animation `appear` changes the `opacity` from `0` to `1` in `0.4` seconds.",
      "- It starts after a delay of `0.3` seconds. The message is **invisible during the delay** too.",
      "- It is played once, and afterwards the message stays visible.",
      "Do not change the rule that is already there. It contains `opacity: 0.2`, which would otherwise show before and after."],
    starter: { html: `<p class="note">Your answer was saved.</p>`, css: `.note { background: honeydew; padding: 20px; opacity: 0.2; }\n\n` },
    solution: { html: `<p class="note">Your answer was saved.</p>`, css: `.note { background: honeydew; padding: 20px; opacity: 0.2; }\n\n.note { animation: appear 0.4s 0.3s both; }\n@keyframes appear {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["Two times in `animation`: the first is the duration, the second the delay.", "`forwards` is for after, `backwards` for before. Is there a value for the two together?"],
    explain: ["Outside its running time, an animation has no influence, unless `animation-fill-mode` says so. `both` uses the first keyframe during the delay and keeps the last one at the end."],
    tests: [
      { name: "Duration 0.4s, delay 0.3s", code: "eq(css('.note', 'animation-name'), 'appear', 'Name of the animation'); eq(css('.note', 'animation-duration'), '0.4s', 'Duration'); eq(css('.note', 'animation-delay'), '0.3s', 'Delay');" },
      { name: "Invisible during the delay", code: AT + "assert(at('.note', null, 100), 'No animation is running. Is there a @keyframes appear?'); near(+css('.note', 'opacity'), 0, 0.01, 'Opacity during the delay');" },
      { name: "Visible afterwards", code: "await wait(1000); near(+css('.note', 'opacity'), 1, 0.01, 'Opacity after one second');" },
      { name: "The old rule is still there", code: "assert([...document.styleSheets].some(s => [...s.cssRules].some(r => r.style && r.style.opacity === '0.2')), 'Keep the declaration opacity: 0.2.');" }
    ]
  },
  {
    id: "e16-4", title: "The robot blinks", lvl: 2, lesson: "l16", src: "Lab 5, 1 to 3",
    task: ["The eyelids are the pseudo-elements `.robot_eye::before` (top) and `.robot_eye::after` (bottom). They are `50px` high and wait outside the eye, hidden by `overflow: hidden` of the socket.",
      "- Both animations last `5` seconds, start after `1` second, repeat for ever, and are slower at the start and the end of each movement (`ease-in-out`).",
      "- `topEyelid` moves the upper lid **down** by `50px`, `bottomEyelid` the lower lid **up** by `50px`, with `transform: translateY(...)`.",
      "- In both: open at `0%`, closed from `20%` to `80%`, open again at `100%`."],
    starter: { html: robotHtml, css: `body { overflow: hidden; margin: 0; }
.robot { height: 100vh; width: 100vw; display: flex; justify-content: center; align-items: center; flex-direction: column; background: radial-gradient(#a6b4c4, #59798e); }
.robot_eyes { width: 400px; height: 150px; border: 3px solid black; border-radius: 200px; display: flex; justify-content: center; align-items: center; }
.robot_socket { width: 375px; height: 125px; border: 3px solid black; border-radius: 200px; background: black; overflow: hidden; display: flex; justify-content: center; }
.robot_eye { height: 145px; width: 145px; background-color: #fefbb8; border-radius: 100%; margin: -10px 10px 0 10px; position: relative; display: flex; align-items: center; justify-content: center; }
.robot_pupil { width: 20px; height: 20px; background-color: black; }
.robot_mouth { width: 275px; height: 100px; background-color: black; margin-top: 80px; border-radius: 50px; border: 4px solid black; display: flex; align-items: center; flex-wrap: wrap; overflow: hidden; justify-content: space-around; }
.robot_tooth { height: 46px; width: 30px; background-color: #fefbb8; border-left: 2px solid black; border-right: 2px solid black; }

/* eyelids */
.robot_eye::before {
  content: ""; position: absolute; width: 145px; height: 50px; top: -50px; background: black;
  animation-name: topEyelid;
}
.robot_eye::after {
  content: ""; position: absolute; width: 145px; height: 50px; bottom: -50px; background: black;
  animation-name: bottomEyelid;
}
@keyframes topEyelid {

}
@keyframes bottomEyelid {

}
` },
    solution: { html: robotHtml, css: `body { overflow: hidden; margin: 0; }
.robot { height: 100vh; width: 100vw; display: flex; justify-content: center; align-items: center; flex-direction: column; background: radial-gradient(#a6b4c4, #59798e); }
.robot_eyes { width: 400px; height: 150px; border: 3px solid black; border-radius: 200px; display: flex; justify-content: center; align-items: center; }
.robot_socket { width: 375px; height: 125px; border: 3px solid black; border-radius: 200px; background: black; overflow: hidden; display: flex; justify-content: center; }
.robot_eye { height: 145px; width: 145px; background-color: #fefbb8; border-radius: 100%; margin: -10px 10px 0 10px; position: relative; display: flex; align-items: center; justify-content: center; }
.robot_pupil { width: 20px; height: 20px; background-color: black; }
.robot_mouth { width: 275px; height: 100px; background-color: black; margin-top: 80px; border-radius: 50px; border: 4px solid black; display: flex; align-items: center; flex-wrap: wrap; overflow: hidden; justify-content: space-around; }
.robot_tooth { height: 46px; width: 30px; background-color: #fefbb8; border-left: 2px solid black; border-right: 2px solid black; }

/* eyelids */
.robot_eye::before {
  content: ""; position: absolute; width: 145px; height: 50px; top: -50px; background: black;
  animation: topEyelid 5s ease-in-out 1s infinite;
}
.robot_eye::after {
  content: ""; position: absolute; width: 145px; height: 50px; bottom: -50px; background: black;
  animation: bottomEyelid 5s ease-in-out 1s infinite;
}
@keyframes topEyelid {
  0% { transform: translateY(0); }
  20% { transform: translateY(50px); }
  80% { transform: translateY(50px); }
  100% { transform: translateY(0); }
}
@keyframes bottomEyelid {
  0% { transform: translateY(0); }
  20% { transform: translateY(-50px); }
  80% { transform: translateY(-50px); }
  100% { transform: translateY(0); }
}
` },
    lock: ["html"], tab: "css",
    hints: ["Down is a positive Y, up a negative one.", "\"Closed from 20% to 80%\" means the same value at both moments."],
    explain: ["The answer to question 1 of the lab: `overflow: hidden` on `.robot_socket` hides the waiting eyelids.", "The timing function applies between two keyframes, not to the whole round. So each movement, closing and opening, starts and ends slowly."],
    tests: [
      { name: "5 seconds, 1 second delay, for ever, ease-in-out", code: "[['::before', 'topEyelid'], ['::after', 'bottomEyelid']].forEach(([p, n]) => { eq(css('.robot_eye', 'animation-name', p), n, 'Animation of ' + p); eq(css('.robot_eye', 'animation-duration', p), '5s', 'Duration of ' + n); eq(css('.robot_eye', 'animation-delay', p), '1s', 'Delay of ' + n); eq(css('.robot_eye', 'animation-iteration-count', p), 'infinite', 'Rounds of ' + n); eq(css('.robot_eye', 'animation-timing-function', p), 'ease-in-out', 'Timing of ' + n); });" },
      { name: "The upper lid closes, waits and opens", code: AT + "const y = ms => { assert(at('.robot_eye', '::before', ms), 'topEyelid is not running.'); return matrix('.robot_eye', '::before').f; }; near(y(1000), 0, 1, 'Movement at 0%'); near(y(2000), 50, 1, 'Movement at 20%'); near(y(3500), 50, 1, 'Movement at 50%'); near(y(5000), 50, 1, 'Movement at 80%'); near(y(5999), 0, 1, 'Movement at 100%');" },
      { name: "The lower lid closes, waits and opens", code: AT + "const y = ms => { assert(at('.robot_eye', '::after', ms), 'bottomEyelid is not running.'); return matrix('.robot_eye', '::after').f; }; near(y(1000), 0, 1, 'Movement at 0%'); near(y(2000), -50, 1, 'Movement at 20%'); near(y(3500), -50, 1, 'Movement at 50%'); near(y(5000), -50, 1, 'Movement at 80%'); near(y(5999), 0, 1, 'Movement at 100%');" }
    ]
  },
  {
    id: "e16-5", title: "Tigger blinks twice and looks around", lvl: 2, lesson: "l16", src: "Lab 5, 5",
    task: ["Two animations for the cat, both `4` seconds per round and without end.",
      "- `blink`, on the eyelid `.eye::after`: its `height` is `0` most of the time. It blinks **twice**, near the end: `100%` high at `92.5%` and at `97.5%` of the round, and `0` at `90%`, `95%` and `100%`. It starts slowly (`ease-in`).",
      "- `look-around`, on `.eye-pupil`: at `0%` the pupil is in its place. From `5%` to `10%` it is at `translate(50%, -25%)`, from `15%` to `20%` at `translate(-100%, -25%)`. From `25%` to the end it is back in its place."],
    starter: { html: catHtml, css: catCss(["  transform: rotate(-15deg);", "  transform: rotate(15deg);"], "  transform: translateX(-50%);", "\n  /* blink */", "\n  /* look-around */", "\n\n@keyframes blink {\n\n}\n\n@keyframes look-around {\n\n}\n") },
    solution: { html: catHtml, css: catCss(["  transform: rotate(-15deg);", "  transform: rotate(15deg);"], "  transform: translateX(-50%);", "\n  animation: blink 4s ease-in infinite;", "\n  animation: look-around 4s infinite;", "\n\n@keyframes blink {\n  0%, 90%, 95%, 100% { height: 0; }\n  92.5%, 97.5% { height: 100%; }\n}\n\n@keyframes look-around {\n  0%, 25%, 100% { transform: translate(0, 0); }\n  5%, 10% { transform: translate(50%, -25%); }\n  15%, 20% { transform: translate(-100%, -25%); }\n}\n") },
    lock: ["html"], tab: "css",
    hints: ["Moments with the same style can share one block: `0%, 90% { ... }`.", "To stay in one place for a while, repeat the same value at two moments."],
    explain: ["92.5% of 4 seconds is 3.7 s, and the whole blink takes 0.4 s. That is why such large percentages give a fast movement.", "The percentages in `translate` count from the pupil itself, those in `height` from the eye."],
    tests: [
      { name: "The settings of both animations", code: "eq(css('.eye', 'animation-name', '::after'), 'blink', 'Animation of the eyelid'); eq(css('.eye', 'animation-duration', '::after'), '4s', 'Duration of blink'); eq(css('.eye', 'animation-iteration-count', '::after'), 'infinite', 'Rounds of blink'); eq(css('.eye', 'animation-timing-function', '::after'), 'ease-in', 'Timing of blink'); eq(css('.eye-pupil', 'animation-name'), 'look-around', 'Animation of the pupil'); eq(css('.eye-pupil', 'animation-duration'), '4s', 'Duration of look-around'); eq(css('.eye-pupil', 'animation-iteration-count'), 'infinite', 'Rounds of look-around');" },
      { name: "The cat blinks twice", code: AT + "const h = ms => { assert(at('.eye', '::after', ms), 'blink is not running.'); return parseFloat(css('.eye', 'height', '::after')) / box('.eye').height; }; near(h(2000), 0, 0.02, 'Eyelid at 50%'); near(h(3600), 0, 0.02, 'Eyelid at 90%'); near(h(3700), 1, 0.02, 'Eyelid at 92.5%'); near(h(3800), 0, 0.02, 'Eyelid at 95%'); near(h(3900), 1, 0.02, 'Eyelid at 97.5%');" },
      { name: "The pupils look to both sides", code: AT + "const w = $('.eye-pupil').offsetWidth, x = ms => { assert(at('.eye-pupil', null, ms), 'look-around is not running.'); return matrix('.eye-pupil', null).e / w; }; near(x(0), 0, 0.03, 'Place at 0%'); near(x(200), 0.5, 0.03, 'Place at 5%'); near(x(300), 0.5, 0.03, 'Place at 7.5%'); near(x(700), -1, 0.03, 'Place at 17.5%'); near(x(1000), 0, 0.03, 'Place at 25%'); near(x(3000), 0, 0.03, 'Place at 75%');" }
    ]
  },
  {
    id: "e16-6", title: "Hexagons that change colour", lvl: 3, lesson: "l16", src: "Lab 5, 8 and 10",
    task: ["Turn the squares into honeycomb cells that shimmer under the mouse.",
      "- Each `.cell` gets the shape of a hexagon with `clip-path: polygon(...)`. The six corners, as x and y: `0% 25%`, `0% 75%`, `50% 100%`, `100% 75%`, `100% 25%`, `50% 0%`.",
      "- Keyframes named `rainbow` change the `filter` from `hue-rotate(0deg)` to `hue-rotate(360deg)`.",
      "- **Only while the mouse is over a cell**, this cell has the background `#fff00f` and plays `rainbow`: `4` seconds per round, constant speed, without end."],
    starter: { html: `<div class="comb"><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div></div>`, css: `.comb { display: flex; gap: 4px; padding: 20px; background: dimgray; }\n.cell { width: 100px; height: 115px; background: white; }\n` },
    solution: { html: `<div class="comb"><div class="cell"></div><div class="cell"></div><div class="cell"></div><div class="cell"></div></div>`, css: `.comb { display: flex; gap: 4px; padding: 20px; background: dimgray; }\n.cell { width: 100px; height: 115px; background: white; clip-path: polygon(0% 25%, 0% 75%, 50% 100%, 100% 75%, 100% 25%, 50% 0%); }\n.cell:hover { background: #fff00f; animation: rainbow 4s linear infinite; }\n@keyframes rainbow {\n  from { filter: hue-rotate(0deg); }\n  to { filter: hue-rotate(360deg); }\n}\n` },
    lock: ["html"], tab: "css",
    hints: ["In `polygon`, x and y of a corner are separated by a space, and the corners by commas.", "The `animation` can stand in the `:hover` rule. Then it starts when the mouse arrives.", "\"Constant speed\" is `linear`."],
    explain: ["`hue-rotate` turns all colours around the colour wheel. After 360 degrees every colour is back at its start, so the rounds join without a jump. White has no hue, therefore the cell first gets a yellow background.", "The mouse also counts only inside the hexagon: the cut-off corners do not react."],
    tests: [
      { name: "The cells are hexagons", code: "const p = css('.cell', 'clip-path').replace(/\\s+/g, ' '); assert(p.startsWith('polygon('), 'clip-path should be a polygon.'); const c = p.slice(p.indexOf('(') + 1, -1).split(',').map(s => s.trim().split(' ').slice(-2).map(parseFloat).join(' ')); eq(c.sort(), ['0 25', '0 75', '50 100', '100 75', '100 25', '50 0'].sort(), 'Corners of the polygon');" },
      { name: "Without the mouse nothing runs", code: "eq(css('.cell', 'background-color'), rgb('white'), 'Normal background'); eq(document.getAnimations().length, 0, 'Running animations');" },
      { name: "With the mouse: yellow, 4s, linear, infinite", code: PRESS + "press('.cell', ':hover'); eq(css('.cell', 'background-color'), rgb('#fff00f'), 'Background'); eq(css('.cell', 'animation-name'), 'rainbow', 'Name of the animation'); eq(css('.cell', 'animation-duration'), '4s', 'Duration'); eq(css('.cell', 'animation-timing-function'), 'linear', 'Timing function'); eq(css('.cell', 'animation-iteration-count'), 'infinite', 'Number of rounds'); eq($$('.cell').filter(c => css(c, 'animation-name') === 'rainbow').length, 1, 'Number of cells that move');" },
      { name: "The colours go once around the wheel", code: PRESS + AT + "press('.cell', ':hover'); assert(at('.cell', null, 2000), 'No animation is running. Is there a @keyframes rainbow?'); eq(css('.cell', 'filter'), 'hue-rotate(180deg)', 'Filter after 2 seconds'); at('.cell', null, 0); eq(css('.cell', 'filter'), 'hue-rotate(0deg)', 'Filter at the start');" }
    ]
  }
]);
})();
