(()=>{
const plate=document.querySelector('#deda .plate button')
plate.onclick=()=>{
 const on=plate.getAttribute('aria-pressed')!=='true'
 plate.setAttribute('aria-pressed',String(on))
 plate.querySelector('span').textContent=on?plate.dataset.whole:plate.dataset.zoom
}
function locate(){
 const note=document.getElementById(location.hash.slice(1))
 if(note?.matches('#deda details')){
   note.open=true
   requestAnimationFrame(()=>note.scrollIntoView({block:'start'}))
 }
}
window.addEventListener('hashchange',locate)
document.querySelectorAll('#deda sup a').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)locate()}))
locate()
const other=document.querySelector('.mast a[hreflang]:not([aria-current])')
function follow(){
 const targets=[...document.querySelectorAll('#deda-notes,#deda details,#cover')]
 const active=targets.filter(el=>el.getBoundingClientRect().top<=112).pop()
 if(active && document.querySelector('#map').getBoundingClientRect().top>115)other.setAttribute('href',other.pathname+'#'+active.id)
}
for (const event of ['scroll','resize','hashchange','pageshow']) window.addEventListener(event,()=>requestAnimationFrame(follow),{passive:true})
let folded=[]
window.addEventListener('beforeprint',()=>{folded=[...document.querySelectorAll('#deda details:not([open])')];folded.forEach(d=>d.open=true)})
window.addEventListener('afterprint',()=>folded.forEach(d=>d.open=false))
})()
