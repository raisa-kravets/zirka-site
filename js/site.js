(() => {
 const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('.site-nav');
 if(menu&&nav){
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
  nav.addEventListener('click',event=>{if(event.target.closest('a')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}nav.querySelector('details')?.removeAttribute('open')}});
  document.addEventListener('click',e=>{const more=nav.querySelector('details');if(more?.open&&!more.contains(e.target))more.open=false});
 }
 const photos=[...document.querySelectorAll('a[data-lightbox]')];
 if(photos.length && typeof HTMLDialogElement!=='undefined'){
  const d=document.createElement('dialog');d.className='lightbox';d.setAttribute('aria-label','Перегляд фотографії');
  d.innerHTML='<div class="lightbox-top"><strong></strong><button type="button" aria-label="Закрити фотографію">Закрити ×</button></div><img alt="">';
  document.body.append(d);
  const img=d.querySelector('img'),label=d.querySelector('strong'),close=d.querySelector('button');
  let last=null;
  photos.forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();last=a;img.src=a.href;img.alt=a.dataset.lightbox;label.textContent=a.dataset.lightbox;d.showModal()}));
  close.addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>last?.focus());
 }
 const frame=document.getElementById('calculator-frame');
 if(frame){
  let observer;
  const setup=()=>{
   try{
    const doc=frame.contentDocument, main=doc?.querySelector('main'), head=doc?.querySelector('header');
    if(!main)return;
    observer?.disconnect();
    if(frame.dataset.embed==='inline'&&!doc.getElementById('inline-calculator-style')){
     const style=doc.createElement('style');
     style.id='inline-calculator-style';
     style.textContent='body{background:transparent!important}header,main>footer{display:none!important}main{max-width:none!important;margin:0!important;padding:0!important}';
     doc.head.append(style);
    }
    const sync=()=>{
     const height=Math.ceil(main.getBoundingClientRect().bottom+8);
     if(height>0&&Math.abs(frame.getBoundingClientRect().height-height)>1)frame.style.height=height+'px';
    };
    observer=new ResizeObserver(sync);observer.observe(main);if(head)observer.observe(head);sync();
   }catch(e){/* keep the calculator visible at the default frame height */}
  };
  frame.addEventListener('load',setup);
  if(frame.contentDocument?.readyState==='complete')setup();
 }
})();

(() => {
 const page=document.querySelector('.workshop-page');
 if(!page)return;
 page.classList.add('workshop-enhanced');
 const buttons=[...page.querySelectorAll('[data-filter]')], cards=[...page.querySelectorAll('[data-category]')], guides=[...page.querySelectorAll('[data-guide]')];
 const byKey=new Map(guides.map(guide=>[guide.dataset.guide,guide]));
 let filter='all',active=null,lastLink=null;
 const selectFilter=key=>{
   filter=key;
   page.querySelector('.workshop-grid').classList.toggle('is-filtered',key!=='all');
   buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===key)));
   cards.forEach(card=>card.hidden=key!=='all'&&card.dataset.category!==key);
 };
 const showGuide=key=>{
   active=byKey.has(key)?key:null;
   guides.forEach(guide=>guide.hidden=guide.dataset.guide!==active);
   if(active&&filter!=='all'&&filter!==active)selectFilter(active);
 };
 const readHash=()=>location.hash.slice(1);
 showGuide(readHash());
 buttons.forEach(button=>button.addEventListener('click',()=>{
   selectFilter(button.dataset.filter);
   if(active&&filter!=='all'&&filter!==active){
     showGuide(null);history.replaceState(null,'',location.pathname+location.search);
   }
 }));
 page.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
   const key=link.hash.slice(1);
   if(!byKey.has(key)||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();lastLink=link;showGuide(key);
   if(readHash()!==key)history.pushState(null,'','#'+key);
   const guide=byKey.get(key);guide.focus({preventScroll:true});guide.scrollIntoView({block:'start',behavior:'instant'});
 }));
 page.querySelectorAll('.workshop-close').forEach(button=>button.addEventListener('click',()=>{
   const previous=active;showGuide(null);history.replaceState(null,'',location.pathname+location.search);
   const returnTo=lastLink&&lastLink.closest('[data-category]')?.dataset.category===previous?lastLink:page.querySelector('[data-category="'+previous+'"] .workshop-open');
   returnTo?.focus();
 }));
 window.addEventListener('popstate',()=>{showGuide(readHash());if(active)byKey.get(active).scrollIntoView({block:'start'})});
 if(active)requestAnimationFrame(()=>byKey.get(active).scrollIntoView({block:'start'}));
})();
