// Small markup language for the content files. See README for the syntax.
import katex from 'katex';
import '../src/maths/mexpr.js';
import { HELP } from './maths-check.mjs';

export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const minus = s => s.replace(/-/g, '\u2212');

function formula(tok) {
  let out = '', i = 0, m;
  if ((m = tok.match(/^\d+(?=[A-Za-z\[(])/))) { out += m[0]; i = m[0].length; }
  let prev = '';
  while (i < tok.length) {
    const c = tok[i], rest = tok.slice(i);
    if ((m = rest.match(/^\^(\{[^}]*\}|\d*[+-]|\d+|[•n])/))) {
      const v = m[1].replace(/[{}]/g, ''); out += `<sup>${minus(esc(v))}</sup>`; i += m[0].length; prev = 'x'; continue;
    }
    if ((m = rest.match(/^_(\{[^}]*\}|\w)/))) {
      out += `<sub>${minus(esc(m[1].replace(/[{}]/g, '')))}</sub>`; i += m[0].length; prev = 'x'; continue;
    }
    if ((m = rest.match(/^\((aq|s|l|g)\)/))) { out += `\u2060<span class="st">(${m[1]})</span>`; i += m[0].length; prev = ')'; continue; }
    if (/\d/.test(c) && /[A-Za-z)\]]/.test(prev)) {
      m = rest.match(/^\d+/); out += `<sub>${m[0]}</sub>`; i += m[0].length; prev = 'x'; continue;
    }
    if (c === '.') { out += '·'; i++; prev = ''; continue; }
    if (c === '-') { out += '–'; i++; prev = ''; continue; }
    out += esc(c); prev = c; i++;
  }
  return out;
}

export function chem(src) {
  const toks = src.trim().match(/->\[[^\]]*\]|\S+/g) || [];
  const html = toks.map(t => {
    let m;
    if (t === '->') return '<span class="ar">→</span>';
    if (t === '<=>') return '<span class="ar">⇌</span>';
    if ((m = t.match(/^->\[(.*)\]$/))) return `<span class="arc"><span>${m[1].split(' ').map(formula).join(' ')}</span><span class="ar">⟶</span></span>`;
    if (t === '+' || t === '=') return t;
    return formula(t);
  }).join(' ');
  return `<span class="ch${/->|<=>/.test(src) ? ' eq' : ''}">${html}</span>`;
}

const tex = (s, display) => katex.renderToString(s, { displayMode: display, throwOnError: true, strict: 'error', output: 'htmlAndMathml' });
// The maths flashcards and questions keep their LaTeX, and the browser draws it (see tx in src/app.js). Drawing it here would make the data several MB.
let client = false;
const texI = s => { if (!client) return tex(s, false); s = s.replace(/^(?=.*\\(frac|int|sum|lim))/, '\\displaystyle '); tex(s, false); return `<span class="tx">${esc(s)}</span>`; };

export function inline(s) {
  const keep = [];
  const hold = h => { keep.push(h); return `\u0001${keep.length - 1}\u0002`; };
  s = s.replace(/\$([^$]+)\$/g, (_, m) => hold(texI(m)));
  s = s.replace(/~([^~]+)~/g, (_, m) => hold(chem(m)));
  s = esc(s);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`);
  s = s.replace(/_([A-Za-z0-9+]{1,4})_/g, '<sub>$1</sub>');
  s = s.replace(/\*\*(.+?)\*\*(?!\*)/g, '<strong>$1</strong>').replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>');
  while (/\u0001/.test(s)) s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
  return s;
}

const LABEL = { key: 'Key idea', tip: 'Exam tip', mistake: 'Common mistake', worked: 'Worked example', practical: 'Required practical', link: 'Combined Higher students', proof: 'Proof to learn', deep: 'Beyond the spec' };
export const slug = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function blocks(src, ctx) {
  const L = src.replace(/\r/g, '').split('\n');
  let out = '', i = 0;
  const para = /^(#|\||- |\d+\. |:::|\$\$|\[\[|\?\?\?|~~)/;
  while (i < L.length) {
    const l = L[i];
    let m;
    if (!l.trim()) { i++; continue; }
    if ((m = l.match(/^(#{2,3}) (.*)/))) {
      const id = slug(m[2].replace(/[~$*]/g, '')); const n = m[1].length;
      if (n === 2) ctx.toc?.push([id, inline(m[2])]);
      out += `<h${n} id="${id}">${inline(m[2])}</h${n}>`; i++; continue;
    }
    if ((m = l.match(/^::: ?(\w+) ?(.*)/))) {
      const body = []; i++;
      while (i < L.length && L[i].trim() !== ':::') body.push(L[i++]);
      if (i >= L.length) throw new Error('Unclosed ::: ' + l);
      i++;
      if (!LABEL[m[1]]) throw new Error('Unknown box ' + m[1]);
      out += `<aside class="box ${m[1]}"><p class="box-t"><span>${LABEL[m[1]]}</span>${m[2] ? ' ' + inline(m[2]) : ''}</p>${blocks(body.join('\n'), {...ctx, toc: null})}</aside>`;
      continue;
    }
    if ((m = l.match(/^\?\?\? (.*)/))) {
      const body = []; i++;
      while (i < L.length && L[i].trim()) body.push(L[i++]);
      out += `<details class="recall"><summary>${inline(m[1])}</summary><div>${blocks(body.join('\n'), {...ctx, toc: null})}</div></details>`;
      continue;
    }
    if ((m = l.match(/^\[\[(\w+):([^\]]+)\]\](.*)/))) {
      if (m[1] !== 'fig') throw new Error('Unknown embed ' + l);
      out += ctx.figure(m[2].trim(), m[3].trim() ? inline(m[3].trim()) : ''); i++; continue;
    }
    if ((m = l.match(/^\$\$(.*)\$\$$/))) { out += `<div class="math">${tex(m[1], true)}</div>`; i++; continue; }
    if ((m = l.match(/^~~ (.*)/))) {
      const rows = [];
      while (i < L.length && L[i].startsWith('~~ ')) rows.push(`<div>${chem(L[i++].slice(3))}</div>`);
      out += `<div class="eqn">${rows.join('')}</div>`; continue;
    }
    if (l.startsWith('|')) {
      const rows = [];
      while (i < L.length && L[i].startsWith('|')) rows.push(L[i++].trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
      const hd = rows[1]?.every(c => /^:?-+:?$/.test(c));
      const w = rows[0].length;
      rows.forEach(r => { if (r.length !== w) throw new Error('Ragged table row: ' + r.join('|')); });
      const tr = (r, t) => `<tr>${r.map((c, k) => t === 'td' && k === 0 ? `<th scope="row">${inline(c)}</th>` : `<${t}${t === 'th' ? ' scope="col"' : ''}>${inline(c)}</${t}>`).join('')}</tr>`;
      out += `<div class="tw" tabindex="0" role="region" aria-label="Table"><table>${hd ? `<thead>${tr(rows[0], 'th')}</thead>` : ''}<tbody>${rows.slice(hd ? 2 : 0).map(r => tr(r, 'td')).join('')}</tbody></table></div>`;
      continue;
    }
    if (/^- /.test(l) || /^\d+\. /.test(l)) {
      const ol = /^\d/.test(l), re = ol ? /^\d+\. / : /^- /, items = [];
      while (i < L.length && re.test(L[i])) items.push(`<li>${inline(L[i++].replace(re, ''))}</li>`);
      out += `<${ol ? 'ol' : 'ul'}>${items.join('')}</${ol ? 'ol' : 'ul'}>`; continue;
    }
    const p = [l]; i++;
    while (i < L.length && L[i].trim() && !para.test(L[i])) p.push(L[i++]);
    out += `<p>${inline(p.join(' '))}</p>`;
  }
  return out;
}

// For data that the browser draws: keeps the LaTeX as text on the maths side
export const inlineFor = (maths, s) => { client = maths; try { return inline(s); } finally { client = false; } };

export function parseTopic(txt, file, figure, maths = false) {
  const m = txt.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('No front matter: ' + file);
  const meta = Object.fromEntries(m[1].split('\n').map(l => { const k = l.indexOf(':'); return [l.slice(0, k).trim(), l.slice(k + 1).trim()]; }));
  const [lesson, ...rest] = m[2].split(/^=== /m);
  const sec = {}; rest.forEach(r => { const n = r.indexOf('\n'); sec[r.slice(0, n).trim()] = r.slice(n + 1); });
  const toc = [];
  const html = blocks(lesson, { toc, figure });
  client = maths;
  const cards = (sec.cards || '').split('\n').filter(l => l.trim()).map(l => {
    const k = l.indexOf(' :: '); if (k < 0) throw new Error(`${file}: bad card ${l}`);
    return { f: inline(l.slice(0, k).trim()), b: inline(l.slice(k + 4).trim()) };
  });
  const questions = (sec.questions || '').split(/\n\s*\n/).filter(b => b.trim()).map(b => {
    try { return parseQ(b.trim(), maths); } catch (e) { throw new Error(`${file}: ${e.message}\n${b}`); }
  });
  client = false;
  return { ...meta, html, toc, cards, questions, plain: lesson.replace(/[~$*#|:[\]]/g, ' ').replace(/\s+/g, ' ') };
}

// Maths only: a hint (> ...) and an answer box that reads algebra (f?). Every answer is worked out again here, so a wrong one stops the build.
function parseM(L, ex) {
  const h = L.filter(l => l.startsWith('> ')).map(l => inline(l.slice(2))).join(' '); let m;
  if (!h) throw new Error('Maths questions need a hint: > ...');
  if ((m = L[0].match(/^#\? \[(\d+)\] (.*)/))) {
    const mm = L.find(l => l.startsWith('= '))?.match(/^= (\S+) ?(.*?) ;; (.+)$/); if (!mm || !ex) throw new Error('Needs "= value unit ;; expression" and working');
    const a = Function(...Object.keys(HELP), 'return ' + mm[3])(...Object.values(HELP)), v = MX.value(mm[1]), plain = /^-?[\d.]+$/.test(mm[1]), two = / 2 significant figures/.test(m[2]) ? .5001 * 10 ** (Math.floor(Math.log10(Math.abs(a))) - 1) : 0;
    if (!(Math.abs(v - a) <= (plain ? Math.max(Math.abs(a) * .006, 1e-9, two) : 1e-9 * (1 + Math.abs(a))))) throw new Error(`Answer ${v} but the check gives ${a}`);
    const whole = Math.abs(a - Math.round(a)) < 1e-9, dp = plain ? (mm[1].split('.')[1] || '').length : 9; // z: how far off an answer can be, so that sensible rounding is accepted
    if (plain && !whole && Math.abs(v - a) > .51 * 10 ** -dp) throw new Error(`${mm[1]} isn't ${a} rounded`);
    return { k: 'n', q: inline(m[2]), a, z: whole ? 1e-6 : Math.max(Math.abs(a) * .0051, .51 * 10 ** -dp, two), s: plain ? mm[1] : `<span class="tx">${esc(MX.tex(MX.parse(mm[1])))}</span>`, u: mm[2] ? inline(mm[2]) : '', x: ex, n: +m[1], h };
  }
  if ((m = L[0].match(/^f\? \[(\d+)\] (.*)/))) {
    const mm = L.find(l => l.startsWith('= '))?.match(/^= (\+c )?(.+?)(?: ;; \$(.+)\$)?$/), ck = L.find(l => l.startsWith('% '))?.match(/^% ([DIE]) (.+)$/); if (!mm || !ex) throw new Error('Needs "= expression" and working');
    const A = MX.parse(mm[2]), c = !!mm[1];
    if (mm[3]) tex(mm[3], false);
    if (!ck) throw new Error('Needs a check: % D (derivative of), % I (integral of) or % E (equal to)');
    const B = MX.parse(ck[2]), v = [...new Set([...MX.vars(A), ...MX.vars(B)])], at = (T, x, o) => MX.ev(T, { ...o, [v[0]]: x }), d = (T, x, o) => (at(T, x + 1e-5, o) - at(T, x - 1e-5, o)) / 2e-5;
    let n = 0; for (const x of [.37, .62, 1.13, 1.7, 2.4, 3.3]) { const o = Object.fromEntries(v.slice(1).map((k, i) => [k, .9 + i * .7])), [l, r] = ck[1] === 'D' ? [at(A, x, o), d(B, x, o)] : ck[1] === 'I' ? [d(A, x, o), at(B, x, o)] : [at(A, x, o), at(B, x, o)]; if (!isFinite(l) || !isFinite(r)) continue; n++; if (Math.abs(l - r) > 1e-4 * (1 + Math.abs(l) + Math.abs(r))) throw new Error(`The check fails at ${x}: ${l} and ${r}`); }
    if (n < 2) throw new Error('The check could not be worked out anywhere');
    return { k: 'e', q: inline(m[2]), a: mm[2], c: c ? 1 : 0, s: `<span class="tx">${esc((mm[3] || MX.tex(A)) + (c ? '+c' : ''))}</span>`, u: c ? '+ <em>c</em>' : '', x: ex, n: +m[1], h };
  }
  return { h };
}

function parseQ(b, maths) {
  const L = b.split('\n'); let m;
  const ex = L.filter(l => l.startsWith('! ')).map(l => inline(l.slice(2))).join('<br>');
  const M = maths ? parseM(L, ex) : {}; if (M.k) return M;
  if ((m = L[0].match(/^\? (.*)/))) {
    const ok = L.filter(l => l.startsWith('* ')).map(l => inline(l.slice(2)));
    const no = L.filter(l => l.startsWith('- ')).map(l => inline(l.slice(2)));
    if (ok.length !== 1 || no.length !== 3 || !ex) throw new Error('MCQ needs 1 right, 3 wrong, 1 explanation');
    if (new Set([...ok, ...no]).size !== 4) throw new Error('Duplicate options');
    return { k: 'm', q: inline(m[1]), o: [...ok, ...no], x: ex, n: 1, ...M };
  }
  if ((m = L[0].match(/^#\? \[(\d+)\] (.*)/))) {
    const a = L.find(l => l.startsWith('= ')); const mm = a?.match(/^= (\S+) ?(.*?) ;; (.+)$/);
    if (!mm || !ex) throw new Error('Numeric needs "= value unit ;; expr" and working');
    const v = +mm[1], calc = Function('ln', 'log', 'exp', 'sqrt', 'return ' + mm[3])(Math.log, Math.log10, Math.exp, Math.sqrt);
    if (!(Math.abs(v - calc) <= Math.abs(calc) * 0.006 + 1e-15)) throw new Error(`Answer ${v} but expression gives ${calc}`);
    return { k: 'n', q: inline(m[2]), a: v, s: mm[1], u: mm[2] ? inline(mm[2]) : '', x: ex, n: +m[1] };
  }
  if ((m = L[0].match(/^@\? \[(\d+)\] (.*)/))) {
    const pts = L.filter(l => l.startsWith('+ ')).map(l => inline(l.slice(2)));
    if (pts.length < +m[1]) throw new Error(`Mark scheme has ${pts.length} points for ${m[1]} marks`);
    return { k: 'w', q: inline(m[2]), p: pts, x: ex, n: +m[1], ...M };
  }
  throw new Error('Unknown question type');
}
