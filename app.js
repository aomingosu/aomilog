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


/* KV: horizontal loop, manual slide navigation and subtle pointer parallax. */
(function initHeroCarousel(){
 const visual=document.querySelector('.kv-carousel');
 if(!visual||typeof window.matchMedia!=='function')return;
 const track=visual.querySelector('.kv-track'),viewport=visual.querySelector('.kv-viewport'),dotGroup=visual.querySelector('.kv-dots');
 if(!track||!viewport||!dotGroup)return;
 const slides=Array.from(track.children),dots=Array.from(dotGroup.querySelectorAll('.kv-dot')),count=slides.length;
 if(count<2||dots.length!==count)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const fine=window.matchMedia('(hover: hover) and (pointer: fine)');
 const clone=slides[0].cloneNode(true);clone.classList.remove('is-active');clone.setAttribute('aria-hidden','true');clone.inert=true;track.append(clone);
 visual.classList.add('kv-ready');dotGroup.hidden=false;
 let active=0,position=0,moving=false,hovered=false,onScreen=true,timer=0,finishTimer=0,frame=0,x=0,y=0;
 const dwell=4600,transitionMs=780;
 function clearAuto(){if(timer)clearTimeout(timer);timer=0}
 function canAuto(){return !reduced.matches&&!hovered&&onScreen&&!document.hidden&&!dialog.open&&!visual.contains(document.activeElement)}
 function schedule(){clearAuto();if(!moving&&canAuto())timer=setTimeout(()=>{timer=0;if(canAuto())go(active===count-1?count:active+1)},dwell)}
 function setActive(i){
  active=i;
  slides.forEach((slide,j)=>{const selected=i===j;slide.classList.toggle('is-active',selected);slide.inert=!selected;slide.setAttribute('aria-hidden',String(!selected))});
  dots.forEach((dot,j)=>{dot.classList.toggle('is-active',i===j);if(i===j)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')});
 }
 function jump(i){track.classList.add('kv-no-transition');track.style.setProperty('--kv-index',String(i));track.getBoundingClientRect();track.classList.remove('kv-no-transition');position=i}
 function finish(){
  if(!moving)return;
  clearTimeout(finishTimer);finishTimer=0;moving=false;
  if(position===count)jump(0);
  schedule();
 }
 function go(target){
  if(moving||!Number.isInteger(target)||target<0||target>count)return;
  const next=target%count;
  if(next===active)return;
  clearAuto();setActive(next);
  if(reduced.matches){jump(next);schedule();return}
  position=target;moving=true;track.style.setProperty('--kv-index',String(position));
  finishTimer=setTimeout(finish,transitionMs+100);
 }
 track.addEventListener('transitionend',e=>{if(e.target===track&&e.propertyName==='transform')finish()});
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>go(i)));
 visual.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;clearAuto()}},{passive:true});
 visual.addEventListener('pointerleave',()=>{hovered=false;reset();schedule()},{passive:true});
 visual.addEventListener('focusin',clearAuto);visual.addEventListener('focusout',()=>setTimeout(schedule,0));
 document.addEventListener('visibilitychange',schedule);
 dialog.addEventListener('close',()=>setTimeout(schedule,0));
 dialog.addEventListener('click',clearAuto);
 if(typeof IntersectionObserver==='function'){
  const observer=new IntersectionObserver(entries=>{onScreen=entries.some(e=>e.isIntersecting);schedule()},{threshold:.12});observer.observe(visual);
 }
 // Touch swipe: the vertical page scroll remains native.
 let touch=null,suppressClickUntil=0;
 viewport.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')touch={id:e.pointerId,x:e.clientX,y:e.clientY}},{passive:true});
 viewport.addEventListener('pointerup',e=>{
  if(!touch||touch.id!==e.pointerId)return;
  const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){suppressClickUntil=Date.now()+400;go(dx<0?(active===count-1?count:active+1):(active+count-1)%count)}
 },{passive:true});
 viewport.addEventListener('pointercancel',()=>{touch=null},{passive:true});
 viewport.addEventListener('click',e=>{if(Date.now()<suppressClickUntil){e.preventDefault();e.stopPropagation()}},true);
 function paint(){frame=0;visual.style.setProperty('--kv-x',(x*4).toFixed(2)+'px');visual.style.setProperty('--kv-y',(y*4).toFixed(2)+'px');visual.style.setProperty('--kv-inset-x',(-x*7).toFixed(2)+'px');visual.style.setProperty('--kv-inset-y',(-y*7).toFixed(2)+'px');visual.style.setProperty('--kv-star-angle',(x*9).toFixed(2)+'deg')}
 function reset(){if(frame)cancelAnimationFrame(frame);x=0;y=0;paint()}
 visual.addEventListener('pointermove',e=>{
  if(reduced.matches||!fine.matches||e.pointerType!=='mouse')return;
  const b=visual.getBoundingClientRect();if(!b.width||!b.height)return;
  x=Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1));y=Math.max(-1,Math.min(1,(e.clientY-b.top)/b.height*2-1));if(!frame)frame=requestAnimationFrame(paint);
 },{passive:true});
 visual.addEventListener('pointercancel',reset,{passive:true});window.addEventListener('blur',reset);
 if(reduced.addEventListener)reduced.addEventListener('change',()=>{reset();if(moving){jump(active);finish()}schedule()});
 if(fine.addEventListener)fine.addEventListener('change',()=>{hovered=false;reset();schedule()});
 setActive(0);schedule();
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
