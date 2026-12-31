(()=>{
const a=document.querySelector('#bodin-i-vukan'),modal=document.querySelector('#bv-dialog'),peer=document.querySelector('.mast a[hreflang]:not([aria-current])')
const pane=modal.querySelector('.pan'),zoom=modal.querySelector('[data-zoom]'),fixed=a.querySelector('.bv-fixed')
function size(wide){
 zoom.setAttribute('aria-pressed',String(wide))
 zoom.textContent=wide?zoom.dataset.less+' −':zoom.dataset.zoom+' ＋'
 pane.classList.toggle('wide',wide)
 pane.scrollTo(0,0)
}
a.querySelectorAll('.tree-open').forEach(btn=>btn.addEventListener('click',evt=>{
 if(!modal.showModal||evt.ctrlKey||evt.metaKey)return
 evt.preventDefault()
 size(false)
 modal.showModal()
}))
zoom.onclick=()=>size(!pane.classList.contains('wide'))
modal.querySelector('[data-close]').onclick=()=>modal.close()
modal.onclick=evt=>{if(evt.target===modal)modal.close()}
const views=a.querySelectorAll('[data-bv-view]'),maps=a.querySelectorAll('[data-bv-map]')
views.forEach(btn=>btn.addEventListener('click',()=>{
 for(const other of views)other.setAttribute('aria-pressed',String(other===btn))
 for(const m of maps)m.hidden=m.dataset.bvMap!==btn.dataset.bvView
}))
const parts=[...a.querySelectorAll('[data-par],figure[id],aside,details')], next=document.querySelector('#nemanjin-deda')
const notes=a.querySelector('aside')
function update(){
 const top=a.getBoundingClientRect().top
 fixed.hidden=top>-400||notes.getBoundingClientRect().top<innerHeight
 if(next.getBoundingClientRect().top<=115)return
 const current=parts.filter(x=>x.getBoundingClientRect().top<=115).pop()||a
 peer.setAttribute('href',peer.pathname+'#'+current.id)
}
let frame=0
// The earlier chapters also set the shared language link in their animation frames.
// Schedule after them even when several events arrive in the same frame.
function schedule(){
 if(frame)cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>{frame=0;update()})
}
peer.addEventListener('click',update)
function follow(){
 const anchor=document.getElementById(location.hash.slice(1))
 if(anchor&&a.contains(anchor)&&anchor.tagName==='DETAILS'){
  anchor.open=true
  requestAnimationFrame(()=>{anchor.scrollIntoView({block:'start'});schedule()})
 }
}
a.addEventListener('click',ev=>{
 const link=ev.target.closest('a')
 if(link&&link.hash===location.hash)follow()
})
window.addEventListener('hashchange',follow)
for(const ev of ['scroll','resize','pageshow','hashchange'])window.addEventListener(ev,schedule,{passive:true})
follow()
document.fonts.ready.then(()=>requestAnimationFrame(schedule))
let saved=[]
window.addEventListener('beforeprint',()=>{saved=[...a.querySelectorAll('details:not([open])')];saved.forEach(t=>t.open=true)})
window.addEventListener('afterprint',()=>saved.forEach(t=>t.open=false))
})()
