# Titre

A free study site for AQA A-Level Chemistry (7405) and Edexcel A-Level Maths (9MA0), with a switch between them at the top. Each has lessons, flashcards, exam-style questions, timed papers, interactive labs and other tools. There are bridging lessons for students who took Combined Science Higher, and for the parts of GCSE maths that A-Level relies on.

It is a static site with no accounts and no tracking. Progress is saved in the visitor's own browser. If they create a sync code, it is also saved in a small Firebase database so they can use it on other devices.

This site is independent. It isn't made, checked or endorsed by AQA or Pearson.

## Change something

Each topic is one text file in `content/`. Edit it on GitHub and commit to `main`. The site rebuilds and publishes itself in a couple of minutes. If a check fails, the old version stays online.

### AQA past papers

`content/papers.txt` lists each past paper: AQA's own links, and for every question its page, marks and topics, with a short description in our own words. The build checks that the marks add up to 105 or 90 and that every link goes to AQA.

**Don't add AQA's papers, questions or mark schemes to this repository or the site.** [AQA's policy](https://www.aqa.org.uk/about-us/who-we-are/our-standards/copyright-intellectual-property-policy) doesn't allow its materials on other websites, but it does allow links. A student can open their own downloaded copy in the timed paper screen. It's drawn in their browser with PDF.js and never uploaded. Their answers (`src/answers.js`) are kept in IndexedDB on their device and aren't synced. Only the marks are.

### "Explain it simply" panels

Every `##` heading in a lesson, and every lab, has a button that opens a plain-language version and the ideas it relies on. The text is in `content/simple/`:

- `bridge.txt`, `physical.txt`, `inorganic.txt`, `organic.txt` and `labs.txt` hold the explanations. `@@ topic-id` starts a topic, `## Heading` must match the lesson's heading, and the last line, `< mole, ratio`, lists the ideas to show underneath.
- `ideas.txt` explains each idea once: `key | name shown | explanation | topic#section`.

Ideas show by name only and open when tapped. Pressing **I know this** hides an idea everywhere on the site. That choice is saved with the rest of the person's progress (`S.know`), so it follows their sync code.

The build stops if a heading has no explanation, or if one uses an idea that isn't in the list.

The site's name and tagline are in `site.config.mjs`.

## How a topic file is written

The block between the `---` lines sets the title, specification reference, year, papers and which bridging lessons to read first (`needs`).

| Write | To get |
|---|---|
| `## Heading`, `**bold**`, `*italic*`, tables, lists | As in Markdown |
| `~H2SO4~`, `~Fe^3+~` | A chemical formula |
| `~~ 2H2 + O2 -> 2H2O` | An equation on its own line (`<=>` for equilibrium) |
| `$...$` and `$$...$$` | Maths, in LaTeX |
| `::: worked Title` ... `:::` | A box. Also `key`, `tip`, `mistake`, `practical`, `deep`, `link` |
| `??? Question` then the answer | A question that hides its answer |
| `[[fig:name]]` | A figure from `lib/figures.mjs`, or `[[fig:mech name]]` for a mechanism |

After `=== cards`, each line is `front :: back`.

After `=== questions`:

- `? Question`, then `* right answer`, `- wrong answers` and `! explanation`
- `#? [marks] Question`, then `= answer unit ;; formula`. The build stops if the formula doesn't give the answer.
- `@? [marks] Written question`, then one `+` line for each mark point

## Maths

The maths side is built by `lib/maths-site.mjs` into `dist/maths/`. Its lessons are in `content/maths/` (`gcse`, `pure`, `stats`, `mech`) and use the same format, with these differences:

- Every `##` section of a lesson ends with its plain-language version, between `>>` and `<<`. The ideas it can use are in `content/maths/ideas.txt`.
- Every question needs a hint: a line that starts with `> `.
- `f? [marks] Question` takes algebra as the answer: `= 6x^2 - 4`. Put `+c` after the `=` for an integral. A line such as `% D x^3` makes the build check the answer by differentiating (`D`) or integrating (`I`), or compare it with another expression (`E`).
- `= answer unit ;; formula` can use the functions in `lib/maths-check.mjs`, such as binomial and Normal probabilities.
- `::: proof` is a box for proofs that have to be learned, and `[[fig:derive name]]` puts in an animated derivation.
- Pearson's papers are linked in `content/maths/papers.txt` and never copied, as with AQA's.

Code:

- `src/maths/mexpr.js` reads typed maths, such as `3x^2 sin 2x`. The site and the build both use it.
- `lib/maths-derive.mjs` has the derivations. Each step is a line of LaTeX, and `\A{...}` to `\D{...}` mark pieces that fly from one line to the next. The pictures are in `src/maths/scenes.js` and the player in `src/maths/derive.js`. The build stops if a derivation isn't used in a lesson.
- `lib/maths-labs.mjs` lists the labs. `src/maths/lab.js` runs them (free play, then a five-round challenge), `src/maths/plot.js` draws the graphs, and `labs-a.js` to `labs-c.js` hold four labs each.
- `lib/maths-home.mjs` is the home page, and `src/maths/home.js` runs the moving graph at the top. Each group of topics is drawn as dots on a curve.
- `lib/maths-tools.mjs` lists the tools. Endless practice (`src/maths/endless.js`) makes up its own questions.
- Both subjects save to the same place, so one sync code covers both. Every id has to be different across the two, and `npm test` checks this.

## Revision pages

Both subjects have the same six extra pages. `lib/extras.mjs` lists and builds them, and each has a script of the same name in `src/`.

- `plan`: a to-do list for the day and a countdown. It's made from due flashcards, due mistakes, weak topics and unread lessons, and kept in `S.set['plan-c']` or `['plan-m']`. Exam dates are `S.set['exam-c1']` and so on.
- `map`: each topic in red, amber or green. `conf` in `src/app.js` decides the colour.
- `mistakes`: `S.miss[question]` is when a wrong question comes back (three days later). It's removed only when the question is answered correctly after that.
- `clock` (Beat the clock): facts are in `content/blitz.txt` and `content/maths/blitz.txt`. `@@ id | title | topic` starts a set and each line is `prompt | answer | group`. Wrong options are other answers from the set, from the same group first.
- `spot` (Find the mistake): in `spot.txt`, next to `blitz.txt`. `?` is the question, `-` a correct line, and `x wrong :: right :: why` the mistake. Lines after it should follow on from the wrong value.
- `offline`: `src/sw.js` saves a copy of the whole site on the device, apart from the PDF reader. The build fills in the list of files with a version for each, so an update downloads only what changed.

## Sync codes

`sync` in `site.config.mjs` is the ID of a Firebase project with a Cloud Firestore database. Leave it empty to turn sync codes off. The database's rules are in `firestore.rules`. If you change them, paste them into **Firestore > Rules** in the Firebase console and publish.

Each person's progress is one document in the `progress` collection, named after their code. To delete someone's progress completely, delete that document in the console.

## Run it on your computer

You need Node 22 or later.

    npm ci
    npm run build
    npm test

Then serve the `dist` folder, for example with `npx http-server dist`.

## Labs and formula tool

- `lib/labs.mjs` lists the 12 labs. `src/labs-a.js` to `labs-d.js` hold three labs each, in order.
- `src/lab-core.js` has questions, tables and graphs. `src/lab-bench.js` has the drag-and-drop bench and the drawings of the equipment. `src/lab-shelf.js` is the test tube bench used by labs 4, 6 and 11.
- Everything on the bench works by dragging, by tapping an item and then a place, or by keyboard.
- `lib/labs-how.mjs` has the instructions shown at the top of each lab. Keep its parts in the same order as the numbered sections in the lab.
- On the bench, `B.pour`, `B.dip`, `B.sprinkle` and `B.place` move equipment over the rim of a container, not through its side. Liquids drawn with `A.lq` stay level when tipped.
- `B.need('...', 'item>place')` is one step. The guide uses the item and place names to say what to move.
- `lib/game.mjs` holds the ranks and badges, and `src/lab-game.js` the scoring. The best score for a lab is saved as `qs.lab1` (0 to 1) and a badge as `read['badge-b1']`, so both follow the visitor's sync code.
- `src/formulae-core.js` holds the molecules for the formula tool, one per line: name, family, SMILES, structural formula. Both drawings are made from the SMILES. `npm test` checks that the atoms match and that nothing overlaps.
