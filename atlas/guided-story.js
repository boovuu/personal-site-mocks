(() => {
  'use strict';

  // The chapter links remain ordinary anchors, including with JavaScript disabled.
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  const chapterLinks = [...document.querySelectorAll('.journey-nav > a')];
  const resume = document.querySelector('[data-resume-story]');
  const resumeLink = resume?.querySelector('a');
  const progressKey = 'atlas-guided-story-chapter-v1';
  let savedChapter;
  try {
    savedChapter = window.localStorage.getItem(progressKey);
  } catch {
    // Storage may be disabled; the story and its anchors still work.
  }

  function showResume() {
    if (!resumeLink) return;
    const target = chapters.slice(1).find(chapter => chapter.id === savedChapter);
    resume.hidden = !target || !!window.location.hash;
    if (target) resumeLink.href = `#${target.id}`;
  }

  function saveChapter(chapter) {
    if (!chapter || chapter === chapters[0] || chapter.id === savedChapter) return;
    try {
      window.localStorage.setItem(progressKey, chapter.id);
      savedChapter = chapter.id;
      showResume();
    } catch {
      // Never require storage to use chapter navigation.
    }
  }

  function markChapter(record = false) {
    let active = chapters[0];
    const readingLine = Math.max(144, Math.min(window.innerHeight * .35, 220));
    let atReadingLine;
    for (const chapter of chapters) {
      const bounds = chapter.getBoundingClientRect();
      if (bounds.top <= readingLine) active = chapter;
      if (bounds.top <= readingLine && bounds.bottom > readingLine) atReadingLine = chapter;
    }
    if (record === true) saveChapter(atReadingLine);
    for (const link of chapterLinks) {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  // Ignore automatic scrolling from page load, layout changes and history restoration.
  // Arm recording only for a fresh scroll gesture or an explicit chapter jump.
  let scrollIntentUntil = 0;
  function noteScrollIntent(event) {
    if (event.isTrusted) scrollIntentUntil = performance.now() + 1000;
  }
  window.addEventListener('touchmove', noteScrollIntent, { passive: true });
  window.addEventListener('wheel', noteScrollIntent, { passive: true });
  window.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key) &&
        !event.target?.closest('input, textarea, select, button, [contenteditable]')) noteScrollIntent(event);
  });
  window.addEventListener('hashchange', () => {
    const chapter = chapters.find(item => `#${item.id}` === window.location.hash);
    saveChapter(chapter);
    showResume();
  });
  showResume();
  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      markChapter(performance.now() < scrollIntentUntil);
      scheduled = false;
    });
  }, { passive: true });
  window.addEventListener('resize', markChapter);
  window.addEventListener('pageshow', markChapter);
  markChapter();

  // Keep the original file links usable even without dialog support.
  const viewer = document.querySelector('.plate-viewer');
  if (viewer?.showModal) {
    const plates = [...document.querySelectorAll('.experiment .work-plate a')];
    const controls = [...viewer.querySelectorAll('.viewer-switch button')];
    function showPlate(index) {
      const plate = plates[index];
      const image = plate.querySelector('img').cloneNode();
      image.loading = 'eager';
      const fullSize = viewer.querySelector('.viewer-art a');
      fullSize.href = plate.href;
      fullSize.replaceChildren(image);
      viewer.querySelector('#viewer-caption').textContent = plate.nextElementSibling.textContent;
      controls.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    plates.forEach((plate, i) => {
      plate.setAttribute('aria-haspopup', 'dialog');
      plate.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showPlate(i);
        viewer.showModal();
      });
      controls[i].addEventListener('click', () => showPlate(i));
    });
    viewer.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const index = event.key === 'ArrowLeft' ? 0 : 1;
      showPlate(index);
      controls[index].focus();
    });
    viewer.addEventListener('click', event => {
      if (event.target !== viewer) return;
      const bounds = viewer.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    });
  }

  const coin = document.getElementById('turn-coin');
  coin.addEventListener('click', () => {
    const bearing = coin.getAttribute('aria-pressed') !== 'true';
    coin.setAttribute('aria-pressed', String(bearing));
    coin.setAttribute('aria-label', `Turn the Reckoning Coin to the ${bearing ? 'Seed' : 'Bearing'} face`);
    document.getElementById('coin-face-label').textContent = bearing
      ? 'Bearing · the direction you choose, 022.5°'
      : 'Seed · the starting point chance gives you';
    document.getElementById('coin-face-note').textContent = bearing
      ? 'The compass points at 022.5°, north-northeast: a chosen heading.'
      : 'The five stars connect to Cassiopeia, a constellation that helps you find north.';
  });

  const periods = {
    '2023': ['The hidden table', 'We took the old table out.', 'My note from 19 July records the removal and a second worry. Bard was also describing features incorrectly.'],
    '2024': ['More questions', 'What did the answer use?', 'I compared pages that ranked with pages the answer cited. In January I turned my research notes into an article draft, then a set of questions for writers.'],
    '2025': ['The playbook', 'What should we actually measure?', 'I proposed tracking where a business shows up, how the answers describe it and who gets cited. The targets in the playbook still need testing.'],
    '2026': ['A field study', 'What did Google actually fetch?', 'The session notes describe requests from Google’s testing tools. I’d check them against the original request logs first. I left the logger running. On three later dates, requests that identified as Googlebot came back. Only the 22 November visit was verified by DNS. Indexing and AI citations would each need their own test.']
  };
  for (const button of document.querySelectorAll('[data-year]')) {
    button.addEventListener('click', () => {
      for (const peer of document.querySelectorAll('[data-year]')) peer.setAttribute('aria-pressed', String(peer === button));
      const year = button.dataset.year;
      const [label, title, body] = periods[year];
      document.getElementById('year-label').textContent = `${year} / ${label}`;
      document.getElementById('year-title').textContent = title;
      document.getElementById('year-body').textContent = body;
      const source = document.getElementById('year-source');
      source.href = year === '2026' ? 'aeo.html#field-study' : 'aeo.html#plate';
      source.querySelector('[data-year-source-label]').textContent = year === '2026' ? 'Read the field study' : 'Open the illustrated research';
    });
  }

})();

(() => {
  const intro = document.querySelector('.first-look');
  const reveal = document.querySelector('#reveal');
  const trigger = intro.querySelector('button');
  intro.hidden = false;
  reveal.hidden = true;
  trigger.addEventListener('click', () => {
    reveal.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    intro.hidden = true;
    reveal.focus({preventScroll:true});
    reveal.scrollIntoView({block:'start'});
  });

})();

(() => {
  const map=document.getElementById('two-halves');
  if(!map)return;
  const button=map.querySelector('button');
  const panel=map.querySelector('.rock-story>div');
  const stages=[
    ['apart',panel.querySelector('span').textContent,panel.querySelector('h3').textContent,panel.querySelector('p').textContent,button.textContent,map.querySelector('[role=img]').getAttribute('aria-label')],
    ['joined','One route','“We both only saw half.”','Kata was right about the windmill. Mingo was right about the bridge. Vera had it in two words. Maybe both. Now turn it over.','Turn the map over ↻','A trail winds downhill from the old windmill to the wooden bridge.'],
    ['turned','The other side','“Drugarice.”','Friends. Vera touches the two birds. Mila knows this bridge. Kata folds the map, hands it to her and says, “Then you lead.”','Start again ↺','Two birds face one another on the bridge. Between them hangs a little bell, with five stars above it.']
  ];
  let current=0;
  button.addEventListener('click',()=>{
    current=(current+1)%stages.length;
    const [stage,kicker,heading,body,action,description]=stages[current];
    map.dataset.stage=stage;
    panel.querySelector('span').textContent=kicker;
    panel.querySelector('h3').textContent=heading;
    panel.querySelector('p').textContent=body;
    map.querySelector('[role=img]').setAttribute('aria-label',description);
    button.textContent=action;
    map.querySelector('a').hidden=stage!=='turned';
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
      panel.animate([{opacity:.12},{opacity:1}],{duration:900,easing:'ease-in-out'});
    }
  });
})();
