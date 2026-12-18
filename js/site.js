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
  frame.addEventListener('load',()=>{
   try{
    const doc=frame.contentDocument;
    observer?.disconnect();
    const sync=()=>{const main=doc.querySelector('main'),head=doc.querySelector('header');if(main&&head)frame.style.height=Math.ceil(main.getBoundingClientRect().height+head.getBoundingClientRect().height+8)+'px'};
    observer=new ResizeObserver(sync);observer.observe(doc.querySelector('main'));observer.observe(doc.querySelector('header'));sync();
   }catch(e){/* direct standalone link remains available */}
  });
 }
})();
