// Structural checks on the built site: links, anchors, data and page errors.
import fs from 'node:fs';
import path from 'node:path';
const D = 'dist'; let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };
const files = [...fs.readdirSync(D).filter(f => f.endsWith('.html') && f !== '404.html'), ...['t', 'maths', 'maths/t'].flatMap(d => fs.readdirSync(`${D}/${d}`).filter(f => f.endsWith('.html')).map(f => `${d}/${f}`))];
const html = Object.fromEntries(files.map(f => [f, fs.readFileSync(`${D}/${f}`, 'utf8')]));
const ids = Object.fromEntries(files.map(f => [f, new Set([...html[f].matchAll(/ id="([^"]+)"/g)].map(m => m[1]))]));
let links = 0;
for (const f of files) {
  const h = html[f];
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1].replace(/\?.*$/, ''); if (/^(https?:|data:|mailto:)/.test(u)) continue; links++;
    const [p, a] = u.split('#'), t = p ? path.posix.normalize(path.posix.join(path.posix.dirname(f), p)) : f;
    if (!fs.existsSync(`${D}/${t}`)) fail(`${f}: missing ${u}`);
    else if (a && ids[t] && !ids[t].has(a) && !(t === 'mechanisms.html')) fail(`${f}: no anchor ${u}`);
  }
  const all = [...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); const dup = all.filter((x, i) => all.indexOf(x) !== i); if (dup.length) fail(`${f}: duplicate ids ${[...new Set(dup)]}`);
  if ((h.match(/<h1/g) || []).length !== 1) fail(`${f}: needs one h1`);
  const text = h.replace(/<script[\s\S]*?<\/script>|<annotation[\s\S]*?<\/annotation>|<svg[\s\S]*?<\/svg>|<[^>]+>/g, ' ');
  const raw = text.match(/~|\*\*|\$|:::|\[\[|\]\]|undefined|NaN/); if (raw) fail(`${f}: leftover markup "${text.slice(raw.index - 30, raw.index + 30)}"`);
}
const seen = new Set(), tally = { q: 0, c: 0 };
const { default: katex } = await import('katex');
for (const file of ['/data/db.js', '/maths/data/db.js']) {
  globalThis.window = {}; new Function('window', fs.readFileSync(D + file, 'utf8'))(window);
  for (const t of window.DB.topics) for (const x of [...t.q, ...t.c]) {
    if (seen.has(x.id)) fail('duplicate id ' + x.id); seen.add(x.id); x.k ? tally.q++ : tally.c++; const s = JSON.stringify(x);
    // Maths is sent as LaTeX and drawn in the browser, so check that every piece can be drawn
    for (const m of JSON.stringify(x).matchAll(/<span class=\\"tx\\">(.*?)<\/span>/g)) try { katex.renderToString(JSON.parse(`"${m[1]}"`).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'), { throwOnError: true, strict: 'ignore' }); } catch (e) { fail(`${x.id}: ${e.message}`); }
    if (/\*\*|~|\$/.test(s.replace(/<annotation.*?<\/annotation>|<span class=\\"tx\\">.*?<\/span>/g, ''))) fail(`${t.id}: leftover markup in ${s.slice(0, 160)}`);
  }
}
// Formula tool: the structural formula must match the drawn molecule, and no two atoms may overlap
await import('../src/formulae-core.js'); const F = globalThis.FORM, no = (...a) => { bad++; console.error('Formula:', ...a); };
for (const m of F.mols) { if (F.hill(F.count(m.parts.join(''))) !== m.mf || m.grp.length !== m.g.at.length) no(m.name, 'atoms don’t match'); for (const k of ['full', 'sk']) { const p = [...m[k].P, ...m[k].H.map(h => h[1])]; p.forEach((a, i) => p.slice(0, i).forEach(b => Math.hypot(a[0] - b[0], a[1] - b[1]) < .72 && no(m.name, k, 'atoms overlap'))); } for (const o of F.mols) if (o !== m && !(o.ez && m.ez) && F.same(o.g, m.g)) no(m.name, o.name, 'are the same'); }
console.log(`${F.mols.length} molecules drawn`);
console.log(`${files.length} pages, ${links} links, ${tally.q} questions, ${tally.c} cards. ${bad ? bad + ' problems' : 'All good'}`);
process.exit(bad ? 1 : 0);
