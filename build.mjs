import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import cfg from './site.config.mjs';
import { parseTopic, inline, esc } from './lib/markup.mjs';
import { figure } from './lib/figures.mjs';
import { MECH } from './lib/mechanisms.mjs';
import { tools, dataPage } from './lib/pages.mjs';
import { labs } from './lib/labs.mjs';
import { howHtml } from './lib/labs-how.mjs';
import { GAME } from './lib/game.mjs';
import { makeSimple } from './lib/simple.mjs';
import { CHEM, MATHS } from './lib/subjects.mjs';
import { buildMaths } from './lib/maths-site.mjs';
import { loadPapers, topicList } from './lib/papers.mjs';
import { extraPages, revise, reviseIdx } from './lib/extras.mjs';

const OUT = 'dist';
const SYNC = process.env.SYNC_PROJECT || cfg.sync; // Firebase project ID for sync codes, or '' for none
const SITE = (process.env.SITE_URL || cfg.url).replace(/\/$/, '');
const { addSimple, labSimple } = makeSimple('content/simple/', ['bridge', 'physical', 'inorganic', 'organic', 'labs']);
fs.rmSync(OUT, { recursive: true, force: true });
for (const d of ['t', 'assets', 'data', 'assets/fonts']) fs.mkdirSync(`${OUT}/${d}`, { recursive: true });

const SEC = [
  { id: 'bridge', name: 'Bridging', long: 'Bridging from Combined Higher', page: 'bridging.html' },
  { id: 'physical', name: 'Physical', long: 'Physical chemistry', page: 'topics.html#physical' },
  { id: 'inorganic', name: 'Inorganic', long: 'Inorganic chemistry', page: 'topics.html#inorganic' },
  { id: 'organic', name: 'Organic', long: 'Organic chemistry', page: 'topics.html#organic' },
];
const topics = SEC.flatMap(s => fs.readdirSync(`content/${s.id}`).sort().map(f => ({ ...parseTopic(fs.readFileSync(`content/${s.id}/${f}`, 'utf8'), f, figure), sec: s.id })));
const byId = Object.fromEntries(topics.map(t => [t.id, t]));
const uid = (t, s) => t + '-' + crypto.createHash('sha1').update(s).digest('hex').slice(0, 7);
for (const t of topics) {
  t.cards.forEach(c => c.id = uid(t.id, c.f)); t.questions.forEach(q => q.id = uid(t.id, q.q));
  for (const k of ['needs', 'leads']) t[k] = (t[k] || '').split(',').map(s => s.trim()).filter(Boolean).map(id => { if (!byId[id]) throw new Error(`${t.id}: unknown topic ${id}`); return byId[id]; });
  t.papers = (t.papers || '').split(',').map(s => s.trim()).filter(Boolean);
}
const papers = loadPapers(id => byId[id]);
// The version in every asset's address. It changes when anything that makes the site changes.
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : `${d}/${e.name}`).sort(), hash = (...b) => { const h = crypto.createHash('sha1'); b.forEach(x => h.update(x)); return h.digest('hex').slice(0, 10); };
const v = hash(process.env.SYNC_HOST || '', ...['src', 'lib', 'content'].flatMap(walk).concat('build.mjs', 'site.config.mjs', 'package-lock.json').flatMap(f => [f, fs.readFileSync(f)]));

const icon = {
  save: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 11a3.8 3.8 0 0 1-.5 7.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  theme: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>',
};
const SAME = ['index.html', 'topics.html', 'bridging.html', 'flashcards.html', 'practice.html', 'labs.html', 'tools.html', 'progress.html', 'about.html', 'plan.html', 'map.html', 'mistakes.html', 'clock.html', 'spot.html', 'offline.html']; // pages that both subjects have
function page({ sub = CHEM, file, title, desc, body, sec = '', depth = 0, scripts = [], nav = '', cls = '' }) {
  const r = depth ? '../' : '', a = r + (sub.dir ? '../' : ''); // r: top of this subject, a: top of the site
  const other = sub === CHEM ? MATHS : CHEM, twin = SAME.includes(file) ? file : 'index.html', sw = s => `<a href="${s === sub ? r + 'index.html' : a + other.dir + twin}"${s === sub ? ' aria-current="true"' : ''}>${s.name}</a>`;
  const full = title ? `${title} | ${cfg.name}` : `${cfg.name}: ${sub.tagline}`;
  const html = `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website">${SITE ? `<link rel="canonical" href="${SITE}/${sub.dir}${file === 'index.html' ? '' : file}">` : ''}
<meta name="color-scheme" content="light dark"><link rel="icon" href="${a}assets/icon.svg" type="image/svg+xml"><link rel="manifest" href="${a}manifest.webmanifest"><link rel="apple-touch-icon" href="${a}assets/icon-180.png"><meta name="theme-color" content="#f4f7f7" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#10191e" media="(prefers-color-scheme:dark)">
<link rel="preload" href="${a}assets/fonts/next.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${a}assets/katex.css?${v}"><link rel="stylesheet" href="${a}assets/site.css?${v}">
<script>try{var t=localStorage.getItem('titre-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}</script></head>
<body class="${[sub.cls, sec && 's-' + sec, cls].filter(Boolean).join(' ')}" data-root="${r}" data-assets="${a}"><a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap"><a class="brand" href="${r}index.html"><svg viewBox="0 0 20 28" width="17" height="24" aria-hidden="true"><path d="M4 1h12M6 1v19a4 4 0 0 0 8 0V1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 12h6v8a3 3 0 0 1-6 0z" fill="var(--manganate)"/></svg>${cfg.name}</a>
<div class="sw" role="group" aria-label="Subject">${sw(CHEM)}${sw(MATHS)}</div><a class="sv" id="save-b" href="${r}progress.html"${file === 'progress.html' ? ' aria-current="page"' : ''}>${icon.save}<span>Save</span></a>
<nav aria-label="Main">${sub.nav.map(([h, n]) => `<a href="${r}${h}"${nav === h ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
<div class="top-r"><button class="ib" id="search-b" aria-label="Search">${icon.search}</button><button class="ib" id="theme-b" aria-label="Switch between light and dark">${icon.theme}</button></div></div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap"><p><a href="${r}progress.html">Your progress</a> ${sub.foot.map(([h, n]) => `<a href="${r}${h}">${n}</a>`).join(' ')} <a href="${r}offline.html">Use it offline</a> <a href="${r}about.html">About this site</a></p>
<p>${sub.note}</p></div></footer>
<dialog id="search" aria-label="Search"><form method="dialog"><input type="search" id="search-i" placeholder="${sub.search}" autocomplete="off" aria-label="Search"><button class="btn quiet">Close</button></form><div id="search-r" role="list"></div></dialog>
${sub.dir ? `<script src="${a}assets/katex.min.js?${v}" defer></script><script src="${a}assets/maths/mexpr.js?${v}" defer></script>` : ''}<script src="${r}data/db.js?${v}" defer></script><script src="${a}assets/app.js?${v}" defer></script>${SYNC ? `<script src="${a}assets/sync.js?${v}" defer></script>` : ''}${scripts.map(s => `<script src="${a}assets/${s}?${v}" defer></script>`).join('')}</body></html>`;
  fs.writeFileSync(`${OUT}/${sub.dir}${file}`, html);
}

/* ---- topic pages ---- */
function topicPages({ sub, SEC, topics, papers, addSimple }) {
const meta = t => t.sec === 'bridge' ? t.ref : `${sub.board} ${t.ref}`;
for (const t of topics) {
  const list = topics.filter(x => x.sec === t.sec), i = topics.indexOf(t), prev = topics[i - 1], next = topics[i + 1];
  const side = `<nav class="side" aria-label="${SEC.find(s => s.id === t.sec).long}"><p>${SEC.find(s => s.id === t.sec).long}</p><ol>${list.map(x => `<li><a href="${x.id}.html"${x === t ? ' aria-current="page"' : ''} data-prog="${x.id}">${esc(x.short || x.title)}</a></li>`).join('')}</ol></nav>`;
  const marks = t.questions.reduce((s, q) => s + q.n, 0);
  const body = `<div class="wrap lay">${side}<article class="topic" data-topic="${t.id}">
<header class="th"><p class="ref">${esc(meta(t))}${t.sec === 'bridge' ? '' : ` <span>${t.level}</span> <span>Paper${t.papers.length > 1 ? 's' : ''} ${t.papers.join(', ')}</span>`}</p><h1>${esc(t.title)}</h1><p class="lead">${esc(t.blurb)}</p>
${t.needs.length ? `<p class="need"><strong>${sub.needs}</strong> Read first: ${t.needs.map(n => `<a href="${n.id}.html">${esc(n.short || n.title)}</a>`).join(', ')}</p>` : ''}</header>
<div class="tabs" role="tablist"><button role="tab" id="tab-learn" aria-controls="p-learn" aria-selected="true">Lesson</button><button role="tab" id="tab-cards" aria-controls="p-cards" aria-selected="false" tabindex="-1">Flashcards <span>${t.cards.length}</span></button><button role="tab" id="tab-quiz" aria-controls="p-quiz" aria-selected="false" tabindex="-1">Questions <span>${marks} marks</span></button></div>
<section id="p-learn" role="tabpanel" aria-labelledby="tab-learn"><details class="toc"><summary>On this page</summary><ul>${t.toc.map(([id, h]) => `<li><a href="#${id}">${h}</a></li>`).join('')}</ul></details><p class="ez-t">Not making sense? Press <strong>Explain it simply</strong> under any heading. <button class="btn quiet" id="ez-all" hidden>Open them all</button></p><div class="prose">${addSimple(t)}</div>
<div class="done"><button class="btn" id="mark-read">Mark lesson as done</button><button class="btn quiet" data-go="cards">Try the flashcards</button></div>
${t.leads.length ? `<p class="need">This helps you with: ${t.leads.map(n => `<a href="${n.id}.html">${esc(n.title)}</a>`).join(', ')}</p>` : ''}</section>
<section id="p-cards" role="tabpanel" aria-labelledby="tab-cards" hidden><div id="deck"></div></section>
<section id="p-quiz" role="tabpanel" aria-labelledby="tab-quiz" hidden><div id="quiz"></div>${topicList(papers, t.id, sub.owner)}</section>
<nav class="pn" aria-label="Previous and next topic">${prev ? `<a href="${prev.id}.html"><span>Previous</span>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${next.id}.html" class="nx"><span>Next</span>${esc(next.title)}</a>` : ''}</nav></article></div>`;
  page({ sub, file: `t/${t.id}.html`, title: t.title, desc: `${t.blurb} Lesson, flashcards and exam-style questions for ${sub.tagline}.`, body, sec: t.sec, depth: 1, scripts: t.html.includes('class="dv"') ? ['maths/scenes.js', 'maths/derive.js'] : [], nav: t.sec === 'bridge' ? 'bridging.html' : 'topics.html' });
}
}
topicPages({ sub: CHEM, SEC, topics, papers, addSimple });

/* ---- index pages ---- */
const row = t => `<li><a class="row" href="t/${t.id}.html"><span class="r-ref">${t.sec === 'bridge' ? '' : t.ref}</span><span class="r-t"><strong>${esc(t.title)}</strong><span>${esc(t.blurb)}</span></span><span class="r-p" data-bar="${t.id}"></span></a></li>`;
const count = { t: topics.filter(t => t.sec !== 'bridge').length, c: topics.reduce((s, t) => s + t.cards.length, 0), q: topics.reduce((s, t) => s + t.questions.length, 0) };
const rack = SEC.map(s => `<div class="rk s-${s.id}"><div class="tubes">${topics.filter(t => t.sec === s.id).map(t => `<a class="tube" href="t/${t.id}.html" data-tube="${t.id}" aria-label="${esc(t.title)}"><i></i><span class="tip">${esc(t.short || t.title)}</span></a>`).join('')}</div><a class="rk-n" href="${s.page}">${s.name}</a></div>`).join('');
page({ file: 'index.html', title: '', desc: `Free AQA A-Level Chemistry lessons, flashcards and practice tests, with bridging lessons for students who took Combined Science Higher.`, body: `
<section class="hero wrap"><h1>AQA A-Level Chemistry, from the first mole to the last mechanism</h1>
<p class="lead">Free lessons, flashcards and exam-style questions for every topic on the specification. There's nothing to sign up for.</p>
<p class="cta"><a class="btn" href="topics.html">Browse topics</a><a class="btn quiet" href="bridging.html">I took Combined Science</a></p>
<div class="rack" id="rack">${rack}</div><p class="cap" id="rack-c">Each tube is a topic. It fills as you finish the lesson, learn the flashcards and answer the questions.</p></section>
<section class="wrap" id="today" hidden></section>
${revise()}
<section class="wrap split"><div class="s-bridge"><h2>Coming from Combined Higher?</h2><p>A-Level assumes some chemistry that only triple students were taught, such as titrations, percentage yield, fuel cells and esters. The ${topics.filter(t => t.sec === 'bridge').length} bridging lessons cover it.</p><p><a class="btn" href="bridging.html#check">Take the starting check</a></p></div>
<div><h2>Preparing for an exam?</h2><p>Build a test from any mix of topics, or sit a timed paper with the same topics, marks and length as the real Paper 1, 2 or 3. You mark written answers against a mark scheme.</p><p><a class="btn" href="practice.html">Start a test</a></p></div></section>
<section class="wrap"><h2>Do the practicals</h2><p>All 12 required practicals, as labs you can do on screen. Pick up the equipment, take your own readings, and earn stars and badges. <a href="labs.html">Go to the labs</a>.</p></section>
<section class="wrap"><h2>Things you can move and try</h2><ul class="tools">${tools.map(t => `<li><a href="${t.file}"><strong>${t.title}</strong><span>${t.desc}</span></a></li>`).join('')}</ul></section>` });

page({ file: 'topics.html', nav: 'topics.html', title: 'Topics', desc: `All ${count.t} AQA A-Level Chemistry topics with lessons, flashcards and questions.`, body: `<div class="wrap nar"><header class="ph"><h1>Topics</h1><p class="lead">The order and numbers match the AQA specification. Year 1 topics are also the AS course.</p></header>
${SEC.slice(1).map(s => `<section class="s-${s.id}" id="${s.id}"><h2 class="sh">${s.long}</h2>${['Year 1', 'Year 2'].map(y => `<h3 class="yr">${y}</h3><ul class="rows">${topics.filter(t => t.sec === s.id && t.level === y).map(row).join('')}</ul>`).join('')}</section>`).join('')}
<p>If you took Combined Science, start with the <a href="bridging.html">bridging lessons</a>.</p></div>` });

page({ file: 'bridging.html', nav: 'bridging.html', sec: 'bridge', title: 'Bridging from Combined Higher', desc: 'The GCSE triple-only chemistry that A-Level assumes, for students who took Combined Science Higher.', scripts: ['check.js'], body: `<div class="wrap nar"><header class="ph"><h1>Bridging from Combined Higher</h1><p class="lead">You can do A-Level Chemistry without triple science. These lessons cover the content that triple students were taught and you weren't.</p></header>
<section id="check" class="panel"><h2>Starting check</h2><p>Twenty multiple choice questions, two on each lesson. Guess if you don't know. At the end you'll see which lessons to read and which you can skip.</p><div id="diag"><button class="btn" id="diag-go">Start the check</button></div></section>
<h2 class="sh">The lessons</h2><ul class="rows">${topics.filter(t => t.sec === 'bridge').map(row).join('')}</ul>
<h2>What to read before each A-Level topic</h2><div class="tw"><table><thead><tr><th scope="col">A-Level topic</th><th scope="col">Read first</th></tr></thead><tbody>${topics.filter(t => t.sec !== 'bridge' && t.needs.length).map(t => `<tr><th scope="row"><a href="t/${t.id}.html">${esc(t.short || t.title)}</a></th><td>${t.needs.map(n => `<a href="t/${n.id}.html">${esc(n.short || n.title)}</a>`).join(', ')}</td></tr>`).join('')}</tbody></table></div>
<p class="note">These lessons follow the differences between AQA GCSE Chemistry (8462) and AQA Combined Science: Trilogy (8464). If you took Edexcel, OCR or another board, the split is slightly different, but the starting check will still show you what to read.</p></div>` });

page({ file: 'flashcards.html', nav: 'flashcards.html', title: 'Flashcards', desc: `${count.c} flashcards for AQA A-Level Chemistry with spaced repetition.`, scripts: ['cards.js'], body: `<div class="wrap nar"><header class="ph"><h1>Flashcards</h1><p class="lead">${count.c} cards. The ones you know come back after longer gaps, and the ones you miss come back sooner.</p></header><div id="fc"></div></div>` });
page({ file: 'practice.html', nav: 'practice.html', title: 'Tests', desc: 'Build an AQA A-Level Chemistry practice test, or sit a timed paper.', scripts: ['answers.js', 'papers.js', 'practice.js'], body: `<div class="wrap nar"><header class="ph"><h1>Tests</h1><p class="lead">${count.q} questions with worked answers and mark schemes, and ${papers.length} real past papers.</p></header><div id="pr"></div></div>` });
page({ file: 'progress.html', title: 'Your progress', desc: 'See, back up or reset your progress.', scripts: ['progress.js'], body: `<div class="wrap nar"><header class="ph"><h1>Your progress</h1><p class="lead">${SYNC ? 'Progress is saved in this browser. You can also use it on your other devices.' : 'Progress is saved in this browser only. To move it to another device, save a backup file here and open it there.'}</p></header>${SYNC ? '<div id="sync" class="panel"></div>' : ''}<div id="pg"></div></div>` });

/* ---- practicals: pulled from the lessons ---- */
const pracs = topics.flatMap(t => [...t.html.matchAll(/<aside class="box practical">([\s\S]*?)<\/aside>/g)].map(m => ({ n: +m[1].match(/(\d+):/)[1], h: m[1], t }))).sort((a, b) => a.n - b.n);
if (pracs.map(p => p.n).join() !== '1,2,3,4,5,6,7,8,9,10,11,12') throw new Error('Practicals missing: ' + pracs.map(p => p.n));
page({ file: 'practicals.html', title: 'Required practicals', desc: 'All 12 AQA A-Level Chemistry required practicals.', body: `<div class="wrap nar"><header class="ph"><h1>Required practicals</h1><p class="lead">At least 15% of the marks across your papers test practical work. These are the 12 practicals and the details examiners ask about.</p></header><div class="prose">${pracs.map(p => `<section class="s-${p.t.sec}" id="rp${p.n}"><aside class="box practical">${p.h.replaceAll('href="../', 'href="')}</aside><p class="after"><a href="lab-${p.n}.html">Do this practical on screen</a>. From <a href="t/${p.t.id}.html">${esc(p.t.title)}</a>.</p></section>`).join('')}</div></div>` });

/* ---- labs ---- */
page({ file: 'labs.html', nav: 'labs.html', title: 'Labs', desc: 'All 12 AQA A-Level Chemistry required practicals as interactive labs.', scripts: ['../data/game.js', 'lab-game.js', 'labs-list.js'], body: `<div class="wrap nar"><header class="ph"><h1>Labs</h1><p class="lead">Do all 12 required practicals on screen. Pick up the equipment, pour, weigh and measure, and earn stars for getting things right first time.</p></header><div id="rank"></div><p>For a written summary of each one, see <a href="practicals.html">required practicals</a>.</p><ol class="rows labs">${labs.map(l => `<li class="s-${pracs[l.n - 1].t.sec}"><a class="row" href="${l.file}" data-id="${l.id}"><span class="r-ref">${l.n}</span><span class="r-t"><strong>${l.title}</strong><span>${l.desc}</span></span><span class="r-d"></span></a></li>`).join('')}</ol><h2>Badges</h2><p id="bdg-n"></p><div class="bdgs" id="bdgs"></div></div>` });
for (const l of labs) { const t = pracs[l.n - 1].t; page({ file: l.file, nav: 'labs.html', title: l.title, desc: l.desc, sec: t.sec, cls: 'lab-p', scripts: ['../data/game.js', 'lab-core.js', 'lab-game.js', 'lab-bench.js', 'lab-shelf.js', l.js], body: `<div class="wrap nar"><header class="ph"><p class="note"><a href="labs.html">Labs</a>, required practical ${l.n}</p><h1>${l.title}</h1><p class="lead">${l.desc}</p><p class="note">Revise it first: <a href="practicals.html#rp${l.n}">method and exam tips</a>, or the lesson on <a href="t/${t.id}.html">${esc(t.title)}</a>.</p></header>${labSimple(l.id)}${howHtml(l.n)}<div id="lb" data-lab="${l.id}"></div></div>` }); }

/* ---- tools ---- */
page({ file: 'tools.html', nav: 'tools.html', title: 'Tools', desc: 'Interactive chemistry tools: mechanisms, molecular shapes, pH curves, a virtual ion lab and more.', body: `<div class="wrap nar"><header class="ph"><h1>Tools</h1><p class="lead">For the parts of chemistry that are easier to understand when you can change something and see what happens.</p></header><ul class="tools">${tools.map(t => `<li><a href="${t.file}"><strong>${t.title}</strong><span>${t.desc}</span></a></li>`).join('')}</ul></div>` });
for (const t of tools) page({ file: t.file, nav: 'tools.html', title: t.title, desc: t.desc, sec: t.sec, scripts: [].concat(t.js), body: `<div class="wrap"><header class="ph"><h1>${t.title}</h1><p class="lead">${t.lead || t.desc}</p></header>${t.html}</div>` });
page({ file: 'data.html', title: 'Data and formulae', desc: 'Constants, formulae, spectroscopy data and colours for AQA A-Level Chemistry.', body: `<div class="wrap nar"><header class="ph"><h1>Data and formulae</h1><p class="lead">What you're given in the exam, and what you have to remember.</p></header><div class="prose">${dataPage(figure)}</div></div>` });
page({ file: 'about.html', title: 'About this site', desc: `About ${cfg.name}.`, body: `<div class="wrap nar"><header class="ph"><h1>About this site</h1></header><div class="prose">
<p>${cfg.name} is a free study site for students taking AQA A-Level Chemistry (7405) or AS Chemistry (7404). In a titration, the titre is the volume you measure to find something out.</p>
<h2>How far to trust it</h2><p>The topics follow version 1.2 of the AQA specification, dated July 2026. The site is independent. It isn't made, checked or endorsed by AQA, and its lessons, questions and mark schemes were written with the help of AI. Use it alongside your teacher, your textbook and real past papers. If something here disagrees with your teacher or a mark scheme, trust them.</p>
<p>You can get past papers, mark schemes and the full specification from <a href="https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405">AQA's A-Level Chemistry page</a>.</p>
<h2>Privacy</h2><p>There are no accounts, adverts, cookies or tracking. Your progress is stored in your own browser${SYNC ? ', and it isn’t sent anywhere unless you create a sync code. If you do, your progress is also saved under that code in a Google Firebase database. It holds which lessons, flashcards and questions you’ve done, your scores and any exam dates you’ve entered, but not your name or email address. <b>Delete my progress</b> on the <a href="progress.html">progress page</a> clears it from there too' : ' and never sent anywhere'}. The company that hosts the site may keep standard server logs.</p>
<p>Answers, drawings and photos you add to a past paper stay on your device. They aren’t synced, but your marks are.</p>
<h2>Accessibility</h2><p>The typeface is Atkinson Hyperlegible Next, designed by the Braille Institute. It makes similar characters easy to tell apart, which helps with formulae such as Cl and CI. You can use the whole site with a keyboard. Diagrams have text descriptions.</p></div></div>` });
fs.writeFileSync(`${OUT}/404.html`, `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page not found | ${cfg.name}</title><style>body{font:18px/1.5 system-ui;max-width:34rem;margin:15vh auto;padding:0 1.5rem;color:#14222b;background:#f6f8f8}a{color:#7a2a86}@media(prefers-color-scheme:dark){body{color:#e6edee;background:#10191e}a{color:#d99be3}}</style><h1>That page isn't here</h1><p>The link may be old or mistyped. <a id="h" href="./">Go to the home page</a> and search from there.</p><script>var p=location.pathname.split('/');if(/github\\.io$/.test(location.hostname))document.getElementById('h').href='/'+p[1]+'/';else document.getElementById('h').href='/'</script></html>`);

/* ---- data ---- */
const dbFor = ({ SEC, topics, papers, extra }) => ({ topics: topics.map(t => ({ id: t.id, t: t.title, s: t.short || t.title, sec: t.sec, y: t.level, p: t.papers, ref: t.ref, c: t.cards, q: t.questions })), secs: SEC.map(({ id, name, long }) => ({ id, name, long })), papers, ...extra });
const syncJs = SYNC ? ';window.SYNC=' + JSON.stringify({ project: SYNC, host: process.env.SYNC_HOST || 'https://firestore.googleapis.com' }) : '';
for (const f of ['pdf.min.mjs', 'pdf.worker.min.mjs']) fs.copyFileSync(`node_modules/pdfjs-dist/legacy/build/${f}`, `${OUT}/assets/${f}`);
fs.writeFileSync(`${OUT}/data/db.js`, 'window.DB=' + JSON.stringify(dbFor({ SEC, topics, papers })) + syncJs);
// KaTeX nests spans, so count them to take a whole formula out
const noTex = h => { for (let i; (i = h.indexOf('<span class="katex">')) >= 0;) { let d = 0, j = i; const re = /<(\/?)span/g; re.lastIndex = i; for (let m; (m = re.exec(h));) { d += m[1] ? -1 : 1; if (!d) { j = h.indexOf('>', m.index) + 1; break; } } h = h.slice(0, i) + ' ' + h.slice(j); } return h; };
const topicIdx = topics => topics.flatMap(t => {
  const parts = t.html.split(/(?=<h2 id=")/);
  const txt = h => noTex(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<annotation[\s\S]*?<\/annotation>/g, ' ').replace(/<(sub|sup|\/sub|\/sup|strong|\/strong|em|\/em|span[^>]*|\/span)>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').replace(/( [:;,.])+(?= |$)/g, ' …').trim();
  return parts.map(p => { const m = p.match(/^<h2 id="([^"]+)">([\s\S]*?)<\/h2>/); return { u: `t/${t.id}.html${m ? '#' + m[1] : ''}`, t: t.title, h: m ? txt(m[2]) : '', x: txt(p.replace(/^<h2.*?<\/h2>/, '')) }; });
});
const idx = topicIdx(topics).concat(tools.map(t => ({ u: t.file, t: t.title, h: '', x: t.desc })), labs.map(l => ({ u: l.file, t: `Lab: ${l.title}`, h: '', x: `required practical ${l.n} ${l.desc}` })), pracs.map(p => ({ u: `practicals.html#rp${p.n}`, t: `Required practical ${p.n}`, h: '', x: p.h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') })), [{ u: 'data.html', t: 'Data and formulae', h: '', x: 'constants gas constant avogadro infrared nmr chemical shift formula colours' }]);
fs.writeFileSync(`${OUT}/data/search.js`, 'window.IDX=' + JSON.stringify(idx.concat(reviseIdx())));
fs.writeFileSync(`${OUT}/data/mech.js`, 'window.MECH=' + JSON.stringify(MECH.map(m => ({ id: m.id, t: m.t, type: m.type, topic: m.topic, eq: inline(m.eq), cond: inline(m.cond), pre: m.pre ? inline(m.pre) : '', steps: m.steps.map(s => ({ svg: s.svg, cap: inline(s.cap) })) }))));

fs.writeFileSync(`${OUT}/data/game.js`, 'window.GAME=' + JSON.stringify(GAME));

const got = extraPages({ OUT, sub: CHEM, page, byId });

/* ---- maths ---- */
buildMaths({ OUT, SYNC, syncJs, page, topicPages, dbFor, topicIdx, uid, chemIds: topics.map(t => t.id) });

/* ---- assets ---- */
fs.cpSync('src', `${OUT}/assets`, { recursive: true });
const K = 'node_modules/katex/dist'; fs.copyFileSync(`${K}/katex.min.js`, `${OUT}/assets/katex.min.js`);
fs.writeFileSync(`${OUT}/assets/katex.css`, fs.readFileSync(`${K}/katex.min.css`, 'utf8').replace(/,url\([^)]*\.(woff|ttf)\) format\("[^"]+"\)/g, ''));
for (const f of fs.readdirSync(`${K}/fonts`).filter(f => f.endsWith('.woff2'))) fs.copyFileSync(`${K}/fonts/${f}`, `${OUT}/assets/fonts/${f}`);
const A = 'node_modules/@fontsource-variable/atkinson-hyperlegible-';
fs.copyFileSync(`${A}next/LICENSE`, `${OUT}/assets/fonts/LICENSE-atkinson.txt`); fs.copyFileSync('node_modules/katex/LICENSE', `${OUT}/assets/fonts/LICENSE-katex.txt`);
const FN = { next: 'next/files/atkinson-hyperlegible-next-latin-wght-normal', 'next-i': 'next/files/atkinson-hyperlegible-next-latin-wght-italic', 'next-x': 'next/files/atkinson-hyperlegible-next-latin-ext-wght-normal', mono: 'mono/files/atkinson-hyperlegible-mono-latin-wght-normal' };
for (const [k, f] of Object.entries(FN)) fs.copyFileSync(A + f + '.woff2', `${OUT}/assets/fonts/${k}.woff2`);
fs.writeFileSync(`${OUT}/.nojekyll`, '');
if (SITE) {
  const pages = ['', 't/', 'maths/', 'maths/t/'].flatMap(d => fs.readdirSync(`${OUT}/${d}`).filter(f => f.endsWith('.html') && f !== '404.html').map(f => d + f));
  fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(p => `<url><loc>${SITE}/${p.replace(/(^|\/)index\.html$/, '$1')}</loc></url>`).join('')}</urlset>`);
}
console.log(`Built ${topics.length} topics, ${count.c} cards, ${count.q} questions (${topics.reduce((s, t) => s + t.questions.reduce((a, q) => a + q.n, 0), 0)} marks), ${got.blitz} quick facts, ${got.spot} mistakes to find`);

/* ---- home screen and offline ---- */
fs.writeFileSync(`${OUT}/manifest.webmanifest`, JSON.stringify({ name: `${cfg.name}: A-Level Chemistry and Maths`, short_name: cfg.name, start_url: './index.html', scope: './', display: 'standalone', background_color: '#14222b', theme_color: '#14222b', lang: 'en-GB', icons: [{ src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'assets/icon-mask.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }], shortcuts: [['Chemistry plan', 'plan.html'], ['Maths plan', 'maths/plan.html'], ['Flashcards: chemistry', 'flashcards.html'], ['Flashcards: maths', 'maths/flashcards.html']].map(([name, url]) => ({ name, url })) }));
// Everything except the PDF reader, which only works with a paper from another site
const keep = walk(OUT).map(f => f.slice(OUT.length + 1)).filter(f => !/^(404\.html|sitemap\.xml|\.nojekyll)$|\/pdf\.|sw\.js$|LICENSE/.test(f)).map(f => [f, hash(fs.readFileSync(`${OUT}/${f}`))]);
fs.writeFileSync(`${OUT}/sw.js`, fs.readFileSync('src/sw.js', 'utf8').replace('__VER__', v).replace('__FILES__', JSON.stringify(keep)));
