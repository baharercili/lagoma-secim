/* Lagoma selection UI | keep all data, links and edit handlers in the existing gallery. */
(() => {
 'use strict';
 if (new URLSearchParams(location.search).get('classic') === '1') return;
 const $ = id => document.getElementById(id);
 const el = (tag, cls, label) => {
   const n = document.createElement(tag);
   n.className = cls;
   if(label) n.textContent = label;
   return n;
 };
 const paths = {
   album:'M4 5h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 17l6-6 5 5 3-3 6 6M17 9a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
   heart:'M12 21C8 17.7 2 13.3 2 7.9A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 2.9c0 5.4-6 9.8-10 13.1Z',
   star:'M10 3c.6 5.7 2.6 8 8 9-5.4.9-7.4 3.4-8 9-.8-5.6-2.8-8.1-8-9 5.2-1 7.2-3.3 8-9ZM19 2v5m-2.5-2.5h5',
   pin:'M8.5 17h7M10 21h4M8.5 14C8.5 12 5 11 5 8a7 7 0 0 1 14 0c0 3-3.5 4-3.5 6',
   flag:'M5 22V4c4-5 9 4 15-1v11c-6 5-11-4-15 1',
   angle:'M3 7h4l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 1-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
   cut:'M4 4h7m4 0h2m3 0v2m0 4v2m0 4v4h-4m-4 0h-2m-4 0H4v-2m0-4v-2m0-4V4Zm5 5h6v6H9Z',
   list:'M10 6h11m-11 6h11m-11 6h11M3 5l1 1 2-2M3 11l1 1 2-2M3 18h2',
   video:'M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm12 4 6-3v10l-6-3',
   folder:'M2 6q0-2 2-2h5l2 3h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Zm0 4h20',
   stack:'M6 8q0-2 2-2h11q2 0 2 2v11q0 2-2 2H8q-2 0-2-2ZM3 16V5q0-2 2-2h11',
   grid:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',
   cards:'M3 4h18v11H3ZM4 19h10m4 0h2',
   search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
   sliders:'M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
   undo:'M9 5 3 11l6 6M4 11h10q7 0 7 8',
   info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM11 11h1v6m-1 0h2m-1-10v.4',
   banner:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 15h20m-7-5h3m-1.5-1.5v3',
   note:'M12 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M18 3l3 3-10 10-4 1 1-4Z',
   more:'M5 12h.01M12 12h.01M19 12h.01',
   close:'M6 6l12 12M18 6 6 18'
 };
 function icon(key){
   const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 24 24');
   svg.setAttribute('aria-hidden','true');
   svg.classList.add('lgIcon');
   const p = document.createElementNS(svg.namespaceURI,'path');
   p.setAttribute('d',paths[key]);
   if(key==='more')p.setAttribute('stroke-width','3.5');
   svg.append(p);
   return svg;
 }
 function button(cls, key, title, action, label){
   const b=el('button',cls);
   b.type='button'; b.title=title; b.setAttribute('aria-label',title);
   if(key)b.append(icon(key));
   if(label)b.append(el('span','',label));
   b.onclick=action;
   return b;
 }
 function sheet(id, title){
   const dialog=el('dialog','lgSheet'); dialog.id=id;
   const bar=el('div','sheetHead'), h=el('h2','',title);
   h.id=id+'Title';dialog.setAttribute('aria-labelledby',h.id);
   const close=button('lgDone',null,'Bitti',()=>dialog.close(),'Bitti');
   bar.append(h,close);
   const content=el('div','sheetBody');dialog.append(bar,content);
   document.body.append(dialog);
   dialog.addEventListener('click',e=>{
     if(e.target!==dialog)return;
     const r=dialog.getBoundingClientRect();
     if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
   });
   return {content,show:()=>{dialog.showModal();content.scrollTop=0}};
 }
 const menu=sheet('lgMenu','Diğer'), help=sheet('lgHelp','Galeri bilgileri'), filters=sheet('lgFilters','Filtreler');
 const rail=el('aside','lgRail'), dock=el('nav','lgDock'), logo=el('a','lgLogo');
 logo.href=$('normalList').href;
 const mark=el('span','lgMark');mark.append(icon('album'));logo.append(mark,el('b','','LAGOMA'));
 rail.append(logo);dock.setAttribute('aria-label','Galeri sekmeleri');
 const sections=[
   ['Galeri',['normalList','album','Styling seçimi','Seçim'],['wowList','heart','Beğeniler','Beğeni'],['inspirationList','pin','İlham'],['cutoutList','cut','Dekupe']],
   ['İş akışı',['revisionList','flag','Revize','Revize'],['angleList','angle','Açı istekleri','Açı'],['missingList','list','Styling eksikleri']],
   ['Influencer',['videoList','video','Videolar'],['photoList','stack','Fotoğraflar'],['rawList','folder','Ham çekimler']]
 ];
 const links=[];
 function navLink(parent,id,key,title){
   const a=el('a','lgNav');a.append(icon(key),el('span','',title));parent.append(a);
   links.push({a,id});
 }
 for(const [label,...items] of sections){
   const group=el('nav','lgGroup');group.setAttribute('aria-label',label);
   group.append(el('h2','',label));rail.append(group);
   const extra=el('nav','lgGroup');
   for(const [id,key,title,short] of items){
     navLink(group,id,key,title);
     if(short)navLink(dock,id,key,short);else navLink(extra,id,key,title);
   }
   if(extra.children.length){extra.prepend(el('h2','',label));menu.content.append(extra)}
 }
 const other=button('lgNav','more','Diğer sekmeler',menu.show,'Diğer');
 dock.append(other);
 rail.append(button('lgNav lgAbout','info','Galeri bilgileri',help.show,'Galeri bilgileri'));
 document.body.append(rail,dock);
 const origin=document.querySelector('#app .lists');
 function syncLinks(){
   for(const {a,id} of links){
     const original=$(id);
     a.href=original.href;a.hidden=original.hidden;
     a.title=original.textContent.trim();
     if(original.matches('[aria-current=page]'))a.setAttribute('aria-current','page');
     else a.removeAttribute('aria-current')
   }
   other.classList.toggle('isCurrent',!!menu.content.querySelector('[aria-current=page]'))
 }
 new MutationObserver(syncLinks).observe(origin,{subtree:true,attributes:true,childList:true});
 syncLinks();
 const top=document.querySelector('#app .title');
 const meta=el('div','lgMeta'), head=el('div','lgHeading'), info=button('lgCircle','info','Galeri bilgileri',help.show);
 meta.append($('status'),info);head.append($('pageTitle'),meta);
 top.prepend(head);
 const intro=$('wowIntro'), backup=intro.nextElementSibling;
 help.content.append(intro,backup,$('shareNotice'),$('cardHelp55'),$('hmView'));
 if(!$('app').classList.contains('missing')&&new URLSearchParams(location.search).get('sekme')!=='dekupe'){
   help.content.prepend(el('p','','Fotoğrafa çift dokunarak beğen, tek dokunarak büyüt. Beğeniyi kaldırmak için kalbe dokun. Beğeni, Kalsın veya Gitsin kararını değiştirmez.'));
 }
 if($('app').classList.contains('missing'))top.append(intro,backup);
 const controls=$('tools').firstElementChild;controls.className='wrap lgControls';
 const tools=el('div','lgBar'), search=el('label','lgSearch');
 search.append(icon('search'),$('q'));
 const layouts=el('div','lgViews');layouts.setAttribute('role','group');layouts.setAttribute('aria-label','Görünüm');
 const view=$('cardView55');
 for(const [value,key,label] of [['secim','stack','Gruplu seçim'],['grupsuz','grid','Tüm görseller'],['kart','cards','Ürün kartları']]){
   const b=button('lgView',key,label,()=>{if(view.value!==value){view.value=value;view.dispatchEvent(new Event('change',{bubbles:true}))}});
   b.dataset.value=value;layouts.append(b)
 }
 const filter=button('lgFilter','sliders','Filtreler',filters.show,'Filtreler'), bubble=el('b','lgCount');
 filter.append(bubble);filter.setAttribute('aria-haspopup','dialog');
 const undo=$('undo');undo.replaceChildren(icon('undo'));undo.title='Son seçimi geri al';undo.setAttribute('aria-label',undo.title);
 tools.append($('stylingTypes'),search,filter,layouts,undo);
 controls.prepend(tools);
 const modes=$('modes');modes.prepend($('all'));modes.append($('notes'));
 modes.setAttribute('role','group');modes.setAttribute('aria-label','Seçim durumu');
 const rows=el('div','lgRows');
 const selects=['family','model','styleShade','siteFilter','coverage69','sort76','cardView55'];
 for(const id of selects){
   const s=$(id),row=el('label','lgRow');
   row.append(el('span','',s.getAttribute('aria-label')),s);
   rows.append(row)
 }
 const tags=el('div','lgTags');
 tags.append($('groupFilter'),$('noWow'),$('withText'));
 const clear=button('lgReset',null,'Filtreleri sıfırla',()=>{
   const u=new URL(location.href);
   for(const key of [...u.searchParams.keys()])if(!['sekme','galeri','v','gorunum'].includes(key))u.searchParams.delete(key);
   location.assign(u.href)
 },'Filtreleri sıfırla');
 filters.content.append(rows,tags,clear);
 function decorate(){
   const keys={requestAngle:'angle',makeBanner:'banner',moreTools:'more',revFlag:'flag',write:'note'};
   for(const b of document.querySelectorAll(':is(#grid,#localActions) .actionLine>button:not(:has(svg))')){
     const key=keys[Array.from(b.classList).find(c=>keys[c])];
     if(!key)continue;
     if(key==='more')b.textContent='Diğer';
     b.prepend(icon(key));
   }
 }
 function sync(){
   decorate();
   layouts.hidden=view.hidden;
   for(const b of layouts.children)b.setAttribute('aria-pressed',String(b.dataset.value===view.value));
   const active=selects.filter(id=>id!=='cardView55'&&!$(id).hidden&&$(id).selectedIndex>0).length+
     [...tags.querySelectorAll('[aria-pressed=true]')].filter(b=>!b.closest('[hidden]')).length;
   bubble.hidden=!active;bubble.textContent=active;
   filter.classList.toggle('hasFilters',!!active);
   filter.setAttribute('aria-label','Filtreler'+(active?' · '+active+' etkin':''));
   for(const bar of [modes,$('auditModes')]){
     const on=bar.querySelector('[aria-pressed=true]');
     if(bar.hidden||!on)continue;
     const d=on.getBoundingClientRect(),r=bar.getBoundingClientRect();
     if(d.left<r.left||d.right>r.right)bar.scrollLeft+=d.left-r.left-12;
   }
 }
 let tick;
 const refresh=()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;sync()})};
 const observer=new MutationObserver(refresh);
 observer.observe($('grid'),{childList:true,subtree:true});
 observer.observe($('localActions'),{childList:true,subtree:true});
 observer.observe(view,{attributes:true});
 observer.observe($('tools'),{attributes:true});
 filters.content.addEventListener('change',refresh);
 tags.addEventListener('click',refresh);
 const saveState=()=>{$('status').classList.toggle('ok',$('status').textContent==='Ortak kayıt')};
 new MutationObserver(saveState).observe($('status'),{childList:true});saveState();
 document.addEventListener('keydown',e=>{
   if(e.defaultPrevented||e.isComposing||document.querySelector('dialog[open]')||$('tools').hidden)return;
   if(e.target.closest('textarea,input,select,[contenteditable]'))return;
   if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();$('q').focus()}
 });
 /* Single tap opens the photo. Double tap only sets a like, the heart can also undo it. */
 let pending;
 const cancel=()=>{if(pending)clearTimeout(pending.timer);pending=null};
 const pop=(x,y,host)=>{
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const heart=icon('heart');heart.classList.add('lgPop');
   heart.style.left=x+'px';heart.style.top=y+'px';
   host.append(heart);
   setTimeout(()=>heart.remove(),750);
 };
 function likeFor(surface){
   if(surface.id==='big'){
     if(!$('zoom').open||$('wowZoom').hidden||!$('drawHint').hidden||!$('editor').hidden)return;
     return $('wowZoom')
   }
   if(surface.id==='localPhoto')return $('localActions').querySelector('.cardWow');
   return surface.closest('article')?.querySelector('button.wow,button.cardWow')
 }
 document.addEventListener('click',e=>{
   const target=e.target.closest('#grid .frame .photo,#grid .big55,#big,#localPhoto');
   if(!target||e.detail===0||e.target.closest('.expand')||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey){cancel();return}
   const b=likeFor(target);
   if(!b||b.disabled||b.hidden||!b.onclick){cancel();return}
   const now=performance.now(),x=e.clientX,y=e.clientY;
   const double=pending&&pending.target===target&&pending.b===b&&now-pending.at<325&&Math.hypot(x-pending.x,y-pending.y)<45;
   cancel();
   if(double){
     e.preventDefault();e.stopImmediatePropagation();
     const host=target.closest('dialog')||document.body;
     if(b.getAttribute('aria-pressed')!=='true')b.click();
     pop(x,y,host);
     return
   }
   const open=target.onclick;
   if(open){e.stopImmediatePropagation();e.preventDefault()}
   const image=target.querySelector('img')||target, src=image.src;
   pending={target,b,x,y,at:now,timer:setTimeout(()=>{
     pending=null;
     if(open&&target.isConnected&&image.src===src&&!document.querySelector('dialog[open]'))open.call(target,e)
   },325)}
 },true);
 document.addEventListener('pointercancel',cancel,true);
 document.addEventListener('dragstart',cancel,true);
 window.addEventListener('scroll',cancel,{passive:true});
 document.documentElement.classList.add('ios');
 refresh();
})();
