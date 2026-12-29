(() => {
  const { $, el, topic } = App, host = $('#mech');
  document.body.append(el('script', { src: 'data/mech.js', onload: init }));
  function init() {
    const ctl = el('ul', { class: 'mlist' }), st = el('div', { class: 'stage' }); host.append(el('div', { class: 'tool' }, el('nav', { 'aria-label': 'Mechanisms' }, ctl), st));
    let cur, step; const btn = {}; let g = '';
    MECH.forEach(m => { const h = m.type; if (h !== g) { ctl.append(el('li', { class: 'g' }, h)); g = h; } btn[m.id] = el('button', { onclick: () => pick(m.id, true) }, m.t); ctl.append(el('li', {}, btn[m.id])); });
    const pick = (id, scroll) => { cur = MECH.find(m => m.id === id) || MECH[0]; step = 0; for (const k in btn) btn[k].setAttribute('aria-pressed', String(k === cur.id)); history.replaceState(null, '', '#' + cur.id); draw(); if (scroll && innerWidth < 860) st.scrollIntoView({ block: 'start' }); };
    const draw = () => {
      st.textContent = ''; const n = cur.steps.length;
      st.append(el('h2', { style: 'margin-top:0' }, cur.t), el('p', { class: 'read', html: cur.eq }), el('p', { html: `<strong>Mechanism:</strong> ${cur.type}<br><strong>Conditions:</strong> ${cur.cond}` }), cur.pre ? el('p', { html: '<strong>Making the electrophile:</strong> ' + cur.pre }) : null);
      if (!step) st.append(el('p', {}, 'Draw the first step on paper. Include dipoles, lone pairs and curly arrows, then check it here.'));
      else { const s = cur.steps[step - 1]; st.append(el('div', { html: s.svg }), el('p', { class: 'read', 'aria-live': 'polite', html: `<strong>Step ${step} of ${n}.</strong> ${s.cap}` })); }
      st.append(el('div', { class: 'acts' }, el('button', { class: 'btn quiet', disabled: !step, onclick: () => { step--; draw(); } }, 'Back'), step < n ? el('button', { class: 'btn', onclick: () => { step++; draw(); $('.acts .btn:last-child', st).focus({ preventScroll: true }); } }, step ? 'Show next step' : 'Show first step') : el('button', { class: 'btn', onclick: () => { step = 0; draw(); } }, 'Start again')), el('p', { class: 'note', style: 'margin:1rem 0 0' }, 'Lesson: ', el('a', { href: `t/${cur.topic}.html#m-${cur.id}` }, topic(cur.topic).t)));
    };
    pick(location.hash.slice(1)); addEventListener('hashchange', () => pick(location.hash.slice(1)));
  }
})();
