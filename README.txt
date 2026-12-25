Web Technologies Study Hub
==========================

Study site for Web Technologies (Tehnici Web), Claudia Chiriță, University of Bucharest, year 1, Fall 2026.
Sources: https://cs.unibuc.ro/~cechirita/twe/ (lectures cN/) and https://github.com/cechirita/tw2627e (labs).

Open it
  Desktop shortcut "Study Hubs" (made by ../lensu-alex.github.io/local/make-shortcut.sh): all hubs at http://localhost:8640,
  past papers corrected by Claude. Without that repo: python3 exams/server.py --open (port 8647).
  Everything except Claude's corrections also works on GitHub Pages.

Pages
  index.html   lectures with an explanation beside every slide, quizzes, flashcards, cheat sheet, glossary, search
  mcq.html     multiple-choice exams, the format announced for this year. A prediction: 8 fixed papers of 30 questions, random papers,
               practice by topic, repeat my mistakes
  web.html     lessons, exercises checked by tests in the browser, "What does it print?", playground, slide examples that run
  exams.html   past coding papers, translated, with solutions: this year's lecturer first, other series after

Files
  data/        content by writer number: notes, quiz, theory, gloss, cheats, lessons, ex, drills, mcq (format: tools/CONTENT-GUIDE.md)
  data/slides.js, docnames.js, tryit.js   made by tools/build.py; data/mocks.js by tools/mocks.js
  exams/bank/  papers (JSON) and index.json (python3 exams/make-index.py); exams/results/ = your answers, never in git
  assets/webrun.js   runs a page in a sandboxed frame with simulated storage and fetch

Add a lecture
  1. python tools/build.py (needs PyMuPDF and the printed lecture PDFs in pdfs/)   2. write its content files
  3. NODE_PATH=<playwright>/node_modules node tools/web-check.js   (also with BROWSER=webkit) until "all good"
  4. python3 tools/scripts.py (script tags and versions), commit, push
