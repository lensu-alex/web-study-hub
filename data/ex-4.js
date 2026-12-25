window.WEB_EX = (window.WEB_EX || []).concat([
  { id: "e17-1", title: "Two and three make five", lvl: 1, lesson: "l17",
    task: [
      "`prompt` and form fields give text. Repair the function `add(a, b)`: it gets two texts that contain numbers and **returns** their sum as a number.",
      "- `add(\"2\", \"3\")` gives 5",
      "- `add(\"1.5\", \"2\")` gives 3.5"
    ],
    starter: { js: "function add(a, b) {\n  return a + b;\n}\n\nconsole.log(add(\"2\", \"3\"));" },
    solution: { js: "function add(a, b) {\n  return Number(a) + Number(b);\n}\n\nconsole.log(add(\"2\", \"3\"));" }, tab: "js",
    hints: ["With two strings, + joins. Convert each one before adding.", "Number(text) keeps the decimals, parseInt(text) cuts them off."],
    explain: [
      "Both arguments are strings, so `a + b` gives `\"23\"`. `Number(a) + Number(b)` adds real numbers.",
      "`parseInt` would be wrong for `\"1.5\"`, because it reads only whole digits.",
      "Also wrong: `Number(a + b)`. There the texts are joined first and you get 23."
    ],
    tests: [
      { name: "add(\"2\", \"3\") is the number 5", code: "eq(add(\"2\", \"3\"), 5, 'add(\"2\", \"3\")');" },
      { name: "Decimals and negative numbers work", code: "eq(add(\"1.5\", \"2\"), 3.5, 'add(\"1.5\", \"2\")');\neq(add(\"-4\", \"10\"), 6, 'add(\"-4\", \"10\")');" }
    ] },
  { id: "e17-2", title: "A better typeof", lvl: 1, lesson: "l17",
    task: [
      "`typeof` says `\"object\"` for arrays and for `null`. Write `kind(x)`, which returns:",
      "- `\"array\"` for an array",
      "- `\"null\"` for `null`",
      "- in all other cases, the same as `typeof x`"
    ],
    starter: { js: "function kind(x) {\n  return typeof x;\n}\n\nconsole.log(kind([1, 2]), kind(null), kind(5));" },
    solution: { js: "function kind(x) {\n  if (x === null) return \"null\";\n  if (Array.isArray(x)) return \"array\";\n  return typeof x;\n}\n\nconsole.log(kind([1, 2]), kind(null), kind(5));" }, tab: "js",
    hints: ["Handle the two special cases first, each with its own if and return.", "Array.isArray(x) recognises an array. For null, compare with ===."],
    explain: [
      "After a `return` the function ends, so no `else` is needed.",
      "`x == null` would also be true for `undefined`, and `kind(undefined)` would give the wrong answer. That is why `===` is used."
    ],
    tests: [
      { name: "Arrays give \"array\"", code: "eq(kind([1, 2]), \"array\", \"kind([1, 2])\");\neq(kind([]), \"array\", \"kind([])\");" },
      { name: "null gives \"null\"", code: "eq(kind(null), \"null\", \"kind(null)\");" },
      { name: "Everything else is as with typeof", code: "eq(kind(5), \"number\", \"kind(5)\");\neq(kind(\"a\"), \"string\", 'kind(\"a\")');\neq(kind(undefined), \"undefined\", \"kind(undefined)\");\neq(kind({}), \"object\", \"kind({})\");" }
    ] },
  { id: "e17-3", title: "What's your name?", lvl: 1, lesson: "l17", src: "Lab 6, 2 and 3",
    task: [
      "When the page loads:",
      "- ask with `prompt`: `Let's play tic-tac-toe. What's your name?`",
      "- show with `alert`: `Hello, Ana!` (with the name that was typed)",
      "- if the user typed nothing or pressed Cancel, show `Hello, guest!`"
    ],
    starter: { js: "const answer = \"\";" },
    solution: { js: "const answer = prompt(\"Let's play tic-tac-toe. What's your name?\");\nconst player = answer || \"guest\";\nalert(\"Hello, \" + player + \"!\");" }, tab: "js",
    hints: ["prompt returns the text, or null after Cancel. Both \"\" and null are falsy.", "a || b gives b when a is falsy."],
    explain: [
      "`prompt` returns `\"\"` when the user types nothing and `null` after Cancel. Both are falsy, so `answer || \"guest\"` covers the two cases at once.",
      "The text contains an apostrophe (Let's), so the string is written with double quotes."
    ],
    tests: [
      { name: "The question is asked with prompt", code: "assert(alerts.some(a => a.includes(\"What's your name?\")), \"The question about the name was not shown with prompt.\");", prompt: "Ana" },
      { name: "The name appears in the greeting", code: "eq(alerts[alerts.length - 1], \"Hello, Ana!\", \"the last message\");", prompt: "Ana" },
      { name: "Nothing typed: guest", code: "eq(alerts[alerts.length - 1], \"Hello, guest!\", \"the last message\");", prompt: "" },
      { name: "Cancel: guest", code: "eq(alerts[alerts.length - 1], \"Hello, guest!\", \"the last message\");", prompt: null }
    ] },
  { id: "e17-4", title: "Is it really a number?", lvl: 2, lesson: "l17",
    task: [
      "Write `readNumber(text)` for checking what a user typed.",
      "- If the whole text is a number, return that **number**: `readNumber(\"42\")` is 42",
      "- Otherwise return `null`: for `\"42px\"`, `\"abc\"`, and also for `\"\"` and `\"  \"`"
    ],
    starter: { js: "function readNumber(text) {\n  return parseInt(text, 10);\n}\n\nconsole.log(readNumber(\"42\"), readNumber(\"42px\"), readNumber(\"\"));" },
    solution: { js: "function readNumber(text) {\n  if (text.trim() === \"\") return null;\n  const n = Number(text);\n  if (Number.isNaN(n)) return null;\n  return n;\n}\n\nconsole.log(readNumber(\"42\"), readNumber(\"42px\"), readNumber(\"\"));" }, tab: "js",
    hints: ["Number(\"42px\") is NaN, parseInt(\"42px\") is 42. Which one do you need?", "Number(\"\") is 0, so empty text needs its own test. text.trim() removes the spaces at both ends.", "You cannot test NaN with ===. Use Number.isNaN(n)."],
    explain: [
      "`Number` is strict, which is what we want here, with one exception: the empty text and text made of spaces give 0. So this case is checked first.",
      "Trap: `if (!n) return null` looks shorter, but it would also reject the valid answer `\"0\"`."
    ],
    tests: [
      { name: "Whole numbers, decimals and 0", code: "eq(readNumber(\"42\"), 42, 'readNumber(\"42\")');\neq(readNumber(\"3.5\"), 3.5, 'readNumber(\"3.5\")');\neq(readNumber(\"0\"), 0, 'readNumber(\"0\")');" },
      { name: "Text that is not a number gives null", code: "eq(readNumber(\"42px\"), null, 'readNumber(\"42px\")');\neq(readNumber(\"abc\"), null, 'readNumber(\"abc\")');" },
      { name: "Empty text and spaces give null", code: "eq(readNumber(\"\"), null, 'readNumber(\"\")');\neq(readNumber(\"  \"), null, 'readNumber with two spaces');" }
    ] },
  { id: "e17-5", title: "Only the real numbers", lvl: 3, lesson: "l17",
    task: [
      "Write `sumNumbers(list)`. The list contains values of all kinds. Return the sum of the elements whose type is `number`, and skip everything else, including `NaN`.",
      "Example: `sumNumbers([1, \"2\", 3, null, true, NaN])` is 4.",
      "An empty list gives 0."
    ],
    starter: { js: "function sumNumbers(list) {\n  let sum = 0;\n  for (const x of list) {\n    sum = sum + x;\n  }\n  return sum;\n}\n\nconsole.log(sumNumbers([1, \"2\", 3, null, true, NaN]));" },
    solution: { js: "function sumNumbers(list) {\n  let sum = 0;\n  for (const x of list) {\n    if (typeof x === \"number\" && !Number.isNaN(x)) {\n      sum = sum + x;\n    }\n  }\n  return sum;\n}\n\nconsole.log(sumNumbers([1, \"2\", 3, null, true, NaN]));" }, tab: "js",
    hints: ["typeof x === \"number\" is true for one value that you do not want. Which one?", "Combine two conditions with &&."],
    explain: [
      "Without the test, three different things go wrong: the string makes everything a string, `null` and `true` count as 0 and 1, and `NaN` spoils the whole sum.",
      "`typeof NaN` is `\"number\"`, so it needs a second condition."
    ],
    tests: [
      { name: "The example gives 4", code: "eq(sumNumbers([1, \"2\", 3, null, true, NaN]), 4, \"the sum\");" },
      { name: "Only numbers, and an empty list", code: "eq(sumNumbers([5, -2, 0.5]), 3.5, \"sumNumbers([5, -2, 0.5])\");\neq(sumNumbers([]), 0, \"sumNumbers([])\");" },
      { name: "No numbers at all", code: "eq(sumNumbers([\"1\", undefined, [], {}]), 0, \"a list without numbers\");" }
    ] },
  { id: "e18-1", title: "The message that disappears", lvl: 1, lesson: "l18",
    task: [
      "`result(points)` should return `\"passed\"` for 30 points or more and `\"failed\"` for fewer. Now it stops with a ReferenceError. Repair it."
    ],
    starter: { js: "function result(points) {\n  if (points >= 30) {\n    let msg = \"passed\";\n  } else {\n    let msg = \"failed\";\n  }\n  return msg;\n}\n\nconsole.log(result(45));" },
    solution: { js: "function result(points) {\n  let msg;\n  if (points >= 30) {\n    msg = \"passed\";\n  } else {\n    msg = \"failed\";\n  }\n  return msg;\n}\n\nconsole.log(result(45));" }, tab: "js",
    hints: ["In which block does each msg live?", "Declare msg once, before the if. Inside the blocks only assign."],
    explain: [
      "Each `let msg` exists only between its own curly brackets, so `return msg` finds nothing. One declaration before the `if` is visible in both blocks and after them.",
      "If you wrote `let msg;` above but kept `let` inside the blocks, the result would be `undefined`: the inner lines would still make new variables."
    ],
    tests: [
      { name: "45 points: passed", code: "eq(result(45), \"passed\", \"result(45)\");" },
      { name: "The limit: 30 passes, 29 does not", code: "eq(result(30), \"passed\", \"result(30)\");\neq(result(29), \"failed\", \"result(29)\");" }
    ] },
  { id: "e18-2", title: "Sum up to n", lvl: 1, lesson: "l18",
    task: [
      "`sumTo(n)` should return 1 + 2 + ... + n, so `sumTo(4)` is 10. The function has **two** mistakes. Find and repair them."
    ],
    starter: { js: "function sumTo(n) {\n  const s = 0;\n  for (let i = 1; i < n; i++) {\n    s = s + i;\n  }\n  return s;\n}\n\nconsole.log(sumTo(4));" },
    solution: { js: "function sumTo(n) {\n  let s = 0;\n  for (let i = 1; i <= n; i++) {\n    s = s + i;\n  }\n  return s;\n}\n\nconsole.log(sumTo(4));" }, tab: "js",
    hints: ["Read the error message first: which name gets a new value although it may not?", "After that the result for 4 is 6. Which number is missing?"],
    explain: [
      "`s` gets a new value at every turn, so it must be `let`, not `const`.",
      "The loop with `i < n` stops one number too early. The demo on slide 15 of the lecture has the same limit."
    ],
    tests: [
      { name: "sumTo(4) is 10", code: "eq(sumTo(4), 10, \"sumTo(4)\");" },
      { name: "Other values", code: "eq(sumTo(1), 1, \"sumTo(1)\");\neq(sumTo(100), 5050, \"sumTo(100)\");\neq(sumTo(0), 0, \"sumTo(0)\");" }
    ] },
  { id: "e18-3", title: "Stop the leak", lvl: 2, lesson: "l18",
    task: [
      "`average(list)` gives the right answer, but it leaves two global variables behind. Change it so that it creates **no** global variable. The result must stay the same."
    ],
    starter: { js: "function average(list) {\n  total = 0;\n  for (k = 0; k < list.length; k++) {\n    total = total + list[k];\n  }\n  return total / list.length;\n}\n\nconsole.log(average([8, 10]));" },
    solution: { js: "function average(list) {\n  let total = 0;\n  for (let k = 0; k < list.length; k++) {\n    total = total + list[k];\n  }\n  return total / list.length;\n}\n\nconsole.log(average([8, 10]));" }, tab: "js",
    hints: ["Which names get a value without ever being declared?", "The loop variable needs a declaration too."],
    explain: [
      "Assigning to an undeclared name creates a global variable. Two functions that both use a global `k` would disturb each other.",
      "With `\"use strict\";` as the first line, the browser would have shown both places as a ReferenceError."
    ],
    tests: [
      { name: "The average is still right", code: "eq(average([8, 10]), 9, \"average([8, 10])\");\neq(average([1, 2, 6]), 3, \"average([1, 2, 6])\");" },
      { name: "total is not global any more", code: "average([1, 2]);\neq(typeof window.total, \"undefined\", \"the type of a global total\");" },
      { name: "k is not global any more", code: "average([1, 2]);\neq(typeof window.k, \"undefined\", \"the type of a global k\");" }
    ] },
  { id: "e18-4", title: "Hoisting: change one word", lvl: 2, lesson: "l18",
    task: [
      "This is the hoisting example from the lecture, with `return` instead of `alert`. Now `hoist()` gives `undefined`.",
      "Change **one word** inside the function so that `hoist()` returns the value of the global `x`. The global `x` must not change."
    ],
    starter: { js: "var x = 5;\n\nfunction hoist() {\n  if (x == 5) {\n    var x = 10;\n  }\n  return x;\n}\n\nconsole.log(hoist(), x);" },
    solution: { js: "var x = 5;\n\nfunction hoist() {\n  if (x == 5) {\n    let x = 10;\n  }\n  return x;\n}\n\nconsole.log(hoist(), x);" }, tab: "js",
    hints: ["To which part of the function does var x belong? And let x?"],
    explain: [
      "`var x` creates a local variable for the whole function, `undefined` at the start. With `let` (or `const`) the inner variable lives only in the block of the `if`. Outside the block, `x` is the global one.",
      "Removing the word completely is not the same: `x = 10` would change the global variable."
    ],
    tests: [
      { name: "hoist() returns 5", code: "eq(hoist(), 5, \"hoist()\");" },
      { name: "The global x is still 5", code: "hoist();\neq(x, 5, \"the global x after the call\");" },
      { name: "It follows the global x", code: "x = 7;\neq(hoist(), 7, \"hoist() after x = 7\");" }
    ] },
  { id: "e18-5", title: "The empty grid", lvl: 2, lesson: "l18", src: "Lab 6, 4",
    task: [
      "The tic-tac-toe grid is an array of 9 strings, and `\"?\"` means an empty cell.",
      "- Declare `const grid` and fill it with nine `\"?\"`, using a `for` loop",
      "- Write `reset()`, which makes all nine cells `\"?\"` again. `grid` stays a `const`"
    ],
    starter: { js: "const grid = [];\n\nfunction reset() {\n\n}\n\nconsole.log(grid);" },
    solution: { js: "const grid = [];\n\nfor (let i = 0; i < 9; i++) {\n  grid.push(\"?\");\n}\n\nfunction reset() {\n  for (let i = 0; i < 9; i++) {\n    grid[i] = \"?\";\n  }\n}\n\nconsole.log(grid);" }, tab: "js",
    hints: ["Adding to an array that is stored in a const is allowed.", "In reset, do not write grid = [...]. Give each cell a new value: grid[i] = \"?\"."],
    explain: [
      "`const` protects only the name. `push` and `grid[i] = ...` change the contents, which is allowed. `grid = []` in `reset` would be a TypeError.",
      "If `reset` used `push`, the grid would grow to 18 cells."
    ],
    tests: [
      { name: "The grid starts with nine \"?\"", code: "eq(grid.length, 9, \"the number of cells\");\nassert(grid.every(c => c === \"?\"), 'Every cell must be \"?\" at the start.');" },
      { name: "reset() empties the cells", code: "grid[0] = \"X\"; grid[8] = \"0\";\nreset();\neq(grid.length, 9, \"the number of cells after reset()\");\nassert(grid.every(c => c === \"?\"), 'After reset() every cell must be \"?\" again.');" }
    ] },
  { id: "e19-1", title: "Return, do not print", lvl: 1, lesson: "l19",
    task: [
      "Write two functions that **return** their result:",
      "- `square(n)`: n times n",
      "- `isEven(n)`: `true` if n is even, otherwise `false`"
    ],
    starter: { js: "function square(n) {\n  console.log(n * n);\n}\n\nfunction isEven(n) {\n\n}\n\nconsole.log(square(5), isEven(4));" },
    solution: { js: "function square(n) {\n  return n * n;\n}\n\nfunction isEven(n) {\n  return n % 2 === 0;\n}\n\nconsole.log(square(5), isEven(4));" }, tab: "js",
    hints: ["console.log only shows a value. The call gets a value only from return.", "% gives the remainder of a division."],
    explain: [
      "`n % 2 === 0` is already true or false, so it can be returned directly. `if (...) return true; else return false;` works too, but says the same thing in more words."
    ],
    tests: [
      { name: "square returns the result", code: "eq(square(5), 25, \"square(5)\");\neq(square(-3), 9, \"square(-3)\");" },
      { name: "isEven returns true or false", code: "eq(isEven(4), true, \"isEven(4)\");\neq(isEven(7), false, \"isEven(7)\");\neq(isEven(0), true, \"isEven(0)\");" }
    ] },
  { id: "e19-2", title: "Three arrows", lvl: 1, lesson: "l19",
    task: [
      "Write three **arrow functions**, stored in `const` variables:",
      "- `half(x)`: x divided by 2",
      "- `add(a, b)`: the sum",
      "- `point(x, y)`: an object with the properties `x` and `y`, so `point(1, 2)` is `{ x: 1, y: 2 }`"
    ],
    starter: { js: "const half = null;\nconst add = null;\nconst point = null;" },
    solution: { js: "const half = x => x / 2;\nconst add = (a, b) => a + b;\nconst point = (x, y) => ({ x: x, y: y });" }, tab: "js",
    hints: ["Two parameters need parentheses: (a, b) => ...", "After the arrow, { starts a function body. To return an object, put ( ) around it."],
    explain: [
      "Without the parentheses, `(x, y) => { x: x, y: y }` is read as a function body and is a SyntaxError here.",
      "A longer form is also correct: `(x, y) => { return { x: x, y: y }; }`. And since the names are the same, `({ x, y })` is enough."
    ],
    tests: [
      { name: "half and add work", code: "eq(half(5), 2.5, \"half(5)\");\neq(add(2, 3), 5, \"add(2, 3)\");" },
      { name: "point returns an object", code: "const p = point(1, 2);\nassert(p && typeof p === \"object\", \"point(1, 2) must return an object.\");\neq(p.x, 1, \"the x of point(1, 2)\");\neq(p.y, 2, \"the y of point(1, 2)\");" },
      { name: "All three are arrow functions", code: "for (const f of [half, add, point]) assert(typeof f === \"function\" && !f.prototype, \"Write all three with =>, not with the word function.\");" }
    ] },
  { id: "e19-3", title: "Any number of arguments", lvl: 2, lesson: "l19",
    task: [
      "Write `average(...)`, which works with any number of arguments: `average(8, 10)` is 9 and `average(1, 2, 3, 6)` is 3.",
      "Without arguments it returns 0."
    ],
    starter: { js: "function average(a, b) {\n  return (a + b) / 2;\n}\n\nconsole.log(average(8, 10), average(1, 2, 3, 6));" },
    solution: { js: "function average(...nums) {\n  if (nums.length === 0) return 0;\n  let sum = 0;\n  for (const n of nums) sum += n;\n  return sum / nums.length;\n}\n\nconsole.log(average(8, 10), average(1, 2, 3, 6));" }, tab: "js",
    hints: ["function average(...nums) collects all arguments in the array nums.", "What is 0 / 0? Handle the empty case first."],
    explain: [
      "The rest parameter `...nums` is a real array. The older way is to go through `arguments`, which works as well.",
      "Without the first line, `average()` would compute `0 / 0`, which is `NaN`."
    ],
    tests: [
      { name: "Two arguments", code: "eq(average(8, 10), 9, \"average(8, 10)\");" },
      { name: "Four arguments, and one", code: "eq(average(1, 2, 3, 6), 3, \"average(1, 2, 3, 6)\");\neq(average(7), 7, \"average(7)\");" },
      { name: "No arguments", code: "eq(average(), 0, \"average()\");" }
    ] },
  { id: "e19-4", title: "Do it n times", lvl: 2, lesson: "l19",
    task: [
      "Write `repeat(n, action)`. It calls the function `action` n times and gives it the number of the turn: 1, then 2, up to n.",
      "It returns an **array** with the results of all the calls. So `repeat(3, x => x * 10)` is `[10, 20, 30]`."
    ],
    starter: { js: "function repeat(n, action) {\n\n}\n\nconsole.log(repeat(3, x => x * 10));" },
    solution: { js: "function repeat(n, action) {\n  const results = [];\n  for (let i = 1; i <= n; i++) {\n    results.push(action(i));\n  }\n  return results;\n}\n\nconsole.log(repeat(3, x => x * 10));" }, tab: "js",
    hints: ["action is a variable that holds a function. You call it like any other: action(i).", "Start with an empty array and push each result."],
    explain: [
      "`action(i)` with parentheses runs the function that was passed in. `results.push(action)` would store the function itself, not its result.",
      "`map` works on the same idea: it receives your function and calls it for each element."
    ],
    tests: [
      { name: "The example", code: "eq(repeat(3, x => x * 10), [10, 20, 30], \"repeat(3, x => x * 10)\");" },
      { name: "action is called exactly n times", code: "let calls = 0;\nrepeat(4, () => { calls++; });\neq(calls, 4, \"the number of calls\");" },
      { name: "Zero turns give an empty array", code: "eq(repeat(0, x => x), [], \"repeat(0, ...)\");" }
    ] },
  { id: "e19-5", title: "A line with default values", lvl: 1, lesson: "l19",
    task: [
      "Write `line(n, char)`, which returns a string with `char` repeated `n` times: `line(3, \"*\")` is `\"***\"`.",
      "If `char` is missing, use `\"-\"`. If `n` is missing too, use 10. So `line()` is ten hyphens."
    ],
    starter: { js: "function line(n, char) {\n  return char.repeat(n);\n}\n\nconsole.log(line(3, \"*\"));" },
    solution: { js: "function line(n = 10, char = \"-\") {\n  return char.repeat(n);\n}\n\nconsole.log(line(3, \"*\"));\nconsole.log(line());" }, tab: "js",
    hints: ["A default value is written in the parameter list: function f(a = 1)."],
    explain: [
      "The default value is used when an argument is `undefined`, which is the case for a missing one.",
      "The old trick `n = n || 10` has a mistake: for `line(0)` it would use 10, because 0 is falsy."
    ],
    tests: [
      { name: "Both arguments given", code: "eq(line(3, \"*\"), \"***\", 'line(3, \"*\")');" },
      { name: "Missing char", code: "eq(line(4), \"----\", \"line(4)\");" },
      { name: "Nothing given", code: "eq(line(), \"----------\", \"line()\");" },
      { name: "Zero is a real value", code: "eq(line(0), \"\", \"line(0)\");" }
    ] },
  { id: "e19-6", title: "A counter with a memory", lvl: 3, lesson: "l19",
    task: [
      "Write `makeCounter(start)`. It returns an **object** with two methods:",
      "- `next()` returns the next number: first `start`, then `start + 1`, and so on",
      "- `reset()` goes back to `start`",
      "Counters must not disturb each other. If `start` is missing, use 1."
    ],
    starter: { js: "let n = 1;\n\nfunction makeCounter(start) {\n  return {\n    next() { return n++; },\n    reset() { n = 1; }\n  };\n}\n\nconst a = makeCounter(1);\nconsole.log(a.next(), a.next());" },
    solution: { js: "function makeCounter(start = 1) {\n  let n = start;\n  return {\n    next() { return n++; },\n    reset() { n = start; }\n  };\n}\n\nconst a = makeCounter(1);\nconsole.log(a.next(), a.next());" }, tab: "js",
    hints: ["A global n is shared by all counters. Where must it be declared so that each call gets its own?", "n++ gives the old value and then adds 1."],
    explain: [
      "Each call of `makeCounter` creates a new `n` and a new `start`. The two methods remember them. This is a closure.",
      "`return n++` returns the value before adding, `return ++n` the value after."
    ],
    tests: [
      { name: "Counts from start", code: "const c = makeCounter(5);\neq([c.next(), c.next(), c.next()], [5, 6, 7], \"three calls of next()\");" },
      { name: "Without start it begins at 1", code: "const c = makeCounter();\neq([c.next(), c.next()], [1, 2], \"two calls of next()\");" },
      { name: "Two counters are independent", code: "const c = makeCounter(1), d = makeCounter(10);\nc.next(); c.next();\neq(d.next(), 10, \"the first number of the second counter\");\neq(c.next(), 3, \"the third number of the first counter\");" },
      { name: "reset() goes back to start", code: "const c = makeCounter(5);\nc.next(); c.next(); c.reset();\neq(c.next(), 5, \"next() after reset()\");" }
    ] },
  { id: "e20-1", title: "Draw the grid", lvl: 2, lesson: "l20", src: "Lab 6, 5",
    task: [
      "`grid` is an array of 9 strings: `\"X\"`, `\"0\"` or `\"?\"` (empty). Write `printtt(grid)`, which **returns** a string with three lines.",
      "- each line looks like `| 1 | 2 | X |`, with single spaces as shown",
      "- a cell with a sign shows the sign, an empty cell shows its position, from 1 to 9",
      "- the lines are separated by `\\n`, with nothing after the last line",
      "For `[\"?\", \"?\", \"X\", \"?\", \"0\", \"?\", \"?\", \"?\", \"?\"]` the result is:",
      "    #norun",
      "    | 1 | 2 | X |",
      "    | 4 | 0 | 6 |",
      "    | 7 | 8 | 9 |"
    ],
    starter: { js: "const grid = [\"?\", \"?\", \"X\", \"?\", \"0\", \"?\", \"?\", \"?\", \"?\"];\n\nfunction printtt(grid) {\n\n}\n\nconsole.log(printtt(grid));" },
    solution: { js: "const grid = [\"?\", \"?\", \"X\", \"?\", \"0\", \"?\", \"?\", \"?\", \"?\"];\n\nfunction printtt(grid) {\n  const cells = grid.map((c, i) => c === \"?\" ? i + 1 : c);\n  const lines = [];\n  for (let i = 0; i < 9; i += 3) {\n    lines.push(\"| \" + cells.slice(i, i + 3).join(\" | \") + \" |\");\n  }\n  return lines.join(\"\\n\");\n}\n\nconsole.log(printtt(grid));" }, tab: "js",
    hints: ["First make the list of what each cell shows. Position = index + 1.", "slice(i, i + 3) takes one row. join(\" | \") puts the bars between the three cells.", "Collect the lines in an array and join them with \"\\n\"."],
    explain: [
      "`map` receives the index as its second argument, so the position is `i + 1`.",
      "`join` puts the separator only **between** elements. That is why there is no extra `\\n` at the end.",
      "A loop that builds one long string is also fine, but you have to take care of the end of each line."
    ],
    tests: [
      { name: "The example from the lab", code: "eq(printtt([\"?\", \"?\", \"X\", \"?\", \"0\", \"?\", \"?\", \"?\", \"?\"]), \"| 1 | 2 | X |\\n| 4 | 0 | 6 |\\n| 7 | 8 | 9 |\", \"the text\");" },
      { name: "A full grid", code: "eq(printtt([\"X\", \"0\", \"X\", \"X\", \"0\", \"0\", \"0\", \"X\", \"X\"]), \"| X | 0 | X |\\n| X | 0 | 0 |\\n| 0 | X | X |\", \"the text\");" },
      { name: "The array is not changed", code: "const g = Array(9).fill(\"?\");\nprinttt(g);\nassert(g.every(c => c === \"?\"), \"printtt must not change the grid itself.\");" }
    ] },
  { id: "e20-2", title: "The old cats", lvl: 1, lesson: "l20",
    task: [
      "Each cat is an object such as `{ name: \"Tigger\", age: 7 }`. Write `oldCats(cats)`, which returns an array of texts for the cats aged **6 or more**, in the same order:",
      "- `\"Tigger is 7 years old\"`",
      "Use `filter` and `map`."
    ],
    starter: { js: "const cats = [\n  { name: \"Tigger\", age: 7 }, { name: \"Whiskers\", age: 6 },\n  { name: \"Fluff\", age: 3 }, { name: \"Kit\", age: 2 }\n];\n\nfunction oldCats(cats) {\n  return cats.forEach(c => c.name + \" is \" + c.age + \" years old\");\n}\n\nconsole.log(oldCats(cats));" },
    solution: { js: "const cats = [\n  { name: \"Tigger\", age: 7 }, { name: \"Whiskers\", age: 6 },\n  { name: \"Fluff\", age: 3 }, { name: \"Kit\", age: 2 }\n];\n\nfunction oldCats(cats) {\n  return cats\n    .filter(c => c.age >= 6)\n    .map(c => c.name + \" is \" + c.age + \" years old\");\n}\n\nconsole.log(oldCats(cats));" }, tab: "js",
    hints: ["What does forEach return?", "First keep the right cats with filter, then make a text from each one with map."],
    explain: [
      "`forEach` always returns `undefined`. `map` returns the new array.",
      "The order matters: after `map` you only have texts, and a text has no `age` to filter by."
    ],
    tests: [
      { name: "The right cats, as texts", code: "eq(oldCats([{ name: \"Tigger\", age: 7 }, { name: \"Whiskers\", age: 6 }, { name: \"Fluff\", age: 3 }]), [\"Tigger is 7 years old\", \"Whiskers is 6 years old\"], \"the result\");" },
      { name: "No old cats: an empty array", code: "eq(oldCats([{ name: \"Kit\", age: 2 }]), [], \"the result\");" }
    ] },
  { id: "e20-3", title: "Is the position valid?", lvl: 2, lesson: "l20", src: "Lab 6, 7",
    task: [
      "Write `valid(pos)`. `pos` is the text that the player typed. The function returns `true` if both are true:",
      "- it is a whole number from 1 to 9",
      "- that cell of `grid` is empty (`\"?\"`). Position 1 is `grid[0]`",
      "In all other cases, also for `\"abc\"`, `\"\"` or `\"2.5\"`, it returns `false`."
    ],
    starter: { js: "const grid = [\"?\", \"?\", \"X\", \"?\", \"0\", \"?\", \"?\", \"?\", \"?\"];\n\nfunction valid(pos) {\n  return grid[pos] === \"?\";\n}\n\nconsole.log(valid(\"1\"), valid(\"3\"), valid(\"12\"));" },
    solution: { js: "const grid = [\"?\", \"?\", \"X\", \"?\", \"0\", \"?\", \"?\", \"?\", \"?\"];\n\nfunction valid(pos) {\n  const n = Number(pos);\n  return Number.isInteger(n) && n >= 1 && n <= 9 && grid[n - 1] === \"?\";\n}\n\nconsole.log(valid(\"1\"), valid(\"3\"), valid(\"12\"));" }, tab: "js",
    hints: ["Convert the text first. Number(\"abc\") is NaN, and Number.isInteger tells you if a value is a whole number.", "The player counts from 1, the array from 0."],
    explain: [
      "`&&` stops at the first false condition, so `grid[n - 1]` is read only for a good number.",
      "In fact `grid[n - 1] === \"?\"` alone would already refuse 12 or 2.5, because reading outside the array gives `undefined`. The separate conditions show the rule more clearly."
    ],
    tests: [
      { name: "Empty cells are valid", code: "eq(valid(\"1\"), true, 'valid(\"1\")');\neq(valid(\"9\"), true, 'valid(\"9\")');" },
      { name: "Taken cells are not", code: "eq(valid(\"3\"), false, 'valid(\"3\")');\neq(valid(\"5\"), false, 'valid(\"5\")');" },
      { name: "Outside the grid", code: "eq(valid(\"0\"), false, 'valid(\"0\")');\neq(valid(\"10\"), false, 'valid(\"10\")');\neq(valid(\"-1\"), false, 'valid(\"-1\")');" },
      { name: "Not a whole number", code: "eq(valid(\"abc\"), false, 'valid(\"abc\")');\neq(valid(\"\"), false, 'valid(\"\")');\neq(valid(\"2.5\"), false, 'valid(\"2.5\")');" }
    ] },
  { id: "e20-4", title: "The best scores", lvl: 2, lesson: "l20",
    task: [
      "Write `best(scores, n)`, which returns a new array with the `n` largest numbers, the largest first.",
      "- `best([9, 100, 25], 2)` is `[100, 25]`",
      "- the array `scores` must stay as it was"
    ],
    starter: { js: "function best(scores, n) {\n  return scores.sort().slice(0, n);\n}\n\nconsole.log(best([9, 100, 25], 2));" },
    solution: { js: "function best(scores, n) {\n  return scores.slice().sort((a, b) => b - a).slice(0, n);\n}\n\nconsole.log(best([9, 100, 25], 2));" }, tab: "js",
    hints: ["sort without a function compares as text.", "b - a sorts from large to small.", "sort changes the array itself. Sort a copy: scores.slice() or [...scores]."],
    explain: [
      "Three steps: copy, sort descending, take the first n.",
      "The first `slice()` is the one that is easy to forget. Without it the result is right, but the caller's array has been reordered."
    ],
    tests: [
      { name: "The two largest", code: "eq(best([9, 100, 25], 2), [100, 25], \"best([9, 100, 25], 2)\");" },
      { name: "Numbers with different lengths", code: "eq(best([5, 40, 300, 2000, 1], 3), [2000, 300, 40], \"best([5, 40, 300, 2000, 1], 3)\");" },
      { name: "The original array is not changed", code: "const s = [9, 100, 25];\nbest(s, 2);\neq(s, [9, 100, 25], \"scores after the call\");" }
    ] },
  { id: "e20-5", title: "Who won?", lvl: 3, lesson: "l20", src: "Lab 6, 9",
    task: [
      "Write `win(grid)`. If there are three equal signs in a row, a column or a diagonal, it returns that sign, `\"X\"` or `\"0\"`. Otherwise it returns `null`.",
      "Three empty cells (`\"?\"`) are not a win.",
      "The indexes of the cells are:",
      "    #norun",
      "    0 1 2",
      "    3 4 5",
      "    6 7 8"
    ],
    starter: { js: "const lines = [\n  [0, 1, 2]\n];\n\nfunction win(grid) {\n\n}\n\nconsole.log(win([\"X\", \"X\", \"X\", \"0\", \"0\", \"?\", \"?\", \"?\", \"?\"]));" },
    solution: { js: "const lines = [\n  [0, 1, 2], [3, 4, 5], [6, 7, 8],\n  [0, 3, 6], [1, 4, 7], [2, 5, 8],\n  [0, 4, 8], [2, 4, 6]\n];\n\nfunction win(grid) {\n  for (const [a, b, c] of lines) {\n    if (grid[a] !== \"?\" && grid[a] === grid[b] && grid[b] === grid[c]) {\n      return grid[a];\n    }\n  }\n  return null;\n}\n\nconsole.log(win([\"X\", \"X\", \"X\", \"0\", \"0\", \"?\", \"?\", \"?\", \"?\"]));" }, tab: "js",
    hints: ["There are 8 winning lines: 3 rows, 3 columns, 2 diagonals. Write them all in the array.", "For each line, compare the three cells with ===, two at a time, and check that they are not \"?\".", "return null comes after the loop, not inside it."],
    explain: [
      "Writing the eight lines as data makes the code short: one loop and one test.",
      "`grid[a] === grid[b] === grid[c]` does not work. The first comparison gives true or false, which is then compared with a string.",
      "A `return null` in an `else` inside the loop would stop after the first line."
    ],
    tests: [
      { name: "Rows", code: "eq(win([\"X\", \"X\", \"X\", \"0\", \"0\", \"?\", \"?\", \"?\", \"?\"]), \"X\", \"first row\");\neq(win([\"X\", \"X\", \"?\", \"X\", \"?\", \"?\", \"0\", \"0\", \"0\"]), \"0\", \"last row\");" },
      { name: "Columns", code: "eq(win([\"X\", \"0\", \"X\", \"?\", \"0\", \"?\", \"?\", \"0\", \"X\"]), \"0\", \"middle column\");\neq(win([\"0\", \"0\", \"X\", \"?\", \"?\", \"X\", \"?\", \"?\", \"X\"]), \"X\", \"last column\");" },
      { name: "Diagonals", code: "eq(win([\"X\", \"0\", \"0\", \"?\", \"X\", \"?\", \"?\", \"?\", \"X\"]), \"X\", \"diagonal from the top left\");\neq(win([\"X\", \"X\", \"0\", \"?\", \"0\", \"?\", \"0\", \"?\", \"X\"]), \"0\", \"diagonal from the top right\");" },
      { name: "No winner", code: "eq(win(Array(9).fill(\"?\")), null, \"an empty grid\");\neq(win([\"X\", \"0\", \"X\", \"X\", \"0\", \"0\", \"0\", \"X\", \"X\"]), null, \"a full grid without a line\");" }
    ] },
  { id: "e20-6", title: "A draw", lvl: 2, lesson: "l20", src: "Lab 6, 10",
    task: [
      "The function `win(grid)` is ready: it returns `\"X\"`, `\"0\"` or `null`. Write `draw(grid)`, which returns `true` if **all** cells are taken and nobody has won, otherwise `false`."
    ],
    starter: { js: "function win(grid) {\n  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  for (const [a, b, c] of lines) {\n    if (grid[a] !== \"?\" && grid[a] === grid[b] && grid[b] === grid[c]) return grid[a];\n  }\n  return null;\n}\n\nfunction draw(grid) {\n  return false;\n}" },
    solution: { js: "function win(grid) {\n  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n  for (const [a, b, c] of lines) {\n    if (grid[a] !== \"?\" && grid[a] === grid[b] && grid[b] === grid[c]) return grid[a];\n  }\n  return null;\n}\n\nfunction draw(grid) {\n  return !grid.includes(\"?\") && win(grid) === null;\n}" }, tab: "js",
    hints: ["includes(\"?\") tells you whether an empty cell is left.", "A full grid can also contain a winning line."],
    explain: [
      "Two conditions, joined with `&&`. The second one is easy to forget: the last sign can fill the grid **and** win.",
      "`grid.every(c => c !== \"?\")` is another way to say that the grid is full."
    ],
    tests: [
      { name: "Full, nobody won: draw", code: "eq(draw([\"X\", \"0\", \"X\", \"X\", \"0\", \"0\", \"0\", \"X\", \"X\"]), true, \"a full grid without a line\");" },
      { name: "Cells are left: no draw", code: "eq(draw([\"X\", \"0\", \"X\", \"X\", \"0\", \"0\", \"0\", \"X\", \"?\"]), false, \"one empty cell\");\neq(draw(Array(9).fill(\"?\")), false, \"an empty grid\");" },
      { name: "Full, but somebody won: no draw", code: "eq(draw([\"X\", \"X\", \"X\", \"0\", \"0\", \"X\", \"X\", \"0\", \"0\"]), false, \"a full grid with a winning row\");" }
    ] },
  { id: "e21-1", title: "A student with a method", lvl: 1, lesson: "l21",
    task: [
      "Create an object `student` with:",
      "- `name`: `\"Tigger\"`, `mark1`: 9, `mark2`: 10",
      "- a method `grade()` that returns the average of the two marks",
      "If a mark changes later, `grade()` must give the new average."
    ],
    starter: { js: "const student = {\n  name: \"Tigger\"\n};\n\nconsole.log(student);" },
    solution: { js: "const student = {\n  name: \"Tigger\",\n  mark1: 9,\n  mark2: 10,\n  grade() {\n    return (this.mark1 + this.mark2) / 2;\n  }\n};\n\nconsole.log(student.grade());" }, tab: "js",
    hints: ["Inside the method, the marks are this.mark1 and this.mark2.", "Mind the parentheses: the division is done before the addition."],
    explain: [
      "`this` is the object before the dot in `student.grade()`. The marks are read at each call, so a later change is seen.",
      "With an arrow function, `grade: () => ...`, `this` would not be the student and the result would be `NaN`."
    ],
    tests: [
      { name: "The properties are there", code: "eq(student.name, \"Tigger\", \"student.name\");\neq(student.mark1, 9, \"student.mark1\");\neq(student.mark2, 10, \"student.mark2\");" },
      { name: "grade() gives the average", code: "assert(typeof student.grade === \"function\", \"student.grade must be a function.\");\neq(student.grade(), 9.5, \"student.grade()\");" },
      { name: "grade() follows the marks", code: "student.mark1 = 5; student.mark2 = 6;\neq(student.grade(), 5.5, \"student.grade() after the marks changed\");" }
    ] },
  { id: "e21-2", title: "Birthday without side effects", lvl: 2, lesson: "l21",
    task: [
      "`birthday(cat)` should return a **new** object with the same properties and an `age` that is 1 higher. The cat that was given must stay as it was."
    ],
    starter: { js: "function birthday(cat) {\n  const older = cat;\n  older.age = older.age + 1;\n  return older;\n}\n\nconst tom = { name: \"Tom\", age: 6 };\nconst tom2 = birthday(tom);\nconsole.log(tom.age, tom2.age);" },
    solution: { js: "function birthday(cat) {\n  const older = { ...cat };\n  older.age = older.age + 1;\n  return older;\n}\n\nconst tom = { name: \"Tom\", age: 6 };\nconst tom2 = birthday(tom);\nconsole.log(tom.age, tom2.age);" }, tab: "js",
    hints: ["older = cat does not copy the object, it only gives it a second name.", "{ ...cat } makes a new object with the same properties."],
    explain: [
      "`{ ...cat }` puts all properties of `cat` into a new object. The copy is one level deep, which is enough here.",
      "Shorter: `return { ...cat, age: cat.age + 1 };`. The later `age` replaces the earlier one.",
      "`{ name: cat.name, age: cat.age + 1 }` would lose any other property, such as a colour."
    ],
    tests: [
      { name: "The new cat is one year older", code: "eq(birthday({ name: \"Kit\", age: 2 }).age, 3, \"the new age\");" },
      { name: "The old cat is unchanged", code: "const c = { name: \"Kit\", age: 2 };\nconst d = birthday(c);\neq(c.age, 2, \"the age of the original\");\nassert(c !== d, \"The function returned the same object, not a new one.\");" },
      { name: "All other properties are kept", code: "const d = birthday({ name: \"Kit\", age: 2, color: \"black\" });\neq(d.name, \"Kit\", \"name\"); eq(d.color, \"black\", \"color\");" }
    ] },
  { id: "e21-3", title: "The class Interval", lvl: 1, lesson: "l21",
    task: [
      "Write the example of the lecture with the word `class`. `new Interval(x, y)` creates an object with the properties `mx` = x and `my` = y, and two methods:",
      "- `belongs(z)`: `true` if z is between `mx` and `my`, ends included",
      "- `valid()`: `true` if `my` is at least `mx`"
    ],
    starter: { js: "class Interval {\n\n}\n\nconst a = new Interval(1, 4);\nconsole.log(a);" },
    solution: { js: "class Interval {\n  constructor(x, y) {\n    this.mx = x;\n    this.my = y;\n  }\n  belongs(z) {\n    return z >= this.mx && z <= this.my;\n  }\n  valid() {\n    return this.my >= this.mx;\n  }\n}\n\nconst a = new Interval(1, 4);\nconsole.log(a);" }, tab: "js",
    hints: ["The method called constructor runs at new. It stores the values in this.", "There is no comma and no word function between methods."],
    explain: [
      "The data (`mx`, `my`) belongs to each object. The methods are in `Interval.prototype`, one copy for all objects, exactly as in the older version on the slides.",
      "`mx <= z <= my` is not possible in JavaScript. Two comparisons and `&&` are needed."
    ],
    tests: [
      { name: "The constructor stores the ends", code: "const i = new Interval(1, 4);\neq(i.mx, 1, \"mx\"); eq(i.my, 4, \"my\");" },
      { name: "belongs() includes both ends", code: "const i = new Interval(1, 4);\neq([0, 1, 3, 4, 5].map(z => i.belongs(z)), [false, true, true, true, false], \"belongs for 0, 1, 3, 4, 5\");" },
      { name: "valid()", code: "eq(new Interval(1, 4).valid(), true, \"the interval 1 to 4\");\neq(new Interval(3, 3).valid(), true, \"the interval 3 to 3\");\neq(new Interval(4, 1).valid(), false, \"the interval 4 to 1\");" }
    ] },
  { id: "e21-4", title: "Repair the subclass from the slide", lvl: 3, lesson: "l21",
    task: [
      "This is the code from slide 16 of lecture 10. `IntervalD` is an interval **without its ends**, and it is valid only if the parent's test passes and the ends are different.",
      "Calling `valid()` stops with a TypeError. Repair it. The new `valid` must still **call the parent's** `valid`."
    ],
    starter: { js: "function Interval(x, y) { this.mx = x; this.my = y; }\nInterval.prototype.valid = function () { return this.my >= this.mx; };\n\nfunction IntervalD(x, y) { Interval.call(this, x, y); }\nIntervalD.prototype = Object.create(Interval.prototype);\nIntervalD.prototype.constructor = IntervalD;\n\nIntervalD.prototype.valid = function () {\n  return Interval.valid.call(this) && this.mx != this.my;\n};\n\nconsole.log(new IntervalD(5, 10).valid());" },
    solution: { js: "function Interval(x, y) { this.mx = x; this.my = y; }\nInterval.prototype.valid = function () { return this.my >= this.mx; };\n\nfunction IntervalD(x, y) { Interval.call(this, x, y); }\nIntervalD.prototype = Object.create(Interval.prototype);\nIntervalD.prototype.constructor = IntervalD;\n\nIntervalD.prototype.valid = function () {\n  return Interval.prototype.valid.call(this) && this.mx != this.my;\n};\n\nconsole.log(new IntervalD(5, 10).valid());" }, tab: "js",
    hints: ["Where is the parent's valid stored? Look at the second line.", "Interval is a function. The methods are in Interval.prototype.", ".call(this) must stay, so that the parent's method works on the current object."],
    explain: [
      "`Interval.valid` is `undefined`, and `undefined.call` is the TypeError. The method is at `Interval.prototype.valid`.",
      "Without `.call(this)`, the call `Interval.prototype.valid()` would use `Interval.prototype` as `this`, which has no `mx` and `my`: the comparison of two `undefined` values gives false.",
      "In a class you would write `super.valid()`."
    ],
    tests: [
      { name: "Different ends: valid", code: "eq(new IntervalD(5, 10).valid(), true, \"5 to 10\");" },
      { name: "Equal ends or wrong order: not valid", code: "eq(new IntervalD(5, 5).valid(), false, \"5 to 5\");\neq(new IntervalD(9, 3).valid(), false, \"9 to 3\");" },
      { name: "The parent works as before", code: "eq(new Interval(5, 5).valid(), true, \"an ordinary Interval from 5 to 5\");" },
      { name: "The parent's method is really called", code: "Interval.prototype.valid = () => false;\neq(new IntervalD(5, 10).valid(), false, \"valid() when the parent's valid() says false\");" }
    ] },
  { id: "e21-5", title: "The lost this", lvl: 2, lesson: "l21",
    task: [
      "`team.list()` should return `[\"Ana (Lions)\", \"Dan (Lions)\"]`. Instead it stops with a TypeError, because `this` is lost in the inner function. Repair it. The name must still come from the property `name` of the object."
    ],
    starter: { js: "\"use strict\";\nconst team = {\n  name: \"Lions\",\n  players: [\"Ana\", \"Dan\"],\n  list() {\n    return this.players.map(function (p) {\n      return p + \" (\" + this.name + \")\";\n    });\n  }\n};\n\nconsole.log(team.list());" },
    solution: { js: "\"use strict\";\nconst team = {\n  name: \"Lions\",\n  players: [\"Ana\", \"Dan\"],\n  list() {\n    return this.players.map(p => p + \" (\" + this.name + \")\");\n  }\n};\n\nconsole.log(team.list());" }, tab: "js",
    hints: ["map calls your function without an object before the dot. What is this then?", "Which kind of function takes this from outside?"],
    explain: [
      "An ordinary `function` gets a new `this` at each call, and `map` calls it without an object. An arrow function has none of its own and uses the `this` of `list`, which is `team`.",
      "Two other correct ways: give `this` as the second argument, `map(function ..., this)`, as on slide 58 of lecture 6, or save it first: `const self = this;`."
    ],
    tests: [
      { name: "The list has the right texts", code: "eq(team.list(), [\"Ana (Lions)\", \"Dan (Lions)\"], \"team.list()\");" },
      { name: "The name is read from the object", code: "team.name = \"Bears\";\neq(team.list(), [\"Ana (Bears)\", \"Dan (Bears)\"], \"team.list() after the name changed\");" }
    ] },
  { id: "e21-6", title: "Two games in parallel", lvl: 3, lesson: "l21", src: "Lab 6, 14",
    task: [
      "To play two games at once, each game must be an object with its own grid. Write a class `Game`:",
      "- `new Game()` has a property `grid` with nine `\"?\"`",
      "- `place(pos, sign)`: if `pos` is a whole number from 1 to 9 and the cell is empty, writes `sign` there and returns `true`. Otherwise changes nothing and returns `false`",
      "- `win()`: returns `\"X\"` or `\"0\"` if there are three in a line, otherwise `null`",
      "- `draw()`: `true` if the grid is full and nobody has won",
      "The array `lines` is given."
    ],
    starter: { js: "const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n\nclass Game {\n\n}\n\nconst g1 = new Game(), g2 = new Game();" },
    solution: { js: "const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n\nclass Game {\n  constructor() {\n    this.grid = Array(9).fill(\"?\");\n  }\n  place(pos, sign) {\n    if (this.grid[pos - 1] !== \"?\") return false;\n    this.grid[pos - 1] = sign;\n    return true;\n  }\n  win() {\n    for (const [a, b, c] of lines) {\n      const s = this.grid[a];\n      if (s !== \"?\" && s === this.grid[b] && s === this.grid[c]) return s;\n    }\n    return null;\n  }\n  draw() {\n    return !this.grid.includes(\"?\") && this.win() === null;\n  }\n}\n\nconst g1 = new Game(), g2 = new Game();" }, tab: "js",
    hints: ["Create the grid in the constructor, so each game gets its own array.", "Reading outside an array gives undefined, which is not \"?\".", "In a method you reach the other methods with this: this.win()."],
    explain: [
      "If the grid were one array outside the class, both games would share it.",
      "`place` needs a single test: for positions such as 0, 12 or 2.5 the cell is `undefined`, which is different from `\"?\"`, so the answer is `false`.",
      "`Array(9).fill(\"?\")` creates nine cells in one line. A loop with `push` is just as good."
    ],
    tests: [
      { name: "A new game is empty", code: "eq(new Game().grid, Array(9).fill(\"?\"), \"the grid of a new game\");" },
      { name: "place() writes the sign", code: "const g = new Game();\neq(g.place(5, \"X\"), true, 'place(5, \"X\")');\neq(g.grid[4], \"X\", \"the cell in the middle\");" },
      { name: "place() refuses bad positions", code: "const g = new Game();\ng.place(5, \"X\");\neq(g.place(5, \"0\"), false, \"a taken cell\");\neq(g.grid[4], \"X\", \"the taken cell afterwards\");\neq(g.place(0, \"0\"), false, \"position 0\");\neq(g.place(10, \"0\"), false, \"position 10\");\neq(g.grid.length, 9, \"the number of cells\");" },
      { name: "win() finds a line", code: "const g = new Game();\neq(g.win(), null, \"win() in a new game\");\n[3, 5, 7].forEach(p => g.place(p, \"0\"));\neq(g.win(), \"0\", \"win() with a full diagonal\");" },
      { name: "draw()", code: "const g = new Game();\neq(g.draw(), false, \"draw() in a new game\");\n[\"X\", \"0\", \"X\", \"X\", \"0\", \"0\", \"0\", \"X\", \"X\"].forEach((s, i) => g.place(i + 1, s));\neq(g.draw(), true, \"draw() in a full game without a line\");" },
      { name: "Two games do not share a grid", code: "const a = new Game(), b = new Game();\na.place(1, \"X\");\neq(b.grid[0], \"?\", \"the first cell of the second game\");" }
    ] },
  { id: "e22-1", title: "Capital letter first", lvl: 1, lesson: "l22",
    task: [
      "Write `capitalize(word)`: the first letter becomes a capital and all others become small. `capitalize(\"tIGGER\")` is `\"Tigger\"`.",
      "The empty string gives the empty string."
    ],
    starter: { js: "function capitalize(word) {\n  word.toLowerCase();\n  word[0] = word[0].toUpperCase();\n  return word;\n}\n\nconsole.log(capitalize(\"tIGGER\"));" },
    solution: { js: "function capitalize(word) {\n  return word.slice(0, 1).toUpperCase() + word.slice(1).toLowerCase();\n}\n\nconsole.log(capitalize(\"tIGGER\"));" }, tab: "js",
    hints: ["A string cannot be changed. Build a new one from two pieces.", "word.slice(1) is everything after the first letter."],
    explain: [
      "In the starter, the result of `toLowerCase()` is thrown away, and assigning to `word[0]` does nothing.",
      "`word.slice(0, 1)` or `word.charAt(0)` is safer than `word[0]`: for the empty string `word[0]` is `undefined`, and `undefined.toUpperCase()` is a TypeError."
    ],
    tests: [
      { name: "Mixed letters", code: "eq(capitalize(\"tIGGER\"), \"Tigger\", 'capitalize(\"tIGGER\")');\neq(capitalize(\"ana\"), \"Ana\", 'capitalize(\"ana\")');" },
      { name: "One letter and the empty string", code: "eq(capitalize(\"a\"), \"A\", 'capitalize(\"a\")');\neq(capitalize(\"\"), \"\", 'capitalize(\"\")');" }
    ] },
  { id: "e22-2", title: "Roll the dice", lvl: 1, lesson: "l22",
    task: [
      "Write `randInt(min, max)`, which returns a random **whole** number from `min` to `max`, both included. Use `Math.random()`."
    ],
    starter: { js: "function randInt(min, max) {\n  return Math.random() * max;\n}\n\nconsole.log(randInt(1, 6));" },
    solution: { js: "function randInt(min, max) {\n  return Math.floor(Math.random() * (max - min + 1)) + min;\n}\n\nconsole.log(randInt(1, 6));" }, tab: "js",
    hints: ["How many different numbers are there from min to max? From 1 to 6 there are 6, from 5 to 7 there are 3.", "Math.floor(Math.random() * n) gives 0 to n - 1. Then move the result up by min."],
    explain: [
      "There are `max - min + 1` possible numbers. `Math.floor` makes them 0, 1, 2, ..., and `+ min` moves them to the right place.",
      "Leaving out the `+ 1` is the usual mistake: then `max` never comes up. With `Math.round`, the first and last number come up half as often as the others."
    ],
    tests: [
      { name: "Always whole and inside the limits", code: "for (let i = 0; i < 500; i++) {\n  const n = randInt(1, 6);\n  assert(Number.isInteger(n) && n >= 1 && n <= 6, \"randInt(1, 6) gave \" + n + \".\");\n}" },
      { name: "Every number can come up", code: "const seen = new Set();\nfor (let i = 0; i < 1000; i++) seen.add(randInt(5, 8));\neq([...seen].sort(), [5, 6, 7, 8], \"the numbers seen in 1000 calls of randInt(5, 8)\");" },
      { name: "Only one possible number", code: "eq(randInt(3, 3), 3, \"randInt(3, 3)\");" }
    ] },
  { id: "e22-3", title: "A random quote", lvl: 2, lesson: "l22", src: "Exam 28 January 2025, 10",
    task: [
      "In the exam, a click on a rose shows a random quote from a list. Here you write only the part that chooses it.",
      "Write `randomQuote(quotes)`: it picks a random element of the array and returns the text `character: quote`, for example `Cooper: Damn fine coffee`. Each object has the properties `character` and `quote`.",
      "Every element must be possible, and it must work for a list of any length."
    ],
    starter: { js: "const quotes = [\n  { character: \"Cooper\", quote: \"Damn fine coffee\" },\n  { character: \"Log Lady\", quote: \"My log saw something\" },\n  { character: \"Giant\", quote: \"It is happening again\" }\n];\n\nfunction randomQuote(quotes) {\n  return quotes[0];\n}\n\nconsole.log(randomQuote(quotes));" },
    solution: { js: "const quotes = [\n  { character: \"Cooper\", quote: \"Damn fine coffee\" },\n  { character: \"Log Lady\", quote: \"My log saw something\" },\n  { character: \"Giant\", quote: \"It is happening again\" }\n];\n\nfunction randomQuote(quotes) {\n  const q = quotes[Math.floor(Math.random() * quotes.length)];\n  return `${q.character}: ${q.quote}`;\n}\n\nconsole.log(randomQuote(quotes));" }, tab: "js",
    hints: ["A random index: Math.floor(Math.random() * quotes.length).", "Store the chosen object in a variable. If you choose twice, the name and the quote may not belong together."],
    explain: [
      "`Math.random()` is always below 1, so the index is at most `length - 1`. With `Math.round` you would sometimes get `quotes[length]`, which is `undefined`.",
      "Learn this line by heart. The same choice is needed in all the recent papers."
    ],
    tests: [
      { name: "The text has the right form", code: "eq(randomQuote([{ character: \"Cooper\", quote: \"Diane\" }]), \"Cooper: Diane\", \"with a list of one quote\");" },
      { name: "Every quote can come up, and nothing else", code: "const list = [\"a\", \"b\", \"c\", \"d\"].map(x => ({ character: x, quote: x + x })), seen = new Set();\nfor (let i = 0; i < 1000; i++) seen.add(randomQuote(list));\neq([...seen].sort(), [\"a: aa\", \"b: bb\", \"c: cc\", \"d: dd\"], \"the texts seen in 1000 calls\");" }
    ] },
  { id: "e22-4", title: "Show a date", lvl: 2, lesson: "l22",
    task: [
      "Write `formatDate(d)`. It gets a `Date` object and returns the text `day.month.year`, with **two digits** for the day and the month.",
      "`formatDate(new Date(2027, 0, 5))` is `\"05.01.2027\"`."
    ],
    starter: { js: "function formatDate(d) {\n  return d.getDay() + \".\" + d.getMonth() + \".\" + d.getFullYear();\n}\n\nconsole.log(formatDate(new Date(2027, 0, 5)));" },
    solution: { js: "function formatDate(d) {\n  const day = String(d.getDate()).padStart(2, \"0\");\n  const month = String(d.getMonth() + 1).padStart(2, \"0\");\n  return `${day}.${month}.${d.getFullYear()}`;\n}\n\nconsole.log(formatDate(new Date(2027, 0, 5)));" }, tab: "js",
    hints: ["getDay() is the day of the week. Which method gives the day of the month?", "Months start at 0.", "String(5).padStart(2, \"0\") is \"05\". An if for numbers under 10 works too."],
    explain: [
      "Two traps in one line: `getDay()` is 0 to 6 for Sunday to Saturday, and `getMonth()` is 0 for January.",
      "`padStart(2, \"0\")` fills the text with zeros on the left until it has 2 characters. It is a string method, so the number is converted first."
    ],
    tests: [
      { name: "5 January 2027", code: "eq(formatDate(new Date(2027, 0, 5)), \"05.01.2027\", \"the text\");" },
      { name: "31 December 2026", code: "eq(formatDate(new Date(2026, 11, 31)), \"31.12.2026\", \"the text\");" },
      { name: "10 October 2025", code: "eq(formatDate(new Date(2025, 9, 10)), \"10.10.2025\", \"the text\");" }
    ] },
  { id: "e22-5", title: "The computer moves", lvl: 2, lesson: "l22", src: "Lab 6, 12",
    task: [
      "`valid(pos)` is ready: it says whether position `pos` (1 to 9) is free. Write `computerMove()`:",
      "- choose a random position from 1 to 9 with `Math.random()`",
      "- if it is not valid, choose again until it is",
      "- write `\"0\"` into that cell of `grid` and return the position",
      "You may assume that at least one cell is free."
    ],
    starter: { js: "const grid = [\"X\", \"?\", \"?\", \"?\", \"0\", \"?\", \"?\", \"?\", \"X\"];\n\nfunction valid(pos) {\n  return grid[pos - 1] === \"?\";\n}\n\nfunction computerMove() {\n\n}\n\nconsole.log(computerMove(), grid);" },
    solution: { js: "const grid = [\"X\", \"?\", \"?\", \"?\", \"0\", \"?\", \"?\", \"?\", \"X\"];\n\nfunction valid(pos) {\n  return grid[pos - 1] === \"?\";\n}\n\nfunction computerMove() {\n  let pos;\n  do {\n    pos = Math.floor(Math.random() * 9) + 1;\n  } while (!valid(pos));\n  grid[pos - 1] = \"0\";\n  return pos;\n}\n\nconsole.log(computerMove(), grid);" }, tab: "js",
    hints: ["Math.floor(Math.random() * 9) + 1 is a position from 1 to 9.", "do { ... } while (!valid(pos)) repeats until the position is good.", "The lab suggests calling computerMove() again. Then you must write return computerMove();"],
    explain: [
      "`do ... while` fits well, because a position must be chosen at least once. `pos` is declared before the loop, since the condition is outside the block.",
      "The version from the lab is also correct: `if (!valid(pos)) return computerMove();`. Without the word `return` there, the function would go on and overwrite a taken cell."
    ],
    tests: [
      { name: "One \"0\" is added in a free cell", code: "grid.splice(0, 9, \"X\", \"?\", \"?\", \"?\", \"0\", \"?\", \"?\", \"?\", \"X\");\nconst p = computerMove();\nassert(Number.isInteger(p) && p >= 1 && p <= 9, \"computerMove() must return a position from 1 to 9.\");\neq(grid[p - 1], \"0\", \"the cell at the returned position\");\neq(grid.filter(c => c === \"0\").length, 2, 'the number of \"0\" in the grid');" },
      { name: "Taken cells are never overwritten", code: "for (let i = 0; i < 50; i++) {\n  grid.splice(0, 9, \"X\", \"X\", \"0\", \"X\", \"0\", \"0\", \"?\", \"X\", \"X\");\n  eq(computerMove(), 7, \"the only free position\");\n  eq(grid, [\"X\", \"X\", \"0\", \"X\", \"0\", \"0\", \"0\", \"X\", \"X\"], \"the grid after the move\");\n}" },
      { name: "The choice is random", code: "const seen = new Set();\nfor (let i = 0; i < 300; i++) {\n  grid.splice(0, 9, ...Array(9).fill(\"?\"));\n  seen.add(computerMove());\n}\neq([...seen].sort(), [1, 2, 3, 4, 5, 6, 7, 8, 9], \"the positions seen in 300 moves\");" }
    ] },
  { id: "e22-6", title: "The whole game", lvl: 3, lesson: "l22", src: "Lab 6, 8, 11 and 13",
    task: [
      "The helper functions are ready. Do not change them. Write `play()`, which plays one game. The player is X and starts, the computer is 0.",
      "- ask for a position with `prompt`. The text contains `printtt()` and the question `Where do you want to place the next sign?`",
      "- if the answer is `null` (Cancel), end the game at once",
      "- if the position is not valid, show `Not a valid position!` with `alert` and ask again",
      "- otherwise write `\"X\"` into the grid, then let `computerMove()` play, and go on",
      "After **every** move, of the player or the computer, look at the state of the game. If it is over, show one of these messages with `alert` and stop:",
      "- X won: `Congratulations, you won!`",
      "- 0 won: `You lost :(`",
      "- draw: `Draw!`",
      "The button on the page calls `play()`."
    ],
    starter: { html: "<button onclick=\"play()\">Play</button>", js: "const grid = Array(9).fill(\"?\");\nconst lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n\nfunction printtt() {\n  const c = grid.map((s, i) => s === \"?\" ? i + 1 : s);\n  return [0, 3, 6].map(i => `| ${c.slice(i, i + 3).join(\" | \")} |`).join(\"\\n\");\n}\nfunction valid(pos) { return grid[pos - 1] === \"?\"; }\nfunction win() {\n  for (const [a, b, c] of lines)\n    if (grid[a] !== \"?\" && grid[a] === grid[b] && grid[b] === grid[c]) return grid[a];\n  return null;\n}\nfunction draw() { return !grid.includes(\"?\") && win() === null; }\nfunction computerMove() {\n  let pos;\n  do { pos = Math.floor(Math.random() * 9) + 1; } while (!valid(pos));\n  grid[pos - 1] = \"0\";\n}\n\nfunction play() {\n  grid.fill(\"?\");\n\n}" },
    solution: { html: "<button onclick=\"play()\">Play</button>", js: "const grid = Array(9).fill(\"?\");\nconst lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];\n\nfunction printtt() {\n  const c = grid.map((s, i) => s === \"?\" ? i + 1 : s);\n  return [0, 3, 6].map(i => `| ${c.slice(i, i + 3).join(\" | \")} |`).join(\"\\n\");\n}\nfunction valid(pos) { return grid[pos - 1] === \"?\"; }\nfunction win() {\n  for (const [a, b, c] of lines)\n    if (grid[a] !== \"?\" && grid[a] === grid[b] && grid[b] === grid[c]) return grid[a];\n  return null;\n}\nfunction draw() { return !grid.includes(\"?\") && win() === null; }\nfunction computerMove() {\n  let pos;\n  do { pos = Math.floor(Math.random() * 9) + 1; } while (!valid(pos));\n  grid[pos - 1] = \"0\";\n}\n\nfunction isOver() {\n  if (win() === \"X\") alert(\"Congratulations, you won!\");\n  else if (win() === \"0\") alert(\"You lost :(\");\n  else if (draw()) alert(\"Draw!\");\n  else return false;\n  return true;\n}\n\nfunction play() {\n  grid.fill(\"?\");\n  while (true) {\n    const pos = prompt(printtt() + \"\\nWhere do you want to place the next sign?\");\n    if (pos === null) return;\n    if (!valid(pos)) {\n      alert(\"Not a valid position!\");\n      continue;\n    }\n    grid[pos - 1] = \"X\";\n    if (isOver()) return;\n    computerMove();\n    if (isOver()) return;\n  }\n}" }, lock: ["html"], tab: "js",
    hints: ["Use while (true) and leave the function with return when the game is over.", "The state is checked twice in each turn. Put that check into its own function that returns true or false.", "continue jumps back to the start of the loop, so the question is asked again."],
    explain: [
      "Why check after each move? If the player fills the last cell, `computerMove()` would look for a free cell for ever, and the page would freeze.",
      "`valid(pos)` works with the text from `prompt`, because `pos - 1` converts it to a number.",
      "The helper `isOver` avoids writing the three messages twice. `while (!isOver()) { ... }` does not work so easily, as the check is also needed in the middle of a turn."
    ],
    tests: [
      { name: "The question shows the grid, and Cancel ends the game", code: "play();\neq(alerts.length, 1, \"the number of dialogs after Cancel\");\nassert(alerts[0].includes(\"| 1 | 2 | 3 |\") && alerts[0].includes(\"Where do you want to place the next sign?\"), \"The prompt must show the grid and the question.\");", prompt: null },
      { name: "The player wins", code: "const answers = [\"1\", \"2\", \"3\"], free = [4, 5], said = [];\nwindow.prompt = () => answers.length ? answers.shift() : null;\nwindow.alert = t => said.push(t);\nwindow.computerMove = () => { grid[free.shift() - 1] = \"0\"; };\nplay();\neq(said, [\"Congratulations, you won!\"], \"the messages\");\neq(grid.join(\"\"), \"XXX00????\", \"the grid at the end\");" },
      { name: "The computer wins", code: "const answers = [\"1\", \"2\", \"9\"], free = [4, 5, 6], said = [];\nwindow.prompt = () => answers.length ? answers.shift() : null;\nwindow.alert = t => said.push(t);\nwindow.computerMove = () => { grid[free.shift() - 1] = \"0\"; };\nplay();\neq(said, [\"You lost :(\"], \"the messages\");" },
      { name: "A draw after the player's ninth sign", code: "const answers = [\"1\", \"3\", \"4\", \"8\", \"9\"], free = [2, 5, 6, 7], said = [];\nwindow.prompt = () => answers.length ? answers.shift() : null;\nwindow.alert = t => said.push(t);\nwindow.computerMove = () => { if (!free.length) throw new Error(\"The computer moved although the grid was full.\"); grid[free.shift() - 1] = \"0\"; };\nplay();\neq(said, [\"Draw!\"], \"the messages\");" },
      { name: "A bad position gives a warning and a new question", code: "const answers = [\"12\", \"abc\", \"1\", \"1\", null], free = [5], said = [];\nlet asked = 0;\nwindow.prompt = () => { asked++; return answers.length ? answers.shift() : null; };\nwindow.alert = t => said.push(t);\nwindow.computerMove = () => { grid[free.shift() - 1] = \"0\"; };\nplay();\neq(said, Array(3).fill(\"Not a valid position!\"), \"the messages\");\neq(asked, 5, \"the number of questions\");\neq(grid.join(\"\"), \"X???0????\", \"the grid at the end\");" }
    ] }
]);
