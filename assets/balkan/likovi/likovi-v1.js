(()=>{
'use strict'
const q=(s,d=document)=>d.querySelector(s)
const root=q('#portreti'),dlg=q('#lk-dialog')
if(!root||!dlg||!dlg.showModal)return
document.documentElement.classList.add('has-likovi')
const lead=q('.lk-lead'),toggle=q('.lk-open'),stage=q('.lk-frame',dlg),zoom=q('.lk-zoom',dlg),image=q('img',zoom)
const ids=Array.from(root.querySelectorAll('[data-portrait]'),el=>el.dataset.portrait)
const other=q('.mast a[hreflang]:not([aria-current])'),orig=root.dataset.other
let key='',back='',opener=null,point=null
const update=(hash)=>history.replaceState(history.state,'',location.pathname+location.search+hash)
function lang(){
 if(!other)return
 const rect=root.getBoundingClientRect()
 if(dlg.open)other.href=orig+'#portret-'+key
 else if(root.classList.contains('is-open')&&rect.top<innerHeight/2&&rect.bottom>100)other.href=orig+'#portreti'
 else if(other.hash.startsWith('#portret'))other.href=orig
}
function shelf(open){
 root.classList.toggle('is-open',open)
 lead.setAttribute('aria-expanded',String(open))
 toggle.textContent=open?toggle.dataset.close+' ↑':toggle.dataset.open+' ↓'
 lang()
}
function jump(to){
 if(dlg.open)dlg.close()
 if(to==='#portreti')shelf(true)
 if(location.hash!==to)location.hash=to
 else document.getElementById(to.slice(1))?.scrollIntoView({block:'start'})
 lang()
}
function enlarge(yes){
 zoom.setAttribute('aria-pressed',String(yes))
 q('span',zoom).textContent=yes?'−':'＋'
 stage.scrollTo(0,0)
}
function display(id){
 const fig=document.getElementById('lik-'+id)
 if(!fig)return
 key=id
 const origImage=q('img',fig)
 image.src=origImage.src
 image.alt=origImage.alt
 zoom.setAttribute("aria-description",origImage.alt)
 q('#lk-num').textContent=(ids.indexOf(id)+1)+' / '+ids.length
 q('#lk-title').textContent=q('.lk-name',fig).textContent
 for(const cls of ['.lk-eyebrow','.lk-where','.lk-note'])q(cls,dlg).textContent=q(cls,fig).textContent
 q('.lk-ref',dlg).replaceChildren(q('.lk-source',fig).cloneNode(true))
 q('.lk-story',dlg).href='#'+fig.dataset.passage
 if(!dlg.open)dlg.showModal()
 enlarge(false)
 lang()
}
function close(){
 dlg.close()
 update(back)
 lang()
 if(opener&&opener.getClientRects().length)opener.focus({preventScroll:true})
 else lead.focus({preventScroll:true})
}
function open(id,from){
 back=location.hash
 opener=from
 update('#portret-'+id)
 display(id)
}
function turn(dir){
 const i=(ids.indexOf(key)+dir+ids.length)%ids.length
 update('#portret-'+ids[i])
 display(ids[i])
}
function respond(){
 const hash=location.hash
 if(hash.startsWith('#portret-')&&ids.includes(hash.slice(9))){
  back='#portreti';opener=null
  shelf(true);root.scrollIntoView({block:'start'})
  display(hash.slice(9))
 }else{
  if(dlg.open)dlg.close()
  if(hash==='#portreti'){
   shelf(true);root.scrollIntoView({block:'start'})
  }
 }
}
const plain=e=>!e.ctrlKey&&!e.shiftKey&&!e.altKey&&!e.metaKey&&e.button===0
lead.addEventListener('click',e=>{
 if(!plain(e))return
 e.preventDefault()
 if(lead.getAttribute('aria-expanded')==='true'){
  shelf(false);if(location.hash==='#portreti')update('')
 }else jump('#portreti')
})
for(const link of root.querySelectorAll('[data-portrait]'))link.addEventListener('click',e=>{
 if(!plain(e))return
 e.preventDefault();open(link.dataset.portrait,link)
})
for(const btn of document.querySelectorAll('.lk-art'))btn.addEventListener('click',()=>open(btn.closest('figure').dataset.person,btn))
for(const link of document.querySelectorAll('.lk-index,.lk-story,.lk-all,.lk-toc'))link.addEventListener('click',e=>{
 if(!plain(e))return
 e.preventDefault()
 if(dlg.open){dlg.close();update(back)}
 jump(link.hash)
})
q('.lk-prev').onclick=()=>turn(-1)
q('.lk-next').onclick=()=>turn(1)
q('.lk-close').onclick=close
dlg.addEventListener('cancel',e=>{e.preventDefault();close()})
dlg.addEventListener('click',e=>{if(e.target===dlg)close()})
dlg.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)&&zoom.getAttribute('aria-pressed')==='false'){
  e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)
 }
})
zoom.addEventListener('click',()=>enlarge(zoom.getAttribute('aria-pressed')==='false'))
stage.addEventListener('touchstart',e=>{
 point=zoom.getAttribute('aria-pressed')==='false'&&e.touches.length===1?e.touches[0]:null
},{passive:true})
stage.addEventListener('touchend',e=>{
 if(!point||!e.changedTouches.length)return
 const dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY
 point=null
 if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy)){if(e.cancelable)e.preventDefault();turn(dx<0?1:-1)}
},{passive:false})
window.addEventListener('hashchange',respond)
window.addEventListener('scroll',()=>requestAnimationFrame(lang),{passive:true})
other?.addEventListener('pointerdown',lang)
other?.addEventListener('focus',lang)
other?.addEventListener('click',e=>{
 lang()
 if(other.hash==='#portreti')e.stopImmediatePropagation()
},true)
respond()
})()
