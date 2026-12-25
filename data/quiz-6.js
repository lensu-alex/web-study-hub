window.WEB_QUIZ = window.WEB_QUIZ || {};
window.WEB_QUIZ.c9 = (window.WEB_QUIZ.c9 || []).concat([
  { q: "Which data is still there after you **reload** the page in the same tab?",
  o: [
      "both `localStorage` and `sessionStorage`",
      "only `localStorage`",
      "only `sessionStorage`",
      "neither, a reload empties both"
    ],
  e: "`sessionStorage` lives as long as the tab, and a reload does not close the tab. Only closing the tab empties it.",
  p: 3 },
  { q: "What does this print? `localStorage.setItem(\"n\", 5); console.log(localStorage.getItem(\"n\") + 1);`",
  o: [
      "`51`",
      "`6`",
      "`NaN`",
      "`5`"
    ],
  e: "The storage keeps strings. `\"5\" + 1` joins the texts. Use `Number(...)` before adding.",
  p: 4 },
  { q: "What does `localStorage.getItem(\"x\")` return if the key was never saved?",
  o: [
      "`null`",
      "`undefined`",
      "an empty string",
      "it throws an error"
    ],
  e: "`getItem` returns `null` for a missing key. That is why `Number(getItem(...))` gives 0 on the first visit.",
  p: 4 },
  { q: "On the first visit, what is the value of `Number(localStorage.getItem(\"nrc\"))`?",
  o: [
      "`0`",
      "`NaN`",
      "`null`",
      "`1`"
    ],
  e: "`getItem` gives `null` and `Number(null)` is 0. (`Number(undefined)` would be `NaN`.)",
  p: 5 },
  { q: "What do cookies do that `localStorage` does not?",
  o: [
      "They are sent to the server with every request to the site.",
      "They can hold much more data.",
      "They can store objects without `JSON.stringify`.",
      "They can be read by any other site."
    ],
  e: "A cookie is small (about 4 KB) and holds text only, but it travels with each request. `localStorage` stays in the browser.",
  p: 6 },
  { q: "A field is written `<input id=\"mail\" type=\"email\">` and the user fills it in. What is sent when the form is submitted?",
  o: [
      "nothing for this field, because it has no `name`",
      "`mail=...`, because `id` is used when `name` is missing",
      "`email=...`, because the type is used as the key",
      "the value alone, without a key"
    ],
  e: "The key is always the `name` attribute. Without it the field is left out.",
  p: 9 },
  { q: "Which label belongs to `<input id=\"a\" name=\"b\" type=\"text\">`?",
  o: [
      "`<label for=\"a\">Name</label>`",
      "`<label for=\"b\">Name</label>`",
      "`<label id=\"a\">Name</label>`",
      "`<label name=\"b\">Name</label>`"
    ],
  e: "`for` holds the `id` of the control. The `name` is only for sending the data.",
  p: 11 },
  { q: "What is the difference between `readonly` and `disabled` on a text field?",
  o: [
      "A `readonly` field is sent with the form, a `disabled` one is not.",
      "A `disabled` field is sent with the form, a `readonly` one is not.",
      "`readonly` can still be edited, `disabled` cannot.",
      "There is no difference, they are two names for the same thing."
    ],
  e: "Neither can be edited by the user. Only the `readonly` value is part of the sent data.",
  p: 15 },
  { q: "The field is `<input pattern=\"[0-9]{3}\">`. For which value does the browser allow the form to be sent?",
  o: [
      "an empty value",
      "`12a`",
      "`1234`",
      "` 123` with a space in front"
    ],
  e: "The whole value must be exactly three digits, but `pattern` is not checked on an empty field. Add `required` to refuse it.",
  p: 16 },
  { q: "In `<input type=\"number\" id=\"k\" value=\"7\">`, what is `document.getElementById(\"k\").value`?",
  o: [
      "the string `\"7\"`",
      "the number `7`",
      "`undefined`",
      "the string `\"number\"`"
    ],
  e: "`.value` is a string for every type of input. `valueAsNumber` or `Number(...)` gives a number.",
  p: 20 },
  { q: "Three radio buttons can all be selected at the same time. What is the probable cause?",
  o: [
      "They have different `name` values.",
      "They have different `id` values.",
      "They have different `value` values.",
      "They are not inside a `<fieldset>`."
    ],
  e: "The browser groups radio buttons by `name`. Different ids and values are normal and needed.",
  p: 23 },
  { q: "What is sent for `<input type=\"checkbox\" name=\"news\">` when the box is **not** ticked?",
  o: [
      "nothing",
      "`news=off`",
      "`news=false`",
      "`news=`"
    ],
  e: "An unticked box is left out completely. A ticked box without `value` sends `news=on`.",
  p: 24 },
  { q: "How do you give a `<textarea>` an initial text?",
  o: [
      "by writing it between `<textarea>` and `</textarea>`",
      "with the attribute `value=\"...\"`",
      "with the attribute `text=\"...\"`",
      "with the attribute `default=\"...\"`"
    ],
  e: "A textarea has content, unlike `<input>`. The attribute `value` has no effect on it.",
  p: 27 },
  { q: "You click `<button>Show</button>` inside a form and the page reloads. Why?",
  o: [
      "The default type of a button in a form is `submit`.",
      "A button without an `id` reloads the page.",
      "A click on any button reloads the page.",
      "The form has no `action`, so it is broken."
    ],
  e: "Without `type=\"button\"` the click sends the form. Write the type, or call `preventDefault()` in the `submit` listener.",
  p: 30 },
  { q: "A form has no `method`. Where do the values go?",
  o: [
      "in the address, after a `?`",
      "in the body of the request",
      "in a cookie",
      "nowhere, the form is not sent"
    ],
  e: "The default is `get`: `page.html?name=Ana`. With `post` they go in the body.",
  p: 31 },
  { q: "Why must the server check the data again, although the form has `required` and `pattern`?",
  o: [
      "A user can switch off or go around the checks in the browser.",
      "The browser removes the checked values before sending.",
      "`required` works only when the method is `post`.",
      "`pattern` is checked only after the server has answered."
    ],
  e: "The page runs on the user's computer, so everything in it can be changed. Checks in the browser only help honest users.",
  p: 34 },
  { q: "A form contains three `<input>` elements with labels and one `<button>`. What is `form.length`?",
  o: [
      "4",
      "3",
      "7",
      "1"
    ],
  e: "The controls are counted, and the button is a control. Labels are not.",
  p: 36 },
  { q: "What does `event.preventDefault()` do in a `submit` listener?",
  o: [
      "It stops the browser from sending the form and leaving the page.",
      "It empties the fields of the form.",
      "It stops the event from reaching the parent elements.",
      "It switches off the `required` checks."
    ],
  e: "The default action of `submit` is to send the data and load the answer. Stopping the event on its way up is `stopPropagation()`.",
  p: 38 },
  { q: "Which expression tells you whether the checkbox `box` is ticked?",
  o: [
      "`box.checked`",
      "`box.value`",
      "`box.value === \"on\"`",
      "`box.selected`"
    ],
  e: "`value` is the text that would be sent and does not change with a click. `selected` belongs to `<option>`.",
  p: 40 },
  { q: "You type `abc` in a text field and then press Tab. How many times do `input` and `change` fire?",
  o: [
      "`input` 3 times, `change` once",
      "`input` once, `change` 3 times",
      "both 3 times",
      "both once"
    ],
  e: "`input` fires at each letter, `change` only when you leave the field with a different text.",
  p: 43 }
]);
window.WEB_QUIZ.c10 = (window.WEB_QUIZ.c10 || []).concat([
  { q: "Which text is a well-formed XML document?",
  o: [
      "`<a><b>1</b><b>2</b></a>`",
      "`<b>1</b><b>2</b>`",
      "`<a><b>1</a></b>`",
      "`<a><b>1</B></a>`"
    ],
  e: "One root, correct nesting, and names that match in upper and lower case. The others break exactly one of these rules.",
  p: 20 },
  { q: "Which text is valid JSON?",
  o: [
      "`{\"name\": \"Klara\", \"age\": 12}`",
      "`{name: \"Klara\", age: 12}`",
      "`{'name': 'Klara', 'age': 12}`",
      "`{\"name\": \"Klara\", \"age\": 12,}`"
    ],
  e: "Keys need double quotes, strings too, and there is no comma after the last item. All four are fine as JavaScript objects.",
  p: 30 },
  { q: "Inside `for (const x in o)`, how do you read the value of the current property?",
  o: [
      "`o[x]`",
      "`o.x`",
      "`x.value`",
      "`x[o]`"
    ],
  e: "`x` holds the name as a string, so you need square brackets. `o.x` looks for a property called \"x\".",
  p: 34 },
  { q: "You save an array with `localStorage.setItem(\"list\", JSON.stringify(list))`. How do you get the array back?",
  o: [
      "`JSON.parse(localStorage.getItem(\"list\"))`",
      "`localStorage.getItem(\"list\")`",
      "`JSON.stringify(localStorage.getItem(\"list\"))`",
      "`Array(localStorage.getItem(\"list\"))`"
    ],
  e: "`getItem` gives the JSON text and `JSON.parse` builds the array. `Array(text)` would be an array with one string.",
  p: 39 },
  { q: "What does an Ajax request make possible?",
  o: [
      "changing a part of the page with new data, without reloading the page",
      "running JavaScript on the server",
      "opening a page faster by skipping the server",
      "showing a page without HTML"
    ],
  e: "JavaScript asks the server in the background and puts the answer into the page.",
  p: 42 },
  { q: "In an `onreadystatechange` handler, why do we check both `readyState == 4` and `status == 200`?",
  o: [
      "4 means the answer is complete, 200 means it was successful.",
      "4 means it was successful, 200 means the answer is complete.",
      "4 is for text answers, 200 is for JSON answers.",
      "They mean the same thing, and one of them is for old browsers."
    ],
  e: "A 404 answer also reaches state 4. Only the status says whether you got the file.",
  p: 48 },
  { q: "Which fields does `new FormData(form)` contain?",
  o: [
      "the fields that have a `name`, with their current values",
      "all the fields, with the `id` as key",
      "only the fields that were changed",
      "only the text fields"
    ],
  e: "It follows the same rules as normal sending: no name, no entry; an unticked checkbox is missing too.",
  p: 57 },
  { q: "In what order are the letters printed? `console.log(\"A\"); setTimeout(() => console.log(\"B\"), 0); console.log(\"C\");`",
  o: [
      "A, C, B",
      "A, B, C",
      "B, A, C",
      "the order can be different each time"
    ],
  e: "The callback of a timer runs only after the current code has finished, even with a delay of 0.",
  p: 59 },
  { q: "In `new Promise(f)`, when does the function `f` run?",
  o: [
      "at once, before the next line of code",
      "when `.then` is called for the first time",
      "after all the other code has finished",
      "when `resolve` is called"
    ],
  e: "The executor is synchronous. What is asynchronous is the reaction: the functions given to `.then`.",
  p: 64 },
  { q: "A promise calls `resolve(\"a\")` and then `reject(\"b\")`. What happens?",
  o: [
      "It stays fulfilled with `\"a\"`; the second call is ignored.",
      "It becomes rejected with `\"b\"`.",
      "Both `.then` and `.catch` run.",
      "An error is thrown, because a promise can settle only once."
    ],
  e: "A promise settles once. Later calls do nothing and give no error.",
  p: 66 },
  { q: "What does the last function print? `Promise.resolve(1).then(v => { v + 1; }).then(v => console.log(v));`",
  o: [
      "`undefined`",
      "`2`",
      "`1`",
      "nothing"
    ],
  e: "With braces you need `return`. A function that returns nothing gives `undefined` to the next `.then`.",
  p: 68 },
  { q: "`fetch(\"data.json\")` receives a 404 answer from the server. What happens to the promise?",
  o: [
      "It is fulfilled, with a response whose `ok` is `false`.",
      "It is rejected, and `.catch` runs.",
      "It stays pending.",
      "It is fulfilled with `null`."
    ],
  e: "A 404 is an answer. `fetch` is rejected only when no answer arrives. Check `r.ok`.",
  p: 72 },
  { q: "What does `r.json()` return, where `r` is the response of a `fetch`?",
  o: [
      "a promise of the parsed data",
      "the parsed data itself",
      "the JSON text",
      "a new response"
    ],
  e: "The body may still be on its way, so reading it is asynchronous too. That is why you need a second `.then` or a second `await`.",
  p: 72 },
  { q: "Why is `JSON.stringify(data)` needed in `fetch(url, { method: \"POST\", body: ... })`?",
  o: [
      "The body must be text; an object would be sent as `[object Object]`.",
      "Without it the request would use GET.",
      "It adds the `Content-Type` header.",
      "It encrypts the data."
    ],
  e: "The object must become a JSON text first. The header has to be written separately.",
  p: 75 }
]);
window.WEB_QUIZ.c11 = (window.WEB_QUIZ.c11 || []).concat([
  { q: "What is the size of a `<canvas>` without `width` and `height`?",
  o: [
      "300 by 150",
      "150 by 300",
      "0 by 0",
      "as large as its parent"
    ],
  e: "300 wide, 150 high. It is not a block that fills the width of the page.",
  p: 3 },
  { q: "A canvas has `width=\"100\" height=\"100\"` and the CSS rule `width: 200px; height: 100px`. A circle drawn on it looks like:",
  o: [
      "an oval, stretched horizontally",
      "a circle twice as large",
      "a normal circle with empty space beside it",
      "a half circle, cut at the right edge"
    ],
  e: "CSS stretches the finished picture. For a larger drawing area change the attributes.",
  p: 3 },
  { q: "Which line gives you the object used for drawing?",
  o: [
      "`const ctx = canvas.getContext(\"2d\");`",
      "`const ctx = canvas.context(\"2d\");`",
      "`const ctx = canvas.getContext(\"2D\");`",
      "`const ctx = document.getContext(\"2d\");`"
    ],
  e: "The method belongs to the canvas element, and the text is `\"2d\"` with a small d. With `\"2D\"` you get `null`.",
  p: 4 },
  { q: "On a canvas of 300 by 150, where is the point (0, 150)?",
  o: [
      "in the bottom left corner",
      "in the top left corner",
      "in the top right corner",
      "in the bottom right corner"
    ],
  e: "x = 0 is the left edge, and y grows downwards, so 150 is the bottom.",
  p: 7 },
  { q: "Which rectangle does `ctx.fillRect(20, 30, 50, 40)` draw?",
  o: [
      "from (20, 30) to (70, 70)",
      "from (20, 30) to (50, 40)",
      "one with its center in (20, 30)",
      "from (30, 20) to (70, 70)"
    ],
  e: "The last two numbers are the width and the height: 20 + 50 = 70 and 30 + 40 = 70.",
  p: 9 },
  { q: "What color do the pixels have after `clearRect`?",
  o: [
      "none, they are transparent",
      "white",
      "black",
      "the current `fillStyle`"
    ],
  e: "You see whatever is behind the canvas. It looks white only because the page is usually white.",
  p: 9 },
  { q: "You call `beginPath`, `moveTo` and `lineTo`, but nothing appears. What is missing?",
  o: [
      "`ctx.stroke()`",
      "`ctx.closePath()`",
      "`ctx.draw()`",
      "`ctx.save()`"
    ],
  e: "The path is only a description. `stroke()` or `fill()` paints it. `draw()` does not exist.",
  p: 11 },
  { q: "You draw a red circle, then a blue one, and **both** end up blue. What did you forget?",
  o: [
      "`beginPath()` before the second circle",
      "`closePath()` after the first circle",
      "`restore()` after the first circle",
      "`clearRect()` before the second circle"
    ],
  e: "Without `beginPath()` the first circle is still part of the path, and the second `fill()` paints it again.",
  p: 11 },
  { q: "Which call draws a full circle with the center in (100, 80) and a **diameter** of 60?",
  o: [
      "`ctx.arc(100, 80, 30, 0, 2 * Math.PI)`",
      "`ctx.arc(100, 80, 60, 0, 2 * Math.PI)`",
      "`ctx.arc(70, 50, 30, 0, 2 * Math.PI)`",
      "`ctx.arc(100, 80, 30, 0, Math.PI)`"
    ],
  e: "`arc` takes the center and the radius (half of 60). `Math.PI` alone is half a circle.",
  p: 14 },
  { q: "`ctx.arc(50, 50, 40, 0, Math.PI)` followed by `fill()` shows:",
  o: [
      "the lower half of a disc",
      "the upper half of a disc",
      "the right half of a disc",
      "the left half of a disc"
    ],
  e: "It starts at the right (angle 0) and goes clockwise. y grows down, so it passes through the bottom.",
  p: 14 },
  { q: "What happens to a red square already drawn if you then write `ctx.fillStyle = \"blue\"`?",
  o: [
      "nothing, it stays red",
      "it becomes blue",
      "it becomes blue at the next `fill()`",
      "it disappears"
    ],
  e: "`fillStyle` holds only for what is drawn later. The canvas keeps pixels, not shapes.",
  p: 20 },
  { q: "`ctx.fillText(\"Hi\", 0, 0)` shows nothing. Why?",
  o: [
      "y is the baseline, so the text lies above the canvas.",
      "`fillText` needs a fourth argument for the width.",
      "Text can be drawn only after `beginPath()`.",
      "The default font size is 0."
    ],
  e: "The letters stand on the line y = 0. Use a larger y or `textBaseline = \"top\"`. The default font is `10px sans-serif`.",
  p: 29 },
  { q: "Why is `drawImage` called inside the `load` listener of the image?",
  o: [
      "The picture is downloaded in the background and may not be ready yet.",
      "The canvas does not exist before that moment.",
      "`drawImage` works only inside a listener.",
      "Otherwise the image would be drawn twice."
    ],
  e: "Setting `src` only starts the download. Drawing too early shows nothing and gives no error.",
  p: 31 },
  { q: "What does `ctx.restore()` bring back?",
  o: [
      "the last saved settings, such as colors and transforms",
      "the picture as it was at the last `save()`",
      "the last path that was closed",
      "the default settings of the canvas"
    ],
  e: "The pixels are not part of the saved state, so it is not an undo.",
  p: 32 },
  { q: "After `ctx.translate(50, 20)`, where does `ctx.fillRect(10, 10, 5, 5)` start?",
  o: [
      "at (60, 30)",
      "at (10, 10)",
      "at (50, 20)",
      "at (40, 10)"
    ],
  e: "The origin has moved to (50, 20), and the coordinates are counted from there.",
  p: 33 },
  { q: "A moving ball leaves a trail behind it. What is missing in each frame?",
  o: [
      "`clearRect` before drawing",
      "`beginPath` before drawing",
      "`save` after drawing",
      "`closePath` after drawing"
    ],
  e: "The canvas keeps the old pixels until you erase them.",
  p: 37 },
  { q: "How many times does `requestAnimationFrame(step)` call `step`?",
  o: [
      "once",
      "60 times per second until you stop it",
      "once per second",
      "as long as the tab is visible"
    ],
  e: "It asks for one call before the next repaint. For an animation, `step` must ask again at its end.",
  p: 38 }
]);
