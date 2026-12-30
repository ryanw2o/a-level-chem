// "Explain it simply" panels: a plain-language version of every lesson section, plus the ideas it relies on.
// Text is in content/simple. See the README for the format.
import fs from 'node:fs';
import { blocks, inline, slug } from './markup.mjs';

// D: folder with ideas.txt and the other files. pre: put before each idea's key, so that a maths idea and a chemistry idea never share one in saved progress.
export function makeSimple(D, files, pre = '') {
const ideas = {};
for (const l of fs.readFileSync(D + 'ideas.txt', 'utf8').split('\n')) {
  if (!l.trim() || l.startsWith('#')) continue;
  const [k, t, x, to] = l.split(' | ').map(s => s.trim());
  if (!x || ideas[k]) throw new Error('ideas.txt: bad or repeated line ' + l);
  ideas[k] = { k: pre + k, t: inline(t), x: inline(x), to: (to || '').replace(/\|$/, '').trim(), used: 0 };
}
const all = {};
const need = (l, h, f) => l.split(',').map(k => { k = k.trim(); if (!ideas[k]) throw new Error(`${f}: "${h}" uses an unknown idea "${k}"`); ideas[k].used++; return ideas[k]; });
for (const f of files) for (const b of fs.readFileSync(`${D}${f}.txt`, 'utf8').split(/^@@ /m).slice(1)) {
  const [id, ...rest] = b.split('\n'), o = all[id.trim()] = {};
  for (const s of rest.join('\n').split(/^## /m).slice(1)) {
    const L = s.trimEnd().split('\n'), h = L.shift().trim(), n = L.findIndex(l => l.startsWith('< '));
    if (n < 0) throw new Error(`${f}.txt: "${h}" needs a line starting "< " with the ideas it relies on`);
    o[slug(h.replace(/[~$*]/g, ''))] = { h, body: L.slice(0, n).join('\n'), needs: need(L[n].slice(2), h, f + '.txt') };
  }
}
const unused = () => Object.keys(ideas).filter(k => !ideas[k].used);
if (files.length) for (const k of unused()) console.log('ideas.txt: nothing uses', k);

const I = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7v.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
// here = "topic#section" of the page it's on, so an idea never links to the section you're reading
const panel = (s, here, base) => `<details class="ez"><summary>${I}<span>Explain it simply</span></summary><div class="ez-b">${blocks(s.body, {})}<div class="ids"><h3>Not sure about one of these?</h3>${s.needs.map(n => `<div class="id" data-k="${n.k}"><details><summary>${n.t}</summary><p>${n.x}${n.to && n.to !== here ? ` <a href="${base}${n.to.replace('#', '.html#')}">Go to the lesson<span class="vh"> on ${n.t.replace(/<[^>]+>/g, '')}</span></a>` : ''}</p></details></div>`).join('')}</div></div></details>`;

// Put a panel under every section heading of a lesson. Fails the build if one is missing or left over.
function addSimple(t) {
  const s = t.simple ? Object.fromEntries(t.simple.map(x => [x.id, { ...x, needs: need(x.needs, x.id, t.id) }])) : all[t.id] || {}, left = new Set(Object.keys(s));
  const html = t.html.replace(/<h2 id="([^"]+)">.*?<\/h2>/g, (m, id) => { if (!s[id]) throw new Error(`content/simple has no explanation for "${id}" in ${t.id}`); left.delete(id); return m + panel(s[id], `${t.id}#${id}`, ''); });
  if (left.size) throw new Error(`content/simple: ${t.id} has no section called ${[...left].join(', ')}`);
  return html;
}
const labSimple = id => { const s = all[id]?.['the-idea-behind-it']; if (!s) throw new Error('content/simple/labs.txt has nothing for ' + id); return panel(s, '', 't/'); };
return { addSimple, labSimple, unused, ideas };
}
