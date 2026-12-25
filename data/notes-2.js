// Notes beside the slides: lecture 3 and slides 1-17 of lecture 4
window.WEB_TITLES = window.WEB_TITLES || {};
window.WEB_NOTES = window.WEB_NOTES || {};
window.WEB_TITLES.c3 = Object.assign(window.WEB_TITLES.c3 || {}, {
  1: "Lecture 3: CSS",
  2: "Metadata (section title)",
  3: "What goes inside head",
  4: "The base element",
  5: "Base element: example",
  6: "CSS (section title)",
  7: "CSS = Cascading Style Sheets",
  8: "Linking a style file",
  9: "The anatomy of a CSS rule",
  10: "CSS in a separate file (external)",
  11: "CSS in the same file (internal)",
  12: "CSS in line",
  13: "Style precedence",
  14: "Grouping selectors and inheritance",
  15: "Colours by name",
  16: "Colour game (interactive)",
  17: "Colours: rgb() and hexadecimal",
  18: "Colours: hsl()",
  19: "Transparent colours: rgba() and hsla()",
  20: "Units for sizes",
  21: "Selectors (section title)",
  22: "The universal selector *",
  23: "Selecting by type",
  24: "Selecting by id",
  25: "Selecting by class",
  26: "Combining classes",
  27: "Specificity: id beats class",
  28: "Same specificity: the last rule wins",
  29: "!important",
  30: "The value inherit",
  31: "Combining selectors",
  32: "The child combinator: example",
  33: "Selecting by attributes",
  34: "The CSS box model",
  35: "The four parts, and default values",
  36: "Width and height",
  37: "Border: width, style, colour",
  38: "Border: one property at a time, and rounded corners",
  39: "Padding and margin",
  40: "Flash quiz: three squares",
  41: "Flash quiz: only two divs",
  42: "Flash quiz: your turn",
  43: "Flash quiz: solution 1",
  44: "Flash quiz: solution 2",
  45: "Fonts",
  46: "Font size",
  47: "Custom fonts with @font-face",
  48: "Custom fonts: Google Fonts",
  49: "Formatting text",
  50: "Visibility",
  51: "Overflow",
  52: "Display: inline",
  53: "Display: block",
  54: "Display: inline-block",
  55: "Display: none",
  56: "Extra: the cascade and text encodings",
  57: "Questions?"
});
window.WEB_NOTES.c3 = Object.assign(window.WEB_NOTES.c3 || {}, {
  1: [
    "Lecture 3 has two halves: a short one about metadata (what goes in `<head>`), then the basics of CSS: rules, selectors, which rule wins, and the box model."
  ],
  2: [
    "Metadata means \"data about the data\". The page's text is in `<body>`. Facts about the page (its title, its encoding, its author, its style file) are in `<head>`."
  ],
  3: [
    "Nothing inside `<head>` is drawn in the page itself. The browser and search engines read it.",
    "- `<title>` is the text on the browser tab. It is the only one here that every page must have.",
    "- `<meta charset=\"utf-8\">` says how bytes become characters. Without it, letters like ș and ț may turn into garbage. Put it first.",
    "- `<meta name=\"...\" content=\"...\">` is a name and value pair: `author`, `description` (search engines may show it under your link), `keywords` (Google ignores it today).",
    "- `<link>` connects another file: `rel` says what the file is (`stylesheet`, `icon`), `href` says where it is.",
    "- `<style>` holds CSS written directly in the page. `<script>` holds or loads JavaScript.",
    "The slide writes `type=\"text/css\"` and `type=\"text/javascript\"`. Both are the defaults in HTML5, so you can leave them out.",
    "! CSS files use `<link ... href>`. JavaScript files use `<script src>`, and `<script>` needs its closing tag even when it is empty.",
    "One useful tag is missing on the slide. Phones need it for responsive pages:",
    "    #norun",
    "    #html",
    "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
  ],
  4: [
    "A relative URL such as `img/cat.jpg` has no server name. Normally the browser completes it with the address of the current page. `<base href=\"...\">` replaces that starting point.",
    "- Page: `https://site.ro/a/page.html`. Link: `b.html`. Result: `https://site.ro/a/b.html`.",
    "- The same page with `<base href=\"https://other.ro/x/\">`. Result: `https://other.ro/x/b.html`.",
    "- Absolute URLs (`https://...`) are not changed.",
    "- If there are several `<base>` tags, only the first `href` counts.",
    "Trap: `<base>` also changes links like `<a href=\"#top\">`. They now lead to the base address, not to a place on this page."
  ],
  5: [
    "The base here is `https://cs.unibuc.ro/~cechirita/tw/c3/`, so three addresses are completed with it:",
    "- `demo.css` becomes `https://cs.unibuc.ro/~cechirita/tw/c3/demo.css`",
    "- `secret/secret.html` becomes `.../tw/c3/secret/secret.html`",
    "- `baby-tapir.jpg` becomes `.../tw/c3/baby-tapir.jpg`",
    "`target=\"_blank\"` on the base makes every link of the page open in a new tab, unless the link has its own `target`.",
    "! The final `/` matters. With base `.../tw/c3` (no slash), `c3` counts as a file name and is dropped: `demo.css` would become `.../tw/demo.css`.",
    "Put `<base>` before any tag that uses a relative URL."
  ],
  6: [
    "From here on: how to give a page its look."
  ],
  7: [
    "HTML says **what** something is (a heading, a list). CSS says **how it looks** (colour, size, place on the page).",
    "- *Style sheet*: a list of rules about looks.",
    "- *Cascading*: several rules can apply to the same element, and there is a fixed procedure that picks the winner. Slides 13 and 27 to 29 show it.",
    "Why keep them apart? One CSS file can style a hundred pages. Change one line and all of them change."
  ],
  8: [
    "This is the normal way to add CSS: a separate file, linked in `<head>`.",
    "- `rel=\"stylesheet\"` is required. Without it the browser does not use the file as CSS.",
    "- `href` is the path of the file, relative to the HTML page (or to `<base>`).",
    "- `type=\"text/css\"` is optional.",
    "Traps: writing `src` instead of `href`, or putting `<style>` tags inside the `.css` file. The file must contain only CSS."
  ],
  9: [
    "A rule has a **selector** (which elements) and a block of **declarations** (what to change). Each declaration is `property: value;`.",
    "    #norun",
    "    #css",
    "    p {                 /* selector: every <p> */",
    "      color: pink;      /* declaration */",
    "      font-size: 12pt;",
    "    }",
    "- Use `:` between property and value, not `=`.",
    "- End each declaration with `;`. If you forget one, the browser glues it to the next line and **both** declarations are lost.",
    "- A property or value that the browser does not know is skipped silently. You get no error message.",
    "- Comments are written `/* ... */`. `//` is not a comment in CSS."
  ],
  10: [
    "The title is a joke from Dungeons & Dragons: the external file is \"lawful good\", the best behaved way.",
    "External CSS is shared by all pages, the browser downloads it once and keeps it, and the HTML stays clean. The course project asks for separate files."
  ],
  11: [
    "The rules sit in a `<style>` element in `<head>`. They work only for this page.",
    "Useful for one small page or a quick test. Bad for a site with many pages, because you would copy the same rules into each one."
  ],
  12: [
    "The `style` attribute holds declarations for this one element. There is no selector and there are no braces: the element is already known.",
    "    #norun",
    "    #html",
    "    <a style=\"color: red; font-size: 20px\" href=\"page.html\">chaotic evil</a>",
    "It beats the rules from files and from `<style>`, it cannot be reused, and it cannot contain `:hover` or media queries. That is why the slide calls it \"chaotic evil\".",
    "JavaScript's `el.style.color = \"red\"` writes exactly this attribute."
  ],
  13: [
    "From weakest to strongest: browser defaults, your CSS (files and `<style>`), inline styles.",
    "- Browser defaults are why an `h1` is big and bold and links are blue before you write anything.",
    "- A `<link>` and a `<style>` are equally strong. \"The last one wins\" is true **only when the two selectors are equally specific**. The slide leaves this out.",
    "    #norun",
    "    #html",
    "    <style> #a { color: red } </style>",
    "    <style> p  { color: blue } </style>",
    "    <p id=\"a\">red, although the blue rule comes later</p>",
    "! Full order: `!important` first, then inline, then specificity, then the later rule. Position in the file is only the last tie-breaker."
  ],
  14: [
    "A comma means \"and also\": `h1, h2 { color: red }` is the same as two separate rules.",
    "**Inheritance**: some properties pass from a parent to its descendants when no rule sets them on the descendant.",
    "- Inherited: things about text, such as `color`, `font-*`, `line-height`, `text-align`, `visibility`, `list-style`.",
    "- Not inherited: things about the box, such as `border`, `padding`, `margin`, `width`, `background-color`.",
    "Example: `body { color: gray }` greys all text. `body { border: 1px solid }` draws one border, not one around each paragraph.",
    "! An inherited value is weaker than **any** rule that selects the element directly, even `*`."
  ],
  15: [
    "`color` is for the text, `background-color` for the area behind it. There is no `text-color` or `font-color`.",
    "There are 148 names, and the exams use them: `Gold`, `DarkOrange`, `Crimson`, `Ivory`. Upper and lower case do not matter.",
    "The background covers content and padding, and it also goes under the border. The margin always stays transparent."
  ],
  16: [
    "In the live lecture this slide shows an online game: a colour appears and you guess its hexadecimal code. Good practice for the next slide."
  ],
  17: [
    "A screen mixes red, green and blue light. Each part goes from 0 (off) to 255 (full).",
    "- `rgb(255, 0, 0)` is red, `rgb(0, 0, 0)` black, `rgb(255, 255, 255)` white. Equal parts give a grey.",
    "- `#rrggbb` holds the same three numbers in base 16. `ff` = 255, `80` = 128, `00` = 0.",
    "- To convert `#ffa500`: `ff` = 255, `a5` = 10·16 + 5 = 165, `00` = 0, so `rgb(255, 165, 0)`, which is orange.",
    "- Short form: `#f0a` means `#ff00aa` (each digit is doubled).",
    "Trap: red + green light gives **yellow** (`#ffff00`), not brown. This is light, not paint."
  ],
  18: [
    "Easier for people: choose the shade, then how strong and how light.",
    "- Hue is an angle on the colour wheel: 0 red, 120 green, 240 blue, and 360 is red again.",
    "- Saturation: 0% is grey, 100% is the full colour.",
    "- Lightness: 0% is black, 50% is the pure colour, 100% is white, whatever the hue.",
    "    #norun",
    "    #css",
    "    a       { background-color: hsl(200, 80%, 50%); }",
    "    a:hover { background-color: hsl(200, 80%, 40%); } /* same colour, darker */"
  ],
  19: [
    "Alpha is the opacity: 0 = invisible, 1 = solid, 0.5 = half see-through. `rgba(0, 0, 0, 0.5)` is a half transparent black.",
    "Today `rgb()` and `hsl()` accept the alpha too, so `rgba` and `hsla` are just older names for the same thing.",
    "! `rgba()` makes only that colour transparent. The property `opacity: 0.5` makes the whole element transparent, with its text and children."
  ],
  20: [
    "- `px` is the usual fixed unit. 1in = 96px, 1pt = 1/72 in, so 12pt = 16px.",
    "- `em`: 1em = the font size of the element itself. In the `font-size` property, it means the font size of the **parent**.",
    "- `rem`: 1rem = the font size of `<html>`, normally 16px. It does not depend on parents.",
    "- `%`: a part of the parent's value. For `width`, `padding` and `margin` that is the parent's **width**, even for `padding-top`. In `font-size` it is the parent's font size.",
    "- `50vw` = half the window's width. `100vh` = the full window height.",
    "Example: the parent has 20px text and the child has `font-size: 2em; padding: 1em`. Text: 40px. Padding: 40px, not 20px, because it uses the child's new font size.",
    "! `0` needs no unit. Every other length does: `width: 200` is ignored."
  ],
  21: [
    "A selector is a pattern that says which elements get the style. The same patterns come back in JavaScript with `document.querySelector`."
  ],
  22: [
    "`*` matches every element, so on this page `html`, `body`, `h1`, `div` and each `p` get their own border.",
    "This is not inheritance: borders are not inherited. Every element is matched separately.",
    "Typical use at the top of a file:",
    "    #norun",
    "    #css",
    "    * { box-sizing: border-box; }",
    "Its specificity is zero, so any other selector beats it. But it still beats inherited values."
  ],
  23: [
    "A tag name without `<` and `>` selects all elements of that type, however deep. Here all three paragraphs turn pink, including the one in the `div`.",
    "Trap: `p` is a type, `.p` is a class, `#p` is an id. One missing dot and nothing matches."
  ],
  24: [
    "`#yellow` selects the element with `id=\"yellow\"`. In HTML you write the id without `#`.",
    "- An id may appear only once in a page.",
    "- `div#yellow` means \"a `div` that also has this id\". No space. With a space, `div #yellow` means \"the element `#yellow` somewhere inside a `div`\".",
    "The paragraph in the box looks yellow too, but it did not inherit the background. Its own background is transparent, so you see the `div` behind it."
  ],
  25: [
    "A class can be put on many elements, and one element can have many classes, separated by spaces: `class=\"card big\"`.",
    "So `.yellow` matches every element that has `yellow` **among** its classes, not only `class=\"yellow\"` exactly as the slide seems to say.",
    "In CSS write `.yellow` with a dot. In HTML write `class=\"yellow\"` without a dot."
  ],
  26: [
    "Work through the page element by element:",
    "- `div.a`: every rule starts with `p`, so nothing applies.",
    "- Paragraph 1 (`a b`): `p.a.b` gives a yellow background, `p.a, p.b` gives the border. Both `:not` rules fail.",
    "- Paragraph 2 (`a`): border and red text.",
    "- Paragraph 3 (`b`): border and cyan text.",
    "- Paragraph 4: no class, nothing.",
    "! `.a.b` (no space) = one element with both classes. `.a .b` (space) = a `b` inside an `a`. `.a, .b` (comma) = either one."
  ],
  27: [
    "Specificity is a score made of three numbers: (ids, classes, types).",
    "- `#rd` is (1,0,0) and `.blu` is (0,1,0).",
    "- Compare from left to right. 1 id against 0 ids: `#rd` wins, so the text is **red**, although `.blu` comes later.",
    "Attributes `[type]` and pseudo-classes `:hover` count as classes. Pseudo-elements `::before` count as types. `*`, `>`, `+`, `~` and the space count nothing.",
    "! It is not a base-10 number. Eleven classes (0,11,0) still lose to one id (1,0,0)."
  ],
  28: [
    "`.rd` and `.blu` are both (0,1,0), so the later rule wins: **cyan**.",
    "Trap: the order in the HTML attribute does not matter. `class=\"rd blu\"` and `class=\"blu rd\"` give the same result. Only the order of the rules in the CSS counts."
  ],
  29: [
    "A declaration with `!important` beats every normal one, even an inline style. Here `p` is the weakest selector, but the paragraph is **pink**.",
    "- It is written before the semicolon: `color: pink !important;`",
    "- It works on one declaration, not on the whole rule.",
    "- The slide says \"regardless of specificity\". That is true against normal declarations. Between two `!important` declarations, specificity and order decide again.",
    "Use it rarely. The usual way to beat an `!important` is another `!important`, and the file soon becomes hard to change."
  ],
  30: [
    "`inherit` means \"take the value my parent has\". The slide says some properties accept it. In fact **every** property does, including those that normally do not inherit, such as `border`.",
    "- Paragraph outside the `div`: `p` gives cyan.",
    "- Paragraph in the `div`: `div>p` is (0,0,2) and beats `p` (0,0,1). Its value is `inherit`, so it takes red from the `div`.",
    "Typical use: links have their own browser colour, so they ignore the colour of the text around them.",
    "    #norun",
    "    #css",
    "    a { color: inherit; }"
  ],
  31: [
    "- `E F` (space): F anywhere inside E, at any depth.",
    "- `E > F`: F directly inside E, one level.",
    "- `E + F`: the one F that comes **right after** E, with the same parent.",
    "- `E ~ F`: every F after E, with the same parent.",
    "Read a selector from right to left. The last part is what gets styled: `ul > li a` styles the links.",
    "    #css",
    "    h2 + p { color: crimson; }",
    "    h2 ~ p { font-weight: bold; }",
    "    #html",
    "    <p>before: nothing</p>",
    "    <h2>Title</h2>",
    "    <p>right after: crimson and bold</p>",
    "    <p>later: only bold</p>",
    "! `+` and `~` only look forward. They never select an element that comes before E."
  ],
  32: [
    "`div > p` needs the `div` to be the **direct** parent.",
    "- Paragraphs 1 and 2: the parent is the `div`. Yellow.",
    "- Paragraph 3: the parent is `aside`, the `div` is only a grandparent. Not yellow.",
    "- Paragraphs 4 and 5: they are outside. Not yellow.",
    "With `div p` (a space), paragraph 3 would be yellow too. This is a favourite exam difference."
  ],
  33: [
    "- `[title]`: has the attribute, any value.",
    "- `[type=\"text\"]`: the value is exactly this.",
    "- `[class~=\"big\"]`: the value is a list of words separated by spaces and one of them is `big`. Same idea as `.big`.",
    "- `[href*=\"wiki\"]`: the value contains these letters anywhere.",
    "Two more that the slide leaves out: `[href^=\"https\"]` = starts with, `[src$=\".png\"]` = ends with.",
    "Example: with `alt=\"concatenate\"`, `[alt*=\"cat\"]` matches but `[alt~=\"cat\"]` does not, because `cat` is not a separate word.",
    "An attribute selector counts as much as a class: (0,1,0)."
  ],
  34: [
    "Every element is a rectangle made of four layers. From inside to outside: **content**, **padding**, **border**, **margin**.",
    "- Padding is space inside the border. It shows the element's background.",
    "- Margin is space outside the border. It is always transparent and keeps other elements away.",
    "Remember a picture on a wall: the photo is the content, the white card around it is the padding, the frame is the border, and the wall space up to the next picture is the margin.",
    "To see it: right-click an element, Inspect, and look for the box diagram next to the styles."
  ],
  35: [
    "Browser defaults that surprise beginners:",
    "- `body` has a margin of 8px. That is the white strip around every new page.",
    "- `p`, `h1` to `h6` and `ul` have margins above and below.",
    "- `ul` and `ol` also have `padding-left: 40px`. The bullets live there.",
    "- A `div` has no margin, padding or border. An empty one has height 0, so you do not see it.",
    "Many style sheets start with a reset:",
    "    #norun",
    "    #css",
    "    * { margin: 0; padding: 0; }"
  ],
  36: [
    "By default `width` and `height` set only the **content**. Padding and border are added outside it:",
    "    #norun",
    "    #css",
    "    div { width: 200px; padding: 20px; border: 5px solid; }",
    "    /* visible width: 200 + 2*20 + 2*5 = 250px */",
    "With `box-sizing: border-box`, the 200px include padding and border, and the content shrinks to 150px.",
    "- `max-width: 600px` = never wider, but it may be narrower on a small screen. `min-width` is the opposite. If they conflict, `min-width` wins.",
    "- `height: 50%` works only if the parent has a height of its own. Otherwise it acts like `auto`."
  ],
  37: [
    "`border: 3px dashed indigo;` sets all four sides. The three values can be in any order.",
    "! The **style** is the only required part. `border: 3px red;` draws nothing, because the default style is `none`.",
    "If you leave out the width you get `medium` (3px). If you leave out the colour you get the text colour.",
    "Past exams ask for a dotted border (\"punctat\") in every layout task, so know `dotted` and `dashed` well."
  ],
  38: [
    "You can set only one part or one side: `border-color`, `border-top`, `border-left-color`.",
    "Order trap: `border: 1px solid red` resets all sides. Write the general rule first and the exception (`border-left-color: blue`) after it.",
    "`border-radius` rounds the corners of the **border**. The comment on the slide says \"margins\", which is a translation slip.",
    "- `border-radius: 50%` on a square makes a circle. On a rectangle it makes an ellipse.",
    "- It also works without a visible border, because it cuts the background."
  ],
  39: [
    "With four values, go clockwise from the top: **top, right, bottom, left**.",
    "- 1 value: all sides.",
    "- 2 values: top and bottom, then left and right. `margin: 0 auto` centres a block that has a width.",
    "- 3 values: top, left and right, bottom.",
    "So `margin: 15px 20% 15px 10%` is top 15px, right 20%, bottom 15px, left 10%. A percentage is taken from the parent's width.",
    "! Margins may be negative, paddings may not. Vertical margins of neighbouring blocks **collapse**: 30px next to 20px gives 30px, not 50px. Paddings never collapse."
  ],
  40: [
    "Try it before you turn the page. Yellow is 150, then a blue strip of 25 on each side, then a pink strip of 25 on each side.",
    "Check the sum: 150 + 2·25 + 2·25 = 250."
  ],
  41: [
    "There are three colours but only two elements. So one of the strips must be a padding, a border or a margin.",
    "Which layers can show a colour? The border has its own. The padding shows the element's own background. The margin shows the **parent's** background."
  ],
  42: [
    "Hint: pick `height` and `width` for the content first, then see what is left for the strips. There is more than one good answer, and the next two slides show two."
  ],
  43: [
    "- Big square: content 200, padding 25 on each side: 200 + 50 = 250. The pink padding is the outer strip.",
    "- Small square: content 150, border 25 on each side: 150 + 50 = 200. It fills the content of the big one exactly.",
    "So pink = padding of the big square, blue = border of the small one, yellow = background of the small one."
  ],
  44: [
    "- Big square: content 200 with a blue background, plus a pink border of 25: 250 in total.",
    "- Small square: 150 with a margin of 25 on each side: 200. Through its transparent margin you see the blue background of the parent.",
    "Why does the margin not slip out of the parent here? Because the parent has a border. Without a border or a padding, the top margin of a first child collapses with the parent's margin, and the whole big square would move down."
  ],
  45: [
    "- `font-family` is a wish list. The browser takes the first font that is installed. End with a generic name (`serif`, `sans-serif`, `monospace`) so there is always an answer.",
    "- Names with spaces go in quotes: `\"Times New Roman\"`.",
    "- `font-weight` is how thick the letters are: 400 = `normal`, 700 = `bold`.",
    "- `font-style: italic` slants the letters.",
    "Trap: bold is `font-weight`, italic is `font-style`. `font-style: bold` does nothing."
  ],
  46: [
    "The slide says \"1em = current font size\". For `font-size` itself this means the size inherited from the **parent**.",
    "So nested `em` values multiply:",
    "    #css",
    "    div { font-size: 20px; }",
    "    span { font-size: 1.5em; }",
    "    #html",
    "    <div>20px <span>30px <span>45px</span></span></div>",
    "With `1.5rem`, both spans would be 24px (1.5 · 16), whatever the nesting. In `font-size`, `150%` is the same as `1.5em`."
  ],
  47: [
    "`@font-face` gives a name to a font file. After that you use the name in `font-family` like any other font.",
    "    #norun",
    "    #css",
    "    @font-face {",
    "      font-family: \"Pixel\";",
    "      src: url(\"pixel.woff2\");",
    "    }",
    "    h1 { font-family: \"Pixel\", monospace; }",
    "- `src` is a path relative to the CSS file. `.woff2` is the format made for the web.",
    "- `@font-face` alone changes nothing. You still need a rule that uses the font.",
    "- Keep a fallback font in case the file does not load."
  ],
  48: [
    "Roboto is a free font from Google Fonts (the \"Mr. Roboto\" song is the joke). The site gives you a `<link>` to paste into `<head>`. That CSS file contains the `@font-face` rules for you.",
    "You still have to write `font-family: \"Roboto\", sans-serif;` in your own CSS."
  ],
  49: [
    "- `text-align` moves the **text inside** a block. It does not move the block itself. To centre a block, use `margin: 0 auto` and a width.",
    "- `text-decoration: none` removes the line under links.",
    "- `text-shadow: -2px 5px 2px gray` = 2px to the left, 5px down, blur 2px, grey.",
    "- `text-indent` moves only the first line of a paragraph.",
    "- `text-transform: capitalize` makes the first letter of each word big. The HTML text itself does not change.",
    "- `line-height: 1.5` (no unit) is the safest form: every child uses 1.5 times **its own** font size. `150%` and `1.5em` pass on a size already computed in px."
  ],
  50: [
    "`visibility: hidden` makes the element invisible, but its place stays empty on the page. A hidden element cannot be clicked.",
    "- `visibility` is inherited, but a child can set `visibility: visible` and appear inside a hidden parent.",
    "- `opacity: 0` also keeps the place, but the element can still be clicked.",
    "! Compare with `display: none` on slide 55, where the place disappears too. This difference is a classic question."
  ],
  51: [
    "What happens to content that is bigger than its box, for example a long text in `height: 50px`?",
    "- `visible` (default): it spills out over whatever is below.",
    "- `hidden`: the rest is cut off, with no scrollbar.",
    "- `scroll`: scrollbars, even if they are not needed.",
    "- `auto` (not on the slide): scrollbars only when needed. Usually this is the one you want.",
    "It applies to child elements as well as text. You normally see its effect only when the box has a limited height or width."
  ],
  52: [
    "Inline elements flow in a line of text, like words: `span`, `a`, `b`, `em`.",
    "- `width` and `height` are ignored. The box is as big as its content.",
    "- Left and right margin and padding work.",
    "- Top and bottom margin do nothing. Top and bottom padding are painted, but they do not push the other lines away.",
    "Trap: \"my `span` ignores `width: 200px`\". Give it `display: inline-block` or `block`."
  ],
  53: [
    "A block starts on a new line and, without a `width`, takes the whole width of its parent. Examples: `div`, `p`, `h1`, `ul`, `section`.",
    "All box-model properties work. The height follows the content.",
    "Even with `width: 100px`, the next element still goes under it, not beside it."
  ],
  54: [
    "A mix of both: it sits in the line like a word, and it accepts `width`, `height` and all margins like a block. Good for buttons and menu items. `button` and `input` already behave like this.",
    "Trap: a space or a new line between two inline-block elements in the HTML shows as a gap of about 4px. Two boxes of `width: 50%` therefore do not fit on one line."
  ],
  55: [
    "The element is not drawn and takes **no space**: the others move up as if it did not exist. Its children disappear too, and no child can bring itself back.",
    "It is still in the DOM (the tree of elements that JavaScript works with), so a script can find it and show it again.",
    "- `display: none`: no place on the page.",
    "- `visibility: hidden`: an empty place stays."
  ],
  56: [
    "ASCII has 128 characters: English letters, digits, signs. UTF-8 covers all languages and emoji, with 1 to 4 bytes for each character, and the first 128 are the same as ASCII. UTF-16 uses 2 or 4 bytes.",
    "For web pages the answer is UTF-8: save the file as UTF-8 and write `<meta charset=\"utf-8\">`."
  ],
  57: [
    "The end of lecture 3, with an ASCII-art tapir."
  ]
});
window.WEB_TITLES.c4 = Object.assign(window.WEB_TITLES.c4 || {}, {
  1: "Lecture 4: CSS, part 2",
  2: "Pseudo-classes (section title)",
  3: "What is a pseudo-class?",
  4: "Common pseudo-classes",
  5: ":link and :visited",
  6: ":hover and :active",
  7: ":not()",
  8: ":first-child and :last-child",
  9: ":first-child with a descendant",
  10: ":first-of-type, :nth-of-type, :nth-child",
  11: "nth-of-type: example",
  12: "nth-of-type against nth-child",
  13: "Pseudo-elements (section title)",
  14: "Pseudo-elements",
  15: "Pseudo-elements: example",
  16: "CSS variables",
  17: "Defining and using variables"
});
window.WEB_NOTES.c4 = Object.assign(window.WEB_NOTES.c4 || {}, {
  1: [
    "Lecture 4 continues CSS. Slides 1 to 17 finish the selectors (pseudo-classes, pseudo-elements) and add variables. After that comes layout."
  ],
  2: [
    "\"Pseudo\" means \"not real\": these work like classes, but you never write them in the HTML. The browser decides which elements have them."
  ],
  3: [
    "A pseudo-class picks elements by their **state** (the mouse is over it, the link was visited) or by their **position** (first child, every second child).",
    "    #norun",
    "    #css",
    "    button:hover { background-color: gold; }",
    "    li:first-child { font-weight: bold; }",
    "- One colon, with no space before it. `p:hover` = a paragraph under the mouse. `p :hover` = any element **inside** a paragraph that is under the mouse.",
    "- It counts as a class in specificity: `p:hover` is (0,1,1)."
  ],
  4: [
    "- `:link` and `:visited` only fit links that have an `href`.",
    "- `:hover`: the mouse is over it. Works on any element.",
    "- `:active`: it is being pressed, from mouse down until mouse up. Also on any element, not only links as the slide says. The 2025 exams ask for it (\"while the mouse is held down\").",
    "- `:not(x)`: the elements that do **not** match x.",
    "Also worth knowing: `:focus` (the input you are typing in), `:checked`, `:disabled`.",
    "! Order for links: `:link`, `:visited`, `:hover`, `:active` (LoVe HAte). They are equally specific, so the last matching one wins. If `:hover` came after `:active`, you would never see the `:active` colour, because a pressed link is also hovered."
  ],
  5: [
    "`a` is (0,0,1) and `a:link` is (0,1,1), so the plain `a` rule loses and no link is white here.",
    "An `<a>` without `href` is not a link. It would match neither `:link` nor `:visited`, and it would stay white.",
    "**Privacy limit:** in `:visited` browsers accept only colours (`color`, `background-color`, border colours and a few more). Otherwise a page could find out which sites you visited. So the line `text-decoration: none` in `a:visited` has no effect. The underline is missing because of the `a:link` rule."
  ],
  6: [
    "- `p:hover`: red and underlined only while the mouse is on the paragraph. When it leaves, the old style comes back by itself. No JavaScript is needed.",
    "- `a:active`: yellow only while the button is held down.",
    "This is exactly the pattern of the exam task \"when the mouse is held on the circle, the background turns Crimson\":",
    "    #norun",
    "    #css",
    "    #circle:active { background-color: Crimson; color: Crimson; }",
    "A child under the mouse makes its parents hovered too. So `.card:hover h2 { ... }` styles the title when the mouse is anywhere on the card."
  ],
  7: [
    "`p:not(.foo)` = paragraphs that do not have the class `foo`. The first one is red, the second stays white.",
    "In exams: \"all the divs except the circle\" is `.container div:not(#circle)`.",
    "- The brackets hold a selector, so the dot or `#` is needed: `:not(foo)` would mean \"not a `<foo>` tag\".",
    "- `:not` itself adds nothing to specificity, but what is inside does: `p:not(.foo)` is (0,1,1), `div:not(#c)` is (1,0,1)."
  ],
  8: [
    "The parent is what counts. Here `body` has three children: p1, p2 and the `div`.",
    "- Paragraph 1: first child of `body`. Red.",
    "- Paragraph 2: it is the last *paragraph* of `body`, but the last *child* is the `div`. It stays white.",
    "- Paragraph 3: first child of the `div`. Red.",
    "- Paragraph 4: last child of the `div`. Cyan.",
    "! `p:first-child` does not mean \"the first child of `p`\". It means \"a `p` that is the first child of its parent\"."
  ],
  9: [
    "Where you put `:first-child` changes everything:",
    "- `p:first-child b`: all `b` inside a paragraph that is a first child. Red: eats, shoots, leaves in the first paragraph. Nothing in the second one.",
    "- `p b:first-child` (the rule in the comment): the `b` that is the first child of its paragraph. Red: \"eats\" in the first, \"shoots\" in the second.",
    "In the second paragraph, \"shoots\" is a first child although there is text before it. Plain text is not an element, so it does not count."
  ],
  10: [
    "Children are counted from 1.",
    "- `p:nth-child(3)`: count **all** the children. Is number 3 a `p`? If not, nothing is selected.",
    "- `p:nth-of-type(3)`: count **only** the `p` children, and take the third.",
    "- `p:first-of-type`: the first `p` among its brothers and sisters.",
    "For a formula, replace n with 0, 1, 2, 3...",
    "- `2n` or `even`: 2, 4, 6. `2n+1` or `odd`: 1, 3, 5.",
    "- `3n+1`: 1, 4, 7. `n+4`: from the 4th to the end. `-n+3`: the first three.",
    "! The counting starts again in every parent."
  ],
  11: [
    "All three rules are (0,1,1), so if two of them match, the later one wins.",
    "- 1, 3, 5, 7: odd. Cyan.",
    "- 2: red.",
    "- 4 and 8: `4n+0` gives 0, 4, 8. Pink. (There is no child 0.)",
    "- 6: no rule matches except `p`. White.",
    "What if the first rule was `p:nth-of-type(4)`? Paragraph 4 would still be pink, because `4n` comes later."
  ],
  12: [
    "The children of `body`: 1 = the `div`, 2 = paragraph 1, 3 = paragraph 2, 4 = paragraph 3, and so on.",
    "- `p:nth-of-type(3)`: the third `p`: \"paragraph 3\". Red.",
    "- `p:nth-child(3)`: child number 3, which is a `p`: \"paragraph 2\". Cyan.",
    "Remove the `div`, and both rules hit \"paragraph 3\". Then the later rule wins: cyan.",
    "! Count on paper: write the number of each child next to the tag, then a second number for each type."
  ],
  13: [
    "Pseudo-classes choose whole elements. Pseudo-elements style a **part** of an element, or add a new part to it."
  ],
  14: [
    "Two colons `::` for pseudo-elements, one colon `:` for pseudo-classes. (Old code writes `:before`, and browsers still accept it.)",
    "- `::first-letter` and `::first-line` style a piece of the text. They work on blocks, not on inline elements.",
    "- `::before` and `::after` add a new box **inside** the element, before or after its content. The slide says \"before/after an HTML element\", which is not exact.",
    "    #norun",
    "    #css",
    "    .price::after { content: \" lei\"; }",
    "! Without `content` there is no `::before` or `::after` at all. For an empty decoration write `content: \"\";`.",
    "They are not in the DOM, so `querySelector` cannot find them. `<img>` and `<input>` cannot have them, because they have no content of their own."
  ],
  15: [
    "Only the letter F of \"Flatland\" changes: 1.5rem = 24px, bold and red.",
    "`p::first-letter` is (0,0,2) and `*` is (0,0,0). But that is not even a fight: `*` colours the paragraph, and the letter is a smaller part inside it with its own colour.",
    "With two paragraphs, each paragraph would have its own first letter."
  ],
  16: [
    "A variable is a value with a name. You write the colour once, use it in twenty rules, and change it in one place.",
    "The slide calls them \"nonstandard\". The **names** are yours, but the feature is a normal part of CSS (official name: custom properties) and works in all current browsers."
  ],
  17: [
    "    #css",
    "    :root { --main: teal; }",
    "    .warning { --main: crimson; }",
    "    p { color: var(--main); }",
    "    #html",
    "    <p>teal</p>",
    "    <div class=\"warning\"><p>crimson: the nearest definition wins</p></div>",
    "- The name starts with two dashes, and capital letters matter: `--Main` is another variable.",
    "- `:root` is the `<html>` element. A variable defined there reaches the whole page, because variables are **inherited**.",
    "- You read it with `var(--main)`. Just `color: --main` does not work.",
    "- A second value is a spare: `var(--main, gray)` is grey if `--main` was never defined.",
    "- You can calculate: `width: calc(var(--size) * 2)`."
  ]
});
