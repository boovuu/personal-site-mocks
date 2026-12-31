(()=>{
const a=document.querySelector('#stefan-vojislav'),modal=document.querySelector('#sv-dialog'),peer=document.querySelector('.mast a[hreflang]:not([aria-current])')
const pane=modal.querySelector('.pan'),zoom=modal.querySelector('[data-zoom]'),fixed=a.querySelector('.sv-fixed')
function size(wide){
 zoom.setAttribute('aria-pressed',String(wide))
 zoom.textContent=wide?zoom.dataset.less+' −':zoom.dataset.zoom+' ＋'
 pane.classList.toggle('wide',wide)
 pane.scrollTo(wide?(pane.scrollWidth-pane.clientWidth)/2:0,wide?Math.max(0,pane.scrollHeight*.345-pane.clientHeight*.48):0)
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
const views=a.querySelectorAll('[data-sv-view]'),maps=a.querySelectorAll('[data-sv-map]')
function selectBranch(btn){
 for(const other of views)other.setAttribute('aria-pressed',String(other===btn))
 for(const m of maps)m.hidden=m.dataset.svMap!==btn.dataset.svView
}
views.forEach(btn=>btn.addEventListener("click",()=>{selectBranch(btn);schedule()}))
const parts=[...a.querySelectorAll('[data-par],figure[id],aside,details')], next=document.querySelector('#bodin-i-vukan')
const notes=a.querySelector('aside')
function update(){
 const top=a.getBoundingClientRect().top
 fixed.hidden=top>-400||notes.getBoundingClientRect().top<innerHeight
 if(next.getBoundingClientRect().top<=115)return
 const current=parts.filter(x=>x.getBoundingClientRect().top<=115).pop()||a
 const target=current.id==='sv-tree-2'&&!maps[1].hidden?'sv-brother':current.id
 peer.setAttribute('href',peer.pathname+'#'+target)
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
 if(anchor?.id==='sv-brother'||anchor?.id==='sv-tree-2'){
  selectBranch(views[anchor.id==='sv-brother'?1:0])
  requestAnimationFrame(()=>{document.getElementById('sv-tree-2').scrollIntoView({block:'start'});schedule()})
 }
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
