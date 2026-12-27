// The footer remains the only writer of the site's Clarity preference.
// This optional homepage control runs after trackers.js and never configures tags.
(() => {
  const choice = document.querySelector('.hero .recording-choice');
  const box = document.querySelector('#atlas-recording-settings input[type="checkbox"]');
  if (!choice || !box || box.disabled || navigator.globalPrivacyControl ||
      (location.hash && location.hash !== '#top')) return;
  const key = 'atlas.clarity-consent.v1';
  const seen = 'atlas.recording-question.v1';
  try {
    if (localStorage.getItem(key) !== null || sessionStorage.getItem(seen)) return;
  } catch { return; }

  const hero = choice.closest('.hero');
  const question = choice.querySelector('[data-question]');
  const status = choice.querySelector('[role="status"]');
  const edit = choice.querySelector('[data-edit]');

  function dismiss() {
    choice.hidden = true;
    hero.classList.remove('with-choice');
  }
  function sync() {
    try {
      if (localStorage.getItem(key) !== null || box.disabled || navigator.globalPrivacyControl) dismiss();
    } catch { dismiss(); }
  }
  // Discard stale controls after an edit elsewhere, including a restored tab.
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) dismiss();
  });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
  box.addEventListener('change', e => { if (e.isTrusted) dismiss(); });

  for (const button of question.querySelectorAll('button[data-choice]')) {
    button.addEventListener('click', () => {
      if (box.disabled || navigator.globalPrivacyControl) return dismiss();
      box.checked = button.dataset.choice === 'granted';
      box.dispatchEvent(new Event('change', {bubbles: true}));
      question.hidden = true;
      status.textContent = box.checked ? 'You allowed session recording.' : 'Session recording is off.';
      edit.hidden = false;
      edit.focus({preventScroll: true});
    });
  }
  edit.addEventListener('click', () => {
    status.textContent = '';
    edit.hidden = true;
    question.hidden = false;
    question.querySelector('button').focus({preventScroll: true});
  });
  hero.classList.add('with-choice');
  choice.hidden = false;
  try { sessionStorage.setItem(seen, '1'); } catch { /* The footer still works. */ }
})();
