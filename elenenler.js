'use strict';
const rejectedGallery=(()=>{
 const filterText=t=>fold(String(t||''));
 const dom=(tag,cls,text)=>{const obj=document.createElement(tag);if(cls)obj.className=cls;if(text)obj.textContent=text;return obj};
 const control=(name,fun)=>{const btn=dom('button','',name);btn.type='button';btn.onclick=fun;return btn};
 const reasons={L2430:'Yıpranmış mekân ve yırtık döşeme',L2433:'Berjer ve çizim masası geçişi kapatıyor'};
 const note=x=>[...new Set(choices(x.code).map(r=>r.note?.trim()).filter(Boolean))].join(' · ');
 let historyOnly,atSave,flow,all=[],panel,list,more,feedback,search,filters,viewer,amount=36,focusCode='',source='',prev='',touch;
 const groups=[['','Tümü'],['galeri','Galeride elenenler'],['flow','Flow’dan ayrılanlar']];
 function status(x){
  if(lgCollection.protectedPhoto(x.code))return false;
  if(historyOnly.has(x.code)||lgCollection.excluded.has(x.code))return true;
  if(!synced&&!lgCollection.localCode(x.code)&&!mine(x.code).choice)return atSave.has(x.code);
  return stats(x).blocked
 }
 function build(){
  const rows=data.filter(status).map(x=>{
   const why=reasons[x.code]||(+x.code.slice(1)>=2430&&+x.code.slice(1)<=2435&&x.code[0]==='L'?reasons[+x.code.slice(1)<2433?'L2430':'L2433']:'');
   const text=[why,note(x)].filter(Boolean).join(' · ');
   return {...x,origin:'galeri',caption:[x.room||x.scene,x.desc].filter(Boolean).join(' · '),reason:text,order:lgCollection.excluded.has(x.code)?1e15+Number(x.code.slice(1)):Math.max(0,...choices(x.code).map(x=>Number(x.updated)||0))};
  }).sort((a,b)=>b.order-a.order||b.code.localeCompare(a.code));
  return [...flow.map(x=>({...x,origin:'flow',caption:x.kind,reason:x.desc})),...rows]
 }
 const srcText=x=>x.origin==='flow'?'Flow · Seçime alınmadı':historyOnly.has(x.code)?'Eski seçim · Gitsin':lgCollection.excluded.has(x.code)?'Galeri · Elendi':'Galeri · Gitsin';
 function figure(x,full){
  const i=dom('img');i.alt=x.title+' · '+x.code;i.loading=full?'eager':'lazy';i.decoding='async';
  i.onerror=()=>{if(i.getAttribute('src')!==x.src)i.src=x.src;else i.alt=x.code+' · Görsel yüklenemedi'};
  i.src=(full&&(x.asset?.url||x.full))||x.src;return i
 }
 function describe(x){
  const t=dom('div','ret-meta'),row=dom('div','ret-label');row.append(dom('span','',srcText(x)),dom('span','',x.code));t.append(row,dom('h2','',x.title));
  if(x.caption)t.append(dom('p','ret-context',x.caption));
  if(x.reason)t.append(dom('p','ret-reason',x.reason));
  if(x.code==='F0001'){const a=dom('a','','Düzeltilmiş kareyi gör ↗');a.href='./?v=karar8110&gorunum=grupsuz&kod=L8110';t.append(a)}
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
  const s=filterText(search.value),matches=build().filter(x=>!s||filterText([x.code,x.title,x.reason,x.caption,x.family?.join(' '),x.tags?.join(' ')].join(' ')).includes(s));
  all=matches.filter(x=>!source||x.origin===source);
  groups.forEach(([k,label],n)=>{let b=filters.children[n];b.setAttribute('aria-pressed',String(source===k));b.textContent=label+'  '+matches.filter(x=>!k||x.origin===k).length});
  feedback.textContent=(!all.length?'Bu aramayla eşleşen kare yok.':all.length+' fotoğraf')+(synced?'':' · Son kayıtlı liste');
  const stamp=JSON.stringify([source,s,all.map(x=>[x.code,x.reason])]);
  if(stamp===prev)return;prev=stamp;list.replaceChildren();append();
  if(viewer.open&&!all.some(x=>x.code===focusCode))viewer.close()
 }
 async function start(){
  const edition=new URL(document.querySelector('script[src*="elenenler.js"]').src).search;
  async function load(name){const res=await fetch('./'+name+'.json'+edition,{cache:'no-cache'});if(!res.ok)throw Error(name);return res.json()}
  $('app').classList.add('ret-archive');$('retList').setAttribute('aria-current','page');document.title='Lagoma · Elediklerimiz';$('pageTitle').textContent='Elediklerimiz';
  $('summary').textContent='Seçimden çıkardığımız kareler ve ilk seçime girmeyen Flow denemeleri. Burada görüntülemek ürün kartlarını veya mağazayı değiştirmez.';
  const mount=$('grid').parentElement;panel=dom('section','ret-panel');mount.prepend(panel);
  const [log,tries,lib,photos,sizes]=await Promise.all([load('eski-kararlar'),load('elenenler'),readGallery('library'),readGallery('fotograflar'),readGallery('boyutlar').catch(()=>({}))]);
  flow=tries;historyOnly=new Set(log.local);atSave=new Set(log.gone);
  const pool=new Map();for(const x of [...log.archived,...lib.images.filter(x=>x.kind==='photo'),...lgCollection.append(photos)])pool.set(x.code,x);
  data=[...pool.values()];for(const x of data){x.asset=sizes[x.code];loadRecord(x.code)}
  const actions=dom('div','ret-tools');filters=dom('div','ret-filters');filters.setAttribute('role','group');filters.setAttribute('aria-label','Eleme kaynağı');
  search=dom('input');search.type='search';search.placeholder='Ürün, kod veya eleme nedeni';search.setAttribute('aria-label',search.placeholder);
  if(groups.some(([k])=>k===params.get('kaynak')))source=params.get('kaynak');
  search.value=params.get('ara')||'';
  function change(){const url=new URL(location.href);for(const [k,v] of [['kaynak',source],['ara',search.value.trim()]])if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);history.replaceState(null,'',url);amount=36;paint()}
  search.oninput=change;
  for(const [k,label] of groups)filters.append(control(label,()=>{source=k;change()}));
  actions.append(filters,search);
  feedback=dom('p','ret-info');feedback.setAttribute('role','status');list=dom('div','ret-grid');more=control('Daha fazla göster',()=>{amount+=36;append()});more.className='ret-more';
  viewer=dom('dialog','ret-view');viewer.setAttribute('aria-label','Elenen fotoğraf');viewer.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}});
  viewer.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};viewer.ontouchend=e=>{if(!touch)return;const t=e.changedTouches[0],dx=t.clientX-touch.clientX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(t.clientY-touch.clientY)*1.5)move(dx<0?1:-1);touch=null};
  panel.append(actions,feedback,list,more,viewer);paint();
  const update=async()=>{await refresh();if(!synced)$('status').textContent='Son kayıtlı liste';else $('status').textContent=offline?'Çevrimdışı':'Ortak seçimler'};
  $('retry').onclick=update;document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()});setInterval(update,30000);await update()
 }
 return {start,paint}
})();