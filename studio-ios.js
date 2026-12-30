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
   sequence:'M4 5h11M4 10h8M4 15h5M18 8v12m-4-4 4 4 4-4',
   grip:'M4 7h16M4 12h16M4 17h16',
   up:'M5 11l7-7 7 7M12 5v15',down:'M5 13l7 7 7-7M12 19V4',
   first:'M5 4h14M6 14l6-6 6 6M12 8v13',last:'M5 20h14M6 10l6 6 6-6M12 16V3',
   check:'M4 12l5 5L20 6',
   prev:'M15 5l-7 7 7 7',
   next:'M9 5l7 7-7 7',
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
   help.content.prepend(el('p','','Fotoğrafı tek dokunuşla aç, sağa veya sola kaydırarak gez. Telefonda tam ekrandayken Kalsın veya Gitsin’e dokununca sıradaki fotoğraf açılır. Seçili karara tekrar dokunursan oy değişmeden ilerlersin. Çift dokunarak beğen. Beğeniyi kaldırmak için kalbe dokun. Beğeni, Kalsın veya Gitsin kararını değiştirmez.'));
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
 /* Photo library. Keep the actual mode controls, votes and share links. */
 let photoHeader;
 function installPhotoHeader(){
   document.documentElement.classList.add('photoLibrary');
   const chooser=sheet('lgAlbums','Fotoğrafları göster'),panel=$('lgAlbums');
   const label=el('span','lgAlbumName','Galeri'),count=el('span','lgTotal');
   const select=button('lgAlbumTitle',null,'Seçim durumu',chooser.show);
   const arrow=el('span','lgDisclosure');arrow.append(icon('next'));
   select.append(label,arrow);select.setAttribute('aria-haspopup','dialog');
   select.setAttribute('aria-controls',panel.id);
   const title=$('pageTitle'),heading=el('div','lgAlbumHeading'),sub=el('div','lgAlbumSub');
   title.replaceChildren(select);sub.append(count,$('status'));heading.append(title,sub);
   chooser.content.append(modes);
   modes.addEventListener('click',e=>{if(e.target.closest('button:not(:disabled)'))panel.close()});
   help.content.prepend($('summary'));
   head.remove();
   const details=button('lgNav lgDetails','info','Galeri bilgileri',()=>{$('lgMenu').close();help.show()},'Galeri bilgileri');
   menu.content.append(details);
   const actions=el('div','lgQuick'),field=$('q');
   const searchBtn=button('lgFind','search','Ara',()=>toggleSearch(true));
   const cancel=button('lgCancel',null,'Aramayı kapat',()=>toggleSearch(false),'Bitti');
   search.append(cancel);
   function toggleSearch(on){
     tools.classList.toggle('searching',on);
     if(on)field.focus();
     else{
       if(field.value){field.value='';field.dispatchEvent(new Event('input',{bubbles:true}))}
       field.blur();searchBtn.focus({preventScroll:true})
     }
   }
   field.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();toggleSearch(false)}});
   document.addEventListener('keydown',e=>{
     if((e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&
       !e.target.closest('textarea,input,select,[contenteditable]')&&!document.querySelector('dialog[open]')&&
       window.matchMedia('(max-width:760px)').matches){e.preventDefault();toggleSearch(true)}
   },true);
   actions.append(searchBtn,filter,undo);
   tools.prepend(heading);tools.append(actions);
   if(field.value)tools.classList.add('searching');
   for(const link of links)if(link.id==='normalList')link.a.lastElementChild.textContent='Galeri';
   const update=()=>{
     const selected=modes.querySelector('button[aria-pressed=true]')||$('all');
     const name=selected.id==='all'||!selected.querySelector('.modeCount')?'Galeri':selected.textContent.replace(/\s*\d+\s*$/,'').trim();
     const n=selected.textContent.match(/(\d+)\s*$/)?.[1];
     const size=n==null?'':Number(n).toLocaleString('tr-TR')+' fotoğraf';
     if(label.textContent!==name)label.textContent=name;
     if(count.textContent!==size)count.textContent=size;
     select.setAttribute('aria-label',name+' · Seçim durumu');
     select.title='Seçim durumu';
   };
   new MutationObserver(update).observe(modes,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','hidden']});
   return update;
 }
 function photoDetails(){
   for(const box of $('grid').querySelectorAll('article.product55 .extra69:has(.cardWow:not([data-caption]))')){
     const code=box.querySelector('.cardWow')?.dataset.likeCode;
     const caption=box.parentElement.querySelector('.pname55 span');
     if(!code||!caption||caption.querySelector('.lgPhotoCode'))continue;
     box.querySelector('.cardWow').dataset.caption=code;
     caption.append(el('small','lgPhotoCode',(caption.textContent?'  ·  ':'')+code));
   }
   for(const a of $('grid').querySelectorAll('article.product55 .insideLink.primary:not(.lgAlbumLink)')){
     const box=a.parentElement;
     if(!box.classList.contains('hasLine'))continue;
     const line=Array.from(box.querySelectorAll('.meta69')).map(n=>n.textContent).find(t=>/\d+ \/ \d+$/.test(t));
     const position=line?.match(/(\d+) \/ (\d+)$/);
     if(!position)continue;
     const name=a.textContent;
     a.classList.add('lgAlbumLink');a.title=name;a.setAttribute('aria-label',name+' · '+position[0]);
     a.replaceChildren(icon('stack'),el('span','',position[1]+' / '+position[2]));
   }
 }
 function sync(){
   if(!$('stylingTypes').hidden){
     if(!photoHeader)photoHeader=installPhotoHeader();
     photoHeader();
     photoDetails();
   }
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
 /* Compact photo review on phones. Every command uses the original gallery action. */
 const phone=matchMedia('(max-width:760px), (max-width:960px) and (max-height:520px)');
 /* Photo order is scoped to one product or set, using the existing card-order store. */
 const ordering=(()=>{
   const groups=new Map();
   const sheet=el('dialog','lgSheet');sheet.id='photoSequence';
   const header=el('header','seqHead'), heading=el('h2','','Fotoğraf sırası');
   heading.id='seqTitle';sheet.setAttribute('aria-labelledby',heading.id);
   const cancelButton=button('seqCancel',null,'Vazgeç',()=>sheet.close(),'Vazgeç');
   const confirm=button('seqSave',null,'Sıralamayı kaydet',commit,'Kaydet');
   header.append(cancelButton,heading,confirm);
   const name=el('strong','seqProduct'),help=el('p','seqHint','Sağdaki çizgilerden sürükle veya bir kare seçip oklarla taşı.');
   const list=el('div','seqList'),foot=el('footer','seqFoot'),tools=el('div','seqTools');
   const info=el('span','seqInfo'),note=el('p','seqNote','Sıra bu tarayıcıda saklanır. Kapak değişmez.');
   info.setAttribute('role','status');note.setAttribute('role','status');
   const moves=[['first','Başa',()=>0],['up','Yukarı',()=>active-1],['down','Aşağı',()=>active+1],['last','Sona',()=>rows.length-1]].map(([glyph,label,to])=>button('seqMove',glyph,label+' taşı',()=>move(to()),label));
   tools.append(moves[0],moves[1],info,moves[2],moves[3]);foot.append(tools,note);
   sheet.append(header,name,help,list,foot);document.body.append(sheet);

   let session,rows=[],active=0,drag=null,raf=0;
   function index(lists,enabled){
     groups.clear();
     if(!enabled)return;
     for(const pics of lists){
       if(pics.length<2||pics.some(x=>x.empty69)||new Set(pics.map(x=>x.code)).size!==pics.length)continue;
       const key=key55(pics);
       if(!key||key==='cards')continue;
       if(!view55)sort55(pics,order55[key],x=>x.code);
       groups.set(key,pics)
     }
   }
   function context(local){
     if(local)return $('localGallery').orderList55;
     if(!current)return;
     const own=key55([current]);
     const contains=pics=>pics?.some(x=>x.code===current.code);
     for(const key of [dlg.orderKey55,own]){
       const pics=groups.get(key);
       if(contains(pics))return {key,pics,code:current.code}
     }
     for(const [key,pics] of groups)if(contains(pics))return {key,pics,code:current.code}
   }
   function attach(strip,pics,selected){
     if(!strip||pics.length<2||groups.get(key55(pics))!==pics)return;
     const key=key55(pics),wrap=el('div','seqStrip');
     const b=button('seqOpen','sequence','Fotoğrafları sırala',()=>open({key,pics,code:selected().code}),'Sırala');
     b.setAttribute('aria-haspopup','dialog');
     strip.before(wrap);wrap.append(strip,b)
   }
   function open(ctx){
     if(!ctx||ctx.pics.length<2||sheet.open)return;
     const {key,pics,code}=ctx;
     const original=pics.map(x=>x.code);
     if(new Set(original).size!==original.length)return;
     const record=ctx.record||pics.shop;
     session={key,original,full:record?.album?.map(x=>x.code)||original};
     name.textContent=[record?.name||pics[0].title,record?.label||pics[0].soloLabel].filter(Boolean).join(' · ');
     note.textContent='Sıra bu tarayıcıda saklanır. Kapak değişmez.';
     rows=pics.map(x=>{
       const row=el('div','seqRow'),num=el('span','seqNum'),pic=el('img','seqPic');
       pic.alt='';pic.draggable=false;pic.src=x.src;
       const label=el('span','seqCaption');
       label.append(el('strong','',x.code),el('span','',x.desc||x.scene||x.title));
       const pick=button('seqPick',null,x.code,()=>select(rows.indexOf(item)));
       const grip=el('span','seqGrip');grip.append(icon('grip'));grip.setAttribute('aria-hidden','true');
       const item={row,num,pick,code:x.code};
       pick.append(num,pic,label);row.append(pick,grip);
       grip.addEventListener('pointerdown',e=>start(e,item));
       return item
     });
     active=Math.max(0,original.indexOf(code));
     list.replaceChildren(...rows.map(x=>x.row));
     update();sheet.showModal();list.scrollTop=0;reveal()
   }
   function reveal(){
     const r=rows[active].row.getBoundingClientRect(),b=list.getBoundingClientRect();
     if(r.top<b.top)list.scrollTop+=r.top-b.top-5;
     else if(r.bottom>b.bottom)list.scrollTop+=r.bottom-b.bottom+5
   }
   function update(){
     rows.forEach(({num,pick,code},i)=>{
       num.textContent=i+1;
       pick.setAttribute('aria-pressed',String(i===active));
       pick.setAttribute('aria-label',(i+1)+'. fotoğraf · '+code)
     });
     info.textContent=(active+1)+' / '+rows.length;
     moves.forEach((b,i)=>b.disabled=i<2?active===0:active===rows.length-1);
     confirm.disabled=rows.every((x,i)=>x.code===session.original[i])
   }
   function select(i){if(drag||i<0)return;active=i;update()}
   function move(to){
     if(drag||to<0||to>=rows.length||to===active)return;
     const [item]=rows.splice(active,1);
     rows.splice(to,0,item);active=to;
     list.insertBefore(item.row,rows[to+1]?.row||null);
     update();reveal()
   }
   function start(e,item){
     if(!e.isPrimary||e.button!==0||drag)return;
     e.preventDefault();select(rows.indexOf(item));
     const row=item.row,rect=row.getBoundingClientRect();
     const pitch=rows[1].row.offsetTop-rows[0].row.offsetTop;
     if(pitch<=0)return;
     e.currentTarget.setPointerCapture(e.pointerId);
     drag={id:e.pointerId,row,pitch,dy:e.clientY-rect.top,top:rect.top,y:e.clientY,scroll:list.scrollTop,to:active};
     list.classList.add('seqMoving');
     row.classList.add('seqHeld')
   }
   function preview(){
     raf=0;
     if(!drag)return;
     const bounds=list.getBoundingClientRect();
     const edge=drag.y<bounds.top+35?-9:drag.y>bounds.bottom-35?9:0;
     const prior=list.scrollTop;
     if(edge)list.scrollTop+=edge;
     if(list.scrollTop!==prior)raf=requestAnimationFrame(preview);
     const delta=drag.y-drag.dy-drag.top+list.scrollTop-drag.scroll;
     const to=Math.min(rows.length-1,Math.max(0,active+Math.round(delta/drag.pitch)));
     drag.row.style.transform='translateY('+Math.max(-active*drag.pitch,Math.min(delta,(rows.length-1-active)*drag.pitch))+'px)';
     if(to===drag.to)return;
     drag.to=to;
     rows.forEach(({row},i)=>{
       if(i===active)return;
       const shift=i>active&&i<=to?-1:i<active&&i>=to?1:0;
       row.style.transform=shift?'translateY('+(shift*drag.pitch)+'px)':''
     });
     info.textContent=(to+1)+' / '+rows.length
   }
   function finish(e,drop){
     if(!drag||e&&e.pointerId!==drag.id)return;
     if(drop){drag.y=e.clientY;cancelAnimationFrame(raf);preview()}
     cancelAnimationFrame(raf);raf=0;
     const to=drag.to;
     list.classList.remove('seqMoving');
     drag.row.classList.remove('seqHeld');drag=null;
     for(const {row} of rows)row.style.transform='';
     if(drop&&to!==active)move(to);else update()
   }
   list.addEventListener('pointermove',e=>{
     if(!drag||drag.id!==e.pointerId)return;
     drag.y=e.clientY;if(!raf)raf=requestAnimationFrame(preview)
   });
   list.addEventListener('pointerup',e=>finish(e,true));
   for(const ev of ['pointercancel','lostpointercapture'])list.addEventListener(ev,e=>finish(e,false));
   sheet.addEventListener('close',()=>{finish(null,false);session=null;rows=[];list.replaceChildren()});
   function commit(){
     if(!session||drag||confirm.disabled)return;
     const {key,full}=session;
     const ids=rows.map(x=>x.code);
     try{
       const stored=JSON.parse(localStorage.getItem(storage55)||'{}')||{};
       // Only the slots visible in this filter can exchange places.
       const old=Array.isArray(stored[key])?stored[key]:[];
       const all=[...new Set([...old,...full,...session.original])];
       const visible=new Set(ids);
       let n=0;
       stored[key]=all.map(id=>visible.has(id)?ids[n++]:id);
       localStorage.setItem(storage55,JSON.stringify(stored));order55=stored
     }catch{note.textContent='Sıra kaydedilemedi. Tarayıcı depolama iznini kontrol et.';return}
     const onCard=!dlg.open&&!$('localGallery').open;
     const first=rows[0].code;
     if(onCard&&view55)productCards69.picked.set(key,first);
     sheet.close();refreshOrder55();
     if(onCard){
       const card=Array.from($('grid').children).find(a=>a.dataset.orderKey===key);
       card?.querySelector('.seqOpen')?.focus({preventScroll:true})
     }
     mobile.tell('Fotoğraf sırası kaydedildi.')
   }
   return {index,context,open,attach}
 })();
 window.lgOrdering=ordering;
 function mountViewer(local){
   const d=$(local?'localGallery':'zoom'), img=$(local?'localPhoto':'big');
   const stage=local?d.querySelector('.stage'):$('canvasBox');
   const prev=$(local?'localLeft':'prev'), next=$(local?'localRight':'next'), close=$(local?'localClose':'close');
   const name=$(local?'localName':'label'), summary=$(local?'localInfo':'details');
   const before=el('div','pvHead'), title=el('strong','pvTitle'), position=el('span','pvPosition');
   const rail=el('div','pvNav'), actions=el('div','pvActions'), panel=el('div','pvPanel');
   const cap=el('div','pvCap'), notice=el('div','pvNotice');
   notice.setAttribute('role','status');
   cap.append(title,position);cap.setAttribute('aria-live','polite');
   const quit=button('pvClose','close','Fotoğrafı kapat',()=>close.click());
   const back=button('pvBack','prev','Önceki fotoğraf',()=>go(-1));
   const forward=button('pvNext','next','Sonraki fotoğraf',()=>go(1));
   rail.append(back,forward);
   const sort=button('pvOrder',null,'Fotoğrafları sırala',()=>ordering.open(ordering.context(local)),'Sırala');
   sort.setAttribute('aria-haspopup','dialog');
   before.append(quit,cap,sort,rail);
   actions.setAttribute('role','group');actions.setAttribute('aria-label','Hızlı seçim');
   panel.id=local?'pvLocalDetails':'pvDetails';
   panel.setAttribute('role','region');panel.setAttribute('aria-label','Fotoğraf ayrıntıları');
   const defs=[
     ['keep','check','Kalsın',local?'#localActions .pick .k':'#pick .k'],
     ['drop','close','Gitsin',local?'#localActions .pick .g':'#pick .g'],
     ['like','heart','Beğen',local?'#localActions .cardWow':'#wowZoom'],
     ['flag','flag','Revize',local?'#localActions .actionLine .revFlag':'#revisionBox .revFlag'],
     ['angle','angle','Açı',local?'#localActions .actionLine .requestAngle':'#revisionBox .requestAngle']
   ];
   // Repeating a decision (including a shared one) only navigates.
   const sameVote=(key,source)=>(key==='keep'||key==='drop')&&source.disabled&&source.getAttribute('aria-pressed')==='true';
   const commands=defs.map(([key,glyph,label,selector])=>{
     const b=button('pvAct pv-'+key,glyph,label,()=>{
       const source=d.querySelector(selector);
       if(!source||source.hidden)return;
       if(sameVote(key,source)){go(1);return}
       if(source.disabled)return;
       source.click();
       sync()
     },label);
     actions.append(b);
     return {key,label,selector,b}
   });
   const more=button('pvAct pv-more','more','Diğer işlemler',()=>expand(!d.classList.contains('pvOpen')),'Diğer');
   more.setAttribute('aria-controls',panel.id);
   actions.append(more);
   const lower=local?[$('localNav'),$('localInfo'),$('localStrip'),$('localActions')]:
     [$('revisionBox'),$('zoomFile'),$('label'),$('details'),$('angles'),$('modalStatus'),$('coverModalError'),$('wowInfo'),$('pick'),$('promptBox'),d.querySelector('.annotate'),$('others')];
   const original=lower.map(node=>[node,document.createComment('photo details')]);
   let held, lastCode='', ignoreUntil=0;
   function expand(show){
     if(!d.classList.contains('pv'))return;
     if(!local&&(!$('drawHint').hidden||!$('editor').hidden))show=true;
     d.classList.toggle('pvOpen',show);
     more.setAttribute('aria-expanded',String(show));
     more.setAttribute('aria-label',show?'Ayrıntıları kapat':'Diğer işlemler');
     more.lastChild.textContent=show?'Kapat':'Diğer';
     if(show){
       panel.scrollTop=0;
       const current=panel.querySelector('.thumbs [aria-pressed=true],#localStrip [aria-pressed=true]');
       if(current)current.parentElement.scrollLeft=current.offsetLeft-current.parentElement.offsetLeft-current.parentElement.clientWidth/2+current.offsetWidth/2
     }
   }
   function sync(){
     if(!d.open||!d.classList.contains('pv'))return;
     const parts=summary.textContent.split(' · ');
     const code=local?parts.find(x=>/^[A-Z][0-9A-F]{3,}$/i.test(x)):$('wowZoom').dataset.likeCode;
     const number=local?parts[0]:$('pos').textContent;
     const id=code||summary.textContent;
     if(lastCode!==id){lastCode=id;held=null;panel.scrollTop=0}
     title.textContent=name.textContent;
     position.textContent=[code,number].filter(Boolean).join('  ·  ');
     back.disabled=prev.disabled;forward.disabled=next.disabled;
     const marking=!local&&(!$('drawHint').hidden||!$('editor').hidden);
     sort.hidden=marking||!ordering.context(local);
     for(const {key,label,selector,b} of commands){
       const source=d.querySelector(selector);
       b.hidden=!source||source.hidden;
       if(b.hidden)continue;
       const on=source.getAttribute('aria-pressed')==='true';
       const repeat=sameVote(key,source);
       b.disabled=marking||(source.disabled&&!repeat);
       b.setAttribute('aria-pressed',String(on));
       b.setAttribute('aria-label',source.getAttribute('aria-label')||source.title||label);
       b.title=repeat?label+' seçili · Sıradaki fotoğrafa geç':source.title||label;
       const text=on?({flag:source.textContent.includes('bitir')?'Bitir':'Revizede',angle:'İstendi',like:'Beğenildi'})[key]||label:label;
       b.lastChild.textContent=text;
     }
     const conflict=d.querySelector('.pick[data-conflict=true]');
     const err=!local&&[$('revError'),$('coverModalError')].find(n=>!n.hidden&&n.textContent.trim());
     notice.textContent=err?err.textContent:conflict?'Oylar farklı':'';
     notice.hidden=!notice.textContent;
     if(marking&&!d.classList.contains('pvOpen'))expand(true)
   }
   function go(direction){
     if(!d.open||img.hidden||(!local&&(!$('drawHint').hidden||!$('editor').hidden)))return;
     const control=direction<0?prev:next;
     if(control.disabled)return;
     const was=lastCode;
     control.click();sync();
     if(lastCode!==was){
       expand(false);
       if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&img.animate)
         img.animate([{transform:'translateX('+(direction*18)+'px)',opacity:.7},{transform:'translateX(0)',opacity:1}],{duration:155,easing:'ease-out'})
     }
   }
   function setup(){
     if(phone.matches===d.classList.contains('pv'))return;
     if(phone.matches){
       for(const [node,marker] of original){node.before(marker);panel.append(node)}
       d.prepend(before);d.append(notice,panel,actions);
       d.classList.add('pv');expand(false);sync()
     }else{
       held=null;
       d.classList.remove('pv','pvOpen');
       for(const [node,marker] of original)marker.replaceWith(node);
       for(const node of [before,notice,panel,actions])node.remove()
     }
   }
   phone.addEventListener('change',setup);setup();
   const watch=new MutationObserver(sync);
   for(const node of (local?[$('localActions'),$('localInfo'),$('localName')]:[$('revisionBox'),$('pick'),$('wowZoom'),$('pos'),$('details'),$('coverModalError')])){
     watch.observe(node,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-pressed','disabled']})
   }
   watch.observe(d,{attributes:true,attributeFilter:['open']});
   d.addEventListener('close',()=>{held=null;lastCode='';ignoreUntil=0;expand(false)});
   d.addEventListener('lg-photo',e=>{
     if(!d.classList.contains('pv'))return;
     sync();expand(!!e.detail);
   });
   if(!local){
     $('regions').addEventListener('click',e=>{if(e.target.closest('.region'))expand(true)},true);
     document.addEventListener('click',e=>{
       if(e.target.closest('.openPrompt')&&d.open){expand(true);$('promptBox').scrollIntoView({block:'nearest'})}
     });
   }
   img.addEventListener('dragstart',e=>{if(d.classList.contains('pv'))e.preventDefault()});
   img.addEventListener('pointerdown',e=>{
     if(!d.classList.contains('pv')||!e.isPrimary||e.button!==0||
       (!local&&(!$('drawHint').hidden||!$('editor').hidden))||(window.visualViewport?.scale||1)>1.01){
       held=null;return
     }
     held={x:e.clientX,y:e.clientY,pointer:e.pointerId,code:lastCode};
     if(img.setPointerCapture)img.setPointerCapture(e.pointerId)
   });
   img.addEventListener('pointercancel',()=>{held=null});
   img.addEventListener('pointerup',e=>{
     const s=held;held=null;
     if(!s||s.pointer!==e.pointerId||s.code!==lastCode||!d.classList.contains('pv'))return;
     const dx=e.clientX-s.x,dy=e.clientY-s.y;
     if(Math.max(Math.abs(dx),Math.abs(dy))>12){cancel();ignoreUntil=performance.now()+260}
     if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.35)go(dx<0?1:-1)
   });
   document.addEventListener('click',e=>{
     if(e.target===img&&performance.now()<ignoreUntil){e.preventDefault();e.stopImmediatePropagation()}
   },true)
 }
 if(new URLSearchParams(location.search).get('sekme')!=='dekupe')mountViewer(false);
 mountViewer(true);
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
