(() => {
  'use strict';
  const stops = {
    opening: ['00', 'The Atlas'],
    wolf: ['01', 'D.I.C.E.'],
    coin: ['02', 'The coin'],
    website: ['03', 'The website'],
    answers: ['04', 'Early AEO'],
    visitor: ['05', 'Inside ABM'],
    books: ['06', 'Kata & Vera'],
    crossing: ['07', 'AI as Controller']
  };
  const storageKey = 'atlas-guided-crossing';
  // Restore the latest chapter on ordinary loads and browser Back/Forward.
  // The destination is constructed only from a known chapter ID.
  const resume = document.querySelector('[data-resume-story]');
  function restoreStoryLink() {
    if (!resume) return;
    let lastStop = null;
    try { lastStop = sessionStorage.getItem(storageKey); } catch { /* Navigation works without storage. */ }
    const continuing = Object.hasOwn(stops, lastStop) && lastStop !== 'opening';
    const [number, label] = continuing ? stops[lastStop] : stops.opening;
    resume.href = continuing ? `guided-story.html#${lastStop}` : 'guided-story.html';
    resume.querySelector('[data-resume-label]').textContent = continuing
      ? `Continue · ${number} / ${label}` : 'Read the story';
    const cover = document.querySelector('[data-cover-story]');
    if (!cover) return;
    cover.href = resume.href;
    cover.querySelector('span').textContent = continuing ? 'Read on · ' + number : 'Begin the story';
    if (continuing) cover.setAttribute('aria-label', `Read on · ${number} / ${label}`);
    else cover.removeAttribute('aria-label');
    for (const link of document.querySelectorAll('.contents a')) {
      if (link.hash === resume.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  restoreStoryLink();
  window.addEventListener('pageshow', restoreStoryLink);

  if (!document.querySelector('.journey-nav')) return;
  let requestedStop = null;
  // Preserve an explicit chapter choice even if the map is opened mid-scroll.
  window.addEventListener('wheel', () => { requestedStop = null; }, { passive: true });
  window.addEventListener('touchmove', () => { requestedStop = null; }, { passive: true });
  window.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
      const active = document.querySelector('.journey-nav a[aria-current="location"]');
      if (active?.hash === `#${requestedStop}`) requestedStop = null;
    });
  }, { passive: true });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin) return;
    if (destination.pathname === location.pathname) {
      const target = destination.hash.slice(1);
      if (Object.hasOwn(stops, target)) requestedStop = target;
      return;
    }
    const active = document.querySelector('.journey-nav a[aria-current="location"]');
    const chapter = requestedStop || active?.hash.slice(1);
    if (!Object.hasOwn(stops, chapter)) return;
    try { sessionStorage.setItem(storageKey, chapter); } catch { /* The ordinary back link remains available. */ }
  });
})();
