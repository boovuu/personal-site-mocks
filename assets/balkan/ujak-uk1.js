(()=>{
const a=document.querySelector('#ujak'),modal=document.querySelector('#uj-dialog'),peer=document.querySelector('.mast a[hreflang]:not([aria-current])')
const pane=modal.querySelector('.pan'),zoom=modal.querySelector('[data-zoom]'),fixed=a.querySelector('.uj-fixed')
const branches=a.querySelector('#uj-branches'),opts=branches.querySelectorAll('[data-hyp]')
function choose(k){
 for (const btn of opts)btn.setAttribute('aria-pressed',String(btn.dataset.hyp===k))
 for (const panel of branches.querySelectorAll('[data-view]'))panel.hidden=panel.dataset.view!==k
}
for(const b of opts)b.onclick=()=>choose(b.dataset.hyp)
branches.classList.add('active-hyp')
choose('0')
const moves=modal.querySelectorAll('[data-uj-to]'),img=pane.querySelector('img')
function jump(key){
 const frac=({start:0,zavida:2270,ujaci:3025})[key]/3785
 for(const b of moves)b.setAttribute('aria-pressed',String(b.dataset.ujTo===key))
 pane.scrollTop=Math.max(0,pane.scrollHeight*frac-7)
 const side=(key==='ujaci'&&opts[1].getAttribute('aria-pressed')==='true')||key==='vladimir'
 pane.scrollLeft=Math.max(0,pane.scrollWidth*(side ? .74 : .26)-pane.clientWidth*.5)
}
function size(b){
 pane.classList.toggle('wide',b)
 zoom.setAttribute('aria-pressed',String(b))
 zoom.textContent=b?zoom.dataset.less+' −':zoom.dataset.zoom+' ＋'
}
a.querySelectorAll('.tree-open').forEach(btn=>btn.addEventListener('click',ev=>{
 if(!modal.showModal||ev.ctrlKey||ev.metaKey||ev.shiftKey)return
 ev.preventDefault()
 const key=btn.closest('#uj-zavida,#uj-vladimir')?'zavida':'ujaci'
 size(false)
 modal.showModal()
 jump(key)
 if(!img.complete)img.addEventListener('load',()=>jump(key),{once:true})
}))
zoom.onclick=()=>{
 const k=[...moves].find(el=>el.getAttribute('aria-pressed')==='true')?.dataset.ujTo||'ujaci'
 size(!pane.classList.contains('wide'))
 jump(k)
}
for(const b of moves)b.onclick=()=>jump(b.dataset.ujTo)
modal.querySelector('[data-close]').onclick=()=>modal.close()
modal.onclick=evt=>{if(evt.target===modal)modal.close()}
const parts=[...a.querySelectorAll('[data-par],figure[id],aside,details')], next=document.querySelector('#petrislav')
const notes=a.querySelector('aside')
function update(){
 const top=a.getBoundingClientRect().top
 fixed.hidden=top>-400||notes.getBoundingClientRect().top<innerHeight
 if(next.getBoundingClientRect().top<=115 || top>innerHeight)return
 const current=parts.filter(x=>x.getBoundingClientRect().top<=115).pop()||a
 const target=current.id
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
