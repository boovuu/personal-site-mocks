(()=>{
const a=document.querySelector('#nemanjin-deda')
const pic=a.querySelector('.nd-charter button')
pic.addEventListener('click',()=>{
 const on=pic.getAttribute('aria-pressed')!=='true'
 pic.setAttribute('aria-pressed',String(on))
 pic.querySelector('.nd-zoom').textContent=on?pic.dataset.close:pic.dataset.zoom
 if(pic.getBoundingClientRect().top<56)pic.scrollIntoView({block:'start'})
})
const opts=a.querySelector('.nd-opts')
function select(id){
 for(const button of opts.children)button.setAttribute('aria-pressed',String(button.dataset.id===id))
 for(const tree of a.querySelectorAll('[data-view]'))tree.hidden=tree.dataset.view!==id
}
select('v');opts.hidden=false
for(const btn of opts.children)btn.addEventListener('click',()=>select(btn.dataset.id))
const peer=document.querySelector('.mast a[hreflang]:not([aria-current])')
const targets=Array.from(a.querySelectorAll('[data-par],figure[id],.nd-model,aside,details'))
const next=document.querySelector('#deda')
function update(){
 if(next.getBoundingClientRect().top<=115)return
 const dest=targets.filter(x=>x.getBoundingClientRect().top<=115).pop()||a
 peer.setAttribute('href',peer.pathname+'#'+dest.id)
}
function schedule(){requestAnimationFrame(update)}
for(const ev of ['scroll','resize','hashchange','pageshow'])window.addEventListener(ev,schedule,{passive:true})
function jump(){
 const id=location.hash.slice(1)
 const note=document.getElementById(id)
 if(note?.matches('#nemanjin-deda details')){
   note.open=true
   requestAnimationFrame(()=>{note.scrollIntoView({block:'start'});schedule()})
 }
}
a.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(link&&link.hash===location.hash)jump()
})
window.addEventListener('hashchange',jump)
jump()
document.fonts.ready.then(()=>requestAnimationFrame(schedule))
let saved=[]
window.addEventListener('beforeprint',()=>{saved=[...a.querySelectorAll('details:not([open])')];saved.forEach(t=>t.open=true)})
window.addEventListener('afterprint',()=>saved.forEach(t=>t.open=false))
})()
