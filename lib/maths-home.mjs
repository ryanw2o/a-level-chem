// The maths home page. src/maths/home.js runs the graph at the top.
import { esc } from './markup.mjs';
import { EXTRAS, OFF } from './extras.mjs';

const W = 400, H = 170, ln = (d, c = '') => `<path d="${d}"${c ? ` class="${c}"` : ''}/>`;
// Each group of topics sits on a curve from its own part of the course
const CURVE = {
  bridge: x => 20 + 130 * (1 - x),
  pure1: x => 85 - 58 * Math.sin(x * 2 * Math.PI * 1.25),
  pure2: x => 85 - 58 * Math.cos(x * 2 * Math.PI * 1.25),
  stats: x => 150 - 128 * Math.exp(-(((x - .5) * 6) ** 2) / 2),
  mech: x => 150 - 128 * 4 * x * (1 - x),
};
function path(f, list) {
  const N = 400, pts = Array.from({ length: N + 1 }, (_, i) => [14 + (W - 28) * i / N, f(i / N)]), len = [0];
  for (let i = 1; i <= N; i++) len[i] = len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  // Evenly spaced along the curve, so that the dots stay far enough apart to tap
  const dots = list.map((t, k) => { const want = len[N] * (list.length > 1 ? k / (list.length - 1) : .5), i = Math.max(0, len.findIndex(l => l >= want - 1e-6)), x = pts[i][0] / W * 100; return `<a class="nd${x < 28 ? ' l' : x > 72 ? ' r' : ''}" href="t/${t.id}.html" data-tube="${t.id}" aria-label="${esc(t.title)}" style="left:${x.toFixed(2)}%;top:${(pts[i][1] / H * 100).toFixed(2)}%"><i></i><span class="tip">${esc(t.short || t.title)}</span></a>`; }).join('');
  return `<div class="cv"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${ln('M' + pts.filter((_, i) => i % 4 === 0).map(p => p.map(v => v.toFixed(1)).join(' ')).join('L'))}</svg>${dots}</div>`;
}
const ICON = {
  'plan.html': 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M8.5 15l2.2 2.2 4.5-4.4', 'map.html': 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', 'mistakes.html': 'M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4h4M12 8v4.5l3 2', 'clock.html': 'M12 7a7 7 0 1 0 .01 0M12 10v4M9.5 3h5M12 3v4M18 6.5l1.6 1.6', 'spot.html': 'M10.5 4a6.5 6.5 0 1 0 .01 0M15.3 15.3L21 21M8.4 8.4l4.2 4.2M12.6 8.4l-4.2 4.2', 'offline.html': 'M7 2.8h10v18.4H7zM12 7v7M9 11.4l3 3 3-3M10.5 18h3',
};
const bell = (a, b) => { const o = []; for (let x = a; x <= b; x += 2) o.push(`${x} ${(119 - 95 * Math.exp(-(((x - 100) / 28) ** 2) / 2)).toFixed(1)}`); return o.join('L'); };
const LABS = [
  ['lab-4.html', 'Walk round the unit circle', 'pure', ln('M100 20a50 50 0 1 0 .01 0M35 70h130M100 5v130', 'g') + ln('M100 70L136 35') + ln('M136 35v35', 'k') + '<circle cx="136" cy="35" r="6"/>'],
  ['lab-8.html', 'Shade the tail', 'stats', ln('M' + bell(126, 188) + 'L188 120L126 120Z', 'f') + ln('M10 120h180', 'g') + ln('M' + bell(12, 188)) + ln('M126 ' + bell(126, 126).split(' ')[1] + 'V120', 'k') + '<circle cx="126" cy="120" r="6"/>'],
  ['lab-10.html', 'Hit the target', 'mech', ln('M10 120h180', 'g') + ln('M20 120Q92 -62 164 120', 'd') + ln('M20 120Q56 28 92 29') + ln('M150 121h28', 'k') + '<circle cx="92" cy="29" r="7"/>'],
];
export function homePage({ SEC, topics, n, br, list, tools }) {
  const of = (s, y) => topics.filter(t => t.sec === s && (!y || t.level === y)), sec = id => SEC.find(s => s.id === id);
  const card = (id, title, inner, wide) => `<section class="cc s-${id}${wide ? ' w' : ''}"><h3><a href="${sec(id).page}">${title}</a><span data-sec="${id}"></span></h3>${inner}</section>`;
  return `<section class="mh"><div class="wrap mh-g"><div class="mh-t"><h1>Edexcel A-Level Maths, one clear step at a time</h1>
<p class="lead">Free lessons, flashcards and exam-style questions for all of Pure, Statistics and Mechanics. Every question has a hint and full working.</p>
<p class="cta"><a class="btn" href="topics.html">Browse topics</a><a class="btn quiet" href="bridging.html">Check my GCSE maths</a></p></div>
<div class="mh-p" id="mh" hidden><div class="mh-tabs" role="group" aria-label="Choose a graph"></div><div class="mh-s"></div><div class="mh-r"><p class="mh-e"></p><p class="mh-v"></p></div><div class="mh-c"><input type="range" min="0" max="1000" value="180" aria-label="Move the point along the curve"><button type="button"></button></div></div></div></section>
<section class="wrap" id="today" hidden></section>
<section class="wrap"><h2>Your topics</h2><p class="cap">Each dot is a topic. It fills as you finish the lesson, learn the flashcards and answer the questions.</p><div class="ccs">
${card('pure', 'Pure', `<div class="cv2"><div><p>Year 1</p>${path(CURVE.pure1, of('pure', 'Year 1'))}</div><div><p>Year 2</p>${path(CURVE.pure2, of('pure', 'Year 2'))}</div></div>`, true)}
${card('stats', 'Statistics', path(CURVE.stats, of('stats')))}${card('mech', 'Mechanics', path(CURVE.mech, of('mech')))}${card('bridge', 'Bridging from GCSE', path(CURVE.bridge, br))}</div></section>
<section class="wrap"><h2>Revise</h2><ul class="tiles">${[...EXTRAS, OFF].map(t => `<li><a href="${t.file}"><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">${ln(ICON[t.file])}</svg><strong>${t.title}</strong><span>${t.desc}</span></a></li>`).join('')}</ul></section>
<section class="wrap"><h2>Things to drag, launch and balance</h2><ul class="lbs">${LABS.map(([f, t, s, g]) => `<li class="s-${s}"><a href="${f}"><svg viewBox="0 0 200 140" aria-hidden="true">${g}</svg><strong>${t}</strong></a></li>`).join('')}</ul><p>There are twelve labs, and each one ends with a challenge for stars and badges. <a href="labs.html">See all the labs</a>.</p></section>
<section class="wrap split"><div class="s-bridge"><h2>Just starting A-Level?</h2><p>A-Level uses GCSE Higher algebra, graphs and trigonometry from the first week. The ${br.length} bridging lessons cover what it assumes, and a short check shows you which ones you need.</p><p><a class="btn" href="bridging.html#check">Take the starting check</a></p></div>
<div><h2>Preparing for an exam?</h2><p>Build a test from any mix of topics, sit a timed paper with the same marks and length as the real Paper 1, 2 or 3, or work through real past papers.</p><p><a class="btn" href="practice.html">Start a test</a></p></div></section>
<section class="wrap"><h2>Tools</h2>${list(tools)}</section>`;
}
