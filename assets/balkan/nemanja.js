(()=>{
const q=(s,root=document)=>root.querySelector(s)
const all=(s,root=document)=>[...root.querySelectorAll(s)]
const book=q('#book')
const get=(selector)=>q(selector,book)
const other=get('.mast a[hreflang]:not([aria-current])'),base=other?.pathname||''
const anchors=all('#map,#contents,article,[data-par]')
function update(){
 const place=anchors.filter(el=>el.getBoundingClientRect().top<=115).pop()
 const dest=base+(place?'#'+place.id:'')
 if(other&&other.getAttribute('href')!==dest)other.setAttribute('href',dest)
 const top=get('article').getBoundingClientRect().top+scrollY
 const end=get('footer').getBoundingClientRect().top+scrollY-innerHeight
 get('progress').value=Math.max(0,Math.min(1,(scrollY-top+60)/Math.max(end-top+60,1)))
}
book.addEventListener('click',e=>{
 const link=e.target.closest('a')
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
 const scan=e.target.closest('[data-page]')
 if(scan){
   e.preventDefault()
   const el=get('dialog'),pic=q('img',el)
   pic.src=scan.href
   pic.alt=q('img',scan)?.alt||scan.getAttribute('aria-label')
   q('p',el).textContent=scan.closest('figure').querySelector('.credit').textContent
   pic.classList.remove("zoom")
   pic.onclick=()=>pic.classList.toggle("zoom")
   el.showModal();el.scrollTop=0;el.scrollLeft=0
 }
 if(link?.closest('.match'))get('.match').hidden=true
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
window.addEventListener('hashchange',()=>{get('.match').hidden=true;update()})
window.addEventListener('resize',update)
window.addEventListener('pageshow',update)
update()
const initial=location.hash
document.fonts.ready.then(()=>requestAnimationFrame(()=>{
 if(initial&&initial===location.hash)document.getElementById(initial.slice(1))?.scrollIntoView({block:'start'})
 update()
}))
})()
