/* Find the mistake: tap the wrong line. The result is saved as qs['spot-…'], 1 if it was found first time */
(() => {
  const { $, el, plural, topic, shuffle } = App, host = $('#ex'), S = () => App.S.qs, all = EXTRA.spot;
  const home = () => {
    const ok = all.filter(s => S()[s.id] === 1).length, left = all.filter(s => S()[s.id] !== 1); host.textContent = '';
    host.append(el('div', { class: 'panel' }, el('p', {}, ok ? `You’ve found ${ok} of ${all.length} first time.` : `There are ${all.length} to try. Everything after the mistake follows on from it, so look for the first line that’s wrong.`), el('button', { class: 'btn', onclick: () => run(shuffle(left.length ? left : all)) }, ok && left.length ? 'Carry on' : ok ? 'Go through them again' : 'Start')));
    const by = {}; all.forEach(s => (by[topic(s.t).sec] ??= []).push(s)); DB.secs.filter(s => by[s.id]).forEach(s => host.append(el('section', { class: 's-' + s.id }, el('h2', { class: 'sh' }, s.long), el('ul', { class: 'rows' }, ...by[s.id].map(x => el('li', {}, el('button', { class: 'row bz-r', onclick: () => run([x, ...shuffle(left.filter(y => y !== x))]) }, el('span', { class: 'r-t' }, el('strong', {}, x.title), el('span', {}, topic(x.t).s)), el('span', {}, S()[x.id] === 1 ? 'Found' : S()[x.id] != null ? 'Try again' : ''))))))));
  };
  const run = list => {
    const s = list[0]; let miss = 0, done = false; host.textContent = ''; const fb = el('div', { 'aria-live': 'polite' }), act = el('div', { class: 'acts' }, el('button', { class: 'btn quiet', onclick: () => end(false) }, 'Show me'), el('button', { class: 'btn quiet', onclick: home }, 'Back to the list'));
    const b = s.lines.map((h, i) => el('button', { class: 'opt', onclick: () => { if (done) return; if (i === s.x) return end(true); miss++; b[i].classList.add('no'); b[i].disabled = true; fb.textContent = ''; fb.append(el('p', { class: 'fb no' }, i < s.x ? 'That line is fine.' : 'That line follows on from an earlier mistake. Look further up.')); } }, el('b', {}, String(i + 1)), el('span', { html: h })));
    const end = found => {
      if (done) return; done = true; const was = S()[s.id], v = found && !miss ? 1 : 0; if (!(was === 1)) { S()[s.id] = v; App.save(); }
      b.forEach((x, i) => { x.disabled = true; x.classList.remove('no'); if (i === s.x) x.classList.add('no'); }); fb.textContent = '';
      fb.append(el('div', { class: 'fb ' + (v ? 'ok' : found ? '' : 'no') }, el('p', { class: 'v' }, v ? 'You found it' : found ? 'Yes, that’s the one' : `The mistake is in line ${s.x + 1}`), el('p', { html: `It should say: <strong>${s.fix}</strong>` }), el('p', { html: s.why }), el('p', { class: 'ez-l' }, el('a', { href: `t/${s.t}.html` }, 'Open the lesson'))));
      const rest = list.slice(1), n = el('button', { class: 'btn', onclick: () => rest.length ? run(rest) : home() }, rest.length ? 'Next one' : 'Finish'); act.textContent = ''; act.append(n, el('button', { class: 'btn quiet', onclick: home }, 'Back to the list')); n.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest' });
    };
    host.append(el('div', { class: 'qh' }, el('span', {}, s.title), el('span', {}, topic(s.t).s)), el('p', { class: 'q', html: s.q }), el('p', { class: 'note' }, 'One line is wrong. Press it.'), el('div', { class: 'opts sp' }, ...b), act, fb); if (host.getBoundingClientRect().top < 0) host.scrollIntoView();
  };
  home();
})();
