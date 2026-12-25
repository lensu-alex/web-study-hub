// Exercises for lessons l06-l10
window.WEB_EX = (window.WEB_EX || []).concat([
  { id: "e06-1", title: "A complete head", lvl: 1, lesson: "l06", src: "Lab 3, 2",
    task: [
      "The page has an empty `<head>`. Fill it in:",
      "- the encoding is `utf-8`",
      "- the text on the browser tab is `Baby tapirs`",
      "- the author is `Ana Pop`",
      "- the description is `Photos of baby tapirs`",
      "- the page is linked to the style file `style.css`",
      "- the icon of the page is `favicon.ico`",
      "(The two files do not exist here, so you will not see any change in the preview. The tests read the tags.)"
    ],
    starter: {"html":"<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n\n  </head>\n  <body>\n    <h1>Baby tapirs</h1>\n    <p>They have stripes and spots.</p>\n  </body>\n</html>"},
    solution: {"html":"<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Baby tapirs</title>\n    <meta name=\"author\" content=\"Ana Pop\">\n    <meta name=\"description\" content=\"Photos of baby tapirs\">\n    <link rel=\"stylesheet\" href=\"style.css\">\n    <link rel=\"icon\" href=\"favicon.ico\">\n  </head>\n  <body>\n    <h1>Baby tapirs</h1>\n    <p>They have stripes and spots.</p>\n  </body>\n</html>"},
    hints: [
      "The encoding has its own attribute: `<meta charset=\"...\">`. The author and the description are pairs: `<meta name=\"...\" content=\"...\">`.",
      "Both files are connected with `<link>`. The attribute `rel` says what the file is, `href` says where it is."
    ],
    explain: [
      "`<meta>` and `<link>` have no closing tag. `<title>` does.",
      "The author and the description use the same tag with another `name`. For the two files, `rel` makes the difference: `stylesheet` or `icon`."
    ],
    tests: [
      {"name":"the encoding is utf-8","code":"const m = $('meta[charset]');\nassert(m, 'There is no <meta charset=\"...\"> in the page.');\neq(m.getAttribute('charset').toLowerCase(), 'utf-8', 'The encoding');"},
      {"name":"the tab title is \"Baby tapirs\"","code":"eq(document.title, 'Baby tapirs', 'The title of the page');"},
      {"name":"author and description","code":"const get = (n) => { const m = $(`meta[name=\"${n}\" i]`); assert(m, `There is no <meta name=\"${n}\">.`); return (m.getAttribute('content') || '').trim(); };\neq(get('author'), 'Ana Pop', 'The author');\neq(get('description'), 'Photos of baby tapirs', 'The description');"},
      {"name":"the style file and the icon are linked","code":"const c = $('link[rel~=\"stylesheet\"]'), i = $('link[rel~=\"icon\"]');\nassert(c, 'There is no <link rel=\"stylesheet\">.');\neq(c.getAttribute('href'), 'style.css', 'href of the style file');\nassert(i, 'There is no <link rel=\"icon\">.');\neq(i.getAttribute('href'), 'favicon.ico', 'href of the icon');"}
    ] },
  { id: "e06-2", title: "Five small mistakes", lvl: 1, lesson: "l06",
    task: [
      "The author of this CSS wanted:",
      "- the title: `crimson`, centred, 40px",
      "- the paragraph: `teal` text, 300px wide",
      "Nothing works, because there are five typing mistakes. Find and correct them."
    ],
    starter: {"html":"<h1>Broken style</h1>\n<p>The browser skips every line that it does not understand and says nothing about it.</p>","css":"h1 {\n  color = crimson;\n  text-align: center\n  font-size: 40px;\n}\n\n// the paragraph\np {\n  font-color: teal;\n  width: 300;\n}"},
    solution: {"html":"<h1>Broken style</h1>\n<p>The browser skips every line that it does not understand and says nothing about it.</p>","css":"h1 {\n  color: crimson;\n  text-align: center;\n  font-size: 40px;\n}\n\n/* the paragraph */\np {\n  color: teal;\n  width: 300px;\n}"},
    lock: ["html"],
    hints: [
      "In the first rule, look at the signs between and after the values.",
      "In the second part: how do you write a comment in CSS? What is the name of the property for the text colour? What does every length need?"
    ],
    explain: [
      "- `color = crimson` needs a colon.",
      "- `text-align: center` had no semicolon, so it was glued to the next line and both were lost.",
      "- `//` is not a comment in CSS. The browser took it as part of the selector and skipped the whole rule for `p`.",
      "- `font-color` does not exist, it is `color`.",
      "- `300` has no unit."
    ],
    tests: [
      {"name":"the title is crimson","code":"eq(css('h1', 'color'), rgb('crimson'), 'Colour of the title');"},
      {"name":"the title is centred and 40px","code":"eq(css('h1', 'text-align'), 'center', 'text-align of the title');\neq(css('h1', 'font-size'), '40px', 'Font size of the title');"},
      {"name":"the paragraph is teal","code":"eq(css('p', 'color'), rgb('teal'), 'Colour of the paragraph');"},
      {"name":"the paragraph is 300px wide","code":"near(parseFloat(css('p', 'width')), 300, 0.5, 'Width of the paragraph');"}
    ] },
  { id: "e06-3", title: "The same colour, four languages", lvl: 2, lesson: "l06",
    task: [
      "Set the **background** of each box:",
      "- `#a`: red 255, green 99, blue 71",
      "- `#b`: the hexadecimal colour with red `2e`, green `8b`, blue `57`",
      "- `#c`: shade 260, saturation 60%, lightness 50%",
      "- `#d`: black, half transparent (opacity 0.5). Its text must be white and stay fully solid."
    ],
    starter: {"html":"<div id=\"a\">rgb</div>\n<div id=\"b\">hexadecimal</div>\n<div id=\"c\">hsl</div>\n<div id=\"d\">half transparent</div>","css":"div {\n  padding: 15px;\n}"},
    solution: {"html":"<div id=\"a\">rgb</div>\n<div id=\"b\">hexadecimal</div>\n<div id=\"c\">hsl</div>\n<div id=\"d\">half transparent</div>","css":"div {\n  padding: 15px;\n}\n#a { background-color: rgb(255, 99, 71); }\n#b { background-color: #2e8b57; }\n#c { background-color: hsl(260, 60%, 50%); }\n#d {\n  background-color: rgba(0, 0, 0, 0.5);\n  color: white;\n}"},
    lock: ["html"],
    hints: [
      "There is a function for each: `rgb(...)`, `hsl(...)`, `rgba(...)`. The hexadecimal one is `#` and six digits.",
      "For `#d`, do not use the property `opacity`: it would fade the text too."
    ],
    explain: [
      "In `hsl` the second and third values need the `%` sign.",
      "`rgba(0, 0, 0, 0.5)` makes only the background see-through. `opacity: 0.5` would make the whole element half transparent, together with the white text."
    ],
    tests: [
      {"name":"#a from red, green, blue","code":"eq(css('#a', 'background-color'), rgb('rgb(255, 99, 71)'), 'Background of #a');"},
      {"name":"#b from the hexadecimal digits","code":"eq(css('#b', 'background-color'), rgb('#2e8b57'), 'Background of #b');"},
      {"name":"#c from shade, saturation, lightness","code":"eq(css('#c', 'background-color'), rgb('hsl(260, 60%, 50%)'), 'Background of #c');"},
      {"name":"#d is half transparent, its text is not","code":"eq(css('#d', 'background-color'), rgb('rgba(0, 0, 0, 0.5)'), 'Background of #d');\neq(css('#d', 'opacity'), '1', 'The property opacity fades the text too. opacity of #d');\neq(css('#d', 'color'), rgb('white'), 'Text colour of #d');"}
    ] },
  { id: "e06-4", title: "Only relative units", lvl: 2, lesson: "l06", src: "Lab 3, 3",
    task: [
      "Do not use `px` in this exercise. The sizes must follow the window and the font size:",
      "- `#hero` is as high as the window and half as wide as the window",
      "- the `h1` text is 3 times the font size of `<html>`",
      "- the text of `#hero p` is 1.5 times the font size of its parent",
      "- `#hero p` has a padding on all sides equal to **its own** font size"
    ],
    starter: {"html":"<div id=\"hero\">\n  <h1>Hello</h1>\n  <p>Sizes that adapt.</p>\n</div>","css":"body { margin: 0; }\n#hero {\n  background-color: lavender;\n  font-size: 20px; /* given, leave it like this */\n}"},
    solution: {"html":"<div id=\"hero\">\n  <h1>Hello</h1>\n  <p>Sizes that adapt.</p>\n</div>","css":"body { margin: 0; }\n#hero {\n  background-color: lavender;\n  font-size: 20px; /* given, leave it like this */\n  height: 100vh;\n  width: 50vw;\n}\nh1 { font-size: 3rem; }\n#hero p {\n  font-size: 1.5em;\n  padding: 1em;\n}"},
    lock: ["html"],
    hints: [
      "One unit is for the window (width and height), one for the root font size, one for the font size nearby.",
      "`em` means something different in `font-size` (the parent) and in `padding` (the element itself)."
    ],
    explain: [
      "- `100vh` is the full height of the window and `50vw` half of its width.",
      "- `3rem` looks only at `<html>`, so the 20px of `#hero` do not matter: 3 · 16 = 48px.",
      "- `font-size: 1.5em` is 1.5 · 20 = 30px. After that, `padding: 1em` is 30px, because it uses the new font size of the paragraph."
    ],
    tests: [
      {"name":"#hero follows a 900 x 600 window","code":"near(box('#hero').height, 600, 1, 'Height of #hero in a 900 x 600 window');\nnear(box('#hero').width, 450, 1, 'Width of #hero in a 900 x 600 window');"},
      {"name":"#hero follows a 700 x 400 window","code":"near(box('#hero').height, 400, 1, 'Height of #hero in a 700 x 400 window');\nnear(box('#hero').width, 350, 1, 'Width of #hero in a 700 x 400 window');","width":700,"height":400},
      {"name":"the h1 follows the font size of html","code":"eq(css('h1', 'font-size'), '48px', 'Font size of h1');\ndocument.documentElement.style.fontSize = '20px';\nawait wait(20);\neq(css('h1', 'font-size'), '60px', 'After changing html to 20px, the font size of h1');"},
      {"name":"the paragraph follows its parent","code":"eq(css('#hero p', 'font-size'), '30px', 'Font size of the paragraph');\n$('#hero').style.fontSize = '40px';\nawait wait(20);\neq(css('#hero p', 'font-size'), '60px', 'After changing #hero to 40px, the font size of the paragraph');"},
      {"name":"the padding is equal to the paragraph's own font size","code":"for (const s of ['top', 'right', 'bottom', 'left']) eq(css('#hero p', 'padding-' + s), css('#hero p', 'font-size'), 'padding-' + s + ' compared with the font size');"}
    ] },
  { id: "e06-5", title: "From inline to a style sheet", lvl: 3, lesson: "l06",
    task: [
      "This page is styled with `style` attributes, and the same text is repeated many times. Clean it up:",
      "- remove **all** the `style` attributes from the HTML",
      "- write rules in the CSS pane so that the page looks exactly the same",
      "- keep the texts, the tags and the ids. You may add classes."
    ],
    starter: {"html":"<h1 id=\"title\" style=\"color: indigo; text-align: center\">Menu</h1>\n<p id=\"soup\" style=\"color: gray; font-size: 20px\">Soup</p>\n<p id=\"fish\" style=\"color: crimson; font-size: 20px; font-weight: bold\">Fish of the day</p>\n<p id=\"rice\" style=\"color: gray; font-size: 20px\">Rice</p>\n<p id=\"cake\" style=\"color: crimson; font-size: 20px; font-weight: bold\">Cake of the day</p>","css":""},
    solution: {"html":"<h1 id=\"title\">Menu</h1>\n<p id=\"soup\">Soup</p>\n<p id=\"fish\" class=\"special\">Fish of the day</p>\n<p id=\"rice\">Rice</p>\n<p id=\"cake\" class=\"special\">Cake of the day</p>","css":"h1 {\n  color: indigo;\n  text-align: center;\n}\np {\n  color: gray;\n  font-size: 20px;\n}\n.special {\n  color: crimson;\n  font-weight: bold;\n}"},
    hints: [
      "What do all four paragraphs have in common? That is one rule for `p`.",
      "Fish and cake are special. Give both the same class and write in its rule only what is different."
    ],
    explain: [
      "The common part is in `p`, the difference in `.special`. The class wins the colour, because (0,1,0) is more than (0,0,1). The font size comes from the `p` rule, since the cascade works for each property separately.",
      "Now one change in the CSS changes all the paragraphs."
    ],
    tests: [
      {"name":"there are no style attributes left","code":"eq($$('[style]').length, 0, 'Elements that still have a style attribute');"},
      {"name":"the texts are the same","code":"eq(['#title', '#soup', '#fish', '#rice', '#cake'].map(text), ['Menu', 'Soup', 'Fish of the day', 'Rice', 'Cake of the day'], 'The texts');"},
      {"name":"the page has no style attributes and the title looks the same","code":"eq($$('[style]').length, 0, 'Elements that still have a style attribute');\neq(css('#title', 'color'), rgb('indigo'), 'Colour of the title');\neq(css('#title', 'text-align'), 'center', 'text-align of the title');"},
      {"name":"without style attributes, soup and rice look the same","code":"$$('[style]').forEach((e) => e.removeAttribute('style'));\nfor (const s of ['#soup', '#rice']) { eq(css(s, 'color'), rgb('gray'), 'Colour of ' + s); eq(css(s, 'font-size'), '20px', 'Font size of ' + s); eq(css(s, 'font-weight'), '400', 'Font weight of ' + s); }"},
      {"name":"without style attributes, fish and cake look the same","code":"$$('[style]').forEach((e) => e.removeAttribute('style'));\nfor (const s of ['#fish', '#cake']) { eq(css(s, 'color'), rgb('crimson'), 'Colour of ' + s); eq(css(s, 'font-size'), '20px', 'Font size of ' + s); eq(css(s, 'font-weight'), '700', 'Font weight of ' + s); }"}
    ] },
  { id: "e07-1", title: "Type, class, id", lvl: 1, lesson: "l07", src: "Lab 3, 4",
    task: [
      "Write CSS rules so that:",
      "- all paragraphs have `gray` text",
      "- the elements with the class `note` have a `gold` background",
      "- the element with the id `main` has a border: 3px, solid, `crimson`",
      "- the `h1` and the `h2` are both centred, with **one** rule for the two of them"
    ],
    starter: {"html":"<h1>Zoo</h1>\n<p id=\"main\">Open every day.</p>\n<h2>Prices</h2>\n<p class=\"note\">Children enter free.</p>\n<p>Adults pay 30 lei.</p>\n<div class=\"big note\">Closed on 1 January.</div>","css":""},
    solution: {"html":"<h1>Zoo</h1>\n<p id=\"main\">Open every day.</p>\n<h2>Prices</h2>\n<p class=\"note\">Children enter free.</p>\n<p>Adults pay 30 lei.</p>\n<div class=\"big note\">Closed on 1 January.</div>","css":"p { color: gray; }\n.note { background-color: gold; }\n#main { border: 3px solid crimson; }\nh1, h2 { text-align: center; }"},
    lock: ["html"],
    hints: [
      "Type: just the name. Class: with a dot. Id: with `#`.",
      "Two selectors for the same rule are separated by a comma."
    ],
    explain: [
      "`.note` also finds the `div`, because it has `note` among its two classes.",
      "`h1, h2` with a comma means \"both\". `h1 h2` with a space would look for an `h2` inside an `h1`, and there is none."
    ],
    tests: [
      {"name":"all paragraphs have gray text","code":"$$('p').forEach((p) => eq(css(p, 'color'), rgb('gray'), `Colour of \"${p.textContent}\"`));"},
      {"name":"the notes have a gold background, the others do not","code":"$$('.note').forEach((e) => eq(css(e, 'background-color'), rgb('gold'), `Background of \"${e.textContent}\"`));\neq(css('#main', 'background-color'), 'rgba(0, 0, 0, 0)', 'Background of #main');"},
      {"name":"#main has the border","code":"eq(css('#main', 'border-top-width'), '3px', 'Border width of #main');\neq(css('#main', 'border-top-style'), 'solid', 'Border style of #main');\neq(css('#main', 'border-top-color'), rgb('crimson'), 'Border colour of #main');\neq(css('.note', 'border-top-style'), 'none', 'Border style of the other paragraphs');"},
      {"name":"one rule centres both headings","code":"eq([css('h1', 'text-align'), css('h2', 'text-align')], ['center', 'center'], 'text-align of h1 and h2');\neq(css('p', 'text-align') === 'center', false, 'The paragraphs are centred');\nlet one = false;\nfor (const s of document.styleSheets) for (const r of s.cssRules) if (r.selectorText && r.style.textAlign === 'center' && $('h1').matches(r.selectorText) && $('h2').matches(r.selectorText)) one = true;\nassert(one, 'Use one rule for h1 and h2 together, with a comma.');"}
    ] },
  { id: "e07-2", title: "Family relations", lvl: 2, lesson: "l07",
    task: [
      "The HTML has no classes, and you may not change it. Use combinators:",
      "- the `li` elements that are **direct** children of `#menu`: background `gold`. The nested ones must not have it.",
      "- the paragraph **right after** the `h2`: `font-size` 24px",
      "- **all** paragraphs after the `h2` (same parent): left border of 5px, solid, `teal`",
      "- every link inside `#menu`, at any depth: `crimson`"
    ],
    starter: {"html":"<ul id=\"menu\">\n  <li><a href=\"#\">Animals</a>\n    <ul>\n      <li><a href=\"#\">Tapirs</a></li>\n      <li><a href=\"#\">Otters</a></li>\n    </ul>\n  </li>\n  <li><a href=\"#\">Tickets</a></li>\n</ul>\n<p id=\"p1\">Welcome.</p>\n<h2>News</h2>\n<p id=\"p2\">A baby tapir was born.</p>\n<div><p id=\"p3\">Its mother is well.</p></div>\n<p id=\"p4\">Come and see it. <a href=\"#\" id=\"more\">More</a></p>","css":""},
    solution: {"html":"<ul id=\"menu\">\n  <li><a href=\"#\">Animals</a>\n    <ul>\n      <li><a href=\"#\">Tapirs</a></li>\n      <li><a href=\"#\">Otters</a></li>\n    </ul>\n  </li>\n  <li><a href=\"#\">Tickets</a></li>\n</ul>\n<p id=\"p1\">Welcome.</p>\n<h2>News</h2>\n<p id=\"p2\">A baby tapir was born.</p>\n<div><p id=\"p3\">Its mother is well.</p></div>\n<p id=\"p4\">Come and see it. <a href=\"#\" id=\"more\">More</a></p>","css":"#menu > li { background-color: gold; }\nh2 + p { font-size: 24px; }\nh2 ~ p { border-left: 5px solid teal; }\n#menu a { color: crimson; }"},
    lock: ["html"],
    hints: [
      "Four relations, four signs: space, `>`, `+`, `~`.",
      "The last part of the selector is the element that gets the style."
    ],
    explain: [
      "- `#menu > li` stops after one level. Try `#menu li` and look at the background of the nested items: they would be matched too.",
      "- `h2 + p` takes only `#p2`. `h2 ~ p` takes `#p2` and `#p4`.",
      "- `#p3` is not a sibling of the `h2`: its parent is the `div`.",
      "- `#p1` comes before the `h2`, and these selectors only look forward."
    ],
    tests: [
      {"name":"only the direct items are gold","code":"const [a, t, o, k] = $$('#menu li');\neq(css(a, 'background-color'), rgb('gold'), 'Background of the item Animals');\neq(css(k, 'background-color'), rgb('gold'), 'Background of the item Tickets');\neq([css(t, 'background-color'), css(o, 'background-color')], ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0)'], 'Background of the nested items');"},
      {"name":"only the paragraph right after the h2 is 24px","code":"eq(css('#p2', 'font-size'), '24px', 'Font size of #p2');\neq(['#p1', '#p3', '#p4'].map((s) => css(s, 'font-size')), ['16px', '16px', '16px'], 'Font size of the other paragraphs');"},
      {"name":"the paragraphs after the h2 have the border","code":"for (const s of ['#p2', '#p4']) eq([css(s, 'border-left-width'), css(s, 'border-left-style'), css(s, 'border-left-color')], ['5px', 'solid', rgb('teal')], 'Left border of ' + s);\neq([css('#p1', 'border-left-style'), css('#p3', 'border-left-style')], ['none', 'none'], 'Left border of #p1 and #p3');"},
      {"name":"the links of the menu are crimson, the other one is not","code":"$$('#menu a').forEach((x) => eq(css(x, 'color'), rgb('crimson'), `Colour of the link ${x.textContent}`));\nassert(css('#more', 'color') !== rgb('crimson'), 'The link \"More\" is outside the menu and should not be crimson.');"}
    ] },
  { id: "e07-3", title: "Links and inputs by attribute", lvl: 2, lesson: "l07", src: "Lab 3, selectors",
    task: [
      "Use attribute selectors. The rules must also work for links and inputs added later:",
      "- links whose address **starts with** `https`: `green`",
      "- links whose address **ends with** `.pdf`: bold (700)",
      "- links that have a `title` attribute, with any value: background `gold`",
      "- the text inputs (`type=\"text\"`): border 2px solid `indigo`"
    ],
    starter: {"html":"<p><a id=\"l1\" href=\"https://unibuc.ro\">university</a></p>\n<p><a id=\"l2\" href=\"notes.pdf\">notes</a></p>\n<p><a id=\"l3\" href=\"https://x.ro/exam.pdf\" title=\"old exam\">old exam</a></p>\n<p><a id=\"l4\" href=\"pdf.html\">about PDF files</a></p>\n<p><input id=\"i1\" type=\"text\"> <input id=\"i2\" type=\"checkbox\"> <input id=\"i3\" type=\"text\" class=\"big\"></p>","css":""},
    solution: {"html":"<p><a id=\"l1\" href=\"https://unibuc.ro\">university</a></p>\n<p><a id=\"l2\" href=\"notes.pdf\">notes</a></p>\n<p><a id=\"l3\" href=\"https://x.ro/exam.pdf\" title=\"old exam\">old exam</a></p>\n<p><a id=\"l4\" href=\"pdf.html\">about PDF files</a></p>\n<p><input id=\"i1\" type=\"text\"> <input id=\"i2\" type=\"checkbox\"> <input id=\"i3\" type=\"text\" class=\"big\"></p>","css":"a[href^=\"https\"] { color: green; }\na[href$=\".pdf\"] { font-weight: bold; }\na[title] { background-color: gold; }\ninput[type=\"text\"] { border: 2px solid indigo; }"},
    lock: ["html"],
    hints: [
      "Square brackets after the tag: `a[...]`.",
      "`^=` starts with, `$=` ends with. For \"has the attribute\", write only its name."
    ],
    explain: [
      "`#l3` matches three rules at once. They set different properties, so all three apply.",
      "`#l4` contains the letters `pdf` but does not end with `.pdf`. With `*=` it would be chosen by mistake if you looked only for `pdf`."
    ],
    tests: [
      {"name":"https links are green","code":"eq([css('#l1', 'color'), css('#l3', 'color')], [rgb('green'), rgb('green')], 'Colour of the two https links');\nassert(css('#l2', 'color') !== rgb('green') && css('#l4', 'color') !== rgb('green'), 'A link that does not start with https is green.');"},
      {"name":"only links to .pdf files are bold","code":"eq(['#l1', '#l2', '#l3', '#l4'].map((s) => css(s, 'font-weight')), ['400', '700', '700', '400'], 'font-weight of the four links');"},
      {"name":"only links with a title have the gold background","code":"eq(['#l1', '#l2', '#l3', '#l4'].map((s) => css(s, 'background-color') === rgb('gold')), [false, false, true, false], 'Gold background on the four links');"},
      {"name":"text inputs have the border, the checkbox does not","code":"for (const s of ['#i1', '#i3']) eq([css(s, 'border-top-width'), css(s, 'border-top-style'), css(s, 'border-top-color')], ['2px', 'solid', rgb('indigo')], 'Border of ' + s);\nassert(css('#i2', 'border-top-color') !== rgb('indigo'), 'The checkbox has the border too.');"},
      {"name":"the rules work for new elements","code":"document.body.insertAdjacentHTML('beforeend', '<a id=\"n1\" href=\"https://new.ro/a.pdf\">n</a><a id=\"n2\" href=\"b.html\" title=\"t\">n</a><input id=\"n3\" type=\"text\">');\neq(css('#n1', 'color'), rgb('green'), 'Colour of a new https link');\neq(css('#n1', 'font-weight'), '700', 'font-weight of a new .pdf link');\neq(css('#n2', 'background-color'), rgb('gold'), 'Background of a new link with a title');\neq(css('#n3', 'border-top-color'), rgb('indigo'), 'Border of a new text input');"}
    ] },
  { id: "e07-4", title: "Two kinds of links", lvl: 2, lesson: "l07", src: "Lab 3, 4 and 5",
    task: [
      "The links in the navigation menu should not look like the other links of the page.",
      "- every link of the page: `crimson`, with an underline",
      "- the links in the `nav` of the header: `white`, no underline, bold (700)",
      "- the link in the `nav` that has the class `active`: `gold`",
      "- the header: background `darkslategray`",
      "Do not change the HTML and do not use `!important`."
    ],
    starter: {"html":"<header>\n  <h1>Super <a id=\"home\" href=\"#\">Mario</a></h1>\n  <nav>\n    <a href=\"#\">Games</a>\n    <a href=\"#\" class=\"active\">Music</a>\n    <a href=\"#\">Contact</a>\n  </nav>\n</header>\n<main>\n  <p>Read the <a id=\"story\" href=\"#\">story</a>.</p>\n</main>\n<footer><a id=\"mail\" href=\"#\" class=\"active\">Write to us</a></footer>","css":""},
    solution: {"html":"<header>\n  <h1>Super <a id=\"home\" href=\"#\">Mario</a></h1>\n  <nav>\n    <a href=\"#\">Games</a>\n    <a href=\"#\" class=\"active\">Music</a>\n    <a href=\"#\">Contact</a>\n  </nav>\n</header>\n<main>\n  <p>Read the <a id=\"story\" href=\"#\">story</a>.</p>\n</main>\n<footer><a id=\"mail\" href=\"#\" class=\"active\">Write to us</a></footer>","css":"header { background-color: darkslategray; }\na {\n  color: crimson;\n  text-decoration: underline;\n}\nnav a {\n  color: white;\n  text-decoration: none;\n  font-weight: bold;\n}\nnav a.active { color: gold; }"},
    lock: ["html"],
    hints: [
      "Start with the general rule for `a`. Then write a more exact selector for the links inside `nav`.",
      "The link in the footer has the class `active` too, and it must stay crimson."
    ],
    explain: [
      "`a` is (0,0,1), `nav a` is (0,0,2), `nav a.active` is (0,1,2). Each rule is stronger than the one before it, so the order in the file does not matter here.",
      "`.active` alone would also change the link in the footer."
    ],
    tests: [
      {"name":"links outside the nav are crimson and underlined","code":"for (const s of ['#home', '#story', '#mail']) { eq(css(s, 'color'), rgb('crimson'), 'Colour of ' + s); eq(css(s, 'text-decoration-line'), 'underline', 'Underline of ' + s); }"},
      {"name":"links in the nav are white, bold, without underline","code":"const l = $$('nav a');\neq([css(l[0], 'color'), css(l[2], 'color')], [rgb('white'), rgb('white')], 'Colour of Games and Contact');\nl.forEach((a) => { eq(css(a, 'text-decoration-line'), 'none', 'Underline of ' + a.textContent); eq(css(a, 'font-weight'), '700', 'font-weight of ' + a.textContent); });"},
      {"name":"the active link in the nav is gold","code":"eq(css('nav .active', 'color'), rgb('gold'), 'Colour of the active link');"},
      {"name":"the header background, and no !important","code":"eq(css('header', 'background-color'), rgb('darkslategray'), 'Background of the header');\nfor (const s of document.styleSheets) for (const r of s.cssRules) if (r.style) for (const p of r.style) assert(r.style.getPropertyPriority(p) !== 'important', '!important is not allowed here.');"}
    ] },
  { id: "e07-5", title: "Selector restaurant", lvl: 3, lesson: "l07", src: "Lab 3, 1",
    task: [
      "Like CSS Diner, but in JavaScript. For each line in `answers`, write **one selector** that finds exactly the elements described, and no others.",
      "- `a`: all apples (`<apple>`)",
      "- `b`: only the apples that are on a plate, at any depth",
      "- `c`: the pickles that are direct children of a `<bento>`",
      "- `d`: the small oranges (`<orange>` with class `small`)",
      "- `e`: every apple that comes right after a plate",
      "- `f`: every element that has a `for` attribute",
      "- `g`: all plates and all bentos",
      "- `h`: the elements whose `for` starts with `An`",
      "Run the page to see how many elements each selector finds."
    ],
    starter: {"html":"<div id=\"table\">\n  <plate for=\"Ana\"><apple></apple></plate>\n  <apple class=\"small\"></apple>\n  <bento><pickle></pickle><orange class=\"small\"></orange></bento>\n  <plate><bento><apple></apple></bento></plate>\n  <apple for=\"Andrei\"></apple>\n  <apple></apple>\n  <bento for=\"Dan\"><plate><pickle></pickle></plate></bento>\n  <orange></orange>\n  <orange class=\"big small\"></orange>\n</div>","css":"#table { font-size: 30px; }\napple::before { content: \"🍎\"; }\norange::before { content: \"🍊\"; }\npickle::before { content: \"🥒\"; }\n.small { font-size: 18px; }\nplate, bento, apple, orange, pickle { display: inline-block; min-width: 20px; min-height: 20px; margin: 4px; }\nplate { border: 3px solid silver; border-radius: 30px; padding: 6px; }\nbento { border: 3px solid black; padding: 6px; }","js":"const answers = {\n  a: \"\",\n  b: \"\",\n  c: \"\",\n  d: \"\",\n  e: \"\",\n  f: \"\",\n  g: \"\",\n  h: \"\"\n};\n\nfor (const k in answers) {\n  if (answers[k]) console.log(k, document.querySelectorAll(answers[k]).length);\n}"},
    solution: {"html":"<div id=\"table\">\n  <plate for=\"Ana\"><apple></apple></plate>\n  <apple class=\"small\"></apple>\n  <bento><pickle></pickle><orange class=\"small\"></orange></bento>\n  <plate><bento><apple></apple></bento></plate>\n  <apple for=\"Andrei\"></apple>\n  <apple></apple>\n  <bento for=\"Dan\"><plate><pickle></pickle></plate></bento>\n  <orange></orange>\n  <orange class=\"big small\"></orange>\n</div>","css":"#table { font-size: 30px; }\napple::before { content: \"🍎\"; }\norange::before { content: \"🍊\"; }\npickle::before { content: \"🥒\"; }\n.small { font-size: 18px; }\nplate, bento, apple, orange, pickle { display: inline-block; min-width: 20px; min-height: 20px; margin: 4px; }\nplate { border: 3px solid silver; border-radius: 30px; padding: 6px; }\nbento { border: 3px solid black; padding: 6px; }","js":"const answers = {\n  a: \"apple\",\n  b: \"plate apple\",\n  c: \"bento > pickle\",\n  d: \"orange.small\",\n  e: \"plate + apple\",\n  f: \"[for]\",\n  g: \"plate, bento\",\n  h: \"[for^='An']\"\n};\n\nfor (const k in answers) {\n  if (answers[k]) console.log(k, document.querySelectorAll(answers[k]).length);\n}"},
    lock: ["html","css"],
    tab: "js",
    hints: [
      "Type names have no sign in front: `apple`. \"Inside\" is a space, \"direct child\" is `>`, \"right after\" is `+`.",
      "\"All of this and all of that\" needs a comma. An attribute goes in square brackets."
    ],
    explain: [
      "- `b` finds two apples: one directly on a plate and one in a bento that is on a plate.",
      "- `c` finds one pickle. The other pickle is in a bento too, but its parent is the plate.",
      "- `d` also finds the orange with `class=\"big small\"`. `[class=\"small\"]` would miss it.",
      "- `e` finds the small apple and Andrei's apple. The apple after Andrei's follows an apple, not a plate."
    ],
    tests: [
      {"name":"a and b: apples","code":"const same = (k, want) => { const s = answers[k]; assert(s, `Answer ${k} is empty.`); let got; try { got = $$(s); } catch (e) { assert(false, `Answer ${k} is not a valid selector: ${s}`); } const w = $$(want); assert(got.length === w.length && got.every((x) => w.includes(x)), `Answer ${k} finds ${got.length} elements, and not exactly the ${w.length} described.`); };\nsame('a', 'apple'); same('b', 'plate apple');"},
      {"name":"c and d: pickles and oranges","code":"const same = (k, want) => { const s = answers[k]; assert(s, `Answer ${k} is empty.`); let got; try { got = $$(s); } catch (e) { assert(false, `Answer ${k} is not a valid selector: ${s}`); } const w = $$(want); assert(got.length === w.length && got.every((x) => w.includes(x)), `Answer ${k} finds ${got.length} elements, and not exactly the ${w.length} described.`); };\nsame('c', 'bento > pickle'); same('d', 'orange.small');"},
      {"name":"e and f: neighbours and attributes","code":"const same = (k, want) => { const s = answers[k]; assert(s, `Answer ${k} is empty.`); let got; try { got = $$(s); } catch (e) { assert(false, `Answer ${k} is not a valid selector: ${s}`); } const w = $$(want); assert(got.length === w.length && got.every((x) => w.includes(x)), `Answer ${k} finds ${got.length} elements, and not exactly the ${w.length} described.`); };\nsame('e', 'plate + apple'); same('f', '[for]');"},
      {"name":"g and h: groups and beginnings","code":"const same = (k, want) => { const s = answers[k]; assert(s, `Answer ${k} is empty.`); let got; try { got = $$(s); } catch (e) { assert(false, `Answer ${k} is not a valid selector: ${s}`); } const w = $$(want); assert(got.length === w.length && got.every((x) => w.includes(x)), `Answer ${k} finds ${got.length} elements, and not exactly the ${w.length} described.`); };\nsame('g', 'plate, bento'); same('h', '[for^=\"An\"]');"}
    ] },
  { id: "e08-1", title: "Stronger than an id", lvl: 1, lesson: "l08",
    task: [
      "The author wanted the active link to be `crimson`, but it stays gray.",
      "Repair it by changing **only the last rule**. Leave the first rule as it is, do not use `!important`, and do not touch the HTML."
    ],
    starter: {"html":"<div id=\"menu\">\n  <a href=\"#\">Home</a>\n  <a href=\"#\" class=\"active\">Exams</a>\n  <a href=\"#\">Labs</a>\n</div>\n<p class=\"active\">This paragraph is not a link. It must stay black.</p>","css":"#menu a { color: gray; }\n\n.active { color: crimson; }"},
    solution: {"html":"<div id=\"menu\">\n  <a href=\"#\">Home</a>\n  <a href=\"#\" class=\"active\">Exams</a>\n  <a href=\"#\">Labs</a>\n</div>\n<p class=\"active\">This paragraph is not a link. It must stay black.</p>","css":"#menu a { color: gray; }\n\n#menu .active { color: crimson; }"},
    lock: ["html"],
    hints: [
      "Count both selectors: (ids, classes, types). Which one wins, and at which number?",
      "The new selector needs an id too."
    ],
    explain: [
      "`#menu a` is (1,0,1) and `.active` is (0,1,0). The first number decides, so gray wins although it is written first.",
      "`#menu .active` is (1,1,0). The ids are equal now, and in the second number 1 beats 0. `#menu a.active` works too: (1,1,1)."
    ],
    tests: [
      {"name":"the active link is crimson","code":"eq(css('#menu .active', 'color'), rgb('crimson'), 'Colour of the active link');"},
      {"name":"the other links are still gray","code":"const l = $$('#menu a');\neq([css(l[0], 'color'), css(l[2], 'color')], [rgb('gray'), rgb('gray')], 'Colour of Home and Labs');"},
      {"name":"the paragraph stays black, the first rule and !important","code":"eq(css('p', 'color'), rgb('black'), 'Colour of the paragraph');\neq(rule('#menu a', 'color'), 'gray', 'The first rule (#menu a), color');\nfor (const s of document.styleSheets) for (const r of s.cssRules) if (r.style) for (const p of r.style) assert(r.style.getPropertyPriority(p) !== 'important', '!important is not allowed here.');"}
    ] },
  { id: "e08-2", title: "Links that follow the text", lvl: 1, lesson: "l08",
    task: [
      "Links do not take the colour of the text around them, because the browser has its own rule for `a`.",
      "Make every link take the colour of its **parent**, whatever that colour is. Keep the underline, so that people still see that it is a link."
    ],
    starter: {"html":"<p id=\"one\">Read the <a href=\"#\">rules</a>.</p>\n<p id=\"two\">Read the <a href=\"#\">news</a>.</p>\n<footer>Write <a href=\"#\">an e-mail</a>.</footer>","css":"#one { color: teal; }\n#two { color: crimson; }\nfooter { background-color: black; color: white; }"},
    solution: {"html":"<p id=\"one\">Read the <a href=\"#\">rules</a>.</p>\n<p id=\"two\">Read the <a href=\"#\">news</a>.</p>\n<footer>Write <a href=\"#\">an e-mail</a>.</footer>","css":"#one { color: teal; }\n#two { color: crimson; }\nfooter { background-color: black; color: white; }\n\na { color: inherit; }"},
    lock: ["html"],
    hints: [
      "There is a special value that means \"the same as my parent\".",
      "One short rule is enough for all three links."
    ],
    explain: [
      "`color` is normally inherited, but only if **no** rule sets it on the element. The browser's own rule for links is such a rule. `inherit` replaces it with the parent's value."
    ],
    tests: [
      {"name":"each link has the colour of its parent","code":"eq($$('a').map((a) => css(a, 'color')), [rgb('teal'), rgb('crimson'), rgb('white')], 'Colours of the three links');"},
      {"name":"it still works when the parent changes","code":"$('#one').style.color = 'orange';\nawait wait(20);\neq(css('#one a', 'color'), rgb('orange'), 'Colour of the first link after its paragraph turned orange');"},
      {"name":"the links are still underlined","code":"$$('a').forEach((a) => eq(css(a, 'text-decoration-line'), 'underline', `Underline of \"${a.textContent}\"`));\neq(css('footer a', 'color'), rgb('white'), 'Colour of the link in the footer');"}
    ] },
  { id: "e08-3", title: "Beat an inline style", lvl: 2, lesson: "l08", src: "Lab 3 (the !important marking)",
    task: [
      "A tool generated this HTML, and you cannot change it. Write CSS so that:",
      "- all three warnings are `darkorange`, although the second one has an inline colour",
      "- the text of the warnings is 20px, but the inline 30px of the third one must **stay** 30px",
      "- `!important` is used on **exactly one** declaration"
    ],
    starter: {"html":"<p class=\"warning\">Low battery</p>\n<p class=\"warning\" style=\"color: red\">No signal</p>\n<p class=\"warning\" style=\"font-size: 30px\">Fire</p>\n<p>Everything else is fine.</p>","css":""},
    solution: {"html":"<p class=\"warning\">Low battery</p>\n<p class=\"warning\" style=\"color: red\">No signal</p>\n<p class=\"warning\" style=\"font-size: 30px\">Fire</p>\n<p>Everything else is fine.</p>","css":".warning {\n  color: darkorange !important;\n  font-size: 20px;\n}"},
    lock: ["html"],
    hints: [
      "Which of the two properties has to beat an inline style, and which one has to lose?",
      "`!important` goes after the value, before the semicolon."
    ],
    explain: [
      "`!important` belongs to one declaration, not to the whole rule. `color` gets it and beats the inline red. `font-size` stays normal, so the inline 30px wins, as inline styles usually do."
    ],
    tests: [
      {"name":"all warnings are darkorange, the last paragraph is not","code":"$$('.warning').forEach((p) => eq(css(p, 'color'), rgb('darkorange'), `Colour of \"${p.textContent}\"`));\neq(css('p:last-of-type', 'color'), rgb('black'), 'Colour of the paragraph that is not a warning');"},
      {"name":"the font sizes are 20, 20 and 30","code":"eq($$('.warning').map((p) => css(p, 'font-size')), ['20px', '20px', '30px'], 'Font sizes of the warnings');"},
      {"name":"!important is used exactly once","code":"let n = 0;\nfor (const s of document.styleSheets) for (const r of s.cssRules) if (r.style) for (const p of r.style) if (r.style.getPropertyPriority(p) === 'important') n++;\neq(n, 1, 'Declarations with !important');"}
    ] },
  { id: "e08-4", title: "Count the specificity", lvl: 2, lesson: "l08",
    task: [
      "For each selector in `answers`, replace `[0, 0, 0]` with its specificity: `[ids, classes, types]`.",
      "Attributes and pseudo-classes count with the classes. Pseudo-elements count with the types."
    ],
    starter: {"js":"const answers = {\n  \"ul li\": [0, 0, 0],\n  \"#menu a\": [0, 0, 0],\n  \".card.big\": [0, 0, 0],\n  \"input[type='text']\": [0, 0, 0],\n  \"* > p\": [0, 0, 0],\n  \"a.active:hover\": [0, 0, 0],\n  \"p::first-letter\": [0, 0, 0],\n  \"#a #b .c\": [0, 0, 0],\n  \"div:not(.red)\": [0, 0, 0],\n  \"nav ul > li:first-child a\": [0, 0, 0]\n};"},
    solution: {"js":"const answers = {\n  \"ul li\": [0, 0, 2],\n  \"#menu a\": [1, 0, 1],\n  \".card.big\": [0, 2, 0],\n  \"input[type='text']\": [0, 1, 1],\n  \"* > p\": [0, 0, 1],\n  \"a.active:hover\": [0, 2, 1],\n  \"p::first-letter\": [0, 0, 2],\n  \"#a #b .c\": [2, 1, 0],\n  \"div:not(.red)\": [0, 1, 1],\n  \"nav ul > li:first-child a\": [0, 1, 4]\n};"},
    hints: [
      "Go through a selector from left to right and add 1 to the right number for each part.",
      "`*` and the signs between selectors add nothing. For `:not(...)`, count only what is inside the brackets."
    ],
    explain: [
      "- `a.active:hover`: `.active` and `:hover` give 2, `a` gives 1.",
      "- `p::first-letter`: two colons, a pseudo-element, so it goes to the last number.",
      "- `div:not(.red)`: `div` gives 1 type, `.red` gives 1 class. The word `:not` gives nothing.",
      "- `nav ul > li:first-child a`: four tags and one pseudo-class."
    ],
    tests: [
      {"name":"only types, ids and classes","code":"const ok = (s, a, b, c) => { const g = answers[s]; assert(Array.isArray(g) && g[0] === a && g[1] === b && g[2] === c, `The specificity of  ${s}  is not ${JSON.stringify(g)}.`); };\nok('ul li', 0, 0, 2); ok('#menu a', 1, 0, 1); ok('.card.big', 0, 2, 0); ok('#a #b .c', 2, 1, 0);"},
      {"name":"attributes and pseudo-classes","code":"const ok = (s, a, b, c) => { const g = answers[s]; assert(Array.isArray(g) && g[0] === a && g[1] === b && g[2] === c, `The specificity of  ${s}  is not ${JSON.stringify(g)}.`); };\nok(\"input[type='text']\", 0, 1, 1); ok('a.active:hover', 0, 2, 1); ok('nav ul > li:first-child a', 0, 1, 4);"},
      {"name":"universal selector, pseudo-element and :not","code":"const ok = (s, a, b, c) => { const g = answers[s]; assert(Array.isArray(g) && g[0] === a && g[1] === b && g[2] === c, `The specificity of  ${s}  is not ${JSON.stringify(g)}.`); };\nok('* > p', 0, 0, 1); ok('p::first-letter', 0, 0, 2); ok('div:not(.red)', 0, 1, 1);"}
    ] },
  { id: "e08-5", title: "Four paragraphs, four colours", lvl: 3, lesson: "l08",
    task: [
      "Add rules **after** the given ones so that:",
      "- \"Lead\" is `navy`",
      "- \"Text\" stays `black`",
      "- \"Hint\" is `gray`",
      "- \"Error\" is `crimson`",
      "The three given rules must stay as they are. No `!important`, and no change in the HTML."
    ],
    starter: {"html":"<div id=\"page\">\n  <p id=\"lead\" class=\"text\">Lead</p>\n  <p class=\"text\">Text</p>\n  <p class=\"text hint\">Hint</p>\n  <p class=\"text hint error\">Error</p>\n</div>","css":"/* given */\n#page .text { color: black; }\n#lead { color: green; }\n.hint { color: green; }\n\n/* your rules */"},
    solution: {"html":"<div id=\"page\">\n  <p id=\"lead\" class=\"text\">Lead</p>\n  <p class=\"text\">Text</p>\n  <p class=\"text hint\">Hint</p>\n  <p class=\"text hint error\">Error</p>\n</div>","css":"/* given */\n#page .text { color: black; }\n#lead { color: green; }\n.hint { color: green; }\n\n/* your rules */\n#page #lead { color: navy; }\n#page .hint { color: gray; }\n#page .error { color: crimson; }"},
    lock: ["html"],
    hints: [
      "The strongest given rule is `#page .text` with (1,1,0). Each of your rules must be at least as strong, because it comes later.",
      "\"Error\" also has the class `hint`. Which of your two rules has to win there?"
    ],
    explain: [
      "- `#page .text` is (1,1,0). `#lead` is only (1,0,0), so it loses.",
      "- `#page .hint` and `#page .error` are also (1,1,0). They tie with the given rule and win because they come later.",
      "- \"Error\" matches both of your rules. They are equal, so `.error` must be the last one. `#page .hint.error` would work in any order."
    ],
    tests: [
      {"name":"Lead is navy and Text is black","code":"const p = $$('#page p');\neq(css(p[0], 'color'), rgb('navy'), 'Colour of \"Lead\"');\neq(css(p[1], 'color'), rgb('black'), 'Colour of \"Text\"');"},
      {"name":"Hint is gray","code":"eq(css($$('#page p')[2], 'color'), rgb('gray'), 'Colour of \"Hint\"');"},
      {"name":"Error is crimson","code":"eq(css($$('#page p')[3], 'color'), rgb('crimson'), 'Colour of \"Error\"');"},
      {"name":"the given rules are unchanged, no !important, and Lead is navy","code":"eq(css('#lead', 'color'), rgb('navy'), 'Colour of \"Lead\"');\nconst all = []; for (const s of document.styleSheets) for (const r of s.cssRules) if (r.style) { all.push(r); for (const x of r.style) assert(r.style.getPropertyPriority(x) !== 'important', '!important is not allowed here.'); }\n[['#page .text', 'black'], ['#lead', 'green'], ['.hint', 'green']].forEach(([s, c], i) => assert(all[i] && all[i].selectorText === s && all[i].style.color === c, `The given rule ${s} { color: ${c}; } was changed or moved.`));"}
    ] },
  { id: "e09-1", title: "Header, main, footer", lvl: 1, lesson: "l09", src: "Lab 3, 3 and 4",
    task: [
      "Give the page a clear structure:",
      "- `header`: background `gold`, padding 20px on all sides, a bottom border of 4px, solid, `indigo` (no border on the other sides)",
      "- `main`: the content is 500px wide (`width`), centred in the page, with 30px of margin above and below",
      "- `footer`: background `lavender`, padding 10px above and below and 20px left and right, text centred"
    ],
    starter: {"html":"<header><h1>My page</h1></header>\n<main>\n  <p>The important text is here.</p>\n</main>\n<footer>Made in Bucharest</footer>","css":"body { margin: 0; }\nh1, p { margin: 0; }"},
    solution: {"html":"<header><h1>My page</h1></header>\n<main>\n  <p>The important text is here.</p>\n</main>\n<footer>Made in Bucharest</footer>","css":"body { margin: 0; }\nh1, p { margin: 0; }\n\nheader {\n  background-color: gold;\n  padding: 20px;\n  border-bottom: 4px solid indigo;\n}\nmain {\n  width: 500px;\n  margin: 30px auto;\n}\nfooter {\n  background-color: lavender;\n  padding: 10px 20px;\n  text-align: center;\n}"},
    lock: ["html"],
    hints: [
      "`border-bottom` sets only one side.",
      "To centre a block with a width, the left and right margins are `auto`."
    ],
    explain: [
      "`margin: 30px auto` is the short form with two values: top and bottom, then left and right. `auto` on both sides shares the free space equally.",
      "`text-align: center` in the footer moves the text, not the footer itself."
    ],
    tests: [
      {"name":"the header","code":"eq(css('header', 'background-color'), rgb('gold'), 'Background of the header');\neq(['top', 'right', 'bottom', 'left'].map((s) => css('header', 'padding-' + s)), ['20px', '20px', '20px', '20px'], 'Padding of the header (top, right, bottom, left)');"},
      {"name":"the border is only at the bottom of the header","code":"eq([css('header', 'border-bottom-width'), css('header', 'border-bottom-style'), css('header', 'border-bottom-color')], ['4px', 'solid', rgb('indigo')], 'Bottom border of the header');\neq(['top', 'left', 'right'].map((s) => css('header', `border-${s}-width`)), ['0px', '0px', '0px'], 'Border width on the other sides');"},
      {"name":"main is 500px wide and centred","code":"eq(css('main', 'width'), '500px', 'Width of main');\nconst b = box('main');\nnear(b.left, document.documentElement.clientWidth - b.right, 1, 'Space to the left of main compared with the right');\nnear(b.top - box('header').bottom, 30, 1, 'Space between header and main');\nnear(box('footer').top - b.bottom, 30, 1, 'Space between main and footer');"},
      {"name":"main is also centred in a wider window","code":"const b = box('main');\nnear(b.left, document.documentElement.clientWidth - b.right, 1, 'Space to the left of main compared with the right');\nnear(b.width, 500, 1, 'Width of main');","width":1200},
      {"name":"the footer","code":"eq(css('footer', 'background-color'), rgb('lavender'), 'Background of the footer');\neq(['top', 'right', 'bottom', 'left'].map((s) => css('footer', 'padding-' + s)), ['10px', '20px', '10px', '20px'], 'Padding of the footer (top, right, bottom, left)');\neq(css('footer', 'text-align'), 'center', 'text-align of the footer');"}
    ] },
  { id: "e09-2", title: "Flash quiz: three squares, two divs", lvl: 2, lesson: "l09", src: "Lecture 3, flash quiz",
    task: [
      "Make this drawing with only two `div` elements: a yellow square, around it a blue strip, around that a pink strip.",
      "- the yellow part (`khaki`) is 150 x 150px",
      "- the blue strip (`skyblue`) is 25px wide on each side",
      "- the pink strip (`pink`) is 25px wide on each side",
      "- so `#big-square` is 250 x 250px on the screen, with its padding and border",
      "Use only sizes, backgrounds, `padding`, `border` and `margin`."
    ],
    starter: {"html":"<div id=\"big-square\">\n  <div id=\"small-square\"></div>\n</div>","css":"#big-square {\n\n}\n\n#small-square {\n\n}"},
    solution: {"html":"<div id=\"big-square\">\n  <div id=\"small-square\"></div>\n</div>","css":"#big-square {\n  background-color: pink;\n  width: 200px;\n  height: 200px;\n  padding: 25px;\n}\n\n#small-square {\n  background-color: khaki;\n  width: 150px;\n  height: 150px;\n  border: 25px solid skyblue;\n}"},
    lock: ["html"],
    hints: [
      "Two elements, three colours: one of the strips can be a border or a padding.",
      "With the default `box-sizing`, 250 on the screen = width + 2 paddings + 2 borders."
    ],
    explain: [
      "Pink is the padding of the big square: 200 + 2·25 = 250. Blue is the border of the small one: 150 + 2·25 = 200, which fills the big one exactly.",
      "Another good answer: the big square is `skyblue` with a pink **border**, and the small one has a **margin** of 25px. The blue shows through the transparent margin."
    ],
    tests: [
      {"name":"the big square is 250 x 250","code":"near(box('#big-square').width, 250, 0.5, 'Width of #big-square on the screen');\nnear(box('#big-square').height, 250, 0.5, 'Height of #big-square on the screen');"},
      {"name":"the pink strip is 25px on every side","code":"const at = (x, y) => { const b = box('#big-square'), px = b.left + x, py = b.top + y; for (const s of ['#small-square', '#big-square']) { const e = box(s), w = (k) => parseFloat(css(s, `border-${k}-width`)); if (px < e.left || px > e.right || py < e.top || py > e.bottom) continue; const side = px < e.left + w('left') ? 'left' : px > e.right - w('right') ? 'right' : py < e.top + w('top') ? 'top' : py > e.bottom - w('bottom') ? 'bottom' : ''; const c = side ? css(s, `border-${side}-color`) : css(s, 'background-color'); if (c !== 'rgba(0, 0, 0, 0)') return c; } return 'nothing'; };\nfor (const [x, y] of [[2, 125], [23, 125], [248, 125], [227, 125], [125, 2], [125, 23], [125, 248], [125, 227]]) eq(at(x, y), rgb('pink'), `Colour ${x}px from the left and ${y}px from the top of the big square`);"},
      {"name":"the blue strip is 25px on every side","code":"const at = (x, y) => { const b = box('#big-square'), px = b.left + x, py = b.top + y; for (const s of ['#small-square', '#big-square']) { const e = box(s), w = (k) => parseFloat(css(s, `border-${k}-width`)); if (px < e.left || px > e.right || py < e.top || py > e.bottom) continue; const side = px < e.left + w('left') ? 'left' : px > e.right - w('right') ? 'right' : py < e.top + w('top') ? 'top' : py > e.bottom - w('bottom') ? 'bottom' : ''; const c = side ? css(s, `border-${side}-color`) : css(s, 'background-color'); if (c !== 'rgba(0, 0, 0, 0)') return c; } return 'nothing'; };\nfor (const [x, y] of [[27, 125], [48, 125], [223, 125], [202, 125], [125, 27], [125, 48], [125, 223], [125, 202]]) eq(at(x, y), rgb('skyblue'), `Colour ${x}px from the left and ${y}px from the top of the big square`);"},
      {"name":"the yellow part is 150 x 150 in the middle","code":"const at = (x, y) => { const b = box('#big-square'), px = b.left + x, py = b.top + y; for (const s of ['#small-square', '#big-square']) { const e = box(s), w = (k) => parseFloat(css(s, `border-${k}-width`)); if (px < e.left || px > e.right || py < e.top || py > e.bottom) continue; const side = px < e.left + w('left') ? 'left' : px > e.right - w('right') ? 'right' : py < e.top + w('top') ? 'top' : py > e.bottom - w('bottom') ? 'bottom' : ''; const c = side ? css(s, `border-${side}-color`) : css(s, 'background-color'); if (c !== 'rgba(0, 0, 0, 0)') return c; } return 'nothing'; };\nfor (const [x, y] of [[125, 125], [52, 125], [198, 125], [125, 52], [125, 198]]) eq(at(x, y), rgb('khaki'), `Colour ${x}px from the left and ${y}px from the top of the big square`);"}
    ] },
  { id: "e09-3", title: "Two halves that do not fit", lvl: 2, lesson: "l09",
    task: [
      "The two boxes should stand **side by side**, each exactly half as wide as `#row`. They do not fit now, and the second one falls below.",
      "Keep the padding of 20px, the border of 5px and `width: 50%`. Add what is missing."
    ],
    starter: {"html":"<div id=\"row\"><div class=\"half\" id=\"left\">Left</div><div class=\"half\" id=\"right\">Right</div></div>","css":"#row { width: 600px; }\n.half {\n  display: inline-block;\n  width: 50%;\n  padding: 20px;\n  border: 5px solid teal;\n}"},
    solution: {"html":"<div id=\"row\"><div class=\"half\" id=\"left\">Left</div><div class=\"half\" id=\"right\">Right</div></div>","css":"#row { width: 600px; }\n.half {\n  display: inline-block;\n  width: 50%;\n  padding: 20px;\n  border: 5px solid teal;\n  box-sizing: border-box;\n}"},
    lock: ["html"],
    hints: [
      "How wide is one box on the screen now? 300 + 2·20 + 2·5 = ?",
      "One property tells the browser that `width` includes the padding and the border."
    ],
    explain: [
      "Without the new line, each box is 350px wide, and 700 does not fit in 600. With `border-box` each box is exactly 300px and its content shrinks to 250px.",
      "The two `div` tags touch in the HTML on purpose. A space between inline-block elements is drawn as a gap, and then two halves would not fit either."
    ],
    tests: [
      {"name":"each box is half of the row","code":"near(box('#left').width, 300, 0.5, 'Width of the left box on the screen');\nnear(box('#right').width, 300, 0.5, 'Width of the right box on the screen');"},
      {"name":"the boxes are side by side","code":"near(box('#left').top, box('#right').top, 1, 'Top of the left box compared with the right one');\nnear(box('#right').left, box('#left').right, 1, 'Left side of the right box compared with the right side of the left one');"},
      {"name":"padding and border are still there, in a row of any width","code":"$('#row').style.width = '800px';\nawait wait(20);\nnear(box('#left').width, 400, 0.5, 'Width of the left box in a row of 800px');\neq([css('#left', 'padding-left'), css('#left', 'border-left-width'), css('#left', 'padding-top')], ['20px', '5px', '20px'], 'Left padding, left border and top padding');"}
    ] },
  { id: "e09-4", title: "The helmet from the exam", lvl: 2, lesson: "l09", src: "Exam 28 January 2025, 1",
    task: [
      "Part of an exam task, without the grid. Style the `div` elements inside `.container`:",
      "- all of them: padding 25px, text centred, black text",
      "- all except the circles: background `Gold`, a dotted border of 8px in `DarkGoldenrod`",
      "- `#O`: the same border, but its background is `DarkGoldenrod`",
      "- the circles (class `circle`): no border, background `AntiqueWhite`, and really round. On the screen each circle is 80px wide and 80px high, padding included."
    ],
    starter: {"html":"<div class=\"container\">\n  <div>A</div>\n  <div class=\"circle\" id=\"c1\">x</div>\n  <div id=\"O\">O</div>\n  <div class=\"circle\" id=\"c2\">x</div>\n  <div>B</div>\n</div>","css":""},
    solution: {"html":"<div class=\"container\">\n  <div>A</div>\n  <div class=\"circle\" id=\"c1\">x</div>\n  <div id=\"O\">O</div>\n  <div class=\"circle\" id=\"c2\">x</div>\n  <div>B</div>\n</div>","css":".container div {\n  padding: 25px;\n  text-align: center;\n  color: black;\n  background-color: Gold;\n  border: 8px dotted DarkGoldenrod;\n}\n.container #O { background-color: DarkGoldenrod; }\n.container .circle {\n  box-sizing: border-box;\n  width: 80px;\n  height: 80px;\n  border: none;\n  border-radius: 50%;\n  background-color: AntiqueWhite;\n}"},
    lock: ["html"],
    hints: [
      "Write the common rule first, then the exceptions. Compare the specificity: `.container div` is (0,1,1), and `.circle` alone would lose.",
      "A circle is a square with `border-radius: 50%`. Decide what `width` means: with or without the padding of 25px on each side?"
    ],
    explain: [
      "`.container .circle` is (0,2,0), so it beats `.container div` (0,1,1). `.circle` alone is (0,1,0) and would not change anything that the first rule already sets.",
      "Size of the circle: `border-box` with 80px, or the default with `width: 30px; height: 30px`, because 30 + 2·25 = 80. The height must be written as well, otherwise it follows the text."
    ],
    tests: [
      {"name":"padding, centred black text in all divs","code":"$$('.container div').forEach((d) => { eq(['top', 'right', 'bottom', 'left'].map((s) => css(d, 'padding-' + s)), ['25px', '25px', '25px', '25px'], `Padding of the div \"${d.textContent}\"`); eq(css(d, 'text-align'), 'center', 'text-align'); eq(css(d, 'color'), rgb('black'), 'Text colour'); });"},
      {"name":"the dotted border on all but the circles","code":"$$('.container div').filter((d) => !d.matches('.circle')).forEach((d) => eq([css(d, 'border-top-width'), css(d, 'border-top-style'), css(d, 'border-left-color')], ['8px', 'dotted', rgb('DarkGoldenrod')], `Border of the div \"${d.textContent}\"`));\n$$('.circle').forEach((d) => assert(css(d, 'border-top-style') === 'none' || css(d, 'border-top-width') === '0px', 'The circles must not have a border.'));"},
      {"name":"the backgrounds","code":"eq($$('.container div').map((d) => css(d, 'background-color')), ['Gold', 'AntiqueWhite', 'DarkGoldenrod', 'AntiqueWhite', 'Gold'].map(rgb), 'Backgrounds of the five divs');"},
      {"name":"the circles are round and 80 x 80","code":"$$('.circle').forEach((d) => { near(box(d).width, 80, 0.5, 'Width of a circle on the screen'); near(box(d).height, 80, 0.5, 'Height of a circle on the screen'); const r = css(d, 'border-top-left-radius'); assert(r.endsWith('%') ? parseFloat(r) >= 50 : parseFloat(r) >= 40, 'The corners are not round enough for a circle.'); });"}
    ] },
  { id: "e09-5", title: "A menu in one line", lvl: 2, lesson: "l09",
    task: [
      "Turn the list into a horizontal menu:",
      "- the list has no bullets, no margin and no padding",
      "- the `li` elements stand in one line, and each is 120px wide and 40px high",
      "- the item with the class `soon` is invisible, but its place stays empty",
      "- the item with the class `old` disappears completely, so the last item moves next to the empty place",
      "Use `display`, not flexbox. Do not change the HTML."
    ],
    starter: {"html":"<ul id=\"menu\">\n  <li>Home</li>\n  <li class=\"soon\">Shop</li>\n  <li class=\"old\">Forum</li>\n  <li>Contact</li>\n</ul>","css":"li { background-color: gold; }"},
    solution: {"html":"<ul id=\"menu\">\n  <li>Home</li>\n  <li class=\"soon\">Shop</li>\n  <li class=\"old\">Forum</li>\n  <li>Contact</li>\n</ul>","css":"li { background-color: gold; }\n\n#menu {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n#menu li {\n  display: inline-block;\n  width: 120px;\n  height: 40px;\n}\n#menu .soon { visibility: hidden; }\n#menu .old { display: none; }"},
    lock: ["html"],
    hints: [
      "Which `display` value stays in the line and still accepts a width?",
      "There are two ways to hide something. One keeps the place, the other does not. The bullets are removed with `list-style: none`."
    ],
    explain: [
      "- `inline` would ignore the 120px and `block` would put each item on its own line. `inline-block` does both things you need.",
      "- `.old` alone, with `display: none`, would lose against `#menu li { display: inline-block }`. That is why the selector is `#menu .old`."
    ],
    tests: [
      {"name":"no bullets, margin or padding on the list","code":"eq(css('#menu', 'list-style-type') === 'none' || $$('#menu li').every((l) => css(l, 'list-style-type') === 'none'), true, 'The bullets are removed');\neq([css('#menu', 'margin-top'), css('#menu', 'margin-bottom'), css('#menu', 'padding-left')], ['0px', '0px', '0px'], 'Top margin, bottom margin and left padding of the list');"},
      {"name":"the visible items are in one line, 120 x 40","code":"const l = $$('#menu li');\nfor (const i of [0, 3]) { near(box(l[i]).width, 120, 0.5, 'Width of ' + l[i].textContent); near(box(l[i]).height, 40, 0.5, 'Height of ' + l[i].textContent); }\nnear(box(l[0]).top, box(l[3]).top, 1, 'Top of Home compared with Contact');"},
      {"name":"Shop is invisible but keeps its place","code":"const s = $('.soon');\neq(css(s, 'visibility'), 'hidden', 'visibility of Shop');\nnear(box(s).width, 120, 0.5, 'Width of the empty place');"},
      {"name":"Forum is gone and Contact is next to the empty place","code":"eq(css('.old', 'display'), 'none', 'display of Forum');\nconst gap = box($$('#menu li')[3]).left - box('.soon').right;\nassert(gap >= -1 && gap < 15, 'Contact is not right after the empty place of Shop.');"}
    ] },
  { id: "e09-6", title: "Margins that behave", lvl: 3, lesson: "l09",
    task: [
      "Three problems with margins and heights:",
      "- the title's top margin of 30px comes out of the gold card. Keep `margin-top: 30px` on the `h2`, but make it stay **inside**: at least 30px of gold above the title, in both cards.",
      "- the empty space between the two cards must be exactly 40px",
      "- the `.text` boxes are **at most** 60px high. If the text is longer, a scrollbar appears. A short text needs no scrollbar, and its box stays small."
    ],
    starter: {"html":"<div class=\"card\" id=\"one\">\n  <h2>Long story</h2>\n  <div class=\"text\">Once upon a time there was a tapir who wanted to learn CSS. He read about margins every evening. The margins collapsed every evening too. He changed the padding, he changed the border, and one day the margin stayed inside. Then he slept well for the first time in a month.</div>\n</div>\n<div class=\"card\" id=\"two\">\n  <h2>Short story</h2>\n  <div class=\"text\">The end.</div>\n</div>","css":".card {\n  width: 250px;\n  background-color: gold;\n}\nh2 {\n  margin-top: 30px;\n  margin-bottom: 10px;\n}"},
    solution: {"html":"<div class=\"card\" id=\"one\">\n  <h2>Long story</h2>\n  <div class=\"text\">Once upon a time there was a tapir who wanted to learn CSS. He read about margins every evening. The margins collapsed every evening too. He changed the padding, he changed the border, and one day the margin stayed inside. Then he slept well for the first time in a month.</div>\n</div>\n<div class=\"card\" id=\"two\">\n  <h2>Short story</h2>\n  <div class=\"text\">The end.</div>\n</div>","css":".card {\n  width: 250px;\n  background-color: gold;\n  padding: 1px 10px 10px;\n  margin-bottom: 40px;\n}\nh2 {\n  margin-top: 30px;\n  margin-bottom: 10px;\n}\n.text {\n  max-height: 60px;\n  overflow: auto;\n}"},
    lock: ["html"],
    hints: [
      "A parent and its first child share their margins only if nothing stands between them. Put something there: a padding or a border.",
      "\"At most\" is `max-height`. For a scrollbar only when needed, `overflow` has a special value."
    ],
    explain: [
      "- One pixel of padding (or a border, or `display: flow-root`) separates the margins of the card and of the title, so the title keeps its 30px inside.",
      "- Between the cards, one `margin-bottom: 40px` is enough. If you give the cards 40px below **and** 40px above, the result is still 40px, because the margins collapse.",
      "- `height: 60px` would make the short box too high. `max-height` only sets a limit."
    ],
    tests: [
      {"name":"the title keeps its margin inside both cards","code":"for (const s of ['#one', '#two']) { const d = box(s + ' h2').top - box(s).top; assert(d >= 29.5, `In ${s} there are only ${Math.round(d)}px of gold above the title.`); eq(css(s + ' h2', 'margin-top'), '30px', 'margin-top of the h2'); }"},
      {"name":"40px between the cards","code":"near(box('#two').top - box('#one').bottom, 40, 0.5, 'Space between the cards');"},
      {"name":"the long text is limited and scrolls","code":"const t = $('#one .text');\nassert(box(t).height <= 60.5 && box(t).height > 20, `The long box is ${Math.round(box(t).height)}px high.`);\nassert(t.scrollHeight > t.clientHeight, 'The long text should be higher than its box.');\neq(css(t, 'overflow-y'), 'auto', 'overflow of the long box (a scrollbar only when needed)');"},
      {"name":"the short text stays small","code":"const h = box('#two .text').height;\nassert(h < 40, `The box of the short text is ${Math.round(h)}px high, although it has one line.`);\nassert(['auto'].includes(css('#two .text', 'overflow-y')), 'The boxes should show a scrollbar only when needed.');"}
    ] },
  { id: "e10-1", title: "Hold the circle", lvl: 1, lesson: "l10", src: "Exam 28 January 2025, 2",
    task: [
      "- While the mouse is **over** a `.box`, its background is `orange`.",
      "- While the mouse is **held down** on the `#circle`, its background **and** its text are `Red`.",
      "- Without the mouse, everything keeps the given colours.",
      "Try it in the preview, then run the tests."
    ],
    starter: {"html":"<div class=\"box\">A</div>\n<div class=\"box\">B</div>\n<div id=\"circle\">O</div>","css":".box, #circle {\n  width: 60px;\n  padding: 20px;\n  margin: 10px;\n  text-align: center;\n  background-color: gold;\n}\n#circle {\n  border-radius: 50%;\n  background-color: antiquewhite;\n}"},
    solution: {"html":"<div class=\"box\">A</div>\n<div class=\"box\">B</div>\n<div id=\"circle\">O</div>","css":".box, #circle {\n  width: 60px;\n  padding: 20px;\n  margin: 10px;\n  text-align: center;\n  background-color: gold;\n}\n#circle {\n  border-radius: 50%;\n  background-color: antiquewhite;\n}\n.box:hover { background-color: orange; }\n#circle:active {\n  background-color: Red;\n  color: Red;\n}"},
    lock: ["html"],
    hints: [
      "\"Over\" and \"held down\" are two different pseudo-classes.",
      "No space before the colon."
    ],
    explain: [
      "`:hover` starts when the mouse enters and `:active` lasts while the button is pressed. The 2025 papers say \"held down\" (`:active`), the paper of 7 June 2024 says \"passing over\" (`:hover`). Read the wording carefully.",
      "`#circle:active` is (1,1,0), so it beats `#circle` (1,0,0). `:active` alone would lose."
    ],
    tests: [
      {"name":"boxes turn orange under the mouse","code":"const state = (sel, prop, st) => { let v = null; const x = $(sel); for (const s of document.styleSheets) for (const r of s.cssRules) if (r.selectorText) for (const p of r.selectorText.split(',')) { let ok = false; try { ok = p.includes(st) && x.matches(p.split(st).join('').trim() || '*'); } catch (e) { ok = false; } if (ok) v = r.style.getPropertyValue(prop) || v; } return v; };\nconst v = state('.box', 'background-color', ':hover') || state('.box', 'background', ':hover');\nassert(v, 'There is no :hover rule for .box that sets the background.');\neq(rgb(v), rgb('orange'), 'Background of .box:hover');"},
      {"name":"the circle turns red while it is pressed","code":"const state = (sel, prop, st) => { let v = null; const x = $(sel); for (const s of document.styleSheets) for (const r of s.cssRules) if (r.selectorText) for (const p of r.selectorText.split(',')) { let ok = false; try { ok = p.includes(st) && x.matches(p.split(st).join('').trim() || '*'); } catch (e) { ok = false; } if (ok) v = r.style.getPropertyValue(prop) || v; } return v; };\nconst v = state('#circle', 'background-color', ':active') || state('#circle', 'background', ':active');\nassert(v, 'There is no :active rule for #circle that sets the background.');\neq(rgb(v), rgb('red'), 'Background of #circle:active');"},
      {"name":"the text of the circle turns red too","code":"const state = (sel, prop, st) => { let v = null; const x = $(sel); for (const s of document.styleSheets) for (const r of s.cssRules) if (r.selectorText) for (const p of r.selectorText.split(',')) { let ok = false; try { ok = p.includes(st) && x.matches(p.split(st).join('').trim() || '*'); } catch (e) { ok = false; } if (ok) v = r.style.getPropertyValue(prop) || v; } return v; };\nconst v = state('#circle', 'color', ':active');\nassert(v, 'There is no :active rule for #circle that sets the text colour.');\neq(rgb(v), rgb('red'), 'Text colour of #circle:active');"},
      {"name":"the :active rule is stronger than the given rule for #circle","code":"let ok = false;\nfor (const s of document.styleSheets) for (const r of s.cssRules) if (r.selectorText) for (const p of r.selectorText.split(',')) if (p.includes(':active') && (p.includes('#') || r.style.getPropertyPriority('background-color'))) ok = true;\nassert(ok, 'The rule with :active needs the id #circle in its selector, otherwise \"#circle { background-color: antiquewhite }\" wins.');\neq([css('.box', 'background-color'), css('#circle', 'background-color')], [rgb('gold'), rgb('antiquewhite')], 'Backgrounds without the mouse');"}
    ] },
  { id: "e10-2", title: "A striped table", lvl: 2, lesson: "l10",
    task: [
      "Style the rows without adding classes. The rules must also work if the table gets more rows.",
      "- the first row: background `indigo`, text `white`",
      "- after it, every second row: rows 3, 5, 7 and so on have the background `lavender`",
      "- rows 2, 4, 6 and so on have no background",
      "- the last row: bold text (700)"
    ],
    starter: {"html":"<table>\n  <tr><td>Name</td><td>Mark</td></tr>\n  <tr><td>Ana</td><td>9</td></tr>\n  <tr><td>Bogdan</td><td>7</td></tr>\n  <tr><td>Cristina</td><td>10</td></tr>\n  <tr><td>Dan</td><td>5</td></tr>\n  <tr><td>Average</td><td>7.75</td></tr>\n</table>","css":""},
    solution: {"html":"<table>\n  <tr><td>Name</td><td>Mark</td></tr>\n  <tr><td>Ana</td><td>9</td></tr>\n  <tr><td>Bogdan</td><td>7</td></tr>\n  <tr><td>Cristina</td><td>10</td></tr>\n  <tr><td>Dan</td><td>5</td></tr>\n  <tr><td>Average</td><td>7.75</td></tr>\n</table>","css":"tr:nth-child(odd) { background-color: lavender; }\ntr:first-child {\n  background-color: indigo;\n  color: white;\n}\ntr:last-child { font-weight: bold; }"},
    lock: ["html"],
    hints: [
      "Rows 1, 3, 5 are the odd ones. The first row is odd too, so two rules match it. Which one must come later?",
      "You can also start at 3 with a formula: `2n+3`."
    ],
    explain: [
      "`tr:nth-child(odd)` and `tr:first-child` are both (0,1,1), so the later one wins in row 1. In the other order, the first row would be lavender.",
      "With `tr:nth-child(2n+3)` (3, 5, 7...) the two rules never meet, and the order does not matter."
    ],
    tests: [
      {"name":"the first row is indigo with white text","code":"eq(css('tr:first-child', 'background-color'), rgb('indigo'), 'Background of row 1');\neq(css('tr:first-child td', 'color'), rgb('white'), 'Text colour of row 1');"},
      {"name":"rows 3 and 5 are lavender, 2, 4 and 6 are not","code":"eq($$('tr').slice(1).map((r) => css(r, 'background-color') === rgb('lavender')), [false, true, false, true, false], 'Lavender in rows 2 to 6');"},
      {"name":"only the last row is bold","code":"eq($$('tr').map((r) => css(r.cells[0], 'font-weight')), ['400', '400', '400', '400', '400', '700'], 'font-weight of the rows');"},
      {"name":"it works with two more rows","code":"$('tbody').insertAdjacentHTML('beforeend', '<tr><td>x</td></tr><tr><td>y</td></tr>');\nconst r = $$('tr');\neq([css(r[6], 'background-color'), css(r[7], 'background-color')], [rgb('lavender'), 'rgba(0, 0, 0, 0)'], 'Backgrounds of the new rows 7 and 8');\neq([css(r[5].cells[0], 'font-weight'), css(r[7].cells[0], 'font-weight')], ['400', '700'], 'font-weight of row 6 and of the new last row');"}
    ] },
  { id: "e10-3", title: "Count the children", lvl: 2, lesson: "l10", src: "Lecture 4, slides 10 to 12",
    task: [
      "The article mixes several tags. Use `:first-of-type`, `:nth-child`, `:nth-of-type` or `:last-child`, without changing the HTML:",
      "- the **first paragraph** of the article: `font-size` 22px",
      "- the **third paragraph** of the article: `crimson`",
      "- the element that is the **last child** of the article, whatever its tag: background `gold`",
      "- every **second** list item (2, 4, 6...): `teal`"
    ],
    starter: {"html":"<article>\n  <h2>Tapirs</h2>\n  <p id=\"p1\">They eat leaves.</p>\n  <ul>\n    <li>grass</li><li>fruit</li><li>buds</li><li>berries</li><li>bark</li>\n  </ul>\n  <p id=\"p2\">They swim well.</p>\n  <h2>Where?</h2>\n  <p id=\"p3\">In South America and Asia.</p>\n  <p id=\"p4\">Mostly near water.</p>\n  <div id=\"end\">The end</div>\n</article>","css":""},
    solution: {"html":"<article>\n  <h2>Tapirs</h2>\n  <p id=\"p1\">They eat leaves.</p>\n  <ul>\n    <li>grass</li><li>fruit</li><li>buds</li><li>berries</li><li>bark</li>\n  </ul>\n  <p id=\"p2\">They swim well.</p>\n  <h2>Where?</h2>\n  <p id=\"p3\">In South America and Asia.</p>\n  <p id=\"p4\">Mostly near water.</p>\n  <div id=\"end\">The end</div>\n</article>","css":"article p:first-of-type { font-size: 22px; }\narticle p:nth-of-type(3) { color: crimson; }\narticle > :last-child { background-color: gold; }\nli:nth-child(even) { color: teal; }"},
    lock: ["html"],
    hints: [
      "Write two numbers next to each tag: which child it is, and which one of its own type.",
      "The first child of the article is the `h2`, so `p:first-child` finds nothing."
    ],
    explain: [
      "- `p:nth-of-type(3)` counts only paragraphs: `#p1`, `#p2`, `#p3`. The same element is child 6, so `p:nth-child(6)` works too, but it breaks if somebody adds a heading.",
      "- `article > :last-child` needs the `>`. With a space, the last `li` would be gold too, because it is the last child of its `ul`."
    ],
    tests: [
      {"name":"the first paragraph is 22px, and only that one","code":"eq(['#p1', '#p2', '#p3', '#p4'].map((s) => css(s, 'font-size')), ['22px', '16px', '16px', '16px'], 'Font sizes of the four paragraphs');"},
      {"name":"the third paragraph is crimson, and only that one","code":"eq(['#p1', '#p2', '#p3', '#p4'].map((s) => css(s, 'color') === rgb('crimson')), [false, false, true, false], 'Which paragraphs are crimson');"},
      {"name":"only the last child of the article is gold","code":"eq(css('#end', 'background-color'), rgb('gold'), 'Background of the last child');\nassert($$('article *').filter((e) => css(e, 'background-color') === rgb('gold')).length === 1, 'Other elements are gold too, for example the last list item.');"},
      {"name":"every second list item is teal","code":"eq($$('li').map((l) => css(l, 'color') === rgb('teal')), [false, true, false, true, false], 'Which list items are teal');"}
    ] },
  { id: "e10-4", title: "All except the circle", lvl: 2, lesson: "l10", src: "Exam 27 January 2025, 1",
    task: [
      "Colours and borders from the bird in the exam:",
      "- all the `div` elements in `.container` **except** `#circle`: background `#fbec5d`, a dotted border of 3px in `Indigo`",
      "- the exceptions are `#A` and `#E` (the beak and the feet): same border, but background `DarkOrange`",
      "- `#circle`: background `Ivory`, no border, `border-radius` 50%",
      "- use `:not()` in at least one selector"
    ],
    starter: {"html":"<div class=\"container\">\n  <div id=\"A\">A</div>\n  <div id=\"O\">O</div>\n  <div id=\"circle\">*</div>\n  <div id=\"B\">B</div>\n  <div id=\"C\">C</div>\n  <div id=\"D\">D</div>\n  <div id=\"E\">E</div>\n</div>","css":".container div {\n  padding: 26px;\n  margin: 4px;\n  text-align: center;\n}"},
    solution: {"html":"<div class=\"container\">\n  <div id=\"A\">A</div>\n  <div id=\"O\">O</div>\n  <div id=\"circle\">*</div>\n  <div id=\"B\">B</div>\n  <div id=\"C\">C</div>\n  <div id=\"D\">D</div>\n  <div id=\"E\">E</div>\n</div>","css":".container div {\n  padding: 26px;\n  margin: 4px;\n  text-align: center;\n}\n.container div:not(#circle) {\n  background-color: #fbec5d;\n  border: 3px dotted Indigo;\n}\n.container div#A, .container div#E { background-color: DarkOrange; }\n#circle {\n  background-color: Ivory;\n  border-radius: 50%;\n}"},
    lock: ["html"],
    hints: [
      "\"All except the circle\" is one selector: the general one, followed by `:not(...)`.",
      "If `#A` stays yellow, count: `.container div:not(#circle)` contains an id, so it is (1,1,1)."
    ],
    explain: [
      "The surprise is the specificity of `:not(#circle)`: the id inside counts. `#A` alone is (1,0,0) and loses to (1,1,1). `.container div#A` is also (1,1,1) and wins because it comes later.",
      "`#circle` needs no `border: none` here, because the `:not` rule never gave it a border."
    ],
    tests: [
      {"name":"the dotted border on every div except the circle","code":"$$('.container div').filter((d) => d.id !== 'circle').forEach((d) => eq([css(d, 'border-top-width'), css(d, 'border-top-style'), css(d, 'border-top-color')], ['3px', 'dotted', rgb('Indigo')], 'Border of #' + d.id));"},
      {"name":"the yellow and orange backgrounds","code":"eq(['#O', '#B', '#C', '#D'].map((s) => css(s, 'background-color')), Array(4).fill(rgb('#fbec5d')), 'Backgrounds of #O, #B, #C, #D');\neq(['#A', '#E'].map((s) => css(s, 'background-color')), Array(2).fill(rgb('DarkOrange')), 'Backgrounds of #A and #E');"},
      {"name":"the circle","code":"eq(css('#circle', 'background-color'), rgb('Ivory'), 'Background of the circle');\nassert(css('#circle', 'border-top-style') === 'none' || css('#circle', 'border-top-width') === '0px', 'The circle must not have a border.');\neq(css('#circle', 'border-top-left-radius'), '50%', 'border-radius of the circle');"},
      {"name":":not() is used","code":"let used = false;\nfor (const s of document.styleSheets) for (const r of s.cssRules) if (r.selectorText && r.selectorText.includes(':not(')) used = true;\nassert(used, 'No selector contains :not().');"}
    ] },
  { id: "e10-5", title: "Content from CSS", lvl: 2, lesson: "l10",
    task: [
      "Add these signs with `::before` and `::after`. The HTML stays as it is:",
      "- after every element with class `required`: the text ` *` (a space and a star) in `red`",
      "- before every link whose address starts with `https`: the text `↗ ` (an arrow and a space)",
      "- before every element with class `online`: an **empty** round dot, 12px wide and 12px high, with the background `green` and `border-radius` 50%, in the line with the text"
    ],
    starter: {"html":"<p><label class=\"required\">Name</label> <input></p>\n<p><label>Phone</label> <input></p>\n<p><a id=\"ext\" href=\"https://unibuc.ro\">University</a> <a id=\"int\" href=\"page.html\">Next page</a></p>\n<p><span class=\"online\">Ana</span> <span>Dan</span></p>","css":""},
    solution: {"html":"<p><label class=\"required\">Name</label> <input></p>\n<p><label>Phone</label> <input></p>\n<p><a id=\"ext\" href=\"https://unibuc.ro\">University</a> <a id=\"int\" href=\"page.html\">Next page</a></p>\n<p><span class=\"online\">Ana</span> <span>Dan</span></p>","css":".required::after {\n  content: \" *\";\n  color: red;\n}\na[href^=\"https\"]::before { content: \"↗ \"; }\n.online::before {\n  content: \"\";\n  display: inline-block;\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background-color: green;\n}"},
    lock: ["html"],
    hints: [
      "Every `::before` and `::after` needs one special property, even for an empty dot.",
      "A pseudo-element is inline at first, and inline boxes ignore `width` and `height`. Which `display` stays in the line and accepts sizes?"
    ],
    explain: [
      "`content` creates the box. For the dot it is an empty string, and the size comes from `width` and `height`, which need `inline-block`.",
      "The added text is not in the DOM: `textContent` of the label is still `Name`, and users cannot select the star with the mouse in most browsers."
    ],
    tests: [
      {"name":"a red star after the required label only","code":"eq(css('.required', 'content', '::after').replace(/['\"]/g, ''), ' *', 'content of .required::after');\neq(css('.required', 'color', '::after'), rgb('red'), 'Colour of the star');\neq(css('label:not(.required)', 'content', '::after'), 'none', 'content after the other label');\nassert(css('.required', 'color') !== rgb('red'), 'The label itself should not be red, only the star.');"},
      {"name":"an arrow before https links only","code":"eq(css('#ext', 'content', '::before').replace(/['\"]/g, ''), '↗ ', 'content of the https link, ::before');\neq(css('#int', 'content', '::before'), 'none', 'content before the other link');"},
      {"name":"the dot is an empty round 12 x 12 box","code":"eq(css('.online', 'content', '::before'), '\"\"', 'content of .online::before');\neq([css('.online', 'width', '::before'), css('.online', 'height', '::before')], ['12px', '12px'], 'Width and height of the dot');\neq(css('.online', 'background-color', '::before'), rgb('green'), 'Background of the dot');\neq(css('.online', 'border-top-left-radius', '::before'), '50%', 'border-radius of the dot');"},
      {"name":"the dot is in the line, and the HTML is unchanged","code":"assert(['inline-block', 'inline-flex', 'inline-grid'].includes(css('.online', 'display', '::before')), 'The dot should stay in the line and accept a size.');\neq(text('.online'), 'Ana', 'Text of the element in the HTML');"}
    ] },
  { id: "e10-6", title: "A dark theme with variables", lvl: 3, lesson: "l10",
    task: [
      "Rewrite the CSS with variables, so that a theme can be changed in one place.",
      "- in `:root`, define `--bg` as `white`, `--text` as `black`, `--accent` as `teal`",
      "- the class `dark` defines them again: `--bg` is `#222222`, `--text` is `white`, `--accent` is `gold`",
      "- `.card` uses `--bg` for its background and `--text` for its text. Its border is 2px, solid, in the colour `--accent`.",
      "- `.card a` uses `--accent` for its colour, with `red` as the spare value if `--accent` is not defined"
    ],
    starter: {"html":"<div class=\"card\" id=\"day\">Light card with a <a href=\"#\">link</a></div>\n<div class=\"dark\">\n  <div class=\"card\" id=\"night\">Dark card with a <a href=\"#\">link</a></div>\n</div>","css":".card {\n  padding: 15px;\n  margin: 10px;\n  background-color: white;\n  color: black;\n  border: 2px solid teal;\n}\n.card a { color: teal; }"},
    solution: {"html":"<div class=\"card\" id=\"day\">Light card with a <a href=\"#\">link</a></div>\n<div class=\"dark\">\n  <div class=\"card\" id=\"night\">Dark card with a <a href=\"#\">link</a></div>\n</div>","css":":root {\n  --bg: white;\n  --text: black;\n  --accent: teal;\n}\n.dark {\n  --bg: #222222;\n  --text: white;\n  --accent: gold;\n}\n.card {\n  padding: 15px;\n  margin: 10px;\n  background-color: var(--bg);\n  color: var(--text);\n  border: 2px solid var(--accent);\n}\n.card a { color: var(--accent, red); }"},
    lock: ["html"],
    hints: [
      "Define with two dashes: `--bg: white;`. Read with `var(--bg)`.",
      "The spare value is the second argument of `var()`.",
      "You need no rule like `.dark .card`. The cards inherit the variables."
    ],
    explain: [
      "There is only one rule for `.card`, and it gives two looks. The dark card looks for `--bg` in itself, then in its parents, and finds `.dark` before `:root`.",
      "The spare value is used only when the variable is not defined anywhere above the element."
    ],
    tests: [
      {"name":"the light card","code":"eq([css('#day', 'background-color'), css('#day', 'color'), css('#day', 'border-top-color'), css('#day a', 'color')], ['white', 'black', 'teal', 'teal'].map(rgb), 'Background, text, border and link of the light card');\neq(css(document.documentElement, '--accent').trim(), 'teal', 'The variable --accent in :root');"},
      {"name":"the dark card","code":"eq([css('#night', 'background-color'), css('#night', 'color'), css('#night', 'border-top-color'), css('#night a', 'color')], ['#222222', 'white', 'gold', 'gold'].map(rgb), 'Background, text, border and link of the dark card');"},
      {"name":"changing the variables changes the card","code":"const s = document.documentElement.style;\ns.setProperty('--bg', 'pink'); s.setProperty('--text', 'navy'); s.setProperty('--accent', 'orange');\nawait wait(20);\neq([css('#day', 'background-color'), css('#day', 'color'), css('#day', 'border-top-color'), css('#day a', 'color')], ['pink', 'navy', 'orange', 'orange'].map(rgb), 'The light card after changing the three variables');"},
      {"name":"the spare value of the link is red","code":"$('#day').style.setProperty('--accent', 'initial');\nawait wait(20);\neq(css('#day a', 'color'), rgb('red'), 'Colour of the link when --accent is not defined');"}
    ] }
]);
