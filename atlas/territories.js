// Show the selected drawing stage in the panel beside its controls.
function createCoinLandmark() {
  const panel = document.querySelector('#coin-studies');
  const landmark = document.querySelector('#coin-landmark');
  const sketch = document.querySelector('#sketch-on-map');
  const turn = document.querySelector('#turn-map-coin');
  const caption = document.querySelector('#coin-stage-caption');
  const stops = {
    sketch: ['#coin-marks','Five marks stand for the five words that start a D.I.C.E. draw. The first two sketches reconstruct the finished design.'],
    chart: ['#coin-study','A line joins the five stars into the W of Cassiopeia. Two pencil circles place the rim around them.'],
    coin: ['#coin-seed','The brass Seed face carries Cassiopeia inside an engraved rim. Turn the coin to see the compass on the other side.']
  };
  let stage = 'sketch';
  const siteLink = panel.querySelector('#bearing-story');

  function setStage(value) {
    stage = value === 'bearing' || Object.hasOwn(stops,value) ? value : 'sketch';
    const bearing = stage === 'bearing';
    const finished = bearing || stage === 'coin';
    turn.querySelector('.turning-coin').style.transform = bearing ? 'rotateY(180deg)' : '';
    turn.setAttribute('aria-label', bearing ? 'Follow the coin to my website' : 'Turn the Reckoning Coin over');
    turn.querySelector('.turn-caption').textContent = bearing ? 'Follow the compass →' : 'Turn over ↻';
    siteLink.hidden = !bearing;
    turn.hidden = !finished;
    sketch.toggleAttribute('hidden', finished);
    const [drawing, description] = stops[bearing ? 'coin' : stage];
    sketch.querySelector('use').setAttribute('href',drawing);
    caption.textContent = bearing ? 'The needle points to 22.5°. I chose this face of the coin for my website.' : description;
    for (const button of panel.querySelectorAll('[data-coin-stage]')) {
      button.setAttribute('aria-pressed',String(button.dataset.coinStage === (bearing ? 'coin' : stage)));
    }
  }

  for (const button of panel.querySelectorAll('[data-coin-stage]')) {
    button.addEventListener('click',() => {
      const [route, query] = location.hash.split('?');
      const params = new URLSearchParams(query);
      params.set('stage',button.dataset.coinStage);
      location.hash = route+'?'+params;
    });
  }
  turn.addEventListener('click',() => {
    location.hash = stage === 'bearing' ? siteLink.hash : '#map/dice?at=dice-coin&stage=bearing';
  });
  return {
    show(visible, value) {
      panel.hidden = !visible;
      landmark.hidden = !visible;
      if (visible) setStage(value);
    }
  };
}

// The sailing chart is the one spatial view. Old /#map/... bookmarks still open the
// right set of field notes, including the visitor's previous stop and the turnable coin.
function createTerritoryMap(ideas, definitions) {
  const coin = createCoinLandmark();
  const membership = new Map();
  const territories = new Map();
  const trail = document.querySelector('#trail');
  const heading = document.querySelector('#map-heading');
  const caption = document.querySelector('#map-caption');
  const kicker = document.querySelector('#log-kicker');
  const back = document.querySelector('#map-return');
  const start = document.querySelector('#log-start');
  const print = document.querySelector('.island-print');
  const number = i => String(i).padStart(2,'0');
  const roots = ideas.filter(n=>!n.trailFrom && !definitions.some(t=>t.root===n.id));
  for (const item of definitions.concat(roots.map(n=>({
    root:n.id,title:n.mapLabel || n.title, question:n.title,description:n.summary,chapter:'#idea/'+n.id
  })))) {
    territories.set(item.root, {...item, stops:[], number:number(territories.size+1)});
  }
  const notes = new Map(ideas.map(n=>[n.id,n]));
  // Follow the parent chain for membership, and keep siblings in their editorial order.
  for (const note of ideas) {
    let root=note;
    const seen=new Set();
    while (root?.trailFrom && !seen.has(root.id)) {
      seen.add(root.id);
      root=notes.get(root.trailFrom);
    }
    const group=territories.get(root?.id);
    if (!group) continue;
    membership.set(note.id,group.root);
    group.stops.push(note);
  }

  function row(label,href,id,index) {
    const li=document.createElement('li');
    const a=document.createElement('a');
    a.href=href;
    const key=document.createElement('span');
    key.textContent=index || number(trail.childElementCount+1);
    const title=document.createElement('span');
    title.textContent=label;
    if(id) a.dataset.note=id;
    a.append(key,title);
    li.append(a);
    trail.append(li);
    return a;
  }

  // These chapters include breakthroughs that were never separate archive entries.
  const chapters={
    aeo:[
      ['The price hidden in the code','hidden-table'],
      ['The unbranded questionnaire','blind-questions'],
      ['The backlinks I recognised','backlinks'],
      ['Two lists of sources','sources'],
      ['The question I’d ask today','check']
    ],
    'kata-vera':[
      ['Five windmills and a feather','windmills'],
      ['The giraffe asks for help','little-door'],
      ['Two halves of a map','two-halves'],
      ['The goose and the swallow','bridge']
    ]
  };
  function show(root,active,stage) {
    const t=territories.get(root);
    const bearing=root==='personal-site' && new URLSearchParams(location.hash.split('?')[1]).get('via')==='bearing';
    back.href=bearing?'#map/dice?at=dice-coin&stage=bearing':'#explore';
    back.textContent=bearing?'← Back to the coin':'← Back to sea';
    back.nextElementSibling.hidden=!t;
    coin.show(root==='dice' && (active==='dice-coin' || Boolean(stage)),stage || 'coin');
    trail.replaceChildren();
    trail.setAttribute('aria-label', t?'Field notes for '+t.title:'Choose a story');
    print.hidden=!t?.view;
    if(!t){
      kicker.textContent='Digital Atlas';
      heading.textContent='Where to?';
      caption.textContent='Pick a question and go straight to the story.';
      start.href='guided-story.html';
      start.textContent='Begin at the beginning →';
      row('Can I steer a ship with a sentence?','expedition.html',null,'First expedition');
      for(const region of territories.values()) row(region.question,region.chapter,null,region.title);
      return;
    }
    if(t.view) {
      const [x,y,radius]=t.view;
      print.style.backgroundSize=10000/radius+'% auto';
      print.style.backgroundPosition=(x-radius/2)*100/(100-radius)+'% '+(y-radius)*100/(100-2*radius)+'%';
    }
    kicker.textContent='Island '+t.number+'  /  '+t.title;
    heading.textContent=t.question;
    caption.textContent=t.description;
    start.href=t.chapter;
    start.textContent='Read the story →';
    const numbered=n=>/^(\d+[a-z]?) · /.exec(n.mapLabel || '');
    // Numbered stories run in order, then their side trips. Start all others at the root.
    const order=n=>n.id===root ? 0 : Number.parseInt(numbered(n)?.[1],10) || Infinity;
    const list=[...t.stops].sort((a,b)=>order(a)-order(b));
    for(const n of list) {
      const coinStop=n.id==='dice-coin';
      const url=coinStop?'#map/dice?at=dice-coin&stage=coin':'#idea/'+n.id+'?map='+root;
      const label=coinStop?'Turn the Reckoning Coin':(n.mapLabel||n.title).replace(/^\d+[a-z]? · /,'');
      const a=row(label,url,n.id,numbered(n)?.[1].replace(/^(\d)([a-z]?)$/,'0$1$2'));
      if(n.id===active){
        a.classList.add('last-stop');
        a.setAttribute('aria-current','location');
      }
      if(n.id===root && chapters[root]) {
        for(const [title,anchor] of chapters[root]) row(title,'guided-story.html#'+anchor);
      }
    }
  }
  return {territories,membership,show};
}
