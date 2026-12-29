/* A shelf of reagents, one test tube, a water bath and a sink. Used by labs 4, 6 and 11. */
(() => {
  const el = App.el;
  const COL = { clear: '#e3edf1', white: '#fbfbf6', cream: '#f3e7bd', yellow: '#f0d75a', brown: '#8c5a2e', orange: '#ee8a2f', green: '#2f7d4f', dkgreen: '#4c8a5c', blue: '#5aaee6', ltblue: '#8fc8ea', deep: '#1f3fa8', teal: '#58b3a6', red: '#b5452c', silver: '#c9cfd3', brorange: '#e79a3c' }, c = k => COL[k] || k;
  // a test tube standing at (0, 0)
  const tube = s => `${s.liq ? `<path d="M-19-92h38v72a19 18 0 0 1-38 0z" fill="${c(s.liq)}"/>` : ''}${s.layer ? `<rect x="-19" y="-92" width="38" height="18" fill="${c(s.layer)}"/>` : ''}${s.mirror ? '<path d="M-19-90V-20a19 18 0 0 0 38 0V-90h-6V-22a13 12 0 0 1-26 0V-90z" fill="#aab2b7"/><path d="M-15-84V-30" stroke="#fff" stroke-width="3" opacity=".7"/>' : ''}${s.ppt ? `<path d="M-19 ${s.few ? -22 : -42}q10-7 19 0t19 0V-20a19 18 0 0 1-38 0z" fill="${c(s.ppt)}" stroke="#7d8b93" stroke-width=".6"/>` : ''}${s.fizz ? [[-10, -30], [3, -45], [10, -25], [-6, -62], [8, -74], [-1, -86]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${2 + i % 3}" class="bb"/>`).join('') : ''}<path d="M-23-120h46M-19-120v100a19 18 0 0 0 38 0v-100" class="gs"/>`;
  const select = (label, opts) => { const s = el('select', { 'aria-label': label }, el('option', { value: '' }, 'Choose…'), ...opts.map(([v, t]) => el('option', { value: v }, t))); const w = el('label', { class: 'lb-r' }, el('span', {}, label), s); w.sel = s; return w; };

  /* A bench with bottles on a shelf, one tube, a hot water bath and a sink.
     samples: [[id, label, colour]]. reagents: [[id, label, bottle colour, name]]. act(reagent, state) returns the next state with .say */
  const shelf = (L, { samples, reagents, papers = [], start, act, bath = true, intro, H = 350 }) => {
    const { A } = L, B = L.bench(H, 'Bench with reagent bottles, a test tube' + (bath ? ', a hot water bath' : '') + ' and a sink'), log = L.table(['Test', 'What you saw']); let st = {}, cur = null, done = [];
    const per = 5, rows = Math.ceil((reagents.length + papers.length) / per), ty = 55 + rows * 66 + 130; const all = [...reagents, ...papers.map(p => [...p, 1])];
    B.bg(Array.from({ length: rows }, (_, r) => `<path d="M8 ${54 + r * 66}H352" class="bt"/>`).join('') + A.table(ty + 4) + (bath ? `<g transform="translate(296 ${ty + 2})">${A.bath('hot water', 84)}</g>` : '') + `<g transform="translate(52 ${ty + 2})"><path d="M-36-34h72v26q0 8-8 8h-56q-8 0-8-8z" class="pn2"/><path d="M-30-30h60v18q0 7-7 7h-46q-7 0-7-7z" class="mt2" opacity=".5"/>${A.T(0, -40, 'sink', 'sm')}</g>`);
    all.forEach(([id, lab, col, name, paper], i) => { const x = 40 + i % per * 70, y = 52 + (i / per | 0) * 66; B.put('r-' + id, x, y, paper ? `<g transform="translate(0 0)">${A.paper(col, lab)}</g>` : A.bottle(lab, c(col)), name); });
    samples.forEach(([id, lab, col], i) => B.put('s-' + id, samples.length > 1 ? 180 + (i - (samples.length - 1) / 2) * Math.min(48, 340 / samples.length) : 110, samples.length > 1 ? ty + 74 : ty + 2, A.bottle(lab, c(col), 'var(--acc)'), 'bottle ' + lab));
    const tx = 180, put = () => { B.put('tube', tx, ty, tube(st), 'test tube', { tip: [0, -60] }); }; put(); B.zone('tube', tx - 40, ty - 134, 80, 136, 'test tube', [tx, ty]); if (bath) B.zone('bath', 252, ty - 100, 90, 102, 'hot water bath', [296, ty - 8]); B.zone('sink', 12, ty - 52, 82, 54, 'sink', [52, ty]);
    const name = Object.fromEntries(all.map(r => [r[0], r[3]])), lab = Object.fromEntries(samples.map(s => [s[0], s[1]]));
    const fresh = id => { cur = id; st = { ...start(id), say: '' }; done = []; };
    const note = (what, r) => { st = r; done.push(what); B.html('tube', tube(st)); B.msg(st.say); if (!st.skip) log.add(`<strong>${lab[cur]}</strong>: ${done.join(', then ')}`, st.say); st.skip = false; };
    B.task(intro); if (samples.length === 1) { fresh(samples[0][0]); put(); }
    B.on((i, z) => {
      if (z === 'sink') { if (i !== 'tube') return 'Only empty the test tube down the sink. Put the bottles back on the shelf.'; fresh(samples.length > 1 ? null : cur); if (samples.length > 1) st = {}; setTimeout(() => { put(); B.msg(samples.length > 1 ? 'Clean tube. Pour in a sample.' : 'You rinse the tube and take a fresh sample.'); }); return 'more'; }
      if (i[0] === 's' && z === 'tube') { fresh(i.slice(2)); setTimeout(async () => { await B.move(i, tx - 22, ty - 118, 60, 1); await B.pour(i, tx - 22, ty - 118, 60, null, true, 300); B.html('tube', tube(st)); B.msg(`A fresh sample of ${lab[cur]} is in the tube.`); }); return 'more'; }
      if (i[0] === 'r' && z === 'tube') { const id = i.slice(2); if (!cur) return 'The tube is empty. Pour in a sample first.'; setTimeout(async () => { const p = papers.find(q => q[0] === id); await B.move(i, tx - (p ? 0 : 20), ty - (p ? 116 : 122), p ? 0 : 70, 1); await B.pour(i, tx - (p ? 0 : 20), ty - (p ? 116 : 122), p ? 0 : 70, null, true, p ? 700 : 350); note(L.ch(name[id]), act(id, st, cur)); if (p && st.paper) { const it = B.items[i]; it.g.innerHTML = A.paper(st.paper, p[1]); B.hit(i); setTimeout(() => B.items[i] && B.html(i, A.paper(p[2], p[1])), 2200); } }); return 'more'; }
      if (i === 'tube' && z === 'bath') { if (!cur) return 'The tube is empty.'; B.front('tube'); setTimeout(async () => { await B.wait(900); note('warm', act('warm', st, cur)); await B.move('tube', tx, ty); B.set('tube', tx, ty); }); return 'more'; }
      if (i === 'tube') return 'more'; return 'Pour it into the test tube.';
    }); return { B, now: () => cur };
  };
  // label the bottles from menus. ids in shelf order
  const label = (L, S, what, ids, names, opts, badge, after) => { const ss = ids.map((_, i) => select(`${what} ${names[i]}`, opts)); L.row(...ss); const m = L.note(); let n = 0; LAB.sel = () => ids.forEach((k, i) => ss[i].sel.value = k); return L.gate('Check my labels', () => { if (ss.some(s => !s.sel.value)) return 'Label them all first.'; n++; const bad = ids.map((k, i) => ss[i].sel.value === k ? '' : names[i]).filter(Boolean); if (bad.length) return `${ids.length - bad.length} of ${ids.length} are right. Test ${bad.length > 1 ? 'these' : 'this one'} again: ${bad.join(', ')}.`; ss.forEach(s => s.sel.disabled = true); S.B.end(); m(after); if (n === 1) { L.g.bonus('Solved', 400); L.g.award(badge); } return true; }, m); };
  Object.assign(LAB, { shelf, label, select });
})();
