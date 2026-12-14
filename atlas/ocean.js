// The same plate is used for the public chart, the expedition and the writing desk.
(() => {
  const chart = document.querySelector('[data-ocean]');
  if (!chart) return;
  const base = new URL('.', document.currentScript.src);
  // Nameplate and anchorage in percent of the original print.
  const stops = [
    ['market-shift','Market signals',16,31,24,32],
    ['quartermaster','The quartermaster',49,25,50,33],
    ['kata-vera','Kata & Vera',83,31,76,35],
    ['aeo','Early AEO',13,61,26,51],
    ['personal-site','My website',84,62,75,58],
    ['dice','D.I.C.E.',25,92,34,59],
    ['abm','Inside ABM',76,91,65,65]
  ];
  const get = key => { try { return localStorage.getItem('atlas.' + key); } catch { return null; } };
  const save = (key, val) => { try { localStorage.setItem('atlas.' + key, val); } catch { /* session only */ } };
  const desk = chart.hasAttribute('data-desk');
  const hour = new Date().getHours();
  const night = document.querySelector('[data-night]');
  const pause = document.querySelector('[data-still]');
  function setNight(on) {
    chart.classList.toggle('moonlit', on);
    night.setAttribute('aria-pressed', String(on));
    night.textContent = on ? '☼ Day' : '☾ Night';
  }
  function setStill(on) {
    chart.classList.toggle('still', on);
    pause.setAttribute('aria-pressed', String(on));
    pause.textContent = on ? 'Resume waves' : 'Pause waves';
  }
  setNight(get('sky') ? get('sky') === 'night' : hour < 6 || hour >= 19);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function syncMotion(){
    setStill(reduce.matches || get('still')==='yes');
    pause.hidden=reduce.matches;
  }
  syncMotion();
  reduce.addEventListener('change',syncMotion);
  night.onclick = () => {
    setNight(!chart.classList.contains('moonlit'));
    save('sky', chart.classList.contains('moonlit') ? 'night' : 'day');
  };
  pause.onclick = () => {
    setStill(!chart.classList.contains('still'));
    save('still', chart.classList.contains('still') ? 'yes' : 'no');
  };

  chart.innerHTML = '<div class="viewport"><div class="plate"><div class="water" aria-hidden="true"></div>' +
    '<svg class="currents" aria-hidden="true" viewBox="0 0 1000 500" preserveAspectRatio="none"><g class="foam"></g><path class="past"/><path class="course"/></svg>' +
    '<div class="lantern" aria-hidden="true"></div><div class="birds" aria-hidden="true">︶︶</div></div></div>';
  const plate = chart.querySelector('.plate');
  const viewport = chart.querySelector('.viewport');
  const course = plate.querySelector('.course');
  const marks = plate.querySelector('.foam');
  const ship = document.createElement('a');
  ship.className = 'voyager';
  ship.innerHTML = '<img width="144" height="120" alt="" src="' + new URL('guided-assets/voyager.svg',base) + '">';
  viewport.append(ship);
  ship.insertAdjacentHTML('afterbegin', `<svg class="bearing" viewBox="-80 -80 160 160" aria-hidden="true">
    <circle r="76"/><circle r="71" pathLength="360" stroke-dasharray=".45 2.55" stroke-width="4"/>
    <circle r="70" pathLength="360" stroke-dasharray=".75 29.25" stroke-width="8"/>
    <path d="M-80 0h11M80 0H69M0 80v-11M0-80v11"/>
    <path class="needle" d="M0-80L4-69L0-71L-4-69Z"/>
  </svg>`);
  let salt = 131;
  function random() { return (salt = salt * 16807 % 2147483647) / 2147483647; }
  for (let i = 0; i < 68; i++) {
    const x = 265 + random()*405, y = 123 + random()*208;
    const glint = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    glint.setAttribute('d', 'M'+x+' '+y+'q6 -3 11 0l7 -2m-14 4h9');
    glint.style.animationDelay = -random()*10+'s';
    marks.append(glint);
  }
  // Keep the light in chart space. Each patch is an ellipse of open water or a harbour,
  // measured on the 1000 × 500 engraving. Panning should never drag a glint onto land.
  const shimmer=document.createElement('div');
  shimmer.className='sun-path';
  shimmer.setAttribute('aria-hidden','true');
  const patches=[
    [178,164,93,14],[274,194,39,34],[317,90,20,64],
    [502,131,156,21],[647,67,17,55],[773,162,107,14],
    [895,139,41,15],[231,288,51,12],[337,240,70,57],
    [522,228,116,80],[615,258,54,55],[699,294,60,14],
    [835,278,28,9],[903,324,80,13],[705,333,90,14],
    [579,327,94,26],[420,322,65,10],[546,416,33,76],
    [306,470,136,10],[138,462,87,14],[678,467,87,19],
    [859,442,83,14],[938,379,31,43],[55,309,44,11]
  ];
  function light(x,y,lamp=false) {
    const fleck=document.createElement('i');
    if(lamp) fleck.className='lit-window';
    fleck.style.cssText='left:'+x/10+'%;top:'+y/5+'%;width:'+
      (lamp ? .7 : .56+random()*.8)+'cqi;animation-delay:-'+random()*11+
      's;animation-duration:'+(lamp ? 6 : 3.3+random()*3)+'s';
    shimmer.append(fleck);
  }
  for(const [x,y,w,h] of patches) {
    const n=w>100 ? 9 : 5;
    for(let i=0;i<n;i++){
      const a=random()*Math.PI*2,r=Math.sqrt(random());
      light(x+w*Math.cos(a)*r,y+h*Math.sin(a)*r);
    }
  }
  // A few steady lights inside the observatory, bell tower, waterfall and villages.
  for(const [x,y] of [[162,51],[590,54],[550,85],[515,88],[861,108],
      [843,238],[796,261],[874,255],[256,325],[717,415],[675,412]]) light(x,y,true);
  plate.insertBefore(shimmer,plate.querySelector('.lantern'));
  new IntersectionObserver(([entry])=>{
    chart.classList.toggle('out-of-view',!entry.isIntersecting);
  }).observe(viewport);
  const nav = document.createElement('nav');
  nav.className = 'shores';
  nav.setAttribute('aria-label', 'Islands on the map');
  chart.append(nav);
  ship.href = new URL('expedition.html',base);
  ship.insertAdjacentHTML('beforeend', '<span><small>Expedition 01</small>AI as Controller →</span>');
  // Make each landscape clickable as well as its printed name.
  const coasts=[
    [23,24],[30,22],[25,24],[22,28],[28,29],[42,26],[34,24]
  ];
  const read = new Set((get('visited') || '').split(',').filter(Boolean));
  let sx = 50, sy = 46;
  const trail = path => course.setAttribute('d', path || '');
  let underway = false;
  const home = () => !underway && trail('');
  stops.forEach(([id,label,x,y,tx,ty],i) => {
    const a = document.createElement('a');
    a.className = 'port';
    a.style.cssText = 'left:'+x+'%;top:'+y+'%';
    a.href = new URL('index.html#map/'+id,base);
    a.innerHTML = '<i aria-hidden="true">0'+(i+1)+'</i><span>'+label+'</span>';
    const row = a.cloneNode(true);
    nav.append(row);
    const [w,h]=coasts[i];
    const coast=document.createElement('b');
    coast.className='shore-target';
    coast.setAttribute('aria-hidden','true');
    coast.style.cssText='width:'+w+'cqi;height:'+h/2+'cqi';
    a.prepend(coast);
    plate.append(a);
    for (const link of [a,row]) {
      link.addEventListener('focus', () => {
        if(underway) return;
        if(link===a && sea>width && a.matches(':focus-visible')){
          freeView=true;
          project(1,width/2-x*sea/100,0);
        }
        trail(curve(tx,ty));
      });
      link.addEventListener('blur', home);
      link.addEventListener('mouseenter', () => !underway && trail(curve(tx,ty)));
      link.addEventListener('mouseleave', home);
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        sail(id, 'Island selected', null, link);
      });
      if (read.has(id)) link.classList.add('visited');
    }
  });
  home();
  const still = () => chart.classList.contains('still') || reduce.matches;
  const clamp = (n,lo,hi) => Math.max(lo,Math.min(n,hi));
  const mix = (a,b,t) => a+(b-a)*t;
  function ease(t) {
    t=clamp(t,0,1);
    return t*t*t*(10+t*(-15+6*t));
  }
  const magnify = (a,b,t) => a*(b/a)**t;
  const maxZoom = 3.5;
  let width=0, height=0, sea=0, compact=false;
  let lastScale=0, zoom=1, wanted=1, xOffset=0, yOffset=0, shipX=0, shipY=0;
  let run=0, lastFocus, destination=null, panning=false, freeView=false, departure=0;
  const cameraBar=document.createElement('div');
  cameraBar.className='camera-bar';
  cameraBar.setAttribute('role','group');
  cameraBar.setAttribute('aria-label','Chart controls');
  cameraBar.innerHTML='<button type="button" aria-label="Zoom out">−</button><button type="button" aria-label="Reset map zoom" title="Show the full chart">100%</button><button type="button" aria-label="Zoom in">+</button>';
  viewport.append(cameraBar);
  const [minus,reset,plus]=cameraBar.children;
  const shipSize = () => clamp(width*.082,64,126);
  const hullScale = () => {
    const docked=ship.classList.contains('docked');
    const distance=Math.max(departure,(zoom-1)/.65);
    return 1+.09*(zoom-1)-(docked ? .38*(1-ease(distance)) : 0);
  };
  const ringSize = () => shipSize()*1.40*hullScale();
  // The map, compass and dispatch share this projection. Only the coastline grows at full scale.
  function project(scale, x, y) {
    if(!width) return;
    zoom=clamp(scale,1,maxZoom);
    const world=sea*zoom;
    xOffset=clamp(x,width-world,0);
    yOffset=clamp(y,height-world/2,0);
    shipX=xOffset+sx*world/100;
    shipY=yOffset+sy*world/200;
    plate.style.transform='translate3d('+xOffset+'px,'+yOffset+'px,0) scale('+zoom+')';
    ship.style.transform='translate3d('+shipX+'px,'+shipY+'px,0) translate(-50%,-50%) scale('+hullScale()+')';
    // Fade the reflections in with the lens on both manual and WebMCP approaches.
    if (scale!==lastScale) {
      shimmer.hidden=zoom<=1;
      shimmer.style.opacity=ease((zoom-1)/.63).toFixed(3);
      lastScale=scale;
    }
    const percentage=Math.round(zoom*100)+'%';
    if (reset.textContent!==percentage) reset.textContent=percentage;
    chart.classList.toggle('can-pan',zoom>1 || sea>width+1);
    const offscreen=shipX<0 || shipX>width || shipY<0 || shipY>height;
    ship.inert=underway || !pane.hidden || offscreen || ship.classList.contains('docked') || zoom>1.08;
    if(!pane.hidden) anchorWindow();
  }
  function setGoal(z){
    wanted=clamp(z,1,maxZoom);
    minus.disabled=underway || wanted<=1;
    plus.disabled=underway || wanted>=maxZoom;
    reset.disabled=underway;
  }
  function measure(){
    width=viewport.clientWidth;
    height=viewport.clientHeight;
    if (!width) return;
    sea=Math.max(width,2*height);
    compact=width<780;
    plate.style.width=sea+'px';
    ship.style.width=shipSize()+'px';
    if(compact && destination) pane.classList.toggle('above',destination.south);
    if (!underway) frameShip(zoom);
  }
  // A berth is where the ship stops. The offset reserves the opposite side for the story.
  function framing(port){
    if (!port) return [.5,.5];
    const side=port.tx<47 ? 1 : port.tx>54 ? -1 : 0;
    if (compact) return [.5+side*clamp(.245-(width-340)*.0003,.12,.245), port.south ? .70 : .414];
    const anchor=clamp(.47+(width-780)*.00036,.47,.55);
    return [side<0 ? 1-anchor : anchor,port.vertical];
  }
  function frameShip(z){
    const [ax,ay]=framing(destination);
    project(z,width*ax-sx*sea*z/100,height*ay-sy*sea*z/200);
  }
  function animate(ms,token,step,signal){
    return new Promise(resolve=>{
      let last=performance.now(), elapsed=0;
      function frame(now){
        if(token!==run || signal?.aborted) return resolve(false);
        // Absorb a missed paint without jumping several boat lengths on the next frame.
        elapsed+=clamp(now-last,0,45);
        last=now;
        const t=still() || !ms ? 1 : Math.min(elapsed/ms,1);
        step(t);
        if(t===1)resolve(true);
        else requestAnimationFrame(frame);
      }
      frame(last);
    });
  }
  function showNames(show){
    if(plate.classList.contains('unlabelled')===!show) return;
    plate.classList.toggle('unlabelled',!show);
    for (const tag of plate.querySelectorAll('.port')) tag.inert=!show;
  }
  // Manual camera moves are interruptible. A second press starts from the current frame.
  async function changeZoom(scale,point,signal){
    if(underway) return 'The camera is following the ship. Wait for arrival.';
    if(signal?.aborted || !width) return 'Cancelled.';
    const z0=zoom, token=++run;
    setGoal(scale);
    const z1=wanted;
    freeView=Boolean(point) && z1!==1;
    const x0=xOffset/width, y0=yOffset/height;
    const focus=point || (destination && !pane.hidden ? framing(destination) : [.5,.5]);
    const fx=point ? (width*point[0]-xOffset)/(sea*z0) : sx/100;
    const fy=point ? (height*point[1]-yOffset)/(sea*z0) : sy/200;
    const span=Math.min(2300,1100+Math.abs(Math.log(z1/z0))*1080);
    if(z1<1.45 || point) dismiss();
    const done=await animate(span,token,t=>{
      const u=ease(t),z=magnify(z0,z1,u);
      // Interpolate a point in screen space so the target does not slip at a change of scale.
      const x=mix(x0*width+fx*sea*z0,focus[0]*width,u);
      const y=mix(y0*height+fy*sea*z0,focus[1]*height,u);
      project(z,x-fx*sea*z,y-fy*sea*z);
      showNames(zoom<1.09 && pane.hidden);
    },signal);
    if(!done && token===run) setGoal(zoom);
    return done ? 'Map zoom '+Math.round(z1*100)+'%' : 'Cancelled.';
  }
  const adjust=delta=>changeZoom(wanted+delta,freeView ? [.5,.5] : null);
  minus.onclick=()=>adjust(-.5);
  reset.onclick=()=>changeZoom(1);
  plus.onclick=()=>adjust(.5);

  // Vertical gestures still scroll the page at overview scale. Drag or use the keyboard for detail.
  let drag,skipClick=false;
  viewport.addEventListener('pointerdown',e=>{
    skipClick=false;
    if(underway || !e.isPrimary || e.button!==0 || e.target.closest('button,aside') || (zoom===1 && sea<=width)) return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  });
  viewport.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId || underway) return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!panning) {
      if(Math.hypot(dx,dy)<6) return;
      ++run;
      setGoal(zoom);
      drag.startX=xOffset;
      drag.startY=yOffset;
      freeView=panning=skipClick=true;
      viewport.setPointerCapture(e.pointerId);
      viewport.classList.add('dragging');
      dismiss();
    }
    project(zoom,drag.startX+dx,drag.startY+dy);
  });
  function release(){
    panning=false;
    drag=null;
    viewport.classList.remove('dragging');
  }
  for (const event of ['pointerup','pointercancel','lostpointercapture','pointerleave'])
    viewport.addEventListener(event,release);
  viewport.addEventListener('click',e=>{
    if(skipClick && e.detail) {e.preventDefault();e.stopPropagation();skipClick=false;}
  },true);
  viewport.addEventListener('dragstart',e=>e.preventDefault());
  viewport.addEventListener('dblclick',e=>{
    if(e.target.closest('a,button,aside') || underway) return;
    const rect=viewport.getBoundingClientRect();
    if(wanted>=maxZoom) changeZoom(1);
    else changeZoom(wanted+1,[(e.clientX-rect.left)/width,(e.clientY-rect.top)/height]);
  });
  viewport.tabIndex=0;
  viewport.setAttribute('role','region');
  viewport.setAttribute('aria-label','Sailing chart. Use plus and minus to zoom, arrow keys to pan and zero to reset.');
  viewport.addEventListener('keydown',e=>{
    if(underway || e.altKey || e.metaKey || e.ctrlKey || e.target!==viewport) return;
    const directions={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]};
    if(e.key==='+' || e.key==='=') adjust(.5);
    else if(e.key==='-') adjust(-.5);
    else if(e.key==='0') changeZoom(1);
    else if(Object.hasOwn(directions,e.key) && (zoom>1 || sea>width)){
      const [dx,dy]=directions[e.key];
      freeView=true;
      ++run;
      setGoal(zoom);
      dismiss();
      project(zoom,xOffset+dx*72,yOffset+dy*72);
    }else return;
    e.preventDefault();
  });
  const descriptions = {
    'market-shift':['Can a market selloff tell me who needs a website?','index.html#idea/healthcare?map=market-shift'],
    quartermaster:['Who makes the call when the website team disagrees?','index.html#idea/quartermaster?map=quartermaster'],
    'kata-vera':['Two sisters follow a torn map to a goose waiting for a swallow at the bridge.','guided-story.html#books'],
    aeo:['Why did the AI favour a competitor? And how did Bard find a price nobody could see?','guided-story.html#answers'],
    'personal-site':['Three rejected homepages, one tiny boat and the coin that connected them.','guided-story.html#website'],
    dice:['I hated that wolf. Same prompt, same five words. Then came the breakthrough.','guided-story.html#wolf'],
    abm:['I could build a hundred pages. What would we do when company number seven came back?','guided-story.html#visitor'],
    controller:['What if I could reach a thousand actions with one sentence?','expedition.html']
  };
  // Short excerpts from the destination chapters, the field notes and Expedition 01.
  // One per crossing, in reading order across repeat visits.
  const voices={
    'market-shift':[
      'Can you spot that before the brief goes out?',
      'Five on one side, four on the other.',
      'That’s close enough to make me suspicious of my own theory.'
    ],
    quartermaster:[
      'Everyone wants to be the captain.',
      'Picture a marketing team the night before launch.',
      'Sales wants a demo form. Product wants an open tour. The designer has already built both.'
    ],
    'kata-vera':[
      'And up on the snowy hill there’s something pink.',
      'Meet Mingo. His neck is a question mark.',
      'And what did I give them to find? A map.'
    ],
    aeo:[
      'I remember thinking, hang on. Did you even see ours?',
      'And if it sees both of us, why does it pick them?',
      'Give me the question you most want to win. Leave your name out.'
    ],
    'personal-site':[
      'You’re tiny in a big, frightening sea, but you’re brave because you have a goal.',
      'I hate all three directions.',
      'By November the diagram had given way to a little boat under a star.'
    ],
    dice:[
      'Gemini wanted five new words. Absolutely no chance.',
      'I left the prompt vague on purpose.',
      'For me, randomness opens a door to the cosmos.'
    ],
    abm:[
      'Same company. Possibly two different people. What would you put in front of them?',
      'How many of those pages did we actually need to write?',
      'Was it an ad? What did they read? Did they come back?'
    ],
    controller:[
      'How much can I leave unsaid and still land in the right place?',
      'Two gorillas, a hill and a turn to take.',
      'There’s the move. Now tell me whether it was what the player meant.'
    ]
  };
  // Each island has a different skyline. Allow room for the high peaks and the lighthouse.
  const views={
    'market-shift':[2.45,.76],quartermaster:[2.35,.78],'kata-vera':[2.40,.76],
    aeo:[2.55,.55],'personal-site':[2.30,.78],dice:[2.30,.30],abm:[2.35,.30],controller:[2.4,.50]
  };
  const ports=new Map([...stops,['controller','AI as Controller',50,46,50,46]].map(([id,label,x,y,tx,ty],i)=>{
    const [scale,vertical]=views[id];
    return [id,{label,tx,ty,scale,vertical,south:vertical<.4,number:'0'+(i+1)}];
  }));
  const controls=document.createElement('div');
  controls.className='helm';
  controls.innerHTML='<label>Sail to <select aria-label="Sail to an island"></select></label><button type="button">Set course →</button><span class="connection">Manual helm</span>';
  const destinations=controls.querySelector('select');
  for (const [id,p] of ports) destinations.add(new Option(p.label,id));
  destinations.value='aeo';
  chart.insertBefore(controls,nav);
  const pane=document.createElement('aside');
  pane.className='port-window';
  pane.hidden=true;
  pane.setAttribute('aria-label','Ship’s dispatch');
  pane.innerHTML='<button type="button" aria-label="Close dispatch">×</button><div aria-live="polite" aria-atomic="true"><small></small><strong></strong><p></p></div><div class="dock-links"><a>Read the story →</a><a>Field notes ↗</a></div>';
  viewport.append(pane);
  const close=pane.querySelector('button');
  const links=pane.querySelector('.dock-links');
  const progress=document.createElement('i');
  progress.setAttribute('aria-hidden','true');
  pane.append(progress);
  let paneWidth=0,paneHeight=0;
  function sizeWindow(){
    if(pane.hidden)return;
    paneWidth=pane.offsetWidth;
    paneHeight=pane.offsetHeight;
    anchorWindow();
  }
  function anchorWindow(){
    if(!width || !paneWidth)return;
    const gap=ringSize()/2+20;
    let x,y,side;
    if(compact){
      const above=pane.classList.contains('above');
      side=above?'above':'below';
      x=clamp(shipX-paneWidth/2,10,width-paneWidth-10);
      y=above ? shipY-gap-paneHeight : shipY+gap;
      y=clamp(y,above ? 61 : 10,height-paneHeight-10);
      if (underway && ((above && y+paneHeight>shipY-gap+6) || (!above && y<shipY+gap-6))) {
        side=above ? 'below':'above';
        y=clamp(above ? shipY+gap : shipY-gap-paneHeight,10,height-paneHeight-10);
      }
      pane.style.setProperty('--tail',clamp(shipX-x,18,paneWidth-20)+'px');
    } else {
      let left=destination.tx>54;
      if(shipX-gap-paneWidth<16) left=false;
      if(shipX+gap+paneWidth>width-16) left=true;
      side=left?'left':'right';
      x=left ? shipX-gap-paneWidth : shipX+gap;
      y=clamp(shipY-paneHeight/2,left ? 16:66,height-paneHeight-16);
      pane.style.setProperty('--tail',clamp(shipY-y,18,paneHeight-18)+'px');
    }
    if(pane.dataset.side!==side) pane.dataset.side=side;
    pane.style.transform='translate3d('+x+'px,'+y+'px,0)';
  }
  function dismiss(){
    if (pane.hidden) return;
    const restore=pane.contains(document.activeElement);
    pane.hidden=true;
    chart.classList.remove('with-dispatch','in-port');
    cameraBar.classList.remove('east-port');
    if(restore) (lastFocus && !lastFocus.closest('[inert]') ? lastFocus : viewport).focus({preventScroll:true});
  }
  function hide(){
    // Closing the sailing note leaves the vessel under way. Closing an arrival returns to the chart.
    dismiss();
    if(!underway) changeZoom(1);
  }
  close.onclick=hide;
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape' || document.querySelector('dialog[open]') || !width)return;
    if(!pane.hidden || zoom>1)hide();
  });
  function dispatch(label,head,message,end){
    pane.hidden=false;
    pane.classList.toggle('en-route',!end);
    chart.classList.add('with-dispatch');
    pane.querySelector('small').textContent=label;
    pane.querySelector('strong').textContent=head;
    pane.querySelector('p').textContent=message;
    links.hidden=!end;
    sizeWindow();
    if(!still()){
      for(const animation of pane.getAnimations()) animation.cancel();
      pane.animate([{opacity:0,clipPath:'inset(-26px -26px 22% -26px)'},{opacity:1,clipPath:'inset(-26px)'}],{duration:end?560:360,easing:'cubic-bezier(.18,.72,.25,1)'});
    }
  }
  async function revealChart(){
    const sky=document.querySelector('.sky-dialog[open]');
    if(sky) await sky.returnToSea();
    document.querySelector('.specimen[open]')?.close();
    if(document.getElementById('browse') && !chart.offsetWidth) location.hash='explore';
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    if(!chart.offsetWidth) return;
    if(!width) measure();
    const rect=viewport.getBoundingClientRect();
    const top=document.querySelector('.atlas-modebar')?.getBoundingClientRect().height ? 140 : 0;
    if(rect.top<top || rect.bottom>innerHeight) {
      const y=Math.max(top,(innerHeight+top-height)/2);
      window.scrollBy({top:rect.top-y,behavior:still()?'instant':'smooth'});
    }
  }
  const curve=(x,y)=>{
    const dx=x-sx,dy=y-sy;
    // Bend the route toward open water without retracing the centre for nearby islands.
    const bend=Math.min(.68,Math.hypot(dx,dy/2)/43);
    const midX=mix((sx+x)/2,50,bend),midY=mix((sy+y)/2,46,bend);
    return 'M'+sx*10+' '+sy*5+' Q'+midX*10+' '+(midY*5-Math.min(28,Math.abs(dx)))+' '+x*10+' '+y*5;
  };
  async function sail(id,who,signal,origin){
    if(!ports.has(id)) throw new Error('Choose a destination on the Atlas.');
    if(signal?.aborted) return 'Cancelled.';
    const token=++run;
    chart.dispatchEvent(new CustomEvent('departure',{detail:{id,who}}));
    await revealChart();
    if(token!==run) return 'Superseded by a new course.';
    if(signal?.aborted || !width){dismiss();finish();return 'Cancelled.';}
    release();
    const previous=destination;
    const previousWest=ship.classList.contains('west');
    const previousFree=freeView;
    freeView=false;
    lastFocus=origin;
    destination=ports.get(id);
    const {label,tx,ty}=destination;
    const [body,url]=descriptions[id];
    destinations.value=id;
    underway=true;
    setGoal(zoom);
    showNames(false);
    ship.classList.add('travelling');
    cameraBar.classList.toggle('east-port',tx>54);
    chart.classList.remove('in-port');
    ship.classList.toggle('west',tx<sx);
    const x0=sx,y0=sy,z0=zoom,ax0=shipX/width,ay0=shipY/height;
    const offChart=ax0<0 || ax0>1 || ay0<0 || ay0>1;
    if(offChart) dismiss();
    const path=curve(tx,ty);
    trail(path);
    const len=course.getTotalLength();
    const lines=voices[id];
    const cursor=Number.parseInt(get('excerpt.'+id),10);
    const choice=Number.isInteger(cursor) && cursor>=0 ? cursor%lines.length : 0;
    const excerpt='“'+lines[choice]+'”';
    const invite=()=>dispatch('Sailing to '+label,excerpt,'',false);
    const readingTime=1300+lines[choice].split(' ').length*330;
    const length=Math.max(readingTime,len<1 ? 4500 : Math.min(7700,5050+len*4.5));
    const pullBack=z0>1.2 && len>12;
    pane.classList.toggle('above',destination.south);
    progress.style.transform='scaleX(0)';
    if(!offChart) invite();
    const lead=offChart ? 1250 : 0;
    let waiting=offChart;
    const done=await animate(length+lead,token,elapsed=>{
      const ms=elapsed*(length+lead);
      if(ms<lead){
        const pan=ease(ms/lead);
        project(z0,width*mix(ax0,.5,pan)-sx*sea*z0/100,height*mix(ay0,.5,pan)-sy*sea*z0/200);
        return;
      }
      if(waiting){
        invite();
        waiting=false;
      }
      const t=clamp((ms-lead)/length,0,1);
      const u=ease((t-(pullBack ? .08 : 0))/(pullBack ? .82 : .91));
      departure=t/.22;
      const pt=course.getPointAtLength(len*u);
      sx=t===1 ? tx : pt.x/10;
      sy=t===1 ? ty : pt.y/5;
      const [ax,ay]=framing(destination);
      const arrival=compact ? clamp(1.68+(width-360)/460,1.65,destination.scale) : destination.scale;
      // Ease through the crossing first. Finish with a sustained optical push toward land.
      const cruise=pullBack ? 1.17 : z0;
      const approach=ease((t-(pullBack ? .34 : .08))/(pullBack ? .66 : .92));
      const scale=pullBack && t<.32 ? magnify(z0,cruise,ease(t/.32)) : magnify(cruise,arrival,approach);
      const follow=ease(t/.93);
      const px=mix(offChart ? .5 : ax0,ax,follow);
      const py=mix(offChart ? .5 : ay0,ay,follow);
      project(scale,width*px-sx*sea*scale/100,height*py-sy*sea*scale/200);
      progress.style.transform='scaleX('+t+')';
    },signal);
    if(token!==run) return 'Superseded by a new course.';
    if(!done){
      sx=x0;sy=y0;
      destination=previous;
      departure=0;
      ship.classList.toggle('west',previousWest);
      freeView=previousFree;
      dismiss();
      underway=false;
      project(z0,ax0*width-x0*sea*z0/100,ay0*height-y0*sea*z0/200);
      finish();home();
      return 'Cancelled.';
    }
    ship.classList.toggle('docked',id!=='controller');
    finish();
    if(id!=='controller') {
      read.add(id);save('visited',[...read].join(','));
      for(const a of chart.querySelectorAll('.port')) if(a.hash==='#map/'+id)a.classList.add('visited');
    }
    links.children[0].href=new URL(url,base);
    links.children[1].hidden=id==='controller';
    links.children[1].href=new URL('index.html#map/'+id,base);
    if(!pane.hidden){
      const place=id==='controller' ? 'Expedition 01' : 'Island '+destination.number;
      dispatch(place+'  /  '+(who==='WebMCP' ? 'WebMCP' : 'Arrived'),label,body,true);
      save('excerpt.'+id,(choice+1)%lines.length);
      if(origin && (document.activeElement===origin || document.activeElement===document.body)) links.children[0].focus({preventScroll:true});
    } else {
      changeZoom(1);
    }
    if(desk) chart.dispatchEvent(new CustomEvent('landfall',{detail:label}));
    if(chart.hasAttribute('data-lab')){
      chart.dispatchEvent(new CustomEvent('crossing',{detail:{id,who,label,url,excerpt}}));
    }
    return 'Arrived at '+label+'. '+body;
  }
  function finish(){
    departure=0;
    underway=false;
    setGoal(zoom);
    ship.classList.remove('travelling');
    chart.classList.toggle('in-port',!pane.hidden);
    showNames(zoom<1.09 && pane.hidden);
  }
  new ResizeObserver(measure).observe(viewport);
  new ResizeObserver(sizeWindow).observe(pane);
  measure();
  setGoal(1);
  if (desk) chart.addEventListener('log', event => {
    if (underway) return;
    ++run;
    dismiss();
    destination=null;
    freeView=false;
    const track = [[39,42],[41,36],[54,39],[60,47],[55,57],[45,53],[39,48]];
    const step = event.detail % track.length;
    const points = track.slice(0,step+1);
    if(event.detail >= track.length) points.unshift(track.at(-1));
    [sx,sy] = track[step];
    ship.classList.remove('docked','west');
    plate.querySelector('.past').setAttribute('d','M'+points.map(([x,y])=>[x*10,y*5].join(' ')).join(' L'));
    setGoal(1);frameShip(1);showNames(true);home();
  });
  const setCourse=controls.querySelector('button');
  setCourse.onclick=()=>sail(destinations.value,'Manual helm',null,setCourse);
  const demo=document.getElementById('run-example');
  if(demo)demo.onclick=()=>{
    if(ports.has(demo.dataset.port))sail(demo.dataset.port,'Charted example',null,demo);
  };
  window.addEventListener('hashchange',()=>{
    if(chart.offsetWidth) return;
    ++run;
    dismiss();
    zoom=1;
    finish();
  });
  const context = document.modelContext || navigator.modelContext;
  async function register() {
    if(!context?.registerTool)return;
    const names=Array.from(ports,([id,p])=>id+' = '+p.label+' ('+descriptions[id][0]+')').join(' | ');
    await context.registerTool({
      name:'atlas_sail',
      description:'Move the ship on this Digital Atlas map to a named destination and open its story window. Pass a destination ID. '+names,
      inputSchema:{type:'object',properties:{destination:{type:'string',enum:[...ports.keys()]}},required:['destination'],additionalProperties:false},
      annotations:{readOnlyHint:false,consequentialHint:false},
      execute:async ({destination},options={})=>{
        const result=await sail(destination,'WebMCP',options?.signal);
        return {content:[{type:'text',text:result}]};
      }
    });
    await context.registerTool({
      name:'atlas_zoom',
      description:'Zoom the Digital Atlas camera around the ship. Use 1 for the full chart and up to 3.5 for a close view.',
      inputSchema:{type:'object',properties:{scale:{type:'number',minimum:1,maximum:maxZoom}},required:['scale'],additionalProperties:false},
      annotations:{readOnlyHint:false,consequentialHint:false},
      execute:async ({scale},options={})=>{
        if(!Number.isFinite(scale) || scale<1 || scale>maxZoom) throw new Error('Choose a zoom from 1 to 3.5.');
        await revealChart();
        return {content:[{type:'text',text:await changeZoom(scale,null,options.signal)}]};
      }
    });
    controls.querySelector('.connection').textContent='WebMCP ready';
  }
  register().catch(()=>{controls.querySelector('.connection').textContent='Manual helm';});
})();
