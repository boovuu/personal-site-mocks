// Each new engraving represents a find. Originals and reconstructed evidence are labelled separately.
(() => {
  const objects = {
    glass:[0,'The spyglass','The Atlas','I kept reaching for a way to see two things at once. The question right in front of me, and all the other places it might lead.','Follow the first route','guided-story.html#inventure'],
    boat:[3,'The first crossing','The Atlas','A boat from the homepage finally got a place to go. Each island has its own set of questions. The space in between is still up for grabs.','Visit the islands','index.html#explore'],
    deck:[1,'The shuffle','D.I.C.E.','I wanted a way to cut the deck in a chat. Gemini suggested five words from the room. You can read how the idea changed, one objection at a time.','Read the exchange','dice-origin.txt'],
    wolf:['dice-wolf-original.webp','The literal wolf','Original Gemini image','Three of the five words turned up in the picture. There went my test of randomness.','See the test','guided-story.html#wolf-test'],
    stone:['dice-stone-study.webp','The fracture','Later illustration of the second prompt','Same prompt, same five words. I changed what the words were allowed to do. Gemini came back with a crack in white stone. This image was drawn later from that description.','Read the prompt history','dice-origin.txt'],
    seed:['guided-assets/shuffle.svg','Five stars','A drawing for the story','A personal mark of five dots became a constellation. Later, each star stood for a word in the shuffle.','Turn the coin','guided-story.html#turn-coin'],
    brass:[2,'The bearing','The Reckoning Coin','North is easy to find on a compass. The interesting decision was where to point the needle. Ours settled just east of north, at 022.5°.','Cross to the website','index.html#map/dice?at=dice-coin&stage=bearing'],
    trio:['site-editions/v3-privateer-registry.jpg','The registry','Rejected homepage 03','I liked the idea of a privateer. I hated the homepage. You can open the proposal and turn on its design notes.','Inspect the rejected draft','site-editions/v3-privateer-registry.html'],
    sky:['../assets/cinematic-sea.png','One guiding star','The original sea image','The smaller the sailboat, the more I felt what it took to head out there.','Open the night draft','site-editions/v10-night-canon.html'],
    dots:['site-editions/petar-dotted-sailboat.png','Petar’s sea','A study in dots and crosses','Look at how little ink Petar needs for a sail. Now look at the weight of those clouds.','See it up close','site-editions/petar-dotted-sailboat.png'],
    price:[4,'The invisible price','19 July 2023 · Reconstruction','A pricing table was out of sight but still in the page source. Bard surfaced outdated pricing. We removed the table. This sketch shows the mechanism, with no customer numbers or original markup.','Follow the incident','guided-story.html#hidden-table'],
    blind:[5,'The blank questionnaire','Reconstructed example','Which tools would help a legal team follow a contract from first draft to renewal? Who comes up first? Which sources back up the recommendation? Try again without giving the model a single vendor name.','See why I took the names out','guided-story.html#blind-questions'],
    links:[6,'A chain of references','A research lead','Who is linking to that page? Are they a name I recognise in this field? Would the link make sense to the person asking? This was a trail I could follow, not proof of how the answer was ranked.','Explore the dated records','aeo.html#inventory'],
    lens:[7,'The account view','ABM · 12 November','I wanted the whole path on one screen. How did they get here? What did they read? Who on our side knows them? What evidence joins those visits?','Look over my shoulder','index.html#idea/abm-account?map=abm'],
    offer:[8,'The invitation','ABM · Working model','I only get to interrupt this person once. Do I have something better to offer than a button to talk to sales?','Try an offer','index.html#idea/abm-offer?map=abm'],
    log:[9,'Two visits, one account','ABM · Fictional walk-through','Follow Northline through the site. Then switch sides and see what sales would know. Watch what changes after the second visit.','Step through Northline','index.html#idea/abm-return?map=abm'],
    bucket:[10,'The bucket of 1,000','AI as Controller · Concept','A thousand is the size of the idea. The working test needs only a handful of actions that the agent can choose between.','Inspect one translation','expedition.html#translation'],
    match:[11,'A turn in Banana Wars','AI as Controller · Match record','Match bw-d7864563b4db. Action metis-84f4f7e1. Recorded outcome “impact”. I can check a specific move against the game’s account of it. The record alone can’t tell me what the player intended.','Read the game note','index.html#idea/banana-wars?map=dice'],
    book:[9,'The character notebook','NotebookLM · Study in progress','I’m collecting how game characters are made. The question I want to bring back to the controls is how a character shows you what it understood before it acts.','Read the design question','expedition.html#characters'],
    brothers:[6,'Four Brothers','An evaluation principle','Build the strongest case for it. Argue against it. Check the evidence. Make a call. I want each brother to do one job before they compare notes.','See the four questions','expedition.html#brothers'],
    market:[7,'Sixty companies','Market signals','Thirty healthtech companies. Thirty in cybersecurity. Five signs of website activity on one side, four on the other. How many would hire outside help? I don’t know yet.','Inspect the comparison','index.html#idea/healthcare?map=market-shift'],
    ledger:[9,'The quartermaster’s ledger','Writing for buyers','When a website team disagrees, who can make the decision? I went looking for an answer on a pirate ship.','Read the connection','index.html#idea/quartermaster?map=quartermaster'],
    bird:['kata-bird.jpg','Kata’s bird','Story illustration','Before the two stories met, there was a bird.','Open the illustration','kata-bird.jpg'],
    garden:['vera-garden.jpg','Vera’s garden','Story illustration','And there was a garden. The two paths meet in The Bell That Rang Twice.','Read about the book','index.html#idea/kata-vera?map=kata-vera']
  };
  const sets = {opening:['glass','boat'],dice:['deck','wolf','stone'],coin:['seed','brass'],website:['trio','sky','dots'],aeo:['price','blind','links'],abm:['lens','offer','log'],controller:['bucket','match','book','brothers'],books:['bird','garden'],world:['market','ledger','bird','garden']};
  const dialog=document.createElement('dialog');
  dialog.className='specimen';
  dialog.setAttribute('aria-labelledby','object-name');
  dialog.innerHTML='<button type="button" aria-label="Close artifact">Close ×</button><figure></figure><div><small></small><h2 id="object-name"></h2><p></p><details hidden><summary>Lift the page and inspect the code</summary><pre>&lt;table hidden&gt;\n  &lt;tr&gt;&lt;td&gt;Old plan&lt;/td&gt;\n  &lt;td&gt;Old price&lt;/td&gt;&lt;/tr&gt;\n&lt;/table&gt;</pre></details><a></a></div>';
  document.body.append(dialog);
  const close=()=>dialog.close();
  dialog.querySelector('button').onclick=close;
  dialog.querySelector('a').onclick=close;
  dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover'))close();};
  const stamp = (ref) => {
    const mark=document.createElement('i');
    mark.setAttribute('aria-hidden','true');
    mark.className='relic';
    if(typeof ref==='number') {
      mark.style.backgroundPosition=(ref%4)*100/3+'% '+Math.floor(ref/4)*50+'%';
    } else {
      mark.style.backgroundImage='url("'+ref+'")';
      mark.classList.add('from-file');
    }
    return mark;
  };
  function open(id){
    const [art,title,type,body,cta,url]=objects[id];
    dialog.querySelector('figure').replaceChildren(stamp(art));
    dialog.querySelector('h2').textContent=title;
    dialog.querySelector('small').textContent=type+(typeof art==='number'?' · New engraving':'');
    dialog.querySelector('p').textContent=body;
    dialog.querySelector('details').hidden=id!=='price';
    dialog.querySelector('details').open=false;
    const a=dialog.querySelector('a'); a.href=url;a.textContent=cta+' →';
    dialog.showModal();
  }
  for(const host of document.querySelectorAll('[data-cabinet]')){
    const list=sets[host.dataset.cabinet];
    const head=document.createElement('h3');
    head.textContent=host.dataset.cabinet==='world'?'More finds from the islands':'Artifacts from this inventure';
    const row=document.createElement('div');
    for(const id of list){
      const [art,name]=objects[id];
      const btn=document.createElement('button');
      btn.type='button';btn.setAttribute('aria-haspopup','dialog');
      btn.append(stamp(art),name+' ↗');
      btn.onclick=()=>open(id);
      row.append(btn);
    }
    host.append(head,row);
  }
})();
