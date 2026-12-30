(()=>{
  const one=(q,within=document)=>within.querySelector(q)
  const many=(q,within=document)=>Array.from(within.querySelectorAll(q))
  const main=one('main'),pages=many('article'),book=one('#read'),pins=many('.pin')
  const other=one('[data-translate]'),base=other.pathname,originalTitle=document.title
  const hits=one('.hits'),panel=one('.results'),progress=one('progress')
  const route=()=>location.hash.slice(1)
  let current
  function select(id){
    one('.atlas').dataset.place=id
    for(const a of many('[data-doc]'))a.hidden=a.dataset.doc!==id
    for(const a of many('.places button'))a.setAttribute('aria-pressed',String(a.dataset.place===id))
    for(const a of many('[data-pin]'))a.classList.toggle('current',a.dataset.pin===id)
  }
  select('vranjak')
  one('.places').hidden=false
  const readerPosition=()=>pages.filter(page=>page.getBoundingClientRect().top<=113).pop()||pages[0]
  function update(){
    let dest=location.hash
    if(!current && book.getBoundingClientRect().top<=113){
      const chapter=readerPosition()
      const index=many(':scope > p,:scope > .narrative > p',chapter).reduce((k,p,i)=>p.getBoundingClientRect().top<=112?i:k,-1)
      dest='#read/'+chapter.id+(index<0?'':'/'+index)
      progress.hidden=false
      progress.value=Math.min(1,Math.max(0,(75-book.getBoundingClientRect().top)/Math.max(1,book.offsetHeight-innerHeight+75)))
    }else progress.hidden=true
    if(current)dest='#'+current.id
    if(other.getAttribute('href')!==base+dest)other.setAttribute('href',base+dest)
  }
  function show(initial=false){
    const [at,id,index]=route().split('/')
    const selected=pins.find(p=>'map-'+p.dataset.id===at)
    current=pages.find(p=>p.id===at)
    main.classList.toggle('single',!!current)
    for(const page of pages)page.classList.toggle('chosen',page===current)
    document.title=current?one('h2',current).innerText+' · '+one('.brand').innerText:originalTitle
    for(const p of pins)p.classList.toggle('selected',p===selected)
    hits.replaceChildren()
    panel.hidden=!selected
    if(selected){
      one('h2',panel).textContent=selected.getAttribute('aria-label')
      for(const a of many('.toc .item'))if(a.dataset.sites.split(' ').includes(selected.dataset.id))hits.append(a.cloneNode(true))
    }
    let target=selected?panel:at==='contents'?one('#contents'):null
    if(at==='read'){
      const chapter=pages.find(p=>p.id===id)||pages[0]
      target=many(':scope > p,:scope > .narrative > p',chapter)[Number(index)]||chapter
    }
    if(current&&current===pages[0])one('details',current).open=true
    const hash=route()
    const move=()=>{
      if(route()!==hash)return
      if(target)target.scrollIntoView({block:'start'})
      else if(!initial||hash)window.scrollTo(0,0)
      update()
    }
    if(current)one('.story-title',current).focus({preventScroll:true})
    move()
    if(initial && hash)document.fonts.ready.then(()=>requestAnimationFrame(move))
  }
  let pending=false
  window.addEventListener('scroll',()=>{
    if(pending)return
    pending=true
    requestAnimationFrame(()=>{pending=false;update()})
  },{passive:true})
  window.addEventListener('resize',update)
  window.addEventListener('hashchange',()=>show())
  document.addEventListener('click',event=>{
    const target=event.target.closest('[data-pin],.places button')
    if(target)select(target.dataset.pin||target.dataset.place)
    if(event.target.closest('.reset')){
      history.replaceState(null,'',location.pathname+location.search)
      show()
      one('.carto').scrollIntoView({block:'center'})
    }
    const link=event.target.closest('a[href^="#"]')
    if(link&&link.getAttribute('href')===location.hash){event.preventDefault();show()}
  })
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.target.closest('button,summary,a,input,textarea'))return
    if(event.key==='Escape'){location.hash='contents';return}
    if(!['ArrowRight','ArrowLeft'].includes(event.key))return
    const next=event.key==='ArrowRight'
    if(current)one(next?'.ends a:last-child':'.ends a:first-child',current).click()
    else if(book.getBoundingClientRect().top<=113){
      const i=pages.indexOf(readerPosition())
      const destination=pages[i+(next?1:-1)]
      if(destination)destination.scrollIntoView()
    }
  })
  show(true)
})();
(()=>{
 const diagram=document.querySelector('.lom')
 if(!diagram)return
 const controls=diagram.querySelector('.koraci')
 const steps=[...controls.querySelectorAll('button')]
 controls.hidden=false
 steps.forEach((b,i)=>b.addEventListener('click',()=>{
   diagram.dataset.korak=i
   diagram.querySelector('#podela').textContent=b.dataset.caption
   steps.forEach(step=>step.setAttribute('aria-pressed',String(step===b)))
 }))
 for(const trigger of document.querySelectorAll('.guest .ref')){
   trigger.addEventListener('click',()=>{
     const note=document.getElementById(trigger.getAttribute('aria-controls'))
     note.closest('details').open=true
     note.focus({preventScroll:true})
     note.scrollIntoView({block:'center'})
   })
 }
})()
