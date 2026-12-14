// The Atlas sky. Cassiopeia and nine imagined constellations from the stories.
(() => {
  const chart=document.querySelector('[data-ocean]');
  if(!chart)return;
  const base=new URL('.',document.currentScript.src);
  const sky=[
    ['cassiopeia','Cassiopeia','Five words','Five stars, one for each word in the shuffle. I first recognised this shape in a drawing for a coin. Turn it over and the compass takes you to the website.','guided-story.html#coin',-1,[[32,81],[123,168],[240,103],[339,157],[437,29]]],
    ['killick','Killick','The badger','In our little crew of AI agents, Killick carries a brass coin engraved with a giving hand. The badger kept the books together as the stories grew.','guided-story.html#crew',0,[[56,329],[166,197],[263,233],[363,212],[453,288]]],
    ['metis','Metis','The owl','Metis carries an astrolabe. From a game log to the draft that put it beside a card draw, you can follow the owl’s trail across this map.','index.html#idea/trust?map=dice',1,[[34,128],[155,174],[259,237],[379,174],[472,126]]],
    ['giraffe','The giraffe','Vera’s protector','The giraffe can see over five windmills. Vera can see the little door right under the bell. This time it’s the giraffe who asks for help.','guided-story.html#little-door',2,[[146,65],[189,94],[244,143],[265,229],[331,241],[351,438]]],
    ['mila','Mila','The camel','Kata and Vera’s friend leaves little moons in the snow. When the two halves of the map come together, Mila recognises the bridge.','guided-story.html#two-halves',3,[[72,394],[124,210],[231,111],[325,202],[365,104],[447,106]]],
    ['mingo','Mingo','The flamingo','Kata’s friend stands on one leg when he’s scared. He’s very good at making an entrance. Asking for help takes a little longer.','guided-story.html#windmills',4,[[180,98],[226,54],[245,104],[172,174],[255,215],[259,427]]],
    ['goose','The goose','The promise','Every autumn she brings acorns to the bridge. This year the cold came early. Lasta had already gone. The old white goose came anyway.','guided-story.html#bridge',6,[[85,328],[212,241],[336,266],[327,142],[354,79]]],
    ['lasta','Lasta','The swallow','A feather, a scrap of paper and a bell that rang twice. What if Lasta left them there so her friend would know she hadn’t forgotten?','guided-story.html#bridge',7,[[301,44],[172,176],[106,256],[227,299],[417,115],[300,338],[396,453]]],
    ['peacock','The peacock','The Queen’s guard','One perfect rose behind a fence. One peacock to guard it. Down the hill, Vera’s giraffe is growing a garden anyone can walk into.','guided-story.html#garden',8,[[68,243],[136,110],[259,63],[369,102],[444,241],[265,204],[253,355]]],
    ['pip','Pip','The hedgehog','Find the little hedgehog in Vera’s garden. Look at Pip’s face, then look at the badger pointing out of the picture. Where do you think he’s sending everyone?','vera-garden.jpg',5,[[96,293],[169,219],[258,157],[358,176],[426,261],[385,338]]]
  ];
  const bellStory=['bell','The bell','Two rings','The wind dies. So Mingo hangs upside down from the beam and swings his neck. The old goose hears the bell all the way down at the bridge.','guided-story.html#bridge'];
  const trigger=document.createElement('button');
  trigger.className='look-up';
  trigger.type='button';
  trigger.textContent='✦ Look up';
  trigger.setAttribute('aria-haspopup','dialog');
  const bar=document.querySelector('.almanac');
  bar.insertBefore(trigger,bar.querySelector('[data-night]'));
  const dialog=document.createElement('dialog');
  dialog.className='sky-dialog';
  dialog.setAttribute('aria-label','The sky above the Atlas');
  dialog.innerHTML=`
    <div class="night-air" aria-hidden="true"><div class="starlight"></div><div class="sky-haze"></div></div>
    <div class="sky-scroll"><div class="star-sheet">
      <div class="sky-top"><span>✦ &nbsp; The sky above the Atlas</span><button class="lower" type="button" autofocus>Back to sea ↓</button></div>
      <div class="sky-field">
        <div class="star-groups" role="group" aria-label="New World zodiac">
          <svg class="astrolabe" aria-hidden="true" viewBox="-500 -500 1000 1000">
            <defs>
              <!-- Convert the warm strokes into a transparent engraving before any glow is applied. -->
              <filter id="starlit-ink" color-interpolation-filters="sRGB">
                <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  3 2 -0.8 0 -0.34"/>
              </filter>
            </defs>
            <circle r="485"/><circle r="476"/><circle r="455"/>
            <circle class="orbit" r="324" stroke-dasharray="1.3 9"/>
            <circle r="194"/><circle r="184" stroke-dasharray="2 5"/>
            <g class="graduations"></g>
            <g class="bell-path">
              <path class="span" pathLength="1" d="M-241 -200C-358 -272 -232 -445 0 -423C232 -445 358 -272 241 -200"/>
              <path class="echo" pathLength="1" d="M-241 -200C-358 -272 -232 -445 0 -423C232 -445 358 -272 241 -200"/>
              <circle cx="-241" cy="-200" r="4"/><circle cx="241" cy="-200" r="4"/>
            </g>
          </svg>
          <button type="button" class="windmill-bell" aria-label="Ring the windmill bell twice with sound" aria-pressed="false">
            <i aria-hidden="true"></i>
          </button>
        </div>
        <div class="sky-reading">
          <div class="sky-intro"><h2>New World<br><em>Zodiac</em></h2><p>Pick a constellation to read its story.</p></div>
          <div class="legend" aria-live="polite" aria-atomic="true" hidden>
            <small></small><h2></h2><div class="five-words" hidden></div><p></p><a>Follow the story ↗</a>
          </div>
        </div>
      </div>
    </div></div>
    <div class="star-trails" aria-hidden="true"></div>`;
  document.body.append(dialog);
  const groups=dialog.querySelector('.star-groups');
  const bell=dialog.querySelector('.windmill-bell');
  const legend=dialog.querySelector('.legend');
  const intro=dialog.querySelector('.sky-intro');
  const scroll=dialog.querySelector('.sky-scroll');
  const trails=dialog.querySelector('.star-trails');
  const viewport=chart.querySelector('.viewport');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const still=()=>reduced.matches || chart.classList.contains('still');
  const words=['blessing','Wolf','roof','katarina','vera'];
  legend.querySelector('.five-words').textContent=words.join(' · ');

  // Independent ticks, house boundaries and bearings scale with the chart.
  let ticks='';
  for(let angle=0;angle<360;angle+=2){
    const boundary=angle%40===0;
    const length=angle%10 ? 6 : angle%20 ? 11 : 17;
    ticks+='<g transform="rotate('+angle+')"><path d="M0 -476v'+length+'"/>';
    if(boundary && angle) ticks+='<path class="ray" d="M0 -194V-453"/><circle r="3" cy="-194"/>';
    if(angle%20===0 && angle) ticks+='<path class="wind-star" d="M0-499L4-478L12-474L4-470L0-449L-4-470L-12-474L-4-478Z"/>';
    ticks+='</g>';
  }
  groups.querySelector('.graduations').innerHTML=ticks;
  let seed=59;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const space=dialog.querySelector('.starlight');
  const glints=[];
  for(let i=0;i<440;i++) glints.push((rand()*100).toFixed(2)+'vw '+(rand()*100).toFixed(2)+'vh 0 '+(rand()*1.1-.4).toFixed(1)+'px rgba(246,230,190,'+(.22+rand()*.72)+')');
  space.style.boxShadow=glints.join(',');

  let passage=null;
  const buttons=[];
  function select(index, bringIntoView=false){
    for(const [i,button] of buttons.entries()){
      button.classList.remove('past-hover');
      button.setAttribute('aria-pressed',String(index===i));
    }
    bell.setAttribute('aria-pressed',String(index===sky.length));
    const key=index===sky.length ? 'bell' : sky[index]?.[0];
    groups.classList.toggle('promise',['bell','goose','lasta'].includes(key));
    if(key!=='bell')groups.classList.remove('ringing');
    intro.hidden=index>=0;
    legend.hidden=!intro.hidden;
    if(index<0)return;
    const [id,name,role,story,link]=sky[index] || bellStory;
    legend.querySelector('a').textContent=link.endsWith('#bridge')?'Go to the bridge ↗':id==='peacock'?'Visit the garden ↗':'Follow the story ↗';
    legend.querySelector('small').textContent=role;
    legend.querySelector('h2').textContent=name;
    legend.querySelector('.five-words').hidden=index!==0;
    legend.querySelector('p').textContent=story;
    legend.querySelector('a').href=new URL(link,base);
    if(!passage && !still())legend.animate([{opacity:.25},{opacity:1}],{duration:420,easing:'ease-out'});
    if(bringIntoView && dialog.open && scroll.scrollHeight>scroll.clientHeight)
      legend.scrollIntoView({block:'nearest',behavior:still()?'instant':'smooth'});
    return name+' · '+role+'. '+story;
  }
  for(const [i,[id,name,role,,,cell,points]] of sky.entries()){
    const b=document.createElement('button');
    b.type='button';b.className='star-group';b.dataset.id=id;
    b.setAttribute('aria-label',name+' · '+role);
    // Clockwise from the bell. The two birds face each other across the top.
    const angle=(-70+40*['metis','lasta','giraffe','mila','peacock','mingo','pip','goose','killick'].indexOf(id))*Math.PI/180;
    const radius=i===0 ? 0 : 32.4;
    b.style.left=(50+radius*Math.cos(angle))+'%';
    b.style.top=(50+radius*Math.sin(angle))+'%';
    const box=cell===-1?'0 0 470 202':'0 0 512 512';
    const nodes=points.map(([x,y],j)=>'<g transform="translate('+x+' '+y+')"><circle r="'+(cell===-1?5:7)+'"/><path d="M0 -17 L2 -2 14 0 2 2 0 17 -2 2 -14 0 -2 -2Z"/>'+(cell===-1?'<text y="33" text-anchor="middle">'+words[j]+'</text>':'')+'</g>').join('');
    b.innerHTML='<span class="orb"><i></i><svg viewBox="'+box+'" aria-hidden="true"><polyline pathLength="1" points="'+points.map(p=>p.join(',')).join(' ')+'"/>'+nodes+'</svg></span><span class="star-name">'+name+'</span>';
    if(cell>=6){
      b.classList.add('bird');
      b.querySelector('i').style.backgroundPosition=((cell-6)%2)*100+'% '+Math.floor((cell-6)/2)*100+'%';
    }else if(cell>=0)b.querySelector('i').style.backgroundPosition=(cell%3)*50+'% '+Math.floor(cell/3)*100+'%';
    b.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse' || e.buttons || passage)return;
      b.classList.remove('past-hover');
      if(b.getAttribute('aria-pressed')!=='true')select(i);
    });
    b.addEventListener('pointerleave',e=>{
      if(e.pointerType==='mouse' && !passage && !b.matches(':focus-visible'))b.classList.add('past-hover');
    });
    b.addEventListener('focus',()=>select(i));
    b.onclick=()=>select(i,true);
    groups.append(b);
    buttons.push(b);
  }

  // A human press sounds the bell. WebMCP and pointer previews stay silent.
  let chimes;
  function ring(audible){
    groups.classList.remove('ringing');
    void groups.offsetWidth;
    groups.classList.add('ringing');
    if(!audible || !window.AudioContext)return;
    try{
      chimes ??= new AudioContext();
      if(chimes.state==='suspended')chimes.resume().catch(()=>{});
      const start=chimes.currentTime+.025;
      for(const t of [start,start+1.15]){
        for(const [hz,level,decay] of [[523.25,.044,2.7],[1046.5,.016,1.8],[1251,.008,1.15],[1578,.005,.6]]){
          const wave=chimes.createOscillator(),gain=chimes.createGain();
          wave.frequency.value=hz;
          gain.gain.setValueAtTime(0,t);
          gain.gain.linearRampToValueAtTime(level,t+.014);
          gain.gain.exponentialRampToValueAtTime(.00001,t+decay);
          wave.connect(gain).connect(chimes.destination);
          wave.start(t);
          wave.stop(t+decay+.03);
        }
      }
    }catch{/* The visible double ring works even with audio disabled. */}
  }
  bell.addEventListener('focus',()=>select(sky.length));
  bell.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse' && !passage && bell.getAttribute('aria-pressed')!=='true')select(sky.length);
  });
  bell.addEventListener('click',()=>{
    select(sky.length,true);
    ring(true);
  });

  // Every layer shares a clock. Reversing it during the ascent picks up at the exact frame.
  const duration=3000;
  function skyMotion(){
    const animations=[];
    const add=(el,frames)=>{
      const a=el.animate(frames,{duration,fill:'both'});
      a.pause();
      animations.push(a);
    };
    const reveal=(el,start,end,from,to)=>add(el,[
      {...from,offset:start,easing:'cubic-bezier(.38,0,.19,1)'},{...to,offset:end}
    ]);
    // Explicit holds prevent the browser from interpolating back to the underlying styles.
    const fade=(el,start,end,from='none')=>add(el,[
      {opacity:0,transform:from,offset:0},
      {opacity:0,transform:from,offset:start,easing:'cubic-bezier(.32,0,.18,1)'},
      {opacity:1,transform:'none',offset:end},{opacity:1,transform:'none',offset:1}
    ]);
    const ship=chart.querySelector('.bearing').getBoundingClientRect();
    const map=viewport.getBoundingClientRect();
    const atSea=ship.width && ship.left+ship.width/2>map.left && ship.right-ship.width/2<map.right;
    const x0=atSea ? ship.left+ship.width/2 : innerWidth/2;
    const y0=atSea && ship.top>0 && ship.bottom<innerHeight ? ship.top+ship.height/2 : innerHeight*.77;
    const stars=[...buttons[0].querySelectorAll('circle')].map(c=>c.getBoundingClientRect());
    reveal(viewport,0,1,{transform:'none'},{transform:'translateY(14vh) scale(.93)'});
    fade(dialog.querySelector('.night-air'),.025,.62);
    fade(space,.10,.68,'translateY(-22vh) scale(.94)');
    fade(dialog.querySelector('.sky-haze'),.10,.80,'translateY(-26vh) scale(.7)');
    fade(groups,.23,.50);
    fade(groups.querySelector('.astrolabe'),.30,.91,'translateY(-7vh) scale(.84) rotate(-13deg)');
    fade(dialog.querySelector('.sky-top'),.24,.68,'translateY(-10px)');
    fade(dialog.querySelector('.sky-reading'),.60,1,'translateY(16px)');
    fade(bell,.56,.94,'translateY(-14px)');
    for(const [i,b] of buttons.entries()){
      const start=.47+.021*((i+3)%9);
      if(i) fade(b.querySelector('.orb'),start,start+.34,'translateY(-26px) scale(.86)');
      else fade(b.querySelector('.orb'),.52,.74);
      if(b.getAttribute('aria-pressed')==='true' && !b.classList.contains('past-hover'))fade(b.querySelector('.star-name'),.72,.94);
    }
    const line=buttons[0].querySelector('polyline');
    add(line,[{strokeDashoffset:1,offset:0},{strokeDashoffset:1,offset:.52},{strokeDashoffset:0,offset:.85},{strokeDashoffset:0,offset:1}]);
    const light=type=>{
      const el=document.createElement('i');
      el.className=type;
      trails.append(el);
      return el;
    };
    const pos=(x,y,s)=>'translate3d('+x+'px,'+y+'px,0) scale('+s+')';
    add(light('halo'),[0,.18,.48,1].map((offset,i)=>({offset,opacity:[0,1,0,0][i],transform:pos(x0,y0,[.15,.78,1.7,1.7][i])})));
    // The five lights at the masthead end at the five real SVG star positions.
    stars.forEach((star,j)=>{
      const x1=star.left+star.width/2, y1=star.top+star.height/2;
      const arc=Math.min(innerHeight*.22,innerWidth*.19);
      for(let tail=0;tail<5;tail++){
        const frames=[{offset:0,opacity:0,transform:pos(x0,y0,0)}];
        for(let k=0;k<=32;k++){
          const t=k/32, u=t*t*(3-2*t), lift=Math.sin(Math.PI*t);
          const x=x0+(x1-x0)*u+arc*(j-2)*.46*lift;
          const y=y0+(y1-y0)*u-arc*lift*(1.1-.12*Math.abs(j-2));
          const size=(tail ? .44-tail*.065 : .72+.34*lift);
          const opacity=Math.min(1,t*5,(1-t)*7)*(tail ? .65 : 1);
          frames.push({offset:.055+j*.026+tail*.013+t*.62,opacity,transform:pos(x,y,size)});
        }
        frames.push({offset:1,opacity:0,transform:pos(x1,y1,0)});
        add(light(tail?'dust':'spark'),frames);
      }
    });
    return animations;
  }
  function clearMotion(){
    const old=passage;
    passage=null;
    if(old)for(const a of old.animations)a.cancel();
    trails.replaceChildren();
    dialog.classList.remove('moving');
  }
  function travel(up){
    if(passage?.up===up)return passage.done;
    if(still() || !dialog.animate){
      clearMotion();
      if(!up)dialog.close();
      return Promise.resolve();
    }
    const reversing=Boolean(passage);
    dialog.classList.add('moving');
    const animations=passage?.animations || skyMotion();
    const time=reversing ? animations[0].currentTime : (up ? 0 : duration);
    const journey={up,animations};
    passage=journey;
    for(const a of animations){
      a.currentTime=time;
      a.playbackRate=up ? 1 : -1.18;
      a.play();
    }
    journey.done=Promise.all(animations.map(a=>a.finished)).catch(()=>{}).then(()=>{
      if(passage!==journey)return;
      clearMotion();
      if(!up)dialog.close();
    });
    return journey.done;
  }
  async function look(id){
    if(id==='sea'){
      if(dialog.open)await travel(false);
      return dialog.open?'Still among the stars.':'Back at sea.';
    }
    const i=id==null ? -1 : id==='bell' ? sky.length : sky.findIndex(s=>s[0]===id);
    if(id!=null && i<0)throw new Error('Unknown constellation.');
    const opening=!dialog.open;
    const answer=select(i);
    if(opening){
      document.querySelector('.specimen[open]')?.close();
      dialog.showModal();
      scroll.scrollTop=0;
    }
    if(opening || passage)await travel(true);
    if(dialog.open && id==='bell' && bell.getAttribute('aria-pressed')==='true')ring(false);
    return dialog.open ? answer : 'Back at sea.';
  }
  dialog.returnToSea=()=>look('sea');
  dialog.querySelector('.lower').onclick=dialog.returnToSea;
  dialog.addEventListener('cancel',e=>{e.preventDefault();dialog.returnToSea();});
  legend.querySelector('a').addEventListener('click',e=>{
    if(!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey)dialog.close();
  });
  trigger.onclick=()=>look();
  if(location.hash==='#sky'){
    const star=new URLSearchParams(location.search).get('star');
    look(star==='bell'||sky.some(entry=>entry[0]===star) ? star : null);
  }
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#sky')look();
    else if(dialog.open)dialog.returnToSea();
  });
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    clearMotion();
    groups.classList.remove('ringing');
    if(chimes){chimes.close().catch(()=>{});chimes=null;}
    if(location.hash==='#sky'){
      const back=new URL(location.href);
      back.searchParams.delete('star');
      back.hash='explore';
      history.replaceState(history.state,'',back);
    }
  });
  reduced.addEventListener('change',()=>{
    if(reduced.matches && passage)for(const a of passage.animations)a.finish();
  });
  const context=document.modelContext||navigator.modelContext;
  if(context?.registerTool) {
    (async()=>context.registerTool({
      name:'atlas_sky',description:'Open the constellation window and illuminate one of ten constellations, trace the bell story silently, or return to sea. Choose Killick, Metis, the giraffe, Mila, Mingo, Pip, the goose, Lasta, the peacock, Cassiopeia or bell.',
      inputSchema:{type:'object',properties:{constellation:{type:'string',enum:[...sky.map(x=>x[0]),'bell','sea']}},required:['constellation'],additionalProperties:false},
      annotations:{readOnlyHint:false,consequentialHint:false},
      execute:async ({constellation})=>({content:[{type:'text',text:await look(constellation)}]})
    }))().catch(()=>{ /* The illustrated sky remains usable by hand. */ });
  }
})();
