window.WEB_TITLES = window.WEB_TITLES || {};
window.WEB_NOTES = window.WEB_NOTES || {};
window.WEB_TITLES.c9 = Object.assign(window.WEB_TITLES.c9 || {}, {
  1: "Title: forms and storage",
  2: "What we learn today",
  3: "localStorage and sessionStorage",
  4: "Storage methods",
  5: "Demo: a click counter that survives reload",
  6: "Cookies",
  7: "Incognito",
  8: "The form element",
  9: "Demo: what is sent to the server",
  10: "Form controls and the form attribute",
  11: "label: two ways to connect it",
  12: "Marking a required field in the label",
  13: "fieldset and legend",
  14: "input and its type",
  15: "Text field and its attributes",
  16: "pattern: checking text with a regular expression",
  17: "password and hidden",
  18: "email",
  19: "search",
  20: "number",
  21: "range: a slider",
  22: "file",
  23: "radio: one choice",
  24: "checkbox: several choices",
  25: "color, date, time, week",
  26: "image, tel, url",
  27: "textarea: several lines",
  28: "select: a menu",
  29: "input submit and reset",
  30: "button and its types",
  31: "action, method, target",
  32: "Demo: the answer in an iframe",
  33: "Built-in form validation",
  34: "Is form validation reasonable?",
  35: "A form in JavaScript",
  36: "Demo: elements and length",
  37: "The value property",
  38: "submit and reset events",
  39: "Demo: sum of 1 to n on submit",
  40: "checked, and the elements of a fieldset",
  41: "Demo: a quiz with radio buttons",
  42: "input event: at every change",
  43: "change event: when the choice is final",
  44: "Demo: change on a text field",
  45: "Demo: change on a select",
  46: "Bad UI: birthday",
  47: "Bad UI: phone number on a slider",
  48: "Bad UI: third example",
  49: "Bad UI: credentials",
  50: "Bad UI: fifth example",
  51: "Bad UI: sixth example",
  52: "Bad UI: your turn",
  53: "Questions"
});
window.WEB_NOTES.c9 = Object.assign(window.WEB_NOTES.c9 || {}, {
  1: [
    "Lecture 9 has two parts: keeping small data in the browser (slides 3 to 7) and collecting data from the user with forms (slides 8 to 45)."
  ],
  2: [
    "By the end you should be able to keep a counter after a page reload, build a form with the right controls, and read and check its values in JavaScript.",
    "The last four exam papers all asked for the first one: \"save the number of ... in `localStorage` (or `sessionStorage`) and show it in a corner\"."
  ],
  3: [
    "**Web storage** is a small table of key and value pairs that the browser keeps for a site. Your variables disappear on reload, the storage does not.",
    "- `localStorage`: stays until somebody deletes it, even after the browser is closed.",
    "- `sessionStorage`: belongs to one tab. It survives a **reload** of that tab, and is gone when the tab is closed.",
    "    sessionStorage.setItem(\"seen\", \"yes\");",
    "    // reload the page: still \"yes\"; a new tab: null",
    "Keys and values are always strings. Each **origin** (protocol + host + port) has its own storage, so another site cannot read yours.",
    "! A common trap: \"sessionStorage is lost on refresh\" is false. It is lost when the tab closes."
  ],
  4: [
    "The five methods and `length` are the same for both storages.",
    "    localStorage.setItem(\"n\", 5);",
    "    localStorage.getItem(\"n\");     // \"5\", a string",
    "    localStorage.getItem(\"other\"); // null, not undefined",
    "    localStorage.getItem(\"n\") + 1; // \"51\", text is joined",
    "- `setItem` on an existing key replaces the value.",
    "- `removeItem(key)` deletes one entry, `clear()` deletes all of them.",
    "- `localStorage.newProp = value` is a shorter way to write `setItem(\"newProp\", value)`. Prefer the methods: a key such as `length` or `clear` would clash with the built-in names.",
    "! Convert before you calculate: `Number(localStorage.getItem(\"n\")) + 1`."
  ],
  5: [
    "Each click reads the old number, adds 1, saves it and shows it. After a reload the last line of `onload` shows the saved number again.",
    "- `Number(null)` is `0`, and `0` counts as false in `if (x)`. So the first click takes the `else` branch and stores `\"1\"`.",
    "- Because `Number(null)` is already `0`, the whole `if` can be one line:",
    "    let x = Number(localStorage.getItem(\"nrc\")) + 1;",
    "    localStorage.setItem(\"nrc\", x);",
    "- Before the first click the box is empty, not 0: `getItem` returns `null`, and putting `null` in `input.value` gives an empty text. `|| 0` fixes it.",
    "! The pattern \"read, convert, change, save, show\" is the exam's counter task. Learn it by heart."
  ],
  6: [
    "A **cookie** is also a small text saved in the browser for a site, but the browser **sends it to the server with every request** to that site. Web storage is never sent by itself.",
    "- Size: about 4 KB for one cookie, about 5 MB for `localStorage`.",
    "- A cookie can have an expiry date; `localStorage` cannot.",
    "- Typical use: the server recognises that you are logged in. Set with the `Set-Cookie` response header or `document.cookie`."
  ],
  7: [
    "In a private window the storage starts empty and is thrown away when the last private window is closed. That includes `localStorage`, which is otherwise permanent.",
    "Private mode hides your traces on this computer. The server and the network still see your visits."
  ],
  8: [
    "A **form** groups controls (text fields, checkboxes, buttons) whose values are sent together.",
    "- `action`: the address that receives the data.",
    "- `method`: how it is sent, `get` (default) or `post`.",
    "Forms may not be nested. The HTML reader ignores the inner `<form>` tag, so its fields join the outer form.",
    "A form may contain headings, paragraphs, lists and so on. Only the controls are sent."
  ],
  9: [
    "After filling in this form, the request body contains one `name=value` pair for each field, joined by `&`:",
    "    #norun",
    "    user_name=Ana&user_email=ana%40mail.com&user_message=Hello",
    "- The key is the `name` attribute, **not** the `id`. A field without `name` is not sent.",
    "- Special characters are encoded: `@` becomes `%40`, a space becomes `+`.",
    "- The slide says \"of type post\". That is true here because of `method=\"post\"`; the default is `get`.",
    "The `id` has a different job: it links the field to its label and to your CSS and JavaScript."
  ],
  10: [
    "The main controls are `<input>`, `<textarea>`, `<select>` and `<button>`. `<fieldset>` only groups them.",
    "A control can stand outside the form if its `form` attribute holds the **id** of the form:",
    "    #norun",
    "    <form id=\"myform\"> ... </form>",
    "    <button type=\"submit\" form=\"myform\">Submit</button>",
    "That button sends `myform` even though it is not inside it."
  ],
  11: [
    "A **label** is the text of a control. A click on it focuses the field, or ticks the checkbox or radio button. Screen readers read it aloud.",
    "- With `for`: its value is the `id` of the control.",
    "- By wrapping: the control sits inside the label, and then `for` is not needed.",
    "    #html",
    "    <label for=\"a\">Name</label> <input id=\"a\">",
    "    <label>Age <input></label>",
    "! `for` matches the **id**, never the `name`. This is a favourite multiple-choice trap."
  ],
  12: [
    "The star shows that the field must be filled in. The label contains a `<span>` with extra text for screen readers.",
    "Two remarks: the star alone checks nothing, so add the `required` attribute to the input. And one field may really have several labels: write two `<label>` elements with the same `for`.",
    "    #html",
    "    <label for=\"name\">Name *</label>",
    "    <input id=\"name\" name=\"user_name\" required>"
  ],
  13: [
    "`<fieldset>` draws a box around fields that belong together, and `<legend>`, its first child, is the title of the box.",
    "It is the natural wrapper for a group of radio buttons: the legend is the question, the labels are the answers.",
    "A bonus: `<fieldset disabled>` switches off all the controls inside, and disabled controls are not sent."
  ],
  14: [
    "`<input>` is a **void element**: it has no content and no closing tag. The `type` attribute decides what it becomes.",
    "If `type` is missing or unknown, you get a text field. So an old browser shows a plain text field for a new type."
  ],
  15: [
    "- `placeholder`: grey hint shown while the field is empty. It is not a value and is not sent as one.",
    "- `value`: the initial text. This one is sent.",
    "- `required`: the form cannot be sent while the field is empty.",
    "- `readonly`: cannot be edited, but **is** sent. `disabled`: cannot be edited and is **not** sent.",
    "- `size`: visible width in characters. `maxlength`: how many characters may be typed.",
    "! A placeholder does not replace a label: it disappears when you start typing."
  ],
  16: [
    "A **regular expression** describes the shape of a text. `[0-9]{13}` means exactly 13 digits; `[A-Z]{2}[0-9]{4}` means two capital letters and then 4 digits.",
    "- The **whole** value must match, as if the pattern stood between `^` and `$`.",
    "- It is checked when the form is sent, not at each key.",
    "- An empty field passes. Add `required` if it must be filled in.",
    "    #html",
    "    <form>",
    "      <input pattern=\"[A-Z]{2}[0-9]{4}\" title=\"like AB1234\" required>",
    "      <button>Check</button>",
    "    </form>",
    "The `title` text is shown in the error message, so use it to explain the format."
  ],
  17: [
    "- `password` shows dots, but the value itself is ordinary text. Without HTTPS it travels in clear, and with `get` it even ends up in the address bar.",
    "- `hidden` shows nothing and is sent with the form, for example the id of the product being edited.",
    "! Hidden does not mean secret: anybody can read and change it in the browser's developer tools.",
    "A `maxlength=\"8\"` on a password, as on the slide, is a bad idea in real life: longer passwords are safer."
  ],
  18: [
    "The browser refuses to send the form if the text does not look like an address: something, `@`, something.",
    "It checks only the **shape**. `a@b` passes, and nobody checks that the mailbox exists.",
    "`multiple` and `required` are **boolean attributes**: their presence means true, no value is needed."
  ],
  19: [
    "It behaves like a text field. The differences are visual: a small x to empty the field in some browsers, and on phones a \"search\" key on the keyboard."
  ],
  20: [
    "Accepts only numbers. With `min=\"1\" max=\"10\" step=\"2\"` the allowed values are 1, 3, 5, 7, 9: the steps are counted from `min`, so 10 is refused.",
    "    #html",
    "    <input type=\"number\" id=\"age\" value=\"7\">",
    "    #js",
    "    console.log(typeof age.value, age.value + 1);",
    "    console.log(age.valueAsNumber + 1);",
    "> string 71",
    "> 8",
    "! In JavaScript `.value` is still a **string**. Use `Number(age.value)`.",
    "`step=\"any\"` allows decimals; the default step 1 allows only whole numbers."
  ],
  21: [
    "A slider for a number where the exact value is less important. Defaults: `min` 0, `max` 100, `step` 1, starting in the middle.",
    "It does not show its number, so show it yourself with the `input` event, which fires while the slider moves:",
    "    #html",
    "    <input type=\"range\" id=\"r\" min=\"0\" max=\"2000\" step=\"50\">",
    "    <output id=\"o\"></output>",
    "    #js",
    "    r.oninput = () => { o.textContent = r.value; };",
    "Lab 9 asks for this (social credit), and so does the official model: the size of the dots comes from a range with the id `size`."
  ],
  22: [
    "Lets the user choose files. `accept=\"image/*\"` filters the choice, `multiple` allows several files.",
    "- To really send the file, the form needs `method=\"post\"` **and** `enctype=\"multipart/form-data\"`. Otherwise only the file name is sent.",
    "- In JavaScript the chosen files are in `input.files`.",
    "The slide's `accept=\"image/*;capture=camera\"` is an old syntax. Today `capture` is a separate attribute:",
    "    #norun",
    "    <input type=\"file\" accept=\"image/*\" capture=\"environment\">"
  ],
  23: [
    "Radio buttons with the **same `name`** form a group, and only one of the group can be selected.",
    "- Each one needs its own `value`: that is what is sent (`ingredient=chips`).",
    "- Each one needs its own `id`, because the labels point to it.",
    "- If none is selected, nothing is sent for the group.",
    "! Different names = different groups = all of them can be selected at once. This is the most common mistake with radio buttons."
  ],
  24: [
    "Every checkbox is independent. `checked` makes it ticked from the start.",
    "What is sent: a ticked box sends `name=value`, an unticked one sends **nothing at all**.",
    "Without a `value` attribute, a ticked box sends the word `on`: `cookie=on`.",
    "In JavaScript ask `box.checked` (true or false), not `box.value`: the value does not change when you tick the box."
  ],
  25: [
    "The browser shows a picker, but the value is a string in a fixed format, no matter how it looks on the screen:",
    "- `color`: `#rrggbb`, for example `#ff0000`. It always has a value; the default is black, `#000000`.",
    "- `date`: `2026-12-09`. `min` and `max` use the same format.",
    "- `time`: `14:30`. `week`: `2026-W50`.",
    "    #norun",
    "    <input type=\"date\" min=\"1800-01-01\" max=\"2026-12-09\" required>"
  ],
  26: [
    "- `image`: a picture that works as a submit button. It needs `src` and `alt`.",
    "- `tel`: no check, because phone numbers differ between countries. Its use is the number keyboard on phones; add a `pattern` for your format.",
    "- `url`: must be a full address with its scheme. `https://unibuc.ro` passes, `unibuc.ro` does not."
  ],
  27: [
    "Unlike `<input>`, it has a closing tag, and its initial text goes **between the tags**, not in a `value` attribute. In JavaScript you still use `.value`.",
    "Defaults: `cols` 20, `rows` 2.",
    "A correction: `resize=\"none\"` from the slide is not an HTML attribute and does nothing. Resizing is switched off in CSS:",
    "    #html",
    "    <textarea rows=\"3\" cols=\"30\">Hello</textarea>",
    "    #css",
    "    textarea { resize: none; }",
    "Do not leave spaces or new lines between the tags by mistake: they become part of the text."
  ],
  28: [
    "`<select>` has the `name`, each `<option>` has a `value`. Without a `value` attribute, the text of the option is sent.",
    "- The first option is selected by default, unless another one has `selected`.",
    "- `multiple` allows several choices. `<optgroup label=\"...\">` groups a long list.",
    "    #html",
    "    <select id=\"s\"><option value=\"r\">raisins</option><option value=\"c\" selected>choc chips</option></select>",
    "    #js",
    "    console.log(s.value, s.selectedIndex);",
    "> c 1",
    "Choose: 2 to 5 options, radio buttons (all visible); many options, a select."
  ],
  29: [
    "- `type=\"submit\"` sends the form; its `value` is the text on the button.",
    "- `type=\"reset\"` puts every field back to its **initial** value, the one in the HTML. That is not always empty.",
    "Reset buttons are rarely useful: people press them by mistake and lose what they wrote."
  ],
  30: [
    "The text of a `<button>` stands between its tags. So the slide's form is wrong: `<button ... value=\"Send Request\" />` shows an empty button, and `/>` does not close it.",
    "    #norun",
    "    <button type=\"submit\">Send</button>",
    "    <button type=\"reset\">Start again</button>",
    "    <button type=\"button\">Only JavaScript</button>",
    "- `type=\"button\"` does nothing by itself, inside a form or outside. You give it a click listener.",
    "! Inside a form the default type is **submit**. A forgotten `type=\"button\"` is why a page \"reloads by itself\" when you click."
  ],
  31: [
    "- `action`: who receives the data. Missing: the current page.",
    "- `method=\"get\"` (default): the data goes in the address, `/find?q=cat&page=2`. Good for searches: you can bookmark it.",
    "- `method=\"post\"`: the data goes in the body of the request. Good for changes, passwords, long texts and files.",
    "- `target`: where the answer is opened. `_self` (default) same tab, `_blank` new tab, or the `name` of an iframe.",
    "! Post hides the data from the address bar, but only HTTPS encrypts it."
  ],
  32: [
    "The form has `target=\"numeiframe\"` and the page has `<iframe name=\"numeiframe\">`, so the server's answer opens in the frame and the page with the form stays.",
    "The link is made by the iframe's **name**, not its id.",
    "There is a small mistake in the code: the last tag should be `</iframe>`, not a second `<iframe>`."
  ],
  33: [
    "**Validation** = checking the data before it is used. The browser can do much of it with attributes only:",
    "- `required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern`, and the types `email`, `url`, `number`.",
    "On submit, the browser stops at the first wrong field, shows a message, and **the `submit` event does not fire**.",
    "- CSS can show the state: `input:invalid { border-color: red; }`.",
    "- JavaScript can ask: `form.checkValidity()` returns true or false; `field.setCustomValidity(\"text\")` adds your own error.",
    "- `novalidate` on the form switches these checks off."
  ],
  34: [
    "Two questions hide here.",
    "1. Is it **enough**? No. Anyone can switch it off in the developer tools or send a request without your page. The server must check everything again. Validation in the browser only helps honest users to correct mistakes quickly.",
    "2. Is it **fair**? Rules that are too strict reject real people: names with one letter, spaces or `ș`, foreign phone numbers, addresses in other formats. Check only what you really need."
  ],
  35: [
    "`form.elements` is a collection of the controls of the form. You reach a control by position, by `name` or by `id`:",
    "    #norun",
    "    f.elements[0]",
    "    f.elements[\"user_name\"]",
    "    f.elements.user_name",
    "- `form.length` is the same as `form.elements.length`.",
    "- It includes buttons and fieldsets, but not labels, and not `<input type=\"image\">`.",
    "It is array-like: it has `length` and indexes, but no `map` or `filter`. Use `Array.from(f.elements)` for those."
  ],
  36: [
    "The length is 4, not 3: three inputs **and** the button. The `li` and `label` elements are not counted.",
    "`f.elements[2]` is the third control, the message field, so its value is `I love cookies!`.",
    "The script is inside a comment on the slide; remove `/*` and `*/` to run it."
  ],
  37: [
    "- Text field and textarea: what the user has written **now**. Always a string.",
    "- `<select>`: the value of the chosen option (the slide says \"for option\").",
    "- Radio and checkbox: the fixed value from the HTML. It says nothing about being ticked.",
    "- Buttons: the text or value from the HTML.",
    "    #html",
    "    <input id=\"t\" value=\"5\">",
    "    #js",
    "    t.value = \"9\";",
    "    console.log(t.value, t.getAttribute(\"value\"));",
    "> 9 5",
    "The property is the current value; the attribute keeps the initial one, and that is where reset returns."
  ],
  38: [
    "`submit` fires on the **form**, not on the button. It fires on a button click and also when you press Enter in a text field, so listen on the form.",
    "    #norun",
    "    form.addEventListener(\"submit\", event => {",
    "      event.preventDefault();   // do not leave the page",
    "      // read the fields, check them, show the result",
    "    });",
    "! Without `preventDefault()` the page is reloaded and everything your code has shown disappears.",
    "Calling `form.submit()` from code skips both the validation and the `submit` event. `form.requestSubmit()` acts like a real click."
  ],
  39: [
    "The function reads the text, converts it with `parseInt` and adds the numbers from 1 to n. For 4 the message is `Sum is 10`.",
    "It works only because `alert` stops everything. After the alert is closed the form is really sent and the page reloads. The better version starts with `event.preventDefault()`.",
    "Why `= mySum` and not `= mySum()`? With the parentheses the function would run at once, and its result (`undefined`) would be stored as the handler."
  ],
  40: [
    "`checked` is a boolean property of radio buttons and checkboxes. You can read it and also set it: `box.checked = true`.",
    "Finding the chosen radio button of a group is a one-line job in CSS:",
    "    #norun",
    "    const r = document.querySelector('input[name=\"ingredient\"]:checked');",
    "    if (r) console.log(r.value);   // null when nothing is chosen",
    "The property `fieldset.elements` gives only the controls inside that fieldset."
  ],
  41: [
    "The right answer has `value=\"1\"` and the wrong ones `value=\"0\"`, so the sum of the chosen values is the score.",
    "Why `fe[0]` and `fe[4]`? The elements are: 0 fieldset, 1 to 3 its radio buttons, 4 the second fieldset, 5 to 7 its radio buttons, 8 the button.",
    "Positions break when you add a field. Asking by name is safer:",
    "    #norun",
    "    form.elements.q1.value   // \"1\", \"0\", or \"\" when nothing is chosen",
    "Remember that the values are in the page, so a curious student can read the answers."
  ],
  42: [
    "`input` fires at **every** change of the value: each letter, each paste, each small move of a slider.",
    "Use it for live things: a letter counter, a filter for a list, the number next to a range."
  ],
  43: [
    "- Text field and textarea: when you leave the field (it loses **focus**) and the text is different.",
    "- Select, checkbox, radio: at once, when a new choice is made.",
    "Type \"abc\" and press Tab: `input` fires 3 times, `change` fires once.",
    "! Setting `field.value = \"x\"` from JavaScript fires neither of them."
  ],
  44: [
    "Type something: nothing happens. Click elsewhere or press Enter: the alert shows the text. That is `change`.",
    "Replace `onchange` with `oninput` and the alert comes after each letter."
  ],
  45: [
    "`obsel.selectedIndex` is the position of the chosen option and `options[...]` gives the option. The short way for the same thing is `obsel.value`.",
    "- The options have no `value` attribute, so the value is their text.",
    "- \"Good afternoon!\" is already selected at the start, so choosing it first fires no `change`. Pages often begin with an empty option, \"Choose...\", for this reason.",
    "- The code uses `obp` and `obsel` without `const`, which creates global variables. Always declare them."
  ],
  46: [
    "A video of a date picker where you scroll through all the days since 1970. `<input type=\"date\">` solves it."
  ],
  47: [
    "A phone number chosen with a slider. The right control is `<input type=\"tel\">`: a range is only for values where the exact number is not important."
  ],
  48: [
    "Another joke form. The lesson: use the standard control for each kind of data, because people already know it."
  ],
  49: [
    "A login form you control like a video game, with the arrow keys. Users expect Tab and Enter to work; do not break them."
  ],
  50: [
    "Another joke form. A good check of your own form: can you fill it in quickly using only the keyboard?"
  ],
  51: [
    "The last video of the series. Lab 9 links the article \"Sensible Forms\" with a list of rules for forms that people can fill in easily."
  ],
  52: [
    "A slide for discussion: which bad forms have you met?"
  ],
  53: [
    "End of the lecture. Check yourself: what is sent for an unticked checkbox, when does `change` fire, and what type does `getItem` return?"
  ]
});
window.WEB_TITLES.c10 = Object.assign(window.WEB_TITLES.c10 || {}, {
  17: "XML: section title",
  18: "What XML is",
  19: "Elements and character data",
  20: "The XML document is a tree",
  21: "XML syntax rules",
  22: "Entities: writing reserved characters",
  23: "Example: a bookstore",
  24: "Parsing XML",
  25: "The XML DOM",
  26: "DOMParser: from string to tree",
  27: "JSON: section title",
  28: "What JSON is",
  29: "JSON values",
  30: "JSON syntax rules",
  31: "JSON examples",
  32: "Reading properties",
  33: "for...in goes through the keys",
  34: "for...in and the values",
  35: "Nested objects",
  36: "Changing and deleting properties",
  37: "Arrays inside objects",
  38: "Going through an array",
  39: "stringify and parse",
  40: "Saving an array of objects",
  41: "Ajax: section title",
  42: "What Ajax is",
  43: "What Ajax is for",
  44: "The path of an Ajax request",
  45: "XMLHttpRequest",
  46: "Properties and methods of XMLHttpRequest",
  47: "open and send",
  48: "readyState",
  49: "status",
  50: "responseText and responseXML",
  51: "Example: showing a text file",
  52: "Reading an XML answer",
  53: "Example: an XML file",
  54: "Example: a JSON file",
  55: "Sending a form the classic way",
  56: "Sending a form as JSON",
  57: "Sending a form with FormData",
  58: "Async JavaScript: section title",
  59: "Synchronous and asynchronous",
  60: "Example: the loadend event",
  61: "Callbacks",
  62: "Producer, consumer, promise",
  63: "A promise is returned at once",
  64: "Creating a promise",
  65: "The executor function",
  66: "The three states",
  67: "Diagram: a chain of promises",
  68: "then, catch, finally",
  69: "The two arguments of then",
  70: "Demo: did you pass?",
  71: "fetch",
  72: "The Response object",
  73: "The old way: XMLHttpRequest",
  74: "The new way: fetch",
  75: "Sending a form with fetch",
  76: "Questions"
});
window.WEB_NOTES.c10 = Object.assign(window.WEB_NOTES.c10 || {}, {
  17: [
    "From here the lecture is about data and servers: two text formats (XML and JSON), then asking a server for data without reloading the page (Ajax), then promises and `fetch`."
  ],
  18: [
    "**XML** (Extensible Markup Language) looks like HTML, but **you invent the tags**. HTML says how to build a page; XML only says what each piece of data is.",
    "    #norun",
    "    <film><title>Alien</title><year>1979</year></film>",
    "It is plain text, so any program on any system can read it. Whole languages are built on it: SVG (drawings), MathML (formulas), XHTML (a strict HTML).",
    "An XML file does nothing by itself: some program must read it."
  ],
  19: [
    "- **Element**: opening tag, content, closing tag.",
    "- **Character data**: the text between the tags.",
    "Names are **case sensitive**: `<Film>` closed by `</film>` is an error. In HTML the same thing would work."
  ],
  20: [
    "The first line, the **declaration**, gives the version and the character encoding (UTF-8 covers every language).",
    "Then comes exactly one **root** element that contains everything else. The words parent, child and sibling mean the same as in the DOM.",
    "Two films side by side with nothing around them are not a valid document: wrap them in `<films>`."
  ],
  21: [
    "XML is strict. One mistake and the whole document is refused, while HTML repairs almost anything.",
    "- exactly one root element",
    "- every element is closed; an empty one may be written `<br/>`",
    "- correct nesting: `<a><b></b></a>`, never `<a><b></a></b>`",
    "- every attribute has a value **in quotes**, and an attribute name appears only once in a tag",
    "A document that respects these rules is called **well-formed**.",
    "An attribute holds one value. For a list of actors use several child elements, not one attribute."
  ],
  22: [
    "`<` would start a tag, so in text you write `&lt;`. In the same way `&` is written `&amp;`.",
    "    #norun",
    "    <rule>if a &lt; b &amp;&amp; b &lt; c</rule>",
    "XML has only these five named entities: `&lt;` `&gt;` `&amp;` `&quot;` `&apos;`. Others that you know from HTML, such as `&nbsp;`, are errors in plain XML."
  ],
  23: [
    "`bookstore` is the root and has two `book` children. `category` and `lang` are attributes; title, author, year and price are child elements.",
    "Careful: `//` is **not** a comment in XML. The words `// root element` would become text of the document. The right comment is `<\u0021-- root element -->`.",
    "Child element or attribute? Both work. Usual choice: data in elements, small facts about the data (language, category) in attributes."
  ],
  24: [
    "**Parsing** means reading a text and building a structure from it. Before parsing you have one long string; after it you have a tree of objects.",
    "The tool in the browser is `DOMParser`, shown two slides later."
  ],
  25: [
    "After parsing you use the same methods as for a web page: `getElementsByTagName`, `querySelector`, `children`, `getAttribute`, `textContent`.",
    "`nodeValue` of an **element** is `null`. The text is in a child node, a text node, which has its own `nodeValue`.",
    "Shorter: `element.textContent`."
  ],
  26: [
    "    const text = \"<book><title>Piranesi</title><year>2020</year></book>\";",
    "    const doc = new DOMParser().parseFromString(text, \"text/xml\");",
    "    console.log(doc.getElementsByTagName(\"title\")[0].childNodes[0].nodeValue);",
    "    console.log(doc.querySelector(\"year\").textContent);",
    "> Piranesi",
    "> 2020",
    "Read the long line step by step: all titles, the first one, its first child (the text node), the text of that node.",
    "Wrong XML does not throw an error. The result is a document that contains a `<parsererror>` element."
  ],
  27: [
    "JSON is the format you will meet in the exam: `quotes.json`, `fibacup.json`, `zap.json`, `magic.json`."
  ],
  28: [
    "**JSON** (JavaScript Object Notation) is a **text** format for data, copied from the way JavaScript writes objects and arrays. Python, Java, PHP and the others can all read it.",
    "Compared with XML it is shorter, has numbers and arrays built in, and becomes a JavaScript object in one call.",
    "! JSON is a string. An object in your program is not JSON until you turn it into text."
  ],
  29: [
    "There are six kinds of value: string, number, object, array, `true`/`false`, `null`. They can be nested as deep as you want.",
    "The example is an array with two objects, and each has a `pers` property that is an object again:",
    "    const data = [{ pers: { name: \"Klara\", age: 12 } }, { pers: { name: \"Josie\", age: 14 } }];",
    "    console.log(data[1].pers.name, data.length);",
    "> Josie 2",
    "Read such paths from left to right: item 1, its `pers`, its `name`."
  ],
  30: [
    "- Keys are always in **double** quotes. Strings too: single quotes are an error.",
    "- No comma after the last item, no comments.",
    "- No functions, no `undefined`, no dates (a date is saved as a string).",
    "    #norun",
    "    {name: \"Klara\"}       wrong, key without quotes",
    "    {'name': 'Klara'}     wrong, single quotes",
    "    {\"name\": \"Klara\",}    wrong, comma at the end",
    "    {\"name\": \"Klara\"}     right",
    "A JavaScript object accepts all four. That is the difference the exam likes."
  ],
  31: [
    "One example for each kind of value. `null` means \"there is no value here\"; it is different from the string `\"null\"` and from an empty string.",
    "Numbers are written without quotes: `\"age\": 12` is a number, `\"age\": \"12\"` is a string."
  ],
  32: [
    "Both forms read the same property. Square brackets are needed when the name is in a variable or is not a simple word:",
    "    const o = { \"key1\": 7, \"first name\": \"Klara\" };",
    "    const k = \"key1\";",
    "    console.log(o.key1, o[k], o.k, o[\"first name\"]);",
    "> 7 7 undefined Klara",
    "`o.k` looks for a property called \"k\", not for the value of the variable `k`.",
    "The slide calls it a JSON object. More exactly, once it is in a variable it is a normal JavaScript object."
  ],
  33: [
    "`for (x in obj)` gives the **names** of the properties, one after the other, as strings. So the paragraph shows child, age, robot.",
    "Declare the variable: `for (const x in myObj)`. Without `const` or `let` it becomes a global variable.",
    "The quotes around the keys do not matter in JavaScript: `{ \"age\": 12 }` and `{ age: 12 }` are the same object."
  ],
  34: [
    "The value is `myObj[x]`. Here `myObj.x` would be `undefined` each time, because there is no property named \"x\".",
    "    const o = { child: \"Klara\", age: 12 };",
    "    for (const x in o) console.log(x, o[x], o.x);",
    "    console.log(Object.values(o));",
    "> child Klara undefined",
    "> age 12 undefined",
    "> ['Klara', 12]"
  ],
  35: [
    "Go down one level with each dot: `myObj.components.motors`. Dots and brackets can be mixed.",
    "A small correction: the value is written `\"10\"` in the object, so you get the **string** \"10\", not the number 10. `myObj.components.motors + 1` is `\"101\"`.",
    "If a level is missing you get an error: `myObj.parts.motors` is a TypeError, because `myObj.parts` is `undefined`."
  ],
  36: [
    "Assigning to a property changes it, or creates it if it did not exist. `delete` removes the property together with its name.",
    "    const o = { a: 1, b: 2 };",
    "    delete o.a;",
    "    console.log(o, o.a, \"a\" in o);",
    "> { b: 2 } undefined false",
    "Setting a property to `undefined` is not the same: the name stays."
  ],
  37: [
    "Mixing objects and arrays is normal: `myObj.components[0]` is \"battery\". Indexes start from 0, so the last one is `components[components.length - 1]`.",
    "In the exam files the outside is an array and each item is an object, so the order is the other way: `data[0].quote`."
  ],
  38: [
    "Two loops with the same result here. For arrays prefer `for...of`, which gives the values directly:",
    "    const c = [\"battery\", \"motors\"];",
    "    for (const i in c) console.log(typeof i, c[i]);",
    "    for (const v of c) console.log(v);",
    "> string battery",
    "> string motors",
    "> battery",
    "> motors",
    "With `for...in` the index is a **string**: `i + 1` would be \"01\".",
    "The slide adds to `x` without giving it a start value. Begin with `let x = \"\";`, or the text starts with \"undefined\". It also calls the object `ob` instead of `myObj`."
  ],
  39: [
    "- `JSON.stringify(value)`: value to text.",
    "- `JSON.parse(text)`: text to value. Wrong text throws a `SyntaxError`.",
    "Storage keeps only strings, so an object must go through both:",
    "    localStorage.setItem(\"o\", { a: 1 });",
    "    console.log(localStorage.getItem(\"o\"));",
    "    localStorage.setItem(\"o\", JSON.stringify({ a: 1 }));",
    "    console.log(JSON.parse(localStorage.getItem(\"o\")).a);",
    "> [object Object]",
    "> 1",
    "! Forgetting `stringify` loses the data: only the text `[object Object]` is saved."
  ],
  40: [
    "The full trip: object, text, storage, text, object. `jo` is a **new copy**: it has the same content, but changing it does not change `o`.",
    "`stringify` leaves out properties that JSON cannot hold:",
    "    console.log(JSON.stringify({ a: undefined, f() {}, d: null, n: NaN }));",
    "> {\"d\":null,\"n\":null}",
    "On the first visit `getItem` returns `null`. `JSON.parse(null)` is `null` too, so write `JSON.parse(localStorage.getItem(\"list\")) || []`."
  ],
  41: [
    "Ajax = asking the server for data from JavaScript, while the page stays open."
  ],
  42: [
    "**Ajax** is not a language and not a library. It is a way of working: JavaScript asks the server for data and puts it into the page, without a full reload.",
    "The X stands for XML, but today the data is nearly always JSON.",
    "Examples: suggestions while you type in a search field, new messages in a chat, \"load more\" at the end of a list."
  ],
  43: [
    "Without Ajax, each request replaces the whole page. With it, only one part changes, and the user can go on scrolling and typing.",
    "The first tool for this was the object `XMLHttpRequest`. The modern one is `fetch` (slide 71). In your own code use `fetch`; learn to **read** the old one."
  ],
  44: [
    "1. An event happens (a click). 2. JavaScript sends a request. 3. The server prepares an answer. 4. JavaScript receives it and changes the page.",
    "Between steps 2 and 4 the page is not blocked: other code and other events run. That is what **asynchronous** means."
  ],
  45: [
    "One object of this type = one request. For several requests at the same time, create several objects.",
    "The name is misleading: it can bring any text, not only XML."
  ],
  46: [
    "The usual order is: create, set the handler, `open`, `send`.",
    "    #norun",
    "    const xhr = new XMLHttpRequest();",
    "    xhr.onload = () => { if (xhr.status === 200) show(JSON.parse(xhr.responseText)); };",
    "    xhr.open(\"GET\", \"quotes.json\");",
    "    xhr.send();",
    "`open` only prepares the request (method and address). Nothing travels until `send()`.",
    "`onload` is easier than `onreadystatechange`: it fires once, when the answer is complete."
  ],
  47: [
    "- GET: the data is in the address, `send()` has no argument.",
    "- POST: the data goes in the body, `send(data)`.",
    "The third argument of `open` is `true` by default (asynchronous). With `false` the page freezes until the answer comes; browsers warn that this is outdated. Do not use it.",
    "The address `localhost:3000` is a server on your own computer. In the exam you start one with `python3 -m http.server 5000`."
  ],
  48: [
    "The exact names: 0 UNSENT, 1 OPENED (`open` was called), 2 HEADERS_RECEIVED, 3 LOADING, 4 DONE.",
    "The slide's \"1. connection established\" is not precise: at state 1 nothing has been sent yet.",
    "The handler is called at **each** change, so it must check for 4 first:",
    "    #norun",
    "    xhr.onreadystatechange = () => {",
    "      if (xhr.readyState === 4 && xhr.status === 200) show(xhr.responseText);",
    "    };",
    "! 4 means \"finished\", not \"successful\". A 404 answer also reaches 4. Success is `status` 200."
  ],
  49: [
    "Groups of codes: 2xx success, 3xx moved, 4xx the request is wrong (404 not found, 403 forbidden), 5xx the server failed.",
    "If there was no answer at all (no network, server stopped), `status` is **0**."
  ],
  50: [
    "- `responseText`: always the raw text. For JSON you still have to call `JSON.parse`.",
    "- `responseXML`: a parsed document, ready for `getElementsByTagName`. It is `null` if the answer is not XML."
  ],
  51: [
    "Follow the order of events: click, `makeRequest`, `open`, `send`, and the function ends. **Later** the browser calls `alertContents` several times; only the call with `readyState` 4 does something.",
    "Notice `onreadystatechange = alertContents` without parentheses: we give the function, we do not call it.",
    "The check `if (!httpRequest)` is a leftover from very old browsers. `new` never gives a false value."
  ],
  52: [
    "`vpers[0].getAttribute('name')` is \"Klara\". Here the data is in attributes, so you use `getAttribute`; for data in child elements use `textContent`.",
    "    const s = '<persons><pers name=\"Klara\" age=\"12\"/><pers name=\"Josie\" age=\"14\"/></persons>';",
    "    const xml = new DOMParser().parseFromString(s, \"text/xml\");",
    "    for (const p of xml.getElementsByTagName(\"pers\")) console.log(p.getAttribute(\"name\"));",
    "> Klara",
    "> Josie"
  ],
  53: [
    "The same skeleton as for the text file. Only the part inside `status == 200` is different: it goes through the `pers` elements and builds one text.",
    "`test.xml` must be on the same server as the page. Opened directly from the disk (`file://`), the request is blocked, so start a local server."
  ],
  54: [
    "Again the same skeleton. `JSON.parse(responseText)` gives an array of products, and the loop joins `name` and `price`.",
    "With `fetch` the whole example is a few lines:",
    "    #norun",
    "    fetch(\"products.json\")",
    "      .then(r => r.json())",
    "      .then(data => {",
    "        for (const p of data) console.log(p.name, p.price);",
    "      });"
  ],
  55: [
    "No JavaScript: the browser sends the form and opens the answer as a new page, in a new tab because of `target=\"_blank\"`.",
    "There is no `method`, so it is GET: the address ends with `?fname=Klara&lname=Sun`."
  ],
  56: [
    "Three steps: stop the normal sending with `preventDefault()`, build an object from the fields, send it as JSON text.",
    "The header `Content-Type: application/json` tells the server how to read the body.",
    "The code has a mistake: it opens the request with `GET`. A GET request has **no body**, so the browser drops the data. It must be `open('POST', ...)`.",
    "`action=\"\"` means the address of the current page."
  ],
  57: [
    "`new FormData(form)` collects all the fields that have a `name`, files included. Send it as the body.",
    "Do **not** set the `Content-Type` header here: the browser writes it, together with a separator that only it knows.",
    "    #html",
    "    <form id=\"f\"><input name=\"city\" value=\"Cluj\"><input value=\"no name\"></form>",
    "    #js",
    "    const fd = new FormData(f);",
    "    console.log(fd.get(\"city\"), [...fd.keys()]);",
    "> Cluj ['city']"
  ],
  58: [
    "The part of the lecture with the most exam questions: in which order do things run?"
  ],
  59: [
    "**Synchronous**: each line waits for the one before. **Asynchronous**: you start something, go on, and a function of yours is called when the result is ready.",
    "    console.log(\"A\");",
    "    setTimeout(() => console.log(\"B\"), 0);",
    "    console.log(\"C\");",
    "> A",
    "> C",
    "> B",
    "JavaScript does one thing at a time. The callback waits until the running code has **finished**, even with a delay of 0."
  ],
  60: [
    "`loadend` fires once, when the request is over, **with or without success**. After a network failure the message is \"Finished with status:0\".",
    "To react only to complete answers use `load`, and for network failures `error`."
  ],
  61: [
    "A **callback** is a function you give to another function, which calls it at the right moment. You know many: the arguments of `addEventListener`, `setTimeout`, `forEach`.",
    "When each step needs the result of the one before, callbacks go inside callbacks, and the code moves further and further to the right. That is the \"pyramid of doom\".",
    "Promises make the steps flat again. You still write functions, but one after the other."
  ],
  62: [
    "A **promise** is an object that stands for a result that will come later. Think of the number you get when you order food: you do not have the food yet, but you can plan what to do when it is ready.",
    "- Producer: the kitchen, for example `fetch`.",
    "- Consumer: your function in `.then(...)`."
  ],
  63: [
    "The function returns immediately and gives you the promise, not the result:",
    "    const p = Promise.resolve(5);",
    "    console.log(p === 5, p instanceof Promise);",
    "    p.then(v => console.log(v));",
    "> false true",
    "> 5",
    "! The most common mistake: using `fetch(...)` as if it were the data. You get the value only inside `.then`, or with `await`."
  ],
  64: [
    "The function you pass receives two functions: call `resolve(value)` on success, `reject(error)` on failure.",
    "    const later = new Promise(resolve => setTimeout(() => resolve(\"done\"), 100));",
    "    later.then(v => console.log(v));",
    "> done",
    "A correction: the producer code itself runs **immediately and synchronously**. Only what it starts (timer, request) finishes later.",
    "You rarely need `new Promise`: `fetch` already returns one."
  ],
  65: [
    "The **executor** is the function given to `new Promise`. It runs at once, before the next line:",
    "    console.log(1);",
    "    new Promise(resolve => { console.log(2); resolve(); }).then(() => console.log(3));",
    "    console.log(4);",
    "> 1",
    "> 2",
    "> 4",
    "> 3",
    "! 2 comes before 4, but 3 comes after it. This is the classic order question."
  ],
  66: [
    "- **pending**: no result yet",
    "- **fulfilled**: `resolve` was called, there is a value",
    "- **rejected**: `reject` was called or an error was thrown, there is a reason",
    "Fulfilled and rejected are both called **settled**. A promise settles **once**; later calls are ignored:",
    "    new Promise((resolve, reject) => { resolve(\"first\"); reject(\"no\"); resolve(\"second\"); })",
    "      .then(v => console.log(v), e => console.log(\"error\", e));",
    "> first"
  ],
  67: [
    "Start on the left: a pending promise. If it is fulfilled, the function of `.then` runs; if it is rejected, the function of `.catch`.",
    "Both arrows go to a **new promise**. That is the secret of chains: `.then` and `.catch` always return a new promise, so you can write another `.then` after them."
  ],
  68: [
    "- `.then(f)`: on success. `.catch(g)`: on failure. `.finally(h)`: in both cases, for example to hide a \"Loading...\" text. The slide writes `.final`; the real name is `.finally`.",
    "What a function returns goes to the next `.then`:",
    "    Promise.resolve(2)",
    "      .then(v => v * 10)",
    "      .then(v => { console.log(v); })",
    "      .then(v => console.log(v));",
    "> 20",
    "> undefined",
    "The second function has braces and no `return`, so the third gets `undefined`."
  ],
  69: [
    "`.then(ok, fail)` accepts both functions. The usual style is `.then(ok).catch(fail)`.",
    "They are not identical: `fail` in `.then(ok, fail)` does **not** catch an error thrown by `ok`. A `.catch` at the end catches errors from every step before it.",
    "    Promise.resolve(1)",
    "      .then(() => { throw new Error(\"oops\"); }, () => console.log(\"same then\"))",
    "      .catch(e => console.log(\"catch:\", e.message));",
    "> catch: oops"
  ],
  70: [
    "After two seconds the promise is fulfilled for marks from 5 to 10 and rejected for 1 to 4. \"Waiting the answer...\" is printed first.",
    "On failure, `fail` runs and **throws** a new error. That rejects the promise returned by `.then`, so `.catch` prints it.",
    "What if `fail` only returned a text? Then the error would count as handled, and `.catch` would not run."
  ],
  71: [
    "`fetch(url)` sends a GET request and returns a promise. With a second argument you choose more:",
    "    #norun",
    "    fetch(\"/save\", {",
    "      method: \"POST\",",
    "      headers: { \"Content-Type\": \"application/json\" },",
    "      body: JSON.stringify({ name: \"Klara\" })",
    "    });",
    "The exam task is always the simple form: `fetch(\"quotes.json\")`."
  ],
  72: [
    "There are **two** waits. The first promise gives a `Response` as soon as the headers arrive. The body is read by `r.text()` or `r.json()`, and these return a promise again.",
    "    #norun",
    "    fetch(\"quotes.json\")",
    "      .then(r => r.json())",
    "      .then(data => console.log(data[0].quote));",
    "- `r.ok` is true for the codes 200 to 299, `r.status` is the number.",
    "! `fetch` is rejected only when there is no answer (no network, blocked). A **404 is still an answer**: the promise is fulfilled, and you must check `r.ok`."
  ],
  73: [
    "Shown for comparison with the next slide: the same request, with nested `if`s on `readyState` and `status`."
  ],
  74: [
    "The chain is flat, and `throw` inside `.then` jumps directly to `.catch`.",
    "- `status` is a number. `== '200'` works only because `==` converts; write `if (!r.ok) throw new Error(r.status);`.",
    "- This example shows only the status. For the data you would return `response.json()`."
  ],
  75: [
    "The same three steps as on slide 56, with the right method this time: POST, header, body as a JSON string.",
    "- `body: data` without `JSON.stringify` would send the text `[object Object]`.",
    "- There is no `.catch`, so a network error would only appear in the console.",
    "- `target=\"_blank\"` has no effect, because `preventDefault()` stopped the normal sending.",
    "A server on another address must also allow the request (this permission is called **CORS**), otherwise the browser blocks it."
  ],
  76: [
    "End of the lecture. Check yourself: what is printed first, a promise callback or a `setTimeout` with 0? (The promise callback.) And does a 404 reach `.catch`? (Not by itself.)"
  ]
});
window.WEB_TITLES.c11 = Object.assign(window.WEB_TITLES.c11 || {}, {
  1: "Title: canvas and SVG",
  2: "Canvas: section title",
  3: "The canvas element",
  4: "The rendering context",
  5: "Basic template",
  6: "First drawing: two squares",
  7: "Coordinates",
  8: "Rectangles and paths",
  9: "Three methods for rectangles",
  10: "Demo: rectangle, hole, outline",
  11: "Paths: the recipe",
  12: "Demo: a triangle",
  13: "Demo: a full and an outlined triangle",
  14: "Arcs",
  15: "Demo: twelve arcs",
  16: "Bézier curves",
  17: "Demo: a heart",
  18: "Path2D: a path in a variable",
  19: "Demo: Path2D",
  20: "Colors and transparency",
  21: "Line styles",
  22: "Demo: marching ants",
  23: "Gradients",
  24: "Demo: linear gradient",
  25: "Demo: radial gradient",
  26: "Patterns",
  27: "Demo: a pattern from an image",
  28: "Shadows",
  29: "Text",
  30: "Demo: text",
  31: "Images on the canvas",
  32: "save and restore",
  33: "Transforms",
  34: "Compositing",
  35: "Clipping",
  36: "Demo: stars in a circle",
  37: "The steps of a frame",
  38: "setInterval or requestAnimationFrame",
  39: "Demo: a clock",
  40: "Optimisations",
  41: "Questions"
});
window.WEB_NOTES.c11 = Object.assign(window.WEB_NOTES.c11 || {}, {
  1: [
    "Two ways to draw in a web page. The slides explain only the **canvas**; SVG appears in the title but has no slide of its own, although the exam lets you choose it (\"using canvas, SVG or CSS\"). The SVG lesson on this site fills the gap."
  ],
  2: [
    "Canvas: you draw with JavaScript, and the result is a picture made of pixels."
  ],
  3: [
    "In HTML it is only an empty rectangle. Everything on it is drawn by JavaScript.",
    "- Default size: 300 wide and 150 high.",
    "- Set the size with the **attributes** `width` and `height`, without `px`.",
    "- The text between the tags is shown only if the browser cannot show a canvas. The closing tag is required.",
    "! CSS `width` and `height` do not change the number of pixels: they **stretch** the picture, and circles may become ovals.",
    "Setting `canvas.width` from JavaScript, even to the same value, erases everything."
  ],
  4: [
    "You do not draw on the element itself, but with its **context**: an object with the drawing methods and the current settings (color, line width, font).",
    "    #norun",
    "    const canvas = document.getElementById(\"tutorial\");",
    "    const ctx = canvas.getContext(\"2d\");",
    "The argument is the text `\"2d\"`, with a small d. For another text such as `\"2D\"` you get `null`, and then `ctx.fillRect` is a TypeError."
  ],
  5: [
    "Every canvas program starts like this. The script waits for `load` so that the canvas already exists; a `<script>` at the end of the body or with `defer` does the same.",
    "The check `if (canvas.getContext)` was for very old browsers. You may leave it out today.",
    "The pink border comes from CSS: the canvas is a normal box on the page."
  ],
  6: [
    "Two squares of 50 by 50; the second starts at (30, 30), so it covers a corner of the first.",
    "- `fillStyle` is a setting: it holds for all later shapes until you change it. It does not repaint old ones.",
    "- `rgba(0, 0, 200, 0.5)` is half transparent, so in the common corner the colors mix.",
    "Order matters: what is drawn later lies on top."
  ],
  7: [
    "(0, 0) is the **top left** corner. x grows to the right and y grows **down**, not up as in mathematics.",
    "On a canvas of 300 by 150 the center is (150, 75) and the bottom right corner is (300, 150).",
    "Something drawn outside these limits is simply not visible; there is no error."
  ],
  8: [
    "Only rectangles have methods that draw at once. Every other shape (line, triangle, circle, heart) is a **path**: you describe it first, then paint it."
  ],
  9: [
    "- `fillRect(x, y, w, h)`: a full rectangle",
    "- `strokeRect(x, y, w, h)`: only the outline",
    "- `clearRect(x, y, w, h)`: erases, the pixels become transparent",
    "! The last two numbers are **width and height**, not the opposite corner. `fillRect(10, 10, 50, 50)` ends at (60, 60).",
    "`clearRect(0, 0, canvas.width, canvas.height)` empties the whole canvas and is the first line of any animation."
  ],
  10: [
    "A full square from 25 to 125, a hole from 45 to 105, and an outline from 50 to 100 inside the hole.",
    "In the hole you see the page behind the canvas: cleared pixels are transparent, not white."
  ],
  11: [
    "1. `beginPath()` forgets the old path. 2. `moveTo`, `lineTo`, `arc` describe the shape. 3. `stroke()` draws the line or `fill()` fills it.",
    "Until step 3 **nothing is visible**.",
    "`closePath()` draws a straight line back to the start. It is useful before `stroke()`; `fill()` closes the shape by itself.",
    "! Without `beginPath()`, the next `stroke()` or `fill()` paints the old shapes again, in the new color."
  ],
  12: [
    "`moveTo(75, 50)` lifts the pencil and puts it at the start. Two `lineTo` calls give two sides, and `fill()` adds the third by itself.",
    "Change `fill()` into `stroke()` and you see only two sides, because there is no `closePath()`."
  ],
  13: [
    "Two triangles, so `beginPath()` is called twice. The second uses `closePath()` because its outline must have three sides.",
    "Try deleting the second `beginPath()`: the first triangle gets an outline too."
  ],
  14: [
    "`arc(x, y, radius, start, end, counterclockwise)`: (x, y) is the **center**, unlike for rectangles.",
    "Angles are in **radians**: a full circle is `2 * Math.PI`, half a circle is `Math.PI`. From degrees: `deg * Math.PI / 180`.",
    "- Angle 0 points to the right. Because y goes down, `Math.PI / 2` points **down**.",
    "- The last argument may be missing; the default `false` means clockwise.",
    "    #norun",
    "    ctx.beginPath();",
    "    ctx.arc(100, 100, 40, 0, 2 * Math.PI);",
    "    ctx.fill();",
    "`arc(100, 100, 40, 0, 360)` also shows a full circle, but by accident: 360 radians is more than one turn."
  ],
  15: [
    "Two loops: `j` is the column, `i` the row. The end angle grows with the column: half a circle, three quarters, full.",
    "Rows 1 and 3 go clockwise and rows 2 and 4 counterclockwise. `i > 1` fills the last two rows and draws only outlines for the first two.",
    "`fill()` on an open arc joins its two ends with a straight line. To get a pie slice, start with `moveTo(center)`."
  ],
  16: [
    "A curve goes from the current point to an end point and is **pulled** towards control points that it normally does not touch.",
    "- `quadraticCurveTo`: one control point, one bend.",
    "- `bezierCurveTo`: two control points, so it can have the shape of an S.",
    "The end point is always the **last** pair of numbers. SVG paths have the same curves, with the letters Q and C."
  ],
  17: [
    "Six cubic curves, each starting where the last one ended. The numbers are found by trial or taken from a drawing program; nobody asks you to invent them in an exam."
  ],
  18: [
    "A `Path2D` object keeps a path, so you can paint the same shape many times: `ctx.fill(star)`, `ctx.stroke(star)`.",
    "It also accepts an SVG path text: `new Path2D(\"M10 10 h 80 v 80 h -80 Z\")`.",
    "`ctx.isPointInPath(path, x, y)` tells whether a point is inside. That is how you find out if a click hit a drawn shape."
  ],
  19: [
    "The path methods are called on the object (`rectangle.rect(...)`) and the painting methods on the context (`ctx.stroke(rectangle)`).",
    "No `beginPath()` is needed, because each object has its own path."
  ],
  20: [
    "`fillStyle` is for `fill...`, `strokeStyle` is for `stroke...`. Both take any CSS color as a string. The default is black.",
    "`globalAlpha = 0.5` makes **everything** drawn later half transparent, until you set it back to 1.",
    "A wrong color name gives no error: the assignment is ignored and the old color stays."
  ],
  21: [
    "- `lineWidth`: thickness, default 1. Half of it lies on each side of the path.",
    "- `lineCap`: the ends of a line: `butt` (default), `round`, `square`.",
    "- `lineJoin`: the corners: `miter` (default, sharp), `round`, `bevel` (cut).",
    "- `setLineDash([4, 2])`: 4 pixels of line, 2 of gap. `setLineDash([])` goes back to a full line.",
    "These are properties, so you write `ctx.lineWidth = 5`, not `ctx.lineWidth(5)`."
  ],
  22: [
    "The dashed square seems to move because each frame starts the pattern a little further (`lineDashOffset`), after erasing the canvas.",
    "`setTimeout(march, 20)` at the end of `march` calls the function again and again.",
    "Two remarks. The pattern is 6 long but the counter restarts after 16, so there is a tiny jump; restarting after 5 would be smooth. And `canvas` is never declared: it works only because the element has the id `canvas`."
  ],
  23: [
    "A **gradient** is a passage from one color to another. Three steps: create it, add colors with `addColorStop(position, color)` (position from 0 to 1), use it as `fillStyle`.",
    "- linear: along a line; radial: between two circles; conic: around a point.",
    "    #norun",
    "    const g = ctx.createLinearGradient(0, 0, 200, 0);",
    "    g.addColorStop(0, \"red\");",
    "    g.addColorStop(1, \"blue\");",
    "    ctx.fillStyle = g;"
  ],
  24: [
    "The line goes from (0, 0) to (0, 150), so the color changes from top to bottom, blue to white.",
    "The coordinates belong to the **canvas**, not to the shape you fill. The square starts at y = 10, so it does not start with the exact first color."
  ],
  25: [
    "The first circle (radius 10) is where the light green begins, the second (radius 30) is where it ends. The centers are a little different, so it looks like a ball with light on it.",
    "The last color has transparency 0, so outside the ball nothing is visible."
  ],
  26: [
    "`createPattern(image, \"repeat\")` fills a shape with copies of a picture, like `background-repeat` in CSS. The words are the same: `repeat`, `repeat-x`, `repeat-y`, `no-repeat`."
  ],
  27: [
    "The important part is `img.onload`: the picture arrives later, so the drawing code must wait for it. The same rule holds for `drawImage`."
  ],
  28: [
    "Set `shadowColor` and at least one of the others, and every later shape has a shadow. The default color is fully transparent, so no color means no shadow.",
    "Switch it off with `ctx.shadowColor = \"transparent\"`, or put the code between `save()` and `restore()`."
  ],
  29: [
    "`fillText(text, x, y)`: here y is the **baseline**, the line on which the letters stand. So `fillText(\"Hi\", 0, 0)` is almost completely above the canvas, invisible.",
    "- `font` is written as in CSS, with size **and** family: `\"30px Arial\"`. `\"30px\"` alone is ignored.",
    "- To center a text on a point:",
    "    #norun",
    "    ctx.textAlign = \"center\";",
    "    ctx.textBaseline = \"middle\";",
    "    ctx.fillText(\"8\", 100, 100);",
    "This is exactly what the 8-ball in the official model needs."
  ],
  30: [
    "With `textBaseline = \"hanging\"` the y coordinate is near the top of the letters, so the text hangs below y = 50."
  ],
  31: [
    "Wait for `load`, then draw. If you draw earlier, nothing appears and there is no error.",
    "- 3 arguments: position. 5 arguments: position and size. 9 arguments: first the piece cut from the picture (s = source), then where to put it (d = destination).",
    "The 9-argument form is used for games: many small pictures in one file (a sprite sheet)."
  ],
  32: [
    "`save()` remembers all the settings (colors, line width, font, transforms, clipping); `restore()` brings back the last saved ones.",
    "They work like a pile: the last saved is the first restored.",
    "! The **pixels are not saved**. `restore()` does not undo a drawing. The current path is not saved either.",
    "    #html",
    "    <canvas id=\"c\" width=\"100\" height=\"100\"></canvas>",
    "    #js",
    "    const ctx = c.getContext(\"2d\");",
    "    ctx.fillStyle = \"red\"; ctx.save();",
    "    ctx.fillStyle = \"blue\"; ctx.restore();",
    "    console.log(ctx.fillStyle);",
    "> #ff0000"
  ],
  33: [
    "They move the **coordinate system**, not what is already drawn. Everything drawn later uses the new system.",
    "- `translate(100, 50)`: the origin is now at (100, 50).",
    "- `rotate(angle)`: in radians, clockwise, around the **origin**.",
    "- `scale(2, 2)`: everything is twice as large, positions and line widths too.",
    "To rotate a shape around its own center: `translate` to the center, `rotate`, then draw it around (0, 0).",
    "Transforms add up, so put them between `save()` and `restore()`."
  ],
  34: [
    "It decides what happens where a new shape meets old pixels.",
    "- `source-over` (default): new on top. `destination-over`: new behind the old.",
    "- `source-in`: only the part of the new shape that lies over the old one. `destination-out`: the new shape works as an eraser.",
    "\"Source\" is the new shape, \"destination\" is what was there. You do not need the whole list, only this idea."
  ],
  35: [
    "After `ctx.clip()` only the part inside the path can be painted, like painting through a hole in a sheet of paper.",
    "To remove the limit, call `save()` before and `restore()` after.",
    "The words \"instead of closePath()\" on the slide mean: `clip()` closes the shape by itself, just like `fill()`."
  ],
  36: [
    "1. a black square; 2. the origin moves to its center; 3. a circle becomes the clipping path; 4. a gradient and 49 stars are drawn, but only what is inside the circle is seen.",
    "Notice `save()` and `restore()` around each star: without them each `translate` would add to the last one, and the stars would wander away."
  ],
  37: [
    "An animation is a series of pictures. For each one: **erase**, save the settings, draw at the new position, restore the settings.",
    "The canvas remembers no shapes, only pixels. You cannot move a circle: you erase it and draw another one. If you forget to erase, it leaves a trail."
  ],
  38: [
    "`requestAnimationFrame(f)` calls `f` **once**, before the next repaint of the screen (usually 60 times per second). To continue, `f` must ask again:",
    "    #norun",
    "    function step() {",
    "      // erase, move, draw",
    "      requestAnimationFrame(step);",
    "    }",
    "    requestAnimationFrame(step);",
    "- It is smoother than `setInterval` and stops in a hidden tab.",
    "- `setInterval` repeats by itself, at the pace you choose, and is enough for exam tasks. Keep its id for `clearInterval`.",
    "! `requestAnimationFrame(step())` with parentheses is wrong: it calls the function now."
  ],
  39: [
    "Worth reading slowly, because it uses everything: the origin moves to the center, `rotate(-Math.PI / 2)` makes angle 0 point up, and each hand is a line drawn after a rotation.",
    "- 12 hour marks: rotate `Math.PI / 6` (30 degrees) each time; 60 minute marks: `Math.PI / 30` (6 degrees).",
    "- Each hand is between its own `save()` and `restore()`.",
    "- The last line asks for the next frame, so the clock keeps moving."
  ],
  40: [
    "The slide has only a picture. The usual advice:",
    "- draw complicated things once on a second, hidden canvas and copy it with `drawImage`",
    "- use whole numbers for coordinates",
    "- put the background that never changes in another canvas, or in CSS, under the moving one",
    "- redraw only what changed, and use `requestAnimationFrame`"
  ],
  41: [
    "End of the lecture. Check yourself: where is (0, 0), what are the last two numbers of `fillRect`, in what unit are angles, and why do we call `beginPath()`?"
  ]
});
