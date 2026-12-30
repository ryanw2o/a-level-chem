/* The offline page: says whether the site has been saved, and offers to install it where the browser allows that */
(() => {
  const { $, el } = App, host = $('#off'); let ask = window.installAsk;
  const draw = async () => {
    const app = matchMedia('(display-mode:standalone)').matches || navigator.standalone, sw = 'serviceWorker' in navigator && await navigator.serviceWorker.getRegistration().catch(() => null); host.textContent = '';
    const t = !('serviceWorker' in navigator) ? ['This browser can’t save the site', 'You can still use it online. Private windows often don’t allow saving.'] : sw?.active ? ['Saved on this device', 'You can use it without the internet now. New versions are saved automatically when you’re online.'] : ['Saving to this device…', 'Keep this page open for a minute. It’s about 3 MB.'];
    host.append(el('h2', {}, t[0]), el('p', { role: 'status' }, t[1])); if (app) host.append(el('p', {}, 'You’re using it from your home screen.')); else if (ask) host.append(el('button', { class: 'btn', onclick: async () => { ask.prompt(); await ask.userChoice; ask = window.installAsk = null; draw(); } }, 'Put it on my home screen'));
  };
  draw(); addEventListener('installask', () => { ask = window.installAsk; draw(); }); navigator.serviceWorker?.ready.then(draw);
})();
