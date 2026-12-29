(() => {
  const map = document.querySelector('.atlas');
  const places = map.querySelector('.places');
  const details = document.querySelector('details');
  const choose = name => {
    if (!Array.from(places.children).some(b => b.dataset.place === name)) return;
    map.dataset.place = name;
    for (const button of places.children) button.setAttribute('aria-pressed', String(button.dataset.place === name));
    for (const account of map.querySelectorAll('[data-doc]')) account.hidden = account.dataset.doc !== name;
    for (const pin of map.querySelectorAll('[data-pin]')) pin.classList.toggle('current', pin.dataset.pin === name);
  };
  map.addEventListener('click', event => {
    const el = event.target.closest('button[data-place], [data-pin]');
    if (el) choose(el.dataset.place || el.dataset.pin);
  });
  choose('vranjak');
  places.hidden = false;

  // Keep the same passage and map selection when following the translation link in this tab.
  const key = 'slava-translation';
  const blocks = [...document.querySelectorAll('article > *, .atlas > *')];
  document.querySelector('.languages a:not([aria-current])').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const y = document.querySelector('header').offsetHeight;
    const index = scrollY < 25 ? -1 : blocks.reduce((last, el, n) => el.getBoundingClientRect().top < y + 12 ? n : last, -1);
    const top = index < 0 ? 0 : blocks[index].getBoundingClientRect().top;
    try {
      sessionStorage.setItem(key, JSON.stringify({path:event.currentTarget.pathname, time:Date.now(), place:map.dataset.place, open:details.open, index, top}));
    } catch {}
  });
  let pos;
  try {
    pos = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
  } catch {}
  if (!pos || pos.path !== location.pathname || Date.now() - pos.time > 30000) return;
  choose(pos.place);
  details.open = pos.open;
  if (blocks[pos.index]) {
    const restore = () => scrollBy(0, blocks[pos.index].getBoundingClientRect().top - pos.top);
    restore();
    const previous = scrollY;
    document.fonts.ready.then(() => { if (Math.abs(scrollY - previous) < 35) restore(); });
  }
})();
