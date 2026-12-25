window.WEB_EX = (window.WEB_EX || []).concat([
  { id: "e23-1", title: "Count the special headings", lvl: 1, lesson: "l23", src: "Lecture 7, slide 16", lock: ["html"], tab: "js",
    task: [
      "Write the function `countSpecial()`. It **returns** the number of `h1` elements that are direct children of a `section` with the class `special`.",
      "The page can change between two calls, so the function must count again each time.",
      "For the page you see here the answer is 2."
    ],
    starter: {"html":"<section class=\"special\">\n  <h1>One</h1>\n  <h1>Two</h1>\n  <div><h1>Too deep</h1></div>\n</section>\n<section>\n  <h1>Not special</h1>\n</section>\n<h1>Outside</h1>","js":"function countSpecial() {\n\n}"},
    solution: {"html":"<section class=\"special\">\n  <h1>One</h1>\n  <h1>Two</h1>\n  <div><h1>Too deep</h1></div>\n</section>\n<section>\n  <h1>Not special</h1>\n</section>\n<h1>Outside</h1>","js":"function countSpecial() {\n  return document.querySelectorAll(\"section.special > h1\").length;\n}"},
    hints: [
      "Write the condition as a CSS selector first. \"Direct child\" is the sign `>`.",
      "`document.querySelectorAll(selector)` gives a list, and a list has a `length`."
    ],
    explain: [
      "`section.special` has no space: the same element is a section **and** has the class. `> h1` takes only its children, so the heading inside the `div` is not counted.",
      "The function asks the page again at each call. If you store the list outside the function, `querySelectorAll` gives an old photo."
    ],
    tests: [
      {"name":"countSpecial() returns 2 for this page","code":"eq(countSpecial(), 2, \"The result of countSpecial()\");"},
      {"name":"A new heading added later is counted too","code":"countSpecial();\nconst h = document.createElement(\"h1\"); $(\"section.special\").append(h);\neq(countSpecial(), 3, \"After one more h1 was added to section.special\");"},
      {"name":"Without special sections the result is 0","code":"$(\"section.special\").className = \"\";\neq(countSpecial(), 0, \"After the class special was removed\");"}
    ] },
  { id: "e23-2", title: "Colour what you find", lvl: 1, lesson: "l23", lock: ["html"], tab: "js",
    task: [
      "Use JavaScript only. The HTML must stay as it is.",
      "- The **first** element with the class `note` gets the text colour `red`.",
      "- **All** the `li` elements inside `#menu` get the background colour `gold`.",
      "- The other elements do not change."
    ],
    starter: {"html":"<p class=\"note\">First note</p>\n<p class=\"note\">Second note</p>\n<ul id=\"menu\">\n  <li>Soup</li>\n  <li>Pizza</li>\n  <li>Cake</li>\n</ul>\n<ul>\n  <li>Not in the menu</li>\n</ul>","js":"// your code"},
    solution: {"html":"<p class=\"note\">First note</p>\n<p class=\"note\">Second note</p>\n<ul id=\"menu\">\n  <li>Soup</li>\n  <li>Pizza</li>\n  <li>Cake</li>\n</ul>\n<ul>\n  <li>Not in the menu</li>\n</ul>","js":"document.querySelector(\".note\").style.color = \"red\";\n\nfor (const li of document.querySelectorAll(\"#menu li\")) {\n  li.style.backgroundColor = \"gold\";\n}"},
    hints: [
      "One element: `querySelector`. Many elements: `querySelectorAll` and a loop.",
      "The CSS name `background-color` is `backgroundColor` in JavaScript."
    ],
    explain: [
      "`querySelector` already gives the first match, so no index is needed.",
      "A list has no `style`. You have to go through its elements, with `for ... of` or with `forEach`."
    ],
    tests: [
      {"name":"The first note is red","code":"eq(css($$(\".note\")[0], \"color\"), rgb(\"red\"), \"Colour of the first note\");"},
      {"name":"The second note did not change","code":"assert(css($$(\".note\")[1], \"color\") !== rgb(\"red\"), \"The second note must not be red.\");"},
      {"name":"All three items of the menu are gold","code":"$$(\"#menu li\").forEach((li, i) => eq(css(li, \"background-color\"), rgb(\"gold\"), \"Background of menu item \" + (i + 1)));"},
      {"name":"The item outside the menu did not change","code":"assert(css(\"ul:not(#menu) li\", \"background-color\") !== rgb(\"gold\"), \"The item of the other list must not be gold.\");"}
    ] },
  { id: "e23-3", title: "Rename a class", lvl: 2, lesson: "l23", src: "Lecture 7, slide 20", lock: ["html"], tab: "js",
    task: [
      "The lecture shows a loop that should change the class `old` into `new`, but it misses every second element. Repair it.",
      "Write the function `rename(oldName, newName)`:",
      "- every element with the class `oldName` loses it and gets the class `newName`,",
      "- its other classes stay."
    ],
    starter: {"html":"<p class=\"old\">A</p>\n<p class=\"old big\">B</p>\n<p class=\"old\">C</p>\n<p class=\"other\">D</p>\n<p class=\"old\">E</p>","js":"function rename(oldName, newName) {\n  const collection = document.getElementsByClassName(oldName);\n  for (let i = 0; i < collection.length; i++) {\n    collection[i].className = newName;\n  }\n}"},
    solution: {"html":"<p class=\"old\">A</p>\n<p class=\"old big\">B</p>\n<p class=\"old\">C</p>\n<p class=\"other\">D</p>\n<p class=\"old\">E</p>","js":"function rename(oldName, newName) {\n  for (const el of document.querySelectorAll(\".\" + oldName)) {\n    el.classList.remove(oldName);\n    el.classList.add(newName);\n  }\n}"},
    hints: [
      "`getElementsByClassName` gives a live list. What happens to it when an element loses the class?",
      "Use a static list, `querySelectorAll`. Do not forget the dot in front of the name.",
      "`className = ...` deletes the other classes. `classList` does not."
    ],
    explain: [
      "When the first element loses the class, the live list gets shorter and the second element takes its place. Then `i` becomes 1 and the second element is never visited.",
      "`querySelectorAll` makes a list that does not change. `while (collection.length > 0) collection[0]...` is also a good solution."
    ],
    tests: [
      {"name":"All four elements are renamed","code":"rename(\"old\", \"new\"); eq($$(\".old\").length, 0, \"Elements that still have the class old\"); eq($$(\".new\").length, 4, \"Elements with the class new\");"},
      {"name":"The other classes stay","code":"rename(\"old\", \"new\"); assert($$(\"p\")[1].classList.contains(\"big\"), \"Paragraph B lost its class big.\");"},
      {"name":"Elements without the class do not change","code":"rename(\"old\", \"new\"); eq($$(\"p\")[3].className, \"other\", \"Class of paragraph D\");"},
      {"name":"It works with other names","code":"rename(\"other\", \"x\"); eq($$(\".x\").length, 1, \"Elements with the class x\"); eq($$(\".old\").length, 4, \"Elements with the class old\");"}
    ] },
  { id: "e23-4", title: "The n-th child", lvl: 2, lesson: "l23", src: "Lab 7, 4", lock: ["html"], tab: "js",
    task: [
      "Write the function `getNthChild(element, n)`. It returns the `n`-th **element** child of `element`, counting from **1**.",
      "If there is no such child, it returns `null`.",
      "Text and comments do not count as children here."
    ],
    starter: {"html":"<ul id=\"list\">\n  <!-- drinks -->\n  <li>tea</li>\n  <li>coffee</li>\n  <li>water</li>\n</ul>\n<p id=\"empty\">only text</p>","js":"function getNthChild(element, n) {\n\n}"},
    solution: {"html":"<ul id=\"list\">\n  <!-- drinks -->\n  <li>tea</li>\n  <li>coffee</li>\n  <li>water</li>\n</ul>\n<p id=\"empty\">only text</p>","js":"function getNthChild(element, n) {\n  return element.children[n - 1] || null;\n}"},
    hints: [
      "`children` or `childNodes`? One of them also contains the spaces and the comment.",
      "Lists count from 0, the task counts from 1.",
      "`children[10]` is `undefined` when it does not exist. The task wants `null`."
    ],
    explain: [
      "`children` contains only elements. `n - 1` changes the counting from 1 to the counting from 0.",
      "`undefined || null` gives `null`, and an element is always \"true\", so it is returned as it is."
    ],
    tests: [
      {"name":"The first and the third child","code":"eq(getNthChild($(\"#list\"), 1), $$(\"li\")[0], \"getNthChild(list, 1)\"); assert(getNthChild($(\"#list\"), 1) === $$(\"li\")[0], \"getNthChild(list, 1) must be the item tea.\"); assert(getNthChild($(\"#list\"), 3) === $$(\"li\")[2], \"getNthChild(list, 3) must be the item water.\");"},
      {"name":"null when the number is too big","code":"eq(getNthChild($(\"#list\"), 4), null, \"getNthChild(list, 4)\");"},
      {"name":"null for an element that contains only text","code":"eq(getNthChild($(\"#empty\"), 1), null, \"getNthChild(empty, 1)\");"}
    ] },
  { id: "e23-5", title: "The script that runs too early", lvl: 2, lesson: "l23", src: "Lecture 7, slides 12 and 13", tab: "html",
    task: [
      "This page should show the title **Ready** and, in the element `#n`, the number of list items. It shows neither, because the script runs before the body exists.",
      "Repair the page. You may move the script or change the JavaScript, but keep the elements of the page."
    ],
    starter: {"html":"<!DOCTYPE html>\n<html>\n  <head>\n    <title>Too early</title>\n    <script>\n      document.querySelector(\"h1\").textContent = \"Ready\";\n      document.getElementById(\"n\").textContent = document.querySelectorAll(\"li\").length;\n    <\/script>\n  </head>\n  <body>\n    <h1>Loading</h1>\n    <ul>\n      <li>a</li>\n      <li>b</li>\n      <li>c</li>\n    </ul>\n    <p>Items: <span id=\"n\">?</span></p>\n  </body>\n</html>"},
    solution: {"html":"<!DOCTYPE html>\n<html>\n  <head>\n    <title>Too early</title>\n    <script>\n      window.addEventListener(\"load\", function () {\n        document.querySelector(\"h1\").textContent = \"Ready\";\n        document.getElementById(\"n\").textContent = document.querySelectorAll(\"li\").length;\n      });\n    <\/script>\n  </head>\n  <body>\n    <h1>Loading</h1>\n    <ul>\n      <li>a</li>\n      <li>b</li>\n      <li>c</li>\n    </ul>\n    <p>Items: <span id=\"n\">?</span></p>\n  </body>\n</html>"},
    hints: [
      "When the browser reaches the script, which elements has it already read?",
      "Put the code in a function and give it to the `load` event of `window`, or move the whole `<script>` to the end of the body."
    ],
    explain: [
      "The script in the head is executed immediately. At that moment there is no `h1`, so `querySelector` returns `null` and the first line stops with a TypeError.",
      "With `load` the function waits until the page is complete. A script just before `</body>` works too, because all the elements above it already exist."
    ],
    tests: [
      {"name":"The title is Ready","code":"eq(text(\"h1\"), \"Ready\", \"Text of the h1\");"},
      {"name":"The number of items is shown","code":"eq(text(\"#n\"), \"3\", \"Text of #n\");"},
      {"name":"There is no error in the console","code":"eq(errors.length, 0, \"Number of errors\");"},
      {"name":"The list is still there","code":"eq($$(\"li\").length, 3, \"Number of list items\");"}
    ] },
  { id: "e23-6", title: "Add up a column", lvl: 3, lesson: "l23", lock: ["html"], tab: "js",
    task: [
      "The table has a header row and some rows with numbers.",
      "Write the function `columnSum(n)`. It returns the sum of the numbers in column `n`, counting the columns from **0**. The header is not included.",
      "Rows can be added later, so the function must read the table at each call."
    ],
    starter: {"html":"<table id=\"t\">\n  <thead>\n    <tr><th>Mon</th><th>Tue</th><th>Wed</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>1</td><td>20</td><td>300</td></tr>\n    <tr><td>2</td><td>30</td><td>400</td></tr>\n    <tr><td>3</td><td>40</td><td>500</td></tr>\n  </tbody>\n</table>","js":"function columnSum(n) {\n\n}"},
    solution: {"html":"<table id=\"t\">\n  <thead>\n    <tr><th>Mon</th><th>Tue</th><th>Wed</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>1</td><td>20</td><td>300</td></tr>\n    <tr><td>2</td><td>30</td><td>400</td></tr>\n    <tr><td>3</td><td>40</td><td>500</td></tr>\n  </tbody>\n</table>","js":"function columnSum(n) {\n  let sum = 0;\n  for (const row of document.querySelectorAll(\"#t tbody tr\")) {\n    sum += Number(row.children[n].textContent);\n  }\n  return sum;\n}"},
    hints: [
      "First get all the rows of the `tbody`. Then take one cell from each row.",
      "The cells of a row are its `children`.",
      "`textContent` is a string. `0 + \"1\"` is `\"01\"`, so turn it into a number."
    ],
    explain: [
      "The outer list has the rows, and `row.children[n]` is the cell in column `n`.",
      "`Number(...)` is important. Without it `+` glues strings together and the result is `\"0123\"`.",
      "Another way is the selector `tbody td:nth-child(${n + 1})`, where CSS counts from 1."
    ],
    tests: [
      {"name":"Column 0 gives 6","code":"eq(columnSum(0), 6, \"columnSum(0)\");"},
      {"name":"Columns 1 and 2","code":"eq(columnSum(1), 90, \"columnSum(1)\"); eq(columnSum(2), 1200, \"columnSum(2)\");"},
      {"name":"A new row is included","code":"$(\"#t tbody\").insertAdjacentHTML(\"beforeend\", \"<tr><td>4</td><td>5</td><td>6</td></tr>\"); eq(columnSum(0), 10, \"columnSum(0) after a new row\");"}
    ] },
  { id: "e24-1", title: "A shopping list", lvl: 1, lesson: "l24", lock: ["html"], tab: "js",
    task: [
      "Write the function `addItem(text)`. It adds a new `li` with this text at the **end** of the list `#list`.",
      "The text must appear exactly as it is given, even if it contains signs like `<b>`."
    ],
    starter: {"html":"<ul id=\"list\">\n  <li>sugar</li>\n</ul>","js":"function addItem(text) {\n\n}\n\naddItem(\"spice\");"},
    solution: {"html":"<ul id=\"list\">\n  <li>sugar</li>\n</ul>","js":"function addItem(text) {\n  const li = document.createElement(\"li\");\n  li.textContent = text;\n  document.getElementById(\"list\").append(li);\n}\n\naddItem(\"spice\");"},
    hints: [
      "Three steps: create, fill, insert.",
      "`textContent` or `innerHTML`? One of them interprets tags."
    ],
    explain: [
      "`createElement(\"li\")` builds the element, `textContent` fills it, `append` puts it on the page. Without the last step you see nothing.",
      "With `innerHTML`, a text such as `<b>x</b>` would become a real bold element. That is dangerous when the text comes from a user."
    ],
    tests: [
      {"name":"spice is the second item","code":"eq($$(\"#list > li\").map(x => x.textContent.trim()), [\"sugar\", \"spice\"], \"Items of the list\");"},
      {"name":"Each call adds one item at the end","code":"addItem(\"milk\"); addItem(\"eggs\"); eq($$(\"#list > li\").map(x => x.textContent.trim()), [\"sugar\", \"spice\", \"milk\", \"eggs\"], \"Items of the list\");"},
      {"name":"Tags are shown as text","code":"addItem(\"<b>x</b>\"); eq($$(\"#list b\").length, 0, \"Number of real <b> elements in the list\"); eq($(\"#list\").lastElementChild.textContent, \"<b>x</b>\", \"Text of the last item\");"}
    ] },
  { id: "e24-2", title: "The drawing board", lvl: 2, lesson: "l24", src: "Lab 7, 1", lock: ["html","css"], tab: "js",
    task: [
      "Write the function `drawTable(rows, cols)`. It builds a `table` with `rows` rows and `cols` cells (`td`) in each row and adds it to the `div` with the id `container`.",
      "Each cell gets two classes: one for its row and one for its column, counting from 0. The first cell has the classes `r0` and `c0`, the cell in row 2, column 5 has `r2` and `c5`."
    ],
    starter: {"html":"<div id=\"container\"></div>","css":"table { border-collapse: collapse; }\ntd { width: 24px; height: 24px; border: 1px solid gray; }","js":"function drawTable(rows, cols) {\n\n}\n\ndrawTable(4, 7);"},
    solution: {"html":"<div id=\"container\"></div>","css":"table { border-collapse: collapse; }\ntd { width: 24px; height: 24px; border: 1px solid gray; }","js":"function drawTable(rows, cols) {\n  const table = document.createElement(\"table\");\n  for (let r = 0; r < rows; r++) {\n    const tr = document.createElement(\"tr\");\n    for (let c = 0; c < cols; c++) {\n      const td = document.createElement(\"td\");\n      td.classList.add(\"r\" + r, \"c\" + c);\n      tr.append(td);\n    }\n    table.append(tr);\n  }\n  document.getElementById(\"container\").append(table);\n}\n\ndrawTable(4, 7);"},
    hints: [
      "You need two loops, one inside the other. The outer one makes a `tr`, the inner one fills it with `td`.",
      "Where must each `append` stand? A cell goes into its row, a row into the table, the table into the container."
    ],
    explain: [
      "Each element is created, filled and inserted. The row is created in the outer loop, so there is a new one each time.",
      "The table is added to the page only once, at the end. The browser then draws everything in one go."
    ],
    tests: [
      {"name":"The container has one table with 4 rows","code":"eq($$(\"#container table\").length, 1, \"Number of tables\"); eq($$(\"#container tr\").length, 4, \"Number of rows\");"},
      {"name":"Each row has 7 cells","code":"$$(\"#container tr\").forEach((r, i) => eq(r.querySelectorAll(\"td\").length, 7, \"Cells in row \" + i));"},
      {"name":"The classes show the position","code":"const cell = $$(\"#container tr\")[2].children[5]; assert(cell.classList.contains(\"r2\") && cell.classList.contains(\"c5\"), \"The cell in row 2, column 5 has the classes: \" + cell.className); eq($$(\".r0\").length, 7, \"Cells with the class r0\"); eq($$(\".c0\").length, 4, \"Cells with the class c0\");"},
      {"name":"Another size works too","code":"$(\"#container\").innerHTML = \"\"; drawTable(2, 3); eq($$(\"#container td\").length, 6, \"Cells of drawTable(2, 3)\"); assert($(\".r1.c2\"), \"There is no cell with the classes r1 and c2.\");"}
    ] },
  { id: "e24-3", title: "Colour cells, rows and columns", lvl: 2, lesson: "l24", src: "Lab 7, 2 and 5", lock: ["html","css"], tab: "js",
    task: [
      "The function `drawTable` is given. Each cell has the classes `r0, r1, ...` for its row and `c0, c1, ...` for its column.",
      "Write three functions that change the **background colour**:",
      "- `drawPixel(row, col, color)`: one cell,",
      "- `colorRow(row, color)`: all the cells of a row,",
      "- `colorCol(col, color)`: all the cells of a column.",
      "Rows and columns are counted from 0."
    ],
    starter: {"html":"<div id=\"container\"></div>","css":"table { border-collapse: collapse; }\ntd { width: 24px; height: 24px; border: 1px solid gray; }","js":"function drawTable(rows, cols) {\n  let html = \"\";\n  for (let r = 0; r < rows; r++) {\n    html += \"<tr>\";\n    for (let c = 0; c < cols; c++) html += `<td class=\"r${r} c${c}\"></td>`;\n    html += \"</tr>\";\n  }\n  document.getElementById(\"container\").innerHTML = \"<table>\" + html + \"</table>\";\n}\ndrawTable(5, 12);\n\nfunction drawPixel(row, col, color) {\n\n}\n\nfunction colorRow(row, color) {\n\n}\n\nfunction colorCol(col, color) {\n\n}\n\ncolorRow(1, \"gold\");\ncolorCol(3, \"tomato\");\ndrawPixel(4, 10, \"blue\");"},
    solution: {"html":"<div id=\"container\"></div>","css":"table { border-collapse: collapse; }\ntd { width: 24px; height: 24px; border: 1px solid gray; }","js":"function drawTable(rows, cols) {\n  let html = \"\";\n  for (let r = 0; r < rows; r++) {\n    html += \"<tr>\";\n    for (let c = 0; c < cols; c++) html += `<td class=\"r${r} c${c}\"></td>`;\n    html += \"</tr>\";\n  }\n  document.getElementById(\"container\").innerHTML = \"<table>\" + html + \"</table>\";\n}\ndrawTable(5, 12);\n\nfunction drawPixel(row, col, color) {\n  document.querySelector(\".r\" + row + \".c\" + col).style.backgroundColor = color;\n}\n\nfunction colorRow(row, color) {\n  for (const td of document.querySelectorAll(\".r\" + row)) td.style.backgroundColor = color;\n}\n\nfunction colorCol(col, color) {\n  for (const td of document.querySelectorAll(\".c\" + col)) td.style.backgroundColor = color;\n}\n\ncolorRow(1, \"gold\");\ncolorCol(3, \"tomato\");\ndrawPixel(4, 10, \"blue\");"},
    hints: [
      "The cell in row 2, column 5 has both classes. The CSS selector for \"both\" is `.r2.c5`, with no space.",
      "A whole row is the list of all elements with the class `r2`."
    ],
    explain: [
      "The classes turn \"find the cell\" into a simple selector. Without them you would write `table.rows[row].cells[col]`, which is also right.",
      "Notice the difference between `.r1.c0` (one element with both classes) and `.r1 .c0` (a `c0` **inside** an `r1`, which does not exist here)."
    ],
    tests: [
      {"name":"drawPixel colours exactly one cell","code":"const n0 = $$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")).length; drawPixel(2, 5, \"lime\"); eq(css(\".r2.c5\", \"background-color\"), rgb(\"lime\"), \"Colour of the cell in row 2, column 5\"); eq($$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")).length, n0 + 1, \"Number of lime cells\");"},
      {"name":"colorRow colours the row and nothing else","code":"colorRow(2, \"lime\"); $$(\".r2\").forEach(td => eq(css(td, \"background-color\"), rgb(\"lime\"), \"A cell of row 2\")); eq($$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")).length, 12, \"Number of lime cells\");"},
      {"name":"colorCol colours the column and nothing else","code":"colorCol(1, \"lime\"); $$(\".c1\").forEach(td => eq(css(td, \"background-color\"), rgb(\"lime\"), \"A cell of column 1\")); eq($$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")).length, 5, \"Number of lime cells\");"},
      {"name":"Column 1 and column 11 are not confused","code":"colorCol(11, \"lime\"); assert(css(\".r0.c1\", \"background-color\") !== rgb(\"lime\"), \"Column 1 changed when column 11 was coloured.\");"}
    ] },
  { id: "e24-4", title: "Lines and rectangles", lvl: 3, lesson: "l24", src: "Lab 7, 6 and 7", lock: ["html","css"], tab: "js",
    task: [
      "`drawTable` and `drawPixel` are given. Write:",
      "- `drawLine(r1, c1, r2, c2, color)`: colours all the cells from (r1, c1) to (r2, c2), both ends included. It works for horizontal and vertical lines. The ends can come in **any order**. If the line is neither horizontal nor vertical, it does nothing.",
      "- `drawRect(r1, c1, r2, c2, color)`: colours only the **outline** of the rectangle with the top left corner (r1, c1) and the bottom right corner (r2, c2). Use `drawLine`."
    ],
    starter: {"html":"<div id=\"container\"></div>","css":"table { border-collapse: collapse; }\ntd { width: 24px; height: 24px; border: 1px solid gray; }","js":"function drawTable(rows, cols) {\n  let html = \"\";\n  for (let r = 0; r < rows; r++) {\n    html += \"<tr>\";\n    for (let c = 0; c < cols; c++) html += `<td class=\"r${r} c${c}\"></td>`;\n    html += \"</tr>\";\n  }\n  document.getElementById(\"container\").innerHTML = \"<table>\" + html + \"</table>\";\n}\nfunction drawPixel(row, col, color) {\n  document.querySelector(\".r\" + row + \".c\" + col).style.backgroundColor = color;\n}\ndrawTable(8, 12);\n\nfunction drawLine(r1, c1, r2, c2, color) {\n\n}\n\nfunction drawRect(r1, c1, r2, c2, color) {\n\n}\n\ndrawLine(0, 0, 0, 5, \"tomato\");\ndrawRect(2, 2, 6, 9, \"navy\");"},
    solution: {"html":"<div id=\"container\"></div>","css":"table { border-collapse: collapse; }\ntd { width: 24px; height: 24px; border: 1px solid gray; }","js":"function drawTable(rows, cols) {\n  let html = \"\";\n  for (let r = 0; r < rows; r++) {\n    html += \"<tr>\";\n    for (let c = 0; c < cols; c++) html += `<td class=\"r${r} c${c}\"></td>`;\n    html += \"</tr>\";\n  }\n  document.getElementById(\"container\").innerHTML = \"<table>\" + html + \"</table>\";\n}\nfunction drawPixel(row, col, color) {\n  document.querySelector(\".r\" + row + \".c\" + col).style.backgroundColor = color;\n}\ndrawTable(8, 12);\n\nfunction drawLine(r1, c1, r2, c2, color) {\n  if (r1 !== r2 && c1 !== c2) return;\n  for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {\n    for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {\n      drawPixel(r, c, color);\n    }\n  }\n}\n\nfunction drawRect(r1, c1, r2, c2, color) {\n  drawLine(r1, c1, r1, c2, color);\n  drawLine(r2, c1, r2, c2, color);\n  drawLine(r1, c1, r2, c1, color);\n  drawLine(r1, c2, r2, c2, color);\n}\n\ndrawLine(0, 0, 0, 5, \"tomato\");\ndrawRect(2, 2, 6, 9, \"navy\");"},
    hints: [
      "A line is horizontal when `r1 === r2` and vertical when `c1 === c2`.",
      "For \"any order\" start the loop at `Math.min(c1, c2)` and end at `Math.max(c1, c2)`.",
      "A rectangle has four sides. Each side is one call of `drawLine`."
    ],
    explain: [
      "For a horizontal line the loop over the rows runs only once, for a vertical line the loop over the columns runs only once. So the two loops together cover both cases.",
      "The first line of `drawLine` stops the diagonal case. Without it the function would fill a whole rectangle."
    ],
    tests: [
      {"name":"A horizontal line","code":"drawLine(7, 3, 7, 6, \"lime\"); eq($$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")).map(td => td.className), [\"r7 c3\", \"r7 c4\", \"r7 c5\", \"r7 c6\"], \"Cells coloured by drawLine(7, 3, 7, 6)\");"},
      {"name":"A vertical line with the ends swapped","code":"drawLine(5, 11, 3, 11, \"lime\"); eq($$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")).map(td => td.className), [\"r3 c11\", \"r4 c11\", \"r5 c11\"], \"Cells coloured by drawLine(5, 11, 3, 11)\");"},
      {"name":"A diagonal does nothing","code":"drawLine(0, 0, 3, 3, \"lime\"); eq($$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")).length, 0, \"Cells coloured by drawLine(0, 0, 3, 3)\");"},
      {"name":"Only the outline of the rectangle","code":"drawTable(8, 12); drawRect(1, 1, 4, 5, \"lime\"); const g = $$(\"td\").filter(td => css(td, \"background-color\") === rgb(\"lime\")); eq(g.length, 14, \"Cells coloured by drawRect(1, 1, 4, 5)\"); assert(css(\".r2.c2\", \"background-color\") !== rgb(\"lime\"), \"The inside of the rectangle must stay empty.\"); eq(css(\".r4.c5\", \"background-color\"), rgb(\"lime\"), \"Bottom right corner\");"}
    ] },
  { id: "e24-5", title: "Flip the children", lvl: 2, lesson: "l24", src: "Lab 7, 14", lock: ["html"], tab: "js",
    task: [
      "Write the function `flip(element)`. It reverses the order of the element children of `element`.",
      "The children must be **the same objects** in a new order, not copies, so that their classes and listeners stay."
    ],
    starter: {"html":"<ol id=\"list\"><li>A</li><li>B</li><li>C</li><li>D</li></ol>\n<p id=\"one\"><b>alone</b></p>","js":"function flip(element) {\n\n}\n\nflip(document.getElementById(\"list\"));"},
    solution: {"html":"<ol id=\"list\"><li>A</li><li>B</li><li>C</li><li>D</li></ol>\n<p id=\"one\"><b>alone</b></p>","js":"function flip(element) {\n  for (const child of [...element.children]) {\n    element.prepend(child);\n  }\n}\n\nflip(document.getElementById(\"list\"));"},
    hints: [
      "What happens if you `prepend` an element that is already in the list?",
      "`children` is a live list. If you move elements while you go through it, you get lost. Make an array first: `[...element.children]`."
    ],
    explain: [
      "`prepend` moves an existing child to the front. If you do this for A, B, C, D in turn, you get A, then B A, then C B A, then D C B A.",
      "`[...element.children]` is a normal array, so it does not change while the elements are moved."
    ],
    tests: [
      {"name":"The list is D C B A","code":"eq($$(\"#list li\").map(x => x.textContent), [\"D\", \"C\", \"B\", \"A\"], \"Order of the items after one flip\");"},
      {"name":"Two flips give the old order","code":"flip($(\"#list\")); eq($$(\"#list li\").map(x => x.textContent), [\"A\", \"B\", \"C\", \"D\"], \"Order after the second flip\");"},
      {"name":"The elements are moved, not copied","code":"const last = $(\"#list\").lastElementChild; flip($(\"#list\")); assert($(\"#list\").firstElementChild === last, \"The first item is not the same object as the old last item.\");"},
      {"name":"One child is no problem","code":"flip($(\"#one\")); eq($$(\"#one b\").length, 1, \"Number of children of #one\");"}
    ] },
  { id: "e24-6", title: "Shift a row", lvl: 3, lesson: "l24", src: "Lab 7, 11", lock: ["html","css"], tab: "js",
    task: [
      "Write the function `shiftRow(row, pos)`. It moves the cells of the row number `row` (from 0) to the **right** by `pos` places. The cells that fall out at the right end come back at the left end.",
      "Example: `1 2 3 4 5` shifted by 2 becomes `4 5 1 2 3`.",
      "`pos` can be 0, and it can be bigger than the number of cells."
    ],
    starter: {"html":"<table id=\"board\">\n  <tr><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>\n  <tr><td>a</td><td>b</td><td>c</td><td>d</td><td>e</td></tr>\n</table>","css":"td { width: 30px; text-align: center; border: 1px solid gray; }","js":"function shiftRow(row, pos) {\n\n}\n\nshiftRow(0, 2);"},
    solution: {"html":"<table id=\"board\">\n  <tr><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>\n  <tr><td>a</td><td>b</td><td>c</td><td>d</td><td>e</td></tr>\n</table>","css":"td { width: 30px; text-align: center; border: 1px solid gray; }","js":"function shiftRow(row, pos) {\n  const tr = document.querySelectorAll(\"#board tr\")[row];\n  for (let k = 0; k < pos; k++) {\n    tr.prepend(tr.lastElementChild);\n  }\n}\n\nshiftRow(0, 2);"},
    hints: [
      "Think about a shift by only one place. Which cell moves, and where?",
      "The last cell becomes the first one. Repeat this `pos` times."
    ],
    explain: [
      "An element is in one place only, so `tr.prepend(tr.lastElementChild)` takes the last cell away from the end and puts it at the start. That is a shift by one.",
      "Repeating it `pos` times also works for `pos` bigger than the row, because after a full round the row is as before."
    ],
    tests: [
      {"name":"1 2 3 4 5 shifted by 2","code":"eq($$(\"#board tr\")[0].textContent.replace(/\\s/g, \"\"), \"45123\", \"Row 0 after shiftRow(0, 2)\");"},
      {"name":"Only the chosen row changes","code":"shiftRow(1, 1); eq($$(\"#board tr\")[1].textContent.replace(/\\s/g, \"\"), \"eabcd\", \"Row 1 after shiftRow(1, 1)\"); eq($$(\"#board tr\")[0].textContent.replace(/\\s/g, \"\"), \"45123\", \"Row 0\");"},
      {"name":"Shift by 0 and by more than the length","code":"shiftRow(1, 0); eq($$(\"#board tr\")[1].textContent.replace(/\\s/g, \"\"), \"abcde\", \"Row 1 after shiftRow(1, 0)\"); shiftRow(1, 7); eq($$(\"#board tr\")[1].textContent.replace(/\\s/g, \"\"), \"deabc\", \"Row 1 after shiftRow(1, 7)\");"}
    ] },
  { id: "e25-1", title: "Click counter", lvl: 1, lesson: "l25", lock: ["html"], tab: "js",
    task: [
      "When the button `#plus` is clicked, the number in `#n` grows by 1. When the button `#reset` is clicked, it becomes 0 again.",
      "Use `addEventListener` or the property `onclick`."
    ],
    starter: {"html":"<button id=\"plus\">+1</button>\n<button id=\"reset\">Reset</button>\n<p>Clicks: <b id=\"n\">0</b></p>","js":"// your code"},
    solution: {"html":"<button id=\"plus\">+1</button>\n<button id=\"reset\">Reset</button>\n<p>Clicks: <b id=\"n\">0</b></p>","js":"let count = 0;\nconst n = document.getElementById(\"n\");\n\ndocument.getElementById(\"plus\").addEventListener(\"click\", () => {\n  count++;\n  n.textContent = count;\n});\n\ndocument.getElementById(\"reset\").addEventListener(\"click\", () => {\n  count = 0;\n  n.textContent = count;\n});"},
    hints: [
      "Keep the number in a variable outside the functions.",
      "After each change write the variable into `n.textContent`."
    ],
    explain: [
      "The variable `count` lives outside the handlers, so it keeps its value between clicks. If you write `let count = 0` inside the handler, it starts again at each click and you always see 1.",
      "You can also read the number from the page, but then use `Number(...)`, because `\"1\" + 1` is `\"11\"`."
    ],
    tests: [
      {"name":"Nothing happens before a click","code":"eq(text(\"#n\"), \"0\", \"The number at the start\");"},
      {"name":"Three clicks give 3","code":"click(\"#plus\"); click(\"#plus\"); click(\"#plus\"); eq(text(\"#n\"), \"3\", \"The number after three clicks\");"},
      {"name":"Reset, then count again","code":"click(\"#plus\"); click(\"#plus\"); click(\"#reset\"); eq(text(\"#n\"), \"0\", \"The number after a reset\"); click(\"#plus\"); eq(text(\"#n\"), \"1\", \"The number after one more click\");"}
    ] },
  { id: "e25-2", title: "Colours from the keyboard", lvl: 1, lesson: "l25", src: "Lecture 8, slide 15", lock: ["html","css"], tab: "js",
    task: [
      "Listen for the event `keydown` on the whole page:",
      "- key `p`: the text of `#par` becomes `pink`,",
      "- key `y`: it becomes `yellow`,",
      "- key `b`: it becomes `lightblue`,",
      "- any other key: the colour does not change.",
      "For **every** key, `#mykey` shows the name of the key, exactly as in `event.key`."
    ],
    starter: {"html":"<p id=\"par\">Press p, y or b</p>\n<p>Last key: <b id=\"mykey\"></b></p>","css":"body { background: #333; color: white; }","js":"// your code"},
    solution: {"html":"<p id=\"par\">Press p, y or b</p>\n<p>Last key: <b id=\"mykey\"></b></p>","css":"body { background: #333; color: white; }","js":"const colors = { p: \"pink\", y: \"yellow\", b: \"lightblue\" };\n\ndocument.addEventListener(\"keydown\", event => {\n  document.getElementById(\"mykey\").textContent = event.key;\n  if (event.key in colors) {\n    document.getElementById(\"par\").style.color = colors[event.key];\n  }\n});"},
    hints: [
      "The listener belongs on `document`, not on the paragraph.",
      "`event.key` is a string such as `\"p\"` or `\"Enter\"`. Three `if`s, a `switch` or an object, all are fine."
    ],
    explain: [
      "The object `colors` works as a small table: key on the left, colour on the right. For a new colour you add one pair and no new `if`.",
      "The version of the lecture uses `switch`. There every `case` needs a `break`."
    ],
    tests: [
      {"name":"p, y and b change the colour","code":"key(\"p\"); eq(css(\"#par\", \"color\"), rgb(\"pink\"), \"Colour after p\"); key(\"y\"); eq(css(\"#par\", \"color\"), rgb(\"yellow\"), \"Colour after y\"); key(\"b\"); eq(css(\"#par\", \"color\"), rgb(\"lightblue\"), \"Colour after b\");"},
      {"name":"Another key leaves the colour","code":"key(\"p\"); key(\"x\"); key(\"Enter\"); eq(css(\"#par\", \"color\"), rgb(\"pink\"), \"Colour after p, x, Enter\");"},
      {"name":"The name of the key is shown","code":"key(\"y\"); eq(text(\"#mykey\"), \"y\", \"Text of #mykey\"); key(\"ArrowLeft\"); eq(text(\"#mykey\"), \"ArrowLeft\", \"Text of #mykey\");"}
    ] },
  { id: "e25-3", title: "A dot where you click", lvl: 2, lesson: "l25", lock: ["css"], tab: "js",
    task: [
      "At each click on the page, a dot appears **with its centre at the mouse**.",
      "- A dot is a new `div` with the class `dot`. The CSS is given: 20px wide, 20px high, `position: fixed`.",
      "- Set its place from JavaScript, with the position of the mouse in the window.",
      "- The old dots stay."
    ],
    starter: {"css":".dot { position: fixed; width: 20px; height: 20px; border-radius: 50%; background: crimson; }","js":"// your code"},
    solution: {"css":".dot { position: fixed; width: 20px; height: 20px; border-radius: 50%; background: crimson; }","js":"document.addEventListener(\"click\", event => {\n  const dot = document.createElement(\"div\");\n  dot.className = \"dot\";\n  dot.style.left = event.clientX - 10 + \"px\";\n  dot.style.top = event.clientY - 10 + \"px\";\n  document.body.append(dot);\n});"},
    hints: [
      "`event.clientX` and `event.clientY` are the position of the mouse in the visible window.",
      "`left` and `top` set the corner of the dot, not its centre. The centre is 10 pixels further.",
      "Do not forget `\"px\"` and do not forget to append."
    ],
    explain: [
      "`position: fixed` counts from the visible window, like `clientX` and `clientY`. With `position: absolute` you would take `pageX` and `pageY`.",
      "In `event.clientX - 10 + \"px\"` the subtraction is done first, then the result is joined with the text.",
      "The listener is on `document`. On `body` it would miss clicks below the last element when the page is short."
    ],
    tests: [
      {"name":"One click makes one dot","code":"click(\"body\", { clientX: 100, clientY: 80 }); eq($$(\".dot\").length, 1, \"Number of dots after one click\");"},
      {"name":"The centre is at the mouse","code":"click(\"body\", { clientX: 200, clientY: 150 }); const b = box(\".dot\"); near(b.left + b.width / 2, 200, 1, \"Horizontal centre\"); near(b.top + b.height / 2, 150, 1, \"Vertical centre\");"},
      {"name":"The old dots stay","code":"click(\"body\", { clientX: 50, clientY: 50 }); click(\"body\", { clientX: 300, clientY: 90 }); eq($$(\".dot\").length, 2, \"Number of dots after two clicks\"); near(box($$(\".dot\")[0]).left, 40, 1, \"Left edge of the first dot\");"}
    ] },
  { id: "e25-4", title: "Which country is it?", lvl: 2, lesson: "l25", src: "Exam 27 January 2025, C 11", lock: ["html","css"], tab: "js",
    task: [
      "In the exam two flags appear under a basketball court. When the mouse passes over a flag, its country is shown.",
      "- When the mouse is over an element with the class `flag`, the paragraph `#country` shows the value of its attribute `data-country`.",
      "- When the mouse leaves the flag, the paragraph is empty again."
    ],
    starter: {"html":"<span class=\"flag\" data-country=\"Romania\">🇷🇴</span>\n<span class=\"flag\" data-country=\"Japan\">🇯🇵</span>\n<span class=\"flag\" data-country=\"Brazil\">🇧🇷</span>\n<p id=\"country\"></p>","css":".flag { font-size: 60px; cursor: pointer; }","js":"// your code"},
    solution: {"html":"<span class=\"flag\" data-country=\"Romania\">🇷🇴</span>\n<span class=\"flag\" data-country=\"Japan\">🇯🇵</span>\n<span class=\"flag\" data-country=\"Brazil\">🇧🇷</span>\n<p id=\"country\"></p>","css":".flag { font-size: 60px; cursor: pointer; }","js":"const country = document.getElementById(\"country\");\n\nfor (const flag of document.querySelectorAll(\".flag\")) {\n  flag.addEventListener(\"mouseenter\", () => {\n    country.textContent = flag.dataset.country;\n  });\n  flag.addEventListener(\"mouseleave\", () => {\n    country.textContent = \"\";\n  });\n}"},
    hints: [
      "Go through all the flags and give each one two listeners.",
      "The events are `mouseenter` and `mouseleave` (or `mouseover` and `mouseout`).",
      "`data-country` is read with `flag.dataset.country`."
    ],
    explain: [
      "`for (const flag of ...)` gives each handler its own `flag`, so it shows the right country. With `var` all of them would use the last flag.",
      "CSS `:hover` could show an element, but it cannot copy the value of an attribute into another paragraph. Here you need JavaScript."
    ],
    tests: [
      {"name":"The first flag shows Romania","code":"const f = $$(\".flag\")[0]; fire(f, \"mouseover\"); fire(f, \"mouseenter\"); eq(text(\"#country\"), \"Romania\", \"Text of #country\");"},
      {"name":"Each flag shows its own country","code":"const f = $$(\".flag\"); fire(f[2], \"mouseover\"); fire(f[2], \"mouseenter\"); eq(text(\"#country\"), \"Brazil\", \"Text for the third flag\"); fire(f[2], \"mouseout\"); fire(f[2], \"mouseleave\"); fire(f[1], \"mouseover\"); fire(f[1], \"mouseenter\"); eq(text(\"#country\"), \"Japan\", \"Text for the second flag\");"},
      {"name":"The text disappears when the mouse leaves","code":"const f = $$(\".flag\")[1]; fire(f, \"mouseover\"); fire(f, \"mouseenter\"); eq(text(\"#country\"), \"Japan\", \"Text while the mouse is over the flag\"); fire(f, \"mouseout\"); fire(f, \"mouseleave\"); eq(text(\"#country\"), \"\", \"Text after the mouse left\");"}
    ] },
  { id: "e25-5", title: "Draw with the mouse", lvl: 2, lesson: "l25", src: "Lab 8, 1 to 4", lock: ["html","css"], tab: "js",
    task: [
      "The drawing board from Lab 7 is given.",
      "- A click on a cell (`td`) gives it the background colour chosen in the input `#color`.",
      "- The button `#clear` removes the colour of all the cells."
    ],
    starter: {"html":"<input type=\"color\" id=\"color\" value=\"#ff0000\">\n<button id=\"clear\">Clear</button>\n<table id=\"board\">\n  <tr><td></td><td></td><td></td><td></td><td></td></tr>\n  <tr><td></td><td></td><td></td><td></td><td></td></tr>\n  <tr><td></td><td></td><td></td><td></td><td></td></tr>\n</table>","css":"table { border-collapse: collapse; margin-top: 10px; }\ntd { width: 30px; height: 30px; border: 1px solid gray; }","js":"// your code"},
    solution: {"html":"<input type=\"color\" id=\"color\" value=\"#ff0000\">\n<button id=\"clear\">Clear</button>\n<table id=\"board\">\n  <tr><td></td><td></td><td></td><td></td><td></td></tr>\n  <tr><td></td><td></td><td></td><td></td><td></td></tr>\n  <tr><td></td><td></td><td></td><td></td><td></td></tr>\n</table>","css":"table { border-collapse: collapse; margin-top: 10px; }\ntd { width: 30px; height: 30px; border: 1px solid gray; }","js":"const cells = document.querySelectorAll(\"#board td\");\n\nfor (const td of cells) {\n  td.addEventListener(\"click\", () => {\n    td.style.backgroundColor = document.getElementById(\"color\").value;\n  });\n}\n\ndocument.getElementById(\"clear\").addEventListener(\"click\", () => {\n  for (const td of cells) td.style.backgroundColor = \"\";\n});"},
    hints: [
      "Read `value` of the input **inside** the click handler, not before.",
      "An empty string removes an inline style."
    ],
    explain: [
      "If you read the colour once at the start, every click uses red. The value must be read when the click happens.",
      "`style.backgroundColor = \"\"` deletes the inline value, so the cell looks as the CSS file says.",
      "One listener on the table with `event.target.closest(\"td\")` also works. The next lesson explains that."
    ],
    tests: [
      {"name":"A click colours the cell red","code":"click($$(\"td\")[3]); eq(css($$(\"td\")[3], \"background-color\"), rgb(\"#ff0000\"), \"Colour of the clicked cell\"); assert(css($$(\"td\")[2], \"background-color\") !== rgb(\"#ff0000\"), \"The neighbour cell must not change.\");"},
      {"name":"The colour of the input at the moment of the click is used","code":"click($$(\"td\")[0]); type(\"#color\", \"#0000ff\"); click($$(\"td\")[1]); eq(css($$(\"td\")[1], \"background-color\"), rgb(\"#0000ff\"), \"Colour after choosing blue\"); eq(css($$(\"td\")[0], \"background-color\"), rgb(\"#ff0000\"), \"Colour of the first cell\");"},
      {"name":"Clear removes all the colours","code":"const before = css($$(\"td\")[7], \"background-color\"); click($$(\"td\")[7]); click($$(\"td\")[8]); assert(css($$(\"td\")[7], \"background-color\") !== before, \"The click did not colour the cell.\"); click(\"#clear\"); eq(css($$(\"td\")[7], \"background-color\"), before, \"Colour of a cell after Clear\"); eq(css($$(\"td\")[8], \"background-color\"), before, \"Colour of a cell after Clear\");"}
    ] },
  { id: "e25-6", title: "Look through the camera", lvl: 3, lesson: "l25", src: "Lab 8, 5", lock: ["html","css"], tab: "js",
    task: [
      "`#view` is the viewfinder of a camera: a window of 200 x 150 pixels. Behind it is `#photo`, 400 x 300 pixels. At the start you see its top left corner.",
      "Listen for `keydown` on the page and move the photo by **20 pixels** for each press:",
      "- `ArrowRight`: you see more of the right side, so the photo moves to the **left**,",
      "- `ArrowLeft`: the photo moves to the right,",
      "- `ArrowDown`: the photo moves up,",
      "- `ArrowUp`: the photo moves down.",
      "The viewfinder must never leave the photo: when an edge is reached, the key does nothing."
    ],
    starter: {"html":"<div id=\"view\"><div id=\"photo\"></div></div>","css":"#view { width: 200px; height: 150px; overflow: hidden; }\n#photo { width: 400px; height: 300px; background: repeating-linear-gradient(45deg, gold 0 30px, tomato 30px 60px, navy 60px 90px); }","js":"// your code"},
    solution: {"html":"<div id=\"view\"><div id=\"photo\"></div></div>","css":"#view { width: 200px; height: 150px; overflow: hidden; }\n#photo { width: 400px; height: 300px; background: repeating-linear-gradient(45deg, gold 0 30px, tomato 30px 60px, navy 60px 90px); }","js":"const photo = document.getElementById(\"photo\");\nlet x = 0;\nlet y = 0;\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"ArrowRight\") x -= 20;\n  if (event.key === \"ArrowLeft\") x += 20;\n  if (event.key === \"ArrowDown\") y -= 20;\n  if (event.key === \"ArrowUp\") y += 20;\n  x = Math.min(0, Math.max(-200, x));\n  y = Math.min(0, Math.max(-150, y));\n  photo.style.transform = `translate(${x}px, ${y}px)`;\n});"},
    hints: [
      "Keep the position in two variables, `x` and `y`. Both start at 0 and become negative.",
      "How far can the photo go? 400 - 200 pixels to the left, 300 - 150 pixels up.",
      "Limit a number to an interval with `Math.min(0, Math.max(-200, x))`.",
      "Then write the position as a style: `marginLeft` and `marginTop`, or a `transform`."
    ],
    explain: [
      "The photo moves in the opposite direction to the arrow, because you move the camera, not the picture.",
      "The limits are the size of the photo minus the size of the viewfinder. The vertical limit is 150, which is not a multiple of 20. The last step is shorter, so you still reach the edge exactly."
    ],
    tests: [
      {"name":"At the start nothing is moved","code":"near(box(\"#photo\").left, box(\"#view\").left, 0.5, \"Left edge of the photo\"); key(\"ArrowRight\"); key(\"ArrowRight\"); near(box(\"#photo\").left - box(\"#view\").left, -40, 0.5, \"Left edge after ArrowRight twice\");"},
      {"name":"Down and up","code":"key(\"ArrowDown\"); key(\"ArrowDown\"); key(\"ArrowDown\"); key(\"ArrowUp\"); near(box(\"#photo\").top - box(\"#view\").top, -40, 0.5, \"Top edge after three times down and once up\");"},
      {"name":"It does not pass the top left corner","code":"key(\"ArrowLeft\"); key(\"ArrowUp\"); near(box(\"#photo\").left - box(\"#view\").left, 0, 0.5, \"Left edge\"); near(box(\"#photo\").top - box(\"#view\").top, 0, 0.5, \"Top edge\"); key(\"ArrowRight\"); near(box(\"#photo\").left - box(\"#view\").left, -20, 0.5, \"Left edge after one step to the right\");"},
      {"name":"It does not pass the bottom right corner","code":"for (let k = 0; k < 30; k++) { key(\"ArrowRight\"); key(\"ArrowDown\"); } const p = box(\"#photo\"), v = box(\"#view\"); assert(p.right >= v.right - 0.5 && p.bottom >= v.bottom - 0.5, \"The viewfinder left the photo.\"); assert(p.right - v.right < 20 && p.bottom - v.bottom < 20, \"The photo stops too early, the edge is not reached.\");"}
    ] },
  { id: "e26-1", title: "A link that stays here", lvl: 1, lesson: "l26", src: "Lecture 8, slide 28", lock: ["html"], tab: "js",
    task: [
      "A click on the link `#link` must **not** open the other page. In its place, the paragraph `#msg` shows the text `Stay here`."
    ],
    starter: {"html":"<p><a id=\"link\" href=\"https://example.com\">Go away</a></p>\n<p id=\"msg\"></p>","js":"// your code"},
    solution: {"html":"<p><a id=\"link\" href=\"https://example.com\">Go away</a></p>\n<p id=\"msg\"></p>","js":"document.getElementById(\"link\").addEventListener(\"click\", event => {\n  event.preventDefault();\n  document.getElementById(\"msg\").textContent = \"Stay here\";\n});"},
    hints: [
      "Opening the page is the browser's own action. Which method of the event cancels it?",
      "The handler needs a parameter for the event object."
    ],
    explain: [
      "`preventDefault` cancels the action of the browser. `stopPropagation` would only hide the click from the parents, and the page would still open.",
      "The same line in a `submit` handler keeps a form on the page."
    ],
    tests: [
      {"name":"The text appears","code":"click(\"#link\"); eq(text(\"#msg\"), \"Stay here\", \"Text of #msg after the click\");"},
      {"name":"The other page is not opened","code":"const goes = click(\"#link\"); eq(goes, false, \"Does the browser still follow the link?\");"},
      {"name":"Before the click there is no text","code":"eq(text(\"#msg\"), \"\", \"Text of #msg at the start\");"}
    ] },
  { id: "e26-2", title: "The counter buttons", lvl: 2, lesson: "l26", src: "Older exam (Series 14, variant B), P2", lock: ["css"], tab: "js",
    task: [
      "The page is empty. Write only JavaScript.",
      "- When the page opens, create **N + 1** buttons, where N is the last digit of the current minutes. (At 10:37 the digit is 7, so there are 8 buttons.)",
      "- Each button has a width of `100px`, a border `2px solid black`, a background colour of your choice and the text `0`.",
      "- A click on a button adds 1 to its own number.",
      "- A click on the page **outside** the buttons sets all the numbers back to 0. A click on a button must not do that."
    ],
    starter: {"css":"body { min-height: 300px; }","js":"const n = new Date().getMinutes() % 10;\n// your code"},
    solution: {"css":"body { min-height: 300px; }","js":"const n = new Date().getMinutes() % 10;\n\nfor (let i = 0; i <= n; i++) {\n  const button = document.createElement(\"button\");\n  button.textContent = 0;\n  button.style.width = \"100px\";\n  button.style.border = \"2px solid black\";\n  button.style.backgroundColor = \"yellowgreen\";\n  button.addEventListener(\"click\", event => {\n    event.stopPropagation();\n    button.textContent = Number(button.textContent) + 1;\n  });\n  document.body.append(button);\n}\n\ndocument.body.addEventListener(\"click\", () => {\n  for (const button of document.querySelectorAll(\"button\")) button.textContent = 0;\n});"},
    hints: [
      "N + 1 buttons: the loop goes from 0 to N, with N included.",
      "The click on a button also arrives at `body`. How do you stop it?",
      "`\"0\" + 1` is `\"01\"`. Turn the text into a number first."
    ],
    explain: [
      "The click bubbles from the button to `body`. Without `stopPropagation` the button goes to 1 and then immediately back to 0, so it looks as if nothing happens.",
      "Another solution: let the event bubble and write in the handler of `body`: `if (event.target.tagName === \"BUTTON\") return;`.",
      "`const button` inside the loop gives every handler its own button."
    ],
    tests: [
      {"name":"There are N + 1 buttons with the text 0","code":"eq($$(\"button\").length, new Date().getMinutes() % 10 + 1, \"Number of buttons\"); $$(\"button\").forEach(b => eq(b.textContent.trim(), \"0\", \"Text of a button at the start\"));"},
      {"name":"Width and border","code":"const b = $(\"button\"); assert(b, \"There is no button.\"); eq(css(b, \"width\"), \"100px\", \"Width\"); eq(css(b, \"border-top-width\"), \"2px\", \"Border width\"); eq(css(b, \"border-top-style\"), \"solid\", \"Border style\"); eq(css(b, \"border-top-color\"), rgb(\"black\"), \"Border colour\");"},
      {"name":"A click adds 1 only to that button","code":"const b = $$(\"button\"); assert(b.length, \"There is no button.\"); click(b[0]); click(b[0]); eq(b[0].textContent.trim(), \"2\", \"Number after two clicks\"); b.slice(1).forEach(x => eq(x.textContent.trim(), \"0\", \"Number of another button\"));"},
      {"name":"A click outside resets all of them","code":"const b = $$(\"button\"); assert(b.length, \"There is no button.\"); click(b[0]); click(b[b.length - 1]); click(\"body\"); b.forEach(x => eq(x.textContent.trim(), \"0\", \"Number after a click on the page\")); click(b[0]); eq(b[0].textContent.trim(), \"1\", \"Number after one more click\");"}
    ] },
  { id: "e26-3", title: "One listener for the whole list", lvl: 2, lesson: "l26", lock: ["html","css"], tab: "js",
    task: [
      "- A click on an item of `#list` removes the item. It must also work when the click lands on something inside the item, for example on the bold word.",
      "- A click on `#add` adds a new `li` with the text `new` at the end of the list. A click on a new item removes it too.",
      "- A click on the list itself, between the items, does nothing."
    ],
    starter: {"html":"<ul id=\"list\">\n  <li>milk</li>\n  <li><b>brown</b> bread</li>\n  <li>eggs</li>\n</ul>\n<button id=\"add\">Add</button>","css":"#list { background: #eee; padding: 20px 40px; }\nli { margin: 10px; background: gold; color: black; }","js":"// your code"},
    solution: {"html":"<ul id=\"list\">\n  <li>milk</li>\n  <li><b>brown</b> bread</li>\n  <li>eggs</li>\n</ul>\n<button id=\"add\">Add</button>","css":"#list { background: #eee; padding: 20px 40px; }\nli { margin: 10px; background: gold; color: black; }","js":"const list = document.getElementById(\"list\");\n\nlist.addEventListener(\"click\", event => {\n  const item = event.target.closest(\"li\");\n  if (item) item.remove();\n});\n\ndocument.getElementById(\"add\").addEventListener(\"click\", () => {\n  const li = document.createElement(\"li\");\n  li.textContent = \"new\";\n  list.append(li);\n});"},
    hints: [
      "Put one listener on the list and ask where the click started.",
      "If the click is on the bold word, `event.target` is the `b`. How do you get from there to the `li`?",
      "`closest` returns `null` if there is no `li` above. Check that before you remove."
    ],
    explain: [
      "This is event delegation. The list hears the clicks of all its items, also of those that did not exist when the listener was added.",
      "`event.target.remove()` alone would be wrong twice: it removes only the bold word, or the whole list when you click between the items."
    ],
    tests: [
      {"name":"A click removes the item","code":"click($$(\"#list li\")[0]); eq($$(\"#list li\").map(x => x.textContent), [\"brown bread\", \"eggs\"], \"Items after a click on milk\");"},
      {"name":"A click on the bold word removes the whole item","code":"click(\"#list b\"); eq($$(\"#list li\").map(x => x.textContent), [\"milk\", \"eggs\"], \"Items after a click on the bold word\");"},
      {"name":"New items can be added and removed","code":"click(\"#add\"); click(\"#add\"); eq($$(\"#list li\").length, 5, \"Number of items after adding two\"); eq($(\"#list\").lastElementChild.textContent.trim(), \"new\", \"Text of the last item\"); click($(\"#list\").lastElementChild); eq($$(\"#list li\").length, 4, \"Number of items after a click on a new one\");"},
      {"name":"A click between the items does nothing","code":"click(\"#list\"); assert($(\"#list\"), \"The whole list was removed.\"); eq($$(\"#list li\").length, 3, \"Number of items\");"}
    ] },
  { id: "e26-4", title: "Who is first?", lvl: 2, lesson: "l26", lock: ["html","css"], tab: "js",
    task: [
      "Three boxes are one inside the other: `#outer` contains `#middle`, which contains `#inner`. The function `note(name)` is given. It writes a name at the end of the array `trail`.",
      "Add one click listener to each box, so that each writes its own name (`\"outer\"`, `\"middle\"`, `\"inner\"`).",
      "A click on `#inner` must give the order **outer, inner, middle**."
    ],
    starter: {"html":"<div id=\"outer\">outer\n  <div id=\"middle\">middle\n    <div id=\"inner\">inner</div>\n  </div>\n</div>\n<p id=\"out\"></p>","css":"div { padding: 15px; border: 2px solid gray; }","js":"const trail = [];\nfunction note(name) {\n  trail.push(name);\n  document.getElementById(\"out\").textContent = trail.join(\", \");\n}\n\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => note(\"outer\"));\ndocument.getElementById(\"middle\").addEventListener(\"click\", () => note(\"middle\"));\ndocument.getElementById(\"inner\").addEventListener(\"click\", () => note(\"inner\"));"},
    solution: {"html":"<div id=\"outer\">outer\n  <div id=\"middle\">middle\n    <div id=\"inner\">inner</div>\n  </div>\n</div>\n<p id=\"out\"></p>","css":"div { padding: 15px; border: 2px solid gray; }","js":"const trail = [];\nfunction note(name) {\n  trail.push(name);\n  document.getElementById(\"out\").textContent = trail.join(\", \");\n}\n\ndocument.getElementById(\"outer\").addEventListener(\"click\", () => note(\"outer\"), true);\ndocument.getElementById(\"middle\").addEventListener(\"click\", () => note(\"middle\"));\ndocument.getElementById(\"inner\").addEventListener(\"click\", () => note(\"inner\"));"},
    hints: [
      "Which order do you get without changes? Which box must move to the front?",
      "The third argument of `addEventListener` chooses the phase: on the way down or on the way up."
    ],
    explain: [
      "Without changes all three run on the way up: inner, middle, outer.",
      "With `true` the listener of `#outer` runs in the capturing phase, before the event arrives at `#inner`. The other two stay in the bubbling phase."
    ],
    tests: [
      {"name":"A click on inner","code":"click(\"#inner\"); eq(trail, [\"outer\", \"inner\", \"middle\"], \"Order after a click on #inner\");"},
      {"name":"A click on middle","code":"click(\"#middle\"); eq(trail, [\"outer\", \"middle\"], \"Order after a click on #middle\");"},
      {"name":"A click on outer","code":"click(\"#outer\"); eq(trail, [\"outer\"], \"Order after a click on #outer\");"}
    ] },
  { id: "e26-5", title: "Close the window by clicking outside", lvl: 3, lesson: "l26", lock: ["html","css"], tab: "js",
    task: [
      "The CSS is ready: `#back` is a dark layer over the whole page. It is visible only while it has the class `open`. The white `#panel` is inside it.",
      "- A click on `#show` opens the layer.",
      "- A click on `#close` closes it.",
      "- A click on the dark part, outside the panel, closes it too.",
      "- A click **inside** the panel (on the text, for example) does not close it.",
      "- The key `Escape` (`keydown`) closes it."
    ],
    starter: {"html":"<button id=\"show\">Show</button>\n<div id=\"back\">\n  <div id=\"panel\">\n    <p id=\"txt\">Hello from the panel</p>\n    <button id=\"close\">Close</button>\n  </div>\n</div>","css":"#back { display: none; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.6); }\n#back.open { display: block; }\n#panel { width: 220px; margin: 60px auto; padding: 20px; background: white; color: black; }","js":"// your code"},
    solution: {"html":"<button id=\"show\">Show</button>\n<div id=\"back\">\n  <div id=\"panel\">\n    <p id=\"txt\">Hello from the panel</p>\n    <button id=\"close\">Close</button>\n  </div>\n</div>","css":"#back { display: none; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.6); }\n#back.open { display: block; }\n#panel { width: 220px; margin: 60px auto; padding: 20px; background: white; color: black; }","js":"const back = document.getElementById(\"back\");\nconst close = () => back.classList.remove(\"open\");\n\ndocument.getElementById(\"show\").addEventListener(\"click\", () => back.classList.add(\"open\"));\ndocument.getElementById(\"close\").addEventListener(\"click\", close);\n\nback.addEventListener(\"click\", event => {\n  if (event.target === back) close();\n});\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"Escape\") close();\n});"},
    hints: [
      "Use `classList.add(\"open\")` and `classList.remove(\"open\")`.",
      "A click on the panel bubbles up to `#back`. In the handler of `#back`, how do you know where the click started?",
      "Compare `event.target` with the element `#back`, or stop the propagation in the panel."
    ],
    explain: [
      "`event.target === back` is true only when the click started on the dark layer itself. For a click on the text, `target` is the paragraph.",
      "The second solution is a listener on `#panel` that calls `event.stopPropagation()`. Then the handler of `#back` never hears those clicks. The close button still works, because it is inside the panel and gets the event first."
    ],
    tests: [
      {"name":"Show opens it, Close closes it","code":"eq(css(\"#back\", \"display\"), \"none\", \"Display of the layer at the start\"); click(\"#show\"); eq(css(\"#back\", \"display\"), \"block\", \"Display after Show\"); click(\"#close\"); eq(css(\"#back\", \"display\"), \"none\", \"Display after Close\");"},
      {"name":"A click on the dark part closes it","code":"click(\"#show\"); eq(css(\"#back\", \"display\"), \"block\", \"Display after Show\"); click(\"#back\"); eq(css(\"#back\", \"display\"), \"none\", \"Display after a click outside the panel\");"},
      {"name":"A click inside the panel does not close it","code":"click(\"#show\"); click(\"#txt\"); eq(css(\"#back\", \"display\"), \"block\", \"Display after a click on the text\"); click(\"#panel\"); eq(css(\"#back\", \"display\"), \"block\", \"Display after a click on the panel\");"},
      {"name":"Escape closes it, other keys do not","code":"click(\"#show\"); key(\"a\"); eq(css(\"#back\", \"display\"), \"block\", \"Display after the key a\"); key(\"Escape\"); eq(css(\"#back\", \"display\"), \"none\", \"Display after Escape\");"}
    ] },
  { id: "e27-1", title: "Countdown", lvl: 1, lesson: "l27", src: "Lab 8, 9", lock: ["html","css"], tab: "js",
    task: [
      "Write the function `countdown(n, ms)`:",
      "- it shows the number `n` in `#left` immediately,",
      "- then every `ms` milliseconds the number is smaller by 1,",
      "- in place of 0 it shows the text `Click!`, and then it stops.",
      "The camera of Lab 8 would call `countdown(5, 1000)` to take a picture after 5 seconds."
    ],
    starter: {"html":"<p>Picture in: <b id=\"left\"></b></p>","css":"#left { font-size: 40px; }","js":"function countdown(n, ms) {\n\n}\n\ncountdown(3, 1000);"},
    solution: {"html":"<p>Picture in: <b id=\"left\"></b></p>","css":"#left { font-size: 40px; }","js":"function countdown(n, ms) {\n  const left = document.getElementById(\"left\");\n  left.textContent = n;\n  const timer = setInterval(() => {\n    n--;\n    if (n > 0) {\n      left.textContent = n;\n    } else {\n      left.textContent = \"Click!\";\n      clearInterval(timer);\n    }\n  }, ms);\n}\n\ncountdown(3, 1000);"},
    hints: [
      "The first call of an interval comes after the first pause. So write the first number before you start it.",
      "Keep the result of `setInterval` in a variable. You need it to stop.",
      "When `n` reaches 0, write the text and call `clearInterval`."
    ],
    explain: [
      "`n` is a parameter, so it is a variable of this call, and the arrow function can change it.",
      "Without `clearInterval` the function would continue for ever. You would not see it, because the text stays the same, but it still runs. With `if (n === 0)` as the only check you would then see -1, -2 and so on."
    ],
    tests: [
      {"name":"The first number is shown at once","code":"eq(text(\"#left\"), \"3\", \"Text of #left at the start\");"},
      {"name":"It counts down to Click!","code":"$(\"#left\").remove(); const b = document.createElement(\"b\"); b.id = \"left\"; $(\"p\").append(b); const seen = []; new MutationObserver(() => { const t = b.textContent.trim(); if (t && seen[seen.length - 1] !== t) seen.push(t); }).observe(b, { childList: true, characterData: true, subtree: true }); countdown(4, 60); await wait(600); eq(seen, [\"4\", \"3\", \"2\", \"1\", \"Click!\"], \"The texts shown by countdown(4, 60)\");"}
    ] },
  { id: "e27-2", title: "Red, one after another", lvl: 2, lesson: "l27", src: "Lecture 8, slides 34 and 35", lock: ["html"], tab: "js",
    task: [
      "The paragraphs should become red one after another: the first after 100 milliseconds, the second after 200, and so on. The program below only gives errors.",
      "Repair it. The number of paragraphs may change, so do not write the lines by hand."
    ],
    starter: {"html":"<p>Button 1</p>\n<p>Button 2</p>\n<p>Button 3</p>\n<p>Button 4</p>","js":"const list = document.querySelectorAll(\"p\");\n\nfor (var i = 0; i < list.length; i++) {\n  setTimeout(function () {\n    list[i].style.color = \"red\";\n  }, 100);\n}"},
    solution: {"html":"<p>Button 1</p>\n<p>Button 2</p>\n<p>Button 3</p>\n<p>Button 4</p>","js":"const list = document.querySelectorAll(\"p\");\n\nfor (let i = 0; i < list.length; i++) {\n  setTimeout(function () {\n    list[i].style.color = \"red\";\n  }, 100 * (i + 1));\n}"},
    hints: [
      "There are two mistakes. The first: what is the value of `i` when the function runs?",
      "The second: does the loop wait between two turns?",
      "Each turn needs its own `i` and a longer delay than the one before."
    ],
    explain: [
      "With `var` there is one `i`, and after the loop it is 4. `list[4]` is `undefined`, so the function stops with a TypeError. With `let` each turn has its own `i`.",
      "The loop ends in less than a millisecond, so all the timers with the delay 100 end at the same time. `100 * (i + 1)` gives 100, 200, 300, 400."
    ],
    tests: [
      {"name":"In the end all the paragraphs are red","code":"await wait(700); $$(\"p\").forEach((p, i) => eq(css(p, \"color\"), rgb(\"red\"), \"Colour of paragraph \" + (i + 1)));"},
      {"name":"There are no errors","code":"await wait(600); eq(errors.length, 0, \"Number of errors in the console\");"},
      {"name":"They change one after another, from the first to the last","code":"const when = []; await new Promise(done => { const end = Date.now() + 1200; const look = setInterval(() => { $$(\"p\").forEach((p, i) => { if (when[i] === undefined && css(p, \"color\") === rgb(\"red\")) when[i] = Date.now(); }); if (Date.now() > end || $$(\"p\").every((p, i) => when[i])) { clearInterval(look); done(); } }, 5); }); assert(when[0] && when[3], \"Not all the paragraphs became red.\"); assert(when[0] <= when[1] && when[1] <= when[2] && when[2] <= when[3], \"The order is not first, second, third, fourth.\"); assert(when[3] - when[0] > 150, \"They change almost together. The delay must grow from one to the next.\");"}
    ] },
  { id: "e27-3", title: "Random colours, start and stop", lvl: 2, lesson: "l27", src: "Older exam (Series 14, variant B), P3", lock: ["html"], tab: "js",
    task: [
      "The page has one button with the text `Start`.",
      "- After the first click, a random colour is made every **100 milliseconds**. The body gets this background colour, and the colour appears as the text of the button (its `value`), in the form `rgb(12, 200, 7)`.",
      "- The next click stops it. The last colour stays on the button and on the page.",
      "- One more click starts it again.",
      "The numbers are whole numbers from 0 to 255.",
      "(The exam used 2 seconds, and also saved the last colour in `localStorage`.)"
    ],
    starter: {"html":"<input type=\"button\" id=\"btn\" value=\"Start\">","js":"const btn = document.getElementById(\"btn\");\n// your code"},
    solution: {"html":"<input type=\"button\" id=\"btn\" value=\"Start\">","js":"const btn = document.getElementById(\"btn\");\nlet timer = null;\n\nconst channel = () => Math.floor(Math.random() * 256);\n\nbtn.addEventListener(\"click\", () => {\n  if (timer === null) {\n    timer = setInterval(() => {\n      const color = `rgb(${channel()}, ${channel()}, ${channel()})`;\n      btn.value = color;\n      document.body.style.backgroundColor = color;\n    }, 100);\n  } else {\n    clearInterval(timer);\n    timer = null;\n  }\n});"},
    hints: [
      "A whole number from 0 to 255: `Math.floor(Math.random() * 256)`.",
      "An `input` has no text inside. What you see on the button is its `value`.",
      "Use one variable for the timer: `null` means \"not running\". The click handler looks at it to decide between start and stop."
    ],
    explain: [
      "`Math.random() * 255` with `Math.floor` would never give 255. Multiply by 256.",
      "One variable does two jobs: it says whether the interval is running, and it holds the number needed to stop it. Setting it back to `null` makes the third click start again."
    ],
    tests: [
      {"name":"Nothing happens before the first click","code":"await wait(250); eq($(\"#btn\").value, \"Start\", \"Text of the button\");"},
      {"name":"After a click the colours change","code":"click(\"#btn\"); const seen = new Set(); for (let k = 0; k < 40; k++) { await wait(15); seen.add($(\"#btn\").value); } seen.delete(\"Start\"); assert(seen.size >= 3, \"In 600 milliseconds only \" + seen.size + \" colours appeared.\"); for (const c of seen) { const m = /^rgb\\((\\d+), ?(\\d+), ?(\\d+)\\)$/.exec(c); assert(m, \"The text of the button is not of the form rgb(1, 2, 3): \" + c); assert(m.slice(1).every(x => +x <= 255), \"A number is bigger than 255: \" + c); }"},
      {"name":"The page has the colour written on the button","code":"click(\"#btn\"); await wait(350); click(\"#btn\"); eq(css(\"body\", \"background-color\"), rgb($(\"#btn\").value), \"Background colour of the body\");"},
      {"name":"The second click stops, the third starts again","code":"click(\"#btn\"); await wait(300); click(\"#btn\"); const last = $(\"#btn\").value; assert(last !== \"Start\", \"No colour appeared after the first click.\"); await wait(350); eq($(\"#btn\").value, last, \"Text of the button after the stop\"); click(\"#btn\"); await wait(400); assert($(\"#btn\").value !== last, \"The third click did not start the colours again.\");"}
    ] },
  { id: "e27-4", title: "Burst the bubble", lvl: 2, lesson: "l27", src: "Exam 27 January 2025, B 5 and 6", lock: ["css"], tab: "js",
    task: [
      "The body is empty. The exam used four pictures. Here they are four texts: `🔵`, `🟣`, `🟠`, `💥`.",
      "- The key `s` (`keydown`) creates a `div` with the class `bubble` and the text `🔵` at a **random position** inside the window (`position: absolute`, set `left` and `top`).",
      "- A click on a bubble bursts it. The text becomes `🟣` immediately, then `🟠`, then `💥`, with 100 milliseconds between them. After 100 more milliseconds the bubble disappears.",
      "- More clicks on a bubble that is already bursting change nothing."
    ],
    starter: {"css":".bubble { position: absolute; width: 50px; height: 50px; font-size: 40px; line-height: 50px; cursor: pointer; }","js":"const steps = [\"🔵\", \"🟣\", \"🟠\", \"💥\"];\n// your code"},
    solution: {"css":".bubble { position: absolute; width: 50px; height: 50px; font-size: 40px; line-height: 50px; cursor: pointer; }","js":"const steps = [\"🔵\", \"🟣\", \"🟠\", \"💥\"];\n\nfunction addBubble() {\n  const bubble = document.createElement(\"div\");\n  bubble.className = \"bubble\";\n  bubble.textContent = steps[0];\n  bubble.style.left = Math.random() * (innerWidth - 50) + \"px\";\n  bubble.style.top = Math.random() * (innerHeight - 50) + \"px\";\n\n  let step = 0;\n  function next() {\n    step++;\n    if (step < steps.length) {\n      bubble.textContent = steps[step];\n      setTimeout(next, 100);\n    } else {\n      bubble.remove();\n    }\n  }\n  bubble.addEventListener(\"click\", () => {\n    if (step === 0) next();\n  });\n  document.body.append(bubble);\n}\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"s\") addBubble();\n});"},
    hints: [
      "Make a function `addBubble()` that creates one bubble with its own click handler.",
      "Each bubble needs its own step number. Where must the variable be?",
      "A function can call `setTimeout` with itself, `setTimeout(next, 100)`, until the texts are finished.",
      "How do you know that a bubble is already bursting? Its step is no longer 0."
    ],
    explain: [
      "`step` is a variable inside `addBubble`, so every bubble has its own. A global one would mix them.",
      "`next` shows the next text and orders the following call. When there is no text left, it removes the bubble and does not order anything.",
      "Without the check `step === 0`, a second click would start a second chain, and the bubble would burst twice as fast."
    ],
    tests: [
      {"name":"The key s creates a bubble, other keys do not","code":"key(\"a\"); eq($$(\".bubble\").length, 0, \"Bubbles after the key a\"); key(\"s\"); key(\"s\"); eq($$(\".bubble\").length, 2, \"Bubbles after pressing s twice\"); eq(text(\".bubble\"), \"🔵\", \"Text of a new bubble\");"},
      {"name":"The positions are random and inside the window","code":"for (let k = 0; k < 12; k++) key(\"s\"); const b = $$(\".bubble\").map(x => box(x)); eq(b.length, 12, \"Number of bubbles\"); assert(b.every(r => r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1), \"A bubble is partly outside the window.\"); assert(new Set(b.map(r => Math.round(r.left))).size > 3 && new Set(b.map(r => Math.round(r.top))).size > 3, \"The bubbles are not at random positions.\");"},
      {"name":"A click shows the texts in turn, then the bubble disappears","code":"key(\"s\"); const b = $(\".bubble\"); assert(b, \"There is no bubble.\"); const seen = [text(b)]; const t0 = performance.now(); click(b); seen.push(text(b)); while (b.isConnected && performance.now() - t0 < 1500) { const t = text(b); if (seen[seen.length - 1] !== t) seen.push(t); await wait(5); } eq(seen, [\"🔵\", \"🟣\", \"🟠\", \"💥\"], \"Texts of the bubble\"); assert(!b.isConnected, \"The bubble is still on the page.\"); assert(performance.now() - t0 > 200, \"The bubble disappeared too fast.\");"},
      {"name":"Two bubbles do not disturb each other","code":"key(\"s\"); key(\"s\"); const [a, b] = $$(\".bubble\"); assert(a && b, \"There are no two bubbles.\"); click(a); await wait(600); assert(!a.isConnected, \"The clicked bubble is still there.\"); assert(b.isConnected, \"The other bubble disappeared.\"); eq(text(b), \"🔵\", \"Text of the other bubble\"); click(b); eq(text(b), \"🟣\", \"Text of the second bubble after a click\");"},
      {"name":"Clicks on a bursting bubble change nothing","code":"key(\"s\"); const b = $(\".bubble\"); assert(b, \"There is no bubble.\"); click(b); click(b); click(b); eq(text(b), \"🟣\", \"Text after three quick clicks\");"}
    ] },
  { id: "e27-5", title: "Rabbits", lvl: 3, lesson: "l27", src: "Exam 28 January 2025, B 4 to 8", lock: ["html","css"], tab: "js",
    task: [
      "The body contains only the counter `#count`. The pictures of the exam are texts here.",
      "- The key `r` creates a `div` with the class `rabbit` and the text `🐇` at a random position in the window. All keys use `keydown`.",
      "- Each click on a rabbit changes it: first to `🐰`, then to `👻`. The third click removes it.",
      "- The key `p` starts the movement: every **50 milliseconds** all the rabbits move a little, in random directions. They may leave the window.",
      "- The key `s` stops them. This must also work if `p` was pressed several times.",
      "- `#count` shows how many rabbits were created **in total**. Removed ones still count.",
      "(The exam saved this number in `sessionStorage`.)"
    ],
    starter: {"html":"<div id=\"count\">0</div>","css":"body { background: #222; }\n#count { position: fixed; top: 5px; right: 10px; color: white; font-size: 24px; }\n.rabbit { position: absolute; width: 50px; height: 50px; font-size: 40px; cursor: pointer; }","js":"const faces = [\"🐇\", \"🐰\", \"👻\"];\n// your code"},
    solution: {"html":"<div id=\"count\">0</div>","css":"body { background: #222; }\n#count { position: fixed; top: 5px; right: 10px; color: white; font-size: 24px; }\n.rabbit { position: absolute; width: 50px; height: 50px; font-size: 40px; cursor: pointer; }","js":"const faces = [\"🐇\", \"🐰\", \"👻\"];\nlet total = 0;\nlet timer = null;\n\nfunction addRabbit() {\n  const rabbit = document.createElement(\"div\");\n  rabbit.className = \"rabbit\";\n  rabbit.textContent = faces[0];\n  rabbit.style.left = Math.random() * (innerWidth - 50) + \"px\";\n  rabbit.style.top = Math.random() * (innerHeight - 50) + \"px\";\n\n  let step = 0;\n  rabbit.addEventListener(\"click\", () => {\n    step++;\n    if (step < faces.length) rabbit.textContent = faces[step];\n    else rabbit.remove();\n  });\n\n  document.body.append(rabbit);\n  total++;\n  document.getElementById(\"count\").textContent = total;\n}\n\nfunction move() {\n  for (const rabbit of document.querySelectorAll(\".rabbit\")) {\n    rabbit.style.left = parseFloat(rabbit.style.left) + Math.random() * 20 - 10 + \"px\";\n    rabbit.style.top = parseFloat(rabbit.style.top) + Math.random() * 20 - 10 + \"px\";\n  }\n}\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"r\") {\n    addRabbit();\n  } else if (event.key === \"p\" && timer === null) {\n    timer = setInterval(move, 50);\n  } else if (event.key === \"s\") {\n    clearInterval(timer);\n    timer = null;\n  }\n});"},
    hints: [
      "Split the work: `addRabbit()`, `move()`, and one `keydown` listener that decides what to do.",
      "The step of the change belongs to one rabbit, so it is a variable inside `addRabbit`. The timer and the total are outside.",
      "`rabbit.style.left` is a string like `\"120px\"`. `parseFloat` gives the number.",
      "A step in both directions: `Math.random() * 20 - 10`.",
      "Start an interval only if none is running."
    ],
    explain: [
      "One interval moves all the rabbits. It asks for the list each time, so rabbits created later move as well, and removed ones are simply not in the list.",
      "If `p` starts an interval without the check, two presses give two intervals and one variable. The first can never be stopped.",
      "The total is a separate variable. `document.querySelectorAll(\".rabbit\").length` would go down when a rabbit is removed."
    ],
    tests: [
      {"name":"The key r creates rabbits at random positions","code":"for (let k = 0; k < 10; k++) key(\"r\"); const b = $$(\".rabbit\").map(x => box(x)); eq(b.length, 10, \"Number of rabbits\"); eq(text(\".rabbit\"), \"🐇\", \"Text of a new rabbit\"); assert(new Set(b.map(r => Math.round(r.left))).size > 3 && new Set(b.map(r => Math.round(r.top))).size > 3, \"The rabbits are not at random positions.\"); assert(b.every(r => r.left > -30 && r.top > -30 && r.left < innerWidth && r.top < innerHeight), \"A rabbit was created outside the window.\");"},
      {"name":"Clicks change the rabbit, the third one removes it","code":"key(\"r\"); key(\"r\"); const [a, b] = $$(\".rabbit\"); assert(a && b, \"There are no two rabbits.\"); click(a); eq(text(a), \"🐰\", \"Text after one click\"); click(a); eq(text(a), \"👻\", \"Text after two clicks\"); eq(text(b), \"🐇\", \"Text of the other rabbit\"); click(a); assert(!a.isConnected, \"The rabbit is still there after three clicks.\"); click(b); eq(text(b), \"🐰\", \"Text of the second rabbit after one click\");"},
      {"name":"p moves all the rabbits","code":"for (let k = 0; k < 3; k++) key(\"r\"); const r = $$(\".rabbit\"); eq(r.length, 3, \"Number of rabbits\"); const before = r.map(x => box(x)); await wait(150); assert(r.every((x, i) => box(x).left === before[i].left), \"The rabbits move before p is pressed.\"); key(\"p\"); await wait(500); r.forEach((x, i) => { const n = box(x); assert(n.left !== before[i].left || n.top !== before[i].top, \"Rabbit \" + (i + 1) + \" did not move.\"); });"},
      {"name":"s stops them, even after p, p, p","code":"key(\"r\"); key(\"r\"); key(\"p\"); key(\"p\"); key(\"p\"); await wait(200); key(\"s\"); await wait(30); const r = $$(\".rabbit\"), at = r.map(x => box(x).left + \" \" + box(x).top); eq(r.length, 2, \"Number of rabbits\"); await wait(300); eq(r.map(x => box(x).left + \" \" + box(x).top), at, \"Positions 300 milliseconds after s\"); key(\"p\"); await wait(400); assert(r.some((x, i) => box(x).left + \" \" + box(x).top !== at[i]), \"After s, the key p does not start the movement again.\");"},
      {"name":"The counter shows all the rabbits ever created","code":"key(\"r\"); key(\"r\"); key(\"r\"); eq(text(\"#count\"), \"3\", \"The counter after three rabbits\"); const a = $(\".rabbit\"); click(a); click(a); click(a); eq(text(\"#count\"), \"3\", \"The counter after one rabbit was removed\"); key(\"r\"); eq(text(\"#count\"), \"4\", \"The counter after one more rabbit\");"}
    ] },
  { id: "e27-6", title: "Dots, dots, dots", lvl: 3, lesson: "l27", src: "Official model (2023), 3 to 5", lock: ["html","css"], tab: "js",
    task: [
      "The page has a slider `#size` (from 20 to 150) and a counter `#count`.",
      "- The keys `r`, `g`, `y`, `b` (`keydown`) create a dot: a `div` with the class `dot`, coloured `red`, `green`, `yellow` or `blue`.",
      "- The width and the height of the dot, in pixels, are the value of the slider at that moment. The dot is a circle (`border-radius: 50%`, already in the CSS).",
      "- The dot is at a random position, completely inside the window.",
      "- A click on a dot creates **one more** dot with the same colour and the same size, at a new random position. The new dots can be clicked too.",
      "- `#count` shows the number of dots created."
    ],
    starter: {"html":"<input type=\"range\" id=\"size\" min=\"20\" max=\"150\" value=\"40\">\n<span id=\"count\">0</span>","css":".dot { position: absolute; border-radius: 50%; cursor: pointer; }","js":"const colors = { r: \"red\", g: \"green\", y: \"yellow\", b: \"blue\" };\n// your code"},
    solution: {"html":"<input type=\"range\" id=\"size\" min=\"20\" max=\"150\" value=\"40\">\n<span id=\"count\">0</span>","css":".dot { position: absolute; border-radius: 50%; cursor: pointer; }","js":"const colors = { r: \"red\", g: \"green\", y: \"yellow\", b: \"blue\" };\nlet total = 0;\n\nfunction addDot(color, size) {\n  const dot = document.createElement(\"div\");\n  dot.className = \"dot\";\n  dot.style.backgroundColor = color;\n  dot.style.width = size + \"px\";\n  dot.style.height = size + \"px\";\n  dot.style.left = Math.random() * (innerWidth - size) + \"px\";\n  dot.style.top = Math.random() * (innerHeight - size) + \"px\";\n  dot.addEventListener(\"click\", () => addDot(color, size));\n  document.body.append(dot);\n  total++;\n  document.getElementById(\"count\").textContent = total;\n}\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key in colors) {\n    addDot(colors[event.key], Number(document.getElementById(\"size\").value));\n  }\n});"},
    hints: [
      "Write one function `addDot(color, size)`. Both the keys and the clicks can use it.",
      "Read the value of the slider when the key is pressed.",
      "In the click handler of a dot you still know its `color` and `size`: they are the parameters of the function that made it."
    ],
    explain: [
      "Because `addDot` gets the colour and the size as arguments, the click handler is one short line. The handler remembers the two values of its own dot (a closure).",
      "The new dot is made by the same function, so it has a click handler as well.",
      "`innerWidth - size` keeps the whole dot inside the window."
    ],
    tests: [
      {"name":"Each key gives its colour","code":"for (const k of [\"r\", \"g\", \"y\", \"b\", \"x\"]) key(k); eq($$(\".dot\").map(d => css(d, \"background-color\")), [\"red\", \"green\", \"yellow\", \"blue\"].map(rgb), \"Colours of the dots after r, g, y, b, x\");"},
      {"name":"The size comes from the slider","code":"key(\"r\"); type(\"#size\", \"100\"); key(\"g\"); const d = $$(\".dot\"); eq(d.length, 2, \"Number of dots\"); near(box(d[0]).width, 40, 0.5, \"Width of the first dot\"); near(box(d[1]).width, 100, 0.5, \"Width of the second dot\"); near(box(d[1]).height, 100, 0.5, \"Height of the second dot\");"},
      {"name":"The positions are random and inside the window","code":"type(\"#size\", \"150\"); for (let k = 0; k < 12; k++) key(\"b\"); const b = $$(\".dot\").map(x => box(x)); eq(b.length, 12, \"Number of dots\"); assert(b.every(r => r.left >= -1 && r.top >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1), \"A dot is partly outside the window.\"); assert(new Set(b.map(r => Math.round(r.left))).size > 3 && new Set(b.map(r => Math.round(r.top))).size > 3, \"The dots are not at random positions.\");"},
      {"name":"A click makes one more dot of the same colour and size","code":"type(\"#size\", \"60\"); key(\"y\"); type(\"#size\", \"120\"); assert($(\".dot\"), \"There is no dot.\"); click($(\".dot\")); let d = $$(\".dot\"); eq(d.length, 2, \"Number of dots after a click\"); eq(css(d[1], \"background-color\"), rgb(\"yellow\"), \"Colour of the new dot\"); near(box(d[1]).width, 60, 0.5, \"Width of the new dot\"); click(d[1]); eq($$(\".dot\").length, 3, \"Number of dots after a click on the new dot\");"},
      {"name":"The counter","code":"key(\"r\"); key(\"g\"); eq(text(\"#count\"), \"2\", \"The counter after two keys\"); click($(\".dot\")); eq(text(\"#count\"), \"3\", \"The counter after a click on a dot\");"}
    ] },
  { id: "e27-7", title: "Badger, badger, badger", lvl: 3, lesson: "l27", src: "Exam 7 June 2024, B 5 to 8", lock: ["html","css"], tab: "js",
    task: [
      "The key `b` (`keydown`) creates a badger: a `div` with the class `badger`, `position: absolute`, at a random position. The four pictures of the exam are the texts `1`, `2`, `3`, `4`. A new badger shows `1`.",
      "- After a click the badger does squats. One squat is: `2`, `3`, `4`, `1`, one text every **40 milliseconds**. Then it rests for 120 milliseconds and starts the next squat, and so on.",
      "- Another click removes the badger. It stops squatting and no longer counts.",
      "- `#count` shows the number of finished squats of all the badgers. A squat is finished when the badger shows `1` again.",
      "- After every 5 finished squats a mushroom appears: a `div` with the class `mush`."
    ],
    starter: {"html":"<div id=\"count\">0</div>","css":"#count { position: fixed; top: 5px; right: 10px; font-size: 24px; }\n.badger, .mush { position: absolute; width: 40px; height: 40px; font-size: 30px; text-align: center; border-radius: 8px; }\n.badger { background: #444; color: white; cursor: pointer; }\n.mush { background: crimson; }","js":"// your code"},
    solution: {"html":"<div id=\"count\">0</div>","css":"#count { position: fixed; top: 5px; right: 10px; font-size: 24px; }\n.badger, .mush { position: absolute; width: 40px; height: 40px; font-size: 30px; text-align: center; border-radius: 8px; }\n.badger { background: #444; color: white; cursor: pointer; }\n.mush { background: crimson; }","js":"let squats = 0;\n\nfunction place(className) {\n  const el = document.createElement(\"div\");\n  el.className = className;\n  el.style.left = Math.random() * (innerWidth - 40) + \"px\";\n  el.style.top = Math.random() * (innerHeight - 40) + \"px\";\n  document.body.append(el);\n  return el;\n}\n\nfunction addBadger() {\n  const badger = place(\"badger\");\n  badger.textContent = 1;\n  let timer = null;\n\n  function next() {\n    const face = Number(badger.textContent) % 4 + 1;\n    badger.textContent = face;\n    if (face === 1) {\n      squats++;\n      document.getElementById(\"count\").textContent = squats;\n      if (squats % 5 === 0) place(\"mush\");\n    }\n    timer = setTimeout(next, face === 1 ? 120 : 40);\n  }\n\n  badger.addEventListener(\"click\", () => {\n    if (timer === null) {\n      timer = setTimeout(next, 40);\n    } else {\n      clearTimeout(timer);\n      badger.remove();\n    }\n  });\n}\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"b\") addBadger();\n});"},
    hints: [
      "The pauses are not equal (40, 40, 40, 40, then 120), so a chain of `setTimeout` is easier than `setInterval`: each step orders the next one.",
      "The next text after 1, 2, 3, 4, 1 is `face % 4 + 1`.",
      "Removing the element does not stop its timer. Keep the timer of each badger in a variable inside the function that creates it.",
      "\"Every 5 squats\" means that the number divided by 5 has the remainder 0."
    ],
    explain: [
      "`next` shows one text, then plans itself again with the right pause. After text 1 the pause is longer.",
      "`timer` has two jobs. `null` means that the badger was not clicked yet. Later it holds the number that `clearTimeout` needs.",
      "Without `clearTimeout` the removed badger would continue to do squats in memory, and the counter would keep growing. This is a typical hidden mistake in the exam games."
    ],
    tests: [
      {"name":"The key b creates a badger that waits","code":"key(\"b\"); eq($$(\".badger\").length, 1, \"Number of badgers\"); eq(text(\".badger\"), \"1\", \"Text of a new badger\"); await wait(250); eq(text(\".badger\"), \"1\", \"Text of a badger that was not clicked\"); eq(text(\"#count\"), \"0\", \"The counter\");"},
      {"name":"After a click it does squats and rests after each","code":"key(\"b\"); const b = $(\".badger\"); assert(b, \"There is no badger.\"); const seen = [], at = []; new MutationObserver(() => { const t = b.textContent.trim(); if (t && seen[seen.length - 1] !== t) { seen.push(t); at.push(performance.now()); } }).observe(b, { childList: true, characterData: true, subtree: true }); click(b); for (let k = 0; k < 150 && seen.length < 9; k++) await wait(10); eq(seen.slice(0, 9).filter((t, i) => i || t !== \"1\").slice(0, 8), [\"2\", \"3\", \"4\", \"1\", \"2\", \"3\", \"4\", \"1\"], \"Texts after the click\"); const one = seen.indexOf(\"1\", 1); assert(at[one + 1] - at[one] > 80, \"There is no rest after the squat.\");"},
      {"name":"The counter grows and stops when the badger is removed","code":"key(\"b\"); const b = $(\".badger\"); assert(b, \"There is no badger.\"); click(b); for (let k = 0; k < 100 && Number(text(\"#count\")) < 2; k++) await wait(10); assert(Number(text(\"#count\")) >= 2, \"The counter does not grow.\"); click(b); assert(!b.isConnected, \"The second click did not remove the badger.\"); const n = text(\"#count\"); await wait(500); eq(text(\"#count\"), n, \"The counter 500 milliseconds after the badger was removed\");"},
      {"name":"After 5 squats there is a mushroom","code":"for (let k = 0; k < 3; k++) key(\"b\"); const b = $$(\".badger\"); eq(b.length, 3, \"Number of badgers\"); eq($$(\".mush\").length, 0, \"Mushrooms at the start\"); b.forEach(x => click(x)); for (let k = 0; k < 200 && Number(text(\"#count\")) < 5; k++) await wait(5); await wait(10); eq($$(\".mush\").length, Math.floor(Number(text(\"#count\")) / 5), \"Number of mushrooms\");"}
    ] }
]);
