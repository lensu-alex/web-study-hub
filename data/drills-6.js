window.WEB_DRILLS = (window.WEB_DRILLS || []).concat([
  { id: "d29-1",
  lvl: 1,
  lesson: "l29",
  topic: "value is a string",
  html: "<input id=\"a\" type=\"number\" value=\"2\">\n<input id=\"b\" type=\"number\" value=\"3\">",
  js: "const a = document.getElementById(\"a\");\nconst b = document.getElementById(\"b\");\nconsole.log(a.value + b.value);\nconsole.log(a.value * b.value);",
  out: "23\n6",
  why: [
      "`value` is a string, even for `type=\"number\"`. `+` joins two strings, so you get \"23\".",
      "`*` works only with numbers, so JavaScript converts both and gives 6. For a sum write `Number(a.value) + Number(b.value)`."
    ] },
  { id: "d29-2",
  lvl: 1,
  lesson: "l29",
  topic: "checkbox: value or checked",
  html: "<input type=\"checkbox\" id=\"box\">",
  js: "const box = document.getElementById(\"box\");\nconsole.log(box.value, box.checked);\nbox.checked = true;\nconsole.log(box.value, box.checked);\nif (box.value) console.log(\"always\");",
  out: "on false\non true\nalways",
  why: [
      "Without a `value` attribute, the value of a checkbox is the word \"on\". It is the text that would be sent and does not depend on the tick.",
      "The tick is in `checked`. A condition with `box.value` is always true."
    ] },
  { id: "d29-3",
  lvl: 2,
  lesson: "l29",
  topic: "a value read too early",
  html: "<input id=\"name\" value=\"Ana\">",
  js: "const field = document.getElementById(\"name\");\nconst text = field.value;\nfield.value = \"Maria\";\nconsole.log(text);\nconsole.log(field.value);\nconsole.log(field.getAttribute(\"value\"));",
  out: "Ana\nMaria\nAna",
  why: [
      "`text` is a copy of the string from that moment; it does not follow the field. Read the value inside the listener.",
      "The property `value` is the current text, the attribute keeps the initial one from the HTML."
    ] },
  { id: "d29-4",
  lvl: 2,
  lesson: "l29",
  topic: "setting a value fires no event",
  html: "<input id=\"f\">",
  js: "const f = document.getElementById(\"f\");\nf.addEventListener(\"input\", () => console.log(\"input\"));\nf.addEventListener(\"change\", () => console.log(\"change\"));\nf.value = \"hello\";\nconsole.log(f.value.length);\nf.dispatchEvent(new Event(\"input\"));",
  out: "5\ninput",
  why: [
      "`input` and `change` fire when the **user** changes the field. An assignment from JavaScript is silent.",
      "`dispatchEvent` creates the event by hand, so one listener runs."
    ] },
  { id: "d29-5",
  lvl: 2,
  lesson: "l29",
  topic: "no radio button is chosen",
  html: "<input type=\"radio\" name=\"q\" value=\"a\">\n<input type=\"radio\" name=\"q\" value=\"b\">",
  js: "const chosen = document.querySelector('input[name=\"q\"]:checked');\nconsole.log(chosen);\nconsole.log(chosen.value);",
  out: "null\nTypeError",
  why: [
      "Nothing is selected, so `querySelector` finds nothing and returns `null`.",
      "`null` has no properties: reading `.value` stops the script. Check first: `if (chosen) ...`."
    ] },
  { id: "d29-6",
  lvl: 3,
  lesson: "l29",
  topic: "what form.elements counts",
  html: "<form id=\"f\">\n  <fieldset>\n    <label>A <input name=\"a\" value=\"1\"></label>\n    <label>B <input name=\"b\" value=\"2\" disabled></label>\n  </fieldset>\n  <button>Send</button>\n</form>",
  js: "const f = document.getElementById(\"f\");\nconsole.log(f.elements.length);\nconsole.log(f.elements[1].value);\nconsole.log(Object.fromEntries(new FormData(f)));",
  out: "4\n1\n{ a: '1' }",
  why: [
      "The four controls are the fieldset, the two inputs and the button. Labels are not counted. Index 0 is the fieldset, so index 1 is the field `a`.",
      "`FormData` contains what would be sent: named fields that are not disabled."
    ] },
  { id: "d30-1",
  lvl: 1,
  lesson: "l30",
  topic: "adding to a saved number",
  js: "localStorage.setItem(\"n\", 1);\nlocalStorage.setItem(\"n\", localStorage.getItem(\"n\") + 1);\nlocalStorage.setItem(\"n\", localStorage.getItem(\"n\") + 1);\nconsole.log(localStorage.getItem(\"n\"));\nconsole.log(Number(localStorage.getItem(\"n\")) + 1);",
  out: "111\n112",
  why: [
      "The storage keeps strings. \"1\" + 1 is \"11\", then \"11\" + 1 is \"111\".",
      "Convert first: `Number(\"111\") + 1` is 112."
    ] },
  { id: "d30-2",
  lvl: 1,
  lesson: "l30",
  topic: "a missing key",
  js: "const v = localStorage.getItem(\"score\");\nconsole.log(v);\nconsole.log(Number(v));\nconsole.log(v + 1);",
  out: "null\n0\n1",
  why: [
      "A missing key gives `null`, not `undefined`. `Number(null)` is 0.",
      "In `null + 1` there is no string, so `null` also becomes 0 and the result is the number 1."
    ] },
  { id: "d30-3",
  lvl: 2,
  lesson: "l30",
  topic: "saving false",
  js: "localStorage.setItem(\"dark\", false);\nconst dark = localStorage.getItem(\"dark\");\nconsole.log(typeof dark);\nif (dark) console.log(\"dark page\");\nelse console.log(\"light page\");\nconsole.log(dark === \"true\");",
  out: "string\ndark page\nfalse",
  why: [
      "`false` was saved as the text \"false\". Every text that is not empty counts as true.",
      "Compare with the text: `getItem(\"dark\") === \"true\"`."
    ] },
  { id: "d30-4",
  lvl: 2,
  lesson: "l30",
  topic: "an object without JSON",
  js: "const user = { name: \"Klara\" };\nlocalStorage.setItem(\"user\", user);\nconst back = localStorage.getItem(\"user\");\nconsole.log(back);\nconsole.log(back.name);\nJSON.parse(back);",
  out: "[object Object]\nundefined\nSyntaxError",
  why: [
      "`setItem` turns the object into the text \"[object Object]\". The name is lost, and a string has no property `name`.",
      "That text is not JSON, so `JSON.parse` throws a `SyntaxError`. Save with `JSON.stringify(user)`."
    ] },
  { id: "d30-5",
  lvl: 3,
  lesson: "l30",
  topic: "changing the array after saving",
  js: "let list = JSON.parse(localStorage.getItem(\"list\")) || [];\nlist.push(\"a\");\nlocalStorage.setItem(\"list\", JSON.stringify(list));\nlist.push(\"b\");\nconsole.log(list.length);\nconsole.log(JSON.parse(localStorage.getItem(\"list\")).length);\nconsole.log(localStorage.getItem(\"list\").length);",
  out: "2\n1\n5",
  why: [
      "The storage holds a text made at the moment of saving. The second `push` changes only the variable.",
      "The last line measures the **text** `[\"a\"]`, which has 5 characters, not the array."
    ] },
  { id: "d31-1",
  lvl: 1,
  lesson: "l31",
  topic: "text or object?",
  js: "const s = '{\"a\": 1, \"b\": [2, 3]}';\nconsole.log(s.a);\nconst o = JSON.parse(s);\nconsole.log(o.a, o.b[1], o.b.length);",
  out: "undefined\n1 3 2",
  why: [
      "Before `parse`, `s` is only a text, and a text has no property `a`.",
      "After `parse` it is an object. `o.b` is an array with two items, and index 1 is the second."
    ] },
  { id: "d31-2",
  lvl: 1,
  lesson: "l31",
  topic: "what stringify writes",
  js: "const o = { name: 'Josie', ok: true, tags: ['x', 'y'], n: null };\nconst s = JSON.stringify(o);\nconsole.log(s);\nconsole.log(typeof s);",
  out: "{\"name\":\"Josie\",\"ok\":true,\"tags\":[\"x\",\"y\"],\"n\":null}\nstring",
  why: [
      "JSON puts all the keys and all the strings in double quotes and adds no spaces. `true` and `null` have no quotes."
    ] },
  { id: "d31-3",
  lvl: 2,
  lesson: "l31",
  topic: "things JSON cannot hold",
  js: "const o = { a: undefined, b: 0, c() { return 1; } };\nconst copy = JSON.parse(JSON.stringify(o));\nconsole.log(copy);\nconsole.log(\"a\" in o, \"a\" in copy);\nconsole.log(JSON.stringify([undefined, 1]));",
  out: "{ b: 0 }\ntrue false\n[null,1]",
  why: [
      "In objects, properties with `undefined` or a function are left out. In arrays the position must stay, so `undefined` becomes `null`."
    ] },
  { id: "d31-4",
  lvl: 2,
  lesson: "l31",
  topic: "is it valid JSON?",
  js: "const texts = ['{\"a\":1}', \"{'a':1}\", '{a:1}', '[1,2,]', '\"hi\"', '7'];\nfor (const t of texts) {\n  try { JSON.parse(t); console.log(\"ok\"); }\n  catch (e) { console.log(e.name); }\n}",
  out: "ok\nSyntaxError\nSyntaxError\nSyntaxError\nok\nok",
  why: [
      "Single quotes, keys without quotes and a comma at the end are errors.",
      "A single string or number is also valid JSON. It does not have to be an object or an array."
    ] },
  { id: "d31-5",
  lvl: 2,
  lesson: "l31",
  topic: "the path in nested data",
  js: "const data = [{ home: \"Italy\", score: { h: 3 } }, { home: \"Spain\", score: { h: 1 } }];\nconst key = \"home\";\nconsole.log(data[1][key], data[1].key);\nconsole.log(data.home);\nconsole.log(data[0].score.h + data[1].score.h);\nconsole.log(data[2].home);",
  out: "Spain undefined\nundefined\n4\nTypeError",
  why: [
      "`[key]` uses the value of the variable; `.key` looks for a property called \"key\".",
      "`data` is an array and has no `home`. `data[2]` does not exist, it is `undefined`, and reading a property of `undefined` is a TypeError."
    ] },
  { id: "d31-6",
  lvl: 2,
  lesson: "l31",
  topic: "text in an XML tree",
  js: "const s = \"<b><t>One</t><t>Two</t></b>\";\nconst x = new DOMParser().parseFromString(s, \"text/xml\");\nconst t = x.getElementsByTagName(\"t\");\nconsole.log(t.length);\nconsole.log(t[1].nodeValue);\nconsole.log(t[1].childNodes[0].nodeValue, t[0].textContent);",
  out: "2\nnull\nTwo One",
  why: [
      "The `nodeValue` of an element is `null`. The text is in its child, a text node. `textContent` is the short way."
    ] },
  { id: "d32-1",
  lvl: 1,
  lesson: "l32",
  topic: "a timer with 0",
  js: "console.log(\"a\");\nsetTimeout(() => console.log(\"b\"), 0);\nconsole.log(\"c\");\nfor (let i = 0; i < 2; i++) console.log(i);",
  out: "a\nc\n0\n1\nb",
  why: [
      "The callback waits until all the current code has finished, the loop included. The delay 0 changes nothing about that."
    ] },
  { id: "d32-2",
  lvl: 1,
  lesson: "l32",
  topic: "the executor runs at once",
  js: "console.log(1);\nconst p = new Promise(resolve => {\n  console.log(2);\n  resolve();\n  console.log(3);\n});\np.then(() => console.log(4));\nconsole.log(5);",
  out: "1\n2\n3\n5\n4",
  why: [
      "The function given to `new Promise` is normal, synchronous code: 2 and 3 come immediately. `resolve()` does not end it, so 3 is printed.",
      "The function of `.then` waits for the end of the current code, so 5 comes before 4."
    ] },
  { id: "d32-3",
  lvl: 2,
  lesson: "l32",
  topic: "promise against timer",
  js: "setTimeout(() => console.log(\"timer\"), 0);\nPromise.resolve().then(() => console.log(\"promise\"));\nconsole.log(\"normal\");",
  out: "normal\npromise\ntimer",
  why: [
      "Order: synchronous code, then all promise callbacks, then timers. It does not matter that the timer was written first."
    ] },
  { id: "d32-4",
  lvl: 2,
  lesson: "l32",
  topic: "a step without return",
  js: "Promise.resolve(5)\n  .then(v => v * 2)\n  .then(v => { v + 1; })\n  .then(v => { console.log(v); return 7; })\n  .then(v => console.log(v));",
  out: "undefined\n7",
  why: [
      "5 becomes 10. The next function has braces but no `return`, so it gives `undefined` to the next step, which prints it and returns 7."
    ] },
  { id: "d32-5",
  lvl: 2,
  lesson: "l32",
  topic: "after a catch the chain goes on",
  js: "Promise.reject(new Error(\"x\"))\n  .then(() => console.log(\"A\"))\n  .catch(e => { console.log(\"B\", e.message); return \"ok\"; })\n  .then(v => console.log(\"C\", v))\n  .catch(() => console.log(\"D\"));",
  out: "B x\nC ok",
  why: [
      "The rejection skips A and stops at the first `.catch`. That function ends normally, so the promise it gives is fulfilled with \"ok\": C runs and D does not."
    ] },
  { id: "d32-6",
  lvl: 2,
  lesson: "l32",
  topic: "an async function",
  js: "async function f() {\n  console.log(\"1\");\n  await null;\n  console.log(\"2\");\n}\nconsole.log(\"3\");\nf();\nconsole.log(\"4\");",
  out: "3\n1\n4\n2",
  why: [
      "`f` runs normally until the first `await`. There it pauses, and the code after the call continues with 4.",
      "The rest of `f` runs as a promise callback, after the synchronous code. It pauses even when it awaits `null`."
    ] },
  { id: "d32-7",
  lvl: 3,
  lesson: "l32",
  topic: "timers and promises together",
  js: "setTimeout(() => {\n  console.log(\"t1\");\n  Promise.resolve().then(() => console.log(\"p1\"));\n}, 0);\nsetTimeout(() => console.log(\"t2\"), 0);\nPromise.resolve().then(() => console.log(\"p2\"));\nconsole.log(\"s\");",
  out: "s\np2\nt1\np1\nt2",
  why: [
      "First the synchronous `s`, then the waiting promise `p2`, then the first timer.",
      "After **each** timer callback, all the waiting promise callbacks run before the next timer. So `p1` comes before `t2`."
    ] },
  { id: "d32-8",
  lvl: 3,
  lesson: "l32",
  topic: "two chains in turn",
  js: "Promise.resolve()\n  .then(() => console.log(\"a1\"))\n  .then(() => console.log(\"a2\"));\nPromise.resolve()\n  .then(() => console.log(\"b1\"))\n  .then(() => console.log(\"b2\"));",
  out: "a1\nb1\na2\nb2",
  why: [
      "At first `a1` and `b1` are waiting. `a2` enters the queue only when `a1` has finished, and then it stands **behind** `b1`."
    ] },
  { id: "d32-9",
  lvl: 2,
  lesson: "l32",
  topic: "an async function returns a promise",
  js: "async function six() {\n  return 6;\n}\nconst r = six();\nconsole.log(r === 6);\nconsole.log(r instanceof Promise);\nr.then(v => console.log(v + 1));",
  out: "false\ntrue\n7",
  why: [
      "An `async` function always returns a promise, whatever is written after `return`. You reach the value with `.then` or `await`."
    ] },
  { id: "d32-10",
  lvl: 3,
  lesson: "l32",
  topic: "settled only once",
  js: "const p = new Promise((resolve, reject) => {\n  setTimeout(() => resolve(\"slow\"), 50);\n  setTimeout(() => reject(\"fast error\"), 10);\n  console.log(\"start\");\n});\np.then(v => console.log(v), e => console.log(\"error:\", e))\n .finally(() => console.log(\"done\"));",
  out: "start\nerror: fast error\ndone",
  why: [
      "The timer of 10 ms comes first and rejects the promise. The later `resolve(\"slow\")` is ignored, because a promise settles only once.",
      "`.finally` runs in both cases, one time."
    ] },
  { id: "d32-11",
  lvl: 3,
  lesson: "l32",
  topic: "var, let and a timer in a loop",
  js: "for (var i = 0; i < 2; i++) setTimeout(() => console.log(\"var\", i), 0);\nfor (let j = 0; j < 2; j++) setTimeout(() => console.log(\"let\", j), 0);\nPromise.resolve().then(() => console.log(\"i is\", i));",
  out: "i is 2\nvar 2\nvar 2\nlet 0\nlet 1",
  why: [
      "The timers run after the loops. There is only one variable `i`, and it is already 2. `let` makes a new `j` for each turn of the loop, so each callback keeps its own.",
      "The promise callback runs before all the timers."
    ] },
  { id: "d33-1",
  lvl: 1,
  lesson: "l33",
  topic: "fetch gives a promise",
  js: "const x = fetch(\"data.json\");\nconsole.log(x instanceof Promise);\nconsole.log(x.length);",
  out: "true\nundefined",
  why: [
      "`fetch` returns at once, long before the answer arrives. What you have is a promise, not the data, so it has no `length`."
    ] },
  { id: "d33-2",
  lvl: 2,
  lesson: "l33",
  topic: "a file that does not exist",
  js: "// there is no file called nothing.json on the server\nfetch(\"nothing.json\")\n  .then(r => console.log(\"then\", r.ok, r.status))\n  .catch(() => console.log(\"catch\"));\nconsole.log(\"sent\");",
  out: "sent\nthen false 404",
  why: [
      "A 404 is an answer, so the promise is fulfilled and `.then` runs. `r.ok` is false for every status outside 200 to 299.",
      "\"sent\" comes first, because the answer is always asynchronous."
    ] },
  { id: "d33-3",
  lvl: 2,
  lesson: "l33",
  topic: "the data arrives later",
  js: "let data = \"empty\";\n// new Response(...) is the kind of answer that fetch gives\nPromise.resolve(new Response(\"[4, 5]\"))\n  .then(r => r.json())\n  .then(d => { data = d; console.log(\"then\", data); });\nconsole.log(\"after\", data);",
  out: "after empty\nthen [4, 5]",
  why: [
      "The last line runs before any `.then`. Code that needs the data must stand inside the last `.then`."
    ] },
  { id: "d33-4",
  lvl: 2,
  lesson: "l33",
  topic: "the forgotten return",
  js: "Promise.resolve(new Response('{\"a\": 1}'))\n  .then(r => { r.json(); })\n  .then(d => {\n    console.log(d);\n    console.log(d.a);\n  })\n  .catch(e => console.log(e.name));",
  out: "undefined\nTypeError",
  why: [
      "`r => { r.json(); }` has braces and no `return`, so the next step gets `undefined`. `undefined.a` throws a TypeError, and `.catch` prints its name.",
      "Write `r => r.json()`."
    ] },
  { id: "d33-5",
  lvl: 3,
  lesson: "l33",
  topic: "throw on a bad status",
  js: "async function load(url) {\n  const r = await fetch(url);\n  if (!r.ok) throw new Error(\"status \" + r.status);\n  return r.json();\n}\nload(\"nothing.json\")\n  .then(d => console.log(\"data\", d))\n  .catch(e => console.log(e.message))\n  .finally(() => console.log(\"end\"));\nconsole.log(\"loading\");",
  out: "loading\nstatus 404\nend",
  why: [
      "`load` pauses at `await`, so \"loading\" is first. The error thrown in an `async` function rejects its promise, and `.catch` receives it."
    ] },
  { id: "d33-6",
  lvl: 2,
  lesson: "l33",
  topic: "r.json() without a wait",
  js: "async function go() {\n  const r = new Response('{\"n\": 3}');\n  const d = r.json();\n  console.log(d.n);\n  console.log((await d).n);\n}\ngo();",
  out: "undefined\n3",
  why: [
      "`r.json()` returns a promise, and a promise has no property `n`. After `await` you have the object."
    ] },
  { id: "d34-1",
  lvl: 1,
  lesson: "l34",
  topic: "the default size",
  html: "<canvas id=\"c\"></canvas>",
  js: "const c = document.getElementById(\"c\");\nconsole.log(c.width, c.height);\nc.width = 100;\nconsole.log(c.width, c.height);",
  out: "300 150\n100 150",
  why: [
      "A canvas without attributes is 300 wide and 150 high. Changing one side leaves the other as it was (and erases the drawing)."
    ] },
  { id: "d34-2",
  lvl: 2,
  lesson: "l34",
  topic: "save and restore",
  html: "<canvas id=\"c\"></canvas>",
  js: "const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.lineWidth = 2;\nctx.save();\nctx.lineWidth = 5;\nctx.save();\nctx.lineWidth = 9;\nctx.restore();\nconsole.log(ctx.lineWidth);\nctx.restore();\nconsole.log(ctx.lineWidth);",
  out: "5\n2",
  why: [
      "`save` puts the settings on a pile and `restore` takes the top one. The value 9 was never saved, so it is lost."
    ] },
  { id: "d34-3",
  lvl: 2,
  lesson: "l34",
  topic: "the wrong context name",
  html: "<canvas id=\"c\"></canvas>",
  js: "const c = document.getElementById(\"c\");\nconst ctx = c.getContext(\"2D\");\nconsole.log(ctx);\nctx.fillRect(0, 0, 10, 10);",
  out: "null\nTypeError",
  why: [
      "The name is \"2d\" with a small d. For an unknown name `getContext` returns `null`, and `null` has no method `fillRect`."
    ] },
  { id: "d34-4",
  lvl: 3,
  lesson: "l34",
  topic: "which pixels are painted?",
  html: "<canvas id=\"c\" width=\"100\" height=\"100\"></canvas>",
  js: "const ctx = document.getElementById(\"c\").getContext(\"2d\");\n// the 4th number of a pixel: 0 = transparent, 255 = painted\nconst at = (x, y) => ctx.getImageData(x, y, 1, 1).data[3];\nctx.fillRect(10, 10, 30, 30);\nconsole.log(at(20, 20), at(45, 45));\nctx.clearRect(15, 15, 10, 10);\nconsole.log(at(20, 20), at(35, 35));",
  out: "255 0\n0 255",
  why: [
      "The rectangle goes from 10 to 40, because the last two numbers are the width and the height. So (45, 45) is outside.",
      "`clearRect` makes the area from 15 to 25 transparent; the rest stays."
    ] },
  { id: "d34-5",
  lvl: 3,
  lesson: "l34",
  topic: "a wrong color is ignored",
  html: "<canvas id=\"c\"></canvas>",
  js: "const ctx = document.getElementById(\"c\").getContext(\"2d\");\nconsole.log(ctx.fillStyle);\nctx.fillStyle = \"red\";\nctx.fillStyle = \"reed\";\nconsole.log(ctx.fillStyle);",
  out: "#000000\n#ff0000",
  why: [
      "The default is black. \"reed\" is not a color, so the assignment is ignored without an error and red stays."
    ] },
  { id: "d35-1",
  lvl: 2,
  lesson: "l35",
  topic: "shapes are elements",
  html: "<svg viewBox=\"0 0 100 50\">\n  <circle class=\"dot\" cx=\"20\" cy=\"25\" r=\"10\" />\n  <circle class=\"dot\" cx=\"60\" cy=\"25\" r=\"10\" />\n</svg>",
  js: "const dots = document.querySelectorAll(\".dot\");\nconsole.log(dots.length, dots[1].getAttribute(\"cx\"));\ndots[0].remove();\nconsole.log(document.querySelectorAll(\"circle\").length);",
  out: "2 60\n1",
  why: [
      "SVG shapes are part of the DOM: you find them with selectors, read their attributes and remove them. On a canvas there is nothing to find. Attribute values are strings."
    ] },
  { id: "d35-2",
  lvl: 3,
  lesson: "l35",
  topic: "createElement and SVG",
  html: "<svg id=\"s\"></svg>",
  js: "const a = document.createElement(\"circle\");\nconst b = document.createElementNS(\"http://www.w3.org/2000/svg\", \"circle\");\nconsole.log(a instanceof SVGElement, b instanceof SVGElement);\nb.setAttribute(\"r\", 5 + 5);\nconsole.log(b.getAttribute(\"r\") + 1);",
  out: "false true\n101",
  why: [
      "`createElement` makes an unknown HTML element, which is not drawn. SVG shapes need `createElementNS`.",
      "`setAttribute` saves the text \"10\", so `+ 1` joins: \"101\"."
    ] }
]);
