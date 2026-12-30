/* Whole AQA past papers against the clock. The paper opens on AQA's site, or from the student's own copy, which never leaves their device. */
(() => {
  const { $, el, plural, topic, root, assets } = App, { edit, view, store, count } = App.answers, { MATHS } = App, OF = MATHS ? 'Pearson' : 'AQA', KEY = MATHS ? 'titre-paper-m' : 'titre-paper', RUN = MATHS ? 'run-m' : 'run';
  let run = null, tick, pdf = null, ans = {}; // ans: the answers to each question, kept in IndexedDB
  try { run = JSON.parse(localStorage.getItem(KEY)); } catch { /* none saved */ }
  const P = id => DB.papers.find(p => p.id === id), nm = p => `${p.y} ${p.l}`, max = p => p.max;
  if (run && !P(run.id)) run = null;
  const keep = () => { try { run ? localStorage.setItem(KEY, JSON.stringify(run)) : localStorage.removeItem(KEY); } catch { /* lasts for this page only */ } };
  const left = () => run.end ? Math.max(0, run.paused ?? run.end - Date.now()) : 0;
  const ext = (h, t, c = 'btn') => el('a', { class: c, href: h, target: '_blank', rel: 'noopener' }, t);
  // What she fills in: each long question, then the multiple choice as one number
  const rows = p => [...p.q.filter(q => !p.mc || q[0] < p.mc).map(q => ({ k: q[0], l: `Question ${q[0]}`, d: q[4], m: q[2], t: q[3], pg: q[1] })), ...(p.mc ? [{ k: 'mc', l: `Questions ${p.mc} to ${p.q.length}`, d: 'Multiple choice', m: p.q.length - p.mc + 1, t: [], pg: p.q[p.mc - 1][1] }] : [])];

  // The list of papers
  App.pastPapers = () => {
    const best = {}; App.S.tests.filter(t => (t.u === 'm') === MATHS).forEach(t => { best[t.t] = Math.max(best[t.t] || 0, Math.round(t.s / t.n * 100)); });
    const ys = [...new Set(DB.papers.map(p => p.y))];
    return el('section', { id: 'past' }, el('h2', {}, 'Real past papers'), el('p', {}, `Sit a whole ${OF} paper against the clock, then mark it with ${OF}’s mark scheme.`),
      run ? el('div', { class: 'panel' }, el('p', {}, el('strong', {}, `You’re in the middle of ${nm(P(run.id))}.`)), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: resume }, 'Carry on'), el('button', { class: 'btn quiet', onclick: () => { run = null; keep(); store.del(RUN); App.home(); } }, 'Delete it'))) : null,
      el('ul', { class: 'papers' }, ...ys.map(y => el('li', {}, el('div', {}, el('strong', {}, DB.papers.find(p => p.y === y).name)), el('div', { class: 'bs' }, ...DB.papers.filter(p => p.y === y).map(p => el('button', { class: 'btn quiet', 'aria-label': nm(p), onclick: () => intro(p) }, p.l, best[nm(p)] != null ? el('small', {}, ` best ${best[nm(p)]}%`) : null)))))));
  };

  const clean = () => { clearInterval(tick); pdf?.destroy(); pdf = null; const h = $('#pr'); h.textContent = ''; scrollTo({ top: 0 }); return h; };
  async function intro(p) {
    const old = await store.get('done-' + p.id), h = clean(), len = el('select', { id: 'pt' }, el('option', { value: p.mins }, p.mins === 60 ? '1 hour, half of the 2 hours for Paper 3' : '2 hours, as in the exam'), el('option', { value: p.mins * 1.25 }, `${p.mins === 60 ? '1 hour 15 minutes' : '2 hours 30 minutes'} (25% extra time)`), el('option', { value: 0 }, 'No time limit'));
    h.append(el('div', { class: 'panel' }, el('h2', {}, `${nm(p)}, ${p.name}`), el('ul', {}, el('li', {}, `${max(p)} marks. You need a calculator${MATHS ? ', a ruler and the formula booklet' : ', a ruler and a Periodic Table'}.`), el('li', {}, 'Write your answers on paper, or on a printed copy. You can also type, draw or photograph them on this site if you like.'), el('li', {}, 'You mark it yourself at the end.')),
      el('p', {}, ext(p.qp, `Open the paper on ${OF}’s site`, ''), '. Print it or have it ready before you start.'), el('label', { class: 'fl', for: 'pt' }, 'Time'), len,
      el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: () => { run = { id: p.id, end: +len.value ? Date.now() + len.value * 6e4 : 0, m: {} }; ans = {}; store.set(RUN, ans); keep(); sit(); } }, 'Start the clock'), old && el('button', { class: 'btn quiet', onclick: () => review(p, old) }, 'See my last answers'), el('button', { class: 'btn quiet', onclick: () => App.home() }, 'Back'))));
  }
  const resume = async () => { ans = await store.get(RUN) || {}; run.done ? mark() : sit(); };
  let sv; const saveAns = () => { clearTimeout(sv); sv = setTimeout(() => run && store.set(RUN, ans), 400); };
  addEventListener('pagehide', () => { if (run && sv) store.set(RUN, ans); });
  const mine = (r, a) => r.k === 'mc' ? (Object.keys(a.mc || {}).length ? el('p', { class: 'mine' }, Object.entries(a.mc).map(([n, x]) => `${n} ${x}`).join(', ')) : null) : count(a[r.k]) ? view(a[r.k]) : null;

  // During the paper
  function sit() {
    const h = clean(), p = P(run.id), c = el('span', { class: 'clock', role: 'timer' }), stop = el('button', { class: 'btn quiet', onclick: () => { if (run.paused != null) { run.end = Date.now() + run.paused; delete run.paused; } else run.paused = left(); keep(); show(); } });
    const view = el('div', { class: 'pdf', hidden: true }), msg = el('p', { class: 'note', role: 'status' });
    const file = el('input', { type: 'file', accept: 'application/pdf', class: 'vh', id: 'pf', onchange: () => { if (file.files[0]) open(file.files[0], view, msg); } });
    const show = () => { if (!run) return; const s = Math.round(left() / 1000); c.textContent = !run.end ? 'No time limit' : `${s / 3600 | 0}:${String((s / 60 | 0) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')} left`; c.classList.toggle('low', !!run.end && s < 300); stop.hidden = !run.end; stop.textContent = run.paused != null ? 'Resume' : 'Pause'; if (run.end && s <= 0) finish(true); };
    h.append(el('div', { class: 'pp-bar' }, el('strong', {}, nm(p)), c, el('span', { class: 'bs' }, stop, el('button', { class: 'btn', onclick: () => finish(false) }, 'Finish'))),
      el('div', { class: 'acts' }, ext(p.qp, `Open the paper on ${OF}’s site`), el('label', { class: 'btn quiet', for: 'pf' }, 'Show my downloaded copy here'), file), el('p', { class: 'note' }, `If you save ${OF}’s PDF to your device, you can open it here under the clock. It stays on your device. The clock keeps going if you switch tabs or close this page.`), msg, view,
      el('h2', {}, 'Your answers'), el('p', { class: 'note' }, 'Optional. Give each part of a question the kind of answer it needs, or leave this empty and write everything on paper. Answers stay on this device.'), ...rows(p).map(r => box(r, p)));
    show(); if (run) tick = setInterval(show, 1000);
  }
  function box(r, p) {
    const n = el('span', { class: 'note' }), tell = () => { const c = r.k === 'mc' ? Object.keys(ans.mc || {}).length : count(ans[r.k]); n.textContent = c ? ` ${plural(c, 'answer')}` : ''; }, save = () => { tell(); saveAns(); }; tell();
    const d = el('details', { class: 'pp-a', ontoggle: () => { if (!d.open || d.on) return; d.on = 1; // built when first opened
      if (r.k !== 'mc') return d.append(edit(ans[r.k] ||= [], r.k, save));
      const a = ans.mc ||= {}; d.append(el('div', { class: 'mcs' }, ...p.q.slice(p.mc - 1).map(([q]) => { const bs = [...'ABCD'].map(x => el('button', { 'aria-label': `Question ${q}, ${x}`, onclick: () => { if (a[q] === x) delete a[q]; else a[q] = x; lit(); save(); } }, x)), lit = () => bs.forEach(b => b.setAttribute('aria-pressed', b.textContent === a[q])); lit(); return el('div', {}, el('span', {}, q), ...bs); }))); } },
      el('summary', {}, `${r.l}, ${plural(r.m, 'mark')}`, n)); return d;
  }
  const finish = up => { run.done = up ? 2 : 1; keep(); mark(); };

  // Draws the student's own PDF one page at a time as it scrolls into view. Phones can't show PDFs inside a page without this.
  async function open(f, view, msg) {
    msg.textContent = 'Opening…';
    try {
      const lib = await import(new URL(assets + 'assets/pdf.min.mjs', location.href)); lib.GlobalWorkerOptions.workerSrc = new URL(assets + 'assets/pdf.worker.min.mjs', location.href).href;
      const d = await lib.getDocument({ data: await f.arrayBuffer() }).promise; pdf?.destroy(); pdf = d;
      view.textContent = ''; view.hidden = false; msg.textContent = `${f.name}, ${plural(d.numPages, 'page')}.`;
      const first = (await d.getPage(1)).getViewport({ scale: 1 });
      const seen = new IntersectionObserver(es => es.forEach(async e => {
        const box = e.target; if (!e.isIntersecting) { box.textContent = ''; box.on = 0; return; } if (box.on) return; box.on = 1; // pages out of view are cleared to save memory
        const pg = await d.getPage(+box.dataset.n), v0 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: box.clientWidth / v0.width * Math.min(devicePixelRatio || 1, 2.5) }), cv = el('canvas', { width: Math.round(v.width), height: Math.round(v.height), role: 'img', 'aria-label': `Page ${box.dataset.n}` });
        box.style.aspectRatio = `${v0.width}/${v0.height}`; await pg.render({ canvasContext: cv.getContext('2d'), viewport: v }).promise; if (box.on) { box.textContent = ''; box.append(cv); }
      }), { root: view, rootMargin: '600px' });
      for (let n = 1; n <= d.numPages; n++) { const b = el('div', { class: 'pdf-p', 'data-n': n, style: `aspect-ratio:${first.width}/${first.height}` }); view.append(b); seen.observe(b); }
    } catch { msg.textContent = 'That file didn’t open. Check that it’s the PDF you saved from ' + OF + '.'; }
  }

  // The mark sheet
  function mark() {
    const h = clean(), p = P(run.id), rs = rows(p), out = el('p', { class: 'score', role: 'status' }), save = el('button', { class: 'btn', onclick: () => done() }, 'Save my score');
    const sum = () => rs.reduce((s, r) => s + (+run.m[r.k] || 0), 0), full = () => rs.every(r => run.m[r.k] != null && run.m[r.k] !== '');
    const re = () => { out.textContent = `${sum()} / ${max(p)}`; save.disabled = !full(); };
    h.append(el('h2', {}, `Mark ${nm(p)}`), run.done === 2 ? el('p', {}, el('strong', {}, 'Time’s up.')) : null, el('p', {}, 'Open the mark scheme and give yourself marks for each question. Be as strict as an examiner would be.'), el('div', { class: 'acts' }, ext(p.ms, `Open ${OF}’s mark scheme`), ext(p.qp, 'Open the paper', 'btn quiet')),
      el('div', { class: 'pp-m' }, ...rs.map(r => { const i = el('input', { type: 'number', min: 0, max: r.m, step: 1, inputmode: 'numeric', id: 'm' + r.k, oninput: () => { const v = i.value === '' ? '' : Math.max(0, Math.min(r.m, Math.floor(+i.value) || 0)); if (v !== '' && String(v) !== i.value) i.value = v; run.m[r.k] = v; keep(); re(); } }); i.value = run.m[r.k] ?? ''; return el('div', {}, el('label', { for: 'm' + r.k }, el('strong', {}, r.l), el('span', { html: r.d })), el('span', { class: 'of' }, i, ` / ${r.m}`), mine(r, ans)); })),
      out, el('div', { class: 'acts' }, save, run.done === 1 && (!run.end || left() > 0) ? el('button', { class: 'btn quiet', onclick: () => { delete run.done; keep(); sit(); } }, 'Back to the paper') : null, el('button', { class: 'btn quiet', onclick: () => App.home() }, 'Mark it later')));
    re();
    const done = () => {
      const S = App.S, by = {}, s = sum();
      rs.forEach(r => { if (r.k === 'mc') return; S.qs[`pp-${p.id}-${r.k}`] = run.m[r.k] / r.m; r.t.slice(0, 1).forEach(t => { const b = by[t] ??= [0, 0]; b[0] += +run.m[r.k]; b[1] += r.m; }); });
      S.tests.unshift({ d: Date.now(), t: nm(p), s, n: max(p), ...(MATHS && { u: 'm' }) }); S.tests.length = Math.min(S.tests.length, 120); store.set('done-' + p.id, { d: Date.now(), m: run.m, s, a: ans }); store.del(RUN); clearTimeout(sv); sv = 0; run = null; keep(); App.save();
      const h = clean(), weak = Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
      h.append(el('div', { class: 'panel' }, el('h2', {}, nm(p)), el('p', { class: 'score' }, `${s} / ${max(p)}`), el('p', {}, `That’s ${Math.round(s / max(p) * 100)}%. Your score is saved.`), el('div', { class: 'acts' }, el('button', { class: 'btn', onclick: () => App.home() }, 'Back to tests'))),
        el('h2', {}, 'By topic, weakest first'), el('p', { class: 'note' }, `Each question is counted under its main topic.${p.mc ? ' Multiple choice isn’t included.' : ''}`), el('div', { class: 'tw' }, el('table', {}, el('tbody', {}, ...weak.map(([t, [g, n]]) => el('tr', {}, el('th', { scope: 'row' }, el('a', { href: `t/${t}.html` }, topic(t).t)), el('td', { class: 'nw' }, `${g} / ${n}`), el('td', {}, g < n ? el('a', { href: `t/${t}.html#simple` }, 'Explain it simply') : '')))))));
    };
  }
  function review(p, o) {
    const h = clean(); h.append(el('h2', {}, `Your answers to ${nm(p)}`), el('p', {}, `${new Date(o.d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}: ${o.s} / ${max(p)}`), el('div', { class: 'acts' }, ext(p.ms, `Open ${OF}’s mark scheme`), ext(p.qp, 'Open the paper', 'btn quiet'), el('button', { class: 'btn quiet', onclick: () => intro(p) }, 'Back')),
      el('div', { class: 'pp-m' }, ...rows(p).map(r => el('div', {}, el('span', {}, el('strong', {}, r.l), ' ', el('span', { html: r.d })), el('span', { class: 'of' }, `${o.m[r.k]} / ${r.m}`), mine(r, o.a)))));
  }
})();
