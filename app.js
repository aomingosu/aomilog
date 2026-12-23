const q=(s)=>document.querySelector(s);
const grid=q('#work-grid'),processGrid=q('#process-grid'),postList=q('#post-list'),dialog=q('#work-dialog'),search=q('#work-search');
const categories={graphic:'GRAPHIC', '3d':'3DCG / VR', illustration:'ILLUSTRATION',web:'WEB',comic:'COMIC',motion:'MOTION'};
let active='all',opener=null;
function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
function meta(w){return w.categories.map(c=>categories[c]||c).join(' · ')}
function image(name,alt,loading='lazy'){const im=node('img');im.src='assets/'+name;im.alt=alt;im.loading=loading;im.decoding='async';return im}
function addTag(w,wrap){if(!w.video)return;const tag=node('span','video-tag',w.process?'▶ TIMELAPSE':'▶ VIDEO');wrap.append(tag)}
function card(w){
 const b=node('button','work-card'+(w.process?' process-card':''));b.type='button';b.dataset.work=w.id;b.setAttribute('aria-label',w.title+(w.process?'のイラストとタイムラプスを見る':'の詳細を見る'));
 const wrap=node('div','work-image'),im=image(w.thumbnail||w.images[0],w.title,WORKS.indexOf(w)<4?'eager':'lazy');
 im.style.objectFit=w.fit||'contain';if(w.focus&&w.fit==='cover')im.style.objectPosition=w.focus;
 wrap.append(im);addTag(w,wrap);
 const m=node('div','work-meta');m.append(node('span','',meta(w)));if(w.date||(w.year&&w.year!=='ARCHIVE'))m.append(node('span','work-date',w.date||w.year));
 b.append(wrap,m,node('h3','',w.title));
 if(w.likes)b.append(node('p','card-likes','♥ '+w.likes+' いいね'));
 if(w.frameCredit)b.append(node('p','card-credit card-frame-credit',w.frameCredit));
 if(w.id==='kuryu')b.append(node('p','card-credit','Photo by ほろ'));
 if(w.id==='stamp-archive')b.append(node('p','card-credit','過去の募集画像'));
 return b
}
function post(w){const b=node('button','post-item');b.type='button';b.dataset.work=w.id;b.setAttribute('aria-label',w.title+'の詳細を見る');const t=node('span','post-text');t.append(node('strong','',w.title),node('small','',meta(w)));b.append(node('span','post-date',w.year==='ARCHIVE'?'':w.year),t,node('span','post-more','+'));return b}
function render(){
 const s=search.value.trim().toLowerCase(),visible=WORKS.filter(w=>(active==='all'||w.categories.includes(active))&&(!s||[w.title,w.description,w.year,meta(w),w.process?'タイムラプス':''].join(' ').toLowerCase().includes(s)));
 const comics=visible.filter(w=>w.categories.includes('comic')),other=visible.filter(w=>!w.categories.includes('comic')),recent=other.filter(w=>w.year!=='ARCHIVE'),archive=other.filter(w=>w.year==='ARCHIVE'),process=recent.filter(w=>w.process),photos=recent.filter(w=>!w.process&&w.images.length),posts=recent.filter(w=>!w.process&&!w.images.length);
 q('#comic-featured').replaceChildren(...comics.filter(w=>w.featuredComic).map(card));q('#comic-grid').replaceChildren(...comics.filter(w=>!w.featuredComic).map(card));q('#comics').hidden=!comics.length;
 processGrid.replaceChildren(...process.map(card));q('#process-section').hidden=!process.length;
 grid.replaceChildren(...photos.map(card));postList.replaceChildren(...posts.sort((a,b)=>(b.year||'').localeCompare(a.year||'')).map(post));q('#post-section').hidden=!posts.length;
 q('#archive-grid').replaceChildren(...archive.filter(w=>w.images.length).map(card));q('#archive-posts').replaceChildren(...archive.filter(w=>!w.images.length).map(post));q('#archive-section').hidden=!archive.length;
 q('#empty-state').hidden=!!visible.length;q('#result-count').textContent=visible.length+' 件'
}
function setFilter(f){active=f;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b.dataset.filter===f);b.setAttribute('aria-pressed',String(b.dataset.filter===f))});render()}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
 document.querySelectorAll('[data-show-comics]').forEach(a=>a.addEventListener('click',()=>{search.value='';setFilter('all')}));
search.addEventListener('input',render);q('#reset-filters').addEventListener('click',()=>{search.value='';setFilter('all')});
function mediaImage(src,w,index){
 const figure=node('div','detail-image'); 
 const img=image(src,w.title+' — 画像 '+(index+1),'lazy');img.draggable=false;
 figure.append(img);return figure
}
function videoFigure(w){
 const wrap=node('figure','detail-video');const video=node('video');video.src='assets/videos/'+w.video;video.poster='assets/'+w.video.replace('.mp4','-poster.webp');video.controls=true;video.preload='metadata';video.playsInline=true;if(w.process){video.defaultMuted=true;video.muted=true;video.autoplay=true;}video.setAttribute('aria-label',w.title+' '+(w.process?'タイムラプス':'動画'));
 wrap.append(video,node('figcaption','media-label',w.process?'TIMELAPSE / 制作過程':'3DCG / 動画'));return wrap
}
function openWork(id,trigger){
 const w=WORKS.find(w=>w.id===id);if(!w)return;opener=trigger;const target=q('#detail-content');target.replaceChildren();
 const title=node('h2','detail-title',w.title);title.id='detail-title';const date=w.date||(w.year!=='ARCHIVE'?w.year:'');const dates=date?' / '+date:'';
 target.append(node('p','detail-meta',meta(w)+dates),title);
 if(w.frameCredit)target.append(node('p','detail-frame-credit',w.frameCredit));
 if(w.likes)target.append(node('p','detail-likes','♥ Xで '+w.likes+' いいね'));
 if(w.leadImage){
  const lead=node('div','detail-lead');const poster=mediaImage(w.leadImage,w,0);
  const img=poster.querySelector('img');img.alt=w.title+' — ポスター';img.loading='eager';
  lead.append(poster);target.append(lead);
 }
 const imgs=w.images||[];
 if(w.video&&imgs.length){
  const pair=node('div','media-pair'),im=node('figure','detail-still');im.append(mediaImage(imgs[0],w,0),node('figcaption','media-label',w.process?'ILLUSTRATION / 完成イラスト':'STILL / 完成画像'));
  pair.append(im,videoFigure(w));target.append(pair);
  if(imgs.length>1){const g=node('div','detail-images multi');imgs.slice(1).forEach((src,i)=>g.append(mediaImage(src,w,i+1)));target.append(g)}
 } else if(w.video){target.append(videoFigure(w))}
 else if(imgs.length){const g=node('div','detail-images'+(imgs.length>2?' multi':''));imgs.forEach((src,i)=>g.append(mediaImage(src,w,i)));target.append(g)}
 else if(w.links?.length){target.append(node('p','no-image-msg','画像は投稿先へ。'))}
 if(w.description)target.append(node('p','detail-desc',w.description));
 if(w.credit)target.append(node('p','detail-credit',w.credit));
 if(w.links?.length){const links=node('div','detail-links');w.links.forEach(([label,url])=>{const a=node('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a)});target.append(links)}
 const follow=node('a','detail-follow','最新の作品は X で ↗');follow.href='https://x.com/basasi_1';follow.target='_blank';follow.rel='noopener noreferrer';target.append(follow);
 dialog.showModal();dialog.scrollTop=0;q('.dialog-close').focus();
 if(w.process){const video=target.querySelector('video');if(video)video.play().catch(()=>{});}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-work]');if(b)openWork(b.dataset.work,b)});
q('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());if(opener)opener.focus()});
const menu=q('.menu-button'),mobile=q('#mobile-nav');menu.addEventListener('click',()=>{const opened=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!opened));menu.setAttribute('aria-label',opened?'メニューを開く':'メニューを閉じる');mobile.hidden=opened});
mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobile.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','メニューを開く')}));
render();


/* KV: constant right-to-left marquee with direct mouse/touch dragging. */
(function initHeroCarousel(){
 const visual=document.querySelector('.kv-carousel');
 if(!visual||typeof window.matchMedia!=='function')return;
 const track=visual.querySelector('.kv-track'),viewport=visual.querySelector('.kv-viewport'),dotGroup=visual.querySelector('.kv-dots');
 if(!track||!viewport||!dotGroup)return;
 const originals=Array.from(track.children),dots=Array.from(dotGroup.querySelectorAll('.kv-dot')),count=originals.length;
 if(count<2||dots.length!==count)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const fine=window.matchMedia('(hover: hover) and (pointer: fine)');
 // Three sets permit free movement across either end without an empty strip or jump.
 const before=originals.map(el=>el.cloneNode(true)),after=originals.map(el=>el.cloneNode(true));
 track.prepend(...before);track.append(...after);
 const cards=Array.from(track.children);
 const controls=cards.map(card=>Array.from(card.querySelectorAll('button[data-work]')));
 cards.forEach(card=>{card.inert=false;card.querySelectorAll('img').forEach(img=>img.draggable=false)});
 visual.classList.add('kv-ready','kv-continuous');dotGroup.hidden=false;
 let offset=0,period=0,step=0,cardWidth=0,viewWidth=0,activePhysical=-1,activeLogical=-1;
 let animationFrame=0,lastTime=0,onScreen=true,drag=null,tween=null,suppressClickUntil=0;
 let parallaxFrame=0,px=0,py=0;
 const mod=(a,b)=>((a%b)+b)%b;
 const norm=n=>period?period+mod(n-period,period):0;
 function updateActive(){
  if(!step)return;
  const physical=Math.max(0,Math.min(cards.length-1,Math.round((offset+(viewWidth-cardWidth)/2)/step)));
  if(physical===activePhysical)return;
  activePhysical=physical;activeLogical=mod(physical,count);
  cards.forEach((card,i)=>{
   const active=i===physical;card.classList.toggle('is-active',active);card.setAttribute('aria-hidden',String(!active));
   controls[i].forEach(b=>b.tabIndex=active?0:-1);
  });
  dots.forEach((dot,i)=>{const active=i===activeLogical;dot.classList.toggle('is-active',active);if(active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')});
 }
 function draw(){
  if(!period)return;
  offset=norm(offset);track.style.setProperty('--kv-offset',(-offset).toFixed(3)+'px');updateActive();
 }
 function measure(){
  // Read a full cycle in pixels instead of rounding each card; this keeps the seam exact.
  const a=before[0].getBoundingClientRect(),b=originals[0].getBoundingClientRect(),width=b.width;
  const nextPeriod=b.left-a.left;
  if(nextPeriod<=0||width<=0)return;
  const phase=period?mod(offset-period,period)/period:0;
  period=nextPeriod;step=period/count;cardWidth=width;viewWidth=track.getBoundingClientRect().width;
  offset=period+phase*period;tween=null;
  if(drag){drag.startOffset=offset;drag.startX=drag.lastX}
  activePhysical=-1;draw();wake();
 }
 function keyboardFocus(){const el=document.activeElement;return !!el&&visual.contains(el)&&el.matches(':focus-visible')}
 function canAuto(){return period>0&&!reduced.matches&&!drag&&onScreen&&!document.hidden&&!dialog.open&&!keyboardFocus()}
 function sleep(){if(animationFrame)cancelAnimationFrame(animationFrame);animationFrame=0;lastTime=0}
 function wake(){if(!animationFrame&&(tween||canAuto())){lastTime=0;animationFrame=requestAnimationFrame(tick)}}
 function tick(now){
  animationFrame=0;
  if(tween){
   if(tween.start===null)tween.start=now;
   const t=Math.min(1,(now-tween.start)/tween.duration),e=1-Math.pow(1-t,3);
   offset=tween.from+tween.delta*e;draw();
   if(t===1){tween=null;lastTime=now}
  }else if(canAuto()){
   if(lastTime){const seconds=Math.max(0,Math.min((now-lastTime)/1000,.06));const speed=Math.max(20,Math.min(42,step*.073));offset+=speed*seconds;draw()}
   lastTime=now;
  }
  if(tween||canAuto())animationFrame=requestAnimationFrame(tick);else lastTime=0;
 }
 function go(index){
  if(!period||!Number.isInteger(index)||index<0||index>=count||drag)return;
  tween=null;sleep();
  const target=period+index*step,delta=mod(target-offset+period/2,period)-period/2;
  if(reduced.matches||Math.abs(delta)<1){offset=target;draw();wake();return}
  tween={from:offset,delta,start:null,duration:Math.min(850,Math.max(380,Math.abs(delta)*.7))};wake();
 }
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>go(i)));
 // Pointer down freezes at the exact current position; only a genuine drag suppresses the click.
 viewport.addEventListener('pointerdown',e=>{
  if(drag||e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0)||!period)return;
  tween=null;sleep();drag={id:e.pointerId,type:e.pointerType,startX:e.clientX,lastX:e.clientX,startY:e.clientY,startOffset:offset,moved:false};
 },{passive:true});
 function moveDrag(e){
  if(!drag||e.pointerId!==drag.id)return;
  drag.lastX=e.clientX;const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(!drag.moved){
   if(drag.type==='touch'&&Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)*1.35){endDrag(e,true);return}
   if(Math.abs(dx)<5||(drag.type==='touch'&&Math.abs(dx)<Math.abs(dy)))return;
   drag.moved=true;visual.classList.add('kv-dragging');
   try{viewport.setPointerCapture(e.pointerId)}catch(_){}
  }
  offset=drag.startOffset-dx;draw();
  if(e.cancelable)e.preventDefault();
 }
 function endDrag(e,cancelled=false){
  if(!drag||(e&&e.pointerId!==undefined&&e.pointerId!==drag.id))return;
  const old=drag;drag=null;visual.classList.remove('kv-dragging');
  if(old.moved)suppressClickUntil=performance.now()+450;
  try{if(viewport.hasPointerCapture(old.id))viewport.releasePointerCapture(old.id)}catch(_){}
  lastTime=0;wake();
 }
 window.addEventListener('pointermove',moveDrag,{passive:false});
 window.addEventListener('pointerup',endDrag,{passive:true});
 window.addEventListener('pointercancel',e=>endDrag(e,true),{passive:true});
 viewport.addEventListener('lostpointercapture',e=>endDrag(e,true),{passive:true});
 viewport.addEventListener('dragstart',e=>e.preventDefault());
 viewport.addEventListener('click',e=>{
  if(e.detail!==0&&performance.now()<suppressClickUntil){suppressClickUntil=0;e.preventDefault();e.stopImmediatePropagation()}
 },true);
 // Keyboard focus and reduced-motion preferences keep the focused artwork steady.
 visual.addEventListener('focusin',()=>{if(keyboardFocus()&&!tween)sleep()});
 visual.addEventListener('focusout',()=>setTimeout(wake,0));
 document.addEventListener('visibilitychange',()=>{if(document.hidden){tween=null;sleep()}else wake()});
 dialog.addEventListener('close',()=>setTimeout(wake,0));
 if(typeof IntersectionObserver==='function'){
  const observer=new IntersectionObserver(entries=>{onScreen=entries.some(e=>e.isIntersecting);if(!onScreen){tween=null;sleep()}else wake()},{threshold:.02});observer.observe(visual);
 }
 if(typeof ResizeObserver==='function')new ResizeObserver(measure).observe(viewport);else window.addEventListener('resize',measure);
 // Preserve the earlier small interactive depth effect; the strip itself never pauses on hover.
 function paint(){parallaxFrame=0;visual.style.setProperty('--kv-x',(px*4).toFixed(2)+'px');visual.style.setProperty('--kv-y',(py*4).toFixed(2)+'px');visual.style.setProperty('--kv-inset-x',(-px*7).toFixed(2)+'px');visual.style.setProperty('--kv-inset-y',(-py*7).toFixed(2)+'px');visual.style.setProperty('--kv-star-angle',(px*9).toFixed(2)+'deg')}
 function reset(){if(parallaxFrame)cancelAnimationFrame(parallaxFrame);px=0;py=0;paint()}
 visual.addEventListener('pointermove',e=>{
  if(drag||reduced.matches||!fine.matches||e.pointerType!=='mouse')return;
  const b=visual.getBoundingClientRect();if(!b.width||!b.height)return;
  px=Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1));py=Math.max(-1,Math.min(1,(e.clientY-b.top)/b.height*2-1));if(!parallaxFrame)parallaxFrame=requestAnimationFrame(paint);
 },{passive:true});
 visual.addEventListener('pointerleave',reset,{passive:true});
 visual.addEventListener('pointercancel',reset,{passive:true});window.addEventListener('blur',()=>{endDrag();reset()});
 if(reduced.addEventListener)reduced.addEventListener('change',()=>{reset();tween=null;sleep();if(reduced.matches&&activeLogical>=0&&period){offset=period+activeLogical*step;draw()}else wake()});
 if(fine.addEventListener)fine.addEventListener('change',reset);
 measure();wake();
})();

/* Reveal items as they approach the viewport; filtered/added cards get the same treatment. */
(function initScrollMotion(){
 if(typeof IntersectionObserver!=='function'||typeof window.matchMedia!=='function')return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)return;
 const selector='.section-heading,.toolbar,.subheading,.work-card,.post-item,.journal-content,.journal-card,.about-title,.about-layout,.pkta-intro-photo,.pkta-intro-text,.price-heading,.follow-banner,.contact,.footer-top';
 const seen=new WeakSet(),pending=new Set();
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){e.target.classList.add('is-revealed');observer.unobserve(e.target);pending.delete(e.target)}
 },{threshold:.04,rootMargin:'0px 0px 90px 0px'});
 function register(){
  for(const el of pending)if(!el.isConnected){observer.unobserve(el);pending.delete(el)}
  document.querySelectorAll(selector).forEach((el,i)=>{
   if(seen.has(el))return;seen.add(el);pending.add(el);el.classList.add('scroll-reveal');el.style.setProperty('--reveal-delay',Math.min(i%4,3)*55+'ms');observer.observe(el);
  });
 }
 register();
 // A category/search change replaces the cards rather than mutating the old ones.
 if(typeof MutationObserver==='function'){
  const works=document.querySelector('#works');if(works)new MutationObserver(register).observe(works,{childList:true,subtree:true});
 }
 document.addEventListener('focusin',e=>{const el=e.target.closest?.('.scroll-reveal');if(el){el.classList.add('is-revealed');observer.unobserve(el);pending.delete(el)}});
 if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches){document.querySelectorAll('.scroll-reveal').forEach(el=>el.classList.add('is-revealed'));observer.disconnect();pending.clear()}});
})();
