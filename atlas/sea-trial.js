// A sentence on the page can be tested by an agent, the author or a visitor.
// Only a completed crossing creates a comparison. Never infer the agent's prompt.
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const chart=document.querySelector('[data-lab]');
  const examples=[
    ['Take me to the island where','Bard found the hidden price.','aeo'],
    ['Find the bridge where','a goose kept her promise.','kata-vera'],
    ['Take me back to the wolf.','I want to try those five words again.','dice'],
    ['Where did a coin','turn into a homepage?','personal-site'],
    ['Show me what happened when','company number seven came back.','abm']
  ];
  const desk=document.querySelector('[data-workbench]');
  const bringBack=$('bring-back');
  const order=$('order'),demo=$('run-example'),form=$('custom-order'),field=$('own-words');
  let index=new URLSearchParams(location.search).get('order')==='bridge'?1:0;
  let words,departed,last,record,judgment='',count=0;
  const demoHint=$('how-to').textContent;
  function display(custom){
    const [first,second,port]=examples[index];
    words=custom || first+' '+second;
    const em=document.createElement('em');
    em.textContent=(custom || second)+'”';
    order.replaceChildren(custom?'“':'“'+first+' ',em);
    order.classList.toggle('long',words.length>86);
    demo.hidden=!!custom;
    demo.dataset.port=custom?'':port;
    $('how-to').textContent=custom?
      'Give this sentence to a connected WebMCP agent on this page, or choose an island yourself. Compare the move with your words when you land.':demoHint;
    $('copy-report').textContent='';
    form.hidden=true;
    $('order-tools').hidden=false;
  }
  display();
  $('switch-example').onclick=()=>{index=(index+1)%examples.length;display()};
  $('edit-order').onclick=()=>{
    field.value=words;
    form.hidden=false;
    $('order-tools').hidden=true;
    field.focus();
    field.select();
  };
  $('cancel-order').onclick=()=>{
    form.hidden=true;
    $('order-tools').hidden=false;
    $('edit-order').focus();
  };
  field.oninput=()=>field.setCustomValidity('');
  form.onsubmit=e=>{
    e.preventDefault();
    if(!field.value.trim()){
      field.setCustomValidity('Write the sentence you want to try.');
      field.reportValidity();
      return;
    }
    display(field.value.trim());
    $('copy-order').focus();
  };
  $('copy-order').onclick=async ()=>{
    try{
      await navigator.clipboard.writeText(words);
      $('copy-report').textContent='Copied. Give the sentence to your agent with this page open.';
    }catch{
      $('copy-report').textContent='Select the sentence above to copy it manually.';
    }
  };
  const buttons=[...$('compare').querySelectorAll('[aria-pressed]')];
  function assess(choice){
    judgment=choice?.textContent||'';
    for(const b of buttons)b.setAttribute('aria-pressed',String(choice===b));
  }
  for(const b of buttons)b.onclick=()=>assess(judgment===b.textContent ? null : b);
  chart.addEventListener('departure',()=>{departed=words});
  chart.addEventListener('crossing',({detail})=>{
    const {who,label,id,url,excerpt}=detail;
    const move=who==='WebMCP'?'WebMCP · atlas_sail('+id+')':who+' · '+id;
    count++;
    record={words:departed,move,label,excerpt};
    assess(null);
    $('review-no').textContent='Crossing '+String(count).padStart(2,'0')+' / '+who;
    $('review-words').textContent='“'+record.words+'”';
    $('review-move').textContent=move;
    const toBridge=id==='kata-vera' && record.words===examples[1][0]+' '+examples[1][1];
    $('review-place').href=toBridge?'guided-story.html#bridge':url;
    if(toBridge)chart.querySelector('.dock-links a').href=$('review-place').href;
    $('review-place').textContent=label+' ↗';
    $('earlier').hidden=!last;
    if(last){
      const same=last.words===record.words;
      $('earlier').textContent=(same?'Same words. ':'Different words. ')+(last.label===label?'Same shore. ':'Different shore. ')+
        'Last time · '+last.label+(same?'':' — “'+last.words+'”');
    }
    last=record;
    $('compare').hidden=false;
    if(bringBack)bringBack.hidden=!desk;
    $('trial-status').textContent=desk?'You can review it before adding it to your draft.':'';
    const link=chart.querySelector('.dock-links a:last-child');
    link.hidden=false;
    link.href='#compare';
    link.textContent='Check move ↓';
  });
  if(bringBack)bringBack.onclick=()=>{
    if(!desk || !record)return;
    const note=['AI as Controller · '+$('review-no').textContent, '“'+record.words+'”',
      record.move+' → '+record.label,record.excerpt,judgment?'My verdict · '+judgment:'',
      !$('earlier').hidden?$('earlier').textContent:''].filter(Boolean).join('\n');
    try{
      sessionStorage.setItem('atlas.trial',note);
      const url=new URL(desk.href);
      url.hash='entry';
      location.assign(url);
    }catch{
      $('trial-status').textContent='This browser could not keep the note. Copy the comparison above before leaving.';
    }
  };
})();
