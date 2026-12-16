(() => {
  const byId = new Map(atlasIdeas.map(idea => [idea.id, idea]));
  const hero = document.querySelector('.hero');
  const browse = document.querySelector('#browse');
  const reader = document.querySelector('#reader');
  const search = document.querySelector('#idea-search');
  const subject = document.querySelector('#subject');
  const results = document.querySelector('#results');
  const count = document.querySelector('#result-count');
  const map = createTerritoryMap(atlasIdeas, atlasTerritories);
  let readerMap = '';
  let lastDirectory = '#index';

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function link(label, url, className) {
    const anchor = element('a', label, className);
    anchor.href = url;
    return anchor;
  }

  function normalized(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.]/g, '');
  }

  // Island labels and plate captions often name the subject that the title leaves open.
  const searchIndex = new Map(atlasIdeas.map(idea => {
    const text = [idea.title, idea.mapLabel, idea.summary, idea.detail, idea.kind, atlasSubjects[idea.subject]];
    for (const [title, passage, media] of [...(idea.sections || []), ...(idea.testNotes || [])]) {
      text.push(title, passage, media?.caption, media?.alt);
    }
    for (const study of idea.studies || []) text.push(study.title, study.body, study.source);
    if (idea.id === 'dice-wolf') text.push(document.querySelector('#wolf-pair').content.textContent);
    return [idea.id, normalized(text.join(' '))];
  }));

  function showResults() {
    const query = normalized(search.value.trim());
    const matches = atlasIdeas.filter(idea =>
      (!subject.value || subject.value === idea.subject) && searchIndex.get(idea.id).includes(query)
    );
    results.replaceChildren();
    count.textContent = matches.length ? matches.length + (matches.length === 1 ? ' idea' : ' ideas') : 'No ideas match this search. Try another word or topic, or show all ideas.';
    if (!matches.length) {
      const clear = element('button', 'Show all ideas');
      clear.id = 'clear-search';
      clear.addEventListener('click', () => {
        search.value = subject.value = '';
        filterChanged();
        search.focus();
      });
      results.append(clear);
      return;
    }
    for (const [id, title] of Object.entries(atlasSubjects)) {
      const group = matches.filter(idea => idea.subject === id);
      if (!group.length) continue;
      const section = element('section', '', 'result-section');
      section.append(element('h3', title));
      for (const idea of group) {
        const anchor = link('', '#idea/' + idea.id, 'idea-row');
        const arrow = element('span', '→', 'arrow');
        arrow.setAttribute('aria-hidden', 'true');
        anchor.append(element('span', idea.title, 'question'), arrow);
        section.append(anchor);
      }
      results.append(section);
    }
  }

  function filterChanged() {
    const params = new URLSearchParams();
    if (search.value.trim()) params.set('q', search.value.trim());
    if (subject.value) params.set('subject', subject.value);
    lastDirectory = '#index' + (params.size ? '?' + params : '');
    history.replaceState(history.state, '', lastDirectory);
    showResults();
  }

  function sourceList(idea) {
    const part = element('section');
    part.append(element('h2', 'The work behind this idea'));
    const list = element('ul');
    for (const [label, url] of idea.sources) {
      const item = element('li');
      if (url) item.append(link(label, url, 'source'));
      else item.append(element('span', label), element('small', 'Private archive', 'access-note'));
      list.append(item);
    }
    part.append(list);
    return part;
  }

  function relatedList(idea) {
    const part = element('section');
    part.append(element('h2', 'Follow a connected idea'));
    const list = element('ul');
    for (const [id, why] of idea.related) {
      const item = element('li');
      const nextMap = readerMap && map.membership.get(id);
      const anchor = link('', '#idea/' + id + (nextMap ? '?map=' + nextMap : ''), 'suggestion');
      anchor.append(element('strong', byId.get(id).title), element('span', why));
      item.append(anchor);
      list.append(item);
    }
    part.append(list);
    return part;
  }

  function storyArt() {
    const gallery = element('div', '', 'story-art');
    for (const [filename, caption, alt] of [
      ['kata-bird.jpg', 'Kata i ptica na jednoj nozi · The meeting', 'An illustration from Kata’s encounter with the bird'],
      ['vera-garden.jpg', 'Žirafa i tajna bašta · The seed', 'The seed scene from Vera’s garden story']
    ]) {
      const figure = element('figure');
      const image = element('img');
      image.src = filename;
      image.alt = alt;
      const anchor = link('', filename);
      anchor.append(image);
      figure.append(anchor, element('figcaption', caption));
      gallery.append(figure);
    }
    return gallery;
  }

  function readingPassage([title, passage, illustration]) {
    const section = element('section', '', 'reading-passage');
    section.append(element('h2', title), element('p', passage, 'body-copy'));
    if (illustration) {
      const figure = element('figure', '', 'archive-plate');
      const picture = element('img');
      picture.src = illustration.src;
      picture.alt = illustration.alt;
      const caption = element('figcaption');
      if (illustration.href) caption.append(link(illustration.caption + ' →', illustration.href, 'source'));
      else caption.textContent = illustration.caption;
      figure.append(picture, caption);
      section.append(figure);
    }
    return section;
  }

  function shiftReply({question, yes, no}) {
    const excerpt = element('figure', '', 'shift-reply');
    const answer = element('button', 'Yes');
    answer.type = 'button';
    const result = element('figcaption', yes);
    result.setAttribute('role', 'status');
    answer.addEventListener('click', () => {
      const accepted = answer.textContent === 'Yes';
      answer.textContent = accepted ? 'No' : 'Yes';
      result.textContent = accepted ? no : yes;
    });
    excerpt.append(question, ' ', answer, result);
    return excerpt;
  }

  let offerSupport;
  function loadOfferSupport() {
    if (!offerSupport) offerSupport = (async () => {
      try {
        if (!('popover' in HTMLElement.prototype)) await import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js');
        if (!('commandForElement' in HTMLButtonElement.prototype)) await import('https://esm.run/invokers-polyfill');
        return true;
      } catch { return false; }
    })();
    return offerSupport;
  }

  // The same sample belongs on all three landing pages and on Northline’s return visit.
  function abmJobRecord() {
    const record = element('section', '', 'abm-resource abm-job');
    const fields = element('dl', '', 'abm-observations');
    for (const [label, value] of [
      ['Job 407', 'Mill Lane offices · Service the rooftop unit'],
      ['Original booking', 'Monday, 2 pm'],
      ['Access note', 'The caretaker has the roof key and leaves at noon.'],
      ['Revised booking', 'Monday, 10 am · Meet the caretaker at reception.']
    ]) fields.append(element('dt', label), element('dd', value));
    record.append(element('p', 'Northline Maintenance · Sample job sheet', 'reader-kind'),
      element('h3', 'Before the van leaves'), fields);
    return record;
  }

  function abmExample(entry, withOffer) {
    const example = abmEntries[entry];
    const section = element('section', '', 'abm-example');
    section.append(element('p', 'Northline Maintenance · Fictional account', 'reader-kind'),
      element('h2', withOffer ? 'What would you offer?' : 'What can we tell from this visit?'));
    const choices = element('nav', '', 'abm-choices');
    choices.setAttribute('aria-label', 'Compare landing pages');
    for (const [key, value] of Object.entries(abmEntries)) {
      const a = link(value.label, '#idea/' + (withOffer ? 'abm-offer' : 'abm-match') + '?map=abm&entry=' + key);
      if (entry === key) a.setAttribute('aria-current', 'true');
      choices.append(a);
    }
    const facts = element('dl', '', 'abm-observations');
    for (const [label, value] of [
      ['Landing page', example.page],
      ['What happened', example.visit],
      ['Company match', 'A work email supplied earlier links this browser to the company.'],
      ['My guess', example.inference],
      ['What I’d offer', example.offer]
    ]) facts.append(element('dt', label), element('dd', value));
    section.append(choices, facts);
    if (withOffer) section.append(abmOffer({...example, cta:entry === 'pain' ? 'Open the worksheet →' : 'Open the checklist →'}, 'abm-content-offer'));
    return section;
  }

  function abmOffer(example, id, callbacks = {}) {
    const section = element('div', '', 'abm-offer-widget');
    const trigger = element('button', example.triggerLabel || 'Preview the offer', 'route-next');
    trigger.type = 'button';
    trigger.disabled = true;
    trigger.setAttribute('commandfor', id);
    trigger.setAttribute('command', 'show-popover');
    trigger.setAttribute('aria-controls', id);
    trigger.setAttribute('aria-expanded', 'false');
    const panel = element('aside', '', 'abm-slide-in');
    panel.id = id;
    panel.setAttribute('popover', 'auto');
    panel.setAttribute('aria-labelledby', id + '-title');
    const close = element('button', 'Close offer', 'abm-offer-close');
    close.type = 'button';
    close.setAttribute('commandfor', panel.id);
    close.setAttribute('command', 'hide-popover');
    const title = element('h2', example.previewTitle || example.offer);
    title.id = id + '-title';
    const open = element('button', example.cta, 'route-next');
    open.type = 'button';
    panel.append(close, element('p', 'Northline · Sample offer', 'reader-kind'), title, element('p', example.reason), open, element('p', 'Opens here without a form.', 'abm-offer-note'));
    const resource = element('section', '', 'abm-resource');
    resource.hidden = true;
    const resourceTitle = element('h3', example.resourceTitle || title.textContent);
    resourceTitle.tabIndex = -1;
    const list = element('ol');
    for (const task of example.content) list.append(element('li', task));
    resource.append(resourceTitle, list);
    panel.addEventListener('toggle', event => {
      trigger.setAttribute('aria-expanded', String(event.newState === 'open'));
      if (event.newState === 'open') callbacks.onShow?.();
    });
    close.addEventListener('click', () => requestAnimationFrame(() => { if (trigger.isConnected) trigger.focus({preventScroll:true}); }));
    open.addEventListener('click', () => {
      resource.hidden = false;
      callbacks.onRead?.();
      if (panel.hasAttribute('popover')) panel.hidePopover?.();
      resourceTitle.focus({preventScroll:true});
      resource.scrollIntoView({block:'center'});
    });
    section.append(trigger, panel, resource);
    loadOfferSupport().then(supported => {
      if (!section.isConnected) return;
      if (supported) trigger.disabled = false;
      else {
        // If a polyfill cannot load, keep the content offer available in the document.
        panel.removeAttribute('popover');
        panel.classList.add('abm-offer-inline');
        trigger.hidden = close.hidden = true;
      }
    });
    return section;
  }

  function abmSalesReview(events) {
    const panel = element('section', '', 'abm-sales');
    panel.id = 'abm-sales-review';
    const heading = element('h3', 'Would you call Northline?');
    heading.tabIndex = -1;
    panel.append(element('p', 'Sales view · Fictional account', 'reader-kind'), heading,
      element('p', 'The website history ends with someone opening the pilot plan. To find out whether Northline wants to try it, I’d check the conversation.'));
    const timeline = element('ol', '', 'abm-sales-timeline');
    for (const event of events) timeline.append(element('li', event.text));
    const activity = element('details', '', 'abm-comparison');
    activity.append(element('summary', 'Review the two website visits'), timeline);
    panel.append(activity);
    const choices = element('fieldset', '', 'abm-sales-context');
    choices.append(element('legend', 'What did Northline tell you?'));
    const help = element('p', 'Change the sales note. The two visits stay the same.');
    help.id = 'abm-sales-context-help';
    choices.setAttribute('aria-describedby', help.id);
    choices.append(help);
    const recommendation = element('section', '', 'abm-sales-recommendation');
    const announcement = element('p', '', 'abm-demo-status');
    announcement.setAttribute('role', 'status');
    const decisions = element('ol', '', 'abm-sales-decisions');
    const decisionsTitle = element('h4', 'Your saved suggestions');
    const savedContexts = new Set();
    let context = 'unknown';
    function update() {
      const offer = selectAbmSalesOffer(events, context);
      if (!offer) return;
      const facts = element('dl', '', 'abm-observations');
      for (const [label, value] of [['What we know', offer.evidence], ['Why', offer.decision], ['Where', offer.channel], ['Who', offer.owner], ['What to check', offer.success]]) facts.append(element('dt', label), element('dd', value));
      const draft = element('blockquote', offer.draft, 'abm-offer-draft');
      const recordDecision = element('button', savedContexts.has(context) ? 'Saved in this demo' : 'Save this suggestion', 'route-next');
      recordDecision.type = 'button';
      recordDecision.disabled = savedContexts.has(context);
      recordDecision.addEventListener('click', () => {
        if (savedContexts.has(context)) return;
        savedContexts.add(context);
        decisions.append(element('li', offer.label + ' ' + offer.offer + '.'));
        recordDecision.textContent = 'Saved in this demo';
        recordDecision.disabled = true;
        announcement.textContent = 'Saved in this demo. Nothing was sent.';
      });
      recommendation.replaceChildren(element('p', 'What I’d do', 'reader-kind'), element('h3', offer.offer), facts,
        element('h4', context === 'unknown' ? 'On the website' : 'My reply'), draft,
        abmOffer({...offer, triggerLabel:context === 'unknown' ? 'Preview the questions' : 'Preview the agenda'}, 'abm-sales-preview'),
        element('p', 'Your preview leaves Northline’s visit history unchanged.', 'abm-demo-caption'), recordDecision);
      announcement.textContent = offer.offer;
    }
    for (const [key, option] of Object.entries(abmSalesContexts)) {
      const row = element('div', '', 'abm-context-option');
      const input = element('input');
      input.type = 'radio'; input.name = 'abm-sales-context'; input.value = key; input.id = 'abm-context-' + key;
      input.checked = key === context;
      const label = element('label'); label.htmlFor = input.id;
      label.append(element('span', option.label));
      input.addEventListener('change', () => { if (input.checked) { context = key; update(); } });
      row.append(input, label); choices.append(row);
    }
    panel.append(choices, recommendation, announcement, decisionsTitle, element('p', 'Suggestions stay here until you restart or leave the demo. Nothing is sent to Northline.'), decisions);
    update();
    return panel;
  }

  function abmReturnJourney() {
    const journey = element('section', '', 'abm-journey');
    journey.setAttribute('aria-label', 'Two visits from the same account');
    const heading = element('h2', 'Northline Maintenance');
    const intro = element('p', 'Both visits come from a browser linked to this fictional contractor. Open the pilot plan on the second visit, then see what sales knows.', 'abm-demo-caption');
    const stage = element('section', '', 'abm-visit');
    const history = element('section', '', 'abm-history');
    const salesSlot = element('div');
    const historyTitle = element('h3', 'Northline’s visit history');
    const historyList = element('ol');
    const status = element('p', '', 'abm-demo-status');
    status.setAttribute('role', 'status');
    const restart = element('button', 'Restart the two visits', 'abm-restart');
    restart.type = 'button';
    history.append(historyTitle, historyList, status);
    journey.append(element('p', 'Interactive demo · Account 07', 'reader-kind'), heading, intro, stage, history, salesSlot, restart);
    let events = [];
    let page = 'pain';
    function record(id, text) {
      if (events.some(event => event.id === id)) return;
      events.push({id, text});
      historyList.append(element('li', text));
      status.textContent = text;
    }
    function render(focus) {
      const returning = page === 'solution';
      const stageTitle = element('h3', returning ? 'What if dispatch and the technician saw the same job sheet?' : 'Why did the van have to go back?');
      stageTitle.tabIndex = -1;
      stage.replaceChildren(element('p', returning ? 'Visit 2 · Today' : 'Visit 1 · Last week', 'reader-kind'),
        element('p', returning ? '/solutions/connected-job-records' : '/problems/repeat-visits', 'abm-page-address'), stageTitle,
        element('p', returning ? 'Here’s how the same booking could have gone. Dispatch spots the clash in time to move the appointment.' : 'The technician arrived at the Mill Lane offices at two, exactly as booked. The unit was on the roof. The door was locked.'));
      if (!returning) {
        const read = element('button', 'Open the booking email', 'route-next');
        read.type = 'button';
        const diagnosis = element('div', '', 'abm-diagnosis');
        diagnosis.hidden = true;
        diagnosis.id = 'abm-diagnosis';
        read.setAttribute('aria-controls', diagnosis.id);
        read.setAttribute('aria-expanded', 'false');
        diagnosis.append(element('h4', 'A note from Mill Lane'), element('p', '“Please come before noon. The caretaker has the only roof key.”'), element('p', 'Dispatch copied the address and appointment time onto the job sheet. The note stayed in the inbox.'));
        const offerSlot = element('div');
        const returnButton = element('button', 'A week later · Open the job sheet →', 'route-next abm-continue');
        returnButton.type = 'button';
        returnButton.hidden = true;
        read.addEventListener('click', () => {
          diagnosis.hidden = !diagnosis.hidden;
          read.setAttribute('aria-expanded', String(!diagnosis.hidden));
          read.textContent = diagnosis.hidden ? 'Open the booking email' : 'Close the booking email';
          if (!offerSlot.childElementCount) {
            record('diagnosis-read', 'Visit 1 · Opened the booking email example.');
            const offer = selectAbmJourneyOffer(events, page);
            offerSlot.append(element('p', offer.decision, 'abm-decision'), abmOffer(offer, 'abm-first-offer', {
              onShow: () => record('worksheet-shown', 'Visit 1 · Previewed the worksheet offer.'),
              onRead: () => record('worksheet-opened', 'Visit 1 · Opened the worksheet for ten repeat trips.')
            }));
          }
          returnButton.hidden = false;
        });
        returnButton.addEventListener('click', () => {
          page = 'solution';
          record('solution-visited', 'Visit 2 · Opened the shared job sheet page.');
          render(true);
        });
        stage.append(read, diagnosis, offerSlot, returnButton);
      } else {
        const selected = selectAbmJourneyOffer(events, page);
        const decision = element('section', '', 'abm-decision');
        decision.append(element('h4', 'Why I’d offer a pilot plan'), element('p', selected.decision),
          element('p', events.some(event => event.id === 'worksheet-opened') ? 'The worksheet was opened. I can’t tell whether anyone filled it in.' : 'Even with the worksheet unopened, I have a clue from the booking email example.'));
        const comparison = element('details', '', 'abm-comparison');
        const generic = selectAbmJourneyOffer([], 'solution');
        comparison.append(element('summary', 'What if we couldn’t link the two visits?'), element('h4', generic.offer), element('p', generic.decision),
          abmOffer({...generic, triggerLabel:'Preview the checklist offer'}, 'abm-standard-offer'));
        const review = element('button', 'Switch to the sales view →', 'route-next abm-continue');
        review.type = 'button';
        review.hidden = !events.some(event => event.id === 'pilot-opened');
        review.setAttribute('aria-controls', 'abm-sales-review');
        review.setAttribute('aria-expanded', 'false');
        review.addEventListener('click', () => {
          if (!events.some(event => event.id === 'pilot-opened')) return;
          if (!salesSlot.childElementCount) salesSlot.append(abmSalesReview(events));
          review.setAttribute('aria-expanded', 'true');
          const title = salesSlot.querySelector('h3');
          title.focus({preventScroll:true});
          salesSlot.scrollIntoView({block:'start'});
        });
        stage.append(abmJobRecord(), decision, abmOffer(selected, 'abm-return-offer', {
          onShow: () => record('pilot-shown', 'Visit 2 · Previewed the pilot offer.'),
          onRead: () => {
            record('pilot-opened', 'Visit 2 · Opened the one-month pilot plan.');
            review.hidden = false;
          }
        }), review, comparison);
      }
      if (focus) {
        stageTitle.focus({preventScroll:true});
        stage.scrollIntoView({block:'start'});
      }
    }
    function reset(focus) {
      events = [];
      page = 'pain';
      historyList.replaceChildren();
      salesSlot.replaceChildren();
      record('pain-visited', 'Visit 1 · Opened the article about repeat trips.');
      render(focus);
    }
    restart.addEventListener('click', () => reset(true));
    reset(false);
    return journey;
  }

  function abmStudies(studies, testNotes) {
    const notes = element('details', '', 'reading-passage abm-comparison');
    notes.append(element('summary', 'See the test plan and four published examples'));
    for (const passage of testNotes) notes.append(readingPassage(passage));
    const section = element('section', '', 'abm-studies');
    section.append(element('h2', 'Four published comparisons'));
    for (const study of studies) {
      const article = element('article', '', 'reading-passage');
      article.append(element('h3', study.title), element('p', study.result, 'abm-study-result'), element('p', study.body), link(study.source + ' →', study.url, 'source'));
      section.append(article);
    }
    notes.append(section);
    return notes;
  }

  function showIdea(idea, viaBearing, requestedEntry) {
    const entry = idea.entry || (Object.hasOwn(abmEntries, requestedEntry) ? requestedEntry : "pain");
    const heading = element('h1', idea.title);
    heading.tabIndex = -1;
    const nav = element('nav', '', 'reading-navigation');
    nav.setAttribute('aria-label', 'Return to the field notes or collection');
    const territory = map.territories.get(map.membership.get(idea.id));
    if (!readerMap) nav.append(link(lastDirectory.includes('?') ? '← Back to search results' : '← Browse all ideas', lastDirectory, 'reader-back'));
    if (viaBearing) {
      nav.append(link('← Back to the compass crossing','#map/dice?at=dice-coin&stage=bearing','reader-back'));
    } else if (territory) {
      nav.append(link(readerMap ? '← ' + territory.title + ' · Field notes' : 'See the field notes →', '#map/' + territory.root + '?at=' + idea.id, 'reader-back'));
    }
    if (idea.id === 'abm') nav.append(link('Read the short version →', 'guided-story.html#visitor', 'reader-back'));
    reader.replaceChildren(nav,
      element('p', atlasSubjects[idea.subject] + ' · ' + idea.kind, 'reader-kind'),
      heading, element('p', idea.summary, 'lede')
    );
    if (idea.seed) {
      const words = element('div', '', 'fixed-seed');
      words.setAttribute('aria-label', 'The five saved input words');
      for (const word of idea.seed) words.append(element('span', word));
      reader.append(words);
    }
    if (idea.cards) {
      const cards = element('ol', '', 'draw-record');
      for (const card of idea.cards) {
        const item = element('li');
        item.append(element('p', 'Position ' + card.position + ' · ' + card.orientation, 'reader-kind'),
          element('h2', card.card), element('p', card.raw_meaning, 'card-meaning'));
        cards.append(item);
      }
      reader.append(cards);
    }
    if (idea.draft) {
      const draft = element('section', '', 'archived-draft');
      draft.append(element('h2', 'The saved draft'));
      const quote = element('blockquote');
      for (const paragraph of idea.draft) quote.append(element('p', paragraph));
      draft.append(quote);
      reader.append(draft);
    }
    if (idea.edition) {
      const [src, alt, original] = idea.edition;
      const figure = element('figure', '', 'edition-plate');
      const full = link('', original);
      const image = element('img');
      image.src = src;
      image.alt = alt;
      full.append(image);
      figure.append(full, link(src === original ? 'View the full-size screenshot →' : 'Open this homepage version →', original, 'source'));
      reader.append(figure);
    }
    if (idea.id === 'dice-wolf') {
      reader.append(document.querySelector('#wolf-pair').content.cloneNode(true));
    }
    if (idea.returnJourney) reader.append(abmReturnJourney());
    for (const passage of idea.sections || []) reader.append(readingPassage(passage));
    if (idea.shiftReply) reader.append(shiftReply(idea.shiftReply));
    if (idea.entry && Object.hasOwn(abmEntries, idea.entry)) reader.append(abmJobRecord());
    if (idea.abmExample) reader.append(abmExample(entry, idea.id === 'abm-offer'));
    if (idea.id === 'banana-wars') {
      const trace = element('section', '', 'match-excerpt');
      trace.append(element('h2', 'One move from the match record'),
        element('p','In match bw-d7864563b4db, the game recorded the outcome “impact” for move metis-84f4f7e1. Its identifier lets you look up that same move in the original record.'),
        link('Read why the essay compares this match with a card draw →','#idea/trust?map=dice','source'));
      reader.append(trace);
    }
    if (idea.id === 'healthcare') reader.append(document.querySelector('#growth-drawings').content.cloneNode(true));
    if (idea.id === 'kata-vera') reader.append(storyArt());
    reader.append(element('p', idea.detail, 'body-copy'));
    if (idea.studies) reader.append(abmStudies(idea.studies, idea.testNotes));
    const path = {aeo:['Follow the investigation from 2023','guided-story.html#answers'], 'kata-vera':['Meet Mingo, Mila and the giraffe','guided-story.html#books'], 'banana-wars':['Follow AI as Controller','expedition.html'], 'four-brothers':['Try the four questions','expedition.html#brothers']};
    if (path[idea.id]) reader.append(link(path[idea.id][0]+' →', path[idea.id][1],'route-next'));
    if (idea.id === 'dice') reader.append(link('Follow the wolf test →','#idea/dice-wolf?map=dice','route-next'));
    if (idea.id === 'dice-wolf') reader.append(link('Continue to the homepage, game and orchid trials →','#idea/dice-trials?map=dice','route-next'));
    if (idea.id === 'dice-trials') reader.append(link('How the five words became a coin →','#idea/dice-coin?map=dice','route-next'));
    if (idea.id === 'dice-coin') reader.append(link('Turn the coin toward the personal website →','#map/dice?at=dice-coin&stage=coin','source'));
    if (idea.nextStop) {
      const next = byId.get(idea.nextStop);
      reader.append(link('Next · ' + next.mapLabel + ' →', '#idea/' + next.id + '?map=' + territory.root + (territory.root === 'abm' ? '&entry=' + entry : ''), 'route-next'));
    }
    if (idea.nextStops) {
      const branches = element('nav', '', 'abm-branches');
      branches.setAttribute('aria-label', 'Compare the three landing pages');
      branches.append(element('h2', 'Where would you start?'));
      for (const id of idea.nextStops) {
        const next = byId.get(id);
        branches.append(link(next.mapLabel + ' →', '#idea/' + id + '?map=' + territory.root + '&entry=' + next.entry, 'route-next'));
      }
      reader.append(branches);
    }
    if (idea.comparison) {
      const panel = element('details', '', 'reading-passage');
      panel.append(element('summary', 'Compare all five images, from the night draft to the finished homepage'));
      for (const passage of idea.comparison) panel.append(readingPassage(passage));
      reader.append(panel);
    }
    const more = element('div', '', 'reader-bottom');
    more.append(sourceList(idea), relatedList(idea));
    reader.append(more);
    return heading;
  }

  function renderRoute(event) {
    const [route, query = ''] = location.hash.slice(1).split('?');
    const params = new URLSearchParams(query);
    const requestedMap = route.startsWith('map/') && route.slice(4);
    const region = map.territories.get(requestedMap);
    const legacy = { editions: 'healthcare', philosophy: 'atlas-drawings' };
    const idea = byId.get(legacy[route] || (route.startsWith('idea/') && route.slice(5)));
    hero.hidden = Boolean(idea || region || route === 'chart');
    browse.hidden = Boolean(idea);
    reader.hidden = !idea;
    document.title = idea ? idea.title + ' · Digital Atlas' : 'Digital Atlas · Bogdan Vučković';
    if (idea) {
      readerMap = params.get('map') === map.membership.get(idea.id) ? params.get('map') : '';
      const heading = showIdea(idea, idea.id === 'personal-site' && params.get('via') === 'bearing', params.get('entry'));
      // Keep the comparison in view when switching between landing pages.
      if (idea.abmExample && event?.oldURL && new URL(event.oldURL).hash.split('?')[0] === '#' + route) {
        reader.querySelector('.abm-choices [aria-current]').focus({preventScroll:true});
        reader.querySelector('.abm-example').scrollIntoView({block:'start'});
        return;
      }
      heading.focus({preventScroll:true});
      if (route === 'editions') reader.querySelector('.growth').scrollIntoView();
      else window.scrollTo(0, 0);
      return;
    }
    const chart = route === 'chart';
    document.querySelector('.browse-heading').hidden = Boolean(region || chart);
    document.querySelector('#map-book').hidden = !region && !chart;
    document.querySelector('.browse-layout').hidden = Boolean(region || chart);
    if (region || chart) {
      map.show(region?.root, params.get('at'), params.get('stage'));
    }
    if (chart) {
      document.querySelector('#map-heading').focus({preventScroll:true});
      document.querySelector('#map-book').scrollIntoView();
      return;
    }
    if (region) {
      document.title = document.querySelector('#map-heading').textContent + ' · Digital Atlas';
      const panel=document.querySelector('#coin-studies');
      const control=!panel.hidden && (panel.querySelector('#turn-map-coin:not([hidden])') ||
        panel.querySelector('[data-coin-stage][aria-pressed="true"]'));
      const selection=document.querySelector('.last-stop');
      const target=control || selection || document.querySelector('#map-heading');
      target.focus({preventScroll:true});
      if (control) panel.scrollIntoView({block:'nearest'});
      else {
        document.querySelector('#map-book').scrollIntoView();
        if (selection && selection.getBoundingClientRect().bottom>innerHeight)
          selection.scrollIntoView({block:'center'});
      }
      return;
    }
    search.value = params.get('q') || '';
    subject.value = Object.hasOwn(atlasSubjects, params.get('subject')) ? params.get('subject') : '';
    lastDirectory = route === 'index' || (route === 'explore' && query) ? location.hash : '#index';
    showResults();
    if (route === 'index' || (route === 'explore' && query)) {
      document.querySelector('#index-heading').scrollIntoView();
      document.querySelector('#idea-search').focus({preventScroll:true});
      return;
    }
    if (route && route !== 'top') {
      document.querySelector('#directory-heading').focus({preventScroll:true});
      document.querySelector('#explore').scrollIntoView();
    } else window.scrollTo(0, 0);
  }

  for (const [key, name] of Object.entries(atlasSubjects)) subject.add(new Option(name, key));
  search.addEventListener('input', filterChanged);
  subject.addEventListener('change', filterChanged);
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
