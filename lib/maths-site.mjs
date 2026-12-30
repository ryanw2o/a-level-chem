// Builds the maths half of the site into dist/maths. Content is in content/maths, browser code in src/maths, and everything else is shared with chemistry.
import fs from 'node:fs';
import { parseTopic, esc, blocks } from './markup.mjs';
import { figure } from './maths-figures.mjs';
import { makeSimple } from './simple.mjs';
import { loadPapers } from './papers.mjs';
import { MATHS as sub } from './subjects.mjs';
import { labs, GAME } from './maths-labs.mjs';
import { tools } from './maths-tools.mjs';
import { extraPages, revise, reviseIdx } from './extras.mjs';
import { DERIVE, unusedDerivations } from './maths-derive.mjs';

const C = 'content/maths/';
export const SEC = [
  { id: 'gcse', sec: 'bridge', name: 'Bridging', long: 'Bridging from GCSE Higher', page: 'bridging.html' },
  { id: 'pure', sec: 'pure', name: 'Pure', long: 'Pure mathematics', page: 'topics.html#pure' },
  { id: 'stats', sec: 'stats', name: 'Statistics', long: 'Statistics', page: 'topics.html#stats' },
  { id: 'mech', sec: 'mech', name: 'Mechanics', long: 'Mechanics', page: 'topics.html#mech' },
].map(s => ({ ...s, dir: s.id, id: s.sec }));

// The plain-language version of a section is written straight under its heading: ">> text", then "<< ideas"
function split(txt, f) {
  const simple = []; let h = null;
  const [lesson, ...rest] = txt.split(/^(?==== )/m), out = [];
  for (const l of lesson.split('\n')) {
    if (l.startsWith('## ')) { h = { h: l.slice(3), body: [] }; simple.push(h); }
    if (l.startsWith('>> ')) h.body.push(l.slice(3), '');
    else if (l.startsWith('<< ')) h.needs = l.slice(3);
    else out.push(l);
  }
  for (const s of simple) if (!s.body.length || !s.needs) throw new Error(`${f}: "${s.h}" needs >> lines and a << line`);
  return { txt: out.join('\n') + rest.join(''), simple };
}

export function buildMaths({ OUT, SYNC, syncJs, page: page0, topicPages, dbFor, topicIdx, uid, chemIds }) {
  for (const d of ['maths/t', 'maths/data']) fs.mkdirSync(`${OUT}/${d}`, { recursive: true });
  const page = o => page0({ sub, ...o });
  const { addSimple, ideas, unused } = makeSimple(C, [], 'm-');
  const topics = SEC.flatMap(s => fs.readdirSync(C + s.dir).filter(f => f.endsWith('.md')).sort().map(f => {
    const { txt, simple } = split(fs.readFileSync(`${C}${s.dir}/${f}`, 'utf8'), f), t = { ...parseTopic(txt, f, figure, true), sec: s.id };
    t.simple = t.toc.map(([id], i) => ({ id, body: simple[i].body.join('\n'), needs: simple[i].needs })); return t;
  }));
  const byId = Object.fromEntries(topics.map(t => [t.id, t]));
  for (const t of topics) {
    if (chemIds.includes(t.id)) throw new Error(`${t.id} is also a chemistry topic. Saved progress would mix them up.`);
    t.cards.forEach(c => c.id = uid(t.id, c.f)); t.questions.forEach(q => q.id = uid(t.id, q.q));
    for (const k of ['needs', 'leads']) t[k] = (t[k] || '').split(',').map(s => s.trim()).filter(Boolean).map(id => { if (!byId[id]) throw new Error(`${t.id}: unknown topic ${id}`); return byId[id]; });
    t.papers = t.sec === 'pure' ? ['1', '2'] : t.sec === 'bridge' ? [] : ['3'];
    if (t.sec === 'bridge') t.level = 'Bridge';
    // Mechanics answers that use g = 9.8 are often given to 2 significant figures, so those are accepted too
    if (t.sec === 'mech') for (const q of t.questions) if (q.k === 'n' && q.u && q.z > 1e-5) q.z = Math.max(q.z, .5001 * 10 ** (Math.floor(Math.log10(Math.abs(q.a))) - 1));
  }
  for (const k in ideas) { const to = ideas[k].to; if (to) { const [t, s] = to.split('#'); if (!byId[t]?.toc.some(x => x[0] === s)) { const m = `ideas.txt: ${k} links to ${to}, which isn't there`; if (process.env.DRAFT) console.log(m); else throw new Error(m); }; } }
  const papers = loadPapers(id => byId[id], 'Pearson');
  topicPages({ sub, SEC, topics, papers, addSimple });
  if (unused().length) console.log('maths ideas not used:', unused().join(', '));

  const row = t => `<li><a class="row" href="t/${t.id}.html"><span class="r-ref">${t.sec === 'bridge' ? '' : t.ref}</span><span class="r-t"><strong>${esc(t.title)}</strong><span>${esc(t.blurb)}</span></span><span class="r-p" data-bar="${t.id}"></span></a></li>`;
  const br = topics.filter(t => t.sec === 'bridge'), n = { t: topics.length - br.length, c: topics.reduce((s, t) => s + t.cards.length, 0), q: topics.reduce((s, t) => s + t.questions.length, 0) };
  const rack = SEC.map(s => `<div class="rk s-${s.id}"><div class="tubes">${topics.filter(t => t.sec === s.id).map(t => `<a class="tube" href="t/${t.id}.html" data-tube="${t.id}" aria-label="${esc(t.title)}"><i></i><span class="tip">${esc(t.short || t.title)}</span></a>`).join('')}</div><a class="rk-n" href="${s.page}">${s.name}</a></div>`).join('');
  const list = a => `<ul class="tools">${a.map(t => `<li><a href="${t.file}"><strong>${t.title}</strong><span>${t.desc}</span></a></li>`).join('')}</ul>`;

  page({ file: 'index.html', title: '', desc: 'Free Edexcel A-Level Maths lessons, flashcards and practice tests, with bridging lessons from GCSE Higher.', body: `
<section class="hero wrap"><h1>Edexcel A-Level Maths, one clear step at a time</h1>
<p class="lead">Free lessons, flashcards and exam-style questions for all of Pure, Statistics and Mechanics. Every question has a hint and full working.</p>
<p class="cta"><a class="btn" href="topics.html">Browse topics</a><a class="btn quiet" href="bridging.html">Check my GCSE maths</a></p>
<div class="rack" id="rack">${rack}</div><p class="cap" id="rack-c">Each bar is a topic. It fills as you finish the lesson, learn the flashcards and answer the questions.</p></section>
<section class="wrap" id="today" hidden></section>
${revise()}
<section class="wrap split"><div class="s-bridge"><h2>Just starting A-Level?</h2><p>A-Level uses GCSE Higher algebra, graphs and trigonometry from the first week. The ${br.length} bridging lessons cover what it assumes, and a short check shows you which ones you need.</p><p><a class="btn" href="bridging.html#check">Take the starting check</a></p></div>
<div><h2>Preparing for an exam?</h2><p>Build a test from any mix of topics, sit a timed paper with the same marks and length as the real Paper 1, 2 or 3, or work through real past papers.</p><p><a class="btn" href="practice.html">Start a test</a></p></div></section>
<section class="wrap"><h2>Try the labs</h2><p>Twelve things to drag, launch and balance, from matching graphs to hitting a target with a projectile. Each one ends with a challenge for stars and badges. <a href="labs.html">Go to the labs</a>.</p></section>
<section class="wrap"><h2>Tools</h2>${list([...tools, { file: 'derivations.html', title: 'Derivations', desc: 'Every proof and derivation in the course, animated one step at a time.' }])}</section>` });

  page({ file: 'topics.html', nav: 'topics.html', title: 'Topics', desc: `All ${n.t} Edexcel A-Level Maths topics with lessons, flashcards and questions.`, body: `<div class="wrap nar"><header class="ph"><h1>Topics</h1><p class="lead">The numbers match the Edexcel specification. Year 1 topics are also the AS course.</p></header>
${SEC.slice(1).map(s => `<section class="s-${s.id}" id="${s.id}"><h2 class="sh">${s.long}</h2>${['Year 1', 'Year 2'].map(y => { const r = topics.filter(t => t.sec === s.id && t.level === y); return r.length ? `<h3 class="yr">${y}</h3><ul class="rows">${r.map(row).join('')}</ul>` : ''; }).join('')}</section>`).join('')}
<p>If GCSE feels like a long time ago, start with the <a href="bridging.html">bridging lessons</a>.</p></div>` });

  page({ file: 'bridging.html', nav: 'bridging.html', sec: 'bridge', title: 'Bridging from GCSE Higher', desc: 'The GCSE Higher maths that A-Level assumes you can do.', scripts: ['check.js'], body: `<div class="wrap nar"><header class="ph"><h1>Bridging from GCSE Higher</h1><p class="lead">A-Level doesn’t teach these again. Most lost marks in the first term come from algebra, so it’s worth making them automatic.</p></header>
<section id="check" class="panel"><h2>Starting check</h2><p>${['', '', '', '', '', '', '', '', 'Sixteen'][br.length] || br.length * 2} multiple choice questions, two on each lesson. Guess if you don’t know. At the end you’ll see which lessons to read and which you can skip.</p><div id="diag"><button class="btn" id="diag-go">Start the check</button></div></section>
<h2 class="sh">The lessons</h2><ul class="rows">${br.map(row).join('')}</ul>
<h2>What to read before each A-Level topic</h2><div class="tw"><table><thead><tr><th scope="col">A-Level topic</th><th scope="col">Read first</th></tr></thead><tbody>${topics.filter(t => t.sec !== 'bridge' && t.needs.length).map(t => `<tr><th scope="row"><a href="t/${t.id}.html">${esc(t.short || t.title)}</a></th><td>${t.needs.map(x => `<a href="t/${x.id}.html">${esc(x.short || x.title)}</a>`).join(', ')}</td></tr>`).join('')}</tbody></table></div></div>` });

  page({ file: 'flashcards.html', nav: 'flashcards.html', title: 'Flashcards', desc: `${n.c} flashcards for Edexcel A-Level Maths with spaced repetition.`, scripts: ['cards.js'], body: `<div class="wrap nar"><header class="ph"><h1>Flashcards</h1><p class="lead">${n.c} cards. The ones you know come back after longer gaps, and the ones you miss come back sooner.</p></header><div id="fc"></div></div>` });
  page({ file: 'practice.html', nav: 'practice.html', title: 'Tests', desc: 'Build an Edexcel A-Level Maths practice test, or sit a timed paper.', scripts: ['answers.js', 'papers.js', 'practice.js'], body: `<div class="wrap nar"><header class="ph"><h1>Tests</h1><p class="lead">${n.q} questions with hints and full working, and ${papers.length} real past papers. For more practice on one skill, try <a href="endless.html">endless practice</a>.</p></header><div id="pr"></div></div>` });
  page({ file: 'progress.html', title: 'Your progress', desc: 'See, back up or reset your progress.', scripts: ['progress.js'], body: `<div class="wrap nar"><header class="ph"><h1>Your progress</h1><p class="lead">Your maths progress is below. Backups${SYNC ? ', sync codes' : ''} and resets cover maths and chemistry together.</p></header>${SYNC ? '<div id="sync" class="panel"></div>' : ''}<div id="pg"></div></div>` });

  /* labs */
  page({ file: 'labs.html', nav: 'labs.html', title: 'Labs', desc: 'Twelve interactive maths labs with challenges.', scripts: ['../maths/data/game.js', 'lab-game.js', 'labs-list.js'], body: `<div class="wrap nar"><header class="ph"><h1>Labs</h1><p class="lead">Move things and see what the maths does. Then take the five-round challenge in each lab for up to three stars.</p></header><div id="rank"></div><ol class="rows labs">${labs.map(l => `<li class="s-${byId[l.topic].sec}"><a class="row" href="${l.file}" data-id="${l.id}"><span class="r-ref">${l.n}</span><span class="r-t"><strong>${l.title}</strong><span>${l.desc}</span></span><span class="r-d"></span></a></li>`).join('')}</ol><h2>Badges</h2><p id="bdg-n"></p><div class="bdgs" id="bdgs"></div></div>` });
  for (const l of labs) { const t = byId[l.topic]; page({ file: l.file, nav: 'labs.html', title: l.title, desc: l.desc, sec: t.sec, cls: 'lab-p', scripts: ['../maths/data/game.js', 'lab-game.js', 'maths/plot.js', 'maths/lab.js', l.js], body: `<div class="wrap nar"><header class="ph"><p class="note"><a href="labs.html">Labs</a>, number ${l.n}</p><h1>${l.title}</h1><p class="lead">${l.desc}</p><p class="note">Revise it first: the lesson on <a href="t/${t.id}.html">${esc(t.title)}</a>.</p></header><details class="ez"><summary><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7v.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>Explain it simply</span></summary><div class="ez-b">${blocks(l.simple, {})}</div></details><div id="ml" data-lab="${l.id}"></div></div>` }); }

  /* tools */
  page({ file: 'tools.html', nav: 'tools.html', title: 'Tools', desc: 'Endless practice, a graph plotter, and statistics and mechanics calculators that show their working.', body: `<div class="wrap nar"><header class="ph"><h1>Tools</h1><p class="lead">For practice that never runs out, and for checking your own work.</p></header>${list([...tools, { file: 'derivations.html', title: 'Derivations', desc: 'Every proof and derivation in the course, animated one step at a time.' }])}</div>` });
  for (const t of tools) page({ file: t.file, nav: 'tools.html', title: t.title, desc: t.desc, sec: t.sec || '', scripts: t.js, body: `<div class="wrap"><header class="ph"><h1>${t.title}</h1><p class="lead">${t.lead || t.desc}</p></header><div id="mt"></div></div>` });
  if (unusedDerivations().length) throw new Error('Derivations not used in a lesson: ' + unusedDerivations().join(', '));
  const inT = Object.fromEntries(topics.flatMap(t => [...t.html.matchAll(/id="dv-([^"]+)"/g)].map(m => [m[1], t]))), dv = need => SEC.slice(1).map(s => { const a = Object.keys(inT).filter(k => DERIVE[k].need === need && inT[k].sec === s.id); return a.length ? `<section class="s-${s.id}"><h3>${s.long}</h3><ul class="rows">${a.map(k => `<li><a class="row two" href="t/${inT[k].id}.html#dv-${k}"><span class="r-t"><strong>${DERIVE[k].title}</strong><span>${esc(inT[k].title)}</span></span></a></li>`).join('')}</ul></section>` : ''; }).join('');
  page({ file: 'derivations.html', nav: 'tools.html', title: 'Derivations', desc: `${Object.keys(inT).length} animated derivations for Edexcel A-Level Maths.`, body: `<div class="wrap nar"><header class="ph"><h1>Derivations</h1><p class="lead">Every proof and derivation, one animated step at a time. Press play, or go through at your own speed.</p></header><h2 class="sh">You can be asked for these</h2><p>The specification expects you to be able to write these out yourself.</p>${dv('must')}<h2 class="sh">Worth understanding</h2><p>You won’t usually be asked to prove these, but they show where the formulas come from.</p>${dv('see')}</div>` });
  const fs1 = new Set(); // these headings are used twice on the formulae page
  page({ file: 'formulae.html', title: 'Formulae', desc: 'Every formula for Edexcel A-Level Maths, split into the ones you’re given and the ones you have to remember.', body: `<div class="wrap nar"><header class="ph"><h1>Formulae</h1><p class="lead">What you have to remember, and what’s in the booklet you get in the exam.</p></header><div class="prose">${blocks(fs.existsSync(C + 'formulae.txt') || !process.env.DRAFT ? fs.readFileSync(C + 'formulae.txt', 'utf8') : 'x', { toc: null, figure }).replace(/ id="(statistics|mechanics)"/g, (m, k) => fs1.has(k) ? ` id="booklet-${k}"` : (fs1.add(k), m))}</div></div>` });
  page({ file: 'about.html', title: 'About the maths side', desc: 'About the maths half of this site.', body: `<div class="wrap nar"><header class="ph"><h1>About the maths side</h1></header><div class="prose">
<p>This half of the site is for students taking Pearson Edexcel A-Level Mathematics (9MA0) or AS Mathematics (8MA0). It doesn’t cover Further Maths. The switch at the top of every page takes you to chemistry.</p>
<h2>How far to trust it</h2><p>The topics follow issue 4 of the Edexcel specification. The site is independent. It isn’t made, checked or endorsed by Pearson, and its lessons, questions and mark schemes were written with the help of AI. A computer works out every numerical and algebraic answer a second time before the site is published, but no teacher has checked it. If something here disagrees with your teacher or a mark scheme, trust them.</p>
<p>You can get past papers, mark schemes and the full specification from <a href="https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.html">Pearson’s A-Level Mathematics page</a>.</p>
<h2>Typing answers</h2><p>Type maths as you would on a calculator: <strong>3x^2</strong> for a power, <strong>sqrt(2)</strong> for a root, <strong>e^(2x)</strong> with brackets around the whole power, and <strong>/</strong> for a fraction. The site shows how it has read your answer before you check it. Any correct form is accepted unless the question asks for a particular one.</p>
<h2>Privacy</h2><p>Privacy works the same way on both sides. See <a href="../about.html">about this site</a>.</p></div></div>` });

  const got = extraPages({ OUT, sub, page: page0, byId });

  /* data */
  const db = dbFor({ SEC, topics, papers, extra: { sub: 'm' } });
  fs.writeFileSync(`${OUT}/maths/data/db.js`, 'window.DB=' + JSON.stringify(db) + syncJs);
  fs.writeFileSync(`${OUT}/maths/data/game.js`, 'window.GAME=' + JSON.stringify(GAME));
  const idx = topicIdx(topics).concat(tools.map(t => ({ u: t.file, t: t.title, h: '', x: t.desc })), labs.map(l => ({ u: l.file, t: `Lab: ${l.title}`, h: '', x: l.desc })), [{ u: 'derivations.html', t: 'Derivations', h: '', x: Object.values(DERIVE).map(d => d.title).join(', ') + ' proof prove first principles' }, { u: 'formulae.html', t: 'Formulae', h: '', x: 'formula booklet given remember derivatives integrals identities' }]);
  fs.writeFileSync(`${OUT}/maths/data/search.js`, 'window.IDX=' + JSON.stringify(idx.concat(reviseIdx())));
  console.log(`Maths: ${topics.length} topics, ${n.c} cards, ${n.q} questions (${topics.reduce((s, t) => s + t.questions.reduce((a, q) => a + q.n, 0), 0)} marks), ${got.blitz} quick facts, ${got.spot} mistakes to find`);
}
