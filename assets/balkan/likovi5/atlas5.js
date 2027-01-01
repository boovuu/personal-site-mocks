(()=>{
'use strict'
const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)]
const shelf=q('#lk-shelf'),lead=q('.lk-lead'),toggle=q('.lk-open'),root=q('#portreti'),dial=q('#lk-dialog')
const image=q('.lk-zoom img'),zoom=q('.lk-zoom'),frame=q('.lk-frame'),other=q('#lang')
const cards=Object.fromEntries(all('.leaf .lk-figure,#lk-extra .lk-figure').map(f=>[f.dataset.key,f]))
const keys=all('.lk-grid a').map(a=>a.dataset.portrait)
const family={prvi:'pleurat1',teuta:'teuta',agron:'agron',triteuta:'triteuta',demetrije:'demetrije',pines:'triteuta',deda:'skerdilaida',pleurat:'skerdilaida',euridika:'euridika',plator:'plator',gencije:'gencije',etuta:'etuta',karavantije:'karavantije',sin1:'sinovi',sin2:'sinovi'}
let current='',opener=null,back='',point=null
const peer=document.createElement('a')
peer.textContent=other.textContent
peer.hreflang=other.hreflang
q('.lk-bar span').replaceWith(peer)
function write(hash){history.replaceState(history.state,'',location.pathname+location.search+hash)}
function language(){
 other.href=root.dataset.other+(dial.open?'#portret-'+current:!shelf.hidden?'#portreti':'#'+ch[index].id)
 peer.href=other.href
}
function expand(yes){
 shelf.hidden=!yes
 lead.setAttribute('aria-expanded',String(yes))
 toggle.textContent=yes?toggle.dataset.close+' ↑':toggle.dataset.open+' ↓'
 language()
}
window.paint5=i=>{
 const a=q('article')
 const ps=all(':scope > p',a)
 for(const f of all('.lk-figure',document.getElementById(ch[i].id))){
  const copy=f.cloneNode(true)
  ps[Number(f.dataset.p)-1].after(copy)
 }
 expand(false)
}
const badge=document.createElement('button')
badge.type='button'
badge.className='lk-badge'
badge.setAttribute('aria-haspopup','dialog')
q('#which').prepend(badge)
window.portraitKin=key=>{
 const k=family[key],f=cards[k]
 badge.hidden=!f
 if(f){
  const thumb=q('img',f).cloneNode()
  thumb.src=thumb.src.replace('.webp','-sm.webp')
  thumb.loading='eager'
  badge.replaceChildren(thumb)
  badge.setAttribute('aria-label',q('.lk-art',f).getAttribute('aria-label'))
  badge.dataset.portrait=k
 }
}
function big(yes){
 zoom.setAttribute('aria-pressed',String(yes))
 q('span',zoom).textContent=yes?'−':'＋'
 frame.scrollTo(0,0)
}
function display(k){
 const f=cards[k]
 if(!f)return
 current=k
 const orig=q('img',f)
 image.src=orig.src;image.alt=orig.alt
 zoom.setAttribute('aria-description',orig.alt)
 q('#lk-num').textContent=(keys.indexOf(k)+1)+' / '+keys.length
 q('#lk-title').textContent=q('.lk-name',f).textContent
 for(const cls of ['.lk-eyebrow','.lk-where','.lk-note'])q(cls,dial).textContent=q(cls,f).textContent
 q('.lk-ref',dial).replaceChildren(q('.lk-source',f).cloneNode(true))
 q('.lk-story').href='#'+f.dataset.step
 q('.lk-kin').hidden=!Object.values(family).includes(k)
 if(!dial.open)dial.showModal()
 big(false);language()
}
function open(k,button){
 back=location.hash
 opener=button
 write('#portret-'+k)
 display(k)
}
function close(){
 dial.close()
 write(back)
 language()
 if(opener?.isConnected)opener.focus({preventScroll:true})
}
function move(dir){
 const k=keys[(keys.indexOf(current)+dir+keys.length)%keys.length]
 write('#portret-'+k);display(k)
}
function story(k,tree){
 const s=cards[k].dataset.step
 if(dial.open)dial.close()
 if(kinDialog.open)kinDialog.close()
 if(back==='#portreti')write(back)
 if(location.hash.startsWith('#portret-'))write(back||'#'+ch[index].id)
 if(location.hash!=='#'+s)history.pushState(null,'','#'+s)
 const i=ch.findIndex(c=>c.id===s)
 show(i,false)
 if(tree){
  const who=Object.keys(family).find(t=>family[t]===k)
  if(who){identify(who);kinDialog.showModal();kinDialog.scrollTop=0;return}
 }
 q('article').scrollIntoView({block:'start'})
 q('article h2').setAttribute('tabindex','-1');q('article h2').focus({preventScroll:true})
}
function gallery(){
 if(dial.open){dial.close();write(back)}
 if(kinDialog.open)kinDialog.close()
 if(location.hash!=='#portreti')history.pushState(null,'','#portreti')
 expand(true);root.scrollIntoView({block:'start'})
}
function route(){
 const h=location.hash
 if(h==='#portreti'){if(dial.open)dial.close();gallery();return}
 if(h.startsWith('#portret-')&&keys.includes(h.slice(9))){
  opener=null
  const k=h.slice(9)
  show(ch.findIndex(c=>c.id===cards[k].dataset.step),false)
  back='#'+cards[k].dataset.step
  display(k);return
 }
 if(dial.open)dial.close()
 expand(false)
}
document.addEventListener('click',e=>{
 if(e.button!==0||e.altKey||e.shiftKey||e.metaKey||e.ctrlKey)return
 const btn=e.target.closest('[data-portrait],.lk-art,.lk-all,.lk-index,.lk-lead,.lk-story,.lk-kin')
 if(!btn)return
 e.preventDefault()
 if(btn.matches('.lk-lead')&&!shelf.hidden){write('#'+ch[index].id);expand(false);root.scrollIntoView({block:'start'});return}
 if(btn.matches('.lk-all,.lk-lead,.lk-index')){gallery();return}
 if(btn.matches('.lk-story,.lk-kin')){story(current,btn.matches('.lk-kin'));return}
 open(btn.dataset.portrait||btn.closest('.lk-figure').dataset.key,btn)
})
q('.lk-prev').onclick=()=>move(-1)
q('.lk-next').onclick=()=>move(1)
q('.lk-close').onclick=close
dial.addEventListener('cancel',e=>{e.preventDefault();close()})
dial.addEventListener('click',e=>{if(e.target===dial)close()})
dial.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)&&zoom.getAttribute('aria-pressed')!=='true'){
  e.stopPropagation();e.preventDefault();move(e.key==='ArrowLeft'?-1:1)
 }
})
zoom.onclick=()=>big(zoom.getAttribute('aria-pressed')!=='true')
frame.addEventListener('touchstart',e=>{point=zoom.getAttribute('aria-pressed')==='false'&&e.touches.length===1?e.touches[0]:null},{passive:true})
frame.addEventListener('touchend',e=>{
 if(!point||!e.changedTouches.length)return
 const dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY
 point=null
 if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy)){if(e.cancelable)e.preventDefault();move(dx<0?1:-1)}
},{passive:false})
window.addEventListener('hashchange',route)
window.paint5(index)
route()
})()
