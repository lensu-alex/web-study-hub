// Multiple-choice questions: JavaScript, DOM, events, forms, AJAX, canvas and SVG (format: tools/CONTENT-GUIDE.md)
window.WEB_MCQ = (window.WEB_MCQ || []).concat([
  { id: "q-js-01", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    console.log(\"2\" + 3 + 4);",
      "    console.log(2 + 3 + \"4\");" ], o: [
      "`234, 234`",
      "`234, 54`",
      "`27, 54`",
      "`9, 9`",
      "`54, 234`" ], a: [1], e: [
      "`+` works from left to right, and it joins text as soon as one side is a string.",
      "First line: `\"2\" + 3` is `\"23\"`, then `\"23\" + 4` is `\"234\"`. Second line: `2 + 3` is the number 5, then `5 + \"4\"` is `\"54\"`.",
      "`27` would need `3 + 4` to be added first, but there are no brackets." ], doc: "c6", p: 34, run: {"js":"console.log(\"2\" + 3 + 4);\nconsole.log(2 + 3 + \"4\");"}, test: "await wait(30);\neq(logs.join(', '), \"234, 54\");" },
  { id: "q-js-02", ch: "js", lvl: 2, q: [
      "Which expressions have the **number** 8 as their value?" ], o: [
      "`Number(\"4\") + 4`",
      "`\"4\" + \"4\"`",
      "`\"4\" + 4`",
      "`\"4\" * 2`",
      "`parseInt(\"4\") + \"4\"`" ], a: [0,3], e: [
      "`*` has no meaning for text, so it converts `\"4\"` to 4: the result is 8. `Number(\"4\")` is the number 4, and 4 + 4 is 8.",
      "`+` with at least one string joins text, so the others all give the string `\"44\"`. In `parseInt(\"4\") + \"4\"` the second operand is still a string." ], doc: "c6", p: 34, run: {"js":"const value = Number(\"4\") + 4;"}, test: "eq(value, 8);" },
  { id: "q-js-03", ch: "js", lvl: 1, q: [
      "The user types `2` in the first box and `3` in the second one. What does the alert show?",
      "    let x = prompt(\"first number\");",
      "    let y = prompt(\"second number\");",
      "    alert(x + y);" ], o: [
      "`5`",
      "`23`",
      "`2 + 3`",
      "`NaN`" ], a: [1], e: [
      "`prompt` always returns a string (or `null` for Cancel). `\"2\" + \"3\"` joins the two strings: `23`.",
      "To get 5, convert first: `Number(x) + Number(y)` or `parseInt(x) + parseInt(y)`." ], doc: "c6", p: 14, run: {"js":"let answers = [\"2\", \"3\"];\nwindow.prompt = () => answers.shift();   // the user's two answers\nlet x = prompt(\"first number\");\nlet y = prompt(\"second number\");\nalert(x + y);"}, test: "await wait(30);\neq(alerts.join(', '), \"23\");" },
  { id: "q-js-04", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    console.log(null == undefined);",
      "    console.log(null === undefined);",
      "    console.log(\"5\" == 5);",
      "    console.log(\"5\" === 5);" ], o: [
      "`true, true, true, true`",
      "`true, false, true, false`",
      "`false, false, true, false`",
      "`true, false, false, false`" ], a: [1], e: [
      "`==` converts the two sides before it compares, and it treats `null` and `undefined` as equal. `===` is true only when the type is the same too.",
      "`null` and `undefined` are different types, and `\"5\"` is a string while `5` is a number, so both `===` lines give `false`." ], doc: "c6", p: 39, run: {"js":"console.log(null == undefined);\nconsole.log(null === undefined);\nconsole.log(\"5\" == 5);\nconsole.log(\"5\" === 5);"}, test: "await wait(30);\neq(logs.join(', '), \"true, false, true, false\");" },
  { id: "q-js-05", ch: "js", lvl: 2, q: [
      "For which values of `x` does the message appear?",
      "    if (x) console.log(\"yes\");" ], o: [
      "`0`",
      "`\" \"` (one space)",
      "`\"0\"`",
      "`NaN`",
      "`[]`" ], a: [1,2,4], e: [
      "In a condition only `false`, `0`, `\"\"`, `NaN`, `null`, `undefined` (and the BigInt `0n`) count as false. Everything else counts as true.",
      "`\"0\"` and `\" \"` are strings that are not empty, and an array is an object, so it counts as true even when it has no elements." ], doc: "c6", p: 36, run: {"js":"const yes = [];\nfor (const x of [\"0\", \" \", [], 0, NaN]) yes.push(x ? \"yes\" : \"no\");\nconsole.log(yes.join(\" \"));"}, test: "eq(logs[0], \"yes yes yes no no\");" },
  { id: "q-js-06", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    console.log(typeof null);",
      "    console.log(typeof [1, 2]);",
      "    console.log(typeof NaN);" ], o: [
      "`null, object, undefined`",
      "`object, array, undefined`",
      "`undefined, array, number`",
      "`null, array, NaN`",
      "`object, object, number`" ], a: [4], e: [
      "`typeof` has no answer `\"null\"` or `\"array\"`: both give `\"object\"` (for `null` this is an old mistake in the language that was kept).",
      "`NaN` means \"not a number\", but it is a value of the type number. To test for an array use `Array.isArray(v)`." ], doc: "c6", p: 29, run: {"js":"console.log(typeof null);\nconsole.log(typeof [1, 2]);\nconsole.log(typeof NaN);"}, test: "await wait(30);\neq(logs.join(', '), \"object, object, number\");" },
  { id: "q-js-07", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    var x = 5;",
      "    function test() {",
      "      if (!x) {",
      "        var x = 10;",
      "      }",
      "      console.log(x);",
      "    }",
      "    test();",
      "    console.log(x);" ], o: [
      "`10, 10`",
      "`undefined, 5`",
      "`10, 5`",
      "`5, 5`" ], a: [2], e: [
      "`var x` inside the function is hoisted: the function has its own `x`, which is `undefined` at the start. So `!x` is true and the local `x` becomes 10.",
      "The global `x` is never touched, so the last line prints 5. `5, 5` would be right if the function had no `var x` of its own." ], doc: "c6", p: 33, run: {"js":"var x = 5;\nfunction test() {\n  if (!x) {\n    var x = 10;\n  }\n  console.log(x);\n}\ntest();\nconsole.log(x);"}, test: "await wait(30);\neq(logs.join(', '), \"10, 5\");" },
  { id: "q-js-08", ch: "js", lvl: 3, q: [
      "What happens?",
      "    let x = 1;",
      "    if (true) {",
      "      try {",
      "        console.log(x);",
      "      } catch (err) {",
      "        console.log(err.name);",
      "      }",
      "      let x = 2;",
      "    }" ], o: [
      "`2`",
      "`1`",
      "`ReferenceError`",
      "`undefined`" ], a: [2], e: [
      "The block has its own `x`, because of `let x = 2`. From the start of the block until that line it exists but may not be read, so reading it throws a ReferenceError.",
      "It is not `1`, because the inner `x` already hides the outer one in the whole block. `undefined` is what `var` would give." ], doc: "c6", p: 24, run: {"js":"let x = 1;\nif (true) {\n  try {\n    console.log(x);\n  } catch (err) {\n    console.log(err.name);\n  }\n  let x = 2;\n}"}, test: "await wait(30);\neq(logs.join(', '), \"ReferenceError\");" },
  { id: "q-js-09", ch: "js", lvl: 1, q: [
      "Which line causes an error?",
      "    const v = [1, 2];     // line 1",
      "    v.push(3);            // line 2",
      "    v[0] = 9;             // line 3",
      "    v = [9, 2, 3];        // line 4" ], o: [
      "Line 2",
      "Line 3",
      "Line 4",
      "None of the lines" ], a: [2], e: [
      "`const` forbids giving the variable a new value, so line 4 throws a TypeError.",
      "The array itself is not frozen: `push` and `v[0] = 9` change the content of the same array, and that is allowed." ], doc: "c6", p: 27, run: {"js":"const v = [1, 2];     // line 1\nv.push(3);            // line 2\nv[0] = 9;             // line 3\nv = [9, 2, 3];        // line 4"}, test: "eq(v, [9, 2, 3]);\nassert(errors[0].startsWith(\"TypeError\"), \"line 4 should throw\");", fixed: true },
  { id: "q-js-10", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    for (var i = 0; i < 3; i++) { }",
      "    for (let j = 0; j < 3; j++) { }",
      "    console.log(i);",
      "    console.log(typeof j);" ], o: [
      "`3, number`",
      "`2, undefined`",
      "`3, undefined`",
      "`undefined, undefined`" ], a: [2], e: [
      "`var` does not belong to the loop, so `i` still exists afterwards. The loop ends when `i < 3` is false, so `i` is 3, not 2.",
      "`let j` exists only inside its loop. `typeof` of a name that does not exist gives `\"undefined\"` instead of an error." ], doc: "c6", p: 24, run: {"js":"for (var i = 0; i < 3; i++) { }\nfor (let j = 0; j < 3; j++) { }\nconsole.log(i);\nconsole.log(typeof j);"}, test: "await wait(30);\neq(logs.join(', '), \"3, undefined\");" },
  { id: "q-js-11", ch: "js", lvl: 3, q: [
      "What is printed?",
      "    function makeCounter() {",
      "      let n = 0;",
      "      return function () {",
      "        n++;",
      "        return n;",
      "      };",
      "    }",
      "    const a = makeCounter();",
      "    const b = makeCounter();",
      "    a();",
      "    a();",
      "    console.log(a());",
      "    console.log(b());" ], o: [
      "`3, 4`",
      "`3, 1`",
      "`3, 3`",
      "`1, 1`" ], a: [1], e: [
      "Every call of `makeCounter` makes a new `n`, and the function it returns keeps using that same `n`. This is called a closure.",
      "`a` was called three times, so it gives 3. `b` has its own `n`, so its first call gives 1. `3, 4` would need one shared (global) `n`." ], doc: "c6", p: 56, run: {"js":"function makeCounter() {\n  let n = 0;\n  return function () {\n    n++;\n    return n;\n  };\n}\nconst a = makeCounter();\nconst b = makeCounter();\na();\na();\nconsole.log(a());\nconsole.log(b());"}, test: "await wait(30);\neq(logs.join(', '), \"3, 1\");" },
  { id: "q-js-12", ch: "js", lvl: 3, q: [
      "What is printed?",
      "    function change(ob) {",
      "      ob.size = 5;",
      "      ob = { size: 9 };",
      "    }",
      "    const box = { size: 1 };",
      "    change(box);",
      "    console.log(box.size);" ], o: [
      "`5`",
      "`9`",
      "`1`",
      "`undefined`" ], a: [0], e: [
      "`ob` starts as a second name for the same object, so `ob.size = 5` changes `box` too.",
      "`ob = { size: 9 }` only makes the parameter point to a new object. `box` still points to the old one, so it does not become 9." ], doc: "c6", p: 42, run: {"js":"function change(ob) {\n  ob.size = 5;\n  ob = { size: 9 };\n}\nconst box = { size: 1 };\nchange(box);\nconsole.log(box.size);"}, test: "await wait(30);\neq(logs.join(', '), \"5\");" },
  { id: "q-js-13", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    const a = { name: \"Tigger\" };",
      "    const b = a;",
      "    b.name = \"Fluff\";",
      "    let s = \"Tigger\";",
      "    let t = s;",
      "    t = \"Fluff\";",
      "    console.log(a.name);",
      "    console.log(s);" ], o: [
      "`Fluff, Fluff`",
      "`Tigger, Tigger`",
      "`Tigger, Fluff`",
      "`Fluff, Tigger`" ], a: [3], e: [
      "`b = a` does not copy the object: both names refer to the same one, so a change through `b` is seen through `a`.",
      "Strings are primitive values and are copied, so changing `t` leaves `s` as it was." ], doc: "c6", p: 42, run: {"js":"const a = { name: \"Tigger\" };\nconst b = a;\nb.name = \"Fluff\";\nlet s = \"Tigger\";\nlet t = s;\nt = \"Fluff\";\nconsole.log(a.name);\nconsole.log(s);"}, test: "await wait(30);\neq(logs.join(', '), \"Fluff, Tigger\");" },
  { id: "q-js-14", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    const v = [10, 9, 1, 25];",
      "    v.sort();",
      "    console.log(v);" ], o: [
      "`[1, 9, 10, 25]`",
      "`[25, 10, 9, 1]`",
      "`[10, 9, 1, 25]`",
      "`[1, 10, 25, 9]`" ], a: [3], e: [
      "Without a comparing function, `sort` compares the elements **as text**. The text `\"25\"` comes before `\"9\"`, because `2` comes before `9`.",
      "For numbers write `v.sort((a, b) => a - b)`, which gives `[1, 9, 10, 25]`. `sort` changes the array itself, so the old order is gone." ], doc: "c6", p: 50, run: {"js":"const v = [10, 9, 1, 25];\nv.sort();\nconsole.log(v);"}, test: "await wait(30);\neq(logs.join(', '), \"[1, 10, 25, 9]\");" },
  { id: "q-js-15", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    const v = [\"b\", \"c\"];",
      "    v.push(\"d\");",
      "    v.unshift(\"a\");",
      "    v.shift();",
      "    v.pop();",
      "    console.log(v);" ], o: [
      "`['b', 'c']`",
      "`['a', 'b']`",
      "`['a', 'd']`",
      "`['c', 'd']`" ], a: [0], e: [
      "`push` adds at the end, `unshift` adds at the beginning: `a b c d`. Then `shift` removes the first (`a`) and `pop` removes the last (`d`)." ], doc: "c6", p: 50, run: {"js":"const v = [\"b\", \"c\"];\nv.push(\"d\");\nv.unshift(\"a\");\nv.shift();\nv.pop();\nconsole.log(v);"}, test: "await wait(30);\neq(logs.join(', '), \"['b', 'c']\");" },
  { id: "q-js-16", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    const v = [1, 2, 3];",
      "    const w = v.map(x => { x * 2; });",
      "    console.log(w);" ], o: [
      "`[1, 2, 3]`",
      "`[2, 4, 6]`",
      "`[undefined, undefined, undefined]`",
      "`[]`" ], a: [2], e: [
      "An arrow function with `{ }` needs the word `return`. Here the product is computed and thrown away, so each call gives `undefined`.",
      "`map` still makes one element for every call, so the result has three elements, not zero. Right: `x => x * 2`, or `x => { return x * 2; }`." ], doc: "c6", p: 57, run: {"js":"const v = [1, 2, 3];\nconst w = v.map(x => { x * 2; });\nconsole.log(w);"}, test: "await wait(30);\neq(logs.join(', '), \"[undefined, undefined, undefined]\");" },
  { id: "q-js-17", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    const cats = [",
      "      { name: \"Tom\", age: 6 },",
      "      { name: \"Kit\", age: 2 },",
      "      { name: \"Tigger\", age: 7 }",
      "    ];",
      "    const r = cats.filter(c => c.age >= 6).map(c => c.name);",
      "    console.log(r);" ], o: [
      "`[6, 7]`",
      "`['Tom', 'Kit', 'Tigger']`",
      "`[true, false, true]`",
      "`['Tom', 'Tigger']`" ], a: [3], e: [
      "`filter` keeps the elements for which the function gives true (whole objects), then `map` turns each object that is left into its name.",
      "`[true, false, true]` is what `map` with the condition would give." ], doc: "c6", p: 61, run: {"js":"const cats = [\n  { name: \"Tom\", age: 6 },\n  { name: \"Kit\", age: 2 },\n  { name: \"Tigger\", age: 7 }\n];\nconst r = cats.filter(c => c.age >= 6).map(c => c.name);\nconsole.log(r);"}, test: "await wait(30);\neq(logs.join(', '), \"['Tom', 'Tigger']\");" },
  { id: "q-js-18", ch: "js", lvl: 2, q: [
      "Which pieces of code put the sum of the prices (30) in `sum`?",
      "    const items = [{ price: 10 }, { price: 20 }];" ], o: [
      "`const sum = items.forEach((s, it) => s + it.price);`",
      "`const sum = items.reduce((s, it) => s + it.price, 0);`",
      "`const sum = items.map(it => it.price);`",
      "let sum = 0;\nfor (const it of items) sum += it.price;",
      "`const sum = items.reduce((s, it) => s + it.price);`" ], a: [1,3], e: [
      "`reduce` carries a total from one element to the next. The `0` at the end is the starting total. The loop does the same thing step by step.",
      "Without the `0`, the first total is the first **object**, so you get the text `\"[object Object]20\"`. `map` gives the array `[10, 20]`, and `forEach` returns `undefined`." ], doc: "c6", p: 63, run: {"js":"const items = [{ price: 10 }, { price: 20 }];\nconst sum = items.reduce((s, it) => s + it.price, 0);"}, test: "eq(sum, 30);" },
  { id: "q-js-19", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    const words = [\"cat\", \"dog\"];",
      "    const r = words.forEach(w => w + \"!\");",
      "    console.log(r);" ], o: [
      "`undefined`",
      "`['cat', 'dog']`",
      "`dog!`",
      "`['cat!', 'dog!']`" ], a: [0], e: [
      "`forEach` only calls the function for each element. It throws the results away and itself returns `undefined`.",
      "To get a new array use `map`. (The variable `oldCats` on the slide is `undefined` for the same reason.)" ], doc: "c6", p: 65, run: {"js":"const words = [\"cat\", \"dog\"];\nconst r = words.forEach(w => w + \"!\");\nconsole.log(r);"}, test: "await wait(30);\neq(logs.join(', '), \"undefined\");" },
  { id: "q-js-20", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    let s = \"abc\";",
      "    s[0] = \"z\";",
      "    s.toUpperCase();",
      "    console.log(s);" ], o: [
      "`ABC`",
      "`zbc`",
      "`abc`",
      "`ZBC`" ], a: [2], e: [
      "A string cannot be changed. `s[0] = \"z\"` has no effect, and `toUpperCase` gives back a **new** string, which nobody stores here.",
      "To keep the result write `s = s.toUpperCase();`." ], doc: "c6", p: 38, run: {"js":"let s = \"abc\";\ns[0] = \"z\";\ns.toUpperCase();\nconsole.log(s);"}, test: "await wait(30);\neq(logs.join(', '), \"abc\");" },
  { id: "q-js-21", ch: "js", lvl: 2, q: [
      "Every click on a list item must write its text backwards. Which expressions give the reversed text of the string `s`?" ], o: [
      "`[...s].reverse().join(\"\")`",
      "`s.split(\"\").reverse()`",
      "`s.split().reverse().join()`",
      "`s.split(\"\").reverse().join(\"\")`",
      "`s.reverse()`" ], a: [0,3], e: [
      "`reverse` exists only for arrays. So: cut the string into characters with `split(\"\")` or `[...s]`, reverse the array, and join the characters with nothing between them.",
      "`split()` without a separator gives an array with one element, the whole string, so nothing is reversed. `s.reverse()` throws a TypeError. Without `join(\"\")` the result is an array, not a string." ], like: "Exam May 2022, 2", doc: "c6", p: 51, run: {"js":"const s = \"trei\";\nconst r = [...s].reverse().join(\"\");"}, test: "eq(r, \"iert\");" },
  { id: "q-js-22", ch: "js", lvl: 1, q: [
      "Which expression gives a random whole number from 1 to 6, like a die?" ], o: [
      "`Math.floor(Math.random()) * 6 + 1`",
      "`Math.random(1, 6)`",
      "`Math.floor(Math.random() * 6)`",
      "`Math.floor(Math.random() * 6) + 1`" ], a: [3], e: [
      "`Math.random()` is at least 0 and less than 1. Times 6 it is in [0, 6), `floor` gives 0 to 5, and `+ 1` gives 1 to 6.",
      "Without `+ 1` you get 0 to 5. `Math.floor(Math.random())` is always 0, so that version always gives 1. `Math.random` ignores its arguments." ], doc: "c6", p: 35, run: {"js":"const roll = () => Math.floor(Math.random() * 6) + 1;\nconst seen = new Set();\nfor (let i = 0; i < 2000; i++) seen.add(roll());\nconst result = [...seen].sort();\nconsole.log(result);"}, test: "eq(result, [1, 2, 3, 4, 5, 6]);" },
  { id: "q-js-23", ch: "js", lvl: 2, q: [
      "`quotes` is an array with 3 elements. What is wrong with this way of choosing one?",
      "    const i = Math.round(Math.random() * quotes.length);",
      "    show(quotes[i]);" ], o: [
      "`i` can be 3, and then `quotes[i]` is `undefined`",
      "`i` can never be 0, so the first quote is never shown",
      "`i` can be 3, and then reading `quotes[i]` throws an error",
      "`i` is a number with decimals, so `quotes[i]` is an error" ], a: [0], e: [
      "`Math.random() * 3` can be 2.7, and `Math.round` makes it 3. The indexes are 0, 1, 2, so there is nothing at 3. Reading a missing index gives `undefined`, it does not throw an error.",
      "`i` can be 0 (when the product is under 0.5), and `round` always gives a whole number. Use `Math.floor`, which gives exactly 0, 1 or 2." ], like: "Exam 28 January 2025, 10", doc: "c6", p: 35, run: {"js":"const quotes = [\"a\", \"b\", \"c\"], shown = [];\nconst show = q => shown.push(q);\nfor (const r of [0, 0.5, 0.95]) {\n  Math.random = () => r;             // three possible random values\n  const i = Math.round(Math.random() * quotes.length);\n  show(quotes[i]);\n}\nconsole.log(shown);"}, test: "eq(shown, [\"a\", \"c\", undefined]);\neq(errors.length, 0);" },
  { id: "q-js-24", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    function sum(a, b) {",
      "      return a + b;",
      "    }",
      "    console.log(sum(2));",
      "    console.log(sum(3, 4, 1));" ], o: [
      "`NaN, 7`",
      "`2, 8`",
      "`2, 7`",
      "`NaN, 8`" ], a: [0], e: [
      "JavaScript does not check the number of arguments. A missing one is `undefined`, and `2 + undefined` is `NaN`.",
      "The extra ones are ignored, so `sum(3, 4, 1)` is 7. They can still be read through `arguments`." ], doc: "c6", p: 52, run: {"js":"function sum(a, b) {\n  return a + b;\n}\nconsole.log(sum(2));\nconsole.log(sum(3, 4, 1));"}, test: "await wait(30);\neq(logs.join(', '), \"NaN, 7\");" },
  { id: "q-js-25", ch: "js", lvl: 3, q: [
      "What is printed?",
      "    try { one(); } catch (e) { console.log(e.name); }",
      "    try { two(); } catch (e) { console.log(e.name); }",
      "",
      "    function one() { console.log(\"one\"); }",
      "    var two = function () { console.log(\"two\"); };" ], o: [
      "`one, TypeError`",
      "`one, two`",
      "`ReferenceError, ReferenceError`",
      "`one, ReferenceError`" ], a: [0], e: [
      "A function declaration is hoisted completely, so `one()` works before the line where it is written.",
      "For `var two = ...` only the name is hoisted. Its value is still `undefined`, and calling `undefined` is a TypeError (\"two is not a function\"). A ReferenceError would mean that the name does not exist." ], doc: "c6", p: 32, run: {"js":"try { one(); } catch (e) { console.log(e.name); }\ntry { two(); } catch (e) { console.log(e.name); }\n\nfunction one() { console.log(\"one\"); }\nvar two = function () { console.log(\"two\"); };"}, test: "await wait(30);\neq(logs.join(', '), \"one, TypeError\");" },
  { id: "q-js-26", ch: "js", lvl: 3, q: [
      "What is printed?",
      "    const cat = {",
      "      age: 7,",
      "      show: function () { console.log(this.age); }",
      "    };",
      "    cat.show();",
      "    const f = cat.show;",
      "    f();" ], o: [
      "`7, null`",
      "`7, undefined`",
      "`7, 7`",
      "`undefined, undefined`" ], a: [1], e: [
      "`this` is decided by **how the function is called**. In `cat.show()` it is `cat`. In `f()` there is no object before the dot, so in a normal script `this` is `window`, and `window.age` does not exist.",
      "The same happens when you give a method to a timer: `setTimeout(cat.show, 100)`. Use `setTimeout(() => cat.show(), 100)`." ], doc: "c10", p: 11, run: {"js":"const cat = {\n  age: 7,\n  show: function () { console.log(this.age); }\n};\ncat.show();\nconst f = cat.show;\nf();"}, test: "await wait(30);\neq(logs.join(', '), \"7, undefined\");" },
  { id: "q-js-27", ch: "js", lvl: 3, q: [
      "Which definitions make `cat.hello()` return `\"Tigger\"`?",
      "    const cat = {",
      "      name: \"Tigger\",",
      "      // hello: ???",
      "    };" ], o: [
      "`hello() { return this.name; }`",
      "`hello: function () { return name; }`",
      "`hello: () => this.name`",
      "`hello: function () { return this.name; }`" ], a: [0,3], e: [
      "`hello: function () {...}` and `hello() {...}` are the long and the short way to write the same method. Called as `cat.hello()`, `this` is `cat`.",
      "An arrow function has no `this` of its own. It takes the one from outside the object, which is `window`. And `name` without `this.` is looked up as a variable, not as a property of `cat`." ], doc: "c6", p: 56, run: {"js":"const cat = {\n  name: \"Tigger\",\n  hello() { return this.name; }\n};\nconsole.log(cat.hello());"}, test: "eq(cat.hello(), \"Tigger\");" },
  { id: "q-js-28", ch: "js", lvl: 3, q: [
      "What is printed?",
      "    function Cat(n) {",
      "      this.name = n;",
      "    }",
      "    const a = new Cat(\"Tom\");",
      "    const b = Cat(\"Kit\");",
      "    console.log(a.name);",
      "    console.log(b);" ], o: [
      "`Tom, Kit`",
      "`Tom, Cat { name: 'Kit' }`",
      "`Tom, null`",
      "`Tom, undefined`" ], a: [3], e: [
      "`new` makes an empty object, runs the function with `this` = that object, and gives the object back.",
      "Without `new` it is an ordinary call. The function has no `return`, so `b` is `undefined`, and `this.name` was written into `window` instead." ], doc: "c6", p: 45, run: {"js":"function Cat(n) {\n  this.name = n;\n}\nconst a = new Cat(\"Tom\");\nconst b = Cat(\"Kit\");\nconsole.log(a.name);\nconsole.log(b);"}, test: "await wait(30);\neq(logs.join(', '), \"Tom, undefined\");" },
  { id: "q-js-29", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    const interval = { min: 2, max: 4 };",
      "    const a = Object.create(interval);",
      "    a.max = 10;",
      "    console.log(a.min);",
      "    console.log(a.max);",
      "    console.log(interval.max);" ], o: [
      "`2, 10, 4`",
      "`undefined, 10, 4`",
      "`2, 10, 10`",
      "`2, 4, 4`" ], a: [0], e: [
      "`a` starts empty, with `interval` as its prototype. `a.min` is not found in `a`, so it is read from the prototype: 2.",
      "Writing `a.max = 10` creates a property in `a` itself. It hides the one in the prototype and does not change it." ], doc: "c10", p: 8, run: {"js":"const interval = { min: 2, max: 4 };\nconst a = Object.create(interval);\na.max = 10;\nconsole.log(a.min);\nconsole.log(a.max);\nconsole.log(interval.max);"}, test: "await wait(30);\neq(logs.join(', '), \"2, 10, 4\");" },
  { id: "q-js-30", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    function Cat(n) { this.name = n; }",
      "    const c = new Cat(\"Tom\");",
      "    Cat.prototype.hi = function () { return \"I am \" + this.name; };",
      "    console.log(c.hi());" ], o: [
      "`I am undefined`",
      "`undefined`",
      "`I am Cat`",
      "`I am Tom`" ], a: [3], e: [
      "`c` does not copy its methods. When `hi` is not found in `c`, it is looked up in `Cat.prototype` **at the moment of the call**, so a method added later works for older objects too.",
      "Inside `hi`, `this` is `c`, the object before the dot." ], doc: "c10", p: 13, run: {"js":"function Cat(n) { this.name = n; }\nconst c = new Cat(\"Tom\");\nCat.prototype.hi = function () { return \"I am \" + this.name; };\nconsole.log(c.hi());"}, test: "await wait(30);\neq(logs.join(', '), \"I am Tom\");" },
  { id: "q-js-31", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    const v = [\"x\", \"y\"];",
      "    let a = \"\", b = \"\";",
      "    for (const i in v) a += i;",
      "    for (const i of v) b += i;",
      "    console.log(a);",
      "    console.log(b);" ], o: [
      "`xy, 01`",
      "`xy, xy`",
      "`01, xy`",
      "`12, xy`" ], a: [2], e: [
      "`for...in` goes through the **keys**, which for an array are the indexes `\"0\"` and `\"1\"`. `for...of` goes through the values.",
      "The keys are strings, so `a += i` joins them to `\"01\"`." ], doc: "c10", p: 38, run: {"js":"const v = [\"x\", \"y\"];\nlet a = \"\", b = \"\";\nfor (const i in v) a += i;\nfor (const i of v) b += i;\nconsole.log(a);\nconsole.log(b);"}, test: "await wait(30);\neq(logs.join(', '), \"01, xy\");" },
  { id: "q-js-32", ch: "js", lvl: 2, q: [
      "`n = parseInt(text)`, where `text` was typed by the user. Which conditions are true exactly when no number could be read, for example from `\"abc\"`?" ], o: [
      "`typeof n !== \"number\"`",
      "`n === NaN`",
      "`Number.isNaN(n)`",
      "`n == \"NaN\"`",
      "`isNaN(n)`" ], a: [2,4], e: [
      "`parseInt(\"abc\")` is `NaN`, and `NaN` is not equal to anything, not even to itself. So both comparisons are always false and you need `isNaN`.",
      "The type of `NaN` is `\"number\"`, so the last condition is always false as well." ], doc: "c6", p: 47, run: {"js":"const bad = text => { const n = parseInt(text); return Number.isNaN(n); };"}, test: "eq([bad(\"abc\"), bad(\"42\")], [true, false]);" },
  { id: "q-js-33", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    console.log(parseInt(\"12px\"));",
      "    console.log(Number(\"12px\"));",
      "    console.log(parseInt(\"7.9\"));" ], o: [
      "`12, NaN, 8`",
      "`12, NaN, 7`",
      "`NaN, NaN, 8`",
      "`12, 12, 7`" ], a: [1], e: [
      "`parseInt` reads digits from the left and stops at the first character that does not fit. That is why it can read `\"12px\"`, and why it cuts `7.9` to 7 without rounding.",
      "`Number` wants the whole text to be a number, otherwise it gives `NaN`." ], doc: "c6", p: 47, run: {"js":"console.log(parseInt(\"12px\"));\nconsole.log(Number(\"12px\"));\nconsole.log(parseInt(\"7.9\"));"}, test: "await wait(30);\neq(logs.join(', '), \"12, NaN, 7\");" },
  { id: "q-js-34", ch: "js", lvl: 2, q: [
      "What is printed?",
      "    var x = 0;",
      "    function f() {",
      "      var x = 5;",
      "      y = 1;",
      "    }",
      "    f();",
      "    console.log(x);",
      "    console.log(typeof y);" ], o: [
      "`5, undefined`",
      "`5, number`",
      "`0, undefined`",
      "`0, number`" ], a: [3], e: [
      "`var x` inside `f` is a new local variable, so the global `x` stays 0.",
      "`y = 1` without `var`, `let` or `const` creates a **global** variable when the line runs. In strict mode it would be an error, which is one good reason always to declare." ], doc: "c6", p: 23, run: {"js":"var x = 0;\nfunction f() {\n  var x = 5;\n  y = 1;\n}\nf();\nconsole.log(x);\nconsole.log(typeof y);"}, test: "await wait(30);\neq(logs.join(', '), \"0, number\");" },
  { id: "q-js-35", ch: "js", lvl: 2, q: [
      "The code chooses a colour for the pressed key. What is printed?",
      "    const key = \"r\";",
      "    let color = \"none\";",
      "    switch (key) {",
      "      case \"r\": color = \"red\";",
      "      case \"g\": color = \"green\"; break;",
      "      case \"b\": color = \"blue\"; break;",
      "      default: color = \"black\";",
      "    }",
      "    console.log(color);" ], o: [
      "`black`",
      "`red`",
      "`green`",
      "`none`" ], a: [2], e: [
      "Without `break`, the program goes on into the next `case` without checking it. So `color` becomes `red` and then at once `green`, where `break` ends the switch.",
      "It does not reach `default`, because the second case has a `break`." ], like: "Model exam 2023, 3", doc: "c6", p: 17, run: {"js":"const key = \"r\";\nlet color = \"none\";\nswitch (key) {\n  case \"r\": color = \"red\";\n  case \"g\": color = \"green\"; break;\n  case \"b\": color = \"blue\"; break;\n  default: color = \"black\";\n}\nconsole.log(color);"}, test: "await wait(30);\neq(logs.join(', '), \"green\");" },
  { id: "q-js-36", ch: "js", lvl: 1, q: [
      "What is printed?",
      "    const colors = { r: \"red\", g: \"green\", key: \"none\" };",
      "    const key = \"r\";",
      "    console.log(colors[key]);",
      "    console.log(colors.key);" ], o: [
      "`red, red`",
      "`none, red`",
      "`none, none`",
      "`red, none`" ], a: [3], e: [
      "In `colors[key]` the **variable** `key` is evaluated first, so it means `colors[\"r\"]`.",
      "After a dot the name is taken literally: `colors.key` is the property that is really called `key`." ], doc: "c6", p: 40, run: {"js":"const colors = { r: \"red\", g: \"green\", key: \"none\" };\nconst key = \"r\";\nconsole.log(colors[key]);\nconsole.log(colors.key);"}, test: "await wait(30);\neq(logs.join(', '), \"red, none\");" },
  { id: "q-js-37", ch: "js", lvl: 2, q: [
      "Two values were read from text fields. What is printed?",
      "    const a = \"10\";",
      "    const b = \"9\";",
      "    console.log(a < b);",
      "    console.log(Number(a) < Number(b));" ], o: [
      "`true, false`",
      "`false, true`",
      "`false, false`",
      "`true, true`" ], a: [0], e: [
      "Two strings are compared like words in a dictionary, character by character: `\"1\"` comes before `\"9\"`, so `\"10\" < \"9\"` is true.",
      "As numbers, 10 is not less than 9. Values from forms are strings, so convert them before you compare." ], doc: "c6", p: 36, run: {"js":"const a = \"10\";\nconst b = \"9\";\nconsole.log(a < b);\nconsole.log(Number(a) < Number(b));"}, test: "await wait(30);\neq(logs.join(', '), \"true, false\");" },
  { id: "q-js-38", ch: "js", lvl: 3, q: [
      "In tic-tac-toe the line `g` holds three strings, `\"X\"`, `\"0\"` or `\"?\"`. Which function returns `true` exactly when the three are the same?" ], o: [
      "`g => g[0] === g[1] === g[2]`",
      "`g => g[0] === g[1] && g[1] === g[2]`",
      "`g => g[0] === (g[1] && g[2])`",
      "`g => g[0] && g[1] && g[2] === \"X\"`" ], a: [1], e: [
      "Every comparison has to be written separately and joined with `&&`.",
      "`g[0] === g[1] === g[2]` compares the result of the first test, `true` or `false`, with the text `g[2]`, so it is false even for `X X X`. `g[0] && g[1] && g[2] === \"X\"` only looks at the last cell. `(g[1] && g[2])` is simply `g[2]`, so the middle cell is never checked." ], like: "Lab 6, exercise 9", doc: "c6", p: 36, run: {"js":"const same = g => g[0] === g[1] && g[1] === g[2];"}, test: "eq([same([\"X\", \"X\", \"X\"]), same([\"0\", \"0\", \"0\"]), same([\"X\", \"0\", \"X\"]), same([\"0\", \"X\", \"X\"]), same([\"X\", \"X\", \"0\"])], [true, true, false, false, false]);" },
  { id: "q-dom-01", ch: "dom", lvl: 1, q: [
      "How many paragraphs become red?",
      "    #html",
      "    <p class=\"a\">one</p>",
      "    <p class=\"a\">two</p>",
      "    <p class=\"a\">three</p>",
      "    #js",
      "    document.querySelector(\".a\").style.color = \"red\";" ], o: [
      "Only the last one",
      "None, the line throws an error",
      "All three",
      "Only the first one" ], a: [3], e: [
      "`querySelector` returns the **first** element that matches, or `null` when there is none.",
      "To change all of them, use `querySelectorAll(\".a\")` and a loop." ], doc: "c7", p: 15, run: {"html":"<p class=\"a\">one</p>\n<p class=\"a\">two</p>\n<p class=\"a\">three</p>","js":"document.querySelector(\".a\").style.color = \"red\";"}, test: "eq($$(\"p\").map(p => css(p, \"color\") === rgb(\"red\")), [true, false, false]);" },
  { id: "q-dom-02", ch: "dom", lvl: 2, q: [
      "There are three `<p>` elements in the page. What does this line do?",
      "    document.querySelectorAll(\"p\").style.color = \"red\";" ], o: [
      "It throws a TypeError",
      "It colours all three paragraphs",
      "It colours only the first paragraph",
      "It does nothing, and there is no error" ], a: [0], e: [
      "`querySelectorAll` returns a list (NodeList), and the list has no `style`. So `.style` is `undefined`, and setting `.color` on `undefined` throws a TypeError.",
      "Go through the list: `document.querySelectorAll(\"p\").forEach(p => { p.style.color = \"red\"; });`" ], doc: "c7", p: 16, run: {"html":"<p>one</p><p>two</p><p>three</p>","js":"document.querySelectorAll(\"p\").style.color = \"red\";"}, test: "assert(errors[0].startsWith(\"TypeError\"), \"expected a TypeError\");\neq($$(\"p\").filter(p => css(p, \"color\") === rgb(\"red\")).length, 0);" },
  { id: "q-dom-03", ch: "dom", lvl: 1, q: [
      "What is printed?",
      "    #html",
      "    <div id=\"box\">hi</div>",
      "    #js",
      "    console.log(document.getElementById(\"#box\"));",
      "    console.log(document.querySelector(\"box\"));" ], o: [
      "`null, <div id=\"box\">`",
      "`null, null`",
      "`undefined, undefined`",
      "`<div id=\"box\">, null`" ], a: [1], e: [
      "`getElementById` wants the id alone, `\"box\"`. With `#` it looks for an element whose id really is `#box`.",
      "`querySelector` wants a CSS selector, and `box` without `#` means the tag `<box>`. Both give `null` (not `undefined`) when they find nothing." ], doc: "c7", p: 15, run: {"html":"<div id=\"box\">hi</div>","js":"console.log(document.getElementById(\"#box\"));\nconsole.log(document.querySelector(\"box\"));"}, test: "await wait(30);\neq(logs.join(', '), \"null, null\");" },
  { id: "q-dom-04", ch: "dom", lvl: 2, q: [
      "What is printed?",
      "    #html",
      "    <section class=\"special\">",
      "      <h1>A</h1>",
      "      <div><h1>B</h1></div>",
      "      <h1>C</h1>",
      "    </section>",
      "    <section><h1>D</h1></section>",
      "    #js",
      "    const c = document.querySelectorAll(\"section.special > h1\");",
      "    console.log(c.length);" ], o: [
      "`3`",
      "`1`",
      "`4`",
      "`2`" ], a: [3], e: [
      "`>` accepts only direct children of the section, so A and C count. B is inside a `div`, and D is in a section without the class.",
      "With a space instead of `>` the result would be 3." ], doc: "c7", p: 17, run: {"html":"<section class=\"special\">\n  <h1>A</h1>\n  <div><h1>B</h1></div>\n  <h1>C</h1>\n</section>\n<section><h1>D</h1></section>","js":"const c = document.querySelectorAll(\"section.special > h1\");\nconsole.log(c.length);"}, test: "await wait(30);\neq(logs.join(', '), \"2\");" },
  { id: "q-dom-05", ch: "dom", lvl: 3, q: [
      "Four elements have the class `old`. How many still have it after the loop?",
      "    #html",
      "    <p class=\"old\">1</p><p class=\"old\">2</p><p class=\"old\">3</p><p class=\"old\">4</p>",
      "    #js",
      "    const c = document.getElementsByClassName(\"old\");",
      "    for (let i = 0; i < c.length; i++) {",
      "      c[i].className = \"new\";",
      "    }",
      "    console.log(document.querySelectorAll(\".old\").length);" ], o: [
      "`3`",
      "`2`",
      "`1`",
      "`0`" ], a: [1], e: [
      "`getElementsByClassName` gives a **live** collection: an element that loses the class disappears from it at once, and the others move one place to the left.",
      "After the first step the list is 2, 3, 4 and `i` is 1, so element 2 is skipped and 3 is changed. Then the length is 2 and `i` is 2, so the loop stops. Elements 2 and 4 stay `old`.",
      "With `querySelectorAll`, whose list does not change, the result would be 0." ], doc: "c7", p: 20, run: {"html":"<p class=\"old\">1</p><p class=\"old\">2</p><p class=\"old\">3</p><p class=\"old\">4</p>","js":"const c = document.getElementsByClassName(\"old\");\nfor (let i = 0; i < c.length; i++) {\n  c[i].className = \"new\";\n}\nconsole.log(document.querySelectorAll(\".old\").length);"}, test: "await wait(30);\neq(logs.join(', '), \"2\");" },
  { id: "q-dom-06", ch: "dom", lvl: 1, q: [
      "A key press must show a new box, but nothing appears in the page and there is no error. Which lines, added at the end, make it visible?",
      "    const box = document.createElement(\"div\");",
      "    box.textContent = \"Hello\";",
      "    box.style.color = \"red\";" ], o: [
      "`document.body.append(box);`",
      "`document.createTextNode(box);`",
      "`document.body.appendChild(box);`",
      "`box.style.display = \"block\";`",
      "`box.innerHTML = \"Hello\";`" ], a: [0,2], e: [
      "`createElement` only makes the element in memory. It is visible after it is put into the document, for example with `appendChild` or the newer `append`.",
      "A `div` already has `display: block`, and its text is already set, so the other lines change nothing that you can see." ], doc: "c7", p: 31, run: {"js":"const box = document.createElement(\"div\");\nbox.textContent = \"Hello\";\nbox.style.color = \"red\";\ndocument.body.append(box);"}, test: "const d = $(\"body > div\");\nassert(d && d.offsetHeight > 0 && d.textContent === \"Hello\", \"the box is not visible\");" },
  { id: "q-dom-07", ch: "dom", lvl: 2, q: [
      "`x` and `y` are random numbers, for example 120 and 80. Which code places the new image that many pixels from the left and top edges of the page?" ], o: [
      "img.style.position = \"absolute\";\nimg.left = x + \"px\";\nimg.top = y + \"px\";",
      "img.style.position = \"absolute\";\nimg.style.left = x + \"px\";\nimg.style.top = y + \"px\";",
      "img.style.left = x + \"px\";\nimg.style.top = y + \"px\";",
      "img.style.position = \"absolute\";\nimg.style.left = x;\nimg.style.top = y;" ], a: [1], e: [
      "Two things are needed: a `position` other than `static`, and lengths **with a unit**.",
      "`left = 120` without `px` is not a valid length, so the browser ignores it. Without `position`, the values of `left` and `top` are stored but have no effect. `img.left` is only a new property of the object, it has nothing to do with CSS." ], like: "Exam 28 January 2025, 5", doc: "c7", p: 37, run: {"html":"<p>Some text</p>","js":"const x = 120, y = 80;\nconst img = document.createElement(\"img\");\nimg.alt = \"rabbit\";\ndocument.body.appendChild(img);\nimg.style.position = \"absolute\";\nimg.style.left = x + \"px\";\nimg.style.top = y + \"px\";"}, test: "eq([box(img).left, box(img).top], [120, 80]);" },
  { id: "q-dom-08", ch: "dom", lvl: 3, q: [
      "A bubble is 100px wide and has `position: absolute`. Which value of `x`, used for `left`, gives every possible place in which the whole width of the bubble is inside the window, and no other?" ], o: [
      "`Math.random() * window.innerWidth - 100`",
      "`Math.random() * window.innerWidth / 100`",
      "`Math.random() * (window.innerWidth - 100)`",
      "`Math.random() * window.innerWidth`" ], a: [2], e: [
      "`left` is the position of the **left edge**. It may go from 0 to the window's width minus 100, otherwise the right part is cut off.",
      "Without the brackets, 100 is subtracted after the multiplication, so `x` can be negative. With the whole `innerWidth` the bubble can go out on the right. Dividing by 100 keeps all bubbles in a thin strip on the left." ], like: "Exam 27 January 2025, 5", doc: "c6", p: 35, run: {"js":"const place = r => { Math.random = () => r; return Math.random() * (window.innerWidth - 100); };"}, test: "eq([place(0), place(1)], [0, window.innerWidth - 100]);" },
  { id: "q-dom-09", ch: "dom", lvl: 1, q: [
      "What does the user see in the two paragraphs?",
      "    #html",
      "    <p id=\"a\"></p>",
      "    <p id=\"b\"></p>",
      "    #js",
      "    document.getElementById(\"a\").innerHTML = \"<b>Hi</b>\";",
      "    document.getElementById(\"b\").textContent = \"<b>Hi</b>\";" ], o: [
      "a: **Hi** in bold, b: the text `<b>Hi</b>` with the tags",
      "a: **Hi** in bold, b: Hi, not bold",
      "a: **Hi** in bold, b: **Hi** in bold",
      "a: the text `<b>Hi</b>` with the tags, b: **Hi** in bold" ], a: [0], e: [
      "`innerHTML` reads the string as HTML and makes a `<b>` element. `textContent` puts the string in as plain text, so the tags are shown as characters.",
      "`textContent` does not remove the tags when you **write** it. It leaves them out only when you **read** an element that contains other elements." ], doc: "c7", p: 21, run: {"html":"<p id=\"a\"></p>\n<p id=\"b\"></p>","js":"document.getElementById(\"a\").innerHTML = \"<b>Hi</b>\";\ndocument.getElementById(\"b\").textContent = \"<b>Hi</b>\";"}, test: "eq($(\"#a\").children.length, 1);\neq($(\"#b\").children.length, 0);\neq($(\"#b\").innerText, \"<b>Hi</b>\");" },
  { id: "q-dom-10", ch: "dom", lvl: 3, q: [
      "The button works at first. What happens with it after the last line runs?",
      "    #html",
      "    <div id=\"box\"><button id=\"b\">Ask</button></div>",
      "    #js",
      "    const box = document.getElementById(\"box\");",
      "    document.getElementById(\"b\").onclick = () => console.log(\"clicked\");",
      "    box.innerHTML += \"<p>Answer: yes</p>\";" ], o: [
      "It is still visible, and a click prints `clicked` twice",
      "It is still visible, but a click prints nothing",
      "It disappears, and only the paragraph is left",
      "It is still visible, and a click prints `clicked`" ], a: [1], e: [
      "`box.innerHTML += ...` means: read all the HTML as text, add to it, and build **everything** in the box again. The new button looks the same, but it is another element, without the handler.",
      "To add something and keep the old elements, use `createElement` and `appendChild`." ], like: "Model exam 2023, 7", doc: "c7", p: 21, run: {"html":"<div id=\"box\"><button id=\"b\">Ask</button></div>","js":"const box = document.getElementById(\"box\");\ndocument.getElementById(\"b\").onclick = () => console.log(\"clicked\");\nbox.innerHTML += \"<p>Answer: yes</p>\";"}, test: "assert($(\"#b\"), \"the button is gone\");\nclick(\"#b\");\neq(logs, []);" },
  { id: "q-dom-11", ch: "dom", lvl: 2, q: [
      "What is printed?",
      "    #html",
      "    <ul id=\"list\"><li>A</li><li>B</li><li>C</li></ul>",
      "    #js",
      "    const list = document.getElementById(\"list\");",
      "    list.appendChild(list.firstElementChild);",
      "    console.log(list.textContent);" ], o: [
      "`ABC`",
      "`BCA`",
      "`AABC`",
      "`ABCA`" ], a: [1], e: [
      "A node can be in only one place. When the node given to `appendChild` is already in the page, it is **moved**, not copied, so A goes to the end.",
      "To get `ABCA` you would need a copy: `appendChild(list.firstElementChild.cloneNode(true))`." ], doc: "c7", p: 31, run: {"html":"<ul id=\"list\"><li>A</li><li>B</li><li>C</li></ul>","js":"const list = document.getElementById(\"list\");\nlist.appendChild(list.firstElementChild);\nconsole.log(list.textContent);"}, test: "await wait(30);\neq(logs.join(', '), \"BCA\");" },
  { id: "q-dom-12", ch: "dom", lvl: 2, q: [
      "What is printed?",
      "    #html",
      "    <ul id=\"list\"></ul>",
      "    #js",
      "    const list = document.getElementById(\"list\");",
      "    const li = document.createElement(\"li\");",
      "    for (let i = 1; i <= 3; i++) {",
      "      li.textContent = i;",
      "      list.appendChild(li);",
      "    }",
      "    console.log(list.children.length + \": \" + list.textContent);" ], o: [
      "`1: 3`",
      "`3: 123`",
      "`1: 1`",
      "`3: 333`" ], a: [0], e: [
      "`createElement` runs only once, before the loop, so there is only one `<li>`. Each step changes its text and puts the same element in the list again.",
      "Move `createElement` inside the loop to get three items." ], doc: "c7", p: 31, run: {"html":"<ul id=\"list\"></ul>","js":"const list = document.getElementById(\"list\");\nconst li = document.createElement(\"li\");\nfor (let i = 1; i <= 3; i++) {\n  li.textContent = i;\n  list.appendChild(li);\n}\nconsole.log(list.children.length + \": \" + list.textContent);"}, test: "await wait(30);\neq(logs.join(', '), \"1: 3\");" },
  { id: "q-dom-13", ch: "dom", lvl: 2, q: [
      "What is printed?",
      "    #html",
      "    <ul id=\"list\">",
      "      <li>A</li>",
      "      <li>B</li>",
      "    </ul>",
      "    #js",
      "    const list = document.getElementById(\"list\");",
      "    console.log(list.children.length);",
      "    console.log(list.childNodes.length);" ], o: [
      "`2, 4`",
      "`2, 2`",
      "`5, 2`",
      "`2, 5`" ], a: [3], e: [
      "`children` holds only elements: 2. `childNodes` holds the text nodes too, and the spaces and new lines around the tags are text nodes: before A, between A and B, and after B.",
      "So there are 2 elements + 3 texts = 5 nodes." ], doc: "c7", p: 27, run: {"html":"<ul id=\"list\">\n  <li>A</li>\n  <li>B</li>\n</ul>","js":"const list = document.getElementById(\"list\");\nconsole.log(list.children.length);\nconsole.log(list.childNodes.length);"}, test: "await wait(30);\neq(logs.join(', '), \"2, 5\");" },
  { id: "q-dom-14", ch: "dom", lvl: 3, q: [
      "Which expressions give the element `<li>B</li>`?",
      "    #html",
      "    <ul id=\"list\">",
      "      <li>A</li>",
      "      <li>B</li>",
      "    </ul>",
      "    #js",
      "    const list = document.getElementById(\"list\");" ], o: [
      "`list.children[1]`",
      "`list.firstElementChild.nextElementSibling`",
      "`list.firstElementChild.nextSibling`",
      "`list.childNodes[1]`",
      "`list.firstChild.nextSibling`" ], a: [0,1], e: [
      "The names with `Element`, and `children`, skip the text nodes. The others count them, and here there is white space around every `<li>`.",
      "`list.firstChild` is the text before A, so its `nextSibling` is A, and so is `childNodes[1]`. `list.firstElementChild.nextSibling` is the white space between A and B." ], doc: "c7", p: 27, run: {"html":"<ul id=\"list\">\n  <li>A</li>\n  <li>B</li>\n</ul>","js":"const list = document.getElementById(\"list\");\nconst r = list.children[1];"}, test: "eq(r.textContent, \"B\");" },
  { id: "q-dom-15", ch: "dom", lvl: 2, q: [
      "A click on the picture must make it disappear from the document. Which lines can replace the comment?",
      "    img.onclick = function () {",
      "      // ???",
      "    };" ], o: [
      "`document.remove(this);`",
      "`this.parentNode.removeChild(this);`",
      "`this.remove();`",
      "`this.removeChild();`" ], a: [1,2], e: [
      "In a handler written with `function`, `this` is the element that has the handler. An element can remove itself, or its parent can remove it as a child.",
      "`removeChild` is called on the **parent** and needs the child as argument. `document.remove` does not exist, so it throws a TypeError." ], like: "Exam 7 June 2024, 6", doc: "c7", p: 31, run: {"html":"<img id=\"img\" alt=\"badger\">","js":"const img = document.getElementById(\"img\");\nimg.onclick = function () {\n  this.parentNode.removeChild(this);\n};"}, test: "click(\"#img\");\neq($(\"#img\"), null);" },
  { id: "q-dom-16", ch: "dom", lvl: 1, q: [
      "What is printed?",
      "    #html",
      "    <p id=\"p\" class=\"big note\">text</p>",
      "    #js",
      "    const p = document.getElementById(\"p\");",
      "    p.className = \"red\";",
      "    p.classList.add(\"bold\");",
      "    console.log(p.className);" ], o: [
      "`red bold`",
      "`bold`",
      "`red`",
      "`big note red bold`" ], a: [0], e: [
      "`className` is the whole `class` attribute, so setting it throws the old classes away. `classList.add` adds one class and keeps the others.",
      "To add `red` without losing `big note`, use `p.classList.add(\"red\")`." ], doc: "c7", p: 39, run: {"html":"<p id=\"p\" class=\"big note\">text</p>","js":"const p = document.getElementById(\"p\");\np.className = \"red\";\np.classList.add(\"bold\");\nconsole.log(p.className);"}, test: "await wait(30);\neq(logs.join(', '), \"red bold\");" },
  { id: "q-dom-17", ch: "dom", lvl: 2, q: [
      "The style sheet has the rule `.red { color: red; }`. `p` is a paragraph without a class. Which lines make its text red?" ], o: [
      "`p.classList.add(\"red\");`",
      "`p.style = \"red\";`",
      "`p.classList.add(\".red\");`",
      "`p.class = \"red\";`",
      "`p.className = \"red\";`" ], a: [0,4], e: [
      "The dot belongs to the CSS selector, it is not part of the class name. With `\".red\"` the class is really called `.red`, and the rule does not match it.",
      "The property for the class attribute is `className`, not `class`. `p.style = \"red\"` puts `red` in the `style` attribute, and that is not a CSS declaration." ], doc: "c7", p: 41, run: {"html":"<p id=\"p\">text</p>","css":".red { color: red; }","js":"const p = document.getElementById(\"p\");\np.classList.add(\"red\");"}, test: "eq(css(\"#p\", \"color\"), rgb(\"red\"));" },
  { id: "q-dom-18", ch: "dom", lvl: 1, q: [
      "Which lines give the element `el` a red background?" ], o: [
      "`el.style.backgroundColor = \"red\";`",
      "`el.style = { backgroundColor: \"red\" };`",
      "`el.style.background-color = \"red\";`",
      "`el.setAttribute(\"style\", \"background-color: red\");`",
      "`el.backgroundColor = \"red\";`" ], a: [0,3], e: [
      "CSS names with a dash are written in camelCase in JavaScript: `background-color` becomes `backgroundColor`. Inside the text of the `style` attribute the normal CSS name is used.",
      "`el.style.background-color` is read as a subtraction, so it is a syntax error. Without `.style` you only add an unused property to the object. `style` does not accept an object." ], doc: "c7", p: 10, run: {"html":"<div id=\"el\">text</div>","js":"const el = document.getElementById(\"el\");\nel.style.backgroundColor = \"red\";"}, test: "eq(css(\"#el\", \"background-color\"), rgb(\"red\"));" },
  { id: "q-dom-19", ch: "dom", lvl: 2, q: [
      "What is printed?",
      "    #html",
      "    <div id=\"box\">text</div>",
      "    #css",
      "    #box { width: 200px; }",
      "    #js",
      "    const box = document.getElementById(\"box\");",
      "    console.log(\"[\" + box.style.width + \"]\");",
      "    console.log(\"[\" + getComputedStyle(box).width + \"]\");" ], o: [
      "`[undefined], [200px]`",
      "`[], [200px]`",
      "`[200px], [200px]`",
      "`[200], [200px]`" ], a: [1], e: [
      "`box.style` contains only what is written in the element's own `style` attribute (or set from JavaScript). A value from the style sheet is not there, so you get an empty string.",
      "`getComputedStyle` gives the final value, from wherever it comes. It is read-only." ], doc: "c8", p: 36, run: {"html":"<div id=\"box\">text</div>","css":"#box { width: 200px; }","js":"const box = document.getElementById(\"box\");\nconsole.log(\"[\" + box.style.width + \"]\");\nconsole.log(\"[\" + getComputedStyle(box).width + \"]\");"}, test: "await wait(30);\neq(logs.join(', '), \"[], [200px]\");" },
  { id: "q-dom-20", ch: "dom", lvl: 3, q: [
      "Every 100 ms the rabbit must move 10px to the right. It has `position: absolute` and `style.left` is `\"20px\"`. Which line, run at every step, works?" ], o: [
      "`r.style.left = r.style.left + 10 + \"px\";`",
      "`r.style.left = Number(r.style.left) + 10 + \"px\";`",
      "`r.style.left += 10;`",
      "`r.style.left = parseInt(r.style.left) + 10 + \"px\";`" ], a: [3], e: [
      "`r.style.left` is the **text** `\"20px\"`. `parseInt` takes the 20 out of it, then you add 10 and put the unit back.",
      "Without `parseInt`, the text grows to `\"20px10px\"`, and `+= 10` makes `\"20px10\"`: neither is a valid length, so the browser ignores it and the rabbit stays. `Number(\"20px\")` is `NaN`, so that line gives `\"NaNpx\"`." ], like: "Exam 28 January 2025, 7", doc: "c7", p: 37, run: {"html":"<div id=\"r\" style=\"position: absolute; left: 20px\">R</div>","js":"const r = document.getElementById(\"r\");\nfunction step() {\n  r.style.left = parseInt(r.style.left) + 10 + \"px\";\n}"}, test: "step(); step(); step();\neq(css(\"#r\", \"left\"), \"50px\");" },
  { id: "q-dom-21", ch: "dom", lvl: 2, q: [
      "`img` is an `<img>` element of the page. Which lines replace the picture with `rabbit-02.png`?" ], o: [
      "`img.innerHTML = \"rabbit-02.png\";`",
      "`img.setAttribute(\"src\", \"rabbit-02.png\");`",
      "`img.src = \"rabbit-02.png\";`",
      "`img.getAttribute(\"src\") = \"rabbit-02.png\";`",
      "`img.style.src = \"rabbit-02.png\";`" ], a: [1,2], e: [
      "The attribute `src` is also a property of the object, so `img.src = ...` and `setAttribute(\"src\", ...)` do the same thing.",
      "`src` is not a CSS property, so it is not in `style`. An `<img>` shows no inner content. `getAttribute` only reads the value, and you cannot assign to the result of a call." ], like: "Exam 28 January 2025, 6", doc: "c7", p: 34, run: {"html":"<img id=\"img\" src=\"rabbit-01.png\" alt=\"rabbit\">","js":"const img = document.getElementById(\"img\");\nimg.setAttribute(\"src\", \"rabbit-02.png\");"}, test: "eq(img.getAttribute(\"src\"), \"rabbit-02.png\");" },
  { id: "q-dom-22", ch: "dom", lvl: 1, q: [
      "What happens when this page loads?",
      "    #html",
      "    <html>",
      "    <head>",
      "      <script>",
      "        document.getElementById(\"t\").style.color = \"red\";",
      "      <\/script>",
      "    </head>",
      "    <body>",
      "      <h1 id=\"t\">Title</h1>",
      "    </body>",
      "    </html>" ], o: [
      "There is a TypeError and the title stays black",
      "There is no error, but the title stays black",
      "The title is black for a moment, then it becomes red",
      "The title becomes red" ], a: [0], e: [
      "The script in `<head>` runs before the browser has read `<body>`. The `<h1>` does not exist yet, `getElementById` returns `null`, and `null.style` throws a TypeError.",
      "The script does not run again later, so the title never becomes red." ], doc: "c7", p: 12, run: {"html":"<html>\n<head>\n  <script>\n    document.getElementById(\"t\").style.color = \"red\";\n  <\/script>\n</head>\n<body>\n  <h1 id=\"t\">Title</h1>\n</body>\n</html>"}, test: "assert(errors[0].startsWith(\"TypeError\"), \"expected a TypeError\");\neq(css(\"#t\", \"color\"), rgb(\"black\"));" },
  { id: "q-dom-23", ch: "dom", lvl: 2, q: [
      "A script in `<head>` uses `document.getElementById(\"t\")` and gets `null`, although the element is in the page. Which changes solve the problem?" ], o: [
      "Move the `<script>` to the end of `<body>`",
      "Add `type=\"text/javascript\"` to the `<script>`",
      "Write `var` instead of `const` for the variable",
      "Put the code in `window.onload = function () { ... };`",
      "Use `document.querySelector(\"#t\")` instead" ], a: [0,3], e: [
      "The script runs too early. It must run after the element exists: either because it is written after it, or because it waits for the `load` event. For an external file, `defer` works too.",
      "`querySelector` has the same problem and also returns `null`. The `type` and the kind of variable do not change **when** the script runs." ], doc: "c7", p: 13, run: {"html":"<html>\n<head>\n  <script>\n    window.onload = function () {\n      document.getElementById(\"t\").style.color = \"red\";\n    };\n  <\/script>\n</head>\n<body>\n  <h1 id=\"t\">Title</h1>\n</body>\n</html>"}, test: "eq(css(\"#t\", \"color\"), rgb(\"red\"));\neq(errors.length, 0);" },
  { id: "q-dom-24", ch: "dom", lvl: 3, q: [
      "The script is in `<head>`. The student wants `main` to run after the page is loaded. What does the marked line do?",
      "    function main() {",
      "      document.getElementById(\"t\").textContent = \"Ready\";",
      "    }",
      "    window.onload = main();   // this line" ], o: [
      "It calls `main` at once, before the body exists, so there is an error",
      "It calls `main` after the page is loaded, as the student wants",
      "It never calls `main`, because `onload` accepts only functions without a name",
      "It calls `main` twice: once at once and once after the page is loaded" ], a: [0], e: [
      "The brackets **call** the function now. The element does not exist yet, so `getElementById` gives `null` and setting `textContent` throws a TypeError. Nothing is stored in `onload`.",
      "Right: `window.onload = main;`, which hands over the function itself." ], doc: "c7", p: 13, run: {"html":"<html>\n<head>\n  <script>\n    function main() {\n      document.getElementById(\"t\").textContent = \"Ready\";\n    }\n    window.onload = main();   // this line\n  <\/script>\n</head>\n<body>\n  <h1 id=\"t\">Title</h1>\n</body>\n</html>"}, test: "assert(errors[0].startsWith(\"TypeError\"), \"expected a TypeError\");\neq(errors.length, 1);\neq(text(\"#t\"), \"Title\");" },
  { id: "q-dom-25", ch: "dom", lvl: 1, q: [
      "What is printed?",
      "    #html",
      "    <ul id=\"list\"><li>A</li><li>B</li></ul>",
      "    #js",
      "    const list = document.getElementById(\"list\");",
      "    const li = document.createElement(\"li\");",
      "    li.textContent = \"N\";",
      "    list.insertBefore(li, list.lastElementChild);",
      "    console.log(list.textContent);" ], o: [
      "`ABN`",
      "`ANB`",
      "`AN`",
      "`NAB`" ], a: [1], e: [
      "`insertBefore(newNode, oldNode)` puts the new node in front of the old one. The old one here is the last element, B.",
      "Nothing is replaced: that would be `replaceChild`." ], doc: "c7", p: 31, run: {"html":"<ul id=\"list\"><li>A</li><li>B</li></ul>","js":"const list = document.getElementById(\"list\");\nconst li = document.createElement(\"li\");\nli.textContent = \"N\";\nlist.insertBefore(li, list.lastElementChild);\nconsole.log(list.textContent);"}, test: "await wait(30);\neq(logs.join(', '), \"ANB\");" },
  { id: "q-dom-26", ch: "dom", lvl: 3, q: [
      "What is printed?",
      "    #html",
      "    <div class=\"box\" id=\"a\">",
      "      <div class=\"box\" id=\"b\">",
      "        <p class=\"box\" id=\"c\">text</p>",
      "      </div>",
      "    </div>",
      "    #js",
      "    function find(e, name) {",
      "      let p = e.parentElement;",
      "      while (p) {",
      "        if (p.classList.contains(name)) return p.id;",
      "        p = p.parentElement;",
      "      }",
      "      return null;",
      "    }",
      "    console.log(find(document.getElementById(\"c\"), \"box\"));" ], o: [
      "`a`",
      "`b`",
      "`null`",
      "`c`" ], a: [1], e: [
      "The search starts from the **parent** of the paragraph, so `c` itself is not checked although it has the class. The first parent with the class is `b`, and `return` ends the function there.",
      "The built-in `e.closest(\".box\")` is a little different: it checks the element itself first, so it would give `c`." ], doc: "c7", p: 29, run: {"html":"<div class=\"box\" id=\"a\">\n  <div class=\"box\" id=\"b\">\n    <p class=\"box\" id=\"c\">text</p>\n  </div>\n</div>","js":"function find(e, name) {\n  let p = e.parentElement;\n  while (p) {\n    if (p.classList.contains(name)) return p.id;\n    p = p.parentElement;\n  }\n  return null;\n}\nconsole.log(find(document.getElementById(\"c\"), \"box\"));"}, test: "await wait(30);\neq(logs.join(', '), \"b\");" },
  { id: "q-dom-27", ch: "dom", lvl: 1, q: [
      "Every cell of a table has two classes, for its row and its column: the first cell has `class=\"r0 c0\"`. The table has 3 rows and 3 columns. Which expressions get the cell in row 1 and column 2 (`class=\"r1 c2\"`)?" ], o: [
      "`document.querySelectorAll(\".r1\")[2]`",
      "`document.querySelector(\"r1 c2\")`",
      "`document.querySelector(\".r1.c2\")`",
      "`document.querySelector(\".r1 .c2\")`",
      "`document.querySelector(\".r1, .c2\")`" ], a: [0,2], e: [
      "Both classes are on the **same** element, so the two selectors are written together, without a space. The other right one takes all the cells of row 1, in order, and picks the one with index 2.",
      "With a space it means \"an element `.c2` inside an element `.r1`\", and there is none. The comma means \"one or the other\", which finds the first `.c2` or `.r1` in the page. Without dots they are tag names." ], like: "Lab 7, exercise 1", doc: "c7", p: 41, run: {"html":"<table id=\"t\"></table>","js":"const t = document.getElementById(\"t\");\nfor (let i = 0; i < 3; i++) {\n  const tr = document.createElement(\"tr\");\n  for (let j = 0; j < 3; j++) {\n    const td = document.createElement(\"td\");\n    td.className = \"r\" + i + \" c\" + j;\n    td.textContent = i + \",\" + j;\n    tr.appendChild(td);\n  }\n  t.appendChild(tr);\n}\nconst cell = document.querySelectorAll(\".r1\")[2];"}, test: "eq(cell && cell.textContent, \"1,2\");" },
  { id: "q-dom-28", ch: "dom", lvl: 3, q: [
      "Which pieces of code remove **all** items from the list `ul` and keep the empty list in the page?" ], o: [
      "`ul.remove();`",
      "for (let i = 0; i < ul.children.length; i++) {\n  ul.children[i].remove();\n}",
      "`ul.innerHTML = \"\";`",
      "while (ul.firstElementChild) {\n  ul.firstElementChild.remove();\n}" ], a: [2,3], e: [
      "Setting `innerHTML` to an empty string removes everything inside. The `while` loop removes the first item until there is none.",
      "`ul.children` is live. In the `for` loop, after item 0 is removed the next one takes index 0 while `i` is already 1, so every second item stays. `ul.remove()` removes the list itself." ], doc: "c7", p: 16, run: {"html":"<ul id=\"ul\"><li>1</li><li>2</li><li>3</li><li>4</li></ul>","js":"const ul = document.getElementById(\"ul\");\nul.innerHTML = \"\";"}, test: "assert($(\"#ul\"), \"the list is gone\");\neq($$(\"#ul li\").length, 0);" },
  { id: "q-dom-29", ch: "dom", lvl: 2, q: [
      "What is printed?",
      "    #html",
      "    <p id=\"p\">It was <i>the best</i> of times</p>",
      "    #js",
      "    const p = document.getElementById(\"p\");",
      "    p.textContent = p.textContent;",
      "    console.log(p.innerHTML);" ], o: [
      "`It was <i>the best</i> of times`",
      "`the best`",
      "`It was  of times`",
      "`It was the best of times`" ], a: [3], e: [
      "Reading `textContent` gives all the text inside, also from the `<i>`, but without tags. Writing it back replaces the whole content with one plain text, so the `<i>` element is lost.",
      "With `innerHTML` on both sides the paragraph would look the same as before." ], doc: "c7", p: 22, run: {"html":"<p id=\"p\">It was <i>the best</i> of times</p>","js":"const p = document.getElementById(\"p\");\np.textContent = p.textContent;\nconsole.log(p.innerHTML);"}, test: "await wait(30);\neq(logs.join(', '), \"It was the best of times\");" },
  { id: "q-ev-01", ch: "ev", lvl: 1, q: [
      "What happens?",
      "    #html",
      "    <button id=\"b\">Press</button>",
      "    #js",
      "    function hello() { console.log(\"hello\"); }",
      "    document.getElementById(\"b\").onclick = hello();" ], o: [
      "Nothing is printed, because of a TypeError on the last line",
      "`hello` is printed once when the page loads, and clicks do nothing",
      "`hello` is printed when the page loads and again at every click",
      "`hello` is printed at every click, and not before the first one" ], a: [1], e: [
      "`hello()` with brackets calls the function immediately. `onclick` gets its result, which is `undefined`, so there is no handler.",
      "Right: `onclick = hello;`, without brackets." ], doc: "c8", p: 5, run: {"html":"<button id=\"b\">Press</button>","js":"function hello() { console.log(\"hello\"); }\ndocument.getElementById(\"b\").onclick = hello();"}, test: "eq(logs, [\"hello\"]);\nclick(\"#b\"); click(\"#b\");\neq(logs.length, 1);\neq(errors.length, 0);" },
  { id: "q-ev-02", ch: "ev", lvl: 1, q: [
      "Which lines make `f` run when the button `b` is clicked?" ], o: [
      "`b.addEventListener(\"onclick\", f);`",
      "`b.addEventListener(\"click\", f);`",
      "`b.click = f;`",
      "`b.onClick = f;`",
      "`b.onclick = f;`" ], a: [1,4], e: [
      "The event is called `click`. The property that holds its handler is `onclick`, all in small letters.",
      "An event named `\"onclick\"` never happens. `b.onClick` is only a new property that nobody reads. `b.click` is the method that simulates a click, and that line replaces it." ], doc: "c8", p: 16, run: {"html":"<button id=\"b\">Press</button>","js":"const b = document.getElementById(\"b\");\nfunction f() { console.log(\"run\"); }\nb.addEventListener(\"click\", f);"}, test: "click(\"#b\");\neq(logs, [\"run\"]);" },
  { id: "q-ev-03", ch: "ev", lvl: 2, q: [
      "The button is clicked once. What is printed?",
      "    b.onclick = () => console.log(\"A\");",
      "    b.onclick = () => console.log(\"B\");",
      "    b.addEventListener(\"click\", () => console.log(\"C\"));",
      "    b.addEventListener(\"click\", () => console.log(\"D\"));" ], o: [
      "`B, D`",
      "`A, B, C, D`",
      "`B, C, D`",
      "`D`" ], a: [2], e: [
      "`onclick` is one property, so the second value replaces the first: A is lost.",
      "`addEventListener` adds handlers without removing others, and they run in the order in which they were added." ], doc: "c8", p: 19, run: {"html":"<button id=\"b\">Press</button>","js":"const b = document.getElementById(\"b\");\nb.onclick = () => console.log(\"A\");\nb.onclick = () => console.log(\"B\");\nb.addEventListener(\"click\", () => console.log(\"C\"));\nb.addEventListener(\"click\", () => console.log(\"D\"));"}, test: "click(\"#b\");\nawait wait(30);\neq(logs.join(', '), \"B, C, D\");" },
  { id: "q-ev-04", ch: "ev", lvl: 1, q: [
      "The user clicks the button. What is printed?",
      "    #html",
      "    <div id=\"box\"><button id=\"b\">Press</button></div>",
      "    #js",
      "    document.body.addEventListener(\"click\", () => console.log(\"body\"));",
      "    document.getElementById(\"box\").addEventListener(\"click\", () => console.log(\"box\"));",
      "    document.getElementById(\"b\").addEventListener(\"click\", () => console.log(\"button\"));" ], o: [
      "`button`",
      "`button, box, body`",
      "`box, body, button`",
      "`body, box, button`" ], a: [1], e: [
      "By default an event **bubbles**: first the handlers of the clicked element run, then those of its parent, and so on up to the document.",
      "The order in which the lines were written does not matter here, because the handlers are on different elements." ], doc: "c8", p: 21, run: {"html":"<div id=\"box\"><button id=\"b\">Press</button></div>","js":"document.body.addEventListener(\"click\", () => console.log(\"body\"));\ndocument.getElementById(\"box\").addEventListener(\"click\", () => console.log(\"box\"));\ndocument.getElementById(\"b\").addEventListener(\"click\", () => console.log(\"button\"));"}, test: "click(\"#b\");\nawait wait(30);\neq(logs.join(', '), \"button, box, body\");" },
  { id: "q-ev-05", ch: "ev", lvl: 2, q: [
      "A click on the page background sets the counter to 0. A click on the button must only add 1. Which line replaces the comment?",
      "    document.body.addEventListener(\"click\", () => { b.textContent = 0; });",
      "    b.addEventListener(\"click\", function (event) {",
      "      b.textContent = Number(b.textContent) + 1;",
      "      // ???",
      "    });" ], o: [
      "`event.stopPropagation();`",
      "`event.preventDefault();`",
      "`return false;`",
      "`document.body.onclick = null;`" ], a: [0], e: [
      "The click on the button bubbles to the body, whose handler writes 0. `stopPropagation` keeps the event from going further up.",
      "`preventDefault` cancels only the browser's own action. `return false` has no effect in a handler added with `addEventListener`. The body's handler was not set with `onclick`, so `null` there removes nothing." ], like: "Exam Series 14, variant B, 2", doc: "c8", p: 24, run: {"html":"<button id=\"b\">0</button>","js":"const b = document.getElementById(\"b\");\ndocument.body.addEventListener(\"click\", () => { b.textContent = 0; });\nb.addEventListener(\"click\", function (event) {\n  b.textContent = Number(b.textContent) + 1;\n  event.stopPropagation();\n});"}, test: "click(\"#b\"); click(\"#b\");\neq(text(\"#b\"), \"2\");\nclick(document.body);\neq(text(\"#b\"), \"0\");" },
  { id: "q-ev-06", ch: "ev", lvl: 3, q: [
      "The user clicks the button. What is printed?",
      "    #html",
      "    <div id=\"box\"><button id=\"b\">Press</button></div>",
      "    #js",
      "    const log = t => () => console.log(t);",
      "    document.getElementById(\"b\").addEventListener(\"click\", log(\"button\"));",
      "    document.getElementById(\"box\").addEventListener(\"click\", log(\"box\"));",
      "    document.body.addEventListener(\"click\", log(\"body\"), true);" ], o: [
      "`button, box, body`",
      "`button, body, box`",
      "`body, box, button`",
      "`body, button, box`" ], a: [3], e: [
      "The event first travels **down** from the document to the button (capturing), then back **up** (bubbling). The third argument `true` puts the body's handler in the first part.",
      "The other two use the default, bubbling, so they run on the way up: the button, then the box. `body, box, button` would need `true` for `box` as well." ], doc: "c8", p: 20, run: {"html":"<div id=\"box\"><button id=\"b\">Press</button></div>","js":"const log = t => () => console.log(t);\ndocument.getElementById(\"b\").addEventListener(\"click\", log(\"button\"));\ndocument.getElementById(\"box\").addEventListener(\"click\", log(\"box\"));\ndocument.body.addEventListener(\"click\", log(\"body\"), true);"}, test: "click(\"#b\");\nawait wait(30);\neq(logs.join(', '), \"body, button, box\");" },
  { id: "q-ev-07", ch: "ev", lvl: 2, q: [
      "The user clicks on the text `two`. What is printed?",
      "    #html",
      "    <ul id=\"list\"><li>one</li><li id=\"x\">two</li></ul>",
      "    #js",
      "    document.getElementById(\"list\").addEventListener(\"click\", function (event) {",
      "      console.log(event.target.nodeName);",
      "      console.log(event.currentTarget.nodeName);",
      "    });" ], o: [
      "`UL, LI`",
      "`LI, UL`",
      "`LI, LI`",
      "`UL, UL`" ], a: [1], e: [
      "`target` is the element where the event started, the innermost one that was clicked. `currentTarget` is the element whose handler is running now, the list." ], doc: "c8", p: 8, run: {"html":"<ul id=\"list\"><li>one</li><li id=\"x\">two</li></ul>","js":"document.getElementById(\"list\").addEventListener(\"click\", function (event) {\n  console.log(event.target.nodeName);\n  console.log(event.currentTarget.nodeName);\n});"}, test: "click(\"#x\");\nawait wait(30);\neq(logs.join(', '), \"LI, UL\");" },
  { id: "q-ev-08", ch: "ev", lvl: 3, q: [
      "The user clicks the button. What is printed?",
      "    #html",
      "    <div id=\"box\"><button id=\"b\">Press</button></div>",
      "    #js",
      "    const b = document.getElementById(\"b\");",
      "    document.getElementById(\"box\").onclick = () => console.log(\"box\");",
      "    b.addEventListener(\"click\", e => { e.stopPropagation(); console.log(\"A\"); });",
      "    b.addEventListener(\"click\", () => console.log(\"B\"));" ], o: [
      "`A, B`",
      "`A, box`",
      "`A`",
      "`A, B, box`" ], a: [0], e: [
      "`stopPropagation` stops the way to **other** elements, so `box` is not printed. The other handlers of the same button still run, so B is printed.",
      "To stop those too there is `stopImmediatePropagation`, and then only A would be printed." ], doc: "c8", p: 26, run: {"html":"<div id=\"box\"><button id=\"b\">Press</button></div>","js":"const b = document.getElementById(\"b\");\ndocument.getElementById(\"box\").onclick = () => console.log(\"box\");\nb.addEventListener(\"click\", e => { e.stopPropagation(); console.log(\"A\"); });\nb.addEventListener(\"click\", () => console.log(\"B\"));"}, test: "click(\"#b\");\nawait wait(30);\neq(logs.join(', '), \"A, B\");" },
  { id: "q-ev-09", ch: "ev", lvl: 2, q: [
      "The user clicks the link. What happens?",
      "    #html",
      "    <p id=\"p\"><a id=\"a\" href=\"https://example.com\">site</a></p>",
      "    #js",
      "    document.getElementById(\"p\").onclick = () => console.log(\"paragraph\");",
      "    document.getElementById(\"a\").onclick = e => {",
      "      e.preventDefault();",
      "      console.log(\"link\");",
      "    };" ], o: [
      "`link` and then `paragraph` are printed, and the page stays open",
      "`paragraph` and then `link` are printed, and the page stays open",
      "`link` is printed, and the browser opens the site",
      "Only `link` is printed, and the page stays open" ], a: [0], e: [
      "`preventDefault` cancels the browser's own action, here following the link. It does not stop the event, so the click still bubbles to the paragraph.",
      "The two methods are independent: `stopPropagation` would stop the bubbling, but the link would open." ], doc: "c8", p: 28, run: {"html":"<p id=\"p\"><a id=\"a\" href=\"https://example.com\">site</a></p>","js":"document.getElementById(\"p\").onclick = () => console.log(\"paragraph\");\ndocument.getElementById(\"a\").onclick = e => {\n  e.preventDefault();\n  console.log(\"link\");\n};"}, test: "click(\"#a\");\neq(logs, [\"link\", \"paragraph\"]);" },
  { id: "q-ev-10", ch: "ev", lvl: 1, q: [
      "Something must happen when the user presses the key `r`. Which condition is right?",
      "    document.addEventListener(\"keydown\", function (event) {",
      "      if ( ??? ) console.log(\"rabbit\");",
      "    });" ], o: [
      "`event.keyCode === \"r\"`",
      "`event.key === \"r\"`",
      "`event.target === \"r\"`",
      "`event === \"r\"`" ], a: [1], e: [
      "`event.key` is the character or the name of the key as text: `\"r\"`, `\"Enter\"`, `\"ArrowLeft\"`.",
      "`keyCode` is an old property and holds a **number**. `target` is the element that received the key, and `event` is the whole event object." ], like: "Exam 28 January 2025, 5", doc: "c8", p: 14, run: {"js":"document.addEventListener(\"keydown\", function (event) {\n  if (event.key === \"r\") console.log(\"rabbit\");\n});"}, test: "key(\"r\"); key(\"p\");\neq(logs, [\"rabbit\"]);" },
  { id: "q-ev-11", ch: "ev", lvl: 2, q: [
      "The body contains only an empty `<div id=\"game\">`. The user presses `b` and nothing happens. Why?",
      "    const game = document.getElementById(\"game\");",
      "    game.addEventListener(\"keydown\", event => {",
      "      if (event.key === \"b\") console.log(\"badger\");",
      "    });" ], o: [
      "The key event is sent only while the mouse is over the `div`",
      "`event.key` is a number, so it is never equal to the text `\"b\"`",
      "The key event goes to the focused element or to the body, not to the `div`",
      "The event must be called `onkeydown` when `addEventListener` is used" ], a: [2], e: [
      "A keyboard event starts at the element that has the focus. If there is none, it starts at `<body>`, and then it goes up, never down to the `div`. A normal `div` cannot get the focus.",
      "The usual solution is to listen on the whole page: `document.addEventListener(\"keydown\", ...)`. The position of the mouse has no influence." ], like: "Model exam 2023, 3", doc: "c8", p: 14, run: {"html":"<div id=\"game\"></div>","js":"const game = document.getElementById(\"game\");\ngame.addEventListener(\"keydown\", event => {\n  if (event.key === \"b\") console.log(\"badger\");\n});"}, test: "key(\"b\");\neq(logs, []);\ndocument.addEventListener(\"keydown\", e => console.log(e.key));\nkey(\"b\");\neq(logs, [\"b\"]);" },
  { id: "q-ev-12", ch: "ev", lvl: 2, q: [
      "The user holds the key `s` down and many bubbles appear. The student wants one bubble for each press, however long it lasts. Which change works?",
      "    document.addEventListener(\"keydown\", event => {",
      "      if (event.key === \"s\") addBubble();",
      "    });" ], o: [
      "Use the event `keyup` instead of `keydown`",
      "Call `event.preventDefault()` before `addBubble()`",
      "Call `event.stopPropagation()` before `addBubble()`",
      "Use `document.onkeydown` instead of `addEventListener`" ], a: [0], e: [
      "While a key is held down, `keydown` is sent again and again. `keyup` comes only once, when the key is released.",
      "The way in which you register the handler does not matter. `preventDefault` and `stopPropagation` act on one event at a time and do not stop the next ones. Another solution is `if (event.repeat) return;`." ], doc: "c8", p: 14, run: {"js":"let n = 0;\nfunction addBubble() { n++; console.log(\"bubble \" + n); }\ndocument.addEventListener(\"keyup\", event => {\n  if (event.key === \"s\") addBubble();\n});"}, test: "key(\"s\"); key(\"s\"); key(\"s\"); key(\"s\", \"keyup\");   // held down, then released\neq(n, 1);" },
  { id: "q-ev-13", ch: "ev", lvl: 3, q: [
      "The user presses `p`, then `p` again, then `s`. What happens to the rabbits?",
      "    let timer;",
      "    document.addEventListener(\"keydown\", event => {",
      "      if (event.key === \"p\") timer = setInterval(move, 100);",
      "      if (event.key === \"s\") clearInterval(timer);",
      "    });" ], o: [
      "They stop, because `clearInterval` stops all the intervals of the page",
      "They stop, because the second `setInterval` replaces the first one",
      "They keep moving, because only the second interval was stopped",
      "They keep moving, because `clearInterval` needs the function `move`" ], a: [2], e: [
      "Each `setInterval` starts a new, separate interval, so after two presses of `p` there are two. `timer` remembers only the last id.",
      "`s` stops that one. The first interval goes on, and its id is lost, so nothing can stop it any more." ], like: "Exam 28 January 2025, 7", doc: "c8", p: 30, run: {"js":"let timer, n = 0;\nfunction move() { n++; }\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"p\") timer = setInterval(move, 100);\n  if (event.key === \"s\") clearInterval(timer);\n});"}, test: "key(\"p\"); key(\"p\"); key(\"s\");\nawait wait(350);\nassert(n >= 1, \"nothing moves any more\");" },
  { id: "q-ev-14", ch: "ev", lvl: 2, q: [
      "Pressing `p` several times must never start more than one movement, and `f` must stop it. Which line replaces the comment?",
      "    let timer = null;",
      "    document.addEventListener(\"keydown\", event => {",
      "      if (event.key === \"p\") {",
      "        // ???",
      "        timer = setInterval(move, 50);",
      "      }",
      "      if (event.key === \"f\") clearInterval(timer);",
      "    });" ], o: [
      "`if (timer === 0) return;`",
      "`clearInterval(timer);`",
      "`timer = null;`",
      "`clearInterval(move);`" ], a: [1], e: [
      "Stopping the old interval before starting a new one means that at most one is running. `clearInterval` with `null` or an old id is harmless.",
      "It needs the **id** that `setInterval` returned, not the function. `timer = null` only forgets the id, while the interval goes on. Ids are positive numbers, so `timer === 0` is never true." ], like: "Exam 27 January 2025, 7", doc: "c8", p: 30, run: {"js":"let timer = null, n = 0;\nfunction move() { n++; }\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"p\") {\n    clearInterval(timer);\n    timer = setInterval(move, 50);\n  }\n  if (event.key === \"f\") clearInterval(timer);\n});"}, test: "key(\"p\"); key(\"p\"); key(\"p\");\nawait wait(120);\nassert(n >= 1, \"it does not move\");\nkey(\"f\");\nconst m = n;\nawait wait(200);\neq(n, m);" },
  { id: "q-ev-15", ch: "ev", lvl: 2, q: [
      "The user presses `p` and then `s`. What happens at the key `s`?",
      "    document.addEventListener(\"keydown\", event => {",
      "      if (event.key === \"p\") {",
      "        const timer = setInterval(move, 100);",
      "      }",
      "      if (event.key === \"s\") clearInterval(timer);",
      "    });" ], o: [
      "The movement stops, and there is no error",
      "There is no error, but the movement goes on",
      "There is a TypeError and the movement stops",
      "There is a ReferenceError and the movement goes on" ], a: [3], e: [
      "`const timer` exists only inside the `{ }` of the first `if`. In the last line there is no variable with this name, so reading it throws a ReferenceError and `clearInterval` is not called.",
      "Even inside one function each key press is a new call, so the id must be kept in a variable **outside** the handler." ], doc: "c8", p: 29, run: {"js":"let n = 0;\nfunction move() { n++; }\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"p\") {\n    const timer = setInterval(move, 100);\n  }\n  if (event.key === \"s\") clearInterval(timer);\n});"}, test: "key(\"p\"); key(\"s\");\nassert(errors[0].startsWith(\"ReferenceError\"), \"expected a ReferenceError\");\nawait wait(250);\nassert(n >= 1, \"the movement stopped\");" },
  { id: "q-ev-16", ch: "ev", lvl: 1, q: [
      "What is printed?",
      "    console.log(\"A\");",
      "    setTimeout(() => console.log(\"B\"), 0);",
      "    console.log(\"C\");" ], o: [
      "`A, C`",
      "`A, C, B`",
      "`B, A, C`",
      "`A, B, C`" ], a: [1], e: [
      "`setTimeout` only puts the function on a waiting list. It can run after the current code is finished, even when the delay is 0." ], doc: "c8", p: 29, run: {"js":"console.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");"}, test: "await wait(30);\neq(logs.join(', '), \"A, C, B\");" },
  { id: "q-ev-17", ch: "ev", lvl: 1, q: [
      "How many times is `tick` printed?",
      "    const id = setInterval(() => console.log(\"tick\"), 200);",
      "    setTimeout(() => clearInterval(id), 700);" ], o: [
      "It never stops",
      "1",
      "4",
      "3" ], a: [3], e: [
      "The first `tick` comes after 200 ms, not at once. The next ones come at 400 and 600. At 700 the interval is stopped, before the one at 800." ], doc: "c8", p: 31, run: {"js":"const id = setInterval(() => console.log(\"tick\"), 200);\nsetTimeout(() => clearInterval(id), 700);"}, test: "await wait(1100);\neq(logs.length, 3);" },
  { id: "q-ev-18", ch: "ev", lvl: 2, q: [
      "Which lines call `paint` with the argument `\"red\"`, after 1 second?" ], o: [
      "`setTimeout(paint, \"red\", 1000);`",
      "`setTimeout(() => paint(\"red\"), 1000);`",
      "`setTimeout(paint, 1000, \"red\");`",
      "`setTimeout(paint(\"red\"), 1000);`" ], a: [1,2], e: [
      "`setTimeout` wants a function, then the delay, then the arguments for the function. Or you wrap the call in a function of your own.",
      "`paint(\"red\")` calls it **now** and gives its result to the timer. In `setTimeout(paint, \"red\", 1000)` the order is wrong: `\"red\"` is taken as the delay, which counts as 0, and `paint` gets 1000." ], doc: "c8", p: 29, run: {"js":"let calls = [];\nconst t0 = performance.now();\nfunction paint(color) { calls.push([color, performance.now() - t0 > 900]); }\nsetTimeout(() => paint(\"red\"), 1000);"}, test: "await wait(1150);\neq(calls, [[\"red\", true]]);" },
  { id: "q-ev-19", ch: "ev", lvl: 2, q: [
      "The user clicks the first item. What is printed?",
      "    #html",
      "    <ul><li>a</li><li>b</li><li>c</li></ul>",
      "    #js",
      "    const items = document.querySelectorAll(\"li\");",
      "    for (var i = 0; i < items.length; i++) {",
      "      items[i].onclick = function () {",
      "        console.log(i);",
      "      };",
      "    }" ], o: [
      "`2`",
      "`0`",
      "`3`",
      "`undefined`" ], a: [2], e: [
      "There is only one `i` for all the handlers, because of `var`. They read it at the moment of the click, when the loop has already ended with `i` equal to 3.",
      "With `let i`, every step of the loop has its own `i`, and the first item prints 0." ], doc: "c8", p: 33, run: {"html":"<ul><li>a</li><li>b</li><li>c</li></ul>","js":"const items = document.querySelectorAll(\"li\");\nfor (var i = 0; i < items.length; i++) {\n  items[i].onclick = function () {\n    console.log(i);\n  };\n}"}, test: "click(\"li\");\nawait wait(30);\neq(logs.join(', '), \"3\");" },
  { id: "q-ev-20", ch: "ev", lvl: 1, q: [
      "When the pointer is moved over a quote, its season and episode must appear. Which line is right?" ], o: [
      "`quote.addEventListener(\"onmouseover\", showInfo);`",
      "`quote.addEventListener(\"mousedown\", showInfo);`",
      "`quote.addEventListener(\"mouseover\", showInfo);`",
      "`quote.addEventListener(\"hover\", showInfo);`" ], a: [2], e: [
      "`mouseover` is sent when the pointer comes onto the element, and `mouseout` when it leaves.",
      "`:hover` exists in CSS, but there is no event called `hover`. The names of events have no `on` in front. `mousedown` needs a pressed button." ], like: "Exam 28 January 2025, 11", doc: "c8", p: 10, run: {"html":"<p id=\"quote\">Quote</p>","js":"const quote = document.getElementById(\"quote\");\nfunction showInfo() { console.log(\"Season 1, episode 3\"); }\nquote.addEventListener(\"mouseover\", showInfo);"}, test: "fire(\"#quote\", \"mouseover\");\neq(logs.length, 1);" },
  { id: "q-ev-21", ch: "ev", lvl: 3, q: [
      "The pointer comes from outside onto the empty part of the box, and then moves onto the word inside `<b>`. How many times is `over` printed?",
      "    #html",
      "    <div id=\"box\">Some text and <b id=\"w\">a word</b></div>",
      "    #js",
      "    document.getElementById(\"box\").addEventListener(\"mouseover\", () => {",
      "      console.log(\"over\");",
      "    });" ], o: [
      "0",
      "2",
      "3",
      "1" ], a: [1], e: [
      "`mouseover` bubbles. The first one starts at the box. When the pointer goes onto `<b>`, a new `mouseover` starts at `<b>` and bubbles up to the box.",
      "The event `mouseenter` does not bubble, and here it would be sent to the box only once." ], doc: "c8", p: 10, run: {"html":"<div id=\"box\">Some text and <b id=\"w\">a word</b></div>","js":"document.getElementById(\"box\").addEventListener(\"mouseover\", () => {\n  console.log(\"over\");\n});"}, test: "fire(\"#box\", \"mouseover\");\nfire(\"#w\", \"mouseover\");\neq(logs.length, 2);" },
  { id: "q-ev-22", ch: "ev", lvl: 2, q: [
      "The page starts empty and the key `s` adds images with the class `bubble`. Clicks on the bubbles do nothing. Why?",
      "    document.querySelectorAll(\".bubble\").forEach(b => {",
      "      b.addEventListener(\"click\", burst);",
      "    });",
      "    document.addEventListener(\"keydown\", event => {",
      "      if (event.key === \"s\") addBubble();",
      "    });" ], o: [
      "`forEach` does not work on the result of `querySelectorAll`",
      "An element created from JavaScript cannot receive click events",
      "The `keydown` handler of the document hides the clicks on the bubbles",
      "The loop runs when there are no bubbles yet, so none gets a handler" ], a: [3], e: [
      "`querySelectorAll` finds only the elements that exist at that moment. The loop goes through an empty list, and bubbles made later are not added to it.",
      "Attach the handler inside `addBubble`, right after `createElement`. New elements receive clicks like any other." ], like: "Exam 27 January 2025, 6", doc: "c8", p: 18, run: {"js":"function burst() { console.log(\"burst\"); }\nfunction addBubble() {\n  const b = document.createElement(\"img\");\n  b.className = \"bubble\";\n  document.body.appendChild(b);\n}\ndocument.querySelectorAll(\".bubble\").forEach(b => {\n  b.addEventListener(\"click\", burst);\n});\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"s\") addBubble();\n});"}, test: "key(\"s\");\nclick(\".bubble\");\neq(logs, []);" },
  { id: "q-ev-23", ch: "ev", lvl: 3, q: [
      "One handler on the body must remove any rabbit that is clicked, also rabbits created later. A click beside the rabbits does nothing. Which condition is right?",
      "    document.body.addEventListener(\"click\", event => {",
      "      if ( ??? ) event.target.remove();",
      "    });" ], o: [
      "`event.target === document.querySelector(\".rabbit\")`",
      "`event.target.classList.contains(\"rabbit\")`",
      "`document.querySelector(\".rabbit\") !== null`",
      "`event.currentTarget.classList.contains(\"rabbit\")`" ], a: [1], e: [
      "The click bubbles from the image to the body. There, `event.target` tells you which element was really clicked, and you check its class.",
      "`currentTarget` is always the body here. `document.querySelector(\".rabbit\") !== null` is true for a click anywhere as soon as one rabbit exists, so a click on the background would remove the body. Comparing the target with `querySelector(\".rabbit\")` works only for the first rabbit." ], like: "Exam 28 January 2025, 6", doc: "c8", p: 8, run: {"html":"<img class=\"rabbit\" id=\"r1\" alt=\"1\"><img class=\"rabbit\" id=\"r2\" alt=\"2\"><p id=\"p\">text</p>","js":"document.body.addEventListener(\"click\", event => {\n  if (event.target.classList.contains(\"rabbit\")) event.target.remove();\n});"}, test: "click(\"#p\");\nassert($(\"#p\"), \"the text is gone\");\nclick(document.body);\nassert(document.body, \"the body is gone\");\nclick(\"#r2\");\neq($$(\".rabbit\").map(r => r.id), [\"r1\"]);" },
  { id: "q-ev-24", ch: "ev", lvl: 3, q: [
      "Each rabbit must go through the pictures 1, 2, 3, one step per click. The user clicks rabbit A once and then rabbit B once. Which pictures are shown?",
      "    let step = 1;",
      "    function addRabbit() {",
      "      const r = document.createElement(\"img\");",
      "      r.src = \"rabbit-1.png\";",
      "      r.onclick = () => {",
      "        step++;",
      "        r.src = \"rabbit-\" + step + \".png\";",
      "      };",
      "      document.body.appendChild(r);",
      "    }" ], o: [
      "A shows picture 2 and B shows picture 2",
      "A shows picture 2 and B shows picture 3",
      "A shows picture 2 and B shows picture 1",
      "A shows picture 3 and B shows picture 3" ], a: [1], e: [
      "`step` is outside the function, so all rabbits share it. After the click on A it is 2, and the click on B makes it 3.",
      "To give each rabbit its own counter, write `let step = 1;` inside `addRabbit`, or keep it on the element, as `r.step`." ], like: "Exam 28 January 2025, 6", doc: "c8", p: 33, run: {"js":"let step = 1;\nfunction addRabbit() {\n  const r = document.createElement(\"img\");\n  r.src = \"rabbit-1.png\";\n  r.onclick = () => {\n    step++;\n    r.src = \"rabbit-\" + step + \".png\";\n  };\n  document.body.appendChild(r);\n}\naddRabbit();\naddRabbit();"}, test: "const [a, b] = $$(\"img\");\nclick(a); click(b);\neq([a.getAttribute(\"src\"), b.getAttribute(\"src\")], [\"rabbit-2.png\", \"rabbit-3.png\"]);" },
  { id: "q-ev-25", ch: "ev", lvl: 3, q: [
      "The button `b` must disappear when it is clicked. Which handler does **not** work?" ], o: [
      "`b.onclick = () => { b.remove(); };`",
      "`b.onclick = () => { this.remove(); };`",
      "`b.onclick = function () { this.remove(); };`",
      "`b.onclick = event => { event.target.remove(); };`" ], a: [1], e: [
      "An arrow function has no `this` of its own. Here it takes the one from outside, which is `window`, and `window.remove` does not exist, so the click gives a TypeError.",
      "In a handler written with `function`, `this` is the element. In arrow functions use the variable or `event.target`." ], doc: "c10", p: 11, run: {"html":"<button id=\"b\">Press</button>","js":"const b = document.getElementById(\"b\");\nb.onclick = () => { this.remove(); };"}, test: "click(\"#b\");\nassert($(\"#b\"), \"this handler works\");\nassert(errors[0].startsWith(\"TypeError\"), \"expected a TypeError\");" },
  { id: "q-ev-26", ch: "ev", lvl: 2, q: [
      "The page is scrolled down by 500px. The user clicks at a point 100px below the top edge of the window. What are the two values?",
      "    document.onclick = event => {",
      "      console.log(event.clientY, event.pageY);",
      "    };" ], o: [
      "`100 600`",
      "`600 600`",
      "`100 100`",
      "`600 100`" ], a: [0], e: [
      "`clientY` is measured from the top of the **visible** part of the page. `pageY` is measured from the top of the whole document, so the scrolled part is added.",
      "For an element with `position: absolute` in the body, `pageY` is the right one. For `position: fixed`, use `clientY`." ], doc: "c8", p: 11, run: {"html":"<div style=\"height: 3000px\">long page</div>","js":"document.onclick = event => {\n  console.log(event.clientY, event.pageY);\n};"}, test: "window.scrollTo(0, 500);\nclick(\"div\", { clientY: 100 });\neq(logs, [\"100 600\"]);" },
  { id: "q-ev-27", ch: "ev", lvl: 3, q: [
      "The user clicks the button once. What is printed?",
      "    #html",
      "    <button id=\"b\">Press</button>",
      "    #js",
      "    const b = document.getElementById(\"b\");",
      "    const hi = () => console.log(\"hi\");",
      "    b.addEventListener(\"click\", hi);",
      "    b.addEventListener(\"click\", () => console.log(\"yo\"));",
      "    b.removeEventListener(\"click\", hi);",
      "    b.removeEventListener(\"click\", () => console.log(\"yo\"));" ], o: [
      "`yo`",
      "`hi, yo`",
      "`hi`",
      "Nothing" ], a: [0], e: [
      "`removeEventListener` must get the **same function** that was added. `hi` is the same, so it is removed.",
      "The two arrow functions look the same, but they are two different objects, so the second `remove` finds nothing and `yo` stays. Give a handler a name if you want to remove it later." ], doc: "c8", p: 16, run: {"html":"<button id=\"b\">Press</button>","js":"const b = document.getElementById(\"b\");\nconst hi = () => console.log(\"hi\");\nb.addEventListener(\"click\", hi);\nb.addEventListener(\"click\", () => console.log(\"yo\"));\nb.removeEventListener(\"click\", hi);\nb.removeEventListener(\"click\", () => console.log(\"yo\"));"}, test: "click(\"#b\");\nawait wait(30);\neq(logs.join(', '), \"yo\");" },
  { id: "q-ev-28", ch: "ev", lvl: 2, q: [
      "A click on the body adds a dot, and a click on a dot adds one more dot. There is one dot. How many are there after **one** click on it?",
      "    function addDot() {",
      "      const d = document.createElement(\"div\");",
      "      d.className = \"dot\";",
      "      d.addEventListener(\"click\", addDot);",
      "      document.body.appendChild(d);",
      "    }",
      "    document.body.addEventListener(\"click\", addDot);",
      "    addDot();" ], o: [
      "4",
      "3",
      "1",
      "2" ], a: [1], e: [
      "The click runs `addDot` for the dot, then it bubbles to the body and runs `addDot` again. So two dots are added to the first one.",
      "To get only one more, call `event.stopPropagation()` in the handler of the dot." ], like: "Model exam 2023, 4", doc: "c8", p: 21, run: {"js":"function addDot() {\n  const d = document.createElement(\"div\");\n  d.className = \"dot\";\n  d.addEventListener(\"click\", addDot);\n  document.body.appendChild(d);\n}\ndocument.body.addEventListener(\"click\", addDot);\naddDot();"}, test: "click(\".dot\");\neq($$(\".dot\").length, 3);" },
  { id: "q-ev-29", ch: "ev", lvl: 1, q: [
      "The key `p` must play the sound. Which line replaces the comment?",
      "    const audio = document.createElement(\"audio\");",
      "    audio.src = \"badger.mp3\";",
      "    document.addEventListener(\"keydown\", event => {",
      "      if (event.key === \"p\") {",
      "        // ???",
      "      }",
      "    });" ], o: [
      "`audio.start();`",
      "`audio.src.play();`",
      "`audio.autoplay();`",
      "`audio.play();`" ], a: [3], e: [
      "An `<audio>` element has the methods `play()` and `pause()`. It can play even if it was never added to the page.",
      "There is no method `start`. `audio.src` is only the text of the address. `autoplay` is an attribute with the value true or false, so calling it is a TypeError." ], like: "Exam 7 June 2024, 7", doc: "c8", p: 15, run: {"js":"HTMLMediaElement.prototype.play = function () { console.log(\"playing\"); };   // no real sound file here\nconst audio = document.createElement(\"audio\");\naudio.src = \"badger.mp3\";\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"p\") {\n    audio.play();\n  }\n});"}, test: "key(\"p\");\neq(logs, [\"playing\"]);" },
  { id: "q-forms-01", ch: "forms", lvl: 1, q: [
      "The user writes `Ana` and `ana@x.ro` and sends the form. Which data reaches the server?",
      "    #html",
      "    <form action=\"/save\">",
      "      <input type=\"text\" id=\"user\">",
      "      <input type=\"email\" name=\"mail\">",
      "      <button>Send</button>",
      "    </form>" ], o: [
      "Nothing, because no `method` is given",
      "`mail=ana@x.ro`",
      "`user=Ana`",
      "`user=Ana` and `mail=ana@x.ro`" ], a: [1], e: [
      "Only controls with a `name` are sent, as pairs name = value. The `id` is for labels, CSS and JavaScript, and the server never sees it.",
      "Without `method` the form is still sent, with GET." ], doc: "c9", p: 9, run: {"html":"<form action=\"/save\">\n  <input type=\"text\" id=\"user\">\n  <input type=\"email\" name=\"mail\">\n  <button>Send</button>\n</form>"}, test: "type(\"#user\", \"Ana\"); type(\"[name=mail]\", \"ana@x.ro\");\nsubmit(\"form\");\neq(submitted, [\"mail=ana%40x.ro\"]);" },
  { id: "q-forms-02", ch: "forms", lvl: 1, q: [
      "The user writes `cat` and presses the button. How is the text sent?",
      "    #html",
      "    <form action=\"/search\">",
      "      <input type=\"text\" name=\"q\">",
      "      <button>Search</button>",
      "    </form>" ], o: [
      "In the address: `/search/q/cat`",
      "In a cookie with the name `q`",
      "In the address: `/search?q=cat`",
      "In the body of the request, and the address stays `/search`" ], a: [2], e: [
      "The default method is `get`: the data is added to the URL after `?`. With `method=\"post\"` it would travel in the body of the request.",
      "Use GET for searches (the address can be saved or shared) and POST for passwords or data that changes something." ], doc: "c9", p: 31, run: {"html":"<form action=\"/search\">\n  <input type=\"text\" name=\"q\">\n  <button>Search</button>\n</form>"}, test: "eq($(\"form\").method, \"get\");\ntype(\"[name=q]\", \"cat\"); submit(\"form\");\neq(submitted, [\"q=cat\"]);" },
  { id: "q-forms-03", ch: "forms", lvl: 2, q: [
      "After a click on the button, the text `added` appears for a moment and then the page is as it was at the start. Why?",
      "    #html",
      "    <form>",
      "      <input type=\"text\" id=\"item\">",
      "      <button id=\"add\">Add</button>",
      "    </form>",
      "    <p id=\"out\"></p>",
      "    #js",
      "    document.getElementById(\"add\").onclick = () => {",
      "      document.getElementById(\"out\").textContent = \"added\";",
      "    };" ], o: [
      "A handler set with `onclick` works only while the mouse button is held",
      "A button in a form sends the form by default, so the page is loaded again",
      "The text of a `<p>` cannot be changed while a form is in the page",
      "An empty text field makes the browser reset the whole page" ], a: [1], e: [
      "In a form, a `<button>` without `type` is a submit button. The handler runs, then the form is sent to the current address and the page is loaded again from the start.",
      "Write `type=\"button\"`, or call `event.preventDefault()`." ], doc: "c9", p: 30, run: {"html":"<form>\n  <input type=\"text\" id=\"item\">\n  <button id=\"add\">Add</button>\n</form>\n<p id=\"out\"></p>","js":"document.getElementById(\"add\").onclick = () => {\n  document.getElementById(\"out\").textContent = \"added\";\n};"}, test: "click(\"#add\");\neq(text(\"#out\"), \"added\");\neq(submitted.length, 1);" },
  { id: "q-forms-04", ch: "forms", lvl: 1, q: [
      "How many of these radio buttons can be selected at the same time?",
      "    #html",
      "    <input type=\"radio\" name=\"size\" value=\"s\"> S",
      "    <input type=\"radio\" name=\"size\" value=\"m\"> M",
      "    <input type=\"radio\" name=\"color\" value=\"r\"> Red",
      "    <input type=\"radio\" name=\"colour\" value=\"b\"> Blue" ], o: [
      "4",
      "2",
      "1",
      "3" ], a: [3], e: [
      "Radio buttons are one group only when they have exactly the same `name`. `color` and `colour` are different names, so there are three groups, with one choice in each." ], doc: "c9", p: 23, run: {"html":"<input type=\"radio\" name=\"size\" value=\"s\"> S\n<input type=\"radio\" name=\"size\" value=\"m\"> M\n<input type=\"radio\" name=\"color\" value=\"r\"> Red\n<input type=\"radio\" name=\"colour\" value=\"b\"> Blue"}, test: "$$(\"input\").forEach(r => r.click());\neq($$(\"input:checked\").length, 3);" },
  { id: "q-forms-05", ch: "forms", lvl: 2, q: [
      "The box must be ticked before the text `ok` is printed. What does this code do?",
      "    #html",
      "    <input type=\"checkbox\" id=\"agree\">",
      "    <button id=\"b\" type=\"button\">Continue</button>",
      "    #js",
      "    document.getElementById(\"b\").onclick = () => {",
      "      if (document.getElementById(\"agree\").value) console.log(\"ok\");",
      "    };" ], o: [
      "It prints `ok` at every click, ticked or not",
      "It never prints `ok`, because the box has no `value`",
      "It prints `ok` only when the box is ticked",
      "It prints `ok` only when the box is not ticked" ], a: [0], e: [
      "The `value` of a checkbox is the text that is sent if it is ticked. It does not show the state. Without a `value` attribute it is `\"on\"`, which counts as true in a condition.",
      "The state is in the property `checked`: `if (box.checked)`." ], doc: "c9", p: 40, run: {"html":"<input type=\"checkbox\" id=\"agree\">\n<button id=\"b\" type=\"button\">Continue</button>","js":"document.getElementById(\"b\").onclick = () => {\n  if (document.getElementById(\"agree\").value) console.log(\"ok\");\n};"}, test: "click(\"#b\");\neq(logs, [\"ok\"]);\ncheck(\"#agree\"); click(\"#b\");\neq(logs, [\"ok\", \"ok\"]);" },
  { id: "q-forms-06", ch: "forms", lvl: 2, q: [
      "The width of a new dot is chosen with a slider. Which line is right?",
      "    #html",
      "    <input type=\"range\" id=\"size\" min=\"20\" max=\"150\">",
      "    #js",
      "    const range = document.getElementById(\"size\");" ], o: [
      "`dot.style.width = range.value + \"px\";`",
      "`dot.style.width = range.value;`",
      "`dot.style.width = range.textContent + \"px\";`",
      "`dot.style.width = range + \"px\";`" ], a: [0], e: [
      "The chosen number is in `value`, as a string such as `\"85\"`. CSS needs a unit, so add `\"px\"`.",
      "`\"85\"` alone is not a valid width and is ignored. `range` is the whole element, not the number. An `<input>` has no text content." ], like: "Model exam 2023, 3", doc: "c9", p: 21, run: {"html":"<input type=\"range\" id=\"size\" min=\"20\" max=\"150\">\n<div id=\"dot\"></div>","js":"const range = document.getElementById(\"size\");\nrange.value = 70;     // the user moves the slider\nconst dot = document.getElementById(\"dot\");\ndot.style.width = range.value + \"px\";"}, test: "eq(css(\"#dot\", \"width\"), \"70px\");" },
  { id: "q-forms-07", ch: "forms", lvl: 1, q: [
      "Which texts are accepted by this field?",
      "    <input type=\"text\" name=\"ci\" pattern=\"[A-Z]{2}[0-9]{4}\">" ], o: [
      "`RX12345`",
      "`R12345`",
      "`RX1234`",
      "`AA0000`",
      "`rx1234`" ], a: [2,3], e: [
      "The pattern means exactly 2 capital letters and then exactly 4 digits, and the **whole** text must match.",
      "Small letters are not in `A-Z`, `RX12345` has one digit too many, and `R12345` has only one letter." ], doc: "c9", p: 16, run: {"html":"<input type=\"text\" name=\"ci\" pattern=\"[A-Z]{2}[0-9]{4}\" value=\"RX1234\">","js":"console.log(document.querySelector(\"input\").checkValidity());"}, test: "eq(logs, [\"true\"]);" },
  { id: "q-forms-08", ch: "forms", lvl: 3, q: [
      "The user leaves both fields empty and presses the button. What happens?",
      "    #html",
      "    <form action=\"/save\">",
      "      <input type=\"text\" name=\"code\" pattern=\"[0-9]{4}\">",
      "      <input type=\"number\" name=\"age\" min=\"18\">",
      "      <button>Send</button>",
      "    </form>" ], o: [
      "The form is sent, with two empty values",
      "The browser asks for 4 digits in the first field",
      "The browser asks for a number that is at least 18",
      "The form is sent, but without the two fields" ], a: [0], e: [
      "`pattern`, `min`, `max` and also `type=\"email\"` check only a value that was typed. An empty field is accepted unless it has the attribute `required`.",
      "Empty text fields are still sent: `code=&age=`." ], doc: "c9", p: 15, run: {"html":"<form action=\"/save\">\n  <input type=\"text\" name=\"code\" pattern=\"[0-9]{4}\">\n  <input type=\"number\" name=\"age\" min=\"18\">\n  <button>Send</button>\n</form>"}, test: "submit(\"form\");\neq(submitted, [\"code=&age=\"]);" },
  { id: "q-forms-09", ch: "forms", lvl: 2, q: [
      "The user clicks into the text field, types `cat`, and then clicks somewhere else. What is printed?",
      "    const f = document.querySelector(\"input\");",
      "    f.addEventListener(\"input\", () => console.log(\"I\"));",
      "    f.addEventListener(\"change\", () => console.log(\"C\"));" ], o: [
      "`C`, `C`, `C`, `I`",
      "`I`, `C`",
      "`I`, `I`, `I`, `C`",
      "`I`, `C`, `I`, `C`, `I`, `C`" ], a: [2], e: [
      "`input` is sent at every change of the text, so once for each letter. For a text field, `change` is sent only when the field loses the focus and its value is different from before.",
      "For a `<select>`, a checkbox or a radio button, `change` comes right after the choice." ], doc: "c9", p: 43 },
  { id: "q-forms-10", ch: "forms", lvl: 1, q: [
      "The user chooses `Blue`. What is printed?",
      "    #html",
      "    <select id=\"s\">",
      "      <option value=\"r\">Red</option>",
      "      <option value=\"b\">Blue</option>",
      "    </select>",
      "    #js",
      "    const s = document.getElementById(\"s\");",
      "    s.onchange = () => console.log(s.value + \" \" + s.selectedIndex);" ], o: [
      "`Blue 1`",
      "`b 2`",
      "`Blue 2`",
      "`b 1`" ], a: [3], e: [
      "The `value` of a `<select>` is the `value` attribute of the chosen option. The visible text is used only when the option has no `value`.",
      "Indexes start at 0, so the second option has index 1." ], doc: "c9", p: 45, run: {"html":"<select id=\"s\">\n  <option value=\"r\">Red</option>\n  <option value=\"b\">Blue</option>\n</select>","js":"const s = document.getElementById(\"s\");\ns.onchange = () => console.log(s.value + \" \" + s.selectedIndex);"}, test: "const sel = $(\"#s\");\nsel.selectedIndex = 1;\nfire(sel, \"change\");\nawait wait(30);\neq(logs.join(', '), \"b 1\");" },
  { id: "q-forms-11", ch: "forms", lvl: 2, q: [
      "The form must **not** be sent when the name is empty. Which line replaces the comment?",
      "    form.addEventListener(\"submit\", event => {",
      "      if (form.elements[0].value === \"\") {",
      "        // ???",
      "      }",
      "    });" ], o: [
      "`event.preventDefault();`",
      "`event.stopPropagation();`",
      "`form.reset();`",
      "`return;`" ], a: [0], e: [
      "Sending the form is the browser's own action for the event `submit`, and `preventDefault` cancels it.",
      "`stopPropagation` only keeps the event from the parents. `reset` empties the fields but the form is still sent. `return` just ends the handler." ], doc: "c9", p: 39, run: {"html":"<form action=\"/save\">\n  <input type=\"text\" name=\"user\">\n  <button>Send</button>\n</form>","js":"const form = document.querySelector(\"form\");\nlet sent = null;\nform.addEventListener(\"submit\", event => {\n  if (form.elements[0].value === \"\") {\n    event.preventDefault();\n  }\n  sent = !event.defaultPrevented;\n});"}, test: "submit(\"form\");\neq(sent, false);\ntype(\"[name=user]\", \"Ana\"); submit(\"form\");\neq(sent, true);" },
  { id: "q-forms-12", ch: "forms", lvl: 1, q: [
      "A value must still be there after the user closes the browser and opens the page again the next day. Where should it be saved?" ], o: [
      "In a property of the `document` object",
      "In a global variable of the script",
      "In `sessionStorage`",
      "In `localStorage`" ], a: [3], e: [
      "`localStorage` has no end date: the data stays until the page or the user deletes it.",
      "`sessionStorage` lives only as long as the tab is open. Variables and properties of `document` are lost at every reload." ], doc: "c9", p: 3 },
  { id: "q-forms-13", ch: "forms", lvl: 1, q: [
      "What is printed?",
      "    localStorage.setItem(\"n\", 5);",
      "    const n = localStorage.getItem(\"n\");",
      "    console.log(n + 1);" ], o: [
      "`n1`",
      "`51`",
      "`6`",
      "`NaN`" ], a: [1], e: [
      "Storage keeps only strings, so the number 5 becomes `\"5\"`, and `\"5\" + 1` joins to `\"51\"`.",
      "Convert after reading: `Number(localStorage.getItem(\"n\")) + 1`." ], doc: "c9", p: 4, run: {"js":"localStorage.setItem(\"n\", 5);\nconst n = localStorage.getItem(\"n\");\nconsole.log(n + 1);"}, test: "await wait(30);\neq(logs.join(', '), \"51\");" },
  { id: "q-forms-14", ch: "forms", lvl: 2, q: [
      "The storage is empty. What is printed?",
      "    const a = Number(localStorage.getItem(\"n\")) + 1;",
      "    const b = parseInt(localStorage.getItem(\"n\")) + 1;",
      "    console.log(a);",
      "    console.log(b);" ], o: [
      "`1, NaN`",
      "`1, 1`",
      "`NaN, NaN`",
      "`NaN, 1`" ], a: [0], e: [
      "For a key that does not exist, `getItem` returns `null`. `Number(null)` is 0, so the first counter starts well.",
      "`parseInt` turns `null` into the text `\"null\"`, which has no digits: `NaN`. With `parseInt` you must test for `null` first." ], doc: "c9", p: 4, run: {"js":"const a = Number(localStorage.getItem(\"n\")) + 1;\nconst b = parseInt(localStorage.getItem(\"n\")) + 1;\nconsole.log(a);\nconsole.log(b);"}, test: "await wait(30);\neq(logs.join(', '), \"1, NaN\");" },
  { id: "q-forms-15", ch: "forms", lvl: 2, q: [
      "Which pieces of code add 1 to the number of rabbits kept in `sessionStorage`, also for the very first rabbit?" ], o: [
      "let n = Number(sessionStorage.getItem(\"n\"));\nn = n + 1;",
      "let n = Number(sessionStorage.getItem(\"n\"));\nsessionStorage.setItem(\"n\", n + 1);",
      "let n = 0;\nn++;\nsessionStorage.setItem(\"n\", n);",
      "`sessionStorage.setItem(\"n\", Number(sessionStorage.getItem(\"n\")) + 1);`",
      "let n = sessionStorage.getItem(\"n\");\nsessionStorage.setItem(\"n\", n + 1);" ], a: [1,3], e: [
      "Read the old value, change it to a number, add 1, write it back. All the steps are needed. The first time, `Number(null)` is 0.",
      "Without `Number` the values are joined as text. A counter that starts with `let n = 0` always saves 1. And `n = n + 1` alone changes only the variable, not the storage." ], like: "Exam 28 January 2025, 8", doc: "c9", p: 5, run: {"js":"function count() {\n  let n = Number(sessionStorage.getItem(\"n\"));\nsessionStorage.setItem(\"n\", n + 1);\n}"}, test: "count();\neq(sessionStorage.getItem(\"n\"), \"1\");\ncount(); count();\neq(sessionStorage.getItem(\"n\"), \"3\");" },
  { id: "q-forms-16", ch: "forms", lvl: 3, q: [
      "The user bursts 3 bubbles, reloads the page and bursts 1 more. Which number is in the storage?",
      "    let count = 0;",
      "    function burst(bubble) {",
      "      bubble.remove();",
      "      count++;",
      "      localStorage.setItem(\"count\", count);",
      "    }" ], o: [
      "3",
      "4",
      "1",
      "0" ], a: [2], e: [
      "The reload starts the script again, so the variable `count` is 0 again. The saved 3 is never **read**. The next burst makes `count` 1 and writes it over the 3.",
      "Start from the saved value: `let count = Number(localStorage.getItem(\"count\"));`." ], like: "Exam 27 January 2025, 8", doc: "c9", p: 5, run: {"html":"<img id=\"bubble\" alt=\"bubble\">","js":"let count = 0;\nfunction burst(bubble) {\n  bubble.remove();\n  count++;\n  localStorage.setItem(\"count\", count);\n}"}, test: {"code":"count = 0;                      // what a reload does to the variable\nburst($(\"#bubble\"));\neq(localStorage.getItem(\"count\"), \"1\");","local":{"count":"3"}} },
  { id: "q-forms-17", ch: "forms", lvl: 2, q: [
      "The user must choose one number. Which expressions give the value of the **selected** radio button?",
      "    #html",
      "    <input type=\"radio\" name=\"n\" value=\"4\"> 4",
      "    <input type=\"radio\" name=\"n\" value=\"5\"> 5",
      "    <input type=\"radio\" name=\"n\" value=\"6\"> 6" ], o: [
      "`document.querySelector('input[name=\"n\"]').value`",
      "`document.querySelector('input[name=\"n\"]:selected').value`",
      "`[...document.getElementsByName(\"n\")].find(r => r.checked).value`",
      "`document.querySelector('input[name=\"n\"]:checked').value`",
      "`document.getElementsByName(\"n\").value`" ], a: [2,3], e: [
      "The selector `:checked` matches the selected radio button (and ticked checkboxes). You can also go through all the buttons and look for the one whose property `checked` is true.",
      "`querySelector` without `:checked` always gives the first button, 4. `getElementsByName` returns a list, which has no `value`. `:selected` does not exist in CSS, so `querySelector` throws an error." ], like: "Past exam, variant 1.1, 2", doc: "c9", p: 23, run: {"html":"<input type=\"radio\" name=\"n\" value=\"4\"> 4\n<input type=\"radio\" name=\"n\" value=\"5\"> 5\n<input type=\"radio\" name=\"n\" value=\"6\"> 6","js":"document.querySelectorAll(\"input\")[1].checked = true;    // the user selects 5\nconst v = [...document.getElementsByName(\"n\")].find(r => r.checked).value;\nconsole.log(v);"}, test: "eq(v, \"5\");" },
  { id: "q-forms-18", ch: "forms", lvl: 1, q: [
      "A click on the word `Email` must put the cursor in the field. Which label is right?",
      "    <input type=\"email\" id=\"mail\" name=\"user_mail\">" ], o: [
      "`<label id=\"mail\">Email</label>`",
      "`<label name=\"user_mail\">Email</label>`",
      "`<label for=\"mail\">Email</label>`",
      "`<label for=\"user_mail\">Email</label>`" ], a: [2], e: [
      "`for` contains the **id** of the control, not its name.",
      "A label with no `for` works only when the control is written inside it. Two elements with the same id are a mistake in the page." ], doc: "c9", p: 11, run: {"html":"<label for=\"mail\">Email</label>\n<input type=\"email\" id=\"mail\" name=\"user_mail\">","js":"<input type=\"email\" id=\"mail\" name=\"user_mail\">"}, test: "const l = $(\"label\");\nassert(l.control && l.control === $(\"input\"), \"the label is not connected to the field\");" },
  { id: "q-forms-19", ch: "forms", lvl: 3, q: [
      "What is printed?",
      "    #html",
      "    <form id=\"f\">",
      "      <label for=\"a\">Name</label>",
      "      <input id=\"a\" name=\"a\" value=\"Ana\">",
      "      <textarea name=\"b\">Hello</textarea>",
      "      <p>Text</p>",
      "      <button>Send</button>",
      "    </form>",
      "    #js",
      "    const f = document.getElementById(\"f\");",
      "    console.log(f.length);",
      "    console.log(f.elements[1].value);",
      "    console.log(f.children.length);" ], o: [
      "`2, Hello, 5`",
      "`3, Ana, 3`",
      "`3, Hello, 5`",
      "`5, Ana, 5`" ], a: [2], e: [
      "`f.elements` (and `f.length`) counts only the controls: the input, the textarea and the button. A button is a control too, but labels and paragraphs are not. Index 1 is the textarea.",
      "`f.children` counts all the direct child elements, whatever they are: 5." ], doc: "c9", p: 36, run: {"html":"<form id=\"f\">\n  <label for=\"a\">Name</label>\n  <input id=\"a\" name=\"a\" value=\"Ana\">\n  <textarea name=\"b\">Hello</textarea>\n  <p>Text</p>\n  <button>Send</button>\n</form>","js":"const f = document.getElementById(\"f\");\nconsole.log(f.length);\nconsole.log(f.elements[1].value);\nconsole.log(f.children.length);"}, test: "await wait(30);\neq(logs.join(', '), \"3, Hello, 5\");" },
  { id: "q-ajax-01", ch: "ajax", lvl: 1, q: [
      "Which texts are valid JSON?" ], o: [
      "`{ \"name\": \"Klara\", \"age\": 12 }`",
      "`{ 'name': 'Klara', 'age': 12 }`",
      "`{ \"name\": \"Klara\", \"age\": 12, }`",
      "`{ name: \"Klara\", age: 12 }`",
      "`[1, \"two\", null, true]`" ], a: [0,4], e: [
      "In JSON every key is written between double quotes, and strings also use only double quotes. An array at the top level is fine, and it may mix types.",
      "Keys without quotes, single quotes and a comma after the last pair are allowed in a JavaScript object, but `JSON.parse` throws a SyntaxError for them." ], doc: "c10", p: 30, run: {"js":"const text = String.raw`{ \"name\": \"Klara\", \"age\": 12 }`;\nconsole.log(JSON.parse(text));"}, test: "eq(errors.length, 0);" },
  { id: "q-ajax-02", ch: "ajax", lvl: 2, q: [
      "What is printed?",
      "    const cat = {",
      "      name: \"Tom\",",
      "      age: 6,",
      "      owner: undefined,",
      "      hi: function () { return \"hi\"; }",
      "    };",
      "    console.log(JSON.stringify(cat));" ], o: [
      "`{name:\"Tom\",age:6}`",
      "`{\"name\":\"Tom\",\"age\":6,\"owner\":null}`",
      "`{\"name\":\"Tom\",\"age\":6}`",
      "`{\"name\":\"Tom\",\"age\":6,\"owner\":undefined}`" ], a: [2], e: [
      "JSON has no functions and no `undefined`, so `stringify` leaves out the properties with these values.",
      "`null` would appear only if the value in the object were `null`. The keys always get double quotes." ], doc: "c10", p: 39, run: {"js":"const cat = {\n  name: \"Tom\",\n  age: 6,\n  owner: undefined,\n  hi: function () { return \"hi\"; }\n};\nconsole.log(JSON.stringify(cat));"}, test: "await wait(30);\neq(logs.join(', '), \"{\\\"name\\\":\\\"Tom\\\",\\\"age\\\":6}\");" },
  { id: "q-ajax-03", ch: "ajax", lvl: 1, q: [
      "What is printed?",
      "    const cat = { name: \"Tom\" };",
      "    localStorage.setItem(\"cat\", cat);",
      "    const c = localStorage.getItem(\"cat\");",
      "    console.log(typeof c);",
      "    console.log(c.name);" ], o: [
      "`string, undefined`",
      "`object, undefined`",
      "`string, Tom`",
      "`object, Tom`" ], a: [0], e: [
      "Storage keeps only strings. The object is turned into the text `\"[object Object]\"` and its data is lost. A string has no property `name`, so you get `undefined`.",
      "Save `JSON.stringify(cat)` and read it back with `JSON.parse(...)`." ], doc: "c10", p: 39, run: {"js":"const cat = { name: \"Tom\" };\nlocalStorage.setItem(\"cat\", cat);\nconst c = localStorage.getItem(\"cat\");\nconsole.log(typeof c);\nconsole.log(c.name);"}, test: "await wait(30);\neq(logs.join(', '), \"string, undefined\");" },
  { id: "q-ajax-04", ch: "ajax", lvl: 3, q: [
      "This code must add a score to a saved list. The storage is empty at first. What happens at the first call?",
      "    function save(score) {",
      "      const list = JSON.parse(localStorage.getItem(\"scores\"));",
      "      list.push(score);",
      "      localStorage.setItem(\"scores\", JSON.stringify(list));",
      "    }" ], o: [
      "The list `[score]` is saved, because `JSON.parse` makes an empty array",
      "The text `null` is saved, because `push` does nothing on `null`",
      "There is a TypeError at `list.push`, because `list` is `null`",
      "There is a SyntaxError at `JSON.parse`, because the text is empty" ], a: [2], e: [
      "`getItem` gives `null` for a missing key, and `JSON.parse(null)` gives `null` back without an error. Then `null.push` throws a TypeError, and nothing is saved.",
      "The usual solution: `JSON.parse(localStorage.getItem(\"scores\")) || []`." ], doc: "c10", p: 40, run: {"js":"function save(score) {\n  const list = JSON.parse(localStorage.getItem(\"scores\"));\n  list.push(score);\n  localStorage.setItem(\"scores\", JSON.stringify(list));\n}"}, test: "let err = \"\";\ntry { save(5); } catch (e) { err = e.name + \" \" + e.message; }\nassert(err.startsWith(\"TypeError\") && err.includes(\"null\"), err);\neq(localStorage.getItem(\"scores\"), null);" },
  { id: "q-ajax-05", ch: "ajax", lvl: 1, q: [
      "`data` holds this JSON, already read. Which expression gives `Josie`?",
      "    {",
      "      \"city\": \"Bucharest\",",
      "      \"people\": [",
      "        { \"name\": \"Klara\", \"age\": 12 },",
      "        { \"name\": \"Josie\", \"age\": 14 }",
      "      ]",
      "    }" ], o: [
      "`data.people.name[1]`",
      "`data.people[2].name`",
      "`data.people[1].name`",
      "`data[1].name`" ], a: [2], e: [
      "Go step by step: `data.people` is an array, `[1]` is its second element, and that object has the property `name`.",
      "The array itself has no `name`. `data` is an object, not an array, so `data[1]` is `undefined`. Indexes start at 0, so there is no element `[2]`." ], doc: "c10", p: 37, run: {"js":"const data = JSON.parse('{ \"city\": \"Bucharest\", \"people\": [ { \"name\": \"Klara\", \"age\": 12 }, { \"name\": \"Josie\", \"age\": 14 } ] }');\nconst r = data.people[1].name;\nconsole.log(r);"}, test: "eq(r, \"Josie\");" },
  { id: "q-ajax-06", ch: "ajax", lvl: 1, q: [
      "`quotes.json` contains an array. Which pieces of code give the **array** to the function `show`?" ], o: [
      "fetch(\"quotes.json\")\n  .then(data => show(data));",
      "fetch(\"quotes.json\")\n  .then(r => r.json())\n  .then(data => show(data));",
      "fetch(\"quotes.json\")\n  .then(r => r.json())\n  .then(show);",
      "const data = fetch(\"quotes.json\").json();\nshow(data);",
      "fetch(\"quotes.json\")\n  .then(r => show(r.json()));" ], a: [1,2], e: [
      "`fetch` gives a promise of a **Response**. `r.json()` reads the content and gives a second promise, of the data. So two `then` are needed.",
      "`.then(show)` is the short form of `.then(data => show(data))`. With only one `then`, `show` gets the promise from `r.json()` or the Response itself. And `fetch(...).json()` fails, because a promise has no method `json`." ], like: "Model exam 2023, 7", doc: "c10", p: 72, run: {"js":"let got = null;\nfunction show(x) { got = x; }\nfetch(\"quotes.json\")\n  .then(r => r.json())\n  .then(data => show(data));","files":{"quotes.json":"[\"one\", \"two\"]"}}, test: "await wait(100);\neq(got, [\"one\", \"two\"]);" },
  { id: "q-ajax-07", ch: "ajax", lvl: 2, q: [
      "What is printed? The file exists and contains `{ \"title\": \"Zap\" }`.",
      "    fetch(\"film.json\")",
      "      .then(r => { r.json(); })",
      "      .then(film => console.log(film));" ], o: [
      "`{ title: 'Zap' }`",
      "`undefined`",
      "`null`",
      "`Promise`" ], a: [1], e: [
      "With `{ }` the arrow function needs `return`. Without it, the first `then` gives `undefined` to the next one.",
      "Right: `.then(r => r.json())` or `.then(r => { return r.json(); })`." ], doc: "c10", p: 72, run: {"js":"fetch(\"film.json\")\n  .then(r => { r.json(); })\n  .then(film => console.log(film));","files":{"film.json":"{ \"title\": \"Zap\" }"}}, test: "await wait(150);\neq(logs.join(', '), \"undefined\");" },
  { id: "q-ajax-08", ch: "ajax", lvl: 1, q: [
      "What is printed? The file exists and contains `{ \"title\": \"Zap\" }`.",
      "    let film;",
      "    fetch(\"film.json\")",
      "      .then(r => r.json())",
      "      .then(d => { film = d; });",
      "    console.log(film);" ], o: [
      "`{ title: 'Zap' }`",
      "`null`",
      "`Promise`",
      "`undefined`" ], a: [3], e: [
      "`fetch` only starts the request. The last line runs immediately, long before the answer arrives, so `film` has no value yet.",
      "Everything that needs the data must be inside the last `then`, or in a function called from there." ], doc: "c10", p: 63, run: {"js":"let film;\nfetch(\"film.json\")\n  .then(r => r.json())\n  .then(d => { film = d; });\nconsole.log(film);","files":{"film.json":"{ \"title\": \"Zap\" }"}}, test: "await wait(150);\neq(logs.join(', '), \"undefined\");" },
  { id: "q-ajax-09", ch: "ajax", lvl: 1, q: [
      "The file exists. What is printed?",
      "    console.log(\"1\");",
      "    fetch(\"film.json\").then(r => console.log(\"2\"));",
      "    console.log(\"3\");" ], o: [
      "`1, 3, 2`",
      "`1, 2, 3`",
      "`2, 1, 3`",
      "`1, 3`" ], a: [0], e: [
      "The function in `then` runs only when the answer has arrived and the current code is finished. The program does not wait at the `fetch` line." ], doc: "c10", p: 63, run: {"js":"console.log(\"1\");\nfetch(\"film.json\").then(r => console.log(\"2\"));\nconsole.log(\"3\");","files":{"film.json":"{ \"title\": \"Zap\" }"}}, test: "await wait(150);\neq(logs.join(', '), \"1, 3, 2\");" },
  { id: "q-ajax-10", ch: "ajax", lvl: 3, q: [
      "What is printed?",
      "    setTimeout(() => console.log(\"A\"), 0);",
      "    Promise.resolve().then(() => console.log(\"B\"));",
      "    console.log(\"C\");" ], o: [
      "`B, C, A`",
      "`C, B, A`",
      "`C, A, B`",
      "`A, B, C`" ], a: [1], e: [
      "First all the normal code runs: C. Then come the functions waiting on promises: B. Timers come after them, even with the delay 0: A.",
      "The order of the lines does not decide here. Promise callbacks have their own waiting list, which is emptied before the next timer." ], doc: "c10", p: 64, run: {"js":"setTimeout(() => console.log(\"A\"), 0);\nPromise.resolve().then(() => console.log(\"B\"));\nconsole.log(\"C\");"}, test: "await wait(100);\neq(logs.join(', '), \"C, B, A\");" },
  { id: "q-ajax-11", ch: "ajax", lvl: 3, q: [
      "What is printed?",
      "    console.log(\"A\");",
      "    const p = new Promise(resolve => {",
      "      console.log(\"B\");",
      "      resolve();",
      "      console.log(\"C\");",
      "    });",
      "    p.then(() => console.log(\"D\"));",
      "    console.log(\"E\");" ], o: [
      "`A, B, E, D`",
      "`A, B, D, C, E`",
      "`A, B, C, E, D`",
      "`A, E, B, C, D`" ], a: [2], e: [
      "The function given to `new Promise` runs **at once**, like any function call. `resolve()` does not end it, so C is printed too.",
      "Only the function in `then` waits until the current code is finished, so D comes after E." ], doc: "c10", p: 65, run: {"js":"console.log(\"A\");\nconst p = new Promise(resolve => {\n  console.log(\"B\");\n  resolve();\n  console.log(\"C\");\n});\np.then(() => console.log(\"D\"));\nconsole.log(\"E\");"}, test: "await wait(50);\neq(logs.join(', '), \"A, B, C, E, D\");" },
  { id: "q-ajax-12", ch: "ajax", lvl: 2, q: [
      "The server has no file `film.json` and answers with the status 404. What is printed?",
      "    fetch(\"film.json\")",
      "      .then(r => console.log(\"then \" + r.ok))",
      "      .catch(e => console.log(\"catch\"));" ], o: [
      "`then true`",
      "`catch`",
      "`then false`",
      "`then false, catch`" ], a: [2], e: [
      "The promise of `fetch` is rejected only when no answer comes, for example without a network. A 404 **is** an answer, so `then` runs.",
      "`r.ok` is true only for a status from 200 to 299. You must test it yourself." ], doc: "c10", p: 72, run: {"js":"fetch(\"film.json\")\n  .then(r => console.log(\"then \" + r.ok))\n  .catch(e => console.log(\"catch\"));"}, test: "await wait(150);\neq(logs.join(', '), \"then false\");" },
  { id: "q-ajax-13", ch: "ajax", lvl: 3, q: [
      "The file is missing and the server answers 404. Which first `then` makes the `catch` run?",
      "    fetch(\"film.json\")",
      "      .then( ??? )",
      "      .then(status => console.log(\"status \" + status))",
      "      .catch(err => console.log(\"problem\"));" ], o: [
      "`r => { return r.status; }`",
      "`r => { if (!r.ok) throw \"missing\"; return r.status; }`",
      "`r => { if (!r.ok) return \"missing\"; return r.status; }`",
      "`r => { if (!r.ok) console.log(\"missing\"); return r.status; }`" ], a: [1], e: [
      "An error thrown in a `then` makes its promise rejected. The next `then` is skipped and `catch` gets the error.",
      "Returning a value, even the text `\"missing\"`, counts as success, so the second `then` runs. A 404 alone does not start `catch`." ], doc: "c10", p: 74, run: {"js":"fetch(\"film.json\")\n  .then(r => { if (!r.ok) throw \"missing\"; return r.status; })\n  .then(status => console.log(\"status \" + status))\n  .catch(err => console.log(\"problem\"));"}, test: "await wait(100);\neq(logs, [\"problem\"]);" },
  { id: "q-ajax-14", ch: "ajax", lvl: 3, q: [
      "What is printed?",
      "    Promise.reject(\"x\")",
      "      .then(() => console.log(\"A\"))",
      "      .catch(() => console.log(\"B\"))",
      "      .then(() => console.log(\"C\"));" ], o: [
      "`A, B, C`",
      "`B`",
      "`B, C`",
      "`B, A, C`" ], a: [2], e: [
      "The promise is rejected, so the first `then` is skipped and `catch` runs: B.",
      "After `catch` has handled the error, the chain goes on normally, so the last `then` runs too: C." ], doc: "c10", p: 68, run: {"js":"Promise.reject(\"x\")\n  .then(() => console.log(\"A\"))\n  .catch(() => console.log(\"B\"))\n  .then(() => console.log(\"C\"));"}, test: "await wait(50);\neq(logs.join(', '), \"B, C\");" },
  { id: "q-ajax-15", ch: "ajax", lvl: 1, q: [
      "In which state is the promise `p` right after this line?",
      "    const p = fetch(\"film.json\");" ], o: [
      "loading",
      "fulfilled",
      "pending",
      "rejected" ], a: [2], e: [
      "The request has only started, so the promise waits: **pending**. When the answer comes it becomes fulfilled, and if the request fails it becomes rejected.",
      "`loading` is not a state of a promise." ], doc: "c10", p: 66, run: {"js":"const p = fetch(\"film.json\");","files":{"film.json":"{}"}}, test: "const r = await Promise.race([p.then(() => \"settled\", () => \"settled\"), Promise.resolve(\"pending\")]);\neq(r, \"pending\");" },
  { id: "q-ajax-16", ch: "ajax", lvl: 2, q: [
      "What is printed?",
      "    const p = new Promise((resolve, reject) => {",
      "      resolve(\"one\");",
      "      reject(\"two\");",
      "      resolve(\"three\");",
      "    });",
      "    p.then(v => console.log(\"ok \" + v), e => console.log(\"bad \" + e));" ], o: [
      "`bad two`",
      "`ok three`",
      "`ok one`",
      "`ok one, bad two, ok three`" ], a: [2], e: [
      "A promise changes its state only once. The first call decides, and the later calls of `resolve` and `reject` are ignored.",
      "The first argument of `then` is for success and the second for failure, so only one of them runs." ], doc: "c10", p: 66, run: {"js":"const p = new Promise((resolve, reject) => {\n  resolve(\"one\");\n  reject(\"two\");\n  resolve(\"three\");\n});\np.then(v => console.log(\"ok \" + v), e => console.log(\"bad \" + e));"}, test: "await wait(50);\neq(logs.join(', '), \"ok one\");" },
  { id: "q-ajax-17", ch: "ajax", lvl: 2, q: [
      "`data` was read from this file. Which expression gives a random **text** of a quote?",
      "    {",
      "      \"quotes\": [",
      "        { \"character\": \"Cooper\", \"quote\": \"Damn good coffee\" },",
      "        { \"character\": \"Log Lady\", \"quote\": \"The owls are not what they seem\" }",
      "      ]",
      "    }" ], o: [
      "`data.quotes[Math.floor(Math.random() * data.length)].quote`",
      "`data.quotes[Math.floor(Math.random() * data.quotes.length)]`",
      "`data[Math.floor(Math.random() * data.length)].quote`",
      "`data.quotes[Math.floor(Math.random() * data.quotes.length)].quote`" ], a: [3], e: [
      "The array is inside the object, under `quotes`, so both the element and the `length` must be taken from `data.quotes`. Then `.quote` gives the text.",
      "`data` is an object, so `data.length` is `undefined` and the index becomes `NaN`. Without `.quote` at the end you get the whole object, with the character too." ], like: "Exam 28 January 2025, 10", doc: "c10", p: 38, run: {"js":"const data = JSON.parse('{ \"quotes\": [ { \"character\": \"Cooper\", \"quote\": \"Damn good coffee\" }, { \"character\": \"Log Lady\", \"quote\": \"The owls are not what they seem\" } ] }');\nconst pick = () => data.quotes[Math.floor(Math.random() * data.quotes.length)].quote;"}, test: "Math.random = () => 0;\neq(pick(), \"Damn good coffee\");\nMath.random = () => 0.99;\neq(pick(), \"The owls are not what they seem\");" },
  { id: "q-ajax-18", ch: "ajax", lvl: 2, q: [
      "Every click on the TV should show another random film. What does this code do?",
      "    fetch(\"zap.json\")",
      "      .then(r => r.json())",
      "      .then(films => {",
      "        const i = Math.floor(Math.random() * films.length);",
      "        tv.addEventListener(\"click\", () => {",
      "          out.textContent = films[i].title;",
      "        });",
      "      });" ], o: [
      "Every click shows the same film, until the page is loaded again",
      "Every click shows a film chosen at random again",
      "No click shows a film, because `films` is lost after `then` ends",
      "The first click shows nothing, and the next ones show random films" ], a: [0], e: [
      "The random number is computed once, when the file arrives. The handler uses the same `i` at every click.",
      "Move the line with `Math.random` into the click handler. `films` is not lost: the handler keeps using it, so one `fetch` is enough." ], like: "Exam 7 June 2024, 10", doc: "c10", p: 59, run: {"html":"<button id=\"tv\">TV</button>\n<p id=\"out\"></p>","js":"const tv = document.getElementById(\"tv\"), out = document.getElementById(\"out\");\nfetch(\"zap.json\")\n  .then(r => r.json())\n  .then(films => {\n    const i = Math.floor(Math.random() * films.length);\n    tv.addEventListener(\"click\", () => {\n      out.textContent = films[i].title;\n    });\n  });","files":{"zap.json":"[{ \"title\": \"a\" }, { \"title\": \"b\" }, { \"title\": \"c\" }, { \"title\": \"d\" }, { \"title\": \"e\" }, { \"title\": \"f\" }, { \"title\": \"g\" }, { \"title\": \"h\" }]"}}, test: "await wait(100);\nconst seen = new Set();\nfor (let k = 0; k < 40; k++) { click(\"#tv\"); seen.add(text(\"#out\")); }\neq(seen.size, 1);\nassert(!seen.has(\"\"), \"nothing is shown\");" },
  { id: "q-ajax-19", ch: "ajax", lvl: 1, q: [
      "The function runs at every click and must show only the **newest** match. The user clicks 3 times. What is in `out`?",
      "    function showMatch(m) {",
      "      const p = document.createElement(\"p\");",
      "      p.textContent = m.date;",
      "      out.appendChild(p);",
      "    }" ], o: [
      "One paragraph, with the newest match",
      "One paragraph, with the first match",
      "Three paragraphs, the newest one at the bottom",
      "Three paragraphs, the newest one at the top" ], a: [2], e: [
      "`appendChild` adds a new paragraph after the old ones, and nothing removes the old ones.",
      "To show only the newest, empty the place first with `out.innerHTML = \"\";`, or change the text of one paragraph that is always there." ], like: "Exam 27 January 2025, 10", doc: "c10", p: 43, run: {"html":"<div id=\"out\"></div>","js":"const out = document.getElementById(\"out\");\nfunction showMatch(m) {\n  const p = document.createElement(\"p\");\n  p.textContent = m.date;\n  out.appendChild(p);\n}\n[\"1 May\", \"2 May\", \"3 May\"].forEach(d => showMatch({ date: d }));"}, test: "eq($$(\"#out p\").map(p => p.textContent), [\"1 May\", \"2 May\", \"3 May\"]);" },
  { id: "q-ajax-20", ch: "ajax", lvl: 1, q: [
      "With `XMLHttpRequest`, which condition means that the answer has arrived completely **and** the request was successful?",
      "    xhr.onreadystatechange = function () {",
      "      if ( ??? ) show(xhr.responseText);",
      "    };" ], o: [
      "`xhr.readyState === 4 || xhr.status === 200`",
      "`xhr.readyState === 200 && xhr.status === 4`",
      "`xhr.readyState === 4 && xhr.status === 200`",
      "`xhr.readyState === 1 && xhr.status === 200`" ], a: [2], e: [
      "`readyState` goes from 0 to 4, and 4 means finished. `status` is the HTTP code of the answer, and 200 means OK.",
      "With `||` the text would also be shown for a finished 404, and too early, while the answer is still arriving (state 2 or 3 with status 200)." ], doc: "c10", p: 48 },
  { id: "q-ajax-21", ch: "ajax", lvl: 2, q: [
      "The file contains `{ \"title\": \"Zap\", \"year\": 1999 }`. Which line shows `Zap`?",
      "    xhr.onload = function () {",
      "      // ???",
      "    };" ], o: [
      "`show(JSON.stringify(xhr.responseText).title);`",
      "`show(xhr.responseText.title);`",
      "`show(JSON.parse(xhr.responseText).title);`",
      "`show(xhr.responseText.json().title);`" ], a: [2], e: [
      "`responseText` is always a string. `JSON.parse` makes an object from it, and the object has a `title`.",
      "A string has no property `title`, so `xhr.responseText.title` is `undefined`. `stringify` goes in the other direction and gives a string again. The method `json()` belongs to the Response of `fetch`." ], like: "Lab 10, exercise 5", doc: "c10", p: 50, run: {"js":"let shown = \"nothing\";\nfunction show(x) { shown = x; }\nconst xhr = new XMLHttpRequest();\nxhr.onload = function () {\n  show(JSON.parse(xhr.responseText).title);\n};\nxhr.open(\"GET\", \"film.json\");\nxhr.send();","files":{"film.json":"{ \"title\": \"Zap\", \"year\": 1999 }"}}, test: "await wait(200);\neq(shown, \"Zap\");" },
  { id: "q-ajax-22", ch: "ajax", lvl: 1, q: [
      "What is the main advantage of AJAX for a web page?" ], o: [
      "It can get data and change a part of the page without loading the whole page again",
      "It can read the files on the user's computer without asking for permission",
      "It can run JavaScript on the server, so the browser has less work to do",
      "It can show the page before the browser has received any HTML from the server" ], a: [0], e: [
      "AJAX means asking the server for data from JavaScript (`XMLHttpRequest` or `fetch`) while the page stays open, and then changing only what is needed with the DOM.",
      "The script still runs in the browser, and it has no free access to the user's files." ], doc: "c10", p: 43 },
  { id: "q-ajax-23", ch: "ajax", lvl: 2, q: [
      "What is printed?",
      "    const text = \"<film><title>Zap</title></film>\";",
      "    const doc = new DOMParser().parseFromString(text, \"text/xml\");",
      "    const t = doc.getElementsByTagName(\"title\")[0];",
      "    console.log(t.nodeValue);",
      "    console.log(t.childNodes[0].nodeValue);" ], o: [
      "`Zap, null`",
      "`title, Zap`",
      "`Zap, Zap`",
      "`null, Zap`" ], a: [3], e: [
      "The text is not the value of the element. It is in a separate text node, the first child of `<title>`. The `nodeValue` of an element is always `null`.",
      "`t.textContent` is a shorter way to get `Zap`. The name `title` would be in `nodeName`." ], doc: "c10", p: 26, run: {"js":"const text = \"<film><title>Zap</title></film>\";\nconst doc = new DOMParser().parseFromString(text, \"text/xml\");\nconst t = doc.getElementsByTagName(\"title\")[0];\nconsole.log(t.nodeValue);\nconsole.log(t.childNodes[0].nodeValue);"}, test: "await wait(30);\neq(logs.join(', '), \"null, Zap\");" },
  { id: "q-ajax-24", ch: "ajax", lvl: 1, q: [
      "Which text is a correct XML document?" ], o: [
      "`<film><title>Zap</title><year>1999</film></year>`",
      "`<film><title>Zap</Title><year>1999</year></film>`",
      "`<title>Zap</title><year>1999</year>`",
      "`<film><title>Zap</title><year>1999</year></film>`" ], a: [3], e: [
      "XML needs one root element, every tag closed, and correct nesting. You choose the names of the tags yourself.",
      "`</film></year>` closes `film` before `year`, which is wrong nesting. `<title>` and `</Title>` are different names, because XML is case sensitive. Without `<film>` around them there are two root elements." ], doc: "c10", p: 21, run: {"js":"const doc = new DOMParser().parseFromString(`<film><title>Zap</title><year>1999</year></film>`, \"text/xml\");\nconst errorsFound = doc.getElementsByTagName(\"parsererror\").length;\nconsole.log(errorsFound);"}, test: "eq(errorsFound, 0);" },
  { id: "q-ajax-25", ch: "ajax", lvl: 3, q: [
      "Which call sends the object `data` to the server as JSON?",
      "    const data = { name: \"Klara\" };" ], o: [
      "`fetch(\"/save\", { body: JSON.stringify(data) })`",
      "`fetch(\"/save\", { method: \"post\", body: JSON.parse(data) })`",
      "`fetch(\"/save\", { method: \"post\", body: JSON.stringify(data) })`",
      "`fetch(\"/save\", { method: \"post\", body: data })`" ], a: [2], e: [
      "The body must be text, so the object is changed to JSON with `stringify`. Usually you also add the header `Content-Type: application/json`.",
      "A plain object as body is sent as the text `[object Object]`. `JSON.parse` goes in the wrong direction and throws an error here. Without `method` the request is a GET, and a GET request may not have a body." ], doc: "c10", p: 75, run: {"js":"const data = { name: \"Klara\" };\nlet sent = null;\nwindow.fetch = (url, options) => {          // instead of a server: look at the request\n  const request = new Request(\"https://example.com\" + url, options);\n  request.text().then(body => { sent = request.method + \" \" + body; });\n};\nfetch(\"/save\", { method: \"post\", body: JSON.stringify(data) });"}, test: "await wait(100);\neq(sent, 'POST {\"name\":\"Klara\"}');" },
  { id: "q-ajax-26", ch: "ajax", lvl: 2, q: [
      "A student opens `lodge.html` with a double click, so the address starts with `file://`. The page is shown, but `fetch(\"quotes.json\")` fails. What is the right solution?" ], o: [
      "Give the whole path in the call, for example `fetch(\"file:///home/ana/quotes.json\")`",
      "Start a local server (`python3 -m http.server 5000`) and open the page at `http://localhost:5000/`",
      "Put the `<script>` at the end of `<body>`, so that the file is loaded before the script",
      "Rename the file to `quotes.js`, because `fetch` cannot read files with the ending `.json`" ], a: [1], e: [
      "For safety, browsers do not let a page from `file://` read other files with `fetch`. With a local server both the page and the file come over `http://` from the same place.",
      "The whole path is still a `file://` address, so it is blocked too. The ending of the file and the place of the script do not matter for this problem." ], like: "Exam 28 January 2025, 10", doc: "c10", p: 71 },
  { id: "q-ajax-27", ch: "ajax", lvl: 3, q: [
      "The file exists and contains `{ \"films\": [] }`. What is printed?",
      "    fetch(\"zap.json\")",
      "      .then(r => r.json())",
      "      .then(d => console.log(d.films[0].title))",
      "      .catch(e => console.log(\"error: \" + e.name));" ], o: [
      "`error: SyntaxError`",
      "`undefined`",
      "`error: TypeError`",
      "`null`" ], a: [2], e: [
      "The array is empty, so `d.films[0]` is `undefined`, and reading `.title` of `undefined` throws a TypeError.",
      "`catch` at the end of the chain gets **every** error from the steps before it, also the mistakes in your own code, not only network problems. The JSON text itself is correct, so there is no SyntaxError." ], doc: "c10", p: 68, run: {"js":"fetch(\"zap.json\")\n  .then(r => r.json())\n  .then(d => console.log(d.films[0].title))\n  .catch(e => console.log(\"error: \" + e.name));","files":{"zap.json":"{ \"films\": [] }"}}, test: "await wait(150);\neq(logs.join(', '), \"error: TypeError\");" },
  { id: "q-ajax-28", ch: "ajax", lvl: 1, q: [
      "What is printed?",
      "    Promise.resolve(2)",
      "      .then(x => x + 1)",
      "      .then(x => x * 2)",
      "      .then(x => console.log(x));" ], o: [
      "`6`",
      "`2`",
      "`4`",
      "`3`" ], a: [0], e: [
      "The value returned by one `then` is what the next one receives: 2, then 3, then 6." ], doc: "c10", p: 69, run: {"js":"Promise.resolve(2)\n  .then(x => x + 1)\n  .then(x => x * 2)\n  .then(x => console.log(x));"}, test: "await wait(50);\neq(logs.join(', '), \"6\");" },
  { id: "q-ajax-29", ch: "ajax", lvl: 2, q: [
      "`film` is an object read from a JSON file. Which loops print all its **values**?",
      "    const film = { \"title\": \"Zap\", \"year\": 1999 };" ], o: [
      "for (const k in film) console.log(film.k);",
      "for (const k in film) console.log(film[k]);",
      "Object.keys(film).forEach(k => console.log(film[k]));",
      "for (const v of film) console.log(v);",
      "film.forEach(v => console.log(v));" ], a: [1,2], e: [
      "`for...in` and `Object.keys` give the names of the properties, and `film[k]` gives the value for each name.",
      "`film.k` looks for a property that is really called `k`, so it prints `undefined`. A plain object is not a list: `for...of` throws a TypeError, and there is no `film.forEach`." ], doc: "c10", p: 33, run: {"js":"const film = { \"title\": \"Zap\", \"year\": 1999 };\nfor (const k in film) console.log(film[k]);"}, test: "eq(logs, [\"Zap\", \"1999\"]);" },
  { id: "q-draw-01", ch: "draw", lvl: 1, q: [
      "A rectangle is drawn on a canvas of 200 x 200. Which point is its bottom right corner?",
      "    ctx.fillRect(10, 20, 50, 30);" ], o: [
      "(60, -10)",
      "(60, 50)",
      "(40, 20)",
      "(50, 30)" ], a: [1], e: [
      "The arguments are x, y, **width, height**. The point (0, 0) is the top left corner of the canvas and y grows downwards, so the corner is (10 + 50, 20 + 30).",
      "(50, 30) would be right if the last two numbers were a point." ], doc: "c11", p: 7, run: {"html":"<canvas id=\"c\" width=\"200\" height=\"200\"></canvas>","js":"const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.fillRect(10, 20, 50, 30);"}, test: "const a = (x, y) => ctx.getImageData(x, y, 1, 1).data[3] > 0;\neq([a(10, 20), a(59, 49), a(60, 49), a(59, 50)], [true, true, false, false]);" },
  { id: "q-draw-02", ch: "draw", lvl: 1, q: [
      "Which line, between `beginPath()` and `fill()`, gives a full disc with the centre (50, 50) and the radius 20?" ], o: [
      "`ctx.arc(50, 50, 20, 0, 2 * Math.PI);`",
      "`ctx.arc(50, 50, 20, 0, Math.PI);`",
      "`ctx.circle(50, 50, 20);`",
      "`ctx.arc(50, 50, 0, 2 * Math.PI, 20);`" ], a: [0], e: [
      "The order is: centre x, centre y, radius, start angle, end angle. Angles are in radians, and a full turn is `2 * Math.PI`.",
      "`Math.PI` is half a turn, so you get only half of the disc. In `arc(50, 50, 0, ...)` the radius is 0. The canvas has no method `circle`." ], like: "Model exam 2023, 6", doc: "c11", p: 14, run: {"html":"<canvas id=\"c\" width=\"100\" height=\"100\"></canvas>","js":"const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.beginPath();\nctx.arc(50, 50, 20, 0, 2 * Math.PI);\nctx.fill();"}, test: "const a = (x, y) => ctx.getImageData(x, y, 1, 1).data[3] > 0;\neq([a(50, 50), a(50, 33), a(50, 67), a(50, 25), a(50, 75)], [true, true, true, false, false]);" },
  { id: "q-draw-03", ch: "draw", lvl: 3, q: [
      "Which colours do the two discs have at the end?",
      "    ctx.arc(30, 30, 20, 0, 2 * Math.PI);",
      "    ctx.fillStyle = \"red\";",
      "    ctx.fill();",
      "    ctx.arc(120, 30, 20, 0, 2 * Math.PI);",
      "    ctx.fillStyle = \"blue\";",
      "    ctx.fill();" ], o: [
      "The left one is red and the right one is blue",
      "The left one is blue and the right one is red",
      "Both are red",
      "Both are blue" ], a: [3], e: [
      "Without `beginPath()`, the second arc is added to the **same** path. The second `fill` paints the whole path, so also the first disc, with blue.",
      "Call `ctx.beginPath()` before each figure. Then the left disc stays red." ], doc: "c11", p: 11, run: {"html":"<canvas id=\"c\" width=\"200\" height=\"100\"></canvas>","js":"const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.arc(30, 30, 20, 0, 2 * Math.PI);\nctx.fillStyle = \"red\";\nctx.fill();\nctx.arc(120, 30, 20, 0, 2 * Math.PI);\nctx.fillStyle = \"blue\";\nctx.fill();"}, test: "const c = (x, y) => [...ctx.getImageData(x, y, 1, 1).data];\neq([c(30, 20), c(120, 30)], [[0, 0, 255, 255], [0, 0, 255, 255]]);" },
  { id: "q-draw-04", ch: "draw", lvl: 1, q: [
      "What does the user see?",
      "    ctx.beginPath();",
      "    ctx.moveTo(10, 10);",
      "    ctx.lineTo(90, 10);",
      "    ctx.lineTo(90, 90);" ], o: [
      "Two black lines",
      "A black triangle",
      "Nothing",
      "Two white lines" ], a: [2], e: [
      "`moveTo` and `lineTo` only describe the path. It becomes visible when you call `stroke()` for the outline or `fill()` for the inside." ], doc: "c11", p: 11, run: {"html":"<canvas id=\"c\" width=\"100\" height=\"100\"></canvas>","js":"const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.beginPath();\nctx.moveTo(10, 10);\nctx.lineTo(90, 10);\nctx.lineTo(90, 90);"}, test: "eq(ctx.getImageData(0, 0, 100, 100).data.some(v => v > 0), false);" },
  { id: "q-draw-05", ch: "draw", lvl: 2, q: [
      "Which colours do the two squares have?",
      "    const ctx = canvas.getContext(\"2d\");",
      "    ctx.fillRect(0, 0, 40, 40);",
      "    ctx.fillStyle = \"red\";",
      "    ctx.fillRect(50, 0, 40, 40);" ], o: [
      "The first is black, the second is red",
      "The first is red, the second is black",
      "The first is transparent, the second is red",
      "Both are red" ], a: [0], e: [
      "`fillStyle` is used for the figures drawn **after** it is set. What is already on the canvas does not change. The default colour is black." ], doc: "c11", p: 20, run: {"html":"<canvas id=\"c\" width=\"100\" height=\"100\"></canvas>","js":"const canvas = document.getElementById(\"c\");\nconst ctx = canvas.getContext(\"2d\");\nctx.fillRect(0, 0, 40, 40);\nctx.fillStyle = \"red\";\nctx.fillRect(50, 0, 40, 40);"}, test: "const c = (x, y) => [...ctx.getImageData(x, y, 1, 1).data];\neq([c(20, 20), c(70, 20)], [[0, 0, 0, 255], [255, 0, 0, 255]]);" },
  { id: "q-draw-06", ch: "draw", lvl: 2, q: [
      "`disc(r, color)` draws a filled disc of radius `r`, always with the same centre, and `eight()` writes a black 8 at that centre. Which order gives a black ball with a white circle inside and the 8 in the middle?" ], o: [
      "eight();\ndisc(35, \"white\");\ndisc(80, \"black\");",
      "disc(35, \"white\");\ndisc(80, \"black\");\neight();",
      "disc(80, \"black\");\neight();\ndisc(35, \"white\");",
      "disc(80, \"black\");\ndisc(35, \"white\");\neight();" ], a: [3], e: [
      "A canvas works like paint: what is drawn later covers what is under it. So go from the back to the front: the big disc, the small one, the text.",
      "When the black disc comes after the white one, it covers it completely. When the white disc is drawn after the 8, it covers the 8." ], like: "Model exam 2023, 6", doc: "c11", p: 14, run: {"html":"<canvas id=\"c\" width=\"200\" height=\"200\"></canvas>","js":"const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.font = \"30px sans-serif\";\nctx.textBaseline = \"alphabetic\";\nfunction disc(r, color) {\n  ctx.fillStyle = color;\n  ctx.beginPath();\n  ctx.arc(100, 100, r, 0, 2 * Math.PI);\n  ctx.fill();\n}\nfunction eight() {\n  ctx.fillStyle = \"black\";\n  ctx.fillText(\"8\", 92, 110);\n}\ndisc(80, \"black\");\ndisc(35, \"white\");\neight();"}, test: "const c = (x, y) => ctx.getImageData(x, y, 1, 1).data[0];\neq([c(100, 30), c(100, 70)], [0, 255]);\nconst mid = ctx.getImageData(90, 80, 30, 30).data;\nassert(mid.some((v, i) => i % 4 === 0 && v < 50), \"no text in the circle\");" },
  { id: "q-draw-07", ch: "draw", lvl: 3, q: [
      "How big does the square look on the screen?",
      "    #html",
      "    <canvas id=\"c\"></canvas>",
      "    #css",
      "    canvas { width: 600px; height: 300px; }",
      "    #js",
      "    const ctx = document.getElementById(\"c\").getContext(\"2d\");",
      "    ctx.fillRect(0, 0, 50, 50);" ], o: [
      "100px x 50px",
      "50px x 50px",
      "25px x 25px",
      "100px x 100px" ], a: [3], e: [
      "Without the attributes `width` and `height`, the drawing area is 300 x 150 units. CSS only stretches the finished picture, here two times in both directions.",
      "Set the size with the attributes of `<canvas>`, so that one unit is one pixel." ], doc: "c11", p: 3, run: {"html":"<canvas id=\"c\"></canvas>","css":"canvas { width: 600px; height: 300px; }","js":"const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.fillRect(0, 0, 50, 50);"}, test: "const cv = $(\"#c\"), b = box(cv);\neq([cv.width, cv.height], [300, 150]);\neq([50 * b.width / cv.width, 50 * b.height / cv.height], [100, 100]);" },
  { id: "q-draw-08", ch: "draw", lvl: 2, q: [
      "A ball must move over the canvas, but it leaves a long trail behind it. What is missing in `step`?",
      "    function step() {",
      "      x += 2;",
      "      ctx.beginPath();",
      "      ctx.arc(x, 50, 10, 0, 2 * Math.PI);",
      "      ctx.fill();",
      "    }",
      "    setInterval(step, 20);" ], o: [
      "`ctx.clearRect(0, 0, canvas.width, canvas.height);` at the beginning",
      "`ctx.clearRect(0, 0, canvas.width, canvas.height);` at the end",
      "`ctx.closePath();` after the line with `arc`",
      "`clearInterval(step);` at the beginning" ], a: [0], e: [
      "The canvas keeps everything that was drawn. For an animation, clear the old picture first and then draw the new one.",
      "If you clear at the end, the new ball is deleted at once and you see nothing. `closePath` only joins the end of the path to its start. `clearInterval` is about timers." ], doc: "c11", p: 37, run: {"html":"<canvas id=\"c\" width=\"300\" height=\"100\"></canvas>","js":"const canvas = document.getElementById(\"c\");\nconst ctx = canvas.getContext(\"2d\");\nlet x = 10;\nfunction step() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  x += 2;\n  ctx.beginPath();\n  ctx.arc(x, 50, 10, 0, 2 * Math.PI);\n  ctx.fill();\n}\nsetInterval(step, 20);"}, test: "for (let i = 0; i < 40; i++) step();\nconst a = p => ctx.getImageData(p, 50, 1, 1).data[3] > 0;\neq([a(20), a(x)], [false, true]);" },
  { id: "q-draw-09", ch: "draw", lvl: 2, q: [
      "Which elements, inside `<svg width=\"100\" height=\"100\">`, draw a disc with the centre (50, 50) and the radius 40?" ], o: [
      "`<circle cx=\"50\" cy=\"50\" r=\"40\" />`",
      "`<circle cx=\"10\" cy=\"10\" r=\"40\" />`",
      "`<arc cx=\"50\" cy=\"50\" r=\"40\" />`",
      "`<ellipse cx=\"50\" cy=\"50\" rx=\"40\" ry=\"40\" />`",
      "`<circle x=\"50\" y=\"50\" radius=\"40\" />`" ], a: [0,3], e: [
      "In SVG a circle has the attributes `cx`, `cy` (the centre) and `r`. An ellipse with two equal radii is a circle too.",
      "Unknown attributes such as `radius` are ignored, so `r` stays 0 and nothing is drawn. `cx` and `cy` are the centre, not the top left corner. SVG has no element `<arc>`." ], doc: "c11", p: 7, run: {"html":"<svg width=\"100\" height=\"100\"><circle cx=\"50\" cy=\"50\" r=\"40\" /></svg>"}, test: "const e = $(\"svg\").firstElementChild;\nassert(e.getBBox, \"not an SVG shape\");\nconst b = e.getBBox();\neq([b.x, b.y, b.width, b.height].map(Math.round), [10, 10, 80, 80]);" },
  { id: "q-draw-10", ch: "draw", lvl: 2, q: [
      "A drawing has a rose, and only a click on the rose must do something. Which statement is right?" ], o: [
      "In both, every drawn figure is an element of the page and can have its own click handler",
      "In SVG the rose can have its own click handler. In canvas you must compare the coordinates of the click with its place",
      "In canvas the rose can have its own click handler. In SVG you must compare the coordinates of the click with its place",
      "In both, only the whole drawing can receive clicks, so you must always compare coordinates" ], a: [1], e: [
      "Every SVG shape is an element of the DOM, so you can select it, style it and add handlers.",
      "A canvas is one single element with coloured pixels. It does not remember the figures. (Another way is to put an `<img>` with the rose over the canvas.)" ], like: "Exam 28 January 2025, 10", doc: "c11", p: 4, run: {"html":"<svg width=\"100\" height=\"50\"><circle id=\"rose\" cx=\"25\" cy=\"25\" r=\"20\" /><circle cx=\"75\" cy=\"25\" r=\"20\" /></svg>\n<canvas id=\"c\" width=\"100\" height=\"50\"></canvas>","js":"document.getElementById(\"rose\").addEventListener(\"click\", () => console.log(\"rose\"));\nconst ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.arc(25, 25, 20, 0, 2 * Math.PI);\nctx.fill();"}, test: "click(\"#rose\"); click(\"svg circle:last-child\");\neq(logs, [\"rose\"]);\neq($(\"#c\").children.length, 0);" },
  { id: "q-draw-11", ch: "draw", lvl: 3, q: [
      "Where is the top left corner of the second square?",
      "    ctx.translate(50, 0);",
      "    ctx.fillRect(0, 0, 10, 10);",
      "    ctx.translate(50, 20);",
      "    ctx.fillRect(0, 0, 10, 10);" ], o: [
      "(50, 0)",
      "(0, 0)",
      "(50, 20)",
      "(100, 20)" ], a: [3], e: [
      "`translate` moves the origin from where it is **now**, so the moves add up: 50 + 50 on x and 0 + 20 on y.",
      "To start again from the real corner, put `ctx.save()` before the first `translate` and `ctx.restore()` after the first square. Then it would be (50, 20)." ], doc: "c11", p: 33, run: {"html":"<canvas id=\"c\" width=\"200\" height=\"100\"></canvas>","js":"const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.translate(50, 0);\nctx.fillRect(0, 0, 10, 10);\nctx.translate(50, 20);\nctx.fillRect(0, 0, 10, 10);"}, test: "const a = (x, y) => ctx.getImageData(x, y, 1, 1).data[3] > 0;\neq([a(100, 20), a(109, 29), a(99, 20), a(100, 19), a(55, 25)], [true, true, false, false, false]);" }
]);
