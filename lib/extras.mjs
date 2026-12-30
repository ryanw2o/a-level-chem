// The revision pages that both subjects have: today's plan, topic map, mistakes, Beat the clock, Find the mistake, and offline use.
import fs from 'node:fs';
import crypto from 'node:crypto';
import { inlineFor } from './markup.mjs';

export const EXTRAS = [
  { file: 'plan.html', js: 'plan.js', title: 'Today’s plan', desc: 'Put in your exam dates and get a short list of what to do each day, starting with your weakest topics.' },
  { file: 'map.html', js: 'map.js', title: 'Topic map', desc: 'Every topic in red, amber or green, based on your answers.' },
  { file: 'mistakes.html', js: 'mistakes.js', title: 'Your mistakes', desc: 'Questions you got wrong come back a few days later, until you get them right.' },
  { file: 'clock.html', js: 'clock.js', title: 'Beat the clock', desc: 'As many facts as you can in 60 seconds. Try to beat your best score.' },
  { file: 'spot.html', js: 'spot.js', title: 'Find the mistake', desc: 'Each worked answer has one wrong line. Can you spot it?' },
];
export const OFF = { file: 'offline.html', title: 'Use it like an app', desc: 'Put the site on your home screen and use it without the internet.' };

const chunks = (dir, f) => fs.readFileSync(dir + f, 'utf8').split(/^@@ /m).slice(1).map(b => b.trim().split('\n'));
function load(sub, byId) {
  const M = sub.id === 'm', dir = M ? 'content/maths/' : 'content/', T = s => inlineFor(M, s), need = (id, f) => { if (!byId[id]) throw new Error(`${f}: unknown topic ${id}`); return id; };
  // Beat the clock: "prompt | answer | group". Wrong options come from the same group first.
  const blitz = chunks(dir, 'blitz.txt').map(([h, ...L]) => { const [id, title, topic] = h.split(' | '); const f = L.filter(l => l.trim()).map(l => { const [q, a, g = ''] = l.split(/ \| /); if (!a) throw new Error('blitz.txt: ' + l); return [T(q), T(a), g]; }); if (new Set(f.map(x => x[1])).size < 6) throw new Error('blitz.txt: too few different answers in ' + id); return { id: (M ? 'm-' : '') + id, title, topic: need(topic, 'blitz.txt'), f }; });
  // Find the mistake: lines in order, and exactly one that starts "x wrong :: right :: why"
  const spot = chunks(dir, 'spot.txt').map(([h, ...L]) => { const [topic, title] = h.split(' | '); let x = -1; const o = { lines: [] }; for (const l of L) { const k = l[0], s = l.slice(2); if (k === '?') o.q = T(s); else if (k === '-') o.lines.push(T(s)); else if (k === 'x') { if (x >= 0) throw new Error('spot.txt: two wrong lines in ' + title); const [a, b, c] = s.split(' :: '); if (!c) throw new Error('spot.txt: ' + title); x = o.lines.length; o.lines.push(T(a)); o.fix = T(b); o.why = T(c); } else if (l.trim()) throw new Error('spot.txt: ' + l); } if (!o.q || x < 0 || o.lines.length < 2) throw new Error('spot.txt: ' + title); return { id: 'spot-' + crypto.createHash('sha1').update(topic + o.q).digest('hex').slice(0, 7), t: need(topic, 'spot.txt'), title, x, ...o }; });
  return { blitz, spot };
}

export function extraPages({ OUT, sub, page, byId }) {
  const { blitz, spot } = load(sub, byId), D = `${OUT}/${sub.dir}data/`; fs.writeFileSync(D + 'extra.js', 'window.EXTRA=' + JSON.stringify({ blitz, spot }));
  for (const e of EXTRAS) page({ sub, file: e.file, nav: 'tools.html', title: e.title, desc: e.desc, scripts: [...(/clock|spot/.test(e.js) ? ['../' + sub.dir + 'data/extra.js'] : []), e.js], body: `<div class="wrap nar"><header class="ph"><h1>${e.title}</h1><p class="lead">${e.desc}</p></header><div id="ex"></div></div>` });
  page({ sub, ...OFF, scripts: ['offline.js'], body: `<div class="wrap nar"><header class="ph"><h1>${OFF.title}</h1><p class="lead">${OFF.desc}</p></header><div class="panel" id="off"></div><div class="prose">
<h2>Put it on your home screen</h2><h3>Android</h3><ol><li>Open this site in Chrome.</li><li>Press the menu (three dots at the top right).</li><li>Press <strong>Add to Home screen</strong>, then <strong>Install</strong>.</li></ol><h3>iPhone or iPad</h3><ol><li>Open this site in Safari.</li><li>Press the share button (a square with an arrow).</li><li>Press <strong>Add to Home Screen</strong>. You may have to scroll down.</li></ol><p>An iPhone can keep separate progress for the home screen version. Use a <a href="progress.html">sync code</a> to carry it over.</p>
<h2>What works without the internet</h2><p>Lessons, flashcards, questions, labs and tools all work in both subjects. Past papers don’t, because they’re on ${sub.id === 'm' ? 'Pearson’s' : 'AQA’s'} site. If you use a sync code, your progress is sent the next time you’re online.</p></div></div>` });
  return { blitz: blitz.reduce((s, b) => s + b.f.length, 0), spot: spot.length };
}
export const revise = () => `<section class="wrap"><h2>Revise</h2><ul class="tools">${[...EXTRAS, OFF].map(t => `<li><a href="${t.file}"><strong>${t.title}</strong><span>${t.desc}</span></a></li>`).join('')}</ul></section>`;
export const reviseIdx = () => [...EXTRAS, OFF].map(t => ({ u: t.file, t: t.title, h: '', x: t.desc + (t.file === 'plan.html' ? ' countdown planner timetable revision' : t.file === 'offline.html' ? ' install app download' : '') }));
