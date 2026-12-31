(()=>{
const a=document.querySelector('#jovan-vladimir'),modal=document.querySelector('#jv-dialog'),peer=document.querySelector('.mast a[hreflang]:not([aria-current])')
const pane=modal.querySelector('.pan'),zoom=modal.querySelector('[data-zoom]'),fixed=a.querySelector('.jv-fixed')
const panels=modal.querySelectorAll('[data-jv-panel]'),buttons=modal.querySelectorAll('[data-jv-to]')
function size(wide){
 pane.hidden=false
 for (const el of panels) el.hidden=true
 for (const btn of buttons) btn.setAttribute('aria-pressed','false')
 zoom.setAttribute('aria-pressed',String(wide))
 zoom.textContent=wide?zoom.dataset.less+' −':zoom.dataset.zoom+' ＋'
 pane.classList.toggle('wide',wide)
 pane.scrollTo(wide?pane.scrollWidth*.18-pane.clientWidth/2:0,wide?Math.max(0,pane.scrollHeight*.41-pane.clientHeight*.5):0)
}
a.querySelectorAll('.tree-open').forEach(btn=>btn.addEventListener('click',evt=>{
 if(!modal.showModal||evt.ctrlKey||evt.metaKey)return
 evt.preventDefault()
 size(false)
 modal.showModal()
}))
zoom.onclick=()=>size(!pane.hidden&&!pane.classList.contains('wide'))
for(const btn of buttons)btn.onclick=()=>{
 const was=btn.getAttribute('aria-pressed')==='true'
 size(false)
 if(was)return
 pane.hidden=true
 for (const el of panels) el.hidden=el.dataset.jvPanel!==btn.dataset.jvTo
 btn.setAttribute('aria-pressed','true')
 zoom.textContent=zoom.dataset.all
}
modal.querySelector('[data-close]').onclick=()=>modal.close()
modal.onclick=evt=>{if(evt.target===modal)modal.close()}
const views=a.querySelectorAll('[data-jv-view]'),maps=a.querySelectorAll('[data-jv-map]')
function selectBranch(btn){
 for(const other of views)other.setAttribute('aria-pressed',String(other===btn))
 for(const m of maps)m.hidden=m.dataset.jvMap!==btn.dataset.jvView
}
views.forEach(btn=>btn.addEventListener("click",()=>{selectBranch(btn);schedule()}))
const parts=[...a.querySelectorAll('[data-par],figure[id],aside,details')], next=document.querySelector('#stefan-vojislav')
const notes=a.querySelector('aside')
function update(){
 const top=a.getBoundingClientRect().top
 fixed.hidden=top>-400||notes.getBoundingClientRect().top<innerHeight
 if(next.getBoundingClientRect().top<=115)return
 const current=parts.filter(x=>x.getBoundingClientRect().top<=115).pop()||a
 const target=current.id==='jv-tree-2'&&!maps[1].hidden?'jv-second':current.id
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
 if(anchor?.id==='jv-second'||anchor?.id==='jv-tree-2'){
  selectBranch(views[anchor.id==='jv-second'?1:0])
  requestAnimationFrame(()=>{document.getElementById('jv-tree-2').scrollIntoView({block:'start'});schedule()})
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
