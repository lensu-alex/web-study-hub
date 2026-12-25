window.WEB_TITLES = window.WEB_TITLES || {};
window.WEB_NOTES = window.WEB_NOTES || {};
window.WEB_TITLES.c6 = Object.assign(window.WEB_TITLES.c6 || {}, {
  1: "JavaScript: title slide",
  2: "A short history of JavaScript",
  3: "What kind of language it is",
  4: "Interpreted, client side, single-threaded, dynamic",
  5: "Books",
  6: "JavaScript and the DOM",
  7: "Elements become objects",
  8: "The style property",
  9: "JavaScript inside the page",
  10: "External files, defer and async",
  11: "Names, separators, comments",
  12: "Where to try code",
  13: "alert and prompt",
  14: "Demo: adding two answers from prompt",
  15: "Demo: a sum with a loop",
  16: "Data types",
  17: "Instructions",
  18: "Functions",
  19: "Dynamic types and conversion",
  20: "Where a variable is visible",
  21: "Giving a first value",
  22: "var",
  23: "Demo: var and nested functions",
  24: "let",
  25: "Demo: let in a block",
  26: "Demo: the letTest function",
  27: "const",
  28: "typeof",
  29: "Demo: one variable, three types",
  30: "Scope",
  31: "Demo: scopes inside each other",
  32: "Hoisting",
  33: "Hoisting: the example",
  34: "Numbers and their conversion",
  35: "The Math object",
  36: "Booleans, truthy and falsy",
  37: "Strings and their methods",
  38: "Joining and reading characters",
  39: "undefined and null",
  40: "Objects",
  41: "An object with a method",
  42: "Values are copied, objects are shared",
  43: "Way 1: object literal",
  44: "Way 2: new Object()",
  45: "Way 3: a constructor function",
  46: "Infinity, NaN, undefined",
  47: "Converting functions",
  48: "Predefined objects",
  49: "Demo: new Number and Date",
  50: "Arrays: the basic methods",
  51: "split, reverse, join",
  52: "Calling with more or fewer arguments",
  53: "The arguments object",
  54: "Demo: arguments by index",
  55: "Demo: a sum of all arguments",
  56: "Function expressions and arrow functions",
  57: "map",
  58: "map with thisValue",
  59: "forEach",
  60: "Demo: forEach",
  61: "filter",
  62: "Demo: filter",
  63: "reduce",
  64: "Demo: reduce as a sum",
  65: "Chaining array methods",
  66: "What about classes?",
  67: "Questions"
});
window.WEB_NOTES.c6 = Object.assign(window.WEB_NOTES.c6 || {}, {
  1: [
    "Title slide. This lecture is the language itself: types, variables, functions, arrays, objects. Using it to change a page (the DOM) comes in lecture 7."
  ],
  2: [
    "JavaScript was written in 1995 by Brendan Eich at Netscape, as a small language for making pages react to the user.",
    "**ECMAScript** is the name of the standard (the official description). JavaScript is the language that browsers build from it. In practice the two words mean the same thing.",
    "A new edition comes out every June. The slide calls ECMAScript 2027 current, but that edition is due in June 2027. The one published in June 2026 is ECMAScript 2026.",
    "- The big jump was **ES6 = ECMAScript 2015**: `let`, `const`, arrow functions, classes, template literals, promises.",
    "! JavaScript has nothing to do with Java. Only the name is similar."
  ],
  3: [
    "A **paradigm** is a style of writing programs. JavaScript allows several, so you will meet all of these:",
    "- **imperative**: step by step, with `for` and `if`",
    "- **functional**: functions are values that you hand to other functions, as in `list.map(double)`",
    "- **object-oriented, prototype-based**: an object can borrow properties from another object, called its prototype (lecture 10)",
    "- **event-based**: \"when the user clicks, run this function\" (lecture 8)",
    "\"Scripting\" means that the code controls something that already exists, here the browser and the page."
  ],
  4: [
    "- **Interpreted**: you do not compile anything yourself. You save the file and reload the page. (Inside, modern browsers do compile the code while it runs, to make it fast.)",
    "- **Client side**: the code runs in the visitor's browser, not on the server. So everyone can read it: never put a password in it.",
    "- **Single-threaded**: one thing at a time. While a long loop runs, the page is frozen and clicks wait.",
    "- **Dynamic**: a variable has no fixed type, and types are checked while the program runs.",
    "Errors therefore appear only when the bad line is reached:",
    "    console.log(\"start\");",
    "    missing();            // ReferenceError, only now",
    "    console.log(\"end\");   // never runs",
    "! JavaScript can also run outside the browser, for example in Node.js. This course uses the browser."
  ],
  5: [
    "Two reference books. For quick questions, developer.mozilla.org (MDN) is the usual place to look things up."
  ],
  6: [
    "When the browser reads HTML it builds a tree of objects in memory: the **DOM** (Document Object Model). `html` is at the root, `head` and `body` are its children, and so on.",
    "JavaScript never edits the HTML file. It changes the tree, and the browser redraws the page from it.",
    "    document.body.style.background = \"gold\";",
    "    // the page turns yellow, the .html file on the disk is the same",
    "Reload the page and the change is gone, because the tree is built again from the file."
  ],
  7: [
    "Each HTML element is one JavaScript object, and its attributes are properties of that object. `document.getElementById(\"identif\")` gives you the object of the element with that id.",
    "    <img id=\"pic\" src=\"photo.png\">",
    "    const ob = document.getElementById(\"pic\");",
    "    ob.src = \"other.png\";   // the picture changes",
    "! The attribute `class` is called `className` in JavaScript, because `class` is a reserved word of the language.",
    "Trap: `getElementById` takes the id **without** `#`. If no element has the id you get `null`, and `null.src` is a TypeError.",
    "A small detail: `ob.src` gives back the full address (`https://site/photo.png`), not only the text you wrote."
  ],
  8: [
    "`ob.style` is an object with one property per CSS property. A CSS name with a hyphen is written in **camelCase**: drop the hyphen and write the next letter as a capital.",
    "- `text-align` becomes `textAlign`",
    "- `background-color` becomes `backgroundColor`",
    "- `font-size` becomes `fontSize`",
    "Why? `ob.style.text-align` would be read as \"`ob.style.text` minus `align`\".",
    "Values are strings, with the unit: `ob.style.width = \"200px\"`. Writing `= 200` does nothing.",
    "! `ob.style` shows only what is in the `style` attribute (inline style). It does not show rules from a CSS file."
  ],
  9: [
    "Code goes between `<script>` and `<\/script>`. `type=\"text/javascript\"` is the default, so today you write only `<script>`.",
    "A script runs at the moment the browser reaches it. In the `head` the body does not exist yet:",
    "    <head><script>",
    "      document.getElementById(\"t\").textContent = \"Hi\";  // TypeError: it is null",
    "    <\/script></head>",
    "    <body><p id=\"t\"></p></body>",
    "! A script that uses elements goes at the end of `body`, or in an external file with `defer`.",
    "The slide calls this \"inline\". Strictly, inline code is code in an attribute, such as `onclick=\"...\"`."
  ],
  10: [
    "An external file keeps the code apart from the HTML, and several pages can share it. `<script src=\"...\">` needs its closing tag, and any code written between the tags is ignored.",
    "- no attribute: the browser stops reading the page, downloads and runs the script, then goes on",
    "- `defer`: it downloads in parallel and runs **after the whole HTML has been read**. Deferred scripts run in the order in which they are written",
    "- `async`: it downloads in parallel and runs **as soon as it arrives**, in any order",
    "! Usual choice: `<script src=\"app.js\" defer><\/script>` in the `head`.",
    "More exact than the slide: `defer` waits until the HTML is parsed, not until pictures and styles have loaded."
  ],
  11: [
    "**Case sensitive**: `total` and `Total` are two different names. `getElementByID` does not exist (it is `getElementById`).",
    "A name may use letters, digits, `_` and `$`, and may not start with a digit. A hyphen is not allowed, since it means minus.",
    "- fine: `cat2`, `_count`, `$box`, `număr`",
    "- not allowed: `2cats`, `my-cat`, `class` (a reserved word)",
    "`;` ends an instruction. JavaScript often adds a missing one by itself, but not always as you expect:",
    "    function f() {",
    "      return        // a ; is added here",
    "        42;",
    "    }",
    "    f();            // undefined",
    "! Keep the value on the same line as `return`."
  ],
  12: [
    "In every browser: F12 (on a Mac: Cmd+Option+I) opens the developer tools. In the **Console** tab you can type JavaScript and see its messages and errors. In **Sources** you can stop at a line and look at the variables.",
    "`console.log(x)` writes a value to the console. It is the first tool for finding a mistake.",
    "On this site you can use the playground and the Run buttons instead."
  ],
  13: [
    "Both are methods of `window`, the object that represents the browser tab. You may leave `window.` out.",
    "- `alert(text)` shows a message. It returns `undefined`",
    "- `prompt(text, default)` asks for a text. It returns **a string**, or `null` if the user presses Cancel",
    "- `confirm(text)` (not on the slide) shows OK and Cancel, and returns `true` or `false`",
    "    const n = prompt(\"How many?\", \"3\");",
    "    typeof n;          // \"string\", even if the user typed 5",
    "! `prompt` never gives a number. Convert it: `Number(n)` or `parseInt(n, 10)`.",
    "All three stop the page until the user answers."
  ],
  14: [
    "The code on the slide is inside a comment (`/* ... */`), so nothing happens until you remove those marks.",
    "If the user types 2 and 3:",
    "- `typeof(x)` is `\"string\"`",
    "- `x + y` is `\"23\"`: with strings, `+` joins",
    "- `parseInt(x) + parseInt(y)` is `5`",
    "! This is a favourite question: \"the user enters 2 and 3, what is shown?\"",
    "`x - y` would give `-1`, because only `+` has the second meaning of joining strings."
  ],
  15: [
    "`sum(x)` adds the numbers from 1 while `i < x`. The last one added is `x - 1`, so `sum(4)` is 1 + 2 + 3 = **6**, not 10. Write `i <= x` to include x.",
    "Two other things to see here:",
    "- `sum` is called before the line where it is written. This works because function declarations are hoisted (slide 32)",
    "- `\"the sum is \" + 6` gives a string: the number is converted to text"
  ],
  16: [
    "A **primitive** is a simple value that cannot be changed from the inside. There are seven: `boolean`, `null`, `undefined`, `number`, `bigint`, `string`, `symbol`.",
    "Everything else is an **object**: `{}`, arrays, functions, dates.",
    "    typeof 3.5       // \"number\"",
    "    typeof \"a\"       // \"string\"",
    "    typeof [1, 2]    // \"object\"",
    "    typeof null      // \"object\"  (an old mistake that stays)",
    "    typeof alert     // \"function\"",
    "`bigint` holds whole numbers of any size and is written with an `n`: `10n`. A `symbol` is a unique key, and you will not need it here.",
    "! There is one type for all ordinary numbers. JavaScript has no separate `int` and `float`."
  ],
  17: [
    "They look as in C: `if (...) {...} else {...}`, `switch`, `while`, `do...while`, `for`, `break`, `continue`, `return`.",
    "One loop from modern JavaScript is very handy, because it goes over the values directly:",
    "    for (const day of [\"Mon\", \"Tue\"]) console.log(day);",
    "Traps:",
    "- `if (x = 5)` assigns 5 to x and is then true. A comparison needs `===`",
    "- `switch` compares with `===`, so `case 1` does not match the string `\"1\"`",
    "- without `break`, the next `case` runs too",
    "- `for...in` goes over **keys** (as strings), `for...of` goes over **values**"
  ],
  18: [
    "A function is a piece of code with a name that you can run many times. **Parameters** are the names in the definition. **Arguments** are the values you give in the call.",
    "    function area(w, h) {",
    "      return w * h;",
    "    }",
    "    area(2, 3);   // 6",
    "    area;         // the function itself, nothing runs",
    "! `area()` runs the function, `area` is only its value. You will need this difference for events.",
    "A function without `return` gives back `undefined`."
  ],
  19: [
    "**Dynamically typed**: the type belongs to the value, not to the variable. The same variable may hold a number now and a string later.",
    "Conversion happens by itself when an operator needs another type:",
    "    \"5\" * 2      // 10    * needs numbers",
    "    \"5\" + 2      // \"52\"  + with a string joins",
    "    if (\"0\") {}  // runs: a non-empty string counts as true",
    "There is a mistake on the slide: `color:black` without quotes means \"the variable `black`\", which gives a ReferenceError. It should be `color: \"black\"`."
  ],
  20: [
    "A variable declared in a function exists only there. A variable declared outside all functions is **global** and can be used everywhere. An inner function sees the variables of the outer one, never the other way round.",
    "    function f() { let a = 1; }",
    "    f();",
    "    console.log(a);   // ReferenceError: a is not defined",
    "Forgetting the declaration word (`count = 0`) quietly creates a global variable. That is a common source of strange bugs.",
    "! Write `\"use strict\";` as the first line of a script, and the forgotten declaration becomes a ReferenceError. Modules and classes are always strict.",
    "Reading a name that was never created is an error in both modes."
  ],
  21: [
    "To **initialize** is to give a value in the declaration itself.",
    "    let a;         // undefined",
    "    let b = 1, c;  // b is 1, c is undefined",
    "    const d;       // SyntaxError: a const needs a value",
    "`undefined` is not the same as \"does not exist\": `a` exists and has no value yet, while an undeclared name gives a ReferenceError."
  ],
  22: [
    "`var` is the old way to declare. Its scope is the whole **function**. Blocks such as `if` and `for` do not limit it:",
    "    if (true) { var x = 1; }",
    "    console.log(x);   // 1, x is visible outside the block",
    "It can also be declared twice without any error, which hides mistakes.",
    "! In new code use `const`, and `let` when the value must change. You need `var` to read older code and to answer exam questions."
  ],
  23: [
    "Follow the calls. `f()` creates its own `y` (1) and its own `x` (5). `g()` finds `y` in `f`, one level up, and makes it 2.",
    "- `console.log(y)` prints **2**",
    "- `console.log(x)` at the end prints **0**: the `x` inside `f` was another variable that only had the same name (it **shadows** the global one)",
    "- `z = 1` has no declaration word, so it creates a global `z`. The answer to \"error?\" is: no in normal mode, ReferenceError in strict mode",
    "How a name is looked up: in the function itself, then in the function around it, and so on up to the global scope. The first match wins."
  ],
  24: [
    "`let` has **block scope**: the variable exists only inside the nearest pair of curly brackets.",
    "    for (let i = 0; i < 3; i++) { }",
    "    console.log(i);   // ReferenceError",
    "Differences from `var`:",
    "- declaring the same name twice in the same block is a SyntaxError",
    "- you cannot use it before its line (ReferenceError)",
    "- in a `for` loop, every turn gets its own new variable"
  ],
  25: [
    "A pair of curly brackets alone is already a block. Inside it, `let g = 1` is a new variable that hides the outer `g`. After `}` it is gone, so `console.log(g)` prints **0**.",
    "What if the inner line were `var g = 1`? There is no function here, so it would be the same global `g`, and 1 would be printed. If it were `g = 1`, also 1.",
    "! `let x = ...` inside a block makes a new variable. `x = ...` changes the existing one."
  ],
  26: [
    "Two different variables, both called `x`: one belongs to the function, one to the `if` block. The output is **2**, then **1**.",
    "With `var` in both places there would be a single `x` for the whole function, and the output would be **2**, then **2**.",
    "! Compare these two versions until the difference is clear. It is the most typical `var`/`let` question."
  ],
  27: [
    "`const` has the same block scope as `let`, but the name cannot be given another value. It must get its value in the declaration.",
    "    const n = 1;",
    "    n = 2;               // TypeError: Assignment to constant variable.",
    "",
    "    const list = [1, 2];",
    "    list.push(3);        // allowed: [1, 2, 3]",
    "    list = [];           // TypeError",
    "! `const` locks the **name**, not the contents. An array or object in a `const` can still change inside.",
    "Good habit: write `const` everywhere, and change it to `let` only where you really assign again."
  ],
  28: [
    "`typeof x` gives the type **as a string**. It is an operator, so the parentheses are not needed.",
    "    typeof 42 === \"number\"      // true",
    "    typeof typeof 42            // \"string\"",
    "    typeof NaN                  // \"number\"",
    "`typeof` on a name that was never declared gives `\"undefined\"` and no error. Any other use of such a name is a ReferenceError.",
    "To find out if something is an array, use `Array.isArray(x)`. `typeof` only says `\"object\"`."
  ],
  29: [
    "The output is `number`, `string`, `boolean`, `undefined`. The type follows the value that is in `x` at that moment.",
    "The last line shows the exception from the slide before: `typeof undeclaredVar` is safe, while `console.log(undeclaredVar)` would stop the script with a ReferenceError.",
    "Here `x = 42` has no `let`, so it also creates a global variable. In your own code write `let x = 42`."
  ],
  30: [
    "**Scope** is the part of the program where a name can be used. There are three kinds:",
    "- **global**: outside everything",
    "- **function**: anything declared inside a function",
    "- **block**: `let` and `const` inside `{ }`",
    "On the slide, `fB` sees its own variables, those of `fA`, and the global ones. `fA` does not see the variables of `fB`. The search always goes from inside to outside.",
    "! What counts is where the function is **written**, not where it is called from."
  ],
  31: [
    "`print` uses `age` and `year` from `calc`, and `name` from the global scope. If you call `calc` with 2012, `age` is 14 and it prints `Tigger is 14 years old, born in 2012`.",
    "`oldCat` is a `const` inside the `if` block, so `console.log(oldCat)` after the block is a ReferenceError.",
    "`name` is declared below the function but before the call. That is fine: what matters is that the line has run by the time the function runs.",
    "Trap: with `var name = 5` in the global scope you would use the browser's own `window.name`, which turns everything into a string. `const` or `let` avoids it."
  ],
  32: [
    "**Hoisting** (\"lifting\") means that declarations are handled before the code runs. What you can do before the line depends on the kind of declaration:",
    "- `var x = 5`: `x` exists but is `undefined`. Only the name is lifted, not the value",
    "- `function f() {}`: the whole function is lifted, so you may call it earlier",
    "- `let` and `const`: the name is reserved, but using it early is a ReferenceError. The zone before the line is called the **temporal dead zone**",
    "    sayHi();                      // works",
    "    function sayHi() { console.log(\"hi\"); }",
    "",
    "    sayBye();                     // TypeError: sayBye is not a function",
    "    var sayBye = function () {};  // sayBye was still undefined"
  ],
  33: [
    "Why does `hoist()` show `undefined` and not 5 or 10? The `var x` inside the function belongs to the **whole function**, even though it is written in the `if`.",
    "1. At the start of `hoist`, the local `x` exists with the value `undefined`.",
    "2. `undefined == 5` is false, so the `if` is skipped and 10 is never assigned.",
    "3. `alert(x)` shows the local `x`: `undefined`.",
    "The global `x` was never touched, so the second alert shows 5.",
    "! With `let x = 10` in the `if`, the function would read the global `x` (5), enter the block, and alert **5**."
  ],
  34: [
    "All ordinary numbers are 64-bit floating point. So `0.1 + 0.2` is `0.30000000000000004`, and `7 / 2` is `3.5` (there is no integer division, use `Math.floor(7 / 2)`).",
    "The rule for mixed types: `+` joins as soon as one side is a string. `-`, `*`, `/` and `%` always convert to numbers.",
    "The last two lines of the slide are the ones to know. The work goes from left to right:",
    "- `2 + 3 + \"4\"`: first 5, then `\"54\"`",
    "- `\"2\" + 3 + 4`: first `\"23\"`, then `\"234\"`",
    "- one more: `\"2\" + 3 * 4` is `\"212\"`, because `*` comes first",
    "! `\"5\" - 2` is 3, but `\"5\" + 2` is `\"52\"`."
  ],
  35: [
    "`Math` is a ready-made object with functions. You never write `new Math()`. `Math.PI` is 3.141592653589793 (the slide shortens it).",
    "- `Math.floor(4.7)` is 4, `Math.ceil(4.2)` is 5, `Math.round(4.5)` is 5",
    "- `Math.max(3, 9, 4)` is 9. For an array: `Math.max(...list)`",
    "- `Math.random()` gives a number from 0 up to, but not including, 1",
    "A random whole number from 1 to 6:",
    "    Math.floor(Math.random() * 6) + 1",
    "! `Math.floor(Math.random() * list.length)` is a random valid index. Past exams needed this for random positions and random quotes.",
    "Negative numbers: `Math.floor(-1.2)` is -2, `Math.trunc(-1.2)` is -1."
  ],
  36: [
    "In an `if`, any value is treated as true or false. Values that count as false are called **falsy**: `false`, `0`, `\"\"`, `NaN`, `null`, `undefined` (and the rare `-0` and `0n`). All others are **truthy**.",
    "Truthy values that surprise: `\"0\"`, `\"false\"`, `\" \"`, `[]`, `{}`.",
    "`&&` and `||` give back one of the two values, not always true or false:",
    "    \"\" || \"guest\"      // \"guest\"   the first truthy one",
    "    \"a\" && 5           // 5",
    "- `==` converts the types first: `5 == \"5\"` is true",
    "- `===` is true only if type and value are both equal: `5 === \"5\"` is false",
    "! Use `===` and `!==`. (`<` and `>` are really comparison operators, and only `&&`, `||`, `!` are logical ones.)",
    "Do not try `var name = Boolean(...)` globally: `window.name` turns it into the string `\"true\"`."
  ],
  37: [
    "Positions start at 0. `slice(a, b)` takes from `a` up to, but not including, `b`.",
    "In `\"Tigger Lilly\"` the space is at index 6, so `slice(0, 6)` is `\"Tigger\"`.",
    "- `s.length` is a property: no parentheses",
    "- `s.indexOf(\"x\")` is `-1` when the text is not found",
    "- `s.includes(\"Li\")` answers true or false",
    "- `s.replace(\"g\", \"G\")` changes only the **first** match, `replaceAll` changes all",
    "- `s.split(\" \")` gives an array of pieces",
    "! A string method never changes the string. It returns a new one: write `s = s.toLowerCase()`.",
    "Third way to write a string: backticks, with values inside `${ }`. See the lesson on strings."
  ],
  38: [
    "`\"number\" + 1` is `\"number1\"`: the 1 becomes text. `\\n` is a new line, `\\t` a tab, `\\\\` one backslash, `\\\"` a quote inside quotes.",
    "The demo: strings are **immutable** (they cannot be changed). `x[0] = 'v'` is silently ignored, so both alerts show `a`. In strict mode that line is a TypeError.",
    "To get a changed string, build a new one:",
    "    let x = \"abcde\";",
    "    x = \"v\" + x.slice(1);   // \"vbcde\"",
    "`x[99]` is `undefined`, while `x.charAt(99)` is the empty string `\"\"`."
  ],
  39: [
    "- `undefined`: nobody has given a value. You get it from `let x;`, from a missing property, a missing argument, or a function without `return`",
    "- `null`: the programmer says \"nothing here\" on purpose. `getElementById` returns it when there is no such element",
    "`typeof` gives the **string** `\"undefined\"`. For `null` it gives `\"object\"`, an old mistake of the language that was kept so that old pages still work.",
    "`null` and `undefined` are `==` to each other and to nothing else: `null == 0` is false.",
    "! To test for both at once: `x == null`. This is the one common good use of `==`."
  ],
  40: [
    "An object groups values under names. Two ways to read a property:",
    "- `ob.name`: when you know the name",
    "- `ob[\"name\"]`: when the name is in a variable, or has spaces or hyphens",
    "    const cat = { name: \"Tigger\", age: 14 };",
    "    const key = \"age\";",
    "    cat[key];      // 14",
    "    cat.key;       // undefined: looks for a property called \"key\"",
    "A missing property gives `undefined`, not an error. But one step further, `cat.owner.name`, is a TypeError.",
    "Adding and deleting: `cat.color = \"black\"`, `delete cat.age`. Testing: `\"age\" in cat`."
  ],
  41: [
    "A function stored in a property is a **method**. Inside it, `this` is the object before the dot, so `student.grade()` uses the student's own marks: (9 + 10) / 2 = 9.5.",
    "`student.grade` without parentheses is the function itself, nothing is computed.",
    "Shorter modern form: `grade() { return ...; }` inside the object.",
    "Without `this` it fails: `return mark1 + mark2` looks for ordinary variables and gives a ReferenceError.",
    "Mistake on the slide: comments are written with `//`. The `\\\\` shown there is a syntax error if you copy it."
  ],
  42: [
    "A variable that \"holds\" an object really holds a reference: an arrow pointing to the object. `b = a` copies the arrow, so both names point to the **same** object.",
    "    const p = { n: 1 }, q = p, r = { n: 1 };",
    "    q.n = 5;",
    "    p.n;         // 5",
    "    p === q;     // true, same object",
    "    p === r;     // false, another object, even with equal contents",
    "The same happens with arguments: a function can change the object it receives. If it assigns a new object to its parameter, the caller sees nothing.",
    "! For a real (one-level) copy: `{ ...a }` for objects, `[...a]` or `a.slice()` for arrays."
  ],
  43: [
    "Write the object directly: curly brackets, `name: value`, commas between pairs. This is by far the most common way.",
    "A shortcut: if a variable has the same name as the property, write it once.",
    "    const name = \"Tigger\", age = 14;",
    "    const cat = { name, age };   // { name: \"Tigger\", age: 14 }",
    "Trap: inside `{ }` you use `:`, not `=`."
  ],
  44: [
    "Start with an empty object, then add properties one by one. `new Object()` gives the same thing as `{}`, which is shorter and preferred.",
    "It shows a useful fact: objects are open. You can add a property at any time, just by assigning to it.",
    "\"neagră\" is Romanian for \"black\", left over from the Romanian slides."
  ],
  45: [
    "Useful when you need many objects of the same shape. `new cat(...)` does four things:",
    "1. makes a new empty object",
    "2. links it to `cat.prototype` (lecture 10)",
    "3. runs the function with `this` = the new object",
    "4. returns that object",
    "! If you forget `new`, `this` is not a new object. In normal mode it is `window`, so you create global variables, and the result is `undefined`.",
    "By custom a constructor's name starts with a capital letter: `Cat`, not `cat`. Today you would write a `class`, which does the same job."
  ],
  46: [
    "- `Infinity`: `1 / 0`. Division by zero is not an error in JavaScript",
    "- `NaN` (\"not a number\"): the result of a calculation that makes no sense, such as `\"abc\" * 2`, `0 / 0` or `Number(\"12px\")`",
    "`NaN` spreads: `NaN + 1` is `NaN`. And it is the only value not equal to itself:",
    "    NaN === NaN          // false",
    "    Number.isNaN(NaN)    // true",
    "! Never write `x === NaN`. It is false for every x."
  ],
  47: [
    "`Number(x)` is strict: the whole text must be a number. `parseInt` and `parseFloat` read from the left and stop at the first character that does not fit.",
    "- `Number(\"42px\")` is `NaN`, `parseInt(\"42px\")` is 42",
    "- `Number(\"\")` is **0**, `parseInt(\"\")` is `NaN`",
    "- `parseInt(\"3.9\")` is 3, `parseFloat(\"3.9\")` is 3.9",
    "- `Number(true)` is 1, `Number(null)` is 0, `Number(undefined)` is `NaN`",
    "`isNaN(x)` first converts x to a number, so `isNaN(\"abc\")` is true. `Number.isNaN(\"abc\")` is false, because a string is not the value `NaN`.",
    "! For user input: `const n = Number(text); if (Number.isNaN(n)) ...`"
  ],
  48: [
    "For strings, numbers, booleans and arrays use the short forms: `\"a\"`, `5`, `true`, `[1, 2]`. `new String(\"a\")` makes an object, which behaves strangely in comparisons.",
    "`Set` and `Map` do need `new`:",
    "- `new Set([1, 1, 2])` holds each value once: 1 and 2. Handy: `[...new Set(list)]` removes duplicates",
    "- a `Map` stores pairs, where a key can be of any type: `m.set(\"a\", 1)`, `m.get(\"a\")`",
    "`RegExp` is for text patterns, usually written `/abc/`. `Date` is for moments in time."
  ],
  49: [
    "`typeof new Number(123)` is `\"object\"`, so `new Number(1) === 1` is false. Without `new`, `Number(\"123\")` gives an ordinary number.",
    "In `new Date(2023, 2, 27)` the **month starts at 0**: 2 is March. So the date is 27 March 2023, a Monday.",
    "Why does the slide say 0 (Sunday)? The date is midnight **Romanian time**. In UTC, the world reference time, it was still Sunday 21:00, and `getUTCDay()` answers for UTC. With `getDay()` you get 1, Monday.",
    "! `getDay()` = day of the week, 0 is Sunday. `getDate()` = day of the month. `getMonth()` = 0 to 11."
  ],
  50: [
    "- end of the array: `push` adds, `pop` removes",
    "- start of the array: `unshift` adds, `shift` removes",
    "`push` and `unshift` return the new length. `pop` and `shift` return the removed element.",
    "The last line of the slide is **wrong**. Before it v is `[10,4,7,3]`, so the 10 cannot disappear. And `sort()` without a function compares the elements **as text**, where \"10\" comes before \"3\":",
    "    [10, 4, 7, 3].sort();                  // [10, 3, 4, 7]",
    "    [10, 4, 7, 3].sort((a, b) => a - b);   // [3, 4, 7, 10]",
    "! For numbers always give `sort` a function. `a - b` is ascending, `b - a` descending. `sort` changes the array itself.",
    "Also: `new Array(3)` is an array with 3 empty places, not `[3]`."
  ],
  51: [
    "`split` cuts a string into an array. `join` glues an array into a string. They are opposites.",
    "Reversing a text uses both:",
    "    \"abc\".split(\"\").reverse().join(\"\");   // \"cba\"",
    "`reverse()` changes the array itself, like `sort()`. `join()` without an argument uses commas.",
    "If you copy the slide, replace the curly quotes in `join(‘/’)` with straight ones: `join(\"/\")`. Curly quotes are a SyntaxError."
  ],
  52: [
    "JavaScript does not check the number of arguments.",
    "- Missing ones are `undefined`: `sum(2)` is `2 + undefined`, which is `NaN`",
    "- Extra ones are ignored: `sum(3,4,1,5,6,7)` is 7",
    "A **default value** solves the missing case:",
    "    function sum(a, b = 0) { return a + b; }",
    "    sum(2);            // 2",
    "    sum(2, undefined); // 2, undefined counts as missing",
    "    sum(2, null);      // 2, but because null converts to 0",
    "! No error for a wrong number of arguments. You only see `undefined` or `NaN` later."
  ],
  53: [
    "`arguments` has indexes and `length`, but it is not a real array: it has no `map` or `push`. **Arrow functions do not have it.**",
    "The modern replacement is a **rest parameter**, which gives a real array:",
    "    function fun(...all) { return all.length; }",
    "    fun(2, \"sss\", 5);   // 3",
    "The rest parameter must be the last one: `function f(first, ...others)`."
  ],
  54: [
    "`arguments[0]` is the same value as `a`, and so on. Output: 1, 2, 3.",
    "What if you call `func(1)`? It prints `1`, `undefined`, `undefined`.",
    "With `func(1, 2, 3, 4)`, the fourth value has no parameter name, but it is there as `arguments[3]`."
  ],
  55: [
    "The function is right for any number of arguments: `sum(1, 2, 3)` is 6. The page calls it with **one** argument, `sum(parseInt(n))`, so it only shows the number you typed. Compare with slide 15, where `sum(n)` looped up to n.",
    "Modern version:",
    "    const sum = (...nums) => nums.reduce((s, x) => s + x, 0);",
    "    sum(1, 2, 3);   // 6",
    "Why the starting value `var s = 0`? Without it, `undefined + 1` would give `NaN`."
  ],
  56: [
    "A function without a name can be stored in a variable or given directly to another function.",
    "Arrow functions are the short form:",
    "    const inc = x => x + 1;             // one expression: returned by itself",
    "    const add = (a, b) => { return a + b; };  // with { } you need return",
    "    const make = n => ({ n: n });       // an object needs ( ) around it",
    "! `x => { x + 1 }` returns `undefined`. Forgetting `return` after `{` is the classic mistake.",
    "Arrow functions have no `this` and no `arguments` of their own. They use those from the code around them. So do not write methods as arrow functions."
  ],
  57: [
    "`map` = \"do this to each element and give me the new list\". The result always has the **same length**.",
    "    [1, 2, 3].map(x => x * 10);      // [10, 20, 30]",
    "    [\"a\", \"b\"].map((x, i) => i + x); // [\"0a\", \"1b\"]",
    "You pass the function itself, `map(f)`, not a call, `map(f())`.",
    "Your function receives three arguments: value, index, array. This explains a famous puzzle:",
    "    [\"1\", \"2\", \"3\"].map(parseInt);   // [1, NaN, NaN]",
    "`parseInt` takes the index as the number base. `map(Number)` works.",
    "! If your function returns nothing, the new array is full of `undefined`."
  ],
  58: [
    "`array.map(g, o1)` calls `g` with `this` = `o1`. That is why the same `g` multiplies by 2 with `o1` and by 3 with `o2`.",
    "This works only with a normal function. An arrow function ignores the second argument, since it has no `this` of its own.",
    "Today people write the value directly:",
    "    const a = 2;",
    "    [1, 2, 3, 4].map(x => x * a);   // [2, 4, 6, 8]"
  ],
  59: [
    "`forEach` runs a function once for each element. It is a loop, and it returns **`undefined`**, not a new array.",
    "    const r = [1, 2].forEach(x => x * 2);",
    "    r;   // undefined",
    "- you want a new list: `map`",
    "- you want only to do something (print, add to the page): `forEach`",
    "`return` inside the function ends only that turn. To stop early use `for...of` with `break`."
  ],
  60: [
    "The first example alerts `0 : monday`, `1 : tuesday` and so on: value first, index second in the parameter list.",
    "The second one changes the array through its third parameter `a`, which is the array itself. So `d` becomes `[2,3,4,5]`.",
    "Trap: assigning to `v` changes nothing in the array.",
    "    const d = [1, 2];",
    "    d.forEach(v => { v = v + 1; });",
    "    d;   // [1, 2], v was only a copy"
  ],
  61: [
    "`filter` keeps the elements for which your function gives a true value. The elements themselves are not changed, and the result can be shorter, even empty.",
    "    [5, 12, 8, 20].filter(x => x > 10);   // [12, 20]",
    "    [0, 1, \"\", \"a\"].filter(Boolean);      // [1, \"a\"]",
    "The function answers a yes/no question. `filter(x => x * 2)` does **not** double anything: it keeps all values except 0.",
    "! `find` is similar, but returns the first matching element itself (or `undefined`), not an array."
  ],
  62: [
    "`check` is true for words shorter than 6 letters: \"cat\" (3) and \"tapir\" (5). \"platypus\" has 8 letters and \"red panda\" has 9 (the space counts).",
    "The same with an arrow function:",
    "    animals.filter(w => w.length < 6);",
    "`animals` still has all four words afterwards."
  ],
  63: [
    "`reduce` turns a whole array into one value. It carries a `total` from one element to the next: what your function returns becomes the next `total`.",
    "The slide cuts the line. The full form is `array.reduce(function(total, currentValue, currentIndex, arr), initialValue)`.",
    "    [3, 4].reduce((t, x) => t + x, 10);   // 17",
    "Step by step: t = 10, x = 3 gives 13. Then t = 13, x = 4 gives 17.",
    "- without an initial value, `total` starts as the first element and the work begins at the second",
    "- an **empty** array without an initial value is a TypeError",
    "! Always give the initial value. It is needed when the elements are objects: `cats.reduce((s, c) => s + c.age, 0)`."
  ],
  64: [
    "No initial value here, so `total` starts as 1. Then 1+2 = 3, 3+3 = 6, 6+4 = 10. The function is called 3 times for 4 elements.",
    "Finding the largest value works the same way:",
    "    [4, 9, 2].reduce((m, x) => x > m ? x : m);   // 9",
    "Forgetting `return` makes `total` become `undefined` after the first step."
  ],
  65: [
    "`filter` and `map` return arrays, so you can write the next method right after. Read it from top to bottom:",
    "- filter: Tigger (7), Whiskers (6), Tom (6)",
    "- map: `\"Tigger is 7 years old\"` and two more texts",
    "- forEach: three alerts",
    "Trap in the slide: `oldCats` is **`undefined`**, because the last method is `forEach`. To keep the texts, stop after `map`.",
    "`cats.slice()` is not needed here, as `filter` and `map` do not change the original. It is useful before `sort`. It copies only one level: the cat objects are shared by both arrays."
  ],
  66: [
    "Classes come in lecture 10, slides 2 to 16, built with prototypes. The modern word `class` is explained in the lesson \"Objects and classes\" on this site."
  ],
  67: [
    "End of the lecture. The main things to know: conversions, `==` and `===`, scope and hoisting, functions as values, array methods."
  ]
});
window.WEB_TITLES.c10 = Object.assign(window.WEB_TITLES.c10 || {}, {
  1: "AJAX: title slide",
  2: "Objects again",
  3: "Prototypes",
  4: "Way 1: object literal",
  5: "Way 2: new Object()",
  6: "Way 3: constructor function",
  7: "Way 4: Object.create()",
  8: "Interval 1: an object as a class",
  9: "Interval 1: a subclass",
  10: "Interval 1: adding methods later",
  11: "The word this",
  12: "Interval 2: constructor plus prototype",
  13: "Interval 2: using it",
  14: "Interval 2: the picture",
  15: "Interval 2: a subclass with constructors",
  16: "Interval 2: calling the parent's method"
});
window.WEB_NOTES.c10 = Object.assign(window.WEB_NOTES.c10 || {}, {
  1: [
    "Title slide. The lecture first finishes objects (slides 2 to 16) and then moves on to XML, JSON and AJAX."
  ],
  2: [
    "A quick repeat from lecture 6. An object is a set of `name: value` pairs, and a value that is a function is called a **method**.",
    "    const cat = { name: \"Tigger\", hi() { return \"I am \" + this.name; } };",
    "    cat.name;       // \"Tigger\"",
    "    cat[\"name\"];    // the same",
    "    cat.hi();       // \"I am Tigger\"",
    "Square brackets are needed when the name is in a variable: `cat[key]`.",
    "A property that does not exist gives `undefined`."
  ],
  3: [
    "Every object has a hidden link to another object, its **prototype**. When you read a property that the object does not have, JavaScript looks in the prototype, then in the prototype's prototype, up to `Object.prototype`. This is the **prototype chain**.",
    "    const list = [1, 2];",
    "    list.push(3);   // push is not in list, it is in Array.prototype",
    "The first line of the slide is misleading. `cat.prototype` is `undefined` for an ordinary object. Only **functions** have a `prototype` property: it is the object that will be the prototype of whatever you create with `new`.",
    "! The prototype **of an object**: `Object.getPrototypeOf(ob)`. The `prototype` property **of a function** F: the prototype of the objects made with `new F()`.",
    "Almost all objects descend from `Object.prototype`. The exception is `Object.create(null)`."
  ],
  4: [
    "One object, written directly. The best choice for a single thing: settings, one player, one point.",
    "If you need ten cats with the same methods, you would have to write everything ten times. That is what constructors, `Object.create` and classes are for.",
    "Even a literal has a prototype: `Object.getPrototypeOf(cat) === Object.prototype` is true. That is why `cat.toString()` works."
  ],
  5: [
    "The same as starting with `{}` and adding properties. `{}` is shorter and more usual.",
    "Object contents can change even if the variable is a `const`:",
    "    const cat = {};",
    "    cat.name = \"Tigger\";   // fine",
    "    delete cat.name;       // fine too",
    "    cat = {};              // TypeError"
  ],
  6: [
    "`new cat(\"Tigger\", \"black\", 14)` makes a new object, runs the function with `this` = that object, and returns it. `c1` and `c2` have the same shape but separate values.",
    "    c1 instanceof cat;                       // true",
    "    Object.getPrototypeOf(c1) === cat.prototype;   // true",
    "Without `new`: `var c3 = cat(\"Tom\", \"grey\", 6)` makes no object. `c3` is `undefined`, and the values end up as global variables.",
    "! Write constructor names with a capital letter, `Cat`, so that nobody forgets `new`."
  ],
  7: [
    "`Object.create(ob)` gives a new **empty** object whose prototype is `ob`. Nothing is copied: the new object only looks into `ob` when it lacks something.",
    "    const base = { legs: 4 };",
    "    const cat = Object.create(base);",
    "    cat.legs;                  // 4, found in base",
    "    Object.keys(cat);          // [], it has nothing of its own",
    "    base.legs = 3;",
    "    cat.legs;                  // 3, the link is live",
    "! Reading goes up the chain. **Writing** always creates the property on the object itself: `cat.legs = 5` leaves `base` as it is."
  ],
  8: [
    "Here the \"class\" is just an ordinary object, `interval`, and `obi` is created with it as prototype.",
    "- `obi` has its own `mx` = 5 and `my` = 7. They hide the 2 and 4 of `interval`, which stay unchanged (\"overwriting\" on the slide really means hiding)",
    "- `belongs` is not in `obi`, so it is found in the prototype",
    "- in `obi.belongs(6)`, `this` is `obi`, the object before the dot, **not** `interval` where the function was found",
    "So `obi.belongs(6)` is true (5 ≤ 6 ≤ 7), while `interval.belongs(6)` is false (6 > 4).",
    "! `this` depends on how the method is called, not on where it is stored."
  ],
  9: [
    "`intervalD` is an open interval: the ends do not belong to it. It inherits from `interval` and has its own `belongs` with `<` and `>`.",
    "The chain is now `obid` → `intervalD` → `interval` → `Object.prototype`. The first `belongs` found is the one in `intervalD`, so it wins.",
    "- `obid.belongs(5)` is false (5 > 5 is false)",
    "- `obid.belongs(6)` is true",
    "- an object created from `interval` with the same ends would say true for 5",
    "This is called **overriding** a method."
  ],
  10: [
    "`valid` is added to `interval` **after** `obid` was created, and `obid` can use it at once. The link to the prototype is live, nothing was copied.",
    "- `obid.valid()`: 10 >= 5, true. Found in `interval`, two steps up",
    "- `obid.empty()`: 5 == 10, false. Found in `intervalD`",
    "And `obi.empty()`? A TypeError, \"obi.empty is not a function\": `obi` comes from `interval`, and the search only goes **up**, never down to a subclass."
  ],
  11: [
    "`this` is decided at the moment of the **call**:",
    "- `ob.f()`: `this` is `ob`",
    "- `new F()`: `this` is the new object",
    "- `f.call(x, 1, 2)`: `this` is `x`",
    "- an event handler written with `function`: `this` is the element that has the listener",
    "- a plain call `f()`: `window`, or `undefined` in strict mode (the slide mentions only `window`)",
    "- an **arrow function** has no `this`. It uses the one from the code around it",
    "    const cat = { name: \"Tigger\", hi() { return this.name; } };",
    "    const f = cat.hi;",
    "    f();    // not \"Tigger\": the call has no object before the dot",
    "! In `setTimeout(cat.hi, 100)` the object is lost in the same way. Write `setTimeout(() => cat.hi(), 100)`."
  ],
  12: [
    "The usual pattern before ES6: **data** goes in the constructor (`this.mx = x`), **methods** go in `Interval.prototype`.",
    "Why not put the method in the constructor too? It would work, but each object would get its own copy of the function. In the prototype there is only one, shared by all.",
    "Today you write the same thing like this:",
    "    class Interval {",
    "      constructor(x, y) { this.mx = x; this.my = y; }",
    "      belongs(z) { return z <= this.my && z >= this.mx; }",
    "    }"
  ],
  13: [
    "`obi` gets its own `mx` = 1 and `my` = 4 from the constructor. `valid` is added to the prototype later, and `obi` sees it. The alert shows true, because 4 >= 1.",
    "    obi.hasOwnProperty(\"mx\");      // true",
    "    obi.hasOwnProperty(\"valid\");   // false, it is in the prototype",
    "Trap: `Interval.valid = ...` (without `prototype`) puts the function on the constructor itself. Then `obi.valid()` is a TypeError."
  ],
  14: [
    "Follow the arrows marked `p` (\"prototype of\"). They always point up the chain, towards more general objects:",
    "- objects made with `new Interval` → `Interval.prototype` → `Object.prototype`",
    "- objects made with `new IntervalD` → `IntervalD.prototype` → `Interval.prototype` → `Object.prototype`",
    "Note what is **not** in the chain: the functions `Interval` and `IntervalD` themselves. Only their `prototype` objects are.",
    "! To find which method runs, start at the object and follow the arrows. The first match wins."
  ],
  15: [
    "Three steps:",
    "1. `Interval.call(this, x, y)`: run the parent's constructor on the new object, so it gets `mx` and `my`",
    "2. `IntervalD.prototype = Object.create(Interval.prototype)`: link the two prototypes, so methods are inherited",
    "3. set `constructor` back, because step 2 replaced the old prototype object",
    "Do step 2 **before** adding methods, or they are lost with the old object.",
    "The same with `class`:",
    "    class IntervalD extends Interval {",
    "      belongs(z) { return z < this.my && z > this.mx; }",
    "    }",
    "Trap: `IntervalD.prototype = Interval.prototype` would make both share one object, so the new `belongs` would change `Interval` too."
  ],
  16: [
    "The idea: the new `valid` uses the parent's `valid` and adds a condition (the ends must differ).",
    "The slide has a **mistake**: `Interval.valid` does not exist, because the method is on the prototype. The line gives a TypeError. The right form is:",
    "    Interval.prototype.valid.call(this) && this.mx != this.my",
    "`.call(this)` is needed so that the parent's method works on the current object. Without it, `this` would be `Interval.prototype`.",
    "With classes you write `super.valid()`:",
    "    valid() { return super.valid() && this.mx !== this.my; }"
  ]
});
