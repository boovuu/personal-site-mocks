(()=>{
const q=(s,root=document)=>root.querySelector(s)
const all=(s,root=document)=>[...root.querySelectorAll(s)]
const book=q('#book')
const get=(selector)=>q(selector,book)
const other=get('.mast a[hreflang]:not([aria-current])'),base=other.pathname
const anchors=all('#map,#contents,article,[data-par]')
function update(){
 const place=anchors.filter(el=>el.getBoundingClientRect().top<=115).pop()
 const dest=base+(place?'#'+place.id:'')
 if(other.getAttribute('href')!==dest)other.setAttribute('href',dest)
 const top=get('article').getBoundingClientRect().top+scrollY
 const end=get('footer').getBoundingClientRect().top+scrollY-innerHeight
 get('progress').value=Math.max(0,Math.min(1,(scrollY-top+60)/Math.max(end-top+60,1)))
}
function step(i){
 all('.choices button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 all('.wheel svg g').forEach((g,k)=>g.classList.toggle('chosen',k===i))
}
book.addEventListener('click',e=>{
 const link=e.target.closest('a'),button=e.target.closest('button')
 if(link?.hasAttribute('data-place')){
   e.preventDefault()
   const match=get('.match')
   match.replaceChildren()
   const label=document.createElement('small')
   label.textContent=link.getAttribute('aria-label')
   match.append(label)
   for(const n of link.dataset.indexes.split(',')){
    const row=get('[data-number="'+n+'"]')
    const a=document.createElement('a'),num=document.createElement('span')
    a.href=row.getAttribute('href');num.textContent='0'+n
    a.append(num,q('h3',row).textContent+' ↗');match.append(a)
   }
   const close=document.createElement('button')
   close.textContent='×';close.setAttribute('aria-label',get('dialog button').textContent.slice(0,-2))
   close.onclick=()=>{match.hidden=true;link.focus({preventScroll:true})}
   match.append(close);match.hidden=false;q('a',match).focus({preventScroll:true})
   if(match.getBoundingClientRect().bottom>innerHeight-20)get('.map').scrollIntoView({block:'center'})
   return
 }
 if(button?.closest('.choices'))step(all('.choices button').indexOf(button))
 if(link?.hasAttribute('data-show')){
   e.preventDefault()
   const el=get('dialog'),pic=q('img',link)
   q('img',el).src=pic.src;q('img',el).alt=pic.alt;q('p',el).textContent=pic.alt
   el.showModal();el.scrollTop=0;return
 }
})
window.addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&!get('dialog').open)get('.match').hidden=true
})
let pending=false
window.addEventListener('scroll',()=>{
 if(pending)return
 pending=true
 requestAnimationFrame(()=>{pending=false;update()})
},{passive:true})
window.addEventListener('resize',update)
window.addEventListener('pageshow',update)
step(0)
update()
const initial=location.hash
document.fonts.ready.then(()=>requestAnimationFrame(()=>{
 if(initial&&initial===location.hash)document.getElementById(initial.slice(1))?.scrollIntoView({block:'start'})
 update()
}))
})()
