// Structural checks on the built site: links, anchors, data and page errors.
import fs from 'node:fs';
import path from 'node:path';
const D = 'dist'; let bad = 0; const fail = m => { bad++; console.log('FAIL', m); };
const files = [...fs.readdirSync(D).filter(f => f.endsWith('.html') && f !== '404.html'), ...fs.readdirSync(D + '/t').map(f => 't/' + f)];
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
globalThis.window = {}; new Function('window', fs.readFileSync(D + '/data/db.js', 'utf8'))(window);
const seen = new Set(); let q = 0, c = 0;
for (const t of window.DB.topics) for (const x of [...t.q, ...t.c]) { if (seen.has(x.id)) fail('duplicate id ' + x.id); seen.add(x.id); x.k ? q++ : c++; const s = JSON.stringify(x).replace(/<annotation.*?<\/annotation>/g, ''); if (/\*\*|~|\$/.test(s)) fail(`${t.id}: leftover markup in ${s.slice(0, 160)}`); }
console.log(`${files.length} pages, ${links} links, ${q} questions, ${c} cards. ${bad ? bad + ' problems' : 'All good'}`);
process.exit(bad ? 1 : 0);
