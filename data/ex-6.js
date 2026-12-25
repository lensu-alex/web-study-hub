window.WEB_EX = (window.WEB_EX || []).concat([
  { id: "e28-1",
  title: "A first form",
  lvl: 1,
  lesson: "l28",
  task: [
      "Write a form that sends a name and an email.",
      "- The form has `action=\"/contact\"` and `method=\"post\"`.",
      "- A text field with the id `who`, sent under the key `client`, and an email field with the id `mail`, sent under the key `email`.",
      "- Each field has a label connected to it, and both fields must be filled in before sending.",
      "- A button sends the form."
    ],
  starter: { html: "<form>\n  Name: <input id=\"who\">\n  Email: <input id=\"mail\">\n</form>" },
  solution: { html: "<form action=\"/contact\" method=\"post\">\n  <p><label for=\"who\">Name:</label> <input type=\"text\" id=\"who\" name=\"client\" required></p>\n  <p><label for=\"mail\">Email:</label> <input type=\"email\" id=\"mail\" name=\"email\" required></p>\n  <button type=\"submit\">Send</button>\n</form>" },
  hints: [
      "The key under which a value is sent is the `name`, not the `id`.",
      "`for` in the label holds the `id` of the field.",
      "\"Must be filled in\" is one attribute without a value: `required`."
    ],
  explain: [
      "The `id` links the field with its label. The `name` is what the server sees. They may be different, as here.",
      "A button in a form has the type `submit` even if you do not write it."
    ],
  tests: [
      { name: "The form goes to /contact with post",
      code: "eq($(\"form\").getAttribute(\"action\"), \"/contact\", \"action\");\neq($(\"form\").method, \"post\", \"method\");" },
      { name: "Both fields have the right name and type",
      code: "eq($(\"#who\").name, \"client\", \"name of the first field\");\neq($(\"#mail\").name, \"email\", \"name of the second field\");\neq($(\"#mail\").type, \"email\", \"type of the second field\");" },
      { name: "Each field has a label",
      code: "assert($(\"#who\").labels.length > 0, \"The field #who has no label connected to it.\");\nassert($(\"#mail\").labels.length > 0, \"The field #mail has no label connected to it.\");" },
      { name: "Empty fields stop the form, full ones are sent",
      code: "const b = $(\"form button:not([type=button]):not([type=reset]), form input[type=submit]\");\nassert(b, \"There is no button that sends the form.\");\nclick(b);\neq(submitted.length, 0, \"The form was sent with empty fields; number of sendings\");\ntype(\"#who\", \"Ana\"); type(\"#mail\", \"ana@mail.com\"); click(b);\neq(submitted[0], \"client=Ana&email=ana%40mail.com\", \"Sent data\");" }
    ] },
  { id: "e28-2",
  title: "Repair the radio buttons",
  lvl: 1,
  lesson: "l28",
  task: [
      "In this form you can select all three sizes at once, and the server receives only the word `on`. The labels do not work either. Repair it:",
      "- only one size can be selected, and the key sent is `size`",
      "- the values sent are `s`, `m` and `l`",
      "- a click on the words \"small\", \"medium\", \"large\" selects the button",
      "- \"medium\" is selected from the start",
      "Keep the ids `size1`, `size2`, `size3`."
    ],
  starter: { html: "<form>\n  <fieldset>\n    <legend>Size</legend>\n    <input type=\"radio\" name=\"size1\" id=\"size1\"> <label for=\"s\">small</label>\n    <input type=\"radio\" name=\"size2\" id=\"size2\"> <label for=\"m\">medium</label>\n    <input type=\"radio\" name=\"size3\" id=\"size3\"> <label for=\"l\">large</label>\n  </fieldset>\n  <button>Send</button>\n</form>" },
  solution: { html: "<form>\n  <fieldset>\n    <legend>Size</legend>\n    <input type=\"radio\" name=\"size\" value=\"s\" id=\"size1\"> <label for=\"size1\">small</label>\n    <input type=\"radio\" name=\"size\" value=\"m\" id=\"size2\" checked> <label for=\"size2\">medium</label>\n    <input type=\"radio\" name=\"size\" value=\"l\" id=\"size3\"> <label for=\"size3\">large</label>\n  </fieldset>\n  <button>Send</button>\n</form>" },
  hints: [
      "What makes radio buttons a group? The same `name`.",
      "Without a `value`, the browser sends `on`."
    ],
  explain: [
      "The three buttons share the `name` and differ in `value` and `id`. The `id` is for the label, the `name` for the group, the `value` for the server."
    ],
  tests: [
      { name: "Only one can be selected",
      code: "click(\"#size1\"); click(\"#size3\");\neq($$(\"input[type=radio]\").filter(r => r.checked).map(r => r.id), [\"size3\"], \"Selected after clicking the first and the third\");" },
      { name: "Medium is selected at the start and sent as size=m",
      code: "eq($(\"#size2\").checked, true, \"medium selected\");\nsubmit(\"form\"); eq(submitted[0], \"size=m\", \"Sent data\");" },
      { name: "The other values are right",
      code: "click(\"#size1\"); submit(\"form\"); click(\"#size3\"); submit(\"form\");\neq(submitted, [\"size=s\", \"size=l\"], \"Sent data\");" },
      { name: "The labels select the buttons",
      code: "eq([1, 2, 3].map(i => $(\"#size\" + i).labels.length), [1, 1, 1], \"Labels connected to each button\");\n$(\"#size1\").labels[0].click(); eq($(\"#size1\").checked, true, \"small selected after a click on its label\");" }
    ] },
  { id: "e28-3",
  title: "Entering the Solar System: personal data",
  lvl: 2,
  lesson: "l28",
  src: "Lab 9",
  task: [
      "An extraterrestrial visitor asks to enter the Solar System. Write the first part of the form, with these fields (use the ids given; the `name` can be the same word):",
      "- `name`: text, from 3 to 30 characters",
      "- `code`: the intergalactic ID, exactly two capital letters followed by 6 digits (use `pattern`)",
      "- `born`: a date between 1 January 1800 and 9 December 2026",
      "- `credit`: a slider from 0 to 2000 in steps of 50",
      "- `photo`: a file, only images",
      "The first three must be filled in. Every field needs a label."
    ],
  starter: { html: "<form action=\"Earth\" method=\"post\">\n  <fieldset>\n    <legend>Personal data</legend>\n    <p><label for=\"name\">Name</label> <input id=\"name\" name=\"name\"></p>\n\n  </fieldset>\n  <button>Send</button>\n</form>" },
  solution: { html: "<form action=\"Earth\" method=\"post\">\n  <fieldset>\n    <legend>Personal data</legend>\n    <p><label for=\"name\">Name</label> <input id=\"name\" name=\"name\" minlength=\"3\" maxlength=\"30\" required></p>\n    <p><label for=\"code\">Intergalactic ID</label> <input id=\"code\" name=\"code\" pattern=\"[A-Z]{2}[0-9]{6}\" title=\"two capital letters and six digits\" required></p>\n    <p><label for=\"born\">Date of birth</label> <input type=\"date\" id=\"born\" name=\"born\" min=\"1800-01-01\" max=\"2026-12-09\" required></p>\n    <p><label for=\"credit\">Social credit</label> <input type=\"range\" id=\"credit\" name=\"credit\" min=\"0\" max=\"2000\" step=\"50\"></p>\n    <p><label for=\"photo\">Photo</label> <input type=\"file\" id=\"photo\" name=\"photo\" accept=\"image/*\"></p>\n  </fieldset>\n  <button>Send</button>\n</form>" },
  hints: [
      "`minlength` and `maxlength` count characters; `min` and `max` are for numbers and dates.",
      "A date in HTML is always written year-month-day: `2026-12-09`.",
      "\"Two capital letters\" is `[A-Z]{2}`."
    ],
  explain: [
      "Each kind of data has its own type of field, and the browser does the checking. Lab 9 leaves the pattern to you; any format is fine there.",
      "`accept` only filters the file window. A user can still choose another file, so the server must check."
    ],
  tests: [
      { name: "The name has from 3 to 30 characters",
      code: "eq([$(\"#name\").minLength, $(\"#name\").maxLength, $(\"#name\").required], [3, 30, true], \"minlength, maxlength, required\");" },
      { name: "The ID is checked by a pattern",
      code: "assert($(\"#code\"), \"There is no field with the id code.\");\nconst good = v => { $(\"#code\").value = v; return $(\"#code\").checkValidity(); };\neq(good(\"AB123456\"), true, \"AB123456 is accepted\");\n[\"\", \"ab123456\", \"AB12345\", \"AB1234567\", \"123456AB\"].forEach(v => eq(good(v), false, `\"${v}\" is accepted`));" },
      { name: "The date has limits",
      code: "const d = $(\"#born\"); assert(d && d.type === \"date\", \"There is no date field with the id born.\");\neq([d.min, d.max, d.required], [\"1800-01-01\", \"2026-12-09\", true], \"min, max, required\");" },
      { name: "The slider and the file field",
      code: "const r = $(\"#credit\"), f = $(\"#photo\");\nassert(r && r.type === \"range\", \"There is no slider with the id credit.\");\neq([r.min || \"0\", r.max, r.step], [\"0\", \"2000\", \"50\"], \"min, max, step of the slider\");\nassert(f && f.type === \"file\", \"There is no file field with the id photo.\");\neq(f.accept.replace(/\\s/g, \"\"), \"image/*\", \"accept\");" },
      { name: "Every field has a label",
      code: "[\"name\", \"code\", \"born\", \"credit\", \"photo\"].forEach(i => { assert($(\"#\" + i), \"There is no field with the id \" + i + \".\"); assert($(\"#\" + i).labels.length, \"The field \" + i + \" has no label.\"); });" }
    ] },
  { id: "e28-4",
  title: "A long list of races",
  lvl: 2,
  lesson: "l28",
  src: "Lab 9",
  task: [
      "Lab 9 has about 20 races to choose from. Write a menu with the id and the name `race`:",
      "- three groups, titled `Star Wars`, `Stargate` and `Doctor Who`",
      "- in the first `Hutt`, `Jawa` and `Wookie`; in the second `Goa'uld`; in the third `Vogon` and `Yeti`",
      "- the values are the names in lower case, without the apostrophe: `hutt`, `jawa`, `wookie`, `goauld`, `vogon`, `yeti`",
      "- `Yeti` is selected at the start"
    ],
  starter: { html: "<form>\n  <label for=\"race\">Race</label>\n\n  <button>Send</button>\n</form>" },
  solution: { html: "<form>\n  <label for=\"race\">Race</label>\n  <select id=\"race\" name=\"race\">\n    <optgroup label=\"Star Wars\">\n      <option value=\"hutt\">Hutt</option>\n      <option value=\"jawa\">Jawa</option>\n      <option value=\"wookie\">Wookie</option>\n    </optgroup>\n    <optgroup label=\"Stargate\">\n      <option value=\"goauld\">Goa'uld</option>\n    </optgroup>\n    <optgroup label=\"Doctor Who\">\n      <option value=\"vogon\">Vogon</option>\n      <option value=\"yeti\" selected>Yeti</option>\n    </optgroup>\n  </select>\n  <button>Send</button>\n</form>" },
  hints: [
      "The title of a group is the attribute `label` of `<optgroup>`.",
      "The start choice is marked with `selected` on the option, not on the select."
    ],
  explain: [
      "For many options a menu takes one line, and groups make it easier to search. Radio buttons would fill the page.",
      "(Fans will object: the Vogons are from \"The Hitchhiker's Guide to the Galaxy\". The form does not check that.)"
    ],
  tests: [
      { name: "There are three groups with the right titles",
      code: "eq($$(\"#race optgroup\").map(g => g.label), [\"Star Wars\", \"Stargate\", \"Doctor Who\"], \"Groups\");" },
      { name: "The options are in the right groups",
      code: "eq($$(\"#race optgroup\").map(g => [...g.querySelectorAll(\"option\")].map(o => o.value).join(\" \")), [\"hutt jawa wookie\", \"goauld\", \"vogon yeti\"], \"Values in each group\");\neq($$(\"#race option\").map(o => o.text), [\"Hutt\", \"Jawa\", \"Wookie\", \"Goa'uld\", \"Vogon\", \"Yeti\"], \"Texts\");" },
      { name: "Yeti is chosen at the start and race is sent",
      code: "submit(\"form\"); eq(submitted[0], \"race=yeti\", \"Sent data\");" }
    ] },
  { id: "e28-5",
  title: "Just visiting",
  lvl: 2,
  lesson: "l28",
  src: "Lab 9",
  task: [
      "The last part of the visitor's form. Add to it:",
      "- two radio buttons with the name `stay` and the values `temporary` and `permanent`; `temporary` is selected at the start",
      "- a menu with the id and name `purpose` and the options `tourism`, `trade`, `invasion`; `invasion` is selected at the start",
      "- a text area with the id and name `details`, 5 rows, that starts with the text `none` and **cannot be resized**",
      "Every control has a label."
    ],
  starter: { html: "<form action=\"Earth\" method=\"post\">\n  <fieldset>\n    <legend>Your visit</legend>\n\n  </fieldset>\n  <button>Send</button>\n</form>",
    css: "/* the text area */" },
  solution: { html: "<form action=\"Earth\" method=\"post\">\n  <fieldset>\n    <legend>Your visit</legend>\n    <p>\n      <label><input type=\"radio\" name=\"stay\" value=\"temporary\" checked> temporary</label>\n      <label><input type=\"radio\" name=\"stay\" value=\"permanent\"> permanent</label>\n    </p>\n    <p>\n      <label for=\"purpose\">Purpose</label>\n      <select id=\"purpose\" name=\"purpose\">\n        <option value=\"tourism\">tourism</option>\n        <option value=\"trade\">trade</option>\n        <option value=\"invasion\" selected>invasion</option>\n      </select>\n    </p>\n    <p>\n      <label for=\"details\">Details</label>\n      <textarea id=\"details\" name=\"details\" rows=\"5\">none</textarea>\n    </p>\n  </fieldset>\n  <button>Send</button>\n</form>",
    css: "textarea { resize: none; }" },
  hints: [
      "`checked` for radio buttons, `selected` for options.",
      "The start text of a text area is between its tags.",
      "Resizing is a matter of style: look for the CSS property `resize`."
    ],
  explain: [
      "The slide writes `resize=\"none\"` as an HTML attribute. Browsers ignore it; the CSS property does the work."
    ],
  tests: [
      { name: "The right data is sent without touching anything",
      code: "submit(\"form\"); eq(submitted[0], \"stay=temporary&purpose=invasion&details=none\", \"Sent data\");" },
      { name: "Only one kind of stay can be chosen",
      code: "const r = $$(\"input[type=radio][name=stay]\"); eq(r.map(x => x.value), [\"temporary\", \"permanent\"], \"Values\");\nr[1].click(); eq(r.map(x => x.checked), [false, true], \"Selected after a click on permanent\");" },
      { name: "The text area has 5 rows and a fixed size",
      code: "eq($(\"#details\").rows, 5, \"rows\"); eq(css(\"#details\", \"resize\"), \"none\", \"resize\");" },
      { name: "Every control has a label",
      code: "$$(\"input, select, textarea\").forEach(x => assert(x.labels.length, \"A control has no label: \" + (x.id || x.value)));" }
    ] },
  { id: "e28-6",
  title: "Send exactly this",
  lvl: 3,
  lesson: "l28",
  task: [
      "Write a search form so that sending it without changes gives exactly the address `/search?q=black+cat&lang=en&safe=on`.",
      "- `q` is a search field, `lang` is hidden, `safe` is a checkbox.",
      "- The form has the id `find`.",
      "- Inside the form there is a button with the id `help` that does **not** send it.",
      "- The button that sends the form has the id `go` and stands **outside** the form, after it."
    ],
  starter: { html: "<form id=\"find\">\n  <button id=\"help\">Help</button>\n</form>\n<button id=\"go\">Search</button>" },
  solution: { html: "<form id=\"find\" action=\"/search\" method=\"get\">\n  <label>Search <input type=\"search\" name=\"q\" value=\"black cat\"></label>\n  <input type=\"hidden\" name=\"lang\" value=\"en\">\n  <label><input type=\"checkbox\" name=\"safe\" checked> safe</label>\n  <button type=\"button\" id=\"help\">Help</button>\n</form>\n<button type=\"submit\" id=\"go\" form=\"find\">Search</button>" },
  hints: [
      "The data in the address means the method `get`.",
      "What does a ticked checkbox send when it has no `value`?",
      "A control outside the form can belong to it through the attribute `form`."
    ],
  explain: [
      "The pairs follow the order of the fields in the page. A space is sent as `+`, and a checkbox without `value` sends `on`.",
      "The `form` attribute contains the id of the form. `type=\"button\"` turns off the sending for the help button."
    ],
  tests: [
      { name: "The form uses get and the address /search",
      code: "eq([$(\"#find\").getAttribute(\"action\"), $(\"#find\").method], [\"/search\", \"get\"], \"action and method\");" },
      { name: "The fields have the right types",
      code: "eq([\"q\", \"lang\", \"safe\"].map(n => $(`#find [name=${n}]`) && $(`#find [name=${n}]`).type), [\"search\", \"hidden\", \"checkbox\"], \"Types\");" },
      { name: "The button outside sends the right data",
      code: "assert(!$(\"#find\").contains($(\"#go\")), \"The button #go must be outside the form.\");\nclick(\"#go\"); eq(submitted, [\"q=black+cat&lang=en&safe=on\"], \"Sent data\");" },
      { name: "The help button sends nothing",
      code: "assert($(\"#find\").contains($(\"#help\")), \"The button #help must be inside the form.\");\nclick(\"#help\"); eq(submitted.length, 0, \"Number of sendings after a click on Help\");" }
    ] },
  { id: "e29-1",
  title: "Sum of 1 to n",
  lvl: 1,
  lesson: "l29",
  task: [
      "When the form is sent, calculate 1 + 2 + ... + n, where n is the number in the field, and write only the result in `#out`. The page must not reload."
    ],
  starter: { html: "<form id=\"read\">\n  <label for=\"nb\">Number</label> <input type=\"number\" id=\"nb\" value=\"4\">\n  <button>Calculate</button>\n</form>\n<p id=\"out\"></p>",
    js: "const form = document.getElementById(\"read\");" },
  solution: { html: "<form id=\"read\">\n  <label for=\"nb\">Number</label> <input type=\"number\" id=\"nb\" value=\"4\">\n  <button>Calculate</button>\n</form>\n<p id=\"out\"></p>",
    js: "const form = document.getElementById(\"read\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const n = Number(document.getElementById(\"nb\").value);\n  let sum = 0;\n  for (let i = 1; i <= n; i++) sum += i;\n  document.getElementById(\"out\").textContent = sum;\n});" },
  lock: [
      "html"
    ],
  hints: [
      "Listen to `submit` on the form, not to the click on the button.",
      "The first line of the listener stops the browser from leaving the page."
    ],
  explain: [
      "This is the example from slide 39, without its weak point: there the page reloads after the alert, because `preventDefault()` is missing.",
      "The formula `n * (n + 1) / 2` gives the same result without a loop."
    ],
  tests: [
      { name: "For 4 the result is 10",
      code: "submit(\"#read\"); eq(text(\"#out\"), \"10\", \"#out\");" },
      { name: "It reads the number at the moment of sending",
      code: "type(\"#nb\", \"100\"); submit(\"#read\"); eq(text(\"#out\"), \"5050\", \"#out for 100\");\ntype(\"#nb\", \"1\"); submit(\"#read\"); eq(text(\"#out\"), \"1\", \"#out for 1\");" },
      { name: "The page does not reload",
      code: "submit(\"#read\"); eq(submitted.length, 0, \"Number of times the browser really sent the form\");" }
    ] },
  { id: "e29-2",
  title: "The value of the slider",
  lvl: 1,
  lesson: "l29",
  src: "Lab 9",
  task: [
      "The slider shows no number. Write its value in `#value`, followed by a space and the word `credits`, for example `500 credits`:",
      "- when the page loads",
      "- all the time while the slider is moved"
    ],
  starter: { html: "<label for=\"credit\">Social credit</label>\n<input type=\"range\" id=\"credit\" min=\"0\" max=\"2000\" step=\"50\" value=\"500\">\n<output id=\"value\"></output>",
    js: "const credit = document.getElementById(\"credit\");" },
  solution: { html: "<label for=\"credit\">Social credit</label>\n<input type=\"range\" id=\"credit\" min=\"0\" max=\"2000\" step=\"50\" value=\"500\">\n<output id=\"value\"></output>",
    js: "const credit = document.getElementById(\"credit\");\nconst output = document.getElementById(\"value\");\n\nfunction update() {\n  output.textContent = credit.value + \" credits\";\n}\n\ncredit.addEventListener(\"input\", update);\nupdate();" },
  lock: [
      "html"
    ],
  hints: [
      "Which event fires while you are still moving the slider: `input` or `change`?",
      "Put the work in a function. Then you can call it once at the start and also give it to the listener."
    ],
  explain: [
      "`change` would fire only when the slider is released. `addEventListener(\"input\", update)` gets the function without parentheses; the last line calls it with parentheses."
    ],
  tests: [
      { name: "It shows the value at the start",
      code: "eq(text(\"#value\"), \"500 credits\", \"#value\");" },
      { name: "It follows the slider",
      code: "$(\"#credit\").value = \"1250\"; fire(\"#credit\", \"input\"); eq(text(\"#value\"), \"1250 credits\", \"#value while moving\");\n$(\"#credit\").value = \"0\"; fire(\"#credit\", \"input\"); eq(text(\"#value\"), \"0 credits\", \"#value at the left end\");" }
    ] },
  { id: "e29-3",
  title: "A small quiz",
  lvl: 2,
  lesson: "l29",
  task: [
      "When the form is sent, count the right answers and write in `#out`, for example, `Score: 1 of 2`. The right answers have the value `1`.",
      "If at least one question has no answer, write `Answer all the questions` instead. The page must not reload."
    ],
  starter: { html: "<form id=\"quiz\">\n  <fieldset>\n    <legend>3 + 5 = ?</legend>\n    <label><input type=\"radio\" name=\"q1\" value=\"0\"> 10</label>\n    <label><input type=\"radio\" name=\"q1\" value=\"1\"> 8</label>\n    <label><input type=\"radio\" name=\"q1\" value=\"0\"> 55</label>\n  </fieldset>\n  <fieldset>\n    <legend>3 * 5 = ?</legend>\n    <label><input type=\"radio\" name=\"q2\" value=\"1\"> 15</label>\n    <label><input type=\"radio\" name=\"q2\" value=\"0\"> 35</label>\n  </fieldset>\n  <button>Answer</button>\n</form>\n<p id=\"out\"></p>",
    js: "document.getElementById(\"quiz\").addEventListener(\"submit\", event => {\n\n});" },
  solution: { html: "<form id=\"quiz\">\n  <fieldset>\n    <legend>3 + 5 = ?</legend>\n    <label><input type=\"radio\" name=\"q1\" value=\"0\"> 10</label>\n    <label><input type=\"radio\" name=\"q1\" value=\"1\"> 8</label>\n    <label><input type=\"radio\" name=\"q1\" value=\"0\"> 55</label>\n  </fieldset>\n  <fieldset>\n    <legend>3 * 5 = ?</legend>\n    <label><input type=\"radio\" name=\"q2\" value=\"1\"> 15</label>\n    <label><input type=\"radio\" name=\"q2\" value=\"0\"> 35</label>\n  </fieldset>\n  <button>Answer</button>\n</form>\n<p id=\"out\"></p>",
    js: "document.getElementById(\"quiz\").addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const chosen = document.querySelectorAll(\"#quiz input:checked\");\n  const out = document.getElementById(\"out\");\n  if (chosen.length < 2) {\n    out.textContent = \"Answer all the questions\";\n    return;\n  }\n  let score = 0;\n  for (const radio of chosen) score += Number(radio.value);\n  out.textContent = \"Score: \" + score + \" of 2\";\n});" },
  lock: [
      "html"
    ],
  hints: [
      "The CSS selector `input:checked` finds the selected radio buttons.",
      "How many are selected if every question has an answer?",
      "Values are strings: convert before adding."
    ],
  explain: [
      "In a group at most one button is selected, so two selected buttons mean two answers.",
      "The slide's solution goes through `form.elements` by position. The selector `:checked` is shorter and does not break when a field is added."
    ],
  tests: [
      { name: "Both answers right",
      code: "click($$(\"input\")[1]); click($$(\"input\")[3]); submit(\"#quiz\"); eq(text(\"#out\"), \"Score: 2 of 2\", \"#out\");" },
      { name: "One right, then none",
      code: "click($$(\"input\")[0]); click($$(\"input\")[3]); submit(\"#quiz\"); eq(text(\"#out\"), \"Score: 1 of 2\", \"#out\");\nclick($$(\"input\")[4]); submit(\"#quiz\"); eq(text(\"#out\"), \"Score: 0 of 2\", \"#out\");" },
      { name: "A missing answer",
      code: "submit(\"#quiz\"); eq(text(\"#out\"), \"Answer all the questions\", \"#out with no answers\");\nclick($$(\"input\")[1]); submit(\"#quiz\"); eq(text(\"#out\"), \"Answer all the questions\", \"#out with one answer\");" },
      { name: "The page does not reload",
      code: "click($$(\"input\")[1]); click($$(\"input\")[3]); submit(\"#quiz\"); eq(submitted.length, 0, \"Number of times the browser really sent the form\");" }
    ] },
  { id: "e29-4",
  title: "The price of a pizza",
  lvl: 2,
  lesson: "l29",
  task: [
      "Show the total price in `#total`, only the number. It must be right when the page loads and after every change.",
      "- The base price is the value of the selected size.",
      "- Each ticked extra adds the number in its value.",
      "- The sum is multiplied by the number of pizzas."
    ],
  starter: { html: "<form id=\"order\">\n  <select id=\"size\">\n    <option value=\"20\">small</option>\n    <option value=\"30\" selected>medium</option>\n    <option value=\"40\">large</option>\n  </select>\n  <label><input type=\"checkbox\" class=\"extra\" value=\"5\"> cheese</label>\n  <label><input type=\"checkbox\" class=\"extra\" value=\"3\" checked> olives</label>\n  <label>How many? <input type=\"number\" id=\"count\" value=\"1\" min=\"1\"></label>\n</form>\n<p>Total: <b id=\"total\"></b> lei</p>",
    js: "const form = document.getElementById(\"order\");" },
  solution: { html: "<form id=\"order\">\n  <select id=\"size\">\n    <option value=\"20\">small</option>\n    <option value=\"30\" selected>medium</option>\n    <option value=\"40\">large</option>\n  </select>\n  <label><input type=\"checkbox\" class=\"extra\" value=\"5\"> cheese</label>\n  <label><input type=\"checkbox\" class=\"extra\" value=\"3\" checked> olives</label>\n  <label>How many? <input type=\"number\" id=\"count\" value=\"1\" min=\"1\"></label>\n</form>\n<p>Total: <b id=\"total\"></b> lei</p>",
    js: "const form = document.getElementById(\"order\");\n\nfunction update() {\n  let price = Number(document.getElementById(\"size\").value);\n  for (const box of document.querySelectorAll(\".extra\")) {\n    if (box.checked) price += Number(box.value);\n  }\n  price *= Number(document.getElementById(\"count\").value);\n  document.getElementById(\"total\").textContent = price;\n}\n\nform.addEventListener(\"input\", update);\nupdate();" },
  lock: [
      "html"
    ],
  hints: [
      "One function that calculates everything from the beginning is simpler than adding and subtracting at each click.",
      "Events from the fields bubble up to the form, so one listener is enough.",
      "If you see something like 305, you have joined strings."
    ],
  explain: [
      "`input` and `change` bubble, so a single listener on the form hears all the controls.",
      "Calculating again from the current state each time cannot get out of step with what the user sees."
    ],
  tests: [
      { name: "The price at the start is 33",
      code: "eq(text(\"#total\"), \"33\", \"#total\");" },
      { name: "Extras are added and removed",
      code: "check(\".extra\", true); fire(\".extra\", \"input\"); fire(\".extra\", \"change\"); eq(text(\"#total\"), \"38\", \"#total with cheese and olives\");\n$$(\".extra\").forEach(x => check(x, false)); eq(text(\"#total\"), \"30\", \"#total without extras\");" },
      { name: "Size and number of pizzas",
      code: "type(\"#size\", \"40\"); eq(text(\"#total\"), \"43\", \"#total for large\"); type(\"#count\", \"3\"); eq(text(\"#total\"), \"129\", \"#total for 3 large ones\");" }
    ] },
  { id: "e29-5",
  title: "Check the form, then replace it",
  lvl: 3,
  lesson: "l29",
  src: "Lab 9",
  task: [
      "Before the visitor may enter, JavaScript checks the form when it is sent. Write the message in `#msg`:",
      "- if the name has fewer than 3 characters (spaces at the ends do not count): `Name too short`",
      "- else, if the ID is not made of exactly two capital letters and 4 digits: `Wrong ID`",
      "- else, if the planet is `Earth`, written in any mix of capital and small letters: `You are already here`",
      "If everything is right, remove the form from the page and write `Welcome, NAME!` in `#msg`, with the name without spaces at the ends. The page never reloads."
    ],
  starter: { html: "<form id=\"entry\">\n  <p><label>Name <input id=\"name\"></label></p>\n  <p><label>ID <input id=\"code\"></label></p>\n  <p><label>Planet <input id=\"planet\"></label></p>\n  <button>Enter</button>\n</form>\n<p id=\"msg\" role=\"alert\"></p>",
    js: "const form = document.getElementById(\"entry\");\nconst msg = document.getElementById(\"msg\");\n\nform.addEventListener(\"submit\", event => {\n\n});" },
  solution: { html: "<form id=\"entry\">\n  <p><label>Name <input id=\"name\"></label></p>\n  <p><label>ID <input id=\"code\"></label></p>\n  <p><label>Planet <input id=\"planet\"></label></p>\n  <button>Enter</button>\n</form>\n<p id=\"msg\" role=\"alert\"></p>",
    js: "const form = document.getElementById(\"entry\");\nconst msg = document.getElementById(\"msg\");\n\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const name = document.getElementById(\"name\").value.trim();\n  const code = document.getElementById(\"code\").value;\n  const planet = document.getElementById(\"planet\").value.trim();\n  if (name.length < 3) {\n    msg.textContent = \"Name too short\";\n  } else if (!/^[A-Z]{2}[0-9]{4}$/.test(code)) {\n    msg.textContent = \"Wrong ID\";\n  } else if (planet.toLowerCase() === \"earth\") {\n    msg.textContent = \"You are already here\";\n  } else {\n    form.remove();\n    msg.textContent = \"Welcome, \" + name + \"!\";\n  }\n});" },
  lock: [
      "html"
    ],
  hints: [
      "`trim()` removes the spaces at the ends of a string.",
      "`/^[A-Z]{2}[0-9]{4}$/.test(code)` tells whether the text has this shape. What happens without `^` and `$`?",
      "Compare after `toLowerCase()`."
    ],
  explain: [
      "The checks go from the first field to the last, and the first problem decides the message.",
      "Without `^` and `$` the text `xxAB1234567` would pass, because it **contains** a right ID.",
      "`form.remove()` takes the whole form out of the page."
    ],
  tests: [
      { name: "A short name",
      code: "type(\"#name\", \" Al  \"); type(\"#code\", \"AB1234\"); type(\"#planet\", \"Mars\"); submit(\"#entry\");\neq(text(\"#msg\"), \"Name too short\", \"#msg\"); assert($(\"#entry\"), \"The form must stay on the page.\");" },
      { name: "A wrong ID",
      code: "type(\"#name\", \"Alf\"); type(\"#planet\", \"Melmac\");\nfor (const c of [\"\", \"ab1234\", \"AB123\", \"AB12345\", \"xAB1234\"]) { type(\"#code\", c); submit(\"#entry\"); eq(text(\"#msg\"), \"Wrong ID\", `#msg for the ID \"${c}\"`); }" },
      { name: "Visitors from Earth",
      code: "type(\"#name\", \"Alf\"); type(\"#code\", \"AB1234\"); type(\"#planet\", \"eArTh\"); submit(\"#entry\"); eq(text(\"#msg\"), \"You are already here\", \"#msg\");" },
      { name: "Everything is right",
      code: "type(\"#name\", \" Alf \"); type(\"#code\", \"AB1234\"); type(\"#planet\", \"Melmac\"); submit(\"#entry\");\neq(text(\"#msg\"), \"Welcome, Alf!\", \"#msg\"); assert(!$(\"#entry\") || css(\"#entry\", \"display\") === \"none\", \"The form is still on the page.\");" },
      { name: "The page does not reload",
      code: "submit(\"#entry\"); type(\"#name\", \"Alf\"); type(\"#code\", \"AB1234\"); type(\"#planet\", \"Melmac\"); submit(\"#entry\");\neq(submitted.length, 0, \"Number of times the browser really sent the form\");" }
    ] },
  { id: "e29-6",
  title: "Search while you type",
  lvl: 2,
  lesson: "l29",
  src: "Lab 10",
  task: [
      "While the user types in the search field, show only the albums whose text contains what is written. Capital and small letters do not matter. An empty field shows all of them."
    ],
  starter: { html: "<label for=\"search\">Search</label> <input type=\"search\" id=\"search\">\n<ul id=\"albums\">\n  <li>Heroes, David Bowie, 1977</li>\n  <li>Head Hunters, Herbie Hancock, 1973</li>\n  <li>Hounds of Love, Kate Bush, 1985</li>\n  <li>Maggot Brain, Funkadelic, 1971</li>\n  <li>Remain in Light, Talking Heads, 1980</li>\n</ul>",
    js: "const search = document.getElementById(\"search\");" },
  solution: { html: "<label for=\"search\">Search</label> <input type=\"search\" id=\"search\">\n<ul id=\"albums\">\n  <li>Heroes, David Bowie, 1977</li>\n  <li>Head Hunters, Herbie Hancock, 1973</li>\n  <li>Hounds of Love, Kate Bush, 1985</li>\n  <li>Maggot Brain, Funkadelic, 1971</li>\n  <li>Remain in Light, Talking Heads, 1980</li>\n</ul>",
    js: "const search = document.getElementById(\"search\");\n\nsearch.addEventListener(\"input\", () => {\n  const word = search.value.toLowerCase();\n  for (const li of document.querySelectorAll(\"#albums li\")) {\n    const found = li.textContent.toLowerCase().includes(word);\n    li.style.display = found ? \"\" : \"none\";\n  }\n});" },
  lock: [
      "html"
    ],
  hints: [
      "Which event fires at each letter?",
      "Turn both texts into small letters, then use `includes`.",
      "Hide with `li.style.display = \"none\"` and show with an empty string."
    ],
  explain: [
      "Every text contains the empty string, so an empty field shows everything without a special case.",
      "`style.display = \"\"` removes the inline style, and the element is again as the CSS wants it."
    ],
  tests: [
      { name: "Part of a word, small letters",
      code: "type(\"#search\", \"he\"); eq($$(\"#albums li\").filter(x => x.offsetHeight > 0).length, 3, \"Albums shown for 'he'\");" },
      { name: "Capital letters do not matter",
      code: "type(\"#search\", \"BOWIE\"); eq($$(\"#albums li\").filter(x => x.offsetHeight > 0).map(x => x.textContent.slice(0, 6)), [\"Heroes\"], \"Shown for 'BOWIE'\");" },
      { name: "The year, and nothing found",
      code: "type(\"#search\", \"198\"); eq($$(\"#albums li\").filter(x => x.offsetHeight > 0).length, 2, \"Shown for '198'\");\ntype(\"#search\", \"xyz\"); eq($$(\"#albums li\").filter(x => x.offsetHeight > 0).length, 0, \"Shown for 'xyz'\");" },
      { name: "Everything comes back",
      code: "type(\"#search\", \"love\"); type(\"#search\", \"\"); eq($$(\"#albums li\").filter(x => x.offsetHeight > 0).length, 5, \"Shown for an empty field\");\neq(text(\"#albums li\"), \"Heroes, David Bowie, 1977\", \"The text of the first album\");" }
    ] },
  { id: "e30-1",
  title: "Count the visits",
  lvl: 1,
  lesson: "l30",
  task: [
      "Each time the page loads, the number of visits grows by 1. Keep it in `localStorage` under the key `visits` and write it in `#n`. The first visit shows 1."
    ],
  starter: { html: "<p>Visit number <b id=\"n\"></b></p>",
    js: "" },
  solution: { html: "<p>Visit number <b id=\"n\"></b></p>",
    js: "const visits = Number(localStorage.getItem(\"visits\")) + 1;\nlocalStorage.setItem(\"visits\", visits);\ndocument.getElementById(\"n\").textContent = visits;" },
  lock: [
      "html"
    ],
  hints: [
      "What does `getItem` return on the first visit, and what does `Number` make of it?",
      "Four steps: read, convert, add, save. Then show."
    ],
  explain: [
      "`Number(null)` is 0, so the first visit needs no special case.",
      "Without `Number` the count would go 1, 11, 111."
    ],
  tests: [
      { name: "The first visit shows 1",
      code: "eq(text(\"#n\"), \"1\", \"#n\"); eq(localStorage.getItem(\"visits\"), \"1\", \"The saved value\");" },
      { name: "After 7 visits it shows 8",
      code: "eq(text(\"#n\"), \"8\", \"#n\"); eq(localStorage.getItem(\"visits\"), \"8\", \"The saved value\");",
      local: { visits: "7" } },
      { name: "After 9 visits it shows 10",
      code: "eq(text(\"#n\"), \"10\", \"#n\");",
      local: { visits: "9" } }
    ] },
  { id: "e30-2",
  title: "The big red button",
  lvl: 1,
  lesson: "l30",
  task: [
      "Count the clicks on `#brb`, over all visits. The number is in `#clicks` and in `localStorage` under the key `nrc`.",
      "- When the page loads, show the saved number, or 0 if there is none.",
      "- At each click add 1, save and show.",
      "- The button `#zero` sets the number back to 0, on the page and in the storage. You may delete the key or save 0."
    ],
  starter: { html: "<button id=\"brb\">CLICK</button>\n<p>Clicks: <b id=\"clicks\"></b></p>\n<button id=\"zero\">Start again</button>",
    css: "#brb { width: 120px; height: 120px; border-radius: 50%; border: 0; background: red; color: white; }",
    js: "" },
  solution: { html: "<button id=\"brb\">CLICK</button>\n<p>Clicks: <b id=\"clicks\"></b></p>\n<button id=\"zero\">Start again</button>",
    css: "#brb { width: 120px; height: 120px; border-radius: 50%; border: 0; background: red; color: white; }",
    js: "const clicks = document.getElementById(\"clicks\");\nlet n = Number(localStorage.getItem(\"nrc\"));\nclicks.textContent = n;\n\ndocument.getElementById(\"brb\").addEventListener(\"click\", () => {\n  n++;\n  localStorage.setItem(\"nrc\", n);\n  clicks.textContent = n;\n});\n\ndocument.getElementById(\"zero\").addEventListener(\"click\", () => {\n  n = 0;\n  localStorage.setItem(\"nrc\", n);\n  clicks.textContent = n;\n});" },
  lock: [
      "html",
      "css"
    ],
  tab: "js",
  hints: [
      "Read the number once, when the page loads, and keep it in a variable.",
      "Do not forget the variable itself when you start again from 0."
    ],
  explain: [
      "The demo from slide 5 shows an empty box before the first click. `Number(...)` turns the missing value into 0.",
      "If you only call `removeItem` and forget `n = 0`, the next click shows the old number plus one."
    ],
  tests: [
      { name: "It starts from 0 and counts",
      code: "eq(text(\"#clicks\"), \"0\", \"#clicks at the start\"); click(\"#brb\"); click(\"#brb\"); eq(text(\"#clicks\"), \"2\", \"#clicks after 2 clicks\"); eq(localStorage.getItem(\"nrc\"), \"2\", \"The saved value\");" },
      { name: "It goes on from the saved number",
      code: "eq(text(\"#clicks\"), \"41\", \"#clicks when the page loads\"); click(\"#brb\"); eq(text(\"#clicks\"), \"42\", \"#clicks after a click\"); eq(localStorage.getItem(\"nrc\"), \"42\", \"The saved value\");",
      local: { nrc: "41" } },
      { name: "Start again",
      code: "click(\"#zero\"); eq(text(\"#clicks\"), \"0\", \"#clicks\"); eq(Number(localStorage.getItem(\"nrc\")), 0, \"The saved value\"); click(\"#brb\"); eq(text(\"#clicks\"), \"1\", \"#clicks after one more click\");",
      local: { nrc: "5" } }
    ] },
  { id: "e30-3",
  title: "The page remembers your color",
  lvl: 2,
  lesson: "l30",
  src: "Lab 9",
  task: [
      "The visitor chooses a color, and the background of the page (`body`) takes this color. The choice is remembered for the next visit in `localStorage`, key `color`.",
      "- When the color changes (event `input`), change the background and save.",
      "- When the page loads and a color is saved, set the background **and** the color field to it.",
      "- On the first visit, change nothing."
    ],
  starter: { html: "<label for=\"color\">Your color</label> <input type=\"color\" id=\"color\" value=\"#ffffff\">",
    js: "const field = document.getElementById(\"color\");" },
  solution: { html: "<label for=\"color\">Your color</label> <input type=\"color\" id=\"color\" value=\"#ffffff\">",
    js: "const field = document.getElementById(\"color\");\n\nconst saved = localStorage.getItem(\"color\");\nif (saved !== null) {\n  field.value = saved;\n  document.body.style.backgroundColor = saved;\n}\n\nfield.addEventListener(\"input\", () => {\n  document.body.style.backgroundColor = field.value;\n  localStorage.setItem(\"color\", field.value);\n});" },
  lock: [
      "html"
    ],
  hints: [
      "`getItem` gives `null` if nothing is saved. Check this before you use the value.",
      "In JavaScript the CSS property `background-color` is written `backgroundColor`."
    ],
  explain: [
      "The value of a color field is a text such as `#ff0000`, so it can be saved and used in CSS as it is, without JSON.",
      "If you forget the field on load, the page is red while the field still shows white."
    ],
  tests: [
      { name: "Choosing a color changes the page and is saved",
      code: "type(\"#color\", \"#ffa500\"); eq(css(\"body\", \"background-color\"), rgb(\"#ffa500\"), \"Background\"); eq(localStorage.getItem(\"color\"), \"#ffa500\", \"The saved value\");" },
      { name: "The color comes back at the next visit",
      code: "eq(css(\"body\", \"background-color\"), rgb(\"#008080\"), \"Background when the page loads\"); eq($(\"#color\").value, \"#008080\", \"The color field\");",
      local: { color: "#008080" } },
      { name: "The first visit changes nothing",
      code: "eq(localStorage.getItem(\"color\"), null, \"The saved value on the first visit\"); eq($(\"#color\").value, \"#ffffff\", \"The color field\"); eq(errors.length, 0, \"Number of errors\");" }
    ] },
  { id: "e30-4",
  title: "A shopping list that stays",
  lvl: 2,
  lesson: "l30",
  task: [
      "The user adds things to a list, and the list is still there after a reload. Save it in `localStorage` under the key `list`, as a JSON array of strings.",
      "- When the page loads, show every saved thing as an `<li>` in `#list`.",
      "- When the form is sent, add the text to the page and to the storage, and empty the field. An empty text is ignored."
    ],
  starter: { html: "<form id=\"add\"><label>Thing <input id=\"thing\"></label> <button>Add</button></form>\n<ul id=\"list\"></ul>",
    js: "const ul = document.getElementById(\"list\");" },
  solution: { html: "<form id=\"add\"><label>Thing <input id=\"thing\"></label> <button>Add</button></form>\n<ul id=\"list\"></ul>",
    js: "const ul = document.getElementById(\"list\");\nconst field = document.getElementById(\"thing\");\nconst list = JSON.parse(localStorage.getItem(\"list\")) || [];\n\nfunction addToPage(thing) {\n  const li = document.createElement(\"li\");\n  li.textContent = thing;\n  ul.append(li);\n}\n\nfor (const thing of list) addToPage(thing);\n\ndocument.getElementById(\"add\").addEventListener(\"submit\", event => {\n  event.preventDefault();\n  const thing = field.value.trim();\n  if (thing === \"\") return;\n  list.push(thing);\n  localStorage.setItem(\"list\", JSON.stringify(list));\n  addToPage(thing);\n  field.value = \"\";\n});" },
  lock: [
      "html"
    ],
  hints: [
      "On the first visit there is nothing saved: `JSON.parse(localStorage.getItem(\"list\")) || []`.",
      "You need the same three lines (create, fill, append) at two moments. Put them in a function.",
      "After `push` the storage still has the old text. Save again."
    ],
  explain: [
      "`JSON.parse(null)` gives `null`, and `null || []` gives an empty array. That covers the first visit.",
      "Without JSON an array becomes `milk,bread`, and a thing with a comma inside would be split into two."
    ],
  tests: [
      { name: "Adding things",
      code: "type(\"#thing\", \"milk\"); submit(\"#add\"); type(\"#thing\", \"bread, dark\"); submit(\"#add\");\neq($$(\"#list li\").map(x => x.textContent.trim()), [\"milk\", \"bread, dark\"], \"The list on the page\"); eq($(\"#thing\").value, \"\", \"The field after adding\");" },
      { name: "The list is saved as JSON",
      code: "type(\"#thing\", \"milk\"); submit(\"#add\"); type(\"#thing\", \"eggs\"); submit(\"#add\"); eq(JSON.parse(localStorage.getItem(\"list\")), [\"milk\", \"eggs\"], \"The saved array\");" },
      { name: "The saved list is shown and grows",
      code: "eq($$(\"#list li\").map(x => x.textContent.trim()), [\"tea\", \"sugar\"], \"The list when the page loads\");\ntype(\"#thing\", \"lemon\"); submit(\"#add\"); eq(JSON.parse(localStorage.getItem(\"list\")), [\"tea\", \"sugar\", \"lemon\"], \"The saved array after adding\");",
      local: { list: "[\"tea\",\"sugar\"]" } },
      { name: "Empty texts are ignored and the page does not reload",
      code: "type(\"#thing\", \"\"); submit(\"#add\"); eq($$(\"#list li\").length, 0, \"Number of things\"); eq(submitted.length, 0, \"Number of times the browser really sent the form\");" }
    ] },
  { id: "e30-5",
  title: "Rabbits, counted",
  lvl: 2,
  lesson: "l30",
  src: "Exam 28 January 2025, 5 and 8",
  task: [
      "At each press of the key `r` (event `keydown`) a rabbit appears: an element with the class `rabbit` and the text `🐇`, at a random position in the window.",
      "Save in `sessionStorage`, key `rabbits`, the number of rabbits created **in total** in this session, and show it in `#count`, which is already in the top right corner. After a reload the number is still shown, although the rabbits are gone. Other keys do nothing."
    ],
  starter: { html: "<div id=\"count\"></div>",
    css: "body { background: darkslategray; }\n#count { position: fixed; top: 10px; right: 10px; color: white; }\n.rabbit { position: absolute; font-size: 40px; }",
    js: "document.addEventListener(\"keydown\", event => {\n\n});" },
  solution: { html: "<div id=\"count\"></div>",
    css: "body { background: darkslategray; }\n#count { position: fixed; top: 10px; right: 10px; color: white; }\n.rabbit { position: absolute; font-size: 40px; }",
    js: "const count = document.getElementById(\"count\");\nlet n = Number(sessionStorage.getItem(\"rabbits\"));\ncount.textContent = n;\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key !== \"r\") return;\n  const rabbit = document.createElement(\"div\");\n  rabbit.className = \"rabbit\";\n  rabbit.textContent = \"🐇\";\n  rabbit.style.left = Math.random() * (window.innerWidth - 50) + \"px\";\n  rabbit.style.top = Math.random() * (window.innerHeight - 50) + \"px\";\n  document.body.append(rabbit);\n  n++;\n  sessionStorage.setItem(\"rabbits\", n);\n  count.textContent = n;\n});" },
  lock: [
      "html",
      "css"
    ],
  tab: "js",
  hints: [
      "`event.key` is the letter that was pressed.",
      "A random position: `Math.random() * window.innerWidth + \"px\"`. Do not forget the unit.",
      "Show the saved number once when the page loads, not only after a key."
    ],
  explain: [
      "The number of rabbits **on the page** is not the total: after a reload the page is empty. That is why the count has its own place in the storage.",
      "In the exam the rabbit is an image: `document.createElement(\"img\")` with its `src`."
    ],
  tests: [
      { name: "The key r creates a rabbit",
      code: "key(\"r\"); key(\"r\"); eq($$(\".rabbit\").length, 2, \"Number of rabbits\"); assert(text(\".rabbit\").includes(\"🐇\"), \"The element .rabbit does not contain the rabbit emoji.\");\nkey(\"x\"); eq($$(\".rabbit\").length, 2, \"Number of rabbits after the key x\");" },
      { name: "The positions are random",
      code: "for (let i = 0; i < 8; i++) key(\"r\"); const p = $$(\".rabbit\").map(x => Math.round(box(x).left) + \",\" + Math.round(box(x).top));\nassert(new Set(p).size > 4, \"The rabbits appear in the same place.\"); $$(\".rabbit\").forEach(x => assert(box(x).left >= 0 && box(x).left <= 900 && box(x).top >= 0 && box(x).top <= 600, \"A rabbit is outside the window.\"));" },
      { name: "The total is shown and saved",
      code: "key(\"r\"); key(\"r\"); key(\"r\"); eq(text(\"#count\"), \"3\", \"#count\"); eq(sessionStorage.getItem(\"rabbits\"), \"3\", \"The saved value\");" },
      { name: "The total survives a reload",
      code: "eq(text(\"#count\"), \"12\", \"#count when the page loads\"); key(\"r\"); eq(text(\"#count\"), \"13\", \"#count after one more\"); eq(localStorage.length, 0, \"Number of keys in localStorage\");",
      session: { rabbits: "12" } }
    ] },
  { id: "e30-6",
  title: "Dots, dots, dots",
  lvl: 3,
  lesson: "l30",
  src: "Official model, 3 to 5",
  task: [
      "The classic exam game.",
      "- The keys `r`, `g`, `y`, `b` (event `keydown`) create a dot: a `div` with the class `dot` and the background `red`, `green`, `yellow` or `blue`, at a random position. Other keys do nothing.",
      "- The width and the height of the dot are the value of the slider `#size` at that moment, in pixels.",
      "- A click on a dot creates one more dot, with the same color and the same size, at a random position.",
      "- The number of dots created in total is kept in `localStorage`, key `dots`, and shown in `#total`. After a reload it goes on from the saved number."
    ],
  starter: { html: "<div id=\"total\"></div>\n<label id=\"bar\">Size <input type=\"range\" id=\"size\" min=\"20\" max=\"150\" value=\"50\"></label>",
    css: ".dot { border-radius: 50%; }\n#bar { display: block; margin-left: 60px; }",
    js: "" },
  solution: { html: "<div id=\"total\"></div>\n<label id=\"bar\">Size <input type=\"range\" id=\"size\" min=\"20\" max=\"150\" value=\"50\"></label>",
    css: ".dot { position: absolute; border-radius: 50%; }\n#total { position: fixed; top: 8px; left: 8px; }\n#bar { display: block; margin-left: 60px; }",
    js: "const colors = { r: \"red\", g: \"green\", y: \"yellow\", b: \"blue\" };\nconst total = document.getElementById(\"total\");\nlet n = Number(localStorage.getItem(\"dots\"));\ntotal.textContent = n;\n\nfunction createDot(color, size) {\n  const dot = document.createElement(\"div\");\n  dot.className = \"dot\";\n  dot.style.backgroundColor = color;\n  dot.style.width = size + \"px\";\n  dot.style.height = size + \"px\";\n  dot.style.left = Math.random() * (window.innerWidth - size) + \"px\";\n  dot.style.top = Math.random() * (window.innerHeight - size) + \"px\";\n  dot.addEventListener(\"click\", () => createDot(color, size));\n  document.body.append(dot);\n  n++;\n  localStorage.setItem(\"dots\", n);\n  total.textContent = n;\n}\n\ndocument.addEventListener(\"keydown\", event => {\n  const color = colors[event.key];\n  if (color) createDot(color, document.getElementById(\"size\").value);\n});" },
  lock: [
      "html"
    ],
  hints: [
      "`left` and `top` work only on a positioned element. What is missing in the CSS?",
      "Write one function `createDot(color, size)` and use it for the key and for the click.",
      "An object can connect keys to colors: `{ r: \"red\", ... }`. For another key it gives `undefined`."
    ],
  explain: [
      "Because the function does everything (create, place, count, save), the click only has to call it again. The new dot also gets its own listener.",
      "The size is read when the key is pressed. Read at the top of the script, it would always be 50."
    ],
  tests: [
      { name: "The four keys give four colors",
      code: "\"rgyb\".split(\"\").forEach(k => key(k)); eq($$(\".dot\").map(d => css(d, \"background-color\")), [\"red\", \"green\", \"yellow\", \"blue\"].map(rgb), \"Colors of the dots\");\nkey(\"x\"); key(\"Enter\"); eq($$(\".dot\").length, 4, \"Number of dots after other keys\");" },
      { name: "The size comes from the slider",
      code: "key(\"r\"); $(\"#size\").value = \"120\"; fire(\"#size\", \"input\"); fire(\"#size\", \"change\"); key(\"g\");\neq($$(\".dot\").map(d => [box(d).width, box(d).height]), [[50, 50], [120, 120]], \"Sizes of the dots\");" },
      { name: "The positions are random",
      code: "for (let i = 0; i < 8; i++) key(\"b\"); assert(new Set($$(\".dot\").map(d => Math.round(box(d).left) + \",\" + Math.round(box(d).top))).size > 4, \"The dots appear in the same place. Is the position of .dot set in CSS?\");\nassert(new Set($$(\".dot\").map(d => Math.round(box(d).left))).size > 3, \"All the dots have the same left position.\");" },
      { name: "A click on a dot makes another one like it",
      code: "$(\"#size\").value = \"80\"; key(\"y\"); $(\"#size\").value = \"30\"; click(\".dot\"); eq($$(\".dot\").length, 2, \"Number of dots after a click\");\neq([css($$(\".dot\")[1], \"background-color\"), box($$(\".dot\")[1]).width], [rgb(\"yellow\"), 80], \"Color and size of the new dot\"); click($$(\".dot\")[1]); eq($$(\".dot\").length, 3, \"Number of dots after a click on the new dot\");" },
      { name: "The total is shown and saved",
      code: "key(\"r\"); key(\"b\"); click(\".dot\"); eq(text(\"#total\"), \"3\", \"#total\"); eq(localStorage.getItem(\"dots\"), \"3\", \"The saved value\");" },
      { name: "The total goes on after a reload",
      code: "eq(text(\"#total\"), \"10\", \"#total when the page loads\"); key(\"r\"); eq(text(\"#total\"), \"11\", \"#total after one more dot\"); eq(localStorage.getItem(\"dots\"), \"11\", \"The saved value\");",
      local: { dots: "10" } }
    ] },
  { id: "e31-1",
  title: "Repair the JSON",
  lvl: 1,
  lesson: "l31",
  task: [
      "The variable `film` holds a text that should be JSON, but `JSON.parse` refuses it. Correct the mistakes in the text. The data stays the same: title Alien, year 1979 (a number), the actors Weaver and Holm, `seen` true.",
      "Do not change the last line."
    ],
  starter: { js: "const film = `{\n  title: \"Alien\",\n  'year': 1979,\n  \"actors\": [\"Weaver\", 'Holm',],\n  \"seen\": True,  // I liked it\n}`;\nconsole.log(JSON.parse(film).title);" },
  solution: { js: "const film = `{\n  \"title\": \"Alien\",\n  \"year\": 1979,\n  \"actors\": [\"Weaver\", \"Holm\"],\n  \"seen\": true\n}`;\nconsole.log(JSON.parse(film).title);" },
  hints: [
      "There are seven mistakes. Look at the quotes first.",
      "JSON has no comments, and no comma after the last item."
    ],
  explain: [
      "The mistakes: a key without quotes, a key in single quotes, a string in single quotes, two commas at the end, `True` with a capital letter, a comment.",
      "In JavaScript code all of these would be allowed, except `True`. That is why people make these mistakes in `.json` files."
    ],
  tests: [
      { name: "The text is valid JSON",
      code: "try { JSON.parse(film); } catch (e) { assert(false, \"JSON.parse still refuses the text: \" + e.message); }" },
      { name: "The data is right",
      code: "let f; try { f = JSON.parse(film); } catch (e) { assert(false, \"JSON.parse still refuses the text.\"); }\neq([f.title, f.year, f.actors, f.seen], [\"Alien\", 1979, [\"Weaver\", \"Holm\"], true], \"title, year, actors, seen\"); eq(Object.keys(f).length, 4, \"Number of keys\");" }
    ] },
  { id: "e31-2",
  title: "From text to data",
  lvl: 1,
  lesson: "l31",
  task: [
      "Write the function `titles(json)`. It receives a JSON text with an array of films, for example `[{\"title\":\"Dune\",\"year\":2021}]`, and returns an array with the titles, in the same order."
    ],
  starter: { js: "function titles(json) {\n\n}" },
  solution: { js: "function titles(json) {\n  const films = JSON.parse(json);\n  return films.map(film => film.title);\n}" },
  hints: [
      "The parameter is a text. What do you need before you can go through it?",
      "`map` makes a new array from each item."
    ],
  explain: [
      "Before `JSON.parse`, `json[0]` would be the character `[`, not a film.",
      "A `for...of` loop with `push` is just as good as `map`."
    ],
  tests: [
      { name: "Two films",
      code: "eq(titles('[{\"title\":\"Dune\",\"year\":2021},{\"title\":\"Alien\",\"year\":1979}]'), [\"Dune\", \"Alien\"], \"titles(...)\");" },
      { name: "No films",
      code: "eq(titles(\"[]\"), [], \"titles('[]')\");" }
    ] },
  { id: "e31-3",
  title: "Change data inside a JSON text",
  lvl: 2,
  lesson: "l31",
  task: [
      "Write the function `birthday(json, name)`. The text looks like this:",
      "    #norun",
      "    {\"class\": \"1A\", \"children\": [{\"name\": \"Klara\", \"age\": 12}, {\"name\": \"Josie\", \"age\": 14}]}",
      "It returns a **new JSON text** in which the child with the given name is one year older. Everything else stays the same. If there is no child with this name, the data is unchanged."
    ],
  starter: { js: "function birthday(json, name) {\n\n}" },
  solution: { js: "function birthday(json, name) {\n  const data = JSON.parse(json);\n  for (const child of data.children) {\n    if (child.name === name) child.age++;\n  }\n  return JSON.stringify(data);\n}" },
  hints: [
      "Three steps: text to object, change the object, object to text.",
      "The children are in `data.children`, an array."
    ],
  explain: [
      "You cannot change a value inside a text directly; the way always goes through an object.",
      "The function returns a string. If you return `data`, the caller gets an object, and the next `JSON.parse` fails."
    ],
  tests: [
      { name: "One child is older",
      code: "const r = birthday('{\"class\":\"1A\",\"children\":[{\"name\":\"Klara\",\"age\":12},{\"name\":\"Josie\",\"age\":14}]}', \"Josie\");\neq(typeof r, \"string\", \"Type of the result\"); eq(JSON.parse(r), { class: \"1A\", children: [{ name: \"Klara\", age: 12 }, { name: \"Josie\", age: 15 }] }, \"The data\");" },
      { name: "An unknown name",
      code: "eq(JSON.parse(birthday('{\"class\":\"2B\",\"children\":[{\"name\":\"Rick\",\"age\":15}]}', \"Ana\")), { class: \"2B\", children: [{ name: \"Rick\", age: 15 }] }, \"The data\");" }
    ] },
  { id: "e31-4",
  title: "Films from XML",
  lvl: 2,
  lesson: "l31",
  src: "Lab 10, 1 and 2",
  task: [
      "The variable `source` holds an XML document with films. Turn it into a tree with `DOMParser` and show it in the list `#films`: one `<li>` for each film, with the text `TITLE (YEAR), LANGUAGE`, for example `Solaris (1972), ru`. The language is the attribute `lang` of the title."
    ],
  starter: { html: "<ul id=\"films\"></ul>",
    js: "const source = `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<films>\n  <film><title lang=\"ru\">Solaris</title><year>1972</year></film>\n  <film><title lang=\"fr\">Playtime</title><year>1967</year></film>\n  <film><title lang=\"en\">Tom &amp; Jerry</title><year>1992</year></film>\n</films>`;" },
  solution: { html: "<ul id=\"films\"></ul>",
    js: "const source = `<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<films>\n  <film><title lang=\"ru\">Solaris</title><year>1972</year></film>\n  <film><title lang=\"fr\">Playtime</title><year>1967</year></film>\n  <film><title lang=\"en\">Tom &amp; Jerry</title><year>1992</year></film>\n</films>`;\n\nconst xml = new DOMParser().parseFromString(source, \"text/xml\");\nfor (const film of xml.querySelectorAll(\"film\")) {\n  const title = film.querySelector(\"title\");\n  const year = film.querySelector(\"year\").textContent;\n  const li = document.createElement(\"li\");\n  li.textContent = `${title.textContent} (${year}), ${title.getAttribute(\"lang\")}`;\n  document.getElementById(\"films\").append(li);\n}" },
  lock: [
      "html"
    ],
  hints: [
      "`new DOMParser().parseFromString(source, \"text/xml\")` gives a document that you can search like a page.",
      "Search inside each film: `film.querySelector(\"title\")`.",
      "The text of an element is `textContent`, an attribute is read with `getAttribute`."
    ],
  explain: [
      "After parsing, the entity `&amp;` is a normal `&`. With `textContent` you also write it safely into the page.",
      "`film.querySelector` looks only inside that film. `document.querySelector` would search your page, not the XML."
    ],
  tests: [
      { name: "There is one item for each film",
      code: "eq($$(\"#films li\").length, 3, \"Number of items\");" },
      { name: "The texts are right",
      code: "eq($$(\"#films li\").map(x => x.textContent.trim()), [\"Solaris (1972), ru\", \"Playtime (1967), fr\", \"Tom & Jerry (1992), en\"], \"Items\");" }
    ] },
  { id: "e31-5",
  title: "From XML to JSON",
  lvl: 3,
  lesson: "l31",
  src: "Lab 10, 3",
  task: [
      "Write the function `toJson(xmlText)`. It receives a document such as",
      "    #norun",
      "    <films>",
      "      <film score=\"8.1\"><title>Solaris</title><year>1972</year><actor>Banionis</actor><actor>Bondarchuk</actor></film>",
      "    </films>",
      "and returns a JSON text with an array, one object for each film: `title` (string), `year` (number), `score` (number) and `actors` (array of strings, possibly empty)."
    ],
  starter: { js: "function toJson(xmlText) {\n\n}" },
  solution: { js: "function toJson(xmlText) {\n  const xml = new DOMParser().parseFromString(xmlText, \"text/xml\");\n  const films = [];\n  for (const film of xml.querySelectorAll(\"film\")) {\n    const actors = [];\n    for (const actor of film.querySelectorAll(\"actor\")) actors.push(actor.textContent);\n    films.push({\n      title: film.querySelector(\"title\").textContent,\n      year: Number(film.querySelector(\"year\").textContent),\n      score: Number(film.getAttribute(\"score\")),\n      actors: actors\n    });\n  }\n  return JSON.stringify(films);\n}" },
  hints: [
      "First build normal objects and arrays. Turn them into text only in the last line.",
      "Everything read from XML is a string. Which values must be numbers?"
    ],
  explain: [
      "XML has no numbers and no lists, only text and elements, so you decide the types yourself.",
      "Do not build the JSON text by joining strings: a quote inside a title would break it. `stringify` takes care of that."
    ],
  tests: [
      { name: "One film",
      code: "const r = toJson('<films><film score=\"8.1\"><title>Solaris</title><year>1972</year><actor>Banionis</actor><actor>Bondarchuk</actor></film></films>');\neq(typeof r, \"string\", \"Type of the result\"); const f = JSON.parse(r); eq(f.length, 1, \"Number of films\");\neq([f[0].title, f[0].year, f[0].score, f[0].actors], [\"Solaris\", 1972, 8.1, [\"Banionis\", \"Bondarchuk\"]], \"title, year, score, actors\");" },
      { name: "Two films, one without actors",
      code: "const f = JSON.parse(toJson('<films><film score=\"7\"><title>The \"Big\" One</title><year>1997</year></film><film score=\"6.5\"><title>Dune</title><year>1984</year><actor>MacLachlan</actor></film></films>'));\neq(f.map(x => x.title), ['The \"Big\" One', \"Dune\"], \"Titles\"); eq(f.map(x => x.actors), [[], [\"MacLachlan\"]], \"Actors\");" }
    ] },
  { id: "e32-1",
  title: "A promise that waits",
  lvl: 1,
  lesson: "l32",
  task: [
      "Write the function `pause(ms)`. It returns a promise that is fulfilled after `ms` milliseconds. Then this must work:",
      "    #norun",
      "    pause(500).then(() => console.log(\"half a second later\"));"
    ],
  starter: { js: "function pause(ms) {\n\n}" },
  solution: { js: "function pause(ms) {\n  return new Promise(resolve => {\n    setTimeout(resolve, ms);\n  });\n}" },
  hints: [
      "`new Promise(resolve => { ... })`: inside, start a timer.",
      "When the timer ends, `resolve` must be called.",
      "Do not forget `return`."
    ],
  explain: [
      "`setTimeout(resolve, ms)` gives the function to the timer. `setTimeout(resolve(), ms)` would call it immediately, and the promise would not wait at all."
    ],
  tests: [
      { name: "It returns a promise",
      code: "assert(pause(1) instanceof Promise, \"pause(1) does not return a promise.\");" },
      { name: "It waits about the right time",
      code: "let done = false; const t = performance.now(); const p = pause(200); p.then(() => { done = true; });\nawait wait(80); eq(done, false, \"Fulfilled after only 80 ms\"); await Promise.race([p, wait(1500)]); eq(done, true, \"Fulfilled in the end\"); assert(performance.now() - t >= 195, \"It was fulfilled too early.\");" }
    ] },
  { id: "e32-2",
  title: "Repair the chain",
  lvl: 1,
  lesson: "l32",
  task: [
      "`cheapSum(prices)` receives a **promise** of an array of prices. It should return a promise of the sum of the prices under 50. For 20, 70, 25 and 50 the page should show 45, but it shows `TypeError`. Repair the function."
    ],
  starter: { html: "<p>Sum: <b id=\"out\">...</b></p>",
    js: "function cheapSum(prices) {\n  return prices\n    .then(list => { list.filter(p => p < 50); })\n    .then(cheap => {\n      let sum = 0;\n      for (const p of cheap) sum += p;\n    });\n}\n\nconst out = document.getElementById(\"out\");\ncheapSum(Promise.resolve([20, 70, 25, 50]))\n  .then(sum => { out.textContent = sum; })\n  .catch(error => { out.textContent = error.name; });" },
  solution: { html: "<p>Sum: <b id=\"out\">...</b></p>",
    js: "function cheapSum(prices) {\n  return prices\n    .then(list => list.filter(p => p < 50))\n    .then(cheap => {\n      let sum = 0;\n      for (const p of cheap) sum += p;\n      return sum;\n    });\n}\n\nconst out = document.getElementById(\"out\");\ncheapSum(Promise.resolve([20, 70, 25, 50]))\n  .then(sum => { out.textContent = sum; })\n  .catch(error => { out.textContent = error.name; });" },
  lock: [
      "html"
    ],
  hints: [
      "What does each function give to the next one?",
      "With braces you need `return`; without braces the value is returned by itself."
    ],
  explain: [
      "Two steps returned nothing. The first gave `undefined` to the loop, which threw the TypeError. After repairing only that one, the page would show an empty sum, because the second step also needs `return`."
    ],
  tests: [
      { name: "The page shows 45",
      code: "await wait(100); eq(text(\"#out\"), \"45\", \"#out\");" },
      { name: "It works for other prices",
      code: "const r = p => Promise.race([cheapSum(Promise.resolve(p)).catch(e => e.name), wait(500)]); eq(await r([1, 2, 300]), 3, \"Sum for 1, 2, 300\"); eq(await r([50, 60]), 0, \"Sum for 50, 60\");" }
    ] },
  { id: "e32-3",
  title: "Passed or failed",
  lvl: 2,
  lesson: "l32",
  task: [
      "Write the function `exam(mark)`. It returns a promise which, after 50 ms,",
      "- is fulfilled with the text `Passed with MARK` if the mark is at least 5",
      "- is rejected with an `Error` whose message is `Failed with MARK` otherwise",
      "Then use it: a click on `#go` calls `exam` with the number from `#mark` and writes the text or the error message in `#out`. In both cases, `#go` is disabled while waiting and enabled again at the end."
    ],
  starter: { html: "<label>Mark <input type=\"number\" id=\"mark\" value=\"7\"></label>\n<button id=\"go\">Send</button>\n<p id=\"out\"></p>",
    js: "function exam(mark) {\n\n}" },
  solution: { html: "<label>Mark <input type=\"number\" id=\"mark\" value=\"7\"></label>\n<button id=\"go\">Send</button>\n<p id=\"out\"></p>",
    js: "function exam(mark) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (mark >= 5) resolve(\"Passed with \" + mark);\n      else reject(new Error(\"Failed with \" + mark));\n    }, 50);\n  });\n}\n\nconst go = document.getElementById(\"go\");\nconst out = document.getElementById(\"out\");\ngo.addEventListener(\"click\", () => {\n  go.disabled = true;\n  exam(Number(document.getElementById(\"mark\").value))\n    .then(message => { out.textContent = message; })\n    .catch(error => { out.textContent = error.message; })\n    .finally(() => { go.disabled = false; });\n});" },
  lock: [
      "html"
    ],
  hints: [
      "The decision is taken inside the timer: `resolve(...)` or `reject(new Error(...))`.",
      "What must happen both after success and after failure belongs in `.finally`."
    ],
  explain: [
      "This is the demo from slide 70, with a mark you choose instead of a random one.",
      "Without `.finally` you would write `go.disabled = false` twice, and forget one of them some day."
    ],
  tests: [
      { name: "exam(8) is fulfilled",
      code: "const r = await Promise.race([exam(8).catch(e => \"rejected\"), wait(500)]); eq(r, \"Passed with 8\", \"Value of exam(8)\");\neq(await Promise.race([exam(5).catch(e => \"rejected\"), wait(500)]), \"Passed with 5\", \"Value of exam(5)\");" },
      { name: "exam(4) is rejected with an Error",
      code: "let e = null; await Promise.race([exam(4).catch(x => { e = x; }), wait(500)]); assert(e, \"exam(4) is not rejected.\"); assert(e instanceof Error, \"The reason is not an Error.\"); eq(e.message, \"Failed with 4\", \"Message\");" },
      { name: "The page shows both results",
      code: "click(\"#go\"); await wait(150); eq(text(\"#out\"), \"Passed with 7\", \"#out for 7\"); type(\"#mark\", \"3\"); click(\"#go\"); await wait(150); eq(text(\"#out\"), \"Failed with 3\", \"#out for 3\");" },
      { name: "The button is disabled while waiting",
      code: "click(\"#go\"); eq($(\"#go\").disabled, true, \"disabled right after the click\"); await wait(150); eq($(\"#go\").disabled, false, \"disabled after success\");\ntype(\"#mark\", \"2\"); click(\"#go\"); await wait(150); eq($(\"#go\").disabled, false, \"disabled after failure\");" }
    ] },
  { id: "e32-4",
  title: "Countdown with await",
  lvl: 2,
  lesson: "l32",
  task: [
      "A click on `#start` writes in `#out`, one after the other, `3`, `2`, `1` and `Go!`, with 100 ms between them. `3` appears immediately. While the countdown is running, further clicks do nothing. After `Go!` it can be started again.",
      "Use an `async` function and the given function `pause`."
    ],
  starter: { html: "<button id=\"start\">Start</button>\n<p id=\"out\"></p>",
    js: "const pause = ms => new Promise(resolve => setTimeout(resolve, ms));" },
  solution: { html: "<button id=\"start\">Start</button>\n<p id=\"out\"></p>",
    js: "const pause = ms => new Promise(resolve => setTimeout(resolve, ms));\n\nconst start = document.getElementById(\"start\");\nconst out = document.getElementById(\"out\");\n\nstart.addEventListener(\"click\", async () => {\n  start.disabled = true;\n  for (let i = 3; i >= 1; i--) {\n    out.textContent = i;\n    await pause(100);\n  }\n  out.textContent = \"Go!\";\n  start.disabled = false;\n});" },
  lock: [
      "html"
    ],
  hints: [
      "The listener itself can be `async`: `addEventListener(\"click\", async () => { ... })`.",
      "`await` works inside a normal `for` loop.",
      "The easiest way to ignore clicks is to disable the button."
    ],
  explain: [
      "`await` pauses only this function. The page stays alive, so a second click would start a second countdown over the first one.",
      "With plain timers you would need three nested callbacks, or `setInterval` and a counter."
    ],
  tests: [
      { name: "The texts come in the right order",
      code: "const seen = []; new MutationObserver(() => { const t = $(\"#out\").textContent; if (t && t !== seen[seen.length - 1]) seen.push(t); }).observe($(\"#out\"), { childList: true, characterData: true, subtree: true });\nclick(\"#start\"); eq(text(\"#out\"), \"3\", \"#out right after the click\"); await wait(700); eq(seen, [\"3\", \"2\", \"1\", \"Go!\"], \"Texts in #out\");" },
      { name: "It takes about 300 ms",
      code: "click(\"#start\"); await wait(150); assert(text(\"#out\") !== \"Go!\", \"The end came too early.\"); await wait(500); eq(text(\"#out\"), \"Go!\", \"#out at the end\");" },
      { name: "A second click changes nothing, and it can start again",
      code: "const seen = []; new MutationObserver(() => { const t = $(\"#out\").textContent; if (t && t !== seen[seen.length - 1]) seen.push(t); }).observe($(\"#out\"), { childList: true, characterData: true, subtree: true });\n$(\"#start\").click(); await wait(150); $(\"#start\").click(); await wait(700); eq(seen, [\"3\", \"2\", \"1\", \"Go!\"], \"Texts after two clicks\"); $(\"#start\").click(); await wait(20); eq(text(\"#out\"), \"3\", \"#out after starting again\");" }
    ] },
  { id: "e32-5",
  title: "Try again",
  lvl: 3,
  lesson: "l32",
  task: [
      "Write the `async` function `retry(action, times)`. `action` is a function that returns a promise.",
      "- Call `action()`. If its promise is fulfilled, return its value.",
      "- If it is rejected, call it again, but at most `times` calls in total.",
      "- If all the calls fail, the promise of `retry` is rejected with the **last** error."
    ],
  starter: { js: "async function retry(action, times) {\n\n}" },
  solution: { js: "async function retry(action, times) {\n  let last;\n  for (let i = 0; i < times; i++) {\n    try {\n      return await action();\n    } catch (error) {\n      last = error;\n    }\n  }\n  throw last;\n}" },
  hints: [
      "A loop, and inside it `try { ... } catch (e) { ... }`.",
      "In `try`, `return action()` without `await` would leave the function before the error is known.",
      "An `async` function is rejected when it throws."
    ],
  explain: [
      "`return await action()` waits inside the `try`, so a rejection arrives in `catch` and the loop goes on. This is one of the few places where `return await` matters."
    ],
  tests: [
      { name: "Success at the first call",
      code: "let n = 0; const r = await retry(() => { n++; return Promise.resolve(\"ok\"); }, 3); eq([r, n], [\"ok\", 1], \"Value and number of calls\");" },
      { name: "Success at the third call",
      code: "let n = 0; const r = await retry(async () => { n++; if (n < 3) throw new Error(\"no\"); return n; }, 5); eq([r, n], [3, 3], \"Value and number of calls\");" },
      { name: "All the calls fail",
      code: "let n = 0, m = \"not rejected\"; try { await retry(async () => { n++; throw new Error(\"error \" + n); }, 4); } catch (e) { m = e && e.message; } eq([m, n], [\"error 4\", 4], \"Message and number of calls\");" }
    ] },
  { id: "e33-1",
  title: "Load a file",
  lvl: 1,
  lesson: "l33",
  task: [
      "The server has the file `menu.json`: an object with the dish of the day (`dish`) and its price (`price`). A click on `#load` reads the file with `fetch` and writes the text `DISH: PRICE lei` in `#out`, for example `Soup: 15 lei`."
    ],
  starter: { html: "<button id=\"load\">What is for lunch?</button>\n<p id=\"out\"></p>",
    js: "document.getElementById(\"load\").addEventListener(\"click\", () => {\n\n});" },
  solution: { html: "<button id=\"load\">What is for lunch?</button>\n<p id=\"out\"></p>",
    js: "document.getElementById(\"load\").addEventListener(\"click\", () => {\n  fetch(\"menu.json\")\n    .then(response => response.json())\n    .then(menu => {\n      document.getElementById(\"out\").textContent = `${menu.dish}: ${menu.price} lei`;\n    });\n});" },
  lock: [
      "html"
    ],
  files: { "menu.json": "{ \"dish\": \"Soup\", \"price\": 15 }" },
  hints: [
      "Two steps: first the response, then its content with `json()`.",
      "Write the text inside the last `.then`. Outside it the data does not exist yet."
    ],
  explain: [
      "`response.json()` is already parsed, so `JSON.parse` is not needed.",
      "The file is read again at each click, so a change on the server is seen."
    ],
  tests: [
      { name: "The dish and the price are shown",
      code: "click(\"#load\"); await wait(200); eq(text(\"#out\"), \"Soup: 15 lei\", \"#out\");" },
      { name: "It really reads the file",
      code: "eq(text(\"#out\"), \"\", \"#out before the click\"); click(\"#load\"); await wait(200); eq(text(\"#out\"), \"Pasta: 28 lei\", \"#out for another file\");",
      files: { "menu.json": "{\"dish\":\"Pasta\",\"price\":28}" } }
    ] },
  { id: "e33-2",
  title: "When the file is missing",
  lvl: 2,
  lesson: "l33",
  task: [
      "The user writes the name of a file and presses `#open`. Show the text of the file in `#content`.",
      "If the server answers with an error status, write `Error 404` in `#content` (with the real status number). At every click, `#content` is first set to `Loading...`."
    ],
  starter: { html: "<label>File <input id=\"file\" value=\"hello.txt\"></label>\n<button id=\"open\">Open</button>\n<pre id=\"content\"></pre>",
    js: "const content = document.getElementById(\"content\");" },
  solution: { html: "<label>File <input id=\"file\" value=\"hello.txt\"></label>\n<button id=\"open\">Open</button>\n<pre id=\"content\"></pre>",
    js: "const content = document.getElementById(\"content\");\n\ndocument.getElementById(\"open\").addEventListener(\"click\", async () => {\n  content.textContent = \"Loading...\";\n  try {\n    const response = await fetch(document.getElementById(\"file\").value);\n    if (!response.ok) throw new Error(\"Error \" + response.status);\n    content.textContent = await response.text();\n  } catch (error) {\n    content.textContent = error.message;\n  }\n});" },
  lock: [
      "html"
    ],
  files: { "hello.txt": "Hello from the server!",
    "notes.txt": "Buy milk." },
  hints: [
      "A 404 does not run `.catch` by itself. Which property tells you that the answer is good?",
      "For a plain text use `response.text()`."
    ],
  explain: [
      "`fetch` is rejected only when no answer comes. Throwing an error for a bad status brings both kinds of problems to the same place."
    ],
  tests: [
      { name: "Two files that exist",
      code: "click(\"#open\"); await wait(150); eq(text(\"#content\"), \"Hello from the server!\", \"#content\"); type(\"#file\", \"notes.txt\"); click(\"#open\"); await wait(150); eq(text(\"#content\"), \"Buy milk.\", \"#content for notes.txt\");" },
      { name: "A file that does not exist",
      code: "type(\"#file\", \"secret.txt\"); click(\"#open\"); await wait(150); eq(text(\"#content\"), \"Error 404\", \"#content\");" },
      { name: "The status number is the real one",
      code: "window.fetch = async () => new Response(\"oops\", { status: 500 }); click(\"#open\"); await wait(150); eq(text(\"#content\"), \"Error 500\", \"#content when the server answers 500\");" },
      { name: "Loading is shown while waiting",
      code: "click(\"#open\"); eq(text(\"#content\"), \"Loading...\", \"#content right after the click\");" }
    ] },
  { id: "e33-3",
  title: "The record collection",
  lvl: 2,
  lesson: "l33",
  src: "Lab 10, 5",
  task: [
      "When the page loads, read `albums.json` and fill `#gallery`: for each record one `div` with the class `album`, which contains an `h3` with the name and a `p` with the artist. Keep the order of the file.",
      "In CSS, make `#gallery` a grid with 3 columns of the same width and a gap of 10px."
    ],
  starter: { html: "<div id=\"gallery\"></div>",
    css: ".album { background: lavender; padding: 10px; }",
    js: "" },
  solution: { html: "<div id=\"gallery\"></div>",
    css: ".album { background: lavender; padding: 10px; }\n#gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }",
    js: "fetch(\"albums.json\")\n  .then(response => response.json())\n  .then(albums => {\n    for (const album of albums) {\n      const div = document.createElement(\"div\");\n      div.className = \"album\";\n      const h3 = document.createElement(\"h3\");\n      h3.textContent = album.name;\n      const p = document.createElement(\"p\");\n      p.textContent = album.artist;\n      div.append(h3, p);\n      document.getElementById(\"gallery\").append(div);\n    }\n  });" },
  lock: [
      "html"
    ],
  files: { "albums.json": "[\n  { \"name\": \"Heroes\", \"artist\": \"David Bowie\" },\n  { \"name\": \"Hounds of Love\", \"artist\": \"Kate Bush\" },\n  { \"name\": \"Head Hunters\", \"artist\": \"Herbie Hancock\" },\n  { \"name\": \"Trout Mask Replica\", \"artist\": \"Captain Beefheart & His Magic Band\" }\n]" },
  hints: [
      "The data is an array: go through it with `for...of` inside the last `.then`.",
      "`div.append(h3, p)` adds both children.",
      "Three equal columns: `repeat(3, 1fr)`."
    ],
  explain: [
      "In the lab each record also has a cover: one more element, `img`, with `src = \"images/\" + album.image`."
    ],
  tests: [
      { name: "There is one div for each record",
      code: "await wait(200); eq($$(\"#gallery .album\").length, 4, \"Number of records\");" },
      { name: "Names and artists are right",
      code: "await wait(200); eq($$(\"#gallery .album h3\").map(x => x.textContent.trim()), [\"Heroes\", \"Hounds of Love\", \"Head Hunters\", \"Trout Mask Replica\"], \"Names\"); eq($$(\"#gallery .album p\").map(x => x.textContent.trim())[3], \"Captain Beefheart & His Magic Band\", \"The last artist\");" },
      { name: "It really reads the file",
      code: "await wait(200); eq($$(\"#gallery .album h3\").map(x => x.textContent.trim()), [\"Low\"], \"Names for another file\");",
      files: { "albums.json": "[{\"name\":\"Low\",\"artist\":\"David Bowie\"}]" } },
      { name: "The gallery is a grid with 3 equal columns",
      code: "await wait(200); eq(css(\"#gallery\", \"display\"), \"grid\", \"display\"); const c = css(\"#gallery\", \"grid-template-columns\").split(\" \"); eq(c.length, 3, \"Number of columns\"); near(parseFloat(c[0]), parseFloat(c[2]), 1, \"Width of the third column\"); eq(css(\"#gallery\", \"column-gap\"), \"10px\", \"gap\");" }
    ] },
  { id: "e33-4",
  title: "Details on click",
  lvl: 3,
  lesson: "l33",
  src: "Lab 10, 6",
  task: [
      "The gallery is ready. Add the click: when a record is clicked, a **second** `fetch` reads the file with its details. The files are named after the position in the list: `albums/0.json`, `albums/1.json`...",
      "Show in `#info`: an `h2` with the name, a `p` with the class `year` with the year, and an `li` for each genre. The details of the record clicked before disappear."
    ],
  starter: { html: "<div id=\"gallery\"></div>\n<div id=\"info\"></div>",
    js: "const gallery = document.getElementById(\"gallery\");\nconst info = document.getElementById(\"info\");\n\nfetch(\"albums.json\")\n  .then(response => response.json())\n  .then(albums => {\n    albums.forEach((album, i) => {\n      const button = document.createElement(\"button\");\n      button.className = \"album\";\n      button.textContent = album.name;\n      gallery.append(button);\n    });\n  });" },
  solution: { html: "<div id=\"gallery\"></div>\n<div id=\"info\"></div>",
    js: "const gallery = document.getElementById(\"gallery\");\nconst info = document.getElementById(\"info\");\n\nfetch(\"albums.json\")\n  .then(response => response.json())\n  .then(albums => {\n    albums.forEach((album, i) => {\n      const button = document.createElement(\"button\");\n      button.className = \"album\";\n      button.textContent = album.name;\n      button.addEventListener(\"click\", () => showDetails(i));\n      gallery.append(button);\n    });\n  });\n\nfunction showDetails(i) {\n  fetch(`albums/${i}.json`)\n    .then(response => response.json())\n    .then(album => {\n      const h2 = document.createElement(\"h2\");\n      h2.textContent = album.name;\n      const year = document.createElement(\"p\");\n      year.className = \"year\";\n      year.textContent = album.year;\n      const ul = document.createElement(\"ul\");\n      for (const genre of album.genres) {\n        const li = document.createElement(\"li\");\n        li.textContent = genre;\n        ul.append(li);\n      }\n      info.replaceChildren(h2, year, ul);\n    });\n}" },
  lock: [
      "html"
    ],
  files: { "albums.json": "[{ \"name\": \"Heroes\", \"artist\": \"David Bowie\" }, { \"name\": \"Head Hunters\", \"artist\": \"Herbie Hancock\" }]",
    "albums/0.json": "{ \"name\": \"Heroes\", \"artist\": \"David Bowie\", \"year\": 1977, \"genres\": [\"Art Rock\", \"Ambient\"] }",
    "albums/1.json": "{ \"name\": \"Head Hunters\", \"artist\": \"Herbie Hancock\", \"year\": 1973, \"genres\": [\"Jazz-Funk\"] }" },
  hints: [
      "The listener is added where the button is created. Outside the `.then` the buttons do not exist yet.",
      "`forEach((album, i) => ...)` gives you the position `i`.",
      "Empty `#info` before filling it: `info.replaceChildren()` or `info.textContent = \"\"`."
    ],
  explain: [
      "Each callback of `forEach` has its own `i`, so each button remembers its own file.",
      "Empty the box when the new data has **arrived**, not at the click: then the old details stay visible while you wait, and two quick clicks cannot leave two records in the box."
    ],
  tests: [
      { name: "The first record",
      code: "await wait(150); click($$(\".album\")[0]); await wait(150); eq(text(\"#info h2\"), \"Heroes\", \"Title\"); eq(text(\"#info .year\"), \"1977\", \"Year\"); eq($$(\"#info li\").map(x => x.textContent.trim()), [\"Art Rock\", \"Ambient\"], \"Genres\");" },
      { name: "The second record replaces the first",
      code: "await wait(150); click($$(\".album\")[0]); await wait(150); click($$(\".album\")[1]); await wait(150); eq($$(\"#info h2\").map(x => x.textContent.trim()), [\"Head Hunters\"], \"Titles in #info\"); eq($$(\"#info li\").map(x => x.textContent.trim()), [\"Jazz-Funk\"], \"Genres\");" },
      { name: "The details come from the second file",
      code: "await wait(150); eq($$(\"#info h2\").length, 0, \"Titles in #info before a click\"); click($$(\".album\")[1]); await wait(150); eq([text(\"#info h2\"), text(\"#info .year\"), $$(\"#info li\").length], [\"Head Hunters (new)\", \"2000\", 3], \"Name, year, number of genres\");",
      files: { "albums/1.json": "{\"name\":\"Head Hunters (new)\",\"artist\":\"H\",\"year\":2000,\"genres\":[\"A\",\"B\",\"C\"]}" } }
    ] },
  { id: "e33-5",
  title: "A quote from the Black Lodge",
  lvl: 2,
  lesson: "l33",
  src: "Exam 28 January 2025, 10 and 11",
  task: [
      "At each click on the rose, choose at random a quote from `quotes.json` (read it with `fetch`) and show the character in `#character` and the quote in `#quote`.",
      "When the mouse goes over the quote (event `mouseover` or `mouseenter` on `#quote`), show in `#source` where it comes from, for example `Season 1, Pilot`."
    ],
  starter: { html: "<svg viewBox=\"0 0 500 200\" width=\"500\">\n  <rect width=\"500\" height=\"120\" fill=\"#e00\" />\n  <polyline points=\"0,140 25,125 50,140 75,125 100,140 125,125 150,140 175,125 200,140 225,125 250,140 275,125 300,140 325,125 350,140 375,125 400,140 425,125 450,140 475,125 500,140\" fill=\"none\" stroke=\"black\" stroke-width=\"10\" />\n  <text id=\"rose\" x=\"250\" y=\"90\" font-size=\"60\" text-anchor=\"middle\" style=\"cursor: pointer\">🌹</text>\n</svg>\n<h3 id=\"character\"></h3>\n<blockquote id=\"quote\"></blockquote>\n<p id=\"source\"></p>",
    js: "" },
  solution: { html: "<svg viewBox=\"0 0 500 200\" width=\"500\">\n  <rect width=\"500\" height=\"120\" fill=\"#e00\" />\n  <polyline points=\"0,140 25,125 50,140 75,125 100,140 125,125 150,140 175,125 200,140 225,125 250,140 275,125 300,140 325,125 350,140 375,125 400,140 425,125 450,140 475,125 500,140\" fill=\"none\" stroke=\"black\" stroke-width=\"10\" />\n  <text id=\"rose\" x=\"250\" y=\"90\" font-size=\"60\" text-anchor=\"middle\" style=\"cursor: pointer\">🌹</text>\n</svg>\n<h3 id=\"character\"></h3>\n<blockquote id=\"quote\"></blockquote>\n<p id=\"source\"></p>",
    js: "let current = null;\n\ndocument.getElementById(\"rose\").addEventListener(\"click\", () => {\n  fetch(\"quotes.json\")\n    .then(response => response.json())\n    .then(quotes => {\n      current = quotes[Math.floor(Math.random() * quotes.length)];\n      document.getElementById(\"character\").textContent = current.character;\n      document.getElementById(\"quote\").textContent = current.quote;\n      document.getElementById(\"source\").textContent = \"\";\n    });\n});\n\ndocument.getElementById(\"quote\").addEventListener(\"mouseover\", () => {\n  if (current) {\n    document.getElementById(\"source\").textContent = `Season ${current.season}, ${current.episode}`;\n  }\n});" },
  lock: [
      "html"
    ],
  files: { "quotes.json": "[\n  { \"character\": \"Bobby Briggs\", \"quote\": \"Norma, I'll see you in my dreams.\", \"season\": \"1\", \"episode\": \"Pilot\" },\n  { \"character\": \"Log Lady\", \"quote\": \"The heart is a physical organ, we all know.\", \"season\": \"2\", \"episode\": \"Wounds and Scars\" },\n  { \"character\": \"Dale Cooper\", \"quote\": \"Damn fine coffee! And hot!\", \"season\": \"1\", \"episode\": \"Pilot\" },\n  { \"character\": \"The Giant\", \"quote\": \"The owls are not what they seem.\", \"season\": \"2\", \"episode\": \"May the Giant Be with You\" }\n]" },
  hints: [
      "A random item: `quotes[Math.floor(Math.random() * quotes.length)]`.",
      "The second listener needs the chosen quote. Keep it in a variable outside both functions.",
      "Add the `mouseover` listener once, not at every click."
    ],
  explain: [
      "The variable `current` connects the two events. If you add a new `mouseover` listener at each click, the old ones stay and also run."
    ],
  tests: [
      { name: "A click shows a quote and its character",
      code: "click(\"#rose\"); await wait(150); eq(text(\"#character\"), \"Audrey\", \"#character\"); eq(text(\"#quote\"), \"I'm Audrey Horne.\", \"#quote\");",
      files: { "quotes.json": "[{\"character\":\"Audrey\",\"quote\":\"I'm Audrey Horne.\",\"season\":\"2\",\"episode\":\"Coma\"}]" } },
      { name: "The character belongs to the quote",
      code: "const all = { \"Bobby Briggs\": \"Norma\", \"Log Lady\": \"The heart\", \"Dale Cooper\": \"Damn\", \"The Giant\": \"The owls\" };\nfor (let i = 0; i < 5; i++) { click(\"#rose\"); await wait(80); const c = text(\"#character\"); assert(all[c] && text(\"#quote\").startsWith(all[c]), `The quote does not belong to the character: ${c}, ${text(\"#quote\")}`); }" },
      { name: "The choice is random",
      code: "const s = new Set(); for (let i = 0; i < 16; i++) { click(\"#rose\"); await wait(50); s.add(text(\"#quote\")); } assert(s.size > 1, \"After 16 clicks it was always the same quote.\");" },
      { name: "The mouse over the quote shows the source",
      code: "click(\"#rose\"); await wait(150); eq(text(\"#source\"), \"\", \"#source before the mouse is over the quote\"); fire(\"#quote\", \"mouseenter\"); fire(\"#quote\", \"mouseover\"); eq(text(\"#source\"), \"Season 2, Coma\", \"#source\");",
      files: { "quotes.json": "[{\"character\":\"Audrey\",\"quote\":\"I'm Audrey Horne.\",\"season\":\"2\",\"episode\":\"Coma\"}]" } }
    ] },
  { id: "e33-6",
  title: "What is on TV?",
  lvl: 3,
  lesson: "l33",
  src: "Exam 7 June 2024, 10 and 11",
  task: [
      "A click on the TV set chooses a random film from `zap.json` and shows under it, in `#film`:",
      "- a `p` with the class `when`: the date and the time, for example `Friday 7 June 2024, 09:20`",
      "- an `h2` with the title",
      "When the mouse goes over the title (`mouseover` or `mouseenter` on the `h2`), one more `p` with the class `more` appears in `#film`: the actors and the rating, for example `Jay Chou, Cameron Diaz (AP)`. It appears only once, however often the mouse comes back. At the next click everything is replaced.",
      "If the file cannot be read, write `No signal` in `#film`."
    ],
  starter: { html: "<svg id=\"tv\" viewBox=\"0 0 200 160\" width=\"250\" style=\"cursor: pointer\">\n  <path d=\"M60 5 L100 40 L140 5\" fill=\"none\" stroke=\"black\" stroke-width=\"4\" />\n  <rect x=\"10\" y=\"40\" width=\"180\" height=\"110\" rx=\"12\" fill=\"saddlebrown\" />\n  <rect x=\"25\" y=\"52\" width=\"125\" height=\"85\" rx=\"10\" fill=\"lightgray\" />\n  <circle cx=\"170\" cy=\"70\" r=\"8\" /><circle cx=\"170\" cy=\"95\" r=\"8\" />\n</svg>\n<div id=\"film\"></div>",
    js: "const box = document.getElementById(\"film\");" },
  solution: { html: "<svg id=\"tv\" viewBox=\"0 0 200 160\" width=\"250\" style=\"cursor: pointer\">\n  <path d=\"M60 5 L100 40 L140 5\" fill=\"none\" stroke=\"black\" stroke-width=\"4\" />\n  <rect x=\"10\" y=\"40\" width=\"180\" height=\"110\" rx=\"12\" fill=\"saddlebrown\" />\n  <rect x=\"25\" y=\"52\" width=\"125\" height=\"85\" rx=\"10\" fill=\"lightgray\" />\n  <circle cx=\"170\" cy=\"70\" r=\"8\" /><circle cx=\"170\" cy=\"95\" r=\"8\" />\n</svg>\n<div id=\"film\"></div>",
    js: "const box = document.getElementById(\"film\");\n\nfunction paragraph(className, text) {\n  const p = document.createElement(\"p\");\n  p.className = className;\n  p.textContent = text;\n  return p;\n}\n\nfunction showFilm(film) {\n  const title = document.createElement(\"h2\");\n  title.textContent = film.title;\n  title.addEventListener(\"mouseover\", () => {\n    if (box.querySelector(\".more\")) return;\n    box.append(paragraph(\"more\", `${film.starring} (${film.rate})`));\n  });\n  box.replaceChildren(paragraph(\"when\", `${film.date}, ${film.time}`), title);\n}\n\ndocument.getElementById(\"tv\").addEventListener(\"click\", () => {\n  fetch(\"zap.json\")\n    .then(response => {\n      if (!response.ok) throw new Error(response.status);\n      return response.json();\n    })\n    .then(films => showFilm(films[Math.floor(Math.random() * films.length)]))\n    .catch(() => { box.textContent = \"No signal\"; });\n});" },
  lock: [
      "html"
    ],
  files: { "zap.json": "[\n  { \"title\": \"The Green Hornet\", \"starring\": \"Jay Chou, Cameron Diaz\", \"rate\": \"AP\", \"date\": \"Friday 7 June 2024\", \"time\": \"09:20\" },\n  { \"title\": \"Apple Blossom\", \"starring\": \"Nari Nguyen, Nelli Szucs\", \"rate\": \"15\", \"date\": \"Friday 7 June 2024\", \"time\": \"11:15\" },\n  { \"title\": \"Nordic Comfort\", \"starring\": \"Nick Blakeley, Timothy Spall\", \"rate\": \"12\", \"date\": \"Friday 7 June 2024\", \"time\": \"13:10\" }\n]" },
  hints: [
      "Here the title is created again at each click, so its listener is added when it is created.",
      "Before adding the extra paragraph, check whether there is already one.",
      "For a missing file `fetch` does not fail by itself: check `response.ok`."
    ],
  explain: [
      "The function `showFilm(film)` has the film as a parameter, so the listener remembers the right one without a global variable.",
      "`mouseover` fires many times. Without the check, each pass of the mouse would add one more line."
    ],
  tests: [
      { name: "A click shows a film",
      code: "click(\"#tv\"); await wait(150); eq(text(\"#film .when\"), \"Monday, 20:00\", \"Date and time\"); eq(text(\"#film h2\"), \"Dune\", \"Title\"); eq($$(\"#film .more\").length, 0, \"Number of .more before the mouse is over the title\");",
      files: { "zap.json": "[{\"title\":\"Dune\",\"starring\":\"T. Chalamet\",\"rate\":\"12\",\"date\":\"Monday\",\"time\":\"20:00\"}]" } },
      { name: "The mouse over the title shows more, once",
      code: "click(\"#tv\"); await wait(150); for (let i = 0; i < 3; i++) { fire(\"#film h2\", \"mouseenter\"); fire(\"#film h2\", \"mouseover\"); } eq($$(\"#film .more\").map(x => x.textContent.trim()), [\"T. Chalamet (12)\"], \"Paragraphs .more\");",
      files: { "zap.json": "[{\"title\":\"Dune\",\"starring\":\"T. Chalamet\",\"rate\":\"12\",\"date\":\"Monday\",\"time\":\"20:00\"}]" } },
      { name: "A new click replaces the film, at random",
      code: "const s = new Set(); for (let i = 0; i < 16; i++) { click(\"#tv\"); await wait(50); s.add(text(\"#film h2\")); } await wait(60); eq([$$(\"#film h2\").length, $$(\"#film .when\").length], [1, 1], \"Number of titles and dates after many clicks\"); assert(s.size > 1, \"After 16 clicks it was always the same film.\");" },
      { name: "No file, no signal",
      code: "window.fetch = async () => new Response(\"Not Found\", { status: 404 }); click(\"#tv\"); await wait(100); eq(text(\"#film\"), \"No signal\", \"#film when the file is missing\");" }
    ] },
  { id: "e34-1",
  title: "A flag",
  lvl: 1,
  lesson: "l34",
  task: [
      "Draw the flag of Romania on the whole canvas (300 by 200): three vertical bands of the same width, in the colors `blue`, `yellow` and `red`, from left to right."
    ],
  starter: { html: "<canvas id=\"c\" width=\"300\" height=\"200\"></canvas>",
    js: "const ctx = document.getElementById(\"c\").getContext(\"2d\");" },
  solution: { html: "<canvas id=\"c\" width=\"300\" height=\"200\"></canvas>",
    js: "const ctx = document.getElementById(\"c\").getContext(\"2d\");\nctx.fillStyle = \"blue\";\nctx.fillRect(0, 0, 100, 200);\nctx.fillStyle = \"yellow\";\nctx.fillRect(100, 0, 100, 200);\nctx.fillStyle = \"red\";\nctx.fillRect(200, 0, 100, 200);" },
  lock: [
      "html"
    ],
  hints: [
      "Set the color before each rectangle.",
      "The last two numbers are the width and the height, not a corner."
    ],
  explain: [
      "The second band starts at x = 100 and is 100 wide. Writing `fillRect(100, 0, 200, 200)` would also cover the place of the red band; it looks right only because red is drawn later."
    ],
  tests: [
      { name: "The bands have the right colors",
      code: "const at = (x, y) => [...$(\"#c\").getContext(\"2d\").getImageData(x, y, 1, 1).data].slice(0, 4);\neq([at(50, 100), at(150, 100), at(250, 100)], [[0, 0, 255, 255], [255, 255, 0, 255], [255, 0, 0, 255]], \"Colors (red, green, blue, opacity) in the middle of the bands\");" },
      { name: "The bands fill the canvas and meet at 100 and 200",
      code: "const at = (x, y) => [...$(\"#c\").getContext(\"2d\").getImageData(x, y, 1, 1).data].join();\neq([at(2, 2), at(97, 197)], [\"0,0,255,255\", \"0,0,255,255\"], \"Corners of the blue band\"); eq([at(103, 2), at(197, 197)], [\"255,255,0,255\", \"255,255,0,255\"], \"Corners of the yellow band\"); eq([at(203, 2), at(297, 197)], [\"255,0,0,255\", \"255,0,0,255\"], \"Corners of the red band\");" }
    ] },
  { id: "e34-2",
  title: "The magic 8-ball",
  lvl: 2,
  lesson: "l34",
  src: "Official model, 6",
  task: [
      "Draw a magic 8-ball on the canvas of 200 by 200:",
      "- a black disc with the center in the middle of the canvas and the radius 90",
      "- over it a white disc with the same center and the radius 45",
      "- in the middle, the digit `8` in black, about 50 pixels high",
      "The rest of the canvas stays transparent."
    ],
  starter: { html: "<canvas id=\"ball\" width=\"200\" height=\"200\"></canvas>",
    js: "const ctx = document.getElementById(\"ball\").getContext(\"2d\");" },
  solution: { html: "<canvas id=\"ball\" width=\"200\" height=\"200\"></canvas>",
    js: "const ctx = document.getElementById(\"ball\").getContext(\"2d\");\n\nfunction disc(radius, color) {\n  ctx.beginPath();\n  ctx.arc(100, 100, radius, 0, 2 * Math.PI);\n  ctx.fillStyle = color;\n  ctx.fill();\n}\n\ndisc(90, \"black\");\ndisc(45, \"white\");\n\nctx.fillStyle = \"black\";\nctx.font = \"50px Arial\";\nctx.textAlign = \"center\";\nctx.textBaseline = \"middle\";\nctx.fillText(\"8\", 100, 100);" },
  lock: [
      "html"
    ],
  hints: [
      "A full circle: `arc(x, y, radius, 0, 2 * Math.PI)`.",
      "Call `beginPath()` before each disc, and draw the large one first.",
      "`textAlign = \"center\"` and `textBaseline = \"middle\"` put the text around the point."
    ],
  explain: [
      "The order of drawing decides what is on top. If the black disc came last, it would cover everything.",
      "If you forget `beginPath()` before the white disc, the black one becomes white too."
    ],
  tests: [
      { name: "The black disc",
      code: "const at = (x, y) => [...$(\"#ball\").getContext(\"2d\").getImageData(x, y, 1, 1).data].join();\n[[20, 100], [180, 100], [100, 20], [100, 180], [40, 60]].forEach(([x, y]) => eq(at(x, y), \"0,0,0,255\", `Pixel (${x}, ${y}) should be black. Color`)); eq([at(3, 3), at(196, 196), at(100, 5)], [\"0,0,0,0\", \"0,0,0,0\", \"0,0,0,0\"], \"Pixels outside the ball (transparent)\");" },
      { name: "The white disc",
      code: "const at = (x, y) => [...$(\"#ball\").getContext(\"2d\").getImageData(x, y, 1, 1).data].join();\n[[60, 100], [140, 100], [100, 60], [100, 140]].forEach(([x, y]) => eq(at(x, y), \"255,255,255,255\", `Pixel (${x}, ${y}) should be white. Color`)); eq([at(52, 100), at(100, 148)], [\"0,0,0,255\", \"0,0,0,255\"], \"Pixels just outside the white disc (black)\");" },
      { name: "The digit is in the middle",
      code: "const d = $(\"#ball\").getContext(\"2d\").getImageData(60, 60, 80, 80).data; let n = 0, sx = 0, sy = 0, lo = 80, hi = 0;\nfor (let y = 0; y < 80; y++) for (let x = 0; x < 80; x++) { if (Math.hypot(x - 40, y - 40) > 38) continue; if (d[(y * 80 + x) * 4] < 100) { n++; sx += x; sy += y; lo = Math.min(lo, y); hi = Math.max(hi, y); } }\nassert(n > 60, \"There is no black digit in the white disc.\"); near(sx / n + 60, 100, 6, \"Middle of the digit, horizontally\"); near(sy / n + 60, 100, 10, \"Middle of the digit, vertically\"); assert(hi - lo >= 22 && hi - lo <= 62, \"The digit is too small or too large.\");" }
    ] },
  { id: "e34-3",
  title: "The Black Lodge",
  lvl: 3,
  lesson: "l34",
  src: "Exam 28 January 2025, 9",
  task: [
      "Draw the Black Lodge from Twin Peaks on the canvas of 400 by 240, as in the exam:",
      "- the area above y = 120 is `red` (it may continue a little lower)",
      "- under it a white floor with black zigzag lines, at least 4 of them, one below the other; each goes across the whole width",
      "- each zigzag goes up and down with at least 8 pixels"
    ],
  starter: { html: "<canvas id=\"lodge\" width=\"400\" height=\"240\"></canvas>",
    js: "const ctx = document.getElementById(\"lodge\").getContext(\"2d\");" },
  solution: { html: "<canvas id=\"lodge\" width=\"400\" height=\"240\"></canvas>",
    js: "const ctx = document.getElementById(\"lodge\").getContext(\"2d\");\n\nctx.fillStyle = \"white\";\nctx.fillRect(0, 0, 400, 240);\nctx.fillStyle = \"red\";\nctx.fillRect(0, 0, 400, 135);\n\nctx.strokeStyle = \"black\";\nctx.lineWidth = 9;\nfor (let y = 145; y <= 245; y += 22) {\n  ctx.beginPath();\n  ctx.moveTo(0, y);\n  for (let x = 0; x < 400; x += 40) {\n    ctx.lineTo(x + 20, y - 14);\n    ctx.lineTo(x + 40, y);\n  }\n  ctx.stroke();\n}" },
  lock: [
      "html"
    ],
  hints: [
      "Two loops: the outer one for the lines (y), the inner one for the teeth (x).",
      "One tooth is two `lineTo`: half a step to the right and up, then half a step to the right and down.",
      "Transparent is not white. Fill the floor first."
    ],
  explain: [
      "The inner loop builds one long path, and one `stroke()` paints it. With `fill()` you would get black triangles instead of lines."
    ],
  tests: [
      { name: "The curtain is red",
      code: "const at = (x, y) => [...$(\"#lodge\").getContext(\"2d\").getImageData(x, y, 1, 1).data].join();\n[[5, 5], [200, 60], [395, 110], [30, 115]].forEach(([x, y]) => eq(at(x, y), \"255,0,0,255\", `Pixel (${x}, ${y}) should be red. Color`));" },
      { name: "The floor has black lines on white",
      code: "const d = $(\"#lodge\").getContext(\"2d\").getImageData(0, 0, 400, 240).data, px = (x, y) => { const i = (y * 400 + x) * 4; return d[i + 3] < 200 ? \"none\" : d[i] < 60 && d[i + 1] < 60 ? \"black\" : d[i] > 200 && d[i + 1] > 200 && d[i + 2] > 200 ? \"white\" : \"other\"; };\nfor (const x of [10, 105, 200, 290, 390]) { let runs = 0, white = 0, last = \"\"; for (let y = 120; y < 240; y++) { const c = px(x, y); if (c === \"black\" && last !== \"black\") runs++; if (c === \"white\") white++; if (c !== \"other\") last = c; } assert(runs >= 4, `At x = ${x} there are ${runs} black lines, at least 4 are needed.`); assert(white >= 15, `At x = ${x} there is almost no white between the lines.`); }" },
      { name: "The lines are zigzags",
      code: "const d = $(\"#lodge\").getContext(\"2d\").getImageData(0, 0, 400, 240).data, first = x => { for (let y = 120; y < 240; y++) { const i = (y * 400 + x) * 4; if (d[i + 3] > 200 && d[i] < 60 && d[i + 1] < 60) return y; } return 240; };\nconst ys = Array.from({ length: 380 }, (_, i) => first(i + 10)); assert(Math.max(...ys) - Math.min(...ys) >= 7, \"The first black line does not go up and down.\"); let turns = 0, dir = 0, ref = ys[0]; ys.forEach(y => { if (Math.abs(y - ref) >= 5) { const s = Math.sign(y - ref); if (s !== dir) turns++; dir = s; ref = y; } else if ((y - ref) * dir > 0) ref = y; }); assert(turns >= 4, \"The first black line has too few teeth.\");" }
    ] },
  { id: "e34-4",
  title: "Pac-Man",
  lvl: 2,
  lesson: "l34",
  task: [
      "Write the function `pacman(ctx, x, y, r, mouth)`. It draws a yellow (`yellow`) Pac-Man with the center in (x, y) and the radius r, looking to the right. The mouth is a missing slice: it opens `mouth` **degrees** above the horizontal line and the same below it.",
      "The given line draws one with a mouth of 40 degrees on each side."
    ],
  starter: { html: "<canvas id=\"c\" width=\"300\" height=\"200\"></canvas>",
    js: "const ctx = document.getElementById(\"c\").getContext(\"2d\");\n\nfunction pacman(ctx, x, y, r, mouth) {\n\n}\n\npacman(ctx, 100, 100, 80, 40);" },
  solution: { html: "<canvas id=\"c\" width=\"300\" height=\"200\"></canvas>",
    js: "const ctx = document.getElementById(\"c\").getContext(\"2d\");\n\nfunction pacman(ctx, x, y, r, mouth) {\n  const angle = mouth * Math.PI / 180;\n  ctx.beginPath();\n  ctx.moveTo(x, y);\n  ctx.arc(x, y, r, angle, 2 * Math.PI - angle);\n  ctx.closePath();\n  ctx.fillStyle = \"yellow\";\n  ctx.fill();\n}\n\npacman(ctx, 100, 100, 80, 40);" },
  lock: [
      "html"
    ],
  hints: [
      "From degrees to radians: `mouth * Math.PI / 180`.",
      "The arc starts below the mouth and goes clockwise the long way round.",
      "Start the path in the center, otherwise the mouth is closed by a straight line between the two ends."
    ],
  explain: [
      "Clockwise from `angle` to `2π - angle` is everything except the mouth.",
      "`moveTo(x, y)` puts the center in the path, so the shape is a slice. Without it, `fill()` joins the ends of the arc directly."
    ],
  tests: [
      { name: "The body is yellow and the mouth is open",
      code: "const at = (x, y) => [...$(\"#c\").getContext(\"2d\").getImageData(x, y, 1, 1).data].join(), p = (deg, r) => at(Math.round(100 + r * Math.cos(deg * Math.PI / 180)), Math.round(100 + r * Math.sin(deg * Math.PI / 180)));\n[50, 90, 180, 270, 310].forEach(a => eq(p(a, 60), \"255,255,0,255\", `Color at ${a} degrees`)); [0, 30, 330].forEach(a => eq(p(a, 60), \"0,0,0,0\", `Color in the mouth, at ${a} degrees`));" },
      { name: "The mouth goes to the center",
      code: "const at = (x, y) => [...$(\"#c\").getContext(\"2d\").getImageData(x, y, 1, 1).data].join(); eq(at(115, 100), \"0,0,0,0\", \"Color 15 pixels to the right of the center (in the mouth)\"); eq(at(85, 100), \"255,255,0,255\", \"Color 15 pixels to the left of the center\"); eq(at(188, 100), \"0,0,0,0\", \"Color outside the disc\");" },
      { name: "It works with other values",
      code: "const c = $(\"#c\").getContext(\"2d\"); c.clearRect(0, 0, 300, 200); pacman(c, 230, 60, 40, 10);\nconst p = (deg, r) => [...c.getImageData(Math.round(230 + r * Math.cos(deg * Math.PI / 180)), Math.round(60 + r * Math.sin(deg * Math.PI / 180)), 1, 1).data].join();\n[20, 180, 340].forEach(a => eq(p(a, 30), \"255,255,0,255\", `Color at ${a} degrees`)); eq(p(0, 30), \"0,0,0,0\", \"Color in the mouth\"); eq(p(180, 50), \"0,0,0,0\", \"Color outside the smaller disc\");" }
    ] },
  { id: "e34-5",
  title: "Start and stop a ball",
  lvl: 3,
  lesson: "l34",
  task: [
      "On the canvas there is a red ball with the radius 15, at the start with the center in (30, 50).",
      "- The key `p` (event `keydown`) starts it: it moves to the right, 1 to 3 pixels at each step. Use `setInterval` with 20 ms or `requestAnimationFrame`.",
      "- The key `f` stops it. `p` starts it again from the place where it stopped.",
      "- Pressing `p` twice must not make it faster. The ball leaves no trail.",
      "What happens at the right edge is up to you."
    ],
  starter: { html: "<canvas id=\"c\" width=\"600\" height=\"100\"></canvas>",
    js: "const canvas = document.getElementById(\"c\");\nconst ctx = canvas.getContext(\"2d\");\nlet x = 30;" },
  solution: { html: "<canvas id=\"c\" width=\"600\" height=\"100\"></canvas>",
    js: "const canvas = document.getElementById(\"c\");\nconst ctx = canvas.getContext(\"2d\");\nlet x = 30;\nlet timer = null;\n\nfunction draw() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  ctx.beginPath();\n  ctx.arc(x, 50, 15, 0, 2 * Math.PI);\n  ctx.fillStyle = \"red\";\n  ctx.fill();\n}\n\nfunction step() {\n  x += 2;\n  if (x > canvas.width + 15) x = -15;\n  draw();\n}\n\ndocument.addEventListener(\"keydown\", event => {\n  if (event.key === \"p\" && timer === null) {\n    timer = setInterval(step, 20);\n  }\n  if (event.key === \"f\") {\n    clearInterval(timer);\n    timer = null;\n  }\n});\n\ndraw();" },
  lock: [
      "html"
    ],
  hints: [
      "One function draws the ball at the current x; another one changes x and calls the first.",
      "Each `setInterval` starts a **new** timer. How do you know that one is already running?",
      "Do not forget to draw the ball once at the start."
    ],
  explain: [
      "`timer` has two roles: it is needed by `clearInterval`, and `null` means \"not running\". Without the check, two presses of `p` start two timers, and `f` stops only the last one.",
      "Without `clearRect` you would see a red line instead of a ball."
    ],
  tests: [
      { name: "The ball is there at the start",
      code: "const m = () => { const d = $(\"#c\").getContext(\"2d\").getImageData(0, 0, 600, 100).data; let n = 0, s = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 127) { n++; s += ((i - 3) / 4) % 600; } return { n, x: s / n }; };\nconst a = m(); near(a.n, 707, 60, \"Number of red pixels\"); near(a.x, 30, 1.5, \"Center of the ball\"); await wait(100); near(m().x, 30, 1.5, \"Center before the key p\");" },
      { name: "p moves it, f stops it",
      code: "const m = () => { const d = $(\"#c\").getContext(\"2d\").getImageData(0, 0, 600, 100).data; let n = 0, s = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 127) { n++; s += ((i - 3) / 4) % 600; } return { n, x: s / n }; };\nkey(\"p\"); await wait(400); const b = m(); assert(b.x > 34, \"The ball does not move to the right after p.\"); near(b.n, 707, 60, \"Number of red pixels (more means a trail)\");\nkey(\"f\"); await wait(60); const c = m(); await wait(200); near(m().x, c.x, 0.5, \"Position 200 ms after f\"); key(\"p\"); await wait(300); const e = m(); assert(e.x > c.x + 1, \"The ball does not start again after p.\");" },
      { name: "Pressing p twice does not make it faster",
      code: "let now = 0; const m = () => { const d = $(\"#c\").getContext(\"2d\").getImageData(0, 0, 600, 100).data; let n = 0, s = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 127) { n++; s += ((i - 3) / 4) % 600; } return s / n; };\nkey(\"p\"); key(\"p\"); key(\"p\"); await wait(200); key(\"f\"); await wait(60); const a = m(); await wait(250); near(m(), a, 0.5, \"Position after p, p, p and one f (one f must stop it)\");" }
    ] },
  { id: "e34-6",
  title: "A basketball game",
  lvl: 3,
  lesson: "l34",
  src: "Exam 27 January 2025, 9 to 11",
  task: [
      "Part 1. Draw a simple court on the canvas of 500 by 260: the whole surface `orange`, a white vertical line in the middle from top to bottom, 4 pixels wide, and a white circle (only the outline, 4 pixels wide) with the center in the middle and the radius 40.",
      "Part 2. A click on the court chooses a random game from `fibacup.json` (use `fetch`) and shows it: the codes of the teams in `#home` and `#guest` (fields `homecode`, `guestcode`), the date and the time in `#when`, for example `Sunday 16 February 2025, 20:00`.",
      "Part 3. When the mouse goes over a code (`mouseover` or `mouseenter`), `#country` shows the name of that country."
    ],
  starter: { html: "<canvas id=\"court\" width=\"500\" height=\"260\"></canvas>\n<p><b id=\"home\"></b> <b id=\"guest\"></b></p>\n<p id=\"when\"></p>\n<p id=\"country\"></p>",
    js: "const court = document.getElementById(\"court\");\nconst ctx = court.getContext(\"2d\");" },
  solution: { html: "<canvas id=\"court\" width=\"500\" height=\"260\"></canvas>\n<p><b id=\"home\"></b> <b id=\"guest\"></b></p>\n<p id=\"when\"></p>\n<p id=\"country\"></p>",
    js: "const court = document.getElementById(\"court\");\nconst ctx = court.getContext(\"2d\");\n\nctx.fillStyle = \"orange\";\nctx.fillRect(0, 0, 500, 260);\nctx.strokeStyle = \"white\";\nctx.lineWidth = 4;\nctx.beginPath();\nctx.moveTo(250, 0);\nctx.lineTo(250, 260);\nctx.stroke();\nctx.beginPath();\nctx.arc(250, 130, 40, 0, 2 * Math.PI);\nctx.stroke();\n\nconst home = document.getElementById(\"home\");\nconst guest = document.getElementById(\"guest\");\nconst country = document.getElementById(\"country\");\nlet game = null;\n\ncourt.addEventListener(\"click\", () => {\n  fetch(\"fibacup.json\")\n    .then(response => response.json())\n    .then(games => {\n      game = games[Math.floor(Math.random() * games.length)];\n      home.textContent = game.homecode;\n      guest.textContent = game.guestcode;\n      document.getElementById(\"when\").textContent = `${game.date}, ${game.time}`;\n      country.textContent = \"\";\n    });\n});\n\nhome.addEventListener(\"mouseover\", () => { if (game) country.textContent = game.home; });\nguest.addEventListener(\"mouseover\", () => { if (game) country.textContent = game.guest; });" },
  lock: [
      "html"
    ],
  files: { "fibacup.json": "[\n  { \"home\": \"Germany\", \"homecode\": \"GER\", \"guest\": \"Scotland\", \"guestcode\": \"SCO\", \"date\": \"Friday 14 February 2025\", \"time\": \"12:00\" },\n  { \"home\": \"Spain\", \"homecode\": \"ESP\", \"guest\": \"Croatia\", \"guestcode\": \"CRO\", \"date\": \"Saturday 15 February 2025\", \"time\": \"12:00\" },\n  { \"home\": \"Slovenia\", \"homecode\": \"SVN\", \"guest\": \"Denmark\", \"guestcode\": \"DEN\", \"date\": \"Sunday 16 February 2025\", \"time\": \"20:00\" }\n]" },
  hints: [
      "A new `beginPath()` for the line and another for the circle.",
      "Keep the chosen game in a variable that all the listeners can see.",
      "In the exam the codes are images of flags; everything else is the same."
    ],
  explain: [
      "If you use one path for the line and the circle, `arc` draws an extra straight line from the end of the first to the start of the circle.",
      "The listeners for the mouse are added once. They read the variable `game` at the moment of the event, so they always know the current game."
    ],
  tests: [
      { name: "The court is drawn",
      code: "const at = (x, y) => [...$(\"#court\").getContext(\"2d\").getImageData(x, y, 1, 1).data].join(); const o = \"255,165,0,255\", w = \"255,255,255,255\";\neq([at(5, 5), at(495, 255), at(230, 130), at(100, 200)], [o, o, o, o], \"Pixels on the floor (orange)\"); eq([at(250, 5), at(250, 130), at(250, 255)], [w, w, w], \"Pixels on the middle line (white)\"); eq([at(210, 130), at(289, 130)], [w, w], \"Pixels on the circle, left and right (white)\"); eq([at(240, 5), at(260, 250), at(275, 115)], [o, o, o], \"Pixels near the lines (orange)\");" },
      { name: "A click shows a game",
      code: "click(\"#court\"); await wait(150); eq([text(\"#home\"), text(\"#guest\"), text(\"#when\")], [\"ITA\", \"ALB\", \"Saturday, 16:00\"], \"home, guest, when\");",
      files: { "fibacup.json": "[{\"home\":\"Italy\",\"homecode\":\"ITA\",\"guest\":\"Albania\",\"guestcode\":\"ALB\",\"date\":\"Saturday\",\"time\":\"16:00\"}]" } },
      { name: "The mouse over a code shows the country",
      code: "click(\"#court\"); await wait(150); fire(\"#home\", \"mouseenter\"); fire(\"#home\", \"mouseover\"); eq(text(\"#country\"), \"Italy\", \"#country over the first code\"); fire(\"#guest\", \"mouseenter\"); fire(\"#guest\", \"mouseover\"); eq(text(\"#country\"), \"Albania\", \"#country over the second code\");",
      files: { "fibacup.json": "[{\"home\":\"Italy\",\"homecode\":\"ITA\",\"guest\":\"Albania\",\"guestcode\":\"ALB\",\"date\":\"Saturday\",\"time\":\"16:00\"}]" } },
      { name: "The choice is random and the teams belong together",
      code: "const s = new Set(); for (let i = 0; i < 16; i++) { click(\"#court\"); await wait(50); s.add(text(\"#home\") + \"-\" + text(\"#guest\")); } assert(s.size > 1, \"After 16 clicks it was always the same game.\"); [...s].forEach(x => assert([\"GER-SCO\", \"ESP-CRO\", \"SVN-DEN\"].includes(x), \"These teams do not play together: \" + x));" }
    ] },
  { id: "e35-1",
  title: "A traffic light",
  lvl: 1,
  lesson: "l35",
  task: [
      "Complete the drawing. The box is ready; add three circles with the radius 20 and the ids `top`, `middle` and `bottom`, colored `red`, `orange` and `green`. Their centers are in the middle of the box (x = 50), at the heights 35, 85 and 135."
    ],
  starter: { html: "<svg viewBox=\"0 0 100 170\" height=\"340\">\n  <rect x=\"20\" y=\"5\" width=\"60\" height=\"160\" rx=\"10\" fill=\"black\" />\n\n</svg>" },
  solution: { html: "<svg viewBox=\"0 0 100 170\" height=\"340\">\n  <rect x=\"20\" y=\"5\" width=\"60\" height=\"160\" rx=\"10\" fill=\"black\" />\n  <circle id=\"top\" cx=\"50\" cy=\"35\" r=\"20\" fill=\"red\" />\n  <circle id=\"middle\" cx=\"50\" cy=\"85\" r=\"20\" fill=\"orange\" />\n  <circle id=\"bottom\" cx=\"50\" cy=\"135\" r=\"20\" fill=\"green\" />\n</svg>" },
  hints: [
      "The center of a circle is given by `cx` and `cy`.",
      "Why must the circles come after the rectangle in the code?"
    ],
  explain: [
      "Shapes written later are drawn on top. Placed before the `rect`, the circles would be hidden under the box.",
      "All the numbers are in the coordinates of the `viewBox`; the real height is 340 pixels, so each unit is 2 pixels."
    ],
  tests: [
      { name: "The circles have the right color",
      code: "[\"top\", \"middle\", \"bottom\"].forEach((i, k) => { assert($(\"#\" + i), \"There is no element with the id \" + i + \".\"); eq(css(\"#\" + i, \"fill\"), rgb([\"red\", \"orange\", \"green\"][k]), \"fill of \" + i); });" },
      { name: "The circles have the right size and place",
      code: "const s = box(\"svg\"); [\"top\", \"middle\", \"bottom\"].forEach((i, k) => { const b = $(\"#\" + i).getBBox(); near(b.width, 40, 0.5, \"Diameter of \" + i); near(b.x + b.width / 2, 50, 0.5, \"x of the center of \" + i); near(b.y + b.height / 2, 35 + 50 * k, 0.5, \"y of the center of \" + i); });" },
      { name: "The circles are on top of the box",
      code: "[\"top\", \"middle\", \"bottom\"].forEach(i => assert($(\"rect\").compareDocumentPosition($(\"#\" + i)) & 4, `The circle ${i} is under the box.`));" }
    ] },
  { id: "e35-2",
  title: "The 8-ball in SVG",
  lvl: 2,
  lesson: "l35",
  src: "Official model, 6",
  task: [
      "Draw the magic 8-ball in the `svg` with the `viewBox` 0 0 200 200:",
      "- a black disc with the id `ball`, center (100, 100), radius 90",
      "- a white disc with the id `disc`, the same center, radius 45",
      "- the text `8`, centered horizontally with `text-anchor`, font size 50",
      "In CSS: when the mouse is over `#disc`, it becomes `gold`, gradually, in 0.3 seconds."
    ],
  starter: { html: "<svg viewBox=\"0 0 200 200\" width=\"200\">\n\n</svg>",
    css: "" },
  solution: { html: "<svg viewBox=\"0 0 200 200\" width=\"200\">\n  <circle id=\"ball\" cx=\"100\" cy=\"100\" r=\"90\" />\n  <circle id=\"disc\" cx=\"100\" cy=\"100\" r=\"45\" />\n  <text x=\"100\" y=\"118\" font-size=\"50\" text-anchor=\"middle\">8</text>\n</svg>",
    css: "#disc {\n  fill: white;\n  transition: fill 0.3s;\n}\n#disc:hover {\n  fill: gold;\n}\ntext {\n  pointer-events: none;\n}" },
  hints: [
      "Without `fill` a shape is black.",
      "The y of a text is its baseline, so it must be a little lower than the center.",
      "If you write `fill=\"white\"` in the HTML, a CSS rule can still change it. Attributes are weaker than any CSS rule."
    ],
  explain: [
      "The transition belongs to `#disc`, not to `#disc:hover`, so the change is gradual in both directions.",
      "`pointer-events: none` is an extra: when the mouse is exactly on the digit, the disc still feels it."
    ],
  tests: [
      { name: "The two discs",
      code: "const g = i => { assert($(\"#\" + i), \"There is no element with the id \" + i + \".\"); const b = $(\"#\" + i).getBBox(); return [b.x + b.width / 2, b.y + b.height / 2, b.width].map(Math.round); };\neq(g(\"ball\"), [100, 100, 180], \"Center x, center y and diameter of the ball\"); eq(g(\"disc\"), [100, 100, 90], \"Center x, center y and diameter of the white disc\"); eq([css(\"#ball\", \"fill\"), css(\"#disc\", \"fill\")], [rgb(\"black\"), rgb(\"white\")], \"Colors\");" },
      { name: "The digit is in the middle",
      code: "const t = $(\"svg text\"); assert(t, \"There is no text element.\"); eq(t.textContent.trim(), \"8\", \"Text\"); eq(css(t, \"text-anchor\"), \"middle\", \"text-anchor\"); eq(css(t, \"font-size\"), \"50px\", \"Font size\"); const b = t.getBBox(); near(b.x + b.width / 2, 100, 3, \"Middle of the text\"); const base = t.getStartPositionOfChar(0).y; assert(css(t, \"dominant-baseline\") !== \"auto\" || (base > 105 && base < 130), \"The digit is not in the middle vertically. Remember that y is the baseline.\");" },
      { name: "The disc changes with the mouse, gradually",
      code: "const r = [...document.styleSheets].flatMap(s => [...s.cssRules]).filter(x => /#disc[^ >+~]*:hover/.test(x.selectorText || \"\")).map(x => x.style.fill).find(Boolean); assert(r, \"There is no rule #disc:hover that sets fill.\"); eq(rgb(r), rgb(\"gold\"), \"fill in #disc:hover\"); eq(css(\"#disc\", \"transition-duration\"), \"0.3s\", \"Duration of the transition\"); assert(/fill|all/.test(css(\"#disc\", \"transition-property\")), \"The transition is not for fill.\");" }
    ] },
  { id: "e35-3",
  title: "The Black Lodge with polylines",
  lvl: 2,
  lesson: "l35",
  src: "Exam 28 January 2025, 9",
  task: [
      "Draw the Black Lodge in SVG, in the `viewBox` 0 0 400 200:",
      "- a `red` rectangle with the id `curtain`, over the whole width, from the top to y = 100",
      "- under it, on white, at least 3 black zigzag lines made with `polyline` or `path`, with `fill` set to `none` and a `stroke-width` of 8; each goes across the whole width, and they are at different heights"
    ],
  starter: { html: "<svg viewBox=\"0 0 400 200\" width=\"400\">\n\n</svg>" },
  solution: { html: "<svg viewBox=\"0 0 400 200\" width=\"400\">\n  <rect id=\"curtain\" width=\"400\" height=\"100\" fill=\"red\" />\n  <g fill=\"none\" stroke=\"black\" stroke-width=\"8\">\n    <polyline points=\"0,120 25,105 50,120 75,105 100,120 125,105 150,120 175,105 200,120 225,105 250,120 275,105 300,120 325,105 350,120 375,105 400,120\" />\n    <path d=\"M 0 145 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15\" />\n    <path d=\"M 0 170 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15 l 25 -15 l 25 15\" />\n  </g>\n</svg>" },
  hints: [
      "Write one line, then copy it and change only the start height.",
      "With small letters in `path`, the steps are relative: only `M 0 145` changes from one line to the next.",
      "The common attributes can stand on a group `<g>`."
    ],
  explain: [
      "Without `fill=\"none\"` the browser fills the area of each zigzag with black.",
      "Even shorter: write one line with an id and repeat it with `<use href=\"#line\" y=\"25\" />`. On a canvas, a loop does the same job."
    ],
  tests: [
      { name: "The curtain",
      code: "assert($(\"#curtain\"), \"There is no element with the id curtain.\"); const s = box(\"svg\"), b = box(\"#curtain\"); eq(css(\"#curtain\", \"fill\"), rgb(\"red\"), \"fill\"); near(b.width / s.width, 1, 0.01, \"Width of the curtain compared with the drawing\"); near(b.top - s.top, 0, 1, \"Top of the curtain\"); near(b.height / s.height, 0.5, 0.01, \"Height of the curtain compared with the drawing\");" },
      { name: "Three zigzags across the whole width",
      code: "const s = box(\"svg\"), z = $$(\"svg polyline, svg path\").filter(e => css(e, \"stroke\") === rgb(\"black\")); assert(z.length >= 3 || $$(\"svg use\").length, `There are ${z.length} black lines made with polyline or path, at least 3 are needed.`);\nz.forEach(e => { eq(css(e, \"fill\"), \"none\", \"fill of a line\"); eq(parseFloat(css(e, \"stroke-width\")), 8, \"stroke-width\"); const b = e.getBBox(); assert(b.width >= 380, \"A line does not go across the whole width.\"); assert(b.height >= 4 && b.height <= 60, \"A line does not look like a zigzag.\"); const n = e.getTotalLength(); assert(n > b.width + 10, \"A line is almost straight.\"); });" },
      { name: "They are at different heights, below the curtain",
      code: "const s = box(\"svg\"), t = [...$$(\"svg polyline, svg path\").filter(e => css(e, \"stroke\") === rgb(\"black\")), ...$$(\"svg use\")].map(e => Math.round(box(e).top - s.top)); assert(new Set(t).size >= 3, \"At least 3 lines must be at different heights.\"); assert(t.every(y => y >= 85), \"A line is drawn over the curtain.\");" }
    ] },
  { id: "e35-4",
  title: "You ask, the ball answers",
  lvl: 3,
  lesson: "l35",
  src: "Official model, 7",
  task: [
      "At each click on the ball (anywhere on the drawing), choose a random answer from `magic.json` with `fetch`. Each answer has a `text` and a field `bool` with the value `yes`, `no` or `maybe`.",
      "- The disc `#disc` becomes `green` for yes, `red` for no and `orange` for maybe.",
      "- The text appears in `#answer`, in the same color."
    ],
  starter: { html: "<svg id=\"ball\" viewBox=\"0 0 200 200\" width=\"200\" style=\"cursor: pointer\">\n  <circle cx=\"100\" cy=\"100\" r=\"95\" />\n  <circle id=\"disc\" cx=\"100\" cy=\"100\" r=\"48\" fill=\"white\" />\n  <text x=\"100\" y=\"120\" font-size=\"60\" text-anchor=\"middle\">8</text>\n</svg>\n<p id=\"answer\"></p>",
    js: "" },
  solution: { html: "<svg id=\"ball\" viewBox=\"0 0 200 200\" width=\"200\" style=\"cursor: pointer\">\n  <circle cx=\"100\" cy=\"100\" r=\"95\" />\n  <circle id=\"disc\" cx=\"100\" cy=\"100\" r=\"48\" fill=\"white\" />\n  <text x=\"100\" y=\"120\" font-size=\"60\" text-anchor=\"middle\">8</text>\n</svg>\n<p id=\"answer\"></p>",
    js: "const colors = { yes: \"green\", no: \"red\", maybe: \"orange\" };\nconst answer = document.getElementById(\"answer\");\n\ndocument.getElementById(\"ball\").addEventListener(\"click\", () => {\n  fetch(\"magic.json\")\n    .then(response => response.json())\n    .then(list => {\n      const item = list[Math.floor(Math.random() * list.length)];\n      const color = colors[item.bool];\n      document.getElementById(\"disc\").style.fill = color;\n      answer.textContent = item.text;\n      answer.style.color = color;\n    });\n});" },
  lock: [
      "html"
    ],
  files: { "magic.json": "[\n  { \"text\": \"It is certain.\", \"bool\": \"yes\" },\n  { \"text\": \"Without a doubt.\", \"bool\": \"yes\" },\n  { \"text\": \"Ask again later.\", \"bool\": \"maybe\" },\n  { \"text\": \"Cannot predict now.\", \"bool\": \"maybe\" },\n  { \"text\": \"My reply is no.\", \"bool\": \"no\" },\n  { \"text\": \"Don't count on it.\", \"bool\": \"no\" }\n]" },
  hints: [
      "The color of an SVG shape is `fill`: `disc.style.fill = \"green\"`. For the paragraph it is `color`.",
      "An object can turn `yes`, `no`, `maybe` into colors, without `if`.",
      "A listener on the `svg` hears the clicks on all the shapes inside."
    ],
  explain: [
      "The click on a circle bubbles up to the `svg`, so one listener is enough.",
      "On a canvas you would have to draw the disc and the digit again in the new color. Here you change one property."
    ],
  tests: [
      { name: "Yes is green",
      code: "click(\"#ball\"); await wait(150); eq(text(\"#answer\"), \"Yes.\", \"#answer\"); eq([css(\"#disc\", \"fill\"), css(\"#answer\", \"color\")], [rgb(\"green\"), rgb(\"green\")], \"Colors of the disc and of the text\");",
      files: { "magic.json": "[{\"text\":\"Yes.\",\"bool\":\"yes\"}]" } },
      { name: "No is red",
      code: "click(\"#disc\"); await wait(150); eq(text(\"#answer\"), \"Very doubtful.\", \"#answer after a click on the inner disc\"); eq([css(\"#disc\", \"fill\"), css(\"#answer\", \"color\")], [rgb(\"red\"), rgb(\"red\")], \"Colors of the disc and of the text\");",
      files: { "magic.json": "[{\"text\":\"Very doubtful.\",\"bool\":\"no\"}]" } },
      { name: "Maybe is orange",
      code: "click(\"#ball\"); await wait(150); eq([css(\"#disc\", \"fill\"), css(\"#answer\", \"color\")], [rgb(\"orange\"), rgb(\"orange\")], \"Colors of the disc and of the text\");",
      files: { "magic.json": "[{\"text\":\"Reply hazy.\",\"bool\":\"maybe\"}]" } },
      { name: "The choice is random",
      code: "const s = new Set(); for (let i = 0; i < 16; i++) { click(\"#ball\"); await wait(50); s.add(text(\"#answer\")); } assert(s.size > 1, \"After 16 clicks it was always the same answer.\");" }
    ] },
  { id: "e35-5",
  title: "A bar chart from an array",
  lvl: 3,
  lesson: "l35",
  task: [
      "Write the function `chart(values)`. It draws one `rect` for each number in the `svg` with the id `chart` (`viewBox` 0 0 200 100):",
      "- each bar is 20 wide; the first starts at x = 0, the second at x = 30, the third at x = 60 and so on",
      "- the height of a bar is its value, and all the bars **stand on the bottom** (y = 100)",
      "- bars of 50 or more have the class `high`",
      "Calling the function again replaces the old bars."
    ],
  starter: { html: "<svg id=\"chart\" viewBox=\"0 0 200 100\" width=\"400\"></svg>",
    css: "rect { fill: steelblue; }\n.high { fill: crimson; }",
    js: "function chart(values) {\n\n}\n\nchart([30, 80, 50, 10]);" },
  solution: { html: "<svg id=\"chart\" viewBox=\"0 0 200 100\" width=\"400\"></svg>",
    css: "rect { fill: steelblue; }\n.high { fill: crimson; }",
    js: "const NS = \"http://www.w3.org/2000/svg\";\n\nfunction chart(values) {\n  const svg = document.getElementById(\"chart\");\n  svg.replaceChildren();\n  values.forEach((value, i) => {\n    const bar = document.createElementNS(NS, \"rect\");\n    bar.setAttribute(\"x\", i * 30);\n    bar.setAttribute(\"y\", 100 - value);\n    bar.setAttribute(\"width\", 20);\n    bar.setAttribute(\"height\", value);\n    if (value >= 50) bar.classList.add(\"high\");\n    svg.append(bar);\n  });\n}\n\nchart([30, 80, 50, 10]);" },
  lock: [
      "html",
      "css"
    ],
  tab: "js",
  hints: [
      "SVG elements are created with `document.createElementNS(\"http://www.w3.org/2000/svg\", \"rect\")`.",
      "y grows down. Where is the top of a bar with the height 30 that ends at 100?",
      "`svg.replaceChildren()` removes everything inside."
    ],
  explain: [
      "A rectangle is given by its **top** left corner, so y is `100 - value`. With `y = 0` the bars would hang from the top.",
      "`createElement(\"rect\")` would give an unknown HTML element, and you would see nothing."
    ],
  tests: [
      { name: "There is one bar for each value",
      code: "eq($$(\"#chart rect\").length, 4, \"Number of bars\"); assert($$(\"#chart rect\").every(r => r instanceof SVGRectElement), \"The bars are not SVG elements. How were they created?\");" },
      { name: "Places and sizes",
      code: "eq($$(\"#chart rect\").map(r => { const b = r.getBBox(); return [b.x, b.width, b.height]; }), [[0, 20, 30], [30, 20, 80], [60, 20, 50], [90, 20, 10]], \"x, width and height of the bars\"); eq($$(\"#chart rect\").map(r => { const b = r.getBBox(); return b.y + b.height; }), [100, 100, 100, 100], \"Bottom of the bars\");" },
      { name: "The high bars have the class high",
      code: "eq($$(\"#chart rect\").map(r => r.classList.contains(\"high\")), [false, true, true, false], \"Class high for 30, 80, 50, 10\");" },
      { name: "A second call replaces the bars",
      code: "chart([70, 5]); eq($$(\"#chart rect\").map(r => r.getBBox().height), [70, 5], \"Heights after chart([70, 5])\");" }
    ] }
]);
