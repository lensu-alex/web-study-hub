# Handoff

**State (2026-12-26):** complete and live at https://lensu-alex.github.io/web-study-hub/. Lectures 1-11 (590 slides explained), 35 lessons,
198 exercises, 107 drills, 290 multiple-choice questions, 8 practice papers, 14 past papers (6 by this year's lecturer).

- This year's exam is multiple choice for the first time; its format is unannounced, and mcq.html says so. If the lecturer publishes a model,
  adapt `data/topics.js` (questions per topic), the constants in `assets/mcq.js` and add questions to a new `data/mcq-3.js`. Then `node tools/mocks.js`.
- Checked: `tools/web-check.js` runs every example and test in Chromium and WebKit; all good.
- Slide examples ("Run this slide's code") that write in white, by their own style or the course's `demo.css`, get a dark preview (`show()` in
  `assets/webrun.js`). c3 slides 24-26 stay white on yellow: that is the lecturer's code.
- c11 has no SVG slides; the SVG lesson points to the canvas slides.

**Next:** lectures 12 and 13 and Lab 11 were not published yet (skill `update-study-hubs` finds them).

**Machine-specific:** `pdfs/` (printed lectures) is on the Mac only; `exams/results/` is private. Both are in `.sync-data`.
