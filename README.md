# Eigen

An installable, offline-first study app covering linear algebra and quantum mechanics. Includes 12 unit guides, 38 condensed chapters, 266 questions with explanations, and randomized 10-question unit reviews drawn from those questions. Each chapter includes a multi-step challenge and a textbook application. These guided problems and short answers cover selected skills from the longer MIT assignments. They do not assess full derivations or proofs.

## Run and install

Serve the repository root with a static web server, for example `python3 -m http.server 3000`. Open http://localhost:3000 in a browser. No build or external CDN is needed. For a phone, use an HTTPS deployment. Opening the files directly from disk does not support service workers.

For GitHub Pages, select **Settings → Pages → Deploy from a branch → main → / (root)**. Once deployed, open https://epic-riff.github.io/quantum-mech-learning/ and wait for the first load to finish. Use **Install app** in supported browsers or **Share → Add to Home Screen** in Safari. Offline use requires a successful initial online load. Bookmarks, completed notes, theme and solved questions are stored in localStorage. They do not sync between devices. Clearing site data removes them.

## Saved practice

Correct submissions advance immediately. An incorrect submission stays editable and is saved without displaying the solution. Choose **Save for later** to continue, or **Give up** to reveal a worked answer without credit. Results list solved, deferred and revealed questions. **Retry remaining questions** keeps the correct answers for that set. **Practice again** starts a fresh pass while preserving lifetime solved counts.

Chapter and unit sessions keep the latest submitted response, its status, and the question and option order locally. The **Resume practice** button opens the last unfinished set for that course. Previously solved questions carry over from the six-question version. Each chapter now has a seventh question, so completing an updated chapter may require solving that one new problem.

## Content and maintenance

- `courses.txt` groups chapters by course (@) and unit (#). Each block contains the title and source range, introduction, TeX equation, explanation, worked example and six problems. Fields use pipes outside inline math. Multiple choice options follow tildes and use a zero-based answer index. The app shuffles the options.
- `units.js` contains the twelve worked unit overviews in course order. `workbook.js` adds one step-by-step derivation and one application question per chapter. `app.js` renders the notes and course pages. `practice.js` handles grading and saved practice. `surface.js` draws the course illustrations.
- Update the cache version and file list in `sw.js` when changing offline assets. Keep chapter and problem order stable or migrate saved progress keys.
- Run `node check.cjs` to check content and local cache assets.
- With Python Playwright and Chromium installed, serve the repo on port 4312 and run `python3 test_eigen.py` to check offline grading and navigation in a fresh browser profile.

## Credits

Condensed, reorganized notes, worked examples and adapted or original exercises based on these MIT OpenCourseWare editions, licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Educational adaptations in this repository are under the same license. This is an independent study tool with no MIT affiliation or endorsement.

- Gilbert Strang, [18.06SC Linear Algebra, Fall 2011](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/), session summaries and exercises.
- Barton Zwiebach, [8.04 Quantum Physics I, Spring 2016](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/), lectures 1–22 and assignments.
- Barton Zwiebach, [8.05 Quantum Physics II, Fall 2013](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/), chapters 1–10 and assignments.
- Aram Harrow, [8.06 Quantum Physics III, Spring 2016](https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2016/), chapters 1–5 and assignments, with supplementary notes by Robert L. Jaffe.

### Textbook references

The step-by-step explanations and new problems use original wording and examples. Each walkthrough identifies relevant sections. The textbook files are not distributed.

- Gilbert Strang, *Linear Algebra and Its Applications*, fourth edition.
- Waldron, Cherney and Denton, [*Linear Algebra* on Mathematics LibreTexts](https://math.libretexts.org/Bookshelves/Linear_Algebra/Map%3A_Linear_Algebra_%28Waldron_Cherney_and_Denton%29).
- James Binney and David Skinner, *The Physics of Quantum Mechanics*.
- David J. Griffiths, *Introduction to Quantum Mechanics*, first edition.

Local third-party assets include KaTeX, Inter and Lucide. License files are in `vendor/`.
