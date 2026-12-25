// Notes beside the slides: c4 from slide 18, and c5
window.WEB_TITLES = window.WEB_TITLES || {}; window.WEB_NOTES = window.WEB_NOTES || {};
window.WEB_TITLES.c4 = Object.assign(window.WEB_TITLES.c4 || {}, {
  18: "Section title: CSS layout",
  19: "The position property",
  20: "position: static",
  21: "position: relative",
  22: "position: absolute",
  23: "position: fixed",
  24: "position: sticky",
  25: "z-index and overlapping",
  26: "float",
  27: "clear",
  28: "Flexbox: the idea",
  29: "Why a flexible layout helps",
  30: "Container, items and the two axes",
  31: "Properties of the flex container",
  32: "display: flex",
  33: "flex-direction",
  34: "flex-wrap",
  35: "flex-flow",
  36: "justify-content (flex)",
  37: "align-items (flex)",
  38: "align-content (flex)",
  39: "Properties of the flex items",
  40: "order",
  41: "flex-grow",
  42: "flex-shrink",
  43: "flex-basis",
  44: "The flex shorthand",
  45: "align-self",
  46: "When to use flexbox",
  47: "Grid layout: the idea",
  48: "Grid container and grid items",
  49: "Properties of the grid container",
  50: "display: grid",
  51: "grid-template-columns and grid-template-rows",
  52: "Gaps",
  53: "justify-content (grid)",
  54: "align-content (grid) and place-content",
  55: "justify-items, align-items and place-items",
  56: "Properties of the grid items",
  57: "grid-column and grid-row",
  58: "grid-area with four lines",
  59: "grid-area with a name",
  60: "justify-self, align-self and place-self",
  61: "Flexbox or grid?",
  62: "Questions?"
});
window.WEB_NOTES.c4 = Object.assign(window.WEB_NOTES.c4 || {}, {
  18: [
    "From here on the lecture is about **layout**: where each box goes on the page. Three tools follow: `position` and `float` for single boxes, **flexbox** for one line of boxes, **grid** for rows and columns.",
    "Question A of all the past exams of this course is a layout task, solved with grid."
  ],
  19: [
    "Without layout CSS, block elements go one under another and inline elements go one after another. This is the **normal flow** (\"flux\" on the slides).",
    "`position` decides whether a box follows that flow and what `top`, `right`, `bottom` and `left` are measured from.",
    "- `static`: normal flow, the default",
    "- `relative`: shifted from its normal place",
    "- `absolute`: placed inside an ancestor",
    "- `fixed`: placed inside the window",
    "- `sticky`: normal until you scroll past it, then pinned",
    "! `top`, `left` and the others do nothing until `position` has a value other than `static`."
  ],
  20: [
    "The default value. \"Implicit\" on the slides always means \"default\".",
    "The box stays in the normal flow, and `top`, `right`, `bottom`, `left` and `z-index` are ignored.",
    "    .box { left: 50px; }                       /* nothing happens */",
    "    .box { left: 50px; position: relative; }   /* moves */",
    "Possible question: \"why does the box not move?\" Look for the missing `position`."
  ],
  21: [
    "The box is moved away from its own normal place. The place it left stays empty, so the neighbours do **not** move.",
    "    .box { position: relative; top: 10px; left: 30px; }",
    "This draws the box 10px **lower** and 30px further **right**: `top: 10px` is a distance from the top edge, not a movement towards the top.",
    "- With both `top` and `bottom` set, `top` wins.",
    "! The second use of `relative`, without any offsets: it makes the element the reference for its `absolute` children."
  ],
  22: [
    "The box leaves the flow: the others close up as if it were gone. Its offsets are measured from the nearest **positioned** ancestor.",
    "- The slide says \"first parent\". It can be any ancestor (parent, grandparent...), the nearest one that is not `static`. `sticky` counts too, although the slide leaves it out.",
    "- If there is none, the box is placed relative to the page.",
    "    .card  { position: relative; }",
    "    .badge { position: absolute; top: 0; right: 0; }   /* top right corner of .card */",
    "An absolute `div` is only as wide as its content, unless you set a width.",
    "Typical question: three nested divs with different positions, and \"from which one is the inner box measured?\""
  ],
  23: [
    "Like `absolute`, but measured from the **viewport**, the visible part of the window. It stays there when the page scrolls.",
    "Uses: a menu that is always visible, a \"back to top\" button, the counter that the past exams ask for \"in the top right corner of the screen\".",
    "    #count { position: fixed; top: 10px; right: 10px; }",
    "Small exception: if an ancestor has a `transform`, the box is measured from that ancestor instead."
  ],
  24: [
    "A mix: the box stays in the flow (its place is kept), and once scrolling would take it past a limit, it is pinned at that limit.",
    "    h2 { position: sticky; top: 0; }",
    "- The slide does not say it, but you **must** give a limit such as `top: 0`. Without one it never sticks.",
    "- It sticks only while its parent is on the screen. Then it leaves together with the parent."
  ],
  25: [
    "When boxes overlap, the one with the larger `z-index` is on top. Any integer is allowed, also a negative one. With equal values, the later one in the HTML is on top.",
    "- The slide lists `absolute`, `relative` and `fixed`. `sticky` works too, and so do items of a flex or grid container, even without `position`.",
    "- On a normal `static` box `z-index` does nothing.",
    "! A child cannot leave its parent's pile. If the parent has `z-index: 1`, then `z-index: 999` on the child does not lift it above a neighbour of the parent that has `z-index: 2`."
  ],
  26: [
    "A floated box goes to the left or right edge of its container, and the text after it wraps around it, like a picture in a newspaper.",
    "- Old websites built whole layouts with `float`. Today use flexbox or grid, and keep `float` for pictures in text.",
    "- A parent that contains only floats has a height of 0, because floats are out of the flow. `display: flow-root` on the parent repairs this.",
    "- On an absolute or fixed box, `float` is ignored."
  ],
  27: [
    "`clear` goes on the element that comes **after** the float, not on the float itself. It says: \"do not stand beside floats, start below them\".",
    "    .picture { float: left; }",
    "    footer   { clear: both; }",
    "`left` looks only at left floats, `right` only at right ones, `both` at all of them."
  ],
  28: [
    "**Flexbox** arranges boxes along one line, either a row or a column. \"Unidimensional\" means one direction at a time. (The slide says \"rows and columns\": read it as \"a row **or** a column\".)",
    "The items are *flexible*: they can grow to fill free space and shrink when there is too little.",
    "For rows and columns at the same time, use grid (slide 47)."
  ],
  29: [
    "You do not need to know the sizes in advance. You state intentions: \"share the space equally\", \"push these two apart\", \"centre this\". The browser computes the pixels for every window size.",
    "Example: a menu with a logo on the left and links on the right needs only `display: flex; justify-content: space-between` on the parent.",
    "The game Flexbox Froggy from Lab 4 is the fastest way to practise the property names."
  ],
  30: [
    "Two roles: the parent is the **flex container**, its direct children are the **flex items**. Grandchildren are not items.",
    "The picture shows the two directions that every other property refers to:",
    "- **main axis**: the direction in which the items are placed",
    "- **cross axis** (secondary axis): perpendicular to it",
    "\"main size\" is the width of an item in a row, but its height in a column.",
    "! Always ask first: which way does the main axis run? Then `justify-content` and `align-items` are easy."
  ],
  31: [
    "The seven properties on this slide go on the **parent**. The ones for the children are on slide 39.",
    "- `display` switches flexbox on",
    "- `flex-direction`, `flex-wrap`, `flex-flow`: direction and number of lines",
    "- `justify-content`: along the main axis",
    "- `align-items`, `align-content`: along the cross axis",
    "Missing from the slide and very useful: `gap: 10px`, the space between items. A typical wrong answer puts `justify-content` on an item."
  ],
  32: [
    "    .box { display: flex; }          /* the container takes a full line */",
    "    .box { display: inline-flex; }   /* the container is as wide as its items */",
    "Both make the **children** flex items. The difference is only how the container itself behaves among its neighbours.",
    "As soon as you write it, the children stand side by side and get equal heights, because the defaults are `row` and (in effect) `stretch`. `float` and `vertical-align` have no effect on flex items."
  ],
  33: [
    "It chooses the main axis:",
    "- `row`: left to right, the default",
    "- `row-reverse`: right to left, and the items start at the **right** edge",
    "- `column`: top to bottom",
    "- `column-reverse`: bottom to top",
    "! With `column` the axes swap: `justify-content` now works vertically and `align-items` horizontally.",
    "The reversed values change only the picture. The HTML order and the Tab key order stay the same."
  ],
  34: [
    "Default `nowrap`: everything stays on one line. The items shrink, and if they cannot shrink any more, they stick out.",
    "`wrap`: an item that does not fit goes to a new line. `wrap-reverse`: the new lines are added above instead of below.",
    "Example: three items of 200px in a container of 500px. With `nowrap` they become about 167px each. With `wrap` there are two on the first line and one on the second, all 200px wide."
  ],
  35: [
    "Only a short form: direction and wrap in one declaration.",
    "    .box { flex-flow: column wrap; }",
    "    /* the same as */",
    "    .box { flex-direction: column; flex-wrap: wrap; }",
    "\"Implicitly: row nowrap\" gives the two default values."
  ],
  36: [
    "It distributes the **free** space along the main axis. Example: a row of 400px with three items of 60px, so 220px are free.",
    "- `start`: all of it after the items (the default looks like this)",
    "- `end`: all of it before them",
    "- `center`: 110 on each side",
    "- `space-between`: 0 at the edges, 110 between two items",
    "- `space-around`: about 37 at the edges, about 73 between two items",
    "- `space-evenly`: 55 everywhere",
    "No free space, no effect. If an item has `flex-grow: 1`, it has already taken all of it."
  ],
  37: [
    "It aligns the items along the **cross** axis. In a row this means vertically.",
    "- `stretch`: as tall as the line (default, if the item has no height of its own)",
    "- `start`, `end`, `center`",
    "- `baseline`: the first lines of text sit on one line, useful with different font sizes",
    "Centring in both directions:",
    "    .box { display: flex; justify-content: center; align-items: center; height: 200px; }",
    "! If `align-items: center` seems to do nothing, the container has no spare height."
  ],
  38: [
    "With several lines of items, `align-content` shares the cross-axis space between the **lines**. `align-items` places items inside their own line.",
    "- \"No effect if there is a single line\" means a container with `flex-wrap: nowrap`. With `wrap` it does work, even if all items fit on one line.",
    "- `space-evenly` is possible too.",
    "Exam trap: `align-content: center` in a normal one-line container does not centre anything. You need `align-items: center`."
  ],
  39: [
    "These six go on the **children**:",
    "- `order`: the place in the row",
    "- `flex-grow`, `flex-shrink`, `flex-basis` and their short form `flex`: the size",
    "- `align-self`: its own alignment",
    "There is no `justify-self` in flexbox. To push a single item to the far end, use `margin-left: auto` on it."
  ],
  40: [
    "Items are sorted by `order`. Equal numbers keep the HTML order. The default is 0, so `order: -1` puts an item first and `order: 1` puts it last.",
    "Example: A, B, C with `order: 1` on A gives B, C, A.",
    "In Lab 4 it moves the `nav` to the left of the `article`. Only the picture changes: the DOM, the Tab key and screen readers keep the HTML order."
  ],
  41: [
    "How large a share of the **free** space the item takes. 0 means none.",
    "Example: a container of 600px, items with a basis of 100px each, `flex-grow` 1, 1 and 2. Free: 300. One share is 300 / 4 = 75. The widths are 175, 175 and 250.",
    "! Equal `flex-grow` means an equal share of the free space, not equal widths. Items with different contents end up different. For equal widths, start from zero: `flex: 1`."
  ],
  42: [
    "What happens when there is too little space. With the default 1, all items give way. With 0, the item keeps its size.",
    "Example: a menu that must stay 200px wide: `flex: 0 0 200px`, or `width: 200px; flex-shrink: 0`.",
    "Larger items give up more pixels, because the number is multiplied by the basis. By default an item does not become narrower than its longest word."
  ],
  43: [
    "The starting size on the main axis, before growing and shrinking.",
    "- `auto` (default): use `width` (in a row) or `height` (in a column). If there is none, use the content.",
    "- A length, for example `200px`: it is used instead of `width`.",
    "- `0`: ignore the content, so that growing decides everything.",
    "In a column, `flex-basis: 200px` is a height."
  ],
  44: [
    "Order: grow, shrink, basis.",
    "- default: `flex: 0 1 auto` (do not grow, may shrink, natural size)",
    "- `flex: 1` means `1 1 0%`: equal widths that fill the row",
    "- `flex: auto` means `1 1 auto`: grow from the natural size",
    "- `flex: none` means `0 0 auto`: fixed",
    "- `flex: 0 0 15vw`: always 15% of the window width, as for the side columns in Lab 4",
    "! `flex: 1` and `flex-grow: 1` are not the same. The first also sets the basis to 0."
  ],
  45: [
    "Like `align-items`, but written on one **item**, for that item only. `auto` means \"do as the parent's `align-items` says\".",
    "    .box  { display: flex; align-items: center; height: 200px; }",
    "    .last { align-self: end; }   /* only this one goes to the bottom */"
  ],
  46: [
    "Typical uses: a menu bar, a row of buttons, a card whose button sits at the bottom, a small thing centred in a big one, a page made of one fixed and one flexible column.",
    "Rule of thumb: one row or one column of things, whose sizes come from their content: flexbox. A drawing with rows **and** columns: grid."
  ],
  47: [
    "**Grid** works in two dimensions. First you draw the columns and rows on the parent, then the children fill the cells or are placed on them.",
    "Flexbox starts from the content, grid starts from the drawing. The boxes in the past exams (bird, helmet) are drawings, so grid is the right tool.",
    "Grid Garden from Lab 4 practises exactly the property names of the next slides."
  ],
  48: [
    "Same roles as in flexbox: the parent is the container, its **direct** children are the items.",
    "The picture has 3 columns and 3 rows. \"Menu\" covers two rows, \"Header\" covers all columns, \"Footer\" the last two. As areas:",
    "    .page { display: grid; grid-template-columns: 1fr 3fr 2fr;",
    "      grid-template-areas: \"head head head\" \"menu main right\" \"menu foot foot\"; }",
    "In the exam drawings the circle is a child of a box, so it is not a grid item. `grid-column` on it does nothing."
  ],
  49: [
    "On the **parent** you write:",
    "- the drawing: `grid-template-columns`, `grid-template-rows`, `grid-template-areas`",
    "- the spaces: `column-gap`, `row-gap`, or both with `gap`",
    "- the place of the whole grid in the container: `justify-content`, `align-content`",
    "- the place of the items in their cells: `justify-items`, `align-items`",
    "Memory help: `justify` is horizontal and `align` vertical in a grid. `content` is the whole grid, `items` are the boxes in the cells."
  ],
  50: [
    "    .box { display: grid; }          /* takes a full line */",
    "    .box { display: inline-grid; }   /* as wide as its columns */",
    "With `display: grid` alone almost nothing changes: there is one column and each child gets its own row. You see a grid only after `grid-template-columns`.",
    "To switch it off in a media query, write `display: block`. The children's `grid-column` and `grid-row` then have no effect."
  ],
  51: [
    "Each value is one column (or row). Separate them with **spaces**, not commas.",
    "    .box { display: grid; grid-template-columns: 80px 80px 80px; }",
    "    .box { display: grid; grid-template-columns: repeat(3, 80px); }   /* the same */",
    "    .box { display: grid; grid-template-columns: 100px 1fr 2fr; }",
    "`fr` is a fraction of the free space, after fixed columns and gaps are subtracted. In a container of 400px without gaps, the last line gives 100, 100 and 200.",
    "- Rows that you do not list are created when they are needed, as high as their content.",
    "- `repeat(auto-fill, minmax(200px, 1fr))` gives as many columns of at least 200px as fit."
  ],
  52: [
    "The space **between** columns and rows. There is none at the outer edges.",
    "    .box { row-gap: 10px; column-gap: 4px; }",
    "    .box { gap: 10px 4px; }   /* the same: rows first, then columns */",
    "    .box { gap: 4px; }        /* both */",
    "A box over 3 columns of 80px with a gap of 4px is 3 x 80 + 2 x 4 = 248px wide. The gaps inside belong to it.",
    "`gap` also works in flexbox. The old names `grid-gap`, `grid-row-gap` still work, but use the new ones."
  ],
  53: [
    "It moves the **whole grid** horizontally inside its container. You see it only when the columns together are narrower than the container.",
    "Example: 3 columns of 100px in a container of 500px. `center` leaves 100px on each side. `space-between` puts 100px between the columns.",
    "With `fr` columns there is no free space left, so nothing happens. To move the contents inside the cells, use `justify-items`."
  ],
  54: [
    "The same as the slide before, but vertical. It needs a container that is higher than its rows, so give it a `height`.",
    "The cut line on the slide ends with `space-evenly`.",
    "`place-content` sets both, vertical first:",
    "    .box { display: grid; height: 100vh; place-content: center; }   /* the grid in the middle of the window */"
  ],
  55: [
    "They place the items **inside their cells**: `justify-items` horizontally, `align-items` vertically.",
    "- The slide says \"main\" and \"secondary axis\". In a grid there is no main axis: think of row direction and column direction.",
    "- The default is in effect `stretch`: a box fills its cell. With `center`, it shrinks to its content and sits in the middle.",
    "- `place-items: center` is the shortest way to centre: `display: grid; place-items: center; height: 200px`.",
    "`justify-items` does nothing in flexbox."
  ],
  56: [
    "On the **children** you write where they go (`grid-column`, `grid-row`, `grid-area`) and how they sit in their cell (`justify-self`, `align-self`, `place-self`).",
    "Children without a place are put into the next free cell, row by row.",
    "Wrong answers often put these on the container. Parent: the drawing. Child: the place."
  ],
  57: [
    "The numbers are **lines**, not columns. A grid with 5 columns has the lines 1 to 6.",
    "    .head { grid-column: 2 / 4; }        /* from line 2 to line 4: columns 2 and 3 */",
    "    .head { grid-column: 2 / span 2; }   /* the same */",
    "    .top  { grid-column: 1 / -1; }       /* from the first to the last line */",
    "- The slide writes \"start-column / end-column\". Read \"end\" as \"the line where it ends\": that column is not included.",
    "- One number, `grid-column: 3`, is one column.",
    "- Two items may cover the same cell. Then they overlap.",
    "! To cover columns 3 to 5, write `3 / 6`."
  ],
  58: [
    "All four lines in one declaration, in this order: row start, column start, row end, column end.",
    "    .body { grid-area: 5 / 3 / 7 / 6; }",
    "    /* the same as */",
    "    .body { grid-row: 5 / 7; grid-column: 3 / 6; }",
    "(\"Line\" on the slide means a row of the grid.) To remember it: both starts first, then both ends, and rows before columns.",
    "Unlike `margin`, it does not go clockwise: top, left, bottom, right."
  ],
  59: [
    "The child gets a name, and the parent draws the page with these names.",
    "    header { grid-area: head; }",
    "    nav    { grid-area: menu; }",
    "    main   { grid-area: text; }",
    "    .page  { display: grid; grid-template-columns: 1fr 4fr;",
    "             grid-template-areas: \"head head\"",
    "                                  \"menu text\"; }",
    "- Each string is a row, each word a cell, a dot an empty cell.",
    "- Names without quotes on the child, with quotes in the parent.",
    "- Every area must be a rectangle and all rows equally long, otherwise the whole declaration is invalid."
  ],
  60: [
    "The same as `justify-items` and `align-items`, but for one item and written on that item. They win over the values of the parent.",
    "    .star { justify-self: end; align-self: start; }   /* top right corner of its cell */",
    "    .star { place-self: start end; }                  /* the same: align first, then justify */"
  ],
  61: [
    "- One row or one column, sizes from the content: **flexbox** (menu, buttons, centring).",
    "- Rows and columns that must line up, or a box over several rows and columns: **grid** (page plan, gallery, the exam drawings).",
    "They work together: a grid item can be a flex container for its own children. In the exam bird, the grid places the head and flexbox centres the circle in it.",
    "Lab 4 asks you to build the same page with both. Grid needs fewer rules."
  ],
  62: [
    "End of the lecture. Check yourself: can you write `grid-column` for columns 3 to 5 without thinking? (`3 / 6`)"
  ]
});
window.WEB_TITLES.c5 = Object.assign(window.WEB_TITLES.c5 || {}, {
  1: "Title slide: CSS #3",
  2: "Text in several columns",
  3: "Styling the columns",
  4: "One page, many devices",
  5: "Adaptive design",
  6: "Responsive design",
  7: "Media queries: what they are",
  8: "Syntax of a media query",
  9: "The media attribute in HTML",
  10: "The @media rule",
  11: "and, or, not, only",
  12: "The viewport tag",
  13: "Relative units",
  14: "Text that follows the window width",
  15: "Text size with media queries",
  16: "Images do not shrink by themselves",
  17: "Images that shrink: max-width 100%",
  18: "Different image files with picture",
  19: "Background images: cover",
  20: "Flash quiz: horizontal centring",
  21: "Flash quiz: to the right",
  22: "Flash quiz: vertical centring",
  23: "Section title: transforms",
  24: "What a transform does",
  25: "The transform property",
  26: "translate",
  27: "rotate",
  28: "scale",
  29: "skew",
  30: "Several transforms at once",
  31: "Motion and accessibility",
  32: "3D transforms",
  33: "Transitions: the idea",
  34: "The transition properties",
  35: "A transition in practice",
  36: "CSS animations: the idea",
  37: "@keyframes",
  38: "The animation properties",
  39: "An animation in practice",
  40: "The Big Red Button, step 1",
  41: "The Big Red Button, step 2: a circle",
  42: "The Big Red Button, step 3: :active",
  43: "The Big Red Button, step 4: an animation while pressed",
  44: "The Big Red Button, step 5: pulsing",
  45: "Questions?"
});
window.WEB_NOTES.c5 = Object.assign(window.WEB_NOTES.c5 || {}, {
  1: [
    "Third CSS lecture: several columns, pages that adapt to the screen, transforms, transitions and animations. Lab 5 practises all of them, and question A of the past exams uses a media query and a transition."
  ],
  2: [
    "**Multicolumn** layout pours one text into columns, as in a newspaper. When the first column is full, the text continues at the top of the next.",
    "- `column-count: 3`: exactly three columns, of any width",
    "- `column-width: 200px`: as many columns as fit, each at least 200px wide",
    "- With both, the count is a maximum.",
    "It is not a grid: you cannot place boxes in cells. It is for running text."
  ],
  3: [
    "- `column-gap`: the space between columns",
    "- `column-rule: 1px solid gray`: a line in the middle of the gap. It is written like `border` and takes up no space.",
    "- `column-span`: only `none` or `all`. The slide says \"how many columns\", but a number is not allowed.",
    "    article    { column-count: 3; column-gap: 30px; column-rule: 1px solid gray; }",
    "    article h2 { column-span: all; }   /* the title runs across all columns */"
  ],
  4: [
    "A layout with three columns is unreadable on a phone. There are two ways to solve this, explained on the next two slides: send different pages (adaptive), or let one page adjust itself (responsive)."
  ],
  5: [
    "In the meaning of this lecture, the **server** decides. The browser sends its name in the `User-Agent` header, and the server answers with the mobile or the desktop page, often at another address such as `m.webpage.com`.",
    "Disadvantages: two versions to maintain, wrong guesses about the device, and a mobile link opened on a computer shows the mobile page."
  ],
  6: [
    "One HTML page and one address. The CSS adjusts to the width of the window. (SEO is search engine optimisation: a page is easier to find when all links point to one address.)",
    "The tools, all in this lecture:",
    "- the viewport tag",
    "- relative units",
    "- flexible images",
    "- media queries, together with flexbox and grid",
    "Possible question: which statement is about responsive and which about adaptive design? One page and one URL means responsive."
  ],
  7: [
    "A **media query** is a condition on the device or window. The styles behind it count only while it is true. When you resize the window, the browser checks again, without a reload.",
    "Three places for it:",
    "- `@media (...) { rules }` in the CSS, the usual way",
    "- `@import url(\"small.css\") (max-width: 600px);`",
    "- the attribute `media=\"...\"` on `link`, `style` and `source`",
    "Some conditions are about people, for example `prefers-reduced-motion` or `prefers-color-scheme: dark`."
  ],
  8: [
    "A type (optional) and any number of features in brackets, joined with `and`.",
    "    @media screen and (min-width: 500px) and (orientation: landscape) { }",
    "    @media (max-width: 600px) { }   /* no type: all devices */",
    "- `max-width: 600px` is true for windows of 600px **or less**.",
    "- `min-width: 600px` is true for windows of 600px **or more**. (It is missing from the list on the slide.)",
    "- `width: 600px` without min or max is true only at exactly 600px, so it is rarely useful.",
    "! Each feature needs its own brackets."
  ],
  9: [
    "The full first line of the slide has `media=\"screen and (max-width: 600px)\"`, and the second one `media=\"print\" href=\"print.css\"`.",
    "So a small screen gets the first stylesheet, and the second one is used only for printing. Typical print styles hide menus and make the text black.",
    "A stylesheet whose query is false is still downloaded, with low priority. It is only not applied."
  ],
  10: [
    "The example makes the page pink for windows between 500px and 960px, with both ends included. At 499px and at 961px it is not pink.",
    "The exam uses exactly this form: \"a media query for windows between 330px and 620px\" is",
    "    @media (min-width: 330px) and (max-width: 620px) { .container { display: block; } }",
    "! A media query adds no specificity. If a normal rule with the same selector comes **after** it, the normal rule wins. Write media queries at the end."
  ],
  11: [
    "- `and`: all parts must be true",
    "- `,` (comma): **or**, at least one of the queries must be true",
    "- `not`: turns the query around, for example `@media not print`",
    "- `only`: has no meaning for today's browsers. Very old ones did not understand the word and skipped the block, which was the intention.",
    "    @media (max-width: 400px), (min-width: 1000px) { body { background: pink; } }",
    "At 300px and at 1200px the page is pink, at 700px it is not. With `and` instead of the comma it would never be pink."
  ],
  12: [
    "The full line is `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`.",
    "Without it, a phone lays the page out about 980px wide and then zooms out. The text is tiny, and `(max-width: 600px)` does not match.",
    "`width=device-width` means \"use the real width of the screen\". So the page is not scaled to fit, as the slide puts it: it is laid out at the right width, with zoom 1.",
    "Do not add `user-scalable=no`: people with poor sight need to zoom. The tag has no effect on desktop browsers."
  ],
  13: [
    "- `em`: the font size of the element. For `font-size` itself: the font size of the **parent**.",
    "- `rem`: the font size of `html`, usually 16px. It does not add up through nesting.",
    "- `vw`, `vh`: 1% of the window's width and height",
    "- `vmin`, `vmax`: 1% of the smaller and of the larger side",
    "- `%`: usually a share of the parent's size",
    "Example: in a window of 1000 x 600, `10vw` is 100px, `10vh` is 60px, `10vmin` is 60px and `10vmax` is 100px.",
    "Nested `em` multiplies: `1.5em` inside `1.5em` is 2.25 times the original size."
  ],
  14: [
    "With `font-size: 5vw`, a heading is 50px in a window of 1000px and 20px in one of 400px.",
    "Pure `vw` has two problems: the text gets tiny on phones and huge on monitors, and it does not react to the zoom of the browser. So the paragraph on the slide mixes a fixed part with a moving one: `calc(0.5rem + 1vw)`.",
    "Today one often writes `clamp(1rem, 4vw, 3rem)`: never below 1rem, never above 3rem."
  ],
  15: [
    "Only the `body` changes, and everything in `em` follows. In a large window: `h1` is 3 x 20 = 60px, `h2` is 30px, `p` is 18px. In a small one: 36px, 18px and 10.8px.",
    "A trap in this code: at **exactly** 768px both conditions are true, because `min-width` and `max-width` include the number. The second rule comes later, so the text is 12px. Cleaner: a normal rule, plus one `@media (min-width: 768px)`.",
    "Also, 12px is small for a phone. Normal text should stay near 16px."
  ],
  16: [
    "The container takes 80% of the window and gets narrower with it. The image inside keeps its own size in pixels and sticks out over the red border.",
    "\"Do not inherit the change of dimension\" means this: `img`, `video` and `iframe` have a size of their own and do not adapt to the parent.",
    "Run the example with a narrow window, then compare it with the next slide."
  ],
  17: [
    "    img { max-width: 100%; height: auto; }",
    "- `max-width: 100%`: never wider than the container. A small image stays small. With `width: 100%` it would be stretched and look blurred.",
    "- `height: auto`: the height follows, so the proportions stay right. This matters when the HTML has `width` and `height` attributes.",
    "One of the most useful lines of CSS, and a good multiple-choice question: \"which rule keeps the image inside its container without enlarging it?\""
  ],
  18: [
    "The browser goes through the `source` elements from top to bottom and takes the **first** one whose `media` matches. If none matches, it uses the `img`.",
    "- 400px wide window: `small.jpg`",
    "- 800px: `med.jpg` (the first query is false, the second true)",
    "- 1200px: `big.jpg`",
    "The order matters. With the two sources swapped, a window of 400px would get `med.jpg`.",
    "The `img` is required: it is what is actually shown, and it carries the `alt` text."
  ],
  19: [
    "`background-size: cover` enlarges or shrinks the picture until it covers the **whole** box, and keeps its proportions. What does not fit is cut off.",
    "- `contain`: the whole picture is visible, but part of the box may stay empty",
    "- `100% 100%`: fills the box, but distorts the picture",
    "The exam of 28 January 2025 asks for a picture \"over the whole surface of the window\":",
    "    body { min-height: 100vh; background: url(rabbits.png) center / cover no-repeat; }"
  ],
  20: [
    "Answer for the square: `margin-left: auto; margin-right: auto`. The free space is shared equally. It works because the box is a block **and** has a width.",
    "For the link: an `a` is inline, so `width` and automatic margins do nothing. First make it a block:",
    "    a { display: block; width: 100px; margin: 0 auto; }",
    "`text-align: center` is another thing: it goes on the parent and centres text and inline elements inside it."
  ],
  21: [
    "Answer: `position: absolute; right: 0`. The box is then measured from the right edge of the page.",
    "Other correct ways:",
    "- `margin-left: auto`: all the free space goes to the left of the box, and it stays in the flow",
    "- `float: right`",
    "- a flex parent with `justify-content: end`",
    "`right: 0` with `position: relative` does not work: it moves the box by 0 from its own place."
  ],
  22: [
    "The answer on the slide: `display: inline-block; vertical-align: middle` on the square, in a parent whose `line-height` equals its height. The square then sits in the middle of a line that is 300px high.",
    "Traps: `vertical-align` does nothing on a block, and the square inherits the `line-height` of 300px, so text inside it would need its own `line-height`.",
    "The modern way is shorter:",
    "    #parinte { display: flex; align-items: center; height: 300px; }"
  ],
  23: [
    "Next: moving, turning and resizing boxes without disturbing the layout."
  ],
  24: [
    "A **transform** changes how a box is **drawn**, after the layout has been computed. Its place on the page stays reserved, and the neighbours do not move.",
    "Example: a box of 100px with `scale(2)` looks 200px large and may cover its neighbours, but the page still counts it as 100px.",
    "The transform applies to the whole box with everything in it: border, text and children.",
    "It has no effect on normal inline elements such as `span`. Give them `display: inline-block`."
  ],
  25: [
    "Several functions go into **one** declaration, separated by spaces, without commas.",
    "    .a { transform: translate(50px) rotate(30deg); }",
    "    .b { transform: translate(50px); transform: rotate(30deg); }   /* only the rotation is left */",
    "The order matters: every function works in the axes left by the ones before it. \"Rotate, then translate\" moves the box in the rotated direction.",
    "`transform-origin` is the fixed point of turning and scaling. The default is the centre, `50% 50%`."
  ],
  26: [
    "`translate(10px, 30px)`: 10px to the right, 30px **down**. With one value, only X. Negative values: left and up.",
    "A percentage counts from the element's **own** size. This gives the classic way to centre a box:",
    "    .box { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }",
    "Compared with `position: relative` it looks the same, but it animates more smoothly."
  ],
  27: [
    "Positive angles turn clockwise, negative ones counter-clockwise. The unit is required: `rotate(45)` is invalid. Also possible: `0.5turn`, `3.14rad`.",
    "The example on the slide writes `rotate: -45deg` without `transform`. This is not a mistake: current browsers also have the separate properties `rotate`, `scale` and `translate`. The exam material mostly uses `transform: rotate(-45deg)`."
  ],
  28: [
    "A factor, not a size: 1 is unchanged, 2 is double, 0.5 is half. `scale(0.66)` uses it for both directions, `scale(2, 1)` only makes the box wider.",
    "From the past exams:",
    "- \"shrink to a third of its size\": `scale(0.33)`",
    "- \"half as wide\": `scaleX(0.5)`",
    "! `scale(0.33)` is a third of the width **and** of the height, so a ninth of the area. `scale(3)` would be three times larger."
  ],
  29: [
    "`skew` slants the box: a rectangle becomes a parallelogram. `skewX(12deg)` slants the vertical edges, `skewY(12deg)` the horizontal ones.",
    "It is the least used of the four. Buttons with a slanted shape are the usual example."
  ],
  30: [
    "The example moves the square by 25px and 30px, turns it by 45 degrees and enlarges it 1.5 times, in one declaration.",
    "As the translation is written first, it is not affected by the rotation or the scale. Written last, `rotate(45deg) scale(1.5) translate(25px, 30px)` would move it along the turned axes, and 1.5 times as far.",
    "Try both in the example."
  ],
  31: [
    "Some people get dizzy or a migraine from large movements, and flashing can cause seizures. The operating system has a \"reduce motion\" setting, and CSS can read it:",
    "    @media (prefers-reduced-motion: reduce) {",
    "      * { animation: none; transition: none; }",
    "    }",
    "A pause button helps everybody. In CSS a pause is `animation-play-state: paused`."
  ],
  32: [
    "The third axis, Z, points out of the screen towards you. `rotateX` tips the box like a flap, `rotateY` turns it like a door.",
    "It looks three-dimensional only with a **perspective**, the distance between your eye and the screen. A smaller value gives a stronger effect.",
    "    .stage { perspective: 500px; }          /* property, on the parent */",
    "    .card  { transform: rotateY(40deg); }",
    "    .card  { transform: perspective(500px) rotateY(40deg); }   /* function, on the box itself */",
    "`rotateZ(45deg)` is the same as the flat `rotate(45deg)`."
  ],
  33: [
    "Normally a new value is applied at once. A **transition** spreads the change over some time and draws the values in between.",
    "It needs a start value, an end value and a reason to change. On the slide these are the pseudo-classes `:hover`, `:focus` and `:active`. A class changed by JavaScript or a media query works just as well.",
    "On page load nothing changes, so no transition runs. For movement that starts by itself you need an animation."
  ],
  34: [
    "Only the duration is really necessary. The defaults of the others: property `all`, timing `ease`, delay `0s`.",
    "    .a { transition: transform 0.45s ease 0.1s; }   /* property, duration, timing, delay */",
    "    .b { transition: 0.45s; }                       /* all properties */",
    "    .c { transition: width 1s, color 2s; }          /* a list, with commas */",
    "- The first time is the duration, the second the delay.",
    "- `ease-in` starts slowly, `ease-out` ends slowly.",
    "- `step-start` and `step-end` jump, without values in between.",
    "! `display` cannot change gradually, and neither can `height` from or to `auto`."
  ],
  35: [
    "The `transition` stands in the normal rule `#square`, not in `#square:hover`. So it also runs when the mouse leaves. If it stood only in `:hover`, the way back would be a jump.",
    "All four properties run together for 2 seconds. If the mouse leaves after one second, the change turns around from where it is.",
    "While the square shrinks and turns, its edge can move away from under the mouse. Then `:hover` ends and the square flickers. A cure: hover on a parent that does not move."
  ],
  36: [
    "Two parts that belong together:",
    "- `@keyframes`: which style at which moment",
    "- the `animation` properties on the element: which keyframes, how long, how often",
    "Compared with a transition, an animation starts by itself, can have many steps and can repeat."
  ],
  37: [
    "The name is your choice. The percentages are moments of the duration: with 8 seconds, `25%` is second 2.",
    "Two moments with the same style can share a block. That is how you make a pause:",
    "    @keyframes blink {",
    "      0%, 100% { transform: translateY(0); }",
    "      20%, 80% { transform: translateY(50px); }   /* stays closed in between */",
    "    }",
    "If `0%` or `100%` is missing, the normal style of the element is used there. The written order of the blocks does not matter."
  ],
  38: [
    "- `animation-duration` is \"mandatory\" in this sense: without it nothing visible happens, but it is not an error.",
    "- The default timing is `ease`, not `linear`. It applies to each step between two keyframes separately.",
    "- `animation-iteration-count`: 1 by default. `infinite` for ever.",
    "- `animation-direction`: `alternate` goes there and back. There is also `alternate-reverse`.",
    "- `animation-fill-mode: forwards` keeps the last keyframe after the end. `backwards` shows the first one during the delay.",
    "    .eye { animation: blink 5s ease-in-out 1s infinite; }   /* 5s duration, 1s delay */"
  ],
  39: [
    "The square goes from khaki over yellow and orange to red in 6 seconds, again and again. Yellow is reached after 1.5 s and orange after 3 s.",
    "At the end of each round it jumps from red back to khaki, because the direction is `normal`. Add `animation-direction: alternate` and it goes back smoothly."
  ],
  40: [
    "Four slides build one button. BRB is for \"big red button\". Step 1: a `span` of 350 x 350px.",
    "A `span` is inline, so `width` and `height` work only thanks to `display: inline-block`. And because it is still inline in its line, `text-align: center` on the parent centres it.",
    "You see nothing yet: there is no background."
  ],
  41: [
    "`border-radius: 50%` turns a **square** into a circle. A rectangle would become an ellipse, like the slightly oval circles in the pictures of the exam papers.",
    "Still nothing to see without a background."
  ],
  42: [
    "`:active` is true while the mouse button is held down on the element. The circle is red only as long as you press.",
    "- `:hover`: the mouse is over it",
    "- `:active`: the mouse button is held down on it",
    "- `:focus`: it was selected with the keyboard or by a click (fields, links, buttons)",
    "The January 2025 papers ask for `:active`, the one of June 2024 for `:hover`."
  ],
  43: [
    "Now the button is always red, and pressing starts a short animation of half a second: a little smaller and paler, then back.",
    "If you let go earlier, `:active` ends, the animation is removed and the button jumps back at once. A transition would go back smoothly.",
    "The size is animated with `height` and `width`, so everything below the button moves too. `transform: scale(0.94)` would leave the neighbours alone."
  ],
  44: [
    "With `infinite` the button pulses for as long as it is pressed. One round takes 1.25 seconds, so `20%` is reached after 0.25 s.",
    "The rhythm is small beat, big beat, like a heart: 360px, back, 370px, back. The last line of the slide is hidden: `100%` has the size of the start, so the rounds join without a jump.",
    "In `0%` the opacity is not given, so the normal value 1 is used."
  ],
  45: [
    "End of the CSS part. Lab 5 is the best practice: the blinking robot, the cat and the responsive page. From the next lecture on the subject is JavaScript."
  ]
});
