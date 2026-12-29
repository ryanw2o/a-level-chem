(() => {
  const { $, $$ } = App, G = LabGame, f = () => {
    $$('.labs .row').forEach(a => { const id = a.dataset.id; a.querySelector('.r-d').innerHTML = App.S.read[id] || App.S.qs[id] != null ? G.starHtml(G.stars(App.S.qs[id] ?? .5)) : ''; });
    $('#rank').innerHTML = G.bar(G.xp()); const ks = Object.keys(GAME.badges); $('#bdg-n').textContent = `${ks.filter(b => G.has(b)).length} of ${ks.length} earned`; $('#bdgs').innerHTML = ks.map(b => G.badge(b)).join('');
  }; f(); addEventListener('syncchange', f);
})();
