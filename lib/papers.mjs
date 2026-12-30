// AQA past papers: links, and what each question is about. AQA doesn't allow its papers to be copied onto other
// websites but does allow links, so this holds no AQA text, only our own short descriptions. Data is in content/papers.txt.
import fs from 'node:fs';
import { inline } from './markup.mjs';

const BOARD = {
  AQA: { file: 'content/papers.txt', url: /^https:\/\/www\.aqa\.org\.uk\/files\/\S+\.pdf$/, wrong: (y, n, u, w) => /AQA-/.test(u) && !new RegExp(`\\.${y}\\..*AQA-7405${n}-(W-)?${w}-`).test(u), max: n => n === 3 ? 90 : 105, mins: () => 120, label: n => `Paper ${n}`, pre: '' },
  // Paper 3 comes as two booklets, 31 (Statistics) and 32 (Mechanics), sat together in 2 hours
  Pearson: { file: 'content/maths/papers.txt', url: /^https:\/\/qualifications\.pearson\.com\/content\/dam\/pdf\/A-Level\/Mathematics\/2017\/Exam-materials\/\S+\.pdf$/, wrong: (y, n, u, w) => !new RegExp(`9ma0[-_]0?${n}[-_]${w === 'QP' ? 'que' : '(rms|msc)'}[-_]${y}`, 'i').test(u), max: n => n > 3 ? 50 : 100, mins: n => n > 3 ? 60 : 120, label: n => ({ 31: 'Paper 3 Statistics', 32: 'Paper 3 Mechanics' }[n] || `Paper ${n}`), pre: 'm' },
};
export function loadPapers(ok, board = 'AQA') {
  const out = [], X = BOARD[board];
  let p;
  for (const l of fs.readFileSync(X.file, 'utf8').split('\n')) {
    if (!l.trim() || l.startsWith('#')) continue;
    const bad = m => { throw new Error(`papers.txt: ${m} in "${l.slice(0, 90)}"`); };
    if (l.startsWith('@@ ')) {
      const [k, name, qp, ms] = l.slice(3).split(' | ').map(s => s.trim()), [y, n] = k.split(' ');
      for (const u of [qp, ms]) if (!X.url.test(u)) bad('link must be to ' + board);
      for (const [u, w] of [[qp, 'QP'], [ms, 'MS']]) if (X.wrong(y, n, u, w)) bad('link is to another paper');
      out.push(p = { id: `${X.pre}${y}-${n}`, y, n: +n, l: X.label(n), max: X.max(+n), mins: X.mins(+n), name, qp, ms, q: [] });
    } else if (l.startsWith('mc ')) {
      const [a, b] = l.slice(3).split(' | '); let i = +a;
      if (i !== p.q.length + 1) bad('wrong first question');
      p.mc = i;
      for (const x of b.trim().split(' ')) { const [pg, t] = x.split(':'); if (!ok(t) || !+pg) bad('unknown topic or page ' + x); p.q.push([i++, +pg, 1, [t], '']); }
    } else {
      const [i, pg, m, t, d] = l.split(' | ').map(s => s.trim()), ts = t.split(',').map(s => s.trim());
      if (+i !== p.q.length + 1 || !(+pg >= 0) || !+m || !d) bad('bad line');
      ts.forEach(x => ok(x) || bad('unknown topic ' + x));
      p.q.push([+i, +pg, +m, ts, inline(d)]);
    }
  }
  for (const x of out) {
    const sum = x.q.reduce((s, q) => s + q[2], 0), want = x.max;
    if (sum !== want) throw new Error(`${X.file}: ${x.id} adds up to ${sum}, not ${want}`);
    x.q.forEach((q, i) => { if (i && q[1] && q[1] < x.q[i - 1][1]) throw new Error(`${X.file}: ${x.id} question ${q[0]} goes back a page`); });
  }
  return out;
}

// The list on each topic page: longer questions first, newest first, then multiple choice
export function topicList(papers, id, board = 'AQA') {
  const long = [], mc = [];
  for (const p of papers) for (const q of p.q) if (q[3].includes(id)) (p.mc && q[0] >= p.mc ? mc : long).push([p, q]);
  if (!long.length && !mc.length) return '';
  const a = ([p, q], t) => `<a href="${p.qp}${q[1] ? '#page=' + q[1] : ''}" target="_blank" rel="noopener">${t}</a>`, nm = p => `${p.y} ${p.l}`, pg = q => q[1] ? ` Page ${q[1]}.` : '';
  return `<section class="pp-t"><h2>Past-paper questions on this topic</h2><p>These open on ${board}’s website, at the right page where your browser allows it. Write your answer on paper, then check it with the mark scheme.</p>
<ul>${long.map(x => `<li>${a(x, `${nm(x[0])}, question ${x[1][0]}`)}<span>${x[1][4]}, ${x[1][2]} marks.${pg(x[1])} <a href="${x[0].ms}" target="_blank" rel="noopener">Mark scheme<span class="vh"> for ${nm(x[0])}</span></a></span></li>`).join('')}</ul>
${mc.length ? `<details><summary>${mc.length} multiple-choice question${mc.length > 1 ? 's' : ''}</summary><ul>${mc.map(x => `<li>${a(x, `${nm(x[0])}, question ${x[1][0]}`)}<span>${pg(x[1])} <a href="${x[0].ms}" target="_blank" rel="noopener">Mark scheme<span class="vh"> for ${nm(x[0])}</span></a></span></li>`).join('')}</ul></details>` : ''}</section>`;
}
