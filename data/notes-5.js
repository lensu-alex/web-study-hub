window.WEB_TITLES = Object.assign(window.WEB_TITLES || {}, {
  c7: {
    1: "Lecture 7: DOM",
    2: "The window object",
    3: "window.document and other properties",
    4: "DOM: Document Object Model",
    5: "The page as a tree",
    6: "Parent, child, sibling",
    7: "Every node has a type",
    8: "The hierarchy of DOM types",
    9: "Tags become objects, attributes become properties",
    10: "The style property",
    11: "Example: an image as an object",
    12: "Why scripts in head find nothing",
    13: "window.onload",
    14: "Try it: load",
    15: "Finding elements",
    16: "Collections are not arrays",
    17: "Solution: h1 directly inside section.special",
    18: "Try it: a live collection",
    19: "Try it: a static collection",
    20: "Quiz: renaming a class in a live collection",
    21: "innerHTML",
    22: "textContent",
    23: "Kinds of nodes",
    24: "nodeValue, nodeName, nodeType",
    25: "Moving through the tree, all nodes",
    26: "Try it: childNodes",
    27: "Moving through the tree, elements only",
    28: "Try it: children",
    29: "Quiz: find an ancestor by class",
    30: "Quiz: count siblings of the same type",
    31: "Create, insert, remove, replace",
    32: "Try it: build a list item",
    33: "Three ways to reach an attribute",
    34: "Properties and attribute methods",
    35: "Try it: change an image source",
    36: "The attributes list",
    37: "JavaScript and the style object",
    38: "Try it: change the style",
    39: "classList",
    40: "Printing a classList",
    41: "The methods of classList",
    42: "Questions"
  },
  c8: {
    1: "Lecture 8: Events",
    2: "The button element",
    3: "The onclick attribute",
    4: "Handlers written in the HTML",
    5: "The onclick property",
    6: "What an event is",
    7: "The event object",
    8: "type, target, currentTarget, timeStamp",
    9: "Try it: event properties",
    10: "Mouse events",
    11: "Mouse event properties",
    12: "Try it: mouse positions",
    13: "pageY and clientY in a picture",
    14: "Keyboard events",
    15: "Try it: react to keys",
    16: "addEventListener and removeEventListener",
    17: "From onclick to addEventListener",
    18: "How the handler gets the event",
    19: "Several handlers, in order",
    20: "useCapture",
    21: "Bubbling and capturing",
    22: "E1 around E2",
    23: "Try it: mixed capture and bubbling",
    24: "stopPropagation",
    25: "Try it: stopPropagation",
    26: "stopImmediatePropagation",
    27: "Try it: stopImmediatePropagation",
    28: "preventDefault",
    29: "setTimeout",
    30: "setInterval",
    31: "Try it: stop an interval",
    32: "The value is read when the function runs",
    33: "var in a loop",
    34: "Try it: arguments of setTimeout",
    35: "Try it: let in a loop with a timer",
    36: "getComputedStyle",
    37: "Try it: read the final style",
    38: "One window for each document",
    39: "Windows of iframes",
    40: "window.location",
    41: "Going to another page",
    42: "window.history",
    43: "window.screen",
    44: "window.open",
    45: "Closing an opened window",
    46: "Questions"
  }
});
window.WEB_NOTES = Object.assign(window.WEB_NOTES || {}, {
  c7: {
    1: [
      "Title slide. This lecture is about how JavaScript reads and changes the page. The exam part B (the small games) is built on it."
    ],
    2: [
      "Every open tab has one object called `window`. It stands for the tab itself, and everything JavaScript can reach in the browser hangs from it.",
      "- The picture shows boxes inside boxes: `window` contains `history`, `location` and `document`, and `document` contains the elements of the page.",
      "- `window` is also the **global object**. A variable written with `var` at the top level of a script becomes a property of it.",
      "- You may leave out the word `window`: `alert(\"hi\")` and `window.alert(\"hi\")` are the same call.",
      "    var a = 5;",
      "    let b = 7;",
      "    console.log(window.a);  // 5",
      "    console.log(window.b);  // undefined, because let does not create a property",
      "! `window` = the tab. `document` = the page inside the tab."
    ],
    3: [
      "`window.document` is the object for the page itself. Because `window.` is optional, everybody writes just `document`.",
      "- `history`: the pages visited in this tab.",
      "- `location`: the address of the page.",
      "- `console`: where `console.log` writes.",
      "- `localStorage` and `sessionStorage`: small text storage in the browser (a later lecture, and part of every past exam).",
      "The comment \"reference\" on the slide means that `window.document` does not copy the page. It points to the one real page, so changing the object changes what you see."
    ],
    4: [
      "**DOM** = Document Object Model. The browser reads the HTML text once and builds a tree of objects from it. JavaScript works on this tree, never on the HTML file.",
      "- **API** = a set of functions and objects somebody else offers you. The DOM is an API offered by the browser. It is not part of the JavaScript language, so Node.js has no `document`.",
      "- **Node** = one object in the tree.",
      "- If JavaScript changes the tree, the screen changes at once. The `.html` file on disk stays as it was.",
      "! \"View source\" shows the original text. The Elements panel in DevTools shows the DOM as it is now."
    ],
    5: [
      "The same page written as text and drawn as a tree:",
      "    <html>",
      "      <head><title>..</title><meta></head>",
      "      <body><h1>..</h1><p><a>..</a></p></body>",
      "    </html>",
      "- `document` is at the top. It is not a tag. Its only element child is `<html>`, which you get with `document.documentElement`.",
      "- `document.head` and `document.body` give the next two directly.",
      "- An element written inside another one is its **child**. Here `<a>` is a child of `<p>` and a descendant of `<body>`.",
      "The drawing leaves out the text nodes. The words inside `<h1>` are a node too (slide 23)."
    ],
    6: [
      "Every node knows its neighbours:",
      "- **parent**: the node directly around it. Each node has at most one.",
      "- **child**: a node directly inside it. There may be many.",
      "- **sibling**: another node with the same parent.",
      "**Ancestor** means parent, parent of the parent, and so on. **Descendant** means child, child of a child, and so on.",
      "The box in the middle also says that a node is an ordinary object: it has properties (`id`, `textContent`) and methods (`remove()`, `append()`)."
    ],
    7: [
      "What an object can do depends on what it stands for. All elements share some things, for example `id` and `classList`. Some things exist only on certain elements:",
      "- `<input>` has `value`.",
      "- `<img>` has `src` and `alt`.",
      "- `<a>` has `href`.",
      "- `<table>` has `rows` and `insertRow()`.",
      "A common mistake is to read `.value` from a `<div>` or a `<p>`. There is no error. You get `undefined`. For those elements you want `.textContent`."
    ],
    8: [
      "Read the picture from left to right. Each type gets everything from the type on its left and adds its own things.",
      "- `Node`: `parentNode`, `childNodes`, `textContent`. Everything in the tree is a Node.",
      "- `Element`: `id`, `classList`, `children`, `querySelector`.",
      "- `HTMLElement`: `style`, `onclick`, `click()`.",
      "- `HTMLInputElement` and the others: what is special to one tag.",
      "    const p = document.createElement(\"p\");",
      "    console.log(p instanceof HTMLParagraphElement);  // true",
      "    console.log(p instanceof Element);               // true",
      "    console.log(p instanceof Node);                  // true",
      "You do not have to learn the names. Know that Text and Comment are Nodes but **not** Elements."
    ],
    9: [
      "For every tag there is an object. For the standard attributes there is a property on that object, usually with the same name.",
      "- `id` stays `id`, `src` stays `src`.",
      "- `class` becomes **`className`**, because `class` is a reserved word in JavaScript.",
      "- `style` becomes an object, not a text (next slide).",
      "Correction: the slide says \"for any attribute\". It is true only for the standard ones. An invented attribute such as `<p mood=\"happy\">` gives no `p.mood`. Read it with `p.getAttribute(\"mood\")`. For your own data use `data-` attributes: `<p data-mood=\"happy\">` is read as `p.dataset.mood`.",
      "! In JavaScript write `el.className` or `el.classList`, never `el.class`."
    ],
    10: [
      "`el.style` holds the CSS written directly on the element, in its `style` attribute. Setting a property there is the same as writing it in the HTML.",
      "- CSS names with a dash lose the dash and take a capital: `background-color` becomes `backgroundColor`, `font-size` becomes `fontSize`.",
      "- Values are always strings, and lengths need a unit.",
      "    el.style.width = \"100px\";      // works",
      "    el.style.width = 100;          // ignored, no unit",
      "    el.style.background-color = \"blue\";  // SyntaxError: read as a minus",
      "Small correction: the interface is named `CSSStyleDeclaration`, not `Style`. Slide 37 has the right name."
    ],
    11: [
      "The function finds the image by its id, then changes two of its properties. The new border appears immediately.",
      "- `x.alt = ...` changes the attribute `alt`.",
      "- `x.style.border = ...` adds an inline style.",
      "Two details of the drawing are not exact. For HTML elements `tagName` is in capital letters, so it gives `\"IMG\"`. And `x.src` gives the full address, for example `\"https://site.ro/cat.png\"`. To read exactly what was typed use `x.getAttribute(\"src\")`.",
      "    if (x.tagName === \"img\") { }   // never true",
      "    if (x.tagName === \"IMG\") { }   // right"
    ],
    12: [
      "The browser reads the file from top to bottom. When it meets a `<script>`, it stops and runs it. If the script is in `<head>`, `<body>` has not been read yet, so its elements do not exist.",
      "    <head><script>",
      "      document.getElementById(\"a\").textContent = \"hi\";",
      "      // TypeError: getElementById returned null",
      "    <\/script></head>",
      "    <body><p id=\"a\"></p></body>",
      "There are three good solutions:",
      "- put the `<script>` at the end of `<body>`,",
      "- write `<script src=\"app.js\" defer>`: the browser runs it after the whole page is read,",
      "- wait for the `load` event (next slide).",
      "! \"Cannot set properties of null\" nearly always means: wrong id, or the script ran too early."
    ],
    13: [
      "`load` is an event: a signal from the browser. It is sent when the page and its images and styles are ready. The function you store in `window.onload` is called at that moment.",
      "    window.onload = myMain;     // right: gives the function",
      "    window.onload = myMain();   // wrong: runs it now and stores the result",
      "- `window.onload` keeps only **one** function. If you set it twice, the second one replaces the first.",
      "- `window.addEventListener(\"load\", f)` can be used many times.",
      "- `DOMContentLoaded` is a similar event on `document`. It comes earlier: the tree is ready, the images may still be loading."
    ],
    14: [
      "The code on the slide is inside a comment `/* ... */`, so at first nothing happens. Delete `/*` and `*/` and run it: the picture gets a pink border.",
      "Then try to delete the line `window.onload = change;` and call `change();` directly in its place. The script is in `<head>`, so `getElementById` returns `null` and the console shows a TypeError."
    ],
    15: [
      "Two functions give **one** element, or `null` if there is none:",
      "- `document.getElementById(\"menu\")`: the name of the id, without `#`.",
      "- `document.querySelector(\"#menu li\")`: any CSS selector, gives the **first** match.",
      "The others give a **collection** (a list, possibly empty, never `null`).",
      "- **live** collection: always up to date. If an element with that class appears later, it is in the list.",
      "- **static** collection: a photo taken at the moment of the call.",
      "`getElementsByClassName`, `getElementsByTagName` and `getElementsByName` are live. `querySelectorAll` is static.",
      "! The dot and the `#` are written only in `querySelector` and `querySelectorAll`. `getElementsByClassName(\".old\")` finds nothing."
    ],
    16: [
      "You can use `c.length` and `c[0]`, but methods such as `map`, `filter` and `push` do not exist on a collection.",
      "    const c = document.querySelectorAll(\"p\");",
      "    c.map(p => p.id);          // TypeError: c.map is not a function",
      "    [...c].map(p => p.id);     // works, [...c] makes a real array",
      "    Array.from(c).map(p => p.id);  // the same",
      "More exact than the slide: a NodeList (from `querySelectorAll`) does have `forEach`. An HTMLCollection (from `getElementsByClassName`) does not. A `for (const p of c)` loop works on both.",
      "For the exercise: \"direct descendants\" means children, so think of the CSS sign `>`."
    ],
    17: [
      "`section.special > h1` = every `h1` whose **parent** is a `section` with the class `special`. Without `>` it would also count an `h1` deeper inside.",
      "Careful if you copy the code: the quotes on the slide are the curly ones from a text editor (`“ ”`). JavaScript accepts only `\"`, `'` and the backtick, so the line as printed is a SyntaxError.",
      "    const col = document.querySelectorAll(\"section.special > h1\");",
      "    alert(col.length);",
      "`section .special > h1` with a space is something else: an `h1` inside a `.special` element that is inside a section."
    ],
    18: [
      "Three paragraphs have the class `abc`. `p1` does not have it at first. The code copies the collection into the array `v`, then gives `p1` the class.",
      "- First message: collection 3, array 3.",
      "- Second message: collection **4**, array 3.",
      "The collection from `getElementsByClassName` is live, so it grew by itself. The array is a normal copy, so it did not.",
      "Delete `/*` and `*/` to run it."
    ],
    19: [
      "The same page, but now the list comes from `querySelectorAll(\".abc\")`.",
      "- First message: collection 3, array 3.",
      "- Second message: collection **3**, array 3.",
      "The list was made before `p1` got the class and it is never updated. To see the new element, call `querySelectorAll` again.",
      "! Same page, same change. `getElementsByClassName` says 4, `querySelectorAll` says 3. This is a perfect multiple choice question."
    ],
    20: [
      "It does **not** work. It changes only every second element.",
      "Take three elements A, B, C with the class `old`:",
      "- `i = 0`: A becomes `new`, so it leaves the live collection at once. Now the collection is B, C.",
      "- `i = 1`: `collection[1]` is C. C is changed. B was jumped over.",
      "- `i = 2`: the length is now 1, the loop ends. B is still `old`.",
      "Two repairs:",
      "    document.querySelectorAll(\".old\")",
      "      .forEach(e => e.className = \"new\");        // static list",
      "    while (collection.length > 0)",
      "      collection[0].className = \"new\";           // always the first",
      "Going backwards, from `length - 1` to 0, also works."
    ],
    21: [
      "`el.innerHTML` is the HTML text **inside** the element. The tag of the element itself is not included.",
      "- Reading gives a string with tags.",
      "- Writing replaces **all** the old content, and the browser turns tags in the string into real elements.",
      "    div.innerHTML = \"<b>Hi</b>\";    // shows a bold Hi",
      "    div.innerHTML = \"\";             // empties the element",
      "    div.innerHTML += \"<p>x</p>\";    // rebuilds everything inside: old listeners are lost",
      "! Never put text typed by a user into `innerHTML`. If it contains HTML, it becomes part of your page.",
      "The slide writes `<--! ... -->`. A real HTML comment is `<!-- ... -->`."
    ],
    22: [
      "`el.textContent` is only the text, from the element and everything inside it, without tags.",
      "- Reading joins the text of all descendants.",
      "- Writing puts the string on the page exactly as it is. Tags are shown as characters, not interpreted.",
      "    p.textContent = \"<b>Hi</b>\";   // you see the characters <b>Hi</b>",
      "For the example, the exact result keeps the spaces around \"the best\": `It was  the best  of times.` has two spaces in two places. On the screen many spaces are shown as one.",
      "! Text only: `textContent`. Need tags: `innerHTML`. `div.innerText` is similar to `textContent` but skips hidden text."
    ],
    23: [
      "Three kinds matter:",
      "- the `document` node, the root,",
      "- **Element** nodes, one for each tag,",
      "- **Text** nodes, one for each piece of text.",
      "`<p>Hello <b>you</b></p>` has **four** nodes: the element `p`, the text \"Hello \", the element `b` and its text \"you\". A comment `<!-- ... -->` is a node as well, of type Comment.",
      "! Spaces and new lines between tags are text too. That is why `childNodes` often has more items than you expect."
    ],
    24: [
      "- `nodeValue`: the text of a Text or Comment node. For an element it is `null`.",
      "- `nodeName`: the tag in capital letters (`\"P\"`), or `\"#text\"`, `\"#comment\"`, `\"#document\"`.",
      "- `nodeType`: a number. 1 element, 3 text, 8 comment, 9 document.",
      "The example shows `nodeValue: null`, `nodeName: P`, `nodeType: 1`. The words \"Everybody wants to be a cat!\" are not in the `p` itself. They are in its child:",
      "    p.firstChild.nodeValue   // \"Everybody wants to be a cat!\"",
      "    p.firstChild.nodeName    // \"#text\""
    ],
    25: [
      "From one node you can step to its neighbours. These six properties see **every** node: elements, texts and comments.",
      "    <ul id=\"u\">",
      "      <li>A</li>",
      "    </ul>",
      "    u.firstChild         // the text node with the new line and spaces, not the li",
      "    u.childNodes.length  // 3: text, li, text",
      "If there is no neighbour you get `null`. The parent of `<html>` is `document`, and the parent of `document` is `null`.",
      "They are properties, so no brackets: `u.firstChild`, not `u.firstChild()`."
    ],
    26: [
      "The script writes the name of every child node of `body`. You will see `#text` between almost all the others. Those are the new lines and spaces in the file. The comment appears as `#comment`.",
      "The final `alert` shows `STRONG`: in the paragraph `list`, `<strong>` comes right after `<p id=\"list\">` with no space, so the first child is the element.",
      "Remember that `load` runs after the whole page is read, so the last white space of the body is there too."
    ],
    27: [
      "The right column skips texts and comments. This is what you want most of the time.",
      "    <ul id=\"u\">",
      "      <li>A</li>",
      "      <li>B</li>",
      "    </ul>",
      "    u.children.length             // 2",
      "    u.firstElementChild           // li A",
      "    u.lastElementChild            // li B",
      "    u.firstElementChild.nextElementSibling  // li B",
      "`secondChild(e)` on the slide is an ordinary function. It fails with a TypeError if `e` has no children at all, because `null.nextElementSibling` is not allowed. Shorter: `e.children[1]`, which gives `undefined` if it does not exist.",
      "! `children` = elements only. `childNodes` = everything."
    ],
    28: [
      "The same page as slide 26, with `children` in place of `childNodes`. The `#text` and `#comment` lines are gone. You get P, DIV, P, BR, IMG, P.",
      "The heading in the page still says `document.body.childNodes:`. It was copied from the other example. It should say `children`."
    ],
    29: [
      "The function climbs from parent to parent until it finds the class. If it arrives at `<html>`, it gives up and returns `null`.",
      "Two limits of this version: it never checks `<html>` itself, and for an element that is not in the page it reaches `null` and stops with a TypeError. A safer loop:",
      "    let p = e.parentElement;",
      "    while (p) {",
      "      if (p.classList.contains(className)) return p;",
      "      p = p.parentElement;",
      "    }",
      "    return null;",
      "Today there is a built-in method: `e.closest(\".name\")`. Careful: `closest` starts with `e` **itself**, not with its parent."
    ],
    30: [
      "The idea: look at all the children of the parent and count those with the same tag. The element counts itself too, so the counter starts at -1.",
      "**Mistake on the slide**: the variable is called `no`, but the last line is `return nr;`. That gives `ReferenceError: nr is not defined`. It must be `return no;`.",
      "A shorter version:",
      "    const siblings = e =>",
      "      [...e.parentElement.children]",
      "        .filter(x => x !== e && x.nodeName === e.nodeName).length;"
    ],
    31: [
      "A new element is made in two steps. `createElement` builds it in memory, and nothing is visible. Then you put it somewhere in the page.",
      "    const li = document.createElement(\"li\");   // no < >",
      "    li.textContent = \"milk\";",
      "    list.appendChild(li);                      // now it is visible",
      "- `parent.insertBefore(newOne, oldOne)`: puts the new one in front of `oldOne`. The new one is written first.",
      "- `appendChild` on an element that is already in the page **moves** it. An element is never in two places.",
      "Shorter modern forms: `parent.append(a, b, \"text\")`, `parent.prepend(a)`, `old.before(a)`, `old.after(a)`, `el.remove()`, `old.replaceWith(a)`.",
      "! Forgot to append = nothing on the screen and no error message."
    ],
    32: [
      "`create(tag, text)` returns a new element that already contains a text. It is a useful helper to know by heart.",
      "- `list.appendChild(el1)`: \"everything nice\" becomes the last item of the list.",
      "- `document.body.insertBefore(el2, list)`: the heading is put in front of the list. `list` must be a direct child of `body`, or you get an error (`NotFoundError`).",
      "Delete `/*` and `*/` to run it. You should see Powerpuff, then sugar, spice, everything nice."
    ],
    33: [
      "- as a property: `img.src`,",
      "- with methods: `img.getAttribute(\"src\")`,",
      "- in the list `img.attributes`.",
      "The property is the usual way. The methods are for attributes that have no property and for reading exactly what was typed in the HTML."
    ],
    34: [
      "- `getAttribute(\"x\")` gives a string, or `null` if the attribute is missing.",
      "- `setAttribute(\"x\", \"v\")` adds it, or changes it if it exists.",
      "- `hasAttribute(\"x\")` gives `true` or `false`.",
      "- `removeAttribute(\"x\")` deletes it.",
      "Property and method can differ:",
      "    <a id=\"k\" href=\"page.html\">",
      "    k.href                  // \"https://site.ro/page.html\", full address",
      "    k.getAttribute(\"href\")  // \"page.html\", as typed",
      "For `input`, `getAttribute(\"value\")` gives the starting value. `input.value` gives what is in the box now.",
      "`el.newProperty = value` stores something on the object only. It does **not** become an attribute in the HTML.",
      "! Yes/no attributes such as `disabled`: `setAttribute(\"disabled\", \"false\")` still disables, because the attribute is present. Write `btn.disabled = false`."
    ],
    35: [
      "Changing `src` loads another picture into the same `<img>`. This is exactly what the exam games ask: \"the picture of the rabbit is replaced by the next one\".",
      "    const pics = [\"r1.png\", \"r2.png\", \"r3.png\"];",
      "    let k = 0;",
      "    img.onclick = () => { k++; img.src = pics[k]; };",
      "The Romanian comment on the slide means \"I change the source of the image\"."
    ],
    36: [
      "`el.attributes` has one item for each attribute that is present, with `.name` and `.value`. For `<img id=\"a\" src=\"x.png\">` the output is `id -> a // src -> x.png // `.",
      "It is useful when you do not know the names in advance. In normal code you will use the property or `getAttribute`."
    ],
    37: [
      "`element.style.property = value` writes an **inline** style. Inline styles win over the rules in the stylesheet (except the ones with `!important`).",
      "The trap is reading. `el.style` contains only what is written inline. A colour that comes from the CSS file is not there:",
      "    /* css: p { color: red } */",
      "    p.style.color                 // \"\" (empty string)",
      "    getComputedStyle(p).color     // \"rgb(255, 0, 0)\"",
      "To remove an inline value write an empty string: `p.style.color = \"\"`.",
      "! `el.style` reads inline styles only. For the real, final value use `getComputedStyle(el)`."
    ],
    38: [
      "Three inline styles are set by a function that gets the element as an argument. Notice `fontFamily` and `fontSize` (CSS `font-family`, `font-size`), and the unit in `\"5em\"`.",
      "A cleaner way for several properties: write a class in the CSS and add it with one line.",
      "    /* css */ .big { color: pink; font-family: Arial; font-size: 5em; }",
      "    document.getElementById(\"par\").classList.add(\"big\");"
    ],
    39: [
      "`el.classList` is the list of the classes of the element. Its type is called `DOMTokenList`.",
      "It exists because `className` is one single string. With `className = \"on\"` you delete every other class. With `classList.add(\"on\")` the others stay.",
      "    <p class=\"a b\">",
      "    p.className = \"on\";      // class is now \"on\"",
      "    p.classList.add(\"on\");   // class would be \"a b on\""
    ],
    40: [
      "`alert` turns the list into text, so it shows `c1 c2 c3 c4`, the same as `className`.",
      "The list has a `length` (here 4), and `pclas[0]` is `\"c1\"`."
    ],
    41: [
      "Names are given without a dot: `add(\"on\")`, not `add(\".on\")`.",
      "- `add` a class that is already there: nothing changes, no error.",
      "- `remove` a class that is not there: nothing changes, no error.",
      "- `contains` answers `true` or `false`.",
      "- `toggle` switches: removes it if present, adds it if missing. It returns `true` if the class is there afterwards.",
      "- `toggle(\"on\", condition)` adds when the condition is true and removes when it is false.",
      "- `replace(\"old\", \"new\")` also exists.",
      "    box.classList.toggle(\"big\");              // click once: on, click again: off",
      "    row.classList.toggle(\"late\", days > 7);   // follows the condition"
    ],
    42: [
      "End of the lecture. Before you go on you should be able to: find an element, say which collections are live, create and insert an element, and change its text, style and classes."
    ]
  },
  c8: {
    1: [
      "Title slide. Events, timers and the `window` object. With lecture 7 this is all you need for part B of the past exams."
    ],
    2: [
      "`<button>` is a clickable element (\"Apasă!\" means \"Press!\").",
      "One trap for later: inside a `<form>`, a button without a `type` is a **submit** button, so a click sends the form and reloads the page. Write `<button type=\"button\">` when you only want to run JavaScript."
    ],
    3: [
      "The value of `onclick` is JavaScript code that runs at each click.",
      "It works, but the slide itself says it is bad practice:",
      "- the HTML and the JavaScript are mixed,",
      "- the functions you call must be global,",
      "- quotes inside quotes are easy to get wrong: `onclick=\"alert('hi')\"`.",
      "Learn to read it, because it can appear in a question. Write `addEventListener` yourself."
    ],
    4: [
      "**Event handler** (or listener) = the function that runs when the event happens.",
      "In the attribute you write a **call**, with brackets: `onclick=\"change('hendel')\"`. The click changes the picture and its `alt`.",
      "    onclick=\"change\"     // does nothing: only names the function",
      "    onclick=\"change()\"   // right, in HTML",
      "Compare with the next slide, where in JavaScript you write the name **without** brackets."
    ],
    5: [
      "In JavaScript you give the element a function. You do not call it.",
      "    btn.onclick = change;             // right, no brackets",
      "    btn.onclick = change();           // wrong: runs now, stores the result",
      "    btn.onclick = () => change(\"x\");  // right: a wrapper, used to pass arguments",
      "A property keeps one value, so a second `btn.onclick = ...` **replaces** the first. That is the main difference from `addEventListener`.",
      "The code sits in `window.onload` because the script is in `<head>` and the button does not exist yet.",
      "! Brackets in the HTML attribute, no brackets in JavaScript."
    ],
    6: [
      "An **event** is something that happens in the page: a click, a key, the end of loading. The browser notices it and tells you, if you asked.",
      "Three words:",
      "- **name** (type): `\"click\"`, `\"keydown\"`, `\"load\"`,",
      "- **target**: the element where it happened,",
      "- **handler**: your function.",
      "Your function is not called by you. You register it, and the browser calls it later, maybe many times, maybe never."
    ],
    7: [
      "When the event happens, the browser creates an object with all the details and gives it to your function as the **first argument**. The name is free: `e`, `ev`, `event`.",
      "    box.addEventListener(\"click\", e => {",
      "      console.log(e.type, e.clientX);",
      "    });",
      "In an HTML attribute the name must be `event`: `onclick=\"f(event)\"`.",
      "If you do not need the details, leave the parameter out. JavaScript does not complain."
    ],
    8: [
      "The important pair:",
      "- `event.target`: the innermost element where the event **started**.",
      "- `event.currentTarget`: the element whose listener is **running now**.",
      "    <div id=\"d\"><b id=\"k\">x</b></div>",
      "    d.onclick = e => console.log(e.target.id, e.currentTarget.id);",
      "    // click on the bold x prints: k d",
      "If you click directly on the element with the listener, they are the same.",
      "! Read `currentTarget` immediately. After the handlers finish (for example inside a `setTimeout`) it is `null`."
    ],
    9: [
      "The listener is on `body`. Click on the picture: `target` is `IMG`, `currentTarget` is `BODY`. Click on the text: `target` is `P`, `currentTarget` is still `BODY`.",
      "`timeStamp` is the number of milliseconds since the page was opened."
    ],
    10: [
      "- `click`: button pressed and released on the same element. Its order is `mousedown`, `mouseup`, `click`.",
      "- `dblclick`: two quick clicks. You also get two `click` events before it.",
      "- `mouseover` / `mouseout`: the pointer comes onto the element or leaves it. They bubble, so they also fire when you move between its children.",
      "- `mouseenter` / `mouseleave`: the same idea without that noise, only for the element as a whole. They do not bubble. The slide forgets `mouseenter`, the pair of `mouseleave`.",
      "- `mousemove`: again and again while the pointer moves.",
      "- `contextmenu`: right click.",
      "The past exams ask for \"when the mouse passes over the flag, show the country\". That is `mouseover` or `mouseenter`."
    ],
    11: [
      "- `button`: 0 left, 1 middle, 2 right.",
      "- `clientX`, `clientY`: distance from the left and top edge of the **visible window**.",
      "- `pageX`, `pageY`: distance from the edge of the whole **document**. It includes the part you scrolled past.",
      "- `screenX`, `screenY`: distance from the edge of the monitor.",
      "If the page is not scrolled, `client` and `page` are equal. If it is scrolled down by 300 pixels, `pageY = clientY + 300`.",
      "`relatedTarget`: for `mouseover`, the element the pointer came from. For `mouseout`, the element it goes to.",
      "! To put something at the click: `position: fixed` goes with `clientX/Y`, `position: absolute` (in the body) goes with `pageX/Y`."
    ],
    12: [
      "Click in several places and compare the three pairs. With no scrolling the first two lines are identical. `screenY` is bigger, because it includes the tabs and the address bar of the browser.",
      "To see a difference between `client` and `page`, make the page longer than the window (a big `height` on `body`), scroll, and click again."
    ],
    13: [
      "The tall rectangle is the whole page, the thick one is the part you see. The dot is the mouse.",
      "- `clientY` is measured from the top of the thick rectangle.",
      "- `pageY` is measured from the top of the page.",
      "The difference is `window.scrollY`, how far you scrolled. Example: `scrollY` is 500 and you click 80 pixels under the top of the window. Then `clientY` is 80 and `pageY` is 580."
    ],
    14: [
      "- `keydown`: the key goes down. If you hold it, the event repeats.",
      "- `keyup`: the key is released, once.",
      "- `keypress`: old, do not use.",
      "`event.key` is a string with the character or the name of the key: `\"r\"`, `\"R\"` (with Shift), `\"Enter\"`, `\"ArrowLeft\"`, `\" \"` for space.",
      "    document.addEventListener(\"keydown\", e => {",
      "      if (e.key === \"r\") addRabbit();",
      "    });",
      "The listener goes on `document` (or `window`), because a normal `div` does not receive keys unless it has the focus.",
      "! `\"r\"` and `\"R\"` are different strings. With Caps Lock on, `e.key === \"r\"` fails. `e.key.toLowerCase() === \"r\"` accepts both."
    ],
    15: [
      "Click once inside the result frame, then press p, y or b: the text changes colour and the letter is shown.",
      "- `switch (event.key)` compares with each `case`. `break` stops it from running into the next case.",
      "- `default` is for any other key. Its `return` leaves the function, so the last line does not run.",
      "Small mistake in the page: `<p id=\"mykey\"><p>` opens a second paragraph. It should end with `</p>`."
    ],
    16: [
      "    el.addEventListener(\"click\", f);      // type without \"on\"",
      "    el.removeEventListener(\"click\", f);   // same type, same function",
      "- You can add many listeners for the same event. All of them run.",
      "- Adding exactly the same function twice counts once.",
      "**Mistake on the slide**: the listener is added with `false` and removed with `true`. The third argument must be the same, so this `removeEventListener` removes nothing, and there is no error. Write `false` in both, or leave it out in both.",
      "! `\"click\"` here, `onclick` for the property. `addEventListener(\"onclick\", f)` never runs."
    ],
    17: [
      "The two versions do the same thing for one listener. The third argument `false` is the default, so you can leave it out.",
      "A function written directly in the call has no name, so you cannot remove it later:",
      "    b.addEventListener(\"click\", () => alert(\"hi\"));",
      "    b.removeEventListener(\"click\", () => alert(\"hi\"));  // removes nothing: a different function",
      "Keep it in a variable if you will need to remove it. For \"only once\" there is `{ once: true }` as the third argument."
    ],
    18: [
      "Four ways to write the same handler: property or `addEventListener`, named function or function written in place. In all of them the first parameter receives the event.",
      "    el.addEventListener(\"click\", myfct);         // right",
      "    el.addEventListener(\"click\", myfct());       // wrong: runs immediately",
      "    el.addEventListener(\"click\", myfct(event));  // wrong for the same reason",
      "The cut line at the bottom of the slide ends with `alert(event.type); });`."
    ],
    19: [
      "Handlers on the same element run in the order in which they were **added** with `addEventListener`. Here: 1, then 2.",
      "The slide says \"defined\", but the place where the functions are written does not matter. If you swap the two `addEventListener` lines, you get 2, then 1.",
      "Also note `el = ...` without `var` or `const`. That silently creates a global variable. In your code write `const el = ...`."
    ],
    20: [
      "A click on a child is also a click on its parent. If both have listeners, somebody must be first. The third argument decides for the listener you are adding:",
      "- `false` or nothing: run in the **bubbling** phase (on the way up),",
      "- `true`: run in the **capturing** phase (on the way down).",
      "You can also write `{ capture: true }`.",
      "\"Implicit\" on the slide means \"default\": what happens if you say nothing."
    ],
    21: [
      "Every click makes a full trip through the tree:",
      "- **capturing**: from `window` down to the target,",
      "- **target**: the clicked element itself,",
      "- **bubbling**: from the target back up to `window`.",
      "Listeners with `true` run on the way down. Normal ones run on the way up.",
      "! Default = bubbling = child first, then parent, then grandparent.",
      "A few events do not bubble: `focus`, `blur`, `mouseenter`, `mouseleave`, `load`."
    ],
    22: [
      "E2 is inside E1 and you click on E2.",
      "- both listeners normal: E2, E1,",
      "- both with `true`: E1, E2,",
      "- E1 with `true`, E2 normal: E1, E2,",
      "- E1 normal, E2 with `true`: E2, E1.",
      "In the last two cases only the setting of the **parent** matters. E2 is the target, the turning point of the trip.",
      "If you click on E1 outside E2, only the handler of E1 runs. Events never go down to children that were not clicked."
    ],
    23: [
      "`body` listens with `true`. The `div` and the `p` listen normally. Click on the paragraph:",
      "- BODY (on the way down),",
      "- P (the target),",
      "- DIV (on the way up).",
      "Click on the `div` outside the paragraph: BODY, then DIV.",
      "To predict any such question: first list the capture listeners from the outside in, then the target, then the normal ones from the inside out."
    ],
    24: [
      "`event.stopPropagation()` ends the trip. Listeners of the next elements do not run. The other listeners on the **same** element still run.",
      "The classic exam use: the button counts clicks, and a click anywhere else on the page resets the counters. Without `stopPropagation` in the handler of the button, the click also reaches `body` and resets it immediately.",
      "It does not cancel the browser's own action. A link still opens. For that you need `preventDefault` (slide 28)."
    ],
    25: [
      "All listeners are normal and the `div` stops the trip. Click on the paragraph: P, then DIV. `body` never hears about it.",
      "Click outside the `div`, on the `body` itself: BODY.",
      "Detail: the handler of the `div` uses `event` without declaring the parameter. It works because browsers keep an old global `window.event`. Do not count on it. Write `function (event) { ... }`."
    ],
    26: [
      "It does everything `stopPropagation` does **and** also skips the remaining listeners of the same element.",
      "Take a button with listeners A, B, C added in this order, inside a `div` with a listener D. B stops:",
      "- with `stopPropagation`: A, B, C,",
      "- with `stopImmediatePropagation`: A, B.",
      "D does not run in either case."
    ],
    27: [
      "Click on the paragraph. You see: BODY, First function, Second function.",
      "- BODY is first because it listens with `true`.",
      "- The third function is on the same element, after the one that stopped, so it is skipped.",
      "- DIV is skipped too, because the event does not go up any more."
    ],
    28: [
      "Some elements do something by themselves: a link opens its page, a submit button sends the form, a right click opens a menu, the arrow keys scroll. `event.preventDefault()` cancels that action.",
      "    form.addEventListener(\"submit\", e => {",
      "      e.preventDefault();       // stay on this page",
      "    });",
      "The event still bubbles. Other listeners still run.",
      "! `preventDefault` = the browser does not do its own action. `stopPropagation` = the parents are not told. They are independent."
    ],
    29: [
      "`setTimeout(f, 2000)` calls `f` **once**, after at least 2 seconds. The program does not wait. It continues with the next line.",
      "    console.log(\"A\");",
      "    setTimeout(() => console.log(\"B\"), 0);",
      "    console.log(\"C\");",
      "    // A, C, B",
      "- It returns a number, the id of the timer. `clearTimeout(id)` cancels it, if it has not run yet.",
      "- Extra arguments go to the function: `setTimeout(greet, 1000, \"Ana\")` calls `greet(\"Ana\")`.",
      "- 1000 milliseconds = 1 second.",
      "! `setTimeout(greet(), 1000)` is wrong: the brackets call it now.",
      "The variable `vt` does not have to be global. It must only be visible where you call `clearTimeout`."
    ],
    30: [
      "`setInterval(f, 200)` calls `f` every 200 milliseconds until you stop it. The first call comes after 200 ms, not immediately.",
      "    let t = null;",
      "    function start() { if (t === null) t = setInterval(move, 200); }",
      "    function stop() { clearInterval(t); t = null; }",
      "The check in `start` matters. Without it, pressing the start key twice creates two intervals. The first id is overwritten, so nobody can stop that one and the game never stops fully.",
      "! Always store what `setInterval` returns."
    ],
    31: [
      "`setInterval` says hello every 3 seconds. `setTimeout` stops it after 15 seconds.",
      "Messages come at 3, 6, 9 and 12 seconds. At 15 seconds both timers are due at the same moment, so a fifth message may or may not appear. With `end = 14000` there is no doubt: exactly four.",
      "`alert` stops the whole page until you press OK, so with `alert` the times move. Use `console.log` to measure.",
      "Delete `/*` and `*/` to run it."
    ],
    32: [
      "A function does not copy the variables it uses. It keeps a link to them and reads them when it **runs**. This is called a **closure**.",
      "- First example: at the click, `i` is already 1. It prints 1.",
      "- Second example: `il` is a separate variable that got the value 0 and nobody changes it. It prints 0.",
      "Correction: the comment \"the memory is freed\" is not right. The function still uses `il`, so JavaScript keeps the variable alive after the block ends. That is exactly why the click can print 0."
    ],
    33: [
      "With `var` there is **one** `i` for the whole loop. When somebody clicks, the loop finished long ago and `i` equals `images.length`.",
      "`images[images.length]` is `undefined`, so `images[i].src` is a TypeError. It does not even show a wrong picture.",
      "With `let` each turn of the loop has its **own** `i`, so every function remembers the right number.",
      "Other solutions: use `this.src` or `event.currentTarget.src` in the handler, or loop with `for (const img of images)`.",
      "! Function created in a loop: use `let` or `const`, never `var`."
    ],
    34: [
      "The paragraphs become red one after another, at 1, 2, 3... seconds.",
      "Here `var` is **not** a problem. `pl[i]` is an argument of `setTimeout`, so it is computed immediately, in the loop. Only code inside a function body waits.",
      "Notice the delay `1000*(i+1)`. With a fixed `1000` they would all change together after one second, because the loop does not wait."
    ],
    35: [
      "The same effect, but now `pl[i]` is inside the function, so it is read later. That is why `let` is needed.",
      "Change `let` to `var` and run it: `i` is 8 for all of them, `pl[8]` is `undefined`, and you get eight TypeErrors."
    ],
    36: [
      "It gives the **final** value of a CSS property, after all stylesheets and inheritance. You can only read it.",
      "- Colours come as `rgb(...)`, even if you wrote `red`.",
      "- Lengths come in `px`, even if you wrote `50%` or `2em`.",
      "The comment on the slide suggests that `oStyle.color` is the same as `ob.style.color`. It is not. `ob.style.color` sees only inline styles and is often an empty string.",
      "The second argument is for pseudo-elements. The modern spelling is `\"::after\"` with two colons.",
      "    const w = parseInt(getComputedStyle(box).width);  // \"120px\" -> 120"
    ],
    37: [
      "The `div` has no inline style at all, so `div.style.width` would be `\"\"`. `getComputedStyle` finds the values from the `<style>` part: `rgb(255, 0, 0)`, `100px`, `100px`, `50%`.",
      "`getPropertyValue(\"background-color\")` uses the CSS name with the dash. `mystyle.backgroundColor` gives the same thing."
    ],
    38: [
      "`document.defaultView` goes from the document back to its `window`.",
      "An `<iframe>` is a page inside a page. It has its own `window`, its own `document` and its own variables. A selector in the outer page does not find elements inside the iframe."
    ],
    39: [
      "- `iframe.contentWindow`: from the outer page into the iframe.",
      "- `parent`: from the iframe to the outer page. In a page that is not framed, `parent` is the window itself.",
      "The cut lines on the slide end with `.contentWindow;` and `.style.backgroundColor = \"pink\";`.",
      "The slide does not say this: it works only if both pages come from the same site (same origin). Otherwise the browser throws a `SecurityError`, so that a page cannot read your bank in a frame."
    ],
    40: [
      "For `https://fmi.ro:8080/labs/dom.html?x=1#top`:",
      "- `protocol`: `\"https:\"` (with the colon),",
      "- `hostname`: `\"fmi.ro\"`,",
      "- `port`: `\"8080\"`,",
      "- `pathname`: `\"/labs/dom.html\"`,",
      "- `search`: `\"?x=1\"`,",
      "- `hash`: `\"#top\"` (with the `#`),",
      "- `href`: everything.",
      "`location.reload()` loads the page again."
    ],
    41: [
      "The three lines do the same thing: the browser leaves this page and loads the address. `location.assign(url)` does it too.",
      "With `location.replace(url)` the old page is not kept in the history, so the Back button does not return to it.",
      "Always write the full address with `https://`. `location = \"www.google.com\"` is taken as a file name relative to the current page."
    ],
    42: [
      "- `history.back()` = the Back button, `history.forward()` = the Forward button.",
      "- `history.go(-2)` = two pages back, `history.go(1)` = one forward.",
      "Correction: `history.go` takes only a number. The slide also shows a URL, but that is not in the standard and does not work in current browsers. Use `location.href` for a URL.",
      "For your privacy a page can read only how many entries there are (`length`), not which addresses."
    ],
    43: [
      "The sizes of the monitor, in CSS pixels. `avail` means without the taskbar or the dock.",
      "Do not mix it up with the size of the page area. For a random position in an exam game you need the window, not the screen:",
      "    window.innerWidth    // width of the visible page",
      "    window.innerHeight   // height of the visible page",
      "! Random position: `Math.random() * (innerWidth - size)`. With `screen.width` things land outside the window."
    ],
    44: [
      "`window.open(url, target, features)`. The Romanian word \"caracteristici\" means \"features\": size and position of the new window.",
      "- The default `target` is `_blank`, a new tab or window.",
      "- Browsers block it unless it comes from a real click, because of advertising pop-ups. Then it returns `null`.",
      "- The empty page is called `about:blank` (with a colon)."
    ],
    45: [
      "`window.open` returns the `window` of the new tab. You need it to call `close()`, so keep it in a variable that both functions can see.",
      "A page may close only windows opened by a script. You cannot close a tab the user opened.",
      "If you press Close before Open, `myWindow` is `undefined` and you get a TypeError."
    ],
    46: [
      "End of the lecture. Check yourself: `target` or `currentTarget`, the order of bubbling and capturing, `stopPropagation` or `preventDefault`, and how to start and stop an interval."
    ]
  }
});
