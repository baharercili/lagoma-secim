'use strict';
const rejectedGallery=(()=>{
 const filterText=t=>fold(String(t||''));
 const dom=(tag,cls,text)=>{const obj=document.createElement(tag);if(cls)obj.className=cls;if(text)obj.textContent=text;return obj};
 const control=(name,fun)=>{const btn=dom('button','',name);btn.type='button';btn.onclick=fun;return btn};
 const reasons={L2430:'Yıpranmış mekân ve yırtık döşeme',L2433:'Berjer ve çizim masası geçişi kapatıyor'};
 const note=x=>[...new Set(choices(x.code).map(r=>r.note?.trim()).filter(Boolean))].join(' · ');
 let historyOnly,atSave,flow,all=[],panel,list,more,feedback,search,filters,viewer,amount=36,focusCode='',source='',prev='',touch;
 const groups=[['','Tümü'],['galeri','Galeride elenenler'],['flow','Flow denemeleri'],['kept','Geri seçilenler'],['eslesen','Benzeri Kalsın olanlar'],['similar','Benzer kareler'],['assets','Kart görselleri'],['trash','Silinenler']];
 const trashPrefix='lagoma.elenenler.silinen.1.';
 const trashKey=x=>trashPrefix+x.origin+'.'+(x.origin==='assets'?x.src.split('?')[0]:x.code);
 function isDeleted(x){
  if(x.restored)return false;
  try{return localStorage.getItem(trashKey(x))==='1'}catch{return false}
 }
 function changeTrash(x,remove){
  if(x.restored||!build().some(p=>!p.restored&&trashKey(p)===trashKey(x)))return;
  if(remove&&!window.confirm(x.title+' · '+x.code+'\n\nBu kare Elediklerimiz listesinden silinsin mi? Bu tarayıcıda Silinenler bölümüne taşınır. Ortak kararlar ve asıl dosya korunur.'))return;
  try{
   if(remove)localStorage.setItem(trashKey(x),'1');
   else localStorage.removeItem(trashKey(x));
  }catch{alert('Bu tarayıcıda değişiklik kaydedilemedi.');return}
  const at=all.findIndex(p=>trashKey(p)===trashKey(x));
  const modal=viewer.open;
  if(modal)viewer.close();
  prev='';paint();
  feedback.textContent=x.code+(remove?' · Silinenler bölümüne taşındı.':' · Elediklerimiz listesine geri alındı.');
  const next=Math.min(at,all.length-1);
  if(modal&&next>=0)open(all[next]);
  else (list.children[next]?.querySelector('.ret-shot')||filters.querySelector('[aria-pressed="true"]'))?.focus({preventScroll:true});
 }
 function status(x){
  if(lgCollection.protectedPhoto(x.code)||choices(x.code).some(r=>r.choice==='k'))return false;
  if(historyOnly.has(x.code)||lgCollection.excluded.has(x.code))return true;
  if(!synced&&!lgCollection.localCode(x.code)&&!mine(x.code).choice)return atSave.has(x.code);
  return stats(x).blocked
 }
 function build(){
  const rows=data.filter(x=>!x.flowTry&&status(x)).map(x=>{
   const why=reasons[x.code]||(+x.code.slice(1)>=2430&&+x.code.slice(1)<=2435&&x.code[0]==='L'?reasons[+x.code.slice(1)<2433?'L2430':'L2433']:'');
   const text=[why,note(x)].filter(Boolean).join(' · ');
   return {...x,origin:'galeri',caption:[x.room||x.scene,x.desc].filter(Boolean).join(' · '),reason:text,order:lgCollection.excluded.has(x.code)?1e15+Number(x.code.slice(1)):Math.max(0,...choices(x.code).map(x=>Number(x.updated)||0))};
  }).sort((a,b)=>b.order-a.order||b.code.localeCompare(a.code));
  const assets=cardReview.gone().map(x=>({...x,origin:'assets',caption:x.studio?'Stüdyo':x.detail26?'Mağaza detayı':x.catalog69?'Takım kapağı':'Dekupe'}));
  const kept=data.filter(x=>!x.flowTry&&!x.ref69&&choices(x.code).some(r=>r.choice==='k')&&(historyOnly.has(x.code)||atSave.has(x.code))).map(x=>({...x,origin:'galeri',restored:true,caption:x.desc}));
  return [...flow.map(x=>({...x,origin:'flow',caption:x.kind,reason:x.desc,restored:choices(x.code).some(r=>r.choice==='k')})),...assets,...rows,...kept]
 }
 const decision=code=>{const rows=choices(code);return rows.some(r=>r.choice==='k')?'Kalsın':rows.some(r=>r.choice==='g')?'Gitsin':'Bekliyor'};
 const srcText=x=>x.origin==='assets'?'Ürün kartı · Gitsin':x.origin==='flow'?'Flow · '+decision(x.code):x.restored?'Galeri · Kalsın':historyOnly.has(x.code)?'Eski seçim · Gitsin':lgCollection.excluded.has(x.code)?'Galeri · Elendi':'Galeri · Gitsin';
 function figure(x,full){
  const i=dom('img');i.alt=x.title+' · '+x.code;i.loading=full?'eager':'lazy';i.decoding='async';
  i.onerror=()=>{if(i.getAttribute('src')!==x.src)i.src=x.src;else i.alt=x.code+' · Görsel yüklenemedi'};
  i.src=(full&&(x.asset?.url||x.full))||x.src;return i
 }
 function describe(x){
  const t=dom('div','ret-meta'),row=dom('div','ret-label');row.append(dom('span','',srcText(x)),dom('span','',x.code));t.append(row,dom('h2','',x.title));
  if(x.caption)t.append(dom('p','ret-context',x.caption));
  if(x.reason)t.append(dom('p','ret-reason',(x.restored&&x.origin==='flow'?'İlk değerlendirme · ':'')+x.reason));
  const link=(code,label,photo)=>{const a=dom('a','',label+' ↗');a.href='./?v=secim8140&gorunum=grupsuz&kod='+encodeURIComponent(code);if(photo?.src){const img=figure(photo,false);img.style.cssText='width:56px;height:70px;object-fit:contain;flex:none;border-radius:5px';a.style.cssText='display:flex;gap:8px;align-items:center';a.prepend(img)}t.append(a)};
  if(x.related){
   const sibling=data.find(y=>y.code===x.related);
   const state=decision(x.related);
   const label=(x.code==='F0001'||x.code>='F0117'?'Düzeltilen':'Benzer')+' kare · '+x.related+' · '+state;
   if(sibling&&state!=='Gitsin'&&!lgCollection.excluded.has(x.related))link(x.related,label,sibling);
   else t.append(dom('p','',label))
  }
  if(x.restored)link(x.code,'Seçimde aç · '+x.code);
  if(isDeleted(x)){
   const restore=control('Geri al',()=>changeTrash(x,false));restore.className='ret-restore';restore.title='Elediklerimiz listesine geri taşı';t.append(restore);return t
  }
  if(x.origin==='assets'){
   const b=dom('div','pick');cardReview.add(b,x,()=>{if(viewer.open)viewer.close()});t.append(b)
  }else if(x.origin==='flow'||!lgCollection.excluded.has(x.code)){
   const box=dom('div','pick');for(const [k,title]of [['k','✓ Kalsın'],['g','✕ Gitsin']]){
    const btn=control(title,()=>{
     const modal=viewer.open&&focusCode===x.code;
     if(save(x.code,k,mine(x.code).note)===false)return;
     prev='';paint();feedback.textContent=x.code+' · '+(k==='k'?'Kalsın · Geri seçilenler listesine alındı':'Gitsin · Elediklerimiz listesinde');
     if(modal){const item=all.find(p=>p.code===x.code);if(item)open(item);else viewer.close()}
    });
    btn.className=k;btn.setAttribute('aria-pressed',String(mine(x.code).choice===k));btn.disabled=mine(x.code).choice===k;box.append(btn)
   }t.append(box)
  }
  if(!x.restored){
   const del=control('Sil',()=>changeTrash(x,true));del.className='ret-delete';del.title='Elediklerimiz listesinden sil';t.append(del)
  }
  if(x.origin==='flow'&&x.restored)t.append(dom('small','','Kalsın listesinde · Mağazaya otomatik aktarılmaz.'));
  return t
 }
 function open(item){
  const ii=all.findIndex(x=>x.code===item.code);if(ii<0)return;
  const idx=ii+1,old=viewer.open;
  focusCode=item.code;
  const close=control('Kapat ×',()=>viewer.close());
  let bar=dom('div','ret-bar');
  bar.append(control('← Önceki',()=>move(-1)),dom('span','',idx+' / '+all.length),control('Sonraki →',()=>move(1)),close);
  viewer.replaceChildren(bar,figure(item,true),describe(item));
  if(!old)viewer.showModal();
  close.focus({preventScroll:true})
 }
 function move(n){const a=all.findIndex(x=>x.code===focusCode);if(all.length)open(all[(a+n+all.length)%all.length])}
 function append(){
  const chunk=document.createDocumentFragment();
  for(const x of all.slice(list.childElementCount,amount)){
   const box=dom('article','ret-card');let shot=control('',()=>open(x));shot.className='ret-shot';shot.setAttribute('aria-label',x.title+' · '+x.code+' · Büyüt');shot.append(figure(x,false));box.append(shot,describe(x));chunk.append(box)
  }
  list.append(chunk);more.hidden=amount>=all.length;more.textContent='Daha fazla göster · '+Math.min(amount,all.length)+' / '+all.length
 }
 function paint(){
  if(!panel)return;
  const s=filterText(search.value),matches=build().filter(x=>!s||filterText([x.code,x.title,x.related,x.reason,x.caption,x.family?.join(' '),x.tags?.join(' ')].join(' ')).includes(s));
  const deleted=new Set(matches.filter(isDeleted));
  const belongs=(x,k)=>k==='trash'?deleted.has(x):deleted.has(x)?false:k==='kept'?x.restored:k==='eslesen'?!!x.related&&!mine(x.code).choice&&decision(x.related)==='Kalsın':k==='similar'?!!x.related:k==='flow'?x.origin==='flow':k==='assets'?x.origin==='assets':k==='galeri'?x.origin==='galeri'&&!x.restored:!x.restored;
  all=matches.filter(x=>belongs(x,source));
  groups.forEach(([k,label],n)=>{let b=filters.children[n];b.setAttribute('aria-pressed',String(source===k));b.textContent=label+'  '+matches.filter(x=>belongs(x,k)).length});
  feedback.textContent=(!all.length?'Bu aramayla eşleşen kare yok.':all.length+' fotoğraf')+(source==='eslesen'?' · Galeride benzeri seçilmiş, kendi kararı bekleyen Flow denemeleri.':'')+(synced?'':' · Son kayıtlı liste');
  if(source==='trash')feedback.textContent=(all.length?all.length+' fotoğraf':'Silinen kare yok')+' · Yalnızca bu tarayıcıda. Geri al, kareyi Elediklerimiz listesine taşır. Ortak seçim değişmez.';
  const stamp=JSON.stringify([source,s,all.map(x=>[x.code,deleted.has(x),x.reason,x.src,x.restored,decision(x.code),mine(x.code).choice,x.related&&decision(x.related)])]);
  if(stamp===prev)return;prev=stamp;list.replaceChildren();append();
  if(viewer.open){const focused=all.find(x=>x.code===focusCode);if(focused)open(focused);else viewer.close()}
 }
 async function start(){
  const edition=new URL(document.querySelector('script[src*="elenenler.js"]').src).search;
  async function load(name){const res=await fetch('./'+name+'.json'+edition,{cache:'no-cache'});if(!res.ok)throw Error(name);return res.json()}
  $('app').classList.add('ret-archive');$('retList').setAttribute('aria-current','page');document.title='Lagoma · Elediklerimiz';$('pageTitle').textContent='Elediklerimiz';
  $('summary').textContent='Kalsın dediğin Flow kareleri “Geri seçilenler” ve styling listesinde görünür. Benzer kareler ayrı değerlendirilir.';
  const mount=$('grid').parentElement;panel=dom('section','ret-panel');mount.prepend(panel);
  const [log,tries,lib,photos,sizes]=await Promise.all([load('eski-kararlar'),load('elenenler'),readGallery('library'),readGallery('fotograflar'),readGallery('boyutlar').catch(()=>({}))]);
  flow=tries;for(const x of flow){loadRecord(x.code);x.flowTry=true}historyOnly=new Set(log.local);atSave=new Set(log.gone);
  const pool=new Map();for(const x of [...log.archived,...lib.images.filter(x=>x.kind==='photo'),...lgCollection.append(photos)])pool.set(x.code,x);
  data=[...pool.values()];for(const x of data){x.asset=sizes[x.code];loadRecord(x.code)}
  for(const x of flow)data.push(x);
  const actions=dom('div','ret-tools');filters=dom('div','ret-filters');filters.setAttribute('role','group');filters.setAttribute('aria-label','Eleme kaynağı');
  search=dom('input');search.type='search';search.placeholder='Ürün, kod veya eleme nedeni';search.setAttribute('aria-label',search.placeholder);
  if(groups.some(([k])=>k===params.get('kaynak')))source=params.get('kaynak');
  search.value=params.get('ara')||'';if(!source&&/^F\d{4}$/i.test(search.value))source='flow';
  function change(){const url=new URL(location.href);for(const [k,v] of [['kaynak',source],['ara',search.value.trim()]])if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);history.replaceState(null,'',url);amount=36;paint()}
  search.oninput=()=>{if(!source&&/^F\d{4}$/i.test(search.value.trim()))source='flow';change()};
  for(const [k,label] of groups)filters.append(control(label,()=>{source=k;change()}));
  actions.append(filters,search);
  feedback=dom('p','ret-info');feedback.setAttribute('role','status');list=dom('div','ret-grid');more=control('Daha fazla göster',()=>{amount+=36;append()});more.className='ret-more';
  viewer=dom('dialog','ret-view');viewer.setAttribute('aria-label','Elenen fotoğraf');viewer.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}});
  viewer.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};viewer.ontouchend=e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch.clientX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(t.clientY-touch.clientY)*1.5)move(dx<0?1:-1);touch=null};
  window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith(trashPrefix))paint()});
  panel.append(actions,feedback,list,more,viewer);paint();
  const update=async()=>{await refresh();paint();if(!synced)$('status').textContent='Son kayıtlı liste';else $('status').textContent=offline?'Çevrimdışı':'Ortak seçimler'};
  $('retry').onclick=update;document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});setInterval(update,30000);await update()
 }
 return {start,paint}
})();