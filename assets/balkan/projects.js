(() => {
  const section = document.getElementById('projects');
  const switcher = section.querySelector('.languages');
  const story = section.querySelector('#history');
  const english = story.getAttribute('href');
  function update() {
    const sr = location.hash === '#projekti';
    section.lang = sr ? 'sr-Latn' : 'en';
    switcher.setAttribute('aria-label', sr ? 'Jezik' : 'Language');
    for (const item of section.querySelectorAll('span[lang]')) item.hidden = item.lang !== section.lang;
    for (const option of switcher.querySelectorAll('button')) option.setAttribute('aria-pressed', String(option.lang === section.lang));
    story.setAttribute('href', sr ? story.dataset.sr : english);
  }
  for (const option of switcher.querySelectorAll('button')) {
    option.addEventListener('click', () => {
      history.replaceState(history.state, '', option.dataset.language === 'sr' ? '#projekti' : '#projects');
      update();
    });
  }
  window.addEventListener('hashchange', update);
  update();
  switcher.hidden = false;
})();
