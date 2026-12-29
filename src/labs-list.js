(() => { const f = () => App.$$('.labs .row').forEach(a => { a.querySelector('.r-d').textContent = App.S.read[a.dataset.id] ? 'Done' : ''; }); f(); addEventListener('syncchange', f); })();
